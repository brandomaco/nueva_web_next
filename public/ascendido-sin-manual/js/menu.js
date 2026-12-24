import { $ } from './util.js';

// Menú de celular: se cierra al elegir, al tocar fuera o con Escape
const top = $('.top'), b = $('[data-menu]');
const pon = (abierto) => {
  top.classList.toggle('abre', abierto);
  b.setAttribute('aria-expanded', abierto);
  b.setAttribute('aria-label', abierto ? 'Cerrar el menú' : 'Abrir el menú');
};
b.addEventListener('click', () => pon(!top.classList.contains('abre')));
document.addEventListener('click', (e) => { if (!top.contains(e.target) || e.target.closest('.top a')) pon(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && top.classList.contains('abre')) { pon(false); b.focus(); } });
matchMedia('(min-width:900px)').addEventListener('change', () => pon(false));
