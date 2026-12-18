(function () {
  const WORKER_URL = 'https://' + ['formix-ai-api', 'mocop', 'workers', 'dev'].join('.');
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  let aktywny = false;
  let rozpoznawanie = null;
  let timerPrzerwy = null;
  let pozostaloSek = 0;
  let domyslnaPrzerwa = 45;
  let aktualneCwIdx = 0;
  let aktualnaSeria = 1;
  let listaCwiczen = [];

  function mow(tekst, poZakonczeniu) {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(tekst);
      u.lang = 'pl-PL';
      u.rate = 1.03;
      u.onend = () => { if (typeof poZakonczeniu === 'function') poZakonczeniu(); };
      window.speechSynthesis.speak(u);
    } catch (e) {
      if (typeof poZakonczeniu === 'function') poZakonczeniu();
    }
    ustawStatusGłosowy(tekst);
  }

  function ustawStatusGłosowy(msg) {
    const el = document.getElementById('vc-status-txt');
    if (el) el.textContent = msg;
  }

  function pobierzCwiczeniaZPlanu() {
    const karty = Array.from(document.querySelectorAll('#v-trening .box, #v-train .box, .ex-card'));
    const wynik = [];
    karty.forEach((k) => {
      const tytul = k.querySelector('h3, h4, b, .ex-title');
      const checkboxy = Array.from(k.querySelectorAll('input[type="checkbox"]'));
      if (tytul && checkboxy.length > 0) {
        wynik.push({
          nazwa: tytul.textContent.trim(),
          serieCheckboxy: checkboxy
        });
      }
    });
    return wynik;
  }

  function odhaczKolejnaSerieWPlanu() {
    if (!listaCwiczen.length) listaCwiczen = pobierzCwiczeniaZPlanu();
    const cw = listaCwiczen[aktualneCwIdx];
    if (!cw) return null;

    const nieodhaczony = cw.serieCheckboxy.find((cb) => !cb.checked);
    if (nieodhaczony) {
      nieodhaczony.checked = true;
      nieodhaczony.dispatchEvent(new Event('change', { bubbles: true }));
    }

    const ileZrobionych = cw.serieCheckboxy.filter((cb) => cb.checked).length;
    const razem = cw.serieCheckboxy.length;

    if (ileZrobionych >= razem) {
      aktualneCwIdx += 1;
      aktualnaSeria = 1;
      const nastepne = listaCwiczen[aktualneCwIdx];
      return nastepne
        ? { koniecCwiczenia: true, nastepneNazwa: nastepne.nazwa }
        : { koniecTreningu: true };
    } else {
      aktualnaSeria = ileZrobionych + 1;
      return { koniecCwiczenia: false, seria: aktualnaSeria, razem: razem, nazwa: cw.nazwa };
    }
  }

  function startPrzerwy(sekundy, komunikatPo) {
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
      if (pozostaloSek === 10) {
        mow('Dziesięć sekund do końca przerwy.');
      }
      if (pozostaloSek <= 0) {
        clearInterval(timerPrzerwy);
        if (badge) badge.style.display = 'none';
        mow(komunikatPo, () => { if (aktywny) nasluchuj(); });
      }
    }, 1000);
  }

  async function zapytajAgentaGlosowo(tekst) {
    ustawStatusGłosowy('Analizuję: "' + tekst + '"...');
    try {
      const profil = JSON.parse(localStorage.getItem('formix_profile') || '{}');
      const r = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'czat', pytanie: tekst, profil: profil, historia: [] })
      });
      const j = await r.json();
      const odp = (j && j.reply) ? j.reply.replace(/[*#_]/g, '') : 'Zapisano w dzienniku.';
      mow(odp, () => { if (aktywny) nasluchuj(); });
    } catch (e) {
      mow('Brak połączenia z siecią. Możesz dalej korzystać ze stopera i serii.', () => { if (aktywny) nasluchuj(); });
    }
  }

  function obsluzKomende(raw) {
    const cmd = raw.toLowerCase().trim();
    ustawStatusGłosowy('Usłyszałem: "' + raw + '"');

    if (cmd.includes('stop') || cmd.includes('wyłącz asystenta') || cmd.includes('koniec trybu')) {
      zatrzymajAsystenta();
      return;
    }

    const matchPrzerwa = cmd.match(/przerw[aęy]?\s*(\d+)/);
    if (matchPrzerwa) {
      domyslnaPrzerwa = Math.min(300, Math.max(15, parseInt(matchPrzerwa[1], 10)));
      mow('Ustawiam przerwę na ' + domyslnaPrzerwa + ' sekund.', () => { if (aktywny) nasluchuj(); });
      return;
    }

    if (cmd.includes('zrobion') || cmd.includes('gotowe') || cmd.includes('zaliczon') || cmd.includes('seria')) {
      const stan = odhaczKolejnaSerieWPlanu();
      if (!stan) {
        mow('Zapisano serię. Przerwa ' + domyslnaPrzerwa + ' sekund, start!');
        startPrzerwy(domyslnaPrzerwa, 'Koniec przerwy! Wchodzisz w kolejną serię.');
        return;
      }
      if (stan.koniecTreningu) {
        mow('Brawo! Wszystkie serie i ćwiczenia z dzisiejszego planu zostały ukończone!');
        zatrzymajAsystenta();
        return;
      }
      if (stan.koniecCwiczenia) {
        mow('Ćwiczenie ukończone! Przerwa ' + domyslnaPrzerwa + ' sekund. Następne ćwiczenie to: ' + stan.nastepneNazwa + '.');
        startPrzerwy(domyslnaPrzerwa, 'Koniec przerwy! Zaczynamy pierwsze podejście: ' + stan.nastepneNazwa + '.');
      } else {
        mow('Seria zaliczona. Przerwa ' + domyslnaPrzerwa + ' sekund, start!');
        startPrzerwy(domyslnaPrzerwa, 'Koniec przerwy! Czas na serię ' + stan.seria + ' z ' + stan.razem + '.');
      }
      return;
    }

    if (cmd.includes('następn') || cmd.includes('dalej') || cmd.includes('pomiń')) {
      aktualneCwIdx += 1;
      aktualnaSeria = 1;
      const nast = listaCwiczen[aktualneCwIdx];
      if (nast) {
        mow('Przechodzimy dalej. Kolejne ćwiczenie: ' + nast.nazwa + '. Daj znać po pierwszej serii.', () => { if (aktywny) nasluchuj(); });
      } else {
        mow('To było ostatnie ćwiczenie na liście. Świetna robota!', () => zatrzymajAsystenta());
      }
      return;
    }

    zapytajAgentaGlosowo(raw);
  }

  function nasluchuj() {
    if (!aktywny || !SpeechRec) return;
    try {
      rozpoznawanie = new SpeechRec();
      rozpoznawanie.lang = 'pl-PL';
      rozpoznawanie.interimResults = false;
      rozpoznawanie.maxAlternatives = 1;
      rozpoznawanie.onresult = (e) => {
        const tekst = e.results[0][0].transcript;
        obsluzKomende(tekst);
      };
      rozpoznawanie.onerror = () => {
        if (aktywny && pozostaloSek <= 0) setTimeout(nasluchuj, 600);
      };
      rozpoznawanie.onend = () => {
        if (aktywny && pozostaloSek <= 0 && !window.speechSynthesis.speaking) {
          setTimeout(nasluchuj, 400);
        }
      };
      rozpoznawanie.start();
    } catch (e) {}
  }

  function zatrzymajAsystenta() {
    aktywny = false;
    clearInterval(timerPrzerwy);
    try { if (rozpoznawanie) rozpoznawanie.stop(); } catch (e) {}
    const btn = document.getElementById('btn-voice-coach');
    if (btn) {
      btn.textContent = '🎙️ TRYB GŁOSOWY (SIŁOWNIA)';
      btn.style.background = 'rgba(132,255,0,0.14)';
      btn.style.color = '#84ff00';
    }
    const badge = document.getElementById('vc-timer-badge');
    if (badge) badge.style.display = 'none';
    ustawStatusGłosowy('Asystent głosowy wyłączony.');
  }

  function uruchomAsystenta() {
    if (!SpeechRec) {
      alert('Twoja przeglądarka nie obsługuje rozpoznawania mowy. Otwórz aplikację w Google Chrome na telefonie.');
      return;
    }
    aktywny = true;
    listaCwiczen = pobierzCwiczeniaZPlanu();
    aktualneCwIdx = 0;
    aktualnaSeria = 1;

    const btn = document.getElementById('btn-voice-coach');
    if (btn) {
      btn.textContent = '⏹ WYŁĄCZ ASYSTENTA GŁOSOWEGO';
      btn.style.background = '#e10606';
      btn.style.color = '#ffffff';
    }

    const pierwsze = listaCwiczen[0] ? listaCwiczen[0].nazwa : 'pierwsze ćwiczenie z planu';
    mow('Tryb siłowni aktywny. Przerwa ustawiona na ' + domyslnaPrzerwa + ' sekund. Zaczynamy: ' + pierwsze + '. Powiedz seria zrobiona, gdy skończysz.', () => {
      if (aktywny) nasluchuj();
    });
  }

  function wstawPanelGlosowy() {
    if (document.getElementById('voice-coach-bar')) return;
    const cel = document.querySelector('#v-start .box, #p3 .box');
    if (!cel) return;

    const bar = document.createElement('div');
    bar.id = 'voice-coach-bar';
    bar.style.cssText = 'margin:10px 0;padding:11px;border-radius:12px;background:rgba(10,14,20,0.92);border:1px solid rgba(132,255,0,0.35);';
    bar.innerHTML = [
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">',
      '<button type="button" id="btn-voice-coach" style="flex:1;padding:10px 12px;border-radius:10px;border:1px solid #84ff00;background:rgba(132,255,0,0.14);color:#84ff00;font-weight:800;font-size:12px;cursor:pointer;">🎙️ TRYB GŁOSOWY (SIŁOWNIA)</button>',
      '<span id="vc-timer-badge" style="display:none;padding:8px 10px;border-radius:9px;background:#e10606;color:#fff;font-weight:900;font-size:12px;">Przerwa: 45s</span>',
      '</div>',
      '<div id="vc-status-txt" style="margin-top:6px;font-size:11px;color:#cbd5e1;line-height:1.4;">Komendy głosowe: „Seria zrobiona”, „Przerwa 60 sekund”, „Następne ćwiczenie”, „Zjadłem 200g kurczaka”.</div>'
    ].join('');

    cel.parentNode.insertBefore(bar, cel.nextSibling);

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
