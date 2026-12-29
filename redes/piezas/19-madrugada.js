// Familia 19: la hora en que nadie trabaja y los leads escriben. La cuenta la luz: velador, ventana, heladera, tele, amanecer. Conversaciones inventadas.
{ const { pieza, pr, res, mix, cl, rnd, alfa, col, caja, TAU } = V9, { sin, cos, min, max, floor, abs, PI } = Math
  V9.familia('madrugada', 'La conversación de madrugada', 'La hora en que nadie trabaja y los leads escriben, contada con la luz.')

  // ── lo que comparten las piezas de este archivo ──
  const NEGRO = '#080d0b', PANT = '#dfeee8', CALIDA = '#e8c07c', VID = 'rgba(37,38,40,0.88)'
  const est = (z, w = 400) => ({ s: z, w, f: 'i', ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02 }), an = (s, z, w) => V9.mide(s, est(z, w))
  const tx = (g, s, x, y, z, c, a = 'i', w = 400, o = 1) => g.txt(s, x, y, { ...est(z, w), c, a, o })
  // letra que hace entrar el renglón más largo en A
  const entra = (s, A, z, w) => z * min(1, A / max(...String(s).split('|').map(l => an(l, 100, w) * z / 100)))
  // en qué paso de la lista de segundos está t
  const paso = (t, L) => { let i = 0; while (i + 1 < L.length && t >= L[i + 1]) i++; return i }
  const sombra = (g, fn) => { const c = g.c; c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 40 * g.k; fn(); c.restore() }
  // mancha de luz difuminada, guardada una vez a baja resolución. w×h con aire para que el borde no se corte
  const niebla = (g, id, w, h, b, fn, f = 0.3) => g.sprite(id, w, h, c => { const a = g.sprite(id + ':n', w, h, fn, f); c.filter = `blur(${b * g.k * f}px)`; c.drawImage(a, 0, 0, w, h); c.filter = 'none' }, f)
  const pared = (g, c = NEGRO) => { g.fondo(c); V9.grano(g, 0, 0, 1080, 1920, 0.05) }
  // persona de cuerpo entero, a contraluz. m: vaivén de las piernas −1…1 · mano: [x, y] adonde llega el brazo, desde el hombro
  const silueta = (g, x, piso, H, c, { m = 0, mano, inclina = 0 } = {}) => g.en(x, piso, { s: H / 100, r: inclina }, () => {
    g.linea([[-3, -50], [-4 - m * 9, -25], [-4 - m * 13 - abs(m) * 2, -2]], c, 9.5); g.linea([[3, -50], [4 + m * 8, -26], [4 + m * 13, -2]], c, 9.5)
    g.path('M-12 -76C-12 -83 -6 -84 0 -84C6 -84 12 -83 12 -76L10 -46C10 -42 -10 -42 -10 -46Z', c); g.linea([[0, -88], [0, -80]], c, 6); g.elip(0, -93, 6.8, 7.8, c)
    g.linea(mano ? [[9, -77], [(9 + mano[0]) / 2 + 2, (-77 + mano[1]) / 2 + 5], mano] : [[10, -77], [13 - m * 5, -62], [13 - m * 11, -48]], c, 6.5); g.linea([[-10, -77], [-13 + m * 4, -62], [-13 + m * 9, -48]], c, 6.5) })

  // ══ VIDRIO ══

  // Arriba, la hora quieta. En el pecho, uno más cada vez que cambia.
  pieza('r-madru-tres-horas', 'madrugada', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'La hora enorme arriba de la cabeza; por cada hora que cambia entra un mensaje en el pecho', horas: ['1:15', '2:40', '3:55'], m: ['hola, estás?', 'es por el programa', 'estoy sin dormir|pensando en esto'],
  }, (g, t, p, D) => {
    const tt = [0.2, 1.75, 3.45], tf = D - 0.5, s = 78, i = paso(t, tt), hs = p.m.map(q => V9.wa(g, q, 60, 0, { s, an: 960, solo: true }).h)
    sombra(g, () => V9.hora(g, p.horas[i], 540, 226, { s: 232, w: 600, c: '#ffffff', t0: tt[0], entra: 'foco', tf }))
    // piso fijo en 1500: el nuevo empuja; se ven dos, el más viejo se apaga donde está
    let Y = 1500; for (let j = p.m.length - 1; j >= 0; j--) if (t >= tt[j]) { const k = pr(t, tt[j], 0.28); Y -= hs[j] * k; V9.wa(g, p.m[j], 60, Y, { s, an: 960, t0: tt[j], entra: j ? 'suave' : 'foco', tf, o: tt[j + 2] ? 1 - pr(t, tt[j + 2], 0.2) : 1 }); Y -= 16 * k }
  })

  // La burbuja es el horizonte: el sol se pone detrás, sale la luna y el teléfono pasa a oscuro.
  pieza('r-madru-modo-noche', 'madrugada', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'El sol se pone detrás de la burbuja y la burbuja pasa de clara a oscura; el mensaje es el mismo', a: 'buenas, ando|buscando ayuda', horas: ['19:40', '02:10'],
  }, (g, t, p, D) => {
    const tf = D - 0.5, o = { a: 'c', v: 'b', s: entra(p.a, 800, 106), an: 960, t0: 0.2, entra: 'foco', tf }, b = V9.wa(g, p.a, 540, 1500, { ...o, hora: p.horas[0], solo: true }), X = b.x1 - 150, baja = pr(t, 1.5, 1.25, 'inout'), sube = pr(t, 2.75, 0.9, 'out'), k = pr(t, 1.95, 0.95, 'inout'), corte = b.y0 - 10 + (b.h + 30) * k
    V9.pon(g, caja(X - 60, b.y0 - 120, 120, 120), { t0: 0.35, tf }, () => g.recorta(c => c.rect(0, 0, 1080, b.y0 + 20), () => {
      if (baja < 1) sombra(g, () => g.circ(X, b.y0 - 62 + 150 * baja, 58, col('#ffd36e', '#ff8a4c', baja)))
      if (sube > 0) sombra(g, () => g.en(X, b.y0 - 74 + 170 * (1 - sube), { r: -0.5, s: 1.3 }, c => { c.beginPath(); c.arc(0, 0, 54, PI * 0.5, PI * 1.5); c.bezierCurveTo(-34, -30, -34, 30, 0, 54); c.fillStyle = '#eef2f6'; c.fill() }))
    }), 'foco')
    if (k < 1) g.recorta(c => c.rect(0, corte, 1080, 1920), () => V9.wa(g, p.a, 540, 1500, { ...o, hora: p.horas[0], tema: 'claro' }))
    if (k > 0) g.recorta(c => c.rect(0, 0, 1080, corte), () => V9.wa(g, p.a, 540, 1500, { ...o, hora: p.horas[1], tema: 'oscuro' }))
  })

  // Una placa con la hora se parte en dos: la de acá se apaga, la de ella recién se enciende.
  pieza('r-madru-otro-huso', 'madrugada', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'El mismo mensaje con dos horas: la de acá se apaga y la del lead se enciende', a: 'recién salgo de trabajar', horas: ['03:20', '21:20'], de: ['para vos', 'para Rocío'],
  }, (g, t, p, D) => {
    const tf = D - 0.5, y = 1252, h = 248, k = pr(t, 2.0, 0.46, 'io5'), luz = pr(t, 3.5, 0.16), x1 = mix(1020, 527, k), z = entra(p.a, 820, 78)
    V9.wa(g, p.a, 60, y - 26, { s: z, an: 960, v: 'b', t0: 0.2, entra: 'foco', tf })
    const placa = (i, x0, w, o, f, c) => { g.rect(x0, y, w, h, 58, f); g.recorta(q => q.roundRect(x0, y, w, h, 58), () => { V9.hora(g, p.horas[i], x0 + w / 2, y + 98, { s: 158, w: 600, c, o }); tx(g, p.de[i], x0 + w / 2, y + 194, entra(p.de[i], 400, 58), c, 'c', 400, o) }) }
    V9.pon(g, caja(60, y, 960, h), { t0: 0.55, tf }, () => { if (k > 0) placa(1, x1 + 26 * k, 1020 - x1 - 26 * k, pr(k, 0.5, 0.5), luz > 0 ? col('#252628', '#fff3da', luz) : VID, col('#ffffff', '#1d160a', luz)); placa(0, 60, x1 - 60, mix(1, 0.34, pr(t, 3.5, 0.5, 'sua')), VID, '#ffffff') }, 'foco')
  })

  // ══ MESA DE LUZ ══

  // velador de cadenita sobre una mesa. on 0…1 · tira 0…1 = cuánto baja la cadena
  const velador = (g, x, piso, on, tira) => { const S = (a, b) => col(a, b, on), y = piso - 640
    if (on > 0) g.pega(niebla(g, 'velador', 1300, 1700, 46, c => { const q = c.createRadialGradient(650, 760, 40, 650, 760, 640); q.addColorStop(0, alfa(CALIDA, 0.75)); q.addColorStop(0.45, alfa('#9c6f33', 0.42)); q.addColorStop(1, alfa('#6b4a1e', 0)); c.fillStyle = q; c.fillRect(0, 0, 1300, 1700); g.poli([[540, 640], [760, 640], [1120, 60], [180, 60]], alfa(CALIDA, 0.3)); g.poli([[460, 930], [840, 930], [1130, 1360], [170, 1360]], alfa(CALIDA, 0.34)) }), x - 650, y - 640, on)
    g.rect(-20, piso, 1120, 1960, 0, S('#0c1310', '#33240f')); g.rect(-20, piso, 1120, 5, 0, S('#18211d', '#b98a4a'))
    g.rect(x - 11, y + 270, 22, 350, 0, S('#1b2320', '#4a3413')); g.elip(x, piso - 14, 118, 22, S('#1b2320', '#4a3413')); g.linea([[x + 78, y + 285], [x + 78, y + 400 + 46 * tira]], S('#2b3531', '#6d4e20'), 5); g.circ(x + 78, y + 408 + 46 * tira, 12, S('#3a4641', '#8a6328'))
    g.poli([[x - 112, y], [x + 112, y], [x + 196, y + 290], [x - 196, y + 290]], S('#1f2824', '#f3d49a')); if (on > 0) { g.pega(niebla(g, 'foco', 300, 260, 26, () => g.elip(150, 130, 78, 74, '#fff6df')), x - 150, y + 30, on * 0.9) } }

  pieza('r-madru-velador', 'madrugada', {
    pal: 'noche', hold: 5.9, que: 'Prende el velador para ver quién escribe, lo apaga, y el mensaje sigue encendido', a: 'no puedo dormir,|quiero empezar', hora: '01:40',
  }, (g, t, p) => {
    const t1 = 1.55, t2 = 3.7, on = t >= t2 ? 1 - pr(t, t2, 0.07) : pr(t, t1, 0.09), tir = q => pr(t, q - 0.26, 0.24, 'sua') * (1 - res(t, q, 3.2, 0.4)), o = { s: entra(p.a, 800, 108), an: 960, hora: p.hora, t0: 0.3, entra: 'corte', tema: 'claro' }, b = V9.wa(g, p.a, 60, 1130, { ...o, solo: true })
    pared(g, col(NEGRO, '#241a0c', on)); velador(g, 720, 1040, on, tir(t1) + tir(t2)); V9.resplandor(g, b, V9.prende(t, 0.3) * (1 - 0.85 * on), { alcance: 760, fuerza: 0.55 }); V9.wa(g, p.a, 60, 1130, o)
  })

  // La frase está pintada del color de la noche: solo existe mientras pasa un auto.
  pieza('r-madru-auto-pasa', 'madrugada', {
    pal: 'noche', hold: 6.6, que: 'Las luces de un auto barren la pared y dejan leer media pregunta; el segundo auto trae la otra mitad', a: 'trabajás', b: 'también los|fines de|semana?',
  }, (g, t, p) => {
    const T0 = [0.25, 3.05], dur = [2.15, 3.1], i = t < T0[1] ? 0 : 1, u = (t - T0[i]) / dur[i], s = [p.a, p.b][i], c = g.c, x = V9.tabla(u, [[0, 1980], [0.22, 660], [0.72, 490], [1, -1100]]), e = V9.tabla(u, [[0, 0.5], [0.2, 0.92], [0.72, 1.06], [1, 1.7]])
    g.fondo(NEGRO)
    if (u > 0 && u < 1) { const faro = niebla(g, 'faro', 1500, 1400, 13, () => { for (const [x0, x1] of [[150, 730], [770, 1350]]) for (const [y0, y1] of [[170, 690], [730, 1230]]) g.poli([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], '#f0e2ba') }, 0.5)
      V9.resplandor(g, caja(x - 420, 500, 840, 900), 1, { alcance: 700, fuerza: 0.3, c: CALIDA }); g.en(x, 950, { sx: e }, () => { c.transform(1, 0.1 + 0.12 * (0.5 - u), -0.06, 1, 0, 0); g.pega(faro, -750, -700) }) }
    V9.titular(g, s, 540, 940, { s: i ? 212 : 250, w: 650, c: NEGRO, lh: 1.02 }); V9.grano(g, 0, 0, 1080, 1920, 0.05)
  })

  // La carga sube como agua dentro de la pantalla y los mensajes flotan encima.
  pieza('r-madru-cargador', 'madrugada', {
    pal: 'noche', hold: 7, que: 'El teléfono en el piso junto al enchufe: la carga sube como agua y los mensajes flotan en ella hasta el tope', a: 'una consulta', b: 'es por las clases', de: 4, hasta: 100,
  }, (g, t, p) => {
    const pct = V9.tabla(t, [[0.4, p.de], [1.6, mix(p.de, p.hasta, 0.3)], [3.2, mix(p.de, p.hasta, 0.58)], [5.0, p.hasta]]), X = 612, piso = 1500, ta = 1.05, tb = 3.0, verde = '#2f9a58', nivel = b => b.y1 - b.h * pct / 100
    pared(g); V9.resplandor(g, caja(X - 330, mix(1400, 420, pct / 100), 660, mix(80, 1060, pct / 100)), 1, { alcance: 520, fuerza: mix(0.12, 0.5, pct / 100), c: '#5fd08c' })
    g.rect(-20, piso, 1120, 460, 0, '#0d1512'); g.rect(-20, piso - 64, 1120, 64, 0, '#121b17'); g.rect(-20, piso - 64, 1120, 3, 0, '#22302a')
    // enchufe en la pared y cable por el piso
    g.rect(66, 1130, 150, 150, 26, '#1d2823', '#2c3a34', 3); g.rect(100, 1160, 82, 90, 20, '#dfe5e1'); g.linea(V9.curva([[141, 1250], [141, 1400], [150, 1560], [300, 1640], [500, 1640], [X, 1590], [X, 1490]], 14), '#dfe5e1', 11)
    V9.movil(g, X, 905, { w: 690, h: 1190, pantalla: '#0b1210', halo: false }, b => { const Y = nivel(b), ola = j => 7 * sin(t * 2.6 + j * 0.7) * (1 - pr(t, 5, 0.6))
      g.poli([[b.x0, b.y1], ...Array.from({ length: 17 }, (_, j) => [b.x0 + b.w * j / 16, Y + ola(j)]), [b.x1, b.y1]], verde)
      tx(g, `${Math.round(pct)} %`, X, 470, 210, '#ffffff', 'c', 500)
      const o = { a: 'c', an: 610, tema: 'claro' }, flota = (s, t0, sube, tope) => { if (t < t0) return; const z = entra(s, 500, 84), k = res(t, t0, 1.5, 0.5), y = max(tope, Y - z * 1.1 - sube); V9.wa(g, s, X, mix(b.y1 + 60, y, k) + 5 * sin(t * 2.4 + t0) * (1 - pr(t, 5, 0.6)), { ...o, s: z }) }
      flota(p.a, ta, 210 * pr(t, tb, 0.5, 'sua'), 680); flota(p.b, tb, 0, 890) })
  })

  // Del lado del lead. Escribe acostado, mira el techo, borra, vuelve a escribir y se le cae el teléfono.
  pieza('r-madru-insomnio-lead', 'madrugada', {
    pal: 'noche', hold: 7, que: 'El lead escribe en la cama, borra, vuelve a escribir y se duerme con el campo abierto', a: 'me da vergüenza|preguntar', b: 'igual te digo',
  }, (g, t, p) => {
    const q = V9.tema(g), k = V9.tecleo([p.a.replace('|', ' '), 0.7, '<', 0.5, p.b], t - 0.3, { vel: 2, duda: false }), duerme = 0.3 + k.fin + 0.75, cae = pr(t, duerme, 0.42, 'in2'), reb = sin(PI * pr(t, duerme + 0.42, 0.22, 'lin')) * 26, z = entra(p.a, 830, 122), R = V9.renglones(k.s || ' ', 860, z), luz = 1 - cae * 0.45, resp = 5 * sin(t * 1.7) * pr(t, duerme, 1), f = 470
    pared(g)
    // luz de la pantalla: primero en la cara, después en el techo. Entre un intento y otro baja el teléfono y se queda mirando el techo
    const h1 = 0.3 + k.hitos[0], h3 = 0.3 + k.hitos[3], duda = pr(t, h1 + 0.1, 0.4, 'sua') * (1 - pr(t, h3 - 0.35, 0.4, 'sua')), cx = mix(mix(470, 560, duda), 640, cae), cy = mix(mix(940, 1080, duda), 1186, cae ** 2) - reb, gi = mix(mix(0.62, 0.16, duda), -0.05, cae)
    V9.resplandor(g, caja(cx - 60, cy - 40, 120, 80), 1, { alcance: mix(560, 640, cae), fuerza: 0.42 })
    g.en(cx, cy, { r: gi + (cae > 0.5 ? PI : 0), o: cae > 0.5 ? pr(cae, 0.5, 0.5) * 0.8 : 1 - cae * 2 }, () => g.pega(niebla(g, 'haz', 900, 560, 22, () => g.poli([[370, 60], [530, 60], [760, 470], [140, 470]], alfa(PANT, 0.3))), -450, -60))
    // almohada, cabeza de perfil mirando al techo, frazada
    const piel = col('#8fa099', '#27332e', cae), pelo = '#0e1513'
    g.rect(-20, 1352, 1120, 600, 0, '#121b18'); g.path('M40 1370C20 1250 90 1236 210 1246C330 1256 440 1240 436 1330C434 1380 60 1400 40 1370Z', col('#5d6e67', '#1f2a26', cae))
    // perfil dibujado de pie, mirando a la derecha, y acostado: la nariz apunta al techo. Los ojos se cierran cuando se duerme
    const cierra = pr(t, duerme - 0.35, 0.3)
    g.en(236, 1176, { r: -PI / 2 + 0.05, s: 1.24 }, () => {
      g.path('M-62 40C-62 90 -72 130 -96 210L44 230C34 180 28 130 26 86Z', col(piel, '#000000', 0.16))
      g.path('M20 -90C48 -86 66 -66 67 -40C67 -30 64 -25 66 -18C71 -6 83 7 86 13C88 19 82 22 73 23C71 27 77 31 77 36C77 40 72 41 70 43C74 46 75 51 72 55C67 60 69 65 68 74C66 88 48 92 30 88C8 84 -10 74 -22 58L-70 0L-40 -80Z', piel)
      g.path('M36 -86C22 -106 -26 -112 -58 -92C-96 -68 -106 -14 -90 26C-82 48 -70 60 -58 66C-46 58 -36 44 -34 28C-26 30 -16 26 -14 14L-12 -18C4 -26 18 -44 24 -62C34 -64 42 -74 36 -86Z', pelo)
      g.elip(-22, 14, 12, 19, piel, null, 0, 0.1); g.linea([[-20, 6], [-26, 15], [-20, 24]], alfa(pelo, 0.5), 4)
      cierra < 0.5 ? g.elip(50, -12, 5, 8, pelo) : g.linea(V9.curva([[40, -10], [48, -5], [58, -9]], 8), pelo, 5); g.linea([[38, -32], [58, -34]], pelo, 6) })
    g.linea([[470, 1290], [560, mix(1130, 1270, cae)], [cx + 34, cy + 16]], '#2b3833', 58); g.path(`M360 1960L360 ${1330 + resp}C400 ${1230 + resp} 520 ${1206 - resp} 660 ${1214 - resp}C820 1226 960 1290 1100 1300L1100 1960Z`, '#1d2925'); g.linea([[372, 1318 + resp], ...V9.curva([[420, 1252 + resp], [540, 1214 - resp], [660, 1214 - resp], [840, 1240], [1090, 1300]], 10)], alfa(PANT, 0.34 * luz), 4)
    g.en(cx, cy, { r: gi }, () => { g.rect(-104, -10, 208, 20, 9, '#e9f3ee'); g.rect(-104, cae > 0.5 ? 0 : -12, 208, 12, 6, '#2c3834') })
    // el campo: lo único nítido
    const h = 2 * z * 1.24 + 90; g.rect(60, f - h / 2, 960, h, 74, q.campo); R.L.forEach((l, i) => tx(g, l.s, 116, f - h / 2 + 45 + (i + 0.5) * z * 1.24, z, q.tx)); const n = R.L.length - 1, u = k.u; if (t < 0.3 || u < 0.52 || (u - 0.52) % 1 > 0.4) g.rect(120 + (k.s ? R.L[n].w : 0), f - h / 2 + 45 + (n + 0.5) * z * 1.24 - z * 0.6, 8, z * 1.2, 4, q.cur)
  })

  // Una luz se apaga en una punta de la casa y otra se enciende en la otra.
  pieza('r-madru-heladera', 'madrugada', {
    pal: 'noche', hold: 5.2, que: 'Cierran la heladera al fondo del pasillo y en el mismo momento se enciende el teléfono en la otra punta', a: 'me animé,|cómo arranco?', hora: '03:07',
  }, (g, t, p) => {
    const cierra = 2.15, k = 1 - pr(t, cierra - 0.42, 0.42, 'in2'), on = t < cierra ? 1 : 0, luz = on * (0.35 + 0.65 * k), c = g.c, x0 = 560, x1 = 930, y0 = 330, y1 = 1010, o = { s: entra(p.a, 760, 112), an: 960, hora: p.hora, t0: cierra, entra: 'corte', tema: 'claro' }, b = V9.wa(g, p.a, 60, 1090, { ...o, solo: true })
    pared(g)
    // pasillo: piso, zócalo y marco apenas dibujados
    g.poli([[-20, 1960], [-20, 1300], [x0 - 60, y1], [x1 + 40, y1], [1100, 1130], [1100, 1960]], '#0c1310'); g.linea([[-20, 1300], [x0 - 60, y1], [x1 + 40, y1], [1100, 1130]], '#18211d', 4)
    if (on) { V9.resplandor(g, caja(x0, y0, x1 - x0, y1 - y0), luz, { alcance: 420, fuerza: 0.3, c: '#dff0f5' }); g.pega(niebla(g, 'charco', 1300, 1000, 16, () => g.poli([[500, 40], [870, 40], [1010, 960], [60, 960]], alfa('#dff0f5', 0.34))), x0 - 500, y1 - 40, luz) }
    g.rect(x0 - 26, y0 - 26, x1 - x0 + 52, y1 - y0 + 26, 0, '#141d19'); g.rect(x0, y0, x1 - x0, y1 - y0, 0, on ? col('#0e1614', '#7f9499', luz) : '#0a100e')
    if (on) g.recorta(q => q.rect(x0, y0, x1 - x0, y1 - y0), () => { const hx = 640, hw = 250, ab = hw * k
      g.rect(hx, 430, hw, y1 - 430, 14, '#c9d6d9'); g.rect(hx + 16, 448, hw - 32, y1 - 480, 8, '#f8fdff'); for (let i = 1; i < 4; i++) g.rect(hx + 16, 448 + i * 132, hw - 32, 6, 0, '#b9c9cd')
      ;[[30, 84, 34, '#7fae8b'], [78, 66, 44, '#d8a35a'], [140, 96, 30, '#b9584a'], [180, 60, 40, '#e8e2cf']].forEach(([a, h, w, q], i) => g.rect(hx + a, 448 + (i % 2 ? 264 : 132) - h, w, h, 8, q)); g.poli([[hx + hw, 430], [hx + hw - (hw - ab), 430], [hx + hw - (hw - ab), y1], [hx + hw, y1]], '#e4ecee')
      silueta(g, 640 - 22 * (1 - k), y1 + 14, 520, '#101816', { mano: [mix(9, 26, k), mix(-60, -66, 0.5 + 0.5 * sin(t * 3))] }) })
    V9.resplandor(g, b, V9.prende(t, cierra), { alcance: 820, fuerza: 0.55 }); V9.wa(g, p.a, 60, 1090, o)
  })

  // Dos ventanas del mismo edificio.
  pieza('r-madru-edificio', 'madrugada', {
    pal: 'noche', hold: 7, que: 'Una ventana encendida escribe; en otra ventana del mismo edificio la leen acostados y la dejan para mañana', a: 'tenés un segundo?', b: 'mañana lo veo',
  }, (g, t, p) => {
    const W = 262, H = 244, xs = [72, 409, 746], fila = i => -90 + i * 322, ta = 1.0, apagaA = 3.0, tb = 3.75, lee = 3.3, apagaB = 5.2, A = [xs[0], fila(2)], B = [xs[2], fila(4)], la = t < apagaA ? 1 : 0, lb = t < lee || t >= apagaB ? 0 : V9.prende(t, lee)
    pared(g, '#0b1214')
    const marco = (x, y) => { g.rect(x - 12, y - 12, W + 24, H + 24, 0, '#121c1f'); g.rect(x, y, W, H, 0, '#070c0d'); g.poli([[x + W * 0.5, y], [x + W * 0.85, y], [x + W * 0.35, y + H], [x, y + H]], alfa('#9fb6c4', 0.045)); g.rect(x - 20, y + H + 12, W + 40, 14, 0, '#17242a') }
    for (let r = 0; r < 7; r++) for (const x of xs) marco(x, fila(r))
    const luzDe = ([x, y], k, c, fn) => { if (k <= 0) return; V9.resplandor(g, caja(x, y, W, H), k, { alcance: 300, fuerza: 0.42, c }); g.recorta(q => q.rect(x, y, W, H), () => { g.rect(x, y, W, H, 0, col('#070c0d', c, 0.9 * k)); fn(x, y) }) }
    const cruz = ([x, y]) => g.rect(x + W / 2 - 4, y, 8, H, 0, '#121c1f')
    luzDe(A, la, '#edc987', (x, y) => { const m = t < ta ? 3 * sin(t * 22) : 0; g.persona(x + 142, y + 168, 104, '#1d1509'); g.rect(x + 60, y + 150 + m, 34, 58, 7, '#1d1509', '#fff3d8', 4) }); cruz(A)
    luzDe(B, lb, '#8fb0b8', (x, y) => { g.rect(x, y + 176, W, 90, 0, '#0c1416'); g.elip(x + 74, y + 172, 62, 26, '#cfdfe2'); g.circ(x + 88, y + 142, 34, '#101a1c'); g.path(`M${x + 110} ${y + 200}C${x + 130} ${y + 120} ${x + 220} ${y + 130} ${x + 280} ${y + 176}L${x + 280} ${y + 260}L${x + 100} ${y + 260}Z`, '#1b292d'); g.rect(x + 122, y + 92, 54, 12, 5, '#ffffff') }); cruz(B)
    V9.wa(g, p.a, 72, A[1] - 40, { v: 'b', s: entra(p.a, 760, 104), an: 940, tema: 'claro', t0: ta, o: la ? 1 : 0.5 }); V9.wa(g, p.b, 1008, B[1] - 40, { v: 'b', yo: true, s: entra(p.b, 760, 104), an: 940, tema: 'claro', t0: tb, visto: false })
  })

  // Una respuesta por estación. Se baja y la última pregunta queda arriba del tren.
  pieza('r-madru-ultimo-tren', 'madrugada', {
    pal: 'noche', hold: 7, que: 'Ventanilla de noche: en cada estación llega una respuesta; el lead se baja y la última pregunta sigue viaje sin entregar', m: ['es para mi hijo', 'tiene ocho', 'acá me bajo'], b: 'qué días puede?', hora: '00:48',
  }, (g, t, p) => {
    const L = 4600, sale = [-0.5, 1.75, 3.5, 5.75], pos = L * (sale.reduce((a, q, i) => a + pr(t, q, i === 3 ? 2.4 : 1.35, i === 3 ? 'in2' : 'inout'), 0)), d1 = 0.02, v = t => L * sale.reduce((a, q, i) => a + pr(t, q, i === 3 ? 2.4 : 1.35, i === 3 ? 'in2' : 'inout'), 0), vel = (v(t + d1) - v(t - d1)) / (2 * d1) / L, x0 = 60, y0 = 280, w = 960, h = 440, luz = max(0, ...[1, 2, 3].map(i => 1 - abs(pos - i * L) / 700)), tt = [0.95, 3.2, 4.95]
    pared(g, '#0b1113'); V9.resplandor(g, caja(x0, y0, w, h), luz, { alcance: 620, fuerza: 0.34, c: '#f2e2b8' }); g.rect(x0 - 22, y0 - 22, w + 44, h + 44, 108, col('#18211f', '#3a4038', luz))
    g.recorta(c => c.roundRect(x0, y0, w, h, 88), () => { g.rect(x0, y0, w, h, 0, '#05090b')
      // luces lejanas y postes de la vía: se estiran con la velocidad
      for (let i = 0; i < 16; i++) { const lejos = i % 2, X = ((i * 211 - pos * (lejos ? 0.22 : 0.5)) % 1700 + 1700) % 1700 - 300, a = 9 + abs(vel) * (lejos ? 26 : 170); g.rect(X, y0 + 90 + rnd(i, 4) * 190, a, lejos ? 9 : 13, 7, alfa(['#ffce85', '#ffe9c4', '#9fc3d8'][i % 3], lejos ? 0.5 : 0.85)) }
      for (let i = 1; i <= 3; i++) { const X = 540 + i * L - pos; if (abs(X - 540) > 1500) continue
        g.rect(X - 820, y0, 1640, h, 0, '#d9caa0'); g.rect(X - 820, y0, 1640, 84, 0, '#8d8059'); g.rect(X - 820, y0 + 330, 1640, 120, 0, '#a7976d'); for (let j = -2; j <= 2; j++) g.rect(X + j * 380 - 16 + 190, y0 + 84, 32, 250, 0, '#8d8059'); g.rect(X - 150, y0 + 124, 300, 74, 12, '#1f4c3b'); g.rect(X - 100, y0 + 150, 200, 22, 11, '#e8efe9')
        if (i === 3) silueta(g, X - 250 + 60 * pr(t, 4.9, 0.9, 'sua'), y0 + 400, 262, '#1b1710', { m: 0.7 * sin(max(0, min(t, 5.8) - 4.9) * 9) * (t < 5.75 ? 1 : 0) }) }
      g.poli([[x0 + 120, y0], [x0 + 300, y0], [x0 + 60, y0 + h], [x0 - 120, y0 + h]], alfa('#ffffff', 0.05)) })
    let y = 796; p.m.forEach((s, i) => { y = V9.wa(g, s, 60, y, { s: 82, an: 960, t0: tt[i], tema: 'claro' }).y1 + 18 }); V9.wa(g, p.b, 1010, y + 10, { yo: true, s: 82, an: 960, t0: 5.95, hora: p.hora, visto: [6.35], tema: 'claro' })
  })

  // Plano fijo. Lo único que pasa es la hora: entre las tablas de la persiana entra la mañana.
  pieza('r-madru-amanece-lento', 'madrugada', {
    pal: 'noche', hold: 7, que: 'Un plano fijo: la persiana pasa de negra a blanca y la charla que empezó de noche termina con día y hora', m: ['<hola, estás? @5:30', '>acá estoy, contame @5:31', '<puedo los jueves @6:10', '>quedamos el jueves|a las 17:00 @6:58'],
  }, (g, t, p) => {
    const k = pr(t, 0.7, 5, 'sua'), cielo = k < 0.5 ? col('#0c171c', '#7f8f98', k * 2) : col('#7f8f98', '#fff4df', k * 2 - 1), x0 = 90, y0 = 270, w = 900, h = 400, n = 10, paso = h / n, tabla = col('#0b1214', '#c3c7c5', k), aire = mix(5, 19, k), tt = [0.3, 1.4, 2.75, 4.2]
    pared(g, col(NEGRO, '#a9b0b2', k)); V9.resplandor(g, caja(x0, y0, w, h), k, { alcance: 760, fuerza: 0.85, c: '#fff1d8' })
    g.rect(x0 - 24, y0 - 24, w + 48, h + 48, 0, col('#121b1c', '#e9eae6', k)); g.rect(x0, y0, w, h, 0, cielo)
    for (let i = 0; i < n; i++) { g.rect(x0, y0 + i * paso, w, paso - aire, 0, tabla); g.rect(x0, y0 + (i + 1) * paso - aire - 5, w, 5, 0, col('#101a1c', '#8f979a', k)) }
    for (const x of [x0 + 190, x0 + w - 190]) g.rect(x, y0, 5, h, 0, col('#172225', '#8f979a', k)); g.rect(x0 - 50, y0 + h + 24, w + 100, 26, 0, col('#17211f', '#f4f4f0', k))
    g.recorta(c => c.rect(0, y0 + h + 54, 1080, 1200), () => V9.charla(g, 1530, { s: 72, an: 900, x1: 1008, tema: 'claro', m: p.m, tt, vistos: { 1: [1.6, 1.85, 2.5], 3: [4.3, 4.55, 5.6] } }))
  })

  // Los tres mensajes se leen a través de la tela. Cuando levanta la almohada ya no hay foto ni segunda tilde.
  pieza('r-madru-funda', 'madrugada', {
    pal: 'noche', hold: 7.4, que: 'Los mensajes se encienden debajo de la almohada y se leen a través de la tela; al levantarla, la respuesta queda en una sola tilde y el contacto sin foto', nombre: 'Rocío', m: ['hola?', 'estás?', 'dejá'], a: 'te debo una respuesta', hora: '02:51',
  }, (g, t, p) => {
    const T = [0.45, 1.6, 2.75], i = paso(t, T), u = t - T[i], lat = t < T[0] ? 0 : V9.prende(t, T[i]) * (1 - pr(u, 0.72, 0.4, 'sua')), sube = pr(t, 3.95, 0.6, 'inout'), cerca = 4.75, manda = 5.45
    V9.plano(g, [[0, null], [cerca, [540, 830], 2.02]], () => {
      // sábana con sus pliegues y una luz de ventana muy baja: la almohada se tiene que reconocer a oscuras
      g.pega(g.sprite('sabana', 1080, 1920, () => { const c = g.c, q = c.createLinearGradient(0, 0, 1080, 1920); q.addColorStop(0, '#25312f'); q.addColorStop(1, '#0d1413'); c.fillStyle = q; c.fillRect(0, 0, 1080, 1920); for (const [a, b, d, l] of [[-40, 170, 0.35, 520], [620, 250, -0.3, 560], [-60, 1560, -0.24, 620], [520, 1660, 0.3, 640], [120, 1790, 0.1, 700]]) g.en(a, b, { r: d }, () => { g.path(`M0 0C${l * 0.3} 26 ${l * 0.7} 22 ${l} 0C${l * 0.7} 52 ${l * 0.3} 54 0 0Z`, 'rgba(4,8,8,0.4)'); g.path(`M0 -4C${l * 0.3} 20 ${l * 0.7} 16 ${l} -4C${l * 0.7} 8 ${l * 0.3} 10 0 -4Z`, 'rgba(150,175,170,0.10)') }); V9.grano(g, 0, 0, 1080, 1920, 0.05) }), 0, 0)
      V9.movil(g, 540, 930, { w: 420, h: 874, prende: cerca, halo: false }, b => { V9.fondoChat(g, { dibujos: false }); const q = V9.tema(g); g.rect(b.x0, b.y0, b.w, 128, 0, q.barra); V9.cara(g, p.nombre, b.x0 + 72, b.y0 + 70, 38, { tipo: 'gris' }); tx(g, p.nombre, b.x0 + 126, b.y0 + 70, 40, q.tx, 'i', 600)
        p.m.forEach((s, j) => V9.wa(g, s, b.x0 + 24, b.y0 + 152 + j * 88, { s: 42, an: 340, cola: j === 0 }))
        V9.wa(g, p.a, b.x1 - 24, b.y0 + 436, { yo: true, s: 46, an: 340, hora: p.hora, t0: manda, visto: [manda + 0.35] }) })
      if (sube < 1) g.en(540 + 160 * sube, 930 - 1650 * sube, { r: -0.24 * sube, s: 1 + 0.16 * sube }, () => {
        g.pega(niebla(g, 'sombraF', 1300, 1200, 26, () => g.rect(150, 150, 1000, 900, 150, 'rgba(0,0,0,0.75)')), -640, -560)
        g.pega(g.sprite('almohada', 1100, 1040, c => { const q = c.createLinearGradient(100, 0, 900, 1040); q.addColorStop(0, '#8b9a96'); q.addColorStop(0.55, '#66756f'); q.addColorStop(1, '#46534f'); g.en(550, 520, {}, () => {
          g.path('M-508 -430C-470 -478 -400 -452 -300 -446C-100 -432 100 -432 300 -446C400 -452 470 -478 508 -430C534 -390 498 -300 488 -200C474 -60 474 60 488 200C498 300 534 390 508 430C470 478 400 452 300 446C100 432 -100 432 -300 446C-400 452 -470 478 -508 430C-534 390 -498 300 -488 200C-474 60 -474 -60 -488 -200C-498 -300 -534 -390 -508 -430Z', q)
          for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (const [x, y, w] of [[330, 372, 18], [402, 270, 15], [226, 398, 12]]) g.path(`M${a * 488} ${b * 418}Q${a * (x + 70)} ${b * (y + 18)} ${a * x} ${b * y}Q${a * (x + 56)} ${b * (y + 18 + w)} ${a * 488} ${b * 418}Z`, 'rgba(18,28,26,0.28)') }) }), -550, -520)
        // lo que se cuela por la trama: la pantalla entera, difusa, y el mensaje, que sí se lee
        if (lat > 0) { g.pega(niebla(g, 'trama', 1000, 1200, 62, () => g.rect(270, 250, 460, 700, 110, '#f3f8ec')), -500, -600, lat * 0.6); const z = entra(p.m.join('|'), 350, 150, 600); g.en(0, -40, { o: lat }, () => { g.pega(niebla(g, 'globoF', 700, 420, 12, () => g.rect(110, 90, 480, 240, 90, '#ffffff')), -350, -210, 0.9); g.txt(p.m[i], 0, 0, { ...est(z, 600), c: '#33413c', b: 1.5 }) }) } })
    })
  })

  // La tele cambia de color; el mensaje entra y en el sillón nadie se mueve.
  pieza('r-madru-tele', 'madrugada', {
    pal: 'noche', hold: 6.4, que: 'La luz de una tele que no se ve parpadea en la pared; entra un mensaje y nadie se levanta del sillón', a: 'vi tu *publicidad|recién', hora: '00:35',
  }, (g, t, p) => {
    const COL = ['#4f86b8', '#c9d6de', '#b98645', '#3f7f6c', '#8fb2cc', '#22384c', '#d8c49a', '#5c8fb5'], C = g.fijo('tele', () => { let q = 0; return Array.from({ length: 40 }, (_, i) => { q += 0.16 + 0.62 * rnd(i, 6) ** 2; return q }) }), i = max(0, C.findIndex(q => q > t)), luz = col(COL[(i + 7) % 8], COL[i % 8], (t - (C[i - 1] ?? 0)) / 0.06), f = 0.8 + 0.2 * rnd(i, 3), ta = 1.5, s = entra(p.a.replace('*', ''), 780, 124), o = { s, an: 960, hora: p.hora, t0: ta, tema: 'claro', sel: 3.6 }
    pared(g); V9.resplandor(g, caja(190, 560, 700, 300), f, { alcance: 900, fuerza: 0.95, c: luz })
    V9.wa(g, p.a, 60, 420, o)
    // sillón de espaldas a nosotros, con alguien que no va a girar
    const os = '#0a100f', bor = col('#141c1b', luz, 0.42 * f); g.en(610, 1236, { r: 0.16 }, () => { g.elip(0, -6, 116, 136, bor); g.elip(-3, 6, 114, 134, '#0d1413'); g.rect(-60, 90, 120, 160, 30, '#0d1413') })
    g.rect(96, 1318, 888, 700, 90, bor); g.rect(96, 1326, 888, 700, 88, os); g.rect(20, 1430, 190, 600, 80, bor); g.rect(20, 1438, 190, 600, 78, '#0c1312'); g.rect(870, 1430, 190, 600, 80, bor); g.rect(870, 1438, 190, 600, 78, '#0c1312'); g.linea([[540, 1350], [540, 1960]], '#111a18', 6)
    // el teléfono en el apoyabrazos: vibra y se apaga
    const v = t > ta && t < ta + 0.5 ? 5 * sin(t * 90) : 0, l = V9.prende(t, ta) * (1 - pr(t, 4.6, 0.4)); V9.resplandor(g, caja(50, 1405, 130, 20), l, { alcance: 190, fuerza: 0.8 }); g.rect(48 + v, 1410, 134, 22, 9, col('#1c2624', '#f1fbf6', l))
  })

  // La alarma cae encima del mensaje. El dedo corre las dos.
  pieza('r-madru-alarma', 'madrugada', {
    pal: 'noche', hold: 6.4, que: 'La alarma de las 6:30 tapa un mensaje de las 6:29; el dedo la corre a un costado y se van los dos', horas: ['6:29', '6:30'], nombre: 'Nahuel', a: 'tenés turnos hoy?', app: 'Alarma', b: 'levantarse',
  }, (g, t, p) => {
    const t0 = 0.5, son = 2.15, tira = 4.1, z = 64, w = 940, h = z * 3.6, y = 1010, suena = t >= son && t < tira, u = t - son, pul = suena ? 0.5 + 0.5 * cos(u * TAU / 0.8) : 0, k = pr(t, tira, 0.42, 'in2'), dx = -1150 * k, sh = suena && u % 0.8 < 0.4 ? 9 * sin(u * 84) : 0, cae = pr(t, son, 0.3, 'out5'), H = p.horas[t < son ? 0 : 1]
    V9.cuarto(g, { luz: t < son ? 0.16 : mix(0.32, 1, pr(t, tira + 0.3, 1.4, 'sua')), x: 720, y: 1080 }); V9.resplandor(g, caja(120, 860, 840, 300), suena ? 0.45 + 0.55 * pul : V9.prende(t, t0) * 0.6 * (1 - k), { alcance: 620, fuerza: 0.5, c: suena ? '#ffd9a0' : PANT })
    // corridos los dos, entra la mañana: la hora sola, y nadie sabe que alguien preguntó
    const dia = pr(t, tira + 0.35, 1.0, 'sua'), P = g.P; if (dia > 0) { g.P = V9.PAL.amanecer; g.en(0, 0, { o: dia }, () => g.pega(g.sprite('manana19', 1080, 1920, () => V9.cuarto(g, { luz: 1, x: 720, y: 1080 })), 0, 0)); g.P = P }
    V9.hora(g, H, 540, 470, { s: 372, c: col(P.tx, V9.PAL.amanecer.tx, dia) })
    if (k < 1) { g.en(dx, 0, { r: -0.02 * k }, () => { if (t >= t0) g.en(540, y + 42 * cae, { s: 1 - 0.05 * cae }, () => V9.aviso(g, 0, 0, { s: z, an: w, nombre: p.nombre, texto: cae > 0.9 ? ' ' : p.a, hora: p.horas[0], tema: 'claro' }))
      if (t >= son) g.en(540 + sh, mix(y - 420, y, cae), { o: cl(u / 0.1) }, () => { g.rect(-w / 2, -h / 2, w, h, z * 0.86, '#ffffff'); const D = z * 2.2, X = -w / 2 + z * 0.62; g.rect(X, -D / 2, D, D, D * 0.23, '#101213'); g.circ(X + D / 2, 0, D * 0.36, '#ffffff'); g.linea([[X + D / 2, -D * 0.22], [X + D / 2, 0], [X + D * 0.64, D * 0.1]], '#101213', 8); const A = X + D + z * 0.45, W = w / 2 - z * 0.62 - A; tx(g, p.app, A, -z * 0.62, z, '#0b1014', 'i', 600); tx(g, p.horas[1], w / 2 - z * 0.62, -z * 0.62, 51, '#7a8086', 'd'); tx(g, p.b, A, z * 0.62, entra(p.b, W, z), '#1c2226') }) }) }
    V9.dedo(g, [[tira - 0.55, [820, 1040]], [tira, [800, 1030]], [tira + 0.42, [90, 1010]]], { toca: tira - 0.08, tf: tira + 0.5, r: 64 })
  })

  // El relojito gira todo el viaje. Abajo se abren las puertas y sale el mensaje; ya es de día.
  pieza('r-madru-ascensor', 'madrugada', {
    pal: 'noche', hold: 7, que: 'Sin señal en el ascensor: el mensaje espera con el relojito, la puerta abre en planta baja, sale, y afuera ya es de día', pisos: ['9', '7', '5', '3', '1', 'PB'], a: 'perdón, no|tenía señal', b: 'ya no hace falta', horas: ['23:51', '8:10'],
  }, (g, t, p) => {
    const ab = 3.3, dt = ab / p.pisos.length, i = min(p.pisos.length - 1, floor(t / dt)), k = pr(t, ab + 0.15, 0.75, 'inout'), piso = 1700, y0 = 470, sale = ab + 0.75, u = (t % dt) / dt, m = 474 * (1 - k), q = V9.tema(g, { tema: 'claro' })
    pared(g, col('#0b1110', '#59645f', k)); g.rect(0, piso, 1080, 260, 0, col('#0d1513', '#7d8780', k))
    // la calle de día detrás de las hojas
    if (k > 0) g.recorta(c => c.rect(66, y0, 948, piso - y0), () => { g.pega(g.sprite('calle19', 948, piso - y0, c => { const f = c.createLinearGradient(0, 0, 0, 1230); f.addColorStop(0, '#cfe0e6'); f.addColorStop(1, '#fbf6e8'); c.fillStyle = f; c.fillRect(0, 0, 948, 1230) }), 66, y0); g.pega(niebla(g, 'cuadra', 948, 1330, 9, () => { for (const [x, y, w, c] of [[-40, 330, 260, '#b9b7a8'], [200, 480, 190, '#cfc4aa'], [640, 400, 210, '#aeb6b2'], [800, 260, 220, '#c9b795']]) g.rect(x, y, w, 900, 0, c); g.rect(-20, 1040, 1000, 400, 0, '#a5a79e'); g.circ(500, 640, 110, '#7f9a78'); g.rect(488, 700, 24, 350, 0, '#6d6552') }), 66, y0) })
    for (const l of [-1, 1]) { const x = l < 0 ? 66 : 1014 - m; g.recorta(c => c.rect(x, y0, m, piso - y0), () => { g.rect(x, y0, m, piso - y0, 0, '#1b2421'); for (let j = 0; j < 12; j++) g.rect((l < 0 ? x + m - 474 : x) + j * 42, y0, 3, 1300, 0, '#202b27') }) }
    // la luz de cada piso se cuela por la rendija y sube
    if (k === 0) { g.rect(535, y0, 10, piso - y0, 0, '#050807'); const Y = mix(piso + 500, y0 - 700, u); g.recorta(c => c.rect(66, y0, 948, piso - y0), () => { V9.resplandor(g, caja(530, Y, 20, 260), 1, { alcance: 330, fuerza: 0.5, c: '#ffe6b0' }); g.rect(535, Y, 10, 260, 4, '#fff1cf') }) }
    g.rect(66 - 26, y0 - 26, 26, piso - y0 + 26, 0, '#0d1412'); g.rect(1014, y0 - 26, 26, piso - y0 + 26, 0, '#0d1412'); g.rect(40, y0 - 26, 1000, 26, 0, '#0d1412')
    g.rect(380, 262, 320, 150, 34, '#050807'); g.poli([[424, 322], [472, 322], [448, 356]], '#ffb45e'); tx(g, p.pisos[i], 588, 338, 118, '#ffb45e', 'c', 600)
    const o = { yo: true, s: entra(p.a, 640, 116), an: 960, hora: p.horas[0], visto: t < sale ? 0 : [sale, sale + 0.2, sale + 0.85], tema: 'claro', t0: 0.2 }, b = V9.wa(g, p.a, 1000, 740, o)
    if (t < sale && t > 0.6 && b.tildes) { const T = b.tildes, X = T.x1 - T.w * 0.28; g.circ(X, T.y, T.w * 0.34, q.mia); g.en(X, T.y, { r: TAU * (i + pr(u, 0, 0.6, 'inout')) }, () => V9.icono(g, 'reloj', 0, 0, T.w * 0.6, q.hrm, { lw: 2.2 })) }
    V9.wa(g, p.b, 80, b.y1 + 44, { s: entra(p.b, 780, 116), an: 960, hora: p.horas[1], tema: 'claro', t0: sale + 1.35 })
  })

  // Una pantalla olvidada en una oficina. Pasa la limpieza, corre la silla y sigue.
  pieza('r-madru-sin-nadie', 'madrugada', {
    pal: 'noche', hold: 7, que: 'Oficina vacía de noche con una pantalla encendida: pasa la limpieza, corre la silla y sigue; el lead vuelve a preguntar', a: 'hola, hablo con ventas?', b: 'hola, hablo con alguien?', horas: ['02:14', '02:31'],
  }, (g, t, p) => {
    const piso = 1720, T0 = 1.5, T1 = 4.7, xp = mix(-330, 1420, cl((t - T0) / (T1 - T0))), anda = t > T0 && t < T1, m = sin((t - T0) * 7.4), emp = T0 + (T1 - T0) * 0.44, xs = 585 + 250 * pr(t, emp, 0.9, 'out'), gira = 0.5 * sin((t - emp) * 5) * (1 - pr(t, emp, 1.6, 'lin')) * (t > emp ? 1 : 0), tb = 5.0, z = min(entra(p.a, 700, 76), entra(p.b, 700, 76)), x0 = 90, w = 900, y0 = 330, h = 560, osc = '#090e0d'
    pared(g, '#0a100f'); g.rect(-20, 1560, 1120, 500, 0, '#0d1412'); V9.resplandor(g, caja(x0, y0, w, h), 1, { alcance: 640, fuerza: 0.42 })
    for (const a of [0, 1]) g.poli([[80 + a * 560, 60], [440 + a * 560, 60], [400 + a * 480, 130], [140 + a * 480, 130]], '#0f1715')
    // escritorio y pantalla
    g.rect(500, y0 + h, 80, 180, 0, '#141d1a'); g.elip(540, 1072, 190, 20, '#141d1a'); g.rect(x0 - 22, y0 - 22, w + 44, h + 44, 26, '#050707')
    g.recorta(c => c.roundRect(x0, y0, w, h, 8), () => { g.rect(x0, y0, w, h, 0, V9.tema(g, { tema: 'claro' }).fondo); V9.wa(g, p.a, x0 + 40, y0 + 60, { s: z, an: 840, hora: p.horas[0], tema: 'claro', t0: 0.5 }); V9.wa(g, p.b, x0 + 40, y0 + 60 + z * 3.6, { s: z, an: 840, hora: p.horas[1], tema: 'claro', t0: tb }) })
    g.pega(niebla(g, 'mesa19', 1080, 300, 14, () => g.elip(540, 60, 430, 40, alfa(PANT, 0.5))), 0, 1030); g.rect(-20, 1086, 1120, 34, 0, '#1a2521'); g.rect(-20, 1120, 1120, 440, 0, '#0c1211'); g.linea([[-20, 1087], [1100, 1087]], alfa(PANT, 0.4), 4)
    // silla: gira al recibir el empujón
    g.elip(xs, piso - 40, 210, 22, 'rgba(0,0,0,0.35)'); g.en(xs, 0, { sx: 1 - 0.35 * abs(gira) }, () => { g.rect(-150, 1010, 300, 330, 62, '#040706'); g.linea([[-118, 1024], [118, 1024]], alfa(PANT, 0.4), 5); g.rect(-172, 1392, 344, 64, 30, '#040706'); g.rect(-16, 1320, 32, 320, 0, '#040706'); for (const a of [-150, 0, 150]) { g.linea([[0, 1610], [a, 1668]], '#040706', 24); g.circ(a, 1684, 20, '#040706') } })
    // la persona de la limpieza con su balde
    if (anda) { g.en(xp, 0, {}, () => { silueta(g, 0, piso + 30, 1300, osc, { m: 0.85 * m, mano: [26, -58 + m], inclina: 0.03 }); g.linea([[395, 700], [330, 1712]], osc, 22); g.poli([[250, 1500], [470, 1500], [440, 1716], [280, 1716]], osc); g.circ(300, 1726, 20, osc); g.circ(422, 1726, 20, osc); g.linea([[252, 1500], [468, 1500]], alfa(PANT, 0.35), 5) }) }
  })

  // ══ BORRADOR ══

  // Se ve con los ojos del que escribe: los párpados pesan más que la ortografía.
  pieza('r-madru-manda-y-duerme', 'madrugada', {
    pal: 'campo', hold: 7, que: 'Macro del campo encandilando, visto con sueño: escribe torcido, arregla la mitad, manda y se le cierran los ojos', a: 'hola wuiero inof', borra: '<4', b: 'info', hora: '03:32',
  }, (g, t, p) => {
    const z = entra(p.a, 900, 150), T = [0.35, 0.9], r = V9.renglon(g, 1010, { s: z, sb: z * 0.86, alto: 2.6, pasos: [p.a, T[1], p.borra, 0.25, p.b], escribe: T[0], vel: 1.25, envia: true, hora: p.hora })
    const e = r.envia, cierre = V9.tabla(t, [[0, 0.5], [0.3, 0.06], [1.1, 0.12], [1.75, 0.66], [1.95, 0.08], [2.7, 0.2], [3.3, 0.8], [3.55, 0.1], [e, 0.14], [e + 0.9, 0.13], [e + 1.25, 0.5], [e + 1.45, 0.34], [e + 2.1, 1.15]])
    const pa = niebla(g, 'parpado', 1500, 1500, 22, () => g.path('M-60 -60L1560 -60L1560 1440C1330 1190 1040 1060 750 1060C460 1060 170 1190 -60 1440Z', '#020303'), 0.4), d = 1060 * cierre
    // el borde de cada párpado es un arco: la pantalla queda como una almendra de luz
    g.rect(-20, -200, 1120, max(0, 260 + d - 1000), 0, '#020303'); g.pega(pa, -210, -1130 + d); g.en(540, 1920 + 1160 - d * 0.86, { r: PI }, () => g.pega(pa, -750, 0))
  })

  // Tres chats, la misma promesa. La pantalla se va apagando y el último campo queda abierto.
  pieza('r-madru-promesa', 'madrugada', {
    pal: 'campo-dm-noche', hold: 7, que: 'Desde la cama le promete a uno que mañana es el primero, lo programa, y repite la promesa en el chat siguiente', quien: ['Rocío', 'Bruno', 'Marta'], m: ['mañana te escribo|primero a vos', 'y a vos', 'y a vos'], cuando: 'mañana 8:00',
  }, (g, t, p) => {
    const T = [0, 3.5, 5.15], i = paso(t, T), u = t - T[i], q = V9.tema(g), z = [entra(p.m[0], 890, 150), 190, 190][i], k = V9.tecleo([p.m[i].replace('|', ' ')], u - 0.3, { vel: i ? 1.9 : 2.1, duda: false }), env = i < 2 ? 0.3 + k.fin + 0.38 : 99, ido = u >= env, R = V9.renglones(ido ? '' : k.s, 910, z), y0 = 1000, luz = [1, 0.8, 0.58][i] - (i === 2 ? 0.2 * pr(u, 1.4, 0.4) : 0)
    g.fondo(q.fondo); V9.cabecera(g, p.quien[i], 370, { s: 84, atras: false, fondo: false })
    g.rect(0, y0, 1080, 1920 - y0, 0, q.campo); const s = ido ? '' : k.s; if (!s) tx(g, 'Mensaje…', 84, y0 + 90 + z * 0.62, z, q.ph); R.L.forEach((l, j) => tx(g, l.s, 72, y0 + 90 + (j + 0.5) * z * 1.24, z, q.tx))
    const c = k.u; if (!ido && (u < 0.3 || c < 0.52 || (c - 0.52) % 1 > 0.4)) { const n = s ? R.L.length - 1 : 0; g.rect(76 + (s ? R.L[n].w : 0), y0 + 90 + n * z * 1.24, 9, z * 1.24, 4, q.cur) }
    if (ido) g.recorta(c => c.rect(0, 480, 1080, y0 - 480), () => { const b = V9.dm(g, p.m[i], 1010, y0 - 130, { yo: true, v: 'b', s: 92, an: 930, t0: T[i] + env, entra: 'sube' }); if (u > env + 0.3) { V9.icono(g, 'reloj', 1010 - an(p.cuando, 54) - 46, b.y1 + 58, 52, q.hr); tx(g, p.cuando, 1006, b.y1 + 58, 54, q.hr, 'd') } })
    if (luz < 1) g.rect(0, 0, 1080, 1920, 0, alfa('#000000', 1 - luz))
  })

  // ══ REPARTO ══

  // la noche con un agujero de luz en (x, y)
  const tiniebla = (g, x, y, o = 1) => g.pega(g.sprite('tiniebla', 3200, 3200, c => { const q = c.createRadialGradient(1600, 1600, 60, 1600, 1600, 860); q.addColorStop(0, 'rgba(3,6,5,0)'); q.addColorStop(0.45, 'rgba(3,6,5,0.42)'); q.addColorStop(1, 'rgba(3,6,5,0.9)'); c.fillStyle = q; c.fillRect(0, 0, 3200, 3200) }, 0.2), x - 1600, y - 1600, o)

  // Recorre el pasillo con una linterna. En la última puerta se sienta.
  pieza('r-madru-sereno', 'madrugada', {
    pal: 'escena-noche', hold: 7, que: 'Una burbuja con farol recorre un pasillo de puertas cerradas, golpea en cada una y se sienta a esperar en la última', a: 'hay alguien|despierto?', b: 'bueno,|espero acá',
  }, (g, t, p) => {
    const piso = 1440, E = 1080, x = i => 350 + i * E, va = [[-0.35, x(0)], [1.45, x(1)], [3.4, x(2)]], toca = [0.8, 3.0, 4.95], cam = E * (pr(t, 1.45, 1.42, 'sua') + pr(t, 3.4, 1.42, 'sua')), sienta = 5.5, s = entra(p.a, 440, 100), ult = toca.filter(q => t >= q).pop()
    V9.piso(g, piso)
    g.en(-cam, 0, {}, () => {
      for (let i = 0; i < 3; i++) { const u = t - toca[i], v = u > 0 && u < 0.3 ? 5 * sin(u * 62) * (1 - u / 0.3) : 0; V9.puerta(g, x(i) + 490 + v, piso, { w: 440, h: 1010 }) }
      g.rect(-200, piso, 3800, 5, 0, '#0a100e')
      // el farol: cuelga de su costado y queda en el piso cuando se sienta. La luz va detrás de la burbuja para no lavarle el texto
      const quien = () => V9.personaje(g, t < sienta ? p.a : p.b, -330, piso, { s, anda: va, paso: 760, golpe: ult ? [ult, 1] : undefined, poses: [[0, 'parado'], [sienta, 'sentado', 0.25], [sienta + 0.4, 'flojo', 0.5]] }), b = V9.mudo(g, quien), baja = pr(t, sienta - 0.25, 0.3, 'in2'), fx = b.x1 + 34, fy = mix(b.y0 + 120, piso - 100, baja), on = 1 - 0.3 * pr(t, 6.1, 0.7, 'sua'); V9.resplandor(g, caja(fx - 40, fy + 20, 80, 80), on, { alcance: 560, fuerza: 0.7, c: '#ffd58c' }); quien()
      g.en(fx, fy, { r: 0.12 * sin(t * 6) * (1 - baja) }, () => { g.linea(V9.curva([[-26, 14], [0, -30], [26, 14]], 8), '#0a0f0d', 7); g.rect(-34, 8, 68, 16, 6, '#0a0f0d'); g.rect(-27, 24, 54, 62, 6, col('#b98a45', '#fff0c4', on)); g.rect(-36, 84, 72, 16, 6, '#0a0f0d') })
      tiniebla(g, fx - 200, fy + 10, 0.94)
    })
  })

  // Sale en pantuflas, pregunta quién es y vuelve a la cama.
  pieza('r-madru-luz-pasillo', 'madrugada', {
    pal: 'escena-noche', hold: 7, que: 'Golpean de noche: alguien abre en pantuflas, pregunta quién es a esta hora, le contestan que quiere comprar y vuelve a dormir', hola: 'hola?', a: 'quién es a|esta hora?', b: 'alguien|que quiere|comprar',
  }, (g, t, p) => {
    const piso = 1420, abre = 1.35, dice = 3.0, vuelve = 4.55, cierra = 5.15, k = pr(t, abre, 0.5, 'out') * (1 - pr(t, cierra, 0.4, 'in2')), xd = 792, v = t > 0.7 && t < 1.0 ? 5 * sin(t * 62) : 0, ya = t < dice ? p.hola : p.b
    V9.piso(g, piso)
    const sa = entra(p.a, 320, 74); V9.puerta(g, xd + v, piso, { w: 470, h: 980, bisagra: 'd', abre: k, luz: '#e9c47f', dentro: () => {
      const x = t < vuelve ? mix(xd + 420, xd + 14, pr(t, abre + 0.12, 0.55)) : mix(xd + 14, xd + 520, pr(t, vuelve, 0.75, 'in2')), pasos = abs(sin(t * 12)) * ((t > abre && t < abre + 0.55) || t > vuelve ? 1 : 0), b = V9.personaje(g, p.a, x, piso - 26, { s: sa, an: 460, yo: true, cola: false, sombra: false, poses: [[0, 'sentado'], [abre + 0.7, 'parado', 0.3], [vuelve - 0.1, 'sentado', 0.3]] })
      for (const l of [-1, 1]) { const px = x + l * 74, py = piso - 6 - 12 * (l > 0 ? pasos : 1 - pasos) * (pasos ? 1 : 0); g.rect(px - 52, py - 22, 104, 24, 12, '#8f3f36'); g.path(`M${px - 56} ${py - 8}C${px - 60} ${py - 52} ${px + 4} ${py - 50} ${px + 10} ${py - 8}Z`, '#b9564a') } } })
    const b = V9.personaje(g, ya, 318, piso, { s: t < dice ? 116 : entra(p.b, 380, 90), golpe: [0.7, 1], poses: [[0, 'parado'], [cierra + 0.55, 'sentado', 0.6]] })
    tiniebla(g, mix(270, xd - 60, k), piso - 260, 1 - 0.62 * k)
  })
}
