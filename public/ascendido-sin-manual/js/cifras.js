import { $$, reduce } from './util.js';
import { alVer } from './ver.js';

// Las cifras del libro giran como un contador mecánico y se detienen en su número al verse.
// Sin movimiento o sin JavaScript: queda el número escrito en la página
if (!reduce) $$('[data-cifra]').forEach((n, i) => {
  const cifra = n.textContent;
  const leer = Object.assign(document.createElement('span'), { className: 'vh', textContent: cifra });
  const rodillos = [...cifra].map((d, j) => {
    const r = Object.assign(document.createElement('span'), { className: 'rod', textContent: d });
    const tira = document.createElement('i');
    const fin = 10 * (j + 1) + +d;
    tira.append(...Array.from({ length: fin + 1 }, (_, k) => Object.assign(document.createElement('span'), { textContent: k % 10 })));
    tira.style.setProperty('--fin', fin);
    tira.style.setProperty('--t', `${1100 + j * 350}ms`);
    r.style.setProperty('--d', `${i * 90}ms`);
    r.setAttribute('aria-hidden', 'true');
    r.append(tira);
    return r;
  });
  n.replaceChildren(leer, ...rodillos);
  alVer(n, () => n.classList.add('gira'), '0px 0px -18% 0px');
});
