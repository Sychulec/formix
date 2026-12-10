const MEALS = [
  { id: "m1", name: "Jajecznica (4 jajka) + 2 bułki + warzywa", p: 35, f: 22, c: 52, pCat: "dairy", cCat: "oats", tags: ["jajka", "jajecznica", "bułki", "pieczywo"] },
  { id: "m2", name: "Pierś z kurczaka 200g + ziemniaki 300g + oliwa", p: 46, f: 12, c: 55, pCat: "meat", cCat: "potato", tags: ["kurczak", "drób", "ziemniaki", "oliwa"] },
  { id: "m3", name: "Twaróg półtłusty 200g + skyr + banan + orzechy", p: 45, f: 14, c: 48, pCat: "dairy", cCat: "oats", tags: ["twaróg", "skyr", "banan", "orzechy"] },
  { id: "m4", name: "Łosoś pieczony 160g + ryż basmati 80g + awokado", p: 36, f: 24, c: 62, pCat: "fish", cCat: "rice", tags: ["łosoś", "ryba", "ryż", "awokado"] },
  { id: "m5", name: "Owsianka białkowa (płatki 70g + skyr + masło orzechowe)", p: 38, f: 15, c: 58, pCat: "dairy", cCat: "oats", tags: ["owsianka", "płatki", "skyr", "masło orzechowe"] },
  { id: "m6", name: "Indyk mielony 200g + kasza gryczana 80g + oliwa", p: 44, f: 14, c: 56, pCat: "meat", cCat: "rice", tags: ["indyk", "mięso", "kasza", "oliwa"] },
  { id: "m7", name: "Tofu wędzone 200g + ryż jaśminowy 80g + pestki dyni", p: 32, f: 18, c: 64, pCat: "plant", cCat: "rice", tags: ["tofu", "ryż", "pestki"] }
];

