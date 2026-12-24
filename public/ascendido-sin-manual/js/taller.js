import { $, $$, reduce } from './util.js';
import './menu.js';
import './ver.js';

const A = 'administracion@nextidealab.com.pe', WHATSAPP = '51944335240';
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

/* Prueba: cada señal es una conversación, y lo marcado viaja en la consulta */
const caja = $('[data-senales]');
const marcadas = () => $$('input:checked', caja).map((i) => i.value);
function pinta() {
  const m = marcadas(), n = m.length;
  const num = $('[data-dia-n]');
  if (num.textContent !== String(n)) {
    num.textContent = n;
    if (!reduce) num.animate([{ transform: 'scale(.9)' }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' });
  }
  $('[data-dia-t]').textContent = !n ? 'Marca la primera señal.' : n === 1 ? 'Ya sabes por dónde empezar.' : n < 5 ? 'Tus líderes necesitan practicar esto.' : 'El taller completo es para tu empresa.';
  $('[data-dia-p]').textContent = n ? 'En el taller les damos más tiempo a estas conversaciones:' : 'Aquí verás qué conversaciones necesitan tus líderes.';
  // Se conservan las que ya estaban, para que solo entre la nueva
  const lista = $('[data-dia-l]'), hay = new Map([...lista.children].map((l) => [l.textContent, l]));
  [...hay].forEach(([x, l]) => { if (!m.includes(x)) l.remove(); });
  m.forEach((x, i) => { if (!hay.has(x)) lista.insertBefore(el('li', { textContent: x }), lista.children[i] ?? null); });
  $$('[data-conv]').forEach((l) => { $('.pri-t', l).hidden = !m.includes(l.dataset.conv); });
}
caja.addEventListener('change', pinta); pinta();

/* Formulario */
const form = $('[data-taller]'), ok = $('[data-taller-ok]'), err = $('[data-taller-err]');
const mail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const pon = (i, m) => { document.getElementById(i.id + '-e').textContent = m; i.setAttribute('aria-invalid', !!m); i.setAttribute('aria-describedby', i.id + '-e'); };
form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') pon(e.target, ''); });
form.addEventListener('submit', async (e) => {
  e.preventDefault(); err.textContent = '';
  const mal = $$('[required]', form).filter((i) => {
    const v = i.value.trim(), m = !v ? i.dataset.m : i.type === 'email' && !mail.test(v) ? 'Revisa el correo: debe verse como nombre@empresa.com.' : '';
    pon(i, m); return m;
  });
  if (mal.length) return mal[0].focus();
  const btn = $('button', form), d = { ...Object.fromEntries(new FormData(form)), senales: marcadas() };
  btn.disabled = true; btn.classList.add('busy');
  let enviado = false;
  try {
    const r = await fetch('/api/libro/taller', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) });
    enviado = r.ok && (await r.json()).enviado === true;
  } catch { /* sin servidor de correo: la persona lo envía desde el suyo */ }
  const nombre = d.nombre.trim().split(' ')[0];
  const txt = ['Hola, quiero información del taller Ascendido sin manual.', '', `Nombre: ${d.nombre}`, `Empresa: ${d.empresa}`, `Correo: ${d.correo}`, d.telefono.trim() ? `Teléfono: ${d.telefono}` : null, `Ciudad y país: ${d.lugar}`, `Líderes: ${d.lideres}`, `Modalidad: ${d.modalidad}`, d.senales.length ? `Señales marcadas: ${d.senales.join(', ')}` : null, d.mensaje.trim() ? `Qué busca con el taller: ${d.mensaje}` : null].filter((x) => x !== null).join('\r\n');
  const wa = (textContent) => el('a', { className: 'btn btn-wa btn-l', target: '_blank', rel: 'noopener', href: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`, textContent });
  if (enviado) {
    ok.replaceChildren(el('h3', { textContent: `Recibimos tu consulta, ${nombre}.` }), el('p', { textContent: `Te escribiremos a ${d.correo.trim()} en un máximo de 24 horas.` }), el('p', { textContent: '¿Prefieres seguir por WhatsApp? Tu consulta ya está escrita, solo presiona enviar.' }), el('div', { className: 'row' }, wa('Escríbenos por WhatsApp')));
  } else {
    ok.replaceChildren(
      el('h3', { textContent: `Falta un paso, ${nombre}.` }),
      el('p', { textContent: 'Tu mensaje está listo. Ábrelo en tu correo o en WhatsApp y presiona enviar.' }),
      el('div', { className: 'row' },
        el('a', { className: 'btn btn-ko btn-l', href: `mailto:${A}?subject=${encodeURIComponent('Taller Ascendido sin manual: ' + d.empresa)}&body=${encodeURIComponent(txt)}`, textContent: 'Abrir en mi correo' }),
        wa('Escríbenos por WhatsApp')));
  }
  form.hidden = true; ok.hidden = false; ok.focus({ preventScroll: true }); ok.scrollIntoView({ block: 'center' });
  btn.disabled = false; btn.classList.remove('busy');
});

/* Las citas numeradas abren la lista de fuentes */
$$('a[href="#fuentes"]').forEach((a) => a.addEventListener('click', () => { $('#fuentes').open = true; }));
