// 22 · Preguntas: juegos, votos y exámenes que quedan abiertos. La pieza plantea; contesta el que mira. Ninguna se responde sola
{ const { pieza, nuevo, pr, va, mix, cl, rnd, ruido, col, curva, punto, vida, paso, pose, TINTA, CREMA, TIZA, pRect: RE, pRedondo: RR, pElipse: EL, pCapsula: CAP, pSuave: SU } = V9, { sin, cos, abs, max, min, floor, sqrt, exp, hypot, PI } = Math, F = 'pregunta', G = PI / 180, TAU = PI * 2, S0 = { sombra: false }
  V9.familia(F, 'Preguntas', 'Abrir una pregunta y dejar que la conteste el que mira.')
  // golpe corto 0 → 1 → 0 · temblor que se apaga · llaves [[t, ...v], …] con tramos de d segundos
  const golpe = (t, t0, d = 0.16) => t > t0 && t < t0 + d ? sin((t - t0) / d * PI) : 0, tiembla = (t, t0, f = 16, z = 5) => t > t0 ? sin((t - t0) * f) * exp(-(t - t0) * z) : 0
  const sigue = (t, K, d = 0.4, c = 'sua') => K.reduce((a, [ti, ...v], i) => i ? a.map((q, j) => mix(q, v[j], va(t, ti, d, c))) : v, [])
  // tira de papel con el texto y su palabra clave, para arriba de la cabeza
  const cartel = (g, s, t0, o = {}) => { const q = { a: 'c', s: o.s || 100, an: o.an || 830, lin: 1 }, b = g.titular(s, 0, 0, { ...q, t0: 1e3 }); g.recorte(o.x ?? 540, o.y ?? 232, { t0, tf: o.tf, r: o.r ?? -1.4 }, () => { g.forma(RE(-b.w / 2 - 46, -b.z * 0.78, b.w + 92, b.z * 1.56), 'papel', { fija: true }); g.titular(s, 0, 2, { ...q, t0: t0 + 0.08, paso: 0.05, clave: o.clave }) }) }
  // sombra pegada a la tiza en toda la pieza, para que se lea también sobre un plano claro (en la remera negra no se ve)
  const apoyo = f => (g, t, p) => V9.apoyo(g, () => f(g, t, p), 20, 'rgba(8,12,10,.95)')
  // el gancho del signo de pregunta, en una caja de 200 × 300 con el pie en (0, 0)
  const GANCHO = curva([[-92, -196], [-78, -262], [0, -300], [80, -262], [88, -186], [38, -122], [4, -76], [0, -8]], 10)

  // ── 1 · la oficina entera en corte. En un fotograma no hay nadie, y los teléfonos siguen
  { const V = 2.55, CX = [100, 560], CY = [660, 1120], L = 420, S = 0.43, OR = [2, 0, 3, 1]
    const HUECO = [[-120, -180], [-128, -310], [-66, -500], [8, -610], [30, -640], ...EL(125, -688, 108, 112, 18, 2.5, 7), [180, -580], [222, -512], [367, -508], [406, -468], [367, -430], [190, -404], [138, -384], [128, -296], [222, -284], [260, -236], [252, -62], [308, -30], [308, -6], [178, -6], [172, -180]]
    pieza('x-preg-manana', F, { pal: 'verde', hold: 5.9, que: 'Oficina en corte con cuatro setters; en un fotograma desaparecen y los teléfonos siguen sonando', tit: '¿Y si mañana|se van *todos?' }, (g, t, p) => {
      g.camara([[0, 306, 880, 1.9], [0.75, 540, 960, 1, 1.25, 'abre']], () => {
        g.piso(1574); g.forma(RE(56, 616, 968, 958), 'tema', { som: [-24, -20] })
        for (let i = 0; i < 4; i++) { const m = i % 2, x0 = CX[m], y0 = CY[i >> 1], y1 = y0 + L, sg = m ? -1 : 1, X = u => x0 + (m ? L - u : u), hay = t < V, T = V + 0.4 + OR[i] * 0.34, suena = !hay && t > T && (t - T) % 1.15 < 0.72
          g.forma(RE(x0, y0, L, L), 'papel', { som: [0, 30], den: 0.2, lw: 5, sem: i }); g.trazo([[X(300), y0], [X(300), y0 + 58]], { lw: 5 }); g.forma([[X(276), y0 + 56], [X(324), y0 + 56], [X(350), y0 + 104], [X(250), y0 + 104]], 'tema', { lw: 5 })
          for (const s of [-1, 1]) g.forma(RE(X(126) + s * 33 - 7, y1 - 74, 14, 74), 'segundo', { lw: 4 }); g.forma(RE(X(126) - 53, y1 - 88, 106, 17), 'claro', { lw: 4 })
          if (hay) g.figura(X(126), y1 - (floor(paso(t, 5) * 5 + i * 1.5) % 2 ? 3 : 0), S * 1000, { rol: 'setter', mira: sg, pose: 'escribe', banco: false, pelo: ['corto', 'rodete', 'rulos', 'largo'][i] }); else g.trazo(HUECO.map(q => [X(126) + q[0] * S * sg, y1 + q[1] * S]).concat([[X(126) - 120 * S * sg, y1 - 180 * S]]), { lw: 8.5, dash: [18, 16], fija: true })
          g.forma(RE(min(X(214), X(404)), y1 - 186, 190, 20), 'tema', { lw: 5 }); g.forma(RE(X(384) - 9, y1 - 166, 18, 166), 'tema', { lw: 5 })
          g.objeto('telefono', X(318), y1 - 226, { s: 118, k: suena ? 0.12 + 0.1 * (floor(t * 12) % 2) : 0, suena }); if (suena) for (const a of [-62, -90, -118]) { const q = a * G; g.trazo([[X(318) + cos(q) * 84, y1 - 218 + sin(q) * 84], [X(318) + cos(q) * (112 + 12 * (floor(t * 12) % 2)), y1 - 218 + sin(q) * (112 + 12 * (floor(t * 12) % 2))]], { lw: 7 }) } }
      }, { acerca: 0.003 })
      g.titular(p.tit, 90, 250, { t0: 1.15, clave: V, s: 138 })
    }) }

  // ── 2 · se levanta la tapa y el vapor tapa todo. Lo que hay abajo no se ve
  { const N = [], Y0 = 985; for (let f = 0; f < 9; f++) for (let c = 0; c < 6; c++) { const i = f * 6 + c, x = -40 + c * 232 + (f % 2) * 116 + (rnd(i, 11) - 0.5) * 80, y = -10 + f * 240 + (rnd(i, 12) - 0.5) * 80; N.push({ x, y, capa: (hypot((x - 540) / 660, (y - 930) / 1000) < 0.92) + (hypot((x - 540) / 620, (y - 930) / 760) < 0.76), r: 205 + 34 * rnd(i, 4), t: 0.1 + max(0, Y0 - y) / 1500 + max(0, y - Y0) / 620 + abs(x - 540) / 2100 + rnd(i, 7) * 0.12 }) }
    pieza('x-preg-tapa-olla', F, { pal: 'verde', hold: 6, que: 'Una olla con la frase de siempre; la tapa tiene un signo de pregunta de manija, se levanta y el vapor tapa la lámina', a: 'estamos', b: 'a full', tit: '¿Qué hay|*abajo?' }, (g, t, p) => {
      const TA = 1.5, k = va(t, TA, 1.15, 'mesa'), entra = va(t, 0.55, 0.6, 'borde'), hierve = t < TA && t % 0.62 < 0.2 ? floor(t * 24) % 2 * 7 : 0, X = 540, u = paso(t, 12) - TA - 0.15
      g.piso(1560); for (const s of [-1, 1]) g.forma(SU([[X + s * 370, 1100], [X + s * 470, 1090], [X + s * 478, 1200], [X + s * 370, 1210]], 6), 'oscuro'); g.forma(EL(X, Y0, 400, 44, 40), 'tinta')
      g.forma([[X - 392, Y0], ...EL(X, Y0, 392, 40, 24, PI, 0), [X + 392, Y0], [X + 380, 1450], [X + 310, 1556], [X - 310, 1556], [X - 380, 1450]], 'tema', { som: [-46, -20] })
      const st = { f: 'k', w: 700, c: CREMA }, z = min(g.entra(p.a, 600, 150, st), 150); g.txt(p.a, X, 1190, { ...st, s: z }); g.txt(p.b, X, 1360, { ...st, s: g.entra(p.b, 600, 210, st) })
      if (t < TA + 1.3) g.dib(X + 330 * k, Y0 - hierve - 1150 * k, { r: (hierve * 0.2 + 16 * k) * G }, () => {
        g.forma([...EL(0, 0, 410, 150, 34, PI, TAU), [410, 26], [-410, 26]], 'claro', { som: [-30, -18] }); g.forma(EL(0, -168, 38, 36, 26), 'oscuro'); g.dib(0, -222, { s: 1.05 }, c => { c.lineCap = 'round'; g.linea(GANCHO, TINTA, 74); g.linea(GANCHO, g.tono('oscuro'), 58) }) })
      if (t < TA + 1.3) g.objeto('mano', X + 316 + 700 * (1 - entra) + 330 * k, Y0 - 420 - hierve - 1150 * k, { s: 560, r: -6 + 10 * k, agarra: true })
      if (u > 0) { const A = v => N.filter(n => v <= 0 || n.capa >= v).map(n => { const u = paso(t, 12) - TA - 0.15 - v * 0.16; const q = va(u, n.t, 0.75, 'out'); return [mix(540 + (n.x - 540) * 0.35, n.x, q), mix(Y0, n.y, q), n.r * (1 - v * 0.08) * q ** 0.8] }).filter(a => a[2] > 6)
        // tres bancos de vapor, uno sobre otro: el de adelante es donde se lee la pregunta
        const banco = (B, c) => { for (const a of B) g.circ(a[0], a[1], a[2] + 7, TINTA); for (const a of B) g.circ(a[0], a[1], a[2], c) }; banco(A(0), g.P.ln); banco(A(1), g.P.sf); banco(A(2), g.P.bg) }
      g.titular(p.tit, 540, 860, { a: 'c', t0: TA + 1.85, clave: TA + 2.45, s: 210 })
    }) }

  // ── 3 · cada pregunta es una horqueta. La rama que no toma se borra, y queda un solo camino con sus tres preguntas
  { const DX = 345, DY = 660, N = [[540, 480], [195, 1140], [540, 1800], [885, 2460]], LADO = [-1, 1, 1], TP = [0.75, 2.2, 3.65], SA = 0.72, rama = ([x, y], s, e = 1) => curva([[x, y], [x + s * 190 * e, y + 26 * e], [x + s * 320 * e, y + 170 * e], [x + s * DX * e, y + 400 * e], [x + s * DX * e, y + DY * e]], 10), BI = N.slice(0, 3).map((n, i) => rama(n, LADO[i])), MA = N.slice(0, 3).map((n, i) => rama(n, -LADO[i]))
    pieza('x-preg-caminos', F, { pal: 'petroleo-plano', hold: 6.9, que: 'La ficha baja por horquetas: cada una es una pregunta y la rama que no toma se borra', q: ['¿Te|contestó?', '¿Le|sirve?', '¿Cuándo|*puede?'] }, (g, t, p) => {
      g.camara([[0, 540, 860, 1.02], [TP[0] + SA - 0.1, 395, 1500, 1, 1], [TP[1] + SA - 0.1, 420, 2160, 1, 1], [TP[2] + SA, 480, 1430, 0.8, 1.35]], () => {
        N.slice(0, 3).forEach((n, i) => { const T = TP[i] + SA, bo = va(t, T + 0.1, 0.7, 'in2'), fin = [n[0] - LADO[i] * DX, n[1] + DY], o = { lw: 13, c: g.P.ln }
          g.trazo(BI[i], o); if (bo < 1) { g.trazo(MA[i], { ...o, k0: min(0.999, bo * 1.7) }); if (i < 2) for (const s of [-1, 1]) g.trazo(rama(fin, s, 0.5), { ...o, lw: 10, k0: cl(bo * 1.7 - 0.7) }) }
          g.trazo(BI[i], { k: va(t, T, 0.8, 'sua'), lw: 20 }); g.titular(p.q[i] || '', n[0], n[1] + 268, { a: 'c', s: 104, an: 510, t0: TP[i] - 0.2, clave: TP[i] + 0.25 }) })
        g.trazo([[540, -400], N[0]], { lw: 20 })
        let q = [540, mix(-140, N[0][1], va(t, 0, TP[0], 'borde'))]; TP.forEach((T, i) => { if (t >= T) { const k = va(t, T + SA, 0.8, 'sua'); q = k > 0 ? punto(BI[i], k) : [N[i][0] + sin((t - T) * 13) * 26 * cl(1 - (t - T) / SA), N[i][1]] } }); g.ficha(q[0], q[1], 68)
      })
    }) }

  // ── 4 · el lápiz sabe a cuál no se anima
  { const Y = [965, 1185, 1405], CX = 812, TO =[3.55, 3.95, 4.3, 5.0, 5.3], AR = (i, k) => EL(CX + 2, Y[i], 70, 63, 22, -2.2, -2.2 + TAU * k)
    pieza('x-preg-examen', F, { pal: 'petroleo-mesa', hold: 6.2, que: 'Un examen de opciones: el lápiz prueba la a, prueba la b y se queda golpeando al lado de la última', q: '¿Cuál es|tu tasa de|*agenda?', o: ['a) _', 'b) _', 'c) ni idea'] }, (g, t, p) => {
      g.camara([[0, 540, 940, 1.02], [2.75, 562, 1050, 1.1, 1.5, 'mesa']], () => {
        g.pliego(540, 960, 930, 1420, { r: -1.4 }, c => { c.translate(-75, -250); g.titular(p.q, 156, 400, { quieto: true, s: 132, an: 780 })
          p.o.slice(0, 3).forEach((s, i) => { g.circ(CX, Y[i], 50, null, TINTA, 6); const li = s.endsWith('_'), q = li ? s.slice(0, -1).trim() : s, st = { f: 'n', w: 700, s: g.entra(q, 560, 118, { f: 'n', w: 700 }), a: 'i', c: TINTA }; g.txt(q, 162, Y[i], st); if (li) g.trazo([[286, Y[i] + 42], [690, Y[i] + 42]], { lw: 6, fija: true }) })
          const m = { lw: 13, c: '#6d6f68' }; g.trazo(AR(0, 0.2), { ...m, t0: 0.85, d: 0.3 }); g.trazo(AR(1, 0.62), { ...m, t0: 1.95, d: 0.45 }); TO.forEach((T, i) => t > T + 0.06 && g.circ(CX + 76 + rnd(i, 3) * 20, Y[2] - 18 + i * 13, 6.5, m.c)) })
        const a = AR(0, 0.2), b = AR(1, 0.62); let P = sigue(t, [[0, 1000, 1240], [0.2, a[0][0], a[0][1]], [1.25, 930, 1090], [1.55, b[0][0], b[0][1]], [2.5, 960, 1300], [2.95, CX + 88, Y[2] - 6]], 0.4); if (t > 0.85 && t < 1.25) P = punto(a, va(t, 0.85, 0.3, 'sua')); if (t > 1.95 && t < 2.5) P = punto(b, va(t, 1.95, 0.45, 'sua'))
        const al = t > 3.35 ? 34 * (1 - TO.reduce((s, T) => s + golpe(t, T, 0.2), 0)) : 0, r = 60 * G; g.con('cartulina', () => g.objeto('lapiz', P[0] + cos(r) * 330 + al * 0.4, P[1] + sin(r) * 330 - al, { s: 660, r: 60 + al * 0.1 }))
      }, { acerca: 0.004 })
    }) }

  // ── 5 · la mano arriba del timbre, y se hace de noche
  { const arco = k => [540 - cos(k * PI) * 340, 880 - sin(k * PI) * 250]
    pieza('x-preg-concurso', F, { pal: 'azul-teatro', hold: 6.4, que: 'Programa de preguntas: dos con la mano sobre el timbre, pasa el día en el telón de atrás y nadie aprieta', tit: '¿Qué reel te trajo|la última *venta?' }, (g, t, p) => {
      const n = va(t, 2.1, 1, 'sua')
      g.forma(RE(118, 520, 844, 1000), col(g.P.ac, '#0f1c33', n), { fija: true }); { const a = arco(cl((t + 0.5) / 3.1)); if (t < 2.62) g.forma(EL(a[0], a[1], 74), 'papel', S0); const k = cl((t - 2.35) / 6.2), b = arco(k); if (t > 2.35) { g.forma(EL(b[0], b[1], 66), 'papel', S0); g.circ(b[0] + 34, b[1] - 16, 58, col(g.P.ac, '#0f1c33', n)) } if (n > 0.5) for (let i = 0; i < 9; i++) g.circ(170 + rnd(i, 3) * 740, 560 + rnd(i, 8) * 330, 5, CREMA) }
      g.tablas(1510); g.forma(RE(390, 1400, 300, 114), 'claro')
      g.figura(540, 1402, 660, { rol: 'lead', pelo: 'rodete', ropa: 'claro', lleva: () => g.forma(RE(-70, -120, 150, 190), 'papel'), hace: [[0, 'habla'], [1.9, 'espera'], [4.7, 'hombros']], mira: t < 3.2 ? -1 : 1 })
      // los dos amagan: uno retira la mano y vuelve, el otro se rinde. El timbre no suena
      for (const s of [-1, 1]) { const X = u => 540 + s * u; g.figura(X(362), 1516, 700, { rol: s < 0 ? 'vos' : 'setter', mira: -s, ropa: s < 0 ? 'tinta' : 'papel', tonoPelo: s < 0 ? 'oscuro' : 'tinta', hace: s < 0 ? [[-1, 'senala'], [2.7, 'espera'], [3.5, 'senala']] : [[-1, 'senala'], [4.1, 'golpea2'], [4.9, 'hombros']] })
        g.forma(RE(X(206) - 96, 1176, 192, 350), 'segundo', { som: [-22, 0], den: 0.2 }); g.forma(RE(X(206) - 112, 1152, 224, 40), 'claro'); g.objeto('timbre', X(188), 1100, { s: 156 }) }
      g.telon({ an: 60 }); g.titular(p.tit, 540, 262, { a: 'c', t0: 0.35, clave: 1.4, s: 112, an: 860 })
    }) }

  // ── 6 · bajan todas las manos menos una, bien al fondo
  { const PE = ['corto', 'largo', 'rodete', 'rulos'], RO = ['papel', 'claro', 'segundo', 'tinta'], P = []; [[790, 48, 6, 172, 0], [985, 66, 5, 218, 1], [1240, 90, 4, 292, 2], [1560, 116, 3, 384, 3]].forEach(([y, R, n, d, f]) => { for (let i = 0; i < n; i++) P.push({ x: 540 + (i - (n - 1) / 2) * d - R * 0.6 + (rnd(i, f) - 0.5) * 20, y: y + (rnd(i, f + 9) - 0.5) * 22, R, f, i, pe: f === 1 ? 'corto' : PE[(i * 3 + f) % 4], ro: RO[(i + f * 2) % 4], baja: 1.25 + (3 - f) * 0.42 + rnd(i, f + 4) * 0.4, solo: f === 0 && i === 4 }) })
    const alguien = (g, q, k, v) => g.dib(q.x, q.y, { s: q.R / 100 }, () => { const y = 420 * k; if (k < 1) { g.forma(CAP([146, 260 + y], [164, -90 + y], 44, 34), q.ro, S0); g.forma(EL(166, -112 + y, 40, 44, 16), 'segundo', S0); g.ficha(166, -196 + y, 62, { ...v, sombra: false }) }
      const tn = q.ro === 'tinta' ? 'oscuro' : 'tinta', p = q.pe; if (p === 'largo') g.forma(RR(-124, -90, 248, 250, 70), tn, S0); if (p === 'rodete') g.forma(EL(0, -138, 50, 46, 16), tn, S0); g.forma(SU([[-54, 104], [54, 104], [180, 150], [222, 260], [226, 620], [-226, 620], [-222, 260], [-180, 150]], 5), q.ro, { som: [-26, 0], den: 0.2 }); g.forma(RE(-36, 60, 72, 74), 'segundo', S0); g.forma(EL(0, 0, 96, 108, 26), 'segundo', S0)
      if (p === 'rulos') for (let i = 0; i < 7; i++) g.forma(EL(cos(PI * (1 + i / 6)) * 92, -16 + sin(PI * (1 + i / 6)) * 92, 42, 42, 12), tn, S0); else g.forma([...EL(0, -8, 106, 112, 16, PI, TAU), [106, 26], [84, -34], [10, -62], [-70, -40], [-90, 26], [-106, 26]], tn, S0) })
    pieza('x-preg-mano-fondo', F, { pal: 'rojo-teatro', hold: 6.2, que: 'El público con la mano levantada; bajan todas menos una, al fondo, que se para', tit: '¿Y los que escriben|de *noche?' }, (g, t, p) => {
      const q = P.find(a => a.solo), sube = va(t, 3.45, 0.5, 'sua'), ve = a => { const h = a.solo ? 0 : va(paso(t, 12), a.baja, 0.3, 'in2'); alguien(g, a, h, {}) }
      g.camara([[0, 500, 1190, 1.36], [2.35, 540, 960, 1, 1.5, 'mesa']], () => { g.apaga({ t0: 3.2, a: 0.32 }, () => { for (let i = 0; i < 4; i++) g.forma(RE(-200, [860, 1080, 1370, 1740][i] - 40, 1480, 1200), 'oscuro', { fija: true, sombra: false, sem: i }) || P.filter(a => a.f === i && (!a.solo || t < 3.2)).forEach(ve) })
        if (t >= 3.2) g.recorta(c => { c.rect(-200, 0, 1500, 1040); for (const a of P) if (a.f === 1) EL(a.x, a.y - 6, a.R * 1.08, a.R * 1.16, 26).reverse().forEach((e, i) => i ? c.lineTo(...e) : c.moveTo(...e)) }, () => alguien(g, { ...q, y: q.y - 74 * sube, R: q.R * mix(1, 1.35, sube) }, 0, { e: 'espera', k: 0.1 + 0.13 * max(0, t - 3.6) })) })
      g.telon({ an: 56 }); g.titular(p.tit, 108, 280, { t0: 3.95, clave: 4.55, s: 116, an: 860 })
    }) }

  // ── 7 · aprieta acá, aprieta allá. En el chat salta
  { const PX = [285, 540, 795], YP = 606, QS = [[0.75, 0], [1.65, 1], [3.35, 2]]
    pieza('x-preg-consultorio', F, { pal: 'verde-teatro', hold: 5.8, que: 'Sentado en la camilla, un dedo aprieta tu recorrido: el reel, la agenda y en el chat saltás', tit: '¿Le duele *acá?', n: ['reel', 'agenda', 'chat'] }, (g, t, p) => {
      const ap = PX.map((_, i) => QS.reduce((s, [T, j]) => s + (j === i ? (j === 2 ? va(t, T, 0.12) : golpe(t, T, 0.42)) : 0), 0)), J = 3.42, sal = t > J ? max(0, sin(min(1, (t - J) / 0.5) * PI)) * 150 + abs(tiembla(t, J + 0.46, 20, 5)) * 22 : 0, X = 520
      g.tablas(1510); g.dib(540, YP, { r: -0.6 * G }, () => { g.forma(RE(-420, -215, 840, 430), 'papel', { fija: true }); g.trazo([[-250, -40], [250, -40]], { lw: 9, dash: [26, 20], c: 'tinta', fija: true })
        p.n.slice(0, 3).forEach((s, i) => { g.dib(PX[i] - 540, -44, { s: 1 - 0.13 * ap[i] }, () => { i === 0 ? g.objeto('reel', 0, 0, { s: 138 }) : i === 2 ? g.objeto('sobre', 0, 0, { s: 210 }) : g.objeto('agenda', 0, 0, { s: 196, cols: ['', '', ''], filas: 3 }) }); g.txt(s, PX[i] - 540, 142, { f: 'n', w: 700, s: g.entra(s, 240, 72), c: TINTA }) }) })
      g.forma(RE(200, 1318, 640, 60), 'claro'); g.forma(RE(200, 1282, 150, 44), 'papel'); for (const x of [240, 768]) g.forma(RE(x, 1376, 34, 140), 'tinta')
      g.figura(X, 1468 - sal, 760, { rol: 'vos', banco: false, hace: [[0, 'sentado'], [J, 'saluda'], [J + 0.55, 'sentado']] }); if (t > J && t < J + 0.7) for (const a of [-160, -128, -52, -20]) { const q = a * G; g.trazo([[X + 20 + cos(q) * 260, 1120 - sal + sin(q) * 240], [X + 20 + cos(q) * 340, 1120 - sal + sin(q) * 312]], { lw: 14, c: CREMA }) }
      const [hx, hy, al] = sigue(t, [[0, 1250, 470, 1], [0.35, PX[0] + 30, YP - 34, 1], [1.2, PX[1] + 30, YP - 34, 1], [2.2, PX[2] + 30, YP - 26, 1]], 0.42), le = (1 - max(...ap)) * al * 46, dud = t > 2.7 && t < 3.3 ? sin((t - 2.7) * 14) * 12 : 0, r = -20
      g.objeto('mano', hx + 440 / 900 * 640 * cos(r * G) - 66 + le * 0.6 + dud, hy + 440 / 900 * 640 * sin(r * G) - 4 - le, { s: 640, r })
      g.telon({ an: 60 }); g.titular(p.tit, 540, 300, { a: 'c', t0: 0.35, clave: 3.36, s: 136, an: 840, lin: 1 })
    }) }

  // ── 8 · la pregunta en la boca de la cueva; adentro, las paredes contadas
  { const boca = (j, s) => EL(0, 0, 1, 1, 27).map(([x, y], i) => { const n = 1.02 + 0.2 * (rnd(i, j + 2) - 0.5); return [x * 400 * n * s, min(y * 500 * n, 370 + 24 * rnd(i, j + 5)) * s] }), CY = 1130, AN = 7, M = []; for (let j = 0; j < 118; j++) { const a = -PI * (rnd(j, 2) * 1.16 - 0.08); M.push({ a, z: 1.35 + j * 0.044, e: 0.72 + 0.5 * rnd(j, 5), n: j % 9 === 4 ? 3 : 5 }) }
    pieza('x-preg-cueva', F, { pal: 'noche', hold: 7, que: 'La pregunta escrita en la entrada de una cueva; un farol avanza y las paredes están llenas de rayitas', tit: '¿Cuántos quedaron|*adentro?' }, (g, t, p) => {
      const c0 = va(t, 2.6, 2.9, 'mesa') * 3.15, esc = z => 1 / max(0.02, z - c0), luz = va(t, 0.9, 0.9, 'sua'), fx = 540 + 9 * sin(t * 2.2), en = z => z - c0 > 0.16, marca = (n, i) => g.sprite('raya' + n + i, 170, 130, () => { for (let k = 0; k < min(n, 4); k++) g.trazo([[28 + k * 36 + rnd(k, i) * 8, 16], [24 + k * 36 + rnd(k, i + 4) * 8, 114]], { lw: 17, fija: true, sem: k + i }); if (n > 4) g.trazo([[8, 92], [160, 34]], { lw: 17, fija: true, sem: i }) }, 2)
      for (let j = AN; j >= 0; j--) { const z = 1 + j * 0.82; if (!en(z)) continue; const s = esc(z); if (s > 5) continue; g.en(540, CY, { o: j ? cl(luz * 1.4 * exp(-(z - c0 - 1) * 0.42)) * cl((5 - s) / 2) : cl((3.6 - s) / 1.4) }, () => g.trazo(boca(j, s).concat([boca(j, s)[0]]), { lw: cl(9 * s, 4, 16), fija: true, sem: j })) }
      for (const [i, m] of M.entries()) { if (!en(m.z)) continue; const s = esc(m.z), o = luz * cl(2.6 * exp(-(m.z - c0 - 0.7) * 0.5)) * cl((4.2 - s) / 1.4), x = 540 + cos(m.a) * 352 * s, y = CY + sin(m.a) * 418 * s + 24 * s; if (o < 0.03 || x < -260 || x > 1340 || y < -200) continue; g.en(x, y, { s: s * m.e * 0.8, r: (rnd(i, 9) - 0.5) * 0.3 + cos(m.a) * 0.16, o }, () => g.pega(marca(m.n, i % 3), -85, -65)) }
      // el farol: va adelante y se apoya al final
      { const y = mix(1440, 1395, luz) + 7 * sin(t * 4.4) * (1 - va(t, 4.7, 0.3)), s = mix(0.55, 1, luz) * (0.9 + 0.12 * va(t, 2.2, 2)); g.dib(mix(260, fx, luz), y, { s, r: 0.07 * sin(t * 2.4) * (1 - va(t, 4.7, 0.4)) }, () => { g.trazo(EL(0, -118, 62, 70, 14, PI, TAU), { lw: 9, fija: true }); g.forma([[-66, -118], [66, -118], [44, -160], [-44, -160]], 'tinta'); g.forma(RE(-58, -116, 116, 160), 'papel'); g.forma(SU([[0, -96 - 7 * (floor(t * 8) % 2)], [30, -30], [0, 14], [-30, -30]], 7), 'tinta', { fija: true }); g.forma(RE(-76, 42, 152, 34), 'tinta') }); for (const a of [-160, -128, -90, -52, -20]) { const q = a * G, v = floor(t * 8 + a) % 2 * 14; if (luz > 0.5) g.trazo([[fx + cos(q) * 150 * s, y - 40 + sin(q) * 170 * s], [fx + cos(q) * (196 + v) * s, y - 40 + sin(q) * (214 + v) * s]], { lw: 8 }) } }
      { const s = esc(1); if (en(1) && s < 4) g.en(540, CY, { s, o: cl((2.6 - s) / 1.1) }, c => { boca(0, 1).forEach(([x, y], i) => { if (y < 330) for (const d of [70, 118]) g.trazo([[x * (1 + d / 460) - 34, y * (1 + d / 560) + 16 * rnd(i, d)], [x * (1 + d / 460) + 34, y * (1 + d / 560) - 26]], { lw: 7, fija: true, sem: i }) }); c.translate(-540, -CY); g.titular(p.tit, 540, 290, { a: 'c', t0: 0.15, clave: 1, s: 128, an: 920 }) }) }
    }) }

  // ── 9 · el signo bordea la cabeza y su punto es alguien que espera
  { const Q = curva([[118, 800], [104, 610], [150, 380], [300, 214], [540, 158], [780, 214], [930, 380], [978, 610], [958, 830], [872, 1000], [706, 1096], [582, 1142], [543, 1212]], 14)
    pieza('x-preg-gigante', F, { pal: 'noche', sobre: true, hold: 5.4, que: 'Un signo de pregunta enorme bordea la cabeza y su punto es una ficha a medio vaciar', a: '¿quién le|contesta *ahora?' }, apoyo((g, t, p) => {
      g.trazo(Q, { t0: 0.1, d: 1.5, curva: 'trayecto', lw: 34, tf: 5.05 })
      const u = t - 1.75, cae = 0.3; if (u > 0 && t < 5.15) { const y = u < cae ? mix(1140, 1312, (u / cae) ** 2) : 1312 - abs(tiembla(t, 1.75 + cae, 15, 8)) * 26; g.ficha(543, y, 62, { e: 'espera', k: 0.36 + 0.1 * max(0, t - 2.1) }) }
      if (t < 5.15) g.titular(p.a, 540, 1452, { a: 'c', t0: 2.35, clave: 3, s: 128, an: 960 })
    })) }

  // ── 10 · faltan dos letras que cualquiera sabe
  pieza('x-preg-letras', F, { pal: 'noche', sobre: true, hold: 5.8, que: 'Rayitas para adivinar una palabra: faltan dos letras y al costado se vacía la ficha', a: 's_guimient_' }, apoyo((g, t, p) => {
    // cada letra ocupa lo suyo: la m es ancha, la i angosta
    const L = [...p.a], st = { f: 'n', w: 800, s: 100 }, A = L.map(c => (c === '_' ? 44 : max(26, g.mide(c, st))) + 9), tot = A.reduce((a, b) => a + b), z = min(2.3, 940 / tot), XS = A.map((a, i) => 540 + z * (A.slice(0, i).reduce((q, b) => q + b, 0) + a / 2 - tot / 2)), X = i => XS[i], vis = L.map((c, i) => c === '_' ? -1 : i).filter(i => i >= 0), or = vis.map((_, j) => vis[(j * 5 + 2) % vis.length]).filter((v, i, a) => a.indexOf(v) === i), T = i => 0.7 + or.indexOf(i) * 0.29, fin = 5.45, cu = or.filter(i => t > T(i) + 0.2).length, y0 = 1330, lat = 3.75
    L.forEach((c, i) => { const f = c === '_', k = f && t > lat ? floor((t - lat) * 4) % 2 : 0, w = (A[i] - 15) * z * 0.5; g.trazo([[X(i) - w, y0 + 118], [X(i) + w, y0 + 115]], { t0: 0.05 + i * 0.03, d: 0.16, lw: f ? 13 + 8 * k : 11, sem: i, tf: fin, c: f && t > lat ? 'maiz' : undefined })
      if (f || t > fin + 0.1) return; const u = t - T(i); if (u < 0) return; const q = min(1, u / 0.24); g.txt(c, X(i), y0 - 180 * (1 - q * q) + golpe(t, T(i) + 0.24, 0.12) * 10, { ...st, s: z * 100, c: TIZA, o: min(1, u * 12), r: (rnd(i, 3) - 0.5) * 0.12 }) })
    if (t < fin + 0.1) g.ficha(972, 1040, 72, t > 5.0 ? { e: 'perdida' } : { e: 'espera', k: 0.88 * cu / or.length + 0.04 * max(0, t - lat) })
  }))

  // ── 11 · las flechas apuntaban a la persona; ahora salen hacia el que mira
  { const punta = (g, P, ini, o) => { const a = ini ? P[0] : P.at(-1), b = ini ? P[3] : P.at(-4), q = Math.atan2(a[1] - b[1], a[0] - b[0]); for (const s of [-1, 1]) g.trazo([a, [a[0] - cos(q + s * 0.62) * 92, a[1] - sin(q + s * 0.62) * 92]], { lw: 24, d: 0.16, ...o }) }
    pieza('x-preg-y-vos', F, { pal: 'noche', sobre: true, hold: 4.8, que: 'Tres flechas de tiza apuntan a la persona; se borran las puntas, se dibujan del otro lado y salen hacia el que mira', a: '¿y *vos?' }, apoyo((g, t, p) => {
      const fin = 4.45; [[[104, 330], [88, 480], [128, 610], [226, 690]], [[976, 330], [992, 480], [956, 610], [886, 690]], [[330, 126], [430, 110], [520, 160], [545, 300]]].forEach((K, i) => { const P = curva(K, 10), T = 0.1 + i * 0.22, v = 2.35 + i * 0.12, d = Math.atan2(K[0][1] - K[1][1], K[0][0] - K[1][0]), e = t > v ? 13 * abs(sin(paso(t - v, 12) * 5.2)) * exp(-(t - v) * 0.5) : 0
        g.en(cos(d) * e, sin(d) * e, {}, () => { g.trazo(P, { t0: T, d: 0.38, lw: 24, tf: fin }); punta(g, P, false, { t0: T + 0.36, tf: 1.65 + i * 0.12 }); punta(g, P, true, { t0: v, tf: fin }) }) })
      if (t < fin + 0.12) g.titular(p.a, 540, 1310, { a: 'c', t0: 2.75, clave: 3.05, s: 250, an: 900, lin: 1 })
    })) }

  // ── 12 · voto a voto, parejos. El que falta no está dibujado
  { const N = 18, T = Array.from({ length: N }, (_, i) => 0.95 + 2.75 * (1 - (1 - i / N) ** 1.5)), pal = (lado, k) => { const x0 = lado ? 640 : 170, f = k < 5 ? 0 : 1, j = k % 5, y = 1300 + f * 180; return j < 4 ? [[x0 + 30 + j * 58, y - 68], [x0 + 24 + j * 58 + rnd(k, lado) * 8, y + 68]] : [[x0 - 14, y + 36], [x0 + 250, y - 40]] }
    pieza('x-preg-a-b', F, { pal: 'noche', sobre: true, hold: 5.7, que: 'Dos opciones a los costados y los votos en el pecho, parejos; el último queda sin dibujar', la: 'a', lb: 'b', a: 'sumar gente', b: 'ordenar lo que hay' }, apoyo((g, t, p) => {
      const fin = 5.35; [[p.la, p.a, 122, 285], [p.lb, p.b, 966, 772]].forEach(([l, s, x, xs], i) => { const t0 = 0.1 + i * 0.35; g.tiza(l, x, 640, { f: 'k', s: 188, t0, seca: true, tf: fin }); g.tiza(s, xs, 1142, { f: 'n', s: 84, an: 450, t0: t0 + 0.18, seca: true, tf: fin }) })
      for (let i = 0; i < N; i++) g.trazo(pal(i % 2, i >> 1), { t0: T[i], d: 0.13, lw: 17, sem: i, tf: fin })
      if (t > 4 && t < fin) g.trazo(pal(floor((t - 4) / 0.42) % 2, 9), { lw: 15, dash: [22, 24], fija: true, c: 'maiz' })
    })) }

  // ── 13 · el gancho de la percha es el signo de pregunta
  pieza('x-preg-percha', F, { pal: 'verde', sobre: true, hold: 5.4, que: 'Una percha con gancho de signo de pregunta; se le cuelgan los días en que nadie contesta', n: ['sábado', 'feriado', '*domingo'], a: '¿y el *domingo?' }, (g, t, p) => {
    const TC = [1.0, 1.75, 2.6], PX = [-262, 262, 0], cae = 1 - va(t, 0.1, 0.3, 'in2'), r = (tiembla(t, 0.4, 9, 2.6) * 7 - tiembla(t, TC[0] + 0.16, 8, 2.2) * 6 + tiembla(t, TC[1] + 0.16, 8, 2.2) * 6 - 4 * va(t, TC[0] + 0.16, 0.3) * (1 - va(t, TC[1] + 0.16, 0.3))) * G, sale = t > 5.1; if (sale) return
    g.con('cartulina', () => { const y0 = 1122, gan = GANCHO.map(([x, y]) => [x * 0.82, (y + 262) * 0.72])
      g.recorte(540, y0, { t0: 0 }, () => g.forma(RE(-490, -15, 980, 30), 'segundo', { fija: true }))
      g.dib(540, y0 - 22 - 260 * cae, { r }, c => { if (cae >= 1) return
        c.lineCap = c.lineJoin = 'round'; c.save(); c.translate(5, 8); g.linea(gan, 'rgba(12,15,13,.42)', 40); c.restore(); g.linea(gan, CREMA, 42); g.linea(gan, g.tono('tema'), 29)
        g.calada([[0, 196], [54, 208], [400, 316], [404, 344], [-404, 344], [-400, 316], [-54, 208]], [[[0, 240], [270, 316], [-270, 316]]], 'tema', { fija: true })
        p.n.slice(0, 3).forEach((s, i) => { const u = t - TC[i]; if (u < 0) return; const q = 1 - va(t, TC[i], 0.16, 'in2'); g.en(PX[i], 336 - 120 * q, { r: -r + tiembla(t, TC[i] + 0.14, 8, 1.9) * 0.2 * (i % 2 ? -1 : 1) }, () => { g.linea([[0, -6], [0, 40]], CREMA, 7); g.forma([[-122, 60], [-96, 34], [96, 34], [122, 60], [122, 150], [-122, 150]], 'papel', { fija: true, sem: i }); const cl = s[0] === '*', T = cl ? s.slice(1) : s, st = cl ? { f: 's' } : { f: 'k', w: 700 }, z = g.entra(T, 204, cl ? 88 : 66, st); if (cl) g.resalta(-98, 100, 196, 66, 1); g.txt(T, 0, 96, { ...st, s: z, c: TINTA }) }) }) }) })
    cartel(g, p.a, 3.15, { clave: 3.6 })
  })

  // ── 14 · la pregunta sale de la urna y se abre hacia el que mira
  pieza('x-preg-urna', F, { pal: 'azul', sobre: true, hold: 5.8, que: 'Una mano revuelve en una urna de cartón, saca un papelito doblado y se abre', a: '¿Cómo paso del DM|a la *llamada?' }, (g, t, p) => {
    if (t > 5.55) return; const Y = 1440, SL = Y - 152, R = -22 * G, dentro = va(t, 0.4, 0.4, 'sua') * (1 - va(t, 1.85, 0.3, 'sua')), rev = t > 0.75 && t < 1.85 ? sin((t - 0.75) * 11) : 0, sac = va(t, 1.85, 0.45, 'viaje'), va2 = va(t, 2.45, 0.35, 'in2'), tip = [540 + 70 + rev * 34 - 60 * dentro + 380 * (1 - va(t, 0.1, 0.4, 'borde')), SL - 40 + 92 * dentro - 44 * sac * (1 - va2)]
    const mano = capa => g.objeto('mano', tip[0] + cos(R) * 340 + 900 * va2, tip[1] + sin(R) * 340 - 300 * va2, { s: 700, r: -22, agarra: t > 1.7, capa })
    g.recorte(540, Y + rev * 2, { t0: 0, modo: 'larga', r: rev * 0.8 }, () => { g.forma([[-250, -196], [250, -196], [310, -104], [-310, -104]], 'claro', { fija: true }); g.forma(EL(0, -152, 150, 21, 30), 'tinta', S0) })
    if (t < 2.85) g.recorta(c => { c.rect(-100, -100, 1400, SL + 108) }, () => { mano(); })
    g.recorte(540, Y + rev * 2, { t0: 0, modo: 'larga', r: rev * 0.8 }, c => { g.forma(RE(-310, -106, 620, 270), 'tema', { fija: true, som: [-26, -20] }); g.dib(0, 86, { s: 0.52 }, () => { c.lineCap = 'round'; g.linea(GANCHO, CREMA, 58); g.circ(0, 70, 34, CREMA) }) })
    // el papelito: cuatro dobleces que se abren primero a lo ancho y después a lo alto
    if (t > 1.9) { const W = 400, H = 178, a = va(t, 2.55, 0.42, 'viaje'), b = va(t, 2.95, 0.42, 'viaje'), fa = -cos(a * PI), fb = -cos(b * PI), e = mix(0.36, 1, va(t, 2.35, 0.5, 'sua')), x = mix(tip[0] - 20, 540, va(t, 2.3, 0.4, 'sua')), y = mix(tip[1] + 16, 1330, va(t, 2.3, 0.45, 'sua'))
      g.recorta(c => c.rect(-100, -100, 1400, sac < 0.5 ? SL + 108 : 2200), () => g.con('cartulina', () => g.dib(x, y, { s: e, r: mix(-14, -1.5, a) * G }, c => { c.translate(mix(0, -W / 2, 0) + (1 - a) * W / 2, (1 - b) * H / 2); const cara = (sx, sy) => g.en(0, 0, { sx, sy }, () => g.forma(RE(0, 0, W, H), 'papel', { fija: true, sombra: false }))
        g.poli([[-W, -H], [W * max(0, fa), -H], [W * max(0, fa), H * max(0, fb)], [-W, H * max(0, fb)]].map(q => [q[0] + 7, q[1] + 10]), 'rgba(12,15,13,.42)'); cara(-1, -1); if (a > 0) cara(fa || 0.01, -1); if (b > 0) { cara(-1, fb || 0.01); cara(1, fb || 0.01) }
        if (a > 0.02) g.linea([[0, -H], [0, b > 0 ? H * max(0, fb) : 0]], 'rgba(29,36,33,.16)', 4); if (b > 0.02) g.linea([[-W, 0], [W, 0]], 'rgba(29,36,33,.16)', 4); if (b >= 1) { g._papel = true; g.titular(p.a, 0, -52, { a: 'c', t0: 3.4, clave: 3.95, s: 104, an: 730, c: TINTA }); g._papel = false } }))) }
  })

  // ── 15 · comecocos: abre para un lado, para el otro, y adentro trae una pregunta
  pieza('x-preg-comecocos', F, { pal: 'verde', sobre: true, hold: 6, que: 'Un comecocos de papel cuenta abriendo para un lado y para el otro; sale una tira con la pregunta', a: 'elegí un número', n: ['1', '2', '3', '4'], b: '¿quién *contesta hoy?' }, (g, t, p) => {
    if (t > 5.75) return; const T0 = 1.25, D = 0.46, i = floor((t - T0) / D), u = (t - T0) / D - i, ab = i >= 0 && i < 3 ? sin(paso(u, 12) * PI) : 0, hor = i % 2 === 1, R = 212, e = ab * 118, an = 1 - 0.16 * ab, X = 540, Y = 1320, sale = va(t, 3.05, 0.5, 'viaje'), solapa = va(t, 2.75, 0.3, 'sua')
    g.recorte(X, Y, { t0: 0 }, c => { g.dib(0, 0, { r: (hor ? 90 : 0) * G }, () => { const Q = R * 0.8 * an; if (e > 1) { g.forma([[-Q, 0], [0, -e], [Q, 0], [0, e]], 'oscuro', { fija: true }); g.forma([[-Q, 0], [0, -e], [-34, 0], [0, e]], 'claro', { fija: true, sombra: false }) }
        // las cuatro puntas asoman y el medio de cada lado se mete: ahí van los dedos
        for (const s of [-1, 1]) for (const m of [-1, 1]) { const P = [[0, s * e], [m * Q, 0], [m * R * 1.06 * an, s * (R * 1.06 + e * 0.3)], [0, s * (R * 0.8 + e * 0.75)]]; g.forma(P, s * m > 0 !== hor ? 'tema' : 'papel', { fija: true, som: [m * -16, 0], den: 0.2, sem: s + m * 2 }); g.linea([P[1], P[3]], 'rgba(29,36,33,.2)', 4) } })
      p.n.slice(0, 4).forEach((s, j) => { const m = j % 2 ? 1 : -1, v = j < 2 ? -1 : 1, x = m * (hor ? R * 0.52 + e * 0.5 : R * 0.5 * an), y = v * (hor ? R * 0.5 * an : R * 0.52 + e * 0.5); if (j === 2 && solapa > 0) return; if (j === 2 && t > 0.9) g.resalta(x - 52, y, 104, 112, va(t, 0.9, 0.2), { c: V9.MAIZ }); g.txt(s, x, y, { f: 'k', w: 700, s: 116, c: m * v < 0 ? TINTA : CREMA }) })
      // la solapa elegida se levanta desde el centro
      if (solapa > 0) { const q = R * 0.8, k = R * 1.12 * solapa; g.forma([[0, 0], [-q, 0], [0, q]], 'oscuro', { fija: true, sombra: false }); g.forma([[-q, 0], [0, q], [-k, k]], solapa < 0.4 ? 'papel' : 'claro', { fija: true }) } })
    g.tira(p.a, 540, 232, { t0: 0.15, tf: T0, s: 100 }); for (let k = 0; k < 3; k++) g.tira(p.n[k] || '', 540, 232, { t0: T0 + k * D, tf: k < 2 ? T0 + (k + 1) * D : 2.75, s: 120, tono: 'tema' })
    if (sale > 0) { const st = { a: 'c', s: 110, an: 760, lin: 1 }, b = g.titular(p.b, 0, 0, { ...st, t0: 1e3 }), w = b.w / 2 + 50; g.con('cartulina', () => g.dib(mix(X - 90, 540, sale), mix(Y + 90, Y, sale), { r: mix(-40, -2, sale) * G }, () => { const h = b.z * 0.86; g.forma(RE(-w * sale, -h, w * 2 * sale, h * 2), 'papel', { fija: true }); if (sale >= 1) { g._papel = true; g.titular(p.b, 0, 2, { ...st, t0: 3.6, clave: 3.95, c: TINTA }); g._papel = false } })) }
  })

  // ── 16 · deshojar: el último pétalo no se arranca
  { const N = 9, OR = [6, 2, 4, 8, 1, 5, 3, 7], T = []; let s = 0.55; for (let i = 0; i < 8; i++) { T.push(s); s += 0.5 - i * 0.035 } const TF = s + 0.05
    pieza('x-preg-margarita', F, { pal: 'verde', sobre: true, hold: 6.8, que: 'Una margarita pierde pétalos alternando dos frases; el último queda agarrado y la mano no tira', a: 'me escribe', b: 'no me escribe', c: '¿me *escribe?' }, (g, t, p) => {
      if (t > 6.55) return; const X = 520, Y = 1290, tira = va(t, TF + 0.55, 0.3, 'sua') * (1 - va(t, TF + 1.15, 0.25, 'sua')), caidos = T.filter(v => t >= v).length, ul = T[caidos - 1] ?? -9, r = tiembla(t, ul, 15, 6) * 0.06 + tira * 0.1
      g.con('cartulina', () => { g.recorte(X, Y, { t0: 0, modo: 'larga' }, () => { g.dib(0, 0, { r: r * 0.4 }, () => { g.forma([[-15, 40], [15, 40], [34, 420], [-2, 420]], 'tema', { fija: true }); g.forma(SU([[14, 250], [90, 170], [190, 160], [140, 250], [24, 300]], 6), 'tema', { fija: true }) }) })
        const petalo = (j, k = 0) => g.forma(SU([[56, -20], [120, -50], [196 + k, -34], [214 + k, 0], [196 + k, 34], [120, 50], [56, 20]], 6), 'papel', { fija: true, sem: j, som: [-14, 0], den: 0.2 }), gd = pose(t, 0, 'larga'), e = gd ? gd.s : 0
        g.dib(X, Y, { s: e, r }, () => { for (let j = 0; j < N; j++) { const o = OR.indexOf(j), k = o < 0 ? -1 : T[o]; if (o >= 0 && t >= k) continue; g.dib(0, 0, { r: j * TAU / N - 0.12 }, () => petalo(j, o < 0 ? tira * 26 : 0)) } g.ficha(0, 0, 74) })
        T.forEach((v, o) => { const u = t - v; if (u < 0 || u > 1.3) return; const q = OR[o] * TAU / N - 0.12; g.dib(X + cos(q) * 70 * u + sin(u * 7 + o) * 34, Y + 40 * u + 620 * u * u, { r: q + sin(u * 6 + o) * 0.7 }, () => petalo(OR[o])) })
        if (t > TF) { const k = 1 - va(t, TF, 0.45, 'borde'), hx = X + 188 + tira * 24 + 700 * k; for (const capa of ['atras', 'delante']) { if (capa === 'delante') g.dib(X, Y, { r }, () => g.dib(0, 0, { r: -0.12 }, () => petalo(0, tira * 26))); g.objeto('mano', hx + 196, Y - 24, { s: 520, r: -4, agarra: true, capa }) } } })
      T.forEach((v, i) => g.tira(i % 2 ? p.b : p.a, 540, 232, { t0: v, tf: T[i + 1] ?? TF, s: 104, tono: i % 2 ? 'segundo' : 'tema' })); cartel(g, p.c, TF + 1.25, { s: 112, clave: TF + 1.6 })
    }) }

  // ── 17 · se levantan tres manos, se miran, y bajan
  { nuevo('22-mano', { w: 300, h: 460, p: { palma: [0, 60] }, dib(g, o) { const L = [142, 176, 166, 128], A = [-17, -5, 6, 19]; g.forma(CAP([0, 100], [0, 330], 60, 66), 'segundo', { fija: true }); A.forEach((a, i) => { const x = -57 + i * 38, q = a * G * (o.ab ?? 1); g.forma(CAP([x, 10], [x + sin(q) * L[i], -cos(q) * L[i]], 23, 19), 'segundo', { ...S0, fija: true, sem: i }) }); g.forma(CAP([54, 110], [138, 14], 29, 21), 'segundo', { ...S0, fija: true }); g.forma(RR(-82, -20, 164, 196, 52), 'segundo', { ...S0, fija: true }); g.forma([[-92, 236], [92, 236], [118, 1100], [-118, 1100]], o.tono, { fija: true, som: [-24, 0] }); if (o.puno) g.forma(RE(-98, 226, 196, 44), 'papel', { fija: true }) } })
    pieza('x-preg-manos', F, { pal: 'verde', sobre: true, hold: 5.8, que: 'Tres manos se levantan ante la pregunta, se miran y bajan de a una; atrás quedaba el lead', a: '¿quién le *escribió?' }, (g, t, p) => {
      if (t > 5.55) return; cartel(g, p.a, 0.1, { clave: 0.6, s: 108 }); if (t > 4.32) g.ficha(540, 1400, 78, t < 4.95 ? { e: 'espera', k: 0.72 + 0.4 * (t - 4.32) } : { e: 'perdida' })
      const M = [[235, 0.85, 3.0, [[0, 0], [1.7, 13], [2.35, 4], [2.75, 9]], 'tema', false], [845, 1.0, 3.6, [[0, 0], [1.9, -12], [2.6, -3], [3.25, -10]], 'claro', false], [540, 0.7, 4.35, [[0, 0], [1.75, -9], [2.3, 10], [3.1, -8], [3.75, 9]], 'oscuro', true]]
      M.forEach(([x, a, b, R, tono, puno]) => { if (t < a) return; const y = 1300 + 760 * (1 - va(t, a, 0.4, 'borde')) + (puno ? 90 * va(t, 4.0, 0.2, 'sua') : 0) + 760 * va(t, b, 0.42, 'in2'); if (y < 2040) g.objeto('22-mano', x, y, { s: 268, r: sigue(t, R, 0.22)[0], tono, puno, espejo: x > 600, ab: 1 + 0.25 * sin(t * 3 + x) }) })
    }) }

  // ── 18 · lo sacude, lo mira a contraluz y no lo abre
  { const K = [[0, 540, 1330, 0, 1.25], [0.5, 540, 1290, -4, 1.1], [0.75, 940, 1080, 20, 0.85], [0.98, 950, 700, 76, 0.85], [2.2, 960, 330, 30, 0.85], [2.42, 560, 216, 0, 1], [3.65, 960, 330, 20, 0.85], [3.86, 940, 1060, 14, 0.9], [4.12, 540, 1330, -3, 1.35]]
    pieza('x-preg-sobre-sacude', F, { pal: 'azul', sobre: true, hold: 6.2, que: 'Un sobre cerrado con un signo de pregunta: lo sacude al oído, lo mira a contraluz y lo deja sin abrir', a: 'antes de abrirlo, *adiviná' }, (g, t, p) => {
      if (t > 5.95) return; const sac = t > 1.3 && t < 2.15 ? sin(paso(t, 24) * 34) : 0, [x, y0, r, e] = sigue(t, K, 0.3), y = y0 + sac * 26, luz = va(t, 2.75, 0.2) * (1 - va(t, 3.55, 0.15)), m = va(t, 0.1, 0.35, 'borde') * (1 - va(t, 4.5, 0.4, 'in2')), rr = r * G + sac * 0.06, X = u => [x + u * cos(rr), y + u * sin(rr)]
      const mano = capa => { if (m <= 0) return; const [a, b] = X(150 * e + 150 + 620 * (1 - m)); g.con('cartulina', () => g.objeto('mano', a, b, { s: 470, r: r * 0.55 - 4, agarra: true, capa })) }
      if (luz > 0) for (let i = 0; i < 14; i++) { const q = (i + 0.5) / 14 * TAU, a = floor(t * 8 + i) % 2 * 16; if (abs(sin(q)) > 0.75 && sin(q) > 0) continue; g.trazo([[x + cos(q) * 205, y + sin(q) * 132], [x + cos(q) * (258 + a), y + sin(q) * (166 + a * 0.5)]], { lw: 11, c: CREMA, k: luz, fija: true }) }
      if (sac) for (const s of [0, 1]) g.trazo(EL(822 - s * 34, 700, 26 + s * 16, 90 + s * 34, 10, 2.5, 3.8), { lw: 9, c: CREMA, fija: true })
      mano('atras'); g.con('cartulina', () => g.dib(x, y, { s: e, r: rr }, c => { g.forma(RE(-168, -108, 336, 216), luz > 0.5 ? '#fdf3cf' : 'papel', { fija: true }); if (luz > 0) { c.save(); c.globalAlpha *= 0.3 * luz; g.circ(12, 14, 74, TINTA); c.restore() } g.forma(RE(96, -92, 54, 62), 'tema', { fija: true, sombra: false }); g.trazo([[-140, -70], [-60, -72]], { lw: 7, c: '#b9b09a', fija: true }); g.trazo([[-140, -46], [-84, -47]], { lw: 7, c: '#b9b09a', fija: true }); g.dib(0, 40, { s: 0.42 }, () => { c.lineCap = 'round'; g.linea(GANCHO, TINTA, 56); g.circ(0, 70, 33, TINTA) }) })); mano('delante')
      cartel(g, p.a, 3.98, { clave: 4.4, an: 860 })
    }) }

  // ── 19 · los tres vasitos, y no está en ninguno
  { nuevo('22-vaso', { w: 236, h: 280, p: { boca: [0, 140] }, dib(g) { g.forma([[-82, -140], [82, -140], [112, 112], [-112, 112]], 'tema', { fija: true, som: [-22, 0] }); g.forma([[-92, -60], [92, -60], [100, 6], [-100, 6]], 'claro', { fija: true, sombra: false }); g.forma(RE(-118, 106, 236, 34), 'papel', { fija: true, sombra: false }) } })
    const PX = [215, 540, 865], SW = [[1, 2], [0, 1], [0, 2], [1, 2], [0, 1], [0, 2], [1, 2], [0, 1]], DU = [0.46, 0.4, 0.34, 0.28, 0.23, 0.19, 0.17, 0.16], TS = []; let s = 1.05; DU.forEach(d => { TS.push(s); s += d + 0.03 }); const FN = s
    pieza('x-preg-vasitos', F, { pal: 'rojo', sobre: true, hold: 6.2, que: 'Tres vasitos se cruzan cada vez más rápido; se levantan los tres y la ficha no está', a: '¿dónde quedó el *lead?' }, (g, t, p) => {
      if (t > 5.95) return; const Y = 1370, sube = va(t, FN + 0.4, 0.3, 'out'), baja = va(t, 0.45, 0.28, 'in2'), pos = [0, 1, 2].map(i => ({ x: PX[i], y: 0, z: 0 })), orden = [0, 1, 2]
      SW.forEach(([a, b], i) => { if (t < TS[i]) return; const k = va(t, TS[i], DU[i], 'sua'), A = orden[a], B = orden[b]; if (k >= 1) { orden[a] = B; orden[b] = A; pos[A].x = PX[b]; pos[B].x = PX[a]; return } const h = sin(k * PI); pos[A] = { x: mix(PX[a], PX[b], k), y: 58 * h, z: 1 }; pos[B] = { x: mix(PX[b], PX[a], k), y: -46 * h, z: -1 } })
      g.recorte(540, 1522, { t0: 0 }, () => g.forma(RE(-490, -22, 980, 44), 'segundo', { fija: true })); if (baja < 1) g.ficha(540, 1438, 62)
      pos.map((q, i) => ({ ...q, i })).sort((a, b) => a.z - b.z).forEach(q => g.con('cartulina', () => g.objeto('22-vaso', q.x, Y + q.y - 152 * (1 - baja) - 146 * sube + golpe(t, 0.73, 0.14) * -10, { s: 236, r: [-7, 4, 8][q.i] * sube + (1 - baja) * [-5, 0, 5][q.i] })))
      if (sube > 0.8) for (const x of PX) g.con('cartulina', () => g.trazo(EL(x, 1486, 96, 15, 24).concat([[x + 96, 1486]]), { lw: 6, dash: [15, 17], c: CREMA, fija: true }))
      cartel(g, p.a, FN + 0.1, { clave: FN + 0.75, s: 104 })
    }) }

  // ── 20 · se llevan todos los de una respuesta; la otra está intacta
  { const TT = [1.75, 2.85, 1.15, 2.4], A = 99
    pieza('x-preg-flecos', F, { pal: 'petroleo', sobre: true, hold: 5.6, que: 'Un aviso con flecos para arrancar: se llevan todos los de una respuesta y los de la otra quedan', q: '¿Hacés *seguimiento?', a: 'a veces', b: 'siempre' }, (g, t, p) => {
      if (t > 5.35) return; const u = max(...TT.map(v => t > v ? tiembla(t, v, 26, 9) : 0)); g.recorte(540, 1190, { t0: 0, modo: 'gira', r: u * 0.8 }, () => {
        for (let i = 0; i < 8; i++) { const x = (i - 3.5) * A, iz = i < 4, T = iz ? TT[i] : 99, w = t - T, tir = iz ? golpe(t, T - 0.24, 0.24) : 0; if (iz && w > 0) g.forma([[x - 44, 90], [x + 44, 90], [x + 44, 112], [x + 20, 126], [x - 4, 110], [x - 26, 124], [x - 44, 114]], 'papel', { fija: true, sem: i }); if (w > 1.1) continue
          g.dib(x + (w > 0 ? -90 * w * (i % 2 ? 1 : -1) : 0), 96 + (w > 0 ? 160 * w + 1500 * w * w : tir * 12), { r: w > 0 ? (i % 2 ? 1.6 : -1.3) * w : (rnd(i, 3) - 0.5) * 0.05 + 0.04 * sin(t * 2.4 + i) + (iz ? 0 : u * 0.08) }, () => { g.forma(RE(-44, w > 0 ? 14 : -10, 88, 272), iz ? 'papel' : 'tema', { fija: true, sem: i }); const s = iz ? p.a : p.b, st = { f: 'k', w: 700 }; g.txt(s, 0, 130, { ...st, s: g.entra(s, 246, 62, st), r: -PI / 2, c: iz ? TINTA : CREMA }) }) }
        g.forma(RE(-410, -112, 820, 214), 'papel', { fija: true }); g.titular(p.q, 0, 0, { a: 'c', t0: 0.4, clave: 0.75, s: 104, an: 740, lin: 1 }) })
    }) }
}
