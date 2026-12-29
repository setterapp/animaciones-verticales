// Familia 13 · La línea de tiempo: un eje con fechas u horas y lo que pasa entre dos marcas
{ const { pieza, familia, nuevo, pr, va, mix, cl, rnd, bez, curva, punto, paso, pose, pRect, pRedondo, pElipse, pSuave, pCapsula, TINTA, CREMA, MAIZ, TIZA, TAU } = V9, { abs, sin, cos, min, max, floor, sqrt, PI, exp } = Math
  const F = 'linea', G = PI / 180, liso = s => String(s).replace('*', '')
  // valor por claves: [[t, v], [t, v, curva], …]
  const clave = (t, K) => { let i = 1; while (i < K.length && t >= K[i][0]) i++; if (i >= K.length) return K.at(-1)[1]; const a = K[i - 1], b = K[i]; return mix(a[1], b[1], va(t, a[0], b[0] - a[0], b[2] || 'sua')) }
  const enPapel = (g, fn) => g.con('cartulina', () => { const v = g._papel; g._papel = true; try { fn() } finally { g._papel = v } })
  const ruta = (c, q) => { q.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.closePath() }
  familia(F, 'La línea de tiempo', 'Un eje con fechas u horas y lo que pasa entre dos marcas: el tiempo muerto, el desfase, los tramos que se encadenan.')

  // ── 1 · de viernes a lunes hay 62 horas dibujadas a escala. La cámara las recorre sin cortar
  { const Y0 = 720, HORA = 92, HS = 62.33, Y1 = Y0 + HS * HORA, X = 250, DIA = [5.33, 29.33]
    const marca = (g, s, y) => { const [d, h = ''] = s.split(/ (?=\S+$)/); g.trazo([[X - 70, y], [X + 70, y]], { lw: 20 }); g.txt(d, X + 130, y - 74, { f: 'n', w: 700, s: g.entra(d, 600, 92, { f: 'n', w: 700 }), a: 'i' }); g.txt(h, X + 124, y + 62, { f: 'k', w: 700, s: g.entra(h, 640, 210, { f: 'k', w: 700 }), a: 'i' }) }
    pieza('x-line-hueco', F, { pal: 'rojo-plano', hold: 6.6, deriva: 0, que: 'De la marca del viernes a la del lunes, sin cortar: la línea sigue vacía todo el camino', a: 'viernes 18:40', b: 'lunes 9:00', dias: ['sábado', 'domingo'] }, (g, t, p) => {
      const cy = mix(960, Y1 + 40, va(t, 0.85, 4.35, V9.cb(0.42, 0, 0.3, 1)))
      g.cam(540, cy, 1, 0, () => {
        g.trazo([[X, max(Y0, cy - 1100)], [X, min(Y1, cy + 1100)]], { lw: 13, c: 'tema', fija: true })
        for (let h = 1; h < HS - 1; h++) { const y = Y0 + h * HORA; if (abs(y - cy) < 1000) g.linea([[X - 24, y], [X + 24, y]], g.P.ac, 6) }
        DIA.forEach((h, i) => { const y = Y0 + h * HORA; if (abs(y - cy) > 1200) return; g.linea([[X - 60, y], [X + 90, y]], g.P.ac, 9); g.txt(p.dias[i] || '', X + 130, y, { f: 'k', w: 700, s: g.entra(p.dias[i] || 'n', 640, 150, { f: 'k', w: 700 }), a: 'i', c: g.P.mu }) })
        marca(g, p.a, Y0); marca(g, p.b, Y1); g.ficha(X, Y0, 74, { e: 'espera', k: 0.08 + 0.1 * t }); g.setter(X, Y1, 150)
      })
    }) }

  // ── 2 · «enseguida» estaba plegado: al estirar el papel aparecen los días
  { const L = 156, AN = 372, AL = 176
    pieza('x-line-acordeon', F, { pal: 'rojo-plano', hold: 5.6, que: 'Dos momentos pegados; el papel del medio estaba plegado y al estirarlo salen los días', tit: 'Lo contestamos|*enseguida', a: 'Te escribe', b: 'Le contestás', dias: ['martes', 'miércoles', 'jueves', 'viernes'] }, (g, t, p) => {
      const n = p.dias.length, k = clave(t, [[0, 0.05], [1.75, 0.05], [2.05, 0.1], [3.7, 1, 'abre']]), f = k, h = L * f, z = sqrt(max(0, L * L - h * h)), y0 = mix(900, 640, (k - 0.05) / 0.95), y = j => y0 + AL / 2 + j * h, w = j => AN * (j % 2 ? 1 + z * 0.0011 : 1)
      p.dias.forEach((d, j) => { const q = [[540 - w(j), y(j)], [540 + w(j), y(j)], [540 + w(j + 1), y(j + 1)], [540 - w(j + 1), y(j + 1)]]; g.forma(q, j % 2 ? 'oscuro' : 'tema', { lw: 5.5, sem: j, ...(j % 2 && f < 0.98 ? { trama: 0.2 } : {}) }); if (f > 0.2) g.en(540, (y(j) + y(j + 1)) / 2, { sy: f }, () => g.txt(d, 0, 0, { f: 'n', w: 800, s: g.entra(d, 560, 104), c: CREMA, o: cl((f - 0.2) * 4) })) })
      const carta = (s, yc, fn) => { g.forma(pRect(540 - AN - 24, yc - AL / 2, AN * 2 + 48, AL), 'papel', { sem: yc > 900 ? 2 : 1 }); fn(540 - AN + 66, yc); g.txt(s, 540 - AN + 158, yc, { f: 'k', w: 700, s: g.entra(s, 560, 96, { f: 'k', w: 700 }), a: 'i' }) }
      carta(p.a, y0, (x, yy) => g.ficha(x, yy, 56, t > 3.75 ? { e: 'perdida' } : { e: 'espera', k: 0.06 + 0.94 * (k - 0.05) / 0.95 })); carta(p.b, y(n) + AL / 2, (x, yy) => g.setter(x, yy, 100))
      g.titular(p.tit, 90, 230, { t0: 0.1, clave: 0.6, s: 128 })
    }) }

  // ── 3 · dos relojes: cada mensaje se une con su respuesta. El tiempo corre de izquierda a derecha y la línea se va acostando
  { const YA = 620, YB = 1360, M = [[120, 124], [235, 300], [350, 540], [465, 930], [580, 1760]], V = 262, T0 = 0.35
    pieza('x-line-inclinadas', F, { pal: 'rojo-plano', hold: 5.8, deriva: 0.012, que: 'Abajo escriben, arriba contestás: la línea que los une se acuesta cada vez más', a: 'Te escribe', b: 'Le *contestás' }, (g, t, p) => {
      const x = 130 + V * (t - T0)
      g.trazo([[70, YA], [1010, YA]], { t0: -0.3, d: 0.6, lw: 9 }); g.trazo([[70, YB], [1010, YB]], { t0: -0.3, d: 0.6, lw: 9 })
      M.forEach(([a, b], i) => { const u = (x - a) / V, d = max(0.22, (b - a) / V), k = cl(u / d); if (u < 0) return
        const q = [mix(a, b, k), mix(YB, YA, k)]; g.trazo([[a, YB], q], { lw: 15, c: 'tema', sem: i }); if (k >= 1) g.setter(b, YA, 78); else if (q[0] < 1040) g.setter(q[0], q[1], 46)
        g.ficha(a, YB, 50, { s: 0.6 + 0.4 * va(u, 0, 0.15), ...(k >= 1 && b < 1080 ? { e: 'atendida' } : u > 3 ? { e: 'perdida' } : { e: 'espera', k: cl(u / 3) }) }) })
      g.titular(p.b, 70, 450, { t0: 0.05, clave: 0.35, s: 130 }); g.txt(p.a, 70, 1510, { f: 'k', w: 700, s: g.entra(p.a, 900, 110, { f: 'k', w: 700 }), a: 'i' })
    }) }

  // ── 4 · cada tramo arranca donde termina el anterior; el puesto baja vacío y recién se llena contra el margen
  { const W0 = [250, 190, 300, 126], X = W0.map((_, i) => 80 + W0.slice(0, i).reduce((a, b) => a + b, 0)), Y = [470, 700, 930, 1160], YF = 1460, T = [0.15, 1, 1.75, 2.8], D = [0.8, 0.7, 1, 0.5], TF = 3.5
    pieza('x-line-util', F, { pal: 'verde-plano', hold: 5.8, que: 'Buscar, elegir, formar, probar: el puesto baja vacío por la escalera y el primer día que sirve cae en el margen', r: ['Buscar', 'Elegir', 'Formar', 'Probar'], fin: 'Primer|día *útil' }, (g, t, p) => {
      g.camara([[0, 368, 640, 1.5], [0.8, 560, 1050, 1.16, 2.4, 'sua'], [3.2, 540, 960, 1, 0.9]], () => {
        p.r.slice(0, 4).forEach((s, i) => { const k = va(t, T[i], D[i], 'lin'); if (k <= 0) return; const x1 = X[i] + W0[i]
          g.forma(pRect(X[i], Y[i], max(8, W0[i] * k), 84), i % 2 ? 'claro' : 'tema', { sem: i }); g.txt(s, i === 3 ? X[i] - 26 : X[i] + 4, Y[i] + (i === 3 ? 48 : 138), { f: 'n', w: 700, s: 84, a: i === 3 ? 'd' : 'i' })
          if (k >= 1) g.trazo([[x1, Y[i] + 84], [x1, i < 3 ? Y[i + 1] : YF - 84]], { k: va(t, T[i] + D[i], 0.18, 'lin'), lw: 6, dash: [16, 16], fija: true }) })
        const i = max(0, T.findLastIndex(a => t >= a)), k = va(t, T[i], D[i], 'lin'), baja = i < 3 ? va(t, T[i] + D[i], T[i + 1] - T[i] - D[i], 'in2') : va(t, T[3] + D[3], 0.2, 'in2'), x = X[i] + W0[i] * k, y = mix(Y[i], i < 3 ? Y[i + 1] : YF + 66, baja) - 60
        g.setter(min(x, 936), y, t >= TF ? 132 : 106, { vacio: t < TF, r: 0 })
        g.titular(p.fin, 830, YF - 90, { a: 'd', t0: TF + 0.25, clave: TF + 0.75, s: 150, an: 700 })
      })
    }) }

  // ── 5 · metro plegable: ocho semanas abiertas, la lámina ya está cruzada y abajo sigue plegado
  { const L = 800, DV = 10.6 * G, N = 11, T = [-1, 0.45, 0.95, 1.42, 1.86, 2.28, 2.68, 3.06]
    pieza('x-line-metro', F, { pal: 'verde', hold: 5.6, deriva: 0.015, que: 'Un metro de carpintero se abre tramo por tramo, una semana cada uno, y todavía le quedan dobleces', r: ['semana 1', 'semana 2', 'semana 3', 'semana 4', 'semana 5', 'semana 6', 'semana 7', 'semana *8'] }, (g, t, p) => {
      const S = []; let P = [140, 380], a = DV; const ab = T.filter(v => t >= v).length
      for (let i = 0; i < N; i++) { if (i) { const k = i < 8 ? va(paso(t, 24), T[i], 0.42, 'viaje') : 0; a = a + PI + (i % 2 ? -1 : 1) * 2 * DV * k } const Q = [P[0] + cos(a) * L, P[1] + sin(a) * L]; S.push([P, Q, a]); P = Q }
      g.cam(540, mix(700, 990, va(t, 0.4, 2.8, 'sua')), mix(1.12, 1, va(t, 0.4, 2.8, 'sua')), 0, () => { for (let i = N - 1; i >= 0; i--) { const [A, B, an] = S[i], der = i % 2 === 0, m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], of = max(0, i - max(ab, 1) + 1) * 15, ult = i === 7
        g.dib(m[0], m[1] + of, { r: der ? an : an + PI }, () => { g.forma(pRedondo(-L / 2 - 52, -52, L + 104, 104, 46), ult ? 'papel' : i % 2 ? 'claro' : 'tema', { sem: i, som: [0, -14], den: 0.25 })
          if (i < 8) { for (let j = 1; j < 24; j++) g.linea([[-L / 2 + j * L / 24, 50], [-L / 2 + j * L / 24, j % 4 ? 36 : 22]], ult ? TINTA : CREMA, 4)
            // el nombre va del lado libre: el otro extremo queda debajo del tramo anterior
            const xt = der ? 120 : -120; ult ? g.titular(p.r[7], xt, -8, { a: 'c', s: 82, an: 640, t0: -9, clave: T[7] + 0.42 }) : g.txt(p.r[i] || '', xt, -8, { f: 'k', w: 700, s: 64, c: i % 2 ? TINTA : CREMA }) }
          for (const x of [-L / 2, L / 2]) { g.circ(x, 0, 21, CREMA, TINTA, 5); g.circ(x, 0, 6, TINTA) } }) } })
    }) }

  // ── 6 · tronco en corte: del centro a la corteza, y en cada grupo oscuro quedó un puesto vacío
  { const R = [], OS = []; { let r = 40; for (const q of 'NNTNNNTNTNNTN') { if (q === 'N') { r += 27; R.push([r, 0]) } else { OS.push(r + 17); for (let i = 0; i < 6; i++) { r += i % 2 ? 7 : 4; R.push([r, i % 2]) } } } R.push([r + 14, 0], [r + 44, 2]) } const RM = R.at(-1)[0], Y0 = 1070
    // descentrado y con un lado más ancho, como un tronco de verdad (parejo parecía una diana)
    const pto = (r, a, os = 0, j = 0) => { const v = r / RM, q = r * (1 + 0.17 * v * V9.ruido(cos(a) * 1.1 + 4, sin(a) * 1.1, 2) + 0.035 * V9.ruido(cos(a) * 3, sin(a) * 3, r * 0.008)) + (os === 2 ? 16 * rnd(j, 4) : 0); return [q * cos(a) * 1.05 - 74 * (1 - v), q * sin(a) - 46 * (1 - v)] }
    const ANI = R.map(([r, os]) => [Array.from({ length: 72 }, (_, j) => pto(r, j / 72 * TAU, os, j)), os]).reverse(), EJE = r => pto(r, PI / 2)
    const TP = OS.map((_, i) => 0.7 + i * 0.62)
    pieza('x-line-anillos', F, { pal: 'verde', hold: 6, deriva: 0.012, que: 'Un tronco en corte: la cámara va del centro a la corteza y en cada anillo apretado hay un puesto que quedó vacío', tit: 'Cada anillo oscuro,|una *renuncia' }, (g, t, p) => {
      const z = clave(t, [[0, 4.6], [2.9, 3.4], [4.2, 0.9, 'viaje']]), v = clave(t, [[0, 40], [0.4, 40], [2.9, RM - 90, 'sua']]), vj = va(t, 2.9, 1.3, 'viaje'), f = EJE(v), cy = mix(960, Y0, vj), X = 540 - f[0] * (1 - vj) * z, Y = cy - f[1] * (1 - vj) * z, k = clave(t, [[0.3, 0], [2.9, 1, 'sua']])
      g.dib(X, Y, { s: z }, () => { for (const [q, os] of ANI) g.forma(q, os === 2 ? 'oscuro' : os ? 'tema' : 'segundo', { lw: 3, sin: os === 1, fija: true, corre: [0, 0] }); g.forma(pElipse(...EJE(0), 22), 'claro', { lw: 4 })
        if (k > 0.01) g.linea(Array.from({ length: 21 }, (_, i) => EJE((RM - 16) * k * i / 20)), TINTA, 7 / z) })
      OS.forEach((r, i) => { const m = EJE(r), y = Y + m[1] * z, e = mix(1.5, 0.74, (4.6 - z) / 3.7), q = pose(t, TP[i], 'corta'); if (!q || r > RM * k) return; g.dib(X + m[0] * z, y, { s: e * q.s, r: q.r }, () => { g.poli(pRect(-45, -45, 90, 90), g.P.bg); g.setter(0, 0, 90, { vacio: true }) }) })
      g.titular(p.tit, 90, 220, { t0: 3.75, clave: 4.5, s: 124 })
    }) }

  // ── 7 · hojas de agenda, una al lado de la otra: siempre las mismas dos anotaciones
  { const PX = 930, AN = 800, AL = 1120, T = [0, 0.95, 2.15, 2.95, 3.6], D = [0, 0.75, 0.6, 0.5, 0.75]
    pieza('x-line-agenda-vacia', F, { pal: 'verde-mesa', hold: 6, deriva: 0.012, que: 'La cámara camina de costado por cinco meses de agenda y solo encuentra dos anotaciones que se turnan', m: ['enero', 'febrero', 'marzo', 'abril', 'mayo'], a: 'Entrevistas', b: 'Enseñarle todo' }, (g, t, p) => {
      const n = p.m.length, x = T.reduce((a, s, i) => i ? a + PX * va(t, s, D[i], i === 4 ? 'viaje' : 'sua') : a, 540)
      g.camara([[0, 540, 960, 1]], () => g.en(540 - x, 0, {}, () => p.m.forEach((m, i) => { const xc = 540 + i * PX; if (abs(xc - x) > 1050) return
        g.pliego(xc, 960 + (i % 2 ? 14 : -10), AN, AL, { r: [-1, 0.8, -0.6, 1.1, -0.8][i % 5], sem: i }, c => {
          g.forma(pRect(0, 0, AN, 190), 'tema', { sombra: false, fija: true, sem: i }); for (const u of [0.25, 0.75]) g.forma(pRedondo(AN * u - 17, -46, 34, 100, 17), 'tinta', { fija: true })
          g.txt(m, AN / 2, 108, { f: 'k', w: 700, s: 118, c: CREMA }); for (let j = 0; j < 6; j++) g.linea([[60, 350 + j * 138], [AN - 60, 350 + j * 138]], g.P.ln, 4)
          const s = i % 2 ? p.b : p.a, o = { s: 158, an: 660, a: 'i' }, y = 420 + 138 * (i % 2 ? 2 : 1) - 4; i === 0 ? g.escribe(s, 74, y, { ...o, t0: 0.05, cps: 22 }) : i === n - 1 ? g.escribe(s, 74, y, { ...o, t0: 4.2, cps: 14 }) : g.escribe(s, 74, y, { ...o, t0: -9 }) }) })), { acerca: 0 })
    }) }

  // ── 8 · una aguja anota el día: horas planas y a la noche se sale del papel
  { const Y = 1130, PH = 150, X = 540, H1 = 23.25, hora = t => mix(12.4, H1, va(t, 0, 4, V9.cb(0.25, 0.1, 0.55, 1))), amp = h => 7 + 520 * va(h, 20.7, 2.1, 'in2'), xx = h => X + amp(h) * (0.78 * sin(h * 23) + 0.22 * sin(h * 57 + 1))
    pieza('x-line-registro', F, { pal: 'rojo-mesa', hold: 5.8, deriva: 0.012, que: 'Una aguja dibuja sobre papel que corre: plano todo el día y a la noche salta hasta salirse', tit: 'Acá te|*escriben', horas: ['14:00', '16:00', '18:00', '20:00', '22:00'] }, (g, t, p) => {
      const h = hora(t), y = q => Y - (h - q) * PH
      g.camara([[0, 540, 960, 1]], () => enPapel(g, () => {
        g.poli(pRect(212, -40, 680, 2040), 'rgba(38,36,24,.24)'); g.poli(pRect(200, -40, 680, 2040), CREMA)
        for (let j = -1; j < 26; j++) { const v = (((Y + 40 - h * PH) % 80) + 80) % 80 + j * 80; for (const x of [226, 854]) g.circ(x, v, 10, g.P.bg) }
        p.horas.forEach(s => { const q = parseFloat(s) + (+(s.split(':')[1] || 0)) / 60, v = y(q); if (v < -60 || v > 1330) return; g.linea([[252, v], [300, v]], TINTA, 7); g.txt(s, 252, v - 48, { f: 'n', w: 700, s: 62, a: 'i', c: TINTA }) })
        const Q = []; for (let q = h - (Y + 40) / PH; q < h; q += 0.025) Q.push([xx(q), y(q)]); Q.push([xx(h), Y]); g.linea(Q, g.P.ac, 11)
        // brazo de la aguja
        const a = [xx(h), Y], b = [1150, Y + 150]; g.forma(pCapsula(b, [mix(a[0], b[0], 0.16), mix(a[1], b[1], 0.16)], 34, 16), 'tinta', { fija: true }); g.forma([a, [mix(a[0], b[0], 0.2) + 6, mix(a[1], b[1], 0.2) - 20], [mix(a[0], b[0], 0.2) - 6, mix(a[1], b[1], 0.2) + 20]], 'tema', { fija: true }); g.circ(a[0], a[1], 11, TINTA)
        g.con('lamina', () => g.titular(p.tit, 252, 1390, { t0: 3.5, clave: 4.1, s: 156, an: 600 }))
      }), { acerca: 0 })
    }) }

  // ── 9 · el almanaque para atrás: las hojas vuelven solas al taco y frena en el día del primer mensaje
  { const S = 580, E = S / 600, TY = 1070, N = 9, T = [], D = 0.4; { let a = 0.45; for (let i = 0; i < N; i++) { T.push(a); a += [0.17, 0.17, 0.18, 0.21, 0.25, 0.32, 0.42, 0.62, 0][i] } }
    const LUG = [[250, 330, -24], [860, 420, 17], [180, 1500, 21], [900, 1560, -14], [560, 270, 9], [120, 900, -33], [980, 1010, 28], [520, 1690, -8], [800, 1400, -26]]
    pieza('x-line-marcha-atras', F, { pal: 'rojo-mesa', hold: 6, deriva: 0.015, que: 'Las hojas arrancadas vuelven solas al almanaque, de la última a la primera, y frena en el día del primer mensaje', tit: '¿Cuándo se *perdió?', primero: '10', dias: ['martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo', 'lunes'] }, (g, t, p) => {
      const n0 = parseInt(p.primero) || 1, dia = i => p.dias[i % p.dias.length], cara = i => { g.forma(pRect(-300, -290, 600, 580), 'papel', { sem: i }); g.txt(String(n0 + i), 0, -20, { f: 'k', w: 700, s: 330, ls: -0.05, c: TINTA }); g.txt(dia(i), 0, 210, { f: 'n', w: 800, s: g.entra(dia(i), 480, 96), c: g.P.ac }); if (!i) g.ficha(196, -190, 66, { e: t > T[N - 1] + D ? 'llena' : 'perdida' }) }
      g.camara([[0, 540, 960, 1.12], [0.5, 540, 960, 1, 3.6, 'sua']], () => enPapel(g, () => {
        const vuelta = T.filter(a => t >= a + D).length, hoja = (i, vuela) => { const [x, y, r] = LUG[i], k = va(t, T[i], D, 'viaje'); g.dib(mix(x, 540, k), mix(y, TY + 50 * E, k) - sin(k * PI) * 90, { r: mix(r, 0, k) * G, s: E * mix(0.8, 1, k) * (1 + 0.1 * sin(k * PI)) }, () => cara(N - 1 - i)); return vuela }
        for (let i = N - 1; i >= 0; i--) if (t < T[i]) hoja(i)
        const d = N - vuelta; g.objeto('taco', 540, TY, { s: S, num: String(n0 + d), tx: dia(d) }); if (!d) g.dib(540, TY + 50 * E, { s: E }, () => g.ficha(196, -190, 66 + 10 * sin(cl((t - T[N - 1] - D) / 0.25) * PI)))
        for (let i = N - 1; i >= 0; i--) if (t >= T[i] && t < T[i] + D) hoja(i)
      }), { acerca: 0 })
      g.titular(p.tit, 90, 250, { t0: 3.75, clave: 4.3, s: 134 })
    }) }

  // ── 10 · la misma persona a tres horas: la luz pasa de una a otra y solo la de la noche saca el teléfono
  { const X = [170, 474, 884], T = [0.1, 1.45, 2.8], YP = 1590, cono = x => [[x - 34, -20], [x + 34, -20], [x + 190, YP], ...pElipse(x, YP, 190, 46, 14, 0, PI), [x - 190, YP]]
    pieza('x-line-tres-horas', F, { pal: 'rojo-teatro', hold: 6, deriva: 0.012, que: 'La misma persona a la mañana, a la tarde y a la noche; la luz la va siguiendo y recién a la noche te escribe', r: ['A las 9', 'A las 13', 'A las *23'] }, (g, t, p) => {
      const x = clave(t, [[0, X[0]], [1.2, X[0]], [1.6, X[1], 'viaje'], [2.55, X[1]], [2.95, X[2], 'viaje']]), saca = t > 3.45, C = cono(x)
      g.tablas(1510); g.recorta(c => ruta(c, C), () => g.rect(0, 0, 1080, 1920, 0, 'rgba(243,235,216,.17)'))
      const o = { rol: 'lead', pelo: 'largo' }; g.figura(X[0], YP, 740, { ...o, ropa: 'papel', pose: 'parado', lleva: 'valija', obj: { s: 250 } }); g.figura(X[1], YP, 740, { ...o, ropa: 'claro', pose: 'carga', lleva: 'libreta', obj: { s: 190 } })
      g.figura(X[2], YP, 740, { ...o, ropa: 'oscuro', pantalon: 'oscuro', mira: -1, hace: [[-1, 'parado'], [3.35, 'telefono']], lleva: saca ? () => { g.dib(0, -36, { r: 0.16 }, () => { g.forma(pRedondo(-46, -84, 92, 168, 16), 'tinta', { sombra: false }); g.forma(pRect(-34, -66, 68, 124), 'papel', { sombra: false }) }) } : null })
      const c = g.c; c.save(); c.beginPath(); c.rect(-60, -60, 1200, 2040); ruta(c, C); c.fillStyle = 'rgba(16,12,12,.62)'; c.fill('evenodd'); c.restore()
      // el mensaje sale del teléfono
      const q = va(t, 3.95, 0.7, 'viaje'); if (q > 0) g.ficha(mix(800, 640, q), mix(1120, 760, q), 84 * min(1, q * 2.4), {})
      p.r.slice(0, 3).forEach((s, i) => g.titular(s, 540, 330, { a: 'c', s: 190, an: 860, t0: T[i], paso: 0.05, clave: 3.25, ...(i < 2 ? { tf: T[i + 1] - 0.44 } : {}) }))
    }) }

  // ══ NOCHE ══ tiza con una sombra oscura abajo, para que se lea también sobre un plano claro
  const OSC = '#10151a', tizaS = (g, s, x, y, o) => { if (g.p.sobre) for (const d of [4, 8]) g.tiza(liso(s), x + d, y + d, { ...o, c: OSC }); return g.tiza(liso(s), x, y, o) }, trazoS = (g, q, o = {}) => { g.trazo(q.map(v => [v[0] + 5, v[1] + 7]), { ...o, c: OSC }); g.trazo(q, o) }

  // ── 11 · cordel entizado: se tensa, lo sueltan y el polvo se junta en siete marcas
  { const Y = 740, TS = 1.3, X = Array.from({ length: 7 }, (_, i) => 120 + i * 140), POL = Array.from({ length: 210 }, (_, i) => ({ x0: 40 + 1000 * rnd(i, 1), x1: X[i % 7] + (rnd(i, 2) - 0.5) * 24, y1: Y + 26 + 150 * rnd(i, 3), al: 30 + 130 * rnd(i, 4), d: 0.75 + 0.6 * rnd(i, 5), dx: (rnd(i, 6) - 0.5) * 90, r: 2.6 + 4 * rnd(i, 7) }))
    pieza('x-line-cordel', F, { pal: 'noche', hold: 5.8, deriva: 0.012, que: 'Un cordel entizado se tensa, lo sueltan de un latigazo y el polvo se junta en siete marcas', tit: 'Un lead,|siete *días' }, (g, t, p) => {
      const u = t - TS, com = 150 * (1 - va(t, 0, 0.42, 'out')), sube = 210 * va(t, 0.6, 0.55, 'out2'), q = Array.from({ length: 41 }, (_, i) => { const v = i / 40; return [mix(-40, 1120, v), Y + 4 * com * v * (1 - v) - (u < 0 ? sube * (1 - abs(v * 2 - 1)) : 200 * exp(-6.5 * u) * cos(u * TAU * 9) * sin(v * PI) + 34 * exp(-5 * u) * sin(u * TAU * 14) * sin(v * TAU))] })
      if (u >= 0) g.trazo([[-40, Y], [1120, Y]], { lw: 19 }); if (u < 0.75) g.linea(q, TIZA, u < 0 ? 9 : 6)
      if (u >= 0) { for (const w of POL) { const k = cl(u / w.d), f = k * k, x = mix(w.x0 + w.dx * k, w.x1, va(k, 0.25, 0.75, 'sua')); g.circ(x, mix(Y, w.y1, f) - w.al * 4 * k * (1 - k) * (k < 0.5 ? 1 : 1), w.r, `rgba(228,223,211,${k < 1 ? 0.85 : 0.6})`) }
        X.forEach((x, i) => g.trazo([[x, Y + 18], [x + 3, Y + 178]], { t0: TS + 1.15 + i * 0.05, d: 0.12, lw: 20, sem: i })) }
      const sale = va(t, TS + 0.12, 0.4, 'in2'); if (sale < 1) { const m = { s: 560, agarra: u < 0, r: -28 }, e = 0.62, a = 700 * (1 - va(t, 0.1, 0.4, 'borde')) + 800 * sale; g.objeto('mano', 540 + 392 * e * 0.88 + a, Y - sube - 392 * e * 0.44 - a * 0.4 - (u > 0 ? 40 * va(u, 0, 0.1) : 0), m) }
      const c = pose(t, 2.75, 'larga'); if (c) g.ficha(X[0], Y - 86, 62, { s: c.s })
      g.titular(p.tit, 90, 1160, { t0: 2.95, clave: 3.55, s: 184 })
    }) }

  // ── 12 · foto larga: cada ficha deja su rastro y frena cuando le contestan
  { const C = [1040, 1640], W = 0.36, E = Array.from({ length: 15 }, (_, i) => ({ r: 270 + i * 50, a: PI + 0.07 + 0.62 * ((i * 0.618) % 1) * (i === 12 ? 0 : 1), d: i === 12 ? 3.7 : 0.35 + 1.9 * rnd(i, 23), z: 17 + 13 * rnd(i, 7) })), av = (e, t) => { const u = max(0, t - 0.1); return W * (u < e.d ? u : e.d + 0.05 * (1 - exp((e.d - u) / 0.05))) }
    pieza('x-line-estela', F, { pal: 'noche', hold: 6, deriva: 0.01, que: 'Fichas que giran en la oscuridad dejando su rastro; el largo de cada raya es lo que esperó', tit: 'La raya es|la *demora' }, (g, t, p) => {
      const ap = va(t, 4.2, 0.5, 'sua')
      E.forEach((e, i) => { const yo = i === 12, o = yo ? 1 : 1 - 0.78 * ap, k = av(e, t), P = v => [C[0] + cos(v) * e.r, C[1] + sin(v) * e.r], n = 26
        for (let j = 0; j < n; j++) g.linea([0, 0.5, 1].map(m => P(e.a + k * (j + m) / n)), V9.col('#17231f', MAIZ, (0.12 + 0.62 * (j + 1) / n) * o), e.z * (0.45 + 0.5 * (j + 1) / n))
        const f = P(e.a + k); g.ficha(f[0], f[1], yo ? 48 : max(26, e.z * 1.25), { o, e: t > e.d + 0.2 ? 'atendida' : 'llena' }) })
      g.titular(p.tit, 90, 240, { t0: 2.6, clave: 3.2, s: 168 })
    }) }

  // ── 13 · una mano borra los tres días del medio y en el hueco queda una palabra
  { const Y = 1190, X = [120, 330, 540, 750, 960], A = 226, B = 854
    pieza('x-line-nada', F, { pal: 'noche', sobre: true, hold: 5.2, deriva: 0, que: 'Una línea con cinco días en el pecho; una mano borra los tres del medio y se escribe una palabra', dias: ['lun', 'mar', 'mié', 'jue', 'vie'], a: 'nada' }, (g, t, p) => {
      const ida = va(t, 1.55, 0.6, 'sua'), vu = va(t, 2.2, 0.4, 'sua'), hx = mix(mix(B + 40, A - 20, ida), B, vu), bor = t < 1.55 ? B + 40 : mix(B + 40, A - 20, ida), sa = va(t, 2.55, 0.4, 'in2')
      const todo = () => { trazoS(g, [[60, Y], [1020, Y]], { t0: -0.1, d: 0.5, lw: 15 }); X.forEach((x, i) => { if (t < 0.15 + i * 0.09) return; trazoS(g, [[x, Y - 42], [x + 2, Y + 42]], { lw: 14, sem: i }); tizaS(g, p.dias[i] || '', x, Y + 114, { f: 'n', w: 800, s: 98, an: 180, seca: true }) }) }
      g.recorta(c => { c.rect(-20, 900, A + 20, 700); c.rect(B, 900, 400, 700); c.rect(A, 900, max(0, min(B, bor) - A), 700) }, todo); if (bor < B) g.recorta(c => c.rect(max(A, bor), 900, B - max(A, bor), 700), () => g.en(0, 0, { o: 0.13 * (1 - 0.6 * va(t, 2.9, 0.4)) }, todo))
      tizaS(g, p.a, 540, Y + 22, { t0: 3, s: 300, an: 560, cada: 0.1 })
      if (t > 1.15 && sa < 1) g.objeto('mano', hx + 205 + 720 * (1 - va(t, 1.15, 0.38, 'borde')) + 720 * sa, Y + 58 + 34 * sin(ida * PI * 3) * (1 - vu), { s: 470, r: 5 })
    }) }

  // ── 14 · cada noche que pasa corre la segunda marca un poco más
  { const Y = 1330, YL = 1180, X0 = 130, X = [270, 530, 790], T = [0.5, 1.5, 2.5], f0 = -0.42, LUNA = [...pElipse(0, 0, 96, 96, 28, f0 + 0.916, f0 + TAU - 0.916), ...pElipse(42 * cos(f0), 42 * sin(f0), 77, 77, 20, f0 + TAU - 1.41, f0 + 1.41)]
    pieza('x-line-lunas', F, { pal: 'noche', sobre: true, hold: 5, deriva: 0, que: 'Entre dos marcas la tiza dibuja una luna tras otra y la segunda marca se corre para que entren', a: 'tres noches' }, (g, t, p) => {
      const xb = clave(t, [[0, 270], [T[0] - 0.2, 270], [T[0] + 0.25, 400, 'viaje'], [T[1] - 0.2, 400], [T[1] + 0.25, 660, 'viaje'], [T[2] - 0.2, 660], [T[2] + 0.25, 930, 'viaje']])
      trazoS(g, [[X0, Y], [xb, Y]], { lw: 15 }); trazoS(g, [[X0, Y - 62], [X0 + 2, Y + 62]], { lw: 17 }); trazoS(g, [[xb, Y - 62], [xb + 2, Y + 62]], { lw: 17 })
      X.forEach((x, i) => { const k = va(paso(t, 24), T[i], 0.55, 'sua'); if (k <= 0) return; g.dib(x, YL, { r: -0.12 }, () => { if (t > T[i] + 0.55) { g.poli(LUNA.map(q => [q[0] + 5, q[1] + 7]), OSC); g.forma(LUNA, 'tinta') } else trazoS(g, V9.parcial([...LUNA, LUNA[0]], 0, k), { lw: 13 }) }) })
      tizaS(g, p.a, 540, 1470, { t0: 3.25, s: 190, an: 880, cada: 0.05 })
    }) }

  // ── 15 · la marca de «ahora» avanza y borra; ninguna de las tres palabras se salva
  { const Y = 1290
    pieza('x-line-ahora', F, { pal: 'noche', sobre: true, hold: 5.4, deriva: 0, que: 'Una marca vertical avanza por el pecho y borra tres palabras; detrás queda una sola', r: ['ayer', 'recién', 'tarde'], fin: 'ahora' }, (g, t, p) => {
      const st = { f: 's', w: 700, s: 100 }, gap = 40, an = p.r.map(s => V9.mide(s, st)), z = min(190, 100 * (860 - gap * (an.length - 1)) / an.reduce((a, b) => a + b, 0)), w = an.map(v => v * z / 100), x0 = p.r.map((_, i) => 130 + w.slice(0, i).reduce((a, b) => a + b, 0) + gap * i), fx = i => x0[i] + w[i] + 14
      const x = clave(t, [[0, 78], [0.95, 78], [1.3, fx(0), 'viaje'], [1.85, fx(0)], [2.25, fx(1), 'viaje'], [2.8, fx(1)], [3.15, min(1000, fx(2)), 'viaje']]), fila = () => p.r.forEach((s, i) => tizaS(g, s, x0[i], Y, { a: 'i', s: z, an: 900, t0: 0.05 + i * 0.18, cada: 0.03 }))
      g.recorta(c => c.rect(x, Y - 220, 1200, 440), fila); if (t > 0.95) g.recorta(c => c.rect(0, Y - 220, x, 440), () => g.en(0, 0, { o: 0.12 * (1 - va(t, 3.3, 0.4)) }, fila))
      trazoS(g, [[x, Y - 178], [x + 3, Y + 178]], { lw: 24, late: true })
      if (t < 3.3 && t > 0.95) for (let i = 0; i < 16; i++) { const v = (t * 1.7 + rnd(i, 2)) % 1; g.circ(x - 8 - 70 * v * rnd(i, 3), Y - 130 + 260 * rnd(i, 4) + 190 * v * v, 3 + 3 * rnd(i, 5), `rgba(228,223,211,${(0.7 * (1 - v)).toFixed(2)})`) }
      tizaS(g, p.fin, 520, Y, { t0: 3.5, s: 330, an: 800, cada: 0.07 })
    }) }

  // ── 16 · escala cortada: las dos rayitas se abren y adentro está lo que se salteó
  { const Y = 1330
    pieza('x-line-corte-eje', F, { pal: 'noche', sobre: true, hold: 5, deriva: 0, que: 'Una línea con las dos rayitas de escala cortada; se separan y adentro aparecen los treinta días que se saltearon', a: 'acá pasó un mes' }, (g, t, p) => {
      const d = 24 + 386 * va(t, 1.55, 0.95, 'viaje'), dib = va(t, 0, 0.9, 'sua') * 960, tramo = (a, b) => { const e = min(b, 60 + dib); if (e > a + 2) trazoS(g, [[a, Y], [e, Y]], { lw: 16 }) }
      tramo(60, 540 - d); tramo(540 + d, 1020)
      if (d > 30) { g.recorta(c => ruta(c, [[540 - d + 66, Y - 330], [540 + d + 66, Y - 330], [540 + d - 26, Y + 130], [540 - d - 26, Y + 130]]), () => { for (let i = 0; i < 30; i++) { const x = 540 + (i - 14.5) * 24; trazoS(g, [[x, Y - 34], [x, Y + 34]], { lw: 9, sem: i, fija: true }) } tizaS(g, p.a, 556, Y - 146, { s: 170, an: 720, seca: true }) }) }
      for (const s of [-1, 1]) trazoS(g, [[540 + s * d + 28 + (d - 24) * 0.02, Y - 140], [540 + s * d - 28, Y + 140]], { t0: s < 0 ? 0.62 : 0.8, d: 0.16, lw: 20 })
    }) }

  // ══ CARTULINA ══
  const IMP = { f: 'k', w: 700 }

  // ── 17 · corredera: por la ventanita se lee una fecha sola, y la mano tira hasta la que importa
  { const Y = 1290, CX = 410, PX = 860, T = [0.75, 2.15], D = 0.62
    pieza('x-line-corredera', F, { pal: 'rojo', sobre: true, hold: 5, deriva: 0, que: 'Una tira corre por dentro de una funda con ventanita; la mano tira dos veces hasta la fecha que importa', r: ['día 1', 'día 3', 'día 7'] }, (g, t, p) => {
      const k = i => va(paso(t, 24), T[i], D, 'viaje'), sh = PX * (k(0) + k(1)), ult = t > T[1] + D, tb = i => 700 * (1 - va(t, T[i] - 0.42, 0.34, 'borde')), i = t < T[0] + D + 0.05 ? 0 : 1, gx = 800 + PX * k(i) + tb(i) + (t > T[i] + D ? 900 : 0), m = { s: 560, agarra: t > T[i] - 0.1, r: 6 }, my = Y + 66
      g.recorte(0, 0, { t0: 0, modo: 'seca' }, () => {
        g.forma(pRect(-60, Y - 106, CX + 520 + min(sh, 400), 212), 'segundo', { fija: true })
        p.r.forEach((s, j) => { const x = CX - j * PX + sh; if (x < -200 || x > 1300) return; if (j === 2 && ult) g.resalta(x - 150, Y + 8, 300, 150, va(paso(t, 12), T[1] + D, 0.3, 'lin')); g.txt(s, x, Y, { ...IMP, s: g.entra(s, 292, 128, IMP), c: TINTA }) })
        g.calada(pRedondo(CX - 340, Y - 180, 680, 360, 26), [pRect(CX - 172, Y - 88, 344, 176)], 'tema', { sem: 3 }); for (const s of [-1, 1]) g.trazo([[CX + s * 250, Y - 96], [CX + s * 250, Y + 96]], { lw: 5, dash: [18, 16], c: CREMA, fija: true })
        g.objeto('mano', gx + 270, my, m)
      })
    }) }

  // ── 18 · tres carteles clavados: la mano se lleva el tercero fuera del cuadro
  { const X = [178, 466, 812], AN = [262, 286, 384], YC = [1220, 1190, 1235], PISO = 1490, T = [0.05, 0.45, 0.85], A = 2.05
    pieza('x-line-mojones', F, { pal: 'rojo', sobre: true, hold: 5.2, deriva: 0, que: 'Tres carteles en el pecho; los dos primeros quedan juntos y una mano se lleva el tercero hasta sacarlo del cuadro', r: ['escribió', 'preguntó', 'contestaste'] }, (g, t, p) => {
      const u = paso(t, 12), al = va(u, A, 0.25), kx = clave(u, [[A + 0.2, 0], [A + 0.75, 150, 'sua'], [A + 0.95, 150], [A + 1.75, 1150, 'in2']]), poste = (i, dx, dy, r) => g.dib(X[i] + dx, PISO + dy, { r }, () => { const y = YC[i] - PISO; g.forma(pRect(-15, y, 30, -y + 12), 'segundo', { sem: i }); g.forma(pRect(-AN[i] / 2, y - 66, AN[i], 132), i === 2 ? 'tema' : 'papel', { sem: i + 4 }); g.txt(p.r[i], 0, y, { ...IMP, s: g.entra(p.r[i], AN[i] - 28, 76, IMP), c: i === 2 ? CREMA : TINTA }) }), tierra = x => g.forma(pSuave([[x - 74, PISO + 34], [x - 46, PISO + 2], [x + 4, PISO - 8], [x + 52, PISO + 4], [x + 78, PISO + 34]], 5), 'oscuro', { sem: x })
      enPapel(g, () => { if (kx > 20) g.trazo([[X[2] + 40, PISO + 18], [min(1100, X[2] + kx), PISO + 18]], { lw: 8, dash: [30, 26], fija: true, c: CREMA })
        T.forEach((a, i) => { const q = pose(t, a, 'gira'); if (!q) return; if (i < 2) { poste(i, 0, -70 * (1 - va(u, a, 0.17)), q.r * 0.5); tierra(X[i]) } else { const m = { s: 440, agarra: t > A - 0.12 }, mx = X[2] + kx + 160 + 700 * (1 - va(t, A - 0.55, 0.4, 'borde')), my = PISO - 104 - 40 * al, ver = t > A - 0.55 && kx < 1100
          if (ver) g.objeto('mano', mx, my, { ...m, capa: 'atras' }); if (kx < 1100) poste(2, kx, -70 * (1 - va(u, a, 0.17)) - 40 * al, q.r * 0.5 + 0.09 * al * (kx > 150 ? 1.6 : 1)); if (ver) g.objeto('mano', mx, my, { ...m, capa: 'delante' })
          al < 1 ? tierra(X[2]) : g.forma(pElipse(X[2], PISO + 20, 60, 17, 20), 'tinta', { sombra: false }) } }) })
    }) }

  // ── 19 · el rollo se abre hacia la izquierda y los meses que vienen traen estampado lo mismo
  { const Y = 1295, AL = 300, C = 410
    pieza('x-line-rollo', F, { pal: 'verde', sobre: true, hold: 5.6, deriva: 0, que: 'Un rollo de papel se abre por el pecho y muestra los meses que vienen, con lo mismo estampado en todos', a: 'buscar|setter', b: 'formar|setter', m: ['marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre'] }, (g, t, p) => {
      const k1 = va(t, 0.1, 1.5, V9.cb(0.3, 0.1, 0.7, 0.75)), xr = mix(1010, 170, k1), S = 1130 - xr + (4 * C - 55) * va(t, 1.35, 3.1, V9.cb(0.25, 0.25, 0.35, 1)), R = 92 - S * 0.012, x = c => xr + S - c
      g.recorte(0, 0, { t0: 0, modo: 'seca' }, () => {
        g.forma(pRect(xr, Y - AL / 2, 1200, AL), 'papel', { fija: true })
        g.recorta(c => c.rect(xr, Y - 400, 1300, 800), () => p.m.forEach((m, i) => { const xc = x((i + 0.5) * C); if (xc < xr - C || xc > 1400) return; g.poli(pRect(xc - C / 2, Y - AL / 2, C, 84), g.tono(i % 2 ? 'oscuro' : 'tema')); g.linea([[xc - C / 2, Y - AL / 2], [xc - C / 2, Y + AL / 2]], TINTA, 4); g.txt(m, xc, Y - AL / 2 + 43, { f: 'n', w: 800, s: g.entra(m, C - 40, 66), c: CREMA }); (i % 2 ? p.b : p.a).split('|').forEach((s, j) => g.txt(s, xc, Y - 16 + j * 94, { ...IMP, s: g.entra(s, C - 50, 96, IMP), c: TINTA })) }))
        g.rect(xr + R * 0.7, Y - AL / 2, 46, AL, 0, 'rgba(29,36,33,.18)')
        g.forma(pRect(xr - R, Y - AL / 2 - 10, R * 2, AL + 20), 'segundo', { som: [-R * 0.7, 0], den: 0.25, fija: true }); g.forma(pElipse(xr, Y - AL / 2 - 10, R, R * 0.36, 30), 'papel', { fija: true, sombra: false })
        const g0 = -S / R; g.linea(Array.from({ length: 46 }, (_, i) => { const a = g0 + i / 45 * TAU * 2.4, q = R * (0.18 + 0.68 * i / 45); return [xr + cos(a) * q, Y - AL / 2 - 10 + sin(a) * q * 0.36] }), TINTA, 5)
      })
    }) }

  // ── 20 · la tijera saca el tramo vacío y las dos puntas se arriman
  { const Y = 1290, H2 = 105, A = 320, B = 760, T = [0.85, 1.6], CAE = 1.95, J = 2.35
    nuevo('13-tijera', { w: 300, h: 760, p: { punta: [0, -380] }, dib(g, o) { for (const s of [-1, 1]) g.en(0, 0, { r: s * (o.abre ?? 0.3) }, () => { g.forma([[-s * 28, 40], [s * 26, 40], [s * 20, -200], [-s * 12, -380], [-s * 28, -200]], 'papel', { fija: true }); g.forma([[-s * 26, 20], [s * 26, 20], [s * 32, 130], [-s * 40, 130]], 'oscuro', { fija: true, sombra: false }); g.calada(pElipse(-s * 16, 236, 86, 120, 34), [pElipse(-s * 16, 236, 46, 80, 26)], 'oscuro', { fija: true }) }); g.forma(pElipse(0, 0, 18, 18, 14), 'segundo', { fija: true, sombra: false }) } })
    pieza('x-line-empalme', F, { pal: 'rojo', sobre: true, hold: 5, deriva: 0, que: 'Una tira con un tramo largo de espera; la tijera lo saca y las dos puntas quedan pegadas', a: 'escribe', m: 'espera', b: 'contestás', fin: 'sacá la espera' }, (g, t, p) => {
      const k = va(paso(t, 24), J, 0.45, 'in2'), d = (B - A) / 2 * k, jun = t >= J + 0.45, ap = jun ? sin(cl((t - J - 0.45) / 0.22) * PI) : 0, z = 1 + 0.5 * va(t, J + 0.6, 0.5, 'sua'), u = max(0, t - CAE), v = u * u
      g.recorte(0, 0, { t0: 0, modo: 'seca' }, () => {
        g.dib(540, Y + 30 * ap, { s: z }, () => { const tr = (x0, x1, s, dx, ton) => { g.forma(pRect(x0 - 540 + dx, -H2, x1 - x0, H2 * 2), ton, { fija: true, sem: x0 }); g.txt(s, (x0 + x1) / 2 - 540 + dx, H2 - 48, { f: 'n', w: 800, s: g.entra(s, x1 - x0 - 44, 74), c: TINTA }) }
          tr(60, A, p.a, d, 'papel'); tr(B, 1020, p.b, -d, 'papel'); g.ficha(190 - 540 + d, -30, 52, { e: jun ? 'atendida' : 'espera', k: 0.15 + 0.12 * t, sombra: false }); g.setter(890 - 540 - d, -30, 84) })
        if (u < 1) g.dib(540 - 60 * u, Y + 2100 * v, { r: -0.55 * v * 1.6 }, () => { const w = B - A; g.forma(pRect(-w / 2, -H2, w, H2 * 2), 'tema', { fija: true, rayas: 0.18, sem: 7 }); g.txt(p.m, 0, 0, { ...IMP, s: g.entra(p.m, w - 60, 124, IMP), c: CREMA }) })
        const i = t < T[0] + 0.35 ? 0 : 1, c = va(t, T[i], 0.2, 'in2') - va(t, T[i] + 0.24, 0.16), ent = va(t, 0.25, 0.45, 'borde') - va(t, T[1] + 0.32, 0.35, 'in2'), xt = mix(A, B, va(t, T[0] + 0.35, 0.36, 'viaje')); if (ent > 0) g.objeto('13-tijera', xt, mix(2350, 1540 - 74 * c, ent), { s: 270, abre: mix(0.3, 0.02, c) })
      })
      g.tira(p.fin, 540, 232, { t0: J + 0.55, s: 116 })
    }) }
}
