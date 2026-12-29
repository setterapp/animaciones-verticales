// 22 · Tiempo y velocidad: la espera, la hora y la prisa contadas con letra. Lo lento se ensancha, lo rápido se angosta, lo que tarda deja hueco
{ const { pieza, familia, armado, escalon, voz, palabra, letras, cajaDe, pon, largoT, ajusta, est, fila, cinta, acostado, sangra, tintas, enCapa, imprenta, bz, ya, pr, mix, cl } = V9, { sin, PI, floor, min, max, abs } = Math
  familia('tiempo', 'Tiempo y velocidad', 'La espera, la hora y la prisa contadas con letra: lo lento se ensancha, lo rápido se angosta, lo que tarda deja hueco')

  const CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CRECE(cl((t - t0) / d)), cuantos = (t, T) => T.filter(q => ya(t, q)).length
  // la frase armada por el kit, sin dibujarla: cada palabra con su sitio { T, i renglón, x, b línea, w, st }. `y` = centro; con arriba o abajo, ese borde
  const sitio = (s, x, y, o = {}) => { const B = armado(s, o), X = o.a === 'i' ? x : o.a === 'd' ? x - B.w : x - B.w / 2, Y = y - (o.arriba ? B.y0 : o.abajo ? B.y1 : (B.y0 + B.y1) / 2); return B.fs.flatMap(f => f.ws.map(q => ({ T: q.T, i: f.i, x: X + q.x, b: Y + f.y, w: q.w, st: q.st }))) }
  // la dibuja: entra por corte en t0 y suelta el grosor 3 fotogramas después
  const dice = (g, q, t0 = 0, o = {}) => { if (!ya(g.t, t0)) return; const k = q.st.w > 600 && t0 > 0 ? pr(g.t, t0 + 0.05, 0.16, 'expo') : 1, st = k < 1 ? { ...q.st, w: mix(480, q.st.w, k), an: mix(min(q.st.an, 95), q.st.an, k) } : q.st; if (o.filo) pon(g, q.T, q.x, q.b, st, { c: g.P.bg, tr: o.filo }); pon(g, q.T, q.x, q.b, st, o) }
  const chica = (g, s, x, y, o) => palabra(g, s, x, y, { a: 'i', voz: 'paso', s: 116, an: 950, seca: true, ...o }) // un renglón al paso que nunca se parte
  const tiempo = (n, def, fn) => pieza('t-tiempo-' + n, 'tiempo', def, fn)
  // sobre el plano: sombra ancha y baja, que en la remera no se ve y en un fondo claro sostiene la letra blanca
  const pecho = (n, def, fn) => tiempo(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })

  // cada palabra que se enciende le cuesta minutos al reloj: engordan solo las cifras que cambiaron
  pecho('hora', { hold: 4, que: 'Voz: la hora encima de la cabeza salta con cada palabra que se dice; engordan solo las cifras que cambiaron', a: 'te escribió|y #sigue ahí', b: ['23:47', '23:48', '23:52', '00:31', '02:10'] }, (g, t, p) => {
    const T = voz(g, 540, 1290, p.a, { t0: 0.35, dur: 2.5, s: 120 }).tt, i = min(p.b.length, max(1, cuantos(t, T))) - 1, u = t - (T[i] ?? 0), s = 200, an = c => (c === ':' ? 0.32 : 0.68) * s
    const L = [...p.b[i] ?? ''], antes = p.b[i - 1] ?? ''; let x = 540 - L.reduce((a, c) => a + an(c), 0) / 2
    L.forEach((c, j) => { const k = i && c !== antes[j] ? pr(u, 0, 0.14, 'expo') : 0, st = { s, w: mix(330, 880, k), an: mix(90, 108, k), ls: 0 }; pon(g, c, x + (an(c) - largoT(c, st)) / 2, 306, st); x += an(c) })
  })

  // no frena nunca: el corte la agarra creciendo
  tiempo('ensancha', { pal: 'manteca', hold: 4.2, que: 'Verbo: «un ratito» se ensancha todo el tiempo, sin pausa, hasta llevarse por delante los dos márgenes', a: 'te contesto en', b: ['un', 'ratito'] }, (g, t, p, D) => {
    chica(g, p.a, 62, 350, { s: 140 })
    const k = t / D, st = { s: 330, w: 880, an: mix(75, 125, cl(k * 1.3)), ls: -0.03, sy: 1.75 }, z = p.b[p.b.length - 1], W = mix(440, 1210, k), sx = W / largoT(z, st), x = min(62, 540 - W / 2)
    sangra(g, () => p.b.forEach((s, i) => pon(g, s, x, 1460 - (p.b.length - 1 - i) * 510, { ...st, sx })))
  })

  // pasa en seis fotogramas; la frase cuenta lo que casi nadie vio y al final vuelve a pasar, ahora sí esperada
  tiempo('rapida', { pal: 'bermellon', hold: 4.3, que: 'Verbo: «ya» cruza el cuadro en seis fotogramas; la frase cuenta lo que pasó y «ya» vuelve a cruzar', a: 'ya', b: 'ese lead|te duró|#eso' }, (g, t, p) => {
    const pasa2 = t >= 3.1 && t < 3.24, st = { s: 1000, w: 840, an: 75, ls: -0.05 }, cruza = (de, k) => sangra(g, () => pon(g, p.a, mix(de, 1200, k), 1240, st)); if (pasa2) tintas(g, 3.1)
    if (t < 0.1) return cruza(62, t / 0.1)
    if (pasa2) return cruza(-600, (t - 3.1) / 0.14)
    sitio(p.b, 62, 1520, { a: 'i', an: 950, s: 460, s2: 200, justo: true, abajo: true }).forEach((q, i) => dice(g, q, [0.8, 0.95, 1.3, 1.45, 2][i] ?? 2.2))
  })

  // la rueda de los días arranca, se acelera y frena en el mismo día; la promesa de arriba quedó en un hilo
  tiempo('relevo-dias', { pal: 'tiza', hold: 5, que: 'Relevo: la rueda de los días se acelera y frena en el mismo martes; «te llamo el» se fue afinando con cada vuelta', a: 'te llamo|el', b: ['martes', 'jueves', 'sábado', 'lunes', 'viernes'] }, (g, t, p) => {
    const n = p.b.length || 1, N = n * 3, f = q => N * pr(q, 0.8, 2.9, 'inout'), u = f(t), v = cl((f(t + 0.02) - f(t - 0.02)) / 0.04 / 7), pasoY = 208, k = u / N
    p.a.split('|').forEach((l, i) => pon(g, l, 62, 440 + i * 190, ajusta(l, { s: 230, w: mix(880, 200, k), an: 100, ls: -0.035 }, 950)))
    g.recorta(c => c.rect(0, 708, 1080, 1212), () => { for (let i = max(0, floor(u) - 1); i < u + 6; i++) { const e = cl(1 - abs(i - u)) * (1 - v), T = p.b[i % n] ?? '', st = { s: 235, w: mix(300, 900, e), an: mix(78, 125, e), ls: -0.03 }, w = largoT(T, st); pon(g, T, 62, 900 + (i - u) * pasoY + (i > u ? 22 * cl(i - u) : 0), w > 956 ? ajusta(T, st, 956) : st) } })
  })

  // tres horas a cuadro lleno; la última se corre contra el borde y aparece quién seguía despierto
  tiempo('noche', { pal: 'tiza', hold: 5, que: 'Prensa: tres horas a cuadro lleno; al pasar la medianoche se dan vuelta las tintas y la última se angosta para dejar ver quién sigue despierto', a: ['22:10', '00:30', '03:15'], b: 'y tu lead,', c: 'despierto' }, (g, t, p) => {
    const T = [0, 1, 2], i = cuantos(t, T) - 1, [h, m] = String(p.a[i] ?? '').split(':'), k = va(t, 2.85, 0.45), x = mix(40, 690, k); if (i) tintas(g, T[1])
    fila(g, h + ':', x, 1040, 40, 900); fila(g, m ?? '', x, 1040, 960, 920)
    acostado(g, () => { chica(g, p.b, 430, 150, { t0: 3.3, s: 190, an: 1200 }); palabra(g, p.c, 430, 445, { a: 'i', s: 440, an: 1220, t0: 3.55 }) })
  })

  // el mismo ritmo dos veces: cuando el de abajo por fin arranca, el de arriba ya no está
  pecho('desfase', { hold: 4.2, que: 'Voz: dos renglones con el mismo ritmo; el de abajo arranca dos segundos tarde y se queda hablando solo', a: 'tu lead #pregunta', b: 'tu setter #contesta' }, (g, t, p) => {
    voz(g, 540, 1165, p.a, { tt: [0.1, 0.24, 0.5], s: 100, crece: 1.55, tf: 2.75 }); voz(g, 540, 1430, p.b, { tt: [2.35, 2.49, 2.75], s: 100, crece: 1.55, pend: 0.4 })
  })

  // corre angosto y en cada parada ocupa más ancho: el largo del renglón es la espera
  pecho('cuenta', { hold: 4.2, que: 'Verbo: el contador de horas corre angosto y en cada parada pega un salto de ancho, hasta ocupar todo el pecho', a: ['tu lead lleva', 'esperando'], b: ['1 h', '5 h', '22 h'] }, (g, t, p) => {
    const N = p.b.map(s => parseInt(s) || 0), uni = String(p.b[0]).replace(/^\d+/, ''), n = N.length, W = N.map((_, i) => mix(330, 950, i / max(1, n - 1))), T = [[-1, -1], [0.75, 1.2], [1.85, 2.75]]; let j = 0; T.slice(0, n).forEach((q, i) => { if (ya(t, q[0])) j = i })
    const [a, b] = T[j], corre = t < b, v = corre ? floor(mix(N[j - 1], N[j], cl((t - a) / (b - a)))) : N[j], s = v + uni, st = { s: 300, w: 840, an: 75, ls: -0.03 }, k = corre ? 0 : j ? imprenta(t, b, 0.25) : 1, q = { ...st, w: mix(840, 880, k), an: mix(75, 125, k) }, w = largoT(s, q)
    chica(g, p.a[0], 65, 1120); pon(g, s, 65, 1412, { ...q, sx: mix(1, W[j] / w, k) }); chica(g, p.a[1], 65, 1492)
  })

  // el cuadro no se mueve durante tres segundos de verdad: esa incomodidad es la idea
  tiempo('silencio', { pal: 'vino', hold: 5.8, que: 'Escalón: «hola» y tres segundos de cuadro idéntico; recién ahí entra la cuenta y «tres horas» da vuelta las tintas', a: 'hola', b: 'fueron tres|segundos', c: 'imaginate|#tres|#horas' }, (g, t, p) => {
    if (ya(t, 4.15)) { tintas(g, 4.15); return escalon(g, 62, 940, p.c, { a: 'i', an: 956, s: 400, s2: 150, sg: 'borde', justo: true, tt: [4.15, 4.5, 4.62] }) }
    palabra(g, p.a, 62, 520, { a: 'i', s: 420, an: 956, seca: true }); escalon(g, 62, 1320, p.b, { a: 'i', s2: 160, sg: 'borde', aire: 26, tt: [3, 3.12, 3.3] })
  })

  // una por vez: las que esperan van aplastadas abajo y, cuando llega la última, la primera ya se fue
  tiempo('fila-letras', { pal: 'pino', hold: 4.6, que: 'Verbo: las letras de «turno» esperan aplastadas al pie y suben de a una; cuando llega la última, la primera ya se fue', a: 'tu lead|espera', b: 'turno' }, (g, t, p) => {
    const L = [...p.b], n = L.length, y0 = 60, y1 = 1500, h = (y1 - y0) / n, T = i => i ? 0.25 + i * 0.5 : -1, f = 84, van = L.reduce((a, _, i) => a + va(t, T(i), 0.36), 0), sale = pr(t, T(n - 1) + 0.75, 0.4, 'in2')
    escalon(g, 62, 1500, p.a, { a: 'i', an: 470, s2: 150, sg: 'borde', tt: [0, 0, 0] })
    L.forEach((c, i) => { const k = va(t, T(i), 0.36), esp = y1 + 14 + max(0, i - van) * f; fila(g, c, 580, 1018, mix(esp, y0 + i * h, k) - (i ? 0 : 480 * sale), mix(f - 14, h - 14, k)) })
  })

  // la franja es el plazo: se acorta a velocidad fija y no espera a que termines la frase
  tiempo('vence', { pal: 'plano', sobre: true, hold: 3.6, que: 'Banda: la franja se acorta desde la derecha mientras dura la frase; en la última palabra ya no hay lugar', a: 'te queda un día para|#contestar' }, (g, t, p) => {
    const X = 1080 * (1 - cl((t - 0.35) / 3.15)), h = 200 * pr(t, 0, 0.2, 'expo') + 1; if (X < 1) return
    g.recorta(c => c.rect(0, 0, X, 1920), () => cinta(g, 1296 - h, 1296 + h, 'bermellon', () => escalon(g, 65, 1296, p.a, { a: 'i', an: 950, s: 260, s2: 104, sg: 'borde', alto: 310, tt: [0.05, 0.17, 0.42, 0.54, 0.8, 1.3] })))
  })

  // cada día se achata hasta ser una raya y cae al montón; de la raya siguiente sale otro, más fino
  tiempo('ayer', { pal: 'manteca', hold: 4.6, que: 'Relevo: «hoy» se achata en una raya que cae al piso y sale «ayer»; se achata y sale «el lunes», cada uno más fino', a: 'escribió', b: ['hoy', 'ayer', 'el lunes'] }, (g, t, p) => {
    chica(g, p.a, 62, 400, { s: 300 }); const n = p.b.length, base = 1230
    p.b.forEach((s, i) => { const t0 = i * 1.35, t1 = i < n - 1 ? t0 + 1.35 : 99, f = i / max(1, n - 1), st = ajusta(s, { s: 560, w: mix(900, 220, f), an: mix(125, 92, f), ls: -0.03 }, 950), w = largoT(s, st), e = mix(46, 18, f); if (!ya(t, t0)) return
      const abre = i ? va(t, t0, 0.24) : 1, cierra = 1 - va(t, t1 - 0.12, 0.16), sy = min(abre, cierra), cae = pr(t, t1 + 0.04, 0.34, 'in2')
      if (sy > 0.06) pon(g, s, 62, base, { ...st, sy }); else g.rect(66, mix(base - e, 1500 - i * 62 - e, cae), w - 8, e, 0, g.P.tx) })
  })

  // cada golpe le saca grosor, ancho y altura; el silencio entre golpe y golpe se alarga
  tiempo('enfria', { pal: 'bermellon', hold: 5, que: 'Verbo: la palabra pierde un escalón de peso y baja con cada golpe, de «caliente» a «frío» en un hilo; las pausas se alargan', a: 'tu lead a las', b: ['caliente', 'tibio', 'frío'], c: ['9:00', '9:40', '11:15', '15:30', '22:00'] }, (g, t, p) => {
    const T = [0, 0.7, 1.4, 2.35, 3.5], i = cuantos(t, T) - 1, k = i ? va(t, T[i], 0.2) : 1, W = [900, 740, 560, 380, 200], A = [116, 106, 98, 88, 75], s = p.b[min(p.b.length - 1, [0, 0, 1, 1, 2][i])] ?? '', q = max(0, i - 1)
    chica(g, `${p.a} ${p.c[i] ?? ''}`, 62, 350, { s: 128 })
    const st = { ...ajusta(s, { s: [380, 380, 470, 470, 620][i], w: W[i], an: A[i], ls: -0.03 }, 950), w: mix(W[q], W[i], k) }; pon(g, s, 62, mix(760 + q * 175, 760 + i * 175, k), st)
  })

  // las esperas llenan el cuadro entero; la respuesta solo consigue una rendija
  tiempo('suma-esperas', { pal: 'vino', hold: 4.8, que: 'Prensa: tres esperas se apilan hasta llenar el cuadro y la respuesta se queda con una rendija en el medio', a: ['40 min', '3 horas', 'un finde'], b: 'tu respuesta' }, (g, t, p) => {
    const n = p.a.length, P = p.a.map((_, i) => 1.9 ** i), tot = P.reduce((a, b) => a + b, 0), libre = 1840 - 8 * (n - 1), k = va(t, 3, 0.3), r = (92 + 46 * sin(PI * cl((t - 3.35) / 0.3)) + 46 * sin(PI * cl((t - 3.8) / 0.3))) * k; let y = 40
    p.a.forEach((s, i) => { if (i === n - 1 && r > 1) { fila(g, p.b, 40, 1040, y, r); y += r + 8 * k } const h = P[i] / tot * libre - (i === n - 1 ? r + 8 * k : 0); fila(g, s, 40, 1040, y, h * (i ? imprenta(t, i * 0.9, 0.3) : 1)); y += h + 8 })
  })

  // la respuesta le saca la palabra de la boca: «jueves» todavía se está preguntando cuando ya se está confirmando
  pecho('adelanta', { hold: 3.6, que: 'Voz: «jueves» arranca fina, como pregunta, y antes de terminar ya engorda como respuesta; el signo de cierre nunca llega', a: '¿tenés lugar el', b: 'jueves', c: '17:00' }, (g, t, p) => {
    const M = g.P.ac, z = cajaDe(p.b, 0, 0, { s: 232, an: 880 }).st, T = [0.05, 0.25, 0.6], ch = ajusta(p.a, est('bajito', { s: 132, w: 330 }), 880); let x = 90
    p.a.split(' ').forEach((w, i) => { if (ya(t, T[i] ?? T[2])) pon(g, w, x, 1108, ch, { c: M }); x += largoT(w + ' ', ch) })
    letras(g, p.b, 90, 1328 - z.s * 0.35, z, i => { const k = va(t, 1.22 + i * 0.05, 0.2); return { o: ya(t, 0.9 + i * 0.09) ? 1 : 0, w: mix(330, 880, k), an: mix(92, z.an, k), c: k > 0.4 ? g.P.tx : M } }, { a: 'i' })
    if (ya(t, 1.62)) { const k = pr(t, 1.62, 0.3, 'expo'), st = { ...z, s: 232, an: mix(75, 125, k) }; pon(g, p.c, 990 - largoT(p.c, st) + 420 * (1 - k), 1528, st) }
  })

  // un péndulo de dos sílabas: el peso va y viene cada vez más lento hasta que no va más
  tiempo('tictac', { pal: 'tiza', hold: 5, que: 'Verbo: «es» y «pera» se turnan el peso como un péndulo que se frena, hasta que quedan las dos iguales', a: ['es', 'pera'] }, (g, t, p) => {
    const T = [0, 0.4, 0.8, 1.2, 1.6, 2.05, 2.6, 3.3, 4.1], j = cuantos(t, T) - 1, k = j ? va(t, T[j], j > 5 ? 0.34 : 0.2) : 1, peso = (i, b) => b === T.length - 1 ? 0.42 : b % 2 === i ? 1 : 0
    ;[[62, 850, 760, 'i'], [1018, 1420, 480, 'd']].forEach(([x, b, s, a], i) => { const e = mix(peso(i, max(0, j - 1)), peso(i, j), k), T = p.a[i] ?? '', tope = ajusta(T, { s, w: 880, an: 125, ls: -0.03 }, 950), st = { ...tope, w: mix(200, 880, e), an: mix(75, tope.an, e) }; pon(g, T, a === 'd' ? x - largoT(T, st) : x, b, st) })
  })

  // los días pasan aunque no se escriba; cada vuelta cae en el mismo sitio, con menos ruido
  tiempo('insiste', { pal: 'tiza', hold: 5.4, que: 'Verbo: los días corren y «volvés» cae en el mismo lugar el 1, el 3 y el 7, cada vez más tranquila', a: 'si no|contesta,', b: 'volvés', c: 'día', d: ['1', '3', '7'] }, (g, t, p) => {
    const V = p.d.map(s => parseInt(s) || 1), S = []; let a = 0.55; for (let d = 1; d <= V[V.length - 1]; d++) { S.push(a); a += V.includes(d) ? 0.85 : 0.34 }
    escalon(g, 62, 270, p.a, { a: 'i', arriba: true, s2: 200, sg: 'borde', aire: 24, tt: [0, 0, 0.2] }); const d = cuantos(t, S); if (!d) return
    const j = V.indexOf(d), u = t - S[d - 1]; pon(g, `${p.c} ${d}`, 62, 1460, { s: 200, w: 300, an: 100, ls: -0.035 }); if (j < 0) return
    const st = { ...cajaDe(p.b, 0, 0, { s: 420, an: 950 }).st, w: [880, 640, 450][j] ?? 450 }, k = pr(u, 0, [0.14, 0.3, 0.6][j] ?? 0.6, 'out'); pon(g, p.b, 62, 1190 - [330, 170, 70][min(j, 2)] * (1 - k), st)
  })

  // la frase se leyó sin ella; aparece arriba de todo, baja hasta su hueco y las otras ya se están yendo
  tiempo('atrasada', { pal: 'tiza', hold: 4.9, que: 'Escalón: a la frase le falta una palabra; «llegó» aparece tarde, baja hasta su hueco y la frase se va sin ella', a: 'tu|respuesta|#llegó|cuando ya|compró' }, (g, t, p) => {
    const Q = sitio(p.a, 62, 1540, { a: 'i', an: 950, s: 330, s2: 205, sg: 'borde', abajo: true, aire: 22 }), m = max(0, Q.findIndex(q => q.st.w > 800)), z = Q[m], T = [0, 0.14, 0, 0.6, 0.72, 0.9], fuera = pr(t, 3.5, 0.45, 'in2')
    Q.forEach((q, i) => i !== m && dice(g, { ...q, b: q.b + (i < m ? -1500 : 1100) * fuera }, T[i])); if (!ya(t, 1.45)) return
    const k = va(t, 2.35, 0.42); dice(g, { ...z, x: mix(1018 - z.w, z.x, k), b: mix(Q[0].b - 250, z.b, k) }, 1.45, { filo: k > 0 && k < 1 ? 34 : 0 })
  })

  // cuanto más tarde, menos ganas: el nombre pierde peso y después de la medianoche no queda nadie
  pecho('turno', { hold: 5.2, que: 'Relevo: la hora avanza y cambia quién atiende, cada vez con menos peso; de madrugada el hueco queda vacío', a: 'atiende', b: ['Bruno', 'Agus', 'el contestador', ''], c: ['18:40', '20:15', '21:30', '23:50', '02:10', '04:35'] }, (g, t, p) => {
    const T = [0, 1.1, 2.1, 3.1, 3.7, 4.2], i = cuantos(t, T) - 1, s = p.b[i] ?? '', w = [880, 560, 270][min(i, 2)], sh = { s: 128, w: 450, an: 100, ls: 0 }, h = p.c[min(i, p.c.length - 1)] ?? ''
    chica(g, p.a, 90, 1160, { s: 128 }); pon(g, h, 990 - largoT(h, sh), 1205, sh); if (!s) return
    const st = ajusta(s, { s: 300, w, an: mix(125, 90, min(i, 2) / 2), ls: -0.03 }, 900); pon(g, s, 90, 1450, i ? { ...st, w: mix(200, w, va(t, T[i], 0.16 + i * 0.12)) } : st)
  })

  // las dos crecen a la vez y ninguna sabe de la otra hasta que chocan
  tiempo('simultaneo', { pal: 'manteca', hold: 4.2, que: 'Prensa: «dormís» crece desde arriba y «preguntan» desde abajo al mismo tiempo; chocan en el medio y gana la de abajo', a: 'dormís', b: 'preguntan' }, (g, t, p) => {
    tintas(g, 1.7, { destello: true }); const k = pr(t, 0.6, 1.1, 'in'), golpe = 60 * sin(PI * cl((t - 1.7) / 0.22)), e = va(t, 2.5, 0.5), A = mix(260, 916, k) - golpe - 280 * e, B = mix(260, 916, k) - golpe + 280 * e
    fila(g, p.a, 40, 1040, 40, A); fila(g, p.b, 40, 1040, 1880 - B, B)
  })

  // solo entran cuatro palabras en la memoria: cada una que se dice se come a la más vieja
  pecho('olvido', { hold: 4.6, que: 'Voz: cada palabra que se dice borra a la primera que quedaba en pie; el renglón avanza y se come su propio comienzo', a: 'el lunes dijo sí,|el jueves no|se #acordaba' }, (g, t, p) => {
    const Q = sitio(p.a, 90, 1300, { a: 'i', an: 900, s: 200, s2: 124, sg: 'borde', aire: 24 }), T = [0.1, 0.24, 0.55, 0.8, 1.35, 1.5, 1.95, 2.4, 2.6], n = Q.length, en = i => T[i] ?? 2.6 + (i - 8) * 0.28
    Q.forEach((q, i) => { const k = i < n - 1 ? pr(t, en(i + 4), 0.2, 'io5') : 0; if (k < 1) g.recorta(c => c.rect(q.x + (q.w + 8) * k - (k ? 0 : 20), 0, 2000, 1920), () => dice(g, q, en(i))) })
  })
}
