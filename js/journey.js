/* ═══════════════════════════════════════════════════════
   JOURNEY.JS — Timeline interactions, GSAP scroll, counters
   ═══════════════════════════════════════════════════════ */

(function initJourney() {
  if (document.body.dataset.page !== 'journey') return;

  const { on, inViewport, clamp } = window.utils;

  /* ── AOS Init ─────────────────────────────────────── */
  if (window.AOS) {
    AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 80 });
  }

  /* ── GSAP Hero Entrance ───────────────────────────── */
  document.addEventListener('loaderDone', () => {
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.orb-1', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4 }, 0)
      .fromTo('.orb-2', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4 }, 0.2)
      .fromTo('.page-hero-content', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.3);

    /* Chapter cards stagger */
    gsap.fromTo('.chapter-card',
      { y: 60, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.chapters-grid', start: 'top 78%' }
      }
    );

    /* Timeline line fill on scroll */
    const timelineLine = document.getElementById('timeline-line-fill');
    const timelineSection = document.getElementById('timeline');

    if (timelineLine && timelineSection) {
      ScrollTrigger.create({
        trigger: timelineSection,
        start: 'top 70%',
        end: 'bottom 30%',
        scrub: 1,
        onUpdate: (self) => {
          timelineLine.style.height = (self.progress * 100) + '%';
        }
      });
    }

    /* Timeline items — fade + scale on scroll */
    document.querySelectorAll('.timeline-item').forEach((item, i) => {
      gsap.fromTo(item,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
            toggleClass: { targets: item, className: 'active' },
          }
        }
      );
    });

    /* Parallax for chapter headers */
    document.querySelectorAll('.timeline-chapter-header').forEach(el => {
      gsap.fromTo(el,
        { y: 20 },
        {
          y: -10,
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 2 }
        }
      );
    });

    /* Stats counter animation */
    initStatsCounter();
  });

  /* ── Timeline dot click → highlight ──────────────── */
  document.querySelectorAll('.timeline-dot').forEach(dot => {
    const item = dot.closest('.timeline-item');
    if (!item) return;

    on(dot, 'click', () => {
      document.querySelectorAll('.timeline-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });

    // Keyboard support
    on(dot, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dot.click();
      }
    });
    dot.setAttribute('tabindex', '0');
    dot.setAttribute('role', 'button');
    dot.setAttribute('aria-label', 'Highlight this moment');
  });

  /* ── Chapter card hover depth effect ─────────────── */
  document.querySelectorAll('.chapter-card').forEach(card => {
    on(card, 'mousemove', (e) => {
      if (!window.gsap) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      gsap.to(card, {
        rotateY: x * 8,
        rotateX: -y * 8,
        scale: 1.02,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 800,
      });
    });

    on(card, 'mouseleave', () => {
      if (!window.gsap) return;
      gsap.to(card, {
        rotateY: 0, rotateX: 0, scale: 1,
        duration: 0.6, ease: 'elastic.out(1, 0.6)',
      });
    });
  });

  /* ── Animated Stats Counter ───────────────────────── */
  function initStatsCounter() {
    const statNums = document.querySelectorAll('.stat-num[data-target]');
    if (!statNums.length || !window.gsap) return;

    statNums.forEach(el => {
      const target = parseInt(el.dataset.target, 10);

      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.fromTo({ val: 0 }, { val: target },
            {
              duration: 2,
              ease: 'power2.out',
              onUpdate: function() {
                el.textContent = Math.round(this.targets()[0].val).toLocaleString();
              },
              onComplete: () => {
                el.textContent = target === 1 ? 'One ♾' : target.toLocaleString();
              }
            }
          );
        }
      });
    });
  }

  /* ── Page CTA entrance ────────────────────────────── */
  if (window.gsap) {
    document.addEventListener('loaderDone', () => {
      gsap.fromTo('.page-cta-inner',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: '.page-cta-inner', start: 'top 85%' }
        }
      );
    });
  }
})();
