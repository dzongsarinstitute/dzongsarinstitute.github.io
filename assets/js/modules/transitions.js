// Moving between pages. Browsers with cross-document view transitions carry the clicked photograph into the next
// page's opening (see css/base/motion.css); others get a short fade. Pages always open at the top or at their #anchor.
import { reduce, canObserve, $$ } from '../lib/env.js';

export default function transitions() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) scrollTo(0, 0);

  const internal = (a, e) => {
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || a.target || a.hasAttribute('download')) return null;
    let u;
    try { u = new URL(a.href, location.href); } catch (_) { return null; }
    if (u.origin !== location.origin || u.pathname === location.pathname || /\.(pdf|jpe?g|png|webp|zip)$/i.test(u.pathname)) return null;
    return u;
  };

  if ('CSSViewTransitionRule' in window) {
    // only one photograph may carry the name: this page's opening lets go, the clicked one takes it
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!internal(a, e)) return;
      const card = a.closest('.li-pane,.li-post,.li-prog');
      const im = a.querySelector('img') || (card && card.querySelector('img')) || (a.closest('.mpanel') ? document.querySelector('.mp-pic img') : null);
      if (!im) return;
      $$('.li-hold .li-frame img,.li-scene-pic img').forEach((h) => { if (h !== im) h.style.viewTransitionName = 'none'; });
      im.style.viewTransitionName = 'hero';
    }, true);
    addEventListener('pageshow', () => $$('[style*="view-transition-name"]').forEach((x) => { x.style.viewTransitionName = ''; }));
  } else if (!reduce && canObserve) {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]'), u = internal(a, e);
      if (!u) return;
      e.preventDefault();
      document.body.classList.add('leaving');
      setTimeout(() => { location.href = u.href; }, 260);
    });
    addEventListener('pageshow', (ev) => { if (ev.persisted) document.body.classList.remove('leaving'); });
  }
}
