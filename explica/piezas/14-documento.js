// 14 · Papeles sobre la mesa: leer un papel hasta encontrar lo que no se veía, como en una auditoría de chats impresos
{ const { pieza, familia, nuevo, va, mix, cl, rnd, mide, paso, vida, curva, col, pRect, pElipse, pRedondo, pSuave, TINTA, CREMA } = V9, { sin, cos, abs, min, max, floor, sign, PI } = Math, GR = PI / 180
  familia('documento', 'Papeles sobre la mesa', 'Leer un papel hasta encontrar lo que no se veía: cotejar, dar vuelta, tapar, calcar')
  const IMP = { f: 'n', w: 700 }, MANO = { f: 'h', w: 700 }, K = { f: 'k', w: 700 }, GRIS = col(CREMA, TINTA, 0.24), enC = (g, fn) => g.con('cartulina', fn), pie = (t, T) => T.filter(a => t >= a).length
  // mano y lápiz puestos por la punta. La mano mira a la izquierda: r 90 sube desde abajo, r -90 baja del techo
  const mano = (g, x, y, s, r, o) => { const e = s / 900, c = cos(r * GR), q = sin(r * GR); enC(g, () => g.objeto('mano', x + (440 * c - 30 * q) * e, y + (440 * q + 30 * c) * e, { s, r, ...o })) }
  const lapiz = (g, x, y, s, r) => enC(g, () => g.objeto('lapiz', x + cos(r * GR) * s / 2, y + sin(r * GR) * s / 2, { s, r }))
  // quién habla en un chat impreso: ficha = lead, cuadrado = setter. Y el texto que nadie lee, en barras
  const quien = (g, x, y, setter, r = 24) => setter ? g.rect(x - r * 0.86, y - r * 0.86, r * 1.72, r * 1.72, 0, TINTA) : g.ficha(x, y, r)
  const barra = (g, x, y, w, h = 24, c = GRIS) => g.rect(x, y - h / 2, w, h, 0, c)
  // un chat de barras: n renglones desde (x, y), con quién habla en cada uno
  const chat = (g, x, y, an, n, pa, sem = 1, o = {}) => { for (let i = 0; i < n; i++) { quien(g, x + 24, y + i * pa, rnd(i, sem + 40) > 0.5, o.r); barra(g, x + 72, y + i * pa, (an - 72) * (0.45 + 0.55 * rnd(i, sem)), o.h) } }
  // a mano, con '|' de renglón y una *clave en cursiva sobre el resaltador (k: cuánto entró). cuanto: 0–1 de lo escrito
  const aMano = (g, s, x, y, z, o = {}) => { const R = s.split('|').map(r => { let X = 0; const l = r.split(' ').map(q => { const k = q[0] === '*', T = k ? q.slice(1) : q, st = k ? { f: 's', s: 1.12 } : { ...MANO, s: 1 }, a = mide(T, { ...st, s: st.s * 100 }) / 100, v = { T, k, st, X, a }; X += a + 0.26; return v }); return { l, w: X - 0.26 } }), m = min(z, (o.an || 900) / max(...R.map(r => r.w))), c = o.cuanto ?? 1; let punta = [x, y]
    R.forEach((r, i) => { const u = cl(c * R.length - i), Y = y + i * m * (o.lh || 0.98); if (u <= 0) return; g.recorta(q => q.rect(x - m * 0.2, Y - m, m * 0.2 + r.w * m * u + (u >= 1 ? m * 0.3 : 0), m * 2), () => r.l.forEach(q => { if (q.k) g.resalta(x + (q.X - 0.07) * m, Y + m * 0.1, (q.a + 0.14) * m, m * 0.56, o.k ?? 1); g.txt(q.T, x + q.X * m, Y, { ...q.st, s: q.st.s * m, a: 'i', c: o.c || TINTA }) })); punta = [x + r.w * m * u, Y + m * 0.2 + sin(u * r.w * 9) * m * 0.16] }); return punta }

  // 1 · la nota doblada sube a la ventana: con luz atrás se lee también la cara de adentro
  pieza('x-docu-contraluz', 'documento', { pal: 'petroleo-mesa', hold: 5.8, que: 'Una nota doblada sube hasta la ventana y a contraluz se lee lo que estaba escrito adentro', a: 'Lo voy a pensar', b: 'No entendí|qué *incluye' }, (g, t, p) => {
    const k = va(t, 0.75, 1.5, 'viaje'), luz = va(t, 1.7, 0.8, 'sua'), W = 800, H = 640, x = 540, y = mix(1890, 730, k), papel = col(CREMA, '#e9dab4', luz)
    g.camara([[0, 540, 1790, 1.16], [0.75, 540, 960, 1, 1.5, 'viaje']], () => {
      enC(g, () => { g.objeto('ventana', 540, 745, { s: 1170, k: 1, capa: 'atras' }); g.rect(50, 90, 980, 1280, 0, '#fffdf3'); g.objeto('ventana', 540, 745, { s: 1170, k: 1, capa: 'delante' }); g.forma(pRect(-900, 1560, 2900, 1500), '#b3b09c', { fija: true }) })
      g.en(x, y, { r: mix(-5, 1.4, k) * GR }, c => {
        g.rect(-W / 2 + 14, -H / 2 + 22, W, H, 0, `rgba(38,36,24,${0.26 * (1 - k)})`); c.globalAlpha = mix(1, 0.86, luz)
        enC(g, () => { g.forma(pRect(-W / 2 + 10, -H / 2 + 8, W - 20, H + 24), col(CREMA, TINTA, 0.16), { sombra: false, fija: true, sem: 3 }); g.forma(pRect(-W / 2, -H / 2, W, H), papel, { sombra: false, fija: true }) }); g.rect(-W / 2, -H / 2, W, 9, 0, col(papel, TINTA, 0.22))
        c.globalAlpha = 1; g.txt(p.a, 0, -H / 2 + 132, { ...K, s: g.entra(p.a, W - 110, 130, K), c: TINTA })
        if (luz > 0) { c.globalAlpha = 0.74 * luz; aMano(g, p.b, -W / 2 + 74, 58, 168, { an: W - 140, c: g.P.ac, k: va(paso(t, 12), 3.1, 0.35) }) }
      })
      mano(g, x + 210, y + H / 2 - 34 + 900 * (1 - va(t, 0.12, 0.5, 'borde')), 1080, 90, { agarra: true })
    }, { acerca: 0.006 })
  })

  // 2 · la regla destapa renglón por renglón; en el salto de hora se clava y no quiere seguir
  pieza('x-docu-regla-guia', 'documento', { pal: 'rojo-mesa', hold: 5.6, que: 'Una regla baja por un chat impreso y se traba donde la hora pega un salto', R: ['10:02 hola, me pasás info?', '>10:03 dale, qué buscás?', '10:05 bajar de peso', '>18:52 contame más'], tit: 'Fijate|la *hora' }, (g, t, p) => {
    const T = [0.5, 1.2, 1.85], PA = 178, y0 = 372, N = p.R.length, traba = t - 2.3, em = [0, 0.38, 0.76].reduce((a, s) => a + (traba > s && traba < s + 0.26 ? sin((traba - s) / 0.26 * PI) * (s ? 40 : 58) : 0), 0), baja = T.reduce((a, s) => a + va(t, s, 0.36, 'viaje'), 0), y = y0 + 92 + baja * PA + em, ap = va(t, 2.7, 0.45, 'sua')
    g.camara([[0, 540, 960, 1]], () => {
      g.pliego(540, 960, 920, 1720, { r: 0.4 }, () => { barra(g, 70, 116, 420, 34, TINTA); barra(g, 70, 166, 250) })
      p.R.forEach((r, i) => { const s = r[0] === '>', [h, ...q] = r.slice(s ? 1 : 0).split(' '), Y = y0 + i * PA, m = q.join(' '), sal = i >= N - 2, a = sal ? 1 : 1 - 0.72 * ap; g.en(0, 0, { o: a }, () => { g.txt(h, 122, Y, { ...IMP, w: 800, s: 112, a: 'i', c: sal && ap > 0.4 && i === N - 1 ? g.P.ac : TINTA }) }); g.en(0, 0, { o: 1 - 0.72 * ap }, () => { quien(g, 384, Y + 4, s, 27); g.txt(m, 432, Y + 4, { ...IMP, w: 600, s: g.entra(m, 536, 80, IMP), a: 'i', c: TINTA }) }) })
      enC(g, () => { g.forma(pRect(40, y, 1000, 1500), 'tema', { fija: true }); g.forma(pRect(40, y, 1000, 96), 'segundo', { fija: true, sombra: false }); for (let i = 0; i < 33; i++) g.rect(70 + i * 29, y, 4, i % 5 ? 28 : 50, 0, TINTA)
        g.titular(p.tit, 100, y + 246, { s: 206, an: 860, c: CREMA, t0: 0.1, clave: 2.75 }) })
      mano(g, 742, y + 62, 620, 5)
    }, { acerca: 0.007 })
  })

  // 3 · reparte hojas en tres pilas; la tercera tapa su cartel y termina llevándolo arriba
  { const S = [0, 2, 1, 2, 2, 0, 2, 2, 1, 2, 2, 2, 0, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], CX = [212, 540, 868], G = 33; let s = 0.35; const cu = [0, 0, 0], H = S.map((c, i) => { const v = { c, n: cu[c]++, t: s, i }; s += max(0.075, 0.26 - i * 0.014); return v }), FIN = s + 0.15
    pieza('x-docu-tres-pilas', 'documento', { pal: 'verde-mesa', hold: 6.2, que: 'Una mano reparte hojas en tres pilas y la tercera crece hasta tapar su cartel', R: ['Contestó|tarde', 'No|preguntó', 'No|*siguió'] }, (g, t, p) => {
      const Y = 1540, sube = va(t, FIN + 0.35, 0.5, 'viaje'), canto = i => g.sprite('14-canto' + i, 320, 50, () => enC(g, () => g.forma(pRect(18, 10, 278, G), i ? 'papel' : 'segundo', { fija: true, sem: i }))), act = H.filter(h => t >= h.t - 0.09).pop() || H[0], ant = H[max(0, act.i - 1)], xm = mix(CX[ant.c], CX[act.c], va(t, act.t - 0.09, 0.1, 'sua'))
      g.camara([[0, 540, 960, 1], [FIN + 0.35, 540, 1000, 1, 0.9, 'viaje']], () => {
        enC(g, () => g.forma(pRect(-600, Y - 34, 2300, 1400), '#b1ae9a', { fija: true }))
        p.R.forEach((r, c) => { const y = 1102 - (c === 2 ? 462 * sube : 0); enC(g, () => { g.rect(CX[c] - 9, y, 18, Y - y - 40, 0, g.tono('oscuro')); g.dib(CX[c], y, { r: [-1.5, 1, -1][c] * GR }, () => { g.forma(pRect(-158, -122, 316, 244), c === 2 ? 'tema' : 'papel', { sem: c }) }) })
          const R = r.split('|'), nk = R.map(q => q[0] === '*' ? q.slice(1) : q), z = g.entra(nk.join('|'), 276, 72, K); R.forEach((q, i) => { const cl0 = q[0] === '*', yy = y + (i - (R.length - 1) / 2) * 92 + 2; if (cl0) { const st = { f: 's', s: min(104, 236 / mide(nk[i], { f: 's', s: 100 }) * 100) }, w = mide(nk[i], st); enC(g, () => g.resalta(CX[c] - w / 2 - 14, yy + 6, w + 28, 96, 1)); g.txt(nk[i], CX[c], yy, { ...st, c: TINTA }) } else g.txt(q, CX[c], yy, { ...K, s: z, c: c === 2 ? CREMA : TINTA }) }) })
        for (const h of H) { const u = (t - h.t) / 0.2; if (u < 0) continue; const x = CX[h.c] + (rnd(h.i, 4) - 0.5) * 30, y = Y - (h.n + 1) * G, k = cl(u); if (k >= 1) g.pega(canto(h.i % 3), x - 157, y - 10); else { const yy = mix(520, y, k * k), a = mix(250, G, k); enC(g, () => g.forma([[x - 120 - 19 * k, yy - a / 2], [x + 120 + 19 * k, yy - a / 2], [x + 139, yy + a / 2], [x - 139, yy + a / 2]], 'papel', { fija: true })) } }
        const s2 = va(t, FIN, 0.45, 'in2'), quedan = 1 - cl((t - 0.3) / (FIN - 0.3)); if (s2 < 1) { enC(g, () => { for (let i = 0; i < 1 + 7 * quedan; i++) g.forma(pRect(xm - 128 + i * 4, 300 - i * 9 - 900 * s2, 256, 236), i % 2 ? 'segundo' : 'papel', { fija: true, sem: i, sombra: i === 0 }) }); mano(g, xm + 20, 512 - 900 * s2 + 14 * sin(cl((t - act.t + 0.09) / 0.12) * PI), 760, -90, { agarra: true }) }
      }, { acerca: 0.005 })
    }) }

  // 4 · las tiras de la trituradora prueban lugares y de golpe calzan
  { const N = 13, W = 936, AL = 1140, T = [0.35, 0.95, 1.5, 1.95, 2.35], A = [430, 300, 330, 190, 120, 0]
    pieza('x-docu-tiritas', 'documento', { pal: 'rojo-mesa', hold: 5.2, que: 'Las tiras de una hoja triturada se corren hasta que calzan y se lee la frase', a: 'Preguntó|dos|*veces' }, (g, t, p) => {
      const sp = g.sprite('14-tri' + p.a, W, AL, c => { enC(g, () => g.forma(pRect(0, 0, W, AL), 'papel', { sombra: false, fija: true })); const R = p.a.split('|'), pa = (AL - 90) / R.length; R.forEach((r, i) => { const k = r[0] === '*', q = k ? r.slice(1) : r, st = k ? { f: 's' } : K, z = g.entra(q, W - 140, k ? 430 : 280, st), Y = 45 + pa * (i + 0.5), w = mide(q, { ...st, s: z }); if (k) { c.fillStyle = '#f6d968'; c.fillRect(48, Y - z * 0.2, w + 34, z * 0.52) } g.txt(q, 60, Y, { ...st, s: z, a: 'i', c: TINTA }) }) })
      const x0 = 540 - W / 2, w = W / N, of = (i, j) => A[j] * (rnd(i, j * 3 + 1) * 1.5 - 0.75 + (i % 2 ? 0.35 : -0.35)), u = t - T[4], golpe = u > 0.16 && u < 0.32 ? sin((u - 0.16) / 0.16 * PI) : 0
      g.camara([[0, 540, 960, 1.04], [2.35, 540, 940, 1, 0.5]], () => { for (let i = 0; i < N; i++) { let y = of(i, 0); T.forEach((a, j) => { const d = j === 4 ? 0.16 : 0.42, k = va(t, a + (j === 4 ? 0 : rnd(i, j + 60) * 0.12), d, j === 4 ? 'in2' : 'viaje'); y += (of(i, j + 1) - of(i, j)) * k }); const X = x0 + i * w, Y = 900 - AL / 2 + y + golpe * 12, sep = 5 * (1 - va(t, T[4], 0.16, 'in2')); g.rect(X + 8, Y + 10, w - 2, AL, 0, 'rgba(38,36,24,.24)'); g.corte(sp, i * w, 0, w - 1 - sep, AL, X, Y, w - 1 - sep, AL); g.rect(X + w - 2 - sep, Y, 2, AL, 0, 'rgba(38,36,24,.3)') } }, { acerca: 0.006 })
    }) }

  // 5 · la cámara pasa de largo, frena y vuelve: entre la 5 y la 7 no hay hoja
  { const PA = 640
    pieza('x-docu-falta-folio', 'documento', { pal: 'rojo-mesa', hold: 5.6, que: 'La cámara pasa rápido por hojas numeradas, vuelve, y falta la número 6', F: ['4', '5', '', '7', '8'], tit: 'Falta el|*seguimiento' }, (g, t, p) => {
      g.camara([[0, 540, 330, 1.02], [0.3, 540, 2480, 1.02, 1.25, 'mesa'], [1.85, 540, 1630, 1, 1.1, 'viaje']], () => {
        g.pliego(540, 330 - PA, 900, 590, { r: 0.8, sem: 9 }, () => chat(g, 60, 230, 700, 4, 92, 3, { h: 28 }))
        p.F.forEach((f, i) => { const y = 330 + i * PA, W = 900, H = 590; if (!f) { g.rect(540 - W / 2, y - H / 2, W, H, 0, '#d9d7c8'); for (let j = 0; j < 90; j++) { const a = floor(rnd(j, 1) * 4), u = rnd(j, 2) - 0.5, d = 5 + 34 * rnd(j, 3) ** 2; g.circ(a < 2 ? 540 + u * W : 540 + (a === 2 ? 1 : -1) * (W / 2 + d), a < 2 ? y + (a ? 1 : -1) * (H / 2 + d) : y + u * H, 1.6 + 2.4 * rnd(j, 4), '#908d79') } g.titular(p.tit, 160, y - 76, { t0: 3.05, clave: 3.6, s: 158, an: 770 }); return }
          g.pliego(540, y, W, H, { r: [-0.8, 0.7, 0, -0.6, 0.9][i % 5], sem: i }, () => { chat(g, 60, 84, 760, 4, 92, i * 7 + 2, { r: 24, h: 28 }); g.txt(f, W - 64, H - 104, { ...K, s: 230, a: 'd', c: g.P.ac }) }) })
      }, { acerca: 0.004 })
    }) }

  // 6 · por la ventanilla del sobre pasa un dato por vez
  pieza('x-docu-ventanilla', 'documento', { pal: 'petroleo-mesa', hold: 5.4, que: 'La hoja se desliza dentro de un sobre con ventanilla y muestra un dato por vez', R: ['Se llama: Nati', 'Busca: entrenar', 'Para: *marzo'] }, (g, t, p) => {
    const T = [1.35, 2.6], PA = 270, X = 540, Y = 1010, W = 940, H = 900, vy = Y + 225, vh = 236, vw = 800, k = T.reduce((a, s) => a + va(t, s, 0.62, 'viaje'), 0), y = vy - k * PA, tira = T.reduce((a, s) => a + va(t, s - 0.4, 0.35, 'borde') - va(t, s + 0.72, 0.35, 'in2'), 0), top = y - 780
    g.camara([[0, 540, 1010, 1.04]], () => {
      g.rect(X - W / 2 + 14, Y - H / 2 + 20, W, H, 0, 'rgba(38,36,24,.24)'); enC(g, () => g.forma(pRect(X - W / 2, Y - H / 2, W, H), 'oscuro', { sombra: false, fija: true }))
      enC(g, () => g.forma(pRect(X - 430, top, 860, Y + H / 2 - 40 - top), 'papel', { fija: true })); barra(g, X - 370, top + 74, 330, 32, TINTA); for (let i = 0; i < 5; i++) barra(g, X - 370, top + 170 + i * 84, 420 + 300 * rnd(i, 3)); if (tira > 0.01) mano(g, 660, top + 40 - 700 * (1 - tira), 760, -90, { agarra: true })
      g.recorta(c => c.rect(0, Y - H / 2, 1080, H - 60), () => p.R.forEach((r, i) => { const [a, b] = r.split(': '), yy = y + i * PA, cla = b[0] === '*', B = cla ? b.slice(1) : b; g.txt(a + ':', X - 366, yy - 62, { ...IMP, w: 500, s: 66, a: 'i', c: TINTA }); const st = cla ? { f: 's' } : K, z = g.entra(B, 700, cla ? 172 : 132, st); if (cla) g.resalta(X - 376, yy + 46, mide(B, { ...st, s: z }) + 32, z * 0.56, va(paso(t, 12), T[1] + 0.75, 0.35)); g.txt(B, X - 366, yy + 34, { ...st, s: z, a: 'i', c: TINTA }) }))
      enC(g, () => g.calada(pRect(X - W / 2, Y - H / 2, W, H), [pRedondo(X - vw / 2, vy - vh / 2, vw, vh, 34)], 'tema', { sombra: false, fija: true }))
      g.trazo([[X - W / 2 + 8, Y - H / 2 + 8], [X, Y - 118], [X + W / 2 - 8, Y - H / 2 + 8]], { lw: 5, c: 'oscuro', fija: true })
      g.recorta(c => c.roundRect(X - vw / 2, vy - vh / 2, vw, vh, 34), () => { g.rect(X - vw / 2, vy - vh / 2, vw, 13, 0, 'rgba(20,20,12,.3)'); g.poli([[X + 210, vy - 140], [X + 300, vy - 140], [X + 170, vy + 140], [X + 80, vy + 140]], 'rgba(255,255,255,.2)'); g.poli([[X + 330, vy - 140], [X + 356, vy - 140], [X + 226, vy + 140], [X + 200, vy + 140]], 'rgba(255,255,255,.2)') })
      enC(g, () => { g.forma(pRect(X + 262, Y - H / 2 + 44, 164, 184), 'papel', { fija: true, sem: 4 }); g.ficha(X + 344, Y - H / 2 + 136, 58) })
    }, { acerca: 0.006 })
  })

  // 7 · en todas las fichas se saltea el mismo campo, hasta que ahí queda un agujero
  { const T = [0, 1.45, 2.35, 3.05], D = [1.3, 0.82, 0.62, 0.5], RO = [-1.6, 1.2, -0.7, 0.5], FIN = 3.85
    pieza('x-docu-campo-salteado', 'documento', { pal: 'verde-mesa', hold: 6.2, que: 'El lápiz completa ficha tras ficha y siempre saltea el mismo campo, que termina perforado', A: ['Nombre:', 'Busca:', 'Entró por:'], V: ['Nati', 'Leo', 'Caro', 'Bruno'], B: ['entrenar', 'bajar de peso', 'correr', 'volver'], C: ['reel', 'anuncio', 'historia', 'reel'], q: 'Por qué no *compró:' }, (g, t, p) => {
      const W = 920, H = 1090, X = 540, Y = 930, Ys = [118, 268, 956], cy = 690, ch = 200, hu = pRect(-W / 2 + 60, cy - ch / 2 - H / 2, W - 120, ch), n = pie(t, T), f = va(t, FIN, 0.5, 'sua'); let pt = null
      g.camara([[0, 540, 905, 1.05], [FIN, 540, 960, 1.09, 1.1, 'viaje']], () => {
        for (let i = 0; i < n; i++) { const u = t - T[i], ult = i === n - 1, dr = i ? mix(-1500, 0, va(u, 0, 0.24, 'borde')) : 0; g.dib(X + [0, 10, -8, 0][i], Y + dr + [10, 0, 8, 0][i], { r: RO[i] * GR }, c => { const agu = i === 3 && t >= FIN; g.rect(-W / 2 + 10, -H / 2 + 14, W, H, 0, 'rgba(38,36,24,.24)')
          enC(g, () => agu ? g.calada(pRect(-W / 2, -H / 2, W, H), [hu], 'papel', { sombra: false, fija: true }) : g.forma(pRect(-W / 2, -H / 2, W, H), 'papel', { sombra: false, fija: true, sem: i }))
          if (agu) { g.recorta(q => q.rect(hu[0][0], hu[0][1], W - 120, ch), () => { g.rect(-W / 2, hu[0][1], W, ch, 0, '#8d8a76'); for (let j = 3; j > 0; j--) { c.save(); c.beginPath(); c.rect(-W, -H, W * 2, H * 2); c.rect(hu[0][0] + j * 9, hu[0][1] + j * 13, W - 120 - j * 14, ch - j * 17); c.clip('evenodd'); g.rect(-W / 2, hu[0][1], W, ch, 0, col(CREMA, TINTA, 0.1 + j * 0.13)); c.restore() } const v = cl((u - T[0] - (FIN - T[3])) / 0.4); if (v < 1) g.dib(0, hu[0][1] + ch / 2 + 40 * v * v, { s: 1 - 0.75 * v * v, r: -0.35 * v }, () => g.rect(-(W - 120) / 2, -ch / 2, W - 120, ch, 0, col(CREMA, TINTA, 0.5 * v))) }) }
          else g.rect(hu[0][0], hu[0][1], W - 120, ch, 0, null, TINTA, 5)
          c.translate(-W / 2, -H / 2); const L = [p.V, p.B, p.C], ap = agu ? 1 - 0.7 * f : 1; Ys.forEach((yy, j) => { g.en(0, 0, { o: ap }, () => { const a = p.A[j], wa = mide(a, { ...IMP, w: 500, s: 74 }); g.txt(a, 60, yy, { ...IMP, w: 500, s: 74, a: 'i', c: TINTA }); g.rect(60, yy + 58, W - 120, 4, 0, GRIS); const T0 = D[i] * [0.2, 0.42, 0.78][j], q = cl((u - T0) / (D[i] * 0.17)), e = aMano(g, String(L[j][i % L[j].length]), 60 + wa + 28, yy - 4, 122, { an: W - 170 - wa, cuanto: q, c: g.P.ac }); if (ult && u >= T0 - 0.02) pt = [e, T0 + D[i] * 0.17] }) })
          const fr = p.q.replace('*', ''); g.txt(fr, 60, 508, { ...K, s: g.entra(fr, W - 120, 92, K), a: 'i', c: TINTA })
          if (ult && !agu) { const P0 = [60 + 300, 118], q = pt ? pt[0] : P0, nx = [[360, 268], [330, 956], [760, 1240]][Ys.length - (pt ? Ys.filter((_, j) => u < D[i] * [0.2, 0.42, 0.78][j]).length : 3) - 1] || q, k = pt ? va(u, pt[1], D[i] * 0.14, 'sua') : 0, m = [mix(q[0], nx[0], k), mix(q[1], nx[1], k) - 60 * sin(k * PI)]; lapiz(g, m[0], m[1], 720, -52) } }) }
      }, { acerca: 0.003 })
    }) }

  // 8 · el resumen contra el chat: la cámara cruza de hoja a hoja uniendo lo mismo, y en el tercero no hay nada
  { const YR = [860, 1470, 2080], XA = 430, XB = 1430, T = [0.95, 1.6, 2.25, 2.85, 3.5]
    pieza('x-docu-cotejo', 'documento', { pal: 'verde-mesa', hold: 7, que: 'La cámara va en zigzag del resumen al chat uniendo cada momento; el tercero no existe', a: 'Lo que te|contaron', b: 'Lo que se|*escribió', A: ['le contesté', 'le pasé la info', 'la seguí'], B: ['9:10|hola Caro, contame', '9:14|te paso la info', 'visto'] }, (g, t, p) => {
      const FI = 4.75; g.camara([[0, XA, 900, 1.2], [T[0], XB, 920, 1.2, 0.6], [T[1], XA, 1480, 1.2, 0.6], [T[2], XB, 1500, 1.2, 0.55], [T[3], XA, 1960, 1.2, 0.6], [T[4], XB, 1980, 1.2, 0.7], [FI, 930, 1340, 0.55, 1.2, 'viaje']], () => {
        g.pliego(XA, 1350, 830, 2250, { r: -0.6 }, () => { g.setter(114, 216, 100); g.titular(p.a, 210, 150, { s: 118, an: 580, quieto: true }) })
        g.pliego(XB, 1350, 830, 2250, { r: 0.5, sem: 4 }, () => { g.ficha(116, 216, 54); g.titular(p.b, 210, 150, { s: 118, an: 580, quieto: true }) })
        const u3 = va(t, T[4] + 0.75, 0.45); YR.forEach((y, i) => { const a = p.A[i], z = min(176, 670 / mide(a, { ...MANO, s: 100 }) * 100), w = mide(a, { ...MANO, s: z }); g.txt(a, 96, y, { ...MANO, s: z, a: 'i', c: TINTA }); const x0 = 96 + w + 26, x1 = 1098, P = curva([[x0, y + 6], [mix(x0, x1, 0.5), y + (i % 2 ? 26 : -24)], [x1 - 24, y]], 12), ti = [T[0], T[2], T[4]][i]
          g.trazo(P, i < 2 ? { t0: ti, d: 0.5, lw: 14, pincel: true, c: 'tema' } : { k: va(t, ti, 0.6, 'sua'), lw: 10, dash: [26, 24], fija: true, c: 'tema' })
          if (i < 2) { const [h, m] = p.B[i].split('|'); g.txt(h, 1100, y - 66, { ...IMP, w: 800, s: 140, a: 'i', c: TINTA }); g.txt(m, 1100, y + 60, { ...IMP, w: 600, s: g.entra(m, 690, 116, { f: 'n', w: 600 }), a: 'i', c: TINTA }) } else { if (u3 > 0.02) g.trama(pRect(1098, y - 110, 680 * u3, 220), { rayas: true, den: 0.3, c: 'tema' }); if (t >= T[4] + 0.75) g.trazo([[1098, y - 110], [1778, y - 110], [1778, y + 110], [1098, y + 110], [1098, y - 110]], { k: u3, lw: 7, fija: true }) } })
      }, { acerca: 0 })
    }) }

  // 9 · el pulgar corre por el canto; las hojas con la esquina doblada se quedan paradas
  { const N = 17, M = [3, 9, 15], Y0 = 640, PA = 41, Y = i => Y0 + i * PA, W = i => mix(330, 452, i / (N - 1)), T = [0.95, 2.05, 3.1]
    pieza('x-docu-esquinas', 'documento', { pal: 'petroleo-mesa', hold: 5.2, que: 'Una mano recorre el canto de una pila y solo se levantan las hojas con la esquina doblada', R: ['Leé', 'solo', '*estas'] }, (g, t, p) => {
      const pos = mix(mix(mix(-1.5, 3, va(t, 0.25, 0.7, 'viaje')), 9, va(t, 1.5, 0.55, 'viaje')), 15, va(t, 2.55, 0.55, 'viaje')), ido = va(t, 3.7, 0.5, 'in2')
      g.camara([[0, 540, 990, 1.07]], () => {
        g.rect(540 - 440, 1500, 930, 130, 0, 'rgba(38,36,24,.22)')
        for (let i = 0; i < N; i++) { const j = M.indexOf(i), w = W(i), a = j < 0 ? 26 * max(0, 1 - abs(pos - i) / 1.3) : 226 * va(t, T[j], 0.3, 'borde') + 18 * max(0, 1 - abs(pos - i) / 1.3) * (1 - va(t, T[j], 0.15)), y = Y(i) - a, x = 540 + (rnd(i, 2) - 0.5) * 12, q = 78
          enC(g, () => { g.forma(j < 0 ? pRect(x - w, y, w * 2, 1590 - y) : [[x - w, y], [x + w - q, y], [x + w, y + q], [x + w, 1590], [x - w, 1590]], i % 2 || j >= 0 ? 'papel' : 'segundo', { fija: true, sem: i }); if (j >= 0) g.forma([[x + w - q, y], [x + w, y + q], [x + w - q, y + q]], 'tema', { fija: true, sombra: false }) })
          if (j >= 0) { const s = p.R[j], k = s[0] === '*', T0 = k ? s.slice(1) : s, st = k ? { f: 's' } : K, z = g.entra(T0, w * 2 - 220, k ? 250 : 200, st), wt = mide(T0, { ...st, s: z }); g.recorta(c => c.rect(x - w, y, w * 2, a + 34), () => { if (k) g.resalta(x - w + 46, y + 136, wt + 36, 132, va(paso(t, 12), T[2] + 0.35, 0.3)); g.txt(T0, x - w + 62, y + 124, { ...st, s: z, a: 'i', c: TINTA }) }) }
          else if (i === N - 1) chat(g, x - w + 60, y + 78, w * 2 - 130, 3, 84, 5, { h: 28 }) }
        if (ido < 1) mano(g, 540 + mix(330, 452, pos / 16) - 26 + 700 * ido + 640 * (1 - va(t, 0, 0.35, 'borde')), Y(pos) + 14, 760, 12)
      }, { acerca: 0.006 })
    }) }

  // 10 · se resalta un renglón y la tinta pasó a todas las hojas de abajo, siempre en el mismo lugar
  { const T = [1.45, 2.35, 3.0], YM = 820
    pieza('x-docu-traspasa', 'documento', { pal: 'rojo-mesa', hold: 5.8, que: 'Se levanta una hoja tras otra y la tinta del resaltador está siempre en el mismo lugar', R: ['después te digo', 'lo veo y te aviso', 'ahora no puedo'], tit: 'Pasa en|*todas' }, (g, t, p) => {
      const W = 920, H = 1330, X = 540, YH = 270, n = 3, xm = 80, wm = 740
      const hoja = i => { const u = i ? 1 : va(paso(t, 24), 0.35, 0.7, 'sua'), s = p.R[i]; if (u > 0) g.resalta(X - W / 2 + xm, YM, wm * (i === n ? 0.86 : 1), i === n ? 190 : 150, u, { c: ['#f6d968', '#f3dc84', '#f1dd92', '#f6d968'][i] })
        if (i === n) return g.titular(p.tit, X - W / 2 + 96, YM - 246, { s: 246, an: 760, t0: T[2] + 0.3, paso: 0.09, clave: T[2] + 0.85, resalta: false })
        for (const [j, y] of [390, 530, 670, 980, 1120, 1260, 1400, 1510].entries()) { quien(g, X - W / 2 + 104, y, (j + i) % 2, 27); barra(g, X - W / 2 + 160, y, 660 * (0.45 + 0.55 * rnd(j, i + 3)), 30) } quien(g, X - W / 2 + 122, YM, 0, 30); g.txt(s, X - W / 2 + 178, YM, { ...IMP, s: g.entra(s, 620, 106, IMP), a: 'i', c: TINTA }) }
      g.camara([[0, X, 920, 1.05], [0.9, X, 940, 1, 0.8, 'viaje']], () => {
        for (let i = n; i >= 0; i--) { const a = i < n ? va(t, T[i], 0.62, 'mesa') : 0, sy = cos(a * PI * 0.93); if (a >= 1) continue; if (i > 0 && t < T[i - 1]) { if (i <= n) g.rect(X - W / 2 + i * 5, YH + i * 7, W, H, 0, col(CREMA, TINTA, 0.08 + 0.05 * i)); continue }
          if (a > 0 && sy > 0) g.rect(X - W / 2 + 10, YH, W, H * min(1, sy + 0.12), 0, `rgba(38,36,24,${0.3 * sy})`)
          g.en(X, YH, { sx: 1 + 0.14 * sin(a * PI * 0.93), sy }, () => { g.c.translate(-X, -YH); if (!a) g.rect(X - W / 2 + 9, YH + 13, W, H, 0, 'rgba(38,36,24,.24)'); enC(g, () => g.forma(pRect(X - W / 2, YH, W, H), sy < 0 ? 'segundo' : 'papel', { sombra: false, fija: true, sem: i })); if (sy > 0.03) g.en(0, 0, { o: sy < 0.4 ? 0.49 : 1 }, () => hoja(i)) }) }
        enC(g, () => g.forma(pRect(X - W / 2 - 14, YH - 44, W + 28, 66), 'tema', { fija: true }))
        const m = va(t, 0.05, 0.3, 'borde') - va(t, 1.08, 0.35, 'in2'), u = va(paso(t, 24), 0.35, 0.7, 'sua'); if (m > 0.01) enC(g, () => g.dib(X - W / 2 + xm + wm * u + 900 * (1 - m), YM + 30, { r: 0.5 }, () => { g.forma([[-26, -14], [26, -14], [34, -70], [-34, -70]], 'segundo', { fija: true, sombra: false }); g.forma(pRect(-52, -420, 104, 352), 'tema', { fija: true }); g.forma(pRect(-52, -420, 104, 60), 'oscuro', { fija: true, sombra: false }) }))
      }, { acerca: 0.004 })
    }) }

  // 11 · la lista de compras: lo demás se tacha, y entre el pan y la leche queda un lead sin tachar
  { const PA = 372, Y = i => 470 + i * PA, T = [2.75, 3, null, 3.3, 3.55]
    pieza('x-docu-dorso', 'documento', { pal: 'rojo-mesa', hold: 5.8, que: 'La cámara baja por una lista de compras y entre el pan y la leche hay un lead para llamar', R: ['huevos', 'pan', 'llamar a|*Leo', 'leche', 'café'] }, (g, t, p) => {
      const W = 900, H = 2060, bor = Array.from({ length: 31 }, (_, i) => [90 + W * i / 30, 240 + (rnd(i, 3) - 0.5) * 34 + (i % 2) * 12])
      g.camara([[0, 510, 400, 1.24], [0.6, 540, Y(2) + 60, 1, 1.7, 'viaje']], () => g.en(540, 1270, { r: -1.6 * GR }, c => { c.translate(-540, -1270); const hoja = [...bor, [90 + W, 240 + H], [90, 240 + H]]
        g.poli(hoja.map(([x, y]) => [x + 12, y + 18]), 'rgba(38,36,24,.24)'); enC(g, () => g.forma(hoja, 'papel', { sombra: false, fija: true })); for (let i = 0; i < 11; i++) g.rect(90, Y(0) + 74 + i * PA / 2, W, 4, 0, col(CREMA, TINTA, 0.13))
        p.R.forEach((s, i) => { const lead = s.includes('*'), z = lead ? 184 : 236, yy = Y(i) - (lead ? 62 : 0), w = min(700, mide(s, { ...MANO, s: z })); if (lead) g.ficha(214, Y(i) + 4, 74, vida(t, { llega: 1.9, espera: 2.2, fin: 'pierde' })); else g.trazo([[166, Y(i) + 6], [252, Y(i) - 4]], { lw: 24, pincel: true, f0: 8, f1: 24 })
          aMano(g, s, 330, yy, z, { an: 600, lh: 0.9, k: va(paso(t, 12), 4.3, 0.35) }); if (T[i]) g.trazo(curva([[300, Y(i) + 34], [330 + w * 0.5, Y(i) + 2], [360 + w, Y(i) - 26]], 10), { t0: T[i], d: 0.24, lw: 17, pincel: true, c: 'tema' }) }) }), { acerca: 0.005 })
    }) }

  // 12 · dos llaves a mano miden cuánto escribió cada uno
  { const N = 14, llave = (x, y0, y1, w) => { const m = (y0 + y1) / 2, r = min(w * 0.5, (y1 - y0) / 4); return curva([[x, y0], [x + w * 0.42, y0 + r * 0.5], [x + w * 0.5, y0 + r * 1.3], [x + w * 0.5, m - r], [x + w, m], [x + w * 0.5, m + r], [x + w * 0.5, y1 - r * 1.3], [x + w * 0.42, y1 - r * 0.5], [x, y1]], 8) }
    pieza('x-docu-renglones', 'documento', { pal: 'verde-mesa', hold: 5.4, que: 'Dos llaves al margen miden cuánto escribió cada uno: media hoja contra una palabra', a: 'Vos,|media|hoja', b: 'Ella:', c: '*“ok”', m: 'ok' }, (g, t, p) => {
      const y = i => 330 + i * 60, n = floor(cl((t + 0.25) / 1.25) * N)
      g.camara([[0, 540, 960, 1]], () => {
        g.pliego(330, 930, 520, 1420, { r: -0.7 }); if (n) g.setter(142, 336, 64); for (let i = 0; i < n; i++) barra(g, 202, y(i), i === N - 1 ? 170 : 300 + 60 * rnd(i, 6), 30, col(CREMA, TINTA, 0.62))
        if (t > 1.3) { g.ficha(142, 1372, 40, { e: 'llena' }); g.txt(p.m, 206, 1366, { ...IMP, s: 124, a: 'i', c: TINTA }) }
        g.trazo(llave(620, y(0) - 26, y(N - 1) + 26, 78), { t0: 1.75, d: 0.75, lw: 15, c: 'tema' }); aMano(g, p.a, 716, 580, 172, { an: 290, lh: 0.94, cuanto: va(t, 2.45, 0.7, 'lin') })
        g.trazo(llave(620, 1312, 1430, 60), { t0: 3.45, d: 0.22, lw: 15, c: 'tema' }); aMano(g, p.b, 716, 1262, 140, { an: 270, cuanto: va(t, 3.7, 0.3, 'lin') }); if (t > 4) enC(g, () => aMano(g, p.c, 722, 1424, 176, { an: 270, k: va(paso(t, 12), 4.1, 0.3) }))
      }, { acerca: 0.006 })
    }) }

  // 13 · la hora se borra y se corrige tantas veces que la goma termina atravesando el papel
  { const T = [[-1, 0.7], [1.25, 1.85], [2.35, 2.8], [3.2, 3.6]], D = [0.5, 0.45, 0.38, 1.0], bor = (n, am, s) => Array.from({ length: n }, (_, i) => { const a = i / n * PI * 2, m = 1 + am * (rnd(i, s) - 0.5); return [sign(cos(a)) * abs(cos(a)) ** 0.75 * 330 * m, sign(sin(a)) * abs(sin(a)) ** 0.75 * 148 * m] }), AG = bor(38, 0.36, 4), MAN = pSuave(bor(22, 0.16, 6), 3)
    pieza('x-docu-agujero', 'documento', { pal: 'rojo-mesa', hold: 6, que: 'Una hora escrita en lápiz se borra y corrige hasta que la goma agujerea el papel', a: 'Contestado|a las', H: ['9:00', '11:30', '15:10', '19:45'] }, (g, t, p) => {
      const X = 540, Y = 1010, Z = 330, n = T.filter(q => t >= q[1]).length, zig = k => [X + sin(k * PI * 5) * 270, Y + 20 + sin(k * PI * 10) * 34 + (k - 0.5) * 90], i = T.findIndex(q => t < q[1] + D[T.indexOf(q)] + 0.12), act = i < 0 ? 3 : i, kb = cl((t - T[act][1]) / D[act]), ho = va(paso(t, 12), T[3][1] + 0.25, 0.85, 'out2')
      g.camara([[0, X, 960, 1], [T[3][1], X, 985, 1.1, 1.3, 'viaje']], () => {
        g.pliego(X, 960, 960, 1500, { r: -0.5 }); g.titular(p.a, 130, 440, { s: 146, an: 820, quieto: true })
        for (let j = 0; j < min(4, n); j++) g.en(X + (rnd(j, 2) - 0.5) * 60, Y + (rnd(j, 5) - 0.5) * 40, { r: (rnd(j, 7) - 0.5) * 0.12, o: 0.05 * (j < act ? 1 : kb) }, () => g.poli(MAN.map(q => [q[0] * 1.06, q[1] * 1.12]), TINTA))
        p.H.forEach((h, j) => { if (t < T[j][0]) return; const w = mide(h, { ...MANO, s: Z }), b = t < T[j][1] ? 0 : cl((t - T[j][1]) / D[j]), c = '#4d524c'; if (b > 0) g.txt(h, X, Y, { ...MANO, s: Z, c, o: 0.09 * (j === 3 ? 1 - ho : 1) }); if (b < 1) g.recorta(q => q.rect(X - w / 2 - 20, Y - Z, (w + 50) * (j ? va(paso(t, 24), T[j][0], 0.36, 'lin') : 1), Z * 2), () => g.txt(h, X, Y, { ...MANO, s: Z, c, o: 1 - b })) })
        if (ho > 0) { const e = (q, m) => q.map(v => [X + v[0] * m, Y + v[1] * m]), k = 0.25 + 0.75 * ho; g.poli(e(AG, k).map((q, m) => [q[0] + (q[0] - X) * (0.02 + 0.035 * rnd(m, 2)), q[1] + (q[1] - Y) * (0.03 + 0.07 * rnd(m, 3))]), '#e2dac4'); enC(g, () => g.forma(e(AG, k), '#a5a28d', { sombra: false, fija: true })); g.recorta(c => { e(AG, k).forEach((q, m) => m ? c.lineTo(...q) : c.moveTo(...q)); c.closePath() }, c => { c.beginPath(); c.rect(0, 0, 1080, 1920); e(AG, k).forEach((q, m) => m ? c.lineTo(q[0] + 9, q[1] + 24) : c.moveTo(q[0] + 9, q[1] + 24)); c.closePath(); c.fillStyle = 'rgba(30,28,18,.5)'; c.fill('evenodd') }) }
        for (let j = 0; j < n * 9; j++) { const q = zig(rnd(j, 1)), u = cl((t - T[floor(j / 9)][1] - 0.1 - rnd(j, 6) * 0.3) / 0.25); if (u > 0) g.en(q[0] + (rnd(j, 2) - 0.5) * 260 * u, q[1] + 90 + 130 * u * rnd(j, 3), { r: rnd(j, 4) * 6 }, () => g.rect(-14, -4, 14 + 22 * rnd(j, 5), 9, 4, col(g.P.ac, TINTA, 0.35))) }
        const lej = [X + 250, Y + 330], a = T[act][1], ida = va(t, a - 0.22, 0.2, 'sua'), vue = va(t, a + D[act], 0.24, 'sua'), q = zig(kb), P = [mix(mix(lej[0], zig(0)[0], ida), lej[0], vue), mix(mix(lej[1], zig(0)[1], ida), lej[1], vue)], F = ida >= 1 && vue <= 0 ? q : vue > 0 ? [mix(q[0], lej[0], vue), mix(q[1], lej[1], vue)] : P
        enC(g, () => g.dib(F[0], F[1], { r: -0.42 }, () => { g.forma(pRedondo(-130, -66, 260, 132, 30), 'tema', { fija: true }); g.forma(pRect(-18, -72, 154, 144), 'segundo', { fija: true, sombra: false }) }))
      }, { acerca: 0.003 })
    }) }

  // 14 · del abanico de chats a la hoja en blanco: la cámara se queda en el primer renglón
  pieza('x-docu-tarea', 'documento', { pal: 'petroleo-mesa', hold: 5.6, que: 'Un abanico de veinte chats se abre y la cámara baja a una hoja con tres renglones vacíos', a: 'Abrí|20 chats', b: 'Anotá|*tres cosas' }, (g, t, p) => {
    const ab = va(t, 0.05, 1, 'abre'), N = 20, Y1 = 2520, sp = i => g.sprite('14-ab' + i, 330, 540, () => { g.rect(18, 24, 300, 500, 0, 'rgba(38,36,24,.2)'); enC(g, () => g.forma(pRect(10, 12, 300, 500), i ? 'papel' : 'segundo', { sombra: false, fija: true, sem: i })); chat(g, 34, 66, 250, 6, 72, i + 11, { r: 21, h: 22 }) })
    g.camara([[0, 540, 900, 1], [2.05, 540, Y1 - 40, 1, 1.5, 'mesa'], [3.75, 560, Y1 - 60, 1.12, 1.1, 'viaje']], () => {
      g.titular(p.a, 90, 270, { t0: 0.25, s: 168 }); for (let i = 0; i < N; i++) { const a = mix(-0.06, 0.06, i / (N - 1)) + mix(-0.86, 0.86, i / (N - 1)) * ab; g.en(540, 1640, { r: a }, () => g.pega(sp(i % 4), -160, -920)) }
      g.pliego(540, Y1, 920, 1330, { r: 0.8, sem: 5 }, (c, w) => { g.titular(p.b, 76, 190, { s: 168, an: 770, quieto: true }); for (let i = 0; i < 3; i++) { const y = 650 + i * 250; g.txt(String(i + 1), 76, y, { ...K, s: 170, a: 'i', c: g.P.ac }); g.trazo([[220, y + 62], [w - 76, y + 62]], { lw: 8, fija: true, c: 'tinta' }) } })
      const m = va(t, 3.3, 0.7, 'viaje'); if (m > 0) lapiz(g, mix(1500, 330, m), mix(Y1 + 600, Y1 + 40, m), 760, 28)
    }, { acerca: 0.004 })
  })

  // 15 · el sobre que volvió: la dirección tachada, los motivos impresos y el único casillero marcado
  pieza('x-docu-devuelto', 'documento', { pal: 'rojo-mesa', hold: 5.8, que: 'La cámara baja por un sobre devuelto hasta el único motivo marcado', n: 'Caro', R: ['Se mudó', 'No existe', 'Nadie|*contestó'] }, (g, t, p) => {
    const Y = [1130, 1330, 1580], ap = va(t, 3.85, 0.45, 'sua')
    g.camara([[0, 540, 760, 1.1], [1.45, 540, 1210, 1.02, 1.4, 'viaje']], () => g.en(540, 1050, { r: -1.2 * GR }, c => { c.translate(-540, -1050)
      g.rect(66, 176, 980, 1720, 0, 'rgba(38,36,24,.24)'); enC(g, () => { g.forma(pRect(50, 150, 980, 1720), 'segundo', { sombra: false, fija: true }); g.forma(pRect(760, 220, 200, 236), 'papel', { fija: true, sem: 2 }) }); g.ficha(860, 338, 68, { e: 'perdida' })
      for (let i = 0; i < 3; i++) g.trazo(curva([[560, 292 + i * 46], [660, 276 + i * 46], [760, 304 + i * 46], [900, 284 + i * 46]], 8), { lw: 7, c: 'tema', fija: true })
      const z = min(270, 560 / mide(p.n, { ...MANO, s: 100 }) * 100), w = mide(p.n, { ...MANO, s: z }); g.txt(p.n, 130, 610, { ...MANO, s: z, a: 'i', c: TINTA }); barra(g, 134, 766, 600, 34, col(CREMA, TINTA, 0.5)); barra(g, 134, 836, 430, 34, col(CREMA, TINTA, 0.5))
      g.trazo([[110, 690], [130 + w * 0.6, 610], [170 + w, 540]], { t0: 0.45, d: 0.3, lw: 24, pincel: true, c: 'tema' }); g.trazo([[120, 850], [440, 800], [760, 742]], { t0: 0.8, d: 0.3, lw: 24, pincel: true, c: 'tema' })
      enC(g, () => g.forma(pRect(100, 980, 880, 780), 'papel', { fija: true, sem: 6 }))
      p.R.forEach((r, i) => { const v = i === 2; g.en(0, 0, { o: v ? 1 : 1 - 0.68 * ap }, () => { const R = r.split('|'); g.trazo([[160, Y[i] - 58], [276, Y[i] - 58], [276, Y[i] + 58], [160, Y[i] + 58], [160, Y[i] - 58]], { lw: 8, fija: true }); R.length > 1 || r.includes('*') ? g.titular(r, 330, Y[i] - (R.length - 1) * 62, { s: 124, an: 610, quieto: t < 0, t0: -2, clave: -1, resalta: false }) : g.txt(r, 330, Y[i], { ...K, s: g.entra(r, 600, 124, K), a: 'i', c: TINTA }) }) })
      const q = p.R[2].split('*')[1]; if (q) { const w2 = mide(q, { f: 's', s: 124 * 1.32, ls: -0.015 }); g.resalta(322, Y[2] + 92, min(620, w2 + 40), 92, va(paso(t, 12), 3.95, 0.4)) }
      g.trazo([[176, Y[2] - 6], [214, Y[2] + 40], [312, Y[2] - 88]], { t0: 3.35, d: 0.26, lw: 30, pincel: true, c: 'tema', f0: 8, f1: 40 })
    }), { acerca: 0.004 })
  })

  // 16 · el calco marca dónde se cortó cada chat; al levantarlo, todas las marcas caen en el mismo renglón
  { const T = [0.1, 1.25, 2.1, 2.8], D = [0.45, 0.5, 0.42, 0.36], FIN = 3.7, YC = 1130, DY = [-10, 12, 8, -14], PA = 118
    pieza('x-docu-calco', 'documento', { pal: 'rojo-mesa', hold: 6.4, que: 'Un papel de calcar marca la respuesta donde se corta cada chat y todas las marcas quedan en el mismo renglón', tit: 'Se van en|el mismo|*renglón', R: ['te cuento cómo trabajo', 'te paso el link', 'sale tanto', 'genial'] }, (g, t, p) => {
      // lo último que escribió cada setter se lee y la equis va al final. De la más larga a la más corta: las marcas de antes no tapan la que sigue
      const al = va(t, FIN, 0.6, 'viaje'), zR = p.R.map(s => g.entra(s, 600, 92, { ...IMP, w: 800 })), XM = p.R.map((s, i) => min(900, 256 + mide(s, { ...IMP, w: 800, s: zR[i] }) + 74))
      g.camara([[0, 540, 960, 1]], () => {
        T.forEach((a, i) => { const x = 540 + (i ? 1150 * (1 - va(t, a, D[i], 'viaje')) : 0) - 1150 * va(t, T[i + 1] ?? FIN, D[i + 1] ?? 0.55, 'viaje'); if (abs(x - 540) > 1100) return; g.pliego(x, 960, 900, 1560, { r: [-0.8, 0.9, -0.5, 1][i], sem: i }, () => { for (let j = 0; j < 8; j++) { const u = j === 7, yy = YC - 180 - (7 - j) * PA; quien(g, 110, yy, j % 2, 28); if (u) g.txt(p.R[i] || '', 166, yy, { ...IMP, w: 800, s: zR[i], a: 'i', c: TINTA }); else barra(g, 166, yy, 620 * (0.4 + 0.6 * rnd(j, i + 5)), 34) } }) })
        g.en(540, 960, { s: 1 + 0.035 * sin(al * PI * 0.8), r: -0.9 * GR * al }, c => { c.translate(-540, -960); c.fillStyle = `rgba(38,36,24,${0.12 + 0.1 * al})`; c.fillRect(110 + 16 * al, 330 + 30 * al, 880, 1190); c.fillStyle = `rgba(250,250,244,${mix(0.4, 0.8, al)})`; c.fillRect(100, 320, 880, 1190); g.rect(100, 320, 880, 1190, 0, null, 'rgba(120,124,112,.55)', 3); g.poli([[980, 1400], [980, 1510], [870, 1510]], 'rgba(200,200,186,.9)')
          T.forEach((a, i) => { const X = XM[i], Y = YC + DY[i], a0 = a + (i ? D[i] : 0.35) + 0.12, z = 50; g.trazo([[X - z, Y - z], [X + z, Y + z]], { t0: a0, d: 0.12, lw: 28, pincel: true, c: 'tema', f0: 8, f1: 24 }); g.trazo([[X + z, Y - z - 6], [X - z, Y + z]], { t0: a0 + 0.13, d: 0.12, lw: 28, pincel: true, c: 'tema', f0: 8, f1: 24 }) })
          g.titular(p.tit, 170, 486, { t0: FIN + 0.5, clave: FIN + 1.2, s: 150, an: 760 }); g.trazo([[150, YC + 110], [540, YC + 104], [930, YC + 108]], { t0: FIN + 1.2, d: 0.45, lw: 12, pincel: true }) })
      }, { acerca: 0.005 })
    }) }

  // 17 · un buen mensaje desarmado como un aparato: tres piezas con nombre que vuelven a encajar
  { const placa = (g, x, y, w, h, s, i) => { const d = 54, e = 44; g.forma([[x, y], [x + d, y - e], [x + w + d, y - e], [x + w, y]], 'segundo', { lw: 5.5, sem: i }); g.forma([[x + w, y], [x + w + d, y - e], [x + w + d, y + h - e], [x + w, y + h]], 'oscuro', { lw: 5.5, sem: i }); g.forma(pRect(x, y, w, h), 'tema', { sem: i, som: [0, -22], den: 0.3 }); g.txt(s, x + 46, y + h / 2 - 4, { ...IMP, s: g.entra(s, w - 92, 160, IMP), a: 'i', c: CREMA }) }
    pieza('x-docu-despiece', 'documento', { pal: 'petroleo', hold: 6.2, que: 'Un mensaje se separa en tres piezas con su nombre y se vuelve a armar', M: ['hola Caro', 'qué buscás?', 'te paso horario?'], R: ['saludo', 'pregunta', 'siguiente *paso'] }, (g, t, p) => {
      const k = va(t, 0.7, 1.1, 'viaje') - va(t, 4.35, 0.6, 'viaje'), H = 240, W = 830, X = 92, ys = i => 960 - H / 2 + (i - 1) * mix(H, 480, k) - 50 * k, tn = [1.75, 2.35, 2.95], gol = t > 4.95 && t < 5.11 ? sin((t - 4.95) / 0.16 * PI) * 9 : 0
      if (k > 0.02) for (const [x, y] of [[X + 640, 0], [X + W - 50, 0]]) g.trazo([[x, ys(0) + y], [x, ys(2) + H + 20]], { lw: 6, dash: [22, 20], fija: true, c: g.P.mu })
      for (let i = 2; i >= 0; i--) placa(g, X, ys(i) + gol, W, H, p.M[i], i)
      p.R.forEach((s, i) => { if (t < 4.3) g.titular(s, X + 6, ys(i) + H + 94, { s: 104, t0: tn[i], clave: tn[i] + 0.35, an: 860, tf: 4.12 }) })
    }) }

  nuevo('14-tijera', { w: 640, h: 330, p: { punta: [-320, 0] }, dib(g, o) { const a = 0.03 + 0.24 * (o.k ?? 0.5); for (const s of [-1, 1]) g.dib(0, 0, { r: s * a }, () => { g.forma([[-330, s * 4], [-290, s * -22], [-30, s * -46], [120, s * 16], [110, s * 72], [-30, s * 28]], s > 0 ? '#8b9596' : '#a9b2b1', { fija: true }); g.calada(pElipse(200, s * 76, 124, 82, 28), [pElipse(204, s * 77, 72, 40, 22)], 'tema', { fija: true }) }); g.forma(pElipse(0, 0, 20, 20, 12), 'tinta', { fija: true, sombra: false }) } })

  // 18 · la tijera separa un renglón de la hoja, y ese renglón sube a ser el título
  pieza('x-docu-recorta-frase', 'documento', { pal: 'azul', sobre: true, hold: 4.6, que: 'Una tijera corta el último renglón de una hoja y sube como tira arriba de la cabeza', a: '¿me pasás info?' }, (g, t, p) => {
    const X = 540, W = 860, tf = 4.35, yc = 1330, HT = 170, k = va(t, 0.75, 1.05, 'sua'), xc = mix(X + W / 2 + 30, X - W / 2 - 40, k), cae = va(t, 1.8, 0.16, 'in2'), su = va(t, 2.2, 0.34, 'viaje'), z = g.entra(p.a, W - 90, 124, K)
    g.recorte(X, 1200, { t0: 0, tf, modo: 'seca', r: -1 }, () => { g.forma(pRect(-W / 2, -130, W, 260), 'papel'); for (let i = 0; i < 2; i++) { quien(g, -W / 2 + 66, -58 + i * 96, i, 27); barra(g, -W / 2 + 122, -58 + i * 96, [560, 420][i], 30) } })
    if (su < 1) g.recorte(X, mix(yc + HT / 2 + 14 * cae, 232, su), { t0: 0, modo: 'seca', r: -1 + 3.2 * cae * (1 - su) }, () => { g.forma(pRect(-W / 2, -HT / 2, W, HT), 'papel', { sombra: t > 0.9 }); g.txt(p.a, 0, 0, { ...K, s: z }) })
    else g.tira(p.a, 540, 232, { t0: 2.54, tf, s: 118 })
    if (t > 0.35 && t < 2.3) { const sal = va(t, 1.85, 0.35, 'in2'); enC(g, () => g.objeto('14-tijera', mix(1500, xc + 300, va(t, 0.35, 0.35, 'borde')) - 900 * sal, yc - 4, { s: 600, k: abs(sin(paso(t, 12) * 9)) * (t > 0.75 ? 1 : 0.6) })) }
  })

  // 19 · la mano tapaba la segunda mitad de la frase
  pieza('x-docu-tapa-mitad', 'documento', { pal: 'verde', sobre: true, hold: 4.6, que: 'Una mano apoyada en un papel se corre y deja ver cómo terminaba la frase', a: 'hoy te contesto', b: 'si *llego' }, (g, t, p) => {
    const tf = 4.35, c = va(t, 1.9, 0.42, 'in2'); g.recorte(540, 1290, { t0: 0, tf, r: -1.5 }, () => { g.forma(pRect(-450, -210, 900, 420), 'papel'); aMano(g, p.a, -400, -96, 176, { an: 800 }); if (t > 1.7) aMano(g, p.b, -400, 92, 190, { an: 760, k: va(paso(t, 12), 2.6, 0.3) }) })
    if (t < 2.4) mano(g, 96 + 1100 * c + 900 * (1 - va(t, 0, 0.3, 'borde')), 1366 + 60 * c, 1240, 2)
  })

  // 20 · la hoja sale a tirones, como de un fax, y se entiende recién en el último
  { const T = [0.25, 1.15, 2.05], HV = [0, 158, 296, 466], RA = 1530
    pieza('x-docu-fax', 'documento', { pal: 'azul', sobre: true, hold: 4.8, que: 'Una hoja sale a tirones de una ranura y la frase se entiende en el último tirón', R: ['22:14', 'preguntó el', '*precio'] }, (g, t, p) => {
      const tf = 4.55; if (t >= tf) return; const tir = u => u <= 0 ? 0 : min(1, floor(u / 0.09 + 1) * 0.25), h = T.reduce((a, s, i) => a + (HV[i + 1] - HV[i]) * tir(paso(t - s, 24)), 0) + 26, y = RA - h, tem = T.some(s => t > s && t < s + 0.36) ? (floor(t * 24) % 2 ? 3 : -3) : 0, W = 800, Ys = [92, 226, 376]
      g.recorta(c => c.rect(0, 0, 1080, RA), () => enC(g, () => { g.forma(pRect(540 - W / 2 + tem, y, W, h + 60), 'papel', { fija: true }); p.R.forEach((s, i) => { const Y = y + Ys[i]; if (Y > RA + 90 || t < T[i]) return; const k = s[0] === '*', q = k ? s.slice(1) : s, st = k ? { f: 's' } : i ? K : { ...IMP, w: 800 }, z = g.entra(q, W - 140, k ? 210 : i ? 132 : 128, st), x = 540 - W / 2 + 60 + tem; if (k) g.resalta(x - 14, Y + 12, mide(q, { ...st, s: z }) + 34, z * 0.62, va(paso(t, 12), T[2] + 0.55, 0.3)); g.txt(q, x, Y, { ...st, s: z, a: 'i', c: TINTA }); if (!i) g.ficha(540 + W / 2 - 90 + tem, Y, 46) }) }))
      g.recorte(540, RA + 70, { t0: 0, modo: 'seca' }, () => { g.forma(pRedondo(-470, -84, 940, 190, 30), 'tema'); g.rect(-W / 2 - 20, -84, W + 40, 22, 11, TINTA) })
    }) }
}
