const FOOD_TAGS = [
  "Kurczak", "Indyk", "Wołowina", "Ryba", "Jajka", "Twaróg",
  "Skyr", "Jogurt", "Mozzarella", "Ziemniaki", "Bataty", "Ryż",
  "Kasza", "Makaron", "Owsianka", "Pieczywo", "Oliwa", "Awokado",
  "Orzechy", "Banan", "Owoce"
];

const MEALS = [
  { id: "m1", name: "Jajecznica (4 jajka) + 2 bułki + pomidor i szczypiorek", p: 35, f: 22, c: 52, tags: ["jajka", "pieczywo"] },
  { id: "m2", name: "Pierś z kurczaka 200g + ziemniaki 300g + oliwa + surówka", p: 46, f: 12, c: 55, tags: ["kurczak", "ziemniaki", "oliwa"] },
  { id: "m3", name: "Twaróg półtłusty 200g + skyr + banan + orzechy włoskie", p: 45, f: 14, c: 48, tags: ["twaróg", "skyr", "banan", "orzechy"] },
  { id: "m4", name: "Łosoś pieczony 160g + ryż basmati 80g + awokado", p: 36, f: 24, c: 62, tags: ["ryba", "ryż", "awokado"] },
  { id: "m5", name: "Owsianka białkowa (płatki 70g + skyr + masło orzechowe + owoce)", p: 38, f: 15, c: 58, tags: ["owsianka", "skyr", "orzechy", "owoce"] },
  { id: "m6", name: "Indyk mielony 200g + kasza gryczana 80g + oliwa + ogórek", p: 44, f: 14, c: 56, tags: ["indyk", "kasza", "oliwa"] },
  { id: "m7", name: "Kanapki z szynką z kurczaka i jajkiem + skyr pitny", p: 40, f: 13, c: 54, tags: ["kurczak", "jajka", "pieczywo", "skyr"] },
  { id: "m8", name: "Wołowina chuda 180g + bataty pieczone 300g + oliwa", p: 42, f: 16, c: 60, tags: ["wołowina", "bataty", "oliwa"] },
  { id: "m9", name: "Makaron pełnoziarnisty 90g + kurczak 180g + mozzarella light", p: 52, f: 14, c: 64, tags: ["makaron", "kurczak", "mozzarella"] },
  { id: "m10", name: "Szejk regeneracyjny (WPC 30g + płatki owsiane 80g + mleko + banan)", p: 42, f: 11, c: 76, tags: ["owsianka", "banan"] },
  { id: "m11", name: "Omlet na słodko (3 jajka + płatki owsiane 50g + jogurt + owoce)", p: 32, f: 18, c: 46, tags: ["jajka", "owsianka", "jogurt", "owoce"] },
  { id: "m12", name: "Dorsz / Miruna pieczona 220g + ziemniaki 300g + oliwa", p: 44, f: 11, c: 52, tags: ["ryba", "ziemniaki", "oliwa"] },
  { id: "m13", name: "Tosty z indykiem, mozzarellą i awokado (3 kromki żytnie)", p: 38, f: 19, c: 48, tags: ["pieczywo", "indyk", "mozzarella", "awokado"] },
  { id: "m14", name: "Ryż jaśminowy 80g + indyk 200g + orzechy nerkowca 20g", p: 47, f: 13, c: 68, tags: ["ryż", "indyk", "orzechy"] }
];

const FOOD_CALC = [
  { n: "Płatki owsiane górskie (100g)", p: 13, f: 7, c: 62 },
  { n: "Odżywka białkowa WPC (100g)", p: 80, f: 5, c: 7 },
  { n: "Mleko 1,2% tłuszczu (100ml)", p: 3.3, f: 1.2, c: 4.8 },
  { n: "Mleko 2% tłuszczu (100ml)", p: 3.3, f: 2, c: 4.8 },
  { n: "Mleko 3,2% tłuszczu (100ml)", p: 3.2, f: 3.2, c: 4.7 },
  { n: "Pierś z kurczaka surowa (100g)", p: 21.5, f: 1.3, c: 0 },
  { n: "Pierś z indyka surowa (100g)", p: 21, f: 1.5, c: 0 },
  { n: "Udko z kurczaka bez skóry (100g)", p: 19, f: 6, c: 0 },
  { n: "Wołowina chuda / polędwica (100g)", p: 21, f: 5, c: 0 },
  { n: "Schab wieprzowy surowy (100g)", p: 21, f: 6, c: 0 },
  { n: "Łosoś świeży (100g)", p: 20, f: 13, c: 0 },
  { n: "Dorsz / Mintaj filet (100g)", p: 18, f: 0.7, c: 0 },
  { n: "Tuńczyk w sosie własnym (100g)", p: 25, f: 1, c: 0 },
  { n: "Jajko kurze całe (100g ≈ 2 szt.)", p: 12.5, f: 9.7, c: 0.7 },
  { n: "Twaróg chudy (100g)", p: 19.8, f: 0.5, c: 3.5 },
  { n: "Twaróg półtłusty (100g)", p: 18.7, f: 4.7, c: 3.7 },
  { n: "Skyr naturalny (100g)", p: 12, f: 0.2, c: 4.1 },
  { n: "Jogurt grecki naturalny (100g)", p: 6, f: 9, c: 4 },
  { n: "Ser mozzarella light (100g)", p: 19, f: 9, c: 2 },
  { n: "Ser żółty Gouda (100g)", p: 25, f: 27, c: 0.1 },
  { n: "Ryż biały / basmati suchy (100g)", p: 7, f: 0.7, c: 78 },
  { n: "Kasza gryczana / jaglana sucha (100g)", p: 12.6, f: 3.1, c: 69 },
  { n: "Makaron pełnoziarnisty suchy (100g)", p: 13, f: 2.5, c: 65 },
  { n: "Ziemniaki obrane (100g)", p: 2, f: 0.1, c: 17 },
  { n: "Bataty obrane (100g)", p: 1.6, f: 0.1, c: 20 },
  { n: "Chleb żytni / pełnoziarnisty (100g)", p: 7, f: 1.5, c: 48 },
  { n: "Bułka grahamka / kajzerka (100g)", p: 8.5, f: 2, c: 54 },
  { n: "Banan bez skórki (100g)", p: 1.1, f: 0.3, c: 22.8 },
  { n: "Jabłko / Owoce leśne (100g)", p: 0.5, f: 0.3, c: 12 },
  { n: "Awokado (100g)", p: 2, f: 15, c: 8.5 },
  { n: "Oliwa z oliwek / olej / masło (100g)", p: 0, f: 95, c: 0 },
  { n: "Masło orzechowe / orzechy (100g)", p: 25, f: 50, c: 14 }
];

