(function () {
  const WORKER_URL = 'https://' + ['formix-ai-api', 'mocop', 'workers', 'dev'].join('.');
  const DEV_KEY = 'formix_device_uid_v1';
  const PING_DAY_KEY = 'formix_last_ping_day';

  try {
    let devId = localStorage.getItem(DEV_KEY);
    if (!devId) {
      devId = 'DEV-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(DEV_KEY, devId);
    }

    const neon = JSON.parse(localStorage.getItem('fx_neon') || '{}');
    const hasTrial = Boolean(neon.trialStart || localStorage.getItem('formix_profile'));
    const dzis = new Date().toISOString().slice(0, 10);
    const marker = dzis + (hasTrial ? '_T' : '_V');

    if (localStorage.getItem(PING_DAY_KEY) === marker) return;

    fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'ping', deviceId: devId, hasTrial: hasTrial })
    })
      .then((r) => r.json())
      .then((j) => {
        if (j && j.ok) localStorage.setItem(PING_DAY_KEY, marker);
      })
      .catch(() => {});
  } catch (e) {}
})();
