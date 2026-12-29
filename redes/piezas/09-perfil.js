// 09 · El perfil. La cuenta como carta de presentación: lo que mira un lead antes de escribir, y lo que encuentra cuando escribe.
{ V9.familia('perfil', 'El perfil', 'La cuenta como carta de presentación: lo que ve un lead antes de escribir')
  const { pieza, pr, res, mix, cl, rnd, alfa, col, TAU, caja, pon } = V9, { sin, cos, PI, min, max, floor, abs } = Math

  // ── Ayudas de esta familia ──
  const VID = 'rgba(52,54,59,0.93)', AZ = '#4a5dfc', VERDE = '#3ddc68', FOTOS = ['persona', 'cafe', 'gimnasio', 'atardecer', 'calle', 'cocina', 'escritorio', 'cuarto', 'persona']
  const ls = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, mide = (s, z, w = 400) => V9.mide(s, { s: z, w, f: 'i', ls: ls(z) })
  const letra = (g, s, x, y, z, o = {}) => g.txt(s, x, y, { s: z, w: 400, f: 'i', ls: ls(z), a: 'i', ...o })
  const talla = (s, an, z, w = 400) => min(z, floor(z * an / max(...String(s).split('|').map(l => mide(l, z, w))))) // achica hasta que el renglón más largo entre en `an`
  const punto = (g, x, y, r, borde, k = 1) => { if (k <= 0) return; g.en(x, y, { s: k }, () => { g.circ(0, 0, r * 1.38, borde); g.circ(0, 0, r, VERDE) }) } // «activo ahora»
  const boton = (g, s, b, z, on, o = {}) => { g.rect(b.x0, b.y0, b.w, b.h, z * 0.42, o.c || (on ? AZ : g.p.sobre ? VID : V9.tema(g).hond)); letra(g, s, b.x, b.y, talla(s, b.w - z * 0.6, z, 600), { a: 'c', w: 600, c: on || g.p.sobre ? '#ffffff' : V9.tema(g).tx }) }
  // ventana recortada sobre el fondo de la paleta
  const ventana = (g, x, y0, w, h, o, fn) => { const b = caja(x - w / 2, y0, w, h); pon(g, b, o, () => { g.rect(b.x0, y0, w, h, 54, o.c || '#ffffff'); g.recorta(c => c.roundRect(b.x0, y0, w, h, 54), () => fn(b)) }); return b }
  // FICHA: la página de perfil. (x, y) = esquina de arriba · w ancho. usuario · globo sin leer · nombre · bio [renglones] · enlace · cifras [ancho de cada barra muda] · bot [azul, gris] · dest [nombres] · fotos [lugares] · luz(parte) opacidad de cada parte
  const ficha = (g, x, y, w, o) => { const u = w / 960, q = V9.tema(g, { app: 'ig', tema: 'claro' }), M = 48 * u, b = { x0: x, y0: y }, L = (n, fn) => { const k = o.luz ? o.luz(n) : 1; k >= 1 ? fn() : g.en(0, 0, { o: k }, fn) }; let Y = y + 40 * u
    if (o.usuario) { const z = 62 * u, yc = Y + 44 * u, a = mide(o.usuario, z, 700); letra(g, o.usuario, x + M, yc, z, { w: 700, c: q.tx }); g.en(x + M + a + 44 * u, yc + 4, { r: PI / 2 }, () => V9.icono(g, 'sigue', 0, 0, 50 * u, q.tx, { lw: 2.6 })); b.usuario = caja(x + M, yc - 40 * u, a + 70 * u, 80 * u); b.buzon = caja(x + w - M - 84 * u, yc - 42 * u, 84 * u, 84 * u); V9.icono(g, 'avion', b.buzon.x, yc, 78 * u, q.tx, { lw: 1.9 }); if (o.globo) V9.globito(g, o.globo, b.buzon.x1 - 6 * u, yc - 32 * u, { s: 44 * u, app: 'ig', tema: 'claro' }); Y += 128 * u }
    const r = 112 * u, cx = x + M + r + 8, cy = Y + r + 12; b.foto = caja(cx - r, cy - r, 2 * r, 2 * r); L('foto', () => V9.cara(g, o.cara || o.nombre, cx, cy, r, { aro: o.aro ?? 'historia', tipo: o.tipo }))
    // cuántos son no importa: van como barra muda, para que nadie los lea como un logro
    const cifras = o.cifras || [84, 132, 84]; L('cifras', () => ['posts', 'seguidores', 'seguidos'].forEach((s, i) => { const X = cx + r + [100, 300, 526][i] * u, A = cifras[i] * u; g.rect(X - A / 2, cy - 46 * u, A, 36 * u, 18 * u, '#d3d7da'); letra(g, s, X, cy + 36 * u, 44 * u, { a: 'c', c: q.gr }) })); Y = cy + r + 62 * u
    const y0 = Y; L('bio', () => { letra(g, o.nombre, x + M, Y, 58 * u, { w: 600, c: q.tx }); (o.bio || []).forEach((s, i) => letra(g, s, x + M, Y + (i + 1) * 68 * u, talla(s, w - 2 * M, 54 * u), { c: q.tx })) }); Y += (o.bio || []).length * 68 * u; b.bio = caja(x + M, y0 - 30 * u, w - 2 * M, Y - y0 + 60 * u)
    if (o.enlace) { Y += 70 * u; V9.icono(g, 'reenviar', x + M + 26 * u, Y, 50 * u, '#1d4f9e', { lw: 2.2 }); letra(g, o.enlace, x + M + 68 * u, Y, 54 * u, { w: 600, c: '#1d4f9e' }); b.enlace = caja(x + M, Y - 36 * u, mide(o.enlace, 54 * u, 600) + 68 * u, 72 * u) }
    Y += 66 * u; const bt = o.bot || ['Seguir', 'Mensaje'], a = (w - 2 * M - 20 * u) / 2; b.bot = bt.map((s, i) => { const e = caja(x + M + i * (a + 20 * u), Y, a, 104 * u); L('bot' + i, () => boton(g, s, e, 54 * u, i === 0 && !o.sigue)); return e }); Y += 104 * u
    if (o.dest) { Y += 50 * u; const R = 78 * u, p = (w - 2 * M) / o.dest.length; b.dest = o.dest.map((s, i) => { const X = x + M + p * (i + 0.5); L('dest', () => { g.circ(X, Y + R, R + 9 * u, null, '#d5d8db', 4 * u); V9.cara(g, s, X, Y + R, R, { tipo: FOTOS[(i * 3 + 1) % 8] }); letra(g, s, X, Y + 2 * R + 46 * u, talla(s, p - 14, 44), { a: 'c', c: q.tx }) }); return caja(X - R, Y, 2 * R, 2 * R) }); Y += 2 * R + 86 * u }
    if (o.fotos) { Y += 40 * u; const e = (w - 12) / 3, h = e * 1.25; b.fotos = o.fotos.map((n, i) => { const c = caja(x + (i % 3) * (e + 6), Y + floor(i / 3) * (h + 6), e, h); L('foto' + i, () => V9.foto(g, n, c.x0, c.y0, e, h, { quien: o.cara || o.nombre, luz: 0.92 })); return c }) }
    b.fin = Y; return b }

  // El botón que importa se abre y pasa a ser el campo
  pieza('r-perfil-boton-mensaje', 'perfil', { sobre: true, pal: 'vidrio-dm', hold: 6.8, que: 'El dedo pasa de largo por «Seguir» y «Email», aprieta «Mensaje» y el botón se abre en un campo', bot: ['Seguir', 'Email', 'Mensaje'], a: 'hola, te sigo hace un año' }, (g, t, p) => {
    const y = 1290, h = 144, an = 303, B = p.bot.map((_, i) => caja(65 + i * (an + 20), y - h / 2, an, h)), k = pr(t, 2.25, 0.42, 'sua'), esc = 2.75, env = esc + V9.tecleo([p.a], 1e9, { vel: 1.7 }).fin + 0.45
    if (t < env + 0.2) pon(g, caja(65, y - h / 2, 950, h), { t0: 0.1, tf: env + 0.02 }, () => {
      if (k < 1) p.bot.forEach((s, i) => { const b = B[i]; if (i < 2) return g.en(0, 0, { o: 1 - pr(k, 0, 0.45, 'lin') }, () => boton(g, s, b, 64, i === 0)); const x0 = mix(b.x0, 65, k), ap = t > 2.1 ? 0.96 : 1; g.en(b.x, y, { s: mix(ap, 1, k) }, c => { c.translate(-b.x, -y); g.rect(x0, y - h / 2, b.x1 - x0, h, mix(27, h / 2, k), VID); letra(g, s, b.x, y, talla(s, an - 38, 64, 600), { a: 'c', w: 600, c: '#ffffff', o: 1 - pr(k, 0, 0.4, 'lin') }) }) })
      if (k > 0.55) g.en(0, 0, { o: pr(k, 0.55, 0.45, 'lin') }, () => { if (k >= 1) g.rect(65, y - h / 2, 950, h, h / 2, VID); V9.campo(g, 540, y, { s: 60, an: 950, escribe: esc, vel: 1.7, pasos: [p.a], envia: env, tema: 'vidrio', c: VID }) })
    }, 'foco')
    V9.dm(g, p.a, 540, y, { a: 'c', v: 'c', yo: true, s: talla(p.a, 830, 76), an: 1000, t0: env + 0.2, tf: 6.4 })
    V9.dedo(g, [[0.7, B[0]], [1.25, B[1]], [1.9, B[2]]], { toca: 2.1, tf: 2.3 })
  })

  // Cada renglón que se borra deja más grande al que queda
  pieza('r-perfil-bio-corta', 'perfil', { sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'La bio en cuatro renglones se borra desde el último: queda uno solo, y es el que dice a qué se dedica', a: 'ayudo a entrenar|en casa', b: ['mentor', 'speaker', 'viajero'] }, (g, t, p) => {
    const todo = [V9.limpia(p.a).replace('|', ' '), ...p.b], n = todo.length, T0 = 1.5, paso = 0.95, Y = 1295
    const q = cl(floor((t - T0) / paso) + (t >= T0 ? 1 : 0), 0, n - 1), u = t - T0 - (q - 1) * paso, borra = q > 0 ? cl(u / 0.42) : 0, hechos = q > 0 && borra >= 1 ? q : max(0, q - 1), vivos = n - hechos
    pon(g, caja(65, 1090, 950, 410), { t0: 0.1, tf: 6.2 }, () => {
      g.rect(65, 1090, 950, 410, 60, VID)
      if (vivos === 1) return V9.titular(g, p.a, 540, Y, { s: 150, w: 500, an: 850, lh: 1.1 })
      const z = talla(todo[0], 830, [0, 0, 84, 80, 72][min(4, vivos)], 500), lh = [0, 0, 1.5, 1.42, 1.24][min(4, vivos)] * z
      for (let i = 0; i < vivos; i++) { const corta = i === vivos - 1 && hechos === q - 1 && q > 0, s = corta ? todo[i].slice(0, Math.ceil(todo[i].length * (1 - borra))) : todo[i], y = Y + (i - (vivos - 1) / 2) * lh; letra(g, s, 125, y, z, { c: '#ffffff', w: i ? 400 : 500 }); if (i === vivos - 1 && (corta || (t * 1.9) % 1 < 0.6)) g.rect(125 + mide(s, z, 400) + 8, y - z * 0.6, 7, z * 1.2, 3, '#6aa8ff') }
    }, 'foco')
  })

  // El nombre no se mueve; la cara cambia por corte
  pieza('r-perfil-dos-caras', 'perfil', { sobre: true, pal: 'vidrio-dm', hold: 6, que: 'La foto cambia por corte y el nombre no: el que contesta es otro', nombre: 'Vera', a: 'soy Vera, contame', caras: ['Julián', 'Sofi', 'Fede'] }, (g, t, p) => {
    const tt = [1.9, 2.75, 3.45, 4.05], i = tt.filter(q => t >= q).length, x = 240, y = 1290, r = 165, u = i ? t - tt[i - 1] : 9
    pon(g, caja(65, 1110, 950, 360), { t0: 0.1, tf: 5.6 }, () => {
      g.rect(x + 20, 1110, 1015 - x - 20, 360, 60, VID); g.circ(x, y, r + 16, '#2b2d31')
      g.en(x, y, { s: mix(1.05, 1, pr(u, 0, 0.16)) }, () => V9.cara(g, i === 0 ? p.nombre : p.caras[i - 1] || 'x', 0, 0, r, { tipo: i > p.caras.length ? 'gris' : undefined, tema: 'oscuro' }))
      letra(g, p.nombre, 455, 1202, talla(p.nombre, 520, 124, 600), { w: 600, c: '#ffffff' })
      if (t > 0.75) V9.dm(g, p.a, 450, 1292, { s: max(50, talla(p.a, 430, 60)), an: 550, t0: 0.75, entra: 'funde', c: '#5a5d64' })
    }, 'foco')
  })

  // Siguió y nadie le dijo nada: abajo queda, en gris, lo que se le podía escribir
  pieza('r-perfil-sigue-tilde', 'perfil', { sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'Pasa de «Seguir» a «Siguiendo»; los días corren y la barra para escribirle queda sin tocar', a: 'Seguir', b: 'Siguiendo', dias: ['recién', 'hace 3 días', 'hace 3 semanas'], guia: 'bienvenida, qué te trajo?' }, (g, t, p) => {
    const si = t >= 1.15, i = t < 2.9 ? 0 : t < 4 ? 1 : 2, ap = 1 - 0.04 * pr(t, 1.02, 0.1) * (1 - pr(t, 1.2, 0.2)), k = pr(t, 1.25, 0.35, 'sua')
    pon(g, caja(65, 1110, 950, 150), { t0: 0.1, tf: 6.2 }, () => g.en(540, 1190, { s: ap }, () => {
      g.rect(-475, -80, 950, 160, 48, si ? VID : AZ); const z = 80, w = mide(p.b, z, 600), x = si ? mix(-w / 2, -430, k) : 0
      si ? letra(g, p.b, x, 0, z, { w: 600, c: '#ffffff' }) : letra(g, p.a, 0, 0, z, { a: 'c', w: 600, c: '#ffffff' })
      if (si && k > 0.6) letra(g, p.dias[i], 430, 2, talla(p.dias[i], 820 - w, 58), { a: 'd', c: '#c3c5c8', o: pr(k, 0.6, 0.4, 'lin') })
    }), 'foco')
    pon(g, caja(65, 1330, 950, 140), { t0: 1.75, tf: 6.24 }, () => { g.rect(65, 1330, 950, 140, 70, VID); const z = talla(p.guia, 740, 60); if ((t - 1.75) % 1 < 0.6) g.rect(118, 1363, 6, 74, 3, '#6aa8ff'); letra(g, p.guia, 138, 1400, z, { c: '#a4a7ac' }); g.en(938, 1400, { o: 0.45 }, () => { g.rect(-52, -46, 104, 92, 46, AZ); V9.icono(g, 'avion', 0, 0, 52, '#ffffff') }) }, 'foco')
    V9.dedo(g, [[0.75, [700, 1270]], [1.05, [620, 1200]]], { toca: 1.12, tf: 1.4 })
  })

  // La foto chiquita se mantiene apretada y crece: en grande se ve el punto verde
  pieza('r-perfil-foto-agranda', 'perfil', { sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Mantiene apretada la foto y crece en el pecho: se ve que está activo, y que hace seis horas que le escribiste', nombre: 'Nico', a: 'activo ahora', b: 'hace 6 h que|le escribiste' }, (g, t, p) => {
    const k = pr(t, 1.15, 0.5, 'sua'), b0 = caja(65, 1212, 200 + mide(p.nombre, 76, 600) + 60, 156), b1 = caja(65, 1090, 950, 410), m = n => mix(b0[n], b1[n], k), x = mix(150, 280, k), y = mix(1290, 1295, k), r = mix(60, 172, k)
    pon(g, b1, { t0: 0.1, tf: 5.8 }, () => {
      g.rect(m('x0'), m('y0'), m('w'), m('h'), mix(78, 60, k), VID); g.en(x, y, { s: 1 - 0.07 * pr(t, 0.75, 0.3) * (1 - k) }, () => V9.cara(g, p.nombre, 0, 0, r)); punto(g, x + r * 0.72, y + r * 0.72, mix(13, 32, k), '#34363b', 1 + 0.18 * sin(max(0, t - 1.7) * 5.2) * pr(t, 1.7, 0.2) * (1 - pr(t, 2.9, 0.3)))
      letra(g, p.nombre, mix(236, 505, k), mix(1290, 1190, k), mix(76, 92, k), { w: 600, c: '#ffffff' })
      if (k >= 0.9) { if (t < 2.95) letra(g, p.a, 505, 1335, talla(p.a, 465, 74), { c: VERDE, o: pr(t, 1.62, 0.16, 'lin') }); else p.b.split('|').forEach((s, i) => letra(g, s, 505, 1306 + i * 88, talla(p.b, 465, 74), { c: '#ffffff', o: pr(t, 2.95, 0.12, 'lin') })) }
    }, 'foco')
    V9.dedo(g, [[0.6, [150, 1290]]], { toca: [0.75, 0.95, 1.15], tf: 1.3 })
  })

  // El montoncito de caritas de «lo siguen» se baraja: la de adelante cuenta qué hizo antes de seguirlo y se va atrás de todo
  pieza('r-perfil-seguido-por', 'perfil', { sobre: true, pal: 'vidrio-dm', hold: 7, que: 'Las tres caritas de «lo siguen» se barajan como cartas: a la que queda adelante se le lee qué hizo antes', nombres: ['Bruno', 'Lucía', 'Tomás'], b: ['lo siguen|Bruno y 2 más', 'Bruno preguntó|y se fue', 'Lucía escribió|un domingo', 'Tomás comentó|y nadie lo vio'] }, (g, t, p) => {
    // paso 0 = lo que muestra la app; del 1 en adelante, uno por cara. Las caras corren un lugar en el 2 y en el 3
    const tt = [0, 1.6, 3.05, 4.5], i = tt.filter(q => t >= q).length - 1, gira = pr(t, tt[2], 0.42, 'sua') + pr(t, tt[3], 0.42, 'sua'), L = [[222, 1290, 126], [318, 1290, 100], [394, 1290, 78]], z = Math.min(...p.b.map(s => talla(s, 455, 92, 600)))
    pon(g, caja(65, 1105, 950, 370), { t0: 0.1, tf: 6.55 }, () => {
      g.rect(65, 1105, 950, 370, 70, VID)
      const C = p.nombres.map((n, j) => { const v = ((j - gira) % 3 + 3) % 3, vuelta = v > 2 ? v - 2 : 0, a = floor(v) % 3, m = q => vuelta ? mix(L[2][q], L[0][q], vuelta) : mix(L[a][q], L[min(2, a + 1)][q], v - a); return { n, v, x: m(0) - 40 * sin(PI * vuelta), y: m(1) + 0.0001 + 58 * sin(PI * vuelta), r: m(2), luz: vuelta ? vuelta ** 3 : max(0, 1 - v), z: vuelta > 0.5 ? -1 : v } })
      C.sort((a, b) => b.z - a.z).forEach(c => { g.circ(c.x, c.y, c.r + 9, '#34363b'); V9.cara(g, c.n, c.x, c.y, c.r); const o = i ? 0.62 * (1 - c.luz) : 0; if (o > 0.01) g.circ(c.x, c.y, c.r + 1, alfa('#34363b', o)) })
      const u = i ? pr(t, tt[i], 0.24, 'sua') : 1, renglones = (s, dy) => s.split('|').forEach((l, j) => letra(g, l, 505, 1290 + (j - 0.5) * z * 1.22 + dy, z, { w: j ? 400 : 600, c: '#ffffff' }))
      g.recorta(c => c.rect(490, 1130, 520, 320), () => { if (u < 1) renglones(p.b[i - 1], -330 * u); renglones(p.b[i], 330 * (1 - u)) })
    }, 'foco')
  })

  // El perfil dice una cosa y el chat, que estaba debajo, sigue contestando con el tono de antes
  pieza('r-perfil-edita', 'perfil', { pal: 'azul', hold: 7, que: 'Se arma el perfil nuevo, toca «Listo» y abajo el chat sigue contestando como siempre', nombre: 'Vera', bio: 'cercana y directa', lead: 'hola vera! vi tu reel', a: 'Buenas tardes, estimada', tit: ['Editar perfil', 'Listo', 'Nombre', 'Presentación'] }, (g, t, p) => {
    const q = V9.tema(g), listo = 4.3
    ventana(g, 540, 210, 960, 1500, {}, b => {
      V9.cara(g, 'Lucía', 170, 350, 66); letra(g, 'Lucía', 262, 350, 66, { w: 600, c: q.tx }); g.rect(60, 452, 960, 3, 0, q.ln)
      const c = V9.dm(g, p.lead, 105, 860, { s: 78, an: 820 }); V9.dm(g, p.a, 975, c.y1 + 44, { yo: true, s: 78, an: 820, t0: listo + 0.95 })
      g.rect(105, 1530, 870, 124, 62, q.campo); letra(g, 'Mensaje…', 160, 1592, 56, { c: q.ph })
      if (t < listo + 0.7) { const d = 1560 * pr(t, listo + 0.12, 0.5, 'in2'); g.en(0, d, {}, () => {
        g.rect(60, 210, 960, 1560, 54, '#ffffff'); letra(g, p.tit[0], 105, 320, 66, { w: 700, c: q.tx }); letra(g, p.tit[1], 975, 320, 66, { a: 'd', w: 600, c: t >= listo - 0.02 ? '#a9b6ff' : AZ }); g.rect(60, 400, 960, 3, 0, q.ln)
        const cb = t >= 0.9; g.en(540, 650, { s: cb ? mix(1.06, 1, pr(t, 0.9, 0.2)) : 1 }, () => V9.cara(g, p.nombre, 0, 0, 180, { tipo: cb ? undefined : 'gris', tema: 'claro' }))
        const n = V9.tecleo([p.nombre], t - 1.4, { vel: 1.3 }), s = V9.tecleo([p.bio], t - 2.2, { vel: 1.5, duda: false })
        ;[[p.tit[2], n.s, 960, t > 1.2 && t < 2.1], [p.tit[3], s.s, 1240, t >= 2.1]].forEach(([l, v, y, on]) => { letra(g, l, 120, y, 54, { c: q.gr }); const z = talla(l === p.tit[3] ? p.bio : p.nombre, 800, 96, 500); letra(g, v, 120, y + 98, z, { w: 500, c: q.tx }); if (on) g.rect(128 + mide(v, z, 500), y + 42, 8, 112, 4, q.cur); g.rect(120, y + 176, 840, 3, 0, on ? q.cur : q.ln) })
      }) }
    })
    V9.dedo(g, [[3.75, [820, 640]], [4.2, [900, 322]]], { toca: listo, tf: listo + 0.25 })
  })

  // Ocho segundos de atención: solo se enciende lo que el dedo está mirando
  pieza('r-perfil-visita', 'perfil', { pal: 'negro', hold: 7, que: 'El recorrido de un lead: solo se ve lo que mira, llega a «Mensaje» en ocho segundos y del otro lado no hay nadie', nombre: 'Leo', bio: ['entrená en casa', 'sin máquinas'], unidad: 'segundos', a: 'listo, *le *escribo', m: 'hola! tenés lugar?' }, (g, t, p) => {
    const R = [['foto', 0.35], ['bio', 0.95], ['foto0', 1.65], ['foto1', 2], ['foto2', 2.35], ['dest', 2.9], ['bot1', 3.55]], toca = 4.05, va = R.filter(q => t >= q[1]).length - 1, chat = toca + 0.2
    if (t < chat) { const n = cl(floor((t - 0.2) / (toca - 0.2) * 8) + 1, 1, 8); letra(g, String(n), 110, 330, 230, { w: 560, c: g.P.tx }); letra(g, n > 1 ? p.unidad : p.unidad.replace(/s$/, ''), 134 + mide(String(n), 230, 560), 362, 104, { w: 500, c: g.P.mu }) }
    else V9.titular(g, p.a, 540, 330, { s: 130, sel: 5.75 })
    let f; ventana(g, 540, 500, 950, 1290, {}, b => {
      if (t < chat) f = ficha(g, b.x0, b.y0, 950, { nombre: p.nombre, bio: p.bio, dest: ['quién soy', 'dudas', 'horarios', 'equipo'], fotos: FOTOS.slice(0, 3), luz: n => { const i = R.findIndex(q => q[0] === n); if (i < 0) return 0.16; const e = pr(t, R[i][1] - 0.06, 0.14), s = R[i + 1] && i < va ? pr(t, R[i + 1][1] + 0.1, 0.35) : 0; return mix(0.16, 1, e) - 0.62 * s } })
      else { const q = V9.tema(g); V9.cara(g, p.nombre, 180, 620, 62); letra(g, p.nombre, 268, 620, 66, { w: 600, c: q.tx }); g.rect(b.x0, 716, 950, 3, 0, q.ln); V9.dm(g, p.m, 970, 1200, { yo: true, s: 84, an: 860, t0: chat + 0.55 }); g.rect(110, 1500, 860, 124, 62, q.campo); letra(g, 'Mensaje…', 166, 1562, 56, { c: q.ph }) }
    })
    if (f) { const d = { foto: f.foto, bio: [560, f.bio.y], foto0: f.fotos[0], foto1: f.fotos[1], foto2: f.fotos[2], dest: [700, f.dest[0].y], bot1: f.bot[1] }; V9.dedo(g, R.map(([n, q]) => [q + 0.05, d[n]]), { toca, r: 60 }) }
  })

  // Cambia la cuenta, la foto, la bio y la grilla. El globito rojo, no
  pieza('r-perfil-cambia-cuenta', 'perfil', { pal: 'gris', hold: 7, que: 'Pasa de una cuenta a la otra: cambia todo el perfil menos los mensajes sin contestar', cuentas: ['la mía', 'la del negocio'], nombres: ['Vera', 'Estudio'], bio: ['entreno, mate y perro', 'lo que hago por trabajo'], sin: '3', a: 'lo *mismo' }, (g, t, p) => {
    const abre = 1.35, elige = 2.75, fin = 4.75, i = t >= elige + 0.15 ? 1 : 0, q = V9.tema(g), W = 960, tp = [undefined, 'atardecer']
    if (t >= fin) { [0, 1].forEach(j => { const x = [290, 790][j]; V9.cara(g, p.nombres[j], x, 760, 190, { tipo: tp[j] }); V9.globito(g, p.sin, x + 140, 620, { s: 92 }) }); return V9.titular(g, p.a, 540, 1220, { s: 220, sel: fin + 0.75 }) }
    let f, F = []; ventana(g, 540, 220, W, 1480, {}, b => {
      f = ficha(g, b.x0, b.y0, W, { usuario: p.cuentas[i], globo: p.sin, nombre: p.nombres[i], bio: [p.bio[i]], tipo: tp[i], aro: i ? 'visto' : 'historia', cifras: i ? [58, 96, 58] : [84, 132, 84],bot: ['Editar perfil', 'Compartir'], sigue: true, fotos: i ? ['escritorio', 'calle', 'escritorio', 'cafe', 'calle', 'cuarto'] : ['persona', 'cocina', 'gimnasio', 'atardecer', 'persona', 'cafe'] })
      const k = pr(t, abre, 0.4, 'out5') * (1 - pr(t, elige + 0.15, 0.28, 'in2')); if (k > 0) { g.rect(b.x0, b.y0, W, 1480, 0, alfa('#000000', 0.42 * k)); const y0 = mix(b.y1, b.y1 - 560, k); g.rect(b.x0, y0, W, 700, 54, '#ffffff'); g.rect(490, y0 + 26, 100, 10, 5, '#cfd3d6'); F = p.cuentas.map((s, j) => { const y = y0 + 180 + j * 210, on = t >= elige ? j === 1 : j === 0; V9.cara(g, p.nombres[j], 190, y, 80, { tipo: tp[j] }); letra(g, s, 306, y, talla(s, 480, 78, 600), { w: 600, c: q.tx }); g.circ(930, y, 34, on ? AZ : null, on ? AZ : '#cfd3d6', 5); if (on) V9.icono(g, 'tilde', 930, y, 44, '#ffffff', { lw: 3 }); return [560, b.y1 - 560 + 180 + j * 210] }) }
    })
    V9.dedo(g, [[0.8, [430, 420]], [1.15, f.usuario], [2.55, [600, 1590]], [4.1, f.buzon]], { toca: [abre - 0.05, elige, 4.5] })
  })

  // Nueve fotos, nueve palabras: la última no carga
  pieza('r-perfil-grilla-dia', 'perfil', { pal: 'negro', hold: 6.8, que: 'La grilla se carga de a filas y cada foto trae una palabra; leídas de corrido arman la frase y la última no carga', a: ['la', 'marca', 'la', 'hiciste', 'vos,', 'y', 'el chat', 'lo hace'] }, (g, t, p) => {
    const e = 344, h = 430, X0 = 18, Y0 = 330, at = i => 0.45 + floor(i / 3) * 1.35 + (i % 3) * 0.26, z = min(...p.a.map(s => talla(s, 290, 100, 600)))
    V9.icono(g, 'imagen', X0 + e / 2, 232, 84, '#ffffff', { lw: 2 }); V9.icono(g, 'play', 540, 232, 80, '#6b6f74', { lw: 2 }); V9.icono(g, 'personas', 1080 - X0 - e / 2, 232, 84, '#6b6f74', { lw: 2 }); g.rect(X0, 296, e, 6, 3, '#ffffff')
    for (let i = 0; i < 9; i++) { const x = X0 + (i % 3) * (e + 6), y = Y0 + floor(i / 3) * (h + 6), s = p.a[i], u = t - at(i); g.rect(x, y, e, h, 0, '#1d1f22')
      if (s != null && u >= 0) { V9.foto(g, FOTOS[(i * 5 + 2) % 8], x, y, e, h, { quien: 'Vera', luz: 0.55, o: pr(u, 0, 0.12, 'lin') }); letra(g, s, x + e / 2, y + h / 2, z, { a: 'c', w: 600, c: '#ffffff' }) }
      else if (t > at(floor(i / 3) * 3) - 0.35) { const a = floor(t * 12) / 12 * TAU; for (let j = 0; j < 12; j++) { const w = j / 12 * TAU + a; g.linea([[x + e / 2 + 26 * cos(w), y + h / 2 + 26 * sin(w)], [x + e / 2 + 50 * cos(w), y + h / 2 + 50 * sin(w)]], alfa('#ffffff', 0.12 + 0.7 * j / 12), 8) } } }
  })

  // La que sube al lugar libre es la que nadie fijaría
  const PIN = 'M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'
  // escritorio desde arriba con el teléfono boca abajo: la pantalla late contra la madera cada vez que entra algo
  const bocaAbajo = (g, b, t, r = 0) => g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, r), () => g.en(b.x, b.y, { s: max(b.w / 344, b.h / 430) }, () => {
    g.rect(-190, -240, 380, 480, 0, '#5d4634'); for (let i = 0; i < 6; i++) g.rect(-190, -205 + i * 78, 380, 3, 0, '#523d2d'); g.circ(-112, -128, 46, '#e9e4da'); g.circ(-112, -128, 34, '#3a2317'); g.rect(74, -150, 14, 190, 5, '#d9b13b')
    const f = (t % 1.7) / 1.7, k = f < 0.3 ? sin(f / 0.3 * PI) : 0, d = k > 0 ? sin(t * 95) * 1.6 : 0; g.en(8 + d, 62, { r: -0.2 }, () => { V9.resplandor(g, caja(-58, -118, 116, 236), k, { alcance: 74, fuerza: 1, c: '#cfe0ff' }); g.rect(-58, -118, 116, 236, 22, '#17191c'); g.rect(-46, -106, 46, 46, 14, '#25282c'); g.circ(-33, -93, 9, '#0a0b0c'); g.circ(-14, -74, 9, '#0a0b0c') })
  }))
  pieza('r-perfil-fijadas', 'perfil', { pal: 'crema', hold: 7, que: 'Suelta una de las tres publicaciones fijadas y la que sube a su lugar es un escritorio con el teléfono boca abajo', a: ['quién|soy', 'cómo|trabajo', 'qué|incluye'], op: 'dejar de fijar', b: 'qué hago cuando|*no *contesto' }, (g, t, p) => {
    const e = 330, h = 412, X = i => 39 + (i % 3) * (e + 6), Y = i => 610 + floor(i / 3) * (h + 6), saca = 2.6, sube = 2.95, abre = 4.35, k = pr(t, sube, 0.55, 'sua'), G = pr(t, abre, 0.6, 'inout'), ap = pr(t, 1.45, 0.2)
    const pin = (x, y, o = 1) => g.en(x + e - 48, y + 48, { s: 2.1, o }, c => { c.translate(-12, -12); g.path(PIN, '#ffffff', '#ffffff', 1.5) })
    const F = ['cafe', 'gimnasio', 'atardecer', null, 'cocina', 'calle']
    g.en(0, 0, { o: 1 - G }, () => {
      V9.cara(g, 'Leo', 150, 430, 88, { aro: 'historia', app: 'ig' }); letra(g, 'Leo', 282, 430, 92, { w: 600, c: g.P.tx })
      F.forEach((f, i) => { if (!f) return; const x = X(i), y = Y(i), q = i === 2 ? 1 - 0.05 * ap : 1, s = i === 2 ? q * (1 - pr(t, saca, 0.3, 'in2')) : 1; if (s <= 0) return g.rect(x, y, e, h, 0, '#e4ded2'); if (i === 2 && s < 0.9) g.rect(x, y, e, h, 0, '#e4ded2')
        g.en(x + e / 2, y + h / 2, { s }, () => { V9.foto(g, f, -e / 2, -h / 2, e, h, { luz: i < 3 ? 0.62 : 0.9 }); if (i < 3) { const z = Math.min(...p.a.map(q => talla(q, 280, 78, 600))); p.a[i].split('|').forEach((s, j, A) => letra(g, s, 0, (j - (A.length - 1) / 2) * z * 1.12, z, { a: 'c', w: 600, c: '#ffffff' })); pin(-e / 2, -h / 2) } }) })
      if (t >= 1.45 && t < saca + 0.12) { const m = caja(1041 - 560, Y(3) + 24, 560, 128); g.en(m.x1, m.y0, { s: mix(0.6, 1, ap), o: ap }, c => { c.translate(-m.x1, -m.y0); g.rect(m.x0 - 3, m.y0 - 3, m.w + 6, m.h + 6, 39, 'rgba(0,0,0,0.10)'); g.rect(m.x0, m.y0, m.w, m.h, 36, t >= saca ? '#dcdde1' : '#ffffff'); letra(g, p.op, m.x0 + 44, m.y, talla(p.op, 400, 62), { c: '#0b1014' }); g.en(m.x1 - 66, m.y, { s: 2.3 }, c => { c.translate(-12, -12); g.path(PIN, null, '#0b1014', 1.8) }) }) }
    })
    const x = mix(X(3), X(2), k), y = mix(Y(3), Y(2), k) - 60 * sin(PI * k), b = caja(mix(x, 60, G), mix(y, 560, G), mix(e, 960, G), mix(h, 1160, G)); bocaAbajo(g, b, max(0, t - 2.4), 54 * G); if (k >= 1 && G < 0.3) pin(x, y, 1 - G / 0.3)
    V9.titular(g, p.b, 540, 390, { s: 128, t0: abre + 0.5, modo: 'foco', sel: abre + 1.35 })
    V9.dedo(g, [[1.1, [900, 800]], [2.35, [720, 1115]]], { toca: [1.4, saca - 0.05], tf: saca + 0.2 })
  })

  // Siete enlaces para elegir; se vuelve al único botón que se entiende
  pieza('r-perfil-enlaces', 'perfil', { pal: 'negro', hold: 7, que: 'El enlace de la bio se despliega en siete; el dedo duda, cierra y aprieta «Mensaje»', nombre: 'Leo', bio: 'entrená en casa', enlace: 'mi web y 6 más', enlaces: ['web', 'ebook', 'curso', 'otro curso', 'el podcast', 'la clase gratis', 'curso (nuevo)'], a: 'te escribo|y listo' }, (g, t, p) => {
    const abre = 1.0, cierra = 4.0, toca = 4.85, k = pr(t, abre, 0.4, 'out5') * (1 - pr(t, cierra, 0.3, 'in2')), G = pr(t, toca + 0.05, 0.42, 'sua'), q = V9.tema(g), H = 150, n = p.enlaces.length, y1 = 1690; let f
    ventana(g, 540, 230, 960, 1460, {}, b => {
      f = ficha(g, b.x0, b.y0, 960, { nombre: p.nombre, bio: [p.bio], enlace: p.enlace, fotos: ['gimnasio', 'persona', 'cocina', 'calle', 'cafe', 'atardecer'] })
      if (k > 0) { g.rect(b.x0, b.y0, 960, 1460, 0, alfa('#000000', 0.42 * k)); const alt = n * H + 110, y0 = mix(y1, y1 - alt, k); g.rect(b.x0, y0, 960, alt + 60, 54, '#ffffff'); g.rect(490, y0 + 26, 100, 10, 5, '#cfd3d6')
        const D = [[1.55, 1], [2.1, 4], [2.6, 2], [3.05, 6], [3.45, 3]], j = D.reduce((a, [q, i]) => t >= q ? i : a, -1); p.enlaces.forEach((s, i) => { const y = y0 + 74 + H * (i + 0.5) + 120 * (1 - pr(t, abre + 0.08 + i * 0.05, 0.35)); if (i === j && t < cierra - 0.1) g.rect(b.x0 + 24, y - H / 2 + 6, 912, H - 12, 30, '#eceef1'); V9.icono(g, 'reenviar', 142, y, 58, q.gr); letra(g, s, 212, y, talla(s, 700, 74), { w: 500, c: q.tx }) }) }
    })
    const m = f.bot[1]; if (G > 0) { const b = caja(mix(m.x0, 60, G), mix(m.y0, 230, G), mix(m.w, 960, G), mix(m.h, 1460, G)); g.rect(b.x0, b.y0, b.w, b.h, mix(24, 54, G), col('#eff0f2', '#4355fd', pr(G, 0, 0.35, 'lin'))); V9.titular(g, p.a, 540, 960, { s: 200, an: 860, t0: toca + 0.4, modo: 'foco', c: '#ffffff' }) }
    const L = i => [430, y1 - n * H - 36 + H * (i + 0.5)]; V9.dedo(g, [[0.6, f.enlace], [1.55, L(1)], [2.1, L(4)], [2.6, L(2)], [3.05, L(6)], [3.45, L(3)], [3.9, [560, 330]], [4.65, m]], { toca: [abre - 0.05, cierra - 0.02, toca], tf: toca + 0.2 })
  })

  // Fila de destacadas en macro: la última está vacía y el nombre cuesta
  pieza('r-perfil-destacadas-orden', 'perfil', { pal: 'mediodia-dm', hold: 7, que: 'El dedo corre las destacadas de lado; al final hay una vacía con el nombre a medio escribir', a: ['quién soy', 'cómo trabajo', 'qué incluye'], b: ['dudas que ', 'nunca conté'] }, (g, t, p) => {
    const P = 800, R = 300, y = 840, tt = [1.0, 1.95, 2.85], d = V9.valor(t, [[0, 0], ...tt.map((q, i) => [q, (i + 1) * P])], 0.6, 'sua'), n = p.a.length
    ;[...p.a, null].forEach((s, i) => { const x = 540 + i * P - d; if (x < -R - 60 || x > 1080 + R + 60) return
      const cerca = 1 - pr(abs(x - 540), 180, 330, 'lin') // el nombre se lee solo con la tapa en el centro
      g.circ(x, y, R + 26, null, s ? '#c9cdd1' : '#dadde0', 9); if (s) { V9.cara(g, s, x, y, R, { tipo: ['persona', 'escritorio', 'cafe'][i % 3] }); return letra(g, s, x, 1300, talla(s, 740, 124, 600), { a: 'c', w: 600, c: g.P.tx, o: cerca }) }
      g.circ(x, y, R, '#e7e9ec'); V9.icono(g, 'mas', x, y, 170, '#a9afb5', { lw: 1.5 })
      const k = V9.tecleo([p.b[0], 0.75, p.b[1]], t - 3.55, { vel: 1.4, duda: false }), z = min(...p.b.map(s => talla(s.trim(), 900, 132, 600))), L = p.b.map((_, j) => j ? k.s.slice(p.b[0].length) : k.s.slice(0, p.b[0].length)), j = L[1] ? 1 : 0
      L.forEach((s, m) => { const X = x - mide(p.b[m].trim(), z, 600) / 2, Y = 1300 + m * z * 1.14; letra(g, s, X, Y, z, { w: 600, c: g.P.tx }); if (m === j && cerca === 1 && (k.u < 0.5 || (k.u * 1.7) % 1 < 0.6)) g.rect(X + mide(s.trimEnd(), z, 600) + 10, Y - z * 0.6, 9, z * 1.2, 4, '#1d6bd9') }) })
    const mano = tt.findIndex(q => t >= q - 0.2 && t < q + 0.55); if (mano >= 0) { const q = tt[mano]; V9.dedo(g, [[q - 0.06, [850, 980]]], { toca: q + 0.05, tf: q + 0.4, r: 64 }) || 0 }
  })

  // El dedo va siempre al corazón. El avión de al lado tiene un 1 desde el principio
  pieza('r-perfil-seguidores', 'perfil', { pal: 'azul', hold: 7.4, que: 'Toca el corazón cada vez que alguien lo empieza a seguir; el avión, con un mensaje sin abrir, se pone viejo al lado', siguen: ['Tomás', 'Sofi', 'Bruno', 'Lucía', 'Gael', 'Mili'], a: 'empezó a seguirte', dias: ['hace 5 h', 'hace 2 días', 'hace 3 semanas'], sin: '1', nombre: 'Nico', m: 'hola, una duda' }, (g, t, p) => {
    const q = V9.tema(g, { tema: 'claro' }), nace = [0.35, 1.95, 3.35], toca = [1.25, 2.75, 4.05], fin = 5.0, X = [300, 780], Y = 500, i = toca.filter(v => t >= v).length, d = p.dias[max(0, min(2, i - 1))], ya = t >= fin
    // los dos botones de arriba, en macro: uno se toca, el otro no
    const ap = toca.reduce((a, v) => a + sin(PI * cl((t - v + 0.06) / 0.24)), 0)
    g.en(X[0], Y, { s: 1 - 0.09 * ap, o: ya ? 0.3 : 1 }, () => V9.icono(g, 'corazon', 0, 0, 330, '#ffffff', { lw: 1.7, lleno: ap > 0.3 })); V9.icono(g, 'avion', X[1], Y, 310, '#ffffff', { lw: 1.7 })
    if (!ya) nace.forEach((v, j) => { if (t < toca[j] + 0.08) V9.globito(g, [3, 1, 2][j], X[0] + 132, Y - 118, { s: 92, app: 'ig', t0: v }) })
    g.en(X[1] + 146, Y - 118, { s: ya ? 1 + 0.16 * sin(PI * cl((t - fin - 0.05) / 0.3)) : 1 }, () => V9.globito(g, p.sin, 0, 0, { s: 92, app: 'ig' }))
    if (i) letra(g, d, X[1], 760, talla(p.dias[2], 430, 72), { a: 'c', w: 500, c: ya ? '#ffffff' : g.P.mu })
    // la actividad: cada toque empuja a los nuevos desde arriba, y abajo de todo no hay ningún mensaje
    const F = 218, y0 = 930, H = F * 3 + 40, llegan = [[0, 1, 2], [3], [4, 5]], b = caja(60, y0, 960, H)
    if (!ya) pon(g, b, { t0: toca[0] + 0.05, entra: 'sube' }, () => { g.rect(60, y0, 960, H, 64, '#ffffff'); g.recorta(c => c.roundRect(60, y0, 960, H, 64), () => {
      const corre = llegan.map((L, j) => L.length * (j ? pr(t, toca[j] + 0.08, 0.48, 'sua') : 1)), orden = llegan.flatMap((L, j) => L.map((n, m) => ({ n, y: corre.slice(j).reduce((a, v) => a + v, 0) - 1 - m })))
      orden.forEach(({ n, y }) => { const yy = y0 + 20 + F * (y + 0.5); if (yy < y0 - F || yy > y0 + H + F) return; V9.cara(g, p.siguen[n], 170, yy, 72); letra(g, p.siguen[n], 282, yy - 42, 70, { w: 600, c: q.tx }); letra(g, p.a, 282, yy + 40, talla(p.a, 690, 66), { c: q.gr }) }) }) })
    if (ya) { g.rect(60, y0, 960, 400, 64, '#ffffff'); V9.cara(g, p.nombre, 210, y0 + 200, 104); letra(g, p.nombre, 356, y0 + 142, 78, { w: 600, c: q.tx }); letra(g, p.m, 356, y0 + 252, talla(p.m, 620, 96, 500), { w: 500, c: q.tx }) }
    V9.dedo(g, toca.flatMap((v, j) => [[v - 0.45, [X[0] + 210, Y + 330]], [v - 0.05, [X[0] + 20, Y + 40]]]), { toca, tf: toca[2] + 0.35, r: 66 })
  })

  // El que dudaba escribe justo cuando se apaga el punto verde
  pieza('r-perfil-activa', 'perfil', { pal: 'noche-dm', hold: 7, que: 'Un punto verde es lo único prendido; alguien duda, el punto se apaga y recién ahí llega el mensaje', nombre: 'Vera', a: 'activa ahora', b: 'activa hace 1 min', m: 'justo te iba|a escribir' }, (g, t, p) => {
    const off = 3.55, lleg = 4.9, on = t < off ? 1 : 0, luz = V9.prende(t, lleg), x = 540, y = 620, r = 230, d = caja(x + r * 0.7 - 40, y + r * 0.7 - 40, 80, 80)
    V9.cuarto(g, { motivo: 'ventana', luz: 0.12 + 0.3 * luz, y: 900 }); if (on) V9.resplandor(g, d, 0.85 + 0.15 * sin(t * 2.4), { alcance: 620, fuerza: 0.42, c: VERDE })
    g.circ(x, y, r + 10, '#05080a'); g.en(0, 0, { o: mix(on ? 0.34 : 0.13, 0.7, luz) }, () => V9.cara(g, p.nombre, x, y, r)); if (on) punto(g, d.x, d.y, 46, '#0a0d10')
    const duda = t < 2.35 ? 1.35 : 2.75; if (t >= 1.35 && t < off - 0.25 && !(t > 2.35 && t < 2.75)) V9.puntos(g, 540 - 144, 1130, { s: 93, t0: duda, entra: 'funde', c: '#8d959b' })
    if (t < lleg) letra(g, on ? p.a : p.b, 540, 990, talla(p.b, 900, 96), { a: 'c', w: 500, c: on ? VERDE : g.P.mu })
    const o = { s: 122, a: 'c', an: 1000, tema: 'claro', t0: lleg, entra: 'corte' }, b = V9.dm(g, p.m, 540, 1080, { ...o, solo: true }); if (luz) V9.resplandor(g, b, luz, { alcance: 760, fuerza: 0.42 }); V9.dm(g, p.m, 540, 1080, o)
  })

  // Ruleta de rubros: frena en los que suenan bien y se queda en el que es
  pieza('r-perfil-bio-macro', 'perfil', { pal: 'campo-dm', hold: 7, que: 'La rueda de categorías pasa bajo el dedo, se frena en varias y se queda en lo que de verdad hace todo el día', tit: 'categoría', a: ['Arte', 'Coach', 'Educación', 'Fitness', 'Autor', 'Motivación'], b: 'Atención|al cliente' }, (g, t, p) => {
    const It = [...p.a, p.b], n = It.length, PA = 235, pos = i => i * PA + (i === n - 1 ? 85 : i > n - 1 ? 170 : 0), y0 = 940, z = min(170, ...It.map(s => talla(s, 900, 170, 500)))
    const fin = 3.35, d = t < fin ? V9.valor(t, [[0, pos(1)], [0.75, pos(3)], [2.0, pos(2)]], 0.75, 'sua') : mix(pos(2), pos(n - 1), pr(t, fin, 1.5, 'out')), q = pr(t, fin + 1.2, 0.3)
    letra(g, p.tit, 540, 320, 104, { a: 'c', w: 500, c: g.P.mu }); const m = mix(125, 205, q); g.rect(60, y0 - m, 960, 2 * m, 48, '#eef0f3')
    It.forEach((s, i) => { const a = (pos(i) - d) / 520; if (abs(a) > 1.3) return; const Y = y0 + 520 * sin(a), k = cos(a), e = cl(1 - abs(pos(i) - d) / PA); g.en(540, Y, { sx: mix(0.8, 1, k), sy: max(0.05, k), o: mix(0.1, 1, k ** 2) }, () => s.split('|').forEach((l, j, A) => letra(g, l, 0, (j - (A.length - 1) / 2) * z * 1.06, z, { a: 'c', w: 500, c: col('#a3a9ae', '#0b1014', e) }))) })
    const D = [[0.75, -1], [2.0, 1], [fin, -1]].filter(q => t >= q[0] - 0.15 && t < q[0] + 0.5)[0]; if (D) { const k = pr(t, D[0], 0.42, 'sua'), o = pr(t, D[0] - 0.15, 0.12) * (1 - pr(t, D[0] + 0.35, 0.14)); g.circ(800, y0 + (D[1] < 0 ? 330 - 560 * k : -200 + 380 * k), 60, `rgba(120,124,130,${0.46 * o})`, `rgba(255,255,255,${0.7 * o})`, 4) }
  })

  // El nombre que quería, ocupado. El que queda libre es el sincero
  pieza('r-perfil-usuario-ocupado', 'perfil', { pal: 'campo-dm-noche', hold: 7, que: 'Prueba nombres de usuario y la app los rechaza; el que queda libre es el más sincero', tit: 'nombre de usuario', a: 'setter', b: ['.pro', '.ya', '.cuando.puedo'], no: 'no está disponible', si: 'está disponible' }, (g, t, p) => {
    const L = [], H = []; p.b.forEach((s, i) => { if (i) L.push('<', 0.05); H.push(L.length); L.push(s, 1.15) }); const k = V9.tecleo(L, t - 0.5, { vel: 1.15, duda: false }), q = V9.tema(g), z1 = talla(p.a, 960, 250, 600), z = min(230, ...p.b.map(s => talla(s, 930, 230, 600)))
    const h = H.map(i => k.hitos[i] + 0.5 + 0.3), i = h.findIndex((v, j) => t >= v && (j === h.length - 1 || t < v + 0.86)), ok = i === h.length - 1
    letra(g, p.tit, 72, 300, 74, { c: g.P.mu }); letra(g, p.a, 66, 500, z1, { w: 600, c: g.P.tx }); const zv = V9.limpia(k.s).length > 5 ? z : 230, w = mide(k.s, zv, 600); letra(g, k.s, 66, 735, zv, { w: 600, c: i >= 0 && !ok ? '#767e85' : g.P.tx }); if (k.u < 0.5 || (k.u * 1.7) % 1 < 0.6) g.rect(78 + w, 735 - 112, 11, 224, 5, q.cur)
    g.rect(72, 890, 936, 4, 2, i < 0 ? '#3a4046' : ok ? VERDE : '#e5484d'); if (i >= 0) { const c = ok ? VERDE : '#f2656a'; V9.icono(g, ok ? 'tilde' : 'cruz', 108, 1000, 82, c, { lw: 2.6 }); letra(g, ok ? p.si : p.no, 174, 1000, 84, { w: 500, c }) }
    V9.teclado(g, 1230, { tec: k })
  })

  // La misma cara en todas partes, cada vez con otro nombre abajo
  pieza('r-perfil-caras-equipo', 'perfil', { pal: 'gris', hold: 6.6, que: 'La misma foto repetida con un nombre distinto en cada copia; se caen todas menos la original', nombre: 'Vera', a: '¿con quién|estoy *hablando?', equipo: ['Julián', 'Sofi', 'Fede', 'Mili', 'Bruno', 'el nuevo', 'Tomás', 'otro nuevo'] }, (g, t, p) => {
    V9.cara(g, p.nombre, 540, 760, 190); V9.titular(g, p.a, 540, 1110, { s: 150, t0: 0.35, sel: 5.1 })
    V9.monton(g, { t0: 0.85, n: 46, dur: 2.2, prop: 0.82, alto: [230, 330], hueco: { x: 540, y: 930, w: 1120, h: 640 }, aire: 20, giro: 9, cae: 4.05, vari: p.equipo.length, dib: (g, i, w, h) => { g.rect(-w / 2, -h / 2, w, h, h * 0.13, '#ffffff'); V9.cara(g, p.nombre, 0, -h * 0.12, h * 0.31); letra(g, p.equipo[i % p.equipo.length], 0, h * 0.355, talla(p.equipo[i % p.equipo.length], w * 0.88, h * 0.17, 600), { a: 'c', w: 600, c: '#0b1014' }) } })
  })

  // Un cartel con la cara del dueño y, atrás, alguien que empezó hoy
  pieza('r-perfil-disfraz', 'perfil', { pal: 'escena-dm', hold: 6.8, que: 'El lead le habla al cartel con la foto del dueño; el cartel se cae y atrás había una persona nueva', dueno: 'Leo', a: 'hola Leo!', b: 'perdón,|soy nuevo' }, (g, t, p) => {
    const piso = 1440, cae = 3.5, k = pr(t, cae, 0.42, 'in2'), x = 775, w = 480, h = 650, vib = t > cae - 0.5 && t < cae ? sin((t - cae) * 46) * 0.012 : 0
    V9.plano(g, [[0, [x, 1110], 1.75], [1.5, null]], () => {
      V9.piso(g, piso); V9.puerta(g, x, piso, { w: 540, h: 960, abre: 0 })
      if (t >= cae) V9.personaje(g, p.b, x, piso, { yo: true, s: talla(p.b, 300, 70), an: 460, poses: [[0, 'flojo'], [cae + 0.75, 'parado', 0.3]] })
      V9.personaje(g, p.a, -300, piso, { s: talla(p.a, 330, 80), t0: 1.5, anda: [[1.5, 282], [cae + 0.5, 262]], paso: 640, golpe: [cae + 0.4, -1] })
      // parado contra la burbuja; se viene de frente y queda en el piso, boca abajo: lo que se ve es el cartón de atrás
      const th = k * PI / 2, e = cos(th) - 0.27 * sin(th), y1 = piso + 40, an = w / 2 * (1 + 0.2 * sin(th)), y2 = y1 - h * e
      if (e < 0) { g.poli([[x - w / 2, y1 + 8], [x + w / 2, y1 + 8], [x + an + 8, y2 + 12], [x - an - 8, y2 + 12]], alfa('#000000', 0.14)); g.poli([[x - w / 2, y1], [x + w / 2, y1], [x + an, y2], [x - an, y2]], '#c0a57c', '#b0956c', 6) }
      else { g.elip(x, piso + 44, w * 0.52, 16, alfa('#000000', 0.13)); g.en(x, y1, { sy: max(0.02, e), sx: 1 + 0.12 * sin(th), r: vib }, () => { g.rect(-w / 2, -h, w, h, 26, '#ffffff'); g.rect(-w / 2, -h, w, h, 26, null, alfa('#000000', 0.12), 4); V9.cara(g, p.dueno, 0, -h + 250, 176, { aro: 'historia' }); letra(g, p.dueno, 0, -112, talla(p.dueno, 380, 124, 600), { a: 'c', w: 600, c: '#121416' }) }) }
    })
  })

  // Linda por fuera. Adentro, un teléfono en el piso
  pieza('r-perfil-vidriera-casa', 'perfil', { pal: 'escena-noche', hold: 7, que: 'Una casa con todas las luces prendidas; alguien abre la puerta y adentro no hay nada, solo un teléfono sonando', dueno: 'Leo', cartel: 'escribime', a: 'qué linda cuenta', b: 'hay alguien?' }, (g, t, p) => {
    const corte = 4.35, piso = 1440, luz = '#e6c27e'
    V9.tomas(g, [[0, t => {
      V9.piso(g, piso); g.poli([[250, 640], [650, 330], [1050, 640]], '#0d1512'); g.rect(290, 636, 720, piso - 636, 0, '#31473e')
      g.circ(650, 540, 86, '#0d1512'); V9.cara(g, p.dueno, 650, 540, 66, { aro: 'historia', app: 'ig' })
      ;[0, 1, 2].forEach(i => { const x = 340 + i * 216; g.rect(x - 8, 712, 204, 204, 6, '#0d1512'); V9.foto(g, ['cocina', 'cafe', 'atardecer'][i], x, 720, 188, 188, {}); g.rect(x, 720, 188, 188, 0, alfa(luz, 0.3)); g.rect(x + 90, 720, 8, 188, 0, '#0d1512') })
      V9.puerta(g, 840, piso, { w: 230, h: 400, abre: pr(t, 3.3, 0.55, 'sua') }); g.rect(340, 962, 330, 96, 16, '#0d1512'); letra(g, p.cartel, 505, 1008, talla(p.cartel, 290, 62), { a: 'c', w: 500, c: luz })
      V9.personaje(g, p.a, -330, piso + 150, { s: talla(p.a, 460, 70), anda: [[0.25, 325]], paso: 760, poses: [[0, 'parado'], [1.5, 'estirado', 0.3], [2.1, 'parado', 0.3]] })
      V9.personaje(g, p.b, 1400, piso + 60, { s: talla(p.b, 360, 70), yo: false, t0: 1.7, anda: [[1.7, 830]], paso: 620, golpe: [2.95, 1] })
    }], [corte, t => {
      g.fondo('#182420'); V9.piso(g, 1290, { c: '#0f1714' }); V9.puerta(g, 225, 1290, { w: 330, h: 760, abre: 1, luz: '#0a0f0d' }); g.linea([[620, 0], [620, 330]], '#0b110f', 7); g.circ(620, 356, 28, '#33433c')
      const s = (t + 0.35) % 1.5, son = s < 0.85 ? 1 : 0, d = son ? sin(t * 88) * 5 : 0, b = caja(640, 1370, 300, 150); V9.resplandor(g, b, 0.35 + 0.65 * son, { alcance: 560, fuerza: 0.5 })
      g.en(790 + d, 1450, { r: d * 0.002, s: 1.2 }, () => { g.poli([[-130, -62], [170, -62], [130, 74], [-190, 74]], '#050706', '#050706', 16); g.poli([[-122, -52], [156, -52], [119, 62], [-174, 62]], son ? '#f4f7f5' : '#8fa39a'); g.en(-6, 4, { sy: 0.72 }, () => { g.circ(0, 0, 50, '#34c759'); V9.icono(g, 'tel', 0, 0, 56, '#ffffff', { lleno: true }) }) })
      V9.personaje(g, p.b, 230, 1310, { s: 92, an: 700, anda: [[0.45, 440]], paso: 420, poses: [[0, 'parado'], [1.5, 'flojo', 0.6]] })
    }]])
  })
}
