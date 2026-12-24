import { $, reduce, spring } from './util.js';
import { C } from './data.js';
import { openTab } from './tabs.js';

/* El sello es una ruleta: al girarlo elige una de las 8 conversaciones */
const btn = $('[data-sello]'), out = $('[data-sello-out]');
const teeth = Array.from({ length: 96 }, (_, i) => { const a = (i * Math.PI) / 48, r = i % 2 ? 282 : 298; return `${(300 + Math.cos(a) * r).toFixed(1)},${(300 + Math.sin(a) * r).toFixed(1)}`; }).join(' ');
btn.innerHTML = `<svg viewBox="0 0 600 600" aria-hidden="true">
  <defs><path id="s-a" d="M123 300a177 177 0 0 1 354 0"/><path id="s-b" d="M106 300a194 194 0 0 0 388 0"/></defs>
  <g data-ring>
    <polygon points="${teeth}" fill="#00FFD9"/>
    ${C.map((_, i) => `<g transform="rotate(${i * 45} 300 300)"><text class="s-n" x="300" y="76">${i + 1}</text><circle cx="300" cy="50" r="5" fill="#5E17EB" transform="rotate(22.5 300 300)"/></g>`).join('')}
  </g>
  <circle cx="300" cy="300" r="219" fill="#2C0880"/>
  <circle cx="300" cy="300" r="212" fill="none" stroke="#00FFD9" stroke-width="3"/>
  <circle cx="300" cy="300" r="158" fill="none" stroke="#00FFD9" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
  <text class="s-t"><textPath href="#s-a" startOffset="50%">RUTA 8C DEL LÍDER</textPath></text>
  <text class="s-t"><textPath href="#s-b" startOffset="50%">8 CONVERSACIONES</textPath></text>
  <text class="s-8" x="300" y="268">8C</text>
  <text class="s-y" x="300" y="426">★ 2027 ★</text>
  <g transform="rotate(-10 300 330)"><path d="M58 292h484l-22 38 22 38H58l22-38z" fill="#FFDD55"/><text class="s-r" data-rib x="300" y="342">AHORA CON MANUAL</text></g>
  <path d="M272 -4h56l-28 44z" fill="#FFDD55" stroke="#2C0880" stroke-width="6" stroke-linejoin="round"/>
</svg><i class="foil"></i>`;

/* Se inclina hacia el cursor y su brillo cambia, como un sello metálico */
const caja = btn.parentElement, foil = btn.querySelector('.foil');
if (!reduce && matchMedia('(hover: hover)').matches) {
  const mueve = spring([0, 0], ([x, y]) => { caja.style.setProperty('--rx', `${-y * 16}deg`); caja.style.setProperty('--ry', `${x * 16}deg`); foil.style.setProperty('--g', `${x * 150 + y * 90}deg`); }, 120, 14);
  $('[data-hero]').addEventListener('pointermove', (e) => { const r = caja.getBoundingClientRect(); const x = (e.clientX - r.left - r.width / 2) / innerWidth, y = (e.clientY - r.top - r.height / 2) / innerHeight; mueve([Math.max(-1, Math.min(1, x * 2.2)), Math.max(-1, Math.min(1, y * 2.2))]); });
}
const ring = $('[data-ring]', btn), rib = $('[data-rib]', btn);
let a = 0, raf = 0, drag = null, spun = false;
const paint = () => ring.setAttribute('transform', `rotate(${a} 300 300)`);
const aviso = (gira) => dispatchEvent(new CustomEvent('sello', { detail: gira }));

function land() {
  aviso(false);
  const i = (((Math.round(-a / 45) % 8) + 8) % 8);
  rib.textContent = `${i + 1}. ${C[i].n.toUpperCase()}`;
  out.textContent = `Te tocó el capítulo ${i + 1}: ${C[i].full}`;
  out.dataset.i = i; out.classList.add('res');
}
function spin(v) { // v en grados por segundo; frena como una rueda real y cae en un número exacto
  cancelAnimationFrame(raf); spun = true; delete out.dataset.i; out.classList.remove('res'); out.textContent = 'Girando…';
  rib.textContent = 'GIRANDO…';
  const from = a, tau = 0.42, to = Math.round((a + v * tau) / 45) * 45, t0 = performance.now();
  if (reduce) { a = to; paint(); land(); return; }
  if (Math.abs(v) > 200) aviso(true);
  const tick = (t) => {
    const e = Math.exp(-(t - t0) / 1000 / tau);
    a = to + (from - to) * e; 
    if (Math.abs(to - a) < 0.6) { a = to; paint(); raf = 0; return land(); }
    paint(); raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}
const ang = (e) => { const r = btn.getBoundingClientRect(); return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI; };
btn.addEventListener('pointerdown', (e) => {
  if (drag || e.button) return;
  cancelAnimationFrame(raf); raf = 0; spun = true;
  drag = { p: ang(e), v: 0, t: performance.now(), moved: 0 };
  btn.setPointerCapture(e.pointerId);
});
btn.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const n = ang(e), t = performance.now(); let d = n - drag.p;
  if (d > 180) d -= 360; if (d < -180) d += 360;
  a += d; drag.moved += Math.abs(d);
  drag.v = drag.v * 0.6 + (d / Math.max(8, t - drag.t)) * 1000 * 0.4; drag.p = n; drag.t = t; paint();
});
let skip = false;
const end = () => {
  if (!drag) return;
  const { v, moved, t } = drag; drag = null;
  if (moved > 4) { skip = true; setTimeout(() => (skip = false), 50); spin(performance.now() - t > 90 ? 0 : Math.max(-2200, Math.min(2200, v))); }
};
btn.addEventListener('pointerup', end); btn.addEventListener('pointercancel', end);
btn.addEventListener('click', () => { if (!skip) spin(1300 + Math.random() * 800); });
out.addEventListener('click', () => { if (!out.dataset.i) { if (!raf) spin(1300 + Math.random() * 800); return; } openTab(+out.dataset.i); $('#conversaciones').scrollIntoView(); });

/* En reposo gira despacio para invitar a tocarlo */
if (!reduce) {
  let last = 0;
  const idle = (t) => {
    if (spun) return;
    if (scrollY < innerHeight && last) { a += Math.min(50, t - last) * 0.012; paint(); }
    last = t; requestAnimationFrame(idle);
  };
  requestAnimationFrame(idle);
}
