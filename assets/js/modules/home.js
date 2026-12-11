// The homepage scenes ("Lamp and ink"). With GSAP + ScrollTrigger (loaded on the homepage only) the sections move with
// the scroll; without them, or with reduced motion, the page is complete and still. One easing for everything.
import { root, reduce, fine, $$, esc, t } from '../lib/env.js';

const SVGNS = 'http://www.w3.org/2000/svg';
const EASE = 'expo.out';   // close to cubic-bezier(.22,1,.36,1), the page's one easing
function el(tag, attrs, parent) {
  const n = document.createElementNS(SVGNS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}

export default function home() {
  const gs = window.gsap, ST = window.ScrollTrigger;
  const motion = !reduce && !!gs && !!ST;
  const head = document.querySelector('.head');

  if (motion) {
    gs.registerPlugin(ST);
    root.classList.add('li-js');
    // Smooth scrolling: one gentle glide, driven by the same clock as every animation
    if (window.Lenis) {
      const lenis = new window.Lenis({ lerp: 0.16, smoothWheel: true, wheelMultiplier: 1.1 });
      window.__lenis = lenis;
      lenis.on('scroll', ST.update);
      gs.ticker.add((time) => lenis.raf(time * 1000));
      gs.ticker.lagSmoothing(0);
      // the menu locks the page by hiding overflow; the glide stops with it
      new MutationObserver(() => (document.body.style.overflow === 'hidden' ? lenis.stop() : lenis.start()))
        .observe(document.body, { attributes: true, attributeFilter: ['style'] });
    }
    // the opening is simply there; only the sections further down arrive as they are reached
    $$('.li-map .wrap, .li-journey .wrap, .li-progs .wrap, .li-prayer .wrap').forEach((n) => n.classList.add('li-rise'));
    ST.batch('.li-rise', { start: 'top 92%', once: true, onEnter: (b) => gs.to(b, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', overwrite: true }) });
  }

  // The opening scene holds still while the aim rises over it like a sheet
  const scene = document.querySelector('.li-scene:not(.li-scene-inner)');
  if (scene && motion) {
    const pic = scene.querySelector('.li-scene-pic'), shade = scene.querySelector('.li-scene-shade'), panel = scene.querySelector('.li-panel');
    const aimSheet = document.querySelector('.li-stage .li-aim');
    gs.from(pic.querySelector('img'), { scale: 1.08, duration: 1.6, ease: EASE });
    gs.from(panel, { y: 26, opacity: 0, duration: 0.85, delay: 0.15, ease: EASE });
    ST.matchMedia({
      '(min-width: 901px)': () => {
        const tl = gs.timeline({ scrollTrigger: { trigger: aimSheet, start: 'top bottom', end: () => 'top ' + (head ? head.offsetHeight : 72) + 'px', scrub: 0.6, invalidateOnRefresh: true } });
        tl.fromTo(pic, { scale: 1.05 }, { scale: 1, ease: 'none' }, 0)
          .fromTo(shade, { opacity: 0 }, { opacity: 1, ease: 'none' }, 0)
          .fromTo(panel, { y: 0 }, { y: -56, ease: 'none' }, 0);
      },
    });
  }

  // The ink underline in the opening
  const ink = document.querySelector('[data-ink]');
  if (ink) setTimeout(() => ink.classList.add('on'), motion ? 900 : 0);

  // The far view: an ink ring around the campus; the photograph answers the pointer
  $$('[data-far]').forEach((fig) => {
    const im = fig.querySelector('img'), ring = fig.querySelector('.li-ring'), note = fig.querySelector('.li-note');
    const fx = parseFloat(getComputedStyle(fig).getPropertyValue('--fx')), fy = parseFloat(getComputedStyle(fig).getPropertyValue('--fy'));
    function place() {
      const W = im.clientWidth, H = im.clientHeight, w = im.naturalWidth, h = im.naturalHeight;
      if (!w) return;
      const k = Math.max(W / w, H / h), dw = w * k, dh = h * k, op = getComputedStyle(im).objectPosition.split(' ');
      const x = im.offsetLeft + ((W - dw) * parseFloat(op[0])) / 100 + fx * dw, y = im.offsetTop + ((H - dh) * parseFloat(op[1])) / 100 + fy * dh;
      // centre the ring on the campus with left/top, so the pointer movement (a transform) cannot shift it off
      const rb = ring.getBoundingClientRect(), rw = rb.width, rh = rb.height;
      ring.style.left = x - rw / 2 + 'px'; ring.style.top = y - rh / 2 + 'px';
      const right = x + 140 < fig.clientWidth - 200;
      note.style.left = (right ? x + rw * 0.55 : x - rw * 0.55 - 190) + 'px'; note.style.top = y - rh * 1.1 + 'px';
    }
    if (im.complete) place(); else im.addEventListener('load', place);
    addEventListener('resize', place);
    const show = () => fig.classList.add('on');
    if (!motion) { show(); return; }
    // the framed picture opens to the full width as it comes in; the ring is drawn once it is open
    ST.matchMedia({ '(min-width: 901px)': () => {
      gs.fromTo(fig, { clipPath: 'inset(8% 7% 8% 7% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: fig, start: 'top 95%', end: 'top 25%', scrub: 0.6 } });
    } });
    ST.create({ trigger: fig, start: 'top 30%', once: true, onEnter: show });
    if (fine) {
      const qx = gs.quickTo(im, 'x', { duration: 1.2, ease: EASE }), qy = gs.quickTo(im, 'y', { duration: 1.2, ease: EASE });
      const qrx = gs.quickTo([ring, note], 'x', { duration: 1.2, ease: EASE }), qry = gs.quickTo([ring, note], 'y', { duration: 1.2, ease: EASE });
      fig.addEventListener('pointermove', (e) => {
        const r = fig.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
        qx(-dx * 26); qy(-dy * 18); qrx(-dx * 26); qry(-dy * 18);
      });
      fig.addEventListener('pointerleave', () => { qx(0); qy(0); qrx(0); qry(0); });
    }
  });

  // The aim: read word by word as it is scrolled
  const statement = document.querySelector('.li-statement');
  if (statement && motion && document.querySelector('.li-scene:not(.li-scene-inner)')) {
    Array.from(statement.children).forEach((part) => {
      part.innerHTML = part.textContent.trim().split(/\s+/).map((w) => '<span class="w">' + esc(w) + '</span>').join(' ');
    });
    const words = statement.querySelectorAll('.w');
    ST.create({ trigger: statement, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: (s) => {
      const n = Math.round(s.progress * words.length);
      for (let i = 0; i < words.length; i++) words[i].classList.toggle('lit', i < n);
    } });
  }

  $$('[data-ring]').forEach((fig) => ring(fig, motion, gs, ST));
  $$('[data-curve]').forEach((fig) => curve(fig, motion, ST));
  tabs();
  sky(head);
  walkIn();
}

// The ink ring: six subjects around one centre; each text a dot on its arc; ink circles the chosen subject
function ring(fig, motion, gs, ST) {
  const data = JSON.parse(fig.dataset.ring), svg = fig.querySelector('svg'), sec = fig.closest('section');
  const list = sec.querySelector('.li-subjects'), panel = sec.querySelector('.li-texts');
  const C = 500, R = 300, SPAN = 60, N = data.length;
  const pol = (r, deg) => { const a = ((deg - 90) * Math.PI) / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  const defs = el('defs', {}, svg), pat = el('pattern', { id: 'li-hatch', width: 9, height: 9, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
  el('rect', { width: 9, height: 9, fill: 'rgba(255,102,63,.03)' }, pat);
  el('line', { x1: 0, y1: 0, x2: 0, y2: 9, stroke: 'rgba(255,102,63,.2)', 'stroke-width': 1.4 }, pat);
  // the track: a fine dotted circle, and a tick between subjects
  el('circle', { class: 'track', cx: C, cy: C, r: R }, svg);
  el('circle', { class: 'track inner', cx: C, cy: C, r: R - 120 }, svg);
  for (let i = 0; i < N; i++) { const p1 = pol(R - 26, i * SPAN), p2 = pol(R + 26, i * SPAN); el('line', { class: 'tick', x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1] }, svg); }
  // the ink loop: drawn once around the top of the ring, then turned to the chosen subject
  const loopG = el('g', { class: 'loop' }, svg);
  {
    const half = SPAN / 2 - 3, ro = R + 54, ri = R - 54, steps = 18, f = (n) => n.toFixed(1);
    let d = '', a, p;
    for (let k = 0; k <= steps; k++) { a = -half + (2 * half * k) / steps; p = pol(ro + 4 * Math.sin(k * 1.7), a); d += (k ? ' L' : 'M') + f(p[0]) + ' ' + f(p[1]); }
    p = pol(R, half + 4); d += ' Q' + f(pol(ro + 10, half + 6)[0]) + ' ' + f(pol(ro + 10, half + 6)[1]) + ' ' + f(p[0]) + ' ' + f(p[1]);
    d += ' Q' + f(pol(ri - 10, half + 6)[0]) + ' ' + f(pol(ri - 10, half + 6)[1]) + ' ' + f(pol(ri, half)[0]) + ' ' + f(pol(ri, half)[1]);
    for (let k = steps; k >= 0; k--) { a = -half + (2 * half * k) / steps; p = pol(ri + 4 * Math.sin(k * 2.1 + 1), a); d += ' L' + f(p[0]) + ' ' + f(p[1]); }
    p = pol(R, -half - 4); d += ' Q' + f(pol(ri - 10, -half - 6)[0]) + ' ' + f(pol(ri - 10, -half - 6)[1]) + ' ' + f(p[0]) + ' ' + f(p[1]);
    d += ' Q' + f(pol(ro + 10, -half - 6)[0]) + ' ' + f(pol(ro + 10, -half - 6)[1]) + ' ' + f(pol(ro, -half)[0]) + ' ' + f(pol(ro, -half)[1]) + 'Z';
    el('path', { class: 'blob', d }, loopG);
  }
  const layer = el('g', {}, svg);
  const arcs = data.map((s, i) => {
    const mid = i * SPAN + SPAN / 2, n = s.texts.length, g = el('g', { class: 'arc', 'data-i': i, style: 'cursor:pointer' }, layer);
    // a wide invisible band makes the whole arc easy to click
    const a0 = pol(R, i * SPAN + 4), a1 = pol(R, (i + 1) * SPAN - 4);
    el('path', { class: 'hit', d: 'M' + a0[0] + ' ' + a0[1] + ' A' + R + ' ' + R + ' 0 0 1 ' + a1[0] + ' ' + a1[1] }, g);
    for (let j = 0; j < n; j++) {
      const p = pol(R, mid + (n === 1 ? 0 : (j - (n - 1) / 2) * Math.min(13, 40 / (n - 1))));
      el('circle', { class: 'dot-ring', cx: p[0], cy: p[1], r: 25 }, g);
      el('circle', { class: 'dot', cx: p[0], cy: p[1], r: 16 }, g);
      el('text', { class: 'dot-n', x: p[0], y: p[1] + 5 }, g).textContent = j + 1;
    }
    const lp = pol(R + 112, mid);
    el('text', { class: 'cl-name', x: lp[0], y: lp[1] }, g).textContent = s.bo;
    el('text', { class: 'cl-en', x: lp[0], y: lp[1] + 30 }, g).textContent = s.en;
    g.addEventListener('click', () => select(i, true));
    return { g, mid };
  });
  // the centre: the chosen subject, in Tibetan and in the page's language
  const ctrBo = el('text', { class: 'ctr-bo', x: C, y: C - 6 }, svg), ctrEn = el('text', { class: 'ctr-en', x: C, y: C + 48 }, svg), ctrN = el('text', { class: 'ctr-n', x: C, y: C + 86 }, svg);
  list.innerHTML = data.map((s, i) => '<button type="button" class="li-subj" role="tab" aria-selected="false" data-i="' + i + '"><span class="li-mono">0' + (i + 1) + '</span><b>' + esc(s.en) + '</b></button>').join('');
  const btns = Array.from(list.children);
  let cur = -1, rot = 0;
  function select(i, user) {
    if (i === cur) return;
    const s = data[i], delta = (((arcs[i].mid - rot) % 360) + 540) % 360 - 180;   // turn the shortest way round
    rot += delta; cur = i;
    btns.forEach((b, j) => b.setAttribute('aria-selected', j === i ? 'true' : 'false'));
    arcs.forEach((a, j) => a.g.querySelectorAll('.dot,.dot-ring,.cl-name,.cl-en').forEach((n) => n.classList.toggle('on', j === i)));
    if (motion && user) gs.to(loopG, { rotation: rot, svgOrigin: C + ' ' + C, duration: 0.6, ease: 'power3.out', overwrite: true });
    else loopG.setAttribute('transform', 'rotate(' + rot + ' ' + C + ' ' + C + ')');
    ctrBo.textContent = s.bo; ctrEn.textContent = s.en;
    ctrN.textContent = t(s.texts.length === 1 ? 'texts1' : 'textsN', { n: s.texts.length });
    if (motion && user) gs.fromTo([ctrBo, ctrEn, ctrN], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.32, ease: EASE, stagger: 0.04, overwrite: true });
    panel.innerHTML = '<h3 class="li-chosen">' + esc(s.en) + '</h3><ol class="in">' + s.texts.map((x, j) => '<li><span class="li-mono">' + (j + 1) + '</span><span><b>' + esc(x.t) + '</b>' + (x.a ? '<span class="a">' + esc(x.a) + '</span>' : '') + '</span></li>').join('') + '</ol>';
  }
  btns.forEach((b, i) => {
    b.addEventListener('click', () => select(i, true));
    b.addEventListener('keydown', (e) => {
      const k = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!k) return;
      e.preventDefault();
      const n = (i + k + btns.length) % btns.length;
      btns[n].focus(); select(n, true);
    });
  });
  select(0, false);
  // the ink thread comes down out of the aim, reaches the top of the ring and goes once round it;
  // when the circle closes, the six subjects take their places
  if (motion && innerWidth > 900) {
    fig.classList.add('has-thread', 'assembling');
    const thread = el('path', { class: 'thread', pathLength: 1 }, svg);
    svg.insertBefore(thread, svg.firstChild.nextSibling);
    let assembled = false;
    const drawThread = () => {
      const k = 1000 / svg.getBoundingClientRect().width, up = (svg.getBoundingClientRect().top - sec.getBoundingClientRect().top + 150) * k;
      thread.setAttribute('d', 'M' + C + ' ' + (-up).toFixed(1) + ' L' + C + ' ' + (C - R) + ' A' + R + ' ' + R + ' 0 1 1 ' + (C - 0.1) + ' ' + (C - R) + ' Z');
    };
    drawThread();
    addEventListener('resize', drawThread);
    const assemble = () => {
      if (assembled) return;
      assembled = true;
      fig.classList.remove('assembling');
      gs.from(arcs.map((a) => a.g), { opacity: 0, duration: 0.5, ease: EASE, stagger: 0.07 });
      gs.from(svg.querySelectorAll('.tick'), { opacity: 0, duration: 0.5, ease: EASE, stagger: 0.07 });
      gs.from([loopG, ctrBo, ctrEn, ctrN], { opacity: 0, duration: 0.7, delay: 0.42, ease: EASE });
    };
    ST.create({ trigger: sec, start: 'top 92%', endTrigger: svg, end: 'center 58%', scrub: 0.5, invalidateOnRefresh: true,
      onUpdate: (st) => { thread.style.strokeDashoffset = (1 - st.progress).toFixed(4); if (st.progress > 0.97) assemble(); },
      onRefresh: (st) => { if (st.progress > 0.97) assemble(); } });
  }
}

// The journey: the road is drawn as the page is read; ink circles Chauntra
function curve(fig, motion, ST) {
  const yrs = JSON.parse(fig.dataset.curve), svg = fig.querySelector('svg'), n = yrs.length, here = 3;
  const rise = [250, 214, 262, 196, 232];   // a path that wanders, like a journey on a map, not a chart
  const pts = yrs.map((y, i) => [90 + i * (820 / (n - 1)), rise[i] !== undefined ? rise[i] : 370 - i * 72]);
  let d = 'M' + pts[0][0] + ' ' + pts[0][1];
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6) + ' ' + (p2[0] - (p3[0] - p1[0]) / 6) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6) + ' ' + p2[0] + ' ' + p2[1];
  }
  el('path', { class: 'road-ghost', d }, svg);
  const road = el('path', { class: 'road', d, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': motion ? 1 : 0 }, svg);
  const stops = pts.map((p, i) => {
    const g = el('g', { opacity: motion ? 0 : 1 }, svg);
    el('circle', { class: 'stop' + (i === here ? ' here' : ''), cx: p[0], cy: p[1], r: 8 }, g);
    el('text', { class: 'yr', x: p[0], y: p[1] - 26, 'text-anchor': 'middle' }, g).textContent = yrs[i][0];
    el('text', { class: 'pl', x: p[0], y: p[1] + 40, 'text-anchor': 'middle' }, g).textContent = yrs[i][1];
    return g;
  });
  // a hand-drawn loop around the year and the point, slightly open where the pen started
  const c = pts[here], cx = c[0], cy = c[1] - 16, rx = 66, ry = 50;
  const ink = el('path', { class: 'ink-ring', pathLength: 1, d: 'M' + (cx + 8) + ' ' + (cy - ry) + ' C' + (cx + rx * 1.1) + ' ' + (cy - ry * 1.05) + ' ' + (cx + rx * 1.15) + ' ' + (cy + ry * 0.95) + ' ' + (cx + 4) + ' ' + (cy + ry) +
    ' C' + (cx - rx * 1.1) + ' ' + (cy + ry * 1.05) + ' ' + (cx - rx * 1.2) + ' ' + (cy - ry * 0.9) + ' ' + (cx + 18) + ' ' + (cy - ry * 1.08) }, svg);
  if (!motion) { ink.style.strokeDashoffset = 0; return; }
  ST.create({ trigger: fig, start: 'top 75%', end: 'bottom 50%', scrub: 0.6, onUpdate: (s) => {
    const p = s.progress;
    road.setAttribute('stroke-dashoffset', 1 - p);
    stops.forEach((g, i) => g.setAttribute('opacity', p >= i / (n - 1) - 0.02 ? 1 : 0));
    ink.style.strokeDashoffset = Math.max(0, 1 - Math.max(0, (p - here / (n - 1)) / 0.12));
  } });
}

// Programmes: the chosen tab lights up; its picture and words take the panel, and are inked a moment later
function tabs() {
  $$('.li-progs .li-pane').forEach((p) => {
    const ink = () => { p.classList.remove('inked'); clearTimeout(p.__ink); p.__ink = setTimeout(() => p.classList.add('inked'), 1600); };
    // React only when the pane becomes the chosen one. (Reacting to every class change looped forever, because
    // classList.remove() rewrites the attribute even when nothing changes, which fires the observer again.)
    let was = p.classList.contains('on');
    new MutationObserver(() => { const is = p.classList.contains('on'); if (is && !was) ink(); was = is; })
      .observe(p, { attributes: true, attributeFilter: ['class'] });
    if (was) ink();
  });
  $$('.li-tabs').forEach((bar) => {
    const tabsEls = $$('.li-tab', bar), panes = $$('.li-pane', bar.parentNode);
    const go = (i) => {
      tabsEls.forEach((x, j) => x.setAttribute('aria-selected', j === i ? 'true' : 'false'));
      panes.forEach((p, j) => p.classList.toggle('on', j === i));
    };
    tabsEls.forEach((x, i) => {
      x.addEventListener('click', () => go(i));
      x.addEventListener('keydown', (e) => {
        const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!k) return;
        e.preventDefault();
        const n = (i + k + tabsEls.length) % tabsEls.length;
        tabsEls[n].focus(); go(n);
      });
    });
  });
}

// One day at Dzongsar: the page's own light moves from midday paper to evening saffron (each section's data-tone)
function sky(head) {
  const toned = $$('[data-tone]');
  if (!toned.length) return;
  root.classList.add('li-day');
  const skyEl = document.createElement('div');
  skyEl.className = 'li-sky';
  skyEl.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(skyEl, document.body.firstChild);
  const line = document.createElement('span');
  line.className = 'li-dayline';
  line.setAttribute('aria-hidden', 'true');
  if (head) head.appendChild(line);
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
  const tones = toned.map((n) => rgb(n.dataset.tone));
  let last = '';
  function paint() {
    const mid = innerHeight * 0.5;
    let c = tones[0];
    for (let i = 1; i < toned.length; i++) {
      const tt = toned[i].getBoundingClientRect().top - mid, span = innerHeight * 0.6;   // the light turns over 60% of a screen
      if (tt < span) {
        const k = Math.max(0, Math.min(1, 1 - tt / span));
        c = tones[i - 1].map((v, j) => Math.round(v + (tones[i][j] - v) * k));
        if (tt > 0) break;
        c = tones[i];
      }
    }
    const col = 'rgb(' + c.join(',') + ')';
    if (col !== last) { skyEl.style.background = col; last = col; }
    root.style.setProperty('--dp', Math.max(0, Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight))).toFixed(4));
  }
  let q = false;
  addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; paint(); }); } }, { passive: true });
  addEventListener('resize', paint);
  paint();
}