const EX_DB = {
  gym_upper_a: [
    ["g1", "Modlitewnik EZ (Priorytet biceps)", "8-10", "Łokcie oparte stabilnie o poduszkę, pełny zakres ruchu."],
    ["g2", "Podciąganie / Ściąganie drążka", "6-10", "Klatka wypchnięta w górę, ciągnij łokcie w dół bez bujania."],
    ["g3", "Wyciskanie hantli skos dodatni", "8-10", "Ściągnij łopatki do ławki, kontroluj opuszczanie hantli."],
    ["g4", "Wiosłowanie sztangą / hantlem", "8-10", "Plecy proste, przyciągaj ciężar w stronę biodra."],
    ["g8", "Wznosy hantli bokiem stojąc", "12-15", "Prowadź ruch łokciem do linii barków, lekko pochyl tułów."],
    ["g9", "Face Pull (lina do twarzy)", "12-15", "Ciągnij linę do czoła z rotacją zewnętrzną dłoni."],
    ["g10", "Prostowanie ramion wyciąg (triceps)", "10-15", "Łokcie przyklejone do tułowia, pełny wyprost w dół."]
  ],
  gym_upper_b: [
    ["g10", "Prostowanie nad głową z liną (Priorytet triceps)", "10-12", "Łokcie skierowane w górę, pełne rozciągnięcie tricepsa."],
    ["g6", "Wyciskanie sztangi ławka płaska", "6-8", "Stopy mocno wbite w podłogę, łopatki ściągnięte do ławki."],
    ["g7", "Wiosłowanie siedząc wyciąg dolny", "8-12", "Przyciągaj uchwyt do dolnej części brzucha, spinaj łopatki."],
    ["g4", "OHP (Wyciskanie żołnierskie)", "6-10", "Napnij mocno brzuch i pośladki, nie wyginaj lędźwi."],
    ["g5", "Dipy + Wznosy bokiem + Młotki (superseria)", "10-15", "Kontrolowane tempo, pełne dopięcie ramion i barków."]
  ],
  gym_lower_a: [
    ["g11", "Przysiad ze sztangą / Suwnica", "6-10", "Stopy na szerokość barków, kolana kieruj na zewnątrz."],
    ["g12", "RDL ze sztangą (dwugłowe uda)", "8-10", "Lekko ugięte kolana, wypychaj biodra mocno w tył."],
    ["g16", "Przysiad bułgarski z hantlami", "8-12", "Stabilny tułów, zejście w pełnym zakresie ruchu."],
    ["g15", "Hip Thrust (pośladki i siła)", "8-12", "Mocne spięcie pośladków w górze przez 1 sekundę."],
    ["g14", "Łydki + Allachy brzuch", "12-15", "Pełne wspięcie na palce + mocne spięcie mięśni brzucha."]
  ],
  gym_glutes: [
    ["g15", "Hip Thrust (wypychanie bioder)", "8-12", "Podbródek do klatki, mocne spięcie pośladków w górze przez 1s."],
    ["g16", "Przysiad bułgarski z hantlami", "10-12", "Lekko pochyl tułów do przodu, aby mocniej zaangażować pośladek."],
    ["g17", "RDL z hantlami / sztangą", "10-12", "Prowadź ciężar blisko nóg, rozciągnij tył uda i pośladek."],
    ["g18", "Odwodzenie nóg na maszynie / z gumą", "15-20", "Płynny ruch bez szarpania, pauza w maksymalnym odwiedzeniu."],
    ["g19", "Martwy robak (Dead Bug — brzuch)", "12", "Wciśnij odcinek lędźwiowy w matę przez cały czas trwania serii."]
  ],
  home_glutes: [
    ["h1", "Mostek biodrowy jednonóż / z hantlem", "12-15", "Odepchnij się z pięt, zatrzymaj mocne spięcie na górze na 2s."],
    ["h2", "Przysiad bułgarski przy kanapie", "10-12", "Lekko pochyl tułów do przodu, kolano stabilnie w linii stopy."],
    ["h3", "RDL z hantlami / gumą oporową", "10-12", "Plecy proste, wypychaj biodra w tył aż poczujesz rozciąganie."],
    ["h4", "Odwodzenie nogi w tył w klęku (Kickbacks)", "15-20", "Nie wyginaj lędźwi, ruch wychodzi wyłącznie z pośladka."],
    ["h5", "Martwy robak (Dead Bug — brzuch)", "12", "Lędźwia przyklejone do podłogi, powolny ruch kończyn."]
  ],
  home_upper: [
    ["h6", "Pompki (klasyczne lub o kanapę)", "8-15", "Ciało w jednej linii, łokcie pod kątem 45 stopni do tułowia."],
    ["h7", "Wiosłowanie hantlem / pod stołem", "10-12", "Ściągaj łopatki mocno do siebie, otwieraj klatkę."],
    ["h8", "Wyciskanie hantli nad głowę", "10-12", "Napnij brzuch, nie wyginaj dolnego odcinka pleców."],
    ["h9", "Dipy na krześle / Wznosy bokiem", "12-15", "Barki opuszczone, pełna kontrola w dół i w górę."]
  ],
  home_full: [
    ["h10", "Przysiad szeroki (Sumo) z pauzą 2s", "12-15", "Szeroki rozstaw stóp, kolana na zewnątrz, klatka wysoko."],
    ["h11", "Jaskółka (RDL jednonóż)", "10", "Utrzymaj równowagę, biodra równolegle do podłogi."],
    ["h12", "Pompki wąskie / diamentowe", "8-12", "Łokcie blisko ciała, mocna praca ramion i klatki."],
    ["h13", "Plank z dotykaniem barków", "30-40s", "Nie kołysz biodrami na boki, mocno napnij brzuch."]
  ]
};

let d = {
  done: false, clientId: "", trialStart: "", pro: false,
  g: "male", w: "", m: "", h: "", p: "", goal: "strength",
  lvl: "beg", days: 3, mj: "gym", s: 7.5, sq: "ok",
  k: 2200, bp: 150, tf: 65, wc: 250,
  pn: 0, fn: 0, cn: 0, st: 0, dy: 0,
  lg: {}, reps: {}, checks: {}, lastSession: {}, history: new Array(),
  diet: { m: 4, likedTags: new Array(), hate: "" }, customMeals: new Array(), eatenLog: {},
  regLogs: new Array(), achs: new Array(), remTime: "17:00"
};

function ensureClient() {
  if (!d.clientId) {
    const rnd = Math.floor(100000 + Math.random() * 900000);
    d.clientId = "FORMIX-" + rnd;
  }
  if (!d.trialStart) d.trialStart = todayStr();
}

function sv() {
  ensureClient();
  try { localStorage.setItem("fx_neon", JSON.stringify(d)); } catch (e) {}
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}



function buildPlan() {
  const isGym = d.mj === "gym";
    const isGlutes = d.goal === "glutes" || (d.g === "female" && d.goal !== "strength");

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
  setG(d.g || "male");
  document.getElementById("iw").value = d.w || "";
  document.getElementById("im").value = d.m || "";
  document.getElementById("ih").value = d.h || "";
  document.getElementById("ip").value = d.p || "";
  document.getElementById("igoal").value = d.goal || "strength";
  document.getElementById("ilvl").value = d.lvl || "beg";
  document.getElementById("idays").value = d.days || 3;
  document.getElementById("imj").value = d.mj || "gym";
  document.getElementById("is").value = d.s || 7.5;
  document.getElementById("isq").value = d.sq || "ok";
}

function showApp() {
  document.getElementById("p1").style.display = "none";
  document.getElementById("p2").style.display = "none";
  document.getElementById("p3").style.display = "block";
  drw();
}

