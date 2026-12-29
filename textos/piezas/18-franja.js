// 18 · La franja: la banda maciza de lado a lado como personaje. Cómo se abre, qué hace con la letra que lleva adentro y cómo se cierra
{ const { pieza, familia, escalon, fila, cinta, palabra, cajaDe, letras, sangra, est, ajusta, largoT, pon, renglones, imprenta, temblor, ya, pr, mix, cl } = V9, { min, max, atan2 } = Math
  familia('franja', 'La franja', 'La banda maciza de lado a lado como personaje: cómo se abre, qué hace con la letra y cómo se cierra')

  const A = 1096, B = 1496 // la caja del pecho
  const fr = (n, def, fn) => pieza('t-franja-' + n, 'franja', { pal: 'plano', sobre: true, ...def }, fn)
  // las palabras de un escalón, medidas y sin dibujar, para moverlas de a una
  const mide = (g, x, y, s, o) => escalon(g, x, y, s, { an: 950, a: 'i', sg: 'borde', ...o, tt: [0], tf: -1 }).palabras
  const pone = (g, q, dx = 0, dy = 0) => pon(g, q.T, q.x0 + dx, q.base + dy, q.st)
  const quieto = (g, x, y, s, o) => escalon(g, x, y, s, { an: 950, a: 'i', sg: 'borde', seca: true, ...o, tt: renglones(s).flat().map(() => 0) })
  const chica = (g, s, x, y, o) => palabra(g, s, x, y, { a: 'i', voz: 'paso', s: 112, an: 950, seca: true, ...o }) // un renglón al paso que nunca se parte

  // la línea plana del principio vuelve al final: eso es el silencio
  fr('linea', { hold: 4.2, que: 'Banda: nace como una línea del grosor de un trazo, se abre y la letra ya estaba adentro; se vuelve a cerrar en la línea', a: 'comentó la palabra|y #silencio' }, (g, t, p) => {
    const k = pr(t, 0.6, 0.55, 'io5') - pr(t, 3.05, 0.4, 'io5'), h = mix(9, 200, k), m = (A + B) / 2
    g.recorta(q => q.rect(0, 0, 1080 * pr(t, 0.05, 0.3, 'expo'), 1920), () => cinta(g, m - h, m + h, 'manteca', () => quieto(g, 65, m, p.a, { s: 280, s2: 108, alto: 310 })))
  })

  fr('sube', { hold: 3.6, que: 'Banda: sube desde el borde de abajo con la frase puesta, frena en el pecho y «sábado» llega medio segundo tarde', a: 'entró un lead|un #sábado' }, (g, t, p) => {
    const y = mix(1930, A, pr(t, 0.05, 0.55, 'expo'))
    cinta(g, y, y + 400, 'bermellon', () => { const L = mide(g, 65, y + 200, p.a, { s: 260, s2: 116, alto: 320, aire: 34 }), n = L.length - 1; L.forEach((q, i) => pone(g, q, 0, i === n ? 330 * (1 - pr(t, 1.15, 0.26, 'expo')) : 0)) })
  })

  // los bordes tocan primero el renglón chico, después la palabra, y recién ahí la achatan
  fr('aprieta', { hold: 4, que: 'Banda: los bordes se cierran sobre «apretado» y la achatan; aflojan y la palabra recupera su alto de un golpe', a: 'otro mes', b: 'apretado' }, (g, t, p) => {
    const abre = pr(t, 0.05, 0.35, 'expo'), k = pr(t, 1.3, 0.42, 'in2') * (1 - imprenta(t, 2.55, 0.2)), f = 26 * temblor(t, 1.72, 0.35, 0.8), m = 1345
    const y0 = mix(m, mix(A, m - 52 - f, k), abre), y1 = mix(m, mix(B, m + 52 + f, k), abre)
    cinta(g, y0, y1, 'tiza', () => { chica(g, p.a, 65, 1163); const a = max(1232, y0 + 24), b = min(1468, y1 - 24); fila(g, p.b, 65, 1015, a, b - a) })
  })

  // dos cruces a contramano: arriba la tinta viene de la derecha y la letra de la izquierda; abajo, al revés
  fr('lateral', { hold: 3.8, que: 'Banda: la tinta entra por un lado y la letra por el otro; se cruzan en el pecho y frenan juntas, dos veces y a contramano', a: 'mientras vos dormís', b: 'alguien #pregunta' }, (g, t, p) => {
    const cruce = (k, l, y0, y1, fn) => k > 0 && g.recorta(q => q.rect(l > 0 ? 1080 * (1 - k) : 0, 0, 1080 * k, 1920), () => cinta(g, y0, y1, 'vino-n', () => fn(-l * 1010 * (1 - k))))
    cruce(pr(t, 0.05, 0.7, 'out5'), 1, A, 1261, d => chica(g, p.a, 65 + d, 1182)); cruce(pr(t, 1.05, 0.7, 'out5'), -1, 1248, B, d => mide(g, 65, 1366, p.b, { s: 230, s2: 112 }).forEach(q => pone(g, q, d)))
  })

  // la palabra no se mueve nunca: lo que cambia con cada «visto.» es la tinta de toda la franja
  fr('invierte', { hold: 4, que: 'Banda: con cada «visto.» se dan vuelta las tintas de toda la franja; en el remate se queda con las del principio', a: ['visto.', 'visto.', 'visto.'], b: '#vendido|#a_otro' }, (g, t, p) => {
    const T = p.a.map((_, i) => i * 0.62), tf = p.a.length * 0.62 + 0.3, i = T.filter(q => ya(t, q)).length - 1, fin = ya(t, tf), vuelta = fin ? t < tf + 0.07 : i % 2 === 1, h = 200 * pr(t, 0, 0.25, 'expo') + 1
    cinta(g, 1296 - h, 1296 + h, vuelta ? 'pino' : 'pino-n', () => fin ? quieto(g, 65, 1296, p.b, { s: 226, alto: 350 }) : palabra(g, p.a[i], 540, 1286, { s: 360, an: 950, seca: true }))
  })

  // un escalón por renglón y siempre para abajo: el borde de arriba no se mueve
  fr('gorda', { hold: 4.2, que: 'Banda: engorda un escalón por renglón, siempre hacia abajo; el último escalón es el más grande', a: 'un anuncio|un mensaje|un #olvido' }, (g, t, p) => {
    const L = p.a.split('|'), n = L.length, hs = L.map((_, i) => i < n - 1 ? 212 / (n - 1) : 248), T = L.map((_, i) => 0.05 + i * 0.75 + (i === n - 1 ? 0.2 : 0)), ys = hs.map((_, i) => A + hs.slice(0, i).reduce((a, b) => a + b, 0))
    cinta(g, A, A + hs.reduce((a, h, i) => a + h * pr(t, T[i], 0.28, 'expo'), 0), 'manteca', () => L.forEach((s, i) => quieto(g, 65, ys[i] + hs[i] / 2 + (i < n - 1 ? 0 : -6), s, { s: 280, s2: 104, alto: hs[i] - (i < n - 1 ? 8 : 52) })))
  })

  // la franja frena; la palabra nunca frenó
  fr('fuga', { hold: 3.8, que: 'Banda: la franja frena y «de largo» sigue corriendo adentro hasta quedar cortada por el borde derecho', a: 'y el lead se fue', b: '#de_largo' }, (g, t, p) => {
    const k = pr(t, 0.05, 0.4, 'expo'), x = -900 * (1 - k) + 110 * cl((t - 0.3) / 1.2) + 330 * pr(t, 1.4, 0.65, 'io5')
    g.recorta(q => q.rect(0, 0, 1080 * k, 1920), () => cinta(g, A, B, 'tiza', () => { chica(g, p.a, 65, 1172); sangra(g, () => palabra(g, p.b, 65 + x, 1348, { a: 'i', s: 236, an: 850, seca: true })) }))
  })

  // el tachón tapa la respuesta; se corre lo justo, se lee, y la vuelve a tapar
  fr('censura', { hold: 4.6, que: 'Banda: un bloque tapa la respuesta, se corre lo justo para que se lea «no la sé» y la vuelve a tapar', a: 'tu tasa de agenda es', b: '#no_la_sé' }, (g, t, p) => {
    const h = 200 * pr(t, 0.05, 0.35, 'expo'), o = { a: 'i', s: 236, an: 830, seca: true }, c = cajaDe(p.b, 65, 1372, o)
    cinta(g, 1296 - h, 1296 + h, 'vino-n', P => { chica(g, p.a, 65, 1174); palabra(g, p.b, 65, 1372, o); const x = (c.x1 + 36) * (pr(t, 1.5, 0.4, 'io5') - pr(t, 3.05, 0.26, 'io5')); g.rect(x, 1250, 1080 - x, 260, 0, P.tx) })
  })

  fr('dos-tiempos', { hold: 4, que: 'Banda: abre media altura con lo chico, espera un segundo y abre la otra mitad con «respuesta» ya puesta', a: 'pagaste el clic', b: 'y no la|#respuesta' }, (g, t, p) => {
    cinta(g, A, mix(mix(A, A + 150, pr(t, 0.05, 0.35, 'expo')), 1548, imprenta(t, 1.45, 0.3)), 'bermellon', () => { chica(g, p.a, 1015, A + 70, { a: 'd', s: 124 }); quieto(g, 1015, 1393,p.b, { a: 'd', s: 230, s2: 112, alto: 280, sg: [1, 1] }) })
  })

  // el piso se inclina y cada letra cae con la misma aceleración: frena la primera que toca el margen y las otras se le vienen encima
  fr('inclina', { hold: 4, que: 'Banda: el borde de abajo se inclina, las letras de «en vos» resbalan y se amontonan contra el margen', a: 'todo recae', b: 'en vos' }, (g, t, p) => {
    const k = pr(t, 1.2, 0.4, 'io5'), h = pr(t, 0.05, 0.35, 'expo'), yl = mix(1440, 1400, k), yr = mix(1440, 1590, k), piso = x => mix(yl, yr, x / 1080), an = atan2(yr - yl, 1080)
    const st = ajusta(p.b, est('fuerte', { s: 290 }), 800), L = [...p.b].map((c, i, T) => ({ c, x: 65 + largoT(T.slice(0, i).join(''), st) })), u = max(0, t - 1.42), cae = 2100 * u * u
    let fin = 1022; for (let i = L.length - 1; i >= 0; i--) { const l = L[i]; if (l.c === ' ') continue; fin -= largoT(l.c, { ...st, an: 80 }) - 6; l.k = cl((cae - (fin - l.x)) / 120); l.y = min(fin, l.x + cae) }
    g.recorta(q => { q.moveTo(0, A); q.lineTo(1080, A); q.lineTo(1080, mix(A, yr, h)); q.lineTo(0, mix(A, yl, h)); q.closePath() }, () => cinta(g, A, 1600, 'manteca', () => { chica(g, p.a, 65, 1166, { s: 118 })
      L.forEach((l, i) => { if (l.c !== ' ') g.en(l.y, piso(l.y) - 36, { r: an + l.k * 0.07 * (i % 2 ? 1 : -0.6) }, () => pon(g, l.c, 0, 0, { ...st, an: mix(st.an, 80, l.k) })) }) }))
  })

  // la salida es el gesto: el borde derecho avanza una letra por vez y se lleva también el renglón de arriba
  fr('chau', { hold: 3.7, que: 'Banda: se cierra desde la derecha y se come «hasta mañana» letra por letra, hasta la primera', a: 'a las ocho, tu setter:', b: '#hasta_mañana' }, (g, t, p) => {
    const o = { a: 'i', s: 240, an: 950, seca: true }, c = cajaDe(p.b, 65, 1376, o), L = [...c.T], n = L.length, bordes = [1080, ...L.map((_, i) => c.x0 + largoT(L.slice(0, n - 1 - i).join(''), c.st) - 4)].slice(0, n), h = 175 * pr(t, 0.05, 0.35, 'expo')
    let x = 1080; for (let j = 1; j < bordes.length; j++) x = mix(x, bordes[j], pr(t, 1.75 + (j - 1) * 0.075, 0.075, 'sua')); x *= 1 - pr(t, 1.75 + n * 0.075 + 0.45, 0.16, 'in2')
    g.recorta(q => q.rect(0, 0, x, 1920), () => cinta(g, 1296 - h, 1296 + h, 'pino-n', () => { chica(g, p.a, 65, 1204, { s: 100 }); palabra(g, p.b, 65, 1360, o) }))
  })

  fr('asoma', { hold: 4.3, que: 'Banda: asoma por abajo del cuadro con los topes de la letra, sube a mostrarse, baja, y a la segunda se queda', a: '#¿seguís|#ahí?' }, (g, t, p) => {
    const y = 1930 - 150 * pr(t, 0.05, 0.3, 'expo') - 500 * pr(t, 0.75, 0.36, 'out5') + 490 * pr(t, 1.5, 0.3, 'io5') - 674 * pr(t, 2.35, 0.42, 'out5')
    cinta(g, y, y + 400, 'vino-n', () => quieto(g, 65, y + 200, p.a, { s: 245, alto: 350, sg: [0, 1], minimo: 950 }))
  })

  // la de abajo estuvo siempre: la primera sube un renglón y la deja a la vista
  fr('doble-fondo', { hold: 4.2, que: 'Banda: la franja sube un renglón y debajo aparece otra de tinta opuesta, con lo que la primera no decía', a: 'agendó tres llamadas', b: 'y ninguna|#califica' }, (g, t, p) => {
    const h = 160 * pr(t, 0.05, 0.35, 'expo'), y = mix(1366, A, pr(t, 1.45, 0.5, 'io5'))
    // la oscura casi se pierde en la remera; la que aparece debajo es la clara, y con ella llega el golpe
    if (y < 1365) cinta(g, y + 158, 1526, 'manteca', () => quieto(g, 65, 1394, p.b, { s: 212, s2: 100, alto: 226, aire: 16 }))
    cinta(g, y + 80 - h / 2, y + 80 + h / 2, 'manteca-n', () => chica(g, p.a, 65, y + 80))
  })

  // el alto es el volumen: cada sílaba abre la franja y estira la palabra entera; la última la deja abierta
  fr('volumen', { hold: 3.6, que: 'Banda: el alto de la franja sube y baja con cada sílaba, y la palabra se estira con ella', a: 'es·cu·cha·te' }, (g, t, p) => {
    const S = p.a.split('·'), n = S.length, T = S.map((_, i) => 0.45 + i * 0.36), golpe = (i, d) => pr(t, T[i], 0.09, 'out2') * (i < n - 1 ? 1 - pr(t, T[i] + 0.12, d, 'sua') : 1)
    const al = 130 * pr(t, 0, 0.2, 'expo') + max(...S.map((_, i) => (i < n - 1 ? [120, 200, 90, 160][i % 4] : 290) * golpe(i, 0.2))), y0 = 1306 - al / 2, m = mix(26, 40, cl(al / 400)), T0 = S.join(''), st = ajusta(T0, est('fuerte', { s: 300 }), 950), de = S.flatMap((s, i) => [...s].map(() => i))
    cinta(g, y0, y0 + al, 'bermellon', () => letras(g, T0, 65, y0 + al - m - st.s * 0.35, { ...st, sy: max(0.05, (al - 2 * m) / (st.s * 0.74)) }, i => ({ w: ya(t, T[de[i]]) ? 880 : 330 }), { a: 'i', fija: true }))
  })

  // las tres frases están escritas desde el principio, cada una a su altura; la franja es la que salta y las muestra
  fr('renglones', { hold: 4.8, que: 'Banda: una sola franja salta de altura y en cada lugar muestra la frase que estaba ahí', a: ['abre un #reel', 'sigue un #chat', 'cierra una #llamada'] }, (g, t, p) => {
    const n = p.a.length, Y = p.a.map((_, i) => i ? mix(1186, 1406, (i - 1) / max(1, n - 2)) : 235), y = Y.reduce((a, q, i) => i ? mix(a, q, pr(t, 0.05 + i * 1.35, 0.26, 'io5')) : q, 0), h = 86 * pr(t, 0.05, 0.3, 'expo')
    cinta(g, y - h, y + h, 'tiza', () => p.a.forEach((s, i) => quieto(g, 65, Y[i], s, { s: 168, s2: 104 })))
  })

  // el vacío del medio es lo que nadie te sabe decir
  fr('tensa', { hold: 3.8, que: 'Banda: tira de las dos palabras hasta los bordes y se abre en el medio; el vacío queda a la vista', a: 'reel', b: 'venta' }, (g, t, p) => {
    const st = est('fuerte', { s: 210, an: 75, ls: -0.02 }), [u, v] = [p.a, p.b].map(s => ajusta(s, st, 400)), wa = largoT(p.a, u), wb = largoT(p.b, v), k = pr(t, 1.15, 0.6, 'io5'), x0 = (1080 - wa - wb - 56) / 2, xa = mix(x0, 60, k), xb = mix(1080 - x0 - wb, 1020 - wb, k), a = xa + wa, m = (a + xb) / 2, hueco = max(0, (xb - a) / 2 - 44) * pr(k, 0.1, 0.5, 'lin'), h = 150 * pr(t, 0.05, 0.35, 'expo')
    for (const [q0, q1] of [[0, m - hueco], [m + hueco, 1080]]) g.recorta(q => q.rect(q0, 0, q1 - q0 + 20 * (hueco < 1), 1920), () => cinta(g, 1296 - h, 1296 + h, 'vino-n', () => { pon(g, p.a, xa, 1370, u); pon(g, p.b, xb, 1370, v) }))
  })

  // las finas no la mueven; entra la gruesa y en el mismo fotograma la franja se viene abajo
  fr('pesa', { hold: 3.8, que: 'Banda: las palabras finas no la mueven; entra «tu tiempo» y la franja cae medio renglón por su peso', a: 'sueldo, comisión|y #tu_tiempo' }, (g, t, p) => {
    const n = renglones(p.a).flat().length, T = Array.from({ length: n }, (_, i) => i < n - 1 ? 0.12 + i * 0.45 : 0.12 + (n - 2) * 0.45 + 0.65), c = pr(t, T[n - 1] + 0.03, 0.17, 'in2'), d = 120 * c - 10 * (c >= 1) * (1 - pr(t, T[n - 1] + 0.2, 0.14, 'out2')), h = 170 * pr(t, 0.05, 0.3, 'expo')
    cinta(g, 1262 + d - h, 1262 + d + h, 'bermellon', () => escalon(g, 65, 1258 + d, p.a, { a: 'i', an: 950, s: 240, s2: 124, sg: 'borde', alto: 280, aire: 26, tt: T }))
  })

  // cada franja que se cierra le regala su alto a la del medio
  fr('lleno', { pal: 'tiza', sobre: false, hold: 4.6, que: 'Banda: seis franjas llenan el cuadro; se cierran de a una hacia «vender», que las absorbe y ocupa la pantalla', a: ['mandar', 'esperar', 'insistir'], b: 'vender', c: ['anotar', 'avisar'] }, (g, t, p) => {
    const L = [...p.a, p.b, ...p.c], n = L.length, m = p.a.length, orden = L.map((_, i) => i).filter(i => i !== m).sort((a, b) => Math.abs(b - m) - Math.abs(a - m) || a - b), P = g.P
    const hs = L.map((_, i) => i === m ? 0 : 1920 / n * (1 - imprenta(t, 0.85 + orden.indexOf(i) * 0.4, 0.3))); hs[m] = 1920 - hs.reduce((a, b) => a + b, 0)
    let y = 0; L.forEach((s, i) => { const h = hs[i], e = mix(12, 34, cl(h / 320)); cinta(g, y, y + h + 0.6, i % 2 === m % 2 ? 'tiza-n' : P, () => fila(g, s, 40, 1040, y + e, h - 2 * e)); y += h })
  })

  // la frase está entera del otro lado: pasa por la ranura renglón por renglón y al final se abre
  fr('ranura', { pal: 'pino', sobre: false, hold: 5.2, que: 'Banda: el cuadro es macizo con una sola ranura; la frase pasa por ella renglón por renglón y con el último se abre', a: 'cuando apagás|el teléfono,|el día|#sigue|#entrando' }, (g, t, p) => {
    const F = []; mide(g, 65, 890, p.a, { s: 330, s2: 128, justo: true, aire: 56, alto: 1340 }).forEach(q => { const f = F[F.length - 1]; f && f.b === q.base ? (f.q.push(q), f.y0 = min(f.y0, q.y0), f.y1 = max(f.y1, q.y1)) : F.push({ b: q.base, q: [q], y0: q.y0, y1: q.y1 }) })
    const n = F.length, m = 960; let c = (F[0].y0 + F[0].y1) / 2, h = ((F[0].y1 - F[0].y0) / 2 + 26) * pr(t, 0, 0.3, 'expo')
    for (let i = 1; i < n; i++) { const k = pr(t, 0.2 + i * 0.68, 0.34, 'io5'); c = mix(c, (F[i].y0 + F[i].y1) / 2, k); h = mix(h, (F[i].y1 - F[i].y0) / 2 + 26, k) }
    const z = pr(t, 0.2 + n * 0.68 + 0.15, 0.5, 'io5'), dy = mix(m - c, 0, z), a = mix(m - h, 0, z), b = mix(m + h, 1920, z)
    F.forEach(f => f.q.forEach(q => pone(g, q, 0, dy))); g.rect(0, 0, 1080, a, 0, g.P.tx); g.rect(0, b, 1080, 1930 - b, 0, g.P.tx)
  })

  // una sílaba por lámina: las pares arman una palabra y las impares la otra, y una se cierra para que se abra la otra
  fr('persianas', { pal: 'manteca', sobre: false, hold: 4.4, que: 'Banda: ocho láminas abren y cierran alternadas; las pares dicen «publicado», las impares «contestado», y nunca se ven juntas', a: 'pu·bli·ca·do', b: 'con·tes·ta·do' }, (g, t, p) => {
    const X = p.a.split('·'), Z = p.b.split('·'), n = max(X.length, Z.length), al = 1920 / n, P = g.P, lam = (s, y, h, pal) => cinta(g, y, y + h + 0.6, pal, () => h > 44 && fila(g, s || '', 40, 1040, y + 16, h - 32))
    for (let i = 0; i < n; i++) { const k = [1.05, 2.15, 3.05].reduce((a, q, j) => mix(a, j % 2 ? 0 : 1, pr(t, q + i * 0.05, 0.3, 'io5')), 0), h = mix(al - 14, 14, k), y = i * al; lam(X[i], y, h, P); lam(Z[i], y + h, al - h, 'manteca-n') }
  })
}
