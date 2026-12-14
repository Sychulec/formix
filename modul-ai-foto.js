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
      ? '⚡ Limit dzienny PRO: pozostało ' + stan.pozostalo + ' / ' + stan.max + ' skanów dzisiaj'
      : '🎁 Wersja testowa: pozostało ' + stan.pozostalo + ' / ' + stan.max + ' darmowych skanów AI';

    if (stan.pozostalo <= 0) {
      btnPick.disabled = true;
      btnPick.style.opacity = '0.55';
      btnPick.style.cursor = 'not-allowed';
      btnPick.textContent = stan.isPro
        ? '⏳ Wykorzystano limit 3 skanów na dziś (odnowi się jutro)'
        : '🔒 Limit testowy wykorzystany — odblokuj pełny dostęp PRO';
    } else {
      btnPick.disabled = false;
      btnPick.style.opacity = '1';
      btnPick.style.cursor = 'pointer';
      btnPick.textContent = '📷 Zrób zdjęcie lub wybierz z galerii';
    }
  }

  function pobierzProfil() {
    try {
      const p = JSON.parse(localStorage.getItem('formix_profile') || '{}');
      const kcalEl = document.getElementById('dkcal') || document.getElementById('kcal-val');
      const kcalTxt = kcalEl ? (kcalEl.textContent || '').replace(/[^\d]/g, '') : '';
      return {
        wiek: document.getElementById('iw')?.value || p.age || '',
        waga: document.getElementById('im')?.value || p.weight || '',
        wzrost: document.getElementById('ih')?.value || p.height || '',
        cel: document.getElementById('igoal')?.value || p.goal || 'sprawność i kompozycja',
        kcal: p.kcal || kcalTxt || '',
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
    let opis = 'Norma';
    if (bmi < 18.5) opis = 'Niedowaga';
    else if (bmi >= 25 && bmi < 30) opis = 'Nadwaga';
    else if (bmi >= 30) opis = 'Otyłość';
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

    return [
      '<div style="background:linear-gradient(180deg,#0b1019 0%,#06090f 100%);border:1px solid rgba(132,255,0,0.45);border-radius:16px;padding:14px;color:#f8fafc;margin-top:12px;">',
      '<div style="text-align:center;margin-bottom:12px;">',
      '<div style="font-size:10px;letter-spacing:2px;color:#84ff00;font-weight:800;">● FORMIX • ANALIZA FUNKCJONALNA AI</div>',
      '<div style="font-size:15px;font-weight:900;margin-top:3px;">PODSUMOWANIE POSTAWY I PROPORCJI</div>',
      '<div style="display:inline-block;margin-top:4px;padding:2px 8px;border:1px solid rgba(132,255,0,0.35);border-radius:6px;font-size:9.5px;color:#a3e635;">PRZETWARZANE W LOCIE • BEZ ZAPISU W BAZIE</div>',
      '</div>',
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;margin-bottom:12px;">',
      '<div style="border:1px solid rgba(132,255,0,0.35);border-radius:12px;overflow:hidden;background:#05070b;">',
      '<img src="' + previewUrl + '" style="width:100%;height:175px;object-fit:cover;display:block;" />',
      '<div style="background:rgba(5,7,11,0.85);padding:4px;text-align:center;font-size:9.5px;color:#94a3b8;">Podgląd lokalny (niezapisywany)</div>',
      '</div>',
      '<div style="display:flex;flex-direction:column;gap:8px;text-align:left;">',
      '<div style="width:100%;background:rgba(132,255,0,0.08);border:1px solid rgba(132,255,0,0.28);border-radius:10px;padding:8px;">',
      '<div style="font-size:9.5px;color:#84ff00;font-weight:800;letter-spacing:0.8px;">PROFIL FUNKCJONALNY</div>',
      '<div style="font-size:12.5px;font-weight:900;color:#fff;margin-top:2px;">' + (d.typBudowy || 'Zrównoważony') + '</div>',
      '<div style="font-size:10.5px;color:#cbd5e1;margin-top:3px;line-height:1.35;">' + (d.podtytul || 'Dobra baza do systematycznego treningu') + '</div>',
      '</div>',
      (profil.wiek || profil.wzrost || profil.waga
        ? '<div style="width:100%;background:rgba(255,255,255,0.04);border-radius:10px;padding:7px;font-size:11px;line-height:1.45;color:#cbd5e1;">' +
          (profil.wiek ? '• Wiek: <b>' + profil.wiek + ' lat</b><br>' : '') +
          (profil.wzrost ? '• Wzrost: <b>' + profil.wzrost + ' cm</b><br>' : '') +
          (profil.waga ? '• Waga: <b>' + profil.waga + ' kg</b><br>' : '') +
          (bmiTekst ? '• BMI (wg ankiety): <b style="color:#84ff00">' + bmiTekst + '</b>' : '') +
          '</div>'
        : '<div style="font-size:10.5px;color:#94a3b8;padding:4px;">Uzupełnij wiek, wzrost i wagę w zakładce START, aby uwzględnić BMI i dokładne kalorie.</div>'),
      '</div></div>',
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">',
      '<div style="background:rgba(132,255,0,0.07);border:1px solid rgba(132,255,0,0.25);border-radius:10px;padding:9px;">',
      '<div style="font-size:10.5px;font-weight:800;color:#84ff00;margin-bottom:5px;">ATUTY I PROPORCJE</div>',
      '<div style="font-size:11px;line-height:1.45;color:#e2e8f0;">' + (d.mocneStrony || []).map((x) => '✓ ' + x).join('<br>') + '</div></div>',
      '<div style="background:rgba(250,204,21,0.07);border:1px solid rgba(250,204,21,0.25);border-radius:10px;padding:9px;">',
      '<div style="font-size:10.5px;font-weight:800;color:#facc15;margin-bottom:5px;">PRIORYTETY TRENINGOWE</div>',
      '<div style="font-size:11px;line-height:1.45;color:#e2e8f0;">' + (d.doPoprawy || []).map((x) => '▲ ' + x).join('<br>') + '</div></div>',
      '</div>',
      '<div style="font-size:10px;letter-spacing:1px;color:#94a3b8;font-weight:800;text-align:center;margin:8px 0 2px;">ORIENTACYJNE SCENARIUSZE POSTĘPU</div>',
      '<div style="font-size:9.5px;color:#64748b;text-align:center;margin-bottom:6px;">(Szacunek poglądowy — efekty zależą od systematyczności, diety i regeneracji)</div>',
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:10px;">',
      '<div style="background:rgba(255,255,255,0.04);border-radius:9px;padding:7px;font-size:10px;line-height:1.35;"><b style="color:#84ff00;">① 3 MIESIĄCE</b><br>' + (d.prognoza3m || []).map((x) => '• ' + x).join('<br>') + '</div>',
      '<div style="background:rgba(255,255,255,0.04);border-radius:9px;padding:7px;font-size:10px;line-height:1.35;"><b style="color:#84ff00;">② 6 MIESIĘCY</b><br>' + (d.prognoza6m || []).map((x) => '• ' + x).join('<br>') + '</div>',
      '<div style="background:rgba(255,255,255,0.04);border-radius:9px;padding:7px;font-size:10px;line-height:1.35;"><b style="color:#84ff00;">③ 12 MIESIĘCY</b><br>' + (d.prognoza12m || []).map((x) => '• ' + x).join('<br>') + '</div>',
      '</div>',
      '<div style="background:rgba(132,255,0,0.12);border:1px solid rgba(132,255,0,0.45);border-radius:10px;padding:9px;text-align:center;">',
      '<div style="font-size:10px;font-weight:800;color:#84ff00;letter-spacing:1px;">SUGEROWANY KIERUNEK</div>',
      '<div style="font-size:11.5px;font-weight:800;color:#fff;margin-top:3px;">' + (d.planPodsumowanie || '') + '</div>',
      (d.wskazowka ? '<div style="font-size:11px;color:#cbd5e1;margin-top:4px;">💡 ' + d.wskazowka + '</div>' : ''),
      '</div>',
      '<div style="font-size:9.5px;color:#64748b;text-align:center;margin-top:8px;line-height:1.35;">Raport generowany przez AI na podstawie obrazu i danych z ankiety. Ma charakter wyłącznie edukacyjno-treningowy i nie stanowi porady medycznej.</div>',
      '</div>'
    ].join('');
  }

  function renderujRaportPosilku(d, previewUrl) {
    return [
      '<div style="background:linear-gradient(180deg,#0b1019 0%,#06090f 100%);border:1px solid rgba(132,255,0,0.45);border-radius:16px;padding:14px;color:#f8fafc;margin-top:12px;">',
      '<div style="font-size:10px;letter-spacing:2px;color:#84ff00;font-weight:800;">● FORMIX • SZACOWANIE POSIŁKU AI</div>',
      '<div style="font-size:16px;font-weight:900;margin:3px 0 2px;">' + (d.nazwaPosilku || 'Analiza posiłku') + '</div>',
      '<div style="font-size:10px;color:#94a3b8;margin-bottom:10px;">Wartości szacunkowe na podstawie rozpoznania wizualnego</div>',
      '<div style="display:grid;grid-template-columns:110px 1fr;gap:10px;align-items:center;margin-bottom:10px;">',
      '<img src="' + previewUrl + '" style="width:110px;height:110px;object-fit:cover;border-radius:10px;border:1px solid rgba(132,255,0,0.35);" />',
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center;">',
      '<div style="background:rgba(132,255,0,0.12);border-radius:8px;padding:7px;"><b style="color:#84ff00;font-size:15px;">~' + (d.kcal || 0) + '</b><div style="font-size:10px;color:#94a3b8;">KCAL (SZAC.)</div></div>',
      '<div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:7px;"><b style="color:#fff;font-size:15px;">~' + (d.bialko || 0) + 'g</b><div style="font-size:10px;color:#94a3b8;">BIAŁKO</div></div>',
      '<div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:7px;"><b style="color:#fff;font-size:15px;">~' + (d.tluszcze || 0) + 'g</b><div style="font-size:10px;color:#94a3b8;">TŁUSZCZE</div></div>',
      '<div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:7px;"><b style="color:#fff;font-size:15px;">~' + (d.wegle || 0) + 'g</b><div style="font-size:10px;color:#94a3b8;">WĘGLE</div></div>',
      '</div></div>',
      '<div style="background:rgba(255,255,255,0.04);border-radius:10px;padding:9px;font-size:11.5px;line-height:1.45;margin-bottom:8px;">',
      '<b style="color:#84ff00;">Rozpoznane składniki (szacunek):</b><br>' + (d.skladniki || []).map((x) => '• ' + x).join('<br>'),
      '</div>',
      '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.45;">💡 ' + (d.ocenaPosilku || '') + '</div>',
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
      '<div style="font-size:10.5px;letter-spacing:2px;color:#84ff00;font-weight:800;margin-bottom:4px;">ANALIZA W LOCIE • BEZ ZAPISU W BAZIE</div>',
      '<h3 style="margin:0 0 6px;font-size:17px;">AI Coach — Postawa & Posiłek</h3>',
      '<p class="sub" style="margin:0 0 10px;line-height:1.45;">Wybierz tryb i zrób zdjęcie. Obraz jest przesyłany wyłącznie w locie do analizy AI i <b style="color:#e2e8f0;">nie jest zapisywany</b> w aplikacji.</p>',
      '<div id="ai-limit-badge" style="background:rgba(132,255,0,0.1);border:1px solid rgba(132,255,0,0.35);border-radius:10px;padding:7px 10px;font-size:11.5px;font-weight:800;color:#a3e635;text-align:center;margin-bottom:12px;"></div>',
      '<div class="g2" style="margin-bottom:12px;">',
      '<button type="button" id="ai-mode-body" class="btn2" style="border-color:#84ff00;color:#84ff00;font-size:12px;">💪 Analiza Postawy</button>',
      '<button type="button" id="ai-mode-meal" class="btn2" style="font-size:12px;">🍽️ Skaner Posiłku</button>',
      '</div>',
      '<input type="file" id="ai-photo-input" accept="image/*" style="display:none;" />',
      '<button type="button" id="btn-ai-pick" class="btn">📷 Zrób zdjęcie lub wybierz z galerii</button>',
      '<div id="ai-status" style="display:none;margin-top:12px;text-align:center;color:#84ff00;font-size:13px;font-weight:700;"></div>',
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
      status.textContent = '⏳ Analizuję w locie przez Google Gemini...';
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
          status.textContent = '❌ ' + (json.error || 'Nie udało się przeanalizować zdjęcia.');
          return;
        }

        zapiszZuzycieSkanu();
        odswiezPasekLimitu();

        status.textContent = '✅ Analiza gotowa (obraz nie został zapisany w bazie)';
        container.innerHTML =
          wybranyTryb === 'sylwetka'
            ? renderujRaportSylwetki(json.data, prepared.preview, profil)
            : renderujRaportPosilku(json.data, prepared.preview);
      } catch (err) {
        status.textContent = '❌ Błąd połączenia z serwerem AI.';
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
