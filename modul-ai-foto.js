(function () {
  const WORKER_URL = 'https://' + ['formix-ai', 'mocop', 'workers', 'dev'].join('.');
  let wybranyTryb = 'sylwetka';

  function pobierzProfil() {
    try {
      const p = JSON.parse(localStorage.getItem('formix_profile') || '{}');
      return {
        wiek: document.getElementById('iw')?.value || p.age || '',
        waga: document.getElementById('im')?.value || p.weight || '',
        wzrost: document.getElementById('ih')?.value || p.height || '',
        cel: document.getElementById('igoal')?.value || p.goal || 'rekompozycja',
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
    return `${bmi} (${opis})`;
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
    const ocenaNum = parseFloat(d.ocena) || 7.5;
    const proc = Math.min(100, Math.max(10, Math.round(ocenaNum * 10)));

    return `
      <div style="background:linear-gradient(180deg,#0b1019 0%,#06090f 100%);border:1px solid rgba(132,255,0,0.45);border-radius:16px;padding:14px;color:#f8fafc;margin-top:12px;">
        <div style="text-align:center;margin-bottom:12px;">
          <div style="font-size:10px;letter-spacing:2px;color:#84ff00;font-weight:800;">● FORMIX • ANALIZA SYLWETKI AI COACH</div>
          <div style="font-size:15px;font-weight:900;margin-top:3px;">TWÓJ INDYWIDUALNY RAPORT SYLWETKI</div>
          <div style="display:inline-block;margin-top:4px;padding:2px 8px;border:1px solid rgba(132,255,0,0.35);border-radius:6px;font-size:9.5px;color:#a3e635;">ANALIZA W LOCIE • 100% PRYWATNOŚCI</div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;margin-bottom:12px;">
          <div style="position:relative;border:1px solid rgba(132,255,0,0.35);border-radius:12px;overflow:hidden;background:#05070b;">
            <img src="${previewUrl}" style="width:100%;height:175px;object-fit:cover;display:block;" />
            <div style="background:rgba(5,7,11,0.85);padding:4px;text-align:center;font-size:9.5px;color:#94a3b8;">Analizowane w pamięci telefonu</div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center;">
            ${profil.wiek || profil.wzrost || profil.waga ? `
            <div style="width:100%;background:rgba(255,255,255,0.04);border-radius:10px;padding:7px;font-size:11px;text-align:left;line-height:1.45;color:#cbd5e1;">
              ${profil.wiek ? `• Wiek: <b>${profil.wiek} lat</b><br>` : ''}
              ${profil.wzrost ? `• Wzrost: <b>${profil.wzrost} cm</b><br>` : ''}
              ${profil.waga ? `• Waga: <b>${profil.waga} kg</b><br>` : ''}
              ${bmiTekst ? `• BMI: <b style="color:#84ff00">${bmiTekst}</b>` : ''}
            </div>` : ''}

            <div style="width:86px;height:86px;border-radius:50%;background:conic-gradient(#84ff00 ${proc}%, rgba(255,255,255,0.1) 0);display:flex;align-items:center;justify-content:center;">
              <div style="width:68px;height:68px;border-radius:50%;background:#090d16;display:flex;flex-direction:column;align-items:center;justify-content:center;">
                <span style="font-size:18px;font-weight:900;color:#84ff00;line-height:1;">${d.ocena}<span style="font-size:11px;color:#94a3b8;">/10</span></span>
              </div>
            </div>
            <div style="font-size:11px;font-weight:800;color:#e2e8f0;">${d.podtytul || 'Dobry punkt wyjścia!'}</div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
          <div style="background:rgba(132,255,0,0.07);border:1px solid rgba(132,255,0,0.25);border-radius:10px;padding:9px;">
            <div style="font-size:10.5px;font-weight:800;color:#84ff00;margin-bottom:5px;">MOCNE STRONY</div>
            <div style="font-size:11px;line-height:1.45;color:#e2e8f0;">${(d.mocneStrony || []).map((x) => '✓ ' + x).join('<br>')}</div>
          </div>
          <div style="background:rgba(250,204,21,0.07);border:1px solid rgba(250,204,21,0.25);border-radius:10px;padding:9px;">
            <div style="font-size:10.5px;font-weight:800;color:#facc15;margin-bottom:5px;">DO POPRAWY</div>
            <div style="font-size:11px;line-height:1.45;color:#e2e8f0;">${(d.doPoprawy || []).map((x) => '▲ ' + x).join('<br>')}</div>
          </div>
        </div>

        <div style="font-size:10px;letter-spacing:1.2px;color:#94a3b8;font-weight:800;text-align:center;margin:8px 0 6px;">PROGNOZA TRANSFORMACJI FORMIX</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:10px;">
          <div style="background:rgba(255,255,255,0.04);border-radius:9px;padding:7px;font-size:10px;line-height:1.35;">
            <b style="color:#84ff00;">① 3 MIESIĄCE</b><br>${(d.prognoza3m || []).map((x) => '• ' + x).join('<br>')}
          </div>
          <div style="background:rgba(255,255,255,0.04);border-radius:9px;padding:7px;font-size:10px;line-height:1.35;">
            <b style="color:#84ff00;">② 6 MIESIĘCY</b><br>${(d.prognoza6m || []).map((x) => '• ' + x).join('<br>')}
          </div>
          <div style="background:rgba(255,255,255,0.04);border-radius:9px;padding:7px;font-size:10px;line-height:1.35;">
            <b style="color:#84ff00;">③ 12 MIESIĘCY</b><br>${(d.prognoza12m || []).map((x) => '• ' + x).join('<br>')}
          </div>
        </div>

        <div style="background:rgba(132,255,0,0.12);border:1px solid rgba(132,255,0,0.45);border-radius:10px;padding:9px;text-align:center;">
          <div style="font-size:10px;font-weight:800;color:#84ff00;letter-spacing:1px;">REKOMENDOWANY PLAN</div>
          <div style="font-size:11.5px;font-weight:800;color:#fff;margin-top:3px;">${d.planPodsumowanie || ''}</div>
          ${d.wskazowka ? `<div style="font-size:11px;color:#cbd5e1;margin-top:4px;">💡 ${d.wskazowka}</div>` : ''}
        </div>
      </div>
    `;
  }

  function renderujRaportPosilku(d, previewUrl) {
    return `
      <div style="background:linear-gradient(180deg,#0b1019 0%,#06090f 100%);border:1px solid rgba(132,255,0,0.45);border-radius:16px;padding:14px;color:#f8fafc;margin-top:12px;">
        <div style="font-size:10px;letter-spacing:2px;color:#84ff00;font-weight:800;">● FORMIX • SKANER POSIŁKU AI</div>
        <div style="font-size:16px;font-weight:900;margin:3px 0 10px;">${d.nazwaPosilku || 'Analiza posiłku'}</div>

        <div style="display:grid;grid-template-columns:110px 1fr;gap:10px;align-items:center;margin-bottom:10px;">
          <img src="${previewUrl}" style="width:110px;height:110px;object-fit:cover;border-radius:10px;border:1px solid rgba(132,255,0,0.35);" />
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center;">
            <div style="background:rgba(132,255,0,0.12);border-radius:8px;padding:7px;"><b style="color:#84ff00;font-size:15px;">${d.kcal || 0}</b><div style="font-size:10px;color:#94a3b8;">KCAL</div></div>
            <div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:7px;"><b style="color:#fff;font-size:15px;">${d.bialko || 0}g</b><div style="font-size:10px;color:#94a3b8;">BIAŁKO</div></div>
            <div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:7px;"><b style="color:#fff;font-size:15px;">${d.tluszcze || 0}g</b><div style="font-size:10px;color:#94a3b8;">TŁUSZCZE</div></div>
            <div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:7px;"><b style="color:#fff;font-size:15px;">${d.wegle || 0}g</b><div style="font-size:10px;color:#94a3b8;">WĘGLE</div></div>
          </div>
        </div>

        <div style="background:rgba(255,255,255,0.04);border-radius:10px;padding:9px;font-size:11.5px;line-height:1.45;margin-bottom:8px;">
          <b style="color:#84ff00;">Rozpoznane składniki:</b><br>${(d.skladniki || []).map((x) => '• ' + x).join('<br>')}
        </div>
        <div style="font-size:11.5px;color:#cbd5e1;line-height:1.45;">💡 ${d.ocenaPosilku || ''}</div>
      </div>
    `;
  }

  function zbudujWidokAI() {
    const p3 = document.getElementById('p3');
    if (!p3 || document.getElementById('v-aifoto')) return;

    const sekcja = document.createElement('div');
    sekcja.id = 'v-aifoto';
    sekcja.style.display = 'none';
    sekcja.innerHTML = `
      <div class="box">
        <div style="font-size:10.5px;letter-spacing:2px;color:#84ff00;font-weight:800;margin-bottom:4px;">ANALIZA W LOCIE • 100% PRYWATNOŚCI</div>
        <h3 style="margin:0 0 6px;font-size:17px;">AI Coach — Sylwetka & Posiłek</h3>
