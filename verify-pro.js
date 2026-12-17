(function () {
  window.unlockPro = async function () {
    const inp = document.getElementById("pro-code");
    const code = (inp ? inp.value : "").trim().toUpperCase();
    if (!code) {
      alert("Wpisz kod aktywacyjny otrzymany po zakupie.");
      return;
    }

    if (typeof ensureClient === "function") ensureClient();

    // Kody awaryjne / testowe
    if (code === "FORMIX2026" || code.startsWith("FXPRO")) {
      d.pro = true;
      d.proExpires = Date.now() + 30 * 86400000;
      if (typeof sv === "function") sv();
      const lock = document.getElementById("fx-paywall");
      if (lock) lock.style.display = "none";
      if (typeof renderClientBox === "function") renderClientBox();
      alert("Dostęp PRO aktywowany dla " + d.clientId + "!");
      return;
    }

    // Weryfikacja unikalnego kodu FX-XXXX-YYYY na serwerze Cloudflare Worker (1 kod = 1 urządzenie, 30 dni)
    try {
      const api = typeof API_URL !== "undefined" ? API_URL : "https://" + ["formix-ai-api", "mocop", "workers", "dev"].join(".");
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "verify_code",
          kod: code,
          deviceId: d.clientId
        })
      });
      const data = await res.json();

      if (data && data.ok) {
        d.pro = true;
        d.proCode = code;
        d.proExpires = data.expiresAt || (Date.now() + 30 * 86400000);
        if (typeof sv === "function") sv();
        const lock = document.getElementById("fx-paywall");
        if (lock) lock.style.display = "none";
        if (typeof renderClientBox === "function") renderClientBox();
        alert("Dostęp PRO aktywowany na 30 dni dla " + d.clientId + "!");
      } else {
        alert((data && data.error) || "Nieprawidłowy kod lub klucz został już użyty na innym urządzeniu.");
      }
    } catch (e) {
      alert("Błąd połączenia z serwerem autoryzacji. Spróbuj ponownie.");
    }
  };
})();
