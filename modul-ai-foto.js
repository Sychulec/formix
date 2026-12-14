(function () {
  const WORKER_URL = 'https://' + ['formix-ai-api', 'mocop', 'workers', 'dev'].join('.');
  const STORAGE_KEY = 'formix_ai_usage_v1';
  let wybranyTryb = 'sylwetka';

  function czyPro() {
    try {
      const s = JSON.parse(localStorage.getItem('formix_sub') || '{}');
      return s.active === true || localStorage.getItem('formix_pro') === '1';
    } catch (e) {
      return false;
    }
  }

  function pobierzStanLimitu() {
    const dzis = new Date().toISOString().slice(0, 10);
    const maxLimit = czyPro() ? 3 : 2;
    try {
      const dane = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (czyPro()) {
        const uzyte = dane.date === dzis ? (dane.count || 0) : 0;
        return { uzyte, max: maxLimit, pozostalo: Math.max(0, maxLimit - uzyte), isPro: true };
      } else {
        const uzyte = dane.trialCount || 0;
        return { uzyte, max: maxLimit, pozostalo: Math.max(0, maxLimit - uzyte), isPro: false };
      }
    } catch (e) {
      return { uzyte: 0, max: maxLimit, pozostalo: maxLimit, isPro: czyPro() };
    }
  }

  function zapiszZuzycieSkanu() {
    const dzis = new Date().toISOString().slice(0, 10);
    try {
      const dane = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (czyPro()) {
        const poprzednie = dane.date === dzis ? (dane.count || 0) : 0;
        dane.date = dzis;
        dane.count = poprzednie + 1;
      } else {
        dane.trialCount = (dane.trialCount || 0) + 1;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dane));
    } catch (e) {}
  }

  function odswiezPasekLimitu() {
    const infoEl = document.getElementById('ai-limit-badge');
    const btnPick = document.getElementById('btn-ai-pick');
    if (!infoEl || !btnPick) return;

    const stan = pobierzStanLimitu();
    infoEl.textContent = stan.isPro
      ? 'Limit dzienny PRO: pozostało ' + stan.pozostalo + ' / ' + stan.max + ' analiz dzisiaj'
      : 'Wersja próbna: pozostało ' + stan.pozostalo + ' / ' + stan.max + ' bezpłatnych analiz AI';

    if (stan.pozostalo <= 0) {
      btnPick.disabled = true;
      btnPick.style.opacity = '0.55';
      btnPick.style.cursor = 'not-allowed';
      btnPick.textContent = stan.isPro
        ? 'Limit dzienny wykorzystany (odnowi się jutro)'
        : 'Limit próbny wykorzystany — odblokuj dostęp PRO';
    } else {
      btnPick.disabled = false;
      btnPick.style.opacity = '1';
      btnPick.style.cursor = 'pointer';
      btnPick.textContent = 'Wybierz zdjęcie lub zrób fotografię';
    }
  }

  function pobierzProfil() {
    const celNazwy = {
      strength: 'Budowa siły i masy mięśniowej',
      recomp: 'Redukcja tkanki tłuszczowej i ujędrnienie',
      glutes: 'Wzmocnienie pośladków, brzucha i proporcji'
    };
    try {
      const p = JSON.parse(localStorage.getItem('formix_profile') || '{}');
      const kmEl = document.getElementById('km');
      const kcalVal = kmEl && kmEl.textContent ? kmEl.textContent.trim() : '';
      const rawCel = document.getElementById('igoal')?.value || p.goal || '';
      return {
        wiek: document.getElementById('iw')?.value || p.age || '',
        waga: document.getElementById('im')?.value || p.weight || '',
        wzrost: document.getElementById('ih')?.value || p.height || '',
        cel: rawCel,
        celOpis: celNazwy[rawCel] || 'Poprawa sprawności i sylwetki',
        kcal: p.kcal || (kcalVal !== '2200' ? kcalVal : '')
      };
    } catch (e) {
      return {};
    }
  }

  function obliczBMI(waga, wzrost) {
    const w = parseFloat(waga);
    const h = parseFloat(wzrost) / 100;
    if (!w || !h) return null;
    const bmi = (w / (h * h)).toFixed(1);
    let opis = 'prawidłowa masa ciała';
    if (bmi < 18.5) opis = 'niedowaga';
    else if (bmi >= 25 && bmi < 30) opis = 'nadwaga';
    else if (bmi >= 30) opis = 'otyłość';
    return bmi + ' (' + opis + ')';
  }

  function przygotujObraz(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 960;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
            else { w = Math.round((w * maxDim) / h); h = maxDim; }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          resolve({ base64: dataUrl.split(',')[1], mimeType: 'image/jpeg', preview: dataUrl });
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function renderujRaportSylwetki(d, previewUrl, profil) {
    const bmiTekst = obliczBMI(profil.waga, profil.wzrost);
    const maDaneAnkiety = profil.wiek || profil.wzrost || profil.waga || profil.kcal;

    const blokAnkiety = maDaneAnkiety
      ? '<div style="font-size:11px;line-height:1.5;color:#cbd5e1;">' +
        (profil.wiek ? '• Wiek: <b>' + profil.wiek + ' lat</b><br>' : '') +
        (profil.wzrost ? '• Wzrost: <b>' + profil.wzrost + ' cm</b><br>' : '') +
        (profil.waga ? '• Waga: <b>' + profil.waga + ' kg</b><br>' : '') +
        (bmiTekst ? '• BMI: <b>' + bmiTekst + '</b><br>' : '') +
        '• Cel: <b>' + (profil.celOpis || 'Poprawa sprawności') + '</b>' +
        (profil.kcal ? '<br>• Zapotrzebowanie wg kalkulatora: <b style="color:#84ff00;">' + profil.kcal + ' kcal</b>' : '') +
        '</div>'
      : '<div style="font-size:11px;line-height:1.45;color:#94a3b8;">Nie uzupełniono jeszcze profilu w zakładce <b>START</b>. Wpisz wiek, wagę i wzrost, aby połączyć obserwacje AI z Twoim BMI i zapotrzebowaniem kalorycznym.</div>';

    return [
      '<div style="background:linear-gradient(180deg,#0b1019 0%,#06090f 100%);border:1px solid rgba(132,255,0,0.4);border-radius:16px;padding:14px;color:#f8fafc;margin-top:12px;">',
      '<div style="text-align:center;margin-bottom:12px;">',
      '<div style="font-size:10px;letter-spacing:1.8px;color:#84ff00;font-weight:800;">FORMIX AI COACH • ANALIZA POSTAWY</div>',
      '<div style="font-size:14.5px;font-weight:900;margin-top:3px;">RAPORT FUNKCJONALNY</div>',
      '<div style="display:inline-block;margin-top:4px;padding:2px 8px;border:1px solid rgba(132,255,0,0.3);border-radius:6px;font-size:9.5px;color:#a3e635;">PRZETWARZANE W LOCIE • BEZ ZAPISU ZDJĘCIA</div>',
      '</div>',

      '<div style="display:grid;grid-template-columns:115px 1fr;gap:10px;align-items:start;margin-bottom:12px;">',
      '<div style="border:1px solid rgba(132,255,0,0.3);border-radius:10px;overflow:hidden;background:#05070b;">',
      '<img src="' + previewUrl + '" style="width:100%;height:150px;object-fit:cover;display:block;" />',
      '<div style="background:rgba(5,7,11,0.9);padding:4px;text-align:center;font-size:9px;color:#94a3b8;">Podgląd lokalny</div>',
      '</div>',

      '<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:9px;">',
      '<div style="font-size:9.5px;font-weight:800;letter-spacing:0.8px;color:#94a3b8;margin-bottom:4px;">1. DANE Z TWOJEJ ANKIETY</div>',
      blokAnkiety,
      '</div>',
      '</div>',

      '<div style="background:rgba(132,255,0,0.06);border:1px solid rgba(132,255,0,0.28);border-radius:10px;padding:10px;margin-bottom:10px;">',
      '<div style="font-size:9.5px;font-weight:800;letter-spacing:0.8px;color:#84ff00;margin-bottom:4px;">2. OBSERWACJE WIZUALNE AI (SZACUNEK)</div>',
      '<div style="font-size:11.5px;color:#f1f5f9;line-height:1.45;margin-bottom:8px;">' + (d.obserwacjaGlowna || '') + '</div>',
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">',
      '<div style="background:rgba(0,0,0,0.28);border-radius:8px;padding:8px;">',
      '<div style="font-size:10px;font-weight:800;color:#84ff00;margin-bottom:4px;">ATUTY POSTAWY</div>',
      '<div style="font-size:11px;line-height:1.45;color:#e2e8f0;">' + (d.mocneStrony || []).map((x) => '• ' + x).join('<br>') + '</div>',
      '</div>',
      '<div style="background:rgba(0,0,0,0.28);border-radius:8px;padding:8px;">',
      '<div style="font-size:10px;font-weight:800;color:#facc15;margin-bottom:4px;">PRIORYTETY RUCHOWE</div>',
      '<div style="font-size:11px;line-height:1.45;color:#e2e8f0;">' + (d.priorytetyRuchowe || []).map((x) => '• ' + x).join('<br>') + '</div>',
      '</div>',
      '</div>',
      '</div>',

      '<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(132,255,0,0.3);border-radius:10px;padding:10px;">',
      '<div style="font-size:9.5px;font-weight:800;letter-spacing:0.8px;color:#84ff00;margin-bottom:5px;">3. NAJBLIŻSZE KROKI W PLANIE FORMIX</div>',
      '<div style="font-size:11.5px;line-height:1.5;color:#e2e8f0;">' + (d.krokiWPlanie || []).map((x) => '✓ ' + x).join('<br>') + '</div>',
      '</div>',

      '<div style="font-size:9.5px;color:#64748b;text-align:center;margin-top:9px;line-height:1.4;">Obserwacje wizualne mają charakter orientacyjny i edukacyjny. Nie stanowią oceny medycznej ani gwarancji określonych rezultatów.</div>',
      '</div>'
    ].join('');
  }

  function renderujRaportPosilku(d, previewUrl) {
    return [
      '<div style="background:linear-gradient(180deg,#0b1019 0%,#06090f 100%);border:1px solid rgba(132,255,0,0.4);border-radius:16px;padding:14px;color:#f8fafc;margin-top:12px;">',
      '<div style="font-size:10px;letter-spacing:1.8px;color:#84ff00;font-weight:800;">FORMIX AI COACH • SZACOWANIE POSIŁKU</div>',
      '<div style="font-size:15.5px;font-weight:900;margin:3px 0 2px;">' + (d.nazwaPosilku || 'Rozpoznany posiłek') + '</div>',
      '<div style="font-size:10px;color:#94a3b8;margin-bottom:10px;">Wartości szacunkowe określone wyłącznie na podstawie obrazu</div>',
      '<div style="display:grid;grid-template-columns:110px 1fr;gap:10px;align-items:center;margin-bottom:10px;">',
      '<img src="' + previewUrl + '" style="width:110px;height:110px;object-fit:cover;border-radius:10px;border:1px solid rgba(132,255,0,0.35);" />',
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center;">',
      '<div style="background:rgba(132,255,0,0.12);border-radius:8px;padding:7px;"><b style="color:#84ff00;font-size:15px;">~' + (d.kcal || 0) + '</b><div style="font-size:10px;color:#94a3b8;">KCAL (SZAC.)</div></div>',
      '<div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:7px;"><b style="color:#fff;font-size:15px;">~' + (d.bialko || 0) + 'g</b><div style="font-size:10px;color:#94a3b8;">BIAŁKO</div></div>',
      '<div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:7px;"><b style="color:#fff;font-size:15px;">~' + (d.tluszcze || 0) + 'g</b><div style="font-size:10px;color:#94a3b8;">TŁUSZCZE</div></div>',
      '<div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:7px;"><b style="color:#fff;font-size:15px;">~' + (d.wegle || 0) + 'g</b><div style="font-size:10px;color:#94a3b8;">WĘGLE</div></div>',
      '</div></div>',
      '<div style="background:rgba(255,255,255,0.04);border-radius:10px;padding:9px;font-size:11.5px;line-height:1.45;margin-bottom:8px;">',
      '<b style="color:#84ff00;">Rozpoznane składniki (szacunek wizualny):</b><br>' + (d.skladniki || []).map((x) => '• ' + x).join('<br>'),
      '</div>',
      '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.45;">' + (d.komentarz || '') + '</div>',
      '</div>'
    ].join('');
  }

  function zbudujWidokAI() {
    const p3 = document.getElementById('p3');
    if (!p3 || document.getElementById('v-aifoto')) return;

    const sekcja = document.createElement('div');
    sekcja.id = 'v-aifoto';
    sekcja.style.display = 'none';
    sekcja.innerHTML = [
      '<div class="box">',
      '<div style="font-size:10.5px;letter-spacing:1.8px;color:#84ff00;font-weight:800;margin-bottom:4px;">FORMIX AI COACH • ANALIZA W LOCIE</div>',
      '<h3 style="margin:0 0 6px;font-size:17px;">Wstępna analiza postawy i posiłków</h3>',
      '<p class="sub" style="margin:0 0 8px;line-height:1.45;">Zdjęcie jest analizowane w pamięci i <b style="color:#e2e8f0;">nie jest zapisywane</b> w aplikacji. Nieprzydatne ujęcia są odrzucane bez zużycia limitu.</p>',
      '<div style="background:rgba(255,255,255,0.04);border-left:3px solid #84ff00;padding:7px 9px;font-size:11px;color:#cbd5e1;margin-bottom:10px;line-height:1.4;">',
      '<b>Wskazówka do zdjęcia postawy:</b> stań przodem lub bokiem w dobrym świetle tak, aby widoczny był tułów i linia barków (unikaj selfie samej twarzy i ujęć na siedząco).',
      '</div>',
      '<div id="ai-limit-badge" style="background:rgba(132,255,0,0.1);border:1px solid rgba(132,255,0,0.35);border-radius:10px;padding:7px 10px;font-size:11.5px;font-weight:800;color:#a3e635;text-align:center;margin-bottom:12px;"></div>',
      '<div class="g2" style="margin-bottom:12px;">',
      '<button type="button" id="ai-mode-body" class="btn2" style="border-color:#84ff00;color:#84ff00;font-size:12px;">Analiza postawy</button>',
      '<button type="button" id="ai-mode-meal" class="btn2" style="font-size:12px;">Szacowanie posiłku</button>',
      '</div>',
      '<input type="file" id="ai-photo-input" accept="image/*" style="display:none;" />',
      '<button type="button" id="btn-ai-pick" class="btn">Wybierz zdjęcie lub zrób fotografię</button>',
      '<div id="ai-status" style="display:none;margin-top:12px;text-align:center;color:#84ff00;font-size:12.5px;font-weight:700;line-height:1.4;"></div>',
      '<div id="ai-report-container"></div>',
      '</div>'
    ].join('');
    p3.appendChild(sekcja);

    odswiezPasekLimitu();

    const btnBody = document.getElementById('ai-mode-body');
    const btnMeal = document.getElementById('ai-mode-meal');
    const input = document.getElementById('ai-photo-input');
    const btnPick = document.getElementById('btn-ai-pick');

    btnBody.addEventListener('click', () => {
      wybranyTryb = 'sylwetka';
      btnBody.style.borderColor = '#84ff00'; btnBody.style.color = '#84ff00';
      btnMeal.style.borderColor = 'rgba(118,255,3,0.3)'; btnMeal.style.color = '#e2e8f0';
    });

    btnMeal.addEventListener('click', () => {
      wybranyTryb = 'posilek';
      btnMeal.style.borderColor = '#84ff00'; btnMeal.style.color = '#84ff00';
      btnBody.style.borderColor = 'rgba(118,255,3,0.3)'; btnBody.style.color = '#e2e8f0';
    });

    btnPick.addEventListener('click', () => {
      if (pobierzStanLimitu().pozostalo <= 0) return;
      input.click();
    });

    input.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      if (pobierzStanLimitu().pozostalo <= 0) {
        odswiezPasekLimitu();
        return;
      }

      const status = document.getElementById('ai-status');
      const container = document.getElementById('ai-report-container');
      status.style.display = 'block';
      status.style.color = '#84ff00';
      status.textContent = 'Weryfikacja jakości obrazu i analiza w locie...';
      container.innerHTML = '';

      try {
        const prepared = await przygotujObraz(file);
        const profil = pobierzProfil();

        const res = await fetch(WORKER_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: prepared.base64,
            mimeType: prepared.mimeType,
            mode: wybranyTryb,
            profil: profil,
          }),
        });

        const json = await res.json();
        if (!json.ok || !json.data) {
          status.style.color = '#facc15';
          status.textContent = json.error || 'Zdjęcie nie spełnia wymogów jakościowych. Spróbuj ponownie (limit nie został zużyty).';
          return;
        }

        zapiszZuzycieSkanu();
        odswiezPasekLimitu();

        status.style.color = '#84ff00';
        status.textContent = 'Analiza zakończona (obraz nie został zapisany w bazie)';
        container.innerHTML =
          wybranyTryb === 'sylwetka'
            ? renderujRaportSylwetki(json.data, prepared.preview, profil)
            : renderujRaportPosilku(json.data, prepared.preview);
      } catch (err) {
        status.style.color = '#f87171';
        status.textContent = 'Błąd połączenia z usługą analizy. Spróbuj ponownie za chwilę.';
      } finally {
        input.value = '';
      }
    });
  }

  function dodajSzostaZakladke() {
    const nav = document.querySelector('.nav');
    if (!nav || document.getElementById('nav-aifoto')) return;

    nav.style.gridTemplateColumns = 'repeat(6, 1fr)';
    const btn = document.createElement('button');
    btn.id = 'nav-aifoto';
    btn.type = 'button';
    btn.textContent = 'AI FOTO';
    nav.insertBefore(btn, nav.firstChild);

    btn.addEventListener('click', () => {
      zbudujWidokAI();
      odswiezPasekLimitu();
      document.querySelectorAll('#p3 > div[id^="v-"]').forEach((v) => {
        v.style.display = v.id === 'v-aifoto' ? 'block' : 'none';
      });
      nav.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
    });

    nav.querySelectorAll('button:not(#nav-aifoto)').forEach((other) => {
      other.addEventListener('click', () => {
        const vAi = document.getElementById('v-aifoto');
        if (vAi) vAi.style.display = 'none';
        btn.classList.remove('on');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { zbudujWidokAI(); dodajSzostaZakladke(); });
  } else {
    zbudujWidokAI(); dodajSzostaZakladke();
  }
})();
