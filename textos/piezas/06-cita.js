{ const { pieza, familia, escalon, palabra, cajaDe, letras, verbo, prensa, fila, partida, cinta, cita, armado, est, ajusta, largoT, parte, pon, renglones, sangra, enCapa, imprenta, ya, pr, mix, cl, rnd } = V9, { PI, max, min } = Math
  familia('cita', 'Muletillas y frases hechas', 'Lo que se repite todos los días, del lead, del setter y de la persona, tratado como cita: el movimiento muestra lo que la frase quiere decir')

  // sobre el plano: sombra ancha y baja, la misma de las otras familias; en la remera no se ve y en un fondo claro sostiene la letra
  const pecho = (n, def, fn) => pieza(n, 'cita', { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })

  // la frase del otro, fina y entre comillas; se repite una parte, sin comillas y gruesa
  pecho('t-cita-colgada', { hold: 3.6, que: 'Voz: la cita entra fina con comillas; se repite solo «cualquier cosa», gruesa y sin comillas', a: 'cualquier cosa te escribo', b: 'cualquier_cosa' }, (g, t, p) => {
    const s = [118, 104, 92, 80].find(s => parte(p.a, est('bajito', { s, w: 400 }), 800).length < 3) ?? 70 // dos renglones como mucho
    cita(g, 130, 1180, p.a, { s, an: 800, w: 400, tt: [0.1, 0.38, 0.72, 0.84] })
    palabra(g, p.b, 540, 1412, { s: 215, an: 940, t0: 1.9 })
  })

  // la copia sale de la línea de la original, baja un renglón y quedan dos iguales
  pieza('t-cita-clon', 'cita', { pal: 'tiza', hold: 4.2, que: 'Escalón: «clon» se desdobla; una copia idéntica sale de abajo y baja un renglón', a: 'prefiero mil veces|un', b: 'clon', c: 'que hable como yo' }, (g, t, p) => {
    escalon(g, 60, 370, p.a, { a: 'i', an: 960, s2: 112, sg: 'borde', aire: 30, tt: [0, 0.3, 0.45, 0.8] })
    const o = { a: 'i', s: 460, an: 960 }, c = cajaDe(p.b, 60, 740, o), k = pr(t, 1.7, 0.55, 'io5'); palabra(g, p.b, 60, 740, { ...o, t0: 0.95 })
    if (k > 0) g.recorta(q => q.rect(0, c.base + 10, 1080, 900), () => palabra(g, p.b, 60, 740 + c.st.s * 0.84 * k, { ...o, seca: true }))
    escalon(g, 60, 1440, p.c, { a: 'i', an: 960, s2: 112, tt: [2.6, 2.75, 3, 3.2] })
  })

  // letras torcidas, cada una a su altura, que se enderezan una por una
  pieza('t-cita-simple', 'cita', { pal: 'pino', hold: 3.4, que: 'Verbo: las letras de «simple» están torcidas y se apoyan una por una en la misma línea', a: 'muy', b: 'simple' }, (g, t, p) => {
    escalon(g, 60, 520, p.a, { a: 'i', s2: 210, tt: [0] })
    letras(g, p.b, 60, 1180, { ...ajusta(p.b, est('fuerte', { s: 420, ls: 0.015 }), 960), ls: -0.03 }, i => { const z = 1 - pr(t, 1 + i * 0.11, 0.26, 'io5'); return { r: z * (i % 2 ? 1 : -1) * (0.14 + 0.12 * rnd(i, 7)), dy: z * (i % 2 ? 0.17 : -0.13), aire: 0.045 * z } }, { a: 'i' })
  })

  // trabada mientras pesa: avanza de a tirones; se afina y lo que falta lo recorre de una pasada
  pieza('t-cita-friccion', 'cita', { pal: 'tiza', hold: 3.8, que: 'Verbo: «fricción» entra a tirones, letra trabada con letra; se afina y el resto lo hace de una pasada', a: 'cero', b: 'fricción' }, (g, t, p) => {
    palabra(g, p.a, 60, 640, { a: 'i', s: 460, an: 960 })
    const fino = ajusta(p.b, est('bajito', { s: 330 }), 960), k = pr(t, 2.15, 0.3, 'sua'), st = { ...fino, w: mix(880, 290, k), an: mix(80, fino.an, k), ls: mix(-0.045, -0.03, k) }, z = 1 - pr(t, 2.25, 0.55, 'io5')
    const X = i => mix(60, [760, 640, 545, 480].reduce((x, q, j) => j ? mix(x, q, pr(t, 0.45 + j * 0.42 + i * 0.03, 0.09, 'out')) : q, 0), z) // cada letra tira de la que sigue
    sangra(g, () => letras(g, p.b, 0, 1130, st, i => ({ dx: X(i) / st.s }), { a: 'i' }))
  })

  // juntas hasta que las puntas se van cada una a su borde; la del medio se queda sin fuerza
  pecho('t-cita-nadaquever', { hold: 3.2, que: 'Verbo: «nada» y «ver» se van a esquinas opuestas del pecho y «que» queda sola en el medio, sin fuerza', a: ['nada', 'que', 'ver'] }, (g, t, p) => {
    const k = pr(t, 1.1, 0.5, 'io5'), z = ajusta(p.a.join(' '), est('apurada', { s: 150 }), 700).s, junta = est('apurada', { s: z }), e = 0.2 * z, w = p.a.map(s => largoT(s, junta)), X = 540 - (w[0] + w[1] + w[2] + 2 * e) / 2
    const lejos = p.a.map((s, i) => i === 1 ? est('bajito', { s: 104, w: 300 }) : ajusta(s, est('fuerte', { s: 236 }), 640)), de = [X, X + w[0] + e, X + w[0] + w[1] + 2 * e], a = [60, 455 - largoT(p.a[1], lejos[1]) / 2, 1020 - largoT(p.a[2], lejos[2])], b = [1262, 1392, 1520]
    p.a.forEach((s, i) => { if (ya(t, [0.08, 0.26, 0.4][i])) pon(g, s, mix(de[i], a[i], k), mix(1352, b[i], k), Object.fromEntries(['s', 'w', 'an', 'ls'].map(c => [c, mix(junta[c], lejos[i][c], k)]))) })
  })

  // la franja se parte en dos vacías y espera a que se nombre cada opción
  pieza('t-cita-opciones', 'cita', { pal: 'plano', hold: 5, sobre: true, que: 'Banda: la franja anuncia dos opciones, se parte en dos vacías y cada una espera su texto', a: ['ahí tenés', '#dos_opciones'], b: 'seguir igual', c: 'cambiar algo' }, (g, t, p) => {
    partida(g, { y: 1290, al: 350, t0: 0.05, parte: 1.55, sep: 34, crece: 24, a: 'i', s: 190, s2: 104, tt: [0.3, 0.45, 0.75], pales: ['manteca', 'bermellon'] }, p.a,
      c => palabra(g, p.b, 60, c.cy - 4, { a: 'i', s: 160, an: 950, t0: 2.4 }), c => palabra(g, p.c, 60, c.cy - 4, { a: 'i', s: 160, an: 950, t0: 3.5 }))
  })

  // cada silencio dura el doble que el anterior
  pieza('t-cita-sabras', 'cita', { pal: 'manteca', hold: 4.2, que: 'Escalón: tres renglones cada vez más abajo y a la derecha, con silencios cada vez más largos', a: 'así que', b: 'vos', c: 'sabrás' }, (g, t, p) => {
    escalon(g, 60, 380, p.a, { a: 'i', s2: 150, tt: [0, 0.3] })
    escalon(g, 480, 800, p.b, { s2: 230, tt: [1.05] })
    palabra(g, p.c, 1020, 1340, { a: 'd', s: 330, an: 960, t0: 2.4 })
  })

  // el arranque se queda; los finales pasan por debajo, colgados de él: el nuevo empuja al anterior
  pecho('t-cita-realidad', { hold: 5, que: 'Voz: «la realidad es que» queda fija y debajo desfilan tres finales, uno por golpe', a: 'la #realidad|es que', b: ['nadie los mide', 'nadie los lee', 'nadie los llama'] }, (g, t, p) => {
    escalon(g, 70, 1185, p.a, { a: 'i', an: 940, s: 190, s2: 104, sg: 'borde', aire: 34, tt: [0.05, 0.2, 0.65, 0.78] })
    const st = p.b.map(s => ajusta(s, est('bajito', { s: 132, w: 400 }), 940)), al = 160, pos = p.b.reduce((a, _, i) => a + pr(t, 1.25 + i * 1.1, 0.24, 'io5'), 0)
    g.recorta(q => q.rect(0, 1338, 1080, al), () => p.b.forEach((s, i) => pon(g, s, 70, 1454 + (pos - 1 - i) * al, st[i], { c: g.P.ac })))
  })

  // el renglón grande está cabeza abajo; se achata sobre su eje y vuelve derecho, sin salir de su caja
  pieza('t-cita-absurdo', 'cita', { pal: 'vino', hold: 3, que: 'Prensa: «absurdo» está cabeza abajo en tres cuartos del cuadro y de un corte se da vuelta', a: 'es', b: 'absurdo' }, (g, t, p) => {
    fila(g, p.a, 40, 1040, 40, 440)
    const u = t - 1.3, k = u < 0 ? 1 : u < 0.07 ? 1 - pr(u, 0, 0.07, 'in2') : pr(u, 0.07, 0.13, 'expo'), h = 1390
    if (k > 0.01) g.en(540, 488 + h / 2, { sy: k, r: u < 0.07 ? PI : 0 }, () => fila(g, p.b, -500, 500, -h / 2, h))
  })

  // una «o» crece sin parar y corre a las demás hasta que chocan con los dos márgenes
  pieza('t-cita-monton', 'cita', { pal: 'tiza', hold: 3.8, que: 'Verbo: una «o» de «montón» engorda sin parar y empuja a las demás contra los márgenes', a: 'hoy entraron|un', b: 'montón' }, (g, t, p) => {
    escalon(g, 60, 400, p.a, { a: 'i', s2: 118, sg: 'borde', aire: 30, tt: [0, 0.18, 0.5] })
    const st = ajusta(p.b, est('apurada', { s: 215, w: 860 }), 700), L = [...p.b], j = max(0, L.findIndex(c => /[oóaáeé]/i.test(c))), w = largoT(p.b, st), wo = largoT(L[j], st), tope = 1 + (956 - w) / wo, k = pr(t, 1, 1.7, 'in2')
    if (ya(t, 0.65)) letras(g, p.b, 540, 1240, st, i => i === j ? { s: mix(1, tope, k), dy: 0.06 * (mix(1, tope, k) - 1) } : {})
  })

  // el último renglón crece siempre a la misma velocidad: el corte lo agarra todavía creciendo
  pieza('t-cita-siempre', 'cita', { pal: 'bermellon', hold: 4.2, que: 'Prensa: «siempre» crece parejo y lento, y nunca frena', a: ['ese', 'después', 'es para'], b: 'siempre' }, (g, t, p, D) => {
    const h = 1390 * max(0, t - 1.3) / (D - 1.3); prensa(g, p.a, { tt: [0, 0.32, 0.8], gana: 1, y1: 1880 - h - (h ? 8 : 0) }); fila(g, p.b, 40, 1040, 1880 - h, h)
  })

  // el tachón aplasta la excusa y de adentro sale la misma, dos veces
  pieza('t-cita-enunrato', 'cita', { pal: 'tiza', hold: 4.6, que: 'Relevo: se tacha «en un rato» y del tachón sale otra vez «en un rato»', a: 'te contesto', b: '#en_un|#rato' }, (g, t, p) => {
    escalon(g, 60, 400, p.a, { a: 'i', an: 960, s2: 150, tt: [0, 0.16] })
    const y = 1010, u = [1.85, 3.25].map(q => t - q).find(v => v > -0.62 && v < 0.2) ?? -9, sy = u < -0.1 || u > 0.18 ? 1 : u < 0 ? max(0.02, -u / 0.1) : max(0.02, pr(u, 0, 0.18, 'expo')) // se aplasta en el tachón y se abre desde ahí
    g.en(0, y, { sy }, () => escalon(g, 60, 0, p.b, { a: 'i', an: 956, s: 400, justo: true, tt: [0.4, 0.62] }))
    if (u > -0.62) { const h = 120 * (1 - pr(u, 0, 0.14)), w = 1000 * pr(u, -0.62, 0.22, 'io5'); if (h > 1) { g.rect(40, y - h / 2 - 22, w, h + 44, 0, g.P.bg); g.rect(40, y - h / 2, w, h, 0, g.P.tx) } }
  })

  // dos columnas y todo el cuadro de por medio: así, suelta, no se lee de corrido; se junta y aparece la frase
  pieza('t-cita-planilla', 'cita', { pal: 'manteca', hold: 4.4, que: 'Escalón: las palabras están repartidas por el cuadro en dos columnas, como celdas; se sueltan, se juntan en una frase y debajo entra «conectalo»', a: 'anotá todo|en la planilla', b: 'conectalo' }, (g, t, p) => {
    const F = renglones(p.a), n = F.flat().length, alto = 1010 / max(1, Math.ceil(n / 2) - 1), S = F.map(l => ajusta(l.map(w => w.T).join(' '), est('paso', { s: 190 }), 950)); let i = 0
    F.forEach((l, f) => { let x = 60; l.forEach(w => { const j = i++, k = pr(t, 1.6 + 0.05 * (n - 1 - j), 0.46, 'io5'), a = ajusta(w.T, est('paso', { s: 210 }), 440), b = S[f], x1 = x; x += largoT(w.T, b) + 0.24 * b.s
      if (ya(t, j * 0.14)) pon(g, w.T, mix(60 + (j % 2) * 500, x1, k), mix(430 + (j >> 1) * alto, 1060 + (f - F.length + 1) * 178, k), { ...a, s: mix(a.s, b.s, k), an: mix(a.an, b.an, k), ls: mix(a.ls, b.ls, k) }) }) })
    palabra(g, p.b, 60, 1290, { a: 'i', s: 400, an: 960, t0: 2.65 })
  })

  // tres personas, tres voces, tres sangrías: las tres terminan en el mismo margen
  pieza('t-cita-tresvoces', 'cita', { pal: 'tiza', hold: 4.4, que: 'Escalón: la misma excusa en tres voces distintas; las tres caen en el mismo margen', a: ['~ahora_te|~llamo', '>ahora_te|>llamo', '#ahora_te|#llamo'] }, (g, t, p) => {
    p.a.forEach((s, i) => { const o = { a: 'i', an: 960, sg: 'borde', s: [170, 250, 190][i], s2: 170, voces: { bajito: { an: 125 } } }, w = armado(s, o).w
      escalon(g, 60 + (958 - w) * [1, 0.55, 1][i] * (1 - pr(t, 2.75 + i * 0.09, 0.4, 'io5')), [410, 860, 1330][i], s, { ...o, tt: [[0, 0.4], [0.85, 0.97], [1.5, 1.8]][i] }) })
  })

  // la cita no entra en la pantalla: corre una vez por la franja y se clava en la palabra que importa
  pieza('t-cita-cinta', 'cita', { pal: 'plano', hold: 5, sobre: true, que: 'Banda: una cita larga corre por una franja y se clava con «después» en el centro', a: '«me dijo que lo iba a pensar, que #después me avisaba y que gracias»' }, (g, t, p) => {
    const al = 236 * pr(t, 0, 0.35, 'expo'), ws = renglones(p.a).flat(), j = max(0, ws.findIndex(w => w.v === '#')), S = est('bajito', { s: 150, w: 360 }), e = 40, para = 3.2, k = pr(t, para + 0.12, 0.26, 'expo')
    const w = ws.map(q => largoT(q.T, S)), gr = { ...S, w: mix(360, 880, k), an: mix(100, 118, k), ls: S.ls }, dw = largoT(ws[j].T, gr) - w[j], X = [0]; w.forEach((v, i) => X.push(X[i] + v + e))
    const u = cl((t - 0.35) / (para - 0.35)), v = u < 0.08 ? u * u / 0.16 : u < 0.96 ? u - 0.04 : 0.92 + 0.02 * (1 - (1 - (u - 0.96) / 0.04) ** 2), x0 = mix(60, 540 - X[j] - w[j] / 2, v / 0.94) // parejo hasta el final y frena en seco
    cinta(g, 1300 - al / 2, 1300 + al / 2, 'manteca', () => sangra(g, () => ws.forEach((q, i) => { const x = x0 + X[i] + (i < j ? -dw / 2 : i > j ? dw / 2 : -dw / 2); if (x < 1080 && x + w[i] + dw > 0) pon(g, q.T, x, 1346, i === j ? gr : S) })))
  })

  // baja en escalera hacia la derecha y el último renglón vuelve al margen donde empezó todo
  pieza('t-cita-numeros', 'cita', { pal: 'vino', hold: 4.2, que: 'Escalón: la frase baja en escalera y «otra vez» se corre hasta el margen del primer renglón', a: ['si los números', 'no dan,', 'reviso'], b: 'otra_vez' }, (g, t, p) => {
    p.a.forEach((s, i) => { const st = ajusta(s, est('paso', { s: 146 }), [958, 700, 560][i]), x = [60, 318, 1018 - largoT(p.a[2], st)][i]; let n = 0; s.split(' ').forEach((w, j) => { if (ya(t, [0, 0.8, 1.35][i] + j * 0.16)) pon(g, w, x + n, 460 + i * 250, st); n += largoT(w, st) + 0.24 * st.s }) })
    const o = { a: 'i', s: 300, an: 740 }, w = cajaDe(p.b, 0, 0, o).w; palabra(g, p.b, mix(1018 - w, 60, pr(t, 2.75, 0.45, 'io5')), 1270, { ...o, t0: 1.85 })
  })

  // se borra el medio y las dos puntas se juntan: queda lo que en verdad dijo
  pecho('t-cita-recorte', { hold: 4.4, que: 'Voz: del medio de la excusa se borran cinco palabras y las puntas se juntan', a: 'te iba a escribir,', b: 'hoy estuve con|mil cosas', c: 'y #no' }, (g, t, p) => {
    const S0 = est('bajito', { s: 108, w: 400 }), L = [p.a, ...p.b.split('|')].map(l => ajusta(l, S0, 880)), S = { ...S0, s: min(...L.map(q => q.s)), an: min(...L.map(q => q.an)) }, k = imprenta(t, 2.5, 0.28), C = g.P.ac
    const pone = (l, x, y, st, t0, sale = 99) => l.forEach((w, i) => { const q = st(w); if (ya(t, t0 + i * 0.13) && !ya(t, sale + i * 0.09)) pon(g, w.T, x, y, q, { c: w.v === '#' ? undefined : C }); x += largoT(w.T, q) + 0.24 * S.s })
    pone(renglones(p.a)[0], 110, mix(1160, 1235, k), () => S, 0.05); renglones(p.b).forEach((l, i) => pone(l, 110, 1268 + i * 108, () => S, 0.75 + i * 0.4, 1.95 + i * 0.27))
    pone(renglones(p.c)[0], 110, mix(1484, 1450, k), w => { if (w.v !== '#') return S; const G = ajusta(w.T, est('fuerte', { s: 300 }), 800); return { ...G, s: mix(S.s, G.s, k), w: mix(S.w, G.w, k), an: mix(S.an, G.an, k) } }, 1.45)
  })

  // al principio cada número ocupa lo que dice; después, lo que vale
  pieza('t-cita-ochenta', 'cita', { pal: 'bermellon', hold: 3.4, que: 'Prensa: «80» pasa de ocupar casi todo a ser una raya al pie, y «20» se queda con el cuadro', a: ['20', '80'] }, (g, t, p) => {
    const k = imprenta(t, 1.35, 0.4), h = mix(366, 1790, k) + 1466 * (1 - pr(t, 0.35, 0.25, 'expo')) * (1 - k); fila(g, p.a[0], 40, 1040, 40, h); fila(g, p.a[1], 40, 1040, 48 + h, 1832 - h)
  })

  // la palabra se olvida de sí misma desde el final y para con dos letras en pie
  pieza('t-cita-memoria', 'cita', { pal: 'tiza', hold: 3.8, que: 'Verbo: «memoria» se borra desde la última letra y quedan dos; abajo, intacto, «por eso lo anoto»', a: 'memoria', b: 'por eso|lo anoto' }, (g, t, p) => {
    verbo(g, 60, 620, p.a, { gesto: 'borra', queda: 1, d: 0.16, a: 'i', s: 420, an: 960, t0: 0.95 })
    escalon(g, 1018, 1330, p.b, { a: 'd', s2: 130, sg: [1, 1], tt: [2.3, 2.45, 2.75, 2.9] })
  })

  // cita adentro de cita: cada nivel más chico, más fino y con sus comillas, que al final se cierran de a una
  pecho('t-cita-capas', { hold: 4.2, que: 'Voz: una cita adentro de otra adentro de otra, cada vez más chica y más fina', a: ['me dijo que', 'el lead dijo', 'lo ve'] }, (g, t, p) => {
    const S = [[176, 860, 100], [134, 520, 100], [104, 320, 100]].map(([s, w, an], i) => ajusta('«' + (p.a[i] || ''), est('paso', { s, w, an }), 860 - i * 70)), T = [0.1, 1, 1.85], Y = [1215, 1372, 1500]; let x = 60
    p.a.forEach((s, i) => { const st = S[i], c = largoT('«', st); x = i ? x + largoT('«', S[i - 1]) : 60; if (ya(t, T[i])) pon(g, '«', x, Y[i], st, { c: g.P.ac }); let X = x + c; s.split(' ').forEach((w, j) => { if (ya(t, T[i] + 0.06 + j * 0.15)) pon(g, w, X, Y[i], st); X += largoT(w, st) + 0.24 * st.s })
      if (i === p.a.length - 1) [2, 1, 0].forEach((n, j) => { X += j ? 8 : -0.2 * st.s; if (ya(t, 2.45 + j * 0.28)) pon(g, '»', X, Y[i], S[n], { c: g.P.ac }); X += largoT('»', S[n]) }) })
  })
}
