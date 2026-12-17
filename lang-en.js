(function () {
  const DICT_EN = {
    "TRENING": "WORKOUT",
    "DIETA": "DIET",
    "TECHNIKA": "TECHNIQUE",
    "POSTĘPY": "PROGRESS",
    "START": "HOME",
    "AI FOTO": "AI PHOTO",
    "TWOJE WSKAŹNIKI DNIA": "YOUR DAILY METRICS",
    "Kalorie": "Calories",
    "Białko": "Protein",
    "Węgle": "Carbs",
    "Tłuszcze": "Fats",
    "Plan na dziś": "Today's plan",
    "Bilans makro": "Macro balance",
    "Posiłek pod makro": "Meal for macros",
    "Ocena proporcji": "Body proportions",
    "+1000 kroków": "+1000 steps",
    "Zjedzone posiłki": "Eaten meals",
    "Resetuj dzień": "Reset day",
    "← START": "← HOME",
    "Bilans dnia na żywo": "Live daily balance",
    "Cel białka domknięty ✓": "Protein goal reached ✓"
  };

  let curLang = localStorage.getItem("fx_lang") || "pl";

  window.toggleFxLang = function () {
    curLang = curLang === "pl" ? "en" : "pl";
    try { localStorage.setItem("fx_lang", curLang); } catch (e) {}
    applyFxLanguage();
  };

  function applyFxLanguage() {
    const btn = document.getElementById("fx-lang-btn");
    if (btn) btn.textContent = curLang === "pl" ? "EN" : "PL";

    const qInput = document.getElementById("fx-ai-q");
    if (qInput) {
      qInput.placeholder =
        curLang === "en"
          ? "Ask AI Coach (e.g. what to eat after workout?)..."
          : "Zapytaj Agenta (np. co zjeść po treningu?)...";
    }

    if (curLang !== "en") return;

    // Przetłumacz główne etykiety interfejsu na angielski
    document.querySelectorAll(".fx-tile-title, .fx-ring-lbl, .fx-chip-btn, nav button span, .nav button span, .bottom-nav button span, b.grn, span.sub, button.btn2").forEach((el) => {
      const txt = el.textContent.trim();
      if (DICT_EN[txt]) el.textContent = DICT_EN[txt];
    });
  }

  function injectLangButton() {
    const topBar = document.querySelector(".fx-hero-top");
    if (!topBar || document.getElementById("fx-lang-btn")) return;

    const btn = document.createElement("button");
    btn.id = "fx-lang-btn";
    btn.type = "button";
    btn.textContent = curLang === "pl" ? "EN" : "PL";
    btn.style.cssText =
      "background:rgba(5,8,12,0.85);border:1px solid var(--neon);color:var(--neon);font-size:10px;font-weight:900;padding:3px 7px;border-radius:8px;cursor:pointer;margin-right:6px;";
    btn.onclick = window.toggleFxLang;

    const dots = topBar.querySelector(".fx-dots");
    if (dots) {
      topBar.insertBefore(btn, dots);
    } else {
      topBar.appendChild(btn);
    }
    applyFxLanguage();
  }

  // Jeśli wybrano język EN, poproś Agenta AI o odpowiedzi po angielsku
  const origSendAi = window.sendCockpitAi;
  if (typeof origSendAi === "function") {
    window.sendCockpitAi = async function () {
      const inp = document.getElementById("fx-ai-q");
      if (curLang === "en" && inp && inp.value.trim()) {
        inp.value = inp.value.trim() + " [ANSWER IN ENGLISH]";
      }
      return origSendAi.apply(this, arguments);
    };
  }

  const origDrw = window.drw;
  if (typeof origDrw === "function") {
    window.drw = function () {
      origDrw.apply(this, arguments);
      injectLangButton();
      applyFxLanguage();
    };
  }

  setTimeout(() => {
    injectLangButton();
    applyFxLanguage();
  }, 600);
})();
