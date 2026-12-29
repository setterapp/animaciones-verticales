// 18 · Datos de muestra: ordenar, cortar, juntar, promediar o destapar el eje. Lo que explica es la operación; los valores son dibujados, sin unidad
{ const { pieza, pr, va, res, mix, cl, rnd, ruido, curva, punto, paso, pose, vida, pRect, pElipse, TINTA, CREMA } = V9, { abs, sin, cos, min, max, floor, sqrt, PI, hypot } = Math, F = 'dato', G = PI / 180
  V9.familia('dato', 'Datos de muestra', 'Un gráfico que cambia ante tus ojos y por eso se entiende.')
  // orden al azar pero siempre el mismo · cuánto tarda en caer h px con la gravedad de la carpeta
  const mezcla = (n, s) => Array.from({ length: n }, (_, i) => i).sort((a, b) => rnd(a, s) - rnd(b, s)), GR = 1900, cae = h => sqrt(h / GR)
  const ley = { f: 'n', w: 700 }

  // ── 1 · hora por hora: arriba fichas, abajo cuadrados. Cuando baja la noche, arriba sigue y abajo no hay nada
  { const A = [2, 3, 4, 3, 5, 5, 6, 6, 5, 4, 3, 2], B = [2, 3, 3, 3, 4, 4], Y = 1010, PA = 68, X = i => 90 + 81.8 * i, T = i => 0.1 + i * 0.25 + (i > 5 ? 0.45 : 0)
    pieza('x-dato-espejo', F, { pal: 'rojo-plano', hold: 6.4, que: 'Fichas arriba y respuestas abajo, hora por hora; baja la noche y abajo queda vacío', a: 'Escriben', b: '*Contestan', noche: 'de noche' }, (g, t, p) => {
      const n = va(t, 1.55, 0.55, 'viaje'); if (n > 0) g.forma(pRect(540, -60, 640, 2040 * n), 'tinta', { sin: true })
      g.trazo([[50, Y], [540, Y]], { t0: -0.2, d: 0.5, lw: 8 }); if (n > 0.55) g.trazo([[540, Y], [1120, Y]], { t0: 1.85, d: 0.4, lw: 8, c: CREMA })
      A.forEach((h, i) => { for (let j = 0; j < h; j++) { const y = Y - 42 - j * PA, u = t - T(i) - j * 0.05, H = y - 420, q = cae(H); if (u < 0) continue
        const v = i > 5 ? vida(u - q, { espera: 1.15, fin: 'pierde' }) : j < B[i] && t > T(i) + 0.7 + j * 0.07 ? { e: 'atendida' } : {}, dib = () => g.ficha(X(i), u < q ? 420 + GR * u * u : y, 30, { ...v, s: mix(0.3, 1, pr(u, 0, 0.12)) }); v.e === 'perdida' ? g.con('cartulina', dib) : dib() } })
      B.forEach((h, i) => { for (let j = 0; j < h; j++) { const u = t - T(i) - 0.62 - j * 0.07; if (u >= 0) g.setter(X(i), Y + 44 + j * PA, 56, { esc: mix(0.5, 1, pr(u, 0, 0.16)), sem: i + j }) } })
      g.titular(p.a, 90, 260, { t0: 0.15, s: 112, an: 420 }); g.titular(p.b, 90, 1450, { t0: 1, clave: 1, s: 112, an: 420 })
      if (t > 2) g.txt(p.noche, 590, 264, { ...ley, s: g.entra(p.noche, 420, 100), a: 'i', c: CREMA, o: pr(t, 2, 0.3) })
    }) }

  // ── 2 · el equipo sube un escalón por contratación; las ventas salen del mismo punto y siguen derecho
  { const X = [-40, 250, 450, 650, 850, 1140], Y = i => 1320 - 195 * i, P = [[X[0], Y(0)]], K = []; for (let i = 0; i < 5; i++) { P.push([X[i + 1], Y(i)]); if (i < 4) P.push([X[i + 1], Y(i + 1)]) }
    // cuándo pasa la línea por cada esquina: avanza parejo y el escalón sube de golpe
    let s = -0.2; for (let i = 0; i < 5; i++) { K.push([s, 0.46, 'sua']); s += 0.5; if (i < 4) { K.push([s, 0.16, 'out']); s += 0.2 } }
    pieza('x-dato-escalones', F, { pal: 'verde-plano', hold: 5, que: 'Una línea sube un escalón por contratación, la otra sigue plana y el hueco se raya', a: 'Equipo', b: '*Ventas' }, (g, t, p) => {
      const Q = [P[0]]; K.forEach(([a, d, c], i) => { const k = va(t, a, d, c); if (k > 0) Q.push([mix(P[i][0], P[i + 1][0], k), mix(P[i][1], P[i + 1][1], k)]) }); const x = Q.at(-1)[0]
      if (x > X[1]) g.trama([...Q.slice(1), [x, Y(0)]], { rayas: true, den: 0.22, c: 'tema' })
      for (let i = 0; i < 4; i++) { const y = Y(i + 1) - 66, a = K[i * 2 + 1][0] - 0.1, H = 230, u = t - a, q = cae(H); if (u > 0) g.setter((X[i + 1] + X[i + 2]) / 2 - (i === 3 ? 40 : 0), y - (u < q ? H - GR * u * u : 0) + (u > q && u < q + 0.16 ? sin((u - q) / 0.16 * PI) * 7 : 0), 118, { sem: i, o: min(1, u * 9) }) }
      g.trazo([[X[0], Y(0)], [x, Y(0)]], { lw: 40, c: 'tema' }); if (Q.length > 1) g.trazo(Q, { lw: 17 })
      g.titular(p.a, 90, 380, { t0: 0.55, s: 150, an: 560 }); g.titular(p.b, 90, 1470, { t0: 3.1, clave: 3.2, s: 150, an: 860 })
    }) }

  // ── 3 · cada uno corta cuando quiere… hasta que se ponen en la misma hora: queda una rendija y por ahí pasan los leads
  { const N = 5, X0 = 90, W = 900, H = 124, R0 = 0.455, R1 = 0.57, XR = X0 + W * (R0 + R1) / 2, C = [[[0.16, 0.18]], [[0.27, 0.3], [0.8, 0.82]], [[0.72, 0.75]], [[0.1, 0.12], [0.33, 0.35]], [[0.67, 0.69], [0.87, 0.9]]], DX = [-150, 120, -70, 165, -110], SU = 1560
    pieza('x-dato-huecos-alineados', F, { pal: 'rojo-plano', hold: 6.2, que: 'Las tiras de cinco setters se arriman y sus cortes forman una sola rendija por donde caen los leads', n: ['Sofi', 'Mati', 'Lu', 'Nico', 'Vale'], tit: 'Paran todos a la|misma *hora' }, (g, t, p) => {
      const kx = va(t, 1.1, 0.8, 'viaje'), ky = va(t, 1.95, 0.7, 'viaje')
      for (let j = 0; j < 3; j++) { const u = t - 2.55 - j * 0.24; if (u < 0) continue; const y0 = -60, T = cae(SU - 46 - y0), k = min(1, u / T), y = y0 + (SU - 46 - y0) * k * k, l = cl((y - 1340) / (SU - 1386)); g.ficha(XR + (j - 1) * 150 * l, y, 44, u < T ? {} : vida(u - T, { espera: 0.7, fin: 'pierde' })) }
      g.trazo([[-20, SU], [1100, SU]], { t0: 2.5, d: 0.4, lw: 7 })
      for (let i = 0; i < N; i++) { const y = mix(480 + i * 222, 990 + (i - 2) * H, ky), x = X0 + DX[i] * (1 - kx), e = va(t, i * 0.09 - 0.25, 0.5, 'borde'); let a = 0
        for (const [b, c] of [...C[i], [R0, R1], [1, 1]].sort((q, r) => q[0] - r[0])) { g.forma(pRect(x + a * W + (1 - e) * 1200, y - H / 2, (b - a) * W, H), 'tema', { lw: 5, sem: i }); a = c }
        if (ky < 0.35) g.txt(p.n[i] || '', max(X0, x), y - H / 2 - 42, { ...ley, s: 58, a: 'i', o: min(e, 1 - ky / 0.35) }) }
      g.titular(p.tit, 90, 250, { t0: 4, clave: 4.55, s: 116 })
    }) }

  // ── 4 · la nube se ordena sola: cada ficha va a la columna de lo que esperó
  { const C = [4, 6, 8, 12, 19], N = 49, L = V9.lugares(N, { x: 540, y: 960, paso: 108 }), Z = mezcla(N, 7), D = []; C.forEach((n, c) => { for (let j = 0; j < n; j++) D.push([c, j]) })
    pieza('x-dato-nube-ordena', F, { pal: 'rojo-plano', hold: 5.8, que: 'Una nube de fichas camina a su columna según cuánto esperó; la última es la más alta', tit: 'Los que más|*esperaron', a: 'poco', b: 'mucho' }, (g, t, p) => {
      const Y = 1420; g.trazo([[70, Y], [1010, Y]], { t0: 1, d: 0.6, lw: 7 })
      D.forEach(([c, j], i) => { const q = L[Z[i]], T0 = 1.05 + c * 0.36 + j * 0.05, k = va(t, T0, 0.75, 'viaje'), v = (1 - k) * 14, x0 = q[0] + ruido(i, t * 0.5, 1) * v, y0 = q[1] + ruido(i, t * 0.5, 5) * v, arco = sin(k * PI) * (x0 < 140 + c * 200 ? -46 : 46)
        g.ficha(mix(x0, 140 + c * 200, k), mix(y0, Y - 33 - j * 54, k) + arco, 26, c === 4 ? { e: 'perdida' } : { e: 'espera', k: c * 0.25 }) })
      if (t > 1.5) { g.txt(p.a, 70, Y + 62, { ...ley, s: 60, a: 'i', o: pr(t, 1.5, 0.3) }); g.txt(p.b, 1010, Y + 62, { ...ley, s: 60, a: 'd', o: pr(t, 1.5, 0.3) }) }
      g.titular(p.tit, 90, 250, { t0: 3.5, clave: 4, an: 760 })
    }) }

  // ── 5 · la hoja que tapaba el eje se cae y las barras siguen para abajo
  { const PIE = 3400, V = [[120, 620], [620, 1080]]
    pieza('x-dato-eje-cortado', F, { pal: 'petroleo-plano', hold: 6.2, que: 'Una hoja tapaba el pie de las barras: la cámara baja, abre y son casi iguales', tit: 'Mirá|dónde|*empieza' }, (g, t, p) => {
      g.camara([[0, 540, 960, 1], [1.3, 540, 3060, 1, 1.55, 'trayecto'], [3.15, 1057, 2087, 0.48, 1.2, 'abre']], (c, C) => {
        const e = 1 / C.z; for (const [i, [x, y]] of V.entries()) { const k = va(t, -0.35 + i * 0.12, 0.7, 'abre'); g.forma(pRect(x, mix(1440, y, k), 340, PIE - mix(1440, y, k)), i ? 'claro' : 'tema', { lw: 7 * e }) }
        for (let y = 620; y < PIE; y += 139) g.trazo([[36, y], [84, y]], { lw: 6 * e, fija: true })
        g.trazo([[36, 480], [36, PIE]], { lw: 7 * e }); g.trazo([[-60, PIE], [1060, PIE]], { lw: 12 * e })
        const u = max(0, t - 1.05); if (u < 1.2) g.dib(540, 1440 + 700 + 2600 * u * u, { r: -0.16 * u * u }, () => { g.forma(pRect(-660, -700, 1320, 1400), 'papel', { sin: true }); g.trazo([[-660, -700], [660, -700]], { lw: 12 }) })
      })
      g.titular(p.tit, 545, 1240, { t0: 4.05, clave: 4.5, s: 124, an: 460 })
    }) }

  // ── 6 · una regla las aplasta a todas a la misma altura; se va, y cada uno vuelve a ser quien era
  { const Y = [690, 1500, 900, 1560, 1050], M = Y.reduce((a, b) => a + b) / 5, W = 216
    pieza('x-dato-promedio', F, { pal: 'verde-plano', hold: 6.4, que: 'Cinco barras desparejas se aplastan hasta el promedio y, cuando la línea se va, vuelven a lo que eran', tit: 'El promedio no le|contestó a *nadie', m: 'promedio' }, (g, t, p) => {
      const k = va(t, 1.35, 0.75, 'viaje') * (1 - (t > 3.3 ? res(t, 3.3, 1.7, 0.42) : 0)), entra = va(t, 0.75, 0.55, 'borde'), sale = va(t, 2.95, 0.45, 'in2')
      Y.forEach((y0, i) => { const y = mix(mix(2000, y0, va(t, -0.4 + i * 0.07, 0.7, 'abre')), M, k); g.forma(pRect(i * W - (i ? 0 : 20), y, W + (i % 4 ? 0 : 20), 2060 - y), i % 2 ? 'claro' : 'tema', { lw: 6 }); g.setter((i + 0.5) * W, y - 62, 116, { sem: i }) })
      if (entra > 0 && sale < 1) g.trazo([[-30, M], [1110, M]], { k: entra, k0: sale, lw: 26, c: 'tinta' })
      if (t > 2.15 && t < 3.1) g.txt(p.m, 540, M - 210, { ...ley, s: g.entra(p.m, 860, 150), o: pr(t, 2.15, 0.2) * (1 - pr(t, 2.9, 0.2)) })
      g.titular(p.tit, 90, 250, { t0: 4.05, clave: 4.75, s: 116 })
    }) }

  // ── 7 · tres motivos crecen a la vez; el largo se va del cuadro antes de tener nombre
  { const Y = [560, 930, 1400], N = [4, 6, 26], PA = 98
    pieza('x-dato-motivos', F, { pal: 'rojo-plano', hold: 5.8, que: 'Dos hileras de leads perdidos ya tienen nombre; la larga sale del cuadro y recién ahí se nombra', n: ['Precio', 'Horario'], fin: 'Nadie *siguió' }, (g, t, p) => {
      const corre = PA * 9 * va(t, 1.9, 1.7, 'sua')
      Y.forEach((y, f) => { for (let i = 0; i < N[f]; i++) { const x = 130 + i * PA - (f === 2 ? corre : 0), u = t + 0.12 - i * 0.15 - f * 0.05; if (u < 0 || x < -60 || x > 1140) continue; g.ficha(x, y, 41, { ...vida(u, { espera: 0.42, fin: 'pierde' }), s: mix(0.5, 1, pr(u, 0, 0.14)), sem: i }) } })
      p.n.slice(0, 2).forEach((s, i) => { const T = 0.75 + i * 0.4; if (t > T) g.txt(s, 90, Y[i] - 130 + (1 - pr(t, T, 0.3)) * 26, { ...ley, s: g.entra(s, 860, 118), a: 'i', o: pr(t, T, 0.15) }) })
      g.titular(p.fin, 90, Y[2] - 170, { t0: 3, clave: 3.35, s: 168, lin: 1 })
    }) }

  // ── 8 · doce semanas dibujadas a la vez, cada una con su setter en la punta de la línea. En una el setter se baja a mitad de camino: esa crece y se ve dónde
  { const SUBE = [0.3, 0.37, 0.33, 0.47, 0.54, 0.7, 0.77, 0.98], BAJA = [0.3, 0.37, 0.33, 0.47, 0.5, 0.33, 0.24, 0.05], RARO = 7
    pieza('x-dato-doce-curvas', F, { pal: 'verde-plano', hold: 6.2, que: 'Doce semanas dibujan la misma curva; en una el setter se va a mitad de camino y la línea se viene abajo', tit: 'Once iguales.|Una *no', nota: 'acá se|fue Nico' }, (g, t, p) => {
      const k = va(t, 0.15, 1.9, 'trayecto'), z = va(t, 2.95, 0.95, 'viaje'), otros = 1 - 0.75 * va(t, 2.3, 0.4, 'sua')
      const linea = (V, x, y, w, h) => curva(V.map((v, j) => [x + w * j / 7, y - h * v]), 10), uno = (V, x, y, w, h, lw) => { g.trazo([[x, y - h], [x, y], [x + w, y]], { lw: 6 }); const L = linea(V, x, y, w, h), q = punto(L, max(0.001, k)), s = mix(46, 122, cl((lw - 13) / 19)), cx = x + w * 4 / 7, cy = y - h * V[4], solo = V === BAJA && q[0] > cx; g.trazo(L, { k, lw, c: 'tema' }); if (solo) { g.poli(pRect(cx - s / 2, cy - s / 2, s, s), g.P.bg); g.setter(cx, cy, s, { vacio: true }) } else g.setter(q[0], q[1], s) }
      const lugar = i => [90 + (i % 3) * 312, 760 + floor(i / 3) * 280, 270, 220]
      if (z < 1) g.en(0, 0, { o: otros * (1 - cl(z * 2.2)) }, () => { for (let i = 0; i < 12; i++) if (i !== RARO) uno(SUBE, ...lugar(i), 13) })
      const L = lugar(RARO), D = [90, 1560, 900, 980].map((v, i) => mix(L[i], v, z)); if (z > 0.6) g.trazo(linea(SUBE, ...D), { lw: 9, c: g.P.mu, dash: [26, 24], k0: 0.56, k: mix(0.56, 1, va(t, 3.75, 0.6, 'sua')) }); uno(BAJA, ...D, mix(13, 32, z))
      g.rotulo(p.nota, 150, 800, [530, 1010], { t0: 4.55, a: 'i', s: 84 }); g.titular(p.tit, 90, 250, { t0: 2, clave: 3.75, s: 140 })
    }) }

  // ── 9 · el tiempo baja; entre lo que entró y lo que atendiste se abre un hueco que se llena de fichas huecas
  { const IZ = curva([[380, 560], [392, 900], [372, 1300], [384, 1700], [376, 2000]], 12), DE = curva([[380, 560], [470, 760], [690, 1060], [800, 1360], [985, 1700], [1030, 2000]], 12), xEn = (P, y) => { let i = 1; while (i < P.length - 1 && P[i][1] < y) i++; const a = P[i - 1], b = P[i]; return mix(a[0], b[0], cl((y - a[1]) / (b[1] - a[1]))) }
    const H = []; for (let f = 0, y = 1890; y > 690; y -= 70, f++) { const a = xEn(IZ, y) + 48, b = xEn(DE, y) - 50, n = floor((b - a) / 80) + 1; if (b < a) continue; for (let j = 0; j < n; j++) H.push([n > 1 ? a + (b - a) * j / (n - 1) : (a + b) / 2, y]) }
    pieza('x-dato-entre-lineas', F, { pal: 'rojo-plano', hold: 6.4, que: 'Dos líneas se separan hacia abajo y el hueco se llena de fichas que caen y quedan huecas', a: 'lo que|entró', b: 'lo que|atendiste', tit: 'Esto es lo|que *falta' }, (g, t, p) => {
      const n = H.length, hueca = g.sprite('dat-hueca', 90, 90, () => g.ficha(45, 45, 33, { e: 'perdida' }))
      H.forEach(([x, y], i) => { const T0 = 1.55 + 2.5 * (1 - (1 - i / n) ** 1.5), u = t - T0; if (u < 0) return; const T = cae(y - 590), k = u / T; if (k < 1) return g.ficha(mix(384, x, k * k), 590 + (y - 590) * k * k, 33 * min(1, 0.5 + k)); u - T < 0.12 ? g.ficha(x, y, 33, { e: 'espera', k: 0.5 }) : g.pega(hueca, x - 45, y - 45) })
      g.trazo(IZ, { t0: -0.35, d: 1.5, curva: 'trayecto', lw: 15 }); g.trazo(DE, { t0: -0.35, d: 1.5, curva: 'trayecto', lw: 15, c: 'tema' })
      g.rotulo(p.a, 720, 720, [xEn(DE, 800) + 14, 800], { t0: 0.9, a: 'i', s: 74 }); g.rotulo(p.b, 312, 1010, [xEn(IZ, 1010) - 14, 1010], { t0: 1.15, a: 'd', s: 66 })
      g.titular(p.tit, 90, 240, { t0: 3.9, clave: 4.5 })
    }) }

  // ── 10 · los mismos sesenta cuadraditos, tres veces: por día y por setter no se nota nada; por hora aparece el pozo
  { const N = 60, HORA = [15, 17, 1, 14, 13], PAR = [12, 12, 12, 12, 12], arma = (C, s) => { const Z = mezcla(N, s), o = []; let q = 0; C.forEach((n, c) => { for (let j = 0; j < n; j++) o[Z[q++]] = [160 + c * 190 + (j % 2 ? 41 : -41), 1360 - 42 - floor(j / 2) * 82] }); return o }, L = [arma(PAR, 1), arma([12, 11, 13, 12, 12], 2), arma(HORA, 3)], T = [1.45, 3]
    pieza('x-dato-tres-cortes', F, { pal: 'petroleo-plano', hold: 6.6, que: 'Las mismas respuestas agrupadas por día, por setter y por hora: recién ahí aparece el pozo', tit: ['Por día', 'Por setter', 'Por *hora'], dia: ['lun', 'mar', 'mié', 'jue', 'vie'], quien: ['Sofi', 'Mati', 'Lu', 'Nico', 'Vale'], hora: ['9:00', '11:00', '13:00', '15:00', '17:00'] }, (g, t, p) => {
      const f = t < T[0] ? 0 : t < T[1] ? 1 : 2, sp = g.sprite('dat-cuadro', 96, 96, () => g.forma(pRect(12, 12, 72, 72), 'tema', { lw: 5, fija: true }))
      for (let i = 0; i < N; i++) { const e = va(t, -0.35 + rnd(i, 4) * 0.35, 0.3, 'out'); let q = [L[0][i][0], L[0][i][1]], al = 0; T.forEach((a, j) => { const k = va(t, a + rnd(i, 6 + j) * 0.3, 0.7, 'viaje'); q = [mix(q[0], L[j + 1][i][0], k), mix(q[1], L[j + 1][i][1], k)]; al += sin(k * PI) * 70 * rnd(i, 9 + j) }); g.pega(sp, q[0] - 48, q[1] - 48 - al, e) }
      g.trazo([[60, 1360], [1020, 1360]], { lw: 8 })
      const R = [p.dia, p.quien, p.hora][f], T0 = f ? T[f - 1] + 0.35 : -1; if (t > T0) R.forEach((s, i) => g.txt(s, 160 + i * 190, 1424, { ...ley, s: g.entra(s, 164, 66), o: pr(t, T0, 0.2) }))
      p.tit.slice(0, 3).forEach((s, i) => { const a = i ? T[i - 1] + 0.2 : 0.05; if (t > a && (i > 1 || t < T[i] + 0.2)) g.titular(s, 90, 290, { t0: a, clave: i > 1 ? 4.15 : undefined, s: 160, lin: 1 }) })
    }) }

  // lápiz y mano puestos por la punta. La mano mira a la izquierda: r 90 sube desde el piso
  const lapiz = (g, x, y, s, r) => g.con('cartulina', () => g.objeto('lapiz', x + cos(r * G) * s / 2, y + sin(r * G) * s / 2, { s, r }))
  const mano = (g, x, y, s, r, o = {}) => { const e = s / 900, c = cos(r * G), q = sin(r * G); g.objeto('mano', x + (440 * c - 30 * q) * e, y + (440 * q + 30 * c) * e, { s, r, ...o }) }
  // tiza sobre el video: una sombra corta para que también se lea sobre un plano claro
  const apoyo = (g, fn) => V9.apoyo(g, fn)
  // valor con paradas: V = [[cuándo, dura, a dónde, curva], …]
  const sigue = (t, v, V) => V.reduce((a, [t0, d, b, c]) => t < t0 ? a : mix(a, b, va(t, t0, d, c || 'viaje')), v)

  // ── 11 · las rayitas de altura en el marco: la cámara sube a buscar la del mes que viene y no hay nada
  { const PISO = 2600, Y = 1760, X0 = 150, X1 = 570
    pieza('x-dato-marco-puerta', F, { pal: 'bordo', hold: 6.4, que: 'Rayitas de altura en el marco de una puerta: la cámara sube a buscar la próxima y están todas encimadas', tit: 'Tres meses, la|misma *altura', mes: ['enero', 'febrero', 'marzo'] }, (g, t, p) => {
      g.camara([[0, 30, 1470, 0.6], [0.3, 360, 1690, 2, 1.05, 'viaje'], [2, 360, 800, 2, 1.15, 'trayecto'], [3.4, 360, 1690, 2, 0.95, 'viaje']], (c, C) => {
        g.forma(pRect(-700, 560, 850, PISO - 560), 'tema', { som: [-40, 0], den: 0.25 }); for (const [a, b] of [[680, 1450], [1600, 2480]]) g.trazo([[-590, a], [40, a], [40, b], [-590, b], [-590, a]], { lw: 5, c: CREMA, fija: true }); g.forma(pElipse(80, 1530, 34, 34, 24), 'papel', { lw: 6 })
        for (const x of [-1000, X0]) g.forma(pRect(x, 560, x < 0 ? 300 : X1 - X0, PISO - 560), 'papel', { som: [-12, 0], den: 0.25, lw: 5 }); g.forma(pRect(-1060, 300, 1690, 260), 'papel', { som: [0, -18], den: 0.25, lw: 5 })
        for (const [x, a, b] of [[215, 620, 1180], [262, 1880, 2540], [418, 600, 1200], [470, 1840, 2560], [522, 700, 1140], [318, 760, 1090]]) g.trazo(curva([[x, a], [x + 9, mix(a, b, 0.35)], [x - 7, mix(a, b, 0.7)], [x + 3, b]], 10), { lw: 4, c: g.P.mu, fija: true })
        g.piso(PISO, { x0: -1300, x1: 1500 })
        ;[[0, 1.2, 'i', 176, 44], [-9, 2.4, 'i', 176, -46], [8, 2.5, 'd', 548, -46]].forEach(([dy, t0, a, x, ty], i) => { if (t < t0) return; g.trazo([[X0 + 14, Y + dy + i * 2], [360, Y + dy - 3], [X1 - 14, Y + dy + 2]], { t0, d: 0.35, lw: 9, sem: i })
          const s = p.mes[i], z = g.entra(s, 185, 62, { f: 'h', w: 700 }), w = V9.mide(s, { f: 'h', w: 700, s: z }); g.recorta(q => q.rect(a === 'i' ? x : x - w - 8, Y + ty - 60, (w + 16) * va(paso(t, 12), t0 + 0.3, 0.35, 'lin'), 120), () => g.txt(s, x, Y + ty, { f: 'h', w: 700, s: z, a, c: TINTA })) })
      })
      g.titular(p.tit, 540, 330, { t0: 4.3, clave: 4.85, s: 104, an: 700, a: 'c' })
    }) }

  // ── 12 · la división que casi nadie tiene escrita: dos casillas en blanco y el lápiz que se queda en la raya
  { const TA = [0.15, 0.95], CA = [1.2, 0.4], RA = [1.85, 0.42], CB = [2.5, 0.4], TB = [3, 0.75], MA = { f: 'h', w: 700 }, casa = y => [[352, y - 92], [732, y - 98], [728, y + 92], [346, y + 96], [352, y - 92]], RAYA = [[120, 962], [420, 952], [700, 958], [962, 948]]
    pieza('x-dato-fraccion', F, { pal: 'bordo-mesa', hold: 6, que: 'En una libreta se escribe una división con los dos números en blanco y el lápiz marca la raya', a: 'Llamadas agendadas', b: 'Conversaciones' }, (g, t, p) => {
      const esc = (s, y, [t0, d]) => { const z = g.entra(s, 830, 150, MA), w = V9.mide(s, { ...MA, s: z }), k = va(t, t0, d, 'lin'), x = 540 - w / 2; if (k > 0) g.recorta(c => c.rect(x - 20, y - z, (w + 50) * k, z * 2), () => g.txt(s, x, y, { ...MA, s: z, a: 'i', c: TINTA })); return [x + w * k, y + 20 + sin(k * s.length * 2.6) * 24] }
      g.camara([[0, 540, 700, 1.18], [1.2, 540, 940, 1.1, 1.3, 'viaje'], [2.7, 540, 1010, 1, 1.2, 'viaje']], () => {
        g.pliego(548, 1000, 1010, 1720, { r: -1.2, tono: 'segundo' }); g.pliego(540, 990, 1000, 1720, { r: -0.6 }, (c, w, h) => { for (let i = 0; i < 13; i++) g.trazo([[40, 215 + i * 122], [w - 40, 215 + i * 122]], { lw: 3, c: g.P.ln, fija: true }); for (let i = 0; i < 9; i++) { g.circ(90 + i * 102, 60, 17, g.P.bg, TINTA, 4); g.trazo([[90 + i * 102, 56], [90 + i * 102, -46]], { lw: 11 }) } })
        const c1 = casa(760), c2 = casa(1150), P = [[TA, esc(p.a, 560, TA)], [CA, punto(c1, va(t, ...CA, 'sua'))], [RA, punto(RAYA, va(t, ...RA, 'viaje'))], [CB, punto(c2, va(t, ...CB, 'sua'))], [TB, esc(p.b, 1360, TB)]]
        g.trazo(c1, { t0: CA[0], d: CA[1], lw: 9 }); g.trazo(c2, { t0: CB[0], d: CB[1], lw: 9 }); g.trazo(RAYA, { k: va(t, ...RA, 'viaje'), lw: 17, c: 'tinta' })
        // vuelve y repasa la raya, despacio, en la tinta de tema
        const u = 0.76 * va(t, 4.15, 0.75, 'viaje'), Q = RAYA.map(([x, y]) => [x + 4, y + 24]); if (u > 0) g.trazo(Q, { k: u, lw: 20, c: 'tema' }); P.push([[4.15, 9], punto(Q, u)])
        let q = P[0][1]; for (let i = 1; i < P.length; i++) { const [T, b] = P[i], ant = P[i - 1][0], f = ant[0] + ant[1]; if (t < f) break; const k = va(t, f, T[0] - f, 'sua'); q = [mix(q[0], b[0], k), mix(q[1], b[1], k) - sin(k * PI) * 36] }
        lapiz(g, q[0], q[1], 720, mix(52, 14, va(t, 4.15, 0.75, 'viaje')))
      }, { acerca: 0.006 })
    }) }

  // ── 13 · llueven leads sobre tres frascos: el de la noche rebalsa
  { const X = [196, 540, 884], PISO = 1370, R = 23, AL = 41, BOCA = 700, S = [], desp = k => { const f = floor(k / 9), r = k % 9; return r < 5 ? [(r - 2) * 47, PISO - 28 - f * 2 * AL] : [(r - 6.5) * 47, PISO - 28 - (f * 2 + 1) * AL] }
    ;[[9, 2.9], [3, 2.8], [122, 5.6]].forEach(([n, d], j) => { for (let i = 0; i < n; i++) { const f = i >= 72, q = f ? [(rnd(i, 4) - 0.5) * 60, BOCA - 10] : desp(i); S.push({ j, i, x: X[j] + q[0], y: q[1], t0: -0.75 + d * (j === 2 ? (i / n) ** 0.8 : i / n), f, lado: i % 2 ? 1 : -1 }) } })
    pieza('x-dato-lluvia', F, { pal: 'noche', hold: 5.6, que: 'Llueven fichas sobre tres frascos, uno por franja del día; el de la noche rebalsa', a: 'mañana', b: 'tarde', c: 'noche' }, (g, t, p) => {
      for (const s of S) { const u = t - s.t0, T = cae(s.y + 60); if (u < 0) continue
        if (u < T) { const y = -60 + GR * u * u, v = min(150, u * 190); g.trazo([[s.x, y - 34 - v], [s.x, y - 34]], { lw: 7, fija: true }); g.ficha(s.x, y, R); continue }
        if (!s.f) { g.ficha(s.x, s.y, R); continue } const w = u - T; if (w < 1.1) g.ficha(s.x + s.lado * (150 * min(1, w / 0.3) + 20 * max(0, w - 0.3)), s.y - 30 * sin(min(1, w / 0.3) * PI) + (w > 0.3 ? GR * (w - 0.3) ** 2 : 0), R) }
      X.forEach((x, j) => { g.trazo([[x - 138, BOCA], [x - 122, BOCA + 26], [x - 122, PISO - 14], [x - 104, PISO], [x + 104, PISO], [x + 122, PISO - 14], [x + 122, BOCA + 26], [x + 138, BOCA]], { t0: -0.6 + j * 0.05, d: 0.6, lw: 12, sem: j })
        const s = [p.a, p.b, p.c][j]; j < 2 ? g.tiza(s, x, 1462, { t0: 0.25 + j * 0.25, s: 92, an: 270, f: 'n', seca: true }) : g.tiza(s, x, 1462, { t0: 3.1, s: 150, an: 270, cada: 0.07 }) })
    }) }

  // ── 14 · primero la curva, que sube hermosa; después los ejes; y al final, qué era lo que subía
  { const C = curva([[84, 1462], [360, 1450], [640, 1424], [830, 1330], [940, 1120], [985, 800], [1004, 460], [1010, 150]], 16), tf = 5.1
    pieza('x-dato-ejes-despues', F, { pal: 'noche', sobre: true, hold: 5.4, que: 'Una curva de tiza sube alrededor de la persona; después aparecen los ejes y qué era lo que subía', a: 'sube', b: 'la demora' }, (g, t, p) => apoyo(g, () => {
      g.trazo(C, { t0: -0.2, d: 1.55, curva: 'in2', lw: 22, tf })
      g.tiza(p.a, 90, 1170, { t0: 1.45, s: 170, a: 'i', an: 620, f: 'n', w: 800, seca: true, tf })
      g.trazo([[56, 150], [56, 1498]], { t0: 2.35, d: 0.4, lw: 12, tf }); g.trazo([[56, 1498], [1020, 1498]], { t0: 2.7, d: 0.4, lw: 12, tf })
      g.tiza(p.b, 90, 1318, { t0: 3.45, s: 190, a: 'i', an: 640, cada: 0.075, tf })
    })) }

  // ── 15 · a la izquierda, los leads llegan hasta el hombro; a la derecha, tus horas se van del cuadro
  pieza('x-dato-dos-costados', F, { pal: 'noche', sobre: true, hold: 5, que: 'Una pila corta de fichas de un lado; del otro, una columna de horas que se va por arriba', a: 'leads', b: 'horas', c: 'tuyas' }, (g, t, p) => apoyo(g, () => {
    const tf = 4.7, X = 968, top = 1490 - 1560 * va(paso(t, 24), 0.5, 2.3, 'trayecto'), sale = va(t, tf, 0.25, 'in2')
    g.en(0, 0, { o: 1 - sale }, () => {
      for (let i = 0; i < 4; i++) { const u = t + 0.1 - i * 0.3, y = 1426 - i * 118, k = pr(u, 0, 0.2, 'in2'); if (u > 0) g.ficha(118, y - (1 - k) * 160, 56, { o: min(1, u * 9), sem: i }) }
      if (top < 1470) { g.trama([[X - 62, top], [X + 62, top], [X + 62, 1490], [X - 62, 1490]], { rayas: true, den: 0.35 }); g.trazo([[X - 62, 1490], [X - 62, top], [X + 62, top], [X + 62, 1490]], { lw: 13 }); for (let y = 1490 - 174; y > top + 20; y -= 174) g.trazo([[X - 62, y], [X + 62, y]], { lw: 10, sem: y }) }
      for (const x of [118, X]) g.trazo([[x - 86, 1494], [x + 86, 1494]], { t0: -0.2, d: 0.4, lw: 14 })
    })
    g.tiza(p.a, 226, 1436, { t0: 1.15, s: 120, a: 'i', an: 300, f: 'n', w: 800, seca: true, tf })
    g.tiza(p.b, 872, 1290, { t0: 2.55, s: 120, a: 'd', an: 380, f: 'n', w: 800, seca: true, tf }); g.tiza(p.c, 878, 1424, { t0: 2.95, s: 190, a: 'd', an: 380, cada: 0.08, tf })
  }))

  // ── 16 · una polvareda de puntos; la palma borra casi todo y el que queda ya estaba: se repasa hasta ser el play de un reel
  { const P = V9.campo(74, { x0: 70, y0: 1120, w: 940, h: 380, min: 9, max: 20 }), Q = [806, 1300], libres = P.filter(q => hypot(q[0] - Q[0], q[1] - Q[1]) > 60), MARCO = V9.pRedondo(Q[0] - 118, Q[1] - 186, 236, 372, 46), VU = [...MARCO, MARCO[0]], PLAY = [[-50, -74], [84, 0], [-50, 74]]
    pieza('x-dato-un-punto', F, { pal: 'noche', sobre: true, hold: 5.4, que: 'Una nube de puntos de tiza en el pecho se borra en dos pasadas y queda uno, que ya estaba', a: 'tu mejor', b: 'reel' }, (g, t, p) => apoyo(g, () => {
      const tf = 5.1, m1 = va(t, 1, 0.6, 'sua'), m2 = va(t, 1.7, 0.6, 'sua'), x1 = mix(-120, 1200, m1), x2 = mix(1200, -120, m2), pu = g.sprite('dat-punto', 60, 60, () => g.con('tiza', () => g.forma(pElipse(30, 30, 20, 20, 16), 'tinta', { lw: 5, fija: true })))
      for (const [x, y, r] of libres) { const k = pr(t, rnd(floor(x), 3) * 0.3 - 0.05, 0.12), ido = y < 1310 ? x < x1 : x > x2; if (k > 0 && !ido) g.en(x, y, { s: r / 20 * k }, () => g.pega(pu, -30, -30)) }
      // polvo que deja la palma
      const po = (Y, a, b, k) => { if (k > 0) for (let i = 0; i < 3; i++) g.linea([[a, Y + i * 4], [b, Y + 6 - i * 5]], `rgba(228,223,211,${0.05 * (1 - va(t, 2.3, 1, 'sua')) * (t < tf ? 1 : 0)})`, 190 - i * 52) }
      g.c.save(); g.c.shadowColor = 'transparent'; po(1215, 30, min(1050, x1), m1); po(1400, 1050, max(30, x2), m2); g.c.restore()
      const pasa = 2.55, k = va(paso(t, 12), pasa + 0.8, 0.45, 'sua'); if (t < tf + 0.15) k > 0 ? g.dib(Q[0], Q[1], { s: mix(0.3, 1, k) }, () => g.forma(PLAY, 'tinta', { lw: 6 })) : g.circ(Q[0], Q[1], 16, g.P.tx); g.trazo(VU, { t0: pasa, d: 0.9, lw: 17, tf })
      if (m1 > 0 && m1 < 1) mano(g, x1 - 50, 1200, 520, 14, { espejo: false }); if (m2 > 0 && m2 < 1) mano(g, x2 - 50, 1390, 520, 14)
      g.tiza(p.a, 90, 1195, { t0: 3.3, s: 128, a: 'i', an: 560, f: 'n', w: 800, seca: true, tf }); g.tiza(p.b, 90, 1370, { t0: 3.6, s: 290, a: 'i', an: 540, cada: 0.1, tf })
    })) }

  // ── 17 · la porción más grande de la torta no dice de qué es, ni de un lado ni del otro
  { const gajo = (a, b, r) => [[0, 0], ...pElipse(0, 0, r, r, 22, a * G, b * G)]
    pieza('x-dato-porcion-muda', F, { pal: 'azul', sobre: true, hold: 5.4, que: 'Una mano saca la porción más grande de una torta de papel, la da vuelta y no dice nada', a: 'reels', b: 'anuncios', tit: 'ni idea' }, (g, t, p) => {
      const tf = 5.1, R = 248, CX = 326, CY = 1332, t8 = paso(t, 12), k = va(t8, 1.3, 0.55, 'viaje'), gi = va(t8, 2.35, 0.5, 'sua'), esc = cos(gi * PI)
      ;[[92, 190, 'tema', p.a, 141, CREMA], [190, 278, 'claro', p.b, 234, TINTA]].forEach(([a, b, tono, s, m, c], i) => g.recorte(CX, CY, { t0: i * 0.13, tf }, () => { g.forma(gajo(a, b, R), tono); g.txt(s, cos(m * G) * R * 0.55 - 16 * i, sin(m * G) * R * 0.5, { ...ley, s: g.entra(s, i ? 192 : 206, 84), c }) }))
      const x = CX + 8 + k * 250, y = CY - 6 - sin(k * PI) * 30, mx = va(t8, 0.85, 0.4, 'borde'), fuera = va(t8, 3.05, 0.35, 'in2'), hx = mix(1250, x + 205, mx) + fuera * 500, q = pose(t, 0.26, 'corta', tf)
      const parte = capa => { if (mx > 0 && fuera < 1 && t < tf) g.con('cartulina', () => g.objeto('mano', hx + 150, y + 34, { s: 500, r: 6, agarra: true, capa })) }
      parte('atras'); if (q) g.con('cartulina', () => g.dib(x, y, { s: q.s, r: q.r }, c => { c.translate(100, 0); c.scale(abs(esc) < 0.08 ? 0.08 : esc, 1); c.translate(-100, 0); const G0 = gajo(-82, 92, R); g.forma(G0, esc < 0 ? 'segundo' : 'papel'); if (esc < 0) g.trama(G0, { rayas: true, den: 0.3, c: 'tema' }) })); parte('delante') // atrás, rayas: nadie anotó de dónde vinieron
      g.tira(p.tit, 540, 232, { t0: 3.2, tf, s: 130 })
    }) }

  // ── 18 · una regla de poco a mucho; la mano prueba de los dos lados y deja el marcador afuera
  pieza('x-dato-marcador', F, { pal: 'petroleo', sobre: true, hold: 5.4, que: 'Una mano corre el marcador por una regla sin números y, como no sabe, lo deja afuera', a: 'poco', b: 'mucho', tit: '¿tu tasa de agenda?' }, (g, t, p) => {
    const tf = 5.1, x = sigue(t, 440, [[0.95, 0.4, 700, 'sua'], [1.55, 0.55, 190, 'sua'], [2.3, 0.35, 470, 'sua'], [2.95, 0.6, 962, 'viaje']]), cae1 = va(t, 3.45, 0.2, 'in2'), y = 1322 + 34 * cae1, hy = mix(900, 0, va(t, 0.45, 0.4, 'borde')) + 900 * va(t, 3.75, 0.4, 'in2')
    g.recorte(470, 1200, { t0: 0, tf, r: -1 }, () => { g.forma(pRect(-405, -95, 810, 190), 'papel'); for (let i = 0; i < 17; i++) g.trazo([[-368 + i * 46, 95], [-368 + i * 46, i % 4 ? 58 : 30]], { lw: 7, fija: true }); g.txt(p.a, -372, -34, { ...ley, s: 78, a: 'i' }); g.txt(p.b, 372, -34, { ...ley, s: 78, a: 'd' }) })
    g.recorte(x, y, { t0: 0.25, tf, r: 24 * cae1 }, () => g.forma([[0, -46], [58, 26], [58, 104], [-58, 104], [-58, 26]], 'tema'))
    if (t < tf) g.con('cartulina', () => mano(g, x, y + 76 + hy, 480, 80))
    g.tira(p.tit, 540, 232, { t0: 2.95, tf, s: 100 })
  })

  // ── 19 · el gráfico que te muestran estaba doblado
  { const AN = 430, AL = 400, CY = 1296
    pieza('x-dato-doblado', F, { pal: 'rojo', sobre: true, hold: 5.4, que: 'Un gráfico de papel que sube; una mano despliega lo que estaba doblado atrás y la línea se viene abajo', tit: 'te muestran hasta acá' }, (g, t, p) => {
      const tf = 5.1, q = pose(t, 0, 'larga', tf), k = va(paso(t, 12), 2.35, 0.75, 'sua'), e = -cos(k * PI), d = 34 * sin(k * PI), bx = AN * e, mx = va(t, 1.85, 0.4, 'borde'), fu = va(t, 3.35, 0.35, 'in2')
      const LA = curva([[-AN + 50, 120], [-300, 70], [-220, 84], [-120, -20], [-60, -90], [0, -140]], 10), LB = curva([[0, -140], [70, -150], [140, -60], [200, 40], [280, 70], [AN - 40, 150]], 10)
      const hoja = () => { g.forma([[0, -AL / 2], [bx, -AL / 2 - d], [bx, AL / 2 + d], [0, AL / 2]], e < 0 ? 'segundo' : 'papel', { fija: true }); if (e > 0.12) g.en(0, 0, { sx: e }, () => { g.trazo([[0, 160], [AN - 40, 160]], { lw: 7, fija: true, c: 'tinta' }); g.trazo(LB, { lw: 24, c: g.tono('tema'), fija: true }) }) }
      const pinza = capa => { if (mx > 0 && fu < 1 && t < tf) g.con('cartulina', () => g.objeto('mano', 540 + max(30, bx) + 172 + (1 - mx) * 700 + fu * 600, CY + 60, { s: 480, r: 8, agarra: true, capa })) }
      if (q) { pinza('atras'); g.con('cartulina', () => g.dib(540, CY, { s: q.s }, () => { if (e < 0) { if (t > 2.3) hoja() } else hoja(); g.forma([[-AN, -AL / 2], [0, -AL / 2], [0, AL / 2], [-AN, AL / 2]], 'papel'); g.trazo([[-AN + 50, -150], [-AN + 50, 160], [0, 160]], { lw: 7, fija: true, c: 'tinta' }); g.trazo(LA, { t0: 0.35, d: 0.9, curva: 'trayecto', lw: 24, c: g.tono('tema') }) })); pinza('delante') }
      g.tira(p.tit, 540, 232, { t0: 1.1, tf, s: 100 })
    }) }

  // ── 20 · una sola jarra sin rayitas: cambia lo que mide, el dedo busca contra qué leerlo y no encuentra. Al final alguien dibuja las rayas
  { const X = 440, CY = 1306, T = [0.12, 1.3, 2.25], N = [0.84, 0.5, 0.2], RA = [[0.34, 210, 3.72], [0.57, 130, 4.12], [0.8, 130, 4.4]], tf = 5.6, yN = n => 178 - 356 * n, bor = y => mix(192, 170, (y + 190) / 380)
    pieza('x-dato-sin-rayas', F, { pal: 'petroleo', sobre: true, hold: 5.9, que: 'Una jarra sin medidas: el nivel cambia, el dedo no tiene contra qué leerlo, y un lápiz dibuja las primeras rayas', n: ['conversaciones', 'citas', 'cierres'], fin: 'la primera raya' }, (g, t, p) => {
      const v = paso(t, 12), i = max(0, T.findLastIndex(a => t >= a)), n = sigue(v, N[0], [[T[1], 0.5, N[1], 'sua'], [T[2], 0.5, N[2], 'sua']]), mueve = max(0, 1 - (t - T[i]) / 1.1), ola = (t > T[1] ? 20 : 12) * mueve * mueve, y = yN(n)
      g.recorte(X, CY, { t0: 0, tf, r: -1.5 }, () => {
        g.calada([[-150, -130], [-262, -120], [-300, -60], [-296, 50], [-244, 110], [-150, 118]], [[[-150, -72], [-224, -66], [-242, -34], [-238, 28], [-212, 56], [-150, 60]]], 'segundo')
        g.forma([[-200, -208], [176, -208], [248, -232], [204, -138], [178, 208], [-178, 208]], 'papel', { sem: 3 })
        const A = Array.from({ length: 15 }, (_, j) => { const f = j / 14; return [mix(-bor(y) + 6, bor(y) - 4, f), y + ola * sin(f * 5.2 + v * 13)] }); g.forma([...A, [158, 184], [-160, 184]], 'tema', { sombra: false, fija: true })
        RA.forEach(([m, w, a], j) => g.trazo([[bor(yN(m)) - w, yN(m) + 2], [bor(yN(m)) - 8, yN(m) - 2]], { k: va(t, a, 0.2, 'sua'), lw: j ? 17 : 25, c: 'tinta', fija: true })) })
      // el dedo va atrás del nivel, sube y baja buscando una marca
      const hy = sigue(t, N[0], [[T[1] + 0.22, 0.45, N[1], 'sua'], [T[2] + 0.22, 0.45, N[2], 'sua']]), busca = 34 * sin((t - 0.8) * 7) * (t > 0.8 && t < 3.05 ? 1 : 0), e = va(t, 0.35, 0.4, 'borde') - va(t, 3.02, 0.34, 'in2')
      if (e > 0) g.con('cartulina', () => mano(g, X + bor(yN(hy)) + 22 + 620 * (1 - e), CY + yN(hy) + busca, 470, 8))
      g.tira(t < 3.75 ? p.n[i] || '' : p.fin, 540, 232, { t0: t < 3.75 ? T[i] : 3.75, tf, s: 118 })
      // el lápiz: una raya larga y dos cortas, de abajo para arriba
      const L = RA.map(([m, w, a]) => [X + bor(yN(m)) - mix(w, 8, va(t, a, 0.2, 'sua')), CY + yN(m), a]), j = max(0, RA.findLastIndex(q => t >= q[2] - 0.18)), z = j ? va(t, RA[j][2] - 0.18, 0.18, 'sua') : 1, a = L[max(0, j - 1)], b = L[j], fu = 1 - va(t, 3.3, 0.36, 'borde') + va(t, 4.72, 0.35, 'in2')
      if (t > 3.3 && fu < 1) lapiz(g, mix(a[0], b[0], z) + 560 * fu, mix(a[1], b[1], z) + 620 * fu, 560, 40)
    }) }
}
