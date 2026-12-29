// 11 · El visto: tildes, última conexión, información del mensaje, no leído, archivar. Charlas y nombres inventados.
{ const { pieza, pr, mix, cl, caja } = V9, { min, max, sin, PI } = Math
  V9.familia('visto', 'El visto', 'Lo que se sabe sin que nadie diga nada: leído y sin contestar.')

  // texto suelto con la voz de la biblioteca (Inter apretada)
  const tx = (g, s, x, y, z, c, o = {}) => g.txt(s, x, y, { s: z, w: 400, f: 'i', a: 'i', c, ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, ...o })
  // letra blanca suelta sobre tu video: su propia sombra la despega de un fondo claro
  const conSombra = (g, fn) => { const c = g.c; c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 34 * g.k; fn(); c.restore() }
  const vidrio = (g, x, y, w, h, r = 48) => g.rect(x, y, w, h, r, V9.tema(g).sup)
  // latido de algo que cambia de número
  const late = u => u < 0 || u > 0.4 ? 1 : 1 + 0.25 * sin(PI * cl(u / 0.34)) * (1 - u / 0.4)
  const ARCHIVO = 'M3 3h18a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4'

  // ══ VIDRIO ══
  pieza('r-visto-info-mensaje', 'visto', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'La información del mensaje: entregado, leído y un tercer renglón que la app no tiene', msg: 'te guardo el jueves?', filas: ['entregado|18:02', 'leído|18:03', '*contestado|—'],
  }, (g, t, p, D) => {
    const q = V9.tema(g), z = 60, fh = 84, y0 = 1230, tf = D - 0.45, k = pr(t, 3.0, 0.34, 'sua'), h = 26 + fh * (2 + k), en = [1.15, 2.0]
    V9.wa(g, p.msg, 1020, 1085, { yo: true, s: 60, an: 960, hora: p.filas[0].split('|')[1], t0: 0.2, tf, entra: 'foco', visto: [0.2, ...en] })
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.45, tf }, () => {
      vidrio(g, 60, y0, 960, h)
      g.recorta(c => c.rect(60, y0, 960, h), () => p.filas.forEach((f, i) => {
        const [s, hora] = f.split('|'), y = y0 + 13 + fh * (i + 0.5), ya = i < 2 && t >= en[i]
        if (i) g.rect(214, y - fh / 2, 806, 2, 0, q.ln)
        if (i < 2) V9.tildes(g, 172, y, 66, i && ya ? 3 : 2, { c: q.gr })
        V9.titular(g, s, 214, y, { a: 'i', s: z, w: 400, an: 560, sel: i === 2 ? 3.7 : undefined })
        tx(g, ya ? hora : '—', 976, y, z, ya ? q.tx : q.gr, { a: 'd', sc: ya ? late(t - en[i]) : 1 })
      }))
    }, 'foco')
  })

  pieza('r-visto-marca-no-leido', 'visto', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Lo abre, lo lee y lo marca como no leído para después', nombre: 'Caro', msg: 'tenés un lugar el martes?', hora: '9:12', boton: 'No leído',
  }, (g, t, p, D) => {
    const z = 64, h = z * 3.35, y = 1290 - h / 2, abre = 1.2, cierra = 2.75, dx = 270 * (pr(t, 3.5, 0.5, 'inout') - pr(t, 4.45, 0.32, 'sua')), sin1 = t < abre || t >= 4.6, f = { nombre: p.nombre, texto: p.msg, hora: p.hora, sin: sin1 ? 1 : 0 }
    if (t >= abre && t < cierra) V9.wa(g, p.msg, 60, 1290, { v: 'c', s: 84, an: 960, hora: p.hora })
    else V9.pon(g, caja(60, y, 960, h), { t0: 0.2, tf: D - 0.45 }, () => g.recorta(c => c.roundRect(60, y, 960, h, 46), () => {
      if (dx > 1) { g.rect(60, y, dx, h, 0, '#0a6cf0'); g.en(60 + dx / 2, 1290, { o: cl((dx - 90) / 120) }, () => { V9.icono(g, 'comentario', 0, -30, 76, '#ffffff', { lw: 2 }); tx(g, p.boton, 0, 52, 46, '#ffffff', { a: 'c', w: 500 }) }) }
      g.rect(60 + dx, y, 960, h, 0, V9.tema(g).sup)
      const b = V9.fila(g, f, 540 + dx, y, { s: z, an: 890 }), u = t - 4.6
      // el globito vuelve a prenderse, un poco más grande de lo que hace falta
      if (u >= 0 && u < 0.4) V9.globito(g, 1, b.globito.x, b.globito.y, { s: z * 0.7 * (1 + 0.5 * sin(PI * u / 0.4)) })
    }), 'foco')
    V9.dedo(g, [[1.05, [620, 1300]], [1.4, [620, 1300]]], { toca: 1.1, tf: 1.3 })
    V9.dedo(g, [[3.45, [420, 1350]], [4, [690, 1350]], [4.35, [215, 1300]]], { toca: 4.4, tf: 4.55 })
  })

  pieza('r-visto-crece', 'visto', {
    sobre: true, pal: 'vidrio-dm', hold: 5.4, que: 'La palabrita gris de abajo del mensaje crece por cortes y lo empuja', a: 'me interesa, cómo sigo?', b: 'visto',
  }, (g, t, p, D) => {
    const tt = [1.1, 2.0, 2.75, 3.5], zz = [50, 104, 168, 250], tf = D - 0.45, L = zz.map((v, i) => [tt[i], v]), z = V9.valor(t, L, 0.09, 'out'), s = min(72, g.cabe(p.a, 800, 72, 400)), y1 = 1506 - z * 1.04
    V9.dm(g, p.a, 1020, t < tt[0] ? 1506 - 52 : y1 - 14, { yo: true, v: 'b', s, an: 960, t0: 0.2, tf, entra: 'foco' })
    if (t >= tt[0]) V9.pon(g, caja(60, y1, 960, z), { tf }, () => conSombra(g, () => tx(g, p.b, 1010, 1506 - z * 0.5, z, mix(0, 1, cl((z - 50) / 60)) > 0.5 ? '#ffffff' : '#d3d5d8', { a: 'd', w: z > 80 ? 560 : 400 })))
  })

  pieza('r-visto-sin-azul', 'visto', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'Las tildes no se ponen azules, pero el encabezado lo delata dos veces', nombre: 'Julián', estado: 'en línea', yo: 'viste lo de Bruno?', hora: '14:20', el: 'no lo vi, recién agarro el celu',
  }, (g, t, p, D) => {
    const tf = D - 0.45, z = 72, y = 1172, s2 = min(58, g.cabe(p.el, 860, 58, 400))
    V9.pon(g, caja(60, y - 86, 960, 172), { t0: 0.2, tf }, () => {
      vidrio(g, 60, y - 86, 960, 172, 86)
      const b = V9.cabecera(g, p.nombre, y, { s: z, x: 76, atras: false, fondo: false, estados: [[0, ''], [1.3, p.estado], [2.5, '']] })
      V9.titular(g, p.estado.replace(/(^|\s)/g, '$1*'), b.estado.x0, y + z * 0.62, { a: 'i', s: z * 0.8, w: 400, c: '#ffffff', t0: 3.3, sel: 3.55, modo: 'funde' })
    }, 'foco')
    V9.wa(g, p.yo, 1020, 1274, { yo: true, s: 56, an: 960, hora: p.hora, t0: 0.4, tf, entra: 'foco', visto: [0.5, 0.8] })
    V9.wa(g, p.el, 60, 1398, { s: min(56, s2), an: 960, t0: 4.6, tf })
  })

  pieza('r-visto-lee-afuera', 'visto', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Estira el aviso, lo lee entero sin abrir la app y lo cierra; el 1 sigue ahí', nombre: 'Flor', msg: 'hola, quería saber si das clases a la mañana', hora: '10:20', b: 'después|lo abro',
  }, (g, t, p, D) => {
    const z = 60, P = z * 0.62, L = z * 2.2, X = 60 + P + L + z * 0.55, W = 1020 - P - X, y0 = 1130, R = V9.renglones(p.msg, W, z).L, h1 = L + 2 * P, h2 = max(h1, 64 + R.length * z * 1.24 + z * 1.05), k = pr(t, 1.25, 0.34, 'sua') - pr(t, 3.55, 0.3, 'sua'), h = mix(h1, h2, k), tf = D - 0.45
    const q = pr(t, 4.25, 0.5, 'inout'), lx = mix(60 + P + L / 2, 190, q), ly = mix(y0 + h1 / 2, 1290, q), lz = mix(L, 220, q)
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.2, tf: 4.2, sale: 'funde' }, () => {
      vidrio(g, 60, y0, 960, h, z * 0.86); tx(g, p.nombre, X, y0 + 64, z, '#ffffff', { w: 600 }); tx(g, p.hora, 1020 - P, y0 + 64, 48, '#a5a5a2', { a: 'd' })
      g.recorta(c => c.rect(60, y0, 960, h - P * 0.6), () => R.forEach((l, i) => tx(g, i === 0 && k < 0.05 && R.length > 1 ? l.s.slice(0, -2).trimEnd() + '…' : l.s, X, y0 + 64 + z * 1.2 + i * z * 1.24, z, '#e7e9ec', { o: i ? k : 1 })))
    }, 'foco')
    // el logo y su número quedan clavados durante toda la escena: es lo único que no cambia
    V9.pon(g, caja(lx - lz / 2, ly - lz / 2, lz, lz), { t0: 0.2, tf }, () => { V9.logo(g, 'whatsapp', lx, ly, lz); V9.globito(g, 1, lx + lz * 0.46, ly - lz * 0.42, { s: lz * 0.34, app: 'ig' }) }, 'foco')
    conSombra(g, () => V9.titular(g, p.b, 384, 1290, { a: 'i', s: 138, an: 630, t0: 4.75, tf }))
    V9.dedo(g, [[1.1, [700, 1250]], [3.3, [700, 1262]]], { toca: 1.15, tf: 3.5 })
  })

  pieza('r-visto-archiva', 'visto', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'Corre la fila a la izquierda, la guarda y el número de archivados sube uno', titulo: 'Archivados', n: ['3', '4'], filas: ['Caro|me pasás el link?|9:12', 'Nico||8:40'], boton: 'Archivar',
  }, (g, t, p, D) => {
    const q = V9.tema(g), z = 60, H = z * 3.2, A = 150, arr = pr(t, 1.35, 0.5, 'inout'), fuera = pr(t, 2.15, 0.3, 'in2'), dx = -290 * arr - 760 * fuera, col = pr(t, 2.45, 0.34, 'sua'), ab = pr(t, 2.75, 0.4, 'sua'), h = A * ab + H * (2 - col), y0 = 1295 - H, u = t - 3.55, Fi = p.filas.map(V9.leeFila)
    V9.pon(g, caja(60, y0, 960, 2 * H), { t0: 0.2, tf: D - 0.45 }, () => {
      vidrio(g, 60, y0, 960, h, 50)
      g.recorta(c => c.roundRect(60, y0, 960, h, 50), () => {
        const ya = y0 - A * (1 - ab); V9.icono(g, ARCHIVO, 60 + 98, ya + A / 2, 72, q.gr, { lw: 1.9 }); tx(g, p.titulo, 256, ya + A / 2, 66, q.tx, { w: 600 }); tx(g, p.n[u >= 0 ? 1 : 0], 976, ya + A / 2, 76, u >= 0 ? q.ac : q.gr, { a: 'd', w: 600, sc: late(u) })
        const y1 = y0 + A * ab; g.recorta(c => c.rect(60, y1, 960, H * (1 - col)), () => { g.rect(1020 + dx, y1, -dx, H, 0, '#4d5a63'); g.en(max(60, 1020 + dx) + 145, y1 + H / 2, { o: cl(arr * 2 - 0.8) * (1 - col) }, () => { V9.icono(g, ARCHIVO, 0, -28, 70, '#ffffff', { lw: 2 }); tx(g, p.boton, 0, 50, 46, '#ffffff', { a: 'c', w: 500 }) }); V9.fila(g, Fi[0], 540 + dx, y1, { s: z, an: 890 }) })
        const y2 = y1 + H * (1 - col); if (col < 1 || ab > 0) g.rect(256, y2, 764, 2, 0, q.ln); V9.fila(g, { ...Fi[1], mudo: 0.72 }, 540, y2, { s: z, an: 890 })
      })
    }, 'foco')
    V9.dedo(g, [[1.3, [800, 1220]], [1.85, [510, 1220]], [2.45, [90, 1220]]], { toca: 1.3, tf: 2.4 })
  })

  pieza('r-visto-arrepentido', 'visto', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Espera, espera, borra el mensaje y recién ahí el otro empieza a escribir', a: 'podemos hablar hoy?', hora: '10:05', dias: ['lunes', 'martes', 'jueves'],
  }, (g, t, p, D) => {
    const tt = [0.2, 1.75, 2.75], i = t < tt[1] ? 0 : t < tt[2] ? 1 : 2, b = 3.9, tf = D - 0.4
    V9.sistema(g, p.dias[i], 540, 1140, { s: 54, t0: 0.2, tf })
    V9.wa(g, p.a, 1020, 1364, { yo: true, v: 'b', s: t < b ? min(66, g.cabe(p.a, 600, 66, 400)) : 56, an: 960, hora: p.hora, t0: 0.35, tf, entra: 'foco', visto: [0.5, 0.75, 1.3], eliminado: t >= b })
    V9.puntos(g, 60, 1384, { s: 56, t0: b + 0.12, tf: 5.7, sale: 'corte' })
  })

  // ══ MESA DE LUZ ══
  pieza('r-visto-azul-pared', 'visto', {
    pal: 'noche', hold: 6, que: 'Las tildes se reflejan fuera de foco en la pared y viran a azul con el mensaje', a: 'te mandé|la dirección', hora: '22:40',
  }, (g, t, p) => {
    const v = [0.95, 1.6, 3.1], az = pr(t, v[2], 0.35, 'sua'), o = { yo: true, s: 112, an: 960, hora: p.hora, tema: 'claro', t0: 0.4 }, b = V9.wa(g, p.a, 1020, 1010, { ...o, solo: true })
    V9.cuarto(g, { motivo: 'liso' })
    // la pared: el mismo dibujo, enorme y borroso, como lo proyecta una pantalla en un cuarto a oscuras
    const luz = (n, c) => g.sprite('pared' + n + c, 1080, 900, k => { k.filter = `blur(${17 * g.k}px)`; k.transform(1, -0.1, 0.12, 1, -40, 60); V9.tildes(g, 930, 440, 790, n, { c }) })
    const blanco = '#dfe9e4', azul = '#2f9fe8', k1 = V9.prende(t, v[0]) * (1 - pr(t, v[1], 0.12, 'lin')), k2 = V9.prende(t, v[1])
    V9.resplandor(g, caja(200, 380, 640, 300), k2 * (1 - az), { alcance: 620, fuerza: 0.16 }); V9.resplandor(g, caja(200, 380, 640, 300), az, { alcance: 640, fuerza: 0.42, c: azul })
    if (k1 > 0) g.pega(luz(1, blanco), 0, 90, 0.5 * k1); if (k2 > 0) { g.pega(luz(2, blanco), 0, 90, 0.5 * k2 * (1 - az)); g.pega(luz(2, azul), 0, 90, 0.85 * az) }
    V9.resplandor(g, b, V9.prende(t, 0.4), { alcance: 520, fuerza: 0.2 }); V9.wa(g, p.a, 1020, 1010, { ...o, visto: v })
  })

  pieza('r-visto-envejece', 'visto', {
    pal: 'mediodia', hold: 6.4, que: 'El mismo renglón de sistema envejece por corte y la ventana cambia de hora', a: 'visto|recién', b: 'visto|hace 4 h', c: 'visto|el *lunes',
  }, (g, t, p) => {
    const s = 236, ti = (x, o) => V9.titular(g, x, 66, 470, { a: 'i', s, ...o }), sol = (x, y, o) => V9.cuarto(g, { motivo: 'ventana', x, y, tam: 4.4, fuerza: 1, ...o })
    V9.tomas(g, [
      [0, u => { sol(560 + 34 * u, 1240); ti(p.a) }],
      [1.9, u => { sol(800 + 34 * u, 1330); ti(p.b) }, 'domingo'],
      [3.8, u => { sol(400 + 16 * u, 1290, { luz: 0.75 }); ti(p.c, { sel: 0.75 }) }, 'noche'],
    ])
  })

  pieza('r-visto-en-linea-dos', 'visto', {
    pal: 'noche', hold: 6.6, que: 'Los dos en línea a la vez, ninguno escribe, y se apagan juntos', nombres: ['Bruno', 'vos'], estados: ['en línea', 'últ. vez 22:14'], remate: 'nadie|dijo *nada',
  }, (g, t, p) => {
    const fin = 3.9, on = [0.5, 1.15], s = 104; V9.cuarto(g, { motivo: 'liso' })
    p.nombres.forEach((n, i) => { const y = i ? 1390 : 440, k = V9.prende(t, on[i]) * (1 - pr(t, fin, 0.1, 'lin')); V9.resplandor(g, caja(70, y - 100, 640, 200), k, { alcance: 420, fuerza: 0.32 })
      g.en(0, 0, { o: mix(0.34, 1, k) }, () => V9.cabecera(g, n, y, { s, x: 72, atras: false, fondo: false, estados: [[0, ''], [on[i], p.estados[0]], [fin, p.estados[1]]] })) })
    // un solo cursor para los dos: titila en el medio y no escribe nadie
    const u = t - 1.5; if (u > 0 && t < fin && (u % 1) < 0.6) g.rect(80, 915 - 105, 13, 210, 6, V9.tema(g).cur)
    V9.titular(g, p.remate, 72, 915, { a: 'i', s: 190, t0: fin + 0.75, sel: fin + 1.25 })
  })

  pieza('r-visto-almuerzo', 'visto', {
    pal: 'mediodia', hold: 6.8, que: 'Lo leyó al mediodía; el teléfono se bloquea, el plato se vacía y la sombra de la ventana cruza la mesa', a: 'te puedo|pagar hoy', hora: '13:05', b: 'lo contesto|cuando termino',
  }, (g, t, p, D) => {
    const corte = 2.0
    if (t < corte) { V9.fondoChat(g); V9.wa(g, p.a, 1000, 960, { yo: true, v: 'c', s: 156, an: 930, hora: p.hora, t0: 0.12, visto: [0.35, 0.6, 1.1] }); return }
    const u = t - corte, k = pr(t, corte + 0.9, D - corte - 1.5, 'sua'), mesa = '#e9e1d2', sombra = (x, y, r) => g.elip(x + 26, y + 34, r, r, 'rgba(60,44,20,0.16)'); g.fondo(mesa); V9.grano(g)
    const X = 782, Y = 1130, r = 196, queda = u < 1.5 ? 2 : u < 2.5 ? 1 : 0
    sombra(X, Y, r); g.circ(X, Y, r, '#fbfaf7'); g.circ(X, Y, r * 0.7, null, '#e6e1d6', 5)
    // milanesa con ensalada: se termina por corte, y el teléfono sigue negro
    if (queda) g.recorta(c => c.rect(X - (queda === 2 ? r : 20), Y - r, 2 * r, 2 * r), () => { g.elip(X + 14, Y + 36, 128, 88, '#c98f45', '#a9722f', 7, -0.2); for (let i = 0; i < 6; i++) g.elip(X - 66 + i * 30, Y - 78 + (i % 2) * 22, 40, 23, i % 2 ? '#7f9b4e' : '#5f8140', null, 0, i * 1.3) })
    const te = queda ? 0 : 1; for (const [i, m] of [[0, 0], [1, 1]]) g.en(mix(X + (i ? r + 42 : -r - 40), X + (i ? 34 : -22), te), mix(Y, Y + 40, te), { r: te * 0.5 }, () => { g.rect(-9, -40, 18, 220, 9, '#9da2a4'); m ? g.rect(-15, -170, 27, 150, [22, 6, 6, 6], '#b3b8ba') : [-20, -4, 12].forEach(q => g.rect(q, -165, 9, 96, 4, '#9da2a4')); if (!m) g.rect(-20, -80, 41, 48, [4, 4, 20, 20], '#9da2a4') })
    g.rect(74 + 26, 690 + 34, 420, 880, 66, 'rgba(60,44,20,0.18)')
    V9.movil(g, 284, 1130, { w: 420, h: 880, apaga: corte + 0.85, halo: false }, b => { V9.fondoChat(g, { dibujos: false }); V9.wa(g, p.a, b.x0 + 26, 1010, { s: 60, an: b.w - 44, hora: p.hora }) })
    // la sombra: un velo con cuatro vidrios recortados, que entra por la izquierda y se va por la derecha
    const velo = g.sprite('velo', 3400, 2100, c => { const h = V9.hoja(c.canvas.width, c.canvas.height), q = h.getContext('2d'); q.setTransform(c.getTransform()); q.fillStyle = '#3a2a12'; q.fillRect(0, 0, 3400, 2100); q.globalCompositeOperation = 'destination-out'; for (const [x, y] of [[1250, 260], [1730, 330], [1250, 1080], [1730, 1150]]) { q.beginPath(); q.moveTo(x, y); q.lineTo(x + 430, y + 62); q.lineTo(x + 430, y + 822); q.lineTo(x, y + 760); q.fill() } c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = `blur(${20 * g.k * 0.5}px)`; c.drawImage(h, 0, 0); c.restore() }, 0.5)
    g.c.save(); g.c.globalCompositeOperation = 'multiply'; g.pega(velo, mix(-1620, -520, k), -120, mix(0.2, 0.46, k)); g.rect(0, 0, 1080, 1920, 0, V9.alfa('#e8a04a', 0.3 * k)); g.c.restore()
    V9.titular(g, p.b, 66, 390, { a: 'i', s: 146, an: 930, t0: corte + 1.1 })
  })

  pieza('r-visto-siete-de-la-manana', 'visto', {
    pal: 'amanecer', hold: 7, que: 'Leído a las 7:02, casi le escriben, y la luz sigue de largo hasta la tarde', a: 'hola! tenés|lugar hoy?', de: '07:02', hasta: '19:30', b: 'buenas! recién veo',
  }, (g, t, p) => {
    const c0 = 3.2, d = 1.9, k = pr(t, c0, d, 'sua')
    V9.cuarto(g, { hora: [[0, 'amanecer'], [c0 + 0.62, 'mediodia'], [c0 + 1.2, 'domingo']], motivo: 'ventana', x: 210 + 14 * min(t, c0) + 620 * k, y: 1130 + 90 * sin(PI * k), tam: 3.5, fuerza: 1 })
    const a = V9.wa(g, p.a, 1020, 250, { yo: true, s: 108, an: 940, hora: p.de, t0: 0.15, visto: [0.15, 0.15, 0.95] })
    V9.puntos(g, 60, a.y1 + 46, { s: 92, t0: 1.6, tf: 2.85 })
    V9.wa(g, p.b, 60, a.y1 + 46, { s: min(98, g.cabe(p.b, 760, 98, 400)), an: 960, t0: 5.45 })
    V9.hora(g, p.de, 540, 1362, { s: 372, corre: [c0, d, p.de, p.hasta], saltos: 14 })
  })

  pieza('r-visto-apaga-vela', 'visto', {
    pal: 'noche', hold: 6.8, que: 'El velador baja con la última conexión y queda encendida nada más que la pregunta', veces: ['últ. vez|hoy 20:15', 'últ. vez|ayer', 'últ. vez|el lunes'], a: 'seguís trabajando|con esto?',
  }, (g, t, p) => {
    const tt = [0, 1.7, 3.1], fin = 4.5, i = t < tt[1] ? 0 : t < tt[2] ? 1 : 2, luz = V9.valor(t, [[0, 1], [tt[1], 0.5], [tt[2], 0.2], [fin, 0]], 0.22), k = V9.prende(t, fin + 0.45), o = { s: 112, an: 1000 }, y = 1140, b = V9.wa(g, p.a, 60, y, { ...o, solo: true })
    V9.cuarto(g, { motivo: 'velador', x: 730, y: 800, tam: 4.2, luz })
    // apagada, la pregunta se adivina con lo que da el velador; al final alumbra ella
    if (k > 0) { V9.resplandor(g, b, k, { alcance: 760, fuerza: 0.42 }); V9.wa(g, p.a, 60, y, { ...o, tema: 'claro', o: k }) } else V9.wa(g, p.a, 60, y, { ...o, o: 0.2 + 0.65 * luz })
    if (t < fin) V9.titular(g, p.veces[i], 66, 400, { a: 'i', s: 176, c: V9.col('#6f7d76', '#eef2ef', 0.25 + 0.75 * luz) })
  })

  // ══ BORRADOR ══
  pieza('r-visto-viste-esto', 'visto', {
    pal: 'campo', hold: 7, que: 'A un reproche le saca las primeras palabras y queda una pregunta amable', a: 'vi que ya viste esto', b: 'viste esto?', hora: '11:20',
  }, (g, t, p) => {
    const q = V9.tema(g), base = p.b.replace(/[?!]+$/, ''), n = p.a.length - base.length, pre = p.a.slice(0, n).trim(), z = min(186, g.cabe(p.b, 900, 186, 400), g.cabe(pre, 900, 186, 400)), lh = z * 1.22, ls = -0.05
    const sel = 2.55, borra = 3.45, signo = 4.25, envia = 5.15, k = V9.tecleo([p.a], t - 0.3, { vel: 1.55 }), s = t < borra ? k.s : t < signo ? base : t < envia ? p.b : ''
    const dos = t < borra ? s.length > n : false, alto = lh * (1 + V9.valor(t, [[0, 0], [k.E[n][0] + 0.3, 1], [borra, 0]], 0.14)), y1 = 1262, y0 = y1 - alto - z * 0.7
    V9.fondoChat(g); V9.teclado(g, 1310, { tec: t < borra ? k : null }); if (t >= envia) V9.wa(g, p.b, 1010, y0 - 80, { yo: true, v: 'b', s: 128, an: 960, hora: p.hora, t0: envia, visto: [envia + 0.1, envia + 0.5] })
    g.rect(0, y0 - 44, 1080, 1310 - y0 + 44, 0, q.barra); g.rect(-60, y0, 1200, y1 - y0, 0, q.campo)
    const L = dos ? [s.slice(0, n).trim(), s.slice(n)] : [s], Y = i => y1 - z * 0.35 - lh * (L.length - i - 0.5), ult = L[L.length - 1]
    g.recorta(c => c.rect(0, y0, 1080, y1 - y0), () => { if (!s) tx(g, 'Mensaje', 78, Y(0), z, q.ph); L.forEach((l, i) => V9.titular(g, i === 0 && dos && t >= sel ? l.replace(/(^|\s)/g, '$1*') : l, 64, Y(i), { a: 'i', s: z, w: 400, an: 1e4, sel })) })
    const u = t < sel ? k.u : t - (t < signo ? borra : t < envia ? signo : envia); if ((t < sel || t >= borra) && (u < 0.5 || u % 1 > 0.5)) g.rect(64 + (s ? V9.mide(ult, { s: z, w: 400, f: 'i', ls }) : 0) + 8, Y(L.length - 1) - z * 0.56, 13, z * 1.12, 6, q.cur)
  })

  // ══ VENTANA ══
  pieza('r-visto-lista-tildes', 'visto', {
    pal: 'negro-wa', hold: 6, que: 'La lista entera termina en tildes azules; el rotulador rodea quién habló último en cada chat', titulo: 'Chats', nombres: ['Caro', 'Nico', 'Ana', 'Bruno', 'Tomás', 'Flor', 'Iván', 'Marta', 'Luca', 'Inés', 'Pablo', 'Rocío'], textos: ['Vos: lo viste?', 'Vos: seguís ahí?', 'Vos: quedo atento'],
  }, (g, t, p) => {
    const z = 74, H = z * 3.35, baja = pr(t, 0.85, 0.75, 'out5') * 3 + pr(t, 1.8, 0.7, 'out5') * 2, q = V9.tema(g)
    V9.captura(g, 540, 945, 940, 1520, { r: -0.075, fondo: '#ffffff' }, b => {
      const y = i => b.y0 + 190 + (i - baja) * H
      p.nombres.forEach((nombre, i) => { if (y(i) < b.y1 && y(i) > b.y0 - H) { V9.fila(g, { nombre, texto: p.textos[i % 3], hora: `${9 + i % 8}:${10 + i * 7 % 49}`, visto: 3 }, 540, y(i), { s: z, an: 860 }); g.rect(b.x0 + 244, y(i) + H - 1, 700, 2, 0, q.ln) } })
      g.rect(b.x0, b.y0, b.w, 189, 0, '#ffffff'); tx(g, p.titulo, b.x0 + 50, b.y0 + 96, 94, q.tx, { w: 700 })
      const an = V9.mide('Vos:', { s: z * 0.92, w: 400, f: 'i', ls: -0.02 }), x = 540 - 430 + z * 1.12 * 2 + z * 1.5
      // uno detrás del otro, cada vez más rápido: es siempre el mismo
      ;[[5, 2.85], [6, 3.3], [7, 3.65], [8, 3.92], [9, 4.12]].forEach(([i, t0], j) => V9.rotula(g, caja(x, y(i) + H / 2 + z * 0.3, an, z * 0.72), { t0, d: 0.34 - j * 0.04, c: '#ff3b30', lw: 11, m: 8, sem: j * 2 }))
    })
    V9.dedo(g, [[0.8, [800, 1180]], [1.2, [830, 640]]], { toca: 0.85, tf: 1.25 }); V9.dedo(g, [[1.75, [790, 1140]], [2.1, [815, 740]]], { toca: 1.8, tf: 2.15 })
  })

  // ══ MONTÓN ══
  pieza('r-visto-pares', 'visto', {
    pal: 'crema', hold: 5.6, que: 'Pares de tildes azules amontonados; se caen y queda uno solo, gris', a: 'todos|te *leyeron',
  }, (g, t, p) => {
    const cae = 3.3
    if (t < cae + 0.1) V9.titular(g, p.a, 540, 960, { s: 176, sel: 1.9 })
    V9.monton(g, { t0: 0.2, n: 54, dur: 1.5, alto: [96, 250], prop: 1.62, giro: 26, aire: 40, hueco: { x: 540, y: 960, w: 850, h: 390 }, cae, dib: (g, i, w) => V9.tildes(g, w * 0.44, 0, w * 0.88, 3) })
    if (t >= cae + 0.85) V9.tildes(g, 540 + 260, 960, 520, [0, cae + 1.2], { c: '#a9a396' })
  })

  pieza('r-visto-muro-visto', 'visto', {
    pal: 'gris', hold: 6.4, que: 'Un muro de mensajes con «visto» al pie; por el hueco pasa el número que nadie marcó', vistos: ['visto 9:10', 'visto 14:40', 'visto 22:05'], a: 'te dejo mi número', b: 'y *después?',
  }, (g, t, p) => {
    const cae = 3.9, q = V9.tema(g), y = 960 + 330 * (1 - pr(t, 1.0, 0.6, 'out5')) - 330 * pr(t, 3.1, 0.45, 'in')
    g.recorta(c => c.rect(0, 960 - 165, 1080, 330), () => V9.dm(g, p.a, 540, y, { yo: true, a: 'c', v: 'c', s: min(104, g.cabe(p.a, 780, 104, 400)), an: 1000 }))
    V9.monton(g, { t0: 0.15, n: 34, dur: 1.7, alto: [190, 290], prop: 2.35, giro: 6, aire: 30, vari: 6, hueco: { x: 540, y: 960, w: 980, h: 250 }, cae, dib: (g, i, w, h) => { const x = -w / 2, r = h * 0.3; g.rect(x, -h / 2, w, h, h * 0.16, '#ffffff'); g.rect(x + w * (0.12 + 0.1 * (i % 3)), -h * 0.36, w * (0.8 - 0.1 * (i % 3)), h * 0.36, r, q.mia); V9.barras(g, x + w * (0.2 + 0.1 * (i % 3)), -h * 0.215, w * (0.62 - 0.1 * (i % 3)), [0.9], h * 0.075, 'rgba(255,255,255,0.55)'); tx(g, p.vistos[i % 3], w * 0.42, h * 0.23, h * 0.24, '#5f676e', { a: 'd', w: 500 }) } })
    V9.titular(g, p.b, 540, 960, { s: 190, t0: cae + 0.75, sel: cae + 1.2 })
  })

  // ══ REPARTO ══
  pieza('r-visto-asoma', 'visto', {
    pal: 'escena-noche', hold: 7, que: 'Deja una pregunta en la puerta; la mirilla se oscurece y nadie abre', a: 'te dejé una|pregunta', b: 'hay alguien,|lo vi',
  }, (g, t, p) => {
    const piso = 1390, X = 800, luz = '#f0cd88', m0 = 2.35, m1 = 4.35
    // de cerca: el ojo de la puerta. La sombra entra, mira y se queda
    if (t >= m0 && t < m1) {
      const u = t - m0, k = pr(u, 0.35, 0.4, 'sua'), r = 330; g.fondo('#25322c'); g.rect(130, -20, 820, 1960, 0, '#222e29'); g.circ(540, 960, r + 74, '#0d1311'); g.circ(540, 960, r + 52, '#8a7a52'); g.circ(540, 960, r + 14, '#17110a')
      g.recorta(c => c.arc(540, 960, r, 0, V9.TAU), () => { g.circ(540, 960, r, luz); const x = mix(1130, 540 + 34 * sin(max(0, u - 0.9) * 3.4), k); V9.resplandor(g, caja(x - 150, 860, 300, 200), 1, { alcance: 230, fuerza: 0.9, c: '#1a120a' }); g.elip(x, 960, 250, 300, '#1a120a'); g.elip(x, 960, 128, 74, '#cdb894'); g.circ(x, 960, 66, '#3b2a18'); g.circ(x, 960, 32, '#0a0705'); g.circ(x + 20, 938, 11, '#f6e6c4') })
      return
    }
    const ya = t >= m1, mira = ya && (t < 5.7 || t > 6.1), d = pr(t, 1.45, 0.42, 'out5')
    V9.piso(g, piso); V9.puerta(g, X, piso, { w: 440, h: 900 }); g.circ(X, piso - 610, 30, '#8a7a52'); g.circ(X, piso - 610, 20, ya && mira ? '#3a2a16' : luz)
    if (t > 0.2) V9.resplandor(g, caja(X - 6, piso - 616, 12, 12), ya && mira ? 0 : 1, { alcance: 110, fuerza: 0.5, c: luz })
    // el papel pasa por abajo y queda asomado
    if (t >= 1.45) g.recorta(c => c.rect(0, piso - 8, 1080, 200), () => g.en(mix(420, X - 40, d), mix(piso + 74, piso + 14, d), { r: mix(-0.2, 0.05, d) }, () => { g.rect(-84, -52, 168, 104, 6, '#f7f2e4'); [0.62, 0.4].forEach((w, i) => g.rect(-62, -14 + i * 30, 168 * w, 11, 5, '#b9b19c')) }))
    g.rect(0, piso + 92, 1080, 14, 0, '#0c1310')
    const s = 80; if (!ya) V9.personaje(g, p.a, -260, piso + 40, { s, anda: [[0.15, 305]], paso: 640, golpe: [1.4, 1] })
    else V9.personaje(g, p.b, 305, piso + 92, { s,poses: [[0, 'parado'], [4.9, 'sentado', 0.35], [6.0, 'flojo', 0.5]] })
  })

  pieza('r-visto-banco-lleno', 'visto', {
    pal: 'escena', hold: 6.8, que: 'Un visto pasa, mira a los tres que esperan y sigue de largo', filas: ['yo|primero', 'desde|ayer', 'desde|el lunes'], fin: 'nos vio,|no?',
  }, (g, t, p) => {
    const xs = [200, 535, 870], pasa = [[0.35, xs[0]], [1.75, xs[1]], [2.8, xs[2]], [3.85, 1420]], gira = 4.45, b = V9.piso(g, 1110) && V9.banco(g, 540, 1110, { w: 1050, h: 190 }), lado = pr(t, gira, 0.16)
    // el reloj de la sala: cuarenta minutos más cada vez que mira a uno
    const min40 = pasa.filter(q => t >= q[0]).length, ag = (a, l, w) => g.linea([[540, 480], [540 + l * sin(a), 480 - l * Math.cos(a)]], g.P.tx, w)
    g.circ(540, 480, 142, '#f8f5ee', '#8d7c5e', 14); for (let i = 0; i < 12; i++) g.circ(540 + 112 * sin(i * PI / 6), 480 - 112 * Math.cos(i * PI / 6), 5, '#8a8371'); ag((10 + min40 * 2 / 3) * PI / 6, 60, 13); ag(min40 * 2 / 3 * V9.TAU, 92, 9)
    p.filas.forEach((s, i) => { const te = pasa[i][0] + 0.75, ido = pasa[i + 1][0] + 0.25, s1 = i === 2 && t >= 5.15 ? p.fin : s
      // se estira cuando lo miran y se afloja cuando siguen de largo; después giran los tres a la vez
      g.en(xs[i], b.asiento, { r: 0.075 * lado }, () => V9.personaje(g, s1, 0, 0, { s: 70, c: '#ffffff', yo: t >= gira, visto: false, poses: [[0, 'sentado'], [te, 'estirado', 0.14], [ido, 'flojo', 0.4], [gira, 'parado', 0.12]] })) })
    const v = V9.personaje(g, '', -300, 1500, { s: 150, yo: true, ancho: 480, visto: false, anda: pasa, paso: 580 }); V9.tildes(g, v.x + 150, v.y, 300, 3)
  })

  pieza('r-visto-hace-senas', 'visto', {
    pal: 'escena-dm', hold: 7, que: 'La burbuja chiquita salta atrás de la grande; la miran un segundo y siguen con la otra', grande: 'te cuento|otra cosa|del curso', yo: ['contame', 'seguí,|seguí'], chica: ['acá abajo!', 'quiero|anotarme'],
  }, (g, t, p) => {
    // tres distancias: el que atiende adelante, la grande en el medio y la chiquita atrás, que solo se ve cuando salta
    const piso = 1290, sale = 3.0, vuelve = 5.35, salto = t0 => { const u = (t - t0) / 0.86; return u > 0 && u < 1 ? 4 * u * (1 - u) : 0 }, alto = 690 * [0.25, 1.15, 2.05, 6.0].reduce((a, q) => a + salto(q), 0), k = pr(t, sale, 0.5, 'sua') - pr(t, vuelve, 0.5, 'sua'), mira = pr(t, 3.75, 0.25, 'sua') - pr(t, 5.0, 0.25, 'sua')
    V9.piso(g, piso - 60)
    V9.personaje(g, p.chica[t >= 3.7 && t < vuelve + 0.4 ? 1 : 0], mix(440, 822, k), piso - alto, { s: 88, c: '#ffffff', sombra: alto < 5, poses: [[0, 'parado'], [5.1, 'flojo', 0.4], [5.95, 'parado', 0.1]] })
    V9.personaje(g, p.grande, 440, piso + 40, { s: 116, c: '#ffffff', anda: [[sale, 300], [vuelve, 440]], golpe: [0.2, 1] })
    g.en(715, 1770, { r: 0.08 * mira }, () => V9.personaje(g, p.yo[t >= 5.6 ? 1 : 0], 0, 0, { s: 128, yo: true, golpe: [5.6, -1] }))
  })
}
