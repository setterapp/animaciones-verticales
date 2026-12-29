// Familia 19 · Escalas y comparaciones: dos o tres versiones a la vez, o un tamaño al lado de otro. Cambia una sola variable
{ const { pieza, familia, nuevo, va, mix, cl, rnd, col, vida, paso, curva, punto, parcial, pRect, pRedondo, pElipse, pCapsula, pSuave, TINTA, CREMA } = V9, { sin, cos, min, max, floor, abs, exp, log, PI } = Math, F = 'escala'
  familia(F, 'Escalas y comparaciones', 'La misma cosa en dos o tres versiones a la vez, o un tamaño puesto al lado de otro.')

  // ── 1 · el mismo lead dos veces: al de arriba le mandan un folleto, al de abajo una pregunta
  pieza('x-esca-primera-frase', F, { pal: 'rojo-plano', hold: 5.6, que: 'El mismo lead dos veces, vaciándose igual; el folleto no lo frena, la pregunta sí', a: 'Te paso|info', b: '¿Qué estás|*buscando?' }, (g, t, p) => {
    const T = 0.95, vac = u => cl((u - 0.15) / 4.1)
    g.trazo([[90, 900], [990, 900]], { t0: -0.3, d: 0.7, lw: 6 })
    for (const i of [0, 1]) { const y = i ? 1230 : 555, k = va(t, T, 0.5, 'borde'), x = mix(1200, 520, k), toque = t > T + 0.42 && t < T + 0.6 ? sin((t - T - 0.42) / 0.18 * PI) : 0
      const kv = i ? min(vac(t), vac(T + 0.5)) * (1 - va(t, T + 1.1, 0.55, 'sua')) : vac(t)
      g.ficha(285 - toque * 14, y, 185, kv >= 1 ? { e: 'perdida' } : kv <= 0.002 ? {} : { e: 'espera', k: kv })
      if (k > 0) { g.forma([[x, y - 215], [x + 490, y - 215], [x + 490, y + 215], [x, y + 215], [x, y + 40], [x - 44, y], [x, y - 40]], i ? 'papel' : 'segundo', { sem: i })
        g.titular(i ? p.b : p.a, x + 40, y + (i ? -50 : -130), { an: 410, s: 88, quieto: true })
        if (!i) for (let j = 0; j < 4; j++) g.trazo([[x + 42, y + 48 + j * 44], [x + [440, 400, 430, 250][j], y + 48 + j * 44]], { t0: T + 0.6 + j * 0.42, d: 0.4, lw: 11, c: g.P.mu, fija: true }) } }
  })

  // ── 2 · diez charlas, cien charlas: de un lado se copian setters, del otro sigue habiendo uno
  { const S = [[290, 970]]; for (let i = 0; i < 9; i++) S.push([290 + (i % 3 - 1) * 146, 1116 + floor(i / 3) * 146])
    pieza('x-esca-por-diez', F, { pal: 'verde-plano', hold: 5.6, que: 'Diez charlas y un setter; con cien hay diez setters, y al lado el destello sigue siendo uno', a: '10 *charlas', b: '100 *charlas' }, (g, t, p) => {
      const tj = j => j ? 1.45 + (j - 1) * 0.23 : -1
      g.trazo([[540, 440], [540, 1500]], { t0: -0.3, d: 0.7, lw: 5 })
      for (const x of [290, 790]) for (let j = 9; j >= 0; j--) { if (t < tj(j)) continue; const y = 440 + 45 * mix(max(0, j - 1), j, va(t, tj(j), 0.2)); for (let i = 0; i < 10; i++) g.ficha(x + (i - 4.5) * 45, y, 18, { e: t > (j ? tj(j) + 0.55 : 0.8) + i * 0.02 ? 'atendida' : 'llena' }) }
      S.forEach(([x, y], j) => { const u = floor((t - tj(j)) * 12); if (u >= 0) g.setter(x, y, 122, { esc: u < 1 ? 0.7 : 1, sem: j, r: (rnd(j, 3) - 0.5) * 3 }) })
      g.ia(790, 1010, 220, { modo: 'late' })
      t < 1.4 ? g.titular(p.a, 90, 250, { quieto: true, s: 150 }) : g.titular(p.b, 90, 250, { quieto: true, s: 150 })
    }) }

  // ── 3 · el día mide siempre lo mismo: cada cuadrado que entra lo paga el bloque blanco
  pieza('x-esca-tu-tiempo', F, { pal: 'verde-plano', hold: 5.4, que: 'Tres días iguales con uno, dos y tres setters; cada setter que entra aplasta el bloque de tu tiempo', n: ['con 1', 'con 2', 'con *3'], libre: 'tu tiempo' }, (g, t, p) => {
    const L = 228
    for (const i of [0, 1, 2]) { const y = 500 + i * 460, k = [0, i > 0 ? va(t, 1.15, 0.6, 'abre') : 0, i > 1 ? va(t, 2.5, 0.6, 'abre') : 0], n = 1 + k[1] + k[2], x0 = 90 + L * n, w = 990 - x0
      for (let j = 0; j <= i; j++) { if (j && k[j] <= 0) continue; let x = 90 + 105 - (j ? (1 - k[j]) * 330 : 0); for (let q = j + 1; q <= i; q++) x += L * k[q]; g.setter(x, y, 206, { sem: j }) }
      g.forma(pRect(x0, y - 103, w, 206), '#fffdf6', { sem: i }); g.en(x0 + w / 2, y, { sx: w / 672 }, () => g.txt(p.libre, 0, 0, { f: 'k', w: 700, s: g.entra(p.libre, 560, 124, { f: 'k', w: 700 }) }))
      g.titular(p.n[i], 90, y - 178, { t0: [-1, 1.5, 2.85][i], clave: 2.95, s: 116, lin: 1 }) }
  })

  // ── 4 · tu mensaje llena el cuadro y termina siendo un renglón entre treinta
  pieza('x-esca-uno-de-treinta', F, { pal: 'azul-plano', hold: 5.6, que: 'Tu mensaje ocupa todo; se achica y era un renglón entre treinta en la bandeja del lead', mio: 'Hola, vi|que te|interesó', otros: ['Tengo un|método|para vos', 'Te dejo|mi link|por acá', 'Te cuento|lo que|hago', 'Te paso|la info|completa'], tit: 'Sos uno de *treinta' }, (g, t, p) => {
    const k = va(t, 1.1, 2.6, 'mesa'), h = exp(mix(log(1500), log(36), k)), M = 13, yM = mix(930, 474 + 36 * 13.5, k), sc = min(1, h / 920), le = cl((sc - 0.36) / 0.12), z = min(1, h / 330)
    for (let i = 0; i < 30; i++) { const y = yM + (i - M) * h; if (y < -h || y > 1920 + h) continue; const yo = i === M, s = max(23, 150 * z), x = 90 + s / 2
      if (h > 60) g.linea([[90, y + h / 2], [990, y + h / 2]], g.P.ln, 4)
      if (s > 40) g.setter(x, y - 330 * sc * le, s, { sem: i }); else g.rect(x - s / 2, y - s / 2, s, s, 0, yo ? TINTA : g.P.mu)
      if (le > 0) { const m = yo ? p.mio : p.otros[i % p.otros.length], q0 = { f: 'k', w: 700 }, zt = g.entra(m, 890, 194, q0); m.split('|').forEach((q, j) => g.txt(q, 90, y + (-105 + j * zt * 1.12) * sc, { ...q0, s: zt * sc, a: 'i', o: le, c: yo ? g.P.ac : g.P.mu })) }
      if (le < 1) g.rect(90 + s * 1.5, y - s * 0.38, (yo ? 830 : 420 + 380 * rnd(i, 4)) - s, s * 0.76, 0, col(g.P.bg, yo ? g.P.ac : g.P.mu, (yo ? 1 : 0.55) * (1 - le))) }
    g.titular(p.tit, 90, 215, { t0: 3.5, clave: 3.95, s: 118 })
  })

  // ── 5 · uno sube cinco escalones antes de empezar; el otro ya salió del cuadro
  pieza('x-esca-encender', F, { pal: 'verde-plano', hold: 5, que: 'Contratar sube cinco escalones antes de atender; encender sale derecho y atiende a los mismos tres', a: 'Contratar', b: '*Encender' }, (g, t, p) => {
    const Y = 980, A = 92, X = i => i ? 254 + 106 * (i - 0.5) : 160, B = 1440, FX = [832, 926, 1020], E = [[-60, Y]], T = i => 0.6 + i * 0.52
    for (let i = 0; i < 5; i++) E.push([254 + 106 * i, Y - A * i], [254 + 106 * i, Y - A * (i + 1)])
    g.forma([...E, [1200, Y - A * 5], [1200, Y + 60], [-60, Y + 60]], 'segundo'); let n = 0; while (n < 5 && t >= T(n)) n++
    const u = n ? cl((t - T(n - 1)) / 0.3) : 1, q = n ? va(u, 0, 1, 'sua') : 0, x = n ? mix(X(n - 1), X(n), q) : X(0), y = n ? mix(Y - A * (n - 1), Y - A * n, va(u, 0, 0.6, 'sua')) - sin(u * PI) * 46 : Y
    FX.forEach((f, i) => g.ficha(f, Y - A * 5 - 44, 42, vida(t, { llega: 0.2 + i * 0.15, espera: 2.7, fin: 'pierde' })))
    g.setter(x + 22 * va(t, T(5) + 0.1, 0.5, 'sua'), y - 47, 90, { r: sin(u * PI) * 8 })
    g.trazo([[-60, B], [1200, B]], { lw: 8 }); const v = va(t, T(0), 1.35, 'in2'), D = mix(160, 1900, v)
    FX.forEach(f => g.ficha(f, B - 46, 42, { e: D > f ? 'atendida' : 'llena' }))
    for (let i = 0; i < 4; i++) { const c = D - 130 - i * 40, o = cl(v * 6) * (1 - i * 0.2); if (v > 0.05 && o > 0) g.linea([[max(120, c - 170 - i * 60), B - 108 + i * 32], [c, B - 108 + i * 32]], col(g.P.bg, '#D97757', 0.5 * o), 7) }
    g.ia(D, B - 66, 130, { r: v * 420 })
    g.titular(p.a, 90, 300, { t0: -1, s: 126 }); g.titular(p.b, 90, 1180, { t0: -1, clave: 0.1, s: 126 })
  })

  // ── 6 · dos filas iguales y tres intentos sobre una de ellas: solo el horario la baja
  pieza('x-esca-una-variable', F, { pal: 'petroleo-plano', hold: 6.6, que: 'Dos filas iguales; a una se le suman leads, después un setter, después horario: solo eso la baja', tit: 'Cambiá una|sola *cosa', prueba: ['más|leads', 'otro|setter', 'más|horario'] }, (g, t, p) => {
    const T = [0.9, 2.3, 3.8], Y = 1225, P = 72, fin = 4.75, B = [330, 46]
    for (const i of [0, 1]) { const x = i ? 800 : 280, hor = i ? va(t, T[2] + 0.15, 0.8, 'abre') : 0, baja = i ? va(t, T[2] + 0.5, 1.4, 'sua') * 5 : 0, mas = i && t > T[0] && t < T[1] - 0.15
      for (let j = 11; j >= 0; j--) { if (j > 9 && !mas) continue; const e = j > 9 ? va(t, T[0] + (j - 10) * 0.15, 0.3) : 1, pos = j - baja; if (pos < -1.2) continue; g.ficha(x, Y - pos * P * (pos < 0 ? 1.7 : 1) - (1 - e) * 60, 32, { e: 'espera', k: 0.62 - j * 0.05, o: e }) }
      if (i && t > T[1] && t < T[2] - 0.15) g.setter(x + 135, 1345, 112, { esc: t < T[1] + 0.09 ? 0.7 : 1, sem: 4 })
      g.setter(x, 1345, 112); g.rect(x - B[0] / 2 + B[0] * 0.3 * (1 - hor), 1452, B[0] * mix(0.36, 1, hor), B[1], 0, g.P.ac); g.trazo([...pRect(x - B[0] / 2, 1452, ...B), [x - B[0] / 2, 1452]], { lw: 6 }) }
    p.prueba.forEach((s, i) => { const f = T[i + 1] ? T[i + 1] - 0.15 : 99; if (t < T[i] - 0.1 || t >= f) return; const R = s.split('|'), z = g.entra(s, 290, 88); R.forEach((r, j) => g.txt(r, 540, 900 + (j - (R.length - 1) / 2) * z, { f: 'n', w: 800, s: z })); const b = V9.caja(540, 900, 250, z * R.length); if (i < 2) g.tacha(b, { t0: T[i] + 0.75, lw: 17 }); else g.subraya(b, { t0: fin }) })
    g.titular(p.tit, 90, 190, { t0: 0.05, clave: fin, s: 122 })
  })

  // ── 7 · la pila de sobres sin abrir pasa a la persona; la cámara tiene que subir
  { const N = 21, PI0 = 1560, TI = i => i < 2 ? -1 : 0.25 + 3.3 * ((i - 2) / (N - 3)) ** 0.72
    pieza('x-esca-pila-persona', F, { pal: 'rojo', hold: 5.8, que: 'Una pila de sobres sin abrir crece al lado de una persona hasta pasarla, y la cámara sube con ella', tit: 'Una semana|sin *leer', dias: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'] }, (g, t, p) => {
      const S = [0, 1, 2].map(i => g.sprite('sobre19' + i, 370, 250, () => g.objeto('sobre', 185, 125, { s: 340, r: 0 }), 1.7)); let al = 0
      g.camara([[0, 440, 1330, 1.95], [0.7, 540, 960, 1, 3, 'paneo']], () => {
        g.piso(PI0); g.figura(845, PI0, 880, { rol: 'vos', mira: -1, hace: [[0, 'parado'], [3.75, 'hombros']] })
        for (let i = 0; i < N; i++) { const u = t - TI(i) + 0.26; if (u < 0) break; const k = min(1, u / 0.26), y = PI0 - 112 - i * 39 - 620 * (1 - k * k); al = max(al, i - 1 + va(u, 0.2, 0.16, 'sua')); g.en(300 + (rnd(i, 2) - 0.5) * 34, y, { r: (rnd(i, 5) - 0.5) * 0.05 }, () => g.pega(S[i % 3], -185, -125)) }
        const y = PI0 - 218 - max(0, al) * 39, x = 578; g.trazo([[x, PI0 - 10], [x, y]], { lw: 7, c: 'tema', fija: true }); for (const [a, s] of [[y, 1], [PI0 - 10, -1]]) g.trazo([[x - 22, a + 26 * s], [x, a], [x + 22, a + 26 * s]], { lw: 7, c: 'tema', fija: true }); g.trazo([[480, y], [x + 40, y]], { lw: 5, c: 'tema', fija: true })
        g.txt(p.dias[min(6, floor(max(0, al) / (N - 1) * 6.99))], x, y - 44, { f: 'n', w: 700, s: 60, c: g.P.ac })
      })
      g.titular(p.tit, 90, 210, { t0: 3.7, clave: 4.3, s: 122 })
    }) }

  // ── 8 · dos kioscos bajo el mismo cielo: uno baja la persiana y la gente cruza
  pieza('x-esca-dos-persianas', F, { pal: 'azul', hold: 6.2, que: 'Dos kioscos iguales; oscurece, uno baja la persiana y los que llegan cruzan al que sigue con luz', a: 'Abre de|9 a 18', b: 'No|*cierra' }, (g, t, p) => {
    const n = va(t, 1, 1.9, 'sua'), S = 480, Y = 1395 - 0.56 * S, k = va(t, 1.9, 0.42, 'in2'), cielo = col(g.P.bg, col(g.P.ac, TINTA, 0.45), n), o = { s: S }
    g.rect(-100, -100, 1300, 1495, 0, cielo); g.forma(pElipse(540, mix(640, 1520, va(t, 0.2, 2.5, 'in2')), 92), n < 0.5 ? 'papel' : 'segundo', { som: [-22, -18] }); g.rect(-100, 1395, 1300, 700, 0, g.P.bg)
    g.objeto('mostrador', 285, Y, { ...o, k, capa: 'atras' }); if (k < 1) g.recorta(c => c.rect(0, 0, 540, Y + 70), () => g.setter(285, Y + 6, 120)); g.objeto('mostrador', 285, Y, { ...o, k, capa: 'delante' })
    g.objeto('mostrador', 795, Y, { ...o, capa: 'atras' }); g.ia(795, Y + 14, 190, { tipo: 'robot', gesto: 'parpadea' }); g.objeto('mostrador', 795, Y, { ...o, capa: 'delante' })
    g.trazo([[-60, 1395], [1140, 1395]], { lw: 7 }); g.piso(1548)
    // [cuándo sale, a qué kiosco va, lugar final, dónde espera]. Los que encuentran la persiana baja esperan y cruzan
    for (const [t0, q, X, x2] of [[-0.6, 0, 170], [-0.2, 1, 1005], [0.5, 0, 66], [2.2, 2, 900, 482], [2.75, 2, 795, 378], [3.3, 2, 690, 274]]) { const u = t - t0; if (u < 0) continue; const d = q === 1 ? 1.5 : 0.9, x1 = x2 ?? X, x = mix(-70, x1, va(u, 0, d, 'borde')) + (q === 2 ? (X - x1) * va(u, 1.35, 0.85, 'viaje') : 0), fin = q === 2 ? 2.05 : d
      g.ficha(x, 1500, 46, q === 2 ? (u < fin ? { e: 'espera', k: cl((u - 0.7) / 2.2) } : { e: 'atendida' }) : { e: u < fin ? 'llena' : 'atendida' }) }
    const c = col(TINTA, CREMA, cl((n - 0.42) / 0.14)); p.a.split('|').forEach((s, i) => g.txt(s, 285, 320 + i * 104, { f: 'k', w: 700, s: g.entra(p.a, 430, 100, { f: 'k', w: 700 }), c }))
    if (t > 2.6) g.con('cartulina', () => g.titular(p.b, 795, 320, { a: 'c', t0: 2.7, clave: 3.05, s: 100, an: 430, c: CREMA, lh: 1.16 }))
  })

  // ── 9 · la misma escala: tres minutos entran en la mano, tres horas no entran en la lámina
  { const U = 112, r = 66, R = []; for (let i = 0; i < 5; i++) { const y = 720 + i * r * 2, d = i % 2 ? -1 : 1, a = d > 0 ? -140 : 1220, b = d > 0 ? 1220 : -140; R.push([i ? a : 90, y]); if (i < 4) { R.push([b, y]); for (let j = 1; j < 12; j++) R.push([b + d * r * sin(PI * j / 12), y + r - r * cos(PI * j / 12)]) } }
    const L4 = V9.largo(R).at(-1); R.push([R.at(-1)[0] + 60 * U - L4, 720 + 8 * r]); const LT = V9.largo(R).at(-1)
    const trozo = (g, x, y) => g.forma(pRect(x, y - 44, U, 88), 'tema', { som: [0, -14], den: 0.25, sem: 3 })
    const cinta = (g, k) => { if (k <= 0) return; const q = parcial(R, 0, k), A = [], B = []; q.forEach((v, i) => { const a = q[max(0, i - 1)], b = q[min(q.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * 44, ny = (b[0] - a[0]) / d * 44; A.push([v[0] + nx, v[1] + ny]); B.unshift([v[0] - nx, v[1] - ny]) }); g.forma([...A, ...B], 'tema', { som: [0, -14], den: 0.25 }); for (let i = 1; i * U < LT * k - 10; i++) { const [x, y, a] = punto(R, i * U / LT); if (x > -60 && x < 1140) g.linea([[x - sin(a) * 38, y + cos(a) * 38], [x + sin(a) * 38, y - cos(a) * 38]], CREMA, 5) } }
    pieza('x-esca-a-la-misma-escala', F, { pal: 'rojo', hold: 6, que: 'Una tira de tres minutos entra en una mano; la de tres horas, a la misma escala, cruza la lámina una y otra vez', a: '3 minutos', b: '3 *horas' }, (g, t, p) => {
      const o = { s: 760, agarra: true, capa: 'atras' }, e = va(t, 0, 0.5, 'borde'), x = mix(1500, 1050, e), y = 455
      g.objeto('mano', x, y + 20, o); trozo(g, x - 445, y); g.objeto('mano', x, y + 20, { ...o, capa: 'delante' })
      g.titular(p.a, 90, 260, { t0: 0.35, s: 130, an: 900, lin: 1 })
      cinta(g, va(t, 1.4, 3.1, 'sua')); g.titular(p.b, 90, 1450, { t0: 4.2, clave: 4.5, s: 190 })
    }) }

  // ── 10 · la viga: el negocio crece al triple y la columna que lo sostiene es la misma
  pieza('x-esca-viga', F, { pal: 'verde', hold: 5.8, que: 'La maqueta del negocio crece al triple sobre la misma columnita, que se arquea', tit: 'Aguantaba en *chico', col: 'vos' }, (g, t, p) => {
    const k = va(t, 0.9, 2.5, 'mesa'), s = mix(0.36, 1.08, k), A = 118 * va(t, 1.7, 1.9, 'sua') + (t > 3.5 ? 5 * sin(t * 34) * exp(-(t - 3.5) * 2.2) : 0), Y = 1545, H = 420, top = Y - H + A * A * 0.0052, a = 27
    const eje = v => [540 + A * sin(PI * v), mix(Y, top, v)], N = 14, I = [], D = []; for (let i = 0; i <= N; i++) { const [x, y] = eje(i / N); I.push([x - a, y]); D.unshift([x + a, y]) }
    g.piso(Y); g.forma([...I, ...D], 'papel', { som: [-14, 0], den: 0.3, lw: 7.5 })
    for (const v of [0.42, 0.5, 0.58]) if (A > 60) { const [x, y] = eje(v), z = (A - 60) / 58; g.trazo([[x + a, y], [x + a - 26 * z, y + 6]], { lw: 5 }) }
    g.dib(540, top, { s, r: A * 0.00042 }, () => {
      g.forma(pRect(-370, -250, 740, 210), 'papel', { som: [0, 40], den: 0.25 }); g.forma(pRect(-370, -440, 740, 160), 'papel', { som: [0, 40], den: 0.25 })
      for (let i = 0; i < 4; i++) g.setter((i - 1.5) * 168, -106, 110, { sem: i }); for (let i = 0; i < 6; i++) g.ficha((i - 2.5) * 114, -334, 46, { sem: i })
      for (const [x, y, w, h] of [[-415, -50, 830, 50], [-415, -290, 830, 40], [-415, -480, 830, 50], [-400, -440, 36, 400], [364, -440, 36, 400]]) g.forma(pRect(x, y, w, h), 'tema', { lw: 6 }) })
    const c = eje(0.5); g.rotulo(p.col, 210, 1330, [c[0] - a - 8, c[1]], { s: 96 })
    g.titular(p.tit, 90, 210, { t0: 3.5, clave: 4.1, s: 128 })
  })

  // ── 11 · la misma lead entra a los dos lados del tabique: cambia la primera respuesta
  pieza('x-esca-dos-escenas', F, { pal: 'bordo-teatro', hold: 6, que: 'Un tabique parte el escenario; la misma lead entra a los dos lados: a uno le dicen el precio y se va, al otro le preguntan y se sienta', a: 'Sale|tanto', b: '¿Qué|probaste|*ya?' }, (g, t, p) => {
    g.tablas(1500)
    for (const i of [0, 1]) g.recorta(c => c.rect(i * 540, 0, 540, 1920), () => { const x = i * 540 + (i ? 10 : 40), v = vida(t, { llega: 1.3, espera: i ? 1.7 : 2.1, fin: i ? 'atiende' : 'pierde', vacia: 2.4 })
      g.figura(x + 385, 1548, 640, { rol: 'setter', mira: -1, hace: i ? [[1.55, 'habla'], [2.9, 'parado']] : [[1.55, 'habla'], [2.6, 'parado'], [4.5, 'hombros']] })
      g.figura(x - 170, 1572, 640, { rol: 'lead', ficha: v, hace: [[0.05, 'camina', 290, 1.15], ...(i ? [[3, 'sentado']] : [[2.75, 'hombros'], [3.35, 'camina', -420, 1.1]])] })
      g.recorte(x + 235, 640, { t0: 1.7, r: i ? 1.5 : -1.5 }, () => { g.forma([[-205, -210], [205, -210], [205, 190], [170, 190], [150, 262], [84, 190], [-205, 190]], 'papel', { sem: i }); const s = i ? p.b : p.a, n = s.split('|').length; g.titular(s, 0, (n - 1) * -54 - 12, { a: 'c', quieto: true, s: n > 2 ? 88 : 116, an: 350 }) }) })
    g.con('cartulina', () => g.forma(pRect(522, 100, 36, 1460), 'segundo', { fija: true })); g.telon({ an: 46 })
  })

  // ── 12 · la agenda parecía del tamaño de la persona porque estaba cerca: la persona se acerca y le llega a la rodilla
  pieza('x-esca-perspectiva', F, { pal: 'azul-teatro', hold: 6, que: 'Una agenda llena parece tan alta como una persona; la persona se acerca, crece, y la agenda era una maqueta', tit: 'Desde lejos se|veía *llena' }, (g, t, p) => {
    const HZ = 1470, A = 330, k = va(t, 1, 2.5, 'sua'), al = A / (1 - k * (1 - A / 985)), y = z => HZ + 22 * z / A, anda = k > 0 && k < 1, s = 360, ya = y(985)
    g.con('cartulina', () => { g.forma(pRect(-100, HZ, 1300, 600), 'segundo', { fija: true, sombra: false }); for (let i = -7; i < 8; i++) g.linea([[540 + i * 60, HZ + 6], [540 + i * 560, 2000]], 'rgba(29,36,33,.2)', 5) })
    const fig = () => { g.elip(mix(300, 330, k), y(al) + 4, al * 0.17, al * 0.022, V9.alfa(TINTA, 0.3)); g.figura(mix(300, 330, k), y(al), al, { rol: 'vos', pelo: 'rodete', ...(anda ? { pose: ['camina', 'camina2', 'camina3', 'camina4'][floor(paso(t, 8) * 6) % 4] } : k ? { hace: [[3.5, 'parado'], [3.9, 'cansado']] } : {}) }) }
    const b = g.objeto('agenda', 760, ya - s * 0.45, { s, cols: ['', '', '', '', ''] }); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const q = b.p[`c${i}f${j}`]; g.ficha(q[0], q[1], 22, { e: 'atendida' }) }
    fig(); g.telon({ an: 60 }); g.titular(p.tit, 100, 236, { t0: 3.7, clave: 4.3, s: 116, an: 880 })
  })

  // ── 13 · el mismo martes en dos pisos
  nuevo('19-tripode', { w: 300, h: 640, p: { lente: [0, -240] }, dib(g) { for (const x of [-120, 0, 120]) g.forma(pCapsula([0, -60], [x, 310], 13, 10), 'tinta', { lw: 4, sombra: false }); g.forma(pRedondo(-80, -320, 160, 270, 24), 'papel'); g.forma(pElipse(0, -240, 26, 26, 16), 'tinta', { lw: 4, sombra: false }) } })
  pieza('x-esca-dos-pisos', F, { pal: 'petroleo-teatro', hold: 5.6, que: 'Dos pisos, el mismo martes: arriba suena todo y corrés de punta a punta; abajo atiende el robot y vos grabás', a: 'Martes con equipo', b: 'Martes con *sistema' }, (g, t, p) => {
    const Y1 = 880, Y2 = 1540, bon = (x, y, r) => { for (let i = 0; i < 4; i++) { const a = -2.5 + i * 0.62, q = r + 12 * (floor(t * 8) % 2); g.trazo([[x + cos(a) * q, y + sin(a) * q], [x + cos(a) * (q + 34), y + sin(a) * (q + 34)]], { lw: 8, c: CREMA }) } }
    g.rect(-100, 330, 1300, Y1 - 330, 0, col(g.P.bg, TINTA, 0.3)); g.rect(-100, 1010, 1300, Y2 - 1010, 0, col(g.P.bg, CREMA, 0.2))
    // arriba: de una punta a la otra; suena lo que quedó lejos
    const V = 1.02, n = max(0, floor((t - 0.15) / V)), der = n % 2 === 0, hace = Array.from({ length: 6 }, (_, i) => [0.15 + i * V, 'camina', i % 2 ? -430 : 430, 0.8])
    for (const x of [150, 930]) { g.forma(pRect(x - 115, Y1 - 150, 230, 26), 'papel'); for (const q of [-90, 74]) g.forma(pRect(x + q, Y1 - 124, 16, 124), 'papel', { sombra: false }) }
    g.objeto('telefono', 150, Y1 - 222, { s: 190, suena: der }); g.objeto('timbre', 930, Y1 - 200, { s: 150, k: !der && floor(t * 8) % 2 ? 1 : 0 }); der ? bon(150, Y1 - 290, 60) : bon(930, Y1 - 262, 60)
    g.figura(325, Y1, 395, { rol: 'vos', hace })
    ;[[320, 416], [540, 404], [760, 416]].forEach(([x, y], i) => g.ficha(x, y, 40, vida(t, { llega: 0.3 + i * 0.7, espera: 2.3, fin: 'pierde' })))
    // abajo: el robot atiende y vos grabás
    g.objeto('mostrador', 830, Y2 - 224, { s: 400, capa: 'atras' }); g.ia(830, Y2 - 262, 150, { tipo: 'robot' }); g.objeto('mostrador', 830, Y2 - 224, { s: 400, capa: 'delante' })
    g.figura(190, Y2, 430, { rol: 'vos', pose: 'habla' }); g.objeto('19-tripode', 440, Y2 - 150, { s: 142 })
    ;[684, 830, 976].forEach((x, i) => g.ficha(x, Y2 - 40, 40, vida(t, { llega: 0.3 + i * 0.7, espera: 0.45 })))
    g.con('cartulina', () => { for (const [y, h] of [[204, 130], [Y1, 130], [Y2, 60]]) g.forma(pRect(-40, y, 1160, h), 'segundo', { fija: true, sem: y }) })
    g.titular(p.a, 90, 271, { quieto: true, s: 92, lin: 1, c: TINTA }); g.titular(p.b, 90, Y1 + 67, { quieto: true, s: 92, lin: 1, c: TINTA })
  })

  // ── 14 · tres fichas llenan el cuadro; desde más lejos son tres puntos en un cielo apagado
  { const C = V9.campo(210, { x0: -40, y0: 470, w: 1160, h: 1500, min: 9, max: 24 }), TRES = [[470, 1010], [560, 985], [530, 1085]], CIELO = C.filter(q => TRES.every(v => Math.hypot(q[0] - v[0], q[1] - v[1]) > 62) && (abs(q[0] - 520) > 102 || abs(q[1] - 1028) > 162))
    pieza('x-esca-cielo', F, { pal: 'noche', hold: 5.6, que: 'Tres fichas atendidas llenan el cuadro; la cámara retrocede y son tres puntos en un cielo de fichas sin contestar', tit: 'Contestaste *tres' }, (g, t, p) => {
      const k = va(t, 1.1, 2.5, 'viaje'), z = exp(mix(log(7), 0, k)), f = z > 1.0001 ? (1 / z - 1 / 7) / (1 - 1 / 7) : 1, cx = mix(520, 540, f), cy = mix(1028, 960, f)
      g.cam(cx, cy, z, 0, () => { const mx = 540 / z + 30, my = 960 / z + 30; for (const [x, y, r] of CIELO) if (abs(x - cx) < mx && abs(y - cy) < my) g.ficha(x, y, r, { e: 'perdida' }) })
      TRES.forEach(([x, y], i) => g.ficha(540 + (x - cx) * z, 960 + (y - cy) * z, 27 * z, { e: t > 0.15 + i * 0.28 ? 'atendida' : 'llena', sem: i }))
      g.titular(p.tit, 90, 220, { t0: 3.2, clave: 3.8, s: 140 })
    }) }

  // ── 15 · un rectángulo de tiza por chat, al costado, hasta pasar la cabeza
  { const N = 14, PA = 89, T = i => 0.05 + 3 * (i / (N - 1)) ** 0.8
    pieza('x-esca-al-lado', F, { pal: 'noche', sobre: true, hold: 5, que: 'Al costado de la persona se apila en tiza un rectángulo por chat, hasta pasar la cabeza', a: 'tus chats', b: 'de hoy' }, (g, t, p) => {
      const fin = 4.6, base = '#17231f'
      // pizarrón detrás de la tiza: sobre un plano claro el blanco se perdería
      g.recorte(470, 1315, { t0: 0.45, tf: fin + 0.4 }, () => g.forma(pRect(-345, -205, 690, 410), base, { sem: 2 }))
      for (let i = 0; i < N; i++) if (t >= T(i) && t <= fin + (N - i) * 0.012) g.rect(896, 1470 - i * PA - 42, 172, 84, 0, base)
      for (let i = 0; i < N; i++) { const y = 1470 - i * PA, q = pRect(901, y - 37, 162, 74); if (t < T(i) || t > fin + (N - i) * 0.012) continue; g.trazo([...q, q[0]], { t0: T(i), d: 0.16, lw: 10, sem: i }); if (t > T(i) + 0.12) { g.ficha(939, y, 22); g.trazo([[976, y - 11], [1040, y - 11]], { lw: 9, sem: i }); g.trazo([[976, y + 13], [996 + 36 * rnd(i, 2), y + 13]], { lw: 9, sem: i + 40 }) } }
      g.trazo([[890, 316], [250, 316]], { t0: 3.35, d: 0.5, lw: 9, dash: [34, 28], tf: fin })
      g.tiza(p.a, 470, 1230, { t0: 0.7, s: 190, an: 760, tf: fin }); g.tiza(p.b, 470, 1400, { t0: 1.7, s: 190, an: 760, tf: fin })
    }) }

  // ── 16 · cada equipo mide el doble que el anterior; adentro, la misma ficha
  pieza('x-esca-misma-ficha', F, { pal: 'verde', sobre: true, hold: 5, que: 'Tres cuadrados, cada uno el doble del anterior; se les cae la tapa y los tres tienen la misma ficha', a: 'más equipo', b: 'la misma venta' }, (g, t, p) => {
    const fin = 4.7; [[150, 110, 0.05], [360, 220, 0.5], [735, 440, 0.95]].forEach(([x, l, t0], i) => { const y = 1530 - l / 2, u = t - 2.35 - i * 0.14
      g.recorte(x, y, { t0, tf: fin }, () => { g.forma(pRect(-l / 2, -l / 2, l, l), 'papel', { sem: i }); if (u > -0.05) { g.trazo([...pRect(-l / 2 + 7, -l / 2 + 7, l - 14, l - 14), [-l / 2 + 7, -l / 2 + 7]], { lw: 9, fija: true }); g.ficha(0, 0, 42) } if (u <= 0) g.setter(0, 0, l - 8, { sem: i }) })
      if (u > 0 && u < 1) g.con('cartulina', () => g.setter(x - 60 * u, y + 2600 * u * u, l - 8, { r: -50 * u * (i + 1) / 2, sem: i })) })
    g.tira(p.a, 540, 232, { t0: 0.95, tf: 2.35, s: 116 }); g.tira(p.b, 540, 232, { t0: 2.95, tf: fin, s: 116, tono: 'tema' })
  })

  // ── 17 · un cuadradito en zapatos enormes: da el paso y los zapatos se quedan
  nuevo('19-zapato', { w: 900, h: 470, p: { boca: [-290, -190] }, dib(g, o, a, b) { if (a) g.forma(pElipse(-290, -190, 150, 44, 24), 'tinta', { lw: 5 }); if (b) { g.forma([[-440, 170], [-436, -190], ...pElipse(-290, -190, 146, 40, 12, PI, 0), ...pSuave([[-144, -190], [-90, -70], [60, -10], [250, 20], [400, 70], [440, 170]], 5, false)], o.tono || 'tema', { som: [-20, -30] }); g.forma(pRedondo(-455, 160, 910, 66, 22), 'papel', { lw: 5 }); g.forma(pRect(-440, 200, 230, 44), 'tinta', { lw: 5 }); for (const [x, y] of [[-128, -104], [-66, -48], [14, -14]]) g.trazo([[x - 40, y + 60], [x + 24, y - 6]], { lw: 15, c: CREMA }) } } })
  pieza('x-esca-zapatos', F, { pal: 'verde', sobre: true, hold: 5, que: 'Un cuadradito se mete en unos zapatos enormes; intenta dar un paso y avanza él solo', a: 'nadie camina como vos' }, (g, t, p) => {
    const fin = 4.7, S = 800, X = 505, Y = 1365, bx = X - 290 * S / 900, by = Y - 190 * S / 900, o = { s: S }, salto = (a, b, t0, d, h) => { const u = cl((t - t0) / d); return [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4 * h * u * (1 - u), u] }
    const den = [bx, by - 14], S1 = [950, 1485], q = t < 1.15 ? salto([-90, 1440], den, 0.6, 0.5, 90) : t < 2.65 ? [den[0] + (t > 1.5 ? 40 * sin(cl((t - 1.5) / 0.95) * PI * 4) : 0), den[1] + 16 * va(t, 1.1, 0.12) - (t > 1.5 ? 26 * abs(sin(cl((t - 1.5) / 0.95) * PI * 4)) : 0), 1] : t < 3.1 ? salto([den[0], den[1] + 16], S1, 2.65, 0.45, 60) : salto(S1, [1200, 1485], 3.25, 0.35, 50), r = t > 1.5 && t < 2.65 ? 19 * sin(cl((t - 1.5) / 0.95) * PI * 4) : t >= 2.65 ? cl((t - 2.65) / 0.45) * 8 : 0
    const cuad = () => t >= 0.6 && t < 3.65 && g.con('cartulina', () => g.setter(q[0], q[1], 132, { r }))
    g.recorte(X + 128, Y - 62, { t0: 0.12, tf: fin }, () => g.objeto('19-zapato', 0, 0, { ...o, tono: 'oscuro' }))
    g.recorte(X, Y, { t0: 0, tf: fin }, () => g.objeto('19-zapato', 0, 0, { ...o, capa: 'atras' })); if (t < 2.72) cuad(); g.recorte(X, Y, { t0: 0, tf: fin }, () => g.objeto('19-zapato', 0, 0, { ...o, capa: 'delante' })); if (t >= 2.72) cuad()
    g.tira(p.a, 540, 232, { t0: 3.1, tf: fin, s: 112, an: 1000 })
  })

  // ── 18 · dos hojas iguales; una estaba doblada
  pieza('x-esca-media-hoja', F, { pal: 'rojo', sobre: true, hold: 5, que: 'Dos hojas con tres fichas cada una; una se despliega y siguen apareciendo fichas hasta el borde', a: 'los que ves', b: 'los que hay' }, (g, t, p) => {
    const fin = 4.7, W1 = 430, H1 = 272, Y0 = 1108, X = [285, 795], T = [0, 2.05, 2.6], ab = i => i ? va(paso(t, 16), T[i], 0.42, 'sua') : 1
    const panel = (x, i, k) => g.en(x, Y0 + i * H1, { sy: k }, () => { g.forma([[-W1 / 2, 0], [W1 / 2, 0], [W1 / 2, H1], [-W1 / 2, H1]], i && k < 0.6 ? 'segundo' : 'papel', { sem: i, fija: true }); if (i) g.trazo([[-W1 / 2 + 6, 2], [W1 / 2 - 6, 2]], { lw: 5, c: g.P.mu, fija: true }); for (const j of [-1, 0, 1]) g.ficha(j * 128, H1 / 2, 50, { e: i ? 'perdida' : 'llena', sombra: false }) })
    X.forEach((x, l) => { const t0 = l * 0.3; if (t < t0 || t >= fin) return; const e = t < t0 + 0.125 ? 0.7 : 1; g.con('cartulina', () => { const a = g._papel; g._papel = true; g.en(x, Y0, { s: e }, () => { g.c.translate(-x, -Y0); if (l) for (const i of [2, 1]) if (t >= T[i]) panel(x, i, max(0.04, ab(i))); panel(x, 0, 1) }); g._papel = a }) })
    const bo = Y0 + H1 * (1 + ab(1) + ab(2)), ent = va(t, 1.5, 0.45, 'borde'), sal = va(t, 3.05, 0.35, 'in2'); if (ent > 0 && sal < 1) g.con('cartulina', () => g.objeto('mano', 1165 + 330 * (1 - ent) + 330 * sal, min(bo, 1800) - 6, { s: 430, agarra: true }))
    g.tira(p.a, 540, 232, { t0: 0.55, tf: 2.1, s: 120 }); g.tira(p.b, 540, 232, { t0: 3, tf: fin, s: 120, tono: 'tema' })
  })

  // ── 19 · de cada silla sale su recibo: de un lado uno, del otro se tapan
  pieza('x-esca-recibos', F, { pal: 'bordo', sobre: true, hold: 5, que: 'Una silla y tres sillas a los costados; de abajo de cada asiento sale un recibo, y de un lado se tapan', a: 'una silla, un recibo', b: 'tres sillas, tres' }, (g, t, p) => {
    const fin = 4.7, S = 205, Y = 1262, corte = Y + 58
    ;[[170, 0, 0.9], [595, 0.35, 2.3], [765, 0.47, 2.6], [935, 0.59, 2.9]].forEach(([x, t0, tr], i) => {
      g.recorte(x, Y, { t0, tf: fin }, () => { g.objeto('silla', 0, 0, { s: S }); g.forma(pRect(-60, -104, 120, 120), 'papel'); g.setter(0, -44, 100, { sem: i }) }) })
    ;[[170, 0.9], [595, 2.3], [765, 2.6], [935, 2.9]].forEach(([x, tr], i) => { const k = va(paso(t, 16), tr, 0.6, 'sua'); if (k <= 0 || t >= fin) return; const h = [330, 390, 300, 350][i], q = [[-108, -h / 2], [108, -h / 2]]; for (let j = 0; j <= 12; j++) q.push([108 - j * 18, h / 2 - (j % 2 ? 0 : 15)])
      g.recorta(c => c.rect(0, corte, 1080, 700), () => g.con('cartulina', () => { const a = g._papel; g._papel = true; g.dib(x, corte - h / 2 + h * k, { r: [0, 0.05, -0.05, 0.08][i] * k }, () => { g.forma(q, i === 2 ? 'segundo' : 'papel', { sem: i, som: [-12, 0], den: 0.2 }); for (const [y, w] of [[-104, 90], [-52, 150], [-6, 150], [40, 150], [92, 150]]) g.trazo([[-75, y], [-75 + w, y]], { lw: y === -104 ? 16 : 7, c: y === -104 || y === 92 ? 'tema' : g.P.mu, fija: true }) }); g._papel = a })) })
    g.tira(p.a, 540, 232, { t0: 1.1, tf: 2.3, s: 104 }); g.tira(p.b, 540, 232, { t0: 3.1, tf: fin, s: 116, tono: 'tema' })
  })

  // ── 20 · los dedos no se mueven: es la frase la que se achica hasta entrar
  nuevo('19-pinza', { w: 900, h: 560, p: { indice: [-430, -98], pulgar: [-380, 96] }, dib(g) { g.forma(pRect(380, -190, 620, 380), 'tema', { som: [0, -40] }); g.forma(pRect(330, -204, 70, 408), 'papel', { lw: 5 }); for (const [x, y] of [[40, 236], [70, 200], [104, 164]]) g.forma(pCapsula([290, 120], [x, y], 60, 40), 'segundo', { som: [0, -16], den: 0.25 }); g.forma(pSuave([[310, -160], [180, -190], [40, -186], [-200, -164], [-390, -150], [-436, -132], [-450, -104], [-436, -76], [-390, -62], [-200, -58], [30, -60], [84, 0], [30, 58], [-180, 56], [-345, 60], [-388, 74], [-402, 101], [-386, 128], [-340, 142], [-160, 152], [60, 176], [190, 184], [350, 160], [350, -160]], 6), 'segundo', { sem: 2 }); g.forma(pElipse(-404, -116, 30, 15, 14), 'papel', { sombra: false }); g.forma(pElipse(-360, 112, 28, 15, 14), 'papel', { sombra: false }); for (const [x, y] of [[-190, -146], [-150, 138]]) for (const d of [0, 18]) g.trazo([[x + d, y - (y < 0 ? 0 : 26)], [x + d + 4, y + (y < 0 ? 26 : 0)]], { lw: 5, c: 'tinta' }) } })
  pieza('x-esca-pulgar-indice', F, { pal: 'rojo', sobre: true, hold: 4.8, que: 'El pulgar y el índice marcan un espacio mínimo; la frase se achica en tres golpes hasta entrar entre los dos', a: 'por esto se te va' }, (g, t, p) => {
    const fin = 4.5, Y = 1290, S = 900, e = S / 900, TT = [1.05, 1.55, 2.05], n = TT.filter(q => t >= q).length, z0 = g.entra(p.a, 850, 118, { f: 'k', w: 700 }), an = g.mide(p.a, { f: 'k', w: 700, s: 100 }) / 100, z = [z0, z0 * 0.72, z0 * 0.58, min(60, 432 / an)][n], w = an * z + z * 0.7
    if (t >= fin) return; const empuje = i => va(t, TT[i] - 0.2, 0.2, 'in2'), entra = va(t, 2.35, 0.55, 'sua'), px = t < 0.35 ? 1300 : n === 0 ? mix(mix(1300, 1000, va(t, 0.35, 0.4)), 930, empuje(0)) : n === 1 ? mix(930, 700, empuje(1)) : n === 2 ? mix(700, 580, empuje(2)) : mix(580, 320, entra), x0 = mix(75, 338, n === 3 ? entra : 0)
    g.con('cartulina', () => g.objeto('19-pinza', px + 440 * e, Y, { s: S }))
    g.con('cartulina', () => { const a = g._papel; g._papel = true; g.forma(pRect(x0, Y - z * 0.72, w, z * 1.44), '#fffaf0', { sem: n }); g.txt(p.a, x0 + w / 2, Y, { f: 'k', w: 700, s: z, c: TINTA }); g._papel = a })
  })
}
