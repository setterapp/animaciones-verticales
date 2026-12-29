// 11 · Una palabra por otra: la frase se queda y cambia una pieza. Cada una se distingue por cómo sale la vieja y cómo entra la nueva
{ const { pieza, familia, escalon, armado, palabra, cajaDe, letras, cortes, tachon, cinta, enCapa, sangra, est, ajusta, largoT, pon, lee, renglones, ya, pr, mix } = V9, { min, max, floor, sin, PI } = Math
  familia('cambio', 'Una palabra por otra', 'La frase se queda y cambia una pieza: importa cómo sale la vieja y cómo entra la nueva')

  // ── lo común del archivo ──
  const IZ = 60, AN = 960, CERO = Array(30).fill(0)
  const cambio = (n, def, fn) => pieza('t-cambio-' + n, 'cambio', def, fn)
  // lo que no cambia: todo puesto desde el fotograma 0, al paso
  const fija = (g, s, y, s2, o) => escalon(g, o?.x ?? IZ, y, s, { a: 'i', an: AN, s2, sg: 'borde', tt: CERO, ...o })
  // una letra por opción, todas del mismo cuerpo: las largas van más angostas
  const iguales = (ops, s, an = AN) => { const z = min(...ops.map(T => ajusta(T, est('fuerte', { s }), an).s)); return ops.map(T => ajusta(T, est('fuerte', { s: z }), an)) }
  const llega = (st, u) => ({ ...st, w: mix(min(480, st.w), st.w, pr(u, 0.05, 0.16, 'expo')) }) // entra por corte y el grosor llega 3 fotogramas después
  const entre = (a, b, k) => Object.fromEntries(['s', 'w', 'an', 'ls'].map(c => [c, mix(a[c], b[c], k)]))
  const comienzo = (a, b) => { let i = 0; while (i < min(a.length, b.length) && a[i] === b[i]) i++; return i }

  // se tachan las dos y no viene ninguna más: la frase queda abierta
  cambio('dosvueltas', { pal: 'tiza', hold: 4.6, que: 'Relevo: se tacha una culpa, sale otra, se tacha también y no viene nadie más', a: 'la culpa|es', b: ['del lead', 'del guion'] }, (g, t, p) => {
    // contra el margen derecho y apoyada abajo: es la única del archivo con el vacío arriba
    const der = IZ + AN; fija(g, p.a, 660, 270, { x: der, a: 'd', sg: [1, 1] })
    const S = iguales(p.b, 320), entra = [0.35, 1.7], cruza = [1.2, 2.65]
    p.b.forEach((T, i) => { const base = 1150 + i * 320, st = S[i], x0 = der - largoT(T, st); if (!ya(t, entra[i])) return
      pon(g, T, x0, base, llega(st, t - entra[i])); tachon(g, { x0, x1: der, base, st }, pr(t, cruza[i], 0.2, 'io5')) })
  })

  // cada opción con sus tintas; la que queda es la que más se hizo esperar
  cambio('tintas', { pal: 'bermellon', hold: 4, que: 'Relevo: palabra y tintas cambian en el mismo fotograma, cada vez más separadas', a: 'lo que|falta es', b: ['#gen|#te', '#pla|#ta', '#or|#den'] }, (g, t, p) => {
    cortes(g, p.b.map((s, i) => ({ en: [0, 0.8, 2][i], pal: ['bermellon', 'tiza', 'vino'][i], dib: () => { fija(g, p.a, 370, 190); escalon(g, IZ, 1110, s, { a: 'i', an: AN, s: 420, justo: true, alto: 900, tt: CERO }) } })))
  })

  // el bloque deja una palabra, queda estacionado contra el margen, se arrepiente y vuelve
  cambio('idayvuelta', { pal: 'tiza', hold: 4.2, que: 'Relevo: un bloque barre a la derecha y deja una palabra; se arrepiente, vuelve y deja la buena', a: 'mirá|los', b: ['likes', 'chats'] }, (g, t, p) => {
    fija(g, p.a, 800, 270)
    const S = iguales(p.b, 420, 850), base = 1390, al = 0.8 * S[0].s, der = IZ + AN, para = der - 76, m = ya(t, 2.2)
    const x0 = mix(mix(IZ, para, pr(t, 0.62, 0.26, 'io5')), IZ, pr(t, 1.96, 0.24, 'io5')), x1 = mix(mix(IZ, der, pr(t, 0.4, 0.22, 'io5')), IZ, pr(t, 2.2, 0.26, 'io5'))
    if (ya(t, 0.62)) g.recorta(q => m ? q.rect(x1, 900, 1200, 800) : q.rect(0, 900, x0, 800), () => pon(g, p.b[+m], IZ, base, S[+m]))
    if (x1 - x0 > 1) g.rect(x0, base - al, x1 - x0, al + 0.04 * S[0].s, 0, g.P.tx)
  })

  // la primera sílaba no se toca; la segunda se borra hasta donde todavía coinciden
  cambio('raiz', { pal: 'manteca', hold: 4.2, que: 'Relevo: borra letra por letra, frena donde las dos palabras coinciden y escribe el otro final', a: 'primero', b: ['con|tratá', 'con|testá'] }, (g, t, p) => {
    fija(g, p.a, 400, 230)
    const [r, x] = p.b[0].split('|'), y = p.b[1].split('|')[1] ?? '', a = [...x || ''], b = [...y], n = comienzo(a, b), stR = ajusta(r, est('fuerte', { s: 640 }), AN), S = iguales([x || '', y], 470), st = S[0].an < S[1].an ? S[0] : S[1]
    pon(g, r, IZ, 900, stR)
    const t0 = 1.3, fin = t0 + (a.length - n) * 0.09, t1 = fin + 0.42, esc = ya(t, t1), L = esc ? b : a, m = esc ? n + 1 + floor((t - t1) / 0.11) : t < t0 ? a.length : max(n, a.length - 1 - floor((t - t0) / 0.09 + 1e-6))
    letras(g, L.join(''), IZ, 1330 - 0.35 * st.s, st, i => i >= m ? { o: 0 } : esc && i >= n ? { w: llega(st, t - t1 - (i - n) * 0.11).w } : {}, { a: 'i', fija: true })
  })

  // frena entre dos y recién después cae
  cambio('tambor', { pal: 'tiza', hold: 4.4, que: 'Relevo: el tambor frena mal, queda entre dos nombres, medio renglón cada uno, y recién después cae', a: 'el lunes|te falta', b: ['Bruno', 'Agus', 'Tomi', 'alguien'] }, (g, t, p) => {
    const der = IZ + AN, S = iguales(p.b, 380); fija(g, p.a, 600, 230, { x: der, a: 'd', sg: [1, 1] })
    const z = S[0].s, n = p.b.length - 1, N = n * 3, al = 1.1 * z, base = 1290, pos = (N - 0.5) * pr(t, 0.6, 1.5, 'inout') + 0.5 * pr(t, 2.65, 0.26, 'io5')
    g.recorta(q => q.rect(0, base - 0.84 * z, 1080, al), () => { for (let k = floor(pos); k <= pos + 1 && k <= N; k++) { const i = k === N ? n : k % n, f = k === N ? pr(t, 2.85, 0.16, 'expo') : 0, st = { ...S[i], w: mix(620, S[i].w, f), an: mix(min(90, S[i].an), S[i].an, f) }; pon(g, p.b[i], der - largoT(p.b[i], st), base + (k - pos) * al, st) } })
  })

  // nace como raya en el piso, sube y achata a la otra contra el renglón de arriba
  cambio('piso', { pal: 'vino', hold: 4, que: 'Relevo: la nueva nace abajo como una raya, sube y achata a la vieja hasta borrarla', a: 'se arregla|con', b: ['#más|#gente', '#menos|#pasos'] }, (g, t, p) => {
    fija(g, p.a, 430, 210)
    const o = { a: 'i', an: AN, s: 420, justo: true, alto: 860, tt: CERO, arriba: true, seca: true }, h = p.b.map(s => armado(s, o).h), H = max(...h), y0 = 630, k = 0.035 * pr(t, 1.1, 0.12) + 0.965 * pr(t, 1.45, 0.5, 'io5')
    if (k < 0.995) g.en(0, y0, { sy: 1 - k }, () => escalon(g, IZ, 0, p.b[0], o))
    if (k > 0) g.en(0, y0 + H - h[1] * k, { sy: k }, () => escalon(g, IZ, 0, p.b[1], o))
  })

  // el nombre que ocupaba todo se vuelve el que acompaña
  cambio('absorbe', { pal: 'bermellon', hold: 4, que: 'Relevo: la vieja se achica, se afina y pasa a acompañar a la nueva, que crece en su lugar', a: 'tu', b: 'setter', c: 'clon' }, (g, t, p) => {
    const chica = est('paso', { s: min(250, 100 * AN / largoT(p.a + ' ' + p.b, est('paso', { s: 100 }))) }), arr = 800, aba = 1330, st = entre(ajusta(p.b, est('fuerte', { s: 420 }), AN), chica, 0), k = pr(t, 1.3, 0.5, 'io5'), c = ajusta(p.c, est('fuerte', { s: 640 }), AN), q = pr(t, 1.56, 0.36, 'out5')
    pon(g, p.a, IZ, arr, chica); pon(g, p.b, mix(IZ, IZ + largoT(p.a, chica) + 0.24 * chica.s, k), mix(aba, arr, k), entre(st, chica, k))
    if (q > 0) pon(g, p.c, IZ, aba, entre({ ...c, s: c.s * 0.25, w: 300, an: 75 }, c, q))
  })

  // se angostan para pasar una al lado de la otra
  cambio('lugares', { pal: 'tiza', hold: 4.6, que: 'Relevo: gente y sistema se cambian de renglón, una baja por la izquierda y la otra sube por la derecha', a: ['la #gente', 'al #sistema'], m: 'se adapta', b: ['el #sistema', 'a la #gente'] }, (g, t, p) => {
    const Y = [660, 1330], z = 210, tc = 1.7, k = pr(t, tc, 0.62, 'io5'), m = sin(PI * k)
    const sitio = (s, i) => { const ws = renglones(s)[0], T = ws.pop().T, art = ws.map(w => w.T).join(' '), a = est('paso', { s: z }), x = IZ + (art ? largoT(art, a) + 0.24 * z : 0); return { T, art, a, x, y: Y[i], st: ajusta(T, est('fuerte', { s: 350 }), IZ + AN - x) } }
    const A = p.a.map(sitio), B = p.b.map(sitio); pon(g, p.m, IZ, 985, est('paso', { s: z }))
    ;(k <= 0 ? A : k >= 1 ? B : []).forEach(q => pon(g, q.art, IZ, q.y, q.a))
    ;[[A[0], B[1]], [A[1], B[0]]].forEach(([de, a], i) => { const st = entre(de.st, a.st, k); st.s *= 1 - 0.46 * m; st.an = mix(st.an, 75, m); const w = largoT(de.T, st), x = mix(mix(de.x, a.x, k), i ? IZ + AN - w : IZ, m), y = mix(de.y, a.y, k)
      if (m > 0.02) g.rect(x - 20, y - 0.8 * st.s, w + 40, 1.12 * st.s, 0, g.P.bg); pon(g, de.T, x, y, st) })
  })

  // se vacía, queda el hueco, y lo de arriba cae a cerrarlo
  cambio('sobra', { pal: 'pino', hold: 4.4, que: 'Relevo: el hueco se vacía, se cierra del todo y la frase funciona mejor sin esa parte', a: 'necesitás', b: ['contratar', 'para'], c: 'vender' }, (g, t, p) => {
    const z = 230, S = iguales(p.b, 290), piso = 1440, fv = ajusta(p.c, est('fuerte', { s: 330 }), AN), tb = 1.3, tc = 2.25, cae = pr(t, tc, 0.24, 'in2'), k = pr(t, tc + 0.22, 0.2, 'expo')
    pon(g, p.a, IZ, mix(piso - 910, piso - 0.78 * fv.s - 20, cae), ajusta(p.a, est('paso', { s: z }), AN)); pon(g, p.c, IZ, piso, entre(est('paso', { s: z }), fv, k))
    p.b.forEach((T, i) => { const st = S[i]; letras(g, T, IZ, piso - 610 + i * 300 - 0.35 * st.s, st, (j, n) => { const u = pr(t, tb + (p.b.length - 1 - i) * 0.12 + (n - 1 - j) * 0.03, 0.22, 'in2'); return { w: mix(st.w, 200, u), sy: 1 - u, o: u < 1 ? 1 : 0 } }, { a: 'i', fija: true }) })
  })

  // lo de alrededor se hunde detrás de la palabra y de ahí mismo sale lo nuevo
  cambio('alreves', { pal: 'manteca', hold: 4.6, que: 'Relevo: la palabra fuerte no se mueve; cambia lo de arriba y después lo de abajo, saliendo de atrás de ella', a: ['perseguir al', 'olvidarte del'], b: '#set|#ter', c: ['cada lunes', 'el domingo'] }, (g, t, p) => {
    const c = escalon(g, IZ, 920, p.b, { a: 'i', an: AN, s: 420, justo: true, alto: 740, seca: true, tt: CERO }), st = T => ajusta(T, est('paso', { s: 200 }), AN), borde = [c.y0 - 20, c.y1 + 20]
    ;[p.a, p.c].forEach((par, i) => { const t0 = [1.3, 2.15][i], s = i ? 1 : -1, b = borde[i], base = i ? b + 180 : b - 50; g.recorta(q => q.rect(0, i ? b : 0, 1080, i ? 1920 - b : b), () => {
      const k = pr(t, t0, 0.24, 'in2'), q = pr(t, t0 + 0.26, 0.3, 'expo'); if (k < 1) pon(g, par[0], IZ, base - s * 290 * k, st(par[0])); if (q > 0) pon(g, par[1], IZ, base - s * 290 * (1 - q), st(par[1])) }) })
  })

  // el renglón se abre primero, espera, y la que faltaba entra de costado
  cambio('agrega', { pal: 'tiza', hold: 4.2, que: 'Relevo: no se saca nada; la frase se abre en el medio y entra de costado lo que faltaba', a: 'contestá', b: ['igual', 'de bien'], c: 'a cada lead' }, (g, t, p) => {
    const chica = T => ajusta(T, est('paso', { s: 232 }), AN), S = iguales(p.b, 370), k = pr(t, 1.2, 0.4, 'io5')
    pon(g, p.a, IZ, mix(880, 560, k), chica(p.a)); pon(g, p.c, IZ, mix(1130, 1470, k), chica(p.c))
    p.b.forEach((T, i) => { const q = pr(t, 1.85 + i * 0.13, 0.42, 'out5'); if (q > 0) pon(g, T, mix(1100, IZ, q), 880 + i * 300, S[i]) })
  })

  // el tachón no se va: es el piso de la que viene
  cambio('apoya', { pal: 'manteca', hold: 4.2, que: 'Relevo: la vieja se aplasta en su tachón, la línea queda de piso y la nueva cae y se para encima', a: 'vender|es', b: ['suerte', 'método'] }, (g, t, p) => {
    const der = IZ + AN, S = iguales(p.b, 400), st = S[0], base = 1330, m = base - 0.27 * st.s, x0 = der - largoT(p.b[0], st), k = pr(t, 1.15, 0.22, 'io5'), sy = 1 - pr(t, 1.65, 0.14, 'in2'), q = pr(t, 1.8, 0.25, 'io5'), al = mix(0.13 * st.s, 64, q)
    escalon(g, der, 480, p.a, { a: 'd', an: AN, s2: 270, sg: [1, 1], tt: CERO })
    if (sy > 0) { g.en(x0, m, { sy }, () => pon(g, p.b[0], 0, base - m, st)); tachon(g, { x0, x1: der, base, st }, k) }
    if (k >= 1) g.rect(mix(x0 - 0.07 * st.s, 0, q), m - al / 2, mix(der - x0 + 0.14 * st.s, 1080, q), al, 0, g.P.tx)
    letras(g, p.b[1], der, m - 32 - 0.35 * st.s, S[1], i => { const u = pr(t, 2.05 + i * 0.055, 0.2, 'in2'); return { o: u > 0 ? 1 : 0, dy: -0.5 * (1 - u) } }, { a: 'd', fija: true })
  })

  // un frente recorre cada renglón, arriba hacia la derecha y abajo hacia la izquierda
  cambio('dobles', { pal: 'bermellon', hold: 4.2, que: 'Relevo: dos huecos cambian a la vez y en espejo; las letras se cierran y se abren al paso de un frente', a: ['más', 'menos'], b: ['setters', 'orden'], c: ['ventas', 'apuro'] }, (g, t, p) => {
    const S = iguales([...p.b, ...p.c], 420), k = pr(t, 1.5, 0.75, 'inout'), R = 170
    ;[p.b, p.c].forEach((par, j) => { const base = [810, 1480][j], f = mix(IZ - R, IZ + AN + R, j ? 1 - k : k); pon(g, p.a[j], IZ, base - 350, est('paso', { s: 250 }))
      par.forEach((T, i) => { const st = S[j * 2 + i], pos = letras(g, T, IZ, 0, st, () => ({ o: 0 }), { a: 'i' }).letras, lado = i === j ? 1 : -1
        letras(g, T, IZ, base - 0.35 * st.s, st, n => { const sy = max(0, min(1, lado * (pos[n].cx - f) / R)) * (k <= 0 ? +!i : k >= 1 ? i : 1); return { o: sy > 0 ? 1 : 0, sy, dy: -0.27 * (1 - sy) } }, { a: 'i', fija: true }) }) })
  })

  // sobre el plano: sombra ancha y baja, que en la remera no se ve y en un fondo claro sostiene la letra blanca
  const pecho = (n, def, fn) => cambio(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })
  const medio = (g, T, base, st) => pon(g, T, 540 - largoT(T, st) / 2, base, st)

  // cada sujeto dura menos que el anterior; el último se queda y pesa más
  pecho('persona', { hold: 4.4, que: 'Relevo: el sujeto cambia por corte, cada vez más rápido, y se queda en vos', a: 'lo tiene que ver', b: ['el setter', 'el closer', 'el equipo', 'vos'] }, (g, t, p) => {
    const n = p.b.length - 1, S = [...iguales(p.b.slice(0, n), 220, 900), ajusta(p.b[n], est('fuerte', { s: 400 }), 900)]; let i = -1, q = 0.3, t0 = q
    p.b.forEach((_, j) => { if (ya(t, q)) { i = j; t0 = q } q += max(0.4, 1.05 - j * 0.27) })
    medio(g, p.a, 1170, ajusta(p.a, est('paso', { s: 124, w: 520 }), 900)); if (i >= 0) medio(g, p.b[i], i < n ? 1390 : 1440, llega(S[i], t - t0))
  })

  // la vieja se queda sin voz; el hueco respira y recién entonces entra la nueva
  pecho('pausa', { hold: 5, que: 'Relevo: la vieja se queda sin voz, el hueco queda abierto una respiración y la nueva entra con la voz', a: 'te escribe por', b: ['el precio', 'tu reel'], c: 'nada más' }, (g, t, p) => {
    const S = iguales(p.b, 250, 900), chica = T => ajusta(T, est('paso', { s: 124, w: 520 }), 900), aire = 34 * sin(PI * pr(t, 1.85, 1.25, 'lin')), u = pr(t, 1.3, 0.5, 'sua')
    medio(g, p.a, 1150 - aire * 0.6, chica(p.a)); medio(g, p.c, 1475 + aire * 0.6, chica(p.c))
    if (u < 1) letras(g, p.b[0], 540, 1340 - 0.35 * S[0].s, S[0], () => ({ w: mix(S[0].w, 200, u), an: mix(S[0].an, 75, u), s: mix(1, 0.62, u) })); if (ya(t, 3)) medio(g, p.b[1], 1340, llega(S[1], t - 3))
  })

  // la nueva entra angosta y quedan pegadas; al ensancharse echa a la vieja del cuadro
  pecho('carril', { hold: 4.2, que: 'Relevo: en una franja, la nueva entra por la izquierda, empuja a la vieja y al ensancharse la saca por la derecha', a: 'hoy atiende quien', b: ['pueda', 'sabe'] }, (g, t, p) => {
    fija(g, p.a, 1175, 122,{ voces: { paso: { w: 520 } } })
    const vieja = ajusta(p.b[0], est('apurada', { s: 270 }), 620), a = ajusta(p.b[1], est('apurada', { s: 270, w: 880 }), 420), b = ajusta(p.b[1], est('fuerte', { s: 270 }), AN), k = pr(t, 1.95, 0.45, 'io5'), st = entre(a, b, k), w0 = largoT(p.b[1], st), w = mix(w0, AN, k), x = mix(-largoT(p.b[1], a) - 60, IZ, pr(t, 1.2, 0.42, 'io5'))
    cinta(g, 1262, 1500, 'manteca', () => sangra(g, () => { pon(g, p.b[0], max(IZ, x + w + 40 + 200 * k), 1470, vieja); pon(g, p.b[1], x, 1470, { ...st, sx: w / w0 }) }))
  })

  // no entra: se sale por el borde, se rompe en tres y se lleva puesta la frase
  cambio('quiebra', { pal: 'tiza', hold: 5, que: 'Relevo: la última opción no entra en el hueco; se rompe, baja en tres pedazos y desarma la frase', a: ['buscamos', 'setter con'], b: ['ganas', 'horario'], c: ['experiencia', 'en todo', 'lo que vendés'] }, (g, t, p) => {
    const S = iguales(p.b, 400), tt = [0, 0.95, 1.8], tq = 2.5, chica = est('paso', { s: 230 })
    p.a.forEach((T, i) => { const st = ajusta(T, chica, AN - 80), w = largoT(T, st), u = pr(t, tq + 0.06 + i * 0.05, 0.3, 'expo'); g.en(IZ + w / 2, 430 + i * 220, { r: 1e-9 + [-0.075, 0.06][i] * u }, () => pon(g, T, -w / 2 + [0, 55][i] * u, [-45, -15][i] * u, st)) })
    if (!ya(t, tt[2])) { const i = +ya(t, tt[1]); return pon(g, p.b[i], IZ, 960, llega(S[i], t - tt[i])) }
    let x = IZ; const de = est('apurada', { s: 300, w: 880 })
    sangra(g, () => p.c.forEach((T, i) => { const fin = ajusta(T, est('fuerte', { s: 300 }), AN), t0 = tq + i * 0.07, q = pr(t, t0 + (i ? 0.13 : 0), 0.34, i ? 'out5' : 'in2'); pon(g, T, mix(x, IZ, q), mix(960, [950, 1215, 1430][i] ?? 1430 + 200 * (i - 2), pr(t, t0, 0.24, 'in2')), entre(de, fin, q)); x += largoT(T, de) + 70 }))
  })

  // cada opción pesa más, ocupa más y corre a la frase contra el margen de arriba
  cambio('pesada', { pal: 'vino', hold: 4.6, que: 'Relevo: cuatro opciones por corte, cada una más gruesa y más ancha; la frase termina contra el margen', a: 'le pagás', b: ['~el|~sueldo', 'la|comisión', 'el|#reem|#plazo','tu|#tiem|#po'] }, (g, t, p) => {
    const tt = [0, 0.85, 1.65, 2.4], O = [{ s2: 220, voces: { bajito: { w: 260, an: 80 } } }, { s2: 260, voces: { paso: { w: 480, an: 92 } } }, { s: 300, s2: 190, voces: { fuerte: { w: 700, an: 100 } } }, { s: 460, s2: 190, justo: true }]
    let i = 0; tt.forEach((q, j) => { if (ya(t, q)) i = j }); i = min(i, p.b.length - 1); const o = { a: 'd', an: AN, sg: [1, 1, 1], arriba: true, tt: CERO, t: t - tt[i], ...O[i] }, y = 1500 - armado(p.b[i], o).h
    escalon(g, IZ + AN, y, p.b[i], o); pon(g, p.a, IZ, y - 70, est('paso', { s: [260, 230, 205, 180][i] }))
  })

  // la franja se corta al medio: primero es solo una rajadura, y recién después la tapa se va de un tirón
  pecho('mitad', { hold: 4, que: 'Relevo: un corte horizontal levanta la palabra vieja como una tapa; debajo estaba la nueva', a: 'tu voz', b: ['la imita', 'la aprende'] }, (g, t, p) => {
    const y0 = 1235, y1 = 1500, m = 1368, S = iguales(p.b, 260), base = m + 0.27 * S[0].s, a = pr(t, 1.25, 0.12, 'expo'), s = pr(t, 1.55, 0.26, 'in2')
    pon(g, p.a, IZ, 1165, est('paso', { s: 160, w: 520 }))
    if (a > 0) cinta(g, y0, y1, 'manteca-n', () => pon(g, p.b[1], IZ, base, S[1]))
    const vieja = d => () => pon(g, p.b[0], IZ, base + d, S[0]), up = -9 * a - 1500 * s, dn = 9 * a + 700 * s
    if (a <= 0) cinta(g, y0, y1, 'manteca', vieja(0)); else if (s < 1) { cinta(g, y0 + up, m + up + 0.5, 'manteca', vieja(up)); cinta(g, m + dn, y1 + dn, 'manteca', vieja(dn)) }
  })

  // dos letras se dan vuelta en su sitio; el resto les hace lugar tarde
  pecho('letra', { hold: 3.8, que: 'Relevo: dos letras se dan vuelta en su sitio y quedan en manteca; el renglón se acomoda apenas, medio segundo después', a: 'hoy', b: ['cerrás', 'corrés'] }, (g, t, p) => {
    const [A, B] = p.b.map(s => [...s]), S = iguales(p.b, 330, 920), base = 1450, t0 = 1.2, k = pr(t, t0 + 1, 0.3, 'io5'), lugar = (T, st) => letras(g, T, 540, 0, st, () => ({ o: 0 })).letras, a = lugar(p.b[0], S[0]), b = lugar(p.b[1], S[1]); let n = 0
    medio(g, p.a, 1165, est('paso', { s: 170, w: 520 }))
    for (let i = 0; i < max(A.length, B.length); i++) { const de = a[i] || b[i], va = b[i] || a[i], x = mix(de.cx, va.cx, k); if (A[i] === B[i]) { pon(g, B[i], x - va.w / 2, base, S[1]); continue }
      const u = pr(t, t0 + 0.14 * n++, 0.3, 'io5'), T = u < 0.5 ? A[i] : B[i], st = u < 0.5 ? S[0] : { ...S[1], an: mix(min(90, S[1].an), S[1].an, k), sx: mix(0.9, 1, k) }; if (T) g.en(x, base, { sx: max(0.01, Math.abs(1 - 2 * u)) }, () => pon(g, T, -largoT(T, st) / 2, 0, st, { c: u < 0.5 ? g.P.tx : g.P.ac })) }
  })
}
