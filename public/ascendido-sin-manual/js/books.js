import { $, $$, reduce } from './util.js';

/* Los tres documentos sobre el escritorio. Elegir un título lo trae al frente y muestra su contenido. */
const B = [
  { t: 'Tus plantillas', img: 'plantillas', r: 842 / 595, d: 0.045, yaw: 24 },
  { t: 'Ascendido sin manual', img: 'portada', r: 4 / 3, d: 0.105, yaw: 13 },
  { t: 'Tu coach de IA', img: 'coach', r: 4 / 3, d: 0.032, yaw: -24 },
];
const desk = $('[data-desk]'), tabs = $$('[data-doc]'), panels = $$('[data-doc-p]');
desk.insertAdjacentHTML('beforeend', B.map((b) => `<div class="b3" style="--r:${b.r};--d:${b.d}">
  <i class="b3-sh"></i><i class="b3-e"></i><i class="b3-t"></i><i class="b3-s"><span>${b.t}</span></i>
  <img class="b3-f" src="/ascendido-sin-manual/assets/${b.img}.webp" alt="" draggable="false">${b.img === 'portada' ? '' : '<img class="b3-f" src="/ascendido-sin-manual/assets/lazo.svg" alt="" draggable="false">'}</div>`).join(''));
const els = $$('.b3', desk), small = matchMedia('(max-width: 899px)');
// Según el elegido: centro x, base y (fracción de la escena) y ancho de cada documento
const WIDE = [
  [[0.215, 0.93, 0.33], [0.56, 0.83, 0.28], [0.85, 0.8, 0.215]],
  [[0.165, 0.8, 0.23], [0.5, 0.94, 0.375], [0.84, 0.8, 0.23]],
  [[0.15, 0.8, 0.215], [0.44, 0.83, 0.28], [0.785, 0.93, 0.33]],
];
const THIN = [
  [[0.5, 0.96, 0.7], [0.27, 0.5, 0.42], [0.75, 0.5, 0.4]],
  [[0.26, 0.49, 0.4], [0.5, 0.965, 0.72], [0.75, 0.49, 0.4]],
  [[0.26, 0.5, 0.4], [0.74, 0.5, 0.42], [0.5, 0.96, 0.7]],
];
const pose = () => (small.matches ? THIN : WIDE)[sel];
let sel = 1, raf = 0, last = 0, x = pose().map((p) => [...p]);
const v = x.map(() => [0, 0, 0]);

function draw() {
  const W = desk.offsetWidth, H = desk.offsetHeight, max = W * (small.matches ? 0.72 : 0.375);
  els.forEach((e, i) => {
    const [cx, by, w] = x[i];
    e.style.width = max + 'px'; e.style.height = max / B[i].r + 'px'; e.style.setProperty('--w', max + 'px');
    e.style.zIndex = Math.round(by * 100);
    e.style.transform = `translate3d(${cx * W - max / 2}px,${by * H - max / B[i].r}px,0) scale(${(w * W) / max}) rotateX(-9deg) rotateY(${B[i].yaw}deg)`;
  });
}
function tick(t) {
  const dt = Math.min(0.032, (t - last) / 1000 || 0.016), to = pose(); last = t;
  let mv = false;
  x = x.map((p, i) => p.map((q, k) => {
    if (reduce) return to[i][k];
    v[i][k] += (130 * (to[i][k] - q) - 20 * v[i][k]) * dt;
    if (Math.abs(to[i][k] - q) > 0.0004 || Math.abs(v[i][k]) > 0.001) { mv = true; return q + v[i][k] * dt; }
    return to[i][k];
  }));
  draw(); raf = mv ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

export function openDoc(i) {
  sel = i;
  tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
  panels.forEach((p, j) => (p.hidden = j !== i));
  els.forEach((e, j) => e.classList.toggle('lejos', j !== i));
  run();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => openDoc(i));
  t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); openDoc((sel + d + 3) % 3); tabs[sel].focus(); } });
});
els.forEach((e, i) => e.addEventListener('click', () => openDoc(i)));
// En celular cada documento muestra un resumen; el botón abre el resto
const corto = panels.map((p) => {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'btn btn-ko doc-v' });
  const set = (abierto) => {
    p.classList.toggle('corto', !abierto); b.setAttribute('aria-expanded', abierto);
    b.textContent = abierto ? 'Ver menos' : p.querySelector('.tiempo') ? 'Ver todo y cómo usarlo en 3, 15 o 45 minutos' : 'Ver todo lo que trae';
  };
  b.addEventListener('click', () => { const abrir = p.classList.contains('corto'); set(abrir); if (!abrir) p.scrollIntoView({ block: 'start' }); });
  p.append(b); set(false);
  return set;
});
$$('[data-open-doc]').forEach((b) => b.addEventListener('click', () => { openDoc(+b.dataset.openDoc); corto[+b.dataset.openDoc](true); $('#que-incluye').scrollIntoView(); }));
openDoc(1); draw();
addEventListener('resize', () => { x = pose().map((p) => [...p]); draw(); });
