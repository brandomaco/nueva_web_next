import { $, $$ } from './util.js';
import { C } from './data.js';

const root = $('[data-tabs]');
root.innerHTML = C.map((c, i) => `
  <article class="tab ${c.k ? 'dark' : ''}" style="--bg:${c.c};--i:${i}">
    <button class="spine" type="button" aria-expanded="false" aria-controls="t${i}"><b>${i + 1}</b><span>${c.full}</span></button>
    <div class="tab-in" id="t${i}">
      <div><p class="tcap">Capítulo ${i + 1} del libro</p><p class="tq">${c.q}</p></div>
      <img src="/ascendido-sin-manual/assets/iso/${i + 1}.webp" alt="" width="${i ? 951 : 1116}" height="786" loading="lazy">
      <h3>${c.w}</h3>
      <dl><div><dt>Dos herramientas</dt><dd>${c.t}<br>${c.t2}</dd></div><div><dt>La frase</dt><dd><em>“${c.f}”</em></dd></div><div><dt>El reto de 24 horas</dt><dd>${c.r}</dd></div></dl>
    </div>
  </article>`).join('');
const tabs = $$('.tab', root), wide = matchMedia('(min-width: 900px)');
let active = 0;
export function openTab(i) {
  active = i;
  tabs.forEach((t, j) => {
    t.classList.toggle('on', j === i);
    t.classList.toggle('after', j > i);
    $('.spine', t).setAttribute('aria-expanded', j === i);
    $('.tab-in', t).inert = wide.matches && j !== i;
  });
  if (!wide.matches) root.scrollTo({ left: tabs[i].offsetLeft - 20 });
}
root.addEventListener('click', (e) => { const s = e.target.closest('.spine'); if (s) openTab(tabs.indexOf(s.parentElement)); });
root.addEventListener('keydown', (e) => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (d && e.target.matches('.spine')) { e.preventDefault(); openTab((active + d + 8) % 8); $('.spine', tabs[active]).focus(); }
});
wide.addEventListener('change', () => openTab(active));
openTab(0);
// Cada título ocupa todo el ancho de su panel
document.fonts.ready.then(() => $$('h3', root).forEach((h) => { const s = document.createElement('span'); s.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:100px'; s.textContent = h.textContent; h.append(s); const w = s.offsetWidth / 100; s.remove(); h.style.setProperty('--em', w); }));
