// 23 · Definiciones: qué es algo en pocas palabras; el mecanismo ordena término y explicación (quién va primero, cuánto pesa, qué se descarta)
{ const { pieza, familia, armado, cajaDe, palabra, letras, verbo, pon, largoT, est, renglones, perfil, enCapa, tintas, cinta, fila, prensa, tachon, acostado, sangra, barre, alReves, cae, bz, ya, pr, mix, cl } = V9, { sin, PI, floor, min, max, atan } = Math
  familia('definicion', 'Definiciones', 'Decir qué es algo en pocas palabras: el término y su explicación se reparten el lugar, el peso y el turno')

  const CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CRECE(cl((t - t0) / d))
  // la frase armada por el kit, sin dibujarla: cada palabra con su sitio { T, i renglón, x, b línea, w, st }. `y` = centro; con arriba o abajo, ese borde
  // los renglones son los escritos: si uno no entra, se achica la letra de todos en lugar de partirlo y empujar lo de abajo
  const entra = (s, o) => { const S = o.s ?? 260, S2 = o.s2 ?? max(60, S / 2.7), an = (o.an ?? 900) * 0.995, k = min(1, ...renglones(s).map(l => { const gr = l.map(w => '#>'.includes(w.v) && w.v); if (gr.some(Boolean) && !gr.every(Boolean)) return 1; const z = gr[0] ? S : S2; return an / l.reduce((a, w) => a + largoT(w.T, est(w.voz, { s: z, ...o.voces?.[w.voz], ...(gr[0] && { an: 90 }) })) + 0.24 * z, -0.24 * z) })); return k < 1 ? { ...o, s: S * k, s2: S2 * k } : o }
  const sitio = (s, x, y, o = {}) => { const B = armado(s, entra(s, o)), X = o.a === 'i' ? x : o.a === 'd' ? x - B.w : x - B.w / 2, Y = y - (o.arriba ? B.y0 : o.abajo ? B.y1 : (B.y0 + B.y1) / 2); return B.fs.flatMap(f => f.ws.map(q => ({ T: q.T, i: f.i, x: X + q.x, b: Y + f.y, w: q.w, st: q.st }))) }
  const todas = (s, m = '#') => s.split('|').map(l => l.trim().split(/\s+/).map(w => m + w).join(' ')).join('|')
  const deCaja = c => ({ T: c.T, x: c.x0, b: c.base, w: c.w, st: c.st }), aCaja = q => ({ x0: q.x, x1: q.x + q.w, base: q.b, st: q.st })
  // una palabra a mitad de camino entre dos sitios
  const entre = (a, b, k) => { const st = { ...a.st }; for (const c of ['s', 'w', 'an', 'ls']) st[c] = mix(a.st[c], b.st[c], k); return { ...a, x: mix(a.x, b.x, k), b: mix(a.b, b.b, k), w: mix(a.w, b.w, k), st } }
  // la dibuja: entra por corte en t0 y suelta el grosor 3 fotogramas después
  const dice = (g, q, t0 = 0, o = {}) => { if (!ya(g.t, t0)) return; const k = q.st.w > 600 ? pr(g.t, t0 + 0.05, 0.16, 'expo') : 1; pon(g, q.T, q.x, q.b, k < 1 ? { ...q.st, w: mix(480, q.st.w, k), an: mix(min(q.st.an, 95), q.st.an, k) } : q.st, o) }
  // la letra con ese grosor, estirada para seguir midiendo `w`
  const deAncho = (T, st, w) => ({ ...st, sx: w / largoT(T, { ...st, sx: 1 }) })
  // letra blanca sobre el plano: sombra ancha y baja, que en la remera no se ve y en un fondo claro la sostiene
  const apoyo = (g, fn) => { if (g._ni) return fn(); enCapa(g, fn, false); const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore() }
  const define = (n, def, fn) => pieza('t-definicion-' + n, 'definicion', def, fn)
  const pecho = (n, def, fn) => define(n, { pal: 'plano', sobre: true, ...def }, fn)

  // el término llena el cuadro en sílabas; se junta en una palabra arriba y la explicación sube pegada a él
  define('corre', { pal: 'tiza', hold: 4.8, que: 'El término llena el cuadro en sílabas, se junta en una palabra arriba y la explicación sube a ocupar el lugar que dejó', a: 'ca·li·fi·car', b: 'saber si|puede|#comprar|antes de dar|la hora' }, (g, t, p) => {
    const S = p.a.split('·'), A = sitio(S.map(s => '#' + s).join('|'), 62, 915, { a: 'i', an: 950, s: 520, alto: 1310, sg: 'borde', aire: 16 }), c = cajaDe(S.join(''), 62, 325, { a: 'i', s: 175, an: 950 }), k = va(t, 1.2, 0.6)
    // cada sílaba se corre lo que mide el comienzo de la palabra a su tamaño de ese momento: bajan en escalera y nunca se pisan
    const kx = va(t, 1.22, 0.42), kb = va(t, 1.3, 0.5); A.forEach((q, i) => { const T = S.slice(0, i).join(''), z = entre(q, { x: 62, b: c.base, w: 0, st: c.st }, va(t, 1.2, 0.4)); z.x = 62 + (i ? (largoT(T, z.st) + z.st.ls * z.st.s) * kx : 0); z.b = mix(q.b, c.base, kb); dice(g, z, i * 0.13) }); if (k <= 0) return
    const u = A[A.length - 1], d = 1.3 * (mix(u.b, c.base, kb) - c.base); sitio( // colgada de la última sílaba
p.b, 62, 460, { a: 'i', an: 950, s: 210, s2: 165, justo: true, alto: 1100, arriba: true, voces: { paso: { w: 430 } } }).forEach(q => pon(g, q.T, q.x, q.b + d, q.st.w > 600 ? { ...q.st, w: mix(430, 880, va(t, 2.5, 0.3)) } : q.st))
  })

  // primero lo que es; el nombre cae abajo como una firma y el golpe junta los renglones
  define('primero', { pal: 'manteca', hold: 4.6, que: 'La explicación va primero, en renglones finos y sueltos; el nombre cae abajo de un golpe y los junta', a: 'lo que hacés|cuando ya dijo|que lo iba|a pensar', b: 'insistir|bien' }, (g, t, p) => {
    const o = { a: 'i', an: 950, s2: 142, sg: 'borde', arriba: true, voces: { paso: { w: 330 } } }, A = sitio(p.a, 62, 285, { ...o, aire: 170 }), B = sitio(p.a, 62, 285, { ...o, aire: 16 }), k = va(t, 2.08, 0.28), T = A.map((q, i) => q.i * 0.24 + i * 0.1), e = min(1, 1.75 / T[T.length - 1])
    A.forEach((q, i) => dice(g, entre(q, B[i], k), T[i] * e))
    if (ya(t, 2.3)) sangra(g, () => g.en(62, 1560, { s: cae(t, 2.3, 1.7) }, () => sitio(todas(p.b), 0, 0, { a: 'i', an: 950, s: 330, justo: true, alto: 640, abajo: true, voces: { fuerte: { an: 105 } } }).forEach(q => pon(g, q.T, q.x, q.b, q.st))))
  })

  // lo que no es se tacha cada vez más rápido y se apila abajo; lo que sí es entra con otro peso
  define('noes', { pal: 'bermellon', hold: 5.4, que: 'Tres definiciones equivocadas se tachan cada vez más rápido y caen a una pila; la buena entra gruesa y sin tachón', a: 'un setter es', b: ['un vendedor', 'un bot', 'un contestador'], c: 'quien|ordena|el chat' }, (g, t, p) => {
    const T = [0.4, 1.6, 2.4], leer = [0.65, 0.42, 0.26], fin = 3; sitio(p.a, 62, 285, { a: 'i', an: 950, s2: 158, arriba: true, justo: true }).forEach((q, i) => dice(g, q, i * 0.1))
    p.b.forEach((s, i) => { const z = { a: 'i', voz: 'paso', w: 450 }, A = deCaja(cajaDe(s, 62, 800, { ...z, s: 250, an: 950 })), B = deCaja(cajaDe(s, 62, 1520 - i * 112, { ...z, s: 104, an: 950 })), t1 = T[i] + leer[i], q = entre(A, B, va(t, t1 + 0.22, 0.3)); dice(g, q, T[i]); tachon(g, aCaja(q), pr(t, t1, 0.18 - 0.03 * i, 'io5')) })
    sitio(todas(p.c), 62, 825, { a: 'i', an: 950, s: 260, justo: true, alto: 640 }).forEach((q, i) => dice(g, q, fin + 0.15 + i * 0.17))
  })

  // término parado y definición comparten el ancho: la que abarca todo lo aplasta, la que dice que no lo deja crecer
  define('igual', { pal: 'vino', hold: 4.6, que: 'El término y su definición se reparten el ancho: una definición que abarca todo lo aplasta, la corregida lo deja crecer', a: 'foco', b: 'es', c: ['hacer|de todo', 'decir|no'] }, (g, t, p) => {
    const k = va(t, 2, 0.45), al = mix(190, 590, k), x = 62 + al + 48, o = { a: 'i', justo: true, abajo: true, alto: 1000 }
    acostado(g, () => fila(g, p.a, 360, 1645, 62, al)); if (ya(t, 0.35)) pon(g, p.b, x, 285 + 0.52 * mix(210, 170, k), est('paso', { s: mix(210, 170, k) }))
    if (k < 1) sitio(todas(p.c[0]), 300, 1555, { ...o, an: 718, s: 200 }).forEach((q, i) => dice(g, { ...q, x: q.x + (x - 300) * 2.2 }, 0.65 + i * 0.2))
    if (ya(t, 2.35)) sitio(todas(p.c[1]), 700, 1555, { ...o, an: 318, s: 130 }).forEach((q, i) => dice(g, q, 2.4 + i * 0.35))
  })

  // la franja se abre hacia abajo un renglón por parte; con cada una el término pesa más, y al cerrar queda solo
  pecho('despliega', { hold: 5.2, que: 'La franja se abre un renglón por cada parte de la definición; el término va tomando peso y al cerrar queda solo', a: 'tasa de agenda', b: 'de cada charla,|cuántas terminan|en llamada' }, (g, t, p) => {
    const T = [0.95, 1.7, 2.5], R = p.b.split('|'), k = R.map((_, i) => va(t, T[i] ?? 2.5 + i * 0.6, 0.32)), z = va(t, 4.1, 0.4), n = k.reduce((a, b) => a + b, 0), y = 1090, h = 186, al = 90, c = cajaDe(p.a, 540, y + 84, { s: 170, an: 940, voz: 'apurada' })
    cinta(g, y, y + h * pr(t, 0.05, 0.4, 'expo') + (al * n + 16 * min(1, n)) * (1 - z), 'manteca', () => {
      pon(g, c.T, c.x0, c.base, deAncho(c.T, { ...c.st, w: mix(330, 880, n / R.length) }, c.w))
      R.forEach((s, i) => { const st = est('paso', { s: 102, w: 500 }); if (k[i] > 0) pon(g, s, c.x0 + 4, y + h + al * (i + 0.82), { ...st, s: min(102, 102 * 930 / largoT(s, st)) }) })
    })
  })

  // la palabra se abre por la mitad y cada pedazo engorda cuando le toca que lo expliquen
  define('desarma', { pal: 'pino', hold: 5, que: 'El término se abre en dos y cada mitad engorda cuando se explica: primero el comienzo, después el final', a: 'auto·mático', b: 'solo,', c: 'pero con|tus reglas' }, (g, t, p) => {
    const [a, b = ''] = p.a.split('·'), c = cajaDe(a + b, 62, 915, { a: 'i', s: 260, an: 950, voz: 'apurada' }), A = deCaja(cajaDe(a, 62, 430, { a: 'i', s: 420, an: 950, ancho: 112 })), B = deCaja(cajaDe(b, 62, 1010, { a: 'i', s: 285, an: 950 })), k = va(t, 0.95, 0.45), e = [1.6, 2.7].map(q => va(t, q, 0.3))
    ;[[a, A, 0], [b, B, largoT(a, c.st) + c.st.ls * c.st.s]].forEach(([T, q, x], i) => { const z = entre({ T, x: 62 + x, b: c.base, w: 0, st: c.st }, q, k); z.st.w = mix(z.st.w, 250, k * (1 - e[i])); z.st.an = mix(z.st.an, 95, k * (1 - e[i])); pon(g, T, z.x, z.b, z.st) })
    const o = { a: 'i', an: 950, s2: 150, sg: 'borde', arriba: true }; sitio(p.b, 66, A.b + 62, o).forEach((q, i) => dice(g, q, 1.75 + i * 0.12)); sitio(p.c, 66, B.b + 62, o).forEach((q, i) => dice(g, q, 2.9 + i * 0.16))
  })

  // el término va parado en el borde; cada tercio que engorda suelta un renglón hacia el pecho
  pecho('margen', { hold: 4.4, que: 'El término está parado en el borde izquierdo; cada parte que engorda empuja un renglón de la definición hacia el pecho', a: 'criterio', b: 'saber a quién|no darle|la hora' }, (g, t, p) => apoyo(g, () => {
    const T = [0.75, 1.45, 2.1], c = cajaDe(p.a, 1495, 938, { a: 'd', s: 206, an: 1130 }), e = T.map(q => va(t, q, 0.3)), R = sitio(p.b, 268, 1498, { a: 'i', an: 745, s2: 124, sg: 'borde', abajo: true, voces: { paso: { w: 640 } } })
    acostado(g, () => letras(g, c.T, 1495, 938, c.st, (i, n) => ({ w: mix(290, 880, e[floor(i * 3 / n)]) }), { a: 'd', fija: true }), { lado: -1 })
    g.recorta(q => q.rect(236, 900, 844, 800), () => R.forEach(q => pon(g, q.T, q.x - 800 * (1 - va(t, (T[q.i] ?? 2.1) + 0.05, 0.36)), q.b, q.st)))
  }))

  // la definición larga pierde palabras; las que quedan crecen y engordan hasta que alcanza con el término
  define('seconvierte', { pal: 'tiza', hold: 5.6, que: 'Una definición larga pierde palabras de a dos; las que quedan crecen y engordan hasta que alcanza con una sola', a: ['escribirle|otra vez|al que no|contestó,|sin reproches', 'escribirle|otra vez|al que no|contestó', 'escribirle|otra vez', 'otra|vez'], b: 'retomar' }, (g, t, p) => {
    const T = [0, 1.9, 2.7, 3.35], fin = 4, n = p.a.length, j = min(n, T.filter(q => ya(t, q)).length) - 1, W = [300, 450, 640, 880], ley = s => s.replace(/[^\p{L}\p{N}]/gu, ''), pone = i => sitio(todas(p.a[i]), 62, 915, { a: 'i', an: 950, s: 170, justo: true, alto: 1280, voces: { fuerte: { w: W[i], an: 100, ls: -0.035 } } })
    if (ya(t, fin)) { tintas(g, fin); return fila(g, p.b, 62, 1018, 590, 620) }
    const B = pone(j); if (!j) { let k = 0; return B.forEach((q, i) => dice(g, q, k = i ? k + 0.13 : 0)) }
    const A = pone(j - 1), k = va(t, T[j] + 0.16, 0.34), kb = va(t, T[j] + 0.06, 0.26); B.forEach(q => { const i = A.findIndex(a => ley(a.T) === ley(q.T)), a = i < 0 ? q : A.splice(i, 1)[0], z = entre(a, q, k); pon(g, q.T, z.x, mix(a.b, q.b, kb), z.st) }) // primero cambian de renglón, después crecen
  })

  // el término queda fijo y su definición pasa por debajo como una cinta, siempre del mismo ancho; la última frena
  pecho('porpartes', { hold: 5.2, que: 'El término está fijo y la definición pasa por debajo en tres frases del mismo ancho; la última llega frenando', a: 'guion', b: ['cómo hablás', 'qué preguntás', 'dónde frenás'] }, (g, t, p) => apoyo(g, () => {
    const c = palabra(g, p.a, 540, 1190, { s: 262, an: 900 }), T = [0.6, 1.75, 2.9], D = [0.3, 0.34, 0.95], n = p.b.length, L = c.w + 90, X = p.b.reduce((a, _, i) => a + pr(t, T[i], D[i], i < n - 1 ? 'io5' : 'out5'), 0)
    g.recorta(q => q.rect(c.x0 - 14, 1300, c.w + 28, 230), () => p.b.forEach((s, i) => { const st = est('paso', { w: 620, an: 88 }), z = { ...st, s: 100 * c.w / largoT(s, st) }, x = c.x0 + L * (i + 1 - X); if (x < 1080 && x > -L) pon(g, s, x, 1452, z) }))
  }))

  // un borde de tinta cruza el cuadro: de cada lado la misma frase dice lo contrario
  define('contrario', { pal: 'tiza', hold: 4.4, que: 'La misma frase tiene dos definiciones: un borde cruza el cuadro, da vuelta las tintas y del otro lado se lee la opuesta', a: 'hacer|seguimiento|es', b: 'molestar', c: 'acordarte' }, (g, t, p) => {
    const P = g.P, x = 1080 * (1 - pr(t, 1.9, 0.7, 'io5')), lado = (x0, x1, pal, s) => { if (x1 - x0 < 1) return; g.P = pal; g.recorta(c => c.rect(x0 || -20, -20, x1 - (x0 || -20) + (x1 === 1080 ? 20 : 0), 1960), () => { g.fondo()
      sitio(p.a, 62, 285, { a: 'i', an: 950, s2: 190, sg: 'borde', arriba: true }).forEach((q, i) => dice(g, q, i * 0.14)); const c = cajaDe(s, 62, 0, { a: 'i', s: 330, an: 950, voz: 'apurada' }); dice(g, { ...deCaja(c), b: 1545, st: { ...c.st, sy: 1.9 } }, 0.75) }) }
    lado(0, x, P, p.b); lado(x, 1080, alReves(P), p.c); g.P = P
  })

  // término y explicación arrancan midiendo lo mismo; se corrigen y el bloque toma la forma de lo que nombra
  define('ancho', { pal: 'manteca', hold: 5.4, que: 'Término y definición miden lo mismo de ancho; después cada renglón se angosta, el bloque queda con forma de embudo y la última palabra se escapa por abajo', a: 'embudo', b: 'por dónde|se te|van' }, (g, t, p) => {
    const L = [p.a, ...p.b.split('|')], n = L.length, T = L.map((_, i) => i ? 0.1 + 1 * (i / (n - 1)) ** 0.9 : 0), k = va(t, 1.95, 0.5)
    const arma = cae => { let y = 0; const Q = L.map((s, i) => { const st = est('fuerte', { an: cae || s.length > 5 ? 75 : s.length > 3 ? 100 : 125, w: i ? 460 : 880, s: 100 }), W = 950 * (cae ? mix(1, 0.25, (i / (n - 1)) ** 0.95) : 1); st.s = min(560, 100 * W / largoT(s, st)); const q = perfil(s, st), x = 540 - largoT(s, st) / 2; y += q.top * st.s; const r = { T: s, x, b: y, w: W, st }; y += max(0, q.bot) * st.s + 34; return r }); return Q.map(q => ({ ...q, b: q.b + 285 + max(0, (1275 - y) * 0.35) })) }
    const A = arma(false), B = arma(true), Q = A.map((q, i) => entre(q, B[i], k)); Q.forEach((q, i) => dice(g, q, T[i])); if (t < 2.7) return
    const z = Q[n - 1]; g.recorta(c => c.rect(0, z.b + 8, 1080, 1920), () => { for (let j = floor((t - 2.7) / 0.5), i = max(0, j - 3); i <= j; i++) { const u = t - 2.7 - i * 0.5; sangra(g, () => pon(g, z.T, z.x, z.b + 1500 * u * u, z.st)) } })
  })

  // la definición tiene un blanco: cada uno lo llena con lo que vende
  pecho('tuya', { hold: 5, que: 'La definición queda con un blanco al final y se llena con lo que vende cada uno; lo demás no cambia', a: 'tu lead ideal es|quien ya probó', b: ['una dieta', 'un curso', 'otro setter'] }, (g, t, p) => apoyo(g, () => {
    const T = [1.15, 2.3, 3.45], j = T.filter(q => ya(t, q)).length - 1, C = p.b.map(s => cajaDe(s, 95, 1385, { a: 'i', s: 190, an: 890 })), w = p.b.reduce((a, _, i) => mix(a, C[i].w, va(t, T[i], 0.25)), 890)
    sitio(p.a, 95, 1105, { a: 'i', an: 890, s2: 106, sg: 'borde', arriba: true, voces: { paso: { w: 620 } } }).forEach((q, i) => dice(g, q, 0.05 + i * 0.12)); g.rect(95, 1482, w * pr(t, 0.6, 0.35, 'io5'), 14, 0, g.P.tx)
    const c = C[max(0, min(j, C.length - 1))]; if (j >= 0) pon(g, c.T, c.x0, c.base, c.st, { c: g.P.ac }); T.forEach((q, i) => i < C.length && barre(g, { ...C[i], x1: max(C[i].x1, i ? C[i - 1].x1 : 0), y0: 1315, y1: 1455 }, q, { c: g.P.ac, m: 6 }))
  }))

  // la aclaración honesta llega chica y tarde, y el término cumple: se dobla
  define('chiste', { pal: 'bermellon', hold: 4.8, que: 'Una definición seria en grande; abajo entra la aclaración honesta, chica, y el término se dobla como lo que dice ser', a: 'flexible:', b: 'contesta|cuando|puede', c: '(o cuando se acuerda)' }, (g, t, p) => {
    const k = va(t, 2.75, 0.55), c = cajaDe(p.a, 62, 390, { a: 'i', s: 290, an: 950 }), h = 0.5
    letras(g, c.T, 62, 390, c.st, (i, n) => { const u = i / (n - 1) * 2 - 1; return { dy: k * h * (1 - u * u), r: atan(-4 * h * c.st.s * u / c.w) * k } }, { a: 'i', fija: true })
    sitio(p.b, 62, 610, { a: 'i', an: 950, s2: 218, sg: 'borde', arriba: true, voces: { paso: { w: 560 } } }).forEach((q, i) => dice(g, { ...q, b: q.b + 110 * k * (1 - i * 0.12) }, 0.5 + i * 0.26)); sitio(todas(p.c, '~'), 1018, 1545, { a: 'd', an: 950, s2: 96, abajo: true }).forEach((q, i) => dice(g, q, 2.05 + i * 0.12))
  })

  // dos datos sueltos en las puntas de la franja se atraen; al tocarse, la franja se abre y abajo está lo que forman
  pecho('suma', { hold: 4.2, que: 'Dos datos llegan de las puntas de la franja, chocan, y con el golpe la franja se abre: abajo está lo que forman juntos', a: 'qué dijo', b: 'y cuándo', c: 'ficha' }, (g, t, p) => {
    const st = est('fuerte', { s: 128, an: 80, w: 760 }), wa = largoT(p.a, st), wb = largoT(p.b, st), e = min(1, 900 / (wa + wb)), T0 = 1.55, q = pr(t, T0 - 0.3, 0.3, 'in'), k = va(t, T0, 0.4), z = { ...st, s: 128 * e }, u = t - T0, ap = u > 0 && u < 0.16 ? 0.12 * sin(PI * u / 0.16) : 0, gap = 32 * va(t, T0 + 0.1, 0.25)
    const m = 540 + (wa - wb) * e / 2, y0 = mix(1290 - 95 * pr(t, 0.05, 0.4, 'expo'), 1090, k), y1 = mix(1290 + 95 * pr(t, 0.05, 0.4, 'expo'), 1510, k), y = mix(1290, 1168, k) + 45 * e
    cinta(g, y0, y1, 'bermellon', () => { const ent = 1 - pr(t, 0.2, 0.4, 'out5'), xa = mix(24, m - wa * e - gap / 2, q) - 600 * ent, xb = mix(1056 - wb * e, m + gap / 2, q) + 600 * ent, sq = { ...z, sx: 1 - ap }
      sangra(g, () => { pon(g, p.a, xa + wa * e * ap, y, sq); pon(g, p.b, xb, y, sq) }); if (k > 0) { const c = cajaDe(p.c, 540, 1375, { s: 300, an: 930 }); pon(g, c.T, c.x0, c.base + 230 * (1 - k), { ...c.st, w: mix(500, 880, va(t, T0 + 0.12, 0.3)), sx: 1 }) } })
  })

  // el término espera aplastado en el techo; cuando la definición terminó, los altos se dan vuelta
  define('prensa', { pal: 'tiza', hold: 4.6, que: 'El término queda aplastado en el techo mientras la definición llena el cuadro; al terminar se dan vuelta los altos y queda él solo', a: ['dato', 'lo que', 'tu setter', 'no anotó'] }, (g, t, p) => {
    const n = p.a.length, uno = p.a.map((_, i) => i ? 0 : 1); tintas(g, 3.3)
    prensa(g, p.a, { tt: [...[0, 0.75, 1.25, 1.75].slice(0, n), 3.2], altos: [uno, ...p.a.slice(1).map((_, j) => p.a.map((_, i) => i > j + 1 ? 0 : i ? (i === j + 1 ? 4.4 : 3) : 1)), uno] })
  })

  // la pregunta es una franja; se encoge hasta envolver solo el término, y la respuesta entra debajo sin franja
  pecho('pregunta', { hold: 4.6, que: 'La franja con la pregunta se encoge hasta envolver solo el término, que queda como un bloque; la definición entra debajo', a: '¿qué es un', b: 'clon', c: 'contesta como vos,|#sin_vos' }, (g, t, p) => {
    const Q = sitio(`${p.a} #${p.b.replace(/ /g, '_')}`, 490, 1190, { an: 830, s: 178, s2: cl(700 / p.b.length, 64, 112), sg: 'borde', voces: { paso: { w: 560 }, fuerte: { an: 100 } } }), c = Q[Q.length - 1], k = va(t, 1.45, 0.4), m = va(t, 1.95, 0.35), al = 200 * pr(t, 0.05, 0.4, 'expo'), dx = (95 - c.x + 34) * m, y = 1190 - 28 * m
    const x0 = mix(-20, c.x - 34, k) + dx, x1 = mix(1100, c.x + c.w + 34, k) + dx
    g.rect(x0, y - al / 2, x1 - x0, al, 0, V9.PAL.bermellon.bg); g.recorta(r => r.rect(x0, y - al / 2, x1 - x0, al), () => { const o = { c: V9.PAL.bermellon.tx }; Q.forEach((q, i) => (i === Q.length - 1 || k < 1) && dice(g, { ...q, x: q.x + dx, b: q.b + y - 1190 }, 0.2 + i * 0.12, o)); if (k < 1) dice(g, { T: '?', x: c.x + c.w + 6, b: c.b, st: { ...est('paso', { s: 178, w: 560 }) } }, 0.75, o) })
    apoyo(g, () => sitio(p.c, 95, 1300, { a: 'i', an: 890, s: 215, s2: 100, sg: 'borde', arriba: true, voces: { paso: { w: 620 } } }).forEach((q, i) => dice(g, q, [2.35, 2.55, 2.68, 3.1][i] ?? 3.2)))
  })

  // de cada palabra en inglés baja su traducción; en castellano quedan en el orden inverso
  pecho('traduccion', { hold: 4.4, que: 'El término en inglés va arriba en fina; de cada palabra baja su traducción y abajo se lee la frase en castellano', a: 'show rate', b: 'aparecen', c: 'cuántos' }, (g, t, p) => apoyo(g, () => {
    const E = sitio(todas(p.a, '~'), 95, 1125, { a: 'i', an: 890, s2: 130, voces: { bajito: { w: 330 } } }), z = { a: 'i', an: 890 }, F = [deCaja(cajaDe(p.b, 95, 1428, { ...z, s: 225 })), deCaja(cajaDe(p.c, 95, 1262, { ...z, voz: 'paso', w: 640, s: 138 }))], T = [0.95, 1.95]
    E.forEach((q, i) => dice(g, q, 0.05 + i * 0.16, { o: ya(t, T[i]) ? 0.6 : 1 })); const s = E[0]
    g.recorta(c => c.rect(0, s.b + 0.08 * s.st.s, 1080, 800), () => F.forEach((q, i) => { const e = E[min(i, E.length - 1)], k = va(t, T[i], 0.55); if (k > 0) pon(g, q.T, ...(v => [v.x, v.b, v.st])(entre({ ...q, x: e.x, b: e.b, st: { ...q.st, s: e.st.s * 0.8, w: 330, an: 90 } }, q, k))) }))
  }))

  // tres maneras de decir lo mismo, cada una más corta y más gruesa; la última se ordena sola
  define('niveles', { pal: 'vino', hold: 5.2, que: 'Tres definiciones, cada una más corta y más gruesa que la de arriba; la última es una palabra y sus letras se ordenan', a: ['un lugar con tus chats,|tus notas y tus fechas', 'un lugar|para todo'], b: 'orden' }, (g, t, p) => {
    const T = [0, 1.7], o = { a: 'i', an: 950, justo: true, arriba: true }, k = [va(t, 1.7, 0.3), va(t, 2.9, 0.3)], y = [285, 590], s = [104, 185], w = [[430, 230], [820, 400]]
    p.a.slice(0, 2).forEach((f, i) => { const Q = sitio(f, 62, y[i], { ...o, s2: s[i], voces: { paso: { w: w[i][0], an: 95 } } }); Q.forEach((q, j) => ya(t, T[i] + j * [0.11, 0.17][i]) && pon(g, q.T, q.x, q.b, deAncho(q.T, { ...q.st, w: mix(...w[i], k[i]) }, q.w))) })
    if (ya(t, 2.9)) verbo(g, 62, 1390, p.b, { gesto: 'alinea', a: 'i', s: 420, an: 1010, t0: 3.35 })
  })

  // el término ya estaba escrito adentro de su definición: los renglones se corren hasta que sus letras caen en la misma raya vertical
  define('raya', { pal: 'tiza', hold: 5, que: 'La definición se lee en cuatro renglones; cada uno se corre hasta que una letra suya cae en la misma vertical, y esas letras engordan: ahí estaba el término', a: 'alguien|que|ya|pidió info', b: 'lead' }, (g, t, p) => {
    const R = p.a.split('|'), llana = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(), I = R.map((s, i) => max(0, [...s].findIndex(c => llana(c) === llana(p.b[i] ?? '')))), m = R.length, pega = 1.42
    // cuerpo con el que entran, ya corridos y con la letra elegida gruesa, el renglón que más sale a cada lado
    const lee = est('paso', { s: 100, w: 520, an: 92 }), fina = { ...lee, w: 270, an: 78 }, gorda = est('fuerte', { s: 100 * pega, w: 900, an: 112 }), izq = R.map((s, i) => largoT([...s].slice(0, I[i]).join(''), fina)), der = R.map((s, i) => largoT([...s].slice(I[i] + 1).join(''), fina)), g0 = max(...R.map((s, i) => largoT([...s][I[i]], gorda)))
    const s = min(255, 100 * 950 / (max(...izq) + g0 + max(...der) + 12), 100 * 950 / max(...R.map(q => largoT(q, lee)))), eje = 62 + (max(...izq) + 6 + g0 / 2) * s / 100, T = R.map((_, i) => 1.75 + i * 0.14), kg = va(t, T[m - 1] + 0.5, 0.36), al = min(345, 1300 / m); let n = 0
    R.forEach((q, i) => { const t0 = n * 0.16; n += q.split(' ').length; if (!ya(t, t0)) return; const k = pr(t, T[i], 0.42, 'io5'), st = { ...lee, s }, base = 960 - (m - 1) * al / 2 + i * al + 0.3 * s, fn = j => j === I[i] ? { w: mix(520, 900, kg), an: mix(92, 112, kg), s: mix(1, pega, kg) } : { w: mix(520, 270, kg), an: mix(92, 78, kg) }
      const cx = letras(g, q, 0, -3000, st, fn, { a: 'i' }).letras[I[i]].cx, x = mix(62, eje - cx, k) // fuera del cuadro letras() mide y no pinta
      letras(g, q, x, base - 0.35 * s, st, fn, { a: 'i' }) })
  })

  // la definición se dice mal, frena, borra la última palabra y la corrige; la nueva vuelve a entrar una y otra vez
  pecho('hastaque', { hold: 5, que: 'La definición sale mal, frena, borra la última palabra y la corrige; la nueva cumple y se vuelve a decir', a: 'un sistema es|algo que', b: 'comprás', c: 'repetís' }, (g, t, p) => apoyo(g, () => {
    const o = { a: 'i', s: 215, an: 890 }, L = [...p.b], m = floor((t - 1.75) / 0.055), T = [2.6, 3.2, 3.8], j = T.filter(q => ya(t, q)).length - 1
    sitio(p.a, 95, 1110, { a: 'i', an: 890, s2: 122, sg: 'borde', arriba: true, voces: { paso: { w: 560 } } }).forEach((q, i) => dice(g, q, [0.05, 0.2, 0.55, 0.75, 0.9][i] ?? 1))
    if (j < 0) { const c = cajaDe(p.b, 95, 1415, { ...o, voz: 'paso', w: 620 }); if (ya(t, 1.05)) pon(g, L.slice(0, L.length - cl(m + 1, 0, L.length)).join(''), c.x0, c.base, c.st) } else { const c = cajaDe(p.c, 95, 1415, o), u = t - T[j]; dice(g, { ...deCaja(c), b: c.base + (j ? 30 * sin(PI * cl(u / 0.2)) : 0) }, T[j]) }
  }))
}
