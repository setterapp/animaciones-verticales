// 05 · Los comentarios: la hoja de una publicación propia, con lo que preguntan y nadie contesta. Conversaciones inventadas.
{ const { pieza, pr, res, mix, cl, valor, empuja, ahora, tabla, caja, comentario, mide } = V9, { min, max, floor, ceil } = Math
  V9.familia('comentario', 'Los comentarios', 'La hoja de comentarios de una publicación propia: llegan, se apilan, se ordenan, y algunas preguntas quedan sin contestar')

  // ══ Ayudas de esta familia ══
  const PIN = 'M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'
  const OJO = 'M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49M14.084 14.158a3 3 0 0 1-4.242-4.242M17.479 17.499a10.750 10.750 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.750 10.750 0 0 1 4.446-5.143M2 2l20 20', ABAJO = 'M6 9l6 6 6-6'
  const lee = c => { const [nombre, texto, hace] = c.split('|'); return { nombre, texto, hace } }
  const tx = (g, s, x, y, s1, w, c, a = 'i', o = {}) => g.txt(s, x, y, { s: s1, w, f: 'i', ls: s1 > 100 ? -0.045 : -0.02, c, a, ...o }), an = (s, z, w = 400) => mide(s, { s: z, w, f: 'i', ls: -0.02 })
  // comentario pelado (sin «Responder» ni corazón) y su alto
  const com = (g, c, x, y, o) => comentario(g, c.texto, x, y, { ...c, responder: false, corazon: false, ...o })
  const alto = (g, c, o) => com(g, c, 0, 0, { ...o, solo: true, t0: undefined, tf: undefined }).h
  // tarjeta de vidrio clavada en el pecho: recorta lo que pasa adentro
  const vidrio = (g, y, h, o, fn) => { const b = caja(66, y, 948, h); V9.pon(g, b, o, () => { g.rect(b.x0, y, b.w, h, 46, V9.tema(g).sup); g.recorta(c => c.roundRect(b.x0, y, b.w, h, 46), () => fn(b)) }, 'foco'); return b }
  // ruedita de carga del teléfono
  const rueda = (g, x, y, r, c, k = 1) => { const f = floor(g.t * 12); for (let i = 0; i < 8; i++) { const a = i / 8 * V9.TAU, q = ((f - i) % 8 + 8) % 8; if (i < k * 8) g.linea([[x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5], [x + Math.cos(a) * r, y + Math.sin(a) * r]], V9.alfa(c, 1 - q * 0.1), r * 0.2) } }
  // ventana de la app sobre el fondo de la paleta: caja con esquinas redondas y su cabecera «Comentarios»
  const VENT = caja(60, 150, 960, 1620)
  const ventana = (g, b, o, fn) => { const q = V9.tema(g), z = o.s || 62; g.en(b.x, b.y, { r: (o.giro || 0) * Math.PI / 180, s: o.giro ? 0.92 : 1 }, c => { c.translate(-b.x, -b.y); g.recorta(k => k.roundRect(b.x0, b.y0, b.w, b.h, 56), () => { g.rect(b.x0, b.y0, b.w, b.h, 0, q.sup); fn(q); const n = o.n != null ? String(ahora(g.t, o.n)[0]) : '', w = an(o.titulo, z, 700), W = w + (n ? z * 0.35 + an(n, z) : 0); g.rect(b.x0, b.y0, b.w, z * 2.35, 0, q.sup); g.rect(540 - 50, b.y0 + 26, 100, 9, 5, V9.alfa(q.tx, 0.26)); tx(g, o.titulo, b.x - W / 2, b.y0 + z * 1.4, z, 700, q.tx); if (n) tx(g, n, b.x + W / 2, b.y0 + z * 1.4, z, 400, q.gr, 'd') }) }) }

  // ══ SOBRE EL PLANO ══
  pieza('r-coment-crece', 'comentario', {
    sobre: true, pal: 'vidrio-dm', hold: 7, que: 'Se toca «Ver respuestas», no hay ninguna, el renglón se cierra solo y pasan los días sobre la misma pregunta', a: 'Sol|dónde me anoto?|2 h', luego: ['2 d', '3 sem'], ver: 'Ver respuestas', nada: 'ninguna',
  }, (g, t, p) => {
    // cerrado el renglón, lo único que cambia es hace cuánto preguntó
    const z = 76, c0 = lee(p.a), c = { ...c0, hace: t < 5.1 ? c0.hace : p.luego[t < 5.65 ? 0 : 1] }, h = alto(g, c, { s: z, an: 868 }), ab = empuja(t, 1.75, 0.42), ci = empuja(t, 4.45, 0.42), y0 = 1112, yr = y0 + 40 + h
    const b = vidrio(g, y0, h + 72 + 92 * (1 - ci) + 104 * ab * (1 - ci), { t0: 0.2, tf: 6.6 }, () => {
      com(g, c, 106, y0 + 40, { s: z, an: 868 }); const x = 106 + z * 2.32, gr = '#b9babd'
      g.en(0, 0, { o: 1 - cl(ci * 2.2) }, () => {
        g.rect(x, yr + 52, 62, 4, 2, gr); tx(g, p.ver, x + 84, yr + 54, 54, 600, t > 1.62 && t < 1.95 ? '#ffffff' : gr)
        if (t > 1.9 && t < 3.0) rueda(g, x + 110, yr + 150, 27, '#ffffff'); if (t >= 3.0) tx(g, p.nada, x + 84, yr + 148, z, 400, '#ffffff', 'i')
      })
    })
    V9.dedo(g, [[1.15, [820, 1470]], [1.62, [560, yr + 54]], [2.2, [760, 1560]]], { toca: 1.65, tf: 2.1 })
  })

  pieza('r-coment-fija', 'comentario', {
    sobre: true, pal: 'vidrio-dm', hold: 7.2, que: 'Mantiene apretada la pregunta, la fija en el primer lugar, y ella vuelve a escribir abajo: seguía sin respuesta', a: 'Bruno|muy bueno 👏|3 h', b: 'Vera|atendés online?|1 h', c: 'Vera|y la respuesta?|ahora', op: 'Fijar', fijado: 'fijado',
  }, (g, t, p) => {
    const z = 60, A = lee(p.a), B = lee(p.b), o = { s: z, an: 868, piel: true }, h = max(alto(g, A, o), alto(g, B, o)) + z * 1.2 + 14, y0 = 1096 + z * 0.6, ap = pr(t, 1.45, 0.35, 'sua') * (1 - pr(t, 2.95, 0.2)), k = empuja(t, 2.95, 0.55), menu = t >= 1.95 && t < 3.0, fijo = t >= 3.45
    com(g, A, 106, y0 + h * k, { ...o, t0: 0.2, tf: 4.75, o: 1 - 0.45 * ap }); if (t >= 4.95) com(g, lee(p.c), 106, y0 + h, { ...o, t0: 4.95, tf: 6.75 })
    const b = com(g, { ...B, hace: fijo ? p.fijado : B.hace }, 106, y0 + h * (1 - k), { ...o, t0: 0.42, tf: 6.75,sc: 1 - 0.035 * ap + 0.03 * Math.sin(Math.PI * k) })
    if (fijo && t < 7.05) g.en(0, 0, { o: 1 - pr(t, 6.75, 0.24) }, () => V9.icono(g, PIN, 940, b.y0 + b.h / 2, 84 * mix(1.7, 1, pr(t, 3.45, 0.16)), '#ffffff', { lw: 1.9 }))
    if (menu) { const e = tabla(t - 1.95, [[0, 0.5], [0.07, 0.95], [0.12, 1.03], [0.18, 1]]) * (1 - pr(t, 2.85, 0.14)), y = y0 + h - 104, si = t >= 2.72; g.en(974, y + 50, { s: e, o: cl(e * 1.4) }, () => { g.rect(-430, -118, 430, 124, 40, si ? '#5a5e63' : '#3b3e42'); tx(g, p.op, -390, -56, 62, 500, '#ffffff'); V9.icono(g, PIN, -74, -56, 66, '#ffffff') }) }
    V9.dedo(g, [[1.35, [560, y0 + h + 90]], [2.65, [730, y0 + h - 108]]], { toca: [1.5, 1.7, 1.9, 2.72], tf: 2.95 })
  })

  pieza('r-coment-amaga', 'comentario', {
    sobre: true, pal: 'vidrio-dm', hold: 7, que: 'Toca responder, el cursor late y el campo vuelve a bajar sin una letra, dos veces', a: 'Tomás|todavía se puede?', hace: ['1 h', '5 h', 'ayer'], arroba: 'Tomás, ', letra: 'ho',
  }, (g, t, p) => {
    const c = lee(p.a), z = 62, i = t < 3.15 ? 0 : t < 5.8 ? 1 : 2, b =comentario(g, c.texto, 106, 1128, { nombre: c.nombre, hace: p.hace[i], s: z, an: 868, piel: true, corazon: false, t0: 0.2, tf: 6.6 })
    const campo = (t0, tf, pasos) => V9.campo(g, 540, 1470, { s: 56, an: 948, pasos, escribe: t0 - 0.1, vel: 60, duda: false, t0, tf, entra: 'borde', sale: 'baja' })
    campo(1.3, 2.75, [p.arroba]); campo(3.95, 5.4, [p.arroba, 0.6, p.letra, 0.5,'<' + p.letra.length])
    const r = b.responder; V9.dedo(g, [[0.85, [760, 1500]], [1.15, r], [1.7, [600, 1700]]], { toca: 1.18, tf: 1.45 }); if (t > 2.8) V9.dedo(g, [[3.5, [760, 1500]], [3.8, r], [4.3, [600, 1700]]], { toca: 3.83, tf: 4.1 })
  })

  pieza('r-coment-autor', 'comentario', {
    sobre: true, pal: 'vidrio-dm', hold: 6.8, que: 'Cuatro preguntas distintas y el autor contesta siempre el mismo emoji', preguntas: ['Caro|cuánto dura?|1 h', 'Nico|sirve si viajo?|2 h', 'Flor|y si nunca entrené?|2 h', 'Caro|eso es un sí?|ahora'], autor: 'Leo', emoji: '🙌',
  }, (g, t, p) => {
    const tt = [0.2, 1.9, 3.15, 4.4], z = 64, L = p.preguntas.map(lee), h = max(...L.map(c => alto(g, c, { s: z, an: 868, corazon: true }))), i = tt.reduce((a, q, j) => t >= q ? j : a, 0), u = i ? empuja(t, tt[i], 0.34) : 1, tr = tt.map((q, j) => q + [0.95, 0.62, 0.62, 0.95][j]), e = t - tr[i], y0 = 1100, D = h + 44
    const crece = empuja(t, tr[0] - 0.3, 0.4); vidrio(g, y0, h + 76 + (h + 42) * crece, { t0: tt[0], tf: 6.35 }, b => {
      g.recorta(c => c.rect(b.x0, y0, b.w, h + 56), () => { for (const j of [i - 1, i]) if (L[j] && (j === i || u < 1)) com(g, L[j], 106, y0 + 38 + D * (j === i ? 1 - u : -u), { s: z, an: 868, corazon: true, gusta: t >= tr[j] ? tr[j] : 1e9 }) })
      const y = y0 + h + 72; if (crece > 0.3) com(g, { nombre: p.autor, texto: '' }, 190, y, { s: z, an: 780, rf: 0.8, autor: true })
      if (e >= 0) g.txt(p.emoji, 190 + z * 2.02 + 44, y + 108, { s: 84, f: 'i', w: 400, ls: 0, sc: tabla(e, [[0, 0.4], [0.07, 1.24], [0.12, 1.25], [0.22, 0.96], [0.34, 1]]) })
    })
  })

  pieza('r-coment-traduce', 'comentario', {
    sobre: true, pal: 'vidrio-dm', hold: 7, que: '«Ver traducción» reemplaza lo que escribió por lo que quiso decir, dos veces', a: ['Vera|qué lindo laburo hacés|1 h', 'quiero comprarte'], b: ['Nico|lo voy a pensar|3 h', 'convenceme'], ver: 'Ver traducción', orig: 'Ver original',
  }, (g, t, p) => {
    const z = 68, y0 = 1120, o = { s: z, an: 868 }, T0 = [0.2, 3.65], toque = [1.6, 4.85], h = max(...[p.a, p.b].flatMap(([a, b]) => { const c = lee(a); return [alto(g, c, o), alto(g, { ...c, texto: b }, o)] })), H = h + 176
    vidrio(g, y0, H, { t0: T0[0], tf: 6.6 }, () => [p.a, p.b].forEach(([a, b], i) => {
      const k = i ? empuja(t, T0[1], 0.4) : 0, y = y0 + 42 + H * (i ? 1 - k : -empuja(t, T0[1], 0.4)), c = lee(a), tr = t >= toque[i] + 0.12; if ((i && k <= 0) || y < y0 - H) return
      const u = t - toque[i] - 0.12; com(g, { ...c, texto: '' }, 106, y, o); g.recorta(q => q.rect(66, y + z * 0.95, 948, H), () => g.borroso(tr ? 20 * (1 - pr(u, 0, 0.42, 'out2')) : 0, () => com(g, { ...c, texto: tr ? b : c.texto }, 106, y, o), tr ? cl(u / 0.2) : 1))
      tx(g, tr ? p.orig : p.ver, 106 + z * 2.32, y + h + 48, 56, 600, t > toque[i] && !tr ? '#ffffff' : '#b9babd')
    }))
    const v = [420, y0 + h + 90]; V9.dedo(g, [[1.2, [760, 1560]], [1.56, v]], { toca: toque[0], tf: 1.9 }); if (t > 3) V9.dedo(g, [[4.45, [760, 1560]], [4.8, v]], { toca: toque[1], tf: 5.15 })
  })

  pieza('r-coment-ocultos', 'comentario', {
    sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'Se abre el renglón de comentarios ocultos y adentro había una pregunta de compra', ver: 'Comentarios ocultos', n: '1', a: 'Tomás|hacés pagos en *partes?|3 sem',
  }, (g, t, p) => {
    const z = 66, c = lee(p.a), h = alto(g, c, { s: z, an: 868 }), k = empuja(t, 1.55, 0.5), y0 = 1130
    vidrio(g, y0, 132 + (h + 62) * k, { t0: 0.2, tf: 5.95 }, () => {
      const cc = t > 1.42 ? '#ffffff' : '#b9babd'; V9.icono(g, OJO, 146, y0 + 66, 66, cc); tx(g, p.ver, 206, y0 + 66, 58, 600, cc); tx(g, p.n, 860, y0 + 66, 58, 400, cc, 'd'); g.en(930, y0 + 66, { r: Math.PI * k }, () => V9.icono(g, ABAJO, 0, 0, 60, cc, { lw: 2.2 }))
      if (k > 0) { g.rect(106, y0 + 130, 868, 2, 0, 'rgba(255,255,255,0.14)'); const q = pr(t, 2.7, 0.55, 'sua'); g.borroso(26 * (1 - q), () => com(g, c, 106, y0 + 168 - 40 * (1 - k), { s: z, an: 868, sel: 3.75 }), mix(0.6, 1, q)) }
    })
    V9.dedo(g, [[1.0, [700, 1500]], [1.4, [600, y0 + 66]], [2.1, [820, 1560]]], { toca: 1.45, tf: 2 })
  })

  pieza('r-coment-likea', 'comentario', {
    sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'Le da corazón a la pregunta y la da por contestada; la pregunta vuelve', a: 'Flor|me pasás los horarios?|4 h', nota: 'listo, contestado', b: 'Flor|gracias, y los horarios?|ahora',
  }, (g, t, p) => {
    const z = 62, A = lee(p.a), B = lee(p.b), o = { s: z, an: 868 }, h = alto(g, { ...A }, { ...o, corazon: true }), hb = alto(g, B, { ...o, an: 780, rf: 0.8 }), k = empuja(t, 4.0, 0.45), y0 = 1112
    vidrio(g, y0, h + 92 + (hb + 14) * k, { t0: 0.2, tf: 6.15 }, () => {
      com(g, A, 106, y0 + 38, { ...o, corazon: true, gusta: 1.55, n: [[0, '0'], [1.55, '1']] }); if (k > 0) g.en(0, 0, { o: cl(k * 1.6) }, () => com(g, B, 194, y0 + 38 + h + 32 + 60 * (1 - k), { ...o, an: 780, rf: 0.8 }))
    })
    const W = an(p.nota, 62, 500) + 190, yn = y0 + h + 172; V9.pon(g, caja(540 - W / 2, yn - 60, W, 120), { t0: 2.4, tf: 3.7, sale: 'repliega' }, () => { g.rect(540 - W / 2, yn - 60, W, 120, 60, V9.tema(g).sup); V9.icono(g, 'tilde', 540 - W / 2 + 74, yn, 62, '#ffffff', { lw: 2.4 }); tx(g, p.nota, 540 - W / 2 + 126, yn, 62, 500, '#ffffff') }, 'foco')
    V9.dedo(g, [[1.05, [700, 1540]], [1.5, [943, y0 + 38 + 102]], [2.2, [1000, 1700]]], { toca: 1.55, tf: 2.05 })
  })

  pieza('r-coment-hilo', 'comentario', {
    sobre: true, pal: 'vidrio-dm', hold: 7, que: 'La raya del hilo baja un tramo por respuesta hasta que la charla ya es de venta', m: ['Vera|me da miedo no sostenerlo|2 h', 'Leo|qué dejaste la última vez?|2 h', 'Vera|el gimnasio|1 h', 'Leo|jueves 17:00 y lo vemos?|1 h', 'Vera|dale|ahora'],
  }, (g, t, p) => {
    const z = 54, tt = [0.2, 1.25, 2.7, 3.7, 5.2], L = p.m.map(lee), O = i => ({ s: z, an: i ? 790 : 868, rf: i ? 0.78 : 0.95, autor: L[i].nombre !== L[0].nombre }), H = L.map((c, i) => alto(g, c, O(i)) + 20), Y = H.reduce((a, h) => [...a, a[a.length - 1] + h], [0]), y0 = 1080, V = Y[3] + 44
    // la ventana muestra tres renglones enteros: al llegar el cuarto, el primero se va del todo
    const cam = L.reduce((a, _, i) => a + (i > 2 ? H[i - 3] : 0) * empuja(t, tt[i] - 0.12, 0.5), 0), vis = L.reduce((a, _, i) => a + H[i] * (i ? empuja(t, tt[i] - 0.12, 0.5) : 1), 0)
    vidrio(g, y0, min(V, vis + 44), { t0: tt[0], tf: 6.6 }, () => g.en(0, -cam, {}, () => L.forEach((c, i) => {
      const y = y0 + 30 + Y[i], cx = 106 + z * 0.95; if (i) { const yb = y + z * 0.78, a = i === 1 ? y0 + 30 + z * 2.1 : y0 + 30 + Y[i - 1] + z * 0.78 - 30, k = pr(t, tt[i] - 0.1, 0.42, 'sua'); g.linea(V9.parcial([[cx, a], [cx, yb - 34], ...V9.curva([[cx, yb - 34], [cx + 10, yb - 10], [cx + 34, yb]], 6), [184 - 14, yb]], 0, k), 'rgba(255,255,255,0.4)', 5) }
      if (t >= tt[i] + (i ? 0.22 : 0)) V9.pon(g, caja(106, y, 868, H[i]), i ? { t0: tt[i] + 0.22, entra: 'foco', d: 0.16 } : {}, () => com(g, c, i ? 184 : 106, y, O(i)))
    })))
  })

  // ══ PANTALLA ══
  pieza('r-coment-hoja', 'comentario', {
    pal: 'negro', hold: 7.2, que: 'La hoja sube, el dedo la estira hasta arriba, la suelta y se cierra sin que nadie lea el final', titulo: 'Comentarios', n: '14', lista: ['Mili|genia|3 h', 'Bruno|🔥🔥|3 h', 'Caro|me encantó|2 h', 'Nico|crack|2 h', 'Flor|lo guardo 🙌|1 h', 'Leo|quién contesta esto?|1 h', 'Vera|hola?|40 min'], remate: '¿quién|contesta *esto?',
  }, (g, t, p) => {
    const b = VENT, base = 930, tope = 1560, cae = 3.95, al = t < cae ? base * empuja(t, 0.55, 0.55) + (tope - base) * pr(t, 1.95, 0.75, 'inout') : tope * (1 - pr(t, cae, 0.5, 'in2')), baja = t >= cae + 0.5
    const r = V9.reel(g, 540, b.y, { w: b.w, h: b.h, fondo: 'gimnasio', nombre: 'Sofi', n: ['86', p.n], luz: baja ? 0.5 : 0.8 })
    if (al > 3) g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, 54), () => { g.rect(b.x0, b.y0, b.w, b.h, 0, `rgba(0,0,0,${0.35 * al / tope})`); V9.comentarios(g, { x0: b.x0, w: b.w, piso: b.y1, alto: al, titulo: p.titulo, n: p.n, s: 68, items: p.lista.map(c => ({ ...lee(c), responder: false })) }) })
    const y = b.y1 - al + 34; if (t < 1.4) V9.dedo(g, [[0.2, [b.x1 - 120, 1650]], [0.45, r.botones.comentario]], { toca: 0.5, tf: 0.75 }); else V9.dedo(g, [[1.7, [540, b.y1 - base + 34]], [1.95, [540, y]]], { toca: [1.85, 2.0, 2.2, 2.4, 2.6], tf: 2.85 }); if (t > 3.2 && t < 4.4) V9.dedo(g, [[3.55, [540, y]], [3.8, [540, y]]], { toca: [3.7, 3.9], tf: 4.02 })
    V9.titular(g, p.remate, 540, 860, { s: 176, an: 860, t0: cae + 0.75, sel: cae + 1.35 })
  })

  pieza('r-coment-ordena', 'comentario', {
    pal: 'azul', hold: 7, que: 'Cambia de «Más relevantes» a «Más recientes» y suben las preguntas que nadie vio', titulo: 'Comentarios', orden: ['Más relevantes', 'Más recientes'], lista: ['Sol|genia!|1 d', 'Leo|me sirvió 🙌|2 d', 'Agus|lo más|2 d', 'Bruno|crack 👏|3 d', 'Mili|nos vemos ahí|3 d', 'Nico|hay turno mañana?|10 min', 'Caro|me interesa, *precio?|ahora'],
  }, (g, t, p) => {
    const z = 68, b = VENT, L = p.lista.map(lee), n = L.length, h = max(...L.map(c => alto(g, c, { s: z, an: 840, corazon: true }))) + 46, t1 = 2.75, yl = b.y0 + 300, abre = t >= 1.55 && t < t1
    ventana(g, b, { titulo: p.titulo }, q => {
      // las dos últimas, sin corazón, suben al primer lugar; las demás bajan dos
      const filas = L.map((c, i) => { const nueva = i >= n - 2, k = empuja(t, t1 + 0.05 + (nueva ? (n - 1 - i) * 0.09 : 0.06), 0.66); return { c, i, y: yl + h * mix(i, nueva ? n - 1 - i : i + 2, k), nueva } })
      for (const f of filas) { g.rect(b.x0, f.y - 23, b.w, h, 0, q.sup); com(g, f.c, 120, f.y, { s: z, an: 840, corazon: true, gusta: f.nueva ? undefined : true, sel: f.i === n - 1 ? 4.4 : undefined }) }
      g.rect(b.x0, b.y0 + 140, b.w, 140, 0, q.sup); const s = p.orden[t < t1 ? 0 : 1]; tx(g, s, 120, b.y0 + 206, 58, 600, q.gr); V9.icono(g, ABAJO, 120 + an(s, 58, 600) + 44, b.y0 + 210, 54, q.gr, { lw: 2.4 })
    })
    if (abre) { const e = tabla(t - 1.55, [[0, 0.5], [0.07, 0.92], [0.13, 1.02], [0.2, 1]]), y = b.y0 + 262; g.en(110, y, { s: e, o: cl((t - 1.55) / 0.1) }, () => { g.rect(-6, 6, 640, 296, 50, 'rgba(0,0,0,0.13)'); g.rect(0, 0, 628, 288, 46, '#f8f8fa'); g.recorta(c => c.roundRect(0, 0, 628, 288, 46), () => { if (t >= 2.5) g.rect(0, 144, 628, 144, 0, '#dcdde1') }); p.orden.forEach((s, i) => { tx(g, s, 46, 72 + 144 * i, 62, 500, '#0b1014'); if (!i) V9.icono(g, 'tilde', 566, 72, 56, '#0b1014', { lw: 2.4 }) }) }) }
    V9.dedo(g, [[1.0, [700, 900]], [1.4, [420, b.y0 + 206]], [2.42, [400, b.y0 + 478]], [3.2, [900, 1300]]], { toca: [1.45, 2.5], tf: 2.95 })
  })

  pieza('r-coment-refresca', 'comentario', {
    pal: 'crema', hold: 7, que: 'Recarga la hoja, entran tres nuevos y la pregunta que estaba leyendo se va por abajo', titulo: 'Comentarios', lista: ['Mili|te amo|10 min', 'Bruno|crack 👏|12 min', 'Sol|lo comparto|15 min', 'Leo|genial|20 min', 'Vera|*me *sirve *si *trabajo *de *noche?|22 min', 'Flor|🔥🔥🔥|25 min', 'Agus|muy buen laburo|30 min'], nuevos: ['Nico|🙌🙌|ahora', 'Caro|qué grande|ahora', 'Tomás|buenísimo esto|ahora'], remate: '¿dónde|estaba?',
  }, (g, t, p) => {
    const z = 68, b = VENT, tt = [3.0, 3.42, 3.8], fin = 5.35, o = { s: z, an: 840, corazon: true }
    const cuerpo = () => ventana(g, b, { titulo: p.titulo }, q => {
      const L = p.lista.map(lee), tira = pr(t, 1.85, 0.6, 'inout') * (1 - pr(t, 3.0, 0.4, 'inout')), busca = 170 * (pr(t, 4.42, 0.4, 'inout') - pr(t, 4.86, 0.4, 'out')) // la busca para el lado equivocado y la hoja rebota
      let y = b.y0 + 176 + 190 * tira + busca; if (tira > 0.05 && t < tt[0]) rueda(g, 540, b.y0 + 160 + 110 * tira, 40, q.gr, pr(t, 1.9, 0.5, 'lin'))
      const pinta = (c, yy, m) => { if (yy < b.y1 && yy > b.y0 - 200) com(g, c, 120, yy, { ...o, ...m }) }
      p.nuevos.map(lee).reverse().forEach((c, i) => { const j = p.nuevos.length - 1 - i, k = empuja(t, tt[j], 0.46), h = alto(g, c, o) + 46; if (k > 0) pinta(c, y - h * (1 - k), { o: cl(k * 2) }); y += h * k })
      L.forEach((c, i) => { pinta(c, y, { sel: i === 4 ? 0.7 : undefined }); y += alto(g, c, o) + 46 })
    })
    if (t < fin) cuerpo(); else { V9.foco(g, 0, { de: 26, a: 26, o: 0.5 }, cuerpo); V9.titular(g, p.remate, 540, 960, { s: 230 }) }
    V9.dedo(g, [[1.55, [560, 640]], [1.85, [560, 640]], [2.45, [560, 830]]], { toca: [1.8, 2.0, 2.2, 2.4], tf: 2.75 }); if (t > 3.9) V9.dedo(g, [[4.3, [640, 820]], [4.42, [640, 820]], [4.86, [640, 1000]]], { toca: [4.4, 4.55, 4.7, 4.82], tf: 4.9 })
  })

  pieza('r-coment-copia', 'comentario', {
    pal: 'gris', hold: 7, que: 'Pega la misma respuesta en todos los comentarios hasta que la app lo frena', titulo: 'Comentarios', lista: ['Nico|precio?|2 h', 'Sol|cómo es?|2 h', 'Bruno|dónde es?|1 h', 'Caro|me interesa|1 h'], autor: 'Leo', igual: 'te escribí al privado', aviso: 'Probá más tarde', causa: 'escribiste lo mismo|cuatro veces seguidas', ok: 'Aceptar',
  }, (g, t, p) => {
    const z = 64, b = VENT, tt = [0.75, 1.5, 2.05, 2.45], al = 3.1, ci = 5.35, o = { s: z, an: 840 }, L = p.lista.map(lee), hr = alto(g, { nombre: p.autor, texto: p.igual }, { ...o, an: 746, rf: 0.8 }), Y = L.reduce((a, c) => [...a, a[a.length - 1] + alto(g, c, o) + hr + 56], [b.y0 + 172])
    ventana(g, b, { titulo: p.titulo }, () => L.forEach((c, i) => { const y = Y[i], h = alto(g, c, o); com(g, c, 120, y, o); if (t >= tt[i] && !(i === 3 && t >= ci)) g.recorta(k => k.rect(b.x0, y + h + 6, b.w, h + 20), () => com(g, { nombre: p.autor, texto: p.igual }, 214, y + h + 16, { ...o, an: 746, rf: 0.8, autor: true, gris: i === 3, t0: tt[i], entra: 'seca' })) }))
    if (t >= al && t < ci) { const e = mix(1.12, 1, pr(t, al, 0.2)), C = p.causa.split('|'), H = 330 + C.length * 74; g.rect(b.x0, b.y0, b.w, b.h, 56, `rgba(0,0,0,${0.42 * pr(t, al, 0.18)})`); g.en(540, 960, { s: e, o: pr(t, al, 0.12) }, () => { g.rect(-390, -H / 2, 780, H, 56, '#ffffff'); tx(g, p.aviso, 0, -H / 2 + 96, 76, 700, '#0b1014', 'c'); C.forEach((s, i) => tx(g, s, 0, -H / 2 + 184 + i * 72, 58, 400, '#4e565b', 'c')); g.rect(-390, H / 2 - 132, 780, 2, 0, '#e4e6e8'); if (t > 5.1) g.recorta(c => c.roundRect(-390, -H / 2, 780, H, 56), () => g.rect(-390, H / 2 - 130, 780, 130, 0, '#e6e8eb')); tx(g, p.ok, 0, H / 2 - 66, 64, 600, '#3b53ff', 'c') }); V9.dedo(g, [[4.75, [760, 1500]], [5.05, [600, 960 + H / 2 - 66]]], { toca: 5.1 }) }
  })

  pieza('r-coment-elige', 'comentario', {
    pal: 'negro-oscuro', hold: 6.8, que: 'La lista corre cada vez más rápido y el rotulador rodea solo a los que preguntan algo', titulo: 'Comentarios', lista: ['Mili|crack|3 h', 'Bruno|hay cupo?|3 h', 'Sol|lo más|3 h', 'Agus|👏👏👏|2 h', 'Nico|atendés online?|2 h', 'Leo|qué grande|2 h', 'Flor|sirve si viajo?|2 h', 'Tomás|genio|1 h', 'Caro|precio?|1 h', 'Vera|me encantó|1 h', 'Luz|cuándo arranca?|1 h', 'Pedro|🔥🔥|1 h', 'Inés|grande|40 min', 'Juan|sigue abierto?|ahora', 'Romi|🙌|ahora'],
  }, (g, t, p) => {
    const z = 78, b = VENT, L = p.lista.map(lee), o = { s: z, an: 840, corazon: true }, Y = L.reduce((a, c) => [...a, a[a.length - 1] + alto(g, c, o) + 52], [b.y0 + 176]), para = 4.35, tot = Y[L.length] - b.y1 + 24, S = q => tot * (q < 0.5 ? 0 : q > para ? 1 : (() => { const k = (q - 0.5) / (para - 0.5); return 0.72 * k * k + 0.28 * k + 0.13 * Math.sin(Math.PI * k) * k })()), nz = max(44, z * 0.8)
    const cruza = i => g.memo('cz' + i + '|' + Y[i] + '|' + tot, () => { for (let q = 0.5; q < para; q += 0.02) if (Y[i] - S(q) < 1010) return q; return para + 0.45 })
    ventana(g, b, { titulo: p.titulo, giro: -5 }, () => L.forEach((c, i) => { const y = Y[i] - S(t); if (y > b.y1 || y < b.y0 - 400) return; com(g, c, 120, y, o); if (!c.texto.includes('?')) return; const t0 = cruza(i), R = V9.renglones(c.texto, 840 - z * 3.62, z); V9.rotula(g, caja(120 + z * 2.32, y + nz * 1.25 + z * 0.24, R.W, R.n * z * 1.26 - z * 0.26), { t0, d: t0 > para ? 0.6 : mix(0.42, 0.2, (t0 - 0.5) / (para - 0.5)), m: 15, sem: i, lw: 9 }) }))
  })

  pieza('r-coment-se-cruza', 'comentario', {
    pal: 'negro-oscuro', hold: 7, que: 'Contesta justo cuando entra otro comentario, la respuesta queda pegada al equivocado y el corte va de cerca al malentendido', titulo: 'Comentarios', a: 'Nico|puedo ir de cero?|5 min', otros: ['Mili|me encantó|10 min', 'Bruno|crack 👏|12 min', 'Flor|lo guardo|15 min'], cruza: 'Caro|es muy difícil?|ahora', autor: 'Leo', escribe: 'sí, totalmente', final: 'ah',
  }, (g, t, p) => {
    const z = 70, b = VENT, o = { s: z, an: 840, corazon: true }, ob = { ...o, an: 746, rf: 0.8, corazon: false }, X = lee(p.cruza), sal = 0.7 + V9.tecleo([p.escribe], 1e9, { vel: 1.25 }).fin + 0.45, tc = sal - 0.12, tr = sal + 0.32, tf = tr + 1.75
    V9.plano(g, [[0, null], [tr + 0.95, [440, 640], 1.4]], () => { ventana(g, b, { titulo: p.titulo }, q => {
      const k = empuja(t, tc, 0.4), r = empuja(t, tr, 0.4), f = empuja(t, tf, 0.4), hx = alto(g, X, o) + 46, R = { nombre: p.autor, texto: p.escribe }, F = { nombre: X.nombre, texto: p.final, hace: 'ahora' }, hr = alto(g, R, ob) + 40, hf = alto(g, F, ob) + 40; let y = b.y0 + 176
      if (k > 0) com(g, X, 120, y - hx * (1 - k), { ...o, o: cl(k * 2) }); y += hx * k
      if (r > 0) g.en(0, 0, { o: cl(r * 2) }, () => com(g, R, 214, y - 14, { ...ob, autor: true })); y += hr * r; if (f > 0) g.en(0, 0, { o: cl(f * 2) }, () => com(g, F, 214, y - 14, ob)); y += hf * f
      const hn = alto(g, lee(p.a), o); g.rect(b.x0, y - 22, b.w, hn + 44, 0, V9.alfa('#4a5dfc', 0.3 * pr(t, 0.35, 0.2) * (1 - pr(t, tr + 0.9, 0.3)))) // a quién se le está contestando
      for (const c of [p.a, ...p.otros].map(lee)) { com(g, c, 120, y, o); y += alto(g, c, o) + 46 }
      g.rect(b.x0, b.y1 - 190, b.w, 190, 0, q.sup); g.rect(b.x0, b.y1 - 190, b.w, 2, 0, q.ln)
    })
    const c = V9.campo(g, 540, b.y1 - 95, { s: 62, an: 850, pasos: [p.escribe], vel: 1.25, escribe: 0.7, envia: sal, guia: 'Comentá…' })
    V9.dedo(g, [[sal - 0.55, [800, 1500]], [sal - 0.05, [c.x1 - 92, c.y]], [sal + 0.6, [980, 1500]]], { toca: sal, tf: sal + 0.35 }) })
  })

  pieza('r-coment-cierra-todo', 'comentario', {
    pal: 'negro', hold: 6, que: 'Desactiva los comentarios: la hoja se vacía de un corte y queda un solo renglón', titulo: 'Comentarios', lista: ['Tomás|dónde es?|3 min', 'Sol|qué incluye?|5 min', 'Nico|hay horario de noche?|8 min', 'Vera|me anoto cómo?|9 min', 'Leo|sigue abierto?|12 min', 'Mili|y los sábados?|15 min'], llega: ['Caro|precio?|ahora', 'Bruno|hola?|ahora'], opcion: 'Desactivar comentarios', vacio: 'comentarios desactivados', remate: 'así nadie|pregunta',
  }, (g, t, p) => {
    const z = 68, b = VENT, o = { s: z, an: 840, corazon: true }, toca = 2.75, off = t >= toca + 0.12, tt = [0.7, 1.45]
    ventana(g, b, { titulo: p.titulo, n: off ? null : [[0, '12'], [0.9, '13'], [1.65, '14']] }, q => {
      if (!off) { let y = b.y0 + 176; p.llega.map(lee).reverse().forEach((c, i) => { const k = empuja(t, tt[tt.length - 1 - i], 0.46), h = alto(g, c, o) + 46; if (k > 0) com(g, c, 120, y - h * (1 - k), { ...o, o: cl(k * 2) }); y += h * k }); p.lista.map(lee).forEach(c => { if (y < b.y1) com(g, c, 120, y, o); y += alto(g, c, o) + 46 }) }
      else if (t < 4.3) tx(g, p.vacio, 540, 960, 62, 500, q.gr, 'c')
      const k = pr(t, toca, 0.2, 'sua'), y = b.y1 - 100; g.rect(b.x0, b.y1 - 200, b.w, 200, 0, q.sup); g.rect(b.x0, b.y1 - 200, b.w, 2, 0, q.ln); tx(g, p.opcion, 120, y, min(68, 68 * 640 / an(p.opcion, 68, 600)), 600, q.tx); g.rect(790, y - 50, 170, 100, 50, V9.col('#d5d9dc', '#0b1014', k)); g.circ(mix(840, 910, k), y, 41, '#ffffff')
      V9.titular(g, p.remate, 540, 900, { s: 176, an: 850, c: q.tx, t0: 4.3 })
    })
    V9.dedo(g, [[2.15, [760, 1420]], [2.65, [850, b.y1 - 100]], [3.4, [980, 1420]]], { toca: toca, tf: 3.15 })
  })

  pieza('r-coment-uno-por-dia', 'comentario', {
    pal: 'mediodia-dm', hold: 7, que: 'Un solo comentario en la pared mientras pasa el día entero sin que nadie conteste', nombre: 'Caro', hace: ['1 h', '7 h', '15 h'], a: 'alguien sabe|si *atiende?',
  }, (g, t, p) => {
    const toma = (i, u, x) => { V9.cuarto(g, { x: x + 40 * u, y: 960 + 22 * u, fuerza: i === 2 ? 1 : 0.85, luz: i === 2 ? 1 - pr(u, 2.15, 0.05) : 1 }); V9.cara(g, p.nombre, 162, 700, 98); tx(g, p.nombre, 296, 700, 96, 600, g.P.tx); tx(g, p.hace[i], 296 + an(p.nombre, 96, 600) + 38, 700, 96, 400, g.P.mu); V9.titular(g, p.a, 64, 1010, { a: 'i', s: 172, sel: i === 2 ? 1.0 : undefined }) }
    V9.tomas(g, [[0, u => toma(0, u, 560), 'mediodia-dm'], [1.9, u => toma(1, u, 700), 'domingo'], [3.7, u => toma(2, u, 800), 'noche-dm']])
  })

  pieza('r-coment-respuesta-publica', 'comentario', {
    pal: 'campo-dm', hold: 7, que: 'Está por contestar el precio, frena, borra hasta el nombre y pregunta otra cosa', a: 'Caro|cuánto sale?|5 min', precio: 'Caro, sale $', borra: '6', b: 'para vos o para quién?', autor: 'Leo', final: 'Caro|para mí|ahora', guia: 'Comentá…',
  }, (g, t, p) => {
    const z = 96, A = lee(p.a), F = lee(p.final), o = { s: z, an: 940 }, ob = { ...o, an: 850, rf: 0.72 }, pasos = [p.precio, 0.75, '<' + p.borra, 0.4, p.b], vel = 2.3, fin = 0.5 + V9.tecleo(pasos, 1e9, { vel }).fin, ts = fin + 0.35, R = { nombre: p.autor, texto: p.precio.split(' ')[0] + ' ' + p.b, autor: true }, h = alto(g, A, o) + 50, hr = alto(g, R, ob) + 46, hf = alto(g, F, ob) + 46, y0 = 1110 - h - hr * empuja(t, ts, 0.3) - hf * empuja(t, ts + 1.1, 0.3)
    com(g, A, 70, y0, o); if (t >= ts) com(g, R, 160, y0 + h, { ...ob, t0: ts, entra: 'seca' }); if (t >= ts + 1.1) com(g, F, 160, y0 + h + hr, { ...ob, t0: ts + 1.1, entra: 'seca' })
    if (t < ts) V9.renglon(g, 1390, { s: 176, pasos, vel, duda: false, guia: p.guia, fondo: false }); else V9.renglon(g, 1390, { s: 176, guia: p.guia, fondo: false, escribe: ts })
  })

  pieza('r-coment-catarata', 'comentario', {
    pal: 'azul', hold: 6.6, que: 'Los comentarios bajan cada vez más rápido alrededor de la frase y se clavan cuando cuenta los contestados', m: ['Nico|precio?', 'Caro|me interesa', 'Flor|cómo es?', 'Bruno|hola?', 'Vera|hay cupo?', 'Leo|quiero info'], a: 'se hizo|viral', n: ['40 comentarios', '96 comentarios', '212 comentarios', '3 contestados'],
  }, (g, t, p) => {
    const w = 610, h = 176, L = p.m.map(lee), paso = 226, N = 12, sp = L.map((c, i) => g.sprite('ct' + i + c.texto, w, h, () => { g.rect(0, 0, w, h, 46, '#ffffff'); com(g, c, 30, 22, { s: min(66, (w - 60) / (an(c.texto, 100) / 100 + 2.6)), an: w - 40 }) })), corre = 4.35, S = t < 0.2 ? 0 : (q => 260 * q + 210 * q * q)(min(t, corre) - 0.2) + 46 * pr(t, corre, 0.22)
    for (let i = 0; i < 2 * N; i++) { const lado = i % 2, j = floor(i / 2), T = N * paso, y0 = j * paso + lado * 113 + S * (lado ? 1.12 : 1), v = floor(y0 / T), y = y0 - v * T - 400, d = 1 - V9.E.sua(cl((Math.abs(y - 960) - 330) / 300)), x = lado ? 812 + 600 * d : 268 - 600 * d; if (y > -h && y < 1920 + h && d < 0.98) g.en(x, y, { r: (V9.rnd(i, 3) - 0.5) * 0.07 + (lado ? 0.1 : -0.1) * d, o: cl(1.5 - 3 * d) },() => g.pega(sp[(j * 2 + lado * 3 + v * 5 + 60) % L.length], -w / 2, -h / 2)) }
    V9.titular(g, p.a, 540, 880, { s: 220 }); const i = t < 1.3 ? 0 : t < 2.7 ? 1 : t < corre + 0.55 ? 2 : 3; V9.titular(g, p.n[i], 540, 1190, { s: 100, w: i === 3 ? 700 : 500 })
  })

  pieza('r-coment-los-corazones', 'comentario', {
    pal: 'crema', hold: 7, que: 'Una pared de comentarios con corazón; se caen todos y quedan los cuatro que preguntaban algo', m: ['Mili|genia', 'Bruno|crack 👏', 'Sol|me encantó', 'Agus|lo guardo'], q: ['Nico|hay cupo?', 'Vera|sirve si viajo?', 'Tomás|precio?', 'Flor|atendés online?'], a: 'les diste|corazón', b: 'les debías|una *respuesta',
  }, (g, t, p) => {
    const dib = (c, w, h) => { const n = lee(c), z = min(h * 0.34, (w - h * 0.36) / (an(n.texto, 100) / 100 + 3.6)); g.rect(-w / 2, -h / 2, w, h, h * 0.27, '#ffffff'); com(g, n, -w / 2 + h * 0.18, -z * 1.16, { s: z, an: w - h * 0.36, corazon: true, gusta: true, rf: 0.8 }) }
    V9.monton(g, { t0: 0.25, n: 30, dur: 1.7, alto: [150, 215], prop: 3.1, vari: p.m.length, giro: 6, aire: 40, hueco: { x: 540, y: 960, w: 860, h: 330 }, cae: 3.15, dib: (g, i, w, h) => dib(p.m[i], w, h) })
    ;[[375, 370], [705, 640], [375, 1290], [705, 1560]].forEach(([x, y], i) => { const t0 = 0.45 + i * 0.4; if (t < t0) return; const k = pr(t, 3.5, 0.5, 'sua'); g.en(x, y + 32 * (1 - res(t, t0, 3.2, 0.48)), { r: (i % 2 ? 0.05 : -0.05) * (1 - k), o: cl((t - t0) / 0.12), s: mix(0.86, 1, k) }, () => dib(p.q[i], 620, 206)) })
    V9.titular(g, t < 3.4 ? p.a : p.b, 540, 960, { s: 178, t0: t < 3.4 ? 0 : 4.15, sel: t < 3.4 ? undefined : 4.75 })
  })

  pieza('r-coment-mudos', 'comentario', {
    pal: 'gris', hold: 6.8, que: 'Una pared de comentarios sin letra; uno por uno, los cuatro que importan recuperan su texto', gente: ['Mili', 'Bruno', 'Sol', 'Agus', 'Pedro', 'Luz', 'Inés', 'Juan'], m: ['Caro|tenés turno?', 'Nico|para dos personas?', 'Vera|arranco cuándo?', 'Tomás|me anoto'],
  }, (g, t, p) => {
    const tt = [1.7, 2.75, 3.65, 4.4], sitio = [[0, 2], [1, 4], [0, 6], [1, 8]], w = 500, h = 142, paso = 164, X = i => 278 + 524 * i, Y = j => 60 + paso * j, ap = tt.reduce((a, q) => a + pr(t, q, 0.3) * 0.19, 0)
    for (let j = 0; j < 12; j++) for (let i = 0; i < 2; i++) { if (sitio.some(([a, b]) => a === i && b === j)) continue; const n = j * 2 + i, t0 = 0.1 + 1.1 * V9.rnd(n, 4), nom = p.gente[n % p.gente.length]; if (t < t0) continue; const sp = g.sprite('mu' + n, w, h, () => { g.rect(0, 0, w, h, 40, '#ffffff'); V9.cara(g, nom, 72, h / 2, 42); V9.barras(g, 138, 42, 330, [0.32 + 0.2 * V9.rnd(n, 1), 0.6 + 0.4 * V9.rnd(n, 2)], 25, '#cfd4d8') }); g.en(X(i), Y(j) + 30 * (1 - res(t, t0, 3.2, 0.48)), { o: cl((t - t0) / 0.12) * (1 - ap) }, () => g.pega(sp, -w / 2, -h / 2)) }
    p.m.map(lee).forEach((c, k) => { const [i, j] = sitio[k], t0 = 0.15 + 0.25 * k, e = res(t, tt[k], 2.6, 0.72), W = mix(w, 948, e), H = mix(h, 232, e), x = mix(X(i), 540, e), on = t >= tt[k]; if (t < t0) return; g.en(x, Y(j), { o: cl((t - t0) / 0.12) }, () => { g.rect(-W / 2, -H / 2, W, H, mix(40, 60, e), '#ffffff'); const r = mix(42, 76, e), cx = -W / 2 + mix(72, 114, e); V9.cara(g, c.nombre, cx, 0, r); if (!on) V9.barras(g, cx + 66, -29, 330, [0.4, 0.86], 25, '#cfd4d8'); else { const zt = min(92, 92 * (948 - 270) / an(c.texto, 92)); tx(g, c.nombre, cx + r + 34, -56, 56, 600, '#6d7479', 'i', { o: pr(t, tt[k] + 0.08, 0.15) }); tx(g, c.texto, cx + r + 34, 34, zt, 500, '#0b1014', 'i', { o: pr(t, tt[k] + 0.06, 0.18), b: 14 * (1 - pr(t, tt[k] + 0.06, 0.32)) }) } }) })
  })
}