const EX_DB = {
  gym_upper_a: [
    ["g1", "Wyciskanie hantli skos dodatni", "8-10", 20, "Ściągnij łopatki do ławki, opuszczaj hantle kontrolowanym ruchem."],
    ["g2", "Ściąganie drążka wyciągu do klatki", "8-12", 50, "Klatka wypchnięta, ciągnij łokcie w dół bez bujania tułowiem."],
    ["g3", "Wiosłowanie hantlem w oparciu", "10-12", 20, "Plecy proste, przyciągaj hantel w stronę biodra."],
    ["g4", "Wyciskanie hantli siedząc (barki)", "8-12", 14, "Napnij brzuch, nie wyginaj odcinka lędźwiowego."],
    ["g5", "Uginanie ramion ze sztangą EZ", "10-12", 20, "Łokcie nieruchomo przy tułowiu, pełny wyprost na dole."]
  ],
  gym_upper_b: [
    ["g6", "Wyciskanie na ławce płaskiej", "6-10", 60, "Stopy płasko na podłodze, nadgarstki prosto nad łokciami."],
    ["g7", "Wiosłowanie siedząc wyciąg dolny", "8-12", 50, "Przyciągaj uchwyt do dolnej części brzucha, spinaj łopatki."],
    ["g8", "Wznosy hantli bokiem stojąc", "12-15", 8, "Prowadź ruch łokciem do linii barków, lekko pochyl tułów."],
    ["g9", "Face Pull (lina do twarzy)", "12-15", 20, "Ciągnij linę do czoła z rotacją zewnętrzną dłoni."],
    ["g10", "Prostowanie ramion wyciąg (triceps)", "12-15", 20, "Barki opuszczone, ruch wyłącznie w stawie łokciowym."]
  ],
  gym_lower_a: [
    ["g11", "Wypychanie na suwnicy / Przysiad", "8-12", 80, "Kolana kieruj zgodnie z linią palców, kontroluj zejście."],
    ["g12", "RDL (Rumuński martwy ciąg)", "8-10", 60, "Lekko ugięte kolana, wypychaj biodra mocno w tył."],
    ["g13", "Uginanie nóg leżąc / siedząc", "10-15", 35, "Kontroluj powrót ciężaru przez 2 sekundy."],
    ["g14", "Deska (Plank) / Martwy robak", "30-45s", 0, "Dociśnij lędźwia, oddychaj spokojnie przeponą."]
  ],
  gym_glutes: [
    ["g15", "Hip Thrust (wypychanie bioder)", "8-12", 70, "Podbródek do klatki, mocne spięcie pośladków w górze przez 1s."],
    ["g16", "Przysiad bułgarski z hantlami", "10-12", 12, "Lekko pochyl tułów do przodu, aby mocniej zaangażować pośladek."],
    ["g17", "RDL z hantlami / sztangą", "10-12", 50, "Prowadź ciężar blisko nóg, rozciągnij tył uda i pośladek."],
    ["g18", "Odwodzenie nóg na maszynie / z gumą", "15-20", 30, "Płynny ruch bez szarpania, pauza w maksymalnym odwiedzeniu."],
    ["g19", "Martwy robak (Dead Bug — brzuch)", "12", 0, "Wciśnij odcinek lędźwiowy w matę przez cały czas trwania serii."]
  ],
  home_glutes: [
    ["h1", "Mostek biodrowy jednonóż / z hantlem", "12-15", 10, "Odepchnij się z pięt, zatrzymaj mocne spięcie na górze na 2s."],
    ["h2", "Przysiad bułgarski przy kanapie", "10-12", 8, "Lekko pochyl tułów do przodu, kolano stabilnie w linii stopy."],
    ["h3", "RDL z hantlami / gumą oporową", "10-12", 12, "Plecy proste, wypychaj biodra w tył aż poczujesz rozciąganie."],
    ["h4", "Odwodzenie nogi w tył w klęku (Kickbacks)", "15-20", 0, "Nie wyginaj lędźwi, ruch wychodzi wyłącznie z pośladka."],
    ["h5", "Martwy robak (Dead Bug — brzuch)", "12", 0, "Lędźwia przyklejone do podłogi, powolny ruch kończyn."]
  ],
  home_upper: [
    ["h6", "Pompki (klasyczne lub o kanapę)", "8-15", 0, "Ciało w jednej linii, łokcie pod kątem 45 stopni do tułowia."],
    ["h7", "Wiosłowanie hantlem / pod stołem", "10-12", 14, "Ściągaj łopatki mocno do siebie, otwieraj klatkę."],
    ["h8", "Wyciskanie hantli nad głowę", "10-12", 10, "Napnij brzuch, nie wyginaj dolnego odcinka pleców."],
    ["h9", "Dipy na krześle / Wznosy bokiem", "12-15", 6, "Barki opuszczone, pełna kontrola w dół i w górę."]
  ],
  home_full: [
    ["h10", "Przysiad szeroki (Sumo) z pauzą 2s", "12-15", 10, "Szeroki rozstaw stóp, kolana na zewnątrz, klatka wysoko."],
    ["h11", "Jaskółka (RDL jednonóż)", "10", 0, "Utrzymaj równowagę, biodra równolegle do podłogi."],
    ["h12", "Pompki wąskie / diamentowe", "8-12", 0, "Łokcie blisko ciała, mocna praca ramion i klatki."],
    ["h13", "Plank z dotykaniem barków", "30-40s", 0, "Nie kołysz biodrami na boki, mocno napnij brzuch."]
  ]
};
let d = {
  g: "female", w: 35, m: 65, h: 160, p: "", goal: "glutes",
  lvl: "beg", days: 3, mj: "body", s: 7.5, sq: "ok",
  k: 1850, bp: 120, tf: 55, wc: 215,
  pn: 0, fn: 0, cn: 0, st: 0, dy: 0, lg: {}, reps: {}, history: [],
  diet: { p: "all", c: "all", f: "all", m: 4, like: "", hate: "" }
};
function sv() {
  try { localStorage.setItem("fx_neon", JSON.stringify(d)); } catch (e) {}
}

