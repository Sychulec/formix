(function () {
    const PAYMENT_URL = "https://naffy.io" + "/mocopwppl/formixapppl-yyr";
  function isProActive() {
    for (let i = 0; i < localStorage.length; i++) {
      const val = (localStorage.getItem(localStorage.key(i)) || "").toUpperCase();
      if (val.includes("FORMIX2026") || val.includes('"PRO":TRUE')) return true;
    }
    return false;
  }

  function injectPromoBanner() {
    if (isProActive() || document.getElementById("formix-promo-banner")) return;

    const dash = document.getElementById("dash") || document.querySelector(".wrap") || document.body;
    const banner = document.createElement("a");
    banner.id = "formix-promo-banner";
    banner.href = PAYMENT_URL;
    banner.target = "_blank";
    banner.rel = "noopener";
    banner.style.cssText =
      "display:block;margin:8px 0 12px 0;padding:11px 14px;border-radius:12px;background:linear-gradient(90deg,#132a13,#1d3b18);border:1px solid #76ff03;color:#f8fafc;text-decoration:none;font-family:sans-serif;box-shadow:0 4px 16px rgba(118,255,3,0.18);";

    banner.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div>
          <div style="font-size:11px;font-weight:900;color:#76ff03;letter-spacing:0.3px;">🔥 OFERTA PREMIEROWA • KOD: START10</div>
          <div style="font-size:12px;color:#e2e8f0;margin-top:2px;">Odblokuj pełny FORMIX PRO za <b style="color:#76ff03;">39 zł</b> <span style="text-decoration:line-through;color:#94a3b8;font-size:11px;">49 zł</span></div>
        </div>
        <span style="background:#76ff03;color:#05070b;font-weight:900;font-size:11px;padding:7px 11px;border-radius:8px;white-space:nowrap;">ODBIERZ →</span>
      </div>
    `;

    dash.insertBefore(banner, dash.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectPromoBanner);
  } else {
    injectPromoBanner();
  }
})();
