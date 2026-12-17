(function () {
  window.setFxTheme = function (t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("fx_theme", t); } catch (e) {}
  };

  function buildNewCockpit() {
    const vDash = document.getElementById("v-dash");
    if (!vDash || document.getElementById("fx-new-cockpit")) return;

    const savedTheme = localStorage.getItem("fx_theme") || "green";
    window.setFxTheme(savedTheme);

    // Ukryj stary nagłówek z ogromnym napisem FORMIX, zostaw resztę działających kart pod spodem
    Array.from(vDash.children).forEach((el, idx) => {
      if (idx === 0) el.style.display = "none";
    });

    const wrap = document.createElement("div");
    wrap.id = "fx-new-cockpit";
    wrap.innerHTML = `
      <div class="fx-hero">
        <div class="fx-hero-top">
          <span style="font-size:11px;font-weight:800;color:#fff;">FORMIX PRO MAX</span>
          <div class="fx-dots">
            <button type="button" class="fx-dot" style="background:#84ff00;" onclick="setFxTheme('green')"></button>
            <button type="button" class="fx-dot" style="background:#ff1e1e;" onclick="setFxTheme('red')"></button>
            <button type="button" class="fx-dot" style="background:#b84dff;" onclick="setFxTheme('purple')"></button>
            <button type="button" class="fx-dot" style="background:#ffd600;" onclick="setFxTheme('yellow')"></button>
            <button type="button" class="fx-dot" style="background:#ff2e93;" onclick="setFxTheme('pink')"></button>
          </div>
        </div>
        <div class="fx-hero-id" id="fx-top-status">Ładowanie profilu...</div>
      </div>

      <div class="fx-ai-card">
        <div class="fx-ai-bubble" id="fx-ai-msg">
          <b class="grn">FORMIX AI:</b> Gotowy do działania! Wybierz kafelek poniżej lub zadaj pytanie o trening i dietę.
        </div>
        <div class="fx-ai-bar">
          <input type="text" id="fx-ai-q" placeholder="Zapytaj Agenta (np. co zjeść po treningu?)..." onkeypress="if(event.key==='Enter') sendCockpitAi()" />
          <button type="button" class="fx-ai-send" onclick="sendCockpitAi()">➤</button>
        </div>
      </div>

      <div class="fx-tiles">
        <button type="button" class="fx-tile" onclick="tab('work')">
          <span class="fx-tile-title">TRENING</span>
          <span class="fx-tile-arr">»</span>
          <svg class="fx-tile-ico" viewBox="0 0 24 24"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/></svg>
        </button>

        <button type="button" class="fx-tile" onclick="tab('diet')">
          <span class="fx-tile-title">DIETA</span>
          <span class="fx-tile-arr">»</span>
          <svg class="fx-tile-ico" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-1.15 1.85-1.01 2.97 1.07.08 2.16-.53 2.83-1.34z"/></svg>
        </button>

        <button type="button" class="fx-tile" onclick="tab('tech')">
          <span class="fx-tile-title">TECHNIKA</span>
          <span class="fx-tile-arr">»</span>
          <svg class="fx-tile-ico" viewBox="0 0 24 24"><path d="M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z"/></svg>
        </button>

        <button type="button" class="fx-tile" onclick="tab('check')">
          <span class="fx-tile-title">POSTĘPY</span>
          <span class="fx-tile-arr">»</span>
          <svg class="fx-tile-ico" viewBox="0 0 24 24"><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg>
        </button>
      </div>

      <div class="box">
        <div class="row" style="margin-bottom:8px;">
          <b class="grn" style="font-size:12px;">TWOJE WSKAŹNIKI DNIA</b>
          <span class="sub" id="fx-steps-lbl">Kroki: 0</span>
        </div>
        <div class="fx-rings" id="fx-rings-grid"></div>
      </div>
    `;

    vDash.insertBefore(wrap, vDash.firstChild);
    syncCockpitData();
  }

  function syncCockpitData() {
    if (typeof d === "undefined") return;
    const statusEl = document.getElementById("fx-top-status");
    if (statusEl) {
      const idTxt = d.clientId || "FORMIX";
      const proTxt = d.pro ? "PRO ✓" : "Test aktywny";
      statusEl.innerHTML = `ID: <b class="grn">${idTxt}</b> • ${proTxt}`;
    }

    const stepsEl = document.getElementById("fx-steps-lbl");
    if (stepsEl) stepsEl.innerHTML = `Kroki: <b class="grn">${d.st || 0}</b>`;

    const grid = document.getElementById("fx-rings-grid");
    if (!grid) return;
    const kNow = (Number(d.pn) || 0) * 4 + (Number(d.fn) || 0) * 9 + (Number(d.cn) || 0) * 4;
    const list = [
      { lbl: "Kalorie", now: kNow, max: Number(d.k) || 2200, u: "" },
      { lbl: "Białko", now: Number(d.pn) || 0, max: Number(d.bp) || 150, u: "g" },
      { lbl: "Węgle", now: Number(d.cn) || 0, max: Number(d.wc) || 250, u: "g" },
      { lbl: "Tłuszcze", now: Number(d.fn) || 0, max: Number(d.tf) || 65, u: "g" }
    ];

    grid.innerHTML = list
      .map((item) => {
        const pct = Math.min(100, Math.round((item.now / Math.max(1, item.max)) * 100));
        return `
          <div>
            <div class="fx-ring" style="--p:${pct};">
              <div class="fx-ring-in">
                <span class="fx-ring-pct">${pct}%</span>
                <span class="fx-ring-sub">${item.now}/${item.max}${item.u}</span>
              </div>
            </div>
            <span class="fx-ring-lbl">${item.lbl}</span>
          </div>`;
      })
      .join("");
  }

  window.sendCockpitAi = async function () {
    const inp = document.getElementById("fx-ai-q");
    const box = document.getElementById("fx-ai-msg");
    const q = (inp ? inp.value : "").trim();
    if (!q || !box) return;
    inp.value = "";
    box.innerHTML = `<b class="grn">FORMIX AI:</b> Analizuję Twój plan i makro...`;

    try {
      const api = typeof API_URL !== "undefined" ? API_URL : "https://" + ["formix-ai-api", "mocop", "workers", "dev"].join(".");
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "czat",
          pytanie: q,
          profil: typeof d !== "undefined" ? { wiek: d.w, waga: d.m, wzrost: d.h, cel: d.goal, kcal: d.k } : {}
        })
      });
      const data = await res.json();
      const reply = String(data.reply || data.error || "Gotowe!").replace(/\*\*(.*?)\*\*/g, "<b class='grn'>$1</b>");
      box.innerHTML = `<b class="grn">FORMIX AI:</b> ${reply}`;
    } catch (e) {
      box.innerHTML = `<b class="grn">FORMIX AI:</b> Błąd połączenia z serwerem.`;
    }
  };

  const origDrw = window.drw;
  if (typeof origDrw === "function") {
    window.drw = function () {
      origDrw.apply(this, arguments);
      buildNewCockpit();
      syncCockpitData();
    };
  }

  document.addEventListener("DOMContentLoaded", buildNewCockpit);
  setTimeout(buildNewCockpit, 400);
})();
  // Pasek szybkich pytań pod oknem AI (identyczny jak w PRO MAX)
  function enhanceAiChipsAndNav() {
    const aiCard = document.querySelector(".fx-ai-card");
    if (aiCard && !document.getElementById("fx-ai-chips-bar")) {
      const chips = document.createElement("div");
      chips.id = "fx-ai-chips-bar";
      chips.style.cssText = "display:flex;gap:6px;overflow-x:auto;margin-top:9px;padding-bottom:2px;";
      const qs = [
        ["Plan na dziś", "Przypomnij mój dzisiejszy plan treningowy"],
        ["Bilans makro", "Ile kalorii, białka, węgli i tłuszczów mi dziś brakuje?"],
        ["Posiłek pod makro", "Zaproponuj szybki posiłek pod moje brakujące makro"],
        ["Ocena proporcji", "Oceń moje proporcje i wskaźnik pasa do wzrostu"],
        ["+1000 kroków", "ADD_STEPS"]
      ];
      chips.innerHTML = qs
        .map(
          (q) =>
            `<button type="button" style="flex-shrink:0;background:rgba(15,21,30,0.95);border:1px solid var(--neon-border);color:#fff;font-size:11px;font-weight:700;padding:6px 11px;border-radius:16px;cursor:pointer;" data-q="${q[1]}">${q[0]}</button>`
        )
        .join("");
      aiCard.appendChild(chips);

      chips.querySelectorAll("button").forEach((b) => {
        b.onclick = function () {
          const val = b.getAttribute("data-q");
          if (val === "ADD_STEPS") {
            if (typeof addS === "function") addS();
            syncCockpitData();
            return;
          }
          const inp = document.getElementById("fx-ai-q");
          if (inp) inp.value = val;
          window.sendCockpitAi();
        };
      });
    }
  }

  setTimeout(enhanceAiChipsAndNav, 500);
  // 1. Dodaj nowoczesne ikony SVG do dolnego menu nawigacji
  function upgradeBottomNavIcons() {
    const NAV_SVGS = {
      "START": '<svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',
      "TRENING": '<svg viewBox="0 0 24 24"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/></svg>',
      "DIETA": '<svg viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-1.15 1.85-1.01 2.97 1.07.08 2.16-.53 2.83-1.34z"/></svg>',
      "TECHNIKA": '<svg viewBox="0 0 24 24"><path d="M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z"/></svg>',
      "POSTĘPY": '<svg viewBox="0 0 24 24"><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg>',
      "AI FOTO": '<svg viewBox="0 0 24 24"><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>',
      "PRO+": '<svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>'
    };

    document.querySelectorAll("nav button, .nav button, .bottom-nav button").forEach((btn) => {
      if (btn.dataset.svgAdded) return;
      const label = btn.textContent.trim().toUpperCase();
      if (NAV_SVGS[label]) {
        btn.innerHTML = `${NAV_SVGS[label]}<span>${label}</span>`;
        btn.dataset.svgAdded = "1";
      }
    });
  }

  // 2. Zakładka DIETA dokładnie w stylu PRO MAX
  function upgradeDietViewToProMax() {
    const vDiet = document.getElementById("v-diet");
    if (!vDiet || typeof d === "undefined") return;

    let topBox = document.getElementById("fx-diet-promax-header");
    if (!topBox) {
      topBox = document.createElement("div");
      topBox.id = "fx-diet-promax-header";
      vDiet.insertBefore(topBox, vDiet.firstChild);
    }

    const pNow = Number(d.pn) || 0, pMax = Number(d.bp) || 160;
    const fNow = Number(d.fn) || 0, fMax = Number(d.tf) || 70;
    const cNow = Number(d.cn) || 0, cMax = Number(d.wc) || 350;
    const kNow = pNow * 4 + fNow * 9 + cNow * 4;
    const kMax = Number(d.k) || 2600;

    const bars = [
      { lbl: "Kalorie", now: kNow, max: kMax, u: " kcal" },
      { lbl: "Białko (budulec)", now: pNow, max: pMax, u: " g" },
      { lbl: "Tłuszcze (hormony)", now: fNow, max: fMax, u: " g" },
      { lbl: "Węglowodany (energia)", now: cNow, max: cMax, u: " g" }
    ];

    const barsHtml = bars
      .map((b) => {
        const pct = Math.min(100, Math.round((b.now / Math.max(1, b.max)) * 100));
        return `
          <div style="margin-bottom:9px;">
            <div class="row" style="font-size:12px;margin-bottom:3px;">
              <span style="color:#e2e8f0;font-weight:700;">${b.lbl}</span>
              <b class="grn">${b.now} / ${b.max}${b.u} (${pct}%)</b>
            </div>
            <div style="height:7px;background:rgba(255,255,255,0.1);border-radius:6px;overflow:hidden;">
              <div style="height:100%;width:${pct}%;background:var(--neon);box-shadow:0 0 8px var(--neon);"></div>
            </div>
          </div>`;
      })
      .join("");

    topBox.innerHTML = `
      <div class="row" style="margin-bottom:10px;padding-top:4px;">
        <button type="button" class="btn2" onclick="tab('dash')">← START</button>
        <b class="grn" style="font-size:12px;">${pNow >= pMax ? "Cel białka domknięty ✓" : "Bilans dnia na żywo"}</b>
      </div>
      <div class="box" style="margin-bottom:12px;">
        ${barsHtml}
        <div class="row" style="margin-top:8px;">
          <span class="sub">Zjedzone posiłki</span>
          <button type="button" class="btn2" onclick="if(typeof rstF==='function')rstF()">Resetuj dzień</button>
        </div>
      </div>
    `;

    vDiet.querySelectorAll(".box").forEach((box) => {
      const txt = box.innerText || "";
      if (txt.includes("2. KONTROLA BILANSU I MAKRO")) {
        box.style.display = "none";
      }
      if (txt.includes("1. CO LUBISZ JEŚĆ?")) {
        const hiddenBody = box.querySelector("[style*='display:none'], [style*='display: none']");
        if (hiddenBody) hiddenBody.style.display = "block";
      }
    });
  }

  const prevDrwRef = window.drw;
  if (typeof prevDrwRef === "function") {
    window.drw = function () {
      prevDrwRef.apply(this, arguments);
      upgradeBottomNavIcons();
      upgradeDietViewToProMax();
    };
  }

  setTimeout(() => {
    upgradeBottomNavIcons();
    upgradeDietViewToProMax();
  }, 500);
})();
