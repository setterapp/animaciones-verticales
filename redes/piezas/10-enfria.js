// Familia 10: la charla de venta que pierde temperatura y, a veces, se retoma. Conversaciones inventadas.
{ const { pieza, pr, mix, cl, alfa, col, TAU, caja } = V9, { sin, cos, min, max, floor, PI, exp } = Math
  V9.familia('enfria', 'El DM que se enfría', 'Una charla de venta que pierde temperatura y, a veces, se retoma')

  // ── lo que comparten las piezas de este archivo ──
  const VID = 'rgba(37,38,40,0.88)'
  const est = (z, w = 600, m) => ({ s: z, w, f: 'i', ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, ...m })
  const tx = (g, s, x, y, z, w, c, a = 'c', o = 1) => g.txt(s, x, y, est(z, w, { c, a, o }))
  const cabe = (s, z, an, w = 600) => z * min(1, an / max(...String(s).split('|').map(l => V9.mide(l, est(z, w)))))
  // en qué paso de la lista de segundos está t
  const paso = (t, L) => { let i = 0; while (i + 1 < L.length && t >= L[i + 1]) i++; return i }

  // ══ VIDRIO ══

  // El mensaje queda clavado; quien lo mandó pierde el nombre, la foto y el tamaño. Cambia por corte.
  pieza('r-enfria-lo-pienso', 'enfria', {
    sobre: true, pal: 'vidrio', hold: 6, que: '«lo pienso» queda en el pecho y a quien lo mandó se le va achicando el nombre, hasta ser un número sin agendar',
    a: 'lo pienso y te digo', nombres: ['Caro', 'Caro gimnasio', 'número desconocido'],
  }, (g, t, p) => {
    const tt = [0, 1.9, 3.5], i = paso(t, tt), n = p.nombres[i], R = [74, 56, 40][i], z = cabe(n, [112, 80, 56][i], 660), w = V9.mide(n, est(z)) + R * 2 + 96, h = R * 2 + 40, x0 = 72, y1 = 1262
    const s = cabe(p.a, 94, 800, 400)
    V9.pon(g, caja(x0, y1 - 200, 900, 430), { t0: 0.2, tf: 5.55 }, () => {
      g.rect(x0, y1 - h, w, h, h / 2, VID)
      V9.cara(g, i > 1 ? '' : p.nombres[0], x0 + 20 + R, y1 - h / 2, R)
      if (i === 1) g.circ(x0 + 20 + R, y1 - h / 2, R, 'rgba(37,38,40,0.45)')
      tx(g, n, x0 + 48 + R * 2, y1 - h / 2, z, 600, ['#ffffff', '#d5d7d9', '#a9acaf'][i], 'i')
      V9.wa(g, p.a, x0, y1 + 24, { s, an: 940 })
    })
  })

  // Tres datos seguidos y nadie los agarra: el último se despega medio renglón y es el primero en irse.
  pieza('r-enfria-un-dato-mas', 'enfria', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'El lead manda tres datos sueltos sin que nadie le conteste; el tercero se despega y se va cayendo', datos: ['quiero arrancar', 'soy de Rosario', 'igual no apuro'], horas: ['10:02', '10:03', '13:40'],
  }, (g, t, p) => {
    const tt = [0.2, 1.25, 2.9], s = 62, x = 72, b = V9.wa(g, p.datos[0], x, 1088, { s, hora: p.horas[0], solo: true }), paso = b.h + 12
    // entra pegado a los otros, espera, se suelta
    const suelto = 50 * pr(t, 3.75, 0.42, 'inout')
    p.datos.slice(0, 3).forEach((d, i) => V9.wa(g, d, x, 1088 + i * paso + (i === 2 ? suelto : 0), {
      s, an: 920, hora: p.horas[i], t0: tt[i], entra: i ? 'suave' : 'foco', tf: i === 2 ? 5.05 : 5.95, sale: i === 2 ? 'cae' : 'foco', r: i === 2 ? 0.035 * pr(t, 3.75, 0.42, 'inout') : 0,
    }))
  })

  // Siempre en el mismo lugar; la burbuja se va cerrando sobre lo poco que queda.
  pieza('r-enfria-cada-vez-menos', 'enfria', {
    sobre: true, pal: 'vidrio', hold: 5.8, que: 'Cuatro respuestas en el mismo lugar: cada una tiene la mitad de letras y la burbuja se cierra sobre ella', L: ['dale, me encanta la idea!', 'dale, contame', 'dale', 'ok'],
  }, (g, t, p) => {
    const tt = [0.2, 1.85, 3.05, 3.95], i = paso(t, tt), z = min(...p.L.map(s => cabe(s, 92, 840, 400))), o = { s: z, an: 960, v: 'c' }
    const W = p.L.map(s => V9.wa(g, s, 65, 1290, { ...o, solo: true }).w), k = pr(t, tt[i], 0.3, 'out5')
    V9.wa(g, p.L[i], 65, 1290, { ...o, ancho: i ? mix(W[i - 1], W[i], k) : 0, t0: 0.2, entra: 'foco', tf: 5.4 })
  })

  // Dos mensajes que se despiden se separan; en el hueco entra la pregunta y el de abajo dice otra cosa.
  pieza('r-enfria-pregunta-que-falta', 'enfria', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Entre dos mensajes se abre el hueco de una pregunta; cuando alguien la hace, el de abajo cambia', a: 'por ahora lo dejo', b: 'está bien, gracias', yo: 'qué te hizo dudar?', c: 'el *horario, la verdad',
  }, (g, t, p) => {
    const s = 66, y = 1078, h = V9.wa(g, p.a, 0, 0, { s, solo: true }).h, sep = 14, abre = pr(t, 1.7, 0.5, 'inout'), tc = 4.0, o = { s, an: 940, tf: 6.6 }
    V9.wa(g, p.a, 65, y, { ...o, t0: 0.2, entra: 'foco' })
    V9.wa(g, p.yo, 1015, y + h + sep, { ...o, yo: true, visto: false, t0: 2.75, entra: 'foco' })
    const yb = y + h + sep + (h + sep) * abre
    if (t < tc) V9.wa(g, p.b, 65, yb, { ...o, t0: 0.75, entra: 'suave' })
    else V9.wa(g, p.c, 65, yb, { ...o, sel: 4.5 })
  })

  // El gesto de responder: se arrastra el mensaje viejo, asoma la flechita y sube como cita.
  pieza('r-enfria-retoma', 'enfria', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Desliza un mensaje viejo para responderlo: sube como cita y la charla sigue desde ahí', nombre: 'Caro', viejo: 'después de las fiestas', fecha: '18 dic', yo: 'ya pasaron, seguimos?', lead: 'sí! justo iba a escribirte',
  }, (g, t, p) => {
    const s = 64, z = 78, dx = 165 * (pr(t, 1.15, 0.5, 'inout') - pr(t, 1.9, 0.26, 'out2')), k = pr(t, 2.05, 0.42, 'inout'), tl = 4.35
    const cy = 1290, a = V9.wa(g, p.viejo, 65, cy, { s: z, an: 950, v: 'c', hora: p.fecha, solo: true })
    if (k < 1) {
      const f = cl(dx / 110)
      if (f > 0) g.en(65 + dx * 0.42, cy, { s: mix(0.5, 1, f), o: f }, () => { g.circ(0, 0, 52, VID); V9.icono(g, 'responder', 0, 0, 58, '#ffffff', { lw: 2.2 }) })
      g.en(mix(a.x, 640, k), mix(cy, 1165, k), { s: mix(1, 0.62, k), o: 1 - pr(k, 0.45, 0.55, 'lin') }, () => V9.wa(g, p.viejo, -a.w / 2 + dx, 0, { s: z, an: 950, v: 'c', hora: p.fecha, t0: 0.2, entra: 'foco' }))
      V9.dedo(g, [[1.05, [330, cy + 30]], [1.65, [500, cy + 30]]], { toca: [1.15, 1.75], tf: 1.9 })
    }
    const l = V9.wa(g, p.lead, 65, 0, { s, an: 950, solo: true }), m = V9.wa(g, p.yo, 1015, 0, { yo: true, s, an: 950, cita: p.nombre + '|' + p.viejo, visto: 2, solo: true })
    const yb = mix(1290 + m.h / 2, 1504 - l.h - 16, pr(t, tl, 0.3))
    V9.wa(g, p.yo, 1015, yb, { yo: true, v: 'b', s, an: 950, cita: p.nombre + '|' + p.viejo, visto: [2.6, 2.85, 3.5], t0: 2.22, entra: 'foco', d: 0.2, tf: 6.6 })
    V9.wa(g, p.lead, 65, 1504, { v: 'b', s, an: 950, t0: tl, entra: 'suave', tf: 6.6 })
  })

  // ══ MESA DE LUZ ══

  // Mismo encuadre cinco días: cambia la palabra y la luz, la burbuja pierde tinta y el campo sigue vacío.
  pieza('r-enfria-cinco-dias', 'enfria', {
    pal: 'amanecer', hold: 7, que: 'El mismo mensaje en el mismo lugar durante la semana: cambian el día y la luz, la burbuja pierde tinta y nadie escribe', dias: ['lunes', 'martes', 'jueves', 'domingo'], a: 'cuándo podemos hablar?', guia: 'Mensaje',
  }, (g, t, p) => {
    const T = [[0, 'amanecer', 760], [1.75, 'mediodia', 560], [3.05, 'noche', 380], [4.3, 'domingo', 860]], i = paso(t, T.map(q => q[0])), [t0, pal, lx] = T[i], P = g.P
    g.P = V9.PAL[pal]
    // la luz se corre un poco mientras dura el día
    V9.cuarto(g, { motivo: 'ventana', x: lx + 26 * (t - t0), y: 1120, luz: 1 })
    V9.titular(g, p.dias[i], 66, 400, { a: 'i', s: 236 })
    V9.wa(g, p.a, 60, 1240, { v: 'b', s: 120, an: 940, tema: 'claro', o: [1, 0.72, 0.48, 0.3][i], c: i === 1 ? '#d3d8d8' : undefined })
    V9.campo(g, 540, 1425, { s: 70, an: 960, guia: p.guia, escribe: t0 + 0.6, pasos: [] })
    g.P = P
  })

  // Parecía una respuesta al toque. Las fechas se meten en el medio y el de arriba se va del cuadro.
  pieza('r-enfria-fecha-en-medio', 'enfria', {
    pal: 'mediodia-dm', hold: 6.6, que: 'Entre dos mensajes se van metiendo las fechas y el de arriba termina saliendo del cuadro', a: 'me interesa', fechas: ['20 de febrero', '3 de marzo', '18 de abril'], b: 'hola! seguís?',
  }, (g, t, p) => {
    const s = 116, tt = [1.7, 2.75, 3.65], D = [370, 400, 440], piso = 1440
    V9.cuarto(g, { motivo: 'persiana', luz: 0.8 })
    const h = V9.dm(g, p.b, 1015, piso, { yo: true, s, v: 'b', solo: true }).h, corre = tt.map((q, i) => D[i] * V9.empuja(t, q, 0.6)), ya = corre.reduce((a, b) => a + b, 0)
    V9.dm(g, p.a, 65, piso - h - 34 - ya, { s, v: 'b' })
    p.fechas.slice(0, 3).forEach((f, i) => { const y = piso - h - 185 - corre.slice(i + 1).reduce((a, b) => a + b, 0); V9.titular(g, f, 540, y, { s: 124, w: 500, t0: tt[i] + 0.2, entra: 'funde' }) })
    V9.dm(g, p.b, 1015, piso, { yo: true, s, v: 'b' })
  })

  // Contesta por fin, y contento. Lo que falta llega en la segunda burbuja.
  pieza('r-enfria-otro-curso', 'enfria', {
    pal: 'amanecer', hold: 7, que: 'El lead contesta semanas después, contento: arrancó con otro', antes: '3 de marzo', yo: 'qué onda, pudiste verlo?', hoy: 'hoy', L: ['sí! arranqué', 'con *otro 😅'],
  }, (g, t, p) => {
    V9.cuarto(g, { motivo: 'persiana', x: 760, y: 1000 })
    V9.charla(g, 1440, { s: 112, an: 900, sep: 26, m: ['-' + p.antes, '>' + p.yo, '-' + p.hoy, '<…', '<' + p.L[0], '<' + p.L[1]], tt: [-9, -9, 1.3, 1.95, 3.1, 4.75], extra: { 0: { s: 74 }, 2: { s: 74 }, 5: { sel: 5.35 } }, vistos: { 1: 3 } })
  })

  // Un solo renglón, gigante. Abajo queda el mensaje que esperaba respuesta.
  pieza('r-enfria-estado', 'enfria', {
    pal: 'campo-noche', hold: 7, que: 'El renglón del estado, gigante: en línea, escribiendo, en línea y la hora en que se fue. No llega nada', nombre: 'Marina', yo: 'te paso el link?', estados: ['en línea', 'escribiendo', 'en línea', 'últ. vez|21:40'],
  }, (g, t, p) => {
    const tt = [0, 1.3, 3.5, 4.7], i = paso(t, tt), u = t - tt[i], q = V9.tema(g), L = p.estados[i].split('|'), z = min(cabe(p.estados[1] + '…', 210, 940), cabe(p.estados[3], 210, 940)), y0 = 780
    V9.fondoChat(g)
    g.rect(0, 0, 1080, 1130, 0, q.barra); g.rect(0, 1128, 1080, 3, 0, q.ln)
    V9.cara(g, p.nombre, 172, 460, 108); if (i === 3) g.circ(172, 460, 109, alfa('#121415', 0.62 * pr(u, 0, 0.12, 'lin')))
    tx(g, p.nombre, 320, 460, cabe(p.nombre, 128, 690), 600, i === 3 ? q.gr : q.tx, 'i')
    L.forEach((l, j) => {
      tx(g, l, 64, y0 + j * z * 1.08, z, 500, i === 1 ? q.ac : i === 3 ? q.gr : q.tx, 'i')
      // los tres puntos del estado, uno por uno: es lo único que se mueve
      if (i === 1) { const x = 64 + V9.mide(l, est(z, 500)); for (let k = 0; k < 3; k++) if (floor(u / 0.24) % 4 > k) g.circ(x + z * (0.13 + k * 0.23), y0 + z * 0.3, z * 0.062, q.ac) }
    })
    V9.wa(g, p.yo, 1015, 1290, { yo: true, s: 100, an: 940, visto: 3, hora: '21:36' })
  })

  // La heladera quedó entreabierta. El teléfono alumbra tres veces, cada vez menos.
  pieza('r-enfria-luz-de-heladera', 'enfria', {
    pal: 'noche', hold: 6.6, que: 'Cocina a oscuras: el teléfono en la mesada alumbra tres veces, cada vez más corto; el último mensaje no se llega a leer', L: ['tenés un|minuto?', 'o mañana?', 'no|importa'],
  }, (g, t, p) => {
    const V = [[0.7, 1.7], [3.2, 1.05], [4.85, 0.42]], i = paso(t, V.map(v => v[0])), [a, d] = V[i], luz = V9.prende(t, a) * (1 - pr(t, a + d, 0.16, 'lin')), mesa = 1392
    g.fondo('#060908')
    const f = caja(392, mesa - 1110, 620, 1110)
    V9.resplandor(g, f, luz, { alcance: 760, fuerza: 0.5 })
    // heladera mal cerrada: por la rendija se ven los estantes, una botella y un frasco
    g.rect(-30, 250, 350, mesa - 250, [0, 26, 0, 0], '#1a2320'); g.rect(-30, 560, 350, 10, 0, '#070a09'); g.rect(40, 420, 16, 110, 8, '#33413b'); g.rect(40, 610, 16, 260, 8, '#33413b')
    V9.resplandor(g, caja(236, 590, 84, 790), 1, { alcance: 210, fuerza: 0.34, c: '#cfe3dd' }); g.rect(236, 570, 84, mesa - 570, 0, '#e3efea'); g.rect(236, 570, 10, mesa - 570, 0, '#8fa39b')
    for (const y of [800, 1010, 1210]) g.rect(246, y, 74, 8, 0, '#9db3aa')
    g.rect(268, 676, 34, 124, [14, 14, 4, 4], '#7fa08d'); g.rect(276, 646, 18, 36, 4, '#7fa08d'); g.rect(262, 938, 46, 72, 8, '#c9a45c'); g.rect(262, 930, 46, 14, 4, '#7a5b2a')
    g.rect(-20, mesa, 1120, 600, 0, col('#0b100e', '#2f3b36', luz * 0.8)); g.rect(-20, mesa, 1120, 5, 0, alfa('#dfeee8', 0.1 + 0.5 * luz))
    V9.grano(g, 0, 0, 1080, 1920, 0.045)
    V9.movil(g, f.x, f.y, { w: f.w, h: f.h, halo: false, pantalla: '#f3efe8', prende: a, apaga: a + d }, b => {
      V9.wa(g, p.L[i], b.x0 + 26, b.y, { s: 90, an: b.w - 30, v: 'c', tema: 'claro' })
    })
    // apagado: apenas el borde
    g.rect(f.x0, f.y0, f.w, f.h, f.w * 0.15, null, alfa('#9fb3ab', 0.2), 3)
  })

  // El saludo entra inflado como un globo sobre una charla vieja; cuando preguntan quién es, se desinfla.
  pieza('r-enfria-buen-dia', 'enfria', {
    pal: 'mediodia', hold: 7, que: 'El saludo entusiasta flota sobre una charla fría hace semanas; le contestan «quién es?» y se desinfla', fecha: '28 de febrero', viejo: 'después te confirmo', yo: 'buen día!!|listo para|empezar?', lead: 'quién es?',
  }, (g, t, p) => {
    const f = V9.flota(t, 0.9, 902), s = 124, k = pr(t, 5.1, 0.9, 'sua')
    V9.cuarto(g, { motivo: 'ventana', x: 700, y: 900 })
    g.en(0, 0, { o: 0.5 }, () => { V9.sistema(g, p.fecha, 540, 330, { s: 60, c: '#ffffff' }); V9.wa(g, p.viejo, 60, 408, { s: 76 }) })
    // flota apenas hasta que se desinfla
    if (f.o) g.en(610, f.y + 14 * k + 8 * sin(t * 1.9) * (1 - k), { r: f.r }, () => V9.wa(g, p.yo, 0, 0, { yo: true, s, a: 'c', v: 'c', visto: false, blando: 0.7 * k }))
    V9.wa(g, p.lead, 60, 1510, { v: 'b', s, t0: 4.2 })
  })

  // ══ BORRADOR ══

  // Va a enviar cuatro veces. Cada vez se frena y le saca una palabra.
  pieza('r-enfria-siento-que-molesto', 'enfria', {
    pal: 'campo', hold: 7, que: 'El dedo va a enviar, se frena y en cada amague le saca una palabra al mensaje, hasta que no queda nada', a: 'hola Ana, pudiste pensarlo?', b: 'mejor no|la molesto',
  }, (g, t, p) => {
    const q = V9.tema(g), W = p.a.split(' '), N = 4, corta = [1.55, 2.65, 3.6, 4.3], z = 136, Y1 = 1380, X0 = 44, an = 806
    const txt = u => { let s = p.a; for (let i = 0; i < N; i++) if (u >= corta[i]) { const fin = W.slice(0, Math.ceil(W.length * (N - 1 - i) / N)).join(' '); s = s.slice(0, max(fin.length, s.length - floor((u - corta[i]) * 26))) } return s }
    const ren = s => V9.renglones(s || ' ', an - 120, z), s = txt(t), R = ren(s)
    // el campo se achica en 0,2 s al perder un renglón: promedio de lo que medía hace un momento
    let n = 0; for (let k = 0; k < 8; k++) n += ren(txt(t - k * 0.028)).n / 8
    const h = n * z * 1.2 + 84, r = 92, bx = 1080 - 44 - r + 8, by = Y1 - r
    V9.fondoChat(g)
    g.rect(0, Y1 - h - 48, 1080, 1920, 0, q.barra); V9.teclado(g, Y1 + 46)
    g.recorta(c => c.roundRect(X0, Y1 - h, an, h, 92), () => {
      g.rect(X0, Y1 - h, an, h, 0, q.campo)
      R.L.forEach((l, i) => tx(g, l.s, X0 + 62, Y1 - h + 42 + (i + 0.5) * z * 1.2, z, 400, q.tx, 'i'))
      const l = R.L[R.n - 1], y = Y1 - h + 42 + (R.n - 0.5) * z * 1.2, u = t - corta.reduce((a, c) => t >= c ? c : a, 0) - 0.4
      if (!s) tx(g, 'Mensaje', X0 + 76, y, z * 0.8, 400, q.ph, 'i')
      if (u < 0.5 || u % 1 > 0.4) g.rect(X0 + 66 + (s ? V9.mide(l.s, est(z, 400)) : 0), y - z * 0.6, 9, z * 1.2, 4, q.cur)
    })
    // el botón se achica apenas con cada amague; vacío, vuelve el micrófono
    g.circ(bx, by, r, s ? q.bot : q.campo); V9.icono(g, s ? 'enviar' : 'micro', bx + (s ? 6 : 0), by, s ? 106 : 88, s ? q.onBot : q.tx, { lleno: !!s })
    const cerca = [bx - 14, by + 118], lejos = [700, 1660], P = []; corta.forEach((c, i) => P.push([c - 0.3 - 0.06 * i, [cerca[0] - i * 26, cerca[1] + i * 22]], [c + 0.2, [lejos[0] - i * 40, lejos[1] + i * 16]])); P.unshift([0.55, lejos])
    V9.dedo(g, P, { r: 68, tf: corta[N - 1] + 0.35 })
    V9.titular(g, p.b, 540, 640, { s: 190, t0: 5.1 })
  })

  // Semanas después el borrador sigue ahí, cortado a la mitad. Dos palabras más y sale.
  pieza('r-enfria-lead-que-vuelve', 'enfria', {
    pal: 'campo-dm', hold: 7, que: 'El lead abre el chat semanas después: el borrador sigue cortado a la mitad, lo termina y lo manda', titulo: 'Mensajes', filas: ['Leo|sí, me inter|3 sem', 'Vera||3 sem', 'Nico||4 sem', 'Flor||4 sem'], antes: 'te anoto?', fecha: '3 de marzo', a: 'sí, me inter', b: ['esa', ' todavía'],
  }, (g, t, p) => {
    V9.tomas(g, [[0, () => {
      const b = V9.chats(g, 540, 340, { titulo: p.titulo, s: 82, an: 960, filas: p.filas.map((f, i) => { const e = V9.leeFila(f); return i ? { ...e, mudo: [0.7, 0.9][i % 2] } : { ...e, borrador: true } }) })
      const n = V9.leeFila(p.filas[0]).nombre
      V9.dedo(g, [[0.6, [760, 1240]], [1.1, b.filas[n]]], { toca: 1.15, r: 66 })
    }], [1.35, t => {
      const fa = V9.tecleo([p.a], 1e9).fin
      V9.renglon(g, 1370, { s: 184, sb: 114, escribe: -0.6 - fa, pasos: [p.a, 1.8, p.b[0], 0.35, p.b[1]], envia: true })
      V9.sistema(g, p.fecha, 540, 300, { s: 66 })
      V9.dm(g, p.antes, 40, 366, { s: 114, cara: V9.leeFila(p.filas[0]).nombre })
    }]])
  })

  // ══ VENTANA ══

  // El anuncio lleva al chat, la pregunta sale sola y nadie contesta. Vuelve al feed y el anuncio pasa otra vez.
  pieza('r-enfria-anuncio', 'enfria', {
    pal: 'negro', hold: 7, que: 'Tocan el anuncio, mandan la pregunta que venía escrita, nadie contesta, y el mismo anuncio vuelve a pasar antes que la respuesta', nombre: 'Leo', estado: 'activo hace 2 h', anuncio: 'escribime y|te cuento todo', boton: 'Enviar mensaje', rotulos: ['publicidad', 'publicidad, otra vez'], a: 'quiero más información',
  }, (g, t, p) => {
    const w = 940, h = 1640, X0 = 540 - w / 2, Y0 = 960 - h / 2, chat = pr(t, 1.2, 0.36, 'out5') * (1 - pr(t, 4.0, 0.3, 'inout')), sube = V9.empuja(t, 4.6, 0.55)
    const reel = (dy, rot, toca) => V9.reel(g, 540, 960 + dy, { w, h, fondo: 'persona', luz: 0.8, nombre: p.nombre, texto: rot, radio: 0, va: 6 }, b => {
      const z = cabe(p.anuncio, 124, w - 120, 700); p.anuncio.split('|').forEach((l, i) => tx(g, l, 540, b.y0 + 190 + i * z * 1.1, z, 700, '#ffffff'))
      const ap = toca && t >= 0.98 && t < 1.2; g.rect(X0 + 41, b.y1 - 408, 690, 138, 34, ap ? '#c9ccd1' : '#ffffff'); tx(g, p.boton, X0 + 41 + 345, b.y1 - 339, cabe(p.boton, 68, 620), 600, '#0b1014')
    })
    // el remate es el rótulo de abajo: un corte lo pone de cerca
    V9.plano(g, [[0, null], [5.6, [426, 1330], 1.4]], () => g.recorta(c => c.roundRect(X0, Y0, w, h, 54), () => {
      if (sube < 1) reel(-h * sube, p.rotulos[0], true)
      if (sube > 0) reel(h * (1 - sube), p.rotulos[1])
      if (chat > 0) g.en(w * (1 - chat), 0, {}, () => g.recorta(c => c.rect(X0, Y0, w, h), () => {
        g.rect(X0, Y0, w, h, 0, '#ffffff')
        V9.cabecera(g, p.nombre, Y0 + 125, { x: X0 + 34, s: 74, estados: p.estado })
        V9.campo(g, 540, Y0 + h - 110, { s: 56, an: w - 60, pasos: [p.a], escribe: -9, envia: 2, cursor: false })
        V9.dm(g, p.a, X0 + w - 36, Y0 + h - 250, { yo: true, v: 'b', s: 106, an: 830, t0: 2.24 })
      }))
    }))
    V9.dedo(g, [[0.55, [640, 1560]], [0.93, [470, Y0 + h - 330]], [1.92, [X0 + w - 95, Y0 + h - 105]]], { toca: [0.98, 2], tf: 2.12, r: 62 })
    V9.dedo(g, [[4.5, [600, 1450]], [4.95, [620, 760]]], { toca: 4.55, tf: 4.96, r: 62 })
  })

  // ══ MONTÓN ══

  // Despedidas educadas: caen de a tandas y queda la única a la que alguien le contestó.
  const ADIOS = ['lo hablo en casa', 'te aviso', 'la semana que viene', 'lo veo y te digo', 'ahora no puedo', 'más adelante', 'cobro y te digo', 'lo consulto', 'después te escribo', 'dejame ver', 'estoy a mil', 'a fin de mes']
  pieza('r-enfria-lo-pienso-pila', 'enfria', {
    pal: 'verde-hondo', hold: 7, que: 'Decenas de despedidas educadas caen de a tandas y queda la única a la que alguien le contestó', L: ADIOS, a: 'lo pienso', yo: 'y qué te|*frena?',
  }, (g, t, p) => {
    const s = 150, n = p.L.length, y = 600, b = V9.wa(g, p.a, 60, y, { s, tema: 'claro', solo: true }), tr = 4.55
    ;[2.75, 3.15, 3.5].forEach((cae, j) => V9.monton(g, { id: 'ad' + j + p.L.join(), n: 13, sem: j, t0: 0.15 + j * 0.42, dur: 1.1, prop: 5.4, alto: [116, 176], giro: 5, aire: 34, hueco: { x: b.x, y: b.y, w: b.w, h: b.h }, cae, dib: (g, i, w, h) => V9.wa(g, p.L[(i + j * 4) % n], 0, 0, { a: 'c', v: 'c', s: h * 0.46, an: 3000, tema: 'claro', yo: false }) }))
    V9.wa(g, p.a, 60, y, { s, tema: 'claro' })
    V9.wa(g, p.yo, 1015, b.y1 + 50, { s, yo: true, an: 940, tema: 'claro', visto: false, t0: tr, sel: tr + 0.75 })
  })

  // ══ REPARTO ══

  // La parada del colectivo. Cada uno que pasa la tapa un segundo; lo que cambia, cambia detrás.
  pieza('r-enfria-hielo-no', 'enfria', {
    pal: 'escena', hold: 7, que: 'Una burbuja espera el colectivo: dos pasan de largo, se sienta, se afloja y se sube al tercero, que es de otro', a: 'espero la info', buses: ['fuera de servicio', 'completo', 'competencia'],
  }, (g, t, p) => {
    const piso = 1330, cal = 1450, T0 = [0.75, 2.25, 3.6], pasa = i => mix(2000, -2000, pr(t, T0[i], 1.15, 'lin')), llega = 3.6, va = 5.5
    const X3 = t < va ? mix(2000, 540, pr(t, llega, 0.85, 'out2')) : 540 - 2500 * pr(t, va, 1.1, 'in2'), subio = t >= llega + 0.95
    V9.piso(g, piso); g.rect(-20, cal, 1120, 520, 0, '#8d8672'); g.rect(-20, cal, 1120, 10, 0, '#b3ab97'); for (let i = 0; i < 4; i++) g.rect(40 + i * 290, 1690, 160, 12, 0, '#a59e8a')
    // parada: caño, cartel y banco
    g.rect(906, 520, 18, piso - 520, 6, '#4a463c'); g.circ(915, 500, 104, '#1f8f4e'); V9.icono(g, 'comentario', 915, 500, 104, '#ffffff', { lw: 2.1 })
    const b = V9.banco(g, 400, piso, { w: 660, h: 170 }), z1 = T0[0] + 0.52, z2 = T0[1] + 0.52
    if (!subio) V9.personaje(g, p.a, 400, t < z1 ? piso : b.asiento, { s: 88, poses: [[0, 'parado'], [z1, 'sentado', 0], [z2, 'flojo', 0]] })
    const bus = (X, i) => {
      if (X > 1950 || X < -1950) return
      const osc = i === 2, f = osc ? '#1b1d1c' : '#c9c2b0', vid = osc ? '#f0dba6' : '#e8e3d6', W = 1560, x0 = X - W / 2, y0 = 590
      g.elip(X, 1548, W / 2, 20, alfa('#000000', 0.22)); g.rect(x0, y0, W, 900, [70, 40, 26, 26], f)
      // el que para lleva una ventana ancha en el medio, para que se lea quién subió
      const vent = c => (osc ? [[70, 230], [330, 900], [1260, 230]] : [70, 436, 802, 1168].map(d => [d, 336])).forEach(([d, w]) => c.roundRect(x0 + d, y0 + 80, w, 380, 26))
      g.recorta(vent, () => { g.rect(x0, y0, W, 500, 0, vid); if (osc && subio) V9.personaje(g, p.a, X, y0 + 420 + 420 * (1 - pr(t, llega + 1.05, 0.5, 'out5')), { s: 96, sombra: false }) })
      tx(g, p.buses[i], X, y0 + 620, cabe(p.buses[i], 168, 960), 600, osc ? '#ffffff' : '#5f5a4d')
      for (const d of [-480, 480]) { g.circ(X + d, 1478, 88, '#26241f'); g.circ(X + d, 1478, 36, '#a59e8a') }
    }
    bus(pasa(0), 0); bus(pasa(1), 1); if (t >= llega) bus(X3, 2)
  })

  // Mesa para dos a la hora acordada. Se enfría la taza de enfrente y se toma las dos.
  pieza('r-enfria-dos-tazas', 'enfria', {
    pal: 'escena-dm', hold: 7, que: 'El lead llega puntual a una mesa con dos tazas; la de enfrente se enfría y se toma las dos', L: ['llegué', 'te guardo|lugar', 'bueno,|me voy'], horas: ['17:00', '17:20', '17:45'],
  }, (g, t, p) => {
    const tt = [0, 1.75, 3.75], i = paso(t, tt), mesa = 1190, piso = 1560, toma = [2.4, 3.95], bueno = 4.95, xb = 318, chau = 5.75, frio = pr(t, 1.1, 1.2, 'lin')
    V9.piso(g, piso)
    V9.hora(g, p.horas[i], 540, 430, { s: 330 })
    // la silla de enfrente, vacía
    g.rect(842, 850, 22, piso - 850, 8, '#8b929a'); g.rect(1000, 850, 22, piso - 850, 8, '#8b929a'); for (const y of [870, 960]) g.rect(842, y, 180, 44, 10, '#8b929a')
    V9.personaje(g, p.L[t < bueno ? min(i, 1) : 2], -400, mesa + 6, { s: 104, app: 'wa', sombra: false, anda: [[0, xb], [chau, -420]], paso: 900, poses: [[0, 'parado'], [tt[1], 'sentado', 0], [tt[2], 'flojo', 0], [bueno, 'parado', 0.25]] })
    g.rect(90, mesa, 900, 40, 12, '#6f767e'); g.rect(500, mesa + 40, 80, piso - mesa - 40, 0, '#5d646b'); g.rect(360, piso - 22, 360, 22, 10, '#5d646b')
    ;[692, 892].forEach((x, j) => {
      // sube hasta la burbuja, se inclina, vuelve vacía
      const u = t - toma[j], k = pr(u, 0, 0.42, 'inout') * (1 - pr(u, 0.95, 0.42, 'inout')), v = pr(u, 0.4, 0.3, 'inout') * (1 - pr(u, 0.8, 0.25, 'inout')), calor = j ? 1 - frio : 1 - pr(t, 1.7, 0.7, 'lin')
      if (calor > 0) for (const d of [-1, 1]) { const P = []; for (let q = 0; q <= 14; q++) { const e = q / 14; P.push([x + d * 24 + 15 * sin(e * 6 - t * 3 + d), mesa - 152 - e * 150]) } g.linea(P, alfa('#9aa4ad', 0.8 * calor), 10) }
      g.en(mix(x, 716, k), mesa - 200 * k, { r: -0.95 * v, s: 0.88 }, () => {
        g.rect(60, -118, 56, 66, 30, null, '#343b43', 16); g.poli([[-78, -146], [78, -146], [58, -8], [-58, -8]], '#343b43'); g.rect(-60, -14, 120, 14, 7, '#343b43')
        g.elip(0, -146, 78, 13, '#565f68'); if (u < 0.75) g.elip(0, -145, 66, 9, '#5b3b27')
      })
    })
  })

  // La pregunta va y viene. Uno la atrapa y se va con ella: se acaba el juego.
  pieza('r-enfria-pelota', 'enfria', {
    pal: 'escena-domingo', hold: 7, que: 'Dos burbujas se pasan una pregunta como una pelota; una la atrapa, se va del cuadro con ella y la otra queda esperando', L: ['y vos qué|buscás?', 'bajar|de peso', 'y para|cuándo?'], antes: 'hola',
  }, (g, t, p) => {
    const piso = 1380, s = 88, r = 84, T = [[0.85, 1.6], [2.35, 3.1], [3.8, 4.55]], xs = [775, 262], q = [t < 3.4 ? p.L[0] : p.L[2], t < 1.95 ? p.antes : p.L[1]]
    // se da vuelta un segundo después de atraparla y se la lleva a saltitos
    const v = cl((t - 5.05) / 1.05), ido = -860 * v, bote = v > 0 && v < 1 ? 22 * Math.abs(sin(v * PI * 4)) : 0
    V9.piso(g, piso)
    const rec = T.map(e => e[1]), quien = [1, 0, 1]
    const B = [0, 1].map(i => { const u = max(-9, ...rec.filter((c, j) => quien[j] === i && t >= c)), a = u > 0 ? exp(-(t - u) * 9) * sin((t - u) * 22) * 0.09 : 0, sin1 = T.reduce((m, e, j) => (quien[j] !== i ? m + pr(t, e[0] - 0.2, 0.2, 'inout') * (1 - pr(t, e[0], 0.18)) : m), 0) * 0.08
      let m; g.en(xs[i] + (i ? ido : 0), piso - (i ? bote : 0), { sy: 1 - a - sin1, sx: 1 + a * 0.6 + sin1 * 0.5, r: i && v > 0 && v < 1 ? -0.05 : 0 }, () => { m = V9.personaje(g, q[i], 0, 0, { s, yo: !i, visto: false, poses: i ? 'parado' : [[0, 'parado'], [5.15, 'estirado', 0.2], [6.05, 'flojo', 0.5]] }) }); return m.h })
    // la pelota: en la cabeza de quien la tiene, o en el aire
    const alto = i => piso - B[i] - r + 6; let x = xs[0], y = alto(0), gi = 0
    T.forEach(([a, b], j) => { if (t < a) return; const k = cl((t - a) / (b - a)), de = 1 - quien[j], A = quien[j]; x = mix(xs[de], xs[A], k); y = mix(alto(de), alto(A), k) - 4 * 690 * k * (1 - k); gi = (A ? -1 : 1) * TAU * k })
    x += ido; y -= bote
    g.elip(x, piso + 6, 70, 8, alfa('#000000', 0.12)); g.en(x, y, { r: gi }, () => { g.circ(0, 0, r, '#1d160a'); tx(g, '?', 0, 0, 118, 700, '#ffffff') })
  })

  // Trepa a ver si viene alguien, se cansa y queda colgado de la cola.
  pieza('r-enfria-colgado', 'enfria', {
    pal: 'escena', hold: 7, que: '«lo pienso» se sube a un poste para ver si alguien viene, se cansa y queda colgado de la cola', a: 'lo pienso', b: 'desde acá|no viene nadie', c: 'lo sigo pensando',
  }, (g, t, p) => {
    t *= 1.14
    const noche = t >= 5.6, P = g.P, piso = 1560, px = 470, top = 640, s = 100
    if (noche) { g.P = V9.PAL['escena-noche']; g.fondo() }
    V9.piso(g, piso); g.elip(px, piso + 6, 90, 9, alfa('#000000', 0.18))
    const cp = noche ? '#6d7d74' : '#4a463c'; g.rect(px - 17, top, 34, piso - top, 6, cp); g.rect(px - 60, piso - 20, 120, 20, 8, cp); for (let i = 0; i < 6; i++) g.rect(px - 46, 800 + i * 120, 92, 14, 7, cp)
    // sube de a un escalón
    const sub = V9.valor(t, [[0, 0], [0.35, 0.2], [0.65, 0.4], [0.95, 0.6], [1.25, 0.8], [1.55, 1]], 0.24, 'out5'), arriba = t >= 2.05, txt = noche ? p.c : arriba ? p.b : p.a, m = V9.wa(g, txt, 0, 0, { s, solo: true })
    const mira = arriba ? V9.tabla(t, [[2.4, 0], [2.65, -0.055], [3.1, -0.055], [3.4, 0.05], [3.85, 0.05], [4.05, 0]]) : 0.05 * sin(sub * PI * 5)
    // resbala hasta que la cola llega a la punta, y de ahí cuelga
    const res1 = pr(t, 4.1, 0.55, 'in2'), u = t - 4.62, cae = u < 0 ? 0 : 1 - exp(-u * 2.6) * cos(u * 6.4), giro = noche ? 1.62 + 0.035 * sin((t - 5.6) * 3.2) : mira + 0.24 * res1 + (1.62 - 0.24) * cae
    const yb = mix(piso - 20, top, sub), punta = () => g.circ(px, top, 26, cp)
    if (res1 < 1) punta()
    g.en(px, yb, { r: giro }, () => V9.wa(g, txt, -m.w / 2 * (noche ? 0 : 1 - res1), 0, { v: 'b', s, blando: noche ? 0 : 0.9 * pr(t, 3.7, 0.5, 'sua') * (1 - pr(t, 4.6, 0.3)) }))
    if (res1 >= 1) punta()
    g.P = P
  })

  // Duerme hace días. Alguien llega despacio, se sienta al lado y pregunta por lo que le había contado.
  pieza('r-enfria-manta', 'enfria', {
    pal: 'escena-noche', hold: 7, que: 'Una burbuja dormida hace días; otra llega despacio, se sienta al lado y pregunta bajito por lo que le había contado', a: 'zzz', yo: 'cómo te fue|con la|mudanza?', b: 'uh, te|acordaste',
  }, (g, t, p) => {
    const piso = 1430, pre = 2.4, des = 4.4, k = pr(t, des, 0.45, 'inout'), xl = 285, xm = 780
    V9.cuarto(g, { hora: 'noche', motivo: 'velador', x: 800, y: piso - 520, tam: 4.55, luz: mix(0.55, 1, pr(t, des, 0.8, 'sua')) }); V9.piso(g, piso)
    V9.personaje(g, t < des ? p.a : p.b, xl, piso - 118 * (1 - k), { s: t < des ? 130 : 88, sombra: t >= des, poses: [[0, 'dormido'], [des, 'estirado', 0.2], [des + 0.3, 'sentado', 0.35]] })
    // la manta respira con él y se cae cuando se despierta
    const hm = mix(128 + 9 * sin(t * 2.1), 26, k), wm = mix(500, 540, k); g.recorta(c => c.roundRect(xl - wm / 2, piso - hm, wm, hm + 8, [min(60, hm), min(60, hm), 8, 8]), () => { g.rect(xl - wm / 2, piso - hm, wm, 200, 0, '#8a4a38'); for (let i = 0; i < 8; i++) g.rect(xl - wm / 2 + 34 + i * 66, piso - hm, 14, 200, 0, '#a96a52') })
    V9.personaje(g, t < pre ? '…' : p.yo, t < pre ? 1250 : xm, piso, { s: t < pre ? 96 : 78, yo: true, visto: false, anda: t < pre ? [[0.25, xm]] : [], paso: 255, poses: t < pre ? 'parado' : [[pre, 'sentado', 0]] })
  })
}
