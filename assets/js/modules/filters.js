// List filters: one row of chips per facet. The address keeps the choice, so a filtered list can be shared.
import { root, reduce, $$, t } from '../lib/env.js';

export default function filters() {
  $$('[data-filter]').forEach((bar) => {
    const list = document.querySelector(bar.dataset.filter);
    if (!list) return;
    const items = Array.from(list.children), groups = $$('.fgroup', bar), count = bar.querySelector('.fcount');
    const empty = bar.nextElementSibling, noun = bar.dataset.noun;
    const q = new URLSearchParams(location.search), state = {};
    groups.forEach((g) => {
      let v = q.get(g.dataset.key) || '';
      if (!g.querySelector('[data-v="' + v.replace(/"/g, '') + '"]')) v = '';
      state[g.dataset.key] = v;
    });
    function render() {
      let shown = 0;
      items.forEach((it) => {
        const ok = Object.keys(state).every((k) => !state[k] || it.dataset[k] === state[k]);
        it.hidden = !ok;
        if (ok) shown++;
      });
      groups.forEach((g) => $$('.fchip', g).forEach((c) => c.setAttribute('aria-pressed', c.dataset.v === state[g.dataset.key] ? 'true' : 'false')));
      count.textContent = shown === items.length ? t('filterAll', { n: items.length, noun }) : t('filterSome', { x: shown, n: items.length, noun });
      if (empty) empty.hidden = shown > 0;
    }
    function apply() {
      if (!reduce && document.startViewTransition) {
        items.forEach((it, i) => { it.style.viewTransitionName = 'fi-' + i; });
        root.classList.add('filtering');
        const done = () => { items.forEach((it) => { it.style.viewTransitionName = ''; }); root.classList.remove('filtering'); };
        const vt = document.startViewTransition(render);
        vt.ready.catch(() => {});
        vt.finished.then(done, done);
      } else render();
      const u = new URL(location.href);
      Object.keys(state).forEach((k) => (state[k] ? u.searchParams.set(k, state[k]) : u.searchParams.delete(k)));
      history.replaceState(null, '', u);
    }
    bar.addEventListener('click', (e) => {
      const c = e.target.closest('.fchip');
      if (!c) return;
      state[c.closest('.fgroup').dataset.key] = c.dataset.v;
      apply();
    });
    if (empty) empty.addEventListener('click', (e) => {
      if (!e.target.closest('.fclear')) return;
      Object.keys(state).forEach((k) => { state[k] = ''; });
      apply();
    });
    render();
  });
}
