(function () {
  // Działa automatycznie od 1 grudnia do 6 stycznia
  const teraz = new Date();
  const miesiac = teraz.getMonth(); // 11 = grudzień, 0 = styczeń
  const dzien = teraz.getDate();
  const czySezonZimowy = (miesiac === 11) || (miesiac === 0 && dzien <= 6);
  if (!czySezonZimowy) return;

  const STORAGE_KEY = 'formix_snow_disabled';
  let snowDisabled = localStorage.getItem(STORAGE_KEY) === '1';

  // 1. Style CSS (śnieg + przełącznik + czapka Mikołaja na logo)
  const style = document.createElement('style');
  style.textContent = `
    #formix-snow-canvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 9998;
      transition: opacity 0.4s ease;
    }
    #formix-snow-toggle {
      position: fixed;
      bottom: 74px;
      right: 12px;
      z-index: 9999;
      background: rgba(15, 23, 42, 0.85);
      color: #e0f2fe;
      border: 1px solid rgba(125, 211, 252, 0.35);
      border-radius: 999px;
      padding: 6px 11px;
      font-size: 12px;
      font-weight: 600;
      backdrop-filter: blur(6px);
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .formix-santa-anchor {
      position: relative !important;
      display: inline-block !important;
    }
    .formix-santa-hat {
      position: absolute;
      top: -17px;
      left: -13px;
      width: 32px;
      height: 26px;
      pointer-events: none;
      transform: rotate(-18deg);
      z-index: 20;
      filter: drop-shadow(0 2px 3px rgba(0,0,0,0.45));
    }
  `;
  document.head.appendChild(style);

  // 2. Wektorowa czapka Świętego Mikołaja (SVG)
  const santaHatSVG = `
    <svg class="formix-santa-hat" viewBox="0 0 64 52" fill="none" xmlns="http://w3.org">
      <!-- Czerwona czapka -->
      <path d="M10 38C10 20 24 8 42 10C48 11 53 15 56 21C52 19 47 19 43 22C38 25 36 31 36 38H10Z" fill="#DC2626"/>
      <path d="M10 38C10 24 19 14 31 11C24 16 20 26 20 38H10Z" fill="#B91C1C"/>
      <!-- Biały pompon -->
      <circle cx="56" cy="22" r="6.5" fill="#F8FAFC"/>
      <circle cx="55" cy="21" r="4.5" fill="#FFFFFF"/>
      <!-- Białe futerko na dole -->
      <rect x="6" y="34" width="34" height="10" rx="5" fill="#F8FAFC"/>
      <rect x="8" y="35" width="30" height="4" rx="2" fill="#FFFFFF"/>
    </svg>
  `;

  function zalozCzapkeNaLogo() {
    // Szukamy nagłówków lub elementów zawierających słowo FORMIX na górze ekranu
    const kandydaci = document.querySelectorAll('h1, h2, strong, b, .logo, [class*="brand"], [class*="title"]');
    let nalozono = false;

    kandydaci.forEach((el) => {
      if (nalozono) return;
      const tekst = (el.textContent || '').trim();
      // Dopasowujemy główne logo "FORMIX" lub "FORMIX — Twój Algorytm Formy"
      if (/^FORMIX(\b|\s|—|-)/i.test(tekst) && !el.querySelector('.formix-santa-hat')) {
        // Jeśli tekst jest dłuższy niż samo "FORMIX", owijamy samo pierwsze słowo, żeby czapka siadła idealnie na literze "F"
        if (el.children.length === 0 && tekst.length > 6) {
          el.innerHTML = el.innerHTML.replace(/^(FORMIX)/i, '<span class="formix-santa-anchor">$1' + santaHatSVG + '</span>');
        } else {
          el.classList.add('formix-santa-anchor');
          el.insertAdjacentHTML('beforeend', santaHatSVG);
        }
        nalozono = true;
      }
    });
  }

  // 3. Canvas z delikatnym śniegiem
  const canvas = document.createElement('canvas');
  canvas.id = 'formix-snow-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 38 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.4 + 1.2,
    d: Math.random() * 0.6 + 0.35,
    drift: Math.random() * 0.6 - 0.3
  }));

  let animId = null;

  function drawSnow() {
    if (snowDisabled) return;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.beginPath();
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
    }
    ctx.fill();

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.d;
      f.x += f.drift + Math.sin(f.y * 0.015) * 0.25;
      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width) f.x = 0;
      if (f.x < 0) f.x = width;
    }
    animId = requestAnimationFrame(drawSnow);
  }

  // 4. Przycisk przełączający śnieg
  const toggleBtn = document.createElement('button');
  toggleBtn.id = 'formix-snow-toggle';
  toggleBtn.type = 'button';

  function updateSnowState() {
    if (snowDisabled) {
      canvas.style.opacity = '0';
      if (animId) cancelAnimationFrame(animId);
      toggleBtn.innerHTML = '❄️ Śnieg: OFF';
    } else {
      canvas.style.opacity = '1';
      toggleBtn.innerHTML = '❄️ Śnieg: ON';
      drawSnow();
    }
  }

  toggleBtn.addEventListener('click', () => {
    snowDisabled = !snowDisabled;
    localStorage.setItem(STORAGE_KEY, snowDisabled ? '1' : '0');
    updateSnowState();
  });

  document.body.appendChild(toggleBtn);
  updateSnowState();

  // Uruchomienie czapki od razu oraz po ewentualnym przeładowaniu widoku przez app.js
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', zalozCzapkeNaLogo);
  } else {
    zalozCzapkeNaLogo();
  }
  setTimeout(zalozCzapkeNaLogo, 400);
})();

