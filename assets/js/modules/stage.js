// The held opening: on wide screens the opening stays still while the first section rises over it like a sheet.
// An opening taller than the screen scrolls until its foot is in view, and only then holds.
import { reduce, $$ } from '../lib/env.js';

export default function stage() {
  const holds = $$('.li-stage>.li-hold');
  if (!holds.length) return;
  const head = document.querySelector('.head');
  const place = () => {
    const wide = matchMedia('(min-width: 901px)').matches && !reduce, hh = head ? head.offsetHeight : 72;
    holds.forEach((h) => { h.style.top = wide ? Math.min(hh, innerHeight - h.offsetHeight) + 'px' : ''; });
  };
  place();
  addEventListener('resize', place);
  addEventListener('load', place);
}
