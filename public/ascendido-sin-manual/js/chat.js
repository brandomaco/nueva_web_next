import { $, $$, spring, reduce } from './util.js';

const S = [
  { tab: 'Carla', place: 'Lima', name: 'Equipo Créditos', time: '9:42', other: 'Luis', you: 'Eres Carla, la mejor analista de créditos hasta que te ascendieron.',
    intro: [['o', 'Carla, el expediente de la empresa Torres tiene una duda. ¿Lo revisas?']],
    opts: [
      { t: 'Pásamelo, yo lo veo.', good: false, then: [['o', 'Ok.'], ['m', 'Y mándame los otros tres también, por si acaso.']], h: 'Tu equipo se achica', d: 'Aprende a esperar y a depender de ti. Mañana te traerán cuatro expedientes más.' },
      { t: '¿Qué recomiendas tú y por qué?', good: true, then: [['o', 'Pedirle al cliente sus estados financieros del último trimestre antes de pasarlo a comité.'], ['m', 'Buen criterio. Hazlo tú. Si algo cambia, me avisas.']], h: 'Tu equipo crece', d: 'Luis pensó, propuso y decidió. Tú recuperaste la tarde.' },
    ], ch: 'Capítulo 1, página 26' },
  { tab: 'Diego', place: 'Ciudad de México', name: 'Diego y Valeria', time: '18:05', other: 'Valeria', you: 'Eres Diego. Para ti es obvio que un correo se responde el mismo día.',
    intro: [['m', 'Valeria, hay correos de clientes sin responder.'], ['o', 'Sí, pero están dentro del plazo.']],
    opts: [
      { t: '¿Cuál era el plazo con el líder anterior?', good: true, then: [['o', '48 horas.'], ['m', 'Para mí es el mismo día. ¿Es realista? ¿Qué necesitarían para lograrlo?'], ['o', 'Si nos quitas los reportes del viernes, sí.']], h: 'Expectativa acordada', d: 'Preguntaste antes de exigir y dejaste espacio para negociar. Ahora hay un acuerdo que los dos pueden cumplir.' },
      { t: 'Necesito más compromiso del equipo.', good: false, then: [['o', 'Ok…']], h: 'Expectativa no dicha', d: 'Tú piensas que son lentos y ellos piensan que eres injusto. El plazo que esperas sigue sin decirse en voz alta.' },
    ], ch: 'Capítulo 2, página 55' },
  { tab: 'Mariana', place: 'Ciudad de Panamá', name: 'Mariana y Kevin', time: 'Sábado, 9:25', other: 'Kevin', you: 'Eres Mariana. Kevin es tu amigo y llega tarde por cuarto sábado seguido.',
    intro: [['n', 'Kevin entra a la tienda 25 minutos después de la apertura.']],
    opts: [
      { t: 'Otra vez tarde, Kevin. Así no se puede.', good: false, then: [['o', '¿Me lo dices delante de todos?'], ['m', 'Siempre es lo mismo contigo.'], ['o', 'Ok…']], h: 'Dicho en caliente', d: 'Kevin escuchó un reclamo y dejó de hablar. Sigues sin saber qué pasa los sábados.' },
      { t: 'Los últimos cuatro sábados llegaste tarde. El equipo cubre tu zona y se está molestando.', good: true, then: [['o', 'Tienes razón, no me di cuenta de que les afectaba.'], ['m', 'Necesito que estés a la apertura. ¿Qué está pasando los sábados?'], ['o', 'Llevo a mi hija donde su abuela. ¿Podemos ver mi horario?']], h: 'Dicho con preparación', d: 'Un hecho, su impacto, un pedido y una pregunta. Kevin te contó lo que nadie sabía.' },
    ], ch: 'Capítulo 4, página 91' },
];

const log = $('[data-log]'), opts = $('[data-opts]'), verdict = $('[data-verdict]'), scn = $('[data-scn]'), team = $('[data-team]');
let cur = 0, run = 0;
const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

