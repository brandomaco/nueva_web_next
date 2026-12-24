import { $, $$, reduce } from './util.js';

const SETS = [
  { m: 3, h: 'Haces un reto', t: 'Lees la tarjeta que resume el capítulo y practicas su reto en las siguientes 24 horas.', p: [[34, 'Tarjeta de bolsillo: el capítulo en una página'], [33, 'Reto de 24 horas'], [99, 'Tarjeta de bolsillo del capítulo 4']] },
  { m: 15, h: 'Preparas una conversación', t: 'Lees una herramienta, su paso a paso y un ejemplo de qué decir. Con eso llegas a hablar con tu equipo.', p: [[19, 'La herramienta: detector de frenos'], [20, 'El paso a paso, con un ejemplo real'], [26, 'Así suena: la conversación dicha mal y bien']] },
  { m: 45, h: 'Trabajas un capítulo completo', t: 'Lo lees entero y llenas su plantilla, con un ejemplo resuelto al lado.', p: [[15, 'La escena que abre el capítulo'], [16, 'La idea clave'], [24, 'Ejemplo resuelto y plantilla'], [37, 'El lienzo de la conversación, ya lleno']] },
];
const deck = $('[data-deck]'), cap = $('[data-deck-cap]'), mins = $('[data-mins]'), txt = $('[data-mins-t]');
let cards = [], drag = null;

function place() {
  cards.forEach((c, i) => {
    c.style.zIndex = 10 - i;
    c.style.transform = `translate(${i * 14}px, ${i * -16}px) rotate(${i ? i * 1.6 : 0}deg) scale(${1 - i * 0.03})`;
    c.style.opacity = i > 3 ? 0 : 1;
    c.classList.toggle('top-c', i === 0);
  });
  cap.textContent = `${cards[0].dataset.c} (página ${cards[0].dataset.p})`;
}
function load(k) {
  const s = SETS[k];
  $$('button', mins).forEach((b, j) => b.setAttribute('aria-pressed', j === k));
  txt.innerHTML = `Lo que leerías en <strong>${s.m} minutos</strong>`;
  deck.replaceChildren(...s.p.map(([p, c]) => { const i = new Image(); i.src = `/ascendido-sin-manual/assets/pages/p${p}.webp`; i.alt = `Página ${p} del libro: ${c}`; i.width = 1440; i.height = 1080; i.draggable = false; i.className = 'card'; i.dataset.p = p; i.dataset.c = c; return i; }));
  cards = $$('.card', deck); place();
}
function toBack(dir = -1, dy = 0) {
  const c = cards.shift(); cards.push(c);
  if (reduce) return place();
  c.style.transform = `translate(${dir * 75}%, ${dy}px) rotate(${dir * 9}deg)`;
  setTimeout(place, 190); // sale rápido y vuelve por detrás
}
function toFront() { cards.unshift(cards.pop()); place(); }

deck.addEventListener('pointerdown', (e) => {
  if (drag || e.target !== cards[0] || e.button) return;
  drag = { x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, dy: 0 };
  e.target.setPointerCapture(e.pointerId); e.target.classList.add('drag');
});
deck.addEventListener('pointermove', (e) => {
  if (!drag) return;
  drag.dx = e.clientX - drag.x; drag.dy = (e.clientY - drag.y) * 0.4;
  cards[0].style.transform = `translate(${drag.dx}px, ${drag.dy}px) rotate(${drag.dx * 0.025}deg)`;
});
const end = () => {
  if (!drag) return;
  const { dx, dy, t } = drag, v = Math.abs(dx) / (performance.now() - t);
  cards[0].classList.remove('drag'); drag = null;
  Math.abs(dx) > 120 || (v > 0.3 && Math.abs(dx) > 20) ? toBack(Math.sign(dx), dy) : place();
};
deck.addEventListener('pointerup', end); deck.addEventListener('pointercancel', end);
$('[data-next]').onclick = () => toBack(); $('[data-prev]').onclick = toFront;
SETS.forEach((s, k) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<b>${s.m}<small>min</small></b><span><strong>${s.h}</strong>${s.t}</span>`; b.onclick = () => load(k); mins.append(b); });
load(1);
