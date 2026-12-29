// 17 · Pasos y capítulos: en qué parte del video estamos. El número o el nombre del tramo es el protagonista
{ const { pieza, familia, armado, escalon, palabra, fila, cinta, acostado, enCapa, grueso, est, ajusta, pon, largoT, lee, alReves, cae, imprenta, ya, pr, bz, mix, cl, PAL } = V9, { sin, PI, min, max, floor } = Math
  familia('pasos', 'Pasos y capítulos', 'En qué parte del video estamos: el paso, el capítulo y cuánto falta')

  const CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.36) => CRECE(cl((t - t0) / d)), van = (t, T) => max(0, T.filter(q => ya(t, q)).length - 1) // van = cuál toca
  const paso = (n, def, fn) => pieza('t-pasos-' + n, 'pasos', def, fn), capa = (n, def, fn) => paso(n, { pal: 'plano', sobre: true, ...def }, fn)
  // letra suelta sobre el plano: sombra ancha y baja, que en la remera no se ve y en un fondo claro sostiene el blanco
  const suelta = (n, def, fn) => capa(n, def, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })
  // un trozo de franja: como cinta(), pero con principio y fin a lo ancho
  const trozo = (g, x0, y0, x1, y1, pal, fn) => { if (x1 - x0 < 1 || y1 - y0 < 1) return; const P = g.P, ll = g._llena; g.P = PAL[pal]; g._llena = true; try { g.rect(x0, y0, x1 - x0, y1 - y0, 0, g.P.bg); if (fn) g.recorta(q => q.rect(x0, y0, x1 - x0, y1 - y0), fn) } finally { g.P = P; g._llena = ll } }
  const alto = 0.3645, cifra = (g, s, x, y, st, k = 1, o) => { const w = largoT(s, st); g.en(x + w / 2, y, { s: k }, () => pon(g, s, -w / 2, st.s * alto, st, o)); return w } // y = centro de la cifra
  // la frase armada por el kit, sin dibujarla: cada palabra con su sitio
  const sitio = (s, x, y, o = {}) => { const B = armado(s, o), Y = y - (B.y0 + B.y1) / 2; return B.fs.flatMap(f => f.ws.map(q => ({ T: q.T, x: x + q.x, b: Y + f.y, st: q.st }))) }

  // el número se traga el título, cambia de un golpe y suelta el siguiente
  capa('franja', { hold: 4.6, que: 'Franja en el pecho: el número se traga el título del paso, cambia de un golpe y larga el del siguiente', a: ['1', '2'], b: ['contestá|#enseguida', 'preguntá|#qué_vende'] }, (g, t, p, D) => {
    const y = 1288, al = 372 * (pr(t, 0.02, 0.4) - pr(t, D - 0.32, 0.3)), T = [0, 2.25], i = van(t, T), st = est('fuerte', { s: 440, an: 105 }), x = 56 + max(...p.a.map(s => largoT(s, st))) + 36
    const dx = 760 * (1 - va(t, T[i] + (i ? 0.06 : 0.42), 0.42) + (i < 1 ? pr(t, T[1] - 0.24, 0.24, 'in2') : 0))
    cinta(g, y - al / 2, y + al / 2, 'bermellon', () => {
      cifra(g, p.a[i], 56, y, st, i ? cae(t, T[i], 1.5) : 1)
      g.recorta(c => c.rect(x - 14, 0, 1080, 1920), () => g.en(-dx, 0, {}, () => escalon(g, x, y, p.b[i], { t: 9, a: 'i', an: 1016 - x, s: 210, s2: 116, sg: 'borde', alto: 290 })))
    })
  })

  // una columna contra el borde derecho, con el número, que se estira hasta ser franja
  capa('ficha', { hold: 4, que: 'Una columna angosta con el número, contra el borde derecho, se estira hacia la izquierda hasta destapar el nombre del paso', a: '3', b: '#retomá|el chat' }, (g, t, p, D) => {
    const st = est('fuerte', { s: 420, an: 100 }), w = largoT(p.a, st), col = w + 110, y1 = 1500, h = 410 * va(t, 0.03, 0.34), s = pr(t, D - 0.36, 0.34, 'in2')
    trozo(g, mix(1080 - col, 0, va(t, 0.85, 0.5)), y1 - h, 1080 * (1 - s), y1, 'vino', () => {
      cifra(g, p.a, 1025 - w, y1 - 205, st); escalon(g, 1074 - col, y1 - 205, p.b, { t: 9, a: 'd', an: 1016 - col, s: 210, s2: 130, sg: [1, 1], alto: 310 })
    })
  })

  // cuatro tramos arriba de la cabeza: el que toca engorda, lo hecho queda en una línea
  capa('tramos', { hold: 5, que: 'Cuatro tramos arriba de la cabeza: el actual engorda y dice su nombre, los hechos quedan en una línea', a: ['abrir', 'calificar', 'seguir', 'agendar'] }, (g, t, p) => {
    const n = p.a.length, T = p.a.map((_, i) => 0.45 + i * 1), e = T.map((q, i) => va(t, q, 0.3) - va(t, q + 1, 0.3)), sep = 12, W = 950 - sep * (n - 1), gr = 500, ch = (W - gr) / (n - 1), S = e.reduce((a, b) => a + b, 0); let x = 65
    p.a.forEach((s, i) => { const w = mix(W / n, mix(ch, gr, S ? e[i] / S : 0), S), h = mix(ya(t, T[i]) ? 12 : 40, 142, e[i]), act = e[i] > 0.02; g.rect(x - 5, 165, w + 10, h + 10, 0, 'rgba(13,15,24,.45)')
      trozo(g, x, 170, x + w, 170 + h, act ? 'manteca' : 'tiza', () => { if (e[i] < 0.4) return; const st = ajusta(s, est('fuerte', { s: 124, an: 110 }), gr - 48); pon(g, s, x + 24, 170 + h / 2 + st.s * 0.27, st) }); x += w + sep })
  })

  // un uno más alto que el cuadro, con el título subiendo por su palo
  paso('gigante', { pal: 'bermellon', hold: 3.8, que: 'Un número crece hasta salirse del cuadro por arriba y por abajo, y el título sube acostado por su palo', a: '1', b: '~primero|#medí' }, (g, t, p) => {
    const st = est('fuerte', { s: 2900 }), [a] = grueso(p.a, st), k = mix(0.46, 1, va(t, 0.5, 0.42)), sube = 1500 * (1 - va(t, 1.05, 0.55))
    enCapa(g, c => { g.en(600, 960, { s: k, r: 1e-9 }, () => pon(g, p.a, -a * st.s, st.s * alto, st)); if (t < 1.05) return; c.globalCompositeOperation = 'xor'; acostado(g, () => escalon(g, 960 - sube, 600, p.b, { t: 9, a: 'c', an: 1240, s: 400, s2: 170, sg: [0.02, 0] })) })
  })

  // el título se aplasta y de esa raya nace el número que sigue
  paso('relevo', { pal: 'tiza', hold: 5, que: 'Número y título llenan el cuadro; el título se achata y de esa raya nace el número siguiente', a: ['1', '2', '3'], b: ['leer', 'anotar', 'seguir'] }, (g, t, p) => {
    const T = p.a.map((_, i) => i * 1.55), L = p.a.flatMap((s, i) => { const fin = T[i + 1] ?? 99, nace = i ? imprenta(t, T[i], 0.3) : 1; return [[s, nace - imprenta(t, fin, 0.3)], [p.b[i] ?? '', 0.62 * imprenta(t, T[i] + 0.42, 0.26) * (1 - 0.975 * imprenta(t, fin - 0.26, 0.24)) * (1 - imprenta(t, fin, 0.3))]] })
    const S = L.reduce((a, q) => a + q[1], 0), vis = L.filter(q => q[1] / S > 0.001), al = 1840 - vis.slice(1).reduce((a, q) => a + 12 * cl(q[1] * 20), 0); let Y = 40
    vis.forEach(([s, h], i) => { if (i) Y += 12 * cl(h * 20); const H = al * h / S; fila(g, s, 40, 1040, Y, H); Y += H })
  })

  // cuenta para atrás: con cada paso hecho, al bloque le queda menos ancho
  suelta('faltan', { hold: 4, que: 'La cuenta va para atrás: la frase es la misma y su franja, que sale del borde, se acorta con cada paso que se cumple', a: 'para terminar', b: ['faltan 3', 'faltan 2', 'falta 1'] }, (g, t, p) => {
    const n = p.b.length, T = p.b.map((_, i) => 0.15 + i * 1.2), i = van(t, T), an = p.b.map((s, j) => ajusta(s, est('fuerte', { s: 214, an: mix(118, 75, j / max(1, n - 1)) }), 880)), w = an.map((q, j) => largoT(p.b[j], q) + 70), f = ajusta(p.a, est('paso', { s: 140, w: 600 }), 940)
    pon(g, p.a, 62, 1200, f); if (ya(t, T[0])) trozo(g, 0, 1250, 65 + (i ? mix(w[i - 1], w[i], va(t, T[i] + 0.05, 0.3)) : w[0] * va(t, T[0], 0.3)), 1494, 'manteca', () => pon(g, p.b[i], 65, 1372 + an[i].s * 0.27 + 16,{ ...an[i], w: mix(500, 880, pr(t, T[i] + 0.05, 0.16, 'expo')) }))
  })

  // el nombre del capítulo, en sílabas a medio cuadro, se va a vivir al techo
  paso('capitulo', { pal: 'pino', hold: 5, que: 'El nombre del capítulo entra por sílabas enormes, se muda a un renglón del techo y deja el cuadro para lo que sigue', a: '#res|#pues|#ta', b: 'qué decís|en el primer|#mensaje' }, (g, t, p) => {
    const A = sitio(p.a, 56, 960, { an: 900, s: 480, justo: true, alto: 1360 }), T = A.map(q => q.T).join(''), f = ajusta(T, est('fuerte', { s: 170 }), 950), k = va(t, 1.75, 0.45); let u = ''
    A.forEach((q, i) => { const x = 62 + (u ? largoT(u + q.T, f) - largoT(q.T, f) : 0), t0 = i * 0.2, st = { ...q.st }; u += q.T; if (!ya(t, t0)) return; for (const c of ['s', 'w', 'an', 'ls']) st[c] = mix(q.st[c], f[c], k); st.w = mix(480, st.w, pr(t, t0 + 0.05, 0.16, 'expo')); pon(g, q.T, mix(q.x, x, k), mix(q.b, 400, k), st) })
    escalon(g, 62, 1240, p.b, { a: 'i', an: 950, s: 330, s2: 150, sg: 'borde', tt: [2.45, 2.57, 2.9, 3, 3.1, 3.4] })
  })

  // el paso que no termina de avanzar
  paso('media', { pal: 'manteca', hold: 5.4, que: 'El número se queda en uno y le crecen excusas finas al lado, hasta que un barrido las borra y entra el dos', a: 'paso', b: ['1', '2'], c: ['y medio', 'y casi', 'y casi casi'] }, (g, t, p) => {
    const T = [1, 1.7, 2.35], fin = 3.55, st = est('fuerte', { s: 1240, an: 80 }), r =pr(t, fin, 0.16, 'lin'), s = pr(t, fin + 0.16, 0.16, 'lin')
    if (r < 1) { palabra(g, p.a, 60, 360, { a: 'i', s: 300, voz: 'paso', seca: true }); const w = cifra(g, p.b[0], 50, 1090, st) + 100, z = min(...p.c.map(s => ajusta(s, est('bajito', { s: 200, an: 85 }), 1016 - w).s))
      p.c.forEach((s, i) => { if (ya(t, T[i])) pon(g, s, w, 1090 + st.s * alto - (p.c.length - 1 - i) * z * 1.12, est('bajito', { s: z, an: 75 })) }) }
    if (r > 0) { g.rect(0, 0, 1080 * r, 1920, 0, g.P.tx) } if (r < 1) return
    g.P = alReves(g.P); g.recorta(c => c.rect(0, 0, 1080 * s, 1920), () => { palabra(g, p.a, 60, 360, { a: 'i', s: 300, voz: 'paso', seca: true }); fila(g, p.b[1], 60, mix(700, 1020, va(t, fin + 0.3, 0.3)), 640, 900) })
  })

  // el paso vive acostado al costado y sube un peldaño cada vez
  suelta('marcador', { hold: 4.6, que: 'El paso vive acostado al costado de la cabeza y con cada número sube un peldaño por el borde', a: 'paso', b: ['uno', 'dos', 'tres'] }, (g, t, p) => {
    const n = p.b.length, T = p.b.map((_, i) => 0.1 + i * 1.4), i = van(t, T), Y = j => 1400 - j * 230, k = i ? va(t, T[i], 0.34) : 1, y = mix(Y(i - 1), Y(i), k), f = est('bajito', { s: 150, w: 330 }), q = ajusta(p.b[i], est('fuerte', { s: 170, an: 105 }), 330), w = largoT(p.a, f)
    p.b.forEach((_, j) => { if (j < i || j === i && k > 0.5) g.rect(65, Y(j), 122, 26, 0, j === i ? g.P.ac : g.P.tx) })
    if (ya(t, T[0])) acostado(g, () => { const x = 1920 - y + 22; pon(g, p.a, x, 184, f); pon(g, p.b[i], x + w + 40, 184, { ...q, w: mix(450, 880, pr(t, T[i] + 0.12, 0.2, 'expo')) }) })
  })

  // tres partes iguales; la que se explica se come el ancho de las otras
  capa('division', { hold: 5, que: 'La franja se abre en tres partes iguales; la que se explica se come el ancho de las otras dos', a: ['escribir', 'probar', 'encender'] }, (g, t, p, D) => {
    const n = p.a.length, T = p.a.map((_, i) => 0.8 + i * 1.25), e = T.map((q, i) => va(t, q, 0.36) - (i < n - 1 ? va(t, T[i + 1], 0.36) : 0)), S = e.reduce((a, b) => a + b, 0), ch = 150, gr = 1080 - ch * (n - 1), y = 1290, st = est('fuerte', { s: 300, an: 75 }); let x = 0
    p.a.forEach((s, i) => { const w = mix(1080 / n, mix(ch, gr, e[i]), S), al = 330 * (va(t, 0.03 + i * 0.09, 0.3) - va(t, D - 0.4 + i * 0.05, 0.3)), c = String(i + 1), z = { ...st, s: mix(st.s, 220, S) }, wn = largoT(c, z), xn = mix(x + (w - wn) / 2, x + 34, e[i]), q = ajusta(s, est('fuerte', { s: 190 }), gr - 34 - 150 - 40)
      trozo(g, x, y - al / 2, x + w + 0.6, y + al / 2, i % 2 ? 'bermellon-n' : 'bermellon', () => { cifra(g, c, xn, y, z); if (e[i] > 0.02) g.recorta(r => r.rect(x + 160, 0, w - 160, 1920), () => pon(g, s, x + 178, y + q.s * 0.27, q)) }); x += w })
  })

  // dos pasos entran a la vez desde bordes opuestos y se aplastan para que otro renglón los una
  paso('juntos', { pal: 'tiza-n', hold: 3.8, que: 'Dos pasos entran a la vez desde bordes opuestos, se reparten el cuadro y se aplastan para que otro renglón los una', a: ['1 leé', '2 anotá'], b: ['a la', 'vez'] }, (g, t, p) => {
    const e = 1 - va(t, -0.04, 0.42), k = imprenta(t, 1.55, 0.32), h = mix(914, 250, k), m = (1840 - 2 * h - 36) / 2
    g.en(-1080 * e, 0, {}, () => fila(g, p.a[0], 40, 1040, 40, h)); g.en(1080 * e, 0, {}, () => fila(g, p.a[1], 40, 1040, 1880 - h, h))
    if (m > 3) p.b.forEach((s, i) => fila(g, s, 40, 1040, 52 + h + i * (m + 12), m))
  })

  // la franja se corta por el medio y el título estaba adentro
  capa('cortina', { hold: 4.2, que: 'La franja con el número se corta por el medio; las mitades se separan y adentro estaba el título', a: 'parte dos', b: 'leer|#el_chat' }, (g, t, p, D) => {
    const y = 1296, H = 120, abre = va(t, 1.15, 0.42) - va(t, D - 0.68, 0.34), al = mix(H, 38, abre) * (va(t, 0.03, 0.3) - va(t, D - 0.3, 0.28)), d = 166 * abre, mitad = u => cinta(g, u < 0 ? y - d - al : y + d, u < 0 ? y - d : y + d + al, 'bermellon', () => fila(g, p.a, 40, 1040, y - H + 22 + u * (d + H * 1.2 * abre), 2 * H - 44))
    cinta(g, y - d, y + d, 'bermellon-n', () => escalon(g, 64, y, p.b, { t: 9, a: 'i', an: 950, s: 220, s2: 130, sg: 'borde', alto: 288 })); mitad(-1); mitad(1)
  })

  // la franja avanza con el video y empuja el nombre del capítulo
  suelta('avanza', { hold: 5, que: 'Una franja avanza arriba con el video y empuja el nombre del capítulo; al final se lo lleva fuera del cuadro', a: ['error', 'causa', 'arreglo'] }, (g, t, p, D) => {
    const n = p.a.length, T = p.a.map((_, i) => i * 1.5), fin = D - 0.62, i = van(t, T), q = p.a.map(s => ajusta(s, est('fuerte', { s: 156, an: 80 }), 520)), tope = 1015 - 22 - max(...p.a.map((s, j) => largoT(s, q[j]))), X = j => 70 + (tope - 70) * j / n
    const x = mix(X(i), X(i + 1), i === n - 1 ? cl((t - T[i]) / (fin - T[i])) : cl((t - T[i]) / 1.5)) + 1250 * pr(t, fin, 0.5, 'in2'), w = (j, k) => ({ ...q[j], w: mix(480, 880, k) })
    let a = 0; for (let j = 0; j <= i; j++) { const b = j < i ? X(j + 1) - 10 : x; g.rect(a, 172, max(0, b - a), 120, 0, g.P.ac); a = b + 10 }
    pon(g, p.a[i], x + 22, 232 + q[i].s * 0.27, w(i, pr(t, T[i] + 0.05, 0.16, 'expo')))
  })

  // el peso baja un renglón cuando el paso se cumple
  suelta('hecho', { hold: 5.4, que: 'El paso se dice en gruesa y se afina al cumplirse; el que viene ya se leía en fina un renglón más abajo', a: ['abrís el chat', 'buscás la duda', 'contestás esa'] }, (g, t, p) => {
    const n = p.a.length, T = p.a.map((_, i) => 0.2 + i * 1.65), act = van(t, T), G = p.a.map(s => ajusta(s, est('fuerte', { s: 190 }), 940)), S = min(...G.map(q => q.s)), A = min(...G.map(q => q.an)), k = T.map((q, i) => (i ? va(t, q, 0.34) : 1) - (i < n - 1 ? va(t, T[i + 1], 0.34) : 0)), z = k.map(e => mix(96, S, e)), Y = []
    z.forEach((s, i) => { Y[i] = i ? Y[i - 1] + (z[i - 1] + s) * 0.52 : 0 }); const c = 1290 + k.reduce((a, e, i) => a + e * (max(0, i - 1) * 125 - Y[i]), 0)
    p.a.forEach((s, i) => { if (i > act + 1) return; const ws = s.split(' '), st = ws.map((_, j) => { const e = va(t, T[i] + j * 0.16, 0.26) * (i < n - 1 ? 1 - va(t, T[i + 1], 0.3) : 1); return est('bajito', { s: z[i], w: mix(330, 880, e), an: mix(100, A, k[i]) }) }), an = ws.map((w, j) => largoT(w, st[j])), e = 0.24 * z[i]; let x = 540 - (an.reduce((a, b) => a + b + e, -e)) / 2
      ws.forEach((w, j) => { pon(g, w, x, c + Y[i] + z[i] * 0.3, st[j], { o: i > act ? pr(t, i > 1 ? T[act] + 0.2 : 0, 0.01, 'lin') : 1 }); x += an[j] + e }) })
  })

  // los pasos avanzan por el cuadro como cifras angostas; el último se queda con todo el ancho
  paso('ultimo', { pal: 'manteca', hold: 3.6, que: 'Los pasos cruzan el cuadro como cifras angostas, a corte; el último frena y se ensancha hasta los dos márgenes', a: ['1', '2', '3', '4'], b: 'último' }, (g, t, p) => {
    const n = p.a.length, T = [0, 0.42, 0.78, 1.08, 1.34, 1.56], fin = T[n] ?? 1.56, i = p.a.filter((_, j) => ya(t, T[j] ?? 1.3)).length - 1, w = 1000 / (n + 1)
    if (!ya(t, fin)) return fila(g, p.a[i], 40 + i * w, 28 + (i + 1) * w, 40, 1840)
    fila(g, p.b, mix(1040 - w, 40, va(t, fin + 0.3, 0.6)), 1040, 40, 1840)
  })

  // el índice entero; el del día ocupa el ancho que sueltan los otros
  paso('indice', { pal: 'bermellon-n', hold: 4.2, que: 'El índice completo a cuadro lleno: los que hoy no tocan se angostan y el del día ocupa el ancho que soltaron', a: ['captar', 'contestar', '#calificar', 'agendar'] }, (g, t, p) => {
    const L = p.a.map(lee), n = L.length, u = max(0, L.findIndex(l => l.v)), k = va(t, 1.7, 0.46), N = 170, base = L.map(l => ajusta(l.T, est('paso', { s: 230, w: 620 }), 956 - N)), s0 = min(...base.map(q => q.s)), a0 = min(...base.map(q => q.an)), gr = ajusta(L[u].T, est('fuerte', { s: 330, ls: -0.008 }), 952 - N), H = 1360 / n
    L.forEach((l, i) => { const t0 = i * 0.13, q = i === u ? { s: mix(s0, gr.s, k), w: mix(620, 880, k), an: mix(a0, gr.an, k), ls: mix(-0.03, gr.ls, k), sy: mix(1, 1.8, k) } : { s: mix(s0, 180, k), w: mix(620, 300, k), an: mix(a0, 75, k), ls: -0.03 }, y = 290 + H * (i + 0.5) + (i < u ? -80 : i > u ? 80 : 0) * k, b = y + q.s * 0.27 * (q.sy ?? 1)
      if (ya(t, t0)) { pon(g, String(i + 1), 62, b, q); pon(g, l.T, 62 + mix(N, i === u ? N : 120, k), b, q) } })
  })

  // el final de un paso y el comienzo del otro comparten la franja; el límite se corre
  capa('puente', { hold: 4.6, que: 'La franja lleva el final de un paso y el comienzo del otro, cada uno en su tinta; el límite se corre de punta a punta', a: 'ya sabés|#qué_quiere', b: 'ahora mostrale|#cómo' }, (g, t, p, D) => {
    const y = 1290, al = 390 * (va(t, 0.03, 0.34) - va(t, D - 0.32, 0.3)) / 2, x = 1080 - 230 * va(t, 1.35, 0.3) - 850 * va(t, 2.05, 0.6), o = { a: 'i', an: 950, s: 230, s2: 126, sg: 'borde', alto: 320 }
    cinta(g, y - al, y + al, 'pino', () => escalon(g, 64, y, p.a, { ...o, tt: [0.2, 0.32, 0.6] })); trozo(g, x, y - al, 1081, y + al, 'pino-n', () => escalon(g, x + 64, y, p.b, { ...o, t: 9 }))
  })

  // cuatro pasos y otra vez el primero
  paso('vuelta', { pal: 'tiza', hold: 5, que: 'Cuatro pasos por corte en el mismo sitio; después el número no sube: rebobina y vuelve al uno', a: ['buscás', 'explicás', 'corregís', 'se va'], b: 'y el lunes' }, (g, t, p) => {
    const n = p.a.length, vu = 0.1 + n * 0.72, paso = 0.09, u = floor((t - vu) / paso + 1e-6), i = ya(t, vu) ? max(0, n - 2 - u) : min(n - 1, floor(t / 0.72 + 1e-6)), llego = ya(t, vu + (n - 2) * paso), t1 = vu + (n - 2) * paso
    if (llego) { g.P = alReves(g.P); g.fondo() } const st = est('fuerte', { s: 1180, an: 105 }), c = String(i + 1), w = largoT(c, st)
    cifra(g, c, 1020 - w, 730, st); if (ya(t, vu)) palabra(g, p.b, 60, 1238, { a: 'i', s: 140, voz: 'paso', seca: true }); palabra(g, p.a[i], 60, 1460, { a: 'i', s: 330, an: 960, t0: ya(t, vu) ? t1 : i * 0.72 })
    if (ya(t, vu) && !llego) palabra(g, p.a[i], 60, 1460, { a: 'i', s: 330, an: 960, seca: true })
  })

  // lo hecho a la izquierda, lo que falta a la derecha; lo que se cumple cruza
  suelta('mitad', { hold: 5, que: 'En el pecho, a la derecha y en fina lo que falta; cada cosa que se cumple cruza su renglón, engorda y se queda del lado de lo hecho', a: ['hecho', 'falta'], b: ['leer', 'anotar', 'seguir'] }, (g, t, p) => {
    const n = p.b.length, T = p.b.map((_, i) => 0.9 + i * 1.15), z = min(158, 440 / n), F = est('bajito', { s: z, an: 90, w: 320 }), Q = est('fuerte', { s: z, an: 112 }), e = est('paso', { s: 92, w: 560 })
    pon(g, p.a[0], 65, 1118, e); pon(g, p.a[1], 1015 - largoT(p.a[1], e), 1118, e)
    p.b.forEach((s, i) => { const k = va(t, T[i], 0.5), st = { ...F }; for (const c of ['w', 'an', 'ls']) st[c] = mix(F[c], Q[c], k); pon(g, s, mix(1015 - largoT(s, st), 65, k), 1262 + i * z * 0.86, st, { c: k > 0.5 ? g.P.ac : g.P.tx }) })
  })

  // cada paso es una columna más alta que la anterior y su palabra se estira hasta ese alto
  paso('escaleras', { pal: 'vino', hold: 4, que: 'Los pasos son columnas paradas, cada una más alta; la palabra se estira hasta el alto que le tocó', a: ['ver', 'anotar', 'ordenar', 'decidir'] }, (g, t, p) => {
    const n = p.a.length, w = (1000 - 12 * (n - 1)) / n, T = [0, 0.55, 1.1, 1.8]
    acostado(g, () => p.a.forEach((s, i) => { const k = imprenta(t, (T[i] ?? 1.8 + (i - 3) * 0.5) - (i ? 0 : 0.2), 0.34), L = mix(520, 1840, i / max(1, n - 1)) * k; if (L > 24) fila(g, s, 40, 40 + L, 40 + i * (w + 12), w) }))
  })
}
