// 23 · Capítulos de documental: abrir un bloque del video. El número, el lugar y la hora, o un título que se presenta con un gesto. Duran poco
{ const { pieza, pr, va, mix, cl, rnd, ruido, paso, vida, mide, bez, punto, parcial, largo, TAU, TINTA, CREMA, MAIZ, TIZA, pRect: RE, pRedondo: RR, pElipse: EL, pSuave: SU } = V9, { sin, cos, abs, max, min, floor, exp, sqrt, hypot, sign, PI } = Math, G = PI / 180, F = 'capitulo'
  V9.familia(F, 'Capítulos de documental', 'Abrir un bloque del video con un número, un lugar y una hora, o un título que se presenta con un gesto')

  // ── Ayudas de la familia ──
  // mano con la yema en (x, y). en: otro punto del dibujo para apoyar (la palma, el pulgar). larga: la manga sigue hasta salir del cuadro
  const mano = (g, x, y, s, r, { en = [440, 30], larga, ...o } = {}) => { const e = s / 900, c = cos(r * G), q = sin(r * G), f = o.espejo ? -1 : 1, X = x + (f * en[0] * c - en[1] * q) * e, Y = y + (f * en[0] * q + en[1] * c) * e; if (larga && o.capa !== 'delante') g.dib(X, Y, { s: e, r: r * G }, () => g.forma(RE(f > 0 ? 440 : -2040, -120, 1600, 240), 'tema', { som: [0, -36] })); g.objeto('mano', X, Y, { s, r, ...o }) }
  // titular centrado en alto y en ancho sobre (x, y), tenga los renglones que tenga
  const centro = (g, s, x, y, o = {}) => { const b = g.titular(s, x, 0, { a: 'c', ...o, t0: 99, clave: 99, quieto: false }); return g.titular(s, x, y - b.y, { a: 'c', ...o }) }
  // dibuja con la tinta de otra paleta: en `noche` la mano sigue siendo de papel
  const conTinta = (g, pal, fn) => { const P = g.P; g.P = { ...V9.PAL[pal], mat: 'cartulina' }; try { g.con('cartulina', fn) } finally { g.P = P } }
  const hoja = (g, P, o = {}) => { g.poli(P, '#fbf6e9'); g.forma(P, null, { lw: 5, ...o }) }

  // ── Lámina ──
  // corta un polígono con una recta (punto C, normal n, distancia d). lado 1: lo que queda más allá · -1: lo que ya se levantó
  const corta = (P, C, n, d, lado) => { const o = [], v = P.map(p => ((p[0] - C[0]) * n[0] + (p[1] - C[1]) * n[1] - d) * lado); P.forEach((p, i) => { const j = (i + 1) % P.length, q = P[j]; if (v[i] >= 0) o.push(p); if (v[i] * v[j] < 0) { const k = v[i] / (v[i] - v[j]); o.push([mix(p[0], q[0], k), mix(p[1], q[1], k)]) } }); return o }
  { const SEDA = RE(36, 44, 1008, 1832), C = SEDA[1], N = [-0.56, 0.8285], PILA = [[5, 0], [4, 1], [3, 2], [2, 3]].flatMap(([n, f]) => Array.from({ length: n }, (_, i) => [540 + (i - (n - 1) / 2) * 124, 862 - f * 106]))
    const ARR = Array.from({ length: 15 }, (_, i) => { const x = 1080 * rnd(i, 1), y = 1900 * rnd(i, 2), a = TAU * rnd(i, 3), l = 160 + 320 * rnd(i, 4); return [[x, y], [x + cos(a) * l * 0.5, y + sin(a) * l * 0.5], [x + cos(a + 0.5) * l, y + sin(a + 0.5) * l]] })
    pieza('x-capi-papel-seda', F, { pal: 'azul', hold: 4.4, deriva: 0, que: 'Un papel de seda cubre la lámina; una mano lo levanta desde la esquina y aparece el grabado', tit: 'Lámina 1:|la *bandeja' }, (g, t, p) => {
      const d = 1120 * va(t, 0.75, 2.3, 'sua') + 30 * pr(t, 0.55, 0.25, 'sua')
      g.piso(1136); g.objeto('bandeja', 540, 943, { s: 900, capa: 'atras' }); for (const [x, y] of PILA) g.ficha(x, y, 58); g.objeto('bandeja', 540, 943, { s: 900, capa: 'delante' })
      centro(g, p.tit, 540, 1370, { t0: -1, clave: 2.85, s: 140 })
      const seda = (P, a) => { if (P.length < 3) return; g.poli(P, `rgba(251,248,238,${a})`); g.recorta(c => { P.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath() }, () => ARR.forEach((q, i) => { g.poli(SU(q, 8, false), null, i % 3 ? 'rgba(150,138,104,.24)' : 'rgba(255,255,255,.9)', 3, false) })); g.poli(P, null, 'rgba(110,98,66,.5)', 3) }
      const D = d * 2, queda = corta(SEDA, C, N, D, 1), alza = corta(SEDA, C, N, D, -1).map(q => { const s = (q[0] - C[0]) * N[0] + (q[1] - C[1]) * N[1] - D; return [q[0] - 2 * s * N[0], q[1] - 2 * s * N[1]] })
      seda(queda, 0.8); if (alza.length > 2) { g.poli(alza.map(q => [q[0] + 16, q[1] + 26]), 'rgba(60,48,18,.13)'); seda(alza, 0.9) }
      const e = va(t, 0.12, 0.4, 'borde'), H = [C[0] + 2 * D * N[0], C[1] + 2 * D * N[1]]; if (t > 0.12 && H[1] < 2300) mano(g, H[0] - 26 + 620 * (1 - e), H[1] + 26 - 320 * (1 - e), 620, -30, { en: [345, 0], agarra: true, larga: true })
    }) }

  // la enredadera corre por el margen de la caja: abajo, a la derecha, arriba, y termina sobre la letra
  { const X = 90, Y = 290, L = 640, R = 31, VID = SU([[X + 30, Y + L - 34], [X + 130, Y + L - 66], [X + 260, Y + L - 30], [X + 400, Y + L - 62], [X + 540, Y + L - 36], [X + 602, Y + L - 130], [X + 570, Y + 380], [X + 604, Y + 250], [X + 566, Y + 120], [X + 480, Y + 46], [X + 370, Y + 64], [X + 300, Y + 38]], 12, false), OTRA = SU([[X + 40, Y + L - 90], [X + 66, Y + 430], [X + 34, Y + 300], [X + 68, Y + 170], [X + 44, Y + 60], [X + 130, Y + 40], [X + 190, Y + 60]], 12, false)
    const hojas = (g, V, k, n, sem) => { for (let i = 0; i < n; i++) { const f = (i + 0.6) / n, s = pr(k, f, 0.05, 'out'); if (s <= 0) continue; const q = punto(V, f), l = i % 2 ? 1 : -1; g.dib(q[0], q[1], { r: q[2] + l * 0.95, s: s * (0.85 + 0.3 * rnd(i, sem)) }, () => g.forma(SU([[0, 0], [22, -15], [56, 0], [22, 15]], 5), 'claro', { lw: 4, sem: i })) } }
    pieza('x-capi-inicial', F, { pal: 'verde', hold: 4.8, que: 'Una letra inicial adornada; una ficha minúscula camina por la enredadera y se sienta en la letra', tit: 'Esto empezó|un *lunes' }, (g, t, p) => {
      const s = p.tit.replace(/^[*#]/, ''), i = s.search(/[\s|]/), pal = i < 0 ? s : s.slice(0, i), Z = 640, cx = X + L / 2, cy = Y + L / 2 + 6, alto = cy - Z * 0.355, wi = mide(pal[0], { f: 'k', w: 700, s: Z })
      const k = va(t, 0.15, 2.0, 'trayecto'), salto = cl((t - 2.18) / 0.3), sienta = t > 2.48, fin = [cx - wi * 0.1, alto - R + 3], v = punto(VID, k)
      g.forma(RE(X, Y, L, L), 'tema', { som: [-22, -18] }); g.trazo(OTRA, { c: 'claro', lw: 9 }); hojas(g, OTRA, 2, 9, 2)
      g.trazo(VID, { k: min(1, k + 0.02), c: 'claro', lw: 10 }); hojas(g, VID, k, 17, 5)
      g.txt(pal[0], cx, cy, { f: 'k', w: 700, s: Z, c: TINTA, tr: 15 }); g.txt(pal[0], cx, cy, { f: 'k', w: 700, s: Z, c: CREMA })
      const x = mix(v[0], fin[0], salto), y = mix(v[1] - (salto ? 0 : 5 * abs(sin(paso(t, 12) * 15))), fin[1], salto) - 58 * sin(PI * salto) * (salto < 1 ? 1 : 0)
      if (sienta) for (const l of [-1, 1]) { const a = 0.2 * sin(paso(t, 12) * 5 + l); g.trazo([[x + l * 11, y + R - 7], [x + l * 13 + 6 * a, y + R + 20], [x + l * 13 + 40 * a, y + R + 44]], { lw: 7, fija: true }) }
      g.ficha(x, y, R)
      const u = pr(t, 0.45, 0.35), zr = g.entra(pal.slice(1), 1012 - X - L - 24, 210, { f: 'k', w: 700 }); g.txt(pal.slice(1), X + L + 24, Y + L - zr * 0.36 + (1 - u) * 40, { f: 'k', w: 700, s: zr, a: 'i', o: u, ls: -0.028 })
      if (i > 0) g.titular(s.slice(i + 1), X, Y + L + 165, { s: 206, an: 920, t0: 0.75, paso: 0.16, clave: 2.95 })
    }) }

  // el 2 es una canaleta. Tiempos calculados una vez: baja con su peso y frena en la base
  { const arco = Array.from({ length: 40 }, (_, i) => { const a = (-196 + 232 * i / 39) * G; return [540 + 262 * cos(a), 512 + 262 * sin(a)] }), DOS = [...arco, ...bez(arco[39], [660, 790], [430, 880], [262, 1050], 24).slice(1)], YB = 1050, X0 = 330, RI = [...DOS.slice(0, -5), ...bez(DOS.at(-6), [270, 1040], [270, YB], [X0, YB], 14)], CX = 168, FX = 784, r = 53, PA = 112, CAE = 4
    const A = largo(RI), T = [0]; for (let i = 1; i < RI.length; i++) { const v = sqrt(640 ** 2 + 2 * 1050 * max(0, RI[i][1] - RI[0][1] + 200)); T.push(T[i - 1] + (A[i] - A[i - 1]) / v) }
    const TB = T.at(-1), VB = 1350, en = i => -0.35 + i * 0.36, frena = i => 2 * (FX - i * PA - X0) / VB, golpe = en(CAE) + TB + max(0.02, frena(CAE))
    const lugar = (i, t) => { const u = t - en(i); if (u < 0) return null; if (u < TB) { let j = 1; while (T[j] < u) j++; const k = (u - T[j - 1]) / (T[j] - T[j - 1]); return [mix(RI[j - 1][0], RI[j][0], k), mix(RI[j - 1][1], RI[j][1], k)] } const L = FX - i * PA - X0, q = cl((u - TB) / max(0.02, frena(i))); return [X0 + L * (1 - (1 - q) ** 2) + PA * pr(t, golpe, 0.16, 'out2'), YB] }
    pieza('x-capi-numero-tobogan', F, { pal: 'rojo', hold: 5.2, que: 'Un 2 enorme hace de tobogán: las fichas resbalan, llenan el banco y la última empuja a la primera', tit: 'Donde se|*caen' }, (g, t, p) => {
      // trazo del 2 con el pico de abajo cortado a plomo, como en la letra impresa
      const raya = (f, w, m) => g.recorta(c => c.rect(CX + m, 0, 1200, 1900), c => { c.beginPath(); DOS.forEach((q, i) => i > 1 ? c.lineTo(...q) : i && c.moveTo(...q)); c.lineTo(FX + 78 - m, YB); c.strokeStyle = f; c.lineWidth = w; c.lineJoin = 'miter'; c.miterLimit = 20; c.lineCap = 'butt'; c.stroke() })
      g.piso(1530); raya(TINTA, 206, 0); raya(g.P.ac, 192, 7); raya(g.tono('oscuro'), 126, 30)
      for (let i = CAE; i >= 0; i--) { const q = lugar(i, t); if (!q) continue; const w = t - golpe - 0.1; if (i || w < 0) { g.ficha(q[0], q[1], r); continue } const yp = 1530 - r, tc = sqrt((yp - YB) / 1900), k = min(1, w / tc); g.ficha(q[0] + 62 * k, YB + (yp - YB) * k * k, r, w < tc ? {} : vida(w - tc, { espera: 0.6, fin: 'pierde' })) }
      g.titular(p.tit, 90, 1262, { t0: 2.1, clave: golpe + 0.55, s: 148, an: 780 })
    }) }

  // ── Plano ──
  pieza('x-capi-cuenta-fichas', F, { pal: 'rojo-plano', hold: 4, deriva: 0, que: 'Tres fichas enormes se vacían una detrás de otra; la última queda hueca y la cámara pasa por el aro', cuenta: ['3', '2', '1'] }, (g, t, p) => {
    const D = 0.82, n = p.cuenta.length, i = min(n - 1, floor(t / D)), u = t - i * D, R = 400, hueca = t >= n * D, k = va(t, n * D + 0.22, 0.85, 'in2'), s = exp(k * 1.75)
    if (!hueca) { g.ficha(540, 960, R * (u < 0.09 ? 1.04 : 1), { e: 'espera', k: cl(u / (D - 0.04)) }); return g.txt(p.cuenta[i], 540, 960, { f: 'k', w: 700, s: 520, c: TINTA }) }
    g.cam(540, 960, s, 0, () => { g.circ(540, 960, R - 12, g.P.ac); g.ficha(540, 960, R, { e: 'perdida' }) }); g.ficha(540, 960, mix(46, 96, va(t, n * D + 0.1, 1.2, 'viaje')))
  })

  // ── Expediente ──
  { const H = [[430, 760, -3], [720, 2010, 4], [540, 3290, -1.5]]
    pieza('x-capi-tres-hojas', F, { pal: 'bordo-mesa', hold: 4.6, que: 'Tres hojas en la mesa: la cámara pasa la primera, roza la segunda y se asienta en la tercera, que se da vuelta', a: 'La entrada', b: 'La espera', c: 'La *cuenta' }, (g, t, p) => {
      const cara = (s, o, dib) => () => { hoja(g, RE(-430, -540, 860, 1080)); g.con('lamina', () => { centro(g, s, 0, -330, { s: 160, an: 720, ...o }); dib() }) }, giro = va(t, 2.55, 0.5, 'sua'), cs = cos(PI * giro)
      const pone = ([x, y, r], fn, sx = 1, al = 0) => g.dib(x, y, { r: r * G }, () => { g.en(14 + al * 30, 20 + al * 50, { sx }, () => g.poli(RE(-430, -540, 860, 1080), 'rgba(38,36,24,.24)')); g.en(0, -al * 26, { s: 1 + 0.05 * al, sx }, fn) })
      g.camara([[0, 430, 700, 1.06], [0.45, 690, 1950, 1.06, 1.05, 'mesa'], [1.42, 540, 3240, 1.12, 1.15, 'viaje']], () => {
        pone(H[0], cara(p.a, { quieto: true }, () => { g.objeto('sobre', 0, 120, { s: 520 }); g.ficha(0, 130, 74) }))
        pone(H[1], cara(p.b, { quieto: true }, () => g.ficha(0, 130, 190, { e: 'espera', k: 0.2 + 0.09 * t })))
        pone(H[2], cs > 0 ? () => { hoja(g, RE(-430, -540, 860, 1080)); g.trama(RE(-430, -540, 860, 1080), { den: 0.1, o: 0.35 }) } : cara(p.c, { t0: -1, clave: 3.2 }, () => { for (let i = 0; i < 4; i++) { g.trazo([[-320, 10 + i * 120], [40, 10 + i * 120]], { lw: 12, c: g.P.mu, fija: true }); g.poli(RE(120, -40 + i * 120, 200, 82), null, TINTA, 5) } }), max(0.02, abs(cs)), sin(PI * giro))
      }, { acerca: 0.006 })
    }) }

  // la etiqueta sale de la máquina letra por letra y se mete en la ranura de la solapa
  { const V = [196, 372, 688, 148]
    pieza('x-capi-rotulo-carpeta', F, { pal: 'verde-mesa', hold: 4.8, que: 'Una carpeta sin nombre recibe su etiqueta letra por letra en la solapa, y se abre', tit: 'Semana 1. *Lunes' }, (g, t, p) => {
      const n = p.tit.replace('*', '').length, T1 = 0.35 + n * 0.085, k = floor(cl((t - 0.35) / (T1 - 0.35)) * n + 0.001) / n, ab = va(t, T1 + 0.45, 0.75, 'sua'), cs = cos(PI * ab), [x, y, w, h] = V
      g.camara([[0, 540, 560, 1.22], [T1 + 0.3, 540, 880, 1, 1.0, 'viaje']], () => {
        g.dib(0, 0, {}, c => { c.translate(16, 24); g.poli(RE(90, 540, 900, 960), 'rgba(38,36,24,.28)') })
        g.con('cartulina', () => { g.forma([[130, 330], [950, 330], [990, 560], [990, 1500], [90, 1500], [90, 560]], 'oscuro', { fija: true })
          g.dib(540, 1010, { r: 0.8 * G }, () => { hoja(g, RE(-400, -430, 800, 880)); for (let i = 0; i < 4; i++) g.trazo([[-300, 180 + i * 62], [[260, 120, 300, 40][i], 180 + i * 62]], { lw: 11, c: g.P.mu, fija: true }); if (ab > 0.3) g.setter(0, -130, 330) })
          // la tapa cae hacia abajo, sobre su doblez
          g.en(0, 1500, { sy: abs(cs) < 0.02 ? 0.02 : cs }, () => g.forma([[90, -930], [990, -930], [990, 0], [90, 0]], cs > 0 ? 'tema' : 'claro', { som: [-30, -24], fija: true }))
          g.rect(x - 14, y - 14, w + 28, h + 28, 8, TINTA); g.rect(x, y, w, h, 4, g.tono('oscuro')) })
        g.recorta(c => c.rect(x, y, w, h), () => { const dx = w * (1 - k); if (k <= 0) return; g.rect(x + dx, y + 10, w, h - 20, 0, CREMA); const g0 = g._papel; g._papel = true; g.con('cartulina', () => g.en(dx, 0, {}, () => centro(g, p.tit, x + w / 2, y + h / 2, { s: 104, an: w - 70, lin: 1, quieto: true }))); g._papel = g0 })
        // el cabezal que imprime, pegado al borde de la ranura
        const s = va(t, T1 + 0.08, 0.3, 'in2'); if (s < 1) g.con('cartulina', () => { const gol = t > 0.35 && t < T1 && (t - 0.35) / 0.085 % 1 < 0.5 ? 9 : 0; g.dib(x + w + 62 + 420 * s, y + h / 2, {}, () => { g.forma(RR(-56, -128, 300, 256, 26), 'tinta'); g.forma(RE(-74, -96 + gol, 42, 192 - gol * 2), 'claro', { sombra: false }) }) })
      })
    }) }

  // ── Teatro ──
  pieza('x-capi-acto', F, { pal: 'rojo-teatro', hold: 5, que: 'Con el telón cerrado baja un cartel colgado de dos sogas, se bambolea y sube mientras se abre el telón', tit: 'Acto 2.|El lead *vuelve' }, (g, t, p) => {
    const baja = va(t, 0.1, 0.5, 'out'), sube = va(t, 2.62, 0.55, 'in2') - 0.035 * sin(PI * cl((t - 2.38) / 0.28)), u = t - 0.5, a = u > 0 ? 5.5 * exp(-1.5 * u) * sin(u * 7.2) : 0, y = mix(-560, 760, baja) - 1500 * sube
    g.tablas(1500); if (t > 2.6) g.figura(1290, 1600, 800, { rol: 'lead', mira: -1, hace: [[2.75, 'camina', -720, 1.45], [4.2, 'saluda']] })
    if (t < 2.75) g.rect(0, 0, 1080, 1920, 0, g.tono('oscuro')); g.telon({ k: va(t, 2.7, 1.0, 'paneo') })
    if (y > -700) g.con('cartulina', () => g.en(540, y - 1250, { r: a * G * 0.55 }, () => { for (const x of [-330, 330]) g.linea([[x * 0.93, -400], [x, 1040]], CREMA, 11)
      g.dib(0, 1250, { r: a * G * 0.6 }, () => { g.forma(RE(-430, -235, 860, 470), 'papel', { som: [-22, -18], den: 0.2 }); for (const x of [-330, 330]) g.circ(x, -196, 13, TINTA); const q = g._papel; g._papel = true; centro(g, p.tit, 0, 22, { t0: -1, clave: 1.15, s: 140, an: 760 }); g._papel = q }) }))
  })

  // las piernas caminan y el torso lleva el cartel en alto: dos poses de la misma figura, cortadas a la altura del saco
  pieza('x-capi-cartelera', F, { pal: 'rojo-teatro', hold: 5.4, que: 'Una figura cruza el escenario con el número del acto en alto; detrás, en un banco, alguien ya esperaba', num: '1', tit: 'Primera escena:|nadie *atiende' }, (g, t, p) => {
    const Y = 1590, al = 760, D = 2.7, x0 = 90, dx = 1330 * cl(t / D), corte = Y - 376 * al / 1000, b = floor(t * 8) % 2 ? 6 : 0
    g.tablas(1500); g.figura(716, 1530, 700, { rol: 'lead', mira: -1, hace: [[-9, 'sentado']], lleva: null, pelo: 'rodete' })
    g.ficha(716 - 172, 1530 - 700 * 0.42, 62, vida(t, { llega: 0.2, espera: 3.9, fin: 'pierde' }))
    if (t < D) { const o = { rol: 'setter', ropa: 'papel', pelo: 'gorra', tonoPelo: 'tinta', lleva: null }
      g.recorta(c => c.rect(-400, corte, 2000, 700), () => g.figura(x0, Y, al, { ...o, curva: 'lin', hace: [[0, 'camina', 1330, D]] }))
      let m; g.recorta(c => c.rect(-400, -100, 2000, corte + 100 + 1), () => { m = g.figura(x0 + dx, Y - b, al, { ...o, hace: [[-9, 'saluda', false]] }) })
      const [mx, my] = m.mano, r = 0.035 * sin(paso(t, 8) * 9); g.dib(mx, my, { r }, () => { g.forma(RE(-11, -230, 22, 330), 'claro'); g.forma(RE(-230, -560, 460, 370), 'papel', { som: [-20, -16], den: 0.2 }); g.txt(p.num, 0, -372, { f: 'k', w: 700, s: g.entra(p.num, 380, 340, { f: 'k', w: 700 }), c: TINTA }) }) }
    g.telon({ an: 70 }); g.titular(p.tit, 540, 330, { a: 'c', t0: 2.45, clave: 3.55, s: 124, an: 820 })
  })

  // ── Noche ──
  { const B = 1440, CASAS = [[-40, B], [96, B], [96, B - 210], [216, B - 330], [336, B - 210], [336, B], [410, B], [410, B - 380], [560, B - 540], [710, B - 380], [710, B], [772, B], [772, B - 170], [880, B - 280], [988, B - 170], [988, B], [1120, B]], VX = 560, VY = B - 262, v = 84
    pieza('x-capi-lugar-hora', F, { pal: 'noche', hold: 4.4, que: 'Horizonte, tres techos y una ventana de un solo trazo; la fecha se escribe arriba y la ventana se prende', a: 'martes,', b: '23:10' }, (g, t, p) => {
      g.trazo(CASAS, { t0: -0.2, d: 1.45, lw: 13, curva: 'trayecto' }); g.trazo([[VX - v, VY - v], [VX + v, VY - v], [VX + v, VY + v], [VX - v, VY + v], [VX - v, VY - v]], { t0: 1.2, d: 0.3, lw: 11 })
      g.tiza(p.a, 540, 400, { t0: 1.1, s: 250, cada: 0.05 }); g.tiza(p.b, 540, 670, { t0: 1.6, s: 370, cada: 0.09 })
      // el parpadeo del que todavía está despierto: dos amagues y queda prendida
      const on = [[2.45, 2.55], [2.7, 2.78], [3.0, 99]].some(([a, b]) => t >= a && t < b); if (on) g.ficha(VX, VY, 56)
    }) }

  { const X = 540, Y = 850, R = 420, q = h => (h * 30 - 90) * G
    pieza('x-capi-las-tres', F, { pal: 'noche', hold: 4.8, que: 'Un reloj de tiza completo; la palma borra todo menos el tres, que queda solo en su lugar', tit: 'las tres' }, (g, t, p) => {
      const k = va(t, 1.45, 1.15, 'trayecto'), a0 = 17 * G, a1 = TAU - 17 * G, w = mix(a0, a1, k), num = h => { const T = 0.2 + h * 0.055; if (t > T) g.tiza(String(h), X + 318 * cos(q(h)), Y + 318 * sin(q(h)), { s: 150, seca: true }) }
      const reloj = () => { g.trazo(EL(X, Y, R, R, 70, -PI / 2, PI * 1.5 + 0.02), { t0: -0.25, d: 0.9, lw: 14 }); for (let h = 1; h <= 12; h++) if (h !== 3) num(h); g.trazo([[X, Y + 30], [X, Y - 230]], { t0: 0.95, d: 0.12, lw: 13 }); g.trazo([[X - 30, Y], [X + 170, Y]], { t0: 1.1, d: 0.12, lw: 20 }) }
      if (k <= 0) reloj(); else { g.en(0, 0, { o: 0.09 }, reloj); if (k < 1) g.recorta(c => { c.moveTo(X, Y); c.arc(X, Y, 700, w, a1 + 0.02); c.closePath() }, reloj) }
      num(3)
      const e = va(t, 1.1, 0.36, 'borde'), s = va(t, 2.6, 0.4, 'in2'); if (t > 1.1 && s < 1) { const f = 34 * sin(t * 21) * (k > 0 && k < 1 ? 1 : 0), x = X + 250 * cos(w) + f, y = Y + 250 * sin(w) + f * 0.6; conTinta(g, 'petroleo', () => mano(g, x + 900 * (1 - e) + 900 * s, y + 420 * (1 - e) + 500 * s, 760, 28, { en: [250, 0], larga: true })) }
      g.tiza(p.tit, 540, 1440, { t0: 3.0, s: 300, cada: 0.075 })
    }) }

  // ── Noche sobre la persona ──
  // sombra corta alrededor de la tiza, para que se lea también sobre un plano claro
  const apoyo = (g, fn) => V9.apoyo(g, fn, 18)
  { const UNO = [[84, 566], [178, 420], [178, 1450]], DOS = [SU([[72, 640], [92, 480], [160, 408], [226, 480], [232, 640], [196, 820], [150, 1010]], 12, false), SU([[150, 1010], [104, 1220], [70, 1446]], 10, false), [[70, 1446], [252, 1440]]], TG = [0.6, 1.0, 1.3]
    pieza('x-capi-numeral', F, { pal: 'noche', sobre: true, hold: 4, que: 'Al costado se traza un 2 alto como el cuerpo, un trazo por golpe; quedan los restos del 1 borrado', a: 'parte dos:', b: 'la espera' }, (g, t, p) => {
      const tf = 3.6; apoyo(g, () => {
        if (t < 0.55) g.trazo(UNO, { lw: 30, t0: -1, tf: 0.15, d: 0.7 }); if (t > 0.2 && t < tf) g.en(0, 0, { o: 0.2 }, () => { g.trazo(UNO, { lw: 34, k: va(t, 0.2, 0.35, 'lin') }); g.trazo([[60, 700], [230, 650], [110, 900], [240, 860], [90, 1160], [236, 1100]], { lw: 22, k: va(t, 0.2, 0.35, 'lin') }) })
        DOS.forEach((q, i) => g.trazo(q, { t0: TG[i], d: [0.3, 0.22, 0.16][i], lw: 32, tf, sem: i }))
        g.tiza(p.a, 640, 1240, { f: 'n', s: 116, seca: true, t0: TG[2] + 0.3, tf, an: 690 }); g.tiza(p.b, 640, 1396, { s: 236, t0: TG[2] + 0.55, cada: 0.06, tf, an: 720 })
      }) }) }

  // cada letra se levanta de la raya cuando la ficha termina de pasar
  pieza('x-capi-horizonte', F, { pal: 'noche', sobre: true, hold: 4, que: 'Una raya de tiza cruza el pecho, una ficha rueda por ella y a su paso la palabra se para como un edificio', tit: 'el seguimiento' }, (g, t, p) => {
    const Y = 1436, r = 56, tf = 3.6, fx = x => mix(-90, 944, x), k = va(t, 0.3, 1.5, 'borde'), x = fx(k), f0 = { f: 'n', w: 900 }, st = { ...f0, s: g.entra(p.tit, 794, 240, f0) }, L = [...p.tit], hu = st.s * 0.36, llena = pr(t, 1.85, 0.3)
    apoyo(g, () => { g.trazo([[-20, Y + 6], [300, Y], [760, Y + 5], [1100, Y]], { t0: 0, d: 0.45, lw: 14, tf })
      L.forEach((l, i) => { if (l === ' ') return; const X = 66 + mide(L.slice(0, i).join(''), st), c = X + mide(l, st) / 2; let q = 0; while (q < 1 && fx(va(q, 0, 1, 'borde')) < c + r + 30) q += 0.01; const T = 0.3 + q * 1.5, u = V9.res(t, T, 2.6, 0.42); if (t < T || t >= tf + 0.5) return; g.en(0, Y - 4, { sy: max(0.3, u) }, () => { if (t < tf) g.txt(l, X, -hu, { ...st, a: 'i', c: TIZA, o: 0.5 }); g.tiza(l, X, -hu, { ...st, a: 'i', seca: true, t0: T, tf }) }) }) })
    if (t < tf + 0.12) g.ficha(x, Y - r - 5, r, llena >= 1 ? {} : { e: 'espera', k: 0.62 * (1 - llena), r: (x - fx(1)) / r })
  })

  { const golpes = [0.42, 0.74, 1.02], POLVO = Array.from({ length: 54 }, (_, i) => { const a = TAU * rnd(i, 1), d = sqrt(rnd(i, 2)); return { x: cos(a) * d * 440, y: sin(a) * d * 150, r: 110 + 100 * rnd(i, 3), d: 0.12 * rnd(i, 4), v: 0.75 + 0.7 * rnd(i, 5) } })
    pieza('x-capi-borradores', F, { pal: 'noche', sobre: true, hold: 4.4, que: 'Dos borradores se golpean, la nube de polvo tapa el pecho y cuando baja el título ya estaba escrito', tit: 'lo que nadie|cuenta' }, (g, t, p) => {
      const tf = 4, [a, b = ''] = p.tit.split('|'), TP = golpes[2], u = t - TP, al = golpes.reduce((m, v) => min(m, t < v ? 1 - pr(t, v - 0.13, 0.13, 'in2') : pr(t, v + 0.05, 0.13)), 1), se = va(t, 1.2, 0.35, 'in2'), en = 1 - va(t, 0, 0.25, 'borde')
      if (t > 1.3) apoyo(g, () => { g.tiza(a, 540, 1216, { s: 150, seca: true, tf, an: 900 }); g.tiza(b, 540, 1380, { s: 270, seca: true, tf, an: 900 }) })
      if (se < 1) conTinta(g, 'verde', () => { for (const l of [-1, 1]) g.dib(540 + l * (76 + 150 * al + 700 * (se + en)), 1300, { r: l * 0.1 * al }, () => { g.forma(RR(l > 0 ? 0 : -86, -190, 86, 380, 18), 'tema', { som: [0, -26] }); g.forma(RE(l > 0 ? -70 : 0, -180, 70, 360), 'segundo', {}); for (let y = -120; y < 170; y += 60) g.trazo([[l > 0 ? -66 : 6, y], [l > 0 ? -6 : 66, y]], { lw: 4, c: 'claro', fija: true }) }) })
      const nube = g.sprite('nube', 200, 200, c => { const q = c.createRadialGradient(100, 100, 0, 100, 100, 100); q.addColorStop(0, 'rgba(228,223,211,.4)'); q.addColorStop(0.5, 'rgba(228,223,211,.2)'); q.addColorStop(1, 'rgba(228,223,211,0)'); c.fillStyle = q; c.fillRect(0, 0, 200, 200)
        // polvo de verdad: granitos de tiza, más apretados en el medio
        for (let i = 0; i < 620; i++) { const a = TAU * rnd(i, 21), d = 98 * rnd(i, 22) ** 0.75; c.fillStyle = `rgba(236,231,219,${(0.25 + 0.6 * rnd(i, 23)) * (1 - d / 110)})`; c.beginPath(); c.arc(100 + cos(a) * d, 100 + sin(a) * d, 0.6 + 1.5 * rnd(i, 24) ** 3, 0, TAU); c.fill() } }, 2)
      const puf = (d, w, esc) => { if (w <= 0) return; const e = 1 - (1 - cl(w / 0.4)) ** 3, o = cl(w / 0.05) * (1 - cl((w - 0.45) / (1.0 * d.v)) ** 0.8), r = d.r * esc * (0.4 + 0.6 * e + 0.12 * w); if (o > 0.01) g.c.save(), g.c.globalAlpha *= o, g.c.drawImage(nube, 540 + d.x * e * esc - r, 1300 + d.y * e * esc + 60 * w * w - r, r * 2, r * 2), g.c.restore() }
      POLVO.slice(0, 9).forEach(d => { puf(d, t - golpes[0], 0.38); puf(d, t - golpes[1], 0.5) }); POLVO.forEach(d => puf(d, u - d.d, 1))
    }) }

  // ── Cartulina sobre la persona ──
  // dentro de un recorte: papel cortado a tijera y su titular
  pieza('x-capi-pestana', F, { pal: 'verde', sobre: true, hold: 3.8, que: 'Una tira arriba con tres pestañas atrás; una sube un dedo y se queda sobresaliendo como en un fichero', num: 'capítulo 2', tit: 'la *rotación' }, (g, t, p) => {
    const tf = 3.55, w = 900, sub = 92 * va(paso(t, 12), 1.0, 0.34, 'out')
    g.recorte(540, 276, { t0: 0, tf, modo: 'seca', r: -0.6 }, () => {
      ;[-1, 1, 0].forEach(i => { const y = [0.34, 0.5, 0.66][i + 1]; if (t < y) return; const h = i ? 34 : 34 + sub - 14 * cl(sub / 92); g.forma([[i * 296 - 146, -58 - h], [i * 296 + 146, -58 - h], [i * 296 + 158, 40], [i * 296 - 158, 40]], i ? 'claro' : 'tema', { sem: i + 2 }); if (!i && sub > 40) g.recorta(c => c.rect(-400, -300, 800, 238), () => g.txt(p.num, 0, -58 - h + 52, { f: 'n', w: 700, s: g.entra(p.num, 262, 68, { f: 'n', w: 700 }), c: CREMA })) })
      g.forma(RE(-w / 2, -58, w, 122), 'papel'); centro(g, p.tit, 0, 0, { s: 104, an: w - 90, lin: 1, t0: 0.15, clave: 1.55 }) })
  })

  { const HO = [[0, 1.0, 4], [0.38, 0.95, 11], [0.7, 0.9, 19], [0.98, 0.84, 2], [1.21, 0.78, 13], [1.4, 0.72, 27], [1.56, 0.66, 8], [1.7, 0.6, 16], [1.82, 0.55, 30]]
    pieza('x-capi-meses', F, { pal: 'verde', sobre: true, hold: 4.4, que: 'Hojas de calendario caen por los costados, cada vez más rápido, y la última se posa en el pecho', meses: ['marzo', 'abril', 'mayo'], tit: 'tres meses|*después' }, (g, t, p) => {
      const cara = (w, h, mes) => { g.forma(RE(-w / 2, -h / 2, w, h), 'papel', { fija: true }); g.forma(RE(-w / 2, -h / 2, w, h * 0.27), 'tema', { sombra: false, fija: true }); g.txt(mes, 0, -h * 0.365, { f: 'n', w: 700, s: g.entra(mes, w * 0.8, h * 0.2, { f: 'n', w: 700 }), c: CREMA }) }
      HO.forEach(([t0, d, n], i) => { const k = (t - t0 + 0.12) / d; if (k < 0 || k > 1) return; const l = i % 2 ? 1 : -1; g.con('cartulina', () => g.dib(540 + l * 432 + 8 * sin(k * 7 + i), mix(-140, 2060, k ** 1.25), { r: 0.24 * sin(k * 6 + i * 2) }, () => { cara(196, 236, p.meses[floor(i / 3) % p.meses.length]); g.txt(String(n), 0, 34, { f: 'k', w: 700, s: 124, c: TINTA }) })) })
      // la última entra por la derecha a la altura del pecho, planea y se acuesta: nunca pasa por la cara
      const T = 2.0, k = va(t, T, 0.75, 'out2'), tf = 4.15; if (t > T && t < tf + 0.12) g.con('cartulina', () => { const q = V9.pose(t, 0, 'seca', tf), g0 = g._papel; g._papel = true; g.dib(mix(1500, 540, k), 1300 + 130 * sin(k * PI * 1.5) * (1 - k), { s: mix(0.8, 1, k) * q.s, r: 0.3 * sin(k * 5.2) * (1 - k) - 0.02 * k + q.r }, () => { cara(800, 430, p.meses.at(-1)); if (k >= 1) centro(g, p.tit, 0, 60, { s: 128, an: 680, t0: T + 0.78, clave: T + 1.15 }) }); g._papel = g0 })
    }) }

  pieza('x-capi-telegrama', F, { pal: 'verde', sobre: true, hold: 4.8, que: 'Tiritas con una palabra se pegan de a una en un telegrama, a golpe seco, hasta la noticia', tiras: ['se fue', 'Mati', 'stop', 'otra', '*vez'] }, (g, t, p) => {
    const tf = 4.55, n = p.tiras.length, TT = p.tiras.map((_, i) => 0.4 + i * 0.36 + (i > 2 ? 0.45 : 0)), gol = TT.some(q => t >= q && t < q + 0.09) ? 1 : 0, W = 830
    // se reparten en dos renglones: hasta el «stop» y lo que sigue
    const corte = min(n, 3), filas = [p.tiras.slice(0, corte), p.tiras.slice(corte)].filter(f => f.length), st = (s, z) => s[0] === '*' ? { f: 's', s: z * 1.3 } : { f: 'k', w: 700, s: z }, an = (s, z) => mide(s.replace('*', ''), st(s, z)) + z * 0.62
    g.recorte(540 + gol * 4, 1300 + gol * 6, { t0: 0, tf, r: -1.6 }, () => { g.forma(RE(-460, -205, 920, 410), 'segundo'); g.forma(RE(-460, -205, 920, 34), 'tema', { sombra: false }); g.forma(RE(-460, 171, 920, 34), 'tema', { sombra: false })
      let i = 0; filas.forEach((f, j) => { const tope = j ? 132 : 104, z = min(tope, tope * (W - 18 * (f.length - 1)) / f.reduce((a, s) => a + an(s, tope), 0)), tot = f.reduce((a, s) => a + an(s, z), 0) + 18 * (f.length - 1); let x = -tot / 2; for (const s of f) { const w = an(s, z), k = i++, u = t - TT[k]; if (u >= 0) g.dib(x + w / 2, j ? 78 : -84, { r: (rnd(k, 6) - 0.5) * 0.1, s: u < 0.09 ? 1.13 : 1 }, () => { g.forma(RE(-w / 2, -z * 0.66, w, z * 1.32), s[0] === '*' ? 'maiz' : 'papel', { sem: k }); g.txt(s.replace('*', ''), 0, 0, { ...st(s, z), c: TINTA }) }); x += w + 18 } }) })
  })

  { const X = 540, Y = 1292, AN = 920, AL = 360, HX = 368, HY = 78, HR = 47
    pieza('x-capi-boleto', F, { pal: 'azul', sobre: true, hold: 4.6, que: 'Entra un boleto de tren; el picaboletos hace la muesca justo en el destino y el redondelito cae', a: 'ida: reel', b: 'vuelta: *venta' }, (g, t, p) => {
      const tf = 4.35, TP = 1.62, en = 1 - va(t, 0, 0.5, 'borde'), pic = va(t, 1.0, 0.4, 'borde') * (1 - va(t, 2.05, 0.35, 'in2')), cie = va(t, TP - 0.12, 0.1, 'in2') * (1 - va(t, TP + 0.12, 0.16)), gol = t > TP && t < TP + 0.1 ? 1 : 0, q = V9.pose(t, 0, 'seca', tf); if (!q) return
      const bor = []; for (const l of [1, -1]) { const x = l * AN / 2; bor.push([x, -l * AL / 2], [x, -l * 44], ...EL(x, 0, 40, 40, 9, -l * PI / 2, -l * PI / 2 - PI), [x, l * 44], [x, l * AL / 2]) }
      // la pinza sube desde abajo: un brazo pasa por atrás del boleto y el otro por delante
      const brazo = d => g.dib(X + HX - 8, Y + HY + 236 + (1 - pic) * 760, { r: d * (0.02 + 0.13 * (1 - cie)) }, () => { g.forma([[-44, -282], [44, -282], [50, -150], [d * 4 + 46, 0], [d * 128 + 38, 520], [d * 128 - 38, 520], [d * 4 - 46, 40], [-50, -150]], d < 0 ? 'segundo' : 'claro', {}); g.forma(RR(d * 112 - 46, 200, 92, 360, 40), 'tema', {}); if (d < 0) { g.forma(EL(0, 0, 26, 26, 18), 'tinta', { sombra: false }); g.poli(EL(8, -HY - 158 + HY, 30, 30, 20), null, TINTA, 6) } })
      if (pic > 0.01) g.con('cartulina', () => brazo(1))
      g.con('cartulina', () => g.dib(X - en * 1100, Y + gol * 8, { r: -0.022 - en * 0.08 + gol * 0.012 + q.r, s: q.s }, () => { const hu = EL(HX, HY, HR, HR, 26), g0 = g._papel; g._papel = true
        g.calada(bor, t >= TP ? [hu] : [], 'papel'); g.trazo([[288, -150], [288, 150]], { lw: 6, dash: [16, 18], c: 'tema', fija: true }); g.poli(EL(HX, -HY, HR, HR, 26), null, g.tono('tema'), 6); if (t < TP) g.poli(hu, null, g.tono('tema'), 6)
        const o = { s: 124, an: 668, lin: 1 }; o.s = min(...[p.a, p.b].map(s => g.titular(s, 0, 0, { ...o, t0: 99, clave: 99 }).z)); g.titular(p.a, -408, -HY, { ...o, quieto: true }); g.titular(p.b, -408, HY, { ...o, t0: -1, clave: TP + 0.35 }); g._papel = g0 }))
      const u = t - TP; if (u > 0 && u < 0.9) g.con('cartulina', () => g.dib(X + HX - 40 * u, Y + HY + 30 + 1500 * u * u, { r: u * 5 }, () => g.forma(EL(0, 0, HR - 3, (HR - 3) * (0.35 + 0.65 * abs(cos(u * 9))), 20), 'papel')))
      if (pic > 0.01) g.con('cartulina', () => brazo(-1))
    }) }

  // la tapa se corre a la izquierda mientras el cajoncito sale a la derecha
  pieza('x-capi-fosforos', F, { pal: 'petroleo', sobre: true, hold: 4.2, que: 'Una caja de fósforos: un dedo empuja el cajoncito y el título estaba escrito en el fondo', tit: 'lo que no|se *ve' }, (g, t, p) => {
    const Y = 0, tf = 3.95, k = va(t, 0.85, 0.75, 'trayecto'), S = -438 * k, C = S + 604 * k, e = va(t, 0.45, 0.36, 'borde'), s = va(t, 1.75, 0.35, 'in2')
    g.recorte(540, 1300, { t0: 0, modo: 'seca', tf }, () => {
      g.dib(C, Y, { r: 0 }, () => { g.forma(RE(-316, -158, 632, 316), 'segundo'); g.forma(RE(-290, -132, 580, 264), 'papel', { sombra: false }); g.trama(RE(-290, -132, 580, 18), { den: 0.3 }); if (k > 0) centro(g, p.tit, 14, 6, { s: 116, an: 500, t0: -1, clave: 1.85 }) })
      if (t > 0.45 && s < 1) mano(g, C - 300 - 420 * (1 - e) - 560 * s, Y + 10, 470, -4, { espejo: true, larga: true })
      g.dib(S, Y, {}, () => { g.forma(RE(-336, -178, 672, 356), 'tema', { som: [0, -14] }); g.forma(RE(-336, 112, 672, 44), 'tinta', { sombra: false }); g.forma(RR(-268, -142, 536, 226, 20), 'papel', { sombra: false }); // en la etiqueta, un fósforo recién raspado
        g.dib(20, -29, { r: -0.42 }, () => { g.forma(RE(-190, -13, 250, 26), 'segundo', { sombra: false, linea: true, lw: 5 }); g.forma(EL(72, 0, 38, 28, 20), 'tinta', { sombra: false }) }); for (let i = 0; i < 9; i++) { const a = (-150 + i * 30) * G; g.trazo([[88 + cos(a) * 58, -60 + sin(a) * 50], [88 + cos(a) * (i % 2 ? 112 : 92), -60 + sin(a) * (i % 2 ? 78 : 66)]], { lw: 10, c: 'tema', fija: true }) } })
    })
  })

  pieza('x-capi-cartelito', F, { pal: 'rojo', sobre: true, hold: 4, que: 'Una mano levanta un cartelito con palo, lo sostiene, lo gira para mostrar el otro lado y lo baja', a: 'primero', b: 'quién|*contesta' }, (g, t, p) => {
    const y = 900 * (1 - va(t, 0, 0.42, 'borde')) + 1000 * va(t, 3.6, 0.36, 'in2') - 16 * sin(PI * cl((t - 3.4) / 0.24)), gi = va(t, 1.2, 0.42, 'sua'), cs = cos(PI * gi), r = 0.022 * sin(paso(t, 8) * 3.1) + 0.05 * sin(PI * cl((t - 1.55) / 0.35)), m = { en: [225, 0], agarra: true, larga: true }
    g.con('cartulina', () => g.dib(540, 1640 + y, { r }, () => { const g0 = g._papel; g._papel = true
      mano(g, -6, -30, 560, 40, { ...m, capa: 'atras' }); g.forma(RE(-19, -300, 38, 520), 'claro')
      g.en(0, -352, { sx: abs(cs) < 0.03 ? 0.03 : abs(cs) }, () => { g.forma(RR(-390, -180, 780, 360, 28), cs > 0 ? 'tema' : 'papel', { som: [0, -14], den: 0.2 }); if (cs > 0) g.txt(p.a, 0, 0, { f: 'k', w: 700, s: g.entra(p.a, 660, 170, { f: 'k', w: 700 }), c: CREMA }); else centro(g, p.b, 0, 0, { s: 138, an: 680, t0: -1, clave: 1.95 }) })
      mano(g, -6, -30, 560, 40, { ...m, capa: 'delante' }); g._papel = g0 }))
  })

  pieza('x-capi-estor', F, { pal: 'azul', sobre: true, hold: 3.8, que: 'Una cortina de enrollar baja de un tirón con el título impreso; se suelta y sube sola de un latigazo', tit: 'mientras|*tanto' }, (g, t, p) => {
    const Y = 0, TS = 2.9, tf = 3.58, H = 392, baja = va(t, 0.35, 0.32, 'in2'), tir = 26 * sin(PI * cl((t - TS + 0.3) / 0.36)), sube = va(t, TS, 0.17, 'in2'), h = 26 + (H * (baja + 0.05 * sin(cl((t - 0.67) / 0.3) * PI)) + tir) * (1 - sube), giro = t < TS ? 9 * baja : 9 + 34 * (1 - (1 - cl((t - TS) / 0.55)) ** 2), rx = 28 - 6 * baja * (1 - sube), W = 420, m = { en: [345, 0], agarra: true, larga: true }
    g.recorte(540, 1116, { t0: 0, tf, modo: 'seca' }, () => {
      const pie = Y + h, my = pie + 62 + 700 * (1 - va(t, 0.05, 0.28, 'borde')) + 700 * va(t, TS + 0.02, 0.3, 'in2'), ver = t > 0.05 && t < TS + 0.32
      if (ver) mano(g, 0, my, 520, 64, { ...m, capa: 'atras' }); g.trazo(EL(0, pie + 62, 26, 26, 20).concat([[26, pie + 62]]), { lw: 11, c: 'papel' })
      g.recorta(c => c.rect(-600, Y, 1200, 900), () => g.dib(0, pie, {}, () => { g.forma([[-W, -H - 60], [W, -H - 60], [W, 0], ...Array.from({ length: 7 }, (_, i) => EL(W - 60 - i * 120, 0, 60, 34, 6, 0, PI)).flat(), [-W, 0]], 'papel'); g.forma(RE(-W, -58, W * 2, 26), 'tema', { sombra: false }); g.trama(RE(-W, -h, W * 2, 26), { den: 0.35 }); centro(g, p.tit, 0, -H / 2 - 26, { s: 146, an: 740, t0: -1, clave: 1.1 }) }))
      if (ver) mano(g, 0, my, 520, 64, { ...m, capa: 'delante' })
      g.forma(RR(-W - 22, Y - rx, W * 2 + 44, rx * 2, 14), 'tema'); for (let i = 0; i < 3; i++) { const v = sin(giro + i * TAU / 3), d = cos(giro + i * TAU / 3); if (d > 0) g.trazo([[-W, Y + v * rx * 0.86], [W, Y + v * rx * 0.86]], { lw: 5, c: 'papel', fija: true }) } for (const l of [-1, 1]) g.forma(RE(l * (W + 34) - 20, Y - 42, 40, 84), 'tinta')
    })
  })
}
