// 21 · La llamada como escena: la que entra, la que se pierde, la que nadie atiende. Nombres y conversaciones inventados.
{ const { pr, res, mix, cl, col, alfa, rnd, caja, tecleo, mide } = V9, { min, max, sin, cos, abs, floor, PI } = Math
  // las que van sobre el plano se despiden enteras, desenfocándose
  const pieza = (n, def, fn) => V9.pieza(n, 'llamada', def, def.sobre ? (g, t, p, D) => { const u = (t - D + 0.42) / 0.36; if (u <= 0) fn(g, t, p, D); else if (u < 1) g.borroso(44 * u, () => fn(g, t, p, D), 1 - u) } : fn)
  V9.familia('llamada', 'La llamada', 'La que entra, la que se pierde y la que nadie atiende.')

  // ══ Ayudas de esta familia ══
  const VERDE = '#34c759', ROJO = '#ff3b30', GRIS = '#b9babd', VID = 'rgba(37,38,40,0.88)'
  const ALTAVOZ = 'M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298zM16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728'
  const LS = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, an = (s, z, w = 400) => mide(String(s), { s: z, w, f: 'i', ls: LS(z) })
  const tx = (g, s, x, y, z, c, a = 'i', w = 400, o = 1) => s && g.txt(String(s), x, y, { s: z, w, f: 'i', ls: LS(z), c, a, o })
  // letra que entra en A: la más grande hasta z
  const entra = (s, A, z, w = 400) => min(z, floor(z * A / an(s, z, w)))
  const vidrio = (g, x, y, w, h, r = 54) => g.rect(x, y, w, h, r, VID)
  // tubo de teléfono lleno; cuelga = acostado
  const tubo = (g, x, y, z, c, o = {}) => g.en(x, y, { r: (o.cuelga ? PI * 0.75 : 0) + (o.r || 0), s: o.s, o: o.o }, () => { V9.icono(g, 'tel', 0, 0, z, c, { lleno: true }); V9.icono(g, 'tel', 0, 0, z, c, { lw: 1.4 }) })
  const boton = (g, x, y, R, c, o = {}) => g.en(x, y, { s: o.s, o: o.o }, () => { g.circ(0, 0, R, c); o.ico ? V9.icono(g, o.ico, 0, 0, R * 0.98, o.tinta || '#ffffff', { lw: 2 }) : tubo(g, 0, 0, R * 1.02, o.tinta || '#ffffff', { cuelga: o.cuelga, r: o.r }) })
  // sacudida de timbre: d segundos desde t0
  const timbra = (t, t0, d = 0.45) => { const k = (t - t0) / d; return k <= 0 || k >= 1 ? 0 : sin(k * PI * 8) * 0.2 * (1 - k * 0.6) }
  // apretón de un botón cuando lo tocan
  const aprieta = (t, q) => 1 - 0.1 * (t < q ? pr(t, q - 0.07, 0.07, 'out2') : 1 - pr(t, q + 0.06, 0.2))
  // renglón que cambia en su sitio: el nuevo empuja al viejo. L [[segundo, valor], …] · fn(valor, y, i)
  const releva = (g, L, y, h, fn, d = 0.14) => { let i = 0; while (i + 1 < L.length && g.t >= L[i + 1][0]) i++; const k = i ? pr(g.t, L[i][0], d, 'sua') : 1; if (k >= 1) fn(L[i][1], y, i); else g.recorta(c => c.rect(0, y - h / 2, 1080, h), () => { fn(L[i - 1][1], y - h * k, i - 1); fn(L[i][1], y + h * (1 - k), i) }); return i }
  const reloj = s => floor(s / 60) + ':' + String(floor(s % 60)).padStart(2, '0')

  // ══ VIDRIO ══
  // Desliza para atender, se arrepiente a mitad de camino y el botón vuelve solo
  pieza('r-llama-entrante', {
    sobre: true, pal: 'vidrio', hold: 6.2, que: 'Llama el setter: desliza para atender, duda a mitad de camino, suelta y el botón vuelve solo', nombre: 'Julián', a: 'llamando…', b: 'deslizá para atender',
  }, (g, t, p) => {
    const suelta = 3.55, y = 1392, x0 = 98, w = 884, R = 72, k = t < suelta ? 0.56 * pr(t, 1.45, 1, 'inout') - 0.1 * pr(t, 2.6, 0.4, 'sua') + 0.07 * pr(t, 3.05, 0.3, 'sua') : 0.53 * (1 - res(t, suelta, 1.5, 0.7)), x = x0 + 84 + (w - 168) * k, quieto = t < 1.4 || t > 4.3
    V9.pon(g, caja(60, 1090, 960, 410), { t0: 0.15 }, () => {
      vidrio(g, 60, 1090, 960, 410, 84); const tb = quieto ? timbra((t - 0.3) % 1.3, 0, 0.6) : 0
      g.en(186, 1196, { r: tb * 0.35 }, () => V9.cara(g, p.nombre, 0, 0, 78)); tx(g, p.nombre, 300, 1158, entra(p.nombre, 660, 92, 600), '#ffffff', 'i', 600); tx(g, p.a, 300, 1246, 60, GRIS)
      g.rect(x0, y - 84, w, 168, 84, 'rgba(255,255,255,0.15)'); if (k > 0.004) g.rect(x0, y - 84, x - x0 + 84, 168, 84, alfa(VERDE, 0.55 * cl(k * 6)))
      // la luz que recorre la frase, como en el teléfono; el botón se la come al pasar
      const z = entra(p.b, 640, 64), X = 288, b = X - 120 + ((t * 0.62) % 1) * 1000, o = cl(1 - k * 1.5)
      g.recorta(c => c.rect(x + R + 24, y - 84, 900, 168), () => { tx(g, p.b, X, y, z, '#ffffff', 'i', 400, 0.5 * o); for (const m of [130, 70]) g.recorta(c => c.rect(b - m, y - 84, m * 2, 168), () => tx(g, p.b, X, y, z, '#ffffff', 'i', 400, 0.45 * o)) })
      g.circ(x, y, R, '#ffffff'); tubo(g, x, y, 74, '#22a447', { r: tb })
    }, 'foco')
    V9.dedo(g, [[1.3, [x + 10, y + 16]]], { toca: t < suelta ? [1.42, ...(t > 1.42 ? [t] : [])] : [], tf: suelta })
  })

  // Las respuestas rápidas: justo antes de tocar, se mete otra en el medio
  pieza('r-llama-responde-texto', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Rechaza con un mensaje: cuando va a tocar uno, se mete otro en el medio y sale ese', nombre: 'Caro', a: 'te llama', ops: ['estoy en una reunión', 'te llamo en un rato'], b: 'no me esperes', hora: '19:02',
  }, (g, t, p) => {
    const y0 = 1084, H = 176, F = 116, abre = 1.3, mete = 3.02, toca = 3.16, sale = 3.62, ks = pr(t, abre, 0.36, 'sua'), km = pr(t, mete, 0.1, 'lin'), h = H + mix(216, F * 2 + 10, ks) + F * km, y1 = y0 + H
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.15, tf: sale, sale: 'repliega' }, () => {
      vidrio(g, 60, y0, 960, h, 66); V9.cara(g, p.nombre, 172, y0 + 92, 64); tx(g, p.nombre, 264, y0 + 62, 76, '#ffffff', 'i', 600); tx(g, p.a, 264, y0 + 130, 54, GRIS)
      g.recorta(c => c.roundRect(60, y1 - 10, 960, h - H + 10, [0, 0, 66, 66]), () => {
        if (ks < 1) [['comentario', 'rgba(255,255,255,0.2)', 220], [0, ROJO, 540], [1, VERDE, 860]].forEach(([i, c, x]) => boton(g, x, y1 + 96 + 90 * ks, 82, c, { ico: i === 'comentario' ? i : null, cuelga: i === 0, r: i === 1 ? timbra((t - 0.3) % 1.3, 0, 0.6) : 0, o: 1 - ks, s: i === 'comentario' ? aprieta(t, abre - 0.05) : 1 }))
        if (ks > 0) g.en(0, (1 - ks) * 260, { o: ks }, () => [[p.ops[0], 0, 1], [p.b, F, km], [p.ops[1], F * (1 + km), 1]].forEach(([s, dy, o], i) => { if (o <= 0) return; const Y = y1 + dy; if (i === 1 && t >= toca) g.rect(60, Y, 960, F, 0, '#0a84ff'); g.rect(108, Y, 864, 2, 0, 'rgba(255,255,255,0.16)'); tx(g, s, 108, Y + F / 2 + 2, entra(s, 860, 68), '#ffffff', 'i', 400, o) }))
      })
    }, 'foco')
    V9.dedo(g, [[abre - 0.2, [226, y1 + 104]], [toca, [600, y1 + F * 1.55]]], { toca: [abre - 0.05, toca], tf: 3.5 })
    V9.wa(g, p.b, 540, 1290, { a: 'c', v: 'c', yo: true, s: entra(p.b, 720, 124), an: 960, hora: p.hora, t0: sale + 0.12, entra: 'nace', visto: [sale + 0.2, sale + 0.55, sale + 1.5] })
  })

  // Suma en el mismo renglón hasta que deja de sumar
  pieza('r-llama-perdida-x', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'La llamada perdida suma en su mismo lugar; cuando deja de sumar, llega el mensaje', nombre: 'Caro', n: ['perdida', '2 perdidas', '3 perdidas'], horas: ['18:02', '18:05', '18:11'], a: 'dejá, ya hablé con otro', hora: '18:40',
  }, (g, t, p) => {
    const tt = [0.85, 1.95, 2.95], y0 = 1088, L = p.n.map((s, i) => [i ? tt[i] : 0, s]), tb = tt.reduce((a, q) => a + timbra(t, q - 0.5, 0.5), 0), luz = max(0, ...tt.map(q => t < q ? 0 : 1 - (t - q) / 0.5))
    V9.pon(g, caja(60, y0, 960, 226), { t0: 0.12 }, () => {
      vidrio(g, 60, y0, 960, 226, 66); g.circ(184, y0 + 113, 76, col('#8e2a2c', ROJO, 0.55 + 0.45 * luz)); g.en(178, y0 + 120, { r: tb }, () => { tubo(g, 0, 0, 74, '#ffffff'); for (const s of [-1, 1]) g.linea([[18 - 15 * s, -40], [18 + 15 * s, -10]].map(([a, b]) => [a + 10, b]), '#ffffff', 7) })
      tx(g, p.nombre, 300, y0 + 58, 58, '#ffffff', 'i', 600); releva(g, L.map(([q], i) => [q, p.horas[i]]), y0 + 58, 70, (s, y) => tx(g, s, 972, y, 54, GRIS, 'd'))
      const z = min(...p.n.map(s => entra(s, 670, 128, 600))); releva(g, L, y0 + 148, 130, (s, y) => tx(g, s, 298, y, z, '#ff7a78', 'i', 600))
    }, 'foco')
    V9.wa(g, p.a, 60, y0 + 262, { s: entra(p.a, 720, 76), an: 960, hora: p.hora, t0: 4.35 })
  })

  // Silencia, altavoz, y la llamada se encoge hasta ser la barra verde de arriba
  pieza('r-llama-manos-libres', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Silencia, pone el altavoz y vuelve al chat: la llamada queda arriba, en una barra verde', a: ['silenciar', 'altavoz', 'chat'], b: 'tocá para volver', lead: 'hola, me pasás info?', hora: '16:20',
  }, (g, t, p) => {
    const tt = [1.1, 2.0, 2.95], va = 3.12, k = pr(t, va, 0.34, 'inout'), B = [[60, 1096, 960, 390], [165, 172, 750, 118]], [x, y, w, h] = B[0].map((v, i) => mix(v, B[1][i], k)), seg = reloj(252 + t)
    if (t < va + 0.4) V9.pon(g, caja(60, 1096, 960, 390), { t0: 0.15 }, () => {
      g.rect(x, y, w, h, mix(70, 59, k), k > 0 ? col('#252628', '#1b9a48', cl(k * 1.4)) : VID)
      if (k < 0.5) g.en(0, y - 1096, { o: 1 - k * 2.4 }, () => p.a.slice(0, 3).forEach((s, i) => { const X = 230 + i * 310, on = i < 2 && t >= tt[i]; boton(g, X, 1252, 100, on ? '#ffffff' : 'rgba(255,255,255,0.18)', { ico: [i === 0 && on ? 'M2 2l20 20M12 19v3M19 10v2a7 7 0 0 1-.4 2.300M15 9.300V5a3 3 0 0 0-5.700-1.300M5 10v2a7 7 0 0 0 12 5M9 9v3a3 3 0 0 0 5.100 2.100' : 'micro', ALTAVOZ, 'comentario'][i], tinta: on ? '#0b1014' : '#ffffff', s: aprieta(t, tt[i]) }); tx(g, s, X, 1410, entra(s, 270, 58), '#ffffff', 'c') }))
    }, 'foco')
    if (k > 0.5) g.en(0, y - 172 + (h - 118) / 2, { o: cl(k * 2 - 1) }, () => { if (t >= va + 0.4) g.rect(165, 172, 750, 118, 59, '#1b9a48'); tubo(g, 236, 231, 50, '#ffffff'); tx(g, p.b, 284, 231, entra(p.b, 440, 60), '#ffffff', 'i', 600); tx(g, seg, 872, 231, 56, '#ffffff', 'd') })
    V9.dedo(g, [[tt[0], [236, 1264]], [tt[1], [546, 1264]], [tt[2], [856, 1264]]], { toca: tt, tf: 3.05 })
    V9.wa(g, p.lead, 60, 1240, { s: entra(p.lead, 640, 84), an: 960, hora: p.hora, t0: 4.05 })
  })

  // Cuánto duró: la barra está a escala
  pieza('r-llama-duracion', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'La llamada termina a los 45 minutos; la siguiente, al minuto', tit: 'llamada terminada', a: '45 min', b: '1 min 12 s', c: 'no era lo que buscaba', hora: '17:01',
  }, (g, t, p) => {
    const corte = 2.55, dos = t >= corte, k = pr(t, 0.35, 0.95, 'inout'), y0 = 1084, num = s => { const [a = 0, b = 0] = (s.match(/\d+/g) || []).map(Number); return a + b / 60 }, frac = cl(num(p.b) / num(p.a), 0.015, 1), s = dos ? p.b : p.a.replace(/^\d+/, n => max(1, Math.round(n * k)))
    V9.pon(g, caja(60, y0, 960, 262), { t0: 0.12 }, () => {
      vidrio(g, 60, y0, 960, 262, 66); boton(g, 178, y0 + 106, 70, dos ? ROJO : VERDE, { cuelga: true }); tx(g, p.tit, 286, y0 + 54, 50, GRIS); tx(g, s, 284, y0 + 140, entra(dos ? p.b : p.a, 690, 134, 600), '#ffffff', 'i', 600)
      g.rect(108, y0 + 218, 864, 16, 8, 'rgba(255,255,255,0.16)'); g.rect(108, y0 + 218, dos ? max(22, 864 * frac) : 864 * k, 16, 8, dos ? '#ff6b62' : VERDE)
    }, 'foco')
    V9.wa(g, p.c, 60, y0 + 296, { s: entra(p.c, 700, 76), an: 960, hora: p.hora, t0: 3.65 })
  })

  // El buzón escribe lo que están diciendo; cuando va a atender, ya cortó
  pieza('r-llama-buzon', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'El buzón escribe en vivo lo que dicta la persona; cuando el dedo llega a atender, ya colgó', nombre: 'Marta', a: 'dejando un mensaje', b: 'colgó', m: 'hola soy marta, quedamos a las 5|y no me llamaste',
  }, (g, t, p) => {
    const z = 78, R = V9.renglones(p.m, 860, z), y0 = 1084, h = 190 + R.n * 98 + 22; let q = 0.75, i = 0
    const W = R.L.flatMap((l, j) => { let x = 108; return l.s.split(' ').map(s => { const e = { s, x, j, t: q }; x += an(s + ' ', z) ; q += 0.13 + s.length * 0.032 + (/,$/.test(s) ? 0.32 : 0); return e }).concat(j < R.n - 1 && p.m.split('|')[0].endsWith(l.s) ? (q += 0.75, []) : []) }), fin = q + 0.25, ya = t >= fin; while (i < W.length && t >= W[i].t) i++
    const habla = !ya && i && t - W[i - 1].t < 0.42
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.12 }, () => {
      vidrio(g, 60, y0, 960, h, 66); V9.cara(g, p.nombre, 170, y0 + 98, 62); tx(g, p.nombre, 258, y0 + 66, 66, '#ffffff', 'i', 600); tx(g, ya ? p.b : p.a, 258, y0 + 132, entra(p.a, 470, 52), ya ? '#ff7a78' : GRIS)
      for (let n = 0; n < 5; n++) { const a = habla ? 0.25 + 0.75 * abs(sin(t * 9 + n * 1.7) * cos(t * 5.3 + n)) : 0.12; g.rect(738 + n * 19, y0 + 98 - 34 * a, 10, 68 * a, 5, ya ? 'rgba(255,255,255,0.35)' : '#ffffff') }
      boton(g, 922, y0 + 98, 60, ya ? '#5b5d61' : VERDE, { tinta: ya ? '#a3a5a9' : '#ffffff', cuelga: ya, s: aprieta(t, fin + 0.42), r: ya ? 0 : timbra(t % 1.3, 0, 0.6) })
      W.forEach((e, n) => { if (n < i) tx(g, e.s, e.x, y0 + 190 + (e.j + 0.5) * 98, z, '#ffffff', 'i', 400, cl((t - e.t) / 0.12) * (n === i - 1 || ya ? 1 : 0.8)) })
    }, 'foco')
    V9.dedo(g, [[fin - 0.45, [700, y0 + 330]], [fin + 0.42, [926, y0 + 108]]], { toca: fin + 0.42, tf: fin + 0.75 })
  })

  // Tres estados en el mismo renglón; las ondas del timbre se van espaciando
  pieza('r-llama-corta-se-va', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: '«Llamando», «sonando», «no contesta»: el renglón cambia tres veces y termina la frase', nombre: 'Nico', a: ['llamando…', 'sonando…', 'no contesta'], b: 'no contesta el que|pidió la llamada',
  }, (g, t, p) => {
    const tt = [0, 1.35, 3.1, 4.25], y0 = 1150, y = 1290, no = t >= tt[2], z = min(...p.a.map(s => entra(s, 660, 132, 600)))
    V9.pon(g, caja(60, y0, 960, 280), { t0: 0.12 }, () => {
      vidrio(g, 60, y0, 960, 280, 80); g.recorta(c => c.roundRect(60, y0, 960, 280, 80), () => [0.35, 0.95, 1.65, 2.45].forEach(q => { const u = (t - q) / 1.05; if (u > 0 && u < 1 && !no) g.circ(200, y, 78 + 44 * pr(u, 0, 1), null, alfa(VERDE, 0.95 * (1 - u)), 12 * (1 - u * 0.5)) }))
      V9.cara(g, p.nombre, 200, y, 80); if (no) { g.circ(200, y, 80,`rgba(20,21,23,${0.62 * pr(t, tt[2], 0.2)})`); tubo(g, 200, y, 84, '#ff7a78', { cuelga: true, s: mix(1.4, 1, pr(t, tt[2], 0.2)) }) }
      releva(g, [...p.a, p.b].map((s, i) => [tt[i], s]), y, 250, (s, Y, i) => { if (i < 3) return tx(g, s, 330, Y, z, i === 2 ? '#ff7a78' : '#ffffff', 'i', 600); const L = s.split('|'), zz = min(...L.map(l => entra(l, 650, 86, 600))); L.forEach((l, j) => tx(g, l, 330, Y + (j - (L.length - 1) / 2) * zz * 1.16, zz, '#ffffff', 'i', 600)) })
    }, 'foco')
  })

  // ══ MESA DE LUZ ══
  // La hora de la cita pasó y en la videollamada está él solo, cada vez más hundido en la silla
  pieza('r-llama-videollamada-sola', {
    pal: 'noche', hold: 7.2, que: 'La videollamada con una sola cara; pasan veinte minutos y la pantalla se atenúa', horas: ['17:00', '17:08', '17:20'], quien: 'Leo', a: 'sos el único acá',
  }, (g, t, p) => {
    const tt = [0, 2, 3.7], i = t >= tt[2] ? 2 : t >= tt[1] ? 1 : 0, L = 1 - 0.55 * pr(t, 5.5, 0.35, 'sua'), b = caja(110, 590, 860, 850)
    V9.cuarto(g, { motivo: 'liso', mesa: 1440 }); V9.resplandor(g, b, L, { alcance: 620, fuerza: 0.42 }); g.elip(540, 1500, 470, 40, alfa('#bfd8d0', 0.16 * L))
    V9.hora(g, p.horas[i], 540, 372, { s: 350 })
    g.rect(b.x0, b.y0, b.w, b.h, [44, 44, 0, 0], '#050606'); g.rect(b.x0 + 22, b.y0 + 22, b.w - 44, b.h - 44, 26, col('#0b0d0e', '#22282b', L)); g.rect(50, 1428, 980, 34, [6, 6, 24, 24], '#2b3235'); g.rect(440, 1428, 200, 12, [0, 0, 12, 12], '#181d1f')
    // el cuerpo se hunde por corte: baja dentro del cuadro
    V9.foto(g, 'persona', 250, 660, 580, 560, { quien: p.quien, desen: 1.6, r: 34, fy: [0.33, 0.2, 0.05][i] + 0.004 * sin(t * 2), luz: 0.95 * L }); tx(g, p.a, 540, 1320, entra(p.a, 740, 92, 500), alfa('#ffffff', 0.35 + 0.65 * L), 'c', 500)
  })

  // Del otro lado: la puerta se va cerrando mientras la pantalla promete que ya le abren
  pieza('r-llama-sala-espera', {
    pal: 'noche-dm', hold: 6.6, que: 'El lead en la sala de espera: la luz de la puerta se angosta hasta cerrarse', a: 'esperando que|alguien te|deje entrar', quien: 'Caro',
  }, (g, t, p) => {
    const w = 230 * (1 - 0.45 * pr(t, 1.7, 0.8, 'sua') - 0.55 * pr(t, 3.5, 0.9, 'in2')), x = 940, b = caja(72, 900, 470, 610), ap = t >= 4.4
    V9.cuarto(g, { motivo: 'liso' }); g.rect(-20, 1600, 1120, 400, 0, '#030504')
    if (w > 1) { V9.resplandor(g, caja(x - w, 760, w, 840), w / 230, { alcance: 520, fuerza: 0.4, c: '#e6c27e' }); g.poli([[x - w, 1600], [x, 1600], [x + 30, 1920], [x - w * 2.6 - 60, 1920]], alfa('#e6c27e', 0.22)); g.rect(x - w, 760, w, 840, 0, '#edcf92') }
    V9.resplandor(g, b, ap ? 1 : 0.8, { alcance: 420, fuerza: 0.34 }); V9.foto(g, 'persona', b.x0, b.y0, b.w, b.h, { quien: p.quien, desen: 1.6, r: 48, fy: 0.36, luz: 0.9 })
    const n = ap ? -1 : floor(t / 0.36) % 3; for (let i = 0; i < 3; i++) g.circ(b.x + (i - 1) * 54, b.y1 - 62, 15, alfa('#ffffff', i === n ? 1 : 0.35))
    V9.titular(g, p.a, 72, 510, { a: 'i', s: 158, an: 936 })
  })

  // El recordatorio y el «no puedo» llegan juntos, del mismo tamaño
  pieza('r-llama-recordatorio-cruzado', {
    pal: 'mediodia', hold: 6.2, que: 'En el mismo segundo llegan el recordatorio de la llamada y el mensaje de que no puede', horas: ['16:50', '16:51'], cal: 'Calendario', a: 'en 10 min:|llamada con Teo', lead: 'Teo', b: 'perdón, hoy|no voy a poder',
  }, (g, t, p) => {
    const llega = 1.25, k = pr(t, llega - 0.42, 0.42, 'in2'), u = t - llega, rebote = u > 0 ? 26 * Math.exp(-u * 7) * sin(u * 22) : 0, H = 372
    V9.cuarto(g, { motivo: 'persiana', x: 640, y: 900 }); V9.hora(g, t < 3.9 ? p.horas[0] : p.horas[1], 540, 420, { s: 356 })
    const carta = (logo, nom, s, y) => { g.pega(g.sprite('ll-carta', 1080, H + 100, () => { const c = g.c; c.shadowColor = 'rgba(40,36,24,0.24)'; c.shadowBlur = 40 * g.k; c.shadowOffsetY = 10 * g.k; g.rect(60, 50, 960, H, 70, '#ffffff') }), 0, y - 50); V9.logo(g, logo, 168, y + 84, 108); tx(g, nom, 246, y + 84, 58, '#6d7479', 'i', 500); V9.titular(g, s, 110, y + H * 0.665, { a: 'i', s: 104, an: 860, w: 600, lh: 1.08 }) }
    if (t > llega - 0.42) { carta('calendario', p.cal, p.a, mix(-460, 690, k) - rebote); carta('whatsapp', p.lead, p.b, mix(2240, 690 + H + 36, k) + rebote) }
  })

  // ══ BORRADOR ══
  // teclado de números, como el que aparece para marcar. tecla = la que está apretada
  const numeros = (g, y, tecla) => { g.rect(0, y, 1080, 1960 - y, 0, '#d1d4da'); [...'123456789', '', '0', '⌫'].forEach((s, i) => { if (!s) return; const x = 24 + (i % 3) * 348, Y = y + 28 + floor(i / 3) * 164, ap = s === tecla; if (s !== '⌫') { g.rect(x, Y + 3, 336, 146, 16, '#8b8f97'); g.rect(x, Y, 336, 146, 16, ap ? '#9ea4af' : '#ffffff'); tx(g, s, x + 168, Y + 73, 82, '#0b1014', 'c') } else { if (ap) g.rect(x, Y, 336, 146, 16, '#b4b9c3'); V9.icono(g, 'retro', x + 168, Y + 73, 76, '#0b1014', { lw: 1.8 }) } }) }

  // Va a dejar el número, borra los dos dígitos y manda otra cosa
  pieza('r-llama-pide-numero', {
    pal: 'campo', hold: 7.2, que: 'Pide que lo llamen, marca dos números, los borra y manda que le escriban', a: 'llamame al ', n: ['6', '2'], b: 'mejor escribime', hora: '21:14',
  }, (g, t, p) => {
    const o = { escribe: 0.25, vel: 1.75 }, r = V9.renglon(g, 800, { ...o, s: 178, sb: 112, pasos: [p.a, 0.45, p.n[0], 0.3, p.n[1], 0.85, '<2', 0.6, '<', 0.05, p.b], envia: true, hora: p.hora }), h = r.hitos
    if (t > h[1] - 0.3 && t < h[7]) numeros(g, 1230, r.tec.tecla); else V9.teclado(g, 1230, { tec: r.tec })
  })

  // La pregunta que faltaba se mete arriba y la propuesta baja a esperar
  pieza('r-llama-propone', {
    pal: 'campo-dm', hold: 7, que: 'Ya escribió la propuesta; el cursor vuelve al principio y mete arriba la pregunta que faltaba', a: 'te llamo|ahora?', b: 'qué te gustaría resolver?',
  }, (g, t, p) => {
    const z = 196, lh = 1.17 * z, x = 78, y0 = 430, toca = 1.3, abre = 1.75, e0 = 2.1, Q = V9.tema(g), k = tecleo([p.b], t - e0, { vel: 1.15 }), n = V9.renglones(k.s, 940, z), A = V9.renglones(p.a, 940, z)
    // en qué segundo la pregunta pasa a ocupar cada renglón nuevo
    const T = g.memo('ll-prop' + p.b, () => { const v = []; for (const [q, s] of k.E) { const m = V9.renglones(s, 940, z).n; while (v.length < m) v.push(q) } return v }), baja = pr(t, abre, 0.16) * lh * 1.32 + T.slice(1).reduce((s, q) => s + pr(t, e0 + q, 0.16) * lh, 0)
    const cur = (X, Y, u) => { if (u < 0.52 || (u - 0.52) % 1 >= 0.4) g.rect(X, Y - z * 0.6, 12, z * 1.2, 6, Q.cur) }, o = mix(1, 0.3, pr(t, e0, 0.5, 'sua'))
    A.L.forEach((l, i) => tx(g, l.s, x, y0 + baja + i * lh, z, Q.tx, 'i', 400, o)); n.L.forEach((l, i) => tx(g, l.s, x, y0 + i * lh, z, Q.tx))
    if (t < toca) cur(x + A.u + 10, y0 + (A.n - 1) * lh, t); else if (t < abre) cur(x - 16, y0, t - toca); else cur(x + (k.s ? n.u + 10 : -16), y0 + (n.n - 1) * lh, t < e0 ? 0 : k.u)
    V9.dedo(g, [[toca - 0.45, [560, 1240]], [toca, [x + 10, y0 + 30]]], { toca, tf: toca + 0.2 })
  })

  // ══ VENTANA ══
  // El registro de llamadas crece hacia arriba; el rotulador se detiene en los nombres
  pieza('r-llama-registro', {
    pal: 'azul', hold: 6.6, que: 'En el registro van entrando perdidas; el rotulador marca que son todas de la misma persona', tit: 'Recientes', nombre: 'Lucía', filas: ['09:14|entrante', '09:15|perdida', '09:40|perdida'],
  }, (g, t, p) => {
    const F = p.filas.map(s => s.split('|')), tt = [0, 1.0, 1.95], H = 276, z = entra(p.nombre, 430, 120, 600), N = []
    g.en(540, 940, { r: -0.045 }, () => g.en(-540, -940, {}, () => V9.captura(g, 540, 940, 940, 1420, { fondo: '#ffffff' }, b => {
      tx(g, p.tit, b.x0 + 60, b.y0 + 110, 104, '#0b1014', 'i', 700); const e = i => tt.slice(i + 1).reduce((a, q) => a + V9.empuja(t, q, 0.42), 0), Y = i => b.y0 + 200 + e(i) * H
      g.recorta(c => c.rect(b.x0, b.y0 + 200, b.w, b.h), () => {
        // las de antes, mudas: bajan con cada llamada nueva
        for (let i = 0; i < 3; i++) { const y = Y(0) + H * (i + 1); g.rect(b.x0 + 60, y, b.w - 60, 2, 0, '#e4e6e8'); g.circ(b.x0 + 118, y + H / 2, 44, '#e9ebee'); g.rect(b.x0 + 200, y + H / 2 - 40, 300 - i * 60, 32, 16, '#e4e6e9'); g.rect(b.x0 + 200, y + H / 2 + 14, 190, 24, 12, '#eef0f2') }
        F.forEach(([h, s], i) => { if (i && t < tt[i]) return; const y = Y(i) - (i ? H * (1 - V9.empuja(t, tt[i], 0.42)) : 0), per = i > 0, c = per ? '#e0322b' : '#0b1014'; g.rect(b.x0 + 60, y + H - 2, b.w - 60, 2, 0, '#e4e6e8'); g.circ(b.x0 + 118, y + H / 2, 52, per ? '#fde7e6' : '#e9ebee'); tubo(g, b.x0 + 118, y + H / 2, 54, per ? c : '#5a6268'); tx(g, p.nombre, b.x0 + 200, y + 96, z, c, 'i', 600); tx(g, s, b.x0 + 202, y + 214, 58, '#6d7479'); tx(g, h, b.x1 - 50, y + H / 2, 88, '#3c4449', 'd'); N[i] = caja(b.x0 + 200, y + 96 - z * 0.42, an(p.nombre, z, 600), z * 0.84) })
      })
      const c = '#3b53ff'; if (N[0]) V9.rotula(g, N[0], { t0: 3.1, c, lw: 14, m: 24 }); [1, 2].forEach(i => N[i] && V9.rotula(g, N[i], { t0: 3.45 + i * 0.5, tipo: 'raya', c, lw: 14, m: 22, d: 0.35 }))
    })))
  })

  // La pregunta de compra pasa volando; el dedo vuelve a buscarla
  pieza('r-llama-historia-en-vivo', {
    pal: 'negro', hold: 7.2, que: 'En el vivo, una pregunta de compra pasa entre los saludos; el dedo vuelve atrás y ahí está', quien: 'Vera', vivo: 'EN VIVO', m: ['genia!', 'saludos desde Perú', '🎉', '👏👏'], a: '*dónde *se *compra?', gente: ['Pau', 'Tomás', 'Inés', 'Bruno', 'Mili'],
  }, (g, t, p) => {
    const b = caja(50, 90, 980, 1740), S = [0, 1, 2, 0, 3, -1, 1, 2, 0, 3, 1, 0, 2, 3, 0, 1], T = S.map((_, i) => i < 3 ? 0.25 + i * 0.62 : 1.95 + (i - 3) * 0.125), H = 158, piso = 1700, q = 5, vuelve = 4.15, k = pr(t, vuelve, 0.85, 'inout'), n = T.reduce((a, v) => a + V9.empuja(t, v, 0.22), 0) - k * (T.length - q - 4), sel = 5.25, luz = pr(t, 5.1, 0.35)
    g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, 60), () => {
      V9.foto(g, 'persona', b.x0, b.y0, b.w, b.h, { quien: p.quien, desen: 1.6, luz: 0.74, fx: 0.5 + 0.05 * sin(t * 1.1), zoom: 1.12, fy: 0.3 + 0.03 * sin(t * 1.7) }); g.pega(g.sprite('ll-pie', b.w, 1100, c => { const l = c.createLinearGradient(0, 0, 0, 1100); l.addColorStop(0, 'rgba(0,0,0,0)'); l.addColorStop(1, 'rgba(0,0,0,0.78)'); c.fillStyle = l; c.fillRect(0, 0, b.w, 1100) }), b.x0, b.y1 - 1100)
      V9.cara(g, p.quien, 150, 200, 56, { aro: 'historia' }); tx(g, p.quien, 236, 200, 66, '#ffffff', 'i', 600); const w = an(p.vivo, 50, 700) + 56; g.rect(980 - w, 156, w, 88, 20, '#ff2d46'); tx(g, p.vivo, 980 - w / 2, 201, 50, '#ffffff', 'c', 700)
      S.forEach((m, i) => { if (t < T[i]) return; const y = piso - (n - i) * H + H / 2, o = cl((y - 860) / 160); if (y > b.y1 + H || o <= 0) return; const es = m < 0; g.en(0, 0, { o: o * (es ? 1 : 1 - 0.68 * luz) }, () => { V9.cara(g, p.gente[i % p.gente.length], 142, y, 50); V9.titular(g, es ? p.a : p.m[m], 222, y, { a: 'i', s: 82, an: 740, w: es ? 600 : 500, c: '#ffffff', sel: es ? sel : null, cs: { cur: '#6aa8ff', selO: 0.55 } }) }) })
    })
    if (t > vuelve - 0.4) V9.dedo(g, [[vuelve - 0.25, [800, mix(1010, 1500, k)]]], { toca: t < vuelve + 0.8 ? t : 0, tf: vuelve + 0.95 })
  })

  // ══ MONTÓN ══
  // Botones de atender y de cortar tapan la pantalla. Se caen los verdes; los rojos se desarman en letras
  pieza('r-llama-iconos', {
    pal: 'crema', hold: 6, que: 'Montón de botones verdes y rojos: se van los verdes y los rojos forman la frase', a: 'te|llamaron',
  }, (g, t, p) => {
    const cae = 2.0, vuela = 2.45, r = 12, sep = 17, lee = pr(t, vuela + 0.95, 0.3, 'sua')
    const letras = () => { const L = p.a.split('|'), z = min(320, ...L.map(l => entra(l, 950, 320, 800))); L.forEach((l, i) => tx(g, l, 540, 960 + (i - (L.length - 1) / 2) * z * 0.98, z, '#f03228', 'c', 800)) }
    const P = g.memo('ll-let' + p.a, () => { const q = g.puntosDe('ll-let' + p.a, 9000, letras), v = [], u = new Map(); for (let i = 0; i < q.length; i += 2) { const x = q[i], y = q[i + 1], a = floor(x / sep), b = floor(y / sep); let ok = true; for (let j = -1; j < 2 && ok; j++) for (let h = -1; h < 2 && ok; h++) for (const e of u.get(`${a + j},${b + h}`) || []) if ((e[0] - x) ** 2 + (e[1] - y) ** 2 < sep ** 2) { ok = false; break } if (ok) { const id = `${a},${b}`; u.set(id, [...(u.get(id) || []), [x, y]]); v.push([x, y]) } } return v })
    // dónde nace cada botón grande: grilla movida, un color sí y otro no
    const B = g.memo('ll-bot', () => { const v = []; for (let j = 0; j < 11; j++) for (let i = 0; i < 6; i++) { const n = j * 6 + i; v.push({ x: 90 + i * 184 + (j % 2) * 60 - 40 + (rnd(n, 1) - 0.5) * 70, y: 40 + j * 184 + (rnd(n, 2) - 0.5) * 70, r: 96 + 34 * rnd(n, 3), z: rnd(n, 4), rojo: rnd(n, 5) < 0.5, n }) } return v })
    const sp = [VERDE, ROJO].map((c, i) => g.sprite('ll-bt' + i, 300, 300, q => { q.shadowColor = 'rgba(0,0,0,0.28)'; q.shadowBlur = 16 * g.k; q.shadowOffsetY = 5 * g.k; g.circ(150, 150, 128, c); q.shadowColor = 'transparent'; tubo(g, 150, 150, 132, '#ffffff', { cuelga: i === 1 }) })), chico = g.sprite('ll-bc', 40, 40, () => { g.circ(20, 20, 18, '#f03228') })
    const pinta = (s, x, y, R) => g.c.drawImage(s, x - R * 150 / 128, y - R * 150 / 128, R * 300 / 128, R * 300 / 128), nace = b => 0.1 + 1.25 * b.z, esc = b => res(t, nace(b), 3.2, 0.6)
    const rojos = B.filter(b => b.rojo)
    if (t < vuela) for (const b of B) if (b.rojo && t > nace(b)) pinta(sp[1], b.x, b.y, b.r * esc(b))
    // cada botón rojo grande eran muchos chicos encimados
    if (lee > 0) g.en(0, 0, { o: lee }, letras)
    if (t >= vuela && lee < 1) P.forEach(([x, y], i) => { const b = rojos[i % rojos.length], u = pr(t, vuela + 0.28 * rnd(i, 7), 0.75, 'inout'), R = mix(b.r, r * (1 - 0.45 * lee), pr(t, vuela + 0.28 * rnd(i, 7), 0.45, 'inout')); if (u < 0.02 && i >= rojos.length) return; const X = mix(b.x, x, u), Y = mix(b.y, y, u) - sin(PI * u) * 60 * (rnd(i, 8) - 0.3); if (R > 24) pinta(sp[1], X, Y, R); else g.c.drawImage(chico, X - R * 20 / 18, Y - R * 20 / 18, R * 40 / 18, R * 40 / 18) })
    for (const b of B) if (!b.rojo && t > nace(b)) { const u = max(0, (t - cae) / 0.75 - 0.35 * rnd(b.n, 9)), y = b.y + 2300 * u ** 2.67; if (y < 2100) pinta(sp[0], b.x, y, b.r * esc(b)) }
  })

  // ══ REPARTO ══
  const silla = (g, x, piso, lado, c = '#8d7c5e') => { const q = col(c, '#000000', 0.22), y = piso - 230; g.elip(x, piso + 6, 170, 11, 'rgba(0,0,0,0.13)'); for (const d of [-116, 100]) g.rect(x + d, y, 18, 230, 4, q); g.rect(lado < 0 ? x - 136 : x + 114, y - 330, 22, 350, 8, q); for (const j of [0, 1]) g.rect(lado < 0 ? x - 130 : x + 108, y - 320 + j * 130, 22, 90, 6, c); g.rect(x - 136, y, 272, 30, 8, c); return y }

  // Acomoda la silla de enfrente, se sienta en punto y espera. El reloj de la pared hace el resto
  pieza('r-llama-silla-vacia', {
    pal: 'escena', hold: 7.2, que: 'Prepara la silla del lead, se sienta en punto y el reloj da el cuarto de hora: no viene nadie', a: 'todo listo', b: 'alguien le|confirmó?', horas: ['17:00', '17:15'],
  }, (g, t, p) => {
    const piso = 1500, sienta = 2.15, [m0, m1] = p.horas.map(h => { const [a, b] = h.split(':'); return +a * 60 + +b }), m = m0 + (m1 - m0) * V9.valor(t, Array.from({ length: 16 }, (_, i) => [2.5 + i * 0.13, i / 15]), 0.09)
    V9.piso(g, piso)
    // reloj de pared: el minutero salta de a uno
    g.circ(540, 560, 262, '#17150f'); g.circ(540, 560, 236, '#fffdf7'); for (let i = 0; i < 12; i++) g.en(540, 560, { r: i * PI / 6 }, () => g.rect(-7, -214, 14, i % 3 ? 26 : 48, 3, '#17150f')); for (const [a, l, w] of [[m / 720, 118, 22], [m / 60, 176, 15]]) g.en(540, 560, { r: a * PI * 2 }, () => g.rect(-w / 2, -l, w, l + 28, w / 2, '#17150f')); g.circ(540, 560, 20, '#17150f')
    const anda = [[0.05, 470], [1.4, 262]], x = V9.personaje(g, p.a, -420, piso, { s: 88, yo: true, anda, paso: 780, solo: true, sombra: false, o: 0 }).x, xs = t < 1.35 ? min(836, x + 372) : 836
    silla(g, 262, piso, -1); silla(g, xs, piso, 1)
    V9.personaje(g, t < 5.1 ? p.a : p.b, -420, mix(piso, piso - 230, pr(t, sienta - 0.25, 0.22)), { s: 88, yo: true, an: 520, anda, paso: 780, poses: [[0, 'parado'], [sienta, 'sentado', 0.15], [3.7, 'flojo', 0.8]] })
  })

  // Dos latas y un hilo. El plano se abre y del otro lado no hay nadie
  pieza('r-llama-dos-puertas-hilo', {
    pal: 'escena-dm', hold: 7, que: 'Confirma por un teléfono de latas; se abre el plano y la otra lata está tirada en el piso', a: 'sí, el|jueves', b: 'hola?|me escuchás?',
  }, (g, t, p) => {
    const piso = 1540, alto = 960, z = 96, s = t < 3.75 ? p.a : p.b, m = V9.burbuja(g, s, 0, 0, { s: z, solo: true, app: 'wa' }), x0 = 56, x = x0 + m.w / 2, tira = pr(t, 5.15, 0.16) * (1 - pr(t, 5.5, 0.4, 'inout')), Xl = x0 + m.w + 8 - 26 * tira, Yl = alto - m.h * 0.5
    // boca = hacia qué lado mira la abertura
    const lata = (X, Y, r, boca) => g.en(X, Y, { r }, () => { g.rect(-62, -58, 124, 116, 10, '#a9b1ba'); for (const d of [-26, 4, 34]) g.rect(d - 4, -58, 8, 116, 0, '#8e979f'); g.rect(boca < 0 ? -74 : 50, -66, 24, 132, 10, '#7a838b') })
    const xb = 868 - 34 * tira, H = V9.curva([[Xl + 122, Yl], [mix(Xl + 122, xb, 0.3), Yl + 120 * (1 - tira) + 40], [mix(Xl + 122, xb, 0.55), piso - 130 - 60 * tira], [mix(Xl + 122, xb, 0.8), piso - 30 - 40 * tira], [xb - 66, piso - 60]], 16)
    V9.plano(g, [[0, [330, alto - 130], 1.62], [2.15, null]], () => {
      V9.piso(g, piso); g.rect(-400, alto, 400 + 560, 34, 6, '#a7adb4'); g.rect(-400, alto + 34, 400 + 520, piso - alto - 34, 0, '#cdd2d7')
      g.elip(xb, piso + 6, 86, 10, 'rgba(0,0,0,0.16)'); g.linea(H, '#5a636c', 6)
      // la voz viaja por el hilo y sale por la lata del piso, sin que la escuche nadie
      for (const q of [0.7, 1.25, 2.5, 3.0, 4.1, 4.5]) { const k = (t - q) / 1.15; if (k > 0 && k < 1) { const e = H[min(H.length - 1, floor(k * H.length))]; g.circ(e[0], e[1], 15, '#1f8f4e') } const u = (t - q - 1.15) / 0.5; if (u > 0 && u < 1) for (const d of [-0.45, 0, 0.45]) g.linea([[xb + 86 + 60 * u, piso - 62 + d * 90], [xb + 116 + 70 * u, piso - 62 + d * 150]], alfa('#1f8f4e', 1 - u), 10) }
      lata(Xl + 62, Yl, 0, -1); lata(xb, piso - 58, 0, 1)
      V9.personaje(g, s, x, alto, { s: z, app: 'wa', golpe: t < 5 ? [3.75, -1] : [5.15, -1] })
    })
  })

  // El setter lo acompaña hasta la puerta y entrega lo que ya contó
  pieza('r-llama-presentan', {
    pal: 'escena-noche', hold: 7.2, que: 'El setter lleva al lead hasta la puerta de la llamada y entrega antes un papel con todo lo que ya contó', lead: 'hola', a: 'ya me contó|lo suyo', b: 'qué bueno que no|tengo que repetirlo',
  }, (g, t, p) => {
    // el lead va adelante, del lado de la puerta; el setter lo acompaña de atrás y se vuelve por donde vino, sin cruzarlo
    const piso = 1420, abre = pr(t, 2.05, 0.55, 'sua'), da = 2.85, k = pr(t, da, 0.8, 'inout'), xd = 848, habla = t >= 4.75
    V9.piso(g, piso)
    V9.puerta(g, xd, piso, { w: 370, h: 1080, bisagra: 'd', abre, dentro: b => { const y = piso - 780; g.circ(b.x, y, 124, '#1d2b26'); V9.icono(g, 'video', b.x, y, 136, '#e6c27e', { lw: 2 }); if (k >= 1) hoja(b.x + 20, piso - 440, 0.05, 1.35) } })
    function hoja(X, Y, r, s = 1) { g.en(X, Y, { r, s }, () => { g.rect(-72, -96, 144, 192, 8, '#fdfaf2'); [0.95, 0.7, 0.88, 0.5].forEach((w, i) => g.rect(-50, -66 + i * 38, 100 * w, 14, 7, i ? '#c3bba8' : '#1f8f4e')) }) }
    const sale = 3.85, b = V9.personaje(g, p.a, -620, piso + 20, { s: 84, yo: true, anda: [[0.1, 268], [sale, -420]], paso: 560, an: 560 })
    // el papel pasa en arco por encima del lead
    if (k < 1) hoja(mix(b.x1 - 90, xd + 20, k), mix(b.y0 - 110, piso - 440, k) - sin(PI * k) * 130, mix(-0.1, 0.05, k), 1.35)
    const o = { s: habla ? 88 : 104, an: 860 }, w = V9.burbuja(g, p.b, 0, 0, { ...o, solo: true }).w
    V9.personaje(g, habla ? p.b : p.lead, habla ? max(w / 2 + 30, 820 - w / 2) : -220, piso + 20, { ...o, anda: habla ? [] : [[0.1, 668]], paso: 560, golpe: [4.75, -1] })
  })

  // Entra corriendo con el cartel, tira la mesa, se sienta y no sabe con quién habla
  pieza('r-llama-apurado', {
    pal: 'escena-domingo', hold: 6.6, que: 'Entra corriendo a la llamada, tira la mesa, se sienta y pregunta quién es el otro', cartel: 'LLAMADA', a: 'dale|que es ya', b: 'y vos|quién sos?', lead: 'hola',
  }, (g, t, p) => {
    const piso = 1500, choca = 1.62, X0 = 262, xl = 868, taza = t - choca, llega = [[0.72, X0]], w = V9.burbuja(g, p.a, 0, 0, { s: 96, yo: true, solo: true }).w
    V9.piso(g, piso); silla(g, xl, piso, 1, '#7c6236'); silla(g, X0, piso, -1, '#7c6236')
    V9.personaje(g, p.lead, xl - 6, piso - 230, { s: 96, poses: [[0, 'sentado'], [choca + 0.1, 'estirado', 0.12], [choca + 0.7, 'sentado', 0.4]], golpe: [choca + 0.05, 1] })
    // la mesa sale volando por encima del otro, dando vueltas, y se va del cuadro; queda la taza en el piso
    const vm = max(0, t - choca); if (vm < 1.1) g.en(560 + 900 * vm, piso - 145 - 2500 * vm + 2300 * vm * vm, { r: 7.5 * vm }, () => { g.rect(-108, -145, 216, 30, 8, '#6b532b'); g.rect(-88, -115, 20, 260, 4, '#574322'); g.rect(68, -115, 20, 260, 4, '#574322') })
    const dib = (x, y, r) => g.en(x, y, { r }, () => { g.rect(-36, -70, 72, 70, [6, 6, 20, 20], '#f7f1e2'); g.rect(30, -58, 34, 40, 18, null, '#f7f1e2', 11) }); taza < 0 ? dib(560, piso - 290, 0) : dib(560 + min(taza, 0.62) * 60, min(piso, piso - 290 - 620 * taza + 1900 * taza * taza), min(taza, 0.62) * 9.2)
    const sube = pr(t, 2.2, 0.24), b = V9.personaje(g, t < 3.9 ? p.a : p.b, -420, mix(piso, piso - 230, sube), { s: 96, yo: true, anda: llega, paso: 760, golpe: t < 3 ? [choca, -1] : [3.9, 1], poses: [[0, 'parado'], [2.3, 'sentado', 0.15]] })
    // el cartel va en alto y después cae de costado
    const z = 118, W = an(p.cartel, z, 700) + 90, r = -0.07 + 0.05 * sin(t * 15) * (t < choca ? 1 : 0) + 0.34 * res(t, choca, 1.5, 0.35) * (t < 2.5 ? 1 : 1 - pr(t, 2.5, 0.4, 'sua')); if (t < 6.6) g.en(b.x - 10, b.y0 + 10, { r }, () => { g.rect(-11, -300, 22, 320, 4, '#574322'); g.rect(-W * 0.36, -500, W, 210, 10, '#fdf8ea'); tx(g, p.cartel, -W * 0.36 + W / 2, -394, z, '#d3261f', 'c', 700) })
  })

  // Dos pisos del mismo edificio: se cruzan uno arriba del otro, dos veces
  pieza('r-llama-escalera-colgado', {
    pal: 'escena-noche', hold: 7.4, que: 'Se buscan por teléfono en dos pisos distintos; suben y bajan a la vez y se vuelven a cruzar sin verse', a: 'estoy llegando', b: 'yo también,|dónde?',
  }, (g, t, p) => {
    const P = [930, 1560], vuelta = 3.55, dos = t >= vuelta, z = 96, luz = '#e6c27e'
    // corte del edificio: dos pasillos, uno arriba del otro
    g.rect(-20, 0, 1120, 1960, 0, '#111a17'); P.forEach((y, i) => { g.rect(-20, y - 500, 1120, 500, 0, '#2c3f38'); g.rect(-20, y - 44, 1120, 44, 0, '#263730'); [270, 810].forEach(x => { g.poli([[x - 60, y - 500], [x + 60, y - 500], [x + 210, y - 44], [x - 210, y - 44]], alfa(luz, 0.1)); g.rect(x - 62, y - 500, 124, 14, 4, luz) }); [120, 540, 960].forEach(x => { g.rect(x - 82, y - 372, 164, 328, 0, '#1d2b26'); g.circ(x + 54, y - 200, 9, '#6f7d76') }) })
    const pasa = (s, yo, i, de, a, t0, para) => { const x = yo ? 1080 - de : de, x1 = yo ? 1080 - a : a, m = V9.personaje(g, s, x, P[i], { s: z, yo, an: 620, anda: [[t0, x1]], paso: 660, golpe: para ? [para, yo ? -1 : 1] : null }); const X = yo ? m.x0 + 16 : m.x1 - 16; g.en(X, m.y0 + 14, {}, () => { g.circ(0, 0, 54, yo ? '#fdffff' : '#5bbb6c'); tubo(g, 0, 0, 56, yo ? '#205643' : '#07140b') }) }
    if (!dos) { pasa(p.a, false, 0, -340, 1440, 0.1); pasa(p.b, true, 1, -340, 1440, 0.1) } else { pasa(p.a, false, 1, -340, 540, vuelta, 5.35); pasa(p.b, true, 0, -340, 540, vuelta, 5.75) }
  })
}
