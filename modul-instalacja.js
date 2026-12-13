(function () {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone) return;

  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isInApp = /TikTok|Instagram|FBAN|FBAV|Musical_ly/i.test(ua);

  let deferredPrompt = null;

  // Przechwytujemy systemowe okno instalacji z Chrome (bez ruszania oryginalnego manifest.json)
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = document.getElementById('btn-formix-install-now');
    if (btn) {
      btn.textContent = 'Zainstaluj ✓';
    }
  });

  window.addEventListener('appinstalled', () => {
    const box = document.getElementById('formix-install-box');
    if (box) box.remove();
    deferredPrompt = null;
  });

  function pokazPasek() {
    if (document.getElementById('formix-install-box')) return;

    const box = document.createElement('div');
    box.id = 'formix-install-box';
    box.style.cssText =
      'position: sticky; top: 0; left: 0; width: 100%; box-sizing: border-box; ' +
      'padding: 9px 12px; background: #0f172a; border-bottom: 1px solid #84ff00; ' +
      'color: #f8fafc; z-index: 99999; font-family: sans-serif;';

    if (isInApp) {
      box.innerHTML =
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
        '  <div style="font-size:11.5px; line-height:1.35;">' +
        '    📲 <strong>Pobierz FORMIX:</strong> kliknij <strong>⋮</strong> w rogu i wybierz <strong>„Otwórz w przeglądarce”</strong>.' +
        '  </div>' +
        '  <button type="button" id="btn-formix-install-close" style="background:none; border:none; color:#94a3b8; font-size:16px; cursor:pointer; padding:2px 6px;">✕</button>' +
        '</div>';
    } else {
      box.innerHTML =
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
        '  <div style="font-size:12px; line-height:1.3;">' +
        '    📲 <strong>Pobierz FORMIX na ekran główny</strong>' +
        '  </div>' +
        '  <div style="display:flex; align-items:center; gap:6px;">' +
        '    <button type="button" id="btn-formix-install-now" style="padding:7px 13px; border-radius:8px; border:none; background:#84ff00; color:#090d16; font-weight:800; font-size:12px; cursor:pointer;">Pobierz</button>' +
        '    <button type="button" id="btn-formix-install-close" style="background:none; border:none; color:#94a3b8; font-size:16px; cursor:pointer; padding:2px 6px;">✕</button>' +
        '  </div>' +
        '</div>' +
        '<div id="formix-install-guide" style="display:none; margin-top:8px; padding-top:8px; border-top:1px solid rgba(255,255,255,0.15); font-size:11.5px; line-height:1.45; color:#cbd5e1;"></div>';
    }

    document.body.insertBefore(box, document.body.firstChild);

    const closeBtn = document.getElementById('btn-formix-install-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => box.remove());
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
        guide.innerHTML = isIOS
          ? '1. Kliknij ikonę <strong>Udostępnij</strong> (kwadrat ze strzałką na dole).<br>2. Wybierz <strong>„Do ekranu początkowego”</strong> → <strong>Dodaj</strong>.'
          : '1. Kliknij <strong>⋮</strong> (trzy kropki) w prawym górnym rogu Chrome.<br>2. Wybierz <strong>„Dodaj do ekranu głównego”</strong> lub <strong>„Zainstaluj aplikację”</strong>.';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pokazPasek);
  } else {
    pokazPasek();
  }
})();
