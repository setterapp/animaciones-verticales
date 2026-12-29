// 25 · Cierres: la última imagen. Algo que se guarda, se apaga, se cierra, queda abierto o te lo pasan. Ninguna resume lo dicho
{ const { pieza, nuevo, pr, va, mix, cl, rnd, ruido, paso, pose, vida, mide, TAU, TINTA, CREMA, TIZA, pRect: RE, pRedondo: RR, pElipse: EL, pSuave: SU } = V9, { sin, cos, abs, max, min, floor, exp, atan2, hypot, PI } = Math, G = PI / 180, F = 'cierre', S0 = { sombra: false }
  V9.familia(F, 'Cierres', 'La última imagen: algo que se guarda, se apaga, se cierra, queda abierto o te lo pasan')

  // ── Ayudas de la familia ──
  // valor que pasa por llaves [[t, ...v], …]; cada tramo arranca en su t y dura d
  const sigue = (t, K, d = 0.3, c = 'sua') => K.reduce((a, [ti, ...v], i) => i ? a.map((q, j) => mix(q, v[j], va(t, ti, d, c))) : v, [])
  const golpe = (t, t0, d = 0.16) => t > t0 && t < t0 + d ? sin((t - t0) / d * PI) : 0, tiembla = (t, t0, f = 16, z = 5) => t > t0 ? sin((t - t0) * f) * exp(-(t - t0) * z) : 0
  const alfaTiza = o => V9.alfa(TIZA, o), round1 = v => Math.round(v)
  // tiza con su apoyo oscuro debajo, para que se lea también sobre un plano claro
  const NEG = '#10160f', apoyo = (g, fn) => { g.en(6, 9, { o: 0.6 }, () => fn(NEG)); fn(); return fn() }
  // titular centrado en alto y en ancho sobre (x, y), tenga los renglones que tenga
  const centro = (g, s, x, y, o = {}) => { const b = g.titular(s, x, 0, { a: 'c', ...o, t0: 99, clave: 99, quieto: false }); return g.titular(s, x, y - b.y, { a: 'c', ...o }) }
  // cartulina con la frase y su palabra clave, arriba de la cabeza
  const cartel = (g, s, t0, o = {}) => { const q = { a: 'c', s: o.s || 104, an: o.an || 820, lin: 1 }, b = g.titular(s, 0, 0, { ...q, t0: 1e3 }); g.recorte(o.x ?? 540, o.y ?? 232, { t0, tf: o.tf, r: o.r ?? -1.6 }, () => { g.forma(RE(-b.w / 2 - 46, -b.z * 0.78, b.w + 92, b.z * 1.56), o.tono || 'papel', { fija: true }); g.titular(s, 0, 2, { ...q, t0: t0 + 0.1, paso: 0.04, clave: o.clave ?? t0 + 0.5 }) }) }
  // mano con la yema en (x, y); r 0 entra por la derecha, 90 por abajo. en: qué punto del dibujo se apoya. La manga sigue hasta salir del cuadro
  const mano = (g, x, y, s, r, { en = [440, 30], ...o } = {}) => { const e = s / 900, c = cos(r * G), q = sin(r * G), X = x + (en[0] * c - en[1] * q) * e, Y = y + (en[0] * q + en[1] * c) * e; if (o.capa !== 'delante') g.dib(X, Y, { s: e, r: r * G }, () => g.forma(RE(440, -120, 1600, 240), 'tema', { som: [0, -36] })); g.objeto('mano', X, Y, { s, r, ...o }) }
  // en noche, las cosas que se agarran siguen siendo de papel
  const conTinta = (g, pal, fn) => { const P = g.P; g.P = { ...V9.PAL[pal], mat: 'cartulina' }; try { g.con('cartulina', fn) } finally { g.P = P } }
  // barra de tiza: la punta que escribe es el extremo izquierdo. vuelta: cuánto rodó
  nuevo('25-tiza', { w: 260, h: 56, p: { punta: [-130, 0] }, dib(g, o) { g.forma([...EL(-116, 0, 14, 25, 10, PI / 2, PI * 1.5), [118, -28], ...EL(118, 0, 13, 28, 10, -PI / 2, PI / 2)], '#efe9db', { fija: true }); const v = ((o.vuelta || 0) % 1 + 1) % 1 * 2 - 1; if (o.vuelta != null && abs(v) < 0.9) g.rect(-96, 25 * v - 4, 150, 8, 4, 'rgba(29,36,33,.32)'); g.forma(EL(118, 0, 12, 27, 14), '#d5cdb9', { ...S0, fija: true }) } })
  nuevo('25-borrador', { w: 320, h: 150, p: { felpa: [0, 60] }, dib(g) { g.forma(RE(-150, 5, 300, 66), 'segundo', { fija: true, som: [0, -20] }); g.forma(RR(-160, -75, 320, 86, 22), 'tema', { fija: true, som: [0, -22] }) } })

  // ── Lámina ──
  // un rodillo baja por la última página y deja impreso lo que va pisando
  { const X = 60, Y = 130, W = 930, H = 1640, CX = X + W / 2 + 10, T = [[0, -160], [0.75, 545], [1.4, 700], [1.9, 860], [2.45, 1290], [3.0, 2080]]
    pieza('x-cier-colofon', F, { pal: 'petroleo', hold: 5.6, deriva: 0.015, que: 'Un rodillo baja por la última página de un libro y deja impreso el colofón, con el robot como marca del impresor', a: 'Compuesto|con tus propias|*palabras', marca: 'tumarca.com' }, (g, t, p) => {
      const c = cos(PI * va(t, 0.1, 0.95, 'sua')), d = 90 * (1 - c * c), y = sigue(t, T, 0.44, 'viaje')[0]
      g.forma(RE(-60, Y - 44, X + W + 104, H + 88), 'tema', { som: [-24, -20] }); for (let i = 3; i >= 0; i--) g.forma(RE(X, Y + i * 5, W + i * 9, H), 'papel', { lw: 4.5 })
      g.trama(RE(X, Y + 4, 34, H - 8), { den: 0.35 }); g.trama(RE(X + 34, Y + 4, 34, H - 8), { den: 0.15 })
      g.recorta(k => k.rect(0, 0, 1080, y), () => { centro(g, p.a, CX, 640, { s: 118, an: 800, quieto: true })
        for (const s of [-1, 1]) g.trazo([[CX + s * 190, 1130], [CX + s * 370, 1130]], { lw: 7, fija: true }); g.ia(CX, 1130, 290, { tipo: 'robot', gesto: t > 4.75 ? 'duerme' : t > 3.6 && t < 4.4 ? 'saluda' : 'parpadea' }); g.txt(p.marca, CX, 1385, { f: 'k', w: 700, s: g.entra(p.marca, 760, 112, { f: 'k', w: 700 }) }) })
      if (y > -100 && y < 2000) { for (const s of [-1, 1]) g.trazo([[CX + s * 400, y], [CX + s * 400, y + 130], [CX, y + 210], [CX, y + 300]], { lw: 17, c: 'tinta' }); g.forma(RR(CX - 36, y + 280, 72, 330, 34), 'oscuro', { som: [-14, 0] }); g.forma(RR(CX - 384, y - 62, 768, 124, 30), 'tema', { som: [0, -34] }); for (let i = 0; i < 3; i++) { const q = ((y / 46 + i * 0.9) % 2.7) - 1.35; if (abs(q) < 1.2) g.trazo([[CX - 350, y + 58 * sin(q)], [CX + 350, y + 58 * sin(q)]], { lw: 4, c: 'papel', fija: true }) } }
      // la anteúltima página, llena, se da vuelta y sale por la izquierda
      if (c > -0.98) { const x1 = X + W * c, q = v => mix(Y, Y + H, v); g.forma([[X, Y], [x1, Y - d], [x1, Y + H + d * 0.7], [X, Y + H]], c > 0 ? 'papel' : 'segundo', { som: [-30 * d / 90, 0] }); if (c > 0.05) for (let i = 0; i < 15; i++) g.trazo([[mix(X, x1, 0.13), q(0.1 + i * 0.053)], [mix(X, x1, i % 5 === 4 ? 0.5 : 0.88), q(0.1 + i * 0.053) - d * 0.5 * (0.5 - i / 15)]], { lw: 13, c: g.P.mu, fija: true }) }
    }) }

  // el libro se cierra sobre la ficha y la ficha queda de señalador
  { const X = 210, Y = 640, W = 620, H = 850, DX = 58, DY = 44, FY = Y + 250
    pieza('x-cier-contratapa', F, { pal: 'azul', hold: 5.2, que: 'Un libro se cierra hoja por hoja y una ficha queda asomada en el canto, donde habíamos quedado', tapa: 'Tus DMs', tit: 'Guardalo|para el *lunes' }, (g, t, p) => {
      const K = [va(t, 0.35, 0.75, 'sua'), va(t, 0.62, 0.75, 'sua'), va(t, 1.05, 1.05, k => k ** 2.3)], gol = tiembla(t, 2.1, 34, 8)
      const pag = (i, k) => { const c = cos(PI * (1 - k)), d = 80 * sin(PI * k), e = i === 2 ? 16 : 0, x1 = X + (W + e) * c, q = (u, v) => [mix(X, x1, u), mix(Y - e - d * u, Y + H + e + d * 0.6 * u, v)]
        g.forma([q(0, 0), q(1, 0), q(1, 1), q(0, 1)], i === 2 ? (c > 0 ? 'tema' : 'oscuro') : 'papel', { som: [-22, -16], den: i === 2 ? 0.3 : 0.15 })
        if (i < 2) for (let j = 0; j < 9; j++) g.trazo([q(0.14, 0.12 + j * 0.09), q(j % 4 === 3 ? 0.5 : 0.86, 0.12 + j * 0.09)], { lw: 11, c: g.P.mu, fija: true })
        else if (c > 0.05) { g.trazo([q(0.07, 0.02), q(0.07, 0.98)], { lw: 5 }); g.en(...q(0.53, 0.36), { sx: c }, () => { g.forma(RE(-205, -115, 410, 230), 'papel', { lw: 5 }); g.txt(p.tapa, 0, 0, { f: 'k', w: 700, c: TINTA, s: g.entra(p.tapa, 350, 96, { f: 'k', w: 700 }) }) }) } }
      g.camara([[0, 370, 1010, 0.9], [0.75, 540, 960, 1, 1.35]], () => {
        g.en(gol * 5, gol * 8, {}, () => {
          for (const i of [2, 1, 0]) if (K[i] < 0.5) pag(i, K[i])
          g.forma([[X - 12, Y + 4], [X + W + DX + 16, Y + DY - 12], [X + W + DX + 16, Y + H + DY + 18], [X + DX - 10, Y + H + DY + 18], [X - 12, Y + H + 10]], 'oscuro')
          const lado = u => { g.forma([[X + W, Y], [X + W + DX * u, Y + DY * u], [X + W + DX * u, Y + H + DY * u], [X + DX * u, Y + H + DY * u], [X, Y + H]], 'papel', { lw: 5 }); for (let v = 0.2; v < u; v += 0.2) g.trazo([[X + W + DX * v, Y + DY * v], [X + W + DX * v, Y + H + DY * v], [X + DX * v, Y + H + DY * v]], { lw: 2.5, fija: true, c: g.P.mu }) }
          lado(1); const dib = () => g.ficha(X + W + 40, FY + 20, 88, { r: gol * 0.3 })
          if (K[0] < 0.9) { g.forma(RE(X, Y, W, H), 'papel'); for (let j = 0; j < 9; j++) g.trazo([[X + 80, Y + 100 + j * 76], [X + (j % 4 === 2 ? 330 : 520), Y + 100 + j * 76]], { lw: 11, c: g.P.mu, fija: true }); dib() } else { dib(); lado(0.45); g.forma(RE(X, Y, W, H), 'papel') }
          for (const i of [0, 1, 2]) if (K[i] >= 0.5) pag(i, K[i]) })
        for (const [a, b, l] of [[0, 0, 60], [0, 70, 84], [0, 150, 50]]) { const u = t - 2.12; if (u > 0 && u < 0.45) for (const s of [-1, 1]) { const x0 = s < 0 ? X - 34 : X + W + DX + 34; g.trazo([[x0 + s * (40 * u * 2 + a), Y + H - b], [x0 + s * (40 * u * 2 + l), Y + H - b - 10]], { lw: 8, k0: cl(u / 0.45) }) } }
      })
      g.titular(p.tit, 90, 270, { t0: 2.65, clave: 3.3, s: 150 })
    }) }

  // todo lo que estaba en la lámina se aplasta y entra en la caja, en el orden inverso al que salió
  { const Q = [['reloj', 270, 560, 330, { hora: 5 }], ['telefono', 770, 540, 420, {}], ['silla', 290, 930, 200, {}], ['sobre', 770, 930, 400, {}]].reverse(), T = [0.55, 1.05, 1.45, 1.8], Y = 1330
    pieza('x-cier-a-la-caja', F, { pal: 'petroleo', hold: 5, que: 'Un sobre, una silla, un teléfono y un reloj se aplastan y entran en una caja; la tapa baja y larga el aire', caja: 'sistema', tit: 'Cada cosa|en su *lugar' }, (g, t, p) => {
      const cie = va(t, 2.45, 0.4, 'in2'), pl = golpe(t, 2.8, 0.3) - 0.35 * golpe(t, 3.1, 0.2), o = { s: 780, k: 1 - cie, tx: p.caja }, ref = T.reduce((a, q) => a + golpe(t, q + 0.62, 0.14), 0)
      const caja = capa => g.en(540, Y + 219, { sy: 1 - 0.07 * pl - 0.02 * ref, sx: 1 + 0.03 * pl }, () => g.objeto('caja', 0, -219, { ...o, capa }))
      g.piso(Y + 219); caja('atras')
      Q.forEach(([n, x, y, s, q], i) => { const u = t - T[i], f = va(paso(u, 24), 0, 0.2, 'in2'), k = va(u, 0.2, 0.44, 'in2'); if (u > 0.66) return; g.en(mix(x, 540, va(u, 0.14, 0.4, 'sua')), mix(y, Y + 40, k) - 70 * sin(PI * cl((u - 0.14) / 0.4)) * (1 - k), { sy: mix(1, 0.1, f), sx: 1 + 0.12 * f, r: 0.05 * sin(PI * k) * (x < 540 ? 1 : -1) }, () => g.objeto(n, 0, 0, { s, ...q })) })
      caja('delante')
      const a = t - 2.82; if (a > 0 && a < 0.7) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x0 = 540 + s * (318 + 60 * pr(a, 0, 0.5)), y0 = Y - 64 - i * 26; g.trazo(SU([[x0, y0], [x0 + s * 60, y0 - 14 - i * 10], [x0 + s * (120 + i * 16), y0 + 4 - i * 16], [x0 + s * (170 - i * 20), y0 - 26 - i * 20]], 8, false), { lw: 9, k: va(a, i * 0.05, 0.22), k0: va(a, 0.22 + i * 0.05, 0.4) }) }
      g.titular(p.tit, 90, 560, { t0: 2.95, clave: 3.6, s: 168, an: 900 })
    }) }

  // ── Plano ──
  { const N = 6, M = 8, PA = 152, SOLA = [3, 5], T = i => 0.45 + i * 0.24
    pieza('x-cier-una-sola', F, { pal: 'rojo-plano', hold: 5.8, deriva: 0, que: 'Las fichas atendidas se retiran por filas y en el papel vacío queda una sola, que empieza a vaciarse', tit: 'Esta te está|*esperando' }, (g, t, p) => {
      const X = i => 540 + (i - (N - 1) / 2) * PA, Y = j => 428 + j * PA, sx = X(SOLA[0]), sy = Y(SOLA[1])
      g.camara([[0, 540, 960, 1], [2.75, sx, sy - 90, 2.5, 1.35, 'viaje']], () => {
        for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { if (i === SOLA[0] && j === SOLA[1]) continue; const s = j % 2 ? -1 : 1, k = va(t, T(j) + (s > 0 ? N - 1 - i : i) * 0.035, 0.5, 'in2'); if (k < 1) g.ficha(X(i) + s * 1100 * k, Y(j), 54, { e: 'atendida' }) }
        g.ficha(sx, sy, 54, t < 4.35 ? {} : { e: 'espera', k: (t - 4.35) * 0.16 })
      })
      g.titular(p.tit, 90, 330, { t0: 3.35, clave: 3.95, s: 150 })
    }) }

  // ── Expediente ──
  nuevo('25-lapicera', { w: 700, h: 80, p: { punta: [350, 0] }, dib(g) { g.forma([[350, 0], [318, -9], [250, -26], [250, 26], [318, 9]], 'claro', { lw: 4, sombra: false }); g.forma(RE(-290, -33, 545, 66), 'papel', { som: [0, -18], den: 0.2 }); g.forma(RE(-250, -9, 490, 18), 'tema', { lw: 3, sombra: false }); g.forma(RR(-350, -36, 90, 72, 16), 'tema', { sombra: false }); g.forma(RR(-346, -54, 220, 24, 10), 'oscuro', { sombra: false }) } })
  pieza('x-cier-tu-renglon', F, { pal: 'petroleo-mesa', hold: 5.2, que: 'Una hoja con todo completo menos el último renglón; una lapicera gira en la mesa y frena apuntando a la casilla', tit: 'Tu semana', R: ['Entran por: reels', 'Contesta: Mati', 'Seguimiento: día 3', 'Tu tasa de agenda: _'] }, (g, t, p) => {
    const n = p.R.length - 1, C = [650, 1375], u = cl(t / 2.7)
    g.camara([[0, 540, 960, 1], [2.75, 530, 1080, 1.12, 1.3, 'viaje']], () => {
      const d = g.documento(530, 730, 900, 880, { r: -1.5, tit: p.tit, R: p.R, vivo: n, tv: 2.7, s: 66 }), v = d.v[n], a = atan2(v.y + 26 - C[1], v.x + 20 - C[0]) - TAU * 3.4 * (1 - u) ** 2.4 + 0.02 * tiembla(t, 2.6, 22, 6), L = 0.94 * hypot(v.y + 26 - C[1], v.x + 20 - C[0])
      g.con('cartulina', () => { g.dib(C[0] + 14, C[1] + 22, { r: a }, () => g.poli(RR(-L * 1.0, -26, L * 1.96, 52, 20), 'rgba(38,36,24,.3)')); g.objeto('25-lapicera', ...C, { s: L * 2, r: a / G }) })
    }, { acerca: 0.006 })
  })

  { const H = [[250, 480, -14, 'segundo'], [820, 610, 11, 'papel'], [330, 1080, 7, 'papel'], [800, 1180, -9, 'segundo'], [560, 800, 3, 'papel']]
    pieza('x-cier-carpeta', F, { pal: 'verde-mesa', hold: 5.2, que: 'Las hojas de la mesa se juntan de una pasada, se emparejan, entran en la carpeta y la solapa cambia de palabra', a: 'Pendiente', b: 'Revisado el *lunes' }, (g, t, p) => {
      const j = va(t, 0.25, 0.85, 'viaje'), par = va(t, 1.32, 0.1, 'in2') * 0.6 + va(t, 1.62, 0.1, 'in2') * 0.4, sal = -52 * (golpe(t, 1.08, 0.34) + golpe(t, 1.42, 0.3)), en = va(t, 1.95, 0.75, 'sua'), CY = 1230, sube = va(t, 0.75, 0.75, 'borde'), dy = 1200 * (1 - sube), gol = 10 * golpe(t, 2.62, 0.16), o = { s: 900 }, cam = va(t, 2.95, 0.5, 'viaje')
      g.camara([[0, 540, 960, 1], [2.45, 540, 1130, 1.06, 1.0, 'viaje']], () => g.con('cartulina', () => {
        if (dy < 1190) g.objeto('carpeta', 540, CY + dy + gol, { ...o, capa: 'atras' })
        H.forEach(([x, y, r, tn], i) => { const q = (i - 2) * (1 - par), X = mix(x, 540 + q * 20, j), Y = mix(y, 590 + q * 14, j) + sal + 560 * en; g.dib(X, Y, { r: mix(r, q * 2.2, j) * G }, () => { g.forma(RE(-320, -330, 640, 660), tn, { sem: i }); if (i === 4 || j < 1) for (let l = 0; l < 6; l++) g.trazo([[-240, -230 + l * 84], [[220, 150, 236, 60, 200, 120][(l + i) % 6], -230 + l * 84]], { lw: 12, c: g.P.mu, fija: true }) }) })
        if (dy < 1190) { g.objeto('carpeta', 540, CY + dy + gol, { ...o, capa: 'delante' }); const x = 190, y = CY + dy + gol - 30, w = 700, h = 210
          g.rect(x - 14, y - 14, w + 28, h + 28, 0, g.tono('oscuro')); g.recorta(c => c.rect(x, y, w, h), () => { g.rect(x, y, w, h, 0, TINTA); const q = (dx, s, cl2) => { const a = g._papel; g._papel = true; g.en(dx, 0, {}, () => { g.rect(x, y, w, h, 0, CREMA); g.rect(x + w - 5, y, 5, h, 0, 'rgba(29,36,33,.4)'); centro(g, s, x + w / 2, y + h / 2, { s: 124, an: w - 70, lin: 1, ...cl2 }) }); g._papel = a }
            if (cam < 1) q(-(w + 30) * cam, p.a, { quieto: true }); if (cam > 0) q((w + 30) * (1 - cam), p.b, { t0: -1, clave: 3.6 }) }) }
      }), { acerca: 0.004 })
    }) }

  // ── Teatro ──
  { const FI = [[108, 'rulos', 'lead', 1], [278, 'corto', 'setter', 1], [972, 'corto', 'setter', -1], [802, 'largo', 'lead', -1]], AL = 570, Y = 1590
    pieza('x-cier-saludo', F, { pal: 'verde-teatro', hold: 5.4, que: 'Las figuras salen a saludar en fila y le tienden la mano a un lugar vacío en el medio', tit: 'El que falta|sos *vos' }, (g, t, p) => {
      const luz = t > 2.75 ? 1 : 0; g.camara([[0, 540, 1090, 1.1], [2.3, 540, 960, 1, 0.9, 'viaje']], () => {
      g.tablas(1500); if (luz) { g.poli([[500, -40], [580, -40], [690, 1590], [390, 1590]], 'rgba(243,235,216,.2)'); g.elip(540, 1590, 150, 34, CREMA) }
      FI.forEach(([x, pelo, rol, m], i) => { const c = i === 1 || i === 3, T = 0.05 * (i % 2); g.figura(x - m * 760, Y, AL, { rol, pelo, lleva: null, ropa: ['papel', 'segundo', 'papel', 'segundo'][i], hace: [[-0.32 + T, 'camina', m * 760, 1.35], [1.15, 'ofrece'], [1.55, 'cansado'], [2.1, 'ofrece'], ...(c ? [[2.75, 'senala']] : [])] }) }) })
      g.telon({ an: 44 }); g.titular(p.tit, 540, 470, { a: 'c', t0: 3.1, clave: 3.85, s: 168, an: 860 })
    }) }

  // la lámpara que los teatros dejan prendida toda la noche; el robot se queda al lado y todavía atiende a uno
  { const PI0 = 1420, NU = [[90, 1640, 78], [330, 1625, 86], [580, 1648, 80], [820, 1622, 88], [1010, 1650, 76], [200, 1800, 104], [470, 1790, 110], [740, 1806, 104], [970, 1795, 108]]
    pieza('x-cier-luz-guardia', F, { pal: 'petroleo-teatro', hold: 6, deriva: 0.02, que: 'El público se va, se apagan las luces y en el escenario queda una lámpara prendida con el robot al lado', tit: 'Alguien se queda|de *guardia' }, (g, t, p) => {
      const n = t < 1.35 ? 0 : t < 1.62 ? 1 : t < 1.9 ? 2 : 3, rx = [0, 760, 560, 440][n], cam = cl((paso(t, 8) - 2.15) / 1.0), X = mix(1250, 760, cam), hop = cam > 0 && cam < 1 && floor(t * 8) % 2 ? 14 : 0
      g.tablas(PI0); g.telon({ an: 120 })
      // halo de papel en dos aros, sin degradado
      if (n) { g.circ(540, 930, 300, 'rgba(243,235,216,.13)'); g.circ(540, 930, 190, 'rgba(243,235,216,.17)') }
      g.con('cartulina', () => { g.forma([[430, PI0 + 44], [450, PI0 + 8], [630, PI0 + 8], [650, PI0 + 44]], 'tinta'); g.forma(RE(529, 1010, 22, PI0 - 1000), 'tinta', S0); g.forma(EL(540, 925, 62, 72, 24), n ? 'papel' : 'claro', S0); g.forma(RE(506, 985, 68, 40), 'tinta', S0) })
      for (const a of [-1, -0.36, 0.36, 1]) g.linea(EL(540, 925, 88 * abs(a), 102, 20, a < 0 ? PI / 2 : -PI / 2, a < 0 ? PI * 1.5 : PI / 2), TINTA, 6); g.linea([[455, 925], [625, 925]], TINTA, 6)
      if (cam > 0) g.ia(X, PI0 + 26 - 130 - hop, 300, { tipo: 'robot', gesto: t > 4.2 && t < 5 ? 'saluda' : 'parpadea' })
      const fx = mix(-120, 316, va(t, 3.35, 0.95, 'borde')); if (t > 3.35) g.ficha(fx, PI0 - 44, 66, { ...vida(t, { llega: 3.35, espera: 1.15 }), r: t > 4.5 ? 0 : (fx - 316) / 66 })
      if (n) g.calada(RE(-60, -60, 1200, 2040), [EL(540, 1130, rx, rx * 0.98, 70)], g.tono('oscuro') && '#0d2227', { fija: true })
      NU.forEach(([x, y, r], i) => { const s = x < 540 ? -1 : 1, T = 0.1 + rnd(i, 4) * 0.45, k = va(t, T, 1.15, 'in2'), b = k > 0 && floor(t * 8 + i) % 2 ? 10 : 0; if (k < 1) g.con('cartulina', () => g.dib(x + s * 800 * k, y - 26 * cl(k * 9) - b, { s: r / 100 }, () => { g.forma(SU([[-60, 90], [60, 90], [180, 150], [215, 260], [215, 600], [-215, 600], [-215, 260], [-180, 150]], 5), i % 2 ? 'tinta' : 'oscuro', { sem: i }); g.forma(EL(0, 0, 100, 108, 24), 'tinta', { sem: i }) })) })
      g.titular(p.tit, 540, 330, { a: 'c', t0: 2.95, clave: 3.75, s: 124, an: 900 })
    }) }

  { const X = 720, S = 500, PY = 1510, x0 = X - 0.411 * S, x1 = X + 0.411 * S
    pieza('x-cier-pasa', F, { pal: 'azul-teatro', hold: 5.6, que: 'La lead golpea una vez más, la puerta se abre, la luz cae hacia afuera y ella entra; la puerta queda abierta', tit: '*Pasá' }, (g, t, p) => {
      const k = va(t, 1.3, 0.7, 'viaje'), luz = va(paso(t, 24), 1.4, 0.6, 'sua'), go = golpe(t, 0.55, 0.14) + golpe(t, 0.95, 0.14), o = { s: S, k: k * 0.92, espejo: true, dentro: 'papel' }, y = PY - S * 500 / 560, u = va(t, 2.75, 1.0, 'lin'), ad = t > 2.75
      g.tablas(PY, { tono: 'oscuro' })
      if (luz > 0) g.poli([[x0, PY], [x1, PY], [mix(x1, 1010, luz), mix(PY, 1960, luz)], [mix(x0, 60, luz), mix(PY, 1960, luz)]], '#f3ebd8')
      g.objeto('puerta', X + go * 5, y, { ...o, capa: 'atras' })
      const f = { e: 'espera', k: 0.8 * (1 - va(t, 1.55, 0.5)) }, lead = (x, yy, al, hace) => g.figura(x, yy, al, { rol: 'lead', hace, ficha: f })
      if (ad && u < 1) g.recorta(c => c.rect(x0, 0, x1 - x0, PY), () => lead(610 + 300 * u, mix(PY + 20, PY - 6, u), mix(760, 590, u), [[2.75, 'camina', 0.01, 1]].slice(1).concat([[0, ['camina', 'camina2', 'camina3', 'camina4'][floor(t * 9) % 4]]])))
      g.objeto('puerta', X + go * 5, y, { ...o, capa: 'delante' })
      if (!ad) lead(318, PY + 60, 780, [[0, 'espera'], [0.35, 'golpea'], [1.25, 'espera'], [2.0, 'camina', 292, 0.8]])
      g.telon({ an: 80 }); g.titular(p.tit, 540, 370, { a: 'c', t0: 3.35, clave: 3.45, s: 290, an: 800 })
    }) }

  // ── Noche ──
  { const B = 1180, TE = [[-60, 2000], [-60, B], [60, B - 110], [190, B], [190, B - 40], [300, B - 40], [300, B - 170], [350, B - 170], [350, B - 130], [430, B - 210], [610, B - 40], [610, B], [700, B], [820, B - 150], [940, B], [980, B - 90], [1140, B - 90], [1140, 2000]], ES = [[130, 330], [420, 250], [930, 300], [250, 640], [700, 560], [960, 760], [90, 860], [560, 830]]
    pieza('x-cier-luna', F, { pal: 'noche', hold: 5.8, deriva: 0.02, que: 'La luna es una ficha que baja por sus fases, se esconde detrás de los techos y queda la rendija de un mostrador con luz', a: 'buenas', b: 'noches' }, (g, t, p) => {
      const k = va(t, 0, 2.7, 'trayecto'), x = mix(850, 395, k), y = mix(360, 1290, k * k * 0.75 + k * 0.25), kl = pr(t, 2.55, 0.12), sy = 1500, S = 640
      ES.forEach(([a, b], i) => { if ((floor(t * 3) + i) % 9) g.circ(a, b, 5 + i % 3 * 2, TIZA) })
      g.ficha(x, y, 128, { e: 'espera', k: 0.62 * k }); g.forma(TE, 'papel', { lw: 10 }); for (const [a, b, c] of [[60, B - 50, 60], [430, B - 130, 80], [820, B - 70, 60]]) g.trazo([[a - c * 0.5, b], [a + c * 0.5, b]], { lw: 6 })
      g.objeto('mostrador', 540, sy, { s: S, capa: 'atras' }); g.rect(540 - 0.42 * S, sy - 0.41 * S, 0.84 * S, 0.56 * S, 0, g.P.bg); if (kl > 0) g.rect(540 - 0.41 * S, sy + 0.05 * S, 0.82 * S, 0.1 * S, 0, CREMA)
      g.objeto('mostrador', 540, sy, { s: S, k: 0.86, capa: 'delante' })
      g.tiza(p.a, 540, 400, { t0: 2.95, s: 300, cada: 0.055 }); g.tiza(p.b, 540, 660, { t0: 3.4, s: 300, cada: 0.055 })
    }) }

  // ── Noche sobre la persona ──
  // el borrador pasa en tres franjas y en la del medio salta por arriba de una palabra
  { const PO = [[205, 1135, -4], [540, 1122, 2], [872, 1140, 3], [190, 1462, 3], [545, 1478, -2], [890, 1455, -4]], FR = [[1040, 1212, 1], [1212, 1392, -1], [1392, 1560, 1]], T = [1.15, 1.72, 2.42], D = [0.5, 0.62, 0.5]
    pieza('x-cier-queda-palabra', F, { pal: 'noche', sobre: true, hold: 4.6, que: 'El pecho lleno de anotaciones; el borrador pasa en tres franjas y salta por arriba de una palabra, que queda sola', a: 'contestá', notas: ['horario', 'día 3', 'precio', 'agenda', 'quién sigue', 'después'] }, (g, t, p) => {
      const s = min(260, 770 / mide(p.a, { f: 's', s: 100, w: 700 }) * 100), w = mide(p.a, { f: 's', s, w: 700 }), xb = i => { const k = va(t, T[i], D[i], 'sua'); return FR[i][2] > 0 ? mix(-60, 1140, k) : mix(1140, -60, k) }
      const notas = () => { p.notas.slice(0, 6).forEach((n, i) => { for (const [d, c] of [[5, NEG], [0, TIZA]]) g.txt(n, PO[i][0] + d, PO[i][1] + d, { f: 'h', w: 700, s: g.entra(n, 300, 92, { f: 'h', w: 700 }), r: PO[i][2] * G, c }) }); for (const P of [[[330, 1130], [372, 1118], [412, 1128]], [[672, 1126], [716, 1112], [756, 1130]], [[88, 1510], [180, 1498], [300, 1512]], [[108, 1200], [84, 1290], [112, 1392]], [[968, 1206], [998, 1290], [970, 1390]], [[770, 1512], [880, 1502], [1000, 1510]]]) g.trazo(SU(P, 8, false), { lw: 8 }) }
      if (t < T[2] + D[2]) g.recorta(c => FR.forEach(([a, b, d], i) => d > 0 ? c.rect(xb(i), a, 1200, b - a) : c.rect(-60, a, xb(i) + 60, b - a)), notas); g.en(0, 0, { o: 0.1 * va(t, T[0], 0.3) }, notas)
      apoyo(g, c => g.tiza(p.a, 540, 1300, { s, seca: true, c }))
      // polvo que baja y se queda alrededor
      for (let i = 0; i < 46; i++) { const f = i % 3, x = 60 + 960 * rnd(i, 3), kx = FR[f][2] > 0 ? x / 1080 : 1 - x / 1080, u = t - T[f] - D[f] * kx; if (u < 0 || (f === 1 && abs(x - 540) < w / 2 + 30)) continue; g.circ(x, FR[f][1] - 20 - 120 * rnd(i, 5) + 40 * va(u, 0, 0.7), 2.5 + 4 * rnd(i, 7), alfaTiza(0.35 + 0.4 * rnd(i, 9))) }
      const f = t < T[0] ? -1 : t < T[1] ? 0 : t < T[2] ? 1 : 2, sal = va(t, T[2] + D[2], 0.3, 'in2'), lle = va(t, 0.75, 0.4, 'borde'); if (t > 0.75 && sal < 1) { const i = max(0, f), x = xb(i), cerca = i === 1 ? cl((w / 2 + 210 - abs(x - 540)) / 150) : 0, e = cerca * cerca * (3 - 2 * cerca), y = (FR[i][0] + FR[i][1]) / 2 + 6 * sin(t * 40) * (f >= 0 ? 1 : 0); conTinta(g, 'bordo', () => g.dib(x + (f < 0 ? 150 * lle - 90 : 0) + 200 * sal, y - 178 * e + (1 - lle) * 500, { s: 1 + 0.12 * e, r: 0.12 * sin(t * 13) - 0.1 * e }, () => g.objeto('25-borrador', 0, 0, { s: 300 }))) }
      g.trazo([[540 - w / 2 + 10, 1300 + s * 0.44], [540, 1300 + s * 0.42], [540 + w / 2 - 10, 1300 + s * 0.43]], { t0: 3.15, d: 0.3, lw: 13 })
    }) }

  // la doble raya con que se cierra una cuenta; en la segunda la tiza se parte
  pieza('x-cier-doble-raya', F, { pal: 'noche', sobre: true, hold: 4, que: 'Debajo de la última frase se traza una raya y otra pegada, como al cerrar una cuenta; la tiza se parte al final', a: 'muy simple' }, (g, t, p) => {
    const b = apoyo(g, c => g.tiza(p.a, 540, 1215, { t0: 0.15, s: 260, cada: 0.07, an: 760, c })), x0 = b.x0 - 6, x1 = b.x1 + 16, TW = [...p.a].length * 0.07 + 0.15, T1 = TW + 0.35, T2 = T1 + 0.48, k1 = va(t, T1, 0.3, 'sua'), k2 = va(t, T2, 0.22, 'in2'), rota = t - T2 - 0.22, y = i => 1370 + i * 48
    apoyo(g, c => { g.trazo([[x0, y(0) + 4], [540, y(0) - 4], [x1, y(0) - 6]], { k: k1, lw: 15, c }); g.trazo([[x0 + 8, y(1) + 3], [540, y(1) - 3], [x1 + 34, y(1) - 9]], { k: k2, lw: 17, c }) })
    const P = t < TW ? [mix(b.x0, b.x1, cl((t - 0.15) / (TW - 0.15))), 1215 + 60 * sin(t * 34)] : t < T1 + 0.3 ? [mix(t < T1 ? mix(b.x1, x0, va(t, TW, 0.33, 'sua')) : x0, x1, k1), mix(1215, y(0), va(t, TW, 0.33, 'sua'))] : t < T2 ? [mix(x1, x0, va(t, T1 + 0.3, 0.17, 'sua')), y(0) + 48 * va(t, T1 + 0.3, 0.17) - 40 * sin(PI * cl((t - T1 - 0.3) / 0.17))] : [mix(x0, x1 + 34, k2), y(1)]
    conTinta(g, 'bordo', () => { const media = (x, y, r, m) => g.dib(x, y, { r }, () => g.recorta(c => m ? c.rect(-20, -60, 300, 120) : c.rect(-150, -60, 130, 120), () => g.objeto('25-tiza', 0, 0, { s: 260 })))
      if (rota < 0) g.objeto('25-tiza', P[0] + 130 * cos(-0.7), P[1] + 130 * sin(-0.7) * (1), { s: 260, r: -40 })
      else if (rota < 1) { media(P[0] + 84 - 150 * rota, P[1] - 80 + 1500 * rota * rota - 520 * rota, -0.7 + 5 * rota, true); media(P[0] + 99 - 520 * rota, P[1] - 84 + 1500 * rota * rota, -0.7 - 6 * rota, false) } })
    for (let i = 0; i < 12; i++) if (rota > 0 && rota < 0.8) g.circ(x1 + 40 + (rnd(i, 1) - 0.85) * 420 * rota, y(1) - 12 + (rnd(i, 2) - 0.7) * 200 * rota + 900 * rota * rota, 3 + 4 * rnd(i, 3), alfaTiza(0.9))
  })

  pieza('x-cier-deja-tiza', F, { pal: 'noche', sobre: true, hold: 4.6, que: 'La tiza escribe dos palabras, se acuesta en la repisa, rueda hacia el que mira y queda quieta, ofrecida', a: 'te toca' }, (g, t, p) => {
    const Y = 1165, b = apoyo(g, c => g.tiza(p.a, 540, Y, { t0: 0.1, s: 270, cada: 0.1, an: 860, c })), TW = [...p.a].length * 0.1 + 0.1, ac = va(t, TW + 0.12, 0.38, 'sua'), cae = va(t, TW + 0.5, 0.14, 'in2'), R0 = TW + 1.0, ru = va(t, R0, 1.15, V9.cb(0.45, 0, 0.35, 1)), vai = -0.02 * tiembla(t, R0 + 1.1, 9, 4), k = ru + vai, RAYA = 1318
    g.trazo([[120, RAYA + 6], [400, RAYA], [700, RAYA + 5], [960, RAYA]], { lw: 13 })
    const ex = mix(b.x0, b.x1, cl((t - 0.1) / (TW - 0.1))), ey = Y + 62 * sin(t * 31), r = mix(-0.75, 0, ac), s = mix(1, 2.15, k), x = mix(ex + 95, 540, ac), y = mix(mix(ey - 88, RAYA - 70, ac), RAYA - 30, cae) + 142 * k
    if (cae >= 1) g.elip(540 + 10, y + 34 * s, 122 * s, 13 * s, 'rgba(5,8,7,.55)')
    conTinta(g, 'bordo', () => g.dib(x, y + 6 * abs(tiembla(t, TW + 0.64, 30, 9)), { s, r }, () => g.objeto('25-tiza', 0, 0, { s: 260, vuelta: cae >= 1 ? k * 2.35 : null })))
  })

  // ── Cartulina sobre la persona ──
  pieza('x-cier-cortina', F, { pal: 'verde', sobre: true, hold: 5, que: 'En un kiosco de papel alguien saluda, la persiana baja a tirones y queda pegado un papelito escrito a mano', a: 'mañana|seguimos|con esto' }, (g, t, p) => {
    const X = 540, Y = 1352, S = 520, T = [1.05, 1.5, 1.9], k = 0.34 * va(t, T[0], 0.2, 'in2') + 0.31 * va(t, T[1], 0.2, 'in2') + 0.35 * va(t, T[2], 0.24, 'in2'), sac = T.reduce((a, q, i) => a + golpe(t, q + 0.18, 0.12) * [4, 5, 12][i], 0)
    g.recorte(X, Y + sac, { modo: 'larga' }, () => { const o = { s: S, k }; g.objeto('mostrador', 0, 0, { ...o, capa: 'atras' })
      if (k < 1 && t > 0.3) g.recorta(c => c.rect(-0.41 * S, -0.41 * S, 0.82 * S, 0.57 * S), () => g.figura(-6, 0.68 * S, 500, { rol: 'vos', ropa: 'papel', hace: [[-1, 'saluda'], [T[0] - 0.12, 'ofrece']] })); g.objeto('mostrador', 0, 0, { ...o, capa: 'delante' }) })
    g.recorte(X + 6, Y - 62, { t0: 2.6, r: -4 }, () => { g.forma(RE(-190, -152, 380, 316), 'papel', { fija: true }); g.anota(p.a, 0, 2, { t0: 2.85, s: 96, an: 320, r: 0, d: 0.9 }) })
  })

  { const X = 540, Y = 1345, S = 370, RA = Y - 0.226 * S, papel = (g, x, y, w, h, s, r = 0) => g.dib(x, y, { r }, () => { g.forma(RE(-w / 2, -h / 2, w, h), 'papel', { fija: true }); g.txt(s, 0, 0, { f: 'h', w: 700, s: g.entra(s, w - 44, 92, { f: 'h', w: 700 }), c: TINTA }) })
    pieza('x-cier-buzon', F, { pal: 'azul', sobre: true, hold: 5, que: 'Una mano deja caer un papelito en un buzón; el buzón tiembla y por la misma ranura asoma una respuesta', tit: 'dejame la *palabra', a: 'quiero', b: 'te lo mando', tx: 'DM' }, (g, t, p) => {
      const lle = va(t, 0.35, 0.6, 'borde'), baja = va(t, 1.3, 0.3, 'in2'), va2 = va(t, 1.25, 0.45, 'in2'), sube = va(t, 2.75, 0.5, 'sua'), T = (tiembla(t, 1.62, 40, 9) * 7 + (t > 2.1 && t < 2.75 ? sin(t * 52) * 7 : 0)), o = { s: S, tx: p.tx }
      g.recorte(X + T, Y, { modo: 'larga', r: T * 0.25 }, () => g.objeto('buzon', 0, 0, { ...o, capa: 'atras' }))
      const px = mix(1200, X, lle), py = mix(RA - 108, RA + 120, baja)
      if (t > 0.35 && t < 1.62) { g.con('cartulina', () => g.recorta(c => c.rect(0, 0, 1400, RA + 14), () => papel(g, px, py, 236, 136, p.a, -0.05 * (1 - baja)))) }
      if (sube > 0) g.con('cartulina', () => g.recorta(c => c.rect(0, 0, 1080, RA + 14), () => papel(g, X, mix(RA + 110, RA - 76, sube) + 5 * tiembla(t, 3.25, 14, 5), 344, 168, p.b)))
      if (t > 0.45) g.recorte(X + T, Y, { modo: 'seca', r: T * 0.25 }, () => g.objeto('buzon', 0, 0, { ...o, capa: 'delante' }))
      if (t > 0.35 && va2 < 1) g.con('cartulina', () => mano(g, px + 92 + 620 * va2, RA - 112 - 30 * va2, 430, 8, { agarra: t < 1.28 }))
      cartel(g, p.tit, 0.1, { clave: 0.75 })
    }) }

  { const X = 540, Y = 1385, IT = [['libreta', 190, 1240, 170, -9, {}], ['reloj', 885, 1235, 200, 6, { hora: 5 }], ['ficha', 540, 1165, 62, 0, {}]], T = [0.65, 1.1, 1.5]
    pieza('x-cier-sobre-para', F, { pal: 'bordo', sobre: true, hold: 5.2, que: 'Tres recortes se meten en un sobre, se cierra la solapa, se da vuelta y ya tenía destinatario', a: 'para: *vos' }, (g, t, p) => {
      const k = 1 - va(t, 2.05, 0.32, 'sua'), gi = va(t, 2.75, 0.5, 'sua'), cs = cos(PI * gi), z = mix(1, 1.24, gi), o = { s: 500, k }, gol = T.reduce((a, q) => a + 9 * golpe(t, q + 0.36, 0.13), 0), y = mix(Y, 1310, gi) + gol, cosa = ([n, , , s, , q]) => n === 'ficha' ? g.ficha(0, 0, s) : g.objeto(n, 0, 0, { s, ...q })
      g.recorte(X, y, { modo: 'corta' }, () => { if (cs > 0) g.en(0, 0, { sx: max(0.02, cs), s: z }, () => g.objeto('sobre', 0, 0, { ...o, capa: 'atras' })) })
      IT.forEach((it, i) => { const u = va(t, T[i], 0.38, 'in2'); if (u >= 1) return; const [, x, y0, , r] = it, q = pose(t, 0.05 + i * 0.1); if (q) g.con('cartulina', () => g.recorta(c => c.rect(0, 0, 1080, Y + 90), () => g.dib(mix(x, X, va(t, T[i], 0.3, 'sua')), mix(y0, Y + 60, u) - 130 * sin(PI * min(1, u * 1.5)) * (i < 2 ? 1 : 0.3), { s: q.s * (1 - 0.2 * u), r: (r * (1 - u)) * G + q.r }, () => cosa(it)))) })
      g.recorte(X, y, { modo: 'corta' }, () => { if (cs > 0) g.en(0, 0, { sx: max(0.02, cs), s: z }, () => g.objeto('sobre', 0, 0, { ...o, capa: 'delante' }))
        else g.en(0, 0, { sx: -cs, s: z }, () => { g.forma(RE(-250, -158, 500, 322), 'papel', { fija: true, som: [0, -16], den: 0.2 }); g.forma(RE(160, -136, 66, 80), 'tema', { ...S0, fija: true }); g.circ(193, -96, 17, CREMA); for (const v of [0, 1, 2]) g.trazo(SU([[60, -122 + v * 22], [90, -130 + v * 22], [120, -114 + v * 22], [176, -124 + v * 22]], 6, false), { lw: 5, fija: true }); centro(g, p.a, -10, 40, { s: 120, an: 420, lin: 1, t0: -1, clave: 3.45 }) }) })
    }) }

  // las letras se apoyan sin orden; el punto llega último y corre a las dos que siguen
  pieza('x-cier-letras-papel', F, { pal: 'azul', sobre: true, hold: 4.4, que: 'Las letras de la marca se apoyan en el pecho sin orden; una mano trae el punto y corre a las que siguen', a: 'tumarca.com' }, (g, t, p) => {
    const L = [...p.a], st = { f: 'k', w: 700, s: 100, ls: 0 }, an = L.map(c => mide(c, st)), z = min(190, 950 / (an.reduce((a, b) => a + b, 0) + L.length * 3) * 100), iP = p.a.lastIndexOf('.') < 0 ? L.length - 1 : p.a.lastIndexOf('.'), TP = 0.1 + L.length * 0.135 + 0.45, emp = va(t, TP - 0.02, 0.16, 'out2'), tot = an.reduce((a, b) => a + (b + 3) * z / 100, 0), orden = L.map((_, i) => i).filter(i => i !== iP).sort((a, b) => rnd(a, 6) - rnd(b, 6))
    const letra = (c, tn) => g.sprite('ci' + c + round1(z) + tn, z * 1.7, z * 1.9, k => { g.txt(c, z * 0.85, z * 0.95, { ...st, s: z, c: '#000' }); k.globalCompositeOperation = 'source-atop'; tn === 's' ? g.rect(0, 0, z * 2, z * 2, 0, '#0c0f0d') : g.con('cartulina', () => g.forma(RE(-20, -20, z * 2 + 40, z * 2 + 40), tn, { ...S0, fija: true })) })
    let x = 540 - tot / 2; const pon = (i, X, tn, q, dy = 0) => g.en(X, 1290 + (rnd(i, 3) - 0.5) * 34 + dy, { s: q.s * (1.02 + 0.14 * (rnd(i, 4) - 0.5)), r: q.r + (rnd(i, 5) - 0.5) * 0.24 }, () => { g.pega(letra(L[i], 's'), -z * 0.85 + 6, -z * 0.95 + 10, 0.5); g.pega(letra(L[i], tn), -z * 0.85, -z * 0.95) })
    L.forEach((c, i) => { const w = (an[i] + 3) * z / 100, X = x + w / 2; x += w; if (i === iP) { if (t > TP - 0.45) { const k = va(t, TP - 0.42, 0.42, 'sua'), s = va(t, TP + 0.3, 0.4, 'in2'), py = mix(1960, 1290, k); g.con('cartulina', () => s < 1 && mano(g, X + 6, py + z * 0.42 + 700 * s, 430, 82, { en: [440, 30] })); pon(i, X, 'claro', { s: 1.75, r: 0 }, py - 1290 - z * 0.2 - (rnd(i, 3) - 0.5) * 34) } return }
      const q = pose(t, 0.1 + orden.indexOf(i) * 0.135, 'corta'); if (q) pon(i, X - (i > iP ? (1 - emp) * z * 0.22 : 0), 'papel', { s: q.s, r: q.r + (i > iP ? 0.1 * tiembla(t, TP, 20, 6) : 0) }) })
  })

  { const W = 470, H = 470, ROTA = Array.from({ length: 17 }, (_, i) => [-W / 2 + (i % 2 ? -14 : 12) + 12 * (rnd(i, 3) - 0.5), H / 2 - H * i / 16])
    pieza('x-cier-tarea', F, { pal: 'verde', sobre: true, hold: 5, que: 'Una hoja con la tarea se arranca del cuaderno y queda ofrecida, con el borde deshilachado y tres renglones vacíos', a: 'Hoy: releé|cinco *chats' }, (g, t, p) => {
      const ti = 0.45 * va(t, 1.55, 0.16, 'in2') + 0.55 * va(t, 1.95, 0.2, 'in2'), sue = va(t, 2.15, 0.6, 'viaje'), fu = va(t, 2.2, 0.4, 'in2'), x = 540 + 26 * ti * (1 - sue), y = mix(1330, 1296, sue), hoja = () => { g.forma([...ROTA, [W / 2, -H / 2], [W / 2, H / 2]], 'papel', { fija: true }); g.titular(p.a, -W / 2 + 50, -H / 2 + 74, { s: 88, an: W - 90, quieto: t > 1.4, t0: 0.4, clave: 1.05 }); for (let i = 0; i < 3; i++) { g.poli(RE(-W / 2 + 50, 34 + i * 70, 34, 34), null, TINTA, 5); g.trazo([[-W / 2 + 106, 68 + i * 70], [W / 2 - 46, 68 + i * 70]], { lw: 5, fija: true }) } }
      if (fu < 1) g.recorte(540 - 900 * fu, 1330 + 60 * fu, { r: -8 * fu }, () => { g.forma(RE(-W / 2 - 34, -H / 2 - 16, W + 50, H + 34), 'tema', { fija: true }); g.forma(RE(-W / 2, -H / 2 + 6, W + 4, H), 'segundo', { fija: true }) })
      g.recorte(x, y, { r: 7 * ti * (1 - sue) - 2.5 * sue, s: 1 + 0.13 * sue }, hoja)
      if (fu < 1) g.recorte(540 - 900 * fu, 1330 + 60 * fu, { r: -8 * fu }, () => { for (let i = 0; i < 8; i++) g.trazo(EL(-W / 2 - 18, -H / 2 + 34 + i * 58, 30, 15, 12, 0.4, TAU - 0.4), { lw: 8, c: 'papel', fija: true }) })
      const lle = va(t, 1.05, 0.42, 'borde'); if (t > 1.05) { const mx = x + (W / 2 - 62) * (1 + 0.13 * sue) + 600 * (1 - lle), my = y + 150 + 26 * ti; g.con('cartulina', () => mano(g, mx, my, 420, 14, { agarra: true, en: [345, 0], capa: 'delante' })); g.con('cartulina', () => g.recorta(c => c.rect(x + W / 2 * (1 + 0.13 * sue) - 6, 0, 900, 1920), () => mano(g, mx, my, 420, 14, { agarra: true, en: [345, 0] }))) }
    }) }

  // la esquina del felpudo se dobla sobre sí misma. n = hacia afuera, d = cuánto entra el doblez
  { const X = 540, Y = 1325, W = 720, H = 340, C = [X + W / 2, Y + H / 2], N = [0.78, 0.626], refl = (q, d) => { const s = (q[0] - C[0]) * N[0] + (q[1] - C[1]) * N[1] + d; return [q[0] - 2 * s * N[0], q[1] - 2 * s * N[1]] }
    const corta = (P, d, lado) => { const o = [], v = P.map(q => ((q[0] - C[0]) * N[0] + (q[1] - C[1]) * N[1] + d) * lado); P.forEach((a, i) => { const j = (i + 1) % P.length, b = P[j]; if (v[i] >= 0) o.push(a); if (v[i] * v[j] < 0) { const k = v[i] / (v[i] - v[j]); o.push([mix(a[0], b[0], k), mix(a[1], b[1], k)]) } }); return o }, FIL = []; for (let i = 0; i < 15; i++) for (const s of [-1, 1]) FIL.push(RE(s < 0 ? X - W / 2 - 34 : X + W / 2 - 4, Y - H / 2 + 6 + i * 22.6, 38, 12))
    pieza('x-cier-felpudo', F, { pal: 'azul', sobre: true, hold: 4.8, que: 'Un dedo levanta la esquina de un felpudo de papel y abajo hay una llave que siempre estuvo ahí', a: 'la llave ya la *tenés' }, (g, t, p) => {
      const d = 34 * va(t, 0.85, 0.2, 'sua') + 200 * va(t, 1.15, 0.75, 'viaje') + 5 * tiembla(t, 1.9, 12, 5), cara = RE(X - W / 2, Y - H / 2, W, H), P = (q, tn, o) => { const c = corta(q, d, 1 * -1); c.length > 2 && g.forma(c, tn, { fija: true, ...o }) }
      if (!pose(t, 0)) return
      g.con('cartulina', () => {
        if (d > 20) { g.forma(RE(X - W / 2 + 10, Y - H / 2 + 10, W - 18, H - 18), 'segundo', { fija: true, som: [-10, -8], den: 0.2 }); g.objeto('llave', 800, 1396, { s: 226, r: 129 }) }
        FIL.forEach(q => P(q, 'papel', S0)); P(cara, 'tema'); P(RE(X - W / 2 + 34, Y - H / 2 + 34, W - 68, H - 68), 'papel', S0); P(RE(X - W / 2 + 56, Y - H / 2 + 56, W - 112, H - 112), 'tema', S0); for (let i = 0; i < 4; i++) P(RE(X - W / 2 + 96, Y - H / 2 + 88 + i * 46, W - 192, 22), 'claro', S0)
        if (d > 1) { const v = corta(cara, d, 1).map(q => refl(q, d)); if (v.length > 2) { FIL.forEach(q => { const c = corta(q, d, 1); c.length > 2 && g.forma(c.map(a => refl(a, d)), 'papel', { fija: true, ...S0 }) }); g.forma(v, 'segundo', { fija: true, som: [14, 12], den: 0.25 }) } }
        const lle = va(t, 0.35, 0.45, 'borde'), pu = refl(C, max(d, 6)); if (t > 0.35) mano(g, pu[0] - 26 + 560 * (1 - lle), pu[1] + 16 + 260 * (1 - lle), 420, mix(30, -13, va(t, 1.0, 0.8, 'viaje')))
      })
      cartel(g, p.a, 2.35, { clave: 3.0 })
    }) }

  // se van en seco, por donde habían entrado; el último deja la silueta un segundo
  { const Q = [['sobre', 235, 1330, 260, -8, -1, 0, {}], ['libreta', 850, 1320, 190, 7, 1, 0, {}], ['reloj', 118, 860, 170, -5, -1, 0, { hora: 5 }], ['ficha', 966, 860, 72, 0, 1, 0, {}], ['silla', 540, 1325, 215, 0, 0, 1, {}]], T = [0.7, 1.15, 1.5, 1.75, 2.35]
    pieza('x-cier-se-retiran', F, { pal: 'rojo', sobre: true, hold: 5, que: 'Los recortes que quedaban se van de a uno en seco; el último deja su silueta un momento y también se va', a: 'así que vos *sabrás' }, (g, t, p) => {
      Q.forEach(([n, x, y, s, r, dx, dy, o], i) => { const u = t - T[i], f = floor(u * 12 + 1e-6), m = f < 0 ? 0 : [-26, 90, 330, 760][f]; if (i === 4 && u > 0.08 && t < 3.55) { g._neg = 'rgba(243,235,216,.3)'; try { g.con('cartulina', () => g.objeto(n, x, y, { s, r, ...o })) } finally { g._neg = null } } if (m != null) g.recorte(x + dx * m, y + dy * m, { t0: -1, r: r + (m ? 5 * (dx || 1) : 0) }, () => n === 'ficha' ? g.ficha(0, 0, s) : g.objeto(n, 0, 0, { s, ...o })) })
      cartel(g, p.a, 2.75, { tf: 4.72, clave: 3.3 })
    }) }
}
