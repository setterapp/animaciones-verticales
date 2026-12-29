// 25 · Cierres: los últimos dos segundos del video. Qué hacer, qué recordar y cómo se apaga; veinte finales que no terminan todos en una firma
{ const { pieza, familia, voz, escalon, armado, prensa, fila, tintas, letras, enCapa, est, pon, ajusta, largoT, perfil, imprenta, relevo, cinta, palabra, renglones, compas, alfa, ya, pr, mix, cl } = V9, { sin, PI, max, floor } = Math
  familia('cierre', 'Cierres', 'Los últimos dos segundos del video: qué hacer, qué recordar, cómo se apaga')

  const cie = (n, def, fn) => pieza('t-cierre-' + n, 'cierre', def, fn)
  // capa: sombra ancha y baja detrás de la letra suelta. Sobre la remera no se ve; en un plano claro la sostiene
  const capa = (n, def, fn) => cie(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.62)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })
  // letra fuerte estirada a lo alto: { T, st, top } con top = alto de la tinta sobre la línea, en px
  const alta = (T, sy, an = 950, s = 420, o) => { const st = { ...ajusta(T, est('fuerte', { s, ...o }), an), sy }; return { T, st, w: largoT(T, st), top: perfil(T, st).top * st.s * sy } }

  // el punto cae solo a la derecha y espera; el resto frena justo contra él
  cie('firma', { pal: 'vino', hold: 3.4, que: 'Verbo: «.com» cae primero, solo; el resto del nombre llega por la izquierda y frena donde el punto lo espera', a: 'tumarca.com' }, (g, t, p) => {
    const i = p.a.lastIndexOf('.'), n = i > 0 ? i : max(1, p.a.length - 3), { st, w } = alta(p.a, 1.5, 950, 420, { w: 780, ls: 0.004 }), fin = p.a.slice(n), base = 1330, x = 65 + w - largoT(fin, st)
    g.en(x, base - 1500 * (1 - pr(t, 0, 0.32, 'in2')), { sy: 1 - 0.2 * sin(PI * cl((t - 0.32) / 0.16)) }, () => pon(g, fin, 0, 0, st))
    if (t > 1.1) pon(g, p.a.slice(0, n), 65 - 1050 * (1 - pr(t, 1.1, 0.5, 'out5')), base, st)
  })

  capa('comenta', { hold: 4.2, que: 'Relevo: «comentá» queda fija y en el hueco late la palabra: aparece, se va un instante y vuelve más ancha', a: 'comentá', b: 'RECURSO' }, (g, t, p) => {
    palabra(g, p.a, 540, 1165, { voz: 'paso', s: 128, an: 900, seca: true })
    const T = [0.45, 1.05, 1.65, 2.3], an = [300, 500, 720, 950], i = T.filter(q => ya(t, q)).length - 1; if (i < 0 || i < 3 && t > T[i + 1] - 0.14) return
    const w = an[i] * mix(0.8, 1, pr(t, T[i], 0.16, 'expo')); fila(g, p.b, 540 - w / 2, 540 + w / 2, 1262, 190)
  })

  // el último fotograma es igual al primero: en Instagram el video vuelve a arrancar sin que se note
  cie('bucle', { pal: 'tiza', hold: 3.8, que: 'Escalón: «empezar» sube al techo y corta lo que encuentra; termina en el lugar exacto del primer fotograma', a: 'y|vuelta a', b: 'empezar' }, (g, t, p) => {
    const { st, w, top } = alta(p.b, 2.3), arriba = 280 + top, base = mix(arriba, 1490, pr(t, 0.3, 0.34, 'in2') - pr(t, 2.35, 0.55, 'io5'))
    g.recorta(q => q.rect(0, 0, 1080, base - top - 14), () => escalon(g, 65, 285, p.a, { a: 'i', arriba: true, s2: 262, an: 950, alto: 720, sg: 'borde', tt: [0.8, 0.98, 1.24] }))
    pon(g, p.b, 540 - w / 2, base, st)
  })

  // de la letra más lejana al centro hasta la del medio: primero se queda sin grosor y después se corta
  cie('apaga', { pal: 'pino', hold: 3.8, que: 'Verbo: la frase pierde el grosor de afuera hacia adentro y con el último trazo se apaga también el fondo', a: '#eso|#era|#todo' }, (g, t, p) => {
    const B = escalon(g, 65, 900, p.a, { a: 'i', s: 420, an: 950, justo: true, alto: 1200, o: 0, tt: [0] }), L = B.palabras.flatMap((q, j) => { let x = q.x0; return [...q.T].map((ch, i) => { const w = largoT(ch, q.st), r = { j, i, d: Math.hypot(x + w / 2 - 540, (q.base - q.st.s * 0.27 - B.cy) * 0.8) }; x += w; return r }) }).sort((a, b) => b.d - a.d)
    const paso = 1.25 / L.length, fin = 1 + 1.25 + 0.75; if (ya(t, fin)) return g.rect(0, 0, 1080, 1920, 0, '#0D0F18')
    B.palabras.forEach((q, j) => letras(g, q.T, q.x0, q.base - q.st.s * 0.35, q.st, i => { const u = t - 1 - paso * L.findIndex(l => l.j === j && l.i === i), k = pr(u, 0, 0.5, 'sua'); return { w: mix(880, 200, k), o: u < 0.75 + paso * 0.9 ? 1 : 0 } }, { a: 'i', fija: true }))
  })

  // el signo que cierra no está: la línea la completa el que mira
  cie('tarea', { pal: 'tiza', hold: 5.6, que: 'Escalón: tres instrucciones arriba y, abajo de todo, un signo de apertura con el renglón libre para contestar', a: ['abrí un chat de ayer,', 'leé el último mensaje.', '¿de quién es?'], b: '¿' }, (g, t, p) => {
    const T = [[0, 0.1, 0.24, 0.42, 0.5], [1.15, 1.3, 1.38, 1.66], [2.45, 2.6, 2.86]], y1 = p.a.reduce((y, s, i) => escalon(g, 65, y, s, { a: 'i', arriba: true, s2: 118, an: 950, tt: T[i] ?? [3] }).y1 + 62, 285)
    if (!ya(t, 3.35)) return; const f = perfil(p.b, est('fuerte')), st = est('fuerte', { s: Math.min(640, (1490 - y1) / (f.top + f.bot)) }), k = pr(t, 3.4, 0.16, 'expo'); pon(g, p.b, 65, 1490 - f.bot * st.s, { ...st, w: mix(420, 880, k), an: mix(95, 125, k) })
    const x = 65 + largoT(p.b, st) + 40; g.rect(x, 1440, (1015 - x) * pr(t, 3.65, 0.45, 'io5'), 26, 0, g.P.tx)
  })

  cie('invierte', { pal: 'manteca', hold: 3.6, que: 'Prensa: vuelve la primera frase del video con las tintas al revés; el renglón del medio ya no está y los otros dos cierran', a: ['tu equipo', 'no', 'contesta'] }, (g, t, p) => {
    tintas(g, 1.75); const m = p.a.length >> 1
    prensa(g, p.a, { d: 0.3, tt: [...p.a.map((_, i) => i * 0.3), 1.7], altos: [...p.a.map((_, j) => p.a.map((_, i) => i > j ? 0 : i === m ? 1.7 : 1)), p.a.map((_, i) => i === m ? 0 : 1)] })
  })

  // siete listones; el que tiene el pedido se cierra un segundo más tarde que los demás
  cie('persiana', { pal: 'vino', hold: 4.1, que: 'Banda: el cuadro se cierra por franjas desde arriba y la última que queda abierta tiene el pedido', a: 'si te|sirvió', b: '#guardalo' }, (g, t, p) => {
    escalon(g, 65, 285, p.a, { a: 'i', arriba: true, s2: 330, an: 950, alto: 780, sg: 'borde', tt: [0, 0.14, 0.32] }); escalon(g, 540, 1320, p.b, { an: 950, s: 300, tt: [0.85] })
    const Y = [0, 230, 460, 690, 920, 1150, 1490, 1705, 1920], orden = [0, 1, 2, 3, 4, 6, 7, 5]
    orden.forEach((j, i) => { const k = pr(t, 1.55 + i * 0.13 + (i === 7 ? 0.95 : 0), 0.24, 'expo'); if (k > 0) g.rect(0, Y[j], 1080, (Y[j + 1] - Y[j]) * k + (k > 0.98 ? 3 : 0), 0, g.P.tx) })
  })

  // cada eco llega con menos volumen; al final queda la letra fina y solo se mueve el renglón
  capa('seguime', { hold: 4.6, que: 'Voz: la última palabra se repite cada vez más bajito, hasta que lo único que queda es el vaivén del renglón', a: 'seguime: hablo|de esto', b: 'a diario' }, (g, t, p) => {
    voz(g, 540, 1160, p.a, { s: 104, tt: [0.05, 0.4, 0.66, 0.78] })
    const T = [1.1, 1.85, 2.5, 3.05, 3.5], F = [1, 0.62, 0.34, 0.12, 0], i = T.filter(q => ya(t, q)).length - 1, u = t - (T[i] ?? 9), e = i < 0 ? 0 : F[i] * pr(u, 0, 0.12) * (1 - pr(u, 0.26, 0.34, 'sua')), z = ajusta(p.b, est('fuerte', { s: 206 }), 900), st = { ...z, s: z.s * mix(0.8, 1, e), w: mix(240, 880, e), an: mix(78, z.an, e) }
    pon(g, p.b, 540 - largoT(p.b, st) / 2, 1465 - (i < 0 ? 0 : 26 * sin(PI * cl(u / 0.42))), st, { o: i < 0 ? 0.5 : 1 })
  })

  // arrancan pegadas y se van a puntas opuestas: el silencio del medio es la pregunta
  cie('opuestas', { pal: 'tiza', hold: 3.8, que: 'Escalón: dos opciones del mismo tamaño se separan a puntas opuestas del cuadro; ninguna gana y así se queda', a: '#seguir|#persiguiendo', b: '#armar_el|#sistema' }, (g, t, p) => {
    const o = { an: 830, s: 300, justo: true, alto: 520 }, ha = armado(p.a, o).h, hb = armado(p.b, o).h, k = pr(t, 1.8, 0.6, 'io5')
    escalon(g, 65, mix(900 - ha - 20, 285, k), p.a, { ...o, a: 'i', arriba: true, tt: [0, 0.2] }); escalon(g, 1015, mix(920, 1500 - hb, k), p.b, { ...o, a: 'd', arriba: true, tt: [0.8, 1] })
  })

  // cada renglón empuja a los de arriba; el último se corta en mitad de una letra, como un audio que se corta, y no pasa nada más
  cie('interrumpe', { pal: 'bermellon', hold: 3.8, que: 'Escalón: la frase sube a empujones y se corta en la mitad de una palabra; el cuadro queda quieto esperando', a: ['lo primero', 'que tenés', 'que mirar es'], b: 'cuántos' }, (g, t, p) => {
    const L = p.a.map(s => [s, ajusta(s, est('paso', { s: 236 }), 950), 232]), { st, w, top } = alta(p.b, 1.7), n = max(1, floor([...p.b].length * 0.6)), hasta = 65 + largoT([...p.b].slice(0, n).join(''), st) + 0.7 * largoT([...p.b][n], st), T = [0, 0.42, 0.8, 1.45], t1 = T[p.a.length] ?? 1.45; let y = 1440
    // el lugar se abre justo antes de que entre el renglón, así no se pisan
    if (ya(t, t1)) g.recorta(q => q.rect(0, 0, hasta, 1920), () => pon(g, p.b, 65, y, st)); y -= (top + 60) * pr(t, t1 - 0.12, 0.13, 'io5')
    for (let i = L.length - 1; i >= 0; i--) { const [s, q, al] = L[i], ti = T[i] ?? 1.2; if (ya(t, ti)) pon(g, s, 65, y, q); if (i) y -= al * pr(t, ti - 0.12, 0.13, 'io5') }
  })

  // baja media altura, vuelve a su sitio y ahí se corta; después saluda la que sigue
  capa('saludo', { hold: 3.6, que: 'Verbo: la palabra se despide letra por letra: cada una baja, vuelve y se corta en orden, hasta la última', a: 'chau' }, (g, t, p) => {
    const { st } = alta(p.a, 1, 900, 380), paso = 1.2 / [...p.a].length; letras(g, p.a, 540, 1290, st, i => { const u = t - 0.95 - i * paso, e = pr(u, 0, 0.42, 'lin'); return { dy: 0.42 * sin(PI * e) ** 2, o: e < 1 ? 1 : 0, w: mix(480, 880, pr(t, 0.05, 0.16, 'expo')) } }, { fija: true })
  })

  // cada idea tuvo el cuadro entero; juntas, cada una ocupa lo que vale
  cie('resume', { pal: 'tiza', hold: 4.4, que: 'Prensa: las tres ideas pasan a cuadro lleno por corte y en el cuarto cuadro conviven, cada una con su alto', a: ['medí', 'ordená', 'contestá'] }, (g, t, p) => {
    const n = p.a.length, tp = n * 0.72, i = Math.min(n - 1, floor(t / 0.72 + 1e-6)); if (t < tp) return fila(g, p.a[i], 40, 1040, 40, 1840)
    const k = imprenta(t, tp, 0.34), v = p.a.map((_, j) => 1.7 ** j), S = v.reduce((a, b) => a + b, 0), al = 1840 - 14 * (n - 1) * k; let y = 40
    p.a.forEach((s, j) => { const h = al * mix(j === n - 1 ? 1 : 0, v[j] / S, k); fila(g, s, 40, 1040, y, h); y += h + 14 * k })
  })

  // la palabra vieja se abre como una puerta, con la bisagra a la izquierda; detrás estaba «vos», chico y con lugar de sobra
  cie('puerta', { pal: 'manteca', hold: 4, que: 'Relevo: «tu setter» se abre como una puerta y en su lugar queda «vos», más chico, con todo el hueco alrededor', a: 'el que|decide es', b: '#tu|#setter', c: 'vos' }, (g, t, p) => {
    escalon(g, 65, 285, p.a, { a: 'i', arriba: true, s2: 190, an: 950, alto: 380, sg: 'borde', tt: [0, 0.1, 0.24, 0.5] }); const k = pr(t, 1.75, 0.55, 'io5'), x = 65 + 950 * (1 - k)
    if (k > 0) g.recorta(q => q.rect(x + mix(20, -20, k), 0, 1080, 1920), () => pon(g, p.c, 65, 1488, ajusta(p.c, est('fuerte', { s: 260 }), 700)))
    if (k < 0.995) g.en(65, 0, { sx: 1 - k }, () => escalon(g, 0, 730, p.b, { a: 'i', arriba: true, s: 420, an: 950, justo: true, alto: 800, tt: [0.72, 0.86] }))
  })

  // el renglón vacío es el de los comentarios
  cie('pregunta', { pal: 'plano', sobre: true, hold: 4.2, que: 'Banda: franja con una pregunta para los comentarios; al terminar de leerse se le abre otro renglón debajo, vacío', a: '¿cuántos chats|tenés sin abrir?' }, (g, t, p) => {
    const a = 1090, h = 286 * pr(t, 0.02, 0.3, 'expo'), k = pr(t, 2.1, 0.5, 'expo'); cinta(g, a, a + h, 'manteca', () => escalon(g, 65, a + 143, p.a, { a: 'i', an: 950, s: 132, s2: 132, alto: 226, sg: 'borde', voces: { paso: { w: 620 } }, tt: [0.12, 0.4, 0.85, 1.05, 1.2] }))
    // una barra que late en el renglón vacío: ahí falta lo que escribe el que mira
    if (k > 0) cinta(g, a + 298, a + 298 + 150 * k, 'manteca', () => { if (ya(t, 2.65) && floor((t - 2.65) / 0.42) % 2 === 0) g.rect(68, a + 327, 20, 92, 0, g.P.tx) })
  })

  // se despejan los dos de arriba, y el que queda señala con su propia letra
  capa('baja', { hold: 4.2, que: 'Escalón: los renglones caen de a uno por el pie; «abajo» frena en el pecho y su jota sigue bajando hacia la descripción', a: ['el paso a paso', 'está escrito'], b: 'abajo' }, (g, t, p) => {
    const n = p.a.length; p.a.forEach((s, i) => { if (ya(t, i * 0.5)) pon(g, s, 65, 1210 + i * 134 + 900 * pr(t, 1.6 + (n - 1 - i) * 0.16, 0.36, 'in2'), ajusta(s, est('paso', { s: 142, w: 520 }), 950)) })
    if (!ya(t, 2.05)) return; const { st } = alta(p.b, 1, 950, 330), L = [...p.b], j = L.findIndex(q => /[jpqgy]/.test(q)), k = pr(t, 2.5, 0.42, 'io5')
    letras(g, p.b, 65, mix(1100, 1290, pr(t, 2.05, 0.3, 'out')), st, i => i === j ? { sy: 1 + 0.75 * k, dy: 0.75 * 0.74 * k } : {}, { a: 'i' })
  })

  // la franja es un rodillo: pasa una vez, deja el nombre puesto y no vuelve
  capa('dominio', { hold: 4, que: 'Banda: una franja parada cruza el pecho de lado a lado, deja el nombre a su paso y sigue de largo', a: 'tumarca.com', b: 'contesta, califica|y agenda' }, (g, t, p) => {
    const { T, st, w } = alta(p.a, 1.35, 930, 420, { w: 800, ls: 0.004 }), x = mix(-190, 1100, pr(t, 0.1, 0.75, 'sua')); g.recorta(q => q.rect(0, 0, x + 20, 1920), () => pon(g, T, 540 - w / 2, 1270, st))
    if (x < 1090) g.rect(x, 1070, 170, 270, 0, g.P.ac); escalon(g, 540 - w / 2, 1325, p.b, { a: 'i', arriba: true, s2: 96, an: 930, sg: 'borde', tt: [1.3, 1.75, 2.25, 2.35] })
  })

  // lo que se promete para mañana queda cortado por la mitad en el mismo golpe
  cie('manana', { pal: 'tiza', hold: 4.2, que: 'Relevo: «hoy» se tacha y del tachón sale «mañana»; en ese golpe «la otra mitad» se queda sin su mitad de abajo', a: '[]|te cuento', b: ['hoy', 'mañana'], c: 'la otra|mitad' }, (g, t, p) => {
    relevo(g, 65, 560, p.a, p.b, { por: 'tacha', a: 'i', s: 340, an: 950, tt: [2.1] }); const o = { a: 'i', arriba: true, s2: 270, an: 950, sg: 'borde', tt: [0.5, 0.62, 0.86] }, c = escalon(g, 65, 960, p.c, { ...o, o: 0 }), q = c.palabras[c.palabras.length - 1]
    g.recorta(r => r.rect(0, 0, 1080, ya(t, 2.1) ? q.base - q.st.s * 0.3 : 1920), () => escalon(g, 65, 960, p.c, o))
  })

  // dos segundos sin que pase nada, con una letra torcida a la vista
  cie('quieto', { pal: 'vino', hold: 3.6, que: 'Verbo: la frase está quieta desde el primer fotograma; justo antes del corte, la única letra torcida se endereza', a: '#muy|#simple' }, (g, t, p) => {
    const B = escalon(g, 65, 1190, p.a, { a: 'i', s: 420, an: 900, justo: true, alto: 1200, o: 0, tt: [0] }), z = B.palabras.length - 1, k = 1 - pr(t, 2.35, 0.3, 'io5')
    B.palabras.forEach((q, j) => { const n = [...q.T].length, m = max(0, n - 2); letras(g, q.T, q.x0, q.base - q.st.s * 0.35, q.st, i => j === z && i === m ? { r: 0.3 * k, py: 0, aire: 0.17 * k, dx: 0.03 * k } : {}, { a: 'i' }) })
  })

  // la palabra se cierra como una carpeta hasta ser un trazo; se corta el trazo y queda él solo
  capa('raya', { hold: 3.4, que: 'Verbo: la frase se angosta sin perder altura hasta ser una sola raya vertical; la raya se corta y queda el plano limpio', a: 'nos vemos' }, (g, t, p) => {
    const { T, st, w, top } = alta(p.a, 1.7, 930), k = pr(t, 1.2, 0.6, 'io5'), base = 1450, l = mix(w, 20, k), c = pr(t, 2.15, 0.16, 'in2'); if (c >= 1) return
    if (l > 26) g.en(540, base, { sx: l / w }, () => pon(g, T, -w / 2, 0, { ...st, w: mix(480, 880, pr(t, 0.05, 0.16, 'expo')) })); else g.rect(540 - l / 2, base - top * (1 - c / 2), l, top * (1 - c), 0, g.P.tx)
  })

  // todo se enciende al decirse; después baja a la mitad lo que no es el pedido
  capa('agendar', { hold: 4.6, que: 'Voz: la frase se enciende palabra por palabra y al final solo el pedido queda prendido; el resto baja a la mitad', a: 'si tenés setters y|vendés por llamada,|#agendá_conmigo' }, (g, t, p) => {
    const ws = renglones(p.a).flat(), tt = compas(ws, { t0: 0.05, dur: 2.3 }), o = { an: 940, s: 240, s2: 101, sg: 'borde', aire: 24 }
    escalon(g, 540, 1295, p.a, { ...o, seca: true, tt: ws.map(() => 0), colores: ws.map((q, i) => alfa(g.P.tx, ya(t, tt[i]) && (q.v || t < 2.8) ? 0 : 0.5)) })
    escalon(g, 540, 1295, p.a, { ...o, tt, colores: ws.map(q => alfa(g.P.tx, q.v || t < 2.8 ? 1 : 0)) })
  })
}
