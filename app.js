const PLANS = {
  gym: [
    { name: "Dzień 1: GÓRA A", ex: [
      { id: "g1", n: "Modlitewnik EZ (Priorytet)", s: 3, r: "8-10", w: 25 },
      { id: "g2", n: "Podciąganie / Ściąganie drążka", s: 4, r: "6-10", w: 55 },
      { id: "g3", n: "Wyciskanie hantli skos dodatni", s: 4, r: "8-10", w: 24 },
      { id: "g4", n: "Wiosłowanie sztangą", s: 3, r: "8-10", w: 60 },
      { id: "g5", n: "Wznosy hantli bokiem", s: 4, r: "12-15", w: 10 },
      { id: "g6", n: "Face Pull", s: 3, r: "12-15", w: 20 },
      { id: "g7", n: "Prostowanie ramion wyciąg", s: 3, r: "10-15", w: 25 }
    ]},
    { name: "Dzień 2: NOGI + BRZUCH", ex: [
      { id: "g8", n: "Przysiad ze sztangą", s: 4, r: "6-10", w: 80 },
      { id: "g9", n: "RDL ze sztangą", s: 3, r: "8-10", w: 70 },
      { id: "g10", n: "Przysiad bułgarski", s: 3, r: "8-12", w: 14 },
      { id: "g11", n: "Hip Thrust", s: 3, r: "8-12", w: 90 },
      { id: "g12", n: "Łydki + Allachy brzuch", s: 4, r: "12-15", w: 35 }
    ]},
    { name: "Dzień 3: GÓRA B", ex: [
      { id: "g13", n: "Prostowanie nad głową z liną", s: 3, r: "10-12", w: 22 },
      { id: "g14", n: "Wyciskanie sztangi ławka płaska", s: 4, r: "6-8", w: 75 },
      { id: "g15", n: "Wiosłowanie siedząc wyciąg", s: 4, r: "8-12", w: 55 },
      { id: "g16", n: "OHP (Wyciskanie żołnierskie)", s: 3, r: "6-10", w: 42.5 },
      { id: "g17", n: "Dipy + Wznosy bokiem + Młotki", s: 3, r: "10-15", w: 12 }
    ]}
  ],
  home_gear: [
    { name: "Dzień 1: GÓRA A (Dom)", ex: [
      { id: "hg1", n: "Uginanie ramion hantlami", s: 3, r: "8-12", w: 12 },
      { id: "hg2", n: "Podciąganie drążek / Guma", s: 4, r: "6-12", w: 0 },
      { id: "hg3", n: "Wyciskanie hantli podłoga/ławka", s: 4, r: "8-12", w: 18 },
      { id: "hg4", n: "Wiosłowanie hantlem", s: 3, r: "10-12", w: 20 },
      { id: "hg5", n: "Wznosy bokiem + Francuskie", s: 4, r: "12-15", w: 10 }
    ]},
    { name: "Dzień 2: NOGI (Dom)", ex: [
      { id: "hg6", n: "Przysiad bułgarski z hantlami", s: 4, r: "8-12", w: 12 },
      { id: "hg7", n: "RDL z hantlami", s: 4, r: "10-12", w: 18 },
      { id: "hg8", n: "Przysiad goblet + Plank", s: 3, r: "12-15", w: 20 }
    ]},
    { name: "Dzień 3: GÓRA B (Dom)", ex: [
      { id: "hg9", n: "Wyciskanie hantli nad głowę", s: 4, r: "8-12", w: 14 },
      { id: "hg10", n: "Pompki na podwyższeniu", s: 4, r: "10-15", w: 0 },
      { id: "hg11", n: "Wiosłowanie oburącz + Młotki", s: 4, r: "10-15", w: 16 }
    ]}
  ],
  home_body: [
    { name: "Dzień 1: GÓRA (Bez sprzętu)", ex: [
      { id: "hb1", n: "Pompki klasyczne (3s w dół)", s: 4, r: "8-15", w: 0 },
      { id: "hb2", n: "Wiosłowanie pod stołem", s: 4, r: "8-12", w: 0 },
      { id: "hb3", n: "Pompki Pike + Dipy na krześle", s: 3, r: "8-15", w: 0 }
    ]},
    { name: "Dzień 2: NOGI (Bez sprzętu)", ex: [
      { id: "hb4", n: "Przysiad bułgarski przy kanapie", s: 4, r: "10-15", w: 0 },
      { id: "hb5", n: "Mostek biodrowy jednonóż", s: 3, r: "12-15", w: 0 },
      { id: "hb6", n: "Przysiady + Dead Bug brzuch", s: 3, r: "15-20", w: 0 }
    ]},
    { name: "Dzień 3: GÓRA B (Bez sprzętu)", ex: [
      { id: "hb7", n: "Pompki diamentowe", s: 4, r: "6-12", w: 0 },
      { id: "hb8", n: "Pompki szerokie + Plank", s: 3, r: "10-15", w: 0 }
    ]}
  ]
};

