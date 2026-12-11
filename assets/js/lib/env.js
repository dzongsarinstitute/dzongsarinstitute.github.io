// Shared helpers for every module. Bundled by Hugo (js.Build); no npm, no build step of our own.
export const root = document.documentElement;
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
export const canObserve = 'IntersectionObserver' in window;
export const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Interface strings in the page's language, written into the page by layouts/_partials/scripts.html.
let strings = null;
export function t(key, vals = {}) {
  if (!strings) {
    const el = document.getElementById('dz-i18n');
    strings = el ? JSON.parse(el.textContent) : {};
  }
  return String(strings[key] || '').replace(/\{(\w+)\}/g, (m, k) => (k in vals ? vals[k] : m));
}

// One scroll/resize loop for everything that follows the scroll.
const scrollers = [];
let ticking = false;
function run() { ticking = false; scrollers.forEach((f) => f()); }
export function onScroll(f) {
  if (!scrollers.length) {
    const kick = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
  }
  scrollers.push(f);
  f();
}
