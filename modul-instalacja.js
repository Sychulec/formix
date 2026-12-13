(function () {
  // Nie pokazujemy, jeśli aplikacja jest już uruchomiona jako zainstalowana z pulpitu (standalone)
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone) return;

  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const isInApp = /TikTok|Instagram|FBAN|FBAV|Musical_ly/i.test(ua);

  let deferredPrompt = null;

  // Przechwytujemy natywne zdarzenie instalacji na Androidzie / Chrome
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    pokazPrzyciskInstalacji();
  });

  function pokazPrzyciskInstalacji() {
    if (document.getElementById('formix-install-box')) return;

    const box = document.createElement('div');
    box.id = 'formix-install-box';
    box.style.cssText =
      'margin: 10px 0 12px 0; padding: 11px 14px; border-radius: 14px; ' +
      'background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(163, 230, 53, 0.45); ' +
      'color: #f8fafc; display: flex; flex-direction: column; gap: 8px;';

    if (isInApp) {
      box.innerHTML = `
        <div style="font-size:12px; line-height:1.4; color:#e2e8f0;">
          📲 <strong>Chcesz dodać FORMIX na ekran główny telefonu?</strong><br>
          Otwierasz stronę wewnątrz TikToka/Instagrama. Kliknij <strong>⋮</strong> (lub ikonę udostępniania) w rogu i wybierz <strong>„Otwórz w przeglądarce”</strong> (Chrome / Safari).
        </div>
      `;
    } else {
      box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <div style="font-size:12px; line-height:1.35; color:#e2e8f0;">
            📲 <strong>Zainstaluj FORMIX na telefonie</strong><br>
            <span style="color:#94a3b8; font-size:11px;">Szybki dostęp z ikony na pulpicie jak zwykła aplikacja</span>
          </div>
          <button type="button" id="btn-formix-install-now" style="padding:8px 12px; border-radius:10px; border:none; background:#a3e635; color:#0f172a; font-weight:800; font-size:12px; cursor:pointer; white-space:nowrap;">
            Pobierz
          </button>
        </div>
        <div id="formix-ios-guide" style="display:none; font-size:11.5px; color:#cbd5e1; background:rgba(30,41,59,0.8); padding:8px 10px; border-radius:8px; line-height:1.45;">
          <strong>Jak dodać na iPhone (Safari):</strong><br>
          1. Kliknij ikonę <strong>Udostępnij</strong> (kwadrat ze strzałką w górę na dole ekranu).<br>
          2. Przewiń w dół i kliknij <strong>„Do ekranu początkowego”</strong>.
        </div>
      `;
    }

    // Wstawiamy na górze ekranu lub w zakładce Postępy -> Ustawienia
    const target = document.querySelector('#app, main, .container') || document.body.firstElementChild;
    if (target) {
      target.prepend(box);
    }

    const btn = document.getElementById('btn-formix-install-now');
    if (btn) {
      btn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          const { outcome } = await deferredPrompt.userChoice;
          if (outcome === 'accepted') {
            box.remove();
          }
          deferredPrompt = null;
        } else if (isIOS) {
          const guide = document.getElementById('formix-ios-guide');
          if (guide) guide.style.display = guide.style.display === 'none' ? 'block' : 'none';
        } else if (isAndroid) {
          alert('Kliknij trzy kropki (⋮) w prawym górnym rogu przeglądarki Chrome i wybierz „Dodaj do ekranu głównego” lub „Zainstaluj aplikację”.');
        } else {
          alert('Kliknij ikonę instalacji w pasku adresu przeglądarki lub menu (⋮) -> „Zainstaluj FORMIX”.');
        }
      });
    }
  }

  // Pokazujemy od razu dla iOS, przeglądarki In-App oraz jako fallback na Androidzie
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(pokazPrzyciskInstalacji, 700));
  } else {
    setTimeout(pokazPrzyciskInstalacji, 700);
  }
})();
