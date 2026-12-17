(function () {
  let smartHistory = [];

  // Baza szybkich produktów, które bot sam przelicza po wpisaniu np. "zjadłem 200g kurczaka"
  const QUICK_FOODS = [
    { keys: ["kurczak", "indyk", "pierś"], p: 0.22, f: 0.02, c: 0, defG: 150, name: "pierś z kurczaka" },
    { keys: ["ryż", "kasz", "makaron"], p: 0.07, f: 0.01, c: 0.75, defG: 100, name: "ryż/kasza (suchy)" },
    { keys: ["jajk", "jajecznic"], p: 0.13, f: 0.11, c: 0.01, defG: 180, name: "jajka (ok. 3 szt.)" },
    { keys: ["twaróg", "skyr", "serek"], p: 0.18, f: 0.03, c: 0.04, defG: 200, name: "twaróg / skyr" },
    { keys: ["odżywk", "szejk", "wpc", "izol"], p: 0.80, f: 0.05, c: 0.06, defG: 30, name: "odżywka białkowa" },
    { keys: ["owsian", "płatk"], p: 0.12, f: 0.07, c: 0.62, defG: 80, name: "płatki owsiane" },
    { keys: ["wołowin", "stek", "mielon"], p: 0.21, f: 0.12, c: 0, defG: 150, name: "wołowina" },
    { keys: ["łosoś", "ryb", "tuńczyk"], p: 0.20, f: 0.10, c: 0, defG: 150, name: "ryba" }
  ];

  function refreshAllViews() {
    if (typeof sv === "function") sv();
    if (typeof drw === "function") drw();
  }

  function showSmartWelcome() {
    const box = document.getElementById("fx-ai-msg");
    if (!box || typeof d === "undefined" || box.dataset.welcomed) return;
    box.dataset.welcomed = "1";

    const plans = typeof buildPlan === "function" ? buildPlan() : [];
    const curDay = plans[d.dy] || plans[0];
    const pLeft = Math.max(0, (Number(d.bp) || 150) - (Number(d.pn) || 0));
    const kNow = (Number(d.pn) || 0) * 4 + (Number(d.fn) || 0) * 9 + (Number(d.cn) || 0) * 4;
    const kLeft = Math.max(0, (Number(d.k) || 2200) - kNow);

    let msg = `<b class="grn">FORMIX AI:</b> `;
    if (curDay) {
      msg += `Dziś w kolejce: <b>${curDay.n}</b>. `;
    }
    msg += `Do celu brakuje Ci <b>${kLeft} kcal</b> oraz <b>${pLeft}g białka</b>. `;
    msg += `<span class="sub">Napisz np. „zjadłem 200g kurczaka i 100g ryżu” albo „dodaj 2000 kroków”, a sam uzupełnię kółka!</span>`;
    box.innerHTML = msg;
  }

  function processNaturalAction(q) {
    if (typeof d === "undefined") return null;
    const low = q.toLowerCase();

    // 1. Kroki
    if (low.includes("krok")) {
      const m = low.match(/(\d+)/);
      const val = m ? Number(m[1]) : 1000;
      d.st = (Number(d.st) || 0) + val;
      refreshAllViews();
      return {
        text: `Dodałem <b>+${val} kroków</b>. Twój łączny wynik dziś to <b>${d.st}</b>!`,
        actionBtn: `<button type="button" class="btn2" style="margin-top:6px;font-size:11px;" onclick="tab('check')">Zobacz postępy →</button>`
      };
    }

    // 2. Sen
    if (low.includes("sen") || low.includes("spał")) {
      const m = low.match(/(\d+(?:[.,]\d+)?)/);
      if (m) {
        const hrs = parseFloat(m[1].replace(",", "."));
        d.s = hrs;
        refreshAllViews();
        return {
          text: `Zapisałem sen: <b>${hrs}h</b>. ${hrs >= 6.5 ? "Regeneracja w normie — możesz dokładać ciężar na treningu!" : "Mało snu — dziś pilnuj techniki i nie dokładaj ciężaru."}`,
          actionBtn: `<button type="button" class="btn2" style="margin-top:6px;font-size:11px;" onclick="tab('work')">Idź do treningu →</button>`
        };
      }
    }

    // 3. Rozpoznawanie naturalnego jedzenia (np. "zjadłem 200g kurczaka i 100g ryżu")
    if (low.includes("zjadł") || low.includes("wypił") || low.includes("dodaj") || low.includes("dopisz")) {
      let addP = 0, addF = 0, addC = 0;
      let matchedNames = [];

      QUICK_FOODS.forEach((item) => {
        if (item.keys.some((k) => low.includes(k))) {
          const gMatch = low.match(new RegExp("(\\d+)\\s*g?\\s*(?:" + item.keys.join("|") + ")", "i")) || low.match(/(\d+)\s*g/i);
          const grams = gMatch ? Number(gMatch[1]) : item.defG;
          addP += Math.round(grams * item.p);
          addF += Math.round(grams * item.f);
          addC += Math.round(grams * item.c);
          matchedNames.push(`${item.name} (${grams}g)`);
        }
      });

      if (matchedNames.length > 0) {
        d.pn = (Number(d.pn) || 0) + addP;
        d.fn = (Number(d.fn) || 0) + addF;
        d.cn = (Number(d.cn) || 0) + addC;
        refreshAllViews();
        return {
          text: `Policzyłem i dopisałem: <b>${matchedNames.join(" + ")}</b> (<b>+${addP}g B</b>, <b>+${addC}g W</b>, <b>+${addF}g T</b>). Kółka zaktualizowane!`,
          actionBtn: `<button type="button" class="btn2" style="margin-top:6px;font-size:11px;" onclick="tab('diet')">Otwórz dietę →</button>`
        };
      }

      // Bezpośrednie gramy lub kcal
      const numM = low.match(/(\d+)/);
      if (numM) {
        const val = Number(numM[1]);
        if (low.includes("białk")) {
          d.pn = (Number(d.pn) || 0) + val;
          refreshAllViews();
          return { text: `Dopisałem <b>+${val}g białka</b>. Masz dziś <b>${d.pn}/${d.bp}g</b>!` };
        }
        if (low.includes("tłuszcz")) {
          d.fn = (Number(d.fn) || 0) + val;
          refreshAllViews();
          return { text: `Dopisałem <b>+${val}g tłuszczu</b>. Masz dziś <b>${d.fn}/${d.tf}g</b>!` };
        }
        if (low.includes("węgl")) {
          d.cn = (Number(d.cn) || 0) + val;
          refreshAllViews();
          return { text: `Dopisałem <b>+${val}g węglowodanów</b>. Masz dziś <b>${d.cn}/${d.wc}g</b>!` };
        }
        if (low.includes("kcal") || low.includes("kalor")) {
          d.cn = (Number(d.cn) || 0) + Math.round(val / 4);
          refreshAllViews();
          return { text: `Dopisałem <b>+${val} kcal</b> do dzisiejszego bilansu!` };
        }
      }
    }

    return null;
  }

  window.sendCockpitAi = async function () {
    const inp = document.getElementById("fx-ai-q");
    const box = document.getElementById("fx-ai-msg");
    const q = (inp ? inp.value : "").trim();
    if (!q || !box) return;
    inp.value = "";

    const localRes = processNaturalAction(q);
    if (localRes) {
      smartHistory.push({ role: "user", text: q }, { role: "ai", text: localRes.text });
      box.innerHTML = `<b class="grn">FORMIX AI:</b> ${localRes.text}${localRes.actionBtn ? "<br>" + localRes.actionBtn : ""}`;
      return;
    }

    box.innerHTML = `<b class="grn">FORMIX AI:</b> Analizuję Twój profil, trening i makro...`;

    let fullContext = "";
    if (typeof d !== "undefined") {
      const plans = typeof buildPlan === "function" ? buildPlan() : [];
      const curDay = plans[d.dy] || plans[0];
      const exList = curDay ? curDay.e.map((x) => `${x[1]} (${x[2]})`).join(", ") : "brak";
      const kNow = (Number(d.pn) || 0) * 4 + (Number(d.fn) || 0) * 9 + (Number(d.cn) || 0) * 4;
      fullContext =
        ` [KONTEKST UŻYTKOWNIKA FORMIX: Płeć=${d.g === "female" ? "Kobieta" : "Mężczyzna"}, Wiek=${d.w}, Waga=${d.m}kg, Wzrost=${d.h}cm, Pas=${d.p || "-"}cm, ` +
        `Cel=${d.goal}, Tryb=${d.mj || "gym"}. Dzisiejszy trening: ${curDay ? curDay.n : "-"} -> Ćwiczenia: ${exList}. ` +
        `Zjedzono dziś: ${kNow}/${d.k} kcal, Białko: ${d.pn}/${d.bp}g, Węgle: ${d.cn}/${d.wc}g, Tłuszcze: ${d.fn}/${d.tf}g, Kroki=${d.st || 0}, Sen=${d.s || 7.5}h. ` +
        `Odpowiadaj krótko, konkretnie jak osobisty trener i dietetyk FORMIX, używając pogrubień **tekst**.]`;
    }

    try {
      const api = typeof API_URL !== "undefined" ? API_URL : "https://" + ["formix-ai-api", "mocop", "workers", "dev"].join(".");
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "czat",
          pytanie: q + fullContext,
          historia: smartHistory.slice(-4),
          profil: typeof d !== "undefined" ? { wiek: d.w, waga: d.m, wzrost: d.h, cel: d.goal, kcal: d.k } : {}
        })
      });
      const data = await res.json();
      const raw = String(data.reply || data.error || "Gotowe!");
      smartHistory.push({ role: "user", text: q }, { role: "ai", text: raw });

      const formatted = raw.replace(/\*\*(.*?)\*\*/g, "<b class='grn'>$1</b>").replace(/\n/g, "<br>");
      let navBtn = "";
      if (q.toLowerCase().includes("trening") || q.toLowerCase().includes("plan")) {
        navBtn = `<br><button type="button" class="btn2" style="margin-top:6px;font-size:11px;" onclick="tab('work')">Otwórz dzisiejszy trening →</button>`;
      } else if (q.toLowerCase().includes("posiłek") || q.toLowerCase().includes("makro") || q.toLowerCase().includes("zjeść")) {
        navBtn = `<br><button type="button" class="btn2" style="margin-top:6px;font-size:11px;" onclick="tab('diet')">Przejdź do diety →</button>`;
      }

      box.innerHTML = `<b class="grn">FORMIX AI:</b> ${formatted}${navBtn}`;
    } catch (e) {
      box.innerHTML = `<b class="grn">FORMIX AI:</b> Chwilowy brak połączenia z serwerem. Spróbuj ponownie.`;
    }
  };

  setTimeout(showSmartWelcome, 700);
})();