function saveP() {
  const wVal = +document.getElementById("iw").value;
  const mVal = +document.getElementById("im").value;
  const hVal = +document.getElementById("ih").value;
  if (!wVal || !mVal || !hVal) { alert("Wpisz swój wiek, wagę i wzrost!"); return; }

  d.w = wVal;
  d.m = mVal;
  d.h = hVal;
  d.p = document.getElementById("ip").value.trim();
  d.goal = document.getElementById("igoal").value;
  d.lvl = document.getElementById("ilvl").value;
  d.days = +document.getElementById("idays").value || 3;
  d.mj = document.getElementById("imj").value;
  d.s = +document.getElementById("is").value || 7.5;
  d.sq = document.getElementById("isq").value;
  d.dy = 0;
  d.done = true;
  d.checks = {};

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
  document.getElementById("cw").value = d.m;
  document.getElementById("cs").value = d.s;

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

  const warmBox = document.createElement("div");
  warmBox.className = "box";
  warmBox.style.borderColor = "#eab308";
  const wTitle = document.createElement("div");
  wTitle.className = "row";
  const wb = document.createElement("b");
  wb.style.color = "#facc15";
  wb.textContent = "ROZGRZEWKA OBOWIĄZKOWA (6 min)";
  const wChk = document.createElement("input");
  wChk.type = "checkbox";
  wChk.style.width = "22px";
  wChk.style.height = "22px";
  wChk.checked = !!(d.checks && d.checks["warm_" + d.dy]);
  wChk.onchange = function () {
    if (!d.checks) d.checks = {};
    d.checks["warm_" + d.dy] = this.checked;
    sv();
  };
  wTitle.append(wb, wChk);

  const isLower = pl.n.toLowerCase().includes("dół") || pl.n.toLowerCase().includes("pośladki") || pl.n.toLowerCase().includes("nogi");
  const wText = document.createElement("div");
  wText.className = "sub";
  wText.style.marginTop = "6px";
  wText.textContent = isLower
    ? "1) Krążenia bioder i kolan 2 min • 2) Mostki biodrowe 2x15 • 3) Przysiad bez ciężaru 2x10 • 4) 1 seria wstępna (50% ciężaru)."
    : "1) Krążenia ramion i łopatek 2 min • 2) Odwodzenie ramion 2x15 • 3) Pompki o podwyższenie 2x10 • 4) 1 seria wstępna (50% ciężaru).";
  warmBox.append(wTitle, wText);
  exl.appendChild(warmBox);

  pl.e.forEach(x => {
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
    tip.style.marginBottom = "6px";
    tip.textContent = x[3];

    const lastInfo = document.createElement("div");
    lastInfo.style.fontSize = "11px";
    lastInfo.style.marginBottom = "8px";
    const prev = d.lastSession && d.lastSession[x[0]];
    if (prev) {
      const canProgress = d.s >= 6.5 && d.mj !== "body";
      lastInfo.style.color = canProgress ? "#84ff00" : "#facc15";
      lastInfo.textContent = "Ostatnio: " + prev + (canProgress ? " • KONTROLA: Dołóż +2.5 kg lub +1 powt.!" : " • KONTROLA: Krótki sen — utrzymaj ciężar!");
    } else {
      lastInfo.className = "sub";
      lastInfo.textContent = "Pierwsza sesja — wpisz swój ciężar roboczy i powtórzenia poniżej.";
    }

    box.append(top, tip, lastInfo);

    for (let s = 1; s <= setsCount; s++) {
      const key = x[0] + "_s" + s;
      const savedW = (d.lg[key] !== undefined) ? d.lg[key] : "";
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
      inpW.placeholder = "kg";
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
      chk.checked = !!(d.checks && d.checks[key]);
      chk.onchange = function () {
        if (!d.checks) d.checks = {};
        d.checks[key] = this.checked;
        sv();
        if (this.checked) stT(90);
      };

      row.append(lbl, inpW, inpR, chk);
      box.appendChild(row);
    }
        exl.appendChild(box);
  });

    if (typeof initGramCalc === "function") initGramCalc();
  if (typeof renderTech === "function") renderTech();
  if (typeof renderAnalyzer === "function") renderAnalyzer();
}

function uw(key, exId, v) { d.lg[key] = v === "" ? "" : (+v || 0); d.lg[exId] = d.lg[key]; sv(); }
function ur(key, v) { if (!d.reps) d.reps = {}; d.reps[key] = v; sv(); }
function setD() { d.dy = +document.getElementById("wd").value; sv(); drw(); }

function endW() {
  if (!d.checks || !d.checks["warm_" + d.dy]) {
    if (!confirm("Nie odhaczyłeś rozgrzewki! Na pewno zapisać trening bez rozgrzewki?")) return;
  }
  const plans = buildPlan();
  const current = plans[d.dy];
  const today = todayStr();
  if (!d.history) d.history = new Array();
  if (!d.lastSession) d.lastSession = {};

  const summary = new Array();
  current.e.forEach(x => {
    const w = d.lg[x[0] + "_s1"] !== undefined ? d.lg[x[0] + "_s1"] : (d.lg[x[0]] || "");
    const r = (d.reps && d.reps[x[0] + "_s1"]) ? d.reps[x[0] + "_s1"] : "";
    if (w !== "") {
      d.lastSession[x[0]] = w + " kg" + (r ? " × " + r + " powt." : "");
      summary.push(x[1] + ": " + w + "kg");
    }
  });

  d.history.unshift({ date: today, name: current.n, place: d.mj, details: summary.join(" | ") || "Ukończono" });
  d.checks = {};
  d.dy = (d.dy + 1) % plans.length;
  sv();
  drw();
  alert("Trening zapisany (" + today + ")! Ciężary zapamiętane na kolejny tydzień.");
  tab("dash");
}

function chgM() { const a = ["gym", "home", "body"]; d.mj = a[(a.indexOf(d.mj) + 1) % 3]; d.dy = 0; sv(); drw(); }
function addS() { d.st += 1000; sv(); drw(); }
function rstF() { d.pn = 0; d.fn = 0; d.cn = 0; sv(); drw(); }
function initGramCalc() {
  const dietView = document.getElementById("v-diet");
  if (!dietView || document.getElementById("gram-calc-box")) return;

  const box = document.createElement("div");
  box.id = "gram-calc-box";
  box.className = "box";

  const title = document.createElement("b");
  title.className = "grn";
  title.style.fontSize = "13px";
  title.textContent = "⚖️ KALKULATOR SKŁADNIKÓW (Wpisz gramy)";

  const sel = document.createElement("select");
  sel.id = "gc-item";
  sel.style.marginTop = "8px";
  FOOD_CALC.forEach((item, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = item.n;
    sel.appendChild(opt);
  });

  const row = document.createElement("div");
  row.className = "g2";
  row.style.marginTop = "8px";

  const inpG = document.createElement("input");
  inpG.id = "gc-grams";
  inpG.type = "number";
  inpG.placeholder = "Ilość (g / ml)";
  inpG.style.margin = "0";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn";
  btn.style.padding = "11px";
  btn.style.fontSize = "12px";
  btn.textContent = "+ Dolicz składnik";

  const prev = document.createElement("div");
  prev.id = "gc-prev";
  prev.className = "sub";
  prev.style.marginTop = "6px";
  prev.textContent = "Wpisz wagę w gramach/ml, aby zobaczyć makro.";

  function calcVals() {
    const item = FOOD_CALC[+sel.value || 0];
    const g = +inpG.value || 0;
    const p = Math.round((item.p * g) / 100);
    const f = Math.round((item.f * g) / 100);
    const c = Math.round((item.c * g) / 100);
    const kcal = p * 4 + f * 9 + c * 4;
    return { p, f, c, kcal, g };
  }

  function updatePrev() {
    const v = calcVals();
    prev.textContent = v.g > 0
      ? "Wynik: " + v.kcal + " kcal • B: " + v.p + "g | T: " + v.f + "g | W: " + v.c + "g"
      : "Wpisz wagę w gramach/ml, aby zobaczyć makro.";
  }

  sel.onchange = updatePrev;
  inpG.oninput = updatePrev;
  btn.onclick = function () {
    const v = calcVals();
    if (v.g <= 0) { alert("Wpisz ilość w gramach lub ml!"); return; }
    d.pn += v.p;
    d.fn += v.f;
    d.cn += v.c;
    inpG.value = "";
    updatePrev();
    sv();
    drw();
  };

  row.append(inpG, btn);
  box.append(title, sel, row, prev);
  dietView.insertBefore(box, dietView.lastElementChild);
}

function addF() {
  d.pn += +document.getElementById("ap").value || 0;
  d.fn += +document.getElementById("af").value || 0;
  d.cn += +document.getElementById("ac").value || 0;
  sv(); drw(); tab("dash");
}
function qF(p, f, c) { d.pn += p; d.fn += f; d.cn += c; sv(); drw(); tab("dash"); }


function toggleFoodTag(tag) {
  if (!d.diet) d.diet = { m: 4, likedTags: new Array(), hate: "" };
  if (!d.diet.likedTags) d.diet.likedTags = new Array();
  const low = tag.toLowerCase();
  const idx = d.diet.likedTags.indexOf(low);
  if (idx >= 0) d.diet.likedTags.splice(idx, 1);
  else d.diet.likedTags.push(low);
  sv(); renderDiet();
}

function saveDietPref() {
  if (!d.diet) d.diet = { m: 4, likedTags: new Array(), hate: "" };
  d.diet.m = +document.getElementById("dp-m").value || 4;
  d.diet.hate = document.getElementById("dp-hate").value;
  sv(); renderDiet();
}

