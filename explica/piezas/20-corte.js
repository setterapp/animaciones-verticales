// Familia 20 · Cortes transversales: abrir algo al medio y recorrer lo que hay adentro
{ const { pieza, familia, nuevo, pr, va, mix, cl, rnd, vida, paso, curva, bez, punto, pRect, pRedondo, pElipse, pSuave, TINTA, CREMA } = V9, { abs, sin, cos, min, max, floor, round, sqrt, PI } = Math, TAU = PI * 2, F = 'corte'
  familia(F, 'Cortes transversales', 'Un edificio, una cabeza, un durazno, un colchón: se abren al medio y lo que importa estaba adentro.')

  const golpe = (t, s, d = 0.16) => t > s && t < s + d ? sin((t - s) / d * PI) : 0
  const ondas = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(mix(a, b, i / n), i / n))
  const tx = (g, s, x, y, z, o = {}) => g.txt(s, x, y, { f: 'n', w: 700, s: o.an ? g.entra(s, o.an, z, { f: o.f || 'n', w: o.w || 700 }) : z, ...o })
  // un caño, un hilo o un túnel: línea gruesa con contorno. solo: 'fuera' | 'dentro' para juntar varios sin costuras
  const tubo = (g, pts, w, tono, solo) => { if (pts.length < 2) return; if (solo !== 'dentro') g.linea(pts, TINTA, w + 13); if (solo !== 'fuera') g.linea(pts, g.tono(tono), w) }

  // ── 1 · edificio: un área por piso. El ascensor sube hasta el piso que nadie sabe de quién es
  { const YB = i => 1760 - i * 466, yc = t => mix(mix(YB(0), YB(1), va(t, 0.7, 0.85, 'sua')), YB(2) + 34, va(t, 1.9, 0.9, 'sua')) + golpe(t, 2.8, 0.2) * 16
    pieza('x-cort-edificio', F, { pal: 'petroleo', hold: 6.3, que: 'Edificio en corte: el ascensor sube con el lead y se queda en un piso a oscuras, entre los chats y la agenda', pisos: ['Contenido', 'Chats', '¿?', 'Agenda'] }, (g, t, p) => {
      const Y = yc(t), v = vida(t, { llega: 3, espera: 1.7, fin: 'pierde' })
      g.camara([[0, 560, 1490, 1.28], [0.65, 560, 1060, 1.28, 0.95, 'sua'], [1.85, 560, 640, 1.28, 1, 'sua'], [3.75, 540, 830, 0.88, 1.35, 'abre']], () => {
        g.piso(1796); g.forma(pRect(230, -200, 170, 100), 'claro', { som: [-16, 0] }); g.trazo([[840, -100], [840, -250]], { lw: 8 })
        g.forma(pRect(110, -104, 860, 1900), 'tema', { som: [-22, 0] }); g.forma(pRect(740, -68, 194, 1828), 'segundo', { som: [30, 0], den: 0.2 })
        p.pisos.forEach((s, i) => { const y = YB(i), o = i === 2; g.forma(pRect(146, y - 430, 558, 430), o ? 'tinta' : 'papel', o ? { sem: i } : { som: [0, 30], den: 0.2, sem: i }); g.forma(pRect(700, y - 240, 44, 240), o ? 'tinta' : 'papel', { lw: 5 })
          o ? g.txt(s, 425, y - 215, { f: 'k', w: 700, s: 210, c: CREMA }) : tx(g, s, 180, y - 368, 68, { a: 'i', an: 480 }) })
        g.objeto('reel', 270, YB(0) - 152, { s: 178, r: -3 }); g.objeto('reel', 460, YB(0) - 134, { s: 158, r: 2 })
        g.objeto('escritorio', 400, YB(1) - 84, { s: 336 }); g.setter(350, YB(1) - 168 - 46, 88); g.objeto('sobre', 500, YB(1) - 168 - 36, { s: 108 })
        g.objeto('agenda', 425, YB(3) - 160, { s: 320, cols: [0, 0, 0, 0, 0] })
        g.trazo([[837, -60], [837, Y - 236]], { lw: 7 }); g.forma(pRect(754, Y - 236, 166, 236), 'papel', { som: [-14, 0], den: 0.2 }); g.trazo([[837, Y - 230], [837, Y - 150]], { lw: 4, c: g.P.mu })
        g.ficha(mix(600, 837, va(t, -0.15, 0.7, 'borde')), (t < 0.6 ? YB(0) : Y) - 60, 54, v)
      }, { acerca: 0.004 })
    }) }

  // ── 2 · la cabeza como mueble: se abre, tres cajones, se cierra. Afuera no queda ninguna copia
  { const CAB = pSuave([[384, 1560], [392, 1390], [318, 1250], [262, 1020], [296, 780], [440, 622], [640, 586], [800, 660], [872, 810], [884, 930], [952, 1070], [890, 1104], [896, 1200], [846, 1302], [708, 1330], [704, 1560]], 6), XH = 262, CY = 1040
    pieza('x-cort-cabeza', F, { pal: 'verde', hold: 5.7, que: 'Una cabeza de perfil se abre como un mueble con tres cajones y se cierra: afuera no quedó nada', cajones: ['Guion', 'Precios', 'Quién es quién'], tit: 'Todo tu negocio|está *acá' }, (g, t, p) => {
      const a = 1.98 * (va(t, 0.2, 0.75, 'viaje') - va(t, 3, 0.34, 'in2')), ca = cos(a), sa = sin(a), pan = ([x, y]) => { const u = x - XH; return [XH + u * ca, CY + (y - CY) * (1 + 0.16 * sa * u / 690)] }, z = golpe(t, 3.34, 0.14)
      g.camara([[0, 540, 960, 1]], () => {
        g.piso(1620); g.en(z * 6, 0, {}, () => {
          g.forma(pRect(330, 1556, 430, 66), 'tinta'); g.forma(CAB, 'papel', { som: [-34, 0], den: 0.2 })
          if (a > 0.01) {
            g.recorta(c => { CAB.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath() }, () => { for (const y of [676, 872, 1068, 1264]) g.forma(pRect(200, y - 10, 800, 20), 'claro', { lw: 5 }) })
            p.cajones.forEach((s, i) => { const k = va(t, 1.05 + i * 0.5, 0.26, 'junta') - va(t, 2.66, 0.22, 'in2'), y = 774 + i * 196, e = 1 + 0.13 * k; g.dib(584, y + 22 * k, { s: e }, () => { if (k > 0.05) { g.forma([[-216, -78], [216, -78], [204, -78 - 58 * k], [-204, -78 - 58 * k]], 'papel', { lw: 5, som: [0, 14] }); for (const q of [-120, -20, 90]) g.trazo([[q, -78 - 46 * k], [q + 70, -78 - 46 * k]], { lw: 5 }) } g.forma(pRect(-222, -78, 444, 156), 'tema', { som: [-16, -14] }); g.forma(pRect(-186, -46, 372, 92), 'papel', { lw: 5 }); tx(g, s, 0, 0, 74, { an: 336, c: TINTA, w: 800 }) }) }) }
          g.forma(CAB.map(pan), ca > 0 ? 'tema' : 'claro', { som: ca > 0 ? [-34 * ca, 0] : null, den: 0.3 }) })
      }, { acerca: 0.006 })
      g.titular(p.tit, 90, 230, { t0: 3.5, clave: 4.2 })
    }) }

  // ── 3 · estratos: la pala baja por la bandeja. Cada capa aplasta más; la pregunta de abajo sigue entera
  nuevo('20-pala', { w: 260, h: 900, dib(g) { g.forma(pRect(-20, -450, 40, 620), 'claro', { lw: 5 }); g.forma(pRedondo(-80, -470, 160, 44, 20), 'tinta', { lw: 5 }); g.forma(pSuave([[-110, 150], [0, 140], [110, 150], [112, 300], [70, 400], [0, 450], [-70, 400], [-112, 300]], 5), 'segundo', { som: [-22, 0] }) } })
  { const Y = [560, 1460, 2360], ola = (y, s) => ondas(-80, 1160, 14, x => [x, y + 20 * sin(x / 150 + s) + 12 * sin(x / 61 + s * 2)]), capa = (y, s) => [...ola(y, s), [1160, 3700], [-80, 3700]], T = [[0.75, 620], [1.05, 330], [2.05, 480], [2.35, 420], [3.05, 270]]
    const hondo = t => 640 + T.reduce((a, [s, d]) => a + d * va(t, s, 0.32, 'junta'), 0)
    pieza('x-cort-estratos', F, { pal: 'rojo', hold: 5.9, que: 'La bandeja como suelo en corte: una pala baja capa por capa hasta los mensajes de enero, aplastados', capas: ['hoy', 'marzo', '*enero'], hoy: ['hola, precio?', 'me pasás info?'], marzo: ['cómo es?', 'sigue en pie?'], enero: '¿todavía hay lugar?' }, (g, t, p) => {
      const h = hondo(t), hoja = (s, x, y, w, sy, r, e) => { g.en(x, y, { sy, r }, () => { g.forma(pRect(-w / 2, -62, w, 124), 'papel', { som: [-12, -10], den: 0.25, sem: x }); g.txt(s, 0, 0, { f: 'n', w: 700, s: g.entra(s, w - 60, 72), c: TINTA }) }); g.en(x - w / 2 - 66, y + 62 * sy - 44 * sy, { sy }, () => g.ficha(0, 0, 44, e)) }
      g.camara([[0, 540, 900, 1], [0.8, 540, 1010, 1, 0.5], [1.5, 540, 1800, 1, 1, 'sua'], [2.75, 540, 2760, 1, 1.05, 'sua']], () => {
        for (let i = 0; i < 16; i++) { const x = 20 + i * 70, y = Y[0] + 20 * sin(x / 150) + 12 * sin(x / 61); for (const d of [-16, 0, 14]) g.trazo([[x, y + 4], [x + d, y - 34 - 14 * rnd(i, 2)]], { lw: 5 }) }
        g.forma(capa(Y[0], 0), 'segundo'); g.forma(capa(Y[1], 2), 'claro', { sem: 2 }); g.forma(capa(Y[2], 4), 'tema', { sem: 4, som: [0, 40] })
        for (let i = 0; i < 26; i++) { const y = 640 + i * 68, x = rnd(i, 4) * 700 + 30; if (abs(y - 1010) > 260 && abs(y - 1860) > 270) g.trazo([[x, y], [x + 30 + 40 * rnd(i, 5), y + 4]], { lw: 5, c: g.P.mu, fija: true }) }
        // el pozo y la pala
        g.forma(pRect(850, 552, 180, h - 552), 'papel', { som: [26, 0], den: 0.3 }); g.poli([[840, 500], [1040, 500], [1026, 566], [854, 566]], g.P.bg); const u = T.reduce((a, [s]) => a + golpe(t, s + 0.3, 0.16), 0); g.objeto('20-pala', 940, h - 330 - 60 * T.reduce((a, [s]) => a + golpe(t, s - 0.2, 0.3), 0) + u * 8, { s: 170 })
        const [a, b] = p.capas; g.txt(a, 80, 730, { f: 'k', w: 700, s: g.entra(a, 660, 170, { f: 'k', w: 700 }), a: 'i', c: TINTA }); hoja(p.hoy[0], 500, 970, 520, 1, -0.04, {}); hoja(p.hoy[1], 440, 1210, 480, 1, 0.03, {})
        g.txt(b, 80, 1640, { f: 'k', w: 700, s: g.entra(b, 660, 170, { f: 'k', w: 700 }), a: 'i', c: TINTA }); hoja(p.marzo[0], 520, 1860, 500, 0.74, 0.03, { e: 'espera', k: 0.5 }); hoja(p.marzo[1], 460, 2070, 500, 0.62, -0.02, { e: 'espera', k: 0.75 })
        // lo de enero: finito como hojaldre, salvo una
        for (let i = 0; i < 15; i++) { const y = 2640 + i * 22 + (i > 5 ? 340 : 0), w = 300 + 380 * rnd(i, 7), x = 90 + (700 - w) * rnd(i, 8); g.forma(pRect(x, y, w, 13), i % 3 ? 'papel' : 'segundo', { lw: 4, sem: i }); if (i % 4 === 1) g.forma(pElipse(x + w * 0.4, y - 6, 40, 9, 20), 'papel', { lw: 4, sem: i }) }
        g.con('cartulina', () => { g.titular(p.capas[2], 80, 2520, { t0: 3.1, clave: 3.15, s: 150 }); g.recorte(454, 2940, { t0: 3.75, modo: 'corta', r: -2 }, () => { g.forma(pRect(-370, -80, 740, 160), 'papel'); g.txt(p.enero, 0, 0, { f: 'n', w: 700, s: g.entra(p.enero, 660, 92), c: TINTA }) }) })
      })
    }) }

  // ── 4 · hormiguero: arriba un reel quieto; abajo, una galería por conversación
  { const S = 640, TR = curva([[470, 600], [480, 730], [560, 860], [500, 1010], [540, 1170], [470, 1330], [560, 1500], [500, 1700], [540, 2020]], 12), LT = [...TR, ...curva([[540, 2020], [500, 2200], [560, 2400]], 8).slice(1)], C = [[232, 850, 176, 96, 0.17], [838, 900, 190, 98, 0.21], [230, 1130, 180, 100, 0.37], [846, 1190, 186, 100, 0.42], [226, 1410, 180, 100, 0.55], [840, 1470, 190, 100, 0.62], [250, 1690, 190, 96, 0.76], [828, 1744, 190, 96, 0.8]]
    const RAMA = C.map(([x, y, a, , k]) => { const q = punto(TR, k), s = x < 540 ? 1 : -1; return bez(q, [mix(q[0], x, 0.4), q[1] + 40], [x + s * a * 1.1, y + 10], [x + s * a * 0.6, y + 4], 18) })
    pieza('x-cort-hormiguero', F, { pal: 'azul', hold: 6.2, que: 'Un reel apoyado en el pasto; la cámara baja y abajo hay un hormiguero de conversaciones', tit: 'Abajo de|un reel|*tranquilo', chats: ['precio?', 'cómo es?', 'hola?', 'me sirve?', 'info pls', 'desde cuándo?', 'sigue en pie?', 'es online?'] }, (g, t, p) => {
      g.camara([[0, 720, 470, 1.75], [1.15, 540, 1340, 1.1, 1.75, 'mesa'], [3.15, 540, 960, 1, 1.25, 'abre']], () => {
        for (let i = 0; i < 30; i++) { const x = i * 40 - 20; for (const d of [-12, 8]) g.trazo([[x, S + 6], [x + d + 5 * sin(t * 1.6 + i * 0.5), S - 30 - 22 * rnd(i, 3)]], { lw: 5 }) }
        g.forma([...ondas(-80, 1160, 16, x => [x, S + 9 * sin(x / 90)]), [1160, 2700], [-80, 2700]], 'tema', { som: [0, 26], den: 0.3 })
        for (let i = 0; i < 34; i++) { const x = rnd(i, 1) * 1080, y = 720 + rnd(i, 2) * 1180; g.circ(x, y, 5 + 6 * rnd(i, 3), g.tono('oscuro')) }
        const L = [LT, ...RAMA]; L.forEach(q => tubo(g, q, 62, 'papel', 'fuera')); C.forEach(([x, y, a, b], i) => g.forma(pSuave(ondas(0, 9, 9, j => [x + cos(j / 10 * TAU) * a * (0.95 + 0.12 * rnd(j, i)), y + sin(j / 10 * TAU) * b * (0.95 + 0.14 * rnd(j, i + 9))]), 5), 'papel', { sem: i, som: [0, 14], den: 0.2 })); L.forEach(q => tubo(g, q, 62, 'papel', 'dentro'))
        g.poli([[440, 560], [500, 560], [504, S + 14], [438, S + 14]], g.P.bg)
        // bajan sin parar; la que tiene cámara dobla y se queda
        for (let i = 0; i < 42; i++) { const u = (t + 4.2 - i * 0.24) * 0.24; if (u < 0 || u > 1) continue; const q = punto(LT, u); g.ficha(q[0], q[1], 21) }
        C.forEach(([x, y, a], i) => { g.ficha(x - a * 0.62, y + 2, 25, vida(t, { llega: -0.8 + i * 0.3, espera: 9 })); tx(g, p.chats[i], x - a * 0.62 + 40, y, 56, { a: 'i', an: a * 1.22, c: TINTA }) })
        g.objeto('reel', 770, S - 172, { s: 204, r: 4 })
      })
      g.titular(p.tit, 80, 180, { t0: 3.9, clave: 4.5, s: 112, an: 560 })
    }) }

  // ── 5 · mostrador: de frente, impecable. Gira y el corte muestra lo que hay de tu lado
  pieza('x-cort-mostrador', F, { pal: 'verde', hold: 6.6, que: 'Un mostrador impecable de frente gira y muestra en corte los estantes desbordados del otro lado', a: 'Del lado|del *lead', b: 'De tu *lado', caja: 'sin leer' }, (g, t, p) => {
    const a = PI / 2 * va(t, 1.25, 1, 'viaje'), W = 820 * cos(a), D = 720 * sin(a), x0 = 540 - (W + D) / 2 + 20 * sin(a), xs = x0 + W, Y0 = 800, Y1 = 1540, tiem = paso(t, 12)
    g.camara([[0, 540, 960, 1], [2.3, 560, 960, 1.42, 0.6, 'viaje'], [2.95, 560, 1290, 1.42, 1, 'sua'], [4.25, 540, 960, 1, 0.95, 'abre']], () => {
      g.piso(Y1)
      if (D > 2) g.en(xs, 0, { sx: sin(a) }, () => {
        g.forma(pRect(0, Y0, 720, Y1 - Y0), 'segundo', { lw: 5, som: [60, 0], den: 0.25 }); g.forma(pRect(0, Y0, 46, Y1 - Y0), 'tema', { rayas: 0.22 }); for (const y of [1040, 1290, Y1 - 24]) g.forma(pRect(40, y, 680, 26), 'tema', { lw: 5 })
        g.objeto('telefono', 200, 966, { s: 200, k: 0.4 * (floor(tiem * 6) % 3 > 0), suena: t > 1.6 }); for (let i = 0; i < 9; i++) g.forma(pRect(370 + 14 * rnd(i, 2), 1016 - i * 19, 290, 20), i % 3 ? 'papel' : 'claro', { lw: 4, sem: i })
        g.objeto('libreta', 156, 1190, { s: 148, r: -4 }); g.objeto('libreta', 290, 1196, { s: 140, r: 9 }); for (let i = 0; i < 6; i++) g.objeto('sobre', 420 + 50 * i + 10 * rnd(i, 4), 1238 - 34 * (i % 3) - 10, { s: 150, r: (rnd(i, 6) - 0.5) * 46 })
        g.objeto('caja', 380, 1430, { s: 470, k: 1, tx: p.caja, capa: 'atras' }); for (let i = 0; i < 13; i++) g.ficha(230 + (i % 7) * 50 + (i > 6 ? 24 : 0), 1360 - (i > 6 ? 38 : 0) + 6 * rnd(i, 3), 27, { e: i % 3 ? 'perdida' : 'espera', k: 0.8 }); g.objeto('caja', 380, 1430, { s: 470, k: 1, tx: p.caja, capa: 'delante' })
      })
      if (W > 2) g.en(x0, 0, { sx: cos(a) }, () => { g.forma(pRect(0, Y0, 820, Y1 - Y0), 'tema', { som: [-30, 0] }); for (const x of [60, 310, 560]) { g.trazo([[x, 890], [x + 200, 890], [x + 200, 1480], [x, 1480], [x, 890]], { lw: 5 }) } })
      g.forma(pRect(x0 - 36, 764, W + D + 72, 50), 'papel', { som: [0, -16] })
      g.objeto('timbre', mix(540, x0 + 110, sin(a)), 706, { s: 190 })
      g.ficha(mix(270, x0 - 88, sin(a)), mix(690, Y1 - 60, va(t, 1.25, 1, 'viaje')), 60, vida(t, { llega: 0.4, espera: 9 }))
    })
    g.titular(p.a, 90, 230, { t0: 0.05, clave: 0.5, tf: 1.25 }); g.titular(p.b, 90, 230, { t0: 4.55, clave: 5, s: 150 })
  })

  // ── 6 · barco: arriba sol y contenido; dos pisos más abajo, los que reman esperan el golpe del tambor
  { const casco = m => pSuave([[96 + m, 780], [104 + m, 1080], [140 + m, 1420], [262 + m * 0.8, 1760 - m * 0.6], [540, 1880 - m], [818 - m * 0.8, 1760 - m * 0.6], [940 - m, 1420], [976 - m, 1080], [984 - m, 780]], 6, false), BOMBO = [3.15, 3.75, 4.35], G = PI / 180
    pieza('x-cort-barco', F, { pal: 'azul', hold: 6.8, que: 'Un barco en corte: en cubierta el contenido al sol; dos pisos abajo, los remos esperan el golpe del tambor', a: 'Arriba se ve|el contenido', b: 'Abajo se *rema', cajas: ['reels', 'historias'] }, (g, t, p) => {
      const rema = BOMBO.reduce((s, b) => s + va(t, b, 0.26, 'junta') - va(t, b + 0.26, 0.34, 'sua'), 0), bal = 5 * sin(t * 1.5)
      const mar = (y, s, tono) => g.forma([...ondas(-120, 1200, 22, x => [x, y + 16 * sin(x / 62 + s + t * 1.4)]), [1200, 2900], [-120, 2900]], tono, { lw: 5 })
      g.camara([[0, 540, 640, 1.1], [1.45, 540, 1110, 1.1, 0.85, 'sua'], [2.35, 540, 1530, 1, 0.9, 'sua']], () => {
        g.forma(pElipse(850, 330, 96, 96, 40), 'claro'); for (let i = 0; i < 12; i++) { const q = i / 12 * TAU + paso(t, 4) * 0.12; g.trazo([[850 + cos(q) * 122, 330 + sin(q) * 122], [850 + cos(q) * 158, 330 + sin(q) * 158]], { lw: 8 }) }
        mar(1190, 0, 'claro')
        g.en(0, bal, {}, () => {
          g.forma([...casco(0)], 'tema', { som: [-24, 0] }); g.forma([...casco(46)], 'papel', { som: [0, 60], den: 0.2 }); g.forma(pRect(70, 742, 940, 44), 'tema', { som: [0, -14] }); g.forma(pRect(150, 1236, 780, 36), 'tema', { lw: 5 })
          // cubierta
          g.objeto('reel', 480, 556, { s: 210 }); g.trazo([[480, 730], [480, 744]], { lw: 9 }); g.trazo([[250, 740], [250, 480]], { lw: 10 }); g.forma([...pElipse(250, 500, 150, 96, 20, PI, TAU)], 'tema', { som: [-20, 0] }); g.objeto('silla', 760, 640, { s: 100 })
          for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; g.txt('♪', 640 + 26 * sin(u * 6 + i), 640 - 150 * u, { s: 74, w: 700, o: sin(u * PI), c: TINTA }) }
          // bodega
          p.cajas.forEach((s, i) => g.objeto('caja', 340 + i * 400, 1136, { s: 372, tx: s }))
          // remeros y tambor
          for (const s of [-1, 1]) for (const [y, d] of [[1440, 0], [1600, 30]]) { const x = 540 + s * (262 - d - 30 * rema); g.en(x, y, { sx: s, r: s * (58 - 44 * rema) * G }, () => { g.forma(pRect(-60, -11, 300, 22), 'papel', { lw: 5 }); g.forma(pRedondo(224, -38, 150, 76, 30), 'claro', { som: [-10, -8] }) }); g.setter(x, y, 104, { r: s * -10 * rema }) }
          g.forma(pRect(440, 1760, 200, 24), 'tema', { lw: 5 })
          g.figura(490, 1762, 360, { rol: 'vos', lleva: null, hace: BOMBO.flatMap(b => [[b - 0.3, 'saluda', false], [b - 0.06, 'ofrece']]).concat([[4.75, 'saluda', false]]) })
          g.forma(pRect(570, 1648, 130, 112), 'tema', { som: [-16, 0] }); g.forma(pElipse(635, 1648, 65, 20, 24), 'papel', { lw: 5 })
          const gp = BOMBO.find(b => t > b && t < b + 0.3); if (gp) for (let i = 0; i < 5; i++) { const q = -2.6 + i * 0.52, r = 90 + 60 * (t - gp) / 0.3; g.trazo([[635 + cos(q) * r, 1640 + sin(q) * r], [635 + cos(q) * (r + 40), 1640 + sin(q) * (r + 40)]], { lw: 8 }) }
        })
        g.titular(p.a, 92, 186, { t0: 0.05, s: 92, an: 540 })
        g.con('cartulina', () => g.titular(p.b, 540, 2060, { t0: 4.85, clave: 5.25, s: 150, a: 'c', c: TINTA }))
      })
    }) }

  // ── 7 · cable: el forro dice «setter». Adentro eran cuatro cosas distintas
  { const TON = ['papel', 'claro', 'oscuro', 'segundo'], X0 = [444, 508, 572, 636], FIN = [[150, 1190], [342, 1510], [738, 1510], [930, 1190]], ROT = [[200, 1296], [330, 1616], [750, 1616], [880, 1296]]
    pieza('x-cort-cable', F, { pal: 'verde', hold: 5.6, que: 'Un cable grueso que dice setter se pela, y los cuatro hilos de adentro quedan sueltos cada uno por su lado', forro: 'setter', hilos: ['contestar', 'preguntar', 'seguir', 'agendar'] }, (g, t, p) => {
      const J = mix(2040, 770, va(t, 0.45, 1.25, 'trayecto')), cae = 1900 * max(0, t - 2.05) ** 2, abre = i => va(t, 2.1 + i * 0.07, 0.75, 'back')
      g.camara([[0, 540, 960, 1]], () => {
        if (t > 0.45 && t < 2.05) X0.forEach((x, i) => tubo(g, [[x, 600], [x, 2100]], 56, TON[i])); else if (t > 2) { for (let i = 0; i < 4; i++) { const k = abre(i), x = X0[i], so = cl(k) * sin(t * 2.3 + i * 1.7), e = [mix(x, FIN[i][0], k) + 14 * so, mix(1560, FIN[i][1], k) + 6 * so], P = bez([x, 600], [x, 900], [mix(x, mix(x, FIN[i][0], 0.75), k), mix(1200, FIN[i][1] - 330, k)], e, 30); tubo(g, P, 56, TON[i]); const q = punto(P, 0.999), a = q[2]; tubo(g, [[q[0], q[1]], [q[0] + cos(a) * 34, q[1] + sin(a) * 34]], 20, 'papel'); g.linea([[q[0] - sin(a) * 28, q[1] + cos(a) * 28], [q[0] + sin(a) * 28, q[1] - cos(a) * 28]], TINTA, 7)
            if (cae < 900) tubo(g, [[x, 1572 + cae], [x, 2100 + cae]], 56, TON[i]) } }
        // el forro: se corre hacia arriba
        g.forma([[394, -60], [686, -60], ...pElipse(540, J, 146, 34, 20, 0, PI)], 'tema', { som: [-40, 0], den: 0.35 })
        g.en(540, mix(960, 400, va(t, 0.45, 1.25, 'trayecto')), { r: PI / 2 }, () => g.txt(p.forro, 0, 0, { f: 'k', w: 700, s: g.entra(p.forro, 620, 230, { f: 'k', w: 700 }), c: CREMA }))
        const c = t - 1.8; if (c > 0 && c < 0.32) g.trazo([[360, 1566], [720, 1566]], { k: cl(c / 0.2), lw: 12 })
        p.hilos.forEach((s, i) => { if (t > 2.75 + i * 0.36) g.rotulo(s, ROT[i][0], ROT[i][1], null, { t0: 2.75 + i * 0.36, a: 'c', s: g.entra(s, 290, 76) }) })
      })
    }) }

  // ── 8 · cerradura: cada pregunta levanta un perno distinto. Con dos no gira; con tres quedan a ras
  { const X = [230, 540, 850], LAR = [140, 172, 92], SUB = LAR.map(l => 1010 - l - 800), TC = [0.15, 1.05, 2.75]
    pieza('x-cort-cerradura', F, { pal: 'petroleo', hold: 5.9, que: 'Una cerradura en corte: tres preguntas levantan tres pernos; con dos no gira, con la tercera sí', llaves: ['Problema', 'Plazo', 'Presupuesto'] }, (g, t, p) => {
      const sube = X.map((_, i) => SUB[i] * va(t, TC[i] + 0.42, 0.26, 'junta')), gi = va(t, 3.95, 0.85, 'viaje'), trab = golpe(t, 1.95, 0.14) + golpe(t, 2.2, 0.14), cae = 2400 * max(0, t - 3.85) ** 2
      g.camara([[0, 540, 960, 1.08], [2.6, 540, 940, 1, 0.6, 'sua'], [4, 540, 770, 1, 0.9, 'sua']], () => {
        p.llaves.forEach((s, i) => { const y = 1100 * (1 - va(t, TC[i], 0.42, 'borde')) - sube[i] + cae * (1 + i * 0.12); if (y > 1100) return; g.en(X[i], y, { r: cae ? (i - 1) * 0.0004 * cae : 0 }, () => { g.forma([[-42, 1010], [42, 1010], [42, 1300], [142, 1300], [142, 1520], [-142, 1520], [-142, 1300], [-42, 1300]], 'papel', { som: [-16, -14], sem: i }); tx(g, s, 0, 1412, 84, { an: 250, c: TINTA, w: 800 }) }) })
        g.forma(pRect(60, 330, 960, 470), 'tema', { rayas: 0.18 }); X.forEach((x, i) => { g.forma(pRect(x - 56, 390, 112, 412), 'papel', { lw: 5, som: [16, 0], den: 0.2 }) })
        // el cilindro: su cara de adelante da la vuelta y trae la otra
        g.recorta(c => c.rect(40, 800, 1000, 268), () => { g.en(0, trab * -26 - gi * 268, {}, () => { g.forma(pRect(60, 800, 960, 268), 'claro', { sem: 1 }); X.forEach((x, i) => { g.forma(pRect(x - 56, 796, 112, 290), 'papel', { lw: 5 }); if (gi > 0) g.forma(pRect(x - 48, 800, 96, LAR[i]), 'segundo', { lw: 5, som: [-14, 0] }) }); g.forma(pRect(60, 1068, 960, 268), 'claro', { sem: 3, som: [0, 30] }); g.ficha(540, 1202, 92, { e: t > 4.75 ? 'atendida' : 'llena' }) }) })
        g.trazo([[60, 1068], [1020, 1068]], { lw: 7 })
        X.forEach((x, i) => { const yb = 1010 - sube[i], ym = yb - LAR[i], y0 = ym - 150; if (!gi) g.forma(pRect(x - 48, ym, 96, LAR[i]), 'segundo', { lw: 5, som: [-14, 0] }); g.recorta(c => c.rect(x - 60, 380, 120, gi ? 420 : 700), () => g.forma(pRect(x - 48, y0, 96, 150), 'tinta', { lw: 5 })); g.trazo(ondas(0, 1, 11, (_, u) => [x + (round(u * 11) % 2 ? 36 : -36), mix(396, y0, u)]), { lw: 8, fija: true }) })
        // la línea de corte: solo se ve cuando los tres quedan a ras
        if (t > 3.45 && t < 3.95) g.trazo([[60, 800], [1020, 800]], { t0: 3.45, d: 0.25, lw: 16, c: 'tinta' }); else g.trazo([[60, 800], [1020, 800]], { lw: 7 })
      })
    }) }

  // ── 9 · durazno: en la piel, lo que dice. En el carozo, lo que quiere saber
  { const CX = 540
    pieza('x-cort-carozo', F, { pal: 'bordo', hold: 6, que: 'Un cuchillo abre un durazno: en la piel dice precio, en el carozo está la pregunta de verdad', piel: 'precio?', a: 'Dice: *precio', b: 'Quiere saber|si es para *él', carozo: ['¿me sirve', 'a mí?'] }, (g, t, p) => {
      const kc = va(t, 1.05, 0.5, 'in2'), k = va(t, 1.7, 0.8, 'viaje'), z = va(t, 2.3, 0.9, 'viaje'), R = mix(330, 430, z), Y = mix(1080, 1170, z), sale = pr(t, 2.15, 0.75, 'in2'), xc = mix(1500, -760, va(t, 0.95, 0.75, 'sua'))
      // media fruta: s −1 la de arriba, 1 la de abajo. k = cuánto muestra la cara cortada
      const media = (s, cx, cy, r, q) => { const ry = r * 0.8 * q; g.forma([...pElipse(cx, cy, r, r, 26, s > 0 ? 0 : PI, s > 0 ? PI : TAU), ...pElipse(cx, cy, r, max(1, ry), 26, s > 0 ? PI : 0, s > 0 ? TAU : PI).slice(1, -1)], 'tema', { som: [-40, -24] }); if (ry < 6) return; g.forma(pElipse(cx, cy, r, ry, 60), 'tema'); g.forma(pElipse(cx, cy, r * 0.94, ry * 0.93, 60), 'papel', { lw: 5 }); for (let i = 0; i < 34; i++) { const a = i / 34 * TAU; g.trazo([[cx + cos(a) * r * 0.52, cy + sin(a) * ry * 0.54], [cx + cos(a) * r * (0.66 + 0.18 * rnd(i, 2)), cy + sin(a) * ry * (0.68 + 0.18 * rnd(i, 2))]], { lw: 6, c: 'claro', fija: true }) } }
      const car = (cx, cy, r, ry, tono) => g.forma(ondas(0, 27, 27, i => { const a = i / 28 * TAU, m = i % 2 ? 1 : 0.94; return [cx + cos(a) * r * m, cy + sin(a) * ry * m] }), tono, { som: [-20, -14], den: 0.3 })
      g.camara([[0, 540, 960, 1]], () => {
        if (k > 0) { media(1, CX, Y, R, k); if (k > 0.05) { car(CX, Y, R * 0.46, R * 0.8 * 0.48 * k, 'oscuro'); if (t > 2.75) p.carozo.forEach((s, i) => tx(g, s, CX, Y + (i - 0.5) * 82, 84, { an: 310, c: CREMA, w: 800 })) } }
        if (k > 0 && sale < 1) g.en(0, 0, {}, () => { const cx = CX - 1100 * sale, cy = 1080 - 330 * k - 60 * sale; g.en(cx, cy, { r: -1.1 * sale }, () => { media(-1, 0, 0, 330, k); if (k > 0.05) g.forma(pElipse(0, 0, 150, 150 * 0.8 * k, 30), 'claro', { som: [18, 12] }) }) })
        if (k <= 0) { g.forma(pElipse(CX, 1080, 330, 330, 60), 'tema', { som: [-40, -24] }); g.trazo(pElipse(CX + 210, 1060, 330, 330, 16, PI * 0.98, PI * 1.28), { lw: 6 }); if (kc > 0) g.trazo([[CX + 330, 1080], [mix(CX + 330, CX - 330, kc), 1080]], { lw: 12 })
          g.forma(pSuave([[CX, 760], [CX + 60, 640], [CX + 210, 610], [CX + 150, 730]], 6), 'claro', { som: [0, -10] }); g.trazo([[CX, 770], [CX - 14, 680]], { lw: 14 })
          g.en(CX - 40, 1230, { r: -0.1 }, () => { g.forma(pElipse(0, 0, 176, 84, 40), 'papel', { lw: 5 }); tx(g, p.piel, 0, 0, 92, { an: 280, c: TINTA, w: 800 }) }) }
        if (xc > -760 && t > 0.95) g.en(xc, 1080, {}, () => { g.forma([[0, 0], [40, -60], [560, -74], [560, 12], [30, 12]], 'papel', { som: [0, -26], den: 0.2 }); g.forma(pRedondo(550, -84, 330, 104, 40), 'tinta', { lw: 5 }) })
      })
      g.titular(p.a, 90, 250, { t0: 0, clave: 0.4, tf: 1.9 }); g.titular(p.b, 90, 230, { t0: 3.1, clave: 3.9 })
    }) }

  // ── 10 · colchón: arriba alguien duerme bien; la cámara baja por la frazada, los resortes y el elástico
  { const PILA = []; for (let f = 0; f < 4; f++) for (let i = 0; i < 12 - f; i++) if (rnd(i + f * 13, 3) > f * 0.13) PILA.push([40 + i * 92 + f * 46 + 10 * rnd(i, f), 2076 - 44 - f * 76, i + f])
    pieza('x-cort-colchon', F, { pal: 'rojo', hold: 6.2, que: 'Alguien duerme tranquilo; la cámara baja por el colchón y abajo de la cama están los leads del año', tit: 'Dormís arriba|de *esto', cajas: ['marzo', 'junio'] }, (g, t, p) => {
      const re = sin(t * 2.1) * 0.5 + 0.5, B = 900, h = 12 * re
      g.camara([[0, 420, 640, 1.42], [1, 540, 1150, 1.24, 1.15, 'mesa'], [2.35, 540, 1620, 1.02, 1.15, 'sua']], () => {
        // cabecera, almohada, quien duerme
        g.forma(pRedondo(10, 330, 74, 1010, 30), 'tema', { som: [-16, 0] }); g.forma(pSuave([[96, 860], [90, 760], [180, 716], [420, 716], [500, 770], [490, 860], [300, 884]], 6), 'papel', { som: [0, -20] })
        g.en(300, 664 + h * 0.4, { r: -PI / 2 + 0.18 }, () => { g.forma(V9.pCapsula([-20, 60], [-40, 230], 52), 'segundo', { lw: 6 }); g.forma([...pElipse(0, 0, 112, 118, 26, -PI * 0.06, PI * 1.86), [107, -38], [126, -30], [136, -14], [130, -2], [112, 6]], 'segundo'); g.forma([...pElipse(0, 0, 122, 128, 16, PI * 0.9, PI * 1.82), [40, -58], [-30, -44], [-62, 26]], 'tinta', { lw: 5 }) }); g.trazo(pElipse(322, 640 + h * 0.4, 24, 12, 10, 0.2, PI - 0.2), { lw: 7 })
        g.forma([[430, 912], ...pSuave([[430, 780], [520, 668 - h * 1.6], [700, 626 - h * 2.4], [860, 690 - h], [1010, 730], [1100, 640], [1220, 700]], 7, false), [1220, 912]], 'claro', { som: [0, -26], sem: 3 }); g.forma(pSuave([[424, 790], [500, 680 - h * 1.6], [590, 646 - h * 2], [600, 700 - h * 2], [516, 760], [470, 880], [424, 890]], 5), 'papel', { lw: 6 })
        // colchón en corte
        g.forma(pRect(84, B + h * 0.5, 1200, 380 - h * 0.5), 'papel', { som: [0, 40], den: 0.25 }); for (let i = 0; i < 9; i++) { const x = 160 + i * 124; g.trazo(ondas(0, 1, 11, (_, u) => [x + (round(u * 11) % 2 ? 38 : -38), mix(B + 40 + h, 1246, u)]), { lw: 10, c: 'tema', fija: true, sem: i }) } g.forma(pRect(84, B + h * 0.5, 1200, 40), 'tema', { lw: 5 }); g.forma(pRect(84, 1246, 1200, 36), 'tema', { lw: 5 })
        for (let i = 0; i < 9; i++) g.forma(pRect(110 + i * 126, 1284, 92, 40), 'segundo', { lw: 5, sem: i }); g.forma(pRect(20, 1326, 1300, 56), 'tema', { som: [0, -14] }); g.forma(pRect(20, 1326, 60, 760), 'tema', { som: [-14, 0] })
        g.trama(pRect(84, 1386, 1200, 56), { den: 0.3 })
        g.piso(2084)
        // los leads del año
        PILA.forEach(([x, y, i]) => g.ficha(x + 60, y, 42, i % 4 === 1 ? { e: 'espera', k: 0.84 } : { e: 'perdida' })); p.cajas.forEach((s, i) => g.objeto('caja', 340 + i * 460, 1970, { s: 390, k: 0.5, tx: s }))
        g.titular(p.tit, 130, 1520, { t0: 3.45, clave: 4.2, an: 860 })
      })
    }) }

  // ── 11 · heladera: adelante todo fresco. La cámara se mete entre los estantes hasta el táper del fondo
  { const HX = 540, HY = 940, PISO = 520, TECHO = -720, AN = 430, FONDO = 4.75
    const COSAS = [[0.15, -250, 'frasco'], [0.55, 235, 0], [1.05, 290, 'botella'], [1.35, -230, 1], [1.9, -300, 'botella'], [2.2, 225, 2], [2.75, -260, 'frasco'], [3.05, 280, 'frasco']]
    // táper visto de frente: caja traslúcida, tapa y etiqueta. (0, 0) = donde apoya
    const taper = (g, w, h, s, e, k, fichas) => { g.forma([[-w / 2, -h], [w / 2, -h], [w / 2 - 18, 0], [-w / 2 + 18, 0]], 'papel', { som: [-20, 0], den: 0.2 }); fichas(); g.forma(pRedondo(-w / 2 - 16, -h - 34, w + 32, 52, 14), 'tema', { som: [0, -14] }); const R = s.split('|'), z = min(...R.map(r => g.entra(r, w * 0.68, h * 0.5 / R.length))), o = cl((z * k - 42) / 8); g.forma(pRect(-w * 0.39, -h * 0.9, w * 0.78, h * 0.56), 'papel', { lw: 5 }); if (o > 0) R.forEach((r, i) => g.txt(r, 0, -h * 0.62 + (i - (R.length - 1) / 2) * z * 1.02, { f: 'n', w: 800, s: z, o, c: e ? g.P.ac : TINTA })) }
    pieza('x-cort-heladera', F, { pal: 'rojo', hold: 6, que: 'La cámara avanza dentro de una heladera ordenada hasta el fondo, donde hay un táper que nadie abrió', tapers: ['hoy', 'ayer', 'el lunes'], fondo: 'Leads|de abril' }, (g, t, p) => {
      const zc = mix(-1, 3.42, va(t, 0.7, 3.1, 'mesa')), e = z => 1 / max(0.02, z - zc), P = (x, y, z) => { const s = e(z); return [HX + x * s, HY + (y - 40) * s] }, z0 = max(-0.12, zc + 0.24)
      const plano = (a, b, tono, o) => g.forma([P(...a, z0), P(...b, z0), P(...b, FONDO), P(...a, FONDO)], tono, { lw: 5, ...o })
      if (zc < -0.35) { g.forma(pRect(-60, -60, 1200, 2040), 'tema', { sin: true }); g.trazo([P(-AN - 40, TECHO - 40, -0.12), P(AN + 40, TECHO - 40, -0.12), P(AN + 40, PISO + 40, -0.12), P(-AN - 40, PISO + 40, -0.12), P(-AN - 40, TECHO - 40, -0.12)], { lw: 5, c: 'tinta' }) }
      g.forma([P(-AN, TECHO, FONDO), P(AN, TECHO, FONDO), P(AN, PISO, FONDO), P(-AN, PISO, FONDO)], 'segundo'); plano([-AN, TECHO], [AN, TECHO], 'claro'); plano([-AN, TECHO], [-AN, PISO], 'segundo', { trama: 0.2 }); plano([AN, TECHO], [AN, PISO], 'segundo'); plano([-AN, PISO], [AN, PISO], 'papel')
      for (let z = 0; z < FONDO; z += 0.32) if (z > z0) { g.trazo([P(-AN, PISO, z), P(AN, PISO, z)], { lw: cl(4 * e(z), 2.5, 8), c: g.P.mu, fija: true }); g.trazo([P(-AN, TECHO, z), P(AN, TECHO, z)], { lw: cl(5 * e(z), 3, 10), c: 'tema', fija: true }) }
      const [tx0, ty0] = P(0, PISO, 4.25); g.dib(tx0, ty0, { s: e(4.25) }, () => taper(g, 640, 420, p.fondo, 1, e(4.25), () => { for (let i = 0; i < 6; i++) g.ficha(-240 + i * 96, -66, 46, i === 4 ? { e: 'espera', k: cl(0.5 + (t - 3) * 0.17) } : { e: 'perdida' }) }))
      for (const [z, x, q] of [...COSAS].reverse()) { const s = e(z); if (z - zc < 0.26) continue; const [X, Y] = P(x, PISO, z); g.dib(X, Y, { s: s * 1.5, o: cl((z - zc - 0.26) / 0.12) }, () => {
        if (q === 'frasco') { g.forma(pRedondo(-74, -190, 148, 190, 26), 'papel', { som: [-14, 0], den: 0.25 }); for (let i = 0; i < 4; i++) g.ficha(-32 + (i % 2) * 64, -40 - floor(i / 2) * 62, 28, { e: 'atendida' }); g.forma(pRedondo(-80, -226, 160, 46, 10), 'tema', { lw: 5 }) }
        else if (q === 'botella') { g.forma(pSuave([[-54, 0], [-60, -170], [-24, -260], [-22, -330], [22, -330], [24, -260], [60, -170], [54, 0]], 5), 'claro', { som: [-14, 0] }); g.forma(pRect(-26, -352, 52, 40), 'tinta', { lw: 5 }); g.forma(pRect(-55, -150, 110, 92), 'papel', { lw: 5 }) }
        else taper(g, 290, 190, p.tapers[q], 0, s * 1.5, () => { for (let i = 0; i < 3; i++) g.ficha(-84 + i * 84, -33, 26, { e: 'atendida' }) }) }) }
    }) }

  // ── 12 · lápiz: cae parado y no le pasa nada. El corte muestra la mina partida, y se ve cuando le sacan punta
  { const X = 770, R = 96, PT = 1430, S = [2.55, 3.55], PED = [0, 130, 268, 430, 566, 700, 850]
    pieza('x-cort-mina', F, { pal: 'verde', hold: 6, que: 'Un lápiz cae y parece entero; el corte muestra la mina partida en seis y al sacarle punta se cae un pedazo', tit: 'Por fuera|se ve|*entero' }, (g, t, p) => {
      const cae = -1050 * (1 - pr(t, 0, 0.36, 'in2')), bote = 46 * golpe(t, 0.36, 0.26), av = S.reduce((a, s) => a + 134 * va(t, s, 0.5, 'sua'), 0), top = 470 + av, corte = mix(top - 20, PT + 20, va(t, 1.2, 0.8, 'sua')), gira = S.some(s => t > s && t < s + 0.5) ? sin(t * 70) * 7 : 0
      g.camara([[0, 540, 960, 1]], () => {
        g.piso(1560); g.en(gira, cae - bote, {}, () => {
          const L = [[X - R, top], [X + R, top], [X + R, 1170], [X, PT], [X - R, 1170]], q = 1170 + (PT - 1170) * 0.72, w = R * 0.28
          g.forma(pRedondo(X - R, top - 130, R * 2, 150, 40), 'claro', { som: [-20, 0] }); g.forma(pRect(X - R - 6, top - 26, R * 2 + 12, 56), 'papel', { lw: 5 })
          // por fuera
          g.forma([[X - R, top + 30], [X + R, top + 30], [X + R, 1170], [X - R, 1170]], 'tema', { som: [-30, 0] }); for (const s of [-34, 34]) g.trazo([[X + s, top + 34], [X + s, 1160]], { lw: 5, c: 'tinta' }); g.forma([[X - R, 1170], ...ondas(0, 1, 4, u => [X - R + 2 * R * u, 1170 - 22 * sin(u * PI * 4 + 0.2) ** 2]), [X + R, 1170], [X, PT]], 'papel', { som: [-20, 0] }); g.forma([[X - w, q], [X + w, q], [X, PT]], 'tinta', { lw: 4 })
          // el corte baja y destapa la madera con la mina adentro
          if (t > 1.2) g.recorta(c => c.rect(X - 200, top + 30, 400, corte - top - 30), () => { g.forma([[X - R, top + 30], [X + R, top + 30], [X + R, 1170], [X, PT], [X - R, 1170]], 'papel', { som: [-26, 0], den: 0.2 }); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) g.trazo([[X + s * (54 + 14 * rnd(i, 3)), top + 60 + i * 130], [X + s * (56 + 14 * rnd(i, 4)), top + 60 + i * 130 + 70]], { lw: 5, c: g.P.mu, fija: true })
            g.recorta(c => { c.moveTo(X - R, top); c.lineTo(X + R, top); c.lineTo(X + R, 1170); c.lineTo(X, PT); c.lineTo(X - R, 1170); c.closePath() }, () => { for (let i = 0; i < 7; i++) { const y0 = top + 30 + (i ? PED[i] : -10), y1 = top + 30 + (PED[i + 1] ?? 1100) - 24; g.dib(X + (i % 2 ? 9 : -8), (y0 + y1) / 2, { r: (i % 2 ? 1 : -1) * 0.035 }, () => { const h = (y1 - y0) / 2; g.forma([[-25, -h + 8], [4, -h - 7], [25, -h + 6], [25, h - 6], [-6, h + 8], [-25, h - 5]], 'tinta', { lw: 3 }) }) } }) })
          if (t > 1.2 && t < 2.05) g.trazo([[X - 170, corte], [X + 170, corte]], { lw: 9, fija: true }) })
        // sacapuntas y los pedazos que se caen
        const xs = X + 620 * (1 - va(t, 2.05, 0.35, 'borde')); if (t > 2.05) { for (const [i, m] of [[0, -1], [1, 1]]) g.forma(pRect(xs + (m < 0 ? -190 : 74), 1200, 116, 150), 'oscuro', { som: [-14, 0], sem: i }); g.forma([[xs - 190, 1286], [xs + 190, 1286], [xs + 190, 1350], [xs + 60, 1350], [xs, 1392], [xs - 60, 1350], [xs - 190, 1350]], 'oscuro', { som: [0, -16] }); g.forma([[xs - 150, 1300], [xs + 96, 1300], [xs + 60, 1332], [xs - 150, 1332]], 'papel', { lw: 5 }) }
        S.forEach((s, i) => { const u = t - s; if (u < 0.1) return; for (let j = 0; j < 4; j++) { const v = u - 0.1 - j * 0.1; if (v < 0) continue; const y = min(1545, 1230 + 1700 * v * v - 160 * v), x = X - 200 - (90 + 70 * rnd(j, i)) * min(v, 0.48) * 2; g.dib(x, y, { r: j + min(v, 0.48) * 5 }, () => g.forma(pElipse(0, 0, 46, 20, 16, 0.3, PI + 0.6), j % 2 ? 'papel' : 'tema', { lw: 4 })) }
          const v = u - 0.5; if (v < 0) return; const T = 0.33, k = min(1, v / T), rd = va(v, T, 0.7, 'borde'); g.dib(X - 200 * k - (150 + 230 * (1 - i)) * rd * 0.9, mix(1440, 1530, k * k), { r: 0.2 + k * 1.37 + rd * 0 }, () => g.forma([[-26, -52], [4, -66], [26, -54], [26, 50], [-4, 64], [-26, 52]], 'tinta', { lw: 4 })) })
      })
      g.titular(p.tit, 80, 330, { t0: 0.45, clave: 0.95, s: 128, an: 540 })
    }) }

  // ── 13 · vereda: cada arreglo, un caño nuevo. El lead rueda por encima de todos y no entra en ninguno
  { const Y = [1430, 1260, 1090, 920, 750], der = i => i % 2 === 1, PUNTA = i => der(i) ? 330 : 750, R = 44
    // rueda por arriba de cada caño, cae en la punta y sigue en el de abajo para el otro lado
    const QT = (() => { const o = [[0, -70, 560], [0.62, 210, 560], [0.78, 262, Y[4] - 55 - R]]; let T = 0.78; for (let i = 4; i >= 0; i--) { const xf = PUNTA(i) + (der(i) ? -1 : 1) * (R + 14), y1 = (i ? Y[i - 1] - 55 : 1590) - R; T += 0.35; o.push([T, xf, Y[i] - 55 - R]); T += 0.15; o.push([T, xf + (der(i) ? -26 : 26), y1]) } return o })()
    const donde = u => { let i = 0; while (i < QT.length - 2 && u >= QT[i + 1][0]) i++; const [a, x0, y0] = QT[i], [b, x1, y1] = QT[i + 1], k = cl((u - a) / (b - a)); return [mix(x0, x1, k), mix(y0, y1, abs(y1 - y0) > 20 ? k * k : k), k >= 1] }
    pieza('x-cort-vereda', F, { pal: 'petroleo', hold: 6.4, que: 'La vereda en corte: caños uno arriba del otro, ninguno conectado; el lead rueda por afuera de todos', tit: 'Parche sobre|*parche', canos: ['el bot', 'la planilla', 'el calendario', 'el grupo', 'los audios'] }, (g, t, p) => {
      const Tf = 1.15, u = t - Tf, fin = Tf + QT.at(-1)[0]
      g.camara([[0, 540, 1110, 1.12], [fin - 0.25, 540, 960, 1, 0.9, 'abre']], () => {
        g.forma([[-60, 640], [1140, 640], [1140, 2000], [-60, 2000]], 'segundo', { sin: true }); for (let i = 0; i < 40; i++) { const x = rnd(i, 1) * 1080, y = 700 + rnd(i, 2) * 1180; g.trazo([[x, y], [x + 16 + 26 * rnd(i, 3), y + 3]], { lw: 5, c: g.P.mu, fija: true }) }
        // la zanja y su piso
        g.forma([[120, 604], [960, 604], [940, 1590], [140, 1590]], 'papel', { som: [0, 30], den: 0.25 })
        for (let i = -1; i < 7; i++) { const x = i * 176 - 10; if (x > 100 && x < 860) continue; g.forma(pRect(x, 604, 170, 50), 'claro', { lw: 5, sem: i }) } g.forma(pRect(-60, 604, 180, 50), 'claro', { lw: 5 }); g.forma(pRect(960, 604, 200, 50), 'claro', { lw: 5 })
        p.canos.forEach((s, i) => { const T = 0.02 + i * 0.22, k = va(t, T, 0.26, 'junta'); if (t < T) return; const d = der(i), z = golpe(t, T + 0.22, 0.12) * 6, off = (d ? 1 : -1) * 900 * (1 - k), x0 = d ? PUNTA(i) + off : -80 + off, x1 = d ? 1160 + off : PUNTA(i) + off, y = Y[i] + z, ton = ['tema', 'claro', 'oscuro', 'tema', 'claro'][i], xm = d ? x0 + 44 : x1 - 44
          g.forma(pRect(x0, y - 55, x1 - x0, 110), ton, { som: [0, -26], sem: i }); g.forma(pRect(xm - 34, y - 66, 68, 132), ton, { lw: 5 }); g.forma(pElipse(d ? x0 + 10 : x1 - 10, y, 20, 66, 24), 'tinta', { lw: 5 }); g.txt(s, d ? (x0 + 90 + min(x1, 1015)) / 2 : (max(x0, 65) + x1 - 90) / 2, y, { f: 'n', w: 800, s: g.entra(s, 460, 84), c: ton === 'claro' ? TINTA : CREMA }) })
        if (u > 0) { const [x, y, ya] = donde(u); g.ficha(x, y, R, ya ? { e: t > fin + 0.35 ? 'perdida' : 'espera', k: 0.9 } : { e: 'espera', k: cl(u / QT.at(-1)[0]) * 0.9 }) }
      })
      g.titular(p.tit, 90, 230, { t0: fin + 0.3, clave: fin + 0.8 })
    }) }

  // ── 14 · tramoya: en el escenario, uno que saluda. El corte muestra las sogas y quién tira de ellas
  pieza('x-cort-tramoya', F, { pal: 'verde-teatro', hold: 6.8, que: 'El teatro en corte: arriba sogas y pesas, abajo vos tirando para que la figura del escenario salude', a: 'Lo que ven', b: 'Lo que *sostenés' }, (g, t, p) => {
    const suelta = t > 4.75 && t < 5.45, tira = !suelta && floor(paso(t, 8) * 3) % 2, k = tira ? 1 : 0
    g.camara([[0, 540, 960, 1.55], [1.8, 540, 960, 1, 1.4, 'abre']], () => {
      g.con('cartulina', () => {
        g.forma(pRect(70, 400, 940, 1400), 'segundo', { fija: true }); g.forma(pRect(110, 440, 860, 340), 'oscuro', { fija: true, sombra: false }); g.forma(pRect(110, 820, 860, 440), 'claro', { fija: true, sombra: false }); g.forma(pRect(110, 1300, 860, 460), 'tinta', { fija: true, sombra: false })
        // parrilla: varas, roldanas y pesas
        g.forma(pRect(110, 500, 860, 24), 'papel', { fija: true }); for (const [x, l, w] of [[230, 90, 92], [330, 150, 74], [760, 120, 86]]) { const y = 524 + l + (x === 760 ? -30 * k : 18 * k); g.trazo([[x, 524], [x, y]], { lw: 7, c: CREMA }); g.forma(pRect(x - w / 2, y, w, 96), 'claro', { sem: x }) }
        g.forma(pRect(140, 852, 800, 30), 'papel', { fija: true, sombra: false })
      })
      const f = g.figura(540, 1258, 360, { rol: 'setter', lleva: null, pose: suelta ? 'cansado' : k ? 'saluda' : 'golpea', t: 0 }), mano = f.mano, suelo = 1262
      const v = g.figura(660, 1758, 430, { rol: 'vos', mira: 1, lleva: null, ropa: 'claro', pantalon: 'papel', pose: suelta ? 'hombros' : k ? 'carga' : 'saluda2' })
      const flo = suelta ? 26 : 0, soga = [[mano[0], mano[1]], [mano[0] + flo, mix(mano[1], 512, 0.5)], [mano[0] + 4, 512], [880, 512], [880 + flo, 900], [880, 1296], [mix(880, v.mano[0], 0.6) + flo, 1340], v.mano]
      g.linea(soga, CREMA, 9); for (const x of [mano[0] + 4, 880]) { g.con('cartulina', () => g.forma(pElipse(x, 512, 32, 32, 20), 'papel')); g.circ(x, 512, 9, TINTA) }
      g.con('cartulina', () => { for (const s of [0, 1]) for (let i = 0; i < 3; i++) g.forma(pRect(s ? 970 - (i + 1) * 46 : 110 + i * 46, 822, 50, 436), i % 2 ? 'oscuro' : 'tema', { fija: true, sombra: i === 2, sem: i }); g.forma(pRect(70, 1256, 940, 48), 'papel', { fija: true })
        // lo que tapa la trastienda: dos paños que se corren cuando el corte se abre
        const pa = va(t, 1.8, 1.1, 'viaje'); if (pa < 1) { g.forma(pRect(-200, -560 - 900 * pa, 1480, 1380), 'oscuro', { fija: true }); g.forma(pRect(-200, 1304 + 700 * pa, 1480, 900), 'oscuro', { fija: true }) } })
    })
    g.titular(p.a, 90, 420, { t0: 0.15, tf: 1.65, s: 150 }); g.titular(p.b, 90, 240, { t0: 3, clave: 3.6, s: 132, lin: 1 })
  })

  // ── 15 · medianera: golpea la pared; del otro lado hay alguien, de espaldas y con auriculares
  pieza('x-cort-medianera', F, { pal: 'rojo-teatro', hold: 6.6, que: 'Una casa en corte: la lead golpea la pared y del otro lado el setter, con auriculares, no escucha', tit: 'Del otro lado|hay *alguien' }, (g, t, p) => {
    const GOL = [0.9, 1.3, 1.7, 3.1, 3.5, 3.9, 5.1, 5.5]
    g.camara([[0, 330, 1230, 1.5], [1.95, 760, 1230, 1.5, 1.05, 'paneo'], [3.85, 540, 880, 1, 1.15, 'abre']], () => {
      g.con('cartulina', () => {
        g.forma([[540, 480], [1060, 780], [20, 780]], 'oscuro', { fija: true }); g.forma(pRect(780, 500, 90, 160), 'oscuro', { fija: true })
        g.forma(pRect(40, 770, 1000, 830), 'segundo', { fija: true }); g.forma(pRect(80, 810, 410, 750), 'claro', { fija: true, sombra: false }); g.forma(pRect(590, 810, 410, 750), 'oscuro', { fija: true, sombra: false })
        for (let i = 0; i < 12; i++) for (const j of [0, 1]) { const y = 812 + i * 62.5, w = i % 2 ? 58 : 32; g.forma(pRect(j ? 492 + w : 492, y, j ? 96 - w : w - 4, 56), i % 3 ? 'tema' : 'claro', { fija: true, sombra: false, sem: i + j * 20 }) }
        g.forma(pRect(690, 900, 200, 170), 'segundo', { fija: true }); g.forma([[712, 1050], [770, 960], [810, 1010], [842, 980], [870, 1050]], 'tema', { sombra: false, fija: true })
      })
      // el golpe entra en la pared y se apaga en los ladrillos
      for (const s of GOL) { const u = t - s; if (u < 0 || u > 0.42) continue; const k = paso(u, 12) / 0.42; for (let i = 0; i < 3; i++) if (k > i * 0.22) g.trazo(ondas(-0.8, 0.8, 8, a => [476 + cos(a) * (30 + i * 28), 1236 + sin(a) * (44 + i * 34)]), { lw: 9, c: CREMA }) }
      g.figura(300, 1556, 600, { rol: 'lead', hace: [[0, 'parado'], [0.75, 'golpea'], [2.1, 'espera'], [2.95, 'golpea'], [4.25, 'espera'], [4.95, 'golpea'], [5.9, 'hombros']], ficha: vida(t, { llega: 0.6, espera: 9 }) })
      const cab = 3 * sin(t * 9), f = g.figura(710 + cab * 0.4, 1556, 600, { rol: 'setter', pose: 'escribe' }), [hx, hy] = f.cabeza
      g.con('cartulina', () => { g.dib(hx - 4, hy, { r: 0.2 }, () => { g.trazo(pElipse(0, 0, 76, 80, 16, -PI * 0.98, -PI * 0.12), { lw: 17, c: CREMA }); g.forma(pRedondo(-30, -22, 52, 74, 20), 'claro', { lw: 5 }) }); g.forma(pRect(826, 1356, 174, 26), 'papel', { fija: true }); g.forma(pRect(950, 1380, 30, 178), 'papel', { fija: true, sombra: false }); g.forma([[856, 1352], [920, 1352], [962, 1236], [898, 1236]], 'tinta', { fija: true }) })
      for (let i = 0; i < 2; i++) { const u = (t * 0.7 + i / 2) % 1; g.txt('♪', hx + 80 + 30 * u + 14 * sin(u * 7), hy - 60 - 120 * u, { s: 78, w: 700, c: CREMA, o: sin(u * PI) }) }
    })
    g.titular(p.tit, 90, 230, { t0: 4.5, clave: 5.2 })
  })

  // ── 16 · periscopio: por el tubo se ve uno solo. Abajo, el agua está llena
  { const MAR = 640, SUB = 1500, AGUA = V9.campo(74, { x0: 30, y0: 800, w: 1020, h: 1640, min: 18, max: 44 }).filter(([x, y, r]) => (abs((x - 540) / (500 + r)) ** 2.4 + abs((y - SUB) / (240 + r)) ** 2.4 > 1) && !(abs(x - 540) < 60 + r && y < SUB))
    pieza('x-cort-periscopio', F, { pal: 'noche', hold: 6.6, que: 'Por el periscopio se ve un lead solo; la cámara baja por el tubo y el agua alrededor del submarino está llena', tit: 'Por arriba|ves *uno' }, (g, t, p) => {
      const c = va(t, 1.75, 0.75, 'viaje'), ola = (x, s = 0) => 13 * sin(x / 66 + s + t * 1.3)
      if (c > 0.02) g.camara([[0, 540, 800, 1.35], [2.45, 540, 1560, 1.35, 1.35, 'sua'], [3.9, 540, 1480, 1, 1.2, 'abre']], () => {
        for (let i = 0; i < 3; i++) g.trazo(ondas(-80, 1160, 24, x => [x + (i % 2) * 40, MAR + i * 34 + ola(x, i * 2)]), { lw: i ? 6 : 11, k0: i * 0.12, k: i ? 0.9 - i * 0.2 : 1 })
        g.ficha(760, MAR - 34 + ola(760), 40, {})
        AGUA.forEach(([x, y, r], i) => g.ficha(x + 8 * sin(t * 0.8 + i), y + 12 * sin(t * 1.1 + i * 2), r))
        // el casco abierto, con quien mira
        g.forma(pRect(508, 560, 64, 800), 'papel', { lw: 9 }); g.forma([[508, 610], [508, 520], [640, 520], [640, 584], [572, 584], [572, 610]], 'papel', { lw: 9 })
        g.forma(pRedondo(380, 1210, 320, 130, 40), 'tema'); g.forma([[70, SUB - 40], [10, SUB - 130], [10, SUB + 130], [70, SUB + 40]], 'tema'); g.forma(pRedondo(60, SUB - 210, 960, 420, 210), 'tema'); g.forma(pRedondo(104, SUB - 168, 872, 336, 168), 'papel', { lw: 7 }); g.trazo([[150, SUB + 118], [930, SUB + 118]], { lw: 9 })
        g.forma(pRect(516, SUB - 168, 48, 116), 'papel', { lw: 8 }); g.forma(pRect(480, SUB - 66, 120, 40), 'tema', { lw: 8 })
        g.figura(430, SUB + 116, 250, { rol: 'vos', lleva: null, pose: 'golpea', t: 0 }); for (const x of [230, 740, 860]) g.forma(pElipse(x, SUB - 20, 40, 40, 24), null, { lw: 8 })
      })
      // lo que se ve por el visor: un círculo que se achica hasta ser la lente
      if (c < 1) { const r = mix(430, 20, c), x = mix(540, 640, c), y = mix(1080, 960 + (552 - 800) * 1.35, c); g.c.save(); g.c.beginPath(); g.c.rect(-20, -20, 1120, 1960); g.c.arc(x, y, r, 0, TAU, true); g.c.fillStyle = V9.alfa(g.P.bg, 1 - c); g.c.fill('evenodd'); g.c.restore()
        g.recorta(q => q.arc(x, y, r, 0, TAU), () => { g.rect(x - r, y - r, r * 2, r * 2, 0, g.P.sf); for (let i = 0; i < 4; i++) g.trazo(ondas(x - 460, x + 460, 18, q => [q, y + 60 + i * 84 + ola(q, i * 2.2)]), { lw: i ? 7 : 12 }); g.ficha(x + 14 * sin(t), y + 6 + ola(x), 84) }); g.con('tiza', () => g.forma(pElipse(x, y, r, r, 60), null, { lw: 14 })) }
      g.titular(p.tit, 90, 250, { t0: 0.1, clave: 0.75, tf: 1.65 })
    }) }

  // ── 17 · subsuelo: la ciudad apaga la última luz y abajo empiezan a pasar los trenes
  { const CALLE = 800, ED = [[40, 150, 250], [200, 190, 340], [400, 150, 220], [560, 210, 380], [780, 130, 270], [920, 150, 200]], TU = [[1130, 1, 520, 1.35], [1350, -1, 640, 1.65], [1570, 1, 580, 1.95]], VAG = 300, NV = 4
    pieza('x-cort-subsuelo-noche', F, { pal: 'noche', hold: 6.4, que: 'La ciudad apaga la última ventana; por debajo de la calle, trenes iluminados llevan leads sin parar', a: 'Arriba dormís.', b: 'Abajo te *escriben' }, (g, t, p) => {
      g.camara([[0, 540, 700, 1.3], [1.25, 540, 960, 1, 1.1, 'sua']], () => {
        g.forma([...pElipse(890, 420, 56, 56, 24, -PI / 2, PI / 2), ...pElipse(872, 420, 40, 56, 18, PI / 2, -PI / 2)], 'tinta')
        ED.forEach(([x, w, h], i) => { g.forma(pRect(x, CALLE - h, w, h), 'papel', { sem: i }); const n = floor((h - 40) / 68), m = floor(w / 58); for (let a = 0; a < m; a++) for (let b = 0; b < n; b++) { const X = x + w / 2 + (a - (m - 1) / 2) * 52 - 15, Y = CALLE - h + 30 + b * 68, ult = i === 3 && a === 1 && b === 2, cuando = ult ? 1.05 : 0.1 + 0.6 * rnd(a + b * 7, i); if (t < cuando && (ult || rnd(a * 5 + b, i + 3) > 0.55)) g.rect(X, Y, 30, 40, 0, V9.TIZA); else g.rect(X, Y, 30, 40, 0, null, g.P.mu, 4) } })
        g.trazo([[-60, CALLE], [1140, CALLE]], { lw: 13 })
        TU.forEach(([y, s, v, t0], j) => { const u = t - t0; if (u < 0) return; const L = VAG * NV + 160, cab = u * v; // el túnel aparece a medida que la luz del primer tren lo recorre
          const k = cl(cab / 1200); for (const d of [-88, 88]) g.trazo(s > 0 ? [[-60, y + d], [1140, y + d]] : [[1140, y + d], [-60, y + d]], { k, lw: 8 })
          for (let n = 0; n < 4; n++) { const fr = cab - n * L; if (fr < 0 || fr > 1080 + L) continue; for (let i = 0; i < NV; i++) { const xc = fr - 140 - i * VAG, X = s > 0 ? xc : 1080 - xc; if (X < -170 || X > 1250) continue; g.forma(i ? pRedondo(X - 140, y - 62, 280, 118, 14) : pRedondo(X - 140, y - 62, 280, 118, 44), 'papel', { lw: 7, sem: i }); for (const q of [-84, 0, 84]) g.ficha(X + q, y - 12, 27); for (const q of [-80, 80]) g.circ(X + q, y + 62, 13, g.P.bg, V9.TIZA, 5) } } })
      })
      g.titular(p.a, 90, 230, { t0: 0.15, s: 128, lin: 1 }); g.titular(p.b, 90, 925, { t0: 2.6, clave: 3.2, s: 128, lin: 1 })
    }) }

  // ── 18 · lapicera de cuatro colores abierta a lo largo: tres tanques llenos y uno seco
  { const RIT = 0.98, TK = [-51, -17, 17, 51], INK = ['tema', 'tinta', 'claro', 'tema'], AN = -0.27, fila = i => 1366 + i * 46, garab = i => ondas(0, 1, 40, u => [116 + 190 * u, fila(i) + 15 * sin(u * 30 + i)])
    pieza('x-cort-lapicera', F, { pal: 'verde', sobre: true, hold: 5.4, que: 'Una lapicera de cuatro colores abierta a lo largo: tres tanques escriben y el cuarto está seco', partes: ['saluda', 'escucha', 'cotiza', 'no insiste'] }, (g, t, p) => {
      const t1 = 0.45, u = t - t1, i = cl(floor(u / RIT), 0, 3), w = u - i * RIT, esc = i < 3 ? va(w, 0.24, 0.5, 'sua') : w < 0.78 ? va(w, 0.24, 0.44, 'sua') : va(w, 0.85, 0.44, 'sua'), Q = garab(i), pt = u < 0 ? Q[0] : punto(Q, max(0.001, esc)), alza = u < 0 ? 26 : 26 * (1 - va(w, 0.12, 0.12)) + 26 * (i < 3 ? va(w, 0.76, 0.14) : golpe(w, 0.68, 0.2) + va(w, 1.5, 0.2)), ap = u < 0 ? 0 : va(w, 0, 0.14) * (i < 3 ? 1 - va(w, 0.82, 0.1) : 1)
      g.recorte(236, 1436, { t0: 0, tf: 5.2, r: -2 }, () => { g.forma(pRect(-176, -120, 352, 240), 'papel'); g.en(-236, -1436, {}, () => { for (let j = 0; j < 3; j++) { const k = j < i ? 1 : j === i && u > 0 ? esc : 0; if (k > 0.01) g.con('cartulina', () => g.linea(V9.parcial(garab(j), 0, k), g.tono(INK[j]), 10)) } }) })
      const q = V9.pose(t, 0.12, 'corta', 5.2); if (!q) return
      g.dib(pt[0] + alza * 0.5, pt[1] - alza, { r: AN + q.r, s: q.s }, () => g.con('cartulina', () => {
        g.forma([[0, 0], [30, -16], [122, -84], [700, -84], [700, 84], [122, 84], [30, 16]], 'tema', { som: [0, -22] }); g.forma([[58, 0], [136, -66], [682, -66], [682, 66], [136, 66]], 'papel', { sombra: false })
        TK.forEach((y, j) => { const d = j === i ? -34 * ap : 0; g.forma(pRect(706 + d, y - 15, 62, 30), j === 3 ? 'papel' : INK[j], { sem: j }); g.trazo([[60 + d, y * 0.12], [150 + d, y * 0.9]], { lw: 6, c: 'tinta' }); if (j === 3) { g.forma(pRedondo(150 + d, y - 13, 520, 26, 12), 'papel', { sombra: false }); g.trazo(pRedondo(150 + d, y - 13, 520, 26, 12), { lw: 4, c: 'tinta', dash: [14, 12] }); g.forma(pRect(150 + d, y - 8, 18, 16), 'tema', { sombra: false }) } else g.forma(pRedondo(150 + d, y - 13, 520 - (j <= i && u > 0 ? 34 : 0), 26, 12), INK[j], { sombra: false, sem: j }); g.trazo([[676 + d, y], [706 + d, y]], { lw: 7, c: 'tinta' }) })
        if (u > -0.1) g.dib(768 - 34 * ap + 180 + 60 * (1 - ap), TK[i] + 14, { r: -AN * 0.4 }, () => g.objeto('mano', 0, 0, { s: 360 }))
      }))
      if (u > 0) p.partes.forEach((s, j) => g.tira(s, 540, 232, { t0: t1 + j * RIT, tf: j < 3 ? t1 + (j + 1) * RIT : 5.2, s: 110, tono: j === 3 ? 'tema' : j % 2 ? 'papel' : undefined }))
    }) }

  // ── 19 · mochila: el frente se despega como una tapa. Después se cierra y no se nota nada
  { const CON = pSuave([[-216, 214], [-232, 0], [-214, -150], [-120, -226], [120, -226], [214, -150], [232, 0], [216, 214], [0, 226]], 6)
    pieza('x-cort-mochila', F, { pal: 'bordo', sobre: true, hold: 5.2, que: 'El frente de una mochila se despega como una tapa, se ve todo lo que va adentro y se vuelve a cerrar lisa', tit: 'lo que cargás vos' }, (g, t, p) => {
      const a = 2 * (va(t, 0.75, 0.55, 'viaje') - 0.62 * va(t, 3.05, 0.3, 'in2') + 0.2 * golpe(t, 3.35, 0.3) - 0.38 * va(t, 3.65, 0.24, 'in2')), ca = cos(a), sa = sin(a), y1 = 214, pan = ([x, y]) => { const v = y1 - y; return [x * (1 + 0.16 * sa * v / 440), y1 - v * ca] }, z = golpe(t, 3.36, 0.14) * 5 + golpe(t, 3.88, 0.14) * 9, tem = a > 1.2 ? sin(paso(t, 8) * 40) * 1.2 : 0
      g.recorte(540, 1322 + z, { t0: 0, modo: 'larga', tf: 4.95, s: 1.1 }, () => {
        g.trazo(curva([[-74, -214], [-60, -284], [60, -284], [74, -214]], 8), { lw: 26, c: 'oscuro' }); for (const s of [-1, 1]) g.forma(pSuave([[s * 210, -60], [s * 282, 20], [s * 276, 170], [s * 214, 200]], 6), 'oscuro')
        g.forma(CON, 'oscuro'); g.forma(CON.map(([x, y]) => [x * 0.9, y * 0.9]), 'papel', { sombra: false, som: [0, 24], den: 0.25 })
        g.recorta(c => { CON.forEach(([x, y], i) => i ? c.lineTo(x * 0.9, y * 0.9) : c.moveTo(x * 0.9, y * 0.9)); c.closePath() }, () => { // cuatro cosas, cada una en su lugar; se asoman de a una
          ;[['sobre', -92, -78, { s: 172, r: -7 }], ['telefono', 94, -76, { s: 188, r: 6 }], ['libreta', -92, 104, { s: 138, r: 4 }], ['reloj', 92, 106, { s: 168, hora: 21.4, r: -4 }]].forEach(([n, x, y, q], i) => { const e = golpe(t, 1.45 + i * 0.32, 0.26); g.objeto(n, x, y - 10 * e, { ...q, s: q.s * (1 + 0.14 * e), r: q.r + tem * (i % 2 ? 1 : -1) }) }) })
        { g.forma(CON.map(pan), ca > 0 ? 'tema' : 'claro', { som: [-28, 0], den: 0.3 }); if (ca > 0.15) { g.forma([[-150, 10], [150, 10], [142, 176], [-142, 176]].map(pan), 'claro', { sombra: false }); g.trazo([[-150, 52], [150, 52]].map(pan), { lw: 7, c: 'tinta' }); g.trazo([[-176, -96], [-90, -150], [90, -150], [176, -96]].map(pan), { lw: 7, c: 'tinta' }); g.forma([[84, -160], [104, -160], [108, -96], [80, -96]].map(pan), 'papel', { sombra: false }) } }
      })
      g.tira(p.tit, 540, 232, { t0: 1.35, tf: 4.95, s: 116 })
    }) }

  // ── 20 · doble fondo: la caja parece vacía. Dos golpecitos y se levanta el piso
  { const FI = Array.from({ length: 9 }, (_, i) => i < 4 ? [-150 + i * 100, 78, i] : [-200 + (i - 4) * 100, 0, i])
    pieza('x-cort-doble-fondo', F, { pal: 'rojo', sobre: true, hold: 5.2, que: 'Una caja de mago se muestra vacía; al golpear el piso se levanta un doble fondo con leads aplastados', a: 'nada', b: 'acá abajo', c: 'los que faltan' }, (g, t, p) => {
      const inc = 13 * (sin(cl((t - 0.7) / 1) * TAU)), k = res2(t), sal = i => cl(V9.res(t, 2.72 + i * 0.03, 2.4, 0.45), 0, 1.15), z = golpe(t, 2.1, 0.14) + golpe(t, 2.42, 0.14)
      g.recorte(540, 1306 + z * 6, { t0: 0, modo: 'larga', tf: 4.95, r: inc }, () => {
        g.forma(pRect(-300, -190, 600, 380), 'oscuro'); g.forma(pRect(-264, -190, 528, 344), 'papel', { sombra: false, som: [0, 44], den: 0.25 })
        // el piso falso gira desde la izquierda; los de abajo se inflan
        if (k > 0.01) FI.forEach(([x, al, i]) => { const e = sal(i), sy = mix(0.3, 1, min(1, e)); g.en(x, 154 - 46 * sy - max(0, e - 1) * 60 - al * min(1, e), { sy }, () => g.ficha(0, 0, 45, { e: i === 2 || i === 5 || i === 8 ? 'espera' : 'perdida', k: 0.25 })) })
        g.dib(-264, 78, { r: -0.62 * k }, () => g.forma(pRect(0, -14, 526, 30), 'tema', { som: [0, -10] }))
        if (k < 0.99) g.en(0, 300 * k * k, { o: 1 - k }, () => g.forma(pRect(-266, 84, 532, 74), 'oscuro', { sombra: false }))
        for (const s of [-1, 1]) g.forma(pRect(s < 0 ? -306 : 266, -196, 40, 392), 'tema', { som: [-10, 0] }); g.forma(pRect(-306, 154, 612, 44), 'tema', { som: [0, -14] })
      })
      const m = va(t, 1.75, 0.25, 'borde') - va(t, 2.62, 0.25, 'in2'); if (m > 0.01) g.con('cartulina', () => g.objeto('mano', mix(1500, 800, m), 1352 - 34 + 40 * z, { s: 520, r: -14 }))
      g.tira(p.a, 540, 232, { t0: 0.85, tf: 1.95, s: 116 }); g.tira(p.b, 540, 232, { t0: 2.72, tf: 3.5, s: 116, tono: 'papel' }); g.tira(p.c, 540, 232, { t0: 3.5, tf: 4.95, s: 116, an: 880, tono: 'tema' })
    })
    function res2(t) { return cl(V9.res(t, 2.62, 1.9, 0.5), 0, 1.1) } }
}
