/* ═══════════════════════════════════════════════════════
   UTILS.JS — Shared helper functions used across pages
   ═══════════════════════════════════════════════════════ */

/**
 * Safely query a DOM element; returns null (not undefined) on miss.
 * @param {string} selector
 * @param {Element} [context=document]
 */
function qs(selector, context = document) {
  return context.querySelector(selector);
}

/**
 * Query all matching elements as a real Array.
 */
function qsa(selector, context = document) {
  return Array.from(context.querySelectorAll(selector));
}

/**
 * Add one or more event listeners with optional cleanup.
 * Returns a cleanup function.
 */
function on(el, events, handler, opts) {
  if (!el) return () => {};
  events.split(' ').forEach(ev => el.addEventListener(ev, handler, opts));
  return () => events.split(' ').forEach(ev => el.removeEventListener(ev, handler, opts));
}

/**
 * Clamp a number between min and max.
 */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Lerp (linear interpolation) between a and b by t.
 */
function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Generate a random number between min and max.
 */
function rand(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Debounce a function call.
 */
function debounce(fn, delay = 150) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Throttle a function call.
 */
function throttle(fn, limit = 100) {
  let inThrottle = false;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Format seconds as M:SS
 */
function formatTime(seconds) {
  if (!isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

/**
 * Pad a number with leading zero.
 */
function pad2(n) {
  return String(n).padStart(2, '0');
}

/**
 * Get current scroll progress as 0-1.
 */
function getScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  return docHeight <= 0 ? 0 : clamp(scrollTop / docHeight, 0, 1);
}

/**
 * Check if an element is in the viewport.
 */
function inViewport(el, threshold = 0.2) {
  const rect = el.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  return rect.top < windowHeight * (1 - threshold) && rect.bottom > 0;
}

/**
 * Pick a random item from an array.
 */
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Shuffle an array (Fisher-Yates).
 */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Create a DOM element with optional attrs and children.
 */
function createElement(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'className') el.className = v;
    else if (k === 'innerHTML') el.innerHTML = v;
    else if (k === 'textContent') el.textContent = v;
    else el.setAttribute(k, v);
  });
  children.forEach(child => {
    if (typeof child === 'string') el.appendChild(document.createTextNode(child));
    else if (child instanceof Node) el.appendChild(child);
  });
  return el;
}

/**
 * Dispatch a custom event on an element.
 */
function dispatch(el, name, detail = {}) {
  el.dispatchEvent(new CustomEvent(name, { detail, bubbles: true }));
}

/**
 * Simple cookie helpers.
 */
const cookie = {
  set(name, value, days = 365) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)};expires=${expires};path=/`;
  },
  get(name) {
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : null;
  },
  remove(name) {
    this.set(name, '', -1);
  }
};

/**
 * localStorage wrapper with JSON support.
 */
const store = {
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v !== null ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  }
};

// Export to window for use across scripts
window.utils = {
  qs, qsa, on, clamp, lerp, rand, debounce, throttle,
  formatTime, pad2, getScrollProgress, inViewport,
  pickRandom, shuffle, createElement, dispatch, cookie, store
};
