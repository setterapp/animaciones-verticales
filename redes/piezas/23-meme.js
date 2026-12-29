// 23 · Memes secos de setters: bingo, pronóstico, cartel de días, traductor, ranking, horóscopo, buscador. Todo inventado; la broma es la situación, nunca la persona.
{ const { pieza, pr, res, mix, cl, rnd, caja, col, alfa } = V9, { min, max, sin, cos, floor, abs, PI } = Math
  V9.familia('meme', 'Memes secos de setters', 'El chiste de oficina con cara de piedra y remate de una palabra.')

  const VID = 'rgba(37,38,40,0.88)', GRIS = '#b9babd', AZUL = '#8dbbff', ROJO = '#ff3b30'
  // texto suelto con la voz de la biblioteca (Inter apretada) · an = ancho · entra = cuerpo con el que cabe en A
  const LS = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02
  const tx = (g, s, x, y, z, c, o = {}) => g.txt(s, x, y, { s: z, w: 400, f: 'i', a: 'i', c, ls: LS(z), ...o })
  const an = (s, z, w = 400) => V9.mide(s, { s: z, w, f: 'i', ls: LS(z) })
  const entra = (s, A, z, w = 400) => { for (let i = 0; i < 3; i++) z = min(z, ...[].concat(s).map(q => A / an(q, z, w) * z)); return z } // tres pasadas: el apretado cambia con el cuerpo
  // en qué paso va una lista de segundos
  const paso = (t, tt) => { let i = 0; while (i + 1 < tt.length && t >= tt[i + 1]) i++; return i }

  // ══ VIDRIO ══
  pieza('r-meme-nadie', 'meme', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Nadie dice nada, absolutamente nadie, y el grupo a las 7:00 viene con todo', a: ['nadie:', 'absolutamente nadie:', 'el grupo a las 7:00:'], b: 'vamos con todo', suma: [' ☀️', ' 💪', ' 🔥'],
  }, (g, t, p, D) => {
    const tt = [0.2, 1.25, 2.55], z = entra(p.a, 800, 78, 500), tb = 3.15, tf = D - 0.45
    V9.pon(g, caja(60, 1090, 960, 262), { t0: tt[0], tf }, () => {
      g.rect(60, 1090, 960, 262, 52, VID)
      p.a.forEach((s, i) => { const u = t - tt[i], y = 1140 + i * 81; if (u < 0) return
        tx(g, s, 104, y, z, '#ffffff', { w: 500, o: i ? cl(u / 0.12) : 1 })
        // los dos puntos quedan puestos: el cursor late dos veces, no viene nada y se apaga
        if (i < 2 && u > 0.2 && t < tt[i + 1] && (u - 0.2) % 0.5 < 0.3) g.rect(104 + an(s, z, 500) + 22, y - z * 0.5, 6, z, 3, AZUL) })
    }, 'foco')
    const n = [0.75, 1.1, 1.4].filter(q => t >= tb + q).length
    V9.wa(g, p.b + p.suma.slice(0, n).join(''), 60, 1372, { s: 74, an: 960, t0: tb, tf })
  })

  pieza('r-meme-dias-sin', 'meme', {
    sobre: true, pal: 'vidrio', hold: 5.6, que: 'Cartel de taller colgado del pecho: los días suben de a uno y vuelven a cero sin comentario', a: 'días sin que|se vaya|un setter', n: ['9', '10', '11', '0'],
  }, (g, t, p, D) => {
    const tt = [0.2, 1.1, 1.9, 3.1], i = paso(t, tt), cero = tt[3], L = p.a.split('|'), z = entra(L, 470, 88, 700), u = t - cero
    // cuelga de su cordón: el cero lo sacude y se queda quieto
    const r = 0.02 * sin((t - 0.2) * 5) * Math.exp(-(t - 0.2) * 1.6) + (u > 0 ? 0.034 * sin(u * 13) * Math.exp(-u * 3.4) : 0)
    V9.pon(g, caja(60, 1040, 960, 460), { t0: 0.2, tf: D - 0.45 }, () => g.en(540, 1010, { r }, c => {
      c.translate(-540, -1010); for (const s of [-1, 1]) g.linea([[540 + s * 170, 1030], [540 + s * 330, 1128]], '#d9d2bf', 9)
      g.rect(60, 1106, 960, 392, 30, '#f4c63d'); for (const s of [-1, 1]) g.circ(540 + s * 330, 1132, 11, '#1a1608')
      g.rect(96, 1160, 372, 302, 22, '#15120a')
      g.recorta(k => k.roundRect(96, 1160, 372, 302, 22), () => { const k = i === 1 || i === 2 ? pr(t, tt[i], 0.16, 'sua') : 1, dib = (s, y) => tx(g, s, 282, y, entra(s, 330, 286, 700), '#fbf6e6', { w: 700, a: 'c' }); if (k < 1) dib(p.n[i - 1], 1311 - 302 * k); dib(p.n[i], 1311 + 302 * (1 - k)) })
      L.forEach((s, j) => tx(g, s, 512, 1311 + (j - (L.length - 1) / 2) * z * 1.12, z, '#1a1608', { w: 700 }))
    }), 'foco')
  })

  pieza('r-meme-estado-defecto', 'meme', {
    sobre: true, pal: 'vidrio', hold: 6.2, que: 'El tilde pasa por los estados de siempre y se queda en uno que la app no trae', titulo: 'Info', a: ['Disponible', 'Ocupado', 'En el gimnasio', 'Buscando setter'],
  }, (g, t, p, D) => {
    const n = p.a.length, tt = [0, 1.05, 1.85, 3.65], i = paso(t, tt), H = 112, y0 = 1166, sube = pr(t, 2.7, 0.5, 'inout') * H * (n - 3), z = entra(p.a, 690, 80, 600), Y = j => y0 + (j + 0.5) * H - sube
    V9.pon(g, caja(60, 1090, 960, 412), { t0: 0.2, tf: D - 0.45 }, () => {
      g.rect(60, 1090, 960, 412, 56, VID); tx(g, p.titulo, 112, 1136, 52, GRIS)
      g.recorta(c => c.rect(60, y0, 960, H * 3), () => p.a.forEach((s, j) => { const si = j === i; if (j) g.rect(112, Y(j) - H / 2 - 1, 908, 2, 0, 'rgba(255,255,255,0.12)')
        tx(g, s, 112, Y(j), z, si ? '#ffffff' : GRIS, { w: si ? 600 : 400 })
        if (si) { const k = pr(t - tt[i], 0.02, 0.2, 'sua'), x = 916, y = Y(j); g.linea(V9.parcial([[x - 32, y + 2], [x - 9, y + 26], [x + 34, y - 26]], 0, i ? k : 1), '#5bbb6c', 12) } }))
    }, 'foco')
    V9.dedo(g, [[0.95, [640, y0 + H * 1.5]], [1.75, [700, y0 + H * 2.5]], [3.15, [700, y0 + H * 1.5]], [3.55, [680, y0 + H * 2.5]]], { toca: [1.05, 1.85, 3.65], tf: 3.85 })
  })

  pieza('r-meme-pronostico', 'meme', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Pronóstico del finde: el domingo no es sol ni lluvia, llueven chats', dias: ['viernes', 'sábado', 'domingo'], a: ['despejado', 'nublado', 'chats'],
  }, (g, t, p, D) => {
    const X = [220, 540, 860], tt = [0.35, 1.15, 2.1], yc = 1285, zd = entra(p.dias, 270, 64, 600), za = entra(p.a, 280, 60)
    V9.pon(g, caja(60, 1090, 960, 412), { t0: 0.2, tf: D - 0.45 }, () => {
      g.rect(60, 1090, 960, 412, 56, VID)
      p.dias.forEach((d, i) => { tx(g, d, X[i], 1145, zd, i === 2 && t > 4.4 ? '#ffffff' : GRIS, { w: 600, a: 'c' }); const u = t - tt[i]; if (u < 0) return
        g.en(X[i], yc, { s: i < 2 ? mix(0.6, 1, pr(u, 0, 0.3)) : 1, o: cl(u / 0.14) }, () => {
          if (i === 0) { for (let j = 0; j < 8; j++) { const a = j * PI / 4 + t * 0.35, r = 72 + 5 * sin(t * 2.2); g.linea([[cos(a) * r, sin(a) * r], [cos(a) * (r + 22), sin(a) * (r + 22)]], '#ffc83d', 12) } g.circ(0, 0, 50, '#ffc83d') }
          if (i === 1) { const d = 12 * sin(u * 1.3); g.circ(-46 + d, 18, 44, '#dfe4e8'); g.circ(8 + d, -14, 60, '#dfe4e8'); g.circ(62 + d, 22, 40, '#dfe4e8'); g.rect(-50 + d, 18, 116, 44, 22, '#dfe4e8') }
        })
        tx(g, p.a[i], X[i], 1444, za, '#ffffff', { a: 'c', o: cl((i === 2 ? u - 1.1 : u - 0.1) / 0.14) }) })
      // la pila del domingo: caen de a uno, cada vez más seguido, y no entran más
      for (let j = 0; j < 12; j++) { const u = t - tt[2] - 1.75 * (j / 12) ** 0.8, f = floor(j / 3), yo = j % 4 === 2; if (u < 0) continue; const y = 1374 - f * 48, x = X[2] + (j % 3 - 1) * 94 + (f % 2 ? 2 : -14); g.en(x, mix(1196, y, pr(u, 0, 0.26, 'in2')), { r: (rnd(j, 4) - 0.5) * 0.16, o: cl(u / 0.08) }, () => { g.rect(-46, -23, 92, 46, 22, yo ? '#2e8b5e' : '#eef0f1'); g.poli(yo ? [[26, 23], [50, 25], [44, 4]] : [[-26, 23], [-50, 25], [-44, 4]], yo ? '#2e8b5e' : '#eef0f1'); g.rect(-28, -5, 34 + 22 * rnd(j, 6), 10, 5, yo ? 'rgba(255,255,255,0.5)' : 'rgba(20,24,28,0.28)') }) }
    }, 'foco')
  })

  pieza('r-meme-traductor', 'meme', {
    sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'Traductor del informe al español; se tocan las flechas y se traduce al revés', de: 'informe', al: 'español', a: 'los leads vienen flojos', b: 'no los llamé',
  }, (g, t, p, D) => {
    const cam = 3.3, k = pr(t, cam, 0.5, 'inout'), y0 = 1090, yh = 1146, ya = 1272, yb = 1424, za = entra(p.a, 870, 92, 500), zb = entra(p.b, 870, 92, 500), W = 940 - 140
    V9.pon(g, caja(60, y0, 960, 412), { t0: 0.2, tf: D - 0.45 }, () => {
      g.rect(60, y0, 960, 412, 56, VID); g.rect(60, 1202, 960, 2, 0, 'rgba(255,255,255,0.14)'); g.rect(104, 1348, 872, 2, 0, 'rgba(255,255,255,0.14)')
      // los dos idiomas se cruzan por arriba y por abajo de las flechas
      const w1 = an(p.de, 62, 600) / 2, w2 = an(p.al, 62, 600) / 2, arco = 22 * sin(PI * k), o = 1 - 0.75 * sin(PI * k)
      tx(g, p.de, mix(104 + w1, 976 - w1, k), yh - arco, 62, '#ffffff', { w: 600, a: 'c', o }); tx(g, p.al, mix(976 - w2, 104 + w2, k), yh + arco, 62, '#ffffff', { w: 600, a: 'c', o })
      g.en(540, yh, { r: PI * k, s: t >= cam && t < cam + 0.16 ? 0.9 : 1 }, () => { g.circ(0, 0, 42, 'rgba(255,255,255,0.14)'); for (const s of [-1, 1]) g.linea([[-20 * s, 10 * s], [20 * s, 10 * s], [9 * s, 21 * s]], '#ffffff', 6) })
      const oo = max(0.1, 1 - 1.25 * sin(PI * k)), dib = (s, z, y, c, o, b) => tx(g, s, 104, y, z, c, { w: 500, o, b })
      dib(p.a, za, mix(ya, yb, k), col('#ffffff', AZUL, k), oo, 0)
      // la traducción se resuelve en el lugar
      const v = t - 1.35; if (v > 0) dib(p.b, zb, mix(yb, ya, k), col(AZUL, '#ffffff', k), oo * cl(v / 0.2), 22 * (1 - pr(v, 0, 0.5, 'out2')))
      else for (let i = 0; i < 3; i++) if (t > 0.65) g.circ(122 + i * 40, yb, 10, alfa(AZUL, 0.35 + 0.5 * max(0, sin(t * 9 - i))))
    }, 'foco')
    V9.dedo(g, [[cam - 0.25, [560, yh + 14]]], { toca: cam, tf: cam + 0.16 })
  })

  // ══ VENTANA ══
  pieza('r-meme-bingo', 'meme', {
    pal: 'negro-wa', hold: 7.2, que: 'Bingo del grupo en una historia: caen los clásicos, el rotulador los marca y canta antes del mediodía',
    celdas: ['se me|cortó|internet', 'me quedé|sin datos', 'mañana|lo sigo', 'estoy en|el banco', 'no me|apareció', 'era|feriado', 'me lo|anoté', 'ya le|escribo', 'justo|iba a|escribirle'],
    sale: ['5@era feriado@9:10', '0@se me cortó internet@9:40', '4@no me apareció@10:25', '8@justo iba a escribirle@11:52'], remate: '¡bingo!', nombre: 'Vera', hace: '2 h',
  }, (g, t, p) => {
    const tt = [0.5, 1.55, 2.5, 3.4], raya = 4.35, L = p.sale.map(s => s.split('@')), x0 = 104, y0 = 500, w = 872, H = 264, cw = w / 3, i = t < tt[0] ? -1 : paso(t, tt)
    V9.historia(g, 540, 960, { w: 960, h: 1660, fondo: '#2d6bff', nombre: p.nombre, hace: p.hace, n: 2, i: 1, va: 8 }, () => {
      if (i >= 0) V9.wa(g, L[i][1], 540, 300, { a: 'c', s: 74, an: 940, hora: L[i][2], t0: tt[i], entra: 'aviso' })
      g.en(540, y0 + H * 1.5, { r: -0.022 }, c => { c.translate(-540, -y0 - H * 1.5); g.rect(x0, y0, w, H * 3, 34, '#ffffff')
        for (const j of [1, 2]) { g.rect(x0 + j * cw - 2, y0, 4, H * 3, 0, '#d9e0ec'); g.rect(x0, y0 + j * H - 2, w, 4, 0, '#d9e0ec') }
        p.celdas.forEach((s, j) => { const R = s.split('|'), z = entra(R, cw - 34, 64, 600), X = x0 + (j % 3 + 0.5) * cw, Y = y0 + (floor(j / 3) + 0.5) * H; R.forEach((q, n) => tx(g, q, X, Y + (n - (R.length - 1) / 2) * z * 1.1, z, '#0b1014', { w: 600, a: 'c' })) })
        L.forEach(([n], j) => V9.rotula(g, caja(x0 + (n % 3) * cw + 52, y0 + floor(n / 3) * H + 36, cw - 104, H - 72), { t0: tt[j] + 0.38, c: ROJO, lw: 11, m: 18, sem: j }))
        g.linea(V9.parcial(V9.curva([[x0 + 20, y0 + 26], [x0 + w * 0.48, y0 + H * 1.55], [x0 + w - 14, y0 + H * 3 - 24]], 14), 0, pr(t, raya, 0.4, 'sua')), alfa(ROJO, 0.85), 14) })
      V9.aMano(g, p.remate, 540, 1418, { t0: raya + 0.5, s: 250, d: 0.42 })
    })
  })

  pieza('r-meme-ranking', 'meme', {
    pal: 'negro', hold: 7.4, que: 'Ranking de excusas: se arrastran a su puesto y dos se pelean por el primero', a: 'excusas|de la semana', op: ['mi gato', 'la compu', 'pensé que|era domingo'], nombre: 'Leo', hace: '1 h',
  }, (g, t, p) => {
    const S = [765, 1030, 1295], sx = 620, H = 204, LL = p.op.map(s => s.split('|')), z = LL.map(L => entra(L, 610, L.length > 1 ? 88 : 126, 600)), P = [ // cada una: [segundo en que llega, x, y, giro]
      [[0, 330, 1530, -5], [1.15, sx, S[0], 0], [3.75, sx, S[1], 0], [4.45, sx, S[0], 0], [5.05, sx, S[1], 0]],
      [[0, 715, 1500, 4], [1.95, sx, S[2], 0]],
      [[0, 560, 1660, -2], [2.75, sx, S[1], 0], [3.75, sx, S[0], 0], [4.45, sx, S[1], 0], [5.05, sx, S[0], 0]]]
    const pos = i => { let [, x, y, r] = P[i][0], em = 0, on = 0; P[i].slice(1).forEach(([q, X, Y, R], j) => { const d = j ? 0.36 : 0.55, k = pr(t, q - d, d, 'inout'); x += (X - x) * k; y += (Y - y) * k; r += (R - r) * k; em += (i ? 1 : -1) * sin(PI * k) * (j ? (i ? 24 : 80) : 0); on = max(on, k > 0 && k < 1 ? (j ? 0.6 : 1) : 0) }); return { x: x + em, y, r: r + em * 0.05, on } }
    V9.historia(g, 540, 960, { w: 960, h: 1660, fondo: '#ee6a2c', nombre: p.nombre, hace: p.hace, n: 3, i: 1, va: 9 }, () => {
      V9.titular(g, p.a, 540, 440, { s: 138, an: 860, w: 700, c: '#ffffff' })
      S.forEach((y, i) => { tx(g, String(i + 1), 170, y, 190, '#ffffff', { w: 700, a: 'c' }); g.rect(sx - 355, y - 118, 710, 236, 60, 'rgba(255,255,255,0.22)') })
      const Q = p.op.map((_, i) => pos(i)); [1, 0, 2].sort((a, b) => Q[a].on - Q[b].on).forEach(i => { const q = Q[i], L = LL[i], w = max(...L.map(s => an(s, z[i], 600))) + 96; g.en(q.x, q.y, { r: q.r * PI / 180, s: 1 + 0.06 * q.on }, () => { if (q.on > 0) g.rect(-w / 2, -H / 2 + 14, w, H, 48, 'rgba(0,0,0,0.28)'); g.rect(-w / 2, -H / 2, w, H, 48, '#ffffff'); L.forEach((s, j) => tx(g, s, 0, (j - (L.length - 1) / 2) * z[i] * 1.04, z[i], '#0b1014', { w: 600, a: 'c' })) }) })
      const m = i => [Q[i].x + 130, Q[i].y + 40], ley = t < 1.35 ? 0 : t < 2.1 ? 1 : 2; if (t > 0.35 && t < 5.25) V9.dedo(g, [[0, m(ley)]], { toca: [0.6, 1.4, 2.2, 3.4, 4.1, 4.7] })
      V9.rotula(g, caja(124, S[0] - 80, 92, 160), { t0: 5.55, c: '#0b1014', lw: 14, m: 18 })
    })
  })

  pieza('r-meme-expectativa', 'meme', {
    pal: 'negro', hold: 6.5, que: 'Dos historias con el mismo texto en el mismo lugar: a las 10:00 están todos, a las 18:00 no', a: 'mi equipo y yo', horas: ['10:00', '18:00'], gente: ['Sofi', 'Julián', 'Fede', 'Leo'], vos: 'vos', nombre: 'Leo',
  }, (g, t, p) => {
    const cam = 2.75, dos = t >= cam, sal = 4.35, k = pr(t, sal, 0.5, 'inout'), X = 100, Y = 520, A = 880, G = 18, h = (A - G) / 2
    const tile = (i, x, y, w, hh, o = 1) => { if (w < 4 || hh < 4) return; g.en(0, 0, { o }, () => { V9.foto(g, 'persona', x, y, w, hh, { quien: p.gente[i], r: 44, desen: 4, fy: 0.36 }); g.rect(x + 22, y + hh - 92, an(i === 3 ? p.vos : p.gente[i], 50, 600) + 44, 70, 24, 'rgba(0,0,0,0.5)'); tx(g, i === 3 ? p.vos : p.gente[i], x + 44, y + hh - 57, 50, '#ffffff', { w: 600 }) }) }
    V9.historia(g, 540, 960, { w: 960, h: 1660, fondo: dos ? '#1b1d22' : '#2b3a67', nombre: p.nombre, hace: dos ? '1 min' : '8 h', n: 2, i: dos ? 1 : 0, va: dos ? 9 : cam + 0.1, t0: dos ? cam : 0 }, () => {
      if (!dos) { [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b], i) => tile(i, X + a * (h + G), Y + b * (h + G), h, h)); const ha = [0, 2, 1, 3][paso(t, [0, 0.7, 1.3, 2])]; g.rect(X + (ha % 2) * (h + G) + 4, Y + floor(ha / 2) * (h + G) + 4, h - 8, h - 8, 40, null, '#63e08c', 9) }
      else { const x = X + (h + G) / 2; tile(2, x, Y, h, h, 1 - pr(t, sal, 0.2)); tile(3, x, mix(Y + h + G, Y + (A - h) / 2, k), h, h) } // queda uno solo, del mismo tamaño, con toda la pantalla alrededor
      V9.pegatina(g, 'texto', p.a, 540, 392, { s: 118, an: 880 })
      V9.pegatina(g, 'hora', p.horas[+dos], 780, 1480, { s: 124, t0: dos ? cam + 0.35 : 0.35 })
    })
    V9.dedo(g, [[cam - 0.22, [930, 1130]]], { toca: cam - 0.05, tf: cam + 0.12 })
  })

  // ══ MESA DE LUZ ══
  // constelaciones: estrellas y, por orden, qué se une con qué
  const CIELO = [
    { e: [[-300, 60], [60, -120], [215, -60], [290, 45]], l: [0, 1, 2, 3] },
    { e: [[-190, 250], [-215, 20], [20, -190], [235, 0], [170, 235]], l: [0, 1, 2, 3, 4], x: [1, 3] },
    { e: [[-235, 250], [-215, 120], [-290, 40], [-270, -130], [-140, -205], [150, -205], [275, -130], [290, 30], [165, 125], [-60, 130]], l: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0], p: [[-120, -40], [0, -40], [120, -40]] }]
  pieza('r-meme-horoscopo', 'meme', {
    pal: 'noche', hold: 7.8, que: 'Horóscopo solemne: una frase por signo; el último no es un signo', signos: ['aries', 'libra', 'setter'], a: ['hoy|alguien te sigue', 'hoy|alguien te *deja', 'hoy|empieza *otro'],
  }, (g, t, p, D) => {
    const tt = [0, 2.35, 4.7], i = paso(t, tt), u = t - tt[i], C = CIELO[i], cx = 540, cy = 830, e = 1.28, Q = ([x, y]) => [cx + x * e, cy + y * e], n = C.l.length
    V9.cuarto(g, { motivo: 'liso' }); for (let j = 0; j < 70; j++) g.circ(1080 * rnd(j, 1), 1900 * rnd(j, 2), 1.6 + 2.2 * rnd(j, 3), alfa('#dfe8ff', (0.16 + 0.3 * rnd(j, 5)) * (0.75 + 0.25 * sin(t * 2 + j))))
    const k = pr(u, 0.2, 1.0, 'sua'), pts = C.l.map(j => Q(C.e[j])); g.linea(V9.parcial(pts, 0, k), 'rgba(196,214,255,0.62)', 5); if (C.x && u > 1.1) g.linea(V9.parcial(C.x.map(j => Q(C.e[j])), 0, pr(u, 1.1, 0.25, 'sua')), 'rgba(196,214,255,0.62)', 5)
    const astro = ([x, y], q, r = 13) => { if (q <= 0) return; g.circ(x, y, r * 3 * q, 'rgba(196,214,255,0.13)'); g.circ(x, y, r * q, '#f4f7ff') }
    C.e.forEach((s, j) => astro(Q(s), pr(u, 0.12 + 1.0 * C.l.indexOf(j) / n, 0.22), 11 + 6 * rnd(j, i)))
    // los tres puntos se encienden al final: ahí se entiende qué dibujo era
    if (C.p) C.p.forEach((s, j) => astro(Q(s), pr(u, 1.25 + j * 0.13, 0.2), 20))
    V9.titular(g, p.signos[i], 72, 330, { a: 'i', s: 210 })
    V9.titular(g, p.a[i], 72, 1350, { a: 'i', s: 158, an: 936, t0: tt[i] + 0.55, sel: i ? tt[i] + 1.45 : undefined, modo: 'foco' })
  })

  // ══ BORRADOR ══
  pieza('r-meme-buscador', 'meme', {
    pal: 'campo-dm', hold: 6.8, que: 'Escribe «mi setter no» y las sugerencias se ponen cada vez más precisas', a: 'mi setter no', op: ['mi setter no contesta', 'mi setter no contesta el lunes', 'mi setter no contesta y se fue'],
  }, (g, t, p) => {
    const q = V9.tema(g), tec = V9.tecleo([p.a], t - 0.35, { duda: false }), fin = 0.35 + tec.fin, tt = [fin + 0.15, fin + 1.0, fin + 1.95], toca = fin + 3.05, z = entra(p.a, 780, 138), Y = i => 640 + i * 178, R = p.op.map(s => s.startsWith(p.a) ? ['… ', s.slice(p.a.length).trim()] : ['', s]), zr = entra(R.map(r => r.join('')), 795, 104, 600)
    g.fondo(q.fondo); g.rect(45, 300, 990, 214, 107, q.campo); V9.icono(g, 'lupa', 150, 407, 92, q.gr, { lw: 2.2 }); if (tec.s) tx(g, tec.s, 226, 407, z, q.tx)
    if (tec.u < 0.5 || tec.u % 1 > 0.4) g.rect(230 + (tec.s ? an(tec.s, z) : 0), 407 - z * 0.6, 9, z * 1.2, 4, q.cur)
    R.forEach(([a, b], i) => { const u = t - tt[i]; if (u < 0) return; const y = Y(i), si = i === 2 && t >= toca; if (si) g.rect(45, y - 88, 990, 176, 52, '#e3e6ea')
      g.en(0, 34 * (1 - pr(u, 0, 0.26)), { o: cl(u / 0.14) }, () => { V9.icono(g, 'lupa', 126, y, 66, q.ph, { lw: 2 }); tx(g, a, 196, y, zr, q.ph); tx(g, b, 196 + an(a, zr), y, zr, q.tx, { w: 600 }) }) })
    V9.teclado(g, 1230, { tec })
    V9.dedo(g, [[toca - 0.5, [760, 1120]], [toca - 0.05, [700, Y(2) + 24]]], { toca, tf: toca + 0.5 })
  })

  pieza('r-meme-contrasena', 'meme', {
    pal: 'campo-noche', hold: 7.6, que: 'La contraseña de la cuenta del equipo: prueba la de cada setter que pasó y todas funcionan', titulo: 'contraseña', a: ['Julian2024', 'Sofi2025', 'JulianVolvio'], ok: 'acceso correcto',
  }, (g, t, p) => {
    const q = V9.tema(g), yf = 1010, z = entra(p.a, 900, 188), L = []; let s0 = 0.4
    for (const a of p.a) { const f = s0 + V9.tecleo([a], 0, { vel: 1.8, duda: false }).fin, ok = f + 0.3, sube = ok + 0.95; L.push({ a, s0, ok, sube }); s0 = sube + 0.4 }
    const i = paso(t, L.map((l, j) => j ? L[j - 1].sube : 0)), l = L[i], tec = V9.tecleo([l.a], t - l.s0, { vel: 1.8, duda: false }), n = L.length - 1
    V9.titular(g, p.titulo, 72, 380, { a: 'i', s: 170 })
    g.rect(-60, yf - 190, 1200, 380, 0, q.campo); if (tec.s) tx(g, tec.s, 72, yf, z, q.tx)
    if (t < l.ok && (tec.u < 0.5 || tec.u % 1 > 0.4 || t < l.s0)) g.rect(78 + (tec.s ? an(tec.s, z) : 0), yf - z * 0.6, 11, z * 1.2, 4, q.cur)
    const tilde = (x, y, m, k) => g.linea(V9.parcial([[x - 0.42 * m, y + 0.02 * m], [x - 0.12 * m, y + 0.32 * m], [x + 0.44 * m, y - 0.32 * m]], 0, k), q.ac, m * 0.14)
    if (t >= l.ok) { tilde(116, 1310, 88, pr(t, l.ok, 0.22, 'sua')); tx(g, p.ok, 190, 1310, entra(p.ok, 820, 104, 600), q.ac, { w: 600, o: cl((t - l.ok) / 0.12) }) }
    // la que funcionó sube a la lista, con su tilde: ninguna se dio de baja
    L.slice(0, n).forEach((e, j) => { const k = pr(t, e.sube, 0.42, 'inout'); if (t < e.sube) return; const y = 600 + j * 128, s = mix(1, 96 / z, k); g.en(mix(72, 190, k), mix(yf, y, k), { s }, () => tx(g, e.a, 0, 0, z, col(q.tx, q.gr, k))); tilde(116, y, 70, pr(t, e.sube + 0.3, 0.2, 'sua')) })
  })

  pieza('r-meme-oferta-trabajo', 'meme', {
    pal: 'campo', hold: 6.4, que: 'El aviso de búsqueda: se cierran los requisitos de a uno hasta que queda el único que hace falta', titulo: 'busco setter', a: ['con experiencia', 'proactivo', 'resiliente', 'multitarea', 'puntual', 'que conteste'],
  }, (g, t, p) => {
    const z = 90, H = 164, G = 20, N = p.a.length, tt = [1.35, 2.0, 2.5, 2.9, 3.25].slice(0, N - 1), W = p.a.map(s => an(s, z) + 172)
    // una por renglón: dónde queda cada una cuando ya se cerraron las n primeras. La lista se cierra hacia el medio, sin cruzarse
    const orden = n => { const o = {}; for (let i = n; i < N; i++) o[i] = [540, 1130 + (i - n - (N - n - 1) / 2) * (H + G)]; return o }
    const n = tt.filter(q => t >= q).length, A = orden(max(0, n - 1)), B = orden(n), k = n ? pr(t, tt[n - 1] + 0.05, 0.28, 'inout') : 1, crece = pr(t, tt[N - 2] + 0.5, 0.5, 'inout')
    V9.titular(g, p.titulo, 540, 370, { s: 184 })
    const ficha = (i, x, y, s, o) => { if (s <= 0 || o <= 0) return; g.en(x, y, { s, o }, () => { const w = W[i] - 60 * crece; g.rect(-w / 2, -H / 2, w, H, H / 2, '#ffffff', '#d9d2c6', 3); tx(g, p.a[i], -w / 2 + 48, 0, z, '#0b1014'); if (crece < 1) g.en(w / 2 - 62, 0, { o: 1 - crece }, () => V9.icono(g, 'cruz', 0, 0, 66, i < n ? ROJO : '#8b9398', { lw: 2.4 })) }) }
    for (let i = n; i < N; i++) { const u = t - 0.25 - i * 0.07, a = A[i], b = B[i]; if (u > 0) ficha(i, mix(a[0], b[0], k), mix(a[1], b[1], k), mix(0.8, 1, pr(u, 0, 0.22)) * mix(1, min(2, 930 / (W[i] - 60)), crece), cl(u / 0.12)) }
    if (n) { const v = (t - tt[n - 1]) / 0.13, a = A[n - 1]; if (v < 1) ficha(n - 1, a[0], a[1], 1 - 0.35 * v * v, 1 - v * v) }
    const X = i => { const a = orden(i)[i]; return [a[0] + W[i] / 2 - 62, a[1] + 10] }; V9.dedo(g, [[tt[0] - 0.35, [900, 1420]], ...tt.map((q, i) => [q - 0.04, X(i)])], { toca: tt, tf: tt[N - 2] + 0.15 })
  })

  // ══ MONTÓN ══
  // placa de amanecer: cielo, sol y lomas planos. v cambia los colores y la altura del sol
  const AMAN = [['#ffb36b', '#fff0c2', '#c4573a', '#8f3a2f'], ['#8cc6e8', '#ffe38a', '#3f8a72', '#2b6653'], ['#f58f8f', '#ffe0b8', '#6a4a7d', '#4b345f'], ['#f7d154', '#ffffff', '#d9822b', '#9c5416']]
  const amanecer = (g, w, h, v, s) => { const [a, b, c, d] = AMAN[v % 4]; g.recorta(k => k.roundRect(-w / 2, -h / 2, w, h, h * 0.07), () => { g.rect(-w / 2, -h / 2, w, h, 0, a); g.circ(w * (0.22 - 0.13 * v), h * 0.17, h * 0.2, b); g.elip(-w * 0.25, h * 0.55, w * 0.6, h * 0.34, c); g.elip(w * 0.32, h * 0.62, w * 0.55, h * 0.34, d); const L = s.split('|'), z = entra(L, w * 0.86, h * 0.235, 700); L.forEach((q, i) => tx(g, q, 0, -h * 0.25 + i * z * 1.06, z, v % 4 === 3 ? '#3a1d05' : '#ffffff', { w: 700, a: 'c' })) }) }
  pieza('r-meme-hoy-si', 'meme', {
    pal: 'crema', hold: 6.6, que: 'Placas de motivación, todas con la misma frase y otro amanecer; se caen y ya es martes', placa: 'hoy es|el día', dias: ['lunes', 'martes'], a: 'hoy es el|*otro día',
  }, (g, t, p) => {
    const cae = 3.15; if (t < cae + 0.95) V9.titular(g, p.dias[t < cae ? 0 : 1], 540, 960, { s: 270 }); else V9.titular(g, p.a, 540, 960, { s: 206, sel: cae + 1.65 })
    V9.monton(g, { t0: 0.45, n: 44, dur: 1.9, prop: 1.16, alto: [250, 350], hueco: { x: 540, y: 960, w: 760, h: 190 }, aire: 28, cae, dib: (g, i, w, h) => amanecer(g, w, h, i, p.placa) })
  })

  // historia de solo texto, de las de fondo liso: barra, foto, fecha y dos palabras. Se dibuja centrada en (0, 0)
  const historieta = (g, w, h, o) => { const m = w * 0.07, L = o.a.split('|'), z = entra(L, w * 0.82, w * 0.3, 700); g.rect(-w / 2, -h / 2, w, h, w * 0.075, o.f); g.rect(-w / 2 + m, -h / 2 + m * 0.8, w - 2 * m, w * 0.016, w * 0.008, alfa(o.c, 0.85)); V9.cara(g, o.n, -w / 2 + m + w * 0.085, -h / 2 + w * 0.215, w * 0.085); tx(g, o.b, -w / 2 + m + w * 0.215, -h / 2 + w * 0.215, w * 0.12, o.c, { w: 600 }); L.forEach((q, i) => tx(g, q, 0, w * 0.06 + (i - (L.length - 1) / 2) * z * 1.04, z, o.c, { w: 700, a: 'c' })) }
  pieza('r-meme-se-busca', 'meme', {
    pal: 'gris', hold: 6.8, que: 'La misma historia publicada mil veces, año tras año; se caen todas y la primera es de 2021 y ya decía lo mismo', aviso: 'busco|setter', nombre: 'Leo', viejo: 'marzo 2021', anios: ['2022', '2023', '2024', '2025'], a: 'urgente,|*otra vez',
  }, (g, t, p) => {
    const cae = 3.1, tapa = t > 2.75 && t < cae
    // la primera, con el color ya lavado
    if (!tapa) { const k = pr(t, 0.12, 0.16); g.en(540, 730, { s: mix(1.12, 1, k), o: k }, () => historieta(g, 640, 940, { f: '#8d948f', c: '#ffffff', a: p.aviso, b: p.viejo, n: p.nombre })) }
    V9.monton(g, { id: 'sb', t0: 1.05, n: 74, dur: 1.65, prop: 0.68, alto: [440, 600], vari: 4, giro: 9, cae, dib: (g, i, w, h) => historieta(g, w, h, { f: ['#ff5a36', '#2456e6', '#0f8f5b', '#ffc83d'][i % 4], c: i % 4 === 3 ? '#1c1400' : '#ffffff', a: p.aviso, b: p.anios[i % 4], n: p.nombre }) })
    V9.titular(g, p.a, 540, 1480, { s: 184, t0: cae + 1.15, sel: cae + 1.7 })
  })

  // piezas de seis columnas que caen de a un renglón, como en el juego. e = [texto, columna, ancho, segundo en que sale, segundos por renglón]; sin segundo ya estaba
  const caida = E => { const B = E.map(([s, x, w, t0, d], i) => ({ s, x, w, i, k: [], fin: 1e9, t0 })), P = [], sobre = (b, r) => P.some(q => q.r === r && q.x < b.x + b.w && b.x < q.x + q.w)
    B.forEach((b, i) => { const d = E[i][4]; let r = 8, t = b.t0 ?? -9; if (b.t0 == null) { while (r > 0 && !sobre(b, r - 1)) r--; b.k.push([-9, r]) } else { b.k.push([t, r]); while (r > 0 && !sobre(b, r - 1)) { r--; t += d; b.k.push([t, r]) } b.cae = t } b.r = r; P.push(b)
      const F = P.filter(q => q.r === r); if (F.reduce((a, q) => a + q.w, 0) >= 6) { F.forEach(q => { q.fin = t + 0.42; P.splice(P.indexOf(q), 1) }); P.forEach(q => { if (q.r > r) { q.r--; q.k.push([t + 0.44, q.r]) } }) } }); return B }
  pieza('r-meme-excusas', 'meme', {
    pal: 'verde-hondo', hold: 6.6, que: 'Excusas que se encastran como piezas: completan una línea, desaparece y arriba ya hay otra',
    quietas: ['estaba en|el colectivo', 'mi gato', 'no lo vi', 'se me fue|el wifi'], caen: ['no me|llegó', 'ahora|voy', 'era feriado|allá', 'estaba|sin batería', 'ya le|escribo', 'se me|pasó', 'pensé que|era domingo', 'me quedé|dormido', 'justo|salía'],
  }, (g, t, p) => {
    const Q = p.quietas, C = p.caen, B = g.memo('tetris', () => caida([[Q[0], 0, 4], [Q[1], 0, 2], [Q[2], 2, 2], [Q[3], 0, 3], [C[0], 4, 2, 0.3, 0.125], [C[1], 4, 2, 2.05, 0.09], [C[2], 2, 3, 3.45, 0.06], [C[3], 0, 4, 3.8, 0.055], [C[4], 3, 2, 4.1, 0.05], [C[5], 0, 2, 4.35, 0.045], [C[6], 1, 4, 4.6, 0.045], [C[7], 2, 4, 4.85, 0.04], [C[8], 0, 3, 5.05, 0.04]])), cw = 162, H = 200, Y = r => 1640 - r * H
    g.rect(0, Y(0) + H / 2 + 6, 1080, 900, 0, '#17402f')
    for (const b of B) { if ((b.t0 ?? -9) > t || t >= b.fin) continue; let r = 0, u = 9; for (const [q, v] of b.k) if (t >= q) { r = v; u = t - q } const f = t - (b.fin - 0.34), x = 54 + b.x * cw + 6, w = b.w * cw - 12, y = Y(r) - H / 2 + 6, cae = b.cae != null && t < b.cae, lila = b.cae != null && t >= b.cae && t < b.cae + 0.09 ? 8 : 0
      if (f > 0 && floor(f / 0.08) % 2 === 1) continue; const c = f > 0 ? '#5bbb6c' : cae ? '#e0fbd4' : '#ffffff'; g.rect(x, y + lila, w, H - 12, 46, c); g.poli([[x + 10, y + H - 60 + lila], [x - 8, y + H - 13 + lila], [x + 60, y + H - 13 + lila]], c); const R = b.s.split('|'), z = entra(R, w - 60, 78, 500); R.forEach((s, n) => tx(g, s, x + w / 2, y + (H - 12) / 2 + lila + (n - (R.length - 1) / 2) * z * 1.12, z, '#0b1014', { w: 500, a: 'c' })) }
  })

  pieza('r-meme-bienvenidos', 'meme', {
    pal: 'verde', hold: 6.6, que: 'Una bienvenida por mes, bien apiladas; cada una se apaga cuando llega la siguiente', meses: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre'],
    a: ['bienvenido Fede!', 'bienvenida Sofi!', 'bienvenido Julián!', 'bienvenida Rocío!', 'bienvenido Iván!', 'bienvenida Pau!', 'bienvenido Teo!', 'bienvenida Ana!', 'bienvenido Luca!', 'bienvenida Marta!'], remate: 'gracias|por *todo',
  }, (g, t, p) => {
    const n = p.a.length, tt = p.a.map((_, i) => 0.25 + 3.1 * (i / n) ** 0.72), fin = 3.7, mitad = n / 2, Y = i => i < mitad ? 110 + i * 142 : 1268 + (i - mitad) * 142
    p.a.forEach((s, i) => { const u = t - tt[i], sig = i + 1 < n ? tt[i + 1] : fin; if (u < 0) return; const vivo = 1 - pr(t, sig, 0.16, 'lin'), y = Y(i) + 60 * (1 - pr(u, 0, 0.26, 'out5'))
      tx(g, p.meses[i], 60, y, entra(p.meses, 290, 62, 500), g.P.tx, { w: 500, o: mix(0.42, 1, vivo) }); V9.wa(g, s, 1020, y, { v: 'c', yo: true, visto: false, s: 66, an: 660, c: col('#48d980', '#ffffff', vivo), cola: vivo > 0.5, o: mix(0.55, 1, vivo) }) })
    V9.titular(g, p.remate, 540, 972, { s: 178, t0: fin + 0.35, sel: fin + 0.95 })
  })

  // pegatina de emoji con su borde blanco troquelado
  const troquel = (g, e, h) => { const c = g.c, z = h * 0.84, em = (x, y) => g.txt(e, x, y, { s: z, f: 'i', w: 400, ls: 0 }); for (let i = 0; i < 18; i++) em(cos(i * PI / 9) * h * 0.05, sin(i * PI / 9) * h * 0.05); c.save(); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#ffffff'; c.fillRect(-h, -h, 2 * h, 2 * h); c.restore(); em(0, 0) }
  pieza('r-meme-mismo-sticker', 'meme', {
    pal: 'azul', hold: 6.4, que: 'Todo el equipo aplaude el único mensaje contestado, y el aplauso lo tapa', quien: 'Fede', m: 'le contesté|a Gabi', emoji: '👏', a: '¿pero qué|*contestó?',
  }, (g, t, p) => {
    const cae = 3.35; V9.wa(g, p.m, 540, 960, { a: 'c', v: 'c', s: 138, an: 1000, grupo: p.quien, t0: 0.15, tf: cae, sale: 'cae' })
    V9.monton(g, { id: 'ap', t0: 1.15, n: 115, dur: 1.8, prop: 1.02, alto: [265, 350], giro: 26, cae, vari: 1, dib: (g, i, w, h) => troquel(g, p.emoji, h) })
    V9.titular(g, p.a, 540, 960, { s: 206, t0: cae + 0.85, sel: cae + 1.45 })
  })

  pieza('r-meme-reuniones', 'meme', {
    pal: 'crema', hold: 6.4, que: 'Reuniones para hablar de por qué no hay tiempo: se empujan en el jueves hasta reventar la semana', dias: ['lun', 'mar', 'mié', 'jueves', 'vie'],
    op: ['reunión', 'reunión de la reunión', 'pre reunión', 'post reunión', 'reunión cortita', 'otra reunión', 'por qué no hay tiempo'], a: 'jueves,|*reunión',
  }, (g, t, p) => {
    const n = p.op.length, tt = p.op.map((_, i) => 0.45 + 2.75 * (i / n) ** 0.78), W0 = 216, y0 = 440, rev = 3.55, u = t - rev, AZ = ['#1a73e8', '#3f8cf3', '#1558b8']
    if (u > 0.8) return void V9.titular(g, p.a, 540, 960, { s: 236, sel: rev + 1.45 })
    // el jueves se ensancha con cada invitación; los otros días se quedan sin lugar
    const W = tt.reduce((w, q, i) => w + (1080 - W0) / n * pr(t, q, 0.32, 'sua'), W0), w = (1080 - W) / 4, X = i => i < 4 ? i * w : 3 * w + W, tie = u > 0 ? 0 : t > 3 ? 5 * sin(t * 80) * (t - 3) / 0.55 : 0
    if (u < 0) p.dias.forEach((d, i) => { const a = i === 3 ? W : w, x = X(i); if (i) g.rect(x - 1.5, 300, 3, 1700, 0, '#d8d0c2'); const z = i === 3 ? min(190, 60 + (W - W0) * 0.15) : 60; tx(g, d, x + a / 2, 350, i === 3 ? entra(d, a - 30, z, 600) : z, i === 3 ? '#0b1014' : '#8b8475', { w: 600, a: 'c', o: i === 3 ? 1 : cl((a - 95) / 60) })
      if (i !== 3 && a > 30) [[0.1 + 0.12 * (i % 2), 0.16], [0.5 + 0.1 * (i % 3), 0.12]].forEach(([q, h]) => g.rect(x + 8, y0 + q * 1440, a - 16, h * 1440, 18, '#ddd5c6')) })
    const peso = p.op.map((_, i) => pr(t, tt[i], 0.32, 'sua')), tot = max(1, peso.reduce((a, b) => a + b, 0)), alto = min(1440, 300 + 1140 * pr(t, tt[1], 1.1, 'sua')); let y = y0
    p.op.forEach((s, i) => { const h = alto * peso[i] / tot; if (h < 6) return; const cx = X(3) + W / 2 + tie * (i % 2 ? 1 : -1), cy = y + h / 2, a = W - 16; y += h; let e = { s: 1, r: 0 }, dx = 0, dy = 0; if (u > 0) { const l = i % 2 ? 1 : -1; dx = l * 1500 * u * (0.5 + rnd(i, 2)); dy = -900 * u * (1 + rnd(i, 3)) + 4600 * u * u; e = { s: 1 + 0.25 * u, r: l * u * (0.8 + rnd(i, 4)) } }
      g.en(cx + dx, cy + dy, e, () => { g.rect(-a / 2, -h / 2 + 5, a, h - 10, 26, AZ[i % 3]); const z = entra(s, a - 60, min(118, h * 0.62), 600); if (z >= 54) tx(g, s, -a / 2 + 30, 0, z, '#ffffff', { w: 600 }); else g.rect(-a / 2 + 22, -10, a * 0.55, 20, 10, 'rgba(255,255,255,0.5)') }) })
  })

  // ══ REPARTO ══
  pieza('r-meme-maniqui', 'meme', {
    pal: 'escena', hold: 7.4, que: 'El dueño le habla un rato largo al setter; una corriente de aire lo da vuelta y era de cartón', setter: 'en eso|estoy', a: 'cómo|venimos?', b: 'tranquilo|hoy, no?',
  }, (g, t, p) => {
    const piso = 1420, z = 104, gira = 4.45, cae = 5.35, x = 292, C1 = '#c79a63', C2 = '#a67c48'
    V9.piso(g, piso)
    // el reloj cuenta el rato que lleva hablándole
    const hs = 9 + 4 * pr(t, 1.75, 1.35, 'sua'), R = 250, ry = 620, rayo = (a, l0, l1, c, w) => g.linea([[540 + sin(a) * l0, ry - cos(a) * l0], [540 + sin(a) * l1, ry - cos(a) * l1]], c, w)
    g.circ(540, ry, R, '#fbf8f0', '#a99f89', 20); for (let i = 0; i < 12; i++) rayo(i * PI / 6, R - 58, R - 34, '#8a8371', 10); rayo(hs / 6 * PI, 0, 110, '#17150f', 20); rayo(hs % 1 * PI * 2, 0, 168, '#17150f', 13)
    // cartón: de frente es una burbuja como cualquiera; de canto, dos dedos de marrón; atrás, el soporte
    const m = V9.wa(g, p.setter, 0, 0, { a: 'c', v: 'b', s: z, solo: true }), th = PI * 0.86 * pr(t, gira, 0.8, 'inout') + 0.03 * sin(t * 26) * pr(t, gira - 0.35, 0.3) * (1 - pr(t, gira, 0.2)), cs = cos(th), k = pr(t, cae, 0.42, 'in2'), reb = 0.05 * sin(PI * cl((t - cae - 0.42) / 0.16))
    g.elip(x, piso + 6, m.w * mix(0.5 * max(0.1, abs(cs)), 0.56, k), 12, 'rgba(0,0,0,0.16)')
    g.en(x, piso + 4, { sx: 1, sy: mix(1, 0.07, k) + reb }, c => { const canto = 26 * sin(th); if (canto > 12) g.rect(Math.sign(cs) * (abs(cs) * m.w / 2 - 6) - canto / 2, -m.h + 60, canto, m.h - 120, 6, C2); g.en(0, 0, { sx: cs || 0.001 }, () => { if (cs > 0) V9.wa(g, p.setter, 0, 0, { a: 'c', v: 'b', s: z })
      else { g.rect(-m.w / 2, -m.h, m.w, m.h, 90, C1); for (let i = 1; i < 6; i++) g.rect(-m.w / 2 + 16, -m.h + i * m.h / 6 - 2, m.w - 32, 4, 0, 'rgba(90,60,25,0.16)'); g.poli([[-26, -m.h * 0.8], [26, -m.h * 0.8], [84, 0], [-84, 0]], C2) } }) })
    V9.personaje(g, t < 3.25 ? p.a : p.b, 1400, piso, { s: z - 4, yo: true, visto: false, anda: [[0.15, 776]], paso: 900, poses: [[0, 'parado'], [2.0, 'sentado', 0.5], [3.25, 'parado', 0], [cae + 0.42, 'estirado', 0.08], [cae + 0.75, 'parado', 0.2]] })
  })

  pieza('r-meme-aplausos', 'meme', {
    pal: 'escena-noche', hold: 7, que: 'Entrega de premios: el empleado del mes es el teléfono, el único que estuvo prendido', titulo: 'empleado|del mes', a: 'y el premio|es para…', hora: '3:12', emoji: '👏',
  }, (g, t, p) => {
    const esc = 1290, px = 790, top = esc - 120, k = cl((t - 2.35) / 1.05), x = mix(1300, px, pr(t, 2.35, 1.05, 'lin')), sube = pr(t, 3.02, 0.3, 'out2'), y = mix(esc, top, sube) - 62 * abs(sin(k * PI * 3)), ll = 3.4, foco = V9.valor(t, [[0, 300], [0.95, 640], [1.6, 420], [2.5, px]], 0.6), piso = mix(esc, top, pr(t, 2.7, 0.4)), aire = u => max(0, sin(u))
    // el reflector busca y se queda
    g.poli([[foco * 0.3 + 330, -40], [foco * 0.3 + 420, -40], [foco + 250, piso], [foco - 250, piso]], 'rgba(255,240,205,0.13)')
    g.rect(-20, esc, 1120, 700, 0, '#0c1411'); g.rect(-20, esc, 1120, 16, 0, '#3a4c43'); g.elip(foco, esc + 8, 260, 20, 'rgba(255,240,205,0.3)')
    g.rect(px - 190, top, 380, esc - top + 6, 10, '#4a5a52'); g.rect(px - 206, top - 6, 412, 26, 8, '#66786f')
    V9.titular(g, p.titulo, 540, 400, { s: 186, t0: 0.1 })
    V9.personaje(g, p.a, 286, esc, { s: 84, visto: false, t0: 0.5, poses: [[0, 'parado'], [ll, 'estirado', 0.12], [ll + 0.3, 'parado', 0.2]] })
    const w = 236, h = w * 2.08; if (k > 0) V9.movil(g, x, y - h / 2, { w, prende: ll, pantalla: '#f3efe8' }, b => { tx(g, p.hora, b.x, b.y0 + 92, 92, '#0b1014', { w: 600, a: 'c' }); [[-1, 0.62], [1, 0.5], [-1, 0.45]].forEach(([l, a], i) => { const W2 = b.w * a, X = l < 0 ? b.x0 + 16 : b.x1 - 16 - W2; if (t > ll + 0.25 + i * 0.28) g.rect(X, b.y0 + 178 + i * 78, W2, 60, 28, l < 0 ? '#ffffff' : '#bfeeb0') }) })
    if (k > 0 && t < ll) g.rect(x - w / 2, y - h, w, h, w * 0.15, null, 'rgba(230,238,233,0.35)', 4)
    // la platea, de espaldas: aplaude desparejo
    for (let f = 0; f < 2; f++) for (let i = 0; i < 5 - f; i++) { const n = f * 5 + i, X = 110 + i * 215 + f * 108, ap = t > ll + 0.35 + 0.09 * ((n * 4) % 7), Y = 1620 + f * 190 - (ap ? 36 * aire((t - ll) * 15 + n * 1.9) * (1 - pr(t, 6.1, 0.5)) : 0); V9.wa(g, ap ? p.emoji : ' ', X, Y, { a: 'c', v: 'c', s: 108, an: 500, ancho: 200, c: n % 3 === 1 ? '#a3c9ae' : '#ccd6d0' }) }
  })
}
