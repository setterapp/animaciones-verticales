// Familia 17 · Máquinas que se explican: un aparato, una causa y un efecto a la vista
{ const { pieza, familia, nuevo, va, mix, cl, rnd, vida, paso, pose, curva, punto, pRect, pRedondo, pElipse, pCapsula, pSuave, TINTA, CREMA } = V9, { abs, sin, cos, min, max, floor, round, sqrt, hypot, asin, atan2, exp, PI } = Math, TAU = PI * 2, F = 'maquina'
  familia(F, 'Máquinas que se explican', 'Aparatos de feria, de cocina y de taller: un solo gesto, y en el gesto está la explicación.')

  const golpe = (t, s, d = 0.16) => t > s && t < s + d ? sin((t - s) / d * PI) : 0
  const ondas = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(mix(a, b, i / n), i / n))
  // rayitas de sonido alrededor de un punto, mientras dura
  const suena = (g, t, t0, x, y, r, d = 0.34, a0 = -2.5, a1 = -0.64, n = 5) => { if (t < t0 || t > t0 + d) return; const k = paso(t - t0, 12) / d; for (let i = 0; i < n; i++) { const a = mix(a0, a1, i / (n - 1)), q = r + 26 * k; g.trazo([[x + cos(a) * q, y + sin(a) * q], [x + cos(a) * (q + 44), y + sin(a) * (q + 44)]], { lw: 8 }) } }
  const agua = g => V9.col(g.P.bg, g.P.ac, 0.36)

  // ── 1 · reacción en cadena: el reel cae, empuja al lead, suena el timbre y caen los pasos. Falta uno y el último queda de pie
  { const Y = 1545, H = 215, A = 80, PIV = [410, 560, 710], SEP = 150, r = 46
    // ángulo en que una ficha de dominó se apoya en la siguiente, que está inclinada th
    const apoya = th => { for (let a = 0; a < 1.58; a += 0.008) for (let i = 0; i <= 24; i++) { const s = H * i / 24, x = SEP - A * cos(th) + s * sin(th), y = A * sin(th) + s * cos(th), l = x * sin(a) + y * cos(a); if (l >= 0 && l <= H && x * cos(a) - y * sin(a) < 0) return max(0, a - 0.008) } return PI / 2 }
    const TB = ondas(0, PI / 2, 60, apoya), ap = th => { const f = cl(th / (PI / 2)) * 59.999, i = floor(f); return mix(TB[i], TB[i + 1], f - i) }, C0 = TB[0], TD = 2.85
    const dom = t => { const u = t - TD, q = v => v * (0.45 + 0.55 * v); if (u < 0.24) return [C0 * q(cl(u / 0.24)), 0, 0]; if (u < 0.44) { const b = C0 * q((u - 0.24) / 0.2); return [ap(b), b, 0] } const c = PI / 2 * q(cl((u - 0.44) / 0.42)), b = ap(c); return [ap(b), b, c] }
    const J = curva([[300, 1152], [214, 1186], [138, 1278], [107, 1390], [142, 1470], [210, 1499], [284, 1499]], 14), ram = x => mix(1120, 1200, (640 - x) / 340)
    const lead = t => t < 0.64 ? [395, 754] : t < 0.873 ? [395 + (t - 0.64) * 1050, 754] : t < 1.133 ? (u => [mix(640, 850, u), 754 + 102 * u * u])((t - 0.873) / 0.26) : t < 1.883 ? (u => [mix(850, 540, u / 0.75), 856 - 655 * u + 1300 * u * u])(t - 1.133) : t < 2.3 ? (u => { const x = 540 - 172 * u - 68 * u * u; return [x, ram(x) - r] })((t - 1.883) / 0.417) : t < TD ? punto(J, (u => u * (0.7 + 0.3 * u))((t - 2.3) / 0.55)) : [284 - 22 * va(t, TD, 0.3), 1499]
    pieza('x-maqu-reaccion', F, { pal: 'rojo', hold: 6.4, que: 'Una reacción en cadena: cae el reel, suena el timbre, caen los pasos; falta uno y el último queda esperando el golpe', tit: 'Falta una *pieza', pasos: ['entra', 'contesta', 'pregunta', 'agenda'], falta: 'seguimiento' }, (g, t, p) => {
      const th = dom(t), re = PI / 2 * cl((t - 0.25) / 0.6) ** 2, [fx, fy] = lead(t)
      const ficha = (x, a, tx, tono) => g.dib(x, Y, { r: a }, () => { g.forma(pRect(-A, -H, A, H), tono, { som: [-16, 0], sem: x }); g.en(-A / 2, -H / 2, { r: -PI / 2 }, () => g.txt(tx, 0, 0, { f: 'n', w: 800, s: g.entra(tx, H - 32, 62), c: tono === 'tema' ? CREMA : TINTA })) })
      const estante = (x0, x1, y) => { for (const x of [x0 + 60, x1 - 60]) g.forma([[x - 16, y + 30], [x + 16, y + 30], [x + 16, y + 90], [x - 2, y + 90]], 'claro', { lw: 5 }); g.forma(pRect(x0, y, x1 - x0, 34), 'tema', { som: [0, -12] }) }
      g.camara([[0, 400, 720, 1.55], [0.62, 700, 950, 1.42, 0.8], [1.6, 468, 1130, 1.42, 1], [3.3, 540, 960, 1, 0.95, 'abre']], () => {
        g.piso(Y); estante(50, 640, 800); estante(700, 1010, 1060)
        g.forma([[640, 1120], [300, 1200], [300, 1234], [640, 1154]], 'tema', { som: [0, -12] }); g.forma([[560, 1146], [592, 1138], [592, 1230]], 'claro', { lw: 5 })
        g.forma([[60, 1230], ...ondas(PI, PI / 2, 12, a => [210 + 150 * cos(a), 1395 + 150 * sin(a)]), [210, Y + 34], [20, Y + 34], [20, 1230]], 'tema', { som: [16, 0] })
        g.dib(300, 800, { r: re }, () => { g.c.translate(-85, -143); g.dib(0, 0, { s: 0.304 }, () => V9.OBJ.reel.dib(g, {}, true, true)) })
        g.objeto('timbre', 850, 983, { s: 230, k: golpe(t, 1.11, 0.2) }); suena(g, t, 1.133, 850, 930, 74, 0.6)
        g.trazo([[780, Y - 6], [780, Y - H], [860, Y - H], [860, Y - 6]], { lw: 6, dash: [22, 18], fija: true })
        ficha(1010, 0.02 * sin(t * 9) * va(t, 3.7, 0.1) * (1 - va(t, 3.8, 0.8)), p.pasos[3], 'papel')
        PIV.forEach((x, i) => ficha(x, th[i], p.pasos[i], 'tema'))
        g.ficha(fx, fy, r, t < 3.6 ? {} : { e: 'espera', k: cl((t - 3.6) / 4.2) })
        g.rotulo(p.falta, 1010, 1226, [820, Y - H - 8], { t0: 4.1, a: 'd', s: 64 })
      })
      g.titular(p.tit, 90, 220, { t0: 4.5, clave: 5 })
    }) }

  // ── 2 · la cinta vista de arriba: acelera dos veces y las manos siguen al mismo ritmo
  { const V = t => 240 + 340 * va(t, 1.8, 0.16, 'in2') + 620 * va(t, 3, 0.16, 'in2'), R = [0]; for (let i = 1; i < 480; i++) R.push(R[i - 1] + V(i / 60) / 60)
    const S = t => { const f = cl(t * 60, 0, 478.9), i = floor(f); return mix(R[i], R[i + 1], f - i) }, N = 62, yi = (i, t) => 1482 - i * 95 + S(t), CAD = 0.4, TAP = [], HECHA = {}
    for (let i = 0; i < N; i++) if (yi(i, 0.15) > 1222) HECHA[i] = -9
    for (let k = 0; k < 17; k++) { const tk = 0.15 + k * CAD; let b = -1; for (let i = 0; i < N; i++) if (i % 2 === k % 2 && HECHA[i] == null && abs(yi(i, tk) - 1190) < 150 && (b < 0 || abs(yi(i, tk) - 1190) < abs(yi(b, tk) - 1190))) b = i; if (b >= 0) HECHA[b] = tk; TAP.push([tk, b < 0 ? 1190 : yi(b, tk)]) }
    pieza('x-maqu-cinta-viral', F, { pal: 'azul', hold: 6, que: 'Una cinta trae fichas y dos manos las atienden; la cinta se acelera dos veces y las manos siguen igual', tit: 'Se viralizó.', fin: 'Las manos son|las *mismas', caja: 'tu reel' }, (g, t, p) => {
      const s = S(t), z = golpe(t, 1.8) + golpe(t, 3)
      g.en(0, z * 8, {}, () => {
        g.forma(pRect(292, 640, 496, 1400), 'segundo', { lw: 5 }); for (let y = 640 + s % 140; y < 2000; y += 140) g.trazo([[300, y], [780, y]], { lw: 4, c: g.P.mu, fija: true })
        g.recorta(c => c.rect(0, 690, 1080, 1300), () => { for (let i = 0; i < N; i++) { const y = yi(i, t); if (y < 600 || y > 2010) continue; const h = HECHA[i]; g.ficha(540 + (i % 2 ? 98 : -98), y, 66, h != null && t >= h ? { e: 'atendida' } : y > 1420 ? { e: 'perdida' } : { e: 'espera', k: cl((y - 700) / 1000) }) } })
        for (const x of [256, 788]) g.forma(pRect(x, 640, 36, 1400), 'tema', { som: [-10, 0] })
        g.forma(pRedondo(200, 570, 680, 130, 26), 'tema', { som: [0, -26] }); g.forma(pRect(292, 678, 496, 24), 'tinta', { lw: 4 }); g.txt(p.caja, 540, 624, { f: 'n', w: 800, s: g.entra(p.caja, 560, 84), c: CREMA })
        for (const l of [0, 1]) { const A = TAP.filter((_, k) => k % 2 === l), e = A.reduce((a, [tk]) => max(a, 1 - va(abs(t - tk), 0.05, 0.2, 'sua')), 0); let j = A.findIndex(q => q[0] > t - 0.12); if (j < 0) j = A.length - 1; const y = mix(j ? A[j - 1][1] : 1190, A[j][1], j ? va(t, A[j - 1][0] + 0.12, 0.4, 'sua') : 1), sg = l ? 1 : -1; g.objeto('mano', 540 + sg * (98 + 26 + 150 * (1 - e) + 225), y + 15, { s: 460, espejo: !l, r: sg * 5 * (1 - e) }) } })
      g.titular(p.tit, 90, 190, { t0: 1.95, s: 114, lin: 1 }); g.titular(p.fin, 90, 318, { t0: 3.4, clave: 4.4, s: 114 })
    }) }

  // ── 3 · caja de música: el cilindro toca lo que tiene clavado. Llega una pregunta y vuelve a tocar lo mismo
  { const X0 = 190, X1 = 890, CY = 1310, RR = 188, YP = 1178, FC = asin((CY - YP) / RR), P = 2.25, W = TAU / P, B = [[0.35, [1, 2]], [0.72, [4, 5]], [1.09, [7, 8]]], dx = i => X0 + 40 + i * 69, env = a => ((a + PI) % TAU + TAU) % TAU - PI
    pieza('x-maqu-caja-musica', F, { pal: 'petroleo', hold: 5.9, que: 'Caja de música en corte: llega una pregunta y el cilindro repite las mismas tres notas', tit: 'Toca lo que|le *clavaron', notas: ['hola', 'te paso', 'el link'], duda: '¿me sirve si viajo?' }, (g, t, p) => {
      const suelta = i => { let v = 0; for (const [b, C] of B) if (C.includes(i)) for (let n = 0; n < 4; n++) { const u = t - b - n * P; if (u > -0.13 && u <= 0) v = cl((u + 0.13) / 0.13) * 26; else if (u > 0 && u < 0.5) v = 14 * cos(u * 62) * exp(-u * 8) } return v }
      // la caja: fondo, cilindro y manivela
      g.piso(1560); g.forma([[126, 990], [954, 990], [900, 752], [180, 752]], 'tema', { som: [0, 0] }); g.forma([[168, 990], [912, 990], [868, 784], [212, 784]], 'segundo', { lw: 5 }); g.forma(pRect(1000, CY - 13, 44, 26), 'tinta', { lw: 4 }); const m = 96 * sin(t * W); g.forma(pRect(1030, CY + min(0, m) - 13, 28, abs(m) + 26), 'oscuro', { lw: 5 }); g.forma(pRedondo(1018, CY + m - 24, 62, 48, 20), 'tinta', { lw: 4 })
      g.forma(pRect(80, 980, 920, 576), 'tema', { som: [-28, -20] }); g.forma(pRect(126, 980, 828, 530), 'papel', { som: [0, 70], den: 0.2, lw: 5 }); g.forma(pRect(120, CY - 22, 840, 44), 'tinta', { lw: 4 })
      g.forma(pRect(X0, CY - RR, X1 - X0, RR * 2), 'claro', { som: [0, -84], den: 0.3 }); g.recorta(c => c.rect(X0, CY - RR, X1 - X0, RR * 2), () => { for (let j = 0; j < 8; j++) { const a = env(j / 8 * TAU + t * W); if (abs(a) < 1.5) g.trazo([[X0 + 14, CY - RR * sin(a)], [X1 - 14, CY - RR * sin(a)]], { lw: 3, c: g.P.mu, fija: true }) } })
      for (const [b, C] of B) { const a = env(FC + W * (t - b)); if (abs(a) < 1.45) for (const i of C) g.forma(pElipse(dx(i), CY - RR * sin(a), 24, 7 + 17 * cos(a), 18), 'tinta', { lw: 4 }) }
      for (const x of [X0 - 20, X1 - 14]) g.forma(pRect(x, CY - RR - 14, 34, RR * 2 + 28), 'tema', { lw: 5 })
      // el peine
      for (let i = 0; i < 10; i++) { const v = suelta(i); g.forma([[dx(i) - 24, 1040], [dx(i) + 24, 1040], [dx(i) + 17, YP - v], [dx(i) - 17, YP - v]], abs(v) > 2 ? 'tema' : 'papel', { lw: 5, fija: true }) } g.forma(pRect(X0 - 24, 1004, X1 - X0 + 48, 48), 'tinta', { lw: 4 })
      B.forEach(([b, C], i) => { for (let n = 0; n < 3; n++) { const u = t - b - n * P; if (u < 0 || u > 1.55) continue; const x = (dx(C[0]) + dx(C[1])) / 2; g.txt(p.notas[i], x + (i - 1) * 24, 920 - 34 * va(u, 0, 0.5), { f: 'k', w: 700, s: g.entra(p.notas.join('|'), 212, 76, { f: 'k', w: 700 }), o: cl(u / 0.08) * (1 - va(u, 1.25, 0.3, 'in')) }) } })
      const q = pose(t, 1.5, 'corta'); if (q) { g.dib(585, 600, { s: q.s, r: q.r - 0.02 }, () => { g.forma([[-330, -72], [360, -72], [360, 72], [-330, 72], [-330, 24], [-374, 0], [-330, -24]], 'papel', { som: [-14, -12], den: 0.2 }); g.txt(p.duda, 15, 0, { f: 'n', w: 700, s: g.entra(p.duda, 620, 78, { f: 'n', w: 700 }), c: TINTA }) }); g.ficha(130, 604, 66 * q.s, vida(t, { llega: 1.9, espera: 2.7, fin: 'pierde' })) }
      g.titular(p.tit, 90, 210, { t0: 3.7, clave: 4.3 })
    }) }

  // ── 4 · expendedora de costado: el resorte empuja y el paquete queda trabado contra el vidrio
  { const EST = [862, 1084, 1306], PA = 162, X = i => 190 + i * PA
    pieza('x-maqu-expendedora', F, { pal: 'bordo', hold: 5.8, que: 'Expendedora de respuestas en corte: el lead elige, el resorte gira y el paquete queda colgado contra el vidrio', tit: 'Pidió precio.|Quedó *colgado', cartel: 'respuestas', filas: ['hola', 'precio', 'info'] }, (g, t, p) => {
      const sac = golpe(t, 0.62) + golpe(t, 2.75) + golpe(t, 3.15), k = va(t, 0.85, 1.15, 'sua'), cae = va(t, 1.86, 0.2, 'in2'), z = sac * 9
      const paq = (x, y, r, s, i) => g.dib(x, y, { r }, () => { const L = []; for (let j = 0; j <= 8; j++) L.push([-62 + j * 15.5, -70 + (j % 2) * 13]); g.forma([...L, [62, 70], [-62, 70]], 'papel', { som: [-14, -12], den: 0.25, sem: i }); g.trazo([[-56, -40], [56, -40]], { lw: 4, c: 'tinta' }); g.txt(s, 0, 14, { f: 'n', w: 800, s: g.entra(s, 110, 58), c: TINTA }) })
      // el resorte: una vuelta por paquete; medio aro pasa por atrás y medio por delante
      const res = (y, f, del) => { for (let n = 0; n <= 3; n++) { const x = 109 + (n - 1 + f) * PA + (del ? 0 : PA); if (x > 96 && x < 600) g.trazo(ondas(0, 1, 14, u => { const a = del ? mix(-PI / 2, PI / 2, u) : mix(PI / 2, PI * 1.5, u); return [x + 20 * cos(a), y - 88 + 84 * sin(a)] }), { lw: del ? 13 : 8, c: del ? 'tema' : g.P.mu, fija: true }) } }
      g.piso(1546)
      g.en(-z, 0, {}, () => {
        g.forma(pRect(60, 560, 730, 980), 'tema', { som: [-24, -24] }); g.forma(pRect(104, 700, 666, 720), 'papel', { som: [36, 40], den: 0.2, lw: 5 })
        p.filas.slice(0, 3).forEach((s, j) => { const y = EST[j], a = j === 1 ? k : 0; res(y, a)
          for (let i = 2; i >= 0; i--) { const x = X(i) + a * PA; if (j === 1 && i === 2) { const tem = sin(t * 46) * 0.05 * exp(-max(0, t - 2.06) * 5) * cae + sac * 0.08; paq(mix(x, 684, cae), mix(y - 70, y - 20, cae), 0.62 * cae + tem, s, i) } else paq(x, y - 70, 0, s, i + j * 3) }
          res(y, a, true); g.forma(pRect(104, y, 496, 22), 'oscuro', { lw: 5 }) })
        g.forma(pRect(770, 640, 20, 790), 'claro', { lw: 5 }); g.trazo([[750, 740], [720, 800]], { lw: 5, c: g.P.mu, fija: true }); g.trazo([[750, 790], [734, 822]], { lw: 5, c: g.P.mu, fija: true })
        g.forma(pRect(500, 1452, 230, 60), 'tinta', { lw: 5 }); g.forma(pRedondo(786, 1436, 34 - golpe(t, 0.62, 0.3) * 16, 76, 10), 'segundo', { lw: 5 })
        g.txt(p.cartel, 425, 634, { f: 'n', w: 800, s: 96, c: CREMA }) })
      // el lead: llega, aprieta, espera y después empuja la máquina
      const em = u => t > u && t < u + 0.62 ? sin((t - u) / 0.62 * PI) : 0, x = t < 0.62 ? mix(1190, 896, va(t, 0, 0.62, 'in2')) : 896 + 48 * va(t, 0.68, 0.4) - 48 * max(em(2.44), em(2.84))
      g.ficha(x, 1546 - 82, 80, vida(t, { llega: 0.9, espera: 3.9, fin: 'pierde' }))
      g.titular(p.tit, 90, 210, { t0: 2.2, clave: 3.6 })
    }) }

  // ── 5 · pileta: se abre más la canilla de los anuncios, el tapón es el de siempre y el agua pasa el borde
  { const YM = 1010, YF = 1340, XI = 210, XD = 800, XB = 926, T1 = 1.1, T2 = 2, TR = 2.95, N = 6, pi = y => cl((y - YM) / (YF - YM)), xi = y => XI + 34 * pi(y) ** 2, xd = y => XD - 34 * pi(y) ** 2
    pieza('x-maqu-pileta', F, { pal: 'azul', hold: 5.8, que: 'Una pileta en corte: se abre más la canilla, el tapón es el mismo y el agua pasa el borde', tit: 'Abriste más|la *canilla', a: 'anuncios', b: 'el tapón|de siempre' }, (g, t, p) => {
      const k = 0.17 * va(t, T1, 0.3) + 0.2 * va(t, T2, 0.3), an = 30 + 32 * va(t, T1 + 0.05, 0.3) + 46 * va(t, T2 + 0.05, 0.3), lv = 1258 - 40 * cl(t / T1) - 66 * cl((t - T1) / (T2 - T1)) - 158 * va(t, T2, TR - T2, 'lin'), ola = x => (4 + 5 * va(t, T2, 0.5)) * sin(x / 52 + t * 7) + 3 * sin(x / 27 - t * 9)
      g.forma(pRect(-20, 560, 108, 480), 'segundo', { som: [-20, 0], den: 0.2 })
      g.forma(pRect(-20, YM + 30, XB - 10, 1000), 'papel', { som: [-26, 0], den: 0.2 }); g.trazo([[430, YM + 60], [430, 1960]], { lw: 5 }); g.forma(pRedondo(374, 1560, 24, 120, 12), 'tinta', { lw: 4 })
      g.forma(pRect(462, YF + 30, 86, 116), 'segundo', { lw: 5, som: [-18, 0] }); g.forma(pRect(440, YF + 130, 130, 40), 'oscuro', { lw: 5 }); g.forma(pRect(470, YF + 168, 70, 500), 'segundo', { lw: 5, som: [-16, 0] })
      // el agua de adentro y los leads que flotan
      const b = g.objeto('canilla', 322, 735, { s: 470, k }), cx = b.p.boca[0]; const cho = ondas(b.p.boca[1] - 4, lv + 10, 12, y => [cx - an / 2 + 3 * sin(y / 40 - t * 22), y]).concat(ondas(lv + 10, b.p.boca[1] - 4, 12, y => [cx + an / 2 + 3 * sin(y / 46 - t * 25), y]))
      g.forma(pRect(XI, YM, XD - XI, YF - YM), 'papel', { sin: true })
      const Q = [...ondas(YF, max(lv, YM), 10, y => [xi(y), y]), ...ondas(xi(lv), xd(lv), 34, x => [x, lv + ola(x)]), ...ondas(max(lv, YM), YF, 10, y => [xd(y), y])]; g.poli(Q, agua(g)); g.trazo(ondas(xi(lv), xd(lv), 34, x => [x, lv + ola(x)]), { lw: 6, c: 'tema' })
      g.poli(cho, agua(g)); g.trazo(cho.slice(0, 13), { lw: 5 }); g.trazo(cho.slice(13), { lw: 5 }); for (const s of [-0.22, 0.2]) g.trazo([[cx + s * an, b.p.boca[1] + 14], [cx + s * an, lv - 12]], { lw: 5, dash: [54, 46], corre: -t * 900, c: 'tema', fija: true })
      for (let i = 0; i < 3; i++) g.trazo(ondas(-1, 1, 8, u => [cx + u * (an / 2 + 20 + 26 * i), lv + 6 + 10 * i - 12 * (1 - u * u)]), { lw: 5, c: 'tema' })
      // rebalse: una capa fina sobre la mesada y la cascada por el borde
      const re = va(t, TR, 0.3, 'lin'), ca = va(t, TR + 0.25, 0.5, 'in2')
      // paredes de la pileta y mesada
      g.forma([[-20, YM], [XI, YM], ...ondas(YM, YF - 20, 8, y => [xi(y), y]), [270, YF], [470, YF], [470, YF + 40], [230, YF + 40], ...ondas(YF, YM + 44, 6, y => [xi(y) - 42, y]), [-20, YM + 44]], 'tema', { som: [0, -14] })
      g.forma([[XB, YM], [XD, YM], ...ondas(YM, YF - 20, 8, y => [xd(y), y]), [740, YF], [540, YF], [540, YF + 40], [780, YF + 40], ...ondas(YF, YM + 44, 6, y => [xd(y) + 42, y]), [XB, YM + 44]], 'tema', { som: [0, -14] })
      g.forma([[458, YF - 34], [552, YF - 34], [536, YF + 34], [474, YF + 34]], 'tinta', { lw: 4 }); g.trazo(curva([[505, YF - 40], [560, YF - 90], [680, YF - 60], [762, YM + 40]], 10), { lw: 6, dash: [12, 10], fija: true })
      if (re > 0) { const x1 = mix(XD - 10, XB + 34, re), h = lv - YM; g.poli([[XD - 14, YM + h + ola(XD)], ...ondas(XD, x1, 8, x => [x, YM + h * (1 - 0.3 * cl((x - XD) / 130)) + ola(x) * 0.5]), [x1, YM + 2], [XD - 14, YM + 2]], agua(g)); g.trazo(ondas(XD - 14, x1, 8, x => [x, YM + h * (1 - 0.3 * cl((x - XD) / 130)) + ola(x) * 0.5]), { lw: 6, c: 'tema' }) }
      if (ca > 0) { const y1 = mix(YM, 2000, ca), L = ondas(YM - 14, y1, 16, y => [XB + 4 + 3 * sin(y / 50 - t * 20), y]), D = ondas(y1, YM - 10, 16, y => [XB + 46 + 34 * cl((y - YM) / 500) + 5 * sin(y / 44 - t * 22), y]); g.poli([...L, ...D], agua(g)); g.trazo(D, { lw: 6, c: 'tema' }); g.trazo(L, { lw: 5, c: 'tema' }); g.trazo([[XB + 28, YM + 30], [XB + 34, y1 - 20]], { lw: 5, dash: [60, 50], corre: -t * 1000, c: 'tema', fija: true }) }
      for (let i = 0; i < N; i++) { const u = t - [-1.6, -0.9, 0.1, 1.1, 2.9, 3.8][i]; if (u < 0) continue; const T = 0.3, x0 = [694, 300, 596, 396, 650, 560][i], sal = TR + [0.35, 1.6, 0.75, 1.15, 2.1, 9][i], v = t - sal; let x = mix(cx, x0, va(u, T, 0.9)) + 10 * sin(t * 2 + i * 2), y = u < T ? mix(900, lv, (u / T) ** 2) : lv - 14 + ola(x) + 46 * exp(-(u - T) * 5) * sin((u - T) * 14)
        if (v > 0) { const m = va(v, 0, 0.55, 'in2'), c = max(0, v - 0.55); x = mix(x, XB + 30, m) + c * 120; y = mix(y, YM - 48, min(1, m * 1.6)) + 1700 * c * c } if (y < 2050) g.ficha(x, y, 44) }
      g.rotulo(p.a, 640, 640, [b.p.manija[0] + 96, b.p.manija[1] + 14], { t0: 0.5, a: 'i', s: 72 }); g.rotulo(p.b, 632, 1470, [550, YF + 8], { t0: 3.7, a: 'i', s: 60 })
      g.titular(p.tit, 90, 210, { t0: 2.5, clave: 3.2 })
    }) }

  // ── 6 · máquina de escribir: dos teclas a la vez y las dos patitas se cruzan antes de llegar al papel
  { const PV = ondas(-1, 1, 10, a => [540 + 350 * sin(a * 1.25), 1140 + 120 * cos(a * 1.25)]), IZ = 3, DE = 7, GO = [[0.45, IZ], [1.1, DE]], TJ = 1.95
    pieza('x-maqu-tecla-trabada', F, { pal: 'verde', hold: 5.3, que: 'Máquina de escribir de cerca: dos teclas a la vez y las patitas se cruzan en el aire', tit: 'Dos a la vez|y se *traba', nombres: ['Caro', 'Nico'], linea: 'hola,' }, (g, t, p) => {
      const sube = i => { const h = GO.find(q => q[1] === i), u = h ? t - h[0] : -1; return u > 0 && u < 0.34 ? (u < 0.12 ? (u / 0.12) ** 1.6 : 1 - va(u, 0.14, 0.2, 'sua')) : 0 }, tr = [IZ, DE], jam = va(t, TJ, 0.13, 'in2'), re = [2.75, 3.1, 3.45].reduce((a, s, i) => a + golpe(t, s + (i % 2) * 0.05, 0.18), 0), ti = jam >= 1 ? sin(t * 70) * 5 * exp(-(t - TJ - 0.13) * 6) + re * 7 : 0
      const lin = va(t, 0.72, 0.16) + va(t, 1.37, 0.16), yp = -lin * 92, gol = golpe(t, 0.55, 0.1) + golpe(t, 1.2, 0.1)
      // papel, rodillo y cuerpo
      g.forma(pRect(230, 684 + yp, 620, 340 - yp), 'papel', { som: [-18, 0], den: 0.2 }); p.nombres.slice(0, 2).forEach((n, i) => { if (t > GO[i][0] + 0.1) { const s = `${p.linea} ${n}`; g.txt(s, 540, 822 + yp + i * 92, { f: 'k', w: 700, s: g.entra(s, 520, 84, { f: 'k', w: 700 }), c: TINTA }) } })
      for (const s of [-1, 1]) g.forma(pRedondo(540 + s * 470 - 36, 890, 72, 130, 16), 'oscuro', { lw: 5 }); g.forma(pRedondo(100, 880, 880, 124 + gol * 4, 40), 'tinta', { lw: 5 }); g.trazo([[140, 906], [940, 906]], { lw: 5, c: CREMA, fija: true })
      g.forma([[150, 990], [930, 990], [1030, 1700], [50, 1700]], 'tema', { som: [-34, 0] }); g.forma(pElipse(540, 1160, 420, 160, 50), 'tinta', { lw: 5 })
      // patitas: del canasto al punto de escritura; al levantarse vienen hacia nosotros
      const pata = (i, k, meta) => { const [x, y] = PV[i], q = [x + (x - 540) * 0.1, y + 96], u = 1 - k, m = [mix(x, 540, 0.12), y - 60], hx = u * u * q[0] + 2 * u * k * m[0] + k * k * meta[0], hy = u * u * q[1] + 2 * u * k * m[1] + k * k * meta[1], a = atan2(hy - y, hx - x), z = 1 + 0.5 * sin(k * PI) + 0.25 * k; g.forma(pCapsula([x, y], [hx, hy], 9, 10 * z), 'papel', { lw: 5, fija: true, sem: i }); g.dib(hx, hy, { r: a + PI / 2, s: z }, () => g.forma(pRect(-21, -22, 42, 40), tr.includes(i) && k > 0.02 ? 'maiz' : 'segundo', { lw: 5 })) }
      PV.forEach((_, i) => { if (!tr.includes(i)) pata(i, 0, [540, 940]) }); const kj = i => jam > 0 ? jam : sube(i), M = jam > 0 ? [[604 + ti, 1052], [476 + ti, 1040]] : [[540, 948], [540, 948]]
      pata(IZ, kj(IZ), M[0]); pata(DE, kj(DE), M[1]); if (jam >= 1) suena(g, t, TJ + 0.13, 540, 1040, 110, 0.4, -3.6, 0.46, 6)
      // teclas
      const tecla = (x, y, i) => { const j = tr.indexOf(i), h = j >= 0 && GO[j][0], ab = j < 0 ? 0 : t >= TJ - 0.1 ? 1 - 0.4 * re : golpe(t, h - 0.08, 0.3); g.trazo([[x, y - 20], [x, y - 80]], { lw: 11 }); g.forma(pElipse(x, y + 16, 74, 74, 30), 'oscuro', { lw: 5 }); if (j < 0) g.forma(pElipse(x, y, 68, 68, 30), 'papel', { lw: 6 }); else { g.ficha(x, y + 13 * ab, 72); g.txt(p.nombres[j], x, y + 13 * ab, { f: 'n', w: 800, s: g.entra(p.nombres[j], 118, 56), c: TINTA }) } }
      ;[150, 345, 540, 735, 930].forEach((x, i) => tecla(x, 1404, [0, IZ, 5, DE, 10][i])); [248, 443, 637, 832].forEach(x => tecla(x, 1566, -1))
      g.titular(p.tit, 90, 210, { t0: 2.5, clave: 3.3 })
    }) }

  // ── 7 · campanillas de casa antigua: suenan todas, se callan, y la que sigue moviéndose es la que llamó
  { const VIVA = 3, AR = [0.15, 0.3, 0.05, 0.22, 0.4, 0.1], fase = i => i * 1.7
    nuevo('17-campanilla', { w: 260, h: 300, p: { pie: [0, 210] }, dib(g, o) { const a = o.a || 0; g.forma(pElipse(0, 0, 20, 20, 16), 'tinta', { lw: 4 }); g.dib(0, 0, { r: a * 0.45 }, () => { const S = ondas(0, 1, 26, u => { const q = -PI / 2 + u * TAU * 1.12, r = 62 - 20 * u; return [cos(q) * r + 4, 60 + sin(q) * r * 0.9] }); g.trazo(S, { lw: 11, c: 'tinta', fija: true }); g.dib(S[26][0], S[26][1] - 6, { r: a * 0.75 }, () => { g.dib(0, 150, { r: -a * 1.3 }, () => { g.trazo([[0, -60], [0, 6]], { lw: 8, c: 'tinta' }); g.forma(pElipse(0, 12, 19, 19, 16), 'tinta', { lw: 4 }) }); g.forma([[-22, 20], [22, 20], ...pSuave([[44, 44], [62, 100], [98, 146], [-98, 146], [-62, 100], [-44, 44]], 5, false)], 'tema', { som: [-22, -8] }); g.forma(pRedondo(-108, 136, 216, 26, 12), 'claro', { lw: 5 }) }) }) } })
    pieza('x-maqu-campanillas', F, { pal: 'azul', hold: 5.6, que: 'Una pared de campanillas: suenan todas, se callan y una sigue moviéndose', tit: 'Suenan todas.|Te compró *una', puertas: ['el reel', 'la historia', 'el anuncio', 'el perfil', 'un comentario', 'un recomendado'] }, (g, t, p) => {
      const amp = i => { const u = t - AR[i]; if (u < 0) return 0; const b = 0.62 * exp(-max(0, u - 0.9) * 3.4) * sin(u * 25 + fase(i)); return b + (i === VIVA ? 0.34 * va(u, 1, 0.5) * sin(u * 8.6) : 0) }
      const una = i => { const x = i % 2 ? 770 : 310, y = 560 + floor(i / 2) * 330, u = t - AR[i]; g.forma(pRect(x - 200, y - 26, 400, 24), 'segundo', { lw: 5 }); g.objeto('17-campanilla', x, y, { s: 250, a: amp(i) }); g.txt(p.puertas[i], x, y + 254, { f: 'n', w: 700, s: g.entra(p.puertas[i], 400, 64, { f: 'n', w: 700 }) }); for (const s of [-1, 1]) if ((u > 0 && u < 1.2 && floor(t * 12 + i) % 2) || (i === VIVA && t > 1.6 && sin(u * 8.6) * s > 0.55)) for (const j of [0, 1, 2]) { const a = (j - 1) * 0.42, q = 140; g.trazo([[x + s * cos(a) * q, y + 128 + sin(a) * q], [x + s * cos(a) * (q + 34), y + 128 + sin(a) * (q + 34)]], { lw: 7 }) } }
      for (let i = 0; i < 6; i++) if (i !== VIVA) una(i); g.apaga({ t0: 2.4, a: 0.3 }, () => {}); una(VIVA)
      g.titular(p.tit, 90, 200, { t0: 2.5, clave: 3.6, s: 124 })
    }) }

  // ── 8 · tostadora en corte: la respuesta automática salta sola, a su tiempo, y sale quemada de un lado
  { const TP = 1.9, YM = 1490, PAN = [[-176, 170], [-176, -40], ...ondas(PI * 0.8, PI * 1.62, 10, a => [-92 + 106 * cos(a), -92 + 92 * sin(a)]), ...ondas(PI * 1.38, PI * 2.2, 10, a => [92 + 106 * cos(a), -92 + 92 * sin(a)]), [176, -40], [176, 170]]
    pieza('x-maqu-tostadora', F, { pal: 'rojo', hold: 5.3, que: 'Tostadora en corte: la respuesta automática salta sola y sale negra de un lado', tit: 'Saltó sola.|Y *quemada', resp: 'hola, gracias|por escribirnos' }, (g, t, p) => {
      const u = t - TP, X = 590, cal = va(t, 0.1, TP, 'in2'), dy = u < 0 ? 0 : u < 0.72 ? -1300 * u + 1360 * u * u : -231 - 30 * exp(-(u - 0.72) * 7) * abs(sin((u - 0.72) * 13)), gi = u < 0 ? 0 : u < 0.72 ? 0.3 * sin(u / 0.72 * PI) + 0.09 * u / 0.72 : 0.09, z = golpe(t, TP, 0.2) + golpe(t, TP + 0.72, 0.14) * 0.5, tem = u < 0 ? sin(t * 60) * 2.4 * cal ** 3 : 0
      g.camara([[0, 560, 1180, 1.24], [TP, 540, 960, 1, 0.5, 'abre']], () => {
      g.piso(YM); g.en(tem, -z * 14, {}, () => {
        for (const x of [X - 260, X + 200]) g.forma(pRect(x, YM - 40, 60, 38), 'tinta', { lw: 4 })
        // palanca
        g.forma(pRect(X + 352, 1090, 18, 300), 'tinta', { lw: 4 }); g.forma(pRedondo(X + 326, 1330 - 210 * (u < 0 ? 0 : va(u, 0, 0.12, 'in2')), 92, 44, 16), 'oscuro', { lw: 5 })
        g.forma(pRect(X - 296, 1040, 592, 380), 'papel', { som: [0, 40], den: 0.2, lw: 5 }) })
      g.dib(X + tem, 1236 + dy, { r: gi }, () => { g.forma(PAN, 'papel', { som: [-18, -14], den: 0.2 }); const R = p.resp.split('|'), s = g.entra(p.resp, 316, 66, { f: 'n', w: 700 }); R.forEach((q, i) => g.txt(q, 0, -70 + i * s * 1.06, { f: 'n', w: 700, s, c: TINTA }))
        const b = mix(176, 6, cal); g.recorta(c => { c.moveTo(PAN[0][0], PAN[0][1]); PAN.forEach(q => c.lineTo(q[0], q[1])); c.closePath() }, () => { const L = ondas(-210, 180, 14, (y, k) => [b + 26 * sin(k * 11) + 20 * sin(k * 23 + 1) + 50 * (k - 0.5), y]); g.trama([...L.map(q => [q[0] - 46, q[1]]), [220, 180], [220, -210]], { den: 0.5 }); g.forma([...L, [220, 180], [220, -210]], 'tinta', { lw: 4 }) }); g.trazo([...PAN, PAN[0]], { lw: 7, c: 'tinta' }) })
      g.en(tem, -z * 14, {}, () => {
        // resistencias y cuerpo cortado
        for (const s of [-1, 1]) g.trazo(ondas(0, 1, 13, (_, k) => [X + s * (218 + (round(k * 13) % 2 ? 30 : -14)), 1084 + 300 * k]), { lw: 13 + (u < 0 ? 3 * sin(t * 30) * cal : 0), c: u < 0.15 ? 'tema' : g.P.mu, fija: true })
        g.forma([[X - 196, 984], ...ondas(-PI / 2, -PI, 8, a => [X - 250 + 100 * cos(a), 1084 + 100 * sin(a)]), ...ondas(PI, PI / 2, 6, a => [X - 290 + 60 * cos(a), 1390 + 60 * sin(a)]), ...ondas(PI / 2, 0, 6, a => [X + 290 + 60 * cos(a), 1390 + 60 * sin(a)]), ...ondas(0, -PI / 2, 8, a => [X + 250 + 100 * cos(a), 1084 + 100 * sin(a)]), [X + 196, 984], [X + 196, 1036], [X + 296, 1036], [X + 296, 1400], [X - 296, 1400], [X - 296, 1036], [X - 196, 1036]], 'tema', { som: [-16, -16] }) })
      if (u > 0.5) for (const s of [0, 1, 2]) { const f = (t * 0.55 + s * 0.37) % 1; g.trazo(ondas(0, 1, 8, k => [X + 70 + s * 56 + 16 * sin(k * 5 + t * 3 + s), 800 - f * 60 - k * 120]), { lw: 8, c: g.P.mu }) }
      g.ficha(112, YM - 64 - 90 * golpe(t, TP + 0.08, 0.34), 60, vida(t, { llega: TP + 0.6, espera: 5 })) })
      g.titular(p.tit, 90, 210, { t0: 2.75, clave: 3.6 })
    }) }

  // ── 9 · correo neumático: cada cápsula lleva muescas y en la bifurcación la muesca decide la rama
  { const M = [[1150, 600], [820, 600], [650, 632], [556, 740], [540, 880]], CA = [[...M, [500, 990], [380, 1060], [250, 1110], [212, 1210], [210, 1390]], [...M, [540, 1010], [580, 1120], [700, 1180], [830, 1220], [868, 1300], [870, 1400]], [...M, [540, 1060], [540, 1240], [540, 1390]]].map(q => curva(q, 16)), XS = [210, 870, 540]
    const E = [[-0.95, 0], [-0.2, 1], [0.6, 0], [1.35, 2], [2.2, 1], [2.95, 2]], DU = 1.45, ley = u => u < 0 ? 0 : 0.62 * u + 0.38 * u ** 2.4
    pieza('x-maqu-neumatico', F, { pal: 'petroleo', hold: 5.9, que: 'Correo neumático: cada cápsula tiene sus muescas y la bifurcación la manda por su rama', tit: 'Cada mensaje|por su *tubo', ramas: ['Pregunta', 'Queja', 'Quiere|empezar'] }, (g, t, p) => {
      for (const [w, c] of [[128, TINTA], [112, V9.col(g.P.bg, g.P.ac, 0.16)]]) for (const q of CA) g.linea(q, c, w)
      const cap = (x, y, a, n, o = 1) => g.dib(x, y, { r: a, o }, () => { g.forma(pCapsula([-58, 0], [50, 0], 43), 'tema', { lw: 6 }); g.ficha(38, 0, 33); for (let j = 0; j <= n; j++) g.forma(pRect(-26 - j * 23, -36 + j * 3, 12, 72 - j * 6), 'papel', { lw: 3 }) })
      const lleg = [0, 0, 0]; E.forEach(([t0, r]) => { const u = (t - t0) / DU; if (u >= 1) return void lleg[r]++; if (u <= 0) return; const q = punto(CA[r], ley(u)); cap(q[0], q[1], q[2], r) })
      // las agujas: se acomodan antes de que pase la cápsula
      const aguja = (x, y, L, f) => { let a = f(E[0][1]); E.forEach(([t0, r], i) => { if (i) a = mix(a, f(r), va(t, E[i - 1][0] + DU * 0.8, 0.14)) }); g.trazo([[x, y], [x + sin(a) * L, y - cos(a) * L]], { lw: 17, c: 'tinta' }); g.forma(pElipse(x, y, 20, 20, 16), 'papel', { lw: 6 }) }
      aguja(488, 1062, 120, r => r === 0 ? 0.92 : 0.02); aguja(600, 1236, 120, r => r === 1 ? -0.95 : -0.02)
      // bocas y bandejas
      p.ramas.slice(0, 3).forEach((s, i) => { const x = XS[i], u = E.reduce((a, [t0, r]) => r === i ? max(a, golpe(t, t0 + DU, 0.18)) : a, 0), c = i === 2, fin = c && t > E[5][0] + DU + 0.25; g.forma(pRect(x - 78, 1330, 156, 34), 'tinta', { lw: 4 })
        for (let j = 0; j < lleg[i]; j++) g.ficha(x + (lleg[i] > 1 ? (j - 0.5) * 104 : 0), 1428 - (j === lleg[i] - 1 ? 26 * u : 0), 48, fin ? { e: 'atendida' } : {})
        g.forma([[x - 156, 1432 + u * 8], [x + 156, 1432 + u * 8], [x + 142, 1606], [x - 142, 1606]], c ? 'tema' : 'papel', { som: [-18, -14], den: 0.25 }); const R = s.split('|'), z = g.entra(s, 256, 68); R.forEach((q, k) => g.txt(q, x, 1520 + (k - (R.length - 1) / 2) * z * 1.02, { f: 'n', w: 800, s: z, c: c ? CREMA : TINTA })) })
      g.titular(p.tit, 90, 210, { t0: 2.4, clave: 3.5 })
    }) }

  // ── 10 · clasificadora: dos rieles que se separan; cada ficha cae donde el hueco llega a su tamaño
  { const Y0 = 560, Y1 = 1570, hu = y => mix(52, 214, (y - Y0) / (Y1 - Y0)), RA = [42, 62, 92], CAJ = [[566, 846], [874, 1184], [1212, 1564]], yc = r => Y0 + (r * 1.9 - 52) / 162 * (Y1 - Y0), VEL = 400
    const ORD = [0, 1, 0, 2, 0, 1, 2, 1], LUG = [[[770, 690], [664, 774], [858, 780]], [[800, 1030], [262, 1108], [400, 1108]], [[808, 1400], [272, 1454]]], n = [0, 0, 0], D = ORD.map((c, i) => ({ c, t0: -1.5 + i * 0.62, L: LUG[c][n[c]++] }))
    pieza('x-maqu-clasificadora', F, { pal: 'petroleo', hold: 5.8, que: 'Dos rieles que se van separando: cada ficha cae cuando el hueco llega a su tamaño', tit: 'No todos son|para *hoy', cajones: ['Curioso', 'Tibio', 'Listo'] }, (g, t, p) => {
      g.forma(pRect(120, 538, 840, 1056), 'tema', { som: [-20, -20] }); CAJ.forEach(([a, b], i) => { g.forma(pRect(150, a, 780, b - a), i === 2 ? 'segundo' : 'papel', { som: [22, 26], den: 0.25, lw: 5 }); g.txt(p.cajones[i], 184, a + 74, { f: 'n', w: 800, s: g.entra(p.cajones[i], 270, 88), a: 'i' }) })
      const arr = []; for (const d of D) { const r = RA[d.c], T = (yc(r) - 470) / VEL, u = t - d.t0; if (u < 0) continue; if (u < T) { arr.push([470 + VEL * u, r]); continue } const v = u - T, k = va(v, 0, 0.2, 'in2'), m = va(v, 0.2, 0.42, 'borde'); g.ficha(mix(540, d.L[0], m), mix(yc(r) + 20 * k, d.L[1], m), r * mix(1, 0.86, k), d.c === 2 && v > 0.95 ? { e: 'atendida' } : {}) }
      for (const s of [-1, 1]) { const a = 540 + s * hu(Y0 - 60) / 2, b = 540 + s * hu(Y1) / 2; g.forma([[a, Y0 - 60], [a + s * 26, Y0 - 60], [b + s * 26, Y1 + 40], [b, Y1 + 40]], 'tinta', { lw: 4, fija: true }) }
      for (const [y, r] of arr) { if (y < 480) continue; g.trama(pElipse(540 + 16, y + 22, r, r, 30), { den: 0.4 }); g.ficha(540, y, r) }
      g.forma(pRect(120, 1590, 840, 40), 'tema', { lw: 5 }); g.forma([[380, 440], [700, 440], [660, 548], [420, 548]], 'tema', { som: [-18, 0] })
      g.titular(p.tit, 90, 190, { t0: 2.3, clave: 3.3, s: 120 })
    }) }

  // ── 11 · un solo fusible para todo: se enchufa uno más, el hilo se pone rojo, se corta y la lámina pierde la tinta
  { const TE = 1.55, TC = 2.75, LU = [[210, 1050], [540, 1050], [870, 1050], [210, 1360], [540, 1360], [870, 1360]]
    pieza('x-maqu-fusible', F, { pal: 'rojo', hold: 5.4, que: 'Todos los cables cuelgan de un fusible; se enchufa uno más, el hilo se corta y se apaga todo', tit: 'Colgaste todo|de *uno', fusible: 'tu setter', cables: ['responder', 'calificar', 'agendar', 'seguimiento', 'reportes', 'más anuncios'] }, (g, t, p) => {
      const cal = va(t, TE, TC - TE, 'sua'), off = t >= TC, T = off ? 'papel' : 'tema', z = golpe(t, TC, 0.2) * 12, par = t > TE + 0.2 && !off && rnd(floor(t * 12), 5) < 0.22 + 0.3 * cal, en = va(t, TE - 0.75, 0.75, 'borde'), LC = V9.col(TINTA, g.P.ac, cal)
      g.en(z, 0, {}, () => {
        LU.forEach(([x, y], i) => { const u = i === 5, cx = 290 + i * 100, X = u ? mix(1330, x, en) : x, Y = u ? y - 60 * (1 - en) : y; if (u && t < TE - 0.75) return; const y0 = u && en < 0.98 ? 990 : 850; g.trazo(V9.bez([cx, y0], [cx, y0 + 90], [X, Y - 170], [X, Y - 40], 20), { lw: 11 }); if (u && en < 0.98) g.forma(pRect(cx - 24, y0 - 34, 48, 56), 'tinta', { lw: 4 }) })
        g.forma(pRect(170, 540, 740, 320), T, { som: [-26, -22], rayas: off ? 0.2 : 0 }); g.forma(pRect(210, 576, 660, 246), 'papel', { lw: 5 }); for (let i = 0; i < 6; i++) g.forma(pRect(268 + i * 100, 842, 44, 40), 'tinta', { lw: 4 })
        for (const x of [252, 748]) g.forma(pRect(x, 606, 80, 108), 'tinta', { lw: 4 }); g.forma(pRedondo(316, 604, 448, 112, 40), off ? 'segundo' : 'papel', { lw: 6 })
        // el hilo
        if (off) { const c = va(t, TC, 0.18); g.trazo(curva([[334, 660], [400, 662], [452 - 10 * c, 664], [470 - 14 * c, 684 + 8 * c]], 8), { lw: 11 }); g.trazo(curva([[746, 660], [690, 658], [634 + 14 * c, 656], [612 + 18 * c, 636 - 6 * c]], 8), { lw: 11 }); g.trama(pElipse(540, 658, 96, 44, 30), { den: 0.5 }); suena(g, t, TC, 540, 600, 84, 0.45, -PI * 0.86, -PI * 0.14, 7) } else g.trazo(ondas(334, 746, 24, (x, k) => [x, 660 + (10 + 16 * cal) * sin(k * PI) + cal * 5 * sin(t * 50 + k * 9)]), { lw: 9 + 13 * cal, c: LC, fija: true })
        g.txt(p.fusible, 540, 772, { f: 'n', w: 800, s: g.entra(p.fusible, 600, 84) })
        LU.forEach(([x, y], i) => { const u = i === 5; if (u && t < TE - 0.75) return; const X = u ? mix(1330, x, en) : x, Y = u ? y - 60 * (1 - en) : y, r = off ? 0.05 * sin((t - TC) * 9 + i) * exp(-(t - TC) * 2.4) : 0; g.dib(X, Y, { r }, () => { g.ficha(0, 116, 58, off ? { e: 'perdida' } : par || (u && en < 0.98) ? { e: 'espera', k: 1 } : {}); g.forma([[-40, 40], [40, 40], [28, 72], [-28, 72]], 'tinta', { lw: 4 }); g.forma(pRect(-146, -48, 292, 96), T, { som: [-16, -12], sem: i, rayas: off ? 0.2 : 0 }); if (off) g.rect(-134, -34, 268, 66, 0, g.P.bg); g.txt(p.cables[i], 0, 0, { f: 'n', w: 800, s: g.entra(p.cables[i], 262, 62), c: off ? TINTA : CREMA }) }) })
        const mk = va(t, TE + 0.1, 0.45, 'in2'); if (t > TE - 0.75 && mk < 1) g.objeto('mano', mix(1330, 870, en) + 218 + 520 * mk, 1376 - 60 * (1 - en), { s: 400, agarra: mk <= 0 }) })
      g.titular(p.tit, 90, 200, { t0: 3.2, clave: 3.9 })
    }) }

  // ── 12 · autómata de feria: arriba saluda solo; se abre la puertita y adentro hay una persona moviéndolo
  { const TA = 1.8, TQ = 3.7
    pieza('x-maqu-automata', F, { pal: 'verde', hold: 5.5, que: 'Un muñeco de feria saluda solo; se abre la puertita de abajo y adentro hay alguien moviéndolo', tit: 'Adentro había|una *persona', cartel: 'automático' }, (g, t, p) => {
      const k = va(t, TA, 0.55, 'sua') * 1.32, c = cos(k), s = sin(k), sac = t < TQ ? 5 * (floor(paso(t, 8) * 3) % 2 ? 1 : 0) : 0
      g.piso(1560); for (const x of [214, 800]) g.forma(pRect(x, 1520, 66, 40), 'tinta', { lw: 4 })
      g.forma(pRect(190, 600, 700, 930), 'tema', { som: [-30, -20] }); g.forma([[150, 620], [150, 500], ...ondas(PI, TAU, 18, a => [540 + 390 * cos(a), 500 + 60 * sin(a)]), [930, 620]], 'tema', { som: [0, -18] }); g.txt(p.cartel, 540, 548, { f: 'k', w: 700, s: g.entra(p.cartel, 640, 108, { f: 'k', w: 700 }), c: CREMA })
      // la vidriera y el muñeco, con la mandíbula y los pernos a la vista
      g.forma(pRect(250, 664, 580, 440), 'papel', { som: [40, 30], den: 0.25 })
      g.recorta(q => q.rect(253, 667, 574, 434), () => { const f = g.figura(540, 1430 - sac, 700, { rol: 'lead', lleva: null, ropa: 'claro', piel: 'papel', pelo: 'corto', tonoPelo: 'tema', hace: [[0, 'saluda'], [TQ, 'parado']] }), [hx, hy] = f.cabeza; for (const d of [26, 54]) g.trazo([[hx + d, hy + 22], [hx + d, hy + 66]], { lw: 5 }); for (const y of [0, 62, 124]) g.forma(pElipse(f.pecho[0], f.pecho[1] - 24 + y, 13, 13, 12), 'tinta', { lw: 3 }); g.forma(pRect(240, 1040, 600, 80), 'segundo', { lw: 5 }) })
      // la puertita: del otro lado, quien lo mueve
      g.forma(pRect(290, 1150, 500, 350), 'papel', { som: [34, 34], den: 0.3 })
      if (k > 0) g.recorta(q => q.rect(293, 1153, 494, 344), () => { g.trazo([[320, 1150], [470, 1500]], { lw: 12, c: g.P.mu }); g.trazo([[770, 1170], [640, 1500]], { lw: 12, c: g.P.mu }); const f = g.figura(500, 1492, 372, { rol: 'setter', ropa: 'tema', pelo: 'corto', hace: [[0, 'escribe'], [TQ, 'sentado']] }), m = f.mano; g.trazo([[m[0], m[1] + 10], [m[0] + 6, 1140]], { lw: 15 }); g.trazo([[m[0] - 34, m[1] + 6 - sac], [m[0] + 34, m[1] - 6 - sac]], { lw: 17 }) })
      if (c > 0.02) { const X = 290 + 500 * c, d = 44 * s; g.forma([[290, 1150], [X, 1150 - d], [X, 1500 + d], [290, 1500]], 'claro', { som: [-22, 0], den: 0.25 }); if (c > 0.3) g.forma(pElipse(290 + 440 * c, 1325, 20 * c, 20, 16), 'tinta', { lw: 4 }) }
      g.titular(p.tit, 90, 190, { t0: 2.6, clave: 3.3, s: 122 })
    }) }

  // ── 13 · palanca: el mismo empujón dos veces; la segunda, con el apoyo corrido
  { const Y = 1430, H = 190, XA = 90, XB = 990, HOP = [[0.55, 0.5], [3.25, 0.5]], r = 43, PIR = [[0, 0], [1, 0], [2, 0], [3, 0], [0.5, 1], [1.5, 1], [2.5, 1], [1, 2], [2, 2], [1.5, 3]]
    pieza('x-maqu-palanca', F, { pal: 'verde-plano', hold: 5.8, que: 'El mismo salto dos veces sobre una palanca: con el apoyo corrido, levanta las diez fichas', tit: 'El mismo setter,|otro punto de *apoyo', apoyo: 'tu sistema' }, (g, t, p) => {
      const px = mix(300, 645, va(t, 1.85, 0.95, 'viaje')), a = px - XA, b = XB - px, t1 = HOP[0][0] + HOP[0][1], t2 = HOP[1][0] + HOP[1][1], u = t - t2, baja = u > 0 ? va(u, 0, 0.24, 'in2') - 0.07 * golpe(t, t2 + 0.24, 0.2) : 0, th = mix(asin(H / b), -asin(H / a), baja) - 0.035 * golpe(t, t1, 0.24)
      const h = HOP.reduce((s, [q, d]) => s + (t > q && t < q + d ? 330 * sin((t - q) / d * PI) : 0), 0), vuela = u > 0.14 ? 170 * golpe(t, t2 + 0.16, 0.46) : 0
      g.camara([[0, 540, 1130, 1.12], [1.6, 540, 960, 1, 1.2, 'viaje']], () => {
      g.txt(p.apoyo, max(px, 290), Y + 88, { s: g.entra(p.apoyo, 460, 104), f: 'n', w: 800, c: g.P.ac })
      g.piso(Y); g.trazo([[300, Y - H + 8], [370, Y - 6], [230, Y - 6], [300, Y - H + 8]], { lw: 5, dash: [18, 16], c: g.P.mu, fija: true })
      g.forma([[px, Y - H], [px + 78, Y - 2], [px - 78, Y - 2]], 'tema', { som: [-18, 0] })
      g.dib(px, Y - H - 6, { r: th }, () => { g.forma(pRect(-a, -14, a + b, 28), 'tinta', { lw: 4 }); g.setter(-a + 78, -14 - 72 - h, 140); PIR.forEach(([i, j], n) => g.ficha(b - 34 - r - (3 - i) * r * 2.04, -14 - r - j * r * 1.78 - vuela * (0.6 + 0.4 * rnd(n, 3) + 0.16 * j), r)); g.forma(pRect(b - 26, -60, 26, 50), 'tinta', { lw: 4 }) })
      if (t > t1 && t < t1 + 0.5) suena(g, t, t1, 170, Y - 250, 120, 0.34, -2.7, -0.44, 5); if (u > 0.22) suena(g, t, t2 + 0.22, 120, Y - 40, 110, 0.34, -2.9, -0.3, 6)
      })
      g.titular(p.tit, 90, 200, { t0: 1.9, clave: 2.9, s: 116 })
    }) }

  // ── 14 · bici fija conectada al cartel: aflojás y las letras se apagan de derecha a izquierda
  { const om = t => 9.5 * (1 - va(t, 1.5, 0.9, 'sua') + va(t, 3.6, 0.7, 'in2')), R = [0]; for (let i = 1; i < 480; i++) R.push(R[i - 1] + om(i / 60) / 60); const fi = t => { const f = cl(t * 60, 0, 478.9), i = floor(f); return mix(R[i], R[i + 1], f - i) }
    const rodilla = (a, b, l1, l2) => { const d = min(hypot(b[0] - a[0], b[1] - a[1]), l1 + l2 - 1), q = atan2(b[1] - a[1], b[0] - a[0]) - Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [a[0] + cos(q) * l1, a[1] + sin(q) * l1] }
    pieza('x-maqu-bici', F, { pal: 'bordo-teatro', hold: 6, que: 'Pedaleás para mantener prendido el cartel; aflojás y se apaga letra por letra', tit: 'Si parás,|se *apaga', cartel: 'abierto' }, (g, t, p) => {
      const f = fi(t), can = va(t, 1.7, 0.6, 'sua') * (1 - va(t, 3.45, 0.3)), pow = 1 - va(t, 2.1, 1.15, 'lin') + va(t, 3.95, 0.75, 'lin'), CX = 548, CY = 1352, VX = 330, VY = 1320, cad = [402, 1096], ho = [516 + 26 * can, 876 + 34 * can], cz = [570 + 44 * can, 776 + 58 * can], ma = [716, 1016], L = [...p.cartel], n = L.length
      g.tablas(1510)
      // cartel colgado y su cable
      g.trazo(curva([[VX, VY], [250, 1440], [520, 1486], [850, 1478], [900, 1300], [880, 900], [846, 690]], 12), { lw: 9, c: 'tinta' })
      g.forma(pRect(60, 458, 960, 236), 'tinta', { sem: 2 }); const an = 660 / n, zl = g.entra(p.cartel, 640, 190, { f: 'k', w: 700, ls: 0.06 }); L.forEach((s, i) => g.txt(s, 210 + an * (i + 0.5), 574, { f: 'k', w: 700, s: zl, c: pow * n > i + 0.5 ? CREMA : '#4a4a43' }))
      // bici
      const pie = q => [CX + 66 * cos(q), CY + 66 * sin(q)], caño = (a, b, w, c) => g.forma(pCapsula(a, b, w), c, { sombra: false }), pierna = (q, c) => { const P = pie(q), K = rodilla(cad, [P[0] - 14, P[1] - 30], 206, 208); g.forma(pCapsula(cad, K, 42, 34), c, { sem: 3 }); g.forma(pCapsula(K, [P[0] - 14, P[1] - 34], 34, 25), c, { sem: 4, sombra: false }); g.forma([[P[0] - 44, P[1] - 44], [P[0] + 6, P[1] - 44], [P[0] + 58, P[1] - 14], [P[0] + 58, P[1]], [P[0] - 44, P[1]]], 'papel', { sem: 5 }) }
      g.forma(pRect(190, 1484, 620, 30), 'claro'); pierna(f + PI, 'claro')
      caño([VX, VY], [CX, CY], 13, 'segundo'); caño([CX, CY], [392, 1130], 13, 'segundo'); caño([CX, CY], [706, 1040], 13, 'segundo'); caño([VX, VY], [300, 1490], 13, 'segundo'); caño([CX, CY], [620, 1490], 13, 'segundo'); g.forma(pRedondo(312, 1100, 160, 38, 18), 'papel'); caño([706, 1040], [748, 1008], 14, 'papel')
      g.forma(pElipse(VX, VY, 146, 146, 44), 'claro'); g.forma(pElipse(VX, VY, 112, 112, 40), 'segundo', { sombra: false }); for (let i = 0; i < 3; i++) { const q = f * 1.6 + i / 3 * PI; g.trazo([[VX - 108 * cos(q), VY - 108 * sin(q)], [VX + 108 * cos(q), VY + 108 * sin(q)]], { lw: 9, c: 'tinta', fija: true }) } g.forma(pElipse(VX, VY, 24, 24, 16), 'tinta')
      g.trazo([pie(f), pie(f + PI)], { lw: 16, c: 'papel' }); g.forma(pElipse(CX, CY, 34, 34, 20), 'papel')
      // vos
      pierna(f, 'segundo'); const nx = 0.9, ny = 0.44; g.forma(pSuave([[cad[0] - 62, cad[1] - 6], [ho[0] - 74 * nx, ho[1] - 10], [ho[0] - 20, ho[1] - 58], [ho[0] + 54, ho[1] - 22], [cad[0] + 100, cad[1] - 40], [cad[0] + 50, cad[1] + 34]], 6), 'tinta', { sem: 6 }); g.forma(pCapsula([ho[0] - 4, ho[1] - 40], cz, 26), 'segundo', { sombra: false })
      const cod = [mix(ho[0], ma[0], 0.42) - 10 * ny, mix(ho[1], ma[1], 0.72) + 26]; g.forma(pCapsula([ho[0] + 2, ho[1] + 8], cod, 33, 27), 'tinta', { sem: 7 }); g.forma(pCapsula(cod, [ma[0] + 22, ma[1] - 6], 26, 20), 'segundo', { sem: 8 })
      g.dib(cz[0], cz[1], { r: 0.12 + 0.5 * can }, () => { g.forma([...pElipse(0, 0, 76, 80, 26, -0.4, PI * 1.8), [74, -20], [96, 8], [75, 20]], 'segundo'); g.forma([...pElipse(0, -10, 82, 80, 16, PI, TAU), [130, -10], [130, 8], [-82, 8]], 'claro') })
      if (can > 0.6) for (const i of [0, 1]) { const v = (t * 1.3 + i * 0.5) % 1; g.forma(pElipse(cz[0] + 98 + 26 * i, cz[1] - 60 + 130 * v * v, 9, 14, 12), 'papel', { sombra: false }) }
      g.telon(); g.titular(p.tit, 156, 236, { t0: 2.5, clave: 3.05, s: 108, an: 780 })
    }) }

  // ── 15 · fábrica de tiza: humo de respuestas con todo apagado, y abajo una sola puerta con luz
  { const CH = [190, 540, 890], SA = 2240, H0 = []; for (let i = 0; i < 27; i++) H0.push({ c: i % 3, a: -3.3 + i * 0.34, d: (rnd(i, 2) - 0.5) * 120, i })
    pieza('x-maqu-fabrica', F, { pal: 'noche', hold: 6.2, que: 'Una fábrica a oscuras de madrugada: salen respuestas por las chimeneas y abajo hay una sola puerta con luz', tit: 'sigue andando', hora: 'a las 3', humo: ['dale', 'te cuento', '¿el jueves?', 'ahí va', '¿qué buscás?'] }, (g, t, p) => {
      g.camara([[0, 540, 800, 1], [1.75, 540, 1650, 1, 1.75, 'viaje']], () => {
        for (const h of H0) { const u = t - h.a; if (u < 0 || u > 4) continue; const y = 610 - 235 * u, s = 0.3 + 0.7 * va(u, 0, 1.1), x = CH[h.c] + h.d * va(u, 0.2, 2.2, 'sua') + 26 * sin(u * 1.7 + h.i), tx = p.humo[h.i % p.humo.length]; g.recorta(q => q.rect(-200, -900, 1500, 1500), () => g.dib(x, y, { s, r: 0.05 * sin(u * 2 + h.i) }, () => { const w = min(300, max(170, V9.mide(tx, { f: 'n', w: 700, s: 58 }) + 60)); g.forma([...pRedondo(-w / 2, -56, w, 100, 40).slice(0, -1), [-w / 2 + 70, 44], [-w / 2 + 34, 82], [-w / 2 + 34, 44]].slice(0, -3), 'papel', { lw: 7, sem: h.i }); if (s > 0.8) g.txt(tx, 0, -5, { f: 'n', w: 700, s: g.entra(tx, w - 40, 58, { f: 'n', w: 700 }) }) })) }
        for (const x of CH) { g.forma([[x - 56, 640], [x + 56, 640], [x + 72, 1010], [x - 72, 1010]], 'papel', { lw: 9 }); g.forma(pRect(x - 74, 598, 148, 46), 'papel', { lw: 9 }); g.trazo([[x - 60, 730], [x + 60, 730]], { lw: 7 }) }
        const T = [[-60, SA], [-60, 1010]]; for (let i = 0; i < 4; i++) T.push([-60 + i * 300, 860 + 8 * i], [-60 + (i + 1) * 300, 1010]); T.push([1140, SA]); g.forma(T, 'papel', { lw: 10 })
        for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const x = 90 + i * 240, y = 1080 + j * 200; g.forma(pRect(x, y, 180, 140), 'papel', { lw: 7, sem: i + j * 4 }); g.trazo([[x + 90, y + 6], [x + 90, y + 134]], { lw: 5 }); g.trazo([[x + 6, y + 70], [x + 174, y + 70]], { lw: 5 }) }
        // la puerta con luz
        g.trazo([[-200, SA], [1300, SA]], { lw: 11 }); g.trama([[420, SA + 8], [660, SA + 8], [800, SA + 190], [280, SA + 190]], { rayas: true, den: 0.3 }); g.forma(pRect(400, SA - 400, 280, 400), 'tinta'); g.ia(540, SA - 112, 210, { tipo: 'robot', gesto: 'piensa' }); g.trazo([[380, SA], [380, SA - 420], [700, SA - 420], [700, SA]], { lw: 10 })
        const fx = mix(-120, 262, va(t, 3.1, 1.1, 'borde')); if (t > 3.1) g.ficha(fx, SA - 66, 62, vida(t, { llega: 4, espera: 0.75 })) })
      g.tiza(p.tit, 540, 826, { t0: 3.35, s: 104, f: 'n', cada: 0.045 }); g.tiza(p.hora, 540, 970, { t0: 4.15, s: 184, cada: 0.07 })
    }) }

  // ── 16 · manivela en el pecho: una vuelta, una respuesta. La mano suelta y la siguiente queda a medio salir
  { const VU = 0.88, T0 = 0.3, TS = T0 + VU * 2.52, LP = 184
    pieza('x-maqu-manivela', F, { pal: 'verde', sobre: true, hold: 5, que: 'Una manivela: con cada vuelta sale una respuesta; la mano suelta y la siguiente queda a medio salir', a: 'vos girás', b: 'si parás vos', c: 'para todo', salen: ['hola', '¿qué buscás?', '¿te sirve|el jueves?'] }, (g, t, p) => {
      const n = cl((t - T0) / VU, 0, 2.52), su = max(0, t - TS), f0 = 2.52 * TAU - PI / 2, f = su > 0 ? mix(f0, floor(f0 / TAU) * TAU + PI / 2 + TAU, va(su, 0.1, 0.3, 'in2')) + 0.5 * sin((su - 0.4) * 11) * exp(-max(0, su - 0.4) * 3.6) * (su > 0.4 ? 1 : 0) : n * TAU - PI / 2, MX = 742, MY = 1300, hx = MX + 98 * cos(f), hy = MY + 98 * sin(f), q = pose(t, 0, 'larga', 4.75); if (!q) return
      g.dib(540, 1300, q, () => { g.c.translate(-540, -1300); g.con('cartulina', () => {
        const hoja = (i, y, r = 0, dx = 0) => g.dib(430 + dx, y, { r }, () => { g.forma(pRect(-172, -LP / 2, 344, LP), 'papel', { sem: i }); const R = p.salen[i].split('|'), s = g.entra(p.salen[i], 300, R.length > 1 ? 78 : 88); R.forEach((x, j) => g.txt(x, 0, (j - (R.length - 1) / 2) * s * 1.06, { f: 'n', w: 800, s, c: TINTA })) })
        g.forma(pRect(170, 1140, 520, 300), 'tema', { sem: 1 }); g.forma(pRect(170, 1140, 520, 62), 'oscuro', { sombra: false }); g.forma(pRect(236, 1296, 388, 40), 'tinta', { sombra: false })
        for (let i = 0; i < 3; i++) { const k = cl(n - i); if (k <= 0) continue; const fin = T0 + (i + 1) * VU, c = t - fin - 0.02; if (k >= 1 && c > 0) { if (c < 0.85) hoja(i, 1318 + LP / 2 + 1500 * c * c, 0.3 * c * (i % 2 ? 1 : -1), (i % 2 ? 60 : -60) * c) } else g.recorta(o => o.rect(200, 1316, 480, 700), () => hoja(i, 1318 - LP / 2 + LP * k)) }
        g.forma(pRect(690, MY - 24, 40, 48), 'segundo'); g.forma(pCapsula([MX, MY], [hx, hy], 24, 20), 'claro', { sem: 2 }); g.forma(pElipse(MX, MY, 32, 32, 18), 'segundo'); g.forma(pElipse(hx, hy, 36, 36, 18), 'tinta', { sombra: false }); g.forma(pElipse(hx, hy, 24, 24, 18), 'papel', { sombra: false })
        const id = va(su, 0.02, 0.4, 'in2'); if (id < 1) g.objeto('mano', mix(hx, MX - 40, id) + 178 + 420 * id, hy + 12, { s: 420, agarra: su <= 0 }) }) })
      g.tira(p.a, 540, 232, { t0: 0.25, tf: TS + 0.1, s: 112 }); g.tira(p.b, 540, 232, { t0: TS + 0.35, tf: TS + 1.15, s: 112 }); g.tira(p.c, 540, 232, { t0: TS + 1.15, tf: 4.75, s: 120, tono: 'tema' })
    }) }

  // ── 17 · caja sorpresa: tres vueltas tranquilas, un día por vuelta; en la cuarta salta la tapa
  { const T0 = 0.15, VU = 0.72, TP = T0 + VU * 3 + 0.4
    pieza('x-maqu-caja-sorpresa', F, { pal: 'rojo', sobre: true, hold: 4.8, que: 'Una caja con manija gira tranquila tres días; al cuarto salta un papel que nadie esperaba', dias: ['lunes', 'martes', 'miércoles', 'jueves'], nota: 'mañana no vengo' }, (g, t, p) => {
      const q = pose(t, 0, 'corta', 4.55); if (!q) return; const u = t - TP, n = min((t - T0) / VU, (TP - T0) / VU), f = max(0, n) * TAU, tie = u < 0 ? va(t, TP - 0.4, 0.4, 'in2') : 0, X = 540, Y = 1475
      const al = u < 0 ? 0 : 200 * (1 - exp(-u * 7.5) * cos(u * 17)), ti = u < 0 ? 0 : 0.1 * sin(u * 13) * exp(-u * 3) - 0.035
      g.dib(X, Y, q, () => { g.con('cartulina', () => { g.c.translate(tie * 5 * sin(t * 60), 0)
        g.forma(pCapsula([170, 20], [228, 20], 13), 'segundo'); const hy = 20 + 74 * sin(f - PI / 2); g.forma(pCapsula([228, 20], [228, hy], 13), 'segundo', { sem: 2 }); g.forma(pElipse(244, hy, 30, 24, 16), 'papel')
        if (u >= 0) { const yT = -110 - al, V = 7; for (let i = 0; i < V; i++) { const a = mix(-96, yT + 60, i / V), b = mix(-96, yT + 60, (i + 1) / V), s = i % 2 ? 1 : -1, d = ti * 260 * (i / V); g.forma([[-s * 62 + d, a - 8], [s * 62 + d, b - 8], [s * 62 + d, b + 12], [-s * 62 + d, a + 12]], i % 2 ? 'papel' : 'segundo', { sombra: false, sem: i }) } }
        g.forma(pRect(-176, -112, 352, 224), 'tema', { sem: 1 }); g.forma(pRect(-176, -20, 352, 34), 'oscuro', { sombra: false }); g.forma(pElipse(0, -2, 48, 48, 24), 'papel', { sombra: false }); g.setter(0, -2, 44, {})
        const ab = u < 0 ? -0.05 * tie * abs(sin(t * 40)) : -2.1 + 0.3 * exp(-u * 5) * cos(u * 20); g.dib(-184, -112, { r: ab }, () => g.forma(pRect(0, -36, 368, 38), 'oscuro', { sem: 4 }))
        if (u >= 0) g.dib(ti * 260, -110 - al, { r: ti }, () => { g.forma(pRect(-370, -92, 740, 172), 'papel', { sem: 6 }); g.txt(p.nota, 0, -4, { f: 'k', w: 700, s: g.entra(p.nota, 660, 100, { f: 'k', w: 700 }), c: TINTA }) }) }) })
      p.dias.slice(0, 4).forEach((s, i) => g.tira(s, 540, 232, { t0: i < 3 ? T0 + i * VU : T0 + 3 * VU, tf: i < 3 ? T0 + (i + 1) * VU : 4.55, s: 120, cambia: 2, tono: i === 3 && u >= 0 ? 'tema' : null }))
    }) }

  // ── 18 · brazo de tijera: se estira de un golpe, agarra la ficha del otro lado y vuelve con ella
  { const N = 5, L = 200, Y = 1300, X0 = 150, TG = 1.5
    pieza('x-maqu-brazo', F, { pal: 'petroleo', sobre: true, hold: 4.3, que: 'Un brazo de tijera se estira por todo el pecho, agarra la ficha del otro lado y vuelve con ella', a: 'llega antes' }, (g, t, p) => {
      const q = pose(t, 0, 'corta', 4.05); if (!q) return
      const x1 = 330 - 44 * va(t, 0.8, 0.3, 'sua') + 514 * va(t, 1.18, 0.3, 'out5') - 380 * va(t, 1.8, 0.62, 'io5'), w = (x1 - X0) / N, h = sqrt(max(0, L * L - w * w)), ci = va(t, TG, 0.12, 'in2'), xf = t < TG ? 948 - 0 : x1 + 104
      g.con('cartulina', () => {
        const F0 = pose(t, 0.12, 'corta'); if (F0) g.ficha(xf, Y, 78 * F0.s, vida(t, { llega: 0.3, espera: 2.2 }))
        const P = (i, s) => [X0 + i * w, Y + s * h / 2]; for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const a = P(i, i % 2 ? -s : s), b = P(i + 1, i % 2 ? s : -s); g.forma(pCapsula(a, b, 17), s < 0 ? 'claro' : 'papel', { sem: i + s, lw: 5 }) }
        for (let i = 0; i <= N; i++) { for (const s of [-1, 1]) g.forma(pElipse(...P(i, s), 11, 11, 12), 'tinta', { sombra: false }); if (i < N) g.forma(pElipse(X0 + (i + 0.5) * w, Y, 11, 11, 12), 'tinta', { sombra: false }) }
        // la pinza
        for (const s of [-1, 1]) { g.forma(pCapsula(P(N, s), [x1 + 26, Y + s * 26], 15), 'papel', { sombra: false }); g.dib(x1 + 26, Y + s * 22, { r: s * (0.5 - 0.42 * ci) }, () => g.forma(pSuave([[-12, 0], [10, s * 74], [80, s * 96], [150, s * 62], [138, s * 44], [80, s * 66], [34, s * 50], [18, 0]], 5), 'tema', { sem: s + 3 })) }
        g.dib(X0 - 60, Y, { s: q.s, r: q.r }, () => { g.forma(pRedondo(-100, -150, 180, 300, 26), 'tema', { sem: 9 }); g.forma(pElipse(-12, 0, 66, 66, 28), 'papel', { sombra: false }); g.ia(-12, 0, 92) }) })
      g.tira(p.a, 540, 232, { t0: TG + 0.12, tf: 4.05, s: 124 })
    }) }

  // ── 19 · molinete: con viento gira; el viento afloja y se queda quieto con la paleta escrita de frente
  { const W0 = 13, TA = 1.35, DU = 1.9, giro = t => { const x = cl((t - TA) / DU); return -(W0 * DU / 3 * (1 - x) ** 3 + W0 * max(0, TA - t)) }
    pieza('x-maqu-molinete', F, { pal: 'azul', sobre: true, hold: 4.9, que: 'Un molinete de papel gira con el viento; el viento afloja y se queda quieto', a: 'publicás', b: 'no publicás', c: 'no gira', paleta: 'mensajes' }, (g, t, p) => {
      const X = 540, Y = 1350, R = 290
      for (let i = 0; i < 4; i++) { const u = (t * 1.5 + i * 0.27) % 1, y = [1130, 1230, 1400, 1490][i]; if (t < TA + 0.25 && t > 0.1) g.trazo(ondas(0, 1, 14, k => [mix(-260, 1100, u) + k * 230, y + 12 * sin(k * 5 + i)]), { lw: 9 }) }
      g.recorte(X, Y, { t0: 0, tf: 4.65, modo: 'larga' }, () => { g.forma(pRect(-13, 0, 26, 420), 'segundo'); g.dib(0, 0, { r: giro(t) }, () => { for (const i of [2, 1, 3, 0]) g.dib(0, 0, { r: i * PI / 2 }, () => { g.forma([[0, 0], [58, -124], [R, -132], [R - 34, -8]], i % 2 ? 'tema' : 'papel', { sem: i }); g.forma([[0, 0], [R - 34, -8], [70, 46]], i % 2 ? 'oscuro' : 'segundo', { sem: i + 4, sombra: false }); if (!i && t > 0.38) g.txt(p.paleta, 160, -72, { f: 'n', w: 800, s: g.entra(p.paleta, 200, 66), c: TINTA }) }); g.forma(pElipse(0, 0, 30, 30, 18), 'tinta') }) })
      g.tira(p.a, 540, 232, { t0: 0.2, tf: TA, s: 116 }); g.tira(p.b, 540, 232, { t0: TA + 0.15, tf: TA + DU - 0.1, s: 116 }); g.tira(p.c, 540, 232, { t0: TA + DU - 0.1, tf: 4.65, s: 124, tono: 'tema' })
    }) }

  // ── 20 · pantógrafo: la mano escribe chiquito en una punta y la otra lo traza enorme
  { const FX = [104, 1484], RZ = 2.55, L = 432, O = [640, 1380], E = 92, D0 = [[0, 0], [0.32, -1], [0.45, -2], [0.24, -1.9], [0.12, -0.6], [0.1, 0], [0.3, -0.75], [0.58, -0.98], [0.76, -0.6], [0.8, -0.06], [1.02, -0.06], [1.2, -0.5], [1.48, -0.96], [1.22, -0.86], [1.14, -0.36], [1.36, -0.02], [1.66, -0.36], [1.62, -0.84], [1.84, -0.8], [2.14, -1.3], [2.26, -1.98], [2.08, -1.9], [2.02, -0.6], [2.2, -0.02], [2.5, -0.4], [2.94, -0.94], [2.62, -0.88], [2.5, -0.34], [2.72, -0.02], [3.02, -0.5], [3.08, -0.92], [3.06, -0.3], [3.24, 0], [3.5, -0.24]]
    const G = curva(D0.map(([x, y]) => [O[0] - 40 + x * E, O[1] - 40 + y * E]), 8), aT = ([x, y]) => [FX[0] + (x - FX[0]) / RZ, FX[1] + (y - FX[1]) / RZ], C = G.map(aT)
    pieza('x-maqu-pantografo', F, { pal: 'azul', sobre: true, hold: 5.2, que: 'Un pantógrafo: la mano escribe chiquito y la otra punta lo traza enorme', a: 'lo hacés una vez', b: 'y sale en grande' }, (g, t, p) => {
      const q = pose(t, 0, 'corta', 4.95); if (!q) return; const k = va(t, 0.5, 2.5, 'sua'), P = punto(G, k).slice(0, 2), T = aT(P), d = hypot(P[0] - FX[0], P[1] - FX[1]), a = atan2(P[1] - FX[1], P[0] - FX[0]) - Math.acos(min(1, d / 2 / L)), A = [FX[0] + cos(a) * L, FX[1] + sin(a) * L], m = (u, v, z) => [mix(u[0], v[0], z), mix(u[1], v[1], z)], B = m(FX, A, 1 / RZ), Q = m(A, P, 1 / RZ)
      g.dib(540, 1300, q, () => { g.c.translate(-540, -1300); g.con('cartulina', () => {
        g.forma(pRect(556, 1138, 440, 300), 'papel', { sem: 1 }); g.forma(pRect(244, 1356, 190, 128), 'papel', { sem: 2 })
        if (k > 0.002) { g.trazo(G, { k, lw: 20, c: g.tono('tema'), fija: true }); g.trazo(C, { k, lw: 8, c: 'tinta', fija: true }) }
        // terminó: el aparato se retira y quedan los dos dibujos solos
        const fu = va(t, 3.15, 0.4, 'in2'); if (fu >= 1) return; g.c.translate(-1050 * fu, 60 * fu)
        for (const [u, v, c] of [[B, T, 'claro'], [T, Q, 'claro'], [FX, A, 'tema'], [A, P, 'tema']]) g.forma(pCapsula(u, v, 14), c, { sem: 3 }); for (const u of [A, B, Q]) g.forma(pElipse(...u, 13, 13, 14), 'tinta', { sombra: false }); g.forma(pElipse(...FX, 34, 34, 18), 'tinta'); g.forma(pElipse(...P, 20, 20, 16), 'papel')
        g.dib(T[0], T[1], { r: 0.9 }, () => g.forma([[0, 0], [16, -34], [16, -120], [-16, -120], [-16, -34]], 'claro', { sem: 5 })); g.objeto('mano', T[0] - 172, T[1] + 66, { s: 330, espejo: true, r: -14, agarra: true }) }) })
      g.tira(p.a, 540, 232, { t0: 0.35, tf: 3.3, s: 112 }); g.tira(p.b, 540, 232, { t0: 3.3, tf: 4.95, s: 112, tono: 'tema' })
    }) }
}
