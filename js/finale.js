/* ═══════════════════════════════════════════════════════
   FINALE.JS — Celebration page: wishes, cake, floating hearts,
               fireworks stage clicks, GSAP entrance, AOS
   ═══════════════════════════════════════════════════════ */

(function initFinale() {
  if (document.body.dataset.page !== 'finale') return;

  const { on, rand, pad2, pickRandom } = window.utils;

  /* ── AOS Init ─────────────────────────────────────── */
  if (window.AOS) {
    AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 80 });
  }

  /* ── GSAP Hero Entrance ───────────────────────────── */
  document.addEventListener('loaderDone', () => {
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.f-orb-a', { scale: 0 }, { scale: 1, duration: 1.8 }, 0)
      .fromTo('.f-orb-b', { scale: 0 }, { scale: 1, duration: 1.8 }, 0.2)
      .fromTo('.f-orb-c', { scale: 0 }, { scale: 1, duration: 1.8 }, 0.4)
      .fromTo('.finale-eyebrow', { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.5)
      .fromTo('.birthday-cake', { scale: 0, rotation: -20 }, {
        scale: 1, rotation: 0, duration: 1,
        ease: 'elastic.out(1, 0.5)'
      }, 0.6)
      .fromTo('.finale-main-title', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.8)
      .fromTo('.finale-subtitle', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 1.0)
      .fromTo('.finale-actions', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 1.1)
      .fromTo('.finale-countdown', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 1.3);

    // Auto-launch fireworks after entrance
    setTimeout(() => {
      if (window.fireworksSystem) window.fireworksSystem.startShow(5000);
      if (window.confettiSystem)  window.confettiSystem.celebrate();
    }, 1800);

    // Scroll-triggered sections
    gsap.fromTo('.wishes-carousel',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.wishes-section', start: 'top 78%' }
      }
    );

    gsap.fromTo('.fireworks-stage',
      { scale: 0.95, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.interactive-section', start: 'top 80%' }
      }
    );

    gsap.fromTo('.final-message',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.final-note-section', start: 'top 80%' }
      }
    );
  });

  /* ══════════════════════════════════════════════════
     COUNTDOWN (finale version, tied to today)
  ══════════════════════════════════════════════════ */
  const fHours   = document.getElementById('f-count-hours');
  const fMinutes = document.getElementById('f-count-minutes');
  const fSeconds = document.getElementById('f-count-seconds');

  function tickFinaleCountdown() {
    const now = new Date();
    const eod = new Date();
    eod.setHours(23, 59, 59, 999);
    const diff = Math.max(eod - now, 0);

    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const update = (el, val) => {
      if (!el) return;
      const str = pad2(val);
      if (str !== el.textContent) {
        el.textContent = str;
        el.classList.remove('flip');
        void el.offsetWidth;
        el.classList.add('flip');
      }
    };

    update(fHours,   h);
    update(fMinutes, m);
    update(fSeconds, s);
  }

  tickFinaleCountdown();
  setInterval(tickFinaleCountdown, 1000);

  /* ══════════════════════════════════════════════════
     BIRTHDAY WISHES CAROUSEL
  ══════════════════════════════════════════════════ */
  const WISHES = [
    "Semoga ulang tahun ini jadi awal dari babak paling indah dalam hidupmu — one full of laughter, love, dan jenis kebahagiaan yang datang tiba-tiba di saat kamu gak menduganya.",
    "Aku berharap tahun ini semua hal yang udah kamu perjuangkan akhirnya berbuah manis. Where the waiting ends and the living begins.",
    "Aku berharap pas kamu melihat ke belakang nanti, kamu tahu kalau ulang tahun ini adalah momen di mana semuanya berubah jadi lebih baik. The year you chose yourself, fiercely and unapologetically.",
    "Semoga kamu selalu dikelilingi oleh orang-orang yang bisa melihat keajaiban di dalam dirimu — bahkan di hari-hari saat kamu sendiri lupa kalau keajaiban itu ada.",
    "Aku berharap kamu mendapatkan pagi hari yang selalu penuh dengan harapan baru, dan malam hari yang selalu membawa kedamaian. That's what you deserve, every single day.",
    "Semoga cinta selalu menemukan jalannya ke kamu dalam segala bentuk — lewat kata-kata baik, kopi yang hangat, matahari yang cerah, dan lewat seseorang yang sampai sekarang masih gak percaya betapa beruntungnya dia bisa memilikimu.",
    "Aku berharap tahun ini bisa mengajarkan kamu seberapa luar biasanya dirimu yang sebenarnya. Bukan karena hal-hal yang berhasil kamu capai — tapi karena ketulusan dirimu sendiri apa adanya.",
    "Happy birthday. Aku bersyukur banget kamu ada di dunia ini. I'm so glad the universe decided to make you, exactly as you are.",
  ];

  const slidesContainer = document.getElementById('wish-slides-container');
  const wishNav         = document.getElementById('wish-nav');
  let currentWish = 0;
  let wishTimer;

  function buildWishes() {
    if (!slidesContainer) return;

    slidesContainer.innerHTML = WISHES.map((wish, i) => `
      <div class="wish-slide${i === 0 ? ' active' : ''}" id="wish-${i}" role="region" aria-label="Wish ${i + 1} of ${WISHES.length}">
        <p class="wish-text">"${wish}"</p>
      </div>
    `).join('');

    if (wishNav) {
      wishNav.innerHTML = WISHES.map((_, i) => `
        <button class="wish-dot${i === 0 ? ' active' : ''}"
                aria-label="Go to wish ${i + 1}"
                data-index="${i}"></button>
      `).join('');

      wishNav.querySelectorAll('.wish-dot').forEach(dot => {
        on(dot, 'click', () => goToWish(parseInt(dot.dataset.index)));
      });
    }

    startWishAuto();
  }

  function goToWish(idx) {
    const slides = slidesContainer?.querySelectorAll('.wish-slide');
    const dots   = wishNav?.querySelectorAll('.wish-dot');

    slides?.[currentWish]?.classList.remove('active');
    dots?.[currentWish]?.classList.remove('active');

    currentWish = idx;

    slides?.[currentWish]?.classList.add('active');
    dots?.[currentWish]?.classList.add('active');

    // GSAP slide transition
    if (window.gsap && slides?.[currentWish]) {
      gsap.fromTo(slides[currentWish],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
      );
    }
  }

  function startWishAuto() {
    clearInterval(wishTimer);
    wishTimer = setInterval(() => {
      const next = (currentWish + 1) % WISHES.length;
      goToWish(next);
    }, 5000);
  }

  buildWishes();

  /* ══════════════════════════════════════════════════
     FLOATING HEARTS (finale version — more dense)
  ══════════════════════════════════════════════════ */
  const heartsContainer = document.getElementById('floating-hearts-finale');
  if (heartsContainer) {
    const HEART_CHARS = ['♡', '♥', '❤', '💕', '💗', '💓', '💖', '💝', '🌹', '✨', '🌸', '💫'];

    function spawnHeart() {
      const el  = document.createElement('span');
      el.className = 'floating-heart';
      el.textContent = pickRandom(HEART_CHARS);
      el.setAttribute('aria-hidden', 'true');

      const size     = rand(0.8, 2.5);
      const left     = rand(0, 100);
      const duration = rand(6, 14);
      const delay    = rand(0, 4);

      el.style.setProperty('--size', size + 'rem');
      el.style.setProperty('--duration', duration + 's');
      el.style.setProperty('--delay', delay + 's');
      el.style.left = left + '%';
      el.style.color = pickRandom(['#e8637a', '#d4a853', '#a87fce', '#f2a5b5', '#ffffff']);

      heartsContainer.appendChild(el);
      setTimeout(() => el.remove(), (duration + delay) * 1000 + 500);
    }

    // Continuous hearts
    setInterval(spawnHeart, 600);
    for (let i = 0; i < 10; i++) setTimeout(spawnHeart, i * 200);
  }

  /* ══════════════════════════════════════════════════
     BUTTON INTERACTIONS
  ══════════════════════════════════════════════════ */

  /* Fireworks button */
  const btnFireworks = document.getElementById('btn-fireworks');
  if (btnFireworks) {
    on(btnFireworks, 'click', () => {
      if (window.fireworksSystem) window.fireworksSystem.startShow(6000);
      if (window.gsap) {
        gsap.to(btnFireworks, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
      }
    });
  }

  /* Confetti button */
  const btnConfetti = document.getElementById('btn-confetti');
  if (btnConfetti) {
    on(btnConfetti, 'click', () => {
      if (window.confettiSystem) window.confettiSystem.celebrate();
      if (window.gsap) {
        gsap.to(btnConfetti, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
      }
    });
  }

  /* Hearts button */
  const btnHearts = document.getElementById('btn-hearts');
  if (btnHearts) {
    on(btnHearts, 'click', () => {
      if (heartsContainer) {
        for (let i = 0; i < 20; i++) setTimeout(spawnHeart, i * 80);
      }
      if (window.gsap) {
        gsap.to(btnHearts, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
      }
    });
  }

  /* ── Cake button ─────────────────────────────────── */
  const cakeBtn = document.getElementById('cake-btn');
  let cakeClicks = 0;
  const cakeReactions = ['🎊', '🎉', '✨', '💫', '🌟', '🥂', '🎆', '💕', '🌹', '♾'];

  if (cakeBtn) {
    on(cakeBtn, 'click', () => {
      cakeClicks++;

      // Bounce animation
      if (window.gsap) {
        gsap.fromTo(cakeBtn,
          { scale: 0.8, rotation: -10 },
          { scale: 1, rotation: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' }
        );
      }

      // Confetti burst near cake
      const rect = cakeBtn.getBoundingClientRect();
      if (window.confettiSystem) {
        window.confettiSystem.burst(
          rect.left + rect.width / 2,
          rect.top,
          50
        );
      }

      // Change emoji occasionally
      if (cakeClicks % 5 === 0 && window.fireworksSystem) {
        window.fireworksSystem.startShow(3000);
      }

      // Show reaction popup
      showReaction(cakeReactions[cakeClicks % cakeReactions.length]);
    });
  }

  function showReaction(emoji) {
    const popup = document.createElement('div');
    popup.textContent = emoji;
    popup.style.cssText = `
      position: fixed;
      left: ${rand(20, 80)}%;
      top: ${rand(20, 60)}%;
      font-size: ${rand(2, 4)}rem;
      pointer-events: none;
      z-index: 9999;
      animation: float-up 2s ease-out forwards;
    `;
    popup.setAttribute('aria-hidden', 'true');
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 2000);
  }

  /* ══════════════════════════════════════════════════
     FIREWORKS STAGE — click anywhere to launch
  ══════════════════════════════════════════════════ */
  const stage = document.getElementById('fireworks-stage');
  if (stage) {
    on(stage, 'click', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = e.clientX;
      const y = e.clientY;
      if (window.fireworksSystem) window.fireworksSystem.launch(x, y);

      // Mini confetti burst at click point
      if (window.confettiSystem) window.confettiSystem.burst(x, y, 30);

      // Ripple effect on stage
      if (window.gsap) {
        gsap.fromTo(stage, { boxShadow: '0 0 0 0 rgba(232,99,122,0.8)' },
          { boxShadow: '0 0 60px 30px rgba(232,99,122,0)', duration: 0.8 }
        );
      }
    });

    on(stage, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const rect = stage.getBoundingClientRect();
        if (window.fireworksSystem) {
          window.fireworksSystem.launch(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2
          );
        }
      }
    });

    // Touch on mobile
    on(stage, 'touchstart', (e) => {
      const touch = e.touches[0];
      if (window.fireworksSystem) window.fireworksSystem.launch(touch.clientX, touch.clientY);
    }, { passive: true });
  }

  /* ── Also click anywhere on the page = fireworks ── */
  let globalClickEnabled = true;
  document.addEventListener('click', (e) => {
    if (!globalClickEnabled) return;
    // Don't trigger for nav, buttons etc.
    if (e.target.closest('nav, button, a, .glass-card, .finale-actions')) return;
    if (window.fireworksSystem) window.fireworksSystem.launch(e.clientX, e.clientY);
  });

  /* ── Final message hearts pulse ──────────────────── */
  document.addEventListener('loaderDone', () => {
    if (!window.gsap) return;
    gsap.to('.final-hearts', {
      scale: 1.15, duration: 0.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });
  });
})();
