{ const { pieza, familia, escalon, fila, letras, palabra, acostado, sangra, enCapa, perfil, est, ajusta, largoT, pon, imprenta, ya, bz, pr, mix, cl } = V9, { PI, sin, cos, max, min } = Math
  familia('escondida', 'La palabra escondida', 'Adentro de una palabra ya estaba la otra, y cada pieza la descubre con otro procedimiento')

  // ── lo común del archivo ── en los textos, «·» marca por dónde se parte la palabra
  const IZ = 65, DE = 1015, AN = DE - IZ, CR = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CR(cl((t - t0) / d)), trozos = s => s.split('·')
  const alta = (T, s, sy = 1, an = AN, o) => ({ ...ajusta(T, est('fuerte', { s, ...o }), an), sy })              // letra fuerte que entra en `an`, estirada a lo alto
  const enBase = (g, T, x, base, st, fn, o) => letras(g, T, x, base - 0.35 * st.s, st, fn, { a: 'i', ...o })       // letras() apoyadas en una línea
  const donde = (T, st, sigue) => largoT(T + sigue, st) - largoT(sigue, st)                                        // dónde empieza `sigue` detrás de T
  const pelada = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const busca = (T, sub) => { const L = [...T].map(pelada), S = [...sub].map(pelada), r = []; let i = L.length - 1; for (let j = S.length - 1; j >= 0; j--) { while (i >= 0 && L[i] !== S[j]) i--; r.unshift(i--) } return r } // qué letras de T forman la escondida
  // capas: todo se imprime de una vez con una sombra floja debajo; en la remera negra no se ve, en un plano claro sostiene al blanco
  const sobre = (n, def, fn) => pieza(n, 'escondida', { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => { const c = g.c; c.save(); c.shadowColor = 'rgba(13,15,24,.62)'; c.shadowBlur = 24 * g.k; enCapa(g, () => fn(g, t, p, D)); c.restore() })

  // el bloque se vuelca, cae del renglón y queda acostado sobre el palo de la «p»; la otra tarea se queda en pie y toma todo el ancho
  pieza('t-escondida-perseguir', 'escondida', { pal: 'vino', hold: 3.8, que: 'Verbo: «per» se vuelca, cae al piso y queda acostado; «seguir» sigue en pie', a: 'per·seguir' }, (g, t, p) => {
    const [A, B] = trozos(p.a), st = alta(A + B, 300, 2.1), wa = largoT(A, st), dx = donde(A, st, B), B1 = 800, PISO = 1490
    const v = pr(t, 1, 0.52, 'in2'), k = pr(t, 1, 0.42, 'in2'), h = 0.55 * st.s * st.sy, e = va(t, 1.45, 0.45), x = mix(IZ + dx, IZ, e), bot = 0.02 * sin(PI * cl((t - 1.52) / 0.14))
    g.en(mix(IZ + wa / 2, IZ + h * 0.62, k), mix(B1 - h / 2, PISO - wa / 2, v), { r: -k * PI / 2 + bot }, () => pon(g, A, -wa / 2, h / 2, st))
    enBase(g, B, x, B1, { ...st, an: mix(st.an, ajusta(B, est('fuerte', { s: st.s }), AN).an, e) })
  })

  // la tajada sale para abajo y los dos lados se cierran de golpe
  pieza('t-escondida-conversacion', 'escondida', { pal: 'tiza', hold: 3.8, que: 'Verbo: a «conversación» le sacan una tajada de dos letras, los lados se cierran y queda «conversión»', a: 'conver', b: 's·ac·ión' }, (g, t, p) => {
    const [i, m, f] = trozos(p.b), T = i + m + f, n = [...i].length, q = n + [...m].length, st = alta(T, 330, 1.75), fin = ajusta(i + f, est('fuerte', { s: st.s }), AN), k = va(t, 1.62, 0.36), y = 1.42 * pr(t, 0.95, 0.4, 'expo') + 4 * pr(t, 1.4, 0.3, 'in2')
    pon(g, p.a, IZ, 860, alta(p.a, 330, 1.75))
    enBase(g, T, 540, 1335, { ...st, an: mix(st.an, fin.an, k), sx: mix(1, AN / largoT(i + f, fin), k) }, j => j >= n && j < q ? { libre: true, dy: y, hueco: 1 - k } : {}, { a: 'c' })
  })

  // las que dicen la verdad engordan; el resto se vuelve un hilo
  pieza('t-escondida-pienso', 'escondida', { pal: 'bermellon', hold: 3.6, que: 'Verbo: en «lo pienso» la «n» y la «o» engordan y las demás se vuelven un hilo: era un no', a: 'lo', b: 'pienso', c: 'no' }, (g, t, p) => {
    const st = alta(p.b, 330), si = busca(p.b, p.c), k = va(t, 1.1, 0.55), hilo = { w: mix(st.w, 200, k), an: mix(st.an, 75, k) }, fino = 0.62
    const mide = (es, q) => [...p.b].reduce((r, ch, i) => r + (si.includes(i) === es ? largoT(ch, { ...st, ...q }) + st.ls * st.s : 0), 0), e = (AN - 20 - fino * mide(false, { w: 200, an: 75 })) / mide(true, { w: 900, an: 125 }) // lo que pueden crecer sin salirse
    enBase(g, p.a, IZ, 640, { ...alta(p.a, st.s), ...hilo })
    enBase(g, p.b, DE, 1340, st, i => si.includes(i) ? { w: mix(st.w, 900, k), an: mix(st.an, 125, k), s: mix(1, e, k) } : { ...hilo, s: mix(1, fino, k) }, { a: 'd' })
  })

  // saltan al renglón de abajo sin cambiar de columna: arriba quedan los huecos, abajo se juntan
  pieza('t-escondida-entrada', 'escondida', { pal: 'tiza', hold: 3.7, que: 'Verbo: cuatro letras de «entrada» saltan al renglón de abajo, cada una en su columna, se juntan y dicen «nada»', a: 'entrada', b: 'nada' }, (g, t, p) => {
    const st = alta(p.a, 330, 2.1), si = busca(p.a, p.b), B1 = 760, B2 = 1420, C = letras(g, p.a, IZ, 0, st, () => ({ o: 0 }), { a: 'i', fija: true }).letras, S = [...p.b], X0 = C[C.length - 1].x1 - largoT(p.b, st), k = va(t, 1.92, 0.3)
    enBase(g, p.a, IZ, B1, st, i => { const j = si.indexOf(i); if (j < 0) return; const u = cl((t - 1 - j * 0.13) / 0.42), y = -0.75 * 4 * u * (1 - u) * (1 - u) * st.s, X = X0 + (j ? donde(S.slice(0, j).join(''), st, S.slice(j).join('')) : 0); return { dx: k * (X - C[i].x0) / st.s, dy: ((B2 - B1) * u * u + y) / st.s } }, { fija: true })
  })

  // cajón: un tirón corto, y después sale entero
  pieza('t-escondida-encontrar', 'escondida', { pal: 'manteca', hold: 3.8, que: 'Verbo: «con» se desliza hacia afuera como un cajón y las puntas se juntan: queda «entrar»', a: 'en·con·trar' }, (g, t, p) => acostado(g, () => {
    const [a, b, c] = trozos(p.a), T = a + b + c, n = [...a].length, m = n + [...b].length, st = alta(T, 460, 1.7, 1760)
    const y = 0.32 * pr(t, 0.95, 0.28, 'io5') + 3.4 * pr(t, 1.45, 0.5, 'in2'), k = va(t, 1.72, 0.4), fin = ajusta(a + c, est('fuerte', { s: st.s }), 1760)
    enBase(g, T, 960, 730, { ...st, an: mix(st.an, fin.an, k) }, i => i >= n && i < m ? { libre: true, dy: y, hueco: 1 - k } : {}, { a: 'c' })
  }))

  // el bloque tapa el renglón de arriba y se queda, como un dato censurado
  pieza('t-escondida-negocio', 'escondida', { pal: 'tiza', hold: 3.2, que: 'Relevo: un bloque macizo tapa «neg» y ahí se queda; lo que se lee es «ocio»', a: 'neg·ocio' }, (g, t, p) => {
    const [a, b] = trozos(p.a), Y = 930, k = pr(t, 1, 0.26, 'io5'); if (k < 1) fila(g, a, 40, 1040, 40, Y - 40); fila(g, b, 40, 1040, Y + 20, 1860 - Y); if (k > 0) g.rect(38, 34, 1004 * k, Y - 28, 0, g.P.tx)
  })

  // unas se separan y pierden peso; las otras se aprietan hasta ser un solo nudo
  pieza('t-escondida-contratar', 'escondida', { pal: 'vino', hold: 3.8, que: 'Verbo: «contr» se afina y se separa mientras «atar» se aprieta hasta hacerse un nudo', a: 'contr·atar' }, (g, t, p) => {
    const [a, b] = trozos(p.a), k = va(t, 1.05, 0.6), sa = alta(a, 330, 1.3), sb = alta(b, 420, 1.3), n = [...a].length, fina = { w: mix(sa.w, 250, k), an: mix(sa.an, 75, k) }, wf = largoT(a, { ...sa, ...fina })
    enBase(g, a, IZ, 640, sa, i => ({ ...fina, aire: i < n - 1 ? k * (AN - wf) / (n - 1) / sa.s : 0 }))
    enBase(g, b, 540, 1400, sb, i => ({ w: 900, an: mix(sb.an, 75, k), sy: mix(1, 1.8, k), aire: -0.012 * k }), { a: 'c' })
  })

  // el segundo pedazo se desprende y baja despacio hasta el fondo
  pieza('t-escondida-trabajo', 'escondida', { pal: 'bermellon', hold: 4.2, que: 'Escalón: «trabajo» se quiebra y «abajo» baja despacio, pesando cada vez más, hasta el fondo', a: 'tr·abajo' }, (g, t, p) => {
    const [a, b] = trozos(p.a), st = alta(a + b, 330), z = alta(b, 420), k = pr(t, 0.95, 1.5, 'sua'), q = {}; for (const c of ['s', 'an', 'w', 'ls']) q[c] = mix(st[c], z[c], k)
    enBase(g, a, IZ, 520, st); enBase(g, b, mix(IZ + donde(a, st, b), IZ, k), mix(520, 1400, k), { ...q, sy: mix(1, 1.9, k) })
  })

  // se va entera, medio segundo de nada, y vuelve con el doble de peso y sin el prefijo
  pieza('t-escondida-desaparece', 'escondida', { pal: 'tiza', hold: 3.9, que: 'Verbo: «desaparece» se corta y el cuadro queda vacío; vuelve sin su prefijo y con el doble de peso', a: ['des', 'apa', 'rece'] }, (g, t, p) => {
    let y = 270; p.a.forEach((T, i) => { const f = est('bajito', { s: 100 }), s = min(600, 100 * AN / largoT(T, f)), c = perfil(T, f), b = y + c.top * s; y = b + max(0, c.bot) * s + 34
      if (!ya(t, 1.15)) pon(g, T, IZ, b, { ...f, s }); else if (i && ya(t, 1.7)) { const st = ajusta(T, est('fuerte', { s }), AN), k = pr(t, 1.75, 0.16, 'expo'); pon(g, T, IZ, b, { ...st, w: mix(500, st.w, k) }) } })
  })

  // plegado en acordeón: cada letra es una hoja; al final queda el canto
  pieza('t-escondida-presupuesto', 'escondida', { pal: 'pino', hold: 3.8, que: 'Verbo: «pre» se pliega como un acordeón hasta quedar en una raya vertical y se lee «supuesto»', a: 'pre·supuesto' }, (g, t, p) => {
    const [a, b] = trozos(p.a), st = alta(a, 560), c = g.c, k = pr(t, 0.95, 0.75, 'sua'), co = cos(k * PI / 2), si = 0.42 * sin(k * PI) * (1 - 0.4 * k), base = 900; let X = IZ
    ;[...a].forEach((ch, i) => { const w = largoT(ch, st) + st.ls * st.s, s = i % 2 ? -1 : 1; c.save(); c.transform(max(co, 0.001), s * si, 0, 1, X, base + (s < 0 ? w * si : 0)); pon(g, ch, 0, 0, st); c.restore(); X += w * co })
    if (k > 0.9) g.rect(IZ, base - 0.54 * st.s, 24, 0.73 * st.s, 0, g.P.tx)
    enBase(g, b, IZ, 1400, alta(b, 330, 1.7))
  })

  // al revés: a la palabra le faltaba una letra; llega corriendo, choca y las demás se apretujan un instante
  pieza('t-escondida-apagar', 'escondida', { pal: 'manteca', hold: 3.8, que: 'Verbo: una «a» llega desde el borde izquierdo, choca con «pagar» y la vuelve «apagar»', a: 'a·pagar', b: 'incendios' }, (g, t, p) => {
    const [a, b] = trozos(p.a), st = alta(a + b, 380, 1.9), x = IZ + donde(a, st, b), T1 = 1.2, k = pr(t, T1 - 0.32, 0.32, 'in2'), e = t < T1 ? 0 : 0.2 * Math.exp(-(t - T1) / 0.07) * cl((t - T1) / 0.03)
    if (k > 0) pon(g, a, mix(-420, IZ, k) + e * 0.6 * st.s, 1060, st)
    enBase(g, b, x, 1060, st, (i, n) => ({ dx: e * (1 - i / (n - 1)), sx: 1 - 0.5 * e }), { fija: true })
    if (ya(t, 1.95)) palabra(g, p.b, DE, 1310, { a: 'd', voz: 'paso', s: 215, an: AN, t0: 1.95 })
  })

  // solo se mueve la inicial: gira como una ficha y del otro lado tiene otra letra
  sobre('t-escondida-cobrar', { hold: 3.6, que: 'Relevo: la «c» de «cobrar» se da vuelta y del otro lado es una «s»; lo demás queda clavado en el pecho', a: 'lo que te va a', b: 'cobrar', c: 'sobrar' }, (g, t, p) => {
    const st = alta(p.b, 270, 1.35, 900), x = 540 - largoT(p.b, st) / 2, resto = p.b.slice(1), k = pr(t, 1.45, 0.38, 'io5'), L = k < 0.5 ? p.b[0] : p.c[0], w = donde(p.b[0], st, resto)
    escalon(g, x + 6, 1128, p.a, { a: 'i', s2: 118, an: 900, tt: [0, 0.1, 0.24, 0.34, 0.44] }); if (!ya(t, 0.6)) return
    pon(g, resto, x + w, 1455, st); g.en(x + w / 2, 1455, { sx: max(0.01, Math.abs(cos(k * PI))) }, () => pon(g, L, -largoT(L, st) / 2, 0, st, { c: k < 0.5 ? undefined : g.P.ac }))
  })

  // el tambor frena de a poco; la raíz no se mueve nunca
  sobre('t-escondida-prefijos', { hold: 3.8, que: 'Relevo: «seguir» está fijo y adelante gira un tambor de sílabas finas que frena en «con»', a: ['per', 'pro', 'con'], b: 'seguir' }, (g, t, p) => {
    const n = p.a.length, fina = est('paso', { sy: 1.5 }), gorda = est('fuerte', { an: 90, sy: 1.5 }), s = min(270, 920 / (max(...p.a.map(T => max(largoT(T, fina), largoT(T, gorda)))) + largoT(p.b, gorda)) * 100), b = 1370
    const X = 1000 - largoT(p.b, { ...gorda, s }), D = [0.08, 0.08, 0.09, 0.1, 0.13, 0.18, 0.26, 0.36], N = 2 * n + n - 1; let a = 0.95, i = 0; while (i < N && ya(t, a + D[max(0, D.length - N + i)])) a += D[max(0, D.length - N + i++)]
    const paso = i < N && ya(t, 0.95) ? pr(t, a + D[max(0, D.length - N + i)] - 0.075, 0.075, 'io5') : 0, k = i === N ? pr(t, a + 0.08, 0.18, 'expo') : 0, al = 1.4 * s
    g.recorta(q => q.rect(-200, b - 0.95 * s, 1500, 1.29 * s), () => { for (const j of [0, 1]) { if (j && !paso) continue; const T = p.a[(i + j) % n], st = { ...fina, s, w: mix(450, 880, k), an: mix(100, 90, k) }; pon(g, T, X - largoT(T, st) - 0.03 * s, b + (paso - j) * al, st, { c: k > 0 ? g.P.ac : undefined }) } })
    pon(g, p.b, X, b, { ...gorda, s })
  })

  // cada vez que pierde letras, las que quedan ocupan su lugar y crecen
  pieza('t-escondida-responder', 'escondida', { pal: 'tiza', hold: 4, que: 'Verbo: «contestar» pierde tres letras, después una más, y lo que queda llena el cuadro: «estar»', a: 'con··t·estar' }, (g, t, p) => {
    const [a, b, c, d] = trozos(p.a), T = a + b + c + d, na = [...a].length, nb = na + [...b].length, nc = nb + [...c].length, k1 = va(t, 1, 0.34), k2 = va(t, 1.8, 0.34)
    const E = [alta(T, 480, 1.7), alta(b + c + d, 480, 2), alta(b + d, 480, 2.7)], st = { ...E[0] }; for (const q of ['s', 'an', 'sy']) st[q] = mix(mix(E[0][q], E[1][q], k1), E[2][q], k2)
    enBase(g, T, DE, 1430, st, i => i < na ? { o: ya(t, 1) ? 0 : 1, hueco: 1 - k1 } : i >= nb && i < nc ? { o: ya(t, 1.8) ? 0 : 1, hueco: 1 - k2 } : {}, { a: 'd' })
  })

  // la primera sílaba se hunde detrás de la línea; el resto respira y toma todo el renglón
  pieza('t-escondida-paciencia', 'escondida', { pal: 'manteca', hold: 3.6, que: 'Verbo: «pa» se hunde detrás de la línea y «ciencia» se ensancha hasta llenar el renglón', a: 'pa·ciencia' }, (g, t, p) => {
    const [a, b] = trozos(p.a), T = a + b, st = alta(T, 360, 2.6), base = 900, h = st.s * st.sy, u = va(t, 1, 0.5), k = va(t, 1.3, 0.6), fin = { ...ajusta(b, est('fuerte', { s: st.s }), AN), sy: st.sy }, q = { ...st, an: mix(st.an, fin.an, k), sx: mix(1, AN / largoT(b, fin), k) }
    g.recorta(z => z.rect(0, 0, 1080, base + 0.26 * h * (1 - pr(t, 1, 0.1))), () => pon(g, a, IZ, base + 0.95 * h * u, st)); enBase(g, b, mix(IZ + donde(a, st, b), IZ, k), base, q)
  })

  // «le» se queda plantada; las otras tres se van caminando, una detrás de otra
  sobre('t-escondida-leido', { hold: 3.4, que: 'Verbo: «le» queda plantada y «ído» se va caminando hasta salir del cuadro', a: 'le·ído' }, (g, t, p) => {
    const [a, b] = trozos(p.a), st = alta(a + b, 380, 1.25, 900), n = [...a].length, N = n + [...b].length
    sangra(g,() => enBase(g, a + b, IZ + 20, 1430, st, i => { if (i < n) return; const v = max(0, t - 1 - (N - 1 - i) * 0.13) / 0.14, j = Math.floor(v), f = v - j; return { libre: true, dx: 0.33 * (j + pr(f, 0, 0.75, 'sua')), dy: -0.05 * sin(PI * f), r: v ? 0.05 + 0.08 * (j % 2 ? 1 : -1) * sin(PI * f) : 0, py: 0 } }))
  })

  // todas bailan; siete se plantan una por una y las tres primeras siguen en la suya
  pieza('t-escondida-descontrol', 'escondida', { pal: 'bermellon', hold: 4, que: 'Verbo: todas las letras bailan torcidas; «control» se endereza y «des» sigue chueca, afuera', a: 'des·control' }, (g, t, p) => {
    const [a, b] = trozos(p.a), baila = (i, z) => ({ r: z * 0.17 * sin(5.2 * t + i * 2.1), dy: z * 0.06 * sin(6.4 * t + i * 1.7) })
    enBase(g, a, IZ + 20, 700, { ...alta(a, 520, 1, AN - 60), ls: 0 }, i => baila(i, 1))
    enBase(g, b, 540, 1370, { ...alta(b, 330, 2, AN - 20), ls: -0.02 }, i => { const z = 1 - va(t, 1.2 + i * 0.09, 0.26), q = baila(i + 3, z); return { ...q, r: q.r * 0.8 } }, { a: 'c', fija: true })
  })

  // la misma palabra pasa de una voz a dos, en el mismo sitio
  pieza('t-escondida-sistema', 'escondida', { pal: 'tiza', hold: 4, que: 'Escalón: en «el sistema» el comienzo se afina y «tema» engorda; abajo cierra «es el sistema»', a: 'el', b: 'sis·tema', c: 'es el sistema' }, (g, t, p) => {
    const [a, b] = trozos(p.b), T = a + b, n = [...a].length, k = va(t, 1.05, 0.45), st = { ...ajusta(T, est('paso', { s: 400, w: 560 }), AN), sy: 1.5 }, fa = { w: mix(st.w, 220, k), an: mix(st.an, 75, k) }, fb = { w: mix(st.w, 900, k), an: mix(st.an, 110, k) }, e = (AN - largoT(a, { ...st, ...fa })) / largoT(b, { ...st, ...fb })
    pon(g, p.a, IZ, 660, est('paso', { s: 215 }))
    enBase(g, T, IZ, 1120, st, i => i < n ? fa : { ...fb, s: mix(1, e, cl(k * 8)) })
    escalon(g, IZ, 1310, p.c, { a: 'i', s2: 150, an: AN, tt: [2, 2.14, 2.28] })
  })

  // las que sobran se achatan contra la línea; las cuatro que quedan se arriman de a una
  sobre('t-escondida-historia', { hold: 4.4, que: 'Verbo: de «historia» quedan en pie cuatro letras salteadas que se arriman de a una y arman «hora»', a: 'historia', b: 'hora' }, (g, t, p) => {
    const s0 = alta(p.a, 260, 1.4, 900), s1 = alta(p.b, 330, 1.4, 800), si = busca(p.a, p.b), base = 1420, A = letras(g, p.a, 540, base - 0.35 * s0.s, s0, () => ({ o: 0 }), {}).letras, B = letras(g, p.b, 540, base - 0.35 * s1.s, s1, () => ({ o: 0 }), {}).letras
    ;[...p.a].forEach((ch, i) => { const j = si.indexOf(i); if (j < 0) { const k = 1 - pr(t, 0.95 + i * 0.035, 0.2, 'in2'); if (k > 0.01) pon(g, ch, A[i].x0, base, { ...s0, sy: s0.sy * k }); return }
      const k = pr(t, [1.95, 1.6, 1.6, 2.4][j] ?? 1.6, 0.6, 'sua'), q = { ...s0 }; for (const c of ['s', 'an']) q[c] = mix(s0[c], s1[c], k); pon(g, ch, mix(A[i].x0, B[j].x0, k), base, q) })
  })

  // se borra desde la primera letra; en el lugar que deja entra quién lo hizo
  pieza('t-escondida-bandeja', 'escondida', { pal: 'vino', hold: 3.8, que: 'Relevo: «ban» se borra letra por letra y en su lugar entra «tu setter lo»: queda «tu setter lo deja»', a: 'ban·deja', b: 'tu|setter|lo' }, (g, t, p) => {
    const [a, b] = trozos(p.a), st = alta(a + b, 380, 2.6), n = [...a].length, x = IZ + donde(a, st, b), base = 1370
    enBase(g, a + b, IZ, base, st, i => ({ o: i < n && ya(t, 0.95 + i * 0.17) ? 0 : 1 }), { fija: true })
    const L = p.b.split('|'), q = est('paso', { s: 150 }), s = min(150, 150 * (x - IZ - 34) / max(...L.map(T => largoT(T, q)))); L.forEach((T, i) => { if (ya(t, 1.7 + i * 0.17)) pon(g, T, x - 34 - largoT(T, { ...q, s }), base - (L.length - 1 - i) * s * 1.02, { ...q, s }) })
  })
}
