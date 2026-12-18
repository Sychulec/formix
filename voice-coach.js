(function () {
  const WORKER_URL = 'https://' + ['formix-ai-api', 'mocop', 'workers', 'dev'].join('.');
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  let aktywny = false;
  let rozpoznawanie = null;
  let timerPrzerwy = null;
  let pozostaloSek = 0;
  let domyslnaPrzerwa = 45;
  let aktualneCwIdx = 0;
  let planNaZywo = [];
  let lektorPL = null;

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

  function mow(tekst, poZakonczeniu) {
    ustawStatus(tekst);
    try {
      window.speechSynthesis.cancel();
      if (!lektorPL) wybierzLektora();
      const u = new SpeechSynthesisUtterance(tekst);
      u.lang = 'pl-PL';
      if (lektorPL) u.voice = lektorPL;
      u.volume = 1.0;
      u.rate = 0.96;
      u.pitch = 1.0;
      u.onend = () => { if (typeof poZakonczeniu === 'function') poZakonczeniu(); };
      u.onerror = () => { if (typeof poZakonczeniu === 'function') poZakonczeniu(); };
      window.speechSynthesis.speak(u);
    } catch (e) {
      if (typeof poZakonczeniu === 'function') poZakonczeniu();
    }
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
      const grnEl = k.querySelector('.grn');
      const zakres = grnEl ? grnEl.textContent.trim() : '';

      const serie = wierszeG4.map((w) => {
        const inputs = Array.from(w.querySelectorAll('input'));
        return {
          kgInput: inputs[0] || null,
          repsInput: inputs[1] || null,
          checkbox: inputs[2] || null
        };
      }).filter((s) => s.checkbox);

      if (serie.length) {
        wynik.push({ element: k, nazwa: nazwa, zakres: zakres, serie: serie });
      }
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
    if (!planNaZywo.length) planNaZywo = skanujPlanZExl();
    const cw = planNaZywo[aktualneCwIdx];
    if (!cw) return null;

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
        mow(tekstPo, () => { if (aktywny) nasluchuj(); });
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
      mow(odp, () => { if (aktywny) nasluchuj(); });
    } catch (e) {
      mow('Brak połączenia z siecią. Możesz dalej dyktować serie.', () => { if (aktywny) nasluchuj(); });
    }
  }

  function obsluzKomende(raw) {
    const cmd = raw.toLowerCase().trim();
    ustawStatus('Usłyszałem: "' + raw + '"');

    if (cmd.includes('stop') || cmd.includes('wyłącz') || cmd.includes('koniec trybu')) {
      zatrzymajAsystenta();
      return;
    }

    const mPrzerwa = cmd.match(/przerw[aęy]?\s*(\d+)/);
    if (mPrzerwa) {
      domyslnaPrzerwa = Math.min(300, Math.max(15, parseInt(mPrzerwa[1], 10)));
      mow('Przerwa ustawiona na ' + domyslnaPrzerwa + ' sekund.', () => { if (aktywny) nasluchuj(); });
      return;
    }

    if (cmd.includes('co teraz') || cmd.includes('jakie ćwiczenie') || cmd.includes('co robię')) {
      const cw = planNaZywo[aktualneCwIdx];
      if (cw) {
        const zrobione = cw.serie.filter((s) => s.checkbox.checked).length;
        mow('Teraz robisz: ' + cw.nazwa + ', seria ' + (zrobione + 1) + ' z ' + cw.serie.length + '.', () => { if (aktywny) nasluchuj(); });
      } else {
        mow('Nie widzę ćwiczeń na liście.', () => { if (aktywny) nasluchuj(); });
      }
      return;
    }

    if (cmd.includes('zrobion') || cmd.includes('gotowe') || cmd.includes('zaliczon') || cmd.includes('seria') || /\d+\s*(kg|kilo|powt)/.test(cmd)) {
      const { kg, reps } = parsujWynik(cmd);
      const stan = zapiszSerie(kg, reps);
      const info = (kg !== null ? kg + ' kilo, ' : '') + (reps !== null ? reps + ' powtórzeń, ' : '');

      if (!stan) {
        mow('Zapisano ' + info + 'przerwa ' + domyslnaPrzerwa + ' sekund.');
        startPrzerwy(domyslnaPrzerwa, 'Koniec przerwy! Kolejna seria.');
        return;
      }
      if (stan.koniecTreningu) {
        mow('Zapisano ostatnią serię! Cały dzisiejszy trening ukończony. Kliknij Zapisz trening na dole ekranu.');
        zatrzymajAsystenta();
        return;
      }
      if (stan.koniecCw) {
        mow('Zapisano ' + info + 'ćwiczenie ukończone! Przerwa ' + domyslnaPrzerwa + ' sekund. Następne ćwiczenie to: ' + stan.nastepne.nazwa + '.');
        startPrzerwy(domyslnaPrzerwa, 'Koniec przerwy! Zaczynamy pierwsze podejście: ' + stan.nastepne.nazwa + '.');
      } else {
        mow('Zapisano ' + info + 'przerwa ' + domyslnaPrzerwa + ' sekund, start!');
        startPrzerwy(domyslnaPrzerwa, 'Koniec przerwy! Czas na serię ' + stan.nrSerii + ' z ' + stan.razem + ' w ćwiczeniu ' + stan.cw.nazwa + '.');
      }
      return;
    }

    if (cmd.includes('następn') || cmd.includes('dalej') || cmd.includes('pomiń')) {
      aktualneCwIdx += 1;
      podswietlCwiczenie(aktualneCwIdx);
      const nast = planNaZywo[aktualneCwIdx];
      if (nast) {
        mow('Przechodzimy dalej: ' + nast.nazwa + '. Daj znać po pierwszej serii.', () => { if (aktywny) nasluchuj(); });
      } else {
        mow('To było ostatnie ćwiczenie w planie!', () => zatrzymajAsystenta());
      }
      return;
    }

    zapytajAgenta(raw);
  }

  function nasluchuj() {
    if (!aktywny || !SpeechRec) return;
    try {
      rozpoznawanie = new SpeechRec();
      rozpoznawanie.lang = 'pl-PL';
      rozpoznawanie.interimResults = false;
      rozpoznawanie.maxAlternatives = 1;
      rozpoznawanie.onresult = (e) => obsluzKomende(e.results[0][0].transcript);
      rozpoznawanie.onerror = () => { if (aktywny && pozostaloSek <= 0) setTimeout(nasluchuj, 600); };
      rozpoznawanie.onend = () => {
        if (aktywny && pozostaloSek <= 0 && !window.speechSynthesis.speaking) setTimeout(nasluchuj, 400);
      };
      rozpoznawanie.start();
    } catch (e) {}
  }

  function zatrzymajAsystenta() {
    aktywny = false;
    clearInterval(timerPrzerwy);
    try { if (rozpoznawanie) rozpoznawanie.stop(); } catch (e) {}
    planNaZywo.forEach((c) => { if (c.element) c.element.style.outline = ''; });
    const btn = document.getElementById('btn-voice-coach');
    if (btn) {
      btn.textContent = '🎙️ TRYB GŁOSOWY (SIŁOWNIA)';
      btn.style.background = 'rgba(132,255,0,0.14)';
      btn.style.color = '#84ff00';
    }
    const badge = document.getElementById('vc-timer-badge');
    if (badge) badge.style.display = 'none';
    ustawStatus('Asystent głosowy wyłączony.');
  }

  function uruchomAsystenta() {
    if (!SpeechRec) {
      alert('Otwórz aplikację w Google Chrome, aby korzystać z asystenta głosowego.');
      return;
    }
    aktywny = true;
    if (typeof window.tab === 'function') window.tab('work');
    if (typeof window.drw === 'function') window.drw();

    setTimeout(() => {
      planNaZywo = skanujPlanZExl();
      aktualneCwIdx = planNaZywo.findIndex((c) => c.serie.some((s) => !s.checkbox.checked));
      if (aktualneCwIdx < 0) aktualneCwIdx = 0;
      podswietlCwiczenie(aktualneCwIdx);

      const btn = document.getElementById('btn-voice-coach');
      if (btn) {
        btn.textContent = '⏹ WYŁĄCZ ASYSTENTA GŁOSOWEGO';
        btn.style.background = '#e10606';
        btn.style.color = '#ffffff';
      }

      const pierwsze = planNaZywo[aktualneCwIdx];
      if (pierwsze) {
        const nrSerii = pierwsze.serie.filter((s) => s.checkbox.checked).length + 1;
        mow('Zaczynamy trening! Ćwiczenie pierwsze: ' + pierwsze.nazwa + ', seria ' + nrSerii + ' z ' + pierwsze.serie.length + '. Powiedz na przykład: zrobione 40 kilo 12 powtórzeń.', () => {
          if (aktywny) nasluchuj();
        });
      } else {
        mow('Tryb głosowy aktywny. Powiedz seria zrobiona, a odliczę przerwę.', () => {
          if (aktywny) nasluchuj();
        });
      }
    }, 200);
  }

  function wstawPanelGlosowy() {
    if (document.getElementById('voice-coach-bar')) return;
    const cel = document.querySelector('#p3');
    if (!cel) return;

    const bar = document.createElement('div');
    bar.id = 'voice-coach-bar';
    bar.style.cssText = 'position:sticky;top:0;z-index:50;margin:0 0 10px;padding:10px;border-radius:12px;background:rgba(8,11,17,0.96);border:1px solid rgba(132,255,0,0.4);backdrop-filter:blur(8px);';
    bar.innerHTML = [
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">',
      '<button type="button" id="btn-voice-coach" style="flex:1;padding:10px 12px;border-radius:10px;border:1px solid #84ff00;background:rgba(132,255,0,0.14);color:#84ff00;font-weight:800;font-size:12px;cursor:pointer;">🎙️ TRYB GŁOSOWY (SIŁOWNIA)</button>',
      '<span id="vc-timer-badge" style="display:none;padding:8px 10px;border-radius:9px;background:#e10606;color:#fff;font-weight:900;font-size:12px;">Przerwa: 45s</span>',
      '</div>',
      '<div id="vc-status-txt" style="margin-top:6px;font-size:11px;color:#cbd5e1;line-height:1.4;">Powiedz np.: „Zrobione 40 kilo 12 powtórzeń”, „Co teraz?”, „Przerwa 90 sekund”.</div>'
    ].join('');

    cel.insertBefore(bar, cel.firstChild);

    document.getElementById('btn-voice-coach').addEventListener('click', () => {
      if (aktywny) zatrzymajAsystenta();
      else uruchomAsystenta();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wstawPanelGlosowy);
  } else {
    wstawPanelGlosowy();
  }
})();