function toggleMealEaten(meal) {
  const td = todayStr();
  if (!d.eatenLog) d.eatenLog = {};
  if (!d.eatenLog[td]) d.eatenLog[td] = new Array();
  const idx = d.eatenLog[td].indexOf(meal.id);
  if (idx >= 0) {
    d.eatenLog[td].splice(idx, 1);
    d.pn = Math.max(0, d.pn - meal.p);
    d.fn = Math.max(0, d.fn - meal.f);
    d.cn = Math.max(0, d.cn - meal.c);
  } else {
    d.eatenLog[td].push(meal.id);
    d.pn += meal.p;
    d.fn += meal.f;
    d.cn += meal.c;
  }
  sv(); drw();
}

function renderDiet() {
  const table = document.getElementById("meal-table");
  if (!table) return;
  if (!d.diet) d.diet = { m: 4, likedTags: new Array(), hate: "" };
  if (!d.diet.likedTags) d.diet.likedTags = new Array();

  document.getElementById("dp-m").value = d.diet.m;
  document.getElementById("dp-hate").value = d.diet.hate || "";

  const chips = document.getElementById("like-chips");
  chips.innerHTML = "";
  FOOD_TAGS.forEach(tag => {
    const active = d.diet.likedTags.includes(tag.toLowerCase());
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn2";
    b.style.padding = "7px 4px";
    b.style.fontSize = "11px";
    b.style.borderColor = active ? "#84ff00" : "rgba(118,255,3,0.25)";
    b.style.color = active ? "#84ff00" : "#cbd5e1";
    b.textContent = (active ? "✓ " : "+ ") + tag;
    b.onclick = function () { toggleFoodTag(tag); };
    chips.appendChild(b);
  });

  const kNow = d.pn * 4 + d.fn * 9 + d.cn * 4;
  const bars = document.getElementById("macro-bars");
  bars.innerHTML = "";
  [
    { lbl: "Kalorie", now: kNow, max: d.k, unit: "kcal" },
    { lbl: "Białko (budulec)", now: d.pn, max: d.bp, unit: "g" },
    { lbl: "Tłuszcze (hormony)", now: d.fn, max: d.tf, unit: "g" },
    { lbl: "Węglowodany (energia)", now: d.cn, max: d.wc, unit: "g" }
  ].forEach(m => {
    const pct = Math.min(100, Math.round((m.now / Math.max(1, m.max)) * 100));
    const wrap = document.createElement("div");
    wrap.style.marginBottom = "8px";
    const top = document.createElement("div");
    top.className = "row";
    top.style.fontSize = "12px";
    const left = document.createElement("span");
    left.textContent = m.lbl;
    const right = document.createElement("b");
    right.className = pct >= 85 ? "grn" : "";
    right.textContent = m.now + " / " + m.max + " " + m.unit + " (" + pct + "%)";
    top.append(left, right);

    const track = document.createElement("div");
    track.style.height = "7px";
    track.style.background = "rgba(255,255,255,0.1)";
    track.style.borderRadius = "6px";
    track.style.marginTop = "4px";
    track.style.overflow = "hidden";
    const fill = document.createElement("div");
    fill.style.height = "100%";
    fill.style.width = pct + "%";
    fill.style.background = pct >= 85 ? "#84ff00" : "#eab308";
    track.appendChild(fill);
    wrap.append(top, track);
    bars.appendChild(wrap);
  });

  const pMissing = Math.max(0, d.bp - d.pn);
  const st = document.getElementById("diet-status");
  st.textContent = pMissing > 0 ? "Brakuje " + pMissing + "g białka!" : "Cel białka domknięty ✓";
  st.style.color = pMissing > 0 ? "#facc15" : "#84ff00";

  const hates = (d.diet.hate || "").toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
  const filtered = MEALS.filter(m => !hates.some(h => (m.name + " " + m.tags.join(" ")).toLowerCase().includes(h)));
  filtered.sort((a, b) => b.tags.filter(t => d.diet.likedTags.includes(t)).length - a.tags.filter(t => d.diet.likedTags.includes(t)).length);

  const td = todayStr();
  const eaten = (d.eatenLog && d.eatenLog[td]) ? d.eatenLog[td] : new Array();
  document.getElementById("meal-avg").textContent = "Zjedzone: " + eaten.length + "/" + d.diet.m;

  table.innerHTML = "";
  filtered.slice(0, d.diet.m + 1).forEach(m => {
    const isEaten = eaten.includes(m.id);
    const kcal = m.p * 4 + m.f * 9 + m.c * 4;
    const card = document.createElement("div");
    card.style.border = isEaten ? "1px solid #84ff00" : "1px solid rgba(118,255,3,0.2)";
    card.style.background = isEaten ? "rgba(132,255,0,0.08)" : "rgba(8,11,16,0.7)";
    card.style.borderRadius = "12px";
    card.style.padding = "10px";
    card.style.marginTop = "8px";

    const row = document.createElement("div");
    row.className = "row";
    row.style.gap = "8px";
    const info = document.createElement("div");
    info.style.flex = "1";
    const nm = document.createElement("div");
    nm.style.fontSize = "12px";
    nm.style.fontWeight = "700";
    nm.style.textDecoration = isEaten ? "line-through" : "none";
    nm.textContent = m.name;
    const macros = document.createElement("div");
    macros.className = "sub";
    macros.style.marginTop = "3px";
    macros.textContent = kcal + " kcal • B: " + m.p + "g | T: " + m.f + "g | W: " + m.c + "g";
    info.append(nm, macros);

    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.checked = isEaten;
    chk.style.width = "24px";
    chk.style.height = "24px";
    chk.onchange = function () { toggleMealEaten(m); };
    row.append(info, chk);
    card.appendChild(row);
    table.appendChild(card);
  });
}

