// Familia 01. La pegatina de preguntas de Instagram: escribir, enviar, compartir, pasar, agrandar, girar, tirar, vencer. Conversaciones inventadas.
{ const { pieza, pr, mix, cl, caja, tabla, titular, cajita } = V9, { sin, PI, min, max, floor, round } = Math
  V9.familia('cajita', 'La cajita de preguntas', 'La pegatina de preguntas de Instagram y lo que contestan: para abrir un tema o responderlo')

  // el dedo pegado a algo que se mueve: apretado mientras `ap`
  const mano = (g, x, y, t0, tf, ap) => V9.dedo(g, [[t0, [x, y]]], { tf, toca: ap ? [g.t] : [] })
  // respuesta recibida, en vidrio: la pregunta chica arriba (q) y la frase grande. (x, y) = centro
  const ficha = (g, s, x, y, o) => {
    const z = o.s, w = o.an, hz = 50, hc = o.q ? hz * 2 : 0, h = hc + s.split('|').length * z * 1.12 + z, b = caja(x - w / 2, y - h / 2, w, h), T = V9.tema(g)
    V9.pon(g, b, o, () => {
      g.rect(b.x0, b.y0, w, h, 46, T.sup)
      // `mudo` 1 → 0: en chico la pregunta es un renglón mudo; se vuelve letra cuando ya se puede leer
      if (o.q) { const m = o.mudo || 0; if (m < 1) titular(g, o.q, x, b.y0 + hc / 2, { s: hz, w: 500, c: T.gr, an: w - 90, o: 1 - m }); if (m > 0) g.rect(x - 230, b.y0 + hc / 2 - 19, 460, 38, 19, `rgba(255,255,255,${0.3 * m})`); g.rect(b.x0, b.y0 + hc, w, 2, 0, T.ln) }
      titular(g, s, x, b.y0 + hc + (h - hc) / 2, { s: z, w: 600, an: w - 100, lh: 1.12 })
    }, 'foco')
    return b
  }
  // historia en el editor, sin barras ni nombre: la foto en su ventana
  const lienzo = (g, foto, luz = 0.75, o = {}) => V9.foto(g, foto, 50, 130, 980, 1660, { r: 56, luz, ...o })

  // ══ VIDRIO ══
  pieza('r-caja-rotulo', 'cajita', {
    sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'Alguien pregunta en la cajita; al enviar, la tarjeta se recoge hasta ser el rótulo de tu respuesta', pregunta: 'haceme una pregunta', a: '¿quién contesta un sábado?',
  }, (g, t, p, D) => {
    const z = min(58, floor(58 * 745 / g.mide(p.a, { s: 58, w: 400, f: 'i', ls: -0.02 }))), Y = 1085, T = V9.tema(g), o = { an: 920, s: z, nombre: false, t0: 0.2, entra: 'foco', escribe: 0.75, vel: 1.6, pasos: [p.a], envia: true }
    const fin = V9.tecleo([p.a], 9, { vel: 1.6 }).fin + 1.25, tc = fin + 0.3, b = cajita(g, p.pregunta, 540, Y, { ...o, solo: t >= tc })
    if (t < tc) return V9.dedo(g, [[fin - 0.4, [800, Y + 520]], [fin, [560, b.y1 - z]]], { toca: fin, tf: fin + 0.2 })
    // la tarjeta se cierra de abajo hacia arriba y la frase pasa del campo al rótulo
    const k = V9.empuja(t, tc), P = z * 0.8, y0 = Y + z * 1.165, zf = min(74, z * 840 / g.mide(p.a, { s: z, w: 600, f: 'i', ls: -0.034 })), H = mix(b.h, zf * 2.15, k), fuera = 1 - pr(t, tc, 0.14)
    V9.pon(g, b, { tf: D - 0.4 }, () => {
      g.rect(b.x0, Y, b.w, H, 46, T.sup)
      if (fuera > 0) { titular(g, p.pregunta, 540, y0 + z * 0.62, { s: z, w: 600, o: fuera }); g.en(0, 0, { o: fuera }, () => g.rect(b.x0 + P, b.campo.y0, b.w - 2 * P, b.campo.h, z * 0.5, T.hond)) }
      const w = round(mix(400, 600, k)), s = mix(z, zf, k), e = { s, w, f: 'i', ls: mix(-0.02, -0.034, k), c: '#ffffff', a: 'i' }
      g.txt(p.a, mix(b.x0 + P + z * 0.6, 540 - g.mide(p.a, e) / 2, k), mix(b.campo.y, Y + zf * 1.075, k), e)
    })
  })

  pieza('r-caja-tres-manos', 'cajita', {
    sobre: true, pal: 'vidrio-dm', hold: 7, que: 'La misma pregunta contestada por tres personas, cada una a su velocidad; la última duda y cambia', pregunta: '¿quién sigue a tus leads?', quien: ['Vera', 'Leo', 'Tomás'], r: ['mi setter', 'yo, a la noche', 'nadie, creo'], duda: 'mi equ',
  }, (g, t, p, D) => {
    // la pregunta no se mueve; la foto y la letra del campo cambian por corte, y la respuesta va más grande que la pregunta
    const L = [[0, 0.5, 2.6, [p.r[0]]], [1.5, 1.6, 1.45, [p.r[1]]], [3.1, 3.3, 1.7, [p.duda, 0.3, '<', p.r[2]]]], i = t < L[1][0] ? 0 : t < L[2][0] ? 1 : 2, [, e, vel, pasos] = L[i], T = V9.tema(g), k = V9.tecleo(pasos, t - e, { vel, duda: false }), x0 = 60, y0 = 1100, w = 960, h = 400, y = y0 + 264
    V9.pon(g, caja(x0, y0, w, h), { t0: 0.2, tf: D - 0.4 }, () => {
      g.rect(x0, y0, w, h, 50, T.sup); titular(g, p.pregunta, 540, y0 + 86, { s: 70, w: 600, an: w - 90 })
      g.rect(x0 + 36, y - 100, w - 72, 200, 64, T.hond); V9.cara(g, p.quien[i], x0 + 36 + 100, y, 70)
      const q = { w: 400, f: 'i', ls: -0.034 }, s = min(104, ...p.r.map(r => 104 * 650 / g.mide(r, { ...q, s: 104 }))), X = x0 + 236, u = t < e ? 0 : k.u
      if (k.s) g.txt(k.s, X, y, { ...q, s, a: 'i', c: T.tx })
      if (u < 0.52 || (u - 0.52) % 1 >= 0.4) g.rect(X + (k.s ? g.mide(k.s, { ...q, s }) : 0) + 6, y - s * 0.6, 8, s * 1.2, 4, T.cur)
    }, 'foco')
  })

  pieza('r-caja-partida', 'cajita', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'La cajita se parte: la pregunta sube arriba de la cabeza y el campo vacío queda esperando en el pecho', a: '¿y si mañana se va tu setter?', guia: 'escribí algo…',
  }, (g, t, p, D) => {
    const T = V9.tema(g), ts = 1.7, r = 46, gri = pr(t, ts - 0.14, 0.14), k = pr(t, ts, 0.42, 'inout'), j = pr(t, ts, 0.5, 'inout'), w = 960, x0 = 60
    V9.pon(g, caja(x0, 1100, w, 380), { t0: 0.2, tf: D - 0.4 }, () => {
      const y1 = mix(1100, 236 - 74, k) - gri * 6, h1 = 148, y2 = mix(1248, 1185, j) + gri * 6, h2 = mix(210, 220, j), q = r * gri
      g.rect(x0, y1, w, h1, [r, r, q, q], T.sup); titular(g, p.a, 540, y1 + h1 / 2, { s: 66, w: 600, an: w - 90 })
      g.rect(x0, y2, w, h2, [q, q, r, r], T.sup); g.rect(x0 + 40, y2 + mix(18, 34, j), w - 80, h2 - mix(56, 68, j), 32, T.hond)
      const s = mix(62, 82, j), y = y2 + mix(18, 34, j) + (h2 - mix(56, 68, j)) / 2, e = { s, w: 400, f: 'i', ls: -0.03, a: 'i', c: T.gr }, X = x0 + 84
      g.txt(p.guia, X + 14, y, e); if (t > ts + 0.4 && (t - ts - 0.4) % 1 < 0.6) g.rect(X - 4, y - s * 0.6, 7, s * 1.2, 4, T.cur)
    }, 'foco')
  })

  pieza('r-caja-de-lado', 'cajita', {
    sobre: true, pal: 'vidrio-dm', hold: 6.8, que: 'Las respuestas pasan de lado con el dedo; en la última se pasa de largo y vuelve', pregunta: '¿qué te cansa de gestionar?', a: ['se van a los|tres meses', 'contestan|cuando pueden', 'tengo que|estar encima'],
  }, (g, t, p, D) => {
    const s = tabla(t, [[1.75, 0], [1.9, 0.16], [2.05, 0.46], [2.3, 0.94], [2.5, 1], [4.0, 1], [4.12, 1.22], [4.26, 1.7], [4.42, 2.24], [4.6, 2.46], [4.74, 2.44], [5.0, 2.1], [5.25, 2]])
    p.a.forEach((a, i) => { const x = 540 + (i - s) * 880; if (x > -420 && x < 1500) ficha(g, a, x, 1290, { s: 94, an: 820, q: p.pregunta, t0: 0.2, tf: D - 0.4 }) })
    for (const [a, b, s0] of [[1.6, 2.02, 0], [3.85, 4.26, 1]]) if (t < b + 0.3) { mano(g, 850 - (min(s, s0 + 0.62) - s0) * 880, 1410, a, b, t > a + 0.1); break }
  })

  pieza('r-caja-nadie', 'cajita', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'Tocan el campo, el cursor titila, nadie escribe y la pantalla se atenúa sola', a: '¿cuántos leads quedaron|sin respuesta hoy?',
  }, (g, t, p) => {
    // nadie toca nada: a los dos segundos la pantalla baja el brillo, como cuando está por bloquearse
    let b; g.en(0, 0, { o: 1 - 0.55 * pr(t, 3.9, 0.35, 'sua') }, () => { b = cajita(g, p.a, 540, 1085, { an: 960, s: 62, nombre: false, t0: 0.2, entra: 'foco', escribe: 1.75, pasos: [], tf: 5.3 }) })
    V9.dedo(g, [[1.05, [830, 1560]], [1.6, [700, b.campo ? b.campo.y : 1390]]], { toca: 1.65, tf: 1.95 })
  })

  pieza('r-caja-pellizco', 'cajita', {
    sobre: true, pal: 'vidrio-dm', hold: 5.4, que: 'Una respuesta mínima arriba de la cabeza; dos dedos la abren y baja creciendo hasta el pecho', pregunta: '¿tenés alguna pregunta?', a: 'sí: cuándo|descanso',
  }, (g, t, p, D) => {
    const ta = 1.45, k = pr(t, ta, 0.55, 'inout'), s = mix(0.42, 1, k) + 0.05 * sin(PI * cl((t - ta - 0.45) / 0.35)), x = mix(810, 540, pr(t, ta, 0.55, 'in2')), y = mix(236, 1290, k), d = mix(120, 330, k)
    g.en(x, y, { s }, () => ficha(g, p.a, 0, 0, { s: 132, an: 940, q: p.pregunta, mudo: 1 - pr(t, ta + 0.2, 0.2), t0: 0.15, tf: D - 0.4 }))
    for (const l of [-1, 1]) mano(g, x + l * d, y - l * d * 0.42, ta - 0.4, ta + 0.6, t > ta - 0.15)
  })

  pieza('r-caja-sin-nombre', 'cajita', {
    sobre: true, pal: 'vidrio-dm', hold: 5.8, que: 'Al compartir la respuesta se borran la foto y el nombre de quien la mandó: queda la frase', nombre: 'Leo', sub: 'te contestó', a: 'le reviso los chats|y no lo sabe', boton: 'compartir respuesta',
  }, (g, t, p, D) => {
    const T = V9.tema(g), tt = 2.1, h = 420, b = caja(80, 1080, 920, h), X = b.x0 + 44
    if (t >= tt + 0.75) return ficha(g, p.a, 540, 1290, { s: 112, an: 960, t0: tt + 0.75, entra: 'pega', tf: D - 0.4 })
    V9.pon(g, b, { t0: 0.2 }, () => {
      g.rect(b.x0, b.y0, b.w, h, 46, T.sup)
      if (t < tt + 0.2) V9.cara(g, p.nombre, X + 48, b.y0 + 86, 48); else g.circ(X + 48, b.y0 + 86, 48, T.hond)
      if (t < tt + 0.45) { const c = titular(g, p.nombre, X + 120, b.y0 + 86, { s: 58, a: 'i', w: 600 }); titular(g, p.sub, c.x1 + 18, b.y0 + 88, { s: 50, a: 'i', w: 400, c: T.gr }) } else g.rect(X + 120, b.y0 + 70, 330, 32, 16, T.hond)
      titular(g, p.a, X, b.y0 + 226, { s: 72, w: 500, a: 'i', an: 830, lh: 1.16 })
      const yb = b.y1 - 56; g.rect(b.x0, yb - 52, b.w, 2, 0, T.ln); if (t >= tt && t < tt + 0.2) g.rect(b.x0, yb - 50, b.w, 106, [0, 0, 46, 46], T.hond)
      titular(g, p.boton, 540, yb, { s: 56, w: 600, c: '#8f9dff' })
    }, 'foco')
    V9.dedo(g, [[tt - 0.5, [850, 1590]], [tt, [650, b.y1 - 50]]], { toca: tt, tf: tt + 0.25 })
  })

  // ══ VENTANA ══
  // la cajita se tiñe: el kit toma sus colores del tema, así que se cambian solo mientras se dibuja
  const tinte = (g, c, fn) => { const T = V9.tema(g), v = { ...T }; Object.assign(T, c); try { return fn() } finally { Object.assign(T, v) } }

  pieza('r-caja-colores', 'cajita', {
    pal: 'negro', hold: 6.2, que: 'Cada toque en el círculo derrama su color; con el último se inunda la historia entera y la pregunta se pone sincera', q: ['¿dudas?', '¿qué te frena?', '¿a quién dejaste|sin contestar?'], nombre: 'Leo',
  }, (g, t, p) => {
    const tt = [0, 1.7, 3.35], i = t < tt[1] ? 0 : t < tt[2] ? 1 : 2, x = 540, y = 620, c = g.c
    const escena = j => {
      const C = ['#ffffff', '#ffc62e', '#d92b25'][j], z = [106, 106, 104][j]
      if (j < 2) lienzo(g, 'cuarto', 0.8); else g.rect(50, 130, 980, 1660, 56, C)
      // el círculo de colores del editor, con el color puesto en el medio
      const cr = c.createConicGradient(0, x, 290); ['#ff3b30', '#ffcc00', '#34c759', '#32ade6', '#5e5ce6', '#ff2d92', '#ff3b30'].forEach((v, n) => cr.addColorStop(n / 6, v))
      g.circ(x, 290, 64, '#ffffff'); g.circ(x, 290, 56, cr); g.circ(x, 290, 36, '#ffffff'); g.circ(x, 290, 30, C)
      const osc = j === 2 ? { sup: C, tx: '#ffffff', hond: 'rgba(255,255,255,0.2)', ph: '#ffd9d6', gr: '#ffd9d6' } : { sup: C, hond: j ? 'rgba(80,50,0,0.14)' : '#eff0f2', ph: j ? '#7d5c0c' : '#80878d' }
      tinte(g, osc, () => cajita(g, p.q[j], x, y, { an: j < 2 ? 900 : 976, s: z, nombre: false })); g.circ(x, y, 100, C); V9.cara(g, p.nombre, x, y, 90)
    }
    // el color sale del círculo que tocó y tapa lo anterior desde ahí
    const k = i ? pr(t, tt[i], [0, 0.34, 0.5][i], 'in2') : 1; if (k < 1) escena(i - 1)
    if (k < 1) g.recorta(q => q.arc(x, 290, 40 + 1560 * k, 0, V9.TAU), () => escena(i)); else escena(i)
    V9.dedo(g, [[1.2, [800, 560]], [1.68, [x, 296]], [2.4, [700, 470]], [3.33, [x, 296]]], { toca: [1.7, 3.35], tf: 3.7 })
  })

  pieza('r-caja-siguiente', 'cajita', {
    pal: 'negro', hold: 6.6, que: 'Pasan las historias con cada respuesta; en la última la cajita ya no está', pregunta: '¿cuánto dura tu setter?', nombre: 'Vera', r: ['dos meses', 'uno', 'la semana|del pago'], fin: 'esta historia|ya no está',
  }, (g, t, p) => {
    const tt = [0, 1.6, 2.85, 4.4], i = tt.filter(q => t >= q).length - 1, F = ['escritorio', 'cafe', 'calle', '#16191c'][i]
    V9.historia(g, 540, 960, { w: 980, h: 1660, fondo: F, luz: 0.85, n: 4, i, va: 2.6, t0: tt[i], nombre: p.nombre }, () => {
      if (i < 3) V9.respuesta(g, p.r[i], [540, 560, 530][i], [900, 1080, 860][i], { s: 138, an: [860, 800, 860][i], pregunta: p.pregunta, c: '#4355fd', r: [-0.035, 0.05, -0.02][i] })
      else titular(g, p.fin, 540, 960, { s: 118, w: 600, an: 860 })
    })
    V9.dedo(g, [[1.2, [920, 1500]], [1.58, [940, 1420]], [2.83, [930, 1440]], [4.38, [940, 1410]]], { toca: tt.slice(1), tf: 4.65 })
  })

  pieza('r-caja-sostiene', 'cajita', {
    pal: 'negro', hold: 6.4, que: 'El dedo queda apretado: la historia se congela, se va todo lo de la app y queda la pregunta', nombre: 'Vera', a: '¿vos leíste|esos chats?',
  }, (g, t, p) => {
    const a = 1.9, b = 4.7, th = min(t, a) + max(0, t - b), u = 1 - pr(t, a + 0.12, 0.18) + pr(t, b, 0.2), z = 1 + 0.2 * (pr(t, a + 0.1, 0.5, 'inout') - pr(t, b, 0.35, 'inout'))
    g.en(540, 880, { s: z }, c => { c.translate(-540, -880)
      V9.foto(g, 'calle', 60, 110, 960, 1540, { r: 54, luz: 0.8, zoom: 1.5, fx: cl(0.05 + th * 0.22), fy: 0.5 })
      cajita(g, p.a, 540, 590, { an: 860, s: 112, nombre: p.nombre })
      g.en(0, 0, { o: u }, () => V9.historia(g, 540, 880, { w: 960, h: 1540, fondo: 'rgba(0,0,0,0)', nombre: p.nombre, hace: '3 h', n: 3, i: 1, va: 5, t0: t - th, pie: true }))
    })
    mano(g, 850, 1430, a - 0.3, b, t >= a - 0.05 && t < b)
  })

  pieza('r-caja-tacho', 'cajita', {
    pal: 'negro', hold: 6.8, que: 'Arrastra la cajita hasta el tacho, duda ahí un segundo y la devuelve a su lugar', nombre: 'Leo', a: '¿cuánto pagaste|en setters este año?',
  }, (g, t, p) => {
    const s = tabla(t, [[1.9, 1], [2.3, 0.8], [2.7, 0.36], [2.85, 0.33], [4.1, 0.33], [4.35, 0.55], [4.6, 0.93], [4.8, 1.02], [4.95, 1]])
    const y = tabla(t, [[1.75, 880], [1.95, 905], [2.4, 1260], [2.7, 1440], [2.9, 1450], [4.05, 1450], [4.3, 1230], [4.6, 900], [4.8, 874], [4.95, 880]]), duda = t > 2.9 && t < 4.05 ? sin((t - 2.9) * 5.46) : 0, x = 540 + 26 * duda
    const abre = pr(t, 2.55, 0.18, 'back') - pr(t, 4.1, 0.2), sale = pr(t, 2.0, 0.2) - pr(t, 4.5, 0.2)
    lienzo(g, 'cafe', 0.6)
    g.en(540, 1650, { s: (1 + 0.55 * abre) * mix(0.6, 1, sale), o: sale }, () => { g.circ(0, 0, 62, abre > 0.5 ? '#ffffff' : 'rgba(0,0,0,0.55)', abre > 0.5 ? null : '#ffffff', 4); V9.icono(g, 'borrar', 0, 0, 62, abre > 0.5 ? '#0b1014' : '#ffffff') })
    g.en(x, y, { s, r: 0.05 * duda, o: mix(1, 0.86, abre) }, () => cajita(g, p.a, 0, -260, { an: 900, s: 80, nombre: p.nombre }))
    mano(g, x + 250 * s, y + 130 * s, 1.6, 4.95, t > 1.75 && t < 4.9)
  })

  pieza('r-caja-atras', 'cajita', {
    pal: 'negro', hold: 5.6, que: 'El dedo corre la cajita de adelante; la de atrás dice lo que de verdad quería preguntar', nombre: 'Tomás', a: '¿cómo vendo más?', b: '¿por qué no me|contestan?',
  }, (g, t, p) => {
    const ta = 1.75, k = tabla(t, [[ta, 0], [ta + 0.12, 0.05], [ta + 0.3, 0.32], [ta + 0.55, 1.05], [ta + 0.75, 2]]), j = pr(t, ta + 0.35, 0.5, 'inout')
    lienzo(g, 'gimnasio', 0.65)
    g.en(mix(566, 540, j), mix(1010, 940, j), { r: mix(0.085, 0, j), s: mix(0.94, 1.04, j) }, () => { const b = cajita(g, p.b, 0, -290, { an: 900, s: 104, nombre: p.nombre }); if (j < 1) g.rect(b.x0, b.y0, b.w, b.h, 75, `rgba(0,0,0,${0.32 * (1 - j)})`) })
    if (k < 2) g.recorta(c => c.roundRect(50, 130, 980, 1660, 56), () => g.en(520 - 620 * k, 900 + 190 * k * k, { r: -0.035 - 0.24 * k }, () => cajita(g, p.a, 0, -270, { an: 900, s: 86, nombre: p.nombre })))
    mano(g, 800 - 620 * min(k, 1.05), 1110 + 190 * min(k, 1.05) ** 2, ta - 0.4, ta + 0.55, t > ta - 0.05)
  })

  pieza('r-caja-endereza', 'cajita', {
    pal: 'negro', hold: 5.6, que: 'La cajita cayó torcida; dos dedos la giran hasta que aparece la guía y se traba derecha', nombre: 'Vera', a: '¿quién tiene|el control?',
  }, (g, t, p) => {
    const tr = 2.75, r = tabla(t, [[1.35, -0.33], [1.55, -0.35], [1.9, -0.25], [2.2, -0.13], [2.45, -0.1], [tr - 0.06, -0.035], [tr, 0]]), guia = t < tr ? 0 : 1 - pr(t, tr + 0.75, 0.2), d = 340, Y = 930
    lienzo(g, 'atardecer', 0.7)
    if (guia > 0) { g.rect(537, 130, 6, 1660, 0, `rgba(255,214,10,${guia})`); g.rect(50, Y - 3, 980, 6, 0, `rgba(255,214,10,${guia})`) }
    g.recorta(c => c.roundRect(50, 130, 980, 1660, 56), () => V9.pon(g, caja(100, Y - 330, 880, 660), { t0: 0.12, entra: 'cae' }, () => g.en(540, Y, { r, s: t < tr ? 1 : 1 + 0.06 * (1 - pr(t, tr, 0.22)) }, () => cajita(g, p.a, 0, -270, { an: 780, s: 100, nombre: p.nombre }))))
    for (const l of [-1, 1]) mano(g, 540 + l * d * Math.cos(r + 0.42), Y + 60 + l * d * sin(r + 0.42), 1.0, tr + 0.6, t > 1.3 && t < tr + 0.5)
  })

  pieza('r-caja-a-mano', 'cajita', {
    pal: 'negro', hold: 5.2, que: 'El campo queda vacío y la respuesta va encima, con el rotulador, más grande que la tarjeta', nombre: 'Vera', a: '¿a qué hora|cerrás?', b: 'no|cierro',
  }, (g, t, p) => {
    lienzo(g, 'cocina', 0.55)
    cajita(g, p.a, 540, 420, { an: 820, s: 100, nombre: p.nombre, guia: ' ', t0: 0.12, entra: 'cae' })
    const L = p.b.split('|'), s = min(540, ...L.map(l => 78000 / g.mide(l, { s: 100, f: 'h', w: 600 }))), c = '#ff3b30'; let b, t0 = 1.5
    L.forEach((l, i) => { b = V9.aMano(g, l, 540 + (i ? 10 : -90), 1290 - (L.length - 1 - i) * s * 0.72, { s, t0, d: 0.13 * l.length, r: -0.08, c }); t0 += 0.13 * l.length + 0.12 })
    V9.rotula(g, caja(b.x0 + 40, b.y0 - 5, b.w - 120, b.h), { t0: t0 + 0.1, d: 0.4, tipo: 'raya', c, lw: 26, m: 60 })
  })

  // ══ MESA DE LUZ ══
  pieza('r-caja-vence', 'cajita', {
    pal: 'noche-dm', hold: 6.2, que: 'Una respuesta sin abrir alumbra el cuarto; a las 00:00 la historia vence y se va con la luz', horas: ['23:58', '23:59', '00:00'], pregunta: 'preguntame algo', a: '¿me das info?', falta: ['vence en 2 min', 'vence en 1 min'],
  }, (g, t, p) => {
    const tt = [0.3, 2.0, 3.8], i = t < tt[1] ? 0 : t < tt[2] ? 1 : 2, luz = i < 2 ? V9.prende(t, 0.75) : 0, o = { s: 112, an: 920, pregunta: p.pregunta, t0: 0.75, entra: 'corte' }
    V9.cuarto(g, { luz: 0.25 + 0.3 * luz, x: 620, y: 1000 })
    if (luz) { const b = V9.respuesta(g, p.a, 540, 1090, { ...o, solo: true }); V9.resplandor(g, b, luz, { alcance: 820, fuerza: 0.5 }); g.en(0, 0, { o: luz }, () => V9.respuesta(g, p.a, 540, 1090, o)); titular(g, p.falta[i], 540, b.y1 + 90, { s: 68, w: 400, c: '#a9b4ba' }) }
    if (t >= tt[0]) V9.hora(g, p.horas[i], 540, 500, { s: 372 })
  })

  // ══ BORRADOR ══
  pieza('r-caja-todo-bien', 'cajita', {
    pal: 'campo-dm', hold: 7, que: 'Escribe una respuesta larga y sincera en la cajita, la borra entera y manda dos palabras', pregunta: '¿cómo venís|con los chats?', a: 'la verdad que no doy abasto', b: 'todo bien',
  }, (g, t, p) => {
    g.fondo('#23272c')
    const b = cajita(g, p.pregunta, 540, 320, { an: 1290, s: 148, nombre: false, escribe: 0.4, vel: 2.1, duda: false, pasos: [p.a, 0.75, '<', 0.3, p.b], envia: true })
    if (b.enviar) V9.dedo(g, [[b.envia - 0.4, [860, b.enviar.y + 160]], [b.envia, b.enviar]], { toca: b.envia, tf: b.envia + 0.25, r: 70 })
  })

  pieza('r-caja-que-pregunto', 'cajita', {
    pal: 'campo-dm', hold: 6.6, que: 'Las palabras quedan quietas y solo cambian los signos: la misma frase pregunta otra cosa', a: 'contestás|vos', b: '¿contestás|vos?', c: '¿contestás|vos,|todavía?', nombre: 'Leo', guia: 'Escribí algo…',
  }, (g, t, p) => {
    const T = V9.tema(g), lim = s => s.replace(/^¿/, ''), tb = 1.35, tc = 3.5, A = p.a, B = lim(p.b), C = lim(p.c), base = B.length - 1
    // el cursor va a los signos: primero el que abre, después el que cierra; al final borra uno y sigue
    let s = A, abre = t >= tb, enAbre = t >= tb - 0.3 && t < tb + 0.4
    if (t >= tb + 0.55) s = B; if (t >= tc) s = B.slice(0, -1); if (t >= tc + 0.4) s = C.slice(0, base + 1 + floor((t - tc - 0.4) / 0.105))
    const z = min(196, ...`${B}|${C}`.split('|').map(l => 85000 / g.mide(l, { s: 100, w: 600, f: 'i', ls: -0.05 }))), e = { s: z, w: 600, f: 'i', ls: -0.05, c: T.tx, a: 'i' }, x0 = 165, y0 = 615, lh = z * 1.18, L = s.split('|')
    g.fondo('#23272c'); g.rect(-60, 330, 1200, 1230, 0, '#ffffff'); g.circ(540, 330, 130, '#ffffff'); V9.cara(g, p.nombre, 540, 330, 114)
    L.forEach((l, i) => g.txt(l, x0, y0 + i * lh, e)); if (abre) g.txt('¿', x0 - g.mide('¿', e), y0, e)
    const n = L.length - 1, cx = enAbre ? x0 - (abre ? 0 : 6) : x0 + g.mide(L[n], e) + 8, cy = enAbre ? y0 : y0 + n * lh, u = t < tb - 0.3 ? t : t < tc ? t - tb - 0.55 : t - tc - 0.4 - (C.length - base) * 0.105
    if (u < 0.5 || (u - 0.5) % 1 > 0.4) g.rect(cx, cy - z * 0.56, 12, z * 1.12, 6, T.cur)
    g.rect(70, 1240, 940, 240, 60, T.hond); g.txt(p.guia, 540, 1360, { s: 100, w: 400, f: 'i', ls: -0.034, c: T.ph })
  })

  // ══ MONTÓN ══
  pieza('r-caja-todas-iguales', 'cajita', {
    pal: 'gris', hold: 6.2, que: 'Caen respuestas con la misma pregunta escrita distinto; se van de golpe y queda una sin contestar', pregunta: '¿dudas?', r: ['precio?', 'cuánto sale?', 'valor?', 'precio x fa'], fin: 'alguien|por ahí?', hora: 'ayer, 23:10',
  }, (g, t, p) => {
    if (t > 2.4) { const b = V9.respuesta(g, p.fin, 540, 860, { s: 160, an: 900, pregunta: p.pregunta }); titular(g, p.hora, 540, b.y1 + 90, { s: 76, w: 400, c: g.P.mu }) }
    V9.monton(g, { t0: 0.1, n: 44, dur: 2, alto: [250, 330], prop: 1.62, aire: -999, giro: 12, cae: 3.1, dib: (g, i, w) => g.en(0, 0, { s: w / 800 }, () => V9.respuesta(g, p.r[i], 0, 0, { an: 800, s: 124, pregunta: p.pregunta })) })
  })

  pieza('r-caja-tapada', 'cajita', {
    pal: 'azul', hold: 6.2, que: 'Las respuestas sepultan la cajita; en el hueco, el contador de sin leer sigue subiendo', pregunta: '¿en qué te ayudo?', nombre: 'Vera', gente: ['Caro', 'Nico', 'Tomás', 'Flor'], a: 'respuestas|sin leer',
  }, (g, t, p) => {
    const H = { x: 540, y: 1220, w: 860, h: 540 }, tile = (g, i, w, h) => { g.rect(-w / 2, -h / 2, w, h, h * 0.24, '#ffffff'); V9.cara(g, p.gente[i], -w / 2 + h * 0.42, 0, h * 0.27); V9.barras(g, -w / 2 + h * 0.84, -h * 0.17, w - h * 1.15, [[0.9, 0.5], [0.6, 0.8], [1, 0.3], [0.75, 0.6]][i], h * 0.13, '#c9ced6') }
    cajita(g, p.pregunta, 540, 300, { an: 860, s: 92, nombre: p.nombre })
    const o = { hueco: H, prop: 2.5, alto: [190, 260], aire: 10, dib: tile }, a = V9.monton(g, { ...o, t0: 1.1, n: 46, dur: 2.3 }).n, b = V9.monton(g, { ...o, t0: 3.8, n: 4, dur: 1.9, sem: 3 }).n
    if (a) { V9.hora(g, String(a + b), 540, 1130, { s: 400, w: 600 }); titular(g, p.a, 540, 1412, { s: 104, w: 600, lh: 1.12, an: 820 }) }
  })

  // ══ REPARTO ══
  pieza('r-caja-ventanilla', 'cajita', {
    pal: 'escena-dm', hold: 7.4, que: 'La cajita es una ventanilla con la persiana baja: el primero golpea, espera y se va; la fila avanza y golpea el siguiente', cartel: 'acá preguntás', a: 'hola?', b: 'dejá', fila: ['info', 'precio?'],
  }, (g, t, p) => {
    const piso = 1590, se = 3.9, avanza = 4.75, suyos = [1.2, 1.52, 2.6], otros = [6.15, 6.47], brinca = L => L.reduce((a, q) => a + sin(PI * cl((t - q + 0.16) / 0.32)), 0), s1 = brinca(suyos), s2 = brinca(otros)
    const u = min(...[...suyos, ...otros].map(q => t >= q ? t - q : 9)), tiembla = u < 0.35 ? 11 * sin(u * 70) * (1 - u / 0.35) : 0
    V9.piso(g, piso)
    // la ventanilla: cartel, persiana y repisa
    g.rect(90, 240, 900, 850, 76, '#ffffff'); titular(g, p.cartel, 540, 386, { s: 122, w: 600, an: 780 })
    g.rect(172, 526, 736, 470, 50, '#c6cbd1'); g.recorta(c => c.roundRect(172, 526, 736, 470, 50), () => { for (let i = 0; i < 8; i++) { g.rect(172, 524 + i * 60 + tiembla, 736, 52, 0, '#eceef1'); g.rect(172, 569 + i * 60 + tiembla, 736, 7, 0, '#b3b9c0') } g.rect(470, 958 + tiembla, 140, 16, 8, '#767d84') })
    g.rect(60, 1070 + tiembla * 0.5, 960, 44, 12, '#767d84')
    // entran dos por vez; el tercero aparece cuando la fila se corre
    const an = (s, z) => V9.dm(g, s, 0, 0, { s: z, solo: true }).w, [f1, f2] = p.fila, z = floor(128 * min(1, 930 / (an(p.a, 128) + an(f1, 128)), 930 / (an(f1, 128) + an(f2, 128)))), der = s => 1015 - an(s, z) / 2, izq = (s, s0) => 1015 - an(s0, z) - 24 - an(s, z) / 2
    V9.personaje(g, f2, -360, piso, { s: z, c: '#ffffff', anda: [[avanza + 0.2, izq(f2, f1)]], paso: 640 })
    g.en(0, -120 * s2, {}, () => V9.personaje(g, f1, izq(f1, p.a), piso, { s: z, c: '#ffffff', sombra: s2 < 0.05, poses: [[0, 'parado'], [2.9, 'sentado', 0.6], [avanza - 0.1, 'parado', 0.15]], anda: [[avanza, der(f1)]], paso: 460 }))
    g.en(0, -120 * s1, {}, () => V9.personaje(g, t >= se ? p.b : p.a, der(p.a), piso, { s: z, yo: true, sombra: s1 < 0.05, poses: [[0, 'parado'], [3.0, 'sentado', 0.5], [se, 'parado', 0]], anda: [[se + 0.55, 1480]], paso: 720 }))
  })
}
