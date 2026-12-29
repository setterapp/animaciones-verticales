// 12 · La misma frase, otro final: la frase ya se entendió; algo se suma, se saca o cambia de orden y hay que releerla
{ const { pieza, familia, armado, cajaDe, palabra, pon, largoT, enCapa, pisa, tintas, acostado, bz, ya, pr, mix, cl } = V9, { sin, PI, floor, min } = Math
  familia('giro', 'La misma frase, otro final', 'La frase ya se entendió: algo se suma, se saca o cambia de orden, y al releerla dice otra cosa')

  const CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CRECE(cl((t - t0) / d))
  // la frase armada por el kit, sin dibujarla: cada palabra con su sitio { T, i renglón, x, b línea, w, st }. `y` = centro; con arriba o abajo, ese borde
  const sitio = (s, x, y, o = {}) => { const B = armado(s, o), X = o.a === 'i' ? x : o.a === 'd' ? x - B.w : x - B.w / 2, Y = y - (o.arriba ? B.y0 : o.abajo ? B.y1 : (B.y0 + B.y1) / 2); return B.fs.flatMap(f => f.ws.map(q => ({ T: q.T, i: f.i, x: X + q.x, b: Y + f.y, w: q.w, st: q.st, der: f.der }))) }
  // una palabra a mitad de camino entre dos sitios
  const entre = (a, b, k) => { const st = { ...a.st }; for (const c of ['s', 'w', 'an', 'ls']) st[c] = mix(a.st[c], b.st[c], k); return { ...a, x: mix(a.x, b.x, k), b: mix(a.b, b.b, k), w: mix(a.w, b.w, k), st } }
  // la dibuja: entra por corte en t0 y suelta el grosor 3 fotogramas después
  const dice = (g, q, t0 = 0, o = {}) => { if (!ya(g.t, t0)) return; const k = q.st.w > 600 ? pr(g.t, t0 + 0.05, 0.16, 'expo') : 1, st = k < 1 ? { ...q.st, w: mix(480, q.st.w, k), an: mix(min(q.st.an, 95), q.st.an, k) } : q.st; if (o.filo) pon(g, q.T, q.x, q.b, st, { c: g.P.bg, tr: o.filo }); pon(g, q.T, q.x + (q.der ? q.w - largoT(q.T, st) : 0), q.b, st, o) }
  const giro = (n, def, fn) => pieza('t-giro-' + n, 'giro', def, fn)
  // sobre el plano: sombra ancha y baja, que en la remera no se ve y en un fondo claro sostiene la letra blanca
  const pecho = (n, def, fn) => giro(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })

  // el punto final deja una coma en su lugar, se va por la derecha y vuelve por la izquierda, un renglón más abajo: por donde pasa queda escrita la otra mitad
  giro('punto', { pal: 'bermellon', hold: 4.6, que: 'El punto final se corre hasta salir del cuadro y vuelve un renglón más abajo; por donde pasa queda escrita la segunda mitad', a: 'tu setter|#agenda|#muchísimo', b: 'a #cualquiera' }, (g, t, p) => {
    const o = { a: 'i', an: 890, s: 330, s2: 190, justo: true, alto: 1350, voces: { fuerte: { an: 88 } } }, A = sitio(p.a, 62, 820, o), B = sitio(p.a + '|' + p.b, 62, 900, o), n = A.length, k = va(t, 1.6, 0.35)
    const F = A.map((q, i) => entre(q, B[i], k)), u = F[n - 1], R = B.slice(n), z = R[R.length - 1], st = { ...u.st, w: 900, an: 125 }, T = [0, 0.14, 0.42, 0.75]
    F.forEach((q, i) => dice(g, q, T[i])); if (t < 0.95) return
    const abajo = ya(t, 1.95), x = abajo ? mix(-60, z.x + z.w + 6, pr(t, 1.95, 0.7, 'sua')) : u.x + u.w + 6 + 200 * pr(t, 1.6, 0.26, 'in2'), b = abajo ? z.b : u.b
    if (abajo) g.recorta(c => c.rect(0, 0, x, 1920), () => R.forEach(q => dice(g, q, 0)))
    if (ya(t, 1.6)) pon(g, ',', u.x + u.w + 6, u.b, st); pon(g, '.', x, b, st)
  })

  // se abre un hueco, entra «no» y lo que venía después pierde la voz
  pecho('no', { hold: 3.8, que: 'Se abre un hueco en la frase, entra un «no» y todo lo que venía después se queda sin voz', a: 'tu setter', b: 'le escribió', c: 'no' }, (g, t, p) => {
    const o = { an: 920, s2: 150, sg: [0.5, 0.5], voces: { paso: { w: 820, an: 105 } } }, A = sitio(p.a + '|' + p.b, 540, 1290, o), fina = p.b.split(' ').map(w => '~' + w).join(' '), B = sitio(`${p.a}|#${p.c} ${fina}`, 540, 1290, { ...o, s: 250 }), m = p.a.split(' ').length
    const k = va(t, 1.45, 0.28), kf = va(t, 1.62, 0.2); A.forEach((q, i) => { const r = B[i < m ? i : i + 1], e = entre(q, r, k); if (i >= m) e.st = { ...e.st, w: mix(q.st.w, r.st.w, kf) }; dice(g, e, [0, 0.12, 0.45, 0.6][i]) }); dice(g, B[m], 1.6)
  })

  // «pero» es la bisagra: el peso pasa de lo de arriba a lo de abajo
  giro('pero', { pal: 'tiza', hold: 4.4, que: '«pero» entra en el centro como una bisagra: lo de arriba pasa a hilo y lo de abajo engorda', a: '#el_reel|#explotó', b: '#pero', c: '#nadie|#contestó' }, (g, t, p) => {
    const m = cajaDe(p.b, 540, 930, { s: 480, an: 950 }), o = { an: 950, s: 240, justo: true }, hilo = (q, k, d) => { const st = { ...q.st, w: mix(880, 200, k), an: mix(q.st.an, min(96, q.st.an), k) }; return { ...q, st, x: d ? q.x + q.w - largoT(q.T, st) : q.x } }
    const k = va(t, 1.15, 0.35), j = 1 - va(t, 2.35, 0.45)
    sitio(p.a, 62, m.y0 - 50, { ...o, a: 'i', abajo: true }).forEach((q, i) => dice(g, hilo(q, k), i * 0.3)); palabra(g, p.b, 540, 930, { s: 480, an: 950, t0: 1.15 })
    sitio(p.c, 1018, m.y1 + 50, { ...o, a: 'd', arriba: true }).forEach((q, i) => ya(t, 1.75 + i * 0.25) && pon(g, q.T, hilo(q, j, 1).x, q.b, hilo(q, j, 1).st))
  })

  // el paréntesis entra cerrado y se abre a tirones: adentro estaba lo que la frase callaba
  giro('parentesis', { pal: 'manteca', hold: 5, que: 'La frase se abre por el medio, entra un paréntesis cerrado y se ensancha a tirones hasta decir lo que callaba', a: 'tengo tres|#setters', b: 'y todo bajo|#control', c: 'y un grupo|para|perseguirlos' }, (g, t, p) => {
    const o = { a: 'i', an: 950, s: 235, s2: 130, justo: true }, H = 275 * va(t, 1.5, 0.32), sp = { s: 540, w: 640, an: 75, ls: 0 }, lp = largoT('(', sp), x0 = 58
    sitio(p.a, 62, 925 - H, { ...o, abajo: true }).forEach((q, i) => dice(g, q, i * 0.13)); sitio(p.b, 62, 965 + H, { ...o, arriba: true }).forEach((q, i) => dice(g, q, 0.6 + i * 0.13)); if (t < 1.7) return
    const R = sitio(p.c, x0 + lp + 18, 945, { a: 'i', an: 950 - 2 * lp - 36, s2: 122, justo: true, alto: 430, voces: { paso: { w: 400 } } }), W = Math.max(...R.map(q => q.x + q.w)) - x0 - lp + 22, k = [2.05, 2.45, 2.85].reduce((a, q, i) => mix(a, [0.34, 0.68, 1][i], va(t, q, 0.2)), 0.02), x = x0 + lp + W * k, b = 945 + 0.31 * sp.s
    g.recorta(c => c.rect(x0 + lp, 600, x - x0 - lp, 700), () => R.forEach(q => pon(g, q.T, q.x, q.b, q.st))); pon(g, '(', x0, b, sp); pon(g, ')', x, b, sp)
  })

  // la última palabra pasa por encima de las otras y se pone adelante
  giro('ordenes', { pal: 'tiza', hold: 4, que: 'La última palabra pasa por encima de la frase y se pone adelante; las otras bajan y el sentido se da vuelta', a: 'contratar', b: 'para', c: 'vender' }, (g, t, p) => {
    const o = { a: 'i', an: 950, s: 300, s2: 210, justo: true, sg: 'borde', arriba: true, voces: { fuerte: { an: 80 } } }, A = sitio(`#${p.a}|${p.b}|#${p.c}`, 62, 290, o), B = sitio(`#${p.c}|${p.b}|#${p.a}`, 62, 290, o), k = va(t, 1.5, 0.55), T = [0, 0.3, 0.5]
    const j = va(t, 1.72, 0.45); dice(g, entre(A[1], B[1], va(t, 1.66, 0.4)), T[1]); dice(g, entre(A[0], B[2], j), T[0], { filo: j > 0 && j < 1 ? 34 : 0 }); dice(g, entre(A[2], B[0], k), T[2], { filo: k > 0 && k < 1 ? 34 : 0 })
  })

  // el mismo arranque dicho tres veces; el final cambia y recién el tercero da vuelta las tintas
  giro('tresfinales', { pal: 'vino', hold: 5, que: 'El mismo arranque tres veces, cada una con otro final a la misma altura; en el tercero se dan vuelta las tintas', a: 'formás a|un setter|para que', b: ['aprenda', 'venda', 'se vaya'] }, (g, t, p) => {
    const T = [0, 1.5, 2.8], j = T.filter(q => ya(t, q)).length - 1, u = [0.62, 0.45, 0.62][j]; if (j === 2) tintas(g, T[2] + u)
    sitio(p.a, 62, 270, { a: 'i', an: 950, s2: 185, sg: 'borde', arriba: true }).forEach((q, i) => dice(g, q, T[j] + i * u * 0.15)); palabra(g, p.b[j] ?? '', 62, 1330, { a: 'i', s: 420, an: 950, ancho: 110, t0: T[j] + u })
  })

  // la palabra que cierra se queda sola, sube y abre la frase siguiente, hasta que vuelve la primera
  giro('cadena', { pal: 'bermellon', hold: 5.2, que: 'La palabra que cierra una frase se queda, sube y abre la siguiente; al cuarto paso volvió la del principio', a: ['contratás', 'formás', 'se va'], b: 'y' }, (g, t, p) => {
    const L = p.a, n = L.length, T = L.map((_, i) => i ? 1.5 + (i - 1) * 1.45 : 0).concat(1.5 + (n - 1) * 1.45), j = T.filter(q => ya(t, q)).length - 1, u = t - T[j] + (j ? 0 : 0.6), z = s => cajaDe(s, 62, 0, { a: 'i', s: 420, an: 950, ancho: 105 }), A = z(L[j % n]), B = z(L[(j + 1) % n])
    pon(g, A.T, 62, mix(1420, 760, va(u, 0.22, 0.36)), A.st); if (j === n) return
    if (ya(u, 0.72)) pon(g, p.b, 62, 1010, { s: 230, w: 450, an: 100, ls: 0 }); dice(g, { T: B.T, x: 62, b: 1420, w: B.w, st: B.st }, T[j] + (j ? 0.98 : 0.42))
  })

  // el renglón del medio se va y los otros dos se cierran
  giro('sinel', { pal: 'tiza', hold: 3.8, que: 'El «no» del medio se va de costado, los otros dos renglones se juntan y la queja pasa a ser buena noticia', a: '#tu_lead', b: '#no', c: '#agenda' }, (g, t, p) => {
    // el de abajo no se mueve: el de arriba cae hasta apoyarse en él
    const o = { a: 'i', an: 950, s: 330, justo: true, alto: 1500, abajo: true, voces: { fuerte: { an: 100 } } }, A = sitio([p.a, p.b, p.c].join('|'), 62, 1560, o), B = sitio(p.a + '|' + p.c, 62, 1560, o), k = pr(t, 1.6, 0.34, 'in2')
    dice(g, entre(A[0], B[0], k), 0); dice(g, { ...A[1], x: A[1].x + 1250 * pr(t, 1.35, 0.32, 'in') }, 0.25); dice(g, entre(A[2], B[1], k), 0.5)
  })

  // «más» y «menos» cambian de renglón en diagonal; los sustantivos no se enteran
  giro('masmenos', { pal: 'pino', hold: 4, que: '«más» y «menos» se cruzan en diagonal y cambian de renglón; lo demás no se mueve', a: ['más', 'chats'], b: ['menos', 'ventas'] }, (g, t, p) => {
    const f = (s, o) => cajaDe(s, 0, 0, { a: 'i', an: 720, ...o }), M = f(p.a[0], { s: 380 }), N = f(p.b[0], { s: 330, ancho: 95 }), c = { voz: 'paso', s: 250 }, X = f(p.a[1], c), Y = f(p.b[1], c), k = va(t, 1.6, 0.6), a = 90 * sin(PI * k), P = (q, x, b) => ({ ...q, x, b })
    const y = [550, 805, 1220, 1475], d = q => 1018 - q.w
    pisa(g, () => { dice(g, P(X, 62, y[1]), 0.2); dice(g, P(Y, d(Y), y[3]), 0.8) }, () => { dice(g, P(M, mix(62, d(M), k) + a, mix(y[0], y[2], k)), 0); dice(g, P(N, mix(d(N), 62, k) - a, mix(y[2], y[0], k)), 0.6) })
  })

  // cada punto final dura poco: entra otra «y», más chica, con una cosa más
  giro('yy', { pal: 'manteca', hold: 5.6, que: 'La frase parece terminar tres veces, pero siempre entra otra «y» más chica; la última se cae del cuadro', a: ['le|enseñás', 'y lo|corregís', 'y le|pagás', 'y lo|reemplazás'], b: 'y' }, (g, t, p) => {
    const T = [0, 1.25, 2.3, 3.2, 4], S = [300, 215, 160, 112]; let y = 270, z
    p.a.slice(0, 4).forEach((s, i) => { const x = 62 + i * 115, Q = sitio(s, x, y, { a: 'i', an: 890 - i * 115, arriba: true, s2: S[i], sg: 'borde', aire: S[i] * 0.09, voces: { paso: { w: 880 - i * 130, an: 105, ls: -0.03 } } })
      Q.forEach((q, j) => dice(g, q, T[i] + j * 0.14)); z = Q[Q.length - 1]; y = z.b + S[i] * 0.32; if (ya(t, T[i] + 0.4) && t < T[i + 1]) pon(g, '.', z.x + z.w + 4, z.b, z.st) })
    const u = cl(t - T[4] - 0.5); if (ya(t, T[4])) g.en(560 + 90 * u, z.b + 96 + 2600 * u * u, { r: 1.6 * u + 1e-9 }, () => pon(g, p.b, -26, 26, { s: 104, w: 400, an: 100, ls: 0 }))
  })

  // el guion estira la espera y el oído completa solo; abajo cae otra terminación
  pecho('silabas', { hold: 3.8, que: 'La palabra se corta en un guion que se estira mientras el oído la completa; abajo cae otra terminación', a: 'tu lead ya', b: 'com', c: 'paró' }, (g, t, p) => {
    const z = { a: 'i', s: 220, an: 660 }, c = cajaDe(p.b, 100, 1252, z), s = c.st.s, x = c.x1 + 0.09 * s, k = pr(t, 0.75, 1.3, 'lin') * (1 - va(t, 2.05, 0.16))
    sitio(p.a, 100, 1168, { a: 'i', an: 860, s2: 120, abajo: true }).forEach((q, i) => dice(g, q, i * 0.13)); palabra(g, p.b, 100, 1252, { ...z, t0: 0.5 })
    if (ya(t, 0.62)) g.rect(x, c.base - 0.36 * s, mix(0.34 * s, 985 - x, k), 0.17 * s, 0, g.P.tx); palabra(g, p.c, 100, 1450, { ...z, an: 860, t0: 2.05 })
  })

  // el peso baja por los tres bloques, se dan vuelta las tintas y vuelve a subir: los mismos renglones, leídos al revés, dicen lo contrario
  giro('subida', { pal: 'tiza', hold: 6.4, que: 'El peso baja bloque por bloque y se lee una queja; se dan vuelta las tintas, sube por los mismos bloques y se lee la salida', a: ['te falta|gente', 'es mentira|que', 'alcanza con|ordenar'] }, (g, t, p) => {
    // al bajar habla un bloque por vez; al subir ninguno se calla, pero el de abajo queda como el más pesado: por ahí se empieza a leer
    tintas(g, 3.05); const T = [[0.1, 4.65], [0.95, 3.9], [1.65, 3.05]], F = [0.95, 1.65, 2.5], Q1 = [0.42, 0.62, 1], o = { a: 'i', an: 950, s: 225, sg: 'borde', arriba: true, voces: { fuerte: { an: 100 } } }; let y = 275
    p.a.slice(0, 3).forEach((s, i) => { const Q = sitio(s.split('|').map(l => '#' + l.replace(/ /g, '_')), 62, y, o), k = va(t, T[i][0], 0.2) * (1 - va(t, F[i], 0.2)) + va(t, T[i][1], 0.2) * Q1[i]; y = Q[Q.length - 1].b + 95; Q.forEach(q => pon(g, q.T, q.x, q.b, { ...q.st, w: mix(230, 880, k) })) })
  })

  // «solo» baja de a un renglón por encima de los otros; en cada sitio la frase dice otra cosa
  giro('solo', { pal: 'manteca', hold: 5, que: '«solo» salta de lugar dentro de la misma frase y en cada sitio dice otra cosa', a: 'solo', b: ['vos', 'contestás'] }, (g, t, p) => {
    const T = [1.6, 3.1], Y = [610, 1000, 1390], k = T.map(q => va(t, q, 0.34)), h = k[0] + k[1], c = cajaDe(p.a, 0, 0, { a: 'i', s: 400, an: 780 }), salto = sin(PI * (h % 1)), B = p.b.map((s, i) => cajaDe(s, 0, 0, { a: 'i', s: 330, an: 950, w: 450, ancho: 100 }))
    B.forEach((q, i) => dice(g, { ...q, x: 62, b: mix(Y[i + 1], Y[i], va(t, T[i] + 0.06, 0.3)) }, 0.3 + i * 0.16))
    g.en(0, 0, { r: 1e-9 }, () => dice(g, { ...c, x: mix(62, 1018 - c.w, k[0]) * (1 - k[1]) + 62 * k[1], b: mix(mix(Y[0], Y[1], k[0]), Y[2], k[1]) - 70 * salto }, 0, { filo: salto > 0.02 ? 34 : 0 }))
  })

  // la tilde cae sobre el «si» que dudaba: engorda y empuja a la frase
  pecho('siacento', { hold: 3.6, que: 'Al «si» que dudaba le cae una tilde y una coma: engorda, empuja a la frase y la condición pasa a respuesta', a: ['si', 'sí,'], b: 'contesta|un sábado' }, (g, t, p) => {
    const o = { a: 'i', an: 890, s: 270, s2: 132, sg: 'borde', voces: { paso: { w: 560 }, bajito: { w: 300 } } }, A = sitio(`~${p.a[0]} ${p.b}`, 95, 1290, o), B = sitio(`#${p.a[1]} ${p.b}`, 95, 1290, o), T0 = 1.45, k = va(t, T0 + 0.05, 0.28)
    A.forEach((q, i) => { const e = entre(q, B[i], k); if (!i && ya(t, T0)) e.T = B[0].T; dice(g, e, [0.05, 0.3, 0.65, 0.8][i]) })
    const u = pr(t, T0 - 0.16, 0.16, 'in2'), q = A[0], s = q.st.s, x = q.x + q.w - 0.12 * s, y = mix(q.b - 420, q.b - 0.66 * s, u); if (u > 0 && t < T0) g.poli([[x - 0.02 * s, y], [x + 0.1 * s, y], [x + 0.26 * s, y - 0.24 * s], [x + 0.08 * s, y - 0.24 * s]], g.P.tx)
  })

  // «ya» sube la voz del verbo y «no» se la baja; al final entran los dos y lo dejan mudo
  giro('yano', { pal: 'bermellon', hold: 4.4, que: '«ya» y «no» se turnan delante del mismo verbo, que sube y baja la voz; al final entran juntos y lo callan', a: ['ya', 'no'], b: 'preguntan' }, (g, t, p) => acostado(g, () => {
    const T = [0, 1.05, 1.9, 2.65], j = T.filter(q => ya(t, q)).length - 1, o = { a: 'i', s: 540, an: 860 }, k = [[0, 1.05], [1.9, 2.65]].reduce((a, [q, f]) => a + va(t, q, 0.2) * (1 - va(t, f, 0.2)), 0), c = cajaDe(p.b, 90, 705, { a: 'i', s: 520, an: 1740 }), st = { ...c.st, w: mix(220, 880, k) }; st.sx = c.w / largoT(c.T, st)
    const w = palabra(g, p.a[j % 2 && j < 3 ? 1 : 0], 90, 290, { ...o, t0: j === 3 ? T[2] : T[j] }); if (j === 3) palabra(g, p.a[1], w.x1 + 120, 290, { ...o, t0: T[3] })
    if (ya(t, 0.3)) pon(g, c.T, 90, c.base, st)
  }))

  // cada día la excusa ocupa más y el verbo menos
  giro('tiempo', { pal: 'tiza', hold: 4.6, que: 'La misma frase salta de un día a otro: la excusa crece desde abajo y el verbo se va achicando arriba', a: 'te lo paso', b: ['#hoy', '#el|#jueves', '#cuando|#pueda'] }, (g, t, p) => {
    const T = [0.4, 1.7, 2.9], j = T.filter(q => ya(t, q)).length - 1, z = [235, 150, 84].reduce((a, s, i) => i ? mix(a, s, va(t, T[i], 0.24)) : s, 0)
    sitio(p.a, 62, 270, { a: 'i', an: 950, s2: 235, arriba: true, sg: 'borde', voces: { paso: { w: 620 } } }).forEach((q, i) => { const e = z / 235; dice(g, { ...q, x: 62 + (q.x - 62) * e, b: 270 + (q.b - 270) * e, w: q.w * e, st: { ...q.st, s: q.st.s * e } }, i * 0.12) }); if (j < 0) return
    g.en(0, 1540, { sy: [1, 1.05, 1.4][j] }, () => sitio(p.b[j], 62, 0, { a: 'i', an: [620, 950, 950][j], s: [300, 330, 420][j], abajo: true, sg: 'borde', justo: j === 2, voces: { fuerte: { an: [115, 100, 80][j] } } }).forEach(q => dice(g, q, T[j])))
  })

  // las comillas llegan de los dos bordes y aprietan la palabra, que pierde la voz
  pecho('comillas', { hold: 3.6, que: 'Dos comillas llegan de los bordes, aprietan una palabra que parecía seria y ya nadie se la cree', a: 'tu setter está', b: 'en eso' }, (g, t, p) => {
    sitio(p.a, 540, 1190, { an: 900, s2: 118, abajo: true }).forEach((q, i) => dice(g, q, i * 0.14)); if (t < 0.55) return
    const c = cajaDe(p.b, 540, 1350, { s: 250, an: 900 }), T0 = 1.6, k = va(t, T0, 0.2), q = { s: 270, w: 880, an: 110, ls: 0 }, lq = largoT('«', q), fino = { ...c.st, w: 330, an: min(84, c.st.an) }, e = min(1, (904 - 2 * lq) / largoT(c.T, fino))
    const st = { ...fino, s: c.st.s * mix(1, e, k), w: mix(880, 330, k), an: mix(c.st.an, fino.an, k) }, w = largoT(c.T, st), u = pr(t, T0 - 0.2, 0.2, 'in'), d = mix(620, w / 2 + 22, u) - 14 * sin(PI * pr(t, T0, 0.16, 'lin'))
    dice(g, { T: c.T, x: 540 - w / 2, b: c.base, w, st }, 0.55); if (u > 0) { pon(g, '«', 540 - d - lq, c.base, q, { c: g.P.ac }); pon(g, '»', 540 + d, c.base, q, { c: g.P.ac }) }
  })

  // la frase linda se abre y en los huecos caen las palabras que faltaban
  pecho('intercala', { hold: 4.6, que: 'La frase linda se abre y en los huecos caen, en fina, las palabras que faltaban para la versión completa', a: 'contesto|todo hoy', b: 'contesto ~casi|todo ~menos|~lo ~de hoy' }, (g, t, p) => {
    const o = { an: 890, s2: 142, sg: [0.5, 0.5, 0.5], voces: { paso: { w: 800, an: 104 }, bajito: { w: 300 } } }, A = sitio(p.a, 540, 1290, o), B = sitio(p.b, 540, 1300, o), fina = p.b.split(/[|\s]+/).map(w => w[0] === '~'); let a = 0, f = 0
    B.forEach((q, i) => { if (!fina[i]) { const z = A[a] || q; return dice(g, entre(z, q, va(t, 1.4, 0.34)), a++ * 0.22) } const t0 = 1.65 + f++ * 0.3, s = q.st.s; if (ya(t, t0)) g.recorta(c => c.rect(0, q.b - 0.76 * s, 1080, 1.1 * s), () => pon(g, q.T, q.x, q.b - 0.95 * s * (1 - pr(t, t0, 0.2, 'out5')), q.st)) }) // cada una baja por detrás del renglón de arriba
  })

  // el bloque entero gira sobre su eje y los renglones quedan en orden inverso
  giro('invierte', { pal: 'vino', hold: 4.4, que: 'El bloque se lee de arriba abajo, gira entero sobre su eje y la causa pasa a ser la consecuencia', a: ['no|insistís', 'porque', 'no|contestan'] }, (g, t, p) => {
    const o = { a: 'i', an: 950, s: 180, s2: 150, justo: true, alto: 1330, voces: { fuerte: { an: 90 } } }, arma = L => sitio(L.map((s, i) => s === p.a[1] ? s : s.split('|').map(w => '#' + w).join('|')).join('|'), 62, 945, o), A = arma(p.a), B = arma([...p.a].reverse())
    const k = pr(t, 1.9, 0.6, 'inout'), e = Math.cos(PI * k), T = [0, 0.14, 0.55, 0.85, 1]; g.en(0, 945, { sy: Math.max(0.004, Math.abs(e)) }, () => g.en(0, -945, {}, () => (e > 0 ? A : B).forEach((q, i) => dice(g, q, T[i]))))
  })

  // lo que quedó antes del corte ya era una frase, y peor; el resto llega tarde y la desinfla
  pecho('corte', { hold: 4.4, que: 'La frase se corta y el pedazo ya era una frase entera, peor; después llega el resto en fina y la desinfla', a: 'tu lead|#se_fue', b: '~a ~buscar|~la ~tarjeta' }, (g, t, p) => {
    const A = sitio(p.a, 95, 1290, { a: 'i', an: 890, s: 330, s2: 125, sg: 'borde' }), B = sitio(p.a.replace('#', '') + ' ' + p.b, 95, 1290, { a: 'i', an: 890, s2: 138, sg: 'borde', voces: { paso: { w: 640 }, bajito: { w: 300 } } }), k = va(t, 2.05, 0.3) // «se fue» se achica en su renglón y el resto le sigue al lado
    A.forEach((q, i) => dice(g, entre(q, B[i], k), [0, 0.13, 0.5][i])); B.slice(A.length).forEach((q, i) => dice(g, q, 2.4 + i * 0.16))
  })
}
