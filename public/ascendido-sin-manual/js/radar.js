import { $, $$, spring, cita } from './util.js';
import { C } from './data.js';
import { openTab } from './tabs.js';

export const answers = Array(8).fill(null);
const svg = $('[data-radar]'), out = $('[data-radar-out]'), qs = $('[data-questions]');
const R = 165, X = 260, Y = 240, L = [0.24, 0.6, 1], T = ['No', 'A veces', 'Me pasa'];
const pt = (i, r) => { const a = (i * Math.PI) / 4 - Math.PI / 2; return [X + Math.cos(a) * r, Y + Math.sin(a) * r]; };
const ring = (k) => C.map((_, i) => pt(i, R * L[k]).map((v) => v.toFixed(1)).join()).join(' ');
const anchor = (i) => (i === 0 || i === 4 ? 'middle' : i < 4 ? 'start' : 'end');
svg.innerHTML = `
  <polygon class="r3" points="${ring(2)}"/><polygon class="r2" points="${ring(1)}"/><polygon class="r1" points="${ring(0)}"/>
  ${C.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${X}" y1="${Y}" x2="${x}" y2="${y}"/>`; }).join('')}
  <polygon class="shape"/>
  ${C.map((c, i) => `<circle class="dot" r="8" fill="${c.c}"/>`).join('')}
  ${C.map((c, i) => { const [x, y] = pt(i, R + 24); return `<text x="${x}" y="${y + 5}" text-anchor="${anchor(i)}">${c.n}</text>`; }).join('')}`;
const shape = $('.shape', svg), dots = $$('.dot', svg);
const go = spring(Array(8).fill(6), (v) => {
  shape.setAttribute('points', v.map((r, i) => pt(i, r).join()).join(' '));
  v.forEach((r, i) => { const [x, y] = pt(i, r); dots[i].setAttribute('cx', x); dots[i].setAttribute('cy', y); });
}, 190, 17);

qs.innerHTML = C.map((c, i) => `
  <fieldset class="q" style="--c:${c.c}"><legend>${cita(c.s)}</legend>
    <div class="sw">${T.map((t, j) => `<label><input type="radio" name="q${i}" value="${j}"><span>${t}</span></label>`).join('')}</div>
  </fieldset>`).join('');

// El resultado acompaña a la persona hasta el cuadro de compra
const punto = $('[data-punto]');
function llevar(top) {
  punto.hidden = !top.length;
  const b = document.createElement('strong');
  b.textContent = top.map((i) => `${C[i].full} (página ${C[i].p})`).join(' y ');
  punto.replaceChildren('Según tu radar, empieza por ', b, '.');
}
function result() {
  const done = answers.filter((a) => a !== null).length;
  const rank = answers.map((a, i) => [a ?? -1, i]).filter(([a]) => a > 0).sort((a, b) => b[0] - a[0]);
  llevar(rank.slice(0, 2).map(([, i]) => i));
  if (!done) { out.innerHTML = '<p>Responde la primera y verás crecer tu figura. Al terminar, te diremos por cuáles capítulos te conviene empezar el libro.</p>'; return; }
  if (!rank.length) { out.innerHTML = `<p>${done < 8 ? `Vas ${done} de 8. Hasta ahora, sin picos.` : 'Sin picos. Tienes estas conversaciones al día; el libro te sirve para sostenerlas.'}</p>`; return; }
  const top = rank.slice(0, 2).map(([, i]) => i);
  out.innerHTML = `<h3>${top.length > 1 ? 'Empieza el libro por estos capítulos' : 'Empieza el libro por este capítulo'}</h3>
    <p>${done < 8 ? `Vas ${done} de 8 y el resultado puede cambiar. ` : ''}Son las conversaciones que marcaste como más frecuentes, las que hoy más te hacen falta. No necesitas leer en orden: ve directo ahí y usa primero la herramienta que te indicamos.</p>
    <ul>${top.map((i) => `<li><button type="button" data-go="${i}" style="--c:${C[i].c}"><b>${i + 1}</b><span><strong>${C[i].full}</strong>Tu primera herramienta: ${C[i].t}, página ${C[i].p}</span></button></li>`).join('')}</ul>
    <div class="row radar-b"><a class="btn btn-p" href="#comprar">Comprar el libro</a><a class="btn btn-ko" href="#capitulo-gratis">Leer el capítulo 1 gratis</a></div>`;
}
qs.addEventListener('change', (e) => {
  answers[+e.target.name.slice(1)] = +e.target.value;
  go(answers.map((a) => (a === null ? 6 : R * L[a])));
  result();
});
out.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { openTab(+b.dataset.go); $('#conversaciones').scrollIntoView(); } });
result();
