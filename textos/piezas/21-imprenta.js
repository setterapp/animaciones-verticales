// 21 · Tinta, plancha y afiche: el afiche como oficio. Planchas, negativos, sobreimpresión y renglones estirados a su caja; siempre tinta plana y borde limpio
{ const { pieza, familia, armado, fila, escalon, letras, sangra, pisa, est, ajusta, largoT, perfil, pon, imprenta, cae, alReves, ya, pr, mix, cl, PAL } = V9, { PI, sin, min, max } = Math
  familia('imprenta', 'Tinta, plancha y afiche', 'El afiche como oficio: planchas, negativos, sobreimpresión y renglones estirados a su caja')

  // ── lo común del archivo ──
  const IZ = 60, AN = 960
  const imp = (n, def, fn) => pieza(`t-imprenta-${n}`, 'imprenta', def, fn)
  // plancha: bloque macizo de tinta; lo que se dibuja adentro sale calado
  const placa = (g, x0, y0, x1, y1, fn, P = alReves(g.P)) => { if (x1 - x0 < 1 || y1 - y0 < 1) return; const P0 = g.P, ll = g._llena; g.P = P; g._llena = true; try { g.rect(x0, y0, x1 - x0, y1 - y0, 0, P.bg); if (fn) g.recorta(q => q.rect(x0, y0, x1 - x0, y1 - y0), () => fn(P)) } finally { g.P = P0; g._llena = ll } }
  // reparte un alto entre renglones según su peso → [[y0, y1], …]
  const reparte = (ws, y0, y1, sep = 14) => { const z = (y1 - y0 - sep * (ws.length - 1)) / ws.reduce((a, b) => a + b, 0); let y = y0; return ws.map(w => { const r = [y, y + w * z]; y = r[1] + sep; return r }) }
  const hoja = (g, L, R, x0 = 40, x1 = 1040) => L.forEach((s, i) => R[i] && fila(g, s, x0, x1, R[i][0], R[i][1] - R[i][0]))
  // un renglón en minúscula a lo ancho de la caja, apoyado en `base` (o colgado de ella con `cuelga`)
  const renglon = (g, s, base, o = {}) => { const st = ajusta(s, est('paso', { s: 400, w: 600, an: 75, ...o }), AN), b = o.cuelga ? base + perfil(s, st).top * st.s : base; pon(g, s, IZ, b, st); return { b, st } }
  // la frase armada por el kit, sin dibujarla: cada palabra con su sitio
  const sitio = (s, x, y, o) => { const B = armado(s, o), Y = y - (B.y0 + B.y1) / 2; return B.fs.flatMap(f => f.ws.map(q => ({ T: q.T, x: x + q.x, b: Y + f.y, st: q.st }))) }

  // cada pedido se estampa: tres fotogramas de plancha y queda la letra. El último, el que nadie cumple, se queda en plancha
  imp('sebusca', { pal: 'tiza', hold: 4, que: 'Prensa: el cabezal «se busca» queda fijo y los pedidos se estampan uno por golpe, cada vez en letra más apretada', a: 'se busca', b: ['setter', 'que siga', 'y avise', 'y no se vaya'] }, (g, t, p) => {
    placa(g, 0, 0, 1080, 452, () => fila(g, p.a, 40, 1040, 56, 340)); const n = p.b.length, R = reparte(p.b.map((_, i) => i === n - 1 ? 0.78 * 0.72 ** (i - 1) : 0.72 ** i), 484, 1920, 26)
    p.b.forEach((s, i) => { const u = t - (0.35 + i * 0.52 +(i === n - 1 ? 0.25 : 0)), [a, b] = R[i], m = i === n - 1 ? 38 : 0, va = () => fila(g, s, 40, 1040, a + m, b - a - 2 * m); if (!ya(u)) return; if (m) placa(g, 0, a, 1080, b, va); else if (u < 0.08) placa(g, 0, a - 13, 1080, b + 13, va); else va() })
  })

  // una sola plancha que baja de renglón en renglón: donde está, la letra es papel
  imp('negativo', { pal: 'manteca', hold: 4.2, que: 'Prensa: una plancha maciza baja de renglón en renglón y deja calado el que toca; al irse, vuelve a ser letra', a: ['anuncio', 'clic', 'charla', 'en visto'] }, (g, t, p) => {
    const n = p.a.length, R = reparte(p.a.map((_, i) => i === n - 1 ? 1.6 : 1), 0, 1920, 0), dib = () => p.a.forEach((s, i) => fila(g, s, 40, 1040, R[i][0] + 26, R[i][1] - R[i][0] - 52))
    let a = 0, b = R[0][1]; for (let i = 1; i < n; i++) { const t0 = 0.8 + (i - 1) * 0.75; a = mix(a, R[i][0], pr(t, t0 + 0.05, 0.24, 'io5')); b = mix(b, R[i][1], pr(t, t0, 0.24, 'io5')) }
    dib(); placa(g, 0, a, 1080, b, dib)
  })

  // el rodillo baja imprimiendo y sube dejando el negativo
  imp('rodillo', { pal: 'bermellon', hold: 4.2, que: 'Prensa: un rodillo de tinta baja y deja impresos los renglones; al volver a subir los deja en negativo', a: ['escribí', 'tu forma', 'de vender'] }, (g, t, p) => {
    const al = 230, dib = () => hoja(g, p.a, reparte(p.a.map(() => 1), 40, 1880)), baja = mix(150, 1920, pr(t, 0, 0.95, 'inout')), sube = mix(1920, -al, pr(t, 2.05, 0.85, 'inout'))
    if (sube < 1920) { g.recorta(q => q.rect(0, 0, 1080, max(0, sube)), dib); placa(g, 0, sube + al, 1080, 1920, dib); g.rect(0, sube, 1080, al + 1, 0, g.P.tx) }
    else { g.recorta(q => q.rect(0, 0, 1080, baja), dib); g.rect(0, baja, 1080, al, 0, g.P.tx) }
  })

  // tipos móviles: cuelgan cabeza abajo de la línea y se paran de a uno, girando sobre su pie
  imp('tipos', { pal: 'tiza', hold: 4.6, que: 'Verbo: las letras son bloques que cuelgan cabeza abajo; se paran de a una sobre su pie y el renglón se cierra', a: 'armalo', b: 'bien, una|sola vez' }, (g, t, p) => {
    const L = [...p.a], n = L.length, Y = 880, H = 570, fin = 0.5 + n * 0.2 + 0.3, sep = 20 * (1 - pr(t, fin, 0.2, 'io5')), w = (AN - sep * (n - 1)) / n, k = L.map((_, i) => pr(t, 0.5 + i * 0.2, 0.42, 'io5'))
    const tipo = i => g.en(IZ + i * (w + sep) + w / 2, Y, { r: (i < n / 2 ? 1 : -1) * PI * (1 - k[i]) }, () => { if (k[i] > 0 && k[i] < 1) g.rect(-w / 2 - 12, -H - 12, w + 24, H + 24, 0, g.P.bg); placa(g, -w / 2, -H, w / 2 + (sep ? 0 : 0.6), 0, () => fila(g, L[i], -w / 2 + 16, w / 2 - 16, 30 - H, H - 60)) })
    L.forEach((_, i) => (k[i] === 0 || k[i] === 1) && tipo(i)); L.forEach((_, i) => k[i] > 0 && k[i] < 1 && tipo(i))
    escalon(g, IZ, 950, p.b, { a: 'i', arriba: true, s2: 260, an: AN, sg: 'borde', tt: [fin + 0.3, fin + 0.55, fin + 0.75, fin + 0.87] })
  })

  // sacan el «no», queda el agujero, y el párrafo entero se vuelve a justificar
  imp('justifica', { pal: 'vino', hold: 4.4, que: 'Escalón: de un bloque justificado sacan la palabra «no» y todos los renglones se reacomodan para llenar la caja', a: '#no podés|#crecer|sin contratar|#más_gente', b: '#podés|#crecer|sin contratar|#más_gente' }, (g, t, p) => {
    const o = { an: AN, s: 330, s2: 230, justo: true, alto: 1500, voces: { fuerte: { an: 80 }, paso: { an: 75, w: 520 } } }, A = sitio(p.a, IZ, 900, o), B = sitio(p.b, IZ, 900, o), d = A.length - B.length, k = pr(t, 1.75, 0.5, 'io5'), s = pr(t, 1.2, 0.3, 'in2')
    // la caja del afiche es más alta que la letra: todo el bloque se estira junto
    g.en(0, 930, { sy: 1.32 }, () => A.forEach((q, i) => { if (i < d) return s < 1 && sangra(g, () => pon(g, q.T, q.x - 700 * s, q.b - 900, q.st)); const r = B[i - d], st = { ...q.st }; for (const c of ['s', 'w', 'an', 'ls']) st[c] = mix(q.st[c], r.st[c], k); pon(g, q.T, mix(q.x, r.x, k), mix(q.b, r.b, k) - 900, st) }))
  })

  // dos tacos por fila, uno en letra y otro en plancha: «tu» arranca apretado y golpe a golpe se queda con la caja
  imp('tacos', { pal: 'tiza', hold: 3.8, que: 'Prensa: dos palabras comparten cada fila, una en letra y otra calada; en cada golpe «tu» se queda con la parte grande', a: ['tu', 'setter', 'tu', 'agenda', 'tu', 'plata'] }, (g, t, p) => {
    const n = p.a.length >> 1
    reparte(Array(n).fill(1), 0, 1920, 0).forEach(([a, b], i) => { const x = mix(300, 730, imprenta(t, 0.95 + i * 0.42, 0.34)); fila(g, p.a[2 * i], 40, x - 30, a + 34, b - a - 68); placa(g, x, a, 1080, b + 1, () => fila(g, p.a[2 * i + 1], x + 30, 1040, a + 34, b - a - 68)) })
  })

  // las dos planchas van enganchadas por el mismo carril: la nueva empuja a la vieja afuera
  imp('galera', { pal: 'pino', hold: 4.2, que: 'Relevo: el renglón malo sale por la izquierda como una pieza de plomo y el bueno entra por el mismo carril', a: 'el lead está', b: ['frío', 'esperando'], c: 'desde el martes' }, (g, t, p) => {
    const k = pr(t, 1.45, 0.6, 'io5') * 1100; renglon(g, p.a, 500); renglon(g, p.c, 1420, { cuelga: true })
    p.b.forEach((s, i) => { const x = i * 1100 - k; if (x > -1080 && x < 1080) placa(g, x, 576, x + 1080, 1356, () => fila(g, s, x + 60, x + 1020, 646, 640)) })
  })

  // comparten la «o»: cuando la segunda calza, el cruce queda en el tono de la sobreimpresión y late
  imp('sobreimpresa', { pal: 'tiza', hold: 3.8, que: 'Verbo: dos palabras impresas en ángulo recto; al coincidir la «o» el cruce queda en otro tono y late una vez', a: 'tono', b: 'proceso' }, (g, t, p) => {
    const st = ajusta(p.b, ajusta(p.a, est('fuerte', { s: 420, an: 110, ls: -0.02 }), AN), 1780), L = [...p.a], j = max(0, [...p.b].indexOf(L.find((c, i) => i && p.b.includes(c)) || p.b[0])), ch = p.b[j], i = max(0, p.a.indexOf(ch))
    const wo = largoT(ch, st), hasta = (s, n) => largoT(s.slice(0, n) + ch, st) - wo, cx = IZ + hasta(p.a, i) + wo / 2, arriba = largoT(p.b, st) - hasta(p.b, j) - wo / 2, cy = max(70 + arriba, 1000), alto = 0.265 * st.s
    const k = pr(t, 0.75, 0.6, 'out5'), u = t - 1.75, late = u > 0 && u < 0.4 ? sin(PI * pr(u, 0, 0.4, 'sua')) : 0
    // ya calzada, la letra común es una sola y se imprime una vez: así no asoma el filo de la que quedó girada
    if (k > 0.985) { const sin1 = (s, n, x, y) => letras(g, s, x, y - 0.35 * st.s, st, q => q === n ? { o: 0 } : {}, { a: 'i', fija: true }); sin1(p.a, i, IZ, cy + alto); g.en(cx, cy + 1900 * (1 - k), { r: -PI / 2 }, () => sin1(p.b, j, -hasta(p.b, j) - wo / 2, alto)); if (!late) pon(g, ch, cx - wo / 2, cy + alto, st, { c: g.P.b }) }
    else pisa(g, () => pon(g, p.a, IZ, cy + alto, st), () => ya(t, 0.75) && g.en(cx, cy + 1900 * (1 - k), { r: -PI / 2 }, () => pon(g, p.b, -hasta(p.b, j) - wo / 2, alto, st)))
    if (late) g.en(cx, cy, { s: 1 + 0.32 * late }, () => pon(g, ch, -wo / 2, alto, st, { c: g.P.b }))
  })

  // tres pruebas de la misma palabra: falta tinta, sobra tinta (se empasta sola) y la que queda
  imp('prueba', { pal: 'manteca', hold: 4, que: 'Prensa: la misma palabra sale tres veces, con poca tinta, pasada de tinta y bien', a: ['tono', 'tono', 'tono'] }, (g, t, p) => {
    const R = reparte([0.8, 1, 2.1], 40, 1880, 40), e = 19 * pr(t, 1, 0.7, 'out2')
    fila(g, p.a[0], 40, 1040, R[0][0], R[0][1] - R[0][0], { w: 200 })
    if (ya(t, 0.85)) for (let i = 0; i < 12; i++) g.en(e * Math.cos(i * PI / 6), e * sin(i * PI / 6), {}, () => fila(g, p.a[1], 66, 1014, R[1][0] + 24, R[1][1] - R[1][0] - 48))
    if (ya(t, 2)) g.en(540, R[2][1], { s: cae(t, 2, 1.1) }, () => fila(g, p.a[2], -500, 500, R[2][0] - R[2][1], R[2][1] - R[2][0], { w: 800 }))
  })

  // tapa de diario: el cabezal no se mueve; cada edición trae un titular más alto y empuja la bajada
  imp('cabezal', { pal: 'vino', hold: 4.6, que: 'Prensa: portada con cabezal fijo; el titular cambia tres veces, cada vez más alto, y empuja la bajada', a: 'lunes', b: ['entró un lead', 'pidió precio', 'compró|al lado'], c: 'tu setter: «ahí le escribo»' }, (g, t, p) => {
    placa(g, 0, 0, 1080, 262, () => fila(g, p.a, 40, 1040, 46, 170)); const tt = [0, 1.05, 2.1], H = [230, 480, 1180]; let j = 0, h = H[0]; tt.forEach((q, i) => { if (i && i < p.b.length && ya(t, q)) { j = i; h = mix(H[i - 1], H[i], imprenta(t, q, 0.34)) } })
    const L = p.b[j].split('|'); hoja(g, L, reparte(L.map(() => 1), 300, 300 + h)); g.rect(40, 336 + h, 1000, 14, 0, g.P.tx); renglon(g, p.c, 384 + h, { cuelga: true, w: 450 })
  })

  // página de avisos: siete se tapan con tinta y queda uno para leer
  imp('recuadros', { pal: 'tiza', hold: 4, que: 'Prensa: ocho avisos clasificados llenan el cuadro; siete se vuelven bloque macizo y queda uno solo', a: 'busco', b: ['setter', 'closer', 'chatter', 'vendedor', 'manager', 'sistema', 'otro setter', 'asistente'], c: 'sistema' }, (g, t, p) => {
    const R = reparte(Array(Math.ceil(p.b.length / 2)).fill(1), 40, 1880, 20); let n = 0
    p.b.forEach((s, i) => { const [a, b] = R[i >> 1], x = 40 + (i % 2) * 510, h = b - a, k = s === p.c ? 0 : imprenta(t, 1.25 + n++ * 0.11, 0.2); g.rect(x + 5, a + 5, 480, h - 10, 0, null, g.P.tx, 10); if (k < 1) { fila(g, p.a, x + 34, x + 456, a + 36, h * 0.27); fila(g, s, x + 34, x + 456, a + 50 + h * 0.27, h * 0.73 - 86) } g.rect(x, a, 490, h * k, 0, g.P.tx) })
  })

  // la página es más ancha que el cuadro: según de qué lado sangra, dice una cosa u otra
  imp('sangra', { pal: 'bermellon', hold: 4.2, que: 'Prensa: la página sangra por la derecha y se lee «contra»; se corre, sangra por la izquierda y se lee «tratar»', a: ['con', 'tra', 'tar'], b: 'con tus leads' }, (g, t, p) => sangra(g, () => {
    const x = 60 - 532 * pr(t, 1.15, 0.6, 'io5'), st = ajusta(p.b, est('paso', { s: 400, w: 600, an: 75 }), 936)
    placa(g, x, 60, x + 1492, 1860, () => { p.a.forEach((s, i) => fila(g, s, x + 40 + i * 476, x + 500 + i * 476, 110, 1340)); if (ya(t, 2)) pon(g, p.b, x + 516, 1710, st) })
  }))

  // la máquina escupe siempre lo mismo; el que sale distinto la frena
  imp('tiraje', { pal: 'tiza', hold: 4, que: 'Prensa: renglones idénticos suben sin parar; uno sale distinto, más alto y calado, y la máquina se frena ahí', a: 'hola crack', b: 'hola Sofi' }, (g, t, p) => {
    const paso = 300, al = 640, v = 1750, t1 = 1.5, d = 0.42, S = t < t1 ? v * t : v * t1 + v * d / 3 * (1 - (1 - cl((t - t1) / d)) ** 3), falta = v * t1 + v * d / 3 - S, y0 = 960 - al / 2 + falta
    for (let i = 1; i < 16; i++) for (const y of [y0 - i * paso - 14, y0 + al + 14 + (i - 1) * paso]) if (y > -paso && y < 1920) fila(g, p.a, 40, 1040, y + 14, paso - 28)
    placa(g, 0, y0, 1080, y0 + al, () => fila(g, p.b, 40, 1040, y0 + 50, al - 100))
  })

  // la plancha trae la letra espejada, como todas; lo que deja en el pecho se lee derecho
  imp('plancha', { pal: 'plano', hold: 3.6, sobre: true, que: 'Prensa: una plancha con la letra espejada baja al pecho, tapa un instante y deja dos renglones impresos; vuelve y los cambia', a: ['así', 'no'], b: ['así', 'sí'] }, (g, t, p) => {
    const dib = L => hoja(g, L, reparte([1, 1.35], 1128, 1472), 118, 962), tt = [0.35, 1.85], j = ya(t, tt[1]) ? 1 : 0, L = j ? p.b : p.a
    if (ya(t, tt[0])) placa(g, 90, 1100, 990, 1500, () => dib(L), PAL.manteca)
    tt.forEach((q, i) => { const u = t - q, y = -1560 * (u < 0 ? 1 - pr(u, -0.2, 0.2, 'in2') : pr(u, 0.14, 0.24, 'in2')); if (u > -0.2 && u < 0.38) sangra(g, () => g.en(540, y, { sx: -1 }, () => g.en(-540, 0, {}, () => placa(g, 66, 1076, 1014, 1524, () => dib(i ? p.b : p.a), PAL['manteca-n'])))) })
  })

  // el golpe no mueve a la palabra: lo sienten las letras, del centro hacia afuera
  imp('sello', { pal: 'plano', hold: 2.8, sobre: true, que: 'Verbo: la palabra cae inclinada y se clava en el pecho; el golpe afina las letras un instante, del centro hacia afuera', a: 'vencido' }, (g, t, p) => {
    if (!ya(t, 0.2)) return; const st = { ...ajusta(p.a, est('fuerte', { s: 300, an: 110 }), 780), sy: 1.5 }
    g.en(540, 1300, { r: -0.11, s: cae(t, 0.2, 2.3) }, () => placa(g, -440, -170, 440, 170, () => letras(g, p.a, 0, 0.17 * st.s, st, (i, n) => { const e = sin(PI * cl((t - 0.4 - Math.abs(i - (n - 1) / 2) * 0.05) / 0.36)); return { w: mix(st.w, 220, e), sy: 1 - 0.12 * e } }, { fija: true }), PAL.bermellon))
  })

  // el tachón no se retira: pasa a ser la plancha de lo nuevo
  imp('correccion', { pal: 'manteca', hold: 4, que: 'Relevo: un trazo macizo e inclinado tapa «más gente» y «más orden» se imprime encima, calado', a: ['se necesita', 'para crecer'], b: 'más gente', c: 'más orden' }, (g, t, p) => {
    const R = reparte([0.8, 1.2, 0.8], 40, 1880, 104), [a, b] = R[1], k = pr(t, 1.25, 0.3, 'io5'), cy = (a + b) / 2, h = b - a; fila(g, p.a[0], 40, 1040, R[0][0], R[0][1] - R[0][0]); fila(g, p.a[1], 40, 1040, R[2][0], R[2][1] - R[2][0]); if (k < 1) fila(g, p.b, 40, 1040, a, h)
    if (k > 0) g.en(540, cy, { r: -0.045 }, () => placa(g, -640, -h / 2 - 44, -640 + 1280 * k, h / 2 + 44, () => ya(t, 1.85) && g.en(0, 0, { s: cae(t, 1.85, 1.12) }, () => fila(g, p.c, -500, 500, -h / 2 + 14, h - 28))))
  })

  // la tinta retrocede hasta ser solo el hueco entre las letras; recién ahí la palabra se imprime
  imp('matriz', { pal: 'tiza', hold: 3.8, que: 'Prensa: el cuadro lleno de tinta se achica por los cuatro lados hasta ser solo el hueco entre las letras, y la palabra queda impresa', a: 'tuyo' }, (g, t, p) => {
    const [x0, y0, x1, y1] = [80, 330, 1000, 1500], k = i => pr(t, 0.75 + i * 0.16, 0.42, 'io5'), dib = () => fila(g, p.a, x0, x1, y0, y1 - y0)
    if (ya(t, 2.35)) dib(); else placa(g, x0 * k(2), y0 * k(0), mix(1080, x1, k(3)), mix(1920, y1, k(1)), dib)
  })

  // en la columna es un renglón más; cuando se despega, es lo único que importa
  imp('columna', { pal: 'vino', hold: 4.6, que: 'Escalón: una columna angosta de diario en el margen; el último renglón se despega, gira y ocupa todo el alto', a: 'el martes entró un lead, preguntó el precio, pasó la tarde, pasó la noche, nadie le escribió y compró', b: 'al lado' }, (g, t, p) => {
    const st = est('paso', { s: 104, w: 540, an: 75, ls: -0.02 }), L = p.a.split(' ').reduce((l, w) => { const q = l[l.length - 1]; if (q && largoT(q + ' ' + w, st) <= 372) l[l.length - 1] = q + ' ' + w; else l.push(w); return l }, []), paso = min(128, 1750 / L.length), y0 = 1850 - L.length * paso, k = pr(t, 1.75, 0.62, 'io5'), z = ajusta(p.b, est('fuerte', { s: 700 }), 1770)
    L.forEach((s, i) => ya(t, i * 0.035) && pon(g, s, IZ, y0 + i * paso, st)); const q = { ...z, s: st.s * (z.s / st.s) ** k, w: mix(st.w, z.w, k), an: mix(st.an, z.an, k) }
    if (ya(t, L.length * 0.035)) g.en(mix(IZ, 1010, k), mix(1850, 1845, k), { r: -PI / 2 * k }, () => pon(g, p.b, 0, 0, q))
  })

  // entre renglón y renglón entra plomo: cada barra le saca alto a la letra
  imp('cuadratin', { pal: 'bermellon', hold: 3.8, que: 'Prensa: entre los renglones entran barras macizas; con cada una la letra pierde alto y la página pesa más', a: ['cada', 'setter', 'suma', 'peso'] }, (g, t, p) => {
    const n = p.a.length, B = p.a.map((_, i) => i < n - 1 ? 385 * imprenta(t, 0.8 + i * 0.5, 0.28) : 0), sep = 22, h = (1840 - sep * (n - 1) - B.reduce((a, b) => a + b + sep * cl(b / 60), 0)) / n; let y = 40
    p.a.forEach((s, i) => { fila(g, s, 40, 1040, y, h); y += h + sep; if (B[i] > 1) { g.rect(0, y, 1080, B[i], 0, g.P.tx); y += B[i] + sep * cl(B[i] / 60) } })
  })

  // la faja da la vuelta al pecho: cada tirón muestra el tramo que seguía
  // la curva no lleva luz ni sombra: sale de angostar cada letra según cuánto se aleja del centro
  imp('faja', { pal: 'plano', hold: 4.6, sobre: true, que: 'Prensa: la faja de un libro abraza el pecho en curva; gira de a un tramo, las letras se angostan al doblar por el costado y aparece cómo seguía la frase', a: ['esto no', 'te lo dice', 'tu setter'] }, (g, t, p) => {
    const R = 590, y = 1240, dip = 120, tramo = 1240, H = 330, al = H * pr(t, 0.05, 0.3, 'out5'), P0 = g.P, P = PAL.manteca, giro = p.a.slice(1).reduce((a, _, i) => a + tramo * pr(t, 1.2 + i * 1.15, 0.62, 'io5'), 0)
    const comba = x => dip * Math.sqrt(max(0, 1 - ((x - 540) / R) ** 2)), X = Array.from({ length: 41 }, (_, i) => i * 27), pts = [...X.map(x => [x, y - al / 2 + comba(x)]), ...X.slice().reverse().map(x => [x, y + al / 2 + comba(x)])]
    if (al < 2) return; const ruta = c => { pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath() }; g.poli(pts, P.bg); g.P = P
    try { g.recorta(ruta, () => sangra(g, () => p.a.forEach((s, i) => { const T = s.toUpperCase(), st = ajusta(T, est('fuerte', { s: 300, an: 110 }), 1060), f = perfil('H', st), sy = 236 / (f.top * st.s), w = largoT(T, st); let n = ''
      for (const ch of T) { const a = largoT(n, st); n += ch; const b = largoT(n, st), q = ((a + b) / 2 - w / 2 + i * tramo - giro) / R; if (ch === ' ' || Math.abs(q) > 1.35) continue
        const cs = Math.cos(q), se = sin(q); g.en(540 + R * se, y + dip * cs, {}, () => { g.c.transform(cs, -dip * se / R, 0, 1, 0, 0); pon(g, ch, -(b - a) / 2, 118, { ...st, sy }) }) } }))) // los palos quedan verticales: solo se inclina el renglón
    } finally { g.P = P0 }
  })
}