const TECH_DB = {
  g1: { start: "Usiądź stabilnie, pachy oparte o krawędź modlitewnika.", move: "Zginaj przedramiona z kontrolą, wdech w dół, wydech w górę.", err: "Odrywanie łokci od poduszki i szarpanie tułowiem.", mus: "Biceps, mięsień ramienny." },
  g2: { start: "Chwyt nieco szerzej niż barki, klatka wypchnięta w górę.", move: "Ciągnij drążek do górnej części klatki prowadząc łokcie w dół.", err: "Zaokrąglanie barków i odchylanie się mocno do tyłu.", mus: "Najszerszy grzbietu, obły większy, biceps." },
  g3: { start: "Jedno kolano i dłoń oparte o ławkę, plecy równolegle do podłogi.", move: "Przyciągaj hantel w stronę biodra, zatrzymaj na 1s u góry.", err: "Skręcanie tułowia i ciągnięcie ciężaru w stronę szyi.", mus: "Najszerszy grzbietu, czworoboczny, tył barku." },
  g4: { start: "Oparcie pod kątem 80 stopni, brzuch napięty, lędźwia przyklejone.", move: "Wyciśnij hantle nad głowę po lekkim łuku bez zderzania ich.", err: "Mocne wyginanie dolnego odcinka pleców w łuk.", mus: "Przedni i środkowy akton barków, triceps." },
  g5: { start: "Stopy na szerokość bioder, łokcie zablokowane przy bokach tułowia.", move: "Ugnij ramiona do pełnego napięcia, opuszczaj przez 2 sekundy.", err: "Bujanie biodrami do przodu przy podnoszeniu sztangi.", mus: "Biceps, przedramiona." },
  g6: { start: "Ściągnij łopatki do ławki, stopy mocno wbite w podłogę.", move: "Opuść gryf do linii sutków (wdech) i wyciśnij pionowo (wydech).", err: "Odrywanie pośladków od ławki i rozszerzanie łokci na 90 stopni.", mus: "Klatka piersiowa, przedni bark, triceps." },
  g7: { start: "Wyprostowane plecy, lekko ugięte kolana na podnóżku.", move: "Przyciągnij uchwyt do dolnej części brzucha spinając łopatki.", err: "Garbienie się przy prostowaniu rąk.", mus: "Środkowa część pleców, najszerszy grzbietu." },
  g8: { start: "Lekkie pochylenie tułowia w przód, hantle po bokach ud.", move: "Unieś ramiona na boki do wysokości barków prowadząc ruch łokciem.", err: "Unoszenie kapturów do uszu i machanie ciężarem.", mus: "Środkowy akton mięśnia naramiennego." },
  g9: { start: "Chwyt za końce liny kciukami skierowanymi do siebie.", move: "Ciągnij linę w stronę czoła z rotacją dłoni na zewnątrz.", err: "Ciągnięcie liny do klatki zamiast na wysokość twarzy.", mus: "Tył barku, stożek rotatorów, czworoboczny." },
  g10: { start: "Łokcie przyklejone do tułowia, barki opuszczone w dół.", move: "Wyprostuj całkowicie przedramiona w dół i mocno zepnij triceps.", err: "Rozchodzenie się łokci na boki podczas wyprostu.", mus: "Triceps." },
  g11: { start: "Stopy na szerokość barków na platformie, lędźwia dociśnięte.", move: "Opuść ciężar do kąta 90 stopni w kolanach i wypchnij z pięt.", err: "Odrywanie dolnych pleców od oparcia i schodzenie kolan do środka.", mus: "Czworogłowe uda, pośladki." },
  g12: { start: "Stopy na szerokość bioder, kolana lekko ugięte i zablokowane.", move: "Wypychaj biodra maksymalnie w tył prowadząc ciężar blisko nóg.", err: "Zaokrąglanie pleców w dolnej fazie ruchu.", mus: "Dwugłowe uda, pośladki, prostowniki grzbietu." },
  g13: { start: "Wałek ustawiony tuż nad piętami, biodra dociśnięte do maszyny.", move: "Ugnij nogi dynamicznie, opuszczaj z pełną kontrolą przez 2s.", err: "Podnoszenie bioder przy uginaniu nóg.", mus: "Mięśnie dwugłowe uda." },
  g14: { start: "Łokcie pod barkami, ciało w jednej linii, podwinięta miednica.", move: "Utrzymaj maksymalne napięcie brzucha i pośladków, oddychaj spokojnie.", err: "Zapadanie się odcinka lędźwiowego w dół.", mus: "Mięsień poprzeczny i prosty brzucha (Core)." },
  g15: { start: "Łopatki oparte o krawędź ławki, golenie pionowo w górnej fazie.", move: "Wypchnij biodra w górę z podbródkiem przy klatce, pauza 1s na górze.", err: "Przeprost w lędźwiach i patrzenie w sufit zamiast przed siebie.", mus: "Pośladek wielki i średni, tył uda." },
  g16: { start: "Jedna stopa z przodu, druga oparta na podwyższeniu z tyłu.", move: "Zejdź biodrem w dół z lekko pochylonym tułowiem, wypchnij się z pięty.", err: "Uciekanie przedniego kolana mocno do środka.", mus: "Pośladki, czworogłowe uda." },
  g17: { start: "Hantle przy udach, łopatki ściągnięte, neutralny kręgosłup.", move: "Cofaj biodra aż poczujesz wyraźne rozciągnięcie pod pośladkami.", err: "Robienie przysiadu zamiast ruchu zawiasowego w biodrze.", mus: "Tył uda, pośladki." },
  g18: { start: "Plecy oparte, stopy stabilnie na podnóżkach maszyny.", move: "Rozszerz kolana na zewnątrz, zatrzymaj na 1s, wróć powoli.", err: "Odbijanie ciężaru bez kontroli fazy powrotnej.", mus: "Pośladek średni i mały." },
  g19: { start: "Leżenie na plecach, ręce pionowo w górze, kolana ugięte pod kątem 90°.", move: "Wyprostuj powoli przeciwną rękę i nogę nie odrywając lędźwi od maty.", err: "Powstawanie luki pod dolnymi plecami przy opuszczaniu nogi.", mus: "Mięśnie głębokie brzucha." },
  h1: { start: "Leżenie na plecach, pięta nogi roboczej blisko pośladka.", move: "Wypchnij biodra w górę z pięty, przytrzymaj spięcie pośladka przez 2s.", err: "Wypychanie ciężaru z palców stopy zamiast z pięty.", mus: "Pośladki, tył uda." },
  h2: { start: "Stopa zakroczna oparta o kanapę, tułów lekko pochylony w przód.", move: "Zejdź kolanem tylnej nogi w stronę podłogi, wróć z przedniej pięty.", err: "Zbyt wąski rozstaw stóp powodujący utratę równowagi.", mus: "Pośladki, uda." },
  h3: { start: "Stopy na szerokość bioder, plecy proste, brzuch napięty.", move: "Cofaj biodra maksymalnie do tyłu z lekko ugiętymi kolanami.", err: "Garbienie górnej części pleców.", mus: "Dwugłowe uda, pośladki." },
  h4: { start: "Klęk podparty, dłonie pod barkami, kolana pod biodrami.", move: "Unieś ugiętą nogę w tył i w górę bez poruszania odcinkiem lędźwiowym.", err: "Wyginanie pleców w łuk przy wymachu nogi.", mus: "Pośladek wielki." },
  h5: { start: "Leżenie na plecach, lędźwia wciśnięte w podłogę.", move: "Opuszczaj naprzemiennie przeciwległą rękę i nogę z wydechem.", err: "Zbyt szybkie machanie kończynami bez kontroli brzucha.", mus: "Mięśnie głębokie brzucha." },
  h6: { start: "Dłonie nieco szerzej niż barki, ciało sztywne jak deska.", move: "Opuść klatkę w stronę podłogi/kanapy z łokciami pod kątem 45°.", err: "Rozstawianie łokci szeroko na boki i opadanie bioder.", mus: "Klatka piersiowa, barki, triceps." },
  h7: { start: "Oparcie dłonią o krzesło/kanapę lub podciąganie pod stabilnym stołem.", move: "Przyciągnij ciężar/klatkę spinając mocno łopatki.", err: "Ciągnięcie samymi rękami bez pracy pleców.", mus: "Mięśnie grzbietu, biceps." },
  h8: { start: "Pozycja stojąca lub siedząca, napięty brzuch i pośladki.", move: "Wyciśnij hantle nad głowę w jednej linii z uszami.", err: "Odchylanie się do tyłu przy wyciskaniu.", mus: "Barki, triceps." },
  h9: { start: "Dłonie na krawędzi stabilnego krzesła za plecami, barki opuszczone.", move: "Ugnij łokcie do kąta 90 stopni prowadząc plecy blisko krzesła.", err: "Wysuwanie barków mocno do przodu.", mus: "Triceps." },
  h10: { start: "Stopy szeroko na zewnątrz, palce skierowane pod kątem 45°.", move: "Usiądź głęboko między biodra, zatrzymaj na 2s na dole i wstań.", err: "Zapadanie się kolan do wewnątrz.", mus: "Przywodziciele, pośladki, czworogłowe." },
  h11: { start: "Stanie na jednej nodze, lekko ugięte kolano nogi podporowej.", move: "Pochyl tułów w przód unosząc drugą nogę w tył w jednej linii.", err: "Otwieranie biodra w bok podczas pochylania.", mus: "Pośladki, dwugłowe uda, stabilizacja." },
  h12: { start: "Dłonie blisko siebie pod klatką piersiową, ciało w jednej linii.", move: "Opuść klatkę do dłoni prowadząc łokcie blisko żeber.", err: "Wypychanie bioder w górę.", mus: "Triceps, wewnętrzna część klatki." },
  h13: { start: "Podpór przodem na dłoniach, stopy nieco szerzej dla stabilizacji.", move: "Dotknij naprzemiennie dłonią przeciwnego barku bez ruchu bioder.", err: "Kołysanie miednicą na boki przy oderwaniu ręki.", mus: "Core, mięśnie skośne brzucha, barki." }
};

