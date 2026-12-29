// 02 · Dónde se cae: el lugar exacto por donde se pierden los leads. Un objeto que no cierra, no sostiene o no llega, y lo perdido siempre a la vista
{
  V9.familia('fuga', 'Dónde se cae', 'El lugar exacto por donde se pierden los leads, con lo perdido siempre a la vista')
  const { pieza, va, pr, mix, cl, rnd, vida, curva, paso, alfa, pRect, pElipse, pSuave, TINTA, CREMA } = V9, { abs, sin, cos, sqrt, floor, min, max, PI } = Math
  // caída que acelera: [y, segundos desde que tocó piso] (negativo mientras cae)
  const cae = (u, y0, y1, a = 1900) => [min(y1, y0 + a * max(0, u) ** 2), u - sqrt((y1 - y0) / a)]
  // montón apoyado en el piso, en el orden en que se llena. e: qué tan ancho queda (0,2 chato · 0,6 en punta)
  const pila = (n, x, piso, r, e = 0.55) => { const A = []; for (let f = 0; f < 16; f++) for (let c = -14; c <= 14; c++) { const X = c * r * 2.12 + (f % 2) * r * 1.06; A.push([f * 1.8 + abs(X) / r * e, x + X, piso - r - f * r * 1.82]) } return A.sort((a, b) => a[0] - b[0]).slice(0, n).map(q => [q[1], q[2]]) }
  const pierde = (u, espera = 0.7) => vida(u, { espera, fin: 'pierde' })
  // golpe corto: 0 → 1 → 0 en d segundos
  const golpe = (t, t0, d = 0.16) => t > t0 && t < t0 + d ? sin((t - t0) / d * PI) : 0

  // 1 · la mano guarda, la cámara baja por adentro de la pierna y en el ruedo está todo
  { const PISO = 2960, R = 40, D = [105, 1010, 205, 305, 405, 505, 605, 705]
    pieza('x-fuga-bolsillo', 'fuga', { pal: 'rojo', hold: 5.8, que: 'Un pantalón en corte: lo que entra al bolsillo sale por el ruedo', tit: 'Tenés el|bolsillo *roto' }, (g, t, p) => {
      g.camara([[0, 700, 790, 1.42], [1.45, 540, 2800, 1, 1.9]], () => {
        g.piso(PISO)
        for (const x of [330, 800]) g.forma(pSuave([[x - 130, 2952], [x - 120, 2880], [x - 20, 2840], [x + 90, 2840], [x + 96, 2952]], 5), 'tinta', { lw: 5 })
        g.forma([[230, 500], [545, 500], [545, 800], [500, 2890], [150, 2890]], 'tema', { som: [40, 0] })
        g.forma([[545, 500], [870, 500], [962, 2890], [590, 2890], [545, 800]], 'papel', { som: [-46, 0], den: 0.2, lw: 4 })
        g.forma([[866, 500], [912, 500], [1010, 2890], [960, 2890]], 'tema', { lw: 5 }); g.forma([[545, 790], [588, 790], [634, 2890], [588, 2890]], 'tema', { lw: 5 })
        g.forma(pRect(138, 2826, 374, 70), 'oscuro', { lw: 5 }); for (const x of [580, 952]) g.forma(pRect(x, 2826, 62, 70), 'oscuro', { lw: 5 })
        const iz = curva([[628, 520], [612, 760], [640, 920], [688, 1030]], 10), de = curva([[862, 600], [874, 780], [846, 930], [792, 1030]], 10)
        g.forma([...iz, ...[...de].reverse()], 'segundo', { sin: true, som: [-30, 0], den: 0.25 }); g.trazo(iz, { lw: 9 }); g.trazo(de, { lw: 9 })
        for (const [x, d] of [[690, -16], [700, 8], [790, 14], [780, -6]]) g.trazo([[x, 1026], [x + d, 1062], [x + d * 0.4, 1090]], { lw: 5 })
        for (let i = 0; i < D.length; i++) { const u = t - 0.45 - i * 0.5; if (u < 0) continue; const [y, q] = cae(u, 660, PISO - R), k = va(q, 0, 0.9, 'borde'); g.ficha(mix(mix(735, 760, cl(u * 1.6)), D[i], k), y, R, pierde(q, 1)) }
        const f = ((t - 0.45) / 0.5 % 1 + 1) % 1, d = (1 - cos(f * 2 * PI)) * 100, dx = 0.643 * d, dy = -0.766 * d
        if (f > 0.5 || t < 0.45) g.ficha(716 + dx, 640 + dy, R)
        g.objeto('mano', 906 + dx, 420 + dy, { s: 560, r: -50, agarra: f > 0.5 || t < 0.45 })
        g.forma(pRect(212, 418, 716, 92), 'oscuro'); for (const x of [300, 560, 800]) g.forma(pRect(x, 402, 40, 124), 'tema', { lw: 5 })
      })
      g.titular(p.tit, 90, 1330, { t0: 3.3, clave: 4.1, s: 150 })
    }) }

  // 2 · nadie empuja: la mesa está chueca. Un papel doblado y se frenan todas juntas
  { const PISO = 1540, L = 640, AN = 660, X0 = 84, R = 46, C = 54, TP = 3.3, borde = AN + 56, S = i => 14 + i * 100, d = t => 83 * max(0, min(t, TP) - 0.3) ** 1.6, cuando = i => 0.3 + ((borde - S(i)) / 83) ** 0.625, P = pila(4, 926, PISO, R)
    pieza('x-fuga-mesa-chueca', 'fuga', { pal: 'rojo', hold: 5.4, que: 'Una mesa con una pata corta: las fichas se corren solas y se caen', tit: 'Nadie las tiró. Se *fueron' }, (g, t, p) => {
      const a = Math.atan(C / AN) * (1 - va(t, TP, 0.16, 'out2')), en = (u, v) => [X0 + u * cos(a) - v * sin(a), PISO + u * sin(a) + v * cos(a)]
      g.piso(PISO)
      g.dib(X0, PISO, { r: a }, () => { g.forma(pRect(-24, -L, 50, L), 'tema', { som: [-16, 0] }); g.forma(pRect(AN - 24, -L, 50, L - C), 'tema', { som: [-16, 0] }); g.forma(pRect(20, -L + 40, AN - 40, 60), 'oscuro', { lw: 5 }); g.forma(pRect(-60, -L - 48, AN + 116, 50), 'papel', { som: [0, -16] }) })
      for (let i = 6; i >= 0; i--) { const s = S(i) + d(t), tc = cuando(i); if (tc > TP) { const q = en(s, -L - 48 - R); g.ficha(q[0], q[1], R); continue }
        if (t < tc) { const q = en(s, -L - 48 - R); g.ficha(q[0], q[1], R); continue }
        const D = P[6 - i], [x0, y0] = en(borde, -L - 48 - R), [y, q] = cae(t - tc, y0, D[1]); g.ficha(mix(x0 + 130 * (t - tc), D[0], va(t, tc, 0.75, 'sua')), y, R, pierde(q)) }
      const m = va(t, TP - 0.5, 0.5, 'out2'), v = va(t, TP + 0.35, 0.6, 'in2'), px = mix(1130, X0 + AN, m)
      if (t > TP - 0.5) { g.dib(px, PISO - C / 2, {}, () => { for (let i = 0; i < 3; i++) g.forma(pRect(-70 + (i % 2) * 10, C / 2 - (i + 1) * C / 3, 140, C / 3), 'papel', { lw: 4.5 }) }); g.objeto('mano', px + 330 + v * 420, PISO - 44, { s: 560, agarra: v === 0 }) }
      g.titular(p.tit, 90, 230, { t0: 1.5, clave: 2.7 })
    }) }

  // 3 · la cajonera tiene los nombres de siempre y ningún cajón tiene piso
  { const PISO = 1550, Y0 = 640, AL = 256, R = 48, yb = i => Y0 + AL * (i + 1), RUTA = [[672, 486], [742, yb(0) - 26 - R * 0.9], [648, yb(1) - 26 - R * 0.9], [742, yb(2) - 26 - R * 0.9], [690, PISO - R]], T = RUTA.slice(1).map(([, y], i) => sqrt((y - RUTA[i][1]) / 1750)), F = [[0.2, 1000], [2.15, 890], [2.5, 780], [2.85, 670]]
    pieza('x-fuga-sin-fondo', 'fuga', { pal: 'rojo', hold: 5.2, que: 'Una cajonera sin pisos: lo que se guarda arriba termina en el suelo', tit: 'Guardado en ningún *lado', caj: ['mañana', 'el lunes', 'después'] }, (g, t, p) => {
      const k = 1 - va(t, 0.75, 0.3, 'in2'), G = [0, 0, 0]; F.forEach(([a]) => { let s = a; T.slice(0, 3).forEach((v, i) => { s += v; G[i] += golpe(t, s) }) })
      g.piso(PISO)
      for (const x of [232, 800]) g.forma(pRect(x, 1400, 50, 150), 'oscuro', { lw: 5 })
      g.forma(pRect(200, 610, 680, 830), 'tema', { som: [-24, 0] }); g.forma(pRect(244, Y0, 592, 768), 'papel', { som: [-30, 30], den: 0.2, lw: 5 })
      for (let i = 0; i < 3; i++) { g.trazo([[570, yb(i) - 13], [764, yb(i) - 13]], { dash: [20, 20], lw: 5 }); g.forma(pRect(770, yb(i) - 26, 66, 26), 'oscuro', { lw: 5 }); if (i === 1) g.forma(pRect(548, yb(i) - 26, 62, 26), 'oscuro', { lw: 5 }) }
      g.forma(pRect(176, 584, 728, 40), 'papel', { lw: 6 })
      F.forEach(([a, dest], n) => { let u = t - a; if (u < 0) return; for (let i = 0; i < 4; i++) { if (u < T[i]) { const q = u / T[i], A = RUTA[i], B = RUTA[i + 1]; return g.ficha(mix(A[0], B[0], va(q, 0, 0.8, 'sua')), A[1] + (B[1] - A[1]) * (i ? 1.3 * q * q - 0.3 * q : q * q), R) } u -= T[i] } g.ficha(mix(690, dest, va(u, 0, 0.7, 'borde')), PISO - R, R, pierde(u)) })
      for (let i = 2; i >= 0; i--) { const a = i ? 0 : k, y = yb(i) - AL / 2 + G[i] * 9 + a * 48, e = 1 + a * 0.1; g.dib(244 + 160 - a * 10, y, { s: e }, () => { const z = []; for (let j = 0; j <= 8; j++) z.push([150 + (j % 2 ? 26 : -8) + rnd(j, i + 3) * 22, -118 + 236 * j / 8]); g.forma([[-160, -118], ...z, [-160, 118]], 'tema', { som: [0, -20], sem: i }); g.forma(pRect(-134, -74, 262, 84), 'papel', { lw: 5 }); g.txt(p.caj[i], -3, -32, { s: g.entra(p.caj[i], 232, 66), f: 'n', w: 800, c: TINTA }); g.forma(V9.pRedondo(-60, 44, 120, 28, 14), 'papel', { lw: 5 }) }) }
      g.titular(p.tit, 90, 215, { t0: 1.95, clave: 3.35 })
    }) }

  // 4 · la vereda de arriba parece normal. Por la rejilla se ve el sótano
  { const VER = 900, SUB = 2580, R = 42, P = pila(330, 540, SUB, R, 0.1).filter(q => q[0] > 90 && q[0] < 990), HU = [405, 520, 635], N = 18, BASE = P.length - 6, E = Array.from({ length: N }, (_, i) => ({ a: -2 + i * 0.27, h: i % 3 === 1 ? HU[floor(i / 3) % 3] : 0 })); let n = BASE; E.forEach(e => { if (e.h) e.L = P[n++] })
    pieza('x-fuga-alcantarilla', 'fuga', { pal: 'rojo', hold: 5.8, que: 'Una vereda en corte: por la rejilla se cuelan fichas a un sótano lleno', tit: 'Abajo de tu|embudo hay *gente' }, (g, t, p) => {
      g.camara([[0, 540, 640, 1.16], [1.55, 540, 1920, 1, 2]], () => {
        g.forma(pRect(-300, VER + 60, 1680, 2600), 'tema', { sin: true }); g.forma(pRect(48, VER + 130, 984, SUB - VER - 130), 'papel', { som: [-34, 60], den: 0.25 }); g.rect(350, VER + 20, 340, 150, 0, g.P.bg)
        for (let i = 0; i < BASE; i++) g.ficha(P[i][0], P[i][1], R, { e: 'perdida' })
        g.figura(150, VER + 6, 660, { rol: 'vos', hace: [[0, 'camina', 640, 2.6]] })
        for (const e of E) { const u = t - e.a; if (u < 0) continue; const x = -60 + 440 * u; if (!e.h || x < e.h) { if (x < 1700) g.ficha(x, VER - R, R); continue } const [y, q] = cae(u - (e.h + 60) / 440, VER - R, e.L[1]); g.ficha(mix(e.h, e.L[0], va(y, VER + 160, e.L[1] - VER - 160, 'in2')), y, R, pierde(q, 1)) }
        for (const [a, b] of [[-300, 350], [690, 1380]]) g.forma(pRect(a, VER, b - a, 134), 'segundo', { som: [0, -34] })
        for (const x of [350, 460, 580, 690]) g.forma(pRect(x - 11, VER, 22, 100), 'tinta', { lw: 4 })
      })
      g.titular(p.tit, 90, 250, { t0: 3.1, clave: 4.1, s: 122 })
    }) }

  // 5 · la bolsa no se rompe: se descose, siempre en el mismo sitio
  { const X = 470, Y = 1090, PISO = 1500, R = 54, TT = [0.8, 1.6, 2.35, 3.05, 3.7], COS = curva([[110, -330], [215, -170], [262, 0], [262, 170]], 14), fin = V9.punto(COS, 1)
    pieza('x-fuga-costura', 'fuga', { pal: 'rojo', hold: 5.6, que: 'Una bolsa que se descose de a un punto y suelta una ficha por punto', tit: 'Un punto|por *día', dias: ['L', 'M', 'M', 'J', 'V'] }, (g, t, p) => {
      const n = TT.reduce((a, q) => a + va(t, q, 0.16, 'out2'), 0), fl = TT.reduce((a, q) => a + va(t, q + 0.12, 0.4, 'sua'), 0) / 5, e = 1 - 0.13 * fl, sy = u => Y + 410 + (u - 410) * e
      const Z = (u, v) => [X + u * (1 - 0.05 * fl), sy(v)]
      g.piso(PISO)
      g.forma([[-150, -500], [-70, -470], [0, -510], [80, -468], [160, -496], [84, -372], [-84, -372]].map(q => Z(...q)), 'claro', { som: [-20, 0] })
      g.forma(pSuave([[-84, -390], [84, -390], [250, -290], [368, -60], [400, 200], [330, 395], [0, 410], [-330, 395], [-400, 200], [-368, -60], [-250, -290]].map(q => Z(...q)), 8), 'tema', { som: [-54, -30] })
      g.trazo(curva([[-98, -386], [0, -372], [98, -386]].map(q => Z(...q))), { lw: 26, c: 'tinta' })
      const C = COS.map(q => Z(...q)), k0 = 1 - n * 0.115, ab = V9.parcial(C, k0, 1), hilo = (P, o) => { g.trazo(P, { lw: 17, c: 'tinta', ...o }); g.trazo(P, { lw: 8, c: CREMA, ...o }) }
      g.trazo(C, { lw: 5, c: 'tinta' })
      if (n > 0.02) { const w = 13 + n * 9, m = ab.length - 1; g.poli([...ab.map((q, i) => [q[0] - w * sin(i / m * PI) ** 0.6, q[1]]), ...[...ab].reverse().map((q, i) => [q[0] + w * sin((1 - i / m) * PI) ** 0.6, q[1]])], TINTA) }
      for (let i = 0; i < 10; i++) { const k = 0.04 + i * 0.1, q = V9.punto(C, k); if (k < k0 - 0.01) hilo([[q[0] - 32, q[1] + 14], [q[0] + 32, q[1] - 14]]) }
      const F = Z(fin[0], fin[1])
      if (n > 0.02) hilo(curva([[F[0], F[1] - n * 34], [F[0] + 44, F[1] + 10], [F[0] + 20 + n * 5, F[1] + 40 + n * 20], [F[0] + 62, F[1] + 60 + n * 34]], 10), { sem: 2 })
      TT.forEach((a, i) => { const u = t - a; if (u < 0) return; const s = va(u, 0, 0.2, 'out2'), [y, q] = cae(u - 0.16, F[1] - 46, PISO - R), x = mix(F[0] - 4, 190 + i * 150, va(q, 0, 0.8, 'borde')); if (q > 0.9) g.circ(x, y, R, g.P.bg); g.ficha(x, y, R, { ...pierde(q, 0.9), s: mix(0.35, 1, s) }); if (q > 0.5) g.txt(p.dias[i], x, PISO + 84, { s: 70, f: 'n', w: 800 }) })
      g.titular(p.tit, 90, 230, { t0: 1.1, clave: 2.4, s: 150 })
    }) }

  // 6 · la hoja de adelante y la de atrás son la misma hoja
  { const Y = 975, AN = 456, AL = 740
    const hoja = (g, lado, r) => { const s = lado, z = []; for (let i = 0; i <= 14; i++) z.push([(r ? (i % 2 ? 13 : 2) + rnd(i, 4) * 9 : 0) * s, -AL / 2 + AL * i / 14]); g.forma([...z, [AN * s, AL / 2], [AN * s, -AL / 2]], 'papel', { som: [-18 * s, -14], den: 0.2 }) }
    pieza('x-fuga-hoja-hermana', 'fuga', { pal: 'verde', hold: 5.8, que: 'Se arranca una hoja del cuaderno y la hermana, con tres leads, se cae sola', a: 'Se fue.', b: 'Y con él, la *hoja', setter: 'Mati', leads: ['Caro', 'Leo', 'Nati'] }, (g, t, p) => {
      const a = va(t, 0.75, 0.5, 'in2'), fl = va(paso(t, 12), 2.05, 0.3, 'out2'), u = max(0, t - 2.75), [dy, q] = cae(u, 0, 430), k = cl(u / sqrt(430 / 1900))
      g.forma(pRect(540 - AN - 30, Y - AL / 2 - 26, AN * 2 + 60, AL + 52), 'tema', { som: [-24, -20] })
      for (const s of [-1, 1]) for (let i = 2; i >= 0; i--) g.forma(pRect(s < 0 ? 540 - AN - i * 7 : 540 + i * 7, Y - AL / 2 + i * 5, AN, AL), 'segundo', { lw: 4.5, som: i ? null : [-22 * s, 0], den: 0.18 })
      for (let i = 0; i < 6; i++) g.trazo([[540, Y - 300 + i * 112], [540, Y - 256 + i * 112]], { lw: 9, c: 'tema' })
      if (t > 0.75) g.forma([[526, Y - AL / 2], ...Array.from({ length: 15 }, (_, i) => [514 - (i % 2 ? 12 : 0) - rnd(i, 4) * 9, Y - AL / 2 + AL * i / 14]), [540, Y + AL / 2], [540, Y - AL / 2]], 'papel', { lw: 4.5 })
      if (a < 1) g.dib(540 - a * 900, Y - a * 240, { r: -a * 0.42 }, () => { hoja(g, -1, t > 0.75); g.setter(-AN / 2, -90, 190); g.txt(p.setter, -AN / 2, 80, { s: 96, f: 'k', w: 700, c: TINTA }) })
      g.dib(mix(540, 470, k), Y + dy + fl * 12, { r: fl * 0.035 + k * 0.13 }, () => { hoja(g, 1, false); p.leads.forEach((n, i) => { const y = -220 + i * 214; g.ficha(100, y, 58, vida(q, { llega: 0.25 + i * 0.3, espera: 0.6, fin: 'pierde' })); g.txt(n, 186, y, { s: g.entra(n, 240, 92), f: 'n', w: 700, a: 'i', c: TINTA }) }) })
      g.titular(p.a, 90, 230, { t0: 1.05, s: 120 }); g.titular(p.b, 90, 380, { t0: 3.5, clave: 4.1, s: 120, lin: 1 })
    }) }

  // 7 · llueve en todo el techo y el charco es uno solo
  { const X = 756, PISO = 1560, R = 36, yC = x => x < X ? mix(500, 548, cl((x + 60) / (X - 50))) : mix(548, 512, (x - X) / 310)
    const F = Array.from({ length: 40 }, (_, i) => { const x = 40 + rnd(i, 12) * 1000, a = -4.6 + i * 0.245, r = abs(x - X) / 560; return { x, a, r, fin: a + 0.6 + r + sqrt((PISO - 620) / 1900) } }).sort((a, b) => a.fin - b.fin), P = pila(40, X, PISO, R, 0.85)
    pieza('x-fuga-canaleta', 'fuga', { pal: 'rojo', hold: 5.4, que: 'Llueven fichas en todo el techo y siempre caen por la misma unión de la canaleta', tit: 'Siempre en|el mismo|*lugar' }, (g, t, p) => {
      g.piso(PISO)
      g.forma([[-60, -60], [1140, -60], [1140, 480], [-60, 480]], 'tema', { sin: true }); for (let f = 0; f < 5; f++) { const q = [], y = 60 + f * 104; for (let i = -1; i < 10; i++) for (let j = 0; j <= 6; j++) q.push([i * 124 + (f % 2) * 62 + 62 - cos(j / 6 * PI) * 62, y + sin(j / 6 * PI) * 44]); g.trazo(q, { lw: 6, c: 'tinta', sem: f }) }
      const cayendo = []
      F.forEach((f, i) => { let u = t - f.a; if (u < 0) return; if (u < 0.6) return g.ficha(f.x, mix(-60, yC(f.x) - 14, (u / 0.6) ** 1.6), R); u -= 0.6; if (u < f.r) { const x = mix(f.x, X, u / f.r); return g.ficha(x, yC(x) - 14, R) } cayendo.push([i, u - f.r]) })
      g.forma([[-60, 496], [X - 48, 544], [X - 48, 618], [-60, 570]], 'claro', { som: [0, -26] }); g.forma([[X + 48, 544], [1140, 506], [1140, 580], [X + 48, 618]], 'claro', { som: [0, -26] })
      for (const x of [X - 66, X + 66]) g.forma(pRect(x - 18, 528, 36, 104), 'oscuro', { lw: 5 })
      cayendo.forEach(([i, u]) => { const [x, y1] = P[i], [y, q] = cae(u, 534, y1); g.ficha(mix(X, x, va(y, y1 - 260, 260, 'in2')), y, R, pierde(q, 0.8)) })
      g.titular(p.tit, 80, 850, { t0: 1.5, clave: 2.7, s: 136, an: 590 })
    }) }

  // 8 · treinta en orden; cada motivo se lleva una tanda y los huecos no se corren
  { const VIVAS = [6, 13, 17, 25], ord = Array.from({ length: 30 }, (_, i) => i).filter(i => !VIVAS.includes(i)).sort((a, b) => rnd(a, 6) - rnd(b, 6)), TT = [0.75, 2.15, 3.45], tanda = i => { const j = ord.indexOf(i); return j < 0 ? -1 : j < 11 ? 0 : j < 19 ? 1 : 2 }, B = Array.from({ length: 30 }, (_, i) => tanda(i))
    pieza('x-fuga-motivos', 'fuga', { pal: 'rojo-plano', hold: 5.6, que: 'Treinta fichas se vacían por tandas, cada una con su motivo; quedan cuatro', m: ['de *noche', 'sin *respuesta', 'sin *seguimiento'] }, (g, t, p) => {
      for (let i = 0; i < 30; i++) { const b = B[i], x = 160 + (i % 5) * 190, y = 590 + floor(i / 5) * 184; g.ficha(x, y, 70, b < 0 ? {} : vida(t, { llega: TT[b] + 0.2 + ((i % 5) * 0.06 + floor(i / 5) * 0.05), espera: 0.4, fin: 'pierde' })) }
      p.m.forEach((s, i) => { if (t < (TT[i + 1] ?? 99)) g.titular(s, 90, 300, { t0: TT[i], clave: TT[i] + 0.12, s: 136, lin: 1, tf: i < 2 ? TT[i + 1] - 0.36 : undefined }) })
    }) }

  // 9 · arriba de la línea, tres. Abajo no se termina
  { const LIN = 1210, F = []; for (let f = 0; f < 13; f++) for (let c = -1; c < 9; c++) F.push([72 + c * 132 + (f % 2) * 66, LIN + 440 + f * 118])
    pieza('x-fuga-subsuelo', 'fuga', { pal: 'rojo-plano', hold: 5.2, que: 'Tres atendidas sobre una línea; la cámara baja y debajo está lleno', a: 'Las que|contaste', b: 'Las *otras' }, (g, t, p) => {
      g.camara([[0, 540, 630, 1], [1.4, 540, 2080, 1, 1.9, 'viaje']], () => {
        g.trazo([[-40, LIN], [1120, LIN]], { lw: 11 })
        for (let i = 0; i < 3; i++) g.ficha(270 + i * 270, LIN - 112, 104, vida(t, { llega: -0.4, espera: 0.55 + i * 0.22 }))
        F.forEach(([x, y], i) => { const v = i === 34 ? { e: 'espera', k: cl(0.4 + t * 0.13) } : { e: 'perdida' }; g.ficha(x, y, 54, v.k >= 0.99 ? { e: 'perdida' } : v) })
        g.titular(p.a, 90, 210, { t0: -1, quieto: true, s: 170 }); g.titular(p.b, 90, LIN + 210, { t0: 2.5, clave: 3.1, s: 180 })
      })
    }) }

  // 10 · el que se fue arrancó la hoja; la de abajo quedó marcada
  { const X = 540, Y = 1010, AN = 860, AL = 1010, ZZ = []; for (let i = 0; i <= 30; i++) ZZ.push([i % 2 ? 372 : -372, -410 + i * 27.5])
    pieza('x-fuga-frotado', 'fuga', { pal: 'verde-mesa', hold: 6.2, que: 'Un lápiz acostado sombrea la hoja y aparecen los nombres que se arrancaron', nom: ['Caro', 'Leo', 'Nati'], tit: 'Siguen *acá' }, (g, t, p) => {
      const k = va(t, 0.95, 2.9, 'sua'), s = va(t, 0.25, 0.6, 'in2')
      g.camara([[0, 540, 960, 1]], () => {
        g.documento(X, Y, AN, AL, { r: -1.5, sem: 2, dentro: () => { g.con('tiza', () => g.trazo(ZZ, { k: max(0.0001, k), lw: 74, c: '#454b47' })); p.nom.forEach((n, i) => g.txt(n, -20 + (i % 2) * 60, -268 + i * 268, { s: g.entra(n, 640, 250, { f: 'h', w: 700 }), f: 'h', w: 700, c: CREMA, r: -0.05 })) } })
        if (s < 1) g.pliego(X + s * 260, Y - s * 1700, AN, AL, { r: -1.5 + s * 16, sem: 5 })
        const q = V9.punto(ZZ, k), sale = va(t, 3.95, 0.5, 'in2'), a = -1.5 * PI / 180, x = X + q[0] * cos(a) - q[1] * sin(a), y = Y + q[0] * sin(a) + q[1] * cos(a), e = va(t, 0.65, 0.35, 'out')
        if (t > 0.65 && sale < 1) g.con('cartulina', () => g.objeto('lapiz', x + 266 + sale * 700 + (1 - e) * 500, y + 96 + sale * 500, { s: 560, r: 20 }))
      }, { acerca: 0.006 })
      g.titular(p.tit, 90, 270, { t0: 4.05, clave: 4.4, s: 150, lin: 1 })
    }) }

  // 11 · el escenario en corte: adelante conversan, atrás se abre el piso
  { const PISO = 1200, SUB = 1800, XS = [150, 302, 454, 610], TC = [1.2, 2.3, 3.05], M = 68, TL = sqrt((SUB - PISO) / 1900), PELO = [['rodete', 'papel'], ['corto', 'segundo'], ['rulos', 'papel'], ['largo', 'papel']]
    pieza('x-fuga-trampa', 'fuga', { pal: 'verde-teatro', hold: 5.6, que: 'Una fila frente al setter: se abre una trampa debajo del último y nadie se da vuelta', tit: 'Se caen los|de *atrás', cartel: 'Setter' }, (g, t, p) => {
      // arranca pegada a la charla del mostrador; con la primera trampa baja y se ve el subsuelo
      g.camara([[0, 700, 940, 1.22], [0.7, 540, 960, 1, 1.1]], () => {
      g.con('cartulina', () => { g.forma(pRect(-100, PISO, 1280, 900), 'oscuro', { sombra: false, fija: true }); g.forma(pRect(-100, SUB, 1280, 300), 'segundo', { fija: true }) })
      const o = { s: 440, tx: p.cartel }, Y = PISO - 246
      g.objeto('mostrador', 866, Y, { ...o, capa: 'atras' }); g.recorta(c => c.rect(-100, 0, 1300, PISO - 64), () => g.figura(880, PISO + 14, 455, { rol: 'setter', mira: -1, pose: 'habla' })); g.objeto('mostrador', 866, Y, { ...o, capa: 'delante' })
      for (let i = 0; i < 4; i++) { const tc = TC[i] ?? 99, u = t - tc, [y] = cae(u, PISO + 8, SUB + 26), q = t - tc - TL; g.figura(XS[i], y, 560, { pelo: PELO[i][0], ropa: PELO[i][1], ficha: vida(q, { llega: 0.3, espera: 0.9, fin: 'pierde' }), hace: i === 3 ? [[0, 'ofrece'], [1.6, 'espera'], [2.5, 'ofrece']] : [[0, 'espera'], [tc, 'hombros'], [tc + TL, 'cansado']] }) }
      g.con('cartulina', () => { const B = [-100, ...XS.slice(0, 3).flatMap(x => [x - M, x + M]), 1180]; for (let i = 0; i < 8; i += 2) g.forma(pRect(B[i], PISO, B[i + 1] - B[i], 44), 'segundo', { fija: true, sem: i })
        TC.forEach((tc, i) => { const k = va(paso(t, 24), tc - 0.06, 0.2, 'in2'); g.dib(XS[i] - M + 4, PISO + 2, { r: k * PI * 0.5 }, () => g.forma(pRect(0, 0, M * 2 - 8, 38), 'claro', { sem: i + 20 })) }) })
      })
      g.telon({ an: 62 }); g.titular(p.tit, 110, 300, { t0: 3.4, clave: 4, s: 128, an: 860 })
    }) }

  // 12 · adelante, una conversación. Por el fondo se van todas las demás
  { const V = [182, 540, 898], arco = x => [...pElipse(x, 610, 166, 74, 18, PI, 2 * PI), [x + 166, 1012], [x - 166, 1012]], N = 8, PELO = ['largo', 'corto', 'rodete', 'rulos']
    pieza('x-fuga-foro', 'fuga', { pal: 'rojo-teatro', hold: 5.4, que: 'El setter atiende a una; por detrás del decorado las otras cruzan hacia la salida', tit: 'Mientras|atiende a *una' }, (g, t, p) => {
      g.con('cartulina', () => { g.forma(pRect(-40, 510, 1160, 640), 'papel', { sin: true, sombra: false, fija: true })
        // las del fondo pasan enteras por arriba de las cabezas de adelante: se tiene que ver cómo se les vacía la ficha
        for (let i = 0; i < N; i++) { const a = -2.6 + i * 1.02, q = 'oscuro'; if (t > a && t < a + 3.3) g.figura(-180, 1250, 680, { ropa: q, pantalon: q, piel: q, tonoPelo: q, pelo: PELO[i % 4], curva: 'lin', ficha: vida(t, { llega: a + 0.7, espera: 1.35, fin: 'pierde' }), hace: [[a, 'camina', 1450, 3.2]] }) }
        g.calada(pRect(-60, 490, 1200, 1100), V.map(arco), 'claro', { fija: true }) })
      g.tablas(1500)
      g.figura(236, 1670, 640, { rol: 'lead', pose: 'habla', ropa: 'papel' }); g.figura(852, 1670, 640, { rol: 'setter', mira: -1, hace: [[0, 'habla2'], [0.9, 'habla'], [2.2, 'escribe2'], [2.9, 'habla']] })
      g.con('cartulina', () => g.objeto('escritorio', 545, 1572, { s: 380 }))
      g.titular(p.tit, 90, 220, { t0: 1.7, clave: 2.7, s: 124 })
    }) }

  // 13 · un tren en fuga, con una persona en cada ventanilla, y el andén vacío
  { const VX = 190, VY = 720, BX = 1010, BY = 1000, AL = 740, P = (z, h = 0, w = 0) => [VX + (BX + w) / z, VY + (BY - h) / z], N = 6, LA = 1, quad = (a, b, h0, h1) => [P(a, h0), P(b, h0), P(b, h1), P(a, h1)], disco = (z, h, rz, rh) => Array.from({ length: 22 }, (_, i) => P(z + cos(i / 11 * PI) * rz, h + sin(i / 11 * PI) * rh))
    pieza('x-fuga-tren', 'fuga', { pal: 'noche', hold: 5.6, que: 'Un tren de tiza con una ficha por ventanilla pasa una estación vacía sin frenar', tit: 'Nadie le hizo *seña', cartel: 'Setter' }, (g, t, p) => {
      const cab = 1.5 + 2.5 * t + 0.12 * max(0, t - 1.8) ** 2.2, Z0 = 0.62
      for (const w of [0, 330]) g.trazo([P(0.6, 0, w), P(40, 0, w)], { lw: 7 })
      for (let i = 0; i < N; i++) { const b = cab - i * (LA + 0.07), a = b - LA; if (b <= Z0 + 0.05) continue; const z = max(a, Z0), lw = cl(11 / z, 3, 10)
        if (i === N - 1 && a > Z0) { const r = [P(a, 60), P(a, 60, 330), P(a, AL, 330), P(a, AL)]; g.forma(r, 'papel', { lw, sem: 40 }); const [x, y] = P(a, 480, 165); g.ficha(x, y, max(19, 92 / a)) }
        g.forma(quad(z, b, 60, AL), 'papel', { lw, sem: i }); if (z < 5) g.trazo([P(z, 190), P(b, 190)], { lw: lw * 0.7 })
        for (let j = 0; j < 3; j++) { const m = a + LA * (j + 0.5) / 3; if (m - 0.13 < Z0) continue; g.poli(quad(m - 0.135, m + 0.135, 330, 640), alfa(V9.TIZA, 0.2)); g.poli(disco(m, 480, 0.1, 100), V9.MAIZ) } }
      const an = (z, w, h) => P(z, h, w); g.forma([an(0.7, -130, 70), an(30, -130, 70), an(30, -900, 70), an(0.7, -1500, 70)], 'papel', { lw: 9 })
      const x = 280, y = 1640; g.trazo([[x, y], [x, y - 300]], { lw: 16 }); g.forma(pRect(x - 220, y - 490, 440, 190), 'papel', { lw: 11 }); g.txt(p.cartel, x, y - 392, { s: g.entra(p.cartel, 370, 140), f: 'n', w: 800 }); g.setter(x + 360, y - 124, 260, { vacio: true })
      g.titular(p.tit, 90, 230, { t0: 2.9, clave: 3.9 })
    }) }

  // 14 · una sola pasada de borrador, justo sobre el renglón del domingo
  { const Y = i => 596 + i * 150, X = j => 296 + j * 138, y0 = Y(6) - 104, AL = 196
    pieza('x-fuga-pasada', 'fuga', { pal: 'noche', hold: 5, que: 'Una semana de fichas en el pizarrón; el borrador pasa sobre el domingo', tit: 'Se te borró|el *domingo', dias: ['L', 'M', 'M', 'J', 'V', 'S', 'D'] }, (g, t, p) => {
      const k = va(t, 1.35, 1.15, 'trayecto'), ex = mix(-160, 1260, k), ey = Y(6) + sin(k * 9) * 9
      p.dias.forEach((d, i) => { g.txt(d, 132, Y(i), { s: 92, f: 'n', w: 800 }); for (let j = 0; j < 6; j++) if (t > (i * 6 + j) * 0.018 - 0.4) g.ficha(X(j), Y(i), 52) })
      if (k > 0) g.recorta(c => c.rect(-60, y0, ex + 60, AL), () => { g.rect(-60, y0, 1200, AL, 0, g.P.bg); for (let i = 0; i < 16; i++) g.rect(-60, y0 + i * 12.6 + rnd(i, 2) * 5, 1200, 3 + rnd(i, 3) * 8, 0, alfa(V9.TIZA, 0.03 + 0.07 * rnd(i, 4))); g.txt(p.dias[6], 142, Y(6), { s: 92, f: 'n', w: 800, o: 0.16 }); for (let j = 0; j < 6; j++) for (const [d, o] of [[0, 0.13], [14, 0.08], [34, 0.05]]) g.elip(X(j) + d, Y(6), 54 + d * 0.5, 50, alfa(V9.MAIZ, o)) })
      if (k > 0 && k < 1) g.con('cartulina', () => g.dib(ex, ey, { r: 0.05 + sin(k * 14) * 0.03 }, () => { g.forma(V9.pRedondo(-74, -122, 116, 244, 14), V9.TIZA); g.forma(V9.pRedondo(-30, -122, 96, 244, 14), '#8c5a35', { som: [-14, -14] }) }))
      g.titular(p.tit, 90, 230, { t0: 2.75, clave: 3.4, s: 128 })
    }) }

  // 15 · la primera deja una muesca y desde ahí caen todas
  { const Y = 1255, X = 560, R = 44, VEL = 500, W = [0, 40, 64, 86, 106, 124, 140, 154], D = [560, 455, 665, 350, 770, 245, 875], F = Array.from({ length: 8 }, (_, i) => { const a = -0.75 + i * 0.55; return { a, tc: a + (X - W[max(0, i - 1)] * 0.6 + 60) / VEL } })
    pieza('x-fuga-desgaste', 'fuga', { pal: 'noche', sobre: true, hold: 5.2, que: 'Una línea de tiza en el pecho se gasta siempre en el mismo punto', tit: 'se cae por acá' }, (g, t, p) => {
      const w = F.reduce((s, f, i) => i ? s + (W[i] - W[i - 1]) * va(t, f.tc, 0.1) : s, 0), b = min(34, w * 0.5), tf = 4.95
      // sombra propia: la tiza también se tiene que leer sobre un plano claro
      const raya = o => { if (w < 1) return g.trazo([[-20, Y], [1100, Y]], { lw: 17, ...o }); g.trazo([[-20, Y], [X - w - 60, Y], [X - w - 14, Y + b * 0.3], [X - w, Y + b]], { lw: 17, tf, ...o }); g.trazo([[X + w, Y + b], [X + w + 14, Y + b * 0.3], [X + w + 60, Y], [1100, Y]], { lw: 17, tf, ...o }) }, letra = o => g.tiza(p.tit, 540, 236, { t0: 1.6, s: 176, cada: 0.055, tf, ...o })
      g.en(4, 7, { o: 0.6 }, () => { raya({ c: '#0c0f0d' }); letra({ c: '#0c0f0d' }) }); raya()
      F.forEach((f, i) => { const u = t - f.a; if (u < 0) return; const x = -60 + VEL * u; if (!i || t < f.tc) return g.ficha(x, Y - R - 8, R); const v = t - f.tc, [y, q] = cae(v, Y - R - 8, 1540); g.ficha(mix(X - W[i - 1] * 0.6, D[i - 1], va(v, 0.1, 0.55, 'sua')), y, R, pierde(q, 0.6)); for (let j = 0; j < 6; j++) if (v < 0.5) g.circ(X + (rnd(j, i) - 0.5) * 2 * (w + 90 * v), Y + 20 + rnd(j, i + 9) * 60 * v * 4 + 900 * v * v, 3 + rnd(j, i + 5) * 6, alfa(V9.TIZA, 1 - v * 2)) })
      letra()
    }) }

  // 16 · tenerlos en la mano no es tenerlos
  { const DE = [[448, 1318, -22, 176], [508, 1290, -7, 208], [570, 1290, 8, 200], [628, 1316, 24, 164]], F = [[478, 1176, 0, 300], [606, 1186, 2, 790], [541, 1130, 1, 205], [662, 1300, 3, 885], [418, 1340, 0, 110]], TT = [1.2, 1.6, 2, 2.4, 2.8]
    pieza('x-fuga-dedos', 'fuga', { pal: 'rojo', sobre: true, hold: 4.8, que: 'Una palma llena de fichas abre los dedos de a una pose y se le cuelan', a: 'los tenés', b: 'no alcanza' }, (g, t, p) => {
      const k = TT.reduce((s, q) => s + (t >= q ? 0.2 : 0), 0), fuera = t >= 4.6
      F.forEach(([x, y, , dest], i) => { const u = t - TT[i] - 0.1; if (u < 0 || fuera) return; const [Y, q] = cae(u, y, 1536); g.ficha(mix(x, dest, va(u, 0, 0.6, 'sua')), Y, 44, pierde(q, 0.6)) })
      g.recorte(540, 1400, { t0: 0, modo: 'larga', tf: 4.6 }, () => {
        const T = V9.pCapsula, G = PI / 180, dedo = ([x, y, a, l], s = 1) => { const r = a * mix(0.12, 1.25, k) * G; g.forma(T([x - 540, y - 1400 + 40], [x - 540 + sin(r) * l * s, y - 1400 - cos(r) * l * s], 33, 27), 'segundo', { lw: 4 }) }
        g.forma(pRect(-104, 96, 208, 130), 'tema', { som: [-20, 0] }); g.forma(pRect(-116, 78, 232, 46), 'papel')
        DE.forEach(d => dedo(d)); dedo([462, 1440, mix(-34, -52, k), 172]); g.forma(pSuave([[-122, -90], [0, -118], [122, -88], [118, 20], [88, 96], [-88, 96], [-122, 20]], 6), 'segundo', { som: [-16, -12], den: 0.2 })
        F.forEach(([x, y], i) => { if (t < TT[i] + 0.1) g.ficha(x - 540, y - 1400, 44) }); g.ficha(4, -14, 50)
      })
      g.tira(p.a, 540, 232, { t0: 0.35, tf: 1.2, s: 118 }); g.tira(p.b, 540, 232, { t0: 2.95, tf: 4.6, s: 118, tono: 'tema' })
    }) }

  // 17 · se abre la bolsa y el paso no cambia
  { const PISO = 1560, R = 46, VEL = 440, TA = 1.66, P = pila(7, 610, PISO, R, 0.7), X0 = -190
    pieza('x-fuga-bolsa-papel', 'fuga', { pal: 'rojo', sobre: true, hold: 5, que: 'Una bolsa cruza el pecho, se le abre el fondo y sigue de largo vacía', a: 'y vos seguís', b: 'caminando' }, (g, t, p) => {
      const x = X0 + VEL * t, bo = abs(sin(t * 6.4)) * -16, k = va(paso(t, 12), TA, 0.25, 'out2'), y = 1262 + bo, tf = 4.8
      const giro = sin(t * 6.4) * 0.035
      if (x < 1330 && k > 0) g.con('cartulina', () => g.dib(x, y, { r: giro }, () => { // el fondo se parte al medio y las dos solapas quedan colgando
        const f = sin(t * 8) * 8, h = 118 * k; for (const s of [-1, 1]) g.forma([[s * 146, 158], [s * 4, 158], [s * 34 + f, 158 + h], [s * 196 + f, 158 + h * 0.86]], 'papel', { som: [0, -30], den: 0.4, sem: s + 3 }) }))
      if (t < tf) P.forEach(([px, py], i) => { const u = t - TA - 0.04 - i * 0.05; if (u < 0) return; const [Y, q] = cae(u, 1376, py), x0 = X0 + VEL * (t - i * 0.02 - 0.35 * u) + (i % 3 - 1) * 84; g.ficha(q < 0 ? x0 : mix(X0 + VEL * (t - q - i * 0.02 - 0.35 * (u - q)) + (i % 3 - 1) * 84, px, va(q, 0, 0.35, 'borde')), Y, R, pierde(q, 0.9)) })
      if (x < 1330) g.con('cartulina', () => g.dib(x, y, { r: giro }, () => {
        for (const s of [14, 0]) g.trazo(curva([[-70 + s, -160], [-60 + s, -214], [60 + s, -214], [70 + s, -160]], 8), { lw: 11, c: 'oscuro' })
        if (t < TA + 0.12) for (let i = 0; i < 3; i++) g.ficha(-84 + i * 84, -168 - (i % 2) * 14, R)
        const z = Array.from({ length: 13 }, (_, i) => [-150 + i * 25, -160 + (i % 2) * 18]); g.forma([...z, [146, 170], [-146, 170]], 'segundo', { som: [-34, 0], den: 0.22 }); g.forma(pRect(-148, -40, 296, 96), 'tema') }))
      g.tira(p.a, 540, 232, { t0: 2.35, tf: 3.2, s: 112 }); g.tira(p.b, 540, 232, { t0: 3.2, tf, s: 112, tono: 'tema' })
    }) }

  // 18 · la hoja se corre un dedo
  { const F = [[-270, -88], [0, -88], [270, -88], [-135, 88], [135, 88]]
    pieza('x-fuga-calado', 'fuga', { pal: 'rojo', sobre: true, hold: 4.8, que: 'Una hoja calada muestra cinco fichas; se corre un dedo y ya no hay nada', a: 'están ahí', b: 'estaban ahí' }, (g, t, p) => {
      const tf = 4.6, c = t >= 2.35 ? min(1, (floor((t - 2.35) * 12) + 1) / 3) : 0, X = 474, Y = 1310, q = V9.pose(t, 0, 'larga', tf)
      if (q && t < 2.7) F.forEach(([x, y], i) => { const k = va(t, 0.5 + i * 0.13, 0.28, 'out2'); if (k > 0) g.recorta(z => z.rect(X - 460, Y - 190, 920 + 135 * c, 380), () => g.ficha(X + x, Y + y + (1 - k) * 140, 60, { sombra: false })) })
      if (q) g.dib(X + 135 * c, Y, { s: q.s, r: q.r }, () => { g.calada(pRect(-462, -196, 924, 392), F.map(([x, y]) => pElipse(x, y, 67, 67, 30)), 'papel', { sem: 3 }); g.forma(pRect(-462, -196, 924, 30), 'tema', { sombra: false }) })
      g.tira(p.a, 540, 232, { t0: 1.3, tf: 2.35, s: 118 }); g.tira(p.b, 540, 232, { t0: 2.75, tf, s: 118, tono: 'tema' })
    }) }

  // 19 · tres fichas, tres palabras, el mismo borde
  { const A = [60, 1150], B = [730, 1390], R = 50, TT = [0.15, 1.35, 2.55], D = [985, 875, 775], an = Math.atan2(B[1] - A[1], B[0] - A[0]), LAR = 712, DUR = sqrt(LAR / 760)
    pieza('x-fuga-pendiente', 'fuga', { pal: 'rojo', sobre: true, hold: 4.9, que: 'Tres fichas ruedan por una cartulina en bajada y cada una suelta su palabra en el borde', m: ['tarde', 'mal', 'nunca'] }, (g, t, p) => {
      const tf = 4.7; g.recorte(395, 1330, { t0: 0, modo: 'seca', tf }, () => g.forma([[A[0] - 395, A[1] - 1330], [B[0] - 395, B[1] - 1330], [B[0] - 395, 210], [A[0] - 395, 210]], 'tema', { som: [0, -34] }))
      if (t < tf) TT.forEach((a, i) => { const u = t - a; if (u < 0) return; const s = 760 * min(u, DUR) ** 2, x = A[0] + cos(an) * s + sin(an) * R, y = A[1] + sin(an) * s - cos(an) * R; if (u < DUR) return g.ficha(x, y, R); const v = u - DUR, [Y, q] = cae(v, y, 1540 - R); g.ficha(mix(x, D[i], va(v, 0, 0.5, 'out2')), Y, R, pierde(q, 0.6)) })
      p.m.forEach((s, i) => g.tira(s, 540, 232, { t0: TT[i] + DUR - 0.22, tf: TT[i + 1] ? TT[i + 1] + DUR - 0.22 : tf, s: 128, tono: ['segundo', 'papel', 'tema'][i] }))
    }) }

  // 20 · dos adentro, tres afuera
  { const X0 = 222, X1 = 858, Y0 = 1124, PISO = 1492, R = 52, TB = 2.35, AN = (X1 - X0) / 4, VID = i => X0 + AN * (i + 0.5)
    // [entra, salta al alféizar, dónde queda]; sin salto = espera del otro lado del vidrio
    const F = [[-0.55, 0.5, 206], [0, 1.1, 324], [0.75, 0, VID(1)], [1.1, 0, VID(2)], [1.45, 0, VID(3)]]
    pieza('x-fuga-guillotina', 'fuga', { pal: 'rojo', sobre: true, hold: 5, que: 'Una ventana de guillotina baja en seco: dos fichas pasaron, tres quedan del otro lado del vidrio', tit: 'cerraste a las 18' }, (g, t, p) => {
      const tf = 4.8, k = va(t, TB, 0.15, 'in2'), g1 = golpe(t, TB + 0.15) * 7; if (t >= tf) return
      // la hoja: cuatro vidrios con su marco de papel
      const hoja = (y, h, tn, sem) => { g.rect(X0, y, X1 - X0, h, 0, 'rgba(243,235,216,.16)'); g.calada(pRect(X0 - 6, y, X1 - X0 + 12, h), [0, 1, 2, 3].map(i => pRect(X0 + AN * i + 13, y + 24, AN - 26, h - 48)), tn, { sem }) }
      g.con('cartulina', () => {
        g.forma(pRect(X0 - 6, Y0, X1 - X0 + 12, PISO - Y0), 'oscuro', { sombra: false })
        g.recorta(c => c.rect(X0, Y0, X1 - X0, PISO - Y0), () => F.forEach(([a, s, x1], i) => { const u = t - a; if (u < 0 || (s && t >= s)) return; const x = mix(X1 + 80, s ? VID(i) : x1, va(u, 0, 0.95, 'borde')); g.ficha(x, PISO - R - 26 - (s ? 0 : golpe(t, TB + 0.15, 0.24) * 22), R, s ? {} : vida(t, { llega: TB + 0.45 + i * 0.12, espera: 1, fin: 'pierde' })) }))
        hoja(Y0, 190, 'segundo', 4); hoja(mix(Y0 + 6, PISO - 192, k) + g1, 192, 'papel', 2)
        for (const s of [X0 - 46, X1]) g.forma(pRect(s, Y0 - 20, 46, PISO - Y0 + 20), 'tema', { som: [-12, 0] })
        g.forma(pRect(X0 - 76, Y0 - 50 + g1 * 0.4, X1 - X0 + 152, 52), 'tema', { som: [0, -14] })
        g.forma([[X0 - 60, PISO], [X1 + 60, PISO], [X1 + 104, PISO + 50], [X0 - 104, PISO + 50]], 'segundo'); g.forma(pRect(X0 - 104, PISO + 48, X1 - X0 + 208, 34), 'tema')
        F.forEach(([, s, x1], i) => { if (!s || t < s) return; const u = va(t, s, 0.4, 'lin'); g.ficha(mix(VID(i), x1, u), PISO - R - 26 + 58 * u - 96 * sin(u * PI), mix(R, 58, u), { e: t > s + 0.75 ? 'atendida' : 'llena' }) })
      })
      g.tira(p.tit, 540, 232, { t0: TB + 0.25, tf, s: 112 })
    }) }
}
