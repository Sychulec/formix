(function () {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone) return;

  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const isInApp = /TikTok|Instagram|FBAN|FBAV|Musical_ly/i.test(ua);

  let deferredPrompt = null;

  // Łapiemy zdarzenie instalacji od razu po załadowaniu skryptu
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = document.getElementById('btn-formix-install-now');
    if (btn) {
      btn.textContent = 'Pobierz teraz';
      btn.style.background = '#a3e635';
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
      'background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(163, 230, 53, 0.45); ' +
      'color: #f8fafc; display: flex; flex-direction: column; gap: 8px; position: relative; z-index: 50;';

    if (isInApp) {
      box.innerHTML = `
        <div style="font-size:12px; line-height:1.45; color:#e2e8f0;">
          📲 <strong>Chcesz dodać FORMIX na ekran główny?</strong><br>
          Otwierasz stronę wewnątrz TikToka/Instagrama. Kliknij <strong>⋮</strong> (trzy kropki) w rogu ekranu i wybierz <strong>„Otwórz w przeglądarce”</strong> (Chrome / Safari).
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
        // 1. Jeśli przeglądarka udostępniła natywny instalator PWA
        if (deferredPrompt) {
          deferredPrompt.prompt();
          const { outcome } = await deferredPrompt.userChoice;
          if (outcome === 'accepted') {
            box.remove();
          }
          deferredPrompt = null;
          return;
        }

        // 2. Fallback: rozwijamy czytelną instrukcję wewnątrz kafelka (zamiast blokowanego alertu)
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
