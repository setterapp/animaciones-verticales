// 15 · Énfasis con escala: el tamaño es el argumento. Algo crece, se achica o cambia de lugar entre lo chico y lo enorme, y cambia lo que se entiende
{ const { pieza, familia, escalon, letras, fila, cinta, acostado, tintas, sangra, renglones, enCapa, est, ajusta, largoT, perfil, pon, imprenta, sinMarcas, bz, ya, pr, mix, cl } = V9, { min, max, abs, floor } = Math
  familia('escala', 'Énfasis con escala', 'El tamaño es el argumento: algo crece, se achica o cambia de lugar entre lo chico y lo enorme')

  const CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CRECE(cl((t - t0) / d)), suma = l => l.reduce((a, b) => a + b, 0)
  const esc = (n, def, fn) => pieza('t-escala-' + n, 'escala', def, fn)
  // capa para poner sobre el plano: una sombra ancha y baja detrás de todo sostiene la letra blanca cuando el plano es claro
  const capa = (n, def, fn) => esc(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.62)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })
  // las palabras de un bloque ya acomodadas, sin dibujarlas: [{ T, x0, x1, y0, y1, base, st }]
  const sitios = (g, x, y, s, o) => escalon(g, x, y, s, { ...o, tf: -1 }).palabras
  // mezcla de dos voces, y una palabra que va de un sitio a otro llevando su cuerpo y su grosor
  const entre = (a, b, k) => { const st = { ...b, sy: mix(a.sy ?? 1, b.sy ?? 1, k) }; for (const q of ['s', 'w', 'an', 'ls']) st[q] = mix(a[q], b[q], k); return st }
  const pasaA = (g, A, B, k, c) => pon(g, B.T, mix(A.x0, B.x0, k), mix(A.base, B.base, k), entre(A.st, B.st, k), { c })

  // la frase no se mueve ni un píxel; su última palabra pega tres saltos y ya no entra entera en un renglón
  esc('clavada', { pal: 'tiza', hold: 3.6, que: 'Escalón: la frase queda chica y clavada arriba; su última palabra salta de tamaño en tres cortes hasta tocar los bordes', a: 'y lo atiende', b: '#cualquiera', c: '#cual|#quie|#ra' }, (g, t, p) => {
    const n = [1.1, 1.5, 1.9].filter(q => ya(t, q)).length; tintas(g, 1.9)
    escalon(g, 65, 280, p.a, { a: 'i', arriba: true, s2: 124, tt: [0, 0.12, 0.24] }); if (!ya(t, 0.45)) return
    if (n < 3) return escalon(g, 65, 415, n ? p.b : sinMarcas(p.b), { a: 'i', arriba: true, s: [124, 165, 260][n], s2: 124, an: n > 1 ? 950 : 800, seca: true, tt: [0] })
    escalon(g, 40, 440, p.c, { a: 'i', arriba: true, s: 460, an: 1000, justo: true, alto: 1440, seca: true, tt: [0, 0, 0] })
  })

  // la chica vive en el hueco que dejan los dos renglones de la enorme; de un corte se dan vuelta
  esc('nido', { pal: 'vino', hold: 3.8, que: 'Escalón: una palabra chica está metida en el hueco de una enorme; de un corte se dan vuelta los tamaños', a: ['#segui|#dores', '~clientes'], b: ['#clien|#tes', '~seguidores'] }, (g, t, p) => {
    const v = tintas(g, 1.8), [G, c] = v ? p.b : p.a, r = sitios(g, 65, 940, G, { a: 'i', s: 560, an: 950, justo: true, voces: { fuerte: { an: 80 } }, aire: 136 })
    r.forEach(q => pasaA(g, q, q, 1)); const q = r[r.length - 1], { T } = renglones(c)[0][0], st = ajusta(T, est('bajito', { s: 124, w: 330 }), 480)
    if (v || ya(t, 0.5)) pon(g, T, 1012 - largoT(T, st), q.base - q.st.s * 0.56 - st.s * 0.34, st)
  })

  // cada renglón llega del tamaño del anterior y enseguida se queda en la mitad, más abajo y más a la derecha
  esc('mengua', { pal: 'bermellon', hold: 4.8, que: 'Escalón: cada renglón mide la mitad del anterior y cae más lejos; el último, «vos», queda en la otra punta', a: 'cobran|tu setter,|tu closer|y al final, vos' }, (g, t, p) => {
    const L = p.a.split('|').map(sinMarcas), n = L.length; let ant = null
    L.forEach((T, i) => { const st = ajusta(T, est('apurada', { s: max(62, 430 * 0.52 ** i), w: i ? 640 : 880, an: i ? 88 : 75 }), 950), t0 = 0.8 * i, k = i ? va(t, t0 + 0.24, 0.32) : 1, q = ant ? entre(ajusta(T, { ...st, s: ant }, 950), st, k) : st, u = i / max(1, n - 1)
      if (ya(t, t0)) pon(g, T, mix(65, 1015 - largoT(T, q), u), 290 + 1150 * u ** 0.82 + st.s * 0.74 * (1 - u), q); ant = st.s })
  })

  // la palabra está lejos y entera; después se viene encima, y la última letra ya no entra
  esc('perspectiva', { pal: 'tiza', hold: 3.4, que: 'Verbo: las letras de «lunes» se vienen encima, cada una más grande que la anterior, y la última no entra en el cuadro', a: 'se te viene|el', b: 'lunes' }, (g, t, p) => {
    escalon(g, 65, 290, p.a, { a: 'i', arriba: true, s2: 170, sg: 'borde', tt: [0, 0.1, 0.22, 0.4] }); const n = [...p.b].length
    const st = est('fuerte', { s: 100, an: 75 }), f = i => 2 * 6.6 ** (i / max(1, n - 1)), an = [...p.b].map((c, i) => f(i) * largoT(c, st)), z = 1015 / (suma(an) - 0.36 * an[n - 1]) // de la última queda afuera un tercio, sea cual sea la palabra
    if (ya(t, 0.55)) sangra(g, () => letras(g, p.b, 65, 1130, st, i => { const s = mix(1.7, z * f(i), va(t, 1.25 + 0.05 * (n - 1 - i), 0.55)); return { s, dy: 0.27 * s } }, { a: 'i' }))
  })

  // la gigante cruza el cuadro sin apuro; la chiquita le cae encima y la frena en seco
  esc('parafina', { pal: 'pino', hold: 4, que: 'Escalón: una palabra gigante y finita cruza el cuadro; una chiquita y gruesa le cae encima y la frena', a: '~viral', b: '#¿y?' }, (g, t, p) => {
    const T0 = 1.7, T = sinMarcas(p.a), V = sinMarcas(p.b), st = { ...ajusta(T, est('bajito', { s: 620, w: 230 }), 960), sy: 1.7 }, L = [...T], n = L.length, w = largoT(T, st), hunde = 40 * pr(t, T0, 0.1), base = 1440 + hunde, x = 60 + 520 * (1 - cl(t / T0))
    sangra(g, () => pon(g, T, x, base, st)); const q = ajusta(V, est('fuerte', { s: 200, ls: 0.02 }), 430), m = i => 60 + largoT(L.slice(0, max(1, i)).join(''), st), k = pr(t, T0 - 0.26, 0.26, 'in2')
    const wq = largoT(V, q), X = (n > 3 ? (m(n - 3) + m(n - 1)) / 2 : 60 + w / 2) - wq / 2, col = u => max(0, floor((u - 60) / (0.02 * st.s)) + 15), piso = max(0.5, ...perfil(T, st).up.slice(col(X + 6), col(X + wq - 6))) // apoya en lo más alto que tenga debajo
    if (k > 0) pon(g, V, X, mix(-60, 1440 - st.s * st.sy * piso - max(0, perfil(V, q).bot) * q.s, k) + hunde, q)
  })

  // tres cosas del mismo tamaño hasta que cada una toma el tamaño de lo que cuesta
  esc('valores', { pal: 'manteca', hold: 4.6, que: 'Escalón: tres costos escritos iguales toman el tamaño de lo que cuestan; el más chico es el que todos miran', a: 'lo que te cuesta|un setter', b: 'sueldo|comisión|tu tiempo', c: '~sueldo|comisión|#tu|#tiempo' }, (g, t, p) => {
    escalon(g, 65, 290, p.a, { a: 'i', arriba: true, s2: 112, sg: 'borde', tt: [0, 0, 0, 0, 0, 0] })
    const A = sitios(g, 65, 640, p.b, { a: 'i', arriba: true, s2: 196, an: 950, sg: 'borde' }), B = sitios(g, 65, 640, p.c, { a: 'i', arriba: true, s: 330, an: 950, sg: 'borde', aire: 28, tam: { 0: 80, 1: 124, 2: 520, 3: 400 } })
    const T = [0.4, 0.75, 1.15, 1.15]; B.forEach((b, i) => ya(t, T[i] ?? 1.15) && pasaA(g, A[i] || b, b, va(t, i > 2 ? 1.97 : 2.05, i > 2 ? 0.4 : 0.45))) // la última baja antes, para no rozar a la que crece
  })

  // la etiqueta no cambia nunca; el número gana cuerpo con cada cifra
  esc('cuenta', { pal: 'tiza', hold: 3.8, que: 'Escalón: el número gana cuerpo con cada cifra que se suma y «sin leer», que no cambia, termina siendo una miguita', a: ['3', '30', '300'], b: 'sin leer' }, (g, t, p) => {
    const C = [[120, 170], [560, 560], [950, 1160]], T = [0, 1.05, 2], i = p.a.reduce((m, _, j) => ya(t, T[j] ?? 2 + (j - 2) * 0.9) ? j : m, 0), c = C[min(i, 2)], d = C[max(0, i - 1)], k = i ? imprenta(t, T[i] ?? 0, 0.24) : 1, h = mix(d[1], c[1], k)
    escalon(g, 65, 1450, p.b, { a: 'i', s2: 116, tt: [0, 0] }); fila(g, p.a[i], 65, 65 + mix(d[0], c[0], k), 1380 - h, h)
  })

  // la palabra crece hasta que solo entran sus letras del medio, y lo que queda es otra palabra
  esc('zoom', { pal: 'manteca', hold: 4, que: 'Verbo: «desconectado» crece hasta que solo entran sus letras del medio, y lo que queda en el cuadro es «conecta»', a: 'tenés|todo', b: 'desconectado', c: 'conecta' }, (g, t, p) => {
    const st = est('fuerte', { an: 75 }), M = p.b.toLocaleUpperCase('es'), m = p.c.toLocaleUpperCase('es'), i = M.indexOf(m), W = largoT(M, st), f0 = i < 0 ? 0 : largoT(M.slice(0, i), st) / W, f1 = i < 0 ? 1 : largoT(M.slice(0, i) + m, st) / W
    const k = va(t, 1.5, 0.7), w = mix(950, 1024 / (f1 - f0), k), x = mix(65, 26 - f0 * w, k), h = mix(300, 1560, k), y = mix(960, 940, k) - h / 2
    if (k < 1) escalon(g, 65, y - 270 - 260 * k, p.a, { a: 'i', s2: 210, sg: 'borde', tt: [0, 0.16] })
    if (ya(t, 0.4)) g.recorta(q => q.rect(mix(-90, 22, k), 0, mix(1260, 1034, k), 1920), () => fila(g, p.b, x, x + w, y, h)) // al terminar, el recorte se lleva la orilla de las letras vecinas
  })

  // «no» tapa todo; al achicarse hasta su renglón deja ver lo que había debajo
  esc('arrancano', { pal: 'bermellon', hold: 4.2, que: 'Escalón: «no» ocupa todo; se achica de un golpe hasta su lugar en el renglón y se descubre la frase que tapaba', a: '#no es que|el lead sea|malo, es que|llegaste|#tarde' }, (g, t, p) => {
    const B = sitios(g, 65, 320, p.a, { a: 'i', arriba: true, s: 400, s2: 178, an: 950, sg: 'borde', aire: 26, tam: { 0: 178, 2: 164 } }), [n, ...R] = B, k = imprenta(t, 1.05, 0.42), h = 0.729 * n.st.s, c = [mix(40, n.x0, k), mix(40, n.base - h, k), mix(1040, n.x1, k), mix(1880, n.base, k)]
    if (k > 0) R.forEach(q => pon(g, q.T, q.x0, q.base, q.st)); if (k < 1) g.rect(c[0] - 40, c[1] - 40, c[2] - c[0] + 80, c[3] - c[1] + 80, 0, g.P.bg); fila(g, n.T, c[0], c[2], c[1], c[3] - c[1])
  })

  // la letra mide siempre lo mismo: el vacío la empuja, y cada palabra empuja a la de abajo
  esc('vacio', { pal: 'tiza', hold: 4, que: 'Escalón: la letra no cambia de tamaño; crece el vacío de arriba, que la empuja hasta arrinconarla abajo a la derecha', a: '#nadie|#te|#avisó' }, (g, t, p) => {
    const F = sitios(g, 1030, 1590, p.a, { a: 'd', s: 250, an: 950, sg: [1, 1, 1] }), alto = F[F.length - 1].y1 - 1590, n = F.length; let ant = null
    F.forEach((q, i) => { const fin = q.base - alto, de = 470 + i * (900 / max(1, n - 1)), k = va(t, 1.3, 0.8), y = ant ? max(de, ant.y + fin - ant.fin) : mix(de, fin, k), u = cl((y - de) / (fin - de)); ant = { y, fin }; if (ya(t, [0, 0.35, 0.55][i] ?? 0.55)) pon(g, q.T, mix(65, q.x0, u), y, q.st) })
  })

  // de corrido dice una cosa; cuando las chicas se achican hasta desaparecer, las grandes solas dicen otra
  esc('alternas', { pal: 'vino', hold: 4.8, que: 'Escalón: chica, grande, chica, grande; al borrarse las chicas, las grandes crecen y se lee otra frase', a: 'si|#atendés|vos, no|#vendés|en paz', b: '#atendés|#vendés' }, (g, t, p) => {
    // las grandes se quedan con el alto que dejan las chicas: el bloque mide casi lo mismo antes y después
    const A = sitios(g, 65, 900, p.a, { a: 'i', s: 270, s2: 190, an: 950, sg: [0, 0.35, 0, 1, 0.1], aire: 30, voces: { fuerte: { an: 85 } } }), B = sitios(g, 65, 900, p.b, { a: 'i', s: 480, an: 950, justo: true, voces: { fuerte: { an: 75 } } }).map(q => ({ ...q, base: 900 + (q.base - 900) * 1.9, st: { ...q.st, sy: 1.9 } })), T = [0, 0.16, 0.5, 0.66, 0.85, 1.25, 1.38], k = va(t, 2.7, 0.45); let j = 0
    A.forEach((q, i) => { const b = q.v === '#' && B[j++]; if (!ya(t, T[i] ?? 1.38 + 0.15 * (i - 6))) return; if (b) return pasaA(g, q, b, k); const s = 1 - va(t, 2.62, 0.25); if (s > 0.02) pon(g, q.T, 65 + (q.x0 - 65) * s, q.base - q.st.s * 0.35 * (1 - s), { ...q.st, s: q.st.s * s }) })
  })

  // «setter» es un hilo en el margen; se ensancha en dos empujones y saca la frase del cuadro
  esc('costado', { pal: 'tiza', hold: 4, que: 'Escalón: una palabra acostada en un hilo al margen se ensancha hasta ocupar el cuadro y saca la frase por la derecha', a: 'primero|el|#proceso', b: 'setter' }, (g, t, p) => {
    const h = mix(mix(26, 190, va(t, 1.35, 0.3)), 1000, imprenta(t, 2.1, 0.45))
    if (h < 990) sangra(g, () => escalon(g, 65 + h + 30, 900, p.a, { a: 'i', s: 300, s2: 190, an: 790, sg: 'borde', tt: [0, 0.3, 0.5] })); acostado(g, () => fila(g, p.b, 40, 1880, 40, h))
  })

  // crece solo la primera letra de cada renglón: la lista estaba ordenada por otra palabra
  esc('iniciales', { pal: 'pino', hold: 5, que: 'Escalón: crece solo la primera letra de cada renglón, de arriba abajo, y en la columna se lee «foco»', a: 'Filtrás|Ordenás|Contestás|Ofrecés' }, (g, t, p) => {
    const L = p.a.split('|').map(sinMarcas); let b = 290
    L.forEach((T, i) => { const k = va(t, 1.7 + 0.32 * i, 0.36), st = est('paso', { s: 150 }); b += mix(165, 292, k); if (ya(t, 0.28 * i)) letras(g, T, 65, b - st.s * 0.35, st, j => j ? { s: mix(1, 0.8, k), w: mix(450, 340, k), aire: 0 } : { s: mix(1, 2.45, k), w: mix(450, 890, k), an: mix(100, 112, k), aire: 0.1 * k }, { a: 'i' }) })
  })

  // cada renglón arranca cerca y retrocede hasta su lugar, más arriba, más chico y más fino
  esc('aleja', { pal: 'tiza', hold: 4.8, que: 'Escalón: los renglones suben hacia la esquina, cada uno más chico y más fino que el anterior: la respuesta se va alejando', a: 'te|escribo|hoy|o mañana|o algún día' }, (g, t, p) => {
    const L = p.a.split('|').map(sinMarcas), n = L.length, sts = L.map((T, i) => ajusta(T, est('paso', { s: [330, 290, 190, 120, 72][i] ?? 72, w: [880, 880, 640, 430, 260][i] ?? 260, an: i < 2 ? 100 : 95 }), 950)); let y = 1500; const T = [0, 0.14, 0.85, 1.6, 2.5]
    const Y = sts.map((st, i) => i > 1 ? 0 : 1500 - (i ? 0 : sts[1].s * 0.86)), piso = Y[0] - sts[0].s * 0.86
    L.forEach((s, i) => { if (!ya(t, T[i] ?? 2.5 + 0.8 * (i - 4))) return; const u = max(0, (i - 1) / max(1, n - 2)), st = sts[i], x = i < 2 ? 65 : max(65, 1015 - largoT(s, st) - (1 - u) * 420), b = i < 2 ? Y[i] : mix(piso + 50, 340, u), k = i < 2 ? 1 : va(t, T[i] + 0.18, i === n - 1 ? 1.1 : 0.45); y = b
      const de = i < 2 ? st : ajusta(s, { ...st, s: st.s * 1.5, w: 700 }, 950), q = entre(de, st, k); pon(g, s, mix(min(x, 1015 - largoT(s, de)), x, k), b, q) })
  })

  // la misma frase con los tamaños al revés: primero parece que el lead no contestó
  esc('pesos', { pal: 'manteca', hold: 4.2, que: 'Escalón: la misma frase con los tamaños al revés; primero grita «contestó» y después grita «nadie», y cambia la culpa', a: 'no|#contestó|nadie', b: 'no|contestó|#nadie' }, (g, t, p) => {
    const T0 = 1.8; tintas(g, T0 + 0.12); const o = { a: 'i', an: 950, sg: 'borde', aire: 34 }, A = sitios(g, 65, 1050, p.a, { ...o, s: 330, tam: { 0: 560, 2: 110 } }), B = sitios(g, 65, 1050, p.b, { ...o, s: 560, tam: { 0: 124, 1: 160 }, voces: { fuerte: { an: 75 } } }).map((q, i, l) => i === l.length - 1 ? { ...q, base: q.base + 200, st: { ...q.st, sy: 1.7 } } : { ...q, base: q.base - 90 })
    B.forEach((b, i) => ya(t, [0, 0.18, 0.6][i] ?? 0.6) && pasaA(g, A[i] || b, b, va(t, T0, 0.36)))
  })

  // la fila mide siempre lo mismo, como un fuelle: lo que se abre la nombrada es lo que se cierran las otras
  capa('respira', { hold: 4.4, que: 'Escalón: tres palabras en una fila de ancho fijo; la que se nombra se abre con el ancho exacto que las otras dos pierden', a: 'cupo|precio|fecha' }, (g, t, p) => {
    const L = p.a.split('|').map(sinMarcas), n = L.length, on = L.map((_, j) => va(t, 0.7 + j * 1.15, 0.34) * (j < n - 1 ? 1 - va(t, 1.85 + j * 1.15, 0.34) : 1)), S = n + 1.6 * suma(on), sep = 34, libre = 950 - sep * (n - 1); let x = 65
    L.forEach((T, i) => { const w = libre * (1 + 1.6 * on[i]) / S; fila(g, T, x, x + w, 1135, 290, { w: mix(620, 900, on[i]) }); x += w + sep })
  })

  // una lupa de verdad: no agranda palabras, agranda lo que tiene debajo, letra por letra, y se detiene en lo que importa
  capa('lupa', { hold: 4.6, que: 'Escalón: una lupa recorre tres renglones chicos letra por letra, hincha lo que tiene debajo y se detiene al final', a: 'el lead escribió,|preguntó, esperó|y se fue' }, (g, t, p) => {
    const L = p.a.split('|').map(sinMarcas), fina = est('paso', { s: 1, w: 500 }), avance = (ch, st) => largoT(ch, st) + st.ls * st.s; let u = 0
    const F = L.map(s => { const l = [...s].map(ch => { const a = avance(ch, fina), r = { ch, u: u + a / 2 }; u += a; return r }); u += 0.5; return l }), fin = u - 0.5 - largoT(L[L.length - 1].split(' ').pop(), fina) / 2
    const foco = mix(-2.6, fin, bz(0.3, 0.2, 0.62, 1)(cl((t - 0.25) / 3.1))), z = min(96, 945 / (max(...L.map(s => largoT(s, fina))) + 3.7)), voz = q => { const d = (q.u - foco) / 1.55; return entre(fina, est('fuerte', { s: 2.35, an: 95 }), Math.exp(-d * d)) }
    let y = 0, ant = 0; const R = F.map(l => { const st = l.map(voz), S = max(...st.map(v => v.s)); y += (0.74 * S + 0.2 + 0.2 * ant) * z; ant = S; return { l, st, y, w: suma(l.map((q, i) => avance(q.ch, st[i]))) } }), y0 = 1300 - y / 2
    R.forEach(r => { let x = 540 - r.w * z / 2; r.l.forEach((q, i) => { const st = { ...r.st[i], s: r.st[i].s * z }; if (q.ch !== ' ') pon(g, q.ch, x, y0 + r.y, st); x += avance(q.ch, st) }) })
  })

  // no entra en el cuadro: sube en tres empujones y se apoya en el pecho, siempre cortada por el borde de abajo
  capa('cabeza', { hold: 3.4, que: 'Escalón: una palabra enorme entra por abajo y sube en tres empujones hasta el pecho, cortada por el borde del cuadro', a: 'presión' }, (g, t, p) => {
    const y = 1960 - 330 * va(t, 0.1, 0.35) - 200 * va(t, 0.85, 0.35) - 310 * va(t, 1.6, 0.4); sangra(g, () => fila(g, p.a, 40, 1040, y, 1200))
  })

  // la palabra crece y la franja no tiene más remedio que abrirse con ella
  esc('llena', { pal: 'plano', sobre: true, hold: 4.2, que: 'Banda: una franja fina con una palabra diminuta; la palabra crece y obliga a la franja a abrirse hasta ocupar toda la base', a: 'un detalle:', b: '#el_tono' }, (g, t, p) => {
    const k = 0.22 * va(t, 1.35, 0.3) + 0.78 * va(t, 2, 0.45), abre = pr(t, 0.05, 0.35, 'out'), T = sinMarcas(p.b), B = ajusta(T, est('fuerte', { s: 420 }), 950), st = entre(est('paso', { s: 76 }), B, k), arriba = mix(1200, 1090, k), y = arriba + 118, b = y + 26 + st.s * 0.78, abajo = mix(b + 34, 1920, cl((k - 0.22) / 0.78))
    cinta(g, mix(1290, arriba, abre), mix(1290, abajo, abre), 'vino-n', () => { escalon(g, 65, y - 24, p.a, { a: 'i', s2: 92, tt: [0.2, 0.32] }); if (ya(t, 0.6)) pon(g, T, 65, b, st) })
  })

  // por cada escalón que sube el de arriba, el de abajo sube dos; al final no queda lugar
  esc('tarifa', { pal: 'vino', hold: 4.4, que: 'Prensa: cada vez que «vendés» sube un escalón, «pagás» sube dos, hasta que al primero no le queda lugar', a: 'vendés', b: 'pagás' }, (g, t, p) => {
    const T = [0.9, 1.5, 2.1, 2.8], V = [260, 390, 520, 650, 44], P = [260, 520, 780, 1040, 1788]; let v = V[0], q = P[0]; T.forEach((s, i) => { v = mix(v, V[i + 1], imprenta(t, s, 0.28)); q = mix(q, P[i + 1], imprenta(t, s + (i < 3 ? 0.1 : 0), 0.28)) })
    fila(g, p.a, 40, 1040, 1880 - q - 8 - v, v); fila(g, p.b, 40, 1040, 1880 - q, q)
  })
}
