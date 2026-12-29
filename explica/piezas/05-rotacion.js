// 05 · La rotación: el setter que llega, aprende y se va, y lo que hay que rehacer cada vez. Tinta verde (equipo)
{ const { pieza, pr, va, mix, cl, rnd, paso, TAU, TINTA, CREMA, pRect: RE, pElipse: EL, pCapsula: CAP, pSuave: SU } = V9, { sin, cos, abs, max, min, floor, sign, PI } = Math, G = PI / 180
  V9.familia('rotacion', 'La rotación', 'El setter que llega, aprende y se va, y lo que hay que rehacer cada vez')
  const F = 'rotacion', PASOS = ['camina', 'camina2', 'camina3', 'camina4']
  // figura partida en la cintura: abajo las piernas caminan, arriba los brazos hacen otra cosa (cargar, empujar)
  const carga = (g, x, y, al, o = {}, brazos = 'carga', anda = true) => { const c0 = y - al * 0.362, q = { ...o, lleva: null }; let f; g.recorta(c => c.rect(-5000, c0, 12000, 4000), () => g.figura(x, y, al, { ...q, pose: anda ? PASOS[floor(g.t * 9) % 4] : 'parado' })); g.recorta(c => c.rect(-5000, c0 - 4000, 12000, 4000), () => { f = g.figura(x, y, al, { ...q, pose: brazos }) }); return f }

  // ── Lámina ──
  V9.nuevo('05-caballo', { w: 320, h: 330, p: { montura: [-14, -62] }, dib(g, o) { const T = o.tono || 'segundo', q = { lw: 5, sombra: false }
    for (const [a, b, c] of [[[66, 20], [122, 58], [96, 108]], [[-84, 22], [-118, 74], [-156, 104]], [[44, 26], [74, 92], [50, 140]], [[-70, 26], [-64, 92], [-98, 138]]]) { g.forma(CAP(a, b, 22, 15), T, q); g.forma(CAP(b, c, 15, 11), T, q) }
    g.forma(SU([[-118, -34], [-150, -30], [-172, 10], [-166, 60], [-148, 30], [-120, 4]], 5), 'oscuro', q)
    g.forma(SU([[-122, 6], [-120, -40], [-80, -62], [-20, -50], [30, -60], [66, -118], [98, -166], [116, -190], [126, -160], [164, -122], [176, -96], [158, -80], [118, -94], [104, -56], [106, -6], [76, 40], [0, 52], [-84, 44]], 5), T, { som: [-14, -18], lw: 6 })
    g.forma(SU([[84, -160], [104, -176], [84, -110], [46, -46], [26, -58], [54, -110]], 5), 'oscuro', q); g.forma([[-58, -60], [30, -62], [40, -4], [-54, -2]], 'papel', q) } })
  { const X = 540, R = 292, YT = 420, YP = 940, T = 1.5, PISO = 2160
    const giro = t => { const w = TAU / T, w2 = TAU / 2.5, u = cl(t - 3); return w * min(t, 3) + w * u + (w2 - w) * u * u / 2 + w2 * max(0, t - 4) }
    pieza('x-rota-calesita', F, { pal: 'verde', hold: 6.2, que: 'En el mismo caballo cambia el setter en cada vuelta; la cámara baja al eje y el que empuja sos vos', n: ['Mati', 'Sofi', 'Juli', 'Nico', 'Cami'], tit: 'El que empuja|sos *vos' }, (g, t, p) => {
      const a0 = PI / 2 + TAU * 0.13 - giro(t), vuelta = max(0, floor((-PI / 2 - a0) / TAU + 1))
      g.camara([[0, X, 565, 1.28], [2.75, X, 1600, 1.1, 1.6, 'mesa']], () => {
        // el pozo en corte y el eje
        g.forma(RE(150, 1190, 780, PISO - 1190), 'papel', { som: [-60, 40], den: 0.2, lw: 5 })
        for (const x of [-420, 930]) g.forma(RE(x, 1190, 570, 1400), 'segundo', { rayas: 0.2 })
        const b = a0 + 1.5, s = sin(b), punta = X + 300 * cos(b), manos = PISO - 772 * 0.76, eje = () => { g.forma(RE(X - 34, 1190, 68, PISO - 1190), 'oscuro', { som: [-16, 0], lw: 5 }); g.forma(RE(X - 60, manos - 46, 120, 92), 'tema', { lw: 5 }) }
        const vos = () => { g.forma([[X, manos - 17], [punta, manos - 17 + s * 26], [punta, manos + 17 + s * 26], [X, manos + 17]], 'claro', { lw: 5 }); g.en(punta, s * 26, { sx: (s < 0 ? -1 : 1) * max(0.1, abs(s)) }, () => carga(g, -205, PISO, 760, { rol: 'vos' })) }
        if (s < 0) { vos(); eje() } else { eje(); vos() }
        g.forma(RE(-420, PISO, 2000, 420), 'segundo', { rayas: 0.2 })
        // la calesita
        const caballos = [0, 1, 2, 3].map(i => { const a = a0 + i * TAU / 4; return { i, x: X + R * cos(a), z: sin(a), y: 770 + 34 * sin(a * 2 + i * 1.7) + 26 * sin(a) } }).sort((m, n) => m.z - n.z)
        const cab = q => { g.trazo([[q.x, YT], [q.x, YP]], { lw: 9, fija: true }); g.en(q.x, q.y, { sx: (q.z < 0 ? -1 : 1) * max(0.12, abs(q.z)), s: 1 + 0.14 * q.z }, () => { const o = g.objeto('05-caballo', 0, 0, { s: 270, tono: q.i ? 'segundo' : 'tema' }); if (!q.i) { g.setter(-8, o.p.montura[1] - 70, 138); if (q.z > 0) g.txt(p.n[vuelta % p.n.length], -8, o.p.montura[1] - 70, { s: g.entra(p.n[vuelta % p.n.length], 122, 56), f: 'n', w: 700, c: CREMA }) } }) }
        g.forma(RE(150, YT, 780, YP - YT), 'papel', { sin: true })
        caballos.filter(q => q.z < 0).forEach(cab); g.forma(RE(X - 92, YT, 184, YP - YT), 'claro', { som: [-30, 0] })
        for (let i = 0; i < 8; i++) { const a = a0 + i * TAU / 8; if (sin(a) > 0) g.trazo([[X + 92 * cos(a), YT + 30], [X + 92 * cos(a), YP]], { lw: 4, fija: true }) }
        caballos.filter(q => q.z >= 0).forEach(cab)
        Array.from({ length: 12 }, (_, i) => a0 + (i + 0.5) * TAU / 12).map((a, i) => [a, i]).sort((m, n) => sin(m[0]) - sin(n[0])).forEach(([a, i]) => { const h = TAU / 24, P = u => [X + 420 * cos(u), YT + 30 * sin(u)], [x0, y0] = P(a - h), [x1, y1] = P(a + h); g.forma([[X, 170], [x0, y0], ...Array.from({ length: 7 }, (_, j) => { const u = (j + 1) / 8; return [mix(x0, x1, u), mix(y0, y1, u) + 44 * sin(u * PI)] }), [x1, y1]], i % 2 ? 'tema' : 'papel', { lw: 5, sem: i }) })
        g.forma([[X - 4, 90], [X + 96, 116], [X - 4, 142]], 'tema', { lw: 5 }); g.trazo([[X - 4, 84], [X - 4, 176]], { lw: 8 })
        g.forma(RE(110, YP, 860, 44), 'tema', { som: [0, -14] }); g.forma(RE(140, YP + 44, 800, 226), 'papel', { som: [0, -26], den: 0.25 })
        g.titular(p.tit, X, YP + 100, { a: 'c', s: 84, an: 740, t0: 3.75, clave: 4.35 })
      }, { acerca: 0.003 })
    }) }

  // el perchero entero, con lo que cuelga. osc = cuánto se balancea lo colgado (radianes)
  V9.nuevo('05-perchero', { w: 800, h: 520, p: { t0: [-330, 0], t1: [330, 0] }, dib(g, o) {
    g.forma(RE(-400, -58, 800, 116), 'tema', { som: [0, -26] }); for (const x of [-350, 350]) g.forma(EL(x, 0, 17, 17, 14), 'papel', { lw: 5 })
    ;(o.tx || []).forEach((s, i) => { const x = (i - 1) * 248, T = g.P.mat === 'tiza' ? g.P.tx : TINTA; g.dib(x, 62, { r: (o.osc || 0) * (1 + i * 0.25) }, () => {
      g.trazo([[0, 0], [-46, 84]], { lw: 5 }); g.trazo([[0, 0], [46, 84]], { lw: 5 })
      const P = i === 1 ? [[-112, 132], [-46, 76], [46, 76], [112, 132], [112, 330], [-112, 330]] : RE(-112, 84, 224, i ? 280 : 340); g.forma(P, i === 1 ? 'claro' : 'papel', { som: [-14, -14], den: 0.25 })
      if (i === 2) g.forma(RE(-112, 84, 40, 280), 'oscuro', { lw: 5 }); if (i !== 1) for (let j = 0; j < (i ? 1 : 2); j++) g.trazo([[i ? -46 : -80, 290 + j * 62], [70 - j * 50, 290 + j * 62]], { lw: 7, c: g.P.mu, fija: true })
      g.txt(s, i === 2 ? 20 : 0, i === 1 ? 226 : 190, { s: g.entra(s, i === 2 ? 168 : 196, 66), f: 'n', w: 800, c: T }) })
      g.forma(CAP([x, 20], [x, 70], 13, 13), 'tinta', { lw: 4 }) }) } })
  pieza('x-rota-perchero', F, { pal: 'verde', hold: 5.4, que: 'El setter descuelga el perchero entero, con el guion, los precios y las objeciones; en la pared quedan los agujeros', cosas: ['guion', 'precios', 'pautas'], tit: 'Se llevó el *perchero' }, (g, t, p) => {
    const Y0 = 800, PISO = 1590, AL = 900, toma = va(t, 1.42, 0.42, 'back'), anda = va(t, 2, 1.35, 'in2')
    g.camara([[0, 540, 960, 1], [2.85, 540, 900, 1.12, 1.3, 'viaje']], () => {
      g.piso(PISO)
      // la marca que queda en la pared: el rectángulo sin despintar y los dos agujeros
      if (t > 1.42) { // lo que colgaba dejó su silueta en la pintura: se ve qué falta y dónde estaba
        p.cosas.slice(0, 3).forEach((s, i) => { const x = 540 + (i - 1) * 248, y = Y0 + 62, P = (i === 1 ? [[-112, 132], [-46, 76], [46, 76], [112, 132], [112, 330], [-112, 330]] : RE(-112, 84, 224, i ? 280 : 340)).map(q => [x + q[0], y + q[1]]); g.forma(P, 'segundo', { sin: true }); g.trazo([...P, P[0]], { lw: 5, dash: [18, 16], c: g.P.mu, fija: true, sem: i }); g.txt(s, x, y + (i === 1 ? 226 : 220), { s: g.entra(s, 190, 62), f: 'n', w: 700, c: g.P.mu }) })
        g.forma(RE(140, Y0 - 58, 800, 116), 'segundo', { lw: 3.5 }); for (const x of [190, 890]) { g.forma(SU(Array.from({ length: 9 }, (_, i) => { const a = i / 9 * TAU, r = 22 + 13 * rnd(i, x); return [x + cos(a) * r, Y0 + sin(a) * r] }), 4), 'tinta', { lw: 4 }); for (const [a, l] of [[-0.7, 74], [2.2, 60], [0.9, 46]]) g.trazo([[x + cos(a) * 24, Y0 + sin(a) * 24], [x + cos(a + 0.2) * l * 0.65, Y0 + sin(a + 0.2) * l * 0.65], [x + cos(a) * l, Y0 + sin(a) * l]], { lw: 5 }) }
        for (let i = 0; i < 10; i++) { const u = t - 1.45 - rnd(i, 2) * 0.1; if (u < 0) continue; const x = (i % 2 ? 190 : 890) + (rnd(i, 4) - 0.5) * 220 * min(1, u * 1.6), y = min(PISO - 6, Y0 + 1700 * u * u); g.forma(EL(x, y, 5 + 6 * rnd(i, 5), undefined, 7), 'segundo', { lw: 3 }) } }
      const x = mix(mix(-260, 330, va(t, 0.05, 1.1, 'borde')), 1500, anda), mueve = t < 1.15 || t > 2, f = carga(g, x, PISO, AL, { rol: 'setter' }, t < 1.15 ? 'parado' : 'carga', mueve), bote = t > 2 ? abs(sin(t * 14)) * 12 : 0
      g.objeto('05-perchero', mix(540, f.mano[0] + 30, toma), mix(Y0, f.mano[1] - 10 - bote, toma), { s: 800, r: toma * -5 + (t > 2 ? sin(t * 14) * 2 : 0), tx: p.cosas, osc: t > 1.42 ? 0.2 * sin((t - 1.42) * 11) * Math.exp(-(t - 1.42) * 0.5) + (t > 2 ? 0.16 * cl((t - 2) * 3) : 0) : 0.02 * sin(t * 2.5) })
    })
    g.titular(p.tit, 90, 250, { t0: 3.15, clave: 3.85, s: 140 })
  })

  { const X = 320, PISO = 1540, H = 212, S = 186, RAYA = PISO - H * 3 - S - 8
    // cada vuelta: entra, sube tres tarimas, toca la raya, se va y la pila se pliega
    const V = [[-1, [0.35, 0.72, 1.09], 1.7], [1.95, [2.25, 2.47, 2.69], 3.1], [3.25, [3.5, 3.66, 3.82], 4.2]]
    pieza('x-rota-marca-pared', F, { pal: 'verde', hold: 5.7, que: 'Tres setters arman la misma pila desde el piso y llegan a la misma raya de la pared', n: ['Mati', 'Sofi', 'Juli'], tit: 'Siempre hasta|la misma *raya' }, (g, t, p) => {
      g.piso(PISO); g.trazo([[90, RAYA], [990, RAYA]], { lw: 9, c: 'tema' })
      const v = t < V[1][0] ? 0 : t < V[2][0] ? 1 : 2, [t0, B, fin] = V[v], cae = va(t, fin + 0.06, 0.2, 'in2'), k = B.map(b => mix(0.09, 1, va(t, b, 0.2, 'back')) * (1 - cae) + 0.09 * cae); let y = PISO
      k.forEach((q, i) => { const h = H * q, y1 = y - h; if (h > 30) for (const s of [-1, 1]) g.trazo([[X - s * 176, y - 4], [X + s * 176, y1 + 20]], { lw: 15, fija: true }); if (h > 30) g.forma(EL(X, (y + y1 + 20) / 2, 13, 13, 12), 'papel', { lw: 5 }); g.forma(RE(X - 215, y1, 430, min(34, h)), i % 2 ? 'claro' : 'tema', { lw: 5, som: [0, -8] }); y = y1 })
      const ya = V.filter(q => t > q[1][2] + 0.16).length; for (let i = 0; i < ya; i++) { const x = 600 + i * 148; g.trazo([[x - 40, RAYA - 24], [x - 40, RAYA + 24]], { lw: 9 }); g.txt(p.n[i], x + 14, RAYA - 60, { s: 62, f: 'n', w: 700, c: i === ya - 1 ? undefined : g.P.mu }) }
      V.forEach(([e, b, f], i) => { if (t < e || t > f + 0.7) return; const w = max(0, t - f), kx = va(t, f, 0.6, 'in2'), x = mix(-160, X, va(t, e, 0.3, 'borde')) + kx * 1150, y1 = (i === v && w < 0.06 ? y : PISO - 3 * H) - S / 2; g.setter(x, min(w ? PISO - 3 * H - S / 2 + 2300 * w * w : y1, PISO - S / 2), S, { r: kx * 60 }) })
      g.titular(p.tit, 90, 220, { t0: 2.75, clave: 4.05, s: 122 })
    }) }

  // ── Plano ──
  { const N = 4, W0 = 170, X0 = 84, YB = 1150, YA = 720, TT = [[0.05, 1.35], [1.8, 2.6], [2.8, 3.3], [3.42, 3.8]], dientes = n => { const o = [[X0, YB]]; for (let i = 0; i < n; i++) o.push([X0 + (i + 1) * W0, YA], [X0 + (i + 1) * W0, YB]); return o }
    pieza('x-rota-serrucho', F, { pal: 'verde-plano', hold: 6, que: 'La línea sube mientras aprende y cae cuando se va; cuatro veces, y el dibujo es un serrucho', a: 'aprende', b: 'se va' }, (g, t, p) => {
      const corta = max(0, t - 4.55), va2 = corta ? 40 * sin(min(corta, 1.2) / 1.2 * TAU) : 0
      g.camara([[0, 260, 840, 2.05], [1.55, 540, 960, 1, 1.9, 'viaje']], () => g.en(va2, va2 * -0.05, {}, () => {
        const X1 = X0 + N * W0, m = va(t, 3.98, 0.4, 'abre')
        if (m > 0) { g.recorta(c => c.rect(X0 - 20, 0, (X1 + 40 - X0) * m, 1920), () => g.forma([...dientes(N), [X1 + 20, YB + 210], [X0, YB + 96]], 'segundo', { sin: true })); g.trazo([[X0, YB], [X0, YB + 96], [X1 + 20, YB + 210]], { k: m, lw: 12, c: 'tinta' }); g.en((1 - va(t, 4.12, 0.36, 'borde')) * 500, 0, {}, () => g.calada(SU([[0, -56], [90, -66], [196, -118], [222, -88], [178, -20], [168, 70], [178, 170], [228, 246], [206, 280], [110, 268], [4, 226], [-8, 90]].map(q => [X1 + q[0], YB + q[1]]), 6), [SU([[52, 14], [108, 6], [120, 60], [120, 150], [112, 206], [56, 192], [46, 100]].map(q => [X1 + q[0], YB + q[1]]), 6)], 'tema')) }
        TT.forEach(([a, b], i) => { if (t < a) return; const x0 = X0 + i * W0, k = va(t, a, b - a, i ? 'sua' : 'trayecto'), c = va(t, b + 0.1, 0.09, 'in2'), P = [mix(x0, x0 + W0, k), mix(YB, YA, k)], u = t - b - 0.1
          g.trazo([[x0, YB], P, ...(c > 0 ? [[x0 + W0, mix(YA, YB, c)]] : [])], { lw: 12, c: 'tema' })
          if (u < 0) g.setter(P[0], P[1] - 52, 84); else if (u < 0.7) g.setter(P[0] + 1500 * u * u + 120 * u, YA - 52 + 200 * u, 84, { r: u * 160 }) }) }))
      // la palabra acompaña a la línea; al final, a cada pasada del serrucho
      const i = TT.findLastIndex(q => t >= q[0]), sube = t < 4.55 ? i < 0 || t < TT[i][1] + 0.1 : (corta % 1.2) < 0.3 || (corta % 1.2) > 0.9, T = sube ? 0 : 1
      g.txt(T ? p.b : p.a, 540, 380, { s: g.entra(T ? p.b : p.a, 860, 190, { f: 'k', w: 700 }), f: 'k', w: 700, c: T ? g.P.ac : undefined })
    }) }

  // el año de arriba abajo: cada bloque es lo que duró un setter y entre bloque y bloque no hay nadie
  { const L = [205, 150, 220, 135], H = [120, 105, 125], XA = 90, WA = 400, XB = 590, WB = 400, Y0 = 560, YB = Y0 + [...L, ...H].reduce((a, b) => a + b, 0), S = [], Q = []; let y = Y0; L.forEach((h, i) => { S.push([y, h]); y += h; if (H[i]) { Q.push([y, H[i]]); y += H[i] } })
    const T = [2.95, 2.55, 2.15], SUELO = H.map((_, i) => YB - H.slice(i).reduce((a, b) => a + b, 0)) // cae primero el de más abajo
    pieza('x-rota-huecos', F, { pal: 'verde-plano', hold: 5.8, que: 'Los espacios entre un setter y el siguiente se llenan, se corren y se apilan en una torre propia', n: ['Mati', 'Sofi', 'Juli', 'Leo'], vos: 'vos', tit: 'Los huecos|los *cubrís' }, (g, t, p) => {
      const ap = 1 - 0.36 * va(t, 2.1, 0.5, 'sua'), gol = T.reduce((a, q) => a + (t > q + 0.62 && t < q + 0.78 ? sin((t - q - 0.62) / 0.16 * PI) : 0), 0)
      g.trazo([[60, YB + 6], [1020, YB + 6]], { lw: 8 })
      S.forEach(([y, h], i) => { const k = va(t, -0.12 + i * 0.36, 0.36, 'trayecto'); if (k <= 0) return; g.en(0, 0, { o: ap }, () => { g.forma(RE(XA, y, WA, h * k), 'tinta', { lw: 4, sem: i }); if (k > 0.85) g.txt(p.n[i], XA + 36, y + h / 2, { s: g.entra(p.n[i], WA - 80, 104), f: 'n', w: 700, a: 'i', c: CREMA }) }) })
      Q.forEach(([y, h], i) => { const v = va(t, 0.5 + i * 0.36, 0.3); if (v > 0) for (const x of [XA, XA + WA]) g.trazo([[x, y + 10], [x, y + h - 10]], { k: v, lw: 5, dash: [16, 14], c: g.P.mu, fija: true })
        const k = va(t, 1.6 + i * 0.12, 0.26, 'trayecto'), c = va(t, T[i], 0.34, 'viaje'), u = max(0, t - T[i] - 0.3), cae = min(SUELO[i], y + 3400 * u * u); if (k > 0) g.forma(RE(mix(XA, XB, c), cae + gol * 5, mix(WA, WB, c) * k, h), 'tema', { lw: 5, sem: i, som: c > 0.98 ? [-24, 0] : null }) })
      if (t > 3.75) { const q = V9.pose(t, 3.75, 'corta'), a = SUELO[0], z = g.entra(p.vos, WB - 90, 190, { f: 'k', w: 700 }); g.forma(RE(XB, a, WB, YB - a), 'tema', { lw: 5, som: [-24, 0], den: 0.25 }); g.dib(XB + WB / 2 - 8, (a + YB) / 2, { s: q.s }, () => g.txt(p.vos, 0, 0, { s: z, f: 'k', w: 700, c: CREMA })) }
      g.titular(p.tit, 90, 230, { t0: 2.75, clave: 4.2, s: 142 })
    }) }

  // ── Expediente ──
  // carpeta colgante con su solapa y la hoja de siempre. k: cuántos renglones van tildados
  V9.nuevo('05-colgante', { w: 900, h: 1000, p: { pie: [0, 500] }, dib(g, o) { const T = { a: 'i', c: TINTA }, x = o.sx; g.forma([[x - 170, -500], [x + 170, -500], [x + 194, -396], [450, -396], [450, 500], [-450, 500], [-450, -396], [x - 194, -396]], 'tema', { som: [-26, -20], den: 0.25 }); g.forma(RE(x - 136, -484, 272, 88), 'papel', { lw: 5 }); g.txt(o.n, x, -438, { s: g.entra(o.n, 240, 74), f: 'n', w: 800, c: TINTA })
    g.con('cartulina', () => g.forma(RE(-380, -330, 760, 830), 'papel', { fija: true })); g.txt(o.tit, -310, -196, { ...T, s: g.entra(o.tit, 620, 190, { f: 'k', w: 700 }), f: 'k', w: 700 })
    o.R.forEach((s, i) => { const y = 24 + i * 150; g.forma(RE(-310, y - 38, 76, 76), 'papel', { lw: 6 }); g.txt(s, -200, y, { ...T, s: g.entra(s, 520, 78, { f: 'n', w: 600 }), f: 'n', w: 600 }); if (o.k > i) g.trazo([[-300, y - 4], [-272, y + 26], [-216, y - 52]], { k: cl((o.k - i) * 1.4), lw: 17, pincel: true, c: 'tema' }) }) } })
  { const VT = [1.55, 2.6, 3.4], SX = [-250, 20, 250, -90], ini = [0.1, 1.85, 2.8, 9], dur = [1.3, 0.62, 0.42, 1]
    pieza('x-rota-dia-uno', F, { pal: 'verde-mesa', hold: 5.6, que: 'Cambia el nombre de la solapa y la primera hoja es siempre la misma, otra vez sin tildar', n: ['Mati', 'Sofi', 'Juli', 'Nico'], hoja: 'Día 1', R: ['Leer el guion', 'Mirar chats', 'Primer lead'], tit: 'Vuelta al|día *uno' }, (g, t, p) => {
      g.camara([[0, 540, 930, 1.03], [3.5, 540, 960, 0.97, 1.3]], () => { const cae = VT.map(v => va(t, v, 0.4, 'in2')), van = cae.reduce((a, b) => a + b, 0), PIE = 1570
        for (let i = 3; i >= 0; i--) { const d = max(0, i - van), k = i < 3 ? cae[i] : 0, f = cos(k * 118 * G), o = { s: 900, n: p.n[i], sx: SX[i], tit: p.hoja, R: p.R, k: va(t, ini[i], dur[i], 'lin') * 3 }; if (i < 3 && t > VT[i] + 0.75) continue; const baja = i < 3 ? va(t, VT[i] + 0.34, 0.4, 'in2') * 560 : 0
          g.en(540, PIE - d * 74 + baja, { sy: f, s: 1 - d * 0.045 }, () => { if (f > 0) g.objeto('05-colgante', 0, -500, o); else { g.forma(RE(-450, -900, 900, 900), 'oscuro'); g.forma(RE(SX[i] - 170, -1000, 340, 104), 'oscuro') } }) } }, { acerca: 0.004 })
      g.titular(p.tit, 90, 220, { t0: 3.85, clave: 4.35, s: 138 })
    }) }

  // aviso con tiritas para arrancar. falta: qué tiritas ya se llevaron
  V9.nuevo('05-aviso', { w: 760, h: 1060, p: { pie: [0, 530] }, dib(g, o) { const T = { c: TINTA, f: 'k', w: 700 }, n = 7, w = 760 / n; g.con('cartulina', () => { g.forma(RE(-380, -530, 760, 830), o.tono, { fija: true }); for (let i = 0; i < n; i++) if (!o.falta.includes(i)) g.dib(-380 + (i + 0.5) * w, 300, { r: (rnd(i, o.sem) - 0.5) * 0.09 }, () => { g.forma(RE(-w / 2 + 4, -4, w - 8, 230), o.tono, { fija: true, sem: i }); for (const [x, l] of [[-18, 150], [16, 110]]) g.trazo([[x, 36], [x, 36 + l]], { lw: 7, c: g.P.mu, fija: true }) }) })
    g.txt(o.a, 0, -404, { ...T, s: g.entra(o.a, 640, 150, T) }); g.txt(o.b, 0, -238, { ...T, s: g.entra(o.b, 640, 190, T), c: g.P.ac }); g.trazo([[-300, -128], [300, -128]], { lw: 8, fija: true }); g.trazo([[-105, -76], [105, -76], [105, 134], [-105, 134], [-105, -76]], { lw: 8, dash: [24, 20], fija: true }); g.txt(o.m, 0, 218, { s: g.entra(o.m, 600, 84), f: 'n', w: 700, c: TINTA }) } })
  { const TO = ['#f6eedb', '#efdfb4', '#e2ca90', '#cfb071'], TL = [1.25, 2.35, 3.1], FA = [[5], [1, 4], [0, 3, 5], [0, 1, 3, 4, 6]]
    pieza('x-rota-aviso', F, { pal: 'verde-mesa', hold: 5.4, que: 'Debajo del aviso hay otro igual, más viejo, y otro, y otro', a: 'Se busca', b: 'setter', m: ['octubre', 'julio', 'abril', 'enero'], tit: 'Otra *vez' }, (g, t, p) => {
      g.camara([[0, 540, 1000, 1.12], [2.9, 540, 960, 1, 1.4]], () => { for (let i = 3; i >= 0; i--) { const k = i < 3 ? va(t, TL[i], 0.55, 'in2') : 0; if (k >= 1) continue; const l = i < 3 ? va(t, TL[i] - 0.22, 0.24, 'sua') : 0
        g.dib(540 + [0, 14, -12, 8][i] - k * 260, 1000 - l * 26 - k * 1900, { r: ([-1.5, 2, -2.4, 1.2][i] - l * 3 - k * 22) * G, s: 1 + l * 0.045 + k * 0.2 }, () => { if (l > 0) g.poli(RE(-360, -490, 760, 1060), `rgba(38,36,24,${0.2 * l})`); g.objeto('05-aviso', 0, 0, { s: 760, a: p.a, b: p.b, m: p.m[i], tono: TO[i], falta: FA[i], sem: i }) }) } }, { acerca: 0.004 })
      g.titular(p.tit, 540, 260, { a: 'c', t0: 3.65, clave: 3.95, s: 170 })
    }) }

  { const Y = [1290, 1120, 965, 838], Z = [190, 180, 160, 116], X = [384, 392, 376, 470], TE = [-9, 1.15, 2.15, 3.05]
    pieza('x-rota-para', F, { pal: 'verde-mesa', hold: 5, que: 'En la tapa del instructivo se tacha el nombre y se escribe otro arriba, hasta que no queda lugar', tit: 'Cómo|contestamos', para: 'Para:', n: ['Bruno', 'Cami', 'Tomi', 'Vale'] }, (g, t, p) => {
      g.camara([[0, 540, 1010, 1.06], [2.6, 540, 950, 1.14, 2, 'mesa']], () => {
        g.dib(540, 980, { r: -1.6 * G }, () => { g.con('cartulina', () => { g.forma(RE(-428, -588, 890, 1220), 'segundo', { fija: true }); g.forma(RE(-440, -600, 880, 1200), 'papel', { fija: true, sem: 2 }) }); g.forma(RE(-440, -600, 74, 1200), 'tema', { lw: 5 }) })
        g.en(540, 980, { r: -1.6 * G }, c => { c.translate(-540, -980)
          p.tit.split('|').forEach((s, i, A) => g.txt(s, 220, 505 + i * 136, { s: Math.min(...A.map(q => g.entra(q, 700, 124, { f: 'k', w: 700 }))), f: 'k', w: 700, a: 'i', c: TINTA }))
          g.txt(p.para, 212, Y[0] + 6, { s: 76, f: 'n', w: 700, a: 'i', c: TINTA }); g.trazo([[212, Y[0] + 92], [900, Y[0] + 92]], { lw: 6, fija: true })
          let pun = [1180, 1500]; p.n.slice(0, 4).forEach((s, i) => { const z = g.entra(s, 880 - X[i], Z[i], { f: 'h', w: 700 }), w = V9.mide(s, { f: 'h', w: 700, s: z }), T = TE[i], d = (s.length + 1) / 13; if (t < T) return; g.escribe(s, X[i], Y[i], { t0: T, s: z, cps: 13, an: 900 }); if (t < T + d + 0.15) pun = [X[i] + w * cl((t - T) / d) + 10, Y[i] + sin(t * 40) * 14 + 20]
            if (i < 3) { const T2 = TE[i + 1] - 0.46, k = va(t, T2, 0.26, 'sua'), P = [[X[i] - 14, Y[i] + 26], [X[i] + w * 0.5, Y[i] + 2], [X[i] + w + 40, Y[i] - 18]]; if (k > 0) g.trazo(SU(P, 8, false), { k, lw: 17, pincel: true, c: 'tema' }); if (t > T2 - 0.12 && t < TE[i + 1]) pun = [mix(P[0][0], P[2][0], k), mix(P[0][1], P[2][1], k)] } })
          // el lápiz va adonde se escribe y al final se retira
          const s = va(t, TE[3] + 0.6, 0.5, 'viaje'), r = 48 * G, [a, b] = t < 0.55 ? [mix(1180, pun[0], va(t, 0.2, 0.35)), mix(1560, pun[1], va(t, 0.2, 0.35))] : pun, x = mix(a, 1230, s), y = mix(b, 1640, s); g.con('cartulina', () => g.objeto('lapiz', x + cos(r) * 330, y + sin(r) * 330, { s: 660, r: 48 })) })
      })
    }) }

  // ── Teatro ──
  const gorra = (g, x, y, S, r = 0, mira = 1) => g.dib(x, y, { s: S, r }, c => { if (mira < 0) c.scale(-1, 1); g.forma(SU([[-114, 14], [-120, -44], [-84, -104], [-10, -128], [66, -108], [108, -54], [112, 10]], 6).concat([[0, 22]]), 'claro', { som: [-22, -8], den: 0.25 }); g.forma(SU([[34, -12], [120, -20], [206, 4], [244, 34], [232, 44], [130, 26], [36, 24]], 6), 'tinta', { sombra: false }); g.trazo(SU([[-6, -126], [22, -70], [26, -6]], 8, false), { lw: 5, c: 'tinta' }); g.trazo(SU([[-10, -126], [-62, -70], [-70, 8]], 8, false), { lw: 5, c: 'tinta' }); g.forma(EL(-8, -128, 15, 9, 10), 'papel', { sombra: false }) })
  { const PISO = 1540, AL = 800, S = AL / 1000, X = 540, V = [[0, 1.0, 2.35, 'corto', 0.3], [2.75, 3.45, 4.3, 'rodete', 0.24]]
    pieza('x-rota-gorra', F, { pal: 'verde-teatro', hold: 6.4, que: 'Una persona se pone la gorra, habla, la deja donde estaba y sale; entra otra y hace lo mismo', tit: 'La gorra|se queda.|La gente *no' }, (g, t, p) => {
      let G0 = [X + 40, PISO + 14, 0]
      g.camara([[0, 540, 960, 1], [4.6, 560, 1130, 1.32, 1.4, 'viaje']], () => { g.tablas(1510)
        for (const [a, b, c, pelo, d] of V) { if (t < a || t > c + 1.5) continue; const f = g.figura(-170, PISO + 30, AL, { rol: 'setter', pelo, hace: [[a, 'camina', 650, b - a], [b, 'cansado'], [b + d, 'habla'], [c, 'cansado'], [c + d, 'camina', 900, 1]] }); const h = f.cabeza, k = va(t, b + 0.12, d, 'sua') * (1 - va(t, c + 0.08, d, 'sua')); if (k > 0) G0 = [mix(X + 40, h[0], k), mix(PISO + 14, h[1] - 32, k) - 60 * sin(k * PI) * (k < 1 ? 1 : 0), t > b + d + 0.12 && t < c ? 0.03 * sin(t * 18) : 0.1 * sin(k * PI)] }
        gorra(g, G0[0], G0[1], S * 1.02, G0[2]) })
      g.telon(); g.titular(p.tit, 156, 330, { t0: 4.45, clave: 5.25, s: 122, an: 780 })
    }) }

  { const PISO = 1590, AL = 890, GE = ['senala', 'habla', 'ofrece', 'hombros'], V = [[0.35, 0.58, 'corto'], [3.2, 0.27, 'largo'], [4.72, 0.13, 'rulos']]
    pieza('x-rota-ya-lo-dije', F, { pal: 'verde-teatro', hold: 7, que: 'Le explicás lo mismo, con los mismos gestos, a tres que se relevan; cada vez más rápido', d: ['cómo saludás', 'qué preguntás', 'cuándo agendás', 'qué anotás'], tit: 'Esto ya lo *expliqué' }, (g, t, p) => {
      g.tablas(1510); const hace = []; for (const [a, d] of V) { GE.forEach((n, i) => hace.push([a + i * d, n, 0])); hace.push([a + 4 * d, 'parado']) } hace.push([5.75, 'cansado'])
      V.forEach(([a, d, pelo], i) => { const e = i ? a - 0.62 : -1, s = a + 4 * d + 0.12; if (t < e || t > s + 0.9) return; g.figura(1300, PISO, AL, { rol: 'setter', pelo, hace: [[e, 'camina', -478, i ? 0.6 : 0.5], [a - 0.02, 'espera'], [s, 'camina', 640, 0.62]] }) })
      if (t > 5.75) g.figura(1300, PISO, AL, { rol: 'setter', pelo: 'rodete', hace: [[5.75, 'camina', -478, 0.75], [6.5, 'espera']] })
      g.figura(262, PISO, AL, { rol: 'vos', mira: 1, hace })
      g.telon()
      for (const [a, d] of V) p.d.forEach((s, i) => g.tira(s, 540, 470, { t0: a + i * d, tf: a + (i + 1) * d, s: 100, an: 800, tono: i % 2 ? 'papel' : undefined, cambia: 2 }))
      g.titular(p.tit, 156, 340, { t0: 5.45, clave: 5.95, s: 122, an: 780 })
    }) }

  { const PISO = 1590, AL = 860, B = 1210
    pieza('x-rota-otro-teatro', F, { pal: 'verde-teatro', hold: 6.4, que: 'El setter se despide, cruza el lateral y en el teatro de al lado hace lo que le enseñaste', aca: 'Tu equipo', alla: 'Otro equipo', tit: 'Lo formaste|para *otro' }, (g, t, p) => {
      const boca = (x0, tx, a, b, c) => { for (const s of [0, 1]) for (let i = 0; i < 4; i++) g.forma(RE(x0 + (s ? 976 : 0) + i * 26, -60, 34, 2100), i % 2 ? a : b, { fija: true, sombra: i === 3, sem: i }); g.forma(RE(x0 - 6, -60, 1092, 300), c, { fija: true }); for (let i = 0; i < 6; i++) g.forma([[x0 + i * 180, 238], [x0 + i * 180 + 180, 238], ...EL(x0 + i * 180 + 90, 238, 90, 44, 8, 0, PI)], i % 2 ? a : b, { fija: true, sem: i }); g.txt(tx, x0 + 540, 158, { s: g.entra(tx, 820, 124, { f: 'k', w: 700 }), f: 'k', w: 700, c: c === 'papel' ? TINTA : CREMA }) }
      g.camara([[0, 540, 960, 1], [2.05, B + 540, 960, 1, 1.65, 'paneo']], () => {
        g.tablas(1510); g.con('cartulina', () => g.forma(RE(B, -60, 1080, 1570), 'oscuro', { fija: true, sombra: false }))
        g.figura(256, PISO, AL, { rol: 'vos', hace: [[-1, 'senala'], [0.55, 'ofrece'], [1.1, 'parado'], [1.45, 'saluda'], [2.2, 'espera']] })
        g.figura(812, PISO, AL, { rol: 'setter', mira: -1, hace: [[-1, 'espera'], [0.2, 'senala'], [0.75, 'ofrece'], [1.25, 'saluda'], [2, 'camina', B + 262 - 812, 1.6], [3.65, 'senala'], [4.2, 'habla', false]] })
        g.figura(B + 834, PISO, AL, { rol: 'lead', mira: -1, pose: 'ofrece', ropa: 'claro', ficha: V9.vida(t, { llega: 2.4, espera: 1.9 }) })
        g.con('cartulina', () => { g.forma(RE(1080, -60, B - 1080, 2100), 'tinta', { fija: true, sombra: false }); boca(0, p.aca, 'claro', 'oscuro', 'oscuro'); boca(B, p.alla, 'papel', 'segundo', 'papel') })
      })
      g.titular(p.tit, 156, 440, { t0: 4.45, clave: 4.95, s: 126, an: 780 })
    }) }

  { const CI = [[0.95, 1.33], [2.0, 2.36], [2.95, 3.75]], PELO = ['corto', 'largo', 'rulos'], AL = 1040, X = 470
    pieza('x-rota-telon-tres', F, { pal: 'verde-teatro', hold: 6, que: 'El telón baja y sube tres veces: en la misma pose hay otra persona, y a la cuarta estás vos', n: ['Mati', 'Sofi', 'Juli', 'Vos'], tit: 'Hoy|contestás *vos' }, (g, t, p) => {
      const n = CI.filter(q => t >= (q[0] + q[1]) / 2 + 0.1).length, baja = CI.reduce((a, [x, y]) => max(a, va(t, x, 0.24, 'in2') * (1 - va(t, y, 0.3, 'abre'))), 0)
      g.tablas(1510)
      g.recorta(c => c.rect(0, 0, 1080, 1420), () => n < 3 ? g.figura(X, 1580, AL, { rol: 'setter', pelo: PELO[n], pose: 'escribe', banco: false }) : g.figura(X, 1730, AL, { rol: 'vos', hace: [[0, 'telefono'], [5.1, 'habla', false]], lleva: () => g.forma(V9.pRedondo(-40, -84, 74, 128, 14), 'papel', { sombra: false }) }))
      g.con('cartulina', () => { if (n < 3) { g.forma([[X + 300, 1130], [X + 420, 1130], [X + 450, 1000], [X + 330, 1000]], 'claro'); g.forma(RE(X + 170, 1122, 260, 22), 'papel') } g.forma(RE(140, 1140, 800, 48), 'papel'); g.forma(RE(176, 1186, 728, 404), 'claro', { som: [0, -30] }); g.forma(RE(290, 1280, 500, 200), 'papel'); g.txt(p.n[n], 540, 1380, { s: g.entra(p.n[n], 440, 150, { f: 'k', w: 700 }), f: 'k', w: 700, c: TINTA }) })
      if (baja > 0) g.con('cartulina', () => { for (let i = 0; i < 9; i++) { const y = mix(-80, 1560, baja) + 12 * sin(i * 2.1), w = 1080 / 9; g.forma([[i * w - 4, -80], [i * w + w + 6, -80], [i * w + w + 6, y], [i * w + w / 2, y + 18], [i * w - 4, y]], i % 2 ? 'claro' : 'papel', { fija: true, sem: i }) } })
      g.telon(); g.titular(p.tit, 156, 340, { t0: 4.35, clave: 4.75, s: 122, an: 780 })
    }) }

  // ── Noche, sobre la persona ──
  { const TN = [-1, 1.12, 2.1, 2.95], BO = [0.8, 1.8, 2.68, 3.5], GI = [-2, 3, -4, 2]
    pieza('x-rota-nombres', F, { pal: 'noche', sobre: true, hold: 4.7, que: 'Un nombre en tiza se borra a medias y encima se escribe otro, hasta que no se lee ninguno', n: ['Fran', 'Lu', 'Nico', 'Vale'] }, (g, t, p) => {
      const Y = 1290; for (const e of [1, 0.88]) g.poli(SU([[120, Y - 40], [250, Y - 132], [430, Y - 120], [600, Y - 168], [790, Y - 128], [968, Y - 92], [900, Y + 8], [980, Y + 74], [760, Y + 128], [590, Y + 118], [420, Y + 164], [230, Y + 112], [90, Y + 88], [170, Y + 20]].map(q => [540 + (q[0] - 540) * e, Y + (q[1] - Y) * e]), 8), V9.alfa(g.P.bg, 0.28)) // mancha de pizarra: apoya la tiza sobre un plano claro
      p.n.slice(0, 4).forEach((s, i) => { if (t < TN[i]) return; const k = va(t, BO[i], 0.3, 'sua'), Z = SU([[230, Y - 80], [470, Y - 96], [850, Y - 66], [800, Y - 10], [260, Y + 6], [240, Y + 52], [600, Y + 40], [860, Y + 84]].map(q => [q[0] + i * 11, q[1] + (i % 2 ? 14 : -8)]), 8, false)
        const pone = o => g.en(540, Y + [0, -14, 12, 0][i], { r: GI[i] * G, o }, () => g.tiza(s, 0, 0, { t0: TN[i], s: 300, an: 640, cada: 0.07 })); if (k < 1) g.recorta(c => c.rect(200 + 700 * k, 1000, 1200, 620), () => pone(1)); if (k > 0) { g.recorta(c => c.rect(0, 1000, 200 + 700 * k, 620), () => { pone(0.36); g.en(26, 6, { o: 0.42 }, () => pone(0.4)) }); g.en(0, 0, { o: 0.15 }, () => g.trazo(Z, { k, lw: 86, sem: i })) }
        if (k > 0 && t < BO[i] + 0.42) g.objeto('mano', 200 + 700 * k + 60, Y + 24 * sin(k * 9) + 30, { s: 560, r: 38 }) })
    }) }

  // ── Cartulina, sobre la persona ──
  { const TA = [1.15, 1.95, 2.5, 2.9]
    pieza('x-rota-credencial', F, { pal: 'verde', sobre: true, hold: 4.6, que: 'A la credencial se le arranca el nombre y abajo hay otro, y otro; el último está en blanco', cargo: 'Setter', n: ['Agus', 'Santi', 'Meli', 'Fede'] }, (g, t, p) => {
      const caja = (s, i) => { g.forma(RE(-190, -80, 380, 160), 'papel', { sem: i, fija: true, sombra: i < 9 }); if (s) g.txt(s, 0, 4, { s: g.entra(s, 330, 128, { f: 'k', w: 700 }), f: 'k', w: 700 }) }, u = TA.map(a => t - a), tir = min(1, ...u.map(v => v < 0 ? 1 : v / 0.3)), ult = t > TA[3]
      g.con('cartulina', () => { g.forma(RE(506, 1046, 68, 92), 'claro', { fija: true }); g.forma(V9.pRedondo(490, 1036, 100, 40, 14), 'tinta', { fija: true, sombra: false }) })
      g.recorte(540, 1306, { t0: 0, modo: 'seca', r: -2 + 3 * sin(tir * PI) }, () => { g.forma(V9.pRedondo(-340, -206, 680, 412, 34), 'segundo'); g.forma(V9.pRedondo(-340, -206, 680, 116, 34), 'tema', { sombra: false }); g.forma(V9.pRedondo(-60, -192, 120, 24, 12), 'tinta', { sombra: false }); g.txt(p.cargo, 0, -128, { s: g.entra(p.cargo, 560, 66), f: 'n', w: 800, c: CREMA })
        g.dib(-216, 60, {}, () => g.setter(0, 0, 184, { vacio: ult })); g.dib(124, 60, {}, () => { caja('', 9); for (let i = 3; i >= 0; i--) if (u[i] < 0) { caja(p.n[i], i); if (i && u[i - 1] < 0) continue } }) })
      u.forEach((v, i) => { if (v < 0 || v > 1) return; const k = min(1, v / 0.2); g.con('cartulina', () => g.dib(664 + 190 * k * 0.5 + 520 * v * v + 60 * v, 1366 - 40 * sin(k * PI / 2) + 1500 * max(0, v - 0.16) ** 2, { r: (-2 - 16 * k - 70 * v * v) * G }, () => { g._papel = true; caja(p.n[i], i); g._papel = false })) })
    }) }

  { const H = [[-250, -224, 420], [-170, -152, 440], [-226, -80, 460]]
    pieza('x-rota-valija', F, { pal: 'verde', sobre: true, hold: 5.2, que: 'La valija se abre antes de irse: adentro van tu guion, tus respuestas y tus precios', c: ['tu guion', 'tus respuestas', 'tus precios'], a: 'se va con', b: 'lo que le enseñaste' }, (g, t, p) => {
      const k = va(t, 0.75, 0.42, 'sua') * (1 - va(t, 3.75, 0.24, 'in2')), sale = va(t, 4.2, 0.7, 'in2'), bote = sale > 0 ? abs(sin(t * 13)) * 26 : 0, golpe = t > 3.99 ? 14 * sin(cl((t - 3.99) / 0.14) * PI) : 0, f = cos(k * PI)
      g.recorte(540 + sale * 900, 1310 - bote + golpe, { t0: 0, r: sale * 8 }, () => {
        const tapa = (h, tono, som) => g.forma(V9.pRedondo(-330, -h, 660, h + 10, 34), tono, som)
        g.en(0, 0, {}, () => { if (f > 0.02) { g.forma(SU([[-90, -205 * f], [-80, -256 * f], [80, -256 * f], [90, -205 * f], [56, -205 * f], [48, -226 * f], [-48, -226 * f], [-56, -205 * f]], 4), 'tinta'); tapa(210 * f, 'tema', { som: [-24, -20] }); for (const x of [-210, 168]) g.forma(RE(x, -210 * f, 42, 210 * f), 'claro', { sombra: false }) } else if (f < -0.02) tapa(-232 * f, 'oscuro') })
        H.forEach(([x, y, w], i) => { const s = va(t, 1.15 + i * 0.42, 0.3, 'back') * (1 - va(t, 3.55, 0.2, 'in2')); if (s <= 0.01) return; g.recorta(c => c.rect(-400, -500, 800, 505), () => { g.forma(RE(x, mix(10, y, s), w, 260), i % 2 ? 'segundo' : 'papel', { fija: true, sem: i }); g.txt(p.c[i], x + 34, mix(10, y, s) + 42, { s: g.entra(p.c[i], w - 60, 62), f: 'n', w: 800, a: 'i' }) }) })
        g.forma(V9.pRedondo(-340, 0, 680, 196, 34), 'tema', { som: [-24, -20] }); for (const x of [-210, 168]) g.forma(RE(x, 0, 42, 196), 'claro', { sombra: false }); g.forma(V9.pRedondo(-34, -14, 68, 46, 8), 'papel', { sombra: false }) })
      g.tira(p.a, 540, 232, { t0: 0.35, tf: 2.6, s: 104 }); g.tira(p.b, 540, 232, { t0: 2.6, s: 104, tono: 'tema' })
    }) }

  { const DIA = t => t < 0.75 ? 1 : t < 3.1 ? 1 + 29 * cl((t - 0.75) / 1.9) ** 1.9 : mix(30, 1, va(t, 3.1, 0.36, 'in2'))
    pieza('x-rota-libreta-atras', F, { pal: 'verde', sobre: true, hold: 5.2, que: 'La libreta pasa treinta días de a uno; el setter se va y todas las hojas vuelven de un golpe al día uno', dia: 'día', n: ['Juli', 'Nico'] }, (g, t, p) => {
      const d = DIA(t), n = floor(d + 1e-4), f = d >= 30 ? 0 : cl((d - n - 0.5) / 0.5), cae = t > 3.46 ? sin(cl((t - 3.46) / 0.2) * PI) : 0, W = 270
      g.recorte(385, 1316 + cae * 16, { t0: 0, modo: 'seca', r: -3 - cae * 4 }, () => { const pag = (q, s) => { g.forma(RE(-W, -180, W * 2, 380), 'papel', { fija: true, sem: q % 5, sombra: s }); g.txt(p.dia, -W + 30, -76, { s: g.entra(p.dia, 200, 92), f: 'n', w: 800, a: 'i', c: g.P.ac }); g.txt(String(q), 44, 52, { s: 290, f: 'k', w: 700, ls: -0.05 }) }
        g.forma(RE(-W + 10, -164, W * 2, 380), 'tema'); const al = 8 + 46 * (n / 30); g.forma([[-W + 6, -180], [W - 6, -180], [W - 14, -180 - al], [-W + 14, -180 - al]], 'segundo'); pag(min(30, f > 0 ? n + 1 : n), true)
        if (f > 0 && f < 1) g.en(0, -180, { sy: max(0.03, cos(f * PI / 2)) }, c => { c.translate(0, 180); pag(n, true) })
        for (let i = 0; i < 7; i++) g.forma(V9.pRedondo(-W + 36 + i * 74, -212, 20, 62, 10), 'tinta', { fija: true, sombra: false }) })
      const v = max(0, t - 2.75), kv = min(1, v / 0.6); const quien = (s, x, y, esc, r) => { g.setter(x, y, 224, { esc, r: r / G }); g.dib(x, y, { s: esc, r }, () => g.txt(s, 0, 4, { s: g.entra(s, 184, 96), f: 'n', w: 800, c: CREMA })) }
      if (v < 0.6) quien(p.n[0], 838 + 440 * kv * kv, 1306 - 60 * sin(kv * PI), 1, kv * 0.7); else if (t > 3.8) { const q = V9.pose(t, 3.8); quien(p.n[1], 838, 1306, q.s, q.r) } else g.setter(838, 1306, 224, { vacio: true })
    }) }

  { const X = 540, Y = 1410, TP = [0.75, 1.85, 3.1], DU = [0.42, 0.7, 0.95]
    pieza('x-rota-panuelos', F, { pal: 'verde', sobre: true, hold: 5.2, que: 'De la caja de pañuelos sale un setter y asoma el siguiente, cada vez con menos ganas', w: ['uno', 'otro', 'otro más'] }, (g, t, p) => {
      const R0 = Y - 128, asoma = (i, h, r) => { g.recorta(c => c.rect(0, 0, 1080, R0 + 8), () => g.setter(X, R0 + 96 - h, 176, { r: 45 + r })) }
      g.con('cartulina', () => { g.forma([[X - 290, Y - 84], [X + 290, Y - 84], [X + 226, Y - 176], [X - 226, Y - 176]], 'claro'); g.forma(EL(X, R0, 150, 24, 30), 'tinta', { sombra: false }) })
      TP.forEach((a, i) => { const sale = i ? va(t, TP[i - 1] + 0.12, 0.24 + i * 0.12, 'back') : 1, u = (t - a) / DU[i]; if (i && t < TP[i - 1] + 0.12) return
        if (i === 2 && u > 0) { const k = va(t, a, 0.5, 'sua'), c = va(t, a + 0.62, 0.42, 'in2'); return g.recorta(q => { q.rect(0, 0, 1080, R0 + 8); q.rect(X + 100, R0, 500, 400) }, () => g.setter(X + 20 * k + 128 * c, R0 + 96 - 82 + (-46 * k + 74 * c), 176, { r: 45 + 6 * k + 62 * c })) }
        if (u <= 0) return asoma(i, [112, 98, 82][i] * sale + 4 * sin(t * 3 + i), [0, 7, -8][i])
        if (u < 1.15) { const k = va(u, 0, 1, 'in2'), x = X + 860 * k * k, y = R0 + 96 - 112 - 90 * sin(min(1, k * 1.5) * PI / 2); const dib = () => g.setter(x, y, 176, { r: 45 + 30 * k }); k < 0.35 ? g.recorta(c => c.rect(0, 0, 1080, R0 + 8), dib) : dib() } })
      g.con('cartulina', () => { g.forma(RE(X - 290, Y - 84, 580, 200), 'tema', { som: [-26, -20] }); g.forma(EL(X, Y + 16, 150, 52, 30), 'claro', { sombra: false }) })
      const i = TP.findLastIndex((a, i) => t > a - 0.32 && t < a + DU[i] + 0.1); if (i >= 0) { const a = TP[i], u = (t - a) / DU[i], k = i < 2 ? va(u, 0, 1, 'in2') : -va(t, a + 0.6, 0.35, 'in2') * 0.7, q = va(t, a - 0.32, 0.26, 'borde'), sx = i < 2 ? X + 860 * k * k : X + 700 * k * k + 20 * va(t, a, 0.5), sy = i < 2 ? -90 * sin(min(1, max(0, k) * 1.5) * PI / 2) : -46 * va(t, a, 0.5, 'sua'); g.con('cartulina', () => g.objeto('mano', mix(1500, sx + 236, q), R0 - 74 + sy, { s: 470, r: -4, agarra: true })) }
      p.w.slice(0, 3).forEach((s, i) => g.tira(s, 540, 232, { t0: i ? TP[i - 1] + 0.45 : 0.15, tf: i < 2 ? TP[i] + 0.4 : undefined, s: [128, 116, 104][i], tono: i % 2 ? 'papel' : undefined }))
    }) }

  { const TM = [0.95, 1.9, 2.85]
    pieza('x-rota-mes-tres', F, { pal: 'verde', sobre: true, hold: 4.6, que: 'Al setter le arrancan los meses de encima; con el tercero se va él también', mes: 'mes', n: 'Nico' }, (g, t, p) => {
      const X = 540, Y = 1276, i = t < TM[1] ? 0 : 1, k = va(t, TM[i], 0.6, 'lin'), tir = va(t, TM[2], 0.3, 'sua'), u = max(0, t - TM[2] - 0.34)
      if (u > 0) g.setter(X, Y, 400, { vacio: true })
      const todo = () => { g.setter(0, 0, 404); g.con('cartulina', () => { const v = g._papel; g._papel = true; g.objeto('taco', 0, 4, { s: 330, num: String(i + 1 + (k >= 1 ? 1 : 0)), tx: p.mes, num2: String(i + 2), tx2: p.mes, k: k >= 1 ? 0 : k }); g._papel = v }) }
      if (u < 0.9) g.dib(X + tir * 34 + 1250 * u * u + 160 * u, Y - tir * 20 + 1500 * u * u - 240 * u, { r: (tir * 7 + u * 70) * G }, todo)
    }) }

  { const X = 540, Y = 1296, C = 146, HU = RE(-C, -C, C * 2, C * 2)
    pieza('x-rota-linea-puntos', F, { pal: 'verde', sobre: true, hold: 4.8, que: 'El setter ya venía rodeado por una línea de corte; se desprende solo y queda el hueco', a: 'venía con', b: 'línea de corte' }, (g, t, p) => {
      const T = 1.55, afl = va(t, T, 0.5, 'sua'), u = max(0, t - T - 0.75), suelto = t > T
      g.recorte(X, Y, { t0: 0, modo: 'seca', r: 2 }, () => { if (suelto) g.calada(RE(-370, -200, 740, 400), [HU], 'papel'); else g.forma(RE(-370, -200, 740, 400), 'papel'); if (u > 0) for (let i = 0; i < 16; i++) { const l = i % 4, s = (i >> 2) - 1.5, a = [[s * 74, -C], [C, s * 74], [s * 74, C], [-C, s * 74]][l]; g.rect(a[0] - 11, a[1] - 11, 22, 22, 0, '#f3ebd8') } })
      if (u < 0.8) g.con('cartulina', () => g.dib(X - afl * 6 + 60 * u, Y + afl * 10 + 1700 * u * u, { r: (2 + afl * 9 + 60 * u) * G }, () => { const v = g._papel; g._papel = true; if (suelto) g.forma(RE(-C + 3, -C + 3, C * 2 - 6, C * 2 - 6), 'papel'); g.setter(0, 0, 208); g.trazo([...HU, HU[0]], { lw: 8, dash: [24, 20], fija: true, c: 'tinta' }); g._papel = v }))
      g.tira(p.a, 540, 232, { t0: 2.75, tf: 3.35, s: 112 }); g.tira(p.b, 540, 232, { t0: 3.35, s: 112, tono: 'tema' })
    }) }

  // tijera que apunta a la izquierda. k: cuánto está abierta
  V9.nuevo('05-tijera', { w: 520, h: 300, p: { filo: [-250, 0] }, dib(g, o) { const a = 0.05 + 0.34 * (o.k ?? 1); for (const s of [1, -1]) g.dib(0, 0, { r: s * a }, () => { g.calada(EL(178, s * 62, 74, 54, 26), [EL(182, s * 62, 42, 28, 20)], 'tema'); g.forma([[-250, -4 * s], [-20, -26 * s], [120, 6 * s], [124, 44 * s], [-10, 18 * s], [-250, 4 * s]], s > 0 ? 'papel' : 'segundo') }); g.forma(EL(0, 0, 14, 14, 14), 'tinta', { sombra: false }) } })
  { const Q = 142, HO = [[-112, -112], [34, -112], [34, -52], [112, -52], [112, 112], [-36, 112], [-36, 54], [-112, 54]], TC = [0.95, 1.45, 1.95, 2.4]
    // lo que queda después de cada corte, y el pedazo que cae
    const FO = [RE(-Q, -Q, Q * 2, Q * 2), [[-Q, -Q], [34, -Q], [34, -52], [Q, -52], [Q, Q], [-Q, Q]], [[-Q, -Q], [34, -Q], [34, -52], [Q, -52], [Q, Q], [-36, Q], [-36, 54], [-Q, 54]], [[-Q, -Q], [34, -Q], [34, -52], [112, -52], [112, 112], [-36, 112], [-36, 54], [-Q, 54]], HO], CAE = [RE(34, -Q, Q - 34, Q - 52), RE(-Q, 54, Q - 36, Q - 54), [[112, -52], [Q, -52], [Q, Q], [-36, Q], [-36, 112], [112, 112]], [[-Q, -Q], [34, -Q], [34, -112], [-112, -112], [-112, 54], [-Q, 54]]], FI = [[70, -52, 0], [-36, 130, 90], [112, 80, 60], [-112, -60, 20]]
    const bulto = (g, P) => { g.forma(P.map(([x, y]) => [x + 13 * sign(x || 1), y + 13 * sign(y || 1)]), 'papel', { fija: true }); g.forma(P, 'tinta', { sombra: false, fija: true }) }
    pieza('x-rota-encaje', F, { pal: 'verde', sobre: true, hold: 5.6, que: 'El hueco tiene la forma del que se fue; al nuevo hay que recortarlo hasta que entra, y ya viene otro', a: 'a cada uno', b: 'hay que adaptarlo' }, (g, t, p) => {
      const XH = 760, XN = 262, Y = 1296, n = TC.filter(q => t > q + 0.16).length, m = va(t, 2.95, 0.55, 'viaje')
      g.recorte(XH, Y, { t0: 0, modo: 'seca', r: 0 }, () => { g.calada(RE(-215, -200, 430, 400), [HO.map(q => [q[0] * 1.07, q[1] * 1.07])], 'papel') })
      g.con('cartulina', () => { const x = mix(mix(-260, XN, va(t, 0.1, 0.45, 'borde')), XH, m), y = Y - 60 * sin(m * PI)
        g.dib(x, y, { r: n > 3 ? 0 : (n % 2 ? 1.5 : -1.5) * G }, () => m > 0.97 ? g.forma(HO, 'tinta', { sombra: false, fija: true }) : bulto(g, FO[n]))
        CAE.forEach((P, i) => { const u = t - TC[i] - 0.16; if (u > 0 && u < 0.8) g.dib(XN + [140, -60, 90, -120][i] * u, Y + 1500 * u * u, { r: (i % 2 ? -1 : 1) * u * 1.4 }, () => bulto(g, P)) })
        if (t > 4.05) g.dib(mix(-260, XN, va(t, 4.05, 0.45, 'borde')), Y, { r: -3 * G }, () => bulto(g, EL(0, 0, 150, 138, 7)))
        const i = min(3, TC.filter(q => t > q - 0.3).length - 1); if (i >= 0 && t < 3.05) { const k = va(t, TC[i] - 0.3, 0.24, 'viaje'), a = i ? FI[i - 1] : [700, 260, 0], b = FI[i], v = t > 2.72 ? va(t, 2.72, 0.3, 'in2') : 0, cor = t - TC[i], ab = 1 - va(cor, 0, 0.14, 'in2') * (1 - va(cor, 0.2, 0.12)), r = mix(a[2], b[2], k) * G; g.objeto('05-tijera', XN + mix(a[0], b[0], k) + cos(r) * 150 + v * 200, Y + mix(a[1], b[1], k) + sin(r) * 150 + v * 700, { s: 330, r: r / G, k: ab }) } })
      g.tira(p.a, 540, 232, { t0: 0.6, tf: 2.3, s: 112 }); g.tira(p.b, 540, 232, { t0: 2.3, s: 108, tono: 'tema' })
    }) }
}
