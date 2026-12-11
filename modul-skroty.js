(function () {
  function openToolsSection(targetId) {
    const checkNav = document.getElementById("nc");
    if (checkNav) checkNav.click();

    const secSet = document.getElementById("sec-set");
    if (secSet && secSet.style.display === "none") {
      if (typeof togSec === "function") {
        togSec("sec-set", "pl-set");
      } else {
        secSet.style.display = "block";
      }
    }

    setTimeout(function () {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.style.boxShadow = "0 0 0 2px #76ff03";
        setTimeout(function () {
          el.style.boxShadow = "none";
        }, 1600);
      }
    }, 120);
  }

  function injectShortcuts() {
    if (document.getElementById("formix-home-shortcuts")) return;

    const dash = document.getElementById("dash") || document.querySelector(".wrap") || document.body;
    const boxes = dash.querySelectorAll(".box");
    const anchor = boxes.length > 0 ? boxes[boxes.length - 1] : null;

    const bar = document.createElement("div");
    bar.id = "formix-home-shortcuts";
    bar.style.cssText =
      "display:flex;gap:8px;margin:10px 0 12px 0;font-family:sans-serif;";

    const btnWater = document.createElement("button");
    btnWater.type = "button";
    btnWater.innerHTML = "💧 <b>Dodaj wodę</b>";
    btnWater.style.cssText =
      "flex:1;background:#0d1624;color:#38bdf8;border:1px solid #1e3a5f;border-radius:12px;padding:11px 8px;font-size:12px;cursor:pointer;";
    btnWater.onclick = function () {
      openToolsSection("formix-water-card");
    };

    const btnCal = document.createElement("button");
    btnCal.type = "button";
    btnCal.innerHTML = "🗓️ <b>Grafik i alerty</b>";
    btnCal.style.cssText =
      "flex:1;background:#101c14;color:#76ff03;border:1px solid #244229;border-radius:12px;padding:11px 8px;font-size:12px;cursor:pointer;";
        btnCal.onclick = function () {
      const workNav = document.getElementById("nw");
      if (workNav) workNav.click();
      const orgBody = document.getElementById("fx-org-body");
      const orgArrow = document.getElementById("fx-org-arrow");
      if (orgBody) orgBody.style.display = "block";
      if (orgArrow) orgArrow.textContent = "▲";
    };
    bar.appendChild(btnWater);
    bar.appendChild(btnCal);

    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(bar, anchor.nextSibling);
    } else {
      dash.appendChild(bar);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectShortcuts);
  } else {
    injectShortcuts();
  }
})();
