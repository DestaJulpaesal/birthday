/* ═══════════════════════════════════════════════════════
   LOADING.JS — Animated loading screen with fake progress
   ═══════════════════════════════════════════════════════ */

(function initLoader() {
  const screen  = document.getElementById('loading-screen');
  const barFill = document.getElementById('loader-bar');
  if (!screen) return;

  let progress = 0;
  let done     = false;
  const MIN_DURATION = 1800; // ms — always show for at least this long
  const startTime = performance.now();

  /* ── Animate the progress bar ─────────────────────── */
  function tick() {
    if (done) return;

    const elapsed   = performance.now() - startTime;
    const timeRatio = Math.min(elapsed / MIN_DURATION, 1);

    // Eased progress — starts fast, slows near the end
    const eased = 1 - Math.pow(1 - timeRatio, 3);
    progress = Math.min(eased * 90, 90); // cap at 90 until real load done

    if (barFill) barFill.style.width = progress + '%';

    if (timeRatio < 1) requestAnimationFrame(tick);
    else finishWhenReady();
  }

  requestAnimationFrame(tick);

  /* ── Wait for DOMContentLoaded + minimum time ─────── */
  function finishWhenReady() {
    if (document.readyState === 'complete') {
      complete();
    } else {
      window.addEventListener('load', complete, { once: true });
    }
  }

  /* ── Complete the loading sequence ───────────────────*/
  function complete() {
    if (done) return;
    done = true;

    // Fill to 100%
    if (barFill) {
      barFill.style.transition = 'width 0.3s ease';
      barFill.style.width = '100%';
    }

    setTimeout(() => {
      if (screen) screen.classList.add('hidden');

      // Trigger GSAP intro animations (defined in page-specific JS)
      document.dispatchEvent(new CustomEvent('loaderDone'));

      // Remove from DOM after transition
      setTimeout(() => {
        screen.remove();
      }, 700);
    }, 350);
  }

  /* ── If the page loads super fast, still wait MIN ── */
  if (document.readyState === 'complete') {
    const remaining = MIN_DURATION - (performance.now() - startTime);
    if (remaining > 0) {
      setTimeout(complete, remaining);
    } else {
      complete();
    }
  }
})();
