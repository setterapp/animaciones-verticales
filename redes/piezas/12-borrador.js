// Familia 12: lo que se escribe y se borra. El campo de escribir como escenario de un dedo que piensa. Conversaciones inventadas.
{ const { pr, mix, cl, rnd, alfa, mide, caja, tecleo, limpia } = V9, { max, min, sin, exp, round, floor, PI } = Math
  // las que van sobre el plano se despiden todas juntas, desenfocándose
  const pieza = (n, fam, def, fn) => V9.pieza(n, fam, def, def.sobre ? (g, t, p, D) => { const u = (t - D + 0.42) / 0.36; if (u <= 0) fn(g, t, p, D); else if (u < 1) g.borroso(44 * u, () => fn(g, t, p, D), 1 - u) } : fn)
  V9.familia('borrador', 'Lo que se escribe y se borra', 'El campo de escribir como escenario de un dedo que piensa')

  // ══ Ayudas de esta familia ══
  const LS = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, an = (s, z, w = 400) => mide(String(s), { s: z, w, f: 'i', ls: LS(z) })
  const tx = (g, s, x, y, z, c, a = 'i', w = 400, o = 1) => s && g.txt(String(s), x, y, { s: z, w, f: 'i', ls: LS(z), c, a, o })
  const nren = (s, A, z) => V9.renglones(limpia(s).trimEnd() || ' ', A, z).n
  const late = u => u < 0.52 || (u - 0.52) % 1 >= 0.4
  // párrafo editable: cur = en qué letra está el cursor · u = segundos desde la última tecla · sel [i0, i1] trozo seleccionado · tono (i) => color de la palabra que empieza en i
  const parrafo = (g, s, x, y, A, z, o = {}) => { s = limpia(s); const q = V9.tema(g, o), v = s.trimEnd(), c = o.c || q.tx; let p = 0
    const R = V9.renglones(v || ' ', A, z).L.map((l, j) => { const i = max(p, v.indexOf(l.s, p)); p = i + l.s.length; return { s: v ? l.s : '', i, f: i + l.s.length, y: y + (j + 0.5) * z * 1.24 } })
    const pos = i => { let r = R[0]; for (const l of R) if (i >= l.i) r = l; return [x + an(s.slice(r.i, i), z), r.y] }
    if (o.solo) return { pos, R }
    const S = o.sel && R.map(l => [max(o.sel[0], l.i), min(o.sel[1], l.f), l]).filter(e => e[1] > e[0]).map(([a, b, l]) => [x + an(s.slice(l.i, a), z), x + an(s.slice(l.i, b), z), l.y])
    if (S) for (const [a, b, yy] of S) g.rect(a - z * 0.03, yy - z * 0.6, b - a + z * 0.06, z * 1.2, z * 0.04, alfa(q.cur, q.selO))
    for (const l of R) { if (!o.tono) tx(g, l.s, x, l.y, z, c); else { let i = l.i; for (const w of l.s.split(' ')) { tx(g, w, pos(i)[0], l.y, z, o.tono(i)); i += w.length + 1 } } }
    if (S && S.length) for (const [X, Y, d] of [[S[0][0] - z * 0.03, S[0][2], -1], [S[S.length - 1][1] + z * 0.03, S[S.length - 1][2], 1]]) { const w = max(5, z * 0.035); g.rect(X - w / 2, Y - z * 0.6, w, z * 1.2, 0, q.cur); g.circ(X, Y + d * z * 0.64, z * 0.105, q.cur) }
    else if (o.cur !== false && late(o.u ?? 9)) { const [X, Y] = pos(o.cur ?? s.length); g.rect(X + z * 0.03, Y - z * 0.62, max(4, z * 0.07), z * 1.24, z * 0.04, q.cur) }
    return { pos, R } }
  // campo que crece hacia arriba desde y1. macro: de borde a borde, sin botones · n = renglones (puede venir animado) · hay = botón de enviar · ap = apretado · solo = medir
  const medC = (g, o) => { const z = o.s || 80, ig = g.P.app === 'ig', mac = !!o.macro, bt = o.boton !== false && !mac, W = mac ? 1240 : 960 - (bt && !ig ? z * 2.3 : 0), P = mac ? 151 : z * 0.72; return { z, ig, mac, bt, W, P, A: mac ? 938 : W - 2 * P - (bt && ig ? z * 1.9 : 0), x0: mac ? -80 : 60 } }
  const campo = (g, s, y1, o = {}) => { const M = medC(g, o), { z, ig, mac, bt, W, P, A, x0 } = M, q = V9.tema(g, o), n = o.n ?? nren(s, A, z), h = (n * 1.24 + 0.86) * z, b = caja(x0, y1 - h, W, h, { A, z }), by = y1 - z * 1.05, yl = y1 - (nren(s, A, z) * 1.24 + 0.86) * z, yt = (s.length ? min(b.y0, yl) : yl) + z * 0.43, bx = ig ? 1020 - z * 1.35 : 1020 - z * 1.05
    b.boton = caja(bx - z, by - z, 2 * z, 2 * z); b.pos = i => parrafo(g, s, x0 + P, yt, A, z, { solo: true }).pos(i); if (o.mide) return b
    V9.pon(g, b, o, () => { if (mac && !g.p.sobre) g.rect(0, b.y0 - z * 0.22, 1080, h + z * 0.44, 0, q.barra); g.rect(x0, b.y0, W, h, mac ? 0 : z * 1.05, q.campo); const hay = o.hay ?? s.length > 0
      if (bt) { if (hay) { const c = o.ap ? (ig ? '#a9b6ff' : '#a5d6ae') : q.bot; if (ig) { g.rect(bx - z * 1.1, by - z * 0.78, z * 2.2, z * 1.56, z, c); V9.icono(g, 'avion', bx, by, z * 0.88, '#ffffff') } else { g.circ(bx, by, z * 1.05, c); V9.icono(g, 'enviar', bx + z * 0.04, by, z * 1.12, q.onBot, { lleno: true }) } } else if (ig) V9.icono(g, 'micro', bx + z * 0.3, by, z * 0.95, q.tx); else { g.circ(bx, by, z * 1.05, q.campo); V9.icono(g, 'micro', bx, by, z * 0.95, q.tx) } }
      g.recorta(c => c.rect(x0, b.y0, W, h), () => { if (!s.length && o.guia !== false) tx(g, o.guia || (ig ? 'Mensaje…' : 'Mensaje'), x0 + P + z * 0.16, yt + z * 0.62, z, q.ph); parrafo(g, s, x0 + P, yt, A, z, o) }) }, g.p.sobre ? 'foco' : 'corte'); return b }
  // sobre el plano el campo es translúcido: la burbuja que nace detrás no se ve hasta que asoma por arriba
  const asoma = (g, b, fn) => g.recorta(c => c.rect(0, 0, 1080, b.y0 - 14), fn)
  // cuántos renglones ocupa lo tecleado, deslizándose de uno a otro en 0,18 s
  const alto = (t, k, t0, A, z) => { let n = 1, v = 1; for (let i = 0; i < k.n; i++) { const q = nren(k.E[i][1], A, z); if (q !== n) { v += (q - n) * pr(t, t0 + k.E[i][0], 0.18); n = q } } return v }
  // tecleo sobre un campo de medidas dadas, todo junto
  const teclea = (g, pasos, t0, y1, o = {}) => { const { A, z } = medC(g, o), k = tecleo(pasos, g.t - t0, { vel: o.vel || 1.4, duda: false }); return { k, fin: t0 + k.fin, hitos: k.hitos.map(v => v + t0), n: alto(g.t, k, t0, A, z), u: g.t < t0 ? g.t : k.u, s: k.s } }

  // ══ 1. Tres finales para la misma frase; sale el más corto ══
  pieza('r-borra-dos-finales', 'borrador', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'La primera mitad queda fija; el final se borra y cambia tres veces, y sale el más corto', fijo: 'te llamo', a: 'cuando', b: 'mañana', c: 'ahora',
  }, (g, t, p) => {
    const z = 88, Y = 1490, pre = p.fijo + ' ', k = tecleo([pre + p.a, 0.5, '<' + p.a.length, 0.25, p.b], t - 0.5, { vel: 1.5, duda: false }), ts = 0.5 + k.fin + 0.45, tr = ts + 0.65, c = tecleo([p.c], t - tr, { vel: 1.3 }), te = tr + c.fin + 0.5, ido = t >= te + 0.12
    const s = ido ? '' : t >= tr ? pre + c.s : k.s, sel = t >= ts && t < tr ? [pre.length, pre.length + p.b.length] : null
    const b = campo(g, s, Y, { s: z, t0: 0.1, sel, cur: ido ? false : undefined, u: t < 0.5 ? t : t >= tr ? c.u : k.u, ap: t >= te })
    if (ido) asoma(g, b, () => V9.wa(g, pre + p.c, 1020, b.y0 - 34, { yo: true, v: 'b', s: 100, t0: te + 0.12 }))
  })

  // ══ 2. El mensaje listo que nadie manda ══
  pieza('r-borra-queda-ahi', 'borrador', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Lo escribe, no toca enviar, cierra el teclado y en la fila del chat queda «Borrador»', a: 'hola! viste lo que te mandé', nombre: 'Caro', hora: '18:20',
  }, (g, t, p) => {
    const te = 3.3, o = { s: 78, vel: 2 }, w = teclea(g, [p.a], 0.35, 0, o), baja = pr(t, te, 0.34, 'inout') * 470
    if (t < te + 0.75) { const b = campo(g, w.s, 1486 + baja * 0.72, { ...o, n: w.n, u: w.u, cur: t < te ? undefined : false, tf: te + 0.4, sale: 'funde' }); V9.teclado(g, 1510 + baja, { tec: t < te ? w.k : null }) }
    V9.fila(g, { nombre: p.nombre, texto: p.a, hora: p.hora, borrador: true }, 540, 1190, { s: 72, an: 890, piel: true, t0: te + 0.6 })
  })

  // ══ 3. Escribir sin pensar: las tres sugerencias del teclado ══
  pieza('r-borra-sugerencias', 'borrador', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'El dedo toca una sugerencia detrás de otra y sale la frase de siempre', // en cada paso, la palabra con * es la que toca
    pasos: ['*hola|buenas|dale', 'qué|*cómo|todo', 'va|vas|*estás', 'todo|*cualquier|bien', '*cosa|duda|día', 'avisá|dale|*avisame'], despues: 'gracias|hola|dale',
  }, (g, t, p) => {
    const tt = [0.75, 1.3, 1.78, 2.35, 2.8, 3.25], n = tt.filter(q => t >= q).length, L = p.pasos.map(s => { const w = s.split('|'), i = max(0, w.findIndex(q => q[0] === '*')); return { w: w.map(limpia), i } }), s = L.slice(0, n).map(e => e.w[e.i]).join(' ')
    const Y = 1378, o = { s: 72 }, { A, z } = medC(g, o); let nr = 1; for (let i = 0; i < n; i++) nr += (nren(L.slice(0, i + 1).map(e => e.w[e.i]).join(' '), A, z) - nren(L.slice(0, i).map(e => e.w[e.i]).join(' '), A, z)) * pr(t, tt[i], 0.18)
    campo(g, s + (s ? ' ' : ''), Y, { ...o, n: nr, t0: 0.1, u: t - (tt[n - 1] ?? 0) })
    const y = Y + 20, h = 132, X = i => 60 + 320 * (i + 0.5), b = caja(60, y, 960, h), w = L[n] ? L[n].w : p.despues.split('|'), q = V9.tema(g)
    V9.pon(g, b, { t0: 0.1 }, () => { g.rect(60, y, 960, h, 44, 'rgba(37,38,40,0.85)'); const a = n && t < tt[n - 1] + 0.16 ? L[n - 1].i : -1; if (a >= 0) g.rect(X(a) - 148, y + 14, 296, h - 28, 32, alfa('#ffffff', 0.26)); for (const i of [1, 2]) g.rect(60 + 320 * i - 1.5, y + 36, 3, h - 72, 0, q.ln); const v = a >= 0 ? L[n - 1].w : w; v.slice(0, 3).forEach((e, i) => tx(g, e, X(i), y + h / 2, min(62, 62 * 280 / an(e, 62)), '#ffffff', 'c')) }, 'foco')
    V9.dedo(g, tt.map((q, i) => [q - 0.06, [X(L[i].i) + 40, y + h / 2 + 34]]), { toca: tt, tf: 3.7 })
  })

  // ══ 4. La plantilla con los huecos sin llenar ══
  pieza('r-borra-plantilla', 'borrador', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'Pega la plantilla y la manda con los corchetes puestos', a: 'Hola *[NOMBRE] vi que te interesa [PRODUCTO]', menu: 'Pegar', hora: '10:05',
  }, (g, t, p) => {
    const tp = 1.45, te = 2.5, Y = 1500, z = 72, s = t >= tp ? limpia(p.a) : '', o = { s: z }, { A } = medC(g, o), n = mix(1, nren(limpia(p.a), A, z), pr(t, tp, 0.18))
    const b = campo(g, s, Y, { ...o, n, t0: 0.1, tf: te + 0.14, sale: 'corte', u: t < tp ? t : t - tp, ap: t >= te })
    const w = an(p.menu, 66, 500) + 90, m = caja(b.x0 + 30, Y - z * 2.1 - 164, w, 126)
    V9.pon(g, m, { t0: 0.75, tf: tp, entra: 'nace', py: 1, sale: 'funde' }, () => { g.poli([[m.x - 26, m.y1 - 2], [m.x + 26, m.y1 - 2], [m.x, m.y1 + 24]], '#2b2d30'); g.rect(m.x0, m.y0, w, 126, 34, t >= tp - 0.1 ? '#55595e' : '#2b2d30'); tx(g, p.menu, m.x, m.y, 66, '#ffffff', 'c', 500) })
    V9.dedo(g, [[1.15, [m.x + 30, m.y + 20]], [2.35, b.boton]], { toca: [tp - 0.05, te], tf: te + 0.2 })
    if (t >= te + 0.14) V9.wa(g, p.a, 1020, Y, { yo: true, v: 'b', s: 84, an: 960, hora: p.hora, t0: te + 0.14, visto: [te + 0.3, te + 0.65, te + 1.7], sel: te + 1.05 })
  })

  // ══ 5. Entra otro mensaje mientras contesta ══
  pieza('r-borra-se-cruza', 'borrador', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Está por mandar el precio, entra otro mensaje del lead, lo relee y contesta eso', a: 'el precio es', lead: 'ah, y tengo una lesión', b: 'contame de la lesión',
  }, (g, t, p) => {
    const Y = 1490, tl = 1.5, o = { s: 72, vel: 1.6 }, w = teclea(g, [p.a, 1.35, '<', 0, p.b], 0.4, Y, o), te = w.fin + 0.4, ido = t >= te + 0.12
    const b = campo(g, w.s, Y, { ...o, n: w.n, t0: 0.1, u: w.u, ap: t >= te, tf: te + 0.12, sale: 'corte' }), r = V9.wa(g, p.b, 1020, Y, { yo: true, v: 'b', s: 84, solo: true })
    const y = mix(b.y0, r.y0, pr(t, te + 0.12, 0.28)); asoma(g, { y0: y }, () => V9.wa(g, p.lead, 60, y - 34, { v: 'b', s: 84, t0: tl }))
    if (ido) V9.wa(g, p.b, 1020, Y, { yo: true, v: 'b', s: 84, t0: te + 0.12 })
  })

  // ══ 6. Un signo de pregunta solo: la pregunta se escribe adelante y lo empuja ══
  pieza('r-borra-signo', 'borrador', {
    sobre: true, pal: 'vidrio-dm', hold: 6.8, que: 'En el campo hay solo un «?»; casi lo manda, vuelve el cursor atrás y escribe adelante la pregunta que faltaba', a: '?', b: 'te sirve a la mañana',
  }, (g, t, p) => {
    const Y = 1480, z = 104, t1 = 2.15, t2 = 2.55, o = { s: z }, { A } = medC(g, o), k = tecleo([p.b], t - t2, { vel: 1.75, duda: false }), te = t2 + k.fin + 0.75, ido = t >= te + 0.12, s = (t < t2 ? '' : k.s) + p.a
    // el signo está desde el principio y nadie lo toca: lo corren las palabras
    let n = 1, v = 1; for (let i = 0; i < k.n; i++) { const q = nren(k.E[i][1] + p.a, A, z); if (q > n) { v += (q - n) * pr(t, t2 + k.E[i][0] - 0.02, 0.12); n = q } }
    const b = campo(g, s, Y, { ...o, n: v, t0: 0.1, cur: t < t1 ? s.length : s.length - p.a.length, u: t < t1 ? t : t < t2 ? t - t1 : k.u, ap: t >= te, tf: te + 0.12, sale: 'corte' })
    // el dedo va a enviar, se arrepiente y toca antes del signo
    V9.dedo(g, [[0.75, [b.boton.x - 40, b.boton.y + 170]], [1.25, [b.boton.x + 10, b.boton.y + 40]], [2.1, [b.x0 + 96, b.boton.y + 62]]], { toca: t1, tf: t1 + 0.25 })
    V9.dedo(g, [[te - 0.12, [b.boton.x + 14, b.boton.y + 26]]], { toca: te, tf: te + 0.2 })
    if (ido) V9.dm(g, p.b + p.a, 1020, Y, { yo: true, v: 'b', s: 112, an: 900, t0: te + 0.12 })
  })

  // ══ 7. Las tres de la mañana: la única luz es el campo ══
  pieza('r-borra-tres-am', 'borrador', {
    pal: 'noche', hold: 7, que: 'A oscuras: el resplandor del campo sube con cada letra y baja cuando duda', a: 'hola, tenías razón', b: 'dejá', hora: '3:07',
  }, (g, t, p) => {
    // la caja crece un poco antes que el texto: si no, el primer renglón queda cortado arriba
    const o = { s: 122, boton: false, tema: 'claro' }, tec = t0 => teclea(g, [p.a, 0.75, '<', 0, p.b], t0, 0, { ...o, vel: 1.35 }), w = tec(0.75), on = V9.prende(t, 0.25); w.n = max(w.n, tec(0.5).n)
    const luz = on * (0.34 + 0.66 * exp(-3.2 * max(0, w.u))) * (1 - 0.55 * pr(t, w.fin + 0.75, 0.9, 'sua')), Y = 1010 + (w.n * 1.24 + 0.86) * 122 / 2, b = campo(g, w.s, Y, { ...o, n: w.n, mide: true })
    V9.cuarto(g, { motivo: 'liso' }); V9.resplandor(g, b, luz, { alcance: 860, fuerza: 0.62 })
    V9.hora(g, p.hora, 540, 440, { s: 340, c: V9.col('#0d1512', '#dfeae4', 0.1 + 0.72 * luz) })
    if (on) campo(g, w.s, Y, { ...o, n: w.n, u: w.u, guia: false, o: mix(0.2, 1, luz) })
  })

  // ══ 8. El cursor vuelve atrás y la frase cambia de sentido ══
  pieza('r-borra-cursor-atras', 'borrador', {
    pal: 'campo', hold: 7, que: 'Lleva el cursor atrás con la lupa, mete una palabra y la frase dice lo contrario', lead: 'me ayudás con esto?', a: 'te puedo ayudar', antes: 'no', despues: 'yo',
  }, (g, t, p) => {
    const z = 194, y1 = 1440, N = p.a.length, w = tecleo([p.a], t - 0.2, { vel: 2.2, duda: false }), i = tecleo([p.antes + ' ', 0.95, '<'], t - 2.75, { vel: 1.3, duda: false }), t2 = 2.75 + i.fin + 0.25, f = tecleo([' ' + p.despues], t - t2 - 0.95, { vel: 1.3 })
    const s = i.s + w.s + f.s, k1 = pr(t, 1.6, 0.75, 'inout'), k2 = pr(t, t2 + 0.1, 0.6, 'inout'), cur = t < 1.6 ? w.s.length : t < 2.75 ? round(N * (1 - k1)) : t < t2 ? i.s.length : t < t2 + 0.95 ? round(N * k2) : s.length, u = t < 1.6 ? w.u : t < t2 ? (t < 2.75 ? 0 : i.u) : t < t2 + 0.95 ? 0 : f.u
    V9.fondoChat(g); V9.wa(g, p.lead, 60, 340, { s: 94, an: 960 }); const b = campo(g, s, y1, { macro: true, s: z, n: max(nren(p.antes + ' ' + p.a, 938, z), nren(p.a + ' ' + p.despues, 938, z)), cur, u }), lleva = [[1.35, 2.5], [t2 - 0.1, t2 + 0.8]].find(([a, c]) => t >= a && t < c)
    if (lleva) { const [X, Y] = b.pos(cur), q = V9.tema(g), LW = 540, LH = 250, cx = cl(X, LW / 2 + 40, 1040 - LW / 2), cy = Y - z * 1.62, e = pr(t, lleva[0], 0.16) * (1 - pr(t, lleva[1] - 0.12, 0.12))
      g.circ(X + 10, Y + z * 0.62, 62 * e, 'rgba(120,124,130,0.5)', 'rgba(255,255,255,0.7)', 4)
      g.en(cx, mix(Y, cy, e), { s: mix(0.4, 1, e), o: e }, () => { for (let j = 3; j > 0; j--) g.rect(-LW / 2 - j * 7, -LH / 2 - j * 7 + 8, LW + j * 14, LH + j * 14, LH, alfa('#0b1014', 0.04)); g.rect(-LW / 2 - 4, -LH / 2 - 4, LW + 8, LH + 8, LH, alfa('#0b1014', 0.16)); g.recorta(c => c.roundRect(-LW / 2, -LH / 2, LW, LH, LH / 2), () => { g.rect(-LW / 2, -LH / 2, LW, LH, 0, q.campo); g.en(0, 0, { s: 1.25 }, c => { c.translate(-X, -Y); parrafo(g, s, 71, b.y0 + z * 0.43, b.A, z, { cur, u: 0 }) }) }) }) }
  })

  // ══ 9. Dictado: sale mal y se corrige solo, de atrás para adelante ══
  pieza('r-borra-dictado', 'borrador', {
    pal: 'campo-noche', hold: 6.6, que: 'Dicta: las palabras llegan mal entendidas y, cuando termina de hablar, se corrigen hacia atrás', a: 'mándame los gatos del ter', b: 'mandame los datos del setter',
  }, (g, t, p) => {
    const A = p.a.split(' '), B = p.b.split(' '), z = 156, tw = A.map((_, i) => 0.55 + i * 0.4 + 0.16 * rnd(i, 4)), fin = tw[A.length - 1] + 0.75, tc = B.map((_, i) => fin + 0.45 + (B.length - 1 - i) * 0.3), W = B.map((w, i) => t >= tc[i] ? w : t >= (tw[i] ?? tw[A.length - 1]) ? A[i] ?? '' : null).filter(Boolean), s = W.join(' ')
    const ini = W.map((_, i) => W.slice(0, i).join(' ').length + (i ? 1 : 0)), voz = cl((t - 0.35) / 0.2) * (1 - pr(t, fin - 0.25, 0.25)), q = V9.tema(g), Y = 720, n = max(2, nren(p.b, 938, z), nren(p.a, 938, z))
    g.fondo(); g.rect(-80, Y - (n * 0.62 + 0.5) * z, 1240, (n * 1.24 + 1) * z, 0, q.campo)
    const y0 = Y - n * z * 0.62, i0 = W.findIndex((_, i) => t >= tc[i] && t < tc[i] + 0.3 && A[i] !== B[i])
    if (s) parrafo(g, s, 71, y0, 938, z, { cur: voz > 0 ? undefined : false, u: 0, tono: i => { const j = ini.indexOf(i); return t >= tc[j] ? q.tx : '#8b959a' }, sel: i0 >= 0 ? [ini[i0], ini[i0] + W[i0].length] : null })
    // la voz: sube con cada palabra y se aplana cuando termina
    const gol = max(0, ...tw.map(v => t < v - 0.22 ? 0 : exp(-(((t - v + 0.05) / 0.16) ** 2)))), cy = 1300
    for (let i = 0; i < 25; i++) { const d = (i - 12) / 12, h = 18 + voz * (110 + 380 * gol) * (1 - d * d) * (0.35 + 0.65 * Math.abs(sin(i * 1.9 + floor(t * 14) * 2.3))); g.rect(540 + (i - 12) * 38 - 9, cy - h / 2, 18, h, 9, voz > 0.02 ? q.bot : alfa(q.tx, 0.2)) }
  })

  // ══ 10. Sacudir para deshacer ══
  pieza('r-borra-sacude', 'borrador', {
    pal: 'campo-dm', hold: 6.6, que: 'Borra todo sin querer, sacude el teléfono, toca Deshacer y el texto vuelve entero', a: 'te cuento cómo sería', titulo: 'Deshacer escritura', no: 'Cancelar', si: 'Deshacer',
  }, (g, t, p) => {
    const z = 182, w = tecleo([p.a], t - 0.2, { vel: 2.2, duda: false }), ts = 1.65, tb = 2.05, tm = 2.75, ta = 3.55, tk = 4.6, tv = tk + 0.14, u = t - tm, am = u > 0 && u < 0.8 ? sin(PI * u / 0.8) : 0, vuelve = t >= tv
    // la pantalla entera se sacude sobre negro, como el teléfono en la mano
    if (am) g.fondo('#000000')
    g.en(540 + 92 * am * sin(u * 38), 960, { r: 0.042 * am * sin(u * 38 + 0.5) }, c => { c.translate(-540, -960); if (am) { c.beginPath(); c.roundRect(0, 0, 1080, 1920, 90 * cl(am * 4)); c.clip(); g.rect(0, 0, 1080, 1920, 0, g.P.bg) } V9.teclado(g, 1270, { tec: t < tb ? w : null }); campo(g, t < tb || vuelve ? w.s : '', 1080, { macro: true, s: z, n: nren(p.a, 938, z), u: t < tb ? w.u : vuelve ? t - tv : t - tb, sel: t >= ts && t < tb ? [0, p.a.length] : null }) })
    if (t >= ta && t < tv + 0.12) { const b = caja(130, 760, 820, 400), k = 1 - pr(t, tv, 0.12, 'lin'); g.rect(-20, -20, 1120, 1960, 0, alfa('#0b1014', 0.36 * pr(t, ta, 0.16) * k)); const bt = b.y1 - 88
      V9.pon(g, b, { t0: ta, entra: 'pega', o: k }, () => { g.rect(b.x0, b.y0, b.w, b.h, 66, '#f8f8fa'); if (t >= tk) g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, 66), () => g.rect(b.x, b.y1 - 176, b.w / 2, 176, 0, '#dcdde1')); tx(g, p.titulo, b.x, b.y0 + 116, min(78, 78 * 740 / an(p.titulo, 78, 600)), '#0b1014', 'c', 600); g.rect(b.x0, b.y1 - 178, b.w, 3, 0, '#d9dbde'); g.rect(b.x - 1, b.y1 - 176, 3, 176, 0, '#d9dbde'); tx(g, p.no, b.x - b.w / 4, bt, 66, '#1d6bd9', 'c'); tx(g, p.si, b.x + b.w / 4, bt, 66, '#1d6bd9', 'c', 600) })
      V9.dedo(g, [[4.25, [b.x + b.w / 4 + 30, bt + 24]]], { toca: tk, tf: tv }) }
  })

  // qué cambió entre dos frases, en palabras enteras: [desde, hasta en a, hasta en b]
  const cambio = (a, b) => { a = limpia(a); b = limpia(b); const L = c => c && /[\p{L}\d]/u.test(c); let i = 0, j = 0; while (i < min(a.length, b.length) && a[i] === b[i]) i++; while (j < min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++; while (i && L(a[i - 1])) i--; while (j && L(a[a.length - j])) j--; return [i, a.length - j, b.length - j] }
  // encabezado del chat pegado al borde de arriba del cuadro
  const techo = (g, nombre, y, o = {}) => { g.rect(0, 0, 1080, y, 0, V9.tema(g).barra); return V9.cabecera(g, nombre, y, o) }

  // ══ 11. Se manda la mitad ══
  pieza('r-borra-mitad', 'borrador', {
    pal: 'campo-noche', hold: 6.4, que: 'Toca enviar a mitad de una palabra; el resto sale apurado, con un error, y lo corrige', a: 'mirá, para lo tuyo te conv', b: 'iene el martse', c: 'martes',
  }, (g, t, p) => {
    const o = { s: 100 }, Y = 1500, L = [[p.a, 0.3, 2.3, 0.04], [p.b, 2.45, 2.7, 0.18], [p.c, 4.1, 1.5, 0.25]].map(([s, t0, vel, d]) => { const k = tecleo([s], t - t0, { vel, duda: false }); return { k, t0, te: t0 + k.fin + d } }), i = L.findIndex(e => t < e.te), e = L[i], s = e ? e.k.s : ''
    const { A, z } = medC(g, o), n = e ? alto(t, e.k, e.t0, A, z) : 1, ant = i > 0 ? L[i - 1] : i < 0 ? L[2] : null, n0 = ant ? 1 + (nren(ant.k.s, A, z) - 1) * (1 - pr(t, ant.te, 0.2)) : 1
    V9.fondoChat(g); const f = { ...o, n: max(n, n0), u: e ? (t < e.t0 ? t - (ant ? ant.te : 0) : e.k.u) : t - L[2].te }, b = campo(g, s, Y, { ...f, mide: true })
    asoma(g, b, () => V9.charla(g, b.y0 - 50, { s: 104, an: 900, sep: 20, m: ['>' + p.a, '>' + p.b, '>' + p.c], tt: L.map(q => q.te) })); campo(g, s, Y, f)
    V9.dedo(g, [[L[0].te - 0.12, [b.boton.x + 18, b.boton.y + 22]]], { toca: L[0].te, tf: L[0].te + 0.25 })
  })

  // ══ 12. Editar uno que ya salió ══
  pieza('r-borra-editado', 'borrador', {
    pal: 'campo', hold: 7, que: 'Mantiene apretado un mensaje enviado, elige editar y le cambia una sola palabra', a: 'te espero|el viernes', b: 'te espero|el *jueves', hora: '9:12', marca: 'Editado', ops: ['responder', 'editar', 'eliminar'],
  }, (g, t, p) => {
    const tm = 0.8, tk = 1.75, ta = 2.15, [i, fa] = cambio(p.a, p.b), a = limpia(p.a), nuevo = limpia(p.b).slice(i), ts = 2.75, tr = 3.4, k = tecleo([nuevo], t - tr, { vel: 1.1 }), te = tr + k.fin + 0.45, ya = t >= te + 0.1, q = V9.tema(g)
    const m = V9.apretado(g, { t0: tm, ops: p.ops, toca: [tk, 1], s: 80 }, () => V9.fondoChat(g), () => V9.wa(g, ya ? p.b : p.a, 1020, 410, { yo: true, s: 138, hora: ya ? p.marca + ' ' + p.hora : p.hora, visto: 3, sel: ya ? te + 0.5 : undefined }))
    // el menú del kit no trae lápiz: se dibuja encima y se pliega con él
    if (m.menu) { const e = m.ops[1], M = m.menu, c = cl((t - tk - 0.2) / 0.2); g.en(M.x1, M.y0, { s: V9.tabla(t - tm, [[0.03, 0.5], [0.1, 0.9], [0.13, 0.985], [0.17, 1]]) * mix(1, 0.3, c), o: V9.tabla(t - tm, [[0.03, 0.3], [0.1, 0.7], [0.17, 1]]) * (1 - c) }, () => { g.rect(-150, e.y0 - M.y0 + 24, 124, e.h - 48, 0, t >= tk ? '#dcdde1' : '#f8f8fa'); g.ico('M4 20l1-4.500L16.500 4a2 2 0 0 1 3.500 3.500L8.500 19zM14.500 6l3.500 3.500', -84, e.y - M.y0, 76, q.tx, 1.9) }) }
    V9.dedo(g, [[tm - 0.25, [840, 640]], [tk - 0.1, m.ops ? [m.ops[1].x + 40, m.ops[1].y + 20] : [700, 1300]]], { toca: [tm, tk], tf: tk + 0.12 })
    if (t >= ta) campo(g, ya ? '' : t < tr ? a : a.slice(0, i) + k.s, 1610, { macro: true, s: 168, n: mix(nren(p.a, 938, 168), 1, pr(t, te + 0.1, 0.18)), t0: ta, entra: 'borde', sel: t >= ts && t < tr ? [i, fa] : null, u: ya ? t - te : t < tr ? t - ta : k.u })
  })

  // ══ 13. La pared de texto ══
  pieza('r-borra-pared', 'borrador', {
    pal: 'campo-dm', hold: 7, que: 'La respuesta crece hasta tapar el chat; la borra y la deja en una pregunta', lead: 'cómo es el programa?', nombre: 'Tomás', b: 'qué querés lograr?',
    a: 'te explico: el programa tiene ocho módulos, cada módulo trae sus videos, los ves cuando querés, después hay una llamada los martes y otra los jueves, si no podés queda grabada, aparte está el grupo, ahí preguntás lo que sea, también tenés las planillas, el calendario y una guía para arrancar, que conviene leer antes, y además',
  }, (g, t, p) => {
    const o = { s: 80 }, Y = 1560, { A, z } = medC(g, o), N = p.a.length, tb = 4.15, t2 = 5.35, k = tecleo([p.b], t - t2, { vel: 2, duda: false })
    const pal = n => { n = floor(n); if (n >= N) return p.a; const e = p.a.lastIndexOf(' ', n); return e < 0 ? '' : p.a.slice(0, e) }
    const que = q => q >= t2 ? tecleo([p.b], q - t2, { vel: 2, duda: false }).s : q >= tb ? pal(N * (1 - pr(q, tb, 0.95, 'inout'))) : p.a.slice(0, floor(N * cl((q - 0.45) / 2.95) ** 1.7))
    // al crecer, la caja se adelanta al renglón que viene (si no, el primero queda cortado arriba); al borrar, lo sigue
    const va = t < tb || t >= t2 ? 1 : -1; let n = 0; for (let j = 0; j < 6; j++) n += nren(que(t + va * j * 0.025), A, z) / 6; n = max(n, nren(que(t), A, z))
    V9.dm(g, p.lead, 60, 560, { s: 124, cara: p.nombre, an: 960 }); campo(g, que(t), Y, { ...o, n, u: t >= t2 ? k.u : t >= tb ? max(0, t - tb - 0.95) : max(0, t - 3.4) })
  })

  // ══ 14. Mayúsculas trabadas ══
  pieza('r-borra-mayus', 'borrador', {
    pal: 'campo-noche', hold: 5.4, que: 'Escribe a los gritos, se da cuenta, toca la flecha y sigue en minúscula sin borrar', a: 'CONTESTALE A', b: 'todos porfa', grupo: 'Setters', gente: 'Julián, Sofi, Fede',
  }, (g, t, p) => {
    const z = min(164, 164 * 930 / an(p.a.split(' ').sort((a, b) => b.length - a.length)[0], 164)), t1 = 2.55, A = tecleo([p.a + ' '], t - 0.35, { vel: 1.05, duda: false }), B = tecleo([p.b], t - t1 - 0.4, { vel: 1.35, duda: false }), may = t < t1, s = A.s + B.s, y0 = 1230, q = V9.tema(g)
    let n = 0; for (let j = 0; j < 6; j++) { const u = t - j * 0.03; n += nren(tecleo([p.a + ' '], u - 0.35, { vel: 1.05, duda: false }).s + tecleo([p.b], u - t1 - 0.4, { vel: 1.35, duda: false }).s, 938, z) / 6 }
    V9.fondoChat(g); techo(g, p.grupo, 330, { s: 84, tipo: 'grupo', estados: p.gente }); campo(g, s, 1170, { macro: true, s: z, n, u: may ? A.u : t < t1 + 0.4 ? t - t1 : B.u })
    const T = V9.teclado(g, y0, { tec: may ? null : B }).teclas, L = Object.entries(T).filter(([c]) => /\p{L}/u.test(c)), tecla = (c, z, y = 0) => { const [X, Y, w] = T[c]; g.rect(X - w / 2, Y - 59 + y, w, 118, 14, '#4a4d51'); tx(g, c.toUpperCase(), X, Y + y, z, '#ffffff', 'c') }
    if (may) { g.pega(g.sprite('may', 1080, 690, c => { c.translate(0, -y0); for (const [c1] of L) tecla(c1, 62) }), 0, y0); const e = T[A.tecla && A.tecla.toLowerCase()]; if (e && /\p{L}/u.test(A.tecla)) { g.rect(e[0] - 72, e[1] - 212, 144, 230, 24, '#4a4d51'); tx(g, A.tecla, e[0], e[1] - 138, 92, '#ffffff', 'c') } }
    // la flecha: blanca y con su raya mientras está trabada
    const X = 69, F = T.z[1]; if (may) g.rect(X - 59, F - 59, 118, 118, 14, '#ffffff'); g.ico('M12 4 3.500 13H8v6.500h8V13h4.500z', X, F - (may ? 6 : 0), 58, may ? '#0b1014' : '#ffffff', 1.8, may ? '#0b1014' : undefined); if (may) g.rect(X - 15, F + 28, 30, 6, 3, '#0b1014')
    V9.dedo(g, [[t1 - 0.4, [X + 26, F + 22]]], { toca: t1, tf: t1 + 0.2 })
  })

  // ══ 15. Cinco emojis y ninguno ══
  pieza('r-borra-emoji', 'borrador', {
    pal: 'campo', hold: 6.6, que: 'Prueba cinco emojis al final de la misma frase, cada uno la hace sonar distinta, y la manda sin ninguno', a: 'no hay problema', emojis: ['🙂', '😬', '🙏', '🫠', '💀'],
  }, (g, t, p) => {
    const tt = [0.85, 1.6, 2.3, 2.95, 3.55], td = 4.5, te = 5.05, n = tt.filter(q => t >= q).length, em = t < td && n ? ' ' + p.emojis[n - 1] : '', ido = t >= te + 0.12, X = i => 140 + 200 * i, yE = 1330
    V9.fondoChat(g); const b = campo(g, ido ? '' : p.a + em, 1010, { macro: true, s: 190, n: mix(nren(p.a + ' ' + p.emojis[0], 938, 190), 1, pr(t, te + 0.12, 0.2)), u: t < td ? t - (tt[n - 1] ?? 0) : t - td })
    g.rect(0, 1090, 1080, 830, 0, '#d1d4da'); g.rect(40, 1130, 1000, 400, 60, '#ffffff')
    p.emojis.slice(0, 5).forEach((e, i) => { const u = t - tt[i], on = n - 1 === i && t < td, k = on ? 1 + 0.32 * (u < 0.12 ? pr(u, 0, 0.12) : 1) : 1 + 0.32 * (n > i ? 1 - pr(t, i < 4 ? tt[i + 1] ?? td : td, 0.14) : 0); g.txt(e, X(i), yE, { s: 138, f: 'i', w: 400, ls: 0, sc: k, o: on || !n || t >= td ? 1 : 0.42 }) })
    V9.dedo(g, tt.map((q, i) => [q - 0.05, [X(i) + 34, yE + 76]]), { toca: tt, tf: 3.95 })
    if (ido) V9.wa(g, p.a, 1020, b.y0 - 90, { yo: true, v: 'b', s: 104, an: 960, t0: te + 0.12 })
  })

  // ══ 16. El chat de la persona de la que estaba hablando ══
  pieza('r-borra-persona-equivocada', 'borrador', {
    pal: 'campo-dm-noche', hold: 6.4, que: 'Escribe sobre alguien, mira el encabezado y es justo el chat de esa persona', a: 'Bruno no contesta más, ya', nombre: 'Bruno', estado: 'en línea',
  }, (g, t, p) => {
    const w = tecleo([p.a], 9), n = p.a.length
    V9.tomas(g, [[0, u => { const k = tecleo([p.a], u - 0.2, { vel: 1.75, duda: false }); campo(g, k.s, 1330, { macro: true, s: 194, n: nren(p.a, 938, 194), u: k.u }) }],
      [2.45, () => { V9.cabecera(g, p.nombre, 900, { s: 172, x: 76, atras: false, estados: p.estado }) }],
      [3.6, u => { const td = 0.55, q = u - td, m = q < 0 ? n : max(0, n - 1 - floor(max(0, q - 0.14) * 46)), s = w.s.slice(0, m); g.rect(0, 0, 1080, 460, 0, g.P.bg); V9.cabecera(g, p.nombre, 350, { s: 92, estados: p.estado }); const b = campo(g, s, 1490, { s: 96, n: 1 + (nren(p.a, medC(g, { s: 96 }).A, 96) - 1) * (1 - pr(q, 0.3, 0.32, 'sua')), u: max(0, q - 0.14 - n / 46), cur: m })
        V9.dm(g, '', 60, 560, { s: 92, cara: p.nombre, an: 820, mudo: [0.9, 0.55] }); V9.dm(g, '', 1020, 860, { s: 92, yo: true, an: 620, mudo: [0.8], c: '#2a3694' }); return b }]])
  })

  // ══ 17. Copiado de otro chat, con el nombre de otra ══
  pieza('r-borra-copia-anterior', 'borrador', {
    pal: 'campo-dm', hold: 6.8, que: 'Copia un mensaje viejo, lo pega en otro chat y trae el nombre de la persona anterior', a: 'hola Flor! cómo venís', b: 'hola Tomás! cómo venís', de: 'Flor', para: 'Tomás', ops: ['responder', 'copiar', 'eliminar'],
  }, (g, t, p) => {
    const [i, fa, fb] = cambio(p.a, p.b), z = 180
    V9.tomas(g, [[0, u => { const m = V9.apretado(g, { t0: 0.65, ops: p.ops, toca: [1.6, 1], s: 80 }, () => techo(g, p.de, 350, { s: 88 }), () => V9.dm(g, p.a, 1020, 760, { yo: true, s: 124, an: 900 })); V9.dedo(g, [[0.4, [800, 960]], [1.5, m.ops ? [m.ops[1].x + 40, m.ops[1].y + 20] : [760, 1400]]], { toca: [0.65, 1.6], tf: 1.75 }) }],
      [2.05, u => { const tp = 0.55, ts = 1.75, tr = 2.5, k = tecleo([limpia(p.b).slice(i, fb)], u - tr, { vel: 1 }), s = u < tp ? '' : u < tr ? limpia(p.a) : limpia(p.a).slice(0, i) + k.s + limpia(p.a).slice(fa); techo(g, p.para, 350, { s: 88 })
        const b = campo(g, s, 1380, { macro: true, s: z, n: max(mix(1, nren(p.a, 938, z), pr(u, tp, 0.18)), u >= tr ? nren(s, 938, z) : 1), sel: u >= ts && u < tr ? [i, fa] : null, cur: u >= tr ? i + k.s.length : undefined, u: u < tp ? u : u < tr ? u - tp : k.u }), [X, y] = b.pos(i)
        V9.dedo(g, [[ts - 0.35, [X + 0.5 * an(limpia(p.a).slice(i, fa), z), y + 60]]], { toca: [ts - 0.16, ts], tf: ts + 0.15 }) }]])
  })

  // ══ 18. Se escribe a sí mismo ══
  pieza('r-borra-nota-a-mi', 'borrador', {
    pal: 'campo-noche', hold: 7, que: 'Un chat consigo mismo: se recuerda algo, se pregunta si lo hizo y se contesta que después', nombre: 'Leo (vos)', a: 'escribirle a Inés', b: 'listo?', c: 'después', dias: ['martes', 'jueves'], horas: ['9:12', '14:05', '23:50'],
  }, (g, t, p) => {
    const o = { s: 88 }, L = [[p.a, 0.25, 1.5], [p.b, 2.75, 1.2], [p.c, 4.6, 1.1]].map(([s, t0, vel]) => { const k = tecleo([s], t - t0, { vel, duda: false }); return { k, t0, te: t0 + k.fin + 0.3 } }), i = L.findIndex(e => t < e.te), e = L[i], { A, z } = medC(g, o), T = L.map(q => q.te)
    V9.fondoChat(g); const n = e ? alto(t, e.k, e.t0, A, z) : 1, n0 = 1 + (nren(p.a, A, z) - 1) * (t >= T[0] ? 1 - pr(t, T[0], 0.2) : 0), f = { ...o, n: max(n, n0), u: e && t >= e.t0 ? e.k.u : t - (i ? T[(i < 0 ? 3 : i) - 1] : 0) }, s = e ? e.k.s : '', b = campo(g, s, 1670, { ...f, mide: true })
    asoma(g, b, () => V9.charla(g, b.y0 - 40, { s: 92, sep: 16, an: 960, m: [`>${p.a} @${p.horas[0]}`, '-' + p.dias[0], `>${p.b} @${p.horas[1]}`, '-' + p.dias[1], `>${p.c} @${p.horas[2]}`], tt: [T[0], 2.35, T[1], 4.15, T[2]], vistos: { 0: [T[0], T[0], T[0] + 0.35], 2: [T[1], T[1], T[1] + 0.35], 4: [T[2], T[2], T[2] + 0.35] } }))
    campo(g, s, 1670, f); techo(g, p.nombre, 320, { s: 76 })
  })

  // ══ 19. No se envía hasta que ya no hace falta ══
  pieza('r-borra-no-se-envia', 'borrador', {
    pal: 'campo', hold: 7, que: 'No sale, reintenta dos veces, escribe otro, y recién ahí el primero se manda solo', a: 'te guardé el lugar', error: 'no se envió', b: 'ya está, tarde', hora: '18:20',
  }, (g, t, p) => {
    const mal = [[1.05, 1.75], [2.35, 2.95], [3.55, 5.75]], w = tecleo([p.b], t - 3.85, { vel: 1.7, duda: false }), te = 3.85 + w.fin + 0.3, ido = t >= te, falla = mal.some(([a, b]) => t >= a && t < b), k = mal.reduce((s, [a, b]) => s + pr(t, a, 0.16) - pr(t, b, 0.16), 0), ok = 5.75, z = 116, ba = { yo: true, s: z, an: 880, hora: p.hora }, bb = { ...ba, an: 960 }, y = min(360, 1140 - V9.wa(g, p.a, 1020, 0, { ...ba, solo: true }).h - V9.wa(g, p.b, 1020, 0, { ...bb, solo: true }).h)
    V9.fondoChat(g); const a = V9.wa(g, p.a, 1020 - 128 * k, y, { ...ba, visto: t < ok ? 0 : [ok, ok + 0.2, ok + 0.5], t0: 0.25 }), cx = 1020 - 52, cy = a.y
    if (k > 0.01) { g.en(cx, cy, { s: k }, () => { g.circ(0, 0, 54, '#d7263d'); g.rect(-6, -29, 12, 36, 6, '#ffffff'); g.circ(0, 23, 8, '#ffffff') }); tx(g, p.error, a.x1 - 24, a.y1 + 62, 62, '#d7263d', 'd', 500, k) }
    if (ido) V9.wa(g, p.b, 1020, a.y1 + 124, { ...bb, t0: te, visto: [te + 0.15, te + 0.4] })
    campo(g, ido ? '' : w.s, 1500, { s: 92, u: t < 3.85 ? t : ido ? t - te : w.u, ap: t > te - 0.12 })
    V9.dedo(g, [[1.6, [cx + 16, cy + 30]]], { toca: [mal[0][1], mal[1][1]], tf: 3.15 })
  })

  // ══ 20. El dedo que busca letra por letra ══
  pieza('r-borra-lento', 'borrador', {
    pal: 'campo-noche', hold: 7, que: 'Busca cada letra en el teclado; antes de terminar ya entraron dos mensajes más', antes: 'tenés lugar mañana?', a: 'enseguida te', m: ['seguís ahí?', 'bueno, busco otro'],
  }, (g, t, p) => {
    const L = [...p.a], dt = [0, 0.5, 0.36, 0.46, 0.3, 0.52, 0.34, 0.48, 0.3, 0.42, 0.55, 0.4], esc = 4.75 / L.reduce((s, _, i) => s + dt[i % 12], 0); let q = 0.65; const tt = L.map((_, i) => q += (i ? dt[i % 12] : 0) * esc), n = tt.filter(v => t >= v).length, u = n ? t - tt[n - 1] : t, s = p.a.slice(0, n)
    V9.fondoChat(g); const f = { s: 104, u }, b = campo(g, s, 1200, { ...f, mide: true })
    asoma(g, b, () => V9.charla(g, b.y0 - 40, { s: 90, m: ['<' + p.antes, ...p.m.map(v => '<' + v)], tt: [-9, 2.5, 5.05], an: 960 })); campo(g, s, 1200, f)
    const T = V9.teclado(g, 1250, { tec: { tecla: n && u < 0.24 ? L[n - 1] : '' } }).teclas, de = c => { const e = T[c.toLowerCase().normalize('NFD').replace(/[\u0300\u0301]/g, '')] || T[' ']; return [e[0] + 14, e[1] + 26] }
    V9.dedo(g, [[0.2, [760, 1560]], ...tt.map((v, i) => [v - 0.03, de(L[i])])], { toca: tt, tf: 5.95 })
  })
}
