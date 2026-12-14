(function () {
  const GITHUB_API = 'https://' + ['api', 'github', 'com'].join('.') + '/repos/Sychulec/formix/contents/karty';
  let listaObrazow = [];

  async function pobierzKarty() {
    if (listaObrazow.length > 0) return listaObrazow;
    try {
      const res = await fetch(GITHUB_API);
      if (!res.ok) return [];
      const pliki = await res.json();
      listaObrazow = pliki
        .filter((f) => f.type === 'file' && /\.(png|jpg|jpeg|webp)$/i.test(f.name))
        .map((f) => '/karty/' + encodeURIComponent(f.name));
      return listaObrazow;
    } catch (e) {
      return [];
    }
  }

  function otworzPojedynczaKarte(url, indeks, wszystkie) {
    let viewer = document.getElementById('formix-single-card-viewer');
    if (!viewer) {
      viewer = document.createElement('div');
      viewer.id = 'formix-single-card-viewer';
      viewer.style.cssText =
        'position:fixed; inset:0; background:rgba(4,7,14,0.97); z-index:100001; ' +
        'display:flex; flex-direction:column; align-items:center; justify-content:center; ' +
        'padding:12px; box-sizing:border-box;';

      viewer.innerHTML = `
        <div style="width:100%; max-width:540px; display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:8px;">
          <button type="button" id="btn-card-prev" style="background:#1e293b; color:#84ff00; border:1px solid rgba(132,255,0,0.4); border-radius:10px; padding:8px 14px; font-weight:800; font-size:13px; cursor:pointer;">◀ Poprzednia</button>
          <span id="card-counter" style="color:#e2e8f0; font-size:12px; font-weight:700;"></span>
          <button type="button" id="btn-card-next" style="background:#1e293b; color:#84ff00; border:1px solid rgba(132,255,0,0.4); border-radius:10px; padding:8px 14px; font-weight:800; font-size:13px; cursor:pointer;">Następna ▶</button>
          <button type="button" id="btn-card-close-single" style="background:#ef4444; color:#fff; border:none; border-radius:10px; padding:8px 12px; font-weight:800; font-size:12px; cursor:pointer;">✕</button>
        </div>
        <div style="width:100%; max-width:540px; max-height:84vh; overflow:auto; border-radius:14px; border:1px solid rgba(132,255,0,0.45);">
          <img id="single-card-img" src="" alt="Karta techniki FORMIX" style="width:100%; height:auto; display:block;" />
        </div>
      `;
      document.body.appendChild(viewer);

      document.getElementById('btn-card-close-single').addEventListener('click', () => {
        viewer.style.display = 'none';
      });
    }

    let aktualny = indeks;
    function odswiez() {
      document.getElementById('single-card-img').src = wszystkie[aktualny];
      document.getElementById('card-counter').textContent = (aktualny + 1) + ' / ' + wszystkie.length;
    }

    document.getElementById('btn-card-prev').onclick = () => {
      aktualny = (aktualny - 1 + wszystkie.length) % wszystkie.length;
      odswiez();
    };
    document.getElementById('btn-card-next').onclick = () => {
      aktualny = (aktualny + 1) % wszystkie.length;
      odswiez();
    };

    odswiez();
    viewer.style.display = 'flex';
  }

  async function otworzGalerieKart() {
    const karty = await pobierzKarty();
    let modal = document.getElementById('formix-gallery-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'formix-gallery-modal';
      modal.style.cssText =
        'position:fixed; inset:0; background:rgba(5,7,11,0.96); z-index:100000; ' +
        'display:flex; flex-direction:column; padding:14px; box-sizing:border-box; overflow-y:auto;';

      modal.innerHTML = `
        <div style="max-width:600px; width:100%; margin:0 auto 12px auto; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="color:#84ff00; font-weight:900; font-size:16px; letter-spacing:1px; display:flex; align-items:center; gap:7px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#84ff00" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>ATLAS KART FORMIX</div>

            <div style="color:#94a3b8; font-size:11.5px;">Kliknij dowolną kartę, aby powiększyć lub przesuwać</div>
          </div>
          <button type="button" id="btn-gallery-close" style="background:#1e293b; color:#f8fafc; border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:8px 14px; font-weight:800; font-size:12px; cursor:pointer;">✕ Zamknij</button>
        </div>
        <div id="formix-gallery-grid" style="max-width:600px; width:100%; margin:0 auto; display:grid; grid-template-columns:repeat(2, 1fr); gap:10px; padding-bottom:30px;"></div>
      `;
      document.body.appendChild(modal);

      document.getElementById('btn-gallery-close').addEventListener('click', () => {
        modal.style.display = 'none';
      });
    }

    const grid = document.getElementById('formix-gallery-grid');
    grid.innerHTML = '';

    if (karty.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; color:#94a3b8; padding:30px;">Ładowanie kart z folderu /karty/...</div>';
    } else {
      karty.forEach((url, idx) => {
        const item = document.createElement('div');
        item.style.cssText =
          'border-radius:12px; overflow:hidden; border:1px solid rgba(132,255,0,0.35); background:#0c1017; cursor:pointer;';
        item.innerHTML = `<img src="${url}" loading="lazy" alt="Karta FORMIX ${idx + 1}" style="width:100%; height:auto; display:block;" />`;
        item.addEventListener('click', () => otworzPojedynczaKarte(url, idx, karty));
        grid.appendChild(item);
      });
    }

    modal.style.display = 'flex';
  }

  function wstawPrzyciskAtlasu() {
    if (document.getElementById('btn-open-formix-atlas')) return;

    // Szukamy nagłówka "ATLAS TECHNIKI" w zakładce Technika
    const naglowki = Array.from(document.querySelectorAll('div, h2, h3, span, b'));
    const cel = naglowki.find(
      (el) => /ATLAS TECHNIKI/i.test(el.textContent || '') && el.textContent.length < 40
    );

    if (cel && cel.parentNode) {
      const btn = document.createElement('button');
      btn.id = 'btn-open-formix-atlas';
      btn.type = 'button';
      btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#84ff00" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:6px"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>Otwórz Atlas Kart Graficznych (35 plansz)';
      btn.style.cssText =
        'width:100%; margin:10px 0 12px 0; padding:12px; border-radius:12px; ' +
        'border:1px solid #84ff00; background:linear-gradient(135deg, rgba(132,255,0,0.2), rgba(76,175,80,0.25)); ' +
        'color:#ecfccb; font-weight:800; font-size:13px; cursor:pointer; letter-spacing:0.4px;';
      btn.addEventListener('click', otworzGalerieKart);
      cel.parentNode.insertBefore(btn, cel.nextSibling);
    }
  }

  const observer = new MutationObserver(() => wstawPrzyciskAtlasu());
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
    wstawPrzyciskAtlasu();
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      observer.observe(document.body, { childList: true, subtree: true });
      wstawPrzyciskAtlasu();
    });
  }
})();
