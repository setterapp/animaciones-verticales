// 06 · El comentario de hater: la frase incómoda sobre la IA y lo que se hace con ella. Comentarios y charlas inventados.
{ const { pieza, pr, mix, cl } = V9, { min, max } = Math
  V9.familia('hater', 'El comentario de hater', 'La frase incómoda sobre la IA y lo que se hace con ella, con calma y con gracia.')

  // comentario con su piel, a lo ancho del pecho; y = centro. `mio` = el que contesta
  const suyo = (g, s, y, o) => V9.comentario(g, s, 108, y, { v: 'c', an: 864, s: 62, piel: true, responder: false, corazon: false, nombre: 'Nico', hace: '2 h', ...o })
  const mio = (g, s, y, o) => suyo(g, s, y, { nombre: 'Leo', hace: 'ahora', autor: true, ...o })
  // cuerpo de letra para que la frase entre en un renglón de comentario
  const enUno = (s, tope = 92) => min(tope, 850 / (2.4 + V9.mide(V9.limpia(s), { s: 100, w: 400, f: 'i', ls: -0.03 }) / 100))
  const CHINCHE = 'M12 17v5M9 10.760a2 2 0 0 1-1.110 1.790l-1.780.900A2 2 0 0 0 5 15.240V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.760a2 2 0 0 0-1.110-1.790l-1.780-.900A2 2 0 0 1 15 10.760V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'

  // ══ VIDRIO ══
  pieza('r-hater-una-letra', 'hater', {
    sobre: true, pal: 'vidrio', hold: 5.4, que: 'La última palabra del comentario se selecciona y se cambia por otra', a: 'eso suena a *bot', b: 'vos', sello: 'editado',
  }, (g, t, p, D) => {
    const base = V9.limpia(p.a).split(' ').slice(0, -1), escribe = 2.75, k = V9.tecleo([p.b], t - escribe, { vel: 0.62 }), borrada = t >= 2.3
    const s = enUno(p.a.length > base.join(' ').length + p.b.length + 2 ? p.a : [...base, p.b].join(' '))
    const txt = !borrada ? p.a : k.s ? `${base.join(' ')} *${k.s}` : [...base.slice(0, -1), '*' + base[base.length - 1]].join(' ')
    const b = suyo(g, txt, 1290, { s, hace: t > escribe + k.fin + 0.55 ? p.sello : '2 h', t0: 0.2, tf: D - 0.5, sel: borrada ? undefined : 1.45 })
    const u = t - escribe - k.fin
    if (borrada && b.sel && t < D - 0.5 && (u < 0.5 || (u > 0.9 && u < 1.4))) g.rect(b.sel.x1 + (k.s ? s * 0.05 : s * 0.28), b.sel.y - s * 0.6, 7, s * 1.2, 3, '#6aa8ff')
  })

  pieza('r-hater-se-borra', 'hater', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'Le contestan y el comentario desaparece; la respuesta queda hablándole a nadie', a: 'nadie habla con una máquina', b: 'hablaste vos, recién',
  }, (g, t, p, D) => {
    const s = min(66, enUno(p.a), enUno(p.b))
    suyo(g, p.a, 1180, { s, hace: '3 min', t0: 0.2, tf: 3.5, sale: 'repliega' })
    // la respuesta sube a ocupar el lugar vacío, recién cuando ya se notó el hueco
    mio(g, p.b, mix(1412, 1290, V9.empuja(t, 4.15)), { s, t0: 1.75, tf: D - 0.45 })
  })

  pieza('r-hater-corazones', 'hater', {
    sobre: true, pal: 'vidrio', hold: 6.2, que: 'Cada corazón que cae en la respuesta la agranda y achica el comentario: cambian de tamaño entre las dos', a: 'la gente se da cuenta', b: 'el visto se nota más',
  }, (g, t, p, D) => {
    const E = s => ({ s, w: 500, f: 'i', ls: -0.04 }), tope = s => min(88, 88 * 860 / V9.mide(s, E(88))), A = [0.9, 1.3, 1.62], B = [3.15, 3.5, 3.75, 3.95, 4.12, 4.3, 4.6], T = V9.tema(g)
    // cada corazón de la respuesta le pasa un poco de tamaño: lo que gana una lo pierde la otra
    const k = B.reduce((a, q) => a + pr(t, q, 0.3, 'out5'), 0) / B.length, za = mix(tope(p.a), 54, k), zb = mix(54, tope(p.b), k), alto = z => 104 + z * 1.24
    const tarjeta = (nombre, texto, z, y, tt, t0, tf) => V9.pon(g, V9.caja(60, y, 960, alto(z)), { t0, tf }, () => {
      const n = tt.filter(q => t >= q).length, u = n ? t - tt[n - 1] : 9, late = u < 0.4 ? 1 + 0.28 * Math.sin(Math.PI * cl(u / 0.2)) - 0.06 * Math.sin(Math.PI * cl((u - 0.2) / 0.2)) : 1
      g.rect(60, y, 960, alto(z), 46, T.sup); V9.cara(g, nombre, 134, y + 54, 34); g.txt(nombre, 186, y + 54, { s: 50, w: 600, f: 'i', ls: -0.03, a: 'i', c: T.gr })
      g.en(n ? 900 : 956, y + 56, { s: late }, () => V9.icono(g, 'corazon', 0, 0, 68, n ? '#ff3040' : '#b9babd', { lleno: n > 0 }))
      if (n) g.txt(String(n), 968, y + 54, { s: 62, w: 600, f: 'i', ls: -0.03, c: '#ffffff' })
      g.txt(texto, 100, y + 88 + z * 0.6, { ...E(z), a: 'i', c: V9.col('#ffffff', '#b9babd', nombre === 'Nico' ? k : 0) })
    }, 'foco')
    tarjeta('Nico', p.a, za, 1095, A, 0.2, D - 0.45); tarjeta('Leo', p.b, zb, 1095 + alto(za) + 16, B, 2.2, D - 0.4)
  })

  pieza('r-hater-elige-palabra', 'hater', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'El dedo selecciona una sola palabra de la crítica; el resto se va, la palabra crece y la respuesta contesta esa', a: 'mandan mensajes *repetidos de robot', b: '¿cuál se repitió?',
  }, (g, t, p, D) => {
    const o = { s: 66, hace: '1 h', piel: false }, elige = 2.75, y = 1290, P = 40, T = V9.tema(g), pal = p.a.match(/\*([^ *|]+)/)[1], E = s => ({ s, w: 500, f: 'i', ls: -0.04 })
    const m = suyo(g, p.a, y, { ...o, solo: true }), k = pr(t, elige + 0.12, 0.5, 'inout'), y0 = mix(m.y0 - P, 1095, k), y1 = mix(m.y1 + P, 1495, k)
    V9.pon(g, V9.caja(60, y0, 960, y1 - y0), { t0: 0.2, tf: D - 0.45 }, () => {
      g.rect(60, y0, 960, y1 - y0, 50, T.sup)
      let c = m.sel; if (k < 1) g.en(0, 0, { o: 1 - pr(t, elige, 0.16) }, () => { c = suyo(g, p.a, y, { ...o, sel: t < elige ? 1.75 : undefined }).sel || c })
      if (t < elige || !c) return
      // la palabra elegida sale de su renglón y pasa a ser el tema
      const z = mix(66, min(156, 156 * 840 / V9.mide(pal, E(156))), k), w = V9.mide(pal, E(z)), X = mix(c.x, 540, k), Y = mix(c.y, 1202, k)
      g.rect(X - w / 2 - z * 0.06, Y - z * 0.62, w + z * 0.12, z * 1.24, z * 0.06, V9.alfa(T.cur, 0.42)); g.txt(pal, X, Y, { ...E(z), c: '#ffffff' })
      const zb = min(88, 88 * 760 / V9.mide(p.b, E(88))), wb = V9.mide(p.b, E(zb)), x0 = 540 - (wb + 116) / 2
      V9.pon(g, V9.caja(x0, 1340, wb + 116, 110), { t0: 3.6 }, () => { V9.cara(g, 'Leo', x0 + 46, 1398, 46); g.txt(p.b, x0 + 116, 1396, { ...E(zb), a: 'i', c: '#ffffff' }) }, 'seca')
    }, 'foco')
    const c = m.sel; if (c) V9.dedo(g, [[1.3, [c.x0 + 10, c.y + 30]], [2.1, [c.x1 + 6, c.y + 40]]], { toca: 1.7, tf: 2.35 })
  })

  pieza('r-hater-mismo-minuto', 'hater', {
    sobre: true, pal: 'vidrio', hold: 4.6, que: 'La respuesta llega antes de que el comentario termine de enfocarse', a: 'seguro tarda un siglo', b: 'decime', horas: ['ahora', '1 min'],
  }, (g, t, p, D) => {
    const hace = p.horas[t < 2.5 ? 0 : 1]
    suyo(g, p.a, 226, { s: enUno(p.a, 54), hace, t0: 0.15, d: 0.75, tf: D - 0.45 })
    mio(g, p.b, 1290, { s: enUno(p.b, 124), rf: 0.8, hace, autor: false, t0: 0.72, d: 0.13, tf: D - 0.4 })
  })

  pieza('r-hater-mas', 'hater', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'El comentario está cortado con «más»; al abrirlo era una pregunta seria', a: 'los setters con IA…', mas: 'más', b: 'los setters con IA son raros. che, pero *cómo *es?',
  }, (g, t, p, D) => {
    const corto = `${p.a} *${p.mas}`, z = min(66, enUno(corto)), P = z * 0.6, o = { v: '', s: z, hace: '5 h', piel: false }, x = 1.75, y = 1150
    const c = suyo(g, corto, y, { ...o, solo: true }), l = suyo(g, p.b, y, { ...o, solo: true }), h = mix(c.h, l.h, pr(t, x, 0.34, 'out5')), abre = t >= x, B = [c.x0 - P, c.y0 - P, c.w + 2 * P, h + 2 * P, z * 0.8]
    V9.pon(g, V9.caja(...B), { t0: 0.2, tf: D - 0.45 }, () => {
      g.rect(...B, V9.tema(g).sup)
      g.recorta(k => k.roundRect(...B), () => {
        suyo(g, abre ? p.b : p.a, y, { ...o, sel: abre ? 3.1 : undefined })
        if (!abre) g.txt(p.mas, c.sel.x0, c.sel.y, { s: z, w: 400, f: 'i', ls: -0.02, c: '#a5a5a2', a: 'i' })
      })
    }, 'foco')
    V9.dedo(g, [[1.35, [c.sel.x, c.sel.y + 14]]], { toca: x - 0.06, tf: x + 0.2 })
  })

  pieza('r-hater-tres-una', 'hater', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Las dudas se empujan en el mismo lugar; la respuesta entra una vez y se queda',
    dudas: ['Nico|se nota que es IA', 'Vera|va a contestar mal', 'Rama|no va a sonar a mí', 'Sofi|me da miedo soltarlo'], b: 'lo probás vos primero',
  }, (g, t, p, D) => {
    const tt = [0.2, 1.4, 3.45, 4.65], L = p.dudas.map(d => d.split('|')), z = min(66, ...L.map(([, s]) => enUno(s)), enUno(p.b)), P = z * 0.6, Y = 1180
    let i = 0; while (i + 1 < L.length && t >= tt[i + 1]) i++
    const c = suyo(g, 'x', Y, { s: z, solo: true }), m = V9.caja(c.x0 - P, c.y0 - P, c.w + 2 * P, c.h + 2 * P), k = i ? pr(t, tt[i], 0.24, 'io5') : 1
    const una = (j, dy) => suyo(g, L[j][1], Y + dy, { s: z, nombre: L[j][0], hace: `${j * 7 + 4} min`, piel: false })
    V9.pon(g, m, { t0: tt[0], tf: D - 0.45 }, () => {
      g.rect(m.x0, m.y0, m.w, m.h, z * 0.8, V9.tema(g).sup)
      g.recorta(q => q.roundRect(m.x0, m.y0, m.w, m.h, z * 0.8), () => { if (k < 1) una(i - 1, -m.h * k); una(i, m.h * (1 - k)) })
    }, 'foco')
    mio(g, p.b, Y + m.h + 18, { s: z, t0: 2.35, tf: D - 0.4 })
  })

  pieza('r-hater-dice-que-si', 'hater', {
    sobre: true, pal: 'vidrio', hold: 5.6, que: 'Le preguntan si es un bot; dice que sí, espera y sigue atendiendo', a: 'sos un bot?', b: 'sí', c: 'y son las 3, contame',
  }, (g, t, p, D) => {
    const tf = D - 0.45, f = { yo: true, visto: false, s: 96, an: 700, entra: 'foco', tf }
    V9.wa(g, p.a, 540, 236, { a: 'c', v: 'c', s: 84, t0: 0.2, entra: 'foco', tf })
    const n = V9.wa(g, p.b, 640, 1090, { ...f, t0: 1.35, cola: t < 2.9 })
    V9.wa(g, p.c, 640, n.y1 + 16, { ...f, an: 580, s: 84, t0: 2.9 })
    if (t < tf + 0.36) g.en(0, 0, { o: pr(t, 0.75, 0.25) * (1 - pr(t, tf, 0.3)) }, () => V9.robot(g, 836, 1322, 15,{ gesto: [[0, 'parpadea'], [1.75, 'mira'], [2.85, 'parpadea']], ojos: '#0b1014' }))
  })

  // ══ VENTANA ══
  pieza('r-hater-pegatina', 'hater', {
    pal: 'negro', hold: 5, que: 'El comentario se despega de la hoja y queda de pegatina sobre el reel que le contesta', a: 'los setters de verdad|venden mejor', resp: 'Respuesta a', items: ['Caro|muy bueno|1 h', 'Vera|lo comparto|4 h'],
  }, (g, t, p) => {
    const x0 = 50, w = 980, y0 = 130, h = 1660, despega = 1.15, cae = 1.75, llega = 2.3, z = 88
    // el reel recién corre cuando la pegatina ya está puesta
    const real = g.t; g.t = max(0, t - llega); V9.reel(g, 540, y0 + h / 2, { w, h, fondo: 'persona', quien: 'Leo', nombre: 'Leo', va: 5, zoom: 1.04 + 0.03 * g.t, luz: mix(0.5, 0.9, pr(t, cae, 0.5)) }); g.t = real
    if (t < llega) g.en(540, 660, { o: 1 - pr(t, llega - 0.12, 0.12) }, () => V9.icono(g, 'play', 0, 0, 190, '#ffffff', { lleno: true }))
    let c = null
    g.recorta(k => k.roundRect(x0, y0, w, h, w * 0.056), () => { const H = V9.comentarios(g, { x0, w, piso: y0 + h, alto: [[0, 1090], [cae, 0]], s: 62, n: '3', items: [p.items[0], { nombre: 'Nico', texto: p.a, hace: '2 h', gris: t >= despega }, p.items[1]] }); c = H.items && H.items.Nico })
    if (t < despega) return
    const from = c || { x: 540, y: 1130 }, k = pr(t, cae, llega - cae, 'inout'), R = V9.renglones(p.a, 800, z, 600), cw = max(R.W, 620) + z * 1.2, ch = R.n * z * 1.2 + z * 2.15
    const s = mix(mix(0.72, 0.8, pr(t, despega, 0.2)), 1, k), y = mix(from.y - 14 * pr(t, despega, 0.2), 410, k)
    g.en(540, y, { s: s * (1 + 0.05 * Math.sin(Math.PI * cl((t - llega + 0.1) / 0.3))), r: -0.07 * pr(t, despega, 0.5, 'sua') }, () => {
      g.rect(-cw / 2, 10 - ch / 2, cw, ch, z * 0.45, 'rgba(0,0,0,0.22)'); g.rect(-cw / 2, -ch / 2, cw, ch, z * 0.45, '#ffffff')
      V9.cara(g, 'Nico', -cw / 2 + z * 1.05, -ch / 2 + z * 0.98, z * 0.44)
      g.txt(`${p.resp} Nico`, -cw / 2 + z * 1.7, -ch / 2 + z * 0.98, { s: 52, w: 400, f: 'i', ls: -0.02, a: 'i', c: '#6d7479' })
      R.L.forEach((l, i) => g.txt(l.s, -cw / 2 + z * 0.6, -ch / 2 + z * (2.2 + i * 1.2), { s: z, w: 600, f: 'i', ls: -0.04, a: 'i', c: '#0b1014' }))
    })
  })

  pieza('r-hater-traba', 'hater', {
    pal: 'negro', hold: 6.4, que: 'El dedo va a eliminar la crítica, se frena y la fija primero', a: 'le va a contestar mal', fija: 'Fijado', titulo: 'que lo vean|todos', otros: ['Caro|muy bueno|1 h', 'Vera|me sirvió|3 h', 'Tomás|crack|5 h'],
  }, (g, t, p) => {
    // la hoja baja un poco al final y descubre el titular
    const z = 72, H = 335, abre = 0.95, toca = 3.05, sube = 3.4, W = 190, q = V9.tema(g), baja = V9.empuja(t, sube + 0.65), top = mix(250, 610, baja), Y = top + 230
    V9.comentarios(g, { alto: [[-1, 0], [0.05, 1920 - top]], s: 68, n: '4', items: [] })
    const dy = (1920 - top) * (1 - V9.empuja(t, 0.05)), k = V9.empuja(t, sube), abierta = pr(t, abre, 0.45, 'io5') * (1 - pr(t, sube - 0.15, 0.25, 'io5')), [x0, x1] = [1080 - 2 * W, 1080 - W]
    const fila = (nombre, texto, hace, n, o = {}) => V9.comentario(g, texto, 60, Y + dy + n * H, { nombre, hace, s: z, an: 960, ...o })
    g.recorta(c => c.rect(0, top + dy + 180, 1080, 1920), () => {
      p.otros.forEach((s, i) => { const [n, x, h] = s.split('|'); g.en(0, 0, { o: i === 2 ? 1 - baja : 1 }, () => fila(n, x, h, i ? i + 1 : k)) })
      const y = Y + dy + (1 - k) * H - 34
      if (abierta > 0) { const en = t < 1.75 ? 0 : t < 2.5 ? 2 : 1; [[x0, '#7d868c', CHINCHE, 1], [x1, '#e5484d', 'borrar', 2]].forEach(([x, c, i, n]) => { g.rect(x, y, W + 2, H - 20, 0, en === n ? V9.col(c, '#000000', 0.24) : c); V9.icono(g, i, x + W / 2, y + (H - 20) / 2, 92, '#ffffff') }) }
      g.en(-2 * W * abierta, 0, {}, () => { g.rect(0, y, 1080, H - 20, 0, q.sup); fila('Nico', p.a, t >= sube + 0.25 ? p.fija : '2 h', 1 - k, { corazon: t < sube + 0.25 }); if (t >= sube + 0.25) V9.icono(g, CHINCHE, 984, y + 104, 66, q.tx) })
    })
    const cy = Y + H + 104
    V9.dedo(g, [[0.8, [860, cy]], [abre + 0.4, [520, cy]], [2.05, [x1 + W / 2, cy + 20]], [2.85, [x0 + W / 2, cy + 20]]], { toca: [0.95, toca], tf: toca + 0.25 })
    if (t > sube + 0.65) g.recorta(c => c.rect(0, 0, 1080, top), () => V9.titular(g, p.titulo, 540, 390, { s: 176 }))
  })

  pieza('r-hater-vuelve', 'hater', {
    pal: 'mediodia-dm', hold: 6, que: 'El mismo nombre: hace un mes criticaba en público, hoy pregunta en privado', antes: 'hace un mes', a: 'no sirve|para nada', hoy: 'hoy', b: 'che, y para|mi caso?', yo: 'contame',
  }, (g, t, p) => {
    // la cara queda en el mismo lugar en las dos tomas: es la misma persona
    V9.tomas(g, [[0, () => {
      V9.titular(g, p.antes, 68, 370, { a: 'i', s: 210, an: 940 })
      V9.comentario(g, p.a, 64, 760, { nombre: 'Rama', hace: '4 sem', s: 136, rf: 0.7, an: 960, corazon: false, t0: 0.45, entra: 'corte' })
    }], [2.5, () => {
      V9.titular(g, p.hoy, 64, 370, { a: 'i', s: 210 })
      const c = V9.cara(g, 'Rama', 64 + 95, 760 + 95, 95); g.txt('Rama', c.x1 + 57, 855, { s: 100, w: 600, f: 'i', ls: -0.034, a: 'i' })
      const m = V9.dm(g, p.b, 64, 1010, { s: 116, an: 930, t0: 0.75 })
      V9.dm(g, p.yo, 1016, m.y1 + 36, { s: 116, yo: true, t0: 2.35 })
    }, 'noche-dm']])
  })

  // ══ MESA DE LUZ ══
  pieza('r-hater-prueba', 'hater', {
    pal: 'noche', hold: 6.4, que: 'Escribe a las 3 para probar que no hay nadie; la pantalla se apaga y vuelve a prenderse', a: 'a ver si estás despierto', b: 'estoy. vos?', hora: '03:12', nombre: 'Leo',
  }, (g, t, p) => {
    const off = 2.55, on = 3.3, primera = t < off + 0.13, o = { w: 860, h: 1640, tema: 'claro', ...(primera ? { prende: 0.25, apaga: off } : { prende: on }) }
    const luz = primera ? V9.prende(t, 0.25) * (1 - pr(t, off, 0.12, 'lin')) : V9.prende(t, on), X = 540, Y = 960
    V9.cuarto(g, { motivo: 'persiana', luz: 0.32 })
    V9.resplandor(g, V9.caja(X - 430, Y - 820, 860, 1640), luz, { alcance: 520, fuerza: 0.42 })
    V9.movil(g, X, Y, o, b => {
      if (primera) {
        V9.fondoChat(g, { tema: 'claro' }); g.rect(b.x0, b.y0, b.w, 236, 0, '#f6f3ee')
        V9.cara(g, p.nombre, b.x0 + 130, b.y0 + 140, 62); g.txt(p.nombre, b.x0 + 222, b.y0 + 140, { s: 72, w: 600, f: 'i', ls: -0.03, a: 'i', c: '#0b1014' })
        V9.wa(g, p.a, b.x1 - 36, 860, { s: 98, an: 730, yo: true, tema: 'claro', hora: p.hora, t0: 0.85, visto: [0.95, 1.2] })
      } else {
        g.rect(b.x0, b.y0, b.w, b.h, 0, '#dfe4e2'); V9.hora(g, p.hora, X, 520, { s: 270, c: '#101312' })
        V9.aviso(g, X, 960, { s: 64, an: 740, nombre: p.nombre, texto: p.b, tema: 'claro' })
      }
    })
  })

  // ══ BORRADOR ══
  pieza('r-hater-enojado', 'hater', {
    pal: 'campo-dm-noche', hold: 7.8, que: 'Escribe enojado y no lo manda; al otro día lo pisa con cuatro palabras', critica: 'eso es un bot', a: '*NO|*ENTENDISTE|*NADA', b: 'probalo|y me decís', horas: ['23:58', '9:10'],
  }, (g, t, p) => {
    const T = 3.35, dia = t >= T, P0 = g.P; if (dia) g.P = V9.PAL['campo-dm']
    const q = V9.tema(g), pisa = T + 1.45; g.fondo(q.fondo)
    V9.hora(g, p.horas[dia ? 1 : 0], 64, 420, { s: 330, a: 'i' })
    V9.comentario(g, p.critica, 64, 680, { nombre: 'Nico', hace: dia ? '10 h' : '1 h', s: 88, an: 960, responder: false, corazon: false })
    g.rect(40, 960, 1000, 680, 110, q.campo)
    const o = { a: 'i', s: 164, an: 880, w: 500, lh: 1.16 }
    if (!dia) V9.titular(g, p.a, 100, 1300, { ...o, modo: 'teclea', t0: 0.55, vel: 1.15 })
    else if (t < pisa) V9.titular(g, p.a, 100, 1300, { ...o, sel: T + 0.65 })
    else V9.titular(g, p.b, 100, 1300, { ...o, modo: 'teclea', t0: pisa + 0.15, vel: 1.35 })
    g.P = P0
  })

  pieza('r-hater-del-otro-lado', 'hater', {
    pal: 'campo-dm', hold: 7.4, que: 'El que critica escribe la burla, borra el final y manda una consulta', a: 'cómo contesta', burla: ' este robot jaja', b: '?', nombre: 'Nico',
  }, (g, t, p) => {
    const k = V9.renglon(g, 995, { s: 158, sb: 104, vel: 1.5, escribe: 0.45, duda: false, pasos: [p.a, p.burla, 0.95, '<' + p.burla.length, 0.5, p.b], envia: true, visto: false })
    // de este lado está él: se ve quién escribe y qué teclas aprieta
    V9.teclado(g, 1230, { tec: t < k.envia ? k.tec : null })
    V9.cara(g, p.nombre, 196, 320, 130); g.txt(p.nombre, 380, 320, { s: 130, w: 600, f: 'i', ls: -0.045, a: 'i' })
  })

  pieza('r-hater-menu', 'hater', {
    pal: 'campo-dm', hold: 7, que: 'El menú del comentario: pasa por eliminar y ocultar, y suelta en responder', a: 'esto quién lo lee?', b: 'yo. hola', ops: ['responder', 'ocultar', 'eliminar'], titulo: 'Comentarios', otros: ['Caro|muy bueno|1 h', 'Vera|me sirvió|3 h', 'Tomás|crack|5 h', 'Sofi|lo comparto|6 h'],
  }, (g, t, p) => {
    const s = 76, y = 690, P = s * 0.6, suelta = 4.55, resp = suelta + 0.75, baja = 270 * V9.empuja(t, resp - 0.42), marca = V9.ahora(t, [[0, -1], [1.7, 2], [2.35, 1], [2.95, 2], [3.6, 1], [4.05, 0]])[0]
    // menú propio: en los comentarios de Instagram no aparece la barra de reacciones de WhatsApp
    const z = 88, rh = z * 1.78, mx = 206, my = y + 210, mw = 800, mh = rh * p.ops.length, sale = pr(t, suelta + 0.2, 0.2), k = pr(t, 0.9, 0.17, 'out5') * (1 - sale)
    g.borroso(28 * cl((t - 0.9) / 0.085) * (1 - sale), () => {
      g.fondo(); g.txt(p.titulo, 540, 262, { s: 84, w: 700, f: 'i', ls: -0.034 }); p.otros.forEach((q, i) => { const [n, x, h] = q.split('|'); V9.comentario(g, x, 64, i ? y + 300 * i + baja : y - 300, { nombre: n, hace: h, s, an: 950 }) })
    })
    V9.comentario(g, p.a, 64, y, { nombre: 'Nico', hace: '2 h', s, an: 950, corazon: false, responder: t < 0.93 || t > suelta + 0.35 })
    if (k > 0) g.en(mx, my, { s: mix(0.5, 1, k), o: k }, c => { c.translate(-mx, -my); g.recorta(c => c.roundRect(mx, my, mw, mh, 48), () => { g.rect(mx, my, mw, mh, 0, '#f1f1f4'); p.ops.forEach((n, i) => { const Y = my + rh * i, C = i === 2 ? '#d13438' : '#0b1014', en = t < suelta ? marca === i : i === 0
      if (en) g.rect(mx, Y, mw, rh, 0, t < suelta ? '#dedfe3' : '#cfd1d6'); if (i) g.rect(mx, Y - 1, mw, 2, 0, '#d9dade'); g.txt(n, mx + 56, Y + rh / 2, { s: z, w: 400, f: 'i', ls: -0.034, a: 'i', c: C })
      if (i !== 1) V9.icono(g, i ? 'borrar' : 'responder', mx + mw - 96, Y + rh / 2, 82, C); else { g.elip(mx + mw - 96, Y + rh / 2, 37, 23, null, C, 6); g.circ(mx + mw - 96, Y + rh / 2, 10, C); g.linea([[mx + mw - 130, Y + rh / 2 + 32], [mx + mw - 62, Y + rh / 2 - 32]], C, 6) } }) }) })
    const M = i => [620, my + rh * (i + 0.5)]
    V9.dedo(g, [[0.7, [420, y + 110]], [1.75, M(2)], [2.4, M(1)], [3, M(2)], [3.65, M(1)], [4.1, M(0)]], { toca: [0.86, suelta], tf: suelta + 0.15 })
    if (t >= resp) V9.comentario(g, p.b, 206, y + 304, { rf: 0.75, nombre: 'Leo', hace: 'ahora', autor: true, s: 88, an: 820, corazon: false, responder: false, t0: resp, entra: 'funde' })
  })

  pieza('r-hater-tonos', 'hater', {
    pal: 'campo', hold: 6.6, que: 'Una respuesta de folleto se cambia palabra por palabra por la que diría cualquiera', duda: 'esto es un bot?', a: 'Estimado usuario,|agradecemos|su consulta', b: 'che Nico,|gracias|por preguntar',
  }, (g, t, p) => {
    const q = V9.tema(g), E = z => ({ s: z, w: 500, f: 'i', ls: -0.045 }), filas = s => s.split('|').map(l => l.split(' ')), A = filas(p.a), B = filas(p.b), N = A.flat().length, tt = A.flat().map((_, i) => 1.75 + 2.3 * (i / max(1, N - 1)) ** 0.85) // cada toque llega un poco antes que el anterior
    const z = min(170, ...[...p.a.split('|'), ...p.b.split('|')].map(l => 88000 / V9.mide(l, E(100)))), sp = z * 0.25, lh = z * 1.3, h = A.length * lh + z * 0.9, y0 = 1130 - h / 2, pos = []
    V9.fondoChat(g); V9.wa(g, p.duda, 60, 400, { s: 104, t0: 0.2 })
    g.rect(40, y0, 1000, h, 100, q.campo)
    let n = 0; A.forEach((L, i) => { let X = 100; const Y = y0 + z * 0.45 + (i + 0.5) * lh
      L.forEach((w, j) => { const tk = tt[n++], v = (B[i] || []).slice(j, j === L.length - 1 ? 99 : j + 1).join(' '), ya = t >= tk, a = V9.mide(w, E(z)), b = V9.mide(v, E(z)), an = !ya ? a : b > a ? b : mix(a, b, pr(t, tk, 0.2)), toca = pr(t, tk - 0.3, 0.12) * (1 - pr(t, tk + 0.1, 0.25))
        pos.push([tk, [X + a / 2, Y + z * 0.32]]); if (toca > 0) g.rect(X - z * 0.05, Y - z * 0.56, an + z * 0.1, z * 1.14, z * 0.05, V9.alfa(q.cur, 0.26 * toca))
        g.txt(ya ? v : w, X, Y, { ...E(z), a: 'i', c: q.tx, sc: ya ? mix(1.12, 1, pr(t, tk, 0.2)) : 1 }); X += an + sp }) })
    V9.dedo(g, [[1.35, pos[0][1]], ...pos], { toca: tt.map(v => v - 0.12), tf: 4.45 })
  })

  // ══ MONTÓN ══
  pieza('r-hater-si-y', 'hater', {
    pal: 'azul', hold: 6.6, que: 'La misma acusación en decenas de comentarios; se caen y queda la respuesta', a: 'es un bot', b: 'sí.|¿y te *contestó?',
  }, (g, t, p) => {
    const N = ['Nico', 'Vera', 'Rama', 'Caro', 'Tomás', 'Sofi', 'Luis', 'Mara', 'Iván'], cae = 2.95, carta = (i, w, h, x = 0, y = 0) => { const z = h * 0.4, r = h * 0.31; g.rect(x - w / 2, y - h / 2, w, h, h * 0.36, '#ffffff'); V9.cara(g, N[i % 9], x - w / 2 + r + h * 0.19, y, r); g.txt(p.a, x - w / 2 + r * 2 + h * 0.36, y, { s: min(z, z * (w - r * 2 - h * 0.6) / V9.mide(p.a, { s: z, w: 500, f: 'i', ls: -0.04 })), w: 500, f: 'i', ls: -0.04, a: 'i', c: '#0b1014' }) }
    V9.monton(g, { id: 'hater', t0: 0.95, n: 46, dur: 1.65, prop: 3.1, alto: [138, 205], vari: 9, aire: 26, hueco: { x: 540, y: 960, w: 860, h: 270 }, cae, dib: (g, i, w, h) => carta(i, w, h) })
    // el primero, el grande, cae con los demás y deja su lugar
    if (t >= 0.15 && t < cae + 0.75) { const u = max(0, t - cae - 0.1) / 0.75; g.en(540, 960 + 1500 * u ** 2.67, { s: mix(1.12, 1, pr(t, 0.15, 0.2)), r: 0.12 * u }, () => carta(0, 860, 270)) }
    V9.titular(g, p.b, 540, 960, { s: 190, tt: [cae + 0.95, cae + 1.75], sel: cae + 2.2, cs: { cur: '#ffffff', selO: 0.32 } })
  })

  // ══ REPARTO ══
  pieza('r-hater-ocupa-puerta', 'hater', {
    pal: 'escena', hold: 7, que: 'Una burbuja ancha tapa la puerta; una chica pide permiso y la ancha se corre', cartel: 'abierto', a: 'ESTO NO VA|A FUNCIONAR', b: 'permiso,|abren hoy?', c: 'pasá',
  }, (g, t, p) => {
    const piso = 1500, corte = 1.75, cede = 4.05
    V9.plano(g, [[0, [700, 1210], 1.4], [corte, null], [cede + 1.9, [690, 1200], 1.36]], () => {
      V9.piso(g, piso); V9.puerta(g, 640, piso, { w: 440, h: 1000, abre: 1 }); V9.sistema(g, p.cartel, 640, 360, { s: 100 })
      V9.personaje(g, p.b, -280, piso, { s: 74, yo: true, anda: [[corte + 0.15, 214], [cede + 0.75, 596]], golpe: [3.1, -1] })
      if (t < cede) V9.personaje(g, p.a, 738, piso + 30, { s: 80, poses: [[0, 'parado'], [3.35, 'estirado', 0.12], [3.6, 'parado', 0.2]] })
      else V9.personaje(g, p.c, 738, piso + 30, { s: 100, anda: [[cede + 0.1, 932]], poses: [[0, 'parado'], [cede + 1.2, 'sentado', 0.5]] })
    })
  })

  pieza('r-hater-se-sienta', 'hater', {
    pal: 'escena-domingo', hold: 7.6, que: 'La burbuja enojada entra pisando fuerte; la otra le hace lugar en el banco y se ablanda', sala: 'comentarios', a: 'ES UNA|ESTAFA', b: 'me dejaron|en visto', c: 'sentate', d: 'contame',
  }, (g, t, p) => {
    const piso = 1510, x1 = 292, sube = 2.6, afloja = 4
    V9.titular(g, p.sala, 540, 380, { s: 190 })
    V9.piso(g, piso); const as = V9.banco(g, 540, piso, { w: 980, h: 350 }).asiento
    // cada pisotón sacude a la que ya estaba sentada
    V9.personaje(g, t < 5.55 ? p.c : p.d, 540, as, { s: 92, yo: true, anda: [[1.3, 812]], golpe: t < 1.3 ? [t < 1 ? 0.7 : 1, 1] : null, poses: [[0, 'sentado'], [5.55, 'parado', 0.2]] })
    const k = pr(t, sube, 0.3, 'inout'), y = mix(piso + 30, as, k) - 90 * Math.sin(Math.PI * k), blanda = t >= afloja
    if (t > 0.4) V9.personaje(g, blanda ? p.b : p.a, -330, y, { s: blanda ? 88 : 112, sombra: k <= 0 || k >= 1, anda: [[0.45, x1]], paso: 430, poses: [[0, 'estirado'], [sube + 0.3, 'parado', 0.2], [afloja, 'sentado', 0], [afloja + 0.35, 'flojo', 0.9]] })
  })

  pieza('r-hater-vigila', 'hater', {
    pal: 'escena-noche', hold: 7.8, que: 'Vigila la puerta toda la noche para probar que no atiende nadie, y al final toca', horas: ['22:10', '00:30', '04:15'], a: 'acá no hay|nadie', b: 'bueno, una|pregunta', c: 'decime',
  }, (g, t, p) => {
    const piso = 1540, tt = [0, 1.7, 3.1], i = t < tt[1] ? 0 : t < tt[2] ? 1 : 2, habla = 4.45, abre = 5.75
    V9.hora(g, p.horas[i], 540, 400, { s: 372 }); V9.piso(g, piso)
    V9.puerta(g, 782, piso, { w: 420, h: 900, bisagra: 'd', abre: pr(t, abre, 0.45, 'sua'), dentro: b => { V9.robot(g, b.x - 14, piso - 124, 13, { ojos: '#e6c27e' }); V9.wa(g, p.c, b.x - 14, piso - 440, { a: 'c', s: 72, cola: false, yo: true, visto: false, t0: abre + 0.55 }) } })
    const h = t >= habla
    V9.personaje(g, h ? p.b : p.a, 288, piso + 22, { s: 82, poses: [[0, 'parado'], [tt[1], 'apoyado', 0], [tt[2], 'flojo', 0], [habla - 0.3, 'estirado', 0.2], [habla, 'parado', 0.15]], anda: [[habla + 0.05, 296]], golpe: h ? [t < 5.2 ? 4.9 : 5.2, 1] : null })
  })
}