function renderTech() {
  const list = document.getElementById("tech-list");
  if (!list) return;
  list.innerHTML = "";
  const plans = buildPlan();
  plans.forEach(day => {
    const head = document.createElement("div");
    head.className = "grn";
    head.style.fontWeight = "800";
    head.style.fontSize = "13px";
    head.style.margin = "12px 0 6px";
    head.textContent = day.n;
    list.appendChild(head);

    day.e.forEach(x => {
      const info = TECH_DB[x[0]] || { start: x[3], move: "Kontroluj tempo.", err: "Szarpanie.", mus: "Partie główne." };
      const box = document.createElement("div");
      box.className = "box";
      box.style.padding = "12px 14px";
      box.style.marginBottom = "8px";

      const top = document.createElement("div");
      top.className = "row";
      top.style.cursor = "pointer";
      const title = document.createElement("b");
      title.style.fontSize = "13px";
      title.textContent = x[1];
      const plus = document.createElement("span");
      plus.className = "grn";
      plus.style.fontWeight = "900";
      plus.style.fontSize = "18px";
      plus.textContent = "+";
      top.append(title, plus);

      const body = document.createElement("div");
      body.style.display = "none";
      body.style.marginTop = "10px";
      body.style.borderTop = "1px solid rgba(118,255,3,0.2)";
      body.style.paddingTop = "8px";
      body.style.fontSize = "12px";
      body.style.lineHeight = "1.5";

      [
        ["Pozycja startowa: ", info.start],
        ["Ruch i oddech: ", info.move],
        ["Czego unikać: ", info.err],
        ["Pracujące mięśnie: ", info.mus]
      ].forEach(pair => {
        const p = document.createElement("div");
        p.style.marginBottom = "4px";
        const b = document.createElement("b");
        b.className = "grn";
        b.textContent = pair[0];
        p.append(b, document.createTextNode(pair[1]));
        body.appendChild(p);
      });

      top.onclick = function () {
        const open = body.style.display === "block";
        body.style.display = open ? "none" : "block";
        plus.textContent = open ? "+" : "−";
      };
      box.append(top, body);
      list.appendChild(box);
    });
  });
}

function togSec(id, plusId) {
  const el = document.getElementById(id);
  const pl = document.getElementById(plusId);
  const open = el.style.display === "block";
  el.style.display = open ? "none" : "block";
  pl.textContent = open ? "+" : "−";
}

function chk() {
  const nw = +document.getElementById("cw").value;
  const ns = +document.getElementById("cs").value;
  const note = document.getElementById("cnote").value.trim();
  if (!d.regLogs) d.regLogs = new Array();
  d.m = nw || d.m;
  d.s = ns || d.s;
  d.regLogs.unshift({
    date: todayStr(),
    w: d.m,
    s: d.s,
    note: note || (ns < 6.5 ? "Niedobór snu (<6.5h)" : "Dobra regeneracja")
  });
  document.getElementById("cnote").value = "";
  sv();
  drw();
}

function addAch() {
  const inp = document.getElementById("ach-in");
  const txt = inp.value.trim();
  if (!txt) return;
  if (!d.achs) d.achs = new Array();
  d.achs.unshift({ text: txt, done: false });
  inp.value = "";
  sv();
  renderAnalyzer();
}

function toggleAch(idx) {
  d.achs[idx].done = !d.achs[idx].done;
  sv();
  renderAnalyzer();
}

function saveRem() {
  d.remTime = document.getElementById("rem-time").value;
  sv();
}

function exportData() {
  const raw = JSON.stringify(d);
  if (navigator.clipboard) navigator.clipboard.writeText(raw);
  alert("Kopia danych FORMIX skopiowana do schowka!");
}

function renderAnalyzer() {
  const box = document.getElementById("an-verdict");
  if (!box) return;

  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 86400000).toISOString().slice(0, 10);
  const hist = d.history || new Array();
  const weekWorkouts = hist.filter(h => h.date >= weekAgo).length;
  document.getElementById("an-week").textContent = "Tydzień: " + weekWorkouts + " / " + d.days + " tr.";

  const pMissing = Math.max(0, d.bp - d.pn);
  const msgs = new Array();
  if (d.s < 6.5) msgs.push("⚠️ SEN PONIŻEJ 6.5H: Układ nerwowy przeciążony. Nie dokładaj dziś ciężaru — priorytet to sen i regeneracja.");
  else msgs.push("✅ REGENERACJA OK: Sen (" + d.s + "h) pozwala na progresję ciężaru.");

  if (weekWorkouts < d.days) msgs.push("📌 PLAN TYGODNIA: Wykonano " + weekWorkouts + " z " + d.days + " treningów. Brakuje " + (d.days - weekWorkouts) + " sesji.");
  else msgs.push("🔥 PLAN TYGODNIA DOMKNIĘTY: " + weekWorkouts + "/" + d.days + " treningów wykonane.");

  if (pMissing > 0) msgs.push("🥩 BIAŁKO: Brakuje " + pMissing + "g do dziennego celu (" + d.bp + "g) — domknij posiłki.");
  else msgs.push("💪 BIAŁKO DOMKNIĘTE: Pełny budulec dostarczony.");

  box.innerHTML = "";
  msgs.forEach(m => {
    const line = document.createElement("div");
    line.style.marginBottom = "4px";
    line.textContent = m;
    box.appendChild(line);
  });

  const cal = document.getElementById("sec-cal");
  cal.innerHTML = "";
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const trainedDates = new Set(hist.map(h => h.date));
  const grid = document.createElement("div");
  grid.style.display = "grid";
  grid.style.gridTemplateColumns = "repeat(7, 1fr)";
  grid.style.gap = "4px";
  grid.style.textAlign = "center";

  for (let day = 1; day <= daysInMonth; day++) {
    const ds = year + "-" + String(month + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
    const cell = document.createElement("div");
    const hasW = trainedDates.has(ds);
    cell.style.padding = "6px 0";
    cell.style.borderRadius = "6px";
    cell.style.fontSize = "11px";
    cell.style.fontWeight = hasW ? "800" : "400";
    cell.style.background = hasW ? "#84ff00" : "rgba(255,255,255,0.05)";
    cell.style.color = hasW ? "#041a08" : "#94a3b8";
    cell.textContent = day;
    grid.appendChild(cell);
  }
  cal.appendChild(grid);

  const histEl = document.getElementById("sec-hist");
  histEl.innerHTML = "";
  if (!hist.length) {
    histEl.textContent = "Brak zapisanych sesji treningowych.";
    histEl.className = "sub";
  } else {
    hist.slice(0, 10).forEach(h => {
      const row = document.createElement("div");
      row.style.marginBottom = "8px";
      row.style.fontSize = "12px";
      const b = document.createElement("b");
      b.className = "grn";
      b.textContent = h.date + " • " + h.name;
      const det = document.createElement("div");
      det.className = "sub";
      det.textContent = h.details || "Sesja ukończona";
      row.append(b, det);
      histEl.appendChild(row);
    });
  }

  const foodEl = document.getElementById("sec-food");
  foodEl.innerHTML = "";
  const kNow = d.pn * 4 + d.fn * 9 + d.cn * 4;
  const fSummary = document.createElement("div");
  fSummary.style.fontSize = "12px";
  fSummary.textContent = "Dzisiaj: " + kNow + " / " + d.k + " kcal | Białko: " + d.pn + "/" + d.bp + "g | Tłuszcze: " + d.fn + "/" + d.tf + "g | Węgle: " + d.cn + "/" + d.wc + "g";
  foodEl.appendChild(fSummary);

  const regEl = document.getElementById("reg-logs");
  regEl.innerHTML = "";
  (d.regLogs || new Array()).slice(0, 5).forEach(r => {
    const item = document.createElement("div");
    item.className = "sub";
    item.style.marginTop = "4px";
    item.textContent = r.date + " • Sen: " + r.s + "h • Waga: " + r.w + "kg — " + r.note;
    regEl.appendChild(item);
  });

  const achEl = document.getElementById("ach-list");
  achEl.innerHTML = "";
  if (!d.achs || !d.achs.length) d.achs = [
    { text: "Pierwszy tydzień pełnej regularności", done: false },
    { text: "10 ukończonych sesji treningowych", done: false }
  ];
  d.achs.forEach((a, idx) => {
    const row = document.createElement("div");
    row.className = "row";
    row.style.marginTop = "6px";
    row.style.fontSize = "12px";
    const span = document.createElement("span");
    span.style.textDecoration = a.done ? "line-through" : "none";
    span.style.color = a.done ? "#84ff00" : "#e2e8f0";
    span.textContent = a.text;
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = a.done;
    cb.style.width = "20px";
    cb.style.height = "20px";
    cb.onchange = function () { toggleAch(idx); };
    row.append(span, cb);
    achEl.appendChild(row);
  });

    if (d.remTime) document.getElementById("rem-time").value = d.remTime;
  if (typeof renderClientBox === "function") renderClientBox();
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
  const a = ["dash", "work", "tech", "diet", "check"];
  const b = ["nd", "nw", "nt", "ni", "nc"];
  for (let i = 0; i < 5; i++) {
    document.getElementById("v-" + a[i]).style.display = (a[i] === t) ? "block" : "none";
    document.getElementById(b[i]).className = (a[i] === t) ? "on" : "";
  }
}

