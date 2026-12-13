(function () {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone) return;

  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isInApp = /TikTok|Instagram|FBAN|FBAV|Musical_ly/i.test(ua);

  // 1. Generujemy dynamicznie prawdziwe ikony PNG (192x192 i 512x512) z logo FORMIX,
  // żeby Chrome na Androidzie natychmiast uznał aplikację za gotową do pobrania!
  function stworzIkonePNG(size) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    // Tło ciemne
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, size, size);

    // Neonowa ramka
    ctx.strokeStyle = '#a3e635';
    ctx.lineWidth = Math.max(4, size * 0.04);
    ctx.strokeRect(size * 0.06, size * 0.06, size * 0.88, size * 0.88);

    // Litera F / napis FORMIX
    ctx.fillStyle = '#a3e635';
    ctx.font = `900 ${Math.round(size * 0.22)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FORMIX', size / 2, size / 2);

    return c.toDataURL('image/png');
  }

  // Podmieniamy manifest w locie na taki z prawdziwymi ikonami PNG
  try {
    const icon192 = stworzIkonePNG(192);
    const icon512 = stworzIkonePNG(512);
    const dynamicManifest = {
      name: 'FORMIX — Twój Algorytm Formy',
      short_name: 'FORMIX',
      start_url: '/',
      display: 'standalone',
      background_color: '#090d16',
      theme_color: '#090d16',
      icons: [
        { src: icon192, sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
        { src: icon512, sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
      ]
    };
    const blob = new Blob([JSON.stringify(dynamicManifest)], { type: 'application/json' });
    const manifestURL = URL.createObjectURL(blob);

    let linkManifest = document.querySelector('link[rel="manifest"]');
    if (!linkManifest) {
      linkManifest = document.createElement('link');
      linkManifest.rel = 'manifest';
      document.head.appendChild(linkManifest);
    }
    linkManifest.href = manifestURL;
  } catch (e) {}

  let deferredPrompt = null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = document.getElementById('btn-formix-install-now');
    if (btn) {
      btn.textContent = 'Pobierz teraz ✓';
    }
  });

  window.addEventListener('appinstalled', () => {
    const box = document.getElementById('formix-install-box');
    if (box) box.remove();
    deferredPrompt = null;
  });

  function pokazPrzyciskInstalacji() {
    if (document.getElementById('formix-install-box')) return;

    const box = document.createElement('div');
    box.id = 'formix-install-box';
    box.style.cssText =
      'margin: 10px 0 12px 0; padding: 11px 14px; border-radius: 14px; ' +
      'background: rgba(15, 23, 42, 0.92); border: 1px solid rgba(163, 230, 53, 0.5); ' +
      'color: #f8fafc; display: flex; flex-direction: column; gap: 8px; position: relative; z-index: 999;';

    if (isInApp) {
      box.innerHTML = `
        <div style="font-size:12px; line-height:1.45; color:#e2e8f0;">
          📲 <strong>Chcesz pobrać FORMIX na ekran główny?</strong><br>
          Otwierasz stronę wewnątrz TikToka/Instagrama. Kliknij <strong>⋮</strong> w rogu ekranu i wybierz <strong>„Otwórz w przeglądarce”</strong> (Chrome / Safari).
        </div>
      `;
    } else {
      box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <div style="font-size:12px; line-height:1.35; color:#e2e8f0;">
            📲 <strong>Zainstaluj FORMIX na telefonie</strong><br>
            <span style="color:#94a3b8; font-size:11px;">Ikona aplikacji bezpośrednio na pulpicie</span>
          </div>
          <button type="button" id="btn-formix-install-now" style="padding:9px 14px; border-radius:10px; border:none; background:#a3e635; color:#0f172a; font-weight:800; font-size:12px; cursor:pointer; white-space:nowrap;">
            Pobierz
          </button>
        </div>
        <div id="formix-install-guide" style="display:none; font-size:11.5px; color:#e2e8f0; background:rgba(30,41,59,0.95); padding:10px 12px; border-radius:10px; border:1px solid rgba(148,163,184,0.3); line-height:1.5;">
        </div>
      `;
    }

    const target = document.querySelector('#app, main, .container') || document.body.firstElementChild;
    if (target) {
      target.prepend(box);
    }

    const btn = document.getElementById('btn-formix-install-now');
    const guide = document.getElementById('formix-install-guide');

    if (btn && guide) {
      btn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          const { outcome } = await deferredPrompt.userChoice;
          if (outcome === 'accepted') box.remove();
          deferredPrompt = null;
          return;
        }

        guide.style.display = guide.style.display === 'none' ? 'block' : 'none';
        if (isIOS) {
          guide.innerHTML =
            '<strong>📲 Jak zainstalować na iPhone (Safari):</strong><br>' +
            '1. Kliknij ikonę <strong>Udostępnij</strong> (kwadrat ze strzałką w górę na dole ekranu).<br>' +
            '2. Przewiń listę i wybierz <strong>„Do ekranu początkowego”</strong> → <strong>Dodaj</strong>.';
        } else {
          guide.innerHTML =
            '<strong>📲 Jak dodać na pulpit (Android / Chrome):</strong><br>' +
            '1. Kliknij <strong>⋮</strong> (trzy kropki) w prawym górnym rogu przeglądarki.<br>' +
            '2. Wybierz <strong>„Dodaj do ekranu głównego”</strong> lub <strong>„Zainstaluj aplikację”</strong>.';
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pokazPrzyciskInstalacji);
  } else {
    pokazPrzyciskInstalacji();
  }
  setTimeout(pokazPrzyciskInstalacji, 300);
})();
