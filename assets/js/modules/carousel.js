// Overlapping carousels (Life at Dzongsar): arrows, keys, swipe, or a click on a neighbour. Nothing moves by itself.
import { $$ } from '../lib/env.js';

export default function carousel() {
  $$('[data-car]').forEach((car) => {
    const sec = car.closest('.car-sec'), slides = $$('.car-slide', car), N = slides.length;
    const cap = sec.querySelector('.car-cap'), num = sec.querySelector('.car-n b');
    const prev = sec.querySelector('.car-prev'), next = sec.querySelector('.car-next');
    let cur = 0;
    car.classList.add('car-on');
    function place() {
      const narrow = car.clientWidth < 700, step = narrow ? 64 : 40, sc = narrow ? 0.78 : 0.66, lift = [0, -7, 5, -4];
      slides.forEach((s, i) => {
        const d = i - cur, a = Math.abs(d), side = d < 0 ? -1 : 1;
        const x = d === 0 ? 0 : side * (step + (a - 1) * (narrow ? 40 : 24));
        const y = d === 0 ? 0 : lift[Math.min(a, 3)] * (side < 0 ? -1 : 1);
        const k = d === 0 ? 1 : Math.max(0.5, sc - (a - 1) * 0.1);
        s.style.transform = `translate(-50%,0) translate(${x}%,${y}%) scale(${k})`;
        s.style.zIndex = 10 - a;
        s.style.opacity = a > 2 ? 0 : 1;
        s.classList.toggle('on', d === 0);
        s.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
      });
      cap.textContent = slides[cur].querySelector('figcaption').textContent;
      num.textContent = String(cur + 1).padStart(2, '0');
      prev.disabled = cur === 0;
      next.disabled = cur === N - 1;
    }
    const go = (i) => { cur = Math.max(0, Math.min(N - 1, i)); place(); };
    prev.addEventListener('click', () => go(cur - 1));
    next.addEventListener('click', () => go(cur + 1));
    car.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
    });
    let sx = null, moved = false;
    car.addEventListener('pointerdown', (e) => { sx = e.clientX; moved = false; });
    car.addEventListener('pointermove', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 10) moved = true; });
    car.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      sx = null;
      if (moved && Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); return; }
      const s = e.target.closest('.car-slide');
      if (s && !s.classList.contains('on')) go(+s.dataset.i);
    });
    car.addEventListener('pointercancel', () => { sx = null; });
    addEventListener('resize', place);
    place();
  });
}
