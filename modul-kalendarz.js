(function () {
  const DAYS = [
    { key: "1", ics: "MO", label: "Poniedziałek" },
    { key: "2", ics: "TU", label: "Wtorek" },
    { key: "3", ics: "WE", label: "Środa" },
    { key: "4", ics: "TH", label: "Czwartek" },
    { key: "5", ics: "FR", label: "Piątek" },
    { key: "6", ics: "SA", label: "Sobota" },
    { key: "0", ics: "SU", label: "Niedziela" }
  ];

  const STORAGE_KEY = "formix_organizer_v2";
  let schedule = JSON.parse(
    localStorage.getItem(STORAGE_KEY) ||
      '{"1":{"workout":"Dzień 1","time":"18:00"},"3":{"workout":"Dzień 2","time":"18:00"},"5":{"workout":"Dzień 3","time":"18:00"}}'
  );

  function saveSchedule() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule));
  }

  function detectWorkouts() {
    const found = ["Wolne / Regeneracja"];
    document.querySelectorAll("select option").forEach((opt) => {
      const txt = (opt.textContent || "").trim();
      if (txt.startsWith("Dzień ") && !found.includes(txt)) {
        found.push(txt);
      }
    });
    if (found.length === 1) {
      found.push("Dzień 1", "Dzień 2", "Dzień 3", "Dzień 4", "Cardio / Kroki");
    }
    return found;
  }

  function exportPhoneCalendar() {
    const pad = (n) => String(n).padStart(2, "0");
    const now = new Date();
    const events = [];

    DAYS.forEach((day) => {
      const entry = schedule[day.key];
      if (!entry || !entry.workout || entry.workout === "Wolne / Regeneracja") return;

      const [hh, mm] = (entry.time || "18:00").split(":");
      const targetDow = parseInt(day.key, 10);
      const diff = (targetDow - now.getDay() + 7) % 7;
      const firstDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);

      const y = firstDate.getFullYear();
      const m = pad(firstDate.getMonth() + 1);
      const d = pad(firstDate.getDate());
      const start = `${y}${m}${d}T${pad(hh)}${pad(mm)}00`;
      const endHour = Math.min(23, parseInt(hh, 10) + 1);
      const end = `${y}${m}${d}T${pad(endHour)}${pad(mm)}00`;

      events.push(
        "BEGIN:VEVENT",
        `UID:formix-${day.ics}-${Date.now()}@formixapp.pl`,
        `DTSTAMP:${y}${m}${d}T080000Z`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `RRULE:FREQ=WEEKLY;BYDAY=${day.ics}`,
        `SUMMARY:🏋️ FORMIX: ${entry.workout}`,
        "DESCRIPTION:Twój zaplanowany trening w aplikacji https://formixapp.pl",
        "BEGIN:VALARM",
        "TRIGGER:-PT30M",
        "ACTION:DISPLAY",
        `DESCRIPTION:Za 30 min trening: ${entry.workout}`,
        "END:VALARM",
        "END:VEVENT"
      );
    });

    if (events.length === 0) {
      alert("Wybierz najpierw przynajmniej jeden dzień treningowy (inny niż Wolne).");
      return;
    }

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//FORMIX//Organizator Treningu//PL",
      ...events,
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formix-harmonogram.ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  function injectOrganizer() {
    if (document.getElementById("formix-org-card")) return;

    const host =
      document.getElementById("work") ||
      document.getElementById("sec-set") ||
      document.body;

    const workouts = detectWorkouts();
    const todayKey = String(new Date().getDay());
    const todayEntry = schedule[todayKey] || { workout: "Wolne / Regeneracja", time: "18:00" };

    const card = document.createElement("div");
    card.id = "formix-org-card";
    card.style.cssText =
      "margin:0 0 12px 0;background:#0d1117;border:1px solid #2d3748;border-radius:14px;padding:12px;color:#f1f5f9;font-family:sans-serif;";

    let html = `
      <div id="fx-org-header" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
        <div>
          <div style="font-size:12px;font-weight:900;color:#76ff03;">🗓️ ORGANIZATOR TYGODNIA I ALERTY</div>
          <div id="fx-org-today-sub" style="font-size:11px;color:#94a3b8;margin-top:2px;">Dziś: <b style="color:#fff;">${todayEntry.workout}</b> ${todayEntry.workout !== "Wolne / Regeneracja" ? "(" + todayEntry.time + ")" : ""}</div>
        </div>
        <span id="fx-org-arrow" style="color:#76ff03;font-weight:900;font-size:14px;">▼</span>
      </div>
      <div id="fx-org-body" style="display:none;margin-top:10px;padding-top:10px;border-top:1px solid #1e293b;">
    `;

    DAYS.forEach((day) => {
      const entry = schedule[day.key] || { workout: "Wolne / Regeneracja", time: "18:00" };
      const isToday = day.key === todayKey;
      const isActive = entry.workout !== "Wolne / Regeneracja";

      const opts = workouts
        .map((w) => {
          const selected =
            entry.workout === w ||
            (w.startsWith(entry.workout) && entry.workout !== "Wolne / Regeneracja")
              ? "selected"
              : "";
          return `<option value="${w}" ${selected}>${w}</option>`;
        })
        .join("");

      html += `
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;padding:6px 8px;border-radius:9px;background:${isActive ? "#131c14" : "#161b22"};border:1px solid ${isToday ? "#76ff03" : isActive ? "#263b22" : "#1e293b"};">
          <span style="font-size:11px;font-weight:800;color:${isToday ? "#76ff03" : "#e2e8f0"};min-width:82px;">
            ${day.label}${isToday ? " •" : ""}
          </span>
          <select data-org-day="${day.key}" style="flex:1;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:7px;padding:5px;font-size:11px;">
            ${opts}
          </select>
          <input data-org-time="${day.key}" type="time" value="${entry.time || "18:00"}" style="width:74px;background:#0f172a;color:#76ff03;border:1px solid #334155;border-radius:7px;padding:4px 5px;font-size:11px;font-weight:700;">
        </div>
      `;
    });

    html += `
        <button id="fx-export-cal" type="button" style="width:100%;margin-top:8px;background:#76ff03;color:#05070b;border:none;border-radius:10px;padding:10px;font-size:12px;font-weight:900;cursor:pointer;">
          🔔 Zapisz w Kalendarzu telefonu (Alert 30 min przed)
        </button>
      </div>
    `;

    card.innerHTML = html;

    const header = card.querySelector("#fx-org-header");
    const body = card.querySelector("#fx-org-body");
    const arrow = card.querySelector("#fx-org-arrow");
    const todaySub = card.querySelector("#fx-org-today-sub");

    function refreshTodaySubtitle() {
      const cur = schedule[todayKey] || { workout: "Wolne / Regeneracja", time: "18:00" };
      todaySub.innerHTML = `Dziś: <b style="color:#fff;">${cur.workout}</b> ${cur.workout !== "Wolne / Regeneracja" ? "(" + cur.time + ")" : ""}`;
    }

    header.onclick = () => {
      const open = body.style.display === "block";
      body.style.display = open ? "none" : "block";
      arrow.textContent = open ? "▼" : "▲";
    };

    card.querySelectorAll("select[data-org-day]").forEach((sel) => {
      sel.onchange = () => {
        const d = sel.getAttribute("data-org-day");
        const timeEl = card.querySelector(`input[data-org-time="${d}"]`);
        schedule[d] = { workout: sel.value, time: timeEl ? timeEl.value : "18:00" };
        saveSchedule();
        refreshTodaySubtitle();
      };
    });

    card.querySelectorAll("input[data-org-time]").forEach((inp) => {
      inp.onchange = () => {
        const d = inp.getAttribute("data-org-time");
        const selEl = card.querySelector(`select[data-org-day="${d}"]`);
        schedule[d] = { workout: selEl ? selEl.value : "Wolne / Regeneracja", time: inp.value };
        saveSchedule();
        refreshTodaySubtitle();
      };
    });

    card.querySelector("#fx-export-cal").onclick = exportPhoneCalendar;
    host.insertBefore(card, host.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectOrganizer);
  } else {
    injectOrganizer();
  }
})();
