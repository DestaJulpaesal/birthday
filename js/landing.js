/* ═══════════════════════════════════════════════════════
   LANDING.JS — GSAP hero animations, floating hearts, AOS
   ═══════════════════════════════════════════════════════ */

(function initLanding() {
  if (document.body.dataset.page !== 'landing') return;

  const { rand, pickRandom } = window.utils;

  /* ── AOS Init ─────────────────────────────────────── */
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      delay: 0,
    });
  }

  /* ── GSAP Hero Entrance ───────────────────────────── */
  document.addEventListener('loaderDone', () => {
    if (!window.gsap) return;

    gsap.registerPlugin(ScrollTrigger, TextPlugin);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Hero orbs
    tl.fromTo('.orb-1', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.5 }, 0)
      .fromTo('.orb-2', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.5 }, 0.2)
      .fromTo('.orb-3', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.5 }, 0.4);

    // Hero content fade in
    tl.fromTo('.hero-eyebrow',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      0.4
    );

    // Title lines stagger
    tl.fromTo('.title-line',
      { y: '100%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 0.9, stagger: 0.12 },
      0.5
    );

    tl.fromTo('.hero-subtitle',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      1.0
    );

    tl.fromTo('.hero-cta',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      1.1
    );

    tl.fromTo('.hero-scroll-hint',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      1.3
    );
  });

  /* ── GSAP Scroll Animations ────────────────────────── */
  document.addEventListener('loaderDone', () => {
    if (!window.gsap || !window.ScrollTrigger) return;

    // Section headings parallax
    gsap.utils.toArray('.section-title').forEach(el => {
      gsap.fromTo(el,
        { y: 30 },
        {
          y: 0,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 1,
          }
        }
      );
    });

    // Teaser cards stagger
    gsap.fromTo('.teaser-card',
      { y: 60, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.teaser-grid',
          start: 'top 75%',
        }
      }
    );

    // Music player slide up
    gsap.fromTo('.music-player',
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.music-player',
          start: 'top 80%',
        }
      }
    );

    // Finale CTA parallax orbs
    gsap.to('.f-orb-1', {
      y: -60,
      scrollTrigger: {
        trigger: '.section-finale-cta',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      }
    });

    gsap.to('.f-orb-2', {
      y: 60,
      scrollTrigger: {
        trigger: '.section-finale-cta',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      }
    });
  });

  /* ── Floating Hearts ──────────────────────────────── */
  const heartsContainer = document.getElementById('floating-hearts');
  if (heartsContainer) {
    const HEARTS = ['♡', '♥', '❤', '💕', '💗', '💓', '🌹', '✨'];
    const COUNT  = 12;

    for (let i = 0; i < COUNT; i++) {
      createHeart(i);
    }

    function createHeart(i) {
      const el = document.createElement('span');
      el.className = 'floating-heart';
      el.textContent = pickRandom(HEARTS);
      el.setAttribute('aria-hidden', 'true');

      const size     = rand(0.8, 2.2);
      const left     = rand(2, 98);
      const duration = rand(7, 16);
      const delay    = rand(0, 12);

      el.style.setProperty('--size', size + 'rem');
      el.style.setProperty('--duration', duration + 's');
      el.style.setProperty('--delay', delay + 's');
      el.style.left = left + '%';

      heartsContainer.appendChild(el);
    }
  }

  /* ── Envelope hover animation on letter CTA ─────── */
  const envelope = document.getElementById('landing-envelope');
  if (envelope) {
    envelope.addEventListener('mouseenter', () => {
      if (window.gsap) {
        gsap.to(envelope, { rotateY: 10, rotateX: -5, duration: 0.4, ease: 'power2.out' });
      }
    });
    envelope.addEventListener('mouseleave', () => {
      if (window.gsap) {
        gsap.to(envelope, { rotateY: 0, rotateX: 0, duration: 0.4, ease: 'power2.out' });
      }
    });
  }

  /* ── Name customization (optional) ──────────────── */
  const nameEl = document.getElementById('hero-name');
  const STORED_NAME = window.utils.store.get('birthday-name', '');
  if (nameEl && STORED_NAME) {
    nameEl.textContent = STORED_NAME;
  }

  /* ── Page transitions ────────────────────────────── */
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    // Only internal links, not anchors
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;

    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.gsap) {
        const overlay = document.createElement('div');
        overlay.className = 'page-transition-overlay';
        document.body.appendChild(overlay);

        gsap.to(overlay, {
          y: '0%',
          duration: 0.4,
          ease: 'power2.in',
          onComplete: () => window.location.href = href
        });
      } else {
        window.location.href = href;
      }
    });
  });
})();
