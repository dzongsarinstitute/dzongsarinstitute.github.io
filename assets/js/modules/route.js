// Reading aids that follow the scroll: the chapter route at the left of a story ([data-route]) and, on phones, its
// row of chapter chips; and the line down a timeline whose years fill as it passes ([data-inkline]).
import { $$, onScroll } from '../lib/env.js';

export default function route() {
  $$('[data-route]').forEach((nav) => {
    const links = $$('a[data-chap]', nav), rail = nav.querySelector('.li-rail'), fill = nav.querySelector('.li-fill');
    const chips = $$('.li-chips a[data-chap]', nav.closest('.li-story') || document);
    const chaps = links.map((a) => document.getElementById(a.dataset.chap));
    if (!chaps.length || chaps.some((c) => !c)) return;
    const end = chaps[chaps.length - 1].parentNode;
    onScroll(() => {
      const line = innerHeight * 0.35, rr = rail.getBoundingClientRect(), H = rr.height;
      const stops = links.map((a) => (a.getBoundingClientRect().top + 8 - rr.top) / H).concat([1]);
      const tops = chaps.map((c) => c.getBoundingClientRect().top).concat([end.getBoundingClientRect().bottom]);
      let cur = -1, p = 0;
      for (let i = 0; i < chaps.length; i++) {
        if (tops[i] <= line) { cur = i; p = stops[i] + (stops[i + 1] - stops[i]) * Math.min(1, (line - tops[i]) / (tops[i + 1] - tops[i])); }
      }
      fill.style.setProperty('--p', Math.max(0, p).toFixed(4));
      links.forEach((a, i) => { a.classList.toggle('past', i < cur); if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      chips.forEach((a, i) => { if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    });
  });

  $$('[data-inkline]').forEach((w) => {
    const fill = w.querySelector('.li-fill'), rail = w.querySelector('.li-rail'), items = $$('li', w);
    onScroll(() => {
      const line = innerHeight * 0.6, rr = rail.getBoundingClientRect();
      fill.style.setProperty('--p', Math.max(0, Math.min(1, (line - rr.top) / rr.height)).toFixed(4));
      items.forEach((li) => li.classList.toggle('past', li.getBoundingClientRect().top + 22 <= line));
    });
  });
}
