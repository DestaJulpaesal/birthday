/* ═══════════════════════════════════════════════════════
   FIREWORKS.JS — Canvas firework particle system
   ═══════════════════════════════════════════════════════ */

(function initFireworks() {
  const canvas = document.getElementById('fireworks-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const { rand, clamp } = window.utils;

  let W, H;
  let rockets    = [];
  let particles  = [];
  let running    = false;
  let raf;
  let autoTimer;

  const PALETTE = [
    ['#ff6b9d', '#ff4757', '#ff6348'],
    ['#ffd700', '#ffb347', '#ff8c00'],
    ['#a78bfa', '#c084fc', '#e879f9'],
    ['#67e8f9', '#38bdf8', '#818cf8'],
    ['#4ade80', '#a3e635', '#86efac'],
    ['#fb923c', '#f472b6', '#facc15'],
    ['#f9a8d4', '#fda4af', '#fecaca'],
  ];

  /* ── Resize ───────────────────────────────────────── */
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  /* ── Rocket (travels upward) ──────────────────────── */
  class Rocket {
    constructor(targetX, targetY) {
      this.x = targetX ?? rand(W * 0.2, W * 0.8);
      this.y = H;
      this.tx = targetX ?? this.x + rand(-60, 60);
      this.ty = targetY ?? rand(H * 0.1, H * 0.45);
      const dist = Math.hypot(this.tx - this.x, this.ty - this.y);
      const speed = rand(8, 14);
      this.vx = (this.tx - this.x) / dist * speed;
      this.vy = (this.ty - this.y) / dist * speed;
      this.trail = [];
      this.colors = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      this.done = false;
    }

    update() {
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > 8) this.trail.shift();

      this.x += this.vx;
      this.y += this.vy;

      // Explode when near target
      if (Math.abs(this.y - this.ty) < 12) {
        this.done = true;
        explode(this.x, this.y, this.colors);
      }
    }

    draw() {
      this.trail.forEach((pt, i) => {
        ctx.save();
        ctx.globalAlpha = (i / this.trail.length) * 0.6;
        ctx.fillStyle = this.colors[0];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2 - (i / this.trail.length), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Rocket head
      ctx.save();
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /* ── Explosion ──────────────────────────────────────── */
  function explode(x, y, colors) {
    const count = Math.floor(rand(80, 130));
    const type  = Math.random() > 0.4 ? 'star' : 'ring';

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const speed = type === 'ring'
        ? rand(4, 10)
        : rand(1, 12);

      particles.push(new FireParticle(x, y, angle, speed, colors));
    }

    // Shimmer sparkles
    for (let i = 0; i < 30; i++) {
      particles.push(new SparkParticle(x, y, colors));
    }
  }

  /* ── Firework particle ────────────────────────────── */
  class FireParticle {
    constructor(x, y, angle, speed, colors) {
      this.x = x; this.y = y;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = 1;
      this.decay = rand(0.012, 0.025);
      this.gravity = 0.08;
      this.size  = rand(2, 5);
      this.drag  = rand(0.92, 0.98);
      this.glow  = Math.random() > 0.5;
    }

    update() {
      this.x  += this.vx;
      this.y  += this.vy;
      this.vy += this.gravity;
      this.vx *= this.drag;
      this.vy *= this.drag;
      this.alpha -= this.decay;
      this.size  *= 0.98;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(this.alpha, 0);
      if (this.glow) {
        ctx.shadowBlur  = 10;
        ctx.shadowColor = this.color;
      }
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /* ── Sparkle particle ─────────────────────────────── */
  class SparkParticle {
    constructor(x, y, colors) {
      this.x = x + rand(-10, 10);
      this.y = y + rand(-10, 10);
      this.vx = rand(-2, 2);
      this.vy = rand(-6, -1);
      this.color = 'white';
      this.alpha = 1;
      this.size  = rand(1, 3);
      this.decay = rand(0.02, 0.05);
      this.gravity = 0.06;
    }

    update() {
      this.x  += this.vx;
      this.y  += this.vy;
      this.vy += this.gravity;
      this.alpha -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(this.alpha, 0);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 6;
      ctx.shadowColor = 'rgba(255,255,255,0.8)';
      ctx.fillRect(this.x, this.y, this.size, this.size);
      ctx.restore();
    }
  }

  /* ── Render loop ─────────────────────────────────── */
  function loop() {
    // Fade-trail effect (not full clear)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.fillRect(0, 0, W, H);

    rockets   = rockets.filter(r => !r.done);
    particles = particles.filter(p => p.alpha > 0);

    rockets.forEach(r => { r.update(); r.draw(); });
    particles.forEach(p => { p.update(); p.draw(); });

    if (rockets.length > 0 || particles.length > 0 || running) {
      raf = requestAnimationFrame(loop);
    } else {
      ctx.clearRect(0, 0, W, H);
    }
  }

  /* ── Launch at position ──────────────────────────── */
  function launch(x, y) {
    resize();
    cancelAnimationFrame(raf);
    rockets.push(new Rocket(x, y));
    raf = requestAnimationFrame(loop);
  }

  /* ── Auto launch show ─────────────────────────────── */
  function startShow(duration = 6000) {
    resize();
    running = true;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);

    const interval = setInterval(() => {
      const x = rand(W * 0.15, W * 0.85);
      const y = rand(H * 0.1, H * 0.4);
      rockets.push(new Rocket(x, y));
    }, 400);

    setTimeout(() => {
      clearInterval(interval);
      running = false;
    }, duration);
  }

  /* ── Single at random spot ────────────────────────── */
  function launchRandom() {
    launch(rand(W * 0.2, W * 0.8), rand(H * 0.1, H * 0.4));
  }

  /* ── Expose globally ─────────────────────────────── */
  window.fireworksSystem = { launch, startShow, launchRandom };
})();
