// 13 · Listas: tres o más cosas del mismo tipo. Cómo se suman, cómo se gastan o cómo se ve cuál es la que toca
{ const { pieza, familia, escalon, prensa, fila, cortes, cinta, palabra, letras, est, pon, largoT, lee, ya, pr, imprenta, sangra, enCapa, mix, cl } = V9, { min, max, floor } = Math
  familia('lista', 'Listas', 'Tres o más cosas del mismo tipo: cómo se suman, cómo se gastan o cuál es la que toca')

  const lleno = (g, L, x0, x1, y, hs, sep = 10, o) => { let Y = y; L.forEach((s, i) => { fila(g, s, x0, x1, Y, hs[i], o); Y += hs[i] + sep * cl(hs[i] / 20) }); return Y } // renglones de borde a borde con altos a mano
  const tramo = (V, k) => { const i = min(V.length - 2, floor(k)); return mix(V[i], V[i + 1], cl(k - i)) } // valor entre los escalones de una lista
  const ajusta = (s, st, an) => V9.ajusta(s, st.w > 600 && largoT(s, st) > an ? { ...st, ls: -0.002 } : st, an) // la gruesa que se angosta lleva más aire: si no, las letras se funden
  const igual = (L, st, an) => { const q = L.map(s => ajusta(s, st, an)); return { ...st, s: min(...q.map(v => v.s)), an: min(...q.map(v => v.an)), ls: max(...q.map(v => v.ls)) } } // una sola letra que sirve para todos

  // letra suelta sobre el plano: sombra ancha y baja detrás de todo; en la remera no se ve, en un plano claro la sostiene
  const apoyo = (g, fn) => { if (g._ni) return fn(); enCapa(g, fn, false); const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore() }

  // el que se nombra entra enorme abajo y empuja a los ya dichos, que se afinan y se aprietan arriba
  pieza('t-lista-pila', 'lista', { pal: 'tiza', hold: 4.4, que: 'La tarea que se nombra entra enorme abajo; las ya dichas se afinan y se aprietan arriba como un fajo', a: ['leer', 'calificar', 'seguir', 'agendar'], b: 'todo esto,|por cada lead' }, (g, t, p) => {
    escalon(g, 60, 400, p.b, { a: 'i', s2: 112, sg: 'borde', tt: [0, 0, 0.12, 0.12, 0.12] })
    const tt = [0.45, 1.15, 1.85, 2.65], n = p.a.length, edad = i => p.a.reduce((a, _, j) => a + (j > i ? pr(t, tt[j], 0.28, 'io5') : 0), 0); let Y = 1470
    for (let i = n - 1; i >= 0; i--) if (ya(t, tt[i])) { const e = edad(i), q = ajusta(p.a[i], est('fuerte', { s: 380 }), 960), k = i ? pr(t, tt[i], 0.24, 'io5') : 1, s = mix(q.s, tramo([190, 190, 128, 92, 80], e), cl(e)) * mix(0.35, 1, k)
      pon(g, p.a[i], 60, Y - s * 0.2, { ...q, s, w: mix(480, tramo([880, 480, 340, 250, 220], e), k), an: mix(q.an, 100, cl(e)) }); Y -= s * tramo([1, 0.92, 0.88, 0.86, 0.84], e) }
  })

  // los cuatro están siempre; el que toca les saca altura a los demás
  pieza('t-lista-turno', 'lista', { pal: 'bermellon', hold: 4.4, que: 'Los cuatro llenan el cuadro; el que se nombra crece y les saca altura a los otros, y al final quedan parejos', a: ['oferta', 'tono', 'filtro', 'agenda'] }, (g, t, p) => {
    prensa(g, p.a, { lista: true, y0: 110, y1: 1660, gana: 6, tt: [0.6, 1.25, 1.9, 2.6], cierra: 3.4 })
  })

  // acordeón de papel: cada franja se despliega desde el borde de la anterior; la última insiste
  pieza('t-lista-tiras', 'lista', { pal: 'plano', hold: 4.6, sobre: true, que: 'Tres franjas se despliegan en el pecho como un acordeón; la de «insiste» se pliega y se vuelve a abrir dos veces', a: ['contesta', 'pregunta', 'insiste'] }, (g, t, p) => {
    const tt = [0.05, 0.7, 1.35], u = p.a.length - 1; let Y = 1096
    p.a.forEach((s, i) => { let k = pr(t, tt[i], 0.34, 'expo'); if (i === u) for (const a of [2, 2.65]) k *= 1 - 0.72 * (pr(t, a, 0.14, 'io5') - pr(t, a + 0.17, 0.2, 'expo')); k *= 1 - pr(t, 3.95 + (u - i) * 0.13, 0.22, 'in2')
      const h = 134 * k, y = Y; cinta(g, y, y + h + (h > 1 ? 0.6 : 0), i % 2 ? 'manteca-n' : 'manteca', () => g.en(0, y, { sy: max(k, 0.01) }, () => palabra(g, s, 60, 64, { a: 'i', s: 140, seca: true }))); Y += h })
  })

  // una barra maciza baja del techo, hace láminas de todo y frena justo arriba de lo único que importa
  pieza('t-lista-barra', 'lista', { pal: 'tiza', hold: 5, que: 'Una barra maciza baja del techo, prensa los renglones uno tras otro y frena justo antes de «vender»', a: ['entrevistas', 'guiones', 'reemplazos', 'comisiones', 'vender'], b: 'que te|quede|#solo' }, (g, t, p) => {
    const n = p.a.length, fin = 1620, h0 = (fin - 130 - n * 12) / n, hs = p.a.map((_, i) => i < n - 1 ? mix(h0, 15, imprenta(t, [0.75, 1.35, 1.85, 2.25][i] ?? 2.25, 0.42)) : h0), y = fin - hs.reduce((a, b) => a + b + 12, -12)
    g.rect(0, 0, 1080, y - 12, 0, g.P.tx); lleno(g, p.a, 40, 1040, y, hs, 12)
    escalon(g, 60, 690, p.b, { a: 'i', an: 960, s: 420, s2: 170, sg: 'borde', c: g.P.bg, tt: [3, 3.1, 3.22, 3.5] })
  })

  // se apila desde el pie; el último en llegar es el primero que se lee, y aplasta a los demás
  pieza('t-lista-desdeabajo', 'lista', { pal: 'manteca', hold: 4, que: 'La lista se apila desde el pie hacia arriba; lo último en llegar queda primero y aplasta a todo lo demás', a: ['contenido', 'clientes', 'ventas', 'setters'] }, (g, t, p) => {
    const n = p.a.length, tt = [-1, 0.55, 1.1, 1.95], g1 = imprenta(t, tt[n - 1], 0.3), hs = p.a.map((_, i) => i === n - 1 ? 1290 * g1 : 400 * imprenta(t, tt[i], 0.25) * mix(1, 0.42, g1))
    lleno(g, [...p.a].reverse(), 40, 1040, 1880 - hs.reduce((a, h) => a + h + 10 * cl(h / 20), -10), [...hs].reverse())
  })

  // cada cosa se queda con la mitad de lo que sobra; para vender no queda ni un renglón
  pieza('t-lista-mitades', 'lista', { pal: 'vino', hold: 4.6, que: 'El primero ocupa medio cuadro, el segundo la mitad de lo que queda, y así hasta que «vender» ya no se lee', a: ['setters', 'chats', 'planillas', 'audios', 'vender'], b: ['¿y cuándo', 'vendés?'] }, (g, t, p) => cortes(g, [
    { dib: t => lleno(g, p.a, 40, 1040, 40, p.a.map((_, i) => 1840 / 2 ** (i + 1) * (i ? imprenta(t, [0, 0.7, 1.25, 1.7, 2.05][i] ?? 2.05, 0.25) : 1) - 10)) },
    { en: 3, dib: () => prensa(g, p.b, { y0: 240, y1: 1660, tt: [0, 0.14], altos: [[1, 0], [1, 1.5]] }) },
  ]))

  // una sola inicial para los cuatro; al final, el que nunca se olvida se queda con el lugar
  pieza('t-lista-inicial', 'lista', { pal: 'manteca', hold: 4.6, que: 'Una C gigante sirve para los cuatro renglones; al final «cobrar» engorda y los otros tres se quedan sin voz', a: ['contestar', 'calificar', 'confirmar', 'cobrar'] }, (g, t, p) => {
    const R = p.a.map(s => lee(s).T.slice(1)), n = R.length, y0 = 430, H = 1040, x = 400, st = igual(R, est('fuerte', { s: 260, an: 100 }), 620), k = pr(t, 3, 0.4, 'io5'), G = ajusta(R[n - 1], est('fuerte', { s: 330, an: 100 }), 620)
    fila(g, p.a[0][0], 60, 372, y0, H); let Y = y0
    R.forEach((s, i) => { const u = i === n - 1, alto = mix(H / n, u ? H * 0.34 : H * 0.66 / (n - 1), k), q = { ...st, s: mix(st.s, u ? G.s : st.s * 0.94, k), an: mix(st.an, u ? G.an : 85, k), w: mix(880, u ? 900 : 270, k) }, t0 = [0.3, 0.85, 1.35, 2.05][i] ?? 2.05
      if (ya(t, t0)) pon(g, s, x, Y + alto / 2 + q.s * 0.27, { ...q, w: mix(420, q.w, pr(t, t0 + 0.05, 0.16, 'expo')) }); Y += alto })
  })

  // no entra: cada cosa nueva empuja todo un renglón para arriba, cada vez más rápido, y el corte llega antes del final
  pieza('t-lista-notermina', 'lista', { pal: 'bermellon', hold: 4.4, que: 'Cada ítem nuevo hace saltar la lista un renglón; se acelera, vuelve a empezar y el corte llega antes del final', a: ['avisarle', 'explicarle', 'corregirle', 'recordarle', 'pagarle', 'esperarlo', 'buscar otro'] }, (g, t, p) => sangra(g, () => {
    const n = p.a.length, tt = []; let a = 0, d = 0.66; for (let i = 0; i < 26 && a < 4.5; i++) { tt.push(a); a += d; d = max(0.1, d * 0.87) }
    const st = igual(p.a, est('fuerte', { s: 250 }), 960), al = st.s * 0.98, sube = tt.reduce((s, v, i) => s + (i ? pr(t, v, min(0.12, (tt[i + 1] ?? 9) - v), 'expo') : 0), 0)
    tt.forEach((v, i) => { const y = 1480 + (i - sube) * al; if (!ya(t, v) || y < -60) return; const k = pr(t, tt[i + 1] ?? 9, 0.14, 'io5'); pon(g, p.a[i % n], 60, y, { ...st, w: mix(900, 330, k) }) })
  }))

  // había tres; falta uno. «La venta» pasa a ser la cuatro y el tres se queda solo con su agujero
  pieza('t-lista-hueco', 'lista', { pal: 'tiza-n', hold: 4.6, que: 'La lista numerada se abre: el tres se queda solo, enorme, con el renglón vacío al lado', a: ['el reel', 'el comentario', 'la venta'], b: '¿y acá?' }, (g, t, p) => {
    const k = pr(t, 1.7, 0.42, 'io5'), st = igual(p.a, est('paso', { s: 160, w: 700 }), 760), q = { ...st, w: mix(700, 290, k) }, Y = [[760, 430], [960, 610], [1160, 1470]]
    p.a.slice(0, 3).forEach((s, i) => { const y = mix(...Y[i], k), t0 = [0, 0.35, 0.8][i], u = i === 2; if (!ya(t, t0)) return; pon(g, s, 250, y, q); if (!u || k > 0.85) pon(g, String(u ? 4 : i + 1), 60, y, q) })
    if (ya(t, 0.8)) pon(g, '3', 60, mix(1160, 1235, k), { ...st, s: mix(st.s, 760, k), w: mix(700, 900, k), an: mix(100, 110, k) })
    palabra(g, '~' + p.b, 1020, 1190, { a: 'd', s: 150, an: 440, t0: 2.6, seca: true })
  })

  // la misma respuesta para todo
  pieza('t-lista-columnas', 'lista', { pal: 'vino-n', hold: 5, que: 'A la izquierda bajan las tareas en fina; a la derecha la misma palabra gruesa responde a todas y al final las tapa', a: ['contratar', 'formar', 'revisar', 'reemplazar'], b: 'vos' }, (g, t, p) => {
    const k = pr(t, 3.5, 0.42, 'io5'), st = igual(p.a, est('paso', { s: 120 }), 560), A = est('fuerte', { s: 170, an: 100 }), B = ajusta(p.b, est('fuerte', { s: 400, an: 100 }), 480), fino = min(1.3, 420 / max(...p.a.map(s => largoT(s, { ...st, w: 380, an: 75 }))))
    p.a.forEach((s, i) => { const t0 = [0, 0.95, 1.7, 2.3][i], b = 500 + i * 310, q = { ...A, s: mix(A.s, B.s, k), an: mix(A.an, B.an, k), w: mix(450, 880, pr(t, t0 + 0.4, 0.16, 'expo')) }
      // la tarea se angosta contra su margen, pero sin perder cuerpo: se tiene que seguir leyendo
      if (ya(t, t0)) pon(g, s, 60, b, { ...st, w: mix(450, 380, k), an: mix(st.an, 75, k), s: st.s * mix(1, fino, k) }); if (ya(t, t0 + 0.35)) pon(g, p.b, 1020 - largoT(p.b, q), b, q) })
  })

  // cada una entra con su peso; la más pesada se viene abajo, aplasta a las que tiene debajo y ellas se vuelven a abrir arriba
  pieza('t-lista-pesos', 'lista', { pal: 'vino', hold: 4.4, que: 'Los ítems entran en desorden, cada uno con su grosor; el más pesado cae aplastando a los otros, que se vuelven a abrir arriba, del más liviano al más pesado', a: ['contestar', 'el reel', 'el logo', 'la bio'], b: '¿qué pesa más?' }, (g, t, p) => {
    escalon(g, 60, 330, p.b, { a: 'i', s2: 112, tt: [0, 0, 0] })
    const Z = [[900, 100, 330, 3], [700, 100, 235, 2], [230, 100, 150, 0], [400, 100, 185, 1]], al = [330, 260, 185, 215], q = p.a.map((s, i) => ajusta(s, { w: Z[i][0], an: Z[i][1], s: Z[i][2], ls: -0.03 }, 960))
    // el alto total no cambia: lo que se cierra debajo de la pesada se abre encima, así nunca se pisan
    const cae = [0, pr(t, 2.15, 0.24, 'in2'), pr(t, 2.39, 0.14, 'lin'), pr(t, 2.53, 0.13, 'lin')]; let Y = 1500 - al.reduce((a, b) => a + b, 0)
    ;[[2, 1], [3, 1], [1, 1], [0, 0], [1, 0], [2, 0], [3, 0]].forEach(([i, arriba]) => { const k = arriba ? cae[i] : 1 - cae[i], h = al[i] * k, t0 = 0.3 + i * 0.32
      if (ya(t, t0) && k > 0.03) g.en(60, Y, { sy: k }, () => pon(g, p.a[i], 0, al[i] / 2 + q[i].s * 0.27, { ...q[i], w: mix(min(450, q[i].w), q[i].w, pr(t, t0 + 0.05, 0.16, 'expo')) })); Y += h })
  })

  // un solo renglón que nunca crece: lo nuevo entra a costa de lo que ya estaba
  pieza('t-lista-unrenglon', 'lista', { pal: 'plano', hold: 4.6, sobre: true, que: 'Todo pasa en un renglón que no crece: cada gasto que se suma angosta a los otros hasta dejarlos como palos', a: ['sueldo', 'comisión', 'bono', 'curso', 'tus horas'], b: 'hacé la cuenta' }, (g, t, p) => cinta(g, 1096, 1480, 'tiza', () => {
    escalon(g, 60, 1160, p.b, { a: 'i', s2: 88, tt: [0, 0, 0] })
    const tt = [0.25, 1, 1.7, 2.3, 2.9], hay = p.a.map((_, i) => i ? imprenta(t, tt[i], 0.3) : ya(t, tt[0]) ? 1 : 0), ps = p.a.map((_, i) => hay[i] * tramo([3, 1, 0.5, 0.3, 0.2, 0.2], hay.slice(i + 1).reduce((a, b) => a + b, 0))), tot = ps.reduce((a, b) => a + b, 0) || 1, sep = 12, an = 960 - sep * hay.slice(1).reduce((a, b) => a + b, 0); let X = 60
    p.a.forEach((s, i) => { const w = an * ps[i] / tot; if (w > 2) fila(g, s, X, X + w, 1222, 228); X += w + sep * hay[i] })
  }))

  // pendientes: la franja que se resuelve se cierra hasta su línea y las de arriba bajan
  pieza('t-lista-secierran', 'lista', { pal: 'plano', hold: 4.6, sobre: true, que: 'Cuatro franjas de pendientes; cada una que se resuelve se cierra hasta la línea y las otras bajan. Queda «al día»', a: ['sin leer', 'sin llamar', 'sin ficha', 'sin fecha'], b: 'al día' }, (g, t, p) => {
    const cierra = [2.15, 1.1, 2.75, 1.65], al = 108, k = p.a.map((_, i) => pr(t, 0.02 + i * 0.06, 0.24, 'expo') * (1 - pr(t, cierra[i] ?? 2.75, 0.3, 'io5'))), z = pr(t, 3.1, 0.3, 'expo'), hs = k.map(v => max(al * v, 9)); let Y = 1510 - hs.reduce((a, b) => a + b, 0) - 236 * z
    if (z) cinta(g, Y, Y + 236 * z, 'vino-n', () => palabra(g, p.b, 60, Y + 118, { a: 'i', s: 250 }))
    Y += 236 * z; p.a.forEach((s, i) => { cinta(g, Y, Y + hs[i] + 0.6, i % 2 ? 'vino' : 'vino-n', () => { if (k[i] > 0.02) palabra(g, s, 60, Y + hs[i] / 2, { a: 'i', s: 112, seca: true }) }); Y += hs[i] })
  })

  // los tres se aplastan a la vez y de esa raya sale lo que suman
  pieza('t-lista-suma', 'lista', { pal: 'pino', hold: 4, que: 'Los renglones se aplastan todos juntos contra el centro y de esa raya sale uno solo, a cuadro lleno', a: ['turnos', 'planillas', 'audios'], b: ['tu', 'tiempo'] }, (g, t, p) => {
    const k = imprenta(t, 1.75, 0.4), z = imprenta(t, 2.2, 0.34), v = t >= 2.2; if (v) { g.P = V9.alReves(g.P); g.fondo() }
    const n = p.a.length, y0 = 70, H = 1780, h = v ? mix(16, H, z) : mix(H, 16, k), y = 960 - h / 2
    if (v) lleno(g, p.b, 40, 1040, y, [h * 0.42 - 5 * z, h * 0.58 - 5 * z]); else lleno(g, p.a.filter((_, i) => ya(t, i * 0.42)), 40, 1040, y + (y0 - 70), p.a.map(() => h / n - 7 * (1 - k)), 10 * (1 - k))
  })

  // el estribillo: cambia lo que hace, nunca lo que pasa después
  pieza('t-lista-estribillo', 'lista', { pal: 'plano', hold: 4.6, sobre: true, que: 'Entre cosa y cosa vuelve la misma palabra gruesa en el mismo sitio: pierde la voz mientras se nombra lo nuevo y vuelve más grande', a: ['pregunta y', 'escucha y', 'agenda y'], b: 'anota' }, (g, t, p) => apoyo(g, () => {
    const tt = [0.05, 1.3, 2.55], S = [0.62, 0.8, 1].map(k => { const F = ajusta(p.b, est('fuerte', { s: 330 }), 920); return { ...F, s: F.s * k } }); let i = 0; tt.forEach((v, j) => { if (ya(t, v)) i = j }); const u = t - tt[i] - 0.5, k = pr(u, 0, 0.18, 'expo'), calla = i ? pr(t, tt[i], 0.14) * (1 - k) : 0
    const de = i ? S[i - 1] : { ...S[0], s: S[0].s * 0.8 }, q = { ...S[i], s: mix(de.s, S[i].s, k), w: mix(880, 240, i ? calla : 1 - k), an: mix(S[i].an, 80, i ? calla : 1 - k) }, base = 1480, hay = i || u >= 0
    if (hay) pon(g, p.b, 540 - largoT(p.b, q) / 2, base, q, { c: g.P.ac })
    // lo que cambia se turna de lado y se apoya siempre encima de la que vuelve: cuando ella crece, lo levanta
    const c = est('paso', { s: 136, w: 560 }), T = lee(p.a[i]).T, st = ajusta(T, c, 900); pon(g, T, i % 2 ? 1000 - largoT(T, st) : 80, base - q.s * 0.72 - 44, st)
  }))

  // de un lado al otro del pecho, cada una medio renglón más abajo
  pieza('t-lista-zigzag', 'lista', { pal: 'plano', hold: 4.2, sobre: true, que: 'Los ítems se turnan entre los dos lados del pecho, medio renglón más abajo cada vez; al final hablan todos a la vez', a: ['tono', 'oferta', 'límites', 'agenda'] }, (g, t, p) => apoyo(g, () => {
    // tres voces por palabra: la que toca se abre hasta pasar el medio, la ya dicha se afina contra su margen, y al cierre todas gruesas en su columna
    const n = p.a.length, tt = [0, 0.6, 1.2, 1.85], fin = pr(t, 2.95, 0.22, 'expo'), F = igual(p.a, est('fuerte', { s: 190, an: 100 }), 455), al = min(105, 315 / max(1, n - 1))
    p.a.forEach((s, i) => { const t0 = tt[i] ?? 1.85 + (i - 3) * 0.6, sig = tt[i + 1] ?? t0 + 0.6; if (!ya(t, t0)) return; const A = ajusta(s, est('fuerte', { s: 224, an: 115 }), 600), D = { s: 140, w: 300, an: 78, ls: -0.03 }, k = pr(t, t0 + 0.05, 0.16, 'expo'), d = i < n - 1 ? pr(t, sig - 0.2, 0.2, 'io5') : 0 /* se afina justo antes, para dejarle el lugar a la que llega */, q = {}
      for (const c of ['s', 'w', 'an', 'ls']) q[c] = mix(mix(c === 'w' ? mix(420, A.w, k) : c === 'an' ? mix(80, A.an, k) : A[c], D[c], d), F[c], fin)
      pon(g, s, i % 2 ? 1015 - largoT(s, q) : 65, 1222 + i * al, q) })
  }))

  // ordenados por largo, dibujan una punta; cuanto más tarde, menos voz. Al final «ya» se queda con todo
  pieza('t-lista-triangulo', 'lista', { pal: 'tiza', hold: 5, que: 'De dos letras a catorce, el bloque dibuja una punta hacia la respuesta más lejana; al final «ya» crece y la empuja afuera', a: ['ya', 'hoy', 'luego', 'mañana', 'la semana', 'el mes próximo'], b: '¿cuándo le escribís?' }, (g, t, p) => sangra(g, () => {
    escalon(g, 60, 330, p.b, { a: 'i', s2: 104, tt: [0, 0, 0] }); const n = p.a.length, k = pr(t, 3.5, 0.42, 'io5'), st = igual(p.a, est('paso', { s: 180, an: 85 }), 960), G = ajusta(p.a[0], est('fuerte', { s: 800 }), 960), al = 178
    p.a.forEach((s, i) => { const t0 = [0.45, 0.8, 1.15, 1.55, 2, 2.6][i] ?? 2.6; if (!ya(t, t0)) return; const q = { ...st, w: mix(900, 230, (i / (n - 1)) ** 0.75) }, b = 610 + i * al
      if (i) pon(g, s, 60, b + 660 * k, q); else pon(g, s, 60, mix(b, G.s * 0.74 + 440, k), { ...q, s: mix(st.s, G.s, k), an: mix(st.an, G.an, k) }) })
  }))

  // los días para escribirle se gastan: la franja pierde un tercio con cada uno, hasta que queda el último
  pieza('t-lista-gastan', 'lista', { pal: 'plano', hold: 4.2, sobre: true, que: 'Tres turnos en una franja; cada uno que se gasta le quita un tercio, y el último se queda con todo el ancho', a: ['hoy', 'mañana', 'nunca'] }, (g, t, p) => {
    const n = p.a.length, y = 1110, al = 370, abre = pr(t, 0, 0.3, 'expo'), z = imprenta(t, 2.75, 0.32), ws = p.a.map((_, i) => i < n - 1 ? 1080 / n * (1 - pr(t, [1, 1.75][i] ?? 1.75, 0.42, 'io5')) : mix(1080 / n, 1080, z)); let X = 1080 - ws.reduce((a, b) => a + b, 0)
    g.recorta(q => q.rect(X, y, 1080 - X, al), () => cinta(g, y + al / 2 * (1 - abre), y + al / 2 * (1 + abre), 'bermellon', () => p.a.forEach((s, i) => { const q = cl(ws[i] / 300), m0 = q * mix(i ? 24 : 64, 64, i === n - 1 ? z : 0), m1 = q * (i === n - 1 ? 64 : 24); if (ws[i] > 3) fila(g, s, X + m0, X + ws[i] - m1, y + 40, al - 80); X += ws[i] })))
  })

  // tres se apagan de punta a punta apenas se nombran; el cuarto amaga dos veces y sigue grueso
  pieza('t-lista-resiste', 'lista', { pal: 'tiza-n', hold: 5, que: 'Tres renglones pierden la voz de punta a punta; «seguimiento» amaga dos veces y sigue grueso', a: ['guion', 'horario', 'sueldo'], b: 'cambiaste', c: 'y sigue faltando', d: 'seguimiento' }, (g, t, p) => {
    escalon(g, 60, 330, p.b, { a: 'i', s2: 112, tt: [0] }); const st = igual(p.a, est('fuerte', { s: 236 }), 960)
    p.a.forEach((s, i) => letras(g, s, 60, 510 + i * 238, st, (j, m) => { const k = pr(t, 0.6 + i * 0.6 + j * 0.05, 0.3, 'sua'); return { w: mix(880, 200, k), an: mix(st.an, 85, k) } }, { a: 'i' }))
    escalon(g, 60, 1205, p.c, { a: 'i', s2: 112, tt: [2.4, 2.5, 2.65] }); if (!ya(t, 2.85)) return
    const q = ajusta(p.d, est('fuerte', { s: 330 }), 960), n = [...p.d].length, pierde = (j, a, hasta) => pr(t, a + j * 0.028, 0.16, 'sua') * (j < hasta ? 1 : 0) * (1 - pr(t, a + 0.42, 0.1, 'expo'))
    letras(g, p.d, 60, 1370, q, j => ({ w: mix(q.w, 220, max(pierde(j, 3.25, 4), pierde(j, 3.85, n - 3))) }), { a: 'i' })
  })

  // pasan por la franja y siguen de largo; la última frena y no se va
  pieza('t-lista-corrida', 'lista', { pal: 'plano', hold: 4.6, sobre: true, que: 'Las cosas cruzan una franja fina, angostas mientras corren y anchas cuando frenan en el medio; «vos» llega, abre la franja y se queda', a: ['el setter', 'el closer', 'la planilla'], b: 'vos', c: 'en el medio de todo' }, (g, t, p) => {
    const n = p.a.length, abre = pr(t, 0, 0.26, 'expo'), z = pr(t, 3, 0.36, 'io5'), al = mix(180 * abre, 390, z), y = 1290, corre = [-0.1, 0.8, 1.55, 2.3].reduce((a, v) => a + pr(t, v, 0.42, 'io5'), 0) - 1
    // el ancho es la velocidad: corriendo va apretada, al frenar se abre
    const pasa = (s, d, z, yy) => { const f = 1 - cl(Math.abs(d) * 3), q = ajusta(s, est('fuerte', { s: z, an: mix(75, 125, f), w: mix(640, 880, f) }), 940); pon(g, s, 540 + d * 1100 - largoT(s, q) / 2, yy + 0.35 * q.s, q) }
    cinta(g, y - al / 2, y + al / 2, 'manteca', () => { p.a.forEach((s, i) => { const d = i - corre; if (Math.abs(d) < 1.2) pasa(s, d, 156, y) })
      if (corre > n - 1.2) pasa(p.b, n - corre, mix(156, 290, z), y - 46 * z); if (z > 0.6) palabra(g, p.c, 540, y + 128, { voz: 'paso', s: 96, seca: true }) })
  })
}
