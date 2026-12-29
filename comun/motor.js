// Motor vertical V9: cada pieza es una FUNCIÓN DEL TIEMPO que pinta en un canvas
// de 1080×1920 unidades. Mismo t = mismo fotograma (nada de estado entre fotogramas), así que se puede arrastrar,
// renderizar y sacar desenfoque de movimiento de verdad promediando subfotogramas.
//   V9.pieza(nombre, familia, { pal, hold, que, sobre, sale, …textos }, (g, t, p, D) => { … })
// sobre: true = capa transparente para ir encima de tu video (g.fondo() no se pinta solo). sale: true = fundido final.
// Textos: '*palabra' = Instrument Serif cursiva en el acento; '|' = salto de línea.
// Este archivo es común a las tres colecciones. Lo propio de cada una va en su kit.js.
window.V9 = (() => {
  const [W, H] = window.V9_TAM || [1080, 1920], TAU = Math.PI * 2, { sin, cos, min, max, floor, abs, sqrt, PI, atan2, hypot, exp } = Math

  // ── Paletas: bg fondo · tx tinta · mu apagado · ln línea · sf superficie · ac acento · b segundo color · on texto sobre ac
  const PAL = {
    hueso:   { bg: '#f0eee9', tx: '#141414', mu: '#a29e95', ln: '#d8d4ca', sf: '#ffffff', ac: '#ff3d2e', b: '#1f3dff', on: '#ffffff' },
    gris:    { bg: '#f6f6f6', tx: '#1c1c1c', mu: '#a0a0a0', ln: '#dcdcdc', sf: '#ffffff', ac: '#ff4545', b: '#1c1c1c', on: '#ffffff' },
    carbon:  { bg: '#111112', tx: '#f5f4f0', mu: '#7a797d', ln: '#2c2c2f', sf: '#1d1d20', ac: '#ff4a3d', b: '#ffd23e', on: '#ffffff' },
    cobalto: { bg: '#1d3cff', tx: '#ffffff', mu: '#a5b4ff', ln: '#4a63ff', sf: '#1530d8', ac: '#ffe23f', b: '#ff6a4d', on: '#101010' },
    tomate:  { bg: '#f5391f', tx: '#fff5ec', mu: '#ffb3a3', ln: '#ff6a52', sf: '#d92c14', ac: '#151212', b: '#ffd9c7', on: '#ffffff' },
    menta:   { bg: '#b9efcf', tx: '#0d2a1e', mu: '#6fae8d', ln: '#98dab4', sf: '#e4fbee', ac: '#ff4f2b', b: '#0f6b47', on: '#ffffff' },
    rosa:    { bg: '#ffc4d6', tx: '#35091a', mu: '#cf83a0', ln: '#f7a9c1', sf: '#fff0f5', ac: '#e3003f', b: '#35091a', on: '#ffffff' },
    sol:     { bg: '#ffcf1f', tx: '#17130a', mu: '#a88712', ln: '#e9b800', sf: '#ffe883', ac: '#ee300d', b: '#17130a', on: '#ffffff' },
    pino:    { bg: '#0c3b33', tx: '#eafbf3', mu: '#6fa596', ln: '#1f5a4d', sf: '#124a40', ac: '#ffb59a', b: '#d9ff6a', on: '#0c2a24' },
    cielo:   { bg: '#a8d8ff', tx: '#08213b', mu: '#6a9cc6', ln: '#8cc6f3', sf: '#e6f4ff', ac: '#ff4326', b: '#0b4fd1', on: '#ffffff' },
    vino:    { bg: '#3a0b1f', tx: '#ffeaf0', mu: '#a5647d', ln: '#5c1c36', sf: '#4d1229', ac: '#ff6f8b', b: '#ffcf7a', on: '#3a0b1f' },
    lima:    { bg: '#d6f24a', tx: '#161a05', mu: '#8da01f', ln: '#bfdc2f', sf: '#f0fbb4', ac: '#ff3b2f', b: '#161a05', on: '#ffffff' },
    naranja: { bg: '#ff7a1a', tx: '#1c0c02', mu: '#b24e06', ln: '#e86505', sf: '#ff9c52', ac: '#fff4e6', b: '#1c0c02', on: '#1c0c02' },
    luna:    { bg: '#0b1238', tx: '#eef1ff', mu: '#6875b8', ln: '#222c66', sf: '#141d50', ac: '#ff8f78', b: '#f6efcf', on: '#0b1238' },
  }

  // ── Números
  const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, k) => a + (b - a) * k
  const E = {
    lin: t => t, out: t => 1 - (1 - t) ** 3, out5: t => 1 - (1 - t) ** 5, in: t => t * t * t, in2: t => t * t, out2: t => 1 - (1 - t) * (1 - t),
    inout: t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, io5: t => t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2,
    sua: t => t * t * (3 - 2 * t), expo: t => t >= 1 ? 1 : 1 - 2 ** (-10 * t), back: t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2,
  }
  const pr = (t, t0, d, e = 'out') => E[e](cl((t - t0) / d))
  // resorte de 0 a 1: f = vueltas por segundo, z = freno
  const res = (t, t0 = 0, f = 2, z = 0.32) => { const u = t - t0; if (u <= 0) return 0; const w = TAU * f, d = w * sqrt(1 - z * z); return 1 - exp(-z * w * u) * (cos(d * u) + z * w / d * sin(d * u)) }
  const rnd = (i, s = 0) => { const v = sin(i * 12.9898 + s * 78.233 + 3.71) * 43758.5453; return v - floor(v) }
  const azar = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let q = Math.imul(s ^ s >>> 15, 1 | s); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296 }
  const PERM = (() => { const r = azar(7), a = Array.from({ length: 256 }, (_, i) => i); for (let i = 255; i > 0; i--) { const j = floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return Uint8Array.from([...a, ...a]) })()
  const GRA = Float32Array.from({ length: 256 }, (_, i) => rnd(i, 9) * 2 - 1)
  // ruido de valor 3D suave, −1 a 1
  const ruido = (x, y = 0, z = 0) => { const X = floor(x), Y = floor(y), Z = floor(z), f = v => v * v * (3 - 2 * v), u = f(x - X), v = f(y - Y), w = f(z - Z), a = X & 255, b = Y & 255, c = Z & 255
    const h = (i, j, k) => GRA[PERM[PERM[PERM[(a + i) & 255] + ((b + j) & 255)] + ((c + k) & 255)]]
    return mix(mix(mix(h(0, 0, 0), h(1, 0, 0), u), mix(h(0, 1, 0), h(1, 1, 0), u), v), mix(mix(h(0, 0, 1), h(1, 0, 1), u), mix(h(0, 1, 1), h(1, 1, 1), u), v), w) }

  // ── Color
  const TINTES = window.V9_TINTES, _hx = new Map(), hex = h => { let v = _hx.get(h); if (!v) { window.V9_ANOTA?.(h); const n = parseInt((TINTES?.[h.toLowerCase()] || h).slice(1), 16); v = [n >> 16 & 255, n >> 8 & 255, n & 255]; _hx.set(h, v) } return v }
  const _cm = new Map(), col = (a, b, k) => { k = Math.round(cl(k) * 64); if (k <= 0) return a; if (k >= 64) return b; const id = a + b + k; let v = _cm.get(id); if (!v) { const A = hex(a), B = hex(b); v = '#' + A.map((q, i) => Math.round(mix(q, B[i], k / 64)).toString(16).padStart(2, '0')).join(''); _cm.set(id, v) } return v }
  const _al = new Map(), alfa = (h, a) => { a = Math.round(cl(a) * 100) / 100; const id = h + a; let v = _al.get(id); if (!v) { v = `rgba(${hex(h).join(',')},${a})`; _al.set(id, v) } return v }

  // ── Trazos: listas de puntos [[x,y],…]
  const largo = pts => { let s = 0; const a = [0]; for (let i = 1; i < pts.length; i++) a.push(s += hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return a }
  const _lg = new WeakMap(), lg = pts => { let v = _lg.get(pts); if (!v) _lg.set(pts, v = largo(pts)); return v }
  // punto a la fracción k del recorrido: [x, y, ángulo]
  const punto = (pts, k) => { const a = lg(pts), n = a.length, d = cl(k) * a[n - 1]; let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = lo + hi >> 1; a[m] <= d ? lo = m : hi = m } const u = (d - a[lo]) / (a[hi] - a[lo] || 1), p = pts[lo], q = pts[hi]; return [mix(p[0], q[0], u), mix(p[1], q[1], u), atan2(q[1] - p[1], q[0] - p[0])] }
  const parcial = (pts, k0, k1) => { if (k1 <= k0) return []; const a = lg(pts), T = a[a.length - 1], o = [punto(pts, k0)]; for (let i = 0; i < a.length; i++) if (a[i] > k0 * T && a[i] < k1 * T) o.push(pts[i]); o.push(punto(pts, k1)); return o }
  const bez = (a, b, c, d, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]] })
  const curva = (P, n = 14, cerrada = false) => { const o = [], m = P.length, g = i => cerrada ? P[(i + m) % m] : P[cl(i, 0, m - 1)]; for (let i = 0; i < (cerrada ? m : m - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); for (let j = 0; j < n; j++) { const t = j / n, q = t * t, r = q * t; o.push([0, 1].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * q + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * r))) } } o.push(cerrada ? o[0] : P[m - 1]); return o }
  // reparte n puntos a la misma distancia
  const reparte = (pts, n) => Array.from({ length: n }, (_, i) => punto(pts, i / (n - 1)).slice(0, 2))
  const rectR = (x, y, w, h, r, n = 8) => { const o = []; for (const [cx, cy, a] of [[x + w - r, y + r, -PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, PI / 2], [x + r, y + r, PI]]) for (let i = 0; i <= n; i++) o.push([cx + r * cos(a + PI / 2 * i / n), cy + r * sin(a + PI / 2 * i / n)]); o.push(o[0]); return o }

  // ── 3D: rota (rx, ry, rz), aleja `d` y proyecta con foco `f` → [x, y, escala, z] (z mayor = más lejos)
  const cam3 = ({ rx = 0, ry = 0, rz = 0, d = 1400, f = 1400, cx = 540, cy = 960 } = {}) => { const a = cos(ry), b = sin(ry), c = cos(rx), e = sin(rx), g = cos(rz), h = sin(rz); return (x, y, z) => { let X = x * a + z * b, Z = z * a - x * b, Y = y * c - Z * e; Z = y * e + Z * c; const X2 = X * g - Y * h; Y = X * h + Y * g; const s = f / max(1, Z + d); return [cx + X2 * s, cy + Y * s, s, Z] } }

  // ── Texto
  // f: g Geist · i Inter · x Mona Sans ancha · n Mona Sans angosta · a Anton · s Instrument Serif cursiva · r la misma, recta · c Snell Roundhand en Mac, Caveat en el resto · m Geist Mono · h Caveat (a mano)
  const FU = { g: '"Geist V",Geist,system-ui,sans-serif', i: '"Inter V",Inter,system-ui,sans-serif', x: '"Mona Sans","Geist V",sans-serif', n: '"Mona Sans","Geist V",sans-serif', a: 'Anton,Impact,sans-serif', s: '"Instrument Serif",Georgia,serif', r: '"Instrument Serif",Georgia,serif', c: '"Snell Roundhand",Caveat,cursive', m: '"Geist Mono",ui-monospace,monospace', h: 'Caveat,cursive' }
  const FP = { s: () => 'italic 400', r: () => 400, a: () => 400, m: () => 500, c: o => (o.w || 400) >= 600 ? 700 : 400, x: o => `${o.it ? 'italic ' : ''}${Math.round(o.w || 800)} expanded`, n: o => `${o.it ? 'italic ' : ''}${Math.round(o.w || 800)} condensed` }
  const LS = { g: -0.045, i: -0.055, x: -0.03, n: -0.03, a: -0.005, s: -0.02, r: -0.02, c: 0, m: -0.02, h: 0 }, fuente = o => `${FP[o.f] ? FP[o.f](o) : (o.it ? 'italic ' : '') + Math.round(o.w || 600)} ${o.s || 80}px ${FU[o.f || 'g']}`
  const hoja = (w, h) => { const c = document.createElement('canvas'); c.width = max(1, Math.ceil(w)); c.height = max(1, Math.ceil(h)); return c }
  const _mc = hoja(4, 4).getContext('2d'), conLS = 'letterSpacing' in _mc, _md = new Map()
  const mide = (s, o) => { const f = fuente(o), ls = (o.ls ?? LS[o.f || 'g']) * (o.s || 80), id = f + ls + s; let v = _md.get(id); if (v == null) { if (_md.size > 6000) _md.clear(); _mc.font = f; if (conLS) _mc.letterSpacing = '0px'; v = _mc.measureText(s).width + ls * s.length; _md.set(id, v) } return v }
  const pinta = (c, s, x, y, o) => { // x = borde izquierdo, y = centro óptico
    c.font = fuente(o); c.textBaseline = 'alphabetic'; c.textAlign = 'left'; const z = o.s || 80, ls = (o.ls ?? LS[o.f || 'g']) * z, yb = y + z * 0.35, fn = o.tr ? 'strokeText' : 'fillText'
    if (conLS) { c.letterSpacing = ls + 'px'; c[fn](s, x, yb) } else { let q = ''; for (const ch of s) { c[fn](ch, x + _mc_w(o, q) + ls * q.length, yb); q += ch } } }
  const _mc_w = (o, s) => s ? mide(s, { ...o, ls: 0 }) : 0
  const limpia = s => String(s).replace(/(^|[\s|])\*/g, '$1')

  // ── Iconos de línea, 24×24
  const ICO = {
    chat: 'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z', corazon: 'M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.500 15.400 12 20 12 20z',
    reloj: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3.200 2', cal: 'M6.500 5h11A2.500 2.500 0 0 1 20 7.500v10a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 17.500v-10A2.500 2.500 0 0 1 6.500 5zM4 10h16M8.500 3v4M15.500 3v4',
    check: 'M5 12.500l4.500 4.500L19 7.500', cruz: 'M6.500 6.500l11 11M17.500 6.500l-11 11', persona: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4.500 20.500c.6-4 3.700-6 7.500-6s6.900 2 7.500 6', play: 'M8 5.500v13l11-6.500z',
    tel: 'M5 4h4l1.500 5-2.500 1.500a11 11 0 0 0 5.500 5.500L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.500 1.500C10.500 20.500 3.500 13.500 3.500 5.500A1.500 1.500 0 0 1 5 4z', flecha: 'M4 12h15M13 6l6 6-6 6', rayo: 'M13 3 5 13.500h6L10.500 21 19 10h-6z', lupa: 'M11 4.500a6.500 6.500 0 1 0 0 13a6.500 6.500 0 1 0 0-13M16 16l4.500 4.500',
    enviar: 'M20.500 3.500 10 14M20.500 3.500 14 20.500l-4-6.500-6.500-4z', estrella: 'M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6L3.400 9.800l6-.8z',
  }
  const _pi = {}, camino = n => _pi[n] || (_pi[n] = new Path2D(ICO[n] || n))

  // ── WebGL: un solo contexto para todas las piezas; el resultado se copia al canvas de cada una
  let gl = null, glc = null; const progs = new Map()
  const VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
  const FH = `#version 300 es
precision highp float;out vec4 o;uniform vec2 uR;uniform float uT,uD,a0,a1,a2,a3,a4,a5;uniform vec3 bg,tx,mu,ln,sf,ac,b,on;uniform sampler2D T0,T1;uniform vec4 uP[24];
#define L (vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y)/uR*vec2(${W}.,${H}.))
#define TAU 6.2831853
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+7.1));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
vec4 tex(sampler2D t,vec2 p){return texture(t,p/vec2(${W}.,${H}.));}
vec4 texB(sampler2D t,vec2 p,float l){return textureLod(t,p/vec2(${W}.,${H}.),l);}
float aa(float d){float w=fwidth(d);return smoothstep(-w,w,d);}
`
  // ── Sólidos 3D (g.solido): objeto descrito por `float map(vec3 p)` (distancia con signo, cabe en una esfera de radio 1,25),
  // iluminado como foto de producto y con borde transparente. Materiales: cromo · negro (cromo oscuro) · yeso (mate b/n) · color (satinado, uC)
  const F3 = `uniform mat3 uM;uniform vec3 uC;uniform float uZ;uniform int uK;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float sdEsf(vec3 p,float r){return length(p)-r;}
float sdCaja(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float sdToro(vec3 p,float R,float r){return length(vec2(length(p.xy)-R,p.z))-r;}
float sdCil(vec3 p,float r,float h,float e){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float sdCap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float sdCono(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return (length(q-d*h)-mix(r1,r2,h))*.85;}
float sdElip(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
float extr(float d,float z,float h,float e){vec2 w=vec2(d,abs(z)-h)+e;return min(max(w.x,w.y),0.)+length(max(w,0.))-e;}
float map(vec3 p);
//COLOR
vec3 nor(vec3 p){vec2 e=vec2(.0012,-.0012);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float est(vec3 r){float y=r.y;float v=mix(.10,.62,smoothstep(-.9,.95,y));v=mix(v,.05,smoothstep(.30,.0,abs(y+.06))*.85);v+=1.05*smoothstep(.52,.60,y)*smoothstep(.93,.84,y)*smoothstep(.75,.55,abs(r.x+.12));v+=.95*smoothstep(.72,.80,r.x)*smoothstep(.75,.45,abs(y-.1));v+=.7*smoothstep(-.80,-.88,r.x)*smoothstep(.6,.3,abs(y-.15));v+=.35*smoothstep(-.55,-.7,y);v+=.12*sin(r.x*9.+y*13.+sin(r.z*7.)*2.);return max(v,.02);}
float marcha(vec3 ro,vec3 rd,float t,float tf,int n,float px,out float b){b=1.;float bt=t;for(int i=0;i<n;i++){float d=map(ro+rd*t);float q=d/(px*t);if(q<b){b=q;bt=t;}if(d<.0007*t)return t;t+=d*.92;if(t>tf)break;}return b<1.?-bt:-1e4;}
void main(){vec2 q=(gl_FragCoord.xy/uR*2.-1.)*uZ;vec3 ro=uM*vec3(0.,0.,5.),rd=normalize(vec3(q*1.3,-5.));vec3 vr=rd;rd=uM*rd;float bb=dot(ro,rd),cc=dot(ro,ro)-1.72,di=bb*bb-cc;if(di<0.){o=vec4(0.);return;}di=sqrt(di);float b;float t=marcha(ro,rd,max(-bb-di,.01),-bb+di,110,2.6*uZ/uR.x/5.,b);
if(t<-1e3){o=vec4(0.);return;}float a=t>0.?1.:clamp(1.-b,0.,1.);t=abs(t);vec3 p=ro+rd*t,n=nor(p);vec3 nv=n*uM;if(dot(nv,vr)>0.)nv=normalize(nv-vr*dot(nv,vr)*1.02);
float ao=clamp(.35+.65*(map(p+n*.09)/.09*.6+map(p+n*.24)/.24*.4),0.,1.);float fr=pow(1.-max(0.,-dot(nv,vr)),4.);vec3 base=tinte(p);vec3 c;vec3 rv=reflect(vr,nv);vec3 lk=normalize(vec3(-.55,.75,.6));
if(uK<2){vec3 ro2=p+n*.012,rd2=uM*rv;float b2;float t2=marcha(ro2,rd2,.02,1.6,26,.0001,b2);float v=est(rv);if(t2>0.){vec3 n2=nor(ro2+rd2*t2)*uM;v=est(reflect(rv,n2))*.62;}v=mix(v,1.15,fr*.55)*mix(.55,1.,ao);v=smoothstep(.0,1.12,v);v=pow(v,1.12);vec3 k=mix(vec3(.10,.115,.14),vec3(.985,.99,1.),v);c=uK==0?mix(k,k*base*1.25,step(.02,abs(base.r-1.)+abs(base.g-1.)+abs(base.b-1.))*.9):mix(vec3(.012,.013,.017),vec3(.80,.83,.88),pow(v,2.4));}
else{float d=max(0.,dot(nv,lk));float ro3=marcha(p+n*.02,uM*lk,.03,1.8,24,.02,b);float so=ro3>0.?.35:mix(.6,1.,clamp(b,0.,1.));float re=pow(max(0.,dot(nv,normalize(vec3(.9,.25,-.35)))),2.);float sp=pow(max(0.,dot(rv,lk)),uK==2?14.:46.);float v=(.16+.95*d*so)*ao+.30*re+.10*nv.y*ao;c=uK==2?vec3(v*.93+sp*.10)*base:base*(v*1.02+.12)+sp*.45*so+fr*.12;}
o=vec4(clamp(c,0.,1.)*a,a);}
`
  const MAT = { cromo: 0, negro: 1, yeso: 2, color: 3 }
  const inicGL = () => { if (gl || glc) return gl; glc = hoja(4, 4); gl = glc.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!gl) return null; const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); glc.addEventListener('webglcontextlost', () => { gl = null; glc = null; progs.clear(); generacion++ }); return gl }
  let generacion = 0
  const programa = fs => { let p = progs.get(fs); if (p) return p; const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error('shader: ' + gl.getShaderInfoLog(x)); return x }, q = gl.createProgram(); gl.attachShader(q, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(q, sh(gl.FRAGMENT_SHADER, FH + fs)); gl.bindAttribLocation(q, 0, 'a'); gl.linkProgram(q); const u = {}; p = { q, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(q, n)) }; progs.set(fs, p); return p }

  // ── Lienzo: lo que recibe cada pieza
  class Lienzo {
    constructor(cv, def, props) { this.cv = cv; this.c = cv.getContext('2d'); this.def = def; this.p = props; this.P = { ...escoge(props.pal, def.def.pal), ...(props.acento ? { ac: props.acento } : {}) }; this.cache = new Map(); this.k = 1; this.t = 0; this.gen = generacion }
    memo(id, fn) { let v = this.cache.get(id); if (v === undefined) { v = fn(); this.cache.set(id, v) } return v }
    fijo(id, fn) { const m = this.def.memoria || (this.def.memoria = new Map()); let v = m.get(id); if (v === undefined) { v = fn(); m.set(id, v) } return v }
    suelta() { if (gl) for (const v of this.cache.values()) if (v && v.tex && v.gen === generacion) gl.deleteTexture(v.tex); this.cache.clear() }
    // dibujo guardado: canvas propio a la resolución de pantalla (w×h en unidades)
    sprite(id, w, h, fn, f = 1) { return this.memo('s:' + id, () => { const q = this.k * f, h0 = hoja(w * q, h * q), c = h0.getContext('2d'); c.scale(q, q); const v = this.c; this.c = c; try { fn(c) } finally { this.c = v } h0.w = w; h0.h = h; return h0 }) }
    pega(sp, x, y, o = 1) { const c = this.c, a = c.globalAlpha; c.globalAlpha = a * o; c.drawImage(sp, x, y, sp.w, sp.h); c.globalAlpha = a }
    en(x, y, o, fn) { const c = this.c; c.save(); c.translate(x, y); if (o.r) c.rotate(o.r); if (o.s != null || o.sx != null || o.sy != null) c.scale((o.s ?? 1) * (o.sx ?? 1), (o.s ?? 1) * (o.sy ?? 1)); if (o.o != null) c.globalAlpha *= cl(o.o); fn(c); c.restore() }
    cam(x, y, s, r, fn) { const c = this.c; c.save(); c.translate(W / 2, H / 2); if (r) c.rotate(r); c.scale(s, s); c.translate(-x, -y); fn(c); c.restore() }
    recorta(fn, dentro) { const c = this.c; c.save(); c.beginPath(); fn(c); c.clip(); dentro(c); c.restore() }
    fondo(q = this.P.bg) { this.c.fillStyle = q; this.c.fillRect(-W, -H, W * 3, H * 3) }
    rect(x, y, w, h, r, f, s, lw = 2) { const c = this.c; if (w <= 0 || h <= 0) return; c.beginPath(); r ? c.roundRect(x, y, w, h, Array.isArray(r) ? r : min(r, w / 2, h / 2)) : c.rect(x, y, w, h); if (f) { c.fillStyle = f; c.fill() } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke() } }
    circ(x, y, r, f, s, lw = 2) { if (r <= 0) return; const c = this.c; c.beginPath(); c.arc(x, y, r, 0, TAU); if (f) { c.fillStyle = f; c.fill() } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke() } }
    elip(x, y, a, b, f, s, lw = 2, r = 0) { if (a <= 0 || b <= 0) return; const c = this.c; c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); if (f) { c.fillStyle = f; c.fill() } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke() } }
    poli(pts, f, s, lw = 2, cerrada = true) { if (pts.length < 2) return; const c = this.c; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); if (cerrada) c.closePath(); if (f) { c.fillStyle = f; c.fill() } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke() } }
    linea(pts, s, lw = 4, dash) { if (pts.length < 2) return; const c = this.c; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.strokeStyle = s; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; if (dash) { c.setLineDash(dash); c.lineDashOffset = dash.off || 0 } c.stroke(); if (dash) c.setLineDash([]) }
    path(d, f, s, lw = 2) { const c = this.c, q = camino(d); if (f) { c.fillStyle = f; c.fill(q) } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(q) } }
    ico(n, x, y, z, s, lw = 1.8, f) { this.en(x - z / 2, y - z / 2, { s: z / 24 }, () => this.path(n, f, s, lw)) }
    mide(s, o) { return mide(s, o) }
    // texto suelto. o: s tamaño, w peso, f fuente (g s m h), c color, a alineación (c i d), o opacidad, b desenfoque, sc escala, r giro, tr ancho de trazo
    txt(s, x, y, o = {}) {
      const c = this.c, op = o.o ?? 1; if (op <= 0.004 || !s) return; const w = mide(s, o), z = o.s || 80, q = o.c || this.P.tx, a = c.globalAlpha, dx = o.a === 'i' ? 0 : o.a === 'd' ? -w : -w / 2
      const mv = o.sc != null || o.r; if (mv) { c.save(); c.translate(x, y); if (o.r) c.rotate(o.r); if (o.sc != null) c.scale(o.sc, o.sc); x = 0; y = 0 }
      const bl = (o.b || 0) * this.k
      if (bl < 0.7) { c.globalAlpha = a * op; if (o.tr) { c.strokeStyle = q; c.lineWidth = o.tr; c.lineJoin = 'round' } else c.fillStyle = q; pinta(c, s, x + dx, y, o) }
      else { const m = this.nieblas(s, o, w, z, q), n = cl(Math.log2(bl / 0.55), 0, m.length - 1.001), i = floor(n), f = n - i, P0 = m.pad; for (const [j, u] of [[i, 1 - f], [i + 1, f]]) if (u > 0.01) { c.globalAlpha = a * op * u; c.drawImage(m[j], x + dx - P0, y - m.h / 2, m.w, m.h) } }
      c.globalAlpha = a; if (mv) c.restore()
    }
    // copias cada vez más chicas del texto: al estirarlas salen desenfocadas sin usar filtros
    nieblas(s, o, w, z, q) { return this.memo('n:' + fuente(o) + (o.ls ?? '') + (o.tr || '') + q + s, () => { const pad = z * 0.55 + 20, w0 = w + pad * 2, h0 = z * 1.3 + pad * 2, k = this.k, m = []; let a = hoja(w0 * k, h0 * k), c = a.getContext('2d'); c.scale(k, k); c.fillStyle = c.strokeStyle = q; if (o.tr) c.lineWidth = o.tr; pinta(c, s, pad, h0 / 2, o); m.push(a)
      for (let i = 0; i < 6 && min(a.width, a.height) > 6; i++) { const n = hoja(a.width / 2, a.height / 2), d = n.getContext('2d'); d.imageSmoothingQuality = 'high'; d.globalCompositeOperation = 'lighter'; d.globalAlpha = 0.25; for (const [u, v] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) d.drawImage(a, u, v, n.width, n.height); m.push(n); a = n }
      m.pad = pad; m.w = w0; m.h = h0; return m }) }
    // frase que entra palabra a palabra, de desenfocada a nítida. o: s, a, t0, paso, d, c, w, lh, tf (empieza a irse), sube
    frase(s, x, y, o = {}) {
      const z = o.s || 88, t = o.t ?? this.t, t0 = o.t0 ?? 0.1, paso = o.paso ?? 0.11, d = o.d ?? 0.42, lh = (o.lh ?? 1.08) * z, al = o.a || 'c', w = o.w || 600, m = this.memo(`f:${s}|${z}|${w}|${o.f || ''}`, () => String(s).split('|').map(l => { let X = 0; const ws = l.trim().split(/\s+/).filter(Boolean).map(q => { const k = q[0] === '*', T = k ? q.slice(1) : q, st = k ? { s: z * 1.1, f: 's' } : { s: z, w, f: o.f }, a = mide(T, st), r = { T, k, st, x: X, a }; X += a + z * 0.25; return r }); return { ws, w: X - z * 0.25 } }))
      let n = 0; m.forEach((l, j) => { const x0 = al === 'i' ? x : al === 'd' ? x - l.w : x - l.w / 2, Y = y + (j - (m.length - 1) / 2) * lh; for (const q of l.ws) { const k = pr(t, t0 + n * paso, d), f = o.tf != null ? pr(t, o.tf + n * 0.02, 0.3, 'in2') : 0; n++; if (k <= 0 || f >= 1) continue; this.txt(q.T, x0 + q.x, Y + (1 - k) * (o.sube ?? z * 0.22) - f * z * 0.2, { ...q.st, a: 'i', c: q.k ? (o.ck || this.P.ac) : (o.c || this.P.tx), o: min(1, k * 1.5) * (1 - f) * (o.o ?? 1), b: (1 - k) * z * 0.2 + f * z * 0.16 }) } })
      return { w: max(...m.map(l => l.w)), fin: t0 + n * paso + d }
    }
    // burbuja de chat; lado i (x = borde izq.), d (x = borde der.), c (centro)
    burbuja(x, y, s, o = {}) { const z = o.s || 44, lado = o.lado || 'i', w = o.an || (s ? mide(s, { s: z, w: 500 }) + z * 1.5 : z * 3), h = z * 2.05, r = z * 0.95, k = o.sc ?? 1, f = o.c || (lado === 'd' ? this.P.ac : this.P.sf), tx = o.tx || (lado === 'd' ? this.P.on : this.P.tx); if (k <= 0.001) return { w, h }
      const x0 = lado === 'd' ? -w : lado === 'c' ? -w / 2 : 0; this.en(x, y + h / 2, { s: k, o: o.o ?? 1, r: o.r }, () => { this.rect(x0, -h, w, h, lado === 'd' ? [r, r, z * 0.25, r] : lado === 'i' ? [r, r, r, z * 0.25] : r, f); if (o.puntos != null) for (let i = 0; i < 3; i++) this.circ(x0 + w / 2 + (i - 1) * z * 0.62, -h / 2 - max(0, sin(o.puntos * 7 - i * 0.8)) * z * 0.28, z * 0.17, tx); else if (s) this.txt(s, x0 + w / 2, -h / 2, { s: z, w: 500, c: tx }) }); return { w, h } }
    // tamaño de letra para que la frase entre en `an` de ancho
    cabe(s, an, tope = 400, w = 600) { return min(tope, an / max(...String(s).split('|').map(l => { let X = -25; for (const q of l.trim().split(/\s+/)) X += 25 + (q[0] === '*' ? mide(q.slice(1), { s: 110, f: 's' }) : mide(q, { s: 100, w })); return X })) * 100) }
    // trozo de un sprite, todo en unidades
    corte(sp, sx, sy, sw, sh, x, y, w, h) { const q = sp.width / sp.w, r = sp.height / sp.h; if (w > 0 && h > 0 && sw > 0 && sh > 0) this.c.drawImage(sp, sx * q, sy * r, sw * q, sh * r, x, y, w, h) }
    // n puntos repartidos por la forma de un dibujo (letras o figura): Float32Array [x0, y0, x1, y1, …]
    puntosDe(id, n, fn, paso = 4) { return this.fijo('pt:' + id + n, () => { const h0 = hoja(W / 2, H / 2), c = h0.getContext('2d', { willReadFrequently: true }); c.scale(0.5, 0.5); const a = this.c, k = this.k; this.c = c; this.k = 0.5; const ca = this.cache; this.cache = new Map(); try { fn(c) } finally { this.c = a; this.k = k; this.cache = ca } const d = c.getImageData(0, 0, W / 2, H / 2).data, q = [], z = paso / 2, r = azar(n + 5); for (let y = 0; y < H / 2; y += z) for (let x = 0; x < W / 2; x += z) if (d[(floor(y) * (W / 2) + floor(x)) * 4 + 3] > 128) q.push([x * 2, y * 2]); for (let i = q.length - 1; i > 0; i--) { const j = floor(r() * (i + 1));[q[i], q[j]] = [q[j], q[i]] } const o = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const v = q[i % (q.length || 1)] || [540, 960]; o[i * 2] = v[0] + (i >= q.length ? r() * 4 - 2 : 0); o[i * 2 + 1] = v[1] + (i >= q.length ? r() * 4 - 2 : 0) } return o }) }
    persona(x, y, r, f, o = 1) { this.en(x, y, { o }, c => { this.circ(0, -r * 0.42, r * 0.42, f); c.beginPath(); c.moveTo(-r * 0.8, r * 0.95); c.bezierCurveTo(-r * 0.8, r * 0.2, -r * 0.4, r * 0.12, 0, r * 0.12); c.bezierCurveTo(r * 0.4, r * 0.12, r * 0.8, r * 0.2, r * 0.8, r * 0.95); c.closePath(); c.fillStyle = f; c.fill() }) }
    // textura para los shaders: se dibuja una vez con el mismo lienzo
    textura(id, fn) { let v = this.cache.get('t:' + id); if (v && v.gen === generacion) return v; if (!inicGL()) return null; const q = min(this.k, 1.5), h0 = hoja(W * q, H * q), c = h0.getContext('2d'); c.scale(q, q); const a = this.c, k = this.k; this.c = c; try { fn(c) } finally { this.c = a; this.k = k } const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, h0); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); v = { tex, gen: generacion }; this.cache.set('t:' + id, v); return v }
    gl(fs, u = {}, texs = []) { if (!inicGL()) return false; const w = this.cv.width, h = this.cv.height; if (glc.width < w || glc.height < h) { glc.width = max(w, glc.width); glc.height = max(h, glc.height) } const p = programa(fs), P = this.P; gl.useProgram(p.q); gl.viewport(0, 0, w, h); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
      gl.uniform2f(p.u('uR'), w, h); gl.uniform1f(p.u('uT'), this.t); gl.uniform1f(p.u('uD'), this.D); for (const n of ['bg', 'tx', 'mu', 'ln', 'sf', 'ac', 'b', 'on']) { const q = hex(P[n]); gl.uniform3f(p.u(n), q[0] / 255, q[1] / 255, q[2] / 255) } this._u(p, u)
      texs.forEach((x, i) => { if (!x) return; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x.tex); gl.uniform1i(p.u('T' + i), i) }); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); const c = this.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(glc, 0, glc.height - h, w, h, 0, 0, w, h); c.restore(); return true }
    _u(p, u) { for (const n in u) { const v = u[n], l = p.u(n); if (n === 'uP') gl.uniform4fv(p.u('uP[0]'), v); else if (n === 'uK') gl.uniform1i(l, v); else if (typeof v === 'number') gl.uniform1f(l, v); else if (v.length === 9) gl.uniformMatrix3fv(l, false, v); else if (v.length === 3) gl.uniform3fv(l, v) } }
    // objeto 3D en un cuadrado de lado o.s centrado en (x, y). mapa = GLSL con `float map(vec3 p)` y, si quiere colores, `vec3 tinte(vec3 p)` (1,1,1 = sin teñir).
    // o: s lado · rx ry rz giro · mat cromo|negro|yeso|color · c color hex · o opacidad · b desenfoque · z alejar (1 = radio 1,25 llena el cuadro) · u { a0…a5 } para animar la forma
    solido(mapa, x, y, o = {}) {
      const lado = o.s || 700, op = o.o ?? 1; if (op <= 0.004 || lado < 2 || !inicGL()) return; const px = Math.round(min(1500, max(24, lado * this.k * (o.calidad || 1)))); if (glc.width < px || glc.height < px) { glc.width = max(px, glc.width); glc.height = max(px, glc.height) }
      const p = programa(F3.replace('//COLOR', /vec3 tinte\(/.test(mapa) ? 'vec3 tinte(vec3 p);' : 'vec3 tinte(vec3 p){return uC;}') + mapa), a = o.rx || 0, b = o.ry || 0, c = o.rz || 0, A = cos(a), S = sin(a), B = cos(b), U = sin(b), C = cos(c), Z = sin(c)
      // transpuesta de Rz·Rx·Ry, por columnas: lleva del espacio de la vista al del objeto
      const R = [[C * B - Z * S * U, -Z * A, C * U + Z * S * B], [Z * B + C * S * U, C * A, Z * U - C * S * B], [-A * U, S, A * B]], q = hex(o.c || '#ffffff')
      gl.useProgram(p.q); gl.viewport(0, 0, px, px); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.uniform2f(p.u('uR'), px, px); gl.uniform1f(p.u('uT'), this.t)
      this._u(p, { uM: [...R[0], ...R[1], ...R[2]], uC: q.map(v => v / 255), uZ: o.z || 1, uK: MAT[o.mat || 'cromo'], a0: 0, a1: 0, a2: 0, a3: 0, a4: 0, a5: 0, ...o.u }); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3)
      const d = this.c, ga = d.globalAlpha; d.globalAlpha = ga * op; if ((o.b || 0) * this.k > 0.7) d.filter = `blur(${(o.b * this.k).toFixed(1)}px)`; d.drawImage(glc, 0, glc.height - px, px, px, x - lado / 2, y - lado / 2, lado, lado); d.filter = 'none'; d.globalAlpha = ga }
    // dibuja lo de fn desenfocado b unidades (una capa entera: caro, usarlo solo mientras dura el movimiento)
    borroso(b, fn, o = 1) { if (b * this.k < 0.7 && o >= 0.996) return fn(this.c); if (o <= 0.004) return; const cv = this.cv, h0 = this._bo && this._bo.width === cv.width ? this._bo : (this._bo = hoja(cv.width, cv.height)); if (this._enBo) return fn(this.c); this._enBo = true; const c = h0.getContext('2d'), real = this.c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, h0.width, h0.height); c.setTransform(real.getTransform()); c.globalAlpha = 1; this.c = c; try { fn(c) } finally { this.c = real; this._enBo = false } real.save(); real.setTransform(1, 0, 0, 1, 0, 0); real.globalAlpha *= cl(o); if (b * this.k >= 0.7) real.filter = `blur(${(b * this.k).toFixed(1)}px)`; real.drawImage(h0, 0, 0); real.restore() }
    // foto (ruta en p.src…) recortada para cubrir w×h; sin foto devuelve false y la pieza dibuja su relleno
    foto(src, x, y, w, h, o = {}) { const im = src && FOTOS.get(src); if (!im || !im.naturalWidth) return false; const c = this.c, q = max(w / im.naturalWidth, h / im.naturalHeight) * (o.zoom || 1), sw = w / q, sh = h / q; c.save(); if (o.r) { c.beginPath(); c.roundRect(x, y, w, h, o.r); c.clip() } if (o.filtro) c.filter = o.filtro; c.globalAlpha *= o.o ?? 1; c.drawImage(im, (im.naturalWidth - sw) * (o.fx ?? 0.5), (im.naturalHeight - sh) * (o.fy ?? 0.35), sw, sh, x, y, w, h); c.restore(); return true }
    // un fotograma. mb = subfotogramas para el desenfoque de movimiento (1 = sin)
    pinta(t, mb = 1) { const k = this.cv.width / W; if (k !== this.k || this.gen !== generacion) { this.suelta(); this.k = k; this.gen = generacion } this.D = this.p.hold; if (mb <= 1) return this._uno(t)
      const real = this.c, cvr = this.cv, a = this._ac && this._ac.width === cvr.width ? this._ac : (this._ac = hoja(cvr.width, cvr.height)), b = this._su && this._su.width === cvr.width ? this._su : (this._su = hoja(cvr.width, cvr.height)), ca = a.getContext('2d'); this.cv = b; this.c = b.getContext('2d')
      if (this.p.sobre) { ca.globalCompositeOperation = 'copy'; ca.globalAlpha = 0; ca.drawImage(b, 0, 0); ca.globalCompositeOperation = 'lighter' }
      try { for (let i = 0; i < mb; i++) { this._uno(max(0, t + (i / mb - 0.5) * 0.5 / 60 * 1.6)); ca.globalAlpha = this.p.sobre ? 1 / mb : 1 / (i + 1); ca.drawImage(b, 0, 0) } } finally { this.cv = cvr; this.c = real } real.setTransform(1, 0, 0, 1, 0, 0); real.globalAlpha = 1; if (this.p.sobre) real.clearRect(0, 0, cvr.width, cvr.height); real.drawImage(a, 0, 0) }
    _uno(t) { const c = this.c, k = this.k, D = this.D; this.t = t; c.setTransform(k, 0, 0, k, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none'; if (this.p.sobre) c.clearRect(0, 0, W, H); else this.fondo(); c.save(); const z = 1 + (this.p.deriva ?? 0.03) * t / D; c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2); this.def.draw(this, t, this.p, D); c.restore(); const f = this.p.sale ? pr(t, D - 0.26, 0.26, 'in2') : 0; if (f > 0) { c.globalAlpha = f; if (this.p.sobre) c.globalCompositeOperation = 'destination-out'; this.fondo(); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over' } }
  }

  // ── Registro
  const TODAS = {}, FAM = {}, FOTOS = new Map(), DEFECTO = { pal: 'hueso', hold: 4, deriva: 0.03 }
  // colores: el nombre de una paleta, o los tuyos: { bg, tx, ac, … }, con de: 'nombre' para partir de otra. Lo que no digas sale de bg y tx
  const escoge = (p, base) => { if (!p || typeof p === 'string') return PAL[p] || PAL.hueso; const q = {}; for (const [k, v] of Object.entries(p)) { if (typeof v === 'string' && v[0] === '#') { const h = v.length === 4 ? '#' + [...v.slice(1)].map(x => x + x).join('') : v; if (!/^#[0-9a-f]{6}$/i.test(h)) throw Error('color que no entiendo: ' + v); q[k] = h } else if (['bg', 'tx', 'mu', 'ln', 'sf', 'ac', 'b', 'on'].includes(k)) throw Error(k + ': los colores van como #rrggbb'); else if (k !== 'de') q[k] = v }
    const P = { ...(PAL[p.de] || PAL[base] || PAL[DEFECTO.pal] || PAL.hueso), ...q }; if (q.bg || q.tx) Object.assign(P, { mu: col(P.tx, P.bg, 0.42), ln: col(P.tx, P.bg, 0.75), sf: col(P.bg, P.tx, 0.07) }, q); if (q.ac && !q.on) { const [r, g, b] = hex(q.ac); P.on = r * 0.3 + g * 0.59 + b * 0.11 > 150 ? '#111111' : '#ffffff' } return P }
  const paleta = (n, q) => { PAL[n] = { ...PAL.hueso, ...q } }, familia = (id, titulo, que) => { FAM[id] = [titulo, que] }
  // carga las fotos que use una pieza antes de pintarla (rutas de cualquier texto que termine en .jpg, .png o .webp)
  const fotos = p => Promise.all(Object.values(p).flat().filter(s => typeof s === 'string' && /\.(jpe?g|png|webp)$/i.test(s) && !FOTOS.has(s)).map(s => { const im = new Image(); FOTOS.set(s, im); im.src = s; return im.decode().catch(() => console.error('imagen que no carga: ' + s)) }))
  const pieza = (n, fam, def, draw) => { if (TODAS[n]) console.error('nombre repetido: ' + n); TODAS[n] = { n, fam, def: { ...DEFECTO, ...def }, draw } }
  const crea = (cv, n, props) => new Lienzo(cv, TODAS[n], { ...TODAS[n].def, ...props })
  const NO = new Set(['pal', 'hold', 'que', 'deriva', 'acento', 'sobre', 'sale']), textos = n => Object.entries(TODAS[n].def).filter(([k, v]) => !NO.has(k) && (typeof v === 'string' || Array.isArray(v) && v.every(x => typeof x === 'string')))
  const FUENTES = ['600 40px "Geist V"', '900 40px "Geist V"', '500 40px "Geist Mono"', 'italic 400 40px "Instrument Serif"', '400 40px "Instrument Serif"', '600 40px Caveat', '400 40px Anton', '600 40px "Inter V"', '800 expanded 40px "Mona Sans"', '800 condensed 40px "Mona Sans"']
  const lista = () => Promise.all(FUENTES.map(f => document.fonts.load(f))).then(() => _md.clear())
  // fuente propia de una carpeta: V9.fuente('k', '"Nombre",sans-serif', { ls: -0.03, w: 700, prueba: '700 40px "Nombre"' }); su @font-face va al final de motor.css
  const fuenteNueva = (k, familia, { ls = -0.03, w = 600, prueba } = {}) => { FU[k] = familia; LS[k] = ls; FP[k] = o => `${o.it ? 'italic ' : ''}${Math.round(o.w || w)}`; FUENTES.push(prueba || `${w} 40px ${familia.split(',')[0]}`) }
  // cambia una letra del motor ('*' = todas) por otra familia ya cargada
  const cambiaLetra = (k, familia) => { for (const q of k === '*' ? Object.keys(FU) : [k]) { if (!FU[q]) { fuenteNueva(q, '"' + familia + '",sans-serif'); continue } FU[q] = '"' + familia + '",' + FU[q]; FUENTES.push('600 40px "' + familia + '"') } }
  // conecta las piezas al kit (pieza.html, render.py): PIEZAS[n] con la misma forma que las demás
  const alKit = PZ => Object.keys(TODAS).forEach(n => { const T = TODAS[n]; if (PZ[n]) return console.error('nombre repetido: ' + n); const muestras = /[?&]render=1/.test(location.search) ? 8 : 1; let g = null
    PZ[n] = { def: { ...T.def }, dur: p => p.hold, opaca: !T.def.sobre, vertical: true, sinSalida: true, html: () => '<canvas class="lb"></canvas>', cues: () => [], draw(t, r, p) { const cv = r.querySelector('canvas'); if (!g || g.cv0 !== cv) { const k = window.devicePixelRatio || 1; cv.width = W * k; cv.height = H * k; g = crea(cv, n, p); g.cv0 = cv } g.pinta(t, p.muestras || muestras) } } })
  return { W, H, TAU, PAL, E, cl, mix, pr, res, rnd, azar, ruido, col, alfa, hex, punto, parcial, bez, curva, reparte, rectR, largo, cam3, mide, limpia, hoja, pieza, crea, TODAS, FAM, DEFECTO, paleta, familia, fotos, textos, lista, alKit, Lienzo, cambiaLetra, fuente: fuenteNueva }
})()
