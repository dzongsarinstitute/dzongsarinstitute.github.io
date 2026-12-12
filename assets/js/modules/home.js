// The homepage: two scroll scenes, without any library. With reduced motion, or without this script, the page is
// complete and still (Walking in is then a stack of full-screen places that slide over each other, in CSS).
// The held opening is stage.js; the history line is route.js; the campus ring and photographs are reveal.js.
import { reduce, $$, esc, onScroll, clamp01 } from '../lib/env.js';

export default function home() {
  if (!document.querySelector('.li-hero') || reduce) return;
  aimWords();
  walkIn();
}

// The aim: read word by word as it is scrolled
function aimWords() {
  const statement = document.querySelector('.li-aim-home .li-statement');
  if (!statement) return;
  Array.from(statement.children).forEach((part) => {
    part.innerHTML = part.textContent.trim().split(/\s+/).map((w) => '<span class="w">' + esc(w) + '</span>').join(' ');
  });
  const words = statement.querySelectorAll('.w');
  onScroll(() => {
    const r = statement.getBoundingClientRect(), H = innerHeight;
    const n = Math.round(clamp01((H * 0.8 - r.top) / (r.height + H * 0.35)) * words.length);
    for (let i = 0; i < words.length; i++) words[i].classList.toggle('lit', i < n);
  });
}

// Walking in, on wide screens: one pinned stage; each place opens out from its centre and the camera settles
function walkIn() {
  $$('[data-walkin]').forEach((sec) => {
    const pics = $$('.li-walk-pic', sec), chs = $$('.li-walk-ch', sec), pills = $$('.li-pill', sec);
    const stage = sec.querySelector('.li-walk-stage'), N = pics.length;
    const wide = matchMedia('(min-width: 901px)');
    sec.style.setProperty('--n', N);
    let cur = -1;
    const show = (i) => {
      if (i === cur) return;
      cur = i;
      chs.forEach((c, j) => c.classList.toggle('on', j === i));
      pills.forEach((p, j) => { p.classList.toggle('on', j === i); p.setAttribute('aria-current', j === i ? 'true' : 'false'); });
    };
    const reset = () => pics.forEach((pic) => {   // back to the phone stack: drop what the wide stage set
      pic.classList.toggle('full', false);
      pic.style.cssText = pic.style.cssText.replace(/(--m|transform|visibility):[^;]*;?/g, '');
    });
    onScroll(() => {
      sec.classList.toggle('js', wide.matches);
      if (!wide.matches) { if (cur !== -1) reset(); cur = -1; return; }
      const r = sec.getBoundingClientRect(), H = stage.offsetHeight, travel = sec.offsetHeight - H;
      const diag = Math.hypot(stage.offsetWidth, H) * 2.2;                               // a circle this wide covers the stage
      const enter = clamp01((innerHeight - r.top) / innerHeight);                         // the first place opens as the walk arrives
      const c = clamp01(-r.top / Math.max(1, travel)) * (N - 1);
      pics.forEach((pic, i) => {
        const tt = c - i;                                                                 // < 0 still to come; 0..1 here; > 1 passed
        const m = i === 0 ? enter : clamp01((tt + 0.45) / 0.45);                         // opens over the last 45% before its turn
        pic.classList.toggle('full', m >= 1);
        pic.style.setProperty('--m', (m >= 1 ? 0 : Math.pow(m, 1.6) * diag).toFixed(1));
        pic.style.transform = 'scale(' + (1.08 - 0.08 * Math.min(1, m) + 0.1 * clamp01(tt)).toFixed(4) + ')';
        pic.style.visibility = m <= 0 ? 'hidden' : 'visible';
      });
      show(Math.max(0, Math.min(N - 1, Math.round(c))));
    });
    pills.forEach((b, i) => b.addEventListener('click', () => {
      const top = sec.getBoundingClientRect().top + scrollY, travel = sec.offsetHeight - stage.offsetHeight;
      scrollTo({ top: top + (travel * i) / (N - 1) + 2, behavior: 'smooth' });
    }));
  });
}
