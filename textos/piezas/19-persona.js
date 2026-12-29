// 19 · Alrededor de la persona: la letra usa el lugar que deja su cuerpo. Todas van sobre su plano
{ const { pieza, familia, escalon, letras, verbo, palabra, fila, acostado, sangra, enCapa, est, pon, ajusta, largoT, renglones, sinMarcas, imprenta, bz, punto, parcial, curva, ya, pr, mix, cl } = V9, { sin, PI, min, max, abs } = Math
  familia('persona', 'Alrededor de la persona', 'La letra usa el lugar que deja su cuerpo: a los lados de la cabeza, arriba, en el pecho y a lo alto del borde')

  // ── lo común del archivo ── a la altura de la frente queda lugar a los dos lados (x 65–255 y 825–1015); en las orejas, solo para una palabra acostada
  const IZ = 65, DE = 1015, CR = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CR(cl((t - t0) / d))
  const llena = (T, st, an, tope = 1e3) => ({ ...st, s: min(tope, st.s * an / largoT(T, st)) })       // cuerpo justo para ocupar `an`
  const entre = (A, B, k) => { const q = { ...A }; for (const c of ['s', 'w', 'an', 'ls']) q[c] = mix(A[c], B[c], k); return q } // de una voz a la otra
  // el mismo cuerpo para todas las palabras de los costados: el que deja entrar a la más larga
  const parejo = (Ts, st, an = 208) => ({ ...st, s: min(st.s, ...Ts.map(T => ajusta(T, { ...st, an: 75 }, an).s)), an: min(...Ts.map(T => ajusta(T, st, an).an)) })
  const lado = (g, T, d, y, st, o) => pon(g, T, d ? DE - largoT(T, st) : IZ, y + 0.35 * st.s, st, o)   // d: 0 izquierda, 1 derecha
  // sombra ancha y baja: en la remera no se ve y en un plano claro sostiene la letra blanca
  const persona = (n, def, fn) => pieza('t-persona-' + n, 'persona', { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })

  // cuando entra la voz ajena, lo suyo se queda sin cuerpo
  persona('triangulo', { hold: 3.6, que: 'Escalón: una palabra corta a cada lado de la frente y la fuerte cruza el pecho; con ese golpe las de arriba se afinan', a: ['tu', 'cara'], b: 'otra voz' }, (g, t, p) => {
    const st = parejo(p.a, est('fuerte', { s: 142, an: 100 })), q = entre(st, { ...st, w: 300, an: min(100, st.an + 15) }, va(t, 1.3, 0.35))
    p.a.forEach((T, i) => ya(t, i * 0.32) && lado(g, T, i, 420, q))
    if (ya(t, 1.25)) g.en(540, 1300, { s: 1 + 0.4 * (1 - pr(t, 1.25, 0.5, 'expo')) }, () => palabra(g, p.b, 0, 0, { s: 290, an: 950, seca: true }))
  })

  // el ancho es la velocidad: la apurada ya está arriba cuando la otra recién asoma
  persona('lomos', { hold: 4.6, que: 'Escalón: dos palabras acostadas trepan por los bordes; «publicás» llega de un tirón y «contestás», ancha y pesada, tarda tres segundos', a: 'publicás', b: 'contestás' }, (g, t, p) => acostado(g, () => {
    const A = ajusta(p.a, est('apurada', { s: 158 }), 900), B = ajusta(p.b, est('fuerte', { s: 150 }), 1000), a = largoT(p.a, A), b = largoT(p.b, B)
    pon(g, p.a, mix(-a, 1240 - a / 2, pr(t, 0.05, 0.6)), 188, A); pon(g, p.b, mix(150 - b, 1240 - b / 2, pr(t, 0.05, 3.3, 'out2')), 1012, B)
  }))

  // se abre desde el medio de su cabeza
  persona('corona', { hold: 3.8, que: 'Escalón: un renglón fino y apretado encima de la cabeza engorda y se ensancha de adentro hacia afuera hasta tocar los dos bordes', a: 'todo sos vos' }, (g, t, p) => {
    const st = llena(p.a, est('fuerte'), 950, 175)
    letras(g, p.a, 540, 258, st, (i, n) => { const k = va(t, 0.95 + 0.4 * abs(2 * i / (n - 1) - 1), 0.45); return { w: mix(300, st.w, k), an: mix(75, st.an, k), s: mix(0.88, 1, k) } })
  })

  // cada letra baja por su costado: la cara nunca se tapa
  persona('baja', { hold: 4.4, que: 'Verbo: la frase está arriba de la cabeza; las letras bajan por los dos costados, primero las de las puntas, y se vuelven a armar en el pecho', a: 'bajalo|a tierra' }, (g, t, p) => {
    const L = p.a.split('|'), todo = L.join(' '), A = llena(todo, est('fuerte', { an: 90 }), 950, 170), nada = () => ({ o: 0 }), arriba = letras(g, todo, 540, 258, A, nada).letras
    let j = 0; L.forEach((T, f) => { const B = ajusta(T, est('fuerte', { s: 215 }), 950), abajo = letras(g, T, 540, 1200 + f * 195, B, nada).letras, n = abajo.length; if (f) j++
      ;[...T].forEach((ch, i) => { const a = arriba[j++], b = abajo[i], x = f ? 940 : 72, k = pr(t, 1.1 + (f ? n - 1 - i : i) * 0.09, 0.78, 'in2'); if (!a || ch === ' ') return
        const [X, Y] = k <= 0 ? [a.x0, a.base] : punto(curva([[a.x0, a.base], [f ? 905 : 105, 345], [x, 620], [x, 960], [b.x0, b.base]]), k); pon(g, ch, X, Y, entre(A, B, pr(k, 0.8, 0.2, 'lin'))) }) })
  })

  // como un reloj: donde está la voz, la letra pesa
  persona('rodea', { hold: 5, que: 'Voz: la frase le da la vuelta a la cabeza, izquierda, arriba y derecha; pesa donde va la voz y remata en el pecho', a: ['te|ven', 'todos los días', 'y les|habla'], b: 'un|#desconocido' }, (g, t, p) => {
    const T = [[0, 0.2], [0.75, 0.93, 1.08], [1.65, 1.78, 1.92]], fin = [0.75, 1.65, 2.75], z = parejo(renglones([p.a[0], p.a[2]]).map(l => l.map(w => w.T).join(' ')), est('fuerte', { s: 118, an: 90 }))
    p.a.forEach((s, i) => { let n = 0; const G = i === 1 ? ajusta(s, est('fuerte', { s: 136, an: 100 }), 840) : z, st = entre(G, { ...G, w: 380, an: min(100, G.an + 12) }, va(t, fin[i], 0.3))
      s.split('|').forEach((l, f) => { const w0 = largoT(l, st); let X = i === 1 ? 540 - w0 / 2 : i ? DE - w0 : IZ; l.split(' ').forEach(w => { const t0 = T[i][n] ?? T[i][T[i].length - 1] + 0.12; n++; if (ya(t, t0)) pon(g, w, X, i === 1 ? 292 : 440 + f * st.s * 0.98, { ...st, w: mix(420, st.w, pr(t, t0, 0.12)) }); X += largoT(w + ' ', st) + st.ls * st.s }) }) })
    escalon(g, 540, 1300, p.b, { an: 950, s: 260, s2: 130, sg: [0, 0], tt: [2.75, 3.1] })
  })

  // arriba de la pila siempre terminás vos
  persona('empuja', { hold: 4, que: 'Escalón: los «dm» entran por la izquierda y se apilan hasta los ojos; arriba cae «vos» y hunde la columna un renglón entero', a: ['dm', 'dm', 'dm', 'dm', 'dm'], b: 'vos' }, (g, t, p) => {
    const tt = [0, 0.42, 0.76, 1.04, 1.27], T0 = 2.05, n = p.a.length, al = 152, hunde = al * pr(t, T0 + 0.1, 0.16, 'out'), A = { ...parejo(p.a, est('paso', { s: 126, w: 480 })), sy: 1.25 }, B = { ...ajusta(p.b, est('fuerte', { s: 150 }), 215), sy: 1.25 }
    p.a.forEach((T, i) => { const t0 = tt[i] ?? 1.27 + (i - 4) * 0.18; if (ya(t, t0)) sangra(g, () => pon(g, T, mix(i ? -210 : IZ, IZ, pr(t, t0, 0.2)), 1430 - i * al + hunde, A)) })
    if (ya(t, T0)) sangra(g, () => pon(g, p.b, IZ, 1430 - n * al + hunde - 260 * (1 - pr(t, T0, 0.1, 'in2')), B))
  })

  // sale recién la segunda vez, cuando ya lo estás mirando
  persona('susurra', { hold: 4.2, que: 'Verbo: al costado de la boca «psst» se asoma, se esconde y vuelve a salir; el secreto queda dicho por lo bajo en el pecho', a: 'psst', b: '~nadie ~leyó|~ese ~chat' }, (g, t, p) => {
    verbo(g, IZ, 985, p.a, { gesto: 'asoma', a: 'i', s: 236, an: 215, voz: 'bajito', w: 400, t0: 0.1 })
    escalon(g, DE, 1330, p.b, { a: 'd', an: 900, s2: 190, sg: 'borde', voces: { bajito: { w: 330 } }, tt: [1.95, 2.13, 2.5, 2.62] })
  })

  // lo aprietan desde arriba y desde abajo; cuanto más cerca, más fuerte
  persona('medida', { hold: 4.2, que: 'Escalón: una palabra arriba y otra en el pecho se le vienen encima, engordan hasta casi tocarlo y vuelven a su lugar', a: 'leads', b: 'setters' }, (g, t, p) => {
    const k = pr(t, 0.95, 0.42, 'io5') * (1 - pr(t, 2.15, 0.7, 'io5')), voz = s => entre(est('fuerte', { s, w: 380, an: 82 }), est('fuerte', { s }), k)
    const A = ajusta(p.a, voz(148), 950), B = ajusta(p.b, voz(238), 950), c = (T, y, st) => pon(g, T, 540 - largoT(T, st) / 2, y, st)
    c(p.a, mix(252, 326, k), A); if (ya(t, 0.3)) c(p.b, mix(1490, 1278, k), B)
  })

  // «des» sale por la izquierda y lo que queda a la vista es lo contrario
  persona('desborda', { hold: 4.8, que: 'Verbo: la palabra del pecho no entra en la pantalla y se corre despacio; cuando frena, «des» quedó afuera', a: 'des·confianza' }, (g, t, p) => sangra(g, () => {
    const [a, b = ''] = p.a.split('·'), T = a + b, n = [...a].length, st = llena(b, est('fuerte', { an: 86 }), 965), k = pr(t, 0.7, 2.9, 'sua')
    letras(g, T, mix(IZ, 57 - largoT(a, st) - 0.3 * st.s, k), 1300, st, i => i === n - 1 ? { aire: 0.3 * k } : {}, { a: 'i' })
  }))

  // cada voz insiste en su costado; el pecho espera la suya
  persona('discusion', { hold: 4.6, que: 'Voz: a la izquierda insisten en fina, a la derecha contestan gruesas, y cuando el pecho dice lo suyo los costados se callan', a: ['~¿más?', 'no', '~¿más?', 'no'], b: 'basta de|#sumar' }, (g, t, p) => {
    const tt = [0, 0.55, 1.15, 1.6], L = p.a.map(sinMarcas), F = parejo(L.filter((_, i) => i % 2 === 0), est('bajito', { s: 124, w: 400 })), G = est('fuerte', { s: 128 })
    if (!ya(t, 2.45)) L.forEach((T, i) => ya(t, tt[i] ?? 1.6 + (i - 3) * 0.4) && lado(g, T, i % 2, 410 + (i >> 1) * 130, i % 2 ? ajusta(T, G, 200) : F, { c: i % 2 ? undefined : g.P.ac }))
    escalon(g, 540, 1300, p.b, { an: 950, s: 270, s2: 130, sg: [0, 0], tt: [2.45, 2.6, 2.95] })
  })

  // el volumen recorre el nombre; cuando llega al final, el tema cuelga de ahí
  persona('nombre', { hold: 4.4, que: 'Escalón: el nombre está en fina y la voz le da cuerpo letra por letra; del final del apellido se descuelga a qué se dedica', a: 'Sofía|Martínez', b: 'setters y sistemas' }, (g, t, p) => {
    const L = p.a.split('|'), n0 = [...L.join('')].length, T1 = 0.4 + n0 * 0.055; let m = 0, fin = null
    L.forEach((T, f) => { const st = ajusta(T, est('fuerte', { s: 205 }), 950), m0 = m; m += [...T].length; fin = letras(g, T, IZ, 1160 + f * 172, st, i => { const k = pr(t, 0.4 + (m0 + i) * 0.055, 0.35, 'expo'); return { w: mix(290, st.w, k), an: mix(88, st.an, k) } }, { a: 'i' }) })
    const st = ajusta(p.b, est('paso', { s: 104, w: 380 }), 900), der = max(fin.x1, IZ + largoT(p.b, st)); let X = der - largoT(p.b, st)
    p.b.split(' ').forEach((w, i) => { const k = pr(t, T1 + 0.25 + i * 0.16, 0.3, 'out5'); g.recorta(c => c.rect(0, fin.base + 14, 1080, 400), () => pon(g, w, X, fin.base + 116 - 125 * (1 - k), st)); X += largoT(w + ' ', st) + st.ls * st.s })
  })

  // cada peso nuevo entra por los hombros y aplasta a los de abajo
  persona('carga', { hold: 3.8, que: 'Prensa: tres renglones le caen sobre los hombros, uno por golpe; cada uno aplasta a los que ya tenía y hunde un poco más el bloque', a: ['contratar', 'formar', 'corregir'] }, (g, t, p) => {
    const tt = p.a.map((_, i) => i * 0.95), k = tt.map((q, i) => i ? imprenta(t, q, 0.24) : 1), peso = k.map((v, i) => v * k.slice(i + 1).reduce((a, q) => a * mix(1, 0.4, q), 1)), W = peso.reduce((a, b) => a + b, 0)
    const y1 = 1440 + k.slice(1).reduce((a, v) => a + 28 * v, 0), y0 = 1090 + k.slice(1).reduce((a, v) => a + 14 * v, 0); let Y = y1
    p.a.forEach((T, i) => { const h = (y1 - y0) * peso[i] / W; fila(g, T, IZ, DE, Y - h, h - 9 * cl(h / 30)); Y -= h })
  })

  // el grito pasa por delante y en el pecho queda el eco, que se va quedando sin voz
  persona('telon', { hold: 2.8, que: 'Verbo: la palabra gigante cruza el cuadro en un parpadeo y lo tapa; en el pecho queda chica, y se afina como un eco', a: 'ojo' }, (g, t, p) => {
    const st = est('fuerte', { s: 2300 }), w = largoT(p.a, st), k = pr(t, 0.3, 0.16, 'lin'), q = ajusta(p.a, est('fuerte', { s: 200 }), 900), e = pr(t, 0.75, 1.1, 'sua')
    if (k > 0 && k < 1) sangra(g, () => pon(g, p.a, mix(1080, -w, k), 1560, st)); const z = { ...q, w: mix(q.w, 260, e), an: mix(q.an, 80, e) }; if (k > 0.6) pon(g, p.a, 540 - largoT(p.a, z) / 2, 1350, z)
  })

  // sale de la palabra, sube por el costado y dobla hacia él
  persona('apunta', { hold: 4, que: 'Verbo: de la palabra del pecho sale una flecha de trazo recto, sube por el costado y termina señalándolo a él', a: 'el problema|era #yo' }, (g, t, p) => {
    const c = escalon(g, DE, 1310, p.a, { a: 'd', an: 880, minimo: 950, s: 400, s2: 142, sg: [0, 1], tt: [0, 0.14, 0.5, 0.8] }).palabras.at(-1), k = pr(t, 1.6, 0.6, 'io5'); if (k <= 0) return
    const e = 30, x = DE - 15, pts = parcial([[x, c.y0 - 26], [x, 700], [874, 700]], 0, k), [X, Y, a] = [...pts.at(-1).slice(0, 2), k > 0.95 ? PI : -PI / 2], q = g.c, m = 66, ala = s => q.lineTo(X + m * Math.cos(a + s * 2.36), Y + m * sin(a + s * 2.36))
    q.save(); q.strokeStyle = g.P.tx; q.lineWidth = e; q.lineJoin = 'miter'; q.beginPath(); pts.forEach(([u, v], i) => i ? q.lineTo(u, v) : q.moveTo(u, v)); q.stroke(); q.beginPath(); ala(1); q.lineTo(X, Y); ala(-1); q.stroke(); q.restore()
  })

  // arriba pasan los días; abajo no pasa nada
  persona('prueba', { hold: 4.6, que: 'Relevo: arriba de la cabeza el día cambia por corte y pesa cada vez más; en el pecho la respuesta es siempre la misma y ni se inmuta', a: 'día', b: ['uno', 'dos', 'cinco'], c: 'sin respuesta' }, (g, t, p) => {
    const tt = [0, 1.35, 2.5], i = p.b.reduce((m, _, j) => ya(t, tt[j] ?? 2.5 + (j - 2) * 0.8) ? j : m, 0), u = p.b.length > 1 ? i / (p.b.length - 1) : 1, d = est('paso', { s: 158 }), xd = 190, w = largoT(p.a, d) + 40
    pon(g, p.a, xd, 300, d); const voz = v => est('fuerte', { s: 158, w: mix(480, 880, v), an: mix(85, 125, v) }); pon(g, p.b[i], xd + w, 300, ajusta(p.b[i], voz(u), DE - xd - w))
    if (ya(t, 0.45)) { const st = ajusta(p.c, est('bajito', { s: 190, w: 330 }), 900); pon(g, p.c, 540 - largoT(p.c, st) / 2, 1350, st, { c: g.P.ac }) }
  })

  // el de la izquierda es el que hace; al cambiar de lado se cambia quién busca a quién
  persona('intercambia', { hold: 4.8, que: 'Relevo: las palabras de los costados se cambian de lado por arriba de la cabeza, y con el cambio se da vuelta la del pecho', a: ['vos', 'leads'], b: ['perseguís', 'te escriben'] }, (g, t, p) => {
    const k = pr(t, 1.9, 0.7, 'io5'), A = parejo(p.a, est('fuerte', { s: 128, an: 100 })), B = { ...A, w: 380, an: min(100, A.an + 12) }, y = 445
    p.a.forEach((T, i) => { const st = entre(i ? B : A, i ? A : B, k), w = largoT(T, st), e = i ? 1 - k : k, X = mix(IZ, DE - w, e), alto = i ? 142 : 238; if (ya(t, i * 0.75)) pon(g, T, X, y - alto * min(1, 1.5 * sin(PI * e)), st) })
    const j = +ya(t, 2.25); if (ya(t, 0.35)) palabra(g, p.b[j], 540, 1300, { s: 260, an: 950, t0: j ? 2.25 : 0.35 })
  })

  // como un medidor de volumen hecho con las letras: amaga, afloja y llega arriba
  persona('sube-voz', { hold: 3.6, que: 'Verbo: cuatro letras paradas en el borde izquierdo engordan de abajo hacia arriba con el volumen de la voz; la primera vez no llega', a: 'dale' }, (g, t, p) => {
    const L = [...p.a], n = L.length, al = min(215, 860 / n), nivel = n * (0.5 * pr(t, 0.35, 0.4, 'sua') - 0.38 * pr(t, 0.95, 0.4, 'sua') + 1.13 * pr(t, 1.55, 0.6, 'io5')), S = al * 1.06
    L.forEach((ch, i) => { const e = va(cl(nivel - (n - 1 - i)), 0, 1), st = est('fuerte', { s: S * mix(0.74, 1, e), w: mix(220, 900, e), an: mix(80, 125, e) }), w = largoT(ch, st); pon(g, ch, 142 - w / 2, 560 + i * al, st) })
  })

  // cada una que se corta le deja su lugar
  persona('cierra', { hold: 4.4, que: 'Escalón: cuatro palabras en los cuatro rincones libres; tres se cortan de a una y «criterio» crece sobre el hueco que dejan', a: ['tono', 'precio', 'límites'], b: 'criterio' }, (g, t, p) => {
    const A = parejo(p.a.slice(0, 2), est('paso', { s: 128, w: 520 }), 226), C = { ...parejo([p.a[2], p.b], est('paso', { s: 128, w: 520 }), 440) }, y = 1470
    ;[[0, 0, 1.25], [1, 1, 2.1]].forEach(([i, d, tf]) => ya(t, i * 0.14) && !ya(t, tf) && lado(g, p.a[i], d, 420, A)); if (ya(t, 0.3) && !ya(t, 1.7)) pon(g, p.a[2], IZ, y, C)
    if (!ya(t, 0.5)) return; const F = est('fuerte', { s: 100 }), q = [{ ...C, w: 700 }, llena(p.b, { ...F, an: 125 }, 950, 300), ajusta(p.b, { ...F, s: 340 }, 950)].reduce((q, B, i) => entre(q, B, va(t, [1.27, 1.72, 2.12][i], 0.3)), C), st = llena(p.b, q, 950, q.s); pon(g, p.b, DE - largoT(p.b, st), y, st)
  })

  // el micrófono le abre el espacio del medio, como una cuña. Dos palabras: aunque el micrófono de la toma esté corrido, se sigue leyendo
  persona('firme', { hold: 3.8, que: 'Verbo: las dos palabras bajan juntas por el pecho y el micrófono, como una cuña, las separa y las aprieta contra los bordes', a: 'tu', b: 'voz' }, (g, t, p) => {
    const MIC = 457, hueco = 150, ALTO = 1.75, F = est('fuerte', { s: 1 }), junta = 0.13, s = min(265, (MIC - IZ) / (largoT(p.a, F) + junta), (DE - MIC) / (largoT(p.b, F) + junta)), A = { ...F, s }
    const y = mix(1235, 1500, pr(t, 1, 0.75, 'io5')), k = va(t, 1.2, 0.4), h = mix(junta * s, hueco, k), sy = mix(1, ALTO, k)
    ;[[p.a, MIC - hueco - IZ], [p.b, DE - MIC - hueco]].forEach(([T, an], i) => { if (!ya(t, i * 0.3)) return; const st = { ...entre(A, ajusta(T, A, an), k), sy }; pon(g, T, i ? MIC + h : MIC - h - largoT(T, st), y, st) })
  })

  // una sola línea de texto que dobla en la esquina
  const CODO = [[78, -1500], [78, 1290], ...Array.from({ length: 13 }, (_, i) => { const a = PI - i / 12 * PI / 2; return [248 + 170 * Math.cos(a), 1290 + 170 * sin(a)] }), [2300, 1460]]
  persona('pasillo', { hold: 4.6, que: 'Escalón: la frase baja acostada por el borde izquierdo, dobla en la esquina de abajo y sigue escrita a lo ancho del pecho', a: 'el recorrido', b: 'del lead' }, (g, t, p) => sangra(g, () => {
    const A = llena(p.a, est('paso', { w: 500 }), 960, 165), B = ajusta(p.b, est('fuerte', { s: 260 }), DE - 262), LA = 2790 + 170 * PI / 2, TOT = LA + 2052, b = largoT(p.b, B), S = mix(1720, LA + DE - 248, pr(t, 0, 2.1, 'sua')) // hasta dónde llegó la punta de la frase
    const va = (T, st, s0) => letras(g, T, 0, 0, st, () => ({ o: 0 }), { a: 'i' }).letras.forEach((q, i) => { const [x, y, a] = punto(CODO, (s0 + q.cx) / TOT); if (T[i] !== ' ' && y > -200) g.en(x, y, { r: a, s: 1 - 0.56 * sin(2 * a) }, () => pon(g, T[i], -q.w / 2, 0, st)) })
    va(p.b, B, S - b); va(p.a, A, S - (DE - 262) - 285 - largoT(p.a, A))
  }))
}
