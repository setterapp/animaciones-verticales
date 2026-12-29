// Familia 08 · El cuello de botella: filas, ritmos y lugares por donde todo tiene que pasar
{ const { pieza, familia, nuevo, pr, va, mix, cl, rnd, vida, paso, pRect, pRedondo, pElipse, TINTA, CREMA, TIZA } = V9, { abs, sin, cos, min, max, floor, round, ceil, sqrt, hypot, PI } = Math, F = 'cuello'
  familia(F, 'El cuello de botella', 'Filas, ritmos y lugares por donde todo tiene que pasar, y qué cambia al ensanchar.')

  // Fichas con peso: se calculan una vez, a 120 pasos por segundo, y se guardan 30 cuadros por segundo. Después todo es leer la tabla, así que mismo t, mismo dibujo.
  // nace(i) → [t, x, y, vx, vy] · muros(t) → [[x0, y0, x1, y1], …] · clava(i, t) → [x, y] si esa ficha está trabada · fuerza(x, y, i) → [ax, ay] · t0 < 0 deja que la pila se acomode antes de empezar
  const simula = ({ n, r, D, t0 = 0, nace, muros, clava, fuerza = () => [0, 2600], vmax = 1500, freno = 0.996, fondo = 2100 }) => { let T; const N = ceil(D * 30) + 2, hornea = () => { const h = 1 / 120, x = new Float32Array(n), y = new Float32Array(n), px = new Float32Array(n), py = new Float32Array(n), B = Array.from({ length: n }, (_, i) => nace(i)), on = new Uint8Array(n), sal = []
      for (let k = round(t0 * 120); sal.length < N; k++) { const t = k * h; if (k >= 0 && k % 4 === 0) sal.push(Float32Array.from({ length: n * 2 }, (_, j) => on[j >> 1] === 1 ? (j % 2 ? y : x)[j >> 1] : NaN))
        const M = muros(t), viv = []; for (let i = 0; i < n; i++) { if (!on[i] && t >= B[i][0]) { on[i] = 1; x[i] = B[i][1]; y[i] = B[i][2]; px[i] = x[i] - (B[i][3] || 0) * h; py[i] = y[i] - (B[i][4] || 0) * h } if (on[i] !== 1) continue; if (y[i] > fondo || x[i] > 1400 || x[i] < -700) { on[i] = 2; continue } viv.push(i); const [ax, ay] = fuerza(x[i], y[i], i, t); let vx = (x[i] - px[i]) * freno + ax * h * h, vy = (y[i] - py[i]) * freno + ay * h * h; const v = hypot(vx, vy) / h; if (v > vmax) { vx *= vmax / v; vy *= vmax / v } px[i] = x[i]; py[i] = y[i]; x[i] += vx; y[i] += vy }
        for (let q = 0; q < 6; q++) { for (let a = 0; a < viv.length; a++) { const i = viv[a]; for (let b = a + 1; b < viv.length; b++) { const j = viv[b], dx = x[j] - x[i], dy = y[j] - y[i]; if (dx > 2 * r || dx < -2 * r || dy > 2 * r || dy < -2 * r) continue; const d2 = dx * dx + dy * dy; if (d2 >= 4 * r * r || d2 < 1e-6) continue; const d = sqrt(d2), e = (2 * r - d) / d * 0.5; x[i] -= dx * e; y[i] -= dy * e; x[j] += dx * e; y[j] += dy * e } }
          for (const i of viv) { for (const [x0, y0, x1, y1] of M) { const ux = x1 - x0, uy = y1 - y0, s = cl(((x[i] - x0) * ux + (y[i] - y0) * uy) / (ux * ux + uy * uy || 1), 0, 1), dx = x[i] - x0 - ux * s, dy = y[i] - y0 - uy * s, d = hypot(dx, dy); if (d < r && d > 1e-4) { x[i] += dx / d * (r - d); y[i] += dy / d * (r - d) } } const c = clava && clava(i, t); if (c) { px[i] = x[i] = c[0]; py[i] = y[i] = c[1] } } } }
      // un amontonamiento quieto no tiembla: los corrimientos mínimos se ignoran
      for (let f = 1; f < sal.length; f++) for (let i = 0; i < n; i++) { const a = sal[f - 1], b = sal[f]; if (hypot(b[i * 2] - a[i * 2], b[i * 2 + 1] - a[i * 2 + 1]) < 1.1) { b[i * 2] = a[i * 2]; b[i * 2 + 1] = a[i * 2 + 1] } } return sal }
    return t => { T = T || hornea(); const f = cl(t * 30, 0, N - 1.001), a = floor(f), k = f - a, A = T[a], B = T[a + 1]; return i => { const x0 = A[i * 2], x1 = B[i * 2]; return x0 !== x0 || x1 !== x1 ? null : [mix(x0, x1, k), mix(A[i * 2 + 1], B[i * 2 + 1], k)] } } }
  // la ficha del kit guardada como dibujo, para cuando hay muchas a la vez. La línea sigue viva: hay un dibujo por cada cambio de material
  const disco = (g, x, y, r, v = {}, o = 1) => { const e = v.e || 'llena', q = e === 'espera' ? round(cl(v.k || 0) * 14) : 0, b = g.p.sobre ? floor(g.t * 8 + 1e-6) % 3 : floor(g.t * 12 + 1e-6) % 4, z = r + 14; g.pega(g.sprite(`c8${e}${q}|${r}|${b}`, z * 2, z * 2, () => g.ficha(z, z, r, { e, k: q / 14 }), 1.4), x - z, y - z, o) }
  const col8 = g => V9.col(g.P.bg, g.P.ac, 0.34) // agua: la tinta de tema rebajada con papel
  const golpe = (t, s, d = 0.16) => t > s && t < s + d ? sin((t - s) / d * PI) : 0
  const barra = (g, a, b, gr, tono, o) => { const l = hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * gr / 2, ny = (b[0] - a[0]) / l * gr / 2; g.forma([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]], tono, { lw: 5, ...o }) }

  // ── 1 · un cuarto en corte: la entrada se ensancha dos veces, la salida nunca. El cuarto se llena hasta el techo
  { const X0 = 200, X1 = 850, Y0 = 600, Y1 = 1530, YE = 690, R = 36, SAL = 88, T1 = 1.25, T2 = 2.35, ent = t => 104 + 150 * va(t, T1, 0.14, 'in2') + 190 * va(t, T2, 0.14, 'in2'), N = 172
    const TN = []; for (let i = 0, t = -2; i < N; i++) { TN.push(t); t += t < T1 ? 0.17 : t < T2 ? 0.045 : 0.019 }
    const S = simula({ n: N, r: R, D: 6, t0: -2, nace: i => [TN[i], -70 - (i % 3) * 20, YE + R + 2 + (ent(TN[i]) - R * 2 - 4) * ((i * 0.618) % 1), 900, 0], fuerza: x => x > X1 + 20 ? [2600, 2600] : [0, 2600], freno: 0.995,
      muros: t => { const y = YE + ent(t), W = [[-500, YE - 4, X0, YE - 4], [X0, Y0, X0, YE], [-500, y, X0, y], [X0, y, X0, Y1], [X0, Y0, X1, Y0], [X0, Y1, 1400, Y1], [X1, Y0, X1, Y1 - SAL]]; if (((t + 5) % 0.78) > 0.17) W.push([X1 + 6, Y1 - SAL, X1 + 6, Y1]); return W } })
    pieza('x-cuel-puerta-equivocada', F, { pal: 'petroleo', hold: 5.8, que: 'Un cuarto en corte: se ensancha la entrada dos veces, la salida sigue igual y las fichas llegan al techo', tit: 'Agrandaste la|puerta *equivocada' }, (g, t, p) => {
      const pos = S(t), h = ent(t), y = YE + h, z = golpe(t, T1 + 0.1) + golpe(t, T2 + 0.1), gr = 46
      g.en(z * 5, z * 7, {}, () => {
        g.forma(pRect(X0 - gr, Y0 - gr, X1 - X0 + gr * 2, Y1 - Y0 + gr), 'papel', { som: [40, 40], den: 0.2, sin: true })
        g.trazo([[-20, y + 4], [X0 - gr, y + 4]], { lw: 7 })
        for (let i = 0; i < N; i++) { const q = pos(i); if (q) disco(g, q[0], q[1], R, q[0] > X1 + 34 ? { e: 'atendida' } : { e: 'espera', k: cl((t - TN[i] - 0.5) / 7, 0, 0.8) }) }
        g.forma(pRect(X0 - gr, Y0 - gr, X1 - X0 + gr * 2, gr), 'tema'); g.forma(pRect(X0 - gr, Y0, gr, YE - Y0 - 4), 'tema'); g.forma(pRect(X0 - gr, y, gr, Y1 - y), 'tema', { som: [-14, 0] }); g.forma(pRect(X1, Y0, gr, Y1 - SAL - Y0), 'tema', { som: [-14, 0] })
        g.forma(pRect(X0 - gr, Y1, 1300, gr), 'tema', { som: [0, -14] }) })
      g.titular(p.tit, 90, 210, { t0: 3.1, clave: 4.15, s: 122 })
    }) }

  // ── 2 · una sola hornalla: las ollas esperan de a una por la mesada y la fila termina saliendo por la ventana
  { const HI = 1.25, XH = 800, PA = 196, N = 15, sirve = i => -0.35 + i * HI, llega = i => i < 4 ? -3 : -0.3 + (i - 4) * 0.36
    nuevo('08-olla', { w: 240, h: 220, p: { tapa: [0, -92] }, dib(g, o) { const b = o.k || 0; for (const s of [-1, 1]) g.forma(pRedondo(s * 106 - 22, -40, 44, 34, 14), 'oscuro', { lw: 5 }); g.forma(pRedondo(-96, -72, 192, 182, 30), 'tema', { som: [-24, -10] }); g.dib(0, -78 - 12 * b, { r: 0.05 * b }, () => { g.forma(pRedondo(-104, -14, 208, 26, 12), 'papel', { lw: 5 }); g.forma(pRedondo(-20, -36, 40, 24, 10), 'tinta', { lw: 4 }) }) } })
    pieza('x-cuel-hornalla', F, { pal: 'rojo', hold: 6, que: 'Una cocina con una sola hornalla: las ollas hacen fila por la mesada y salen por la ventana', tit: 'Una hornalla,|diez *pedidos' }, (g, t, p) => {
      const Y = 1210, V = -70, hierve = t => ((t + 0.35) % HI) > 0.45 ? (floor(t * 12) % 2 ? 1 : 0.25) : 0
      g.camara([[0, XH - 40, 1060, 1.72], [0.75, 362, 902, 0.85, 1.75, 'abre']], () => {
        // la calle, la pared cortada con su ventana y la campana
        g.piso(Y + 566, { x0: -1000, x1: V, h: 60 }); g.forma(pRect(V - 90, 344, 1900, 56), 'tema', { som: [0, -18] })
        g.forma(pRect(V, 400, 74, 400), 'tema'); g.forma(pRect(V, Y + 40, 74, 526), 'tema'); g.forma(pRect(V - 34, 800, 142, 40), 'claro', { lw: 5 })
        g.forma(pRect(XH - 74, 400, 148, 210), 'tema', { som: [-24, 0] }); g.forma([[XH - 80, 600], [XH + 80, 600], [XH + 230, 790], [XH - 230, 790]], 'tema', { som: [-40, 0] }); g.forma(pRect(XH - 244, 786, 488, 50), 'claro', { lw: 5 })
        // muebles y mesada, que sigue por la ventana
        for (let i = 0; i < 6; i++) { g.forma(pRect(V + 74 + i * 250, Y + 40, 250, 520), 'papel', { som: [-18, 0], den: 0.2, sem: i }); g.forma(pRedondo(V + 74 + i * 250 + (i % 2 ? 26 : 196), Y + 120, 28, 100, 12), 'tinta', { lw: 4 }) }
        g.piso(Y + 566, { x0: V + 74, x1: 1500 }); g.forma(pRect(-1000, Y, 2600, 44), 'tema', { som: [0, -14] })
        // la hornalla
        g.forma(pRedondo(XH - 150, Y - 62, 300, 62, 18), 'tinta', { lw: 5 }); for (let i = 0; i < 5; i++) { const h = 34 + 12 * sin(floor(t * 12) * 2.1 + i * 1.9); g.forma([[XH - 84 + i * 42 - 17, Y - 62], [XH - 84 + i * 42, Y - 62 - h], [XH - 84 + i * 42 + 17, Y - 62]], 'claro', { lw: 4 }) }
        for (let i = N - 1; i >= 0; i--) { if (t < llega(i)) continue; let q = 0; for (let j = 0; j < i; j++) q += 1 - va(t, sirve(j + 1) - 0.32, 0.36, 'sua'); const u = va(t, sirve(i + 1) - 0.4, 0.5, 'in2'), en = va(t, llega(i), 0.6, 'borde'), x = mix(-1000, XH - (q > 0.001 ? q * PA + 60 * min(1, q) : 0), en) + u * 620, arr = min(1, q), y = Y - 104 - 78 * (1 - arr) * (1 - min(1, u * 5)), k = q < 0.02 && u <= 0 ? hierve(t) : 0
          if (x > 1500) continue; g.objeto('08-olla', x, y + 4, { s: 196, k }); disco(g, x, y + 20, 46, q < 0.02 ? (u > 0 ? { e: 'atendida' } : { e: 'llena' }) : { e: 'espera', k: cl((t - max(llega(i), -1)) / 8) })
          if (k) for (const s of [-1, 0, 1]) { const f = (t * 1.6 + s * 0.31 + 2) % 1; g.trazo([0, 1, 2, 3].map(j => [x + s * 46 + 12 * sin(j * 1.8 + s), y - 130 - f * 70 - j * 24]), { lw: 7, c: g.P.mu }) } }
      })
      g.titular(p.tit, 90, 220, { t0: 2.5, clave: 3.5, s: 138 })
    }) }

  // ── 3 · el barril de tablas: alargar las otras no cambia nada; alargar la corta sube el nivel hasta la que sigue
  { const X = 565, YB = 1540, ALT = [[640, 770, 0.95], [560, 700, 1.75], [390, 700, 3.75], [600, 760, 1.35], [520, 520, 9]], hw = y => 316 + 66 * sin(PI * cl((YB - y) / 820)), ux = j => sin((j / 5 * 2 - 1) * 1.12) / sin(1.12), bx = (j, y) => X + ux(j) * hw(y), tapa = (i, t) => { const [a, b, s] = ALT[i], k = va(t, s, 0.34, 'in2'); return YB - mix(a, b, k) }
    pieza('x-cuel-barril', F, { pal: 'petroleo', hold: 6.2, que: 'Un barril de tablas desparejas: el agua se va siempre por la más corta', tit: 'Llega hasta la|tabla más *corta', tablas: ['anuncios', 'reels', 'contestar', 'oferta', 'llamadas'] }, (g, t, p) => {
      const nivel = YB - mix(388, 518, va(t, 4.0, 1.05, 'sua')), z = ALT.reduce((a, q) => a + golpe(t, q[2] + 0.3), 0), ola = x => 5 * sin(x / 60 + t * 5) + 3 * sin(x / 31 - t * 7), c = g.c
      const cae = (i, desde, k0, k1, an, dx = 0) => { const x = (bx(i, desde) + bx(i + 1, desde)) / 2 + dx, y1 = YB + 26, L = []; if (k1 <= k0) return; const a = mix(desde, y1, k0), b = mix(desde, y1, k1), w = y => an * (0.75 + 0.35 * cl((y - desde) / 500)) + 3 * sin(y / 46 - t * 14); for (let j = 0; j <= 14; j++) { const y = mix(a, b, j / 14); L.push([x - w(y), y]) } for (let j = 14; j >= 0; j--) { const y = mix(a, b, j / 14); L.push([x + w(y), y]) } g.forma(L, 'claro', { lw: 5 }); for (const s of [-0.4, 0.35]) g.trazo([[x + s * an, a + 14], [x + s * an * 1.3, b - 10]], { lw: 5, dash: [60, 50], corre: -t * 900, c: 'tema', fija: true }) }
      g.en(0, z * 6, {}, () => {
        g.piso(YB + 26); const ch = va(t, 0, 5, 'out2'); g.forma(pElipse(X + 10, YB + 40, 330 + 70 * ch, 22 + 6 * ch, 40), 'claro', { lw: 4 })
        const b = g.objeto('canilla', 118, 622, { s: 420, k: 0.33 }), [cx, cy] = b.p.boca; g.forma(pRect(cx - 24 + 2 * sin(t * 30), cy, 48, 900 - cy), 'claro', { lw: 5 })
        const T = ALT.map((_, i) => { const y0 = tapa(i, t), L = []; for (let j = 0; j <= 8; j++) { const y = mix(YB, y0, j / 8); L.push([bx(i, y), y]) } for (let j = 8; j >= 0; j--) { const y = mix(YB, y0, j / 8); L.push([bx(i + 1, y), y]) } return L })
        T.forEach((q, i) => g.forma(q, 'papel', { sin: true, sem: i }))
        const A = []; for (let j = 0; j <= 10; j++) { const y = mix(YB, nivel, j / 10); A.push([bx(0, y), y]) } for (let j = 0; j <= 30; j++) { const x = mix(bx(0, nivel), bx(5, nivel), j / 30); A.push([x, nivel + ola(x)]) } for (let j = 10; j >= 0; j--) { const y = mix(YB, nivel, j / 10); A.push([bx(5, y), y]) }
        c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha *= 0.42; g.poli(A, g.P.ac); c.restore()
        T.forEach((q, i) => g.forma(q, null, { lw: 7, c: TINTA, som: i === 4 ? [-30, 0] : null, den: 0.2, sem: i }))
        cae(2, tapa(2, t) - 4, va(t, 3.75, 0.45, 'in2'), 1, 26, 46); cae(4, tapa(4, t) - 2, 0, va(t, 4.95, 0.35, 'in2'), 20, 32)
        for (const y of [YB - 62, YB - 366]) { const L = []; for (let j = 0; j <= 16; j++) { const a = j / 16 * 5; L.push([X + (bx(a, y) - X) * 1.02, y + 24 * (1 - ux(a) ** 2)]) } g.forma([...L, ...L.slice().reverse().map(q => [q[0], q[1] + 34])], 'tinta', { lw: 4 }) }
        p.tablas.slice(0, 5).forEach((s, i) => { const y = YB - 214 + 24 * (1 - ux(i + 0.5) ** 2) + 17, an = [0.86, 1, 1, 1, 0.86][i]; g.en((bx(i, y) + bx(i + 1, y)) / 2 - (i === 2 ? 38 : i === 4 ? 12 : 0), y, { r: -PI / 2 }, () => g.txt(s, 0, 0, { f: 'n', w: 800, s: g.entra(s, 238, 90 * an), c: TINTA })) })
      })
      g.titular(p.tit, 90, 200, { t0: 2.35, clave: 3.1, s: 128 })
    }) }

  // ── 4 · un sofá en el descanso de una escalera: acostado, parado y en punta. Abajo ya suben otros dos
  { const XE = 640, YE = 1130, PW = 90, PH = 56, L = hypot(PW, PH), D = [PW / L, -PH / L], NO = [-PH / L, -PW / L], AN = -Math.atan2(PH, PW), DIN = 930, MU = 800
    nuevo('08-sofa', { w: 420, h: 250, p: { asiento: [0, -20] }, dib(g, o) { for (const s of [-1, 1]) g.forma(pRect(s * 160 - 14, 92, 28, 33), 'tinta', { lw: 4 }); g.forma(pRedondo(-176, -125, 352, 170, 44), 'claro', { som: [-22, 0], den: 0.25 }); g.trazo([[0, -118], [0, 20]], { lw: 5, c: 'tinta' }); g.ficha(o.d || 0, -34, 48, o.v); g.forma(pRedondo(-168, 14, 336, 84, 20), 'papel', { som: [-14, -20], den: 0.25 }); for (const s of [-1, 1]) g.forma(pRedondo(s * 176 - 34, -48, 68, 146, 30), 'claro', { som: [-12, 0], den: 0.25 }) } })
    // poses del primero: [cuándo, x, y, giro, cuánto tarda, curva]
    const Q = [[0, 330, 1130, AN, 0], [0.05, 520, YE - 125, 0, 0.5, 'borde'], [0.85, 590, YE - 125, 0, 0.16, 'in2'], [1.1, 540, YE - 210, -PI / 2, 0.42, 'sua'], [1.85, 675, YE - 210, -PI / 2, 0.17, 'in2'], [2.15, 520, YE - 231, 0.698, 0.45, 'sua'], [3.0, 573, YE - 231, 0.698, 0.18, 'in2']], TOPES = [1.0, 2.0, 3.16]
    const pose1 = t => { let a = Q[0].slice(1, 4); for (const q of Q.slice(1)) { if (t < q[0]) break; const k = va(t, q[0], q[4], q[5]); a = [mix(a[0], q[1], k), mix(a[1], q[2], k), mix(a[2], q[3], k)] } return a }
    const sube = (d0, pasos, t, s0) => { let d = d0, h = 0; for (let i = 0; i < pasos; i++) { const s = s0 + i * 0.44; d -= L * va(t, s, 0.24, 'sua'); h += 22 * golpe(t, s, 0.24) } return [XE - D[0] * d + NO[0] * (128 + h), YE - D[1] * d + NO[1] * (128 + h), AN] }
    pieza('x-cuel-sofa', F, { pal: 'verde', hold: 5.4, que: 'Un sofá prueba tres maneras de pasar por la misma puerta y abajo ya vienen subiendo otros dos', tit: 'No pasa|por *acá' }, (g, t, p) => {
      const z = TOPES.reduce((a, s) => a + golpe(t, s, 0.14), 0), re = TOPES.reduce((a, s) => a + golpe(t, s, 0.22), 0), [x, y, r] = pose1(t), E = [[XE, YE]]; for (let i = 0; i < 9; i++) { const q = E.at(-1); E.push([q[0], q[1] + PH], [q[0] - PW, q[1] + PH]) }
      const uno = (q, dx, k) => g.objeto('08-sofa', q[0] + dx, q[1], { s: 420, r: q[2] * 180 / PI, v: { e: 'espera', k } })
      g.en(0, 0, {}, () => {
        g.forma(pRect(MU, -40, 700, 1300), 'oscuro', { sin: true })
        uno(sube(1130, 3, t, 1.2), 0, 0); uno(sube(840, 4, t, 0.5), 0, cl(t / 9)); uno([x, y, r], -re * 16, cl(t / 6))
        g.en(z * 7, 0, {}, () => { g.forma(pRect(MU, -40, 700, DIN + 40), 'tema', { som: [-40, 0] }); g.forma(pRect(MU - 18, DIN - 40, 700, 44), 'claro', { lw: 6 }) })
        g.forma([...E, [E.at(-1)[0], 2000], [1200, 2000], [1200, YE]], 'tema', { som: [-30, 30], den: 0.25 }) })
      g.titular(p.tit, 90, 270, { t0: 3.3, clave: 3.75, s: 158, an: 650 })
    }) }

  // ── 5 · una botella dada vuelta: cinco fichas se traban en arco y sostienen a todas; se corre una y se vacía de golpe
  { const X = 700, R = 44, T = 2.45, N = 60, ARCO = [[-139, 1014], [-84, 945], [0, 919], [84, 945], [139, 1014]].map(q => [X + q[0], q[1]]), IZ = [[350, -900], [350, 865], [565, 1080], [565, 1330]], DE = IZ.map(q => [X * 2 - q[0], q[1]]), pares = q => q.slice(1).map((v, i) => [...q[i], ...v])
    const S = simula({ n: N, r: R, D: 6, t0: -2.6, vmax: 2300, freno: 0.999, fuerza: (x, y, i, t) => [t > T && y > 760 && y < 1100 ? 9000 * sin(t * 34 + i * 2.4) : 0, 4600], muros: () => [...pares(IZ), ...pares(DE)], nace: i => i < 5 ? [-2.6, ...ARCO[i]] : i > N - 6 ? [-0.02, X + [-70, 60, -20, 78, 5][i % 5], 1060 + (N - 1 - i) * 74, 0, 500] : [-2.6, X - 270 + ((i - 5) % 6) * 104 + (floor((i - 5) / 6) % 2) * 26, 800 - floor((i - 5) / 6) * 96], clava: (i, t) => { if (i > 4 || t > T + (i === 3 ? 0 : 0.05)) return; const k = i === 3 ? va(t, T - 0.5, 0.5, 'in2') : 0; return [ARCO[i][0] - 8 * k, ARCO[i][1] + 16 * k] } })
    pieza('x-cuel-arco', F, { pal: 'petroleo', hold: 5.8, que: 'Fichas trabadas en el cuello de una botella: se mueve una sola y se desarma todo', tit: 'Se traban|entre *ellas' }, (g, t, p) => {
      const pos = S(t), gr = 30, fuera = (q, s) => [[q[0][0] - s * gr, q[0][1]], [q[1][0] - s * gr, q[1][1] + 12], [q[2][0] - s * gr, q[2][1] + 12], [q[3][0] - s * gr, q[3][1]]], tr = golpe(t, T - 0.5, 0.12) + golpe(t, T - 0.3, 0.12)
      g.camara([[0, 700, 1000, 1.5], [T + 0.05, 540, 960, 1, 0.95, 'abre']], () => {
        g.forma([...IZ, ...DE.slice().reverse()], 'papel', { sin: true, som: [60, 0], den: 0.2 })
        for (let i = 0; i < N; i++) { const q = pos(i); if (q) disco(g, q[0] + (i === 3 ? tr * 6 : 0), q[1], R, i < 5 ? {} : { e: 'espera', k: cl((min(t, T) + 0.6) / 8) }) }
        for (const [q, s] of [[IZ, 1], [DE, -1]]) { g.forma([...q, ...fuera(q, s).reverse()], 'tema', { som: s > 0 ? [-10, 0] : [-8, 0] }); g.forma(pRedondo(q[3][0] - s * gr / 2 - 34, 1300, 68, 52, 14), 'oscuro', { lw: 5 }) }
      }, { acerca: 0.004 })
      g.titular(p.tit, 66, 1230, { t0: T + 0.65, clave: T + 1.35, s: 112, an: 408 })
    }) }

  // ── 6 · se suman setters, pero cada uno frena en la misma consulta. La fila no se entera
  { const XS = [540, 235, 845], ENTRA = [-2, 1.35, 2.55], AT = 0.62, Y = 1010, YV = 640
    // un solo «vos» que contesta de a una consulta. C: ficha i → setter, cuándo llega, cuándo le contestan
    const C = []; { const lib = ENTRA.slice(); let vos = -1.2; for (let i = 0; i < 16; i++) { let s = 0; for (let j = 1; j < 3; j++) if (lib[j] < lib[s]) s = j; const a = lib[s]; vos = max(vos, a + 0.2); const ini = vos; vos += AT; lib[s] = vos + 0.18; C.push({ s, a, ini, f: vos }) } }
    const lugar = k => { const f = floor(k / 9), c = k % 9; return [f % 2 ? 930 - c * 97.5 : 150 + c * 97.5, 1275 + f * 104] }
    pieza('x-cuel-pasa-por-uno', F, { pal: 'verde-plano', hold: 5.6, que: 'Uno, dos, tres setters: todos esperan la respuesta del mismo cuadrado y la fila avanza igual', tit: 'Todos te|preguntan a *vos', vos: 'vos' }, (g, t, p) => {
      const act = C.find(q => t >= q.ini && t < q.f)
      ENTRA.forEach((e, j) => { if (t < e) return; const x = XS[j], k = va(t, e + 0.15, 0.35, 'sua'), a = [x, Y - 76], b = [540 + (x - 540) * 0.2, YV + 98], viva = act && act.s === j; g.trazo([a, b], { k, lw: viva ? 13 : 6, c: viva ? 'tema' : g.P.mu }); if (viva) { const u = (t - act.ini) / AT, v = u < 0.5 ? va(u, 0, 0.45, 'sua') : 1 - va(u, 0.55, 0.45, 'sua'), q = [mix(a[0], b[0], v), mix(a[1], b[1], v)]; g.forma(pElipse(q[0], q[1], 19, 19, 16), 'tema', { lw: 5 }) } })
      const idas = q => va(t, q - 0.02, 0.3, 'sua')
      for (let i = 34; i >= 0; i--) { const c = C[i]; let k = i; for (const q of C) if (C.indexOf(q) < i) k -= idas(q.a); if (k > 26.6) continue; const fl = floor(k), fr = k - fl, A = lugar(fl), B = lugar(fl + 1); let P = [mix(A[0], B[0], fr), mix(A[1], B[1], fr)], v = { e: 'espera', k: cl(0.08 + (t + 3 - i * 0.12) / 11) }
        if (c) { const u = idas(c.a), z = [XS[c.s], Y + 118]; P = [mix(P[0], z[0], u), mix(P[1], z[1], u)]; if (t >= c.f) { const w = va(t, c.f + 0.05, 0.42, 'in2'); P[0] += w * (c.s === 1 ? -420 : 720); v = { e: 'atendida' } } }
        if (P[0] > -60 && P[0] < 1140) disco(g, P[0], P[1], 36, v) }
      ENTRA.forEach((e, j) => { if (t < e) return; const b = g.setter(XS[j], Y + (1 - va(t, e, 0.3)) * -40, 144, { o: cl((t - e) / 0.1) }), c = C.find(q => q.s === j && t >= q.a + 0.1 && t < q.f); if (c) g.txt('?', b.x, b.y + 2, { f: 'k', w: 700, s: 104, c: CREMA }) })
      const la = act ? golpe(t, act.f - 0.12, 0.12) : 0; g.setter(540, YV, 190, { esc: 1 + 0.05 * la }); g.txt(p.vos, 540, YV, { f: 'k', w: 700, s: g.entra(p.vos, 150, 84, { f: 'k', w: 700 }), c: CREMA })
      g.titular(p.tit, 90, 190, { t0: 2.9, clave: 3.75, s: 124 })
    }) }

  // ── 7 · cuatro puestos, uno debajo del otro: se ensancha donde se amontona y el montón baja al siguiente
  { const YK = [670, 895, 1120, 1345], X = 705, AN = 290, R = 27, N = 46, AB = [-9, 1.15, 2.75, 99], hueco = (i, t) => mix(62, 250, i ? va(t, AB[i], 0.16, 'in2') : 1), P = (i, t) => { const h = hueco(i, t) / 2; return [[[X - AN, YK[i] - 74], [X - h, YK[i]]], [[X + AN, YK[i] - 74], [X + h, YK[i]]]] }
    const TN = i => i < 34 ? -3 + i * 0.055 : (i - 34) * 0.42, S = simula({ n: N, r: R, D: 5.6, t0: -3, vmax: 1100, nace: i => [TN(i), X + (((i * 0.618) % 1) - 0.5) * 150, 440, 0, 500], fuerza: () => [0, 2200], muros: t => { const M = [[X - AN, -200, X - AN, 1300], [X + AN, -200, X + AN, 1300]]; YK.forEach((y, i) => { for (const [a, b] of P(i, t)) M.push([...a, ...b]); if (i && t < AB[i] && (((t + 6 + i * 0.2) % 0.55) > 0.13)) M.push([X - 40, y + 4, X + 40, y + 4]) }); return M } })
    pieza('x-cuel-se-muda', F, { pal: 'petroleo-plano', hold: 5.5, que: 'Cuatro puestos en línea: al ensanchar el que traba, el montón se corre al siguiente', tit: 'El atasco|se *muda', pasos: ['contesta', 'califica', 'sigue', 'agenda'] }, (g, t, p) => {
      const pos = S(t); for (const s of [-1, 1]) g.trazo([[X + s * (AN + 6), YK[0] - 74], [X + s * (AN + 6), 1300]], { lw: 5, c: g.P.ln, fija: true })
      for (let i = 0; i < N; i++) { const q = pos(i); if (q && q[1] > 520) disco(g, q[0], q[1], R, q[1] > YK[3] + 20 ? { e: 'atendida' } : {}, cl((q[1] - 520) / 60)) }
      const vivo = t < 1.5 ? 1 : t < 3.1 ? 2 : 3
      YK.forEach((y, i) => { const z = golpe(t, AB[i] + 0.12) * 10; P(i, t).forEach(([a, b], j) => barra(g, [a[0] + (j ? 1 : -1) * 6, a[1] + 12], [b[0], b[1] + 14], 30, 'tinta', { sem: i })); g.txt(p.pasos[i] || '', 372 - z, y - 26, { f: 'n', w: i === vivo ? 800 : 600, s: g.entra(p.pasos[i] || '', 290, 74), a: 'd', c: i === vivo ? g.P.tx : g.P.mu }) })
      g.titular(p.tit, 90, 200, { t0: 2.1, clave: 3.45, s: 136 })
    }) }

  // ── 8 · tres puestos con ritmos distintos: entre el rápido y el lento crece una torre
  { const Y = 1340, XS = [165, 610, 905], PER = [0.23, 1.0, 0.3], R = 37, N = 34, V = 230
    // a: cuándo la suelta el primero · b: cuándo la termina el segundo · c: cuándo la termina el tercero
    const Q = []; { let b = -0.55, c = 0; for (let i = 0; i < N; i++) { const a = -0.9 + i * PER[0]; b = max(b, a + 0.2) + PER[1]; b = round((b + 0.55) / PER[1]) * PER[1] - 0.55; c = b + 0.5; Q.push([a, b, c]) } }
    const arco = (a, b, k, h) => [mix(a[0], b[0], k), mix(a[1], b[1], k) - 4 * h * k * (1 - k)]
    pieza('x-cuel-ritmos', F, { pal: 'rojo-plano', hold: 5.4, que: 'Tres puestos laten a distinto ritmo; la pila crece delante del lento', tit: 'Mirá dónde se|*amontona' }, (g, t, p) => {
      const hay = i => [306 + (i % 2) * 78, Y - R - 4 - floor(i / 2) * 75]
      for (let i = 0; i < N; i++) { const [a, b, c] = Q[i], sale = b - PER[1]; if (t < a - 0.3) continue; let pre = 0; for (let j = 0; j < i; j++) pre += t >= Q[j][1] - PER[1] ? 1 : 0; const k = max(0, i - pre), destino = hay(k), S1 = [XS[0], Y - 190], S2 = [XS[1], Y - 190], S3 = [XS[2], Y - 190]; let P, v = {}
        if (t < a) P = arco([-80, Y - 60], S1, va(t, a - 0.3, 0.3, 'lin'), 60); else if (t < sale) { const u = va(t, a, 0.26, 'lin'); let ant = destino; const ul = Q.slice(0, i).map(q => q[1] - PER[1]).filter(s => s <= t).at(-1); if (ul != null && ul > a) { const w = va(t, ul, 0.16, 'in2'), o = hay(k + 1); ant = [mix(o[0], destino[0], w), mix(o[1], destino[1], w)] } P = u < 1 ? arco(S1, destino, u, 90) : ant; v = { e: 'espera', k: cl((t - a) / 7) } } else if (t < b) P = arco(hay(0), S2, va(t, sale, 0.24, 'lin'), 140); else if (t < c) P = arco(S2, S3, va(t, b, 0.3, 'lin'), 90); else { P = arco(S3, [1180, Y - 60], va(t, c, 0.3, 'lin'), 60); v = { e: 'atendida' } }
        if (P[0] < 1160) disco(g, P[0], P[1], R, v) }
      g.trazo([[-20, Y], [1100, Y]], { lw: 7 })
      XS.forEach((x, j) => { const fase = j === 0 ? 0.9 : j === 1 ? 0.55 : 0.05, u = ((t + fase + 9 * PER[j]) % PER[j]) , g0 = u < 0.14 ? sin(u / 0.14 * PI) : 0, al = 150 * (1 - 0.16 * g0); g.forma(pRect(x - 75 - 8 * g0, Y - al, 150 + 16 * g0, al), 'tinta', { lw: 4, sem: j })
        g.recorta(c => c.rect(x - 122, Y, 244, 200), () => { const s = PER[j] * V; for (let m = -3; m < 4 + 260 / s; m++) { const X = x - u * V + m * s; if (abs(X - x) < 130) g.rect(X - 6, Y + 40, 12, abs(X - x) < 14 ? 92 : 62, 0, abs(X - x) < 14 ? g.P.ac : g.P.mu) } }) })
      g.titular(p.tit, 90, 200, { t0: 2.5, clave: 3.5, s: 124 })
    }) }

  // ── 9 · las mismas fichas por dos caminos: de a una, o juntas a las 9
  { const XA = 285, XB = 785, R = 36, N = 41, T = 3.25, YP = 1010, PI0 = 1560, TN = i => -1.5 + i * 0.176, BO = 188
    const S = simula({ n: N, r: R, D: 5.8, t0: -1.5, nace: i => [TN(i), XB + (((i * 0.618) % 1) - 0.5) * 60, 440, 0, 700], fuerza: () => [0, 2900], muros: t => { const M = [[XB - BO, -200, XB - BO, PI0], [XB + BO, -200, XB + BO, PI0], [XB - BO, PI0, XB + BO, PI0], [XB - 76, PI0 - 152, XB + 76, PI0 - 152], [XB - 76, PI0 - 152, XB - 76, PI0], [XB + 76, PI0 - 152, XB + 76, PI0]]; if (t < T) M.push([XB - BO, YP, XB + BO, YP]); return M } })
    pieza('x-cuel-tanda', F, { pal: 'rojo-plano', hold: 5.6, que: 'Las mismas fichas: unas salen apenas entran, las otras se juntan y caen todas a la misma hora', a: 'de a|una', b: 'todas a|las *9' }, (g, t, p) => {
      const pos = S(t), k = va(t, T - 0.03, 0.13, 'in2'), z = golpe(t, T + 0.42, 0.2)
      g.trazo([[540, 560], [540, PI0]], { lw: 5, c: g.P.ln }); g.en(0, z * 6, {}, () => { g.piso(PI0 + 3)
        let lat = 0; for (let i = 0; i < N; i++) { const u = t - TN(i); if (u < 0 || u > 1.75) continue; const y0 = 440, y1 = PI0 - 152 - R, d = sqrt(2 * (y1 - y0) / 2900) * 0.86; if (u < d) { const y = min(y1, y0 + 200 * u + 0.5 * (2 * (y1 - y0 - 200 * d) / d / d) * u * u); if (y > 560) disco(g, XA, y, R, {}, cl((y - 560) / 60)) } else { const w = u - d; if (w < 0.1) lat = sin(w / 0.1 * PI); const q = cl(w / 0.5); disco(g, XA - q * 400, y1 - 4 * 60 * q * (1 - q) + (q > 0.5 ? (q - 0.5) * 60 : 0), R, w > 0.05 ? { e: 'atendida' } : {}) } }
        g.setter(XA, PI0 - 75 + 3 * lat, 150); g.setter(XB, PI0 - 75, 150)
        for (let i = 0; i < N; i++) { const q = pos(i); if (q && q[1] > 560) disco(g, q[0], q[1], R, { e: 'espera', k: cl((t - TN(i)) / 7.5) }, cl((q[1] - 560) / 60)) }
        for (const s of [-1, 1]) g.trazo([[XB + s * (BO + 6), 640], [XB + s * (BO + 6), YP + 16]], { lw: 7 }); if (k < 1) for (const s of [-1, 1]) barra(g, [XB + s * (BO + 14), YP + 16], [XB + s * (BO * k), YP + 16], 30, 'tema') })
      g.titular(p.a, XA, 300, { a: 'c', t0: 0.05, s: 118, an: 420 }); g.titular(p.b, XB, 300, { a: 'c', t0: 0.6, clave: 1.2, s: 118, an: 430 })
    }) }

  // ── 10 · cada persona que entra se conecta con todas. Las líneas terminan tapando a la gente
  { const T = [-1, -1, -1, 0.75, 1.5, 2.1, 2.55, 2.88, 3.12, 3.32, 3.5, 3.66], CX = 540, CY = 1060, RA = 392
    pieza('x-cuel-hilos', F, { pal: 'verde-plano', hold: 5.4, que: 'Tres personas y tres líneas; con cada una que se suma, las líneas crecen más que la gente', tit: 'Sumás gente,|crecen los *hilos' }, (g, t, p) => {
      const m = T.reduce((a, s) => a + va(t, s, 0.4, 'sua'), 0), n = T.filter(s => t >= s).length, P = T.slice(0, n).map((s, i) => { const a = -PI / 2 + 2 * PI * i / max(3, m), r = mix(RA + 130, RA, va(t, s, 0.3, 'borde')); return [CX + cos(a) * r, CY + sin(a) * r] }), z = 128 - 2.6 * max(0, m - 3)
      P.forEach((q, i) => g.setter(q[0], q[1], z, { sem: i, esc: mix(0.35, 1, va(t, T[i], 0.2, 'sua')) }))
      for (let i = 1; i < n; i++) for (let j = 0; j < i; j++) { const k = va(t, T[i] + 0.2 + (j % 4) * 0.03, 0.26, 'sua'); if (k > 0) g.trazo([P[i], P[j]], { k, lw: 11, c: 'tema', sem: i * 13 + j, fija: true }) }
      g.titular(p.tit, 90, 200, { t0: 2.3, clave: 3.9, s: 124 })
    }) }

  // ── 11 · un río visto de arriba: ancho y lleno, después una garganta, después el cauce seco
  { const R = 36, N = 96, AN = [[-900, 90, 985], [0, 130, 950], [500, 85, 930], [1000, 140, 985], [1480, 110, 940], [1760, 400, 680], [1880, 482, 590], [2300, 492, 600], [2430, 380, 720], [2760, 90, 960], [3200, 140, 1000], [3900, 80, 940]], IZ = V9.curva(AN.map(q => [q[1], q[0]]), 9), DE = V9.curva(AN.map(q => [q[2], q[0]]), 9), pares = q => q.slice(1).map((v, i) => [...q[i], ...v]), M = [...pares(IZ), ...pares(DE)]
    const SOL = IZ.findIndex(q => q[1] >= 2290), HILO = V9.curva([[546, 2280], [560, 2480], [500, 2680], [556, 2900], [516, 3150], [560, 3500], [540, 3900]], 10), S = simula({ n: N, r: R, D: 6.4, t0: -3, vmax: 520, freno: 0.985, fondo: 3800, nace: i => i < 58 ? [-3, 200 + ((i * 0.618) % 1) * 680, -420 + i * 31, 0, 300] : [-1.6 + (i - 58) * 0.17, 200 + ((i * 0.618) % 1) * 680, -700, 0, 400], fuerza: (x, y) => [y > 2320 ? (V9.punto(HILO, (y - 2280) / 1620)[0] - x) * 26 : (540 - x) * 0.6, 900], muros: t => ((t + 9) % 0.85) > 0.34 ?[...M, [470, 2010, 610, 2010]] : M })
    pieza('x-cuel-rio', F, { pal: 'azul-plano', hold: 6.2, que: 'La cámara baja siguiendo un río lleno que entra en una garganta; después, el cauce ancho está seco', tit: 'Acá se|*angosta' }, (g, t, p) => {
      const pos = S(t)
      g.camara([[0, 540, 330, 1], [0.15, 540, 1880, 1, 3.0, 'viaje'], [3.75, 540, 2560, 1, 1.35, 'viaje']], (c, C) => {
        const ve = q => q[1] > C.y - 1150 && q[1] < C.y + 1150, tramo = L => L.filter(ve), I = tramo(IZ), D = tramo(DE)
        // la orilla se repite hacia afuera, como en una carta
        for (const [d, w] of [[34, 4], [76, 3]]) { g.trazo(I.map(q => [q[0] - d - 10 * sin(q[1] / 90), q[1]]), { lw: w, c: g.P.ln, fija: true }); g.trazo(D.map(q => [q[0] + d + 10 * sin(q[1] / 110), q[1]]), { lw: w, c: g.P.ln, fija: true }) }
        const AI = IZ.slice(0, SOL + 1), AD = DE.slice(0, SOL + 1), agua = [...tramo(AI), ...tramo(AD).reverse()]
        if (C.y > 1100) { const seco = [...tramo(IZ.slice(SOL)), ...tramo(DE.slice(SOL)).reverse()]; if (seco.length > 3) { g.poli(seco, g.P.sf); g.trama(seco, { rayas: true, den: 0.14, paso: 26, c: g.P.mu }) }
          for (let i = 0; i < 15; i++) { const x = 190 + ((i * 0.618) % 1) * 660, y = 2620 + i * 62; if (abs(x - 540) < 90) continue; g.trazo([[x - 54, y], [x - 12, y + 16], [x + 14, y - 12], [x + 52, y + 8]], { lw: 4, c: g.P.mu, fija: true }); g.trazo([[x - 12, y + 16], [x - 22, y + 50]], { lw: 4, c: g.P.mu, fija: true }) }
          const h = tramo(HILO); if (h.length > 2) { const f = h.map(q => [q[0], q[1], mix(54, 15, cl((q[1] - 2280) / 420))]); g.poli([...f.map(q => [q[0] - q[2], q[1]]), ...f.slice().reverse().map(q => [q[0] + q[2], q[1]])], col8(g)) } }
        if (agua.length > 3) g.poli(agua, col8(g))
        for (let j = 1; j < 8; j++) { const u = j / 8, L = AI.map((q, i) => [mix(q[0], AD[i][0], u) + 9 * sin(q[1] / 70 + j), q[1]]).filter(ve); if (L.length > 2) g.trazo(L, { lw: 4, c: 'tema', dash: [70 + j * 13 % 40, 120 + j * 37 % 70], corre: j * 90 - t * 330, fija: true }) }
        g.trazo(I, { lw: 9 }); g.trazo(D, { lw: 9 })
        for (let i = 0; i < N; i++) { const q = pos(i); if (q && ve(q)) disco(g, q[0], q[1], R) }
        g.titular(p.tit, 62, 1960, { t0: 2.9, clave: 3.5, s: 112, an: 372 }) }) }) }

  // ── 12 · una pila larguísima de consultas: todas con la misma línea vacía. Al final, la lapicera con la tapa puesta
  { const N = 11, PIE = 212, B0 = 640, y = i => B0 + i * PIE, FIN = y(N - 1), T0 = 0.25, D = 3.1
    nuevo('08-lapicera', { w: 760, h: 100, p: { punta: [-380, 0] }, dib(g) { g.forma(pRedondo(-60, -40, 420, 80, 34), 'tinta', { som: [0, -22] }); g.forma(pRedondo(336, -24, 44, 48, 14), 'tema', { lw: 5 }); g.forma(pRedondo(-380, -50, 350, 100, 40), 'tema', { som: [0, -26] }); g.forma(pRedondo(-330, -66, 262, 26, 12), 'papel', { lw: 5 }); g.forma(pRect(-52, -50, 24, 100), 'papel', { lw: 5 }) } })
    pieza('x-cuel-firma', F, { pal: 'verde-mesa', hold: 6, que: 'La cámara baja por una pila de consultas sin responder y termina en una lapicera tapada', tit: 'Falta|tu *ok', linea: 'ok', hojas: ['¿Le paso el precio?', '¿Le mando el audio?', '¿Le doy el jueves?', '¿Le insisto a Fede?', '¿Contesto así?', '¿Cierro a Caro?', '¿Le corro la llamada?', '¿Le ofrezco otro plan?', '¿Qué le digo a Nico?', '¿Sigo con esta?', '¿La agendo igual?'] }, (g, t, p) => {
      g.camara([[0, 540, B0 - 60, 1.12], [T0, 540, FIN + 250, 1, D, 'mesa']], (c, C) => {
        for (let i = N - 1; i >= 0; i--) { if (y(i) < C.y - 1000 || y(i) - PIE * 1.6 > C.y + 1000) continue; const s = p.hojas[i % p.hojas.length], w = 800, h = i ? 420 : 1500
          g.pliego(540 + (rnd(i, 3) - 0.5) * 70, y(i) - h / 2, w, h, { r: (rnd(i, 5) - 0.5) * 3.4, sem: i }, () => { g.txt(s, 60, h - 138, { f: 'n', w: 700, s: g.entra(s, w - 130, 78, { f: 'n', w: 700 }), a: 'i', c: TINTA }); g.txt(p.linea, 60, h - 54, { f: 'n', w: 500, s: 56, a: 'i', c: TINTA }); g.trazo([[60 + V9.mide(p.linea, { f: 'n', w: 500, s: 56 }) + 26, h - 34], [w - 70, h - 34]], { lw: 5, c: TINTA, fija: true }) }) }
        g.con('cartulina', () => g.objeto('08-lapicera', 560, FIN + 200, { s: 820, r: -6 }))
        g.titular(p.tit, 130, FIN + 480, { t0: 3.5, clave: 4.2, s: 200 }) }, { acerca: 0.004 }) }) }

  // ── 13 · seis quieren salir a la vez por la única puerta; dan un paso atrás y salen de a uno
  { const Y = 1510, AL = 520, PX = 540, HW = 112, HH = 580, T1 = 0.95, T2 = 2.3, T3 = 2.95, CADA = 0.44, ROPA = ['papel', 'segundo', 'claro'], PELO = ['largo', 'corto', 'rodete', 'rulos', 'corto', 'largo'], ORD = [0, 3, 1, 4, 2, 5]
    const xf = (i, t) => { const s = i < 3 ? -1 : 1, k = i % 3, lejos = PX + s * (520 + k * 150), traba = PX + s * (74 + k * 74), espera = PX + s * (205 + k * 92), n = ORD.indexOf(i), go = T3 + n * CADA; let x = mix(lejos, traba, va(t, 0.05 + k * 0.07, T1 - 0.05, 'borde')); if (t > T1 && t < T2) x += -s * 9 * max(0, sin((t - T1) * 17 + i)); x = mix(x, espera, va(t, T2, 0.4, 'sua')); const nk = ORD.slice(0, n).filter(j => (j < 3) === (i < 3)).reduce((a, j) => a + va(t, T3 + ORD.indexOf(j) * CADA, 0.4, 'sua'), 0); x -= s * 92 * nk; if (t < go) return [x, false]; const x0 = espera - s * 92 * nk, u = va(t, go, 0.34, 'lin'); return t < go + 0.34 ? [mix(x0, PX, u), false] : [PX - s * 420 * (t - go - 0.34) / 0.5, true] }
    pieza('x-cuel-una-puerta', F, { pal: 'petroleo-teatro', hold: 6.3, que: 'Seis figuras se traban en la única puerta del decorado; dan un paso atrás y salen de a una', tit: 'Todos a la *vez' }, (g, t, p) => {
      const te = t > T1 && t < T2 ? sin((t - T1) * 34) * 5 : 0, dib = (i, dentro) => { const [x, d] = xf(i, t); if (d !== dentro || (d && abs(x - PX) > 260)) return; const v = abs(xf(i, t + 0.04)[0] - xf(i, max(0, t - 0.04))[0]), s = i < 3 ? 1 : -1, traba = t > T1 && t < T2, atras = t >= T2 && t < T2 + 0.4; g.figura(x, Y + (dentro ? 0 : 14 + (i % 3) * 10), AL + (i % 3) * 14, { rol: 'lead', mira: s, ropa: ROPA[i % 3], pelo: PELO[i], pose: traba ? (floor(t * 8 + i) % 2 ? 'golpea2' : 'ofrece') : v > 5 ? ['camina', 'camina2', 'camina3', 'camina4'][(floor(t * 8 + 1e-6) + i) % 4] : 'parado', ficha: { e: 'espera', k: cl(t / 12 + i * 0.05) } }) }
      g.tablas(Y); const hueco = pRect(PX - HW, Y - HH, HW * 2, HH)
      g.en(te, 0, { r: te * 0.0012 }, () => { g.poli(pRect(PX - HW - 10, Y - HH - 10, HW * 2 + 20, HH + 10), TINTA) })
      g.recorta(c => c.rect(PX - HW + te, Y - HH, HW * 2, HH + 40), () => { for (let i = 0; i < 6; i++) dib(i, true) })
      g.en(te, 0, { r: te * 0.0012 }, () => { g.calada(pRect(130, 640, 820, Y - 640), [hueco], 'claro'); for (const [a, b, w, h] of [[PX - HW - 34, Y - HH - 34, 36, HH + 34], [PX + HW - 2, Y - HH - 34, 36, HH + 34], [PX - HW - 34, Y - HH - 36, HW * 2 + 68, 38]]) g.forma(pRect(a, b, w, h), 'papel'); g.forma(pRect(110, 610, 860, 56), 'oscuro') })
      for (const k of [2, 1, 0]) for (const i of [k, k + 3]) dib(i, false)
      g.telon({ an: 70 }); g.titular(p.tit, 130, 260, { t0: 1.25, clave: 2.0, s: 128, an: 820 }) }) }

  // ── 14 · todos van a preguntarle a la misma persona: por cada una que atiende, del otro lado aparece otra
  { const GIRA = [0.95, 1.85, 2.6, 3.2, 3.65], LLEGA = [[-1, 0, -1], [1, 0, 0.55], [-1, 1, 1.45], [1, 1, 2.2], [-1, 2, 2.85], [1, 2, 3.35]], XK = [262, 368, 452], ROPA = ['papel', 'claro', 'segundo'], PELO = ['corto', 'largo', 'rulos', 'rodete', 'corto', 'largo']
    pieza('x-cuel-giro', F, { pal: 'verde-teatro', hold: 5.5, que: 'Vos en el centro: girás para contestar una consulta y del otro lado ya hay otra', tit: 'Preguntale|a *él' }, (g, t, p) => {
      const n = GIRA.filter(s => t >= s).length, mira = n % 2 ? 1 : -1, u = n ? t - GIRA[n - 1] : 9, fin = t > 4.3
      g.tablas(1510)
      const papel = q => { g.forma(pRect(-74, -190, 148, 190), 'papel', { lw: 5 }); g.txt('?', 0, -92, { f: 'k', w: 700, s: 150, c: TINTA }) }
      LLEGA.map((q, i) => [q, i]).sort((a, b) => b[0][1] - a[0][1]).forEach(([[s, k, T], i]) => { if (t < T) return; const d = XK[k]; g.figura(540 + s * (d + 420), 1560 - k * 22, 620 - k * 18, { rol: 'setter', mira: -s, ropa: ROPA[k], pelo: PELO[i], lleva: papel, hace: [[T, 'camina', -s * 420, 0.55], [T + 0.55, 'saluda']] }) })
      g.figura(540, 1590, 800, { rol: 'vos', mira, pose: fin ? 'cansado' : u < 0.13 ? 'parado' : floor(V9.paso(t, 8) * 4) % 2 ? 'habla' : 'habla2', lleva: null })
      g.telon({ an: 56 }); g.titular(p.tit, 120, 290, { t0: 1.3, clave: 2.1, s: 140, an: 820 }) }) }

  // ── 15 · luces quietas en un puente, de lejos. De cerca, todas esperan detrás de la misma barrera
  { const YD = 1060, XB = 1210, N = 46, PA = 62, TO = [-1690, -830, 30, 890], cable = TO.slice(1).map((b, i) => Array.from({ length: 21 }, (_, j) => { const u = j / 20; return [mix(TO[i], b, u), YD - 430 + 350 * 4 * u * (1 - u)] })), AGUA = Array.from({ length: 46 }, (_, i) => [-1500 + ((i * 0.618) % 1) * 3400, YD + 300 + (i % 23) * 28, 50 + 110 * rnd(i, 2)])
    pieza('x-cuel-puente-luces', F, { pal: 'noche', hold: 5.8, que: 'Una hilera de luces quietas en un puente; la cámara se acerca y todas esperan detrás de una barrera baja', a: 'Así está tu', b: 'lunes' }, (g, t, p) => {
      g.camara([[0, 60, 1000, 0.42], [0.7, 1190, 940, 1.18, 2.3, 'viaje']], (c, C) => {
        const ve = (x, m = 60) => abs(x - C.x) < 540 / C.z + m
        for (const x of TO) if (ve(x, 200)) { for (const s of [-1, 1]) g.trazo([[x + s * 34, YD - 440], [x + s * 46, YD + 330]], { lw: 10 }); for (const y of [YD - 430, YD - 230]) g.trazo([[x - 38, y], [x + 38, y]], { lw: 9 }) }
        for (const L of cable) { g.trazo(L, { lw: 7 }); L.forEach((q, j) => { if (j % 2 === 0 && j && j < 20 && ve(q[0])) g.trazo([q, [q[0], YD + 40]], { lw: 4, c: g.P.mu }) }) }
        for (const [d, w] of [[44, 10], [84, 6]]) g.trazo([[-1700, YD + d], [2300, YD + d]], { lw: w })
        for (const [x, y, l] of AGUA) if (ve(x, 200)) g.trazo([[x - l, y], [x, y + 5], [x + l, y]], { lw: 5, c: g.P.mu })
        // la fila: la última siempre está llegando
        for (let i = 0; i < N; i++) { const x = XB - 88 - i * PA, ll = i > 38 ? va(t, (i - 39) * 0.32 - 0.2, 0.9, 'borde') : 1; if (ll > 0 && ve(x)) g.ficha(mix(-1800, x, ll), YD + 10, 27, { e: 'espera', k: cl(0.62 - i * 0.012) }) }
        // la barrera y la garita con el setter que todavía no llegó
        const X = XB + 190; g.forma(pRect(X - 26, YD - 116, 52, 156), 'papel'); g.forma(pRect(XB - 52, YD - 100, 262, 38), 'papel'); for (let i = 0; i < 4; i++) g.poli([[XB - 34 + i * 62, YD - 96], [XB - 6 + i * 62, YD - 96], [XB - 22 + i * 62, YD - 66], [XB - 50 + i * 62, YD - 66]], TIZA)
        g.forma([[X + 46, YD - 270], [X + 206, YD - 270], [X + 206, YD + 40], [X + 46, YD + 40]], 'papel'); g.trazo([[X + 26, YD - 272], [X + 226, YD - 272]], { lw: 14 }); g.setter(X + 126, YD - 160, 96, { vacio: true }) })
      g.tiza(p.a, 540, 330, { f: 'n', s: 108, w: 700, t0: 2.7, cada: 0.04 }); g.tiza(p.b, 540, 500, { t0: 3.3, s: 270 }) }) }

  // ── 16 · tres golpecitos buscando el hueco: en los dos primeros queda una mota, en el tercero se raja todo
  { const P = [[262, 1290], [818, 1290], [540, 1446]], G0 = [[0.45, 0.7], [1.45, 1.7], [2.5, 2.8]], ROMPE = 2.84, OSC = '#10151a'
    // rajaduras: ángulo en grados y largo. Para arriba, cortas: ahí está la cara
    const RAJA = [[-172, 450], [-156, 390], [-118, 140], [-62, 140], [-24, 390], [-7, 450], [24, 330], [62, 180], [116, 180], [157, 340]].map(([a, l], i) => { const L = [P[2]], A = a * PI / 180; for (let j = 1; j <= 6; j++) { const r = l * j / 6, d = (rnd(i * 7 + j, 3) - 0.5) * l * 0.2; L.push([P[2][0] + cos(A) * r - sin(A) * d, P[2][1] + sin(A) * r + cos(A) * d]) } const q = L[3], b = A + (i % 2 ? 0.7 : -0.7), l2 = l * 0.3; return [L, [q, [q[0] + cos(b) * l2 * 0.5, q[1] + sin(b) * l2 * 0.5 + 8], [q[0] + cos(b) * l2, q[1] + sin(b) * l2]]] })
    pieza('x-cuel-tres-golpes', F, { pal: 'noche', sobre: true, hold: 4.8, que: 'La tiza golpea en tres puntos del pecho; en el tercero salen rajaduras', a: '¿acá?', b: '¿acá?', c: 'acá' }, (g, t, p) => {
      const doble = (L, o) => { g.con('cartulina', () => g.trazo(L.map(q => [q[0] + 4, q[1] + 6]), { ...o, lw: o.lw + 12, c: OSC })); g.trazo(L, o) }, tz = (s, x, y, o) => { for (const d of [0, 0, 5, 10]) g.tiza(s, x + d, y + d, { ...o, c: OSC }); g.tiza(s, x, y, o) }, FIN = 4.5
      P.forEach(([x, y], i) => { if (t < G0[i][0] || t > FIN) return; const n = t >= G0[i][1] ? 9 : 5; g.circ(x + 3, y + 4, 19, OSC); for (let j = 0; j < n; j++) { const a = rnd(j, i) * 6.3, r = 8 + 26 * rnd(j, i + 4), k = pr(t, G0[i][j < 5 ? 0 : 1], 0.16); g.circ(x + cos(a) * r * k, y + sin(a) * r * k, 5 + 6 * rnd(j, i + 9), TIZA) } g.circ(x, y, 13, TIZA) })
      if (t >= ROMPE) RAJA.forEach(([L, B], i) => { const o = { t0: ROMPE + (i % 3) * 0.02, d: 0.3, curva: 'out5', lw: 20, tf: FIN }; doble(L, o); doble(B, { ...o, t0: ROMPE + 0.12, d: 0.2, lw: 13 }) })
      tz(p.a, 262, 1165, { t0: G0[0][1] + 0.02, s: 150, seca: true, tf: 2.3, an: 380 }); tz(p.b, 818, 1165, { t0: G0[1][1] + 0.02, s: 150, seca: true, tf: 2.45, an: 380 }); tz(p.c, 540, 1190, { t0: ROMPE + 0.12, s: 300, seca: true, tf: FIN })
      // la barrita va de punto en punto y golpea
      const i = t < 1.0 ? 0 : t < 2.0 ? 1 : 2, de = i ? P[i - 1] : [120, 1700], k = va(t, i ? i * 1.0 + 0.02 : 0, 0.36, 'sua'), cerca = G0[i].reduce((a, s) => a + max(0, 1 - abs(t - s) / 0.1), 0), sale = va(t, 3.2, 0.4, 'in2'), d = 74 * (1 - cl(cerca)) * 1, X = mix(de[0], P[i][0], k) + d * 0.6 + sale * 300, Y = mix(de[1], P[i][1], k) + d * 0.8 + sale * 900
      g.con('cartulina', () => g.en(X, Y, { r: 0.92 }, () => { g.forma(pRedondo(2, -23, 214, 46, 9), '#ece7da'); g.forma(pRect(112, -26, 104, 52), 'papel', { sombra: false }) })) }) }

  // ── 17 · la botella acostada: una tijera corta el cuello entero y salen todas por la boca nueva
  { const Y = 1300, R = 39, N = 30, XC = 640, TC = 2.05, AR = [[115, Y - 178], [600, Y - 178], [770, Y - 50], [985, Y - 50]], AB = AR.map(q => [q[0], Y * 2 - q[1]]), pares = q => q.slice(1).map((v, i) => [...q[i], ...v]), corte = Y - 178 + 128 * (XC - 600) / 170
    const S = simula({ n: N, r: R, D: 5, t0: -2.6, vmax: 1500, freno: 0.994, fondo: 2050, nace: i => i > N - 4 ? [-2.6, 790 + (N - 1 - i) * 84, Y] : [-2.6, 170 + (i % 6) * 82, Y - 134 + floor(i / 6) * 67], fuerza: (x, y, i, t) => t < TC ? [900, 260 * sin(i * 3 + t * 2)] : [x < XC + 60 ? 3400 : 700, x > XC - 20 ? 3000 : 0], muros: t => { const M = [[115, Y - 178, 115, Y + 178]]; if (t < TC) return [...M, ...pares(AR), ...pares(AB), [985, Y - 50, 985, Y + 50]]; for (const s of [-1, 1]) M.push([115, Y + s * 178, 600, Y + s * 178], [600, Y + s * 178, XC, Y + s * (Y - corte)]); return M } })
    nuevo('08-tijera', { w: 300, h: 620, p: { punta: [0, -300] }, dib(g, o) { const a = 0.05 + 0.3 * (o.k || 0); for (const s of [-1, 1]) g.dib(0, 0, { r: s * a }, () => { g.forma([[s * 2, -320], [s * 26, -250], [s * 30, 20], [-s * 24, 70], [-s * 16, 0]], 'segundo', { lw: 5 }); g.trazo([[-s * 14, 40], [-s * 44, 130]], { lw: 34, c: 'tema' }); g.calada(pElipse(-s * 74, 208, 74, 100, 26), [pElipse(-s * 74, 208, 40, 64, 22)], 'tema') }); g.circ(0, 24, 13, TINTA) } })
    pieza('x-cuel-corta-cuello', F, { pal: 'rojo', sobre: true, hold: 3.7, que: 'Una botella acostada con las fichas apretadas en el cuello; una tijera lo corta y salen todas', a: 'cortá por acá' }, (g, t, p) => {
      const pos = S(t), FIN = 3.48, q0 = V9.pose(t, 0, 'larga', FIN); if (!q0) return; const u = max(0, t - TC), gr = 24
      const vidrio = lado => { const f = (s, L) => L.map(q => [q[0] + (q[0] > 900 ? 18 : q[0] < 200 ? -gr : 0), q[1] + s * gr]); g.recorta(c => lado ? c.rect(XC, 0, 900, 1920) : c.rect(-200, 0, XC + 200, 1920), () => { const ad = L => L.map(q => [q[0] + (q[0] > 900 ? 18 : 0), q[1]]); g.poli([...ad(AR), ...ad(AB).reverse()], 'rgba(243,235,216,.13)'); g.forma([...f(-1, AR), ...ad(AR).reverse(), ...ad(AB), ...f(1, AB).reverse()], 'tema', { sem: 2 }) }) } // vidrio de verdad: se ve la remera por adentro, y vacía se lee como botella abierta
      g.dib(540 * (1 - q0.s), Y * (1 - q0.s), { s: q0.s }, () => { vidrio(0)
        g.en(820 + 260 * u, Y + 200 * u + 1900 * u * u, { r: 1.5 * u }, c => { c.translate(-820, -Y); if (u < 1) vidrio(1) })
        for (let i = 0; i < N; i++) { const q = pos(i); if (q) disco(g, q[0], q[1], R) }
        if (t < TC) g.trazo([[XC, Y - 215], [XC, Y + 215]], { t0: 0.45, d: 0.35, lw: 11, dash: [26, 20], c: CREMA, fija: true }) })
      const v = V9.paso(t, 12), av = va(v, 0.75, 0.35, 'borde') * 0.42 + va(v, 1.3, 0.22, 'sua') * 0.26 + va(v, 1.75, 0.22, 'sua') * 0.32, ab = v < 1.15 ? 1 : v < 1.3 ? 0 : v < 1.62 ? 1 : v < 1.75 ? 0 : v < TC - 0.06 ? 1 : 0, ir = va(v, TC + 0.2, 0.4, 'in2')
      if (t > 0.75 && ir < 1) g.con('cartulina', () => g.objeto('08-tijera', XC - 260 * ir, 2000 - 610 * av + 900 * ir, { s: 290, k: ab }))
      g.tira(p.a, 540, 232, { t0: 0.35, tf: FIN, s: 112 }) }) }

  // ── 18 · ocho sobres en dos escaleras y una sola mano que los va bajando de a uno
  { const LUG = [[318, 1440], [205, 1262], [128, 1080], [118, 890], [118, 700]], TOMA = [1.0, 1.95, 2.9], N = 8
    pieza('x-cuel-una-mano', F, { pal: 'verde', sobre: true, hold: 4.9, que: 'Una sola mano agarra sobres de a uno; cada vez que toma uno, los otros bajan un escalón', a: 'una mano', b: 'ocho sobres' }, (g, t, p) => {
      const FIN = 4.65, paso8 = V9.paso(t, 12), n = TOMA.findIndex(s => t < s + 0.42), j = n < 0 ? TOMA.length : n, T = TOMA[j] ?? 9, s = j % 2 ? 1 : -1, lugar = (l, k) => { const f = floor(k), a = LUG[min(4, f)], b = LUG[min(4, f + 1)], x = mix(a[0], b[0], k - f); return [l < 0 ? x : 1080 - x, mix(a[1], b[1], k - f)] }
      const baja = l => TOMA.reduce((a, q, i) => a + ((i % 2 ? 1 : -1) === l ? va(paso8, q + 0.2, 0.25, 'in2') : 0), 0)
      if (t < FIN) for (const l of [-1, 1]) for (let k = 0; k < 4; k++) { const [x, y] = lugar(l, k); if (V9.pose(t, 0.05 * k, 'seca')) g.con('cartulina', () => g.forma(pRect(x - 104, y + 66, 208, 26), 'tema', { sem: k })) }
      // la mano sube, cierra, y baja con el sobre
      const u = paso8 - T, va1 = va(u, -0.5, 0.42, 'sua'), ve = va(u, 0.08, 0.34, 'in2'), base = 0.5 * va(t, j ? TOMA[j - 1] + 0.42 : 0.1, 0.35, 'sua'), k = j < TOMA.length ? mix(base, 1, va1) * (1 - ve) : base * 1.5, mx = j < TOMA.length ? 540 + s * 200 * va(u, -0.5, 0.36, 'sua') : 540, my = 2130 - 455 * k, con = j < TOMA.length && u > -0.02, mano = capa => g.con('cartulina', () => g.objeto('mano', mx, my, { s: 520, r: 90, espejo: false, agarra: con, capa }))
      const sobre = (x, y, i, r = 0) => g.con('cartulina', () => g.dib(x, y, { r }, () => { g.objeto('sobre', 0, 0, { s: 196 }); g.ficha(0, 4, 34, { e: 'espera', k: cl((t + 0.6 - i * 0.08) / 6.5) }) }))
      for (let i = N - 1; i >= 0; i--) { const l = i % 2 ? 1 : -1, o = floor(i / 2), ti = TOMA[i]; if (t >= FIN || !V9.pose(t, i * 0.1 - 0.1, 'seca') || (ti != null && t >= ti)) continue; const [x, y] = lugar(l, max(0, o - baja(l))); sobre(x, y, i, l * (o % 2 ? 0.05 : -0.04)) }
      if (t > 0.3 && t < FIN) { mano('atras'); if (con && u < 0.5) sobre(540 + s * 222, 1440 + 455 * ve, j, 0); mano('delante') }
      g.tira(p.a, 540, 232, { t0: 0.3, tf: 2.0, s: 116 }); g.tira(p.b, 540, 232, { t0: 2.0, tf: FIN, s: 116, tono: 'tema' }) }) }

  // ── 19 · los sobres del fin de semana se meten todos debajo del lunes, que termina tapando al martes
  { const Y = 1330, X = i => 540 + (i - 3) * 136, N = 7, SAL = i => 1.05 + i * 0.23
    pieza('x-cuel-lunes', F, { pal: 'rojo', sobre: true, hold: 4.9, que: 'Siete papeles, uno por día: los sobres del fin de semana se meten debajo del primero y lo levantan', dias: ['L', 'M', 'M', 'J', 'V', 'S', 'D'], a: 'todo cae el lunes' }, (g, t, p) => {
      const FIN = 4.65, v = V9.paso(t, 12), k = Array.from({ length: N }, (_, i) => va(v, SAL(i) + 0.3, 0.12, 'in2')).reduce((a, b) => a + b, 0)
      const hoja = (i, x, y, r, w = 126, h = 210) => { const q = V9.pose(t, 0.04 * i - 0.12, 'corta', FIN); if (q) g.con('cartulina', () => g.dib(x, y, { s: q.s, r: r + q.r }, () => { g.forma(pRect(-w / 2, -h / 2, w, h), i > 4 ? 'segundo' : 'papel', { sem: i }); g.forma(pRect(-w / 2, -h / 2, w, 44), i > 4 ? 'tinta' : 'tema', { sem: i, sombra: false }); g.txt(p.dias[i] || '', 0, 24, { f: 'k', w: 700, s: g.entra(p.dias[i] || '', w - 24, 112, { f: 'k', w: 700 }), c: TINTA }) })) }
      for (let i = 1; i < 7; i++) hoja(i, X(i), Y, 0)
      const sobre = (x, y, r, i) => g.con('cartulina', () => g.dib(x, y, { r }, () => { g.objeto('sobre', 0, 0, { s: 168 }); g.ficha(0, 4, 29, {}) }))
      if (t < FIN) for (const cae of [true, false]) for (let i = 0; i < N; i++) { const d = i % 2 ? 6 : 5, o = floor(i / 2), s = SAL(i), u = va(v, s, 0.42, 'sua'), q = V9.pose(t, 0.45 + i * 0.07, 'seca'); if (!q || (u >= 1) !== cae) continue; const A = [X(d), Y - 130 - o * 46], B = [X(0) + 22 + (i % 2 ? 14 : -10), Y + 52 - i * 27]; sobre(mix(A[0], B[0], u), mix(A[1], B[1], u) - 420 * u * (1 - u), mix((i % 3 - 1) * 0.06, (i % 2 ? 0.1 : -0.07), u), i) }
      hoja(0, X(0) + 19 * k, Y - 15 * k, 0.04 * k, 126 + 9 * k, 210 + 9 * k)
      g.tira(p.a, 540, 232, { t0: 2.95, tf: FIN, s: 112 }) }) }

  // ── 20 · el cartel entra cada vez más ancho y arruga contra el borde a la pregunta que nadie mira
  { const Y = 1300, T = [0, 1.45, 2.3, 3.0], WC = [540, 640, 780, 872], WP = [330, 262, 122, 0], BR = 1018
    pieza('x-cuel-mas-leads', F, { pal: 'azul', sobre: true, hold: 4.7, que: 'Un cartel entra cada vez más ancho y aplasta contra el borde a un papelito', a: 'más leads', b: '¿quién|contesta?' }, (g, t, p) => {
      const FIN = 4.5; if (t >= FIN) return; const n = T.filter(s => t >= s).length - 1, f = floor((t - T[n]) * 10 + 1e-6), dx = -1000 * (1 - va(t, T[n] - (n ? 0 : 0.2), 0.32, 'borde')), w = WC[n], x0 = 62 + dx, h = 250 + n * 34
      // el papelito: tantas arrugas como veces lo empujaron. Al final es un bollo
      const fp = n ? max(0, f - 1) : 0, wp = n ? mix(WP[n - 1], WP[n], [0, 0.6, 1][min(2, fp)]) : WP[0], ar = n - (n && fp < 1 ? 1 : 0), H2 = 118 + ar * 10
      if (t > 0.3) g.con('cartulina', () => g.dib(BR - max(wp, 96) / 2, Y + 20, { r: [0.03, -0.05, 0.09, 0.2][ar] }, c => { if (wp < 60) { g.forma(Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 2 * PI, r = 46 + 17 * rnd(i, 4); return [cos(a) * r, sin(a) * r] }), 'papel'); g.trazo([[-34, -12], [2, 8], [30, -20]], { lw: 5, c: TINTA }); g.trazo([[2, 8], [-8, 36]], { lw: 5, c: TINTA }); g.trazo([[-14, -40], [4, -22], [36, 14]], { lw: 5, c: TINTA }); return }
        const m = 6, xs = i => -wp / 2 + wp * i / m, a = ar * 15, top = i => -H2 + (i % 2 ? a : -a) + (rnd(i, ar) - 0.5) * a, bot = i => H2 + (i % 2 ? a : -a) + (rnd(i, ar + 9) - 0.5) * a; const L = []; for (let i = 0; i <= m; i++) L.push([xs(i), top(i)]); for (let i = m; i >= 0; i--) L.push([xs(i), bot(i)]); g.forma(L, 'papel', { sem: ar }); if (ar) for (let i = 0; i < m; i++) if (i % 2) g.poli([[xs(i), top(i)], [xs(i + 1), top(i + 1)], [xs(i + 1), bot(i + 1)], [xs(i), bot(i)]], 'rgba(29,36,33,.16)')
        const R = p.b.split('|'), z = g.entra(p.b, 290, 84); g.en(0, 0, { sx: wp / 330 }, () => R.forEach((s, i) => g.txt(s, 0, (i - (R.length - 1) / 2) * z * 1.12 + (ar ? (i ? 8 : -6) * ar : 0), { f: 'n', w: 800, s: z, c: TINTA, r: ar * (i ? 0.04 : -0.05) }))) }))
      g.con('cartulina', () => { g.forma([[x0, Y - h / 2], [x0 + w, Y - h / 2 - 12], [x0 + w - 8, Y + h / 2 + 8], [x0 + 6, Y + h / 2]], 'tema', { sem: n }); g.txt(p.a, x0 + w / 2, Y, { f: 'k', w: 700, s: g.entra(p.a, w - 80, 250, { f: 'k', w: 700 }), c: CREMA }) }) }) }
}
