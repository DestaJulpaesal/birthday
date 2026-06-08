/* ═══════════════════════════════════════════════════════
   LETTER.JS — Envelope open animation, letter reveal, AOS
   ═══════════════════════════════════════════════════════ */

(function initLetter() {
  if (document.body.dataset.page !== 'letter') return;

  const { on } = window.utils;

  /* ── AOS Init ─────────────────────────────────────── */
  if (window.AOS) {
    AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 60 });
  }

  /* ── Set today's date on the letter ──────────────── */
  const dateEl = document.getElementById('letter-date');
  if (dateEl) {
    const now  = new Date();
    const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateEl.textContent = now.toLocaleDateString('en-US', opts);
  }

  /* ── GSAP Hero Entrance ───────────────────────────── */
  document.addEventListener('loaderDone', () => {
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.orb-1', { scale: 0 }, { scale: 1, duration: 1.4 }, 0)
      .fromTo('.orb-2', { scale: 0 }, { scale: 1, duration: 1.4 }, 0.2)
      .fromTo('.page-hero-content', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.3)
      .fromTo('.envelope-large', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.8);

    // Envelope float idle animation
    gsap.to('.envelope-large', {
      y: -8, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut',
    });

    /* Reason cards stagger on scroll */
    ScrollTrigger.batch('.reason-card', {
      onEnter: (els) => {
        gsap.fromTo(els,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power2.out' }
        );
      },
      start: 'top 85%',
      once: true,
    });

    /* Letter text line-by-line reveal */
    ScrollTrigger.create({
      trigger: '.letter-paper',
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.fromTo('.letter-body p',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power2.out' }
        );
      }
    });
  });

  /* ══════════════════════════════════════════════════
     ENVELOPE OPEN ANIMATION
  ══════════════════════════════════════════════════ */
  const envelope = document.getElementById('envelope-large');
  const letterContainer = document.getElementById('letter-container');
  const hint = document.getElementById('envelope-hint');
  let opened = false;

  function openEnvelope() {
    if (opened) return;
    opened = true;

    envelope?.classList.add('opened');
    envelope?.setAttribute('aria-expanded', 'true');
    envelope?.setAttribute('aria-label', 'Letter opened');
    if (hint) hint.style.opacity = '0';

    if (window.gsap) {
      // Shake the envelope first
      gsap.to(envelope, {
        rotation: 3, duration: 0.1, repeat: 5, yoyo: true, ease: 'power1.inOut',
        onComplete: () => {
          // Then float it up and fade out
          gsap.to(envelope, {
            y: -20, opacity: 0.7, duration: 0.5, ease: 'power2.inOut',
            onComplete: () => {
              // Reveal the letter
              if (letterContainer) {
                letterContainer.classList.add('revealed');
                gsap.fromTo(letterContainer,
                  { y: 40, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
                );
                setTimeout(() => {
                  letterContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
              }
            }
          });
        }
      });

      // Envelope shrinks away
      gsap.to(envelope, {
        scale: 0.8, duration: 1, delay: 0.8, ease: 'power2.in'
      });

    } else {
      // Fallback without GSAP
      if (letterContainer) letterContainer.classList.add('revealed');
    }
  }

  if (envelope) {
    on(envelope, 'click', openEnvelope);
    on(envelope, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
    });
  }

  /* ── Auto-open if scrolled past (accessibility) ─── */
  window.addEventListener('scroll', () => {
    if (opened) return;
    const rect = envelope?.getBoundingClientRect();
    if (rect && rect.top < window.innerHeight * 0.3) {
      // Don't auto-open, but hint more strongly
    }
  }, { passive: true });

  /* ── Reasons section reveal ───────────────────────── */
  // reasons.js handles rendering the grid; we just add entrance
  document.addEventListener('loaderDone', () => {
    if (!window.gsap) return;
    gsap.fromTo('.reasons-section .section-header',
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: '.reasons-section', start: 'top 80%', once: true }
      }
    );
  });

  /* ── Page CTA ─────────────────────────────────────── */
  document.addEventListener('loaderDone', () => {
    if (!window.gsap) return;
    gsap.fromTo('.page-cta-inner',
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.page-cta-inner', start: 'top 85%' }
      }
    );
  });
})();
