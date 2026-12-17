(function () {
    const PAYMENT_URL = ["https://buy", "stripe", "com/28E3cvayE4mqaai0Dk0gw00"].join(".");

  const SUPPORT_EMAIL = "mocop@wp.pl";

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

  function injectInlineBar() {
    if (document.getElementById("formix-support-bar")) return;

    const target =
      document.getElementById("sec-set") ||
      document.querySelector("main") ||
      document.querySelector(".container") ||
      document.body;

    const bar = document.createElement("div");
    bar.id = "formix-support-bar";
    bar.style.cssText =
      "margin:16px auto 95px auto;padding:12px;max-width:480px;display:flex;gap:8px;flex-wrap:wrap;justify-content:center;";

    const payBtn = document.createElement("a");
    payBtn.href = PAYMENT_URL;
    payBtn.target = "_blank";
    payBtn.rel = "noopener";
    payBtn.textContent = "⚡ ODBLOKUJ PRO (49 zł)";
    payBtn.style.cssText =
      "flex:1;min-width:150px;text-align:center;background:#76ff03;color:#05070b;font-weight:800;font-size:12px;padding:11px 14px;border-radius:12px;text-decoration:none;font-family:sans-serif;";

    const helpBtn = document.createElement("button");
    helpBtn.type = "button";
    helpBtn.textContent = "🛠️ Zgłoś problem";
    helpBtn.style.cssText =
      "flex:1;min-width:130px;background:#141923;color:#e2e8f0;border:1px solid #2d3748;font-weight:700;font-size:12px;padding:11px 14px;border-radius:12px;cursor:pointer;font-family:sans-serif;";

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
    target.appendChild(bar);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectInlineBar);
  } else {
    injectInlineBar();
  }
})();