function buildPlan() {
  const isGym = d.mj === "gym";
  const isGlutes = d.goal === "glutes";
  if (isGym) {
    if (d.days === 2) return [
      { n: "Dzień 1: CAŁE CIAŁO A", e: [EX_DB.gym_lower_a[0], EX_DB.gym_upper_a[0], EX_DB.gym_upper_a[1], EX_DB.gym_lower_a[3]] },
      { n: "Dzień 2: CAŁE CIAŁO B", e: [EX_DB.gym_glutes[0], EX_DB.gym_upper_b[0], EX_DB.gym_upper_b[1], EX_DB.gym_upper_b[2]] }
    ];
    if (d.days === 3) return isGlutes ? [
      { n: "Dzień 1: POŚLADKI I DÓŁ A", e: EX_DB.gym_glutes },
      { n: "Dzień 2: GÓRA I POSTAWA", e: EX_DB.gym_upper_a },
      { n: "Dzień 3: DÓŁ I CORE B", e: EX_DB.gym_lower_a }
    ] : [
      { n: "Dzień 1: GÓRA A (Siła)", e: EX_DB.gym_upper_a },
      { n: "Dzień 2: DÓŁ + CORE", e: EX_DB.gym_lower_a },
      { n: "Dzień 3: GÓRA B (Objętość)", e: EX_DB.gym_upper_b }
    ];
    const base4 = [
      { n: "Dzień 1: GÓRA A", e: EX_DB.gym_upper_a },
      { n: "Dzień 2: DÓŁ A (Pośladki/Uda)", e: EX_DB.gym_glutes },
      { n: "Dzień 3: GÓRA B", e: EX_DB.gym_upper_b },
      { n: "Dzień 4: DÓŁ B (Siła/Core)", e: EX_DB.gym_lower_a }
    ];
    if (d.days === 5) base4.push({ n: "Dzień 5: SPRAWNOŚĆ I CORE", e: [EX_DB.gym_upper_b[2], EX_DB.gym_upper_b[3], EX_DB.gym_glutes[3], EX_DB.gym_lower_a[3]] });
    return base4;
  } else {
    if (d.days === 2) return [
      { n: "Dzień 1: DOM A (Pośladki/Góra)", e: [EX_DB.home_glutes[0], EX_DB.home_glutes[1], EX_DB.home_upper[0], EX_DB.home_glutes[4]] },
      { n: "Dzień 2: DOM B (Full Body)", e: [EX_DB.home_full[0], EX_DB.home_upper[1], EX_DB.home_full[1], EX_DB.home_full[3]] }
    ];
    const base3 = [
      { n: "Dzień 1: POŚLADKI I NOGI A", e: EX_DB.home_glutes },
      { n: "Dzień 2: GÓRA CIAŁA I POSTAWA", e: EX_DB.home_upper },
      { n: "Dzień 3: FULL BODY I CORE", e: EX_DB.home_full }
    ];
    if (d.days >= 4) base3.push({ n: "Dzień 4: POŚLADKI I BRZUCH B", e: [EX_DB.home_glutes[0], EX_DB.home_full[0], EX_DB.home_glutes[3], EX_DB.home_full[3]] });
    if (d.days === 5) base3.push({ n: "Dzień 5: MOBILNOŚĆ I CORE", e: [EX_DB.home_full[1], EX_DB.home_upper[3], EX_DB.home_glutes[4], EX_DB.home_full[3]] });
    return base3;
  }
}

function setG(x) {
  d.g = x;
  document.getElementById("btn-m").style.borderColor = (x === "male") ? "#84ff00" : "rgba(118,255,3,0.3)";
  document.getElementById("btn-m").style.color = (x === "male") ? "#84ff00" : "#e2e8f0";
  document.getElementById("btn-f").style.borderColor = (x === "female") ? "#84ff00" : "rgba(118,255,3,0.3)";
  document.getElementById("btn-f").style.color = (x === "female") ? "#84ff00" : "#e2e8f0";
}

function openOb() {
  document.getElementById("p1").style.display = "none";
  document.getElementById("p2").style.display = "block";
  document.getElementById("p3").style.display = "none";
  setG(d.g);
  document.getElementById("iw").value = d.w;
  document.getElementById("im").value = d.m;
  document.getElementById("ih").value = d.h;
  document.getElementById("ip").value = d.p || "";
  document.getElementById("igoal").value = d.goal;
  document.getElementById("ilvl").value = d.lvl;
  document.getElementById("idays").value = d.days;
  document.getElementById("imj").value = d.mj;
  document.getElementById("is").value = d.s;
  document.getElementById("isq").value = d.sq;
}

function showApp() {
  document.getElementById("p1").style.display = "none";
  document.getElementById("p2").style.display = "none";
  document.getElementById("p3").style.display = "block";
  drw();
}

function saveP() {
  d.w = +document.getElementById("iw").value || 35;
  d.m = +document.getElementById("im").value || 65;
  d.h = +document.getElementById("ih").value || 160;
  d.p = document.getElementById("ip").value.trim();
  d.goal = document.getElementById("igoal").value;
  d.lvl = document.getElementById("ilvl").value;
  d.days = +document.getElementById("idays").value || 3;
  d.mj = document.getElementById("imj").value;
  d.s = +document.getElementById("is").value || 7.5;
  d.sq = document.getElementById("isq").value;
  d.dy = 0;

  const base = (d.g === "male") ? 5 : -161;
  const mult = d.days >= 4 ? 1.55 : 1.45;
  const tdee = Math.round(((10 * d.m) + (6.25 * d.h) - (5 * d.w) + base) * mult);

  d.bp = Math.round(d.m * 1.9);
  d.tf = Math.round(d.m * 0.85);
  d.k = (d.goal === "strength") ? tdee + 150 : tdee;
  d.wc = Math.max(120, Math.round((d.k - (d.bp * 4 + d.tf * 9)) / 4));

  sv();
  showApp();
}

