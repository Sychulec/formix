(function () {
  const WORKER_URL = 'https://' + ['formix-ai-api', 'mocop', 'workers', 'dev'].join('.');
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  let rozpoznawanie = null;
  let timerPrzerwy = null;
  let pozostaloSek = 0;
  let domyslnaPrzerwa = 45;
  let aktualneCwIdx = 0;
  let planNaZywo = [];
  let lektorPL = null;
  let nasluchujeTeraz = false;

  function wybierzLektora() {
    try {
      const glosy = window.speechSynthesis.getVoices() || [];
      const pl = glosy.filter((g) => (g.lang || '').toLowerCase().includes('pl'));
      lektorPL = pl.find((g) => /google|paulina|zosia|maja|online|natural/i.test(g.name)) || pl[0] || null;
    } catch (e) {}
  }
  if (window.speechSynthesis) {
    wybierzLektora();
    window.speechSynthesis.onvoiceschanged = wybierzLektora;
  }

  function ustawStatus(txt) {
    const el = document.getElementById('vc-status-txt');
    if (el) el.textContent = txt;
  }

  function ustawStanPrzycisku(stan) {
    const btn = document.getElementById('btn-voice-coach');
    if (!btn) return;
    if (stan === 'slucha') {
      btn.textContent = '🔴 SŁUCHAM... MÓW TERAZ (NP. 40 KG 12)';
      btn.style.background = '#e10606';
      btn.style.color = '#ffffff';
      btn.style.borderColor = '#ff4d4d';
    } else {
      btn.textContent = '🎙️ NACIŚNIJ I MÓW (NP. 40 KG 12 POWT.)';
      btn.style.background = 'rgba(132,255,0,0.16)';
      btn.style.color = '#84ff00';
      btn.style.borderColor = '#84ff00';
    }
  }

  function mow(tekst) {
    ustawStatus(tekst);
    try {
      window.speechSynthesis.cancel();
      if (!lektorPL) wybierzLektora();
      const u = new SpeechSynthesisUtterance(tekst);
      u.lang = 'pl-PL';
      if (lektorPL) u.voice = lektorPL;
      u.volume = 1.0;
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function skanujPlanZExl() {
    const exl = document.getElementById('exl');
    if (!exl) return [];
    const karty = Array.from(exl.children);
    const wynik = [];

    karty.forEach((k) => {
      const wierszeG4 = Array.from(k.querySelectorAll('.g4'));
      if (!wierszeG4.length) return;
      const bEl = k.querySelector('b');
      const nazwa = bEl ? bEl.textContent.trim() : 'Ćwiczenie';

      const serie = wierszeG4.map((w) => {
        const inputs = Array.from(w.querySelectorAll('input'));
        return {
          kgInput: inputs[0] || null,
          repsInput: inputs[1] || null,
          checkbox: inputs[2] || null
        };
      }).filter((s) => s.checkbox);

      if (serie.length) wynik.push({ element: k, nazwa: nazwa, serie: serie });
    });
    return wynik;
  }

  function podswietlCwiczenie(idx) {
    planNaZywo.forEach((cw, i) => {
      if (!cw.element) return;
      cw.element.style.outline = i === idx ? '2px solid #84ff00' : '';
      if (i === idx) cw.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  function parsujWynik(cmd) {
    let kg = null;
    let reps = null;

    const mKg = cmd.match(/(\d+(?:[.,]\d+)?)\s*(?:kg|kilo|kilogram)/);
    if (mKg) kg = mKg[1].replace(',', '.');

    const mReps = cmd.match(/(\d+)\s*(?:powt|razy|powtórze|powtorze)/);
    if (mReps) reps = mReps[1];

    if (kg === null && reps === null) {
      const liczby = cmd.match(/\b\d+(?:[.,]\d+)?\b/g);
      if (liczby && liczby.length >= 2) {
        kg = liczby[0].replace(',', '.');
        reps = liczby[1];
      } else if (liczby && liczby.length === 1) {
        const n = parseFloat(liczby[0].replace(',', '.'));
        if (n > 25) kg = String(n);
        else reps = String(n);
      }
    }
    return { kg, reps };
  }

  function zapiszSerie(kg, reps) {
    planNaZywo = skanujPlanZExl();
    aktualneCwIdx = planNaZywo.findIndex((c) => c.serie.some((s) => !s.checkbox.checked));
    if (aktualneCwIdx < 0) return null;

    const cw = planNaZywo[aktualneCwIdx];
    const wolna = cw.serie.find((s) => !s.checkbox.checked);
    if (wolna) {
      if (wolna.kgInput && kg !== null) {
        wolna.kgInput.value = kg;
        if (typeof wolna.kgInput.onchange === 'function') wolna.kgInput.onchange();
      }
      if (wolna.repsInput && reps !== null) {
        wolna.repsInput.value = reps;
        if (typeof wolna.repsInput.onchange === 'function') wolna.repsInput.onchange();
      }
      wolna.checkbox.checked = true;
      if (typeof wolna.checkbox.onchange === 'function') wolna.checkbox.onchange();
      if (typeof window.spT === 'function') window.spT();
    }

    const zrobione = cw.serie.filter((s) => s.checkbox.checked).length;
    const razem = cw.serie.length;

    if (zrobione >= razem) {
      aktualneCwIdx += 1;
      podswietlCwiczenie(aktualneCwIdx);
      const nast = planNaZywo[aktualneCwIdx];
      return nast ? { koniecCw: true, nastepne: nast } : { koniecTreningu: true };
    }
    podswietlCwiczenie(aktualneCwIdx);
    return { koniecCw: false, nrSerii: zrobione + 1, razem: razem, cw: cw };
  }

  function startPrzerwy(sekundy, tekstPo) {
    clearInterval(timerPrzerwy);
    pozostaloSek = sekundy;
    const badge = document.getElementById('vc-timer-badge');
    if (badge) {
      badge.style.display = 'inline-block';
      badge.textContent = 'Przerwa: ' + pozostaloSek + 's';
    }

    timerPrzerwy = setInterval(() => {
      pozostaloSek -= 1;
      if (badge) badge.textContent = 'Przerwa: ' + Math.max(0, pozostaloSek) + 's';
      if (pozostaloSek === 10) mow('Dziesięć sekund do końca przerwy.');
      if (pozostaloSek <= 0) {
        clearInterval(timerPrzerwy);
        if (badge) badge.style.display = 'none';
        mow(tekstPo);
      }
    }, 1000);
  }

  async function zapytajAgenta(tekst) {
    ustawStatus('Pytam Trenera AI: "' + tekst + '"...');
    try {
      const profil = JSON.parse(localStorage.getItem('formix_profile') || '{}');
      const r = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'czat', pytanie: tekst, profil: profil, historia: [] })
      });
      const j = await r.json();
      const odp = (j && j.reply) ? j.reply.replace(/[*#_]/g, '') : 'Zapisano.';
      mow(odp);
    } catch (e) {
      mow('Brak internetu. Możesz dalej dyktować serie.');
    }
  }

  function obsluzJednaKomende(raw) {
    const cmd = raw.toLowerCase().trim();
    ustawStatus('Usłyszałem: "' + raw + '"');

    const mPrzerwa = cmd.match(/przerw[aęy]?\s*(\d+)/);
    if (mPrzerwa) {
      domyslnaPrzerwa = Math.min(300, Math.max(15, parseInt(mPrzerwa[1], 10)));
      mow('Przerwa ustawiona na ' + domyslnaPrzerwa + ' sekund. Asystent uśpiony.');
      return;
    }

    if (cmd.includes('co teraz') || cmd.includes('jakie ćwiczenie') || cmd.includes('start')) {
      if (typeof window.tab === 'function') window.tab('work');
      if (typeof window.drw === 'function') window.drw();
      planNaZywo = skanujPlanZExl();
      aktualneCwIdx = planNaZywo.findIndex((c) => c.serie.some((s) => !s.checkbox.checked));
      if (aktualneCwIdx < 0) aktualneCwIdx = 0;
      podswietlCwiczenie(aktualneCwIdx);
      const cw = planNaZywo[aktualneCwIdx];
      if (cw) {
        const nr = cw.serie.filter((s) => s.checkbox.checked).length + 1;
        mow('Teraz: ' + cw.nazwa + ', seria ' + nr + ' z ' + cw.serie.length + '. Asystent uśpiony na czas serii.');
      }
      return;
    }

    const { kg, reps } = parsujWynik(cmd);
    if (kg !== null || reps !== null || cmd.includes('zrobion') || cmd.includes('gotowe') || cmd.includes('seria')) {
      if (typeof window.tab === 'function') window.tab('work');
      const stan = zapiszSerie(kg, reps);
      const info = (kg !== null ? kg + ' kilo, ' : '') + (reps !== null ? reps + ' powtórzeń, ' : '');

      if (!stan) {
        mow('Zapisano ' + info + 'przerwa ' + domyslnaPrzerwa + ' sekund.');
        startPrzerwy(domyslnaPrzerwa, 'Koniec przerwy! Czas na kolejną serię. Asystent uśpiony.');
        return;
      }
      if (stan.koniecTreningu) {
        mow('Zapisano ostatnią serię! Cały trening ukończony. Kliknij Zapisz trening na dole.');
        return;
      }
      if (stan.koniecCw) {
        mow('Zapisano ' + info + 'ćwiczenie ukończone! Przerwa ' + domyslnaPrzerwa + ' sekund. Następne: ' + stan.nastepne.nazwa + '.');
        startPrzerwy(domyslnaPrzerwa, 'Koniec przerwy! Zaczynamy pierwsze podejście: ' + stan.nastepne.nazwa + '. Asystent uśpiony.');
      } else {
        mow('Zapisano ' + info + 'przerwa ' + domyslnaPrzerwa + ' sekund, start!');
        startPrzerwy(domyslnaPrzerwa, 'Koniec przerwy! Czas na serię ' + stan.nrSerii + ' z ' + stan.razem + ' w ćwiczeniu ' + stan.cw.nazwa + '. Asystent uśpiony.');
      }
      return;
    }

    zapytajAgenta(raw);
  }

  function kliknijMow() {
    if (!SpeechRec) {
      alert('Otwórz aplikację w Google Chrome, aby używać komend głosowych.');
      return;
    }
    if (nasluchujeTeraz) {
      try { if (rozpoznawanie) rozpoznawanie.stop(); } catch (e) {}
      nasluchujeTeraz = false;
      ustawStanPrzycisku('spi');
      return;
    }

    if (typeof window.tab === 'function') window.tab('work');
    window.speechSynthesis.cancel();
    nasluchujeTeraz = true;
    ustawStanPrzycisku('slucha');
    ustawStatus('Słucham tylko jednej komendy — powiedz np. „40 kilo 12 powtórzeń”...');

    try {
      rozpoznawanie = new SpeechRec();
      rozpoznawanie.lang = 'pl-PL';
      rozpoznawanie.interimResults = false;
      rozpoznawanie.maxAlternatives = 1;

      rozpoznawanie.onresult = (e) => {
        nasluchujeTeraz = false;
        ustawStanPrzycisku('spi');
        const tekst = e.results[0][0].transcript;
        obsluzJednaKomende(tekst);
      };
      rozpoznawanie.onerror = () => {
        nasluchujeTeraz = false;
        ustawStanPrzycisku('spi');
        ustawStatus('Nie usłyszałem komendy — naciśnij przycisk i powiedz wynik jeszcze raz.');
      };
      rozpoznawanie.onend = () => {
        nasluchujeTeraz = false;
        ustawStanPrzycisku('spi');
      };
      rozpoznawanie.start();
    } catch (e) {
      nasluchujeTeraz = false;
      ustawStanPrzycisku('spi');
    }
  }

  function wstawPanelGlosowy() {
    if (document.getElementById('voice-coach-bar')) return;

    const pigulka = Array.from(document.querySelectorAll('button, span, div')).find(
      (el) => (el.textContent || '').trim() === 'Plan na dziś'
    );
    const wierszPigulek = pigulka ? pigulka.parentElement : null;
    const kontenerRobota = wierszPigulek ? wierszPigulek.parentElement : document.querySelector('#p3');
    if (!kontenerRobota) return;

    const bar = document.createElement('div');
    bar.id = 'voice-coach-bar';
    bar.style.cssText = 'margin:8px 0;width:100%;';
    bar.innerHTML = [
      '<button type="button" id="btn-voice-coach" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:9px 14px;border-radius:999px;border:1px solid rgba(132,255,0,0.42);background:#070a0f;color:#e2e8f0;font-weight:700;font-size:12px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,0.45);">',
      '<span>🎙️ Asystent głosowy • Naciśnij i mów</span>',
      '<span id="vc-timer-badge" style="padding:2px 8px;border-radius:999px;background:rgba(132,255,0,0.14);color:#84ff00;font-size:10px;font-weight:800;">● UŚPIONY</span>',
      '</button>',
      '<div id="vc-status-txt" style="margin-top:5px;font-size:10.5px;color:#94a3b8;text-align:center;">Kliknij po serii i powiedz np. „40 kilo 12 powtórzeń” lub „Co teraz?”.</div>'
    ].join('');

    if (wierszPigulek) {
      kontenerRobota.insertBefore(bar, wierszPigulek);
    } else {
      kontenerRobota.appendChild(bar);
    }
    document.getElementById('btn-voice-coach').addEventListener('click', kliknijMow);
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wstawPanelGlosowy);
  } else {
    wstawPanelGlosowy();
  }
})();
