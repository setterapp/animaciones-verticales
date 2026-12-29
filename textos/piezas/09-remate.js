// 09 · Remates: el golpe que cierra un argumento a mitad de video. El mecanismo está en el silencio, el corte y lo que se vacía
{ const { pieza, familia, voz, escalon, fila, cinta, tintas, palabra, cajaDe, letras, acostado, sangra, enCapa, est, pon, ajusta, largoT, perfil, grueso, pisa, renglones, imprenta, temblor, ya, pr, mix, cl, rnd } = V9, { sin, cos, PI, max } = Math
  familia('remate', 'Remates', 'El golpe que cierra un argumento a mitad de video: silencio, corte y lo que se vacía')

  // renglones de Prensa con el alto de cada uno en px
  const pila = (g, L, hs, y = 40) => L.forEach((s, i) => { fila(g, s, 40, 1040, y, hs[i]); y += hs[i] + 8 * cl(hs[i] / 20) })
  const rem = (n, def, fn) => pieza('t-remate-' + n, 'remate', def, fn)

  // el segundo de cuadro vacío (1,65 a 2,65) es la pieza
  rem('vacio', { pal: 'manteca', hold: 4.2, que: 'Escalón: la frase queda sin terminar, el cuadro se vacía un segundo entero y «trabajo» cae solo abajo a la derecha', a: 'más setters|te dan|más', b: 'trabajo' }, (g, t, p) => {
    escalon(g, 65, 290, p.a, { a: 'i', arriba: true, s2: 230, an: 950, sg: 'borde', tt: [0, 0.14, 0.42, 0.54, 0.9], tf: 1.65 })
    if (!ya(t, 2.65)) return; const c = cajaDe(p.b, 1015, 1380, { a: 'd', s: 340, an: 950 })
    g.en(0, mix(-900, c.base, pr(t, 2.65, 0.26, 'in2')), { sy: 1 - 0.24 * sin(PI * cl((t - 2.91) / 0.17)) }, () => pon(g, c.T, c.x0, 0, c.st))
  })

  // dos mitades con su hueco y su corrimiento: el hueco llega a cero, el corrimiento nunca
  rem('quebrada', { pal: 'vino', hold: 3.8, que: 'Verbo: «cierra» está partida por una recta; las mitades se juntan una vez, no calzan y se vuelven a abrir', a: 'la cuenta|no', b: 'cierra' }, (g, t, p) => {
    escalon(g, 65, 290, p.a, { a: 'i', arriba: true, s2: 200, an: 950, alto: 340, sg: 'borde', aire: 44, tt: [0, 0, 0.3] })
    const k = pr(t, 1.3, 0.38, 'io5'), v = pr(t, 2.15, 0.3, 'expo'), hueco = mix(mix(90, 0, k), 110, v), corre = mix(mix(130, 58, k), 150, v) + 60 * temblor(t, 1.72, 0.3, 0.35), a = -0.16, m = 1800, Y = 1150
    const dib = () => g.en(540, 1190, { sy: 2.7 }, () => palabra(g, p.b, 0, 0, { s: 340, an: 805, seca: true }))
    for (const s of [-1, 1]) g.en(s * (corre * cos(a) - hueco * sin(a)) / 2, s * (corre * sin(a) + hueco * cos(a)) / 2, {}, () => g.recorta(q => [[-m, 0], [m, 0], [m, s * m], [-m, s * m]].forEach(([x, y], i) => q[i ? 'lineTo' : 'moveTo'](540 + x * cos(a) - y * sin(a), Y + x * sin(a) + y * cos(a))), dib))
  })

  rem('encima', { pal: 'tiza', hold: 3.8, que: 'Prensa: cuatro renglones llenan el cuadro con el argumento y el remate los deja como líneas en el techo', a: ['sueldo', 'comisión', 'curso', 'reemplazo'], b: ['y vendés', 'lo mismo'] }, (g, t, p) => {
    const k = imprenta(t, 1.95, 0.28), w = p.a.map((_, i) => i ? imprenta(t, 0.02 + i * 0.4) : 1), W = w.reduce((a, b) => a + b, 0), al = 1816, A = mix(al, 22 * p.a.length, k)
    pila(g, [...p.a, ...p.b], [...w.map(v => v / W * A), ...p.b.map(() => (al - A) / p.b.length)])
  })

  // lo de adentro está escrito desde antes, diminuto, en el trazo más grueso: la cámara va a buscarlo
  rem('adentro', { pal: 'bermellon', hold: 4.2, que: 'Verbo: la cámara se mete por el trazo más grueso de «llena» y adentro de la tinta estaba «de curiosos»', a: 'agenda', b: 'llena', c: 'de|#curiosos' }, (g, t, p) => {
    const c = cajaDe(p.b, 540, 1200, { s: 460, an: 950 }), [u, v, r] = grueso(c.T, c.st), x = c.x0 + u * c.st.s, y = c.base + v * c.st.s, S = 1150 / (r * c.st.s), k = pr(t, 1.3, 0.75, 'in')
    const dentro = () => escalon(g, 0, 0, p.c, { an: 950, s: 320, s2: 300, justo: true, seca: true, c: g.P.bg, tt: [0, 0, 0, 0] })
    if (k >= 1) { g.rect(0, 0, 1080, 1920, 0, g.P.tx); return g.en(540, 960, {}, dentro) }
    g.en(mix(x, 540, k), mix(y, 960, k), { s: S ** k }, () => { g.en(-x, -y, {}, () => { escalon(g, 65, 860, p.a, { a: 'i', s2: 270, an: 950 }); palabra(g, p.b, 540, 1200, { s: 460, an: 950, t0: 0.3 }) }); if (k > 0.1) g.en(0, 0, { s: 1 / S }, dentro) })
  })

  rem('ultima', { pal: 'tiza', hold: 4.2, que: 'Escalón: la frase se va de atrás para adelante, un renglón por golpe, y queda en pie «medilo»', a: '#medilo|antes de|contratar|a otra|persona' }, (g, t, p) => {
    const L = renglones(p.a), n = L.length, colores = L.flatMap((l, i) => l.map(() => i && ya(t, 2 + (n - 1 - i) * 0.3) ? g.P.bg : undefined))
    escalon(g, 65, 290, p.a, { a: 'i', arriba: true, s: 330, s2: 210, an: 950, justo: true, alto: 1220, colores, tt: [0, 0.4, 0.54, 0.72, 0.96, 1.06, 1.2] })
  })

  // el principio cambia de un corte; el final no se mueve ni un píxel en toda la pieza
  rem('rima', { pal: 'manteca', hold: 3.9, que: 'Relevo: el final «ás» queda clavado y enorme; arriba solo cambia el principio del verbo', a: 'y otra vez', b: ['contrat', 'form', 'pag', 'empez'], c: 'ás' }, (g, t, p) => {
    escalon(g, 65, 285, p.a, { a: 'i', arriba: true, s2: 180, an: 950, tt: [0, 0, 0] })
    const T = [0, 0.95, 1.65, 2.3], i = p.b.reduce((m, _, j) => ya(t, T[j] ?? 2.3 + (j - 3) * 0.6) ? j : m, 0), u = t - (T[i] ?? 0), k = i ? pr(u, 0.03, 0.16, 'expo') : 1, st = ajusta(p.b[i], est('fuerte', { s: 340 }), 950), fin = ajusta(p.c, est('fuerte', { s: 780 }), 950)
    pon(g, p.b[i], 65, 805 - 34 * (1 - k), { ...st, w: mix(420, st.w, k) }); pon(g, p.c, 65, 1490, fin)
  })

  // la cuarta entra en el mismo molde que las otras, y ahí lo rompe
  rem('formato', { pal: 'tiza', hold: 3.4, que: 'Prensa: tres verbos con la misma caja exacta; el cuarto rompe el molde y se sale por el pie', a: ['llegan', 'leen', 'dudan'], b: 'se van' }, (g, t, p) => {
    p.a.forEach((s, i) => ya(t, i * 0.45) && fila(g, s, 65, 700, 280 + i * 190, 172)); const t0 = p.a.length * 0.45, y = 280 + p.a.length * 190, k = imprenta(t, t0 + 0.42, 0.3)
    if (ya(t, t0)) fila(g, p.b, mix(65, 40, k), mix(700, 1040, k), y, mix(172, 2150 - y, k))
  })

  // cada uno se aplasta con el peso de los de arriba, empezando por el de abajo; los demás bajan y también pierden alto
  rem('derrumbe', { pal: 'vino', hold: 4, que: 'Escalón: cada renglón cede bajo el peso de los de arriba hasta que entre todos no suman una línea', a: 'probaste con', b: ['planilla', 'grupo', 'curso', 'bono'] }, (g, t, p) => {
    escalon(g, 65, 285, p.a, { a: 'i', arriba: true, s2: 158, an: 950, alto: 190, sg: 'borde', tt: [0, 0] })
    const n = p.b.length, cede = p.b.map((_, i) => 1.75 + 0.42 * (n - 1 - i) - 0.03 * (n - 1 - i) ** 2); let Y = 1500
    const F = p.b.map(T => { const q = est('fuerte', { s: 100 }), s = Math.min(430, 95000 / largoT(T, q)), f = perfil(T, q); return { T, st: { ...q, s }, bot: max(0, f.bot) * s, h: (f.top + max(0, f.bot)) * s } }), z = Math.min(1.25, 920 / F.reduce((a, f) => a + f.h + 16, 0))
    for (let i = n - 1; i >= 0; i--) { const f = F[i], golpes = cede.filter((q, j) => j > i).reduce((a, q) => a * mix(1, 0.8, pr(t, q + 0.1, 0.12, 'out2')), z), k = pr(t, cede[i], 0.22, 'in2'), h = mix(f.h * golpes, 15, k)
      if (ya(t, 0.25 + i * 0.2)) g.en(65, Y, { sy: h / f.h }, () => pon(g, f.T, 0, -f.bot, f.st)); Y -= h + mix(18, 9, k) }
  })

  rem('tresveces', { pal: 'bermellon', hold: 3.2, que: 'Verbo: la misma palabra en el mismo sitio; con cada vuelta de tintas pierde ancho hasta quedar en un palo', a: 'repetís' }, (g, t, p) => {
    const T = [0, 0.85, 1.4, 1.85], an = [1000, 560, 230, 40]; tintas(g, T.slice(1)); const i = T.filter(q => ya(t, q)).length - 1, w = mix(an[max(0, i - 1)], an[i], pr(t, T[i], 0.1))
    fila(g, p.a, 540 - w / 2, 540 + w / 2, 290, 1220); if (w < 42) g.rect(540 - w / 2, 290, w, 1220, 0, g.P.tx)
  })

  // se cruzan por el medio; en el cruce cambia la terminación y la frase dice lo contrario
  rem('cruce', { pal: 'tiza', hold: 4.2, que: 'Escalón: las dos palabras se cruzan de renglón y la frase se da vuelta', a: ['vendés', 'vender'], b: ['pagar', 'pagás'], c: 'para' }, (g, t, p) => {
    const k = pr(t, 1.6, 0.6, 'io5'), j = k > 0.5 ? 1 : 0, va = (s, a, x, y0, y1, t0) => palabra(g, s, x, mix(y0, y1, k), { a, s: 330, an: 950, t0 })
    pisa(g, () => { va(p.a[j], 'i', 65, 560, 1330, 0); if (ya(t, 0.4)) palabra(g, p.c, 540, 950, { s: 230, voz: 'paso', seca: true }) }, () => va(p.b[j], 'd', 1015, 1330, 560, 0.6))
  })

  // sombra ancha y baja detrás de la letra suelta: sobre la remera no se ve; en un plano claro la sostiene
  const capa = (g, fn) => { if (g._ni) return fn(); enCapa(g, fn, false); const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.62)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore() }

  // sube en fina, sin apuro, y se planta en gruesa
  rem('vertical', { pal: 'plano', sobre: true, hold: 3.6, que: 'Escalón: el veredicto sube acostado por el costado de la cabeza, en fina, y al llegar se planta en gruesa', a: 'innecesario' }, (g, t, p) => capa(g, () => acostado(g, () => {
    const st = ajusta(p.a, est('fuerte', { s: 232 }), 1190), k = pr(t, 0, 1.45, 'sua'), q = pr(t, 1.7, 0.2, 'expo'), fina = { ...st, s: st.s * 0.8, w: 340, an: 75 }, x = mix(-largoT(p.a, fina) - 40, 420, k)
    pon(g, p.a, x, 228, { s: mix(fina.s, st.s, q), w: mix(340, st.w, q), an: mix(75, st.an, q), ls: st.ls })
  })))

  rem('dostiempos', { pal: 'plano', sobre: true, hold: 4.4, que: 'Voz: la primera mitad se dice chica; silencio, y la segunda cae en el mismo lugar al doble de cuerpo', a: 'trabajás para|tu equipo', b: 'y tu equipo,|para #cobrar' }, (g, t, p) => capa(g, () => {
    voz(g, 540, 1290, p.a, { s: 96, pend: 0, tt: [0, 0.3, 0.5, 0.62], tf: 1.4 }); if (ya(t, 1.8)) voz(g, 540, 1290, p.b, { s: 168, crece: 1.12, pend: 0, tt: [1.8, 1.86, 2, 2.5, 2.76] })
  }))

  // dos golpes de prensa: el primero lo baja al pecho, el segundo lo deja en chapa contra su borde de abajo
  rem('sello', { pal: 'plano', sobre: true, hold: 3, que: 'Prensa: un renglón altísimo tapa medio cuadro, baja de un golpe y con otro queda como una chapa en el pecho', a: 'hacé la cuenta' }, (g, t, p) => {
    const y1 = mix(1060, 1480, imprenta(t, 0.2, 0.2)), y0 = mix(0, 1090, imprenta(t, 0.23, 0.2)) + 170 * imprenta(t, 1.05, 0.22), m = mix(40, 28, cl(t / 0.5)); cinta(g, y0, y1, 'bermellon', () => fila(g, p.a, 40, 1040, y0 + m, y1 - y0 - 2 * m))
  })

  // la porción se cae y lo que queda, al juntarse, es otra palabra: gan[anci]a. Pide una palabra que lleve otra adentro; el punto · marca la porción
  rem('tajada', { pal: 'pino', hold: 4.6, que: 'Verbo: a «ganancia» le sacan una porción, la porción se cae y lo que queda se junta y dice «gana»; abajo, quién', a: 'gan·anci·a', b: 'tu setter|con cada comisión' }, (g, t, p) => {
    const [A, B = '', C = ''] = p.a.split('·'), st = { ...ajusta(A + B + C, est('fuerte', { s: 340 }), 950), sy: 2.7 }, x1 = 65 + largoT(A + B, st) - largoT(B, st), x2 = 65 + largoT(A + B + C, st) - largoT(C, st), junto = 65 + largoT(A + C, st) - largoT(C, st)
    const y = 795, cae = 70 * pr(t, 1, 0.3, 'expo') + 1500 * pr(t, 1.6, 0.36, 'in2') // se desprende, cuelga un instante y se va
    pon(g, A, 65, y, st); pon(g, C, mix(x2, junto, pr(t, 2.1, 0.28, 'io5')), y, st); if (cae < 1500) sangra(g, () => pon(g, B, x1, y + cae, st))
    escalon(g, 65, 1010, p.b, { a: 'i', arriba: true, s2: 250, tam: { 1: 112 }, an: 950, sg: 'borde', aire: 40, tt: [2.6, 2.74, 3.2, 3.32, 3.46] })
  })

  // dos mordidas: la primera corta los renglones por la mitad, la segunda los deja afuera
  rem('guillotina', { pal: 'manteca', hold: 3.8, que: 'Prensa: el cuadro se cierra desde arriba y desde abajo hasta dejar solo el renglón del medio', a: ['más leads', 'misma caja', 'más horas'] }, (g, t, p) => {
    const w = p.a.map((_, i) => i ? imprenta(t, 0.05 + i * 0.38) : 1), W = w.reduce((a, b) => a + b, 0), k = 350 * imprenta(t, 1.75, 0.2) + 370 * imprenta(t, 2.2, 0.2); let y = 40
    // las hojas aprietan un poco al del medio, así no se le pegan
    p.a.forEach((s, i) => { const h = w[i] / W * 1824, a = i === 1 ? max(y, k + 40) : y, b = i === 1 ? Math.min(y + h, 1880 - k) : y + h; fila(g, s, 40, 1040, a, b - a); y += h + 8 * cl(h / 20) }); if (k > 0) { g.rect(0, 0, 1080, k, 0, g.P.tx); g.rect(0, 1920 - k, 1080, k, 0, g.P.tx) }
  })

  rem('caen', { pal: 'tiza', hold: 4, que: 'Verbo: las letras de «todos» se caen de a una, salteadas, y queda una sola que no se mueve', a: 'se fueron', b: 'todos' }, (g, t, p) => {
    escalon(g, 65, 290, p.a, { a: 'i', arriba: true, s2: 200, an: 950, alto: 220, sg: 'borde', tt: [0, 0.14] }); if (!ya(t, 0.45)) return
    const c = cajaDe(p.b, 540, 1010, { s: 340, an: 950 }), n = [...c.T].length, queda = Math.floor(n * 0.6), orden = [...Array(n).keys()].filter(i => i !== queda).sort((a, b) => rnd(a, 3) - rnd(b, 3))
    letras(g, c.T, 540, 1010, { ...c.st, sy: 2.4 }, i => { const k = i === queda ? 0 : max(0, t - 1.35 - orden.indexOf(i) * 0.26); return { dy: 13 * k * k, r: (rnd(i, 2) - 0.5) * 4 * k * k } }, { fija: true })
  })

  // cada franja que se abre deja a la anterior en una línea
  rem('franjas', { pal: 'plano', sobre: true, hold: 4, que: 'Banda: tres franjas se cierran una detrás de otra, cada una más finita, y la última queda abierta con la conclusión', a: ['más turnos', 'más chats', 'más control'], b: 'mismas ventas' }, (g, t, p) => {
    const L = [...p.a, p.b], n = L.length, T = L.map((_, i) => 0.05 + i * 0.7 - i * i * 0.03), abre = i => i === n - 1 ? 330 : 290 - i * 70; let y = 1110
    L.forEach((s, i) => { const h = mix(abre(i) * pr(t, T[i], 0.22, 'expo'), 14, i < n - 1 ? pr(t, T[i + 1], 0.22, 'expo') : 0); cinta(g, y, y + h, i === n - 1 ? 'bermellon' : i % 2 ? 'manteca-n' : 'manteca', () => h > 60 && fila(g, s, 40, 1040, y + 26, h - 52)); y += h })
  })

  // cada vuelta escribe con menos voz; la tercera el verbo no llega y el hueco se cierra
  rem('doble', { pal: 'manteca', hold: 5, que: 'Relevo: la misma frase tres veces; «escribe» va grueso, después en un hilo, y la tercera no llega y los renglones se juntan', a: 'tu lead', b: 'escribe', c: ['y nadie', 'contesta'] }, (g, t, p) => {
    const C = [0, 1.5, 2.65], v = C.filter(q => ya(t, q)).length - 1, u = t - C[v], paso = est('paso', { s: 236 }), f = ajusta(p.b, est('fuerte', { s: 340 }), 950), sube = 300 * pr(t, 3.75, 0.32, 'io5')
    const di = (s, y, q, t0) => { if (!ya(u, t0)) return; const k = q === f ? pr(u, t0 + 0.05, 0.16, 'expo') : 1; pon(g, s, 65, y, q === f ? { ...f, w: mix(480, f.w, k) } : ajusta(s, q, 950)) }
    di(p.a, 660, paso, 0); if (v < 2) di(p.b, 950, v ? { ...f, w: 240, an: 78 } : f, 0.2); p.c.forEach((s, i) => di(s, 1225 + i * 225 - sube, paso, 0.48 + i * 0.2))
  })

  // letra sobre letra: las iguales se funden; las distintas se reparten el alto y se leen las dos. Pide dos palabras con la misma cantidad de letras
  rem('pisado', { pal: 'bermellon', hold: 4, que: 'Verbo: «controlar» sube y calza sobre «contratar»; las letras iguales se funden y las distintas comparten el lugar', a: 'contratar', b: 'controlar' }, (g, t, p) => acostado(g, () => {
    const st = { ...ajusta(p.a, est('fuerte', { s: 620 }), 1780), sy: 1.7 }, z = st.s, B = [...p.b], k = pr(t, 1.3, 0.42, 'io5'), baja = 1300 * (1 - k), X = letras(g, p.a, 960, 615, st, () => ({ o: 0 })).letras
    X.forEach((c, i) => { const a = [...p.a][i], b = B[i], otra = b && a !== b, m = otra ? pr(t, 1.46, 0.26, 'io5') : 0
      pon(g, a, c.x0, c.base - 0.57 * z * m, { ...st, sy: mix(1.7, 0.68, m) }); if (b && k > 0 && k < 1 || otra && k > 0) pon(g, b, c.cx - largoT(b, st) / 2, c.base + baja, { ...st, sy: otra ? 0.68 : 1.7 }) })
  }))

  // la franja se lleva la frase al piso; del golpe sale la palabra fuerte
  rem('piso', { pal: 'plano', sobre: true, hold: 3.8, que: 'Banda: la franja cae del pecho al borde de abajo, choca, y con el golpe «pagás igual» salta afuera', a: 'y a fin de mes', b: '#pagás|#igual' }, (g, t, p) => {
    const t1 = 1.45, y = mix(1200, 1730, pr(t, t1 - 0.32, 0.32, 'in2')) + 300 * temblor(t, t1, 0.06, 0.25), h = 190 * pr(t, 0, 0.2, 'expo'), s = mix(1960, 1290, pr(t, t1, 0.42, 'out5'))
    if (ya(t, t1)) capa(g, () => escalon(g, 540, s, p.b, { an: 880, s: 220, justo: true, alto: 390, seca: true, tt: [0, 0] }))
    cinta(g, y, y + h + (y > 1700 ? 60 : 0), 'manteca', () => palabra(g, p.a, 540, y + 92, { voz: 'paso', w: 560, s: 150, an: 960, seca: true }))
  })
}
