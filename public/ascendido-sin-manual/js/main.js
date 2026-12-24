import './menu.js';
import './ver.js';
import './cifras.js';
import './sello.js';
import './hero.js';
import './books.js';
import './chat.js';
import './radar.js';
import './tabs.js';
import './deck.js';
import './forms.js';
import './historias.js';

// Texto que se enciende palabra por palabra al leerlo
const lit = document.querySelector('[data-lit]');
const wrap = (n) => {
  if (n.nodeType === 3) {
    const f = document.createDocumentFragment();
    n.textContent.split(/(?<= )/).forEach((w) => { const s = document.createElement('span'); s.textContent = w; f.append(s); });
    n.replaceWith(f);
  } else [...n.childNodes].forEach(wrap);
};
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  [...lit.childNodes].forEach(wrap);
  const words = [...lit.querySelectorAll('span')];
  const upd = () => {
    const r = lit.getBoundingClientRect();
    const p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.25);
    words.forEach((w, i) => w.classList.toggle('on', i / words.length < p));
  };
  addEventListener('scroll', upd, { passive: true });
  upd();
}

// Lo que hoy te pasa se tacha y aparece lo que cambia; el mapa traza sus rutas al verse
const ver = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); ver.unobserve(e.target); } }), { rootMargin: '0px 0px -28% 0px' });
document.querySelectorAll('[data-cambio], [data-mundo]').forEach((n) => ver.observe(n));

/* Transferencia (solo Perú): en celular se abre a pedido, o al llegar desde un enlace que la menciona */
const tr = document.querySelector('#transferencia');
const trB = Object.assign(document.createElement('button'), { type: 'button', className: 'btn btn-ko transf-v', textContent: 'Ver cómo pagar por transferencia' });
const abrirTr = (si) => { tr.classList.toggle('corto', !si); trB.setAttribute('aria-expanded', si); trB.textContent = si ? 'Ver menos' : 'Ver cómo pagar por transferencia'; };
trB.addEventListener('click', () => abrirTr(tr.classList.contains('corto')));
tr.querySelector('h3').after(trB);
abrirTr(location.hash === '#transferencia');
document.addEventListener('click', (e) => { if (e.target.closest('a[href="#transferencia"]')) abrirTr(true); }, true);
