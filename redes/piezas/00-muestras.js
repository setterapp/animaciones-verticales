// Las seis piezas de muestra: una por modo (Vidrio, Mesa de luz, Borrador, Ventana, Montón, Reparto). Conversaciones inventadas.
{ const { pieza, pr, mix, familia } = V9
  familia('muestras', 'Muestras', 'Seis piezas que marcan el rango del estilo: una por modo')

  // VIDRIO. Un solo aviso clavado en el pecho: cambia quién escribe, el resto no se mueve.
  pieza('r-muestra-1', 'muestras', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Un aviso en el pecho que cambia de remitente mientras hablás',
    avisos: ['Caro|hola, info|23:47', 'Nico|hola?|23:52', 'Vera|sigue disponible?|0:10', 'Caro|bueno, dejá|8:15'],
  }, (g, t, p) => {
    const tt = [0.25, 1.45, 2.4, 3.65], L = p.avisos.map(s => { const [nombre, texto, hora] = s.split('|'); return { nombre, texto, hora } })
    V9.aviso(g, 540, 1300, { ...L[0], s: 62, an: 960, t0: tt[0], cambia: L.slice(1).map((e, i) => [tt[i + 1], e]), pila: [[0, 0], [tt[1], 1], [tt[2], 2]], tf: 5.6 })
  })

  // MESA DE LUZ. Mismo encuadre de principio a fin: la espera la actúa la hora.
  pieza('r-muestra-2', 'muestras', {
    pal: 'noche', hold: 8, que: 'Escribe a las 23:47, le contestan 11:05',
    noche: '23:47', dia: '11:05', lead: 'hola, info', yo: 'hola! contame', remate: 'ya lo resolví',
  }, (g, t, p) => {
    const dia = t >= 4.5, P = g.P, z = 100
    if (dia) g.P = V9.PAL.amanecer
    // el mensaje encandila, espera y se apaga solo: nadie lo miró
    const luz = V9.prende(t, 1.5) * (1 - pr(t, 3.1, 0.5, 'sua')), o = { s: z, hora: p.noche, t0: 1.5, entra: 'corte', tema: 'claro' }, a = V9.wa(g, p.lead, 60, 980, { ...o, solo: true })
    V9.cuarto(g, { luz: dia ? 1 : 0.3 })
    if (!dia) V9.resplandor(g, a, luz, { alcance: 760, fuerza: 0.4 })
    if (t >= 0.3) V9.hora(g, dia ? p.dia : p.noche, 540, 470, { s: 372 })
    V9.wa(g, p.lead, 60, 980, { ...o, o: dia ? 1 : mix(0.12, 1, luz) })
    const b = V9.wa(g, p.yo, 1020, a.y1 + 48, { s: z, an: 960, yo: true, hora: p.dia, t0: 5.1, visto: [5.2, 5.45, 6.05] })
    V9.wa(g, p.remate, 60, b.y1 + 48, { s: z, t0: 6.5 })
    g.P = P
  })

  // BORRADOR. Macro del campo: lo que se escribe, se borra y lo que sale.
  pieza('r-muestra-3', 'muestras', {
    pal: 'campo', hold: 7.8, que: 'Escribe un mensaje, lo borra y manda otro más corto', a: 'te queda alguna duda?', b: 'cómo venís?', hora: '18:20',
  }, (g, t, p) => {
    V9.renglon(g, 1060, { s: 190, sb: 124, escribe: 0.3, vel: 1.45, pasos: [p.a, 0.9, '<', 0.75, p.b], envia: true, hora: p.hora })
  })

  // VENTANA. Una historia sobre negro: la cajita se contesta, la mano la corre y las pegatinas entran cada una a su manera.
  pieza('r-muestra-4', 'muestras', {
    pal: 'negro', hold: 7, que: 'Cajita de preguntas de un domingo: revisar los chats', pregunta: '¿qué hacés|los domingos?', respuesta: 'reviso los chats', lugar: 'domingo', hora: '18:02', emoji: '👀',
  }, (g, t, p) => {
    V9.historia(g, 540, 960, { w: 960, h: 1660, fondo: 'atardecer', luz: 1, n: 3, i: 1, va: 9 }, b => {
      V9.pegatina(g, 'lugar', p.lugar, 420, 410, { t0: 4.0, s: 100 })
      V9.pegatina(g, 'hora', p.hora, 730, 590, { t0: 4.42, s: 98 })
      V9.cajita(g, p.pregunta, 540, 640, { an: 820, s: 82, nombre: 'Leo', t0: 0.15, pasos: [p.respuesta], escribe: 0.8, vel: 1.2, envia: true, suelta: [3.55, 550, 1130], ronda: 5.4 })
      V9.pegatina(g, 'emoji', p.emoji, 250, 1590, { t0: 4.75, s: 200, giro: -10 })
    })
  })

  // MONTÓN. La cantidad es el chiste; el hueco para la frase es exacto y el remate es quedarse solo.
  pieza('r-muestra-5', 'muestras', {
    pal: 'verde-hondo', hold: 5.6, que: 'Una pila de audios para saber qué pasó con los leads', a: 'audios para saber|qué pasó', b: '¿y qué *pasó?',
  }, (g, t, p) => {
    if (t < 3.5) V9.titular(g, p.a, 540, 960, { s: 136 })
    V9.monton(g, { t0: 0.3, n: 25, dur: 1.75, alto: [92, 156], hueco: { x: 540, y: 960, w: 900, h: 270 }, aire: 76, cae: 2.95, dib: (g, i, w, h) => V9.barraAudio(g, 0, 0, h, { i }) })
    V9.titular(g, p.b, 540, 960, { s: 190, t0: 3.75, sel: 4.15 })
  })

  // REPARTO. Plano general y quieto: «lo pienso» espera en un banco; los días pasan por corte y se va aflojando.
  pieza('r-muestra-6', 'muestras', {
    pal: 'escena-noche', hold: 7.4, que: 'Un «lo pienso» espera sentado hasta que alguien le escribe', dias: ['lunes', 'miércoles', 'viernes'], lead: 'lo pienso', yo: 'cómo vas?',
  }, (g, t, p) => {
    const tt = [0, 1.5, 2.8], i = t < tt[1] ? 0 : t < tt[2] ? 1 : 2, piso = 1440
    // primero cerca, sin decir dónde está; el corte a general muestra la sala vacía
    V9.plano(g, [[0, [300, 1130], 1.75], [tt[1], null]], () => {
      V9.piso(g, piso)
      V9.puerta(g, 790, piso, { w: 440, h: 900, bisagra: 'd', abre: pr(t, 4.5, 0.6, 'sua'), dentro: () => V9.personaje(g, p.yo, 1240, piso, { s: 72, yo: true, anda: [[4.75, 782]], paso: 620 }) })
      const b = V9.banco(g, 290, piso, { w: 470, h: 200 })
      V9.personaje(g, p.lead, 290, b.asiento, { s: 84, poses: [[0, 'parado'], [tt[1], 'sentado', 0], [tt[2], 'flojo', 0], [5.75, 'estirado', 0.22], [6.05, 'parado', 0.2]] })
    })
    V9.titular(g, p.dias[i], 72, 310, { s: 210, a: 'i' })
  })
}
