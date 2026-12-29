// Familia 20: contestar sin escribir (barra de emojis, doble toque, stickers, GIF) y lo que eso deja sin contestar. Conversaciones inventadas.
{ const { pieza, pr, mix, cl, rnd, alfa, TAU, caja, hoja } = V9, { sin, cos, min, max, floor, PI } = Math
  V9.familia('reaccion', 'Reacciones y stickers', 'Contestar sin escribir, y lo que eso deja sin contestar')

  // ── lo que comparten las piezas de este archivo ──
  const est = (z, w = 400, m) => ({ s: z, w, f: 'i', ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, ...m })
  const tx = (g, s, x, y, z, w, c, a = 'i', o = 1) => g.txt(s, x, y, est(z, w, { c, a, o }))
  const emo = (g, e, x, y, z, o) => g.txt(e, x, y, { s: z, f: 'i', w: 400, ls: 0, ...o })
  const cabe = (s, z, an, w = 400) => z * min(1, an / max(...String(s).split('|').map(l => V9.mide(l, est(z, w)))))
  // capa del pecho: todo entra y sale junto, de borroso a nítido
  const capa = (g, D, fn) => V9.pon(g, caja(60, 1080, 960, 430), { t0: 0.15, tf: D - 0.42 }, fn, 'foco')
  // dibuja fn alrededor de un punto: escala, giro y opacidad con ese pivote
  const en = (g, x, y, o, fn) => g.en(x, y, o, c => { c.translate(-x, -y); fn() })
  // la misma esquina con reacciones que cambian: [[segundo, emoji | null], …]; null la quita
  const reac = (g, b, L, o = {}) => { const [e, a, u] = V9.ahora(g.t, L), r = V9.reaccion(g, b, '', { ...o, t0: 1e9 })
    if (e) V9.reaccion(g, b, e, { ...o, t0: g.t - u }); else if (a && u < 0.18) en(g, r.x, r.y, { s: 1 - pr(u, 0, 0.18, 'in2') }, () => V9.reaccion(g, b, a, o))
    return r }
  // barra de emojis: el que tiene el dedo encima crece y se levanta. px = x del dedo (null: ninguno)
  const EMO = ['👍', '❤️', '😂', '😮', '🙏']
  const barra = (g, x0, y, z, px, { t0, tf, L = EMO }) => { const t = g.t, E = z * 1.62, w = L.length * E + z * 0.6, h = z * 2, u = t - t0, s = t < tf ? 1 : 1 - pr(t, tf, 0.16, 'in2'), xs = L.map((_, i) => x0 + z * 0.3 + E * (i + 0.5)); if (u < 0 || s <= 0) return xs
    const a = max(h, w * V9.tabla(u, [[0, 0.1], [0.06, 0.2], [0.13, 0.56], [0.17, 0.9], [0.2, 1.03], [0.27, 1]]))
    en(g, x0, y + h / 2, { s, o: s }, () => { g.rect(x0, y - h / 2, a, h, h / 2, '#2b2f32'); L.forEach((e, i) => { const k = px == null ? 0 : cl(1 - Math.abs(px - xs[i]) / (E * 0.95)) ** 1.4, n = V9.tabla(u - 0.08 - i * 0.035, [[0, 0], [0.066, 1.25], [0.13, 1]]); if (n > 0) emo(g, e, xs[i], y - k * z * 0.95, z * 1.08, { sc: n * (1 + k * 0.95) }) }) }); return xs }

  // ── stickers: dibujos propios en una caja de 200×200, con el borde blanco troquelado que pone el teléfono ──
  const arco = (g, x, y, a, b, q0, q1, c, lw) => g.linea(Array.from({ length: 15 }, (_, i) => { const q = mix(q0, q1, i / 14); return [x + a * cos(q), y + b * sin(q)] }), c, lw)
  const carita = (g, r, m) => { const q = g.c.createRadialGradient(-r * 0.2, -r * 0.45, r * 0.1, 0, 0, r), M = '#5b3413';[[0, '#ffe88c'], [0.62, '#ffcd3c'], [1, '#f2a11d']].forEach(e => q.addColorStop(...e)); g.circ(0, 0, r, q)
    const ojos = up => { for (const d of [-1, 1]) arco(g, d * r * 0.36, -r * 0.1, r * 0.15, r * 0.16, up ? PI : 0, up ? TAU : PI, M, r * 0.085) }
    if (m === 'feliz') { ojos(true); arco(g, 0, r * 0.12, r * 0.44, r * 0.36, 0.12 * PI, 0.88 * PI, M, r * 0.085); for (const d of [-1, 1]) g.elip(d * r * 0.62, r * 0.2, r * 0.17, r * 0.12, alfa('#f0603a', 0.34)) }
    if (m === 'fiesta') { ojos(true); g.elip(-r * 0.05, r * 0.38, r * 0.13, r * 0.15, M); g.linea([[r * 0.05, r * 0.38], [r * 0.85, r * 0.2]], '#4a7dff', r * 0.13); g.circ(r * 0.92, r * 0.2, r * 0.15, '#ff5470'); g.poli([[-r * 0.72, -r * 0.62], [r * 0.3, -r * 0.93], [-r * 0.5, -r * 1.62]], '#4a7dff'); g.linea([[-r * 0.62, -r * 0.96], [r * 0.02, -r * 1.12]], '#ffe88c', r * 0.1); g.circ(-r * 0.5, -r * 1.6, r * 0.15, '#ff5470') } }
  const ART = {
    fiesta: g => g.en(4, 26, {}, () => carita(g, 66, 'fiesta')),
    perro: (g, s, v = 0) => { if (v === 1) { g.elip(0, 8, 98, 92, '#7f9cc9'); g.elip(0, 8, 78, 78, '#5f7dad') } if (v === 2) g.elip(0, 84, 96, 14, '#8fcbff')
      for (const d of [-1, 1]) g.elip(d * 64, -4, 21, 46, '#7c4f2c', null, 0, -d * 0.3); g.elip(0, 0, 64, 62, '#d79c60'); g.elip(d2(v) * 30, -12, 24, 27, '#b97b43'); g.elip(0, 30, 35, 27, '#f7e7d3'); g.elip(0, 15, 12, 9, '#2b1d16'); if (v === 4) { g.elip(0, 44, 15, 13, '#7a2f26'); g.elip(0, 51, 10, 7, '#ff8f8a') } else arco(g, 0, 48, 13, 10, PI * 1.12, PI * 1.88, '#2b1d16', 5)
      for (const d of [-1, 1]) { g.circ(d * 28, -8, 9, '#2b1d16'); g.circ(d * 28 + 3, -11, 3, '#ffffff'); g.linea(v === 4 ? [[d * 40, -34], [d * 22, -32]] : [[d * 40, -24], [d * 22, -32]], '#6b4122', 6); if (v !== 1 && v !== 4) g.linea([[d * 30, 8], [d * 34, v === 2 ? 78 : 42]], '#6fb8ff', 13) }
      if (v === 1) { g.poli([[-92, 40], [0, 66], [92, 40], [70, 100], [-70, 100]], '#7f9cc9'); g.linea([[-92, 40], [0, 66], [92, 40]], '#a9c0e4', 8) } if (v > 2) { g.poli([[-32, -52], [32, -52], [0, -106]], '#e4574c'); g.circ(0, -102, 10, '#ffcd3c') } },
    gato: g => { for (const d of [-1, 1]) { g.poli([[d * 76, -86], [d * 22, -46], [d * 68, -8]], '#8d949c'); g.poli([[d * 67, -68], [d * 36, -44], [d * 62, -22]], '#e9a7a0') } g.elip(0, 14, 78, 62, '#a4abb3'); g.elip(0, 38, 34, 24, '#eef0f2'); for (const d of [-1, 1]) { arco(g, d * 34, 0, 15, 10, 0, PI, '#24272b', 6); for (const y of [30, 44]) g.linea([[d * 40, y], [d * 92, y + (y - 36) * 0.9]], '#6d747b', 3.5) } g.elip(0, 25, 9, 6, '#d9736a'); arco(g, -9, 36, 9, 8, 0, PI, '#24272b', 4.5); arco(g, 9, 36, 9, 8, 0, PI, '#24272b', 4.5) },
    taza: (g, s) => { g.circ(56, 24, 28, null, '#c9463c', 15); g.rect(-72, -26, 124, 116, [10, 10, 34, 34], '#e4574c'); g.elip(-10, -26, 62, 14, '#f6d9d3'); g.elip(-10, -25, 52, 10, '#4a2d1c'); for (const d of [-34, -6, 22]) g.linea(V9.curva([[d, -48], [d + 9, -62], [d - 3, -76], [d + 6, -92]], 8), '#b9c2c9', 7); g.txt(s, -10, 38, est(cabe(s, 42, 108, 700), 700, { c: '#ffffff' })) },
    palabra: (g, s, c) => { const z = cabe(s, 78, 184, 800); g.en(0, 0, { r: -0.12 }, () => g.txt(s, 0, 0, est(z, 800, { c: c || '#ff4d3d' }))) },
    corazon: g => V9.icono(g, 'corazon', 0, 0, 200, '#ff3040', { lleno: true }),
    cactus: g => { g.linea([[0, 40], [0, -70]], '#3f9a5c', 52); g.linea([[-24, 10], [-58, 6], [-58, -28]], '#3f9a5c', 26); g.linea([[24, -8], [60, -12], [60, -48]], '#3f9a5c', 26); for (const [x, y] of [[-8, -64], [10, -40], [-10, -14], [10, 10]]) g.linea([[x, y], [x, y + 9]], '#c6ecc9', 4.5); g.circ(8, -92, 13, '#ff7a9c'); g.poli([[-46, 36], [46, 36], [34, 98], [-34, 98]], '#d9793f'); g.rect(-52, 28, 104, 20, 6, '#ec9154') },
    sol: g => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.linea([[70 * cos(a), 70 * sin(a)], [92 * cos(a), 92 * sin(a)]], '#ffb21a', 14) } g.circ(0, 0, 60, '#ffcd3c'); for (const d of [-1, 1]) g.circ(d * 20, -6, 6.5, '#5b3413'); arco(g, 0, 8, 22, 18, 0.1 * PI, 0.9 * PI, '#5b3413', 6) },
    torta: g => { g.rect(-80, 0, 160, 86, 14, '#f3c9a0'); g.rect(-80, 0, 160, 32, 12, '#ff8fab'); for (const x of [-56, -18, 22, 56]) g.linea([[x, 24], [x, 40 + 10 * (x % 4 === 0 ? 1 : 0)]], '#ff8fab', 20); for (const x of [-40, 0, 40]) { g.linea([[x, -6], [x, -48]], '#5f8dff', 11); g.elip(x, -68, 8, 14, '#ffb21a') } },
  }
  const d2 = v => v % 2 ? 1 : -1
  // (x, y) centro · z lado · s texto o variante. Se dibuja una sola vez, con su sombra corta
  const stick = (g, n, x, y, z, o = {}) => { if (z < 1) return; const B = 11, M = 34, sp = g.sprite(`st:${n}|${o.s || ''}|${o.v || 0}|${o.c || ''}|${o.borde === false}`, 200 + 2 * M, 200 + 2 * M, c => { const W = c.canvas.width, H = c.canvas.height, a = hoja(W, H), q = a.getContext('2d'); q.setTransform(c.getTransform()); q.translate(100 + M, 100 + M); g.c = q; try { ART[n](g, o.s, o.v ?? o.c) } finally { g.c = c }
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); if (o.borde !== false) { const s = hoja(W, H), e = s.getContext('2d'), k = W / (200 + 2 * M); for (let i = 0; i < 28; i++) e.drawImage(a, B * k * cos(i / 28 * TAU), B * k * sin(i / 28 * TAU)); e.globalCompositeOperation = 'source-in'; e.fillStyle = '#ffffff'; e.fillRect(0, 0, W, H); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 9 * k; c.shadowOffsetY = 3 * k; c.drawImage(s, 0, 0); c.shadowColor = 'transparent' } c.drawImage(a, 0, 0); c.restore() }, 2.2)
    g.en(x, y, { s: z / 200 * (o.sc ?? 1), r: o.r, o: o.o }, () => g.pega(sp, -100 - M, -100 - M)) }

  // ══ VIDRIO ══

  // El pulgar cae con peso sobre la esquina, la burbuja cede; el lead empieza a escribir algo y lo deja.
  pieza('r-reac-pulgar-cierra', 'reaccion', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'A una pregunta larga le cae un pulgar en la esquina; el lead amaga con escribir y la charla se termina ahí', a: 'me explicás cómo se paga y si puedo ir a la tarde?', e: '👍',
  }, (g, t, p, D) => capa(g, D, () => {
    const o = { s: 68, an: 940 }, tc = 2.1, m = V9.wa(g, p.a, 70, 1085, { ...o, solo: true }), k = V9.golpe(t, tc + 0.18, { w: m.w, lado: -1 }), X = m.x + k.px
    g.en(X, m.y1 + k.dy, { r: k.r }, c => { c.translate(-X, -m.y1); V9.wa(g, p.a, 70, 1085, o); const r = V9.reaccion(g, m, p.e, { s: 84, t0: tc + 0.15 }), f = pr(t, tc, 0.18, 'in2'); if (f > 0 && t < tc + 0.232) emo(g, p.e, r.x, r.y - 330 * (1 - f), 84 * mix(2.3, 1.15, f), { o: cl(f * 5) }) })
    V9.puntos(g, 70, m.y1 + 84, { s: 52, t0: 3.35, tf: 4.35, entra: 'foco', sale: 'funde' })
  }))

  // Una sola esquina que cambia de cara; entre la segunda y la tercera se queda vacía: está pensando.
  pieza('r-reac-cambia-tres', 'reaccion', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'La reacción cambia tres veces en la misma esquina, sin que nadie escriba', a: 'subió un poco el precio', emojis: ['😮', '😅', '🙏'],
  }, (g, t, p, D) => capa(g, D, () => {
    const [a, b, c] = p.emojis, m = V9.wa(g, p.a, 1010, 1085, { yo: true, s: 82, an: 860, hora: '18:20', visto: [0, 0, 0.9] })
    reac(g, m, [[1.35, a], [2.45, b], [3.35, null], [4.35, c]], { s: 112, lado: 'd' })
  }))

  // El dedo recorre la barra y cada emoji crece al pasar; suelta afuera y la burbuja queda como estaba.
  pieza('r-reac-barra-dedo', 'reaccion', {
    sobre: true, pal: 'vidrio', hold: 5.6, que: 'La barra de emojis se abre, el dedo la recorre entera y suelta afuera: no elige ninguno', a: 'no estoy segura',
  }, (g, t, p, D) => capa(g, D, () => {
    const z = 88, y = 1205, m = V9.wa(g, p.a, 72, 1330, { s: 92, solo: true }), ap = 1 - 0.035 * (pr(t, 0.85, 0.2) - pr(t, 1.1, 0.2)), E = z * 1.62, x = i => 72 + z * 0.3 + E * (i + 0.5)
    en(g, m.x0, m.y, { s: ap }, () => V9.wa(g, p.a, 72, 1330, { s: 92 }))
    const px = V9.tabla(t, [[1.35, 300], [1.6, x(0)], [2.0, x(1)], [2.35, x(2)], [2.75, x(3)], [3.05, x(4)], [3.35, x(3) + 20], [3.65, x(4)], [3.95, 960]]), py = V9.tabla(t, [[1.35, m.y], [1.62, y + 34], [3.6, y + 34], [3.98, 1440]]), sobre = t > 1.5 && t < 3.85
    barra(g, 72, y, z, sobre ? px : null, { t0: 1.1, tf: 4.12 })
    V9.dedo(g, [[0.75, [px, py]]], { tf: 4.12, r: 50, toca: [0.85, 1.6] })
  }))

  // Doble toque: el corazón queda pegado y del otro lado lo leen como un sí.
  pieza('r-reac-doble-toque-dm', 'reaccion', {
    sobre: true, pal: 'vidrio-dm', hold: 5.8, que: 'Doble toque, un corazón, y del otro lado ya la dieron por anotada', a: 'te anoto?', b: 'entonces te anoto', e: '❤️', quien: 'Sofi',
  }, (g, t, p, D) => capa(g, D, () => {
    const s = 76, x = 65, llega = t >= 3.3, sg = s * 0.62 * 2 + s * 0.3, m = V9.dm(g, p.a, llega ? x + sg : x, 1088, { s, cara: llega ? undefined : p.quien, solo: true }), ap = max(...[1.2, 1.42].map(q => t < q ? pr(t, q - 0.07, 0.07) : 1 - pr(t, q + 0.05, 0.12)))
    en(g, m.x, m.y, { s: 1 - 0.05 * ap }, () => V9.dm(g, p.a, llega ? x + sg : x, 1088, { s, cara: llega ? undefined : p.quien }))
    V9.reaccion(g, m, p.e, { s: 80, t0: 1.55, app: 'ig' })
    V9.dedo(g, [[1.05, [m.x + 60, m.y + 10]]], { toca: [1.2, 1.42], tf: 1.75, r: 50 })
    V9.dm(g, p.b, x, m.y1 + 85, { s, an: 900, cara: p.quien, t0: 3.3, entra: 'suave' })
  }))

  // Había un pulgar y ya no: la esquina queda marcada un segundo y el teléfono lo cuenta en una línea.
  pieza('r-reac-se-saca', 'reaccion', {
    sobre: true, pal: 'vidrio', hold: 5.6, que: 'La reacción estaba y ya no: alguien la quitó y la burbuja vuelve a quedar pelada', a: 'mañana 17:00 te va?', e: '👍', aviso: 'Caro sacó su 👍',
  }, (g, t, p, D) => capa(g, D, () => {
    const m = V9.wa(g, p.a, 1010, 1100, { yo: true, s: cabe(p.a, 86, 800), an: 940, visto: 3, hora: '' }), r = reac(g, m, [[-9, p.e], [1.7, null]], { s: 100, lado: 'd' }), k = pr(t, 1.7, 0.12) * (1 - pr(t, 2.1, 0.9, 'sua'))
    if (k > 0) g.rect(r.x0, r.y0, r.w, r.h, r.h / 2, null, alfa('#ffffff', 0.6 * k), 4)
    V9.sistema(g, p.aviso, 540, 1440, { s: 68, t0: 2.9 })
  }))

  // Solo, el emoji ocupa el pecho entero. Con dos palabras al lado se achica de golpe.
  pieza('r-reac-emoji-gigante', 'reaccion', {
    sobre: true, pal: 'vidrio', hold: 5, que: 'Un emoji solo se manda enorme; con una palabra al lado vuelve a ser chico', e: '🙌', b: 'el martes',
  }, (g, t, p, D) => {
    const s = 116, tc = 2.2, y = 1295, txt = p.e + '  ' + p.b, m = V9.wa(g, txt, 540, y, { a: 'c', v: 'c', s, an: 960, solo: true }), k = pr(t, tc, 0.2, 'inout'), x1 = m.x0 + s * 0.63 + V9.mide(p.e, est(s)) / 2, u = t - 0.2
    if (u > 0 && k < 1) { const e = V9.tabla(u, [[0, 0.5], [0.08, 1.1], [0.16, 1.16], [0.28, 0.97], [0.4, 1]]), palma = 0.07 * sin(PI * cl((t - 1.05) / 0.22)) + 0.07 * sin(PI * cl((t - 1.35) / 0.22)); emo(g, p.e, mix(540, x1, k), y, mix(390, s, k), { sc: e + palma, o: cl(u / 0.08) }) }
    if (t >= tc + 0.16) V9.wa(g, txt, 540, y, { a: 'c', v: 'c', s, an: 960, t0: tc + 0.16, entra: 'pega', tf: D - 0.42 })
  })

  // El globito de la reacción se abre en su lugar y muestra quiénes son: los tres del equipo.
  pieza('r-reac-quien-reacciono', 'reaccion', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Toca la reacción para ver quién la puso: son tres del equipo y el lead no está', a: 'tomás me contestó', e: '🔥', quien: ['Julián|setter', 'Fede|setter', 'Sofi|setter'],
  }, (g, t, p, D) => capa(g, D, () => {
    const m = V9.wa(g, p.a, 1010, 1085, { yo: true, s: cabe(p.a, 76, 820), an: 940, visto: 3 }), L = p.quien.slice(0, 3), n = L.length, k = pr(t, 2.05, 0.34, 'out5'), r = V9.reaccion(g, m, p.e, { s: 74, lado: 'd', n: String(n), t0: k > 0 ? 1e9 : 0.75 }), H = 84
    if (k > 0) { const y0 = mix(r.y0, m.y1 + 14, k), x0 = mix(r.x0, 130, k), w = mix(r.w, 880, k), h = mix(r.h, n * H + 28, k); g.rect(x0, y0, w, h, 46, '#2b2f32'); g.recorta(c => c.roundRect(x0, y0, w, h, 46), () => L.forEach((q, i) => { const [a, b] = q.split('|'), o = pr(t, 2.25 + i * 0.42, 0.2), y = m.y1 + 28 + H * (i + 0.5), x = 172 + 24 * (1 - o); if (o <= 0) return; g.en(0, 0, { o }, () => { V9.cara(g, a, x + 32, y, 33); tx(g, a, x + 92, y, 56, 600, '#ffffff'); tx(g, b, x + 112 + V9.mide(a, est(56, 600)), y, 50, 400, '#b9babd'); emo(g, p.e, 945, y, 58) }) })) }
    V9.dedo(g, [[1.6, [r.x + 10, r.y + 14]]], { toca: 1.95, tf: 2.15, r: 48 })
  }))

  // Se corrige rápido, pero el teléfono de ella ya mostró la primera.
  pieza('r-reac-risa', 'reaccion', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'A un mensaje serio le cae una risa; la corrige, pero la otra persona ya recibió el aviso', a: 'mi hija está con fiebre, lo pasamos?', mal: '😂', bien: '😢', quien: 'Julián', aviso: 'reaccionó con 😂',
  }, (g, t, p, D) => capa(g, D, () => {
    const m = V9.wa(g, p.a, 70, 1072, { s: 64, an: 860 })
    reac(g, m, [[1.9, p.mal], [2.85, null], [3.05, p.bien]], { s: 76 })
    V9.aviso(g, 540, m.y1 + 190, { s: 52, an: 940, nombre: p.quien, texto: p.aviso, icono: 'cara', t0: 4.05 })
  }))

  // ══ MESA DE LUZ ══

  // El emoji es la lámpara del cuarto. Cuando la pantalla se apaga, se entiende que abajo había una frase.
  pieza('r-reac-sello-luz', 'reaccion', {
    pal: 'noche', hold: 7, que: 'Un emoji amarillo es la única luz del cuarto; se apaga con la pantalla y la frase que venía abajo no se llegó a ver', b: 'te dejo la|puerta *abierta',
  }, (g, t, p) => {
    const luz = V9.prende(t, 0.35) * (1 - 0.5 * pr(t, 2.5, 0.25, 'sua')) * (t < 3.5 ? 1 : 0), R = 235, y = 800, b = caja(540 - R, y - R, 2 * R, 2 * R)
    V9.cuarto(g, { motivo: 'persiana', luz: 0.16 + 0.1 * luz }); g.rect(0, 1240, 1080, 700, 0, alfa('#000000', 0.45))
    V9.resplandor(g, b, luz, { c: '#ffcf57', alcance: 900, fuerza: 0.6 })
    if (luz > 0) { V9.resplandor(g, caja(300, 1290, 480, 4), luz, { c: '#ffcf57', alcance: 130, fuerza: 0.3 }); const sp = g.sprite('luz', 2 * R, 2 * R, c => { c.translate(R, R); carita(g, R, 'feliz') }); g.en(540, y, { o: luz }, () => g.pega(sp, -R, -R)) } else if (t >= 3.5) g.circ(540, y, R, alfa('#ffcf57', 0.09 * (1 - pr(t, 3.5, 0.9, 'sua'))))
    V9.titular(g, p.b, 540, 900, { s: 168, t0: 4.35, modo: 'foco', sel: 5.1 })
  })

  // ══ MONTÓN ══

  // Una pregunta con dos opciones, sesenta pulgares y ninguna respuesta. La repregunta también recibe el suyo.
  pieza('r-reac-pulgares', 'reaccion', {
    pal: 'verde-hondo', hold: 6.4, que: 'A una pregunta con dos opciones le contestan con pulgares hasta el borde; la repregunta también recibe uno', a: '¿martes|o jueves?', b: '¿sí *qué?', e: '👍',
  }, (g, t, p) => {
    const cambia = t >= 3.7, H = { x: 540, y: 960, w: 860, h: 330 }
    V9.monton(g, { t0: 1, n: 130, dur: 2.1, prop: 1, alto: [160, 260], giro: 74, aire: 14, vari: 1, hueco: H, dib: (g, i, w, h) => emo(g, p.e, 0, 0, h * 0.86) })
    const c = cambia ? V9.titular(g, p.b, 540, 960, { s: 220, sel: 4.1 }) : V9.titular(g, p.a, 540, 960, { s: 176 })
    if (cambia) V9.reaccion(g, caja(c.x0, c.y0, c.w, c.h - 6), p.e, { s: 150, t0: 5.2, lado: 'd', tema: 'claro' })
  })

  // La computadora llena de stickers: se despegan cada vez más rápido y el turno estaba pegado al fondo.
  pieza('r-reac-stickers-pila', 'reaccion', {
    pal: 'crema', hold: 6.4, que: 'Una pila de stickers se despega de a uno; abajo de todo había un turno', a: 'jueves 17:00', b: 'abajo de todo|había un *turno', textos: ['lunes', 'jajaja', 'dale'],
  }, (g, t, p) => {
    const L = ['perro', 'palabra', 'sol', 'taza', 'gato', 'corazon', 'fiesta', 'cactus', 'torta'], n = 24, dib = i => { const f = floor(i / 4), q = L[(i * 5 + f) % 9]; return [q, 135 + (i % 4) * 270 + (rnd(i, 1) - 0.5) * 90, 60 + f * 345 + (rnd(i, 2) - 0.5) * 80, 440, { r: (rnd(i, 3) - 0.5) * 0.7, s: q === 'taza' ? p.textos[0] : q === 'palabra' ? p.textos[1 + i % 2] : '', v: q === 'perro' ? i % 4 : undefined }] }
    V9.wa(g, p.a, 540, 1010, { a: 'c', v: 'c', s: cabe(p.a, 132, 800), an: 980 })
    // los de arriba y los de abajo se quedan; los del medio se van desde el que está encima de todo. Los dos últimos (24 y 25) son los que tapan el turno
    const orden = [24, 25, ...[...Array(n).keys()].sort((a, b) => rnd(a, 7) - rnd(b, 7))], van = orden.filter(i => i > 3 && (i < 20 || i > 23)).reverse()
    for (const i of orden) { const j = van.indexOf(i), u = j < 0 ? -1 : t - (0.85 + 2.6 * (j / 17) ** 0.62), [q, x, y, z, o] = i > 23 ? [['gato', 'perro'][i - 24], [330, 745][i - 24], 1010, 520, { r: [-0.12, 0.1][i - 24], v: i > 24 ? 1 : undefined }] : dib(i); if (u > 0.75) continue; const k = max(0, u), l = i % 4 < 2 ? -1 : 1, s = pr(k, 0, 0.16, 'out2'), f = (max(0, k - 0.1) / 0.6) ** 2.2; stick(g, q, x + l * 900 * f, y - 30 * s - 1500 * f, z, { ...o, r: o.r + l * (0.1 * s + 0.9 * f), sc: 1 + 0.12 * s }) }
    V9.titular(g, p.b, 540, 545, { s: 148, t0: 4.15, sel: 4.75, modo: 'seca' })
  })

  // Cien corazones alrededor de un mensaje y ninguno encima. Laten, se van, y la pregunta sigue ahí.
  pieza('r-reac-corazones-mudos', 'reaccion', {
    pal: 'gris', hold: 6.2, que: 'Corazones de todos los tamaños rodean un mensaje sin tocarlo; cuando se van, sigue sin respuesta', a: 'te estoy|*preguntando algo',
  }, (g, t, p) => {
    const o = { a: 'c', v: 'c', s: 104, an: 1000, c: '#ffffff' }, m = V9.dm(g, p.a, 540, 960, { ...o, solo: true })
    V9.monton(g, { t0: 0.7, n: 120, dur: 2, prop: 1, alto: [80, 235], giro: 50, aire: 22, vivo: true, hueco: { x: 540, y: 960, w: m.w, h: m.h }, dib: (g, i, w, h) => {
      const L = 0.04 * rnd(i, 9), late = [3.25, 3.6].reduce((a, q) => a + sin(PI * cl((t - q - L) / 0.24)), 0), k = pr(t, 4.55 + 0.35 * rnd(i, 5), 0.2, 'in2'); if (k < 1) V9.icono(g, 'corazon', 0, 0, h * (1 + 0.16 * late) * (1 - k), '#ff3040', { lleno: true }) } })
    V9.dm(g, p.a, 540, 960, { ...o, sel: 5.2 })
  })

  // ══ VENTANA ══
  // un pedazo de chat recortado sobre el color pleno
  const VEN = caja(80, 220, 920, 1480), ventana = (g, fn, o = {}) => g.recorta(c => c.roundRect(VEN.x0, VEN.y0, VEN.w, VEN.h, 64), () => { V9.fondoChat(g, o); fn() })

  // El dedo pasa páginas de stickers. La que hacía falta está vacía.
  pieza('r-reac-bandeja-stickers', 'reaccion', {
    pal: 'verde', hold: 5.8, que: 'Busca en la bandeja un sticker que sirva para un lead: hay perritos, hay memes de lunes, y la página que necesita está vacía', a: 'no llego a pagarlo este mes', paginas: ['perrito llorando', 'memes de lunes', 'para un lead'], nada: 'ninguno sirve', textos: ['lunes', 'uff'],
  }, (g, t, p) => ventana(g, () => {
    const paso = [1.75, 3.05], k = paso.reduce((a, q) => a + pr(t, q, 0.42, 'sua'), 0), y0 = 800, X = x => x - k * 920
    V9.wa(g, p.a, 120, 280, { s: 82, an: 830 }); V9.campo(g, 540, 712, { s: 54, an: 860, cursor: false })
    g.rect(80, y0, 920, 1000, 0, '#ffffff')
    const P = [[['perro', { v: 0 }], ['perro', { v: 1 }], ['perro', { v: 3 }], ['perro', { v: 2 }]], [['taza', { s: p.textos[0] }], ['gato', {}], ['palabra', { s: p.textos[1], c: '#3b53ff' }], ['cactus', {}]], []]
    p.paginas.slice(0, 3).forEach((s, j) => { const x = X(540 + j * 920); if (Math.abs(x - 540) > 919) return; tx(g, s, x, y0 + 92, cabe(s, 68, 800, 600), 600, '#0b1014', 'c'); P[j].forEach(([n, o], i) => stick(g, n, x + (i % 2 ? 205 : -205), y0 + 320 + floor(i / 2) * 340, 330, o)); if (j === 2) tx(g, p.nada, x, y0 + 460, cabe(p.nada, 92, 780), 400, '#8b9398', 'c') })
    for (let i = 0; i < 3; i++) g.circ(540 + (i - 1) * 44, VEN.y1 - 44, 10, Math.round(k) === i ? '#0b1014' : '#d5d9dc')
    paso.forEach((q, i) => { const u = pr(t, q - 0.04, 0.44, 'sua'); if (t > q - 0.35 && t < q + 0.6) V9.dedo(g, [[q - 0.25, [mix(850, 230, u), 1330 - 24 * sin(PI * u)]]], { toca: q, tf: q + 0.36, r: 58 }) })
  }))

  // Recorta su propia figura de la foto y la pega justo sobre lo que había que leer.
  ART.lentes = g => { g.poli([[-92, 100], [-78, 62], [-34, 46], [34, 46], [78, 62], [92, 100]], '#e8b23a'); g.rect(-17, 26, 34, 34, 12, '#bd7f59'); g.elip(0, -44, 70, 58, '#2a1d17'); for (const d of [-1, 1]) g.circ(d * 60, -16, 13, '#d29a72'); g.elip(0, -20, 60, 66, '#d99f77'); g.poli(V9.curva([[-62, -34], [-46, -74], [0, -66], [46, -80], [62, -34], [66, -72], [0, -104], [-66, -72]], 8, true), '#2a1d17'); g.rect(-54, -32, 50, 33, 13, '#101214'); g.rect(4, -32, 50, 33, 13, '#101214'); g.rect(-60, -31, 120, 8, 4, '#101214'); for (const d of [-46, 12]) g.linea([[d + 6, -12], [d + 18, -25]], alfa('#ffffff', 0.55), 5); arco(g, 3, 10, 21, 13, 0.08 * PI, 0.82 * PI, '#7a3b2a', 6) }
  pieza('r-reac-sticker-propio', 'reaccion', {
    pal: 'azul', hold: 6.2, que: 'Mantiene apretada su foto, sale recortado con borde blanco y se pega encima de la fecha que había que leer', a: 'querés que lo|dejemos para|el 14?',
  }, (g, t, p) => ventana(g, () => {
    const fx = 130, fy = 280, fw = 560, fh = 640, cx = fx + fw / 2, cy = fy + fh - 235, m = V9.dm(g, p.a, 130, 980, { s: 100, an: 840 }), R = V9.renglones(p.a, 668, 100), yr = 980 + 50 + (R.n - 0.5) * 126, xr = m.x0 + 86 + R.u / 2
    const ap = pr(t, 1.15, 0.3), kv = pr(t, 2.05, 0.62, 'inout'), cae = pr(t, 2.78, 0.16), z = 470, x = mix(cx, xr + 6, kv), y = mix(cy, yr + 74, kv) - 90 * sin(PI * kv)
    g.recorta(c => c.roundRect(fx, fy, fw, fh, 56), () => { V9.foto(g, 'atardecer', fx, fy, fw, fh); stick(g, 'lentes', cx, cy, z, { borde: false }); if (t > 1.15 && t < 2.9) g.rect(fx, fy, fw, fh, 0, alfa('#000000', 0.34 * ap * (1 - pr(t, 2.6, 0.3)))) })
    if (t > 1.15) stick(g, 'lentes', x, y, mix(z, 400, kv), { sc: 1 + 0.07 * ap - 0.07 * cae + 0.05 * sin(PI * pr(t, 1.15, 0.26, 'lin')), r: -0.1 * pr(t, 2.3, 0.4, 'sua') })
    V9.dedo(g, [[0.55, [x + 40, y + 20]]], { toca: t < 2.75 ? min(max(t, 0.75), 2.75) : 2.75, tf: 3.0, r: 60 })
  }))

  // El GIF llega cuando la charla ya está en otra cosa.
  pieza('r-reac-gif-tarda', 'reaccion', {
    pal: 'negro-wa', hold: 7, que: 'El GIF tarda en cargar; cuando se mueve, abajo ya cambiaron de tema', a: 'arranco el lunes?', b: 'leíste?', c: 'te decía que arranco el lunes', gif: 'GIF', meme: 'eeeso',
  }, (g, t, p) => ventana(g, () => {
    const w = 620, h = 540, x0 = 340, y0 = 470, tc = 4.5, f = floor(max(0, t - tc) * 12) / 12
    const escena = u => { const s = Math.abs(sin(u * PI * 2.2)); g.rect(0, 0, w, h, 0, '#ff8a5c'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + u * 1.3; g.poli([[w / 2, 270], [w / 2 + 620 * cos(a), 270 + 620 * sin(a)], [w / 2 + 620 * cos(a + 0.26), 270 + 620 * sin(a + 0.26)]], '#ff9f6e') } for (let i = 0; i < 16; i++) g.en(w * rnd(i, 1), (h * rnd(i, 2) + u * 330) % h, { r: u * 6 + i }, () => g.rect(-9, -14, 18, 28, 4, ['#ffffff', '#ffe066', '#4a7dff'][i % 3])); stick(g, 'perro', w / 2, 262 - 74 * s, 350, { v: 4, borde: false, r: 0.16 * sin(u * PI * 2.2) }); const z = cabe(p.meme, 116, 520, 800); g.txt(p.meme, w / 2, 470, est(z, 800, { tr: 16, c: '#111111' })); g.txt(p.meme, w / 2, 470, est(z, 800, { c: '#ffffff' })) }
    V9.wa(g, p.a, 120, 280, { s: 78, an: 830 })
    V9.pon(g, caja(x0, y0, w, h), { t0: 0.7, entra: 'seca' }, () => { g.rect(x0 - 9, y0 - 9, w + 18, h + 18, 52, '#e0fbd4'); g.recorta(c => c.roundRect(x0, y0, w, h, 44), () => g.en(x0, y0, {}, c => {
      if (t < tc) { g.rect(0, 0, w, h, 0, '#ff8a5c'); c.imageSmoothingQuality = 'high'; g.pega(g.sprite('gif', w, h, () => escena(0), 15 / (w * g.k)), 0, 0) } else escena(f)
      const s = 1 - pr(t, tc - 0.05, 0.14, 'in2'), k = V9.tabla(t, [[0.9, 0.04], [1.6, 0.3], [2.2, 0.36], [3.3, 0.4], [4.2, 0.72], [4.42, 1]]); if (s > 0) g.en(w / 2, h / 2, { s }, () => { g.circ(0, 0, 96, 'rgba(11,16,20,0.62)'); arco(g, 0, 0, 80, 80, t * 3.4, t * 3.4 + TAU * k, '#ffffff', 8); tx(g, p.gif, 0, 0, 58, 600, '#ffffff', 'c') }) })) })
    const m = V9.wa(g, p.b, 120, 1050, { s: 78, t0: 2.1 }); V9.wa(g, p.c, 120, m.y1 + 22, { s: 78, an: 800, t0: 3.3 })
  }))

  // Cinco personas reaccionan a la historia. Se abren los mensajes y no hay ni una palabra.
  pieza('r-reac-respuestas-corazon', 'reaccion', {
    pal: 'negro-oscuro', hold: 7, que: 'A una historia le contestan con el corazón rápido; se abren los mensajes y no hay una sola palabra', historia: '¿qué te está|costando?', quien: ['Caro|❤️', 'Nico|🔥', 'Flor|❤️', 'Tomás|❤️', 'Vera|❤️'], dice: 'reaccionó a tu historia', b: '¿y qué|*necesitan?',
  }, (g, t, p) => {
    const L = p.quien.slice(0, 5).map(s => s.split('|')), tt = [0.95, 1.4, 1.62, 2.05, 2.2], T1 = 2.95
    if (t < T1) return V9.historia(g, 540, 960, { w: 900, h: 1560, fondo: 'gimnasio', luz: 0.62, nombre: 'Leo', hace: '2 h', n: 2, i: 1, va: 6 }, () => {
      V9.titular(g, p.historia, 540, 760, { s: 150 })
      L.forEach(([n, e], i) => { const u = t - tt[i], x = 200 + i * 170, y = 1560; if (u < 0) return; g.en(x, y + 50 * (1 - pr(u, 0, 0.25)), { s: V9.tabla(u, [[0, 0.4], [0.1, 1.12], [0.2, 0.97], [0.3, 1]]) }, () => { V9.cara(g, n, 0, 0, 70); emo(g, e, 48, 50, 66) }); if (u < 1.3) emo(g, e, x + 26 * sin(u * 5 + i), y - 90 - 560 * pr(u, 0, 1.3, 'out2'), 104, { o: cl(u / 0.1) * (1 - pr(u, 0.8, 0.5, 'lin')) }) })
    })
    const z = 58
    L.forEach(([n, e], i) => { const y = 265 + i * 176, u = t - T1 - i * 0.05; if (u < 0) return; V9.cara(g, n, 132, y, 62); tx(g, n, 226, y - 36, z, 600, g.P.tx); tx(g, p.dice, 226, y + 36, cabe(p.dice, 54, 610), 400, '#98a1a6'); emo(g, e, 944, y, 112, { sc: V9.tabla(u - 0.25 - i * 0.09, [[0, 0], [0.08, 1.25], [0.2, 0.96], [0.3, 1]]) }) })
    V9.titular(g, p.b, 540, 1390, { s: 178, t0: 4.7, sel: 5.4, modo: 'seca' })
  })

  // ══ BORRADOR ══

  // Pasa por el pulgar, baja y elige contestar.
  pieza('r-reac-elige-tono', 'reaccion', {
    pal: 'campo', hold: 6.9, que: 'Mantiene apretado un mensaje, duda sobre el pulgar y baja a responder: escribe un renglón', a: 'no llego a fin de mes, puedo esperar?', b: 'claro, contame', ops: ['responder', 'reenviar', 'eliminar'], e: '👍',
  }, (g, t, p) => V9.tomas(g, [[0, t => {
    const z = 76, o = { s: 100, an: 960 }, y = 760, m = V9.wa(g, p.a, 60, y, { ...o, solo: true }), px = 60 + z * 0.3 + z * 0.81, py = m.y0 - z * 1.5, ap = 0.03 * (pr(t, 0.4, 0.2) - pr(t, 0.7, 0.2))
    const A = V9.apretado(g, { t0: 0.7, yo: false, ops: p.ops, s: z, toca: [3.0, 0] }, () => { V9.fondoChat(g); V9.wa(g, '', 1020, 430, { yo: true, mudo: [0.9, 0.5], s: 86, an: 720 }); V9.wa(g, '', 60, 1360, { mudo: [0.8, 0.6], s: 86, an: 700 }) }, () => en(g, m.x0, m.y, { s: 1 - ap }, () => V9.wa(g, p.a, 60, y, o)) || m)
    const k = pr(t, 1.45, 0.16) * (1 - pr(t, 2.3, 0.16)); if (k > 0) emo(g, p.e, px, py - 44 * k, z * 1.08, { sc: 1 + 1.15 * k })
    V9.dedo(g, [[0.4, [430, m.y]], [1.5, [px + 14, py + 74]], [2.85, [330, m.y1 + z * 1.4]]], { toca: [0.55, 3.0], tf: 3.15, r: 60 }); return A
  }], [3.3, t => {
    V9.fondoChat(g); V9.wa(g, p.a, 60, 800, { v: 'b', s: 100, an: 960 })
    const r = V9.renglon(g, 1030, { s: cabe(p.b, 168, 890), alto: 2, fondo: false, escribe: 0.55, vel: 1.15, pasos: [p.b] }); V9.teclado(g, 1240, { tec: r.tec })
  }]]))

  // El teléfono ofrece un sticker justo encima de enviar. El dedo toca eso.
  pieza('r-reac-sticker-serio', 'reaccion', {
    pal: 'campo-noche', hold: 7, que: 'Escribe algo serio, el teclado le ofrece un sticker de fiesta encima de enviar y el dedo toca el sticker', a: 'se enfermó mi perro', b: 'lamento lo de tu perro', c: 'uh, perdón, no era eso',
  }, (g, t, p) => {
    const z = 98, q = V9.tema(g), k = V9.tecleo([p.b, 1.5, '<', p.c], t - 0.25, { vel: 2.4, duda: false }), ts = 0.25 + k.hitos[0] + 0.12, tq = ts + 0.85, R = V9.renglones(k.s || ' ', 700, z), h = R.n * z * 1.24 + 54, y1 = 1262, sx = 966, sy = 1000
    V9.fondoChat(g); V9.wa(g, p.a, 60, 280, { s: 92, an: 900 })
    g.rect(0, y1 - h - 34, 1080, 900, 0, q.barra); g.rect(40, y1 - h, 820, h, 62, q.campo); R.L.forEach((l, i) => tx(g, l.s, 92, y1 - h + 27 + z * 1.24 * (i + 0.5), z, 400, q.tx)); const l = R.L[R.n - 1]; if (k.u < 0.52 || (k.u - 0.52) % 1 > 0.4) g.rect(96 + (k.s ? l.w : 0), y1 - 27 - z * 1.22, 7, z * 1.2, 4, q.cur)
    g.circ(sx, y1 - 82, 78, q.bot); V9.icono(g, 'enviar', sx + 4, y1 - 82, 88, q.onBot, { lleno: true })
    const s = t < ts ? 0 : V9.tabla(t - ts, [[0, 0.3], [0.08, 1.12], [0.16, 0.96], [0.24, 1]]), v = pr(t, tq, 0.34, 'out5')
    if (s && t < tq + 0.12) { g.circ(sx, sy, 100 * s, '#2f3539'); if (t < tq) stick(g, 'fiesta', sx, sy, 170 * s) }
    if (t >= tq) stick(g, 'fiesta', mix(sx, 790, v), mix(sy, 690, v), mix(170, 460, v), { r: 0.05 * v })
    V9.teclado(g, 1296, { tec: k, alto: 640 }); V9.dedo(g, [[ts + 0.2, [820, 1480]], [tq, [sx - 8, sy + 52]]], { toca: tq, tf: tq + 0.25, r: 58 })
  })

  // ══ REPARTO ══

  // Tres preguntas, el mismo cartel. A la tercera ya ni está despierto.
  pieza('r-reac-cartel', 'reaccion', {
    pal: 'escena', hold: 6.8, que: 'Cada vez que le preguntan algo levanta el mismo cartel con un pulgar, hasta dormido', preguntas: ['cuándo|empieza?', 'y si|llueve?', 'pero|cuándo?'], yo: 'dale', e: '👍',
  }, (g, t, p) => {
    const piso = 1400, tt = [0.2, 2.3, 4.3], i = t < tt[1] ? 0 : t < tt[2] ? 1 : 2, X = 880, Y = piso - 40, sube = tt.reduce((a, q, j) => a + V9.res(t, q + 0.85, 2.6, 0.62) - (j < 2 ? pr(t, tt[j + 1] - 0.28, 0.26, 'in2') : 0), 0)
    V9.piso(g, piso)
    // baja y sube como una barrera
    g.en(X, Y, { r: mix(1.5, -0.05, sube) }, () => { g.rect(-13, -760, 26, 760, 8, '#8d7c5e'); g.rect(-165, -930, 330, 300, 34, '#ffffff'); g.rect(-165, -930, 330, 300, 34, null, alfa('#000000', 0.1), 4); emo(g, p.e, 0, -780, 200) })
    V9.personaje(g, p.yo, 850, piso, { yo: true, s: 112, visto: false, poses: [[0, 'parado'], [3.4, 'flojo', 0.6], [4.0, 'dormido', 0.5]] })
    V9.personaje(g, p.preguntas[i], 335, piso, { s: cabe(p.preguntas[i], 112, 400), an: 700, golpe: [tt[i], 1], poses: [[0, 'parado'], [1.9, 'flojo', 0.4], [2.3, 'estirado', 0], [2.7, 'parado', 0.3], [3.8, 'flojo', 0.4], [4.3, 'estirado', 0], [4.7, 'parado', 0.3], [5.7, 'flojo', 0.6]] })
  })

  // No le tira un corazón: se le acuesta al lado.
  pieza('r-reac-abrazo', 'reaccion', {
    pal: 'escena-domingo', hold: 7, que: 'Un mensaje se achica de vergüenza; otro llega caminando, se le apoya al lado y le contesta con palabras', a: 'tardé|un montón|en escribir', b: 'no llegaste|tarde',
  }, (g, t, p) => {
    const piso = 1390, k = pr(t, 1.1, 0.7, 'sua') - 0.62 * pr(t, 4.75, 0.6, 'sua'), ab = pr(t, 3.95, 0.5, 'sua')
    V9.cuarto(g, { motivo: 'ventana', x: 640, y: 720 }); V9.piso(g, piso)
    en(g, 325, piso, { s: 1 - 0.3 * k }, () => V9.personaje(g, p.a, 325, piso, { s: cabe(p.a, 86, 400), an: 620, poses: [[0, 'parado'], [1.1, 'flojo', 0.6], [4.75, 'parado', 0.6]] }))
    en(g, 800, piso, { r: -0.1 * ab }, () => V9.personaje(g, p.b, 1420, piso - 6 * ab, { yo: true, visto: false, s: cabe(p.b, 80, 390), an: 620, anda: [[2.6, 815], [3.95, 798]], paso: 640, poses: [[0, 'parado'], [4.0, 'flojo', 0.5]] }))
  })
}
