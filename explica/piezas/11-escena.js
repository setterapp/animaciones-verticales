// 11 · Escenas de manejar un equipo: gestionar setters en teatro de cartulina. Tinta verde (equipo); roja cuando pesa el tiempo
{ const { pieza, nuevo, pr, va, mix, cl, rnd, paso, curva, TAU, TINTA, CREMA, pRect: RE, pRedondo: RR, pElipse: EL, pCapsula: CAP, pSuave: SU } = V9, { sin, cos, abs, max, min, floor, hypot, atan2, acos, exp, PI } = Math, G = PI / 180
  V9.familia('escena', 'Escenas de manejar un equipo', 'Situaciones entre vos y tus setters, en un teatro de cartulina: entradas, salidas y un truco de escenario')
  const F = 'escena', PISO = 1510, PASOS = ['camina', 'camina2', 'camina3', 'camina4'], S0 = { sombra: false }
  // valor que va pasando por llaves [[t, ...v], …]; cada tramo arranca en su t y dura d
  const sigue = (t, K, d = 0.3, c = 'sua') => K.reduce((a, [ti, ...v], i) => i ? a.map((q, j) => mix(q, v[j], va(t, ti, d, c))) : v, [])
  // brazo o pierna que llega a un punto: a hombro, b mano. dobla ±1 = para qué lado sale el codo → la mano de verdad
  const miembro = (g, a, b, al, o = {}) => { const S = al / 1000, pi = o.pierna, l1 = (pi ? 215 : 165) * S, l2 = (pi ? 205 : 160) * S, r = (pi ? 48 : 44) * S, n = atan2(b[1] - a[1], b[0] - a[0]), d = min(hypot(b[0] - a[0], b[1] - a[1]), (l1 + l2) * 0.998), q = n + (o.dobla || 1) * acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = [a[0] + cos(q) * l1, a[1] + sin(q) * l1], m = [a[0] + cos(n) * d, a[1] + sin(n) * d], tn = o.tono || 'tinta'
    g.forma(CAP(a, k, r, r * 0.82), tn, { sombra: !pi, fija: true }); g.forma(CAP(k, m, r * 0.82, r * 0.68), tn, S0); g.circ(k[0], k[1], r * 0.8, g.tono(tn)); if (!pi) g.forma(EL(m[0], m[1], 36 * S, undefined, 16), 'segundo', S0); return m }
  // persona que va y viene por x (llaves [t, x]): camina mientras se mueve y mira hacia donde va
  const corre = (g, t, K, y, al, o = {}, d = 0.42) => { const x = sigue(t, K, d, 'sua')[0], x1 = sigue(t + 0.04, K, d, 'sua')[0], v = x1 - x, anda = abs(v) > 2.5; return g.figura(x, y, al, { ...o, pose: anda ? PASOS[floor(paso(t, 10) * 10 + 0.01) % 4] : o.pose, mira: anda ? Math.sign(v) : o.mira }) }
  // alguien del público, de espaldas: (x, y) = centro de la cabeza
  const nuca = (g, x, y, R, o = {}) => { const p = o.pelo || 'corto', tn = o.tonoPelo || 'tinta'; g.dib(x, y, { s: R / 100, r: (o.r || 0) * G }, () => { g.forma(SU([[-60, 96], [60, 96], [190, 150], [232, 260], [240, 720], [-240, 720], [-232, 260], [-190, 150]], 5), o.ropa || 'papel', { som: [-30, 0], den: 0.25 }); g.forma(RE(-40, 60, 80, 90), 'segundo', S0); for (const s of [-1, 1]) g.forma(EL(s * 100, 14, 22, 30, 14), 'segundo', S0)
    g.forma(EL(0, 0, 102, 110, 28), p === 'gorra' ? 'segundo' : tn); if (p === 'largo') g.forma([...EL(0, 0, 112, 116, 16, PI, TAU), [124, 176], [-124, 176]], tn, S0); if (p === 'rodete') g.forma(EL(0, -106, 52, 46, 18), tn); if (p === 'rulos') for (let i = 0; i < 9; i++) g.forma(EL(cos(PI * (0.9 + i * 0.15)) * 92, sin(PI * (0.9 + i * 0.15)) * 98, 44, 44, 12), tn, S0)
    if (p === 'gorra') { g.forma([...EL(0, 60, 104, 60, 14, 0, PI)], 'tinta', S0); g.forma([...EL(0, 14, 114, 132, 22, PI, TAU), [114, 44], ...EL(0, 44, 46, 40, 10, 0, -PI).slice(1, -1), [-114, 44]], 'tema'); g.forma(EL(0, -118, 13, 9, 10), 'oscuro', S0) } }) }
  // ficha perdida sobre un papel claro: el punteado va en tinta
  const hueca = (g, x, y, r) => g.recorte(x, y, { t0: -9 }, () => g.ficha(0, 0, r, { e: 'perdida' }))
  nuevo('11-movil', { w: 200, h: 370, p: { centro: [0, 0] }, dib(g) { g.forma(RR(-100, -185, 200, 370, 30), 'tinta'); g.forma(RR(-78, -146, 156, 284, 8), 'papel', S0) } })

  // ── Teatro ──
  pieza('x-esce-domingo', F, { pal: 'verde-teatro', hold: 5.8, que: 'La mesa del domingo se va rodando con toda la familia y quedás vos con el teléfono', dia: 'domingo', num: '7', tit: 'Revisando|lo del *viernes' }, (g, t, p) => {
    const ida = va(t, 1.95, 1.35, 'in2'), dx = -1150 * ida, tiembla = ida > 0 && ida < 1 ? abs(sin(t * 26)) * -5 : 0
    g.camara([[0, 470, 1080, 1.13], [2.2, 540, 960, 1, 1.5, 'paneo']], () => {
      g.forma(RE(-300, 960, 1700, 600), 'claro', { sombra: false, fija: true }); g.forma(RE(-300, 942, 1700, 26), 'segundo', { fija: true }); g.tablas(PISO)
      g.objeto('taco', 505, 618, { s: 290, num: p.num, tx: p.dia, r: -2 })
      if (ida < 1) g.en(dx, tiembla, {}, () => {
        g.recorta(c => c.rect(-600, 0, 1700, 1330), () => { [[290, 800, 'rodete', 'segundo', 1], [476, 720, 'rulos', 'papel', -1], [92, 850, 'corto', 'oscuro', 1]].forEach(([x, al, pelo, ropa, mira], i) => g.figura(x, 1570, al, { rol: 'lead', lleva: null, pelo, ropa, mira, hace: [[i * 0.37 - 1, 'habla']] })) })
        g.forma(RE(-20, 1140, 610, 326), 'papel', { som: [0, 36], den: 0.25 }); for (let i = 1; i < 6; i++) g.trazo([[-20 + i * 102, 1190], [-26 + i * 104, 1460]], { lw: 4, c: g.P.mu, fija: true })
        g.forma([...EL(190, 1080, 104, 40, 14, PI, TAU), [262, 1140], [118, 1140]], 'tema'); g.forma(EL(190, 1078, 92, 34, 24), 'oscuro', S0)
        for (const x of [40, 400]) g.forma([[x - 24, 1078], [x + 24, 1078], [x + 18, 1140], [x - 18, 1140]], 'claro'); g.forma([[322, 1140], [322, 1050], [334, 1024], [334, 986], [356, 986], [356, 1024], [368, 1050], [368, 1140]], 'oscuro')
        g.forma(RE(-50, 1458, 690, 34), 'tinta'); for (const x of [30, 560]) { g.forma(EL(x, 1500, 34, 34, 20), 'tinta', S0); g.trazo([[x - 22 * cos(dx / 34), 1500 - 22 * sin(dx / 34)], [x + 22 * cos(dx / 34), 1500 + 22 * sin(dx / 34)]], { lw: 6, c: 'papel' }) } })
      g.figura(830, PISO + 20, 900, { rol: 'vos', mira: -1, hace: [[-1, 'escribe'], [3.05, 'sentado'], [4.05, 'escribe']], lleva: () => g.objeto('11-movil', -14, -78, { s: 116, r: 12 }) })
    })
    g.titular(p.tit, 90, 205, { t0: 3.35, clave: 4.2, s: 124 })
  })

  { const X = [250, 540, 830], AL = 500
    // cuándo cae y cuándo se levanta cada una: [t, 0 sentada | 1 parada]
    const EST = [[[0, 1], [1.98, 0]], [[0, 1], [2.08, 0]], [[0, 1], [1.12, 0], [1.86, 1], [2.96, 0]]]
    pieza('x-esce-hilos', F, { pal: 'verde-teatro', hold: 5.4, que: 'Tres marionetas y dos manos: soltás una, corrés a levantarla y se sientan las otras', tit: 'Soltás uno|y se caen *tres' }, (g, t, p) => {
      const est = X.map((_, i) => { let q = EST[i][0]; for (const e of EST[i]) if (t >= e[0]) q = e; return { up: q[1], u: q[0] ? t - q[0] : 9 } }), x = sigue(t, [[0, 540], [1.55, 716], [2.68, 372]], 0.34)[0], HO = [x, 498]
      const mi = sigue(t, [[0, 400, 548], [1.62, 770, 560], [2.76, 262, 640]], 0.26), md = sigue(t, [[0, 762, 560], [1, x + 70, 372], [1.62, 850, 556], [2.8, 330, 650]], 0.22), ras = t > 1.2 && t < 1.6 ? sin(t * 40) * 12 : 0
      const cruz = X.map((X0, i) => { const e = est[i], h = i === 2 ? (t < 1.05 ? [md[0], md[1]] : [(mi[0] + md[0]) / 2, 566]) : [mi[0] + (i ? 92 : -92), mi[1] - 4]; if (e.up) return [...h, 0]; const c = va(e.u, 0, 0.22, 'in2'), a = i === 2 ? [t < 1.7 ? 762 : 810, 560] : [i ? 492 : 308, 548]; return [a[0], mix(a[1], 676, c), (i - 1.4) * 9 * c] })
      g.cam(540, 930, 1.07, 0, () => {
      g.tablas(PISO); g.forma(RE(110, 860, 860, 650), 'oscuro', { fija: true })
      const M = X.map((X0, i) => { const e = est[i], y = PISO - 8, k = va(paso(e.u, 12), 0, 0.2, 'in2'), S = AL / 1000; for (const s of [-1, 1]) g.forma(RE(X0 + (s * 78 - 17) * S, y - 172 * S, 34 * S, 172 * S), 'claro', S0); g.forma(RE(X0 - 124 * S, y - 200 * S, 248 * S, 38 * S), 'claro', S0)
        return g.figura(X0, e.up ? y - 26 * (1 - k) : y, AL, { rol: 'setter', mira: i ? -1 : 1, pelo: ['corto', 'rodete', 'rulos'][i], pose: e.up ? (k < 1 ? 'cansado' : ['espera', 'habla', 'telefono'][i]) : k < 0.5 ? 'sentado' : 'duerme', banco: false }) })
      M.forEach((m, i) => { const e = est[i], [cx, cy] = cruz[i]; for (const [q, w] of [[[m.cabeza[0], m.cabeza[1] - 50], 0], [m.mano, 1], [m.pecho, -1]]) { const a = [cx + w * 58, cy], pan = e.up ? 0 : 60 + 24 * w; g.trazo(e.up ? [a, q] : curva([a, [mix(a[0], q[0], 0.4) + pan, mix(a[1], q[1], 0.55)], [q[0] - pan * 0.5, q[1] - 40], q], 8), { lw: 4, c: 'papel', fija: true }) } })
      g.recorta(c => c.rect(0, 0, 1080, 730), () => g.figura(x, 1000, 700, { rol: 'vos', mira: t < 1.5 ? 1 : t < 2.62 ? 1 : -1 }))
      cruz.forEach(([a, b, r]) => g.dib(a, b, { r: r * G }, () => { g.forma(RE(-74, -9, 148, 18), 'segundo'); g.forma(RE(-9, -40, 18, 80), 'segundo', S0) }))
      g.recorta(c => c.rect(0, 0, 1080, 730), () => { miembro(g, HO, [mi[0], mi[1]], 700, { dobla: mi[0] < x ? -1 : 1 }); miembro(g, HO, [md[0] + ras, md[1]], 700, { dobla: md[0] < x ? -1 : 1 }) })
      g.forma(RE(60, 690, 960, 220), 'tema', { som: [0, -22], den: 0.25 }); for (const X0 of [60, 950]) g.forma(RE(X0, 910, 70, 600), 'tema')
      g.titular(p.tit, 540, 750, { a: 'c', s: 82, an: 860, t0: 3.35, clave: 4 }) })
    }) }

  { const YV = 490, HV = 600, ED = [[90, 180], [270, 290], [400, 150], [560, 240], [700, 330], [850, 190]]
    pieza('x-esce-reunion', F, { pal: 'rojo-teatro', hold: 5.6, que: 'Hablás de pie; detrás de la ventana se hace de noche y nadie cambió de pose', tit: 'Reunión|de *equipo' }, (g, t, p) => {
      const k = va(t, 0.6, 3.1, 'trayecto'), noche = cl((k - 0.55) / 0.35)
      g.tablas(1560)
      g.recorta(c => c.rect(90, YV, 900, HV), () => {
        ;['papel', 'claro', 'tema', 'tinta'].forEach((tn, i) => { const y = YV + (i - 3 * k) * HV; if (y > YV + HV || y < YV - HV) return; g.forma(RE(80, y, 920, HV + 4), tn, { sombra: false, fija: true, sem: i })
          if (i < 3) g.forma(EL([300, 560, 790][i], y + [330, 170, 380][i], 82, undefined, 30), ['tema', 'papel', 'segundo'][i], S0); else { g.forma(SU([[330, y + 90], [250, y + 150], [262, y + 250], [352, y + 280], [300, y + 230], [290, y + 150]], 6), 'papel', S0); for (let j = 0; j < 15; j++) g.circ(110 + 860 * rnd(j, 3), y + 30 + 380 * rnd(j, 4), 3 + 4 * rnd(j, 5), CREMA) } })
        ED.forEach(([x, h], i) => { g.forma(RE(x, YV + HV - h, 150, h + 20), 'oscuro', { sem: i }); for (let j = 0; j < 6; j++) if (noche > 0.3 + rnd(i * 7 + j, 2) * 0.7) g.rect(x + 28 + (j % 2) * 60, YV + HV - h + 30 + floor(j / 2) * 62, 32, 36, 0, CREMA) }) })
      for (const q of [RE(64, YV - 26, 952, 40), RE(64, YV, 40, HV), RE(976, YV, 40, HV), RE(384, YV, 26, HV), RE(670, YV, 26, HV)]) g.forma(q, 'segundo', S0)
      ;['espera', 'parado', 'telefono', 'hombros', 'cansado'].forEach((pose, i) => g.recorta(c => c.rect(0, 0, 1080, 1260), () => g.figura(72 + i * 122, 1440 + (i % 2) * 14, 600, { rol: 'setter', pose, mira: 1, pelo: ['corto', 'largo', 'rulos', 'rodete', 'corto'][i], ropa: ['papel', 'segundo', 'claro', 'papel', 'segundo'][i] })))
      g.forma(RE(30, 1250, 770, 330), 'tema', { som: [0, 40], den: 0.3 }); g.forma(RE(4, 1214, 822, 52), 'papel')
      ;[90, 262, 420, 600].forEach((x, i) => { g.forma([[x - 26, 1160], [x + 26, 1160], [x + 20, 1214], [x - 20, 1214]], i % 2 ? 'segundo' : 'claro') })
      g.figura(880, 1620, 900, { rol: 'vos', mira: -1, hace: [[-1, 'habla']] })
      if (noche > 0) g.rect(-20, -20, 1120, 1960, 0, `rgba(18,20,24,${0.42 * noche})`)
      g.titular(p.tit, 90, 220, { t0: 0.05, clave: 3.9, s: 134 })
    }) }

  { const R = 410, CX = 540, CY = 1420, Y1 = 330
    pieza('x-esce-giratorio', F, { pal: 'verde-teatro', hold: 6, que: 'El setter explica y señala; el escenario gira y del otro lado la lead sigue esperando con la ficha llena', a: '“Los leads|son malos”', b: 'Ella seguía|*ahí' }, (g, t, p) => {
      const th = PI * va(t, 2.15, 1.55, 'viaje'), c = cos(th), s = sin(th), lug = (u, d) => { const X = u * c + d * s, z = d * c - u * s; return [CX + X, CY + z * 0.25, 1 + z * 0.0007, z] }
      g.tablas(1380); g.forma(EL(CX, CY + 38, 474, 116, 60), 'oscuro'); g.forma(EL(CX, CY, 474, 116, 60), 'segundo', S0)
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU - th; g.trazo([[CX + 380 * cos(a), CY + 94 * sin(a)], [CX + 452 * cos(a), CY + 111 * sin(a)]], { lw: 7, c: 'tema', fija: true }) }
      const gente = [[lug(60, 170), c, z => g.figura(0, 0, 720 * z, { rol: 'setter', mira: 1, hace: [[-1, 'habla'], [1.05, 'senala']] })], [lug(-40, -170), -c, z => g.figura(0, 0, 720 * z, { rol: 'lead', mira: -1, hace: [[0, 'espera']], ficha: { e: 'llena' } })]]
      const pone = f => gente.filter(f).forEach(([[x, y, z], sx, fn]) => g.en(x, y, { sx: (sx < 0 ? -1 : 1) * max(0.06, abs(sx)) }, () => fn(z)))
      pone(q => q[0][3] < 0)
      const w = R * c, e = 26 * s, P = [[CX - w, Y1 + e], [CX + w, Y1 - e], [CX + w, CY - 4 - s * 60], [CX - w, CY - 4 + s * 60]]; if (abs(c) < 0.05) g.forma(RE(CX - 16, Y1, 32, CY - Y1 + 50), 'segundo'); else g.forma(P, c > 0 ? 'claro' : 'oscuro', { fija: true })
      if (abs(c) > 0.08) g.en(CX, 0, { sx: abs(c) }, () => c > 0 ? g.titular(p.a, -350, 430, { s: 122, an: 690, t0: 0.05, c: TINTA }) : g.titular(p.b, -350, 430, { s: 122, an: 690, t0: 3.9, clave: 4.5, c: CREMA }))
      pone(q => q[0][3] >= 0); g.telon({ an: 74 })
    }) }

  pieza('x-esce-forillo', F, { pal: 'verde-teatro', hold: 5.8, que: 'El telón pintado de oficina ordenada se suelta de una punta y atrás está el depósito', tit: 'Viene todo|*bien' }, (g, t, p) => {
    const u = t - 1.75, a = u < 0 ? 0 : u < 0.42 ? -66 * (u / 0.42) ** 2 : -66 - 13 * sin((u - 0.42) * 8) * exp(-(u - 0.42) * 2.4), w = max(0, t - 3.05), cae = 2600 * w * w, caja = max(0, t - 4.25)
    // el depósito: siempre estuvo ahí
    g.forma(RE(100, 300, 880, 1220), 'oscuro', { fija: true, sombra: false }); g.tablas(PISO)
    for (const [y, L] of [[640, [[240, 220, -3], [470, 190, 4], [880, 180, 2]]], [930, [[260, 240, 2], [560, 200, -9], [870, 180, 8]]]]) { L.forEach(([x, s, r]) => { g.objeto('sobre', x + 30, y - s * 0.62, { s: s * 0.7, r: r * 4 + 12 }); g.objeto('caja', x, y - s * 0.27, { s, r, k: 0.6 }) }); g.forma(RE(110, y, 860, 28), 'segundo') }
    g.objeto('caja', 890, 1420, { s: 240, r: -4, k: 0.4 })
    for (let i = 0; i < 5; i++) g.objeto('sobre', 430 + i * 95 + rnd(i, 2) * 30, 1510 + rnd(i, 3) * 50, { s: 140, r: rnd(i, 4) * 60 - 30 })
    const f = caja > 0 ? min(1, caja / 0.42) ** 2 : 0; g.objeto('caja', 690 - 60 * f, mix(590, 1450, f), { s: 180, r: -7 - 70 * f, k: 0.6 }); for (let i = 0; i < 5; i++) if (caja > 0.42) { const q = va(caja, 0.42, 0.45, 'borde'); hueca(g, 600 + (i - 2) * 118 * q, mix(1560, 1668, q) + (i % 2) * 24 - 90 * sin(q * PI), 40) }
    g.figura(660, 1530, 640, { rol: 'setter', mira: 1, pelo: 'rulos', hace: [[0, 'cansado'], [2.9, 'carga'], [3.5, 'cansado'], [4.35, 'hombros']], lleva: () => g.objeto('hoja', 10, -30, { s: 130, r: 12 }) })
    // el telón pintado, colgado de dos puntas
    if (cae < 1900) g.en(968, 316 + cae, { r: (a - w * 30) * G }, () => { g.forma(RE(-860, 0, 860, 1130), 'papel', { fija: true }); g.forma(RE(-860, 850, 860, 280), 'segundo', { sombra: false, fija: true }); g.objeto('ventana', -200, 400, { s: 270, k: 1 }); g.objeto('escritorio', -330, 850, { s: 500 }); ;[0, 1, 2].forEach(i => g.objeto('bandeja', -480 + i * 0, 706 - i * 52, { s: 130 })); g.objeto('hoja', -236, 690, { s: 88 }); g.titular(p.tit, -800, 150, { s: 136, an: 700, t0: 0.05, clave: 0.6, c: TINTA }) })
    g.forma(RE(-20, 268, 1120, 44), 'segundo'); for (const [x, on] of [[118, t < 1.75], [968, t < 3.05]]) g.forma(CAP([x, 290], [x, on ? 340 : 318], 15, 13), 'tinta')
    g.figura(230, 1590, 760, { rol: 'setter', mira: 1, hace: [[-1, 'habla'], [2.15, 'parado'], [3.3, 'hombros']] })
    g.telon({ an: 60 })
  })

  { // biombos que tapan enteros y arbustos que tapan hasta la cintura
    const Q = [{ y: 935, al: 450, b: [310], a: [820] }, { y: 1200, al: 590, b: [800], a: [330] }, { y: PISO, al: 720, b: [200], a: [930] }], T = [-0.6, 0.85, 2.3], dir = [1, -1, 1]
    pieza('x-esce-corrida', F, { pal: 'verde-teatro', hold: 5.8, que: 'Perseguís al setter entre tres filas de decorados y siempre lo ves de espaldas', tit: '¿Le contestaste|a *Caro?' }, (g, t, p) => {
      Q.forEach(({ y, al, a, b }, i) => { const d = dir[i], x0 = d > 0 ? -170 : 1250
        i < 2 ? g.forma(RE(-40, y, 1160, 360), i ? 'tema' : 'claro', { fija: true, som: [0, -20], den: 0.2 }) : g.tablas(y)
        const va1 = (rol, t0, px, dur, ex = []) => t > t0 && g.figura(x0, y + 14, al, { rol, mira: d, curva: 'lin', hace: [[t0, 'camina', d * px, dur], ...ex] })
        va1('setter', T[i], 1420, 1.5); i < 2 ? va1('vos', T[i] + 0.46, 1420, 1.5) : va1('vos', T[2] + 0.55, 760, 0.85, [[T[2] + 1.42, 'senala'], [T[2] + 2.05, 'hombros']])
        b.forEach(X => { const w = al * 0.115, h = al * 1.04; for (let j = 0; j < 3; j++) { const x = X + (j - 1.5) * w, d1 = j % 2 ? 22 : 0, d2 = 22 - d1; g.forma([[x, y + 10 + d1], [x, y - h + d1], [x + w, y - h + d2], [x + w, y + 10 + d2]], j % 2 ? 'segundo' : 'papel', { som: [-12, 0], den: 0.25, sem: j }) } })
        a.forEach(X => { const w = al * 0.3, h = al * 0.46; g.forma(SU([[-1.1, 0.06], [-1.2, -0.45], [-0.75, -0.62], [-0.5, -1], [0, -0.86], [0.42, -1.06], [0.8, -0.66], [1.2, -0.5], [1.1, 0.06]].map(q => [X + q[0] * w, y + 20 + q[1] * h]), 5), 'oscuro', { som: [-20, -14], den: 0.3 }) }) })
      g.titular(p.tit, 90, 205, { t0: 0.1, clave: 0.7, s: 118 })
    }) }

  { const X = [282, 798], Y = 1120, AT = [[0.45, 0.95, 1.45, 9], [9, 2.85, 3.3, 3.75]], CAE = [[9, 9, 9, 4.3], [1.9, 9, 9, 9]]
    pieza('x-esce-reflector', F, { pal: 'verde-teatro', hold: 5.6, que: 'Un solo reflector para dos setters: trabaja el iluminado y se frena el que quedó a oscuras', tit: 'Funciona|donde *mirás' }, (g, t, p) => {
      const k = va(t, 1.95, 0.75, 'viaje'), xl = mix(X[0], X[1], k), yl = 930, luz = [t < 2.1, t > 2.5], lam = [540, 1400]
      const escena = () => { g.forma(RE(-60, 500, 1200, 640), 'tema', { fija: true, sombra: false }); g.forma(RE(-60, Y, 1200, 900), 'segundo', { fija: true, sombra: false }); X.forEach((x, i) => { const m = i ? -1 : 1, y = Y + 16, bate = luz[i] ? floor(t * 9) % 2 * 16 : 0; g.figura(x - m * 80, y, 640, { rol: 'setter', mira: m, pelo: i ? 'rodete' : 'corto', hace: i ? [[-1, 'sentado'], [2.5, 'escribe']] : [[-1, 'escribe'], [2.15, 'sentado']] })
        g.forma(RE(x + m * 128 - 112, y - 236, 224, 24), 'papel'); for (const s of [-1, 1]) g.forma(RE(x + m * 128 + s * 88 - 11, y - 214, 22, 214), 'papel', S0); g.forma([[x + m * 108, y - 238], [x + m * 176, y - 238], [x + m * 206, y - 346], [x + m * 190, y - 346], [x + m * 164, y - 254], [x + m * 108, y - 254]], 'tinta')
        if (bate) for (let j = 0; j < 3; j++) g.trazo([[x + m * (96 + j * 22), y - 292 - bate], [x + m * (90 + j * 26), y - 326 - bate]], { lw: 6, c: 'papel' }) }) }
      escena(); g.rect(-20, -20, 1120, 1960, 0, 'rgba(12,26,20,.8)')
      const haz = c => c.ellipse(xl, yl, 286, 312, 0, 0, TAU); g.recorta(haz, escena)
      g.poli([[lam[0] - 50, lam[1]], [xl - 286, yl + 40], [xl - 240, yl - 170], [xl + 240, yl - 170], [xl + 286, yl + 40], [lam[0] + 50, lam[1]]], 'rgba(243,235,216,.16)')
      X.forEach((x, i) => AT[i].forEach((a, j) => { const c = CAE[i][j], v = t > a ? { e: 'atendida' } : t > c ? { e: 'perdida' } : { e: 'espera', k: cl(i ? 0.1 + (j ? 0.16 * t * (1 - j * 0.12) : 0.46 * t) : max(0, (t - 2.1) * 0.46)) }; g.ficha(x - 135 + j * 90, 1206, 36, v) }))
      // vos, de espaldas, apuntando la luz
      nuca(g, 330, 1560, 128, { pelo: 'gorra', ropa: 'tinta', r: mix(4, 16, k) }); const r = atan2(yl - lam[1], xl - lam[0]) + PI / 2
      g.dib(lam[0], lam[1] + 40, { r }, () => { g.forma([[-92, -110], [92, -110], [70, 60], [40, 110], [-40, 110], [-70, 60]], 'oscuro'); g.forma(EL(0, -110, 92, 26, 24), 'papel') }); miembro(g, [470, 1800], [520, 1500], 1080, { dobla: 1 })
      g.titular(p.tit, 90, 220, { t0: 2.95, clave: 3.95, s: 138 })
    }) }

  { const X = [215, 540, 865], AL = 780, HX = [0, 1.3, 2.5, 3.4, 3.78, 4.12, 4.5], HI = [0, 1, 2, 0, 1, 2, 1]
    // tres sombreros: (0, 0) = centro de la cabeza, en milésimas de la figura
    const GORRO = [g => g.forma([...EL(0, -14, 112, 110, 16, PI, TAU), [176, -14], [176, 10], [-112, 10]], 'tema'), g => { g.forma([[-34, 0], [-26, -128], [18, -132], [6, 0]], 'papel'); g.forma(EL(-14, 14, 36, 44, 18), 'papel'); g.forma(EL(-14, 14, 17, 22, 14), 'oscuro', S0); g.trazo(curva([[-6, 54], [34, 92], [112, 74]], 8), { lw: 10, c: 'tinta' }); g.forma(EL(114, 72, 15, 13, 12), 'tinta', S0) }, g => { g.forma([[-112, -34], [-96, -150], [100, -150], [116, -34]], 'claro'); g.forma([[-118, -58], [170, -58], [176, -24], [-118, -24]], 'oscuro') }]
    pieza('x-esce-tres-papeles', F, { pal: 'verde-teatro', hold: 6, que: 'Corrés de una marca a otra cambiándote el sombrero para contestarte a vos mismo', tit: 'Dueño, setter|y *cadete' }, (g, t, p) => {
      let j = 0; HX.forEach((h, i) => { if (t >= h + (i ? 0.16 : 0)) j = i }); const fin = t >= HX[6] + 0.3, puesto = HI[j], d = 0.36
      g.tablas(PISO); g.forma(RE(80, 520, 920, 44), 'segundo'); X.forEach((x, i) => { g.forma(CAP([x, 540], [x, 604], 14, 12), 'tinta'); if (puesto !== i && !fin) g.dib(x, 724, { s: AL / 1000 }, () => GORRO[i](g)); g.forma(EL(x, PISO + 64, 118, 26, 30), i === puesto && !fin ? 'tema' : 'papel') })
      const f = corre(g, t, HX.map((h, i) => [h, X[HI[i]]]), PISO + 70, AL, { rol: 'vos', pelo: 'corto', tonoPelo: 'oscuro', mira: fin ? 1 : [1, -1, -1][puesto], pose: fin ? 'hombros' : ['senala', floor(t * 3) % 2 ? 'habla' : 'habla2', 'carga'][puesto], lleva: puesto === 2 && !fin ? () => g.objeto('caja', 60, -40, { s: 300, k: 0 }) : null }, d)
      const v = sigue(t + 0.04, HX.map((h, i) => [h, X[HI[i]]]), d)[0] - f.x, m = abs(v) > 2.5 ? Math.sign(v) : fin ? 1 : [1, -1, -1][puesto], pila = fin ? [1, 0, 2] : [puesto]
      pila.forEach((i, n) => { const k = fin ? va(t, HX[6] + 0.3 + n * 0.22, 0.16, 'in2') : 1; if (k > 0 && (k < 1 || n === 0 || t > HX[6] + 0.3 + n * 0.22)) g.en(f.cabeza[0], f.cabeza[1] - (1 - k) * 260 - (n === 1 ? 26 : n === 2 ? 96 : 0) * 0.7, { sx: m }, () => g.dib(0, 0, { s: AL / 1000 }, () => GORRO[i](g))) })
      g.titular(p.tit, 90, 220, { t0: 0.2, paso: 1.2, clave: 2.75, s: 132 })
    }) }

  { const P = [[200, PISO + 50, 860], [540, 1190, 640], [880, PISO + 50, 860]], MA = [[398, 958], [687, 742], [682, 958]], T = [0.45, 1.2, 1.85, 2.42, 2.92], DE = [0, 1, 2, 0, 1], VU = 0.42
    pieza('x-esce-papa-caliente', F, { pal: 'rojo-teatro', hold: 5.6, que: 'Tres setters se pasan una ficha apenas la tocan; con cada pase se vacía un cuarto', tit: '“Ese no era|*mío”' }, (g, t, p) => {
      let n = -1; T.forEach((a, i) => { if (t >= a) n = i }); const u = n < 0 ? 0 : (t - T[n]) / VU, cae = t >= T[4], quien = n < 0 ? 0 : u < 1 ? DE[n] : (DE[n] + 1) % 3, sig = (quien + 1) % 3
      g.tablas(PISO - 60); g.forma(RE(350, 1190, 380, 330), 'claro', { som: [0, -24] })
      ;[1, 0, 2].forEach(i => { const [x, y, al] = P[i], tiene = !cae && quien === i && (n < 0 || u >= 1), tiro = !cae && n >= 0 && u < 1 && DE[n] === i, viene = !cae && n >= 0 && u < 1 && (DE[n] + 1) % 3 === i, mira = i === 0 ? 1 : i === 2 ? -1 : cae ? -1 : sig === 1 || quien === 0 ? -1 : 1
        g.figura(x, y, al, { rol: 'setter', mira, pelo: ['corto', 'rodete', 'rulos'][i], ropa: ['papel', 'segundo', 'papel'][i], pose: t > T[4] + 0.75 ? 'hombros' : tiro ? 'golpea' : tiene || viene ? 'carga' : 'parado' }) })
      const k = min(1, max(0, n + (u >= 1 ? 1 : 0)) * 0.25)
      if (!cae) { const a = MA[quien], b = MA[n < 0 ? 0 : (DE[n] + 1) % 3], z = n >= 0 && u < 1 ? u : 1, A = n >= 0 && u < 1 ? MA[DE[n]] : a; g.ficha(mix(A[0], b[0], z), mix(A[1], b[1], z) - 470 * 4 * z * (1 - z), 62, { e: 'espera', k, r: n >= 0 && u < 1 ? u * 3 : 0 }) }
      else { const v = t - T[4], Y = 1610, h = v < 0.5 ? mix(742, Y, (v / 0.5) ** 2) : Y - 90 * abs(sin(min(1, (v - 0.5) / 0.35) * PI)), x = mix(687, 540, min(1, v / 0.85)); v < 0.5 ? g.ficha(x, h, 62, { e: 'espera', k: 0.97 }) : hueca(g, x, h, 62) }
      g.telon({ an: 60 }); g.titular(p.tit, 540, 290, { a: 'c', t0: 3.85, clave: 4.35, s: 126, an: 820 })
    }) }

  { const X = [150, 410, 670, 930], T = [1.5, 2.85, 4.1]
    pieza('x-esce-telefono-roto', F, { pal: 'verde-teatro', hold: 6.4, que: 'El mensaje pasa por cuatro personas; en cada pase el cartel se da vuelta con una palabra cambiada', m: ['Preguntale|qué busca', 'Preguntale|qué hace', 'Contale|qué hacemos', 'Pasale|el *precio'] }, (g, t, p) => {
      const n = T.filter(a => t >= a + 0.21).length, i = T.findLastIndex(a => t >= a), u = i < 0 ? 1 : cl((t - T[i]) / 0.42), sx = max(0.04, abs(cos(u * PI))), x = X[0] + (i < 0 ? 0 : sigue(t, [[0, 0], ...T.map((a, j) => [a, (j + 1) * 260])], 0.42)[0])
      g.tablas(PISO)
      X.forEach((X0, j) => g.figura(X0, PISO + 60 + (j % 2) * 24, 730, { rol: j ? 'setter' : 'vos', mira: 1, pelo: [null, 'corto', 'rodete', 'rulos'][j], ropa: j === 2 ? 'segundo' : undefined, hace: [[-1, 'parado'], ...(j ? [[T[j - 1] - 0.35, 'telefono']] : []), ...(j < 3 ? [[j ? T[j - 1] + 0.5 : 0, 'habla'], [T[j] + 0.4, 'parado']] : [])] }))
      const y = 500 - 60 * sin(u * PI)
      if (sx > 0.8) g.forma([[x - 46, y + 200], [x + 46, y + 200], [x + 30, 796]], 'papel'); g.en(540, y, { sx }, () => { g.forma(RE(-450, -225, 900, 450), 'papel', { fija: true }); g.titular(p.m[min(n, p.m.length - 1)], -392, -70, { s: 124, an: 790, quieto: true, c: TINTA }) })
    }) }

  // mano abierta con la muñeca abajo. ab: cuánto abre los dedos · mov: fase del tecleo
  nuevo('11-palma', { w: 300, h: 460, p: { palma: [0, 60] }, dib(g, o) { const f = o.mov ?? 0, A = [-32, -11, 9, 30], L = [150, 182, 172, 132]; g.forma(CAP([0, 120], [0, o.largo || 560], 58, 80), o.tono || 'segundo', S0); A.forEach((a, i) => { const q = (a * (o.ab ?? 1) + 7 * sin(f + i * 1.7)) * G, x = -54 + i * 36, l = L[i] * (0.86 + 0.14 * cos(f * 1.3 + i * 2.1)); g.forma(CAP([x, 10], [x + sin(q) * l, -cos(q) * l], 23, 18), o.tono || 'segundo', { ...S0, sem: i }) }); g.forma(CAP([52, 110], [142 + 10 * sin(f), 20], 28, 20), o.tono || 'segundo', S0); g.forma(RR(-80, -20, 160, 190, 50), o.tono || 'segundo', S0) } })
  { // las dos manos y el papel: lo mismo hace la sombra y lo que se ve
    const manos = (g, f, solas) => { for (const s of [-1, 1]) g.objeto('11-palma', s * 196, 40, { s: 270, r: s * -20, ab: 1.35, largo: 1300, mov: f + s, espejo: s > 0 }); if (solas) return; g.forma([[-104, -178], [70, -178], [104, -140], [104, 150], [-104, 150]], 'papel', { som: [-14, -10], den: 0.2 }); if (!g._neg) for (let i = 0; i < 5; i++) g.trazo([[-70, -110 + i * 48], [mix(20, 70, rnd(i, 3)), -110 + i * 48]], { lw: 7, c: g.P.mu, fija: true }) }
    pieza('x-esce-sombra-grande', F, { pal: 'verde-teatro', hold: 5.8, que: 'Una sombra enorme con muchos brazos trabaja en la tela; se corre la luz y eran dos manos y un papel', tit: 'Desde acá|parecía *mucho' }, (g, t, p) => {
      const k = va(t, 1.9, 1.5, 'viaje'), f = paso(t, 12) * mix(9, 5, k), yl = mix(1440, 1700, k)
      g.camara([[0, 540, 728, 2], [1.9, 540, 960, 1, 1.5, 'viaje']], () => {
        g.tablas(1560); g.recorta(c => c.rect(110, 480, 860, 620), () => { g.tela(); g.sombras(mix(0.7, 0.1, k), () => g.dib(540, mix(820, 850, k), { s: mix(0.86, 0.6, k) }, () => { manos(g, f); if (k < 0.97) for (const s of [-1, 1]) g.dib(0, 0, { r: s * (1 - k) * (0.95 + 0.12 * sin(f * 0.7 + s)), s: 1 }, () => manos(g, f * 1.3 + s, true)) })) })
        for (const q of [RE(80, 440, 920, 44), RE(80, 1096, 920, 44), RE(80, 440, 38, 700), RE(962, 440, 38, 700)]) g.forma(q, 'segundo', S0); for (const x of [120, 924]) g.forma(RE(x, 1130, 36, 460), 'segundo')
        g.poli([[500, yl - 60], [330, 1270], [750, 1270], [580, yl - 60]], 'rgba(243,235,216,.17)')
        g.dib(540, 1345, { s: 0.62 }, () => manos(g, f)); g.dib(540, yl, { s: 0.8 }, () => { g.forma(RE(-50, 0, 100, 420), 'tinta'); g.forma([[-104, -80], [104, -80], [62, 40], [-62, 40]], 'oscuro', { som: [-24, 0] }); g.forma(RE(-70, 34, 140, 26), 'claro', S0); g.forma(EL(0, 130, 22, 30, 16), 'papel', S0); g.forma(EL(0, -80, 104, 26, 28), 'papel') }) })
      g.titular(p.tit, 90, 215, { t0: 3.35, clave: 4.05, s: 134 })
    }) }

  pieza('x-esce-funcion', F, { pal: 'rojo-teatro', hold: 5.8, que: 'El público espera, sube el telón y en el escenario todavía están armando el decorado', tit: 'Abrimos|a las *9' }, (g, t, p) => {
    const k = va(t, 1.75, 1, 'mesa'), w = t - 2.95, ven = w > 0
    g.forma(RE(-20, 40, 1120, 1240), 'oscuro', { sombra: false, fija: true }); g.tablas(1130)
    if (k > 0.02) {
      g.objeto('reloj', 806, 420, { s: 220, hora: 9.67 }); g.trazo([[806, 200], [806, 312]], { lw: 6, c: 'papel' })
      g.dib(330, 700, { r: (-9 + (ven ? 0 : 1.6 * sin(t * 6))) * G }, () => { g.forma([[-180, 330], [-180, -170], [0, -300], [180, -170], [180, 330]], 'claro', { som: [-20, 0] }); g.forma(RE(-110, -90, 100, 120), 'oscuro', S0); g.forma(RE(30, 60, 100, 270), 'tema', S0) })
      g.objeto('caja', 860, 1106, { s: 230, k: 0.6, r: -3 }); g.objeto('caja', 560, 1140, { s: 180, k: 0.3, r: 4 })
      g.figura(520, 1170, 520, { rol: 'setter', mira: -1, hace: [[-1, 'senala'], [3.05, 'hombros']] }); g.figura(740, 1150, 500, { rol: 'setter', mira: ven ? -1 : 1, pelo: 'rulos', hace: [[-1, 'carga'], [3.3, 'saluda', false]], lleva: () => ven || g.objeto('caja', 90, 0, { s: 320 }) })
      g.figura(160, 1200, 540, { rol: 'setter', mira: 1, pelo: 'rodete', hace: [[-1, 'golpea'], [3.15, 'parado']] }) }
    // el telón con el horario pintado
    if (k < 1) g.en(0, -1080 * k, {}, () => { for (let i = 0; i < 9; i++) g.forma([[i * 122 - 14, 100], [i * 122 + 118, 100], [i * 122 + 118 + 6 * sin(t * 2 + i), 1190], [i * 122 + 50, 1212], [i * 122 - 14 + 6 * sin(t * 2 + i), 1190]], i % 2 ? 'claro' : 'tema', { fija: true, sem: i }); g.forma(RE(150, 430, 780, 440), 'papel', { fija: true }); g.titular(p.tit, 540, 565, { a: 'c', s: 170, an: 680, t0: 0.05, clave: 0.7, c: TINTA }) })
    ;[[130, 1420, 'largo', 'claro'], [400, 1400, 'corto', 'papel'], [690, 1425, 'rodete', 'segundo'], [960, 1400, 'rulos', 'claro']].forEach(([x, y, pelo, ropa], i) => nuca(g, x, y + 5 * sin(t * 2 + i * 2), 84, { pelo, ropa, r: 3 * sin(t * 1.4 + i) }))
    ;[[265, 1650, 'rulos', 'papel'], [545, 1670, 'largo', 'segundo'], [830, 1650, 'corto', 'papel']].forEach(([x, y, pelo, ropa], i) => { const m = miembro(g, [x + 130, y + 110], [x + 26, y - 150], 900, { tono: ropa, dobla: 1 }); g.ficha(m[0] - 20, m[1] - 62, 58, { e: 'espera', k: cl(t * 0.14 + i * 0.06) }); nuca(g, x, y, 104, { pelo, ropa, r: 4 * sin(t * 1.7 + i * 2) }) })
    g.telon({ an: 60 })
  })

  { const XA = [330, 540, 750], XB = [262, 444, 626, 808], SALTO = 1.6
    pieza('x-esce-piramide', F, { pal: 'verde-teatro', hold: 5.6, que: 'Una pirámide de setters al revés, con vos abajo; se suma uno más y te ceden las rodillas', a: 'Sumás|otro', b: 'Cargás|*vos' }, (g, t, p) => {
      const u = max(0, t - 2.2), b = u ? 62 * (1 - exp(-u * 9) * cos(u * 15)) + (u > 0.8 ? 3 * sin(t * 34) : 0) : 0, Y1 = 872 + b, Y2 = 566 + b, inc = u ? 1.4 * (1 - exp(-u * 8)) * G : 0, AL = 640
      // arranca en los de arriba, tranquilos; al abrir se ve quién los sostiene
      g.camara([[0, 540, 520, 1.62], [0.45, 540, 960, 1, 1.15, 'viaje']], () => {
      g.tablas(PISO); g.forma(EL(540, PISO + 34, 250, 40, 40), 'papel', { sem: 3 })
      const x = 540, yp = PISO + 34, cad = [x, yp - 0.43 * AL + b], hom = [x, yp - 0.72 * AL + b]
      // las piernas quedan plantadas y las rodillas se abren; el torso baja con el peso
      for (const s of [-1, 1]) { miembro(g, [cad[0] + s * 24, cad[1]], [x + s * 74, yp - 16], AL, { pierna: true, tono: 'segundo', dobla: -s }); g.forma(RE(x + s * 74 - 42 + (s > 0 ? 8 : -8), yp - 22, 84, 32), 'tinta', S0) }
      g.recorta(c => c.rect(0, 0, 1080, cad[1] + 24), () => g.figura(x, yp + b, AL, { rol: 'vos', mira: 1 }))
      g.en(540, Y1, { r: inc }, () => { g.forma(RE(-230, 0, 460, 28), 'segundo') })
      for (const s of [-1, 1]) miembro(g, [hom[0] + s * 20, hom[1]], [x + s * 104, Y1 + 34], AL, { dobla: s })
      ;[-1, 1].forEach((s, i) => { const X = 540 + s * 140, y = Y1 + s * 140 * inc; g.figura(X, y, 300, { rol: 'setter', mira: -s, pelo: i ? 'rodete' : 'rulos' }); for (const z of [-1, 1]) miembro(g, [X + z * 12, y - 212], [X + z * 46, Y2 + 28 + s * 140 * inc], 300, { tono: 'papel', dobla: z }) })
      g.en(540, Y2, { r: inc }, () => g.forma(RE(-370, 0, 740, 26), 'segundo'))
      const jun = va(t, SALTO + 0.25, 0.4, 'sua'); XA.forEach((X, i) => { const q = mix(X, XB[i], jun); g.figura(q, Y2 + (q - 540) * inc, 280, { rol: 'setter', mira: i % 2 ? -1 : 1, pelo: ['corto', 'largo', 'rulos'][i], ropa: i === 1 ? 'segundo' : 'papel', hace: [[-1, 'parado'], [2.2 + i * 0.05, 'hombros'], [2.9, 'parado']] }) })
      const v = cl((t - SALTO) / 0.6); if (t < SALTO) g.figura(1200, PISO + 30, 280, { rol: 'setter', hace: [[0.55, 'camina', -230, 0.8]] }); else g.figura(mix(970, XB[3], v), mix(PISO + 30, Y2 + (XB[3] - 540) * inc, v) - 190 * 4 * v * (1 - v), 280, { rol: 'setter', mira: -1, pose: v < 1 ? 'carga' : 'parado' })
      }, { acerca: 0.004 })
      g.titular(p.a, 70, 1130, { s: 88, an: 320, t0: 2.6 }); g.titular(p.b, 712, 1130, { s: 88, an: 316, t0: 3.3, clave: 3.95 })
    }) }

  // ── Expediente ──
  pieza('x-esce-informe', F, { pal: 'petroleo-mesa', hold: 6.2, que: 'El informe viene impecable; al bajar al margen hay una pregunta en lápiz que quedó sin respuesta', tit: 'Informe del viernes', R: ['Semana: bien', 'Agendas: bien', 'Seguimientos: bien'], nota: 'motivo de los no:' }, (g, t, p) => {
    g.camara([[0, 540, 800, 1.1], [1.75, 500, 1432, 1.95, 1.6, 'mesa']], () => {
      g.plano(0.86, () => g.con('cartulina', () => g.objeto('carpeta', 640, 1350, { s: 980, r: 8 })))
      const y = 1300, L0 = 284, L1 = 704, ly = 1430, u = t - 4.05
      g.documento(540, 910, 860, 1240, { r: 0, tit: p.tit, R: p.R, s: 84, lh: 126 })
      const zn = g.entra(p.nota, 420, 80, { f: 'h', w: 700 }), w = g.mide(p.nota, { f: 'h', w: 700, s: zn }); g.escribe(p.nota, L0, y, { t0: 2.55, cps: 15, s: zn, c: '#5d6562' }); const kl = va(t, 3.72, 0.3, 'sua'); g.trazo([[L0, ly], [L1, ly]], { k: kl, lw: 5, c: '#5d6562' })
      // el lápiz escribe, traza el renglón y se queda golpeando donde iría la respuesta
      const n = cl((t - 2.55) * 15 / p.nota.length), P = t < 3.72 ? [L0 + w * n, y + 26 - abs(sin(t * 24)) * 16 * (n > 0 && n < 1)] : u < 0 ? [mix(L0, L1, kl), ly] : [mix(L1, L0 + 60, va(u, 0, 0.35, 'sua')), ly - 40 + (u > 0.5 && u < 1.3 ? 32 * max(0, sin((u - 0.5) * 15.7)) : 0)], sale = va(t, 2.1, 0.4, 'borde'), an = 47 * G
      if (sale > 0) g.con('cartulina', () => g.objeto('lapiz', P[0] + cos(an) * 210 + (1 - sale) * 500, P[1] + sin(an) * 210 + (1 - sale) * 500, { s: 420, r: 47 }))
    }, { acerca: 0.006 })
  })

  { const T = [-1, 0.8, 1.65, 2.5], Y = [400, 560, 1190]
    pieza('x-esce-pendiente', F, { pal: 'rojo-mesa', hold: 5.9, que: 'Cuatro minutas caen una sobre otra: cambia todo menos un renglón, siempre en el mismo lugar', tit: 'Reunión', f: ['3 de marzo', '10 de marzo', '17 de marzo', '24 de marzo'], r: 'Pendiente: contestar los', v: 'viejos' }, (g, t, p) => {
      g.camara([[0, 540, 900, 1.02], [3.35, 540, 1060, 1.12, 1.2, 'viaje']], () => {
        const baja = va(t, 3.3, 0.5, 'sua'); T.forEach((a, i) => { if (t < a || (i < 3 && t > T[i + 1] + 0.4)) return; const k = va(t, a, 0.26, 'in2'), s = 1 + 0.42 * (1 - k), o = i === 3 ? 1 - 0.78 * baja : 1
          if (k < 1) g.rect(110 + 60 * (1 - k), 300 + 90 * (1 - k), 860, 1220, 0, `rgba(38,36,24,${0.28 * k})`)
          g.dib(540 + (1 - k) * [0, 260, -260, 220][i], 910 - (1 - k) * 700, { s, r: (1 - k) * [0, 9, -8, 7][i] * G }, () => { g.pliego(0, 0, 860, 1220, { sem: i }, () => { g.c.translate(-110, -300)
            g.txt(p.tit, 180, Y[0], { s: 118, f: 'k', w: 700, a: 'i', c: TINTA, o }); g.txt(p.f[i], 180, Y[1] - 24, { s: 84, f: 'n', w: 700, a: 'i', c: g.P.ac, o })
            for (let j = 0; j < 7; j++) if (j !== 5 || i % 2) { const y = j < 5 ? 660 + j * 84 : 1330 + (j - 5) * 80; g.rect(180, y - 12, 720 * (0.42 + 0.55 * rnd(j + i * 9, 6)), 24, 0, `rgba(29,36,33,${0.2 * o})`) }
            const z = g.entra(p.r + ' ' + p.v, 700, 76, { f: 'n', w: 700 }), st = { f: 'n', w: 700, s: z, a: 'i', c: TINTA }, w = g.mide(p.r + ' ', st), wv = g.mide(p.v, st); if (i === 3) g.con('lamina', () => g.resalta(180 + w - 10, Y[2] + 6, wv + 20, z * 0.9, va(paso(t, 12), 3.7, 0.4, 'sua'))); g.txt(p.r + ' ' + p.v, 180, Y[2], st) }) }) }) }, { acerca: 0.004 })
    }) }

  // ── Noche ──
  { const D = [[260, 700, 1], [700, 1080, 1.55], [260, 1460, 2.15]]
    pieza('x-esce-viernes', F, { pal: 'noche', hold: 5.8, que: 'La oficina se apaga lámpara por lámpara y en la oscuridad un teléfono sigue sonando', tit: 'viernes, 18:01' }, (g, t, p) => {
      const M = [D[2][0] + 14, D[2][1] - 232 - 78]
      g.camara([[0, 540, 960, 1], [2.75, M[0] + 40, M[1] + 60, 1.9, 1.5, 'viaje']], () => {
        // cada puesto: silla corrida, escritorio, pantalla y flexo; la luz del flexo es lo que se corta
        D.forEach(([x, y, off], i) => { const L = t < off && !(t > off - 0.14 && t < off - 0.07), m = i % 2 ? -1 : 1, X = u => x + 60 + m * u, yt = y - 234
          g.en(0, 0, { o: L ? 1 : 0.15 * (1 - (i < 2 ? 0.75 : 0) * va(t, 2.9, 0.6)) }, () => { g.objeto('silla', X(300), y - 128, { s: 130 }); g.objeto('escritorio', X(0), y - 116, { s: 470, espejo: m < 0 })
            g.forma(RE(X(92) - 82, yt - 144, 164, 112), L ? 'tema' : 'papel', { sem: i }); g.forma(RE(X(92) - 14, yt - 32, 28, 30), 'papel')
            g.forma(EL(X(-196), yt - 8, 40, 11, 16), 'papel'); g.trazo([[X(-196), yt - 14], [X(-226), yt - 124], [X(-150), yt - 206]], { lw: 9 }); g.forma([[X(-166), yt - 226], [X(-124), yt - 196], [X(-84), yt - 128], [X(-190), yt - 170]], L ? 'tinta' : 'papel')
            if (L) g.trama([[X(-184), yt - 160], [X(-90), yt - 122], [X(-20), yt - 4], [X(-190), yt - 4]], { rayas: true, den: 0.2 }); g.trazo([[X(-250), y + 4], [X(390), y + 4]], { lw: 7 }) }) })
        // el teléfono: lo único vivo
        const c = (t + 0.25) % 0.95, suena = c < 0.5, r = suena ? 4 * sin(t * 70) : 0; g.objeto('11-movil', M[0], M[1], { s: 84, r }); g.ficha(M[0], M[1] - 6, 24, { e: 'llena' })
        if (suena) { const q = floor(c * 12) / 6; for (const s of [-1, 1]) for (let j = -1; j < 2; j++) { const a = j * 0.5, r0 = 74 + q * 34, r1 = r0 + 34; g.trazo([[M[0] + s * cos(a) * r0, M[1] + sin(a) * r0], [M[0] + s * cos(a) * r1, M[1] + sin(a) * r1]], { lw: 8 }) } } })
      g.tiza(p.tit, 540, 330, { t0: 3.5, s: 190, cada: 0.07 })
    }) }

  // ── Cartulina sobre la persona ──
  { const T = [0.35, 1.35, 2.05, 2.5, 2.8], Y = [1136, 1224, 1311, 1397, 1482], S = [[136, 1210, 1.75], [296, 1320, 2.3], [146, 1420, 2.95]]
    pieza('x-esce-grupo', F, { pal: 'verde', sobre: true, hold: 4.8, que: 'Tus mensajes caen cada vez más seguidos del mismo lado; del otro no queda nadie', tit: 'grupo setters', m: ['¿contestaste?', '¿y a Leo?', '¿hola?', '¿lo viste?', '¿alguien?'] }, (g, t, p) => {
      g.tira(p.tit, 540, 232, { t0: 0, tf: 4.55, s: 104 })
      S.forEach(([x, y, off], i) => t < 4.55 && g.setter(x, y, 118, t < off ? { r: [-5, 4, -3][i] } : { vacio: true, r: [-5, 4, -3][i] }))
      p.m.forEach((s, i) => { const w = g.mide(s, { f: 'k', w: 700, s: 70 }) + 76, x = 1010 - w / 2; g.recorte(x, Y[i % 5], { t0: T[i % 5], tf: 4.55, r: [-2, 1.5, -1, 2.5, -2][i % 5] }, () => { g.forma([[-w / 2, -44], [w / 2, -44], [w / 2, 26], [w / 2 + 24, 58], [w / 2 - 44, 46], [-w / 2, 46]], i % 2 ? 'segundo' : 'papel', { sem: i }); g.txt(s, 0, 0, { s: 70, f: 'k', w: 700, c: TINTA }) }) })
    }) }

  nuevo('11-silbato', { w: 460, h: 300, p: { ranura: [-30, -70], boca: [230, -60] }, dib(g) { g.forma(EL(-200, 60, 34, 34, 18), null, { lw: 12, c: CREMA }); g.forma([...EL(-70, 30, 120, 120, 30, 0.35, PI * 1.5), [230, -90], [230, -14], [44, -4]], 'tema', { som: [-24, -20] }); g.forma([[-40, -92], [30, -92], [6, -34], [-30, -34]], 'tinta', S0); g.forma(EL(-70, 36, 48, 48, 22), 'claro', S0) } })
  { const X = [420, 620, 820], S = 150, Y = 1478
    pieza('x-esce-silbato', F, { pal: 'verde', sobre: true, hold: 4.9, que: 'Suena el silbato y los tres se enderezan; se calla y se van recostando uno sobre otro', a: 'si no mirás', b: 'no pasa' }, (g, t, p) => {
      const on = (t > 0.55 && t < 1.35) || (t > 2.45 && t < 3.05), fin = 4.65
      g.recorte(540, Y + 14, { t0: 0, tf: fin, modo: 'seca' }, () => g.forma(RE(-250, -12, 700, 26), 'segundo'))
      // recto en 0,12 s cuando suena; cae despacio, de a uno, cuando se calla
      X.forEach((x, i) => { if (t >= fin) return; const q = paso(t, 12), k = max(0, 1 - va(q, 0.55 + i * 0.06, 0.12) + va(q, 1.5 + (2 - i) * 0.2, 0.32, 'in2') - va(q, 2.45 + i * 0.06, 0.12) + va(q, 3.2 + (2 - i) * 0.2, 0.32, 'in2')), a = k * [33, 33, 33][i] * G; g.en(x + S / 2 + k * [34, -8, -50][i], Y, { r: a }, () => g.setter(-S / 2, -S / 2, S)) })
      g.recorte(270, 1210, { t0: 0.1, tf: fin, r: on ? -12 + 3 * sin(t * 50) : -4 }, () => { const b = g.objeto('11-silbato', 0, 0, { s: 330 }); if (on) for (let j = 0; j < 4; j++) { const a = -PI / 2 + (j - 1.5) * 0.42, r0 = 40 + (floor(t * 8 + j) % 2) * 22; g.linea([[b.p.ranura[0] + cos(a) * r0, b.p.ranura[1] + sin(a) * r0], [b.p.ranura[0] + cos(a) * (r0 + 62), b.p.ranura[1] + sin(a) * (r0 + 62)]], CREMA, 13) } })
      g.tira(p.a, 540, 232, { t0: 1.6, tf: 3.25, s: 112 }); g.tira(p.b, 540, 232, { t0: 3.25, tf: fin, s: 124, tono: 'tema' })
    }) }

  { const YR = [1180, 1300, 1420], BX = 610
    pieza('x-esce-lista', F, { pal: 'verde', sobre: true, hold: 5.2, que: 'Pasás lista: tildás a dos y el lápiz se queda en el aire frente al tercero', n: ['Bruno', 'Cami', 'Tomi'], a: '¿Tomi?' }, (g, t, p) => {
      const fin = 4.95, K = [[0, 1100, 1120], [0.65, BX - 30, YR[0] + 4], [1.6, BX - 30, YR[1] + 4], [2.45, BX + 34, YR[2] - 30]], q = paso(t, 24), [x, y] = sigue(q, K, 0.34, 'sua'), T = [1.02, 1.97], tild = (i, k) => V9.punto([[BX - 34, YR[i] + 2], [BX - 8, YR[i] + 32], [BX + 44, YR[i] - 42]], k)
      g.recorte(390, 1300, { t0: 0, tf: fin, r: -2 }, () => { g.forma(RE(-300, -205, 600, 410), 'papel'); p.n.forEach((s, i) => { const Y = YR[i] - 1300; g.txt(s, -256, Y, { s: g.entra(s, 380, 92, { f: 'k', w: 700 }), f: 'k', w: 700, a: 'i', c: TINTA }); g.forma(RE(BX - 390 - 40, Y - 40, 80, 80), null, { lw: 7 }); if (i < 2) g.trazo([[-34, 2], [-8, 32], [44, -42]].map(v => [v[0] + BX - 390, v[1] + Y]), { k: cl((q - T[i]) / 0.28), lw: 20, pincel: true, c: 'tema' }) }) })
      const j = T.findIndex(a => q >= a && q < a + 0.3), P = j < 0 ? [x, y] : tild(j, cl((q - T[j]) / 0.28)), golpe = t > 3.35 && t < 4.15 ? 20 * max(0, sin((t - 3.35) * 15.7)) : 0, an = -30 * G, c = [P[0] + cos(an) * 160, P[1] + sin(an) * 160 + golpe]
      if (t > 0.3 && t < fin) g.con('cartulina', () => { const o = { s: 560, agarra: true, r: 6 }; g.objeto('mano', c[0] + 200, c[1] + 34, { ...o, capa: 'atras' }); g.objeto('lapiz', c[0], c[1], { s: 320, r: -30 }); g.objeto('mano', c[0] + 200, c[1] + 34, { ...o, capa: 'delante' }) })
      g.tira(p.a, 540, 232, { t0: 3.1, tf: fin, s: 128 })
    }) }

  { const W1 = 226, H1 = 188, X0 = 72, Y0 = 1194, cel = i => [X0 + (i % 4) * (W1 + 12) + W1 / 2, Y0 + (i > 3 ? H1 + 14 : 0)], TP = [[1.35, 2.5, 0], [1.95, 0.5, 1], [2.45, 0.5, 0], [2.85, 2, 1]]
    pieza('x-esce-semana-tapada', F, { pal: 'verde', sobre: true, hold: 5.4, que: 'Tu semana en papelitos; los cartones de revisar chats la van tapando y queda el domingo a la noche', a: 'tu semana', b: 'lo que te queda', dias: ['grabar', 'gym', 'guion', 'dormir', 'salir', 'familia', 'domingo'], n: 'noche', c: 'revisar chats', d: 'chats' }, (g, t, p) => {
      const fin = 5.15, st = { f: 'n', w: 800, c: TINTA }
      p.dias.slice(0, 7).forEach((s, i) => { const [x, y] = cel(i), ult = i === 6, w = ult ? W1 * 2 + 12 : W1; g.recorte(ult ? x + W1 / 2 + 6 : x, y, { t0: i * 0.07, tf: fin, r: [-2, 1.5, -1, 2, 1, -2, 0.5][i] }, () => { g.forma(RE(-w / 2, -H1 / 2, w, H1), i % 2 ? 'segundo' : 'papel', { sem: i }); g.txt(s, ult ? -w / 4 : 0, 0, { ...st, s: g.entra(s, W1 - 30, 76, st) }); if (ult) { g.trazo([[4, -H1 / 2 + 24], [4, H1 / 2 - 24]], { lw: 5, dash: [12, 12] }); g.txt(p.n, w / 4, 0, { ...st, s: g.entra(p.n, W1 - 30, 76, st) }) } }) })
      TP.forEach(([a, c, f], i) => { const ch = i === 3, w = ch ? W1 + 14 : W1 * 2 + 30; g.recorte(X0 + c * (W1 + 12) + W1 / 2, Y0 + f * (H1 + 14) + [4, -4, 2, 0][i], { t0: a, tf: fin, r: [2.5, -3, -2, 3][i], modo: 'gira' }, () => { g.forma(RE(-w / 2, -H1 / 2 - 6, w, H1 + 12), 'tema', { sem: i + 20, som: [0, -16], den: 0.25 }); const s = ch ? p.d : p.c; g.txt(s, 0, 0, { ...st, c: CREMA, s: g.entra(s, w - 50, 84, st) }) }) })
      g.tira(p.a, 540, 232, { t0: 0, tf: 3.5, s: 116 }); g.tira(p.b, 540, 232, { t0: 3.5, tf: fin, s: 104, tono: 'tema' })
    }) }
}
