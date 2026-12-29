// 01 · El camino de un lead: una sola ficha protagonista y la cámara o el papel que la acompaña
{ const { pieza, familia, pr, va, mix, cl, vida, paso, punto, parcial, bez, curva, pRect, pElipse, pRedondo, CREMA, TINTA } = V9, { abs, sin, cos, PI, min, max, floor, sqrt, hypot } = Math, G = PI / 180
  familia('recorrido', 'El camino de un lead', 'Una sola ficha va del reel a la llamada y la cámara o el papel la acompañan')

  // valor con paradas: V = [[cuándo, dura, a dónde, curva], …]
  const sigue = (t, v, V) => V.reduce((a, [t0, d, b, c]) => t < t0 ? a : mix(a, b, va(t, t0, d, c || 'sua')), v)
  // promedio de f alrededor de t: una cámara que sigue sin copiar cada golpe
  const media = (f, t, w = 0.5) => { let s = 0; for (let i = 0; i < 11; i++) s += f(t + (i / 10 - 0.5) * w); return s / 11 }
  // golpe corto: 0 → 1 → 0
  const toque = (t, t0, d = 0.16) => t > t0 && t < t0 + d ? sin((t - t0) / d * PI) : 0
  // tiza sobre el video: una sombra corta para que también se lea sobre un plano claro
  const apoyo = (g, fn) => V9.apoyo(g, fn)
  // recorrido de esquinas redondeadas, y la misma línea corrida d px (positivo = a la izquierda si baja)
  const codos = (P, R) => P.flatMap((B, i) => { if (!i || i === P.length - 1) return [B]; const h = Q => { const d = hypot(Q[0] - B[0], Q[1] - B[1]); return [B[0] + (Q[0] - B[0]) / d * R, B[1] + (Q[1] - B[1]) / d * R] }, a = h(P[i - 1]), c = h(P[i + 1]), m = q => [mix(q[0], B[0], 0.55), mix(q[1], B[1], 0.55)]; return bez(a, m(a), m(c), c, 12) })
  const lado = (P, d) => P.map((p, i) => { const a = P[max(0, i - 1)], b = P[min(P.length - 1, i + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / l * d, p[1] + (b[0] - a[0]) / l * d] })
  const pared = (P, a, b, k0 = 0, k1 = 1) => { const q = parcial(P, k0, k1); return [...lado(q, a), ...lado(q, b).reverse()] }
  // vuelo entre dos golpes: x derecho, y con gravedad
  const vuelo = (a, b, T, u, gr = 2600) => [mix(a[0], b[0], u / T), a[1] + ((b[1] - a[1]) / T - gr * T / 2) * u + gr * u * u / 2]

  // 1 · CAÑO — la cámara baja pegada a la ficha; donde falta la pared se ve en qué momento está
  { const CA = codos([[270, 760], [270, 1520], [800, 1520], [800, 2330], [270, 2330], [270, 3080]], 190), PISO = 3650
    const K = [[1, 1.5, 0.505, 'trayecto'], [2.85, 1.45, 0.905, 'trayecto'], [4.5, 0.3, 1, 'in2']], cae = 4.8, T = sqrt(2 * (PISO - 62 - 3080) / 5200)
    const donde = t => { const u = t - cae; return u < 0 ? punto(CA, sigue(t, 0, K)) : [mix(270, 330, va(u, T, 0.35, 'borde')), min(PISO - 62, 3080 + 900 * u + 5200 * u * u / 2)] }
    pieza('x-reco-cano', 'recorrido', { pal: 'azul', hold: 6.6, deriva: 0, que: 'La ficha baja por un caño en corte, del reel a la llamada, con la cámara pegada', tit: 'Del reel a la *llamada', a: 'comentario', b: 'mensaje', palabra: 'info' }, (g, t, p) => {
      const F = donde(t), y = cl(media(s => donde(s)[1], t, 0.7) + 60, 960, 3080)
      g.camara([[0, 540, y, 1]], () => {
        g.titular(p.tit, 90, 230, { t0: -0.5, clave: 0.2, s: 124 })
        g.objeto('reel', 270, 740, { s: 300 })
        const Q = CA.filter(q => q[1] >= 1060); Q.unshift([270, 1060])
        g.forma(pared(Q, -84, 84), 'segundo', { som: [30, 26], den: 0.25, sin: true })
        // el caño sin las dos ventanas
        for (const [a, b, V] of [[84, 122, [[0, 0.475], [0.6, 1]]], [-84, -122, [[0, 0.868], [0.965, 1]]]]) for (const [k0, k1] of V) g.forma(pared(Q, a, b, k0, k1), 'tema', { lw: 5.5 })
        for (const q of [1060, 3080]) g.forma(pRect(270 - 146, q - 26, 292, 52), 'tema', { lw: 6 })
        // comentario: papel con la palabra escrita a mano
        g.forma([[80, 1720], [600, 1720], [600, 1850], [664, 1905], [600, 1950], [600, 2030], [80, 2030]], 'papel', { som: [-22, -18], den: 0.25 })
        g.escribe(p.palabra, 340, 1872, { a: 'c', s: 210, an: 460, t0: 1.95, cps: 9, c: 'tema' }); g.rotulo(p.a, 90, 2100, null, { a: 'i', s: 72 })
        g.objeto('sobre', 716, 2790, { s: 480, k: va(paso(t, 12), 3.75, 0.45, 'sua') }); g.rotulo(p.b, 990, 3010, null, { a: 'd', s: 72 })
        g.piso(PISO); const at = t > 5.65; g.objeto('telefono', 700, PISO - 197, { s: 520, suena: t > 4.95 && !at, k: va(paso(t, 12), 5.65, 0.25, 'out') })
        g.ficha(F[0], F[1], 62, { e: at ? 'atendida' : 'llena' })
      }) }) }

  // 2 · PLIEGUES — la frase está impresa en la tira; cada cara se abre cuando la ficha llega al doblez
  { const X = 540, AN = 840, AL = 330, Y0 = 220, AB = [-9, 0.85, 1.95, 3.05], R = 56, izq = X - AN / 2 + 90, der = X + AN / 2 - 90
    const px = t => sigue(t, izq, [[0.15, 0.85, der, 'trayecto'], [1.3, 0.8, izq, 'trayecto'], [2.4, 0.8, der, 'trayecto'], [3.6, 0.9, X + 40, 'borde']]), fila = t => sigue(t, 0, [[1.02, 0.28, 1, 'in2'], [2.12, 0.28, 2, 'in2'], [3.24, 0.36, 3, 'in2']])
    pieza('x-reco-pliegues', 'recorrido', { pal: 'rojo', hold: 6, que: 'Una tira de papel se abre un pliegue por vez; el último está en blanco', caras: ['Comentó', 'la palabra.', '¿Y *después?'] }, (g, t, p) => {
      // la cara sale de atrás de la anterior y baja: el canto lejano se ve más angosto
      const cara = (i, a) => { const y = Y0 + AL * i, c = cos(a), z = 1 - 0.18 * sin(a), h = AL * c, w = AN / 2, te = i % 2 === 0, q = [[X - w, y], [X + w, y], [X + w * z, y + h], [X - w * z, y + h]]; g.forma(q, te ? 'tema' : 'papel', { som: [0, te ? -24 : 26], den: 0.25, lw: 7 }); if (p.caras[i]) g.recorta(k => k.rect(0, y, 1080, h), () => g.en(X - w + 50, y + 118 * c, { sy: c }, () => g.con(te ? 'cartulina' : 'lamina', () => g.titular(p.caras[i], 0, 0, { quieto: true, s: 146, an: AN - 110, lin: 1, c: te ? CREMA : TINTA })))) }
      let n = 0; for (let i = 0; i < 4; i++) { const k = va(paso(t, 24), AB[i], 0.34, 'borde'); if (k > 0.03) { n = i; cara(i, PI / 2 * (1 - k)) } }
      // el paquete que falta abrir, asomado abajo
      for (let j = 3 - n; j > 0; j--) if (t > AB[n] + 0.4) g.trazo([[X - AN / 2 + 5 * j, Y0 + AL * (n + 1) + 9 * j], [X + AN / 2 - 5 * j, Y0 + AL * (n + 1) + 9 * j]], { lw: 5 })
      const f = fila(t), x = px(t), bor = va(t, 3.6, 0.9, 'borde'), y = Y0 + AL * (f + 1) - R - 4 + (R + 4) * bor, ba = t > 4.4 ? sin((t - 4.4) * 9) * 9 * (1 - cl((t - 4.4) / 1.1)) : 0
      g.ficha(x + ba, y, R, { ...(t > 4.5 ? vida(t, { llega: 4.5, espera: 1.4, fin: 'atiende', vacia: 2.6 }) : {}), r: t < 4.5 ? (x - izq) / R : 0 })
    }) }

  // 3 · MIRILLA — el agujero ES la ficha: rueda por un piso y adentro gira lo que ella ve
  { const V = [[1.05, 1.15, 1, 'viaje'], [3, 1.15, 2, 'viaje']], R = 432, D = 2 * PI * R // lo que avanza en una vuelta entera
    pieza('x-reco-mirilla', 'recorrido', { pal: 'azul', hold: 6, deriva: 0.02, que: 'Lo que ve la ficha mientras rueda: tu reel, vos, y una silla vacía', tit: 'Así te ve un *lead' }, (g, t, p) => {
      const k = sigue(t, 0, V), X = 540, Y = 1000, a = k * PI * 2
      g.recorta(c => c.arc(X, Y, R, 0, 7), () => g.en(X, Y, { r: a }, c => { c.translate(-k * D, 0); g.rect(-900, -900, D * 2 + 1800, 1800, 0, g.P.bg)
        g.piso(330, { x0: -900, x1: D * 2 + 900, h: 700 })
        g.objeto('reel', 0, -26, { s: 410 }); g.figura(D, 334, 690, { rol: 'vos', mira: -1, pose: 'habla', pantalon: 'tema' }); g.objeto('silla', D * 2, -20, { s: 350 }) }))
      g.calada(pRect(-40, -40, 1160, 2000), [pElipse(X, Y, R, R, 90)], 'tema', { lw: 9, fija: true })
      // canto maíz: el borde de la ficha, con una muesca que deja ver la vuelta
      g.forma([...pElipse(X, Y, R + 44, R + 44, 80), [X + R + 44, Y], [X + R - 4, Y], ...pElipse(X, Y, R - 4, R - 4, 80).reverse()], 'maiz', { sin: true, corre: [0, 0] }); for (const r of [R + 44, R - 4]) g.trazo([...pElipse(X, Y, r, r, 80), [X + r, Y]], { lw: 8, c: 'tinta' })
      for (let i = 0; i < 12; i++) { const q = a + i * PI / 6; g.trazo([[X + cos(q) * (R + 6), Y + sin(q) * (R + 6)], [X + cos(q) * (R + 34), Y + sin(q) * (R + 34)]], { lw: 7, c: 'tinta', fija: true }) }
      const y = Y + R + 48; g.linea([[-50, y], [1130, y]], CREMA, 9); for (let i = -1; i < 9; i++) { const x = i * 150 - (k * D) % 150; g.linea([[x + 70, y + 26], [x, y + 96]], CREMA, 7) }
      g.con('cartulina', () => g.titular(p.tit, 90, 330, { t0: 0.1, clave: 0.6, s: 128, c: CREMA, lin: 1 }))
    }) }

  // 4 · PINBALL — tres topes la devuelven; en el centro no había nadie apretando
  { const TO = [[330, 850], [700, 760], [545, 1075]], PT = [[912, 1360], [912, 640], [700, 560], [330, 712], [640, 690 + 194], [462, 976], [556, 1270], [540, 1640]], DU = [0, 0.34, 0.28, 0.42, 0.42, 0.4, 0.5, 0.36], T0 = 0.95, TI = DU.map((_, i) => T0 + DU.slice(0, i + 1).reduce((a, b) => a + b, 0)), R = 44
    const bola = t => { if (t < T0) return [912, 1360 + 60 * pr(t, 0.25, 0.6, 'sua')]; let i = 1; while (i < PT.length - 1 && t > TI[i]) i++; const u = t - TI[i - 1]; if (i === 1) return [912, mix(1420, 640, va(u, 0, DU[1], 'out2'))]; if (i === 2) { const q = PI * 0.5 * u / DU[2]; return [912 - 212 * sin(min(q, PI / 2)), 640 - 80 * (1 - cos(min(q, PI / 2))) - 40 * sin(q * 2) * 0.5] } return vuelo(PT[i - 1], PT[i], DU[i], min(u, DU[i] + (i === 7 ? 0.4 : 0)), i === 7 ? 1800 : 2200) }
    pieza('x-reco-pinball', 'recorrido', { pal: 'verde', hold: 5.8, que: 'Pinball en corte: rebota en tres topes, baja al centro y la paleta se levanta tarde', tit: 'Nadie en la *paleta', topes: ['historia', 'anuncio', 'reel'] }, (g, t, p) => {
      const B = bola(t), golpes = [TI[3], TI[4], TI[5]], tarde = TI[7] + 0.12, k = va(t, tarde, 0.09, 'out') * (1 - va(t, tarde + 0.3, 0.25, 'in2'))
      // caja con techo curvo, en corte
      const caja = (m) => [[90 + m, 1520], [90 + m, 760 + m * 0.3], ...pElipse(540, 760, 450 - m, 300 - m, 40, PI, PI * 2), [990 - m, 1520]]
      g.forma(caja(0), 'tema', { som: [-24, 0] }); g.forma(caja(40), 'segundo', { lw: 6, som: [0, 30], den: 0.2 }); g.forma([[838, 1524], [838, 860], [862, 836], [862, 1524]], 'tema', { lw: 5 })
      // resorte
      const y = max(1404, B[1] + R) * (t < T0 ? 1 : 0) + (t < T0 ? 0 : 1404 - 26 * toque(t, T0, 0.2)), Z = []; for (let i = 0; i <= 10; i++) Z.push([i % 2 ? 946 : 878, mix(y + 20, 1516, i / 10)]); g.trazo(Z, { lw: 9 }); g.forma(pRedondo(866, y, 92, 24, 8), 'tinta', { lw: 4 })
      TO.forEach(([x, y0], i) => { const q = toque(t, golpes[i] - 0.03, 0.26), r = 122 * (1 + 0.14 * q); g.forma(pElipse(x, y0, r, r, 50), q > 0.2 ? 'papel' : 'tema', { som: q > 0.2 ? null : [-20, -18] }); g.forma(pElipse(x, y0, r * 0.82, r * 0.82, 46), q > 0.2 ? 'tema' : 'papel', { lw: 5 }); g.txt(p.topes[i], x, y0, { s: g.entra(p.topes[i], 178, 66), f: 'n', w: 800, c: q > 0.2 ? CREMA : TINTA }) })
      // rampas y paletas de tinta: son el setter
      for (const s of [-1, 1]) { const m = x => 464 + s * x; g.forma([[m(334), 1230], [m(334), 1330], [m(246), 1392], [m(246), 1340]], 'tema', { lw: 5 }); const a = (28 - 62 * k) * G, px = m(236), py = 1372, fx = px - s * cos(a) * 158, fy = py + sin(a) * 158; g.forma(V9.pCapsula([px, py], [fx, fy], 32, 19), 'tinta', { lw: 4 }); g.circ(px, py, 11, CREMA) }
      g.forma([[90, 1520], [396, 1520], [396, 1560], [90, 1560]], 'tema', { lw: 5 }); g.forma([[684, 1520], [990, 1520], [990, 1560], [684, 1560]], 'tema', { lw: 5 })
      const fin = t > TI[7]; if (fin) { const q = va(t, TI[7], 0.4, 'out'); g.ficha(540 - 40 * q, 1640, R, { e: 'perdida' }) } else g.ficha(B[0], B[1], R, { r: B[0] / R })
      g.titular(p.tit, 90, 220, { t0: tarde + 0.25, clave: tarde + 1, s: 124, lin: 1 })
    }) }

  // 5 · FOLIOSCOPIO — las hojas corren; a una le falta el dibujo y después ya no está
  { const N = 19, FALTA = 11, W0 = 720, H0 = 640, XS = 270, YS = 780, TP = Array.from({ length: N }, (_, i) => i < FALTA ? 0.5 + i * 0.15 : 0.5 + FALTA * 0.15 + 1.35 + (i - FALTA) * 0.13)
    pieza('x-reco-folioscopio', 'recorrido', { pal: 'rojo', hold: 6, que: 'Un pulgar suelta las hojas de un librito; a una le falta el dibujo', tit: 'Falta una *hoja' }, (g, t, p) => {
      const dibujo = i => { const y = 500, x = mix(120, 590, i / (N - 1)); if (i === FALTA) return; g.trazo([[60, y + 52], [660, y + 52]], { lw: 6, fija: true, c: 'tinta' }); g.objeto('reel', 104, 178, { s: 116 }); g.objeto('telefono', 588, 210, { s: 170 }); g.txt(String(i + 1), 350, 190, { s: 190, f: 'k', w: 700, c: g.P.ln }); i < FALTA ? g.ficha(x, y, 48, { r: i * 0.5 }) : g.ficha(mix(120, 590, (FALTA - 1) / (N - 1)), y, 48, { e: 'perdida' }) } // después del hueco queda parada donde la dejaron, vacía
      // hoja i a un ángulo a (0 a la derecha, 180 volcada a la izquierda)
      const hojaA = (i, a) => { const c = cos(a), l = 150 * sin(a), x1 = XS + W0 * c, q = [[XS, YS], [mix(XS, x1, 0.5), YS - l * 0.72], [x1, YS - l], [x1, YS + H0 - l * 0.55], [mix(XS, x1, 0.5), YS + H0 - l * 0.4], [XS, YS + H0]]; g.forma(q, c < 0 ? 'segundo' : 'papel', { lw: 5.5, som: c < 0 ? null : [-14, 0], den: 0.2, fija: true }); if (c > 0.08) g.dib(XS, YS - l * 0.5, { r: 0 }, k => { k.scale(c, 1); dibujo(i) }) }
      for (let j = 5; j > 0; j--) { const d = j * 7 * (1 - 0.6 * cl(t / 5)); g.forma(pRect(XS, YS + d, W0 + d, H0), 'segundo', { lw: 4.5, fija: true }) }
      const act = TP.findIndex(q => t < q + 0.3), i0 = act < 0 ? N - 1 : act, der = min(N - 1, TP.filter(q => t >= q).length)
      for (let j = 3; j > 0; j--) if (der > j) g.forma(pRect(XS - W0 - j * 6, YS + j * 6, W0, H0), 'segundo', { lw: 4.5, fija: true }); if (i0 > 0) hojaA(i0 - 1, PI)
      hojaA(der, 0); for (let i = der - 1; i >= i0; i--) { const k = va(t, TP[i], 0.3, 'sua'); if (i < N - 1) hojaA(i, PI * k) }
      g.forma(pRect(XS - 16, YS - 4, 32, H0 + 14), 'tema', { lw: 5, fija: true })
      const ap = der === FALTA ? 0 : t > 0.5 && der < N - 1 ? 7 * sin(t * 42) : 0; g.objeto('mano', 1010, YS + H0 - 60 + ap, { s: 560, r: 8, agarra: true })
      g.titular(p.tit, 90, 300, { t0: 2.55, clave: 3.05, s: 150, lin: 2 })
    }) }

  // 6 · COPIAS — se vacía donde la dejan y suelta un hueco por espera; puestos en fila no entran en la pantalla
  { const X = 210, YA = 520, YB = 1400, R = 50, PA = 108, ST = [[730, 0.75, 5], [970, 1.88, 7], [1210, 3.25, 6]], CD = 0.12, C = ST.flatMap(([y, t0, n], j) => Array.from({ length: n }, (_, i) => ({ y, i, t: t0 + 0.1 + i * CD, j }))), TF = 4.5
    const SAL = ST.map(([, t0, n]) => t0 + 0.1 + n * CD)
    pieza('x-reco-copias', 'recorrido', { pal: 'rojo-plano', hold: 7, deriva: 0, que: 'Cada espera deja copias huecas; puestas en fila se salen de la pantalla', tit: 'Cada hueco es|una *espera' }, (g, t, p) => {
      const y = sigue(t, YA, [[0.2, 0.5, ST[0][0], 'sua'], [SAL[0], 0.45, ST[1][0], 'sua'], [SAL[1], 0.45, ST[2][0], 'sua'], [SAL[2], 0.4, YB, 'sua']])
      const para = ST.findIndex(([, t0], j) => t >= t0 && t < SAL[j]), llega = t > SAL[2] + 0.4
      g.camara([[0, 540, 960, 1], [TF + 0.1, 510, 1020, 0.8, 1.4, 'viaje']], () => {
        g.trazo([[X, YA], [X, YB]], { lw: 9, fija: true }); for (const q of [YA, YB]) g.trazo([[X - 40, q], [X + 40, q]], { lw: 9, fija: true })
        C.forEach((c, n) => { if (t < c.t) return; const k = va(t, TF + 0.1 + n * 0.035, 0.7, 'viaje'), s = pr(t, c.t, 0.1); g.ficha(mix(mix(X, X + 130 + c.i * PA, va(t, c.t, 0.22, 'out')), 700, k), mix(c.y, YA + n * PA, k), R, { e: 'perdida', o: s }) })
        g.ficha(X, y, 70, llega ? { e: 'atendida' } : para >= 0 ? { e: 'espera', k: 0.8 * cl((t - ST[para][1]) / 1.05) } : {})
      })
      g.titular(p.tit, 90, 210, { t0: 5, clave: 5.7, s: 118 })
    }) }

  // 7 · LABERINTO — cada pared que choca se borra, hasta que queda un pasillo recto
  { const C = 540, A = 95, Y0 = 520, Y1 = 1560, L = (...q) => q, GR = [ // paredes de cada tanda: se van juntas
      { t: 1.32, c: [195, 760], P: [L([C - A, 850], [C + A, 850]), L([C - A, 670], [115, 670], [115, 850], [C - A, 850]), L([115, 670], [115, 520], [285, 520]), L([285, 520], [285, 590], [365, 590]), L([200, 590], [200, 670])] },
      { t: 2.42, c: [885, 1040], P: [L([C - A, 1130], [C + A, 1130]), L([C + A, 950], [965, 950], [965, 1130], [C + A, 1130]), L([965, 950], [965, 520], [715, 520], [715, 780]), L([C + A, 870], [800, 870], [800, 610]), L([880, 700], [965, 700]), L([880, 780], [880, 870])] },
      { t: 3.42, c: [195, 1320], P: [L([C - A, 1410], [C + A, 1410]), L([C - A, 1230], [115, 1230], [115, 1410], [C - A, 1410]), L([115, 1230], [115, 930], [365, 930]), L([200, 1010], [365, 1010], [365, 1150], [200, 1150]), L([115, 1410], [115, 1560], [365, 1560]), L([200, 1485], [C - A, 1485]), L([C + A, 1210], [885, 1210], [885, 1130]), L([965, 1130], [965, 1560], [715, 1560], [715, 1290]), L([800, 1290], [800, 1480], [885, 1480], [885, 1290])] }], BO = [[670, 850, -1], [950, 1130, 1], [1230, 1410, -1]]
    const Q = [[0.2, 0.42, C, 760], [0.68, 0.62, 195, 760], [1.5, 0.45, C, 760], [1.9, 0.22, C, 1040], [2.12, 0.28, 885, 1040], [2.58, 0.36, C, 1040], [2.9, 0.2, C, 1320], [3.1, 0.3, 195, 1320], [3.58, 0.36, C, 1320], [4.05, 0.45, C, 440], [4.75, 0.62, C, 1700]]
    pieza('x-reco-laberinto', 'recorrido', { pal: 'petroleo-plano', hold: 6, deriva: 0, que: 'Laberinto: choca tres veces, cada pared que choca se borra y queda un pasillo recto', tit: 'Sacale *vueltas' }, (g, t, p) => {
      let x = C, y = 440; if (t < 0.2) y = 440; for (const [t0, d, a, b] of Q) if (t >= t0) { const k = va(t, t0, d, a === 195 || a === 885 ? 'in2' : 'sua'); x = mix(x, a, k); y = mix(y, b, k) }
      for (const [i, q] of GR.entries()) { const k = va(paso(t, 24), q.t + 0.06, 0.42, 'in2'), go = toque(t, q.t, 0.14) * 10 * BO[i][2]; if (k < 1) for (const P of q.P) g.en(go, 0, {}, () => g.trazo(P, { lw: 15, k0: k, fija: true })) }
      // el pasillo: sus dos lados tienen la boca de cada desvío abierta hasta que el desvío se borra
      for (const s of [-1, 1]) { let a = Y0; const X = C + s * A; for (const [i, [b0, b1, d]] of BO.entries()) { if (d !== s) continue; const k = va(paso(t, 24), GR[i].t + 0.35, 0.25, 'sua'); g.trazo([[X, a], [X, b0]], { lw: 15, fija: true }); if (k > 0) g.trazo([[X, b0], [X, b1]], { lw: 15, k, fija: true, c: 'tema' }); a = b1 } g.trazo([[X, a], [X, Y1]], { lw: 15, fija: true }) }
      g.ficha(x + (t < 4 ? toque(t, 1.3, 0.2) * 14 - toque(t, 2.4, 0.2) * 14 + toque(t, 3.4, 0.2) * 14 : 0), y, 60, t > 5.2 ? { e: 'atendida' } : {})
      g.titular(p.tit, 90, 250, { t0: 3.75, clave: 4.2, s: 150, lin: 1 })
    }) }

  // 8 · OCA — el tablero gira para tener la ficha siempre abajo; en «visto» desanda tres
  { const radio = a => 640 - 205 * a / (PI * 2), CE = []; { let a = 0; while (radio(a) > 335) { const d = 196 / (radio(a) - 40); CE.push([a, a + d]); a += d } } const VISTO = 9, medio = i => { const j = cl(i, 0, CE.length - 1), f = floor(j), q = CE[f], n = CE[min(CE.length - 1, f + 1)]; return mix((q[0] + q[1]) / 2, (n[0] + n[1]) / 2, j - f) }
    const SA = [...[0, 1, 2].map(i => [0.35 + i * 0.27, 2 + i]), ...[0, 1, 2, 3, 4].map(i => [1.55 + i * 0.25, 5 + i]), ...[0, 1, 2].map(i => [3.95 + i * 0.36, 8 - i])]
    pieza('x-reco-oca', 'recorrido', { pal: 'verde-plano', hold: 6.2, deriva: 0, que: 'Juego de la oca: cae en «visto» y vuelve tres casilleros; el tablero gira con ella', tit: 'visto:|*volvé tres', casilla: 'visto', centro: 'llamada' }, (g, t, p) => {
      let i = 1, h = 0, ult = null; for (const [t0, n] of SA) if (t >= t0) { const k = va(t, t0, 0.24, 'sua'); i = mix(i, n, k); h = 4 * k * (1 - k); ult = n }
      const cam = media(s => { let v = 1; for (const [t0, n] of SA) if (s >= t0) v = mix(v, n, va(s, t0, 0.24, 'sua')); return v }, t, 0.9), aM = medio(cam), rM = radio(aM) - 100, a = medio(i), r = radio(a) - 100, Z = 1.12
      g.en(540, 1400 - rM * Z, { r: PI / 2 - aM, s: 1 }, () => g.dib(0, 0, { s: Z }, c => {
        CE.forEach(([a0, a1], j) => { const q = [...Array.from({ length: 7 }, (_, m) => { const b = mix(a0, a1, m / 6), e = radio(b); return [cos(b) * e, sin(b) * e] }), ...Array.from({ length: 7 }, (_, m) => { const b = mix(a1, a0, m / 6), e = radio(b) - 200; return [cos(b) * e, sin(b) * e] })], v = j === VISTO; g.forma(q, v ? 'tema' : j % 2 ? 'segundo' : 'papel', { lw: 6, fija: true, corre: [0, 0] })
          const am = (a0 + a1) / 2, e = radio(am) - (v ? 58 : 100); g.en(cos(am) * e, sin(am) * e, { r: am - PI / 2 }, () => g.txt(v ? p.casilla : String(j + 1), 0, 0, { s: v ? g.entra(p.casilla, 150, 72) : 88, f: v ? 'n' : 'k', w: v ? 800 : 700, c: v ? CREMA : g.P.mu })) })
        g.en(0, 0, { r: aM - PI / 2 }, () => g.txt(p.centro, 0, 0, { s: g.entra(p.centro, 225, 90, { f: 'k', w: 700 }), f: 'k', w: 700, c: g.P.ac }))
        const e = r - (ult === VISTO ? 26 : 0) + 0; g.en(cos(a) * e, sin(a) * e, { r: aM - PI / 2, s: 1 + 0.3 * h }, () => g.ficha(0, 0, 58, {}))
      }))
      // la tarjeta del juego dice qué toca
      g.pliego(540, 380, 860, 390, { t0: 2.85, r: -2, tono: 'papel' }, () => g.titular(p.tit, 64, 118, { t0: 3.1, clave: 3.4, s: 142, an: 740 }))
    }) }

  // 9 · HOJA DE RUTA — se lee en el orden en que pasó, y lo último está vacío
  { const IR = [[0, 540, 960, 0.86], [0.95, 540, 1480, 1.12, 0.95, 'viaje'], [2.35, 540, 1010, 1.12, 0.95, 'viaje'], [3.75, 540, 640, 1.12, 1.05, 'viaje']]
    pieza('x-reco-hoja-ruta', 'recorrido', { pal: 'petroleo-mesa', hold: 6.6, deriva: 0, que: 'La ficha de una lead leída en el orden en que pasaron las cosas, hasta la casilla vacía', tit: 'Caro', R: ['Le contestó: _', 'Escribió: 23:10', 'Preguntó: precio', 'Comentó: info', 'Entró por: reel'] }, (g, t, p) => {
      g.camara(IR, () => {
        const orden = [[0.95, 4], [2.35, 2], [3.75, 0]]; let act = -1; for (const [t0, i] of orden) if (t > t0 + 0.25) act = i
        const d = g.documento(540, 1030, 940, 1590, { tit: p.tit, R: p.R, s: 100, m: 92, r: -1.2, lh: 262, ...(act >= 0 ? { vivo: act, tv: 0.8 } : {}) })
        const y = sigue(t, 360, [[0.95, 0.95, d.r[4].y, 'viaje'], [2.35, 0.95, d.r[2].y, 'viaje'], [3.75, 1.05, d.r[0].y - 6, 'viaje']])
        if (t > 4.7) g.recuadro(d.v[0], { t0: 4.7, aire: 14 })
        g.ficha(sigue(t, 880, [[3.75, 1.05, d.v[0].x + 30, 'viaje']]), y, 54, t > 4.7 ? vida(t, { llega: 4.7, espera: 1.5, fin: 'pierde' }) : {})
      }) }) }

  // 10 · PANORAMA — ella camina en el lugar y corre el telón pintado, hasta que el rollo se acaba
  { const PI0 = 1510, XA = 176, XB = 904, YA = 540, YB = 1400, L = 2932, FIN = 4.35
    pieza('x-reco-panorama', 'recorrido', { pal: 'azul-teatro', hold: 6.4, deriva: 0, que: 'La lead camina en el lugar; corre el telón pintado hasta que se acaba el rollo', tit: 'Hasta acá *llegó', carteles: ['reel', 'perfil', 'chat'] }, (g, t, p) => {
      const k = cl((t - 0.1) / (FIN - 0.1)), x0 = mix(130, 650 - L, k), borde = x0 + L, anda = t < FIN
      g.tablas(PI0)
      const palo = (x, q) => { const r = 30 + 40 * q; g.forma(pRect(x - 17, YA - 60, 34, YB - YA + 170), 'oscuro', { lw: 5 }); if (q > 0.02) { g.forma(pRect(x - r, YA, r * 2, YB - YA), 'papel', { som: [-16, 0], den: 0.3 }) } }
      g.recorta(c => c.rect(XA, 0, XB - XA, 1500), () => { if (borde > XA) { g.forma(pRect(x0, YA, L, YB - YA), 'papel', { fija: true }); const o = (i, fn) => { const x = x0 + 420 + i * 760; if (x > -500 && x < 1500) fn(x) }
        g.trazo([[max(x0, 0), YB - 70], [min(borde, 1080), YB - 70]], { lw: 6, c: 'tinta', fija: true })
        o(0, x => { g.forma(pRedondo(x - 190, 1050, 380, 210, 50), 'tema'); g.forma(pRedondo(x - 230, 1130, 90, 210, 30), 'claro'); g.forma(pRedondo(x + 140, 1130, 90, 210, 30), 'claro'); g.forma(pRect(x - 150, 1210, 300, 110), 'claro') })
        // lo pintado va por arriba de la cabeza: ella pasa por delante sin tapar qué es
        o(1, x => g.objeto('reel', x, 815, { s: 300, tx: p.carteles[0] }))
        o(2, x => { g.forma(pElipse(x, 690, 112, 112, 40), 'tema', { som: [-20, -16] }); g.dib(x, 690, { s: 0.78 }, () => { g.forma(pElipse(0, -26, 44, 48, 20), 'segundo', { sombra: false }); g.forma([...pElipse(0, 104, 80, 74, 16, PI, PI * 2)], 'segundo', { sombra: false }) }); g.txt(p.carteles[1], x, 872, { s: 104, f: 'k', w: 700, c: TINTA }); for (let i = 0; i < 3; i++) g.forma(pRect(x - 240 + i * 165, 950, 150, 130), i % 2 ? 'tema' : 'claro', { sombra: false }) })
        o(3, x => { g.forma([[x - 220, 650], [x + 220, 650], [x + 220, 870], [x - 120, 870], [x - 190, 940], [x - 180, 870], [x - 220, 870]], 'tema'); g.txt(p.carteles[2], x, 762, { s: 120, f: 'k', w: 700, c: CREMA }) }) } })
      palo(XA, k); palo(XB, max(0, 1 - k / ((130 + L - XB) / (L - 520)))); /* el de la derecha se vacía justo cuando pasa la punta de la tela */ g.forma(pRect(XA - 60, YA - 88, XB - XA + 120, 44), 'oscuro')
      const f = floor(t * 7) % 4, q = anda ? { pose: ['camina', 'camina2', 'camina3', 'camina4'][f] } : { hace: [[FIN, 'parado'], [FIN + 0.75, 'hombros']] }
      g.figura(540, 1680 - (anda && f % 2 ? 8 : 0), 590, { rol: 'lead', ficha: t > FIN ? vida(t, { llega: FIN, espera: 1.5, fin: 'pierde' }) : {}, ...q })
      g.telon({ an: 84 }); g.titular(p.tit, 130, 330, { t0: FIN + 0.35, clave: FIN + 0.8, s: 122, an: 820, lin: 1 })
    }) }

  // 11 · BAMBALINAS — por atrás son cartones sostenidos con un listón, y del chat no contesta nadie
  { const PI0 = 1510, XS = [560, 1370, 2210], VA = [0.35, 3.1], ANDA = 1530
    pieza('x-reco-bambalinas', 'recorrido', { pal: 'verde-teatro', hold: 6.4, deriva: 0, que: 'La lead pasa por detrás de tres decorados de cartón y golpea el último', tit: 'Atrás del reel,|*¿quién?', carteles: ['reel', 'perfil', 'chat'] }, (g, t, p) => {
      const k = va(t, ...VA, 'paneo'), go = t > 3.6 && t < 4.75 && floor(t * 10) % 2 ? 5 : 0
      g.camara([[0, 540, 960, 1], [VA[0], 540 + ANDA, 960, 1, VA[1], 'paneo']], () => {
        g.tablas(PI0, { x1: 3400 })
        const SI = [ // silueta y calado de cada decorado, vistos de atrás
          [pRedondo(-250, -820, 500, 820, 50), [[[84, -560], [-84, -470], [84, -380]]]],
          [[...pElipse(0, -560, 215, 215, 40, PI * 0.78, PI * 2.22), [300, -400], [300, 0], [-300, 0], [-300, -400]], [pElipse(0, -575, 105, 105, 30)]],
          [[[-290, -800], [290, -800], [290, -330], [215, -330], [215, 0], [160, 0], [160, -330], [-160, -330], [-160, 0], [-215, 0], [-215, -330], [-290, -330]], [-120, 0, 120].map(x => pElipse(x, -470, 34, 34, 20))]]
        SI.forEach(([Q, H], i) => { const x = XS[i] + (i === 2 ? go : 0); g.dib(x, PI0 + 14, { r: i === 2 ? go * 0.002 : 0 }, () => { g.calada(Q, H, 'segundo', { sem: i }); for (const [a, b] of i === 2 ? [[[-250, -640], [250, -640]]] : [[[-215, -700], [215, -700]], [[-215, -250], [215, -250]]]) { if (i === 1 && a[1] < -600) continue; g.forma(V9.pCapsula(a, b, 17, 17, 1), 'claro', { sem: i }) }
          g.forma(V9.pCapsula([190, -640], [350, 40], 19, 19, 1), 'oscuro', { sem: i + 3 }); g.forma(pRect(290, 6, 130, 44), 'oscuro'); g.txt(p.carteles[i], i === 1 ? -20 : -40, i === 0 ? -165 : i === 1 ? -150 : -725, { s: 130, f: 'h', w: 700, c: TINTA, r: -0.05 }) }) })
        g.figura(200 + 0, 1620, 720, { rol: 'lead', ficha: vida(t, { llega: 3.6, espera: 2.1, fin: 'pierde' }), hace: [[VA[0], 'camina', ANDA + 25, VA[1]], [3.55, 'golpea'], [4.75, 'espera']], curva: 'paneo' })
      })
      g.telon({ an: 84 }); g.titular(p.tit, 130, 320, { t0: 3.7, clave: 4.7, s: 124, an: 820 })
    }) }

  // 12 · VARILLA — la llevan con cuidado hasta el chat y ahí la varilla baja sola
  { const PI0 = 1500, X1 = 385, SU = 2.75, CA = 3.45, AL = 690
    pieza('x-reco-varilla', 'recorrido', { pal: 'rojo', hold: 6.2, deriva: 0.015, que: 'Sombras chinas: la varilla trae a la lead hasta el chat, la suelta y se vence', uno: 'La trajiste.', dos: 'La *soltaste' }, (g, t, p) => {
      const k = va(t, 0.1, 2.3, 'trayecto'), x = mix(-40, X1, k), alza = 16 * abs(sin(k * PI * 3.5)) + 14 * (1 - pr(t, SU, 0.25, 'in2')), a = 7 * G * pr(t, SU + 0.25, CA - SU - 0.25, 'in2') * (1 - pr(t, CA, 0.12)), ba = va(t, SU, 0.55, 'in2') * 900, cae = t >= CA, pasoP = t < 2.3 ? ['camina', 'camina2', 'camina3', 'camina4'][floor(k * 11) % 4] : cae ? 'duerme' : t > SU + 0.25 ? 'cansado' : 'ofrece'
      // vencida: se dobla y queda sentada en el piso, que le tapa las piernas
      const baja = cae ? 0.2 * AL * pr(t, CA, 0.2, 'in') : 0; let mano
      g.tela(); g.sombras(0, () => { g.forma(pRect(-60, PI0, 1200, 600), 'tinta')
        g.calada([[700, 620], [1010, 620], [1010, 860], [800, 860], [735, 935], [742, 860], [700, 860]], [770, 855, 940].map(q => pElipse(q, 742, 22, 22, 18))); g.forma(pRect(846, 855, 18, 650), 'tinta')
        g.en(x, PI0 - alza + baja, { r: a }, c => { c.translate(-x, -PI0); mano = g.figura(x, PI0, AL, { rol: 'lead', pose: pasoP, lleva: null, banco: false }).mano }) })
      if (ba < 890) { const y = PI0 - 300 - alza + ba; g.varilla(x - 20, y, x - 330, y + 1100, { lw: 22, c: '#a08c62' }); g.circ(x - 20, y, 19, '#a08c62') }
      // al soltarla se le cae la ficha y rueda para atrás
      const u = t - SU - 0.25, T = 0.32, FX = X1 + 185, r = va(u, T, 1, 'borde'); if (u < 0) g.ficha(mano[0] + 20, mano[1] - alza - 24, 54); else g.ficha(FX - 390 * r, mix(PI0 - 450, PI0 - 55, min(1, (u / T) ** 2)), 54, u > 2 ? { e: 'perdida' } : { r: -390 * r / 54 })
      g.titular(p.uno, 90, 250, { t0: 0.5, s: 134, an: 900, lin: 1 }); g.titular(p.dos, 90, 400, { t0: SU + 0.1, clave: CA + 0.35, s: 134, lin: 1 })
    }) }

  // 13 · RAYUELA — salta cuatro casilleros; el quinto nunca se dibujó
  { const Y = [1570, 1300, 1060, 850, 668], an = y => mix(300, 470, (y - 668) / 902), SA = [0.45, 1.05, 1.65, 2.25], cen = i => i < 0 ? [540, 1700, 74] : [540 + 0.52 * an((Y[i] + Y[i + 1]) / 2), (Y[i] + Y[i + 1]) / 2, mix(66, 46, i / 3)]
    pieza('x-reco-rayuela', 'recorrido', { pal: 'noche', hold: 6, que: 'Una rayuela de tiza: llega al cuarto casillero y el quinto nunca se dibujó', casillas: ['te vio', 'escribió', 'charló', 'dudó'], fin: 'cita' }, (g, t, p) => {
      for (let i = 0; i < 4; i++) { const [a, b] = [Y[i], Y[i + 1]], A = an(a), B = an(b), q = [[540 - A, a], [540 - B, b], [540 + B, b], [540 + A, a]]; g.trazo(i ? q : [...q, q[0]], { lw: 13, sem: i }); g.tiza(p.casillas[i], 540 - (A + B) / 2 + 50 - i * 6, (a + b) / 2, { a: 'i', s: mix(142, 100, i / 3), an: 450, f: 'n', w: 700, seca: true }) }
      let P = cen(-1), h = 0; SA.forEach((t0, i) => { if (t < t0) return; const u = va(t, t0, 0.42, 'sua'), a = cen(i - 1), b = cen(i); P = [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4 * 110 * u * (1 - u), mix(a[2], b[2], u)]; h = 4 * u * (1 - u) })
      // en el cuarto queda en puntas, buscando dónde seguir
      const w = t > 2.7 ? sin((t - 2.7) * 5.2) * (0.35 + 0.65 * (1 - cl((t - 2.7) / 2.4))) : 0; g.ficha(P[0] + w * 20, P[1] - (t > 2.7 ? 60 * va(t, 2.8, 0.5, 'sua') : 0), P[2] * (1 + 0.28 * h), { ...(t > 4 ? { e: 'espera', k: cl((t - 4) / 2.6) } : {}) })
      g.tiza(p.fin, 540, 380, { t0: 3.3, s: 250, cada: 0.14 })
    }) }

  // 14 · DEMORA — donde se queda parada, la tiza se amontona
  { const Y = 1400, ST = [[210, 0.6, 0.45, 46], [550, 1.5, 1.35, 118], [880, 3.3, 0.55, 58]], BO = ST.map(([x, , , r], j) => curva(Array.from({ length: 8 + floor(r / 3) }, (_, i) => { const s = i % 2 ? 1 : -1, q = V9.rnd(i, j + 3), u = (V9.rnd(i, j + 13) - 0.5) * 1.5; return [x + s * r * (0.45 + 0.6 * q) * sqrt(1 - u * u), Y + r * 0.8 * u] }), 8))
    pieza('x-reco-demora-tiza', 'recorrido', { pal: 'noche', sobre: true, hold: 5.6, que: 'La ficha rueda por el pecho y su línea de tiza se amontona donde espera', tit: 'acá esperó' }, (g, t, p) => {
      const x = sigue(t, -60, [[0, 0.6, ST[0][0], 'sua'], [1.05, 0.45, ST[1][0], 'sua'], [2.85, 0.45, ST[2][0], 'sua'], [3.85, 0.5, 1150, 'in2']]), tf = 5.25, q = ST.findIndex(([, a, d]) => t >= a && t < a + d)
      apoyo(g, () => { g.trazo([[-60, Y + 4], [min(x, 1140), Y + 4]], { lw: 11, tf, sem: 2 }); ST.forEach(([, a, d], i) => { const k = cl((t - a) / d); if (k > 0) g.trazo(BO[i], { k: paso(k, 40), lw: 15, tf, sem: i }) }) })
      g.ficha(x, Y - 6, 60, q >= 0 ? { e: 'espera', k: 0.85 * cl((t - ST[q][1]) / 1.6) } : {})
      apoyo(g, () => g.tiza(p.tit, 540, 1180, { t0: 3.75, s: 190, an: 860, cada: 0.06, tf }))
    }) }

  // 15 · PLAN Y REALIDAD — la línea de puntos va derecho; ella se sale al tercero
  { const PL = curva([[110, 1290], [330, 1200], [560, 1190], [780, 1180], [975, 1130]], 14), DOT = Array.from({ length: 13 }, (_, i) => punto(PL, i / 12)), CO = punto(PL, 3 / 12), RE = curva([[110, 1290], DOT[1], DOT[2], CO, [440, 1270], [560, 1370], [470, 1455], [350, 1385], [480, 1310], [720, 1405], [890, 1380], [985, 1180], [965, 900], [975, 640]].map(q => q.slice(0, 2)), 12)
    pieza('x-reco-plan-real', 'recorrido', { pal: 'noche', sobre: true, hold: 5.8, que: 'El plan en puntos por el pecho; la ficha se sale y dibuja el suyo', a: 'el plan', b: 'lo que pasó' }, (g, t, p) => {
      const tf = 5.4; apoyo(g, () => { DOT.forEach((q, i) => { if (t > 0.1 + i * 0.07 && t < tf) g.circ(q[0], q[1], 13, g.P.tx) }); g.tiza(p.a, 760, 1290, { t0: 0.8, s: 120, f: 'n', seca: true, tf: 2.1 }) })
      const k = sigue(t, 0, [[1.3, 0.6, 0.115, 'sua'], [2.1, 2, 1, 'trayecto']]); apoyo(g, () => g.trazo(RE, { k, lw: 15, tf })); const q = punto(RE, k); if (t < tf) g.ficha(q[0], q[1], 56, t > 4.3 ? vida(t, { llega: 4.3, espera: 0.9, fin: 'pierde' }) : {})
      apoyo(g, () => g.tiza(p.b, 560, 1548, { t0: 2.75, s: 160, an: 860, tf, cada: 0.06 }))
    }) }

  // 16 · PASAMANOS — una mano la suelta y a la otra le faltan dos dedos
  pieza('x-reco-pasamanos', 'recorrido', { pal: 'verde', sobre: true, hold: 5, que: 'Una mano deja la ficha en el medio del pecho y la otra no llega', tit: 'nadie la agarró' }, (g, t, p) => {
    const Y = 1330, tf = 4.7, k = va(t, 0.05, 0.85, 'borde'), v = va(t, 1.35, 0.6, 'mesa'), xm = mix(-420, 262, k) - 640 * v, cae = t > 1.2, fx = cae ? 540 : xm + 278, o = { s: 520, espejo: true, agarra: t < 1.2 }, der = [[1.75, 1090], [2.1, 1010], [2.45, 946]].reduce((a, [t0, x]) => t >= t0 ? x : a, 1500) + 700 * va(t, 4.05, 0.4, 'in2')
    if (t < tf) { g.objeto('mano', xm, Y, { ...o, capa: 'atras' }); g.objeto('mano', der, Y + 10, { s: 520, capa: 'atras' }) }
    if (t < tf) g.ficha(fx, Y - 12, 74, vida(t, { llega: 1.9, espera: 1.7, fin: 'pierde' }))
    if (t < tf) { g.objeto('mano', xm, Y, { ...o, capa: 'delante' }); g.objeto('mano', der, Y + 10, { s: 520, capa: 'delante' }) }
    g.tira(p.tit, 540, 232, { t0: 2.85, tf, s: 112 })
  })

  // 17 · SOPORTE — ella no se mueve; cambia lo que la sostiene
  { const T = [0, 1.1, 2.2, 3.6], FX = 540, FY = 1222, R = 70
    pieza('x-reco-soporte', 'recorrido', { pal: 'azul', sobre: true, hold: 5.2, que: 'La ficha quieta y debajo cambia el objeto: reel, sobre, reloj, silla', pasos: ['te mira', 'te escribe', 'te espera', 'se sienta'] }, (g, t, p) => {
      const tf = 4.95, i = T.filter(a => t >= a).length - 1, B = FY + R - 6, o = { t0: T[i], tf, modo: 'corta' }; if (t < tf) {
        if (i === 0) g.objeto('reel', FX, B + 201, { s: 240, ...o }); if (i === 1) g.objeto('sobre', FX, B + 92, { s: 400, k: 1, capa: 'atras', ...o }); if (i === 2) g.objeto('reloj', FX, B + 158, { s: 316, hora: 9 + 5 * paso(t - T[2], 12), ...o }); if (i === 3) g.objeto('silla', FX, FY + 70, { s: 268, ...o })
        g.ficha(FX, FY + (i === 1 ? 24 : 0), R, i === 2 ? { e: 'espera', k: 0.75 * cl((t - T[2] - 0.1) / 1.3) } : {}); if (i === 1) g.objeto('sobre', FX, B + 92, { s: 400, k: 1, capa: 'delante', ...o }) }
      p.pasos.forEach((s, j) => g.tira(s, 540, 232, { t0: T[j], tf: T[j + 1] ?? tf, s: 118, tono: j === 3 ? 'tema' : j % 2 ? 'papel' : null }))
    }) }

  // 18 · ALFOMBRA — se desenrolla justo delante de ella y se termina antes de llegar
  { const F = 1480, AL = 40, X1 = 640, R = 88
    pieza('x-reco-alfombra', 'recorrido', { pal: 'rojo', sobre: true, hold: 5, que: 'Una alfombra se desenrolla delante de la ficha y se termina a mitad de camino', tit: 'se cortó acá' }, (g, t, p) => {
      const tf = 4.7; if (t >= tf) return; const k = va(t, 0, 2, 'trayecto'), x = mix(250, X1, k), r = 128 * sqrt(max(0, 1 - k * 0.97)), rueda = va(t, 0.1, 2.3, 'trayecto')
      // de canto: la parte tendida, y la punta que cede cuando la ficha se asoma
      const w = t > 2.4 ? sin((t - 2.4) * 6) * 15 * (0.25 + 0.75 * (1 - cl((t - 2.4) / 2))) : 0, cede = (22 + w * 0.5) * va(t, 2.15, 0.25, 'sua'), T = Array.from({ length: 12 }, (_, i) => { const X = mix(-60, x, i / 11), d = max(0, (X - (X1 - 170)) / 170); return [X, F - AL + cede * d * d] })
      g.forma([...T, ...T.map(q => [q[0], q[1] + AL]).reverse()], 'tema', { sem: 1 }); g.trazo(T.map(q => [q[0], q[1] + AL / 2]), { lw: 9, c: 'claro', fija: true })
      if (r > 26) { g.forma(pElipse(x, F - r, r, r, 34), 'tema', { sem: 3 }); g.trazo(Array.from({ length: 60 }, (_, i) => { const u = i / 59, a = u * PI * 2 * (1.2 + r / 42) - x / 70, q = (r - 14) * (1 - u * 0.92); return [x + cos(a) * q, F - r + sin(a) * q] }), { lw: 9, c: 'claro', fija: true }) }
      else for (let i = 0; i < 4; i++) g.trazo([[x - 4, F - AL + cede + 6 + i * 10], [x + 24, F - AL + cede + 12 + i * 12], [x + 34, F - AL + cede + 34 + i * 13]], { lw: 7 })
      // la ficha llega al borde, se asoma y queda balanceando
      const fx = mix(-100, X1 + 14, rueda), kx = cl((fx - X1 + 170) / 170); g.ficha(fx + w, F - AL - R + cede * kx * kx, R, { r: t < 2.4 ? fx / R : 0, ...(t > 3.2 ? { e: 'espera', k: 0.6 * cl((t - 3.2) / 1.4) } : {}) })
      g.tira(p.tit, 540, 232, { t0: 2.5, tf, s: 116 })
    }) }

  // 19 · PAPELITOS — el rastro se lee para atrás, del último al primero
  { const PO = [[208, 1452, -7], [400, 1276, 5], [590, 1462, -4], [778, 1282, 6]], T = [3.3, 2.55, 1.8, 1.05]
    pieza('x-reco-papelitos', 'recorrido', { pal: 'azul', sobre: true, hold: 5.8, que: 'Detrás de la ficha se dan vuelta los papelitos de su rastro, del último al primero', tit: '¿de dónde vino?', rastro: ['tu reel', 'comentó', 'preguntó', 'volvió'] }, (g, t, p) => {
      const tf = 5.45; g.tira(p.tit, 540, 232, { t0: 0.35, tf, s: 112 }); if (t >= tf) return
      g.trazo(curva([[60, 1500], ...PO.map(q => q.slice(0, 2)), [945, 1430]], 12), { lw: 9, dash: [4, 26] })
      PO.forEach(([x, y, r], i) => { const f = floor((t - T[i]) * 12), ab = f < 0 ? 0 : [0.55, 0.08, 0.6, 1][min(3, f)], cara = f >= 2, gr = i === 0 && f >= 2, s = gr ? 1.18 : 1, w = 124 * (f < 0 ? 1 : ab), h = 74
        g.dib(x, y - (f >= 0 && f < 3 ? 46 : 0), { r: (cara ? r * 0.5 : r) * G, s }, () => { g.forma([[-w, -h], [w, -h], [w, h], [-w, h]], cara ? (i ? 'papel' : 'tema') : 'segundo', { sem: i }); if (cara) g.en(0, 0, { sx: ab }, () => g.txt(p.rastro[i], 0, 0, { s: g.entra(p.rastro[i], 212, 70), f: 'n', w: 800, c: i ? TINTA : CREMA })) }) })
      g.ficha(945, 1430, 72)
    }) }

  // 20 · CARTEL QUE GIRA — dobla para donde apunta
  { const GI = [[1.05, 1], [2.25, 2], [3.45, 3]], Y = 1470
    pieza('x-reco-cartel-gira', 'recorrido', { pal: 'petroleo', sobre: true, hold: 5.2, que: 'Un cartel de flecha gira en el pecho y la ficha va para donde apunta', tit: 'va donde la llevan', lados: ['llamada', 'visto'] }, (g, t, p) => {
      const tf = 4.95; if (t >= tf) return; const a = sigue(paso(t, 24), 0, GI.map(([t0, n]) => [t0, 0.32, n, 'sua'])) * PI, c = cos(a), x = sigue(t, -90, [[0, 1.3, 760, 'trayecto'], [1.3, 1.15, 330, 'sua'], [2.5, 1.15, 850, 'sua'], [3.7, 1.0, -120, 'mesa']])
      g.forma(pRect(522, 1120, 36, 520), 'segundo', { sem: 1 })
      g.dib(540, 1200, {}, () => { const z = 0.05 + 0.95 * abs(c), s = c < 0 ? -1 : 1, Q = [[-270, -78], [120, -78], [120, -140], [310, 0], [120, 140], [120, 78], [-270, 78]].map(([u, v]) => [u * z * s, v]), w = p.lados[c < 0 ? 1 : 0]; g.forma(s < 0 ? Q.reverse() : Q, c < 0 ? 'papel' : 'tema', { sem: 2 }); g.en(-20 * s * z, 0, { sx: z }, () => g.txt(w, 0, 0, { s: g.entra(w, 400, 118), f: 'n', w: 800, c: c < 0 ? TINTA : CREMA })) })
      g.ficha(x, Y, 74, { r: x / 74 })
      g.tira(p.tit, 540, 232, { t0: 1.3, tf, s: 98 })
    }) }
}
