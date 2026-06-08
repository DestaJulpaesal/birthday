/* ═══════════════════════════════════════════════════════
   PARTICLES.JS — Subtle floating particle canvas background
   ═══════════════════════════════════════════════════════ */

(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx    = canvas.getContext('2d');
  const { rand, clamp } = window.utils;

  let W, H, particles, raf;
  let mouseX = 0, mouseY = 0;
  let isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isReducedMotion) {
    canvas.style.display = 'none';
    return;
  }

  /* ── Particle class ───────────────────────────────── */
  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x     = rand(0, W);
      this.y     = initial ? rand(0, H) : H + rand(20, 80);
      this.size  = rand(1, 3.5);
      this.speedX = rand(-0.3, 0.3);
      this.speedY = -rand(0.2, 0.8);
      this.opacity = rand(0.15, 0.6);
      this.life   = 0;
      this.maxLife = rand(200, 400);

      // Pick particle type
      const r = Math.random();
      this.type = r < 0.3 ? 'heart' : r < 0.5 ? 'star' : 'dot';
      this.color = pickColor();
    }

    update() {
      this.x += this.speedX + (mouseX - W / 2) * 0.00008;
      this.y += this.speedY;
      this.life++;

      // Fade in and out
      const lifeRatio = this.life / this.maxLife;
      const fadeFactor = lifeRatio < 0.1
        ? lifeRatio / 0.1
        : lifeRatio > 0.8
          ? (1 - lifeRatio) / 0.2
          : 1;
      this.currentOpacity = this.opacity * fadeFactor;

      if (this.life >= this.maxLife || this.y < -50) this.reset();
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.currentOpacity;

      if (this.type === 'heart') {
        drawHeart(ctx, this.x, this.y, this.size * 3, this.color);
      } else if (this.type === 'star') {
        drawStar(ctx, this.x, this.y, this.size, this.color);
      } else {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  /* ── Drawing helpers ──────────────────────────────── */
  function pickColor() {
    const colors = [
      'rgba(232, 99, 122, 1)',   // rose
      'rgba(212, 168, 83, 1)',   // gold
      'rgba(168, 127, 206, 1)',  // lavender
      'rgba(240, 165, 181, 1)',  // blush
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  function drawHeart(ctx, x, y, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
    ctx.bezierCurveTo(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
    ctx.fill();
  }

  function drawStar(ctx, x, y, size, color) {
    ctx.fillStyle = color;
    const spikes = 4;
    const outerR = size * 2;
    const innerR = size;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const r = i % 2 === 0 ? outerR : innerR;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  /* ── Setup ────────────────────────────────────────── */
  function resize() {
    const dpr = Math.min(window.devicePixelRatio, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';
    ctx.scale(dpr, dpr);
  }

  function initParticleList() {
    const count = clamp(Math.floor((W * H) / 18000), 15, 50);
    particles = Array.from({ length: count }, () => new Particle());
  }

  /* ── Animation loop ───────────────────────────────── */
  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    raf = requestAnimationFrame(loop);
  }

  /* ── Mouse tracking ───────────────────────────────── */
  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  /* ── Init & events ────────────────────────────────── */
  resize();
  initParticleList();
  loop();

  const debouncedResize = window.utils.debounce(() => {
    resize();
    initParticleList();
  }, 250);

  window.addEventListener('resize', debouncedResize);

  // Pause when tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else { raf = requestAnimationFrame(loop); }
  });
})();
