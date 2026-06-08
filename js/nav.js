/* ═══════════════════════════════════════════════════════
   NAV.JS — Sticky nav, mobile toggle, scroll progress bar
   ═══════════════════════════════════════════════════════ */

(function initNav() {
  const { on, getScrollProgress, debounce } = window.utils;

  const nav        = document.getElementById('main-nav');
  const toggle     = document.getElementById('nav-toggle');
  const navLinks   = document.getElementById('nav-links');
  const progressBar = document.getElementById('progress-bar');

  /* ── Sticky nav with glassmorphism on scroll ─────── */
  function handleScroll() {
    if (!nav) return;

    const scrolled = window.scrollY > 40;
    nav.classList.toggle('scrolled', scrolled);

    // Update progress bar
    if (progressBar) {
      progressBar.style.width = (getScrollProgress() * 100) + '%';
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // init

  /* ── Mobile nav toggle ───────────────────────────── */
  if (toggle && navLinks) {
    on(toggle, 'click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on nav link click (mobile)
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      on(link, 'click', () => {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });
  }

  /* ── Active link highlighting ────────────────────── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    if (href === currentPath) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  /* ── Smooth anchor scrolling ────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    on(anchor, 'click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
