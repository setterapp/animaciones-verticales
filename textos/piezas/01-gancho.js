{ const { pieza, familia, escalon, prensa, fila, tintas, cortes, cinta, verbo, palabra, cajaDe, letras, acostado, enCapa, est, ajusta, pon, imprenta, ya, pr, mix, cl } = V9
  familia('gancho', 'Ganchos de dos segundos', 'La letra ya está en el primer fotograma, afirma algo que duele y hay un solo golpe')

  // renglones de Prensa con el alto de cada uno en px, para cuando el reparto no es el de prensa()
  const pila = (g, L, hs, o = {}) => { let y = o.y0 ?? 40; L.forEach((s, i) => { fila(g, s, o.x0 ?? 40, o.x1 ?? 1040, y, hs[i]); y += hs[i] + 8 * cl(hs[i] / 60) }); return y }

  // el tercero crece cuatro veces más despacio que los demás
  pieza('t-gancho-lenta', 'gancho', { pal: 'tiza', hold: 3.9, que: 'Prensa: «contratar» llena el cuadro y «lento» le va ganando el alto sin ningún apuro', a: ['contratar', 'es lo más', 'lento'] }, (g, t, p) => {
    const b = imprenta(t, 0.7), c = pr(t, 1.2, 1.35, 'sua'), h = [1, 0.42 * b, 2.6 * c], z = 1824 / (h[0] + h[1] + h[2]); pila(g, p.a, h.map(v => v * z))
  })

  // el techo baja entero, sin deformarse; lo que se deforma es lo de abajo
  pieza('t-gancho-techo', 'gancho', { pal: 'manteca', hold: 3.2, que: 'Prensa: «tu equipo es el techo» baja desde arriba y aplasta a «ventas» contra el piso', a: ['tu equipo', 'es el techo'], b: 'ventas' }, (g, t, p) => {
    const y = mix(-1480, 40, imprenta(t, 0.75, 0.6)), v = Math.max(40, y + 1476); if (y > -1470) pila(g, p.a, [730, 730], { y0: y }); fila(g, p.b, 40, 1040, v, 1880 - v)
  })

  pieza('t-gancho-cobrar', 'gancho', { pal: 'bermellon', hold: 3.4, que: 'Escalón: «cobrar» ya está enorme abajo; el resto entra arriba y le cambia el sentido', a: 'tu setter|agenda|para', b: 'cobrar' }, (g, t, p) => {
    // muy alta: en el primer fotograma ya ocupa media pantalla ella sola
    pon(g, p.b, 60, 1590, { ...ajusta(p.b, est('fuerte', { s: 480 }), 960), sy: 2.4 }); escalon(g, 65, 170, p.a, { a: 'i', arriba: true, s2: 250, an: 950, sg: 'borde', tt: [1, 1.14, 1.42, 1.74] })
  })

  pieza('t-gancho-domingo', 'gancho', { pal: 'tiza', hold: 3.8, que: 'Verbo: «domingo» acostado se estira sin frenar hasta tocar el pie y el techo', a: 'domingo', b: 'revisando lo del viernes' }, (g, t, p) => acostado(g, () => {
    verbo(g, 960, 400, p.a, { gesto: 'estira', s: 620, an: 1800, t0: 1.1, d: 1.7 }); escalon(g, 960, 860, p.b, { s2: 150, an: 1760, tt: [0.3, 0.62, 0.74, 0.86] })
  }))

  pieza('t-gancho-quema', 'gancho', { pal: 'vino', hold: 2.8, que: 'Prensa: «años de marca» ocupa el cuadro y «un chat» lo deja en dos rayas contra el techo', a: ['años', 'de marca'], b: 'un chat' }, (g, t, p) => {
    const k = imprenta(t, 1, 0.16); pila(g, [...p.a, p.b], [mix(1290, 96, k), mix(542, 96, k), 1632 * k])
  })

  pieza('t-gancho-grupo', 'gancho', { pal: 'tiza', hold: 3.6, que: 'Escalón: «perseguir» se ensancha letra por letra y va sacando a «setters» por la derecha', a: 'un grupo de|WhatsApp|solo para', b: 'perseguir', c: 'setters' }, (g, t, p) => {
    // las dos del renglón son altísimas: llenan media pantalla y se pelean solo por el ancho
    escalon(g, 65, 200, p.a, { a: 'i', arriba: true, s2: 184, an: 950, sg: 'borde', tt: [0, 0, 0, 0, 0, 0] })
    const st = ajusta(p.b, est('fuerte', { s: 230 }), 870), sy = 860 / st.s, r = letras(g, p.b, 65, 1490 - 0.35 * st.s, { ...st, sy }, i => { const k = pr(t, 1 + i * 0.075, 0.26, 'io5'); return { w: mix(420, 900, k), an: mix(75, st.an, k), sx: mix(0.66, 1, k) } }, { a: 'i' })
    V9.sangra(g, () => pon(g, p.c, r.x1 + 34, r.base, { ...ajusta(p.c, est('paso', { s: st.s, w: 420, an: 75 }), 470), sy }))
  })

  // se estira hasta el doble y, en el pico, son dos
  pieza('t-gancho-doble', 'gancho', { pal: 'pino', hold: 2.8, que: 'Prensa: «equipo» se estira y se parte en dos; «ventas» no gana ni un píxel', a: 'equipo', b: 'ventas' }, (g, t, p) => {
    const k = pr(t, 1, 0.2, 'in2'); fila(g, p.b, 40, 1040, 1712, 168); if (k < 1) fila(g, p.a, 40, 1040, 40, mix(828, 1664, k)); else pila(g, [p.a, p.a], [828, 828])
  })

  pieza('t-gancho-nadie', 'gancho', { pal: 'tiza', hold: 3.6, que: 'Verbo: «nadie» pierde la voz de la primera letra a la última y queda en un hilo', a: 'entró|un lead y', b: 'nadie' }, (g, t, p) => {
    escalon(g, 65, 290, p.a, { a: 'i', arriba: true, s2: 200, sg: 'borde', tt: [0, 0, 0, 0], tf: 2.35 }); const c = cajaDe(p.b, 65, 1380, { a: 'i', s: 460, an: 950 })
    letras(g, p.b, 65, 1380, c.st, i => { const k = pr(t, 1.1 + i * 0.2, 0.45, 'sua'); return { w: mix(880, 200, k), an: mix(c.st.an, 75, k) } }, { a: 'i' })
  })

  // cinco entran leídos; después no para de entrar el mismo y ninguno se lee
  pieza('t-gancho-mismo', 'gancho', { pal: 'manteca', hold: 3.1, que: 'Prensa: cinco «hola» parejos, uno por corte; siguen entrando sin parar hasta que el cuadro es una trama de rayas ilegibles', a: ['hola', 'hola', 'hola', 'hola', 'hola'] }, (g, t, p) => {
    const n = p.a.length, N = n + (42 - n) * pr(t, 1.45, 0.85, 'inout'), sep = mix(8, 14, cl((N - n) / 12)), al = (1840 + sep) / N
    for (let i = 0; i < N; i++) if (i >= n || ya(t, [0, 0.36, 0.64, 0.86, 1.04][i] ?? 1.04)) { const y = 40 + i * al, h = Math.min(al - sep, 1880 - y); if (h > 3) fila(g, p.a[i % n], 40, 1040, y, h) }
  })

  // el telón se lleva su texto; lo último estaba detrás
  pieza('t-gancho-telon', 'gancho', { pal: 'plano', hold: 3.8, sobre: true, que: 'Banda: el telón sube en dos tirones, descubre el plano y en el pecho queda «sigue esperando»', a: '#ayer|te escribió|un lead', b: 'sigue|#esperando' }, (g, t, p) => {
    cinta(g, 1120, 1490, 'vino-n', () => escalon(g, 540, 1305, p.b, { an: 940, s: 220, s2: 112, alto: 300, sg: 'borde', tt: [0, 0] }))
    const y = 1920 - 800 * pr(t, 1.05, 0.3, 'io5') - 1140 * pr(t, 1.7, 0.36, 'io5')
    cinta(g, 0, y, 'vino', () => g.en(0, y - 1920, {}, () => escalon(g, 65, 860, p.a, { a: 'i', an: 950, s: 460, s2: 190, sg: 'borde', tt: [0, 0, 0, 0, 0], seca: true })))
  })

  pieza('t-gancho-encoge', 'gancho', { pal: 'plano', hold: 2.6, sobre: true, que: 'Prensa: dos renglones tapan el cuadro y se comprimen de un golpe hasta el pecho', a: ['otro más', 'se fue'] }, (g, t, p) => {
    const k = imprenta(t, 0.32, 0.22), y = mix(0, 1110, k), al = mix(1920, 390, k), m = mix(40, 26, k); cinta(g, y, y + al, 'bermellon', () => pila(g, p.a, [1, 1].map(() => (al - 2 * m - 8) / 2), { y0: y + m }))
  })

  // chica, a sangre y más grande que la pantalla; la tercera sigue creciendo: esperar no corta
  pieza('t-gancho-trescortes', 'gancho', { pal: 'vino', hold: 3.2, que: 'Prensa: tres cuadros por corte, cada palabra más grande que la anterior; la última no entra', a: ['contratás', 'pagás', 'esperás'] }, (g, t, p) => cortes(g, [
    { dib: () => fila(g, p.a[0], 290, 790, 860, 200) },
    { en: 0.75, dib: () => fila(g, p.a[1], 40, 1040, 40, 1840) },
    { en: 1.4, dib: u => { const m = 30 + 34 * u; fila(g, p.a[2], -m, 1080 + m, -2.2 * m, 1920 + 4.4 * m) } },
  ]))

  pieza('t-gancho-llamadas', 'gancho', { pal: 'tiza', hold: 3.2, que: 'Prensa: «llamadas» crece en tres golpes y empuja a «ventas» fuera del cuadro, sin cambiarle el tamaño', a: 'llamadas', b: 'ventas' }, (g, t, p) => {
    const h = 520 + 290 * imprenta(t, 0.8) + 330 * imprenta(t, 1.15) + 400 * imprenta(t, 1.5); fila(g, p.a, 40, 1040, 40, h); fila(g, p.b, 40, 1040, h + 48, 700)
  })

  pieza('t-gancho-arriba', 'gancho', { pal: 'bermellon', hold: 3.2, que: 'Prensa: «leads malos» llena el cuadro; «no son» nace arriba, lo empuja y lo da vuelta', a: ['leads', 'malos'], b: 'no son' }, (g, t, p) => {
    tintas(g, 1.14, { destello: true }); const k = imprenta(t, 1.05), h = 1824 + 8 * (1 - k); pila(g, [p.b, ...p.a], [0.46 * k * h, ...p.a.map(() => (1 - 0.46 * k) / 2 * h)])
  })

  // persiana: las letras se juntan sin aire y cada una baja su tabla, primero las de afuera, hasta que es una pared
  pieza('t-gancho-cerro', 'gancho', { pal: 'tiza', hold: 3.2, que: 'Verbo: las letras de «cerró» se juntan y se cierran como una persiana, de afuera hacia adentro, hasta ser un bloque macizo', a: 'a las ocho|tu chat', b: 'cerró' }, (g, t, p) => {
    const c = cajaDe(p.b, 540, 760, { s: 460, an: 950 }), sy = 2, k = (i, n, d = 0) => { const m = (n - 1) / 2 || 1; return pr(t, 1.2 + d + (1 - Math.abs(i - m) / m) * 0.2, 0.36, 'io5') }; escalon(g, 1015, 1290, p.a, { a: 'd', s2: 190, sg: [1, 1], tt: [0, 0, 0, 0, 0] })
    const r = letras(g, p.b, 540, 760, { ...c.st, sy }, (i, n) => ({ an: mix(c.st.an, 75, k(i, n)), sx: mix(1, 0.86, k(i, n)), aire: -0.03 * k(i, n) })), n = r.letras.length, f = V9.perfil('x', c.st), y0 = r.base - f.top * c.st.s * sy - 16, y1 = r.base + 18
    r.letras.forEach((q, i) => { const u = k(i, n, 0.12); if (u > 0) g.rect(q.cx - q.w / 2 - 1, y0, q.w + 2, (y1 - y0) * u, 0, g.P.tx) })
  })

  // cada caja se parte en dos: la nueva nace como una raya en el borde
  pieza('t-gancho-mosaico', 'gancho', { pal: 'manteca', hold: 3, que: 'Prensa: el cuadro se divide en dos, en cuatro y en ocho cajas con la misma palabra', a: 'visto' }, (g, t, p) => {
    const [a, b, c] = [0.75, 1.2, 1.6].map(q => imprenta(t, q) / 2), xs = [1 - b, b], ys = [(1 - a) * (1 - c), (1 - a) * c, a * (1 - c), a * c]
    let y = 40; ys.forEach(v => { let x = 40; const h = v * 1816; xs.forEach(w => { const l = w * (1000 - 60 * b); if (l > 2) fila(g, p.a, x, x + l, y, h); x += l + 30 * cl(l / 60) }); y += h + 8 * cl(h / 60) })
  })

  pieza('t-gancho-mudo', 'gancho', { pal: 'tiza', hold: 3, que: 'Escalón: la frase está en fina y, de un golpe, todas las palabras engordan y llenan el cuadro', a: '~hay|~leads ~que|~nadie|~te ~cuenta' }, (g, t, p) => {
    escalon(g, 65, 900, p.a, { a: 'i', s2: 150, an: 950, sg: 'borde', tt: [0, 0, 0, 0, 0, 0], pasa: [0.95, p.a.replace(/~/g, '#'), { s: 175, justo: true, alto: 1500 }] })
  })

  pieza('t-gancho-marco', 'gancho', { pal: 'plano', hold: 3, sobre: true, que: 'Banda: media frase en una franja arriba de la cabeza y la otra mitad en el pecho; la cara queda en el medio', a: '#le_pagás', b: '#por_repetir' }, (g, t, p) => {
    const f = (y, al, s, t0) => { const k = pr(t, t0, 0.3, 'expo'); cinta(g, y - al * k / 2, y + al * k / 2, 'manteca', () => palabra(g, s, 540, y, { s: al * 0.86, an: 950, seca: true })) }
    f(210, 200, p.a, -1); f(1290, 320, p.b, 0.75)
  })

  // llega más grande que el cuadro y se asienta en su medida
  pieza('t-gancho-basta', 'gancho', { pal: 'plano', hold: 3, sobre: true, que: 'Verbo: «basta» tapa el plano un instante, cae a su medida en el pecho y recién ahí entra el resto', a: '#basta', b: 'de contratar' }, (g, t, p) => {
    const k = 1 - 2 ** (-Math.max(0, t - 0.26) / 0.04), dib = () => {
      g.en(540, mix(720, 1215, k), { s: mix(1.26 + 0.3 * t, 1, k) }, () => palabra(g, p.a, 0, 0, { s: 330, an: 930, seca: true }))
      if (ya(t, 0.95)) palabra(g, p.b, 540, 1430, { voz: 'paso', s: 160, an: 900, seca: true })
    }
    // sombra ancha y baja, la misma de las otras familias: en la remera no se ve y en un plano claro sostiene la letra blanca
    if (g._ni) return dib(); enCapa(g, dib, false); const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })

  pieza('t-gancho-columnas', 'gancho', { pal: 'vino', hold: 3.8, que: 'Prensa: cada palabra es una columna parada que nace a la izquierda y angosta a las anteriores', a: ['buscás', 'probás', 'formás', 'chau'] }, (g, t, p) => acostado(g, () => {
    prensa(g, p.a, { x0: 40, x1: 1880, y0: 40, y1: 1040, tt: [0, 0.6, 1.05, 1.9] })
  }, { lado: -1 }))
}
