// 25 · Cierres: el último momento del video. Casi ninguna se despide: quedan esperando y el corte las termina. Charlas y nombres inventados.
{ const { pieza, pr, mix, cl, caja, col, alfa, rnd } = V9, { min, max, sin, cos, PI, floor, abs } = Math
  V9.familia('cierre', 'Cierres que piden comentar', 'Veinte finales distintos para pedir una palabra, una respuesta o un reenvío, o irse en silencio.')

  // ══ Ayudas de esta familia ══ letra suelta con la voz de la biblioteca (Inter apretada), su ancho y el cuerpo con que entra
  const est = (z, w = 400) => ({ s: z, w, f: 'i', ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02 }), an = (s, z, w) => V9.mide(s, est(z, w))
  const tx = (g, s, x, y, z, c, o = {}) => g.txt(s, x, y, { ...est(z, o.w), a: 'i', c, ...o })
  const entra = (s, ancho, tope, w = 400) => min(tope, floor(tope * ancho / V9.renglones(s, 1e6, tope, w).W))
  // tarjeta de vidrio con lo de adentro recortado
  const panel = (g, x, y, w, h, o, fn) => { const b = caja(x, y, w, h), q = V9.tema(g), r = min(o.radio ?? 52, h / 2); V9.pon(g, b, o, () => { g.rect(x, y, w, h, r, q.sup); g.recorta(c => c.roundRect(x, y, w, h, r), () => fn(b, q)) }, 'foco'); return b }
  // cursor de iPhone: fijo mientras se escribe, después late
  const cursor = (g, x, y, z, u, c) => { if (u < 0.52 || (u - 0.52) % 1 >= 0.4) g.rect(x + z * 0.04, y - z * 0.56, max(5, z * 0.06), z * 1.12, z * 0.03, c || V9.tema(g).cur) }
  // golpe corto: 0 → 1 → 0
  const toque = (t, t0, d = 0.3) => t < t0 || t > t0 + d ? 0 : sin(PI * (t - t0) / d) * (1 - (t - t0) / d)
  const CHINCHE = 'M9 10.760a2 2 0 0 1-1.110 1.790l-1.780.9A2 2 0 0 0 5 15.240V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.760a2 2 0 0 0-1.110-1.790l-1.780-.9A2 2 0 0 1 15 10.760V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'

  // ══ VIDRIO ══
  pieza('r-cierre-palabra-a-medias', 'cierre', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'El campo de comentar se agranda con la palabra a la mitad: las letras que faltan las pone quien mira', a: 'SET', resto: 'TER', guia: 'agregá un comentario',
  }, (g, t, p) => {
    const te = 1.35, k = V9.tecleo([p.a], t - te, { vel: 0.5 }), fin = te + k.fin, m = pr(t, te - 0.3, 0.42, 'inout'), h = mix(150, 340, m), z = entra(p.a + p.resto, 740, 220, 600), X = 232
    panel(g, 60, 1290 - h / 2, 960, h, { t0: 0.2, radio: 76 }, (b, q) => {
      V9.cara(g, 'Leo', 142, b.y, 50)
      if (!k.s) { const zg = entra(p.guia, 720, 66); tx(g, p.guia, X, b.y, zg, q.ph, { o: 1 - pr(t, te - 0.1, 0.1, 'lin') }); if (t > 0.9) cursor(g, X - zg * 0.14, b.y, zg, 0) } else {
        tx(g, k.s, X, b.y, z, q.tx, { w: 600 })
        ;[...p.resto].forEach((_, i) => { const a = an(p.a + p.resto.slice(0, i), z, 600), w = an(p.a + p.resto.slice(0, i + 1), z, 600) - a, e = pr(t, fin + 0.75 + i * 0.16, 0.22), f = ((t - fin - 1.6) / 0.42 - i) % 5, luz = t > fin + 1.6 && f > 0 && f < 1.4 ? sin(PI * f / 1.4) : 0
          if (e > 0) g.rect(X + a + 9 + (z * 0.09), b.y + z * 0.36 - 12 * luz, (w - 16) * e, z * 0.07, z * 0.035, alfa('#ffffff', 0.34 + 0.6 * luz)) })
        cursor(g, X + an(k.s, z, 600), b.y, z, k.u)
      }
    })
  })

  pieza('r-cierre-reenvia', 'cierre', {
    sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'La hoja de compartir: se marca a una persona, el avión se enciende y nadie lo toca', a: 'mandáselo al que hoy|estuvo leyendo chats', nombres: ['Sofi', 'Nico', 'Julián', 'Vera', 'Caro'], elige: 'Julián',
  }, (g, t, p) => {
    const te = 2.7, e = pr(t, te, 0.2), r = 66, corre = 380 * (1 - V9.empuja(t, 1.15, 0.7)), z = entra(p.a, 850, 92, 600)
    panel(g, 60, 1090, 960, 415, { t0: 0.2 }, (b, q) => {
      V9.titular(g, p.a, 110, 1194, { a: 'i', s: z, w: 600, lh: 1.08, tt: [0.2, 0.75] })
      p.nombres.forEach((n, i) => { const x = 176 + i * 190 + corre, si = n === p.elige, o = si ? 1 : 1 - 0.62 * e; if (x > 1100) return
        const s = si ? 1 + 0.16 * toque(t, te, 0.3) : 1
        if (x < 860 + r || e < 1) g.en(x, 1374, { s, o: o * (x > 820 ? 1 - e : 1) }, () => { V9.cara(g, n, 0, 0, r); if (si && e > 0) { g.circ(48, 46, 29 * e, '#26282a'); g.circ(48, 46, 24 * e, q.bot); g.linea([[38, 47], [45, 54], [59, 39]], alfa('#ffffff', e), 5) } })
        tx(g, n, x, 1470, 44, '#ffffff', { a: 'c', o: o * (x > 820 ? 1 - e : 1), w: si && e > 0.5 ? 600 : 400 }) })
      // el avión: aparece encendido con la marca, late dos veces y se queda esperando
      if (e > 0) g.en(906, 1398, { s: mix(0.6, 1, pr(t, te + 0.1, 0.24, 'back')) * (1 + 0.09 * (toque(t, te + 1.1, 0.4) + toque(t, te + 2.3, 0.4))), o: e }, () => { g.circ(0, 0, 76, q.bot); V9.icono(g, 'avion', -3, 3, 76, '#ffffff', { lw: 2 }) })
    })
  })

  pieza('r-cierre-encuesta-vacia', 'cierre', {
    sobre: true, pal: 'vidrio-dm', hold: 6.8, que: 'Una encuesta: el dedo vota «alguien», se arrepiente, saca el voto y todo vuelve a cero', q: '¿quién contesta hoy?', ops: ['alguien', 'nadie'],
  }, (g, t, p) => {
    // vota, lo piensa, lo saca; va hasta la otra y tampoco se anima
    const b = V9.encuesta(g, p.q, 540, 1072, { s: 68, an: 960, ops: p.ops, t0: 0.2, votos: [[1.9, [1, 0]], [3.45, [0, 0]]] }), [a, c] = b.ops
    if (a) V9.dedo(g, [[1.35, [760, c.y1 + 40]], [1.8, [640, a.y + 6]], [2.5, [700, a.y + 26]], [3.35, [640, a.y + 6]], [4.35, [560, c.y + 4]], [5.3, [905, c.y1 + 90]]], { toca: [1.86, 3.41], tf: 5.4, r: 58 })
  })

  pieza('r-cierre-solicitud', 'cierre', {
    sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'Una solicitud de mensaje para quien mira: el robot mira un botón, mira el otro y no se aprieta ninguno', nombre: 'tumarca.com', a: 'quiere enviarte|un mensaje', ops: ['Eliminar', 'Aceptar'],
  }, (g, t, p) => {
    // el gesto «mira» del robot: 0,6 s al frente, 0,5 a la izquierda, 0,7 a la derecha
    const tm = 2.1, u = t < tm || t > tm + 3.6 ? 0 : (t - tm) % 1.8, mira = u < 0.6 ? -1 : u < 1.1 ? 0 : 1
    panel(g, 60, 1090, 960, 415, { t0: 0.2 }, (b, q) => {
      g.circ(208, 1212, 100, '#ffffff'); V9.robot(g, 208, 1208, 7.2, { gesto: [[0, 'parpadea'], [tm, 'mira'], [tm + 3.6, 'parpadea']] })
      const zn = entra(p.nombre, 640, 88, 700); tx(g, p.nombre, 344, 1152, zn, '#ffffff', { w: 700 }); V9.titular(g, p.a, 344, 1270, { a: 'i', s: entra(p.a, 640, 60), w: 400, lh: 1.1, c: '#d4d6d8', t0: 0.8, modo: 'foco' })
      p.ops.forEach((s, i) => { const k = pr(t, 1.3 + i * 0.16, 0.3), on = mira === i ? 1 : 0, x = 96 + i * 452; g.en(x + 218, 1412 + 40 * (1 - k), { o: k, s: 1 + 0.025 * on }, () => { g.rect(-218, -62, 436, 124, 36, i ? col(q.bot, '#ffffff', 0.16 * on) : alfa('#ffffff', 0.13 + 0.13 * on)); tx(g, s, 0, 0, entra(s, 380, 62, 600), i ? '#ffffff' : '#ff7a80', { a: 'c', w: 600 }) }) })
    })
  })

  pieza('r-cierre-nota-arriba', 'cierre', {
    sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'La última nota, arriba de la cabeza: empieza con el pedido de siempre, lo borra y queda una frase corta', largo: 'contame qué opinás', a: 'te leo acá abajo',
  }, (g, t, p) => {
    const o = { t0: 0.3, s: 70, an: 880, pasos: [p.largo, 0.55, '<', 0.35, p.a], vel: 2 }, fin = 0.72 + V9.tecleo(o.pasos, 1e9, { vel: 2, duda: false }).fin
    // terminada, cabecea dos veces hacia abajo: ahí es donde se comenta
    const dy = 34 * (toque(t, fin + 0.45, 0.5) + toque(t, fin + 1.05, 0.5))
    g.en(0, dy, {}, () => V9.nota(g, p.a, 450, 392, o))
  })

  pieza('r-cierre-fijado-tuyo', 'cierre', {
    sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'Un comentario vacío entra en el primer lugar y queda fijado: el lugar está reservado', fijo: 'fijado por tumarca.com', a: 'tu pregunta va acá', otros: ['Nico|y los que te dejan en visto?|2 h', 'Vera|me pasa los domingos|1 h'],
  }, (g, t, p) => {
    const te = 1.7, H = 232, k = V9.empuja(t, te)
    panel(g, 60, 1092, 960, 412, { t0: 0.2 }, (b, q) => {
      p.otros.forEach((s, i) => { const [nombre, texto, hace] = s.split('|'); V9.comentario(g, texto, 104, 1124 + i * 190 + H * k, { nombre, hace, s: entra(texto, 700, 60), an: 880, responder: false, corazon: false, o: 1 - 0.45 * k }) })
      const y = 1092 - H * (1 - k); if (k > 0) g.en(0, y, {}, () => {
        g.rect(60, 0, 960, H, 0, '#33363a'); const c = pr(t, te + 0.45, 0.2, 'in2')
        if (c > 0) g.en(134, 60, { s: mix(2.4, 1, c), r: mix(0.9, 0.35, c), o: c * 2 }, () => { g.ico(CHINCHE, 0, 0, 50, null, 1, '#ffffff'); g.ico('M12 17v5', 0, 0, 50, '#ffffff', 2) })
        tx(g, p.fijo, 182, 60, entra(p.fijo, 780, 52, 600), '#ffffff', { w: 600, o: pr(t, te + 0.55, 0.2) })
        g.en(0, 7 * toque(t, te + 0.65, 0.24), {}, () => { V9.cara(g, '', 158, 152, 52, { tipo: 'gris' }); const z = entra(p.a, 730, 82); tx(g, p.a, 244, 152, z, q.ph); if (t > te + 0.9) cursor(g, 236 - z * 0.08, 152, z, t - te - 0.9) })
      })
    })
  })

  pieza('r-cierre-ultimo-aviso', 'cierre', {
    sobre: true, pal: 'vidrio', hold: 3, que: 'Entra un aviso en el último segundo: el nombre empieza a enfocarse y el corte llega antes', a: 'nuevo mensaje de', nombre: 'Carolina',
  }, (g, t, p) => {
    const f = pr(t, 1.3, 2.4, 'lin'), z = entra(p.nombre, 680, 100, 700)
    panel(g, 60, 140, 960, 190, { t0: 0.5, entra: 'aviso', radio: 58 }, (b, q) => {
      V9.logo(g, 'whatsapp', 158, 235, 126); tx(g, p.a, 256, 190, entra(p.a, 720, 56), '#d4d6d8')
      if (t > 1.15) g.borroso(mix(38, 12, f), () => tx(g, p.nombre, 256, 268, z, '#ffffff', { w: 700 }), pr(t, 1.15, 0.2))
      else V9.barras(g, 256, 252, 700, [0.42], 34, alfa('#ffffff', 0.2))
    })
  })

  pieza('r-cierre-contador-atras', 'cierre', {
    sobre: true, pal: 'vidrio-dm', hold: 6.3, que: 'La pegatina de cuenta atrás cuenta lo que falta para el próximo lead y el video corta antes del cero', a: 'próximo lead en', n: '00:07',
  }, (g, t, p) => {
    const [m0, s0] = p.n.split(':').map(Number), tot = m0 * 60 + s0, d = max(0, floor(t - 0.4)), dig = v => { v = max(0, v); return [floor(v / 60) / 10, floor(v / 60) % 10, floor(v % 60 / 10), v % 10].map(floor) }, A = dig(tot - d), B = dig(tot - d + 1), k = d ? pr(t, 0.4 + d, 0.24, 'sua') : 1
    // cada segundo la pegatina entera acusa el golpe, y cerca del cero más
    const golpe = d ? toque(t, 0.4 + d, 0.28) * mix(0.012, 0.035, cl(d / tot)) : 0
    g.en(540, 1290, { s: 1 + golpe, r: -0.035 }, () => g.en(-540, -1290, {}, () => panel(g, 80, 1086, 920, 408, { t0: 0.2, entra: 'pega', radio: 64 }, (b, q) => {
      tx(g, p.a, 540, 1156, entra(p.a, 800, 80, 700), '#ffffff', { a: 'c', w: 700 })
      ;[208, 398, 682, 872].forEach((x, i) => { g.rect(x - 86, 1220, 172, 234, 38, 'rgba(255,255,255,0.14)'); g.recorta(c => c.rect(x - 86, 1220, 172, 234), () => { const cam = A[i] !== B[i] && k < 1; if (cam) tx(g, String(B[i]), x, 1338 - 234 * k, 200, '#ffffff', { a: 'c', w: 700 }); tx(g, String(A[i]), x, 1338 + (cam ? 234 * (1 - k) : 0), 200, '#ffffff', { a: 'c', w: 700 }) }) })
      for (const y of [1305, 1369]) g.circ(540, y, 13, alfa('#ffffff', t % 1 < 0.9 ? 1 : 0.5))
    })))
  })

  // ══ MESA DE LUZ ══
  pieza('r-cierre-luz-apagada', 'cierre', {
    pal: 'noche', hold: 7, que: 'La misma hora de siempre: entra un mensaje, se contesta en el mismo minuto y la luz se apaga tranquila', hora: '23:47', luego: '23:48', lead: 'hola, llego a tiempo?', yo: 'justo a tiempo',
  }, (g, t, p) => {
    const te = 0.9, ta = 4.8, luz = V9.prende(t, te) * (1 - pr(t, ta, 0.9, 'sua')), o = { s: 100, an: 930, hora: p.hora, t0: te, entra: 'corte', tema: 'claro' }, a = V9.wa(g, p.lead, 60, 860, { ...o, solo: true })
    V9.cuarto(g, { motivo: 'velador', x: 176, y: 1590, tam: 3, luz: t < ta + 0.5 ? 1 : 0 }); V9.resplandor(g, a, luz, { alcance: 760, fuerza: 0.42 })
    const on = 1 - pr(t, ta, 0.9, 'sua')
    V9.wa(g, p.lead, 60, 860, { ...o, o: on }); V9.wa(g, p.yo, 1020, a.y1 + 48, { s: 100, yo: true, tema: 'claro', hora: p.hora, t0: 2.3, visto: [2.4, 2.65, 3.6], o: on })
    V9.hora(g, t < ta + 0.5 ? p.hora : p.luego, 540, 470, { s: 372, t0: 0.3, c: t < ta + 0.5 ? g.P.tx : '#54625b' })
  })

  pieza('r-cierre-manana-vacia', 'cierre', {
    pal: 'mediodia', hold: 7, que: 'Lunes a la mañana: levanta el teléfono, no hay nada pendiente y lo vuelve a dejar al lado del café', dia: 'lunes', hora: '8:30', a: 'nada|pendiente',
  }, (g, t, p) => {
    // la mesa vista desde arriba, con el sol de una ventana que se corre muy despacio
    g.fondo('#d9c3a0'); V9.cuarto(g, { hora: 'domingo', motivo: 'ventana', x: 660 + t * 5, y: 900 + t * 3, tam: 5 })
    const k = pr(t, 1.0, 0.6, 'inout') - pr(t, 5.3, 0.55, 'inout'), s = mix(1, 1.36, k), x = mix(420, 540, k), y = mix(1130, 960, k), son = t - 5.85
    // la taza: el café tiembla cuando el teléfono vuelve a la mesa
    g.elip(912, 520, 206, 200, 'rgba(60,40,15,0.22)'); g.circ(890, 490, 196, '#f6f2ea'); g.circ(890, 490, 150, '#e4ddd0'); g.circ(890, 490, 136, '#4a2d1c'); g.circ(872, 474, 96, '#5b3a25')
    if (son > 0 && son < 1.2) for (let i = 0; i < 3; i++) { const f = cl((son - i * 0.16) / 0.8); if (f > 0 && f < 1) g.circ(890, 490, 130 * f, null, alfa('#c79a72', 0.7 * (1 - f)), 6) }
    g.en(x + 14 + 40 * k, y + 20 + 70 * k, { s: s * 1.01, r: -0.09 * (1 - k) }, () => g.rect(-280, -580, 560, 1160, 84, alfa('#3c2810', mix(0.3, 0.16, k))))
    g.en(x, y, { s, r: -0.09 * (1 - k) }, () => V9.movil(g, 0, 0, { w: 560, h: 1160, prende: 1.45, apaga: 5.2, halo: false, pantalla: '#dfe6e4' }, () => {
      V9.titular(g, p.dia, 0, -330, { s: 62, w: 500, c: '#33403c' }); V9.hora(g, p.hora, 0, -205, { s: 214, c: '#14191b' }); V9.titular(g, p.a, 0, 190, { s: 100, w: 500, an: 480, c: '#33403c', t0: 2.5, modo: 'foco' })
    }))
  })

  // ══ BORRADOR ══
  pieza('r-cierre-punto-ai', 'cierre', {
    pal: 'campo', hold: 6.4, que: 'En el buscador, tres letras escritas y el teclado adelanta el resto en gris; un toque y queda en tinta', a: 'tumarca.com', n: '3',
  }, (g, t, p) => {
    const q = V9.tema(g), n = +p.n || 3, k = V9.tecleo([p.a.slice(0, n)], t - 0.5, { vel: 0.7 }), fin = 0.5 + k.fin, tq = 3.05, m = pr(t, tq + 0.55, 0.6, 'inout')
    const z = entra(p.a, 800, 170, 500), z1 = entra(p.a, 950, 220, 600), W = an(p.a, z, 500), W1 = an(p.a, z1, 600), y = mix(640, 1000, m), s = mix(1, W1 / W, m), X = mix(206, 540 - W1 / 2, m)
    g.fondo(q.fondo); g.rect(-20, y - 170, 1120, 340, 0, q.campo, null); if (m > 0) g.rect(-20, 0, 1120, 1920, 0, alfa(q.campo, m))
    V9.icono(g, 'lupa', 122, y, 92, alfa(q.gr, 1 - cl(m * 5)), { lw: 2 })
    // el resto entra letra por letra, en gris; el toque barre la tinta de izquierda a derecha
    const G = pr(t, fin + 0.45, 0.42, 'lin'), T = pr(t, tq + 0.05, 0.34, 'sua'), x0 = an(k.s, z, 500), resto = p.a.slice(k.s.length)
    g.en(X, y, { s }, () => {
      tx(g, k.s, 0, 0, z, q.tx, { w: 500 })
      if (t >= fin) [...resto].forEach((c, i) => { const a = an(p.a.slice(0, n + i), z, 500), o = cl(G * resto.length - i); if (o > 0) tx(g, c, a, 0, z, col('#a9aeb2', q.tx, cl(T * (resto.length + 2) - i)), { w: 500, o }) })
      if (t < tq) cursor(g, x0, 0, z, t < 0.5 ? 0 : k.u)
    })
    if (t < tq + 0.9) V9.teclado(g, 1230, { tec: k, tf: tq + 0.4, sale: 'baja' })
    V9.dedo(g, [[tq - 0.55, [940, 1010]], [tq, [800, y + 20]]], { toca: tq, tf: tq + 0.25 })
  })

  pieza('r-cierre-tu-comentario', 'cierre', {
    pal: 'campo-dm-noche', hold: 6.4, que: 'Un comentario a medio escribir: el teclado adelanta el final en gris y acierta; queda mitad y mitad, sin publicar', a: 'a mí me pasa', b: 'todos los domingos', boton: 'Publicar',
  }, (g, t, p) => {
    const q = V9.tema(g), sig = p.b.split(' ')[0], k = V9.tecleo([p.a, 1.55, ' ' + sig], t - 0.5, { vel: 0.95, duda: false }), z = min(176, entra(p.a, 940, 176, 500)), tg = 0.5 + k.hitos[0] + 0.4, A = [], n = k.s.length
    g.fondo(q.fondo); let i0 = 0
    for (const [s, gris] of [[p.a, 0], [p.b, 1]]) { for (const l of V9.renglones(s, 950, z, 500).L) { A.push({ s: l.s, i: i0, gris }); i0 += l.s.length + 1 } }
    const y0 = 900 - (A.length - 1) * z * 0.61; let w = 0, cur = [70, y0]
    V9.cara(g, 'Leo', 138, y0 - 250, 68)
    A.forEach((l, j) => {
      const y = y0 + j * z * 1.22, m = cl(n - l.i, 0, l.s.length), S = l.s.slice(0, m)
      // lo que falta aparece palabra por palabra, adelantado
      if (l.gris) { let i = 0; for (const c of l.s.split(' ')) { const o = pr(t, tg + 0.17 * w++, 0.14); if (o > 0) g.recorta(d => d.rect(70 + an(S, z, 500), y - z, 1100, z * 2), () => tx(g, c, 70 + an(l.s.slice(0, i), z, 500), y, z, '#5d646b', { w: 500, o })); i += c.length + 1 } }
      tx(g, S, 70, y, z, q.tx, { w: 500 }); if (n >= l.i) cur = [70 + an(S, z, 500), y]
    })
    cursor(g, ...cur, z, t < 0.5 ? 0 : k.u)
    const zb = 76, wb = an(p.boton, zb, 600) + 110, on = pr(t, 0.6, 0.2), late = 1 + 0.03 * (toque(t, 4.8, 0.4) + toque(t, 5.7, 0.4)); g.en(1010 - wb / 2, y0 + A.length * z * 1.22 + 90, { s: late }, () => { g.rect(-wb / 2, -76, wb, 152, 76, col('#22262c', q.bot, on)); tx(g, p.boton, 0, 0, zb, col('#6b7278', '#ffffff', on), { a: 'c', w: 600 }) })
  })

  pieza('r-cierre-borra-manana', 'cierre', {
    pal: 'campo', hold: 6, que: 'Borra una sola palabra del final y la frase cierra sola, sin poner nada en su lugar', a: 'lo ordeno', b: 'mañana',
  }, (g, t, p) => {
    const q = V9.tema(g), te = 0.3, k = V9.tecleo([p.a + ' ' + p.b], t - te, { duda: p.a.length, vel: 1.7 }), ts = 2.35, tb = 3.35, sube = tb + 0.55, m = pr(t, 4.15, 0.55, 'inout'), z = entra(p.a + '|' + p.b, 900, 236, 600), z1 = entra(p.a, 950, 300, 600), L1 = k.s.slice(0, p.a.length), L2 = k.s.slice(p.a.length + 1)
    g.fondo(q.campo)
    const y1 = mix(480, 900, m), s = mix(z, z1, m), ya = t >= sube
    tx(g, L1, 72, y1, s, q.tx, { w: 600 })
    if (t < tb) V9.titular(g, (t < te + k.fin ? '' : '*') + (L2 || ' '), 72, 480 + z * 1.12, { a: 'i', s: z, w: 600, sel: t < te + k.fin ? null : ts, c: q.tx })
    if (t < ts) cursor(g, 72 + (L2 || k.s.length > p.a.length ? an(L2, z, 600) : an(L1, z, 600)), L2 || k.s.length > p.a.length ? 480 + z * 1.12 : 480, z, t < te ? 0 : k.u)
    else if (t >= tb && t < 4.15) cursor(g, ya ? 72 + an(p.a, z, 600) : 72, ya ? 480 : 480 + z * 1.12, z, 0)
    // la tecla de borrar se aprieta dos veces: la palabra y el renglón vacío
    const pega = [tb, sube].some(v => t >= v - 0.02 && t < v + 0.13), tec = pega ? { tecla: '⌫' } : t < te + k.fin + 0.1 ? k : null
    V9.teclado(g, 1230, { tec, tf: 4.0, sale: 'baja' }); V9.dedo(g, [[ts - 0.45, [300, 900]], [ts, [330, 480 + z * 1.16]], [tb, [1011, 1619]]], { toca: [ts, tb, sube], tf: 3.98 })
  })

  // ══ VENTANA ══
  pieza('r-cierre-primero-en-comentar', 'cierre', {
    pal: 'negro', hold: 6.6, que: 'El video termina y sube la hoja de comentarios vacía: el campo late y la hoja termina tapando todo', a: 'sé el primero|en comentar', b: 'qué hacés vos un domingo?', titulo: 'Comentarios',
  }, (g, t, p) => {
    V9.reel(g, 540, 960, { w: 1080, h: 1920, radio: 0, fondo: 'persona', nombre: 'Leo', va: 1.15, n: [] })
    const b = V9.comentarios(g, { alto: [[0, 0], [1.1, 1240], [4.3, 1830]], s: 66, titulo: p.titulo }); if (b.h < 4) return
    const yc = 1470, r = 78, z = entra(p.b, 690, 72), late = 0.014 * (toque(t, 3.2, 0.45) + toque(t, 5.2, 0.45) + toque(t, 5.9, 0.45))
    const m = pr(t, 4.3, 0.48, 'inout'); g.recorta(c => c.rect(0, b.y0, 1080, 1920), () => {
      V9.titular(g, p.a, 540, max(b.y0 + 460, 0) + 60 * m, { s: mix(140, 158, m), w: 600, c: '#0b1014', t0: 1.75, tt: [0, 2.2] })
      g.en(0, yc + max(0, b.y0 - 680), {}, () => { g.rect(0, -r - 50, 1080, 2, 0, '#e4e6e8'); V9.cara(g, '', 142, 0, r, { tipo: 'gris' }); g.en(632, 0, { s: 1 + late }, () => { g.rect(-383, -r, 766, 2 * r, r, '#f1f2f4', late > 0.002 ? '#b9bec3' : null, 3); tx(g, p.b, -335, 0, z, '#6f767c', { o: pr(t, 2.5, 0.2) }); if (t > 2.4) cursor(g, -350, 0, z, t - 2.4, '#1d6bd9') });['❤️', '🙌', '🔥', '👏', '😂', '👀'].forEach((e, i) => g.txt(e, 120 + i * 168, 200, { s: 84, f: 'i', w: 400, ls: 0 })) })
    })
  })

  pieza('r-cierre-ultima-historia', 'cierre', {
    pal: 'negro', hold: 5.8, que: 'La última historia: el dedo toca para pasar y no hay otra; la ventana se cierra en la foto y se apaga', a: 'eso era|todo', nombre: 'Leo', hace: '12 h',
  }, (g, t, p) => {
    const tq = 2.9, k = pr(t, tq + 0.12, 0.55, 'inout'), w = mix(980, 340, k), h = mix(1720, 340, k), fin = pr(t, 4.75, 0.3, 'in2')
    if (fin >= 1) return
    g.en(540, 960, { s: 1 - 0.5 * fin, o: 1 - fin }, () => {
      g.recorta(c => c.roundRect(-w / 2, -h / 2, w, h, mix(55, 170, k)), () => {
        if (k < 1) g.en(0, 0, { s: max(w / 980, h / 1720) }, () => V9.historia(g, 0, 0, { w: 980, h: 1720, radio: 0, fondo: 'atardecer', luz: 0.72, n: 4, i: 3, va: tq, nombre: p.nombre, hace: p.hace }, () => V9.titular(g, p.a, 0, 0, { s: 236, an: 860, w: 700, c: '#ffffff', tt: [0.5, 1.05] })))
        if (k > 0.45) g.en(0, 0, { o: pr(k, 0.45, 0.4, 'lin') }, () => V9.cara(g, p.nombre, 0, 0, max(w, h) / 2 + 2))
      })
      if (k >= 1) V9.aro(g, 0, 0, 200, { modo: 'visto', t0: tq + 0.68 })
    })
    V9.dedo(g, [[tq - 0.5, [960, 1250]], [tq, [900, 1130]]], { toca: tq, tf: tq + 0.2, r: 64 })
  })

  pieza('r-cierre-tu-auditoria', 'cierre', {
    pal: 'negro-wa', hold: 7, que: 'La lista de chats sin leer y, a mano, la consigna: tres renglones que quedan en blanco para quien mira', a: 'abrí 20 chats', b: 'anotá', c: '3 cosas', filas: ['Caro|hola, info|lunes|2', 'Nico|cuánto dura?|lunes|1', 'Vera|sigue en pie?|martes|3', 'Tomás|lo pienso|martes|1', 'Sol|estás?|jueves|2', 'Bruno|hola??|viernes|4', 'Flor|me interesa|viernes|1'],
  }, (g, t, p) => {
    // la lista corre bajo el pulgar mientras aparece la primera línea a mano
    const dy = 201 * (p.filas.length - 3) * pr(t, 0.7, 1.5, 'inout')
    V9.captura(g, 540, 490, 900, 620, { r: -0.045 }, b => V9.chats(g, 540, b.y0 + 8 - dy, { s: 60, an: 800, filas: p.filas, fondo: '#f3efe8' }))
    V9.dedo(g, [[0.4, [860, 720]], [0.7, [860, 720]], [1.5, [870, 380]]], { toca: [0.6], tf: 1.75 })
    const za = 176, zf = s => min(za, za * 900 / V9.mide(s, { s: za, f: 'h', w: 600 })); V9.aMano(g, p.a, 540, 930, { s: zf(p.a), t0: 1.9 })
    const f = p.b + ' ' + p.c, z = zf(f), w = V9.mide(f, { s: z, f: 'h', w: 600 }), wc = V9.mide(p.c, { s: z, f: 'h', w: 600 }); V9.aMano(g, f, 540, 1090, { s: z, t0: 2.9 })
    V9.rotula(g, caja(540 + w / 2 - wc, 1056, wc, 96), { t0: 3.7, tipo: 'raya', c: '#25d366', lw: 11 })
    for (let i = 0; i < 3; i++) { const t0 = 4.3 + i * 0.42, y = 1270 + i * 118; V9.aMano(g, i + 1 + '.', 130, y, { s: 116, t0, d: 0.14, r: 0 }); g.linea(V9.parcial(V9.curva([[210, y + 36], [470, y + 30 + 5 * i], [730, y + 38], [960, y + 28]], 12), 0, max(0.001, pr(t, t0 + 0.12, 0.34, 'sua'))), t > t0 + 0.12 ? '#8b8f94' : 'rgba(0,0,0,0)', 7) }
  })

  // ══ MONTÓN ══
  pieza('r-cierre-pila-se-va', 'cierre', {
    pal: 'verde-hondo', hold: 6.3, que: 'Los mensajes del video vuelven apilados; se contestan en orden, se van de a uno y en el hueco queda el nombre', m: ['hola, info', 'sigue disponible?', 'lo pienso', 'cuánto dura?', 'estás?', 'sos una ia?', 'es presencial?', 'después te digo', 'hola??', 'y los domingos?'], marcas: ['contestado', 'contestada'], hora: 'ya', firma: 'tumarca.com',
  }, (g, t, p) => {
    const n = p.m.length, z = 100, paso = 186, y0 = 960 - paso * n / 2, ta = i => 1.7 + 2.35 * (1 - (1 - i / n) ** 1.9)
    // el nombre está detrás desde que se abre el hueco del medio
    if (t >= ta(floor(n / 2) + 1) + 0.4) V9.firma(g, 540, 960, { s: 146, t0: ta(floor(n / 2) + 1) + 0.4, entra: 'funde', c: '#ffffff', marca: p.firma })
    for (let i = n - 1; i >= 0; i--) {
      const t0 = 0.05 + (n - 1 - i) * 0.075, a = ta(i), s = t >= a ? p.marcas[i % p.marcas.length] : p.m[i], u = pr(t, a + (i < 2 ? 0.55 : 0.28), 0.36, 'in2'); if (t < t0 || u >= 1) continue
      const x = 40 + 330 * rnd(i, 7), o = { s: z, an: 1000, cola: false, tema: 'claro', yo: t >= a, visto: 3, hora: t >= a ? p.hora : undefined }, m = V9.wa(g, p.m[i], 0, 0, { ...o, hora: undefined, yo: false, solo: true }), W = m.w, X = min(x, 1040 - W), b = V9.wa(g, s, 0, 0, { ...o, solo: true }), cae = pr(t, t0, 0.34, 'in2'), pum = toque(t, t0 + 0.34, 0.2)
      const y = y0 + i * paso + 6 * pum - 2000 * (1 - cae), xx = t >= a ? min(X, 1040 - b.w) : X
      g.en(xx + 1250 * u, y, { r: (rnd(i, 3) - 0.5) * 0.045 }, () => V9.wa(g, s, t >= a ? b.w : 0, 0, o))
    }
  })

  pieza('r-cierre-palabra-muro', 'cierre', {
    pal: 'azul', hold: 6.4, que: 'La palabra escrita por muchas manos llena la pantalla; en el hueco hay un campo vacío, y al final queda solo', palabras: ['CHATS', 'chats!!', 'Chats', 'chats 🙌', 'CHATS!!', 'chats', 'chats pls', 'Chatss', 'chats 👀'], a: 'la *tuya',
  }, (g, t, p) => {
    const gente = ['Caro', 'Nico', 'Vera', 'Tomás', 'Sofi', 'Bruno', 'Flor', 'Julián', 'Mili'], V = p.palabras.length
    V9.monton(g, { t0: 0.1, n: 52, dur: 1.9, alto: [104, 158], prop: 3.7, hueco: { x: 540, y: 960, w: 900, h: 250 }, aire: 34, vari: V, cae: 4.5, dib: (g, i, w, h) => { g.rect(-w / 2, -h / 2, w, h, h / 2, '#ffffff'); V9.cara(g, gente[i % 9], -w / 2 + h * 0.5, 0, h * 0.38); const s = p.palabras[i % V], z = entra(s, w - h * 1.25, h * 0.52, 600); tx(g, s, -w / 2 + h * 1.02, 0, z, '#0b1014', { w: 600 }) } })
    const k = pr(t, 2.2, 0.3, 'out5'), s = 1 + 0.02 * toque(t, 5.1, 0.45); if (k > 0) g.en(540, 960, { s: mix(0.9, 1, k) * s, o: k }, () => { g.rect(-450, -125, 900, 250, 125, '#ffffff'); V9.cara(g, '', -330, 0, 84, { tipo: 'gris', tema: 'claro' }); const b = V9.titular(g, p.a, -200, 0, { a: 'i', s: 144, an: 590, w: 500, c: '#80878d', sel: 3.2, cs: { cur: '#1d6bd9', selO: 0.27 } }); if (t < 3.2) cursor(g, -218, 0, 144, t - 2.2, '#1d6bd9') })
  })

  // ══ REPARTO ══
  const LLAVE = 'M15.500 7.500l2.300 2.300a1 1 0 0 0 1.400 0l2.100-2.100a1 1 0 0 0 0-1.400L19 4M21 2l-9.600 9.600M2 15.500a5.500 5.500 0 1 0 11 0a5.500 5.500 0 1 0 -11 0z'
  pieza('r-cierre-ultimo-en-salir', 'cierre', {
    pal: 'escena-noche', hold: 7, que: 'Las burbujas salen de a una por la puerta; la última apaga la luz, deja la llave y entorna', a: 'chau', b: 'nos vemos|el jueves', c: 'dejo prendido|afuera?',
  }, (g, t, p) => {
    const piso = 1440, px = 838, dx = px + 160, ta = 4.15, off = t >= ta, s = 84, anda = L => ({ s, paso: 640, anda: L }), dentro = fn => g.recorta(c => c.rect(-600, 0, dx + 600, 1960), fn)
    V9.piso(g, piso)
    // la lámpara del techo y su charco de luz: se cortan de golpe
    if (!off) { g.poli([[250, 330], [450, 330], [760, piso], [-60, piso]], alfa('#e6c27e', 0.1)); g.elip(350, piso + 60, 430, 54, alfa('#e6c27e', 0.16)) }
    g.linea([[350, -10], [350, 210]], '#6d7d74', 7); g.poli([[300, 210], [400, 210], [462, 330], [238, 330]], off ? '#33443c' : '#e6c27e')
    // la llave cuelga de un gancho; se mueve cuando la dejan
    const tl = 5.05, giro = t > tl ? 0.35 * Math.exp(-(t - tl) * 1.9) * cos((t - tl) * 9) : 0
    if (off) g.rect(-20, -20, 1120, 1980, 0, 'rgba(4,8,7,0.42)')
    V9.puerta(g, px, piso, { w: 320, h: 900, bisagra: 'd', abre: 1 - 0.72 * pr(t, 6.0, 0.5, 'sua') })
    g.circ(596, 900, 10, '#8a9a90'); if (t > tl) g.en(596, 900, { r: giro }, () => g.en(0, 74, { r: PI * 0.75 }, c => { g.ico(LLAVE, 0, 0, 150, '#e6c27e', 2) }))
    dentro(() => {
      if (t < 2.2) V9.personaje(g, p.a, 655, piso, anda([[0.65, 1300]])); if (t < 3.7) V9.personaje(g, p.b, 275, piso, anda([[1.35, 1400]]))
      if (t > 1.8 && t < 6.3) V9.personaje(g, p.c, -420, piso, { ...anda([[2.1, 330], [4.6, 1420]]), poses: [[0, 'parado'], [ta - 0.18, 'estirado', 0.12], [ta + 0.1, 'parado', 0.14]] })
    })
  })

  pieza('r-cierre-banco-y-robot', 'cierre', {
    pal: 'escena', hold: 6, que: 'Un robot se sienta en el banco donde esperaban todos y mira la puerta; se abre y el cuadro corta', a: 'pasá,|contame',
  }, (g, t, p) => {
    const piso = 1440, k = 17, ab = 3.35, bh = 190, bx = 730, abre = pr(t, ab, 0.55, 'sua') * 0.92
    V9.piso(g, piso); V9.puerta(g, 260, piso, { w: 360, h: 940, abre, bisagra: 'i' })
    // la sombra de quien llega, con forma de burbuja, asoma sobre la luz del piso; él no llega a verse
    const so = pr(t, 4.4, 0.85, 'out2'); if (so > 0) g.recorta(c => { c.beginPath(); c.moveTo(108, piso); c.lineTo(440, piso); c.lineTo(622, 1960); c.lineTo(-74, 1960) }, () => g.en(mix(-520, 128, so), piso + 96, {}, c => { c.transform(1, 0, -0.16, 1, 0, 0); c.fillStyle = 'rgba(60,48,20,0.3)'; c.beginPath(); c.roundRect(0, 0, 340, 210, 92); c.moveTo(92, 190); c.quadraticCurveTo(40, 232, -34, 226); c.quadraticCurveTo(16, 200, 14, 110); c.closePath(); c.fill() }))
    // el reloj de la sala: la única cosa que se mueve mientras espera
    const rx = 730, ry = 330, sg = floor(t) + pr(t % 1, 0, 0.12, 'out5') - 1; g.circ(rx + 8, ry + 12, 142, 'rgba(60,48,20,0.12)'); g.circ(rx, ry, 142, '#fbf9f3', '#8d7f63', 16)
    for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.linea([[rx + 104 * sin(a), ry - 104 * cos(a)], [rx + 118 * sin(a), ry - 118 * cos(a)]], '#8d7f63', i % 3 ? 5 : 10) }
    for (const [a, l, w, c] of [[17 * PI / 6, 62, 14, '#3a362c'], [0, 92, 10, '#3a362c'], [(44 + sg) * PI / 30, 100, 5, '#4d86d9']]) g.linea([[rx, ry], [rx + l * sin(a), ry - l * cos(a)]], c, w); g.circ(rx, ry, 11, '#3a362c')
    const b = V9.banco(g, bx, piso, { w: 560, h: bh })
    // llega a saltitos desde la derecha, sube al banco y se acomoda
    const T0 = 0.25, D1 = 1.2, u = cl((t - T0) / D1), x = mix(1330, bx, u), sal = u > 0 && u < 1 ? abs(sin(u * PI * 4)) * 34 : 0, sube = bh * pr(u, 0.7, 0.2, 'sua'), as = toque(t, T0 + D1, 0.3)
    const dx = t < 1.75 ? 0 : t < 2.3 ? 1 : -1, ce = (t > 2.27 && t < 2.36) || (t > 4.05 && t < 4.16), yb = piso - sube - sal
    g.elip(x, piso - sube + 4, 150, 9, 'rgba(0,0,0,0.13)')
    g.en(x, yb, { r: u < 1 ? -0.05 : -0.05 * pr(t, 2.3, 0.3, 'sua'), sx: 1 + 0.07 * as, sy: 1 - 0.09 * as }, () => { V9.robot(g, 0, -7.5 * k, k, { ojos: '#4d86d9', gesto: [[0, 'mira']] }); for (const a of [-4, 2]) ce ? g.rect((a - 0.5) * k, -8 * k, 3 * k, k, 0, '#0a0a0a') : g.rect((a + (u < 1 ? -1 : dx)) * k, -9 * k, 2 * k, 3 * k, 0, '#0a0a0a') })
    V9.wa(g, p.a, 1010, 850, { s: 108, an: 700, yo: true, visto: false, t0: ab + 0.65, v: 'b' })
  })
}
