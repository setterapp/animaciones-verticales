// 16 · Sellos, turnos y etiquetas: marcar algo. Estampar, numerar, perforar, etiquetar o imprimir una segunda tinta
{ const { pieza, pr, va, mix, cl, rnd, ruido, col, paso, mide, caja, TAU, TINTA, CREMA, MAIZ, pRect: RE, pRedondo: RR, pElipse: EL, pSuave: SU } = V9, { sin, cos, abs, max, min, floor, ceil, round, PI } = Math, G = PI / 180, F = 'sello'
  V9.familia(F, 'Sellos, turnos y etiquetas', 'Marcar algo: estampar, numerar, perforar, etiquetar o imprimir una segunda tinta')

  // ── Ayudas de la familia ──
  // tinta gastada: lo que dibuja fn, con agujeros donde no agarró. gasto 0 recién entintado → 1 no deja nada
  const imprime = (g, id, w, h, fn, gasto = 0.2, sem = 0) => { const q = round(gasto * 20); return q > 19 ? null : g.sprite(`im|${id}|${q}|${sem}`, w, h, c => { fn(c); c.globalCompositeOperation = 'destination-out'; c.beginPath(); const z = 7; for (let j = 0, i = 0; j < h / z; j++) for (let k = 0; k < w / z; k++, i++) if (0.5 + 0.5 * ruido(k * z / 44 + sem * 3, j * z / 44, sem + 2) + (rnd(i, sem) - 0.5) * 0.66 < q / 20) { const x = (k + rnd(i, 3)) * z, y = (j + rnd(i, 4)) * z, r = 2.5 + 3 * rnd(i, 5); c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU) } c.fill() }, 1.35) }
  const pega = (g, sp, x, y, o = {}) => { if (!sp || g.t < (o.t0 ?? -9)) return; g.en(x, y, { r: (o.r || 0) * G, s: (o.esc || 1) * (g.t - (o.t0 ?? -9) < 0.09 ? 1.06 : 1), o: o.o }, c => { if (!o.tapa) c.globalCompositeOperation = 'multiply'; g.pega(sp, -sp.w / 2, -sp.h / 2) }) }
  // una palabra estampada. o: s · an · c · gasto · sem · r · t0 · tapa (tinta opaca)
  const estampa = (g, s, x, y, o = {}) => { const st = { f: o.f || 'k', w: 700 }, z = round(g.entra(s, o.an || 900, o.s || 120, st)), w = mide(s, { ...st, s: z }), c = o.c || g.P.ac; pega(g, imprime(g, `${s}|${z}|${c}|${st.f}`, w + 50, z * 1.5, () => g.txt(s, w / 2 + 25, z * 0.75, { ...st, s: z, c }), o.gasto ?? 0.18, o.sem || 0), x, y, o); return caja(x, y, w, z) }
  // altura de lo que golpea en cada T: 1 arriba, 0 apoyado
  const alto = (t, T, b = 0.15, q = 0.1, s = 0.3) => [].concat(T).reduce((a, v) => min(a, t < v ? 1 - pr(t, v - b, b, 'in2') : va(t, v + q, s, 'sua')), 1)
  const blanca = (g, P, o = {}) => { g.poli(P, '#fbf6e9'); g.forma(P, null, { lw: 5, ...o }) }
  const lapiz = (g, x, y, r = 52, s = 620) => g.objeto('lapiz', x + s / 2 * cos(r * G), y + s / 2 * sin(r * G), { s, r })

  // ── Lámina ──
  { const R = 78, C = TAU * R, N = 4.5
    pieza('x-sell-rodillo', F, { pal: 'bordo', hold: 6, que: 'Un rodillo imprime el mismo saludo en cada vuelta; gira en el aire y el texto está grabado una sola vez', msj: 'hola, cómo va?', tit: 'El mismo hola,|otra *vuelta' }, (g, t, p) => {
      const Y = C * N * va(t, -0.4, 3.4, 'trayecto'), a = PI + Y / R + TAU * va(t, 3.35, 1.35, 'trayecto'), z = va(t, 2.95, 1.1, 'viaje'), s = round(g.entra(p.msj, 610, 130, { f: 'k', w: 700 })), aire = va(t, 3.05, 0.3, 'sua')
      g.cam(540, mix(Y - 300, Y + 190, z), mix(1, 1.16, z), 0, c => {
        blanca(g, RE(190, Y - 1800, 700, 3600))
        g.recorta(q => q.rect(0, Y - 2000, 1080, 2000), () => { for (let n = -3; n <= N; n++) estampa(g, p.msj, 540, n * C, { s, gasto: 0.08 + 0.05 * (n + 3), sem: n + 4 }) })
        g.trama(RE(190, Y + R, 700, 16 + 34 * aire), { den: 0.35 })
        g.en(540, Y - 10 * aire, { s: 1 + 0.03 * aire }, () => {
          for (const d of [-1, 1]) { g.forma(RR(d > 0 ? 350 : -376, -16, 26, 32, 4), 'tinta', { lw: 4 }); g.forma(RR(d > 0 ? 372 : -452, -30, 80, 60, 26), 'tema', { som: [0, -14] }) }
          g.forma(RE(-352, -R, 704, R * 2), 'segundo', { som: [0, -34], den: 0.3 })
          // vetas de la madera: se ve que gira aunque el texto esté atrás
          for (let i = 0; i < 9; i++) { const f = a + 0.9 + i * 0.56, x0 = -330 + 560 * rnd(i, 2); if (cos(f) > 0.1) g.trazo([[x0, R * sin(f)], [x0 + 60 + 90 * rnd(i, 3), R * sin(f)]], { lw: 3.5, c: g.P.mu, fija: true }) }
          if (cos(a) > 0.04) g.en(0, R * sin(a), { sy: -cos(a) }, () => g.txt(p.msj, 0, 0, { s, f: 'k', w: 700, c: g.P.ac })) })
      })
      g.titular(p.tit, 540, 1150, { a: 'c', t0: 4.15, clave: 4.75, s: 132, an: 780 })
    }) }

  // una palabra con una letra dada vuelta: así viene del molde
  const falla = (g, s, z) => { const st = { f: 'k', w: 700, s: z, a: 'i', c: g.P.ac }, i = max(0, s.indexOf('e')), a = mide(s.slice(0, i), st), e = mide(s[i], st), w = a + e + mide(s.slice(i + 1), st); g.txt(s.slice(0, i), -w / 2, 0, st); g.en(-w / 2 + a + e, 0, { sx: -1 }, () => g.txt(s[i], 0, 0, st)); g.txt(s.slice(i + 1), -w / 2 + a + e, 0, st); return [-w / 2 + a + e / 2, e, s[i]] }
  { const BT = [-1, 0.42, 1.3, 3.25, 4.2], RO = [-3, 2, -1.5, 2.5, -2]
    pieza('x-sell-molde-fallado', F, { pal: 'verde', hold: 6, que: 'La prensa saca hojas con la misma letra al revés; la corrigen a mano en una y la siguiente sale igual', pal1: 'agenda', tit: 'Corregiste la hoja.|No el *molde' }, (g, t, p) => {
      const h = alto(t, BT, 0.16, 0.1, 0.34), Z = g.entra(p.pal1, 640, 196, { f: 'k', w: 700 }), YP = 366 - 176 * h, sac = BT.some(b => t > b && t < b + 0.1) ? 7 : 0
      g.recorta(c => c.rect(0, 585, 1080, 1400), () => BT.forEach((b, i) => { if (t < b + 0.12) return; const y = mix(320, 940, va(t, b + 0.12, 0.42, 'borde')); g.dib(540 + (i % 2 ? 9 : -9), y, { r: RO[i] * G }, () => { blanca(g, RE(-385, -240, 770, 480), { som: [-14, -12], den: 0.18 }); const [x, w, l] = falla(g, p.pal1, Z)
        if (i === 2) { g.tacha(caja(x, 14, w, 110), { t0: 1.98, c: 'tinta', lw: 14 }); g.escribe(l, x, -136, { t0: 2.42, a: 'c', s: 210 }) } }) }))
      // el lápiz acompaña el tachado y la letra de arriba
      const X0 = 531 + mide(p.pal1.slice(0, max(0, p.pal1.indexOf('e')) + 0.5), { f: 'k', w: 700, s: Z }) - mide(p.pal1, { f: 'k', w: 700, s: Z }) / 2 + 40, u = paso(t, 12), e = va(t, 1.62, 0.36, 'borde') * (1 - va(t, 2.78, 0.34, 'in2')), ta = pr(u, 2.1, 0.45), es = va(u, 2.4, 0.12)
      if (e > 0.01) lapiz(g, mix(1250, mix(X0 + 70 - 130 * ta, X0 + 24 * sin(u * 22), es), e), mix(1500, mix(930 + 50 * ta, 806 + 30 * cos(u * 22), es), e), 48)
      for (const x of [120, 872]) g.forma(RE(x, -60, 88, 640), 'segundo', { som: [-22, 0] })
      g.forma(RE(492, -60, 96, YP + 70), 'claro', { lw: 5 }); for (let y = YP - 14; y > -40; y -= 38) g.trazo([[492, y], [588, y - 20]], { lw: 5, c: 'tinta', fija: true })
      g.forma([[330, YP], [750, YP], [838, YP + 70], [838, YP + 146], [242, YP + 146], [242, YP + 70]], 'tema', { som: [-34, -26] }); g.forma(RE(262, YP + 146, 556, 24), 'tinta', { lw: 4 })
      g.forma(RE(60, 536 + sac, 960, 92), 'tema', { som: [0, -26] }); g.trama(RE(190, 630, 700, 20), { den: 0.4 })
      g.titular(p.tit, 90, 1370, { t0: 4.35, clave: 5.05, s: 128, an: 900 })
    }) }

  // cuchillo: la punta está en (-310, 0)
  V9.nuevo('16-cuchillo', { w: 620, h: 100, p: { punta: [-310, 0] }, dib(g) { g.forma(SU([[-310, 0], [-236, -34], [-100, -44], [66, -44], [66, 34], [-180, 34]], 4), 'papel', { som: [0, -22] }); g.forma(RR(60, -52, 250, 94, 34), 'tinta', { lw: 5 }); if (!g._neg) for (const x of [130, 230]) g.circ(x, -5, 10, CREMA) } })
  { const PAPA = SU([[-345, 10], [-300, -140], [-150, -205], [40, -190], [220, -200], [335, -95], [350, 60], [250, 180], [60, 205], [-120, 190], [-280, 150]], 7)
    pieza('x-sell-papa', F, { pal: 'petroleo', hold: 6.2, que: 'Media papa tallada a cuchillo: la primera pregunta sale borrosa, se talla un poco más y sale clara', msj: 'qué buscás?', tit: 'El guion se *talla' }, (g, t, p) => {
      const Z = round(g.entra(p.msj, 540, 124, { f: 'k', w: 700 })), W1 = mide(p.msj, { f: 'k', w: 700, s: Z }), t12 = paso(t, 12), c1 = cl((t12 + 0.15) / 1.05), c2 = cl((t12 - 2.45) / 0.95), ac = g.P.ac
      const viaje = [[1.05, 1.62, 1100], [3.6, 4.12, 1400]].map(([a, b, y]) => ({ v: va(t, a, 0.32, 'sua') * (1 - va(t, b + 0.42, 0.34, 'sua')), y: (y - 720) * va(t, a + 0.16, b - a - 0.16, 'in2') * (1 - va(t, b + 0.16, 0.42, 'sua')), b })), v = viaje[0].v + viaje[1].v, y = 720 + viaje[0].y + viaje[1].y, sx = cos(PI * v)
      const bola = () => { g.txt(p.msj, 0, 0, { s: Z, f: 'k', w: 700, c: ac, tr: Z * 0.34 }); g.txt(p.msj, 0, 0, { s: Z, f: 'k', w: 700, c: ac }) }
      blanca(g, RE(110, 950, 860, 620), { som: [-18, -16], den: 0.2 })
      if (t > viaje[0].b) pega(g, imprime(g, 'papa' + p.msj, 700, 230, () => g.en(350, 115, {}, bola), 0.3, 2), 540, 1100, { r: -2 })
      if (t > viaje[1].b) estampa(g, p.msj, 540, 1400, { s: Z, r: -1, gasto: 0.12, sem: 5 })
      const golpe = viaje.some(q => t > q.b && t < q.b + 0.14)
      g.dib(540, y, { s: golpe ? 0.97 : 1 }, () => g.en(0, 0, { sx: max(0.03, abs(sx)) * (sx < 0 ? -1 : 1) }, () => {
        g.forma(PAPA, 'claro', { som: [-22, -18] }); if (sx < 0) { for (let i = 0; i < 9; i++) g.trazo(EL(-240 + 480 * rnd(i, 1), -110 + 220 * rnd(i, 2), 13, 6, 8, 0.4, 3), { lw: 5 }); return }
        blanca(g, PAPA.map(q => [q[0] * 0.92, q[1] * 0.9]), { lw: 4.5 }); if (c1 <= 0) return
        g.recorta(c => c.rect(-400, -300, 400 - W1 / 2 - 20 + (W1 + 60) * c1, 600), () => g.en(0, 0, { sx: -1 }, bola))
        if (c2 > 0) { const x = -W1 / 2 - 30 + (W1 + 60) * c2; g.recorta(c => c.rect(-400, -300, 400 + x, 600), () => { g.poli(PAPA.map(q => [q[0] * 0.89, q[1] * 0.86]), '#fbf6e9'); g.en(0, 0, { sx: -1 }, () => g.txt(p.msj, 0, 0, { s: Z, f: 'k', w: 700, c: ac })) }) } }))
      // cuchillo y virutas
      const tal = t < 1.7 ? c1 : c2, ent = t < 1.7 ? 1 - va(t, 0.98, 0.3, 'in2') : va(t, 2.12, 0.32, 'borde') * (1 - va(t, 3.4, 0.3, 'in2')), kx = 540 - W1 / 2 - 10 + (W1 + 40) * tal, ky = 720 + 46 * sin(t12 * 15)
      for (let i = 0; i < 14; i++) { const T = i < 7 ? 0.1 + i * 0.13 : 2.55 + (i - 7) * 0.12, w = t - T; if (w < 0 || w > 0.8) continue; const q = i < 7 ? cl((T + 0.15) / 1.05) : cl((T - 2.45) / 0.95); g.dib(540 - W1 / 2 + W1 * q + (rnd(i, 4) - 0.3) * 260 * w, 730 + 1900 * w * w - 260 * w, { r: w * 9 * (i % 2 ? 1 : -1) }, () => g.forma([[-24, -8], [0, -16], [26, -4], [10, 12], [-16, 10]], 'papel', { lw: 4 })) }
      if (ent > 0.01) g.objeto('16-cuchillo', mix(1500, kx + 250, ent), mix(300, ky - 184, ent), { s: 620, r: -36 })
      g.titular(p.tit, 540, 270, { a: 'c', t0: 4.6, clave: 5.05, s: 115, an: 920, lin: 1 })
    }) }

  { const TK = 236, ST = [0.25, 0.75, 1.2, 1.6, 1.95, 2.25, 2.55, 2.85, 3.2, 3.6, 4.05, 4.55, 5.1], X = 400, Y = 740, R = 292
    pieza('x-sell-rollo-turnos', F, { pal: 'rojo', hold: 6, que: 'El aparato de los turnos en corte: el rollo es enorme y no para; el tablero marca siempre el mismo', a: 'atienden el', n: '41', tit: 'Hay turno.|No hay quien|*llame' }, (g, t, p) => {
      const n0 = (parseInt(p.n) || 41) + 1, av = ST.reduce((a, s) => a + va(t, s, 0.24, 'sua'), 0), gi = av * TK / R, XT = 806
      // tablero
      g.forma(RE(90, 100, 900, 200), 'tinta', { lw: 5 }); g.txt(p.a, 140, 202, { s: g.entra(p.a, 520, 96, { f: 'n', w: 700 }), f: 'n', w: 700, a: 'i', c: CREMA }); g.txt(p.n, 940, 198, { s: g.entra(p.n, 260, 190, { f: 'k', w: 700 }), f: 'k', w: 700, a: 'd', c: CREMA })
      // la tira que sale
      const k = floor(av), f = av - k; g.recorta(c => c.rect(600, 1120, 480, 900), () => { for (let i = -1; i < 5; i++) { const y = 1140 + (i + f) * TK; if (y > 1960) continue; blanca(g, RE(XT - 124, y, 248, TK)); g.txt(String(n0 + 4 + k - i), XT, y + TK / 2, { s: 140, f: 'k', w: 700 }); g.trazo([[XT - 124, y + TK], [XT + 124, y + TK]], { lw: 7, dash: [4, 20], fija: true }) } })
      // caja en corte
      g.forma([...EL(X, Y, 352, undefined, 44, 0.5, TAU - 0.25), [990, Y + 330], [990, Y + 424], [622, Y + 424], [600, Y + 300]], 'tema', { som: [-32, -26] })
      g.forma(EL(X, Y, 314, undefined, 60), 'papel', { som: [40, 30], den: 0.25 }); g.trazo([[X + R - 6, Y + 10], [X + R + 4, Y + 120], [XT - 90, Y + 260], [XT - 60, Y + 424]], { lw: 8, c: CREMA, fija: true })
      const E = g.memo('espiral', () => Array.from({ length: 250 }, (_, i) => { const u = i / 249, r = mix(58, R, u), a = u * TAU * 9; return [r * cos(a), r * sin(a)] }))
      g.forma(EL(X, Y, R, undefined, 56), 'segundo', { lw: 5 }); g.dib(X, Y, { r: gi }, () => { g.trazo(E, { lw: 4, fija: true }); g.forma(EL(0, 0, 58, undefined, 26), 'papel', { lw: 6 }); g.trazo([[-30, 0], [30, 0]], { lw: 8 }) })
      g.titular(p.tit, 90, 1262, { t0: 2.9, clave: 4, s: 104, an: 548 })
    }) }

  // parte de un polígono a un lado de la diagonal x + y = c (la línea por donde se despega una hoja)
  const lado = (P, c, s) => { const o = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], da = (a[0] + a[1] - c) * s, db = (b[0] + b[1] - c) * s; if (da <= 0) o.push(a); if ((da < 0) !== (db < 0)) { const u = da / (da - db); o.push([mix(a[0], b[0], u), mix(a[1], b[1], u)]) } }); return o }
  { const Q = RE(80, 470, 920, 1090), ATI = { 2: 1, 9: 1, 12: 1, 19: 1 }, PT = Array.from({ length: 24 }, (_, i) => [176 + (i % 4) * 214 +(rnd(i, 1) - 0.5) * 16, 566 + floor(i / 4) * 178 + (rnd(i, 2) - 0.5) * 16])
    pieza('x-sell-segunda-tinta', F, { pal: 'azul', hold: 5.6, que: 'Una lámina en dos pasadas: la primera deja los leads; la segunda, los que atendieron, y casi todos quedan solos', a: 'Primero ellos', b: 'Después, *vos' }, (g, t, p) => {
      const k1 = va(t, -0.55, 1.75, 'inout'), b2 = va(t, 2.36, 0.42, 'borde'), k2 = va(t, 2.72, 1.25, 'inout')
      const hoja = (k, dy = 0) => { if (k >= 1) return; const q = Q.map(a => [a[0], a[1] + dy]), c = mix(2562, 550, k), A = lado(q, c, 1), B = lado(q, c, -1).map(([x, y]) => [c - y, c - x]); if (A.length > 2) { g.forma(A, 'segundo', { lw: 5 }) } if (B.length > 2) { g.en(14, 18, { o: 0.16 }, () => g.poli(B, TINTA)); g.forma(B, 'tema', { som: [-30, -30], den: 0.3 }) } }
      blanca(g, Q)
      PT.forEach(([x, y], i) => { if (k2 > 0 && ATI[i]) { g.ficha(x, y, 58, { e: 'atendida', sem: i }); g.setter(x + 101, y, 74, { sem: i }) } else g.circ(x, y, 56, MAIZ) })
      if (t < 1.4) hoja(k1); if (b2 > 0) hoja(k2, (b2 - 1) * 1900)
      g.titular(p.a, 80, 190, { t0: 0.9, tf: 1.9, s: 140 }); g.titular(p.b, 80, 190, { t0: 3.85, clave: 4.25, s: 140 })
    }) }

  // ── Plano ──
  { const CO = 5, FI = 6, LIM = 3, E = []; for (let i = 0; i < CO * FI; i++) if (floor(i / CO) !== LIM) for (let j = 0; j < 3; j++) if (j === i % 3 || rnd(i, j + 20) < 0.62) E.push([i, j]); E.sort((a, b) => rnd(a[0] * 3 + a[1], 8) - rnd(b[0] * 3 + b[1], 8)); const T = E.map((_, i) => 0.3 + 2.75 * (i / E.length) ** 0.72)
    const px = i => [540 + (i % CO - 2) * 184, 600 + floor(i / CO) * 178], MAR = [c => c.arc(32, 32, 22, 0, TAU), c => c.rect(2, 20, 60, 22), c => { c.moveTo(32, 4); c.lineTo(62, 58); c.lineTo(2, 58); c.closePath() }], DX = [[-28, 24], [4, -32], [28, 22]]
    pieza('x-sell-fila-sin-marca', F, { pal: 'rojo-plano', hold: 5.6, que: 'Llueven marcas de tres formas sobre una grilla de leads y una fila entera queda limpia', tit: 'Esta fila no|la tocó *nadie' }, (g, t, p) => {
      const pone = si => { for (let i = 0; i < CO * FI; i++) if ((floor(i / CO) === LIM) === si) { const [x, y] = px(i); g.ficha(x, y, 70, { sem: i }) } }
      g.apaga({ t0: 3.35, a: 0.24 }, () => { pone(false); E.forEach(([i, j], n) => { if (t < T[n]) return; const [x, y] = px(i); pega(g, imprime(g, 'marca' + j, 64, 64, c => { c.beginPath(); MAR[j](c); c.fillStyle = g.P.ac; c.fill() }, 0.16, n % 4), x + DX[j][0] + (rnd(n, 1) - 0.5) * 22, y + DX[j][1] + (rnd(n, 2) - 0.5) * 18, { t0: T[n], r: (rnd(n, 3) - 0.5) * 50, esc: 1.25 }) }) })
      pone(true); g.titular(p.tit, 90, 250, { t0: 3.55, clave: 4.2, s: 128 })
    }) }

  // ── Expediente ──
  const ondas = (g, x0, x1, y0, n, d = 74) => { for (let j = 0; j < n; j++) g.linea(Array.from({ length: 25 }, (_, i) => [mix(x0, x1, i / 24), y0 + j * d + 16 * sin(i * 0.8 + j)]), alfaLn(g), 3) }, alfaLn = g => V9.alfa(g.P.mu, 0.28)
  { const FT = [0.3, 1.9, 3.15, 4.4], RO = [-9, 7, -4], W = 780, H = 590
    pieza('x-sell-pasaporte', F, { pal: 'azul-mesa', hold: 7, que: 'El pasaporte de una lead: cada página tiene su sello de entrada; en la de salida, en blanco, ella se queda esperando', tapa: 'Pasaporte', n: 'Caro', a: 'Entró:', e: ['reel', 'historia', 'anuncio'], b: 'Salió:' }, (g, t, p) => {
      const hojaP = (y0, tono) => g.con('cartulina', () => g.forma(RE(-W / 2, y0, W, H), tono, { fija: true, sombra: false }))
      const frente = i => { hojaP(0, 'papel'); ondas(g, -W / 2 + 30, W / 2 - 30, 70, 7); g.txt(i < 3 ? p.a : p.b, -W / 2 + 62, 104, { s: 84, f: 'n', w: 700, a: 'i', c: TINTA }); g.trazo([[-W / 2 + 62, 460], [W / 2 - 62, 460]], { lw: 5, c: TINTA, fija: true }); if (p.e[i]) estampa(g, p.e[i], 10 + i * 14, 330, { s: 200, an: 560, r: RO[i], t0: FT[i] + 0.58, gasto: 0.17, sem: i + 2 }) }
      const dorso = i => { hojaP(-H, 'papel'); if (i) return ondas(g, -W / 2 + 30, W / 2 - 30, -H + 60, 7); g.ficha(-200, -330, 118); g.txt(p.n, -30, -372, { s: g.entra(p.n, 360, 150, { f: 'k', w: 700 }), f: 'k', w: 700, a: 'i', c: TINTA }); for (let j = 0; j < 3; j++) g.trazo([[-30, -262 + j * 66], [300 - j * 80, -262 + j * 66]], { lw: 8, c: g.P.mu, fija: true }) }
      g.camara([[0, 540, 1190, 1.04], [0.35, 540, 950, 1, 0.9], [4.7, 540, 1170, 1.2, 1.4, 'viaje']], () => g.en(540, 930, { r: -1.4 * G }, () => {
        const ab = va(t, FT[0], 0.5, 'sua'); g.poli(RE(-W / 2 + 12, ab > 0.5 ? -H + 16 : 14, W + 6, ab > 0.5 ? H * 2 : H + 8), 'rgba(38,36,24,.24)'); g.con('cartulina', () => g.forma(RE(-W / 2 - 16, ab > 0.5 ? -H - 16 : 0, W + 32, ab > 0.5 ? H * 2 + 32 : H + 16), 'tema', { fija: true, sombra: false }))
        const v = FT.map(f => va(t, f, 0.5, 'sua')), arriba = v.findLastIndex(q => q >= 0.5), abajo = v.findLastIndex(q => q > 0)
        // lo que ya se dio vuelta, arriba; la página que espera, abajo
        const ya = v.findLastIndex(q => q >= 1); if (ya >= 0) dorso(ya); frente(max(0, min(3, abajo)))
        if (abajo >= 0 && v[abajo] < 1) { const q = cos(PI * v[abajo]); g.en(0, 0, { sy: max(0.02, abs(q)) }, () => { if (q < 0) return dorso(arriba); if (abajo) return frente(abajo - 1); tapa() }) } else if (abajo < 0) tapa()
        function tapa() { g.con('cartulina', () => g.forma(RE(-W / 2 - 16, 0, W + 32, H + 16), 'tema', { fija: true, sombra: false })); g.txt(p.tapa, 0, 190, { s: g.entra(p.tapa, 640, 140, { f: 'k', w: 700 }), f: 'k', w: 700, c: CREMA }); g.circ(0, 400, 78, null, CREMA, 9) }
        g.trazo([[-W / 2 - 14, 0], [W / 2 + 14, 0]], { lw: 5, c: TINTA, fija: true })
        // sobre el renglón que nadie selló rueda ella, y se vacía esperando
        const e = va(t, FT[3] + 0.5, 0.95, 'borde'); if (e > 0) g.recorta(q => q.rect(-W / 2, 0, W, H), () => { const x = mix(-W / 2 - 90, 0, e); g.ficha(x, 460 - 74, 72, e < 1 ? { r: x / 72 } : V9.vida(t, { llega: FT[3] + 1.45, espera: 0.75, fin: 'pierde' })) }) }), { acerca: 0.004 })
    }) }

  { const FI = [0, 1, 2, 4, 7, 12], T = [0.25, 0.55, 0.85, 1.4, 2.1, 3], Y0 = 520, L = 132, N = 21, PIE = Y0 + L * N + 40
    pieza('x-sell-vencimiento', F, { pal: 'rojo-mesa', hold: 6.6, que: 'Una tarjeta de fechas selladas: cada vez más separadas, hasta que nadie vuelve a sellar', n: 'Caro', d: ['3 ene', '4 ene', '5 ene', '12 ene', '2 feb', '3 mar'], tit: 'Último mensaje:|3 de *marzo' }, (g, t, p) => {
      g.camara([[0, 540, 900, 1.02], [0.75, 540, 1080, 1.02, 1, 'sua'], [1.55, 540, 1500, 1.02, 0.95, 'sua'], [2.35, 540, 2060, 1.02, 1, 'sua'], [3.7, 540, PIE + 10, 1.02, 1.6, 'mesa']], () => {
        g.pliego(540, (180 + PIE) / 2, 840, PIE - 180, { r: 0 }, c => { g.ficha(120, 150, 70); g.txt(p.n, 224, 152, { s: g.entra(p.n, 540, 150, { f: 'k', w: 700 }), f: 'k', w: 700, a: 'i', c: TINTA }); g.trazo([[50, 268], [790, 268]], { lw: 9, c: TINTA, fija: true }) })
        for (let i = 1; i <= N; i++) { const y = Y0 + i * L; if (abs(y - g._cam.y) < 1100) g.trazo([[170, y], [910, y]], { lw: 4, c: g.P.mu, fija: true }) }
        p.d.forEach((s, i) => FI[i] != null && estampa(g, s, 540 + (rnd(i, 3) - 0.5) * 150, Y0 + (FI[i] + 0.5) * L + (rnd(i, 4) - 0.5) * 16, { s: 128, an: 640, r: (rnd(i, 5) - 0.5) * 9, t0: T[i], gasto: 0.12 + i * 0.045, sem: i }))
        g.titular(p.tit, 540, PIE + 200, { a: 'c', t0: 4.75, clave: 5.35, s: 124 })
      })
    }) }

  // la mano del kit con la manga larga: el brazo siempre sale de cuadro
  V9.nuevo('16-mano', { w: 900, h: 340, p: { punta: [-440, -30] }, dib(g, o, a, b) { V9.OBJ.mano.dib(g, o, a, b); g.forma(RE(84, -120, 2200, 240), 'tema', { som: [0, -36], sombra: false }) } })
  // sello de escritorio visto de arriba, con la mano que lo empuja. lado 1 = la mano viene de la derecha
  const taco = (g, x, y, w, h, o = {}) => { const l = o.lado || 1, k = o.alto || 0; g.dib(x, y, { s: 1 + 0.1 * k, r: (o.r || 0) * G }, () => { g.en(16 + 26 * k, 20 + 34 * k, { o: 0.22 }, () => g.poli(RE(-w / 2, -h / 2, w, h), TINTA)); g.forma(RE(-w / 2, -h / 2, w, h), 'tema', { som: [0, -h * 0.22], den: 0.3 }); const s = o.mano || 620; if (o.mano !== 0) g.objeto('16-mano', l * (s * 0.42 - 20), 4, { s, espejo: l < 0, agarra: true }); g.forma(EL(0, 0, h * 0.3, undefined, 24), 'oscuro', { lw: 5 }) }) }
  { const T = [0.75, 1.5, 2.15, 2.7, 3.2, 3.65], X = [496, 590, 490, 592, 500, 540], RO = [-5, 4, -3, 5, -4, 1], SE = [[-30, -50, -9], [36, 46, 7], [-12, 6, -15], [30, -64, 5], [-40, 60, 12], [8, 0, -3]]
    pieza('x-sell-derivado', F, { pal: 'verde-mesa', hold: 6, que: 'Una carpeta pasa de mano en mano y cada una le deja el mismo sello encima del nombre', n: 'Caro', s: 'lo pasé', tit: '¿Quién *era?' }, (g, t, p) => {
      const i = T.findLastIndex(q => t >= q + 0.2), k = i + 1, u = va(t, i < 0 ? -1 : T[i] + 0.2, 0.34, 'sua'), A = i < 0 ? [560, 6] : [X[i], RO[i]], B = k < T.length ? [X[k], RO[k]] : [540, -2], x = mix(A[0], B[0], u), r = mix(A[1], B[1], u), Y = 1070, golpe = T.some(q => t >= q && t < q + 0.08) ? 0.985 : 1, ac = g.P.ac
      g.camara([[0, 540, 960, 1]], () => {
        g.dib(x, Y, { r: r * G, s: golpe }, () => { g.con('cartulina', () => { g.forma([[-450, -390], [-120, -390], [-70, -310], [450, -310], [450, 380], [-450, 380]], 'oscuro', { fija: true }); g.forma(RE(-450, -240, 900, 630), 'tema', { fija: true, sombra: false }); g.forma(RE(-370, -160, 740, 460), 'papel', { fija: true, sombra: false }) })
          g.txt(p.n, 0, 70, { s: g.entra(p.n, 560, 240, { f: 'k', w: 700 }), f: 'k', w: 700, c: ac })
          g.recorta(c => c.rect(-370, -160, 740, 460), () => SE.forEach(([dx, dy, a], j) => estampa(g, p.s, dx, 70 + dy, { s: 236, an: 700, r: a, t0: T[j], gasto: 0.08, sem: j, tapa: true, c: j < 5 ? col(ac, CREMA, j % 2 ? 0.34 : 0.52) : TINTA }))) }) // el último queda entero y en tinta: se lee eso y no el nombre
        T.forEach((q, j) => { if (t < q - 0.4 || t > q + 0.5) return; const l = j % 2 ? 1 : -1, en = va(t, q - 0.32, 0.22, 'borde') * (1 - va(t, q + 0.08, 0.24, 'in2')); taco(g, X[j] + l * (1 - en) * 1150, Y + 70, 520, 210, { lado: l, alto: alto(t, q, 0.13, 0.06, 0.2), mano: 760, r: l * -3 }) })
      })
      g.titular(p.tit, 540, 400, { a: 'c', t0: 4.5, clave: 4.85, s: 146, an: 940 })
    }) }

  { const T = [0.2, 0.46, 0.72, 0.98, 1.24], Y0 = 560, L = 152, N = 58, R1 = 20, DO = Array.from({ length: N }, (_, i) => { const T = 1.75 + 3.2 * (i / N) ** 0.72, f = i % 2, j = (floor(i / 2) * 7) % 10; if (i < R1) return [506 + j * 42, Y0 + (5 + f) * L + (rnd(i, 2) - 0.5) * 62, T]; const q = i - R1; return [150 + ((q * 5) % 13) * 65 + (rnd(i, 1) - 0.5) * 30, Y0 + 7 * L + 6 + floor(q / 13) * 84 + (rnd(i, 2) - 0.5) * 34, T] })
    pieza('x-sell-finde-blanco', F, { pal: 'rojo-mesa', hold: 5.8, que: 'Una planilla con cinco días sellados y dos en blanco; sobre los blancos no paran de caer leads', tit: 'Quién contestó', d: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], s: ['Mati', 'Sofi', 'Mati', 'Sofi', 'Mati'] }, (g, t, p) => {
      g.camara([[0, 540, 960, 1], [1.45, 540, Y0 + 5.85 * L, 1.2, 1.5, 'viaje']], () => {
        g.pliego(540, 960, 860, 1240, { r: 0 }, () => { })
        g.txt(p.tit, 170, 434, { s: g.entra(p.tit, 740, 104, { f: 'k', w: 700 }), f: 'k', w: 700, a: 'i', c: TINTA })
        p.d.forEach((s, i) => { const y = Y0 + i * L; g.txt(s, 170, y, { s: g.entra(s, 270, 84, { f: 'n', w: 700 }), f: 'n', w: 700, a: 'i', c: TINTA }); g.trazo([[170, y + L / 2], [910, y + L / 2]], { lw: 4, c: g.P.mu, fija: true }); if (p.s[i]) estampa(g, p.s[i], 690 + (rnd(i, 4) - 0.5) * 60, y - 2, { s: 122, an: 380, r: (rnd(i, 5) - 0.5) * 12, t0: T[i], sem: i, gasto: 0.17 }) })
        g.trazo([[456, Y0 - L / 2], [456, Y0 + 6.5 * L]], { lw: 4, c: g.P.mu, fija: true })
        for (const [x, y, q] of DO) { const u = t - q; if (u < 0) continue; const k = 1 - cl(u / 0.2) ** 2; if (k > 0) g.en(x + 40 * k + 8, y + 50 * k + 10, { o: 0.24 * (1 - k) }, () => g.circ(0, 0, 44, TINTA)); g.ficha(x, y - 260 * k, 44, { s: 1 + 0.7 * k }) }
      }, { acerca: 0.003 })
    }) }

  { const FA = 7, ORD = [0, 3, 1, 4, 2, 6, 5, 9, 8], T1 = ORD.map((_, i) => 0.15 + i * 0.2), T2 = ORD.map((_, i) => 3.05 + i * 0.11), CW = 404, CH = 200
    pieza('x-sell-carton-diez', F, { pal: 'azul-mesa', hold: 6.2, que: 'Un cartón de diez casilleros se llena con lo que publicaste; queda uno sin sellar, y en el siguiente cartón, el mismo', c: ['reel', 'historia', 'reel', 'carrusel', 'vivo', 'reel', 'historia', 'contestar', 'reel', 'anuncio'], tit: 'Publicaste.|Falta *contestar' }, (g, t, p) => {
      const carton = (x, y, r, T, sem) => g.pliego(x, y, 880, 1090, { r }, () => { for (let i = 0; i < 10; i++) { const X = 36 + (i % 2) * CW, Y = 45 + floor(i / 2) * CH, v = i === FA; if (i % 2 === 0 && i) g.trazo([[36, Y], [844, Y]], { lw: 4, c: g.P.mu, fija: true }); g.txt(p.c[i], X + 24, Y + CH / 2, { s: g.entra(p.c[i], 192, 72, { f: 'n', w: 700 }), f: 'n', w: 700, a: 'i', c: TINTA }); g.circ(X + 312, Y + CH / 2, 70, null, v ? TINTA : g.P.mu, v ? 7 : 4)
        const j = ORD.indexOf(i); if (j >= 0 && t >= T[j]) pega(g, imprime(g, 'cafe', 170, 170, c => { g.circ(85, 85, 74, g.P.ac); c.globalCompositeOperation = 'destination-out'; g.poli([[64, 48], [122, 85], [64, 122]], '#000') }, 0.13, (i + sem) % 6), X + 312 + (rnd(i, sem) - 0.5) * 18, Y + CH / 2 + (rnd(i, sem + 1) - 0.5) * 16, { r: (rnd(i, sem + 2) - 0.5) * 44, t0: T[j] }) } g.trazo([[440, 45], [440, 1045]], { lw: 4, c: g.P.mu, fija: true }) })
      g.camara([[0, 540, 960, 1]], () => { const f = va(t, 2.35, 0.5, 'in2'), e = va(t, 2.45, 0.5, 'borde'); if (e > 0) carton(mix(1560, 540, e), 1010, mix(9, 1.2, e), T2, 8); if (f < 1) carton(540 - 1150 * f, 1010 + 60 * f, -1.2 - 12 * f, T1, 2) }, { acerca: 0.003 })
      g.titular(p.tit, 90, 210, { t0: 4.35, clave: 4.95, s: 132 })
    }) }

  // ── Cartulina sobre la persona ──
  const mano = (g, x, y, s = 420, o = {}) => { const f = o.espejo ? -1 : 1, r = (o.r || 0) * G; return g.objeto('16-mano', x + f * s * 0.489 * cos(r), y + f * s * 0.489 * sin(r) + s * 0.033, { agarra: true, ...o, s }) }

  V9.nuevo('16-turnero', { w: 420, h: 400, p: { boca: [180, 100] }, dib(g) { g.forma([...EL(-20, -10, 180, undefined, 34, PI / 2, TAU), [168, 40], [214, 40], [214, 170], [-20, 170]], 'tema', { som: [-26, -20] }); g.forma(EL(-20, -10, 116, undefined, 34), 'papel', { sombra: false }); g.forma(EL(-20, -10, 86, undefined, 30), 'segundo', { sombra: false }); if (!g._neg) { g.circ(-20, -10, 60, null, 'rgba(29,36,33,.35)', 4); g.circ(-20, -10, 26, TINTA) } } })
  { const dient = (w, h) => { const q = [[w / 2, -h / 2], [w / 2, h / 2]]; for (let i = 0; i <= 8; i++) q.push([-w / 2 + (i % 2 ? 16 : 0), h / 2 - h * i / 8]); return q }
    pieza('x-sell-turno', F, { pal: 'rojo', sobre: true, hold: 4.4, que: 'Una mano arranca el número del aparato y el cartel del que atienden avanza apenas uno', a: 'vas por el', n: '98', b: ['atienden el 40', 'atienden el 41'] }, (g, t, p) => {
      const sale = va(paso(t, 12), 0.35, 0.25, 'lin'), tira = va(t, 1.1, 0.3, 'out'), llega = va(t, 0.5, 0.4, 'borde'), va2 = va(t, 1.7, 0.45, 'in2'), fin = 4.2
      const x = 350 + 60 * sale + 310 * tira, y = 1300 + 6 * tira, num = (n, X, Y, r) => g.dib(X, Y, { r: r * G }, () => { g.poli(dient(400, 330).map(q => [q[0] + 5, q[1] + 8]), 'rgba(12,15,13,.42)'); g.poli(dient(400, 330), '#fbf6e9'); g.txt(p.a, 10, -98, { s: g.entra(p.a, 330, 76), f: 'n', w: 700, c: TINTA }); g.txt(n, 10, 48, { s: g.entra(n, 320, 230, { f: 'k', w: 700 }), f: 'k', w: 700, c: TINTA }) })
      if (t < fin) num(p.n, x, y, 4 * tira + (t > 1.05 && t < 1.16 ? -3 : 0))
      g.recorte(240, 1300, { t0: 0, tf: fin }, () => g.objeto('16-turnero', 0, 0, { s: 400 }))
      if (va2 < 1 && llega > 0) mano(g, mix(1200, x + 130, llega) + 700 * va2, y + 60 + 60 * va2, 440)
      g.tira(p.b[0], 540, 232, { t0: 0.1, tf: 2.55, s: 104 }); g.tira(p.b[1], 540, 232, { t0: 2.55, tf: fin, s: 104, tono: 'tema' })
    }) }

  { const T = [0.45, 1, 1.5, 1.95, 2.4, 2.85, 3.2, 3.5], fi = i => min(i, 4), YF = i => 1146 + fi(i) * 86
    pieza('x-sell-seco', F, { pal: 'verde', sobre: true, hold: 4.8, que: 'Un sello repite la misma palabra sin volver a la almohadilla; al final ya no deja nada y la mano sigue', s: 'contestado' }, (g, t, p) => {
      if (t < 4.6) g.recorte(400, 1318, { t0: 0, modo: 'larga' }, () => { g.forma(RE(-320, -232, 640, 464), 'papel', { sem: 3 }); for (let i = 1; i < 5; i++) g.linea([[-290, YF(i) - 1318 - 43], [290, YF(i) - 1318 - 43]], 'rgba(29,36,33,.22)', 3); for (let i = 0; i < 4; i++) estampa(g, p.s, 0, YF(i) - 1318, { s: 92, an: 540, r: [-1.5, 1.2, -0.8, 1.6][i], t0: T[i], gasto: [0.08, 0.34, 0.56, 0.76][i], sem: i, c: g.tono('tema') }) })
      // entre golpe y golpe el sello se corre y deja ver lo que imprimió
      const n = T.findLastIndex(q => t >= q + 0.12), k = min(T.length - 1, n + 1), a = n < 0 ? [1500, 1180] : [400, YF(n)], b = n + 1 < T.length ? [400, YF(k)] : [1700, 1560], t0 = n < 0 ? 0.05 : T[n] + 0.12, t1 = n + 1 < T.length ? T[k] : 4.1, u = cl((t - t0) / (t1 - t0)), corre = n < 0 || n + 1 >= T.length ? 0 : sin(PI * u) ** 0.8 * min(380, (t1 - t0) * 900), e = n < 0 ? pr(u, 0, 1, 'out2') : n + 1 >= T.length ? pr(u, 0.15, 0.85, 'in2') : pr(u, 0, 1, 'sua')
      if (t > 0.05 && t < 4.1) taco(g, mix(a[0], b[0], e) + corre, mix(a[1], b[1], e), 580, 96, { mano: 560, alto: alto(t, T, 0.12, 0.06, 0.14) })
    }) }

  { const YT = 1210, H = 180, PX = 640, D = 150, T = [0.45, 0.95, 1.4, 1.8, 2.15, 2.47, 2.77, 3.05, 3.31], R = 40, PISO = 1575, SL = [0, -1, 1, -2, 2, -3, 3, -4, -5]
    pieza('x-sell-perfora', F, { pal: 'rojo', sobre: true, hold: 5.4, que: 'Una perforadora muerde una cartulina; lo que cae por cada agujero era un lead', a: 'cada agujerito', b: 'era alguien' }, (g, t, p) => {
      if (t >= 5.2) return; const av = T.reduce((a, q) => a + va(t, q + 0.14, 0.16, 'sua'), 0) * D, k = 1 - alto(t, T, 0.09, 0.05, 0.12), hy = YT + 118, entra = va(t, 0, 0.35, 'borde')
      g.en((1 - entra) * 700, 0, {}, () => g.forma(RE(PX + 64, YT - 70, 88, 330), 'claro', { sombra: false }))
      g.en((1 - entra) * -900, 0, {}, () => g.calada(RE(-160, YT, 1400, H), T.filter(q => t >= q).map((q, i) => EL(PX - av + i * D, hy, R, undefined, 22)), 'papel', { sem: 2 }))
      // los redondeles caen girando: papel de un lado, lead del otro
      T.forEach((q, i) => { const u = t - q - 0.03; if (u < 0) return; const y0 = YT + H + 40, y1 = PISO - R, d = Math.sqrt((y1 - y0) / 1500), w = min(1, u / d), x = PX + SL[i] * 88, X = mix(PX, x, pr(u, 0, d + 0.12, 'out2')), Y = mix(y0, y1, w * w), gi = cos(w * PI * 3); if (w < 1) g.en(X, Y, { sy: max(0.12, abs(gi)) }, () => { g.circ(4, 7, R, 'rgba(12,15,13,.42)'); w > 0.35 ? g.circ(0, 0, R, MAIZ) : g.circ(0, 0, R, CREMA) }); else g.ficha(X, Y, R, { sem: i }) })
      g.en((1 - entra) * 700, 0, {}, () => { g.forma(RE(PX - 95, YT + H + 6, 250, 54), 'oscuro'); g.forma(RE(PX - 24, YT - 40, 48, 26 + 60 * k), 'tinta', { sombra: false }); g.forma(RE(PX - 95, YT - 84, 250, 66), 'tema', { som: [0, -18] }); g.dib(PX + 130, YT - 72, { r: (11 - 9 * k) * G }, () => g.forma(RR(-300, -30, 330, 40, 18), 'oscuro')) })
      g.tira(p.a, 540, 232, { t0: 1.4, tf: 3.55, s: 104 }); g.tira(p.b, 540, 232, { t0: 3.55, tf: 5.2, s: 116, tono: 'tema' })
    }) }

  { const T = [0.8, 1.85, 2.85], X0 = 278, X1 = 802, Y = 1405, H = 176, RO = [2.4, -2, 1.4, 0]
    pieza('x-sell-capas-etiqueta', F, { pal: 'petroleo', sobre: true, hold: 5.2, que: 'Una caja con etiquetas pegadas una sobre otra; se despegan hasta la primera, y la caja sigue sin abrir', e: ['archivado', 'en pausa', 'en charla', 'nuevo'] }, (g, t, p) => {
      if (t >= 5) return; g.recorte(540, 1330, { t0: 0 }, () => { g.objeto('caja', 0, 0, { s: 800 }); g.forma(RE(-52, -142, 104, 330), 'segundo', { sombra: false }) }); if (t < 0.13) return
      const W = X1 - X0, etiq = (i, k) => { const xf = mix(X0, X1, k), z = g.entra(p.e[i], W - 70, 124, { f: 'k', w: 700 }), nuevo = i === 3; g.en(540, Y, { r: RO[i] * G }, () => g.en(-540, -Y, {}, () => {
        g.recorta(c => c.rect(xf, Y - H, W * 2, H * 2), () => { if (k < 0.02) g.rect(X0 + 4, Y - H / 2 + 7, W, H, 0, 'rgba(12,15,13,.3)'); g.rect(X0, Y - H / 2, W, H, 0, ['#fbf6e9', '#f3e7c9', '#e9dab5', '#fbf6e9'][i]); if (nuevo) g.resalta(540 - mide(p.e[3], { f: 'k', w: 700, s: z }) / 2 - 16, Y + 6, mide(p.e[3], { f: 'k', w: 700, s: z }) + 32, z * 0.9, 1); g.txt(p.e[i], 540, Y, { s: z, f: 'k', w: 700, c: TINTA }) })
        if (k > 0) { const w = (xf - X0); g.rect(xf, Y - H / 2 - 6, w + 10, H + 20, 0, 'rgba(12,15,13,.22)'); g.poli([[xf, Y - H / 2], [xf + w, Y - H / 2 - 12], [xf + w, Y + H / 2 - 12], [xf, Y + H / 2]], '#cbbd98'); g.rect(xf, Y - H / 2, min(14, w), H, 0, 'rgba(29,36,33,.2)') } })) }
      const k = T.map(q => va(paso(t, 24), q, 0.55, 'inout')), a = k.findIndex(q => q < 1); etiq(3, 0); for (let i = 2; i >= 0; i--) if (k[i] < 1) etiq(i, k[i])
      T.forEach((q, i) => { if (t < q - 0.32 || t > q + 0.95) return; const en = va(t, q - 0.32, 0.28, 'borde'), s = va(t, q + 0.5, 0.4, 'in2'), x = X0 + 2 * W * k[i]; if (k[i] >= 1) g.dib(X1 + W / 2 + 900 * s, Y - 12 + 40 * s, { r: s * 0.3 }, () => { g.rect(-W / 2 + 6, -H / 2 + 8, W, H, 0, 'rgba(12,15,13,.3)'); g.rect(-W / 2, -H / 2, W, H, 0, '#cbbd98') }); mano(g, mix(1250, k[i] >= 1 ? X1 + W : x, en) + 900 * s, Y + 10 + 40 * s, 420) })
    }) }

  { const B = [['d', 0.35, 1.15], ['h', 0.6, 1.3], ['m', 0.85, 1.4]], GO = 2.62
    pieza('x-sell-fechador', F, { pal: 'petroleo', sobre: true, hold: 5, que: 'Un fechador gira sus bandas hasta el día y la hora, y baja una sola vez con todo el peso', d: ['lunes', 'martes', 'miércoles', 'jueves'], h: ['14', '15', '16', '17'], m: ['15', '30', '45', '00'] }, (g, t, p) => {
      if (t >= 4.8) return; const sac = t >= GO && t < GO + 0.17 ? 9 : 0, st = { f: 'n', w: 800, c: TINTA }
      g.recorte(540, 1310 + sac, { t0: 0, modo: 'larga' }, () => { g.forma(RE(-425, -215, 850, 430), 'papel', { sem: 6 }); const c = g.tono('tema'); if (t > GO) { estampa(g, p.d.at(-1), 0, -92, { s: 190, an: 760, gasto: 0.13, sem: 3, c, r: -1.5 }); estampa(g, `${p.h.at(-1)}:${p.m.at(-1)}`, 0, 92, { s: 210, an: 760, gasto: 0.13, sem: 5, c, r: -1.5 }) } })
      const sube = va(t, 2.18, 0.28, 'sua') * (1 - pr(t, GO - 0.13, 0.13, 'in2')), sale = va(t, GO + 0.42, 0.5, 'in2'), pone = (V9.pose(t, 0.12, 'larga') || { s: 0 }).s, k = (n, a, d) => (p[n].length - 1) * va(paso(t, 24), a, d, 'inout'); if (!pone || sale >= 1) return
      g.dib(540 + 900 * sale, 1310 + sac - 34 * sube - 60 * sale, { s: pone * (1 + 0.09 * sube), r: (-1.5 + 10 * sale) * G }, () => { if (sube > 0) g.poli(RE(-330 + 20 * sube, -150 + 46 * sube, 680, 330), 'rgba(12,15,13,.28)')
        g.forma([[-110, -196], [110, -196], [150, -150], [-150, -150]], 'oscuro'); g.forma(RE(-345, -160, 690, 330), 'tema', { som: [0, -26] })
        const V = [[-300, 292, 'd'], [22, 128, 'h'], [172, 128, 'm']]; V.forEach(([x, w, n], i) => { const q = k(n, B[i][1], B[i][2]), h = 176; g.rect(x - 9, -98, w + 18, h + 18 + 16, 0, TINTA); g.recorta(c => c.rect(x, -89, w, h + 16), () => { g.rect(x, -89, w, h + 16, 0, '#fbf6e9'); p[n].forEach((s, j) => { const y = 7 + (j - q) * 150; if (abs(y - 7) < 180) g.txt(s, x + w / 2, y, { ...st, s: g.entra(s, w - 26, 112, st) }); g.rect(x, y + 72, w, 5, 0, 'rgba(29,36,33,.35)') }); g.rect(x, -89, w, 24, 0, 'rgba(29,36,33,.22)'); g.rect(x, 79, w, 24, 0, 'rgba(29,36,33,.22)') }) })
        g.circ(161, -14, 8, CREMA); g.circ(161, 26, 8, CREMA) })
    }) }

  { const CO = 4, W = 186, H = 208, X0 = 540 - 1.5 * W, Y0 = 1200, CAD = [0, 1, 5, 6, 2], T = [0.85, 1.4, 1.72, 1.98, 2.2]
    const BORDE = (() => { const o = [], w = W / 2 - 3, h = H / 2 - 3, arco = (x, y, a0) => { for (let i = 0; i <= 4; i++) { const a = a0 - PI * i / 4; o.push([x + 7 * cos(a), y + 7 * sin(a)]) } }; for (let i = 0; i < 6; i++) arco(-w + (i + 0.5) * w / 3, -h, PI); for (let i = 0; i < 7; i++) arco(w, -h + (i + 0.5) * 2 * h / 7, PI * 1.5); for (let i = 0; i < 6; i++) arco(w - (i + 0.5) * w / 3, h, 0); for (let i = 0; i < 7; i++) arco(-w, h - (i + 0.5) * 2 * h / 7, PI / 2); return o })()
    pieza('x-sell-plancha', F, { pal: 'verde', sobre: true, hold: 5, que: 'Una plancha de estampillas con un setter en cada una: se tira de la primera y arrastra a las de al lado', a: 'se va uno', b: 'y arrastra' }, (g, t, p) => {
      if (t >= 4.8) return; const est = (x, y, r = 0) => g.dib(x, y, { r: r * G }, () => { g.poli(BORDE.map(q => [q[0] + 4, q[1] + 7]), 'rgba(12,15,13,.42)'); g.poli(BORDE, '#fbf6e9'); g.forma(RE(-72, -83, 144, 166), 'claro', { sombra: false, fija: true }); g.forma(RE(-48, -48, 96, 96), 'tinta', { sombra: false, fija: true }) }), casa = i => [X0 + (i % CO) * W, Y0 + floor(i / CO) * H]
      const q = V9.pose(t, 0, 'larga'), s = q ? q.s : 0, tira = max(0, t - T[4])
      // las que quedan se ladean un poco con el tirón
      g.en(540, 1300, { s }, () => g.en(-540, -1300, {}, () => { for (let i = 0; i < 8; i++) { const j = CAD.indexOf(i), [x, y] = casa(i); if (j >= 0 && t >= T[j]) continue; est(x, y, tira > 0 ? [0, 0, 0, 5, -7, 0, 0, -4][i] * pr(tira, 0, 0.3, 'back') : 0) } }))
      // la fila que se va: cada una gira sobre la que tiene al lado y sale atrás
      CAD.map((i, j) => { const u = t - T[j]; if (u < 0 || u > 1) return; const [x, y] = casa(i), b = pr(u, 0, 0.22, 'out2'), w = max(0, u - 0.16); est(x - 34 * b - 1500 * w * w - 240 * w, y + 14 * b + 420 * w * w, -11 * b - 40 * w) })
      const e = va(t, 0.4, 0.36, 'borde'), u = max(0, t - T[0]), b = pr(u, 0, 0.22, 'out2'), w = max(0, u - 0.16), [hx, hy] = casa(0); if (t > 0.4 && u < 0.8) mano(g, mix(-160, hx - 34, e) - 34 * b - 1500 * w * w - 240 * w, hy + 40 + 420 * w * w, 420, { espejo: true })
      g.tira(p.a, 540, 232, { t0: 0.9, tf: 2.1, s: 110 }); g.tira(p.b, 540, 232, { t0: 2.1, tf: 4.8, s: 110, tono: 'tema' })
    }) }

  // sello de madera, de perfil. k 0 de canto → 1 con la goma hacia adelante
  V9.nuevo('16-sello', { w: 400, h: 380, p: o => ({ mango: [0, -110], goma: [0, 190] }), dib(g, o) { const k = o.k || 0, y = v => v * mix(1, 0.62, k) - 60 * k; g.forma(SU([[-74, y(-130)], [-58, y(-178)], [0, y(-192)], [58, y(-178)], [74, y(-130)], [38, y(-60)], [50, y(50)], [-50, y(50)], [-38, y(-60)]], 5), 'claro', { som: [-16, 0] }); g.forma([[-140, y(46)], [140, y(46)], [196, y(96)], [196, y(164)], [-196, y(164)], [-196, y(96)]], 'tema', { som: [0, -22] }); const y0 = y(164), h = mix(26, 176, k); g.forma(RE(-186, y0, 372, h), k > 0.05 ? 'segundo' : 'tinta', { sombra: false }); if (k > 0.05) { g.forma(RE(-172, y0 + 12 * k, 344, h - 24 * k), 'papel', { sombra: false }); g.en(0, y0 + h / 2, { sy: k }, () => g.txt(o.tx, 0, 0, { s: g.entra(o.tx, 310, 100, { f: 'k', w: 700 }), f: 'k', w: 700, c: g.tono('tema') })) } } })
  pieza('x-sell-no-baja', F, { pal: 'bordo', sobre: true, hold: 5.4, que: 'Un sello enorme baja decidido, se frena a un dedo del papel, lo giran para leer qué dice y queda al costado', s: 'revisado', q: '¿por quién?' }, (g, t, p) => {
    if (t >= 5.2) return; const baja = pr(t, 0.2, 0.42, 'in2'), t8 = paso(t, 8), duda = t > 0.95 && t < 1.7 ? 5 * sin(t8 * 40) : 0, k = va(paso(t, 24), 1.85, 0.42, 'sua') * (1 - va(paso(t, 24), 3.55, 0.35, 'sua')), va2 = va(t, 3.7, 0.55, 'sua'), S = 430
    g.recorte(450, 1485, { t0: 0, modo: 'larga' }, () => { g.forma([[-290, -52], [290, -52], [370, 60], [-370, 60]], 'papel', { sem: 4 }); for (let i = 0; i < 2; i++) g.linea([[-250 - i * 30, -18 + i * 34], [150 + i * 60, -18 + i * 34]], 'rgba(29,36,33,.3)', 6) })
    if (t < 0.2) return; const x = mix(mix(1330, 450, baja), 838, va2), y = mix(mix(900, 1258, baja ** 1.4), 1330, va2) - 26 * k - 60 * sin(PI * va2) + duda, r = -88 * va2, som = (1 - va2) * baja
    if (som > 0.4) g.elip(450, 1490, 190 * som, 24, 'rgba(12,15,13,.35)')
    const suelta = va(t, 4.35, 0.45, 'in2'), hy = y - 100 * (S / 400) * cos(r * G)
    g.objeto('16-sello', x, y, { s: S, r, k, tx: p.s }); if (suelta < 1) mano(g, x + 20 + 118 * sin(r * G) + 700 * suelta, hy - 34 * k + 100 * suelta, 430, { r: 14 })
    g.tira(p.q, 540, 232, { t0: 2.75, tf: 5.2, s: 122, tono: 'tema' })
  })

  V9.nuevo('16-numerador', { w: 260, h: 320, p: { goma: [0, 150] }, dib(g, o) { g.forma(RE(-20, -130, 40, 50), 'tinta', { sombra: false }); g.forma(RR(-72, -164, 144, 48, 22), 'oscuro'); g.forma(RE(-126, -92, 252, 200), 'tema', { som: [0, -20] }); g.rect(-106, -62, 212, 116, 0, TINTA); g.rect(-98, -54, 196, 100, 0, '#fbf6e9'); g.recorta(c => c.rect(-98, -54, 196, 100), () => g.txt(o.tx, 0, -3 - (o.salta || 0) * 60, { s: g.entra(o.tx, 176, 96, { f: 'n', w: 800 }), f: 'n', w: 800, c: TINTA })); g.forma(RE(-92, 108, 184, 34), 'tinta', { sombra: false }) } })
  { const T = [0.65, 1.45, 2.25, 3.05], X = [168, 416, 664, 912], Y = 1445, R = 104
    pieza('x-sell-numerador', F, { pal: 'petroleo', sobre: true, hold: 5, que: 'Un numerador salta de ficha en ficha; en una pega en el aire, y sigue contando como si nada', n: ['0041', '0042', '0043', '0044'] }, (g, t, p) => {
      if (t >= 4.8) return; X.forEach((x, i) => { if (t < i * 0.08) return; const salteada = i === 2; g.ficha(x, Y, R, { sem: i, ...(salteada ? V9.vida(t, { llega: 2.6, espera: 1.3, fin: 'pierde' }) : {}) }); if (!salteada && t >= T[i]) estampa(g, p.n[i], x, Y, { f: 'n', s: 104, an: 176, c: TINTA, gasto: 0.12, sem: i, r: [-5, 4, 0, -3][i], t0: T[i] }) })
      const i = T.findLastIndex(q => t >= q + 0.1), k = i + 1, u = i < 0 ? cl(t / 0.5) : k < 4 ? cl((t - T[i] - 0.1) / (T[k] - T[i] - 0.24)) : cl((t - T[3] - 0.25) / 0.5), xa = i < 0 ? -200 : X[i], xb = k < 4 ? X[k] : 1300, x = mix(xa, xb, k < 4 ? pr(u, 0, 1, 'sua') : pr(u, 0, 1, 'in2')), pie = j => j === 2 ? 1165 : 1318, y0 = i < 0 ? 1200 : pie(i), y1 = k < 4 ? pie(k) : 1200, golpe = k < 4 ? pr(t, T[k] - 0.12, 0.12, 'in2') : 0, y = k < 4 ? mix(mix(y0, 1182, pr(u, 0, 0.5, 'out2')), y1, golpe) : mix(y0, 1150, u), va2 = T.filter(q => t >= q).length, tx = p.n[min(3, max(0, va2 - (t < (T[va2 - 1] ?? 0) + 0.2 ? 1 : 0)))]
      if (t < 3.85) g.objeto('16-numerador', x, y + (k === 2 && golpe > 0 ? 28 * golpe : 0), { s: 250, tx, r: k < 4 ? 5 * sin(PI * u) : 8 * u })
    }) }

  V9.nuevo('16-pistola', { w: 640, h: 460, p: { boca: [-290, 40] }, dib(g, o) { g.forma(SU([[90, 20], [230, 0], [300, 210], [170, 240]], 4), 'oscuro'); g.forma(EL(40, -120, 108, undefined, 36), 'papel'); if (!g._neg) { g.circ(40, -120, 74, null, 'rgba(29,36,33,.35)', 4); g.circ(40, -120, 30, TINTA) } g.forma([[-290, -40], [-170, -110], [200, -110], [270, -20], [240, 60], [-200, 76], [-290, 76]], 'tema', { som: [0, -24] }); g.dib(70, 66, { r: (o.k || 0) * 0.35 }, () => g.forma(RR(-16, -8, 32, 104, 14), 'claro')); g.forma(RE(-318, -10, 60, 92), 'tinta', { sombra: false }) } })
  { const T = [0.6, 1.5, 2.4], XD = 610, PA = 238, Y = 1440, R = 106, E = [{}, { e: 'espera', k: 0.55 }, { e: 'perdida' }]
    pieza('x-sell-etiquetadora', F, { pal: 'azul', sobre: true, hold: 4.8, que: 'Una pistola de etiquetas pega la misma palabra en un lead lleno, uno a medias y uno vacío, sin mirar ninguno', e: ['tibio', 'tibio', 'tibio'] }, (g, t, p) => {
      if (t >= 4.6) return; const av = va(t, T[0] + 0.35, 0.42, 'sua') + va(t, T[1] + 0.35, 0.42, 'sua'), fin = va(t, 3.05, 0.5, 'sua'), k = 1 - alto(t, T, 0.06, 0.07, 0.16)
      E.forEach((e, i) => { const x = XD + (i - av) * PA + 168 * fin + (i > av ? (i - av) * 260 : 0); if (x > 1250) return; g.ficha(x, Y, R, { ...e, sem: i }); if (t >= T[i]) { const q = t - T[i] < 0.09 ? 1.1 : 1; g.dib(x + [4, -8, 6][i], Y + [-6, 10, 0][i], { r: [-8, 6, -4][i] * G, s: q }, () => { g.rect(-108, -48, 226, 112, 0, 'rgba(12,15,13,.35)'); g.poli([[-112, -56], [96, -56], [114, -38], [114, 38], [96, 56], [-112, 56]], '#fbf6e9'); g.txt(p.e[i], 0, 0, { s: g.entra(p.e[i], 190, 92, { f: 'n', w: 800 }), f: 'n', w: 800, c: TINTA }) }) } })
      const sale = va(t, 3, 0.45, 'in2'); if (t > 0.05 && sale < 1) g.objeto('16-pistola', XD + 212 + 14 * k + (1 - va(t, 0.05, 0.35, 'borde')) * 600 + 700 * sale, 1262 - 10 * k, { s: 460, r: 3 * k - 12, k })
    }) }
}
