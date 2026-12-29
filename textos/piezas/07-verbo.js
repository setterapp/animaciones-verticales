// 07 · La palabra que actúa: una palabra sola y enorme que se lee quieta, cumple lo que dice con todas sus letras y se queda así
{ const { pieza, familia, escalon, letras, cajaDe, perfil, pon, largoT, acostado, sangra, enCapa, bz, ya, pr, mix, cl, rnd } = V9, { sin, abs, max, min, floor, exp, sqrt, PI } = Math
  familia('verbo', 'La palabra que actúa', 'Una palabra sola y enorme que hace lo que dice, con todas sus letras')

  const CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CRECE(cl((t - t0) / d))
  // la frase chica, ya puesta en el fotograma 0 (o en `t0`)
  const chica = (g, s, x, y, s2 = 150, o = {}) => escalon(g, x, y, s, { a: 'i', s2, an: 950, sg: o.a === 'd' ? [1] : 'borde', tt: Array(12).fill(o.t0 ?? 0), ...o })
  // la palabra entra por corte en `te`, suelta el grosor y después cada letra hace lo que diga fn(i, n, letra, caja)
  const actua = (g, s, x, y, o, fn) => {
    const c = cajaDe(s, x, y, o), te = o.te ?? 0.28, k = pr(g.t, te + 0.05, 0.16, 'expo'); if (!ya(g.t, te)) return c
    return letras(g, c.T, x, y, { ...c.st, ...o.st }, (i, n, ch) => { const v = fn(i, n, ch, c) || {}, w = v.w ?? c.st.w, an = v.an ?? c.st.an; return k < 1 ? { ...v, w: mix(min(w, 480), w, k), an: mix(min(an, 95), an, k) } : v }, o)
  }
  // 'de|cero' en dos pisos de la misma letra: [{ s renglón, m letras que hay antes }] y el cuerpo que deja entrar a los dos
  const pisos = (s, o) => { let m = 0; const L = String(s).split('|').map(s => { const r = { s, m }; m += [...s].length; return r }); return [L, L.map(l => cajaDe(l.s, 0, 0, o).st).sort((a, b) => largoT('o', a) - largoT('o', b))[0]] }
  // dónde cae cada letra de la palabra quieta
  const sitios = (g, c, x, y, o = {}) => letras(g, c.T, x, y, c.st, () => ({ o: 0 }), o).letras
  // alto de la tinta de una letra y cuánto sube su centro sobre la línea de base
  const tinta = (ch, st) => { const p = perfil(ch, st); return p.top < -8 ? { h: 0.2 * st.s, c: 0 } : { h: (p.top + p.bot) * st.s, c: (p.top - p.bot) / 2 * st.s } }
  // una letra puesta por el centro de su tinta; con `borde` lleva un filo del color del fondo y se distingue de las que pisa
  const letra = (g, ch, x, y, st, o = {}) => { const w = largoT(ch, st), b = tinta(ch, st).c; g.en(x, y, { r: o.r || 1e-9, sx: o.sx ?? 1, sy: o.sy ?? 1 }, () => { if (o.borde) pon(g, ch, -w / 2, b, st, { c: g.P.bg, tr: o.borde }); pon(g, ch, -w / 2, b, st) }) }
  const verbo = (n, def, fn) => pieza('t-verbo-' + n, 'verbo', def, fn)
  // sobre el plano: sombra ancha y baja, que en la remera no se ve y en un fondo claro sostiene la letra blanca
  const pecho = (n, def, fn) => verbo(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })

  // el renglón ya está cerrado de margen a margen; la última choca contra el borde y las demás se angostan para hacerle lugar
  verbo('tarde', { pal: 'pino', hold: 3.4, que: 'El renglón ya se cerró sin la última letra; llega, choca y todas se aprietan para dejarla entrar', a: 'contestó', b: 'tarde' }, (g, t, p) => {
    chica(g, p.a, 65, 400, 190)
    actua(g, p.b, 65, 1240, { a: 'i', s: 520, an: 950, te: 0 }, (i, n, ch, c) => {
      const k = va(t, 1.2 + (n - 2 - i) * 0.035, 0.42), solas = { ...c.st, an: 125 }, sx = 950 / largoT([...c.T].slice(0, -1).join(''), solas)
      return i < n - 1 ? { an: mix(125, c.st.an, k), sx: mix(sx, 1, k) } : { o: ya(t, 0.98) ? 1 : 0, dx: 0.9 * (1 - pr(t, 0.98, 0.24, 'in')) }
    })
  })

  // las demás se corren para hacerle lugar y el lugar se queda vacío
  pecho('falto', { hold: 3.4, que: 'Falta una letra del medio: las demás se corren para guardarle el lugar y el hueco se queda abierto', a: 'hoy', b: 'faltó' }, (g, t, p) => {
    chica(g, p.a, 80, 1130, 120)
    actua(g, p.b, 540, 1345, { s: 380, an: 760, te: 0.15 }, (i, n) => i === n >> 1 ? { o: ya(t, 1.05) ? 0 : 1, aire: 0.52 * va(t, 1.4, 0.5) } : {})
  })

  // el aire es siempre el mismo y cambia de lugar: la palabra no se alarga ni se acorta mientras espera
  verbo('espera', { pal: 'tiza', hold: 4.4, que: 'La palabra va a lo alto del cuadro y el aire la recorre por dentro, de punta a punta, y vuelve', a: 'el lead', b: 'esperando' }, (g, t, p) => acostado(g, () => {
    chica(g, p.a, 170, 200, 200, { an: 1350 }); const u = t - 0.9, q = u < 1.35 ? pr(u, 0, 1.35, 'sua') : 1 - pr(u, 1.45, 1.35, 'sua'), f = va(u, 0, 0.3) * (1 - va(u, 2.6, 0.35))
    actua(g, p.b, 170, 745, { a: 'i', s: 620, an: 1350, te: 0, st: { sy: 1.9 } }, (i, n) => { const e = j => exp(-((j - q * (n - 2)) ** 2) / 0.4); let s = 0; for (let j = 0; j < n - 1; j++) s += e(j); return { aire: i < n - 1 ? 0.72 * f * e(i) / s : 0 } })
  }))

  pecho('tono', { hold: 3, que: 'Se cortan las vocales de «tono» y nadie tapa los huecos: quedan las consonantes', a: 'sin tu', b: 'tono' }, (g, t, p) => {
    chica(g, p.a, 80, 1120, 120); const vo = /[aeiouáéíóúü]/i
    actua(g, p.b, 70, 1335, { a: 'i', s: 360, an: 930, te: 0.3, fija: true }, (i, n, ch, c) => ({ o: vo.test(ch) && ya(t, 1.15 + [...c.T].slice(0, i).filter(q => vo.test(q)).length * 0.3) ? 0 : 1 }))
  })

  // dos pisos que caen juntos y vuelven a subir de a una, en orden
  verbo('decero', { pal: 'manteca', hold: 4.2, que: 'Las letras de «de cero» caen al piso del cuadro y se vuelven a armar en orden, idénticas', a: 'y arrancás', b: 'de|cero' }, (g, t, p) => {
    chica(g, p.a, 65, 350, 190); const [L, z] = pisos(p.b, { s: 520, an: 950 }), N = L[L.length - 1].m + [...L[L.length - 1].s].length
    L.forEach((l, f) => { const y = 710 + f * 410, Q = sitios(g, { T: l.s, st: z }, 65, y, { a: 'i' }); if (ya(t, 0.2 + f * 0.14)) letras(g, l.s, 65, y, z, i => {
      const j = l.m + i, h = 1700 - y - z.s * 0.35, a = pr(t, 1.15 + rnd(j, 3) * 0.09, 0.2 + 0.13 * sqrt(h / 400), 'in2'), b = pr(t, 2.05 + j * 0.13, 0.3, 'io5'), k = a * (1 - b), sitio = (j * 5 + 2) % N, lugar = mix(190, 890, sitio / (N - 1))
      return { dy: k * (h / z.s - (sitio % 2 ? 0.44 : 0)), r: k * (rnd(j, 5) - 0.5) * 3.4, dx: k * (lugar - Q[i].cx) / z.s, py: 0.27 } }, { a: 'i', fija: true }) })
  })

  // se hunde detrás de su propia línea de base, sin apuro
  verbo('visto', { pal: 'vino', hold: 3.8, que: '«visto» baja despacio detrás de su propia línea hasta que asoman solo los topes', a: 'otro lead en', b: 'visto' }, (g, t, p) => {
    const o = { a: 'i', s: 520, an: 950, te: 0.35, st: { sy: 1.3 } }, c = cajaDe(p.b, 65, 1280, o); chica(g, p.a, 65, 830, 158)
    g.recorta(q => q.rect(-100, 0, 1300, c.base + 6), () => actua(g, p.b, 65, 1280, o, () => ({ dy: 0.58 * pr(t, 1.25, 1.4, 'sua') })))
  })

  // va, vuelve, va otra vez cada vez menos, y se queda a mitad de camino
  verbo('dudo', { pal: 'tiza', hold: 4.2, que: 'Todas las letras se inclinan a un lado, al otro y otra vez, cada vez menos, y quedan a medio inclinar', a: 'casi, pero', b: 'dudó' }, (g, t, p) => {
    chica(g, p.a, 1015, 1340, 180, { a: 'd' })
    actua(g, p.b, 540, 760, { s: 640, an: 790, te: 0.3, st: { sy: 1.45 } }, i => { const u = t - 1.15 - i * 0.045; let r = 0; [[0, -0.27], [0.55, 0.22], [1.05, -0.18], [1.5, -0.11]].forEach(([q, v]) => { r = mix(r, v, pr(u, q, 0.42, 'sua')) }); return { r, py: 0, aire: 0.24 * abs(r) } })
  })

  // cada una llega después que la de al lado y la pisa
  verbo('lunes', { pal: 'bermellon', hold: 3.6, que: 'Las letras de «lunes» se corren y se apilan unas sobre otras contra el borde derecho', a: 'chats|del', b: 'lunes' }, (g, t, p) => {
    chica(g, p.a, 65, 420, 200); const sy = 1.45, o = { a: 'i', s: 560, an: 950, te: 0.3, st: { sy } }; if (t < 1.2) return actua(g, p.b, 65, 1200, o, () => ({}))
    const c = cajaDe(p.b, 65, 1200, o), S = sitios(g, c, 65, 1200, o), L = [...c.T], n = L.length
    for (let j = 0; j < n; j++) { const i = n - 1 - j, k = va(t, 1.2 + j * 0.1, 0.42); letra(g, L[i], mix(S[i].cx, 1010 - largoT(L[n - 1], c.st) / 2 - 270 * j / (n - 1), k), mix(c.base - tinta(L[i], c.st).c * sy, 1190 - (j ? 40 + 70 * rnd(i, 7) : 0), k), c.st, { sy, r: k * (j % 2 ? 1 : -1) * (0.06 + 0.16 * rnd(i, 4)), borde: k > 0.1 ? 20 : 0 }) }
  })

  // se va quedando sin aire: pierde alto y gana ancho
  verbo('agotado', { pal: 'tiza', hold: 3.8, que: '«agotado» se desinfla hacia los costados hasta quedar hecha una raya sobre el piso', a: 'vos,|el viernes', b: 'agotado' }, (g, t, p) => {
    chica(g, p.a, 1015, 430, 190, { a: 'd' }); const o = { s: 420, an: 790, te: 0.35 }, c = cajaDe(p.b, 540, 0, o), W = 950 / largoT(c.T, { ...c.st, an: 125 }), y = 1430 - c.st.s * 0.35
    actua(g, p.b, 540, y, o, (i, n) => { const k = va(t, 1.25 + abs(i - (n - 1) / 2) * 0.03, 1.15); return { sy: mix(2.3, 0.12, k), sx: mix(1, W, k), an: mix(c.st.an, 125, k) } })
  })

  // entran angostas a toda velocidad; cada una frena más tarde que la anterior y se ensancha al parar
  verbo('frena', { pal: 'manteca', hold: 3.8, que: 'Las letras de «frená» entran a toda velocidad, angostas; cada una frena después y se ensancha al detenerse', a: 'antes de|sumar gente,', b: 'fre|ná' }, (g, t, p) => {
    chica(g, p.a, 65, 420, 160); const [L, z] = pisos(p.b, { s: 520, an: 950 })
    L.forEach((l, f) => letras(g, l.s, 65, 900 + f * 440, z, i => { const j = l.m + i, u = t - (0.55 + j * 0.2 + j * j * 0.012), k = pr(u, 0, 0.3, 'out5'), e = pr(u, 0.12, 0.22, 'expo'); return { o: u > 0 ? 1 : 0, dx: 2.6 * (1 - k), an: mix(75, z.an, e), w: mix(620, z.w, e), r: -0.2 * sin(PI * pr(u, 0.05, 0.36, 'out2')), py: 0 } }, { a: 'i', fija: true }))
  })

  // cada letra salta de tamaño después de la anterior; la última no entra en el cuadro
  verbo('crece', { pal: 'tiza', hold: 3.8, que: 'Cada letra de «crece» salta de tamaño después de la anterior y la última se sale por arriba', a: 'y el sueldo|también', b: 'crece' }, (g, t, p) => {
    chica(g, p.a, 65, 1290, 190); const st = { ...cajaDe(p.b, 0, 0, { s: 170, an: 9e3 }).st, an: 75 }, L = [...p.b], n = L.length, e = L.map((ch, i) => 1.62 ** i), T = 960 / e.reduce((a, v, i) => a + v * largoT(L[i], st), 0)
    if (ya(t, 0.35)) sangra(g, () => letras(g, p.b, 60, 1010 - st.s * 0.35, st, i => { const k = va(t, 1.1 + i * 0.2, 0.32); return { s: mix(1, e[i] * T, k), an: mix(110, 75, k), sy: mix(1, 1 + 1.35 * i / (n - 1), k) } }, { a: 'i' }))
  })

  // el peso es uno solo y pasa de mano: la que lo entrega queda fina y tranquila
  pecho('delega', { hold: 3.4, que: 'El peso arranca en la primera letra de «delegá» y pasa de una a otra como una posta', a: 'delegá' }, (g, t, p) => {
    const L = [...p.a], n = L.length, fina = { s: 1, w: 260, an: 82, ls: -0.02 }, st = { ...fina, s: 900 / (largoT(p.a, fina) + 0.42) }, T = i => 0.75 + i * 0.24
    letras(g, p.a, 540, 1290, st, i => { const e = (i ? va(t, T(i), 0.26) : 1) * (i < n - 1 ? 1 - va(t, T(i + 1), 0.26) : 1); return { w: mix(260, 900, e), an: mix(82, 125, e), s: mix(1, 1.2, e) } })
  })

  // se abre por la mitad y no lo llena nadie
  verbo('escucha', { pal: 'vino', hold: 4, que: '«escuchá» se abre por la mitad y deja un silencio enorme en el medio, que queda abierto', a: 'primero', b: 'escu|chá' }, (g, t, p) => {
    chica(g, p.a, 65, 340, 170); const [L, z] = pisos(p.b, { s: 520, an: 950 }), k = pr(t, 1.3, 0.75, 'io5')
    L.forEach((l, f) => { if (ya(t, 0.3 + f * 0.16)) letras(g, l.s, 65, mix(720 + f * 405, 610 + f * 780, k), z, null, { a: 'i' }) })
  })

  // las más angostas se afinan, se cuelan y quedan en el piso, cada una debajo de su lugar: la palabra se sigue leyendo en dos alturas
  verbo('filtra', { pal: 'bermellon', hold: 3.8, que: 'Unas letras de «filtrá» se afinan, se cuelan y caen al piso, cada una debajo de su hueco; las otras engordan y quedan arriba', a: 'filtrá' }, (g, t, p) => {
    const o = { a: 'i', s: 620, an: 950, te: 0, fija: true, st: { sy: 1.5 } }, c = cajaDe(p.a, 65, 640, o), L = [...c.T], caen = L.map((ch, i) => i).sort((a, b) => largoT(L[a], c.st) - largoT(L[b], c.st)).slice(0, L.length >> 1).sort((a, b) => a - b), piso = (1545 - c.base) / c.st.s
    actua(g, p.a, 65, 640, o, i => { const j = caen.indexOf(i), k = va(t, 0.95, 0.4); return j < 0 ? { w: mix(600, 900, k) } : { w: mix(600, 200, k), an: mix(c.st.an, 75, k), dy: piso * pr(t, 1.45 + j * 0.18, 0.42, 'in2') } })
  })

  // cada una toma la medida de la primera
  verbo('ordena', { pal: 'tiza', hold: 4, que: 'Las letras de «ordená» tienen otro tamaño y otra altura; de izquierda a derecha toman la medida de la primera', a: 'primero|la casa', b: 'ordená' }, (g, t, p) => {
    chica(g, p.a, 65, 1330, 200, { t0: 2.35 }); const z = [1, 1.75, 0.5, 1.9, 0.62, 1.3], y = [0, 0.42, -0.62, 0.62, 0.35, -0.3]
    actua(g, p.b, 65, 760, { a: 'i', s: 520, an: 950, te: 0, st: { sy: 1.35 } }, i => { const k = i ? va(t, 0.95 + i * 0.2, 0.34) : 1; return { s: mix(z[i % 6] * 0.86, 1, k), dy: mix(y[i % 6], 0, k), r: (1 - k) * (rnd(i, 6) - 0.5) * 0.5 } })
  })

  // cuelgan una de otra; cuando se suelta la de arriba, primero ceden las de abajo
  verbo('suelta', { pal: 'pino', hold: 3.4, que: 'Las letras cuelgan en vertical como una cadena; la de arriba se suelta y la palabra baja hasta salir a medias', a: 'soltalo' }, (g, t, p) => {
    const L = [...p.a], n = L.length, u1 = { s: 1, w: 900, an: 125, ls: 0 }, st = { ...u1, s: min(520, 1640 / (L.reduce((a, ch) => a + tinta(ch, u1).h, 0) + 0.035 * (n - 1))) }; let y = 110
    sangra(g, () => L.forEach((ch, i) => { const { h } = tinta(ch, st), cy = y + h / 2, f = i / (n - 1), va1 = pr(t, 0.45, 0.5, 'sua') * (1 - pr(t, 1.55, 0.3)), s = sin((t - 0.45) * 5.4 - f * 0.9) * va1; y += h + 0.035 * st.s
      letra(g, ch, 700 + 80 * s * f ** 1.4, cy + 880 * pr(t, 1.6 + (1 - f) * 0.16, 0.42, 'in2') - 26 * sin(PI * pr(t, 2.02 + (1 - f) * 0.16, 0.2, 'lin')), st, { sx: 1.45, r: -0.05 * s * f }) }))
  })

  // se apagan salteadas y la que queda se lleva el lugar de todas
  verbo('elige', { pal: 'manteca', hold: 4, que: 'Las letras de «elegí» se apagan salteadas hasta que solo una queda gruesa y ocupa el lugar de las otras', a: 'elegí', b: 'uno' }, (g, t, p) => {
    const L = [...p.a], n = L.length, c = cajaDe(p.a, 1010, 0, { s: 520, an: 940 }), orden = [...L.keys()].slice(0, -1).sort((a, b) => (a + 1) % 2 - (b + 1) % 2 || a - b), hilo = { ...c.st, w: 200, an: 75, s: c.st.s * 0.62 }, F = min(1440, (890 -largoT(L.slice(0, -1).join(''), hilo)) / largoT(L[n - 1], { s: 1, w: 900, an: 125 })) / c.st.s
    actua(g, p.a, 1000 - 55 * va(t, 1.9, 0.55), 1460 - c.st.s * 0.35, { a: 'd', s: 520, an: 940, te: 0 }, i => { const q = va(t, 1.9, 0.55); if (i === n - 1) return { w: 900, an: mix(c.st.an, 125, q), s: mix(1, F, q) }; const k = va(t, 0.8 + orden.indexOf(i) * 0.24, 0.24); return { w: mix(c.st.w, 200, k), an: mix(c.st.an, 75, k), s: mix(1, 0.62, q) } })
    chica(g, p.b, 65, 440, 215,{ t0: 2.65 })
  })

  // cada copia sale de la de arriba con un poco menos de fuerza
  verbo('repite', { pal: 'tiza', hold: 4, que: '«repetís» se calca hacia abajo cinco veces, cada copia más fina, hasta quedarse sin fuerza', a: 'repetís' }, (g, t, p) => {
    const c = cajaDe(p.a, 65, 0, { a: 'i', s: 300, an: 950 }), N = 6, paso = min(232, c.st.s * 0.96)
    for (let i = N - 1; i >= 0; i--) { const u = t - 0.95 - (i - 1) * 0.3, k = i ? pr(u, 0, 0.28, 'io5') : 1; if (i && u <= 0) continue; const st = { ...c.st, w: mix(880, 200, i / (N - 1)) }; pon(g, c.T, 65, 440 + paso * (i - 1 + k), { ...st, sy: 0.92, sx: c.w / largoT(c.T, st) }) }
  })

  // como quien levanta la mano: cada una se para sobre su pie, la baja y queda gruesa; la última no la baja
  pecho('avisa', { hold: 3.2, que: 'Las letras de «avisá» se estiran hacia arriba de a una, como quien levanta la mano; la última se queda con la mano arriba', a: 'avisá' }, (g, t, p) => {
    const st = cajaDe(p.a, 540, 0, { s: 340, an: 900 }).st, T = i => 0.75 + i * 0.22
    letras(g, p.a, 540, 1480 - st.s * 0.35, st, (i, n) => { const k = va(t, T(i), 0.24), e = k * (i < n - 1 ? 1 - va(t, T(i + 1) + 0.05, 0.26) : 1); return { w: mix(300, 880, k), an: mix(85, st.an, k), sy: 1 + 0.55 * e } })
  })

  // se suben de a una encima de la primera, que se achata y no se queja
  verbo('carga', { pal: 'manteca', hold: 4.6, que: 'Las letras de «cargás» se suben de a una encima de la primera, que se achata con cada peso', a: 'y vos', b: 'cargás' }, (g, t, p) => {
    chica(g, p.a, 1015, 420, 190, { a: 'd' }); const o = { a: 'i', s: 560, an: 950, te: 0.3 }, y = 1440, c = cajaDe(p.b, 65, 0, o), T = i => 1.15 + (i - 1) * 0.32, L = [...c.T], n = L.length; if (t < T(1)) return actua(g, p.b, 65, y - c.st.s * 0.35, o, () => ({}))
    const S = sitios(g, c, 65, y - c.st.s * 0.35, o), peso = L.reduce((a, _, i) => a + (i ? va(t, T(i) + 0.3, 0.16) : 0), 0) / (n - 1), t0 = tinta(L[0], c.st), sy = mix(1, 0.42, peso), w0 = largoT(L[0], c.st), sx = mix(1, 480 / w0, peso), cx = 65 + w0 * sx / 2
    const z = min(1, 1040 / L.slice(1).reduce((a, ch) => a + tinta(ch, c.st).h + 8, 0)); let Y = y - t0.h * sy - 8 // z: lo que se aprietan para que la torre entre en el cuadro
    letra(g, L[0], cx, y - t0.h * sy / 2, c.st, { sx, sy })
    for (let i = 1; i < n; i++) { const q = tinta(L[i], c.st), k = pr(t, T(i), 0.34, 'io5'); letra(g, L[i], mix(S[i].cx, cx, k), mix(y - q.c, Y - q.h * z / 2, k) - 150 * sin(PI * k), c.st, { r: k * (rnd(i, 3) - 0.5) * 0.12, sx: mix(1, 1.3, k), sy: mix(1, z, k) }); if (k > 0) Y -= q.h * z + 8 }
  })
}
