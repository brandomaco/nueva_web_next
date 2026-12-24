import { $, clamp, reduce } from './util.js';

/* El libro de la portada: al terminar de abrirse se hojea arrastrando o con las flechas */
const PAG = [[10, 'Encuentra tu problema y ve directo a la herramienta'], [14, 'Así abre cada capítulo'], [15, 'La escena: un caso inspirado en la experiencia de Brando'], [19, 'La herramienta: detector de frenos'], [26, 'Así suena: la conversación dicha mal y bien'], [33, 'El reto de 24 horas'], [34, 'Tarjeta de bolsillo: el capítulo en una página']];
const book = $('[data-book]'), lid = $('[data-cover]'), cap = $('[data-hoja-cap]'), prev = $('[data-hoja-prev]'), next = $('[data-hoja-next]');
const leaves = [lid];
PAG.forEach(([p, c], i) => {
  const d = document.createElement('div');
  d.className = 'leaf'; d.style.setProperty('--z', `${-1 - i * 0.7}px`);
  d.innerHTML = `<img src="/ascendido-sin-manual/assets/pages/p${p}.webp" alt="" draggable="false">`;
  book.insertBefore(d, lid); leaves.push(d);
});
const N = PAG.length; // la última página no se pasa
let at = 0, open = 0, drag = null, raf = 0, last = 0;
const a = leaves.map(() => 0), v = leaves.map(() => 0); // 0 cerrada, 1 pasada

function draw() {
  leaves.forEach((l, i) => {
    const deg = i ? -132 * a[i] : -(36 * open + (132 - 36 * open) * a[0]);
    l.style.transform = `translateZ(${i ? -1 - (i - 1) * 0.7 : 0}px) rotateY(${deg}deg)`;
    l.style.opacity = 1 - clamp((a[i] - 0.5) / 0.24);
    l.classList.toggle('rev', deg < -90);
    l.style.visibility = a[i] > 0.9 || i > at + 2 ? 'hidden' : 'visible';
  });
}
function tick(t) {
  const dt = Math.min(0.032, (t - last) / 1000 || 0.016); last = t;
  let mv = false;
  leaves.forEach((_, i) => {
    if (drag && i === drag.i) return;
    const to = i < at ? 1 : 0;
    v[i] += (110 * (to - a[i]) - 21 * v[i]) * dt; a[i] = clamp(a[i] + v[i] * dt);
    if (Math.abs(to - a[i]) > 0.002 || Math.abs(v[i]) > 0.01) mv = true; else { a[i] = to; v[i] = 0; }
  });
  draw(); raf = mv ? requestAnimationFrame(tick) : 0;
}
function go(n) {
  at = clamp(n, 0, N);
  prev.disabled = at === 0; next.disabled = at === N;
  cap.textContent = at ? `Página ${PAG[at - 1][0]}. ${PAG[at - 1][1]}.` : 'Arrastra la tapa para hojear el libro.';
  if (reduce) { a.forEach((_, i) => (a[i] = i < at ? 1 : 0)); return draw(); }
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
}
export function openBook(o) {
  open = o;
  if (o < 0.3 && at) go(0);
  draw();
}
next.onclick = () => go(at + 1); prev.onclick = () => go(at - 1);
book.addEventListener('pointerdown', (e) => {
  if (drag || e.button || open < 0.6) return;
  drag = { x: e.clientX, t: performance.now(), i: -1, dx: 0 };
  book.setPointerCapture(e.pointerId);
});
book.addEventListener('pointermove', (e) => {
  if (!drag) return;
  drag.dx = e.clientX - drag.x;
  if (drag.i < 0) {
    if (Math.abs(drag.dx) < 6) return;
    drag.i = drag.dx < 0 ? (at < N ? at : -1) : at - 1; drag.from = drag.dx < 0 ? 0 : 1;
    if (drag.i < 0) return;
    leaves[drag.i].style.visibility = 'visible';
  }
  a[drag.i] = clamp(drag.from - drag.dx / (book.offsetWidth * 0.9)); v[drag.i] = 0; draw();
});
const end = () => {
  if (!drag) return;
  const { i, dx, t } = drag; drag = null;
  if (i < 0) { if (Math.abs(dx) < 6) go(at + 1); return; } // un toque pasa la página
  const fast = Math.abs(dx) / (performance.now() - t) > 0.3;
  if (dx < 0) go(a[i] > 0.4 || fast ? i + 1 : i); else go(a[i] < 0.6 || fast ? i : i + 1);
};
book.addEventListener('pointerup', end); book.addEventListener('pointercancel', end);
if (reduce) open = 1;
go(0); draw();
