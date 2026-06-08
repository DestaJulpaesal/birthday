/* ═══════════════════════════════════════════════════════
   COUNTDOWN.JS — Birthday countdown / "hours remaining today"
   ═══════════════════════════════════════════════════════ */

(function initCountdown() {
  const { pad2 } = window.utils;

  /* ══════════════════════════════════════
     ★ CUSTOMISE: Set the birthday date here
     Format: year, monthIndex (0-11), day
     ══════════════════════════════════════ */
  const BIRTHDAY = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
  // ^^ This auto-sets it to TODAY so the counter always works on the demo.
  // To set a real date, replace with e.g.:  new Date(2025, 6, 15)  (July 15)

  const elHours   = document.getElementById('count-hours');
  const elMinutes = document.getElementById('count-minutes');
  const elSeconds = document.getElementById('count-seconds');
  const elCaption = document.getElementById('countdown-caption');

  if (!elHours) return;

  let prevH = null, prevM = null, prevS = null;

  function tick() {
    const now  = new Date();
    const endOfDay = new Date(BIRTHDAY);
    endOfDay.setHours(23, 59, 59, 999);

    const diff = endOfDay - now;

    if (diff <= 0) {
      // Birthday is over or hasn't started yet (next year)
      elHours.textContent   = '00';
      elMinutes.textContent = '00';
      elSeconds.textContent = '00';
      if (elCaption) elCaption.textContent = 'Every day with you is a gift. 🌹';
      return;
    }

    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    // Flip animation on change
    updateNum(elHours,   h, prevH);
    updateNum(elMinutes, m, prevM);
    updateNum(elSeconds, s, prevS);

    prevH = h; prevM = m; prevS = s;

   // Update caption based on time remaining
   if (elCaption) {
    if (h >= 12) elCaption.textContent = 'Hari sepesialmu baru aja dimulai! 🎂';
    else if (h >= 6) elCaption.textContent = 'Enjoy every moment of your birthday! ✨';
    else if (h >= 2) elCaption.textContent = 'Manfaatin sisa hari ulang tahunmu ini sebaik mungkin ya! 🌹';
    else if (h >= 1) elCaption.textContent = 'Satu jam terakhir di hari sempurnamu! 💫';
    else if (m >= 10) elCaption.textContent = 'Almost time — nikmati setiap menit yang tersisa! 🕯';
    else elCaption.textContent = 'Menit-menit terakhir di hari sepesialmu! 🌙';
  }
}

  function updateNum(el, newVal, oldVal) {
    if (!el) return;
    const str = pad2(newVal);
    if (str !== el.textContent) {
      el.textContent = str;
      el.classList.remove('flip');
      void el.offsetWidth; // reflow to restart animation
      el.classList.add('flip');
    }
  }

  // Tick immediately, then every second
  tick();
  const interval = setInterval(tick, 1000);

  // Pause when hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(interval);
    else setInterval(tick, 1000);
  });
})();
