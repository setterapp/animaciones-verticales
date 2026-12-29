// 15 · Lo que hace el papel: el truco es el mecanismo. Doblar, calar, troquelar, trenzar, enrular, tirar de una lengüeta
{ const { pieza, familia, nuevo, pr, va, mix, cl, rnd, ruido, punto, curva, vida, paso, pose, cam3, pRect, pRedondo, pElipse, pSuave, TINTA, CREMA } = V9, { abs, sin, cos, min, max, floor, ceil, PI, exp, hypot } = Math, F = 'recorte', TAU = PI * 2, SOM = 'rgba(12,15,13,.42)'
  familia(F, 'Lo que hace el papel', 'Un truco de papel es el mecanismo: doblar, calar, troquelar, trenzar o tirar de una lengüeta.')
  // golpe corto 0 → 1 → 0 · temblor que se apaga
  const golpe = (t, t0, d = 0.16) => t > t0 && t < t0 + d ? sin((t - t0) / d * PI) : 0, tiembla = (t, t0, f = 16, z = 5) => t > t0 ? sin((t - t0) * f) * exp(-(t - t0) * z) : 0
  // parte P por la recta a→b: [lo que queda, lo que se pliega]. f: 1 plano → 0 de canto → -1 doblado del todo
  const dobla = (P, a, b, f = -1) => { const L = hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, s = p => (p[0] - a[0]) * nx + (p[1] - a[1]) * ny, A = [], B = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = s(p), v = s(q); if (u <= 0.01) A.push(p); if (u >= -0.01) B.push(p); if (u * v < 0 && abs(u) > 0.01 && abs(v) > 0.01) { const k = u / (u - v), m = [mix(p[0], q[0], k), mix(p[1], q[1], k)]; A.push(m); B.push(m) } }); return [A, B.map(p => { const d = s(p) * (f - 1); return [p[0] + nx * d, p[1] + ny * d] })] }
  const traza = (c, Ps, dx = 0, dy = 0) => Ps.forEach(P => { let a = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1] }); (a < 0 ? [...P].reverse() : P).forEach((p, i) => i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)); c.closePath() })
  // varias caras pegadas de un mismo papel: una sola sombra y un solo grano para todas
  const hoja = (g, Ps, tono = 'papel', o = {}) => { const c = g.c; Ps = Ps.filter(P => P.length > 2); if (!Ps.length) return; if (o.sombra !== false) { c.beginPath(); traza(c, Ps, o.dx ?? 5, o.dy ?? 8); c.fillStyle = SOM; c.fill() } const X = Ps.flat().map(p => p[0]), Y = Ps.flat().map(p => p[1]), x0 = min(...X) - 9, y0 = min(...Y) - 9; g.recorta(k => traza(k, Ps), () => g.con('cartulina', () => g.forma(pRect(x0, y0, max(...X) - x0 + 9, max(...Y) - y0 + 9), tono, { sombra: false, fija: true, som: o.som, den: o.den }))) }
  // renglón impreso o calado, todo del mismo color; la *palabra va en cursiva y, con marca, sobre maíz. Devuelve el ancho
  const renglon = (g, s, x, y, an, z, o = {}) => { const W = String(s).split(' ').map(q => q[0] === '*' ? { T: q.slice(1), f: 's', e: 1.32 } : { T: q, f: 'k', w: 700, e: 1 }), m = v => W.reduce((a, q) => a + (q.a = g.mide(q.T, { f: q.f, w: q.w, s: v * q.e })), 0) + (W.length - 1) * v * 0.26; z = min(z, z * an / m(z)); const w = m(z); let X = x - w / 2; for (const q of W) { if (q.f === 's' && o.marca) g.con('cartulina', () => g.resalta(X - z * 0.1, y + z * 0.05, q.a + z * 0.22, z * 1.2, o.marca)); g.txt(q.T, X + q.a / 2, y, { f: q.f, w: q.w, s: z * q.e, c: o.c || TINTA, tr: o.tr }); X += q.a + z * 0.26 } return w }
  // tira recta de papel con el texto y su palabra clave, para arriba de la cabeza
  const cartel = (g, s, t0, o = {}) => { const q = { a: 'c', s: o.s || 100, an: o.an || 800, lin: 1 }, b = g.titular(s, 0, 0, { ...q, t0: 1e3 }); g.recorte(o.x ?? 540, o.y ?? 232, { t0, tf: o.tf, r: o.r ?? -1.6 }, () => { g.forma(pRect(-b.w / 2 - 46, -b.z * 0.78, b.w + 92, b.z * 1.56), o.tono || 'papel', { fija: true }); g.titular(s, 0, 2, { ...q, t0: t0 + 0.1, paso: 0.04, clave: o.clave ?? t0 + 0.5 }) }) }
  // tijera: la punta mira a la derecha. k = cuánto abre
  nuevo('15-tijera', { w: 760, h: 330, p: { punta: [380, 0], eje: [40, 0] }, dib(g, o) { const a = 0.03 + 0.36 * (o.k || 0); for (const s of [-1, 1]) g.dib(40, 0, { r: s * a }, () => { g.forma([[-50, s * -28], [30, s * -30], [340, s * -3], [336, s * 6], [20, s * 26]], o.filo || 'claro', { fija: true }); const m = o.mango || 'tema'; g.forma([[30, s * 16], [10, s * -28], [-150, s * -70], [-170, s * -26]], m, { fija: true, sombra: false }); g.calada(pElipse(-272, s * -78, 146, 82, 30), [pElipse(-272, s * -78, 98, 42, 24)], m, { fija: true }) }); g.forma(pElipse(40, 0, 17, 17, 14), 'oscuro', { fija: true, sombra: false }) } })

  // ── 1 · un papel doblado, media figura contra el doblez; al abrirlo son dos
  { const MU = [[0, -22], [-60, -24], [-116, -60], [-146, -72], ...pElipse(-165, -130, 64, 64, 22, 1.25, 1.25 - TAU + 0.64), [-184, -72], [-216, -60], [-266, 22], [-304, 92], [-270, 118], [-228, 52], [-224, 112], [-254, 250], [-192, 250], [-166, 144], [-138, 250], [-78, 250], [-106, 112], [-102, 42], [-56, 32], [0, 34]], ANG = [-0.09, -0.05, 0, 0.05, 0.09]
    pieza('x-reca-medio-corte', F, { pal: 'petroleo', sobre: true, hold: 5.6, que: 'Un papel doblado, la tijera recorta media figura contra el doblez y al abrirse son dos de la mano', a: 'se arma de a *dos' }, (g, t, p) => {
      const k = va(t, 0.45, 1.85, 'lin'), ca = max(0, t - 2.42), u = va(t, 2.85, 0.65, 'viaje'), f = cos(PI * u), salto = golpe(t, 4.25, 0.3) * 26, sale = va(t, 2.3, 0.45, 'in2'), P = pRect(-332, -214, 332, 484)
      g.dib(540, 1300 - salto, { s: 0.97 }, () => g.con('cartulina', () => {
        if (t < 2.42) { hoja(g, [P.map(q => [q[0] - 9, q[1] + 9])], 'segundo'); hoja(g, [P]); g.trazo(MU, { k, lw: 7, c: 'tinta', fija: true }) }
        else { hoja(g, [MU]); hoja(g, [MU.map(([x, y]) => [x * f - (1 - u) * 5, y + (1 - u) * 5])], f > 0 ? 'segundo' : 'papel'); if (u > 0.5) g.linea([[0, -20], [0, 32]], 'rgba(29,36,33,.35)', 4)
          if (ca < 0.8) g.dib(-60 * ca, 1900 * ca * ca, { r: -0.5 * ca }, () => g.calada(P, [MU], 'segundo', { fija: true })) }
        const q1 = pose(t, 3.62), q2 = pose(t, 3.85); if (q1) g.dib(-165, -130, { s: q1.s, r: q1.r }, () => g.ficha(0, 0, 80)); if (q2) g.dib(165, -130, { s: q2.s, r: q2.r }, () => g.setter(0, 0, 138))
        if (sale < 1) { const [x, y] = punto(MU, k), a = ANG.reduce((s, d) => s + cos(punto(MU, k + d)[2]), 0) / 5; g.objeto('15-tijera', x - 60 * sale, y + 900 * sale + 700 * (1 - va(t, 0, 0.42, 'borde')), { s: 390, r: -90 + 20 * a, k: t > 0.45 && k < 1 ? 0.25 + 0.55 * abs(sin(t * 8.5)) : 0.6 }) }
      }))
      cartel(g, p.a, 3.95)
    }) }

  // ── 2 · dos palabras cortadas en tablillas, una detrás de la otra; la lengüeta corre todas
  pieza('x-reca-lenguetas', F, { pal: 'petroleo', sobre: true, hold: 4.2, que: 'Una mano tira de la lengüeta y las tablillas de una palabra se corren hasta formar otra', a: 'setter', b: '*sistema' }, (g, t, p) => {
    const X = 430, Y = 1290, w = 600, h = 230, n = 8, a = w / n, K = 0.4 * va(t, 1, 0.35, 'sua') + 0.6 * va(t, 1.85, 0.5, 'viaje'), tira = 112 * K, x0 = X - w / 2, y0 = Y - h / 2, borde = X + 350 + 86 + tira
    const cara = (id, s, m) => g.sprite('le' + id + s, w, h, c => { g.con('cartulina', () => g.forma(pRect(-20, -20, w + 40, h + 40), m ? 'maiz' : 'papel', { sombra: false, fija: true })); renglon(g, s, w / 2, h / 2, w - 60, 210) }), A = cara('a', p.a, false), B = cara('b', p.b, true)
    const lleg = va(t, 0.3, 0.6, 'borde'), va2 = va(t, 2.65, 0.5, 'in2'), mx = borde + 178 + 620 * (1 - lleg) + 620 * va2, o = { s: 470, agarra: t > 0.85 && t < 2.62 }
    g.recorte(0, 0, { modo: 'seca' }, () => {
      if (t > 0.2) g.objeto('mano', mx, Y + 14, { ...o, capa: 'atras' })
      g.forma(pRedondo(X + 250, Y - 62, 186 + tira, 124, 24), 'segundo', { fija: true }); g.forma(pElipse(borde - 44, Y, 17, 17, 14), 'oscuro', { fija: true, sombra: false })
      if (t > 0.2) g.objeto('mano', mx, Y + 14, { ...o, capa: 'delante' })
      g.pega(A, x0, y0); for (let i = 0; i < n; i++) { const k = cl(K * 1.5 - i / (n - 1) * 0.5), x = x0 + i * a; if (k > 0.002) g.recorta(c => c.rect(x, y0, a + 0.6, h), () => { g.rect(x + (1 - k) * a - 12, y0, 14, h, 0, 'rgba(12,15,13,.28)'); g.recorta(c => c.rect(x + (1 - k) * a, y0, a + 1, h), () => g.pega(B, x0 + (1 - k) * a, y0)) }); if (i) g.rect(x - 1.5, y0, 3, h, 0, 'rgba(29,36,33,.35)') }
      g.calada(pRect(X - 355, Y - 170, 710, 340), [pRect(x0, y0, w, h)], 'tema', { fija: true })
    })
  })

  // ── 3 · dos discos unidos por el centro: gira el de abajo y por la ventanita pasa una palabra por vez
  { const DIENTES = Array.from({ length: 180 }, (_, i) => { const a = i / 180 * TAU, r = 458 + 9 * cos(a * 36); return [cos(a) * r, sin(a) * r] }), sector = (r0, r1, a) => [...pElipse(0, 0, r1, r1, 16, -PI / 2 - a, -PI / 2 + a), ...pElipse(0, 0, r0, r0, 16, -PI / 2 + a, -PI / 2 - a)], T = [0.4, 1.55, 2.7]
    pieza('x-reca-disco', F, { pal: 'petroleo', sobre: true, hold: 4.9, que: 'Dos discos de papel unidos por el centro; el de arriba dice qué hacer y por la ventanita aparece qué anotar en cada giro', a: 'anotá', l: ['hora', 'objeción', 'próximo *paso'] }, (g, t, p) => {
      const R = -PI / 2 * T.reduce((s, a) => s + va(t, a, 0.55, 'viaje') + 0.035 * tiembla(t, a + 0.5, 26, 9), 0), giro = 0.015 * sin(R * 2)
      g.recorte(540, 1575, { modo: 'larga' }, () => {
        g.dib(0, 0, { r: R }, () => { g.forma(DIENTES, 'papel', { fija: true }); p.l.slice(0, 3).forEach((s, i) => abs(R + (i + 1) * PI / 2) < 1.45 && g.dib(0, 0, { r: (i + 1) * PI / 2 }, () => renglon(g, s, 0, -322, 452, 112, { marca: 1 }))) })
        g.dib(0, 0, { r: giro }, () => { g.calada(pElipse(0, 0, 432, 432, 80), [sector(232, 406, 0.8)], 'tema', { fija: true, sombra: false }); g.txt(p.a, 0, -118, { f: 'k', w: 700, s: g.entra(p.a, 290, 96, { f: 'k', w: 700 }), c: CREMA }); g.forma(pElipse(0, 0, 66, 66, 30), 'claro', { fija: true }); g.dib(0, 0, { r: R }, () => g.forma(pRedondo(-44, -11, 88, 22, 11), 'papel', { fija: true, sombra: false })) })
      })
    }) }

  // ── 4 · un solo tijeretazo en el papel doblado; al desplegarlo está por toda la hoja
  { const N = 16, W = TAU / N, R = 244, pol = (r, a) => [cos(a) * r, sin(a) * r], LISO = [[0, 0], pol(R, 0), pol(R * 1.03, W / 2), pol(R, W)], CORTE = [[0, 0], pol(R * 0.4, 0), pol(R * 0.66, W * 0.86), pol(R * 0.86, 0), pol(R, 0), pol(R * 1.03, W / 2), pol(R, W)], TRI = [pol(R * 0.4, 0), pol(R * 0.66, W * 0.86), pol(R * 0.86, 0)]
    const gajo = (P, i) => P.map(([x, y]) => { const a = i % 2 ? (i + 1) * W : i * W, s = i % 2 ? -1 : 1; return [x * cos(a) - s * y * sin(a), x * sin(a) + s * y * cos(a)] })
    pieza('x-reca-copo', F, { pal: 'azul', sobre: true, hold: 5.2, que: 'Un papel doblado muchas veces recibe un solo corte; al desplegarse el corte está por toda la hoja', a: 'un corte, muchas *veces' }, (g, t, p) => {
      const Tc = 0.95, cor = t >= Tc, T0 = 1.75, d = 0.32, j = cl(floor((t - T0) / d), -1, 3), u = j < 0 ? 0 : t > T0 + 4 * d ? 1 : va(t, T0 + j * d, d * 0.92, 'sua'), n = j < 0 ? 1 : 2 ** j, tot = va(t, T0, 4 * d, 'sua'), S = mix(2.05, 1, tot), P = cor ? CORTE : LISO, f = cos(PI * u), eje = pol(1, n * W), fin = j === 3 && u >= 1
      g.dib(540, mix(1590, 1332, tot), { s: S, r: -PI / 2 - W / 2 + 0.02 * tiembla(t, Tc, 30, 8) + 0.05 * va(t, T0 + 4 * d, 1.4) }, () => g.con('cartulina', () => {
        const capa = (Q, tono, som) => { hoja(g, Q, tono, { sombra: som, dx: -3, dy: 3 }); Q.forEach((q, i) => i % 2 && g.poli(q, 'rgba(29,36,33,.09)')) }, quieto = Array.from({ length: n }, (_, i) => gajo(P, i))
        if (!fin) for (let i = min(3, ceil(4 / n)); i > 0; i--) hoja(g, quieto.map(q => q.map(([x, y]) => [x - 2.2 * i, y + 1.6 * i])), i % 2 ? 'segundo' : 'papel', { dx: -2, dy: 2 })
        capa(quieto, 'papel'); if (j >= 0) capa(quieto.map(Q => Q.map(q => { const s = (q[1] * eje[0] - q[0] * eje[1]) * (f - 1); return [q[0] - eje[1] * s, q[1] + eje[0] * s] })), f > 0 ? 'segundo' : 'papel', f < 0.98)
        const c = t - Tc; if (cor && c < 0.7) g.dib(-900 * c * c, -40 * c, { r: -3 * c }, () => g.forma(TRI, 'papel', { fija: true }))
        const en = va(t, 0.15, 0.55, 'borde'), sa = va(t, Tc + 0.25, 0.4, 'in2'); if (sa < 1) g.objeto('15-tijera', R * 0.63, -104 + 70 * va(t, Tc - 0.12, 0.14, 'lin') - 260 * (1 - en) - 330 * sa, { s: 200, r: 90, k: 0.75 * (1 - va(t, Tc - 0.12, 0.14, 'in2')) })
      }))
      cartel(g, p.a, 3.4, { an: 860 })
    }) }

  // ── 5 · se va la hoja y quedan las letras; el hueco pasa de largo sin decir nada
  pieza('x-reca-negativo', F, { pal: 'azul', sobre: true, hold: 4.6, que: 'La hoja con la palabra calada se retira y las letras se quedan en el pecho', a: 'tu *voz' }, (g, t, p) => {
    const w = 900, h = 410, x0 = 540 - w / 2, y0 = 1290 - h / 2, pon = (o = {}) => renglon(g, p.a, w / 2, h / 2 - 8, 700, 280, o)
    const letras = c => g.sprite('nl' + p.a + c, w, h, k => { pon({ c: '#000' }); k.globalCompositeOperation = 'source-atop'; c === 's' ? g.rect(0, 0, w, h, 0, '#0c0f0d') : g.con('cartulina', () => g.forma(pRect(-20, -20, w + 40, h + 40), 'papel', { sombra: false, fija: true })) }), cal = c => g.sprite('nh' + p.a + c, w, h, k => { c === 's' ? g.poli(pRect(24, 24, w - 48, h - 48), '#0c0f0d') : g.con('cartulina', () => g.forma(pRect(24, 24, w - 48, h - 48), 'tema', { sombra: false, fija: true })); k.globalCompositeOperation = 'destination-out'; pon({ c: '#000' }) })
    const q = pose(t, 0, 'corta'), lev = va(t, 1.45, 0.3, 'sua'), s = va(t, 1.85, 1.25, 'in2'), qu = 1 - lev
    // antes de levantarla todo es una sola hoja: la línea del corte recorre las letras
    g.en(540, 1290, { s: q.s, r: q.r }, () => { g.en(-w / 2, -h / 2, {}, () => {
      const aja = 1 + 0.06 * golpe(t, 3.15, 0.3); g.en(w / 2, h / 2, { s: aja }, () => { g.pega(letras('s'), -w / 2 + 5, -h / 2 + 9, 0.5); g.pega(letras('p'), -w / 2, -h / 2) })
      if (qu > 0 && t < 1.5) { const k = va(t, 0.3, 1.05, 'lin'); g.recorta(c => c.rect(w * 0.1 + w * 0.8 * k, 0, w, h), () => g.con('cartulina', () => g.forma(pRect(24, 24, w - 48, h - 48), 'tema', { sombra: false, fija: true }))) }
      if (s < 1) g.en(w / 2 + 1150 * s, h / 2 - 16 * lev - 60 * s, { r: 0.16 * s, s: 1 + 0.03 * lev }, () => { g.pega(cal('s'), -w / 2 + 5 + 12 * lev, -h / 2 + 8 + 22 * lev, 0.42); g.pega(cal('p'), -w / 2, -h / 2) })
    }) })
    const k = va(t, 0.3, 1.05, 'lin'); if (k < 1) { const v = abs(sin(t * 9)); g.con('cartulina', () => g.objeto('15-tijera', x0 + w * (0.08 + 0.8 * k), 1310 + 640 * (1 - va(t, 0, 0.35, 'borde')), { s: 360, r: -8, k: 0.2 + 0.6 * v, filo: 'papel', mango: 'segundo' })) }
  })

  // ── 6 · la objeción se pliega hasta ser un barquito y se va navegando
  { const H0 = pRect(-200, -250, 400, 500), T = [1.35, 1.75, 2.15, 2.55, 2.8]
    pieza('x-reca-barquito', F, { pal: 'rojo', sobre: true, hold: 5.4, que: 'La objeción escrita en una hoja se pliega en cinco pasos hasta ser un barquito y cruza el pecho', a: 'ahora no|es el|*momento' }, (g, t, p) => {
      const f = i => cos(PI * V9.paso(va(t, T[i], 0.25, 'sua'), 24)), nav = va(t, 3.15, 1.95, t2 => t2 * t2 * (1.6 - 0.6 * t2)), clv = p.a.split(/[|\s]+/).pop(), bor = t > 3.1 ? 1 : 0, x = 300 + 960 * nav, y = mix(1335, 1300, va(t, T[0], 0.9, 'sua')) + bor * 12 * sin((t - 3.1) * 6.2)
      if (bor) for (const [i, l] of [[0, 150], [1, 90]]) g.trazo(curva([[x - 250 - i * 34 - l, y + 176 + i * 30], [x - 250 - i * 34 - l * 0.6, y + 166 + i * 30], [x - 250 - i * 34 - l * 0.3, y + 180 + i * 30], [x - 250 - i * 34, y + 172 + i * 30]], 8), { lw: 9, k: va(t, 3.4, 0.4), fija: true })
      g.recorte(x, y, { modo: 'corta', s: 1.02 }, () => g.dib(0, 0, { r: bor * 0.09 * sin((t - 3.1) * 6.2 + 1) + 0.04 * nav }, () => {
        if (t < T[1]) { const [A, B] = dobla(H0, [200, 0], [-200, 0], f(0)); hoja(g, [t < T[0] ? H0 : A], 'papel'); const imp = () => g.titular(p.a, 0, -146, { a: 'c', s: 104, an: 350, quieto: true, lh: 1.3 }); if (t < T[0]) imp(); else { g.recorta(c => c.rect(-210, 0, 420, 260), imp); if (f(0) > 0) { hoja(g, [B], 'papel'); g.recorta(c => traza(c, [B]), () => g.en(0, 0, { sy: f(0) }, imp)) } else hoja(g, [B], 'segundo') } }
        else if (t < T[2]) { const Q = pRect(-200, 0, 400, 250), [A, B] = dobla(Q, [0, 0], [250, 250], 1), k = f(1); hoja(g, [[[0, 0], [200, 200], [200, 250], [-200, 250], [-200, 200]]], 'segundo'); for (const s of [1, -1]) { const [, D] = dobla([[0, 0], [200, 0], [200, 200]], [200, 200], [0, 0], k); hoja(g, [D.map(q => [q[0] * s, q[1]])], k > 0 ? 'segundo' : 'papel') } }
        else if (t < T[3]) { hoja(g, [[[0, 0], [200, 200], [-200, 200]]], 'papel'); g.linea([[0, 4], [0, 196]], 'rgba(29,36,33,.3)', 4); const [, D] = dobla([[-200, 200], [200, 200], [200, 250], [-200, 250]], [200, 200], [-200, 200], f(2)); hoja(g, [D], 'tema', { sombra: f(2) < 0 }) }
        else if (t < T[4]) { hoja(g, [[[0, -10], [140, 120], [0, 250], [-140, 120]]], 'papel'); g.linea([[-136, 120], [136, 120]], 'rgba(29,36,33,.3)', 4) }
        else { hoja(g, [[[0, -110], [104, 60], [-104, 60]]], 'tema'); hoja(g, [[[0, -110], [0, 60], [-104, 60]]], 'oscuro', { sombra: false }); hoja(g, [[[-258, 22], [-60, 52], [60, 52], [258, 22], [150, 186], [-150, 186]]], 'papel'); renglon(g, clv, 0, 114, 290, 92, { marca: 1 }) }
      }))
    }) }

  // ── 7 · unas por arriba y otras por abajo: al apretarlas ya no se separan
  { const NV = 5, NH = 4, A = 92
    pieza('x-reca-trama', F, { pal: 'azul', sobre: true, hold: 5.2, que: 'Tiras horizontales se meten entre las verticales, una por arriba y una por abajo, y se aprietan en un tejido', a: 'lo que publicás', b: 'lo que *contestás' }, (g, t, p) => {
      const j = va(t, 3.2, 0.42, 'junta'), pv = mix(150, 97, j), ph = mix(116, 97, j), tir = 40 * (va(t, 4, 0.12) - va(t, 4.15, 0.12)) + 34 * (va(t, 4.42, 0.12) - va(t, 4.57, 0.12)), Y = 1312
      const vx = i => 540 + (i - (NV - 1) / 2) * pv - A / 2, hy = i => Y + (i - (NH - 1) / 2) * ph - A / 2
      g.recorte(tir, 0, { modo: 'seca' }, () => {
        const V = Array.from({ length: NV }, (_, i) => { const k = va(t, 0.05 + i * 0.13, 0.5, 'borde'); return pRect(vx(i), mix(1950, Y - 234 + (i % 2 ? 12 : 0), k), A, 468) }), vert = i => g.forma(V[i], i % 2 ? 'tema' : 'claro', { fija: true, sem: i }); V.forEach((_, i) => vert(i))
        for (let i = 0; i < NH; i++) { const k = va(t, 1.25 + i * 0.42, 0.62, 'viaje'), d = i % 2 ? 1 : -1, x = mix(d * 1080, (i % 2 ? 10 : -10) + (i === 1 ? tir * 0.5 : 0), k), y = hy(i); if (k <= 0) continue
          g.forma(pRect(x + 200, y, 680, A), i % 2 ? 'papel' : 'segundo', { fija: true, sem: i + 9 })
          for (let v = i % 2; v < NV; v += 2) if (x + 200 < vx(v) + A && x + 880 > vx(v)) { g.rect(vx(v) - 9, y, 9, A, 0, 'rgba(12,15,13,.22)'); g.rect(vx(v) + A, y, 12, A, 0, 'rgba(12,15,13,.3)'); g.recorta(c => c.rect(vx(v) - 2, y - 5, A + 4, A + 10), () => vert(v)) } }
      })
      g.tira(p.a, 540, 232, { t0: 0.25, tf: 1.5, s: 94, tono: 'tema' }); cartel(g, p.b, 1.5, { clave: 2.1 })
    }) }

  // ── 8 · cuatro ventanitas troqueladas: tres dan a la nada, en la última está el lead
  { const T = [0.45, 1.2, 1.95, 3.05], w = 196, h = 204, X = i => 540 + (i - 1.5) * 226, Y0 = 1152
    pieza('x-reca-ventanitas', F, { pal: 'petroleo', sobre: true, hold: 5, que: 'Un cartón con cuatro ventanitas troqueladas que se abren de a una; en la última hay una ficha', l: ['contestar', 'preguntar', 'seguir', '*agendar'] }, (g, t, p) => {
      g.recorte(540, 1362, { modo: 'corta' }, () => g.dib(-540, -1310, {}, () => {
        if (t > T[3]) g.ficha(X(3), Y0 + h / 2 + 4, 76, vida(t, { llega: 0, espera: T[3] + 0.75, vacia: 9 }))
        g.calada(pRect(74, 1118, 932, 392), T.map((_, i) => pRect(X(i) - w / 2, Y0, w, h)), 'papel', { fija: true })
        T.forEach((a, i) => { const k = va(t, a, 0.42, 'sua') * 1.06 + 0.05 * tiembla(t, a + 0.38, 18, 6), an = k * PI * 0.72, c = cos(an), s = sin(an) * 34, x = X(i), y = Y0 + h * c, D = [[x - w / 2, Y0], [x + w / 2, Y0], [x + w / 2 + s, y], [x - w / 2 - s, y]]
          hoja(g, [D], c > 0 ? 'tema' : 'claro', { sombra: k > 0.02 }); if (k <= 0.02) { g.con('cartulina', () => g.trazo([...pRect(x - w / 2 + 12, Y0 + 12, w - 24, h - 24), [x - w / 2 + 12, Y0 + 12]], { lw: 5, dash: [14, 12], fija: true, c: 'papel' })); g.forma(pElipse(x, Y0 + h - 34, 22, 14, 12), 'papel', { fija: true, sombra: false }) }
          if (t > a - 0.05) p.l[i][0] === '*' ? renglon(g, p.l[i], x, 1432, 196, 64, { marca: va(t, a + 0.15, 0.25, 'lin') }) : g.txt(p.l[i], x, 1432, { f: 'n', w: 800, s: g.entra(p.l[i], 206, 62), c: TINTA }) })
      }))
    }) }

  // ── 9 · el filo pasa por atrás de la tira y la tira se vuelve un resorte
  { const L = 1980, N = 220,D = L / N, AN = 136
    pieza('x-reca-rulo', F, { pal: 'rojo', sobre: true, hold: 4.9, deriva: 0, que: 'La tijera recorre una tira recta por atrás y la tira se enrula entera; un tirón la estira y se vuelve a leer', a: 'mirá *esto' }, (g, t, p) => {
      const K = (va(t, 0.95, 1.35, 'sua') - va(t, 3.05, 0.5, 'sua')) * 1.3, bo = 0.16 * tiembla(t, 2.3, 9, 1.7), Y = 1290, x = [], fi = [], be = [], ra = []; let X = 0, P = 0
      for (let i = N; i >= 0; i--) { const q = cl((K - i / N) * 3.6), e = q * q * (3 - 2 * q), b = e * (1.13 - bo), r = mix(460, 92, e); be[i] = b; ra[i] = r; x[i] = X; fi[i] = P; X -= cos(b) * D; P += sin(b) / r * D }
      const c0 = (x[0] + x[N]) / 2, pt = (i, v) => { const f = fi[i] + v * cos(be[i]) / ra[i]; return [540 + x[i] - c0 - v * sin(be[i]) * -1, Y + ra[i] * sin(f)] }
      const cara = (id, tono) => g.sprite('ru' + id + p.a, L, AN, c => { g.con('cartulina', () => g.forma(pRect(-30, -30, L + 60, AN + 60), tono, { sombra: false, fija: true })); if (id === 'f') renglon(g, p.a, L / 2, AN / 2, 640, 116, { marca: 1 }); g.rect(0, 0, L, 5, 0, 'rgba(29,36,33,.18)'); g.rect(0, AN - 5, L, 5, 0, 'rgba(29,36,33,.18)') }), A = cara('f', 'papel'), B = cara('d', 'tema'), z = i => cos(fi[i] + sin(be[i]) / ra[i] * D / 2), O = Array.from({ length: N }, (_, i) => i).sort((a, b) => (z(a) > 0 ? 1 : 0) - (z(b) > 0 ? 1 : 0) || a - b), quad = i => [pt(i, -AN / 2), pt(i + 1, -AN / 2), pt(i + 1, AN / 2), pt(i, AN / 2)]
      const c = g.c, sale = va(t, 2.2, 0.45, 'in2'), xT = mix(-60, 1120, va(t, 0.95, 1.35, 'sua')); if (t > 0.35 && sale < 1) g.con('cartulina', () => g.objeto('15-tijera', xT, 1120 + 900 * (1 - va(t, 0.35, 0.5, 'borde')) + 900 * sale, { s: 460, r: -84, k: 0.05 }))
      c.beginPath(); traza(c, O.map(quad), 6, 11); c.fillStyle = SOM; c.fill()
      for (const i of O) { const cz = z(i), S = cz > 0 ? A : B, q = S.width / L, a = pt(i, -AN / 2), b = pt(i + 1, -AN / 2), d = pt(i, AN / 2); c.save(); c.transform((b[0] - a[0]) / D, (b[1] - a[1]) / D, (d[0] - a[0]) / AN, (d[1] - a[1]) / AN, a[0], a[1]); const s = i * D, m = min(D + 0.8, L - s); c.drawImage(S, s * q, 0, m * q, S.height, 0, 0, m, AN); const os = (1 - abs(cz)) * 0.4 + (cz > 0 ? 0 : 0.16); if (os > 0.02) { c.fillStyle = `rgba(12,15,13,${os.toFixed(3)})`; c.fillRect(0, 0, D + 0.2, AN) } c.restore() }
    }) }

  // ── 10 · rejilla de verdad: tres pasos entrelazados en columnas; las rayas de papel dejan ver uno por vez
  { const B = 6, NP = 3, NR = 44, W = 588, H = 440, T0 = 1.35, T1 = 4.05
    pieza('x-reca-reja', F, { pal: 'verde', sobre: true, hold: 5.4, deriva: 0, que: 'Una reja de papel se desliza sobre un dibujo y la figura camina; cuando para, está en el mismo sitio', a: 'parece que *avanza' }, (g, t, p) => {
      const x0 = 540 - W / 2, y0 = 1108, dib = g.sprite('reja', W, H, c => { g.con('cartulina', () => g.forma(pRect(-20, -20, W + 40, H + 40), 'papel', { sombra: false, fija: true })); ['camina', 'camina2', 'camina3'].forEach((po, f) => g.recorta(k => { for (let x = f * B; x < W; x += B * NP) k.rect(x, 0, B, H) }, () => { const a = g._neg; g._neg = '#1d2421'; try { g.con('cartulina', () => { g.figura(W / 2 - 6, H - 34, 385, { rol: 'lead', lleva: null, pose: po, t: 0 }); g.rect(0, H - 34, W, 34, 0, g._neg) }) } finally { g._neg = a } })) })
      // corre 21 columnas justas: arranca y termina con la rendija alineada
      const corre = 21 * B * cl((t - T0) / (T1 - T0)), ent = va(t, 0.75, 0.55, 'viaje'), ax = x0 - B * 30 - B * 152 * (1 - ent) + corre
      g.recorte(540, y0 + H / 2, { modo: 'corta' }, () => { g.forma(pRect(-W / 2 - 34, -H / 2 - 30, W + 68, H + 60), 'tema', { fija: true }); g.pega(dib, -W / 2, -H / 2) })
      if (ent > 0) { const w = B * NP * NR, c = g.c; c.fillStyle = '#e4d8bb'; c.beginPath(); for (let i = 0; i < NR; i++) c.rect(ax + i * B * NP + B, y0 - 14, B * (NP - 1), H + 28); c.fill(); g.con('cartulina', () => { for (const x of [ax - 26, ax + w - 6]) g.forma(pRect(x, y0 - 26, 32, H + 52), 'papel', { fija: true }) }) }
      cartel(g, p.a, 2.3, { clave: 3.1 })
    }) }

  // ── 11 · se llevan cuatro; lo que queda es la hoja llena de agujeros
  { const R = 48, POS = Array.from({ length: 15 }, (_, i) => [(i % 5 - 2) * 150, (floor(i / 5) - 1) * 132]), VAN = [6, 3, 11, 9]
    pieza('x-reca-sobrante', F, { pal: 'rojo', sobre: true, hold: 5, que: 'De una hoja se llevan cuatro fichas; las otras se caen y queda la hoja llena de agujeros', a: 'mirá lo que *sobra' }, (g, t, p) => {
      const cae = i => t - 2.2 - rnd(i, 4) * 0.4, peso = 0.022 * sin((t - 2.6) * 5) * (t > 2.6 ? exp(-(t - 2.6) * 1.1) : 0), sale = []
      g.recorte(540, 1300, { modo: 'corta' }, () => g.dib(0, -190, { r: peso }, () => g.dib(0, 190, {}, () => {
        g.calada(pRect(-394, -214, 788, 428), POS.map(([x, y]) => pElipse(x, y, R - 1, R - 1, 22)), 'papel', { fija: true })
        POS.forEach(([x, y], i) => { const v = VAN.indexOf(i), u = v >= 0 ? t - 0.5 - v * 0.38 : cae(i); if (u <= 0) return g.ficha(x, y, R, { sombra: false, sem: i }); sale.push([x, y, u, v, i]) })
        for (const [x, y, u, v, i] of sale) if (v >= 0) { const k = va(u, 0.12, 0.62, 'in2'), l = va(u, 0, 0.14); if (k < 1) g.ficha(x + (800 - x) * k, y - 22 * l - 70 * k, R * (1 + 0.14 * l), { e: 'atendida', r: k * 0.6 }) } else if (u < 0.9) g.ficha(x + (rnd(i, 6) - 0.5) * 60 * u, y + 1900 * u * u, R, { sem: i })
      })))
      cartel(g, p.a, 3.05, { clave: 3.6 })
    }) }

  // ── 12 · tira con media torsión: por afuera, por adentro, y nunca un final
  { const N = 84, R = 366, A = 140, GI = -1.75, VUELTA = 1.6, C = a => [R * cos(a), 0, R * sin(a)], an = a => [sin(a / 2 + GI) * cos(a), -cos(a / 2 + GI), sin(a / 2 + GI) * sin(a)], no = a => { const w = an(a), T = [-sin(a), 0, cos(a)]; return [T[1] * w[2] - T[2] * w[1], T[2] * w[0] - T[0] * w[2], T[0] * w[1] - T[1] * w[0]] }
    pieza('x-reca-torsion', F, { pal: 'verde', hold: 6.4, que: 'Una ficha recorre una tira con media torsión: pasa de afuera a adentro sin levantarse y no llega a ningún final', tit: 'Contratás, formás,|se va. Contratás,|*formás' }, (g, t, p) => {
      const P = cam3({ rx: 0.62, ry: -0.34 + 0.03 * t, rz: -0.52, d: 1800, f: 1880, cx: 530, cy: 1110 }), va3 = (a, v, h = 0) => { const c = C(a), w = an(a), n = no(a); return P(c[0] + w[0] * v + n[0] * h, c[1] + w[1] * v + n[1] * h, c[2] + w[2] * v + n[2] * h) }, H = 0.5 + max(0, t - 0.1) / VUELTA * TAU
      const it = []; for (let i = 0; i < N; i++) { const a = i / N * TAU, b = (i + 1.04) / N * TAU, m = (a + b) / 2, Q = [va3(a, -A), va3(b, -A), va3(b, A), va3(a, A)], ar = Q.reduce((s, q, j) => { const r = Q[(j + 1) % 4]; return s + q[0] * r[1] - r[0] * q[1] }, 0), f = ar > 0 ? 1 : -1; it.push({ z: va3(m, 0)[3], Q, f, a, b, fino: abs(ar) }) }
      const c0 = H % TAU, vu = floor(H / TAU), q0 = it[floor(c0 / TAU * N)], lado = (vu % 2 ? -1 : 1), pf = va3(H, 0, 62); it.push({ z: q0.z - q0.f * lado * 160, F: pf })
      it.sort((a, b) => b.z - a.z); for (const q of it) { if (q.F) { g.ficha(q.F[0], q.F[1], 62 * q.F[2], { r: H * 2 }); continue }
        g.poli(q.Q, g.tono(q.f > 0 ? 'papel' : 'tema')); if (q.f > 0 && q.fino < 9000) g.trama(q.Q, { den: 0.3 })
        for (const [u, v] of [[0, 1], [3, 2]]) g.poli([q.Q[u], q.Q[v]], null, TINTA, 7, false); if (q.a < 0.001) g.linea([q.Q[0], q.Q[3]], TINTA, 6)
        // la huella: queda marcada de los dos lados con una sola pasada
        const lap = q.f > 0 ? 0 : 1; if (H > q.a + lap * TAU && floor(q.a / TAU * N + 0.5) % 2) { const m = (i, j) => [(q.Q[i][0] + q.Q[j][0]) / 2, (q.Q[i][1] + q.Q[j][1]) / 2]; g.poli([m(0, 3), m(1, 2)], null, q.f > 0 ? TINTA : CREMA, 8, false) } }
      g.titular(p.tit, 90, 230, { t0: 0.3, paso: 0.5, clave: 2.85, s: 124 })
    }) }

  // ── 13 · libro desplegable: lo abren de más y la escena se aplasta contra la página
  { const G = PI / 180, LP = 640, MW = 330
    pieza('x-reca-desplegable', F, { pal: 'verde', hold: 6, que: 'Un libro desplegable levanta un mostrador con su setter; la mano lo abre de más y la escena se aplasta', tit: 'Le pedís más|y se *cae' }, (g, t, p) => {
      const te = (90 * va(t, 0.3, 0.95, 'viaje') + 27 * va(t, 2.55, 0.95, 'in2') + 59 * va(t, 3.5, 0.17, 'in2') - 5 * golpe(t, 3.67, 0.2)) * G + 0.03 * tiembla(t, 1.2, 14, 5), baja = va(t, 3.55, 0.75, 'viaje'), P = cam3({ rx: mix(0.62, 0.27, baja), d: 1750, f: 1700, cx: 540, cy: mix(1190, 1090, baja) }), C = cos(te), S = sin(te), B = (x, d, v) => P(x, -v * S, -d - v * C), pag = (d0, d1, v0, v1, x = MW) => v1 == null ? [B(-x, d0, 0), B(x, d0, 0), B(x, d1, 0), B(-x, d1, 0)] : [B(-x, d0, v0), B(x, d0, v0), B(x, d0, v1), B(-x, d0, v1)]
      const panel = (d, h, fn) => { const a = B(0, d, 0), b = B(0, d, h); g.en(a[0], a[1], { sx: (a[2] + b[2]) / 2, sy: (a[1] - b[1]) / h }, fn) }, tapa = B(0, 0, LP)[1] > B(0, 0, 0)[1], golp = golpe(t, 3.66, 0.18) * 14
      g.en(0, golp, {}, () => {
        g.piso(B(0, LP, 0)[1] + 20); g.forma(pag(-0, LP + 14, 0).map(q => [q[0], q[1] + 16]), 'oscuro'); g.forma(pag(0, LP), 'papel', { som: [0, -30], den: 0.2 })
        if (tapa) return g.forma(pag(0, 0, 0, LP), 'tema', { som: [-30, 0] })
        g.forma(pag(0, 0, 0, LP), 'papel', { som: [30, 0], den: 0.2 }); g.forma(pag(0, 0, 60, LP - 60, MW - 50), 'tema', { lw: 5 }); g.trazo([B(-MW, 0, 0), B(MW, 0, 0)], { lw: 7 })
        for (const s of [-1, 1]) g.forma([B(s * 285, 0, 200), B(s * 215, 0, 200), B(s * 215, 320, 200), B(s * 285, 320, 200)], 'segundo', { lw: 5 })
        panel(170, 470, () => { g.figura(0, 0, 470, { rol: 'setter', ropa: 'papel', hace: [[1.1, 'habla'], [2.45, 'saluda'], [3.3, 'hombros']], mira: -1 }) })
        panel(320, 215, () => { g.forma(pRect(-290, -196, 580, 196), 'tema', { som: [-24, 0] }); for (const x of [-145, 0, 145]) g.trazo([[x, -190], [x, -6]], { lw: 4 }); g.forma(pRect(-310, -226, 620, 34), 'papel') })
        ;[-190, -80, 200].forEach((x, i) => { const u = max(0, t - 3.5 - i * 0.05), k = va(u, 0, 0.75, 'out2'), q = t < 1 ? null : B(x, 320, 262); if (!q) return; const fin = P(x * 1.15 + (i - 1) * 50, 0, -LP + 60 + i * 60), e = pose(t, 1.3 + i * 0.18); if (e) g.ficha(mix(B(x, 320, 0)[0], fin[0], k), u ? mix(1290, fin[1] - 44, k) - 170 * sin(PI * k) * (1 - k) : q[1], 46 * e.s, u ? { r: k * 5 * (i - 1) } : {}) })
      })
      const lleg = va(t, 1.85, 0.6, 'borde'), se = va(t, 3.95, 0.5, 'in2'), q = B(MW - 30, 0, LP - 90); if (t > 1.85 && se < 1) g.objeto('mano', q[0] + 215 + 640 * (1 - lleg) + 640 * se, q[1] + 6 + golp, { s: 520, agarra: t > 2.4 && t < 3.95 })
      g.titular(p.tit, 90, 230, { t0: 4.1, clave: 4.65, s: 142 })
    }) }

  // ── 14 · molde de costura: se corta, se dobla por el pespunte y arma el cuadrado
  { const BW = 640, BH = 214, PZ = [[-BW / 2, -BH / 2], [-262, -168], [262, -168], [BW / 2, -BH / 2], [378, -58], [378, 58], [BW / 2, BH / 2], [262, 168], [-262, 168], [-BW / 2, BH / 2], [-378, 58], [-378, -58]], SEN = [[462, 520, -7], [612, 935, 8], [470, 1345, -5]], T = [0.25, 0.95, 1.65], BORDE = [...PZ, PZ[0]], LADOS = [[[-320, -107], [320, -107]], [[320, -107], [320, 107]], [[320, 107], [-320, 107]], [[-320, 107], [-320, -107]]], ALET = [[PZ[0], PZ[1], PZ[2], PZ[3]], [PZ[3], PZ[4], PZ[5], PZ[6]], [PZ[6], PZ[7], PZ[8], PZ[9]], [PZ[9], PZ[10], PZ[11], PZ[0]]]
    const gira = (P, x, y, r) => P.map(([a, b]) => [x + a * cos(r) - b * sin(r), y + a * sin(r) + b * cos(r)])
    pieza('x-reca-molde-costura', F, { pal: 'verde', hold: 6, que: 'Se cortan tres moldes, se doblan por el pespunte y entre los tres arman el cuadrado del setter', l: ['Paciencia', 'Memoria', '*Horario'], tit: 'El setter|que buscabas' }, (g, t, p) => { g.titular(p.tit, 90, 230, { t0: 4.3, s: 132 })
      const cae = va(t, 2.5, 0.75, 'in2'), CONT = SEN.map(([x, y, r]) => gira(PZ, x, y, r * PI / 180)), gra = mix(1, 1.32, va(t, 4.05, 0.75, 'viaje'))
      g.con('cartulina', () => g.dib(540, 940, { s: gra }, () => { g.c.translate(-540, -940)
        if (cae < 1) g.dib(540, 960 + 1900 * cae, { r: 0.1 * cae }, () => g.dib(-540, -960, {}, () => { g.calada(pRect(50, 200, 980, 1500), CONT.filter((_, i) => t > T[i] + 0.7), 'segundo', { fija: true }); for (const [y, a, b] of [[300, 60, -40], [742, -50, 70], [1140, 60, -50], [1600, -30, 40]]) g.trazo(curva([[90, y], [360, y + a], [700, y + b], [990, y]], 14), { lw: 4, dash: [34, 14, 6, 14], c: 'tema', fija: true }) }))
        SEN.forEach(([x, y, r], i) => { const k = va(t, T[i], 0.68, 'lin'), a = 2.65 + i * 0.28, m = va(t, a, 0.7, 'viaje'), do2 = va(t, a - 0.1, 0.45, 'sua'), v = cos(PI * va(t, a + 0.15, 0.45, 'sua')), sx = mix(x, 540, m), sy = mix(y, 940 + (i - 1) * BH, m), osc = v < 0, lev = t > T[i] + 0.7
          g.dib(sx, sy - 40 * sin(PI * m), { r: r * PI / 180 * (1 - m) }, () => g.en(0, 0, { sy: max(0.03, abs(v)) }, () => {
            if (do2 < 1) for (let j = 0; j < 4; j++) { const [, D] = dobla(ALET[j], LADOS[j][1], LADOS[j][0], cos(PI * do2)); if (D.length > 2) hoja(g, [D.map(q => [q[0], q[1]])], 'claro', { sombra: lev }) }
            hoja(g, [pRect(-BW / 2, -BH / 2, BW, BH)], osc ? 'tinta' : 'papel', { sombra: lev && m < 1 }); if (do2 < 0.5) for (const L of LADOS) g.trazo(L, { lw: 5, dash: [18, 14], fija: true, c: 'tinta' })
            if (abs(v) > 0.4) renglon(g, p.l[i], 0, 0, 540, 132, { c: osc && p.l[i][0] !== '*' ? CREMA : TINTA, marca: p.l[i][0] === '*' ? (osc ? va(t, a + 0.75, 0.3, 'lin') || 0.001 : 0) : 0 }) }))
          if (k < 1 || t < T[i] + 0.7) g.dib(x, y, { r: r * PI / 180 }, () => { g.trazo(BORDE, { lw: 4, dash: [5, 13], fija: true, c: 'tinta' }); g.trazo(BORDE, { k, lw: 8, c: 'tinta', fija: true }) }) })
        // las costuras que unen los tres
        const cos1 = va(t, 4.2, 0.55, 'sua'); if (cos1 > 0) for (const s of [-1, 1]) g.trazo([[540 - s * 300, 940 + s * BH / 2], [540 + s * 300, 940 + s * BH / 2]], { k: cos1, lw: 7, dash: [26, 18], c: 'papel', fija: true })
        const i = t < T[1] ? 0 : t < T[2] ? 1 : 2, sal = va(t, 2.35, 0.4, 'in2'); if (sal < 1) { const [x, y, r] = SEN[i], k = va(t, T[i], 0.68, 'lin'), Q = punto(gira(BORDE, x, y, r * PI / 180), k), A = i && t < T[i] + 0.12 ? va(t, T[i] - 0.02, 0.14) : 1; g.objeto('15-tijera', Q[0] - 60 * (1 - A), Q[1] + 900 * sal + 700 * (1 - va(t, 0, 0.3, 'borde')), { s: 460, r: -90 + 16 * cos(Q[2]), k: 0.25 + 0.5 * abs(sin(t * 9)) }) }
      }))
    }) }

  // ── 15 · de arriba son curvas de un plano; de costado, un cerro
  { const N = 8, borde = i => { const r = mix(400, 62, i / (N - 1)), dx = i * 7, dz = -i * 9; return Array.from({ length: 64 }, (_, j) => { const a = j / 64 * TAU, k = 1 + 0.15 * sin(2 * a + 0.6) + 0.09 * sin(3 * a + 1.9 + i * 0.12) + 0.035 * sin(7 * a + i * 0.9); return [dx + cos(a) * r * k, dz + sin(a) * r * k * 0.92] }) }, CAPAS = Array.from({ length: N }, (_, i) => borde(i)), ALTO = 70
    pieza('x-reca-cerro', F, { pal: 'petroleo', hold: 6.2, que: 'Hojas recortadas se apilan; desde arriba son curvas de un plano y de costado ya es un cerro', tit: 'Cada charla|deja una *capa' }, (g, t, p) => {
      const k = va(t, 2.75, 1.75, 'viaje'), P0 = cam3({ rx: mix(PI / 2, 0.44, k), ry: 0.4 * k, d: 2000, f: mix(1900, 2050, k), cx: 540, cy: mix(1040, 1090, k) }), P = (x, y, z) => P0(x, y + ALTO * N / 2 * k, z), T = i => -0.25 + i * 0.34
      if (k > 0.02) g.en(0, 0, { o: k }, () => g.piso(P(0, 0, 0)[1] + 60 + 300 * (1 - k)))
      CAPAS.forEach((Q, i) => { const u = va(t, T(i), 0.3, 'in2'); if (t < T(i)) return; const h = i * ALTO + (1 - u) * 620, y = (v, z) => Q.map(q => P(q[0], -(h + v), q[1])), arr = y(ALTO), tono = V9.col(g.tono('tema'), g.tono('papel'), (i / (N - 1)) ** 0.8)
        g.en(0, 0, { o: cl(u * 4 + 0.15) }, () => { if (k > 0.02) { const Ab = y(0); for (const v of [0.25, 0.5, 0.75]) g.poli(Ab.map((q, j) => [mix(q[0], arr[j][0], v), mix(q[1], arr[j][1], v)]), g.tono('oscuro')); g.forma(Ab, 'oscuro', { sin: true, corre: [0, 0] }); g.poli(Ab, null, TINTA, 5) } else g.poli(arr.map(q => [q[0] + 8 + 60 * (1 - u), q[1] + 12 + 90 * (1 - u)]), 'rgba(29,36,33,.22)')
          g.forma(arr, tono, { sem: i, corre: [0, 0], som: k < 0.02 ? [-16, -14] : null, den: 0.2 }) }) })
      g.titular(p.tit, 90, 230, { t0: 3.7, clave: 4.55, s: 142 })
    }) }

  // ── 16 · una lámina hecha con paciencia y un chat chiquito que la quema
  { const CX = 540, CY = 1080, OR = [860, 1520]
    const lamina = g => g.sprite('lam', 1080, 1920, () => g.dib(CX, CY, {}, () => { for (const [r, n, a, b, to] of [[430, 28, 74, 44, 'tema'], [350, 28, 66, 34, 'papel'], [292, 20, 78, 40, 'claro'], [212, 16, 74, 38, 'tema'], [140, 12, 62, 32, 'papel']]) { g.trazo([...pElipse(0, 0, r + 10, r + 10, 90), [r + 10, 0]], { lw: 5, fija: true }); for (let i = 0; i < n; i++) g.dib(0, 0, { r: (i + (r % 4 ? 0.5 : 0)) / n * TAU }, () => { g.forma(pSuave([[r, 0], [r - a * 0.35, -b], [r - a * 1.05, -b * 0.55], [r - a * 1.3, 0], [r - a * 1.05, b * 0.55], [r - a * 0.35, b]], 4), to, { lw: 5, som: [0, -12], fija: true, sem: i }); g.trazo([[r - a * 1.1, 0], [r - a * 0.3, 0]], { lw: 4, fija: true }) }) } g.forma(pElipse(0, 0, 74, 74, 40), 'tema', { som: [-16, -14] }); g.forma(pElipse(0, 0, 40, 40, 30), 'papel', { lw: 5 }) }))
    const mancha = (r, sem, z = 1, y = z * cl(r / 260)) => Array.from({ length: 90 }, (_, i) => { const a = i / 90 * TAU, k = r * (0.92 + 0.16 * ruido(cos(a) * 1.6 + sem, sin(a) * 1.6, r / 420)) + y * (24 * ruido(cos(a) * 7, sin(a) * 7, r / 150) + 12 * ruido(cos(a) * 17, sin(a) * 17, r / 90 + 4)); return [OR[0] + cos(a) * k, OR[1] + sin(a) * k] })
    pieza('x-reca-quemada', F, { pal: 'rojo', hold: 6.6, que: 'Una lámina hecha con paciencia se quema desde la esquina donde cayó un chat', tit: 'Años para armarla.|Un chat para *quemarla', chat: 'está en la bio' }, (g, t, p) => {
      const ar = va(t, 0, 1.2, 'sua'), a0 = -PI / 2 + TAU * mix(0.7, 1, ar); if (ar < 1) g.recorta(c => { c.moveTo(CX, CY); c.arc(CX, CY, 900, -PI / 2, a0); c.closePath() }, () => g.pega(lamina(g), 0, 0)); else g.pega(lamina(g), 0, 0)
      if (ar < 1) { const r = 260 + 150 * sin(t * 16); g.objeto('lapiz', CX + cos(a0) * r + 250, CY + sin(a0) * r + 170, { s: 600, r: 34 }) }
      const r = 1010 * va(paso(t, 12), 2, 3.7, x => 0.25 * x + 0.75 * x * x * (3 - 2 * x)); if (r > 2) { const c = g.c; g.en(0, 0, { o: 0.5 }, () => g.poli(mancha(r + 62, 0), '#a77a45')); g.poli(mancha(r + 22, 0, 1.2), '#4a2418'); g.poli(mancha(r + 5, 0, 1.2), g.P.ac); g.poli(mancha(r - 6, 0, 1.1), TINTA)
        for (let i = 0; i < 14; i++) { const u = (t * 0.55 + rnd(i, 1)) % 1, a = -PI + PI * 0.95 * rnd(i, 2), q = r * 0.96, z = 7 + 13 * rnd(i, 3); g.dib(OR[0] + cos(a) * q + 40 * sin(u * 7 + i), OR[1] + sin(a) * q - 260 * u, { r: u * 6 + i, o: (1 - u) * cl(r / 200) }, () => g.poli([[-z, -z * 0.4], [z * 0.5, -z], [z, z * 0.5], [-z * 0.4, z]], i % 3 ? TINTA : g.P.ac)) } }
      g.recorte(740, 1560, { t0: 1.5, r: -4 }, () => { const z = g.entra(p.chat, 460, 88, { f: 'n', w: 700 }), w = g.mide(p.chat, { f: 'n', w: 700, s: z }) / 2 + 40; g.forma([[-w, -62], [w, -62], [w, 62], [-w + 70, 62], [-w - 14, 104], [-w, 40]], 'papel', { fija: true }); g.txt(p.chat, 0, 0, { f: 'n', w: 700, s: z, c: TINTA }) })
      const [u, d] = p.tit.split('|'); g.titular(u, 90, 250, { t0: 0.4, s: 98, lin: 1 }); if (d) g.titular(d, 90, 372, { t0: 2.5, clave: 3.3, s: 98, lin: 1 })
    }) }

  // ── 17 · veinte recortes con la misma pregunta: al juntarlos queda uno solo, muy gordo
  { const LET = [{ f: 'k', w: 700 }, { f: 'h', w: 700 }, { f: 'n', w: 800 }, { f: 's', w: 400 }, { f: 'g', w: 600 }, { f: 'r', w: 400 }], REC = Array.from({ length: 20 }, (_, i) => ({ i, x: i ? 540 + ((i * 0.618) % 1 - 0.5) * 590 : 540, y: i ? 560 + ((i * 7) % 20) / 19 * 990 : 1010, r: i ? (rnd(i, 3) - 0.5) * 30 : -2, w: 370 + 90 * rnd(i, 4), l: i % 6, t: i < 5 ? 0.35 + i * 0.36 : 2.02 + (i - 5) * 0.085, to: i % 3 === 1 ? 'segundo' : 'papel' }))
    pieza('x-reca-se-tapan', F, { pal: 'petroleo-mesa', hold: 5.8, que: 'Veinte recortes con la misma pregunta; una mano los mete uno abajo del otro hasta que se ve uno solo', q: 'cuánto sale?', tit: 'Preguntan|todos lo *mismo' }, (g, t, p) => {
      let hx = 0, hy = 0, hw = 0; const D = REC.map(q => { const k = q.i ? va(t, q.t, 0.34, 'viaje') : 0, x = mix(q.x, 540 + q.i * 1.4, k), y = mix(q.y, 1010 + q.i * 6, k), z = q.i ? sin(PI * k) + (q.i === 1 ? 0.02 : 0) : 0; hx += x * z; hy += y * z; hw += z; return { ...q, x, y, r: mix(q.r, (rnd(q.i, 7) - 0.5) * 3, k), k } })
      g.camara([[0, 540, 960, 1], [3.35, 540, 990, 1.75, 1.3, 'viaje']], () => { g.con('cartulina', () => {
        for (const q of [...D].reverse()) g.dib(q.x, q.y, { r: q.r * PI / 180 }, () => { const s = LET[q.l], w = q.i ? q.w : 470, h = q.i ? 150 : 172; g.forma(pRect(-w / 2, -h / 2, w, h), q.to, { fija: true, sem: q.i }); if (q.k < 1) g.txt(p.q, 0, 0, { ...s, s: g.entra(p.q, w - 50, q.i ? 92 : 100, s), c: TINTA }) })
        const en = va(t, 0.1, 0.4, 'borde'), sa = va(t, 3.35, 0.45, 'in2'); if (sa < 1) { const x = hw > 0.03 ? hx / hw : 560, y = hw > 0.03 ? hy / hw : 1060; g.objeto('mano', mix(x, 600, 0.3) + 330 + 700 * (1 - en) + 800 * sa, y + 40, { s: 560 }) }
      }) })
      g.titular(p.tit, 90, 230, { t0: 3.7, clave: 4.35, s: 132 })
    }) }

  // ── 18 · caja de zapatos: se levantan las paredes, se calzan las figuras y recién ahí arranca
  { const BW = 340, BH = 600, PR = 420, Z = 330, T = [2.25, 2.85]
    pieza('x-reca-caja-zapatos', F, { pal: 'azul-teatro', hold: 6, que: 'Una caja de cartón se arma en teatrito; cuando se calza la última figura arranca la escena', tit: 'Armemos la *escena' }, (g, t, p) => {
      const go = T.reduce((a, s) => a + golpe(t, s + 0.24, 0.16), 0) * 12, P = cam3({ rx: 0.2, d: 1900, f: 1800, cx: 540, cy: 1190 }), a = i => va(t, 0.3 + i * 0.38, 0.55, 'sua') * PI / 2 * (1 + 0.04 * tiembla(t, 0.8 + i * 0.38, 18, 6)), vive = t > T[1] + 0.45, q = (x, y, z) => P(x, y, z)
      g.en(0, go, {}, () => {
        g.tablas(1395); g.camara([[0, 540, 1190, 1], [1.5, 540, 1130, 1.4, 1, 'viaje']], () => {
        const y0 = -BH / 2, y1 = BH / 2, al = [a(1), a(2)], pi = a(0), te = a(3), W1 = BW
        g.forma([q(-W1, y0, Z), q(W1, y0, Z), q(W1, y1, Z), q(-W1, y1, Z)], 'segundo', { fija: true })
        const [cx, cy, ce] = q(0, -30, Z - 4); g.objeto('ventana', cx, cy, { s: 330 * ce, k: vive ? 1 : 0 })
        const cara = (A, B, tono, som) => g.forma([A, B[0], B[1], som].filter(Array.isArray), tono, { fija: true })
        const ys = y1 + PR * cos(pi), zs = Z - PR * sin(pi); g.forma([q(-W1, y1, Z), q(W1, y1, Z), q(W1, ys, zs), q(-W1, ys, zs)], 'claro', { fija: true }); if (pi > 1) for (const x of [-190, 170]) g.trazo([q(x - 60, y1, Z - 250), q(x + 60, y1, Z - 250)], { lw: 9, c: 'tinta', fija: true })
        for (const s of [-1, 1]) { const b = al[s < 0 ? 0 : 1], xs = s * (W1 + PR * cos(b)), z2 = Z - PR * sin(b); g.forma([q(s * W1, y0, Z), q(xs, y0, z2), q(xs, y1, z2), q(s * W1, y1, Z)], s < 0 ? 'oscuro' : 'papel', { fija: true, som: b > 1 ? [s * 40, 0] : null, den: 0.25 }) }
        ;[[170, 1, 'setter', -1], [-190, 0, 'lead', 1]].forEach(([x, i, rol, mira], j) => { const u = va(t, T[j], 0.26, 'in2'); if (t < T[j]) return; const [X, Y, s] = q(x, y1, Z - 250), dy = -1150 * (1 - u); g.forma(pRect(X - 84, Y + dy - 26, 168, 34), 'papel', { fija: true }); g.figura(X, Y + dy - 14, 500 * s, { rol, mira, hace: vive ? (rol === 'lead' ? [[T[1] + 0.5, 'ofrece'], [4.5, 'habla']] : [[T[1] + 0.75, 'habla'], [4.7, 'ofrece']]) : [] }) })
        const yt = y0 - PR * cos(te), zt = Z - PR * sin(te); g.forma([q(-W1, y0, Z), q(W1, y0, Z), q(W1, yt, zt), q(-W1, yt, zt)], 'segundo', { fija: true })
        }) })
      g.titular(p.tit, 90, 250, { t0: 2.55, clave: T[1] + 0.55, s: 142 })
    }) }

  // ── 19 · de frente atiende con ganas; de canto es una lámina con un listón atrás
  pieza('x-reca-de-canto', F, { pal: 'verde-teatro', hold: 5.7, que: 'Un setter atiende con energía; el escenario gira y de costado es una lámina sostenida por un listón', a: 'Figura|conectado.', b: 'No *está' }, (g, t, p) => {
    const a = (va(t, 2.1, 1.7, 'viaje') + 0.012 * tiembla(t, 3.75, 9, 3)) * PI / 2, c = cos(a), s = sin(a), X = 540, Y = 1560, dd = (r, q, h = 0) => [X + r * cos(q + a), Y + r * 0.24 * sin(q + a) + h]
    g.tablas(1440); const disco = h => Array.from({ length: 48 }, (_, i) => dd(400, i / 48 * TAU, h))
    g.con('cartulina', () => { g.forma(disco(46), 'oscuro', { fija: true }); g.forma(disco(0), 'claro', { fija: true, sombra: false }); for (let i = 0; i < 8; i++) g.trazo([dd(250, i / 8 * TAU + 0.2), dd(380, i / 8 * TAU + 0.2)], { lw: 6, c: 'oscuro', fija: true }) })
    // el listón y su taco viven detrás de la lámina: aparecen al girar
    const pie = X + 300 * s, py = Y; if (s > 0.04) g.con('cartulina', () => { g.forma([[X + 4, Y - 560], [X + 4 + 34 * s, Y - 560], [pie, py], [pie - 40 * s, py]], 'segundo', { fija: true }); g.forma(pRect(X, Y - 26, 300 * s, 28), 'segundo', { fija: true }) })
    if (c > 0.03) g.en(X, 0, { sx: c }, () => { g.figura(0, Y, 800, { rol: 'setter', hace: [[0, 'habla'], [0.7, 'saluda'], [1.5, 'habla']], t: min(t, 2.15) }) })
    if (s > 0.2) { const w = 20 * s; g.con('cartulina', () => g.forma(pRect(X - w / 2, Y - 792, w, 792), 'papel', { fija: true, som: [-8, 0] })) }
    g.telon(); g.titular(p.a, 156, 320, { t0: 0.15, s: 118, an: 770 }); g.titular(p.b, 156, 320 + 118 * 1.12 * p.a.split('|').length + 10, { t0: 4, clave: 4.35, s: 118, an: 770 })
  })

  // ── 20 · un saco de papel que no es suyo: la manga llega tarde a cada gesto
  { const banda = (P, w0, w1) => { const a = [], b = [], n = P.length; P.forEach((p, i) => { const A = P[max(0, i - 1)], B = P[min(n - 1, i + 1)], d = hypot(B[0] - A[0], B[1] - A[1]) || 1, w = mix(w0, w1, i / (n - 1)) / 2, x = -(B[1] - A[1]) / d * w, y = (B[0] - A[0]) / d * w; a.push([p[0] + x, p[1] + y]); b.push([p[0] - x, p[1] - y]) }); return a.concat(b.reverse()) }
    // ángulo del brazo derecho e izquierdo en cada momento (0 = abajo)
    const claves = (K, t) => { let v = K[0][1]; for (let i = 1; i < K.length; i++) v = mix(v, K[i][1], va(t, K[i][0], K[i][2] || 0.32, 'sua')); return v }, BD = [[0, 0.1], [1.75, 2.35], [2.15, 1.75, 0.2], [2.4, 2.4, 0.2], [2.65, 1.75, 0.2], [2.95, 0.12, 0.4], [3.75, 1.6, 0.35], [4.7, 0.2, 0.5]], BI = [[0, -0.1], [3, -1.35, 0.35], [3.65, -0.15, 0.4], [4.1, -0.9], [4.8, -0.12, 0.45]]
    pieza('x-reca-saco-ajeno', F, { pal: 'verde-teatro', hold: 6, que: 'Al setter le cuelgan un saco de papel que le queda grande; cada gesto llega tarde a la punta de la manga', tit: 'Habla en tu *nombre' }, (g, t, p) => {
      const S = 0.8, X = 540, Y = 1600, u = va(t, 0.6, 0.42, 'in2'), go = golpe(t, 1.02, 0.2), dy = -1500 * (1 - u), ti = V9.paso(t, 24)
      const manga = (K, s) => { const H = [s * 118, -690], A = [claves(K, ti), claves(K, ti - 0.07) * 1.05, claves(K, ti - 0.24) * 0.72, claves(K, ti - 0.42) * 0.42], L = [170, 160, 100, 105], Q = [H]; A.forEach((a, i) => { const q = Q.at(-1); Q.push([q[0] + sin(a) * L[i], q[1] + cos(a) * L[i]]) }); const C = curva(Q, 6); g.forma(banda(C, 128, 150), 'papel', { fija: true, som: [-16, 0], den: 0.2 }); const f = punto(C, 0.93), n = f[2] + PI / 2; for (const d of [0.86, 0.94]) { const e = punto(C, d); g.trazo([[e[0] + cos(n) * 66, e[1] + sin(n) * 66], [e[0] - cos(n) * 66, e[1] - sin(n) * 66]], { lw: 13, c: 'tema', fija: true }) } }
      g.tablas(1520); g.dib(X, Y + go * 10, { s: S }, () => g.con('cartulina', () => {
        g.figura(0, 0, 1000, { rol: 'setter', ropa: 'claro', hace: [[0, 'parado']] })
        g.dib(0, dy, { r: 0.12 * (1 - u) }, () => { if (t < 0.6) return
          manga(BI, -1); g.forma(pSuave([[-150, -742], [-60, -770], [60, -770], [150, -742], [196, -520], [214, -210], [0, -196], [-214, -210], [-196, -520]], 5), 'papel', { fija: true, som: [-34, 0], den: 0.2 }); manga(BD, 1)
          g.forma([[-64, -768], [0, -520], [64, -768], [20, -760], [0, -690], [-20, -760]], 'claro', { fija: true, sombra: false }); for (const s of [-1, 1]) g.forma([[s * 62, -772], [s * 128, -740], [s * 92, -610], [s * 6, -470]], 'tema', { fija: true }); for (const y of [-420, -330]) g.forma(pElipse(0, y, 17, 17, 12), 'tema', { fija: true }); for (const s of [-1, 1]) g.forma(pRect(s * 118 - 56, -340, 112, 24), 'tema', { fija: true, sombra: false })
          // las pestañas de vestir muñecos: se doblan sobre los hombros
          const f = cos(PI * va(t, 1.15, 0.3, 'sua')); for (const s of [-1, 1]) { const [, D] = dobla([[s * 74, -768], [s * 86, -836], [s * 142, -812], [s * 138, -746]], s > 0 ? [138, -746] : [-74, -768], s > 0 ? [74, -768] : [-138, -746], f); if (D.length > 2) hoja(g, [D], f > 0 ? 'papel' : 'segundo') } })
      }))
      g.telon({ an: 70 }); g.titular(p.tit, 136, 330, { t0: 3.2, clave: 3.85, s: 128, an: 770 })
    }) }
}