// Walking in: the camera moves into each place; the next one spreads in like ink
function walkIn() {
  $$('[data-walkin]').forEach((sec) => {
    const pics = $$('.li-walk-pic', sec), chs = $$('.li-walk-ch', sec), pills = $$('.li-pill', sec);
    const stage = sec.querySelector('.li-walk-stage'), N = pics.length;
    let cur = -1;
    if (reduce) { sec.classList.add('still'); return; }
    const wide = matchMedia('(min-width: 901px)');
    const show = (i) => {
      if (i === cur) return;
      cur = i;
      chs.forEach((c, j) => c.classList.toggle('on', j === i));
      pills.forEach((p, j) => { p.classList.toggle('on', j === i); p.setAttribute('aria-current', j === i ? 'true' : 'false'); });
    };
    function frame() {
      if (!wide.matches) return;
      const r = sec.getBoundingClientRect(), H = stage.offsetHeight, travel = sec.offsetHeight - H;
      const diag = Math.hypot(stage.offsetWidth, H) * 2.6;                              // a blot this wide covers the whole stage
      const enter = Math.max(0, Math.min(1, (innerHeight - r.top) / innerHeight));      // the first place spreads in as the walk arrives
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, travel))), c = p * (N - 1);
      pics.forEach((pic, i) => {
        const tt = c - i;                                                                // < 0 still to come; 0..1 here; > 1 passed
        const m = i === 0 ? enter : Math.max(0, Math.min(1, (tt + 0.45) / 0.45));       // spreads in over the last 45% before its turn
        pic.classList.toggle('full', m >= 1);
        pic.style.setProperty('--m', (m >= 1 ? 0 : Math.pow(m, 1.6) * diag).toFixed(1));
        const sc = 1.08 - 0.08 * Math.min(1, m) + 0.12 * Math.max(0, Math.min(1, tt));   // arrives a little close, settles, walks on
        pic.style.transform = 'scale(' + sc.toFixed(4) + ')';
        pic.style.visibility = m <= 0 ? 'hidden' : 'visible';
      });
      show(Math.max(0, Math.min(N - 1, Math.round(c))));
    }
    let q = false;
    addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; frame(); }); } }, { passive: true });
    addEventListener('resize', frame);
    frame();
    pills.forEach((b, i) => b.addEventListener('click', () => {
      const top = sec.getBoundingClientRect().top + scrollY, travel = sec.offsetHeight - stage.offsetHeight;
      const y = top + (travel * i) / (N - 1) + 2;
      if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: 'smooth' });
    }));
  });
}
