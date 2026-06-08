/* ═══════════════════════════════════════════════════════
   CONFETTI.JS — Canvas-based confetti particle system
   ═══════════════════════════════════════════════════════ */

(function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const { rand, clamp } = window.utils;

  let W, H;
  let particles = [];
  let running   = false;
  let raf;

  const COLORS = [
    '#e8637a', '#d4a853', '#a87fce', '#f2a5b5',
    '#4a9edd', '#f5c842', '#ff6b6b', '#c3f584',
    '#67e8f9', '#fb923c', '#f472b6', '#a3e635',
  ];

  const SHAPES = ['rect', 'circle', 'ribbon', 'star'];

  /* ── Resize ───────────────────────────────────────── */
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  /* ── Particle ─────────────────────────────────────── */
  class Confetti {
    constructor(x, y, burst = false) {
      this.x = x ?? rand(0, W);
      this.y = y ?? rand(-20, -5);
      this.size  = rand(6, 14);
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      this.vx    = rand(-4, 4);
      this.vy    = burst ? rand(-12, -4) : rand(2, 6);
      this.gravity = 0.12;
      this.drag    = 0.97;
      this.rotation     = rand(0, 360);
      this.rotationSpeed = rand(-4, 4);
      this.opacity = 1;
      this.isBurst = burst;
    }

    update() {
      this.x  += this.vx;
      this.vy += this.gravity;
      this.y  += this.vy;
      this.vx *= this.drag;
      this.rotation += this.rotationSpeed;

      if (this.isBurst && this.y > H * 0.2) {
        this.vy += this.gravity * 1.5;
      }

      // Fade near bottom
      if (this.y > H * 0.8) {
        this.opacity = clamp(1 - (this.y - H * 0.8) / (H * 0.2), 0, 1);
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;

      switch (this.shape) {
        case 'rect':
          ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
          break;
        case 'circle':
          ctx.beginPath();
          ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 'ribbon':
          ctx.fillRect(-this.size / 2, -this.size / 8, this.size, this.size / 4);
          ctx.fillRect(-this.size / 8, -this.size / 2, this.size / 4, this.size);
          break;
        case 'star':
          drawMiniStar(ctx, this.size);
          break;
      }

      ctx.restore();
    }
  }

  function drawMiniStar(ctx, size) {
    const spikes = 4;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const angle = (i * Math.PI) / spikes;
      const r = i % 2 === 0 ? size / 2 : size / 4;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  /* ── Loop ─────────────────────────────────────────── */
  function loop() {
    ctx.clearRect(0, 0, W, H);

    particles = particles.filter(p => p.opacity > 0 && p.y < H + 50);
    particles.forEach(p => { p.update(); p.draw(); });

    if (particles.length > 0 || running) {
      raf = requestAnimationFrame(loop);
    } else {
      ctx.clearRect(0, 0, W, H);
    }
  }

  /* ── Public: Rain (from top) ──────────────────────── */
  function startRain(duration = 4000, intensity = 8) {
    resize();
    running = true;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);

    const interval = setInterval(() => {
      for (let i = 0; i < intensity; i++) {
        particles.push(new Confetti());
      }
    }, 50);

    setTimeout(() => {
      clearInterval(interval);
      running = false;
    }, duration);
  }

  /* ── Public: Burst (from point) ──────────────────── */
  function burst(x, y, count = 60) {
    resize();
    cancelAnimationFrame(raf);
    for (let i = 0; i < count; i++) {
      particles.push(new Confetti(x, y, true));
    }
    raf = requestAnimationFrame(loop);
  }

  /* ── Public: Celebrate (combined) ───────────────── */
  function celebrate() {
    startRain(5000, 10);
    setTimeout(() => burst(W / 2, H / 3, 80), 200);
    setTimeout(() => burst(W / 4, H / 4, 60), 600);
    setTimeout(() => burst((W * 3) / 4, H / 4, 60), 900);
  }

  /* ── Expose globally ─────────────────────────────── */
  window.confettiSystem = { startRain, burst, celebrate };
})();
