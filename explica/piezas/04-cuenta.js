// 04 · La cuenta para llenar: lo que cuesta tener setters, con casillas en blanco. Nunca un importe
{ const { pieza, familia, va, mix, cl, rnd, mide, paso, pRect, pElipse, pRedondo, TINTA, CREMA } = V9, { sin, cos, abs, min, max, floor, sqrt, PI } = Math, GR = PI / 180
  familia('cuenta', 'La cuenta para llenar', 'Lo que cuesta tener setters, con casillas en blanco para que cada uno ponga lo suyo')
  const IMP = { f: 'n', w: 700 }, MANO = { f: 'h', w: 700 }, enC = (g, fn) => g.con('cartulina', fn)
  // 'Fijo: _' → etiqueta y raya vacía. Devuelve dónde empieza la raya
  const ren = (g, s, x, y, an, o = {}) => { const e = o.e || IMP, r = /_$/.test(s), a = r ? s.slice(0, -1).trim() : s, z = g.entra(a, r ? an * 0.72 : an, o.s || 84, e), x0 = x + mide(a, { ...e, s: z }) + 28; g.txt(a, x, y, { ...e, s: z, a: 'i', c: o.c || TINTA, o: o.o }); if (r) g.trazo([[x0, y + z * 0.38], [x + an, y + z * 0.38]], { lw: 5, fija: true, c: o.c || 'tinta', k: o.k }); return x0 }
  // lápiz y mano puestos por la punta. La mano mira a la izquierda: r -90 baja del techo, r 90 sube desde el piso
  const lapiz = (g, x, y, s, r) => enC(g, () => g.objeto('lapiz', x + cos(r * GR) * s / 2, y + sin(r * GR) * s / 2, { s, r }))
  const mano = (g, x, y, s, r, o) => { const e = s / 900, c = cos(r * GR), q = sin(r * GR); enC(g, () => g.objeto('mano', x + (440 * c - 30 * q) * e, y + (440 * q + 30 * c) * e, { s, r, ...o })) }
  // escribir a mano: el texto aparece de izquierda a derecha y devuelve la punta del lápiz
  const aMano = (g, s, x, y, z, k, o = {}) => { const st = { ...MANO, s: z }, w = mide(s, st), u = cl(k); if (u > 0) g.recorta(c => c.rect(x - 20, y - z, w * u + 20 + (u >= 1 ? 30 : 0), z * 2), () => g.txt(s, x, y, { ...st, a: 'i', c: o.c || TINTA })); return [x + w * u, y + z * 0.2 + sin(u * s.length * 2.6) * z * 0.2] }
  // signo más de papel: a = largo del brazo, b = medio grueso. Girado 45° es un por
  const mas = (a, b) => [0, 1, 2, 3].flatMap(i => { const c = cos(i * PI / 2), s = sin(i * PI / 2); return [[a, -b], [a, b], [b, b]].map(([x, y]) => [x * c - y * s, x * s + y * c]) })
  const mezcla = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]

  // 1 · el rollo baja destapando renglones; al llegar al borde de la mesa no se terminó: sigue enrollándose
  pieza('x-cuen-recibo-largo', 'cuenta', { pal: 'bordo-mesa', hold: 6.4, que: 'Un recibo se desenrolla renglón por renglón y al llegar al borde de la mesa todavía queda rollo', tit: 'Tu setter', R: ['Fijo: _', 'Comisión: _', 'Buscarlo: _', 'Formarlo: _', 'Corregirlo: _', 'Reemplazarlo: _'] }, (g, t, p) => {
    const N = p.R.length, PA = 236, w = 760, x0 = 540 - w / 2, T = i => 0.45 + i * (0.8 - i * 0.03), fin = T(N - 2) + 0.55; let a = 0; for (let i = 0; i < N - 1; i++) a += va(t, T(i), 0.66, 'viaje')
    const vuelta = max(0, t - fin + 0.1), r = 74 + 46 * va(vuelta, 0, 2.2, 'out2'), Y = 336 + a * PA + 110 * va(t, T(N - 2), 0.66, 'viaje'), borde = 446 + (N - 1) * PA + 74, yr = min(Y, borde - r), giro = a * PA / 74 + vuelta * 5 * (1 - 0.25 * vuelta)
    g.camara([[0, 540, yr - mix(250, 520, va(t, 0.3, 1.8, 'sua')), 1.06]], () => {
      g.rect(-3000, borde, 7000, 3000, 0, '#3a3a30'); enC(g, () => { g.forma(pRect(-900, borde - 2, 2900, 92), 'tema', { fija: true })
        g.forma([[x0, -210], ...Array.from({ length: 19 }, (_, i) => [x0 + w * (i + 0.5) / 19, i % 2 ? -210 : -238]), [x0 + w, -210], [x0 + w, yr], [x0, yr]], 'papel', { fija: true }) })
      g.recorta(c => c.rect(x0, -400, w, yr + 400), () => { g.txt(p.tit, 540, -60, { f: 'k', w: 700, s: g.entra(p.tit, w - 130, 138, { f: 'k', w: 700 }), c: TINTA }); g.trazo([[x0 + 60, 58], [x0 + w - 60, 58]], { lw: 7, dash: [22, 20], fija: true, c: 'tinta' }); p.R.forEach((s, i) => ren(g, s, x0 + 60, 176 + i * PA, w - 120, { s: 100 })) })
      enC(g, () => { g.rect(x0 + 8, yr + r - 6, w, 26, 0, 'rgba(30,28,18,.28)'); g.forma(pRect(x0 - 8, yr - r, w + 16, r * 2), 'papel', { fija: true, som: [0, -r * 0.62], den: 0.3 }); for (let i = 0; i < 7; i++) { const q = giro + i / 7 * PI * 2; if (cos(q) > 0.12) g.linea([[x0 - 6, yr + r * sin(q)], [x0 + w + 6, yr + r * sin(q)]], 'rgba(29,36,33,.34)', 2 + 3 * cos(q)) }
        // los cantos: la espiral que gira dice que ahí hay más papel
        for (const s of [-1, 1]) { const X = 540 + s * (w / 2 + 6); g.forma(pElipse(X, yr, 30, r + 3, 30), 'segundo', { fija: true, sombra: false }); g.linea(Array.from({ length: 46 }, (_, i) => { const q = i / 45, v = giro + q * 17; return [X + cos(v) * 26 * q, yr + sin(v) * (r - 4) * q] }), TINTA, 3.5) } })
    })
  })

  // 2 · tres tirones: cada hoja trae atada la siguiente
  { const H = [[540, 330, 640, 280, -4], [540, 668, 690, 290, 4], [540, 1034, 800, 350, -2.5]]
    pieza('x-cuen-hojas-atadas', 'cuenta', { pal: 'bordo-mesa', hold: 5.6, que: 'De un sobre salen hojas atadas entre sí, como pañuelos de mago', a: 'Sueldo', b: 'Extras', c: 'Tus *horas' }, (g, t, p) => {
      const K = [[0.3, 0.55], [1.35, 0.6], [2.5, 0.8]], y = [330, 330, 312].reduce((s, d, i) => s - d * va(t, K[i][0], K[i][1], 'viaje'), 972), so = { s: 940, k: 1 }, vib = K.reduce((s, [a, d]) => { const u = t - a - d * 0.7; return s + (u > 0 ? 3 * Math.exp(-u * 5) * sin(u * 16) : 0) }, 0)
      g.camara([[0, 540, 1080, 1.12], [1.35, 540, 960, 1, 1.9, 'abre']], () => {
        enC(g, () => g.objeto('sobre', 540, 1520, { ...so, capa: 'atras' }))
        g.recorta(c => c.rect(-400, -900, 1880, 2650), () => { g.pliego(640, 1440, 460, 380, { r: 11, sem: 7 }); [p.a, p.b, p.c].forEach((s, i) => { const [hx, hy, w, h, r] = H[i], ul = i === 2
          g.pliego(hx, hy + y, w, h, { r: r + vib * (i % 2 ? -1 : 1), tono: ul ? 'tema' : 'papel', sem: i }, () => enC(g, () => { g.titular(s, w / 2, h / 2 - (ul ? 0 : 20), { a: 'c', s: ul ? 158 : 118, an: w - 90, lin: 1, quieto: !ul, t0: K[2][0] + 0.25, clave: K[2][0] + 0.85, c: ul ? CREMA : TINTA }); if (!ul) g.trazo([[90, h - 66], [w - 90, h - 66]], { lw: 5, fija: true, c: 'tinta' }) })) })
          for (const [i, nx] of [[0, 372], [1, 716]]) { const ny = (H[i][1] + H[i][3] / 2 + H[i + 1][1] - H[i + 1][3] / 2) / 2 + y; g.dib(nx, ny, { r: (i ? 0.2 : -0.15) + vib * 0.03 }, () => enC(g, () => { for (const s of [-1, 1]) g.forma([[0, -16], [s * 88, -50], [s * 74, 0], [s * 92, 44], [0, 16]], 'segundo', { fija: true }); g.forma(pElipse(0, 0, 26, 30, 14), 'papel', { fija: true }) })) } })
        enC(g, () => g.objeto('sobre', 540, 1520, { ...so, capa: 'delante' })); mano(g, 560, H[0][1] - 90 + y, 640, -90, { agarra: true })
      })
    }) }

  // 3 · la operación queda armada y el lápiz se queda esperando donde va el resultado
  pieza('x-cuen-suma-a-mano', 'cuenta', { pal: 'bordo-mesa', hold: 5.8, que: 'Un lápiz arma la cuenta, traza la raya del total y se queda apoyado sin escribir', a: 'horas por semana', b: 'setters', c: 'total' }, (g, t, p) => {
    const X = 132, an = 816, z1 = g.entra(p.a, 610, 132, MANO), z2 = g.entra(p.b, 430, z1 * 1.12, MANO), Y = [520, 780, 940, 1140],w1 = mide(p.a, { ...MANO, s: z1 }), w2 = mide(p.b, { ...MANO, s: z2 }), F = X + an
    const k = [va(t, 0.15, 0.85, 'lin'), va(t, 1.1, 0.25), va(t, 1.55, 0.16, 'lin'), va(t, 1.75, 0.5, 'lin'), va(t, 2.35, 0.25), va(t, 2.85, 0.4, 'sua'), va(t, 3.45, 0.35, 'lin')], quieto = [X + 372, Y[3] + 42]
    g.camara([[0, 540, 900, 1.04], [3.4, 542, 1000, 1.15, 1.5, 'viaje']], () => {
      g.pliego(540, 900, 940, 1290, { r: -1.4 }, (c, w, h) => { for (let i = 0; i < 11; i++) g.linea([[20, 130 + i * 108], [w - 20, 130 + i * 108]], 'rgba(107,35,64,.16)', 3); g.linea([[60, 10], [60, h - 10]], 'rgba(107,35,64,.34)', 4) })
      const q = [aMano(g, p.a, X, Y[0], z1, k[0]), [mix(X + w1 + 24, F, k[1]), Y[0] + 46], 0, aMano(g, p.b, X + 116, Y[1], z2, k[3]), [mix(X + 116 + w2 + 24, F, k[4]), Y[1] + 46], [mix(X, F, k[5]), Y[2] - 8 * k[5]], aMano(g, p.c, X, Y[3], 150, k[6])]
      g.trazo([[X + w1 + 24, Y[0] + 46], [F, Y[0] + 46]], { k: k[1], lw: 6, c: 'tinta' }); g.trazo([[X + 116 + w2 + 24, Y[1] + 46], [F, Y[1] + 46]], { k: k[4], lw: 6, c: 'tinta' }); g.trazo([[X, Y[2]], [F, Y[2] - 8]], { k: k[5], lw: 11, c: 'tema' })
      // el lugar del resultado queda señalado y vacío: es lo que hay que mirar mientras el lápiz espera
      const xt = X + mide(p.c, { ...MANO, s: 150 }) + 44; g.recuadro({ x: (xt + F) / 2, y: Y[3] - 4, w: F - xt, h: 150 }, { t0: 4.05, aire: 0, lw: 6 })
      const A = [[X + 8, Y[1] - 30], [X + 74, Y[1] + 40]], B = [[X + 74, Y[1] - 30], [X + 8, Y[1] + 40]]; g.trazo(A, { k: cl(k[2] * 2), lw: 9, c: 'tema' }); g.trazo(B, { k: cl(k[2] * 2 - 1), lw: 9, c: 'tema' }); q[2] = k[2] < 0.5 ? mezcla(...A, k[2] * 2) : mezcla(...B, k[2] * 2 - 1)
      // la punta sigue el último trazo empezado; entre uno y otro viaja levantada
      const T = [[0.15, 0.85], [1.1, 0.25], [1.55, 0.16], [1.75, 0.5], [2.35, 0.25], [2.85, 0.4], [3.45, 0.35]]; let i = T.length - 1; while (i > 0 && t < T[i][0] - 0.16) i--; let P = q[i]; if (i && t < T[i][0]) P = mezcla(q[i - 1], q[i], va(t, T[i][0] - 0.16, 0.16, 'sua')); const e = va(t, 3.85, 0.4, 'sua'), toc = [4.6, 4.85].reduce((s, a) => s + (t > a && t < a + 0.16 ? sin((t - a) / 0.16 * PI) : 0), 0); P = mezcla(P, quieto, e); lapiz(g, P[0] + 4, P[1] - toc * 26 - sin(e * PI) * 30, 760, 52 - toc * 2)
    })
  })

  // 4 · la hoja corta estaba doblada: se abre una vez, y otra
  { const AL = 446, Y0 = 200, w = 880, x0 = 100
    pieza('x-cuen-desdobla', 'cuenta', { pal: 'bordo-mesa', hold: 5.8, que: 'Media hoja prolija se desdobla dos veces: abajo había el doble', a: 'Lo que pagás', A: ['Fijo: _', 'Comisión: _'], b: 'Lo que *perdés', B: ['Buscarlo: _', 'Formarlo: _', 'Leerle los chats: _', 'Corregirlo: _', 'Volver a empezar: _'] }, (g, t, p) => {
      const abre = a => t < a ? 0 : mix(0.44, 1, va(t, a, 0.6, 'sua')), k = [abre(1.2), abre(2.3)], largo = q => -cos(PI * q) * AL
      const hoja = (y, q, fn) => { const h = largo(q); if (h < 4) return; const ab = 40 * sin(PI * q); enC(g, () => g.forma([[x0, y], [x0 + w, y], [x0 + w + ab, y + h], [x0 - ab, y + h]], 'papel', { fija: true })); g.en(0, y, { sy: h / AL }, () => fn()); if (q < 1) g.poli([[x0, y], [x0 + w, y], [x0 + w + ab, y + h], [x0 - ab, y + h]], `rgba(40,34,20,${(0.34 * (1 - h / AL)).toFixed(3)})`); g.linea([[x0 + 6, y], [x0 + w - 6, y]], 'rgba(60,50,30,.3)', 4) }
      const y1 = Y0 + AL, y2 = y1 + max(0, largo(k[0])), y3 = y2 + max(0, largo(k[1])), my = mix(2150, y3 - 24, va(t, 0.62, 0.45, 'borde')) + 900 * va(t, 3.05, 0.45, 'in2')
      g.camara([[0, 540, 500, 1.12], [1.15, 540, 860, 1, 1.7, 'abre']], () => {
        if (k[0] >= 1) hoja(y2, k[1], () => p.B.slice(2, 5).forEach((s, i) => ren(g, s, x0 + 70, 92 + i * 132, w - 140, { s: 86 })))
        hoja(y1, k[0], () => { g.titular(p.b, x0 + 70, 110, { s: 104, an: w - 140, t0: 1.3, clave: 3.3, lin: 1 }); p.B.slice(0, 2).forEach((s, i) => ren(g, s, x0 + 70, 250 + i * 126, w - 140, { s: 86 })) })
        hoja(Y0, 1, () => { g.txt(p.a, x0 + 70, 110, { f: 'k', w: 700, a: 'i', c: TINTA, s: g.entra(p.a, w - 140, 104, { f: 'k', w: 700 }) }); p.A.slice(0, 2).forEach((s, i) => ren(g, s, x0 + 70, 250 + i * 126, w - 140, { s: 86 })) })
        if (t > 0.6 && t < 3.6) mano(g, 660, my, 640, 90, { agarra: true })
      })
    }) }

  // 5 · tres tandas de rayado tapan el mes y la cámara se queda con los días en blanco
  { const C = 128, F = 146, gx = 92, gy = 500, cen = d => [gx + C * ((d - 1) % 7 + 0.5), gy + F * (floor((d - 1) / 7) + 0.5)], TAN = [[1, 9, 0.45], [10, 20, 1.3], [21, 28, 2.25]]
    pieza('x-cuen-almanaque', 'cuenta', { pal: 'bordo-mesa', hold: 6, que: 'Tres rayados cubren un mes por tandas; la cámara va a los pocos días en blanco', mes: 'agosto', R: ['buscar', 'formar', 'revisar'], a: 'Días para *vender' }, (g, t, p) => {
      g.camara([[0, 540, 880, 1], [3.35, 352, 1190, 1.62, 1.5, 'viaje']], () => {
        g.pliego(540, 880, 984, 1280, { r: 0 }, (c, w) => { g.rect(0, 0, w, 210, 0, g.P.ac); g.txt(p.mes, w / 2, 112, { f: 'k', w: 700, s: g.entra(p.mes, w - 140, 150, { f: 'k', w: 700 }), c: CREMA }) })
        for (let d = 1; d <= 31; d++) { const [x, y] = cen(d), b = pRect(x - C / 2 + 5, y - F / 2 + 5, C - 10, F - 10), j = TAN.findIndex(q => d >= q[0] && d <= q[1]); g.poli(b, null, '#b5a98a', 4); g.txt(String(d), x, y, { ...IMP, s: 62, c: TINTA })
          if (j >= 0) { const n = d - TAN[j][0], k = va(paso(t, 24), TAN[j][2] + n * 0.05, 0.16, 'lin'); if (k > 0) g.recorta(c => c.rect(x - C / 2, y - F / 2, C * k, F), () => { if (j === 2) g.rect(x - C / 2 + 5, y - F / 2 + 5, C - 10, F - 10, 0, g.P.ac); else g.trama(b, j ? { den: 0.5, c: 'tema' } : { rayas: true, den: 0.5, c: 'tema' }) }) } }
        TAN.forEach(([a, b, t0], j) => { const s = p.R[j], z = 104, w = mide(s, { f: 'k', w: 700, s: z }) + 64, tw = t0 + (b - a) * 0.05 + 0.1; if (t >= tw) g.pliego(108 + w / 2, [573, 792, 1011][j], w, 118, { t0: tw - 0.32, sem: j }, (c, w1, h1) => g.txt(s, w1 / 2, h1 / 2 + 2, { f: 'k', w: 700, s: z, c: TINTA })) })
        g.recuadro({ x: gx + C * 1.5, y: gy + F * 4.5, w: C * 3 - 34, h: F - 22 }, { t0: 4.3, aire: 8, lw: 5 }); for (const d of [29, 30, 31]) if (t > 4.3) g.txt(String(d), ...cen(d), { ...IMP, s: 62, c: TINTA })
        g.titular(p.a, gx, 1318, { t0: 4.45, clave: 4.85, s: 78, an: 560 })
      })
    }) }

  // 6 · el carbónico: lo mismo, con otro nombre en la copia
  // corta un polígono por la recta y = f + a·x: [lo que queda arriba, lo de abajo reflejado sobre la recta]
  const pliegue = (P, f, a) => { const s = q => q[1] - f - a * q[0], A = [], B = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = s(p), v = s(q); (u <= 0 ? A : B).push(p); if (u * v < 0) { const m = mezcla(p, q, u / (u - v)); A.push(m); B.push(m) } }); const n = 1 + a * a; return [A, B.map(p => { const d = s(p) / n; return [p[0] + 2 * a * d, p[1] - 2 * d] })] }
  pieza('x-cuen-carbonico', 'cuenta', { pal: 'bordo-mesa', hold: 5.6, que: 'Se escribe en la hoja de arriba, se levanta con su carbónico y en la copia el renglón dice otra cosa', a: 'venta nueva', b: 'lo que le toca' }, (g, t, p) => {
    const w = 880, h = 1060, x = 100, y = 420, k = [va(t, 0.2, 0.9, 'lin'), va(t, 1.25, 0.55, 'lin')], u = va(t, 2.35, 1.05, 'viaje'), z = g.entra(p.a, w - 150, 176, MANO), z2 = g.entra(p.b, w - 150, 176, MANO), CJ = [[80, 620], [800, 612], [796, 860], [86, 866], [80, 620]]
    const guias = () => { for (let i = 0; i < 5; i++) g.linea([[70, 230 + i * 180], [w - 70, 230 + i * 180]], 'rgba(107,35,64,.16)', 3) }
    g.camara([[0, 540, 1010, 1.05], [2.3, 540, 930, 1, 1.4, 'abre']], () => g.en(x, y, {}, () => {
      enC(g, () => { g.forma(pRect(16, 20, w, h), 'segundo', { fija: true }) }); g.en(16, 20, {}, () => { guias(); g.txt(p.b, 80, 470, { ...MANO, s: z2, a: 'i', c: g.P.ac }); g.trazo(CJ, { lw: 10, c: 'tema', fija: true }) })
      const [A, B] = pliegue(pRect(0, 0, w, h), mix(h + 5, 300, u), -0.1 * sin(PI * u * 0.92)); enC(g, () => g.forma(A, 'papel', { fija: true })); let P
      g.recorta(c => { c.moveTo(...A[0]); A.slice(1).forEach(q => c.lineTo(...q)) }, () => { guias(); P = aMano(g, p.a, 80, 470, z, k[0]); g.trazo(CJ, { k: k[1], lw: 10, c: 'tinta' }) })
      if (B.length > 2) enC(g, () => { g.forma(B, 'oscuro', { fija: true, som: [0, 26 + 30 * u], den: 0.3 }) })
      if (t < 2.5) { const Q = k[1] > 0 ? V9.punto(CJ, k[1]) : mezcla(P, CJ[0], va(t, 1.1, 0.15, 'sua')), s = va(t, 1.9, 0.5, 'in2'); lapiz(g, Q[0] + 900 * s, Q[1] + 500 * s, 760, 50) }
    }))
  })

  // 7 · de arriba parece un papel solo; a ras de mesa se ve la pila
  { const N = 20, G = 36, W = 830, D = 640, HO = Array.from({ length: N }, (_, i) => ({ r: i === N - 1 ? 0 : (rnd(i, 4) - 0.5) * 0.09, x: i === N - 1 ? 0 : (rnd(i, 5) - 0.5) * 26, y: i === N - 1 ? 0 : (rnd(i, 6) - 0.5) * 20 })), cae = (i, m) => i < m ? 0.02 + i * 0.54 : 0.02 + m * 0.54 + (i - m) * 0.055
    pieza('x-cuen-de-canto', 'cuenta', { pal: 'bordo-mesa', hold: 6.5, que: 'Papelitos encimados vistos de arriba parecen uno; la cámara baja y se ve la pila', R: ['Buscarlo', 'Formarlo', 'Corregirlo', 'Reemplazarlo'], ult: 'Sueldo', a: 'Visto de arriba, *uno' }, (g, t, p) => {
      const m = p.R.length, k = va(t, 3.65, 1.25, 'viaje'), e = mix(90, 10, k) * GR, sE = sin(e), cE = cos(e), Yb = mix(960, 1390, k), P = (x, y, z) => [540 + x, Yb + y * sE - z * cE], lin = (q, f) => g.poli(q, f, TINTA, 3.5)
      g.rect(0, 0, 1080, 1920, 0, '#a5a18c'); g.poli([P(-900, -1300, 0), P(900, -1300, 0), P(900, 1100, 0), P(-900, 1100, 0)], g.P.bg); g.rect(-20, P(0, 1100, 0)[1], 1120, 900, 0, g.P.ac); g.poli([P(-W / 2 + 18, -D / 2, 0), P(W / 2 + 46, -D / 2 + 20, 0), P(W / 2 + 46, D / 2 + 34, 0), P(-W / 2 + 24, D / 2 + 34, 0)], 'rgba(30,28,18,.25)')
      HO.forEach((q, i) => { const u = (t - cae(i, m)) / 0.2; if (u < 0) return; const f = 1 + 0.55 * (1 - cl(u)) ** 2, c = cos(q.r), s = sin(q.r), E = (x, y, z) => P((x * c - y * s + q.x) * f, (x * s + y * c + q.y) * f, z * G), Q = [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]], n = i + 1, pa = ['#f3ebd8', '#e6d9bc', '#fffaf0'][i % 3], nom = i === N - 1 ? p.ult : p.R[i]
        g.en(0, 0, { o: cl(u * 3) }, () => { if (k > 0) { lin([E(...Q[3], n), E(...Q[2], n), E(...Q[2], n - 1), E(...Q[3], n - 1)], i % 4 === 3 ? '#a8788a' : pa) } if (k < 0.02 || i === N - 1 || k < 0.98) { lin(Q.map(v => E(...v, n)), pa); if (nom && sE > 0.24) { const o = P(q.x, q.y, n * G); g.c.save(); g.c.transform(c * f, s * sE * f, -s * f, c * sE * f, o[0], o[1]); g.txt(nom, 0, 0, { f: 'k', w: 700, s: g.entra(nom, W - 100, 170,{ f: 'k', w: 700 }), c: TINTA }); g.c.restore() } } else lin(Q.map(v => E(...v, n)), pa) }) })
      g.luzMesa(); g.titular(p.a, 90, 260, { t0: 4.65, clave: 5.25, s: 124 })
    }) }

  // 8 · un renglón engorda y empuja a los demás fuera de la hoja
  { const top = 420, bot = 1540, AL = 280, h1 = t => AL + 245 * va(t, 0.9, 0.5, 'viaje') + 275 * va(t, 1.9, 0.5, 'viaje') + 160 * va(t, 2.85, 0.45, 'viaje') + 160 * va(t, 4.05, 0.28, 'in2'), sale = [1, 2, 3].map(i => { let t = 0; while (t < 9 && top + h1(t) + (i - 0.45) * AL < bot) t += 0.01; return t })
    pieza('x-cuen-renglon-come', 'cuenta', { pal: 'bordo-mesa', hold: 5.6, que: 'En la lista del día un renglón engorda y saca a los demás de la hoja', tit: 'Tu día', a: 'Mandar|mensajes', R: ['*Vender', 'Dar sesiones', 'Grabar'] }, (g, t, p) => {
      const h = h1(t), n = p.a.split('|'), z = g.entra(p.a, 780, 260 / n.length), an = max(...n.map(s => mide(s, { f: 'n', w: 800, s: z }))), sx = mix(1, max(1, 780 / an), cl((h - AL) / (bot - top - AL)))
      g.camara([[0, 540, 960, 1]], () => {
        enC(g, () => g.forma(pRect(90, 230, 900, bot - 230), 'papel', { fija: true })); g.txt(p.tit, 150, 330, { f: 'k', w: 700, s: g.entra(p.tit, 760, 124, { f: 'k', w: 700 }), a: 'i', c: TINTA })
        p.R.map((s, j) => [s, j]).reverse().forEach(([s, j]) => { const T = sale[j], u = t - T, y = top + (u > 0 ? h1(T) : h) + (j + 0.5) * AL, cla = s[0] === '*', st = { ...IMP, s: g.entra(s, 760, 116, IMP), a: 'i', c: TINTA }
          g.dib(540 + max(0, u) * 40, y + 2100 * max(0, u) ** 2, { r: max(0, u) * (j % 2 ? -0.5 : 0.55) }, () => { if (y + AL / 2 > bot + 4) enC(g, () => g.forma(pRect(-450, -AL / 2 + 30, 900, AL - 60), 'papel', { fija: true })); else g.linea([[-390, AL / 2 - 4], [390, AL / 2 - 4]], '#b5a98a', 4); cla ? g.titular(s, -390, 0, { quieto: true, s: 140 }) : g.txt(s, -390, 0, st) }) })
        enC(g, () => g.forma(pRect(90, top, 900, min(h, bot - top + 14)), 'tema', { fija: true })); g.en(150, top + min(h, bot - top) / 2, { sx, sy: h / AL }, () => n.forEach((s, i) => g.txt(s, 0, (i - (n.length - 1) / 2) * z * 0.94 + 4, { f: 'n', w: 800, s: z, a: 'i', c: CREMA })))
      }, { acerca: 0.006 })
    }) }

  // 9 · la cuenta cerrada se vuelve a abrir: el total nunca se queda quieto
  pieza('x-cuen-faltaba', 'cuenta', { pal: 'bordo-mesa', hold: 6.2, que: 'A una cuenta cerrada le intercalan renglones y la raya del total baja hasta el pie', tit: 'Tu setter', A: ['Sueldo: _', 'Comisión: _'], B: ['Buscarlo: _', 'Formarlo: _', 'Corregirlo: _'], n1: 'faltaba esto', n2: 'y esto', n3: 'y esto', tot: 'Total: _' }, (g, t, p) => {
    const T = [1.0, 2.55, 3.9], X = 160, an = 760, PA = 172, y0 = 500, N = [p.n1, p.n2, p.n3], n = T.reduce((s, a) => s + va(t, a, 0.4, 'viaje'), 2), yR = y0 + (n - 0.42) * PA, i1 = T.filter(a => t >= a).length
    g.camara([[0, 540, 830, 1.1], [1.0, 540, 925, 1, 3, 'sua']], () => {
      enC(g, () => g.forma(pRect(80, 220, 920, 1330), 'papel', { fija: true })); g.txt(p.tit, X, 345, { f: 'k', w: 700, a: 'i', c: TINTA, s: g.entra(p.tit, an, 124, { f: 'k', w: 700 }) })
      p.A.forEach((s, i) => ren(g, s, X, y0 + i * PA, an, { s: 100 }))
      p.B.slice(0, 3).forEach((s, i) => { const k = va(t, T[i] + 0.12, 0.42, 'borde'); if (k <= 0) return; const y = y0 + (i + 2) * PA; g.en(1100 * (1 - k), y, { r: 0.05 * (1 - k) }, () => { const x1 = ren(g, s, X, 0, an, { s: 100, c: g.P.ac }); if (t < (T[i + 1] ?? 99)) g.anota(N[i], (x1 + X + an) / 2, -4, { t0: T[i] + 0.5, s: 100, an: X + an - x1 - 20, r: -4, d: 0.4, c: 'tema' }) }) })
      // la raya se borra desde la izquierda y se vuelve a trazar más abajo
      const a = T[i1 - 1], u = i1 ? t - a : 9, yv = y0 + (i1 + 1 - 0.42) * PA, yn = y0 + (i1 + 2 - 0.42) * PA; if (u < 0.2) g.trazo([[X, yv], [X + an, yv]], { k0: va(u, 0, 0.2, 'lin'), k: 1, lw: 11, c: 'tinta' }); else g.trazo([[X, yn], [X + an, yn]], { k: i1 ? va(u, 0.45, 0.35, 'sua') : 1, lw: 11, c: 'tinta' })
      ren(g, p.tot, X, yR + 108, an, { s: 118, e: { f: 'k', w: 700 } })
    })
  })

  // 10 · la casa a oscuras y el medidor girando
  V9.nuevo('04-medidor', { w: 420, h: 620, p: { rueda: [0, 60] }, dib(g, o) { const f = o.fase || 0; g.forma(pRect(-16, -480, 32, 200), 'tinta', { lw: 4 }); g.forma(pRedondo(-210, -300, 420, 610, 46), 'tema', { som: [-24, -18] }); g.forma(pRedondo(-172, -262, 344, 440, 26), 'papel', { som: [-18, 0], den: 0.2 }); g.forma(pRect(-9, -258, 18, 260), 'segundo', { lw: 4 })
    const Y = -140, H = 30, cara = (a, r) => [r * cos(a), Y + r * 0.31 * sin(a)]; g.forma([...pElipse(0, Y, 146, 45, 24, 0, PI), ...pElipse(0, Y + H, 146, 45, 24, 0, PI).reverse()], 'oscuro', { lw: 4 }); g.forma(pElipse(0, Y, 146, 45, 44), 'claro', { lw: 4.5 })
    // la cuña clara pasa por la cara de la rueda y por el canto: es lo que se ve girar
    g.poli([[0, Y], ...[-0.3, -0.15, 0, 0.15, 0.3].map(d => cara(f + d, 143))], CREMA); const s = sin(f); if (s > 0.1) { const a = 144 * cos(f), b = Y + 45 * s, an = 40 * s; g.poli([[a - an, b], [a + an, b], [a + an, b + H - 3], [a - an, b + H - 3]], CREMA) } g.forma(pElipse(0, Y, 15, 7, 14), 'tinta', { lw: 3 })
    // el contador, en blanco: casillas para llenar
    for (let i = 0; i < 4; i++) g.forma(pRect(-140 + i * 71, 40, 66, 92), 'segundo', { lw: 4 }); g.forma(pRedondo(-70, 218, 140, 44, 12), 'papel', { lw: 4 }) } })
  pieza('x-cuen-medidor', 'cuenta', { pal: 'bordo', hold: 5.8, que: 'La casa está a oscuras y la cámara va al medidor: la rueda sigue girando', cartel: 'cerrado', a: 'Corre aunque|no *vendas' }, (g, t, p) => {
    g.camara([[0, 540, 960, 0.94], [1.1, 780, 1226, 4.1, 2, 'viaje']], (c, C) => { const e0 = g._e; g._e = C.z; try {
      g.piso(1560); g.forma([[60, 640], [540, 330], [1020, 640]], 'tema', { som: [0, -26 / C.z] }); g.forma(pRect(120, 640, 840, 920), 'segundo', {})
      g.objeto('ventana', 300, 810, { s: 210 }); g.objeto('ventana', 780, 810, { s: 210 }); g.objeto('puerta', 390, 1284, { s: 308 }); g.objeto('cartel', 390, 1150, { s: 250, tx: p.cartel }); g.objeto('04-medidor', 780, 1290, { s: 124, fase: t * 4.2 })
    } finally { g._e = e0 } })
    g.titular(p.a, 90, 250, { t0: 3.1, clave: 3.75, s: 140 })
  })

  // 11 · cada venta agrega un piso y el corte lo atraviesa: la porción crece con la torta
  { const AL = 148, X0 = 88, W1 = 560, W2 = 236, B = 1476, T = [-2, 0.75, 1.7, 2.5, 3.15]
    pieza('x-cuen-torta', 'cuenta', { pal: 'bordo', hold: 5.8, que: 'Una torta de perfil suma pisos y la porción cortada crece con ella', a: 'tu venta', b: 'su|parte', tit: 'Crece la venta, crece la *porción' }, (g, t, p) => {
      const crema = (x, w, y) => g.forma([[x, y - 8], [x + w, y - 8], ...Array.from({ length: 25 }, (_, i) => { const u = 1 - i / 24; return [x + w * u, y + 26 + 13 * sin(u * w / 26)] })], 'papel', { lw: 5 })
      g.camara([[0, 540, 1240, 1], [0.8, 540, 960, 1, 2.7, 'sua']], () => { g.piso(1540); g.forma(pRect(490, B + 20, 100, 50), 'segundo'); g.forma(pRedondo(48, B, 984, 34, 16), 'segundo', { som: [0, -12] })
      T.forEach((a, j) => { const u = (t - a) / 0.34; if (u < 0) return; const y = B - (j + 1) * AL - 1300 * (1 - cl(u) ** 2), q = va(t, a + 0.52, 0.42, 'sua')
        g.forma(pRect(X0, y, W1, AL), 'segundo', { som: [-24, 0], den: 0.25, sem: j }); g.forma(pRect(X0 + W1 + 108 * q, y, W2, AL), q > 0 ? 'tema' : 'segundo', { som: [-24, 0], den: 0.25, sem: j + 9 }); crema(X0, W1, y); crema(X0 + W1 + 108 * q, W2, y)
        if (!j) { g.txt(p.a, X0 + W1 / 2, y + 94, { f: 'k', w: 700, s: g.entra(p.a, W1 - 90, 92, { f: 'k', w: 700 }) }); const n = p.b.split('|'), z = g.entra(p.b, W2 - 40, 58, { f: 'n', w: 800 }); n.forEach((s, i) => g.txt(s, X0 + W1 + 108 + W2 / 2, y + 90 + (i - (n.length - 1) / 2) * 52, { f: 'n', w: 800, s: z, c: CREMA })) }
        if (u > 1.05 && q < 0.02 && j) g.trazo([[X0 + W1, y - 40], [X0 + W1, y + AL]], { t0: a + 0.36, d: 0.16, lw: 9 }) }) })
      g.titular(p.tit, 90, 215, { t0: 3.7, clave: 4.55, s: 124 })
    }) }

  // 12 · la semana en horas: los huecos que quedaron se juntan y son una esquina
  { const C = 122, gx = 113, gy = 560, BL = [[3, 2, 6, 4, 'tema'], [0, 6, 3, 7, 'tema'], [3, 5, 3, 5, 'tema'], [0, 0, 2, 2, 'rayas'], [0, 3, 2, 5, 'rayas'], [4, 5, 6, 7, 'claro'], [3, 0, 6, 1, 'claro']], VAC = [[1, 1], [4, 0], [2, 4], [6, 3], [0, 6], [4, 5]], ESQ = [[5, 5], [6, 5], [5, 6], [6, 6], [5, 7], [6, 7]]
    const CEL = []; BL.forEach(([a, b, c, d, n], j) => { let i = 0; for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) if (!VAC.some(v => v[0] === x && v[1] === y)) { const e = ESQ.findIndex(v => v[0] === x && v[1] === y); CEL.push({ x, y, n, a: 0.35 + j * 0.36 + i++ * 0.028, va: e < 0 ? null : VAC[e], e }) } })
    pieza('x-cuen-semana', 'cuenta', { pal: 'bordo-plano', hold: 5.6, que: 'Una semana en cuadraditos de hora se pinta por bloques y los blancos se juntan en una esquina', D: ['L', 'M', 'M', 'J', 'V', 'S', 'D'], R: ['leer chats', 'corregir', 'reuniones'], a: 'Lo que te|queda a *vos' }, (g, t, p) => {
      const P = (x, y) => [gx + C * (x + 0.5), gy + C * (y + 0.5)], Q = (x, y) => pRect(x - 50, y - 50, 100, 100), tm = e => 3.05 + e * 0.1, nb = floor((t - 0.35) / 0.36), i = t < 0.35 ? -1 : nb < 7 ? { tema: 0, rayas: 1, claro: 2 }[BL[max(0, nb)][4]] : -1
      p.D.slice(0, 7).forEach((s, j) => g.txt(s, gx + C * (j + 0.5), 500, { ...IMP, s: 62, c: g.P.mu }))
      for (let y = 0; y < 8; y++) for (let x = 0; x < 7; x++) g.rect(...P(x, y).map(v => v - 50), 100, 100, 0, null, g.P.ln, 4)
      for (const q of CEL) { const k = va(paso(t, 24), q.a, 0.14); if (k <= 0) continue; const [x, y] = q.va ? mezcla(P(q.x, q.y), P(...q.va), va(t, tm(q.e), 0.75, 'viaje')) : P(q.x, q.y); g.dib(x, y, { s: mix(0.6, 1, k) }, () => g.forma(Q(0, 0), q.n === 'rayas' ? 'papel' : q.n, { lw: 4, rayas: q.n === 'rayas' ? 0.4 : 0, sem: q.x + q.y * 7 })) }
      g.rect(gx - 12, gy - 12, C * 7 + 24, C * 8 + 24, 0, g.P.bg + Math.round(150 * va(t, 3.75, 0.5, 'sua')).toString(16).padStart(2, '0')); const op = va(t, 2.75, 0.25, 'lin'); if (op > 0) VAC.forEach((v, e) => { const k = va(t, tm(e), 0.75, 'viaje'), [x, y] = mezcla(P(...v), P(...ESQ[e]), k); g.en(0, 0, { o: op }, () => g.forma(Q(x, y - 26 * sin(PI * k)), '#fffdf6', { lw: 9, sem: e })) })
      if (i >= 0) g.txt(p.R[i], gx, 330, { f: 'k', w: 700, a: 'i', s: g.entra(p.R[i], 860, 132, { f: 'k', w: 700 }) }); g.titular(p.a, gx - 4, 205, { t0: 3.95, clave: 4.4, s: 138 })
    }) }

  // 13 · cobran, salen por un lado y vuelven a la fila por el otro
  pieza('x-cuen-ventanilla', 'cuenta', { pal: 'bordo-teatro', hold: 6.4, que: 'Tres setters cobran en la ventanilla y vuelven a la fila con los sobres que ya cobraron en la mano', cartel: 'Pagos', tit: 'Siempre es día|de *pago' }, (g, t, p) => {
    const X = 640, S = 640, Y = 1510 - 0.56 * S, PE = 1.15, o = { s: S, tx: p.cartel }, carta = q => q.objeto('sobre', 26, 6, { s: 170 }), f = ((t + 0.75) % PE + PE) % PE, dando = f > 0.35 && f < 0.95
    g.tablas(1510); g.objeto('mostrador', X, Y, { ...o, capa: 'atras' }); g.recorta(c => c.rect(0, 0, 1080, 1400), () => g.figura(X + 60, 1530, 610, { rol: 'vos', mira: -1, pose: dando ? 'ofrece' : 'parado', lleva: dando && f < 0.75 ? carta : null })); g.objeto('mostrador', X, Y, { ...o, capa: 'delante' })
    for (let j = 7; j >= -2; j--) { const a = j * PE - 2.3, u = t - a; if (u < 0 || u > 4) continue; const q = ((j % 3) + 3) % 3, co = u > PE + 1.15, n = max(0, floor((j + 2) / 3)) + (co ? 1 : 0), fajo = c => { for (let i = 0; i < n; i++) c.objeto('sobre', 26 + (i % 2 ? 7 : 0), 6 - i * 34, { s: 170, r: i % 2 ? 4 : 0 }) } // vuelve con lo que ya cobró: así se ve la vuelta
      g.figura(-170, 1625, 740, { rol: 'setter', t: u, pelo: ['corto', 'rulos', 'rodete'][q], ropa: ['papel', 'segundo', 'claro'][q], hace: [[0, 'camina', 200, 0.7], [PE, 'camina', 290, 0.6], [PE + 0.75, 'ofrece'], [PE * 2 + 0.05, 'camina', 1000, 1.25]], lleva: n ? fajo : null }) }
    g.telon(); g.titular(p.tit, 156, 330, { t0: 3.2, clave: 3.95, s: 112, an: 780 })
  })

  // 14 · la tiza se gasta con cada renglón y se parte en el igual
  pieza('x-cuen-tiza-corta', 'cuenta', { pal: 'noche', sobre: true, hold: 5.4, que: 'Una suma en tiza en el pecho: la tiza se acorta y se parte en el signo igual', R: ['el sueldo', '+ su comisión', '+ tu tiempo'] }, (g, t, p) => {
    const X = 70, T = [0.05, 1.05, 2.4], Y = [1188, 1346, 1504], LG = [250, 196, 140, 88], z = 184, tf = 5, cada = 0.062, tE = 3.55, punta = []; let fin = 0
    // la misma tiza en oscuro, corrida: apoyo para que se lea sobre un plano claro. La clara va dos veces: más cuerpo
    p.R.forEach((s, i) => { const o = { t0: T[i], s: z, an: i === 2 ? 720 : 900, a: 'i', cada, tf }; for (const d of [7, 3, -2]) g.tiza(s, X + d, Y[i] + d, { ...o, c: '#17231f' }); g.tiza(s, X, Y[i], o); const b = g.tiza(s, X + 2, Y[i], o), k = cl((t - T[i]) / ([...s].length * cada)); fin = b.x1; punta.push([mix(b.x0, b.x1, k), Y[i] + 26 * sin(k * 40)]) })
    // el igual va pegado al último renglón
    const xi = fin + 56, D = [[xi, Y[2] - 14], [xi + 156, Y[2] - 20], [xi, Y[2] + 50], [xi + 92, Y[2] + 47]]; for (const j of [0, 1]) for (const d of [5, 2]) g.trazo(D.slice(j * 2, j * 2 + 2).map(q => [q[0] + d, q[1] + d]), { t0: tE + j * 0.38, d: j ? 0.14 : 0.22, lw: 30, tf, c: '#17231f' })
    g.trazo(D.slice(0, 2), { t0: tE, d: 0.22, lw: 24, tf }); g.trazo(D.slice(2), { t0: tE + 0.38, d: 0.14, lw: 24, tf })
    let i = 2; while (i > 0 && t < T[i] - 0.22) i--; const kE = va(t, tE, 0.22, 'sua'), kF = va(t, tE + 0.38, 0.14, 'sua'); let P = punta[i]; if (i && t < T[i]) P = mezcla(punta[i - 1], [X, Y[i]], va(t, T[i] - 0.22, 0.22, 'sua'))
    if (t > tE - 0.22) P = t < tE ? mezcla(punta[2], D[0], va(t, tE - 0.22, 0.22, 'sua')) : kF > 0 ? mezcla(D[2], D[3], kF) : kE < 1 ? mezcla(D[0], D[1], kE) : mezcla(D[1], D[2], va(t, tE + 0.23, 0.14, 'sua'))
    const L = t > tE ? LG[3] : mix(LG[i], LG[i + 1], cl((t - T[i]) / ([...p.R[i]].length * cada))), roto = t - tE - 0.52, barra = (l, o = {}) => g.dib(P[0] + (o.x || 0), P[1] + (o.y || 0), { r: (o.r ?? -0.75) }, () => { g.poli(pRedondo(4, -19, l, 44, 12), 'rgba(12,15,13,.42)'); g.poli(pRedondo(0, -22, l, 44, 12), '#f4efe2'); g.rect(4, 8, l - 8, 11, 5, 'rgba(110,104,88,.35)') })
    if (roto < 0) barra(L + 8); else for (const [s, x] of [[-1, 0], [1, 44]]) { const u = roto; if (u < 1.2) barra(L / 2, { x: x * 0.7 + s * 190 * u, y: -x * 0.7 - 260 * u + 1900 * u * u, r: -0.75 + s * 7 * u }) }
  })

  // 15 · setters por horas, y la casilla del resultado viene hacia adelante vacía
  { const casilla = (g, w, h, s, z = 88) => { g.forma(pRect(-w / 2, -h / 2, w, h), 'papel'); g.txt(s, 0, -h / 2 + 66,{ ...IMP, s: g.entra(s, w - 40, z, IMP) }); g.trazo([[-w / 2 + 34, h / 2 - 38], [w / 2 - 34, h / 2 - 38]], { lw: 6, fija: true }) }
    pieza('x-cuen-tres-casillas', 'cuenta', { pal: 'bordo', sobre: true, hold: 4.8, que: 'Setters por horas: una mano trae hacia adelante la casilla del resultado, vacía', a: 'setters', b: 'horas', c: '¿cuánto?' }, (g, t, p) => {
      const tf = 4.55, y = 1190, k = va(t, 2.05, 0.7, 'viaje')
      g.recorte(192, y, { t0: 0, tf, r: -3 }, () => casilla(g, 246, 210, p.a)); g.recorte(370, y, { t0: 0.35, tf, modo: 'gira', r: 45 }, () => g.forma(mas(62, 17), 'tema')); g.recorte(546, y, { t0: 0.6, tf, r: 2 }, () => casilla(g, 246, 210, p.b))
      g.recorte(719, y, { t0: 1, tf }, () => { for (const s of [-1, 1]) g.forma(pRect(-37, s * 27 - 16, 74, 32), 'tema') })
      const w = mix(246, 800, k), h = mix(210, 250, k), x = mix(889, 540, k), yy = mix(y, 1420, k); g.recorte(x, yy, { t0: 1.2, tf, r: mix(3, -1.5, k) }, () => { g.forma(pRect(-w / 2, -h / 2, w, h), 'papel'); g.forma(pRect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52), null, { lw: 7, fija: true }) })
      const m = va(t, 1.6, 0.42, 'borde') - va(t, 2.85, 0.35, 'in2'); if (m > 0) g.con('cartulina', () => mano(g, mix(1250, x + w / 2 - 44, m), yy + 20, 560, 0, { agarra: true }))
      g.tira(p.c, 540, 232, { t0: 2.75, tf, s: 124 })
    }) }

  // 16 · bocados: cada cosa que pagás se lleva un pedazo de la venta
  { const BOC = [[1.0, [[972, 1096], [878, 1086], [990, 1186]]], [1.95, [[112, 1500], [206, 1498], [300, 1508], [98, 1408]]], [2.9, [[985, 1476], [985, 1376], [900, 1450], [884, 1360], [806, 1408], [780, 1492]]]], R = 76
    pieza('x-cuen-mordida', 'cuenta', { pal: 'bordo', sobre: true, hold: 4.9, que: 'A la hoja con la venta le sacan bocados y las letras quedan cortadas', a: 'tu venta', R: ['fijo', 'comisión', 'reemplazo'] }, (g, t, p) => {
      const tf = 4.65, n = BOC.filter(b => t >= b[0]).length, u = n ? t - BOC[n - 1][0] : 9, gol = u < 0.16 ? sin(u / 0.16 * PI) : 0, c = g.c; c.save(); if (t < tf) for (const [a, C] of BOC) C.forEach(([x, y], i) => { if (t < a + i * 0.05) return; c.beginPath(); c.rect(-500, -500, 2200, 3000); c.moveTo(x + R, y); c.arc(x, y, R, 0, PI * 2); c.clip('evenodd') })
      // sale en seco: con la pose de salida del kit la hoja volvía a verse entera un instante
      if (t < tf) g.recorte(540 + gol * 14, 1296 + gol * 8, { t0: 0, r: -2 + gol * 1.5 }, () => { g.forma(pRect(-440, -190, 880, 380), 'papel'); g.txt(p.a, 0, 4, { f: 'k', w: 700, s: g.entra(p.a, 790, 210, { f: 'k', w: 700 }) }) }); c.restore()
      BOC.forEach(([a, C], j) => { const v = t - a - 0.05; if (v > 0 && v < 1) for (let i = 0; i < 5; i++) { const [x, y] = C[i % C.length], z = 15 + 16 * rnd(i, j); g.dib(x + (rnd(i, j + 3) - 0.5) * 420 * v, y - 160 * v + 1700 * v * v, { r: v * 9 * (rnd(i, 5) - 0.5) }, () => g.con('cartulina', () => g.forma([[-z, -z * 0.7], [z, -z], [z * 0.7, z], [-z * 0.8, z * 0.8]], 'papel', { fija: true, sem: i }))) } })
      p.R.slice(0, 3).forEach((s, j) => g.tira(s, 540, 232, { t0: BOC[j][0], tf: BOC[j + 1] ? BOC[j + 1][0] : tf, s: 116, tono: 'tema', cambia: 3 }))
    }) }

  // 17 · la tijera corta el día en tramos y queda el pedacito del final
  V9.nuevo('04-tijera', { w: 300, h: 760, p: { eje: [0, 0] }, dib(g, o) { const a = o.abre ?? 0.3; for (const s of [-1, 1]) g.en(0, 0, { r: s * a }, () => { g.forma([[-s * 30, 40], [s * 26, 40], [s * 20, -200], [-s * 14, -380], [-s * 30, -200]], 'papel', { fija: true }); g.forma([[-s * 26, 20], [s * 26, 20], [s * 30, 130], [-s * 40, 130]], 'tema', { fija: true, sombra: false }); g.calada(pElipse(-s * 16, 236, 84, 122, 34), [pElipse(-s * 16, 236, 44, 80, 26)], 'tema', { fija: true }) }); g.forma(pElipse(0, 0, 17, 17, 14), 'oscuro', { fija: true, sombra: false }) } })
  pieza('x-cuen-tijera-dia', 'cuenta', { pal: 'bordo', sobre: true, hold: 5.6, que: 'Una tijera corta tu día en tramos; queda en el aire el último pedacito', tit: 'tu día', R: ['leer chats', 'corregir', 'reunión'], fin: 'grabar' }, (g, t, p) => {
    const A = [320, 265, 230, 165], fz = va(t, 3.75, 0.7, 'viaje'), X = A.map((_, i) => 50 + A.slice(0, i).reduce((s, v) => s + v, 0)), y = 1220, h = 200, T = [1.3, 2.3, 3.2], tf = 5.35, ent = 1150 * (1 - va(t, 0, 0.5, 'borde')); if (t >= tf) return
    ;[...p.R.slice(0, 3), p.fin].forEach((s, i) => { const u = t - (T[i] ?? 99) - 0.2; if (u > 1) return; const v = max(0, u), xc = X[i] + A[i] / 2 + ent - v * 40, dx = i === 3 ? 6 * sin(max(0, t - T[2] - 0.2) * 9) * Math.exp(-max(0, t - T[2] - 0.2) * 2.4) : 0
      g.dib(i === 3 ? mix(xc, 540, fz) : xc, y + 1900 * v * v + dx + (i === 3 ? 60 * fz : 0), { s: i === 3 ? mix(1, 1.9, fz) : 1, r: v * (i % 2 ? 0.7 : -0.6) }, () => g.con('cartulina', () => { const w = A[i]; g.forma(pRect(-w / 2, -h / 2, w, h), i === 3 ? 'papel' : 'segundo', { fija: true, sem: i }); if (i < 3 && u < 0) g.linea([[w / 2, -h / 2 + 14], [w / 2, h / 2 - 14]], 'rgba(29,36,33,.4)', 5, [16, 16]); const e = i === 3 ? { f: 's', w: 400 } : IMP; g.txt(s, 0, 2, { ...e, s: g.entra(s, w - (i === 3 ? 22 : 40), i === 3 ? 72 : 84, e), c: TINTA }) })) })
    const j = T.filter(a => t > a + 0.42).length, xi = i => X[min(i, 2) + 1] + 0, m = va(t, 0.65, 0.45, 'borde') - va(t, 3.65, 0.4, 'in2'), xT = j && j < 3 ? mix(xi(j - 1), xi(j), va(t, T[j - 1] + 0.42, 0.42, 'viaje')) : xi(min(j, 2)), a0 = T[min(j, 2)], c = t > a0 - 0.12 && t < a0 + 0.42 ? va(t, a0, 0.16, 'in2') - va(t, a0 + 0.22, 0.2) : 0, yT = mix(2300, 1410 - 40 * va(t, a0 - 0.2, 0.2) + 40 * va(t, a0 + 0.22, 0.2), m)
    if (m > 0) g.con('cartulina', () => g.objeto('04-tijera', xT, yT, { s: 250, abre: mix(0.32, 0.03, c) })); g.tira(p.tit, 540, 232, { t0: 0.1, tf: T[0] + 0.1, s: 120 })
  })

  // 18 · siempre la misma hoja, y el talonario no baja
  { const FAN = [[158, 1246, -9], [922, 1252, 8], [196, 1462, -5], [884, 1466, 6], [540, 1494, -1]], T = [0.5, 1.2, 1.8, 2.3, 2.7]
    pieza('x-cuen-talonario', 'cuenta', { pal: 'bordo', sobre: true, hold: 4.9, que: 'Se arranca cinco veces la misma hoja y el talonario sigue igual de grueso', a: 'hola,|¿cómo estás?', b: 'otra vez' }, (g, t, p) => {
      const tf = 4.65, n = p.a.split('|'), W = 440, H = 270, X = 540, Y = 1215, hoja = () => { g.forma(pRect(-W / 2, -H / 2, W, H), 'papel', { fija: true }); const z = g.entra(p.a, W - 50, 96, MANO); n.forEach((s, i) => g.txt(s, 0, 14 + (i - (n.length - 1) / 2) * z * 0.94, { ...MANO, s: z, c: TINTA })) }
      if (t >= tf) return; g.recorte(X, Y, { t0: 0 }, () => { for (let i = 5; i > 0; i--) g.forma(pRect(-W / 2 + i * 5, -H / 2 + i * 9, W, H), i % 2 ? 'segundo' : 'papel', { fija: true, sem: i }); hoja(); g.forma(pRect(-W / 2 - 14, -H / 2 - 40, W + 28, 66), 'tema', { fija: true }) })
      T.forEach((a, i) => { const u = t - a; if (u < 0) return; const [x, y, r] = FAN[i], k = va(u, 0.12, 0.42, 'viaje'), l = va(u, 0, 0.12, 'in2'); g.dib(mix(X, x, k), mix(Y, y, k) - 60 * sin(PI * k) + 16 * l * (1 - k), { s: mix(1, 0.63, k), r: mix(-0.05 * l, r * GR, k) }, () => enC(g, hoja)) })
      if (t < 3.1) enC(g, () => g.dib(X, Y, {}, () => g.forma(pRect(-W / 2 - 14, -H / 2 - 40, W + 28, 66), 'tema', { fija: true, sombra: false }))); g.tira(p.b, 540, 232, { t0: 3.15, tf, s: 124 })
    }) }

  // 19 · un más girado es un por: no sumás un setter, multiplicás tus horas
  { const uno = g => { g.forma(pRect(-132, -132, 264, 264), 'papel'); g.setter(0, 0, 212) }
    pieza('x-cuen-mas-por', 'cuenta', { pal: 'bordo', sobre: true, hold: 5.2, que: 'Una mano gira el signo más, queda un por, y las horas se apilan', a: 'un setter + otro', b: '× tus horas' }, (g, t, p) => {
      const tf = 4.95, k = va(t, 1.75, 0.4, 'sua'), y = 1330, f = va(t, 2.2, 0.26, 'lin'); g.recorte(215, y, { t0: 0, tf }, () => uno(g)); g.recorte(530, y, { t0: 0.35, tf, r: 45 * k }, () => g.forma(mas(124, 31), 'papel'))
      if (t >= 0.65 && f < 0.5 && t < tf) g.en(860, y, { sx: cos(PI * f) }, () => g.recorte(0, 0, { t0: 0.65 }, () => uno(g)))
      if (f >= 0.5) for (let j = 0; j < 8; j++) { const a = 2.45 + j * 0.16 - j * j * 0.004, u = j ? cl((t - a) / 0.14) : cl((f - 0.5) * 2); if (u > 0 && t < tf) g.en(974 + (j ? (rnd(j, 3) - 0.5) * 14 : 0), 1416 - j * 137 - (j ? 90 * (1 - u) : 0), { sx: j ? 1 : u }, () => g.con('cartulina', () => g.objeto('reloj', 0, 0, { s: 146, hora: 9 + j * 1.25 }))) }
      const m = va(t, 1.2, 0.42, 'borde') - va(t, 2.3, 0.4, 'in2'), q = (90 + 45 * k) * GR; if (m > 0) mano(g, 530 + cos(q) * 104, mix(2300, y + sin(q) * 104 - 16, m), 480, 90, { agarra: true })
      g.tira(p.a, 540, 232, { t0: 0.2, tf: 1.95, s: 104 }); g.tira(p.b, 540, 232, { t0: 2.2, tf, s: 124, tono: 'tema' })
    }) }

  // 20 · la cuenta en blanco y el lápiz que rueda hasta vos
  pieza('x-cuen-lapiz-rueda', 'cuenta', { pal: 'bordo', sobre: true, hold: 4.4, que: 'Una tarjeta con renglones en blanco y un lápiz que rueda hacia adelante', a: 'poné tu número' }, (g, t, p) => {
    const tf = 4.15, k = va(t, 1.35, 0.95, 'viaje'), v = t - 2.0, y = mix(1160, 1500, k) + (v > 0 ? -12 * Math.exp(-v * 5) * sin(v * 11) : 0), s = mix(620, 860, k), gi = (y - 1160) / 40
    g.recorte(540, 1290, { t0: 0, tf, r: -1.5 }, () => { g.forma(pRect(-430, -215, 860, 430), 'papel'); for (let i = 0; i < 4; i++) g.trazo([[-370, -120 + i * 92], [370, -120 + i * 92]], { t0: 0.25 + i * 0.14, d: 0.25, lw: 8, fija: true }) })
    g.recorte(540, y, { t0: 0.6, tf, r: mix(-5, 1, k) }, () => { g.objeto('lapiz', 0, 0, { s }); const e = s / 900; for (let i = 0; i < 6; i++) { const q = gi + i * PI / 3; if (cos(q) > 0.1) g.linea([[-330 * e, 44 * e * sin(q)], [328 * e, 44 * e * sin(q)]], 'rgba(20,10,14,.5)', 3 + 2 * cos(q)) } })
    g.tira(p.a, 540, 232, { t0: 2.15, tf, s: 116 })
  })
}
