/* Partículas de la portada (WebGL). Las frases del día a día se deshacen y forman el título.
   Todo el movimiento se calcula en la tarjeta gráfica; aquí solo se mandan unos pocos números por cuadro. */
const FR = ['¿Lo revisas?', '¿Tienes un minuto?', 'Nadie nos dijo que había cambiado', 'Mejor dime tú qué hago', '¿Qué plazo?', 'Ahora hay que pedirte cita', 'El expediente tiene una duda', 'Uy, se puso seria', 'Con el líder anterior siempre fue así', '¿Qué hago con esto?', 'Total, Carla lo revisa', 'Otra vez abajo', '¿Y si faltas mañana?', 'Ok…'];
// posición en pantalla (0 a 1) y profundidad de cada frase
const POS = [[0.2, 0.17, 120], [0.85, 0.71, -200], [0.74, 0.3, 160], [0.17, 0.36, -60], [0.43, 0.21, 220], [0.86, 0.16, 0], [0.32, 0.435, 60], [0.45, 0.545, -260], [0.76, 0.49, -80], [0.26, 0.6, 220], [0.58, 0.72, -200], [0.84, 0.59, 160], [0.13, 0.27, -340], [0.58, 0.6, -300]];
const POS_M = [[0.3, 0.13, 40], [0.66, 0.2, 80], [0.5, 0.28, 0], [0.4, 0.36, 120], [0.75, 0.42, -120], [0.42, 0.49, 30], [0.55, 0.56, -60]];
const FR_M = [0, 1, 4, 3, 7, 9, 12].map((i) => FR[i]);
const TONO = [[1, 1, 1], [0, 1, 0.85], [1, 0.87, 0.33], [1, 1, 1], [0.82, 0.75, 1]];

const VS = `#version 300 es
precision highp float;
in vec2 aT; in vec3 aP; in vec3 aR; in float aK; in vec3 aTC; in vec3 aPC;
uniform vec2 uRes, uPtr; uniform vec3 uSeal; uniform float uDpr, uT, uForm, uMorph, uVort, uSet, uSize, uIntro;
out vec4 vC;
float io(float x){ x=clamp(x,0.,1.); return x<.5?4.*x*x*x:1.-pow(-2.*x+2.,3.)/2.; }
float ou(float x){ x=clamp(x,0.,1.); return 1.-pow(1.-x,4.); }
void main(){
  vec2 c=uRes*.5, par=(uPtr-c);
  vec2 pos; float size; vec4 col;
  if(aK>1.5){ // motas sueltas que dan profundidad
    float d=.35+aR.z; vec2 q=aT+vec2(sin(uT*.21*d+aR.x*6.3),cos(uT*.17*d+aR.y*6.3))*46.*d-par*.05*d;
    vec2 s=q-uSeal.xy; float l=length(s); q=mix(q,uSeal.xy+s/max(l,1.)*(uSeal.z*1.1+fract(l*.013)*uSeal.z),uVort*.8);
    pos=q; size=1.3+aR.z*2.6; col=vec4(aTC,(.16+.5*aR.x)*(.6+.4*sin(uT*1.3*d+aR.y*9.)));
  } else {
    float z=aP.z+uT*42.; float k=900./max(120.,900.-z);
    vec2 ph=c+aP.xy*k+par*-.03*k;
    vec2 du=c+(aR.xy-.5)*uRes*1.9;
    float f=ou(uForm*1.5-aR.z*.5);
    vec2 p0=mix(du,ph,f);
    float e=io(uMorph*1.75-(aT.x/uRes.x*.5+aR.z*.25)); float arc=sin(3.14159*e);
    vec2 n=vec2(sin(p0.y*.011+uT*1.7+aR.x*2.4),cos(p0.x*.009-uT*1.4+aR.y*2.4));
    pos=mix(p0,aT,e)+n*arc*(90.+130.*aR.z);
    size=mix(1.5*k*mix(.7,1.,f),uSize,e)+arc*1.2;
    float dep=clamp((aP.z+460.)/620.,.3,1.);
    col=vec4(mix(aPC,aTC,smoothstep(.35,.95,e)),mix(f*dep,1.,e));
    if(aK>.5) col.a*=mix(1.-e,1.,1.-uIntro);
    // remolino alrededor del sello
    float v=io(uVort*1.7-aR.z*.7); float w=aR.x*6.28318+uT*(2.1-1.3*aR.y)+v*2.4;
    float r=uSeal.z*(1.04+1.15*aR.y*aR.y*aR.y+.1*sin(uT*2.+aR.x*30.));
    vec2 g=uSeal.xy+vec2(cos(w),sin(w))*r;
    float va=sin(3.14159*v); pos=mix(pos,g,v)+n*va*(40.+90.*aR.z);
    vec3 pal=aR.z<.5?vec3(0.,1.,.85):aR.z<.8?vec3(1.):vec3(1.,.87,.33);
    col.rgb=mix(col.rgb,pal,v); size=mix(size,1.2+1.9*aR.z,v); col.a*=mix(1.,.85,v);
    col.a*=1.-uSet; // con el título real a la vista, estas partículas se apagan
  }
  gl_Position=vec4(pos.x/uRes.x*2.-1.,1.-pos.y/uRes.y*2.,0.,1.);
  if(col.a<.004) gl_Position=vec4(9.);
  gl_PointSize=max(1.,size*uDpr); vC=col;
}`;
const FS = `#version 300 es
precision mediump float; in vec4 vC; out vec4 o;
void main(){ float d=length(gl_PointCoord-.5); float a=vC.a*(1.-smoothstep(.38,.5,d)); o=vec4(vC.rgb*a,a); }`;

