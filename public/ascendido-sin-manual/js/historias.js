import { $, reduce } from './util.js';

/* La cinta avanza sin saltos: la lista se repite y vuelve al inicio justo cuando coincide. Frena con suavidad para poder leer. */
const cinta = $('[data-cinta]');
if (!reduce) {
  const copia = cinta.firstElementChild.cloneNode(true);
  copia.setAttribute('aria-hidden', 'true');
  cinta.append(copia);
  const anim = cinta.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 90000, iterations: Infinity });
  let meta = 1, v = 1, raf = 0;
  const paso = () => {
    v += (meta - v) * 0.12;
    if (Math.abs(meta - v) < 0.01) v = meta;
    anim.playbackRate = v;
    raf = v === meta ? 0 : requestAnimationFrame(paso);
  };
  const ir = (n) => { meta = n; if (!raf) raf = requestAnimationFrame(paso); };
  cinta.addEventListener('pointerenter', () => ir(0));
  cinta.addEventListener('pointerleave', () => ir(1));
  cinta.addEventListener('pointercancel', () => ir(1));
}
