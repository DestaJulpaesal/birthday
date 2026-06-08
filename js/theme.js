/* ═══════════════════════════════════════════════════════
   THEME.JS — Dark / Light mode toggle with persistence
   ═══════════════════════════════════════════════════════ */

(function initTheme() {
  const { store, on } = window.utils;
  const body = document.body;
  const toggleBtn = document.getElementById('theme-toggle');

  /* ── Load saved preference ────────────────────────── */
  const savedTheme = store.get('birthday-theme', 'dark');
  applyTheme(savedTheme);

  /* ── Toggle on button click ───────────────────────── */
  if (toggleBtn) {
    on(toggleBtn, 'click', () => {
      const isDark = body.classList.contains('dark-mode');
      applyTheme(isDark ? 'light' : 'dark');
    });

    on(toggleBtn, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleBtn.click();
      }
    });
  }

  /* ── Respect OS preference on first visit ─────────── */
  if (!store.get('birthday-theme')) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  /* ── Apply theme class + save ─────────────────────── */
  function applyTheme(theme) {
    body.classList.toggle('dark-mode', theme === 'dark');
    body.classList.toggle('light-mode', theme === 'light');
    store.set('birthday-theme', theme);

    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }

    // Dispatch so other modules can react
    document.dispatchEvent(new CustomEvent('themeChange', { detail: { theme } }));
  }

  // Expose globally
  window.themeManager = { applyTheme, current: () => store.get('birthday-theme', 'dark') };
})();
