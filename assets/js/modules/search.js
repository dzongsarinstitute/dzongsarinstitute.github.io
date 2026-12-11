// Search: the language's index (index.json, made by layouts/home.json) is fetched the first time it is needed.
import { esc, t } from '../lib/env.js';

export default function search() {
  const input = document.getElementById('siteSearch'), out = document.getElementById('siteResults');
  if (!input || !out) return;
  const hint = document.getElementById('searchHint');
  let index = null, loading = null;
  const load = () => (loading = loading || fetch(t('searchIndex')).then((r) => r.json()).catch(() => []).then((d) => (index = d)));
  const fold = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function render() {
    const q = input.value.trim(), v = fold(q);
    if (!v) { out.innerHTML = hint ? hint.innerHTML : ''; return; }
    if (!index) { load().then(render); return; }
    const words = v.split(/\s+/);
    const found = index.filter((x) => { const hay = fold(x.t + ' ' + x.s + ' ' + (x.k || '')); return words.every((w) => hay.includes(w)); }).slice(0, 10);
    out.innerHTML = found.length
      ? found.map((x) => `<li><a href="${esc(x.h)}"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></a></li>`).join('')
      : `<li class="s-empty">${esc(t('searchNone', { q }))}</li>`;
  }
  input.addEventListener('input', render);
  input.addEventListener('focus', load, { once: true });
  render();
}
