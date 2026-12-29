// Familia 15: la bandeja de solicitudes de Instagram. Aceptar, eliminar, ocultas, principal y general, lo que se filtró como spam sin serlo. Conversaciones inventadas.
{ const { pieza, pr, res, mix, cl, rnd, alfa, col, caja, pon, TAU } = V9, { sin, cos, PI, min, max, floor, abs } = Math
  V9.familia('solicitud', 'Solicitudes de mensaje', 'La bandeja escondida de Instagram donde espera gente que quería comprar')

  // ── lo que comparten las piezas de este archivo ──
  const VID = 'rgba(37,38,40,0.88)', GR = '#b9babd', TINTA = '#0b1014', AZ = '#4a5dfc', ROJO = '#e5484d'
  const CAMPANA = 'M10.268 21a2 2 0 0 0 3.464 0M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326'
  const est = (z, w = 400) => ({ s: z, w, f: 'i', ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02 }), ancho = (s, z, w) => V9.mide(s, est(z, w))
  // letra suelta: a 'i' (por defecto) 'c' 'd' · talla: la letra que entra en `an` · frase: varios renglones con '|', (y) = centro del primero
  const letra = (g, s, x, y, z, c, o = {}) => g.txt(s, x, y, { ...est(z, o.w), c, a: o.a || 'i', o: o.o ?? 1 })
  const talla = (s, an, z, w) => { for (let i = 0; i < 2; i++) z *= min(1, an / max(...String(s).split('|').map(l => ancho(l, z, w)))); return z } // dos vueltas: el apretado cambia con el tamaño
  const frase = (g, s, x, y, z, c, o = {}) => s.split('|').forEach((l, i) => letra(g, l, x, y + i * z * 1.24, z, c, o))
  const paso = (t, L) => { let i = 0; while (i + 1 < L.length && t >= L[i + 1]) i++; return i }
  const tiembla = (t, t0, d = 0.42, a = 13) => { const u = (t - t0) / d; return u > 0 && u < 1 ? a * sin(u * PI * 5) * (1 - u) : 0 }
  // pantalla de la app recortada sobre el fondo, con su encabezado
  const ventana = (g, fn, y = 230, h = 1460) => { const b = caja(60, y, 960, h); g.recorta(c => c.roundRect(60, y, 960, h, 60), () => { g.rect(60, y, 960, h, 0, '#ffffff'); fn(b) }); return b }
  const titulo = (g, s, y, x = 0) => { V9.icono(g, 'atras', x + 130, y, 84, TINTA, { lw: 2.2 }); letra(g, s, x + 540, y, talla(s, 640, 78, 700), TINTA, { a: 'c', w: 700 }); g.rect(x + 60, y + 88, 960, 2, 0, '#e4e6e8') }
  const boton = (g, b, s, z, { f, c, ap }) => { g.rect(b.x0, b.y0, b.w, b.h, min(b.h * 0.3, 44), ap ? col(f, '#000000', 0.22) : f); letra(g, s, b.x, b.y, talla(s, b.w - z * 0.9, z, 600), c, { a: 'c', w: 600 }) }

  // ══ VIDRIO ══

  // El renglón más ignorado de la app: el «1» se abre y adentro hay una cara
  pieza('r-solic-asoma', 'solicitud', { sobre: true, pal: 'vidrio-dm', hold: 5.4, que: 'Se toca «Solicitudes» y el número de al lado se abre: era una persona esperando', a: 'Solicitudes', n: '1', nombre: 'Lucía', hace: 'hace 12 días' }, (g, t, p) => {
    const toca = 1.75, k = pr(t, toca + 0.08, 0.5, 'sua'), w = mix(ancho(p.a, 68) + 250, 940, k), h = mix(152, 340, k), b = caja(540 - w / 2, 1290 - h / 2, w, h), r = mix(46, 122, k), cx = b.x1 - mix(88, 172, k)
    pon(g, b, { t0: 0.2, tf: 4.95 }, () => {
      g.rect(b.x0, b.y0, w, h, mix(76, 96, k), VID); letra(g, p.a, b.x0 + 60, b.y, 68, GR, { o: 1 - pr(t, toca, 0.16) })
      const v = pr(t, toca + 0.3, 0.26); letra(g, p.nombre, b.x0 + 74, b.y - 58, talla(p.nombre, 540, 118, 600), '#ffffff', { w: 600, o: v }); letra(g, p.hace, b.x0 + 74, b.y + 66, talla(p.hace, 540, 76), GR, { o: pr(t, toca + 0.95, 0.26) })
      g.circ(cx, b.y, r, 'rgba(255,255,255,0.2)'); letra(g, p.n, cx, b.y, 60 * (r / 46), '#ffffff', { a: 'c', w: 600, o: 1 - pr(k, 0.15, 0.4, 'lin') }); g.en(0, 0, { o: pr(k, 0.2, 0.5, 'lin') }, () => V9.cara(g, p.nombre, cx, b.y, r))
    }, 'foco')
    V9.dedo(g, [[1.0, [640, 1470]], [1.62, [600, 1300]]], { toca, tf: toca + 0.2 })
  })

  // Aceptar: el botón se vuelve bandeja y el mensaje cae adentro
  pieza('r-solic-acepta', 'solicitud', { sobre: true, pal: 'vidrio-dm', hold: 6, que: 'El dedo acepta, el mensaje apagado toma color y cae en la bandeja principal', a: 'hola, me pasó tu|contacto una amiga', ops: ['Eliminar', 'Aceptar'], b: 'Principal' }, (g, t, p) => {
    const toca = 2.2, J = pr(t, toca + 0.2, 0.42, 'sua'), cae = toca + 1.25, K = pr(t, cae, 0.55, 'in2'), y0 = 1380, h = 128, z = talla(p.a, 800, 76), luz = pr(t, toca + 0.1, 0.25)
    const L = caja(70, y0, 460, h), R = caja(mix(550, 70, J), y0, mix(460, 940, J), h), o = { s: z, an: 1000, solo: true }, m = V9.dm(g, p.a, 70, 0, o)
    g.recorta(c => c.rect(0, 0, 1080, y0 - 4), () => g.en(0, 440 * K, {}, () => { const q = { ...o, solo: false, t0: 0.2, entra: 'foco' }, y = y0 - 24 - m.h; V9.dm(g, p.a, 70, y, { ...q, o: 0.62 * (1 - luz) }); if (luz > 0) V9.dm(g, p.a, 70, y, { s: z, an: 1000, tema: 'claro', c: '#ffffff', o: luz }) }))
    pon(g, caja(70, y0, 940, h), { t0: 0.55, tf: 5.55 }, () => {
      g.en(0, 0, { o: 1 - pr(t, toca + 0.1, 0.2) }, () => boton(g, L, p.ops[0], 64, { f: '#26282b', c: '#ff7a80' }))
      g.rect(R.x0, y0, R.w, h, 44, col(t >= toca && t < toca + 0.2 ? '#2a37b8' : AZ, '#26282b', J)); letra(g, p.ops[1], R.x, R.y, 64, '#ffffff', { a: 'c', w: 600, o: 1 - pr(t, toca + 0.12, 0.2) })
      letra(g, p.b, 122, R.y, 70, '#ffffff', { w: 600, o: pr(t, toca + 0.45, 0.22) }); if (t >= cae + 0.5) V9.globito(g, [[cae + 0.5, '1']], 928, R.y, { s: 54, c: AZ, t0: cae + 0.5 })
    }, 'foco')
    V9.dedo(g, [[1.2, [420, 1530]], [1.7, [370, y0 + 80]], [2.12, [790, y0 + 76]]], { toca, tf: toca + 0.22 })
  })

  // Empieza como los que se borran sin leer; el segundo renglón es un cliente
  pieza('r-solic-parece-spam', 'solicitud', { sobre: true, pal: 'vidrio-dm', hold: 6, que: 'Un mensaje que parece spam se abre y el segundo renglón es una consulta en serio', etiqueta: 'posible spam', nombre: 'Nora', a: 'Holaa bella!!', b: 'perdón, corrector.|tenés *turnos?' }, (g, t, p) => {
    const toca = 2.1, k = pr(t, toca + 0.06, 0.42, 'out5'), z = 86, P = 62, x0 = 218, zb = talla(p.b.replace('*', ''), 790 - 2 * P, z), w = mix(ancho(p.a, z), max(...p.b.replace('*', '').split('|').map(l => ancho(l, zb))), k) + 2 * P, h = mix(178, 178 + 2.5 * zb, k), y0 = 1480 - h, b = caja(x0, y0, w, h)
    pon(g, b, { t0: 0.2, tf: 5.55 }, () => {
      const f = 1 - pr(t, toca, 0.2); g.en(0, 0, { o: f }, () => { const e = ancho(p.etiqueta, 56) + 150; g.rect(x0, 1196, e, 92, 46, VID); V9.icono(g, 'prohibido', x0 + 58, 1242, 56, GR); letra(g, p.etiqueta, x0 + 104, 1242, 56, GR) })
      V9.cara(g, p.nombre, 134, 1412, 66, { tipo: 'gris' }); g.en(0, 0, { o: pr(t, toca + 0.1, 0.2) }, () => V9.cara(g, p.nombre, 134, 1412, 66))
      g.rect(x0, y0, w, h, 82, VID)
      g.recorta(c => c.roundRect(x0, y0, w, h, 82), () => { letra(g, p.a, x0 + P, y0 + 89, z, GR); if (t >= toca + 0.12) V9.titular(g, p.b, x0 + P, y0 + 152 + zb * 1.24, { a: 'i', s: zb, w: 500, an: 900, lh: 1.24, c: '#ffffff', sel: 3.6 }) })
    }, 'foco')
    V9.dedo(g, [[1.35, [760, 1530]], [1.95, [600, 1410]]], { toca, tf: toca + 0.2 })
  })

  // La fila cambia de pestaña: el segundo mensaje llega igual y ya no suena
  pieza('r-solic-principal-general', 'solicitud', { sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Un chat pasa de Principal a General: el mensaje que sigue llega igual, pero ya no suena', tabs: ['Principal', 'General'], nombre: 'Caro', a: 'quería reservar', b: 'para dos' }, (g, t, p) => {
    const s1 = 0.95, va = 2.45, s2 = 3.95, k = pr(t, va, 0.6, 'inout'), x = mix(66, 434, k), W = 580, y = 1206, H = 304, ap = pr(t, va + 0.35, 0.3), suena = u => u > 0 && u < 0.7 ? sin(u * 42) * (1 - u / 0.7) : 0, r = suena(t - s1)
    pon(g, caja(66, 1080, 948, 112), { t0: 0.2, tf: 5.7 }, () => { g.rect(66, 1080, 948, 112, 50, VID); p.tabs.forEach((s, i) => letra(g, s, i ? 784 : 296, 1134, talla(s, 400, 66, 600), i ? '#8d9094' : '#ffffff', { a: 'c', w: 600 })); g.rect(196, 1181, 200, 7, 4, '#ffffff') }, 'foco')
    pon(g, caja(x, y, W, H), { t0: 0.35, tf: 5.7 }, () => g.en(x + 7 * r, y, { s: 1 - 0.03 * sin(PI * k) }, () => {
      g.rect(0, 0, W, H, 62, VID); V9.cara(g, p.nombre, 82, 78, 46, { app: 'ig' }); letra(g, p.nombre, 146, 78, talla(p.nombre, 200, 58, 600), '#ffffff', { w: 600, o: 1 - 0.45 * ap })
      g.en(W - 74, 78, { r: 0.32 * r }, () => { g.en(0, 0, { o: 1 - ap }, () => V9.icono(g, CAMPANA, 0, 0, 68, '#ffffff', { lw: 2.1 })); g.en(0, 0, { o: ap * 0.6 }, () => V9.icono(g, 'mudo', 0, 0, 68, '#ffffff', { lw: 2.1 })) })
      const z = talla(p.a, W - 76, 76, 500), c = col('#ffffff', '#a5a7aa', ap); if (t >= s1) letra(g, p.a, 38, 174, z, c, { w: ap > 0.5 ? 400 : 500 }); if (t >= s2) letra(g, p.b, 38, 247, min(z, talla(p.b, W - 76, 76)), c, { o: pr(t, s2, 0.12, 'lin') })
    }), 'foco')
    V9.dedo(g, [[va - 0.35, [x + 250, 1400]]], { toca: va, tf: va + 0.6 }) // el dedo va pegado a la tarjeta
  })

  // Una sola palabra. Cada corte de tiempo le saca un poco de cuerpo, hasta que se confunde con los avisos de la app
  pieza('r-solic-una-palabra', 'solicitud', { sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'Una solicitud de una palabra se apaga con los días hasta quedar en gris de sistema', a: 'consulta', dias: ['ahora', 'ayer', 'hace 6 días', 'hace 12 días'] }, (g, t, p) => {
    const tt = [0, 1.9, 3.0, 4.0], i = paso(t, tt), y = 1400, zb = [170, 150, 122, 72][i], z = talla(p.a, 780, zb), w = ancho(p.a, z) + z * 1.5, h = z * 2.05, F = ['#ffffff', '#8f9398', 'rgba(70,73,77,0.9)', VID][i], C = [TINTA, '#1d2023', '#c4c7ca', GR][i], hz = 72
    pon(g, caja(540 - w / 2, y - h / 2, w, h), { t0: 0.5, tf: 6.15 }, () => { g.rect(540 - w / 2, y - h / 2, w, h, h / 2, F); letra(g, p.a, 540, y, z, C, { a: 'c' }) }, 'foco')
    const e = p.dias[i], ew = ancho(e, hz) + 108, ey = i < 3 ? 1128 : y - 172; pon(g, caja(540 - ew / 2, ey - 74, ew, 148), { t0: 0.2, tf: 6.15 }, () => { g.rect(540 - ew / 2, ey - 74, ew, 148, 74, VID); letra(g, e, 540, ey, hz, GR, { a: 'c' }) }, 'foco')
  })

  // Lo que la app ya te dice de quien escribe, dato por dato
  pieza('r-solic-de-quien', 'solicitud', { sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Debajo del mensaje, los datos que muestra la app se prenden de a uno al nombrarlos', nombre: 'Flor', a: 'hola, info?', datos: ['te sigue hace un año', 'llegó desde un anuncio', 'no tienen amigos en común'] }, (g, t, p) => {
    const tt = [1.35, 2.5, 3.7], i = t < tt[0] ? -1 : paso(t, tt), z = min(...p.datos.map(s => talla(s, 725, 72, 500))), IC = ['corazon', 'imagen', 'personas'], L = p.datos.map(s => s.split('|')), hs = L.map(l => 56 + l.length * z * 1.16), H = hs.reduce((a, b) => a + b) + 30, y0 = 1500 - H
    V9.dm(g, p.a, 110, V9.ARRIBA, { v: 'c', s: 92, cara: p.nombre, t0: 0.2, tf: 5.7, entra: 'foco' })
    pon(g, caja(70, y0, 940, H), { t0: 0.7, tf: 5.7 }, () => { g.rect(70, y0, 940, H, 70, VID); let y = y0 + 15; L.forEach((l, j) => { const c = j === i ? '#ffffff' : j < i ? '#a5a7aa' : '#5d6064', cy = y + hs[j] / 2; if (j) g.rect(226, y, 744, 2, 0, 'rgba(255,255,255,0.1)'); V9.icono(g, IC[j], 152, cy, 76, c, { lw: 2 }); l.forEach((s, m) => letra(g, s, 226, cy + (m - (l.length - 1) / 2) * z * 1.16, z, c, { w: 500 })); y += hs[j] }) }, 'foco')
  })

  // ══ VENTANA ══

  // «No hay solicitudes», dice la pantalla. Abajo de todo hay otro renglón
  pieza('r-solic-ocultas', 'solicitud', { pal: 'negro', hold: 7, que: 'La pantalla de solicitudes está vacía; el dedo entra en «ocultas» y ahí están todas', a: 'Solicitudes', vacio: 'no hay|solicitudes', b: 'ver ocultas', c: 'Ocultas', filas: ['Pau|quiero empezar|2 d', 'Iván|precio?|5 d', 'Olga|sigue el curso?|1 sem', 'Gabi|me anoto|2 sem', 'Tomás|hola!|2 sem', 'Mora|hay alguien?|3 sem'], remate: 'hay alguien?' }, (g, t, p) => {
    const toca = 2.25, fin = 4.85, k = V9.empuja(t, toca + 0.1, 0.55)
    ventana(g, b => {
      if (t >= fin) { const [n, , h] = p.filas[p.filas.length - 1].split('|'); titulo(g, n, 340); V9.dm(g, p.remate, 100, 1600, { v: 'b', s: talla(p.remate, 540, 104), cara: n, an: 860 }); return letra(g, h, 540, 1280, 64, '#80878d', { a: 'c' }) }
      if (k < 1) g.en(-300 * k, 0, {}, () => { titulo(g, p.a, 340); V9.icono(g, 'comentario', 540, 800, 210, '#c9cdd1', { lw: 1.2 }); frase(g, p.vacio, 540, 1010, talla(p.vacio, 760, 112, 500), '#80878d', { a: 'c', w: 500 }); if (t >= toca - 0.04 && t < toca + 0.4) g.rect(60, 1500, 960, 190, 0, '#eff0f2'); g.rect(60, 1498, 960, 2, 0, '#e4e6e8'); letra(g, p.b, 126, 1590, talla(p.b, 700, 78, 500), AZ, { w: 500 }); V9.icono(g, 'sigue', 940, 1590, 76, '#9aa0a5', { lw: 2.2 }) })
      if (k > 0) g.en(960 * (1 - k), 0, {}, () => { g.rect(60, b.y0, 960, b.h, 0, '#ffffff'); titulo(g, p.c, 340); p.filas.forEach((f, i) => { const y = 442 + i * 204; if (t >= fin - 0.22 && i === p.filas.length - 1) g.rect(60, y, 960, 204, 0, '#eff0f2'); V9.fila(g, { ...V9.leeFila(f), sin: 1 }, 540, y + 5, { s: 58, an: 850 }) }) })
    })
    V9.dedo(g, [[0.95, [700, 1180]], [2.05, [560, 1595]], [3.6, [620, 1300]], [4.45, [600, 1570]]], { toca: [toca, fin - 0.12], tf: fin })
  })

  // El dedo iba a borrar todo. La lista se corre un lugar y aparece alguien conocido
  pieza('r-solic-borra-todas', 'solicitud', { pal: 'negro', hold: 6.8, que: 'El dedo va a «Eliminar todas»; la lista se corre un renglón y aparece alguien conocido', a: 'Solicitudes', nombres: ['Rita', 'Bruno', 'Dani', 'Lola', 'Facu'], quien: 'Marta', m: '*soy *yo|tu alumna|del año pasado', b: 'Eliminar todas' }, (g, t, p) => {
    const corre = 2.75, H = 206, A = 392, d = A * V9.empuja(t, corre, 0.55), y0 = 442, q = 1 - 0.72 * pr(t, corre + 0.35, 0.4), yb = 1484
    ventana(g, () => {
      g.recorta(c => c.rect(60, 430, 960, yb - 430), () => {
        p.nombres.forEach((n, i) => g.en(0, 0, { o: q }, () => V9.fila(g, { nombre: n, mudo: [0.8, 0.55, 0.9, 0.4, 0.7][i], hora: `${i + 2} d` }, 540, y0 + i * H - d, { s: 58, an: 850 })))
        const y = y0 + 5 * H - d + 14, z = talla(p.m.replace(/\*/g, ''), 650, 76); V9.cara(g, p.quien, 178, y + 118, 78); letra(g, p.quien, 290, y + 48, 70, TINTA, { w: 600 }); V9.titular(g, p.m, 290, y + 94 + z * 0.61 * p.m.split('|').length, { a: 'i', s: z, w: 400, an: 660, lh: 1.22, c: TINTA, sel: corre + 1.7, cs: { cur: '#1d6bd9', selO: 0.27 } })
      })
      titulo(g, p.a, 340); g.rect(60, yb, 960, 260, 0, '#ffffff'); g.rect(60, yb, 960, 2, 0, '#e4e6e8'); const cerca = pr(t, 1.9, 0.4) * (1 - pr(t, corre + 0.55, 0.4)); boton(g, caja(110, yb + 40, 860, 132), p.b, 76, { f: col('#eff0f2', '#dfe0e4', cerca), c: ROJO })
    })
    // se acerca, frena a un dedo de tocar, y se va por abajo
    V9.dedo(g, [[0.8, [800, 1040]], [1.7, [660, 1420]], [2.45, [600, 1560]], [corre + 1.0, [720, 1640]], [corre + 1.5, [980, 1960]]], { tf: corre + 1.5, r: 64 })
  })

  // Se lee sin aceptar, pero el campo no contesta hasta que aceptás
  pieza('r-solic-previa', 'solicitud', { pal: 'negro', hold: 7, que: 'El campo está trabado hasta que se acepta la solicitud; recién ahí se puede contestar', nombre: 'Pau', a: 'hola, vi tu anuncio', a2: 'queda lugar?', nota: 'si aceptás, puede ver|que lo leíste', ops: ['Eliminar', 'Aceptar'], b: 'dale, contame' }, (g, t, p) => {
    const t1 = 1.3, t2 = 1.95, ac = 3.0, k = pr(t, ac + 0.15, 0.42, 'in2'), esc = ac + 1.0, yc = 1590, dx = tiembla(t, t1) + tiembla(t, t2)
    ventana(g, b => {
      V9.icono(g, 'atras', 130, 340, 84, TINTA, { lw: 2.2 }); V9.cara(g, p.nombre, 252, 340, 66); letra(g, p.nombre, 346, 340, talla(p.nombre, 560, 78, 600), TINTA, { w: 600 }); g.rect(60, 428, 960, 2, 0, '#e4e6e8')
      const m = V9.dm(g, p.a, 104, 500, { s: talla(p.a, 700, 80), an: 860 }), n = V9.dm(g, p.a2, 104, m.y1 + 20, { s: talla(p.a2, 700, 80), an: 860 })
      // la hoja de aceptar se esconde por detrás del campo
      if (k < 1) g.en(0, 620 * k, {}, () => { g.rect(60, 1040, 960, 470, 0, '#ffffff'); g.rect(60, 1040, 960, 2, 0, '#e4e6e8'); frase(g, p.nota, 540, 1128, talla(p.nota, 820, 74), '#6d7479', { a: 'c' }); boton(g, caja(100, 1312, 430, 144), p.ops[0], 72, { f: '#eff0f2', c: ROJO }); boton(g, caja(550, 1312, 430, 144), p.ops[1], 72, { f: AZ, c: '#ffffff', ap: t >= ac }) })
      g.rect(60, yc - 96, 960, 220, 0, '#ffffff')
      const c = t < ac + 0.2 ? null : V9.campo(g, 540, yc, { s: 66, an: 880, escribe: esc, vel: 1.5, pasos: [p.b], envia: true }), en = c ? c.envia + 0.2 : 99
      if (t >= en) V9.dm(g, p.b, 976, n.y1 + 60, { yo: true, s: talla(p.b, 700, 88), an: 860, t0: en })
      if (!c) g.en(dx, 0, {}, () => { g.rect(100, yc - 70, 880, 140, 70, '#f1f2f4'); V9.icono(g, 'candado', 182, yc, 64, abs(dx) > 0.5 ? ROJO : '#80878d', { lw: 2 }); letra(g, 'Mensaje…', 244, yc, 66, '#a9aeb3') })
    })
    V9.dedo(g, [[0.65, [760, 900]], [1.18, [560, yc + 10]], [2.8, [780, 1400]]], { toca: [t1, t2, ac], tf: ac + 0.2 })
  })

  // ══ MESA DE LUZ ══

  // La luz por debajo de la puerta era un mensaje
  pieza('r-solic-rendija', 'solicitud', { pal: 'noche-dm', hold: 6.8, que: 'Una rendija de luz bajo la puerta es una solicitud; cuando abren, ya se apagó', a: 'hola, hay lugar|en el grupo?' }, (g, t, p) => {
    const piso = 1210, on = V9.prende(t, 0.5) * (1 - pr(t, 4.0, 0.1, 'lin')) * (0.94 + 0.06 * sin(t * 5)), abre = pr(t, 4.7, 0.95, 'inout'), LUZ = '#dfe8ff', w = 640
    V9.cuarto(g, { motivo: 'liso' }); g.rect(0, piso, 1080, 720, 0, '#07090b')
    V9.puerta(g, 540, piso, { w, h: 920, abre, c: '#262f36', marco: '#11161a', luz: '#1c252c', bisagra: 'd', dentro: () => { g.rect(0, piso - 190, 1080, 200, 0, '#0c1013'); V9.dm(g, p.a, 540, piso - 70, { a: 'c', v: 'b', s: talla(p.a, 460, 74), an: 700, c: '#3a464f' }) } })
    if (on > 0.01) {
      const sp = g.sprite('rendija', 1080, 710, c => { const q = c.createLinearGradient(0, 0, 0, 710);[[0, 0.6], [0.12, 0.3], [0.55, 0.12], [1, 0]].forEach(([a, o]) => q.addColorStop(a, alfa(LUZ, o))); g.poli([[220, 0], [860, 0], [1080, 710], [0, 710]], q) })
      V9.resplandor(g, caja(540 - w / 2, piso - 14, w, 16), on, { alcance: 150, fuerza: 0.5, c: LUZ }); g.pega(sp, 0, piso, on); g.rect(540 - w / 2, piso - 13, w, 15, 0, alfa('#ffffff', on))
      g.en(540, 1440, { sy: 0.9, o: on }, () => V9.titular(g, p.a, 0, 0, { s: 118, w: 500, an: 740, c: '#ffffff', t0: 1.0, modo: 'foco' }))
    }
  })

  // La misma mesa, tres luces. Alguien pasa el trapo, corre el mensaje y lo vuelve a dejar donde estaba
  pieza('r-solic-doce-dias', 'solicitud', { pal: 'amanecer-dm', hold: 7, que: 'Una solicitud sobre la mesa con la luz de distintos días; el trapo la corre y la deja igual', nombre: 'Gabi', a: 'hola! seguís|con lugares?', dias: ['hace 1 día', 'hace 6 días', 'hace 12 días'], b: 'ah, tenía esto' }, (g, t, p) => {
    const tt = [0, 1.75, 4.2], i = paso(t, tt), P = g.P, y = 860, z = talla(p.a, 640, 108), zt = min(...p.dias.map(s => talla(s, 936, 190, 560)))
    g.P = V9.PAL[['amanecer-dm', 'domingo', 'noche-dm'][i]]; V9.cuarto(g, { motivo: ['ventana', 'persiana', 'ventana'][i], y: 1300, x: 620 })
    // el trapo cruza la mesa por encima del mensaje, lo corre un poco, vuelve y lo deja donde estaba
    const e = pr(t, 2.3, 0.62, 'inout') - pr(t, 3.1, 0.62, 'inout'), ent = pr(t, 2.0, 0.3), sale = pr(t, 3.68, 0.4, 'in2'), tx = mix(-460, -190, ent) + 1010 * e - 420 * sale, emp = pr(e, 0.1, 0.8, 'lin'), polvo = [0, 0.4, 0.42][i]
    if (polvo) for (let j = 0; j < 90; j++) { const X = 40 + 1000 * rnd(j, 1), Y = 560 + 1040 * rnd(j, 2); if (i === 1 && t > 2.3 && Y > y - 90 && Y < y + 420 && X < mix(-190, 820, pr(t, 2.3, 0.62, 'inout')) + 180) continue; g.circ(X, Y, 3 + 5 * rnd(j, 3), alfa(i === 1 ? '#5d4a22' : '#8d979d', polvo * (0.3 + 0.5 * rnd(j, 4)))) }
    if (i === 2) V9.resplandor(g, caja(80, y, 800, 300), 1, { alcance: 420, fuerza: 0.22, c: '#dfe6f0' })
    g.en(70 + 64 * emp, y + 26 * emp, { r: 0.07 * emp }, () => V9.dm(g, p.a, 0, 0, { s: z, cara: p.nombre, an: 900, tema: 'claro', c: '#ffffff', app: 'ig', t0: 0.35, entra: 'pega' }))
    if (i === 1 && t < 4.1) g.en(tx, y + 170, { r: -0.12 + 0.1 * sin(t * 9) * ent * (1 - sale) }, () => { // rejilla de cocina: blanca, a cuadros rojos, con el borde ondeado
      const O = []; for (let j = 0; j < 72; j++) { const a = j / 72 * TAU, m = max(abs(cos(a)), abs(sin(a))), q = 1 / m * (1 + 0.018 * sin(j * 1.7 + t * 6)); O.push([210 * cos(a) * min(q, 1.32), 250 * sin(a) * min(q, 1.32)]) }
      g.poli(O.map(([a, b]) => [a + 10, b + 16]), 'rgba(50,34,8,0.2)'); g.poli(O, '#f7f3ea'); g.recorta(c => { c.beginPath(); O.forEach(([a, b], j) => j ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath() }, () => { for (let j = -4; j < 5; j++) { g.rect(j * 72 - 18, -340, 36, 680, 0, 'rgba(200,62,48,0.5)'); g.rect(-300, j * 72 - 18, 600, 36, 0, 'rgba(200,62,48,0.5)') } }) })
    V9.titular(g, p.dias[i], 72, 400, { a: 'i', s: zt }); if (i === 2) V9.dm(g, p.b, 1010, y + 436, { yo: true, s: talla(p.b, 700, 112), an: 960, t0: 5.4, app: 'ig' }); g.P = P
  })

  // ══ BORRADOR ══

  // Tres disculpas y una pregunta. Se borran de abajo hacia arriba y queda la primera línea
  pieza('r-solic-te-acepto', 'solicitud', { pal: 'campo-dm', hold: 7, que: 'Escribió una pregunta y tres disculpas; borra de abajo hacia arriba y manda solo la pregunta', a: 'seguís buscando?', b: ['perdón la demora', 'no me salen|estos avisos', 'mil disculpas'] }, (g, t, p) => {
    const L = [p.a, ...p.b], todo = L.join('|'), z = min(...L.map(s => talla(s, 840, 122))), G = [todo, 1.15]; for (let i = p.b.length - 1; i >= 0; i--) G.push('<' + (p.b[i].length + 1), i ? 0.4 : 0.85)
    const ya = V9.tecleo([todo]).fin, k = V9.tecleo(G, t + ya), env = k.fin - ya, ido = t >= env, s = ido ? '' : k.s, R = V9.renglones(s || ' ', 1e6, z), lh = 1.26, n = V9.valor(t, [[0, L.join('|').split('|').length], ...k.E.map((e, i) => [e[0] - ya, e[1].split('|').length, i]).filter((e, i, A) => i && e[1] !== A[i - 1][1] && e[0] > 0)], 0.2, 'sua'), y1 = 1080, h = n * lh * z + 100, y0 = y1 - h, q = V9.tema(g)
    V9.fondoChat(g); if (ido) V9.dm(g, p.a, 1020, y0 - 70 + (1 - pr(t, env, 0.3, 'expo')) * 330, { yo: true, v: 'b', s: talla(p.a, 740, 112), an: 980 })
    g.rect(0, y0 - 40, 1080, 1000, 0, '#ffffff'); g.rect(50, y0, 980, h, 74, '#f1f2f4')
    const Y = j => y1 - 50 - (R.n - j - 0.5) * lh * z; g.recorta(c => c.rect(50, y0, 980, h), () => R.L.forEach((l, j) => letra(g, l.s, 112, Y(j), z, q.tx))); if (ido) letra(g, 'Mensaje…', 122, y1 - 50 - lh * z / 2, z, q.ph)
    const u = k.u; if (ido || u < 0.52 || (u - 0.52) % 1 > 0.4) g.rect(112 + (ido ? 0 : R.L[R.n - 1].w) + 5, Y(R.n - 1) - z * 0.62, 9, z * 1.24, 4, q.cur)
    V9.teclado(g, 1230, { tec: ido ? null : k }); g.en(0, 0, { o: ido ? 1 - pr(t, env, 0.2) : 1 }, () => { g.rect(848, 1096, 182, 112, 56, t > env - 0.24 ? '#a9b6ff' : AZ); V9.icono(g, 'avion', 939, 1152, 62, '#ffffff', { lw: 2 }) })
  })

  // ══ MONTÓN ══

  // Todas grises. Una se enciende y el resto se apaga: ahora se ve cuál era
  pieza('r-solic-pila-gris', 'solicitud', { pal: 'gris', hold: 6.4, que: 'Solicitudes grises que se encajan; a una se le prende la foto y todas las demás se apagan', a: 'una de estas|*compraba', nombre: 'Dana', m: 'quiero empezar' }, (g, t, p) => {
    const luz = 2.85, k = pr(t, luz, 0.4, 'sua'), W = 800, H = 320, on = t >= luz
    const tarj = (w, h, o = {}) => { g.rect(-w / 2, -h / 2, w, h, h * 0.2, o.f || '#f8f9fa'); const r = h * 0.27, x = -w / 2 + h * 0.2 + r; V9.cara(g, o.n, x, 0, r, o.n ? {} : { tipo: 'gris', app: 'ig' }); const X = x + r + h * 0.17, A = w / 2 - X - h * 0.22; if (o.n) { letra(g, o.n, X, -h * 0.17, h * 0.26, TINTA, { w: 600 }); letra(g, o.m, X, h * 0.17, talla(o.m, A, h * 0.24), TINTA) } else { g.rect(X, -h * 0.2, A * 0.45, h * 0.13, h, '#a4abb1'); g.rect(X, h * 0.07, A * 0.9, h * 0.13, h, '#cdd2d6') } }
    V9.monton(g, { t0: 0.15, n: 36, dur: 2.1, prop: 2.5, alto: [150, 215], giro: 5, hueco: { x: 540, y: 560, w: 900, h: 300 }, aire: 40, dib: (q, i, w, h) => tarj(w, h) })
    if (k > 0) g.rect(0, 0, 1080, 1920, 0, alfa('#0a0c0f', 0.9 * k)); if (on) V9.resplandor(g, caja(140, 1070, W, H), V9.prende(t, luz), { alcance: 520, fuerza: 0.4, c: '#e6ebff' })
    if (t >= 0.9) g.en(540, 1230, { r: -0.02, s: on ? 1 : 0.94 + 0.06 * pr(t, 0.9, 0.2) }, () => tarj(W, H, on ? { n: p.nombre, m: p.m, f: '#ffffff' } : {}))
    V9.titular(g, p.a, 540, 560, { s: 168, an: 900, c: col('#0b1014', '#ffffff', k), tt: [0.3, luz + 0.75], sel: luz + 1.4, cs: { cur: '#3d8bff', selO: 0.5 } })
  })

  // Botones sin mensaje: así se decide cuando nadie lee
  pieza('r-solic-botones', 'solicitud', { pal: 'crema', hold: 6.6, que: 'Una pila de «Aceptar» y «Eliminar» sin mensaje se cae y quedan dos para elegir', ops: ['Eliminar', 'Aceptar'], a: '¿leíste|qué *decía?' }, (g, t, p) => {
    const cae = 2.35, B = [caja(60, 1110, 470, 200), caja(550, 1110, 470, 200)], X = V9.valor(t, [[0, 790], [4.45, 300], [5.2, 790], [5.75, 540]], 0.42, 'sua')
    const bot = (b, i) => boton(g, b, p.ops[i], b.h * 0.46, i ? { f: AZ, c: '#ffffff' } : { f: '#ffffff', c: ROJO })
    B.forEach((b, i) => pon(g, b, { t0: 0.1 + i * 0.22, entra: 'pega' }, () => bot(b, i)))
    V9.monton(g, { t0: 0.3, n: 58, dur: 1.6, prop: 2.7, alto: [104, 158], vari: 2, giro: 9, hueco: { x: 540, y: 1210, w: 960, h: 200 }, aire: 22, cae, dib: (q, i, w, h) => bot(caja(-w / 2, -h / 2, w, h), i % 2) })
    V9.titular(g, p.a, 540, 620, { s: 218, an: 930, t0: cae + 0.8, sel: cae + 1.55, modo: 'seca' }); V9.dedo(g, [[3.75, [X, 1240]]], { r: 66 })
  })

  // Cada nombre pesa. La línea aguanta hasta que no aguanta
  pieza('r-solic-nombres', 'solicitud', { pal: 'azul', hold: 7, que: 'Nombres que se apilan como ladrillos sobre el renglón «Solicitudes» hasta que la línea cede', a: 'Solicitudes', filas: ['Pau Gabi Iván', 'Olga Bruno Ana', 'Tomás Rita Teo', 'Nico Marta Eva', 'Dani Lola Facu', 'Iris Mateo Pía'], b: 'y vos buscando|*clientes' }, (g, t, p) => {
    const piso = 1330, H = 124, rompe = 4.05, z = 78, N = p.filas.map(f => f.split(' ')), n = N.flat().length, at = i => 0.35 + 3.05 * (i / n) ** 0.72, u = t - rompe
    const cae = [...Array(n).keys()].reduce((a, i) => a + pr(t, at(i) + 0.26, 0.2), 0) / n, golpes = [...Array(n).keys()].reduce((a, i) => a + (t > at(i) + 0.26 ? 9 * Math.exp(-(t - at(i) - 0.26) * 14) * cos((t - at(i)) * 40) : 0), 0), comba = u < 0 ? 118 * cae ** 1.7 + golpes + tiembla(t, rompe - 0.5, 0.5, 5) : 118, sag = x => comba * max(0, 1 - ((x - 540) / 480) ** 2)
    const cai = (x, d, fn) => { const q = max(0, u - d); g.en(x, piso + 2600 * q * q, { r: (x < 540 ? 1 : -1) * 0.5 * q }, fn) }
    if (u < 1.2) {
      let i = 0; N.forEach((f, j) => { const w0 = f.map(s => ancho(s, z, 600) + 90), ex = (944 - (f.length - 1) * 10 - w0.reduce((a, b) => a + b)) / f.length; let x = 68; f.forEach((s, m) => { const w = w0[m] + ex, X = x + w / 2, q = pr(t, at(i), 0.28, 'in2'), v = i; x += w + 10; i++; if (t < at(v)) return; const y = -(j + 0.5) * (H + 8) - 12 + sag(X) - (1 - q) * (piso - (j + 1) * H + 200), giro = -2 * comba * (X - 540) / 480 ** 2 * 0.7; cai(X, 0.02 * j + 0.05 * rnd(v, 5), () => g.en(0, y, { r: giro * q }, () => { g.rect(-w / 2, -H / 2, w, H, 40, v % 4 === 1 ? '#dfe4ff' : '#ffffff'); letra(g, s, 0, 0, z, TINTA, { a: 'c', w: 600 }) })) }) })
      // la línea, entera y después en dos
      const tramo = (a, b) => { const P = []; for (let j = 0; j <= 14; j++) { const x = mix(a, b, j / 14); P.push([x, sag(x)]) } return P }
      if (u < 0) g.en(0, piso, {}, () => g.linea(tramo(60, 1020), '#ffffff', 14)); else for (const [a, b, s] of [[60, 536, 1], [544, 1020, -1]]) g.en(s > 0 ? 60 : 1020, piso + 2300 * max(0, u - 0.12) ** 2, { r: s * 1.5 * pr(u, 0, 0.5, 'in2') }, () => g.linea(tramo(a, b).map(([x, y]) => [x - (s > 0 ? 60 : 1020), y]), '#ffffff', 14))
      g.en(540, piso + 250 + 2600 * max(0, u - 0.1) ** 2, { r: 0.3 * max(0, u - 0.1) }, () => letra(g, p.a, 0, 0, talla(p.a, 900, 150, 600), '#ffffff', { a: 'c', w: 600 }))
    }
    V9.titular(g, p.b, 540, 900, { s: 190, an: 940, t0: rompe + 0.85, modo: 'foco', sel: rompe + 1.7, cs: { cur: '#ffffff', selO: 0.3 } })
  })

  // ══ REPARTO ══

  // alguien que cruza una puerta: por fuera se corta en el marco, por el hueco se sigue viendo · lado: de dónde viene (-1 izquierda, 1 derecha)
  const cruza = (g, x, piso, o, lado, quien) => { V9.puerta(g, x, piso, { ...o, dentro: quien }); g.recorta(c => lado < 0 ? c.rect(-900, 0, x - o.w / 2 + 900, 1920) : c.rect(x + o.w / 2, 0, 1600, 1920), quien) }
  const BL = { app: 'ig', c: '#ffffff', tema: 'claro' }

  // Dos pisos, dos puertas. Arriba se avanza; abajo alguien junta polvo
  pieza('r-solic-sala-de-espera', 'solicitud', { pal: 'escena-dm', hold: 7, que: 'En la puerta «principal» la cola avanza; en la de «solicitudes» alguien espera cubierto de polvo', tit: ['principal', 'solicitudes'], cola: ['hola!', 'info', 'precio?', 'me anoto'], a: 'yo vine|el lunes' }, (g, t, p) => {
    const p1 = 880, p2 = 1610, dx = 235, o = { w: 290, h: 440 }, T = [0.9, 2.3, 3.6, 4.9], z = 80, abre = T.reduce((a, q) => a + pr(t, q - 0.2, 0.25, 'sua') - pr(t, q + 0.62, 0.28, 'sua'), 0), gz = min(...p.tit.map(s => talla(s, 640, 118, 600)))
    g.rect(0, p1, 1080, 80, 0, '#aeb5bd'); letra(g, p.tit[0], 90, 330, gz, g.P.tx, { w: 600 })
    // cada uno entra cuando le toca y los de atrás corren un lugar
    const W = p.cola.map(s => ancho(s, z) + z * 1.72), lugar = (i, j) => { let x = 432; for (let m = j; m < i; m++) x += W[m] + 20; return x + W[i] / 2 }
    const gente = () => p.cola.forEach((s, i) => { if (t > T[i] + 0.95) return; const an = []; T.forEach((q, j) => { if (j < i) an.push([q + 0.35 + 0.1 * (i - j), lugar(i, j + 1)]); else if (j === i) an.push([q, dx - 60]) }); V9.personaje(g, s, lugar(i, 0), p1, { ...BL, s: z, anda: an, paso: 620 }) })
    cruza(g, dx, p1, { ...o, abre, c: '#8f99a4', marco: '#6d7782', luz: '#fff6df' }, 1, gente)
    // el piso de abajo va después: tapa la luz que cae de la puerta de arriba
    g.rect(0, 960, 1080, 960, 0, '#cfd4da'); g.rect(0, p2, 1080, 400, 0, '#aeb5bd'); letra(g, p.tit[1], 90, 1065, gz, g.P.mu, { w: 600 })
    V9.puerta(g, dx, p2, { ...o, c: '#a3abb3', marco: '#858e97' })
    // abajo: el polvo se junta de a poco y le hicieron una telaraña
    const m = V9.personaje(g, p.a, 700, p2, { ...BL, c: col('#ffffff', '#c9c8c3', pr(t, 0, 5, 'lin')), s: talla(p.a, 380, 108), poses: [[0, 'sentado'], [3.1, 'flojo', 0.8]] }), k = 0.45 + 0.55 * pr(t, 0.4, 5.2, 'lin')
    for (let j = 0; j < 46; j++) { const a = rnd(j, 1), v = cl((k - rnd(j, 6) * 0.8) * 4); g.elip(m.x0 + 60 + (m.w - 120) * a, m.y0 + 14 + 30 * rnd(j, 2) + (34 + 52 * a) * pr(t, 3.1, 0.8, 'sua'), (10 + 20 * rnd(j, 3)) * v, (6 + 7 * rnd(j, 4)) * v, alfa('#8b8981', 0.75)) }
    const A = [1080, 1240]; for (const [x, y] of [[m.x1 - 6, m.y + 10], [m.x1 - 30, m.y0 + 70], [980, 1240], [1080, 1420]]) g.linea([A, [x, y]], 'rgba(255,255,255,0.75)', 3); for (const e of [0.3, 0.55, 0.8]) g.linea([[980, 1240], [m.x1 - 30, m.y0 + 70], [m.x1 - 6, m.y + 10], [1080, 1420]].map(([x, y]) => [mix(A[0], x, e), mix(A[1], y, e)]), 'rgba(255,255,255,0.7)', 3, undefined)
  })

  // El que cuida la puerta busca un nombre. El motivo pesa más que la lista
  pieza('r-solic-portero', 'solicitud', { pal: 'escena-noche', hold: 7, que: 'El portero no encuentra el nombre en la lista; la burbuja dice a qué viene y la dejan pasar', a: 'tu nombre?', b: 'no estoy,|vengo a comprar', c: 'pasá' }, (g, t, p) => {
    const alto = 1090, bajo = 1560, mira = 1.35, dice = 3.15, pasa = 4.35, sube = 5.05, abre = pr(t, pasa + 0.15, 0.6, 'sua'), dx = 420, w = 560
    g.rect(0, alto, 1080, 900, 0, '#141f1b'); for (let i = 0; i < 3; i++) { g.rect(-20, alto + i * 116, 960 + i * 50, 116, 0, ['#33443d', '#2b3a34', '#24312c'][i]); g.rect(-20, alto + i * 116, 960 + i * 50, 8, 0, '#4a5e55') } g.rect(0, alto + 348, 1080, 600, 0, '#111a17')
    const k = pr(t, sube, 0.95, 'inout'), x = mix(450, dx - 10, k), y = mix(bajo, alto - 4, k) - 34 * abs(sin(k * PI * 3)), sc = mix(1, 0.66, k), lead = () => g.en(x, y, { s: sc }, () => V9.personaje(g, p.b, 0, 0, { ...BL, s: talla(p.b, 620, 88) }))
    V9.puerta(g, dx, alto, { w, h: 740, abre, bisagra: 'd', luz: '#f0d08c', dentro: () => { if (k >= 1) g.en(0, 0, { o: 1 - pr(t, sube + 1.05, 0.35) }, lead) } })
    // portero y lista
    V9.personaje(g, t < pasa ? p.a : p.c, dx + 20, alto, { yo: true, app: 'ig', s: 100, anda: [[pasa, 856]], paso: 900 })
    const l = pr(t, mira - 0.35, 0.3) * (1 - pr(t, dice + 0.55, 0.25)); if (l > 0) g.en(800, alto - 330, { r: 0.07, s: mix(0.7, 1, l), o: l }, () => { g.rect(-130, -190, 260, 350, 26, '#f4f1e8'); g.rect(-50, -212, 100, 44, 14, '#8a9a90'); const j = min(4, floor((t - mira) / 0.34)); for (let i = 0; i < 5; i++) { if (i === j) g.rect(-112, -140 + i * 56, 224, 50, 12, alfa(AZ, 0.28)); g.rect(-92, -126 + i * 56, [170, 120, 150, 95, 135][i], 22, 11, '#a9a698') } })
    if (t < dice) V9.personaje(g, '', -200, bajo, { ...BL, s: 88, mudo: [1], an: 330, anda: [[0.25, 300]], paso: 800 }); else if (k < 1) lead()
  })

  // Prueba con traje, prueba con cariño. Entra cuando va al grano
  pieza('r-solic-se-disfraza', 'solicitud', { pal: 'escena', hold: 7.4, que: 'La misma burbuja prueba entrar con tres tonos: formal, cariñosa y corta; con la última le abren y le contestan', a: ['Estimado,|le consulto', 'holis!', 'cuánto|sale?'], b: 'ahora sí' }, (g, t, p) => {
    const piso = 1470, T = [0.1, 2.25, 4.3], i = paso(t, T), dx = 845, w = 370, abre = pr(t, 5.35, 0.55, 'sua'), entra = 6.4, toc = T[i] + 0.8, golpea = [toc, toc + 0.24].reduce((a, q) => a + (t > q - 0.1 && t < q + 0.14 ? sin((t - q + 0.1) / 0.24 * PI) : 0), 0)
    V9.piso(g, piso); const s = p.a[i], z = talla(s, 440, 124), W = max(...s.split('|').map(l => ancho(l, z))) + z * 1.72, x1 = dx - w / 2 - 26 - W / 2, an = [[T[i], x1]]; if (i < 2) an.push([T[i] + 1.5, -420]); else an.push([entra, dx + 480])
    const yo = () => { const m = V9.personaje(g, s, -420, piso, { ...BL, s: z, anda: an, paso: 1300, poses: 'parado' }) // golpea con el cuerpo
      if (i === 0) g.en(m.x - m.w * 0.18, m.y0 + 8, { r: -0.1 }, () => { g.rect(-100, -14, 200, 22, 11, '#211e18'); g.rect(-64, -132, 128, 124, [12, 12, 0, 0], '#211e18'); g.rect(-64, -44, 128, 24, 0, '#8a3a2e') }); if (i === 1) g.en(m.x1 - 96, m.y0 - 8, { r: 0.24, s: 1 + 0.05 * sin(t * 9) }, () => V9.icono(g, 'corazon', 0, 0, 130, '#ff3040', { lleno: true })) }
    cruza(g, dx + 5 * golpea, piso, { w, h: 1190, abre, bisagra: 'd', c: '#b9a98a', marco: '#8d7f63', luz: '#f2d78f' }, -1, () => g.en(26 * golpea, 0, {}, yo))
    // la voz de adentro, al lado de la puerta abierta
    V9.dm(g, p.b, dx - w / 2 - 60, 430, { yo: true, s: talla(p.b, 400, 118), an: 620, app: 'ig', t0: 5.65, entra: 'pega' })
    if (t > toc - 0.05 && t < toc + 0.5) for (const [a, b] of [[-46, -70], [0, -96], [46, -70]]) g.linea([[dx - 90 + a * 0.6, 1130 + b * 0.6], [dx - 90 + a, 1130 + b]], '#7a6c50', 11)
  })

  // «Después las veo» tiene un costo: el bulto crece hasta que hay que pasarle por arriba
  pieza('r-solic-debajo-alfombra', 'solicitud', { pal: 'escena-domingo', hold: 7, que: 'Barre mensajes debajo de la alfombra; el bulto crece hasta que hay que treparlo', a: 'después|las veo', m: ['hola', 'info?', 'precio?'], b: 'estamos|acá abajo' }, (g, t, p) => {
    const piso = 1560, T = [0.3, 1.5, 2.7], i = paso(t, T), go = 4.55, H = 40 + [150, 230, 480].reduce((a, h, j) => a + h * res(t, T[j] + 0.62, 2.2, 0.6), 0), x0 = 450, cx = 770, an = mix(210, 300, cl(H / 860)), alt = x => { const q = pr(x, x0, 330, 'sua') ** 0.8; return min(piso - 26, mix(piso - 26, piso - 34 - H * Math.exp(-(((x - cx) / an) ** 2)), q)) }
    // de cerca mientras parece poca cosa; el corte a general muestra el bulto
    V9.plano(g, [[0, [424, 1236], 1.42], [2.45, null]], () => {
    V9.piso(g, piso); const L = []; for (let j = 0; j <= 60; j++) { const x = mix(x0, 1130, j / 60); L.push([x, alt(x)]) }
    // la mano que barre: avanza, empuja, vuelve
    const u = t - T[i], a = t < T[0] ? 0 : pr(u, 0, 0.62, 'inout') - pr(u, 0.75, 0.45, 'sua'), z = talla(p.a, 230, 92), bx = 212 + 90 * a, esc = 372 + 170 * a
    // trepa por la ladera: el cuerpo sigue la pendiente y llega derecho a la cima
    const k = cl((t - go) / 1.75), pie = [[bx, piso], ...L.filter(q => q[0] <= cx).map(([x, y]) => [x, y - 6])], largo = pie.reduce((a, q, j) => a + (j ? Math.hypot(q[0] - pie[j - 1][0], q[1] - pie[j - 1][1]) : 0), 0); let X0 = bx, Y = piso, falta = largo * k; for (let j = 1; j < pie.length && falta > 0; j++) { const [ax, ay] = pie[j - 1], [cx1, cy1] = pie[j], d = Math.hypot(cx1 - ax, cy1 - ay), q = cl(falta / d); X0 = mix(ax, cx1, q); Y = mix(ay, cy1, q); falta -= d }
    const pend = X0 < x0 ? 0 : 0.4 * Math.atan2(alt(X0 + 30) - alt(X0 - 30), 60) * (1 - pr(t, go + 1.45, 0.3, 'sua')), barre = () => g.en(X0, Y - abs(sin(k * PI * 6)) * 20, { r: pend }, () => V9.personaje(g, p.a, 0, 0, { yo: true, app: 'ig', s: z, sombra: Y > piso - 5 }))
    if (t < go) barre()
    if (t < go - 0.5) { g.linea([[bx + 60, piso - 460], [esc, piso - 70]], '#6b5228', 20); g.poli([[esc - 34, piso - 92], [esc + 30, piso - 78], [esc + 74, piso - 2], [esc - 60, piso - 2]], '#e2b64e'); g.linea([[esc - 36, piso - 88], [esc + 32, piso - 74]], '#8a3a2e', 16) }
    p.m.forEach((s, j) => { const v = t - T[j], q = pr(v, 0.12, 0.5, 'inout'), X = mix(470, 700, q); if (t < (j ? T[j - 1] + 1.0 : 0.05) || v > 0.7) return; g.recorta(c => c.rect(0, 0, mix(1080, x0 + 80, pr(v, 0.3, 0.2)), 1920), () => V9.dm(g, s, X, piso - 2, { ...BL, a: 'c', v: 'b', s: 56, t0: j ? T[j - 1] + 1.0 : 0.05, entra: 'pega', r: 0.1 * sin(q * 9) })) })
    g.poli([...L, [1130, piso + 10], [x0, piso + 10]], '#8c3b2e'); g.linea(L, '#a9503f', 16); for (let j = 0; j < 7; j++) g.rect(x0 - 26, piso - 24 + j * 5, 28, 3, 0, '#e8d9b8')
    if (t >= 3.6) V9.titular(g, p.b, cx + 44, piso - H * 0.25, { s: 104, an: 400, w: 600, c: '#ffffff', t0: 3.6, modo: 'foco' })
    if (t >= go) barre()
    })
  })

  // La luz pasa de largo por todos y se frena en el único que levanta la mano
  pieza('r-solic-linterna', 'solicitud', { pal: 'escena-noche', hold: 7, que: 'Una linterna recorre estantes con burbujas dormidas y se frena en una que levanta la mano', a: 'llegué en marzo', b: 'todavía quiero', mano: '✋' }, (g, t, p) => {
    const para = 3.55, dice = 5.0, S = [560, 900, 1240, 1580], z = talla(p.a, 520, 84), LX = V9.valor(t, [[0, -200], [0.25, 260], [0.95, 830], [1.65, 250], [2.4, 820], [2.95, 480], [para - 0.35, 540]], 0.6, 'sua'), LY = V9.valor(t, [[0, 460], [1.15, 800], [1.95, 1470], [2.75, 1120]], 0.6, 'sua'), r = mix(250, 420, pr(t, para, 0.45, 'sua')) + 5 * sin(t * 3)
    const escena = () => { g.rect(0, 0, 1080, 1920, 0, '#5c564a'); for (const x of [70, 1010]) g.rect(x - 16, 250, 32, 1670, 0, '#3f3a31')
      S.forEach((y, j) => { g.rect(40, y, 1000, 34, 6, '#a88f63'); g.rect(40, y + 34, 1000, 12, 0, '#6f5d3d'); if (j === 2) return;[[250, 0.9, 260], [560, 0.6, 210], [840, 1, 270]].forEach(([x, m, an], i) => V9.personaje(g, '', x + 30 * (rnd(j, i) - 0.5), y, { ...BL, c: '#d9d6cd', s: 62, mudo: i === j % 3 ? [m, m * 0.6] : [m], an, poses: 'dormido' })) })
      V9.personaje(g, t < dice ? p.a : p.b, 540, S[2], { ...BL, s: z, reac: t >= para + 0.45 ? p.mano : undefined, reacT: para + 0.45, poses: [[0, 'dormido'], [para + 0.1, 'estirado', 0.3], [para + 0.5, 'parado', 0.25]] }) }
    escena(); const q = g.c.createRadialGradient(LX, LY, r * 0.74, LX, LY, r);[[0, 0], [0.4, 0.22], [0.75, 0.72], [1, 0.93]].forEach(([e, o]) => q.addColorStop(e, `rgba(5,9,8,${o})`)); g.rect(0, 0, 1080, 1920, 0, q)
  })
}
