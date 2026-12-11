(function () {
  // Opcjonalna blokada daty: działa od 1 grudnia do 6 stycznia (możesz usunąć ten warunek, jeśli ma działać zawsze)
  const teraz = new Date();
  const miesiac = teraz.getMonth(); // 11 = grudzień, 0 = styczeń
  const dzien = teraz.getDate();
  const czySezonZimowy = (miesiac === 11) || (miesiac === 0 && dzien <= 6);
  if (!czySezonZimowy) return;

  const STORAGE_KEY = 'formix_snow_disabled';
  let snowDisabled = localStorage.getItem(STORAGE_KEY) === '1';

  // 1. Style CSS dla śniegu i przycisku przełączającego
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
    .formix-winter-badge {
      background: linear-gradient(135deg, rgba(14, 116, 144, 0.22), rgba(220, 38, 38, 0.18));
      border: 1px solid rgba(125, 211, 252, 0.3);
      color: #e0f2fe;
      border-radius: 12px;
      padding: 8px 12px;
      margin: 8px 0 12px 0;
      font-size: 12.5px;
      text-align: center;
      line-height: 1.4;
    }
  `;
  document.head.appendChild(style);

  // 2. Canvas z delikatnym śniegiem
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

  // Mała liczba płatków (38), żeby nie obciążać baterii na telefonie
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

  // 3. Przycisk do szybkiego wyłączenia/włączenia śniegu przez użytkownika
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

  // 4. Subtelna wstawka zimowa na górze ekranu (jeśli istnieje kontener główny)
  window.addEventListener('DOMContentLoaded', () => {
    const target = document.querySelector('#app, main, .container') || document.body.firstElementChild;
    if (target && !document.querySelector('.formix-winter-badge')) {
      const badge = document.createElement('div');
      badge.className = 'formix-winter-badge';
      badge.innerHTML = '🎄 <strong>Edycja Zimowa FORMIX</strong> — buduj formę w grudniu, zamiast czekać do stycznia! ❄️';
      target.prepend(badge);
    }
  });
})();