function getTrialDaysLeft() {
  ensureClient();
  const start = new Date(d.trialStart + "T00:00:00");
  const now = new Date();
  const diff = Math.floor((now - start) / 86400000);
  return Math.max(0, 7 - diff);
}

function unlockPro() {
  const inp = document.getElementById("pro-code");
  const code = (inp ? inp.value : "").trim().toUpperCase();
  if (code === "FORMIX2026" || code.startsWith("FXPRO")) {
    d.pro = true;
    sv();
    const lock = document.getElementById("fx-paywall");
    if (lock) lock.style.display = "none";
    renderClientBox();
    alert("Dostęp PRO aktywowany dla " + d.clientId + "!");
  } else {
    alert("Nieprawidłowy kod. Wpisz kod otrzymany po opłaceniu dostępu.");
  }
}

function importData() {
  const raw = prompt("Wklej skopiowany wcześniej kod kopii zapasowej FORMIX:");
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error();
    d = Object.assign(d, parsed);
    sv();
    alert("Dane przywrócone dla " + d.clientId + "!");
    location.reload();
  } catch (e) {
    alert("Błędny format kopii danych.");
  }
}

function showLegal() {
  let modal = document.getElementById("fx-legal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "fx-legal";
    modal.style.cssText = "position:fixed;inset:0;z-index:99;background:rgba(5,7,11,0.96);padding:20px 14px;overflow-y:auto";
    const card = document.createElement("div");
    card.className = "box";
    card.style.maxWidth = "410px";
    card.style.margin = "0 auto";

    const h = document.createElement("b");
    h.className = "grn";
    h.textContent = "REGULAMIN, KLAUZULA ZDROWOTNA I POLITYKA PRYWATNOŚCI";

    const txt = document.createElement("div");
    txt.className = "sub";
    txt.style.cssText = "margin-top:10px;line-height:1.55;font-size:12px";
    txt.innerHTML = "<p><b>1. Postanowienia ogólne:</b> Aplikacja FORMIX jest usługą cyfrową świadczoną przez osobę fizyczną w ramach działalności nierejestrowanej. Użytkownik otrzymuje 7-dniowy bezpłatny okres próbny.</p>"
      + "<p><b>2. Aktywacja i płatności:</b> Pełny dostęp (PRO) aktywowany jest indywidualnym kodem po zaksięgowaniu opłaty (np. przelewem / BLIK z podaniem Numeru Klienta w tytule). Aktywacja kodu cyfrowego przed upływem 14 dni oznacza rozpoczęcie świadczenia za zgodą użytkownika.</p>"
      + "<p><b>3. Klauzula zdrowotna:</b> Plany treningowe i wyliczenia żywieniowe mają charakter wyłącznie informacyjno-edukacyjny i nie zastępują konsultacji lekarskiej ani fizjoterapeutycznej. Ćwiczenia wykonujesz na własną odpowiedzialność.</p>"
      + "<p><b>4. Prywatność i dane (RODO):</b> Twoje wyniki treningowe, waga, sen i posiłki zapisywane są lokalnie w pamięci Twojego urządzenia (localStorage). Dane podane przy płatności (imię, nazwisko, Numer Klienta) służą wyłącznie do wydania kodu dostępu i ewidencji sprzedaży.</p>";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn";
    closeBtn.style.marginTop = "12px";
    closeBtn.textContent = "ZAMKNIJ";
    closeBtn.onclick = function () { modal.style.display = "none"; };

    card.append(h, txt, closeBtn);
    modal.appendChild(card);
    document.body.appendChild(modal);
  }
  modal.style.display = "block";
}
function renderClientBox() {
  ensureClient();
  const left = getTrialDaysLeft();
  const statusShort = d.pro ? "PRO ✓" : (left > 0 ? "Test: " + left + " dni" : "Test zakończony");
  const badgeHtml = "Numer Klienta: <b class='grn'>" + d.clientId + "</b><br>" + statusShort;

  const topInfo = document.getElementById("t-i");
  if (topInfo) topInfo.innerHTML = badgeHtml;

  const p1 = document.getElementById("p1");
  if (p1) {
    let p1Tag = document.getElementById("p1-client");
    if (!p1Tag) {
      p1Tag = document.createElement("div");
      p1Tag.id = "p1-client";
      p1Tag.className = "sub";
      p1Tag.style.cssText = "margin-bottom:10px;line-height:1.4;font-size:12px";
      const box1 = p1.querySelector(".box");
      if (box1) box1.insertBefore(p1Tag, box1.firstChild);
    }
    p1Tag.innerHTML = badgeHtml;
  }

  const setSec = document.getElementById("sec-set");
  if (!setSec) return;

  let box = document.getElementById("fx-client-panel");
  if (!box) {
    box = document.createElement("div");
    box.id = "fx-client-panel";
    box.style.cssText = "margin-bottom:10px;padding:10px;border-radius:10px;background:rgba(132,255,0,0.08);border:1px solid rgba(132,255,0,0.25);font-size:12px";
    setSec.insertBefore(box, setSec.firstChild);
  }

  const statusText = d.pro
    ? "Status: AKTYWNY PAKIET PRO ✓"
    : (left > 0 ? "Status: 7-dniowy test (pozostało " + left + " dni)" : "Status: Okres próbny zakończony");

  box.innerHTML = "";
  const l1 = document.createElement("div");
  l1.innerHTML = "Numer Klienta: <b class='grn'>" + d.clientId + "</b>";
  const l2 = document.createElement("div");
  l2.className = "sub";
  l2.style.marginTop = "3px";
  l2.textContent = statusText;
  box.append(l1, l2);

  if (!d.pro) {
    const row = document.createElement("div");
    row.className = "row";
    row.style.cssText = "gap:6px;margin-top:8px";
    const inp = document.createElement("input");
    inp.id = "pro-code";
    inp.type = "text";
    inp.placeholder = "Wpisz kod PRO";
    inp.style.cssText = "margin:0;font-size:12px;padding:8px";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.style.cssText = "width:auto;padding:8px 12px;font-size:11px";
    btn.textContent = "Aktywuj";
    btn.onclick = unlockPro;
    row.append(inp, btn);
    box.appendChild(row);
  }

  if (!document.getElementById("fx-imp-btn")) {
    const imp = document.createElement("button");
    imp.id = "fx-imp-btn";
    imp.type = "button";
    imp.className = "btn2";
    imp.style.cssText = "width:100%;margin-bottom:8px;font-size:12px";
    imp.textContent = "📥 Przywróć dane z kopii";
    imp.onclick = importData;

    const leg = document.createElement("button");
    leg.type = "button";
    leg.className = "btn2";
    leg.style.cssText = "width:100%;margin-bottom:8px;font-size:12px";
    leg.textContent = "📄 Regulamin i Polityka Prywatności";
    leg.onclick = showLegal;

    setSec.append(imp, leg);
  }
}

