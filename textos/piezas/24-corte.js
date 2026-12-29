// 24 · Cortes entre frases: tinta o letra que tapa el plano y lo destapa en la toma siguiente
// En cada una, «cubre a – b» de la descripción son los segundos con el cuadro tapado entero: el cambio de toma va ahí adentro.
{ const { pieza, familia, escalon, fila, cinta, palabra, pon, acostado, sangra, mete, cajaDe, enCapa, imprenta, renglones, largoT, PAL, ya, pr, mix, rnd } = V9, { cos, sin, PI, abs } = Math
  familia('corte', 'Cortes entre frases', 'Letra o tinta que tapa el plano y lo destapa para cambiar de toma')

  const co = (n, def, fn) => pieza('t-corte-' + n, 'corte', { pal: 'plano', sobre: true, ...def }, fn)
  // tinta en un rectángulo cualquiera (cinta va siempre de lado a lado)
  const paño = (g, x0, y0, x1, y1, pal, fn) => { if (x1 - x0 > 0.5) g.recorta(q => q.rect(x0, y0, x1 - x0, y1 - y0), () => cinta(g, y0, y1, pal, fn)) }
  // dos tintas que se tocan se montan: la segunda va encima y no queda un pelo de plano en la junta
  const MONTA = 16
  const llena = (g, pal, fn) => cinta(g, 0, 1920, pal, fn)
  const quieto = (g, x, y, s, o) => escalon(g, x, y, s, { an: 950, a: 'i', sg: 'borde', seca: true, ...o, tt: renglones(s).flat().map(() => 0) })

  // el borde nunca frena del todo: cae, avanza despacio mientras se lee y sigue de largo
  co('telon', { hold: 1.4, que: 'La tinta cae desde arriba con la palabra pegada a su borde y sigue de largo por abajo; cubre 0,93 – 1,05', a: 'y|#entonces' }, (g, t, p) => {
    const y = 1430 * pr(t, 0.05, 0.12, 'out2') + 230 * pr(t, 0.05, 0.8, 'lin') + 3400 * pr(t, 0.78, 0.45, 'in2')
    cinta(g, y - 3000, y, 'tiza', () => sangra(g, () => quieto(g, 60, y - 330, p.a, { s: 330, tam: { 0: 330 }, alto: 520 })))
  })

  co('mordida', { hold: 1.3, que: 'Dos tintas entran por arriba y por abajo, se cierran como una mordida y cada una se lleva media palabra; cubre 0,22 – 0,82', a: 'pero' }, (g, t, p) => {
    const d = 960 * (1 - pr(t, 0.05, 0.17, 'in2') + pr(t, 0.82, 0.3, 'in2')), media = dy => () => fila(g, p.a, 40, 1040, 270 + dy, 1380)
    cinta(g, -d, 960 - d + (d ? 0 : MONTA), 'manteca', media(-d)); cinta(g, 960 + d, 1920 + d, 'manteca-n', media(d))
  })

  co('achata', { hold: 1.4, que: 'Un renglón nace como raya en el pecho, gana altura hasta tapar todo y se achata contra el techo; cubre 0,4 – 0,93', a: ['otra', 'cosa'] }, (g, t, p) => {
    const k = imprenta(t, 0.12, 0.3), q = imprenta(t, 0.92, 0.32), y0 = mix(1284, 0, k), y1 = mix(mix(1296, 1920, k), 0, q), n = p.a.length, m = 40 * k * (1 - q), al = (y1 - y0 - 2 * m) / n
    g.recorta(c => c.rect(0, 0, 1080 * pr(t, 0, 0.1), 1920), () => cinta(g, y0, y1, 'bermellon', () => p.a.forEach((s, i) => fila(g, s, 40, 1040, y0 + m + al * i + (i ? m / 5 : 0), al - (i ? m / 5 : 0)))))
  })

  // una «o» angosta de siete mil píxeles: cada costado tapa el cuadro y por el hueco se ve la toma
  co('trazo', { hold: 1.7, que: 'Una letra más grande que la pantalla cruza de derecha a izquierda: un costado tapa el cuadro y la toma nueva aparece por su hueco; cubre 0,23 – 0,33 y otra vez 1,28 – 1,37', a: 'o' }, (g, t, p) => {
    const st = { s: 7000, w: 900, an: 75, ls: 0, sx: 1.7 }, w = largoT(p.a, st), x = 540 + 4000 * (1 - pr(t, 0.02, 0.84, 'out')) - 60 * pr(t, 0.4, 0.8, 'lin') - 4300 * pr(t, 0.94, 0.7, 'in2')
    sangra(g, () => pon(g, p.a, x - w / 2, 960 + 0.27 * st.s, st, { c: PAL.bermellon.bg }))
  })

  // la palabra está impresa en las seis franjas a la vez: se lee cuando terminan de coincidir
  co('escalera', { hold: 1.5, que: 'Seis franjas entran por la izquierda, una detrás de otra, arman la palabra y salen por la derecha en el mismo orden; cubre 0,4 – 0,92', a: '#más|#tarde' }, (g, t, p) => {
    for (let i = 0; i < 6; i++) { const x = -1080 * (1 - pr(t, 0.03 + i * 0.034, 0.26, 'out5')) + 1080 * pr(t, 0.92 + i * 0.034, 0.26, 'in2'); if (abs(x) < 1079) g.en(x, 0, {}, () => paño(g, -1, i * 320, 1081, i * 320 + 320 + MONTA, 'pino', () => sangra(g, () => quieto(g, 60, 1110, p.a, { s: 420, an: 960, justo: true })))) }
  })

  co('tresgolpes', { hold: 0.9, que: 'Tres cuadros llenos, uno por sílaba, con las tintas dadas vuelta en cada golpe; cubre 0,05 – 0,65', a: ['a', 'ho', 'ra'] }, (g, t, p) => {
    const T = p.a.map((_, i) => 0.05 + i * 0.15), i = T.filter(q => ya(t, q)).length - 1
    if (i >= 0 && t < T[T.length - 1] + 0.3) llena(g, i % 2 ? 'tiza-n' : 'tiza', () => fila(g, p.a[i], 40, 1040, 40, 1840))
  })

  // los paños llegan vacíos; la palabra se abre desde la costura y se rompe por ahí mismo
  co('costura', { hold: 1.5, que: 'El cuadro se cierra desde los dos costados, de la unión sale una palabra parada y se parte cuando se separan; cubre 0,24 – 1,0', a: 'pausa' }, (g, t, p) => {
    const d = 540 * (1 - pr(t, 0.04, 0.2, 'in2') + pr(t, 1, 0.3, 'in2')), k = pr(t, 0.25, 0.2, 'out5')
    for (const l of [-1, 1]) g.en(l * d, 0, {}, () => paño(g, l < 0 ? 0 : 540, 0, l < 0 ? 540 + (d ? 0 : MONTA) : 1080, 1920, 'vino', () => k > 0.01 && g.en(540, 0, { sx: k }, () => g.en(-540, 0, {}, () => acostado(g, () => palabra(g, p.a, 960, 540, { s: 700, an: 1700, seca: true }))))))
  })

  co('crece', { hold: 1.4, que: 'La última palabra del pecho crece desde su lugar hasta que el trazo de una letra llena todo, y corta; cubre 1,03 – 1,17', a: 'listo' }, (g, t, p) => {
    if (t < 1.18) mete(g, cajaDe(p.a, 540, 1290, { s: 250, an: 900 }), { t0: 0.52, d: 0.5 }, () => palabra(g, p.a, 540, 1290, { s: 250, an: 900 }))
  })

  // la letra no se mueve: la descubre un borde del bloque y la tapa el otro
  co('barrido', { hold: 1.6, que: 'Un bloque macizo barre de izquierda a derecha con la letra quieta adentro; detrás viene la toma nueva; cubre 0,3 – 1,0', a: 'mientras|#tanto' }, (g, t, p) => {
    const x = -1500 + 1290 * pr(t, 0.05, 0.38, 'out') + 170 * pr(t, 0.2, 0.9, 'lin') + 1400 * pr(t, 0.92, 0.42, 'in2')
    paño(g, x, 0, x + 1500, 1920, 'vino-n', () => quieto(g, 60, 620, p.a, { s: 380, s2: 230, an: 960, justo: true }))
  })

  co('persiana', { hold: 1.5, que: 'Ocho renglones estirados bajan como listones, tapan de arriba abajo y se abren de abajo arriba; cubre 0,46 – 0,85', a: ['otro', 'chat'] }, (g, t, p) => {
    for (let i = 0; i < 8; i++) { const h = 240 * (pr(t, 0.04 + i * 0.036, 0.16, 'out') - pr(t, 0.85 + (7 - i) * 0.036, 0.16, 'in2')), y = i * 240; cinta(g, y, y + h + (h > 239 ? MONTA : 0), i % 2 ? 'pino' : 'pino-n', () => fila(g, p.a[i % p.a.length], 40, 1040, y + h * 0.09, h * 0.82)) }
  })

  // dos arcos de tinta hacen de párpados: abre a medias, vuelve a cerrar y recién la segunda vez abre del todo
  co('parpadeo', { hold: 1.5, que: 'La tinta se cierra como dos párpados, abre a medias, vuelve a cerrar con la hora puesta y abre en la otra toma; cubre 0,36 – 0,98', a: '#7|#a._m.' }, (g, t, p) => {
    const o = 1 - pr(t, 0.03, 0.1, 'in2') + 0.22 * (pr(t, 0.17, 0.1, 'out') - pr(t, 0.27, 0.08, 'in2')) + pr(t, 0.98, 0.36, 'in2'), h = 3600 * o, c = g.c; if (o >= 1) return
    c.save(); c.beginPath(); c.rect(-10, -10, 1100, 1940); if (o > 0) { c.moveTo(-260, 960); c.quadraticCurveTo(540, 960 - h, 1340, 960); c.quadraticCurveTo(540, 960 + h, -260, 960) } c.clip('evenodd')
    llena(g, 'tiza-n', () => ya(t, 0.35) && quieto(g, 60, 930, p.a, { s: 400, an: 960, justo: true, alto: 1400 })); c.restore()
  })

  // la palabra viaja con el tope de su columna y se queda a esa altura cuando la columna sigue
  co('columnas', { hold: 1.7, que: 'Cuatro columnas suben desde el pie a distinta altura, se emparejan tapando todo y bajan cada una a su ritmo; cubre 0,65 – 1,1', a: ['lun', 'mar', 'mié', 'jue'] }, (g, t, p) => {
    const n = p.a.length, an = 1080 / n, alto = [1010, 1560, 760, 1290]
    p.a.forEach((s, i) => { const h = alto[i % 4], baja = 1960 * pr(t, 1.1 + [0.1, 0, 0.16, 0.04][i % 4], 0.3 + [0.04, 0.02, 0, 0.12][i % 4], 'in2'), sube = pr(t, 0.03 + i * 0.03, 0.26, 'out5'), y = 1920 - h * sube - (1920 - h) * pr(t, 0.42 + i * 0.015, 0.18, 'io5') + baja
      paño(g, an * i, y, an * (i + 1) + (y < 1 ? MONTA : 0), 1921, i % 2 ? 'manteca' : 'manteca-n', () => sangra(g, () => acostado(g, () => palabra(g, s, h * sube - 50 - baja, an * (i + 0.5), { a: 'd', s: an * 1.1, an: 680, seca: true })))) })
  })

  // todos los renglones son la misma palabra aplastada; el que frena en el centro se abre y se vuelve a cerrar
  co('rebobina', { hold: 1.5, que: 'Los renglones pasan para arriba tan rápido que son rayas, uno frena y se lee, y siguen hasta salir; cubre 0,2 – 1,1', a: 'volvamos' }, (g, t, p) => {
    const L = 5600, y0 = 1920 - 3760 * pr(t, 0.03, 0.42, 'out') - 50 * pr(t, 0.4, 0.5, 'lin') - 3900 * pr(t, 0.88, 0.4, 'in2'), k = imprenta(t, 0.4, 0.2) - imprenta(t, 0.86, 0.16), h = mix(34, 760, k)
    cinta(g, y0, y0 + L, 'tiza-n', () => sangra(g, () => { for (let i = -13; i < 14; i++) { const a = i ? 8 + 30 * rnd(i + 20, 3) : h, y = y0 + L / 2 + i * 195 + Math.sign(i) * k * 330; if (y > -500 && y < 2400) fila(g, p.a, 40, 1040, y - a / 2, a) } }))
  })

  // la palabra va pegada al borde de arriba: el borde que sube es el que la echa del cuadro
  co('empujon', { hold: 1.6, que: 'La franja del pecho se ensancha para arriba, echa a su palabra del cuadro, tapa la cara ya vacía y se va por el techo; cubre 0,95 – 1,08', a: 'siguiente' }, (g, t, p) => {
    const a = 190 * pr(t, 0.03, 0.3, 'expo'), y0 = 1290 - a - 1500 * pr(t, 0.62, 0.34, 'in2'), y1 = 1290 + a + 440 * pr(t, 0.7, 0.2, 'in2') - 1930 * pr(t, 1.08, 0.36, 'in2')
    cinta(g, y0, y1, 'manteca', () => sangra(g, () => palabra(g, p.a, 540, y0 + a, { s: 270, an: 960, t0: 0.1 })))
  })

  // el punto se dibuja aparte, cuadrado, en el lugar exacto del punto de cada frase
  co('punto', { hold: 2.1, que: 'El punto final de la frase se agranda hasta cubrirlo todo y se achica hasta ser el punto de la frase siguiente; cubre 0,93 – 1,03', a: 'fin.', b: 'y ahora.' }, (g, t, p) => {
    const dos = ya(t, 0.98), dib = (s, z, ve) => { const T = s.replace(/\.$/, ''), q = cajaDe(s, 540, 1290, { s: z, an: 900 }), l = 0.2 * q.st.s, x = q.x0 + largoT(T, q.st) + 0.025 * q.st.s; if (ve) pon(g, T, q.x0, q.base, q.st); return [x + l / 2, q.base - l / 2, l] }
    const A = dib(p.a, 330, !dos), B = dib(p.b, 230, dos), P = dos ? B : A, k = dos ? 1 - pr(t, 1.06, 0.42, 'out') : pr(t, 0.52, 0.4, 'in2'), l = P[2] * (2100 / P[2]) ** k, c = pr(k, 0.2, 0.8, 'lin')
    g.rect(mix(P[0], 540, c) - l / 2, mix(P[1], 960, c) - l / 2, l, l, 0, g.P.ac)
  })

  // «mi·rá»: el punto separa los dos pisos
  co('negativo', { hold: 1.5, que: 'La palabra calada en la tinta deja ver la toma vieja; los huecos se cierran y, dada vuelta, la letra queda sobre la toma nueva; cubre 0,66 – 0,74', a: 'mi·rá' }, (g, t, p) => {
    const L = p.a.split('·'), al = 1840 / L.length, inv = ya(t, 0.76), k = inv ? 1 - imprenta(t, 1.04, 0.24) : 1 - pr(t, 0.52, 0.12, 'in2'), letra = c => L.forEach((s, i) => fila(g, s, 40, 1040, 40 + al * i + (al - 16) * (1 - k) / 2, (al - 16) * k, { c }))
    if (inv) return k > 0.01 && letra(PAL.tiza.bg)
    if (ya(t, 0.05)) enCapa(g, c => { llena(g, 'tiza'); c.globalCompositeOperation = 'destination-out'; if (k > 0.01) letra('#000') })
  })

  // dos rayos desde el mismo clavo: el primero cierra el cuadro y el segundo lo limpia
  co('diagonal', { hold: 1.7, que: 'Una tinta baja derecha, se le clava la punta izquierda y el otro lado sigue: el borde gira como una barrera, tapa y después limpia; cubre 0,58 – 1,05', a: 'frenemos|#acá' }, (g, t, p) => {
    const y = 1000 * pr(t, 0.03, 0.2, 'out'), a1 = PI / 2 * pr(t, 0.2, 0.38, 'inout'), a2 = PI * (pr(t, 1.05, 0.42, 'in2') - 0.5); if (a2 >= PI / 2) return
    g.recorta(c => { c.moveTo(-3, y); for (let i = 0; i <= 8; i++) { const a = mix(a2, a1 + 1e-3, i / 8); c.lineTo(-3 + 5000 * cos(a), y + 5000 * sin(a)) } c.closePath() }, () => llena(g, 'pino-n', () => sangra(g, () => quieto(g, 60, 1090 + y - 1000, p.a, { s: 400, s2: 240, an: 960, justo: true }))))
  })

  co('porrenglon', { hold: 1.7, que: 'La frase tapa el cuadro de a un renglón y la toma nueva aparece por los mismos renglones, en otro orden; cubre 0,78 – 1,03', a: ['hasta', 'acá el', 'problema'] }, (g, t, p) => {
    const n = p.a.length, al = 1920 / n, T = [0.03, 0.27, 0.62], sale = [2, 0, 1]
    p.a.forEach((s, i) => { const k = imprenta(t, T[i] ?? 0.62 + (i - 2) * 0.2, 0.16), q = imprenta(t, 1.05 + (sale[i] ?? i) * 0.13, 0.18), y0 = al * (i + q), y1 = al * (i + k); if (y1 - y0 > 1) cinta(g, y0, y1 + (k === 1 && !q ? MONTA : 0), i % 2 ? 'vino-n' : 'vino', () => fila(g, s, 40, 1040, y0 + 0.05 * (y1 - y0), 0.9 * (y1 - y0))) })
  })

  // primero se abre una rendija y se queda un instante; después las dos mitades se van
  co('guillotina', { hold: 1.5, que: 'El cuadro cubierto se parte por una recta: arriba sube, abajo baja y la palabra queda dividida entre las dos; cubre 0,03 – 0,68', a: '#en|#serio' }, (g, t, p) => {
    if (!ya(t, 0.03)) return; const d = 34 * pr(t, 0.68, 0.1, 'expo') + 1300 * pr(t, 0.94, 0.36, 'in2'), y = 1175
    const hoja = () => llena(g, 'bermellon', () => quieto(g, 45, 960, p.a, { s: 460, an: 990, justo: true, aire: 40 }))
    for (const l of [-1, 1]) g.en(0, l * d, {}, () => g.recorta(q => q.rect(0, l < 0 ? 0 : y, 1080, l < 0 ? y + (d ? 0 : MONTA) : 1920 - y), () => sangra(g, hoja)))
  })

  // «el» no cambia de lugar: el borde de la segunda tinta pasa por encima y donde decía lunes dice martes
  co('dostintas', { hold: 1.8, que: 'Una tinta tapa de abajo para arriba y otra viene pisándola: el día cambia bajo su borde y se lleva las dos; cubre 0,3 – 1,2', a: 'el', b: ['lunes', 'martes'] }, (g, t, p) => {
    const y1 = 1920 * (1 - pr(t, 0.03, 0.27, 'out')), y2 = 1920 * (1 - pr(t, 0.6, 0.3, 'inout')), fin = 1920 * (1 - pr(t, 1.2, 0.34, 'in2')), dia = i => () => { palabra(g, p.a, 60, 960, { a: 'i', voz: 'paso', s: 420, seca: true }); palabra(g, p.b[i], 60, 1300, { a: 'i', ancho: 75, s: 420, seca: true }) }
    cinta(g, y1, y2 + MONTA, 'manteca', dia(0)); cinta(g, y2, fin, 'bermellon', dia(1))
  })
}
