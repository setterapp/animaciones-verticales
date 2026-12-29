{ const { pieza, familia, pr, mix, ya, est, ajusta, largoT, pon, lee, letras, palabra, cajaDe, escalon, armado, remarca, costados, prensa, fila, imprenta, verbo, relevo, tachon, partida, cinta, acostado, pisa, sangra, GESTOS } = V9
  familia('pregunta', 'La pregunta que incomoda', 'Preguntas que el que mira se contesta solo: pesa la espera, el signo o la respuesta que falta')

  // el hueco recibe tres nombres; el cuarto cambio no trae a nadie y el signo choca contra la «a»
  pieza('t-pregunta-hueco', 'pregunta', { pal: 'manteca', hold: 4.4, que: 'Relevo: tres nombres pasan por el hueco; el cuarto no llega y la frase se cierra sobre el vacío', a: '¿quién|sigue|a []?', b: ['Nico', 'Sofi', 'Mati', ''] }, (g, t, p) => {
    relevo(g, 60, 1060, p.a, p.b, { a: 'i', an: 960, s: 400, s2: 270, tt: [0.95, 1.7, 2.6] })
  })

  // salen todas las letras y el signo no se mueve
  pieza('t-pregunta-todos', 'pregunta', { pal: 'bermellon', hold: 4.2, que: 'Verbo: las letras salen para arriba salteadas y queda solo el signo, en su sitio', a: '¿y si mañana|se van', b: 'todos?' }, (g, t, p) => {
    escalon(g, 60, 440, p.a, { a: 'i', s2: 150, sg: 'borde', tt: [0, 0, 0, 0.16, 0.28] })
    const st = ajusta(p.b, est('apurada', { s: 560, w: 880 }), 960), sale = GESTOS.dispara({ u: t - 1.6 })
    if (ya(t, 0.5)) letras(g, p.b, 60, 1300, st, (i, n) => i < n - 1 ? sale(i, n - 1) : {}, { a: 'i', fija: true })
  })

  // se enciende pareja; después del silencio, una palabra del medio pesa sola
  pieza('t-pregunta-sola', 'pregunta', { pal: 'plano', hold: 4.2, sobre: true, que: 'Voz: la pregunta se enciende pareja y, tras un silencio, una palabra del medio engorda sola', a: '¿cuándo fue|la #última_vez|que leíste un chat?' }, (g, t, p) => {
    const ws = p.a.split(/[\s|]+/), i = ws.findIndex(w => lee(w).v), pareja = remarca(p.a, { [i]: '' })
    escalon(g, 540, 1290, pareja, { an: 930, s2: 110, s: 214, sg: [0.5], tt: ws.map(() => 0), colores: ws.map((_, j) => ya(t, 0.12 + j * 0.13) ? g.P.tx : g.P.b), pasa: [2.1, p.a] })
  })

  // tres renglones en blanco quieren abrirse para contestar y ninguno llega
  pieza('t-pregunta-rayas', 'pregunta', { pal: 'tiza', hold: 4.4, que: 'Prensa: debajo de la pregunta nacen tres rayas que quieren ser respuesta y ninguna llega a abrirse', a: ['¿cuántos', 'perdiste?'], b: ['no sé', 'algunos', 'ni idea'] }, (g, t, p) => {
    const tt = [1.1, 1.8, 2.5], k = tt.map(q => imprenta(t, q)), y1 = 1880 - 240 * k[0] - 150 * (k[0] + k[1] + k[2])
    prensa(g, p.a, { tt: [0, 0.3], y1 })
    tt.forEach((q, i) => { if (ya(t, q)) fila(g, p.b[i], 40, 1040, y1 + 115 + 150 * i - 0.5 * (14 + 84 * pr(t, q + 0.05, 0.25) * (1 - pr(t, q + 0.34, 0.2, 'in2'))), 14 + 84 * pr(t, q + 0.05, 0.25) * (1 - pr(t, q + 0.34, 0.2, 'in2'))) })
  })

  // el gancho del signo se va y el punto que queda cierra la frase: ya no es pregunta
  pieza('t-pregunta-punto', 'pregunta', { pal: 'vino', hold: 4, que: 'Verbo: al signo enorme se le va el gancho y el punto que queda convierte la pregunta en afirmación', a: 'tu setter|no lo|siguió', b: '?' }, (g, t, p) => {
    const o = { a: 'd', s: 1650, ancho: 75, w: 900, an: 1400 }, c = cajaDe(p.b, 1066, 880, o), corta = c.base - 0.2 * c.st.s, e = { a: 'i', an: 455, s2: 132, sg: 'borde', tt: [0, 0, 0.3, 0.3, 0.42] }, B = armado(p.a, e)
    escalon(g, 60, c.base - B.fs[B.fs.length - 1].y + (B.y0 + B.y1) / 2, p.a, e)
    const mitad = (y0, y1) => g.recorta(q => q.rect(-1080, y0, 3240, y1 - y0), () => palabra(g, p.b, 1066, 880, { ...o, seca: true }))
    mitad(corta, 2400)
    const u = t - 1.7; g.en(0, -70 * pr(u, 0, 0.3, 'expo') - 1900 * pr(u, 0.42, 0.34, 'in2'), {}, () => mitad(-900, corta))
  })

  // el signo quedó fuera del cuadro: el bloque se corre para que asome
  pieza('t-pregunta-corre', 'pregunta', { pal: 'tiza', hold: 4, que: 'Escalón: la última palabra se sale por la derecha y el bloque entero se corre hasta que asoma el signo', a: '¿qué reel|te trajo|la última|#venta?' }, (g, t, p) => {
    const o = { a: 'i', an: 990, s: 620, s2: 184, sg: 'borde', seca: true, tt: [0, 0.12, 0.34, 0.46, 0.8, 0.92, 1.15] }, B = armado(p.a, o), q = B.fs[B.fs.length - 1].ws.slice(-1)[0], sin = q.x + largoT(q.T.slice(0, -1), q.st)
    sangra(g, () => escalon(g, mix(1086 - sin, 45, pr(t, 2.1, 0.5, 'io5')), 1130, p.a, o))
  })

  // cada respuesta es más larga y más fina que la que tachó
  pieza('t-pregunta-tachadas', 'pregunta', { pal: 'pino', hold: 5, que: 'Relevo: las respuestas se tachan solas y cada una es más larga y más fina que la anterior', a: '¿cuándo|contesta?', b: ['hoy', 'mañana', 'cuando se acuerda'] }, (g, t, p) => {
    escalon(g, 60, 500, p.a, { a: 'i', s2: 190, sg: 'borde', tt: [0, 0.14] })
    const tt = [0.6, 1.9, 3.1], VOCES = [{ s: 560, w: 880, an: 125 }, { s: 420, w: 560, an: 100 }, { s: 300, w: 260, an: 90 }]; let i = -1; tt.forEach((q, j) => { if (ya(t, q)) i = j }); if (i < 0) return
    const st = ajusta(p.b[i], est('fuerte', VOCES[i]), 960), sig = (tt[i + 1] ?? 99) - t, base = 1330, m = base - 0.27 * st.s, c = { x0: 60, x1: 60 + largoT(p.b[i], st), base, st }
    g.en(60, m, { sy: Math.max(0.02, Math.min(pr(sig, 0, 0.1, 'lin'), i ? pr(t, tt[i], 0.17, 'expo') : 1)) }, () => pon(g, p.b[i], 0, base - m, st))
    if (sig < 0.62) tachon(g, c, pr(-sig, -0.62, 0.2, 'io5'))
    if (i && t - tt[i] < 0.12) tachon(g, c, 1, { alto: 1 - pr(t, tt[i], 0.12) })
  })

  // la pregunta se queda sin voz esperando
  pieza('t-pregunta-espera', 'pregunta', { pal: 'tiza', hold: 5, que: 'Escalón: mientras espera, la pregunta pierde grosor palabra por palabra; contesta otra igual de fina en la punta opuesta', a: '¿alguien|le volvió|a_escribir?', b: '~no' }, (g, t, p) => {
    const n = p.a.split(/[\s|]+/).length, con = k => remarca(p.a, Object.fromEntries(Array.from({ length: n }, (_, i) => [i, i < k ? '~' : '#']))), s = Math.min(244, ...p.a.split('|').filter(l => l.includes(' ')).map(l => 244 * 960 / largoT(l, est('fuerte', { s: 244, an: 95 }))))
    escalon(g, 60, 560, con(0), { a: 'i', an: 960, s, s2: s, sg: 'borde', voces: { fuerte: { an: 75 }, bajito: { w: 200, an: 78 } }, tt: [0, 0.2, 0.3, 0.5, 0.58], pasa: Array.from({ length: n }, (_, i) => [1.3 + i * 0.36, con(i + 1)]) })
    palabra(g, p.b, 1020, 1440, { a: 'd', s, w: 200, ancho: 78, t0: 1.3 + n * 0.36 + 0.6, seca: true })
  })

  // insiste hasta que los signos ya no entran
  pieza('t-pregunta-seguro', 'pregunta', { pal: 'manteca', hold: 3.8, que: 'Verbo: la misma pregunta salta más cerca con cada corte; en el tercero los signos quedan fuera del cuadro', a: 'no se cae|ninguno', b: '¿seguro?' }, (g, t, p) => {
    escalon(g, 60, 440, p.a, { a: 'i', s2: 190, sg: 'borde', tt: [0, 0.1, 0.2, 0.38] })
    const st = est('fuerte', { s: 500, an: 80 }), sola = p.b.replace(/[¿?]/g, ''), o = { s: 500, ancho: 80 } // con la palabra de borde a borde, los signos caen afuera
    if (ya(t, 2.35)) palabra(g, sola, 540, 1120, { ...o, an: 1050, seca: true })
    else if (ya(t, 0.95)) verbo(g, 540, 1120, p.b, { ...o, gesto: 'insiste', an: 1050 * largoT(p.b, st) / largoT(sola, st), pasos: [0.34, 0.6, 1], tt: [0.95, 1.65, 9] })
  })

  // la franja se parte y cada mitad se queda con medio cuadro
  pieza('t-pregunta-mitades', 'pregunta', { pal: 'vino', hold: 4.4, que: 'Banda: la pregunta se parte y las mitades corren hasta los bordes, cada una con su opción', a: '¿tu domingo|es para', b: '#descansar', c: 'o corregir|#chats?' }, (g, t, p) => {
    partida(g, { pales: ['manteca', 'bermellon'], y: 960, al: 420, t0: 0.02, parte: 1.7, sep: 0, crece: 750, a: 'i', s2: 160, alto: 320, tt: [0.15, 0.27, 0.5, 0.6] }, p.a,
      () => { if (ya(t, 1.8)) escalon(g, 60, 560, p.b, { a: 'i', an: 960, s: 300, t: t - 1.8 }) },
      () => { if (ya(t, 2.5)) escalon(g, 60, 1340, p.c, { a: 'i', an: 960, s: 360, s2: 140, sg: 'borde', t: t - 2.5, tt: [0, 0.12, 0.34] }) })
  })

  // dos palabras chicas a los lados y la que asusta cruza el pecho de punta a punta
  pieza('t-pregunta-alrededor', 'pregunta', { pal: 'plano', hold: 3.2, sobre: true, que: 'Escalón: dos palabras cortas a los lados de la cabeza y la tercera cruza el pecho', a: '¿y', b: 'si', c: 'renuncia?' }, (g, t, p) => {
    costados(g, p.a, p.b, '', { tt: [0.1, 0.45], s2: 138 })
    if (ya(t, 1.2)) g.en(1150 * (1 - pr(t, 1.2, 0.5, 'out5')), 0, {}, () => palabra(g, p.c, 540, 1300, { s: 300, an: 930, seca: true }))
  })

  // el último renglón empuja a los otros por el techo
  pieza('t-pregunta-cuesta', 'pregunta', { pal: 'tiza', hold: 4.4, que: 'Prensa: el último renglón no para de ganar altura y saca a los de arriba por el techo hasta quedar solo', a: ['¿sabés', 'lo que', 'cuesta?'] }, (g, t, p) => {
    if (t < 1.4) return prensa(g, p.a, { tt: [0, 0.32, 0.72], altos: [[1], [1, 1, 0], [1, 1, 1.3]].map(a => p.a.map((_, i) => a[i] ?? 0)) })
    const n = p.a.length - 1, a = (1840 - 8 * n) / (n + 1.3), y = 40 + n * (a + 8), k = pr(t, 1.4, 1.9, 'inout')
    p.a.forEach((s, i) => { const Y = 40 + i * (a + 8) - (i < n ? y : y - 40) * k; if (Y + a > 0) fila(g, s, 40, 1040, Y, i < n ? a : 1880 - Y) })
  })

  // cambian dos letras y ya es tarde
  pieza('t-pregunta-tiempo', 'pregunta', { pal: 'plano', hold: 3.6, sobre: true, que: 'Relevo: cambian solo las letras del final y la pregunta pasa de presente a pasado', a: '¿tu setter lo|[]?', b: ['sigue', 'siguió'] }, (g, t, p) => {
    relevo(g, 540, 1310, p.a, p.b, { por: 'letra', an: 930, s: 300, s2: 128, tt: [1.7] })
  })

  // cada signo que se suma le saca lugar a la palabra
  pieza('t-pregunta-signos', 'pregunta', { pal: 'bermellon', hold: 3.8, que: 'Verbo: los signos se suman de a uno y cada uno angosta un poco más la palabra, que termina contra el margen', a: ['¿otra', 'vez'], b: '?' }, (g, t, p) => {
    const an = 140, sep = 14, ks = [0, 1, 1.5, 1.9, 2.2].map((q, i) => i ? imprenta(t, q) : 1), libre = 960 - ks.reduce((a, k) => a + k * (an + sep), 0); let x = 60 + libre
    p.a.forEach((s, i) => { const st = ajusta(s, est('fuerte', { s: 620 }), libre), w = largoT(s, { ...st, s: 620 }); pon(g, s, 60, 940 + i * 440, { ...st, s: 620, sx: libre / w }) })
    for (const k of ks) { x += sep * k; if (k > 0.05) fila(g, p.b, x, x + an * k, 490, 890); x += an * k }
  })

  // el grosor baja renglón por renglón y se queda en la que nadie hace
  pieza('t-pregunta-cinco', 'pregunta', { pal: 'tiza', hold: 5, que: 'Escalón: cinco preguntas en fina; el grosor baja de renglón en renglón y se queda en la última', a: ['¿qué vende?', '¿a quién?', '¿cuánto?', '¿desde cuándo?', '¿quién decide?'] }, (g, t, p) => {
    const con = r => p.a.map((s, i) => (i === r ? '#' : '~') + s.replace(/ /g, '_')).join('|')
    escalon(g, 60, 900, con(0), { a: 'i', an: 960, s: 170, s2: 170, justo: true, seca: true, aire: 34, tt: p.a.map(() => 0), pasa: p.a.slice(1).map((_, i) => [0.75 + i * 0.6 + (i === p.a.length - 2 ? 0.3 : 0), con(i + 1)]) })
  })

  // la respuesta, en dos pisos enormes, se borra y vuelve menos precisa
  pieza('t-pregunta-niidea', 'pregunta', { pal: 'manteca', hold: 5, que: 'Relevo: la respuesta, en dos pisos, se borra desde el final y se reescribe menos precisa, hasta quedar en bajito', a: 'tu último cliente|vino de', b: ['un|reel', 'algún|reel', 'ni|idea'] }, (g, t, p) => {
    escalon(g, 60, 360, p.a, { a: 'i', an: 960, s2: 116, sg: 'borde', tt: [0, 0.1, 0.22, 0.5, 0.6] })
    const tt = [0.8, 2.1, 3.6], VOCES = [[880, 110], [540, 95], [230, 100]], R = p.b.map(s => s.split('|')), st = (s, i) => ajusta(s, est('fuerte', { s: 620, w: VOCES[i][0], an: VOCES[i][1] }), 960), s = Math.min(...R.flatMap((l, i) => l.map(q => st(q, i).s))); let i = -1; tt.forEach((q, j) => { if (ya(t, q)) i = j }); if (i < 0) return
    const n = R[i].join('').length, queda = Math.floor(((tt[i + 1] ?? 99) - t - 0.12) / 0.04), va = i ? 1 + Math.floor((t - tt[i]) / 0.06) : n; let m = Math.max(0, Math.min(queda, va))
    R[i].forEach((q, f) => { pon(g, q.slice(0, m), 60, 1500 - (R[i].length - 1 - f) * s * 0.98, { ...st(q, i), s }); m = Math.max(0, m - q.length) })
  })

  // la respuesta atraviesa la pregunta
  pieza('t-pregunta-cruza', 'pregunta', { pal: 'tiza', hold: 3.6, que: 'Verbo: la pregunta va a lo ancho y la respuesta, parada, la atraviesa por el medio; donde se pisan cambia el tono', a: '¿quién avisa?', b: 'después' }, (g, t, p) => {
    const k = pr(t, 1.2, 0.6, 'io5')
    pisa(g, () => palabra(g, p.a, 540, 960, { s: 320, an: 980 }), () => { if (k > 0) acostado(g, () => palabra(g, p.b, 960 - 1900 * (1 - k), 540, { s: 520, an: 1580, seca: true })) })
  })

  // la franja de la respuesta nace abajo y empuja a la pregunta
  pieza('t-pregunta-empuja', 'pregunta', { pal: 'plano', hold: 3.8, sobre: true, que: 'Banda: la pregunta vive en una franja del pecho; otra nace debajo, la empuja hacia arriba y contesta', a: '¿y los sábados?', b: '#entran_más' }, (g, t, p) => {
    const y = mix(1500, 1290, pr(t, 1.6, 0.36, 'io5')), a = pr(t, 0.05, 0.45) * 95
    cinta(g, y - 95 - a, y - 95 + a, 'manteca', () => { if (ya(t, 0.2)) palabra(g, p.a, 64, y - 98, { a: 'i', voz: 'paso', s: 146, an: 950, seca: true }) })
    if (y < 1499) cinta(g, y, 1500, 'manteca-n', () => palabra(g, p.b, 64, y + 100, { a: 'i', s: 220, an: 950, seca: true }))
  })

  // un segundo entero de nada antes de contestar
  pieza('t-pregunta-arriba', 'pregunta', { pal: 'plano', hold: 4.2, sobre: true, que: 'Escalón: la pregunta entra encima de la cabeza; un segundo de nada y la respuesta cae en el pecho, tres veces más grande', a: '¿cuánto tarda|en contestar?', b: '#hasta|#mañana' }, (g, t, p) => {
    escalon(g, 540, 232, p.a, { an: 920, s2: 96, sg: [0.5], aire: 8, voces: { paso: { w: 600 } }, tt: [0.05, 0.25, 0.5, 0.62] })
    escalon(g, 540, 1300, p.b, { an: 900, s: 260, alto: 390, justo: true, tt: [2, 2.3] })
  })

  // sube como sube la voz al preguntar
  pieza('t-pregunta-entona', 'pregunta', { pal: 'plano', hold: 3.4, sobre: true, que: 'Voz: cada palabra se apoya un poco más arriba que la anterior y el signo queda en el punto más alto', a: '¿y ese #lead?' }, (g, t, p) => {
    const ws = p.a.split(/[\s|]+/).map(lee), T = ws.pop(), v = [...ws, { ...T, T: T.T.replace(/\?$/, '') }, { ...T, T: '?', signo: true }], st = v.map(w => est(w.v ? w.voz : 'paso', { s: w.v ? 290 : 176, ...(w.v ? { an: 100 } : { w: 520 }) })), esp = i => v[i + 1]?.signo ? 8 : 26
    const an = v.map((w, i) => largoT(w.T, st[i])), z = Math.min(1, 940 / an.reduce((a, b, i) => a + b + (i < v.length - 1 ? esp(i) : 0), 0)), m = v.length - 1, paso = 270 / m; let x = 70
    v.forEach((w, i) => { const q = w.signo ? 1.05 + 0.32 * (m - 1) : 0.1 + 0.32 * i; if (ya(t, q)) pon(g, w.T, x, 1470 - paso * (i - 1 + pr(t, q + 0.03, 0.2, 'io5')), { ...st[i], s: st[i].s * z }); x += (an[i] + esp(i)) * z })
  })
}
