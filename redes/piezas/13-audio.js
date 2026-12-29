// Familia 13: el mensaje de voz como se usa de verdad, desde grabarlo hasta no abrirlo. Conversaciones y nombres inventados.
{ const { pr, res, mix, cl, rnd, alfa, col, TAU, caja } = V9, { sin, cos, min, max, floor, abs, PI } = Math
  // las que van sobre el plano se despiden todas juntas, desenfocándose
  const pieza = (n, fam, def, fn) => V9.pieza(n, fam, def, def.sobre ? (g, t, p, D) => { const u = (t - D + 0.42) / 0.36; if (u <= 0) fn(g, t, p, D); else if (u < 1) g.borroso(44 * u, () => fn(g, t, p, D), 1 - u) } : fn)
  V9.familia('audio', 'Audios', 'El mensaje de voz como se usa de verdad, desde grabarlo hasta no abrirlo')

  // ══ Ayudas de esta familia ══
  const ROJO = '#ff453a', NEGRO = 'rgba(37,38,40,0.88)', LS = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02
  const an = (s, z, w = 400) => V9.mide(String(s), { s: z, w, f: 'i', ls: LS(z) }), cabe = (s, z, A, w) => z * min(1, A / max(...String(s).split('|').map(l => an(V9.limpia(l), z, w))))
  const tx = (g, s, x, y, z, c, a = 'i', w = 400, o = 1) => s !== '' && s != null && g.txt(String(s), x, y, { s: z, w, f: 'i', ls: LS(z), c, a, o })
  const seg = d => { const [a, b] = String(d).split(':'); return +a * 60 + +b }, mmss = v => floor(v / 60) + ':' + String(floor(v % 60)).padStart(2, '0')
  const paso = (t, L) => { let i = 0; while (i + 1 < L.length && t >= L[i + 1]) i++; return i }
  // latido corto de algo que cambia por corte
  const late = u => u < 0 || u > 0.36 ? 1 : 1 + 0.2 * sin(PI * cl(u / 0.3)) * (1 - u / 0.36)
  // onda con forma de habla: palabras y silencios. k = cuánto sonó · corre = barras que ya pasaron (grabando: entra por la derecha) · plana 0…1
  const amp = (i, s) => { const w = rnd(floor(i / 6), s + 9); return w < 0.45 && i % 6 > 3 ? 0.08 : (0.3 + 0.7 * rnd(i, s)) * (0.4 + 0.6 * w) }
  const onda = (g, x, y, w, h, k, c1, c0, o = {}) => { const n = max(5, floor(w / (o.p || h * 0.16))), e = w / n, c = g.c, r = o.corre ?? 0, i0 = floor(r), fr = r - i0; for (const f of [0, 1]) { c.beginPath(); for (let i = 0; i < n; i++) { if (((i + 0.5) / n <= k) !== !!f) continue; const j = i + i0, a = o.corre != null && j < n ? 0 : amp(j, o.sem || 1) * (1 - (o.plana || 0)), hh = max(e * 0.58, h * a); c.roundRect(x + (i - fr) * e, y - hh / 2, e * 0.58, hh, e * 0.29) } c.fillStyle = f ? c1 : c0; c.fill() } }
  // micrófono con la cápsula llena · tacho con tapa que abre (ap 0…1), apoyado en (x, y)
  const mic = (g, x, y, z, c, r = 0) => g.en(x, y, { s: z / 24, r }, () => { g.c.translate(-12, -12); g.path('M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z', c); g.path('M12 19v3M19 10v2a7 7 0 0 1-14 0v-2', null, c, 2) })
  const tacho = (g, x, y, z, ap, c) => g.en(x, y, { s: z / 24 }, () => { g.poli([[-7, -15], [7, -15], [5.8, 0], [-5.8, 0]], c, c, 1.6); g.en(-8.5, -17.2, { r: -1.15 * ap }, () => { g.rect(0, -1.1, 17, 2.2, 1.1, c); g.rect(6, -3.4, 5, 3, 1.2, c) }) })
  // contorno de burbuja con la cola de WhatsApp. l: 1 cola a la derecha · −1 a la izquierda · 0 sin cola
  const globo = (g, x, y, w, h, r, l, z, f) => { const c = g.c, X = u => l < 0 ? x + w - u : x + u, q = (r = min(r, h / 2)) * 0.45; c.beginPath(); c.moveTo(X(r), y); c.lineTo(X(w - r), y); c.bezierCurveTo(X(w - q), y, X(w), y + q, X(w), y + r)
    if (l) { c.lineTo(X(w), y + h - z * 0.6); c.bezierCurveTo(X(w), y + h - z * 0.3, X(w + z * 0.1), y + h - z * 0.1, X(w + z * 0.3), y + h - z * 0.015); c.bezierCurveTo(X(w + z * 0.08), y + h + z * 0.03, X(w - z * 0.14), y + h - z * 0.02, X(w - z * 0.3), y + h - z * 0.13); c.bezierCurveTo(X(w - z * 0.42), y + h - z * 0.04, X(w - z * 0.6), y + h, X(w - z * 0.8), y + h) } else { c.lineTo(X(w), y + h - r); c.bezierCurveTo(X(w), y + h - q, X(w - q), y + h, X(w - r), y + h) }
    c.lineTo(X(r), y + h); c.bezierCurveTo(X(q), y + h, X(0), y + h - q, X(0), y + h - r); c.lineTo(X(0), y + r); c.bezierCurveTo(X(0), y + q, X(q), y, X(r), y); c.closePath(); c.fillStyle = f; c.fill() }
  // NOTA DE VOZ con todo a mano: k cuánto sonó · son sonando · tiempo texto · der: 'cara' 'pill' 'uno' o nada (lo de la derecha) · nuevo sin escuchar · oido azul · mas px que crece hacia abajo · vivo: corrimiento de la onda
  const voz = (g, x, y, o = {}) => { const z = o.s || 64, q = V9.tema(g, o), ig = (o.app || g.P.app) === 'ig', yo = !!o.yo, w = o.an ?? 900, h = z * 3.1 + (o.mas || 0), x0 = o.a === 'c' ? x - w / 2 : yo ? x - w : x, y0 = o.v === 'c' ? y - h / 2 : o.v === 'b' ? y - h : y, b = caja(x0, y0, w, h), cy = y0 + z * 1.32, X = x0 + z * 2.35, W = w - z * 2.35 - z * (o.der ? 2.95 : 0.85), k = cl(o.k || 0), xd = x0 + w - z * 1.5, ty = y0 + z * 2.5, tz = max(44, z * 0.78)
    b.play = caja(x0 + z * 0.6, cy - z * 0.75, z * 1.5, z * 1.5); b.onda = caja(X, cy - z * 0.75, W, z * 1.5); b.der = caja(xd - z, cy - z * 0.6, 2 * z, 1.2 * z); b.punto = [X + an(o.tiempo || '', tz) + z * 0.5, ty]
    V9.pon(g, b, o, () => { const t1 = yo ? q.txm : q.tx, gr = yo ? q.hrm : q.hr, ac = o.c || (o.oido ? q.tick : yo && ig ? '#ffffff' : q.ac), px = x0 + z * 1.35, pc = alfa(t1, o.apagado ? 0.28 : 0.72); globo(g, x0, y0, w, h, z, ig || o.cola === false ? 0 : yo ? 1 : -1, z * 1.15, o.f || (yo ? (ig ? '#4355fd' : q.mia) : q.suya))
      if (o.son) for (const s of [-1, 1]) g.rect(px + s * z * 0.27 - z * 0.15, cy - z * 0.52, z * 0.3, z * 1.04, z * 0.08, pc); else V9.icono(g, 'play', px + z * 0.05, cy, z * 1.4, pc, { lleno: true })
      onda(g, X, cy, W, z * 1.5, k, ac, alfa(t1, 0.26), { sem: o.sem, corre: o.vivo, plana: o.plana }); if (!ig && o.bolita !== false) g.circ(X + W * k, cy, z * 0.24, ac); tx(g, o.tiempo, X, ty, tz, gr); if (o.nuevo) g.circ(...b.punto, z * 0.2, q.bot); if (o.hora) tx(g, o.hora, X + W, ty, tz, gr, 'd')
      if (o.der === 'cara') { const r = z * 1.05, xr = x0 + w - r - z * 0.45, yr = y0 + z * 1.55; V9.cara(g, o.cara, xr, yr, r); mic(g, xr - r * 0.86, yr + r * 0.62, z * 0.98, o.nuevo ? q.bot : o.oido ? q.tick : gr) }
      if (o.der === 'pill') g.en(xd, cy, { s: o.late || 1 }, () => { g.rect(-z, -z * 0.58, 2 * z, z * 1.16, z * 0.58, alfa(t1, o.ap ? 0.5 : 0.2)); tx(g, o.pill, 0, 0, z * 0.82, t1, 'c', 600) })
      if (o.fn) o.fn(b, { t1, gr, ac, z }) }, g.p.sobre ? 'foco' : 'seca'); return b }
  // lo que se oye, palabra por palabra, en una caja que crece con la voz. (x, y) = borde izquierdo y centro. tt = segundo de cada palabra
  const dice = (g, s, x, y, tt, o = {}) => { const z = cabe(s, 88, 860, 500), P = z * 0.42, L = String(s).split(' '), W = L.map((_, i) => an(L.slice(0, i + 1).join(' '), z, 500)), n = L.filter((_, i) => g.t >= tt[i]).length; if (!n) return; const w = mix(n > 1 ? W[n - 2] : z * 0.4, W[n - 1], pr(g.t, tt[n - 1], 0.14)) + 2 * P, b = caja(o.a === 'c' ? x - w / 2 : x, y - z * 0.8, w, z * 1.6); V9.pon(g, b, { t0: tt[0], tf: o.tf, sale: o.sale }, () => { g.rect(b.x0, b.y0, b.w, b.h, z * 0.5, o.f || NEGRO); g.recorta(c => c.rect(b.x0, b.y0, b.w, b.h), () => tx(g, L.slice(0, n).join(' '), b.x0 + P, y, z, o.c || '#ffffff', 'i', 500)) }, 'nace'); return b }
  // micrófono rojo que late y el tiempo que corre
  const rojo = (g, x, y, z, s, c, o = 1) => { g.en(0, 0, { o }, () => { g.en(0, 0, { o: 0.5 + 0.5 * cos(g.t * TAU * 0.95) ** 2 }, () => mic(g, x, y, z * 1.05, ROJO)); tx(g, mmss(s), x + z * 0.9, y, z, c) }) }
  // botón verde redondo
  const boton = (g, x, y, r, n, s = 1) => { const q = V9.tema(g); g.en(x, y, { s }, () => { g.circ(0, 0, r, q.bot); n === 'micro' ? mic(g, 0, 0, r * 0.92, q.onBot) : V9.icono(g, n, r * 0.04, 0, r * 1.05, q.onBot, { lleno: true }) }) }

  // ══ 1. Empieza, se arrepiente, tira el audio y empieza igual ══
  pieza('r-audio-cancela', 'audio', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Graba, desliza para cancelar, el micrófono cae al tacho y vuelve a empezar con la misma palabra', a: 'mirá, te lo digo bien', guia: 'cancelar',
  }, (g, t, p) => {
    const z = 66, y = 1400, h = 154, tc = 3.25, tr = 4.75, u = t - tc, dx = t < tc ? 430 * pr(t, 2.6, 0.62, 'inout') : 430 * (1 - pr(t, tc, 0.26)), graba = t < tc || t >= tr, w = p.a.split(' '), zg = cabe(p.guia, 72, 390)
    V9.pon(g, caja(60, y - h / 2, 960, h), { t0: 0.15 }, () => {
      g.rect(60, y - h / 2, 960, h, h / 2, NEGRO)
      if (graba) { rojo(g, 142, y, z, t < tc ? t - 0.3 : t - tr, '#ffffff'); const o = cl(1 - dx / 260); g.recorta(c => c.rect(360, y - 80, 480 - dx * 0.9, 160), () => g.en(-dx * 0.55, 0, { o }, () => { for (const d of [0, 1]) V9.icono(g, 'atras', 412 + d * 26 - 10 * abs(sin(t * 3.4)), y, 66, alfa('#ffffff', d ? 0.85 : 0.45), { lw: 2.4 }); tx(g, p.guia, 474, y, zg, '#dfe1e3') })) }
      boton(g, 925 - dx, y, 96, 'micro', t < tc ? 1 + 0.05 * sin(t * 9) ** 2 : mix(0.7, 1, pr(t, tr, 0.22)))
    }, 'foco')
    // el micrófono salta, gira y cae adentro; la tapa golpea y el tacho se va por donde vino
    if (u >= 0 && u < 1.4) { const v = u / 0.66, sale = pr(u, 0.02, 0.24, 'out5') * (1 - pr(u, 1.05, 0.26, 'in2')), ap = pr(u, 0.08, 0.2) * (1 - pr(u, 0.62, 0.1, 'in')), g0 = u > 0.7 ? 0.09 * sin(min(1, (u - 0.7) / 0.16) * PI) : 0
      if (v < 1) mic(g, 142, y - 30 - 4 * 250 * v * (1 - v) + 40 * v, 78, ROJO, TAU * v)
      g.recorta(c => c.rect(0, 0, 1080, y + h / 2), () => g.en(142, y + 48 + 130 * (1 - sale), { sx: 1 + g0, sy: 1 - g0 }, () => tacho(g, 0, 0, 126, ap, '#ffffff'))) }
    dice(g, p.a, 65, 1190, w.map((_, i) => 0.75 + i * 0.33), { tf: tc, sale: 'repliega' })
    if (t >= tr) dice(g, w[0], 65, 1190, [tr + 0.45])
    V9.dedo(g, [[0.4, [925, y + 26]], [2.6, [925, y + 26]], [3.2, [495, y + 26]]], { toca: [0.45, 2.6], tf: 3.3 })
  })

  // ══ 2. Al doble de velocidad sigue siendo eterno ══
  pieza('r-audio-velocidad', 'audio', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'El dedo sube la velocidad: 1x, 1,5x, 2x; lo que falta baja a saltos y sigue siendo larguísimo', vel: ['1x', '1,5x', '2x'], faltan: ['faltan 12 min', 'faltan 8 min', 'faltan 6 min'],
  }, (g, t, p) => {
    const tt = [0.5, 2.1, 3.7], i = paso(t, tt), u = t - tt[i], v = [1, 1.5, 2], son = tt.reduce((a, q, j) => a + max(0, min(t, tt[j + 1] ?? 1e9) - q) * v[j] ** 1.6, 0), y = 1100
    const b = voz(g, 65, y, { s: 68, an: 950, t0: 0.15, son: t > tt[0], k: 0.02 + son * 0.017, tiempo: mmss(14 + son * 9), der: 'pill', pill: p.vel[i], ap: i && u < 0.14, late: i ? late(u) : 1, sem: 4 })
    const z = min(...p.faltan.map(s => cabe(s, 108, 830, 600))), w = i ? mix(an(p.faltan[i - 1], z, 600), an(p.faltan[i], z, 600), pr(u, 0, 0.16)) : an(p.faltan[0], z, 600), h = z * 1.5, c = caja(65, b.y1 + 26, w + z, h), k = i ? pr(u, 0, 0.16) : 1
    V9.pon(g, c, { t0: 0.4 }, () => { g.rect(c.x0, c.y0, c.w, h, z * 0.5, NEGRO); g.recorta(q => q.rect(c.x0, c.y0, c.w, h), () => { if (k < 1) tx(g, p.faltan[i - 1], c.x0 + z / 2, c.y + h * k, z, '#ffffff', 'i', 600); tx(g, p.faltan[i], c.x0 + z / 2, c.y - h * (1 - k), z, '#ffffff', 'i', 600) }) }, 'foco')
    V9.dedo(g, [[1.6, [b.der.x + 20, b.der.y + 150]], [2.05, [b.der.x + 14, b.der.y + 22]], [2.7, [b.der.x + 20, b.der.y + 170]], [3.2, [b.der.x + 20, b.der.y + 170]], [3.7, [b.der.x + 14, b.der.y + 22]]], { toca: tt.slice(1), tf: 4 })
  })

  // ══ 3. Se escucha una vez y nadie anotó ══
  pieza('r-audio-una-vez', 'audio', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Un audio de una sola escucha: el círculo se vacía, queda «abierto» y nadie anotó lo que decía', dur: '0:09', a: 'abierto', b: 'qué hora había dicho?',
  }, (g, t, p) => {
    const z = 70, y = 1100, t0 = 0.95, tf = 3.35, k = cl((t - t0) / (tf - t0)), m = pr(t, tf + 0.12, 0.32, 'inout'), W = an(p.a, 88) + 250
    // el uno rodeado de rayitas; al sonar, el trazo lleno se va gastando
    const uno = (x, yy, r, q, c) => { g.c.lineCap = 'butt'; for (let i = 0; i < 12; i++) { const a = -PI / 2 + TAU * i / 12; g.c.beginPath(); g.c.arc(x, yy, r, a + 0.08, a + TAU / 12 - 0.08); g.c.strokeStyle = (i + 0.5) / 12 > q ? c : alfa('#ffffff', 0.22); g.c.lineWidth = r * 0.15; g.c.stroke() } tx(g, '1', x, yy, r * 1.15, c, 'c', 600) }
    if (m < 0.5) voz(g, 65, y, { s: z, an: mix(950, W, m), t0: 0.15, son: t > t0 && k < 1, k, tiempo: mmss(seg(p.dur) * (t < t0 ? 1 : k)), der: 'vacio', sem: 7, o: 1 - m * 1.6, fn: b => uno(b.x1 - z * 1.45, b.y0 + z * 1.55, z * 0.92, k, '#ffffff') })
    if (m > 0) { const w = mix(950, W, m), h = mix(z * 3.1, 156, m); globo(g, 65, y, w, h, z, -1, z * 1.15, m < 0.5 ? alfa('#252628', 0.85 * m * 2) : 'rgba(37,38,40,0.85)'); if (m > 0.5) { const o = (m - 0.5) * 2; g.en(0, 0, { o }, () => { uno(65 + 96, y + h / 2, 44, 1, '#b9babd'); tx(g, p.a, 65 + 172, y + h / 2, 88, '#b9babd') }) } }
    V9.wa(g, p.b, 1015, 1330, { yo: true, s: cabe(p.b, 86, 820), an: 950, t0: 4.35, entra: 'seca' })
    V9.dedo(g, [[0.75, [175, y + 130]]], { toca: t0, tf: 1.15 })
  })

  // ══ 4. Tres minutos para tres palabras ══
  pieza('r-audio-dos-palabras', 'audio', {
    sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Un audio de tres minutos; la transcripción hace lugar para un montón y termina ocupando un renglón', dur: '3:12', lead: 'Nico', a: 'dice que sí',
  }, (g, t, p) => {
    const z = 66, k = cl((t - 0.6) / 1.9), abre = pr(t, 2.7, 0.34, 'sua'), cae = pr(t, 3.95, 0.3, 'sua'), zt = cabe(p.a, 112, 800), L = [0.98, 0.84, 0.94, 0.6]
    voz(g, 65, 1096, { s: z, an: 950, t0: 0.12, son: t > 0.6 && k < 1, k, tiempo: mmss(seg(p.dur) * (t < 0.6 ? 1 : k)), der: 'cara', cara: p.lead, sem: 3, c: '#ffffff', mas: 202 * abre - mix(0, 48, cae), fn: b => {
      if (!abre) return; g.recorta(c => c.rect(b.x0, b.y0 + z * 3, b.w, b.h - z * 3), () => { const y0 = b.y0 + z * 3.05; g.rect(b.x0 + 46, y0, 858, 2, 0, 'rgba(255,255,255,0.16)')
        // renglones que esperan texto: un brillo los recorre
        if (cae < 1) L.forEach((q, i) => g.rect(b.x0 + 50, y0 + 30 + i * 43, 850 * q * (1 - cae), 24, 12, alfa('#ffffff', 0.13 + 0.12 * max(0, sin(t * 7 - i * 0.9))))) })
      if (cae > 0.5) V9.titular(g, p.a, b.x0 + 48, b.y0 + z * 3.05 + 76, { a: 'i', s: zt, w: 500, t0: 4.24, modo: 'foco' }) } })
  })

  // ══ 5. El candado: queda grabando solo ══
  pieza('r-audio-candado', 'audio', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'El dedo sube hasta el candado, el audio queda grabando solo y el tiempo sigue arriba de la cabeza', guia: 'deslizá para bloquear', a: 'sigue grabando…',
  }, (g, t, p) => {
    const z = 66, y = 1400, x = 922, tl = 2.15, sube = 112 * pr(t, 1.45, 0.62, 'inout'), u = t - tl, cierra = pr(t, tl, 0.12, 'in2'), s = t - 0.35, tf = 3.95
    if (t < tl + 0.42) {
      V9.pon(g, caja(60, y - 77, 960, 154), { t0: 0.15 }, () => { g.rect(60, y - 77, 960, 154, 77, NEGRO); rojo(g, 142, y, z, max(0, s), '#ffffff') }, 'foco')
      // riel del candado: la flecha llama, el arco baja y traba
      V9.pon(g, caja(x - 74, 1096, 148, 330), { t0: 0.35, tf: tl + 0.3, sale: 'repliega', py: 0 }, () => { const yc = 1176, al = mix(300, 160, pr(t, tl, 0.16)); g.rect(x - 74, 1096, 148, al, 74, 'rgba(58,60,63,0.96)'); g.en(x, yc, { s: late(u) }, c => { const cc = '#ffffff'; g.rect(-31, -6, 62, 48, 11, cc); c.beginPath(); c.moveTo(-19, 0 - 16 * (1 - cierra)); c.lineTo(-19, -20 - 16 * (1 - cierra)); c.arc(0, -20 - 16 * (1 - cierra), 19, PI, TAU); c.lineTo(19, mix(-22, 0, cierra) - 8 * (1 - cierra)); c.strokeStyle = cc; c.lineWidth = 9; c.stroke() }); if (t < tl) g.en(x, 1262 - 12 * abs(sin(t * 5)), { r: PI / 2, o: 1 - sube / 50 }, () => V9.icono(g, 'atras', 0, 0, 62, '#ffffff', { lw: 2.4 })) }, 'nace')
      const zg = cabe(p.guia, 72, 640, 500), wg = an(p.guia, zg, 500) + zg; V9.pon(g, caja(65, 1176 - zg * 0.8, wg, zg * 1.6), { t0: 0.5, tf: tl }, () => { g.rect(65, 1176 - zg * 0.8, wg, zg * 1.6, zg * 0.5, NEGRO); tx(g, p.guia, 65 + zg / 2, 1176, zg, '#ffffff', 'i', 500) }, 'foco')
      boton(g, x, y - sube, 98, 'micro', u > 0 ? 0.66 * (1 - pr(u, 0.1, 0.2, 'in2')) : 1 - 0.34 * sube / 112 + 0.05 * sin(t * 9) ** 2)
      V9.dedo(g, [[0.4, [x + 8, y + 24]], [1.45, [x + 8, y + 24]], [2.05, [x + 8, y - 96]]], { toca: 0.45, tf: tl + 0.12 })
    } else V9.pon(g, caja(60, y - 77, 960, 154), { tf }, () => { g.rect(60, y - 77, 960, 154, 77, NEGRO); rojo(g, 142, y, z, s, '#ffffff'); onda(g, 372, y, 420, 88, 0, ROJO, 'rgba(255,255,255,0.8)', { corre: 40 + t * 11, sem: 5 }); boton(g, x, y, 98, 'enviar', mix(0.5, 1, pr(t, tl + 0.42, 0.2, 'out5'))) }, 'corte')
    // nadie lo frenó: sigue solo, arriba, cada vez más rápido
    const v = max(0, t - 4.25), zt = 64, T = mmss(s + 26 * v * v), wt = an(p.a, zt, 500), W = wt + 64 + an('0:00', zt) + 170; V9.pon(g, caja(540 - W / 2, 180, W, 120), { t0: 4.15 }, () => { const X = 540 - W / 2; g.rect(X, 180, W, 120, 60, NEGRO); g.en(0, 0, { o: 0.5 + 0.5 * cos(t * TAU * 0.95) ** 2 }, () => mic(g, X + 66, 240, 66, ROJO)); tx(g, p.a, X + 118, 240, zt, '#ffffff', 'i', 500); tx(g, T, X + W - 48, 240, zt, '#c9cbcd', 'd') }, 'foco')
  })

  // ══ 6. Uno atrás del otro, sin tocar nada ══
  pieza('r-audio-seguidos', 'audio', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Tres audios que se encadenan solos: termina uno, se apaga su puntito y arranca el de abajo', audios: ['Julián|0:41', 'Julián|1:15', 'Julián|0:04'],
  }, (g, t, p) => {
    const tt = [0.85, 2.45, 4.75, 5.2], z = 62, h = 130, x = 128, w = 887
    p.audios.slice(0, 3).forEach((s, i) => { const [n, d] = s.split('|'), y = 1096 + i * (h + 12), cy = y + h / 2, k = cl((t - tt[i]) / (tt[i + 1] - tt[i])), va = t >= tt[i] && k < 1, zn = cabe(n, z, 250, 600), X = x + 128 + an(n, zn, 600) + 34, xt = x + w - 44, W = xt - an('0:00', z) - 34 - X
      const r = pr(t, tt[i], 0.2) * (1 - pr(t, tt[i + 1], 0.2))
      V9.pon(g, caja(x, y, w, h), { t0: 0.12 + i * 0.12 }, () => { g.rect(x, y, w, h, 50, va ? 'rgba(20,82,58,0.95)' : NEGRO); g.en(0, 0, { o: k >= 1 ? 0.6 : 1 }, () => {
        if (va) for (const e of [-1, 1]) g.rect(x + 68 + e * 17 - 9, cy - 32, 18, 64, 5, '#ffffff'); else V9.icono(g, 'play', x + 72, cy, 84, '#ffffff', { lleno: true })
        tx(g, n, x + 128, cy, zn, '#ffffff', 'i', 600); onda(g, X, cy, W, 84 + 14 * r, k, '#8ff0ae', 'rgba(255,255,255,0.32)', { sem: i * 3 + 2, p: 14 }); tx(g, mmss(seg(d) * (va ? k : 1)), xt, cy, z, '#ffffff', 'd') }) }, 'foco')
      const f = pr(t, tt[i + 1], 0.16, 'in2'), en = pr(t, 0.3 + i * 0.12, 0.2); g.circ(92, cy, 21 * en * (1 - f), '#ffffff'); g.circ(92, cy, 17 * en * (1 - f), '#2f8cff')
    })
  })

  // ══ 7. Grabó media hora y mandó «nada» ══
  pieza('r-audio-grabando', 'audio', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'El encabezado dice que está grabando; la hora salta y lo que llega es una palabra', quien: 'Sofi', graba: 'grabando audio…', horas: ['10:02', '10:09', '10:31'], a: 'nada',
  }, (g, t, p) => {
    const th = [0, 1.9, 3.1], i = paso(t, th), y = 1190, on = t > 0.75 && !(t > 2.55 && t < 2.95) && t < 4.35, z = 84, ze = cabe(p.graba, 62, 560)
    V9.pon(g, caja(65, y - 96, 950, 192), { t0: 0.15 }, () => { g.rect(65, y - 96, 950, 192, 66, NEGRO); V9.cara(g, p.quien, 65 + 98, y, 70)
      const arriba = on ? 1 : 0, yn = y - 40 * arriba; tx(g, p.quien, 262, yn, z, '#ffffff', 'i', 600)
      if (on) { mic(g, 288, y + 44, 60, '#5bbb6c', 0); tx(g, p.graba, 326, y + 44, ze, '#5bbb6c', 'i', 400); onda(g, 356 + an(p.graba, ze), y + 44, 584 - an(p.graba, ze), 60, 0, '', '#5bbb6c', { corre: 40 + t * 9, sem: 8, p: 12 }) }
      g.en(970, yn, { s: i ? late(t - th[i]) : 1 }, () => tx(g, p.horas[i], 0, 0, 62, '#c9cbcd', 'd')) }, 'foco')
    V9.wa(g, p.a, 65, y + 126, { s: cabe(p.a, 128, 760), t0: 4.75, entra: 'seca' })
  })

  // ══ 8. Se acerca al play dos veces ══
  pieza('r-audio-sin-abrir', 'audio', {
    pal: 'noche', hold: 6.8, que: 'Un audio sin escuchar alumbra el cuarto; el dedo se acerca al play dos veces y la pantalla se apaga antes', a: 'tenemos que hablar', dur: '4:26',
  }, (g, t, p) => {
    const luz = t < 3.35 ? V9.prende(t, 0.25) * (1 - 0.6 * pr(t, 2.2, 0.35, 'lin')) * (t < 2.85 ? 1 : max(0, 1 - (t - 2.85) / 0.12)) : V9.prende(t, 3.35) * (1 - 0.6 * pr(t, 4.75, 0.35, 'lin')) * (t < 5.35 ? 1 : max(0, 1 - (t - 5.35) / 0.12)), z = 104, y = 960
    V9.cuarto(g, { motivo: 'persiana', luz: 0.34, y: 900 })
    V9.resplandor(g, caja(60, y - 200, 960, 500), luz, { alcance: 800, fuerza: 0.42 })
    const o = mix(0.09, 1, luz); V9.wa(g, p.a, 60, y - 26, { v: 'b', s: cabe(p.a, z, 820), an: 960, tema: 'claro', o })
    const b = voz(g, 60, y, { s: z, an: 960, tema: 'claro', tiempo: p.dur, nuevo: true, sem: 6, o, cola: false })
    // lo único que no se apaga es el puntito
    const P = caja(b.punto[0] - 21, b.punto[1] - 21, 42, 42); V9.resplandor(g, P, 1 - luz, { c: '#5bbb6c', alcance: 210, fuerza: 0.55 }); g.circ(...b.punto, 21, luz > 0.5 ? '#4fa467' : '#5fd07c')
    const [X, Y] = [b.play.x, b.play.y]
    V9.dedo(g, [[1.0, [860, 1560]], [1.7, [X + 190, Y + 160]], [2.15, [X + 120, Y + 90]], [2.75, [X + 230, Y + 230]]], { tf: 2.8, r: 62 })
    V9.dedo(g, [[3.3, [760, 1500]], [4.1, [X + 130, Y + 110]], [4.6, [X + 56, Y + 40]], [5.3, [X + 62, Y + 50]]], { toca: 3.35, tf: 5.35, r: 62 })
  })

  // ══ 9. El teléfono en la oreja: todo negro, solo lo que se oye ══
  pieza('r-audio-oido', 'audio', {
    pal: 'mediodia', hold: 7, que: 'Se lleva el teléfono a la oreja, la pantalla se apaga y se lee lo que se oye; al bajarlo vuelve la luz', quien: 'Fede', dur: '0:06', frases: ['y el|lead', 'qué|lead?', 'el que|te *dije'],
  }, (g, t, p) => {
    const t0 = 1.35, t1 = 5.75, neg = pr(t, t0, 0.14, 'lin'), z = 100
    if (t < t0 + 0.16 || t >= t1) { const u = t < t1 ? t : 9, k = t < t1 ? cl((t - 0.8) / 30) : 1, s = t < t1 ? 1 + 0.35 * pr(t, t0 - 0.3, 0.45, 'in2') : mix(1.12, 1, pr(t, t1, 0.34, 'out5'))
      g.cam(540, 960, s, 0, () => { V9.fondoChat(g); const b = voz(g, 60, 960, { v: 'c', s: z, an: 960, k, son: t > 0.8 && t < t1, tiempo: t < 0.8 ? p.dur : t < t1 ? '0:00' : p.dur, nuevo: t < 0.8, oido: t >= t1, der: 'cara', cara: p.quien, sem: 2 }); if (u < 9) V9.dedo(g, [[0.5, [b.play.x + 30, b.play.y + 160]], [0.75, [b.play.x + 14, b.play.y + 24]]], { toca: 0.8, tf: 1.02, r: 62 }) }) }
    if (t >= t0 && t < t1) { g.rect(0, 0, 1080, 1920, 0, alfa('#000000', neg)); const P = g.P; g.P = V9.PAL.noche; const tt = [1.75, 3.05, 4.2], i = paso(t, tt); if (t >= tt[0]) V9.titular(g, p.frases[i], 72, 900, { a: 'i', s: 300, w: 600, tt: [tt[i], tt[i] + 0.34], sel: i === 2 ? 4.95 : undefined }); g.P = P }
    if (t >= t1) g.rect(0, 0, 1080, 1920, 0, alfa('#000000', 1 - V9.prende(t, t1)))
  })

  // ══ 10. La luz cruza la mesa y el audio no termina ══
  pieza('r-audio-cocina', 'audio', {
    pal: 'domingo', hold: 6.8, que: 'Domingo: el audio suena apoyado en la mesada, la luz cruza la mesa de punta a punta y la barra no llega al final', quien: 'Julián', a: 'te resumo la semana', dur: '11:08',
  }, (g, t, p) => {
    const k = cl((t - 0.3) / 5.9), mesa = 1452, X = mix(-240, 1320, k), q = seg(p.dur) * mix(0.01, 0.86, k)
    V9.cuarto(g, { hora: 'domingo', motivo: 'ventana', x: X, y: 760, tam: 4.4, mesa })
    // el mismo sol sobre la tabla
    g.poli([[X - 230, mesa], [X + 210, mesa], [X + 120, 1920], [X - 420, 1920]], alfa('#f6e2b0', 0.5))
    const f = 0.18 * (k - 0.5); g.poli([[170, mesa + 40], [830, mesa + 40], [830 - 900 * f, mesa + 330], [170 - 900 * f, mesa + 330]], alfa('#3a2a0c', 0.16))
    V9.movil(g, 472, 890, { w: 800, h: 1200, halo: false }, b => { V9.fondoChat(g); g.rect(b.x0, b.y0, b.w, 218, 0, V9.tema(g).barra); V9.cara(g, p.quien, b.x0 + 122, b.y0 + 118, 62); tx(g, p.quien, b.x0 + 210, b.y0 + 118, 70, '#0b1014', 'i', 600)
      const m = V9.wa(g, p.a, b.x0 + 34, b.y0 + 300, { s: 92, an: 680, cola: false }); voz(g, b.x0 + 34, m.y1 + 22, { s: 66, an: 680, k: q / seg(p.dur), son: t > 0.3, tiempo: mmss(q), hora: p.dur, oido: true, sem: 9 }) })
    // el café, que se fue enfriando
    const x = 918, y = mesa + 104; g.elip(x + 60 - 200 * f * 5, y + 4, 130, 18, alfa('#3a2a0c', 0.2)); for (let i = 0; i < 2; i++) { const L = []; for (let j = 0; j <= 14; j++) L.push([x - 22 + i * 44 + 15 * sin(j * 0.55 + t * 3 + i * 2), y - 190 - j * 11]); g.linea(L, alfa('#ffffff', 0.62 * (1 - pr(t, 1.2, 2.6, 'lin'))), 9) } g.circ(x + 78, y - 84, 38, null, '#f7f1e4', 17); g.rect(x - 84, y - 156, 168, 156, [10, 10, 62, 62], '#f7f1e4'); g.elip(x, y - 156, 84, 15, '#5b3b27')
  })

  // ══ 11. Un segundo de audio, borrado, y lo mismo escrito ══
  pieza('r-audio-escribe-igual', 'audio', {
    pal: 'campo', hold: 7, que: 'Aprieta el micrófono, habla un segundo, lo borra y termina escribiendo lo mismo en tres palabras', a: 'no la llamé', hora: '18:40',
  }, (g, t, p) => {
    const y = 1190, z = 170, ts = 1.75, tb = 2.75, q = V9.tema(g), pasos = [p.a], te = 3.35 + V9.tecleo(pasos, 1e9, { vel: 1.35 }).fin + 0.5, sb = 116, y0 = y - z * 1.25 - 56, hb = V9.wa(g, p.a, 1010, 0, { yo: true, s: sb, an: 930, hora: p.hora, visto: 2, solo: true }).h
    V9.fondoChat(g)
    const yb = y0 - (hb + 30) * pr(t, te, 0.28); if (t >= tb) V9.wa(g, '', 1010, yb, { yo: true, eliminado: true, v: 'b', s: 72, an: 940 }); else voz(g, 1010, yb, { yo: true, v: 'b', s: 100, an: 900, tiempo: '0:01', sem: 11, t0: ts + 0.06, entra: 'seca' })
    V9.renglon(g, y, { s: z, sb, fondo: false, pasos, vel: 1.35, escribe: 3.35, envia: te, hora: p.hora, cursor: t > ts + 0.2 })
    // grabando, a la misma escala: todo el renglón es el botón apretado
    if (t < ts + 0.12) { const k = pr(t, 0.35, 0.22, 'out5') * (1 - pr(t, ts, 0.12, 'in2')); g.recorta(c => c.rect(0, y - z * 1.25, 1080, z * 2.5), () => { g.rect(0, y - z * 1.25, 1080, z * 2.5, 0, q.campo); if (t > 0.35) rojo(g, 150, y, 162,t - 0.6 > 0 ? t - 0.6 : 0, q.tx); else { tx(g, 'Mensaje', 95, y, z, q.ph); mic(g, 950, y, 150, q.tx) } }); if (k > 0) boton(g, 905, y, 250, 'micro', k * (1 + 0.05 * sin(t * 9) ** 2)) }
    V9.dedo(g, [[0.25, [905, y + 60]]], { toca: [0.38, 0.7, 1, 1.3, 1.6], tf: ts, r: 84 })
  })

  // ══ 12. La pregunta estaba al final ══
  const PARLANTE = 'M11 5 6 9H2v6h4l5 4zM15.500 8.500a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14'
  pieza('r-audio-historia-voz', 'audio', {
    pal: 'negro', hold: 5.8, que: 'Una respuesta de voz suena sobre la foto; el dedo va a silenciarla y justo llega la pregunta', quien: 'Leo', a: 'respuesta de voz', b: '…y cuánto|dura?',
  }, (g, t, p, D) => {
    const tf = 3.85, k = cl((t - 0.5) / (tf - 0.5)), son = t > 0.5 && t < tf
    V9.historia(g, 540, 930, { w: 930, h: 1560, fondo: 'gimnasio', nombre: p.quien, hace: '2 h', n: 3, i: 1, va: D, luz: 1 }, b => {
      V9.icono(g, PARLANTE, b.x1 - 96, b.y0 + 116, 84, '#ffffff', { lw: 2 })
      g.en(540, 690, { r: -0.05, s: mix(0.6, 1, res(t, 0.1, 2.6, 0.7)), o: cl((t - 0.1) / 0.1) }, () => { const w = 800; g.rect(-w / 2, -210, w, 190, [52, 52, 0, 0], '#1d2024'); g.rect(-w / 2, -70, w, 280, [0, 0, 52, 52], '#ffffff'); tx(g, p.a, 0, -140, cabe(p.a, 78, 700, 600), '#ffffff', 'c', 600)
        if (son) for (const s of [-1, 1]) g.rect(-306 + s * 24 - 13, 26, 26, 92, 7, '#0b1014'); else V9.icono(g, 'play', -300, 72, 116, '#0b1014', { lleno: true })
        onda(g, -216, 72, 552, 150, k, '#0b1014', '#c9cdd1', { sem: 12, p: 19 }) })
      V9.titular(g, p.b, 540, 1210, { s: 190, w: 700, t0: tf - 0.35, modo: 'pega', c: '#ffffff' })
      // va derecho al parlante, frena en el aire y se retira
      V9.dedo(g, [[1.7, [640, 1500]], [2.5, [820, 900]], [3.1, [b.x1 - 140, b.y0 + 330]], [3.6, [b.x1 - 108, b.y0 + 190]], [4.9, [b.x1 - 60, b.y0 + 760]]], { tf: 5, r: 62 })
    })
  })

  // ══ 13. «Transcribir» entiende cualquier cosa, menos lo importante ══
  pieza('r-audio-transcribe', 'audio', {
    pal: 'negro-wa', hold: 7, que: 'Toca «Transcribir», aparece un texto con una palabra rara y el rotulador rodea la única que importa', boton: 'Transcribir', a: 'el led dijo que *bueno', mal: 'led', bien: 'lead', dur: '0:47',
  }, (g, t, p) => {
    const tq = 1.2, z = 82, A = 800, zt = V9.renglones(V9.limpia(p.a), A, 124).n > 2 ? 92 : 124, paso = zt * 1.65, k = pr(t, tq + 0.12, 0.34, 'sua'), L = V9.renglones(V9.limpia(p.a), A, zt).L, n = L.length, lista = p.a.split(' '), tw = i => 2.05 + i * 0.27; let j = 0, rm, rb
    V9.captura(g, 540, 900, 980, 1200, { r: -0.022, t0: 0.1 }, b => { V9.fondoChat(g)
      const a = voz(g, b.x0 + 45, b.y0 + 225, { s: z, an: 890, tiempo: p.dur, hora: '18:02', der: 'cara', cara: 'Fede', k: 1, oido: true, sem: 6, mas: mix(118, 80 + n * paso, k), fn: v => { const y0 = v.y0 + z * 3.1, X = v.x0 + 45; g.rect(X, y0, 800, 3, 0, '#e4e6e8')
        if (t < tq + 0.2) { if (t > tq) g.rect(v.x0 + 24, y0 + 12, 842, 94, 30, '#e9f3ec'); tx(g, p.boton, X, y0 + 60, 66, '#1f8f4e', 'i', 600) }
        else L.forEach((l, i) => { const y = y0 + 26 + zt + i * paso; let x = X; if (t < tw(0)) g.rect(X, y - 26, A * [0.92, 0.66, 0.5][i % 3] * k, 52, 26, alfa('#0b1014', 0.08 + 0.05 * sin(t * 9 - i)))
          for (const w of l.s.split(' ')) { const W = an(w, zt), c = caja(x, y - zt * 0.4, W, zt * 0.8), o = pr(t, tw(j), 0.14); if (o > 0) tx(g, w, x, y, zt, '#0b1014', 'i', 400, o); if (w === p.mal) rm = c; if (lista[j]?.[0] === '*') rb = c; x += W + an(' ', zt); j++ } }) } })
      if (t < tq + 0.3) V9.dedo(g, [[0.7, [700, a.y1 + 260]], [1.15, [b.x0 + 290, a.y0 + z * 3.1 + 74]]], { toca: tq, r: 62, tf: 1.45 })
      if (rm) { V9.rotula(g, rm, { t0: 4, tipo: 'tacha', c: '#ff3040', lw: 15, d: 0.28, m: 14 }); V9.aMano(g, p.bien, rm.x + 20, rm.y0 - 44, { s: 128, t0: 4.35, c: '#ff3040' }) }
      if (rb) V9.rotula(g, rb, { t0: 5.15, c: '#ff3040', lw: 15, m: 26 }) })
  })

  // pastilla blanca de audio, centrada en (0, 0): reproducir, onda y tiempo
  const pastilla = (g, w, h, o = {}) => { const c = o.c || '#ffffff', q = o.t || '#0b1014', z = h * 0.4, d = o.dur ? an(o.dur, z, 500) + h * 0.38 : h * 0.3; g.rect(-w / 2, -h / 2, w, h, h / 2, c); V9.icono(g, 'play', -w / 2 + h * 0.5, 0, h * 0.5, q, { lleno: true }); onda(g, -w / 2 + h * 0.86, 0, w - h * 0.86 - d - (o.mic ? h * 0.5 : 0), h * 0.52, o.k ?? 0, o.on || q, o.off || alfa(q, 0.34), { sem: o.sem, plana: o.plana, p: h * 0.105 }); if (o.dur) tx(g, o.dur, w / 2 - h * 0.3, 0, z, q, 'd', 500); if (o.mic) mic(g, w / 2 - h * 0.55, 0, h * 0.5, o.mic) }

  // ══ 14. Cincuenta audios de un segundo que no dicen nada ══
  pieza('r-audio-ondas-planas', 'audio', {
    pal: 'verde', hold: 6, que: 'Audios de un segundo, iguales y planos, llenan todo; en el hueco se lee lo que dicen juntos', frases: ['eh', 'bueno', 'nada, eso'], dur: '0:01',
  }, (g, t, p) => {
    const tt = [0.35, 1.75, 3.1], i = paso(t, tt)
    if (t >= tt[0]) V9.titular(g, p.frases[i], 540, 960, { s: 300, an: 820 })
    V9.monton(g, { t0: 0.5, n: 44, dur: 2.7, alto: [108, 150], prop: 3, giro: 6, hueco: { x: 540, y: 960, w: 820, h: 260 }, aire: 56, cae: 4.45, dib: (g, j, w, h) => pastilla(g, w, h, { plana: 1, dur: p.dur, sem: j }) })
  })

  // ══ 15. La torre pasa el techo y la cámara no la sigue ══
  pieza('r-audio-torre', 'audio', {
    pal: 'azul', hold: 6.4, que: 'Una columna de audios crece desde el piso y se va por arriba; al lado, lo que lleva escucharla cambia por corte', a: 'escuchar|esto|lleva', n: ['4 min', '19 min', '52 min', 'la|*tarde'], durs: ['0:41', '3:08', '1:15', '6:20', '0:58', '2:37', '4:02'],
  }, (g, t, p) => {
    const H = 116, X = 802, W = 426, N = 26, at = i => 0.35 + 3.5 * (i / N) ** 0.8, tt = [0.9, 1.9, 2.9, 4.2], i = paso(t, tt)
    // cada audio cae hasta su lugar; el golpe baja por toda la torre
    let g0 = 0; for (let j = 0; j < N; j++) { const u = t - at(j) - 0.3; if (u > 0 && u < 0.5) g0 += Math.exp(-u * 9) * sin(u * 26) }
    g.en(X, 1930, { sy: 1 - 0.009 * g0, r: 0.006 * sin(t * 2.6) * cl(t / 3) }, () => { for (let j = 0; j < N; j++) { const u = (t - at(j)) / 0.3; if (u < 0) continue; const y = -(j + 0.5) * (H + 9) - 14, y1 = mix(min(y - 700, -2050), y, min(1, u) ** 2); if (y1 < -2100) continue; const sp = g.sprite('torre' + j % 7, W, H, () => g.en(W / 2, H / 2, {}, () => pastilla(g, W, H, { dur: p.durs[j % p.durs.length], sem: j % 7 + 1, t: '#1b2bb8' }))); g.en((rnd(j, 5) - 0.5) * 26, y1, { r: (rnd(j, 6) - 0.5) * 0.035 }, () => g.pega(sp, -W / 2, -H / 2)) } })
    V9.titular(g, p.a, 66, 620, { a: 'i', s: 124, an: 480 })
    if (t >= tt[0]) V9.titular(g, p.n[i], 66, i > 2 ? 1050 : 950, { a: 'i', s: i > 2 ? 186 : 150, an: 490, w: 700, sel: i > 2 ? tt[3] + 0.5 : undefined, cs: { cur: '#ffffff', selO: 0.32 } })
  })

  // ══ 16. Los escuchó todos; mandaron otro ══
  pieza('r-audio-puntitos-azules', 'audio', {
    pal: 'crema', hold: 6.6, que: 'Una pared de audios grises se pone azul de abajo hacia arriba, como una marea; cuando llega al último, entra uno nuevo', a: 'los escuchaste|*todos', b: 'te mandaron|otro', dur: '2:14',
  }, (g, t, p) => {
    const w = 590, h = 146, tc = 4.35, q = V9.tema(g), S = [0, 1, 2, 3].map(v => [0, 1].map(az => g.sprite('az' + v + az, w, h, () => g.en(w / 2, h / 2, {}, () => pastilla(g, w, h, { sem: v + 3, mic: az ? q.tick : '#a3abaf', t: '#59646a', k: az, on: q.tick, off: '#c6cbce' })))))
    for (let j = 0; j < 12; j++) { const y = 6 + j * 162; if (y + h > 610 && y < 1310) continue; for (let i = 0; i < 3; i++) { const x = i * (w + 16) - 150 - (j * 263) % 470, k = pr(t, 0.7 + 2.75 * (1 - y / 1920) + 0.25 * rnd(j * 3 + i, 2), 0.4, 'sua'), s = S[(j * 2 + i) % 4]; if (x > 1080 || x + w < 0) continue; g.pega(s[0], x, y); if (k > 0) g.recorta(c => c.rect(x, y, w * k, h), () => g.pega(s[1], x, y)) } }
    if (t < tc) V9.titular(g, p.a, 540, 960, { s: 156, t0: 0.2, sel: 3.5 })
    else { V9.titular(g, p.b, 540, 800, { s: 142 }); voz(g, 60, 966, { s: 98, an: 960, tiempo: p.dur, nuevo: true, sem: 9, der: 'cara', cara: 'Julián', t0: tc + 0.6, entra: 'seca' }) }
  })

  // un audio que actúa: apoya en `piso`, gira y se aplasta desde ahí
  const actor = (g, x, piso, o, m = {}) => { const w = o.an; if (m.sombra !== false) g.elip(x, piso + 5, w * 0.5 * (1 - (m.dy || 0) * 0.006), 13, alfa('#000000', 0.17)); g.en(x, piso - (m.dy || 0), { r: m.r, sx: m.sx, sy: m.sy }, () => voz(g, o.yo ? w / 2 : -w / 2, 0, { ...o, v: 'b' })) }

  // ══ 17. Habla y habla; las otras se duermen ══
  pieza('r-audio-habla-sola', 'audio', {
    pal: 'escena', hold: 6.8, que: 'Un audio habla arriba de una tarima; los que escuchan se duermen de a uno y no se entera', frases: ['y además', 'y otra cosa', 'me escuchás?'], publico: ['ajá', 'claro', 'sí sí'],
  }, (g, t, p) => {
    const tt = [0.4, 2.5, 5], i = paso(t, tt), calla = pr(t, 4.75, 0.12), hab = (1 - calla) * abs(sin(t * 7.5)) * (0.4 + 0.6 * rnd(floor(t * 3.3), 4)), dor = [2, 3.25, 4.2]
    V9.piso(g, 1190); const b = V9.banco(g, 540, 1190, { w: 860, h: 130 })
    if (t >= tt[0]) V9.titular(g, p.frases[i], 540, 430, { s: 160 })
    actor(g, 540, b.asiento, { s: 88, an: 760, vivo: 40 + min(t, 4.75) * 12, plana: calla, son: !calla, bolita: false, tiempo: mmss(95 + min(t, 4.75) ** 2 * 11), sem: 3 }, { sy: 1 + 0.035 * hab, sx: 1 - 0.012 * hab, r: (1 - calla) * 0.022 * sin(t * 3.1) + 0.035 * pr(t, 5.05, 0.4, 'sua') })
    p.publico.slice(0, 3).forEach((s, j) => V9.personaje(g, s, [190, 528, 880][j], 1510, { s: 95, yo: j === 1, visto: false, golpe: [[0.95, 1], [1.5, -1], [2.9, 1]][j], poses: [[0, 'parado'], [dor[j], 'dormido', 0.55]] }))
  })

  // ══ 18. Nadie le dio play ══
  pieza('r-audio-mudo', 'audio', {
    pal: 'escena-noche', hold: 7, que: 'Un audio apagado espera al lado de la puerta; dos pasan de largo, el tercero lo empuja sin querer y dice dos palabras', pasan: ['hola', 'qué tal', 'permiso'], a: 'quiero|*comprar', dur: '0:02',
  }, (g, t, p) => {
    const piso = 1400, tc = 4.05, on = t > tc + 0.1, u = t - tc, gol = V9.golpe(t, tc, { w: 500, lado: 1 }), s = 88, w3 = V9.wa(g, p.pasan[2], 0, 0, { s, solo: true }).w, w = 610, x = 730 + 30 * pr(t, tc, 0.26, 'out5'), xc = 425 - w3 / 2
    V9.piso(g, piso); V9.puerta(g, 800, piso, { w: 400, h: 780, bisagra: 'd', abre: 0 })
    actor(g, x, piso, { s: 104, an: w, apagado: !on, son: on && t < tc + 2.1, k: cl((u - 0.1) / 2), tiempo: on ? mmss(1 + cl(u / 2)) : p.dur, nuevo: !on, sem: 4, c: on ? undefined : '#b9c0c3' }, { r: gol.r })
    V9.personaje(g, p.pasan[2], -260, piso, { s, anda: [[tc - (xc + 260) / 330, xc]], paso: 330, golpe: [tc, 1] })
    V9.personaje(g, p.pasan[0], -300, 1700, { s: 128, yo: true, visto: false, anda: [[0.35, 1450]], paso: 800 })
    V9.personaje(g, p.pasan[1], 1450, 1700, { s: 128, anda: [[1.6, -450]], paso: 860 })
    if (t > tc + 0.45) V9.titular(g, p.a, 540, 360, { s: 200, tt: [tc + 0.45, tc + 0.95], sel: tc + 1.6 })
  })

  // ══ 19. El texto ya llegó; el audio va por la mitad ══
  pieza('r-audio-paso-lento', 'audio', {
    pal: 'escena-dm', hold: 6.8, que: 'Un texto y un audio salen juntos: el texto cruza y se va, el audio recién va por la mitad del piso', a: 'llego 10 min tarde', b: ['ehh', 'mirá', 'te cuento…'], dur: '1:48',
  }, (g, t, p) => {
    const p1 = 1010, p2 = 1600, P = g.P, tt = [1.5, 3, 4.5], i = paso(t, tt), k = cl((t - 0.45) / 6.4), n = 11, f = k * n, tr = f - floor(f), X = mix(-90, 640, (floor(f) + pr(tr, 0, 0.62, 'inout')) / n), sal = abs(sin(PI * cl(tr / 0.62))) * 12
    g.rect(-20, p1, 1120, 44, 0, P.sf); V9.piso(g, p2)
    V9.personaje(g, p.a, -420, p1, { s: 100, an: 1060, yo: true, anda: [[0.35, 1700]], paso: 700 })
    actor(g, X, p2, { yo: true, s: 108, an: 780, son: true, k: 0.02 + k * 0.4, tiempo: mmss(seg(p.dur) * (0.02 + k * 0.4)), sem: 6 }, { dy: sal, r: 0.03 * sin(PI * cl(tr / 0.62)) })
    if (t >= tt[0]) V9.titular(g, p.b[i], 570, 480, { s: 250, an: 900 })
    // la pared de donde salen los dos
    g.rect(-20, 0, 100, 1920, 0, col(P.sf, '#000000', 0.22))
  })

  // ══ 20. Se esconde atrás de la columna y se le ve la barrita ══
  pieza('r-audio-escondido', 'audio', {
    pal: 'escena-domingo', hold: 7, que: 'Preguntan y el audio salta atrás de una columna más angosta que él; mete panza, no aguanta y se va en puntas de pie', a: 'quién no contactó|a Rocío?', dur: '0:58',
  }, (g, t, p) => {
    const piso = 1240, C = 540, w = 960, z = 124, h = z * 3.1, te = 1.5, tc = 4.7, sal = 130 * sin(PI * pr(t, te, 0.42, 'lin')), f = max(0, t - tc) / 0.33, dp = pr(f - floor(f), 0, 0.72, 'inout'), x = C + 128 * (floor(f) + dp) + (t > 3.75 && t < tc ? 6 * sin(t * 72) : 0)
    // panza: 1 = apretado contra la columna; aguanta un segundo y se le escapa
    const pz = V9.tabla(t, [[2.3, 0], [2.65, 1], [3.3, 1.04], [3.4, -0.14], [3.55, 0.05], [3.7, 0]]) + (t > 2.65 && t < 3.3 ? 0.012 * sin(t * 80) : 0), sx = 1 - 0.4 * pz, sy = 1 + 0.16 * pz, cc = col(g.P.sf, '#000000', 0.16), cs = col(cc, '#000000', 0.12)
    const audio = () => { g.elip(x, piso + 6, w * sx / 2 - sal * 0.5, 15, alfa('#000000', 0.17)); g.en(x, piso - sal - (t > tc ? 22 * sin(PI * dp) : 0), { sx, sy, r: t > tc ? 0.025 * sin(PI * dp) : 0 }, () => voz(g, -w / 2, -h, { s: z, an: w, tiempo: p.dur, nuevo: true, sem: 5, cola: false })) }
    V9.piso(g, piso)
    if (t >= te + 0.21) audio()
    // la columna y la viga que sostiene
    g.rect(C - 165, 300, 330, piso - 300, 0, cc); g.rect(C + 95, 300, 70, piso - 300, 0, cs); g.rect(C - 205, piso - 62, 410, 62, 0, col(cc, '#000000', 0.2)); g.rect(C - 205, 300, 410, 62, 0, col(cc, '#000000', 0.2)); g.rect(-20, -20, 1120, 330, 0, cc); g.rect(-20, 280, 1120, 30, 0, cs)
    if (t < te + 0.21) audio()
    V9.personaje(g, p.a, -520, 1790, { s: 114, an: 940, yo: true, visto: false, anda: [[0.75, 500], [3.72, 545], [5.7, 575]], paso: 900 })
  })
}
