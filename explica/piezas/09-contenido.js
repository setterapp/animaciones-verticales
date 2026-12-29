// 09 · Qué contenido vende: unir una venta con el reel que la trajo. Vistas contra charlas, el origen que nadie anotó y lo que conviene repetir
{ const { pieza, familia, nuevo, pr, va, mix, cl, rnd, bez, curva, vida, paso, pRect, pRedondo, pElipse, pSuave, TINTA, CREMA } = V9, { abs, sin, cos, min, max, floor, sqrt, PI, log, exp } = Math, F = 'contenido'
  familia(F, 'Qué contenido vende', 'Unir cada venta con el reel que la trajo.')
  // golpe corto 0 → 1 → 0 · tira de papel que se afina de w0 a w1 siguiendo un camino
  const golpe = (t, t0, d = 0.16) => t > t0 && t < t0 + d ? sin((t - t0) / d * PI) : 0
  const banda = (P, w0, w1 = w0) => { const a = [], b = [], n = P.length; P.forEach((p, i) => { const A = P[max(0, i - 1)], B = P[min(n - 1, i + 1)], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, w = mix(w0, w1, i / (n - 1)) / 2, x = -(B[1] - A[1]) / d * w, y = (B[0] - A[0]) / d * w; a.push([p[0] + x, p[1] + y]); b.push([p[0] - x, p[1] - y]) }); return a.concat(b.reverse()) }
  // reel de papel con su número grande: el mismo reel se reconoce en cualquier lugar. Sin número, el triángulo solo
  nuevo('09-reel', { w: 560, h: 940, p: { pie: [0, 470] }, dib(g, o) { g.forma(pRedondo(-280, -470, 560, 940, 60), o.tono || 'tema', { som: [-30, -22] }); g.forma(pRedondo(-215, -400, 430, 800, 26), 'papel', { lw: 5, sombra: false }); const n = o.tx != null, y = n ? 210 : 0, z = n ? 0.8 : 1.5; g.forma([[-60 * z, y - 90 * z], [90 * z, y], [-60 * z, y + 90 * z]], 'tinta', { lw: 4, sombra: false }); if (n) g.txt(String(o.tx), 0, -130, { s: g.entra(o.tx, 360, 400, { f: 'k', w: 700 }), f: 'k', w: 700, c: TINTA }) } })

  // ── 1 · del fruto a la raíz: la cámara baja por dentro del tronco siguiendo una sola veta
  { const VETA = curva([[640, 560], [636, 470], [560, 520], [486, 700], [470, 1000], [540, 1500], [462, 2050], [500, 2540], [640, 2780], [610, 2990], [540, 3180]], 16), RAICES = [[[420, 2520], [250, 2740], [70, 2820], [-60, 3010]], [[400, 2520], [310, 2800], [180, 3020], [150, 3330]], [[620, 2520], [820, 2690], [960, 2920], [1160, 3000]], [[640, 2520], [900, 2640], [1160, 2690]]].map(p => curva(p, 10))
    const HOJAS = Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, r = 150 + 330 * sqrt((i + 0.5) / 26); return [600 + cos(a) * r * 1.15, 330 + sin(a) * r * 0.62, a, i % 3] }), PIEDRAS = [[120, 2960, 60], [930, 3330, 74], [180, 3560, 88], [980, 3680, 50], [860, 2830, 34], [330, 3180, 30]]
    pieza('x-cont-raiz', F, { pal: 'azul', hold: 6.2, que: 'Un árbol en corte: del fruto se baja por una sola veta hasta el reel que lo alimenta', tit: 'Esta venta|vino de *acá', reel: 'martes' }, (g, t, p) => {
      const k = va(t, 0.75, 3, 'trayecto')
      g.camara([[0, 620, 640, 1.42], [0.85, 540, 3570, 1, 3, 'trayecto']], () => {
        g.forma(pRect(-900, 2600, 2900, 2400), 'tema', { sin: true }); g.trazo([[-900, 2600], [2000, 2600]], { lw: 8 })
        for (const [x, y, r] of PIEDRAS) g.forma(pSuave([[x - r, y], [x - r * 0.4, y - r * 0.7], [x + r * 0.7, y - r * 0.5], [x + r, y + r * 0.3], [x, y + r * 0.6]], 5), 'claro', { lw: 5, som: [-14, -10] })
        for (const R of RAICES) g.forma(banda(R, 90, 8), 'papel', { lw: 6 })
        const raiz = curva([[530, 2500], [640, 2780], [612, 2990], [540, 3190]], 12); g.forma(banda(raiz, 150, 60), 'papel', { lw: 6 })
        g.forma(pRedondo(290, 3150, 500, 740, 60), 'papel', { lw: 7, som: [26, 26], den: 0.2 })
        // tronco en corte: corteza a los costados, madera con su veta en el medio
        const lado = (c, u) => curva([[690 + c * 12, 425 + c * 34], [590 + c * 38, 480 + c * 46], [500 + c * u * 0.8, 640 + c * 24], [484 + c * u * 0.95, 860], [495 + c * u * 1.2, 1300], [500 + c * u * 1.35, 2000], [505 + c * u * 1.8, 2440], [515 + c * u * 2.9, 2606]], 12)
        g.forma([...lado(-1, 126), ...lado(1, 126).reverse()], 'tema', { som: [-30, 0] }); g.forma([...lado(-0.55, 112), ...lado(0.55, 112).reverse()], 'papel', { lw: 5 })
        for (const [d, a, b] of [[-105, 900, 2500], [-62, 1200, 2560], [66, 880, 1420], [88, 1580, 2540], [128, 2020, 2570]]) g.trazo(curva([[486 + d, a], [500 + d * 0.9, mix(a, b, 0.3)], [490 + d * 1.1, mix(a, b, 0.7)], [500 + d * 1.25, b]], 10), { lw: 5, c: g.P.mu, fija: true })
        for (const [x, y, a, m] of HOJAS) if (Math.hypot(x - 640, y - 600) > 165) g.dib(x, y, { r: a + 0.04 * sin(paso(t, 8) * 2 + a) }, () => { g.forma(pSuave([[-105, 0], [-40, -58], [60, -46], [115, 0], [50, 50], [-46, 54]], 5), m ? 'tema' : 'claro', { lw: 5, som: [0, -14] }); g.trazo([[-80, 0], [80, 0]], { lw: 4 }) })
        g.trazo(VETA, { lw: 9, c: g.P.mu, fija: true }); g.trazo(VETA, { k, lw: 27, c: 'tema' })
        g.ficha(640, 640, 92, { e: 'atendida', r: 0.07 * sin(t * 1.7) })
        g.objeto('reel', 540, 3510, { s: 380, tx: p.reel, r: -3 })
      })
      g.con('cartulina', () => g.titular(p.tit, 540, 1400, { a: 'c', s: 128, c: CREMA, t0: 4.05, clave: 4.65 }))
    }) }

  // ── 2 · dos hacen ruido, la callada tiene lo que importa abajo
  nuevo('09-gallina', { w: 1000, h: 690, p: { pico: [-500, -300] }, dib(g, o) { const k = o.k || 0, ab = o.pico || 0; g.dib(0, -172 * k, {}, () => {
    if (k > 0.02) for (const x of [-70, 90]) { g.trazo([[x, 210], [x, 340 + 172 * k]], { lw: 11 }); g.trazo([[x - 50, 340 + 172 * k], [x + 24, 340 + 172 * k]], { lw: 11 }) }
    for (const [x, y, r] of [[-370, -440, 40], [-310, -462, 48], [-250, -430, 40]]) g.forma(pElipse(x, y, r, r, 16), 'oscuro', { lw: 5 })
    g.forma([[-420, -350 - 12 * ab], [-540, -330 - 50 * ab], [-420, -300]], 'papel', { lw: 5 }); g.forma([[-420, -310], [-520, -300 + 40 * ab], [-410, -270 + 14 * ab]], 'papel', { lw: 5 }); g.forma(pElipse(-396, -222, 26, 44, 14), 'oscuro', { lw: 5 })
    g.forma(pSuave([[-420, -400], [-250, -410], [-150, -190], [60, -60], [230, -130], [330, -330], [470, -300], [430, -40], [330, 190], [160, 330], [-90, 345], [-300, 240], [-400, 20], [-440, -230]], 6), 'tema', { som: [-40, -44] })
    if (!g._neg) { g.circ(-330, -330, 26, CREMA, TINTA, 5); g.circ(-338, -330, 11, TINTA) }
    g.forma(pSuave([[-190, 40], [40, -10], [270, 40], [150, 190], [-60, 210]], 6), 'claro', { som: [0, -26] }); for (const x of [-60, 40, 140]) g.trazo([[x, 70], [x + 40, 150]], { lw: 5 }) }) } })
  { const Y = [770, 1080, 1600]
    pieza('x-cont-gallinas', F, { pal: 'azul', hold: 5.4, que: 'Tres gallinas en un estante: dos cacarean, la callada se levanta y abajo hay huevos', tit: 'Una hace ruido.|Otra pone *huevos' }, (g, t, p) => {
      const t8 = paso(t, 8), sube = va(paso(t, 12), 2.5, 0.65, 'sua'), S = 470
      for (const x of [104, 976]) g.forma(pRect(x - 22, 500, 44, 1190), 'segundo', { som: [-14, 0], lw: 5 })
      for (const [i, x, esp] of [[0, 590, false], [1, 470, true]]) { const r = t < 3.15 ? max(0, sin(t8 * (i ? 10.3 : 11.7) + i)) : 0, ab = r > 0.25 ? 1 : 0, s = 305, b = g.objeto('09-gallina', x, Y[i] - 0.345 * s - ab * 10, { s, espejo: esp, pico: ab }), d = esp ? 1 : -1, [px, py] = b.p.pico
        if (ab) for (let j = -2; j <= 2; j++) { const a = j * 0.42, l = 62 + 46 * rnd(floor(t * 8) + j * 5, i + 3), q = 34; g.trazo([[px + d * cos(a) * q, py + sin(a) * q], [px + d * cos(a) * (q + l), py + sin(a) * (q + l)]], { lw: 12, c: 'tema' }) } }
      if (sube > 0.01) for (let j = 0; j < 3; j++) g.ficha(462 + j * 78, Y[2] - 38, 38)
      g.objeto('09-gallina', 540, Y[2] - 0.345 * S, { s: S, k: sube })
      for (const y of Y) g.forma(pRect(70, y, 940, 36), 'papel', { som: [0, -12] })
      g.titular(p.tit, 90, 230, { t0: 1.1, clave: 3.75 })
    }) }

  // ── 3 · la calle pegada al vidrio; en la caja, todos con otro en la mano
  { const PISO = 1540, CALLE = [[40, 590, 'largo'], [170, 640, 'corto'], [300, 575, 'rodete'], [420, 650, 'rulos'], [545, 600, 'corto']], FILA = [[1330, 590, 'rodete'], [1560, 640, 'corto'], [1790, 600, 'largo']], lleva = n => g => g.objeto('09-reel', 40, -60, { s: 270, tx: n, tono: 'claro' })
    pieza('x-cont-vidriera', F, { pal: 'azul', hold: 6, que: 'Un local en corte: afuera miran un reel, adentro cada uno paga con otro en la mano', a: 'Miran uno.', b: 'Compran|por *otro', r1: '1', r2: '4' }, (g, t, p) => {
      g.camara([[0, 540, 960, 1], [1.95, 1720, 960, 1, 1.9, 'viaje']], () => {
        g.piso(PISO, { x0: -300, x1: 2700 })
        g.forma(pRect(1090, 700, 1500, PISO - 700), 'segundo', { lw: 5, som: [0, 50], den: 0.2 })
        g.forma(pRect(690, 620, 1900, 90), 'tema', { som: [0, -20] }); g.forma(pRect(1050, 700, 56, PISO - 700), 'tema', { som: [-14, 0] })
        // vidriera: el toldo, el pedestal y el vidrio
        for (let i = 0; i < 6; i++) g.forma([[690 + i * 70, 700], [760 + i * 70, 700], [760 + i * 70 - 28, 800], ...pElipse(697 + i * 70, 800, 35, 26, 7, 0, PI).map(q => [q[0] , q[1]]), [662 + i * 70, 800]], i % 2 ? 'papel' : 'tema', { lw: 5 })
        g.forma(pRect(735, 1380, 320, PISO - 1380), 'tema', { som: [-24, 0] }); g.objeto('09-reel', 895, 1130, { s: 280, tx: p.r1, r: 1.2 * sin(t * 1.4) }); g.trazo([[712, 828], [712, PISO]], { lw: 8 }); g.trazo([[728, 900], [728, 1060]], { lw: 5 })
        CALLE.forEach(([x, al, pelo], i) => g.figura(x, PISO + 4 + (i % 2) * 22, al, { rol: 'lead', pelo, lleva: null, ropa: ['papel', 'claro', 'segundo'][i % 3], pose: i === 4 ? 'senala' : i % 2 ? 'espera' : 'parado', t: t + i * 0.3 }))
        // adentro: la caja y la fila
        g.figura(2170, PISO, 640, { rol: 'setter', mira: -1, pose: 'ofrece' })
        g.forma(pRect(2040, 1300, 420, PISO - 1300), 'tema', { som: [-30, 0] }); g.forma(pRect(2010, 1262, 480, 44), 'papel')
        // de adelante hacia atrás: así el reel de cada uno queda delante de la espalda que sigue
        FILA.map((f, i) => [...f, i]).reverse().forEach(([x, al, pelo, i]) => g.figura(x - 90, PISO + 4, al, { rol: 'lead', pelo, ropa: i === 1 ? 'claro' : 'papel', lleva: lleva(p.r2), hace: [[0, 'ofrece'], [2.3 + i * 0.12, 'camina', 90, 0.9], [3.3 + i * 0.12, 'ofrece']] }))
      })
      g.titular(p.a, 90, 212, { t0: 0.7, s: 120 }); g.titular(p.b, 90, 346, { t0: 3.35, clave: 4.05, s: 120 })
    }) }

  // ── 4 · se lo da vuelta dos veces y el lugar del remitente está vacío
  { const AN = 820, AL = 1200, CX = 540, CY = 960, B = [-350, -470, 400, 620]
    pieza('x-cont-sin-remitente', F, { pal: 'azul', hold: 5.8, que: 'Un sobre con una venta: se da vuelta dos veces y el remitente es un rectángulo vacío', tit: 'Llegó sin|*remitente', de: 'De:', adentro: 'venta' }, (g, t, p) => {
      const v = va(t, 1, 0.42, 'sua') + va(t, 2, 0.42, 'sua'), c = cos(v * PI), y = mix(-420, CY, va(t, 0, 0.75, 'borde')), bx = CX + B[0] + B[2] / 2, by = CY + B[1] + B[3] / 2
      g.camara([[0, CX, CY, 1], [2.85, bx, by, 2.36, 1.5, 'viaje']], () => g.en(CX, y, { sx: max(0.02, abs(c)), r: mix(-0.16, 0, va(t, 0, 0.8)) + 0.05 * sin(v * PI) }, () => {
        g.forma(pRect(-AN / 2, -AL / 2, AN, AL), c > 0 ? 'papel' : 'segundo', { som: [-26, -26], den: 0.25, lw: 8 })
        if (c > 0) {
          g.trazo([[B[0], B[1]], [B[0] + B[2], B[1]], [B[0] + B[2], B[1] + B[3]], [B[0], B[1] + B[3]], [B[0], B[1]]], { lw: 5 }); g.txt(p.de, B[0] + 26, B[1] + 52, { s: 60, f: 'n', w: 700, a: 'i' })
          const q = []; for (let i = 0; i < 40; i++) { const l = i / 10, j = floor(l), u = (l - j) * 230 - 115, z = 115 + (i % 2 ? 9 : 0); q.push([[u, -z], [z, u], [-u, z], [-z, -u]][j]) } g.dib(235, -400, {}, () => { g.forma(q, 'papel', { lw: 4 }); g.ficha(0, 0, 80, { e: 'atendida' }) })
          g.sello(p.adentro, 20, 370, { s: 230, an: 570, r: -7 })
        } else { g.forma([[-AN / 2, -AL / 2], [AN / 2, -AL / 2], [30, 20], [-30, 20]], 'tema', { som: [0, -30] }); g.trazo([[-AN / 2, AL / 2], [-60, 0]], { lw: 5 }); g.trazo([[AN / 2, AL / 2], [60, 0]], { lw: 5 }) }
      }))
      g.titular(p.tit, 540, 900, { a: 'c', s: 156, t0: 4, clave: 4.45 })
    }) }

  // ── 5 · se riegan todas; la que crece es la que perdió el nombre
  { const X = i => 128 + 206 * i, SUELO = 1560, AL = [150, 190, 130, 210, 165], K = 3, pas = i => 0.2 + i * 0.3
    nuevo('09-regadera', { w: 900, h: 560, p: { pico: [430, 20] }, dib(g) { g.trazo(curva([[-300, -170], [-440, -60], [-420, 130], [-280, 190]], 10), { lw: 30, c: 'tinta' }); g.forma([[40, 130], [360, -40], [400, 10], [50, 230]], 'tema', { som: [0, -14] }); g.forma([[330, -100], [450, 60], [420, 90], [300, -70]], 'oscuro', { lw: 5 }); g.forma([[-290, -150], [70, -150], [110, 260], [-330, 260]], 'tema', { som: [-34, -26] }); g.trazo(curva([[-240, -150], [-200, -280], [-20, -280], [20, -150]], 10), { lw: 24, c: 'tinta' }) } })
    const hoja = (g, x, y, s, r) => g.dib(x, y, { s, r }, () => { g.forma(pSuave([[0, 0], [60, -62], [170, -58], [250, 0], [160, 48], [60, 46]], 5), 'claro', { lw: 5, som: [0, -16] }); g.trazo([[10, 0], [200, -4]], { lw: 4 }) })
    pieza('x-cont-macetas', F, { pal: 'azul', hold: 5.8, que: 'Cinco macetas con nombre: la que crece hasta salirse es la que perdió el cartel', tit: 'Creció una.|¿Cuál *era?', n: ['rutina', 'viaje', 'error', 'receta', 'enojo'] }, (g, t, p) => {
      g.piso(SUELO)
      const crece = va(t, 2.35, 1.5, 'trayecto'), cae = min(1, max(0, (t - 2.5) / 0.42)), rx = mix(-520, 1500, cl((t + 0.42) / 2.9))
      for (let i = 0; i < 5; i++) { const x = X(i), u = va(paso(t, 12), pas(i) + 0.25, 0.8, 'out'), h = AL[i] * u + (i === K ? 1500 * crece : 0), y0 = SUELO - 176, P = curva([[x, y0 + 10], [x + 10, y0 - h * 0.35], [x - 12, y0 - h * 0.7], [x + 4, y0 - h]], 12)
        if (h > 6) { g.trazo(P, { lw: 14 + (i === K ? 16 * crece : 0), c: 'tema' }); const n = i === K ? 9 : 1; for (let j = 0; j < n; j++) { const hy = AL[i] * (j ? 1 : 0.55) + (j ? (j - 0.4) * 172 : 0), v = cl((h - hy) / 170); if (v > 0) hoja(g, x + (j % 2 ? 4 : -4), y0 - hy, (i === K ? mix(0.5, 0.92, crece) : 0.42) * v, j % 2 ? -0.35 : PI + 0.35) } hoja(g, x + 4, y0 - h + 6, 0.36 * u, -0.75); hoja(g, x + 4, y0 - h + 6, 0.36 * u, PI + 0.75) }
        g.forma([[x - 84, SUELO - 170], [x + 84, SUELO - 170], [x + 62, SUELO], [x - 62, SUELO]], 'tema', { som: [-18, 0], sem: i }); g.forma(pRect(x - 94, SUELO - 196, 188, 44), 'tema', { lw: 5, sem: i })
        const car = () => { g.forma(pRect(-74, -38, 148, 76), 'papel', { lw: 5 }); if (i !== K || cae < 0.45) g.txt(p.n[i], 0, 0, { s: g.entra(p.n[i], 126, 56), f: 'n', w: 800 }) }
        if (i !== K || !cae) g.dib(x, SUELO - 84, {}, car); else { g.trazo([[x - 66, SUELO - 116], [x + 66, SUELO - 116], [x + 62, SUELO - 52], [x - 62, SUELO - 52], [x - 66, SUELO - 116]], { lw: 4, c: CREMA, dash: [12, 14] }); g.dib(x + 34 * cae, SUELO - 84 + 150 * cae * cae, { r: 0.16 + 0.42 * (1 - (1 - cae) ** 2) }, car) } }
      const r = g.objeto('09-regadera', rx, 960, { s: 480, r: 14 }); if (rx < 1300) for (let j = 0; j < 4; j++) { const [a, b] = r.p.pico; g.trazo([[a - 26 + j * 16, b + 14 + j * 10], [a - 50 + j * 16, SUELO - 240 - rnd(floor(t * 12) + j, 2) * 40]], { lw: 7, dash: [46, 26], corre: -t * 1300, c: 'tema', fija: true }) }
      g.titular(p.tit, 90, 270, { t0: 3.5, clave: 4.2, s: 96, an: 510 })
    }) }

  // ── 6 · los mismos cinco, ordenados de dos maneras: se cruzan todos
  { const A = [3, 1, 5, 2, 4], y = i => 640 + i * 212, XI = 176, XD = 904, L = A.map((_, i) => bez([XI + 78, y(i)], [XI + 260, y(i)], [XD - 260, y(4 - i)], [XD - 78, y(4 - i)], 30))
    pieza('x-cont-cruzadas', F, { pal: 'azul-plano', hold: 6.2, que: 'Los mismos cinco reels ordenados por vistas y por ventas: las líneas se cruzan y por la del último suben los leads', a: 'Por|vistas', b: 'Por|*ventas' }, (g, t, p) => {
      const T = i => 0.75 + i * 0.5, S = 108, foco = 4, una = i => { const kk = va(t, T(i), 0.75, 'sua'); g.trazo(L[i], { k: kk, lw: i === foco && t > 3.8 ? 20 : 10, c: i === foco && t > 3.8 ? 'tema' : 'tinta', sem: i }); const v = i * 0.07; if (t >= v) g.objeto('09-reel', XI, y(i), { s: S, tx: A[i], t0: v - 0.12 }); g.objeto('09-reel', XD, y(4 - i), { s: S, tx: A[i], t0: T(i) + 0.62 }) }
      g.apaga({ t0: 3.8 }, () => [0, 1, 2, 3].forEach(una)); una(foco)
      // por la línea del que quedó último en vistas suben los leads que trajo; los demás reels ya no se miran
      for (let i = 0; i < 4; i++) { const k = va(t, 4 + i * 0.2, 0.85, 'sua'); if (k <= 0) continue; const [x, yy] = V9.punto(L[foco], k * (0.94 - i * 0.2)); g.ficha(x, yy, 40, { e: k >= 1 ? 'atendida' : 'llena' }) }
      g.titular(p.a, 100, 300, { t0: -0.2, s: 118, an: 440 }); g.titular(p.b, 980, 300, { a: 'd', t0: 0.9, clave: 1.25, s: 118, an: 440 })
    }) }

  // ── 7 · todos caen del lado de las vistas; uno cae del otro
  { const X = 140, Y = 1500, AN = 800, AL = 880, P = [[0.62, 0.12], [0.9, 0.2], [0.75, 0.28], [0.16, 0.8], [0.5, 0.2], [0.95, 0.08], [0.84, 0.36], [0.68, 0.42], [0.55, 0.33]].map(([a, b]) => [X + a * AN, Y - 30 - b * AL]), UNO = 3, CH = [[96, -44], [170, -44], [244, -44], [96, 34], [170, 34], [244, 34]]
    pieza('x-cont-cuadrante', F, { pal: 'azul-plano', hold: 5.6, que: 'Reels entre dos ejes: casi todos caen del lado de las vistas, uno solo del lado de las charlas', tit: 'Pocas vistas,|muchas *charlas', ejes: ['charlas', 'vistas'] }, (g, t, p) => {
      const uno = i => { const [x, y] = P[i], a = i * 0.24 - 0.35, d = sqrt((y + 160) / 2300), u = t - a, k = cl(u / d); if (u < 0) return; g.objeto('09-reel', mix(540, x, k), mix(-160, y, k * k) - 26 * golpe(t, a + d, 0.2), { s: 104, r: mix(rnd(i, 4) * 60 - 30, 0, k) }) }, [x, y] = P[UNO]
      g.apaga({ t0: 2.75 }, () => P.forEach((_, i) => i !== UNO && uno(i)))
      g.ejes(X, Y, AN, AL, { t0: -0.25, ey: ['', ''], ex: ['', ''] }); g.txt(p.ejes[0], X, Y - AL - 54, { s: 66, f: 'n', w: 700, a: 'i' }); g.txt(p.ejes[1], X + AN, Y + 60, { s: 66, f: 'n', w: 700, a: 'd' })
      if (t > 2.75) { g.trazo([[x, y + 84], [x, Y]], { t0: 3, d: 0.45, lw: 6, dash: [20, 18] }); g.trazo([[x - 54, y], [X, y]], { t0: 3, d: 0.25, lw: 6, dash: [20, 18] }) }
      uno(UNO); CH.forEach(([dx, dy], i) => { const k = va(t, 3.35 + i * 0.09, 0.3); if (k > 0) g.ficha(x + dx * k, y + dy * k, 34) }); if (t > 3.3) uno(UNO)
      g.titular(p.tit, 90, 250, { t0: 3.6, clave: 4.25, s: 122 })
    }) }

  // ── 8 · cada ficha busca su reel; la columna de «no sé» se va del cuadro
  { const XC = [212, 500, 836], ORD = [2, 0, 2, 1, 2, 2, 0, 2, 2, 1, 2, 2, 0, 2, 2, 2, 2, 2], n = [0, 0, 0], F8 = ORD.map((c, i) => { const y = 760 + n[c]++ * 98, otro = XC[i % 2]; return { c, y, P: bez([mix(200, 880, rnd(i, 3)), 2010], [otro, 1500], c === 2 ? [otro, y + 60] : [XC[c], y + 500], [XC[c], y], 26) } })
    pieza('x-cont-nose', F, { pal: 'azul-plano', hold: 5.4, que: 'Las fichas forman columna debajo del reel que las trajo; la de «no sé» se sale del cuadro', a: 'reel 1', b: 'reel 2', c: 'no *sé' }, (g, t, p) => {
      XC.forEach((x, i) => { if (i < 2) { g.objeto('09-reel', x, 540, { s: 170, tx: i + 1 }); g.txt(i ? p.b : p.a, x, 344, { s: 72, f: 'n', w: 700 }) } else { const q = pRedondo(x - 85, 540 - 143, 170, 286, 18); g.trazo([...q, q[0]], { lw: 7, dash: [24, 20], fija: true }) } })
      g.titular(p.c, XC[2] + 10, 330, { a: 'c', s: 108, t0: 2.3, clave: 2.5 })
      F8.forEach((f, i) => { const k = va(t, i * 0.19 - 0.35, 0.95, 'trayecto'); if (k <= 0) return; const q = V9.punto(f.P, k); g.ficha(q[0], q[1], 45) })
    }) }

  // ── 9 · una explota y se apaga; la otra apenas se levanta y no para
  { const Y = 1420, X0 = 120, LARGO = 3600, DIA = 82, pico = x => 960 * exp(-(((x - 470) / (x < 470 ? 105 : 150)) ** 2)), fina = x => 250 * va(x, 180, 520, 'sua') + 16 * sin(x / 170) + 10 * sin(x / 71), P = f => Array.from({ length: 240 }, (_, i) => { const x = X0 + LARGO * i / 239; return [x, Y - f(x)] }), A = P(pico), B = P(fina)
    const hasta = (g, Q, x, o) => { const q = Q.filter(v => v[0] < x), i = q.length; if (!i) return; if (i < Q.length) { const a = Q[i - 1], b = Q[i], u = (x - a[0]) / (b[0] - a[0]); q.push([x, mix(a[1], b[1], u)]) } g.trazo(q, o) }
    pieza('x-cont-larga', F, { pal: 'azul-plano', hold: 6.2, que: 'Dos líneas del mismo día: una sube en pico y cae, la otra sigue y la cámara la acompaña', a: 'Explota', b: 'Sigue|*trayendo', dias: ['día 1', 'día 30'] }, (g, t, p) => {
      const u = max(0, t - 0.1), x = X0 + 620 * (u - 0.35 * (1 - exp(-u / 0.35))), tope = 2380 - 130 * log(1 + exp((2380 - x) / 130)), cx = 540 + 90 * log(1 + exp((tope - 760) / 90))
      g.camara([[0, cx, 960, 1]], () => {
        g.trazo([[X0, Y], [min(LARGO, x + 1400), Y]], { lw: 6, c: g.P.mu }); for (let i = 0; i < 36; i++) g.trazo([[X0 + i * DIA, Y], [X0 + i * DIA, Y + (i % 7 ? 22 : 40)]], { lw: 5, c: g.P.mu, fija: true })
        g.txt(p.dias[0], X0, Y + 84, { s: 62, f: 'n', w: 700, a: 'i' }); g.txt(p.dias[1], X0 + 29 * DIA, Y + 84, { s: 62, f: 'n', w: 700 })
        hasta(g, A, x, { lw: 13, c: 'tinta' }); hasta(g, B, x, { lw: 20, c: 'tema' })
        for (let i = 0; i < 12; i++) { const fx = 440 + i * 200, k = va(t, 0, 1, () => cl((x - fx) / 130)); if (k > 0) g.ficha(fx, Y - fina(fx) - 56, 42, { s: min(1, 0.4 + k) }) }
        g.titular(p.a, 90, 330, { t0: 0.95, s: 140 })
      })
      g.titular(p.b, 90, 640, { t0: 3.7, clave: 4.3, s: 168 })
    }) }

  // ── 10 · una ficha de venta con todo menos el origen; de lejos, todas iguales
  { const AN = 800, AL = 1090, dx = 848, dy = 1140, S = 112, M = []; for (let j = -2; j <= 2; j++) for (let i = -1; i <= 1; i++) if (i || j) M.push([i, j])
    pieza('x-cont-casilla-origen', F, { pal: 'azul-mesa', hold: 5.6, que: 'La ficha de una venta sin origen; la cámara se aleja y a todas les falta el mismo renglón', tit: 'Venta', R: ['Nombre: Caro', 'Contestó: Leo', 'Día: jueves', 'Vino de: _'], otros: ['Nati', 'Fede', 'Juli', 'Mora', 'Teo', 'Lara', 'Santi', 'Vero', 'Pato', 'Euge', 'Gabi', 'Lucho', 'Dani', 'Romi'] }, (g, t, p) => {
      // el renglón vacío engorda mientras la cámara se aleja: de lejos es lo único que se lee en todas
      const gordo = d => { const v = d.v.at(-1), y = v.y + 0.42 * S; g.trazo([[v.x0, y], [v.x1, y]], { lw: mix(7, 22, va(t, 1.2, 2, 'sua')), c: 'tema' }) }
      const e = va(t, 2.1, 1.2, 'sua')
      g.camara([[0, 540, 970, 1.19], [2.1, 540, 960, 0.405, 1.9, 'abre']], () => {
        // de cerca las vecinas están un poco más lejos: así no asoman antes de tiempo
        if (t > 1.9) M.forEach(([i, j], n) => gordo(g.documento(540 + i * mix(890, dx, e), 960 + j * mix(1390, dy, e), AN, AL, { tit: p.tit, R: [p.R[0].split(':')[0] + ': ' + p.otros[n % p.otros.length], ...p.R.slice(1)], vivo: 3, s: S, sem: n })))
        gordo(g.documento(540, 960, AN, AL, { tit: p.tit, R: p.R, vivo: 3, tv: 1.15, s: S }))
      }, { acerca: 0.002 })
    }) }

  // ── 11 · los mensajes se acuestan al lado del renglón que los provocó: casi todos en el mismo
  { const Y = i => 745 + i * 186, V = 2, VA = [2, 2, 4, 2, 2, 2, 2], cta = {}, N = VA.map((l, i) => { const n = cta[l] = (cta[l] || 0) + 1; return { l, t0: 0.55 + i * 0.44, x: 824 + (n % 2 ? 0 : 14), y: Y(l) + (l === V ? 62 - n * 27 : 0), r: (rnd(i, 6) - 0.5) * 9 } })
    pieza('x-cont-guion-citado', F, { pal: 'azul-mesa', hold: 6, que: 'Tu guion en la mesa: los mensajes de los leads se apilan al lado del mismo renglón', tit: 'Por esta línea|te *escriben', hoja: 'Reel del martes', guion: ['Comés bien y no bajás', 'No es la dieta', 'Se te va el finde', 'Mirá cómo lo ordeno', 'Escribime y lo vemos'], notas: ['el finde soy yo', 'literal los sábados', 'me interesa', 'cómo hago el finde', 'me pasa siempre', 'lo del finde es real', 'y si salgo a comer?'] }, (g, t, p) => {
      g.camara([[0, 540, 960, 1]], () => {
        g.pliego(372, 1070, 650, 1080, { r: -1 }, () => { g.txt(p.hoja, 56, 92, { s: g.entra(p.hoja, 500, 74, { f: 'k', w: 700 }), f: 'k', w: 700, a: 'i', c: g.P.ac }); g.trazo([[56, 146], [594, 146]], { lw: 5 }) })
        p.guion.slice(0, 5).forEach((s, i) => { const z = g.entra(s, 500, 66, { f: 'n', w: 700 }), y = Y(i) + 4, w = V9.mide(s, { f: 'n', w: 700, s: z }), viva = i === V; g.txt(s, 104, y, { s: z, f: 'n', w: 700, a: 'i', c: TINTA, o: viva ? 1 : 1 - 0.68 * va(t, 3.7, 0.5, 'sua') }); if (viva) g.resalta(92, y + 6, w + 24, z * 1.1, V9.paso(cl((t - 3.7) / 0.35), 8)) })
        N.forEach((n, i) => { const k = va(t, n.t0, 0.5, 'borde'); if (k <= 0 || !p.notas[i]) return; g.dib(mix(1420, n.x, k), n.y + (1 - k) * 150, { r: (n.r + (1 - k) * 24) * PI / 180, o: n.l === V ? 1 : 1 - 0.55 * va(t, 3.7, 0.5, 'sua') }, () => g.con('cartulina', () => { g.forma(pRect(-196, -56, 392, 112), i % 2 ? 'papel' : '#fffaf0', { sem: i }); g.txt(p.notas[i], 0, 0, { s: g.entra(p.notas[i], 344, 62, { f: 'n', w: 600 }), f: 'n', w: 600, c: TINTA }) })) })
      }, { acerca: 0.003 })
      g.titular(p.tit, 90, 240, { t0: 3.95, clave: 4.5, s: 122 })
    }) }

  // ── 12 · él levanta los hombros; atrás bajan cinco telones y ninguno se queda
  { const T = i => 1.75 + i * 0.52, AN = 640, AL = 900, Y0 = 560
    pieza('x-cont-de-cual-vino', F, { pal: 'azul-teatro', hold: 5.8, que: 'Le preguntás al setter de qué reel vino: hombros arriba, y cinco telones que bajan y se van', tit: '¿De qué reel *vino?' }, (g, t, p) => {
      g.tablas(1510)
      g.recorta(c => c.rect(0, Y0, 1080, 960), () => { for (let i = 0; i < 5; i++) { const b = va(t, T(i), 0.3, 'out2'), s = va(t, T(i) + 0.42, 0.24, 'in2'), k = b - s; if (k <= 0) continue; const y = Y0 + AL * k; g.forma(pRect(540 - AN / 2, y - AL - 20, AN, AL), ['papel', 'claro', 'segundo'][i % 3], { sem: i, sombra: false }); g.objeto('09-reel', 540, y - AL * 0.5, { s: 330, tx: i + 1, tono: i % 3 === 1 ? 'oscuro' : g.P.bg }); g.forma(pRect(540 - AN / 2 - 16, y - 34, AN + 32, 34), 'tinta', { lw: 5 }) } })
      g.forma(pRect(170, Y0 - 34, 740, 62), 'segundo', { lw: 5 }); for (const x of [150, 890]) g.forma(pRect(x, Y0 - 50, 40, 94), 'tinta', { lw: 5 })
      g.figura(268, 1590, 680, { rol: 'vos', hace: [[0, 'habla'], [1.35, 'espera']] }); g.figura(818, 1590, 690, { rol: 'setter', mira: -1, hace: [[0, 'parado'], [1.45, 'hombros']] })
      g.telon(); g.titular(p.tit, 156, 300, { t0: 0.1, clave: 0.75, s: 112, an: 770 })
    }) }

  // ── 13 · una antena, un pueblo entero prendido, una sola puerta que se abre
  { const PU = [540, 560], C = [[136, 1230], [336, 1210], [744, 1210], [944, 1230], [130, 1520], [335, 1520], [540, 1520], [745, 1520], [950, 1520]], VEL = 760, ON = [0.35, 0.95, 1.55], casa = C.map(([x, y], i) => ({ x, y, w: 172, h: 150 + 22 * (i % 2), on: ON[0] + Math.hypot(x - PU[0], y - 100 - PU[1]) / VEL, off: 2.6 + rnd(i, 4) * 0.7 })), UNA = 8
    pieza('x-cont-antena', F, { pal: 'noche', hold: 6.2, que: 'Una antena de tiza prende todas las ventanas de un pueblo; se apagan, y la cámara va a la única puerta que se abre', tit: 'Lo vieron todos.|Vino *una' }, (g, t, p) => {
      g.camara([[0, 540, 960, 1], [3.1, 884, 1240, 1.95, 1.3, 'viaje']], () => {
      for (const s of [-1, 1]) g.trazo([[540 + s * 74, 1230], PU], { lw: 9 }); for (let i = 0; i < 5; i++) { const a = 0.95 - i * 0.18, b = a - 0.18, L = (k, s) => [540 + s * 74 * k, mix(PU[1], 1230, k)]; g.trazo([L(a, -1), L(b, 1)], { lw: 6 }); g.trazo([L(a, 1), L(b, -1)], { lw: 6 }) }
      g.trazo([[-40, 1236], [1320, 1236]], { lw: 7 }); g.trazo([[-40, 1526], [1320, 1526]], { lw: 9 })
      for (const a of ON) { const r = (t - a) * VEL; if (r > 20 && r < 1500) for (const d of [0, 34]) if (r > d + 20) g.trazo(pElipse(...PU, r - d, r - d, 60, -0.35, PI + 0.35), { lw: d ? 6 : 10 }) }
      casa.forEach((c, i) => { const luz = t >= c.on ? 1 - va(paso(t, 12), c.off, 0.5, 'sua') : 0, ab = i === UNA ? va(paso(t, 12), 4.25, 0.4, 'sua') : 0, y0 = c.y - c.h, v = pRect(c.x - 70, y0 + 40, 68, 64)
        g.forma([[c.x - c.w / 2, c.y], [c.x - c.w / 2, y0], [c.x + c.w / 2, y0], [c.x + c.w / 2, c.y]], 'papel', { sem: i }); g.forma([[c.x - c.w / 2 - 14, y0], [c.x, y0 - 74], [c.x + c.w / 2 + 14, y0]], 'tema', { sem: i })
        if (luz > 0.02) g.en(0, 0, { o: luz }, () => g.poli(v, V9.TIZA)); g.forma(v, null, { lw: 6 })
        const D = pRect(c.x + 14, c.y - 92, 52, 90); if (ab > 0) { g.poli(D, V9.TIZA); g.forma([[c.x + 66, c.y - 92], [c.x + 66 + 34 * ab, c.y - 80], [c.x + 66 + 34 * ab, c.y + 12], [c.x + 66, c.y - 2]], 'papel', { lw: 6 }) } else g.forma(D, 'papel', { lw: 6 }) })
      const k = va(t, 4.6, 0.75, 'sua'), c = casa[UNA]; if (k > 0) g.ficha(mix(c.x + 40, c.x - 20, k), mix(c.y - 32, c.y + 50, k), mix(18, 42, k)) }, { acerca: 0.004 })
      g.titular(p.tit, 90, 240, { t0: 1.75, clave: 5.15, s: 122 })
    }) }

  // ── capas sobre la persona ──
  // la tira no resalta: se le saca la marca · tiza con una sombra oscura para que se lea también sobre un plano claro
  const liso = s => String(s).replaceAll('*', ''), tizaS = (g, s, x, y, o) => { for (const d of [4, 8]) g.tiza(liso(s), x + d, y + d, { ...o, c: '#10151a' }); return g.tiza(liso(s), x, y, o) }, trazoS = (g, P, o) => { g.trazo(P.map(q => [q[0] + 5, q[1] + 7]), { ...o, c: '#10151a' }); g.trazo(P, o) }

  // ── 14 · la flecha se dibuja al revés: de la venta hacia atrás, hasta un cuadrado vacío
  { const R = curva([[640, 1290], [470, 1296], [250, 1236], [104, 1030], [76, 740], [112, 420], [236, 196], [540, 92], [806, 158], [934, 300], [962, 412]], 14)
    pieza('x-cont-flecha-atras', F, { pal: 'noche', sobre: true, hold: 5.2, que: 'Una flecha al revés: arranca en la venta y rodea el cuerpo hacia atrás hasta un reel vacío', a: 'venta', b: '¿y *antes?' }, (g, t, p) => {
      const tf = 4.9; if (t < tf) g.recorta(c => c.rect(0, 0, 1080, 1920), () => g.ficha(760, 1290, 72, { e: 'atendida', t0: 0 }))
      tizaS(g, p.a, 760, 1432, { t0: 0.1, s: 150, tf, cada: 0.05 })
      for (const s of [-1, 1]) trazoS(g, [[664, 1290], [608, 1290 + s * 46]], { t0: 0.55, d: 0.15, lw: 16, tf })
      trazoS(g, R, { t0: 0.8, d: 2, lw: 16, tf, curva: 'inout' })
      trazoS(g, [[962, 430], [1042, 430], [1042, 690], [882, 690], [882, 430], [962, 430]], { t0: 2.8, d: 0.45, lw: 11, dash: [30, 24], tf })
      tizaS(g, p.b, 540, 238, { t0: 3.3, s: 142, tf, an: 520, cada: 0.05 })
    }) }

  // ── 15 · se levantan de a uno: las fichas estaban todas atrás del tercero
  { const X = i => 148 + i * 196, Y = 1140, AL = 286, S = 170, T = [0.75, 1.55, 2.35], DUO = [[-38, 48], [38, 48], [-38, 124], [38, 124], [-38, 200], [38, 200]]
    pieza('x-cont-atras-del-reel', F, { pal: 'azul', sobre: true, hold: 4.8, que: 'Una mano levanta los reels de a uno: las fichas estaban todas atrás del tercero', a: '¿cuál te *trae?' }, (g, t, p) => {
      const tf = 4.55, t12 = paso(t, 12); if (t >= tf) return
      let mx = 700, my = 1900
      for (let i = 0; i < 5; i++) { const q = V9.pose(t, i * 0.09); if (!q) continue; const a = T[i] == null ? 0 : va(t12, T[i], 0.25, 'sua') * (i === 2 ? 1 : 1 - va(t12, T[i] + 0.45, 0.2, 'in2')), sy = 1 - 1.34 * a
        if (a > 0) { g.trazo([...pRect(X(i) - S / 2 + 6, Y + 4, S - 12, AL - 12), [X(i) - S / 2 + 6, Y + 4]], { lw: 6, dash: [22, 18], fija: true }); if (i === 2) DUO.forEach(([dx, dy], j) => g.ficha(X(2) + dx, Y + dy, 35, { sem: j })) }
        g.dib(X(i), Y, { s: q.s, r: q.r }, () => g.en(0, 0, { sy: abs(sy) < 0.04 ? 0.04 : sy }, () => sy > 0 ? g.objeto('09-reel', 0, AL / 2, { s: S, tx: i + 1 }) : g.forma(pRedondo(-S / 2, 0, S, AL, 18), 'segundo')))
        if (T[i] != null && t >= T[i] - 0.4) { const llega = va(t, T[i] - 0.4, 0.36, 'sua'); mx = mix(i ? X(i - 1) : 700, X(i), llega); my = mix(i ? Y + AL + 20 : 1750, Y + AL + 10, llega) - AL * 1.2 * a * (i === 2 ? 1 - 0 : 1) } }
      const sale = va(t, 2.95, 0.4, 'in2'); if (t > 0.35 && sale < 1) g.objeto('mano', mx + 36, my + 168 + sale * 700, { s: 350, r: 90, agarra: true })
      g.tira(liso(p.a), 540, 232, { t0: 0.2, tf, s: 112 })
    }) }

  // ── 16 · aplauden cada vez más rápido y la silla de la llamada sigue vacía
  { nuevo('09-palma', { w: 300, h: 560, dib(g) { g.forma(pRect(-86, 90, 172, 210), 'tema', { som: [-20, 0] }); g.forma(pRect(-98, 66, 196, 46), 'papel', { lw: 5 }); for (const [x0, x, y, r] of [[-56, -74, -196, 21], [-20, -26, -248, 22], [18, 24, -238, 21], [50, 66, -176, 18]]) g.forma(V9.pCapsula([x0, -10], [x, y], r + 4, r), 'segundo', { lw: 5, sem: x }); g.forma(pSuave([[-66, 84], [-86, 10], [-84, -60], [-20, -84], [50, -76], [72, -10], [66, 84]], 6), 'segundo', { lw: 5, sombra: false }); g.forma(V9.pCapsula([44, 26], [128, -74], 27, 20), 'segundo', { lw: 5, sem: 5 }); g.trazo(curva([[-58, -20], [-10, -44], [48, -30]], 6), { lw: 5 }) } })
    pieza('x-cont-aplausos', F, { pal: 'azul', sobre: true, hold: 4.8, que: 'Dos pares de manos aplauden cada vez más rápido; en el medio, la silla de la llamada vacía', a: 'aplausos', b: 'nadie en la *silla', cartel: 'llamada' }, (g, t, p) => {
      const tf = 4.55, FIN = 2.75, u = min(paso(t, 24), FIN), fase = 1.15 * u + 0.75 * u * u, ab = abs(cos(fase * PI)), va1 = t < FIN ? ab : 0.62
      if (t >= tf) return
      g.recorte(540, 1300, { t0: 0, tf }, () => { g.objeto('silla', 0, 0, { s: 250 }); g.objeto('cartel', 0, -108, { s: 320, tx: p.cartel }) })
      for (const [i, x] of [[0, 170], [1, 910]]) { const q = V9.pose(t, 0.12 + i * 0.12, 'corta', 3.05 + i * 0.12); if (!q) continue
        g.dib(x, 1330, { s: q.s, r: q.r }, () => { for (const s of [1, -1]) g.objeto('09-palma', s * (24 + 52 * va1), 0, { s: 150, r: s * (7 + 16 * va1), espejo: s > 0 }); if (t < FIN && ab < 0.42) for (const a of [-0.75, 0, 0.75]) g.trazo([[sin(a) * 175, -8 - cos(a) * 175], [sin(a) * 232, -8 - cos(a) * 232]], { lw: 11, c: CREMA, fija: true }) }) }
      g.tira(p.a, 540, 232, { t0: 0.3, tf: 2.95, s: 116 }); g.tira(liso(p.b), 540, 232, { t0: 3.25, tf, s: 104, tono: 'tema' })
    }) }

  // ── 17 · sale del reel y ahí mismo le atan la etiqueta: ya no se la saca nadie
  { const YF = 1190
    pieza('x-cont-con-etiqueta', F, { pal: 'azul', sobre: true, hold: 5.6, que: 'Una ficha sale del reel, una mano le ata una etiqueta de cartón y cruza el pecho con ella', et: 'reel del|martes' }, (g, t, p) => {
      const tf = 5.35; if (t >= tf) return
      const k = va(t, 2, 1.7, 'trayecto'), x = mix(mix(210, 446, va(t, 0.55, 0.5, 'borde')), 800, k), tiron = va(paso(t, 12), 4.05, 0.25, 'sua') * (1 - va(paso(t, 24), 4.6, 0.08, 'lin')), osc = (a, b, f) => t > a ? sin((t - a) * f) * b * exp(-(t - a) * 1.5) : 0
      const ang = osc(1.62, 0.2, 7) + 0.42 * sin(PI * cl((t - 2) / 1.5)) * (t < 3.5 ? 1 : 0) * (t > 2 ? 1 : 0) - osc(3.4, 0.38, 7.5) - 0.34 * tiron + osc(4.68, 0.42, 9), ata = va(t, 1, 0.45, 'borde')
      const mano = (mx, my, e) => g.objeto('mano', mx, my, { s: 430, agarra: true, espejo: e })
      const etiqueta = (ex, ey, a) => g.dib(ex, ey, { r: a }, () => { g.trazo([[0, 0], [0, 92 + 26 * tiron]], { lw: 9, c: CREMA }); g.dib(0, 80 + 26 * tiron, {}, () => { g.forma([[-60, 0], [60, 0], [142, 66], [142, 262], [-142, 262], [-142, 66]], 'papel'); g.forma(pElipse(0, 36, 17, 17, 16), 'tema', { lw: 4, sombra: false }); const L = p.et.split('|'), z = min(...L.map(s => g.entra(s, 240, 80, { f: 'n', w: 800 }))); L.forEach((s, i) => g.txt(s, 0, 124 + i * z * 1.05, { s: z, f: 'n', w: 800, c: TINTA })) }) })
      if (t > 1) etiqueta(mix(1260, x, ata), mix(YF + 40, YF + 52, ata), t < 1.62 ? 0.1 : ang)
      g.ficha(x, YF, 68, { r: k * 5 })
      g.recorte(172, 1290, { t0: 0, tf: 4 }, () => g.objeto('09-reel', 0, 0, { s: 230 }))
      if (t > 1 && t < 2) { const s = va(t, 1.62, 0.35, 'in2'); mano(mix(1260, x, ata) + 250 + s * 700, YF + 96, false) }
      if (t > 3.75) { const e = va(t, 3.75, 0.3, 'borde'), s = va(t, 4.7, 0.4, 'in2'); mano(mix(-260, x - 360, e) - 60 * tiron - s * 800, YF + 260, true) }
    }) }

  // ── 18 · un soplo: la pila alta se vuela hoja por hoja, la baja ni se mueve
  { const N = 21, H = 17, BASE = 1452
    pieza('x-cont-soplo', F, { pal: 'azul', sobre: true, hold: 5, que: 'Dos pilas de papel: el mismo soplo pasa por las dos, la baja no se mueve y la alta se vuela', a: 'vistas', b: '*charlas' }, (g, t, p) => {
      const tf = 4.75; if (t >= tf) return
      const hoja = (x, y, i, tono) => g.forma(pRect(x - 165 + (rnd(i, 3) - 0.5) * 30, y - H, 330, H + 2), tono, { sem: i, sombra: false })
      const n1 = min(N, floor(paso(t, 12) * 60) + 6); for (let i = 0; i < n1; i++) if (t < 1.55 + (N - 1 - i) * 0.075) hoja(290, BASE - i * H, i, i % 2 ? 'papel' : 'segundo')
      for (let i = 0; i < 5; i++) hoja(790, BASE - i * H, i + 40, 'tema'); g.ficha(790, BASE - 5 * H - 52, 52)
      for (let i = 0; i < N; i++) { const u = t - 1.55 - (N - 1 - i) * 0.075; if (u < 0 || u > 1.1) continue; const a = -(260 * u + 1250 * u * u); g.dib(290 + a, BASE - i * H + 30 * sin(u * 7 + i) + (140 + 120 * rnd(i, 5)) * u, { r: (0.35 - rnd(i, 6)) * 2.6 * u, s: 1 }, () => { const h = H + 150 * abs(sin(u * (5 + 3 * rnd(i, 7)))); g.forma([[-160, -h / 2], [160, -h / 2 + 14 * u], [150, h / 2], [-155, h / 2 - 10 * u]], i % 2 ? 'papel' : 'segundo', { sem: i }) }) }
      for (let j = 0; j < 3; j++) { const y = [1130, 1230, 1350][j]; trazoS(g, curva([[1140, y + 20], [800, y - 14], [520, y + 26], [220, y - 20], [-60, y + 30]], 12) /* el mismo soplo pasa primero por la pila baja, que ni se mueve */, { t0: 1.2 + j * 0.14, d: 0.65, tf: 1.75 + j * 0.14, lw: 11, c: CREMA }) }
      g.tira(p.a, 290, 1528, { t0: 0.45, tf, s: 72, an: 420 }); g.tira(liso(p.b), 790, 1528, { t0: 0.7, tf, s: 72, an: 420, tono: 'tema' })
    }) }

  // ── 19 · de la pila sale el tercero, va arriba de todo y se calca otro igual al lado
  { const S = 200, AL = S * 940 / 560, Y = 1290, X = i => 172 + i * 160 // en abanico abierto: el número de cada uno se lee desde el principio
    pieza('x-cont-otro-de-este', F, { pal: 'azul', sobre: true, hold: 4.8, que: 'De una pila de reels la mano saca el tercero, lo pone arriba y calca uno igual al lado', a: 'hacé otro de *este' }, (g, t, p) => {
      const tf = 4.55; if (t >= tf) return
      const baja = va(t, 0.95, 0.4, 'sua'), sube = va(t, 1.45, 0.45, 'sua'), corre = va(t, 2.35, 0.6, 'viaje'), calca = va(t, 2.75, 0.7, 'viaje'), x3 = mix(mix(X(2), X(4) + 96, sube), 540, corre), y3 = Y + 190 * baja * (1 - sube), carta = (i, x, y, n, tono) => g.objeto('09-reel', x, y, { s: S, tx: n, t0: i, tono })
      const pila = [0, 1, 2, 3, 4], tres = () => carta(0.2, x3, y3, 3, 'tema')
      for (const i of pila) i === 2 ? sube < 0.02 && tres() : carta(i * 0.1, mix(X(i), 158 + (i > 2 ? i - 1 : i) * 36, corre), Y, i + 1, 'claro')
      if (calca > 0) { carta(0, mix(540, 815, calca), Y, 3, 'tema') }
      if (sube >= 0.02) tres()
      const m = va(t, 0.5, 0.4, 'borde'), s = va(t, 2, 0.35, 'in2'); if (t > 0.5 && s < 1) g.objeto('mano', x3 + 30, mix(1950, y3 + AL / 2 + 120, m) + 700 * s, { s: 360, r: 90, agarra: true })
      g.tira(liso(p.a), 540, 232, { t0: 3.3, tf, s: 108 })
    }) }

  // ── 20 · cuatro mensajes distintos se enderezan hasta que la misma palabra queda en columna
  { const Y = i => 1118 + i * 116, KX = 470, Q = [[-150, 34, -8], [170, -26, 7], [-90, 30, 6], [120, -20, -9]], st = (s, w = 600) => ({ s, f: 'n', w })
    pieza('x-cont-misma-duda', F, { pal: 'azul', sobre: true, hold: 5, que: 'Cuatro mensajes torcidos se enderezan y la misma palabra queda en columna', a: '¿cuánto *tiempo lleva?', notas: ['cuánto *tiempo me lleva', 'y en qué *tiempo lo noto', 'no tengo mucho *tiempo', 'qué *tiempo le dedico'] }, (g, t, p) => {
      const tf = 4.75, z = 62; if (t >= tf) return
      p.notas.slice(0, 4).forEach((s, i) => { const q = V9.pose(t, i * 0.28); if (!q) return; const m = s.match(/^(.*?)\*(\S+)(.*)$/) || [s, '', s, ''], wa = V9.mide(m[1], st(z)), wk = V9.mide(m[2], st(z, 800)), wd = V9.mide(m[3], st(z)), tot = wa + wk + wd, k = va(t, 1.75 + i * 0.12, 0.6, 'viaje'), [dx, dy, r] = Q[i], x0 = mix(540 - tot / 2 + dx * 0.7, KX - wa, k), y = Y(i) + dy * (1 - k), ap = 1 - 0.55 * va(t, 2.75, 0.4, 'sua')
        g.dib(x0 + tot / 2, y, { s: q.s, r: q.r + r * (1 - k) * PI / 180 }, () => { g.forma(pRect(-tot / 2 - 34, -50, tot + 68, 100), i % 2 ? 'segundo' : 'papel', { sem: i }); const X = -tot / 2; g.con('cartulina', () => g.resalta(X + wa - 10, 2, wk + 20, 80, paso(cl((t - 2.7 - i * 0.1) / 0.28), 12)))
          g.txt(m[1], X, 0, { ...st(z), a: 'i', c: TINTA, o: ap }); g.txt(m[2], X + wa, 0, { ...st(z, 800), a: 'i', c: TINTA }); g.txt(m[3], X + wa + wk, 0, { ...st(z), a: 'i', c: TINTA, o: ap }) }) })
      g.tira(liso(p.a), 540, 232, { t0: 3.35, tf, s: 100 })
    }) }
}
