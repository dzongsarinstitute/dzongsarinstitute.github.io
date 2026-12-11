// Photographs revealed by a line of ink, and years circled in ink, as they come into view ([data-reveal], [data-date]).
// The page head has already set .li-rv (so photographs never flash before the ink); __liReady tells it we arrived.
import { root, reduce, canObserve, $$ } from '../lib/env.js';

export default function reveal() {
  if (reduce || !canObserve) return;
  root.classList.add('li-rv');
  window.__liReady = true;
  const seen = new IntersectionObserver((entries) => entries.forEach((x) => {
    if (!x.isIntersecting) return;
    const n = x.target;
    n.classList.add('on');
    seen.unobserve(n);
    if (n.matches('[data-reveal]')) setTimeout(() => n.classList.add('inked'), 1600);
  }), { rootMargin: '0px 0px -12% 0px' });
  $$('[data-reveal], [data-date]').forEach((n) => seen.observe(n));
}
