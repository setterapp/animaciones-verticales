// Familia 02: votar como gesto. Elegir, dudar, cambiar el voto; encuestas de historias y de WhatsApp, quiz y deslizadores. Sin porcentajes.
// Todo lo que se vota acá es inventado. Los números y las caras son votos de la escena, nunca un resultado.
{ const { pieza, pr, res, mix, cl, rnd, alfa, col } = V9, { sin, cos, PI, min, max, abs } = Math
  V9.familia('encuesta', 'Encuestas, quiz y deslizadores', 'Votar como gesto: elegir, dudar y cambiar el voto, en Instagram y WhatsApp')

  // ══ Ayudas de la familia: las mismas pegatinas del kit, pero con cada barra, tilde y carita manejada a mano ══
  const AZ = '#4a5dfc', LS = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, est = (z, w) => ({ s: z, w, f: 'i', ls: LS(z) })
  const ancho = (s, z, w = 500) => V9.mide(s, est(z, w)), cabe = (s, A, z, w = 500) => min(z, z * A / ancho(s, z, w)), tx = (g, s, x, y, z, w, c, a = 'i', o = 1) => s && g.txt(s, x, y, { ...est(z, w), c, a, o })
  const LL = [[0, 0], [0.12, 0.05], [0.21, 0.17], [0.29, 0.52], [0.38, 0.83], [0.5, 1], [0.56, 1.023], [0.67, 1]], llena = (t, t0) => V9.tabla(t - t0, LL) // la barra de los votos: tarda, tira y frena
  const POP = [[0, 0], [0.07, 1.2], [0.15, 1.18], [0.25, 0.96], [0.38, 1]], pop = (t, t0) => t < t0 ? 0 : V9.tabla(t - t0, POP)
  const cursor = (g, x, y, z, c, u) => { if (u < 0.52 || (u - 0.52) % 1 > 0.4) g.rect(x + z * 0.05, y - z * 0.6, max(4, z * 0.075), z * 1.2, 2, c) }
  const tilde = (g, x, y, r, c, k = 1) => { if (k > 0) g.linea(V9.parcial([[x - r * 0.45, y + r * 0.03], [x - r * 0.1, y + r * 0.38], [x + r * 0.5, y - r * 0.34]], 0, k), c, r * 0.2) }
  // opción de Instagram dentro de la caja b. k barra · c su color · cb letra sobre la barra · f fondo
  const opcion = (g, s, b, o = {}) => { const q = V9.tema(g, { app: 'ig', ...o }), r = b.h * 0.28, z0 = o.z || b.h * 0.54, z = cabe(s, b.w - z0 * 1.2, z0, 600); g.rect(b.x0, b.y0, b.w, b.h, r, o.f || q.hond)
    const k = min(1, o.k || 0), le = c => tx(g, s, b.x0 + z0 * 0.6, b.y, z, o.w || 500, c); le(q.tx)
    // la letra cambia de color justo donde la tapa la barra
    if (k > 0) g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, r), () => g.recorta(c => c.rect(b.x0, b.y0, b.w * k, b.h), () => { g.rect(b.x0, b.y0, b.w, b.h, 0, o.f || q.hond); g.rect(b.x0, b.y0, b.w, b.h, 0, o.c || alfa(AZ, 0.34)); le(o.cb || q.tx) })); return b }
  // encuesta de historias: pregunta y opciones [{ s, k, c, cb… }]. (x, y) = centro del borde de arriba
  const tarjeta = (g, preg, x, y, o) => { const z = o.s || 60, w = o.an || 900, P = z * 0.8, H = z * 1.85, G = z * 0.28, L = preg ? preg.split('|') : [], q = V9.tema(g, { app: 'ig', ...o }), zq = L.reduce((a, l) => cabe(l, w - 2 * P, a, 700), z * 1.12), hq = L.length ? L.length * zq * 1.2 + z * 0.55 : 0, N = o.ops.length, b = V9.caja(x - w / 2, y, w, P * 1.9 + hq + N * H + (N - 1) * G)
    b.ops = o.ops.map((_, i) => V9.caja(b.x0 + P, y + P + hq + i * (H + G), w - 2 * P, H)); V9.pon(g, b, o, () => { g.rect(b.x0, y, w, b.h, z * 0.75, q.sup); L.forEach((l, i) => tx(g, l, x, y + P + (i + 0.5) * zq * 1.2, zq, 700, q.tx, 'c')); o.ops.forEach((e, i) => opcion(g, e.s, b.ops[i], { z, ...e })) }, 'foco'); return b }
  // encuesta de WhatsApp: renglones [{ s, k barra, mio 0…1, caras, nc cuántas se apoyaron }]. Cada caja de `ops` trae radio [x, y] y cara(j) → [x, y]
  const urna = (g, preg, x, y, o) => { const z = o.s || 56, w = o.an || 930, P = z * 0.8, H = z * (o.alto || 2.2), zq = cabe(preg, w - 2 * P, z * 1.12, 700), q = V9.tema(g, { app: 'wa' }), b = V9.caja(x - w / 2, y, w, P * 1.5 + zq * 1.5 + o.ops.length * H), X = b.x0 + P + z * 1.3, W = b.x1 - P - X, R = o.rc || z * 0.62, ct = o.yo ? q.txm : q.tx, ac = q.ac
    b.ops = o.ops.map((_, i) => { const Y = y + P * 0.9 + zq * 1.5 + i * H, c = V9.caja(X, Y, W, H); c.radio = [b.x0 + P + z * 0.45, Y + z * 0.62]; c.cara = j => [X + W - R - j * R * 1.35, Y + z * 0.56]; return c }); V9.pon(g, b, o, () => { g.rect(b.x0, y, w, b.h, z * 0.8, o.yo ? q.mia : q.suya); tx(g, preg, b.x0 + P, y + P * 0.8 + zq * 0.6, zq, 700, ct)
      o.ops.forEach((e, i) => { const c = b.ops[i], [rx, ry] = c.radio, r = z * 0.42; if (e.dib) return e.dib(c, { z, ct, q, r }); g.circ(rx, ry, r, null, alfa('#ffffff', 0.45), z * 0.06); if (e.mio > 0) { g.circ(rx, ry, r * 1.07 * e.mio, ac); tilde(g, rx, ry, r, '#0b1014', cl(e.mio)) } tx(g, e.s, X, ry, cabe(e.s, W - (e.nc ? R * 2 + (e.nc - 1) * R * 1.35 : 0) - z * 0.3, z), 400, ct); const by = c.y0 + z * 1.34, bh = z * 0.24; g.rect(X, by, W, bh, bh, alfa('#ffffff', 0.16)); if (e.k > 0.002) g.rect(X, by, max(bh, W * min(1, e.k)), bh, bh, ac) }) }, 'foco'); return b }
  // deslizador: v 0…1 · e tamaño del emoji (0 = no se dibuja) · preg con '|'. Devuelve dedo [x, y], X y W del riel
  const riel = (g, emoji, x, y, o = {}) => { const z = o.s || 64, w = o.an || 900, q = V9.tema(g, { app: 'ig', ...o }), L = o.preg ? o.preg.split('|') : [], P = z * 0.9, b = V9.caja(x - w / 2, y, w, P * 2 + L.length * z * 1.24 + (L.length ? z * 0.6 : 0) + z * 0.9), X = b.x0 + P + z * 0.3, W = w - 2 * P - z * 0.6, cy = b.y1 - P - z * 0.45, v = cl(o.v || 0), e = o.e ?? z * 1.35
    V9.pon(g, b, o, () => { g.rect(b.x0, y, w, b.h, z * 0.75, o.f || q.sup); L.forEach((l, i) => tx(g, l, x, y + P * 0.85 + (i + 0.5) * z * 1.24, cabe(l, w - 1.2 * P, z, 700), 700, q.tx, 'c')); g.rect(X, cy - z * 0.17, W, z * 0.34, z, q.hond); if (v > 0) g.rect(X, cy - z * 0.17, max(z * 0.34, W * v), z * 0.34, z, o.c || '#ff3b6b'); if (e) g.txt(emoji, X + W * v, cy, { s: e, f: 'i', w: 400, ls: 0 }) }, 'corte'); return Object.assign(b, { X, W, cy, dedo: [X + W * v, cy] }) }
  const cerca = (b, d = 110) => [b.x1 - d, b.y] // el dedo toca la opción por la derecha: no tapa lo que dice

  // ══ SOBRE EL PLANO ══
  pieza('r-encu-destapa', 'encuesta', {
    sobre: true, pal: 'vidrio-dm', hold: 5.8, que: 'Vota una opción y recién ahí aparecen las barras: la otra estaba llena',
    q: 'tus leads son…', ops: ['malos', 'nadie los contestó'],
  }, (g, t, p) => {
    const tv = 2.35, k = llena(t, tv + 0.06), v = t >= tv + 0.06, b = tarjeta(g, p.q, 540, 1086, { s: 60, an: 930, t0: 0.2, tf: 5.3, ops: [{ s: p.ops[0], k: 0.16 * k, c: alfa('#ffffff', 0.3) }, { s: p.ops[1], k, c: AZ, w: v ? 600 : 500 }] })
    V9.dedo(g, [[1.0, cerca(b.ops[1])], [1.95, cerca(b.ops[0])]], { toca: tv, tf: tv + 0.35 })
  })

  pieza('r-encu-cambia-voto', 'encuesta', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'El tilde pasa de una opción a la otra y la carita se muda con él',
    q: '¿qué hacemos?', ops: ['contratar otro setter', 'arreglar el seguimiento'], cara: 'Leo',
  }, (g, t, p) => {
    const a = 1.15, c = 3.35, m = pr(t, c + 0.05, 0.42, 'io5'), k = llena(t, a) * (1 - pr(t, c, 0.3)), k2 = llena(t, c + 0.1), o = { s: 58, an: 940, yo: true, t0: 0.2, tf: 5.9 }
    const b = urna(g, p.q, 540, 1086, { ...o, rc: 44, ops: [{ s: p.ops[0], k, nc: 1, mio: t < c ? pop(t, a) : 1 - pr(t, c, 0.12) }, { s: p.ops[1], k: k2, nc: 1, mio: pop(t, c + 0.16) }] })
    // la cara salta de renglón: sale hacia el costado y vuelve a apoyarse
    const [x0, y0] = b.ops[0].cara(0), [x1, y1] = b.ops[1].cara(0), s = pop(t, a + 0.08); if (s > 0) V9.pon(g, V9.caja(x0 - 60, y0 - 60, 120, 260), { tf: 5.9 }, () => V9.cara(g, p.cara, mix(x0, x1, m) - 46 * sin(PI * m), mix(y0, y1, m), 44 * s))
    V9.dedo(g, [[0.85, b.ops[0].radio], [2.5, [b.ops[0].radio[0] + 40, b.ops[0].radio[1] + 60]], [3.15, b.ops[1].radio]], { toca: [a, c], tf: c + 0.35, r: 48 })
  })

  pieza('r-encu-tiembla', 'encuesta', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'El emoji va casi hasta el final, vuelve y tiembla en el medio sin decidirse',
    q: '¿cuánto confiás en|tu equipo un viernes?', emoji: '😬',
  }, (g, t, p) => {
    const ti = 0.95, tb = 2.15, ts = 4.6, te = pr(t, tb + 0.55, 0.3, 'lin') * (1 - pr(t, ts - 0.12, 0.12, 'lin')), v = mix(0.9, 0.5, pr(t, tb, 0.75, 'inout')) + te * (0.016 * sin(t * 41) + 0.022 * sin(t * 5.3))
    const o = { s: 68, an: 930, preg: p.q, v: v * pr(t, ti, 0.85, 'sua'), t0: 0.2, tf: 5.5, entra: 'foco' }, b = riel(g, p.emoji, 540, 1150, o), k = pr(t, ti, 0.3) * (1 - pr(t, ts, 0.28, 'in2')), a = t < ts + 0.28 ? 0 : 0.14 * sin(PI * cl((t - ts - 0.28) / 0.22))
    // el grande vive arriba de la tarjeta mientras lo sostienen; al soltarlo cae a su lugar y ahí se queda
    if (k > 0 || a > 0.001) g.en(b.dedo[0], mix(b.cy, b.y0 - 16, k), { sx: 1 + a, sy: 1 - a }, () => g.txt(p.emoji, 0, 0, { s: mix(92, 178, k), f: 'i', w: 400, ls: 0 }))
    V9.dedo(g, [[ti - 0.1, [b.dedo[0], b.dedo[1] + 34]]], { toca: ti, tf: ts })
  })

  pieza('r-encu-escala', 'encuesta', {
    sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'La pregunta arriba, el deslizador en el pecho: avanza un tramo con cada frase',
    q: 'ganas de contratar otro', emoji: '😅',
  }, (g, t, p) => {
    const T = [1.2, 2.7, 4.2], v = V9.valor(t, [[0, 0.02], ...T.map((q, i) => [q, [0.34, 0.67, 1][i]])], 0.6, 'io5'), z = cabe(p.q, 820, 74, 600), w = ancho(p.q, z, 600) + z * 1.3, h = z * 1.9, fin = { t0: 0.2, tf: 6.1 }
    V9.pon(g, V9.caja(540 - w / 2, 236 - h / 2, w, h), fin, () => { g.rect(540 - w / 2, 236 - h / 2, w, h, h * 0.4, V9.tema(g).sup); tx(g, p.q, 540, 236, z, 600, '#ffffff', 'c') }, 'foco')
    const golpe = T.reduce((a, q) => a + 0.16 * sin(PI * cl((t - q - 0.42) / 0.3)), 1), b = riel(g, p.emoji, 540, 1190, { s: 82, an: 930, v, e: 0, ...fin, entra: 'foco' })
    V9.pon(g, b, { ...fin, entra: 'foco' }, () => g.txt(p.emoji, ...b.dedo, { s: mix(104, 236, v) * golpe, f: 'i', w: 400, ls: 0 }))
  })

  pieza('r-encu-agrega', 'encuesta', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'Nadie vota hasta que alguien agrega la opción que faltaba',
    q: '¿cuándo le contestás?', ops: ['al toque', 'en el día'], nueva: 'cuando pueda', agrega: 'agregar opción', caras: ['Julián', 'Sofi', 'Fede', 'Nico'],
  }, (g, t, p) => {
    const ta = 1.5, k = V9.tecleo([p.nueva], t - ta - 0.45, { vel: 1.2, duda: false }), tl = ta + 0.45 + k.fin + 0.45, n = p.caras.length, fila = { s: p.nueva, nc: n, k: llena(t, tl), dib: t >= tl - 0.2 ? null : (c, { z, ct, q, r }) => { const [rx, ry] = c.radio; if (t < ta) { V9.icono(g, 'mas', rx, ry, z * 0.95, q.ac, { lw: 2.4 }); return tx(g, p.agrega, c.x0, ry, z, 400, q.ac) } g.circ(rx, ry, r, null, alfa('#ffffff', 0.45), z * 0.06); z = cabe(p.nueva, c.w - 280, z); tx(g, k.s, c.x0, ry, z, 400, ct); cursor(g, c.x0 + (k.s ? ancho(k.s, z, 400) : 0), ry, z, q.cur, t < ta + 0.45 ? 0 : k.u) } }
    const b = urna(g, p.q, 540, 1080, { s: 56, an: 930, alto: 1.95, rc: 42, t0: 0.2, tf: 6.3, ops: [...p.ops.map(s => ({ s })), fila] })
    V9.pon(g, b, { tf: 6.3 }, () => p.caras.forEach((c, j) => { const q = n - 1 - j, [x, y] = b.ops[2].cara(q), s = pop(t, tl + j * 0.17); if (s > 0) { g.circ(x, y, 46 * s, '#26282a'); V9.cara(g, c, x, y, 41 * s) } }))
    V9.dedo(g, [[1.2, [b.ops[2].x0 + 330, b.ops[2].radio[1]]]], { toca: ta, tf: ta + 0.3 })
  })

  // ══ VENTANA ══
  pieza('r-encu-un-voto', 'encuesta', {
    pal: 'negro', hold: 6.8, que: 'La raya va y viene con cada voto, frena en el empate y espera el tuyo',
    q: '¿el lead|era malo?', ops: ['era|malo', 'llegué|tarde'], izq: ['Nico', 'Sofi', 'Tomás'], der: ['Caro', 'Bruno', 'Vera'],
  }, (g, t, p) => {
    const V = [[0.9, 1], [1.5, -1], [1.95, -1], [2.7, 1], [3.15, 1], [3.85, -1]], xd = 540 + V.reduce((a, [q, s]) => a + s * 58 * res(t, q + 0.12, 2.1, 0.5), 0), A = V9.caja(110, 740, 860, 680)
    V9.historia(g, 540, 960, { w: 960, h: 1660, fondo: 'escritorio', luz: 0.62, n: 3, i: 1, va: 9 }, () => {
      V9.titular(g, p.q, 540, 520, { s: 160, w: 700, an: 860, c: '#ffffff' })
      g.recorta(c => c.roundRect(A.x0, A.y0, A.w, A.h, 64), () => { g.rect(A.x0, A.y0, A.w, A.h, 0, '#ffffff'); g.rect(xd, A.y0, 900, A.h, 0, '#3b53ff'); g.rect(xd - 5, A.y0, 10, A.h, 0, '#0b1014')
        ;[[A.x0, xd, '#0b1014'], [xd, A.x1, '#ffffff']].forEach(([a, b, c], i) => p.ops[i].split('|').forEach((l, j) => tx(g, l, (a + b) / 2, A.y0 + 170 + j * 136, cabe(l, 322, 138, 700), 700, c, 'c'))) })
      let n = [0, 0]; V.forEach(([q, s]) => { const i = s > 0 ? 0 : 1, j = n[i]++, u = pr(t, q, 0.34, 'out5'); if (t < q) return; const x = i ? A.x1 - 74 - j * 104 : A.x0 + 74 + j * 104; V9.cara(g, (i ? p.der : p.izq)[j], x + (i ? 1 : -1) * 520 * (1 - u), A.y1 - 86, 46) })
    })
    // empate: el dedo se queda flotando sobre la raya
    V9.dedo(g, [[4.7, [540 + 26 * sin((t - 4.7) * 2.6), 1250 - 40 * pr(t, 4.7, 0.6)]]], { r: 70 })
  })

  pieza('r-encu-lo-mismo', 'encuesta', {
    pal: 'azul', hold: 5.8, que: 'Dos botones que dicen lo mismo: duda entre los dos y los vota juntos',
    q: '¿revisaste|los chats?', ops: ['todavía no', 'ahora los miro'],
  }, (g, t, p) => {
    const tv = 3.55, k = llena(t, tv + 0.05), ap = (t >= tv && t < tv + 0.12) ? 0.97 : 1
    V9.historia(g, 540, 960, { w: 940, h: 1640, fondo: 'cocina', luz: 0.78, n: 3, i: 0, va: 9 }, () => {
      const b = tarjeta(g, p.q, 540, 560, { s: 88, an: 840, sc: ap, ops: p.ops.map(s => ({ s, k, c: AZ, cb: '#ffffff', w: 600 })) }), [a, c] = b.ops.map(o => [o.x1 - 96, o.y + 14]), m = [a[0] + 6, (a[1] + c[1]) / 2], j = pr(t, 3.0, 0.4, 'sua'), y = t > 2.4 ? 9 * sin((t - 2.4) * 9) * (1 - j) : 0
      // de uno a otro, se queda en el medio y se abre en dos dedos
      if (t < 3) V9.dedo(g, [[0.55, a], [1.25, c], [1.8, a], [2.35, [m[0], m[1] + y]]], { r: 60 })
      else for (const q of [a, c]) V9.dedo(g, [[2.4, [mix(m[0], q[0], j), mix(m[1], q[1], j)]]], { r: 60, toca: tv, tf: tv + 0.7 })
    })
  })

  pieza('r-encu-se-sale', 'encuesta', {
    pal: 'negro', hold: 5.6, que: 'El riel no alcanza: la carita sigue de largo y se asoma por fuera de la historia',
    q: '¿cuánto te cansa|perseguir gente?', emoji: '🫠',
  }, (g, t, p) => {
    // la historia va centrada: el borde negro de la derecha solo se nota cuando la carita lo pisa
    const v = pr(t, 0.75, 1.15, 'sua'), f = pr(t, 1.9, 0.75, 'io5'), cae = pr(t, 2.9, 2.4, 'sua'); let b
    V9.historia(g, 540, 960, { w: 800, h: 1560, fondo: 'cuarto', luz: 0.85, n: 3, i: 1, va: 9 }, () => { b = riel(g, p.emoji, 540, 800, { s: 82, an: 710, preg: p.q, v, e: 0 }) })
    const X = mix(b.dedo[0], 882, f), z = mix(112, 312, f); g.en(X, b.cy + 60 * cae + z * 0.4, { r: 0.2 * f + 0.05 * sin(t * 2.4) * f, sx: 1 + 0.06 * cae, sy: 1 - 0.09 * cae }, () => g.txt(p.emoji, 0, -z * 0.4, { s: z, f: 'i', w: 400, ls: 0 }))
    V9.dedo(g, [[0.6, [b.dedo[0], b.cy + 30]]], { toca: 0.75, tf: 1.95, r: 60 })
  })

  pieza('r-encu-arma', 'encuesta', {
    pal: 'negro', hold: 6.2, que: 'Arma la encuesta: cambia el «no» por la respuesta de verdad y toca Listo',
    q: '¿tu setter|siguió al lead?', ops: ['sí', 'no'], b: 'me dijo que sí', listo: 'Listo',
  }, (g, t, p) => {
    const k = V9.tecleo([p.ops[1], 1.15, '<', 0.25, p.b], t + 0.3, { vel: 1.15, duda: false }), tl = k.fin - 0.3 + 0.75, u = pr(t, tl + 0.12, 0.6, 'out5')
    V9.foto(g, 'gimnasio', 0, 0, 1080, 1920, { luz: mix(0.34, 0.86, u) })
    if (t < tl + 0.12) tx(g, p.listo, 1000, 300, 76, 700, t >= tl ? '#9aa0a5' : '#ffffff', 'd')
    g.en(540, mix(740, 900, u), { s: mix(1, 1.05, u), r: -0.07 * u }, () => { const b = tarjeta(g, p.q, 0, -340, { s: 80, an: 880, ops: [{ s: p.ops[0] }, { s: u > 0 ? p.b : k.s, }] }), o = b.ops[1]; if (t < tl) cursor(g, o.x0 + 48 + (k.s ? ancho(k.s, cabe(k.s, o.w - 96, 80, 600)) : 0), o.y, 80,'#1d6bd9', k.u) })
    V9.teclado(g, 1230, { tec: k, tema: 'oscuro', tf: tl + 0.12, sale: 'baja' })
    V9.dedo(g, [[tl - 0.3, [915, 300]]], { toca: tl, tf: tl + 0.25, r: 66 })
  })

  // ══ MESA DE LUZ ══
  pieza('r-encu-finde', 'encuesta', {
    pal: 'noche', hold: 6.2, que: 'Una encuesta en el grupo un viernes a la noche: pasan las horas y nadie vota',
    q: '¿quién toma|el sábado?', ops: ['yo', 'yo no puedo'], horas: ['21:40', '23:15', '1:50'],
  }, (g, t, p) => {
    const T = [0, 2.5, 4.2], L = [1, 0.5, 0.16], i = t < T[1] ? 0 : t < T[2] ? 1 : 2, luz = L[i] * V9.prende(t, 0.5), o = { app: 'wa', tema: i ? 'oscuro' : 'claro', s: 78, an: 950, ops: p.ops, t0: 0.5, entra: 'corte' }, b = V9.encuesta(g, p.q, 540, 860, { ...o, solo: true })
    V9.cuarto(g, { luz: 0.55 * L[i], motivo: 'ventana', x: 640, y: 1000 }); V9.resplandor(g, b, luz, { alcance: 760, fuerza: 0.36 })
    V9.hora(g, p.horas[i], 540, 500, { s: 360, c: col('#5b6a63', '#eef2ef', L[i]) })
    V9.encuesta(g, p.q, 540, 860, { ...o, o: [1, 1, 0.5][i] })
  })

  // ══ SEGUNDA TANDA: sobre el plano ══
  pieza('r-encu-caras', 'encuesta', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'Tres renglones: las caras se apoyan en los dos primeros y en el último no se apoya ninguna',
    ops: ['contesto rápido', 'califico', '*escribo de *nuevo'], uno: ['Sofi', 'Julián', 'Vera', 'Fede'], dos: ['Caro', 'Nico'],
  }, (g, t, p) => {
    const C = [p.uno, p.dos, []], T = [0.95, 2.35]
    p.ops.forEach((s, i) => { const b = V9.caja(75, 1090 + i * 138, 930, 122); V9.pon(g, b, { t0: 0.2 + i * 0.1, tf: 5.5 }, () => { g.rect(b.x0, b.y0, b.w, b.h, 44, V9.tema(g).suya); V9.titular(g, s, b.x0 + 44, b.y, { s: 66, w: 500, a: 'i', an: C[i].length ? 600 : 850, sel: 4.1 })
      C[i].forEach((c, j) => { const u = t - T[i] - j * 0.27, x = b.x1 - 70 - (C[i].length - 1 - j) * 62; if (u < 0) return; const k = pr(u, 0, 0.2, 'in2'), a = 1 + 0.12 * sin(PI * cl((u - 0.2) / 0.2)); g.en(x, b.y + 44 - (i ? 110 : 190) * (1 - k), { o: cl(u / 0.08), sx: a, sy: 2 - a }, () => { g.circ(0, -44, 49, '#26282a'); V9.cara(g, c, 0, -44, 44) }) }) }, 'foco') })
  })

  pieza('r-encu-quiz', 'encuesta', {
    sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Quiz: dos respuestas salen mal y la tercera se marca sola antes del toque',
    q: '¿qué reel te trajo|la última venta?', ops: ['el último', 'el del gimnasio', 'no lo sé'],
  }, (g, t, p) => {
    const T = [1.35, 2.5, 3.55], ROJO = '#e5484d', VERDE = '#2fa866', L = p.q.split('|'), b = V9.caja(75, 1068, 930, 500), O = p.ops.map((_, i) => V9.caja(b.x0 + 32, b.y0 + 190 + i * 98, b.w - 64, 84)), z = 56
    V9.pon(g, b, { t0: 0.2, tf: 5.7 }, () => { g.rect(b.x0, b.y0, b.w, b.h, 46, V9.tema(g).sup); L.forEach((l, i) => tx(g, l, 540, b.y0 + 58 + i * 70, cabe(l, 850, 64, 700), 700, '#ffffff', 'c'))
      O.forEach((o, i) => { const u = t - T[i], v = u >= 0, bien = i === 2, c = bien ? VERDE : ROJO, dx = v && !bien ? 13 * sin(u * 46) * max(0, 1 - u / 0.32) : 0; g.en(o.x + dx, o.y, { s: v && bien ? 1 + 0.035 * sin(PI * cl(u / 0.3)) : 1, o: v && !bien ? mix(1, 0.62, pr(t, T[2], 0.3)) : 1 }, () => { const x = -o.w / 2 + 50; g.rect(-o.w / 2, -42, o.w, 84, 26, v ? c : V9.tema(g).hond); g.circ(x, 0, 32, v ? '#ffffff' : null, v ? null : alfa('#ffffff', 0.5), 4); if (!v) tx(g, 'ABC'[i], x, 0, 44, 600, '#ffffff', 'c'); else if (bien) tilde(g, x, 0, 32, c, pr(u, 0.05, 0.2)); else V9.icono(g, 'cruz', x, 0, 48, c, { lw: 3.4 }); tx(g, p.ops[i], x + 58, 0, cabe(p.ops[i], 720, z), v ? 600 : 500, '#ffffff') }) }) }, 'foco')
    V9.dedo(g, [[1.0, cerca(O[0])], [2.2, cerca(O[1])], [3.7, [O[2].x1 - 90, O[2].y - 62]]], { toca: T.slice(0, 2), tf: 3.95 })
  })

  // ══ SEGUNDA TANDA: ventana ══
  pieza('r-encu-tres-dias', 'encuesta', {
    pal: 'negro-oscuro', hold: 6.6, que: 'La misma encuesta tres días seguidos: solo cambia la opción votada',
    dias: ['lunes', 'miércoles', 'viernes'], q: '¿le escribiste|a Caro?', ops: ['mañana', 'el lunes seguro', 'uh'],
  }, (g, t, p) => {
    const T = [0, 2.0, 4.0], i = t < T[1] ? 0 : t < T[2] ? 1 : 2, k = llena(t, T[i] + 0.55)
    V9.historia(g, 540, 960, { w: 980, h: 1700, fondo: 'calle', luz: 0.8, n: 3, i, t0: T[i], va: i < 2 ? 2 : 3.4 }, () => {
      V9.titular(g, p.dias[i], 540, 420, { s: 200, an: 860, w: 700, c: '#ffffff' })
      tarjeta(g, p.q, 540, 620, { s: 80, an: 860, ops: p.ops.map((s, j) => j === i ? { s, k, c: AZ, w: 600 } : { s }) })
    })
  })

  pieza('r-encu-opcion-puerta', 'encuesta', {
    pal: 'negro', hold: 5.6, que: 'La opción votada crece hasta ser el fondo de la escena que sigue',
    q: '¿quién agenda?', ops: ['el que contesta', 'el que *sigue'],
  }, (g, t, p) => {
    const tv = 1.75, te = 2.55, k = pr(t, te, 0.72, 'io5'), s = V9.limpia(p.ops[1]), n = llena(t, tv + 0.05); let o
    if (k < 1) V9.historia(g, 540, 960, { w: 940, h: 1640, fondo: 'gimnasio', luz: 0.7, n: 3, i: 2, va: 9 }, () => { o = tarjeta(g, p.q, 540, 600, { s: 88, an: 840, ops: [{ s: p.ops[0] }, { s, k: n, c: AZ, cb: '#ffffff', w: 600 }] }).ops[1] })
    V9.dedo(g, k < 1 ? [[1.0, cerca(V9.caja(o.x0, o.y0 - 188, o.w, o.h))], [1.55, cerca(o)]] : [[0, [0, 0]]], { toca: tv, tf: tv + 0.4, r: 60 })
    if (t < te) return
    const zf = cabe(s, 930, 190, 600), z0 = cabe(s, 999, 88, 600), z = mix(z0, zf, k)
    if (k < 1) { g.rect(mix(o.x0, 0, k), mix(o.y0, 0, k), mix(o.w, 1080, k), mix(o.h, 1920, k), mix(o.h * 0.28, 60, k) * (1 - k * 0.6), AZ); g.txt(s, mix(o.x0 + 53, 540 - ancho(s, zf, 600) / 2, k), mix(o.y, 960, k), { s: z, w: 600, f: 'i', ls: mix(LS(z0), LS(zf), k), a: 'i', c: '#ffffff' }) }
    else { g.fondo(AZ); V9.titular(g, p.ops[1], 540, 960, { s: zf, w: 600, an: 2000, c: '#ffffff', sel: te + 1.0, cs: { cur: '#ffffff', selO: 0.3 } }) }
  })

  pieza('r-encu-corrige-mano', 'encuesta', {
    pal: 'gris', hold: 6.6, que: 'El rotulador corrige una palabra de la pregunta y las barras se dan vuelta',
    q: ['¿tus leads', 'son', 'fríos?'], mano: 'quedaron', ops: ['culpa del lead', 'culpa mía'],
  }, (g, t, p) => {
    const tt = 1.7, tm = 2.35, tc = 3.75, v = t >= tc, r = '#f0322b'
    V9.historia(g, 540, 960, { w: 960, h: 1660, fondo: 'atardecer', luz: 0.85, n: 3, i: 1, va: 9 }, () => {
      // un renglón por palabra, a la izquierda: al lado de la que sobra queda lugar para la mano
      g.rect(100, 380, 880, 1040, 64, '#ffffff'); const z = min(...p.q.map(s => cabe(s, 760, 150, 700))), x = 160, a = ancho(p.q[1], z, 700)
      p.q.forEach((s, i) => tx(g, s, x, 500 + i * 158, z, 700, '#0b1014', 'i', i === 1 ? mix(1, 0.4, pr(t, tt, 0.4)) : 1))
      ;[0, 1].forEach(i => opcion(g, p.ops[i], V9.caja(150, 970 + i * 200, 780, 176), { z: 84, k: v === (i === 1) ? 1 : 0.22, c: v === (i === 1) ? AZ : alfa(AZ, 0.22), cb: v === (i === 1) ? '#ffffff' : undefined, w: 600 }))
      V9.rotula(g, V9.caja(x, 604, a, 120), { t0: tt, tipo: 'tacha', c: r, lw: 17, m: 24, d: 0.35 }); const xm = x + a + 40; V9.aMano(g, p.mano, xm, 652, { a: 'i', t0: tm, s: min(180, 180 * (950 - xm) / V9.mide(p.mano, { s: 180, f: 'h', w: 600 })), c: r, r: -0.03, d: 0.75 })
    })
  })

  pieza('r-encu-ver-votos', 'encuesta', {
    pal: 'negro', hold: 7, que: 'Sube la hoja de votantes y el dedo se encuentra en la opción que no quería',
    q: '¿cuándo seguís|a tus leads?', ops: ['el mismo día', 'cuando me acuerdo'], titulo: 'votos', votan: ['Sofi', 'Fede', 'Julián'], vos: '*vos', cara: 'Leo',
  }, (g, t, p) => {
    const ts = 1.45, k = V9.empuja(t, ts), Y = mix(1980, 400, k), F = [], z = 82
    V9.historia(g, 540, 960, { w: 1000, h: 1760, fondo: 'escritorio', luz: 0.75 - 0.4 * k, n: 3, i: 1, va: 9 }, () => tarjeta(g, p.q, 540, 580, { s: 84, an: 900, ops: p.ops.map(s => ({ s })) }))
    if (k > 0) { g.rect(0, Y, 1080, 1700, [64, 64, 0, 0], '#ffffff'); g.rect(490, Y + 26, 100, 10, 5, '#c9cdd1'); tx(g, p.titulo, 540, Y + 100, 78, 700, '#0b1014', 'c')
      let y = Y + 200; [p.votan, [p.vos]].forEach((L, i) => { const zo = cabe(p.ops[i], 940, 64, 600); tx(g, p.ops[i], 70, y + 30, zo, 600, '#6d7479'); y += 100; L.forEach(n => { const c = V9.caja(70, y, 940, 156); F.push(c); y += 156; const yo = n === p.vos, u = V9.titular
        if (t >= 2.35 + (F.length - 1) * 0.52 && t < 2.35 + F.length * 0.52 && !yo) g.rect(40, c.y0 + 4, 1000, 148, 40, '#eff0f2'); V9.cara(g, yo ? p.cara : n, 132, c.y, 62); u(g, n, 236, c.y, { s: yo ? 110 : z, w: yo ? 700 : 500, a: 'i', c: '#0b1014', sel: 4.4, cs: { cur: '#1d6bd9', selO: 0.27 } }) }); y += 44 }) }
    // sube la hoja de un tirón y después baja nombre por nombre
    if (t < 2.05) V9.dedo(g, [[1.1, [800, 1560]], [1.85, [800, 900]]], { toca: 1.3, tf: 1.8, r: 60 })
    else V9.dedo(g, [[2.3, cerca(F[0])], [2.85, cerca(F[1])], [3.4, cerca(F[2])], [4.05, cerca(F[3], 420)]], { toca: 4.3, tf: 4.7, r: 60 })
  })

  // ══ BORRADOR ══
  pieza('r-encu-opciones-honestas', 'encuesta', {
    pal: 'campo-dm', hold: 7, que: 'Al armar la encuesta cada opción empuja a la anterior y es más sincera',
    q: '¿seguís a|tus leads?', ops: ['siempre', 'casi siempre', 'cuando avisan'], guia: 'opción',
  }, (g, t, p) => {
    const n = p.ops.length, T = []; let a = 0.7
    // cada opción se escribe, espera y al terminar nace la siguiente
    const E = p.ops.map(s => { const q = V9.tecleo([s], t - a, { vel: 1.25, duda: false }), e = { q, a, b: a + q.fin + 0.55 }; a = e.b + 0.5; T.push(e.b); return e }), act = T.reduce((s, q) => s + V9.empuja(t, q), 0), H = 212, Y0 = 900 + act * 112, z = 118
    g.fondo('#e6e8eb'); V9.titular(g, p.q, 80, Y0 - act * H - 256, { s: 142, w: 700, a: 'i', an: 900 })
    for (let i = 0; i <= n; i++) { const u = i ? pr(t, T[i - 1], 0.3, 'out5') : 1; if (u <= 0) continue; const y = Y0 + (i - act) * H, viva = t >= (i ? T[i - 1] : -1) && (i === n || t < T[i]), s = i < n ? E[i].q.s : '', q = V9.tema(g)
      g.en(540, y, { o: u, s: mix(0.94, 1, u) }, () => { g.rect(-470, -90, 940, 180, 52, '#ffffff', viva ? AZ : null, 7); const zz = i < n ? cabe(p.ops[i], 820, z) : z; if (s) tx(g, s, -414, 0, zz, 500, q.tx); else tx(g, `${p.guia} ${i + 1}`, -414, 0, z, 400, '#b3b9be'); if (viva) cursor(g, -414 + (s ? ancho(s, zz) : -14), 0, zz, q.cur, s ? E[i].q.u : t - (i ? T[i - 1] : 0)) }) }
    V9.teclado(g, 1348, { tec: E.map(e => e.q).find(q => q.tecla) })
  })

  // ══ MONTÓN ══
  pieza('r-encu-muro-rieles', 'encuesta', {
    pal: 'azul', hold: 6.8, que: 'Una pantalla de deslizadores clavados al principio; queda uno y el dedo lo lleva hasta el final',
    q: '¿seguiste a|este lead?', b: 'a *todos', emoji: '👋',
  }, (g, t, p) => {
    const tc = 2.75, ti = 3.75, v = mix(0.02, 1, pr(t, ti, 1.0, 'sua')), fin = ti + 1.05, o = { s: 92, an: 960, v, f: '#ffffff', e: mix(132, 190, v) }
    if (t < fin) V9.titular(g, p.q, 540, 760, { s: 158, w: 700 }); else V9.titular(g, p.b, 540, 760, { s: 230, w: 700, sel: fin + 0.35, cs: { cur: '#ffffff', selO: 0.32 } })
    V9.monton(g, { n: 24, t0: 0.35, dur: 1.5, prop: 4.4, alto: [128, 190], aire: 56, giro: 6, hueco: { x: 540, y: 880, w: 960, h: 560 }, cae: tc, dib: (g, i, w, h) => riel(g, p.emoji, 0, -h / 2, { s: h / 2.7, an: w, v: 0.02, f: '#ffffff' }) })
    const b = riel(g, p.emoji, 540, 920, o); V9.dedo(g, [[ti - 0.25, [b.dedo[0], b.dedo[1] + 46]]], { toca: ti, tf: fin, r: 62 })
  })

  pieza('r-encu-voto-aplasta', 'encuesta', {
    pal: 'crema', hold: 6.4, que: 'Los votos tapan una opción; la otra queda libre y se lee entera',
    q: '¿quién sigue|a tus leads?', ops: ['lo hago yo', 'lo hace un *sistema'], caras: ['Leo', 'Vera', 'Nico', 'Caro', 'Bruno', 'Sofi', 'Tomás', 'Mili', 'Fede', 'Lucía', 'Martín', 'Flor'],
  }, (g, t, p) => {
    const M = g.memo('pila', () => { const L = [], q = V9.azar(12); for (let i = 0; i < 44; i++) { const r = mix(84, 118, q()); let m = null; for (let k = 0; k < 16; k++) { const x = mix(20, 1060, q()); let y = 1960 - r; for (const s of L) { const d = (r + s.r) * 0.8, dx = abs(x - s.x); if (dx < d) y = min(y, s.y - Math.sqrt(d * d - dx * dx)) } if (!m || y > m.y) m = { x, y, r } } if (m.y > 1250) L.push(m) } return L })
    const pildora = (s, y, h, o) => { g.rect(75, y - h / 2, 930, h, 64, '#ffffff'); V9.titular(g, s, 540, y, { s: 128, w: 600, an: 830, ...o }) }
    pildora(p.ops[0], 1400, 240)
    M.forEach((m, i) => { const u = t - 1.5 - i * 0.055 - 0.02 * rnd(i, 2), k = cl(u / 0.46), a = sin(PI * cl((u - 0.46) / 0.22)) * 0.07; if (u <= 0) return; // entran por los costados, en arco: nada cruza la opción libre
      g.en(mix(m.x < 540 ? -140 : 1220, m.x, k), mix(1090, m.y, k * k) - 70 * sin(PI * k) + m.r, { sx: 1 + a, sy: 1 - a }, () => { g.circ(0, -m.r, m.r, '#f3efe8'); V9.cara(g, p.caras[i % p.caras.length], 0, -m.r, m.r - 8) }) })
    V9.titular(g, p.q, 540, 440, { s: 150, w: 700, an: 940 }); pildora(p.ops[1], 850, 260, { sel: 4.7 })
  })

  // ══ REPARTO ══
  pieza('r-encu-bandos', 'encuesta', {
    pal: 'escena-dm', hold: 7, que: 'Una raya en el piso y dos carteles: cuatro toman partido y una se queda en la raya',
    carteles: ['seguir|igual', 'cambiarlo'], izq: ['yo acá', 'igual'], der: ['ya fue', 'cambio'], c: 'ni idea',
  }, (g, t, p) => {
    const P = 1040; V9.piso(g, P); g.poli([[534, P], [546, P], [600, 1960], [480, 1960]], '#ffffff')
    p.carteles.forEach((s, i) => { const x = i ? 800 : 280, L = s.split('|'); g.elip(x, P + 26, 90, 9, alfa('#000000', 0.14)); g.rect(x - 11, 660, 22, P - 636, 0, '#767d84'); g.rect(x - 240, 320, 480, 360, 28, '#ffffff'); const z = L.reduce((a, l) => cabe(l, 410, a, 700), 124); L.forEach((l, j) => tx(g, l, x, 500 +(j - (L.length - 1) / 2) * 116, z, 700, '#121416', 'c')) })
    const o = { s: 82, paso: 560 }
    V9.personaje(g, p.izq[0], -260, 1180, { ...o, anda: [[0.3, 290]] }); V9.personaje(g, p.der[0], 1340, 1180, { ...o, yo: true, anda: [[0.75, 780]] })
    V9.personaje(g, p.izq[1], -260, 1375, { ...o, anda: [[1.4, 205]] }); V9.personaje(g, p.der[1], 1340, 1375, { ...o, yo: true, anda: [[1.8, 850]] })
    // la última cruza, prueba el otro lado y vuelve a la raya
    V9.personaje(g, p.c, -320, 1610, { ...o, s: 108, paso: 640, anda: [[2.4, 700], [4.6, 540]], poses: [[0, 'parado'], [5.2, 'sentado', 0.5]] })
  })
}
