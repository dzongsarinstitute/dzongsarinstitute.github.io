// Header: dropdown menus, the language list, the full-screen menu and search panels (focus kept inside,
// Escape closes, focus returns to the button), the menu photograph that follows the pointer,
// and the header's height for the sticky openings (--li-headh).
import { root, $$ } from '../lib/env.js';

export default function header() {
  const head = document.querySelector('.head');
  const setHeadHeight = () => head && root.style.setProperty('--li-headh', head.offsetHeight + 'px');
  setHeadHeight();
  addEventListener('resize', setHeadHeight);

  // Dropdowns: open on hover where there is a mouse, on click otherwise
  const dds = $$('.dd-wrap');
  const closeDDs = (except) => dds.forEach((x) => {
    if (x !== except) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); }
  });
  const hover = matchMedia('(hover:hover)').matches;
  dds.forEach((dd) => {
    const b = dd.querySelector('button');
    let timer = null;
    const set = (open) => { closeDDs(dd); dd.classList.toggle('open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    b.addEventListener('click', () => (hover ? set(true) : set(!dd.classList.contains('open'))));
    if (hover) {
      dd.addEventListener('mouseenter', () => { clearTimeout(timer); set(true); });
      dd.addEventListener('mouseleave', () => { clearTimeout(timer); timer = setTimeout(() => set(false), 350); });
    }
  });

  // Language list
  const lang = document.querySelector('.lang');
  if (lang) {
    const lb = lang.querySelector('button');
    lb.addEventListener('click', () => {
      const open = !lang.classList.contains('open');
      lang.classList.toggle('open', open);
      lb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dd-wrap')) closeDDs(null);
    if (lang && !e.target.closest('.lang')) lang.classList.remove('open');
  });

  // Panels (menu, search)
  let openPanel = null, opener = null;
  function setPanel(p, open, btn) {
    if (!p) return;
    if (open) {
      const r = btn.getBoundingClientRect();
      p.style.setProperty('--px', r.left + r.width / 2 + 'px');
      p.style.setProperty('--py', r.top + r.height / 2 + 'px');
      openPanel = p; opener = btn;
    }
    p.classList.toggle('open', open);
    p.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';   // the home page's smooth scrolling pauses with it
    if (btn && btn.id === 'menuBtn') btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) setTimeout(() => { const f = p.querySelector('input') || p.querySelector('.close'); if (f) f.focus(); }, 80);
    else { openPanel = null; if (opener) opener.focus(); }
  }
  const menuBtn = document.getElementById('menuBtn'), searchBtn = document.getElementById('searchBtn');
  const menuPanel = document.getElementById('menuPanel'), searchPanel = document.getElementById('searchPanel');
  if (menuBtn) menuBtn.addEventListener('click', () => setPanel(menuPanel, true, menuBtn));
  if (searchBtn) searchBtn.addEventListener('click', () => setPanel(searchPanel, true, searchBtn));
  // phones: search lives inside the menu; it closes the menu and opens the search
  const mSearch = document.getElementById('mSearch');
  if (mSearch) mSearch.addEventListener('click', () => { setPanel(menuPanel, false); setPanel(searchPanel, true, menuBtn); });
  $$('[data-close]').forEach((c) => c.addEventListener('click', () => setPanel(c.closest('.panel'), false)));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (openPanel) setPanel(openPanel, false);
    closeDDs(null);
    if (lang) lang.classList.remove('open');
  });
  $$('.panel').forEach((p) => {
    p.setAttribute('aria-modal', 'true');
    p.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const f = $$('a[href],button,input,[tabindex]:not([tabindex="-1"])', p).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
  });

  // Menu: the photograph changes with the destination under the pointer or focus
  const mpi = document.querySelector('.mp-pic img');
  if (mpi) $$('[data-mi]').forEach((a) => {
    const show = () => {
      if (mpi.getAttribute('src') === a.dataset.mi) return;
      mpi.classList.add('swap');
      setTimeout(() => { mpi.src = a.dataset.mi; mpi.classList.remove('swap'); }, 200);
    };
    a.addEventListener('mouseenter', show);
    a.addEventListener('focus', show);
  });
}