let db = JSON.parse(localStorage.getItem("formix_v2")) || {
  auth: false, ob: false, age: 41, w: 85, h: 180, waist: 95, sleep: 7, place: "gym",
  cal: 2300, p: 170, f: 65, c: 260, pNow: 0, fNow: 0, cNow: 0, steps: 0, day: 0, log: {}
};

function save() { localStorage.setItem("formix_v2", JSON.stringify(db)); }

function init() {
  if (!db.auth) { document.getElementById("screen-auth").classList.remove("hidden"); return; }
  if (!db.ob) { document.getElementById("screen-ob").classList.remove("hidden"); return; }
  document.getElementById("app-main").classList.remove("hidden");
  render();
}

function loginCode() {
  const v = document.getElementById("code-inp").value.trim().toUpperCase();
  if (v === "FORMIX2026" || v.startsWith("FORMIX")) { db.auth = true; save(); location.reload(); }
  else alert("Wpisz kod: FORMIX2026");
}

function startTrial() { db.auth = true; save(); location.reload(); }

function saveOb() {
  db.age = +document.getElementById("ob-age").value || 41;
  db.w = +document.getElementById("ob-weight").value || 85;
  db.h = +document.getElementById("ob-height").value || 180;
  db.waist = +document.getElementById("ob-waist").value || 95;
  db.place = document.getElementById("ob-place").value;
  db.sleep = +document.getElementById("ob-sleep").value || 7;
  const tdee = Math.round(((10 * db.w) + (6.25 * db.h) - (5 * db.age) + 5) * 1.45);
  db.p = Math.round(db.w * 2);
  db.f = Math.round(db.w * 0.8);
  db.cal = tdee - 350;
  db.c = Math.max(100, Math.round((db.cal - (db.p * 4 + db.f * 9)) / 4));
  db.ob = true; save(); location.reload();
}

function render() {
  const names = { gym: "Siłownia", home_gear: "Dom + Sprzęt", home_body: "Dom Bez Sprzętu" };
  document.getElementById("badge-place").innerText = names[db.place];
  document.getElementById("sub-info").innerText = db.w + " kg • Pas " + db.waist + " cm";
  document.getElementById("cal-now").innerText = (db.pNow * 4) + (db.fNow * 9) + (db.cNow * 4);
  document.getElementById("cal-max").innerText = db.cal;
  document.getElementById("p-now").innerText = db.pNow; document.getElementById("p-max").innerText = db.p;
  document.getElementById("f-now").innerText = db.fNow; document.getElementById("f-max").innerText = db.f;
  document.getElementById("c-now").innerText = db.cNow; document.getElementById("c-max").innerText = db.c;
  document.getElementById("steps-now").innerText = db.steps;
  document.getElementById("w-select").value = db.day;
  document.getElementById("ci-w").value = db.w;
  document.getElementById("ci-waist").value = db.waist;
  document.getElementById("ci-sleep").value = db.sleep;

  const plan = PLANS[db.place][db.day] || PLANS.gym[0];
  document.getElementById("w-title").innerText = plan.name;

  document.getElementById("ex-list").innerHTML = plan.ex.map(e => {
    const w = db.log[e.id] !== undefined ? db.log[e.id] : e.w;
    let rows = "";
    for (let i = 1; i <= e.s; i++) {
      rows += `<div class="grid grid-cols-4 gap-2 items-center bg-gray-900 p-2 rounded text-center text-xs">
        <span>Seria ${i}</span>
        <input type="number" step="0.5" value="${w}" onchange="setW('${e.id}', this.value)" class="inp py-1 text-center" />
        <input type="number" placeholder="${e.r}" class="inp py-1 text-center" />
        <input type="checkbox" onchange="if(this.checked) startTimer(120)" class="w-5 h-5 mx-auto accent-emerald-500" />
      </div>`;
    }
    return `<div class="card p-4 space-y-2"><div class="flex justify-between font-bold text-sm"><span>${e.n}</span><span class="text-emerald-400">${e.s}×${e.r}</span></div>${rows}</div>`;
  }).join("");
}

