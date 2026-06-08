/* ═══════════════════════════════════════════════════════
   CURSOR-HEARTS.JS
   Gelembung hati yang ngikutin kursor / tap (mobile & desktop)
   ═══════════════════════════════════════════════════════ */
(function initCursorHearts() {
  const container = document.getElementById('cursor-hearts');
  if (!container) return;

  const SYMBOLS  = ['♡', '♥', '❤', '💕', '💗', '💖', '✿', '✦'];
  const COLORS   = [
    'var(--accent-rose)',
    'var(--accent-blush)',
    'var(--accent-gold)',
    'var(--accent-lavender)',
    '#ff9eb5',
    '#ffc8d7',
  ];

  let lastSpawn = 0;
  const THROTTLE = 45; // ms between spawns on mousemove

  function spawnHeart(x, y) {
    const el = document.createElement('span');
    el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    const size = 12 + Math.random() * 16;
    const dx   = (Math.random() - 0.5) * 60;
    const dy   = -(30 + Math.random() * 50);
    el.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      font-size: ${size}px;
      color: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
      pointer-events: none;
      user-select: none;
      z-index: 9999;
      opacity: 1;
      transform: translate(-50%, -50%);
      transition: transform 0.9s ease-out, opacity 0.9s ease-out;
      will-change: transform, opacity;
    `;
    container.appendChild(el);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.3) rotate(${(Math.random()-0.5)*40}deg)`;
        el.style.opacity = '0';
      });
    });

    setTimeout(() => el.remove(), 950);
  }

  // Desktop — mousemove
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSpawn < THROTTLE) return;
    lastSpawn = now;
    spawnHeart(e.clientX, e.clientY);
  });

  // Mobile — touchmove
  document.addEventListener('touchmove', (e) => {
    const now = Date.now();
    if (now - lastSpawn < THROTTLE) return;
    lastSpawn = now;
    const t = e.touches[0];
    spawnHeart(t.clientX, t.clientY);
  }, { passive: true });

  // Click/tap burst
  document.addEventListener('click', (e) => {
    if (e.target.closest('nav, button, a, input')) return;
    for (let i = 0; i < 5; i++) {
      setTimeout(() => spawnHeart(e.clientX + (Math.random()-0.5)*20, e.clientY + (Math.random()-0.5)*20), i * 50);
    }
  });
})();
