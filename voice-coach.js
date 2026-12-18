(function () {
  const WORKER_URL = 'https://' + ['formix-ai-api', 'mocop', 'workers', 'dev'].join('.');
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  let timerPrzerwy = null;
  let pozostaloSek = 0;
  let domyslnaPrzerwa = 45;
  let aktualneCwIdx = 0;
  let planNaZywo = [];
  let lektorPL = null;
  let nasluchujeTeraz = false;
  let rozpoznawanie = null;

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

  function ustawOdznakeStartu(tekst, aktywna) {
    const badge = document.getElementById('vc-home-badge');
    if (!badge) return;
    badge.textContent = tekst;
    badge.style.color = aktywna ? '#ff4d4d' : '#84ff00';
    badge.style.borderColor = aktywna ? 'rgba(255,77,77,0.45)' : 'rgba(132,255,0,0.4)';
  }

  function ustawStanPrzycisku(stan) {
    const btn = document.getElementById('btn-voice-coach');
    if (!btn) return;
    if (stan === 'slucha') {
      btn.textContent = '🔴 SŁUCHAM... MÓW TERAZ (NP. 40 KG 12)';
      btn.style.background = '#e10606';
      btn.style.color = '#ffffff';
      btn.style.borderColor = '#ff4d4d';
      ustawOdznakeStartu('• SŁUCHA', true);
    } else {
      btn.textContent = '🎙️ NACIŚNIJ I MÓW (NP. 40 KG 12 POWT.)';
      btn.style.background = 'rgba(132,255,0,0.16)';
      btn.style.color = '#84ff00';
      btn.style.borderColor = '#84ff00';
      ustawOdznakeStartu('• UŚPIONY', false);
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
    ustawOdznakeStartu('• PRZERWA ' + pozostaloSek + 'S', true);

    timerPrzerwy = setInterval(() => {
      pozostaloSek -= 1;
      if (badge) badge.textContent = 'Przerwa: ' + Math.max(0, pozostaloSek) + 's';
      ustawOdznakeStartu('• PRZERWA ' + Math.max(0, pozostaloSek) + 'S', true);
      if (pozostaloSek === 10) mow('Dziesięć sekund do końca przerwy.');
      if (pozostaloSek <= 0) {
        clearInterval(timerPrzerwy);
        if (badge) badge.style.display = 'none';
        ustawOdznakeStartu('• UŚPIONY', false);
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
      otworzTrybTreningowy(true);
      return;
    }

    const { kg, reps } = parsujWynik(cmd);
    if (kg !== null || reps !== null || cmd.includes('zrobion') || cmd.includes('gotowe') || cmd.includes('seria')) {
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

    window.speechSynthesis.cancel();
    nasluchujeTeraz = true;
    ustawStanPrzycisku('slucha');
    ustawStatus('Słucham jednej komendy — powiedz np. „40 kilo 12 powtórzeń”...');

    try {
      rozpoznawanie = new SpeechRec();
      rozpoznawanie.lang = 'pl-PL';
      rozpoznawanie.interimResults = false;
      rozpoznawanie.maxAlternatives = 1;

      rozpoznawanie.onresult = (e) => {
        nasluchujeTeraz = false;
        ustawStanPrzycisku('spi');
        obsluzJednaKomende(e.results[0][0].transcript);
      };
      rozpoznawanie.onerror = () => {
        nasluchujeTeraz = false;
        ustawStanPrzycisku('spi');
        ustawStatus('Nie usłyszałem — naciśnij przycisk i powiedz wynik ponownie.');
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

  function otworzTrybTreningowy(czytajNaGlos) {
    if (typeof window.tab === 'function') window.tab('work');
    if (typeof window.drw === 'function') window.drw();

    setTimeout(() => {
      planNaZywo = skanujPlanZExl();
      aktualneCwIdx = planNaZywo.findIndex((c) => c.serie.some((s) => !s.checkbox.checked));
      if (aktualneCwIdx < 0) aktualneCwIdx = 0;
      podswietlCwiczenie(aktualneCwIdx);

      const cw = planNaZywo[aktualneCwIdx];
      if (cw) {
        const nr = cw.serie.filter((s) => s.checkbox.checked).length + 1;
        const msg = 'Teraz: ' + cw.nazwa + ', seria ' + nr + ' z ' + cw.serie.length + '. Po serii kliknij Naciśnij i mów.';
        if (czytajNaGlos) mow(msg);
        else ustawStatus(msg);
      }
    }, 150);
  }

  function zbudujInterfejsGlosowy() {
    // 1. KARTA NA EKRANIE START (POD ROBOTEM, NAD KAFELKAMI)
    if (!document.getElementById('vc-home-card')) {
      const kafelki = Array.from(document.querySelectorAll('#v-dash div, #v-dash button')).find(
        (el) => /AI FOTO/i.test(el.textContent || '') && el.parentElement && el.parentElement.children.length >= 2
      );
      const siatkaKafelkow = kafelki ? kafelki.parentElement : null;
      const rodzicStart = siatkaKafelkow ? siatkaKafelkow.parentElement : document.getElementById('v-dash');

      if (rodzicStart) {
        const card = document.createElement('div');
        card.id = 'vc-home-card';
        card.style.cssText = 'position:relative;margin:10px 0 12px;padding:15px 16px;border-radius:18px;background:linear-gradient(135deg, rgba(168,85,247,0.16), rgba(14,16,26,0.96));border:1.5px solid rgba(192,132,252,0.75);box-shadow:0 0 18px rgba(168,85,247,0.22);cursor:pointer;display:flex;align-items:center;justify-content:space-between;';
        card.innerHTML = [
          '<div>',
          '<div style="font-size:15px;font-weight:900;letter-spacing:0.6px;color:#ffffff;font-style:italic;">ASYSTENT GŁOSOWY TRENING</div>',
          '<div style="color:#a855f7;font-weight:900;font-size:15px;margin-top:4px;">»</div>',
          '</div>',
          '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">',
          '<span id="vc-home-badge" style="padding:3px 9px;border-radius:999px;background:rgba(10,14,20,0.9);border:1px solid rgba(132,255,0,0.4);color:#84ff00;font-size:10px;font-weight:900;letter-spacing:0.5px;">• UŚPIONY</span>',
          '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9333ea" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>',
          '</div>'
        ].join('');

        card.addEventListener('click', () => otworzTrybTreningowy(true));

        if (siatkaKafelkow) {
          rodzicStart.insertBefore(card, siatkaKafelkow);
        } else {
          rodzicStart.insertBefore(card, rodzicStart.firstChild);
        }
      }
    }

    // 2. PANEL STEROWANIA GŁOSEM NA EKRANIE TRENING (#v-work)
    if (!document.getElementById('voice-coach-bar')) {
      const workView = document.getElementById('v-work');
      if (workView) {
        const bar = document.createElement('div');
        bar.id = 'voice-coach-bar';
        bar.style.cssText = 'position:sticky;top:0;z-index:50;margin:0 0 10px;padding:10px;border-radius:12px;background:rgba(8,11,17,0.96);border:1px solid rgba(132,255,0,0.45);backdrop-filter:blur(8px);';
        bar.innerHTML = [
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">',
          '<button type="button" id="btn-voice-coach" style="flex:1;padding:11px;border-radius:10px;border:1px solid #84ff00;background:rgba(132,255,0,0.16);color:#84ff00;font-weight:900;font-size:12px;cursor:pointer;">🎙️ NACIŚNIJ I MÓW (NP. 40 KG 12 POWT.)</button>',
          '<span id="vc-timer-badge" style="display:none;padding:9px 10px;border-radius:9px;background:#e10606;color:#fff;font-weight:900;font-size:12px;">Przerwa: 45s</span>',
          '</div>',
          '<div id="vc-status-txt" style="margin-top:6px;font-size:11px;color:#cbd5e1;line-height:1.4;">Asystent uśpiony (mikrofon wyłączony). Naciśnij po serii i powiedz np. „40 12” lub „Co teraz?”.</div>'
        ].join('');

        workView.insertBefore(bar, workView.firstChild);
        document.getElementById('btn-voice-coach').addEventListener('click', kliknijMow);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', zbudujInterfejsGlosowy);
  } else {
    zbudujInterfejsGlosowy();
  }
})();
