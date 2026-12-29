// Familia 17: el bloc de notas. La app de notas del teléfono: se tilda, se tacha, se ordena, se sangra, y algo siempre vuelve. Textos inventados.
{ const { pr, mix, cl, alfa, col, mide, caja, tecleo, empuja, limpia } = V9, { max, min, sin, cos, floor, abs } = Math
  // las que van sobre el plano se despiden enteras, desenfocándose
  const pieza = (n, def, fn) => V9.pieza(n, 'bloc', def, def.sobre ? (g, t, p, D) => { const u = (t - D + 0.42) / 0.36; if (u <= 0) fn(g, t, p, D); else if (u < 1) g.borroso(44 * u, () => fn(g, t, p, D), 1 - u) } : fn)
  V9.familia('bloc', 'El bloc de notas', 'La app de notas del teléfono con listas, cuentas y tareas que siempre vuelven')

  // ══ Ayudas de esta familia ══
  const AM = '#e3a61b' // el ámbar de la app de notas
  const LS = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, an = (s, z, w = 400) => mide(String(s), { s: z, w, f: 'i', ls: LS(z) })
  const tx = (g, s, x, y, z, c, a = 'i', w = 400, o = 1) => s && g.txt(String(s), x, y, { s: z, w, f: 'i', ls: LS(z), c, a, o })
  // cuerpo con el que entra el renglón más largo de una lista
  const fit = (L, z, A, w = 400) => { L = [].concat(L).map(limpia); while (z > 30 && max(...L.map(s => an(s, z, w))) > A) z -= 2; return z }
  const cursor = (g, x, y, z, u, c) => { if (u < 0.52 || (u - 0.52) % 1 >= 0.4) g.rect(x + z * 0.04, y - z * 0.6, max(4, z * 0.07), z * 1.2, z * 0.04, c || V9.tema(g).cur) }
  // círculo de tarea: k = cuánto se tildó
  const circulo = (g, x, y, r, k = 0) => { const q = V9.tema(g); if (k < 1) g.circ(x, y, r, null, alfa(q.tx, 0.36), r * 0.13); if (k <= 0) return; g.circ(x, y, r * mix(0.55, 1, k), AM); g.linea(V9.parcial([[x - r * 0.44, y + r * 0.04], [x - r * 0.12, y + r * 0.36], [x + r * 0.48, y - r * 0.32]], 0, cl(k * 1.6 - 0.6)), q.sup === '#ffffff' ? '#ffffff' : '#1c1c1e', r * 0.18) }
  // renglón de lista: círculo y texto. tk = segundo en que se tilda (y se tacha) · cir false = sin círculo · guion
  const reng = (g, s, x, y, z, o = {}) => { const q = V9.tema(g), he = o.tk != null && g.t >= o.tk, X = x + (o.cir === false ? 0 : z * 1.3), w = an(s, z); if (o.cir !== false) circulo(g, x + z * 0.43, y, z * 0.43, he ? pr(g.t, o.tk, 0.22) : 0); tx(g, s, X, y, z, he ? q.gr : o.c || q.tx); if (he) g.rect(X, y + z * 0.04, w * pr(g.t, o.tk + 0.1, 0.26, 'sua'), z * 0.06, 0, q.gr); return caja(X, y - z * 0.6, w, z * 1.2, { cir: [x + z * 0.43, y] }) }
  // la hoja: en el pecho es translúcida; a pantalla completa, blanca
  const hoja = (g, x0, y0, w, h, o, fn) => { const b = caja(x0, y0, w, h); V9.pon(g, b, o, () => { g.rect(x0, y0, w, h, o.radio ?? 50, o.c || V9.tema(g).sup); fn(b) }, g.p.sobre ? 'foco' : 'corte'); return b }
  // barra de arriba de la nota: ‹ Notas, compartir y Listo
  const barra = (g, y, o = {}) => { const q = V9.tema(g), z = 62, x = o.x ?? 65, x1 = o.x1 ?? 1015, b = {}; V9.icono(g, 'atras', x + 16, y, 68, AM, { lw: 2.4 }); tx(g, o.s || 'Notas', x + 52, y, z, AM); if (o.listo) { tx(g, o.listo, x1, y, z, AM, 'd', 600); const X = x1 - an(o.listo, z, 600) - 78; g.ico('M12 15V3M8 6.500 12 2.500l4 4M7 10H5v11h14V10h-2', X, y - 4, 70, o.ap ? alfa(AM, 0.45) : AM, 1.9); b.comparte = [X, y]; b.listo = [x1 - 70, y] } return b }
  // un texto que ya estaba escrito, desde t1 se borra y se escribe otro
  const cambio = (a, b, t, t1, vel = 1.2, q = 0.35) => { const P = [a, '<' + a.length, q, b], o = { vel, duda: false }, h = tecleo(P, 0, o).hitos[0], k = tecleo(P, t < t1 ? h : h + t - t1, o); return { s: t < t1 ? a : k.s, u: t < t1 ? t : k.u, fin: t1 + k.fin - h } }
  // párrafo que se escribe: renglones, cursor al final. Devuelve el alto
  const parrafo = (g, s, x, y, A, z, c, u) => { const R = V9.renglones(limpia(s) || ' ', A, z), lh = z * 1.24; R.L.forEach((l, i) => tx(g, l.s, x, y + (i + 0.5) * lh, z, c)); if (u != null) cursor(g, x + (s ? R.u : 0), y + (R.n - 0.5) * lh, z, u); return R.n * lh }

  // ══ 1. La misma lista con otro título ══
  pieza('r-bloc-titulo-cambia', {
    sobre: true, pal: 'vidrio', hold: 6.2, que: 'Tres renglones quietos; se reescribe el final del título y la lista pasa a significar otra cosa', fijo: 'lo que', a: 'delegué', b: 'volvió', lista: ['los chats', 'la agenda', 'el seguimiento'],
  }, (g, t, p) => {
    const y = 1080, k = cambio(p.a, p.b, t, 2.1, 0.9, 0.55), z = fit([p.fijo + ' ' + p.a, p.fijo + ' ' + p.b], 106, 830, 700), zl = fit(p.lista, 72, 780)
    hoja(g, 60, y, 960, 424, { t0: 0.1 }, () => { const s = p.fijo + ' ' + k.s; tx(g, s, 116, y + 88, z, '#ffffff', 'i', 700); if (t > 1.7) cursor(g, 116 + an(s.trimEnd(), z, 700) + (s.endsWith(' ') ? z * 0.22 : 0), y + 88, z, t < 2.1 ? 0 : k.u); p.lista.forEach((e, i) => { const Y = y + 198 + i * 86; g.rect(118, Y - 2, 30, 6, 3, AM); tx(g, e, 176, Y, zl, '#ffffff') }) })
  })

  // ══ 2. Se tildan tres y aparece otra ══
  pieza('r-bloc-tilda-sola', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'El dedo tilda las tres tareas; la app las baja y arriba queda una nueva, sin tildar', lista: ['escribirle a Teo', 'confirmar el martes', 'pasar el link'], nueva: 'revisar si lo hicieron',
  }, (g, t, p) => {
    const y = 1082, H = 122, tk = [1, 1.7, 2.55], z = fit([...p.lista, p.nueva], 78, 740), k = empuja(t, 3.15, 0.6), Y = i => y + 87 + (i + k) * H
    hoja(g, 60, y, 960, 418, { t0: 0.1 }, b => g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, 50), () => { if (k > 0) reng(g, p.nueva, 116, Y(-1), z); p.lista.forEach((s, i) => reng(g, s, 116, Y(i), z, { tk: tk[i] })) }))
    const c = i => [116 + z * 0.43 + 8, y + 87 + i * H + 16]
    V9.dedo(g, [...tk.map((q, i) => [q - 0.06, c(i)]), [4.5, c(0)]], { toca: tk, tf: 5.1 })
  })

  // ══ 3. Una tarea que esconde cuatro ══
  pieza('r-bloc-sangria', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'El dedo corre una tarea a la derecha y le salen de adentro las que escondía', a: 'contratar un setter', lista: ['buscar', 'entrevistar', 'formar', 'esperar que se quede'],
  }, (g, t, p) => {
    // la tarea se corre bien a la derecha y se queda un momento: el hueco que deja es el que llenan las otras
    const y = 1080, H = 84, tt = [1.95, 2.45, 2.95, 3.9], z = min(fit(p.a, 78, 760), fit(p.lista, 78, 680)), n = tt.reduce((a, q) => a + pr(t, q, 0.3), 0), d = 210 * pr(t, 0.85, 0.6, 'sua') * (1 - pr(t, 1.7, 0.34)), F = y + 66
    hoja(g, 60, y, 960, 128 + n * H, { t0: 0.1 }, b => g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, 50), () => { reng(g, p.a, 112 + d, F, z); p.lista.forEach((s, i) => { const k = pr(t, tt[i], 0.42, 'out5'); if (t >= tt[i]) g.en(0, 0, { o: cl((t - tt[i]) / 0.12) }, () => reng(g, s, 112 + 94 * k, F + (i + 1) * H - 40 * (1 - k), z)) }) }))
    V9.dedo(g, [[0.8, [420 + d, F + 14]]], { toca: 0.85, tf: 1.72 })
  })

  // ══ 4. La nota no cambió, la fecha sí ══
  pieza('r-bloc-fecha', {
    sobre: true, pal: 'vidrio', hold: 6.2, que: 'La fecha de la nota salta de mes en mes y la frase sigue sirviendo igual', fechas: ['3 de marzo', '3 de junio', '3 de octubre', 'hoy'], a: '*esta *semana', b: 'ordeno los chats',
  }, (g, t, p) => {
    const tt = [0.15, 1.7, 2.75, 3.7], i = max(0, tt.filter(q => t >= q).length - 1), z = fit([p.a, p.b], 104, 730), y = 1150
    V9.sistema(g, p.fechas[i], 540, 236, { s: 72, t0: 0.15, tx: '#ffffff', an: 700, c: 'rgba(37,38,40,0.88)' })
    hoja(g, 60, y, 960, 330, { t0: 0.15 }, () => { circulo(g, 122 + z * 0.43, y + 104, z * 0.43); const X = 122 + z * 1.3; V9.titular(g, p.a, X, y + 104, { a: 'i', s: z, w: 400, sel: 4.35, c: '#ffffff' }); tx(g, p.b, X, y + 226, z, '#ffffff') })
  })

  // ══ 5. Buscar una palabra en las notas viejas ══
  pieza('r-bloc-buscador', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Busca dos palabras en sus notas y salen tres notas iguales, de tres meses distintos', busca: 'setter nuevo', notas: ['setter nuevo: Julián|marzo', 'setter nuevo: Sofi|julio', 'setter nuevo: Fede|octubre'],
  }, (g, t, p) => {
    const y = 1076, k = tecleo([p.busca], t - 0.55, { vel: 1.35, duda: false }), L = p.notas.map(s => s.split('|')), fe = max(...L.map(l => an(l[1], 54))), z = fit(L.map(l => l[0]), 66, 810 - fe), t1 = 0.55 + k.fin + 0.15, tt = [t1, t1 + 0.55, t1 + 1.3]
    hoja(g, 60, y, 960, 430, { t0: 0.1 }, () => { g.rect(90, y + 30, 900, 112, 40, 'rgba(255,255,255,0.13)'); V9.icono(g, 'lupa', 144, y + 86, 60, '#b9babd', { lw: 2.2 }); tx(g, k.s || 'Buscar', 194, y + 86, 68, k.s ? '#ffffff' : '#a5a5a2'); cursor(g, 194 + (k.s ? an(k.s, 68) : -8), y + 86, 68, t < 0.55 ? 0 : k.u)
      L.forEach(([s, f], i) => { const Y = y + 198 + i * 88; if (t < tt[i]) { if (t < t1) V9.barras(g, 116, Y - 15, 700, [[0.62, 0.86, 0.48][i]], 30, 'rgba(255,255,255,0.16)'); return } const j = s.indexOf(p.busca), e = 26 * (1 - pr(t, tt[i], 0.3)), X = 116, a = X + an(s.slice(0, max(0, j)), z) - 8, w = j < 0 ? 0 : (an(p.busca, z) + 16) * pr(t, tt[i] + 0.12, 0.3, 'sua'), y0 = Y - z * 0.6 + e
        // blanco fuera del resaltado, oscuro adentro: la letra cambia de color por donde pasa el ámbar
        g.recorta(c => { c.rect(60, y0 - 9, a - 60, z * 1.5); c.rect(a + w, y0 - 9, 1000, z * 1.5) }, () => tx(g, s, X, Y + e, z, '#ffffff')); if (w > 0) { g.rect(a, y0, w, z * 1.2, 10, AM); g.recorta(c => c.rect(a, y0 - 9, w, z * 1.5), () => tx(g, s, X, Y + e, z, '#1c1c1e')) } tx(g, f, 966, Y + e, 54, '#b9babd', 'd') }) })
  })

  // ══ 6. La cuenta que la app no sabe cerrar ══
  pieza('r-bloc-cuenta-muda', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Suma renglón por renglón y pone el igual: el total no sale, y lo que se marca es el renglón que nadie anotó', lista: ['lo que les pagás', '+ comisiones', '+ *tus *horas'], igual: '=',
  }, (g, t, p) => {
    const y = 1070, H = 98, z = fit(p.lista, 82, 830), pasos = p.lista.map(limpia).flatMap((s, i) => i ? [0.22, '|' + s] : [s]), k = tecleo([...pasos, 0.6, '|' + p.igual], t + 0.35, { vel: 1.7, duda: false }), L = k.s.split('|'), fin = k.fin - 0.35, tq = [fin + 0.75, fin + 1.3], ts = fin + 2.1, ap = tq.some(q => t >= q && t < q + 0.16), n = p.lista.length, yi = y + 76 + n * H + 10
    hoja(g, 60, y, 960, 440, { t0: 0.1 }, () => { if (L.length > n) g.rect(116, y + n * H + 26, 848 * pr(t, fin - 0.02, 0.3), 4, 2, 'rgba(255,255,255,0.3)'); if (t >= ts) V9.titular(g, p.lista[n - 1], 116, y + 72 + (n - 1) * H, { a: 'i', s: z, w: 400, sel: ts, c: '#ffffff' }); L.forEach((s, i) => (i !== n - 1 || t < ts) && tx(g, s, 116, i < n ? y + 72 + i * H : yi, i < n ? z : 104, i < n ? '#ffffff' : ap ? alfa(AM, 0.5) : AM, 'i', i < n ? 400 : 600)); const i = L.length - 1, zz = i < n ? z : 104; cursor(g, 116 + an(L[i], zz) + (i < n ? 0 : 34), i < n ? y + 72 + i * H : yi, zz, k.u) })
    V9.dedo(g, [[tq[0] - 0.1, [400, yi + 10]]], { toca: tq, tf: tq[1] + 0.35 })
  })

  // ══ 7. La nota de las tres de la mañana ══
  pieza('r-bloc-velador', {
    pal: 'noche', hold: 7, que: 'Prende el velador, anota medio dormido, apaga; a la mañana lo relee y no entiende', noche: '3:12', dia: '9:20', a: 'llamar al del auto azul!!', b: 'quién?',
  }, (g, t, p) => {
    const dia = t >= 3.95, P = g.P, luz = dia ? 1 : V9.prende(t, 0.25) * (t < 3.2 ? 1 : 0), cel = dia ? 1 : V9.prende(t, 0.7) * (t < 3.4 ? 1 : 0), k = tecleo([p.a], t - 0.95, { vel: 2.1 }), z = 126, w = 920, h = 600, y = 830, m = tecleo([p.b], t - 5.05, { vel: 0.9 })
    if (dia) g.P = V9.PAL.amanecer
    V9.cuarto(g, dia ? { motivo: 'persiana' } : { motivo: 'velador', luz, x: 540, y: 740 })
    if (!dia) V9.resplandor(g, caja(80, y, w, h), cel, { alcance: 620, fuerza: 0.42 })
    V9.hora(g, dia ? p.dia : p.noche, 540, 400, { s: 300, c: dia ? g.P.tx : col('#26302b', '#eef2ef', luz) })
    if (cel) g.en(540, y + h / 2, { r: dia ? 0 : -0.06, o: cel }, c => { c.translate(-540, -y - h / 2); hoja(g, 80, y, w, h, { c: '#ffffff', radio: 64 }, () => { const s = dia ? p.a : k.s, a = parrafo(g, s, 146, y + 66, w - 132, z, '#0b1014', !dia ? k.u : t < 4.7 ? 0.6 : null); if (t >= 4.7) parrafo(g, m.s, 146, y + 66 + a, w - 132, z, '#0b1014', t < 5.05 ? 0 : m.u) }) })
    g.P = P
  })

  // ══ 8. El domingo se va antes que la lista ══
  pieza('r-bloc-domingo', {
    pal: 'domingo', hold: 7.4, que: 'El sol de la tarde cruza la nota mientras se tacha; se va justo antes del último renglón', titulo: 'domingo', lista: ['chats de Sofi', 'chats de Fede', 'chats de Julián'], ultima: 'salir a *caminar',
  }, (g, t, p) => {
    const x0 = 70, w = 940, y = 400, h = 1090, tk = [0.95, 2.2, 3.75], z = fit([...p.lista, p.ultima], 104, w - 270), k = pr(t, 0, 5.4, 'lin'), sx = mix(120, 2160, k), cae = pr(t, 4.5, 0.9, 'sua'), filas = i => y + 390 + i * 180
    // dos paños de sol, inclinados, que corren sobre la mesa y sobre la hoja
    const sol = c => { for (const d of [0, -470]) { c.moveTo(sx + d, -40); c.lineTo(sx + d + 410, -40); c.lineTo(sx + d + 410 - 560, 1980); c.lineTo(sx + d - 560, 1980); c.closePath() } }
    const papel = (f, m) => { g.fondo(m); g.rect(x0, y, w, h, 64, f) }
    papel(col('#dccaa3', '#a8987a', cae), col('#a58c62', '#77684c', cae)); g.recorta(sol, () => papel('#fffaf0', '#dcc18b')); V9.grano(g, 0, 0, 1080, 1920, 0.045)
    tx(g, p.titulo, x0 + 70, y + 170, 170, '#1d160a', 'i', 700)
    const P = g.P; g.P = { ...P, app: 'wa' }; p.lista.forEach((s, i) => { const Y = filas(i), he = t >= tk[i], X = x0 + 70 + z * 1.3; circulo(g, x0 + 70 + z * 0.43, Y, z * 0.43, pr(t, tk[i], 0.22)); tx(g, s, X, Y, z, he ? '#7d6c49' : '#1d160a'); if (he) g.rect(X, Y + z * 0.04, an(s, z) * pr(t, tk[i] + 0.1, 0.5, 'sua'), z * 0.06, 0, '#7d6c49') }); g.P = P
    circulo(g, x0 + 70 + z * 0.43, filas(3), z * 0.43); V9.titular(g, p.ultima, x0 + 70 + z * 1.3, filas(3), { a: 'i', s: z, w: 400, c: '#1d160a', sel: 5.75 })
  })

  // ══ 9. Una tarea que no es del súper ══
  pieza('r-bloc-lista-super', {
    pal: 'mediodia', hold: 7, que: 'Entre la leche y el pan se abre un lugar y entra una tarea que no es del súper; es la única que queda sin tildar', titulo: 'súper', lista: ['leche', 'pan', 'huevos'], otra: 'contestarle a Marta',
  }, (g, t, p) => {
    const H = 158, y = 640, te = 1.35, k = empuja(t, te, 0.5), tk = [3.6, 4.15, 4.6], z = fit([p.otra, ...p.lista], 98, 700), w = tecleo([p.otra], t - te - 0.35, { vel: 1.35, duda: false }), Y = i => y + 300 + i * H
    g.fondo('#b9ab94'); V9.foto(g, 'cocina', -60, -420, 1240, 1960) // la mesada queda a la altura de la nota; arriba, la ventana, la planta y la taza
    hoja(g, 70, y, 940, 410 + (2 + k) * H, { radio: 64 }, () => { tx(g, p.titulo, 134, y + 140, 150, '#0b1014', 'i', 700); p.lista.forEach((s, i) => reng(g, s, 134, Y(i ? i + k : 0), z, { tk: tk[i] })); if (t >= te + 0.15) { const b = reng(g, w.s, 134, Y(1), z); if (t < w.fin + te + 1.1) cursor(g, b.x0 + an(w.s, z), Y(1), z, t < te + 0.35 ? 0 : w.u) } })
    V9.dedo(g, tk.map((q, i) => [q - 0.06, [134 + z * 0.43 + 10, Y(i ? i + 1 : 0) + 18]]), { toca: tk, tf: 4.95 })
  })

  // ══ 10. Siempre baja un lugar ══
  pieza('r-bloc-baja-lugar', {
    pal: 'campo-dm', hold: 6.4, que: 'El dedo agarra siempre la misma tarea y la baja un lugar; las otras se tildan y ella queda última', a: 'los chats viejos', lista: ['grabar', 'pagar la luz', 'editar'],
  }, (g, t, p) => {
    const H = 262, y0 = 620, z = fit([p.a, ...p.lista], 124, 780), td = [0.8, 2.15, 3.35], tk = [1.65, 2.95, 4.1], d = [0.5, 0.45, 0.4], Y = s => y0 + s * H, s = td.reduce((a, q, i) => a + pr(t, q, d[i], 'inout'), 0), lev = td.reduce((a, q, i) => a + pr(t, q - 0.14, 0.12) * (1 - pr(t, q + d[i] + 0.02, 0.16)), 0)
    barra(g, 340); p.lista.forEach((e, i) => reng(g, e, 80, Y(i + 1 - pr(t, td[i] + d[i] * 0.32, 0.26, 'sua')), z, { tk: tk[i] }))
    const sp = g.sprite('som', 1080, 340, c => { c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 46 * g.k; c.shadowOffsetY = 12 * g.k; g.rect(50, 60, 980, 210, 44, '#ffffff') })
    g.en(540, Y(s), { s: 1 + 0.03 * lev }, c => { c.translate(-540, 0); if (lev > 0) g.pega(sp, 0, -165, lev); reng(g, p.a, 80, 0, z) })
    V9.dedo(g, [[0.6, [760, Y(s) + 30]]], { toca: td, tf: 3.95 })
  })

  // ══ 11. Tachado, no borrado ══
  pieza('r-bloc-pega-tacha', {
    pal: 'campo-dm', hold: 7, que: 'Selecciona lo que escribió, le pone tachado con el menú de formato y abajo escribe lo que era', a: 'mi setter no sabe vender', b: 'nunca le expliqué a quién',
  }, (g, t, p) => {
    const z = 140, x = 72, A = 950, lh = z * 1.24, R = V9.renglones(p.a, A, z), y = 740, ts = 0.55, tb = 2.05, q = V9.tema(g), W = R.L.reduce((a, l) => a + l.w, 0), k = pr(t, ts, 0.5, 'sua'), kt = pr(t, tb + 0.12, 0.5, 'sua'), he = t >= tb + 0.1, on = k > 0 && t < tb + 0.75, m = tecleo([p.b], t - tb - 1.2, { vel: 1.35, duda: false })
    // recorre los renglones como si fueran uno solo: d = cuánto se avanzó
    const barre = (k, fn) => { let d = k * W; R.L.forEach((l, i) => { if (d > 0) fn(x, y + (i + 0.5) * lh, min(l.w, d), i); d -= l.w }) }
    let fin = null; if (on) barre(k, (X, Y, w) => { g.rect(X - 5, Y - lh / 2, w + 10, lh, 6, alfa(q.cur, 0.26)); fin = [X + w, Y] })
    R.L.forEach((l, i) => tx(g, l.s, x, y + (i + 0.5) * lh, z, he ? q.gr : q.tx)); barre(kt, (X, Y, w) => g.rect(X, Y + z * 0.04, w, z * 0.07, 0, q.gr))
    if (on) for (const [X, Y, d] of [[x - 5, y + lh / 2, -1], [fin[0] + 5, fin[1], 1]]) { g.rect(X - 3, Y - lh / 2, 6, lh, 0, q.cur); g.circ(X, Y + d * (lh / 2 + 8), 15, q.cur) }
    const b = caja(150, 480, 780, 176), F = [['B', 800], ['I', 500], ['U', 500], ['S', 500]], X = i => b.x0 + 97.5 + i * 195
    V9.pon(g, b, { t0: 1.2, tf: tb + 0.55, entra: 'nace', sale: 'funde', py: 1 }, () => { g.rect(b.x0, b.y0, b.w, b.h, 54, '#eceef1'); if (t >= tb) g.rect(X(3) - 84, b.y0 + 14, 168, 148, 42, AM); F.forEach(([s, w], i) => { const c = i === 3 && t >= tb ? '#ffffff' : '#0b1014'; g.txt(s, X(i), b.y, { s: 96, w, f: 'i', it: i === 1, c }); if (i > 1) g.rect(X(i) - 40, b.y + (i === 2 ? 48 : 0), 80, 8, 4, c) }) })
    V9.dedo(g, [[1.5, [X(2), 800]], [tb - 0.05, [X(3) + 14, b.y + 30]]], { toca: tb, tf: tb + 0.4 })
    if (t >= tb + 1) parrafo(g, m.s, x, y + R.n * lh + 70, A, z, q.tx, t < tb + 1.2 ? 0 : m.u)
  })

  // ══ 12. El círculo a mano que la app lee como un cero ══
  pieza('r-bloc-dibuja', {
    pal: 'campo-dm', hold: 5.8, que: 'Le falta el círculo a la última tarea; lo dibuja con el dedo y la app se lo convierte en un cero', lista: ['contenido', 'llamadas'], a: 'seguimientos', cifra: '0',
  }, (g, t, p) => {
    const z = fit([...p.lista, p.a], 136, 800), x = 76, H = 236, y = 700, Y = y + p.lista.length * H, cx = x + z * 0.43, r = z * 0.47, t1 = 0.8, d = 1.05, tc = 2.55, q = V9.tema(g)
    barra(g, 380); p.lista.forEach((s, i) => reng(g, s, x, y + i * H, z, { tk: -1 })); tx(g, p.a, x + z * mix(1.3, 1.02, pr(t, 3.05, 0.22, 'sua')), Y, z, q.tx) // con el cero puesto, la frase se cierra
    const P = g.fijo('trazo' + z, () => V9.curva(Array.from({ length: 13 }, (_, i) => { const a = -1.9 + i / 12 * (V9.TAU + 0.35), e = r * (1 + 0.08 * sin(i * 1.9) - i * 0.008); return [cx + e * cos(a), Y + e * 1.05 * sin(a)] }), 12)), k = pr(t, t1, d, 'sua'), v = pr(t, tc - 0.28, 0.24, 'sua')
    if (t < tc) { if (v > 0) g.rect(cx - r - 18, Y - r - 18, 2 * r + 36, (2 * r + 36) * v, 14, alfa(q.cur, 0.26)); if (k > 0) g.linea(V9.parcial(P, 0, k), q.tx, 13) }
    else V9.titular(g, '*' + p.cifra, cx, Y, { s: z, w: 400, sel: 3.7, t0: tc, entra: 'pega' })
    const [dx, dy] = V9.punto(P, k); V9.dedo(g, [[t1 - 0.1, [dx, dy + 8]]], { toca: t < t1 + d ? t : t1 + d, tf: t1 + d + 0.15 })
  })

  // ══ 13. El tres queda sin nada al lado ══
  pieza('r-bloc-enumera', {
    pal: 'campo-dm-noche', hold: 7, que: 'La lista se numera sola: escribe el uno, escribe el dos, y el tres queda con el cursor al lado', lista: ['contestar', 'calificar'], tres: '3.',
  }, (g, t, p) => {
    const z = 158, x = 70, sg = 168, H = 250, y = 700, q = V9.tema(g); let t0 = 0.45, u = t; const T = p.lista.map(s => { const a = t0; t0 += tecleo([s], 0, { vel: 1.05, duda: false }).fin + 0.5; return a })
    if (t < t0 + 1.7) { barra(g, 380); const zz = fit(p.lista, z, 780); p.lista.forEach((s, i) => { if (t < T[i] - (i ? 0.22 : 9)) return; const k = tecleo([s], t - T[i], { vel: 1.05, duda: false }); tx(g, i + 1 + '.', x, y + i * H, z, AM); tx(g, k.s, x + sg, y + i * H, zz, q.tx); if (t < (T[i + 1] ?? t0) - 0.22) cursor(g, x + sg + an(k.s, zz), y + i * H, zz, t < T[i] ? 0 : k.u) }); if (t >= t0 - 0.22) { const Y = y + p.lista.length * H; tx(g, p.tres, x, Y, z, AM); cursor(g, x + sg, Y, z, t - t0 + 0.22) } }
    else { u = t - t0 - 1.7; const Z = 640, w = an(p.tres, Z); tx(g, p.tres, 470 - w / 2, 940, Z, AM); cursor(g, 470 + w / 2 + 40, 940, Z * 0.9, u) }
  })

  // ══ 14. Tocó compartir en lugar de listo ══
  pieza('r-bloc-manda-sin-querer', {
    pal: 'campo-dm', hold: 6.6, que: 'Escribe lo que piensa, toca compartir en lugar de Listo y ve a quién se lo está por mandar', a: 'no doy más con los chats', listo: 'Listo', abajo: 'Compartir en', grupo: 'Equipo ventas', salir: 'Cancelar',
  }, (g, t, p) => {
    const z = 150, k = tecleo([p.a], t - 0.35, { vel: 1.75, duda: false }), ts = 0.35 + k.fin + 0.75, q = V9.tema(g), b = barra(g, 380, { listo: p.listo, ap: t >= ts && t < ts + 0.3 }), s = empuja(t, ts + 0.18, 0.5), y = mix(1960, 930, s), tc = ts + 2.55
    parrafo(g, k.s, 72, 500, 940, z, q.tx, t < 0.35 ? 0 : t < ts ? k.u : 0.6); V9.teclado(g, 1230, { tec: k })
    if (s > 0) { g.rect(0, 0, 1080, 1920, 0, alfa('#0b1014', 0.34 * s)); g.rect(0, y, 1080, 1100, [64, 64, 0, 0], '#f1f1f5'); g.rect(490, y + 26, 100, 10, 5, alfa('#0b1014', 0.2)); tx(g, p.abajo, 72, y + 118, 64, q.gr); V9.cara(g, null, 172, y + 288, 100, { tipo: 'grupo' }); const zg = fit(p.grupo, 100, 690, 600); tx(g, p.grupo, 318, y + 288, zg, q.tx, 'i', 600); g.rect(60, y + 444, 960, 152, 48, t >= tc ? '#d3d4da' : '#ffffff'); tx(g, p.salir, 540, y + 520, 78, '#d13438', 'c', 500) }
    V9.dedo(g, [[ts - 0.5, [b.listo[0] - 20, 560]], [ts - 0.05, [b.comparte[0] + 14, b.comparte[1] + 24]], [tc - 0.1, [620, 930 + 545]]], { toca: [ts, tc] })
  })

  // ══ 15. Seleccionar todo ══
  pieza('r-bloc-borra-todo', {
    pal: 'campo-dm', hold: 6.2, que: 'La hoja repite siempre lo mismo; selecciona todo, el azul cubre la pantalla, una tecla y queda vacía', lista: ['contratar', 'formar', 'controlar'], menu: 'Seleccionar todo', b: 'un sistema',
  }, (g, t, p) => {
    const z = fit(p.lista, 178, 900), H = 206, tm = 1.4, td = 3, q = V9.tema(g), k = pr(t, tm + 0.12, 0.75, 'inout'), tf = td + 0.75, w = tecleo([p.b], t - tf, { vel: 1.1, duda: false })
    if (t < td) { g.rect(0, 0, 1080, 1920 * k, 0, '#a9c6f0'); for (let i = 0; i < 10; i++) tx(g, p.lista[i % p.lista.length], 72, 20 + i * H, z, q.tx)
      const zm = 72, W = an(p.menu, zm, 500) + 110, b = caja(540 - W / 2, 818, W, 150); V9.pon(g, b, { t0: 0.6, tf: tm + 0.1, entra: 'nace', sale: 'funde', py: 1 }, () => { g.rect(b.x0, b.y0, W, 150, 44, t >= tm ? '#55595e' : '#1f2226'); g.poli([[506, b.y1 - 2], [574, b.y1 - 2], [540, b.y1 + 30]], t >= tm ? '#55595e' : '#1f2226'); tx(g, p.menu, 540, b.y, zm, '#ffffff', 'c', 500) }); V9.dedo(g, [[1.1, [640, 1160]], [tm - 0.05, [600, 910]]], { toca: tm, tf: tm + 0.3 }) }
    else { const Z = fit(p.b, 200, 920); tx(g, w.s, 72, 940, Z, q.tx, 'i', 500); cursor(g, 72 + an(w.s, Z, 500), 940, Z, t < tf ? t - td : w.u) }
  })

  // ══ 16. El plan y lo que pasó, a mano ══
  pieza('r-bloc-hoja-amarilla', {
    pal: 'negro', hold: 7, que: 'La nota del día subida a una historia: al lado de cada plan, el rotulador escribe lo que pasó', titulo: 'hoy', lista: ['9:00 grabar', '11:00 editar', '16:00 entrenar'], real: ['contesté chats', 'seguí contestando', 'adiviná'],
  }, (g, t, p) => {
    const tt = [1.0, 2.35, 4.0], W = 830, H = 1130
    V9.historia(g, 540, 940, { w: 960, h: 1620, fondo: 'escritorio', n: 3, i: 1, luz: 0.9 }, () => V9.captura(g, 540, 950, W, H, { r: -0.045, t0: 0.1, fondo: '#fcefb4' }, b => { const x = b.x0 + 64, z = fit(p.lista, 100, W - 130), c = '#3b53ff'; tx(g, p.titulo, x, b.y0 + 130, 150, '#0b1014', 'i', 700)
      p.lista.forEach((s, i) => { const y = b.y0 + 330 + i * 270, w = an(s, z), zh = min(134, 134 * (W - 150) / max(...p.real.map(e => mide(e, { s: 134, f: 'h', w: 600 })))); tx(g, s, x, y, z, '#0b1014'); V9.rotula(g, caja(x, y - z * 0.4, w, z * 0.8), { tipo: 'tacha', t0: tt[i], d: 0.3, c, m: 14, lw: 12, sem: i }); V9.aMano(g, p.real[i], x + 30, y + 118, { a: 'i', s: zh, t0: tt[i] + 0.4, c, r: -0.02 }) }) }))
  })

  // ══ 17. Todas las carpetas tienen lo mismo ══
  pieza('r-bloc-carpetas', {
    pal: 'negro', hold: 7, que: 'Entra en Ideas y hay leads; vuelve, entra en Recetas y también', titulo: 'Carpetas', carpetas: ['Ideas', 'Viajes', 'Recetas'], ideas: ['Caro, contestarle', 'Nico, el jueves', 'Teo pidió precio', 'Vera??'], recetas: ['Marta, llamarla', 'Bruno, info', 'Caro otra vez', 'Luz, el lunes'],
  }, (g, t, p) => {
    const x = 60, w = 960, y = 340, h = 1200, q = V9.tema(g), T = [1.15, 3.35, 4.45], F = i => y + 440 + i * 190, e = i => pr(t, T[i] + 0.12, 0.42, 'out5'), k = t < T[1] ? e(0) : t < T[2] ? 1 - e(1) : e(2), otra = t >= T[2], n = otra ? 2 : 0
    const lista = () => { g.rect(x, y, w, h, 0, '#ffffff'); tx(g, p.titulo, x + 64, y + 190, 140, q.tx, 'i', 700); const z = fit(p.carpetas, 104, 600); p.carpetas.forEach((s, i) => { const Y = F(i); if (i === n && k < 1 && t >= T[n] && t < T[n] + 0.7) g.rect(x + 24, Y - 90, w - 48, 180, 40, '#e8e9ec'); g.ico('M3 7.500a2 2 0 0 1 2-2h4.200l2 2.300H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', x + 118, Y, 124, AM, 1.7); tx(g, s, x + 218, Y, z, q.tx); V9.icono(g, 'sigue', x + w - 90, Y, 76, '#b4b9bd', { lw: 2.4 }) }) }
    const dentro = () => { g.rect(x, y, w, h, 0, '#ffffff'); V9.icono(g, 'atras', x + 72, y + 92, 76, AM, { lw: 2.4 }); tx(g, p.titulo, x + 112, y + 92, 66, AM); tx(g, p.carpetas[n], x + 64, y + 246, 140, q.tx, 'i', 700); const L = otra ? p.recetas : p.ideas, z = fit(L, 96, w - 128); L.forEach((s, i) => { const Y = y + 440 + i * 180; tx(g, s, x + 64, Y, z, q.tx); if (i) g.rect(x + 64, Y - 92, w - 64, 3, 0, '#e4e6e8') }) }
    g.recorta(c => c.roundRect(x, y, w, h, 70), () => { if (k < 1) g.en(-0.3 * w * k, 0, {}, lista); if (k > 0) g.en(w * (1 - k), 0, {}, () => { g.rect(x - 14, y, 14, h, 0, 'rgba(0,0,0,0.12)'); dentro() }) })
    V9.dedo(g, [[T[0] - 0.1, [620, F(0) + 20]], [T[1] - 0.1, [180, y + 116]], [T[2] - 0.1, [640, F(2) + 20]]], { toca: T, tf: T[2] + 0.3 })
  })

  // ══ 18. Le corrigen el guion mientras habla ══
  pieza('r-bloc-comparte-pantalla', {
    pal: 'negro', hold: 6.4, que: 'Comparte su guion en una videollamada; del otro lado entra otro cursor y le cambia un renglón', titulo: 'guion', lista: ['1. saludar', '3. agendar'], num: '2. ', a: 'decir el precio', b: 'preguntar', quien: 'Vera', yo: 'Leo',
  }, (g, t, p) => {
    const x = 60, y = 290, w = 960, h = 850, c = '#ff5a3c', t1 = 1.3, k = cambio(p.a, p.b, t, 2.1, 0.95, 0.45), q = V9.tema(g), z = fit([p.num + p.a, p.num + p.b, ...p.lista], 112, w - 130), Y = i => y + 335 + i * 208, fin = k.fin
    g.rect(x, y, w, h, 56, '#ffffff'); tx(g, p.titulo, x + 64, y + 150, 150, q.tx, 'i', 700); tx(g, p.lista[0], x + 64, Y(0), z, q.tx); tx(g, p.lista[1], x + 64, Y(2), z, q.tx)
    const X = x + 64 + an(p.num, z), W = an(k.s, z); if (t > fin) g.rect(X - 8, Y(1) - z * 0.62, (W + 16) * pr(t, fin + 0.15, 0.4, 'sua'), z * 1.24, 10, alfa(c, 0.2)); tx(g, p.num, x + 64, Y(1), z, q.tx); tx(g, k.s, X, Y(1), z, q.tx)
    if (t >= t1) { const zf = 52, wf = an(p.quien, zf, 600) + 40, cx = X + W + 8; g.rect(cx, Y(1) - z * 0.66, 9, z * 1.32, 4, c); g.rect(cx, Y(1) - z * 0.66 - 66, wf, 70, [16, 16, 16, 0], c); tx(g, p.quien, cx + 20, Y(1) - z * 0.66 - 31, zf, '#ffffff', 'i', 600) }
    // las dos caras: el que habla lleva el borde encendido hasta que se da cuenta
    const habla = t < 3.2; [p.yo, p.quien].forEach((n, i) => { const X0 = x + i * 490; V9.foto(g, 'persona', X0, 1180, 470, 400, { r: 48, quien: n, desen: 5, luz: 0.92 }); if (!i && habla) g.rect(X0 + 5, 1185, 460, 390, 44, null, '#34c759', 7 + 5 * abs(sin(t * 7) * sin(t * 3.1))); if (i) g.rect(X0 + 5, 1185, 460, 390, 44, null, t >= t1 ? c : 'rgba(0,0,0,0)', 9); tx(g, n, X0 + 36, 1524, 56, '#ffffff', 'i', 600) })
  })

  // ══ 19. Todas se llaman igual ══
  pieza('r-bloc-notas-sueltas', {
    pal: 'azul', hold: 6.6, que: 'La pantalla se llena de notas sin título; a una le ponen nombre y las demás se caen', notas: ['Nueva nota', 'Nueva nota 2', 'Nueva nota 7', 'Nueva nota 14'], a: 'Nueva nota', b: 'contestarle a Caro',
  }, (g, t, p) => {
    const nota = (w, h, s) => { g.rect(-w / 2, -h / 2, w, h, w * 0.1, '#ffffff'); tx(g, s, -w * 0.41, -h * 0.31, fit(s, w * 0.17, w * 0.82, 700), '#0b1014', 'i', 700); V9.barras(g, -w * 0.41, -h * 0.1, w * 0.82, [0.9, 0.62, 0.78], h * 0.075, '#e1e4e8') }
    const t1 = 2.35, k = cambio(p.a, p.b, t, t1, 1.9, 0.3), z = 118, W = 780, H = 560, R = V9.renglones(k.s || ' ', W - 120, z), cae = k.fin + 0.35, e = pr(t, cae + 0.1, 0.6, 'inout')
    V9.monton(g, { t0: 0.25, n: 40, dur: 1.9, alto: [250, 350], prop: 0.86, hueco: { x: 540, y: 960, w: W, h: H }, aire: 26, giro: 9, cae, dib: (g, i, w, h) => nota(w, h, p.notas[i % p.notas.length]) })
    g.en(540, 960, { s: 1 + 0.1 * e }, () => { g.rect(-W / 2, -H / 2, W, H, 64, '#ffffff'); R.L.forEach((l, i) => tx(g, l.s, -W / 2 + 60, -H / 2 + 120 + i * z * 1.14, z, '#0b1014', 'i', 700)); if (t > t1 - 0.5 && t < cae + 0.6) cursor(g, -W / 2 + 60 + (k.s ? an(R.L[R.n - 1].s, z, 700) : 0), -H / 2 + 120 + (R.n - 1) * z * 1.14, z, t < t1 ? 0 : k.u, '#1d6bd9'); V9.barras(g, -W / 2 + 60, H / 2 - 160, W - 120, [0.86, 0.52], 38, '#e1e4e8') })
  })

  // ══ 20. El que no se deja tildar ══
  pieza('r-bloc-tildes-lluvia', {
    pal: 'crema', hold: 7, que: 'Un dedo tilda de corrido una pantalla entera de tareas; una se destilda cada vez', a: 'el *seguimiento',
  }, (g, t, p) => {
    const C = 5, F = 9, cx = i => 540 + (i % C - 2) * 204, cy = i => 960 + (floor(i / C) - 4) * 204, r = 78, S = 22, t0 = 0.5, d = 2.3, N = C * F
    // el dedo va y vuelve: las filas impares se recorren al revés
    const ord = i => { const f = floor(i / C); return f * C + (f % 2 ? C - 1 - i % C : i % C) }, ti = i => t0 + (ord(i) + 0.5) / N * d, tr = [ti(S), t0 + d + 0.55, t0 + d + 1.25], tf = t0 + d + 1.95, k = pr(t, tf, 0.6, 'inout')
    const tild = i => i === S ? max(0, ...tr.map(q => pr(t, q, 0.16) * (1 - pr(t, q + 0.34, 0.14)))) : pr(t, ti(i), 0.2)
    g.en(0, 0, { o: 1 - pr(t, tf, 0.18) }, () => { if (t < tf + 0.2) for (let i = 0; i < N; i++) if (i !== S) circulo(g, cx(i), cy(i), r, tild(i)) })
    const tiembla = tr.reduce((a, q) => a + (t > q + 0.34 && t < q + 0.62 ? sin((t - q - 0.34) * 46) * 9 * (1 - (t - q - 0.34) / 0.28) : 0), 0); circulo(g, cx(S) + tiembla, mix(cy(S), 760, k), mix(r, 240, k), tild(S))
    const u = cl((t - t0) / d) * F, f = min(F - 1, floor(u)), a = cl(u - f), px = 540 + (f % 2 ? 1 - 2 * a : 2 * a - 1) * 440
    V9.dedo(g, t < t0 + d ? [[t0 - 0.1, [px, 960 + (f - 4) * 204 + 16]]] : [[t0, [980, cy(N - 1) + 16]], [tr[1] - 0.05, [cx(S) + 12, cy(S) + 20]], [tr[2], [cx(S) + 12, cy(S) + 20]]], { toca: tr.slice(1), tf: tr[2] + 0.4 })
    V9.titular(g, p.a, 540, 1200, { s: 150, t0: tf + 0.5, sel: tf + 1.05, modo: 'foco' })
  })
}
