import { $$, reduce } from './util.js';

// Avisa una sola vez cuando algo entra en pantalla
export function alVer(n, cb, rootMargin = '0px 0px -28% 0px', threshold = 0) {
  const o = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); cb(n); } }, { rootMargin, threshold });
  o.observe(n);
}
// [data-ver] espera en su posición inicial y se acomoda al verse. Un número pide que se vea esa parte antes de empezar.
// Sin movimiento: aparece ya acomodado
if (!reduce) $$('[data-ver]').forEach((n) => {
  const parte = +n.dataset.ver;
  n.classList.add('espera');
  alVer(n, () => n.classList.remove('espera'), parte ? '0px' : undefined, parte);
});