/* Bloques isométricos, como los del libro */
const N = 'http://www.w3.org/2000/svg';
const P = { base: ['#D9D2F5', '#A99BE0', '#8877CC'], bad: ['#8E8D9A', '#6A6977', '#545361'], good: ['#7FFFEC', '#00D9B8', '#00A88F'] };
const pos = [[1.1, 0], [2.2, 0], [3.3, 0], [4.4, 0], [0, 0]];
const iso = (x, y) => [150 + x * 62 - y * 62, 190 + x * 36 + y * 36];
const poly = (pts, f, o = 1) => { const p = document.createElementNS(N, 'polygon'); p.setAttribute('points', pts.map((a) => a.join()).join(' ')); if (f) p.setAttribute('fill', f); p.style.opacity = o; return p; };
let mood = 'base';
const floor = (() => { const c = (x, y) => iso(x, y); const a = c(-0.7, -1), b = c(5.4, -1), d = c(5.4, 1.6), e = c(-0.7, 1.6); const g = document.createElementNS(N, 'g'); const dn = ([x, y]) => [x, y + 12]; g.append(poly([e, d, dn(d), dn(e)], '#3A0C9E'), poly([d, b, dn(b), dn(d)], '#2C0880'), poly([a, b, d, e], '#5E17EB')); return g; })();
team.append(floor);
const blocks = [4, 0, 1, 2, 3].map((k) => { const g = document.createElementNS(N, 'g'); const f = [0, 1, 2].map(() => poly([[0, 0]])); g.append(...f); team.append(g); return { k, f }; });
const lab = document.createElementNS(N, 'text'); lab.textContent = 'TÚ'; lab.setAttribute('class', 'tu'); team.append(lab);
const draw = (h) => blocks.forEach(({ k, f }) => {
  const [x, y] = pos[k], z = Math.max(4, h[k]), r = 0.38, up = ([a, b]) => [a, b - z];
  const A = iso(x - r, y - r), B = iso(x + r, y - r), C = iso(x + r, y + r), D = iso(x - r, y + r);
  [[up(A), up(B), up(C), up(D)], [up(D), up(C), C, D], [up(C), up(B), B, C]].forEach((p, i) => f[i].setAttribute('points', p.map((q) => q.join()).join(' ')));
  if (k === 4) { const t = iso(x, y); lab.setAttribute('x', t[0]); lab.setAttribute('y', t[1] - z - 34); }
});
const go = spring([52, 52, 52, 52, 78], draw, 120, 13);
function setTeam(m) {
  mood = m;
  blocks.forEach(({ k, f }) => { const c = k === 4 ? ['#FFFFFF', '#D9D2F5', '#B9AEEA'] : P[m]; f.forEach((p, i) => p.setAttribute('fill', c[i])); });
  go(m === 'good' ? [74, 98, 124, 152, 78] : m === 'bad' ? [38, 28, 18, 9, 132] : [52, 52, 52, 52, 78]);
}

function bubble([who, t]) {
  const d = document.createElement('div');
  d.className = 'b ' + who;
  if (who === 'o') { const n = document.createElement('small'); n.textContent = S[cur].other; d.append(n); }
  d.append(t);
  log.append(d);
  log.scrollTo({ top: log.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
}
async function say(m, id) {
  if (m[0] === 'o') {
    const t = document.createElement('div'); t.className = 'b o typing'; t.innerHTML = '<i></i><i></i><i></i>'; t.setAttribute('aria-hidden', 'true');
    log.append(t); log.scrollTop = log.scrollHeight;
    await wait(750); t.remove();
  } else await wait(650);
  if (id === run) bubble(m);
}

async function load(i) {
  cur = i; const id = ++run, s = S[i];
  $$('button', scn).forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  $('[data-chat-name]').textContent = s.name; $('[data-chat-time]').textContent = s.time;
  log.replaceChildren(); opts.replaceChildren(); setTeam('base');
  verdict.replaceChildren(Object.assign(document.createElement('p'), { textContent: s.you }));
  s.intro.forEach(bubble);
  s.opts.forEach((o) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = o.t;
    b.onclick = () => pick(o, id); opts.append(b);
  });
}
async function pick(o, id) {
  if (id !== run) return;
  const s = S[cur];
  opts.replaceChildren(); bubble(['m', o.t]);
  for (const m of o.then) { await say(m, id); if (id !== run) return; }
  await wait(350); if (id !== run) return;
  setTeam(o.good ? 'good' : 'bad');
  const h = document.createElement('h3'), p = document.createElement('p'), c = document.createElement('small');
  h.textContent = o.h; h.className = o.good ? 'g' : 'r'; p.textContent = o.d; c.textContent = s.ch;
  const buy = Object.assign(document.createElement('a'), { className: 'btn btn-c', href: '#comprar', textContent: 'Comprar el libro' });
  verdict.replaceChildren(h, p, c, buy);
  const again = document.createElement('button'); again.type = 'button'; again.className = 'opt'; again.textContent = o.good ? 'Ver qué pasa con la otra respuesta' : 'Volver a intentarlo'; again.onclick = () => load(cur);
  const next = document.createElement('button'); next.type = 'button'; next.className = 'opt nx'; const n = (cur + 1) % S.length; next.textContent = `Ahora eres ${S[n].tab}`; next.onclick = () => load(n);
  opts.append(again, next);
  log.scrollTop = log.scrollHeight;
}
S.forEach((s, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<strong>${s.tab}</strong> ${s.place}`; b.onclick = () => load(i); scn.append(b);
});
load(0);
