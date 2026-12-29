// 20 · Letra en el espacio: la letra está impresa en un lugar (piso, pared, techo, puerta) y ese lugar se mueve, o la letra es el hueco por donde se ve otra cosa
{ const { pieza, familia, escalon, palabra, fila, pon, est, ajusta, perfil, largoT, lee, renglones, sangra, ventana, enCapa, bz, ya, pr, mix, cl } = V9, { sin, cos, abs, min, max, floor, ceil, round, PI } = Math
  familia('espacio', 'Letra en el espacio', 'La letra como lugar: paredes, pisos, huecos, distancia y borde del cuadro')

  const ANDA = bz(0.6, 0, 0.12, 1), va = (t, t0, d = 0.5) => ANDA(cl((t - t0) / d)), QUIETA = Array(16).fill(0)
  const espacio = (n, def, fn) => pieza('t-espacio-' + n, 'espacio', def, fn)
  // sobre el plano: sombra ancha y baja detrás de todo; en la remera no se ve, en un plano claro sostiene la letra blanca
  const sobre = (n, def, fn) => espacio(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.62)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })
  // cuánto se avanzó: cada paso es [segundo, duración, hasta dónde]
  const pasos = (t, L, de = 0) => L.reduce((a, [t0, d, v]) => mix(a, v, va(t, t0, d)), de)
  // el ojo está a F del vidrio (z = 0, donde una unidad es una unidad del cuadro) y mira al punto (540, hy)
  const F = 1500, ojo = (x, y, z, hy = 960) => { const s = F / max(90, F + z); return [540 + (x - 540) * s, hy + (y - hy) * s, s] }
  // una lámina impresa, puesta en el espacio por tiras. De pie: en(u) = [x, z] de cada columna, y `m` es la altura de su eje. Tirada (`tirada: true`): en(v) = [y, z] de cada fila, y `m` es su eje en x. `de` y `T`: solo ese tramo de la lámina
  const lamina = (g, sp, en, { m, hy, tirada, de = 0, T = tirada ? sp.h : sp.w, n = 200 + 500 * g.k } = {}) => { const A = tirada ? sp.w : sp.h, q = i => { const [a, z] = en(i / n * T); return tirada ? ojo(m ?? 540, a, z, hy) : ojo(a, m ?? 960, z, hy) }; n = round(n); let a = q(0), i0 = 0
    for (let i = 0; i < n; i++) { const b = q(i + 1), s = (a[2] + b[2]) / 2, j = tirada ? 1 : 0, l = b[j] - a[j], tope = tirada ? 1920 : 1080; if (l > 0 && l < 0.9 / g.k && i < n - 1) continue // lejos, varias tiras caben en un píxel: van juntas
      const u = i0 / n * T, w = (i + 1 - i0) / n * T, e = i < n - 1 ? min(T - u - w, 1.6 / g.k * w / max(0.2, l)) : 0; i0 = i + 1
      if (l > 0.01 && s < 9 && b[j] > -9 && a[j] < tope + 9) { const L = l * (1 + e / w); tirada ? g.corte(sp, 0, de + u, A, w + e, a[0] + (b[0] - a[0]) / 2 - A * s / 2, a[1], A * s, L) : g.corte(sp, de + u, 0, w + e, A, a[0], a[1] + (b[1] - a[1]) / 2 - A * s / 2, L, A * s) } a = b } }
  // la palabra en su voz, estirada hasta llenar la caja (x0…x1, y0…y1), en minúscula: con tilde o sin ella ocupa el mismo alto
  const llena = (g, s, x0, x1, y0, y1, o = {}) => { const l = lee(s), st = ajusta(l.T, est(o.voz || 'fuerte', { s: 300, ...o.st }), x1 - x0), k = (x1 - x0) / largoT(l.T, st); st.s *= k; const q = perfil(l.T, st), b = max(0, q.bot); z = (y1 - y0) / (q.top + b); pon(g, l.T, x0, y1 - b * z, { ...st, s: z, sx: st.s / z }, { c: o.c }) } // se dibuja al alto final y se angosta: estirada para arriba sale borrosa
  const deTexto = s => renglones(s).map(l => l.map(w => w.T).join(' '))
  // un cartel de mayúsculas a sangre en una hoja del tamaño del cuadro: fondo liso y renglones parejos
  const cartel = (g, id, s, bg, c) => g.sprite(id, 1080, 1920, () => { const L = deTexto(s), al = 1840 / L.length; g.rect(0, 0, 1080, 1920, 0, bg); L.forEach((q, j) => fila(g, q, 40, 1040, 44 + j * al, al - 8, { c })) }, 1.4)

  // el piso es tinta y la frase está calada en él; cada renglón pasa por debajo del que mira y el último se queda a sus pies
  espacio('piso', { pal: 'manteca', hold: 5, que: 'La frase está impresa en un piso que se aleja: avanza renglón por renglón, pasa por debajo del cuadro y se detiene en el último', a: 'todo lo|que hacés|para que|llegue|al chat' }, (g, t, p) => {
    const L = deTexto(p.a), n = L.length, hy = 400, P = 2050, T = 1290, sp = g.sprite('piso', T, n * P, () => L.forEach((s, j) => llena(g, s, 0, T, (n - 1 - j) * P + 600, (n - j) * P - 110, { c: g.P.bg, st: { an: 105, w: 820, ls: 0 } })), min(1.1, 8000 / (n * P))) // tope: a 4K la hoja no pasa los 16.384 px de alto que admite un canvas
    const anda = pasos(t, L.slice(1).map((_, i) => [0.9 + i * 0.8, 0.5, (i + 1) * P]))
    g.rect(0, hy, 1080, 1600, 0, g.P.tx); lamina(g, sp, v => [hy + 1500, n * P - v + 260 - anda], { hy, tirada: true, n: 800 + 2400 * g.k })
  })

  // la pared se va hacia el fondo; la palabra corre por ella hasta ser unas rayas
  espacio('pared', { pal: 'tiza', hold: 3.5, que: 'La palabra está impresa en una pared de costado y corre hacia el fondo hasta que no se lee', a: 'distancia' }, (g, t, p) => {
    const T = 2100, sp = g.sprite('pared', T, 1500, () => llena(g, p.a, 0, T, 0, 1500, { c: g.P.bg, st: { an: 100 } }), 1.2), en = u => [-60 + 0.428 * u, -330 + 0.904 * u], borde = (u, l) => { const [x, z] = en(u), q = ojo(x, 960 + 1120 * l, z); return [q[0], q[1]] }
    g.poli([borde(-200, -1), borde(12000, -1), borde(12000, 1), borde(-200, 1)], g.P.tx); const u0 = mix(230, 5200, pr(t, 1.1, 1.4, 'inout')); lamina(g, sp, u => en(u + u0))
  })

  // dos paredes, dos mitades: «lo que» empieza de un lado y termina doblado en la esquina, sirviendo a las dos
  espacio('rincon', { pal: 'manteca', hold: 4.2, que: 'Dos paredes que se juntan: «lo que» se corre hasta la esquina, se dobla en dos y vale para los dos lados', a: 'lo que', b: 'mostrás', c: 'atendés' }, (g, t, p) => {
    const en = v => [540 + 0.66 * v, 980 - 0.75 * abs(v)], W = 880, hoja = (id, s, al) => c => g.sprite(id + c, W, al, () => llena(g, s, 0, W, 10, al - 10, { c: g.P[c], st: { an: 100 } })), Q = hoja('q', p.a, 620), A = hoja('a', p.b, 980), B = hoja('b', p.c, 980)
    const muro = (d, c, fn) => g.recorta(q => q.rect(d < 0 ? 0 : 540, 0, 540, 1920), () => { if (d > 0) g.rect(540, 0, 540, 1920, 0, g.P.tx); fn(c) }), k = mix(-W / 2 - 60, 0, va(t, 1.25, 0.6)), pone = (s, v, m) => lamina(g, s, u => en(u - W / 2 + v), { m })
    muro(-1, 'tx', c => { pone(Q(c), k, 360); pone(A(c), -W / 2 - 60, 1270) }); muro(1, 'bg', c => { pone(Q(c), k, 360); pone(B(c), W / 2 + 60 + 900 * (1 - va(t, 1.65, 0.45)), 1270) })
  })

  // el techo es una losa de tinta con la palabra calada: baja, se la lee entera, y frena con poco aire debajo
  espacio('techo', { pal: 'bermellon', hold: 3.6, que: 'La palabra está impresa en el techo, que baja en dos tirones y frena cuando queda poco aire', a: 'tu|techo' }, (g, t, p) => {
    const L = deTexto(p.a), n = L.length, T = 1420, hy = 2350, prof = 2250, corta = j => prof * (j / n) ** 1.45, entra = j => 0.14 * T * (1 - (j + 1) / n), sp = g.sprite('techo', T, prof, () => L.forEach((s, j) => llena(g, s, entra(j), T - entra(j), corta(j) + 90, corta(j + 1) - 70, { c: g.P.bg })), 1.2), h = pasos(t, [[0.1, 0.5, 3350], [1.15, 0.7, 2060]], 4300), en = v => [hy - h, v - 100]
    g.rect(0, 0, 1080, ojo(540, ...en(prof), hy)[1], 0, g.P.tx); lamina(g, sp, en, { hy, tirada: true })
  })

  // la pared es lisa y las letras son huecos: del otro lado pasa lo que dijo el cliente
  espacio('ventana', { pal: 'tiza', hold: 5.4, que: 'Las letras son huecos en una pared lisa y por ellas pasa, de a pedazos, lo que dijo el cliente', a: 'clien|te', b: 'me cansé de esperar respuesta' }, (g, t, p) => {
    const L = deTexto(p.a), n = L.length, al = 1500 / n, st = { ...est('fuerte', { s: 300, an: 105 }), sy: 1.25 }, w = largoT(p.b, st)
    ventana(g, () => L.forEach((s, j) => llena(g, s, 40, 1040, 210 + j * al, 180 + (j + 1) * al)), () => { g.rect(0, 0, 1080, 1920, 0, g.P.tx); L.forEach((_, j) => pon(g, p.b, mix(1080, -w - 1080 * n, pr(t, 0.4, 5.4, 'lin')) + 1080 * j, 210 + (j + 0.82) * al, st, { c: g.P.bg })) })
  })

  // «contenido» es el dintel y las dos mitades de «chat» son las jambas: alguien pasa y la puerta se cierra
  espacio('dintel', { pal: 'vino', hold: 4.2, que: 'Dos palabras forman una puerta: alguien entra caminando por el hueco y la puerta se cierra detrás', a: 'contenido', b: 'chat', c: 'entró' }, (g, t, p) => {
    const T = lee(p.b).T, m = ceil(T.length / 2), k = va(t, 2.45, 0.35), x0 = mix(395, 536, k), x1 = 1080 - x0, u = cl((t - 0.7) / 1.7), z = 2600 * u
    llena(g, p.a, 60, 1020, 300, 560); const [x, y, s] = ojo(540, 1700, z, 1150), st = { ...ajusta(p.c, est('fuerte', { s: 240 }), 400), sy: 1.25 }
    if (u > 0 && k < 0.7) g.recorta(q => { q.rect(0, 1500, 1080, 420); q.rect(x0, 600, x1 - x0, 1320) }, () => g.en(x, y + mix(420, 0, pr(t, 0.7, 0.4)) - 34 * s * abs(sin(PI * 6 * u)), { s, r: 0.05 * sin(PI * 6 * u) }, () => pon(g, p.c, -largoT(p.c, st) / 2, 0, st)))
    llena(g, T.slice(0, m), 60, x0, 610, 1500); llena(g, T.slice(m), x1, 1020, 610, 1500)
  })

  // la palabra da la vuelta al cuadro pegada al borde, y en el medio pasan los días. Las letras son cajas [x, y, giro, ancho, alto] y ninguna pisa a la de adelante al doblar
  const toca = (A, B, z) => { const aire = mix(-0.03, 0.05, cl(abs(A[2] - B[2]) / 0.6)) * z; return [A[2], A[2] + PI / 2, B[2], B[2] + PI / 2].every(a => { const r = q => abs(cos(q[2] - a)) * q[3] / 2 + abs(sin(q[2] - a)) * q[4] / 2; return abs((A[0] - B[0]) * cos(a) + (A[1] - B[1]) * sin(a)) < r(A) + r(B) + aire }) }
  espacio('borde', { pal: 'tiza', hold: 5.2, que: 'La palabra camina pegada al borde del cuadro, dobla en las esquinas y mientras tanto pasan los días', a: 'seguimiento', b: 'día', c: ['1', '3', '7'] }, (g, t, p) => {
    const T = [...p.a], st = { ...ajusta(p.a, est('apurada', { s: 330 }), 1480), sy: 1.4 }, z = st.s, h = 0.54 * z * st.sy, m = 60 + h / 2, X = 1080 - m, Y = 1870 - m, bajo = X - m, R = 90
    // d = distancia desde la esquina de abajo a la derecha: negativa en el lado derecho, positiva por el piso y después por el izquierdo
    const sitio = d => { const e = abs(d) < R ? 0 : abs(d - bajo) < R ? bajo : null; if (e == null) return d < 0 ? [X, Y + d, -PI / 2] : d < bajo ? [X - d, Y, 0] : [m, Y - d + bajo, PI / 2]; const b = (d - e + R) / (2 * R) * PI / 2; return e ? [m + R - R * sin(b), Y - R + R * cos(b), b] : [X - R + R * cos(b), Y - R + R * sin(b), b - PI / 2] }
    let d = pasos(t, [[0.9, 1.15, bajo * 0.98], [2.5, 1.3, bajo + 1480]], -170), ant = null
    T.forEach(ch => { const w = largoT(ch, st), caja = d => [...sitio(d), w, h]; if (ant) { d -= (ant[3] + w) / 2 - 0.012 * z; if (toca(caja(d), ant, z)) { let a = d, b = d - 400; for (let i = 0; i < 12; i++) { const c = (a + b) / 2; toca(caja(c), ant, z) ? a = c : b = c } d = b } } ant = caja(d); g.en(ant[0], ant[1], { r: ant[2] }, () => pon(g, ch, -w / 2, h / 2, st)) })
    const j = ya(t, 3.1) ? 2 : ya(t, 1.5) ? 1 : 0; const x = [350, 500, 730][j]; palabra(g, '~' + p.b, x, j === 1 ? 710 : 640, { s: 170, an: 290 }); palabra(g, p.c[min(j, p.c.length - 1)], x, 950, { s: j === 1 ? 400 : 600, an: j === 1 ? 250 : 480, t0: [0, 1.5, 3.1][j] })
  })

  // una sola tira de letra altísima; el cuadro la recorre a saltos y al último llega despacio
  espacio('recorrido', { pal: 'pino', hold: 5.4, que: 'La frase es mucho más ancha que la pantalla: el cuadro la recorre en saltos con pausa y llega tarde al último', a: ['te vio,', 'te siguió,', 'te escribió,', 'te esperó'] }, (g, t, p) => {
    const n = p.a.length, P = 1090, X = pasos(t, p.a.slice(1).map((_, i) => i < n - 2 ? [0.75 + i * 0.95, 0.36, (i + 1) * P] : [0.95 + i * 0.95, 1.15, (i + 1) * P]))
    sangra(g, () => p.a.forEach((s, i) => { const x = 70 + i * P - X; if (x < 1080 && x > -P) llena(g, s, x, x + 940, 330, 1560, { voz: i === n - 1 ? 'fuerte' : 'apurada' }) }))
  })

  // mucho vacío entre palabra y palabra; cada una frena más abajo que la anterior y la última está al fondo de todo
  espacio('bajada', { pal: 'tiza', hold: 5, que: 'El cuadro cae por una columna con mucho vacío entre renglones; cada palabra frena más abajo y la última está al fondo', a: ['|bajás', 'y|bajás', 'por el|chat', 'y no hay|nada'] }, (g, t, p) => {
    const n = p.a.length, pie = i => mix(860, 1500, i / max(1, n - 1)), Y = p.a.map((_, i) => i * 1700 + (i === n - 1 ? 2300 : 0)), y = pasos(t, p.a.slice(1).map((_, i) => i < n - 2 ? [0.7 + i * 0.85, 0.42, Y[i + 1]] : [0.75 + i * 0.85, 1.25, Y[i + 1]]))
    sangra(g, () => p.a.forEach((s, i) => { const b = pie(i) + Y[i] - y, [a, c] = s.split('|'), q = ajusta(a, est('paso', { s: 190 }), 950); if (b < -200 || b > 2900) return; llena(g, c, 60, 1020, b - 560, b); pon(g, a, i % 2 ? 60 : 1020 - largoT(a, q), b - 620, q) }))
  })

  // se entra por el hueco de la letra redonda: el borde sale por los cuatro lados y adentro había otra frase
  espacio('dentro-o', { pal: 'manteca', hold: 4, que: 'El cuadro entra por el hueco de la «o» hasta que su borde sale por los cuatro lados: adentro hay otra frase', a: 'foco', b: 'una|sola|#cosa|hoy' }, (g, t, p) => {
    const st = { ...ajusta(p.a, est('fuerte', { s: 460 }), 960), sy: 1.9 }, T = [...p.a], redonda = r => T.findLastIndex(c => r.test(c)), i = max(0, redonda(/[oó0]/i) < 0 ? redonda(/[eaábdpq]/i) : redonda(/[oó0]/i)), x0 = 540 - largoT(p.a, st) / 2, cx = x0 + largoT(T.slice(0, i + 1).join(''), st) - largoT(T[i], st) / 2, base = 960 + 0.26 * st.s * st.sy, k = pr(t, 1, 0.95, 'inout'), s = 26 ** k
    const X = mix(cx, 540, pr(t, 1, 0.6, 'inout')), fr = mix(0.05, 1, pr(t, 1.1, 0.95, 'io5')); g.en(X, 960, { s: fr }, () => g.en(-540, -960, {}, () => escalon(g, 540, 960, p.b, { s: 420, s2: 250, sg: 'zig', tt: QUIETA, seca: true, an: 940 })))
    if (k < 1) sangra(g, () => g.en(X, 960, { s }, () => pon(g, p.a, x0 - cx, base - 960, st)))
  })

  // tres palabras iguales a tres distancias; la del fondo avanza, tapa a las otras y choca contra el vidrio
  espacio('fondo', { pal: 'vino', hold: 3.4, que: 'Tres palabras iguales a tres distancias: la de atrás avanza, tapa a las otras dos y se pega al vidrio', a: 'deuda' }, (g, t, p) => {
    const pone = (x, y, w, tapa) => { const h = 1.7 * w; if (tapa) g.rect(x - 0.05 * w, y - 0.05 * w, 1.1 * w, h + 0.1 * w, 0, g.P.bg); fila(g, p.a, x, x + w, y, h) }, w = 1 / mix(1 / 150, 1 / 1000, pr(t, 1, 0.75, 'in2')), k = (w - 150) / 850
    pone(60, 640, 560); pone(690, 640, 320); pone(mix(860, 40, k), mix(330, 60, k), w, true)
  })

  // la palabra es un biombo, una letra por cara: se estira hasta quedar plana
  espacio('plegada', { pal: 'tiza', hold: 3.6, que: 'La palabra está doblada como un biombo, una letra por cara, y se estira hasta quedar plana', a: 'proceso' }, (g, t, p) => {
    const T = [...p.a], n = T.length, W = 980, c = W / n, sp = g.sprite('biombo', W, 1240, () => { g.rect(0, 0, W, 1240, 0, g.P.tx); T.forEach((ch, i) => fila(g, ch, i * c + 13, (i + 1) * c - 13, 60, 1120, { c: g.P.bg })) }, 1.4), a = 1.4 * (1 - pr(t, 0.6, 1.5, 'io5')) - 0.0001
    lamina(g, sp, u => { const f = u / c % 2; return [540 + (u - W / 2) * cos(a), 1.5 * c * sin(a) * ((f > 1 ? 2 - f : f) - 0.5)] }, { m: 930, hy: 930 })
  })

  // un cartel a cuadro lleno se abre como una puerta hacia el que mira; el segundo ya estaba detrás
  espacio('puerta', { pal: 'bermellon', hold: 3.2, que: 'Un cartel a cuadro lleno gira sobre su borde izquierdo como una puerta y del otro lado está el segundo', a: 'la|bio', b: 'el|dm' }, (g, t, p) => {
    g.pega(cartel(g, 'atras', p.b, g.P.tx, g.P.bg), 0, 0); const a = PI / 2 * (0.12 * pr(t, 0.75, 0.3, 'sua') + 0.88 * pr(t, 1, 0.75, 'sua')); if (a < 1.56) lamina(g, cartel(g, 'puerta', p.a, g.P.bg, g.P.tx), u => [u * cos(a), -0.6 * u * sin(a)])
  })

  // una cortina de listones: cada uno da media vuelta y del reverso sale el otro cartel
  espacio('persiana', { pal: 'tiza', hold: 3.4, que: 'El cartel es una cortina de listones: cada uno gira, de arriba abajo, y del reverso sale otro', a: 'está|cerrado', b: 'está|abierto' }, (g, t, p) => {
    const A = cartel(g, 'a', p.a, g.P.bg, g.P.tx), B = cartel(g, 'b', p.b, g.P.tx, g.P.bg), n = 10, h = 1920 / n
    for (let i = 0; i < n; i++) { const a = PI * va(t, 0.9 + i * 0.07, 0.5), v = a > PI / 2, r = v ? a - PI : a; lamina(g, v ? B : A, y => [(i + 0.5) * h + (y - h / 2) * cos(r), (y - h / 2) * sin(r)], { tirada: true, de: i * h, T: h, n: 24 }) }
  })

  // la frase está en los cuatro bordes, mirando hacia adentro; el cuadro gira un cuarto por renglón
  espacio('costuras', { pal: 'manteca', hold: 4.8, que: 'La frase está repartida en los cuatro bordes: el cuadro gira un cuarto de vuelta por renglón y cada uno se lee abajo', a: ['te leen', 'te guardan', 'te escriben', 'los perdés'] }, (g, t, p) => {
    const k = pasos(t, p.a.slice(1).map((_, i) => [0.75 + i * 0.95 + (i > 1 ? 0.15 : 0), 0.5, i + 1])), n = p.a.length
    p.a.forEach((s, j) => { const r = (j - k) * PI / 2, l = abs(sin(r)), e = 1 - min(1, abs(j - k)); g.en(540, 900, { r }, () => g.en(0, mix(640, 480, l), { s: mix(1, 0.78, l) * (1 - 0.27 * abs(sin(2 * r))) }, () => llena(g, s, -470, 470, -300, 0, { voz: j === n - 1 ? 'fuerte' : 'apurada', c: e > 0.5 ? g.P.tx : g.P.mu }))) })
  })

  // las letras están acostadas en una pila, como libros; se paran de a una y forman la palabra
  espacio('apilada', { pal: 'tiza', hold: 4.4, que: 'Las letras están acostadas una sobre otra como libros; se paran de a una y se leen en fila', a: 'historial' }, (g, t, p) => {
    const T = [...p.a], n = T.length, st = { ...ajusta(p.a, est('fuerte', { s: 330, an: 110 }), 950), sy: 2.7 }, z = st.s, base = 1590, e = 0.62, X = i => 65 + largoT(T.slice(0, i + 1).join(''), st) - largoT(T[i], st), paso = min(0.25, 2.2 / n), al = 0.73 * z * st.sy
    // primero se para sobre la pila, apoyada en su canto, y recién de pie viaja a su lugar: así no barre a las que ya llegaron
    T.forEach((ch, i) => { const w = largoT(ch, st), u = (t - 0.8 - i * paso) / 0.52, r = PI / 2 * (1 - pr(u, 0, 0.36, 'io5')), k = pr(u, 0.34, 0.6, 'inout'), x = X(i) + w / 2, pie = 440 + e * (x - 65 + w / 2) - e * (w / 2 * sin(r) + al / 2 * Math.cos(r)); g.en(mix(1015 - e * al / 2, x, k), mix(pie, base - al / 2, k * k), { s: mix(e, 1, k), r }, () => pon(g, ch, -w / 2, al / 2, st)) })
  })

  // las opciones vienen del fondo, se leen y pasan de largo; la última frena a su medida
  espacio('llega', { pal: 'vino', hold: 4.8, que: 'Las opciones vienen del fondo, crecen y se salen por los cuatro bordes; la última frena a su medida', a: 'para crecer|falta', b: ['otro curso', 'otro guion', 'foco'] }, (g, t, p) => {
    escalon(g, 60, 420, p.a, { a: 'i', s2: 170, sg: [0], alto: 440, tt: QUIETA }); const n = p.b.length, D = 1.25
    sangra(g, () => p.b.map((s, i) => { const u = t - 0.15 - i * D, fin = i === n - 1; if (u < 0 || (!fin && u > D + 0.25)) return; const e = mix(0.05, fin ? 1 : 0.92, pr(u, 0, 0.45)) + (fin ? 0 : 0.08 * pr(u, 0.4, 0.5, 'lin')), q = fin ? 1 : 16 ** pr(u, 0.95, 0.5, 'in2'); g.en(540, 1110, { s: e * q }, () => llena(g, s, -480, 480, -330, 330)) }).reverse())
  })

  // se avanza por un pasillo: lo grande pasa de largo por los costados y la palabra del fondo no crece nunca
  espacio('nollega', { pal: 'bermellon', hold: 5, que: 'El cuadro avanza y los renglones grandes pasan de largo; la palabra del fondo sigue siempre a la misma distancia', a: ['otro reel', 'otro anuncio', 'otro curso'], b: 'llegar' }, (g, t, p) => {
    const L = p.a.length, anda = 10700 * pr(t, 0.3, 3.8, 'sua'), hy = 880; palabra(g, '~' + p.b, 540, hy, { s: 150, an: 420, seca: true })
    sangra(g, () => { for (let i = 5; i >= 0; i--) { const z = 700 + i * 1750 - anda, l = i % 2 ? 1 : -1; if (z < -1100 || z > 3700) continue; const [x, y, s] = ojo(540 + l * 330, hy + l * 700, z, hy); g.en(x, y, { s: s * pr(z, 3700, -500) }, () => llena(g, p.a[i % L], -600, 600, -230, 230)) } })
  })

  // un cartel de obra: está tirado en el piso y se para de frente
  sobre('suelo-sobre', { hold: 3, que: 'La palabra está acostada en un piso que empieza en el pecho y se levanta hasta quedar parada, como un cartel de obra', a: 'alto' }, (g, t, p) => {
    const T = 950, h = 390, sp = g.sprite('obra', T, h, () => llena(g, p.a, 0, T, 0, h, { st: { ls: -0.005 } }), 1.4), a = 1.5 * (1 - pr(t, 0.75, 0.3, 'in2')) - 0.12 * sin(PI * cl((t - 1.05) / 0.22)), z = 1300 * (1 - pr(t, 0, 0.4))
    lamina(g, sp, v => [1500 - (h - v) * cos(a), z + (h - v) * sin(a)], { tirada: true, hy: 760 })
  })

  // cada plazo sale de abajo del anterior y se aleja por la misma ruta, hasta que el último es casi un punto
  sobre('profunda', { hold: 4.2, que: 'Los plazos salen uno de abajo del otro y se alejan como una ruta que baja; el último es casi un punto', a: 'hoy|mañana|el lunes|nunca' }, (g, t, p) => {
    const L = deTexto(p.a), n = L.length, Y = [1090, 1240, 1264, 1376, 1398, 1486, 1506, 1572], hy = 1810, z = y => F * 742 / (hy - y) - F, ancho = [820, 1060, 1260, 860]
    L.slice(0, 4).forEach((s, j) => { const T = ancho[j], sp = g.sprite('r' + j, T, 300, () => llena(g, s, 0, T, 0, 300, { c: j === n - 1 ? g.P.ac : g.P.tx, voz: j ? 'apurada' : 'fuerte', st: { an: 110 } }), 1.6), k = j ? pr(t, 0.6 + (j - 1) * 0.75, 0.5, 'out') : 1; if (!k) return
      const a = j ? mix(z(Y[2 * j - 2]), z(Y[2 * j]), k) : z(Y[0]), b = j ? mix(z(Y[2 * j - 1]), z(Y[2 * j + 1]), k) : z(Y[1]); g.recorta(q => q.rect(0, j ? Y[2 * j - 1] + 8 : 0, 1080, 1920), () => lamina(g, sp, v => [hy - 742, mix(a, b, v / 300)], { tirada: true, hy, n: 60 })) })
  })
}
