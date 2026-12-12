// Photographs that fade in and years circled as they come into view ([data-reveal], [data-date]).
// In a story (History, The three Khyentses) the circle follows the scroll instead: it is drawn as the year rises
// to the middle of the screen, and undrawn as it goes on up.
// The page head has already set .li-rv (so photographs never flash before they fade in); __liReady tells it we arrived.
import { root, reduce, canObserve, $$, onScroll, clamp01 } from '../lib/env.js';

export default function reveal() {
  if (reduce || !canObserve) return;
  root.classList.add('li-rv');
  window.__liReady = true;
  const live = $$('.li-story [data-date]');
  const seen = new IntersectionObserver((entries) => entries.forEach((x) => {
    if (!x.isIntersecting) return;
    const n = x.target;
    n.classList.add('on');
    seen.unobserve(n);
    if (n.matches('[data-reveal]')) setTimeout(() => n.classList.add('inked'), 1600);
  }), { rootMargin: '0px 0px -12% 0px' });
  $$('[data-reveal], [data-date]').filter((n) => !live.includes(n)).forEach((n) => seen.observe(n));

  if (!live.length) return;
  live.forEach((n) => n.classList.add('live'));
  onScroll(() => {
    const H = innerHeight;
    live.forEach((n) => {
      const r = n.getBoundingClientRect();
      const t = 1 - (r.top + r.height / 2) / H;                               // 0 at the foot of the screen, 1 at the top
      const d = t < 0.5 ? 1 - clamp01((t - 0.12) / 0.38) : -clamp01((t - 0.5) / 0.38);   // 1 hidden, 0 drawn, -1 undrawn
      n.style.setProperty('--d', d.toFixed(3));
    });
  });
}
