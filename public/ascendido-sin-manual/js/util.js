export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const seg = (p, a, b) => clamp((p - a) / (b - a));
export const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
// Todo texto entre comillas va en cursiva
export const cita = (t) => t.replace(/“[^”]*”/g, '<em>$&</em>');
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Resorte sobre un arreglo de números; se puede redirigir a mitad de camino
export function spring(init, draw, k = 170, c = 20) {
  let x = [...init], v = init.map(() => 0), to = [...init], raf = 0, last = 0;
  draw(x);
  const tick = (t) => {
    const dt = Math.min(0.032, (t - last) / 1000 || 0.016); last = t;
    let moving = false;
    x = x.map((xi, i) => {
      v[i] += (k * (to[i] - xi) - c * v[i]) * dt;
      const n = xi + v[i] * dt;
      if (Math.abs(v[i]) > 0.01 || Math.abs(to[i] - n) > 0.01) moving = true;
      return n;
    });
    if (!moving) x = [...to];
    draw(x);
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  return (next) => {
    to = [...next];
    if (reduce) { x = [...to]; draw(x); return; }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };
}
