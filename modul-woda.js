(function () {
  const TODAY_KEY = "formix_water_" + new Date().toISOString().slice(0, 10);
  let waterMl = parseInt(localStorage.getItem(TODAY_KEY) || "0", 10);

  function getWaterGoalMl() {
    for (let i = 0; i < localStorage.length; i++) {
      const raw = localStorage.getItem(localStorage.key(i)) || "";
      const m = raw.match(/"(?:w|weight|waga)"\s*:\s*"?(\d{2,3})"?/i);
      if (m) {
        const kg = parseInt(m[1], 10);
        if (kg >= 40 && kg <= 200) return Math.round((kg * 35) / 100) * 100;
      }
    }
    return 2500;
  }

  function injectWaterCard() {
    if (document.getElementById("formix-water-card")) return;

    const host =
      document.getElementById("sec-set") ||
      document.querySelector("main") ||
      document.body;

    const goalMl = getWaterGoalMl();

    const card = document.createElement("div");
    card.id = "formix-water-card";
    card.style.cssText =
      "margin:14px auto 0 auto;max-width:480px;background:#0d1117;border:1px solid #2d3748;border-radius:14px;padding:13px;color:#f1f5f9;font-family:sans-serif;";

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span style="font-size:12px;font-weight:900;color:#38bdf8;">💧 DZIENNE NAWODNIENIE</span>
        <span id="fx-w-stat" style="font-size:12px;font-weight:800;color:#76ff03;">0.00 / ${(goalMl / 1000).toFixed(1)} L</span>
      </div>
      <div style="width:100%;height:8px;background:#1e293b;border-radius:999px;overflow:hidden;margin-bottom:10px;">
        <div id="fx-w-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#0284c7,#76ff03);transition:width 0.25s;"></div>
      </div>
      <div style="display:flex;gap:6px;">
        <button id="fx-add-250" type="button" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:9px;padding:9px 6px;font-size:11px;font-weight:800;cursor:pointer;">
          +250 ml 🥛
        </button>
        <button id="fx-add-500" type="button" style="flex:1;background:#0369a1;color:#fff;border:none;border-radius:9px;padding:9px 6px;font-size:11px;font-weight:800;cursor:pointer;">
          +500 ml 🍼
        </button>
        <button id="fx-sub-250" type="button" style="background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:9px;padding:9px 11px;font-size:11px;font-weight:800;cursor:pointer;">
          -250
        </button>
      </div>
    `;

    function updateUI() {
      const pct = Math.min(100, Math.round((waterMl / goalMl) * 100));
      card.querySelector("#fx-w-stat").textContent =
        (waterMl / 1000).toFixed(2) + " / " + (goalMl / 1000).toFixed(1) + " L (" + pct + "%)";
      card.querySelector("#fx-w-bar").style.width = pct + "%";
    }

    card.querySelector("#fx-add-250").onclick = () => {
      waterMl += 250;
      localStorage.setItem(TODAY_KEY, String(waterMl));
      updateUI();
    };

    card.querySelector("#fx-add-500").onclick = () => {
      waterMl += 500;
      localStorage.setItem(TODAY_KEY, String(waterMl));
      updateUI();
    };

    card.querySelector("#fx-sub-250").onclick = () => {
      waterMl = Math.max(0, waterMl - 250);
      localStorage.setItem(TODAY_KEY, String(waterMl));
      updateUI();
    };

    host.appendChild(card);
    updateUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectWaterCard);
  } else {
    injectWaterCard();
  }
})();