function setW(id, val) { db.log[id] = +val || 0; save(); }
function changeDay() { db.day = +document.getElementById("w-select").value; save(); render(); }
function finishWorkout() { alert("Trening zapisany!"); db.day = (db.day + 1) % 3; save(); render(); showTab("dashboard"); }
function cyclePlace() { const a = ["gym", "home_gear", "home_body"]; db.place = a[(a.indexOf(db.place) + 1) % 3]; save(); render(); }
function addSteps() { db.steps += 1000; save(); render(); }
function resetDay() { db.pNow = 0; db.fNow = 0; db.cNow = 0; save(); render(); }
function resetOb() { db.ob = false; save(); location.reload(); }

function addMacro() {
  db.pNow += +document.getElementById("in-p").value || 0;
  db.fNow += +document.getElementById("in-f").value || 0;
  db.cNow += +document.getElementById("in-c").value || 0;
  save(); render(); showTab("dashboard");
}

function quickMeal(p, f, c) { db.pNow += p; db.fNow += f; db.cNow += c; save(); render(); showTab("dashboard"); }

function runCheckin() {
  const nw = +document.getElementById("ci-w").value;
  const nwaist = +document.getElementById("ci-waist").value;
  const nsleep = +document.getElementById("ci-sleep").value;
  const box = document.getElementById("ci-msg");
  box.classList.remove("hidden");
  if (nsleep < 6.5) box.innerText = "⚠️ Za krótki sen (<6.5h). Nie ucinamy kalorii — wydłuż sen o 45 min!";
  else if (nwaist < db.waist) box.innerText = "✅ Pas spada! Zostawiamy obecne " + db.cal + " kcal.";
  else { db.cal -= 150; db.c -= 37; box.innerText = "🔄 Zastój: obniżam kalorie o -150 kcal (do " + db.cal + " kcal)."; }
  db.w = nw; db.waist = nwaist; db.sleep = nsleep; save(); render();
}

let tInt = null;
function startTimer(sec) {
  clearInterval(tInt);
  let r = sec;
  tInt = setInterval(() => {
    r--;
    document.getElementById("timer-txt").innerText = String(Math.floor(r / 60)).padStart(2, "0") + ":" + String(r % 60).padStart(2, "0");
    if (r <= 0) { clearInterval(tInt); document.getElementById("timer-txt").innerText = "KONIEC!"; if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
  }, 1000);
}
function stopTimer() { clearInterval(tInt); document.getElementById("timer-txt").innerText = "00:00"; }

function showTab(t) {
  ["dashboard", "workout", "diet", "checkin"].forEach(x => {
    document.getElementById("tab-" + x).classList.add("hidden");
    document.getElementById("nav-" + x).className = "text-gray-400";
  });
  document.getElementById("tab-" + t).classList.remove("hidden");
  document.getElementById("nav-" + t).className = "text-emerald-400 font-bold";
}

init();
