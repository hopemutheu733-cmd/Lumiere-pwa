// Nicer focus timer: progress ring, chime and vibration. Does not change the timer logic.
(() => {
  const clock = document.getElementById('timerDisplay');
  if (!clock) return;

  const css = document.createElement('style');
  css.textContent = `
    .focus-card{background:linear-gradient(160deg,#2b1230,#6d2350)!important;color:#fff;text-align:center}
    .focus-card h2{color:#ffd9e8}
    .focus-card p{color:#f3c9da}
    .ring{width:min(240px,75vw);aspect-ratio:1;margin:16px auto;border-radius:50%;display:grid;place-items:center;
      background:conic-gradient(#ff6fa5 var(--p,0%),#ffffff22 0)}
    .ring-inner{width:86%;aspect-ratio:1;border-radius:50%;background:#2b1230;display:grid;place-content:center}
    .ring #timerDisplay{color:#fff;font-size:3.2rem;margin:0;font-variant-numeric:tabular-nums}
    .ring small{color:#f3c9da}`;
  document.head.appendChild(css);

  const card = clock.closest('section') || clock.parentElement;
  card.classList.add('focus-card');
  const ring = document.createElement('div');
  ring.className = 'ring';
  const inner = document.createElement('div');
  inner.className = 'ring-inner';
  const note = document.createElement('small');
  note.textContent = 'Ready when you are';
  clock.before(ring);
  inner.append(clock, note);
  ring.append(inner);

  let audio;
  document.getElementById('startTimerBtn')?.addEventListener('click', () => {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
  });

  function chime() {
    navigator.vibrate?.([300, 150, 300]);
    if (!audio) return;
    [660, 880, 1100].forEach((freq, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.25;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.2, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(g).connect(audio.destination);
      o.start(t); o.stop(t + 0.6);
    });
  }

  // app.js keeps the chosen length in "minutes" and writes "Session complete" when time is up
  function update() {
    const [m, sec] = clock.textContent.split(':').map(Number);
    const total = minutes * 60, left = m * 60 + sec;
    ring.style.setProperty('--p', `${Math.max(0, Math.min(100, (1 - left / total) * 100))}%`);
    note.textContent = left === total ? 'Ready when you are' : 'Stay with it ✨';
  }
  new MutationObserver(update).observe(clock, { childList: true });
  const status = document.getElementById('timerStatus');
  if (status) new MutationObserver(() => {
    if (status.textContent.startsWith('Session complete')) chime();
  }).observe(status, { childList: true });
})();
