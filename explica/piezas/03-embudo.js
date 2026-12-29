// 03 · El embudo por dentro: cuántas pasan de una etapa a la otra y cómo es cada etapa. Nunca porcentajes
{ const { familia, pieza, nuevo, pr, va, mix, cl, rnd, col, vida, paso, pose, punto, curva, lugares, CREMA, pRect, pRedondo, pElipse } = V9, { sin, cos, PI, min, max, abs, sqrt, floor, ceil, exp, log, hypot } = Math
  familia('embudo', 'El embudo por dentro', 'Cuántas pasan de una etapa a la otra y cómo es cada etapa, sin porcentajes')
  // caída libre: dónde está a los u segundos de soltarse en y0, y cuánto tarda en bajar h
  const GR = 1900, cae = (u, y0, y1) => min(y1, y0 + GR * u * u), tarda = h => sqrt(h / GR)
  const F = 'embudo', lista = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)), ultimo = (V, t) => { let i = 0; while (i < V.length - 1 && t >= V[i + 1]) i++; return i }

  // La cámara baja de piso en piso; el último techo es tan grueso que lleva impresa la frase
  { const L = [{ y: 0, h: 90, x: 780 }, { y: 1350, h: 90, x: 270 }, { y: 2700, h: 450, x: 880 }, { y: 4130, h: 90 }], R = 50, q = [0, 0, 0, 0]
    const D = lista(40, i => { const d = i % 8 === 0 ? 3 : i % 8 === 3 || i % 8 === 5 ? 2 : 1; return { a: -1.5 + i * 0.18, d, j: q[d]++ } })
    const lugar = (d, j) => d === 1 ? [900 + (j % 2) * 104 + (floor(j / 2) % 2) * 34, -floor(j / 2) * 88] : d === 2 ? [150 - (j % 2) * 104 - (floor(j / 2) % 2) * 34, -floor(j / 2) * 88] : [760 - j * 112, 0]
    pieza('x-embu-desde-abajo', F, { pal: 'rojo', hold: 6.2, deriva: 0, que: 'La cámara baja tres pisos: por cada techo cae menos', tit: 'Abajo solo|ves lo que|*pasó' }, (g, t, p) => {
      g.camara([[0, 540, 790, 1], [1.35, 540, 2140, 1, 0.95], [2.75, 540, 3490, 1, 1]], () => {
        for (const f of D) { let u = t - f.a, y0 = -420; if (u < 0) continue
          for (let l = 0; l < 3; l++) { const x = L[l].x, y1 = L[l + 1].y - R, T = tarda(y1 - y0); if (u < T) { g.ficha(x, cae(u, y0, y1), R); break } u -= T
            if (f.d === l + 1) { const s = lugar(f.d, f.j), k = va(u, 0, 0.45, 'borde'); g.ficha(mix(x, s[0], k), y1 + s[1] * k, R, f.d === 3 ? (u > 0.5 ? { e: 'atendida' } : {}) : vida(u, { llega: 0.2, espera: 0.9, fin: 'pierde' })); break }
            if (u < 0.62) { g.ficha(mix(x, L[l + 1].x, va(u, 0, 0.62, 'in2')), y1, R); break } u -= 0.62; y0 = y1 } }
        L.forEach((s, i) => { const o = { som: [0, -22], den: 0.25, sem: i }; if (s.x == null) return g.forma(pRect(-80, s.y, 1240, s.h), 'tema', o); g.forma(pRect(-80, s.y, s.x + 5, s.h), 'tema', o); g.forma(pRect(s.x + 78, s.y, 1160 - s.x - 78, s.h), 'tema', o) })
        g.con('cartulina', () => g.titular(p.tit, 76, 2786, { t0: 3.6, clave: 4.75, s: 116, an: 690, c: CREMA }))
      }) }) }

  // Desde el fondo del pozo: anillos en fuga. Lo que llega crece como algo que se acerca, no como un zoom
  { const C = [540, 700], N = lista(9, i => 112 * 1.44 ** i), B = [[0.1, 2.3, 2], [0.5, 4.2, 3], [0.9, 0.4, 2], [1.4, 3.3, 3], [1.9, 5.4, 2], [2.3, 1.1, 3], [2.8, 2.8, 2], [3.2, 6, 3]]
    pieza('x-embu-pozo', F, { pal: 'bordo', hold: 5.4, que: 'Desde el fondo de un embudo, mirando hacia la boca', tit: 'Así se ve|desde la *venta' }, (g, t, p) => {
      for (let i = N.length - 1; i >= 0; i--) g.forma(pElipse(C[0], C[1] + i * 14, N[i], N[i] * 1.04, 60), i ? col(g.P.ac, i > 5 ? '#1d2421' : CREMA, i > 5 ? (i - 5) * 0.16 : (6 - i) * 0.135) : 'papel', { som: [0, 18 + i * 9], den: 0.25, sem: i, lw: 5 })
      // las que asoman y se quedan pegadas a la pared
      g.con('cartulina', () => B.forEach(([a, q, n]) => { const u = t - a, k = va(u, 0, 0.7, 'in2'), R = mix(20, N[n] - 26, k); if (u > 0) g.ficha(C[0] + cos(q) * R, C[1] + 14 * n * k + sin(q) * R, mix(9, 18 + n * 6, k), { ...vida(u, { llega: 0.75, espera: 0.7, fin: 'pierde' }), sombra: false }) }))
      const viene = (a, d, r1, dx, dy) => { const u = cl((t - a) / d); if (t < a) return; const r = 10 * exp(log(r1 / 10) * mix(u, u * u, 0.55)); if (r < r1 || dx === 0) g.ficha(C[0] + dx * r / r1, C[1] + dy * r / r1, r) }
      viene(0.15, 1.3, 760, -420, 2100)
      viene(2.7, 1.25, 330, 0, 610)
      g.con('cartulina', () => g.titular(p.tit, 90, 200, { t0: 1.6, clave: 4.05, s: 124, c: CREMA }))
    }) }

  // Hojas con un agujero cada vez más chico que tapan siempre las mismas fichas
  { const A = lugares(34, { x: 520, y: 1010, paso: 126, alto: 1.1 }), [CX, CY] = A[0], H = [[0.45, 318, 'claro'], [1.75, 196, 'segundo'], [3.05, 78, 'tema']], X0 = 80, AN = 920, Y0 = 500, AL = 1110
    pieza('x-embu-hojas-caladas', F, { pal: 'petroleo', hold: 5.4, que: 'Tres hojas troqueladas tapan las fichas de a poco', tit: 'Cada etapa es|más *angosta', hojas: ['escriben', 'contestan', 'agendan'] }, (g, t, p) => {
      A.forEach(([x, y], i) => g.ficha(x, y, 52, { e: i === 0 && t > 3.95 ? 'atendida' : 'llena' }))
      H.forEach(([a, r, tn], i) => { const k = va(paso(t, 24), a, 0.75, 'sua'); if (k <= 0) return; const q = PI * (1 - k), c = cos(q), s = sin(q), P = ([x, y]) => [X0 + (x - X0) * c, y + (y - CY) * 0.2 * s * (x - X0) / AN]
        g.calada(pRect(X0, Y0, AN, AL).map(P), [pElipse(CX, CY, r, r, 50).map(P)], c < 0 ? 'segundo' : tn, { sem: i })
        if (c > 0.1) g.en(X0 + 460 * c, 1500, { sx: c }, () => g.txt(p.hojas[i], 0, 0, { s: g.entra(p.hojas[i], 760, 128), f: 'n', w: 800, c: tn === 'tema' ? CREMA : g.tono('tinta') })) })
      g.titular(p.tit, 90, 206, { t0: 1.2, clave: 3.75, s: 124 })
    }) }

  // Escalera sin el tercer peldaño: se amontonan en el segundo hasta que alguien cruza una regla
  { const Y = [1520, 1335, 1150, 965, 780], R = 54, X = j => 540 + (j % 4 - 1.5) * 126, SALE = 3
    const salto = (u, d) => { const k = cl(u / d); return [k, sin(k * PI) * 62] }
    pieza('x-embu-escalon', F, { pal: 'petroleo', hold: 5.8, que: 'Falta un peldaño y las fichas se amontonan abajo', tit: 'Falta un|*escalón' }, (g, t, p) => {
      for (const x of [215, 805]) g.forma(pRect(x, 620, 60, 1040), 'tema', { som: [-18, 0] })
      Y.forEach((y, i) => { if (i !== 2) g.forma(pRect(262, y, 556, 38), 'tema', { som: [0, -14], sem: i, lw: 5.5 }) })
      if (t < 2.35) for (const x of [262, 780]) g.forma(pRect(x, Y[2] + 4, 38, 30), 'papel', { lw: 5 })
      const kr = va(t, 2.35, 0.32, 'borde'); if (kr > 0) g.dib(540 + (1 - kr) * 1200, Y[2] + 20, { r: (1 - kr) * 0.12 }, () => { g.forma(pRect(-430, -32, 860, 64), 'segundo', { som: [0, -14] }); for (let i = 1; i < 20; i++) g.trazo([[-430 + i * 43, -32], [-430 + i * 43, i % 5 ? -8 : 8]], { lw: 5, fija: true }) })
      for (let i = 0; i < 8; i++) { const tope = i < 4 ? 1 : 0, a = -0.75 + i * 0.27, fin = tope + 3; let y = 1720, dy = 0
        for (let e = 0; e <= fin; e++) { const T = e <= tope ? a + e * 0.34 : SALE + (i % 4) * 0.13 + (i > 3 ? 0.42 : 0) + (e - tope - 1) * 0.3, [k, h] = salto(t - T, 0.27); if (k <= 0) break; y = mix(y, Y[e] - R, k); dy = h }
        // dos prueban solas y no llegan
        for (const [j, T, h] of [[2, 1.25, 120], [1, 1.75, 100]]) if (i === j) dy += max(0, sin(cl((t - T) / 0.42) * PI)) * h
        if (t > a) g.ficha(X(i), y - dy, R, { e: t > 4.75 && i < 4 ? 'atendida' : 'llena', sem: i }) }
      g.titular(p.tit, 90, 214, { t0: 1.2, clave: 2, s: 140 })
    }) }

  // Filtro en corte: de la jarra casi vacía a la borra, donde está lo que nadie contestó
  { const V = y => 428 * (1500 - y) / 980, B = [[1186, 316, -5], [1034, 430, 4], [880, 540, -3], [720, 610, 5]]
    pieza('x-embu-filtro', F, { pal: 'rojo', hold: 6, que: 'La cámara sube de la jarra a lo que quedó en el filtro', tit: 'Lo que no *bajó', dudas: ['¿precio?', '¿es para mí?', '¿y si no puedo?', '¿cuándo empieza?'] }, (g, t, p) => {
      const cr = '#fffaf0'
      g.camara([[0, 540, 2010, 1.12], [1.7, 540, 1010, 1, 1.5]], () => {
        // jarra
        g.forma([[250, 1820], [830, 1820], [890, 2440], [190, 2440]], 'papel', { som: [-40, 0], den: 0.2 }); g.trazo([[870, 1930], [1000, 1950], [1010, 2200], [885, 2230]], { lw: 26, c: 'tema' })
        ;[[-2, 0], [0.15, 1], [1.15, 2], [3.9, 3]].forEach(([a, j]) => { const u = t - a, T = tarda(840); if (u > -0.35) g.ficha(mix(540, [424, 540, 656, 540][j], va(u, T, 0.3, 'borde')), u < 0 ? 1536 + 10 * (u + 0.35) : cae(u, 1540, j === 3 ? 2290 : 2380), 54, { s: cl((u + 0.35) / 0.3) }) })
        g.forma([[236, 1790], [844, 1790], [844, 1826], [236, 1826]], 'tema', { lw: 5 })
        // filtro: pared de atrás, borra, pared cortada
        g.forma([[540 - V(520), 520], [540 + V(520), 520], [552, 1500], [528, 1500]], 'segundo', { lw: 5, som: [-50, 0], den: 0.2 }); for (const x of [-0.6, -0.2, 0.2, 0.6]) g.trazo([[540 + x * V(520), 520], [540 + x * 14, 1490]], { lw: 3.5, c: g.P.mu, fija: true })
        ;[[540, 1400, 30], [505, 1330, 34], [580, 1318, 34]].forEach(([x, y, r]) => g.ficha(x, y, r, { e: 'perdida' }))
        B.forEach(([y, w, r], i) => { const k = i === 3 ? va(t, 2.95, 0.32, 'in2') : 1, q = p.dudas[i]; if (k <= 0) return; g.dib(540, y - (1 - k) * 640, { r: r * PI / 180 }, () => { g.forma(pRect(-w / 2, -66, w, 132), cr, { som: [0, -12], den: 0.2, sem: i }); g.txt(q, 0, 2, { s: g.entra(q, w - 60, 92, { f: 'n', w: 700 }), f: 'n', w: 700 }) }) })
        for (const s of [-1, 1]) g.forma([[540 + s * V(500), 500], [540 + s * (V(500) + 54), 500], [540 + s * 58, 1530], [540 + s * 34, 1530], [540 + s * 34, 1440]], 'tema', { lw: 5.5 })
      })
      g.titular(p.tit, 90, 250, { t0: 3.4, clave: 4.3, s: 128, lin: 1 })
    }) }

  // Fuelle: con el mismo ángulo, cada paso que se agrega lo afina hasta cerrarlo
  { const h = 112, Y0 = 620, R = 36, AB = i => 1.25 + (i - 3) * 0.33, CIE = 2.1, REAB = 3.95, q = []
    let j = 0; for (let i = 0; i < 13; i++) { const e = -0.35 + i * 0.32 + tarda(200); q.push(e + 0.35 < CIE ? { e, s: e + 0.35 } : { e, s: max(REAB + 0.12 + j * 0.12, e + 0.2), j: j++ }) }
    pieza('x-embu-fuelle', F, { pal: 'petroleo', hold: 6.6, que: 'Un embudo plegado que se cierra al sumarle pasos', tit: 'Más pasos,|menos *llegan' }, (g, t, p) => {
      const K = lista(7, i => i < 3 ? 1 : va(paso(t, 24), AB(i), 0.3, 'sua') * (1 - va(paso(t, 24), REAB - 0.25 + (6 - i) * 0.05, 0.22, 'in2'))), W = y => 352 - y / h * 49, X = 540; let y = 0; const N = K.map(k => { const a = y; y += h * k; return [a, y, k] }), fondo = Y0 + y
      g.piso(1560); g.forma(pElipse(X, Y0, W(0), 46), 'oscuro', { lw: 5 })
      // esperan en la boca las que no pueden bajar
      q.forEach((f, i) => { const u = t - f.e + tarda(200); if (u < 0 || t > f.s) return; if (t < f.e) return g.ficha(X + (rnd(i, 4) - 0.5) * 300, cae(u, Y0 - 200, Y0), R, { o: cl(u * 9) }); if (f.j == null) return; const n = f.j - q.filter(z => z.j != null && z.s < t).length, x = (n % 6 - 2.5) * 100 + (floor(n / 6) % 2) * 50; g.ficha(X + x, Y0 + 4 - floor(n / 6) * 78, R) })
      N.forEach(([a, b, k], i) => { if (k < 0.04) return; const w0 = W(a), w1 = W(b), o = 26 * (0.4 + 0.6 * k), m = (a + b) / 2; g.forma([[X - w0, Y0 + a], [X - (w0 + w1) / 2 - o, Y0 + m], [X - w1, Y0 + b], [X + w1, Y0 + b], [X + (w0 + w1) / 2 + o, Y0 + m], [X + w0, Y0 + a]], i % 2 ? 'claro' : 'tema', { sem: i, lw: 5.5, som: [-22, 0], den: 0.25 }); if (k > 0.75) g.txt(String(i + 1), X, Y0 + m, { s: 84, f: 'k', w: 700, c: i % 2 ? g.tono('tinta') : CREMA }) })
      q.forEach((f, i) => { const u = t - f.s; if (u < 0) return; const y1 = 1560 - R, T = tarda(y1 - fondo - 20), x = X + (i % 2 ? 1 : -1) * ceil(i / 2) * 75; u < T ? g.recorta(c => c.rect(0, fondo, 1080, 1920), () => g.ficha(X, cae(u, fondo - 40, y1), R)) : g.ficha(mix(X, x, va(u - T, 0, 0.45, 'borde')), y1, R) })
      g.titular(p.tit, 90, 206, { t0: 2.35, clave: 3.2, s: 128 })
    }) }

  // Tres recintos vistos de arriba. Todas giran pegadas a la pared a la misma velocidad; las salidas se sortean una sola vez, sin choques
  { const X0 = 110, AN = 860, AL = 272, Y = [590, 930, 1270], GX = [780, 290, 610], R = 38, IN = 60, v = 0.3, por = k => pRedondo(X0 + IN, Y[k] + IN, AN - IN * 2, AL - IN * 2, 60).concat([[X0 + AN - IN - 60, Y[k] + IN]]), P = [0, 1, 2].map(por), mod = x => (x % 1 + 1) % 1
    const cerca = (k, x, y) => { let m = 1e9, s = 0; for (let i = 0; i < 800; i++) { const q = punto(P[k], i / 800), d = hypot(q[0] - x, q[1] - y); if (d < m) { m = d; s = i / 800 } } return s }, SB = GX.map((x, k) => cerca(k, x, Y[k] + AL - IN)), ST = [0, cerca(1, GX[0], Y[1] + IN), cerca(2, GX[1], Y[2] + IN)], PA = 0.36
    const Z = [11, 5, 3].flatMap((n, k) => lista(n, i => ({ L: [{ k, f: i / (k ? n + 1.5 : 12), a: -9 }] })))
    for (const [k, T0] of [[0, 0.25], [1, 0.9], [0, 1.7], [2, 2.2], [1, 2.9], [0, 3.3], [2, 4.2]]) { let b = null; for (const z of Z) { const l = z.L.at(-1); if (l.k !== k || l.b) continue; const T = max(T0, l.a) + mod(SB[k] - l.f - v * max(T0, l.a)) / v, f2 = k < 2 ? mod(ST[k + 1] - v * (T + PA)) : 0, libre = k === 2 || Z.every(o => { const w = o.L.at(-1); if (w.k !== k + 1 || w.b) return true; const d = mod(w.f - f2); return min(d, 1 - d) > 0.068 }); if (libre && T > l.a + 0.4 && (!b || T < b.T)) b = { z, l, T, f2 } } if (b) { b.l.b = b.T; b.z.L.push({ k: k + 1, f: b.f2, a: b.T + PA }); b.z.sale = min(b.z.sale ?? 9, b.T) } }
    pieza('x-embu-corrales', F, { pal: 'rojo-plano', hold: 6, que: 'Tres recintos: casi todas giran sin encontrar la salida', tit: 'No se fueron.|Dan *vueltas' }, (g, t, p) => {
      Y.forEach((y, k) => { const a = GX[k] - 62, b = GX[k] + 62, y1 = y + AL; g.trazo([[a, y1], [X0, y1], [X0, y], [X0 + AN, y], [X0 + AN, y1], [b, y1]], { lw: 15, c: 'tema', sem: k }); for (const x of [a, b]) g.trazo([[x, y1], [x, y1 + 34]], { lw: 15, c: 'tema' }) })
      Z.forEach((z, i) => { let l = z.L[0]; for (const q of z.L) if (t >= q.a) l = q; let x, y; if (l.k > 2) { x = GX[2]; y = mix(Y[2] + AL - IN, 1860, 1) + (t - l.a) * 520 } else if (l.b && t > l.b) { const k = cl((t - l.b) / PA), y0 = Y[l.k] + AL - IN; x = GX[l.k]; y = y0 + k * (l.k < 2 ? Y[l.k + 1] + IN - y0 : 1860 - y0) } else [x, y] = punto(P[l.k], mod(l.f + v * t)); if (y > 1980) return
        g.ficha(x, y, R, z.sale != null && t > z.sale - 0.5 ? {} : { e: 'espera', k: cl(0.05 + rnd(i, 3) * 0.12 + t * 0.12, 0, 0.88) }) })
      g.titular(p.tit, 90, 206, { t0: 0.9, clave: 2.4, s: 126 })
    }) }

  // Una sola línea recorre las cuatro columnas y va bajando: lo que queda por encima se vacía
  { const NV = [11, 7, 4, 2], R = 47, PY = 101, B = 1466, X = i => 172 + i * 245.500, ly = n => B - (n - 1) * PY - PY / 2, T = [0.25, 1.05, 2.25, 3.45], V = 0.55, HZ = 0.4
    pieza('x-embu-nivel', F, { pal: 'petroleo-plano', hold: 6.4, que: 'Una línea baja de columna en columna; al final queda a la vista el escalón más alto', tit: '¿Dónde baja *más?', pasos: ['escriben', 'contestan', 'agendan', 'vienen'] }, (g, t, p) => {
      const pts = [[X(0) - 112, ly(11)]], ap = va(t, 4.55, 0.4, 'sua'); let yL = ly(11)
      NV.forEach((n, i) => { const x0 = X(i) - 122.500, a = T[i], kv = i ? va(t, a, V, 'sua') : 1, kh = va(t, a + (i ? V : 0), HZ, 'out2'); const ya = i ? ly(NV[i - 1]) : ly(11), y = mix(ya, ly(n), kv); if (t >= a) { if (i) pts.push([x0, y]); if (kh > 0) pts.push([mix(i ? x0 : X(0) - 112, X(i) + (i < 3 ? 123 : 112), kh), y]) } yL = t >= a ? y : -1
        for (let f = 0; f < 11; f++) { const fy = B - f * PY, hu = i && yL > 0 && yL > fy + 20; g.ficha(X(i), fy, R, { e: hu ? 'perdida' : 'llena', sem: f, o: i === 1 && hu ? 1 : 1 - 0.74 * ap }) }
        const k = va(t, a + (i ? V : 0), 0.3); if (k > 0) g.txt(p.pasos[i], X(i), 1578 + (1 - k) * 16, { s: g.entra(p.pasos[i], 208, 72, { f: 'n', w: 700 }), f: 'n', w: 700, o: k * (i === 1 ? 1 : 1 - 0.7 * ap) }) })
      if (pts.length > 1) g.en(0, 0, { o: 1 - 0.7 * ap }, () => g.trazo(pts, { lw: 17, c: 'tema', fija: true }))
      // queda una sola diferencia a la vista: el salto más alto, repasado de arriba abajo
      if (ap > 0) g.trazo([[X(1) - 122.5, ly(11) - 8], [X(1) - 122.5, ly(NV[1]) + 8]], { t0: 4.6, d: 0.5, lw: 38, c: 'tema' })
      g.titular(p.tit, 90, 246, { t0: 3.95, clave: 4.9, s: 132, lin: 1 })
    }) }

  // Boca enorme con cuello mínimo contra lo contrario: abajo llenan la misma fila, al mismo tiempo
  { const R = 32, Y0 = 640, Y1 = 1080, PISO = 1500, XS = [286, 794], T = lista(5, j => 0.55 + j * 0.72), wL = y => mix(214, 46, (y - Y0) / (Y1 - Y0)), ENTRA = 470
    const Q = []; for (let y = Y1 - 96; y > Y0 + 10; y -= 60) for (const s of [-1, 1]) for (let x = wL(y) - 44; x > 62; x -= 66) Q.push([s * x, y])
    pieza('x-embu-dos-bocas', F, { pal: 'azul-plano', hold: 5.6, que: 'Dos embudos opuestos llenan la misma fila de abajo', tit: 'Más arriba|no es más *abajo' }, (g, t, p) => {
      g.piso(PISO, { x0: 60, x1: 1020, raya: false })
      XS.forEach((X, l) => { const [a, b] = l ? [46, 214] : [214, 46], gr = 30; for (const s of [-1, 1]) g.forma([[X + s * a, Y0], [X + s * b, Y1], [X + s * b, Y1 + 90], [X + s * (b + gr - 8), Y1 + 90], [X + s * (b + gr - 8), Y1 - 6], [X + s * (a + gr), Y0]], 'tema', { lw: 5, sem: l })
        T.forEach((T0, j) => { const y1 = PISO - R - 4, d = tarda(y1 - ENTRA), u = t - T0; if (u < 0) return; g.ficha(mix(X, X + (j - 2) * 86, va(u, d, 0.35, 'borde')), cae(u, ENTRA, y1), R, { o: cl(u * 9), e: u > d + 0.4 ? 'atendida' : 'llena' }) }) })
      // las que entran por la boca grande y se quedan en la pared
      Q.forEach(([x, y], i) => { const u = t - 0.15 - i * 3.3 / Q.length, x0 = cl(x * 1.5 + (rnd(i, 2) - 0.5) * 60, -190, 190), d = tarda(y - ENTRA); if (u > 0) g.ficha(XS[0] + mix(x0, x, va(u, d * 0.5, d * 0.5, 'sua')), cae(u, ENTRA, y), R, { ...vida(u, { llega: d + 0.1, espera: 0.9, fin: 'pierde' }), o: cl(u * 9) }) })
      g.titular(p.tit, 90, 206, { t0: 0.5, clave: 3.9, s: 124 })
    }) }

  // La misma tanda corre tres veces; cada vez se abre otro hueco. Abajo solo crece cuando se abre el del medio
  { const R = 45, PX = 102, Y = [660, 890, 1120], BASE = [6, 2, 4], ABRE = [[0, 8], [2, 6], [1, 4]], V = [0, 1.45, 2.9], ARR = 450, FILA = r => 1545 - r * 104
    pieza('x-embu-abre-uno', F, { pal: 'petroleo-plano', hold: 5.8, que: 'La misma tanda, tres veces: cada vez se abre un hueco distinto', tit: 'Abrí el que|*aprieta' }, (g, t, p) => {
      const r = ultimo(V, t), w = t - V[r], [q, ancho] = ABRE[r], u = w - 0.42
      const hu = BASE.map((b, i) => { const de = r && ABRE[r - 1][0] === i ? ABRE[r - 1][1] : b; return mix(de, i === q ? ancho : b, va(w, 0.05, 0.28, 'sua')) })
      Y.forEach((y, i) => { const z = hu[i] * PX / 2 + 8; for (const s of [-1, 1]) g.forma(s < 0 ? pRect(-60, y, 600 - z, 34) : pRect(540 + z, y, 600 - z, 34), i === q ? 'tema' : 'segundo', { lw: 6, sem: i }) })
      const dibuja = (k, u, viva) => { for (let j = 0; j < 8; j++) { const d = abs(j - 3.5), pasa = BASE.map((b, i) => d < (ABRE[k][0] === i ? ABRE[k][1] : b) / 2), f = pasa.indexOf(false), x = 540 + (j - 3.5) * PX, y1 = f < 0 ? FILA(k) : Y[f] - R - 3, T = tarda(y1 - ARR); if (f >= 0 && !viva) continue; g.ficha(x, cae(max(0, u), ARR, y1), R, { ...(f < 0 ? { e: u > T + 0.15 ? 'atendida' : 'llena' } : vida(u, { llega: T, espera: 0.45, fin: 'pierde' })), s: viva && w < 0.3 ? cl(w / 0.2) : 1, sem: j }) } }
      for (let k = 0; k < r; k++) dibuja(k, 9, false); dibuja(r, u, true)
      g.titular(p.tit, 90, 190, { t0: 0.3, clave: 4.05, s: 122 })
    }) }

  // Un corchete abraza de a cuatro; de cada grupo baja una sola a la agenda
  { const R = 62, PA = 158, T = [0.95, 2.25, 3.45], BAJA = [1, 6, 9], Y0 = 600, AG = [540, 1222, 860], pasa = t => va(t, T[1] - 0.72, 0.5, 'viaje') + va(t, T[2] - 0.72, 0.5, 'viaje')
    pieza('x-embu-tasa', F, { pal: 'petroleo-plano', hold: 5.9, que: 'Un corchete abraza de a cuatro, la fila corre al grupo siguiente y de cada uno baja una a la agenda', tit: 'Eso es tu|tasa de *agenda' }, (g, t, p) => {
      // el plano está centrado en lo que pasa; al final baja y deja sitio para nombrarlo
      g.camara([[0, 540, 1050, 1], [3.5, 540, 960, 1, 0.8]], () => {
      const b = g.objeto('agenda', AG[0], AG[1], { s: AG[2], filas: 3 }), av = pasa(t), X = i => 540 + (i - 1.5) * PA - av * 4 * PA
      // el corchete afloja mientras corre la fila y vuelve a cerrar sobre los cuatro que siguen
      const corre = sin(PI * (av % 1)), y = Y0 + 84 + 26 * corre, w = 310 + 26 * corre, k = va(t, 0.1, 0.45, 'sua')
      for (const s of [-1, 1]) g.trazo(curva([[540, y + 96], [540 + s * 12, y + 62], [540 + s * 50, y + 48], [540 + s * (w - 52), y + 48], [540 + s * (w - 10), y + 34], [540 + s * w, y - 14]], 10), { k, lw: 20, c: 'tema', fija: true })
      for (let i = 0; i < 12; i++) { const j = BAJA.indexOf(i), u = j < 0 ? -1 : t - T[j]; if (X(i) > -90 && X(i) < 1170) g.ficha(X(i), Y0, R, u < 0 ? { sem: i } : { e: 'perdida' }); if (u < 0) continue
        const c = b.p[`c${j * 2}f${[0, 2, 1][j]}`], d = tarda(c[1] - Y0), x0 = 540 + (i % 4 - 1.5) * PA; g.ficha(mix(x0, c[0], va(u, 0, d, 'sua')), cae(u, Y0, c[1]), R, { s: mix(1, 0.93, va(u, 0, d, 'lin')), e: u > d + 0.1 ? 'atendida' : 'llena', sem: i }) }
      })
      g.titular(p.tit, 90, 206, { t0: 3.95, clave: 4.6, s: 128 })
    }) }

  // Planilla de la semana: la cámara la cruza y en cada columna hay un día que nadie anotó
  { const DIA = ['L', 'M', 'M', 'J', 'V'], N = [[7, 9, 6, 0, 8], [6, 0, 4, 3, 5], [3, 2, 4, 1, 0], [1, 2, 0, 1, 2]], VA = [3, 1, 4, 2], W0 = 40, CW = 850, CAB = 250, FH = 206, PX = 3480, PY = CAB + FH * 5, xc = i => W0 + CW * (i + 0.5), yf = j => CAB + FH * (j + 0.5), T = [0.45, 2, 3.55, 5.1]
    pieza('x-embu-planilla', F, { pal: 'petroleo-mesa', hold: 6.6, que: 'La cámara cruza la planilla y frena en cada casilla sin llenar', cols: ['Te escribieron', 'Les contestaste', 'Agendaron', 'Vinieron'] }, (g, t, p) => {
      const cy = i => PY / 2 + (yf(VA[i]) - PY / 2) * 0.22
      g.camara([[0, xc(0), cy(0), 1.18], ...[1, 2, 3].map(i => [T[i] - 0.95, xc(i), cy(i), 1.18, 1, 'viaje'])], () => {
        g.pliego(PX / 2, PY / 2, PX, PY, { r: 0 }, () => {
          g.rect(0, 0, PX, CAB - 24, 0, g.P.ac); for (let j = 0; j <= 5; j++) g.trazo([[30, CAB + j * FH], [PX - 30, CAB + j * FH]], { lw: 4, fija: true, c: g.P.mu }); for (let i = 0; i < 4; i++) if (i) g.trazo([[W0 + i * CW, CAB - 24], [W0 + i * CW, PY - 24]], { lw: 8, fija: true, c: 'tinta' })
          p.cols.forEach((s, i) => { g.txt(s, W0 + i * CW + 48, CAB / 2 - 8, { s: g.entra(s, CW - 100, 124), f: 'n', w: 800, a: 'i', c: CREMA })
            DIA.forEach((d, j) => g.txt(d, W0 + i * CW + 92, yf(j), { s: 104, f: 'k', w: 700, c: g.P.ac }))
            N[i].forEach((n, j) => { for (let q = 0; q < n; q++) { const x = W0 + i * CW + 246 + floor(q / 5) * 270, y = yf(j), z = q % 5, e = rnd(i * 50 + j * 9 + q, 3) * 14 - 7; g.trazo(z < 4 ? [[x + z * 42 + e, y - 56 + e], [x + z * 42 - e, y + 54]] : [[x - 26, y + 38 + e], [x + 152, y - 40 + e]], { lw: 11, fija: true, c: 'tinta', sem: q + j }) } }) })
        })
        VA.forEach((j, i) => { const b = V9.caja(xc(i) + 72, yf(j), CW - 232, FH - 56); if (t > T[i]) { g.recuadro(b, { t0: T[i], aire: 14, d: 0.6, lw: 7 }) } })
      }, { acerca: 0.004 })
    }) }

  // Tres preguntas en fila: las que no siguen dan un paso atrás y quedan en la sombra
  { const T = [0.25, 1.95, 3.65], X = lista(5, i => 186 + i * 141), PELO = ['corto', 'largo', 'rodete', 'rulos', 'largo'], QU = [1.15, 2.85, 9, 4.5, 1.3]
    pieza('x-embu-paso-atras', F, { pal: 'verde-teatro', hold: 6, que: 'Con cada pregunta, las que no siguen dan un paso atrás', pre: ['¿Qué|*buscás?', '¿Para|*cuándo?', '¿Podés|*invertir?'] }, (g, t, p) => {
      g.tablas(1290)
      const fig = i => { const k = va(paso(t, 8), QU[i], 0.45, 'sua'), s = c => col(c, g.P.bg, 0.62 * k), ult = i === 2 && t > 5; g.figura(mix(X[i], 540 + (X[i] - 540) * 0.93, k), mix(1560, 1345, k), mix(690, 560, k), { rol: 'lead', pelo: PELO[i], ropa: s(i % 2 ? '#e6d9bc' : '#f3ebd8'), pantalon: s('#1d2421'), piel: s('#e6d9bc'), tonoPelo: s('#1d2421'), pose: k > 0 && k < 1 ? (k < 0.5 ? 'camina2' : 'camina4') : k ? 'parado' : 'espera', hace: ult ? [[5, 'ofrece']] : undefined, ficha: k > 0.5 ? { e: 'perdida' } : ult ? { e: 'atendida' } : {} }) }
      // de derecha a izquierda: así la ficha de cada una queda por delante de la vecina
      for (const atras of [true, false]) for (let i = 4; i >= 0; i--) if (t >= QU[i] === atras) fig(i)
      g.telon(); p.pre.forEach((s, i) => t >= T[i] && (i > 1 || t < T[i + 1]) && g.titular(s, 156, 270, { t0: T[i], clave: T[i] + 0.35, s: 138, an: 770 }))
    }) }

  // Cuatro farolas: solo se ve lo que pasa por debajo de la luz. Bajo cada una llegan menos
  { const PASO = 1150, A = [0.55, 1.85, 3.1], D = 1.05, Q = lista(9, i => i < 4 ? [(i - 1.5) * 118, 1412] : [(i - 6) * 118, 1488]), SIGUE = [0, 2, 1, 0, 2, 0, 3, 0, 1]
    pieza('x-embu-farolas', F, { pal: 'noche', hold: 6, deriva: 0, que: 'Una calle de noche: bajo cada farola llegan menos', tit: 'Entre luz y luz|se *pierden' }, (g, t, p) => {
      const av = m => A.reduce((s, a) => s + va(m, a, D, 'sua'), 0), cono = (x, c) => { c.moveTo(x - 60, 640); c.lineTo(x + 60, 640); c.lineTo(x + 400, 1470); c.ellipse(x, 1470, 400, 78, 0, 0, PI); c.closePath() }
      g.cam(540 + av(t) * PASO, 960, 1, 0, () => {
        g.trazo([[-300, 1590], [PASO * 3 + 1300, 1590]], { lw: 9 })
        for (let l = 0; l < 4; l++) { const x = 540 + l * PASO; g.recorta(c => cono(x, c), () => { g.rect(x - 420, 600, 840, 1000, 0, 'rgba(228,223,211,.13)'); g.elip(x, 1470, 400, 78, 'rgba(228,223,211,.13)')
          Q.forEach(([dx, y], i) => { const q = SIGUE[i], m = min(av(t), q + 0.5), an = t > 0 && av(t + 0.05) - av(t - 0.05) > 0.01 && m < q + 0.5; g.ficha(540 + m * PASO + dx * mix(1, 0.25, cl((m - q) * 2)), y - 40 - (an ? abs(sin(m * 26 + i)) * 26 : 0), 54, { e: q === 3 && t > 4.75 ? 'atendida' : 'llena', sem: i }) }) })
          g.trazo(curva([[x + 400, 1590], [x + 400, 700], [x + 340, 560], [x + 170, 530], [x, 580]], 12), { lw: 15 }); g.forma([[x - 44, 584], [x + 44, 584], [x + 92, 644], [x - 92, 644]], 'tinta', { lw: 8 }) }
      })
      g.titular(p.tit, 90, 214, { t0: 3.3, clave: 4.5, s: 124 })
    }) }

  // ── Sobre la persona ──
  // Dos líneas de tiza salen del micrófono y suben abriéndose: él quedó adentro del embudo
  { const L = curva([[496, 1580], [494, 1400], [410, 1240], [210, 1090], [112, 820], [82, 460], [52, 60]], 16), CAE = curva([[128, -70], [150, 440], [178, 790], [262, 1012], [470, 1196], [540, 1380], [540, 1760]], 16), esp = P => P.map(([x, y]) => [1080 - x, y]), DER = esp(L), CD = esp(CAE)
    pieza('x-embu-adentro', F, { pal: 'noche', sobre: true, hold: 4.8, que: 'Un embudo de tiza que deja a la persona adentro', tit: 'vos estás *acá' }, (g, t, p) => {
      const fin = 4.45; for (const P of [L, DER]) g.trazo(P, { t0: 0.05, d: 1.35, curva: 'trayecto', tf: fin, lw: 17 })
      lista(5, i => { const u = t - 1.15 - i * 0.55, k = u / 1.45; if (u > 0 && k < 1 && t < fin) { const q = punto(i % 2 ? CD : CAE, k * k * 0.45 + k * 0.55); g.ficha(q[0], q[1], 40) } })
      // crema con su sombra: la tiza sola se pierde sobre un plano claro
      const o = { a: 'c', t0: 1.5, clave: 2.35, tf: fin, s: 118, an: 660, lin: 1 }; g.titular(p.tit, 545, 233, { ...o, c: 'rgba(12,15,13,.72)', clave: 99 }); g.titular(p.tit, 540, 226, { ...o, c: CREMA })
    }) }

  // Tres vasos en escalera: cada uno vuelca en el siguiente y siempre pasa menos
  { nuevo('03-vaso', { w: 240, h: 290, p: { boca: [0, -130] }, dib(g, o, a, b) { if (a) g.forma(pElipse(0, -130, 118, 30, 30), 'oscuro', { lw: 5 }); if (b) { g.forma([[-118, -130], ...pElipse(0, -130, 118, 30, 16, PI, 0), [118, -130], [84, 145], [-84, 145]], 'papel', { som: [-20, 0], den: 0.2 }); g.forma([[-106, -40], [106, -40], [95, 50], [-95, 50]], 'tema', { sombra: false, lw: 4 }) } } })
    const V = [[186, 1225], [536, 1325], [886, 1415]], SITIO = [[-42, -122], [42, -126], [0, -146], [-60, -70], [60, -70], [0, -84]], R = 40, T = [0.8, 2.35], giro = (t, a) => va(paso(t, 24), a, 0.32, 'sua') * (1 - va(paso(t, 24), a + 0.95, 0.3, 'sua')) * (t < a + 1.3 ? 1 : 0), PASA = [3, 1]
    pieza('x-embu-vasos', F, { pal: 'azul', sobre: true, hold: 5, que: 'Tres vasos en escalera: cada uno vuelca menos en el otro', uno: 'hola', dos: 'conversación', tres: 'cita' }, (g, t, p) => {
      const tf = 4.75, S = 1.02, pone = (i, k) => [V[i][0] + k * 172, V[i][1] - k * 84, k * 1.85], enV = (i, k, [u, v]) => { const [x, y, r] = pone(i, k), a = u * S, b = v * S; return [x + a * cos(r) - b * sin(r), y + a * sin(r) + b * cos(r)] }
      const quien = [3, 4, 5, 2, 1, 0], LLEGA = [null, [[0, -140], [-46, -120], [46, -120]], [[0, -128]]]
      V.forEach((v, i) => { const k = i < 2 ? giro(t, T[i]) : 0, [x, y, r] = pone(i, k), pz = pose(t, i * 0.13, 'corta', tf); if (!pz) return; const caja = c => g.dib(x, y, { s: S * pz.s, r: r + pz.r }, () => g.con('cartulina', () => g.objeto('03-vaso', 0, 0, { s: 240, capa: c }))); caja('atras')
        quien.forEach((s, j) => { // j-ésima ficha del primer vaso: las últimas en la lista son las que salen
          const sal = l => T[l] + 0.27 + (5 - j) * 0.12, max1 = j > 5 - PASA[0] ? (j > 5 - PASA[1] ? 2 : 1) : 0; let l = 0, u = 9; while (l < max1 && t >= sal(l) + 0.34) l++; if (l < max1 && t >= sal(l)) u = (t - sal(l)) / 0.34
          if (l === i && u > 1) { const q = enV(i, k, l ? LLEGA[l][5 - j] : SITIO[s]); g.ficha(q[0], q[1], R, { sombra: false, e: l === 2 && t > 4 ? 'atendida' : l < 2 && l === max1 && t > T[l] + 1.5 ? 'perdida' : 'llena' }) }
          if (u <= 1 && l + 1 === i) { const k0 = giro(t, T[l]), a = enV(l, k0, [0, -140]), b = enV(i, 0, [0, -140]); g.ficha(mix(a[0], b[0], u), mix(a[1], b[1], u * u) - sin(u * PI) * 26, R, { sombra: false }) } })
        caja('delante') })
      g.tira(p.uno, 540, 232, { t0: 0.1, tf: T[0] + 0.5, s: 112 }); g.tira(p.dos, 540, 232, { t0: T[0] + 0.5, tf: T[1] + 0.5, s: 112 }); g.tira(p.tres, 540, 232, { t0: T[1] + 0.5, tf, s: 112, tono: 'tema' })
    }) }

  // Una hoja plana se enrolla en cono, a cinco poses; entran cuatro y asoma una
  { const K = [0, 0.3, 0.58, 0.82, 1], Y = 1316
    pieza('x-embu-cono', F, { pal: 'petroleo', sobre: true, hold: 4.6, que: 'Una hoja se enrolla y queda hecha embudo', tira: 'esto es un embudo' }, (g, t, p) => {
      const tf = 4.35, u = floor((t - 0.75) * 8 + 1e-6), k = K[cl(u, 0, 4)], pz = pose(t, 0, 'corta', tf); if (!pz) return
      const TL = [mix(-205, -192, k), mix(-205, -176, k)], TR = [mix(205, 192, k), TL[1]], BR = [mix(205, 32, k), mix(205, 206, k)], BL = [mix(-205, -32, k), BR[1]], ry = 44 * k
      g.dib(540, Y, { s: pz.s, r: pz.r + (1 - k) * -0.16 }, () => g.con('cartulina', () => {
        if (k > 0) g.forma(pElipse(0, TL[1], TR[0], ry, 34), 'oscuro', { sombra: false })
        // entran cuatro, en arco desde los costados
        lista(4, i => { const w = (t - 1.55 - i * 0.24) / 0.5; if (w <= 0 || w >= 1) return; const s = i % 2 ? 1 : -1; g.ficha(mix(s * 610, s * 30, w), mix(-300, -110, w * w) - sin(w * PI) * 40, 40, { sombra: false }) })
        const a = va(paso(t, 12), 3.05, 0.35, 'out2'); if (a > 0) g.ficha(0, 160 + 66 * a, 40, { sombra: false })
        const boca = k > 0 ? pElipse(0, TL[1], TR[0], ry, 18, PI, 0) : [TL, TR]; g.forma([...boca, BR, BL], 'papel', { som: [-24, 0], den: 0.2 })
        // la vuelta de papel que monta por delante
        if (k > 0) g.forma([TR, [mix(205, -40, k), mix(-205, TL[1] + 40, k)], [mix(205, -14, k), mix(205, 200, k)], BR], 'tema', { som: [22, 0], den: 0.25 })
      }))
      g.tira(p.tira, 540, 232, { t0: 1.45, tf, s: 108 })
    }) }

  // Tres argollas sostenidas con varas desde los costados, cada una más chica. En la tercera la ficha no entra
  { const AR = [[1236, 232], [1366, 172], [1526, 104]], R = 64, RY = 0.32, aro = (a, g0, g1) => [...pElipse(0, 0, a, a * RY, 26, g0, g1), ...pElipse(0, 0, a - 42, (a - 42) * RY - 6, 26, g1, g0)], TR = 2.05, ENT = curva([[1180, 1110], [860, 1092], [640, 1112], [540, 1190]], 12)
    pieza('x-embu-argollas', F, { pal: 'rojo', sobre: true, hold: 4.7, que: 'La ficha pasa dos argollas y se traba en la tercera', tira: 'acá se traba' }, (g, t, p) => {
      const tf = 4.45, u = t - TR, reb = u > 0 ? sin(u * 21) * exp(-u * 4.2) * 30 + 12 * va(u, 0, 0.2) : 0, y = i => AR[i][0] + reb * [0.35, 0.65, 1][i] + (t < TR ? sin(cl((t - [1.12, 1.55, 9][i]) / 0.5) * PI * 3) * 7 * (1 - cl((t - [1.12, 1.55, 9][i]) / 0.5)) : 0)
      if (t >= tf + 0.1) return
      const e = va(t, 0.45, 0.6, 'lin'), q = e < 1 ? punto(ENT, e) : [540, t < TR ? mix(1190, AR[2][0] - 34, va(t, 1.05, TR - 1.05, 'in2')) : y(2) - 34], pone = pz => pz
      const ent = i => pose(t, 0.02 + i * 0.12, 'corta', tf), vara = i => { const s = i % 2 ? 1 : -1, x1 = 540 + s * (AR[i][1] - 22), x0 = 540 + s * 640; g.con('cartulina', () => g.forma([[x0, AR[i][0] + 34 * (i - 1) - 21], [x1, y(i) - 14], [x1, y(i) + 14], [x0, AR[i][0] + 34 * (i - 1) + 21]], i === 2 ? 'oscuro' : 'segundo', { sem: i + 4 })) }
      for (const i of [0, 1, 2]) if (ent(i)) vara(i)
      const mitad = (i, a, b) => { const z = pone(ent(i)); if (z) g.con('cartulina', () => g.dib(540, y(i), { s: z.s, r: z.r }, () => g.forma(aro(AR[i][1], a, b), i === 2 ? 'tema' : 'papel', { sem: i }))) }
      AR.forEach((_, i) => mitad(i, PI, 2 * PI)); if (t > 0.45 && t < tf) g.ficha(q[0], q[1] + (u > 0.9 ? -abs(sin(cl((u - 0.9) / 0.7) * PI * 2)) * 16 : 0), R, u > 0.3 ? { e: 'espera', k: cl((u - 0.3) / 2.2) * 0.9 } : {}); AR.forEach((_, i) => mitad(i, 0, PI))
      g.tira(p.tira, 540, 232, { t0: TR + 0.05, tf, s: 116 })
    }) }

  // El embudo armado al revés: primero cae la última etapa y cada tira nueva la empuja hacia abajo
  { const AN = [440, 580, 710, 850], T = [0.05, 0.95, 1.85, 2.85], Y0 = 1128, PA = 118
    pieza('x-embu-al-reves', F, { pal: 'bordo', sobre: true, hold: 4.7, que: 'La última etapa cae primero y las otras la empujan', pasos: ['vendiste', 'vino', 'agendó', 'escribió'] }, (g, t, p) => {
      const tf = 4.45; p.pasos.slice(0, 4).forEach((s, i) => { let y = Y0; for (let j = i + 1; j < 4; j++) y += PA * va(paso(t, 24), T[j], 0.2, 'out2'); const w = AN[i], w1 = AN[i - 1] || 330, ul = i === 3
        g.recorte(540, y, { t0: T[i], tf: tf + 0.06 * i, r: [-1.5, 1, -1, 0.6][i], modo: 'gira' }, () => { g.forma([[-w / 2, -55], [w / 2, -55], [mix(w, w1, 0.55) / 2, 55], [-mix(w, w1, 0.55) / 2, 55]], ul ? 'tema' : i % 2 ? 'segundo' : 'papel', { sem: i }); if (ul) g.ficha(-w / 2 + 128, 0, 38, { sombra: false }); g.txt(s, ul ? 46 : 0, 0, { s: g.entra(s, mix(w, w1, 0.55) - (ul ? 200 : 70), 84, { f: 'k', w: 700 }), f: 'k', w: 700, c: ul ? CREMA : g.tono('tinta') }) }) })
    }) }

  // Papel plegado: cada solapa se abre hacia afuera y descubre un cuadrado más chico. En el del medio hay una hora
  { const A = [216, 200, 184], TO = ['tema', 'claro', 'segundo'], T = [0.75, 1.7, 2.65], LADO = [[-1, 0], [1, 0], [0, 1]], AB = [0.55, 0.08, -0.4, -0.7]
    pieza('x-embu-solapas', F, { pal: 'verde', sobre: true, hold: 4.7, que: 'Tres solapas se abren y en el centro hay una hora', pasos: ['abrís', 'preguntás', 'calificás', 'las 17:00'] }, (g, t, p) => {
      g.recorte(540, 1296, { t0: 0, tf: 4.45, r: -2, modo: 'corta' }, () => {
        const sq = a => pRect(-a, -a, a * 2, a * 2), tx = (s, a, c, z = 130) => g.txt(s, 0, 0, { s: g.entra(s, a * 2 - 40, z), f: 'n', w: 800, c })
        const abre = A.map((_, i) => t < T[i] ? 1 : AB[min(3, floor((t - T[i]) * 10 + 1e-6))]), k = abre.findIndex(v => v > 0), n = k < 0 ? 3 : k
        // las abiertas, de la primera a la última; debajo de cada cerrada, el cuadrado siguiente
        abre.forEach((v, i) => { if (v > 0) return; const [dx, dy] = LADO[i], a = A[i], P = sq(a).map(([x, y]) => dx ? [dx * a + (x - dx * a) * v, y * (1 - 0.1 * v)] : [x * (1 - 0.1 * v), dy * a + (y - dy * a) * v]); g.forma(P, TO[i], { sem: i, rayas: 0.2 }) })
        g.forma(sq(A[0]), 'papel', { sem: 8 }); for (let i = 1; i <= Math.min(n, 2); i++) g.forma(sq(A[i]), i === 2 ? 'papel' : 'segundo', { sem: 9 + i })
        if (n === 3 || abre[2] < 1) { g.forma(sq(A[2] - 8), 'papel', { sem: 12 }); g.resalta(-A[2] + 22, 6, A[2] * 2 - 44, 104, va(paso(t, 12), T[2] + 0.55, 0.3, 'lin')); tx(p.pasos[3], A[2] - 8, g.tono('tinta'), 120) }
        for (let i = 2; i >= 0; i--) { const v = abre[i]; if (v <= 0 || i > n + 1) continue; const [dx, dy] = LADO[i], a = A[i]; g.en(dx * a, dy * a, { sx: dx ? v : 1, sy: dy ? v : 1 }, () => g.en(-dx * a, -dy * a, {}, () => { g.forma(sq(a), TO[i], { sem: i }); if (v === 1 && i === n || v > 0.4 && v < 1) tx(p.pasos[i], a, i ? g.tono('tinta') : CREMA) })) }
      })
    }) }
}