function checkPaywall() {
  if (!d.done || d.pro) return;
  if (getTrialDaysLeft() > 0) return;

  let pw = document.getElementById("fx-paywall");
  if (!pw) {
    pw = document.createElement("div");
    pw.id = "fx-paywall";
    pw.style.cssText = "position:fixed;inset:0;z-index:90;background:rgba(5,7,11,0.96);display:flex;align-items:center;padding:16px";
    const card = document.createElement("div");
    card.className = "box";
    card.style.cssText = "max-width:400px;margin:0 auto;text-align:center";
    card.innerHTML = "<b class='grn' style='font-size:16px'>7-DNIOWY TEST ZAKOŃCZONY</b>"
      + "<p class='sub' style='margin:8px 0;line-height:1.5'>Twoje treningi, ciężary i posiłki są bezpiecznie zapisane. Aby odblokować pełny dostęp PRO, podaj swój Numer Klienta przy płatności i wpisz otrzymany kod:</p>"
      + "<div style='padding:10px;border-radius:10px;background:rgba(132,255,0,0.12);margin-bottom:10px'>Twój Numer Klienta: <b class='grn'>" + d.clientId + "</b></div>";

    const inp = document.createElement("input");
    inp.id = "pro-code";
    inp.type = "text";
    inp.placeholder = "Wpisz kod aktywacyjny";
    inp.style.cssText = "text-align:center;margin-bottom:10px";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.textContent = "ODBLOKUJ PEŁNY DOSTĘP PRO";
    btn.onclick = unlockPro;

    const leg = document.createElement("button");
    leg.type = "button";
    leg.className = "btn2";
    leg.style.cssText = "width:100%;margin-top:8px;font-size:11px";
    leg.textContent = "Regulamin i Polityka Prywatności";
    leg.onclick = showLegal;

    card.append(inp, btn, leg);
    pw.appendChild(card);
    document.body.appendChild(pw);
  }
  pw.style.display = "flex";
}

(function initLegalStart() {
  const p1 = document.getElementById("p1");
  if (p1 && !document.getElementById("p1-legal")) {
    const link = document.createElement("div");
    link.id = "p1-legal";
    link.className = "sub";
    link.style.cssText = "margin-top:8px;text-decoration:underline;cursor:pointer;font-size:11px";
    link.textContent = "Regulamin, Klauzula Zdrowotna i Polityka Prywatności";
    link.onclick = showLegal;
        p1.appendChild(link);
  }
  renderClientBox();
})();
const GUIDE_STEPS = [
  {
    step: "KROK 1 / 5 • ZAKŁADKA START",
    title: "Twój dzienny bilans i plan",
    text: "Na ekranie START widzisz swój dzienny cel kalorii, białka (B), tłuszczów (T) i węglowodanów (W). Wybierz dzień treningowy z listy i kliknij ROZPOCZNIJ TRENING. Codziennie nabijaj też kroki przyciskiem +1000 kroków."
  },
  {
    step: "KROK 2 / 5 • ZAKŁADKA TRENING",
    title: "Pamięć ciężarów i kontrola progresji",
    text: "Każdy trening zaczynasz od obowiązkowej 6-minutowej rozgrzewki. Na 1. treningu wpisujesz swój realny ciężar i powtórzenia. Od 2. sesji algorytm sam podpowiada wynik z poprzedniego tygodnia i nakazuje dołożyć +2.5 kg (chyba że spałeś poniżej 6.5h — wtedy chroni układ nerwowy)."
  },
  {
    step: "KROK 3 / 5 • ZAKŁADKA TECHNIKA",
    title: "Atlas prawidłowego wykonania",
    text: "W zakładce TECHNIKA znajdziesz wyłącznie ćwiczenia ze swojego aktualnego planu. Kliknij znak (+) przy dowolnym ćwiczeniu, aby zobaczyć pozycję startową, tor ruchu, oddech oraz najczęstsze błędy do unikania."
  },
  {
    step: "KROK 4 / 5 • ZAKŁADKA DIETA",
    title: "Ulubione produkty i Kalkulator gramatury",
    text: "Zaznacz produkty, które lubisz jeść, a algorytm ułoży pod nie posiłki na górze listy. Odhaczaj zjedzone dania lub wpisz wagę składnika (np. 100g płatków owsianych) w Kalkulatorze składników — aplikacja sama przeliczy i doliczy makro."
  },
  {
    step: "KROK 5 / 5 • ZAKŁADKA POSTĘPY",
    title: "Analizator, Numer Klienta i Kopia danych",
    text: "W zakładce POSTĘPY algorytm na żywo rozlicza Twój sen, treningi i białko. Poniżej masz 6 rozwijanych sekcji (+): Kalendarz, Historię, Regenerację oraz Ustawienia, gdzie skopiujesz kopię zapasową przypisaną do Twojego Numeru Klienta FORMIX."
  }
];

function showGuide(idx) {
  let stepIdx = typeof idx === "number" ? idx : 0;
  let modal = document.getElementById("fx-guide");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "fx-guide";
    modal.style.cssText = "position:fixed;inset:0;z-index:98;background:rgba(5,7,11,0.94);display:flex;align-items:center;padding:16px";
    document.body.appendChild(modal);
  }

  const item = GUIDE_STEPS[stepIdx];
  modal.innerHTML = "";

  const card = document.createElement("div");
  card.className = "box";
  card.style.cssText = "max-width:400px;margin:0 auto;width:100%";

  const badge = document.createElement("div");
  badge.className = "grn";
  badge.style.cssText = "font-size:11px;font-weight:800;letter-spacing:1.5px;margin-bottom:6px";
  badge.textContent = item.step;

  const title = document.createElement("h3");
  title.style.cssText = "margin:0 0 10px;font-size:18px;color:#fff";
  title.textContent = item.title;

  const body = document.createElement("p");
  body.style.cssText = "margin:0 0 16px;font-size:13px;line-height:1.55;color:#cbd5e1";
  body.textContent = item.text;

  const navRow = document.createElement("div");
  navRow.className = "g2";
  navRow.style.gap = "8px";

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn2";
  closeBtn.textContent = stepIdx === 0 ? "Zamknij" : "← Wstecz";
  closeBtn.onclick = function () {
    if (stepIdx === 0) modal.style.display = "none";
    else showGuide(stepIdx - 1);
  };

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "btn";
  nextBtn.textContent = stepIdx < GUIDE_STEPS.length - 1 ? "Dalej →" : "GOTOWE ✓";
  nextBtn.onclick = function () {
    if (stepIdx < GUIDE_STEPS.length - 1) showGuide(stepIdx + 1);
    else modal.style.display = "none";
  };

  navRow.append(closeBtn, nextBtn);
  card.append(badge, title, body, navRow);
  modal.appendChild(card);
  modal.style.display = "flex";
}

(function initGuideBtn() {
  const dash = document.getElementById("v-dash");
  if (dash && !document.getElementById("dash-guide-btn")) {
    const btn = document.createElement("button");
    btn.id = "dash-guide-btn";
    btn.type = "button";
    btn.className = "btn2";
    btn.style.cssText = "width:100%;margin-bottom:14px;font-size:12px;color:#84ff00";
    btn.textContent = "📘 Samouczek aplikacji (Jak to działa w 5 krokach)";
    btn.onclick = function () { showGuide(0); };
    dash.appendChild(btn);
  }
})();

try {
  const saved = localStorage.getItem("fx_neon");
  if (saved) {
    d = Object.assign(d, JSON.parse(saved));
    ensureClient();
    if (d.done) {
      showApp();
      renderClientBox();
      checkPaywall();
    }
  }
} catch (e) {}

