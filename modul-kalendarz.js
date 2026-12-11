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
    if (document.getElementById("formix-org-trigger")) return;

        let daySelect = null;
    document.querySelectorAll("select").forEach((s) => {
      if ((s.textContent || "").includes("Dzień 1")) daySelect = s;
    });
    const anchorBox = daySelect ? daySelect.closest(".box") || daySelect.parentElement : null;

    const todayKey = String(new Date().getDay());

    const triggerBtn = document.createElement("button");
    triggerBtn.id = "formix-org-trigger";
    triggerBtn.type = "button";
    triggerBtn.style.cssText =
      "width:100%;margin:0 0 12px 0;padding:11px 14px;background:#101c14;border:1px solid #76ff03;border-radius:12px;color:#f8fafc;font-family:sans-serif;display:flex;justify-content:space-between;align-items:center;cursor:pointer;";

    function updateTriggerLabel() {
      const cur = schedule[todayKey] || { workout: "Wolne / Regeneracja", time: "18:00" };
      const info =
        cur.workout !== "Wolne / Regeneracja"
          ? `${cur.workout} (${cur.time})`
          : "Dzień wolny";
      triggerBtn.innerHTML = `
        <span style="font-size:12px;font-weight:900;color:#76ff03;">🗓️ Organizator tygodnia • Alert</span>
        <span style="font-size:11px;color:#cbd5e1;">${info} →</span>
      `;
    }

    const modal = document.createElement("div");
    modal.id = "formix-org-modal";
    modal.style.cssText =
      "display:none;position:fixed;inset:0;z-index:10000;background:rgba(5,7,11,0.88);padding:16px;overflow-y:auto;font-family:sans-serif;";

    const workouts = detectWorkouts();

    let modalHtml = `
      <div style="max-width:460px;margin:24px auto;background:#0d1117;border:1px solid #76ff03;border-radius:16px;padding:16px;color:#f1f5f9;box-shadow:0 12px 32px rgba(0,0,0,0.8);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font-size:13px;font-weight:900;color:#76ff03;">🗓️ ORGANIZATOR TYGODNIA I ALERTY</span>
          <button id="fx-org-close" type="button" style="background:#1e293b;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-weight:800;cursor:pointer;">✕</button>
        </div>
        <div style="font-size:11px;color:#94a3b8;margin-bottom:10px;">
          Ustal dni i godziny treningów w tygodniu:
        </div>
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

      modalHtml += `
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

    modalHtml += `
        <button id="fx-export-cal" type="button" style="width:100%;margin-top:10px;background:#76ff03;color:#05070b;border:none;border-radius:10px;padding:11px;font-size:12px;font-weight:900;cursor:pointer;">
          🔔 Zapisz w Kalendarzu telefonu (Alert 30 min przed)
        </button>
        <button id="fx-org-done" type="button" style="width:100%;margin-top:8px;background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:9px;font-size:12px;font-weight:800;cursor:pointer;">
          ✓ Gotowe (Wróć do treningu)
        </button>
      </div>
    `;

    modal.innerHTML = modalHtml;

    triggerBtn.onclick = () => {
      modal.style.display = "block";
    };

    modal.querySelector("#fx-org-close").onclick = () => {
      modal.style.display = "none";
    };

    modal.querySelector("#fx-org-done").onclick = () => {
      modal.style.display = "none";
    };

    modal.querySelectorAll("select[data-org-day]").forEach((sel) => {
      sel.onchange = () => {
        const d = sel.getAttribute("data-org-day");
        const timeEl = modal.querySelector(`input[data-org-time="${d}"]`);
        schedule[d] = { workout: sel.value, time: timeEl ? timeEl.value : "18:00" };
        saveSchedule();
        updateTriggerLabel();
      };
    });

    modal.querySelectorAll("input[data-org-time]").forEach((inp) => {
      inp.onchange = () => {
        const d = inp.getAttribute("data-org-time");
        const selEl = modal.querySelector(`select[data-org-day="${d}"]`);
        schedule[d] = { workout: selEl ? selEl.value : "Wolne / Regeneracja", time: inp.value };
        saveSchedule();
        updateTriggerLabel();
      };
    });

    modal.querySelector("#fx-export-cal").onclick = exportPhoneCalendar;

    updateTriggerLabel();
        if (anchorBox && anchorBox.parentNode) {
      anchorBox.parentNode.insertBefore(triggerBtn, anchorBox);
    } else {
      const fallback = document.getElementById("sec-set") || document.body;
      fallback.insertBefore(triggerBtn, fallback.firstChild);
    }

    document.body.appendChild(modal);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectOrganizer);
  } else {
    injectOrganizer();
  }
})();
