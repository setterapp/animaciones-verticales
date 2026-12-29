// 16 · Frases largas con ritmo: de ocho a quince palabras contadas en tres a cinco segundos. Lo que se anima es el compás: aceleran, frenan, callan y cambian de cuadro
{ const { pieza, familia, armado, renglones, compas, est, pon, largoT, perfil, ajusta, cajaDe, letras, fila, cinta, cortes, sangra, enCapa, imprenta, sinMarcas, bz, ya, pr, mix, cl } = V9, { min, max, exp } = Math
  familia('frase', 'Frases largas con ritmo', 'Una idea entera contada con compás: acelera, frena, calla, cambia de cuadro y se entiende de corrido')

  // ── lo común del archivo ──
  const CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.35) => CRECE(cl((t - t0) / d)), cual = (t, T) => max(0, T.filter(q => ya(t, q)).length - 1)
  const fr = (n, def, fn) => pieza('t-frase-' + n, 'frase', def, fn)
  // sobre el plano: sombra ancha y baja, que en la remera no se ve y en un plano claro sostiene al blanco
  const pecho = (n, def, fn) => fr(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.7)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })
  // la frase armada por el kit, sin dibujarla: { T, v, i renglón, x, b línea, w, st }. `y` = centro, o el borde con arriba / abajo
  const sitio = (s, x, y, o = {}) => { const B = armado(s, o), X = o.a === 'i' ? x : o.a === 'd' ? x - B.w : x - B.w / 2, Y = y - (o.arriba ? B.y0 : o.abajo ? B.y1 : (B.y0 + B.y1) / 2); return B.fs.flatMap(f => f.ws.map(q => ({ T: q.T, v: q.v, i: f.i, x: X + q.x, b: Y + f.y, w: q.w, st: q.st }))) }
  const entre = (a, b, k) => { const st = { ...a.st }; for (const c of ['s', 'w', 'an', 'ls']) st[c] = mix(a.st[c], b.st[c], k); return { ...a, x: mix(a.x, b.x, k), b: mix(a.b, b.b, k), st } }
  // entra por corte en t0 y suelta el grosor 3 fotogramas después
  const dice = (g, q, t0 = 0) => { if (!ya(g.t, t0)) return; const k = q.st.w > 600 ? pr(g.t, t0 + 0.05, 0.16, 'expo') : 1; pon(g, q.T, q.x, q.b, k < 1 ? { ...q.st, w: mix(480, q.st.w, k), an: mix(min(q.st.an, 95), q.st.an, k) } : q.st) }
  const bloque = s => s.split('|').map(l => '#' + l.trim().replace(/ /g, '_')) // cada renglón, una sola pieza gruesa
  // un texto estirado para llenar una caja: primero con el eje de ancho y el resto a la fuerza
  const llena = (g, T, x0, y0, x1, y1, w = 880) => { if (y1 - y0 < 2) return; const f = perfil(T, est('fuerte')), bot = max(0, f.bot), s = (y1 - y0) / (f.top + bot), m = an => largoT(T, est('fuerte', { s, w, an })), a = m(75), an = 75 + 50 * cl((x1 - x0 - a) / (m(125) - a)); pon(g, T, x0, y1 - bot * s, est('fuerte', { s, w, an, sx: (x1 - x0) / m(an) })) }
  // un renglón de palabras que ocupa justo W: `de(palabra, i)` da su cuerpo y su peso; el ancho de la letra se acomoda solo
  const justa = (ws, W, de) => { ws = ws.map(w => ({ ...w, T: w.T.replace(/tt/g, 't\u200ct') })) /* sin la ligadura «tt», que se mide más angosta de lo que se dibuja */; const q = ws.map(de), E = 0.24 * q[0].s, m = an => q.reduce((a, s, i) => a + largoT(ws[i].T, est('paso', { ...s, an })), E * (q.length - 1)), a = m(75), an = 75 + 50 * cl((W - a) / (m(125) - a)), sx = W / m(an); let X = 0; return ws.map((w, i) => { const st = est('paso', { ...q[i], an, sx }), r = { T: w.T, x: X, st }; X += largoT(w.T, st) + E * sx; return r }) }

  // 1 · tres cuadros con el mismo margen y el mismo borde de arriba. El mes se estira lo que dura; la noche es un golpe
  fr('trescuadros', { pal: 'vino', hold: 4.9, que: 'Tres cuadros por corte con el mismo margen: el mes se estira, la noche es corta y «otro» se hace esperar', a: ['te mira|#un|#mes|#entero', 'te escribe|#una|#noche', 'y le|contesta|#otro'] }, (g, t, p) => {
    const E = [0, 2, 3.05], T = [[0, 0.12, 0.35, 0.5, 0.75], [0, 0.1, 0.22, 0.36], [0, 0.12, 0.24, 0.72]]
    cortes(g, p.a.map((s, j) => ({ en: E[j] ?? 3.05 + 1.2 * (j - 2), dib: t => { const Q = sitio(s, 65, 285, { a: 'i', arriba: true, an: 950, s: 330, s2: 200, justo: true, alto: 1215 }), z = Q.length - 1; Q.forEach((q, i) => {
      const t0 = T[j]?.[i] ?? i * 0.12, lento = !j && q.v === '#', u = pr(t, t0 + 0.03, 0.16, 'expo'); if (j < p.a.length - 1 || i < z) return dice(g, lento ? { ...q, st: { ...q.st, an: mix(75, q.st.an, pr(t, 0.35, 1.55, 'lin')) } } : q, t0)
      if (ya(t, t0)) llena(g, q.T, 65, Q[z - 1].b + 60, 1015, 1500, mix(520, 880, u)) }) } })))
  })

  // 2 · la caja de letra se achica sin parar: lo que mide de alto es el tiempo que se le da a cada paso
  fr('acelera', { pal: 'bermellon', hold: 4.6, que: 'Cada paso dura menos que el anterior y su caja se achica contra el piso; el último vuelve a llenar el cuadro y se queda', a: ['llega', 'lo saludan', 'le preguntan', 'lo dejan', 'lo olvidan'], b: 'se va' }, (g, t, p) => {
    const n = p.a.length, E = [0]; for (let i = 0; i < n; i++) E.push(E[i] + 1.02 * 0.745 ** i); const j = cual(t, E), H = i => 1225 * 0.66 ** i
    if (j < n) llena(g, p.a[j], 65, 1500 - mix(H(j), H(j + 1), (t - E[j]) / (E[j + 1] - E[j])), 1015, 1500); else llena(g, p.b, 65, 1500 - mix(H(n), H(0), imprenta(t, E[n], 0.28)), 1015, 1500)
  })

  // 3 · el párrafo está entero desde el principio; el grosor lo recorre a la velocidad de la voz
  fr('parrafo', { pal: 'tiza', hold: 5.4, que: 'Un párrafo a ancho parejo llena el cuadro; el peso lo recorre palabra por palabra y se queda en las que importan', a: 'el #viernes|tu setter|no hizo|#seguimientos|y el #domingo|los hiciste|vos, en #pijama' }, (g, t, p) => {
    const F = renglones(p.a), ws = F.flat(), T = compas(ws, { t0: 0.15, dur: 4 }); let n = 0, Y = 0, a = 0
    const L = F.map((l, i) => { const m = sinMarcas(l.map(w => w.T).join(' ')), s = 95000 / largoT(m, est('paso', { s: 100, w: 600, an: 98 })); Y += i ? s * 0.74 + a * 0.23 : 0; a = s; return { l, s, Y } }), k = min(1, 1190 / (Y + L[0].s * 0.74)), y0 = 285 + L[0].s * 0.74 * k
    for (const { l, s, Y } of L) { const i0 = n; n += l.length; justa(l, 950, (w, i) => { const e = va(t, T[i0 + i] - 0.05, 0.22), b = i0 + i < ws.length - 1 ? va(t, T[i0 + i + 1] - 0.03, 0.3) : 0; return { s: s * k, w: mix(mix(260, 860, e), w.v === '#' ? 880 : 420, b) } }).forEach(q => pon(g, q.T, 65 + q.x, y0 + Y * k, q.st)) }
  })

  // 4 · el cuadro quieto y medio vacío es la pieza
  fr('pausa', { pal: 'pino', hold: 4.9, que: 'Siete palabras rápidas arriba, un silencio larguísimo con el cuadro quieto y dos palabras más, abajo de todo', a: 'le explicaste|todo, le armaste|el guion', b: 'y', c: 'renunció' }, (g, t, p) => {
    const k = va(t, 2.86, 0.45), T = [0, 0.09, 0.26, 0.4, 0.48, 0.66, 0.74]; let n = 0
    renglones(p.a).forEach((l, j) => justa(l, 950, () => ({ s: 172, w: mix(840, 230, k) })).forEach(q => ya(t, T[n++] ?? 0.82) && pon(g, q.T, 65 + q.x, 412 + j * 166, q.st)))
    if (ya(t, 2.5)) pon(g, p.b, 62, 950, est('paso', { s: 230 })); if (ya(t, 2.82)) llena(g, p.c, 65, 1500 - mix(330, 480, pr(t, 2.82, 0.2, 'expo')), 1015, 1500, mix(560, 880, pr(t, 2.85, 0.16, 'expo')))
  })

  // 5 · cuesta abajo mientras se cuenta el problema; «ordenás» los alinea a todos contra el margen
  fr('ladera', { pal: 'manteca', hold: 4.9, que: 'Los renglones bajan en diagonal hacia la derecha con el problema y, con la salida, vuelven todos al margen', a: 'subís|un video,|entran|mensajes,|no llegás,|hasta que', b: 'ordenás' }, (g, t, p) => {
    const L = p.a.split('|'), n = L.length, T = [0, 0.28, 0.75, 0.98, 1.5, 2.15], T1 = 2.95, s = i => min(230, 1380 / n) * 0.885 ** i; let b = 285 + 0.74 * s(0), x = 0
    L.forEach((l, i) => { const st = est('paso', { s: s(i), w: 560 }), X = max(0, min(82 * i, 950 - largoT(l, st))), t0 = T[i] ?? 2.15 + 0.3 * (i - 5); if (i) b += s(i) * 0.9; if (ya(t, t0)) pon(g, l, 65 + mix(X, 0, va(t, T1 + 0.045 * i, 0.4)) - (X - x) * (1 - pr(t, t0, 0.3)), b, st); x = X })
    const c = cajaDe(p.b, 65, 0, { a: 'i', s: 330, an: 950 }); dice(g, { ...c, x: 65, b: 1500 }, T1)
  })

  // 6 · cada palabra es un golpe de tambor: llena el cuadro, se apaga en una raya y deja el silencio; el silencio es cada vez más largo
  fr('golpes', { pal: 'tiza', hold: 4, que: 'Una palabra por golpe a cuadro lleno; cada una se apaga en una raya y deja un silencio más largo que el anterior', a: ['más', 'leads', '¿para', 'quién?'] }, (g, t, p) => {
    const n = p.a.length, E = p.a.map((_, i) => i * 0.62 + 0.095 * i * (i + 1) / 2 * (i > 1 ? 1.2 : 1)), j = cual(t, E), u = t - E[j], k = j === n - 1 ? 1 : 1 - pr(u, 0.4, 0.13, 'in2'), h = 1840 * k * mix(0.86, 1, pr(u, 0, 0.1, 'expo'))
    if (h > 4) fila(g, p.a[j], 40, 1040, 960 - h / 2, h)
  })

  // 7 · el apuro se ve: el mismo bloque se angosta sin parar, hasta que la última se toma todo el ancho
  pecho('relato', { hold: 4.9, que: 'Un cuento en cuatro líneas que se reemplazan en el pecho, cada vez más angostas por el apuro; la última es ancha', a: ['eran las once,|Sofi preguntó', 'le dijeron|que mañana', 'mañana nadie|se acordó', 'y compró|en otro lado'] }, (g, t, p) => {
    const E = [0.05, 1.3, 2.25, 3.1], n = p.a.length, j = cual(t, E), fin = j === n - 1, W = fin ? mix(640, 940, pr(t, E[j] + 0.04, 0.2, 'expo')) : mix(930, 730, cl((t - 0.4) / 2.7)), F = renglones(p.a[j]), T = compas(F.flat(), { t0: E[j], dur: fin ? 0.75 : 0.62 }); let i = 0
    F.forEach((l, m) => justa(l, W, () => ({ s: 164, w: fin ? 880 : 680 })).forEach(q => ya(t, T[i++]) && pon(g, q.T, 540 - W / 2 + q.x, 1290 + (m - (F.length - 1) / 2) * 172 + 56, q.st)))
  })

  // 8 · lo que se acaba de leer sube al techo en chico: al final arriba quedó escrito el resumen
  fr('memoria', { pal: 'manteca', hold: 5.4, que: 'Cada idea entra enorme y manda a la anterior al techo, en chico; al final arriba quedó el resumen', a: ['un lead|comenta', 'le llega|el mensaje', 'pregunta|el precio', 'y nadie|sigue'] }, (g, t, p) => {
    const E = [0, 1.2, 2.35, 3.5]; p.a.forEach((s, i) => { const t0 = E[i] ?? 3.5 + 1.1 * (i - 3), sig = i < p.a.length - 1 ? E[i + 1] ?? 3.5 + 1.1 * (i - 2) : 99; if (!ya(t, t0)) return
      const Q = sitio(bloque(s), 65, 1500, { a: 'i', abajo: true, an: 950, s: 330, justo: true, alto: 800 }), st = est('paso', { s: 96, w: 480 }); let x = 65
      Q.forEach((q, j) => { const c = { ...q, x, b: 352 + i * 108, st }; x += largoT(q.T, st) + 24; dice(g, entre(q, c, va(t, sig - 0.32 + 0.09 * j, 0.36)), t0 + 0.22 * j) }) })
  })

  // 9 · la columna sube sin parar y se clava cuando aparece la palabra que la frena
  fr('columnaunica', { pal: 'bermellon', hold: 4.6, que: 'Una palabra por renglón contra el borde derecho; el cuadro baja por la columna sin parar hasta la que la frena', a: 'te|conoce|por|tus|reels|y le|contesta|un', b: 'extraño' }, (g, t, p) => {
    const L = p.a.split('|'), n = L.length, P = 205, c = cajaDe(p.b, 65, 0, { a: 'i', s: 330, an: 950 }), fin = 0.35 + (n - 0.4) * 0.34, f = t < fin ? max(0, t - 0.35) / 0.34 : n - 0.4 + 0.4 * pr(t, fin, 0.12), y = i => 1000 + (i - f) * P
    sangra(g, () => { L.forEach((l, i) => { const k = exp(-(((y(i) - 1000) / 150) ** 2)) * (1 - pr(t, fin, 0.3)), st = est('paso', { s: 200, w: mix(420, 880, k), an: mix(92, 112, k) }); if (y(i) > -60 && y(i) < 2150) pon(g, l, 1015 - largoT(l, st), y(i), st) }); pon(g, c.T, 65, y(n - 1) + 285, c.st) })
  })

  // 10 · el hueco se llena con algo cada vez más chico, hasta que solo queda el punto
  pecho('preguntacierra', { hold: 5, que: 'La oración se detiene siempre en el mismo hueco, que cada vez se llena con algo más chico hasta quedar vacío', a: 'entre chat y chat|te queda tiempo para', b: ['grabar', 'comer', 'dormir'] }, (g, t, p) => {
    const E = [0.95, 2, 2.95, 3.8], n = p.b.length, j = cual(t, E), S = i => i < n ? 262 * 0.6 ** i : 0, Q = sitio(p.a, 110, 1105, { a: 'i', arriba: true, an: 800, s2: 106, justo: true, voces: { paso: { w: 600 } } }), T = compas(Q, { t0: 0, dur: 0.95 }), b0 = Q[Q.length - 1].b
    Q.forEach((q, i) => dice(g, q, T[i])); if (!ya(t, E[0])) return; const st = ajusta(p.b[0], est('fuerte', { s: 262 }), 890), z = i => S(i) * st.s / 262, s = j ? mix(z(j - 1), z(j), va(t, E[j], 0.26)) : z(0)
    if (j < n) pon(g, p.b[j], 110, b0 + 44 + 0.74 * s, { ...st, s, w: mix(560, 880, pr(t, E[j] + 0.03, 0.16, 'expo')) }); else { const q = Q[Q.length - 1]; pon(g, '.', q.x + q.w + 2, b0, est('fuerte', { s: q.st.s * mix(1.9, 1.35, pr(t, E[n], 0.2, 'expo')) })) }
  })

  // 11 · el renglón del doblez: a mitad de frase la otra tinta baja como una tapa y la segunda mitad se lee ahí
  fr('dosmitades', { pal: 'tiza', hold: 4.4, que: 'La primera mitad se cuenta arriba con una tinta; a mitad de frase baja la otra y la segunda mitad entra abajo', a: 'pagaste|para que te|#encuentren', b: 'y nadie los|#recibió' }, (g, t, p) => {
    const o = { a: 'i', an: 950, s: 330, s2: 190, justo: true }, k = imprenta(t, 1.8, 0.34), T = [0, 0.32, 0.46, 0.58, 0.8], U = [2.02, 2.16, 2.4, 2.85]
    sitio(p.a, 65, 905, { ...o, abajo: true, alto: 620 }).forEach((q, i) => dice(g, q, T[i] ?? 0.8 + 0.12 * (i - 4))); cinta(g, 960, 960 + 964 * k, 'tiza-n', () => sitio(p.b, 65, 1025, { ...o, arriba: true, alto: 520 }).forEach((q, i) => dice(g, q, U[i] ?? 2.85 + 0.12 * (i - 3))))
  })

  // 12 · se dice de a bocanadas: las palabras salen juntas, el renglón se suelta como al exhalar y después hay aire
  pecho('respiro', { hold: 5.2, que: 'La oración se dice en tres bocanadas: palabras juntas, el renglón se suelta al exhalar, y aire', a: ['primero|le hablás como|a una persona', 'después|le preguntás|qué necesita', 'y recién ahí|le ofrecés|#algo'] }, (g, t, p) => {
    const E = [0.05, 1.7, 3.35], n = p.a.length, j = cual(t, E), u = t - E[j], fin = j === n - 1; if (u < 0 || (!fin && u > 1.4)) return
    const W1 = [780, 850, 930][min(j, 2)], W = mix(600, W1, pr(u, 0.12, 1.1, 'sua')), F = renglones(p.a[j]).map(l => ({ l, s: min(l[0].v === '#' ? 256 : 172, 88 * W1 / largoT(l.map(w => w.T).join(' '), est('paso', { w: 560 }))) })); let i = 0, Y = 0, a = 0
    F.forEach(f => { Y += a ? f.s * 0.74 + a * 0.25 : f.s * 0.74; a = f.s; f.Y = Y }); F.forEach(({ l, s, Y: b }) => justa(l, W, w => ({ s, w: w.v === '#' ? mix(500, 900, va(u, 0.6, 0.4)) : 560 })).forEach(q => ya(u, 0.07 * i++) && pon(g, q.T, 540 - W / 2 + q.x, 1295 - Y / 2 + b, q.st)))
  })

  // 13 · se borran las palabras chicas; los sustantivos se estiran hasta llenar el cuadro y se entiende igual
  fr('telegrama', { pal: 'vino', hold: 5.4, que: 'La frase pierde todas las palabras chicas y los sustantivos que quedan se estiran hasta llenar el cuadro', a: 'tu #reel|trajo un #chat|que quedó en|#silencio|y terminó|en #olvido' }, (g, t, p) => {
    const Q = sitio(p.a, 65, 285, { a: 'i', arriba: true, an: 950, s: 235, s2: 135, sg: 'borde', alto: 1215, aire: 30 }), T = compas(Q, { t0: 0, dur: 2.1 }), F = Q.filter(q => q.v === '#'), n = F.length, al = (1500 - 280 - 26 * (n - 1)) / n; let c = 0
    Q.forEach((q, i) => { if (q.v !== '#') { if (t < 2.65 + 0.06 * c++) dice(g, q, T[i]); return }
      const r = F.indexOf(q), k = va(t, 3.35 + 0.1 * (n - 1 - r), 0.4) /* la de abajo primero: le hace lugar a la de arriba */; if (k <= 0) return dice(g, q, T[i]); const f = perfil(q.T, q.st), y = 280 + r * (al + 26), v = [q.b - f.top * q.st.s, q.b + max(0, f.bot) * q.st.s]; llena(g, q.T, mix(q.x, 65, k), mix(v[0], y, k), mix(q.x + q.w, 1015, k), mix(v[1], y + al, k)) })
  })

  // 14 · bloque chico y parejo; la línea que dice «se corta» se sale de la caja
  fr('carta', { pal: 'tiza', hold: 4.8, que: 'Un bloque chico y parejo con mucho margen; a mitad de lectura una sola línea se sale hacia la derecha y deja el hueco', a: 'no te falta|gente, te|falta saber|#dónde se corta|la conversación' }, (g, t, p) => {
    const F = renglones(p.a), W = 770, k = va(t, 2.5, 0.5), T = compas(F.flat(), { t0: 0, dur: 1.75 }); let n = 0, Y = 0, a = 0
    const L = F.map(l => { const s = min(225, 100 * W / largoT(l.map(w => w.T).join(' '), est('paso', { s: 100, w: 520, an: 96 }))); Y += a ? s * 0.76 + a * 0.24 : s * 0.74; a = s; return { l, s, Y } }), y0 = 925 - Y / 2
    for (const { l, s, Y } of L) { const sale = l[0].v === '#' ? k : 0, i0 = n; n += l.length; justa(l, W, () => ({ s, w: mix(520, 900, sale) })).forEach((q, i) => ya(t, T[i0 + i]) && pon(g, q.T, 60 + 195 * sale + q.x, y0 + Y, q.st)) }
  })

  // 15 · la franja respira con las comas: se abre para decir, se cierra en la pausa, y en la última se queda
  pecho('cinta', { hold: 4.9, que: 'La oración pasa por una franja que se abre y se cierra con cada coma; en las pausas no se ve nada', a: ['lo grabaste,', 'lo editaste,', 'lo subiste'], b: 'y lo contestó|#cualquiera' }, (g, t, p) => {
    const n = p.a.length, E = [...p.a.map((_, i) => 0.05 + i * 0.92), 0.05 + n * 0.92 + 0.12], j = cual(t, E), u = t - E[j], fin = j === n, al = fin ? 420 : 230, k = pr(u, 0, 0.16, 'expo') * (fin ? 1 : 1 - pr(u, 0.6, 0.12, 'in2')), y = fin ? 1300 : 1180 + 115 * j
    cinta(g, y - al / 2 * k, y + al / 2 * k, 'manteca', () => { if (fin) return sitio(p.b, 540, y, { an: 950, s: 260, s2: 130, alto: 372, justo: true }).forEach((q, i) => dice(g, q, E[j] + [0.04, 0.12, 0.2, 0.62][min(i, 3)])); const st = ajusta(p.a[j], est('fuerte', { s: 190, an: 110 }), 950); pon(g, p.a[j], 65, y + st.s * 0.27, st) })
  })

  // 16 · la frase corre arriba y, a la misma velocidad, la palabra de abajo se queda sin peso
  fr('letragrande', { pal: 'pino', hold: 4.6, que: 'La frase corre en un renglón arriba mientras abajo la palabra enorme pierde grosor letra por letra, al mismo paso', a: 'y mientras lo pensaba se le fueron las', b: 'ga|nas' }, (g, t, p) => {
    const ws = renglones(p.a).flat(), st = est('paso', { s: 134, w: 600 }), T = compas(ws, { t0: 0.35, dur: 2.6 }); let X = 0; const q = ws.map((w, i) => { const x = X, l = largoT(w.T, st); X += l + 33; return { T: w.T, x, x1: x + l, t: T[i] } }), corre = q.reduce((a, w) => mix(a, q.find(v => w.x1 - v.x <= 950)?.x ?? w.x, va(t, w.t - 0.12, 0.3)), 0) // el renglón corre hasta que la palabra que suena entra, y siempre arranca en palabra entera
    g.recorta(c => c.rect(56, 200, 1024, 400), () => q.forEach(w => ya(t, w.t) && w.x1 > corre && pon(g, w.T, 65 + w.x - corre, 420, st)))
    const Q = sitio(bloque(p.b), 65, 1500, { a: 'i', abajo: true, an: 950, s: 700, justo: true, alto: 960 }), n = Q.reduce((a, c) => a + [...c.T].length, 0); let i0 = 0
    Q.forEach(c => { const m = i0; i0 += [...c.T].length; letras(g, c.T, c.x, c.b - c.st.s * 0.35, c.st, i => { const k = pr(t, 0.75 + (m + i) * 2.2 / n, 0.6, 'sua'); return { w: mix(880, 200, k), an: mix(c.st.an, 80, k) } }, { a: 'i' }) })
  })

  // 17 · en el pulso la palabra aparece colgada y cae un instante después; la última cae antes de que le toque
  pecho('contrarritmo', { hold: 4.6, que: 'Cada palabra se asoma en el pulso y cae un instante tarde; la última se adelanta a la que tenía delante', a: 'el problema nunca|fue la gente,|fue el #orden' }, (g, t, p) => {
    const Q = sitio(p.a, 540, 1300, { an: 940, s: 220, s2: 104, sg: [0, 0, 0], aire: 62, voces: { paso: { w: 640 } } }), n = Q.length, B = 0.34
    Q.forEach((q, i) => { const t0 = 0.1 + i * B, z = i === n - 1; if (z) return dice(g, q, t0 - B * 0.75); if (!ya(t, t0)) return; const k = pr(t, t0 + 0.2, 0.09, 'in2'); pon(g, q.T, q.x, q.b - 46 * (1 - k), { ...q.st, w: mix(240, 640, k) }) })
  })

  // 18 · el renglón de abajo no se mueve; cada vez que lo dice otro pierde peso, hasta que contesta el lead
  fr('recorre', { pal: 'tiza', hold: 5.4, que: 'La excusa está clavada abajo y arriba cambia quién la dice; en el cuarto cuadro habla el lead y la excusa desaparece', a: 'yo pensé|que lo|hacías vos', b: ['el setter:', 'el closer:', 'tu socio:', 'el lead:'], c: 'chau' }, (g, t, p) => {
    const E = [0, 1.75, 2.65, 3.5], n = p.b.length, j = cual(t, E), Q = sitio(p.a, 65, 1500, { a: 'i', abajo: true, an: 950, s2: 150, justo: true, alto: 800, voces: { paso: { w: 780 } } }), k = va(t, E[1], 0.3) + va(t, E[2], 0.3)
    dice(g, { ...cajaDe(p.b[j], 65, 0, { a: 'i', s: 220, an: 950, ancho: 100 }), x: 65, b: 440 }, E[j]); if (j === n - 1) { const c = cajaDe(p.c, 65, 0, { a: 'i', s: 560, an: 950 }); return dice(g, { ...c, x: 65, b: 1500 }, E[j] + 0.55) }
    let x = 0, r = -1; Q.forEach((q, i) => { const st = { ...q.st, w: mix(q.st.w, 230, k / 2) }; x = q.i === r ? x : 65; r = q.i; if (ya(t, 0.4 + 0.15 * i)) pon(g, q.T, x, q.b, st); x += largoT(q.T, st) + 0.24 * st.s })
  })

  // 19 · la última palabra ya estaba; la frase se mete encima, la achata, y al llegar a ella le devuelve el cuadro
  fr('final-primero', { pal: 'manteca', hold: 4.4, que: 'Arranca con la última palabra a cuadro lleno; la frase se mete encima desde el principio y al llegar a ella ya se sabía', a: ['si contestás', 'segundo', 'llegás'], b: 'tarde' }, (g, t, p) => {
    const T = p.a.map((_, i) => 0.95 + i * 0.5), fin = T[T.length - 1] + 0.62, w = [...p.a.map((_, i) => imprenta(t, T[i])), mix(mix(1, 0.5, imprenta(t, T[0])), 4.2, imprenta(t, fin, 0.3))], S = w.reduce((a, b) => a + b, 0), vis = w.filter(v => v > 0.02).length, al = 1840 - 10 * (vis - 1); let y = 40
    ;[...p.a, p.b].forEach((s, i) => { const h = w[i] / S * al; fila(g, s, 40, 1040, y, h); if (w[i] > 0.02) y += h + 10 })
  })

  // 20 · cuatro renglones a los gritos que se aplastan de golpe; de esa línea sale lo importante, en voz baja
  pecho('susurro', { hold: 4.2, que: 'Cuatro renglones gruesos y rápidos; de golpe la voz baja y lo importante queda solo, en fina, un segundo entero', a: 'más anuncios,|más reels,|más gente,|más todo', b: '¿y quién contesta?' }, (g, t, p) => {
    const F = renglones(p.a), n = F.length, T1 = 0.05 + n * 0.36 + 0.25, k = 1 - pr(t, T1, 0.13, 'in2'), P = 440 / n; if (k > 0.02) return g.en(0, 1300, { sy: k }, () => F.forEach((l, j) => justa(l, 920, () => ({ s: P * 1.06, w: 890 })).forEach((q, i) => ya(t, 0.05 + 0.36 * j + 0.1 * min(i, 1)) && pon(g, q.T, 80 + q.x, (j + 1 - n / 2) * P - P * 0.12, q.st))))
    if (ya(t, T1 + 0.4)) sitio(p.b, 540, 1300, { an: 940, s2: 112, sg: [0.5], voces: { paso: { w: 300 } } }).forEach((q, i) => ya(t, T1 + 0.4 + 0.16 * i) && pon(g, q.T, q.x, q.b, q.st))
  })
}
