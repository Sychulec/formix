(function () {
  const PAYMENT_URL = "https://naffy.io"; // <-- TU WKLEJ SWÓJ LINK Z NAFFY
  const SUPPORT_EMAIL = "formixapp@wp.pl";

  function getClientId() {
    const match = document.body.innerText.match(/FORMIX-\d+/);
    if (match) return match[0];
    for (let i = 0; i < localStorage.length; i++) {
      const val = localStorage.getItem(localStorage.key(i)) || "";
      const m = val.match(/FORMIX-\d+/);
      if (m) return m[0];
    }
    return "BRAK-ID";
  }

  function injectBar() {
    if (document.getElementById("formix-support-bar")) return;
    const bar = document.createElement("div");
    bar.id = "formix-support-bar";
    bar.style.cssText =
      "position:fixed;bottom:14px;right:14px;z-index:9999;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;";

    const payBtn = document.createElement("a");
    payBtn.href = PAYMENT_URL;
    payBtn.target = "_blank";
    payBtn.rel = "noopener";
    payBtn.textContent = "⚡ KUP PRO";
    payBtn.style.cssText =
      "background:#76ff03;color:#05070b;font-weight:800;font-size:12px;padding:9px 14px;border-radius:999px;text-decoration:none;box-shadow:0 4px 14px rgba(118,255,3,0.35);font-family:sans-serif;";

    const helpBtn = document.createElement("button");
    helpBtn.type = "button";
    helpBtn.textContent = "🛠️ Zgłoś problem";
    helpBtn.style.cssText =
      "background:#141923;color:#e2e8f0;border:1px solid #2d3748;font-weight:700;font-size:12px;padding:9px 14px;border-radius:999px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.45);font-family:sans-serif;";

    helpBtn.onclick = function () {
      const cid = getClientId();
      const subject = encodeURIComponent("Zgłoszenie FORMIX [" + cid + "]");
      const body = encodeURIComponent(
        "Numer Klienta: " + cid + "\nUrządzenie: " + navigator.userAgent + "\n\nOpis problemu / pytanie:\n"
      );
      window.location.href = "mailto:" + SUPPORT_EMAIL + "?subject=" + subject + "&body=" + body;
    };

    bar.appendChild(payBtn);
    bar.appendChild(helpBtn);
    document.body.appendChild(bar);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectBar);
  } else {
    injectBar();
  }
})();