function drw() {
  const mp = { gym: "Siłownia", home: "Dom+Sprzęt", body: "Dom" };
  const lv = { beg: "Początkujący", mid: "Średni", adv: "Zaawansowany" };
  const plans = buildPlan();
  if (d.dy >= plans.length) d.dy = 0;

  document.getElementById("t-m").innerText = mp[d.mj] + " • " + d.days + " dni";
  document.getElementById("t-i").innerText = d.m + " kg • " + lv[d.lvl] + " • Sesje: " + (d.history ? d.history.length : 0);
  document.getElementById("kn").innerText = d.pn * 4 + d.fn * 9 + d.cn * 4;
  document.getElementById("km").innerText = d.k;
  document.getElementById("pn").innerText = d.pn;
  document.getElementById("pm").innerText = d.bp;
  document.getElementById("fn").innerText = d.fn;
  document.getElementById("fm").innerText = d.tf;
  document.getElementById("cn").innerText = d.cn;
  document.getElementById("cm").innerText = d.wc;
  document.getElementById("sn").innerText = d.st;

  const wd = document.getElementById("wd");
  wd.innerHTML = "";
  plans.forEach((item, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = item.n;
    wd.appendChild(opt);
  });
  wd.value = d.dy;

  const pl = plans[d.dy];
  document.getElementById("wn").innerText = pl.n;

  const exl = document.getElementById("exl");
  exl.innerHTML = "";
  const setsCount = d.lvl === "beg" ? 3 : (d.lvl === "mid" ? 4 : 5);

  pl.e.forEach(x => {
    const baseW = (d.mj === "body") ? 0 : x[3];
    const box = document.createElement("div");
    box.className = "box";

    const top = document.createElement("div");
    top.className = "row";
    top.style.marginBottom = "4px";
    const title = document.createElement("b");
    title.textContent = x[1];
    const badge = document.createElement("span");
    badge.className = "grn";
    badge.textContent = setsCount + "x" + x[2];
    top.append(title, badge);

    const tip = document.createElement("div");
    tip.className = "sub";
    tip.style.marginBottom = "8px";
    tip.textContent = x[4];

    box.append(top, tip);

    for (let s = 1; s <= setsCount; s++) {
      const key = x[0] + "_s" + s;
      const savedW = (d.lg[key] !== undefined) ? d.lg[key] : ((d.lg[x[0]] !== undefined) ? d.lg[x[0]] : baseW);
      const savedR = (d.reps && d.reps[key] !== undefined) ? d.reps[key] : "";

      const row = document.createElement("div");
      row.className = "g4";
      row.style.marginTop = "6px";

      const lbl = document.createElement("span");
      lbl.className = "sub";
      lbl.textContent = "S" + s + " (kg)";

      const inpW = document.createElement("input");
      inpW.type = "number";
      inpW.step = "0.5";
      inpW.value = savedW;
      inpW.onchange = function () { uw(key, x[0], this.value); };

      const inpR = document.createElement("input");
      inpR.type = "number";
      inpR.placeholder = x[2];
      inpR.value = savedR;
      inpR.onchange = function () { ur(key, this.value); };

      const chk = document.createElement("input");
      chk.type = "checkbox";
      chk.style.width = "22px";
      chk.style.height = "22px";
      chk.onchange = function () { if (this.checked) stT(90); };

      row.append(lbl, inpW, inpR, chk);
      box.appendChild(row);
    }
    exl.appendChild(box);
  });

  if (typeof renderDiet === "function") renderDiet();
}

function uw(key, exId, v) { d.lg[key] = +v || 0; d.lg[exId] = +v || 0; sv(); }
function ur(key, v) { if (!d.reps) d.reps = {}; d.reps[key] = v; sv(); }
function setD() { d.dy = +document.getElementById("wd").value; sv(); drw(); }

function endW() {
  const plans = buildPlan();
  const current = plans[d.dy];
  const today = new Date().toISOString().slice(0, 10);
  if (!d.history) d.history = [];
  d.history.unshift({ date: today, name: current.n, place: d.mj });
  d.dy = (d.dy + 1) % plans.length;
  sv();
  drw();
  alert("Trening zapisany w historii (" + today + ")!");
  tab("dash");
}

