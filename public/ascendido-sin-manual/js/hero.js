import { $, $$, clamp, seg, ease, reduce } from './util.js';
import { openBook } from './libro.js';
import { crearPolvo } from './polvo.js';

const stage = $('[data-stage]'), hero = $('[data-hero]'), heroIn = $('[data-hero-in]'), cover = $('[data-hero-cover]');
const book = $('[data-book]'), hoja = $('[data-hoja]'), story = $('[data-story]'), top = $('[data-top]');
const h1 = $('h1', hero), canvas = $('[data-polvo]'), glow = $('[data-glow]'), sello = $('[data-sello-w]'), root = document.documentElement;
let progress = 0;

/* ---------- La portada se encoge hasta volverse libro ---------- */
function layout() {
  const p = reduce ? 0 : clamp(-stage.getBoundingClientRect().top / (stage.offsetHeight - innerHeight));
  progress = p;
  top.classList.toggle('solid', reduce ? scrollY > innerHeight * 0.8 : p > 0.16);
  if (reduce) return;
  const W = hero.offsetWidth, H = hero.offsetHeight;
  const cw = Math.min(W, (H * 4) / 3), ch = (cw * 3) / 4; // recorte 4:3 final
  const bw = book.offsetWidth, bx = book.offsetLeft + bw / 2, by = book.offsetTop + book.offsetHeight / 2;
  const t = ease(seg(p, 0, 0.5));
  const s = 1 + (bw / cw - 1) * t;
  const ix = ((W - cw) / 2) * t, iy = ((H - ch) / 2) * t;
  hero.style.transform = `translate(${(bx - W / 2) * t}px, ${(by - H / 2) * t}px) scale(${s})`;
  hero.style.clipPath = `inset(${iy}px ${ix}px round ${(10 * t) / s}px)`;
  cover.style.width = cw + 'px';
  cover.style.opacity = seg(t, 0.3, 0.7);
  const done = t >= 1;
  hero.style.opacity = done ? 0 : 1;
  hero.style.pointerEvents = done ? 'none' : '';
  heroIn.style.opacity = 1 - seg(t, 0.3, 0.65);
  book.style.opacity = done ? 1 : 0;
  const o = ease(seg(p, 0.5, 0.9));
  book.style.transform = `rotateX(${7 * o}deg) rotateY(${-24 * o}deg)`;
  openBook(o);
  book.style.pointerEvents = o > 0.6 ? 'auto' : 'none';
  hoja.style.opacity = seg(p, 0.78, 0.9); hoja.inert = p < 0.8;
  const q = seg(p, 0.42, 0.66);
  story.style.opacity = q;
  story.style.transform = `translateY(${(1 - q) * 28}px)`;
  heroIn.inert = t > 0.4;
}
let queued = false;
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; layout(); }); } };
addEventListener('scroll', ask, { passive: true });

/* ---------- El ruido del día a día se convierte en el título ---------- */
const T = { frases: 0.75, forma: 2, dura: 1.35 }; // segundos
const S = { t: 0, form: 0, morph: 0, vort: 0, set: 0, intro: 1, px: innerWidth / 2, py: innerHeight / 2, sx: 0, sy: 0, sr: 1 };
let polvo = null, raf = 0, last = 0, phase = 'intro', giro = 0, giroOn = false, tx = S.px, ty = S.py, w0 = 0;

function done() { // el título real reemplaza a las partículas
  phase = 'listo'; S.morph = 1; S.form = 1;
  root.classList.add('done');
}
function medir() {
  const tr = hero.style.transform; hero.style.transform = 'none';
  polvo.build();
  S.sx = sello.offsetLeft + sello.offsetWidth / 2; S.sy = sello.offsetTop + sello.offsetHeight / 2; S.sr = sello.offsetWidth / 2;
  hero.style.transform = tr;
}
function tick(now) {
  raf = 0;
  if (progress > 0.5 || document.hidden) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now; S.t += dt;
  if (phase === 'intro') {
    S.form = clamp(S.t / T.frases); S.morph = clamp((S.t - T.forma) / T.dura);
    if (S.morph === 1 || progress > 0.04) done(); // si ya empezó a bajar, no lo hace esperar
  } else {
    S.set = giro > 0 ? 0 : clamp(S.set + dt / 0.22);
    if (S.set === 1) S.intro = 0;
    // giroOn sube el remolino; al caer el sello, las partículas regresan a su letra
    giro = clamp(giro + (giroOn ? dt / 1.1 : -dt / 1.25)); S.vort = giro;
    h1.style.opacity = giro > 0 ? 0 : S.set;
  }
  const f = 1 - Math.exp(-dt * 9); S.px += (tx - S.px) * f; S.py += (ty - S.py) * f;
  glow.style.transform = `translate(${S.px}px, ${S.py}px)`;
  polvo.draw(S);
  run();
}
function run() { if (!raf && polvo) raf = requestAnimationFrame(tick); }
const wake = () => { if (!raf) { last = performance.now(); run(); } };

if (!reduce) {
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    tx = e.clientX; ty = e.clientY; // la portada llena la pantalla mientras se puede interactuar
  });
  addEventListener('sello', ({ detail }) => { if (phase !== 'listo' || !polvo) return; giroOn = detail; if (detail) { S.set = 0; giro = Math.max(giro, 0.001); } wake(); });
  document.addEventListener('visibilitychange', wake);
  addEventListener('scroll', () => { if (progress < 0.5) wake(); }, { passive: true });
}
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { layout(); if (polvo && hero.offsetWidth !== w0) { w0 = hero.offsetWidth; medir(); wake(); } }, 150); });

document.fonts.load('700 100px Poppins').then(() => document.fonts.load('500 40px Poppins')).then(() => {
  layout();
  if (reduce) return root.classList.add('done');
  try { polvo = crearPolvo(canvas, h1); if (polvo) { w0 = hero.offsetWidth; medir(); } } catch (e) { console.warn('Sin partículas:', e.message); polvo = null; }
  if (!polvo) return done();
  if (progress > 0.1) { done(); S.set = 1; S.intro = 0; }
  wake();
});