export function crearPolvo(canvas, h1) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  const U = {}; ['uRes', 'uPtr', 'uSeal', 'uDpr', 'uT', 'uForm', 'uMorph', 'uVort', 'uSet', 'uSize', 'uIntro'].forEach((n) => (U[n] = gl.getUniformLocation(pr, n)));
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  let off = 0; for (const [n, k] of [['aT', 2], ['aP', 3], ['aR', 3], ['aK', 1], ['aTC', 3], ['aPC', 3]]) { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 60, off * 4); off += k; }
  let W = 0, H = 0, dpr = 1, count = 0, dust = 0, size = 3;

  const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d', { willReadFrequently: true }); };
  // Lee en qué píxeles hay tinta, con una separación regular
  const puntos = (x, w, h, sc, paso) => { const d = x.getImageData(0, 0, w, h).data, r = []; for (let j = 0; j < h; j += paso) for (let i = 0; i < w; i += paso) { const q = (Math.floor(j) * w + Math.floor(i)) * 4; if (d[q + 3] > 120) r.push([i / sc, j / sc, d[q] / 255, d[q + 1] / 255, d[q + 2] / 255]); } return r; };

  function build() {
    W = canvas.offsetWidth; H = canvas.offsetHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr; gl.viewport(0, 0, canvas.width, canvas.height);
    const o = canvas.getBoundingClientRect(), sc = W < 900 ? 2 : 1.5, cw = Math.ceil(W * sc), ch = Math.ceil(H * sc);
    const a = lienzo(cw, ch), b = lienzo(cw, ch); a.scale(sc, sc); b.scale(sc, sc);
    const tw = document.createTreeWalker(h1, 4), rg = document.createRange();
    while (tw.nextNode()) {
      const n = tw.currentNode, st = getComputedStyle(n.parentElement), fs = parseFloat(st.fontSize);
      a.font = `700 ${fs}px Poppins`; a.fillStyle = st.color;
      for (let i = 0; i < n.length; i++) { if (!n.data[i].trim()) continue; rg.setStart(n, i); rg.setEnd(n, i + 1); const r = rg.getBoundingClientRect(); a.fillText(n.data[i], r.left - o.left, r.top - o.top + r.height / 2 + fs * 0.35); }
    }
    const s = h1.querySelector('.strike'), r = s.getBoundingClientRect(), x = r.left - o.left, y = r.top - o.top;
    b.strokeStyle = '#00FFD9'; b.lineCap = 'round'; b.lineWidth = parseFloat(getComputedStyle(s.firstElementChild).strokeWidth);
    b.beginPath(); b.moveTo(x + (12 / 900) * r.width, y + (78 / 90) * r.height); b.lineTo(x + (888 / 900) * r.width, y + (12 / 90) * r.height); b.stroke();
    const max = W < 900 ? 15000 : 36000, area = puntos(a, cw, ch, sc, 3).length * 9, paso = Math.max(1, Math.sqrt(area / max));
    const tit = puntos(a, cw, ch, sc, paso), tach = puntos(b, cw, ch, sc, paso);
    size = (paso / sc) * 1.75;

    // Frases
    const P = W < 900 ? POS_M : POS, F = W < 900 ? FR_M : FR, fs = W < 900 ? 21 : Math.max(26, Math.min(40, W * 0.026)), fr = [];
    P.forEach(([px, py, z], i) => {
      const m = lienzo(10, 10); m.font = `500 ${fs * 2}px Poppins`;
      const w = Math.ceil(m.measureText(F[i]).width) + 8, h = Math.ceil(fs * 3), t = lienzo(w, h);
      t.font = m.font; t.fillStyle = '#fff'; t.fillText(F[i], 4, fs * 2.1);
      const k = 900 / (900 - z), k2 = 900 / (800 - z), half = (w / 4) * k2 + 28, sx = Math.max(half, Math.min(W - half, px * W)), cx = (sx - W / 2) / k2, cy = (py * H - H / 2) / k, col = TONO[i % TONO.length];
      puntos(t, w, h, 2, 2).forEach(([u, v]) => fr.push([cx + u - w / 4, cy + v - h / 4, z, col]));
    });
    const all = tit.length + tach.length; dust = W < 900 ? 120 : 340; count = dust + all;
    // Cada frase recibe partículas en proporción a su tinta; se barajan para que el viaje sea caótico
    const idx = Array.from({ length: all }, (_, i) => Math.floor((i * fr.length) / all));
    for (let i = all - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const D = new Float32Array(count * 15); let p = 0;
    const put = (...v) => { D.set(v, p); p += 15; }, R = Math.random;
    for (let i = 0; i < dust; i++) put(R() * W, R() * H, 0, 0, 0, R(), R(), R(), 2, ...TONO[i % 5], 1, 1, 1);
    [[tit, 0], [tach, 1]].forEach(([l, k], g) => l.forEach(([tx, ty, cr, cg, cb], i) => { const f = fr[idx[(g ? tit.length : 0) + i]]; put(tx, ty, f[0], f[1], f[2], R(), R(), R(), k, cr, cg, cb, ...f[3]); }));
    gl.bufferData(gl.ARRAY_BUFFER, D, gl.STATIC_DRAW);
  }
  function draw(s) {
    gl.uniform2f(U.uRes, W, H); gl.uniform2f(U.uPtr, s.px, s.py); gl.uniform3f(U.uSeal, s.sx, s.sy, s.sr);
    gl.uniform1f(U.uDpr, dpr); gl.uniform1f(U.uT, s.t); gl.uniform1f(U.uForm, s.form); gl.uniform1f(U.uMorph, s.morph); gl.uniform1f(U.uVort, s.vort); gl.uniform1f(U.uSet, s.set); gl.uniform1f(U.uSize, size); gl.uniform1f(U.uIntro, s.intro);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, s.set === 1 ? dust : count);
  }
  return { build, draw };
}
