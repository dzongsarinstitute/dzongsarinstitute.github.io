// The PDF reader on article pages: PDF.js (assets/js/vendor) draws one page at a time; Download always works.
import { t } from '../lib/env.js';

export default function pdf() {
  const box = document.getElementById('pdfView');
  if (!box) return;
  const label = document.getElementById('pdfPage'), canvas = document.getElementById('pdfCanvas');
  canvas.style.display = 'none';
  const lib = window.pdfjsLib, script = document.getElementById('pdfjs');
  if (!lib || !script) { label.textContent = t('pdfNoViewer'); return; }
  lib.GlobalWorkerOptions.workerSrc = script.dataset.worker;
  let doc = null, n = 1, busy = false;
  function show() {
    if (!doc || busy) return;
    busy = true;
    doc.getPage(n).then((page) => {
      const w = canvas.parentNode.clientWidth, v = page.getViewport({ scale: 1 });
      const scale = Math.min(2.5, w / v.width) * (window.devicePixelRatio || 1), vp = page.getViewport({ scale });
      canvas.width = vp.width; canvas.height = vp.height; canvas.style.width = '100%'; canvas.style.display = 'block';
      return page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
    }).then(() => { busy = false; label.textContent = t('pdfPage', { n, total: doc.numPages }); })
      .catch(() => { busy = false; label.textContent = t('pdfPageFail'); });
  }
  lib.getDocument(box.dataset.src).promise.then((d) => { doc = d; show(); }).catch(() => { label.textContent = t('pdfFail'); });
  document.getElementById('pdfPrev').onclick = () => { if (doc && n > 1) { n--; show(); } };
  document.getElementById('pdfNext').onclick = () => { if (doc && n < doc.numPages) { n++; show(); } };
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(show, 200); });
}
