(function () {
  const EXERCISE_POOL = [
    "Wyciskanie sztangi na ławce płaskiej",
    "Wyciskanie hantli na ławce skośnej 30°",
    "Podciąganie na drążku / ściąganie drążka",
    "Wiosłowanie sztangą w opadzie",
    "Wiosłowanie hantlem jednorącz",
    "Wyciskanie żołnierskie (OHP)",
    "Wznosy hantli bokiem (barki)",
    "Face Pull (tył barków)",
    "Przysiad ze sztangą / suwnica",
    "Rumuński martwy ciąg (RDL)",
    "Hip Thrust (wypychanie bioder)",
    "Przysiad bułgarski",
    "Uginanie ramion ze sztangą (biceps)",
    "Prostowanie ramion na wyciągu (triceps)",
    "Allachy / Plank na brzuch"
  ];

  function injectCustomPlanButtons() {
    const p1 = document.getElementById("p1");
    if (p1 && !document.getElementById("p1-custom-banner")) {
      const card = document.createElement("div");
      card.id = "p1-custom-banner";
      card.className = "box";
      card.style.cssText =
        "margin-top:12px;text-align:center;border:1.5px solid var(--neon);background:rgba(12,16,22,0.95);";
      card.innerHTML = `
        <b class="grn" style="font-size:13.5px;display:block;margin-bottom:4px;">MASZ SWÓJ PLAN I MAKRO?</b>
        <p class="sub" style="margin:0 0 10px;line-height:1.4;color:#e2e8f0;">
          Nie musisz go zmieniać — wpisz swoje białko, węgle, tłuszcze, wodę i ułóż własny trening.
        </p>
        <button type="button" class="btn" onclick="openCustomPlanModal()">
          ⚙️ USTAW TU →
        </button>
      `;
      const p1Inner = p1.querySelector(".wrap") || p1;
      p1Inner.appendChild(card);
    }

    const p2Box = document.querySelector("#p2 .box");
    if (p2Box && !document.getElementById("btn-open-custom-p2")) {
      const btn = document.createElement("button");
      btn.id = "btn-open-custom-p2";
      btn.type = "button";
      btn.className = "btn2";
      btn.style.cssText = "width:100%;margin-top:8px;border-color:var(--neon);color:var(--neon);font-weight:800;";
      btn.textContent = "✍️ MAM SWÓJ PLAN I MAKRO (WPISZ SAM)";
      btn.onclick = window.openCustomPlanModal;
      p2Box.appendChild(btn);
    }

    const cockpit = document.getElementById("fx-new-cockpit");
    if (cockpit && !document.getElementById("fx-organizer-box")) {
      const org = document.createElement("div");
      org.id = "fx-organizer-box";
      org.className = "box";
      org.style.marginTop = "12px";
      cockpit.appendChild(org);
      renderOrganizerBox();
    }
  }

  function renderOrganizerBox() {
    const org = document.getElementById("fx-organizer-box");
    if (!org || typeof d === "undefined") return;
    if (!Array.isArray(d.customTasks)) {
      d.customTasks = [
        { txt: "Wypić zaplanowaną wodę", done: false },
        { txt: "Domknąć białko z planu", done: false }
      ];
    }

    const tasksHtml = d.customTasks
      .map(
        (t, i) => `
        <div class="row" style="padding:6px 8px;margin-top:5px;border-radius:8px;background:rgba(8,11,16,0.85);font-size:12px;">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;flex:1;color:${t.done ? "#64748b" : "#f8fafc"};text-decoration:${t.done ? "line-through" : "none"};">
            <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleOrgTask(${i})" style="width:16px;height:16px;accent-color:var(--neon);" />
            <span>${t.txt}</span>
          </label>
          <button type="button" onclick="delOrgTask(${i})" style="background:none;border:none;color:#64748b;font-weight:800;cursor:pointer;">✕</button>
        </div>`
      )
      .join("");

    org.innerHTML = `
      <div class="row" style="margin-bottom:6px;">
        <b class="grn" style="font-size:12px;">TWÓJ ORGANIZER DNIA</b>
        <button type="button" class="btn2" style="font-size:10px;padding:4px 8px;" onclick="openCustomPlanModal()">⚙️ Własny plan i makro</button>
      </div>
      <div style="display:flex;gap:6px;">
        <input type="text" id="org-new-inp" placeholder="Dodaj zadanie (np. Kreatyna 5g, Cardio 20m)..." style="margin:0;font-size:12px;padding:7px 10px;" />
        <button type="button" class="btn" style="width:auto;padding:7px 12px;font-size:11px;" onclick="addOrgTask()">+</button>
      </div>
      ${tasksHtml}
    `;
  }

  window.addOrgTask = function () {
    const inp = document.getElementById("org-new-inp");
    const txt = (inp ? inp.value : "").trim();
    if (!txt || typeof d === "undefined") return;
    if (!Array.isArray(d.customTasks)) d.customTasks = [];
    d.customTasks.push({ txt: txt, done: false });
    inp.value = "";
    if (typeof sv === "function") sv();
    renderOrganizerBox();
  };

  window.toggleOrgTask = function (i) {
    if (typeof d === "undefined" || !d.customTasks[i]) return;
    d.customTasks[i].done = !d.customTasks[i].done;
    if (typeof sv === "function") sv();
    renderOrganizerBox();
  };

  window.delOrgTask = function (i) {
    if (typeof d === "undefined" || !d.customTasks) return;
    d.customTasks.splice(i, 1);
    if (typeof sv === "function") sv();
    renderOrganizerBox();
  };
  window.openCustomPlanModal = function () {
    const old = document.getElementById("fx-custom-plan-modal");
    if (old) old.remove();

    const curB = (typeof d !== "undefined" && d.bp) || 160;
    const curW = (typeof d !== "undefined" && d.wc) || 280;
    const curT = (typeof d !== "undefined" && d.tf) || 65;
    const curWater = (typeof d !== "undefined" && d.waterGoal) || 2500;
    const curDays = (typeof d !== "undefined" && d.days) || 3;

    const modal = document.createElement("div");
    modal.id = "fx-custom-plan-modal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:96;background:rgba(5,7,11,0.97);overflow-y:auto;padding:14px;";

    modal.innerHTML = `
      <div style="max-width:460px;margin:0 auto;">
        <div class="row" style="margin-bottom:10px;">
          <b class="grn" style="font-size:15px;">WŁASNY PLAN, MAKRO I WODA</b>
          <button type="button" class="btn2" onclick="document.getElementById('fx-custom-plan-modal').remove()">✕ Zamknij</button>
        </div>

        <div class="box" style="margin-bottom:10px;">
          <b class="grn" style="font-size:12px;">1. WPISZ SWOJE MAKRO I WODĘ</b>
          <div class="g2" style="margin-top:8px;">
            <div><span class="sub">Białko (g)</span><input type="number" id="cp-b" value="${curB}" /></div>
            <div><span class="sub">Węglowodany (g)</span><input type="number" id="cp-w" value="${curW}" /></div>
          </div>
          <div class="g2" style="margin-top:8px;">
            <div><span class="sub">Tłuszcze (g)</span><input type="number" id="cp-t" value="${curT}" /></div>
            <div><span class="sub">Woda dziennie (ml)</span><input type="number" id="cp-water" value="${curWater}" /></div>
          </div>
        </div>

        <div class="box" style="margin-bottom:10px;">
          <b class="grn" style="font-size:12px;">2. ILE DNI TRENUJESZ I JAKIE ĆWICZENIA?</b>
          <div style="margin-top:8px;">
            <span class="sub">Liczba dni treningowych w tygodniu</span>
            <select id="cp-days" onchange="renderCustomDaysEditor(this.value)">
              <option value="2" ${curDays == 2 ? "selected" : ""}>2 dni w tygodniu</option>
              <option value="3" ${curDays == 3 ? "selected" : ""}>3 dni w tygodniu</option>
              <option value="4" ${curDays == 4 ? "selected" : ""}>4 dni w tygodniu</option>
              <option value="5" ${curDays == 5 ? "selected" : ""}>5 dni w tygodniu</option>
            </select>
          </div>
          <div id="cp-days-container" style="margin-top:10px;"></div>
        </div>

        <button type="button" class="btn" onclick="saveCustomUserPlan()">ZAPISZ MÓJ WŁASNY PLAN ✓</button>
      </div>
    `;

    document.body.appendChild(modal);
    window.renderCustomDaysEditor(curDays);
  };

  window.renderCustomDaysEditor = function (daysCount) {
    const cont = document.getElementById("cp-days-container");
    if (!cont) return;
    const count = Number(daysCount) || 3;
    const optionsHtml = EXERCISE_POOL.map((ex) => `<option value="${ex}">${ex}</option>`).join("");

    let html = "";
    for (let dayIdx = 0; dayIdx < count; dayIdx++) {
      const savedDay = typeof d !== "undefined" && d.customPlan && d.customPlan[dayIdx];
      const dayTitle = savedDay ? savedDay.n : `Dzień ${dayIdx + 1}: Mój Trening`;
      html += `
        <div style="padding:10px;border-radius:12px;background:rgba(8,11,16,0.9);border:1px solid var(--neon-border);margin-bottom:8px;">
          <span class="sub">Nazwa dnia ${dayIdx + 1}</span>
          <input type="text" id="cp-day-name-${dayIdx}" value="${dayTitle}" style="margin-bottom:6px;font-weight:700;" />
          <span class="sub">Wybierz 4 główne ćwiczenia z bazy:</span>
          ${[0, 1, 2, 3]
            .map((exIdx) => {
              const prevEx = savedDay && savedDay.e && savedDay.e[exIdx] ? savedDay.e[exIdx][1] : EXERCISE_POOL[(dayIdx * 3 + exIdx) % EXERCISE_POOL.length];
              return `<select id="cp-ex-${dayIdx}-${exIdx}" style="margin-top:4px;font-size:11.5px;">
                <option value="${prevEx}" selected>${prevEx}</option>
                ${optionsHtml}
              </select>`;
            })
            .join("")}
        </div>`;
    }
    cont.innerHTML = html;
  };

  window.saveCustomUserPlan = function () {
    if (typeof d === "undefined") window.d = {};
    const bp = Number(document.getElementById("cp-b")?.value) || 160;
    const wc = Number(document.getElementById("cp-w")?.value) || 280;
    const tf = Number(document.getElementById("cp-t")?.value) || 65;
    const water = Number(document.getElementById("cp-water")?.value) || 2500;
    const days = Number(document.getElementById("cp-days")?.value) || 3;

    const kcal = bp * 4 + wc * 4 + tf * 9;
    const builtDays = [];
    for (let i = 0; i < days; i++) {
      const name = document.getElementById(`cp-day-name-${i}`)?.value.trim() || `Dzień ${i + 1}`;
      const exs = [];
      for (let j = 0; j < 4; j++) {
        const exTitle = document.getElementById(`cp-ex-${i}-${j}`)?.value || EXERCISE_POOL[0];
        exs.push([`c_${i}_${j}`, exTitle, "8-12", "Kontrolowany ruch, pełny zakres i progresja ciężaru."]);
      }
      builtDays.push({ n: name, e: exs });
    }

    d.bp = bp;
    d.wc = wc;
    d.tf = tf;
    d.k = kcal;
    d.waterGoal = water;
    d.days = days;
    d.customPlan = builtDays;
    d.useCustomPlan = true;
    d.dy = 0;
    d.done = true;

    if (!d.clientId) d.clientId = "FORMIX-" + Math.floor(100000 + Math.random() * 900000);
    if (!d.trialStart) d.trialStart = new Date().toISOString().slice(0, 10);
    if (!d.s) d.s = 7.5;
    if (!d.diet) d.diet = { m: 4, likedTags: [], hate: "" };
    if (typeof ensureClient === "function") ensureClient();

    if (typeof sv === "function") sv();
    if (typeof drw === "function") drw();

    const modal = document.getElementById("fx-custom-plan-modal");
    if (modal) modal.remove();

    const p1 = document.getElementById("p1");
    const p2 = document.getElementById("p2");
    const p3 = document.getElementById("p3");
    if (p1) p1.style.display = "none";
    if (p2) p2.style.display = "none";
    if (p3) p3.style.display = "block";
    if (typeof tab === "function") tab("dash");
    alert(`Zapisano Twój własny plan (${days} dni) i makro (${kcal} kcal)!`);
  };

  const origBuildPlan = window.buildPlan;
  window.buildPlan = function () {
    if (typeof d !== "undefined" && d.useCustomPlan && Array.isArray(d.customPlan) && d.customPlan.length > 0) {
      return d.customPlan;
    }
    return typeof origBuildPlan === "function" ? origBuildPlan() : [];
  };

  const origDrw = window.drw;
  if (typeof origDrw === "function") {
    window.drw = function () {
      origDrw.apply(this, arguments);
      injectCustomPlanButtons();
      renderOrganizerBox();
    };
  }

  setTimeout(() => {
    injectCustomPlanButtons();
    renderOrganizerBox();
  }, 600);
    const MUSCLE_MAP = [
    { keys: ["wyciskanie sztangi na ławce", "płaskiej", "skośnej", "rozpiętki", "pompki", "klatk"], id: "bench", grp: "Klatka piersiowa" },
    { keys: ["podciąganie", "drążk", "wiosłowanie", "ściąganie", "plec", "martwy ciąg"], id: "row", grp: "Plecy i najszerszy grzbietu" },
    { keys: ["żołnierskie", "ohp", "wznosy", "bark", "face pull"], id: "ohp", grp: "Barki (naramienne)" },
    { keys: ["przysiad", "suwnic", "prostowanie nóg", "bułgarski", "wykroki", "nog"], id: "squat", grp: "Nogi (czworogłowe)" },
    { keys: ["hip thrust", "pośladk", "rdl", "rumuński", "dwugłow"], id: "rdl", grp: "Pośladki i dwugłowe uda" },
    { keys: ["biceps", "uginanie ramion", "młotkow"], id: "curl", grp: "Biceps" },
    { keys: ["triceps", "prostowanie ramion", "francusk"], id: "tri", grp: "Triceps" },
    { keys: ["brzuch", "allach", "plank", "deska"], id: "abs", grp: "Brzuch i core" }
  ];

  function attachCardsToCustomExercises() {
    const vWork = document.getElementById("v-work");
    if (!vWork || typeof d === "undefined" || !d.useCustomPlan) return;

    vWork.querySelectorAll(".box").forEach((box) => {
      if (box.dataset.cardLinked) return;
      const titleEl = box.querySelector("b, h3, .ex-name") || box;
      const txt = (titleEl.textContent || "").toLowerCase();
      const match = MUSCLE_MAP.find((m) => m.keys.some((k) => txt.includes(k)));
      if (match) {
        box.dataset.cardLinked = "1";
        const badge = document.createElement("div");
        badge.style.cssText = "margin-top:6px;display:flex;align-items:center;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(132,255,0,0.08);border:1px solid var(--neon-border);font-size:11px;";
        badge.innerHTML = `<span>🎯 Partia: <b class="grn">${match.grp}</b></span><button type="button" class="btn2" style="padding:3px 8px;font-size:10px;" onclick="tab('tech')">Zobacz kartę 3D →</button>`;
        box.appendChild(badge);
      }
    });
  }

  const prevDrwCards = window.drw;
  if (typeof prevDrwCards === "function") {
    window.drw = function () {
      prevDrwCards.apply(this, arguments);
      attachCardsToCustomExercises();
    };
  }
  setTimeout(attachCardsToCustomExercises, 650);
})();
