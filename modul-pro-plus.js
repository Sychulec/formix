(function () {
  const WORKER_URL = 'https://' + ['formix-ai-api', 'mocop', 'workers', 'dev'].join('.');
  const PAYMENT_URL = 'https://naffy.io' + '/mocopwppl/formixapppl-yyr';
  const WYWIAD_KEY = 'formix_wywiad_pro_v1';
  const CHAT_LIMIT_KEY = 'formix_chat_usage_v1';
  const DEVICE_KEY = 'formix_device_uid_v1';
  const MAX_PYTAN_DZIENNIE = 15;
  let historiaCzatu = [];

  const BAZA_PRODUKTOW_PRO = [
    { nazwa: 'Skyr naturalny (150g)', kcal: 96, b: 18, t: 0.3, w: 6 },
    { nazwa: 'Polędwiczka wieprzowa (150g)', kcal: 162, b: 31, t: 3.5, w: 0 },
    { nazwa: 'Łosoś pieczony (120g)', kcal: 248, b: 24, t: 16, w: 0 },
    { nazwa: 'Dorsz na parze (150g)', kcal: 123, b: 27, t: 1, w: 0 },
    { nazwa: 'Twaróg chudy (150g)', kcal: 132, b: 27, t: 0.8, w: 5 },
    { nazwa: 'Mozzarella light (125g)', kcal: 196, b: 24, t: 10.5, w: 1.5 },
    { nazwa: 'Komosa ryżowa / Quinoa (70g)', kcal: 257, b: 10, t: 4.2, w: 45 },
    { nazwa: 'Kasza gryczana (70g)', kcal: 240, b: 8.8, t: 2.2, w: 48 },
    { nazwa: 'Bataty pieczone (200g)', kcal: 172, b: 3.2, t: 0.2, w: 40 },
    { nazwa: 'Chleb żytni na zakwasie (2 kromki)', kcal: 175, b: 5, t: 1, w: 36 },
    { nazwa: 'Wafle ryżowe naturalne (4 szt.)', kcal: 148, b: 3, t: 1, w: 31 },
    { nazwa: 'Odżywka białkowa WPC (30g)', kcal: 118, b: 23, t: 1.8, w: 2.2 },
    { nazwa: 'Masło orzechowe 100% (20g)', kcal: 119, b: 5.2, t: 9.8, w: 2.8 },
    { nazwa: 'Awokado (pół sztuki - 70g)', kcal: 112, b: 1.4, t: 10.3, w: 6 },
    { nazwa: 'Oliwa z oliwek (1 łyżka - 10g)', kcal: 88, b: 0, t: 10, w: 0 },
    { nazwa: 'Orzechy włoskie (25g)', kcal: 164, b: 3.8, t: 16.3, w: 3.4 },
    { nazwa: 'Borówki amerykańskie (100g)', kcal: 57, b: 0.7, t: 0.3, w: 14 },
    { nazwa: 'Banan (1 średni - 120g)', kcal: 107, b: 1.3, t: 0.4, w: 27 },
    { nazwa: 'Tofu naturalne wędzone (150g)', kcal: 189, b: 19, t: 10.5, w: 3.5 },
    { nazwa: 'Ciecierzyca gotowana (120g)', kcal: 197, b: 10.6, t: 3.1, w: 32.9 },
    { nazwa: 'Pierś z indyka (150g)', kcal: 158, b: 33, t: 2.2, w: 0 },
    { nazwa: 'Jaja kurze klasa M (3 szt.)', kcal: 215, b: 18.8, t: 14.5, w: 1.1 },
    { nazwa: 'Płatki jaglane (60g)', kcal: 218, b: 6.3, t: 2.1, w: 43 },
    { nazwa: 'Mleko migdałowe niesłodzone (250ml)', kcal: 33, b: 1, t: 2.8, w: 0.5 }
  ];

  const BAZA_CWICZEN_PRO = [
    { partia: 'Nogi / Pośladki', nazwa: 'Przysiad bułgarski z hantlami', zamiennik: 'Wykroki w tył przy podporze (łagodniejsze dla kolan)' },
    { partia: 'Nogi / Pośladki', nazwa: 'Rumuński martwy ciąg (RDL)', zamiennik: 'Hip Thrust ze sztangą / gumą (odciąża odcinek lędźwiowy)' },
    { partia: 'Nogi / Pośladki', nazwa: 'Wypychanie nóg na suwnicy (Leg Press)', zamiennik: 'Przysiad goblet z hantlem przy klatce' },
    { partia: 'Nogi / Pośladki', nazwa: 'Uginanie nóg leżąc na maszynie', zamiennik: 'Ściąganie piłki szwajcarskiej piętami leżąc' },
    { partia: 'Klatka piersiowa', nazwa: 'Wyciskanie hantli na ławce skośnej 30°', zamiennik: 'Wyciskanie na maszynie siedząc (bezpieczne dla barków)' },
    { partia: 'Klatka piersiowa', nazwa: 'Rozpiętki na bramie z linkami', zamiennik: 'Pompki na podwyższeniu z kontrolą fazy opuszczania' },
    { partia: 'Plecy', nazwa: 'Ściąganie drążka wyciągu górnego do klatki', zamiennik: 'Podciąganie australijskie na niskim drążku' },
    { partia: 'Plecy', nazwa: 'Wiosłowanie hantlem w oparciu o ławkę', zamiennik: 'Przyciąganie linki wyciągu dolnego siedząc (neutralny chwyt)' },
    { partia: 'Plecy', nazwa: 'Narciarz (ściąganie prostych rąk na wyciągu)', zamiennik: 'Przenoszenie hantla za głowę leżąc na ławce' },
    { partia: 'Barki', nazwa: 'Wznosy hantli bokiem z lekkim pochyleniem', zamiennik: 'Wznosy linki wyciągu dolnego jednorącz' },
    { partia: 'Barki', nazwa: 'Wyciskanie żołnierskie hantlami siedząc', zamiennik: 'Wyciskanie jednorącz półsztangą (Landmine Press)' },
    { partia: 'Barki', nazwa: 'Odwrotne rozpiętki na maszynie (tył barku)', zamiennik: 'Przyciąganie liny do twarzy (Face Pull)' },
    { partia: 'Ramiona', nazwa: 'Uginanie przedramion z hantlami chwytem młotkowym', zamiennik: 'Uginanie na wyciągu dolnym z liną' },
    { partia: 'Ramiona', nazwa: 'Prostowanie przedramion na wyciągu z drążkiem', zamiennik: 'Wyciskanie francuskie hantlami leżąc' },
    { partia: 'Brzuch / Core', nazwa: 'Allahy (skłony tułowia na wyciągu górnym)', zamiennik: 'Martwy robak (Dead Bug) z dociskiem lędźwi' },
    { partia: 'Brzuch / Core', nazwa: 'Deska boczna (Side Plank)', zamiennik: 'Spacer farmera z jednym ciężarem (Suitcase Carry)' }
  ];

  function pobierzDeviceId() {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      id = 'DEV-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  }

  // SYNCHRONIZACJA Z GŁÓWNYM KONTEM FORMIX ("fx_neon") NA 30 DNI
  function ustawPelnyDostep30Dni(kodVal, expiresAt) {
    try {
      localStorage.setItem('formix_pro', '1');
      localStorage.setItem('formix_sub', JSON.stringify({ active: true, code: kodVal, expiresAt: expiresAt }));
      const neon = JSON.parse(localStorage.getItem('fx_neon') || '{}');
      neon.pro = true;
      neon.proCode = kodVal;
      neon.proExpiresAt = expiresAt;
      localStorage.setItem('fx_neon', JSON.stringify(neon));
    } catch (e) {}
  }

  function sprawdzWaznosc30Dni() {
    try {
      const neon = JSON.parse(localStorage.getItem('fx_neon') || '{}');
      const sub = JSON.parse(localStorage.getItem('formix_sub') || '{}');
      const exp = neon.proExpiresAt || sub.expiresAt || 0;
      if (exp && Date.now() > exp) {
        neon.pro = false;
        delete neon.proExpiresAt;
        localStorage.setItem('fx_neon', JSON.stringify(neon));
        localStorage.removeItem('formix_pro');
        localStorage.setItem('formix_sub', JSON.stringify({ active: false, expired: true, expiresAt: exp }));
        return { aktywne: false, wygaslo: true, dni: 0 };
      }
      if (exp && Date.now() <= exp) {
        if (!neon.pro) {
          neon.pro = true;
          localStorage.setItem('fx_neon', JSON.stringify(neon));
        }
        const dni = Math.max(1, Math.ceil((exp - Date.now()) / (24 * 60 * 60 * 1000)));
        return { aktywne: true, wygaslo: false, dni: dni };
      }
      if (neon.pro === true || sub.active === true || localStorage.getItem('formix_pro') === '1') {
        return { aktywne: true, wygaslo: false, dni: 30 };
      }
      return { aktywne: false, wygaslo: false, dni: 0 };
    } catch (e) {
      return { aktywne: false, wygaslo: false, dni: 0 };
    }
  }
  sprawdzWaznosc30Dni();
  function pobierzWywiadPro() {
    try { return JSON.parse(localStorage.getItem(WYWIAD_KEY) || '{}'); } catch (e) { return {}; }
  }

  function pobierzProfilPelny() {
    const celNazwy = {
      strength: 'budowa siły i masy mięśniowej',
      recomp: 'redukcja tkanki tłuszczowej i ujędrnienie sylwetki',
      glutes: 'wzmocnienie pośladków, brzucha i poprawa proporcji'
    };
    try {
      const p = JSON.parse(localStorage.getItem('formix_profile') || '{}');
      const neon = JSON.parse(localStorage.getItem('fx_neon') || '{}');
      const kmEl = document.getElementById('km');
      const kcalVal = kmEl && kmEl.textContent ? kmEl.textContent.trim() : '';
      const rawCel = document.getElementById('igoal')?.value || neon.goal || p.goal || '';
      return {
        wiek: document.getElementById('iw')?.value || neon.w || p.age || '',
        waga: document.getElementById('im')?.value || neon.m || p.weight || '',
        wzrost: document.getElementById('ih')?.value || neon.h || p.height || '',
        cel: rawCel,
        celOpis: celNazwy[rawCel] || 'poprawa sprawności i sylwetki',
        kcal: neon.k || p.kcal || (kcalVal !== '2200' ? kcalVal : ''),
        wywiadPro: pobierzWywiadPro()
      };
    } catch (e) {
      return { wywiadPro: pobierzWywiadPro() };
    }
  }

  function pobierzLimitCzatu() {
    const dzis = new Date().toISOString().slice(0, 10);
    try {
      const d = JSON.parse(localStorage.getItem(CHAT_LIMIT_KEY) || '{}');
      const uzyte = d.date === dzis ? (d.count || 0) : 0;
      return { uzyte, pozostalo: Math.max(0, MAX_PYTAN_DZIENNIE - uzyte) };
    } catch (e) {
      return { uzyte: 0, pozostalo: MAX_PYTAN_DZIENNIE };
    }
  }

  function zapiszPytanieCzatu() {
    const dzis = new Date().toISOString().slice(0, 10);
    try {
      const d = JSON.parse(localStorage.getItem(CHAT_LIMIT_KEY) || '{}');
      const pop = d.date === dzis ? (d.count || 0) : 0;
      localStorage.setItem(CHAT_LIMIT_KEY, JSON.stringify({ date: dzis, count: pop + 1 }));
    } catch (e) {}
  }

  function dodajProduktDoBilansu(prod) {
    try {
      const dodaj = (id, ile) => {
        const el = document.getElementById(id);
        if (el) {
          const akt = parseFloat(el.textContent) || 0;
          el.textContent = Math.round((akt + ile) * 10) / 10;
        }
      };
      dodaj('kn', prod.kcal);
      dodaj('pn', prod.b);
      dodaj('fn', prod.t);
      dodaj('cn', prod.w);
      const msg = document.getElementById('pro-prod-msg');
      if (msg) {
        msg.style.display = 'block';
        msg.textContent = 'Dodano do dziennego bilansu: ' + prod.nazwa + ' (+' + prod.kcal + ' kcal)';
        setTimeout(() => { msg.style.display = 'none'; }, 3000);
      }
    } catch (e) {}
  }

  async function weryfikujKodNaSerwerze(kodVal) {
    const r = await fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'verify_code', kod: kodVal, deviceId: pobierzDeviceId() })
    });
    return await r.json();
  }
  function renderujWidokPro() {
    const kontener = document.getElementById('v-proplus');
    if (!kontener) return;

    const info = sprawdzWaznosc30Dni();

    if (!info.aktywne) {
      kontener.innerHTML = [
        '<div class="box">',
        '<div style="text-align:center;">',
        '<div style="font-size:10.5px;letter-spacing:2px;color:#84ff00;font-weight:800;margin-bottom:6px;">FORMIX PRO+ • DOSTĘP 30-DNIOWY</div>',
        '<h3 style="margin:0 0 6px;font-size:18px;">' + (info.wygaslo ? 'Twój 30-dniowy dostęp wygasł' : 'Aktywuj pełny FORMIX PRO+ (30 dni)') + '</h3>',
        '<p class="sub" style="margin:0 0 12px;line-height:1.45;">Wszystkie Twoje zapisane dane i plan zostają zachowane. Wpisz swój jednorazowy kod z maila (ważny na 1 urządzeniu przez 30 dni):</p>',
        '</div>',
        '<input id="pro-code-input" placeholder="Wpisz kod np. FX-8492-A7C1" style="text-align:center;letter-spacing:1.5px;font-weight:800;text-transform:uppercase;margin-bottom:8px;">',
        '<button type="button" id="btn-activate-code" class="btn" style="margin-bottom:8px;">AKTYWUJ CAŁY FORMIX NA 30 DNI</button>',
        '<div id="pro-code-msg" style="display:none;text-align:center;font-size:12px;font-weight:700;margin-bottom:10px;"></div>',
        '<div style="text-align:left;background:rgba(255,255,255,0.04);border:1px solid rgba(132,255,0,0.25);border-radius:11px;padding:10px;font-size:11.5px;line-height:1.55;color:#cbd5e1;margin-bottom:12px;">',
        '✓ <b>Pełny dostęp do całego planu treningowego i diety</b> (bez limitu 7 dni)<br>',
        '✓ <b>Czat z Trenerem i Dietetykiem AI 24/7</b> (15 pytań dziennie)<br>',
        '✓ <b>Szczegółowy wywiad PRO (12 pytań)</b> — kontuzje, tryb pracy, wykluczenia<br>',
        '✓ <b>Baza PRO+</b> — +24 produkty do bilansu oraz +16 ćwiczeń z zamiennikami',
        '</div>',
        '<a href="' + PAYMENT_URL + '" target="_blank" rel="noopener" class="btn2" style="display:block;text-decoration:none;text-align:center;color:#84ff00;border-color:#84ff00;font-size:12.5px;">NIE MASZ KODU? KUP DOSTĘP NA NAFFY (KOD: START10)</a>',
        '</div>'
      ].join('');

      document.getElementById('btn-activate-code').addEventListener('click', async () => {
        const inp = document.getElementById('pro-code-input');
        const msg = document.getElementById('pro-code-msg');
        const kodVal = (inp.value || '').trim().toUpperCase();
        if (!kodVal) return;

        msg.style.display = 'block';
        msg.style.color = '#84ff00';
        msg.textContent = 'Weryfikacja kodu na serwerze...';

        try {
          const j = await weryfikujKodNaSerwerze(kodVal);
          if (!j.ok || !j.expiresAt) {
            msg.style.color = '#f87171';
            msg.textContent = j.error || 'Nie udało się aktywować kodu.';
            return;
          }
          ustawPelnyDostep30Dni(kodVal, j.expiresAt);
          msg.style.color = '#84ff00';
          msg.textContent = 'Aktywowano cały FORMIX PRO+ na 30 dni! Odświeżam...';
          setTimeout(() => { location.reload(); }, 900);
        } catch (err) {
          msg.style.color = '#f87171';
          msg.textContent = 'Błąd połączenia z serwerem weryfikacji.';
        }
      });
      return;
    }

    const w = pobierzWywiadPro();
    const limitCzatu = pobierzLimitCzatu();

    kontener.innerHTML = [
      '<div class="box">',
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">',
      '<span style="font-size:10px;letter-spacing:1.5px;color:#84ff00;font-weight:800;">FORMIX PRO+ • AKTYWNY</span>',
      '<span style="font-size:10.5px;background:rgba(132,255,0,0.14);color:#a3e635;padding:2px 8px;border-radius:6px;font-weight:700;">Pozostało: ' + info.dni + ' dni</span>',
      '</div>',
      '<h3 style="margin:0 0 10px;font-size:17px;">Centrum Trenera i Dietetyka PRO</h3>',
      '<div class="g3" style="margin-bottom:12px;">',
      '<button type="button" id="subtab-chat" class="btn2" style="border-color:#84ff00;color:#84ff00;font-size:11px;padding:9px 6px;">Czat AI 24/7</button>',
      '<button type="button" id="subtab-wywiad" class="btn2" style="font-size:11px;padding:9px 6px;">Wywiad 12 pyt.</button>',
      '<button type="button" id="subtab-baza" class="btn2" style="font-size:11px;padding:9px 6px;">Baza PRO+</button>',
      '</div>',

      '<div id="pro-panel-chat">',
      '<div style="font-size:11px;color:#a3e635;margin-bottom:8px;">Pozostało pytań dzisiaj: <b id="chat-limit-txt">' + limitCzatu.pozostalo + ' / ' + MAX_PYTAN_DZIENNIE + '</b> (AI uwzględnia Twój wywiad PRO)</div>',
      '<div id="pro-chat-box" style="background:rgba(5,7,11,0.85);border:1px solid rgba(132,255,0,0.25);border-radius:10px;padding:10px;height:190px;overflow-y:auto;font-size:12px;line-height:1.45;margin-bottom:8px;">',
      '<div style="color:#cbd5e1;"><b style="color:#84ff00;">Trener AI FORMIX:</b> Cześć! Znam Twoje parametry i wywiad PRO. Zapytaj o zamiennik ćwiczenia przy bólu, technikę, makroskładniki lub szybki pomysł na posiłek.</div>',
      '</div>',
      '<textarea id="pro-chat-input" rows="2" placeholder="Np. Boli mnie kolano przy przysiadzie, czym zastąpić? Albo: Zaproponuj kolację na 500 kcal..." style="width:100%;background:rgba(8,11,16,0.9);color:#fff;border:1px solid rgba(118,255,3,0.35);border-radius:10px;padding:9px;font-size:13px;margin-bottom:8px;"></textarea>',
      '<button type="button" id="btn-pro-send" class="btn">Wyślij pytanie do Trenera AI</button>',
      '</div>',

      '<div id="pro-panel-wywiad" style="display:none;">',
      '<p class="sub" style="margin:0 0 10px;line-height:1.4;">Uzupełnij dodatkowe informacje (pytania 6–12 wywiadu trenerskiego), aby Trener AI dopasowywał odpowiedzi pod Twoje ograniczenia i tryb dnia.</p>',
      '<div style="margin-bottom:8px;"><span class="sub">6–7. Kontuzje, bóle stawów lub ograniczenia ruchowe</span><input id="wp-kontuzje" value="' + (w.kontuzje || '') + '" placeholder="np. lekki ból prawego kolana, brak kontuzji"></div>',
      '<div style="margin-bottom:8px;"><span class="sub">8. Tryb pracy i średnia aktywność w ciągu dnia</span><input id="wp-praca" value="' + (w.praca || '') + '" placeholder="np. praca siedząca + ok. 7000 kroków"></div>',
      '<div class="g2" style="margin-bottom:8px;">',
      '<div><span class="sub">9. Czas na 1 trening</span><input id="wp-czas" value="' + (w.czas || '60 min') + '" placeholder="np. 45–60 min"></div>',
      '<div><span class="sub">10. Posiłki dziennie</span><input id="wp-posilki" value="' + (w.posilki || '4') + '" placeholder="np. 3 lub 4"></div>',
      '</div>',
      '<div style="margin-bottom:8px;"><span class="sub">11. Wykluczenia i nietolerancje pokarmowe</span><input id="wp-wykluczenia" value="' + (w.wykluczenia || '') + '" placeholder="np. bez laktozy, nie jem ryb, brak"></div>',
      '<div style="margin-bottom:10px;"><span class="sub">12. Jak wygląda Twój typowy dzień jedzenia?</span><textarea id="wp-jadlospis" rows="2" placeholder="np. rano owsianka, obiad kurczak z ryżem, wieczorem kanapki" style="width:100%;background:rgba(8,11,16,0.9);color:#fff;border:1px solid rgba(118,255,3,0.35);border-radius:10px;padding:9px;font-size:13px;margin-top:4px;">' + (w.jadlospis || '') + '</textarea></div>',
      '<button type="button" id="btn-wp-save" class="btn">Zapisz wywiad PRO</button>',
      '<div id="wp-saved-msg" style="display:none;text-align:center;color:#84ff00;font-size:12px;font-weight:700;margin-top:8px;">Wywiad PRO zapisany — Trener AI już z niego korzysta!</div>',
      '</div>',

      '<div id="pro-panel-baza" style="display:none;">',
      '<div style="font-size:11px;font-weight:800;color:#84ff00;margin-bottom:6px;">Dodatkowe produkty PRO (+1 kliknięcie do bilansu dnia)</div>',
      '<div id="pro-prod-msg" style="display:none;background:rgba(132,255,0,0.15);color:#a3e635;padding:6px 8px;border-radius:8px;font-size:11px;font-weight:700;margin-bottom:6px;"></div>',
      '<div id="pro-prod-list" style="max-height:175px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;margin-bottom:12px;"></div>',
      '<div style="font-size:11px;font-weight:800;color:#84ff00;margin-bottom:6px;">Rozszerzona biblioteka ćwiczeń PRO + zamienniki</div>',
      '<div id="pro-ex-list" style="max-height:175px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;"></div>',
      '</div>',
      '</div>'
    ].join('');
    const prodListEl = document.getElementById('pro-prod-list');
    BAZA_PRODUKTOW_PRO.forEach((p) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.04);border-radius:8px;padding:7px 9px;font-size:11px;';
      row.innerHTML = '<div><b style="color:#f8fafc;">' + p.nazwa + '</b><div style="color:#94a3b8;font-size:10px;">' + p.kcal + ' kcal • B:' + p.b + 'g T:' + p.t + 'g W:' + p.w + 'g</div></div>';
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn2';
      addBtn.style.cssText = 'padding:5px 9px;font-size:11px;color:#84ff00;border-color:rgba(132,255,0,0.4);';
      addBtn.textContent = '+ Dodaj';
      addBtn.addEventListener('click', () => dodajProduktDoBilansu(p));
      row.appendChild(addBtn);
      prodListEl.appendChild(row);
    });

    const exListEl = document.getElementById('pro-ex-list');
    BAZA_CWICZEN_PRO.forEach((c) => {
      const card = document.createElement('div');
      card.style.cssText = 'background:rgba(255,255,255,0.04);border-radius:8px;padding:8px 9px;font-size:11px;line-height:1.4;';
      card.innerHTML = '<div style="color:#84ff00;font-size:9.5px;font-weight:800;">' + c.partia.toUpperCase() + '</div><b style="color:#fff;">' + c.nazwa + '</b><div style="color:#cbd5e1;font-size:10.5px;margin-top:2px;">Zamiennik: ' + c.zamiennik + '</div>';
      exListEl.appendChild(card);
    });

    const tabs = [
      { btn: 'subtab-chat', panel: 'pro-panel-chat' },
      { btn: 'subtab-wywiad', panel: 'pro-panel-wywiad' },
      { btn: 'subtab-baza', panel: 'pro-panel-baza' }
    ];
    tabs.forEach((t) => {
      document.getElementById(t.btn).addEventListener('click', () => {
        tabs.forEach((x) => {
          document.getElementById(x.panel).style.display = x.panel === t.panel ? 'block' : 'none';
          const b = document.getElementById(x.btn);
          b.style.borderColor = x.btn === t.btn ? '#84ff00' : 'rgba(118,255,3,0.3)';
          b.style.color = x.btn === t.btn ? '#84ff00' : '#e2e8f0';
        });
      });
    });

    document.getElementById('btn-wp-save').addEventListener('click', () => {
      const dane = {
        kontuzje: document.getElementById('wp-kontuzje').value.trim(),
        praca: document.getElementById('wp-praca').value.trim(),
        czas: document.getElementById('wp-czas').value.trim(),
        posilki: document.getElementById('wp-posilki').value.trim(),
        wykluczenia: document.getElementById('wp-wykluczenia').value.trim(),
        jadlospis: document.getElementById('wp-jadlospis').value.trim()
      };
      localStorage.setItem(WYWIAD_KEY, JSON.stringify(dane));
      const msg = document.getElementById('wp-saved-msg');
      msg.style.display = 'block';
      setTimeout(() => { msg.style.display = 'none'; }, 3000);
    });
    const btnSend = document.getElementById('btn-pro-send');
    const chatInput = document.getElementById('pro-chat-input');
    const chatBox = document.getElementById('pro-chat-box');

    btnSend.addEventListener('click', async () => {
      const txt = chatInput.value.trim();
      if (!txt) return;
      if (pobierzLimitCzatu().pozostalo <= 0) {
        chatBox.innerHTML += '<div style="margin-top:8px;color:#facc15;">Wykorzystano dzienny limit 15 pytań do Trenera AI. Kolejne pytania odblokują się jutro.</div>';
        return;
      }

      chatBox.innerHTML += '<div style="margin-top:8px;color:#fff;"><b style="color:#94a3b8;">Ty:</b> ' + txt.replace(/</g, '&lt;') + '</div>';
      chatInput.value = '';
      btnSend.disabled = true;
      btnSend.textContent = 'Trener AI analizuje...';
      chatBox.scrollTop = chatBox.scrollHeight;

      try {
        const res = await fetch(WORKER_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: 'czat',
            pytanie: txt,
            profil: pobierzProfilPelny(),
            historia: historiaCzatu
          })
        });
        const json = await res.json();
        if (!json.ok || !json.reply) {
          chatBox.innerHTML += '<div style="margin-top:8px;color:#f87171;">' + (json.error || 'Nie udało się uzyskać odpowiedzi.') + '</div>';
        } else {
          zapiszPytanieCzatu();
          const lim = pobierzLimitCzatu();
          const limEl = document.getElementById('chat-limit-txt');
          if (limEl) limEl.textContent = lim.pozostalo + ' / ' + MAX_PYTAN_DZIENNIE;

          historiaCzatu.push({ role: 'user', text: txt }, { role: 'ai', text: json.reply });
          chatBox.innerHTML += '<div style="margin-top:8px;color:#e2e8f0;"><b style="color:#84ff00;">Trener AI:</b> ' + json.reply.replace(/</g, '&lt;').replace(/\n/g, '<br>') + '</div>';
        }
      } catch (e) {
        chatBox.innerHTML += '<div style="margin-top:8px;color:#f87171;">Błąd połączenia z serwerem AI. Spróbuj ponownie.</div>';
      } finally {
        btnSend.disabled = false;
        btnSend.textContent = 'Wyślij pytanie do Trenera AI';
        chatBox.scrollTop = chatBox.scrollHeight;
      }
    });
  }

  // PRZECHWYCENIE GŁÓWNEGO PRZYCISKU "AKTYWUJ" W USTAWIENIACH / BLOKADZIE KONTA
  document.addEventListener('click', async (e) => {
    const btn = e.target && e.target.closest('button');
    if (!btn || btn.id === 'btn-activate-code') return;
    if ((btn.textContent || '').trim().toUpperCase() !== 'AKTYWUJ') return;

    const kontener = btn.parentElement;
    const inp = kontener && kontener.querySelector('input');
    const kodVal = inp ? (inp.value || '').trim().toUpperCase() : '';
    if (!kodVal.startsWith('FX-')) return;

    e.preventDefault();
    e.stopImmediatePropagation();
    btn.disabled = true;
    const staryTxt = btn.textContent;
    btn.textContent = '...';

    try {
      const j = await weryfikujKodNaSerwerze(kodVal);
      if (!j.ok || !j.expiresAt) {
        alert(j.error || 'Nieprawidłowy kod aktywacyjny.');
      } else {
        ustawPelnyDostep30Dni(kodVal, j.expiresAt);
        alert('Aktywowano pełny FORMIX PRO+ na 30 dni! Wszystkie Twoje zapisane dane zostały zachowane.');
        location.reload();
      }
    } catch (err) {
      alert('Błąd połączenia z serwerem weryfikacji.');
    } finally {
      btn.disabled = false;
      btn.textContent = staryTxt;
    }
  }, true);

  function inicjujProPlus() {
    const p3 = document.getElementById('p3');
    const nav = document.querySelector('.nav');
    if (!p3 || !nav || document.getElementById('nav-proplus')) return;

    if (!document.getElementById('v-proplus')) {
      const sekcja = document.createElement('div');
      sekcja.id = 'v-proplus';
      sekcja.style.display = 'none';
      p3.appendChild(sekcja);
    }

    const liczbaKolumn = nav.querySelectorAll('button').length + 1;
    nav.style.gridTemplateColumns = 'repeat(' + liczbaKolumn + ', 1fr)';

    const btn = document.createElement('button');
    btn.id = 'nav-proplus';
    btn.type = 'button';
    btn.textContent = 'PRO+';
    btn.style.color = '#84ff00';
    nav.appendChild(btn);

    btn.addEventListener('click', () => {
      renderujWidokPro();
      document.querySelectorAll('#p3 > div[id^="v-"]').forEach((v) => {
        v.style.display = v.id === 'v-proplus' ? 'block' : 'none';
      });
      nav.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
    });

    nav.querySelectorAll('button:not(#nav-proplus)').forEach((other) => {
      other.addEventListener('click', () => {
        const vPro = document.getElementById('v-proplus');
        if (vPro) vPro.style.display = 'none';
        btn.classList.remove('on');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicjujProPlus);
  } else {
    inicjujProPlus();
  }
})();
