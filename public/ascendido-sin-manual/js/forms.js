import { $, $$ } from './util.js';
import { config } from './config.js';
import { answers } from './radar.js';
import { PAISES } from './paises.js';

$('[data-paises]').innerHTML = PAISES;

const mail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function check(form) {
  let first = null;
  $$('input[required], select[required]', form).forEach((i) => {
    const v = i.value.trim();
    const m = !v ? (i.type === 'email' ? 'Escribe tu correo.' : i.tagName === 'SELECT' ? 'Elige tu país.' : 'Escribe tu nombre.') : i.type === 'email' && !mail.test(v) ? 'Revisa el correo: debe verse como nombre@empresa.com.' : '';
    const e = document.getElementById(i.id + '-e');
    e.textContent = m; i.setAttribute('aria-invalid', !!m); i.setAttribute('aria-describedby', e.id);
    if (m && !first) first = i;
  });
  first?.focus();
  return !first;
}
document.addEventListener('input', (e) => { if (e.target.getAttribute?.('aria-invalid') === 'true') { e.target.setAttribute('aria-invalid', 'false'); document.getElementById(e.target.id + '-e').textContent = ''; } });
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

/* Capítulo gratis */
const PDF = '/ascendido-sin-manual/assets/capitulo-1-ascendido-sin-manual.pdf';
const lead = $('[data-lead]'), ok = $('[data-lead-ok]'), lerr = $('[data-lead-err]');
lead.addEventListener('submit', async (e) => {
  e.preventDefault(); lerr.textContent = '';
  if (!check(lead)) return;
  const btn = $('button', lead); btn.disabled = true; btn.classList.add('busy');
  const d = new FormData(lead);
  try {
    const r = await fetch('/api/libro/capitulo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nombre: d.get('nombre').trim(), correo: d.get('correo').trim(), pais: d.get('pais'), novedades: d.has('novedades'), radar: answers }) });
    if (!r.ok) throw 0;
    const { porCorreo } = await r.json().catch(() => ({}));
    el('a', { href: PDF, download: '' }).click();
    ok.replaceChildren(
      el('h3', { textContent: `Es tuyo, ${d.get('nombre').trim().split(' ')[0]}.` }),
      el('p', { textContent: 'La descarga ya empezó. Tu primer reto: mañana, anota en bloques de una hora todo lo que hagas y al final del día píntalo en tres colores.' }),
      ...(porCorreo ? [el('p', { textContent: `También te lo estamos enviando a ${d.get('correo').trim()}. Si no lo ves, revisa tu correo no deseado.` })] : []),
      el('div', { className: 'row' }, el('a', { className: 'btn btn-k', href: PDF, download: '', textContent: 'Descargar otra vez' }), el('a', { className: 'btn btn-ko', href: '#comprar', textContent: 'Ver el libro completo' })),
      el('p', { textContent: '¿Tienes una duda sobre el libro?' }),
      el('div', { className: 'row' }, el('a', { className: 'btn btn-wa', target: '_blank', rel: 'noopener', href: `https://wa.me/51944335240?text=${encodeURIComponent(`Hola, soy ${d.get('nombre').trim()}. Descargué el capítulo 1 de Ascendido sin manual y tengo una duda: `)}`, textContent: 'Escríbenos por WhatsApp' })));
    lead.hidden = true; ok.hidden = false; ok.focus({ preventScroll: true });
  } catch { lerr.textContent = 'No pudimos guardar tus datos. Revisa tu conexión e inténtalo otra vez.'; }
  btn.disabled = false; btn.classList.remove('busy');
});

/* Compra */
const usd = (n) => `${config.moneda} ${n}`;
const falta = Date.parse(config.finOferta) - Date.now(), oferta = falta > 0 && config.precio < config.precioNormal;
const precio = oferta ? config.precio : config.precioNormal, dias = Math.ceil(falta / 864e5);
$$('[data-price]').forEach((p) => (p.textContent = usd(precio)));
$('[data-por-conv]').textContent = `Son unos ${usd(Math.round(precio / 8))} por cada una de las 8 conversaciones.`;
if (oferta) {
  const dia = (t, o) => new Date(t).toLocaleDateString('es', { day: 'numeric', month: 'long', timeZone: 'America/Lima', ...o });
  const fin = dia(config.finOferta, { year: 'numeric' }), sube = dia(Date.parse(config.finOferta) + 6e4);
  $('[data-ahorro]').textContent = `Hasta el ${fin}. Desde el ${sube} cuesta ${usd(config.precioNormal)}.`;
  $('[data-quedan]').textContent = dias === 1 ? 'Último día' : `Quedan ${dias} días`;
} else {
  $('[data-pago-t]').textContent = 'Precio';
  $$('[data-oferta], [data-ahorro]').forEach((n) => n.remove());
}
$('[data-demo]').hidden = !config.demo;
const co = $('[data-co]'), body = $('[data-co-body]'), steps = $$('[data-co-steps] li');
// Vista previa de lo que pasa en Hotmart mientras no exista el enlace real
const VIEWS = [
  () => {
    const b = el('button', { type: 'button', className: 'btn btn-p btn-l', textContent: 'Simular pago aprobado' });
    b.onclick = () => { b.disabled = true; b.classList.add('busy'); setTimeout(() => show(1), 900); };
    const tr = el('a', { href: '#transferencia', textContent: 'paga por transferencia' }); tr.onclick = shut;
    body.replaceChildren(
      el('p', { textContent: 'Aquí se abre la página de pago de Hotmart. Ahí escribes tus datos y eliges cómo pagar.' }),
      el('ul', { className: 'meds' }, el('li', { textContent: `Total: ${usd(precio)}, en un solo pago` }), el('li', { textContent: 'Opciones de pago según tu país' })), b,
      el('p', { className: 'pay-note' }, '¿Estás en Perú? Si prefieres, ', tr, '.'),
      el('p', { className: 'pay-note' }, 'Al comprar aceptas los ', el('a', { href: '/ascendido-sin-manual/terminos', target: '_blank', textContent: 'términos de compra' }), '.'));
  },
  () => {
    const b = el('button', { type: 'button', className: 'btn btn-p btn-l', textContent: 'Listo' }); b.onclick = shut;
    body.replaceChildren(
      el('h3', { textContent: 'Ya tienes manual.' }),
      el('p', { textContent: 'Al confirmarse el pago, Hotmart te envía un correo con el acceso a:' }),
      el('div', { className: 'mail' }, ...[['Libro principal: Ascendido sin manual', 'PDF, 195 páginas'], ['Regalo, bono 1: Tus plantillas', 'PDF, 33 páginas'], ['Regalo, bono 2: Tu coach de IA', 'PDF, 17 páginas']].map(([a, c]) => el('p', { className: 'mail-f' }, el('strong', { textContent: a }), el('span', { textContent: c })))),
      el('p', { textContent: 'Para empezar hoy: abre la página 10 y busca la frase que más se parece a tu semana.' }), b);
  },
];
function show(i) {
  VIEWS[i]();
  steps.forEach((s, j) => { s.classList.toggle('on', j <= i); j === i ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current'); });
  co.scrollTop = 0; $('#co-t').focus({ preventScroll: true });
}
function shut() { co.classList.remove('in'); setTimeout(() => co.close(), 220); }
$('[data-buy]').onclick = () => { const url = oferta ? config.checkoutUrl : config.checkoutUrlNormal; if (url) { location.href = url; return; } show(0); co.showModal(); requestAnimationFrame(() => co.classList.add('in')); };
$('[data-co-x]').onclick = shut;
co.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
co.addEventListener('pointerdown', (e) => { if (e.target === co) shut(); });
