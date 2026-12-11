// The lamp: in the dark maroon sections a warm light follows the pointer and cards catch it on their edges.
// Still on phones, with reduced motion, and where the section says data-still.
import { reduce, fine, $$ } from '../lib/env.js';

export default function lamp() {
  $$('[data-lamp]').forEach((sec) => {
    const cards = $$('.li-card', sec);
    let tx = 0.5, ty = 0.4, x = 0.5, y = 0.4, bx = 0.5, by = 0.35, running = false;
    function paint() {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      // the broad field follows at a distance and only part of the way, so the room shifts while the highlight leads
      const btx = 0.5 + (tx - 0.5) * 0.55, bty = 0.35 + (ty - 0.4) * 0.45;
      bx += (btx - bx) * 0.05; by += (bty - by) * 0.05;
      const W = sec.clientWidth, H = sec.clientHeight, px = x * W, py = y * H;
      sec.style.setProperty('--lx', px + 'px'); sec.style.setProperty('--ly', py + 'px');
      sec.style.setProperty('--bx', bx * W + 'px'); sec.style.setProperty('--by', by * H + 'px');
      const sr = sec.getBoundingClientRect();
      cards.forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--cx', sr.left + px - r.left + 'px');
        c.style.setProperty('--cy', sr.top + py - r.top + 'px');
      });
      const moving = Math.abs(tx - x) > 0.0005 || Math.abs(ty - y) > 0.0005 || Math.abs(btx - bx) > 0.0005 || Math.abs(bty - by) > 0.0005;
      if (moving) requestAnimationFrame(paint); else running = false;
    }
    const kick = () => { if (!running) { running = true; requestAnimationFrame(paint); } };
    if (reduce || sec.hasAttribute('data-still')) {
      tx = x = bx = +(sec.dataset.lampx || 0.5);
      ty = y = by = +(sec.dataset.lampy || 0.45);
      kick();
      return;
    }
    if (fine) {
      sec.addEventListener('pointermove', (e) => {
        const r = sec.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; kick();
      });
      sec.addEventListener('pointerleave', () => { tx = 0.5; ty = 0.4; kick(); });
      kick();
    } else {
      tx = x = bx = 0.5; ty = y = 0.35; by = 0.32; kick();   // phones: a still lamp, nothing redrawn while scrolling
    }
  });
}
