// 08 · El reel dentro del reel: deslizar, silenciar, doble toque, velocidad, guardar, portada. El video es el escenario de lo que pasa en los mensajes. Todo inventado.
{ const { pieza, pr, mix, cl, col, alfa, caja, empuja, valor, tabla, ahora } = V9, { sin, cos, min, max, floor, abs, PI } = Math
  V9.familia('reel', 'El reel dentro del reel', 'Un reel visto como en la app, con el video como escenario de lo que pasa en los mensajes')

  // ══ Ayudas de esta familia ══
  const VID = 'rgba(37,38,40,0.86)', AZ = '#4a5dfc', TINTA = '#0b1014'
  const est = (z, w = 600, m) => ({ s: z, w, f: 'i', ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, ...m }), an = (s, z, w = 600) => V9.mide(s, est(z, w))
  const tx = (g, s, x, y, z, w, c, a = 'c', o = 1) => g.txt(s, x, y, est(z, w, { c, a, o }))
  const cabe = (s, z, A, w = 600) => z * min(1, A / max(...s.split('|').map(l => an(l, z, w))))
  const hunde = (t, t0) => t < t0 ? 1 : tabla(t - t0, [[0, 1], [0.07, 0.9], [0.2, 1.03], [0.32, 1]])
  const late = (t, t0) => tabla(t - t0, [[0, 0.86], [0.07, 1.2], [0.12, 1.24], [0.22, 1.03], [0.28, 0.96], [0.38, 1]])
  // texto puesto sobre el video: una caja por renglón. (x, y) = centro
  const cap = (g, s, x, y, o = {}) => {
    const z = cabe(s, o.s || 130, (o.an ?? 840) - 40, 700), L = s.split('|'), lh = z * 1.34, W = L.map(l => an(l, z, 700) + z * 0.6), w = max(...W), b = caja(x - w / 2, y - lh * L.length / 2, w, lh * L.length, { s: z })
    V9.pon(g, b, o, () => { L.forEach((l, i) => g.rect(x - W[i] / 2, b.y0 + i * lh - 1, W[i], lh + 2, z * 0.24, o.f || '#ffffff')); L.forEach((l, i) => tx(g, l, x, b.y0 + (i + 0.5) * lh, z, 700, o.c || TINTA)) }, 'pega')
    return b
  }
  // contenido de una tarjeta que cambia por empuje, de abajo hacia arriba. L = [[segundo, dibujo], …]
  const empuje = (g, b, L, d = 0.16) => { let i = 0; while (i + 1 < L.length && g.t >= L[i + 1][0]) i++; const k = i ? pr(g.t, L[i][0], d, 'sua') : 1; g.recorta(c => c.rect(b.x0, b.y0, b.w, b.h), () => { if (k < 1) g.en(0, -b.h * k, {}, L[i - 1][1]); g.en(0, b.h * (1 - k), {}, L[i][1]) }) }

  // El que habla en el video. mira: 'camara' | 'abajo' (al teléfono) · boca 0 | 1. Está más nítido que el fondo, como en un retrato
  // piel, pelo, ropa y corte: los mismos que da V9.cara a ese nombre, para que el del video sea el de la foto de perfil
  const TIPO = { Leo: ['#dfae8b', '#2a1d17', '#5f7180', 0, 'rulos'], Vera: ['#e6b998', '#2a1d17', '#d8d3c8', 1], Nico: ['#e0b391', '#4a3022', '#30353b', 0, 'gorro'], Fede: ['#7d4f36', '#4a3022', '#c7a444'] }
  const corte = (g, m, k, r, ab) => { if (m === 'rulos') { for (let i = 0; i < 10; i++) { const a = PI * (0.97 + i * 0.118); g.circ(166 * cos(a), -52 + 140 * sin(a), 50, k) } for (let i = 0; i < 6; i++) g.circ(-128 + i * 51, (ab ? -98 : -138) - 14 * sin(i / 5 * PI), 32, k) } else if (m === 'gorro') { const f = col(r, '#000000', 0.45), y = ab ? 44 : 0; g.path(`M-176 ${-92 + y} C-186 ${-268 + y} 186 ${-268 + y} 176 ${-92 + y}Z`, f); g.rect(-184, -150 + y, 368, 74, 26, col(f, '#ffffff', 0.08)) } }
  const tipo = (g, n, mira = 'camara', boca = 0) => g.sprite(`tipo${n}${mira}${boca}`, 900, 1800, c => {
    const [p, k, r, largo, pelo] = TIPO[n] || TIPO.Leo, ab = mira === 'abajo', so = col(p, '#3a1a10', 0.3), y = ab ? 40 : 0, B = b => { c.filter = `blur(${(b * g.k).toFixed(1)}px)` }
    B(7); if (largo) g.path(`M262 ${430 + y} C240 180 660 180 640 ${430 + y} L668 800 L236 800Z`, k)
    g.path('M30 1840 L40 1320 C44 960 150 850 350 800 L550 800 C750 850 856 960 860 1320 L870 1840Z', r); g.path('M350 800 C400 880 500 880 550 800 L540 770 L360 770Z', col(r, '#000000', 0.25))
    g.rect(376, 590, 148, 250, 68, so)
    g.en(450, 430 + y, { sx: 0.93 }, () => {
      if (!largo) { g.elip(-158, 14, 24, 44, so); g.elip(158, 14, 24, 44, so) }
      g.path('M-158 -40 C-162 -190 162 -190 158 -40 C160 90 110 208 0 212 C-110 208 -160 90 -158 -40Z', p)
      B(16); g.elip(98, 40, 44, 130, alfa(so, 0.5)); B(7)
      if (ab) {
        g.path('M-172 10 C-190 -230 190 -230 172 10 C150 -70 90 -96 10 -86 C-70 -96 -150 -80 -172 10Z', k); corte(g, pelo, k, r, 1)
        for (const d of [-1, 1]) { g.elip(d * 66, 40, 36, 18, so); g.linea([[d * 66 - 34, 50], [d * 66, 60], [d * 66 + 34, 50]], '#2a1712', 9); g.linea([[d * 66 - 40, 0], [d * 66 + 38, -2]], alfa(k, 0.85), 13) }
        B(24); g.elip(0, 150, 92, 44, 'rgba(226,236,255,0.26)'); B(7); g.elip(0, 108, 25, 17, alfa(so, 0.9)); g.elip(0, 158, 42, 9, '#8a4236')
      } else {
        g.path('M-168 -20 C-196 -240 190 -260 170 -20 C150 -110 110 -140 40 -132 C-40 -120 -140 -130 -168 -20Z', k); corte(g, pelo, k, r, 0)
        for (const d of [-1, 1]) { g.elip(d * 64, -6, 40, 26, alfa(so, 0.55)); g.elip(d * 64, -3, 30, 14, '#e6d9cf'); g.elip(d * 64, -4, 17, 18, '#2a1712'); g.linea([[d * 64 - 32, -12], [d * 64, -23], [d * 64 + 32, -12]], '#3a221a', 10); g.linea([[d * 64 - 36, -50], [d * 64, -57], [d * 64 + 36, -49]], alfa(k, 0.9), 15) }
        g.elip(0, 66, 24, 15, alfa(so, 0.85)); boca ? g.elip(0, 128, 44, 25, '#6d2a24') : g.elip(0, 126, 50, 10, '#96493c')
      }
    })
    // el teléfono que tiene entre las manos
    if (ab) { B(6); g.rect(352, 1000, 196, 330, 26, '#0c0e10'); g.elip(346, 1130, 52, 84, p); g.elip(554, 1130, 52, 84, p) }
    c.filter = 'none'
  })
  // boca que habla: abre y cierra a saltos, con pausas
  const habla = t => +(sin(t * 17) + sin(t * 11.3 + 1) > 0.25)
  // la persona del video. (x, y) = centro de la cabeza · w = ancho de los hombros; se mueve apenas
  const quien = (g, n, x, y, w, o = {}) => { const s = w / 900, t = o.t ?? g.t; g.en(x + (o.quieta ? 0 : 7 * sin(t * 1.7)), y, { s, r: (o.r || 0) + (o.quieta ? 0 : 0.008 * sin(t * 2.3)) }, () => { g.rect(-416, 1300, 832, 900, 0, (TIPO[n] || TIPO.Leo)[2]); g.pega(tipo(g, n, o.mira, o.boca ?? 0), -450, -430) }) }
  // sombra de abajo de la app: deja leer el nombre
  const pie = (g, b, h = 520) => { const sp = g.sprite('pie', 200, 200, c => { const q = c.createLinearGradient(0, 0, 0, 200); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,0.62)'); c.fillStyle = q; c.fillRect(-9, 0, 220, 220) }); g.c.drawImage(sp, b.x0 - 4, b.y1 - h, b.w + 8, h + 2) }
  // el reel casi a pantalla completa. va 0…1 = por dónde va el video
  const reel = (g, o, fn) => V9.reel(g, o.x ?? 540, o.y ?? 960, { w: 960, h: 1660, nombre: 'Leo', fondo: 'escritorio', ...o, ...(o.k != null ? { t0: g.t - o.k, va: 1 } : {}) }, fn)

  // parlante de lucide. k 0 = tachado, 1 = suena
  const PARL = 'M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.400 1.400 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.400 1.400 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z'
  const parlante = (g, x, y, z, k, u = 0) => {
    g.ico(PARL, x, y, z, '#ffffff', 1.9, '#ffffff'); const e = z / 24
    if (k > 0) [['M16 9a5 5 0 0 1 0 6', 0], ['M19.364 18.364a9 9 0 0 0 0-12.728', 0.35]].forEach(([d, q], i) => g.en(0, 0, { o: cl((k - q) / 0.5) * (0.72 + 0.28 * sin(u * 9 - i * 1.4)) }, () => g.ico(d, x, y, z, '#ffffff', 2.1)))
    if (k < 1) { const a = 10 * e * (1 - k); g.linea([[x - a, y - a], [x + a, y + a]], '#26282b', 5 * e); g.linea([[x - a, y - a], [x + a, y + a]], '#ffffff', 2 * e) }
  }

  // ══ SOBRE EL PLANO ══
  // Los botones bajan por el costado; los dos primeros solo suman y el avión se va al pecho.
  pieza('r-reel-costado', 'reel', {
    sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Los botones de un reel bajan por el costado y el que importa es el de compartir', a: ['me gusta', 'comentarios', 'te lo mandaron'],
  }, (g, t, p) => {
    const tt = [0.7, 1.95, 3.2], N = [[[0, '12'], [0.85, '13'], [1.15, '14'], [1.5, '15']], [[0, '3'], [2.15, '4'], [2.6, '5']]], X = 955, Y = [430, 640, 850], v = pr(t, tt[2], 0.55, 'inout'), ax = mix(X, 188, pr(t, tt[2] + 0.12, 0.45, 'inout')), baja = pr(t, 0.15, 0.5, 'out5'), h = mix(630, 430, pr(t, tt[2] + 0.12, 0.4, 'sua'))
    V9.pon(g, caja(895, 350, 120, 630), { t0: 0.15, entra: 'corte', tf: 5.75, o: mix(1, 0.62, v) }, () => {
      g.recorta(c => c.roundRect(X - 60, 350, 120, h * baja, 60), () => { g.rect(X - 60, 350, 120, h, 60, VID)
        ;['corazon', 'comentario'].forEach((n, i) => { const [s, , u] = ahora(t, N[i]), on = t >= N[i][1][0]; g.en(X, Y[i], { s: on && u < 1 ? late(u, 0) : 1 }, () => V9.icono(g, n, 0, 0, 84, i === 0 && on ? '#ff3040' : '#ffffff', { lleno: i === 0 && on })); tx(g, s, X, Y[i] + 76, 50, 600, '#ffffff') }) })
    })
    const b = caja(65, 1180, 950, 220)
    V9.pon(g, b, { t0: tt[0] - 0.1, tf: 5.75 }, () => { g.rect(b.x0, b.y0, b.w, b.h, 74, VID)
      empuje(g, b, p.a.map((s, i) => [i ? tt[i] : 0, () => { const z = cabe(s, i < 2 ? 116 : 104, i < 2 ? 640 : 670); if (i < 2) { tx(g, s, 125, b.y, z, 600, '#ffffff', 'i'); tx(g, ahora(t, N[i])[0], 955, b.y, 116, 400, '#b9babd', 'd') } else g.recorta(c => c.rect(ax + 84, b.y0, 1100, b.h), () => tx(g, s, 302, b.y, z, 600, '#ffffff', 'i')) }])) }) // el avión destapa la frase al pasar
    // el avión sale de la columna, baja por el costado de la cara y queda encendido
    if (t > 0.45 && t < 6.1) V9.pon(g, caja(0, 0, 1080, 1920), { t0: 0.4, entra: 'funde', tf: 5.75 }, () => { const x = ax, y = mix(Y[2], b.y, pr(t, tt[2], 0.42, 'inout')), on = pr(t, tt[2] + 0.5, 0.14); g.en(x, y, { s: mix(1, 1.12, v) * (on > 0 ? tabla(t - tt[2] - 0.5, [[0, 1], [0.08, 1.16], [0.2, 0.97], [0.3, 1]]) : 1) }, () => { g.circ(0, 0, 70 * v, col('#3a3c40', AZ, on)); V9.icono(g, 'avion', -2, 2, 80, '#ffffff') }) })
  })

  // El texto cortado: «más» y lo que faltaba tapa todo lo demás.
  pieza('r-reel-pie-texto', 'reel', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'El texto cortado de un reel se abre y dice a quién trajo', nombre: 'Leo', seguir: 'Seguir', a: 'este reel trajo…', mas: 'más', b: 'a *Inés, que|escribió ayer|a la noche',
  }, (g, t, p) => {
    const tq = 1.95, k = pr(t, tq + 0.1, 0.4, 'out5'), y0 = mix(1196, 1090, k), b = caja(65, y0, 950, 1490 - y0), z = cabe(p.a, 86, 660, 500), xm = 115 + an(p.a, z, 500) + 26
    V9.pon(g, b, { t0: 0.2, tf: 5.55 }, () => { g.recorta(c => c.roundRect(65, y0, 950, b.h, 54), () => {
      g.rect(65, y0, 950, 400, 0, VID)
      g.en(0, -90 * k, { o: 1 - pr(t, tq + 0.08, 0.09, 'lin') }, () => { V9.cara(g, p.nombre, 166, 1286, 52); tx(g, p.nombre, 242, 1286, 68, 600, '#ffffff', 'i'); const x = 242 + an(p.nombre, 68) + 34, w = an(p.seguir, 54) + 64; g.rect(x, 1240, w, 92, 26, null, 'rgba(255,255,255,0.55)', 3); tx(g, p.seguir, x + w / 2, 1286, 54, 600, '#ffffff'); tx(g, p.a, 115, 1412, z, 500, '#ffffff', 'i'); tx(g, p.mas, xm, 1412, z, 500, t > tq && t < tq + 0.2 ? '#ffffff' : '#a5a8ac', 'i') })
      // los renglones suben desde abajo y tapan
      if (k > 0) g.en(0, 400 * (1 - k), {}, () => V9.titular(g, p.b, 115, 1296, { a: 'i', s: 112, an: 850, lh: 1.05, sel: 2.9 }))
    }) })
    V9.dedo(g, [[tq - 0.55, [xm + 60, 1420]]], { toca: tq, tf: tq + 0.2 })
  })

  // Reel sin sonido: el subtítulo alcanza. Cuando lo activan, el subtítulo ya no hace falta.
  pieza('r-reel-sin-sonido', 'reel', {
    sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Parlante tachado y un subtítulo que alcanza; al activarlo vuelve el sonido', a: 'si no escuchás|esto igual te sirve',
  }, (g, t, p) => {
    const sube = pr(t, 1.05, 0.42, 'inout'), T = 4.2, baja = pr(t, T + 0.55, 0.42, 'inout'), q = sube * (1 - baja), z = cabe(p.a, 100, 880, 700), L = p.a.split('|'), lh = z * 1.34, k = pr(t, T + 0.04, 0.3, 'sua')
    V9.pon(g, caja(390, 1140, 300, 300), { t0: 0.15, tf: 5.8 }, () => g.en(540, mix(1290, 1172, q), { s: mix(1, 0.5, q) * hunde(t, T) * tabla(t - 0.15, [[0, 0.8], [0.12, 1.06], [0.24, 1]]) }, () => { g.circ(0, 0, 150, 'rgba(37,38,40,0.9)'); parlante(g, 0, 0, 168, k, t - T) }))
    let n = 0; const o = 1 - pr(t, T + 0.4, 0.2)
    if (o > 0) g.en(0, 0, { o }, () => L.forEach((l, i) => { // la caja crece palabra por palabra, como los subtítulos de la app
      const ws = l.split(' '), v = ws.filter(() => t >= 1.45 + 0.24 * n++).join(' '); if (!v) return
      const w = an(v, z, 700) + z * 0.6, y = 1318 + i * lh; g.rect(540 - w / 2, y - lh / 2 - 1, w, lh + 2, z * 0.24, '#ffffff'); tx(g, v, 540, y, z, 700, TINTA)
    }))
    V9.dedo(g, [[T - 0.5, [575, 1190]]], { toca: T, tf: T + 0.25 })
  })

  // Guardar es prometerse volver. El cartel cuenta lo que pasa después.
  pieza('r-reel-guardado', 'reel', {
    sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'Se guarda un reel, los que se guardan después lo empujan afuera de la tira y queda la verdad', a: 'Guardado', b: 'no lo volviste|a ver',
  }, (g, t, p) => {
    const T = 0.95, ab = pr(t, T + 0.4, 0.42, 'out5'), Q = [2.45, 2.8, 3.08, 3.32, 3.52, 3.7, 3.86], F = 4.0, w = mix(300, 950, ab), h = mix(300, 330, ab), b = caja(540 - w / 2, 1290 - h / 2, w, h), pos = Q.reduce((a, q) => a + pr(t, q, 0.2, 'out5'), 0), osc = pr(t, F, 0.25, 'sua'), sale = 1 - pr(t, Q[0] - 0.05, 0.14, 'lin')
    const G = [['cafe', 'Leo'], ['gimnasio', 'Nico'], ['cocina', 'Vera'], ['calle', 'Fede'], ['atardecer', 'Leo'], ['cocina', 'Nico'], ['escritorio', 'Vera'], ['calle', 'Nico']]
    V9.pon(g, b, { t0: 0.15, tf: 5.95 }, () => { g.rect(b.x0, b.y0, w, h, mix(150, 60, ab), VID)
      if (ab > 0.02) g.recorta(c => c.roundRect(b.x0, b.y0, w, h, 60), () => g.en(0, 0, { o: pr(t, T + 0.5, 0.25) }, () => {
        // la tira: el último que se guarda entra por la izquierda y corre a todos un lugar
        G.forEach(([l, n], j) => { const x = 91 + (pos - j) * 190; if (x < -120 || x > 1020) return; const m = caja(x, 1151, 160, 278); g.recorta(c => c.roundRect(m.x0, m.y0, m.w, m.h, 28), () => { V9.foto(g, l, m.x0, m.y0, m.w, m.h); quien(g, n, m.x, m.y0 + 118, 215, { quieta: true }) }) })
        if (sale > 0) tx(g, p.a, 285, 1290, cabe(p.a, 112, 530), 600, '#ffffff', 'i', sale)
        if (osc > 0) g.rect(b.x0, b.y0, w, h, 0, `rgba(24,25,27,${0.86 * osc})`)
        if (t >= F + 0.1) { const z = cabe(p.b, 124, 860); g.en(0, 0, { o: pr(t, F + 0.1, 0.2) }, () => p.b.split('|').forEach((l, i, L) => tx(g, l, 540, 1290 + (i - (L.length - 1) / 2) * z * 1.1, z, 600, '#ffffff'))) }
      }))
      const on = t >= T; if (sale > 0) g.en(mix(540, 915, ab), 1290, { s: mix(1, 0.62, ab) * (on ? late(t, T) : 1), o: sale }, () => V9.icono(g, 'guardar', 0, 0, 170, '#ffffff', { lleno: on, lw: 1.7 })) })
    V9.dedo(g, [[T - 0.4, [560, 1320]]], { toca: T, tf: T + 0.25 })
  })

  // Te mandan un reel. Lo normal es un «jaja»; esta vez llegó una pregunta.
  pieza('r-reel-mandado', 'reel', {
    sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Llega un reel por mensaje y detrás la pregunta que valía', a: 'mirá este', b: 'vos ofrecés|algo así?',
  }, (g, t, p) => {
    const m = caja(65, 1090, 262, 410), tf = 5.75
    V9.pon(g, m, { t0: 0.2, tf }, () => { g.recorta(c => c.roundRect(m.x0, m.y0, m.w, m.h, 40), () => { V9.foto(g, 'gimnasio', m.x0, m.y0, m.w, m.h); quien(g, 'Nico', m.x, m.y0 + 176, 330, { boca: habla(t) }); pie(g, m, 160); g.rect(m.x0 + 22, m.y1 - 28, m.w - 44, 7, 4, 'rgba(255,255,255,0.4)'); g.rect(m.x0 + 22, m.y1 - 28, (m.w - 44) * cl((t - 0.2) / 6), 7, 4, '#ffffff') }); V9.icono(g, 'play', m.x1 - 46, m.y0 + 48, 50, '#ffffff', { lleno: true }) })
    // la pregunta reemplaza a «mirá este»: el video queda al lado y se entiende de qué habla
    V9.dm(g, p.a, 352, 1090, { s: 84, t0: 0.85, tf: 3.1, entra: 'foco' })
    V9.puntos(g, 352, 1500, { v: 'b', s: 90, t0: 1.9, tf: 3.15, sale: 'corte', entra: 'foco' })
    V9.dm(g, p.b, 352, 1500, { v: 'b', s: 104, an: 675, t0: 3.15, tf, entra: 'foco' })
  })

  // ══ VENTANA ══
  // Desliza sin mirar hasta que uno se le pasa: frena a mitad de camino y vuelve.
  pieza('r-reel-desliza-frena', 'reel', {
    pal: 'negro', hold: 6.6, que: 'El pulgar pasa reels, frena a la mitad de uno y vuelve para atrás', a: ['contratá|otro setter', 'publicá|más', 'hacé otro|anuncio', 'nadie leyó|los *chats', 'buscá|otro setter'],
  }, (g, t, p) => {
    const F = [1.15, 1.95, 2.55], M = 3.0, V = 3.95, pos = F.reduce((a, q) => a + empuja(t, q, 0.42), 0) + 0.52 * empuja(t, M, 0.55) - 0.52 * empuja(t, V, 0.5), G = [['Nico', 'gimnasio'], ['Vera', 'cocina'], ['Fede', 'calle'], ['Leo', 'escritorio'], ['Nico', 'cafe']]
    g.recorta(c => c.roundRect(60, 130, 960, 1660, 54), () => p.a.slice(0, 5).forEach((s, i) => { const d = i - pos; if (abs(d) >= 1) return; const y = 960 + d * 1660
      reel(g, { y, radio: 0, nombre: G[i][0], fondo: G[i][1], luz: i === 3 ? 0.5 : 0.86, k: i === 3 ? 0.2 : cl((t - [0, ...F][i]) / 6) }, b => { quien(g, G[i][0], 540, i === 3 ? y + 60 : y - 330, 1000, { mira: i === 3 ? 'abajo' : 'camara', boca: habla(t + i) }); pie(g, b); if (i !== 3) cap(g, s, 500, y + 130, { s: 146, an: 780 })
        else { g.rect(b.x0, b.y0, b.w, b.h, 0, 'rgba(0,0,0,0.3)'); V9.titular(g, s, 540, y - 440, { s: 176, an: 860, c: '#ffffff', sel: V + 0.75 }) } }) }))
    for (const q of F) V9.dedo(g, [[q - 0.1, [800, 1330]], [q + 0.16, [820, 830]]], { antes: 0.1, toca: min(t, q + 0.16), tf: q + 0.18 })
    V9.dedo(g, [[M - 0.1, [800, 1330]], [M + 0.35, [815, 900]], [V + 0.35, [800, 1420]]], { antes: 0.1, toca: min(t, V + 0.35), tf: V + 0.4 })
  })

  // Doble toque: el corazón cae justo arriba de la pregunta. Dos veces.
  pieza('r-reel-doble-toque', 'reel', {
    pal: 'crema', hold: 6.2, que: 'El corazón del doble toque tapa la pregunta que hacía el video', a: '¿vos contestás|el mismo día?',
  }, (g, t, p) => {
    const T = [1.55, 3.75], y = 1050, una = (t0, z, r, x) => { const u = t - t0; if (u < 0) return; const s = late(u, 0), sale = t0 === T[0] + 0.17 ? pr(t, 2.65, 0.38, 'in2') : 0; if (sale < 1) g.en(x, y + z * 0.035 - 620 * sale, { s: s * (1 - 0.35 * sale), r: r * PI / 180, o: 1 - sale ** 3 }, () => V9.icono(g, 'corazon', 0, 0, z, '#ff3040', { lleno: true })) }
    reel(g, { w: 920, h: 1600, fondo: 'cocina', nombre: 'Vera', gusta: T[0] + 0.17, luz: 0.95, k: t / 8 }, b => { quien(g, 'Vera', 540, 600, 960, { boca: t < T[1] + 0.17 ? habla(t) : 0 }); pie(g, b); cap(g, p.a, 540, y, { s: 120, an: 760, t0: 0.3 }) })
    una(T[0] + 0.17, 1000, -9, 540); una(T[1] + 0.17, 1240, 6, 540)
    V9.dedo(g, [[T[0] - 0.4, [560, y + 20]]], { toca: [T[0], T[0] + 0.17], tf: T[0] + 0.42 }); V9.dedo(g, [[T[1] - 0.4, [530, y + 10]]], { toca: [T[1], T[1] + 0.17], tf: T[1] + 0.42 })
  })

  // Apretado para que vaya más rápido: los días pasan volando y suelta tarde.
  pieza('r-reel-dos-por', 'reel', {
    pal: 'negro', hold: 6.6, que: 'A velocidad doble pasan los días del lead; suelta cuando ya compró en otro lado', vel: '2x', a: ['lunes|escribe', 'martes|espera', 'miércoles|espera', 'jueves|espera', 'viernes|compra en|otro lado'],
  }, (g, t, p) => {
    const T0 = 1.65, paso = 0.52, n = p.a.length, T1 = T0 + paso * (n - 1), i = t < T0 ? 0 : min(n - 1, floor((t - T0) / paso + 1e-6) + 1), rap = t >= T0 - 0.2 && t < T1 + 0.25, fase = t < T0 ? t * 0.12 : 0.2 + min(t - T0, T1 - T0) / paso, sol = 0.5 + 0.5 * cos(fase * V9.TAU)
    reel(g, { fondo: 'atardecer', luz: 1, nombre: 'Leo', k: 0.08 + 0.05 * min(t, T0) + 0.14 * cl((t - T0) / (T1 - T0)) * n + 0.02 * max(0, t - T1) }, b => {
      V9.foto(g, 'calle', b.x0, b.y0, b.w, b.h, { o: 1 - sol }); pie(g, b)
      const s = p.a[i], ls = s.split('|'), ul = i === n - 1; tx(g, ls[0], 540, 610, cabe(ls[0], 220, 840, 700), 700, '#ffffff')
      cap(g, ls.slice(1).join('|'), 540, ul ? 962 : 860, { s: 168, an: 780, t0: i ? T0 + paso * (i - 1) : 0.35, entra: rap && !ul ? 'corte' : 'pega' })
    })
    if (rap) V9.pon(g, caja(400, 200, 280, 130), { t0: T0 - 0.2, entra: 'funde' }, () => { g.rect(400, 222, 280, 128, 64, 'rgba(20,21,23,0.78)'); tx(g, p.vel, 440, 286, 76, 700, '#ffffff', 'i'); for (const d of [0, 1]) g.en(0, 0, { o: 0.45 + 0.55 * +(floor(t * 7) % 2 === d) }, () => V9.icono(g, 'play', 582 + d * 40, 286, 58, '#ffffff', { lleno: true })) })
    V9.dedo(g, [[T0 - 0.35, [905, 980]]], { toca: t < T0 - 0.2 ? T0 - 0.2 : min(t, T1 + 0.1), r: 62, tf: T1 + 0.25 })
  })

  // Busca en la barra el segundo en que pasó algo: se pasa, vuelve y lo clava.
  pieza('r-reel-barra', 'reel', {
    pal: 'azul', hold: 6.8, que: 'Arrastra la barra del reel hasta el segundo exacto en que escribió el lead', a: 'acá te|*escribió', lead: 'hola, info?', dura: '0:20',
  }, (g, t, p) => {
    const b = caja(80, 150, 920, 1620), s = valor(t, [[0, 2], [0.9, 17.4], [2.1, 7.6], [2.95, 11]], 0.75, 'inout'), S = 4.05, k = pr(t, S, 0.45, 'inout'), X = q => 150 + 780 * q / 20, x = X(s), ag = pr(t, 0.45, 0.2) * (1 - pr(t, S, 0.2))
    // qué se ve en cada segundo del video
    const cuadro = (m, q, z) => { if (q < 10) { V9.foto(g, 'escritorio', m.x0, m.y0, m.w, m.h); quien(g, 'Leo', m.x + (q - 5) * 0.012 * m.w, m.y0 + 0.4 * m.h, m.w * 1.12, { t: q, boca: habla(q * 0.9) }) } else if (q < 12.4) { g.rect(m.x0, m.y0, m.w, m.h, 0, '#ffffff'); V9.dm(g, p.lead, m.x0 + m.w * 0.06, m.y + m.h * 0.05, { s: z, cara: m.w > 500 ? 'Inés' : undefined, an: m.w * 0.92, tema: 'claro' }) } else { V9.foto(g, 'cuarto', m.x0, m.y0, m.w, m.h, { luz: 0.75 }); quien(g, 'Leo', m.x, m.y0 + 0.46 * m.h, m.w * 1.12, { mira: 'abajo', t: q }) } }
    g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, 54), () => {
      cuadro(b, 5, 90); g.rect(b.x0, b.y0, b.w, b.h, 0, `rgba(8,10,14,${0.62 * ag})`)
      const w = 400, h = 680, cx = cl(x, 80 + w / 2 + 30, 1000 - w / 2 - 30), m = caja(mix(cx - w / 2, b.x0, k), mix(610, b.y0, k), mix(w, b.w, k), mix(h, b.h, k))
      if (ag > 0 || k > 0) V9.pon(g, m, { t0: 0.45, entra: 'nace', py: 1 }, () => { if (k < 1) g.rect(m.x0 - 8, m.y0 - 8, m.w + 16, m.h + 16, 46, '#ffffff'); g.recorta(c => c.roundRect(m.x0, m.y0, m.w, m.h, 40), () => cuadro(m, s, mix(62, 118, k))) })
      if (k < 0.5) g.en(0, 0, { o: ag }, () => V9.hora(g, '0:' + String(floor(s + 0.01)).padStart(2, '0'), cx, 470, { s: 170, c: '#ffffff' }))
      if (t > S + 0.4) V9.titular(g, p.a, 540, 560, { s: 190, an: 820, c: TINTA, t0: S + 0.45, sel: S + 1.0, cs: { cur: '#1d6bd9', selO: 0.27 } })
      const H = mix(8, 26, ag), y = 1470, cc = k > 0.5 ? TINTA : '#ffffff'; g.rect(150, y - H / 2, 780, H, H / 2, alfa(cc, 0.25)); g.rect(150, y - H / 2, x - 150, H, H / 2, cc); g.circ(x, y, 12 + 26 * ag, cc)
    })
    V9.dedo(g, [[0.4, [x, 1482]]], { toca: t < 0.45 ? 0.45 : min(t, S), tf: S, r: 66 })
  })

  // El corrector no quiere escribir «setter». A la tercera pone la verdad.
  pieza('r-reel-subtitulos', 'reel', {
    pal: 'negro-oscuro', hold: 7, que: 'Los subtítulos automáticos entienden mal dos veces y a la tercera dicen algo mejor', a: 'mi sartén', b: 'mi suéter', c: 'mi setter', resto: 'no contesta', fin: 'nadie|contesta',
  }, (g, t, p) => {
    const T = [1.35, 3.45], esc = [T[0] + 0.55, T[1] + 0.5], bien = p.c.split(' ').pop(), pre = p.c.slice(0, -bien.length), k0 = V9.tecleo([bien], t - esc[0], { vel: 1.5, duda: false }), k1 = V9.tecleo([bien], t - esc[1], { vel: 1.5, duda: false }), C0 = esc[0] + k0.fin + 0.22, C1 = esc[1] + k1.fin + 0.5, F = t >= C1
    reel(g, { fondo: 'cafe', luz: 0.9, k: t / 9 }, b => { quien(g, 'Leo', 540, 570, 1000, { boca: F ? 0 : habla(t) }); pie(g, b, 700) })
    if (F) return void cap(g, p.fin, 480, 1040, { s: 176, an: 740, t0: C1, entra: 'pega' })
    // renglón de arriba: la última palabra se toca, se selecciona y se vuelve a escribir
    const e = t < T[0] ? 0 : t < C0 ? 1 : t < T[1] ? 2 : 3, pal = e === 0 ? p.a.split(' ').pop() : e === 1 ? (t < esc[0] ? p.a.split(' ').pop() : k0.s) : e === 2 ? p.b.split(' ').pop() : t < esc[1] ? p.b.split(' ').pop() : k1.s, sel = e === 1 ? pr(t, T[0] + 0.1, 0.24) * +(t < esc[0]) : e === 3 ? pr(t, T[1] + 0.1, 0.24) * +(t < esc[1]) : 0, edita = (e === 1 || e === 3) && !sel
    const z = cabe(p.resto, 142, 660, 700), lh = z * 1.34, y = 945, wp = an(pre, z, 700) + z * 0.05, w = wp + an(pal, z, 700), x0 = 485 - w / 2, W2 = an(p.resto, z, 700)
    V9.pon(g, caja(100, y - lh / 2, 840, lh * 2), { t0: 0.3, entra: 'pega' }, () => {
      g.rect(x0 - z * 0.3, y - lh / 2, w + z * 0.6, lh + 2, z * 0.24, '#ffffff'); g.rect(485 - W2 / 2 - z * 0.3, y + lh / 2 - 1, W2 + z * 0.6, lh, z * 0.24, '#ffffff'); tx(g, p.resto, 485, y + lh, z, 700, TINTA)
      const xp = x0 + wp, wa = an(pal, z, 700); g.en(e === 2 ? xp + wa / 2 : 0, e === 2 ? y : 0, { s: e === 2 ? tabla(t - C0, [[0, 1.16], [0.16, 1]]) : 1 }, c => { if (e === 2) c.translate(-xp - wa / 2, -y); tx(g, pal, xp, y, z, 700, TINTA, 'i') }); tx(g, pre.trim(), x0, y, z, 700, TINTA, 'i')
      if (sel > 0) { g.rect(xp - 6, y - z * 0.55, (wa + 12) * sel, z * 1.1, 6, 'rgba(29,107,217,0.28)'); for (const [X, d] of [[xp - 6, -1], [xp - 6 + (wa + 12) * sel, 1]]) { g.rect(X - 3, y - z * 0.55, 6, z * 1.1, 0, '#1d6bd9'); g.circ(X, y + d * z * 0.58, 15, '#1d6bd9') } }
      if (edita) g.rect(xp + wa + 5, y - z * 0.55, 9, z * 1.1, 4, '#1d6bd9')
    })
    for (const q of T) V9.dedo(g, [[q - 0.4, [630, y + 20]]], { toca: q, tf: q + 0.2 })
  })

  // Elegir portada: cuadro por cuadro mira al teléfono. En uno solo te mira a vos.
  pieza('r-reel-portada', 'reel', {
    pal: 'gris', hold: 6.8, que: 'Se recorre la tira buscando portada: en todos los cuadros mira el teléfono y en uno mira a cámara', a: 'elegí una portada', listo: 'Listo',
  }, (g, t, p) => {
    const pos = valor(t, [[0, 0], [0.9, 1], [1.4, 2], [1.85, 3], [2.2, 4], [2.5, 5], [2.75, 6], [3.5, 5]], 0.24, 'inout'), i = Math.round(pos), T = 5, F = [[0, 0, 1], [-34, 0.05, 1.05], [22, -0.03, 0.96], [-10, 0.07, 1.12], [36, -0.05, 1], [0, 0, 1.14], [-26, 0.04, 1]], vis = t > 3.62 ? pr(t, 3.62, 0.3, 'out5') : 0
    const cuadro = (m, j, bo) => { const [dx, r, e] = F[j], k = m.w / 540; V9.foto(g, 'escritorio', m.x0, m.y0, m.w, m.h); quien(g, 'Leo', m.x + dx * k, m.y0 + m.h * 0.39, m.w * 1.12 * e, { mira: j === 5 ? 'camara' : 'abajo', r, quieta: true, boca: bo }) }
    const sube = pr(t, T + 0.22, 0.5, 'inout'), m = caja(...[270, 410, 540, 880].map((v, j) => mix(v, [80, 160, 920, 1600][j], sube)))
    if (sube < 1) { g.c.globalAlpha = 1 - pr(t, T + 0.2, 0.2); tx(g, p.a, 540, 300, cabe(p.a, 116, 930, 700), 700, TINTA)
    // la tira y el recuadro que la recorre
    const w = 134, x0 = 540 - w * 3.5, y = 1370, h = 196; g.recorta(c => c.roundRect(x0, y, w * 7, h, 26), () => { for (let j = 0; j < 7; j++) g.recorta(c => c.rect(x0 + j * w, y, w, h), () => { cuadro(caja(x0 + j * w, y, w, h), j, 0); if (j !== i) g.rect(x0 + j * w, y, w, h, 0, 'rgba(230,232,235,0.45)') }) })
    const X = x0 + pos * w; g.rect(X - 9, y - 21, w + 18, h + 42, 30, null, '#ffffff', 22); g.rect(X - 9, y - 21, w + 18, h + 42, 30, null, AZ, 10)
    const hu = hunde(t, T); g.en(540, 1712, { s: mix(1, hu, 0.5) }, () => { g.rect(-468, -66, 936, 132, 40, t >= T && t < T + 0.2 ? '#2a37b8' : AZ); tx(g, p.listo, 0, 0, 64, 600, '#ffffff') })
    V9.dedo(g, [[0.6, [X + w / 2, y + 130]]], { toca: t < 0.9 ? 0.9 : min(t, 3.75), tf: 3.8 }); g.c.globalAlpha = 1 }
    g.en(m.x, m.y, { s: 1 + 0.035 * vis * (1 - sube) }, c => { c.translate(-m.x, -m.y); g.recorta(c => c.roundRect(m.x0, m.y0, m.w, m.h, 52), () => { cuadro(m, i, sube < 1 ? 0 : habla(t)); if (sube >= 1) reel(g, { w: 920, h: 1600, fondo: 'rgba(0,0,0,0)', k: (t - T - 0.7) / 5 }, b => pie(g, b)) }) })
    V9.dedo(g, [[T - 0.4, [620, 1725]]], { toca: T, tf: T + 0.25 })
  })

  // La carpeta de borradores se abre: cada uno tiene su excusa y uno está listo hace un mes.
  pieza('r-reel-borradores', 'reel', {
    pal: 'negro', hold: 7, que: 'Cuatro borradores con el motivo escrito encima; se publica el que ya estaba listo', a: 'Borradores', b: ['falta|tiempo', 'tenía|30 chats', 'me llamó|el setter', 'listo hace|un mes'],
  }, (g, t, p) => {
    const A = 0.95, T = 5.0, ab = pr(t, A + 0.05, 0.5, 'out5'), k = pr(t, T + 0.08, 0.5, 'inout'), tt = [1.6, 2.2, 2.75, 3.6], Q = [['Leo', 'cocina', 'abajo'], ['Leo', 'escritorio', 'abajo'], ['Leo', 'calle', 'abajo'], ['Leo', 'cafe', 'camara']]
    g.en(0, 0, { o: 1 - pr(t, T, 0.25) }, () => { V9.icono(g, 'atras', 100, 292, 90, '#ffffff', { lw: 2.2 }); tx(g, p.a, 158, 290, cabe(p.a, 116, 640, 700), 700, '#ffffff', 'i'); tx(g, String(p.b.length), 1005, 290, 100, 400, '#8b8f94', 'd') })
    for (const i of [0, 1, 2, 3]) {
      const c0 = [540 + (i - 3) * -26, 950 + (i - 3) * -34, 520 - (3 - i) * 26, 800 - (3 - i) * 30], c1 = [i % 2 ? 789 : 291, i > 1 ? 1385 : 735, 462, 610], kk = i === 3 ? k : 0, [x, y, w, h] = [540, 960, 960, 1660].map((v, j) => mix(mix(c0[j], c1[j], ab), v, kk)), s = p.b[i], ul = i === 3, luz = ul ? mix(0.62, 1, max(pr(t, tt[3], 0.3), k)) : 0.62
      const m = caja(x - w / 2, y - h / 2, w, h)
      g.en(x, y, { s: (ul ? hunde(t, T) : 1) * hunde(t, i ? A : A) ** (1 - ab), o: ul ? 1 : 1 - 0.75 * pr(t, T, 0.2) }, c => { c.translate(-x, -y); g.recorta(c => c.roundRect(m.x0, m.y0, w, h, mix(40, 54, kk)), () => {
        if (kk > 0) reel(g, { x, y, w, h, radio: 0, nombre: 'Leo', fondo: Q[i][1], luz: 1, k: max(0, t - T - 0.5) / 5 }, () => { quien(g, 'Leo', x, m.y0 + h * 0.36, w * 1.08, { boca: k >= 1 ? habla(t) : 0, quieta: k < 1 }); pie(g, m, h * 0.3) })
        else { V9.foto(g, Q[i][1], m.x0, m.y0, w, h, { luz: 1 }); quien(g, 'Leo', x, m.y0 + h * (Q[i][2] === 'abajo' ? 0.4 : 0.36), w * 1.08, { mira: Q[i][2], quieta: true, r: [0.05, -0.04, 0.03, 0][i] }); g.rect(m.x0, m.y0, w, h, 0, alfa('#000000', 1 - luz)) }
      }) })
      if (t >= tt[i]) g.en(0, 0, { o: ul ? 1 : 1 - pr(t, T, 0.2) }, () => cap(g, s, x, m.y1 - mix(150, 560, kk), { s: mix(80, 150, kk), an: mix(430, 800, kk), t0: tt[i], f: ul ? '#ffffff' : '#ffffff' }))
    }
    V9.dedo(g, [[A - 0.4, [600, 1060]]], { toca: A, tf: A + 0.2 }); V9.dedo(g, [[T - 0.5, [840, 1330]]], { toca: T, tf: T + 0.2 })
  })

  // «No me interesa», y el siguiente dice lo mismo. Hasta que aparece un mensaje de verdad.
  pieza('r-reel-no-me-interesa', 'reel', {
    pal: 'crema', hold: 7, que: 'Marca «No me interesa» en reels calcados hasta que aparece un chat', op: 'No me interesa', a: ['contratá|más gente', 'contratá|mejor gente', 'contratá|de nuevo'], b: 'hola, sigue|el curso?', nombre: 'Caro',
  }, (g, t, p) => {
    const E = [[1.05, 1.85], [2.95, 3.5], [4.25, 4.65]], b = caja(80, 160, 920, 1600), n = E.filter(e => t >= e[1] + 0.28).length, k = n ? empuja(t, E[n - 1][1] + 0.28, 0.36) : 1, [a0, a1] = E[n] || [99, 99], ap = pr(t, a0, 0.22, 'sua'), ido = pr(t, a1 + 0.06, 0.18, 'lin')
    const uno = (i, dy, e, osc) => { if (abs(dy) >= 1600) return; g.en(540, 960 + dy, { s: e }, () => { g.recorta(c => c.roundRect(-460, -800, 920, 1600, 52), () => {
      if (i < 3) V9.reel(g, 0, 0, { w: 920, h: 1600, radio: 0, nombre: 'Nico', fondo: 'gimnasio', luz: 0.95, t0: E[i - 1] ? E[i - 1][1] : 0, va: 7 }, q => { quien(g, 'Nico', 0, -330, 980, { boca: habla(t) }); pie(g, q); cap(g, p.a[i], -30, 150, { s: 142, an: 780 }) })
      else V9.reel(g, 0, 0, { w: 920, h: 1600, radio: 0, nombre: p.nombre, fondo: 'cuarto', luz: 0.7, t0: E[2][1], va: 9 }, q => { pie(g, q); V9.dm(g, p.b, -424, -60, { v: 'c', cara: p.nombre, s: 106, an: 860, tema: 'claro' }) })
      if (osc > 0) g.rect(-460, -800, 920, 1600, 0, alfa('#000000', osc))
    }) }) }
    if (k < 1) uno(n - 1, -1600 * k, 0.95, 0.92); uno(n, 1600 * (1 - k), 1 - 0.05 * ap, 0.35 * ap + 0.57 * ido)
    if (n < 3 && t >= a0 + 0.08 && ido < 1) V9.pon(g, caja(150, 860, 780, 190), { t0: a0 + 0.08, entra: 'nace', px: 0.5, py: 0.7, o: 1 - ido }, () => { g.rect(150, 860, 780, 190, 52, t >= a1 ? '#dcdde1' : '#ffffff'); V9.icono(g, 'prohibido', 250, 955, 92, TINTA, { lw: 2 }); tx(g, p.op, 326, 955, cabe(p.op, 84, 570), 600, TINTA, 'i') })
    E.forEach(([q0, q1], i) => V9.dedo(g, [[q0 - 0.22, [600, 1180]], [q1, [640, 975]]], { toca: t < q0 + 0.2 ? min(max(t, q0 - 0.05), q0 + 0.2) : q1, tf: q1 + 0.14 }))
  })

  // Lado a lado: uno aconseja, el otro sigue contestando sin levantar la vista.
  pieza('r-reel-lado', 'reel', {
    pal: 'negro', hold: 6.6, que: 'Remix lado a lado: el consejo a la izquierda y, a la derecha, quien no para de contestar', a: 'delegá y|descansá', b: ['ya va', 'ahora te paso', 'sí, hay lugar', 'ya va, ya va', 'perdón la demora', 'ya va'],
  }, (g, t, p) => {
    const A = caja(60, 130, 474, 1660), B = caja(546, 130, 474, 1660), V = 3.3, u = t % V, tt = [0.9, 1.7, 2.3, 3.5, 4.1, 4.75], z = 60
    g.recorta(c => c.roundRect(A.x0, A.y0, A.w, A.h, [54, 0, 0, 54]), () => { V9.foto(g, 'atardecer', A.x0, A.y0, A.w, A.h); quien(g, 'Fede', A.x, 640 + 6 * sin(u * 3), 640, { t: u * 1.6, boca: habla(u) }); pie(g, A, 420); cap(g, p.a, A.x, 1010, { s: 104, an: 430, t0: t < V ? 0.35 : V + 0.35 }) })
    g.recorta(c => c.roundRect(B.x0, B.y0, B.w, B.h, [0, 54, 54, 0]), () => { V9.foto(g, 'cuarto', B.x0, B.y0, B.w, B.h, { luz: 0.8 }); const ti = 5 * sin(t * 21) * +(sin(t * 3.1) > -0.4); quien(g, 'Leo', B.x, 620, 640, { mira: 'abajo', quieta: true, r: 0.004 * sin(t * 2) }); pie(g, B, 760)
      // lo que va contestando sale del teléfono y empuja a lo anterior
      let y = 1640 + ti * 0; const L = p.b.map((s, i) => ({ s, i, t0: tt[i] ?? 9 })).filter(q => t >= q.t0).reverse(); for (const q of L) { const m = V9.dm(g, q.s, 1000, 0, { yo: true, s: z, an: 440, solo: true }), e = pr(t, q.t0, 0.28); y -= (m.h + 18) * e; g.en(0, 0, { o: cl((y - 1010) / 130) }, () => V9.dm(g, q.s, 1000, y, { yo: true, s: z, an: 440, t0: q.t0 })) } })
    for (const [m, n, k] of [[A, 'Fede', u / V], [B, 'Leo', t / 9]]) { V9.cara(g, n, m.x0 + 76, 226, 40); tx(g, n, m.x0 + 134, 226, 54, 600, '#ffffff', 'i'); g.rect(m.x0 + 34, 1758, m.w - 68, 8, 4, 'rgba(255,255,255,0.35)'); g.rect(m.x0 + 34, 1758, (m.w - 68) * k, 8, 4, '#ffffff') }
  })

  // El video vuelve a empezar solo. Lo único distinto en cada vuelta son los mensajes sin abrir.
  pieza('r-reel-visto-antes', 'reel', {
    pal: 'gris', hold: 6.8, que: 'El reel da tres vueltas iguales y arriba crecen los mensajes que nadie abrió', a: 'tu reel sigue|dando vueltas', n: ['1', '4', '9'],
  }, (g, t, p) => {
    const L = [0, 2.1, 3.95], i = t < L[1] ? 0 : t < L[2] ? 1 : 2, u = t - L[i], V = 2.1, R = [92, 132, 196][i]
    reel(g, { w: 920, h: 1600, fondo: 'calle', luz: 1, nombre: 'Leo', k: cl(u / (i < 2 ? L[i + 1] - L[i] : 3.6)) }, b => { quien(g, 'Leo', 540 - 40 * cos(u * 1.8), 700, 960, { t: u, boca: habla(u + 0.3), r: 0.03 * sin(u * 2.2) }); pie(g, b); cap(g, p.a, 478, 1080, { s: 116, an: 730, t0: L[i] + 0.35 }) })
    const e = i ? tabla(u - 0.5, [[0, 0], [0.08, 1.14], [0.2, 0.97], [0.3, 1]]) : pr(t, 0.9, 0.2, 'out5'), Z = i ? mix([92, 132, 196][i - 1], R, e) : R, x = 1000 - 46 - Z * 0.95, y = 214 + Z * 0.95
    V9.icono(g, 'avion', x, y, Z * 1.25, '#ffffff', { lw: 1.9 })
    const v = i ? (u < 0.5 ? p.n[i - 1] : p.n[i]) : p.n[0]; if (t >= 0.9) V9.globito(g, v, x + Z * 0.52, y - Z * 0.5, { s: Z * 0.62, t0: i && u >= 0.5 ? L[i] + 0.5 : 0.9 })
  })

  // ══ MESA DE LUZ ══
  // La pared toma el color de cada video. El mensaje la deja en blanco.
  pieza('r-reel-de-que-video', 'reel', {
    pal: 'noche-dm', hold: 6.8, que: 'Desde la cama se ven los pies y la pared, que toma el color de cada video; llega un mensaje y queda en blanco', a: 'vengo del|video', b: '¿cuál?', nombre: 'Inés',
  }, (g, t, p) => {
    const F = [1.0, 1.65, 2.1, 2.45], N = ['atardecer', 'cocina', 'calle', 'gimnasio', 'cafe'], C = ['#ffc97a', '#e8e0cc', '#ff8f5a', '#a9c4d0', '#c98a55'], D = 3.15, dm = t >= D, i = F.filter(q => t >= q).length, pos = F.reduce((a, q) => a + empuja(t, q, 0.34), 0)
    const luz = dm ? '#eef2f4' : col(C[max(0, floor(pos))], C[min(4, floor(pos) + 1)], pos % 1), W = 900, H = 1180
    V9.cuarto(g, { motivo: 'liso' })
    if (dm) { g.fondo('#e3e8eb'); V9.grano(g, 0, 0, 1080, 1920, 0.05) }
    else {
      V9.resplandor(g, caja(300, 500, 480, 500), 1, { alcance: 620, fuerza: 0.4, c: C[i] })
      N.forEach((n, j) => { const d = j - pos; if (abs(d) >= 1) return
        const sp = g.sprite('pared' + n, W, H, c => { V9.foto(g, n, 0, 0, W, H, { desen: 15 }); c.globalCompositeOperation = 'destination-in'; c.filter = `blur(${(46 * g.k).toFixed(1)}px)`; g.rect(120, 120, W - 240, H - 240, 60, '#000000'); c.filter = 'none'; c.globalCompositeOperation = 'source-over' })
        g.pega(sp, 540 - W / 2, 120 + d * 760, 0.85 * (1 - abs(d))) })
    }
    // los pies propios, a contraluz, asomando de la manta: se mueven solos mientras desliza y se abren de golpe cuando no sabe qué video fue
    const s1 = dm ? '#23292e' : '#0a0e11', s2 = dm ? '#39434a' : '#12181c', borde = alfa(luz, dm ? 0.95 : 0.6), T = 4.75, quieto = pr(t, D, 0.15), sorp = tabla(t - T, [[0, 0], [0.1, 1], [0.24, 0.72], [0.4, 0.8]]), PIE = 'M-84 460 C-104 300 -134 120 -128 0 C-124 -92 -70 -112 0 -112 C70 -112 122 -92 122 0 C122 120 96 300 92 460Z', DED = [[76, -128, 52, 64], [2, -146, 34, 44], [-46, -130, 30, 38], [-86, -100, 27, 34], [-117, -60, 23, 30]]
    for (const d of [-1, 1]) { const r = d * (0.13 + 0.05 * (1 - quieto) * sin(t * 4.2 + (d > 0 ? 0.5 : 0)) + 0.24 * sorp), pies = (f, e) => g.en(540 + d * 178, 1840, { r, sx: -d, sy: 1 }, c => { c.translate(0, -420); g.path(PIE, f, e ? f : undefined, e); DED.forEach(([x, y, a, b], i) => g.elip(x + (x - 0) * 0.16 * sorp, y - 10 * sorp * (i ? 1 : 0.4), a + e / 2, b + e / 2, f)) }); pies(borde, 12); pies(s1, 0) }
    const manta = 'M-20 1590 C120 1540 250 1650 372 1640 C470 1632 500 1700 560 1692 C640 1680 660 1600 780 1622 C900 1644 980 1560 1100 1580'; g.path(manta + ' L1100 1960 L-20 1960Z', s2); g.path(manta, null, borde, 6)
    for (const q of ['M150 1760 C260 1720 330 1800 420 1880', 'M930 1730 C860 1740 800 1800 760 1900']) g.path(q, null, alfa(luz, dm ? 0.25 : 0.12), 8)
    if (dm) { const m = V9.dm(g, p.a, 60, 300, { cara: p.nombre, s: 136, an: 960, t0: D, entra: 'corte', c: '#ffffff', tema: 'claro' }); V9.dm(g, p.b, 1020, m.y1 + 54, { yo: true, s: 136, t0: T, tema: 'claro' }) }
  })

  // ══ BORRADOR ══
  // Una descripción con todos los hashtags. Se van de a uno y queda lo único que hacía falta.
  pieza('r-reel-texto-de-abajo', 'reel', {
    pal: 'campo-dm', hold: 7.6, que: 'Macro del texto de la publicación: borra los hashtags de a uno y queda la frase', a: 'escribime y lo vemos', b: ['#ventas', '#coach', '#mentalidad'],
  }, (g, t, p) => {
    const H = p.b, k = V9.tecleo([p.a + ' ' + H.join(' '), 0.7, ...H.slice().reverse().flatMap((h, i) => ['<' + (h.length + 1), i < 2 ? 0.34 : 0])], t - 0.3, { vel: 1.75, duda: false }), fin = 0.3 + k.fin, q = pr(t, fin + 0.45, 0.6, 'inout'), z = 172, R = V9.renglones(k.s || ' ', 890, z), T0 = V9.tema(g)
    g.en(mix(0, -6, q), mix(0, 410, q), { s: mix(1, 1.08, q) }, () => R.L.forEach((l, i) => { let x = 72; const y = 300 + i * z * 1.17; for (const w of l.s.split(' ')) { tx(g, w, x, y, z, 400, w[0] === '#' ? '#3b53ff' : T0.tx, 'i'); x += an(w + ' ', z, 400) }
      if (i === R.n - 1 && (k.u < 0.52 || t < 0.3 || (k.u - 0.52) % 1 >= 0.4)) g.rect(80 + an(l.s, z, 400), y - z * 0.6, 11, z * 1.2, 5, T0.cur) }))
    V9.teclado(g, 1230, { tec: k, tf: fin + 0.4, sale: 'baja' })
  })

  // ══ MONTÓN ══
  // Un muro de videos vacíos. El más visto no contesta; se prende otro, con pocas vistas.
  pieza('r-reel-pila-reels', 'reel', {
    pal: 'azul', hold: 6.4, que: 'Un muro de reels vacíos: el más visto no dice nada y se prende el que hizo escribir', a: '¿cuál te trajo|*ventas?', b: 'vi este.|cómo empiezo?',
  }, (g, t, p) => {
    const Y = [-146, 690, 1110, 1530], w = 248, h = 400, X = i => 17 + i * 266, T1 = 1.95, T2 = 3.05, pop = [1, 0], bien = [2, 2], k = pr(t, T2 + 0.1, 0.5, 'out5'), osc = pr(t, T2, 0.35, 'sua')
    const cuadro = (j, i, f = 1) => { const n = j * 4 + i, t0 = 0.12 + 0.75 * V9.rnd(n, 5) * f, e = pr(t, t0, 0.2, 'out5'), x = X(i) + w / 2, y = Y[j] + h / 2, masV = j === pop[0] && i === pop[1]; if (t < t0) return; g.en(x, y, { s: mix(0.86, 1, e) * (masV ? hunde(t, T1) : 1), o: cl(e * 2) }, () => { g.rect(-w / 2, -h / 2, w, h, 22, masV && t >= T1 && t < T1 + 0.25 ? '#cfd6ff' : '#ffffff'); V9.icono(g, 'play', -w / 2 + 48, h / 2 - 46, 52, '#3b53ff', { lleno: true }); g.rect(-w / 2 + 84, h / 2 - 60, masV ? 138 : 26 + 62 * V9.rnd(n, 8), 28, 14, alfa('#3b53ff', masV ? 0.55 : 0.28)) }) }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (!(j === bien[0] && i === bien[1])) cuadro(j, i)
    if (osc > 0) g.rect(0, 0, 1080, 1920, 0, alfa('#3b53ff', 0.72 * osc))
    V9.titular(g, p.a, 540, 470, { s: 156, an: 930, t0: 0.3, sel: 1.2, cs: { cur: '#ffffff', selO: 0.32 } })
    if (k <= 0) cuadro(...bien); else { const m = mix(w, 560, k), a = mix(h, 900, k), x = mix(X(bien[1]) + w / 2, 540, k), y = mix(Y[bien[0]] + h / 2, 1160, k); g.recorta(c => c.roundRect(x - m / 2, y - a / 2, m, a, mix(22, 48, k)), () => { if (t < T2 + 0.25) g.rect(x - m / 2, y - a / 2, m, a, 0, '#ffffff'); g.en(0, 0, { o: pr(t, T2 + 0.05, 0.2) }, () => { V9.foto(g, 'cafe', x - m / 2, y - a / 2, m, a); quien(g, 'Vera', x, y - a * 0.12, m * 1.1, { boca: habla(t) }) }) }) }
    V9.dm(g, p.b, 540, 1400, { a: 'c', s: 88, an: 900, t0: T2 + 0.95, tema: 'claro', c: '#ffffff' })
    V9.dedo(g, [[T1 - 0.45, [X(0) + 150, Y[1] + 210]]], { toca: T1, tf: T1 + 0.35 })
  })

  // El mismo reel llega de todos lados, cada uno con el nombre de quien lo mandó.
  pieza('r-reel-compartidos', 'reel', {
    pal: 'crema', hold: 6.4, que: 'El mismo reel reenviado por todos rodea la pregunta de quién va a atender', a: ['lo mandó|Teo', 'lo mandó|Flor', 'y ahora|¿quién *atiende?'], nombres: ['Teo', 'Flor', 'Bruno', 'Mili', 'Dani', 'Sol', 'Juan', 'Noe'],
  }, (g, t, p) => {
    const tt = [0.25, 1.55, 3.15], i = t < tt[1] ? 0 : t < tt[2] ? 1 : 2
    V9.monton(g, { t0: 0.15, n: 46, dur: 3.1, prop: 0.66, alto: [360, 480], vari: 8, giro: 13, aire: 0, hueco: { x: 540, y: 960, w: 900, h: 300 }, dib: (g, i, w, h) => {
      const a = h * 0.2, n = p.nombres[i % p.nombres.length]; g.recorta(c => c.roundRect(-w / 2, -h / 2, w, h, h * 0.075), () => { g.rect(-w / 2, -h / 2, w, h, 0, '#16191c'); V9.foto(g, 'escritorio', -w / 2, -h / 2 + a, w, h - a); g.recorta(c => c.rect(-w / 2, -h / 2 + a, w, h - a), () => quien(g, 'Leo', 0, -h * 0.03, w * 1.05, { quieta: true })); V9.cara(g, n, -w / 2 + a * 0.52, -h / 2 + a / 2, a * 0.32); tx(g, n, -w / 2 + a, -h / 2 + a / 2, a * 0.54, 600, '#ffffff', 'i'); V9.icono(g, 'play', w / 2 - a * 0.5, h / 2 - a * 0.5, a * 0.6, '#ffffff', { lleno: true }) })
    } })
    if (t >= tt[0]) V9.titular(g, p.a[i], 540, 960, { s: 176, an: 900, sel: i === 2 ? tt[2] + 0.6 : undefined })
  })

  // ══ REPARTO ══
  // El reel es una vidriera: casi todos pasan de largo; una golpea el vidrio y adentro siguen hablando.
  pieza('r-reel-sala', 'reel', {
    pal: 'escena-dm', hold: 7.4, que: 'Las burbujas pasan por delante de un reel encendido y una golpea el vidrio para preguntar', a: 'qué bueno', b: 'jaja', c: 'cómo hago|para empezar?',
  }, (g, t, p) => {
    const T = [4.35, 4.75], y = 1330, w = 620, h = 1040, m = caja(540 - w / 2, y - h, w, h), vib = T.reduce((a, q) => t < q ? a : a + 9 * sin((t - q) * 60) * Math.exp(-(t - q) * 13), 0)
    V9.piso(g, y - 40); g.elip(540, 1420, 470, 70, alfa('#ffffff', 0.5)); g.elip(540, y + 12, 370, 22, alfa('#000000', 0.2))
    g.en(540 + vib, 0, {}, c => { c.translate(-540, 0); g.rect(m.x0 - 22, m.y0 - 22, w + 44, h + 36, 58, '#121416'); V9.reel(g, 540, m.y, { w, h, radio: 40, fondo: 'escritorio', luz: 1, t0: 0, va: 8 }, b => { quien(g, 'Leo', 540, m.y0 + 330, 640, { boca: habla(t) }); pie(g, b, 260) }) })
    // tres rayitas cortas donde pega en el vidrio
    for (const q of T) { const u = t - q; if (u > 0 && u < 0.26) for (const a of [-0.62, 0, 0.62]) { const r0 = 40 + 70 * pr(u, 0, 0.26), r1 = r0 + 46 * (1 - u / 0.26); g.linea([[540 + r0 * sin(a), 1150 - r0 * cos(a)], [540 + r1 * sin(a), 1150 - r1 * cos(a)]], '#ffffff', 11) } }
    const z = 84, op = { s: z, tema: 'claro', c: '#ffffff' }
    if (t < 3) V9.personaje(g, p.a, -330, 1600, { ...op, anda: [[0.15, 1500]], paso: 700 }); if (t > 1 && t < 4.2) V9.personaje(g, p.b, 1260, 1810, { ...op, yo: false, anda: [[1.1, -300]], paso: 640 })
    if (t > 2.2) { const ac = pr(t, 3.9, 0.35, 'sua'), g1 = T.reduce((a, q) => a + tabla(t - q + 0.1, [[0, 0], [0.1, 1], [0.16, 0.9], [0.32, 0]]), 0); g.en(540, mix(1640, 1500, ac) - 34 * g1, { s: mix(1, 0.94, ac) }, () => V9.personaje(g, p.c, -960, 0, { ...op, s: 96, anda: [[2.3, 0]], paso: 640, poses: [[0, 'parado'], [5.9, 'sentado', 0.5]] })) }
  })
}
