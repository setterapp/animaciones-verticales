// Familia 10 · Qué hace un setter con IA y qué no: contesta, califica, sigue, agenda y guarda; el guion y las decisiones son de la persona
{ const { pieza, familia, pr, va, mix, cl, rnd, curva, punto, parcial, paso, pose, pRect, pElipse, pSuave, pCapsula, TINTA, CREMA } = V9, { sin, cos, PI, min, max, floor, abs, sqrt, hypot, ceil } = Math
  const F = 'ia', AZUL = '#4d86d9', AZUL2 = '#3a6cb8', BARRO = '#D97757', NEG = { f: 'n', w: 700 }
  const ruta = (c, q) => q.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))
  // el robot con brazos y patas de caño. manos: [izquierda, derecha] en coordenadas de la pieza (null = colgando) · piso: y donde pisa · anda: px recorridos
  const robo = (g, x, y, z, o = {}) => { const q = z / 20, lw = q * 1.45, som = g.p.sobre && 'rgba(12,15,13,.42)', cano = P => { if (som) g.linea(P.map(p => [p[0] + 5, p[1] + 8]), som, lw); g.linea(P, AZUL2, lw) }
    if (o.piso) for (const s of [-1, 1]) { const f = o.anda == null ? 0 : o.anda / (z * 0.16) + (s > 0 ? PI : 0), px = x + s * 3 * q + (o.anda == null ? 0 : sin(f) * 2.4 * q), py = o.piso - lw / 2 - (o.anda == null ? 0 : max(0, cos(f)) * 1.8 * q); cano([[x + s * 3 * q, y + 4 * q], [px, py], [px + 1.5 * q * (o.mira ?? 1), py]]) }
    const M = o.manos || []; for (const s of [-1, 1]) { const m = M[s < 0 ? 0 : 1], h = [x + s * 7 * q, y + 1.8 * q], a = m || [h[0] + s * 2.2 * q, h[1] + 3.6 * q], d = hypot(a[0] - h[0], a[1] - h[1]), cb = min(d * 0.18, 2.4 * q); if (m === false) continue; cano(curva([h, [(h[0] + a[0]) / 2 + s * cb * 0.6, (h[1] + a[1]) / 2 + cb], a], 8)); g.circ(a[0], a[1], q * 1.25, AZUL2) }
    return g.ia(x, y, z, { tipo: 'robot', gesto: o.gesto }) }
  // un mensaje es un papel con pico. cola: [dx, dy] de la punta desde el centro
  const msj = (g, s, x, y, o = {}) => { const st = { ...NEG, s: g.entra(s, o.an || 520, o.z || 64, NEG) }, R = String(s).split('|'), w = max(...R.map(r => V9.mide(r, st))) + st.s * 1.1, h = st.s * (1.08 * R.length + 0.75), [dx, dy] = o.cola || [0, h], cx = cl(dx * 0.5, -w / 2 + 50, w / 2 - 50), P = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]
    P.splice(dy > 0 ? 3 : 1, 0, ...(dy > 0 ? [[cx + 26, h / 2], [dx, dy], [cx - 26, h / 2]] : [[cx - 26, -h / 2], [dx, dy], [cx + 26, -h / 2]]))
    const osc = ['tema', 'tinta', 'oscuro'].includes(o.tono); g.dib(x, y, { s: o.s, r: o.r, o: o.o }, () => { g.forma(P, o.tono || 'papel', { lw: 5, sem: o.sem }); R.forEach((r, i) => g.txt(r, 0, (i - (R.length - 1) / 2) * st.s * 1.08, { ...st, c: osc ? CREMA : TINTA })) }); return { w, h } }
  // entra en dos poses, como todo papel
  const entra = (t, t0, tf) => pose(t, t0, 'corta', tf)
  familia(F, 'Qué hace un setter con IA y qué no', 'Las cinco cosas que hace, con qué guion las hace y cuándo entra una persona.')

  // ── 2 · un tintero con tu voz: tres cartas distintas, la misma tinta
  { const XP = 330, YP = 1300, BO = [XP, YP - 262], PIE = 1560, L = [[210, 2], [540, 5], [870, 3]], A = [0.3, 1.55, 3.2], ALTO = n => 150 + n * 62
    const REN = L.map(([x, n], i) => Array.from({ length: n }, (_, j) => { const w = j === n - 1 ? 130 : 210, y = 610 + j * 62; return Array.from({ length: 27 }, (_, k) => [x - 105 + w * k / 26, y + 13 * sin(k * 1.35 + i + j * 2) * (0.6 + 0.4 * rnd(k, i * 9 + j))]) }))
    const DUR = n => 0.2 + n * 0.16
    pieza('x-ia-tintero', F, { pal: 'petroleo', hold: 6.8, que: 'Un tintero en corte: el robot moja la pluma ahí y escribe tres cartas distintas', voz: 'tu voz', nombres: ['Caro', 'Bruno', 'Juli'], tit: 'Tu tinta. Otra|carta cada *vez' }, (g, t, p) => {
      g.piso(PIE); let baja = 0, punta = [BO[0] + 60, BO[1] - 60], moja = 0
      const listo = [0.0, 0.0, 0.0].map((_, i) => { const a = A[i], n = L[i][1], w0 = a + 0.62, d = DUR(n), k = cl((t - w0) / d), f = va(t, a, 0.2, 'sua') * (1 - va(t, a + 0.24, 0.2, 'sua')); baja += va(t, a + 0.1, 0.35, 'sua') / 3
        const dentro = [BO[0], BO[1] + 210 * f], j = min(n - 1, floor(k * n)), en = punto(REN[i][j], cl(k * n - j)); if (t >= a - 0.25) { const ida = va(t, a - 0.25, 0.25, 'sua'), vuelta = va(t, w0 - 0.24, 0.24, 'sua'); punta = [mix(mix(punta[0], dentro[0], ida), en[0], vuelta), mix(mix(punta[1], dentro[1], ida), en[1], vuelta)] } if (t > w0 + d) { const s = va(t, w0 + d, 0.3, 'sua'); punta = [mix(en[0], BO[0] + 24, s), mix(en[1], BO[1] + (i === 2 ? 110 : -70), s)] } return k * n })
      g.trazo([[-20, 480], [1100, 480]], { lw: 7 })
      L.forEach(([x, n], i) => { const h = ALTO(n); g.forma(pRect(x - 142, 470, 284, h), 'papel', { som: [-18, -14], den: 0.2, sem: i }); g.txt(p.nombres[i] || '', x - 105, 536, { ...NEG, s: 56, a: 'i' }); REN[i].forEach((r, j) => g.trazo(r, { k: cl(listo[i] - j), lw: 9, c: 'tema', fija: true })) })
      // banco y robot
      for (const s of [-1, 1]) g.forma([[780 + s * 78 - 17, 1340], [780 + s * 78 + 17, 1340], [780 + s * 106 + 17, PIE], [780 + s * 106 - 17, PIE]], 'segundo', { lw: 5 }); g.forma(pRect(636, 1306, 288, 40), 'tema', { lw: 5 })
      const mano = [punta[0] + 62, punta[1] - 118]
      robo(g, 780, 1213, 330, { manos: [mano, null] })
      // pluma por delante del brazo
      const pluma = () => g.dib(...punta, { r: 0.48 }, () => { g.forma([[0, 0], [-13, -44], [-9, -150], [9, -150], [13, -44]], 'tinta', { lw: 3 }); g.forma(pSuave([[0, -110], [-52, -220], [-46, -350], [10, -440], [52, -330], [40, -210]], 6), 'papel', { som: [-14, 0] }); g.trazo([[0, -120], [8, -410]], { lw: 5 }) })
      // tintero en corte
      const niv = mix(-120, 78, baja), DEN = [[-92, -220], [92, -220], [92, -150], [206, -96], [206, 152], [-206, 152], [-206, -96], [-92, -150]]
      g.dib(XP, YP, {}, c => { g.forma([[-128, -260], [128, -260], [128, -168], [246, -112], [246, 186], [-246, 186], [-246, -112], [-128, -168]], 'segundo', { som: [-24, 0] }); g.forma(DEN, 'papel', { lw: 5 }); g.poli([[-92, -266], [92, -266], [92, -214], [-92, -214]], g.P.bg) })
      if (punta[1] > BO[1] - 20) pluma()
      g.dib(XP, YP, {}, () => { g.recorta(c => ruta(c, DEN), () => { const S = []; for (let i = 0; i <= 16; i++) S.push([-206 + i * 25.75, niv + 5 * sin(i * 1.1 + t * 7)]); g.c.save(); g.c.globalAlpha = 0.94; g.poli([...S, [206, 160], [-206, 160]], g.P.ac); g.c.restore(); g.trazo(S, { lw: 6 }) }); g.forma(pRect(-262, 158, 524, 102), 'tema', { lw: 6, som: [0, -16] }); g.txt(p.voz, 0, 209, { s: g.entra(p.voz, 440, 78, { f: 'k', w: 700 }), f: 'k', w: 700, c: CREMA }) })
      for (const s of [-1, 1]) g.trazo([[XP + s * 92, YP - 262], [XP + s * 128, YP - 262]], { lw: 7 })
      if (punta[1] <= BO[1] - 20) pluma()
      g.titular(p.tit, 90, 220, { t0: 4.75, clave: 5.35, s: 118 })
    }) }

  // ── 3 · cada charla deja tres tarjetas en el fichero, que se llena de abajo hacia arriba
  { const X = i => 222 + i * 318, AN = 286, Y1 = 1450, AL = 134, T = [0.15, 1.75, 2.75, 3.5, 4.1, 4.6], D = [1.6, 1, 0.75, 0.6, 0.5, 9]
    pieza('x-ia-fichero', F, { pal: 'petroleo', hold: 6.8, que: 'De cada charla caen tres tarjetas y el fichero se llena de abajo hacia arriba', cols: ['Rubro', 'Problema', 'Plazo'], rubro: ['yoga', 'inglés', 'nutrición', 'danza', 'finanzas', 'fitness'], problema: ['la espalda', 'sin tiempo', 'arranca y deja', 'da vueltas', 'sin orden', 'se estancó'], plazo: ['en marzo', 'ya', 'este mes', 'en verano', 'sin apuro', 'en enero'] }, (g, t, p) => {
      const D3 = [p.rubro, p.problema, p.plazo], Y0 = 380
      g.forma(pRect(40, 600, 1000, 1000), 'tema', { som: [-30, 0] })
      for (let j = 0; j < 3; j++) { g.forma(pRect(X(j) - AN / 2, 560, AN, Y1 - 560), 'papel', { lw: 5, som: [-24, 0], den: 0.2 }); g.poli(pRect(X(j) - AN / 2 - 4, 548, AN + 8, 40), g.P.bg); g.txt(p.cols[j], X(j), 1525, { s: g.entra(p.cols[j], AN - 10, 72, NEG), ...NEG, c: CREMA }) }
      T.forEach((a, i) => { if (t < a) return; const u = t - a, cae0 = a + D[i] * (i ? 0.34 : 0.45), ult = i === T.length - 1, fx = 1120 * (1 - va(t, a, 0.42, 'borde')) - (ult ? 0 : 1180 * va(t, a + D[i] - 0.12, 0.34, 'in2')), c0 = ult ? a + 0.5 : cae0
        // la charla: una tira de papel con el lead y lo que dijo
        const hecha = t > c0 + 0.3; if (fx > -1150) { g.dib(540 + fx, Y0, { r: (rnd(i, 3) - 0.5) * 0.03 }, () => { g.forma([[-480, -96], [480, -96], [480, 96], [-330, 96], [-392, 150], [-398, 96], [-480, 96]], 'papel', { som: [0, -20], den: 0.2, sem: i }) }) }
        for (let j = 0; j < 3; j++) { const s = D3[j][i % D3[j].length], c1 = c0 + j * 0.07, dest = Y1 - AL / 2 - 4 - i * AL, h = dest - Y0, Tc = sqrt(h / 2300), k = cl((t - c1) / Tc), y = Y0 + h * k * k, x = X(j) + (k > 0 ? 0 : fx), z = g.entra(s, AN - 56, 58, NEG); if (t < c1 && fx < -1100) continue
          g.dib(x, y, { r: (rnd(i * 3 + j, 6) - 0.5) * 0.05 * k }, () => { if (k > 0) g.forma(pRect(-AN / 2 + 12, -AL / 2 + 6, AN - 24, AL - 12), i % 2 ? 'segundo' : 'papel', { lw: 5, sem: i + j }); else if (!hecha) g.resalta(-AN / 2 + 24, 4, AN - 48, 74, cl((t - c1 + 0.45) / 0.25)); g.txt(s, 0, 0, { ...NEG, s: z }) }) }
        g.ficha(540 + fx - 400, Y0 - 100, 50, { e: hecha ? 'atendida' : 'llena' }) })
    }) }

  // ── 4 · doce tareas: el rayado se contagia sobre lo que hace la IA y lo que queda en blanco se agranda
  { const X0 = 80, Y0 = 420, W0 = 920, H0 = 1140, w = W0 / 3, h = H0 / 4, B = [2, 6, 10], ORD = [0, 1, 3, 4, 7, 5, 8, 9, 11]
    pieza('x-ia-lo-blanco', F, { pal: 'petroleo-plano', hold: 6.6, que: 'Doce tareas: el rayado cubre lo que hace la IA y las tres en blanco crecen', tareas: ['Saludar', 'Contestar', 'Cerrar', 'Preguntar', 'Calificar', 'Seguir', 'Enseñar', 'Retomar', 'Agendar', 'Anotar', 'Decidir', 'Guardar'], tit: 'Lo blanco es *tuyo' }, (g, t, p) => {
      const cr = va(t, 3.35, 1, 'viaje'), cel = i => [X0 + (i % 3) * w, Y0 + floor(i / 3) * h]
      for (let i = 0; i < 12; i++) { const b = B.includes(i); if (b) continue; const [x, y] = cel(i), T = 0.95 + ORD.indexOf(i) * 0.22, k = V9.paso(va(t, T, 0.34, 'sua'), 24), s = p.tareas[i] || ''
        g.txt(s, x + w / 2, y + h / 2, { ...NEG, s: g.entra(s, w - 50, 70, NEG), o: 1 - 0.75 * k }); if (k > 0) g.trama(i % 2 ? pRect(x, y, w, h * k) : pRect(x, y, w * k, h), { rayas: true, den: 0.42, c: 'tema' }) }
      if (cr > 0) B.forEach(i => { const [x, y] = cel(i); g.trama(pRect(x, y, w, h), { rayas: true, den: 0.42, c: 'tema' }) }) // el rayado sigue por debajo de lo que se agranda
      for (let i = 1; i < 3; i++) g.trazo([[X0 + i * w, Y0], [X0 + i * w, Y0 + H0]], { lw: 5 }); for (let i = 1; i < 4; i++) g.trazo([[X0, Y0 + i * h], [X0 + W0, Y0 + i * h]], { lw: 5 })
      g.trazo([...pRect(X0, Y0, W0, H0), [X0, Y0]], { lw: 8 })
      B.forEach((i, n) => { const [x, y] = cel(i), m = 34, H = (H0 - m * 4) / 3, a = [mix(x, X0 + m, cr), mix(y, Y0 + m + n * (H + m), cr), mix(w, W0 - m * 2, cr), mix(h, H, cr)], s = p.tareas[i] || ''; g.forma(pRect(...a), 'papel', { lw: mix(5, 8, cr) }); const z1 = g.entra(s, w - 50, 70, NEG), z2 = g.entra(s, 720, 170, { f: 'k', w: 700 }), cx = a[0] + a[2] / 2, cy = a[1] + a[3] / 2; cr < 0.35 ? g.txt(s, cx, cy, { ...NEG, s: mix(z1, z1 * 1.35, cr / 0.35) }) : g.txt(s, cx, cy, { f: 'k', w: 700, s: mix(z2 * 0.55, z2, (cr - 0.35) / 0.65) }) })
      g.titular(p.tit, 80, 260, { t0: 4.35, clave: 4.75, s: 124, lin: 1 })
    }) }

  // ── 5 · diez a la vez: los rayos del destello se estiran hasta cada una
  { const C = [540, 1070], N = 10, P = Array.from({ length: N }, (_, i) => { const a = -PI / 2 + PI / N + i / N * PI * 2 + (rnd(i, 4) - 0.5) * 0.16, e = i % 2 ? 1 : 0.84; return [C[0] + cos(a) * 405 * e, C[1] + sin(a) * 545 * e, C[0] + cos(a) * 1500, C[1] + sin(a) * 1500, a] })
    pieza('x-ia-a-la-vez', F, { pal: 'petroleo-plano', hold: 4.6, que: 'Diez leads entran en el mismo segundo y el destello alcanza a los diez', tit: 'Diez a la vez,|ninguna *espera' }, (g, t, p) => {
      const D = 1.75, k = va(t, D, 0.2, 'out'), kb = 1 - va(t, D + 0.75, 0.5, 'sua')
      P.forEach(([x, y, x0, y0, a], i) => { const e = va(t, 0.25 + rnd(i, 7) * 0.12, 0.8, 'borde'), X = mix(x0, x, e), Y = mix(y0, y, e), d = hypot(x - C[0], y - C[1]) - 74
        if (k > 0 && kb > 0) g.trazo([[C[0] + cos(a) * 60, C[1] + sin(a) * 60], [C[0] + cos(a) * d, C[1] + sin(a) * d]], { k, k0: 1 - kb, lw: 30, pincel: true, c: BARRO, sem: i, f0: 10, f1: 90 })
        const vac = cl((t - 1) / 3.4), ok = t > D + 0.16, g1 = ok ? sin(cl((t - D - 0.16) / 0.2) * PI) : 0; g.ficha(X + cos(a) * g1 * 16, Y + sin(a) * g1 * 16, 64, ok ? { e: 'atendida', sem: i } : { e: 'espera', k: vac, sem: i }) })
      g.ia(...C, 330 * (1 - 0.1 * sin(cl((t - D + 0.22) / 0.24) * PI) + 0.12 * sin(cl((t - D - 0.02) / 0.3) * PI)), { modo: 'quieto' })
      g.titular(p.tit, 90, 230, { t0: 2.45, clave: 2.95, s: 122 })
    }) }

  // ── 6 · la fila sigue de largo; una toma otra vía que se dibuja en el momento
  { const X = 290, YD = 900, V = 520, CADA = 0.36, R = 58, ESP = 5, VIA = curva([[X, YD], [X + 14, 1010], [X + 90, 1130], [X + 260, 1185], [X + 430, 1196], [850, 1222]], 12), tD = 0.2 + ESP * CADA
    pieza('x-ia-desvio', F, { pal: 'petroleo-plano', hold: 5.4, que: 'De cerca, una fila pasa por el destello; una ficha distinta toma otra vía, la cámara se abre y ahí estás vos', vos: 'vos', duda: '?', tit: 'Esta es|para una|*persona' }, (g, t, p) => { g.camara([[0, 318, 850, 1.75], [tD - 0.05, 540, 960, 1, 1.15, 'viaje']], () => {
      g.trazo([[X, -40], [X, 1980]], { lw: 7 })
      const kv = va(t, tD - 0.05, 0.75, 'sua'); g.trazo(VIA, { k: kv, lw: 16, c: 'tema' })
      const lleg = tD + 0.12 + 1.35, golpe = sin(cl((t - lleg) / 0.18) * PI), q = entra(t, tD + 0.45)
      if (q) g.dib(850 + golpe * 4, 1432 + golpe * 16, { s: q.s, r: q.r }, () => { g.forma(pRect(-130, -130, 260, 260), 'tinta', { lw: 5 }); g.txt(p.vos, 0, 0, { s: g.entra(p.vos, 200, 110, { f: 'k', w: 700 }), f: 'k', w: 700, c: CREMA }) })
      for (let i = -6; i < 20; i++) { if (i === ESP) continue; const y = YD + (t - 0.2 - i * CADA) * V; if (y < -80 || y > 2000) continue; g.ficha(X, y, R, { e: y > YD ? 'atendida' : 'llena', sem: i + 9 }) }
      const y = YD + (t - tD) * V, u = va(t, tD + 0.12, 1.35, 'trayecto'), P = t < tD ? [X, y] : t < tD + 0.12 ? [X, YD] : punto(VIA, u); g.ficha(P[0], P[1], mix(R, 78, va(t, tD - 0.9, 0.4)), {}); g.txt(p.duda, P[0], P[1], { s: 108, f: 'k', w: 700, c: TINTA })
      g.poli(pElipse(X, YD, 122, 122, 30), g.P.bg); const late = sin(cl((t - tD + 0.1) / 0.3) * PI); g.ia(X, YD, 230 * (1 + 0.14 * late), {})
      if (t > tD && t < tD + 0.3) g.ficha(P[0], P[1], 78, {}), g.txt(p.duda, P[0], P[1], { s: 108, f: 'k', w: 700, c: TINTA })
      }); g.titular(p.tit, 490, 560, { t0: 2.95, clave: 3.65, s: 122, an: 520 })
    }) }

  // ── 7 · el caso que faltaba: a mano adentro, y al alejarse ya quedó en imprenta
  pieza('x-ia-caso-raro', F, { pal: 'petroleo-mesa', hold: 6.8, que: 'La cámara baja hasta el caso en blanco, un lápiz lo completa y al volver ya está impreso', tit: 'Tu proceso', casos: ['Pregunta el precio: rangos', 'Dice que lo piensa: jueves', 'No contesta: tres días', 'Ya es alumno: soporte', 'Pregunta horarios: dos turnos', 'Pide hablar con vos'], mano: 'avisame' }, (g, t, p) => {
    const n = p.casos.length, ya = t > 4.35, R = p.casos.map((s, i) => i === n - 1 ? `${s}: ${ya ? p.mano : '_'}` : s), esc = [2.35, 3.25]
    g.camara([[0, 540, 760, 1.06], [0.75, 540, 1440, 1.2, 1.35, 'viaje'], [3.85, 540, 960, 0.98, 1.35, 'viaje']], () => {
      g.plano(0.88, () => g.con('cartulina', () => g.objeto('carpeta', 600, 1010, { s: 1180, r: 4 })))
      const d = g.documento(540, 950, 900, 1330, { r: -1.4, tit: p.tit, R, s: 70, lh: 172 }), v = d.v[n - 1]
      if (ya) g.recuadro(d.r[n - 1], { t0: 5.15, aire: 18 })
      const k = cl((t - esc[0]) / (esc[1] - esc[0])), a = V9.mide(p.mano, { f: 'h', w: 700, s: 104 })
      if (!ya && t > esc[0]) g.recorta(c => c.rect(v.x0 - 20, v.y0 - 80, 24 + a * k, 220), () => g.txt(p.mano, v.x0 + 4, v.y - 6, { s: 104, f: 'h', w: 700, a: 'i', c: g.P.ac }))
      const en = va(t, 1.75, 0.6, 'borde') * (1 - va(t, esc[1] + 0.12, 0.5, 'in2')), x = v.x0 + 6 + a * k, y = v.y + 14 + (k > 0 && k < 1 ? 20 * sin(k * 40) : 0); if (en > 0) g.con('cartulina', () => { const q = -0.9 - PI; g.dib(mix(1500, x, en), mix(1900, y, en), { r: 0.95 }, () => g.objeto('lapiz', 330, 0, { s: 660 })) })
    }, { acerca: 0.004 })
  })

  // ── 8 · tu recorte repite tus gestos medio segundo después; vos te vas y él sigue
  { const ALTO = 740, PISO = 1580, G1 = [[0.25, 'saluda', false], [1.2, 'hombros'], [2.05, 'senala', false], [2.75, 'espera']], HALO = Array.from({ length: 12 }, (_, i) => [cos(i / 12 * PI * 2) * 13, sin(i / 12 * PI * 2) * 13])
    pieza('x-ia-doble', F, { pal: 'petroleo-teatro', hold: 6.8, que: 'Un recorte tuyo repite tus gestos; vos salís y él sigue conversando', tit: 'Habla como vos.|Vos no *estás' }, (g, t, p) => {
      g.tablas(1500)
      const XD = 522, D = { rol: 'vos', t: max(0, t - 0.6), hace: [...G1, [3.2, 'habla'], [4.1, 'espera'], [5.1, 'habla']] } // de a uno: cuando habla el recorte la lead espera, y al revés
      g.con('cartulina', () => { g.forma([[XD - 120, PISO + 30], [XD - 70, PISO - 26], [XD + 90, PISO - 26], [XD + 140, PISO + 30]], 'claro', { lw: 5 }) })
      const n0 = g._neg; g._neg = CREMA; try { for (const [a, b] of HALO) g.figura(XD + a, PISO + b, ALTO, D) } finally { g._neg = n0 }
      const r = g.figura(XD, PISO, ALTO, D); if (r) g.ia(r.pecho[0] + 4, r.pecho[1], 118, {})
      g.figura(922, PISO + 6, ALTO - 20, { rol: 'lead', mira: -1, ficha: t < 4.6 ? { e: 'espera', k: cl(t / 9) } : { e: 'atendida' }, hace: [[0, 'espera'], [4.75, 'habla'], [5.65, 'espera']] })
      g.figura(180, PISO + 26, ALTO, { rol: 'vos', hace: [...G1, [3.05, 'camina', -520, 1.2]] })
      g.telon({ an: 76 }); g.titular(p.tit, 120, 330, { t0: 4, clave: 5, s: 112, an: 840 })
    }) }

  // ── 9 · cambio de guardia: la puerta no termina de cerrarse y ya hay alguien en el mostrador
  { const XP = 262, SP = 420, YP = 1510 - SP / 560 * 500, XC = 790, XR = 762, PISO = 1530
    pieza('x-ia-guardia', F, { pal: 'verde-teatro', hold: 6.8, que: 'El setter cuelga el saco y se va; antes de que la puerta cierre entra el robot y atiende', tit: '18:00. Cambio|de *guardia' }, (g, t, p) => {
      const k = va(t, 1.55, 0.45, 'sua') * (1 - va(t, 3.05, 1.15, 'in2')), o = { s: SP, k }, e = SP / 560, hueco = c => c.rect(XP - 230 * e, 0, 460 * e, 1520), cuelga = t > 1.42
      g.tablas(1500)
      g.con('cartulina', () => g.objeto('reloj', 760, 700, { s: 210, hora: 18 + t * 0.012 }))
      g.objeto('puerta', XP, YP, { ...o, capa: 'atras' })
      const S = { rol: 'setter', ropa: cuelga ? 'claro' : 'papel', mira: -1, hace: [[0, 'habla'], [0.45, 'camina', -262, 0.75], [1.15, 'golpea2'], [1.6, 'camina', -268, 0.65], [2.25, 'camina', -330, 0.75]] }, adentro = t > 2.25, gente = () => g.figura(XC, PISO, 690, S)
      if (adentro && t < 3) g.recorta(hueco, gente)
      const xr = mix(-60, XP, va(t, 2.75, 0.55, 'lin')) + (XR - XP) * va(t, 3.3, 0.85, 'sua'), sube = va(t, 3.95, 0.3, 'out'), ry = mix(PISO - 154, 1140, sube) - 60 * sin(cl((t - 3.95) / 0.3) * PI), rob = () => robo(g, xr, ry, 280, { piso: ry + 154, anda: t < 4.1 ? xr : null, manos: t > 4.8 && t < 5.4 ? [null, [xr + 175, 1180]] : [] })
      if (t > 2.7 && t < 3.3) g.recorta(hueco, rob)
      g.objeto('puerta', XP, YP, { ...o, capa: 'delante' })
      // el gancho y el saco
      g.con('cartulina', () => { g.forma(pRect(440, 948, 170, 30), 'claro', { lw: 4 }); g.trazo([[526, 976], [526, 1004], [546, 1010]], { lw: 11, c: CREMA }); if (cuelga) g.dib(526, 1004, { r: 0.16 * sin((t - 1.42) * 9) * Math.exp(-(t - 1.42) * 2.6) }, () => { g.forma(pSuave([[-14, 0], [16, 0], [66, 26], [92, 170], [58, 178], [52, 120], [58, 262], [-58, 262], [-52, 120], [-58, 178], [-92, 170], [-66, 26]], 3), 'papel', { lw: 5 }); g.trazo([[0, 20], [0, 258]], { lw: 4, c: 'tinta' }); g.forma(pRect(20, 74, 28, 28), 'tinta', { lw: 3, sombra: false }) }) })
      if (!adentro) gente(); if (t >= 3.3) rob()
      // mostrador por delante, con el lead que llega
      g.con('cartulina', () => { g.forma(pRect(590, 1310, 420, 300), 'claro', { som: [-30, 0] }); g.forma(pRect(560, 1268, 520, 50), 'papel') })
      const fx = mix(1180, 955, va(t, 4.1, 0.5, 'borde')); if (t < 1) g.ficha(930, 1210, 58, { e: 'atendida', o: 1 - va(t, 0.75, 0.2) }); if (t > 4.1) g.ficha(fx, 1210, 58, t > 5 ? { e: 'atendida' } : {})
      g.telon({ an: 70 }); g.titular(p.tit, 130, 300, { t0: 3.6, clave: 4.4, s: 116, an: 820 })
    }) }

  // ── 10 · el apuntador: abajo soplás la línea, arriba el robot se la dice a la lead
  { const PI1 = 1130, T = [0.55, 2.75]
    pieza('x-ia-apuntador', F, { pal: 'petroleo-teatro', hold: 6.8, que: 'Desde abajo del escenario pasás la línea y el robot se la dice a la lead', lineas: ['qué probaste|hasta ahora?', 'y qué te|frenó?'], hoja: 'guion', tit: 'El guion|lo ponés *vos' }, (g, t, p) => {
      g.con('cartulina', () => { g.forma(pRect(-40, PI1 + 56, 1200, 900), 'oscuro', { fija: true, sombra: false }); g.forma(pRect(-40, PI1, 440, 64), 'segundo', { fija: true }); g.forma(pRect(700, PI1, 460, 64), 'segundo', { fija: true }) })
      const L = p.lineas.slice(0, 2), habla = i => T[i] + 0.95
      g.figura(840, PI1 + 10, 560, { rol: 'lead', mira: -1, ficha: t > 5 ? { e: 'atendida' } : {}, hace: [[0, 'espera'], [2.1, 'habla'], [2.7, 'espera'], [4.3, 'habla'], [5.2, 'ofrece']] })
      const dice = L.some((_, i) => t > habla(i) && t < habla(i) + 0.8), xr = 270; robo(g, xr, 985, 250, { piso: PI1, gesto: dice ? 'saluda' : 'parpadea', manos: [null, dice ? [xr + 150, 950] : null] })
      const sopla = L.some((_, i) => t > T[i] - 0.25 && t < T[i] + 0.7), r = g.figura(560, 2120, 960, { rol: 'vos', mira: -1, hace: [[0, 'espera'], [T[0] - 0.3, 'telefono'], [T[0] + 0.8, 'espera'], [T[1] - 0.3, 'telefono'], [T[1] + 0.8, 'espera']] })
      // el guion en la mano, por delante
      g.con('cartulina', () => g.dib(790, 1500 + (sopla ? -10 : 0), { r: 0.12 }, () => { g.forma(pRect(-130, -170, 260, 340), 'papel'); g.txt(p.hoja, 0, -106, { s: g.entra(p.hoja, 210, 72, { f: 'k', w: 700 }), f: 'k', w: 700, c: TINTA }); for (let i = 0; i < 4; i++) { const viva = sopla && i === (t > 2 ? 2 : 0); if (viva) g.resalta(-104, -34 + i * 48, 200, 34, 1); g.trazo([[-98, -34 + i * 48], [i % 2 ? 60 : 96, -34 + i * 48]], { lw: 8, c: 'tinta', fija: true }) } }))
      // la casilla del apuntador, abierta hacia nosotros
      g.con('cartulina', () => { g.forma([[384, PI1 + 6], [400, PI1 - 60], [470, PI1 - 104], [630, PI1 - 104], [700, PI1 - 60], [716, PI1 + 6], [674, PI1 + 6], [660, PI1 - 36], [610, PI1 - 62], [490, PI1 - 62], [440, PI1 - 36], [426, PI1 + 6]], 'claro', { lw: 5 }) })
      L.forEach((s, i) => { const u = t - T[i]; if (u < 0) return; const k = va(t, T[i] + 0.1, 0.8, 'viaje'), P = curva([[455, 1290], [470, 1120], [430, 1010], [xr + 40, 960]], 10), a = punto(P, k); if (k < 0.98) g.con('cartulina', () => g.dib(a[0], a[1], { s: mix(1, 0.6, k) * (u < 0.12 ? 0.6 : 1), r: 0.12 * sin(u * 7) }, () => { g.forma(pRect(-84, -42, 168, 84), 'papel'); g.resalta(-64, -14, 128, 30, 1); for (const w of [-14, 16]) g.trazo([[-62, w], [w < 0 ? 62 : 24, w]], { lw: 8, c: 'tinta', fija: true }) }))
        const q = entra(t, habla(i), i ? undefined : T[1] + 0.8); if (q) msj(g, s, 418, 690, { z: 74, cola: [-130, 170], s: q.s, r: q.r - 0.02 }) })
      g.telon({ an: 60 }); g.titular(p.tit, 120, 300, { t0: 4.7, clave: 5.35, s: 116, an: 840 })
    }) }

  // ── 11 · pide una persona: el robot avisa, entrás vos y él se queda atrás, escuchando
  pieza('x-ia-pide-persona', F, { pal: 'verde-teatro', hold: 6.6, que: 'La lead pide una persona; el robot levanta la mano, entrás vos y él da un paso atrás', pide: 'quiero hablar|con alguien', vos: 'acá estoy,|contame', tit: 'Pidió una *persona' }, (g, t, p) => {
    const k = va(t, 2.75, 0.75, 'sua'), avisa = t > 1.35 && t < 3, xr = mix(420, 560, k), piso = mix(1590, 1512, k), z = mix(360, 235, k), yr = piso - z * 0.55, alza = va(paso(t, 12), 1.35, 0.25), mv = avisa ? sin(floor(t * 8) * 1.6) * 16 : 0
    g.tablas(1500)
    const rob = () => robo(g, xr, yr, z, { piso, anda: k > 0 && k < 1 ? k * 260 : null, gesto: t > 4.2 ? 'parpadea' : 'quieto', manos: avisa ? [[mix(xr - 170, xr - 190, alza) + mv, mix(yr + 90, yr - 230, alza)], null] : [] })
    if (k > 0.5) rob()
    g.figura(842, 1590, 780, { rol: 'lead', mira: -1, ficha: t < 4.4 ? { e: 'espera', k: 0.1 + cl(t / 9) } : { e: 'atendida' }, hace: [[0, 'espera'], [0.4, 'habla'], [1.4, 'espera'], [4.9, 'habla']] })
    if (k <= 0.5) rob()
    g.figura(-240, 1600, 800, { rol: 'vos', hace: [[2.1, 'camina', 500, 1.25], [3.55, 'habla2'], [4.2, 'ofrece'], [5, 'espera']] })
    const a = entra(t, 0.45, 3.5), b = entra(t, 3.65); if (a) msj(g, p.pide, 620, 640, { z: 82, cola: [150, 210], s: a.s, r: a.r + 0.02 }); if (b) msj(g, p.vos, 430, 640, { z: 82, cola: [-110, 200], s: b.s, r: b.r - 0.02, tono: 'tinta' })
    g.telon({ an: 60 }); g.titular(p.tit, 110, 330, { t0: 4.45, clave: 4.95, s: 112, an: 860, lin: 1 })
  })

  // ── 12 · el sereno: baja la calle de noche y donde pasa la luz queda el tilde
  { const DX = 640, DY = 860, S = 330, X = i => 400 + i * DX, Y = i => 1330 + i * DY
    // recorrido: [t0, dura, x0, y0, x1, y1]; camina un piso, baja por la escalera, camina el siguiente
    const R = [[0.1, 1.05, X(0) - 560, Y(0), X(0) + 335, Y(0)], [1.15, 0.45, X(0) + 335, Y(0), X(1) - 305, Y(1)], [1.6, 0.95, X(1) - 305, Y(1), X(1) + 335, Y(1)], [2.55, 0.45, X(1) + 335, Y(1), X(2) - 305, Y(2)], [3, 0.8, X(2) - 305, Y(2), X(2) - 40, Y(2)]], OK = [0.72, 2.0, 3.55]
    pieza('x-ia-sereno', F, { pal: 'noche', hold: 6.6, deriva: 0, que: 'El robot baja de noche por una calle de puertas con un farol y en cada una deja el tilde', horas: ['1:20', '2:05', '3:40'] }, (g, t, p) => {
      let xr = R[0][2], yp = Y(0), baja = false; R.forEach(([a, d, x0, y0, x1, y1], i) => { if (t < a) return; const v = i % 2 ? va(t, a, d, 'sua') : i === 4 ? va(t, a, d, 'out2') : cl((t - a) / d); xr = mix(x0, x1, v); yp = mix(y0, y1, v); baja = i % 2 && v < 1 })
      const k = va(t, 4.05, 1.25, 'viaje'), z = Math.exp(mix(0, Math.log(0.585), k)), anda = t > 0.1 && t < 3.7 && !baja, yr = yp - 145, xf = xr + 180, yf = yr - 10 + (anda ? 6 * sin(t * 12) : 0), cy = yp - 330
      g.cam(mix(max(X(0) + 90, xr + 60), X(1) + 70, k), mix(cy, Y(1) - 390, k), z, 0, () => {
        for (let i = 0; i < 40; i++) g.circ(-400 + rnd(i, 1) * 2900, -300 + rnd(i, 2) * 3700, 3 + 5 * rnd(i, 3), g.P.ln)
        // el charco de luz va con el farol
        g.c.save(); g.c.globalAlpha *= 0.13; g.circ(xf, yf, 330, g.P.tx); g.c.globalAlpha *= 1.1; g.circ(xf, yf, 190, g.P.tx); g.c.restore()
        for (let i = 0; i < 3; i++) { if (k <= 0 && abs(Y(i) - yp) > 1500) continue; const x = X(i)
          g.trazo([[i ? x - 420 : -900, Y(i)], [i < 2 ? x + 250 : 3200, Y(i)]], { lw: 10 }); if (i < 2) { const a = x + 270, b = x + 420; for (const q of [a, b]) g.trazo([[q, Y(i) - 60], [q, Y(i + 1)]], { lw: 8 }); for (let j = 0; j < 9; j++) g.trazo([[a, Y(i) + 40 + j * 90], [b, Y(i) + 40 + j * 90]], { lw: 7 }) }
          g.objeto('puerta', x, Y(i) - S * 500 / 560, { s: S }); g.txt(p.horas[i] || '', x - 10, Y(i) - 690, { s: 160, f: 'n', w: 700, o: i ? va(t, R[i * 2 - 1][0] + 0.12, 0.2) : 1 }); g.ficha(x + 205, Y(i) - 74, 70, t > OK[i] ? { e: 'atendida', sem: i } : { e: 'espera', k: cl(0.18 + i * 0.16 + t * 0.05), sem: i }) }
        robo(g, xr, yr, 270, { piso: yp, anda: anda ? xr : null, gesto: 'quieto', manos: [null, [xf - 6, yf - 84]] })
        g.trazo(pElipse(xf, yf - 62, 30, 26, 14, PI, PI * 2), { lw: 7 }); g.forma([[xf - 40, yf - 58], [xf + 40, yf - 58], [xf + 30, yf - 34], [xf - 30, yf - 34]], 'tinta', {}); g.poli(pRect(xf - 32, yf - 34, 64, 84), '#fffbe9'); g.trazo([...pRect(xf - 32, yf - 34, 64, 84), [xf - 32, yf - 34]], { lw: 7 }); g.forma(pRect(xf - 42, yf + 50, 84, 20), 'tinta', {})
      })
    }) }

  // ── 13 · lo que dijo la lead, desparramado; el destello pasa y cada frase va a su lugar
  { const Q = [[0, 0, 330, 430, -0.1], [2, 0, 720, 590, 0.09], [1, 0, 300, 800, 0.07], [0, 1, 650, 1010, -0.06], [1, 1, 770, 1240, 0.12], [2, 1, 330, 1440, -0.08]], RUTA = curva([[1180, 260], ...Q.map(q => [q[2], q[3]]), [880, 1560]], 14), YG = [430, 850, 1270], T0 = 1.1, TD = 2.5, LAR = V9.largo(RUTA), TOT = LAR.at(-1), PASA = Q.map((_, i) => T0 + TD * LAR[(i + 1) * 14] / TOT)
    pieza('x-ia-ordena-pizarra', F, { pal: 'noche', hold: 6.8, que: 'Frases sueltas en un pizarrón; el destello las recorre y cada una se acomoda en su lugar', titulos: ['Hoy', 'Problema', 'Plazo'], hoy: ['entreno sola', 'dos veces por semana'], problema: ['la espalda', 'siempre dejo'], plazo: ['antes de marzo', 'cuanto antes'] }, (g, t, p) => {
      const G = [p.hoy, p.problema, p.plazo], st = { f: 'h', w: 700, seca: true, a: 'i' }
      YG.forEach((y, i) => { const a = 3.75 + i * 0.3; g.tiza(p.titulos[i], 90, y - 50, { f: 'k', s: 84, a: 'i', t0: a, cada: 0.03 }); g.trazo([[90, y + 12], [990, y + 12]], { t0: a + 0.1, d: 0.4, lw: 9 }) })
      Q.forEach(([c, n, x, y, r], i) => { const s = G[c][n]; if (!s) return; const z = g.entra(s, 860, 126,{ f: 'h', w: 700 }), an = V9.mide(s, { f: 'h', w: 700, s: z }), k = va(t, PASA[i], 0.75, 'viaje'), xi = cl(x - an / 2, 80, 1000 - an), X = mix(xi, 90, k), Y = mix(y, YG[c] + 96 + n * 118, k)
        const pone = (X, Y, r, o) => g.en(X + an / 2, Y, { r, o }, () => g.tiza(s, -an / 2, 0, { ...st, s: z })); if (k > 0) pone(xi, y, r, 0.09 * (1 - va(t, 4, 1.2))); if (t > i * 0.07 - 0.2) pone(X, Y, r * (1 - k) + 0.05 * sin(k * PI), 1) })
      const u = va(t, T0, TD, 'sua') * 0 + cl((t - T0) / TD), P = punto(RUTA, u), fin = va(t, T0 + TD, 0.6, 'sua'); if (t > T0 - 0.1) g.ia(P[0], P[1], 210, { r: fin < 1 ? (t - T0) * 100 : TD * 100 + 60, modo: t > 5 ? 'late' : 'quieto' })
    }) }

  // tiza sobre el video: el mismo trazo en oscuro por detrás, para que se lea también sobre un plano claro
  const tizaS = (g, s, x, y, o) => { for (const d of [4, 8]) g.tiza(s, x + d, y + d, { ...o, c: '#10151a' }); return g.tiza(s, x, y, o) }
  const trazoS = (g, P, o) => { g.trazo(P.map(q => [q[0] + 6, q[1] + 7]), { ...o, c: '#10151a', lw: (o.lw || 10) + 4 }); g.trazo(P, o) }

  // ── 15 · de noche: de este lado zetas, del otro alguien que no cierra los ojos
  { const Z = [[196, 930, 62], [120, 790, 92], [178, 600, 134]], ARCO = curva([[128, 1010], [74, 770], [92, 430], [270, 215], [540, 165], [810, 215], [985, 380], [962, 560]], 14)
    pieza('x-ia-zeta', F, { pal: 'noche', sobre: true, hold: 5.6, que: 'De un lado zetas de tiza; el lead cruza por arriba y del otro lado hay alguien despierto', vos: 'vos', ia: 'la IA' }, (g, t, p) => {
      const tf = 5.25, mece = i => sin(t * 1.9 + i) * 7
      Z.forEach(([x, y, s], i) => { const T = 0.1 + i * 0.42, X = x + mece(i), h = s / 2; trazoS(g, [[X - h, y - h], [X + h, y - h], [X - h, y + h], [X + h, y + h]], { t0: T, d: 0.36, lw: 12 + i * 3, tf }) })
      const st = { f: 'n', s: 92, w: 700, seca: true }; tizaS(g, p.vos, 130, 1150, { ...st, t0: 0.2, tf }); tizaS(g, p.ia, 946, 1150, { ...st, t0: 3.3, tf })
      const u = va(t, 2.05, 1.15, 'trayecto'), P = punto(ARCO, u), ok = t > 3.3; if (t < tf + 0.1) { if (t > 1.55) g.ia(962, 760, 215, { tipo: 'robot', gesto: ok && t < 4.1 ? 'salta' : 'sorpresa', t0: 1.55 })
        const e = entra(t, 0.75); if (e) g.ficha(P[0], P[1], 58, { s: e.s, ...(ok ? { e: 'atendida' } : { e: 'espera', k: 0.05 + 0.5 * cl((t - 0.75) / 1.4) }) }) }
    }) }

  // ── 16 · tres papeles con lo que ponés vos: se dan vuelta, se superponen y son el robot
  { const Q = 25, CY = 1330, PX = (...R) => R, A = PX([10, 1, 1, 4.2], [7, 1, 3.2, 1], [3, 5, 14, 4.2]), B = PX([3, 9, 14, 6], [3, 14.9, 3, 1.1], [3, 15.9, 2, 1.1], [3, 16.9, 1, 1.1]), C = PX([1, 9, 18, 2])
    const PIEZAS = [{ R: C, x: 250, y: 1215, r: -9, c: '#3f74c2', p: [[-165, -70], [150, -92], [172, 40], [40, 88], [-150, 74]] }, { R: B, x: 815, y: 1235, r: 7, c: AZUL, p: [[-160, -84], [60, -78], [168, -60], [150, 84], [-172, 66]] }, { R: A, x: 520, y: 1400, r: -3, c: '#5b92e2', p: [[-170, -60], [-30, -90], [166, -74], [172, 62], [-10, 90], [-160, 80]] }]
    pieza('x-ia-se-arma', F, { pal: 'petroleo', sobre: true, hold: 5.6, que: 'Tres pedazos de papel con lo tuyo se dan vuelta y juntos arman el robot', pone: ['tus palabras', 'tu proceso', 'tu agenda'] }, (g, t, p) => {
      const listo = 3.5, fin = 5.35
      if (t < listo) PIEZAS.forEach((o, i) => { const T = 0.05 + i * 0.35, u = t - T; if (u < 0) return; const cae = va(t, T, 0.34, 'in2'), k = va(t, 2.1 + i * 0.2, 0.75, 'viaje'), gi = va(t, 2 + i * 0.2, 0.5, 'sua'), sx = cos(gi * PI), rebote = u > 0.34 && u < 0.5 ? 5 : 0, X = mix(o.x, 540, k), Y = mix(mix(1110, o.y, cae), CY, k)
        g.con('cartulina', () => g.dib(X, Y, { r: (o.r + rebote) * (1 - k) * PI / 180, o: cl(u / 0.08) }, c => { c.scale(max(0.04, abs(sx)), 1); if (sx > 0) { g.forma(o.p, i === 1 ? 'segundo' : 'papel', { sem: i }); g.txt(p.pone[i], 0, 0, { ...NEG, s: g.entra(p.pone[i], 286, 66, NEG), c: TINTA }) } else { c.save(); c.translate(6, 9); for (const [x, y, w, h] of o.R) g.rect((x - 10) * Q, (y - 9.5) * Q, w * Q, h * Q, 0, 'rgba(12,15,13,.42)'); c.restore(); for (const [x, y, w, h] of o.R) g.rect((x - 10) * Q, (y - 9.5) * Q, w * Q, h * Q, 0, o.c) } })) })
      else if (t < fin) { const s = t < listo + 0.09 ? 1.07 : 1; robo(g, 540, CY, Q * 20 * s, { gesto: t < listo + 0.25 ? 'duerme' : t < listo + 1 ? 'sorpresa' : 'saluda', manos: [false, false] }) }
    }) }

  // ── 17 · entra un sobre por un lado y por el otro sale una hora
  pieza('x-ia-canje', F, { pal: 'petroleo', sobre: true, hold: 5.8, que: 'Una mano le da un sobre al robot, él se da vuelta y saca una hoja con la hora', a: 'entra una duda', b: 'sale un jueves', dia: 'jueves', hora: '17:00' }, (g, t, p) => {
    const Y = 1320, fin = 5.5; if (t >= fin) return
    const en = va(t, 0.1, 0.55, 'borde'), da = va(t, 1.05, 0.5, 'sua'), ret = va(t, 1.4, 0.5, 'in2'), gi = va(t, 1.95, 0.6, 'sua'), sx = cos(gi * PI * 2), sal = va(paso(t, 24), 2.75, 0.6, 'out'), xs = mix(-260, 170, en) + da * 330
    // detrás del robot: el sobre que se guarda y la hoja que sale
    const hoja = () => g.con('cartulina', () => g.dib(mix(560, 842, sal), mix(Y + 20, Y - 30, sal), { r: mix(-0.1, 0.06, sal) }, () => { g.forma(pRect(-165, -175, 330, 350), 'papel'); g.forma(pRect(-165, -175, 330, 86), 'tema', { sombra: false }); for (const x of [-80, 80]) g.forma(V9.pRedondo(x - 11, -200, 22, 56, 11), 'tinta', { sombra: false }); if (sal > 0.7) { g.txt(p.dia, 0, -28, { ...NEG, s: g.entra(p.dia, 280, 84, NEG), c: TINTA }); g.txt(p.hora, 0, 82, { f: 'k', w: 700, s: g.entra(p.hora, 280, 108, { f: 'k', w: 700 }), c: TINTA }) } }))
    if (sal > 0) hoja()
    const sob = () => { g.con('cartulina', () => g.objeto('sobre', xs, Y + 10, { s: 290 })); g.ficha(xs, Y + 14, 48, { e: 'espera', k: cl(t / 5) }) }
    if (da > 0.35 && da < 1) sob()
    const xr = mix(540, 400, va(t, 2.7, 0.5, 'sua')); g.en(xr, Y, { sx: abs(sx) < 0.08 ? 0.08 : abs(sx) }, () => { const atras = sx < 0; robo(g, 0, 0, 340, { gesto: t > 3.4 ? 'feliz' : 'quieto', manos: sal > 0.3 ? [null, [250, 10]] : [null, null] }); if (atras) g.rect(-7 * 17, -4.4 * 17, 14 * 17, 9 * 17, 0, AZUL) })
    if (da <= 0.35) sob(); if (ret < 1) g.con('cartulina', () => g.objeto('mano', xs - 350 - ret * 500 - da * 60, Y + 30, { s: 520, espejo: true, agarra: da < 0.3 }))
    g.tira(p.a, 540, 232, { t0: 0.55, tf: 2.75, s: 104 }); g.tira(p.b, 540, 232, { t0: 2.95, tf: fin, s: 104, tono: 'tema' })
  })

  // ── 18 · lo que no hace se le resbala; lo último lo agarra una mano
  { const T = [0.35, 1.65, 2.95], Y = 1420, Z = 330, TOPE = Y - Z * 8.5 / 20
    pieza('x-ia-no-hace', F, { pal: 'petroleo', sobre: true, hold: 6, que: 'Tres papeles no se sostienen en la cabeza del robot; el último lo agarra tu mano', cosas: ['dar tu clase', 'cerrar', 'decidir'], tira: 'eso no lo hace', fin: 'eso es tuyo' }, (g, t, p) => {
      const tf = 5.7; if (t >= tf) return; const temb = T.some(a => t > a + 0.3 && t < a + 0.42)
      robo(g, 540, Y + (temb ? 8 : 0), Z, { gesto: T.some(a => t > a + 0.3 && t < a + 1) ? 'sorpresa' : 'parpadea' })
      const mk = va(t, T[2] + 0.55, 0.4, 'borde'), papel = (s, i, x, y, r) => g.con('cartulina', () => g.dib(x, y, { r }, () => { g.forma(pRect(-200, -62, 400, 124), i === 1 ? 'segundo' : i === 2 ? 'tema' : 'papel', { sem: i }); g.txt(s, 0, 0, { f: 'k', w: 700, s: g.entra(s, 340, 74, { f: 'k', w: 700 }), c: i === 2 ? CREMA : TINTA }) }))
      T.forEach((a, i) => { const u = t - a, l = i % 2 ? -1 : 1, s = p.cosas[i]; if (u < 0 || !s) return; const cae = va(t, a, 0.3, 'in2'), y0 = mix(TOPE - 150, TOPE - 60, cae)
        if (u < 0.3) return papel(s, i, 530, y0, -0.05 * l); const v = u - 0.3, r = l * (0.05 * sin(v * 16) * (1 - cl(v / 0.45)) + 0.62 * cl((v - 0.25) / 0.6) ** 2), w = max(0, v - 0.45), des = 900 * w * w
        if (i < 2 || w < 0.16) { if (des < 1400) papel(s, i, 530 + l * des * 0.62, TOPE - 60 + des * 0.6 + 900 * max(0, w - 0.3) ** 2, r + l * w * 0.9); return }
        // la mano lo ataja y lo levanta a tu lado
        const h = va(t, a + 0.91, 0.5, 'sua'), x = mix(544, 610, h), y = mix(TOPE - 46, 1190, h), m = { s: 640, agarra: true }, mx = mix(1500, x + 462, mk), my = y + 24; g.con('cartulina', () => g.objeto('mano', mx, my, { ...m, capa: 'atras' })); papel(s, i, x, y, mix(0.35, -0.04, h)); g.con('cartulina', () => g.objeto('mano', mx, my, { ...m, capa: 'delante' })) })
      g.tira(p.tira, 540, 232, { t0: 0.95, tf: T[2] + 1.15, s: 104 }); g.tira(p.fin, 540, 232, { t0: T[2] + 1.15, tf, s: 104, tono: 'tema' })
    }) }

  // ── 19 · muñeco de papel: a cada lead, otra ropa; la cara es la misma
  { const T = [0.5, 1.95, 3.4], X = 620, Y = 1350, Q = 18, len = (g, x, y, r = 0) => g.dib(x, y, { r }, () => g.forma([[-24, 0], [-17, -46], [17, -46], [24, 0]], 'papel', { sem: 3 }))
    // cada conjunto: gorro y delantera, en celdas del robot desde su centro
    const ROPA = [g => { len(g, -7.6 * Q, -3.2 * Q, -PI / 2); len(g, 7.6 * Q, -3.2 * Q, PI / 2); g.forma(pRect(-7.4 * Q, -4.4 * Q, 14.8 * Q, 2.4 * Q), '#cc4536'); g.trazo([[-7.2 * Q, -3.2 * Q], [7.2 * Q, -3.2 * Q]], { lw: 9, c: CREMA, fija: true }); g.forma([[-7.4 * Q, 2.6 * Q], [-2.4 * Q, 2.6 * Q], [0, 4.6 * Q], [2.4 * Q, 2.6 * Q], [7.4 * Q, 2.6 * Q], [7.4 * Q, 6.2 * Q], [-7.4 * Q, 6.2 * Q]], '#cc4536') },
      g => { len(g, -5 * Q, -4 * Q, -PI / 2.4); len(g, 5 * Q, -4 * Q, PI / 2.4); g.forma(pSuave([[-4.6 * Q, -5.6 * Q], [-6.6 * Q, -8.2 * Q], [-3.6 * Q, -10.6 * Q], [0, -11.6 * Q], [3.6 * Q, -10.6 * Q], [6.6 * Q, -8.2 * Q], [4.6 * Q, -5.6 * Q]], 5), 'papel'); g.forma(pRect(-5 * Q, -6 * Q, 10 * Q, 2.2 * Q), 'segundo'); g.forma([[-7.4 * Q, 2.6 * Q], [7.4 * Q, 2.6 * Q], [7.4 * Q, 6.2 * Q], [-7.4 * Q, 6.2 * Q]], 'papel'); for (const y of [3.5, 5]) for (const x of [-0.9, 0.9]) g.circ(x * Q, y * Q, 8, TINTA) },
      g => { len(g, -5 * Q, -4 * Q, -PI / 2.4); len(g, 5 * Q, -4 * Q, PI / 2.4); g.forma(pRect(-4.8 * Q, -6.6 * Q, 9.6 * Q, 2.8 * Q), 'tema'); g.forma([[0, -10.2 * Q], [9 * Q, -7.8 * Q], [0, -5.4 * Q], [-9 * Q, -7.8 * Q]], 'tinta'); g.trazo([[0, -7.8 * Q], [7 * Q, -7.2 * Q], [7 * Q, -4.4 * Q]], { lw: 7, c: CREMA, fija: true }); g.forma([[-7.4 * Q, 2.6 * Q], [7.4 * Q, 2.6 * Q], [7.4 * Q, 6.2 * Q], [-7.4 * Q, 6.2 * Q]], 'papel'); g.forma([[-1.3 * Q, 2.4 * Q], [1.3 * Q, 2.4 * Q], [0.8 * Q, 3.6 * Q], [1.4 * Q, 6 * Q], [0, 7 * Q], [-1.4 * Q, 6 * Q], [-0.8 * Q, 3.6 * Q]], 'tema') }]
    pieza('x-ia-ropa-papel', F, { pal: 'petroleo', sobre: true, hold: 5.6, que: 'El robot como muñeco de papel: para cada lead le cambian la ropa y la cara es la misma', leads: ['Caro', 'Bruno', 'Juli'], rubros: ['entrena', 'cocina', 'estudia'], tira: 'a cada lead, lo suyo' }, (g, t, p) => {
      const tf = 5.3; if (t >= tf) return; robo(g, X, Y, Q * 20, { gesto: 'parpadea', manos: [null, null] })
      T.forEach((a, i) => { const b = T[i + 1] ?? 99; if (t < a - 0.35) return; const vis = t < b - 0.35
        // la ropa baja, se engancha y se la llevan para el costado
        const cae = va(paso(t, 12), a, 0.28, 'in2'), va2 = va(paso(t, 12), b - 0.4, 0.3, 'in2'); if (t >= a && va2 < 1) g.con('cartulina', () => g.dib(X + va2 * 620, Y - (1 - cae) * 90 - va2 * 60, { r: (1 - cae) * 0.12 + va2 * 0.5, o: cl((t - a) / 0.08) }, () => ROPA[i](g)))
        const q = pose(t, a - 0.35, 'corta'); if (q && vis) { g.ficha(215, 1290, 86, { s: q.s, e: t > a + 0.5 ? 'atendida' : 'llena' }); g.txt(p.leads[i], 219, 1429, { ...NEG, s: 78, c: '#10151a' }); g.txt(p.leads[i], 215, 1425, { ...NEG, s: 78 }) } })
      const n = t < T[1] - 0.35 ? 0 : t < T[2] - 0.35 ? 1 : 2, T1 = T[n] - 0.2; if (t < 4.35) g.tira(p.rubros[n], 540, 232, { t0: T1, s: 104 }); else g.tira(p.tira, 540, 232, { t0: 4.35, s: 100, tono: 'tema' })
    }) }

  // ── 20 · la barrera la bajás vos: el paso queda en el aire hasta que llega tu nota
  { const Z = 330, PISO = 1530, YR = PISO - Z * 0.55, PV = [930, 1330], LA = 520
    pieza('x-ia-barrera', F, { pal: 'petroleo', sobre: true, hold: 6.2, que: 'Tu mano baja una barrera, el robot queda con el paso en el aire; pasa tu nota y sigue', a: 'la frenás vos', nota: 'preguntale|primero', b: 'y sigue' }, (g, t, p) => {
      const tf = 5.9; if (t >= tf) return; const baja = va(t, 0.85, 0.32, 'in2'), sube = va(t, 3.75, 0.5, 'sua'), golpe = t > 1.17 && t < 1.6 ? 0.05 * sin((t - 1.17) * 22) * (1 - (t - 1.17) / 0.43) : 0, an = mix(1.32, 0, baja) + sube * 1.32 + golpe
      const x1 = mix(-190, 250, cl((t - 0.05) / 1.1)), x2 = x1 + (t > 4.05 ? 300 * va(t, 4.05, 0.95, 'sua') : 0), quieto = t > 1.15 && t < 4.05, vuelta = t > 5
      const lee = t > 2.75 && t < 3.75, nk = va(t, 2.05, 0.7, 'sua'), nx = mix(1200, x2 + 205, nk), ny = 1395
      if (quieto) { robo(g, x2, YR, Z, { gesto: lee ? 'piensa' : 'quieto', manos: [null, nk > 0.95 ? [nx - 60, ny + 10] : null] }); for (const [a, P] of [[0, [[x2 - 50, YR + 70], [x2 - 62, PISO - 12], [x2 - 34, PISO - 12]]], [1, [[x2 + 50, YR + 70], [x2 + 104, PISO - 74], [x2 + 132, PISO - 92]]]]) { g.linea(P.map(q => [q[0] + 5, q[1] + 8]), 'rgba(12,15,13,.42)', 24); g.linea(P, AZUL2, 24) } }
      else robo(g, x2, YR, Z, { piso: PISO, anda: vuelta ? null : x2, gesto: vuelta ? 'saluda' : 'quieto' })
      // barrera de papel: poste, brazo a rayas y tu mano en el contrapeso
      g.con('cartulina', () => { g.dib(PV[0], PV[1], { r: an }, () => { g.forma(pRect(-LA, -34, LA + 110, 68), 'papel'); for (let i = 0; i < 4; i++) g.forma([[-LA + 40 + i * 124, -34], [-LA + 102 + i * 124, -34], [-LA + 72 + i * 124, 34], [-LA + 10 + i * 124, 34]], '#cc4536', { sombra: false }) }); g.forma(pRect(PV[0] - 44, PV[1] - 60, 88, 270), 'tema'); g.forma(pElipse(PV[0], PV[1], 26, 26, 14), 'papel', { sombra: false }) })
      const ma = va(t, 0.45, 0.35, 'borde') * (1 - va(t, 1.5, 0.4, 'in2')); if (ma > 0) { const pu = [PV[0] - cos(an) * 330, PV[1] - sin(an) * 330]; g.con('cartulina', () => g.objeto('mano', mix(1700, pu[0] + 210, ma), pu[1] - 120, { s: 470, r: -28 })) }
      if (nk > 0 && t < 4.05) g.con('cartulina', () => g.dib(nx, ny, { r: -0.05 }, () => { g.forma(pRect(-130, -92, 260, 184), 'segundo'); const R = p.nota.split('|'), z = g.entra(p.nota, 216, 62, NEG); R.forEach((r, i) => g.txt(r, 0, (i - (R.length - 1) / 2) * z * 1.1, { ...NEG, s: z, c: TINTA })) }))
      g.tira(p.a, 540, 232, { t0: 1.2, tf: 4.1, s: 108 }); g.tira(p.b, 540, 232, { t0: 4.1, tf, s: 108, tono: 'tema' })
    }) }
}
