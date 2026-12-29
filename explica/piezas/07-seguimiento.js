// Familia 07 · El seguimiento: volver a escribir. Tirones, empujones a tiempo, puntadas, rondas y retomar donde quedó
{ const { pieza, familia, nuevo, pr, va, mix, cl, rnd, col, bez, curva, punto, parcial, vida, paso, pose, pRect, pRedondo, pElipse, pSuave, pCapsula, TINTA, TIZA, CREMA, TEMA, TAU } = V9, { abs, sin, cos, min, max, floor, sqrt, PI, atan2, hypot, exp } = Math
  const F = 'seguimiento', G = PI / 180, ruta = (c, q) => q.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))
  // valor por claves: [[t, v], [t, v, curva], …]
  const clave = (t, K) => { let i = 1; while (i < K.length && t >= K[i][0]) i++; if (i >= K.length) return K.at(-1)[1]; const a = K[i - 1], b = K[i]; return mix(a[1], b[1], va(t, a[0], b[0] - a[0], b[2] || 'sua')) }
  const golpe = (t, t0, d) => t > t0 && t < t0 + d ? sin((t - t0) / d * PI) : 0
  familia(F, 'El seguimiento', 'Volver a escribir: los toques, la distancia entre uno y otro y retomar donde quedó.')

  // ── 1 · barrilete: se viene abajo, un tirón corto lo levanta. La cámara sube con él
  { const T = [0.85, 2.05, 3.2], KY = [[0, 700], [0.9, 1080, 'in2'], [1.45, 640, 'out'], [2.1, 830, 'in2'], [2.7, 230, 'out'], [3.25, 390, 'in2'], [4.15, -180, 'out']], KX = [[0, 720], [0.9, 640], [1.45, 740], [2.1, 660], [2.7, 750], [3.25, 690], [4.15, 610]]
    const KR = [[0, 0.12], [0.9, 0.95, 'in2'], [1.15, -0.12, 'out'], [1.45, 0], [2.1, 0.7, 'in2'], [2.35, -0.12, 'out'], [2.7, 0], [3.25, 0.5, 'in2'], [3.5, -0.1, 'out'], [4.15, 0.06]], KK = [[0, 0.2], [0.9, 0.78], [1.4, 0.4], [2.1, 0.66], [2.6, 0.2], [3.25, 0.4], [3.9, 0]], KS = [[0, 120], [0.85, 330], [0.98, 0], [1.4, 20], [2.05, 260], [2.18, 0], [2.6, 20], [3.2, 230], [3.33, 0], [4.2, 26]]
    const est = t => { const r = clave(t, KR) + (t > 4 ? 0.05 * sin((t - 4) * 3) : 0); return [clave(t, KX) + (t > 4.1 ? 16 * sin((t - 4.1) * 2.2) : 0), clave(t, KY), r] }, cola = t => { const [x, y, r] = est(t); return [x - sin(r) * 236, y + cos(r) * 236] }, NUBE = pSuave([[-190, 44], [-176, -28], [-84, -46], [-30, -112], [72, -92], [104, -38], [186, -24], [190, 44]], 6)
    pieza('x-segu-barrilete', F, { pal: 'petroleo', hold: 6, que: 'Un barrilete se viene abajo y cada tirón del hilo lo deja más arriba', tit: 'Un tirón y|vuelve a *subir' }, (g, t, p) => {
      const cy = clave(t, [[0, 960], [1.2, 960], [2.8, 700], [3.2, 680], [4.7, -260]]), tir = T.reduce((a, s) => a + va(t, s, 0.14) * (1 - va(t, s + 0.22, 0.45, 'sua')), 0), [x, y, r] = est(t)
      g.cam(540, cy, 1, 0, () => {
        for (const [a, b, s, f] of [[180, 560, 1, 0.35], [930, 1250, 0.8, 0.3], [900, 10, 1.15, 0.35], [130, -170, 0.9, 0.3]]) g.dib(a + 14 * t, b + (cy - 960) * f, { s }, () => g.forma(NUBE, 'segundo', { som: [0, -22], den: 0.25 }))
        const m = { s: 640, espejo: true, agarra: true, r: -40 + tir * 10 }, mx = 190 - tir * 80, my = 1600 + tir * 95, b = g.objeto('mano', mx, my, { ...m, capa: 'atras' }), h = b.en(-318, -6), sg = clave(t, KS)
        g.trazo(bez(h, [mix(h[0], x, 0.3), mix(h[1], y, 0.3) + sg], [mix(h[0], x, 0.72), mix(h[1], y, 0.72) + sg], [x, y], 30), { lw: 7 })
        // el carrete: dos topes y el hilo enrollado
        g.dib(h[0], h[1], { r: 0.72 - tir * 0.17 }, () => { g.forma(pRect(-19, -170, 38, 340), 'papel', { lw: 6 }); g.forma(pRect(-50, -112, 100, 224), 'segundo', { lw: 6 }); for (let i = 0; i < 6; i++) g.trazo([[-48, -92 + i * 37], [48, -78 + i * 37]], { lw: 5, fija: true }); for (const s of [-1, 1]) g.forma(pRedondo(-72, s * 124 - 16, 144, 32, 14), 'tema', { lw: 6 }) }); g.objeto('mano', mx, my, { ...m, capa: 'delante' })
        // la cola repite por dónde pasó el barrilete
        const Q = Array.from({ length: 19 }, (_, i) => { const [u, v] = cola(max(0, t - i * 0.032)); return [u + sin(t * 5 - i * 0.6) * i * 2.4, v + i * 21] }); g.trazo(curva(Q, 4), { lw: 7 })
        for (const i of [5, 10, 15]) { const [u, v] = Q[i], a = atan2(Q[i + 1][1] - Q[i - 1][1], Q[i + 1][0] - Q[i - 1][0]); g.dib(u, v, { r: a + PI / 2 }, () => g.forma([[0, 0], [-46, -26], [-46, 26], [0, 0], [46, -26], [46, 26]], 'tema', { lw: 5 })) }
        g.dib(x, y, { r }, () => { g.forma([[0, -230], [178, -40], [0, 236], [-178, -40]], 'tema', { som: [-30, -20] }); g.trazo([[0, -230], [0, 236]], { lw: 5 }); g.trazo([[-178, -40], [178, -40]], { lw: 5 }); g.ficha(0, -40, 84, t > 3.95 ? {} : { e: 'espera', k: clave(t, KK) }) })
      })
      g.titular(p.tit, 90, 230, { t0: 4.2, clave: 4.75, s: 138 })
    }) }

  // ── 2 · hamaca: la misma mano la frena o la manda arriba, según cuándo empuja
  { const C = [550, 720], L = 610, E = [[0, -0.5], [0.6, 0.44], [0.9, -0.05, 'in2'], [1.06, 0.08, 'out'], [1.24, -0.03], [1.42, 0], [2.05, 0], [2.55, 0.3], [3.1, -0.32], [3.7, 0.54], [4.3, -0.52], [4.95, 0.76], [5.65, -0.7], [6.4, 0.7]], an = t => clave(t, E)
    // lado izquierdo de la ficha: ahí apoya la mano
    const toca = t => { const a = an(t), d = L - 90; return [C[0] + sin(a) * d - 90, C[1] + cos(a) * d] }, SIGUE = [[0.9, 1.45], [2.05, 2.28], [3.1, 3.32], [4.3, 4.5]], CAMINO = [[0.35, [-330, 1270]], ...SIGUE.flatMap(([a, b], i) => i === 1 ? [[1.75, [270, 1270]], [a, toca(a)], [b, toca(b)]] : i === 2 ? [[2.75, toca(a)], [a, toca(a)], [b, toca(b)]] : i === 3 ? [[3.85, toca(a)], [a, toca(a)], [b, toca(b)]] : [[a, toca(a)], [b, toca(b)]]), [5.1, [-10, 1290]]]
    pieza('x-segu-hamaca', F, { pal: 'rojo', hold: 6.4, que: 'La misma mano frena la hamaca a destiempo y, esperando a que vuelva, la manda cada vez más alto', tit: 'No es insistir.|Es *cuándo' }, (g, t, p) => {
      const a = an(t), s = SIGUE.find(q => t >= q[0] && t < q[1]), m = s ? toca(t) : [0, 1].map(j => clave(t, CAMINO.map(q => [q[0], q[1][j]])))
      g.piso(1560)
      // hasta dónde llegó cada vez: el arco crece y deja una raya
      const u = (q, b) => [C[0] + sin(b) * q, C[1] + cos(b) * q], tope = max(0, ...[[2.05, 2.55, 0.3], [3.4, 3.7, 0.54], [4.62, 4.95, 0.76]].map(([a, b, v]) => t >= b ? v : t >= a && an(t) > 0 ? an(t) : 0)); if (tope > 0.02) g.trazo(Array.from({ length: 24 }, (_, i) => u(L + 78, tope * i / 23)), { lw: 7, dash: [20, 20], fija: true, c: 'tema' })
      ;[[2.55, 0.3], [3.7, 0.54], [4.95, 0.76]].forEach(([T, b]) => g.trazo([u(L + 52, b), u(L + 110, b)], { t0: T, d: 0.12, lw: 14, c: 'tema' }))
      for (const x of [-106, 106]) g.trazo([[C[0] + x, 700], [C[0] + x * cos(a) + L * sin(a), C[1] - x * sin(a) + L * cos(a)]], { lw: 7 })
      g.dib(...C, { r: -a }, () => { g.forma(pRect(-144, L, 288, 36), 'tema', { som: [0, -12] }); g.ficha(0, L - 92, 90, { e: t > 4.85 ? 'llena' : 'espera', k: clave(t, [[0, 0.1], [0.9, 0.15], [1.2, 0.6], [2.05, 0.66], [2.5, 0.42], [3.1, 0.45], [3.6, 0.2], [4.3, 0.2], [4.9, 0]]) }) })
      g.forma(pRect(-60, 670, 1200, 62), 'tema', { som: [0, -18] })
      g.objeto('mano', m[0] - 440 * 0.7, m[1] + 20, { s: 630, espejo: true })
      if (t > 0.9 && t < 1.2) for (const v of [-2.05, -1.62, -1.2]) g.trazo([116, 178].map(q => [m[0] + 90 + cos(v) * q, m[1] + sin(v) * q]), { lw: 10 })
      g.titular(p.tit, 90, 220, { t0: 4.5, clave: 5.25, s: 122 })
    }) }

  // ── 3 · bomba de mano en corte: cada bajada sube un tramo; paran una antes
  { const X = 500, N = [1560, 1400, 1240, 1080, 920], T = [0.3, 0.95, 1.6, 2.25], CAE = 3.5, PISO = 1190
    pieza('x-segu-bomba-agua', F, { pal: 'petroleo', hold: 5.8, que: 'Una bomba de mano en corte: el agua sube un tramo por bajada, paran una antes y todo vuelve al fondo', tit: 'Frenaste|una *antes' }, (g, t, p) => {
      const ba = T.reduce((a, s) => a + va(t, s, 0.3, 'sua') - va(t, s + 0.32, 0.28, 'sua'), 0), cae = va(t, CAE, 0.62, 'in2'), n = T.reduce((a, s, i) => mix(a, N[i + 1], va(t, s + 0.05, 0.36)), N[0]), ny = mix(n, N[0], cae) + (t > 2.7 && t < CAE ? 5 * sin(t * 15) : 0), an = mix(-0.33, 0.36, ba)
      // tierra y pozo
      g.forma(pRect(-60, PISO, 1200, 800), 'segundo', { som: [0, 0], trama: 0.2 }); g.forma(pRedondo(X - 290, 1450, 580, 330, 90), 'papel', { som: [40, 34] })
      const ag = (x0, x1, y, y1) => { const q = []; for (let i = 0; i <= 12; i++) q.push([mix(x0, x1, i / 12), y + 7 * sin(i * 1.4 + paso(t, 12) * 6)]); return [...q, [x1, y1], [x0, y1]] }
      g.recorta(c => ruta(c, pRedondo(X - 284, 1456, 568, 318, 86)), () => g.forma(ag(X - 290, X + 290, 1580, 1800), 'claro', { lw: 6 }))
      // caño
      g.forma([[X - 60, 700], [X - 250, 700], [X - 290, 745], [X - 290, 880], [X - 176, 880], [X - 176, 826], [X - 60, 826]], 'tema', { som: [0, -20] }); g.forma([[X - 60, 732], [X - 236, 732], [X - 256, 758], [X - 256, 884], [X - 208, 884], [X - 208, 796], [X - 60, 796]], 'papel', { lw: 5 })
      g.forma(pRect(X - 116, 620, 232, 1050), 'tema', { som: [-18, 0] }); g.forma(pRect(X - 78, 650, 156, 1024), 'papel', { lw: 5 }); g.poli(pRect(X - 124, 735, 52, 58), g.P.bg)
      g.trazo([[X, 560], [X, 700 - 60 * ba]], { lw: 16 }); g.forma(pRect(X - 70, 700 - 60 * ba - 44, 140, 32), 'tinta', { lw: 4 })
      g.recorta(c => c.rect(X - 76, 600, 152, 1072), () => g.forma(ag(X - 80, X + 80, ny, 1720), 'claro', { lw: 6 }))
      // un renglón por tramo; el último es el que faltó
      ;[...N.slice(1), 762].forEach((y, i) => g.trazo([[X + 140, y], [X + 214, y]], { lw: t >= T[i] + 0.3 ? 12 : 6, c: t >= T[i] + 0.3 ? 'tinta' : g.P.mu, fija: true }))
      const u = t - CAE - 0.62; g.ficha(X, ny - 34 - 60 * golpe(t, CAE + 0.62, 0.3), 66, u > 0.2 ? { e: 'perdida' } : { e: 'espera', k: 0.12 + 0.7 * cae })
      g.forma(pRect(X - 140, 580, 280, 50), 'tema', { som: [0, -14] })
      // palanca y mano
      const H = [X + 96 + cos(an) * 330, 600 + sin(an) * 330]; g.forma(pCapsula([X - 30, 600 - sin(an) * 110], H, 22, 26), 'oscuro', { lw: 5 }); g.forma(pElipse(X + 96, 600, 32, undefined, 20), 'papel', { lw: 5 })
      const se = va(t, 2.8, 0.45, 'in2'); if (se < 1) g.objeto('mano', H[0] + 190 + se * 420, H[1] + 6 + se * 40, { s: 520, agarra: t < 2.8, r: -4 })
      g.piso(PISO, { x0: -60, x1: X - 124, raya: false }); g.piso(PISO, { x0: X + 124, x1: 1140, raya: false }); g.objeto('balde', X - 236, PISO - 114, { s: 190 })
      g.titular(p.tit, 90, 220, { t0: 4.15, clave: 4.75, s: 140 })
    }) }

  // ── 4 · un compás camina por la línea de los días: cada paso es el doble del anterior
  { const Y = 1450, L = 720, DIA = [1, 2, 4, 8, 16], X = DIA.map(d => 92 + (d - 1) * 59), S = [[0.5, 0.65], [1.45, 0.85], [2.65, 1.1]]
    const pata = (g, H, q, tn) => { const a = atan2(q[1] - H[1], q[0] - H[0]), n = [-sin(a), cos(a)], en = (f, w) => [mix(H[0], q[0], f) + n[0] * w, mix(H[1], q[1], f) + n[1] * w]; g.forma([en(0.8, 9), en(1, 0), en(0.8, -9)], 'tinta', { lw: 4, sombra: false }); g.forma([en(0, 34), en(0.55, 26), en(0.84, 17), en(0.84, -17), en(0.55, -26), en(0, -34)], tn, { som: [-14, 0] }) }
    pieza('x-segu-aire', F, { pal: 'rojo-plano', hold: 5.6, que: 'Un compás camina por la línea de los días; cada paso abre el doble que el anterior y deja marcado el contacto', tit: 'Cada vez,|más *aire', dia: 'día' }, (g, t, p) => {
      const j = S.filter(([T]) => t >= T).length - 1, k = j < 0 ? 1 : va(t, ...S[j], 'viaje')
      // el pie de atrás pasa por delante del que apoya
      const ap = X[j < 0 ? 0 : j + 1], li = j < 0 ? X[1] : mix(X[j], X[j + 2], k), alza = j < 0 ? 0 : sin(k * PI) * 70, A = [ap, Y], B = [li, Y - alza], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = hypot(B[0] - A[0], B[1] - A[1]) / 2, H = [m[0], m[1] - sqrt(L * L - d * d)]
      // el aire de cada espacio: medio disco del tamaño del paso
      for (let i = 0; i < 4; i++) { const r = (X[i + 1] - X[i]) / 2, c = X[i] + r, u = i ? (j > i - 1 ? 1 : j === i - 1 ? cl((li - X[i]) / (2 * r)) : 0) : 1; if (u > 0.02) g.forma([...pElipse(c, Y, r, r, 40, PI, PI + PI * u), [c - r + 2 * r * u, Y]], i % 2 ? 'claro' : 'segundo', { lw: 6, sem: i, som: [-r * 0.12, 0] }) }
      g.trazo([[-40, Y], [1120, Y]], { lw: 13, fija: true })
      const n = j < 0 ? 2 : j + 2 + (k >= 1 ? 1 : 0); X.slice(0, n).forEach((x, i) => { g.setter(x, Y + 4, 46); g.txt(String(DIA[i]), min(x, 976), Y + 92, { s: i > 2 ? 116 : 84, f: 'n', w: 800 }) }); g.txt(p.dia, 66, Y + 206, { s: 84, f: 'n', w: 700, a: 'i', c: g.P.mu })
      const de = j < 0 || j % 2 ? [B, A] : [A, B]; pata(g, H, de[0], 'claro'); pata(g, H, de[1], 'tema'); g.forma(pRedondo(H[0] - 17, H[1] - 122, 34, 92, 12), 'tinta', { lw: 4 }); g.forma(pElipse(H[0], H[1], 56, 56, 30), 'papel'); g.circ(H[0], H[1], 13, TINTA)
      g.titular(p.tit, 90, 220, { t0: 2.75, clave: 3.75, s: 150 })
    }) }

  // ── 5 · la ronda: cuando el circuito se alarga, los que visitó primero se vacían antes de que vuelva
  { const X0 = 360, X1 = 720, Y0 = 600, H0 = 470, H1 = 1010, R = 110, VEL = 1020, FILA = i => Y0 + 84 + i * 168, TE = 1.45
    // el circuito, desde el medio de arriba y en el sentido del reloj
    const pista = h => { const e = (x, y, a) => pElipse(x, y, R, R, 12, a, a + PI / 2), y1 = Y0 + h; return [[540, Y0], ...e(X1 - R, Y0 + R, -PI / 2), ...e(X1 - R, y1 - R, 0), ...e(X0 + R, y1 - R, PI / 2), ...e(X0 + R, Y0 + R, PI), [540, Y0]] }, LAR = h => V9.largo(pista(h)).at(-1)
    const L0 = LAR(H0), L1 = LAR(H1), donde = (i, iz, h) => { const d = (X1 - X0) / 2 - R + PI * R / 2 + FILA(i) - Y0 - R; return iz ? LAR(h) - d : d }
    // a cada una: cuándo la visita. Si se vació antes de la vuelta siguiente, ya no la recupera
    const LE = Array.from({ length: 12 }, (_, j) => { const i = j % 6, iz = j > 5, vieja = i < 3, vis = []; if (vieja) vis.push(TE - (L0 - donde(i, iz, H0)) / VEL); for (let n = 0; n < 3; n++) vis.push(TE + n * L1 / VEL + donde(i, iz, H1) / VEL); return { i, iz, vieja, vis, ag: [1, 4, 8, 11].includes(j) ? 3.6 : 1.7 + 0.25 * rnd(j, 5), nace: TE + 0.1 + i * 0.1 } })
    const estado = (f, t) => { let u = f.vieja ? f.vis[0] - 0.9 : f.nace - 0.3; for (const v of f.vis) { if (v - u > f.ag) return t >= u + f.ag ? 1 : max(0, t - u) / f.ag; if (t < v) break; u = v } return cl((t - u) / f.ag) }
    pieza('x-segu-ronda', F, { pal: 'verde-plano', hold: 5.8, que: 'El setter da la vuelta a tiempo con seis leads; el circuito se alarga, son doce, y cuando vuelve a pasar la mayoría ya se vació', tit: 'No llegás a la|segunda *vuelta' }, (g, t, p) => {
      const h = mix(H0, H1, va(t, TE - 0.22, 0.8, 'viaje')), P = pista(h), l = LAR(h), s = (t - TE) * VEL, q = punto(P, s < 0 ? (1 + s / l + 1) % 1 : (s / l) % 1)
      g.trazo(P, { lw: 86, c: 'tinta', fija: true }); g.trazo(P, { lw: 72, c: 'segundo', fija: true }); g.trazo(P, { lw: 6, c: 'tinta', dash: [30, 26], fija: true })
      for (const f of LE) { if (!f.vieja && t < f.nace) continue; const k = estado(f, t), v = f.vis.find(a => t >= a && t < a + 0.2 && estado(f, a + 0.01) < 0.1); g.ficha(f.iz ? X0 - 132 : X1 + 132, FILA(f.i), 66, k >= 1 ? { e: 'perdida' } : { e: 'espera', k, s: (f.vieja ? 1 : pr(t, f.nace, 0.18)) * (v ? 1 + 0.14 * golpe(t, v, 0.2) : 1) }) }
      g.setter(q[0], q[1], 96, { r: q[2] / G })
      g.titular(p.tit, 90, 210, { t0: 2.7, clave: 3.9, s: 124 })
    }) }

  // ── 6 · el mismo pendiente pasa de hoja en hoja, más chico y más abajo, hasta que no está
  { const X = 540, Y = 420, W2 = 420, AL = 1190, FL = [1.45, 2.65, 3.75], D = 0.5, FILA = i => 420 + i * 122, LET = [[128, 330, 0], [92, 664, 2], [60, 1030, 5], [0, 1080, 6]]
    const garab = i => { const n = 26 + floor(rnd(i, 1) * 16), q = []; for (let j = 0; j <= n; j++) q.push([-250 + j * 13.5, (j % 2 ? -1 : 1) * (6 + 16 * rnd(j + i * 40, 2)) + 4 * sin(j)]); return curva(q, 4) }, GAR = Array.from({ length: 28 }, (_, i) => garab(i))
    pieza('x-segu-pasa-hoja', F, { pal: 'rojo-mesa', hold: 5.8, que: 'El mismo pendiente se copia en la hoja de cada día, más chico y más abajo, hasta que en una ya no está', dias: ['lunes', 'martes', 'miércoles', 'jueves'], nota: 'Escribirle a Caro' }, (g, t, p) => {
      const hoja = (i, T) => { g.txt(p.dias[i] || '', -340, 130, { s: g.entra(p.dias[i] || ' ', 660, 150, { f: 'k', w: 700 }), f: 'k', w: 700, a: 'i', c: g.P.ac }); g.trazo([[-340, 236], [340, 236]], { lw: 5, c: 'tinta', fija: true })
        const [s, y, n] = LET[i]; for (let j = 0; j < n; j++) g.en(-30, (i > 2 ? 330 : 318) + j * (i > 1 ? 122 : 128), {}, () => g.trazo(GAR[i * 7 + j], { lw: 6, c: g.P.mu, fija: true, t0: T + j * 0.05, d: 0.2 }))
        const r = s ? max(28, s * 0.42) : 46; if (s) { g.ficha(-340 + r, y, r, { e: i ? 'espera' : 'llena', k: [0, 0.35, 0.75][i] }); g.en(-340 + r * 2 + 26, y, { r: -0.02 }, () => g.escribe(p.nota, 0, 0, { t0: T, s, an: 640 - r * 2, cps: i ? 44 : 22 })) } else if (t > T + 0.7) g.ficha(-340 + r, y, r, { e: 'perdida' }) }
      const papel = (k, tn, fn) => { const s = cos(k * PI), an = 1 + 0.1 * sin(k * PI); g.con('cartulina', () => g.forma([[-W2, 0], [W2, 0], [W2 * an, AL * s], [-W2 * an, AL * s]], tn, { fija: true, som: k > 0 && k < 1 && s > 0 ? [0, -70 * sin(k * PI)] : undefined })); if (fn && s > 0.02) g.en(0, 0, { sy: s }, () => { g._papel = true; fn(); g._papel = false }) }
      g.camara([[0, 540, 960, 1], [4.3, 545, 1150, 1.1, 1.3, 'mesa']], () => g.dib(X, Y, { r: -0.025 }, () => {
        const i = FL.filter(T => t >= T).length, u = i ? va(t, FL[i - 1], D, 'sua') : 1
        g.dib(8, 14, {}, () => papel(0, 'segundo')); papel(1, 'segundo'); if (i < 3) papel(0, 'papel')
        papel(0, 'papel', () => hoja(i, i ? FL[i - 1] + 0.32 : 0.15))
        if (u < 1) papel(u, u > 0.5 ? 'segundo' : 'papel', () => hoja(i - 1, -9))
        for (let j = 0; j < 12; j++) g.con('lamina', () => { const x = -374 + j * 68; g.circ(x, 26, 9, TINTA); g.trazo(pElipse(x, 0, 11, 34, 14, 0.4, TAU - 0.9), { lw: 8, c: 'tinta', fija: true }) })
      }))
    }) }

  // ── 7 · tres visitas a la misma puerta, con otro cielo y otro cartel; a la tercera se abre
  { const V = [0, 2.1, 4.15], X = 468, P = 1510, ABRE = 5.35, verde = k => col(TEMA.verde, k > 0 ? CREMA : TINTA, abs(k))
    const CIELO = [[verde(0.62), 290, 430, 78], [verde(0.3), 186, 1040, 78], [verde(-0.35), 300, 420, 64]]
    pieza('x-segu-tres-visitas', F, { pal: 'verde-teatro', hold: 7, que: 'El setter golpea la misma puerta tres veces, cada una con otro cielo y otro cartel; la tercera se abre', carteles: ['¿Pudiste|verlo?', 'Te dejo|esto', '¿Lo vemos|el jueves?'] }, (g, t, p) => {
      CIELO.forEach(([c, x, y, r], i) => { const k = i ? va(t, V[i] - 0.42, 0.42, 'borde') : 1; if (k <= 0) return; g.c.save(); g.c.translate(0, (k - 1) * 1540); g.forma(pRect(-40, -60, 1160, 1580), c, { fija: true, sem: i }); g.forma(pElipse(x, y, r, r, 30), 'papel'); if (i === 2) { g.forma(pElipse(x + 34, y - 16, r * 0.86, r * 0.86, 30), c, { sombra: false }); for (let j = 0; j < 14; j++) g.circ(120 + rnd(j, 3) * 480, 300 + rnd(j, 4) * 620, 4 + 4 * rnd(j, 5), CREMA) } g.c.restore() })
      g.tablas(P)
      const D = { s: 400, k: va(t, ABRE, 0.55, 'paneo') * 1.04 }, dx = 790, dy = P - 357, ti = golpe(t, V[0] + 0.75, 0.14) + golpe(t, V[1] + 0.75, 0.14) + golpe(t, V[2] + 0.75, 0.14)
      g.forma([[540, 640], [560, 590], [1200, 590], [1200, P], [540, P]], 'papel', { som: [-24, 0], den: 0.2 }); g.forma([[490, 660], [560, 460], [1200, 460], [1200, 660]], 'oscuro', { som: [0, -26] })
      g.objeto('puerta', dx + ti * 5, dy, { ...D, capa: 'atras' }); if (D.k > 0.02) g.recorta(c => c.rect(dx - 164, dy - 321, 328, 682), () => g.figura(dx + 108, P + 4, 580, { rol: 'lead', mira: -1, pelo: 'rodete', pose: 'espera' })); g.objeto('puerta', dx + ti * 5, dy, { ...D, capa: 'delante' })
      const i = V.filter(T => t >= T).length - 1, u = t - V[i], sale = i < 2 ? 1.55 : 99, x = u < sale ? mix(i ? -330 : -120, X, va(u, 0, 0.6, 'borde')) : mix(X, -380, va(u, sale, 0.5, 'in2'))
      // el palo del cartel va por detrás del cuerpo
      const an = u < 0.6 || u > sale, bal = an ? 2.5 * sin(paso(t, 8) * 14) : 0
      g.dib(x - 98, 1210, { r: (bal - 3) * G }, () => { g.forma(pRect(-13, -330, 26, 420), 'segundo'); g.forma(pRect(-236, -590, 472, 290), 'papel'); const q = (p.carteles[i] || '').split('|'), z = min(...q.map(s => g.entra(s, 410, 104, { f: 'k', w: 700 }))); q.forEach((s, j) => g.txt(s, 0, -445 + (j - (q.length - 1) / 2) * z * 1.1, { s: z, f: 'k', w: 700, c: TINTA })) })
      g.figura(x, P + 20, 640, { rol: 'setter', mira: u < sale ? 1 : -1, t: u, hace: u < 0.6 ? [[0, 'camina', 0.01, 0.6]] : u < sale ? [[0.6, 'golpea'], [1.12, 'parado']] : [[sale, 'camina', -0.01, 0.5]] })
      g.telon({ an: 84 })
    }) }

  // ── 8 · un tajo parte la noche y la ficha; una puntada por contacto los vuelve a juntar
  { const Y = [470, 880, 1310], T = [0.35, 1.5, 2.65], EST = Array.from({ length: 34 }, (_, i) => [(rnd(i, 1) < 0.5 ? -1 : 1) * (190 + 330 * rnd(i, 2)), 60 + 1800 * rnd(i, 3), 3 + 5 * rnd(i, 4)]), diente = y => 26 * V9.ruido(y / 70, 3) + 12 * V9.ruido(y / 22, 8)
    pieza('x-segu-puntadas', F, { pal: 'noche', hold: 5.4, que: 'Una aguja de tiza cose un tajo, una puntada por contacto, y la ficha partida se vuelve a juntar', dias: ['lunes', 'miércoles', 'viernes'] }, (g, t, p) => {
      const K = T.map(s => va(t, s + 0.45, 0.42, 'sua')), fin = va(t, T[2] + 0.45, 0.6, 'sua'), an = y => (120 + 16 * sin(y / 260)) * Y.reduce((a, v, i) => a * (1 - 0.95 * K[i] * exp(-(((y - v) / 290) ** 2))), 1) * (1 - fin), borde = s => Array.from({ length: 67 }, (_, i) => { const y = -30 + i * 30; return [540 + s * an(y) + diente(y), y] }), A = borde(-1), B = borde(1), w3 = an(Y[2])
      for (const [x, y, r] of EST) g.circ(540 + x + Math.sign(x) * an(y), y, r, g.P.mu)
      g.poli([...A, ...B.slice().reverse()], '#080e0c')
      for (const [s, q] of [[-1, A], [1, B]]) { g.recorta(c => ruta(c, [...q, [540 + s * 900, 1950], [540 + s * 900, -30]]), () => g.ficha(540 + s * w3, Y[2], 214, {})); if (fin < 1) g.trazo(q, { lw: 10 }) } if (fin >= 1) g.trazo(A, { lw: 9 })
      // el hilo: cruza por arriba, vuelve por atrás
      const ho = (i, s) => [540 + s * (an(Y[i]) + 86) + diente(Y[i]), Y[i] - s * 34]
      const TR = [[[300, -60], ho(0, -1), T[0] - 0.35, 0.3, 0]]; Y.forEach((_, i) => { TR.push([ho(i, -1), ho(i, 1), T[i], 0.34, 0]); if (i < 2) TR.push([ho(i, 1), ho(i + 1, -1), T[i] + 0.88, 0.26, 1]) }); TR.push([ho(2, 1), [1240, 1640], T[2] + 1.05, 0.5, 0])
      let q = null; TR.forEach(([a, b, s, d, atras], j) => { const k = va(t, s, d, 'sua'); if (k <= 0) return; const ul = j === TR.length - 1; if (atras) g.trazo([a, b], { k, lw: 6, c: g.P.mu, dash: [14, 20], fija: true }); else if (!ul) { g.trazo([a, b], { k, lw: 25, c: g.P.bg }); g.trazo([a, b], { k, lw: 15 }) } q = [mix(a[0], b[0], k), mix(a[1], b[1], k), atan2(b[1] - a[1], b[0] - a[0]), atras] })
      if (q && q[0] < 1200) g.dib(q[0], q[1], { r: q[2], o: q[3] ? 0.35 : 1 }, () => { g.poli([[-30, -13], [-10, -17], [120, -12], [240, 0], [120, 12], [-10, 17], [-30, 13]], g.P.bg); g.forma([[-26, -10], [-8, -14], [120, -9], [236, 0], [120, 9], [-8, 14], [-26, 10]], 'tinta', { sin: true }); g.poli(pElipse(4, 0, 15, 4, 12), g.P.bg) })
      p.dias.slice(0, 3).forEach((d, i) => g.tiza(d, 780, Y[i] - (i > 1 ? 0 : 6), { t0: T[i] + 0.5, s: 84, f: 'n', w: 700, a: 'i', an: 250, seca: true }))
    }) }

  // ── 9 · la línea gira y al pasar prende las que parecían perdidas
  { const C = [540, 1040], R = 452, VU = 1.8, L = V9.campo(150, { x0: 88, y0: 588, w: 904, h: 904, min: 15, max: 46 }).filter(([x, y, r]) => hypot(x - C[0], y - C[1]) + r < R - 14 && hypot(x - C[0], y - C[1]) > r + 34)
    pieza('x-segu-barrido', F, { pal: 'noche', hold: 5.4, que: 'Una línea gira como un radar y prende por un rato las fichas que parecían perdidas', tit: 'Siguen *ahí' }, (g, t, p) => {
      const giro = t / VU, a = -PI / 2 + paso(t, 24) / VU * TAU
      g.trazo([...pElipse(...C, R, R, 70), [C[0] + R, C[1]]], { lw: 11 }); for (const f of [0.35, 0.68]) g.trazo([...pElipse(...C, R * f, R * f, 60), [C[0] + R * f, C[1]]], { lw: 4, c: g.P.mu, fija: true })
      for (let i = 0; i < 7; i++) g.poli([C, ...pElipse(...C, R - 8, R - 8, 6, a - (i + 1) * 0.11, a)], 'rgba(228,223,211,.032)')
      for (const [x, y, r] of L) { const f = ((atan2(y - C[1], x - C[0]) + PI / 2) / TAU + 1) % 1, n = floor(giro - f), e = (giro - f - n) * VU; g.ficha(x, y, r, n < 0 ? { e: 'perdida' } : e > VU * 0.93 ? { e: 'perdida' } : { e: 'espera', k: cl((e - 0.12) / (VU * 0.82)) }) }
      g.trazo([C, [C[0] + cos(a) * (R - 6), C[1] + sin(a) * (R - 6)]], { lw: 14 }); g.circ(...C, 17, TIZA)
      g.titular(p.tit, 90, 350, { t0: 2.1, clave: 2.7, s: 160, lin: 1 })
    }) }

  // ── 10 · desde arriba, tres mensajes son un punto que late; de costado, tres saltos en el mismo lugar
  { const A = [0, 300], META = [0, -540], S = [[0.25, 300, 1], [1, 420, -1], [1.75, 540, 1]], D = 0.62, vuelo = ([, h, s], u, k = 0) => [A[0] + s * mix(38, 88, k) * sin(TAU * u), A[1], h * sin(PI * u)]
    pieza('x-segu-mismo-punto', F, { pal: 'noche', hold: 5.8, deriva: 0, que: 'Desde arriba tres mensajes son un punto que late; el tablero se inclina y eran tres saltos en el mismo lugar', tit: 'Tres mensajes,|ningún *paso', msj: '¿y?' }, (g, t, p) => {
      ;[[800, 1210], [250, 1330], [790, 1470]].forEach(([x, y], i) => g.tiza(p.msj, x, y, { t0: S[i][0] + 0.12, tf: 2.45, s: 190, an: 300, cada: 0.04 }))
      const k = va(t, 2.6, 1.15, 'viaje'), P = V9.tablero(k, { cx: mix(540, 590, k), cy: mix(1000, 1150, k), lejos: mix(1, 0.86, k) }), xy = (x, y, z) => P(x, y, z).slice(0, 2)
      for (let i = -4; i <= 4; i++) g.linea([xy(i * 240 - 120, -1320), xy(i * 240 - 120, 1320)], g.P.ln, 5); for (let i = -5; i <= 6; i++) g.linea([xy(-1080, i * 240 - 180), xy(840, i * 240 - 180)], g.P.ln, 5)
      // el camino que quedó sin andar
      g.trazo([xy(0, A[1] - 120), xy(0, META[1] + 110)], { lw: 8, dash: [24, 28], fija: true, c: g.P.mu }); g.disco3(P, ...META, 74, { e: 'perdida' })
      S.forEach(s => { const u = cl((t - s[0]) / D); if (u > 0) g.trazo(Array.from({ length: 41 }, (_, i) => xy(...vuelo(s, i / 40, k))), { k: u, lw: 10 }) })
      const s = S.find(q => t >= q[0] && t < q[0] + D), v = s ? vuelo(s, (t - s[0]) / D) : [...A, 0]; g.disco3(P, v[0], v[1], 88, { alto: v[2], canto: k > 0.05 })
      g.titular(p.tit, 90, 230, { t0: 3.75, clave: 4.6, s: 122 })
    }) }

  // ══ SOBRE EL VIDEO ══ la tiza lleva la misma línea en oscuro detrás, para que se lea también en un plano claro
  const OSC = '#10151a', trazoS = (g, q, o = {}) => { g.trazo(q.map(v => [v[0] + 5, v[1] + 7]), { ...o, c: OSC }); g.trazo(q, o) }
  const tizaS = (g, s, x, y, o) => { for (const d of [4, 8]) g.tiza(s, x + d, y + d, { ...o, c: OSC }); return g.tiza(s, x, y, o) }
  // un recorte de cartulina adentro de una pieza de tiza, con la tinta de otra paleta
  const papel = (g, pal, fn) => { const P = g.P; g.P = V9.PAL[pal]; try { g.con('cartulina', fn) } finally { g.P = P } }
  // frase en tiza cursiva; la palabra con * recibe el resaltador en `clave`
  const fraseT = (g, s, x, y, o) => { const i = s.indexOf('*'), lisa = s.replace('*', ''), b = tizaS(g, lisa, x, y, o); if (i < 0 || o.clave == null || g.t < o.clave || (o.tf != null && g.t >= o.tf)) return b; const z = g.entra(lisa, o.an || 960, o.s || 150, { f: 's', w: 700 }), st = { f: 's', w: 700, s: z }, pal = s.slice(i + 1).split(' ')[0], x0 = b.x0 + V9.mide(lisa.slice(0, i), st), w = V9.mide(pal, st), k = paso(cl((g.t - o.clave) / 0.28) * 0.28, 12) / 0.25
    g.con('cartulina', () => g.resalta(x0 - z * 0.07, y + z * 0.05, w + z * 0.16, z * 0.98, k)); g.recorta(c => c.rect(x0 - z * 0.07, y - z, (w + z * 0.16) * cl(k), z * 2), () => g.txt(pal, x0, y, { ...st, a: 'i', c: TINTA })); return b }

  // ── 11 · nudos: la línea baja por el costado y en cada contacto se enrosca
  { const X = 908, Y = [410, 790, 1290], NU = Array.from({ length: 17 }, (_, i) => { const a = PI * (1 + 4.15 / 3 * i / 16); return [-10 + 17 * (sin(a) + 2 * sin(2 * a)), 20 * (cos(a) - 2 * cos(2 * a))] }), P = curva([[X, -60], [X, 120], ...Y.flatMap((y, i) => [...NU.map(q => [X + q[0], y + q[1]]), [X + (i % 2 ? 6 : -6), y + 170]]), [X, 1490]], 10)
    // en qué fracción del hilo empieza y termina cada nudo
    const LA = V9.largo(P), TOT = LA.at(-1), fr = i => { const a = (2 + i * 18) * 10, b = a + 160; return [LA[a] / TOT, LA[b] / TOT] }, T = [[0.3, 0.6], [1.35, 0.6], [2.5, 0.6]], KP = [[0, 0.03]]
    T.forEach(([s, d], i) => { const [a, b] = fr(i); KP.push([s, a, i ? 'sua' : 'out2'], [s + d, b, 'lin']) }); KP.push([3.85, 1, 'out'])
    pieza('x-segu-nudos', F, { pal: 'noche', sobre: true, hold: 5, deriva: 0, que: 'Un hilo de tiza baja por el costado y se anuda en cada contacto, con el día al lado', dia: 'día', dias: ['2', '5', '9'] }, (g, t, p) => {
      const k = clave(t, KP), q = punto(P, k), n = T.filter(([s, d]) => t >= s + d).length
      trazoS(g, P, { k, lw: 13 }); g.ficha(q[0], q[1] + 40, 50, t > 4.05 ? { e: 'atendida' } : { e: 'espera', k: clave(t, [[0, 0.95], [T[0][0], 0.95], [T[0][0] + 0.6, 0.65], [T[1][0], 0.72], [T[1][0] + 0.6, 0.36], [T[2][0], 0.42], [T[2][0] + 0.7, 0.04]]) })
      if (n) tizaS(g, p.dia, 860, 262, { f: 'n', s: 150, an: 420, a: 'd', seca: true, t0: T[0][0] + T[0][1] }); p.dias.slice(0, n).forEach((d, i) => tizaS(g, d, 958, Y[i], { f: 'n', s: 178, an: 104, a: 'i', seca: true, t0: 0 }))
    }) }

  // ── 12 · un dedo borra la primera palabra y lo que queda dice lo contrario
  pieza('x-segu-borra-despues', F, { pal: 'noche', sobre: true, hold: 4.8, deriva: 0, que: 'Una frase en tiza en el pecho; un dedo borra la primera palabra y cambia el sentido', a: 'después', b: 'te *escribo' }, (g, t, p) => {
    const y1 = 1200, y2 = 1400, za = g.entra(p.a, 760, 232, { f: 's', w: 700 }), w = V9.mide(p.a, { f: 's', w: 700, s: za }), x0 = 540 - w / 2, k = va(t, 2.05, 0.5, 'sua'), x = mix(x0 - 40, x0 + w + 50, k)
    if (k < 1) g.recorta(c => c.rect(k > 0 ? x : 0, y1 - 200, 1200, 400), () => tizaS(g, p.a, 540, y1, { t0: 0.05, s: za, cada: 0.055 }))
    // la mancha que deja el dedo
    if (k > 0) g.recorta(c => c.rect(x0 - 60, y1 - 200, x - x0 + 60, 400), () => g.en(0, 0, { o: 0.2 }, () => g.txt(p.a, 540, y1, { s: za, f: 's', w: 700, c: TIZA })))
    fraseT(g, p.b, 540, y2, { t0: 0.6, s: 232, an: 860, cada: 0.055, clave: 3.05 })
    const en = va(t, 1.6, 0.35, 'borde'), sa = va(t, 2.6, 0.35, 'in2'); if (t > 1.6 && sa < 1) papel(g, 'petroleo', () => g.objeto('mano', x + 290 + 700 * (1 - en) + 700 * sa, y1 + 40 + 60 * (1 - en), { s: 620, r: 6 - 5 * sin(k * PI) }))
  })

  // ── 13 · la ficha se va rodando; la línea la pasa por abajo, hace una rampa y la trae de vuelta
  { const R = 58, LIN = curva([[960, 1474], [600, 1474], [300, 1472], [150, 1446], [76, 1370], [56, 1240], [54, 1100]], 14), C = curva([[660, 1410], [420, 1410], [300, 1408], [184, 1386], [130, 1330], [116, 1240], [114, 1130]], 14), LC = V9.largo(C).at(-1), U = [[0, 0], [1.25, 0.56, 'lin'], [2.05, 0.93, 'out2'], [2.95, 0.36, 'in2'], [3.7, 0.12, 'out']]
    pieza('x-segu-rampa', F, { pal: 'noche', sobre: true, hold: 5.2, deriva: 0, que: 'La ficha se va rodando hacia el borde; una línea de tiza la pasa por abajo, sube y la devuelve', a: 'todavía se puede *volver' }, (g, t, p) => {
      trazoS(g, LIN, { t0: 0.2, d: 1, curva: 'sua', lw: 16 }); const u = clave(t, U), q = punto(C, u), fin = t > 3.85
      g.ficha(q[0], q[1], R, fin ? { e: 'atendida' } : { e: 'espera', k: clave(t, [[0, 0.25], [1.9, 0.72], [2.2, 0.72], [3.75, 0.02]]), r: -(u - 0.12) * LC / R })
      fraseT(g, p.a, 540, 236, { t0: 2.15, s: 132, an: 900, cada: 0.045, clave: 3.85 })
    }) }

  // ── 14 · dos veces se escribe y se borra; al tocar la marca se escribe fuerte
  { const Y = 1450, XM = 900, K = [[0, 130], [0.75, 370], [1.75, 370], [2.4, 630], [3.4, 630], [3.95, XM, 'in2']]
    pieza('x-segu-todavia-no', F, { pal: 'noche', sobre: true, hold: 5.4, deriva: 0, que: 'Una ficha avanza hacia una marca; dos veces se escribe «todavía no» y se borra, y al llegar dice «ahora»', no: 'todavía no', si: '*ahora' }, (g, t, p) => {
      const x = clave(t, K), toca = t >= 3.95
      trazoS(g, [[80, Y], [1000, Y]], { lw: 7, dash: [20, 24], fija: true }); trazoS(g, [[130, Y], [x, Y]], { lw: 16 }); trazoS(g, [[XM, Y - 92], [XM + 4, Y + 78]], { lw: 20 })
      g.ficha(x, Y, 54, toca ? { e: 'llena', s: 1 + 0.16 * golpe(t, 3.95, 0.22) } : { e: 'espera', k: mix(0.75, 0.2, (x - 130) / (XM - 130)) })
      tizaS(g, p.no, 540, 1230, { t0: 0.55, tf: 1.45, s: 196, an: 780, cada: 0.035 }); tizaS(g, p.no, 540, 1230, { t0: 2.2, tf: 3.1, s: 196, an: 780, cada: 0.035 })
      fraseT(g, p.si, 540, 1212, { t0: 3.97, s: 290, an: 800, cada: 0.04, clave: 4.2 })
    }) }

  // ── 15 · se termina la lista y la tiza vuelve al primero
  { const Y = [450, 640, 830], T = [0.45, 1, 1.55], V = [2.1, 1.35], C = curva([[92, 884], [104, 1050], [230, 1178], [540, 1224], [830, 1180], [984, 1010], [1010, 700], [960, 390], [800, 220], [540, 168], [270, 190], [124, 280], [94, 382]], 14)
    pieza('x-segu-vuelta-lista', F, { pal: 'noche', sobre: true, hold: 5.6, deriva: 0, que: 'Una lista por el costado; cuando se termina, la tiza da toda la vuelta y vuelve a tildar al primero', nombres: ['Caro', 'Leo', 'Nati'], fin: 'y otra vez *Caro' }, (g, t, p) => {
      const vu = V[0] + V[1]
      Y.forEach((y, i) => { tizaS(g, p.nombres[i] || '', 134, y, { t0: -1, seca: true, f: 'n', s: 70, an: 106, a: 'i' }); const s = 1 + 0.18 * golpe(t, i || t < 3 ? T[i] : vu, 0.2), d = t - T[i]; g.ficha(88, y, 38, { s, ...(d < 0 ? { e: 'espera', k: 0.45 } : i || t >= vu ? { e: 'atendida' } : d < 1.2 ? { e: 'atendida' } : { e: 'espera', k: cl((d - 1.2) / 2.2) }) }) })
      trazoS(g, C, { t0: V[0], d: V[1], curva: 'trayecto', lw: 15 }); if (t > vu) for (const s of [-1, 1]) trazoS(g, [[94, 390], [94 + s * 34, 350]], { lw: 14 })
      fraseT(g, p.fin, 540, 1392, { t0: vu + 0.1, s: 190, an: 860, cada: 0.04, clave: vu + 0.85 })
    }) }

  // ── 16 · tres sobres por debajo de la puerta: cada uno empuja al anterior
  { const T = [0.35, 1.45, 2.55], CX = 480, YP = 1478, HO = 170, LG = 0.62, AV = [[0, 0.3], [0.3, 0.66], [0.66, 1.02]]
    // piso en perspectiva: v = 0 en la puerta, 1 en el borde de acá
    const S = (x, v) => [CX + x * (0.84 + 0.3 * v), YP + HO * v * (0.8 + 0.2 * v)]
    const sobre = (g, f, sem) => { const a = f - LG, q = (x, v) => S(x, v); g.forma([q(-134, a), q(134, a), q(134, f), q(-134, f)], 'papel', { sem, fija: true }); g.trazo([q(-134, a), q(0, a + LG * 0.6), q(134, a)], { lw: 7, c: 'tinta', fija: true }) }
    pieza('x-segu-bajo-puerta', F, { pal: 'verde', sobre: true, hold: 5, que: 'Un sobre asoma a medias por debajo de la puerta; los que vienen atrás lo empujan hasta que entra del todo', a: 'uno empuja al otro' }, (g, t, p) => {
      const u = paso(t, 24), tf = 4.8, llega = T[2] + 0.4; if (t >= tf) return; const f = T.reduce((a, s, i) => t >= s ? mix(...AV[i], va(u, s, 0.34, 'out2')) : a, 0), gol = T.reduce((a, s) => a + golpe(t, s, 0.16), 0)
      g.con('cartulina', () => {
        g.forma([S(-430, 0), S(430, 0), S(430, 1.06), S(-430, 1.06)], 'segundo', { fija: true })
        g.recorta(c => c.rect(0, YP, 1080, 500), () => { if (f > LG + 0.02) sobre(g, f - LG, 3); if (f > 0.01) sobre(g, f, 2) })
        // marco, puerta y la rendija de abajo
        g.forma(pRect(CX - 200, 1084, 400, YP - 1084), 'papel', { som: [0, 0] }); g.forma(pRect(CX - 160, 1112, 320, YP - 1112), 'oscuro', { sombra: false })
        g.dib(CX, 1112 - gol * 5, { r: gol * 0.008 }, () => { g.forma(pRect(-152, 0, 304, 344), 'tema'); for (const [y, h] of [[26, 112], [196, 124]]) g.forma(pRect(-118, y, 236, h), 'claro', { som: [-12, -12] }); g.forma(pElipse(122, 168, 17, 17, 16), 'papel') })
      })
      g.ficha(790, 1540 - golpe(t, llega, 0.3) * 60, 78, { e: t > llega + 0.35 ? 'atendida' : t >= llega ? 'llena' : 'perdida' })
      g.tira(p.a, 540, 232, { t0: T[1] + 0.35, tf, s: 108 })
    }) }

  // ── 17 · la mano tira del señalador y el libro se abre donde se cortó la charla
  { const CH = [[-440, -230, 250, 0], [-330, -120, 270, 1], [-440, -10, 210, 0], [-370, 100, 310, 1], [-440, 210, 190, 0], [60, -230, 260, 0], [150, -120, 290, 1]]
    nuevo('07-libro', { w: 1000, h: 660, p: { tira: [600, 0] }, dib(g, o) { const k = o.k || 0, c = cos(k * PI), d = 36 * sin(k * PI), S = o.saca || 0; const tapa = (a, b, tn) => g.forma(pRect(a, -330, b - a, 660), tn), charla = s => CH.filter(q => q[0] * s > 0).forEach(([x, y, w, m]) => { g.forma(pRect(x, y - 34, w, 68), m ? 'claro' : 'segundo', { sombra: false }); g.trazo([[x + 30, y], [x + w - 34, y]], { lw: 7, c: 'tinta', fija: true }) })
      if (k > 0.5) tapa(-512, 0, 'tema'); tapa(0, 512, 'tema'); g.forma(pRect(0, -312, 490, 624), 'papel', { sombra: false }); if (k > 0) charla(1)
      g.forma(pRect(12 + S, -40, 618, 56), 'claro'); if (k > 0.2) g.ficha(56, -12, 46, { sombra: false })
      // la charla sigue desde ahí
      ;[[150, 110, 290], [60, 220, 330]].forEach(([x, y, w], i) => { const v = cl((o.sigue || 0) * 2 - i); if (v > 0) { g.forma(pRect(x, y - 34, w, 68), i ? 'segundo' : 'claro', { sombra: false }); g.trazo([[x + 30, y], [x + w - 34, y]], { lw: 7, c: 'tinta', fija: true, k: v }) } })
      const X1 = 500 * c, q = [[0, -326], [X1, -326 - d], [X1, 326 + d], [0, 326]]; g.forma(q, c > 0 ? 'tema' : 'papel'); if (c > 0) g.en(X1 / 2, 0, { sx: c }, () => { g.forma(pRect(-160, -190, 320, 190), 'papel', { sombra: false }); for (const [y, w] of [[-128, 110], [-70, 70]]) g.trazo([[-w, y], [w, y]], { lw: 9, c: 'tinta', fija: true }) }); else if (c < -0.8) charla(-1); g.trazo([[0, -320], [0, 320]], { lw: 5, c: 'tinta', fija: true }) } })
    pieza('x-segu-senalador', F, { pal: 'petroleo', sobre: true, hold: 4.8, que: 'Una mano tira del señalador y el libro se abre justo donde se había cortado la charla', a: 'acá habíamos quedado' }, (g, t, p) => {
      const n = floor((t - 1.35) * 8 + 1e-6), k = n < 0 ? 0 : [0.2, 0.42, 0.72, 1][min(3, n)], S = 780, e = S / 1000, saca = 40 * va(paso(t, 12), 0.95, 0.35, 'in2'), cx = mix(540 - 250 * e, 540, k > 0.5 ? 1 : k), en = va(paso(t, 12), 0.35, 0.4, 'borde'), sale = va(paso(t, 12), 1.45, 0.45, 'in2')
      g.recorte(cx, 1310, { t0: 0, modo: 'corta' }, () => g.objeto('07-libro', 0, 0, { s: S, k, saca: k ? 0 : saca, sigue: paso(cl((t - 3.05) / 0.9), 12) }))
      if (t > 0.35 && sale < 1) g.con('cartulina', () => g.objeto('mano', cx + (610 + saca) * e + 190 + 520 * (1 - en) + 620 * sale, 1318, { s: 500, agarra: t > 0.75, r: -3 }))
      g.tira(p.a, 540, 232, { t0: 2.1, s: 104 })
    }) }

  // ── 18 · notas en una soga, una por día; el viento las da vuelta y la última tiene respuesta
  { const X = [206, 540, 874], T = [0.1, 0.75, 1.4], VI = 2.75, soga = x => 1112 + 46 * sin(cl((x + 60) / 1200) * PI)
    pieza('x-segu-tendedero', F, { pal: 'azul', sobre: true, hold: 5.2, que: 'Tres notas colgadas de una soga, una por día; el viento las da vuelta y la última tiene respuesta', notas: ['un|lunes', 'un|jueves', 'otro|lunes'], resp: 'dale,|*contame' }, (g, t, p) => {
      const u = paso(t, 12), S = Array.from({ length: 25 }, (_, i) => [-60 + i * 50, soga(-60 + i * 50)]); trazoS(g, S, { lw: 9, c: CREMA, fija: true })
      if (t > VI - 0.25 && t < VI + 0.75) for (const [y, a] of [[1150, 0], [1290, 0.12], [1420, 0.05]]) { const k = (t - VI + 0.25 - a) / 0.75; if (k > 0 && k < 1.2) g.trazo(curva([[0, y], [300, y - 24], [560, y + 16], [820, y - 18], [1080, y + 4]], 10), { k: cl(k * 1.5), k0: cl(k * 1.5 - 0.5), lw: 9, c: CREMA, fija: true }) }
      X.forEach((x, i) => { if (t < T[i]) return; const v = t - T[i], vv = t - VI - i * 0.09, gi = vv < 0 ? 1 : cos(cl(floor(vv * 12 + 1e-6) / 5) * PI), an = 7 * sin(u * 7 + i) * exp(-v * 2.2) + (vv > -0.2 ? 13 * sin((vv + 0.2) * 8) * exp(-(vv + 0.2) * 2) : 0) + 1.2 * sin(u * 2 + i * 2), y = soga(x), atras = gi < 0, ul = i === 2 && atras
        g.recorte(x, y, { t0: T[i], modo: 'corta', r: -an }, () => { g.en(0, 0, { sx: max(0.08, abs(gi)) }, () => { g.forma([[-158, 8], [158, 8], [158, 336], [-158, 336]], ul ? 'papel' : atras ? 'segundo' : i % 2 ? 'segundo' : 'papel', { sem: i }); const s = ul ? p.resp : atras ? '' : p.notas[i] || ''; if (s) g.titular(s, 0, 122, { a: 'c', quieto: true, s: 88, an: 276, lh: 1.24 }) }); for (const d of [-86, 86]) g.forma(pRedondo(d * max(0.2, abs(gi)) - 13, -30, 26, 74, 10), 'tema', { sombra: false }) }) })
    }) }

  // ── 19 · dos toquecitos en el hombro, se va, y vuelve con una tarjeta
  { const T = [0.55, 0.95], S = [852, 1210]
    pieza('x-segu-toque-hombro', F, { pal: 'azul', sobre: true, hold: 4.3, que: 'Una mano da dos toquecitos en el hombro, se va y vuelve a asomar con una tarjeta', a: 'che, ¿seguís|con *ganas?' }, (g, t, p) => {
      const u = paso(t, 12), en = va(u, 0, 0.35, 'borde'), se = va(u, 1.3, 0.35, 'in2'), to = T.reduce((a, s) => max(a, golpe(u, s - 0.14, 0.32)), 0)
      if (se < 1) { g.con('cartulina', () => g.objeto('mano', S[0] + 205 + 460 * (1 - en) + 480 * se, S[1] - 116 - 74 * (1 - to), { s: 500, r: -24 - 7 * to })); for (const s of T) if (t > s && t < s + 0.2) for (const a of [2.5, 3.14, 3.8]) trazoS(g, [[S[0] - 40 + cos(a) * 34, S[1] + 14 - sin(a) * 34], [S[0] - 40 + cos(a) * 92, S[1] + 14 - sin(a) * 92]], { lw: 11, c: CREMA, fija: true }) }
      const v = va(u, 2, 0.45, 'borde'); if (t < 2) return; const x = mix(1500, 470, v), as = 5 * exp(-(t - 2.45) * 3) * sin((t - 2.45) * 14) * (t > 2.45 ? 1 : 0), m = { s: 520, r: 4 }
      g.con('cartulina', () => { g.objeto('mano', x + 560, 1370, { ...m, agarra: true, capa: 'atras' }) }); g.recorte(x, 1310, { t0: 2, modo: 'seca', r: -4 + as }, () => { g.forma(pRect(-390, -170, 780, 340), 'papel'); g.titular(p.a, 0, -62, { a: 'c', quieto: true, s: 124, an: 660, lh: 1.2 }) }); g.con('cartulina', () => g.objeto('mano', x + 560, 1370, { ...m, agarra: true, capa: 'delante' }))
    }) }

  // ── 20 · un redondel de papel no tapa el hueco; con el cuarto se completa
  { const C = [540, 1310], R = 196, T = [0.45, 1.3, 2.1, 2.9], D = [[0.4, 22, 16, 1], [0.64, -24, -10, -1], [0.86, 12, -14, 1], [1.08, 0, 0, -1]]
    pieza('x-segu-capas', F, { pal: 'petroleo', sobre: true, hold: 4.8, que: 'Sobre una ficha hueca se pegan redondeles cada vez más grandes, cada uno con otro mensaje; recién el cuarto la completa', a: 'con una no alcanza', toques: ['hola', '¿lo viste?', 'te dejo esto', '¿jueves?'] }, (g, t, p) => {
      const u = paso(t, 12); if (t < T[3] + 0.3) { g.trazo([...pElipse(C[0] + 5, C[1] + 8, R, R, 50), [C[0] + 5 + R, C[1] + 8]], { lw: 14, c: OSC, dash: [52, 44], fija: true }); g.ficha(...C, R, { e: 'perdida' }) }
      D.forEach(([k, dx, dy, s], i) => { const v = va(u, T[i], 0.3, 'out2'); if (t < T[i]) return; const x = C[0] + dx + s * 720 * (1 - v), y = C[1] + dy + 90 * (1 - v); g.dib(x, y, { s: 1 + 0.06 * (1 - va(u, T[i] + 0.28, 0.1)), r: s * (1 - v) * 0.9 }, () => { if (i > 2 && t > T[3] + 0.95) return g.ficha(0, 0, R * k, { e: 'atendida' }); g.forma(pElipse(0, 0, R * k, R * k, 40), 'maiz', { som: [-R * k * 0.16, -R * k * 0.16], den: 0.2, sem: i }); if (t < (T[i + 1] || 9) + 0.12) { const s = p.toques[i] || '', st = { f: 'k', w: 700 }; g.txt(s, 0, 0, { ...st, s: g.entra(s, R * k * (i === 1 ? 1.84 : 1.6), [60, 72, 78, 104][i], st), c: TINTA }) } }) })
      g.tira(p.a, 540, 232, { t0: 0.95, s: 108 })
    }) }
}
