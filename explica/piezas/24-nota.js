// 24 · Notas sobre su plano. Marcas apoyadas en la persona: sus auriculares, sus hombros, su pecho, su micrófono o el borde del cuadro. Todas `sobre` y sin deriva, para que no se despeguen de él
{ const { pieza, va, paso, mix, cl, rnd, curva, punto, parcial, vida, pose, alfa, ruido, mide, pRect, pElipse, pSuave, CREMA, TINTA, TIZA } = V9, { sin, cos, PI, min, max, floor, abs, sqrt, hypot, exp } = Math, G = PI / 180, F = 'nota', OSC = '#10151a'
  V9.familia(F, 'Notas sobre su plano', 'Tiza y papelitos apoyados en la persona: en los auriculares, los hombros, el micrófono o el borde del cuadro.')

  // ── Su cuerpo en el plano de prueba (1080×1920). x = 528 es su eje
  const EJE = 528, espejo = P => P.map(([x, y]) => [EJE * 2 - x, y])
  const AUR = curva([[238, 974], [178, 938], [150, 850], [138, 745], [160, 640], [204, 585], [212, 505], [240, 452], [300, 390], [380, 338], [460, 314], [540, 306], [640, 320], [735, 366], [800, 434], [848, 512], [860, 585], [902, 640], [918, 745], [908, 850], [880, 930], [820, 968]], 8)
  const SIL = [...curva([[-80, 1268], [60, 1212], [190, 1166], [300, 1130], [306, 1060], [238, 974]], 8), ...AUR, ...curva([[820, 968], [762, 1060], [766, 1122], [880, 1160], [1010, 1205], [1160, 1268]], 8)]

  // ── Tiza sobre el video: debajo va lo mismo en pizarra, para que se lea también en un plano claro
  const raya = (g, P, o = {}) => { g.en(5, 7, {}, () => g.trazo(P, { ...o, lw: (o.lw || 14) + 3, c: OSC })); g.trazo(P, { ...o, lw: o.lw || 14 }) }
  const tizaS = (g, s, x, y, o) => { for (const d of [4, 8]) g.tiza(s, x + d, y + d, { ...o, c: OSC }); return g.tiza(s, x, y, o) }
  // forma de tiza que tapa lo que tiene atrás
  const placa = (g, P, o = {}) => { const c = g.c; c.save(); c.globalCompositeOperation = 'destination-out'; g.poli(P, '#000'); c.restore(); g.poli(P, alfa(g.P.bg, o.f ?? 0.6)); g.trazo([...P, P[0]], { lw: o.lw || 9, sem: o.sem }) }
  const flecha = (g, P, o = {}) => { raya(g, P, o); const T = (o.t0 ?? -9) + (o.d || 0.5); if (g.t < T) return; const [x, y] = P.at(-1), a = punto(P, 0.985)[2], q = s => [x - cos(a + s * 0.55) * 52, y - sin(a + s * 0.55) * 52]; raya(g, [q(-1), [x, y], q(1)], { lw: o.lw }) }
  // un lead; cuando se pierde, el aro cortado va más grueso que el del kit: a este tamaño y sobre el video se perdía
  const lead = (g, x, y, r, v) => v.e === 'perdida' ? raya(g, pElipse(x, y, r, r, 40).concat([[x + r, y]]), { lw: 13, dash: [r * 0.36, r * 0.42] }) : g.ficha(x, y, r, v)
  // frase a mano con la *clave* sobre el resaltador; '|' corta el renglón. y = centro del primero. clave: segundo en que entra la palabra → caja
  const dice = (g, s, x, y, o = {}) => {
    const R = String(s).split('|').map(r => r.trim().split(/\s+/)), st = { f: 's', w: 700 }, m = (w, z) => mide(w.replace('*', ''), { ...st, s: z }) + (w[0] === '*' ? z * 0.16 : 0), an = (r, z) => r.reduce((a, w) => a + m(w, z), 0) + (r.length - 1) * z * 0.22
    const z = min(o.s || 200, (o.an || 890) / max(...R.map(r => an(r, 100))) * 100), lh = z * 0.98, cada = o.cada || 0.05, w0 = max(...R.map(r => an(r, z))), b = { z, x0: o.a === 'i' ? x : x - w0 / 2, x1: o.a === 'i' ? x + w0 : x + w0 / 2, y0: y - z * 0.45, y1: y + (R.length - 1) * lh + z * 0.45 }; let T = o.t0 ?? 0
    R.forEach((r, j) => { let X = o.a === 'i' ? x : x - an(r, z) / 2; const Y = y + j * lh; for (const w of r) { if (w[0] === '*') { const q = w.slice(1), a = m(w, z), t0 = o.clave ?? T + 0.15, k = cl((paso(g.t, 12) - t0 + 0.09) / 0.25); if (g.t >= t0) { g.con('cartulina', () => g.resalta(X, Y + z * 0.03, a, z * 0.92, k)); g.recorta(c => c.rect(X - z * 0.1, Y - z, (a + z * 0.3) * k, z * 2), () => g.txt(q, X + z * 0.07, Y, { ...st, s: z, a: 'i', c: TINTA })) } T = t0 + 0.3 } else { tizaS(g, w, X, Y, { t0: T, s: z, an: 9999, a: 'i', cada }); T += w.length * cada + 0.04 } X += m(w, z) + z * 0.22 } }); return b }
  // pasada de mano: a la derecha de X queda lo dibujado; a la izquierda, apenas la huella
  const canto = (c, X, der) => { const L = der ? 1400 : -400; c.moveTo(L, -40); for (let i = 0; i <= 16; i++) c.lineTo(X + 70 * ruido(i * 0.7, 3) - (i - 8) * 14, -40 + i * 125); c.lineTo(L, 1960); c.closePath() }
  const manotazo = (g, t0, fn, o = {}) => { const k = (paso(g.t, 24) - t0) / (o.d || 0.28); if (k <= 0) return fn(); const X = mix(-160, 1260, k); if (k < 1) g.recorta(c => canto(c, X, true), fn); if (o.huella) g.recorta(c => canto(c, X, false), () => g.en(12, 3, { o: o.huella }, fn)) }

  // 1 · la tiza repasa los auriculares por afuera y las rayitas laten
  { const R = [[[112, 690], [42, 662]], [[102, 774], [28, 778]], [[114, 858], [44, 894]]], P = [1.2, 1.85, 2.5]
    pieza('x-nota-auriculares', F, { pal: 'noche', sobre: true, deriva: 0, hold: 4.6, que: 'La tiza repasa los auriculares por afuera y de cada lado laten tres rayitas', a: 'escuchá *esto' }, (g, t, p) => manotazo(g, 4.3, () => {
      raya(g, AUR, { t0: 0, d: 1.15, curva: 'trayecto', lw: 18 }); raya(g, AUR.map(([x, y]) => [EJE + (x - EJE) * 1.022, y - 9]).reverse(), { t0: 1.25, d: 0.8, curva: 'trayecto', lw: 9, sem: 4 })
      P.forEach((T, j) => R.forEach((r, i) => { for (const q of [r, espejo(r)]) raya(g, q, { t0: T + abs(i - 1) * 0.04, d: 0.2, tf: j < 2 ? T + 0.3 : undefined, lw: 18, sem: i }) }))
      dice(g, p.a, 540, 1310, { s: 250, t0: 1.3, clave: 2.5 })
    })) }

  // 2 · dos flechas iguales: una toca el micrófono; la otra, a alguien que nadie atiende
  { const A = curva([[150, 1410], [152, 1480], [204, 1540], [306, 1546]], 12), B = curva([[622, 1546], [724, 1540], [776, 1510], [812, 1458]], 12)
    pieza('x-nota-microfono', F, { pal: 'noche', sobre: true, deriva: 0, hold: 5.4, que: 'Una flecha señala su micrófono; otra igual, un lugar donde nadie habla', a: 'acá|hablás vos', b: '¿y *acá?' }, (g, t, p) => manotazo(g, 5.1, () => {
      dice(g, p.a, 62, 1166, { a: 'i', s: 180, an: 490, t0: 0.05, cada: 0.035 }); flecha(g, A, { t0: 0.6, d: 0.4, lw: 19 })
      const e = t > 3.5 && t < 4.1 ? 16 * abs(sin((t - 3.5) / 0.3 * PI)) : 0; g.en(-e * 0.5, e, {}, () => flecha(g, B, { t0: 1.75, d: 0.4, lw: 19 }))
      if (t >= 1.5) lead(g, 848, 1348, 90, vida(t, { llega: 2.1, espera: 1.9, fin: 'pierde' }))
      dice(g, p.b, 812, 1166, { s: 190, an: 400, t0: 2.5, clave: 2.95 })
    })) }

  // 3 · un brazo por golpe de voz, cada uno con su sobre
  { const izq = [[[250, 1262], [130, 1216], [46, 1120], [52, 1020], [116, 960], [106, 900]], [[200, 1290], [70, 1220], [28, 1040], [86, 880], [34, 720], [88, 580], [104, 470]], [[230, 1236], [370, 1176], [480, 1290], [620, 1290], [700, 1410], [850, 1420]]], ORD = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]], T = [0.1, 0.65, 1.15, 1.6, 2, 2.35]
    const tubo = (Q, a, b) => { const l = [], r = [], n = Q.length; for (let i = 0; i < n; i++) { const A = Q[max(0, i - 1)], B = Q[min(n - 1, i + 1)], d = hypot(B[0] - A[0], B[1] - A[1]) || 1, w = mix(a, b, i / (n - 1)), nx = -(B[1] - A[1]) / d * w, ny = (B[0] - A[0]) / d * w; l.push([Q[i][0] + nx, Q[i][1] + ny]); r.push([Q[i][0] - nx, Q[i][1] - ny]) } const [x, y] = Q[0], a0 = Math.atan2(r[0][1] - y, r[0][0] - x); return [...l, ...r.reverse(), ...pElipse(x, y, a, a, 8, a0, a0 - PI)] }
    const BR = ORD.map(([i, d]) => curva(d ? espejo(izq[i]) : izq[i], 9))
    pieza('x-nota-pulpo', F, { pal: 'noche', sobre: true, deriva: 0, hold: 5.2, que: 'De los hombros le salen brazos de tiza, cada uno con un sobre, hasta que se cruzan', a: 'vos, un *martes' }, (g, t, p) => manotazo(g, 4.9, () => {
      const u = paso(t, 8); BR.forEach((B, i) => { const k = va(paso(t, 24), T[i], 0.38, 'out'); if (k <= 0.02) return; const Q = parcial(B, 0, k).map(([x, y], j, A) => { const s = (j / A.length) ** 2 * 13; return [x + s * sin(u * 3.1 + i * 2), y + s * cos(u * 2.6 + i)] }), n = Q.length, [x, y] = Q.at(-1), d = ORD[i][1] ? -1 : 1
        placa(g, tubo(Q, 46, 11), { sem: i, f: 0.75, lw: 11 }); for (let j = 3; j < n - 2; j += 3) { const w = mix(46, 11, j / n), a = punto([Q[j - 1], Q[j + 1]], 0.5)[2] + (d > 0 ? 1 : -1) * PI / 2; g.circ(Q[j][0] + cos(a) * w * 0.44, Q[j][1] + sin(a) * w * 0.44, w * 0.27, null, TIZA, 5) } // ventosas, de un solo lado
        g.objeto('sobre', x, y - 34, { s: 176, r: d * (i > 3 ? 10 : -8) + 4 * sin(u * 3 + i) }) })
      dice(g, p.a, 540, 214, { s: 196, t0: 2.75, clave: 3.35 })
    })) }

  // 4 · un sombrero tras otro: se dibuja, se borra de un manotazo y va el que sigue
  { const X = 540, Y = 322, a = P => P.map(([x, y]) => [X + x, Y + y]), al = (rx, ry, y) => a(pElipse(0, y, rx, ry, 30))
    const S = [ // cada sombrero: formas de atrás para adelante y líneas sueltas
      { f: [a([[-150, 0], [-168, -196], [168, -196], [150, 0]]), al(272, 27, 0)], l: [a([[-154, -52], [154, -52]]), a([[-151, -28], [151, -28]])] },
      { f: [a([[-172, 8], [-150, -128], [150, -128], [172, 8]]), al(150, 24, -128), al(20, 16, -160)], l: [a([[-168, -26], [168, -26]]), ...[-90, -30, 30, 90].map(x => al(9, 9, -74).map(([u, v]) => [u + x, v]))] },
      { f: [a(pSuave([[-140, 6], [-132, -130], [-78, -190], [0, -156], [78, -190], [132, -130], [140, 6]], 6)), a([...pSuave([[-316, -78], [-190, -8], [0, 14], [190, -8], [316, -78]], 8, false), ...pSuave([[316, -78], [214, 40], [0, 52], [-214, 40], [-316, -78]], 8, false)])], l: [a([[-138, -40], [0, -26], [138, -40]])] }], T = [0, 1.3, 2.6]
    pieza('x-nota-sombreros', F, { pal: 'noche', sobre: true, deriva: 0, hold: 5, que: 'Sobre los auriculares se dibuja un sombrero, se borra de un manotazo y va el que sigue', n: ['dueño', 'recepción', '*closer'] }, (g, t, p) => manotazo(g, 4.7, () => p.n.slice(0, 3).forEach((s, i) => { if (t < T[i]) return
      const uno = () => { S[i].f.forEach((P, j) => { const T0 = T[i] + j * 0.14; if (t >= T0 + 0.3) placa(g, P, { lw: 14, f: 0.72, sem: j }); else raya(g, [...P, P[0]], { t0: T0, d: 0.3 }) }); S[i].l.forEach((l, j) => raya(g, l, { t0: T[i] + 0.42 + j * 0.05, d: 0.14, lw: 10 })); dice(g, s, 540, 1300, { s: 270, an: 820, t0: T[i] + 0.2, clave: T[i] + 0.45, cada: 0.035 }) }
      i < 2 ? manotazo(g, T[i] + 1.02, uno, { huella: 0.13 }) : uno() }))) }

  // 5 · vapor por los costados: dos cortos y uno largo
  { const J = [[0.3, 0.22, 250, 0.75], [1, 0.22, 270, 0.8], [2.15, 1.55, 520, 1.25]], CADA = 0.055, N = []; J.forEach(([T, d, D, z], j) => { for (let i = 0; i * CADA < d; i++) N.push([T + i * CADA, D, z, j * 31 + i]) })
    const nube = (r, s) => Array.from({ length: 48 }, (_, i) => { const a = i / 48 * PI * 2, q = r * (0.8 + 0.3 * abs(sin(a * 3 + s))) * (1 + 0.12 * sin(a * 2 + s * 3)); return [cos(a) * q, sin(a) * q] })
    pieza('x-nota-vapor', F, { pal: 'noche', sobre: true, deriva: 0, hold: 4.8, que: 'Le salen dos chorros de vapor de los costados de la cabeza, y después uno largo', a: 'otra vez|“lo *pienso”' }, (g, t, p) => manotazo(g, 4.5, () => {
      for (const d of [1, -1]) for (const [T, D, z, s] of N) { const u = t - T, V = 0.95; if (u < 0 || u > V) continue; const q = D * (1 - exp(-u * 3.4)), x = 172 - q * 0.2 - 150 * (rnd(s, 1) - 0.4) * u, y = 612 - q, r = (20 + 66 * (1 - exp(-u * 3.2))) * z * (0.8 + 0.4 * rnd(s, 2)); g.en(d > 0 ? x : EJE * 2 - x, y, { o: 1 - cl((u - V * 0.55) / (V * 0.45)) }, () => placa(g, nube(r, s + d), { f: 0.4, lw: 9, sem: s })) }
      J.forEach(([T, d]) => { if (t > T - 0.02 && t < T + d + 0.1) for (const r of [[[150, 640], [84, 622]], [[204, 566], [176, 516]]]) for (const q of [r, espejo(r)]) raya(g, q, { lw: 13 }) })
      dice(g, p.a, 540, 1236, { s: 218, t0: 0.55, clave: 2.2 })
    })) }

  // 6 · la telaraña que se teje entre la esquina y él, con un lead adentro
  { const H0 = [1092, 14], A = [[380, -14], [632, 312], [836, 482], [914, 742], [940, 1176], [1096, 1262]], FR = [0.2, 0.35, 0.51, 0.67, 0.83], P = (i, f) => [mix(H0[0], A[i][0], f), mix(H0[1], A[i][1], f)], HI = []
    A.forEach((q, i) => HI.push([[H0, q], 0.1 + i * 0.13, 0.24, 9])); FR.forEach((f, j) => { for (let i = 0; i < A.length - 1; i++) { const a = P(i, f * (1 + 0.06 * (rnd(i, j) - 0.5))), b = P(i + 1, f * (1 + 0.06 * (rnd(i + 1, j) - 0.5))), m = [mix((a[0] + b[0]) / 2, H0[0], 0.14), mix((a[1] + b[1]) / 2, H0[1], 0.14)]; HI.push([curva([a, m, b], 8), 1 + (j * 5 + i) * 0.09, 0.12, 7]) } })
    pieza('x-nota-telarana', F, { pal: 'noche', sobre: true, deriva: 0, hold: 5.2, que: 'Una telaraña se teje desde la esquina hasta su hombro, con un lead atrapado', a: 'ese chat|sigue *abierto' }, (g, t, p) => manotazo(g, 4.9, () => {
      let q = H0; for (const [l, T, d, lw] of HI) { if (t < T) continue; raya(g, l, { t0: T, d, lw, curva: 'lin' }); q = punto(l, cl((t - T) / d)) }
      // cuando se pierde queda un hueco oscuro: si no, los hilos de atrás lo tapan
      const vl = vida(t, { llega: 0.3, espera: 2.8, fin: 'pierde' }); if (vl.e === 'perdida') g.circ(900, 300, 92, OSC); lead(g, 900, 300, 76, vl)
      ;[[[808, 240], [890, 262], [992, 232]], [[828, 372], [912, 342], [984, 362]]].forEach((l, i) => raya(g, curva(l, 8), { t0: 1.7 + i * 0.5, d: 0.2, lw: 7 })) // dos hilos le pasan por delante
      const b = va(paso(t, 12), 3.5, 0.6, 'sua'), X = mix(q[0], 1004, b), Yy = mix(q[1], 980, b); if (b > 0) raya(g, [[1004, 560], [X, Yy]], { lw: 6 })
      const an = floor(t * 12) % 2 && t < 4.1 ? 0.2 : 0; g.en(X, Yy, {}, () => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -0.75 + i * 0.5 + (i % 2 ? an : -an); g.linea([[0, 0], [s * cos(a) * 26, sin(a) * 26 - 7], [s * cos(a) * 42, sin(a) * 42 + 7]], TIZA, 5) } g.circ(0, 0, 17, TIZA, OSC, 4) })
      dice(g, p.a, 540, 1262, { s: 200, an: 840, t0: 0.4, clave: 3.3 })
    })) }

  // 7 · crecida: la marca del lunes, la del jueves y la del domingo
  { const L = [1556, 1388, 1214], T = [0, 1.25, 2.6], FX = [[850, 0], [690, 1], [1002, 1], [612, 2], [770, 2], [926, 2]]
    pieza('x-nota-nivel', F, { pal: 'noche', sobre: true, deriva: 0, hold: 5.2, que: 'La crecida le sube por el cuerpo y deja su marca: cinturón, pecho y hombros', n: ['el lunes', 'el jueves', 'el *domingo'] }, (g, t, p) => manotazo(g, 4.9, () => {
      const Y = L.reduce((a, l, i) => mix(a, l, va(t, T[i], 0.95, 'sua')), 1760), u = paso(t, 10), ola = x => Y + 11 * sin(x / 74 + u * 2.6) + 6 * sin(x / 41 - u * 3.4), O = Array.from({ length: 29 }, (_, i) => [i * 40 - 20, ola(i * 40 - 20)]), agua = [...O, [1120, 1960], [-40, 1960]]
      for (const [x, i] of FX) { const q = pose(t, T[i] + 0.35); if (q) g.ficha(x, ola(x) - 12, 40 * q.s, { r: 0.12 * sin(u * 2 + x) }) }
      g.poli(agua, alfa(g.P.bg, 0.55)); g.recorta(c => { c.moveTo(-40, 1960); O.forEach(q => c.lineTo(q[0], q[1])); c.lineTo(1120, 1960); c.closePath() }, () => { for (let i = 0; i < 34; i++) { const x = rnd(i, 1) * 1000 + 30 * sin(u * 1.4 + i), y = Y + 60 + rnd(i, 2) ** 1.2 * 760; g.trazo(curva([[x, y], [x + 24, y - 9], [x + 52, y], [x + 80, y - 7]], 4), { lw: 6 }) } }); raya(g, O, { lw: 16, sem: 2 })
      raya(g, [[70, 1130], [70, 1900]], { lw: 13 }); for (let i = 0; i < 14; i++) raya(g, [[70, 1150 + i * 55], [106, 1150 + i * 55]], { lw: 9 })
      L.forEach((l, i) => { if (t >= T[i] + 0.75) { raya(g, [[70, l], [i > 1 ? 530 : 440, l]], { t0: T[i] + 0.75, d: 0.22, lw: 20, sem: i }); dice(g, p.n[i] || '', 124, l - 72, { a: 'i', s: i > 1 ? 156 : 136, an: i > 1 ? 440 : 340, t0: T[i] + 0.8, cada: 0.03, clave: T[i] + 1 }) } })
    })) }

  // 8 · el paraguas tiene un agujero y todo cae en el mismo hombro
  { const X = 560, W = 430, Y = 338, AL = 236, tecla = x => Y - AL * sqrt(max(0, 1 - ((x - X) / W) ** 2)), J = [-1, -0.62, -0.2, 0.2, 0.62, 1].map(k => X + k * W), BO = J.slice(1).flatMap((x, i) => pElipse((x + J[i]) / 2, Y, (x - J[i]) / 2, 30, 9, PI, 2 * PI)).reverse(), TE = [...pElipse(X, Y, W, AL, 40, PI, 2 * PI), ...BO], HX = 880, HY = 252, CX = 962, cae = k => [mix(HX, CX, k), mix(HY + 10, 1192, k)], HO = [[-50, -14], [-30, -40], [4, -34], [30, -44], [52, -12], [46, 22], [14, 42], [-18, 34], [-46, 24]], TR = 1.75
    const gota = (g, x, y, l = 50) => g.linea([[x, y - l], [x, y]], TIZA, 9), salpica = (g, x, y, k) => { for (const s of [-1, 1]) g.linea([[x + s * (8 + 14 * k), y - 8 - 12 * k], [x + s * (16 + 24 * k), y - 14 - 16 * k]], TIZA, 7) }
    pieza('x-nota-paraguas', F, { pal: 'noche', sobre: true, deriva: 0, hold: 5.2, que: 'Llueve tiza; el paraguas tiene un agujero y todo le cae en el mismo hombro', a: 'así viene|tu *mes' }, (g, t, p) => manotazo(g, 4.9, () => {
      for (let i = 0; i < 40; i++) { const x = 24 + (i * 0.618 % 1) * 1036, u = (t - 0.5) * 1.7 + rnd(i, 3); if (u < rnd(i, 3)) continue; const den = abs(x - X) < W - 6, piso = den ? tecla(x) - 6 : 1190 + 30 * rnd(i, 4), T = (piso + 60) / 1700, k = u % 1.7 % 1 / T * 0.6; if (k < 1) gota(g, x, mix(-60, piso, k)); else if (k < 1.22) salpica(g, x, piso, (k - 1) / 0.22) }
      if (t < 0.95) { raya(g, TE.slice(0, 41), { t0: 0, d: 0.45, lw: 17 }); raya(g, BO, { t0: 0.4, d: 0.35, lw: 14 }) } else placa(g, TE, { lw: 17, f: 0.7 })
      for (const j of [1, 2, 3, 4]) raya(g, curva([[X, Y - AL], [mix(X, J[j], 0.72), Y - AL * 0.66], [J[j], Y]], 10), { t0: 0.65 + j * 0.06, d: 0.24, lw: 10 }); raya(g, [[X, Y - AL], [X, Y - AL - 44]], { t0: 0.6, d: 0.1 })
      if (t >= TR) { const k = t < TR + 0.13 ? 0.5 : 1, c = g.c; const H = HO.map(([x, y]) => [HX + x * k * 1.15, HY + y * k * 1.15]); c.save(); c.globalCompositeOperation = 'destination-out'; g.poli(H, '#000'); c.restore(); g.trazo([...H, H[0]], { lw: 13 }); placa(g, [H[8], H[0], [H[8][0] - 34, H[8][1] + 46]], { lw: 9, f: 0.9 }) // y el jirón de tela que quedó colgando
        for (let i = 0; i < 60; i++) { const u = t - TR - 0.1 - i * 0.055, dx = (rnd(i, 7) - 0.5) * 44, T = 0.5; if (u < 0) break; if (u < T) { const a = cae((u / T) ** 1.3), b = cae(max(0, (u / T) ** 1.3 - 0.075)); g.linea([[a[0] + dx, a[1]], [b[0] + dx, b[1]]], TIZA, 11) } else if (u < T + 0.12) salpica(g, CX + dx, 1192, (u - T) / 0.12) }
        const m = va(t, TR + 0.6, 2.2, 'out2'); if (m > 0) { g.en(0, 0, { o: 0.45 }, () => g.trazo(curva([[CX - 60, 1220], [CX + 64, 1226], [CX - 50, 1290], [CX + 70, 1310], [CX - 40, 1380], [CX + 60, 1400]], 8), { k: m, lw: 64 })); [[-52, 1400], [-14, 1530], [22, 1440], [56, 1560]].forEach(([x, y], i) => raya(g, curva([[CX + x, 1230], [CX + x - 7, 1330], [CX + x + 5, y]], 8), { t0: TR + 0.9 + i * 0.25, d: 1.7, lw: 13, curva: 'out2', sem: i })) } }
      dice(g, p.a, 450, 1250, { s: 230, an: 760, t0: 2.3, clave: 3.1 })
    })) }

  // 9 · el pecho se llena de tiza y un dedo escribe: lo que se lee es la remera
  { const Z = curva(Array.from({ length: 17 }, (_, i) => [i % 2 ? 950 - 130 * rnd(i, 1) : 120 + 130 * rnd(i, 6), 1150 + i * 23 + (i % 2 ? -14 : 14)]), 6, false), Y = 1322, T0 = 1.45, D = 1.35
    pieza('x-nota-dedo-polvo', F, { pal: 'noche', sobre: true, deriva: 0, hold: 4.8, que: 'El pecho se llena de tiza y un dedo escribe dejando ver la remera', a: 'se nota' }, (g, t, p) => manotazo(g, 4.5, () => {
      const c = g.c; g.trazo(Z, { t0: 0, d: 1.1, curva: 'sua', lw: 92 }); g.trazo(Z.map(([x, y]) => [EJE * 2 + 8 - x, y + 6]), { t0: 0.25, d: 1.1, curva: 'sua', lw: 96, sem: 5 })
      const st = { f: 'h', w: 700, s: g.entra(p.a, 640, 400, { f: 'h', w: 700 }) }, w = mide(p.a, st), k = cl((paso(t, 24) - T0) / D), k2 = va(t, T0 + D + 0.25, 0.35, 'sua'), X0 = 540 - w / 2, x = X0 + w * k, y = Y + 74 * sin(k * 24)
      const SUB = curva([[X0 - 10, 1482], [X0 + w * 0.4, 1470], [X0 + w + 20, 1478]], 10)
      // se saca la tiza y queda un velo oscuro: en el medio del pecho, atrás, no hay remera sino cuello
      for (const [op, col] of [['destination-out', '#000'], ['source-over', 'rgba(14,16,18,.8)']]) { c.save(); c.globalCompositeOperation = op; g.recorta(q => q.rect(0, 1000, x + (k >= 1 ? 80 : 0), 700), () => { for (const [a, b] of op[0] === 'd' ? [[-5, 0], [5, 0], [0, -5], [0, 5]] : [[0, 0]]) g.txt(p.a, X0 + a, Y + b, { ...st, a: 'i', c: col }) }); if (k2 > 0) g.linea(parcial(SUB, 0, k2), col, 26); c.restore() }
      const q = k2 > 0 ? punto(SUB, k2) : [x, y], sale = va(t, T0 + D + 0.75, 0.4, 'in2'), s = 0.72, r = 46 * G, ox = (-440 * cos(r) + 30 * sin(r)) * s, oy = (-440 * sin(r) - 30 * cos(r)) * s, en = 1 - va(t, T0 - 0.35, 0.33, 'borde')
      if (t > T0 - 0.35 && sale < 1) { const m = (en + sale) * 620; for (let i = 0; i < 7; i++) { const v = (t * 1.7 + i / 7) % 1; if (k > 0 && k2 < 1) g.circ(q[0] - 16 + 36 * rnd(i, 2), q[1] + 20 + 150 * v * v, 5 * (1 - v), TIZA) } g.con('cartulina', () => g.objeto('mano', q[0] - ox + m, q[1] - oy + m, { s: 900 * s, r: 46 })) }
    })) }

  // 10 · su contorno se copia a los costados; los dos de más se borran
  pieza('x-nota-clones', F, { pal: 'noche', sobre: true, deriva: 0, hold: 5, que: 'Su contorno se copia a la izquierda y a la derecha; los de los costados se borran primero', a: 'si fueras|*tres' }, (g, t, p) => manotazo(g, 4.7, () => {
    // las copias salen de atrás de él: se recorta su silueta (al revés del cuadro, así queda como agujero)
    g.recorta(c => { c.rect(-10, -10, 1100, 1940); [[-80, 1960], [1160, 1960], ...[...SIL].reverse()].forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0], q[1])); c.closePath() }, () => { for (const [d, T, tf] of [[-1, 1.15, 3.4], [1, 1.5, 3.85]]) for (const e of [1, 2]) if (t >= T) { const k = va(paso(t, 24), T, 0.5, 'viaje'); raya(g, SIL.map(([x, y]) => [x + d * e * 104 * k, y + e * 8 * k]), { lw: e > 1 ? 9 : 14, tf: tf + (2 - e) * 0.15, d: 0.7, sem: e + d }) } })
    raya(g, SIL, { t0: 0, d: 1.1, curva: 'trayecto', lw: 18 })
    dice(g, p.a, 540, 1270, { s: 240, t0: 1.2, clave: 2.1 })
  }))

  // 11 · tres llamadas en su sitio y el lead que las recorre: entra por la oreja, pasa por el micrófono y termina en la mano
  { const T = [0.45, 1.6, 2.8], S = [[126, 838], [470, 1372], [962, 1392]], V = [curva([[-70, 700], [30, 770], S[0]], 12), curva([S[0], [180, 1000], [340, 1066], [520, 1110], [560, 1240], S[1]], 12), curva([S[1], [600, 1210], [790, 1180], [920, 1260], S[2]], 12)]
    const TX = [[62, 1186, 'i', [[120, 916], [104, 1000], [116, 1090]]], [62, 1392, 'i', curva([[196, 1462], [216, 1520], [312, 1536]], 8)], [600, 1566, 'i', [[900, 1490], [930, 1462]]]]
    pieza('x-nota-partes', F, { pal: 'noche', sobre: true, deriva: 0, hold: 5.2, que: 'Tres llamadas numeradas en la oreja, el micrófono y la mano; un lead las recorre', n: ['1 escuchás', '2 contás', '3 *cerrás'] }, (g, t, p) => manotazo(g, 4.9, () => {
      const i = t < T[1] - 0.35 ? 0 : t < T[2] - 0.35 ? 1 : 2, k = va(t, i ? T[i] - 0.35 : 0, i ? 0.6 : 0.5, i ? 'sua' : 'borde'), q = punto(V[i], k)
      TX.forEach(([x, y, a, l], j) => { if (t < T[j]) return; raya(g, l, { t0: T[j] + 0.1, d: 0.18, lw: 13 }); dice(g, p.n[j] || '', x, y, { a, s: 160, an: j ? (j > 1 ? 415 : 330) : 440, t0: T[j] + 0.15, clave: T[j] + 0.35, cada: 0.03 }) })
      V.slice(1).forEach((v, j) => raya(g, v, { t0: T[j + 1] - 0.35, d: 0.6, lw: 9, tf: 4 + j * 0.2, sem: j }))
      g.ficha(q[0], q[1], 48, t > T[2] + 0.6 ? { e: 'atendida' } : {})
    })) }

  // 12 · el cuadro es una ventana: el cartel se da vuelta justo cuando alguien llega
  { const A = [[38, 48], [1042, 48], [1042, 1872], [38, 1872]], B = [[86, 98], [994, 98], [994, 1824], [86, 1824]], cierra = P => [...P, P[0]]
    pieza('x-nota-ventana', F, { pal: 'noche', sobre: true, deriva: 0, hold: 5.6, que: 'Un marco de ventana alrededor del plano y un cartel colgado que se da vuelta cuando llega un lead', n: ['abierto', '*cerrado'] }, (g, t, p) => manotazo(g, 5.3, () => {
      raya(g, cierra(A), { t0: 0, d: 0.75, lw: 15 }); raya(g, cierra(B), { t0: 0.15, d: 0.75, lw: 11 }); A.forEach((a, i) => raya(g, [a, B[i]], { t0: 0.75, d: 0.12, lw: 10 }))
      for (const y of [1476, 1530]) raya(g, [[86, y], [994, y]], { t0: 0.6, d: 0.35, lw: 12, sem: y })
      const v = vida(t, { llega: 3.1, espera: 1.4, fin: 'pierde' }), go = [3.2, 3.45, 3.7].reduce((a, s) => a + (t > s && t < s + 0.14 ? sin((t - s) / 0.14 * PI) : 0), 0)
      if (t > 2.45) { lead(g, mix(1180, 812, va(t, 2.45, 0.6, 'borde')) - go * 34, 1406, 62, v); if (go > 0.3) for (const [a, b] of [[-26, -74], [-60, -40], [-62, 14]]) raya(g, [[742 + a * 0.6, 1396 + b * 0.8], [742 + a * 1.5, 1396 + b * 1.6]], { lw: 11 }) }
      if (t < 0.85) return; const u = t - 0.85, cae = va(t, 0.85, 0.2, 'in2'), gi = cl((paso(t, 24) - 2.1) / 0.42), cv = cos(gi * PI), z = 0.09 * exp(-u * 2) * sin(u * 9) + (t > 2.5 ? 0.08 * exp(-(t - 2.5) * 2.4) * sin((t - 2.5) * 10) : 0)
      g.en(540, 72, { r: z }, () => { g.circ(0, 0, 15, TIZA, OSC, 4); const y = mix(40, 172, cae), w = 270 * max(0.04, abs(cv)); raya(g, [[-w * 0.8, y - 74], [0, 0], [w * 0.8, y - 74]], { lw: 8 }); placa(g, pRect(-w, y - 78, w * 2, 172), { f: 0.86, lw: 14 }); g.en(0, y + 6, { sx: max(0.04, abs(cv)) }, () => dice(g, p.n[cv > 0 ? 0 : 1] || '', 0, 0, { s: 168, an: 480, t0: -9, clave: -9 })) })
    })) }

  // ── Cartulina ── papel cortado con una frase adentro; se mide solo. y = centro
  const cartel = (g, s, x, y, o = {}) => { const tt = { a: 'c', s: o.s || 130, an: o.an || 840, lin: o.lin }, b = g.titular(s, 0, 0, { ...tt, t0: 99, clave: 99 }), lh = b.z * 1.12, w = b.w + b.z * 0.85, h = b.h + b.z * (o.alto ?? 0.62), sube = o.sube || 0
    g.recorte(x, y, { t0: o.t0 ?? 0, tf: o.tf, r: o.r, modo: o.modo }, () => { g.forma(pRect(-w / 2, -h / 2, w, h), o.tono || 'papel', { sem: 3 }); g.titular(s, 0, (lh - b.h) / 2 - sube, { ...tt, t0: (o.t0 ?? 0) + 0.1, clave: o.clave, quieto: o.quieto, c: o.tono === 'tema' ? CREMA : undefined }); if (o.dentro) o.dentro(w, h) }); return V9.caja(x, y, w, h) }
  // dobla un papel por la recta que pasa por `a` con normal `n` (unitaria): devuelve lo que queda y la solapa dada vuelta
  const dobla = (P, a, n) => { const d = q => (q[0] - a[0]) * n[0] + (q[1] - a[1]) * n[1], corta = s => { const o = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = d(p) * s, v = d(q) * s; if (u <= 0) o.push(p); if (u * v < 0) o.push([mix(p[0], q[0], u / (u - v)), mix(p[1], q[1], u / (u - v))]) }); return o }; return [corta(1), corta(-1).map(p => { const k = d(p) * 2; return [p[0] - k * n[0], p[1] - k * n[1]] })] }
  // papel con una esquina levantada: e = [±1, ±1] qué esquina · k = px que se levantó
  const papel = (g, w, h, e, k, tono, fn) => { const P = pRect(-w / 2, -h / 2, w, h); if (k < 4) { g.forma(P, tono); return fn() } const n = [e[0] * 0.78, e[1] * 0.626], c = [e[0] * w / 2 - n[0] * k, e[1] * h / 2 - n[1] * k], [A, S] = dobla(P, c, n); g.forma(A, tono); g.recorta(q => A.forEach((v, i) => q[i ? 'lineTo' : 'moveTo'](v[0], v[1])), fn); if (S.length > 2) g.forma(S, 'segundo', { som: [n[0] * -26, n[1] * -26], den: 0.25 }) }

  // 13 · banderitas de marcar páginas pegadas al borde del cuadro
  { const Y = [232, 1186, 1444], T = [0, 0.75, 1.55], TO = ['claro', 'papel', 'tema']
    pieza('x-nota-banderitas', F, { pal: 'azul', sobre: true, deriva: 0, hold: 4.6, que: 'Tres banderitas de papel pegadas al borde del plano; la de abajo asoma más que las otras', n: ['ojo', 'esto no', 'esto *sí'] }, (g, t, p) => {
      p.n.slice(0, 3).forEach((s, i) => { const u = floor((t - T[i]) * 10 + 1e-6); if (u < 0) return; const o = { s: i > 1 ? 190 : 160, an: 640, lin: 1 }, b = g.titular(s, 0, 0, { ...o, t0: 99, clave: 99 }), h = b.z * 1.55, w = b.w + 190 + (i > 1 ? 30 : 0), vu = t < 4.35 ? 0 : 1, U = floor((t - 2.7) * 10 + 1e-6), q = [w * 0.8, w * 0.35, -26, 0][min(3, u)] + (i < 2 ? (U >= 0 ? (w - 92) * [0.4, 0.8, 1][min(2, U)] : 0) : U >= 0 ? -[40, 130, 104][min(2, U)] : 0) + vu * 1200
        g.con('cartulina', () => g.dib(1080 + q, Y[i], { r: [-2.5, 2, -1.5][i] * G }, () => { g.forma([[180, -h / 2], [180, h / 2], [-w, h / 2], [-w + h * 0.3, 0], [-w, -h / 2]], TO[i], { sem: i }); g._papel = true; g.titular(s, -w + h * 0.3 + 44, 0, { ...o, t0: T[i] + 0.1, clave: 3.05, c: i > 1 ? CREMA : TINTA }); g._papel = false })) })
    }) }

  // 14 · el lápiz subraya de un saque y se queda parado detrás del hombro
  pieza('x-nota-lapiz', F, { pal: 'rojo', sobre: true, deriva: 0, hold: 4.6, que: 'Un lápiz entra acostado, subraya la frase y se queda apoyado detrás de su hombro', a: 'anotá *esto' }, (g, t, p) => {
    const tf = 4.35, L = 760, TR = 1.05, k = va(paso(t, 24), TR, 0.42, 'sua'); const b = cartel(g, p.a, 540, 206, { s: 158, alto: 0.95, sube: 22, lin: 1, tf, clave: 0.5, dentro: (w, h) => { if (k > 0) g.trazo(curva([[-w / 2 + 56, h / 2 - 34], [-w * 0.1, h / 2 - 44], [w / 2 - 50, h / 2 - 36]], 10), { k, lw: 20, pincel: true, c: 'tema', f1: 20 }) } })
    const w0 = b.w / 2 - 54, en = va(paso(t, 24), TR - 0.42, 0.34, 'borde'), sa = va(paso(t, 24), TR + 0.5, 0.34, 'in2'), a = 9 * G, tx = 540 + mix(-w0, w0, k) + (1 - en) * 1100 + sa * 900, ty = b.y1 - 36
    if (en > 0 && sa < 1) g.recorte(tx + cos(a) * L / 2, ty + sin(a) * L / 2, { modo: 'seca' }, () => g.objeto('lapiz', 0, 0, { s: L, r: 9 }))
    const u = floor((t - 2.15) * 10 + 1e-6); if (u >= 0 && t < tf) g.recorta(c => { c.moveTo(-20, -20); c.lineTo(420, -20); SIL.filter(q => q[0] < 306 && q[1] > 1128).reverse().forEach(q => c.lineTo(q[0], q[1] + 12)); c.closePath() }, () => g.con('cartulina', () => g.objeto('lapiz', 88, 1010 + [380, 180, 40, -22, 0][min(4, u)], { s: 700, r: [90, 96, 99, 94, 96][min(4, u)] })))
  })

  // 15 · el papelito se despega; abajo ya estaba el de hoy
  pieza('x-nota-se-despega', F, { pal: 'verde', sobre: true, deriva: 0, hold: 5.6, que: 'Un papelito pegado en la remera se enrula, aguanta de una esquina y cae: abajo hay otro', a: 'contestar|los de *ayer', b: 'y los|de *hoy' }, (g, t, p) => {
    const W = 520, H = 440, X = 540, Y = 1316, u = paso(t, 12), tf = 5.35, k = 45 * va(u, 0.75, 0.3) + 70 * va(u, 1.5, 0.35) + 85 * va(u, 2.2, 0.35), C = 2.65, D = 3.75, cu = max(0, u - C), ca = max(0, t - D), ang = -3 * G + 0.98 * (1 - exp(-cu * 3.4) * cos(cu * 8.5)) * (cu > 0 ? 1 : 0) + ca * 1.6
    const nota = (s, tono, o) => { const b = g.titular(s, 0, 0, { a: 'c', s: 118, an: W - 70, t0: 99, clave: 99 }); g.titular(s, 0, (b.z * 1.12 - b.h) / 2, { a: 'c', s: 118, an: W - 70, ...o }) }
    if (t > C - 0.6) g.recorte(X, Y, { tf, r: 3, modo: 'seca' }, () => papel(g, W, H, [1, 1], 80 * va(u, 4.75, 0.3), 'papel', () => nota(p.b, 0, { quieto: true, clave: 0 })))
    if (ca < 0.9) g.recorte(X - W / 2 + 14, Y - H / 2 + 14 + 2100 * ca * ca, { modo: 'corta' }, () => g.en(0, 0, { r: ang }, () => { g.c.translate(W / 2 - 14, H / 2 - 14); papel(g, W, H, [1, 1], k, 'claro', () => nota(p.a, 0, { t0: 0.1, clave: 0.45 })) }))
  })

  // 16 · un cartón tapa algo; la esquina se levanta sola
  { const FI = [[-258, 128], [-168, 142], [-276, 40]], LE = [[1.1, 0.55, 190], [2.35, 0.95, 300]]
    pieza('x-nota-no-mires', F, { pal: 'rojo', sobre: true, deriva: 0, hold: 5, que: 'Un cartón pegado al borde tapa algo: se le levanta una esquina, asoman unos leads y se vuelve a aplastar', a: 'no mires|*acá' }, (g, t, p) => {
      const W = 720, H = 430, X = 740, Y = 1300, u = paso(t, 12), k = LE.reduce((a, [T, d, m]) => a + m * va(u, T, 0.42, 'sua') * (u < T + 0.42 + d ? 1 : 0), 0), gol = LE.some(([T, d]) => t >= T + 0.42 + d && t < T + 0.54 + d), fin = t > 3.72, tf = 4.75, v = vida(t, { llega: 0.8, espera: 3.4, fin: 'pierde' })
      if (t < tf) { FI.forEach(([x, y], i) => { if (k > 4) g.ficha(X + x, Y + y, 46, v) }); if (fin) g.ficha(X - 250, Y + H / 2 + 34, 50, v) }
      g.recorte(X + (gol ? 5 : 0), Y + (gol ? 7 : 0), { t0: 0, tf, r: -2 }, () => papel(g, W, H, [-1, 1], k, 'tema', () => { const o = { a: 'c', s: 158, an: 600, c: CREMA }, b = g.titular(p.a, 0, 0, { ...o, t0: 99, clave: 99 }); g.titular(p.a, 10, (b.z * 1.12 - b.h) / 2, { ...o, t0: 0.15, clave: 0.6 }) }))
      if (gol) for (const [a, b] of [[-0.9, 0.9], [-1.1, 0.3], [-0.3, 1.1]]) raya(g, [[X - W / 2 + a * 40, Y + H / 2 + b * 40], [X - W / 2 + a * 84, Y + H / 2 + b * 84]], { lw: 13 })
    }) }

  // 17 · lo visten de setter como a un muñeco de papel: cada prenda llega con sus lengüetas y se las doblan
  { const leng = (g, L, t, T) => { if (t < T + 0.42) L.forEach(([x, y, w, h]) => g.forma(pRect(x - w / 2, y - h / 2, w, h), 'papel', { lw: 4 })) }, T = [0.15, 1, 1.75]
    pieza('x-nota-disfraz', F, { pal: 'verde', sobre: true, deriva: 0, hold: 5, que: 'Una corbata, un gafete y una libreta de papel se le ponen encima, torcidos, como a un muñeco', a: 'hoy el setter|soy *yo', g: 'setter' }, (g, t, p) => {
      const tf = 4.75, r = t < 3.5 ? 5 : t < 3.62 ? 12 : 9
      g.recorte(EJE, 1190, { t0: T[0], tf, r }, () => { leng(g, [[-214, -10, 90, 60], [214, -10, 90, 60], [-96, 330, 70, 56], [100, 330, 70, 56]], t, T[0]); g.forma([[-46, 66], [46, 66], [92, 380], [0, 470], [-92, 380]], 'tema', { sem: 1 }); g.recorta(c => { c.moveTo(-46, 66); c.lineTo(46, 66); c.lineTo(92, 380); c.lineTo(0, 470); c.lineTo(-92, 380); c.closePath() }, () => { for (const y of [150, 250, 350]) g.poli([[-120, y + 50], [120, y - 50], [120, y - 16], [-120, y + 84]], g.tono('claro')) }); g.forma([[-66, -26], [66, -26], [42, 74], [-42, 74]], 'tema', { sem: 2 }); for (const s of [-1, 1]) g.forma([[s * 34, 10], [s * 196, -76], [s * 236, 30], [s * 128, 130]], 'papel', { sem: s + 3 }) })
      g.recorte(222, 1424, { t0: T[1], tf, r: -9 + (t < 1.6 ? 5 * sin(paso(t, 8) * 20) : 0) }, () => { leng(g, [[-60, -180, 60, 60], [60, -180, 60, 60]], t, T[1]); g.forma(pRect(-128, -160, 256, 320), 'papel'); g.forma(pRect(-128, -160, 256, 74), 'tema', { sombra: false }); g.forma(pRect(-34, -138, 68, 26), 'papel', { sombra: false }); g.setter(0, -8, 104); g.txt(p.g, 0, 104, { s: g.entra(p.g, 210, 84), f: 'n', w: 800, c: TINTA }) })
      g.recorte(856, 1420, { t0: T[2], tf, r: 11 }, () => { leng(g, [[-150, -60, 60, 70], [150, -60, 60, 70]], t, T[2]); g.objeto('libreta', 0, 0, { s: 250 }) })
      cartel(g, p.a, 540, 196, { s: 112, an: 880, t0: 2.4, tf, clave: 3.05, r: -1.5, lin: 1, alto: 0.55 })
    }) }

  // 18 · uno en cada hombro: los dos tienen un cartel, pero uno no afloja
  { const HO = [104, 952], PI2 = 1204, SUBE = [[[0.15, 1.35], [2.15, 4.3]], [[1.4, 2.1], [4.45, 99]]]
    pieza('x-nota-dos-hombros', F, { pal: 'petroleo', sobre: true, deriva: 0, hold: 6, que: 'Dos figuritas en los hombros se turnan el cartel; la segunda se cansa de esperar y se sienta', n: ['contratá|otro', 'mirá los|*datos'] }, (g, t, p) => {
      if (t >= 5.75) return; [0, 1].forEach(i => { const d = i ? -1 : 1, sen = i && t >= 3.05, u = paso(t, 12), k = SUBE[i].reduce((a, [x, y]) => max(a, va(u, x, 0.25, 'out') * (1 - va(u, y - 0.2, 0.2, 'in2'))), 0), in0 = pose(t, i * 0.15); if (!in0) return
        const f = g.figura(HO[i], PI2 + (sen ? 80 : 0), 320 * in0.s, { rol: 'vos', mira: d, pelo: i ? 'rodete' : 'corto', tonoPelo: i ? 'tema' : 'tinta', ropa: i ? 'papel' : 'tema', pantalon: i ? 'tema' : 'claro', lleva: null, banco: false, hace: [[0, 'parado'], ...(i ? [[1.4, 'saluda', false], [2, 'espera'], [3.05, 'sentado']] : [[0.15, 'saluda', false], [1.2, 'parado'], [2.15, 'saluda', false], [4.2, 'hombros']])], pose: 'parado' })
        const M = f.mano, X = M[0]
        if (k > 0.02) { const L = M[1] - 214, sac = !i && t > 2.5 && t < 3.6 ? 0.018 * (floor(t * 8) % 2 ? 1 : -1) : 0; g.con('cartulina', () => g.dib(X, M[1], { r: -d * 1.5 * (1 - k) + sac }, () => { g.forma(pRect(-9, -L - 60, 18, L + 90), 'segundo'); const w = 480, h = 262; g.dib(d * 208, -L, {}, () => { g.forma(pRect(-w / 2, -h / 2, w, h), i ? 'papel' : 'tema', { sem: i }); g._papel = true; const o = { a: 'c', s: 116, an: w - 60, c: i ? TINTA : CREMA }, b = g.titular(p.n[i] || '', 0, 0, { ...o, t0: 99, clave: 99 }); g.titular(p.n[i] || '', 0, (b.z * 1.12 - b.h) / 2, { ...o, quieto: true }); g._papel = false }) })) } })
    }) }

  // 19 · el plano entero queda enmarcado, con su cartoncito; alguien vino a mirar y espera
  pieza('x-nota-museo', F, { pal: 'bordo', sobre: true, deriva: 0, hold: 6, que: 'Un marco encuadra el plano y en el pecho aparece el cartoncito de la obra', a: 'Dueño|contestando|chats, *2026', b: 'mensajes sobre domingo' }, (g, t, p) => {
    const tf = 5.75, u = floor(t * 10 + 1e-6), q = [[-150, -5], [-40, 3], [0, -1.2], [0, 0]][min(3, u)]; if (t < tf) g.con('cartulina', () => g.dib(540, 960 + q[0], { r: q[1] * G }, () => { g.calada(pRect(-640, -1060, 1280, 2120), [pRect(-474, -894, 948, 1788)], 'tema'); g.calada(pRect(-492, -912, 984, 1824), [pRect(-470, -890, 940, 1780)], 'papel', { sem: 3 }) }))
    g.recorte(636, 1328, { t0: 0.85, tf, modo: 'larga', r: -1 }, () => { g.forma([[-330, 216], [330, 216], [348, 262], [-348, 262]], 'segundo'); g.forma(pRect(-330, -236, 660, 454), 'papel'); g.titular(p.a, -286, -160, { s: 98, an: 590, t0: 1.35, clave: 2.3 }); const z = g.entra(p.b, 580, 64, { f: 'n', w: 600 }); if (t >= 2.95) g.recorta(c => c.rect(-310, 100, 640 * cl((paso(t, 12) - 2.95) / 0.5), 110), () => g.txt(p.b, -286, 156, { s: z, f: 'n', w: 600, a: 'i', c: TINTA })) })
    if (t < tf) g.figura(-190, 1970, 600, { rol: 'lead', ficha: vida(t, { llega: 4.1, espera: 3, fin: 'pierde' }), hace: [[3.2, 'camina', 330, 0.85], [4.1, 'espera']] })
  })

  // 20 · un hilo en el dedo, con moño, para no olvidarse
  { const X = 540, Y = 1470, DE = -58, EN = curva([[640, -330], [380, -150], [140, -196], [DE + 56, -170]], 10), VU = [-172, -128].map(y => curva([[DE + 60, y - 8], [DE + 20, y + 20], [DE - 26, y + 18], [DE - 60, y - 10]], 8)), O = [DE + 4, -142]
    const LA = [[[0, 0], [-60, -84], [-168, -92], [-176, -16], [-84, 14], [0, 0]], [[0, 0], [66, -96], [176, -96], [180, -14], [86, 16], [0, 0]], [[0, 0], [-40, 60], [-108, 92], [-128, 164]], [[0, 0], [44, 64], [96, 84], [126, 158]]].map(P => curva(P.map(([x, y]) => [O[0] + x, O[1] + y]), 9))
    pieza('x-nota-hilo-dedo', F, { pal: 'rojo', sobre: true, deriva: 0, hold: 5, que: 'Una mano recortada levanta el índice y un cordón le da dos vueltas y se ata en un moño', a: 'acordate|de *esto' }, (g, t, p) => {
      const tf = 4.75, me = t > 2.95 && t < 3.5 ? 4 * sin(paso(t, 12) * 22) : 0, h = (P, T, d, o = {}) => { if (t < T) return; const k = va(paso(t, 24), T, d, 'sua'); g.en(6, 9, {}, () => g.trazo(P, { k, lw: 24, c: 'rgba(12,15,13,.4)', ...o })); g.trazo(P, { k, lw: 22, c: 'tema', ...o }) }
      g.recorte(X, Y + [340, 120, 0][min(2, floor(t * 10 + 1e-6))], { tf, r: -2 + me, modo: 'seca' }, () => {
        g.forma(pRect(-122, 260, 250, 420), 'tema'); g.forma(pRect(-136, 236, 278, 62), 'papel'); g.forma(V9.pRedondo(-128, 10, 262, 250, 70), 'segundo'); g.forma(V9.pCapsula([DE, 90], [DE, -330], 60, 48), 'segundo'); g.forma(pElipse(DE, -340, 27, 30, 16), 'papel', { sombra: false })
        for (let i = 0; i < 3; i++) g.forma(V9.pCapsula([26 + i * 48, 34 + i * 9], [22 + i * 46, 122], 31, 28), 'segundo', { sem: i }); g.forma(V9.pCapsula([-112, 170], [40, 150], 40, 32), 'segundo', { sem: 7 })
        h(EN, 0.55, 0.4, { k0: va(paso(t, 24), 1.5, 0.3, 'in2') }); h(VU[0], 0.92, 0.18); h(VU[1], 1.2, 0.18); LA.forEach((P, i) => h(P, 1.6 + i * 0.17, 0.2)); if (t > 2.2) g.forma(pElipse(O[0], O[1], 25, 23, 14), 'oscuro', { sombra: false }) })
      cartel(g, p.a, 540, 200, { s: 116, an: 860, t0: 2.4, tf, clave: 2.95, lin: 1, r: 1.5, alto: 0.5 })
    }) }
}
