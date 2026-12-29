// 14 · Dos cosas enfrentadas: dos ideas a la vez y un mecanismo que muestra la diferencia entre ellas (lugar, peso, velocidad o tinta)
{ const { pieza, familia, armado, cajaDe, letras, prensa, fila, cinta, acostado, sangra, pisa, enCapa, est, ajusta, largoT, pon, cae, alReves, bz, ya, pr, mix, cl } = V9, { sin, PI, min, max } = Math
  familia('versus', 'Dos cosas enfrentadas', 'Dos ideas a la vez y un mecanismo que muestra la diferencia: lugar, peso, velocidad o tinta')

  // ── lo común del archivo ──
  const IZ = 60, AN = 960, CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CRECE(cl((t - t0) / d))
  const versus = (n, def, fn) => pieza('t-versus-' + n, 'versus', def, fn)
  // la frase armada por el kit, sin dibujarla: cada palabra con su sitio { T, i renglón, x, b línea, w, st }. `y` = centro; con arriba o abajo, ese borde
  const sitio = (s, x, y, o = {}) => { const B = armado(s, o), X = o.a === 'i' ? x : o.a === 'd' ? x - B.w : x - B.w / 2, Y = y - (o.arriba ? B.y0 : o.abajo ? B.y1 : (B.y0 + B.y1) / 2); return B.fs.flatMap(f => f.ws.map(q => ({ T: q.T, i: f.i, x: X + q.x, b: Y + f.y, w: q.w, st: q.st, der: f.der }))) }
  const letraEntre = (a, b, k) => { const st = { ...a }; for (const c of ['s', 'w', 'an', 'ls']) st[c] = mix(a[c], b[c], k); return st }
  const entre = (a, b, k) => ({ ...a, x: mix(a.x, b.x, k), b: mix(a.b, b.b, k), w: mix(a.w, b.w, k), st: letraEntre(a.st, b.st, k) })
  // la dibuja: entra por corte en t0 y suelta el grosor 3 fotogramas después
  const dice = (g, q, t0 = 0, o = {}) => { if (!ya(g.t, t0)) return; const k = q.st.w > 600 ? pr(g.t, t0 + 0.05, 0.16, 'expo') : 1, st = k < 1 ? { ...q.st, w: mix(480, q.st.w, k), an: mix(min(q.st.an, 95), q.st.an, k) } : q.st, x = q.x + (q.der ? q.w - largoT(q.T, st) : 0); if (o.filo) pon(g, q.T, x, q.b, st, { c: g.P.bg, tr: o.filo }); pon(g, q.T, x, q.b, st, o) }
  // sobre el plano: sombra ancha y baja, que en la remera no se ve y en un fondo claro sostiene la letra blanca
  const plano = (n, def, fn) => versus(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })

  // ocho franjas mezcladas; cada tinta se junta de su lado y recién ahí se leen las dos frases
  versus('parte', { pal: 'manteca', hold: 4.2, que: 'Ocho franjas mezcladas de dos tintas; cada tinta migra a su mitad y aparecen dos frases enteras', a: ['sumar|#gente', 'sumar|#orden'] }, (g, t, p) => {
    const DE = [[2, 7, 0, 5], [4, 1, 6, 3]], TURNO = [[3, 5, 0, 4], [2, 1, 6, 7]], P = [g.P, alReves(g.P)], F = p.a.map((s, h) => sitio(s, IZ, h ? 1270 : 590, { a: 'i', an: AN, s: 400, s2: 215, justo: true, alto: 620 }))
    if (t > 2) return F.forEach((f, h) => cinta(g, h * 968, h * 960 + 968, P[h], () => f.forEach(q => pon(g, q.T, q.x, q.b, q.st)))) // ya juntas: sin costuras entre franjas
    for (let i = 0; i < 4; i++) for (let h = 0; h < 2; h++) { const y1 = h * 960 + i * 240, y = mix(DE[h][i] * 240, y1, pr(t, 0.8 + TURNO[h][i] * 0.09, 0.5, 'io5'))
      cinta(g, y, y + 248, P[h], () => g.en(0, y - y1, {}, () => F[h].forEach(q => pon(g, q.T, q.x, q.b, q.st)))) }
  })

  // se pelean la altura, cada vez por menos, hasta que uno se planta
  versus('tironeo', { pal: 'tiza', hold: 3.8, que: 'Prensa: dos renglones se disputan la altura, cada vez por menos, hasta que uno se queda con cuatro quintos', a: ['apuro', 'sistema'] }, (g, t, p) => {
    prensa(g, p.a, { tt: [0, 0.65, 1.15, 1.55, 1.85, 2.4], altos: [[4, 1], [3, 7], [62, 38], [44, 56], [53, 47], [1, 4]] })
  })

  // las dos paradas sobre la línea que divide el cuadro: cuando la línea se corre, una crece y la otra se aplasta contra su borde
  const lomo = (T, L, alto) => { let an = 75; const z = an => L / largoT(T, est('fuerte', { s: 1, an })); while (an < 125 && 0.74 * z(an) > alto) an += 2.5; const st = est('fuerte', { s: z(an), an }); return { ...st, sy: alto / (0.74 * st.s) } }
  versus('costados', { pal: 'vino', hold: 4, que: 'El cuadro partido a lo alto, una palabra acostada de cada lado; la línea se corre y una aplasta a la otra', a: ['atender', 'vender'] }, (g, t, p) => {
    const d = mix(540, 800, pr(t, 1.5, 0.5, 'io5')), L = 1370, k = pr(t, -0.12, 0.5, 'out5'), va = (T, x, an) => pon(g, T, x - 1900 * (1 - k), an - 48, lomo(T, L, an - 48 - 62))
    acostado(g, () => va(p.a[0], 320, d)); const P = g.P; g.P = alReves(P); g.rect(d, 0, 1080 - d, 1920, 0, g.P.bg); acostado(g, () => va(p.a[1], 230, 1080 - d), { lado: -1 }); g.P = P
  })

  // las dos arrancan juntas: la angosta terminó cuando la ancha va por la primera palabra
  versus('carrera', { pal: 'bermellon', hold: 4.6, que: 'Dos frases arrancan juntas a distinta velocidad: la angosta ya terminó y la ancha todavía va por la primera palabra', a: '>contesta_en|>tres_minutos', b: '#contesta|#en_tres|#horas' }, (g, t, p) => {
    sitio(p.a, IZ, 270, { a: 'i', an: AN, s: 215, justo: true, arriba: true }).forEach((q, i) => dice(g, q, i * 0.11))
    let n = 0; const B = sitio(p.b, IZ, 1500, { a: 'i', an: AN, s: 290, justo: true, abajo: true }), N = B.reduce((a, q) => a + [...q.T].length, 0)
    B.forEach(q => { const n0 = n; n += [...q.T].length; letras(g, q.T, q.x, q.b - 0.35 * q.st.s, q.st, i => { const u = t - (n0 + i) * 3 / N, k = pr(u, 0, 0.42, 'sua'); return { o: ya(u) ? 1 : 0, w: mix(260, q.st.w, k), an: mix(75, q.st.an, k) } }, { a: 'i', fija: true }) })
  })

  // las mismas dos palabras: arrastradas y sin ganas, y después dichas por alguien que está ahí
  plano('dosvoces', { hold: 4.2, que: 'La misma frase dos veces, primero fina y arrastrada, después gruesa y corta: cambia quién la dice', a: 'hola, contame' }, (g, t, p) => {
    const st = ajusta(p.a, est('bajito', { s: 170, w: 270 }), 690), k = va(t, 2.05, 0.3)
    letras(g, p.a, 95, mix(1290, 1112, k), { ...st, s: st.s * mix(1, 0.86, k) }, i => { const u = t - 0.1 - i * 0.1; return { o: ya(u) ? 1 : 0, aire: 0.06 + 0.3 * (1 - pr(u, 0, 0.7, 'sua')), dy: 0.12 * (1 - pr(u, 0, 0.5)) } }, { a: 'i', c: g.P.ac })
    sitio(p.a.split(' ').map(w => '#' + w).join('|'), 95, 1500, { a: 'i', an: 890, s: 250, alto: 285, sg: 'borde', abajo: true }).forEach((q, i) => dice(g, q, 2.15 + i * 0.22))
  })

  // de un lado se suma y cada uno queda más finito; del otro hay uno solo y no se mueve
  versus('multiplica', { pal: 'tiza', hold: 4, que: 'Prensa: una palabra se multiplica en renglones cada vez más finos; la otra es una sola y no cambia de tamaño', a: 'persona', b: 'proceso' }, (g, t, p) => {
    const tt = [0, 0.7, 1.15, 1.5, 1.78, 2.02, 2.24]; prensa(g, tt.map(() => p.a), { tt, y1: 1030, gana: 1 }); fila(g, p.b, 40, 1040, 1110, 770)
  })

  // se turnan por corte hasta que el ojo ya no las separa (nunca más de 3 idas y vueltas por segundo)
  versus('alterna', { pal: 'pino', hold: 4.2, que: 'Prensa: dos cuadros completos se turnan por corte, cada vez más rápido, hasta que uno se queda', a: ['an|tes', 'aho|ra'] }, (g, t, p) => {
    let j = 0, q = 0; for (const d of [0.8, 0.6, 0.42, 0.3, 0.22, 0.17, 0.17, 0.17, 0.17]) { q += d; if (ya(t, q)) j++ } if (j % 2) { g.P = alReves(g.P); g.fondo() }
    prensa(g, p.a[j % 2], { tt: [0, 0, 3.02], altos: [[1, 1], [1, 1], [1, 2.6]].map(a => j < 9 ? [1, 1] : a) })
  })

  // una sobre la cabeza y otra en el pecho: la que se nombra gana alto y la otra lo pierde
  plano('dosfranjas', { hold: 4.8, que: 'Una franja sobre la cabeza y otra en el pecho; la que se nombra gana alto y la otra se achica', a: 'lo que|publicás', b: 'lo que|contestás' }, (g, t, p) => {
    const abre = pr(t, 0.05, 0.35), a = va(t, 0.95, 0.34) * (1 - va(t, 2.45, 0.34)), b = va(t, 2.45, 0.34), chica = est('paso', { s: 84, w: 500 })
    const franja = (s, pal, cy, al, k, dos) => cinta(g, cy - al * abre / 2, cy + al * abre / 2, pal, () => { const [x, y = ''] = s.split('|'), wx = largoT(x, chica) + 24, gr = ajusta(y, est('fuerte', { s: dos ? 300 : 210 }), dos ? AN : AN - wx), st = letraEntre(chica, gr, k), h = dos ? k * (0.4 * gr.s + 32) : 0; pon(g, x, IZ, cy + 30 - h, chica); pon(g, y, mix(IZ + wx, dos ? IZ : IZ + wx, k), cy + mix(30, dos ? 0.35 * gr.s + 38 : 0.33 * gr.s, k), st) })
    franja(p.a, 'manteca', 226, mix(112, 200, a) - 8 * b, a); franja(p.b, 'manteca-n', 1295, mix(132, 400, b) - 22 * a, b, true)
  })

  // el subibaja: seis cosas livianas de un lado; cae una sola del otro y las levanta hasta el techo
  versus('muchasuna', { pal: 'manteca', hold: 4.8, que: 'Una columna de cosas finas trepa por la izquierda; cae una sola palabra a la derecha y las levanta a todas', a: ['turnos', 'audios', 'excusas', 'reemplazos', 'retos', 'planillas'], b: '#cri|#terio' }, (g, t, p) => {
    const st = est('bajito', { s: 128 }), t1 = 2.55, sube = pr(t, t1 - 0.03, 0.5, 'out5'), y0 = 1500, paso = min(128, 760 / p.a.length)
    p.a.forEach((s, i) => ya(t, i * 0.3) && pon(g, s, IZ, y0 - i * paso - 495 * sube, ajusta(s, st, 700)))
    if (t > t1 - 0.3) g.en(0, -1500 * (1 - pr(t, t1 - 0.3, 0.3, 'in2')), {}, () => { const Q = sitio(p.b, 1020, 1530, { a: 'd', an: 860, s: 370, sg: [1, 1], abajo: true, aire: 14 }); if (sube < 1) Q.forEach(q => pon(g, q.T, q.x, q.b, q.st, { c: g.P.bg, tr: 44 })); Q.forEach(q => pon(g, q.T, q.x, q.b, q.st)) })
  })

  // parecían la misma mancha
  versus('superpone', { pal: 'tiza', hold: 3.6, que: 'Las dos palabras caen en el mismo lugar, una encima de la otra; se separan y recién ahí se ve que eran dos', a: ['ocupado', 'activo'] }, (g, t, p) => {
    const k = pr(t, 1.25, 0.6, 'io5'), una = (i, y) => { const c = cajaDe(p.a[i], 540, 930, { s: 420, an: AN }), t0 = i * 0.14; if (ya(t, t0)) sangra(g, () => g.en(540, mix(930, y, k), { s: cae(t, t0, 1.5) }, () => pon(g, c.T, c.x0 - 540, 0.35 * c.st.s, c.st))) }
    pisa(g, () => una(0, 480), () => una(1, 1330))
  })

  // la palabra enorme se abre entre dos letras y en el hueco vive la que importa
  versus('adentro', { pal: 'manteca', hold: 3.4, que: 'Una palabra acostada llena el cuadro; se abre entre dos letras y adentro, chica y quieta, está la que importa', a: 'alca|nce', b: 'charla' }, (g, t, p) => {
    const [a, b = ''] = p.a.split('|'), h = 350 * va(t, 1, 0.45), st = est('apurada'), parte = largoT(a, st) / (largoT(a, st) + largoT(b, st)), x = 60 + (1800 - h) * parte, fin = 1920 - 60 - 1450 * parte - 175, c = cajaDe(p.b, 540, fin, { s: 330, an: AN })
    acostado(g, () => { fila(g, a, 60, x - 5, 40, 1000); fila(g, b, x + h + 5, 1860, 40, 1000) })
    if (h > 2) g.recorta(q => q.rect(0, 1920 - x - h, 1080, h), () => pon(g, c.T, c.x0, c.base, c.st))
  })

  // el peso es uno solo: cuando lo tiene una, la otra queda en un hilo
  plano('turnos', { hold: 4.4, que: 'Una palabra acostada a cada lado de la cabeza; el peso cruza de una a la otra cada vez que cambia el tema', a: 'ellos', b: 'vos' }, (g, t, p) => {
    const k = va(t, 1.1, 0.26) - va(t, 2.1, 0.26) + va(t, 3.05, 0.26), fina = est('bajito', { s: 165 }), gorda = est('fuerte', { s: 262 }), lado = (T, q, base, lado) => acostado(g, () => { const st = letraEntre(fina, ajusta(T, gorda, 860), q); pon(g, T, (lado > 0 ? 1920 - 700 : 700) - largoT(T, st) / 2, base, st) }, { lado })
    lado(p.a, 1 - k, 236, 1); lado(p.b, k, 204, -1)
  })

  // lo que coincide pasa rápido y en fina; engordan solo las palabras que hacen la diferencia
  plano('gemelas', { hold: 5, que: 'Dos subtítulos casi iguales, uno debajo del otro; lo que coincide queda fino y solo las palabras distintas engordan', a: ['#tu #setter ~anota|#a #veces', '#la #app ~anota|#siempre'] }, (g, t, p) => {
    p.a.forEach((s, j) => { const y = [1162, 1432][j], o = { a: 'i', an: 890, s: 160, s2: 130, sg: 'borde', aire: 22, alto: 236, voces: { fuerte: { an: 95 }, bajito: { w: 380 } } }, A = sitio(s.replace(/#/g, '~'), 95, y, o), B = sitio(s, 95, y, o), R = s.split('|').flatMap((l, i) => l.split(/\s+/).map(() => i))
      A.forEach((q, i) => dice(g, entre(q, B[i], va(t, [2.05, 2.75][R[i]], 0.26)), j * 0.95 + 0.1 + i * 0.08, { c: j && s.split(/[|\s]+/)[i][0] === '#' && ya(t, [2.05, 2.75][R[i]]) ? g.P.ac : g.P.tx })) })
  })

  // seis renglones, dos frases: habla una y la otra queda en un hilo
  versus('entrelazadas', { pal: 'bermellon', hold: 5, que: 'Seis renglones mezclan dos frases; se afinan unos y se lee una, se afinan los otros y se lee la otra', a: ['querés', 'te pasás', 'vender', 'el día', 'sin perseguir', 'persiguiendo'] }, (g, t, p) => {
    const par = va(t, 0.85, 0.35), cruza = va(t, 2.75, 0.4), gorda = est('fuerte', { s: 222, an: 88 }), hilo = est('bajito', { s: 222, w: 200, an: 88 })
    p.a.forEach((T, i) => { const st = letraEntre(ajusta(T, gorda, 900), ajusta(T, hilo, 900), i % 2 ? par * (1 - cruza) : cruza); if (ya(t, i * 0.07)) pon(g, T, i % 2 ? 1020 - largoT(T, st) : IZ, 455 + i * 206, st) })
  })

  // la línea baja a golpes: lo que queda de su lado se endereza y cambia de tinta
  versus('avanza', { pal: 'tiza', hold: 4.6, que: 'La línea que divide el cuadro baja renglón por renglón; lo que pasa de su lado se endereza y cambia de tinta', a: 'orden', b: ['chats', 'pagos', 'turnos'], c: 'caos' }, (g, t, p) => {
    const n = p.b.length, T = i => 0.9 + i * 0.55, Y = i => 560 + i * 215, tf = T(n) + 0.15, k = va(t, tf, 0.3); let L = Y(0) - 18; for (let i = 0; i < n; i++) L = mix(L, Y(i + 1) - 18, va(t, T(i), 0.24)); L = mix(L, 1500, k)
    const torcida = (T, x, base, st, d, s) => letras(g, T, x, base - 0.35 * st.s, st, i => ({ r: d * (i % 2 ? 1 : -1) * (0.12 + 0.24 * V9.rnd(i, s)), dy: d * (V9.rnd(i, s + 3) - 0.5) * 0.24 }), { a: 'i', fija: true }), z = 1500 - Y(n)
    const todo = () => { const o = cajaDe(p.a, IZ, 0, { a: 'i', s: 400, an: AN }); pon(g, o.T, IZ, 480, o.st); p.b.forEach((s, i) => { const d = 1 - va(t, T(i) + 0.08, 0.3); torcida(s, IZ + d * [330, 120, 240][i % 3], Y(i) + 162, ajusta(s, est('fuerte', { s: 215, an: 100 }), 620), d, i + 2) })
      g.en(0, mix(Y(n) + z * 0.86, 1690, k), { sy: mix(1, 0.52, k) }, () => torcida(p.c, IZ, 0, ajusta(p.c, est('fuerte', { s: 380 }), 900), 0.8, 11)) }
    g.recorta(q => q.rect(0, L, 1080, 1920), todo); cinta(g, -10, L, alReves(g.P), todo)
  })

  // la que llegó primero frena, espera y se va quedando sin voz
  plano('encuentro', { hold: 4.6, que: 'Dos franjas cruzan el pecho desde bordes opuestos; la rápida llega, espera y pierde la voz mientras la otra recién termina de entrar', a: 'el lead ya preguntó', b: 'tu setter recién lee' }, (g, t, p) => {
    const f = 1080 * pr(t, 0.1, 0.4, 'out5'), s = 1080 * (1 - pr(t, 0.35, 2.75, 'lin')), st = T => ajusta(T, est('fuerte', { s: 200 }), AN), A = st(p.a), B = st(p.b), frio = pr(t, 0.9, 2.2, 'lin')
    g.recorta(q => q.rect(0, 1100, f, 196), () => cinta(g, 1100, 1296, 'manteca', () => pon(g, p.a, f - 1020, 1198 + 0.3 * A.s, { ...A, w: mix(880, 230, frio) })))
    g.recorta(q => q.rect(s, 1304, 1080, 196), () => cinta(g, 1304, 1500, 'manteca-n', () => pon(g, p.b, s + IZ, 1402 + 0.3 * B.s, B)))
  })

  // una es columna y la otra es piso; se pasan la forma letra por letra
  versus('cajas', { pal: 'vino', hold: 4.4, que: 'Una palabra es una columna y la otra un piso ancho; se pasan la forma letra por letra', a: 'volumen', b: 'control' }, (g, t, p) => {
    const [A, B] = [p.a, p.b].map(s => [...s]), columna = (L, x) => L.map((_, i) => [x, 40 + i * 1385 / L.length, 450, 1385 / L.length - 10]), piso = L => { const w = L.map(ch => largoT(ch, est('fuerte')) + 6), S = w.reduce((a, b) => a + b, 0); let x = 40; return w.map(v => { const r = [x, 1435, v / S * 1000 - 8, 445]; x += v / S * 1000; return r }) }
    // en el viaje cada letra se achata hasta ser una raya: así se cruzan sin amontonarse y se abren al llegar
    const va = (L, de, a, t0) => L.forEach((ch, i) => { const k = pr(t, t0 + (L.length - 1 - i) * 0.07, 0.5, 'io5'), m = 1 - 0.86 * sin(PI * k) ** 0.7, [x, y, w, h] = de[i].map((v, j) => mix(v, a[i][j], k)); fila(g, ch, x, x + w, y + h * (1 - m) / 2, h * m) })
    va(B, piso(B), columna(B, 590), 1); va(A, columna(A, 40), piso(A), 1.5)
  })

  // las palabras son las mismas: cambia cuál va primero
  plano('pisos', { hold: 4.2, que: 'La frase de abajo sube al primer lugar y la otra se aplasta para dejarla pasar y cae al segundo', a: ['conseguir leads', 'contestar leads'], b: ['1', '2'] }, (g, t, p) => {
    const k = pr(t, 1.55, 0.55, 'io5'), Y = [1235, 1440], x = 210, m = sin(PI * k), st = T => [ajusta(T, est('fuerte', { s: 210 }), 805), ajusta(T, est('bajito', { s: 122, w: 330 }), 805)]
    p.b.forEach((s, i) => pon(g, s, 95, Y[i], est('paso', { s: 122 })))
    p.a.forEach((T, i) => { const [a, b] = st(T), q = letraEntre(a, b, i ? 1 - k : k), y = mix(Y[i], Y[1 - i], k); if (ya(t, i * 0.35)) g.en(x, y - (i ? 0 : 30 * m), { sy: i ? 1 : 1 - 0.8 * m }, () => pon(g, T, 0, 0, q, { c: i && k > 0.5 ? g.P.ac : g.P.tx })) })
  })

  // entre las dos no había nada; la espera entra como una cuña y las echa del cuadro
  versus('cuna', { pal: 'tiza', hold: 4.6, que: 'Una franja fina entra entre dos renglones que se tocaban y los separa a golpes hasta sacarlos medio afuera', a: 'tu contenido', b: '#3|#horas|de espera', c: 'tu venta' }, (g, t, p) => {
    const h = [[0.85, 40], [1.4, 170], [1.95, 520], [2.6, 1390]].reduce((a, [q, v]) => mix(a, v, va(t, q, 0.22)), 0), y = 930, al = 400
    fila(g, p.a, 40, 1040, y - h / 2 - al - 5, al); fila(g, p.c, 40, 1040, y + h / 2 + 5, al)
    cinta(g, y - h / 2, y + h / 2, alReves(g.P), () => { const Q = sitio(p.b, 0, 0, { an: AN, s: 420, s2: 215, justo: true, alto: 1200 }), s = min(1, (h - 90) / 1210); if (h > 250) g.en(540, y, { s }, () => Q.forEach(q => pon(g, q.T, q.x, q.b, q.st))) })
  })

  // dos bloques iguales; a uno se le van cayendo los renglones y al otro no le pasa nada
  versus('restan', { pal: 'pino', hold: 5, que: 'Dos bloques del mismo tamaño; al de la izquierda se le caen los renglones y al otro no le pasa nada', a: ['Nico', 'Sofi', 'Mati', 'Agus'], b: '#mé|#to|#do' }, (g, t, p) => {
    const B = sitio(p.b, 560, 900, { a: 'i', an: 460, s: 330, justo: true }), n = p.a.length, y0 = B[0].b - 0.74 * B[0].st.s, y1 = B[B.length - 1].b, lh = (y1 - y0) / n; B.forEach(q => pon(g, q.T, q.x, q.b, q.st))
    p.a.forEach((T, i) => { const st = ajusta(T, est('fuerte', { s: lh * 1.22 }), 440), u = max(0, t - 1.2 - (n - 1 - i) * 0.65 + 0.05 * (n - 1 - i) ** 2 * 0.67), w = largoT(T, st), l = i % 2 ? 1 : -1; if (u < 1.2) g.en(IZ + w / 2, y0 + (i + 1) * lh - 0.02 * lh + 3400 * u * u, { r: 1e-9 + l * 1.1 * u }, () => pon(g, T, -w / 2, 0, st)) })
  })
}
