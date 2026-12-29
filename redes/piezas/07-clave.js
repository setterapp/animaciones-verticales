// 07 · La palabra clave que dispara un DM: el tramo entre el comentario y el primer privado. Conversaciones inventadas.
{ const { pieza, pr, res, mix, cl, rnd, alfa, tabla, caja, empuja, ahora, comentario, dm, pon, mide } = V9, { min, max, floor, sin, PI } = Math
  V9.familia('clave', 'La palabra clave que dispara un DM', 'Alguien comenta una palabra y el mensaje privado llega, o no llega')

  // ══ Ayudas de esta familia ══
  const LS = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, tx = (g, s, x, y, z, w, c, a = 'i', o) => g.txt(s, x, y, { s: z, w, f: 'i', ls: LS(z), c, a, ...o }), an = (s, z, w = 400) => mide(s, { s: z, w, f: 'i', ls: LS(z) })
  const entra = (s, A, z, w = 400) => min(z, z * A / an(s, z, w)) // achica la letra hasta que entre en A
  const lee = c => { const [nombre, texto, hace] = c.split('|'); return { nombre, texto, hace } }
  // en qué tramo de una lista de segundos está t
  const paso = (t, L) => { let i = 0; while (i + 1 < L.length && t >= L[i + 1]) i++; return i }
  // tarjeta de vidrio en el pecho, de x 66 a 1014
  const tarjeta = (g, y, h, o, fn) => { const b = caja(66, y, 948, h); pon(g, b, o, () => { g.rect(b.x0, y, b.w, h, 48, V9.tema(g).sup); g.recorta(c => c.roundRect(b.x0, y, b.w, h, 48), () => fn(b)) }, 'foco'); return b }
  // comentario pelado (sin «Responder» ni corazón) dentro de su tarjeta. y = borde de arriba
  const suelto = (g, c, y, o) => { const z = o.s, m = z * 0.6, f = { ...c, responder: false, corazon: false, an: 948 - 2 * m, ...o }, h = comentario(g, c.texto, 0, 0, { ...f, t0: undefined, tf: undefined, solo: true }).h; comentario(g, c.texto, 66 + m, y + m, { ...f, piel: true }); return caja(66, y, 948, h + 2 * m) }
  // pantalla de la app sobre el fondo de la paleta
  const VENT = caja(60, 150, 960, 1620), ventana = (g, fondo, fn, b = VENT) => g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, 56), () => { g.rect(b.x0, b.y0, b.w, b.h, 0, fondo); fn(b) })

  // ══ SOBRE EL PLANO ══
  pieza('r-clave-mal-escrita', 'clave', {
    sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'Cuatro personas escriben mal la palabra y el resaltado la encuentra igual', quien: ['Caro', 'Nico', 'Flor', 'Tomás'], a: ['*info', '*ifno', 'quiero *INFO porfa', 'la *imfo?'],
  }, (g, t, p) => {
    const tt = [0.2, 1.8, 3.1, 4.3], i = paso(t, tt)
    tarjeta(g, 1110, 360, { t0: 0.2, tf: 6.1 }, b => {
      V9.cara(g, p.quien[i], b.x0 + 98, 1208, 52); tx(g, p.quien[i], b.x0 + 174, 1208, 56, 600, '#ffffff')
      V9.titular(g, p.a[i], b.x0 + 50, 1362, { a: 'i', s: 130, w: 400, an: 850, sel: tt[i] + (i ? 0.4 : 0.7) })
    })
  })

  // el privado sube y le pega al comentario: el de arriba se mueve porque el de abajo lo empuja
  pieza('r-clave-antes', 'clave', {
    sobre: true, pal: 'vidrio-dm', hold: 5.6, que: 'El privado llega en el mismo segundo que el comentario y lo empuja hacia arriba', a: 'Rocío|quiero la guía', dueño: 'Leo', b: 'te la mando, es para vos?', hora: '*ahora',
  }, (g, t, p) => {
    const T = 0.95, c = lee(p.a), z = 62, ya = 1318, sube = ya + (1990 - ya) * (1 - res(t, T, 2.5, 0.84)), alto = 217, y = min(1180, (t < T ? 1990 : sube) - 14 - alto), tf = 5.1, sel = 2.35
    const b = suelto(g, c, y, { s: z, t0: 0.2, tf })
    const h = { a: 'i', s: 50, w: 400, sel }; pon(g, b, { t0: 0.2, tf }, () => V9.titular(g, p.hora, 66 + z * 3 + an(c.nombre, z * 0.8, 600) + 16, y + z * 0.6 + z * 0.44, h), 'foco')
    pon(g, caja(66, ya, 948, 194), { t0: T, tf, entra: 'vidrio' }, () => { V9.aviso(g, 540, ya + 97, { nombre: p.dueño, texto: p.b, hora: '', s: 54, an: 948 }); V9.titular(g, p.hora, 978, ya + 64, { ...h, a: 'd' }) })
  })

  pieza('r-clave-te-escribi', 'clave', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'En público dice «te mandé DM»; se abre el privado y está vacío', a: 'Leo|te mandé *DM 🙌|2 h', b: 'no hay mensajes', lead: 'Rocío',
  }, (g, t, p) => {
    const k = empuja(t, 1.6, 0.5), z = 66, tf = 5.5, y = mix(1180, 1086, k)
    const b = suelto(g, lee(p.a), y, { s: z, autor: true, t0: 0.2, tf, sel: 3.5 })
    if (k > 0) { const y1 = b.y1 + 14, h = 236; pon(g, caja(66, y1, 948, h), { tf }, () => g.recorta(c => c.roundRect(66, y1, 948, h * k, 48), () => {
      g.rect(66, y1, 948, h, 0, V9.tema(g).sup); V9.cara(g, p.lead, 142, y1 + 62, 38); tx(g, p.b, 204, y1 + 62, entra(p.b, 770, 60), 400, '#b9babd'); V9.campo(g, 540, y1 + 168, { s: 50, an: 900, escribe: 2.1, app: 'ig' }) })) }
  })

  // sale por un borde y entra por el otro: el mismo mensaje visto desde el otro teléfono
  pieza('r-clave-del-otro-lado', 'clave', {
    sobre: true, pal: 'vidrio-dm', hold: 5.8, que: 'La palabra sale por la derecha y vuelve a entrar por la izquierda: ahora la escribió el lead', vos: 'escribís vos', el: 'escribe el lead', a: 'quiero', lead: 'Nico',
  }, (g, t, p) => {
    const T = 2.95, V = T + 0.3, tf = 5.35, z = 100, y = 1196
    V9.sistema(g, t < V ? p.vos : p.el, 540, 1122, { app: 'wa', s: 62, tx: '#ffffff', t0: 0.2, tf, entra: 'foco' })
    const c = V9.campo(g, 540, 1490, { s: 54, an: 948, pasos: [p.a], escribe: 0.75, envia: true, t0: 0.2, tf })
    if (t < V) g.en(900 * pr(t, T, 0.3, 'in2'), 0, {}, () => dm(g, p.a, 1014, y, { s: z, yo: true, t0: c.envia + 0.2 }))
    else g.en(-900 * (1 - pr(t, V, 0.55, 'out5')), 0, {}, () => dm(g, p.a, 66, y, { s: z, cara: p.lead, tf }))
  })

  pieza('r-clave-envejecen', 'clave', {
    sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Al comentario le corre la edad por corte; la respuesta es una silueta que nunca se llena', a: 'Flor|mandame info', hace: ['5 min', '1 h', '2 días'],
  }, (g, t, p) => {
    const tt = [0, 1.9, 3.2], i = paso(t, tt), u = t - tt[i], c = lee(p.a)
    tarjeta(g, 1092, 412, { t0: 0.2, tf: 5.7 }, b => {
      comentario(g, c.texto, 108, 1132, { nombre: c.nombre, s: 74, an: 860, responder: false, corazon: false })
      g.rect(b.x0, 1316, b.w, 2, 0, 'rgba(255,255,255,0.14)')
      tx(g, p.hace[i], 108, 1410, min(124, 124 * 440 / an(p.hace[i], 124, 560)), 560, '#ffffff')
      // la silueta amaga a llenarse y se apaga, cada vez menos
      const k = [1, 0.62, 0.3][i], late = i < 2 ? sin(PI * pr(u, 0.45, 1, 'lin')) : 0
      g.en(0, 0, { o: k }, () => { g.rect(580, 1346, 392, 128, 64, `rgba(255,255,255,${0.08 + 0.13 * late})`, 'rgba(255,255,255,0.34)', 3); V9.barras(g, 626, 1380, 300, [0.95, 0.55], 22, `rgba(255,255,255,${0.13 + 0.2 * late})`) })
    })
  })

  pieza('r-clave-corrector', 'clave', {
    sobre: true, pal: 'vidrio-dm', hold: 6.9, que: 'El teclado corrige la palabra dos veces; la manda como quedó y le contestan igual', a: 'setter', b: 'soltero', c: ', perdón', d: 'jaja, te entendí',
  }, (g, t, p) => {
    const e = (s, t0, vel) => V9.tecleo([s], t - t0, { vel, duda: false }).s, R1 = 1.35, R2 = 2.95, E = 4.25, tf = 6.45, z = g.cabe(p.b + p.c, 820, 106, 400), nb = p.b.length
    if (t < E + 0.4) {
      const s = t < R1 ? e(p.a, 0.4, 1.2) : t < 1.85 ? p.b : t < 2.2 ? p.b.slice(0, max(0, nb - floor((t - 1.85) / 0.045))) : t < R2 ? e(p.a, 2.2, 1.6) : p.b + e(p.c, 3.35, 1.5), X = 122, y = 1390
      const R = t < 2 ? R1 : R2, u = t - R
      // lo que propone el teclado, encima de la palabra
      if (u > -0.36 && u < 0) pon(g, caja(X - 30, 1164, 400, 112), { t0: R - 0.36, d: 0.1 }, () => { const w = an(p.b, 66); g.rect(X - 30, 1164, w + 142, 112, 36, 'rgba(37,38,40,0.92)'); tx(g, p.b, X + 4, 1220, 66, 400, '#ffffff'); V9.icono(g, 'cruz', X + w + 62, 1220, 50, '#a5a5a2', { lw: 2.2 }) }, 'foco')
      tarjeta(g, y - 98, 196, { t0: 0.15, tf: E }, () => {
        if (u >= 0 && u < 0.55) g.rect(X - 8, y - z * 0.6, an(p.b, z) + 16, z * 1.2, 10, alfa('#3d8bff', 0.62 * (1 - pr(u, 0.28, 0.27, 'lin'))))
        tx(g, s, X, y, z, 400, '#ffffff'); if ((t % 1) < 0.62 || t > 0.4 && t < 4) g.rect(X + an(s, z) + 5, y - z * 0.58, 7, z * 1.16, 3, '#6aa8ff') })
    }
    dm(g, p.b + p.c, 1014, 1112, { yo: true, s: 82, t0: E + 0.12, tf }); dm(g, p.d, 66, 1318, { s: 82, t0: 5.1, tf })
  })

  pieza('r-clave-solo-ojos', 'clave', {
    sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'Comentan solo un emoji: duda, vuelve a escribir y pregunta en vez de mandar el link', lead: 'Nico', a: '👀', b: 'querés la info|o estabas|mirando?',
  }, (g, t, p) => {
    const tf = 5.95, B = caja(66, 1096, 350, 384)
    pon(g, B, { t0: 0.2, tf }, () => { g.rect(B.x0, B.y0, B.w, B.h, 48, V9.tema(g).sup); V9.cara(g, p.lead, 140, 1168, 40); tx(g, p.lead, 196, 1168, 52, 600, '#ffffff'); g.txt(p.a, B.x, 1344, { s: 216, f: 'i', w: 400, ls: 0 }) }, 'foco')
    const q = { yo: true, s: 68, v: 'b' }
    V9.puntos(g, 1014, 1480, { ...q, t0: 1.25, tf: 2.3, sale: 'funde' }); V9.puntos(g, 1014, 1480, { ...q, t0: 2.75, tf: 3.35, sale: 'corte' })
    dm(g, p.b, 1014, 1480, { ...q, an: 580, t0: 3.35, entra: 'nace', py: 1, tf })
  })

  // ══ VENTANA ══
  pieza('r-clave-escondida', 'clave', {
    pal: 'negro', hold: 6.4, que: 'La palabra que había que comentar estaba en el último renglón, detrás de «más»', nombre: 'Leo', corto: 'comentá, para…', mas: 'más',
    largo: ['comentá, para venir', '(traé toalla, agua', 'y ganas, porque es', 'a las 7 en punto)', 'la palabra', '*CLASE'],
  }, (g, t, p) => {
    // el texto crece hacia arriba y el último renglón es el último en asomarse
    const T = 1.6, S = 4, z = entra(p.corto + ' ' + p.mas, 760, 82), H = 108, n = p.largo.length, X = 112, base = 1650, k = pr(t, T, 0.9, 'sua'), ap = 1 - 0.62 * pr(t, S, 0.3, 'lin')
    V9.reel(g, 540, 960, { w: 960, h: 1660, fondo: 'persona', quien: p.nombre, luz: 0.9 }, b => {
      g.rect(b.x0, b.y0, b.w, b.h, 0, alfa('#000000', 0.12 + 0.44 * k))
      const top = base - H * mix(1, n, k)
      V9.cara(g, p.nombre, X + 50, top - 84, 50); tx(g, p.nombre, X + 122, top - 84, 64, 600, '#ffffff')
      g.recorta(c => c.rect(X - 20, top - 10, 800, base - top + 24), () => { if (k <= 0) { tx(g, p.corto, X, base - H / 2, z, 400, '#ffffff'); tx(g, p.mas, X + an(p.corto, z) + 20, base - H / 2, z, 400, '#b4b8bc') } else p.largo.forEach((s, i) => { const u = i === n - 1; g.en(0, 0, { o: u ? 1 : ap }, () => V9.titular(g, s, X, top + (i + 0.5) * H, { a: 'i', s: z, an: 770, w: u ? 600 : 400, sel: u ? S : undefined })) }) })
    })
    V9.dedo(g, [[0.95, [760, 1400]], [T - 0.1, [X + an(p.corto, z) + 88, base - H / 2 + 8]]], { toca: T - 0.05, tf: T + 0.25 })
  })

  pieza('r-clave-coro', 'clave', {
    pal: 'crema', hold: 6.4, que: 'La lista repite la misma palabra y se clava en la única persona que escribió otra cosa', titulo: 'Comentarios',
    coro: ['Caro|clase', 'Tomás|clase!', 'Vera|CLASE', 'Nico|clase', 'Mili|clase 🙌', 'Pablo|clase', 'Sol|clase porfa', 'Dani|Clase'], otra: 'Graciela|tengo 52 años, *puedo *igual?',
  }, (g, t, p) => {
    const z = 86, H = 262, N = 19, q = V9.tema(g), T = 3.3, y = tabla(t, [[0.3, 0], [0.9, 0.3], [1.6, 3.2], [2.3, 10], [2.8, 15.6], [3.08, 18.1], [T, 18.62], [3.6, 18.6]]) / 18.6, ap = pr(t, T, 0.35, 'lin'), hO = 370
    ventana(g, q.sup, b => {
      const y0 = b.y0 + 240, meta = N * H - (960 - hO / 2 - y0)
      for (let i = 0; i < N + 5; i++) { const Y = y0 + i * H + (i > N ? hO - H : 0) - meta * y, es = i === N; if (Y > b.y1 || Y < b.y0 - 300) continue; const c = lee(es ? p.otra : p.coro[(i * 3 + (i > N ? 1 : 0)) % p.coro.length]); g.en(0, 0, { o: es ? 1 : 1 - 0.72 * ap }, () => comentario(g, c.texto, 112, Y, { nombre: c.nombre, s: z, an: 850, responder: false, corazon: false, sel: es ? 3.95 : undefined })) }
      g.rect(b.x0, b.y0, b.w, 176, 0, q.sup); g.rect(490, b.y0 + 26, 100, 9, 5, alfa(q.tx, 0.26)); tx(g, p.titulo, 540, b.y0 + 106, 66, 700, q.tx, 'c')
    })
  })

  pieza('r-clave-viejo', 'clave', {
    pal: 'negro-oscuro', hold: 6.8, que: 'Baja por la grilla hasta una publicación de hace meses: acaba de entrar un comentario y ya lo están atendiendo', meses: ['noviembre', 'agosto', 'mayo', 'marzo'], a: 'Flor|clase!|ahora', b: 'Leo|ahí te escribo|ahora', guia: 'Agregá un comentario…',
  }, (g, t, p) => {
    const A = 316, B = 395, S = 6, L = ['gimnasio', 'persona', 'cafe', 'calle', 'cocina', 'escritorio', 'persona', 'atardecer', 'gimnasio', 'cuarto', 'calle'], F = 10, T = 3.15, q = V9.tema(g), top = VENT.y0
    const y = tabla(t, [[0.5, 0], [0.8, 620], [1.15, 1150], [1.5, 1290], [1.62, 1290], [1.92, 2000], [2.3, 2980], [2.75, 3440], [2.95, 3470]]), k = pr(t, T, 0.55, 'inout'), im = floor(min(3, y / 1100 + 0.15))
    ventana(g, '#0b0f14', b => {
      const lug = (f, c) => f === F && c === 1 ? 'atardecer' : L[(f * 3 + c * 2 + (f % 2)) % L.length], pos = (f, c) => [b.x0 + c * (A + S), top + f * (B + S) - y]
      for (let f = 0; f < 14; f++) { const [, Y] = pos(f, 0); if (Y > b.y1 || Y < top - B) continue; for (let c = 0; c < 3; c++) if (k < 1 && !(f === F && c === 1 && k > 0)) V9.foto(g, lug(f, c), pos(f, c)[0], Y, A, B, { quien: 'Leo', luz: 0.92 - 0.7 * k }) }
      const [X, Y] = pos(F, 1)
      if (k > 0) { g.rect(b.x0, top, b.w, b.h, 0, alfa('#0b0f14', k)); V9.foto(g, lug(F, 1), mix(X, b.x0, k), mix(Y, top, k), mix(A, b.w, k), mix(B, 860, k), { luz: 0.92 }) }
      const m = p.meses[im], w = an(m, 92, 600) + 110; g.rect(540 - w / 2, 262, w, 156, 78, 'rgba(16,18,20,0.86)'); tx(g, m, 540, 340, 92, 600, '#ffffff', 'c')
      if (k >= 1) { [[p.a, 1070, 112, T + 0.75], [p.b, 1320, 200, T + 1.75]].forEach(([s, yy, x, t0], i) => { const c = lee(s); comentario(g, c.texto, x, yy, { ...c, s: 92, an: 970 - x, autor: i > 0, responder: false, corazon: false, t0, entra: 'seca' }) }); V9.campo(g, 540, 1676, { s: 54, an: 860, guia: p.guia, cursor: false }) }
    })
    V9.dedo(g, [[0.5, [850, 1420]], [0.84, [850, 800]]], { tf: 0.86 }); V9.dedo(g, [[1.62, [840, 1450]], [1.96, [840, 740]], [T - 0.15, [540, top + F * (B + S) - 3470 + B / 2]]], { toca: T - 0.05, tf: T + 0.12 })
  })

  pieza('r-clave-en-el-medio', 'clave', {
    pal: 'azul', hold: 7, que: 'El lead contesta algo que no estaba en los botones; los botones se quedan y no pasa nada', nombre: 'Leo', a: 'hola! elegí una opción', ops: ['quiero empezar ya', 'por ahora miro'], b: 'depende, tengo dos nenes',
  }, (g, t, p) => {
    const q = V9.tema(g), z = 76, y1 = 668, bt = i => caja(112, y1 + i * 172, 790, 150), k = pr(t, 0.15, 0.4, 'out5')
    ventana(g, q.sup, () => {
      V9.cabecera(g, p.nombre, 252, { x: 100, s: 66 })
      dm(g, p.a, 112, 420, { s: z, an: 860, t0: 0.15 })
      const c = V9.campo(g, 540, 1664, { s: 56, an: 868, pasos: [p.b], escribe: 2.7, vel: 2, duda: false, envia: true })
      // los botones del mensaje automático: se hunden apenas cuando el dedo les pasa por arriba, y nada más
      p.ops.forEach((s, i) => { const b = bt(i), e = i ? pr(t, 1.65, 0.15) - pr(t, 2.15, 0.2) : pr(t, 1, 0.15) - pr(t, 1.5, 0.2); g.en(b.x, b.y + 90 * (1 - k), { s: 1 - 0.02 * e, o: k }, () => { g.rect(-b.w / 2, -b.h / 2, b.w, b.h, 46, V9.col('#ffffff', '#dfe3ff', e), '#c9ced6', 3); tx(g, s, 0, 0, entra(s, b.w - 80, 68, 600), 600, q.ac, 'c') }) })
      dm(g, p.b, 968, 1080, { s: z, an: 690, yo: true,t0: c.envia + 0.22 })
      V9.dedo(g, [[1, [700, bt(0).y + 14]], [1.65, [660, bt(1).y + 14]], [2.45, [420, 1670]]], { toca: 2.5, tf: 2.7 }); V9.dedo(g, [[c.envia - 0.12, [900, 1668]]], { toca: c.envia, tf: c.envia + 0.25 })
    })
  })

  // ══ MESA DE LUZ ══
  pieza('r-clave-pasillo', 'clave', {
    pal: 'noche-dm', hold: 7, que: 'Comentó y dejó el teléfono en la mesa; la luz del pasillo se apaga, vuelve al otro día y recién ahí suena', noche: 'comenté|hace un rato', dia: 'al otro día', a: 'hola! querías info?', b: 'info de qué?',
  }, (g, t, p) => {
    const D = 2.9, S = 3.75, dia = t >= D, P = g.P, luz = V9.prende(t, S); if (dia) g.P = V9.PAL['amanecer-dm']
    // la única luz es la del pasillo por la puerta entreabierta; el teléfono, de canto sobre la mesa
    V9.cuarto(g, { motivo: 'liso', mesa: 1560 }); const pas = dia ? pr(t, D, 0.1, 'lin') : t < 1.75 ? 1 : 0
    if (pas) { const sp = g.sprite('pasillo' + dia, 300, 1560, c => { c.filter = `blur(${8 * g.k}px)`; c.fillStyle = dia ? '#f6f8f8' : '#d8c08c'; c.fillRect(100, -60, 92, 1700) }); g.pega(sp, 816, 0, pas) }
    const vib = t > S && t < S + 0.55 ? 3 * sin(t * 170) : 0, m = caja(96 + vib, 1532, 380, 26); V9.resplandor(g, m, luz, { alcance: 420, fuerza: 0.7, c: '#ffffff' }); g.rect(m.x0, m.y0, m.w, m.h, 13, dia ? '#22272b' : '#2c3539'); if (luz) g.rect(m.x0 + 12, m.y0, m.w - 24, 7, 3, '#ffffff')
    if (dia) { V9.titular(g, p.dia, 72, 400, { a: 'i', s: 168 }); const b = dm(g, p.a, 64, 760, { s: 100, an: 900, t0: S, c: '#ffffff' }); dm(g, p.b, 1016, b.y1 + 56, { s: 100, yo: true, t0: 5.2 }) }
    else V9.titular(g, p.noche, 72, 460, { a: 'i', s: 146, an: 790, o: t < 1.75 ? 1 : 0.22 })
    g.P = P
  })

  // la luz de un auto entra por la ventana y cruza la pared: solo ahí se lee la palabra entera
  pieza('r-clave-pared', 'clave', {
    pal: 'noche-dm', hold: 7, que: 'Una palabra enorme en la pared; tres autos la barren con las luces y nadie la contesta', a: 'quiero', horas: ['1:10', '2:45', '5:20'],
  }, (g, t, p) => {
    const L = [[0.1, 1.9], [2.45, 1.5], [4.4, 2.3]], i = paso(t, [0, 2.2, 4.2]), v = pr(t, ...L[i], 'lin'), u = v * (0.7 + 0.3 * v), X = mix(-620, 1700, u), z = g.cabe(p.a, 960, 372, 560)
    g.fondo('#060908')
    const sp = g.sprite('auto', 1100, 1300, c => { c.filter = `blur(${16 * g.k}px)`; c.fillStyle = '#3b4c47'; for (const [x, y] of [[190, 170], [560, 230], [190, 660], [560, 720]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 320, y + 52); c.lineTo(x + 320, y + 482); c.lineTo(x, y + 430); c.fill() } })
    if (u > 0 && u < 1) g.en(X, 980, { sx: mix(0.7, 1.3, u) }, () => g.pega(sp, -550, -650))
    const d = g.c.createLinearGradient(X - 520, 0, X + 520, 0), osc = '#1b2623'; [[0, osc], [0.24, '#a9b8b2'], [0.36, '#f2f7f4'], [0.64, '#f2f7f4'], [0.76, '#a9b8b2'], [1, osc]].forEach(v => d.addColorStop(...v))
    V9.titular(g, p.a, 540, 980, { s: z, c: d }); V9.hora(g, p.horas[i], 540, 380, { s: 170, c: '#5d6d67' }); V9.grano(g, 0, 0, 1080, 1920, 0.05)
  })

  pieza('r-clave-mismo-minuto', 'clave', {
    pal: 'noche-dm', hold: 6.6, que: 'Dos horas idénticas: la de abajo se enciende cuando el privado alumbra el cuarto', uno: 'comentó', dos: 'le escribieron', hora: '01:26', a: 'hola! te la paso',
  }, (g, t, p) => {
    const T = 2.3, k = V9.prende(t, T), P = g.P, c = V9.col('#1a2226', P.tx, k), y = 1310, o = { s: 104, tema: 'claro', c: '#ffffff' }
    V9.cuarto(g, { motivo: 'liso' }); V9.resplandor(g, dm(g, p.a, 540, y, { ...o, a: 'c', solo: true }), k, { alcance: 860, fuerza: 0.5 })
    if (t > 0.25) { V9.titular(g, p.uno, 540, 270, { s: 88, w: 500, c: P.mu }); V9.hora(g, p.hora, 540, 480, { s: 372 }) }
    V9.titular(g, p.dos, 540, 790, { s: 88, w: 500, c: V9.col('#1a2226', P.mu, k) }); V9.hora(g, p.hora, 540, 1000, { s: 372, c })
    dm(g, p.a, 540, y, { ...o, a: 'c', t0: T, entra: 'corte' })
  })

  // ══ BORRADOR ══ la palabra no se mueve nunca: el pedido crece y se desarma alrededor
  pieza('r-clave-timida', 'clave', {
    pal: 'campo-dm', hold: 7, que: 'Le suma pedidos adelante y atrás a la palabra, los saca en orden contrario y manda la palabra sola', antes: 'hola, la', a: 'guía', despues: ['porfa,', 'si se puede'],
  }, (g, t, p) => {
    const q = V9.tema(g), z = min(176, g.cabe([p.antes, p.a, ...p.despues].reduce((a, b) => an(a, 176) > an(b, 176) ? a : b), 860, 176, 400)), H = z * 1.3, y = 900, E = 6
    // [texto, renglón, se escribe, se borra]
    const L = [[p.a, 0, 0.3, 99], [p.antes, -1, 1.15, 5.15], [p.despues[0], 1, 2.15, 4.85], [p.despues[1], 2, 2.85, 4.3]]
    let arr = 0, aba = 0, cur = [540, y, 0]; const R = L.map(([s, r, a, b]) => { const v = V9.tecleo([s], t - a, { vel: r ? 1.45 : 1.2, duda: false }), n = max(0, s.length - floor(max(0, t - b) / 0.042)), x = s.slice(0, min(v.s.length, n)), k = pr(t, a - 0.12, 0.26, 'sua') * (1 - pr(t, b + s.length * 0.042, 0.24, 'sua')); if (r < 0) arr = k; if (r > 0) aba += k; return { x, r, s, k, u: v.u, on: t >= a && x.length && (t < b || n > 0) } })
    const act = t < 1.15 ? R[0] : t < 2.15 ? R[1] : t < 2.85 ? R[2] : t < 4.3 + p.despues[1].length * 0.042 ? R[3] : t < 4.85 + p.despues[0].length * 0.042 ? R[2] : t < 5.15 + p.antes.length * 0.042 ? R[1] : R[0]
    if (t < E) g.rect(50, y - H * (0.78 + arr), 980, H * (1.56 + arr + aba), 110, q.campo)
    else dm(g, p.a, 540, y, { a: 'c', v: 'c', s: z, yo: true })
    if (t < E) R.forEach(e => { if (!e.x) return; const w = an(e.s, z), x0 = 540 - w / 2, yy = y + e.r * H; tx(g, e.x, x0, yy, z, 400, q.tx); if (e === act) cur = [x0 + an(e.x, z), yy] })
    if (t < E && (t % 1 < 0.6 || t > 0.3 && t < 4)) g.rect((act.x ? cur[0] : 540 - an(act.s, z) / 2) + 6, (act.x ? cur[1] : y + act.r * H) - z * 0.6, 12, z * 1.2, 6, q.cur)
  })

  // ══ MONTÓN ══
  // los comentarios corren como renglones de texto y dejan libre la forma de la letra
  pieza('r-clave-letras-info', 'clave', {
    pal: 'azul', hold: 6.4, que: 'Cuatro tandas de comentarios se acomodan alrededor de cuatro letras; se van y las letras quedan', letras: ['I', 'N', 'F', 'O'], coment: ['info', 'yo!', 'info porfa', 'quiero'], quien: ['Caro', 'Nico', 'Vera', 'Tomás', 'Flor', 'Pablo', 'Sol'],
  }, (g, t, p) => {
    const Z = 660, C = 4.0, pos = i => [i % 2 ? 770 : 280, i < 2 ? 520 : 1330], est = { s: Z, w: 800, f: 'i', ls: 0 }, FI = 64, PA = 72
    const M = g.memo('letras' + p.letras.join(), () => {
      const k = 0.25, h = V9.hoja(1080 * k, 1920 * k), c = h.getContext('2d', { willReadFrequently: true }), c0 = g.c; c.scale(k, k); g.c = c; p.letras.forEach((l, i) => g.txt(l, ...pos(i), { ...est, c: '#fff' })); g.c = c0
      const d = c.getImageData(0, 0, 270, 480).data, lleno = (x, y) => x >= 0 && x < 1080 && y >= 0 && y < 1920 && d[(floor(y * k) * 270 + floor(x * k)) * 4 + 3] > 90, F = []
      for (let f = 0; f * PA < 1960; f++) { const y = f * PA - 20; let x0 = -60 - 90 * rnd(f, 5); const fila = (a, b) => { while (b - a > 62) { let w = [250, 150, 196, 64, 176][floor(rnd(F.length, 7) * 5)]; if (b - a - w < 74) w = b - a; if (w > 330) w = w / 2 - 4; F.push({ x: a, y, w: w, q: F.length, c: a + w / 2 < 540 ? (y < 925 ? 0 : 2) : (y < 925 ? 1 : 3) }); a += w + 8 } }
        for (let x = x0; x <= 1150; x += 6) if (x >= 1144 || [0.12, 0.5, 0.88].some(e => lleno(x, y + FI * e))) { if (x - 12 - x0 > 40) fila(x0, x - 12); while (x < 1144 && [0.12, 0.5, 0.88].some(e => lleno(x, y + FI * e))) x += 6; x0 = x + 12 } }
      return F })
    const cae = (t - C) / 0.8
    if (cae > -0.02) p.letras.forEach((l, i) => g.txt(l, ...pos(i), { ...est, c: g.P.tx, o: cl((t - C + 0.02) / 0.16) }))
    for (const e of M) { const u = t - (0.15 + e.c * 0.78 + 0.62 * rnd(e.q, 2)); if (u < 0) continue; let y = e.y; if (cae > 0) { y += 2300 * max(0, cae - 0.16 * rnd(e.q, 9)) ** 2.67; if (y > 1980) continue }
      const s = tabla(u, [[0, 0.5], [0.1, 1.06], [0.18, 1]]), z = 42; g.en(e.x + e.w / 2, y + FI / 2, { s, r: cae > 0 ? (rnd(e.q, 4) - 0.5) * 0.5 * cae : 0 }, () => { const w = e.w, cs = p.coment.filter(c => an(c, z, 500) < w - 78); g.rect(-w / 2, -FI / 2, w, FI, 32, '#ffffff'); if (w >= 62) V9.cara(g, p.quien[e.q % p.quien.length], -w / 2 + 32, 0, 26); if (cs.length) tx(g, cs[(e.q * 5) % cs.length], -w / 2 + 68, 0, z, 500, '#0b1014'); else if (w > 110) g.rect(-w / 2 + 70, -9, w - 98, 18, 9, '#d5d9e6') }) }
  })

  // la pila baja un lugar cada vez que sale el de abajo
  pieza('r-clave-sale-de-a-uno', 'clave', {
    pal: 'gris', hold: 6.1, que: 'De abajo de la pila sale un comentario por vez con su mensaje enganchado, cada vez más rápido', a: 'yo quiero', b: 'te cuento', quien: ['Caro', 'Nico', 'Vera', 'Tomás', 'Flor', 'Pablo', 'Sol'],
  }, (g, t, p) => {
    const z = 118, PA = 280, n = 7, piso = 1880, d = [1.6, 1.05, 0.72, 0.5, 0.38, 0.32, 0.32]; let T = 0.7, baja = 0
    const S = d.map(q => { const a = T; T += q; return [a, q] }), B = dm(g, p.b, 0, 0, { s: z, yo: true, solo: true }).w
    S.forEach(([a, q]) => { baja += pr(t, a + q * 0.8, min(0.28, q * 0.6), 'in2') })
    for (let i = n - 1; i >= 0; i--) { const [a, q] = S[i], u = (t - a) / q, y = piso - (i + 1) * PA + min(i, baja) * PA, x = 120 + 110 * (rnd(i, 3) - 0.5); if (u > 1.05 || y < -PA) continue
      // el mensaje entra por la izquierda, lo toca, lo corre medio lugar y se lo lleva
      const f = pr(u, 0, 0.2, 'in2'), s = tabla(u, [[0.2, 0], [0.36, B * 0.86], [0.44, B], [0.62, B + 14], [0.8, B + 420], [1, B + 1500]])
      if (u > 0) dm(g, p.b, mix(-60, x - 18, f) + s, y, { s: z, yo: true })
      dm(g, p.a, x + s, y, { s: z, cara: p.quien[i], an: 1000, c: '#ffffff' }) }
  })

  pieza('r-clave-falta-una', 'clave', {
    pal: 'verde-hondo', hold: 6.4, que: 'La misma pregunta tapa todo; las contestadas se van y queda la que estaba abajo desde el principio', a: 'me lo pasás?', b: 'esta quedó|*abajo',
  }, (g, t, p) => {
    const o = { a: 'c', v: 'c', tema: 'claro' }, Y = 1140
    if (t > 3.9) V9.titular(g, p.b, 540, 470, { s: 196, t0: 3.9, sel: 4.45 })
    g.en(560, Y, { r: -0.19 }, () => V9.wa(g, p.a, 0, 0, { ...o, s: 112 }))
    // las que tapan a la de abajo son las últimas en irse
    const L = g.memo('falta', () => { const F = []; for (let f = 0; f < 13; f++) for (let c = 0; c < 3; c++) { const i = f * 3 + c, x = 130 + c * 420 + (f % 2) * -110 + 40 * (rnd(i, 1) - 0.5), y = 60 + f * 152; F.push({ x, y, r: (rnd(i, 2) - 0.5) * 0.13, i, s: 84 + 16 * rnd(i, 6), d: Math.hypot((x - 560) * 0.7, y - Y) + 420 * rnd(i, 3) }) } return F.sort((a, b) => b.d - a.d).map((e, j, A) => ({ ...e, sale: 1.45 + 1.9 * (j / A.length) ** 0.72 })).sort((a, b) => rnd(a.i, 8) - rnd(b.i, 8)) })
    for (const e of L) { const u = t - 0.3 - 0.34 * rnd(e.i, 4), v = cl((t - e.sale) / 0.2); if (u < 0 || v >= 1) continue; g.en(e.x, e.y, { r: e.r, s: tabla(u, [[0, 0.6], [0.1, 1.05], [0.17, 1]]) * mix(1, 0.35, v), o: cl(u / 0.08) * (1 - v) }, () => V9.wa(g, p.a, 0, 0, { ...o, s: e.s, c: ['#ffffff', '#dfe9e2', '#c9d8ce'][floor(rnd(e.i, 11) * 3)] })) }
  })

  // ══ REPARTO ══
  pieza('r-clave-timbre', 'clave', {
    pal: 'escena', hold: 6.8, que: 'La palabra toca el timbre, le dan un papel con botones y le cierran antes de que hable', a: 'RUTINA', papel: 'elegí', ops: ['1', '2', '3'], b: 'yo quería preguntar',
  }, (g, t, p) => {
    const piso = 1500, X = 812, A = 2.1, C = 3.25, abre = pr(t, A, 0.4, 'sua') * (1 - pr(t, C, 0.13, 'in2')), tem = t > C + 0.13 ? 7 * sin((t - C) * 60) * Math.exp(-(t - C - 0.13) * 11) : 0, habla = t >= 4.35
    V9.piso(g, piso)
    g.en(tem, 0, {}, () => V9.puerta(g, X, piso, { w: 430, h: 1210, abre, bisagra: 'd' }))
    const toc = t > 1.42 && t < 1.72, by = 1080; g.rect(490, by - 62, 72, 124, 22, '#8a8371'); g.circ(526, by, toc ? 19 : 23, toc ? '#f4e3b8' : '#efe9dc')
    for (const r of [0, 0.16]) { const k = pr(t, 1.45 + r, 0.6, 'out2'); if (k > 0 && k < 1) g.circ(526, by, 40 + 90 * k, null, alfa('#8a8371', 1 - k), 8) }
    // el papel sale por el hueco y queda apoyado contra la puerta cerrada
    if (t > A + 0.35) { const k = pr(t, A + 0.35, 0.45, 'out5'), w = 330, h = 470; g.en(mix(X + 20, X - 14, k) + tem, mix(1240, 1262, k), { r: mix(0.05, -0.05, k), s: mix(0.72, 1, k) }, () => { g.rect(-w / 2 + 8, -h / 2 + 12, w, h, 12, 'rgba(0,0,0,0.14)'); g.rect(-w / 2, -h / 2, w, h, 12, '#ffffff'); tx(g, p.papel, 0, -h / 2 + 62, entra(p.papel, w - 50, 72, 600), 600, '#17150f', 'c'); p.ops.forEach((s, i) => { g.rect(-w / 2 + 34, -h / 2 + 122 + i * 110, w - 68, 92, 26, null, '#b9b19d', 4); tx(g, s, 0, -h / 2 + 169 + i * 110, 62, 600, '#17150f', 'c') }) }) }
    V9.personaje(g, habla ? p.b : p.a, -320, piso, { s: habla ? 92 : 112, an: 560, anda: [[0.15, 296], [C + 0.05, 286]], paso: 560, golpe: t < 2.4 ? [1.4, 1] : [C + 0.12, -1], poses: [[0, 'parado'], [2.35, 'estirado', 0.2], [3.3, 'parado', 0], [5.2, 'flojo', 0.5]] })
  })

  pieza('r-clave-numerito', 'clave', {
    pal: 'escena-dm', hold: 7, que: 'Llaman por número: el 3 pasa, el 4 se durmió y el 5 ya se fue por la puerta de atrás', cartel: 'turno', n: ['3', '4', '5'], quien: ['el 3', 'el 4', 'el 5'], b: 'dejá,|ya fue',
  }, (g, t, p) => {
    const piso = 1470, tt = [0.8, 2.2, 5.5], i = t < tt[0] ? -1 : paso(t, tt), o = { s: 88, c: '#ffffff' }, S = 3.2, sale = 4.55, px = 856
    V9.piso(g, piso)
    g.rect(270, 230, 540, 400, 40, '#17191c'); tx(g, p.cartel, 540, 312, 76, 500, '#8d959b', 'c'); if (i >= 0) { const u = t - tt[i]; if (!(u < 0.5 && u % 0.25 > 0.15)) tx(g, p.n[i], 540, 484, 260, 600, '#ffffff', 'c') }
    const cinco = (x, anda) => V9.personaje(g, t >= S - 0.35 ? p.b : p.quien[2], x, piso, { ...o, ...(t >= S - 0.35 ? { s: 82 } : {}), an: 420, anda, paso: 560, poses: [[0, 'parado'], [2.2, 'flojo', 0.5], [S - 0.35, 'parado', 0]] })
    V9.puerta(g, px, piso, { w: 400, h: 720, bisagra: 'd', luz: '#f0d9a6', abre: pr(t, S - 0.15, 0.4, 'sua') * (1 - pr(t, 5.15, 0.25, 'in2')), dentro: () => { if (t >= sale) cinco(px, [[sale, 1300]]) } })
    if (t < sale) cinco(px, [])
    const b = V9.banco(g, 320, piso, { w: 600, h: 180 })
    V9.personaje(g, p.quien[1], 466, b.asiento, { ...o, poses: [[0, 'sentado'], [1.7, 'dormido', 0.6]] })
    if (t < 1.35) V9.personaje(g, p.quien[0], 172, b.asiento, { ...o, poses: [[0, 'sentado'], [1.12, 'estirado', 0.15]] }); else V9.personaje(g, p.quien[0], 172, piso, { ...o, anda: [[1.45, -260]], paso: 560 })
  })
}
