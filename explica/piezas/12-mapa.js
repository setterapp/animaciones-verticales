// 12 · El mapa del sistema: el negocio visto desde arriba. Lugares, conexiones y zonas de las que nadie sabe nada
{ const { familia, pieza, pr, va, mix, cl, rnd, vida, paso, punto, parcial, bez, curva, reparte, campo, pRect, pElipse, pRedondo, CREMA, TINTA } = V9, { abs, sin, cos, PI, min, max, floor, hypot, atan2 } = Math, TAU = PI * 2
  V9.familia('mapa', 'El mapa del sistema', 'El negocio visto desde arriba: lugares, conexiones y zonas sin datos')

  // valor con paradas: V = [[cuándo, dura, a dónde, curva], …]
  const sigue = (t, v, V) => V.reduce((a, [t0, d, b, c]) => t < t0 ? a : mix(a, b, va(t, t0, d, c || 'sua')), v)
  // golpe corto: 0 → 1 → 0
  const toque = (t, t0, d = 0.16) => t > t0 && t < t0 + d ? sin((t - t0) / d * PI) : 0
  // vaivén que se apaga
  const vaiven = (t, t0, fr = 14, fre = 5) => t < t0 ? 0 : sin((t - t0) * fr) * Math.exp(-(t - t0) * fre)
  // recorrido de tramos rectos con las esquinas redondeadas
  const codos = (P, R) => P.flatMap((B, i) => { if (!i || i === P.length - 1) return [B]; const h = Q => { const d = hypot(Q[0] - B[0], Q[1] - B[1]), r = min(R, d / 2) / d; return [mix(B[0], Q[0], r), mix(B[1], Q[1], r)] }, a = h(P[i - 1]), c = h(P[i + 1]), m = q => [mix(q[0], B[0], 0.55), mix(q[1], B[1], 0.55)]; return bez(a, m(a), m(c), c, 10) })
  // la venta: un recibo con el signo pesos y dos renglones
  const venta = (g, x, y, s) => g.dib(x, y, {}, () => { g.objeto('recibo', 0, 0, { s }); g.txt('$', 0, -s * 0.26, { s: s * 0.66, f: 'k', w: 700, c: TINTA }); for (const [f, w] of [[0.18, 0.3], [0.38, 0.2]]) g.trazo([[-s * 0.3, s * f], [s * w, s * f]], { lw: 7, c: 'tinta', fija: true }) })
  // calle: banda de papel con borde de tinta
  const calle = (g, P, an, o = {}) => { g.trazo(P, { lw: an + 12, fija: true, c: 'tinta', ...o }); g.trazo(P, { lw: an + 3, fija: true, c: 'papel', ...o }) }

  // 1 · DOBLADO — cada hoja se abre sobre su doblez y el recorrido sigue en la de al lado; la última está arrancada
  { const PW = 410, PH = 350, X0 = 130, Y0 = 520, AB = [-9, 0.45, 1.05, 1.6, 2.1, 2.6], H = [[0, 2, 'd'], [1, 2, 'd'], [1, 1, 's'], [0, 1, 'i'], [0, 0, 's'], [1, 0, 'd']]
    const RU = curva([[232, 1452], [400, 1500], [560, 1390], [760, 1440], [860, 1300], [780, 1110], [600, 1050], [420, 1110], [230, 1000], [220, 800], [350, 690], [500, 742], [646, 690]], 12), roto = v => 0.26 + 0.05 * sin(v * 9) + (rnd(floor(v * 12), 4) - 0.5) * 0.07
    const RIO = curva([[100, 900], [330, 880], [470, 960], [700, 900], [960, 1010]], 10)
    const impreso = g => { for (const x of [205, 330, 470, 620, 735, 850]) g.trazo([[x, 500], [x + 30, 1600]], { lw: 5, c: g.P.ln, fija: true }); for (const y of [610, 720, 835, 1010, 1130, 1270, 1380, 1500]) g.trazo([[100, y], [980, y - 26]], { lw: 5, c: g.P.ln, fija: true })
      g.trazo(RIO, { lw: 46, c: 'claro', fija: true }); for (const [x, y, w, h] of [[480, 1160, 150, 98], [340, 736, 126, 82], [640, 1290, 100, 74], [220, 1150, 100, 100], [860, 1390, 78, 92]]) g.trama(pRect(x, y, w, h), { den: 0.25, c: 'tema' })
      g.trazo(RU, { lw: 20, c: 'papel', fija: true }); g.trazo(RU, { lw: 13, c: 'tema', dash: [34, 20], fija: true }); g.objeto('reel', 226, 1420, { s: 84 }); g.objeto('sobre', 846, 1190, { s: 124 }) }
    pieza('x-mapa-doblado', 'mapa', { pal: 'petroleo', hold: 6.4, que: 'Un mapa de bolsillo se despliega hoja por hoja; la última está arrancada y el camino termina en el borde roto', tit: 'Te falta un *pedazo' }, (g, t, p) => {
      const hoja = (i, k) => { const [cx, cy, d] = H[i], c = -cos(PI * k), e = sin(PI * k) * 30, x = X0 + cx * PW, y = Y0 + cy * PH, f = i === 5 ? roto : () => 1
        const L = (u, v) => d === 's' ? [x + PW * v + (v - 0.5) * 2 * e * u, y + PH - PH * c * u] : [d === 'd' ? x + PW * c * u : x + PW - PW * c * u, y + PH * v + (v - 0.5) * 2 * e * u]
        const Q = [L(0, 0), ...Array.from({ length: 13 }, (_, j) => L(f(j / 12), j / 12)), L(0, 1)]; if (i < 5) Q.splice(2, 11)
        g.forma(Q, c < 0 ? (i === 1 ? 'tema' : 'segundo') : 'papel', { som: c < 0 ? [-20, -18] : null, sem: i })
        if (c > 0.02) { g.recorta(q => { Q.forEach((z, j) => j ? q.lineTo(z[0], z[1]) : q.moveTo(z[0], z[1])); q.closePath() }, q => { const px = d === 'd' ? x : x + PW, py = y + PH; q.translate(px, py); d === 's' ? q.scale(1, c) : q.scale(c, 1); q.translate(-px, -py); impreso(g) }); if ((cx + cy) % 2) g.trama(Q, { den: 0.05, o: 0.5 }); g.forma(Q, null, { c: TINTA, sem: i, lw: 6 }) }
        else if (i === 1 && k < 0.5) { const m = L(0.5, 0.5); g.en(m[0], m[1], { sx: abs(c) }, () => { g.trazo(curva([[-120, 60], [-50, -40], [40, 40], [110, -50]], 8), { lw: 14, c: CREMA, dash: [30, 20], fija: true }) }) } }
      g.camara([[0, X0 + PW / 2, Y0 + PH * 2.5, 1.9], [0.4, 540, 960, 1, 2.2, 'viaje']], () => {
        for (let i = 0; i < 6; i++) { const k = va(paso(t, 24), AB[i], 0.46, 'sua'); if (i && t < AB[i - 1] + 0.44) break; hoja(i, i ? k : 1) }
        const s = va(t, 3.05, 1.6, 'trayecto'); if (t > 4.9) g.trazo([[X0 + PW * 1.4, Y0], [X0 + PW * 2, Y0], [X0 + PW * 2, Y0 + PH - 12]], { t0: 4.9, d: 0.5, lw: 6, dash: [26, 24], c: g.P.mu })
        if (t > 2.95) { const q = punto(RU, s); g.ficha(q[0] + vaiven(t, 4.6, 18, 4) * 9, q[1], 48, { e: 'llena', s: pr(t, 2.95, 0.15) }) } }, { acerca: 0.003 })
      g.titular(p.tit, 90, 230, { t0: 3.7, clave: 4.75, s: 124 }) }) }

  // 2 · LEYENDA — los símbolos se van caminando a su lugar; la espera se mete en el medio y estira el camino
  { const LE = [240, 540, 840], MA = [[[80, 740, 120, 150], [560, 500, 190, 110], [810, 520, 180, 130]], [[80, 940, 200, 160], [860, 700, 130, 130]], [[90, 1150, 190, 190], [300, 1012, 140, 108], [936, 1000, 110, 120], [640, 1210, 190, 110], [880, 1200, 110, 170], [90, 1400, 240, 160]]]
    pieza('x-mapa-leyenda', 'mapa', { pal: 'azul', hold: 6.6, que: 'La leyenda del mapa: cada símbolo camina a su lugar y la espera estira el camino', tit: 'En el medio hay una *espera', a: 'Lead', b: 'Setter', c: 'Espera' }, (g, t, p) => {
      const T = [0.55, 1.45, 2.6], k = T.map((a, i) => va(t, a, i === 2 ? 1 : 0.8, 'viaje')), emp = va(t, 3.3, 0.9, 'viaje'), A = [230, 600], B = [mix(780, 800, emp), mix(960, 1440, emp)], C = [mix(500, 600, emp), mix(775, 1080, emp)]
      for (const [w, c] of [[78, 'tinta'], [66, 'claro']]) g.trazo(curva([[1140, 880], [900, 930], [700, 1010], [470, 940], [260, 1030], [-60, 1090]], 12), { lw: w, c, fija: true, t0: 0.9, d: 0.9 })
      MA.forEach((m, j) => m.forEach(([x, y, w, h], i) => { const t0 = [1.15, 2.05, 3.7][j] + i * 0.12; if (t > t0) g.dib(x + w / 2, y + h / 2, { s: paso(t - t0, 12) < 0.09 ? 0.7 : 1 }, () => { if ((i + j) % 3 === 1) { for (const [a, b, r] of [[-0.26, 0.12, 0.34], [0.24, 0.2, 0.3], [0.02, -0.22, 0.36]]) g.forma(pElipse(a * w, b * h, r * min(w, h) * 1.1, undefined, 18), 'claro', { som: [-12, -12], lw: 5, sem: i }); return }
        // techo a cuatro aguas visto de arriba: una mitad en sombra, la cumbrera y las limas
        const a = w / 2, b = h / 2, l = w > h, e = min(a, b) * 0.8, u = l ? [-a + e, 0] : [0, -b + e], v = l ? [a - e, 0] : [0, b - e]; g.forma(pRect(-a, -b, w, h), 'papel', { lw: 6, som: [0, 0], sem: i }); g.forma(l ? [[-a, b], u, v, [a, b]] : [[a, -b], u, v, [a, b]], 'segundo', { lw: 5, sombra: false, sem: i }); for (const [s, q] of [[u, [-a, -b]], [u, l ? [-a, b] : [a, -b]], [v, [a, b]], [v, l ? [a, -b] : [-a, b]]]) g.trazo([s, q], { lw: 5, fija: true }) }) }))
      const V = curva([A, [mix(320, 420, emp), mix(660, 735, emp)], [mix(410, 700, emp), mix(717, 860, emp)], C, [mix(640, 400, emp), mix(868, 1270, emp)], B], 14); calle(g, V, 62, { t0: 2, d: 0.55 }); g.trazo(V, { t0: 2.1, d: 0.55, lw: 8, c: 'tema', dash: [30, 24], fija: true })
      const baja = va(t, 3.2, 0.7, 'in2') * 800; if (baja < 790) g.en(0, baja, {}, () => { g.forma(pRect(90, 1210, 900, 350), 'papel', { lw: 7, som: [0, -20] }); g.trazo([[390, 1250], [390, 1520]], { lw: 4, c: g.P.ln, fija: true }); g.trazo([[690, 1250], [690, 1520]], { lw: 4, c: g.P.ln, fija: true }) })
      const lugar = (i, D) => { const x0 = LE[i], y0 = 1330 + (t < T[i] ? 0 : baja * (1 - k[i])), s = sin(k[i] * PI); return [mix(x0, D[0], k[i]) - (i > 1 ? 210 * s : 0),mix(y0, D[1], k[i]) - abs(sin(k[i] * PI * 4)) * 22 * s] }
      const n = (s, q, i, dx, dy) => g.txt(s, mix(q[0], q[0] + dx, k[i]), mix(q[1] + 130, q[1] + dy, k[i]), { s: g.entra(s, 240, 80), f: 'n', w: 800 })
      const a = lugar(0, A), b = lugar(1, B), c = lugar(2, C); g.ficha(a[0], a[1], 66, {}); n(p.a, a, 0, 160, -8); g.setter(b[0], b[1], 122); n(p.b, b, 1, 0, 126)
      g.ficha(c[0], c[1], 66, { e: 'espera', k: mix(0.25, 0.72, va(t, 3.3, 1.6, 'sua')) }); n(p.c, c, 2, 205, 26)
      g.titular(p.tit, 90, 220, { t0: 3.7, clave: 4.7, s: 120 }) }) }

  // 3 · SIN DATOS — la costa está dibujada al detalle; adentro solo existe lo que la pluma va pisando
  { V9.nuevo('12-pluma', { w: 700, h: 200, p: { punta: [0, 0] }, dib(g) { g.forma([[0, 0], [70, -26], [150, -34], [150, 34], [70, 26]], 'tinta', { lw: 4 }); if (!g._neg) g.trazo([[14, 0], [92, 0]], { lw: 4, c: CREMA, fija: true }); g.forma(pRect(150, -40, 70, 80), 'papel', { lw: 5 }); g.forma([[220, -36], [480, -44], [690, -14], [690, 14], [480, 44], [220, 36]], 'tema', { lw: 6, som: [0, -20] }) } })
    const CO = curva([[150, 700], [270, 580], [430, 610], [560, 540], [760, 580], [930, 680], [900, 830], [985, 960], [960, 1150], [890, 1270], [925, 1420], [770, 1540], [600, 1490], [450, 1555], [270, 1500], [130, 1380], [170, 1200], [90, 1040], [160, 880]], 6, true).slice(0, -1), N = CO.length
    const RU = curva([[985, 1110], [850, 1060], [760, 1130], [650, 1050], [560, 1130], [430, 1060], [330, 1130]], 14), DI = [[0.12, 850, 960, 'c'], [0.24, 830, 1180, 'a'], [0.38, 700, 960, 'a'], [0.52, 640, 1160, 'c'], [0.68, 520, 1030, 'a'], [0.8, 460, 1160, 'a'], [0.93, 370, 980, 'c']]
    pieza('x-mapa-sin-datos', 'mapa', { pal: 'petroleo', hold: 6.6, que: 'Una carta con la costa detallada y el interior en blanco; la pluma entinta solo por donde pasa', tit: 'Tierra sin *datos', a: 'vistas', b: 'me gusta', c: 'seguidores', d: '¿y qué vendió?' }, (g, t, p) => {
      const E = e => CO.map(q => [540 + (q[0] - 540) * e, 1050 + (q[1] - 1050) * (1 + (e - 1) * 0.8)])
      g.poli(E(1.15), g.P.sf); for (const [e, l] of [[1.15, 5], [1.1, 4], [1.05, 4]]) g.trazo([...E(e), E(e)[0]], { lw: l, c: g.P.mu, fija: true })
      g.forma(CO, 'papel', { lw: 11 }); for (let i = 0; i < N; i += 2) { const q = CO[i], a = atan2(1050 - q[1], 540 - q[0]), l = 26 + 26 * rnd(i, 3); g.trazo([[q[0] + cos(a) * 10, q[1] + sin(a) * 10], [q[0] + cos(a) * l, q[1] + sin(a) * l]], { lw: 6, c: 'tema', fija: true }) }
      for (const [s, x, y] of [[p.a, 330, 700], [p.b, 720, 700], [p.c, 420, 1448]]) g.txt(s, x, y, { s: 64, f: 'n', w: 700, c: g.P.ac })
      const k = sigue(t, 0, [[0.55, 1.15, 0.52, 'trayecto'], [1.95, 1.1, 1, 'trayecto']]), q = punto(RU, k); g.trazo(RU, { k, lw: 11, c: 'tema', dash: [28, 18], fija: true })
      for (const [f, x, y, n] of DI) if (k > f) { const z = cl((k - f) * 9); n === 'c' ? [[-56, 0, 62], [30, 10, 48]].forEach(([dx, dy, r]) => g.trazo([[x + dx - r, y + dy + r * 0.5], [x + dx - r * 0.2, y + dy - r * 0.6], [x + dx + r, y + dy + r * 0.5]], { k: z, lw: 7, c: 'tinta' })) : [[-34, 6], [28, -10]].forEach(([dx, dy]) => { g.trazo([[x + dx, y + dy + 44], [x + dx, y + dy]], { k: z, lw: 6, c: 'tinta' }); if (z > 0.5) g.forma(pElipse(x + dx, y + dy - 22, 24, 32, 16), 'claro', { lw: 5 }) }) }
      g.anota(p.d, 550, 1310,{ t0: 3.35, s: 118, r: -2, c: 'tema', an: 600 })
      const w = t > 3.35, es = cl((t - 3.35) / 0.63), pu = w ? [mix(270, 830, es), 1330 - es * 24+ sin(t * 40) * 14 * (es < 1 ? 1 : 0)] : q, s = va(t, 4.15, 0.7, 'in2'); if (s < 1) g.objeto('12-pluma', pu[0] + s * 900, pu[1] - s * 900 + (k < 1 ? sin(t * 26) * 3 : 0), { s: 560, r: -52 })
      g.titular(p.tit, 90, 220, { t0: 1.6, clave: 4.3, s: 124 }) }) }

  // 4 · ESPAGUETI — el camino real entre escritorios; se corren los escritorios y la línea se tensa
  { const D = [[260, 800, 230, 760], [800, 800, 850, 860], [540, 1070, 230, 1090], [255, 1330, 230, 1420], [825, 1340, 850, 1260]], NP = 240
    const A = reparte(curva([[540, 1600], [620, 1440], [930, 1490], [940, 1210], [690, 1215], [400, 1190], [430, 1460], [145, 1470], [140, 1160], [380, 950], [700, 950], [720, 1200], [395, 1230], [150, 960], [140, 680], [400, 660], [430, 960], [660, 910], [930, 960], [940, 690], [640, 690], [540, 670]], 12), NP), B = reparte([[540, 1600], [540, 670]], NP)
    pieza('x-mapa-espagueti', 'mapa', { pal: 'verde', hold: 6.6, que: 'Oficina en planta: el camino de un lead queda como un plato de fideos hasta que se corren los escritorios', tit: 'Tantas vueltas|para una *cita' }, (g, t, p) => {
      const m = va(t, 3.2, 0.85, 'viaje'), k = va(t, 0.25, 2.5, 'trayecto'), v = vaiven(t, 3.95, 30, 6) * 16, P = A.map((q, i) => [mix(q[0], B[i][0], m) + v * sin(i / NP * PI), mix(q[1], B[i][1], m)])
      for (const w of [[[430, 1600], [70, 1600], [70, 490], [1010, 490], [1010, 1600], [650, 1600]]]) { g.trazo(w, { lw: 26, c: 'tinta', fija: true }); g.trazo(w, { lw: 11, c: 'papel', fija: true }) }
      D.forEach(([x0, y0, x1, y1], i) => { const u = va(t, 3.1 + i * 0.05, 0.75, 'viaje'), x = mix(x0, x1, u), y = mix(y0, y1, u); g.forma(pRect(x - 125, y - 74, 250, 118), 'claro', { som: [-18, -16], sem: i }); g.forma(pRect(x - 84 + (i % 3) * 40, y - 52, 60, 76), 'papel', { lw: 4.5, sem: i }); g.setter(x, y + 84, 62) })
      g.objeto('agenda', 540, 590, { s: 190, cols: ['', '', ''], filas: 3 }); g.trazo(P, { k, lw: 12, c: 'tema', fija: m > 0 })
      const q = t < 3.2 ? punto(A, k) : [540, 1600]; if (t < 3.2) g.ficha(q[0], q[1], 42, { e: 'espera', k: 0.85 * k }); else { const r = va(t, 4.25, 0.6, 'viaje'); g.ficha(540, mix(1600, 670, r), 46, { e: t > 4.85 ? 'atendida' : 'llena', o: cl((t - 3.9) / 0.1) }) }
      g.titular(p.tit, 90, 220, { t0: 1.7, clave: 4.85, s: 118 }) }) }

  // 5 · TROCHA — dos vías con distinto ancho: el vagón no sigue y hay que pasar todo a mano
  { const X = 730, SL = i => [(i % 2 ? 1 : -1) * 48, -100 + floor(i / 2) * 100], SB = i => [(i % 2 ? 1 : -1) * 74, -110 + floor(i / 2) * 110], T0 = 2.15, DU = 0.86
    const via = (g, an, y0, y1) => { for (let y = y0 + 30; y < y1; y += 78) g.forma(pRect(X - an / 2 - 48, y, an + 96, 30), 'segundo', { lw: 4.5, fija: true, sem: floor(y) }); for (const s of [-1, 1]) g.trazo([[X + s * an / 2, y0], [X + s * an / 2, y1]], { lw: 17, c: 'tinta', fija: true }) }
    const vagon = (g, y, an, h) => { for (const s of [-1, 1]) for (const v of [-0.3, 0.3]) g.forma(pRect(X + s * an / 2 - 17, y + v * h - 40, 34, 80), 'tinta', { lw: 4 }); g.forma(pRedondo(X - an / 2 - 4, y - h / 2, an + 8, h, 22), 'tema', { som: [-20, -16] }); g.forma(pRect(X - an / 2 + 24, y - h / 2 + 30, an - 48, h - 60), 'papel', { lw: 5 }) }
    pieza('x-mapa-trocha', 'mapa', { pal: 'petroleo', hold: 6.4, deriva: 0.015, que: 'Dos vías de distinto ancho en la misma estación: el vagón frena y hay que pasar todo a mano', tit: 'No se|*hablan', a: 'mensajes', b: 'calendario' }, (g, t, p) => {
      const y = mix(2350, 1250, va(t, 0, 1.1, 'lin') ** 0.9) + vaiven(t, 1.1, 16, 5) * 26, emp = toque(t, 1.1, 0.3) * 24
      via(g, 176, 1010, 2000); via(g, 336, -60, 920); vagon(g, 640, 336, 430); vagon(g, y, 176, 400)
      const n = floor((t - T0) / DU), u = (t - T0) / DU - n, ida = va(u, 0, 0.5, 'sua'), vu = va(u, 0.55, 0.45, 'sua'), act = t > T0 && n < 5, base = i => { const s = SL(i); return [X + s[0], y + s[1] - emp] }, fin = i => { const s = SB(i); return [X + s[0], 640 + s[1]] }
      const via3 = i => bez(base(i), [440, 1150], [400, 860], fin(i), 24)
      let car = null; for (let i = 0; i < 6; i++) { const j = act ? n : t > T0 ? 5 : -1; if (i < j || (i === j && ida >= 1)) { const f = fin(i); g.ficha(f[0], f[1], 40, { e: 'atendida' }) } else if (i === j && act) car = i; else { const b = base(i); g.ficha(b[0], b[1], 40, vida(t, { llega: 1.3, espera: 9, vacia: 7 })) } }
      if (t > 1.5) { let q; if (t < T0) q = [mix(-100, 560, va(t, 1.5, 0.6, 'borde')), 1190]; else if (act) { const P = via3(n), S = base(min(5, n + 1)); q = u < 0.55 ? punto(P, ida) : punto(bez(fin(n), [400, 860], [440, 1150], S, 24), vu) } else q = base(4); g.setter(q[0] - 58, q[1] + 26, 88, { r: vaiven(t, 0, 20, 0) * 3 }); if (car != null) g.ficha(q[0], q[1], 40, { e: 'espera', k: 0.3 + n * 0.08 }) }
      for (const [s, y0, x1] of [[p.b, 760, 520], [p.a, 1440, 590]]) { const st = { s: g.entra(s, 350, 76), f: 'n', w: 700, a: 'i' }; g.txt(s, 90, y0, st); g.trazo([[110 + V9.mide(s, st), y0 + 2], [x1, y0 + 2]], { lw: 6 }) }
      g.titular(p.tit, 90, 300, { t0: 1.25, clave: 2.9, s: 120, an: 380 }) }) }

  // 6 · SUBTE — dos combinaciones, una estación cerrada, y a dar toda la vuelta
  { const A = codos([[170, 580], [170, 800], [400, 1030], [400, 1560]], 60), B = codos([[70, 1090], [620, 1090], [770, 940], [770, 590]], 60), C = codos([[400, 1420], [820, 1420], [970, 1270], [970, 720], [840, 590], [770, 590]], 60)
    const ida = codos([[170, 580], [170, 800], [400, 1030], [400, 1090]], 60), dos = codos([[400, 1090], [620, 1090], [770, 940], [770, 900]], 60), baja = [[400, 1090], [400, 1420]], ES = [[170, 580, 1], [170, 740], [285, 915], [400, 1090, 1], [580, 1090, 1], [200, 1090], [400, 1255], [400, 1420, 1], [610, 1420], [820, 1420], [970, 1180], [970, 960], [970, 760], [770, 590, 1]]
    pieza('x-mapa-subte', 'mapa', { pal: 'azul-plano', hold: 6.8, que: 'Plano de subte: la ficha combina, encuentra la estación cerrada, vuelve dos y da toda la vuelta', tit: 'Un domingo cerrado y da la *vuelta', a: 'Historias', b: 'Mensajes', c: 'Calendario', d: 'cerrada' }, (g, t, p) => {
      const L = (P, c, i) => g.trazo(P, { t0: -0.35 + i * 0.18, d: 0.7, lw: 34, c, fija: true }); L(C, g.P.mu, 2); L(A, 'tema', 0); L(B, 'tinta', 1)
      ES.forEach(([x, y, g1], i) => { if (t > 0.1 + i * 0.02) g.circ(x, y, g1 ? 36 : 20, g.P.bg, TINTA, g1 ? 10 : 8) })
      const q = t < 1.45 ? punto(ida, va(t, 0.45, 0.85, 'viaje')) : t < 2.95 ? punto(dos, va(t, 1.45, 0.75, 'out2')) : t < 3.7 ? punto(dos, 1 - va(t, 2.95, 0.65, 'viaje')) : t < 4.15 ? punto(baja, va(t, 3.7, 0.42, 'viaje')) : punto(C, va(t, 4.2, 1.35, 'trayecto'))
      if (t > 2.12) { g.en(770, 760, { s: t < 2.2 ? 1.3 : 1 }, () => { g.circ(0, 0, 52, g.P.bg, TINTA, 10); g.linea([[-26, -26], [26, 26]], TINTA, 13); g.linea([[26, -26], [-26, 26]], TINTA, 13) }); g.txt(p.d, 700, 760, { s: 66, f: 'n', w: 800, a: 'd' }) } else g.circ(770, 760, 20, g.P.bg, TINTA, 8)
      for (const [s, x, y, an, a] of [[p.a, 236, 582, 380, 'i'], [p.b, 600, 1192, 340], [p.c, 770, 498, 480]]) g.txt(s, x, y, { s: g.entra(s, an, 72), f: 'n', w: 700, a })
      g.ficha(q[0], q[1] + (t < 2.95 ? vaiven(t, 2.2, 22, 5) * 16 : 0), 48, { e: t > 5.55 ? 'atendida' : t < 1.45 ? 'llena' : 'espera', k: 0.8 * cl((t - 1.45) / 4.1) })
      g.titular(p.tit, 90, 210, { t0: 2.75, clave: 5.2, s: 100, an: 910 }) }) }

  // 7 · ISLAS — cuatro lugares que no se tocan; con el último puente empieza a circular todo
  { const I = [[285, 745, -18, -34], [800, 705, 12, -34], [795, 1335, 14, 34], [285, 1375, -14, 34]], F = I.map(([x, y], i) => curva(Array.from({ length: 11 }, (_, j) => { const a = j / 11 * TAU, r = 0.9 + 0.22 * rnd(j + i * 13, 2); return [x + cos(a) * 214 * r, y + sin(a) * 168 * r] }), 5, true).slice(0, -1))
    const PU = [[[450, 810], [640, 790]], [[840, 830], [840, 1205]], [[640, 1290], [450, 1312]], [[245, 1250], [245, 870]]], RO = curva([PU[3][1], PU[0][0], PU[0][1], PU[1][0], PU[1][1], PU[2][0], PU[2][1], PU[3][0]], 14, true), T = [1.15, 1.7, 2.25, 3.05]
    const FR = PU.map(b => { let m = 1e9, f = 0; for (let i = 0; i <= 400; i++) { const q = punto(RO, i / 400), d = hypot(q[0] - b[0][0], q[1] - b[0][1]); if (d < m) { m = d; f = i / 400 } } return f })
    pieza('x-mapa-islas', 'mapa', { pal: 'petroleo-plano', hold: 6.6, que: 'Cuatro islas con una ficha varada en cada una; con el cuarto puente empiezan a circular', tit: 'Cada dato en su *isla', fin: 'Ahora *circula', n: ['Instagram', 'WhatsApp', 'planilla', 'agenda'] }, (g, t, p) => {
      for (let i = 0; i < 15; i++) { const x = 90 + rnd(i, 1) * 860, y = 560 + rnd(i, 2) * 1000 + sin(t * 1.4 + i) * 5; if (I.every(q => hypot((q[0] - x) / 1.3, q[1] - y) > 215)) g.trazo(curva([[x - 34, y], [x - 17, y - 13], [x, y], [x + 17, y - 13], [x + 34, y]], 5), { lw: 5, c: g.P.mu, fija: true }) }
      F.forEach((f, i) => { g.trazo([...f, f[0]].map(q => [I[i][0] + (q[0] - I[i][0]) * 1.13, I[i][1] + (q[1] - I[i][1]) * 1.13]), { lw: 4, c: g.P.mu, fija: true }); g.forma(f, i % 2 ? 'segundo' : 'tema', { lw: 7, sem: i }) })
      PU.forEach(([a, b], i) => { const k = va(paso(t, 24), T[i], 0.36, 'sua'); if (k <= 0) return; const l = hypot(b[0] - a[0], b[1] - a[1]) + 60, an = atan2(b[1] - a[1], b[0] - a[0]); g.dib(a[0] - cos(an) * 30, a[1] - sin(an) * 30, { r: an }, () => { const L = l * k; for (let x = 0; x < L - 20; x += 30) g.forma(pRect(x, -44, 24, 88), 'papel', { lw: 4.5, fija: true, sem: floor(x) }); for (const s of [-46, 46]) g.trazo([[-4, s], [L + 4, s]], { lw: 9, c: 'tinta', fija: true }) }) })
      p.n.slice(0, 4).forEach((s, i) => g.txt(s, I[i][0] + I[i][2], I[i][1] + I[i][3], { s: g.entra(s, 300, 74), f: 'n', w: 800, c: i % 2 ? TINTA : CREMA }))
      const u = max(0, t - 3.5), av = u < 0.7 ? u * u / 1.4 : u - 0.35; for (let i = 0; i < 4; i++) { const q = punto(RO, (FR[i] + av * 0.2) % 1), qu = t < 3.4 ? abs(sin(t * 4 + i * 1.7)) * 7 : 0; g.ficha(q[0], q[1] - qu, 40, {}) }
      g.titular(p.tit, 90, 220, { t0: 0.15, clave: 0.75, tf: 3.05, s: 120 }); g.titular(p.fin, 90, 220, { t0: 3.7, clave: 4.1, s: 132 }) }) }

  // 8 · ALCANCE — la mancha de lo que una persona llega a atender en un día frena; las fichas no
  { const X = 540, Y = 1050, RA = a => 330 * (1 + 0.1 * sin(a * 3 + 1) + 0.07 * sin(a * 5 + 2)), F = campo(96, { min: 29, max: 33, x0: 50, y0: 480, w: 980, h: 1190 }).filter(([x, y]) => hypot(x - X, y - Y) > 118).map(([x, y, r], i) => { const d = hypot(x - X, y - Y) / RA(atan2(y - Y, x - X)); return { x, y, r: 30, d, d0: d < 0.88 ? -1 : 0.2 + 3.9 * rnd(i, 6), si: d < 0.88 } }).filter(f => f.si || f.d > 1.14)
    pieza('x-mapa-alcance', 'mapa', { pal: 'verde-plano', hold: 6, que: 'Una mancha crece desde el setter hasta donde llega en un día; alrededor siguen apareciendo leads', tit: 'Hasta acá llegás *vos' }, (g, t, p) => {
      const k = va(paso(t, 24), 0.35, 2.1, 'abre'), e = mix(0.3, 1, k), Q = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * TAU, r = RA(a) * e; return [X + cos(a) * r, Y + sin(a) * r] })
      g.forma(Q, 'tema', { lw: 8 }); for (const f of F) { if (t < f.d0) continue; const s = pr(t, f.d0, 0.2, 'back'); g.ficha(f.x, f.y, f.r, f.si ? { e: e > f.d + 0.1 ? 'atendida' : 'llena' } : { ...vida(t, { llega: f.d0 + 0.3, espera: 2, fin: 'pierde' }), s }) }
      g.forma(pRect(X - 78, Y - 78, 156, 156), 'papel', { lw: 5 }); g.setter(X, Y, 122)
      g.titular(p.tit, 90, 220, { t0: 2.5, clave: 3.5, s: 122 }) }) }

  // 9 · ATAJO — el camino oficial dobla en la esquina; las fichas cruzan por el pasto y su huella gana
  { const OF = codos([[150, 2000], [150, 1490], [920, 1490], [920, 590], [1160, 590]], 40), FI = [[610, 960], [760, 780], [900, 620], [1020, 588], [1160, 590]], AT = curva([[150, 2000], [152, 1760], [170, 1560], [310, 1350], [460, 1150], ...FI], 14), PR = [...codos([[150, 1760], [150, 1490], [520, 1490]], 40), ...curva([[520, 1490], [600, 1380], [620, 1130], ...FI.slice(1)], 12)], N = 22
    const TI = i => i ? 0.95 + i * 0.27 : -0.1, AR = [[270, 650, 84], [440, 800, 60], [230, 960, 70], [560, 620, 54], [770, 1290, 86], [590, 1330, 50], [800, 1050, 56]]
    pieza('x-mapa-atajo', 'mapa', { pal: 'azul-plano', hold: 6.4, que: 'Una plaza con camino en ángulo recto: las fichas cruzan por el pasto hasta que la huella reemplaza al camino', tit: 'Tu camino y el de *ellos', a: 'tu camino' }, (g, t, p) => {
      g.forma(pRect(76, 480, 928, 1100), 'segundo', { lw: 7 }); const bo = va(t, 3.7, 1.1, 'sua'), an = mix(10, 92, va(t, 1.5, 2.6, 'lin'))
      // la huella se ensancha con cada paso; el camino oficial se cierra hasta que lo tapa el pasto
      if (bo < 0.97) calle(g, OF, 92 * (1 - bo)); if (bo > 0) g.trazo(AT, { lw: an + 13 * bo, c: 'tinta', fija: true }); g.trazo(AT, { lw: an, c: 'papel', fija: true, k: va(t, 1.2, 1.6, 'lin') })
      AR.forEach(([x, y, r], i) => { g.forma(curva(Array.from({ length: 20 }, (_, j) => { const a = j / 20 * TAU, z = r * (j % 2 ? 1.06 : 0.9); return [x + cos(a) * z, y + sin(a) * z] }), 3, true).slice(0, -1), 'tema', { lw: 5, sem: i, som: [-r * 0.2, -r * 0.2] }) })
      for (let i = 0; i < N; i++) { const u = va(t, TI(i), i ? 2 : 2.4, 'lin'); if (u <= 0 || u >= 1) continue; const q = punto(i ? AT : PR, u), d = i ? sin(u * PI) * (rnd(i, 3) - 0.5) * 44 : 0; g.ficha(q[0] + d, q[1] + d, 36, {}) }
      if (t < 4.2) g.txt(p.a, 600, 1655, { s: 72, f: 'n', w: 700 }); g.titular(p.tit, 90, 210, { t0: 1.7, clave: 4.2, s: 118 }) }) }

  // 10 · ROTONDA — cada vez más fichas dando vueltas; aparece un cartel y todas saben por dónde salir
  { const X = 540, Y = 900, R = 262, N = 15, W = 1.75, TS = 3.35, SA = PI / 2, EN = [PI, 0]
    const F = Array.from({ length: N }, (_, i) => { const lug = (i * 4 % N) / N * TAU, b = EN[i % 2]; let te = (((b - lug) % TAU + TAU) % TAU) / W, m = i < 4 ? -9 : 0.15 + (i - 4) * 0.2; while (te < m) te += TAU / W; if (i < 4) te = -3; let ts = (((SA - lug) % TAU + TAU) % TAU) / W; while (ts < max(TS + 0.12, te)) ts += TAU / W; return { lug, b, te, ts } })
    pieza('x-mapa-rotonda', 'mapa', { pal: 'rojo-plano', hold: 6.8, que: 'Una rotonda llena de fichas que no salen; aparece un cartel en una boca y todas doblan ahí', tit: 'Faltaba el *cartel', a: 'agenda' }, (g, t, p) => {
      const BO = [[[-60, Y], [X, Y]], [[X, Y], [1140, Y]], [[X, Y], [X, 2000]]]; BO.forEach(b => g.trazo(b, { lw: 146, c: 'tinta', fija: true })); g.circ(X, Y, R + 74, TINTA); BO.forEach(b => g.trazo(b, { lw: 130, c: 'segundo', fija: true })); g.circ(X, Y, R + 66, g.tono('segundo'))
      g.forma(pElipse(X, Y, R - 70, undefined, 50), 'tema', { lw: 8 }); g.trazo(pElipse(X, Y, R - 104, undefined, 50, 0, TAU - 0.01), { lw: 5, c: CREMA, dash: [34, 26], corre: -t * 50, fija: true })
      for (const f of F) { let q; if (t < f.te) { const d = (f.te - t) * 460; if (d > 700) continue; q = [X + cos(f.b) * (R + d), Y + sin(f.b) * (R + d)]; if (q[1] < 500) continue } else if (t < f.ts) { const a = f.lug + W * t; q = [X + cos(a) * R, Y + sin(a) * R] } else q = [X, Y + R + (t - f.ts) * 560 + (t - f.ts) ** 2 * 500]; g.ficha(q[0], q[1], 39, t > TS ? {} : vida(t, { llega: max(0.2, f.te + 0.2), espera: 9, vacia: 4.4 })) }
      g.objeto('sube', 836, 1450, { s: 340, r: 180, tx: p.a, t0: TS, modo: 'corta' })
      g.titular(p.tit, 90, 230, { t0: 3.75, clave: 4.35, s: 132 }) }) }

  // 11 · SIN VOS — se levanta el punto del medio; las sogas caen, se buscan entre ellas y se tensan solas
  { const X = 540, Y = 1030, N = 5, NO = Array.from({ length: N }, (_, i) => { const a = -PI / 2 + i / N * TAU; return [X + cos(a) * 325, Y + sin(a) * 430] }), TJ = i => 2.55 + i * 0.13
    const soga = (a, b, s) => bez(a, [mix(a[0], b[0], 0.3), mix(a[1], b[1], 0.3) + s], [mix(a[0], b[0], 0.7), mix(a[1], b[1], 0.7) + s], b, 24)
    pieza('x-mapa-sin-vos', 'mapa', { pal: 'verde-plano', hold: 6.4, que: 'Todo cuelga de un punto central; el punto se levanta y las sogas se atan entre ellas', tit: 'Salite del *medio', vos: 'vos' }, (g, t, p) => {
      const S = 1.4, sube = va(t, S, 0.75, 'in2'), ten = 3.75
      NO.forEach((a, i) => { const b = NO[(i + 1) % N], cae = va(t, S + 0.14, 0.5, 'in2'), ata = va(t, TJ(i), 0.75, 'viaje'), bal = vaiven(t, S + 0.6, 8, 2.2) * 70 * (i % 2 ? 1 : -1), sue = [a[0] + (X - a[0]) * 0.2 + bal, a[1] + 300]
        let e = [mix(X, sue[0], cae), mix(Y, sue[1], cae)]; e = [mix(e[0], b[0], ata), mix(e[1], b[1], ata) - sin(ata * PI) * 40]
        const s = cae * (1 - ata) * 40 + sin(ata * PI * 0.5) * 210 * (1 - va(t, ten, 0.22, 'in2')) * (ata > 0 ? 1 : 0) + vaiven(t, ten + 0.2, 34, 6) * 34; g.trazo(soga(a, e, s), { lw: 14, c: 'tema', fija: true, sem: 3 }) })
      // el reel, el mensaje, el setter, la agenda y la venta
      NO.forEach((a, i) => { const jal = t < ten ? 0 : vaiven(t, ten + 0.2, 30, 8) * 10, cu = 0.03 * (i % 2 ? 1 : -1) + (t > S && t < ten ? 0.05 * sin(t * 3 + i) : 0); g.dib(a[0], a[1] + jal, { r: cu }, () => i === 2 ? g.setter(0, 0, 178) : i === 4 ? venta(g, 0, 0, 190) : g.objeto(['reel', 'sobre', '', 'agenda'][i], 0, 0, { s: [178, 270, 0, 250][i], cols: ['', '', ''], filas: 3 })) })
      // las fichas pasan por arriba de cada lugar, sin que nadie las lleve
      const v = max(0, t - 4.15), P = [...NO, NO[0]]; for (let i = 0; i < N; i++) if (t > 4.15) { const q = punto(P, ((i + 0.42) / N + v * 0.17) % 1); g.ficha(q[0], q[1], 48, { s: pr(t, 4.15 + i * 0.05, 0.16) }) }
      if (sube < 1) g.dib(X, Y - sube * 1500, { s: 1 + 0.22 * va(t, S - 0.25, 0.35, 'sua') + 0.05 * sin(t * 5) * (t < S ? 1 : 0) }, () => { g.forma(pElipse(0, 0, 124, undefined, 40), 'tinta', { lw: 6 }); g.txt(p.vos, 0, -4, { s: g.entra(p.vos, 190, 104, { f: 'k', w: 700 }), f: 'k', w: 700, c: CREMA }) })
      g.titular(p.tit, 90, 230, { t0: 3.1, clave: 4.05, s: 128, lin: 1 }) }) }

  // 12 · CIRCUITO: una pista de tren de madera a la que le falta el tramo que vuelve de la venta al reel
  { const X0 = 222, X1 = 858, Y0 = 640, Y1 = 1530, R = 210, T = 2.6, CALZA = T + 0.5, VEL = 1000, NV = 5
    const esq = (x, y, a) => pElipse(x, y, R, R, 16, a, a + PI / 2), PZ = [[[540, Y0], [X1 - R, Y0]], esq(X1 - R, Y0 + R, -PI / 2), [[X1, Y0 + R], [X1, Y1 - R]], esq(X1 - R, Y1 - R, 0), [[X1 - R, Y1], [X0 + R, Y1]], esq(X0 + R, Y1 - R, PI / 2), [[X0, Y1 - R], [X0, Y0 + R]], esq(X0 + R, Y0 + R, PI), [[X0 + R, Y0], [540, Y0]]]
    const VU = PZ.flat(), LV = V9.largo(VU).at(-1), hasta = n => V9.largo(PZ.slice(0, n).flat()).at(-1), PARA = hasta(6) - 62
    const lado = (P, d) => P.map((q, i) => { const a = P[max(0, i - 1)], b = P[min(P.length - 1, i + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [q[0] - (b[1] - a[1]) / l * d, q[1] + (b[0] - a[0]) / l * d] })
    // tramo de madera: canto, tabla y las dos canaletas; la perilla es lo que encastra
    const tramo = (g, P, tn) => { g.forma([...lado(P, 72), ...lado(P, -72).reverse()], tn, { lw: 8, fija: true, som: [0, 0] }); for (const d of [-36, 36]) g.trazo(lado(P, d), { lw: 13, c: tn === 'tema' ? CREMA : 'tinta', fija: true }) }
    const perilla = (g, x, y, tn) => { g.forma(pRect(x - 13, y - 44, 26, 50), tn, { lw: 6, sombra: false }); g.forma(pElipse(x, y - 50, 25, 25, 20), tn, { lw: 6, sombra: false }) }
    pieza('x-mapa-circuito', 'mapa', { pal: 'azul-plano', hold: 7, que: 'Una pista de tren de madera pasa por el reel, la charla y la venta pero le falta un tramo; cuando se encastra, las fichas empiezan a dar vueltas', tit: 'Que la venta vuelva al *reel' }, (g, t, p) => {
      const k = va(t, T, CALZA - T, 'borde'), gol = vaiven(t, CALZA, 30, 9) * 9
      g.dib(0, gol, {}, () => { PZ.forEach((P, i) => { if (i !== 6 && i < 8) tramo(g, i ? P : [PZ[8][0], PZ[0][1]], 'segundo') }); perilla(g, X0, Y1 - R, 'segundo') })
      // los tres lugares, del lado de adentro
      g.objeto('reel', 540, 850, { s: 162 }); g.objeto('sobre', 640, 1092, { s: 230 }); venta(g, 540, 1326, 162)
      if (t > T) g.dib(X0 - (1 - k) * 560, (Y0 + Y1) / 2 - (1 - k) * 120 + gol, { r: -0.6 * (1 - k) }, () => { const h = (Y1 - Y0) / 2 - R; tramo(g, [[0, h], [0, -h]], 'tema'); perilla(g, 0, -h, 'tema'); if (k >= 1) perilla(g, 0, h, 'segundo') })
      const u = t - CALZA - 0.2, av = u < 0 ? 0 : u < 0.6 ? VEL * u * u / 1.2 : VEL * (u - 0.3), s0 = sigue(t, 0, [[0.1, 0.7, hasta(2) + (Y1 - Y0) / 2 - R, 'viaje'], [0.95, 0.7, hasta(4) + (X1 - X0) / 2 - R, 'viaje'], [1.75, 0.45, PARA, 'in2']]) + av, pasa = CALZA + 0.5 + (LV - PARA) / VEL
      for (let i = NV; i >= 0; i--) { const s = i ? (t - pasa - i * 0.36) * VEL : s0; if (s < 0) continue; const q = punto(VU, (s / LV) % 1); g.ficha(q[0], q[1] + (i || u > 0 ? 0 : vaiven(t, 2.2, 26, 6) * 14), 60, { e: !i && u < 0 && t > 2.2 ? 'espera' : 'llena', k: 0.6 * cl((t - 2.2) / 1.1), s: i ? cl(s / 120) : 1 }) }
      g.titular(p.tit, 90, 210, { t0: 2.75, clave: 4, s: 118 }) }) }

  // 13 · SERVILLETA — el sistema dibujado con lapicera; la cámara va pegada a la punta y el papel se termina
  { const caja = (x, y, w, h) => [[x, y], [x + w, y + 6], [x + w - 5, y + h], [x + 4, y + h - 5], [x, y - 8]], flecha = (a, b) => { const q = atan2(b[1] - a[1], b[0] - a[0]); return [...curva([a, [mix(a[0], b[0], 0.55), mix(a[1], b[1], 0.35)], b], 10), [b[0] - cos(q - 0.55) * 52, b[1] - sin(q - 0.55) * 52], b, [b[0] - cos(q + 0.55) * 52, b[1] - sin(q + 0.55) * 52]] }, ren = (x, y, w) => Array.from({ length: 40 }, (_, i) => [x + w * i / 39, y + sin(i * 1.3) * 24])
    const S = [[caja(150, 560, 400, 230), 0.1, 0.8], [ren(240, 680, 220), 1, 0.42], [flecha([575, 740], [700, 880]), 1.52, 0.4], [caja(640, 905, 400, 230), 2.02, 0.7], [ren(730, 1025, 220), 2.82, 0.42], [flecha([1050, 1110], [1130, 1245]), 3.32, 0.35], [[[1080, 1500], [1078, 1280], [1290, 1284], [1500, 1276], [1555, 1292]], 3.75, 0.62]]
    const punta = t => { let a = S[0][0][0]; for (const [P, t0, d] of S) { if (t < t0) return a; const q = punto(P, va(t, t0, d, 'sua')); if (t <= t0 + d) return q; const n = S.find(z => z[1] > t0), u = n ? va(t, t0 + d, n[1] - t0 - d, 'sua') : 0; a = n ? [mix(q[0], n[0][0][0], u), mix(q[1], n[0][0][1], u)] : q; if (n && t < n[1]) return a } return a }
    const media = t => { let x = 0, y = 0; for (let i = 0; i < 9; i++) { const q = punta(max(0, t + (i / 8 - 0.5) * 0.8)); x += q[0] / 9; y += q[1] / 9 } return [x, y] }
    const orilla = (() => { const o = [], L = 1270, n = 22; for (const [x, y, dx, dy] of [[80, 350, 1, 0], [80 + L, 350, 0, 1], [80 + L, 350 + L, -1, 0], [80, 350 + L, 0, -1]]) for (let i = 0; i < n; i++) for (const f of [0.1, 0.5, 0.9]) { const s = (i + f) / n * L, b = f === 0.5 ? 14 : 0; o.push([x + dx * s + dy * b, y + dy * s - dx * b]) } return o })()
    pieza('x-mapa-servilleta', 'mapa', { pal: 'petroleo-mesa', hold: 6.8, deriva: 0, que: 'El sistema dibujado en una servilleta, con la cámara pegada a la lapicera, hasta que se acaba el papel', tit: 'Hasta acá lo tenés *claro', a: 'reel', b: 'chat' }, (g, t, p) => {
      const q = punta(t), m = media(min(t, 4.2)), k = va(t, 4.5, 1.1, 'viaje'), z = mix(1.24, 0.73, k), C = [mix(m[0] + 40, 715, k), mix(m[1] + 60, 960, k)]
      g.camara([[0, C[0], C[1], z]], () => g.dib(700, 980, { r: -0.045 }, c => { c.translate(-700, -980)
        g.con('cartulina', () => { g.forma(orilla, '#f8f4ea', { fija: true }); for (const d of [46, 74]) { const L = 1270 - d * 2, x = 80 + d, y = 350 + d; g.linea([[x, y], [x + L, y], [x + L, y + L], [x, y + L], [x, y]], '#d3ccb8', 7, [2, 20]) } })
        S.forEach(([P, t0, d], i) => { if (i !== 1 && i !== 4) g.trazo(P, { k: va(t, t0, d, 'sua'), lw: 13, c: 'tema', fija: true }) })
        const es = (s, x, y, t0) => { const u = cl((t - t0) / 0.42), zz = g.entra(s, 340, 170, { f: 'h', w: 700 }), w = V9.mide(s, { f: 'h', w: 700, s: zz }); if (u > 0) g.recorta(e => e.rect(x - w / 2 - 20, y - 130, (w + 40) * u, 260), () => g.txt(s, x, y, { s: zz, f: 'h', w: 700, c: g.P.ac })) }; es(p.a, 350, 672, 1); es(p.b, 840, 1018, 2.82)
        const le = va(t, 4.4, 0.5, 'in2'), al = S.some(([, t0, d]) => t > t0 && t < t0 + d) ? 0 : 12; g.con('cartulina', () => g.objeto('lapiz', q[0] + 262 + le * 700, q[1] - 280 - al - le * 700, { s: 770, r: -47 + sin(t * 9) * 1.5 })) }))
      g.titular(p.tit, 90, 220, { t0: 4.9, clave: 5.5, s: 118 }) }) }

  // 14 · SEIS LUGARES — la línea junta lo que hay en la mesa y se cae hacia lo que nunca estuvo ahí
  { const BO = 2010, OB = [['hoja', 320, 520, 350, -5], ['libreta', 780, 860, 310, 7], ['agenda', 300, 1200, 360, -4], ['sobre', 770, 1450, 370, 6], ['carpeta', 320, 1740, 430, -5]], RU = curva([...OB.map((o, i) => [o[1] + 30, o[2] + (i > 3 ? 132 : 90)]), [540, 1950], [600, 2060], [540, 2215]], 14), CORTE = 0.86
    pieza('x-mapa-seis-lugares', 'mapa', { pal: 'petroleo-mesa', hold: 7, deriva: 0, que: 'Una línea une las cosas donde están los datos y se cae de la mesa: lo último lo tenés en la cabeza', tit: 'El resto está en|tu *cabeza', a: 'planilla', b: 'libreta', c: 'clientes' }, (g, t, p) => {
      const k = sigue(t, 0, [[0.5, 3, CORTE, 'trayecto'], [4.0, 0.7, 1, 'in2']]), q = punto(RU, k), ym = t < 4 ? 0 : va(t, 3.9, 1.1, 'viaje'); let s = 0; for (let i = 0; i < 9; i++) s += punto(RU, sigue(max(0, t + (i / 8 - 0.5) * 0.7), 0, [[0.5, 3, CORTE, 'trayecto']]))[1] / 9
      g.camara([[0, 540, mix(max(820, s), 2440, ym), 1]], () => {
        g.con('cartulina', () => { OB.forEach(([n, x, y, z, r], i) => g.objeto(n, x, y, { s: z, r, tx: [p.a, p.b, '', '', p.c][i], cols: ['', '', '', ''], filas: 3 }))
          g.rect(-400, BO, 1900, 1600, 0, g.tono('oscuro')); for (let i = 0; i < 6; i++) g.linea([[-400, BO + 230 + i * 210], [1500, BO + 230 + i * 210]], 'rgba(243,235,216,.13)', 6); g.rect(-400, BO, 1900, 60, 0, 'rgba(0,0,0,.3)'); g.forma(pRect(-400, BO - 26, 1900, 40), 'segundo', { fija: true, sombra: false })
          // vos, visto de arriba: la silla, los brazos apoyados en la mesa, hombros y gorra
          g.forma(V9.pCapsula([400, 2392], [680, 2392], 34), 'segundo'); for (const s of [-1, 1]) { g.forma(V9.pCapsula([540 + s * 168, 2280], [540 + s * 196, 2090], 46, 36), 'claro'); g.forma(V9.pCapsula([540 + s * 196, 2076], [540 + s * 150, 1996], 36, 30), 'claro'); g.forma(pElipse(540 + s * 138, 1972, 33, 38, 18), 'papel') }
          g.forma(curva([[330, 2290], [370, 2210], [540, 2180], [710, 2210], [750, 2290], [690, 2350], [540, 2365], [390, 2350]], 6, true).slice(0, -1), 'claro'); g.forma([...pElipse(540, 2196, 90, 82, 16, PI, TAU), [630, 2230], [450, 2230]], 'segundo'); g.forma(pElipse(540, 2262, 104, 104, 30), 'papel'); for (let i = 0; i < 6; i++) { const a = PI / 6 + i * PI / 3; g.trazo([[540, 2262], [540 + cos(a) * 98, 2262 + sin(a) * 98]], { lw: 4, c: g.P.mu, fija: true }) } g.circ(540, 2262, 13, TINTA) })
        g.trazo(RU, { k: min(k, CORTE), lw: 12, c: 'tinta', dash: [32, 24], fija: true }); if (k > CORTE) g.trazo(RU, { k0: CORTE, k, lw: 12, c: CREMA, dash: [32, 24], fija: true })
        g.ficha(q[0], q[1], 48, {})
        g.con('cartulina', () => g.titular(p.tit, 90, 2560, { t0: 4.75, clave: 5.35, s: 122, c: CREMA })) }) }) }

  // 15 · APAGÓN — se apaga la manzana del setter y con ella, en orden, todas las que dependían
  { const CO = 5, FI = 7, M = [], PX = 186, PY = 166, W = 142, HH = 124; for (let j = 0; j < FI; j++) for (let i = 0; i < CO; i++) { const di = i - 2, dj = j - 3, d = abs(di) + abs(dj), n = d ? 1 + floor(rnd(i + j * 5, 7) * 3.4) : 0, x = 540 + di * PX, y = 1090 + dj * PY, padre = !d ? null : abs(dj) >= abs(di) && dj ? [x, y - Math.sign(dj) * PY] : [x - Math.sign(di) * PX, y]; M.push({ x, y, d, n, padre, off: d ? 2 + 1.75 * (d / 5) ** 0.75 + rnd(i * 7 + j, 3) * 0.12 : 1.15 }) }
    pieza('x-mapa-apagon', 'mapa', { pal: 'noche', hold: 6, que: 'Ciudad de tiza en cuadrícula: se apaga la manzana del medio y la oscuridad llega hasta el borde', tit: 'Se cayó *uno' }, (g, t, p) => {
      for (const m of M) if (m.padre) g.en(0, 0, { o: t > m.off - 0.1 ? 0.3 : 1 }, () => { const v = m.padre[0] === m.x, s = v ? Math.sign(m.y - m.padre[1]) : Math.sign(m.x - m.padre[0]); g.trazo(v ? [[m.x, m.padre[1] + s * HH / 2], [m.x, m.y - s * HH / 2]] : [[m.padre[0] + s * W / 2, m.y], [m.x - s * W / 2, m.y]], { lw: 8 }) })
      for (const m of M) { const u = t - m.off, on = u < 0 || (u > 0.1 && u < 0.18); g.en(0, 0, { o: on ? 1 : 0.42 }, () => g.forma(pRect(m.x - W / 2, m.y - HH / 2, W, HH), 'papel', { lw: m.d ? 7 : 10, sem: m.d + m.n }))
        if (!m.d) { g.setter(m.x, m.y, 76, { vacio: !on }); continue } for (let i = 0; i < m.n; i++) { const c = m.n > 3 ? 2 : m.n, r = m.n > 3 ? 21 : m.n === 1 ? 32 : 22, x = m.x + ((i % c) - (min(c, m.n) - 1) / 2) * r * 2.2, y = m.y + (m.n > 3 ? (floor(i / 2) - 0.5) * r * 2.3 : 0); g.ficha(x, y, r, { e: on ? 'llena' : 'perdida', o: on ? 1 : 0.75 }) } }
      g.titular(p.tit, 90, 270, { t0: 4, clave: 4.5, s: 150, lin: 1 }) }) }

  // tiza sobre el video: una sombra corta para que también se lea sobre un plano claro
  const apoyo = (g, fn) => V9.apoyo(g, fn, 22, 'rgba(8,12,10,.95)', true)

  // 16 · UN TRAZO — sin levantar la tiza: caja, bajada, caja, subida, caja
  { const L = [60, 1100, 310, 170], C = [388, 1330, 310, 170], D = [710, 1100, 310, 170], vuelta = ([x, y, w, h], ini) => { const P = [[x, y + h], [x, y], [x + w, y], [x + w, y + h]]; return ini.map(i => P[i]) }
    const P1 = [...vuelta(L, [3, 2, 1, 0, 3])], P2 = [...curva([[370, 1270], [374, 1296], [380, 1316], [388, 1330]], 8)], P3 = vuelta(C, [0, 3, 2, 1, 2]), P4 = curva([[698, 1330], [770, 1352], [842, 1330], [865, 1270]], 10), P5 = [[865, 1270], ...vuelta(D, [0, 1, 2, 3]), [865, 1270]], TR = [...P1, ...P2, ...P3, ...P4, ...P5], la = V9.largo(TR), en = n => la[n - 1] / la.at(-1), n1 = P1.length, n3 = n1 + P2.length + P3.length, SAL = curva([[215, 1048], [335, 1040], [450, 1130], [540, 1278], [630, 1130], [745, 1040], [865, 1048]], 12)
    pieza('x-mapa-un-trazo', 'mapa', { pal: 'noche', sobre: true, hold: 5.6, que: 'Un solo trazo de tiza hace tres cajas alrededor del pecho: publicás, te escriben, agendás', a: 'publicás', b: 'te escriben', c: 'agendás' }, (g, t, p) => {
      const K = [en(n1), en(n3)], k = sigue(t, 0, [[0.1, 0.75, K[0], 'sua'], [1.1, 0.95, K[1], 'sua'], [2.3, 0.95, 1, 'sua']]), fin = 5.25, st = { f: 'n', w: 700, s: 88, an: 270, seca: true, tf: fin - 0.1 }
      apoyo(g, () => g.trazo(TR, { k, lw: 17, tf: fin, d: 0.5 })); if (t < fin && k < 1) { const q = punto(TR, k); g.con('cartulina', () => g.forma(V9.pCapsula([q[0] + 12, q[1] - 12], [q[0] + 74, q[1] - 78], 15), 'papel', { sombra: true })) }
      apoyo(g, () => { ;[[p.a, L, 0.85], [p.b, C, 2.05], [p.c, D, 3.3]].forEach(([s, q, t0]) => g.tiza(s, q[0] + q[2] / 2, q[1] + 88, { ...st, t0 })) })
      const r = sigue(t, 0, [[3.5, 1.15, 1, 'trayecto']]), q = punto(SAL, r); if (t > 3.4 && t < fin) g.ficha(q[0], q[1], 44, { e: t > 4.7 ? 'atendida' : 'llena', s: pr(t, 3.4, 0.14) }) }) }

  // 17 · EQUIS — la ficha viene derecho a la marca, le pasa por encima y sigue de largo
  { const RU = curva([[96, 250], [104, 700], [200, 1060], [540, 1350], [800, 1600], [890, 2010]], 24), T0 = 0.7, DU = 2.1
    pieza('x-mapa-equis', 'mapa', { pal: 'noche', sobre: true, hold: 5, que: 'Una equis de tesoro en el pecho; el camino de puntos le pasa por encima sin frenar', a: 'no era acá' }, (g, t, p) => {
      const k = va(t, T0, DU, 'lin'), fin = 4.7, L = V9.largo(RU).at(-1), gx = toque(t, T0 + DU * 0.62, 0.3), R = 104
      apoyo(g, () => { g.en(540, 1350, { r: vaiven(t, T0 + DU * 0.62, 24, 5) * 0.09, s: 1 + gx * 0.06 }, () => { g.trazo([[-R, -R], [R, R]], { lw: 34, tf: fin, d: 0.4 }); g.trazo([[R, -R + 8], [-R, R - 6]], { lw: 34, tf: fin, d: 0.4 }) })
        for (let d = 0; d < L * k - 50; d += 58) if (t < fin - 0.1 || rnd(d, 2) > (t - fin + 0.1) * 4) { const q = punto(RU, d / L); g.dib(q[0], q[1], { r: q[2] }, () => g.trazo([[-11, 0], [11, 0]], { lw: 17, sem: floor(d) })) } })
      const q = punto(RU, k); if (t < T0 + DU) g.ficha(q[0], q[1], 54, { r: k * 9 }); apoyo(g, () => g.tiza(p.a, 540, 235, { t0: 2.55, s: 170, tf: fin, cada: 0.05 })) }) }

  // 18 · POSTE — tres carteles; el que llevaba a la venta se afloja y queda mirando al piso
  { const F = (g, s, tn, x, dir) => { const L = 392, h = 122, q = [[0, -h / 2], [L - 74, -h / 2], [L, 0], [L - 74, h / 2], [0, h / 2]].map(v => [v[0] * dir, v[1]]); g.forma(q, tn, { som: [0, -14] }); g.txt(s, dir * (L / 2 - 20), -2, { s: g.entra(s, 270, 82), f: 'n', w: 800, c: tn === 'tema' ? CREMA : TINTA }); g.circ(dir * 34, 0, 9, TINTA) }
    pieza('x-mapa-poste', 'mapa', { pal: 'rojo', sobre: true, hold: 5, que: 'Un poste con tres carteles en el pecho; el de la venta se afloja y queda señalando el piso', a: 'al reel', b: 'al chat', c: 'a la venta', d: '¿y la venta?' }, (g, t, p) => {
      const tf = 4.75, S = 2.05, u = V9.paso(t, 24) - S, an = u < 0 ? va(V9.paso(t, 12), 1.55, 0.12) * 0.13 : PI / 2 - (PI / 2 - 0.13) * Math.exp(-2.1 * u) * cos(6.6 * u), px = 556, py = 1165
      g.recorte(540, 1545, { t0: 0, modo: 'larga', tf }, () => { g.forma(pRect(-24, -430, 48, 1000), 'segundo'); g.forma([[-24, -430], [0, -462], [24, -430]], 'segundo', { sombra: false }) })
      g.recorte(524, 1285, { t0: 0.35, tf }, () => F(g, p.a, 'papel', 0, -1)); g.recorte(524, 1435, { t0: 0.65, tf }, () => F(g, p.b, 'papel', 0, -1))
      g.recorte(px + 34 * 0, py, { t0: 0.95, tf }, c => { c.translate(34, 0); c.rotate(an); c.translate(-34, 0); F(g, p.c, 'tema', 0, 1) })
      g.tira(p.d, 540, 232, { t0: 3.05, tf, s: 108 }) }) }

  // 19 · PIEZA AJENA — el corte calza justo, pero el mapa impreso es de otro
  { const W = 292, H = 350, R = 40, Y = 1300, borde = (x, y0, y1, s) => { const m = (y0 + y1) / 2, d = Math.sign(y1 - y0); return s ? [[x, m - d * R * 0.8], ...pElipse(x + s * R * 0.72, m, R, R, 14, d > 0 ? (s > 0 ? -2.5 : -0.64) : (s > 0 ? 2.5 : 0.64), d > 0 ? (s > 0 ? 2.5 : -5.64) : (s > 0 ? -2.5 : 5.64)), [x, m + d * R * 0.8]] : [] }
    const forma = (iz, de) => [[-W / 2, -H / 2], [W / 2, -H / 2], ...borde(W / 2, -H / 2, H / 2, de), [W / 2, H / 2], [-W / 2, H / 2], ...borde(-W / 2, H / 2, -H / 2, iz)], A = forma(0, 1), B = forma(1, 1), C = forma(1, 0)
    const clip = (g, P, fn) => g.recorta(c => { P.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath() }, fn), RA = curva([[-170, 110], [-90, 60], [-20, -50], [70, -30], [190, 20]], 10), RC = curva([[-190, 20], [-60, 70], [20, -20], [90, -90], [190, -70]], 10)
    pieza('x-mapa-pieza-ajena', 'mapa', { pal: 'petroleo', sobre: true, hold: 5.2, que: 'Tres piezas de rompecabezas con un mapa: la del medio calza, pero es de otro mapa', a: 'es de otro mapa' }, (g, t, p) => {
      const tf = 4.95, T = 1.55, gol = toque(t, T, 0.2) * 12, una = (P, ru, bl) => { g.forma(P, 'papel'); clip(g, P, () => { bl.forEach(([x, y, w, h]) => g.rect(x, y, w, h, 0, g.tono('segundo'))); g.trazo(ru, { lw: 40, c: 'tinta', fija: true }); g.trazo(ru, { lw: 30, c: '#ffffff', fija: true }); g.trazo(ru, { lw: 6, c: g.tono('tema'), dash: [20, 16], fija: true }) }) }
      g.recorte(540 - W, Y - 0, { t0: 0, tf }, c => { c.translate(-gol, 0); una(A, RA, [[-120, -150, 110, 80], [20, 50, 90, 100], [40, -150, 80, 70]]) }); g.recorte(540 + W, Y, { t0: 0.3, tf }, c => { c.translate(gol, 0); una(C, RC, [[-90, -150, 90, 90], [20, 60, 110, 90], [-130, 100, 80, 60]]) })
      const y = t < T ? mix(1900, Y, va(V9.paso(t, 12), 0.85, T - 0.85, 'in2')) : Y, k = t > 3.3 ? va(V9.paso(t, 12), 3.3, 0.35, 'out') : 0
      g.recorte(540, y - k * 18, { t0: 0.85, modo: 'seca', tf, r: -5 * k, s: 1 + 0.03 * k }, () => { g.forma(B, 'tema'); clip(g, B, () => { for (const r of [curva([[-60, -200], [-90, -40], [30, 40], [-20, 200]], 10), curva([[-200, -120], [-80, -90], [60, -120], [200, -150]], 10)]) { g.trazo(r, { lw: 34, c: CREMA, fija: true }) } g.forma(pElipse(82, 78, 46, 38, 20), 'claro', { sombra: false }) }) })
      const f = va(t, 1.95, 0.85, 'trayecto'), q = punto(RA, f * 0.9); if (t > 1.85 && t < tf) g.ficha(540 - W + q[0] + vaiven(t, 2.75, 22, 5) * 12, Y + q[1], 40, { s: pr(t, 1.85, 0.12), e: 'espera', k: 0.75 * cl((t - 2.7) / 1.6) })
      g.tira(p.a, 540, 232, { t0: 3.3, tf, s: 108 }) }) }

  // 20 · ESTÁS ACÁ — la flecha de papel prueba dos calles y se clava en la que está trabada
  { const X0 = 130, Y0 = 1110, AN = 205, AL = 390, N = 4, V = [[268, 1404], [820, 1404],[674, 1312]]
    const CA = [[[100, 1210], [980, 1190]], [[100, 1400], [980, 1410]], [[250, 1080], [270, 1520]], [[820, 1080], [820, 1520]], curva([[250, 1210], [430, 1290], [600, 1310], [820, 1300]], 8)]
    pieza('x-mapa-estas-aca', 'mapa', { pal: 'azul', sobre: true, hold: 4.8, que: 'Un plano se abre en el pecho y una flecha prueba dos calles antes de clavarse en la trabada', a: 'estás acá' }, (g, t, p) => {
      const tf = 4.55, k = va(V9.paso(t, 12), 0, 0.6, 'out'), c = mix(0.16, 1, k), w = AN * c; if (t < tf) g.con('cartulina', () => { for (let i = 0; i < N; i++) { const x = 540 + (i - N / 2) * w, s = i % 2 ? -1 : 1, d = 34 * (1 - k) * s + 9 * s, Q = [[x, Y0 - d], [x + w, Y0 + d], [x + w, Y0 + AL + d], [x, Y0 + AL - d]]; g.forma(Q, 'papel', { sem: i })
        g.recorta(e => { Q.forEach((q, j) => j ? e.lineTo(q[0], q[1]) : e.moveTo(q[0], q[1])); e.closePath() }, e => { e.transform(c, 2 * d / AN, 0, 1, x - (X0 + i * AN) * c, -d - (X0 + i * AN) * 2 * d / AN); for (const [a, b, m, n] of [[300, 1110, 200, 70], [560, 1105, 210, 60], [310, 1340, 180, 46], [560, 1430, 220, 90], [860, 1230, 110, 140], [130, 1240, 90, 130], [320, 1440, 190, 90]]) g.rect(a, b, m, n, 0, g.tono('segundo')); for (const r of CA) g.trazo(r, { lw: 46, c: 'claro', fija: true }); if (i % 2) g.rect(X0 + i * AN, 1000, AN, 600, 0, 'rgba(29,36,33,.09)')
          for (let j = 0; j < 5; j++) { const q = punto(CA[4], 0.62 - j * 0.128); g.ficha(q[0], q[1], 31,{ sombra: false }) } }) } })
      const h = sigue(t, 1, [[0.95, 0.28, 0.22, 'out2'], [1.3, 0.25, 1, 'sua'], [1.6, 0.25, 0.22, 'out2'], [1.95, 0.25, 1, 'sua'], [2.55, 0.14, 0, 'in2']]), x = sigue(t, V[0][0], [[1.3, 0.32, V[1][0], 'sua'], [1.95, 0.45, V[2][0], 'sua']]), y = sigue(t, V[0][1], [[1.3, 0.32, V[1][1], 'sua'], [1.95, 0.45, V[2][1], 'sua']])
      if (t > 0.7 && t < tf) { g.poli(pElipse(x + 8, y + 4, 14 + 50 * h, 5 + 15 * h, 20), 'rgba(12,15,13,.4)'); g.con('cartulina', () => g.objeto('sube', x, y - h * 60 - 123 + vaiven(t, 2.69, 30, 8) * 12, { s: 164, r: 180, t0: 0.7 })) }
      g.tira(p.a, 540, 232, { t0: 2.72, tf, s: 124 }) }) }
}