function chgM() { const a = ["gym", "home", "body"]; d.mj = a[(a.indexOf(d.mj) + 1) % 3]; d.dy = 0; sv(); drw(); }
function addS() { d.st += 1000; sv(); drw(); }
function rstF() { d.pn = 0; d.fn = 0; d.cn = 0; sv(); drw(); }
function addF() {
  d.pn += +document.getElementById("ap").value || 0;
  d.fn += +document.getElementById("af").value || 0;
  d.cn += +document.getElementById("ac").value || 0;
  sv(); drw(); tab("dash");
}
function qF(p, f, c) { d.pn += p; d.fn += f; d.cn += c; sv(); drw(); tab("dash"); }

function saveDietPref() {
  d.diet = {
    p: document.getElementById("dp-p").value,
    c: document.getElementById("dp-c").value,
    f: document.getElementById("dp-f").value,
    m: +document.getElementById("dp-m").value || 4,
    like: document.getElementById("dp-like").value,
    hate: document.getElementById("dp-hate").value
  };
  sv();
  renderDiet();
}

function renderDiet() {
  const list = document.getElementById("meal-list");
  if (!list) return;
  if (!d.diet) d.diet = { p: "all", c: "all", f: "all", m: 4, like: "", hate: "" };
  document.getElementById("dp-p").value = d.diet.p;
  document.getElementById("dp-c").value = d.diet.c;
  document.getElementById("dp-f").value = d.diet.f;
  document.getElementById("dp-m").value = d.diet.m;
  document.getElementById("dp-like").value = d.diet.like;
  document.getElementById("dp-hate").value = d.diet.hate;

  const perMeal = Math.round(d.k / d.diet.m);
  document.getElementById("meal-avg").textContent = "~" + perMeal + " kcal / posiłek";

  const hates = d.diet.hate.toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
  const likes = d.diet.like.toLowerCase().split(",").map(s => s.trim()).filter(Boolean);

  list.innerHTML = "";
  const filtered = MEALS.filter(m => {
    const text = (m.name + " " + m.tags.join(" ")).toLowerCase();
    return !hates.some(h => text.includes(h));
  });

  filtered.sort((a, b) => {
    const score = item => {
      let s = 0;
      if (d.diet.p !== "all" && item.pCat === d.diet.p) s += 2;
      if (d.diet.c !== "all" && item.cCat === d.diet.c) s += 2;
      const text = (item.name + " " + item.tags.join(" ")).toLowerCase();
      if (likes.some(l => text.includes(l))) s += 3;
      return s;
    };
    return score(b) - score(a);
  });

  filtered.forEach(m => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn2";
    btn.style.width = "100%";
    btn.style.textAlign = "left";
    btn.style.marginTop = "8px";
    btn.style.fontSize = "12px";
    const kcal = m.p * 4 + m.f * 9 + m.c * 4;
    btn.textContent = m.name + " (" + kcal + " kcal • B:" + m.p + " T:" + m.f + " W:" + m.c + ")";
    btn.onclick = function () { qF(m.p, m.f, m.c); };
    list.appendChild(btn);
  });
}

function chk() {
  const nw = +document.getElementById("cw").value;
  const ns = +document.getElementById("cs").value;
  const o = document.getElementById("cout");
  o.style.display = "block";
  if (ns < 6.5) {
    o.textContent = "Krótki sen (<6.5h). Priorytet to regeneracja i odpoczynek — nie ucinamy kalorii!";
  } else {
    o.textContent = "Dobra regeneracja! Utrzymujemy zbilansowane " + d.k + " kcal oraz progresję w treningu.";
  }
  d.m = nw || d.m;
  d.s = ns || d.s;
  sv(); drw();
}

let ti = null;
function stT(s) {
  clearInterval(ti);
  let r = s;
  ti = setInterval(function () {
    r--;
    const m = Math.floor(r / 60), sc = r % 60;
    document.getElementById("tm").innerText = (m < 10 ? "0" : "") + m + ":" + (sc < 10 ? "0" : "") + sc;
    if (r <= 0) { clearInterval(ti); document.getElementById("tm").innerText = "KONIEC!"; }
  }, 1000);
}
function spT() { clearInterval(ti); document.getElementById("tm").innerText = "00:00"; }

function tab(t) {
  const a = ["dash", "work", "diet", "check"], b = ["nd", "nw", "ni", "nc"];
  for (let i = 0; i < 4; i++) {
    document.getElementById("v-" + a[i]).style.display = (a[i] === t) ? "block" : "none";
    document.getElementById(b[i]).className = (a[i] === t) ? "on" : "";
  }
}

try {
  const saved = localStorage.getItem("fx_neon");
  if (saved) {
    d = Object.assign(d, JSON.parse(saved));
    showApp();
  }
} catch (e) {}
