// 04 · Notas sobre la cabeza. La burbuja nace de dos puntitos, se cierra a dos puntitos y vuelve a abrirse: ese gesto lleva toda la familia.
{ V9.familia('nota', 'Notas sobre la cabeza', 'La burbuja corta que se deja arriba de la foto y la nota que se piensa')
  const { pieza, pr, res, mix, cl, rnd, alfa, col, TAU, caja } = V9, { sin, cos, PI, min, max, floor, abs } = Math

  // ── Ayudas de esta familia ──
  const VID = 'rgba(54,56,61,0.92)' // un punto más claro que el vidrio del kit: los puntitos se tienen que ver sobre pelo y remera negra
  const ancho = (s, z, w = 500) => max(...V9.limpia(s).split('|').map(l => V9.mide(l, { s: z, w, f: 'i', ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02 })))
  const talla = (s, an, z) => { const w = ancho(s, z); return w > an ? floor(z * an / w) : z } // achica hasta que entre en un renglón
  // estados de una nota: [[segundo, 0 nada | 1 dos puntitos | 2 abierta], …] → su reloj propio, que avanza al abrir y retrocede al cerrar
  const EST = [0, 0.26, 0.6, 0.12] // 3 = un solo puntito
  const reloj = (t, L) => { let u = 0, q0 = 0; L.forEach(([q, e], i) => { if (t < q) return; const d = min(t, L[i + 1]?.[0] ?? 1e9) - q, h = EST[e]; if (e === 2) q0 = q - u; u = u < h ? min(h, u + d) : max(h, u - d) }); return [t < L[0][0] ? -1 : u, t - q0, L.filter(q => t >= q[0]).pop()?.[1] ?? 0] }
  // globo: la nota de la app con esos estados. escribe: true = se teclea al abrirse
  const globo = (g, s, x, y, L, o = {}) => { const t = g.t; let [u, v, e] = reloj(t, L), fija = true
    if (o.escribe && e === 2) { const fin = 0.42 + V9.tecleo([s], 1e9, { vel: o.vel || 1.6, duda: o.duda ?? false }).fin; if (v < fin + 0.1) fija = false; u = v }
    g.t = u; try { return V9.nota(g, s, x, y, { an: 1e4, c: g.p.sobre ? VID : undefined, ...o, t0: 0, fija, sel: o.sel == null ? undefined : o.sel - t + u }) } finally { g.t = t } }
  // suelta: nota que puede salirse del cuadro (la del kit se queda siempre adentro)
  const suelta = (g, s, x, y, o) => g.en(x - 400, 0, {}, () => V9.nota(g, s, 400, y, o))
  // nube: la misma forma con lo que uno quiera adentro. (x, y) = la punta · u = su reloj · pt = opacidad de los puntitos
  const nube = (g, x, y, w, h, z, u, o, dib) => { const l = o.lado || 1, y1 = y - z * 1.15, x0 = o.x0 ?? cl(x + l * z * 0.2 - w * (l > 0 ? 0.28 : 0.72), 44, max(44, 1036 - w)), b = caja(x0, y1 - h, w, h), ap = pr(u, 0.26, 0.22, 'out5'), px = x + l * z * 0.3; if (u <= 0) return b
    const f = o.c || VID; if (o.pt !== 0) g.en(0, 0, { o: o.pt }, () => { g.circ(x, y - z * 0.12, z * 0.15 * pr(u, 0, 0.16), f); g.circ(x + l * z * 0.24, y - z * 0.72, z * 0.29 * pr(u, 0.13, 0.16), f) })
    if (ap > 0) g.en(px, y1, { s: mix(0.27, 1, ap) }, c => { c.translate(-px, -y1); g.rect(b.x0, b.y0, w, h, min(h / 2, z * 1.1), f); dib && dib(b) }); return b }
  const letra = (g, s, x, y, z, o = {}) => V9.titular(g, s, x, y, { s: z, w: 500, an: 1e4, ...o })

  // Los puntitos salen del auricular, suben por afuera de la cara y la nota se abre arriba de la cabeza
  pieza('r-nota-pienso', 'nota', { sobre: true, pal: 'vidrio-dm', hold: 5.4, que: 'Dos puntitos suben desde el auricular y arriba de la cabeza se abre lo que está pensando', a: 'le habrán *contestado?' }, (g, t, p) => {
    const z = talla(p.a, 780, 76), k = pr(t, 0.4, 0.75, 'sua')
    globo(g, p.a, mix(930, 868, pr(t, 0.75, 0.45, 'sua')), mix(760, 405, k), [[0.1, 1], [1.2, 2], [4.75, 1], [5.05, 0]], { s: z, lado: -1, escribe: true, vel: 1.3, sel: 3.3 })
  })

  // Misma nota, mismo lugar: se cierra a dos puntitos, duda, y se abre con la versión honesta
  pieza('r-nota-doble', 'nota', { sobre: true, pal: 'vidrio-dm', hold: 5.6, que: 'La nota dice una cosa, se cierra a dos puntitos y se vuelve a abrir con la versión honesta', a: 'todo en orden', b: 'no miré nada' }, (g, t, p) => {
    const s = t < 2.4 ? p.a : p.b, duda = t > 2.3 && t < 3.05 ? sin((t - 2.3) / 0.75 * TAU) * 9 : 0
    globo(g, s, 262, 412 + duda, [[0.15, 2], [2, 1], [3.05, 2], [5.05, 1], [5.35, 0]], { s: talla(s, 760, 80), sel: 3.75 })
  })

  // Tres caras quietas: la frase pasa de una a otra y nadie se la queda
  pieza('r-nota-tres-cabezas', 'nota', { sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'La nota nace sobre una cara, se apaga y nace sobre la siguiente: la culpa camina', nombres: ['Julián', 'Sofi', 'Fede'], notas: ['yo no lo vi', 'yo pensé que vos', 'yo estaba de *franco'] }, (g, t, p) => {
    const tt = [0.35, 1.95, 3.6, 5.95], X = [215, 540, 865]
    g.en(0, 0, { o: pr(t, 0, 0.25, 'lin') * (1 - pr(t, 6.05, 0.3, 'lin')) }, () => p.nombres.forEach((n, i) => {
      const e = pr(t, tt[i] - 0.05, 0.2) * (i < 2 ? 1 - pr(t, tt[i + 1] - 0.15, 0.2) : 1), y = 1395
      g.en(X[i], y, { s: mix(0.88, 1, e), o: mix(0.42, 1, e) }, () => V9.cara(g, n, 0, 0, 112))
      globo(g, p.notas[i], X[i], y - 108, [[tt[i], 2], [tt[i + 1] - 0.4, 1], [tt[i + 1] - 0.12, 0]], { s: talla(p.notas[i], 780, 68), lado: i === 2 ? -1 : 1, sel: i === 2 ? 4.5 : undefined })
    }))
  })

  // Se toca la nota, se vuelve cita y abajo se contesta de verdad
  pieza('r-nota-respuesta', 'nota', { sobre: true, pal: 'vidrio-dm', hold: 6.9, que: 'El dedo toca una nota, la nota se vuelve cita y debajo se escribe la respuesta', nombre: 'Bruno', a: 'busco cambiar de rutina', b: 'qué te frenó hasta ahora?' }, (g, t, p) => {
    const k = pr(t, 1.95, 0.5, 'sua'), z = talla(p.a, 720, 64), zc = min(z, 54), fin = 1 - pr(t, 6.5, 0.35, 'lin'), yc = 1172
    const cx = mix(165, 120, k), cy = mix(1400, yc, k), rc = mix(92, 55, k), A = globo(g, p.a, 165, 1400 - 86, [[0.2, 2]], { s: z, solo: true, o: 0 })
    g.en(0, 0, { o: fin }, () => {
      if (k <= 0) globo(g, p.a, 165, 1314, [[0.3, 2]], { s: z })
      else { const w = ancho(p.a, zc) + zc * 1.5, B = caja(196, yc - 55, w, 110), m = n => mix(A[n], B[n], k); g.circ(165, 1307 - 100 * k, 10 * (1 - k * 1.6), VID); g.circ(180, 1268 - 60 * k, 18 * (1 - k * 1.6), VID); g.rect(m('x0'), m('y0'), m('w'), m('h'), 60, VID); letra(g, p.a, m('x'), m('y'), mix(z, zc, k), { c: col('#ffffff', '#b9babd', k) }) }
      g.en(cx, cy, { o: pr(t, 0.1, 0.25, 'lin') }, () => V9.cara(g, p.nombre, 0, 0, rc))
      const te = 2.8 + V9.tecleo([p.b], 1e9, { vel: 1.75, duda: false }).fin + 0.7
      V9.campo(g, 540, 1400, { s: 58, an: 950, t0: 2.35, tf: te, sale: 'funde', escribe: 2.8, vel: 1.75, duda: false, pasos: [p.b], envia: te - 0.2, guia: 'Responder…' })
      V9.dm(g, p.b, 1015, 1272, { yo: true, s: talla(p.b, 840, 66), an: 950, t0: te })
    })
    V9.dedo(g, [[1.45, [620, 1330]], [1.8, [500, 1190]]], { toca: 1.85, tf: 2.05 })
  })

  // Una canción que termina: las rayitas se aplastan de a una y el título cambia por corte
  pieza('r-nota-cancion', 'nota', { sobre: true, pal: 'vidrio-dm', hold: 5.8, que: 'La nota muestra una canción; se termina, las rayitas quedan planas y el título cambia', arriba: 'sonando', a: 'tu setter escribiendo', b: 'silencio' }, (g, t, p) => {
    const corta = 3.35, [u] = reloj(t, [[0.15, 2], [5.3, 1], [5.55, 0]]), s = t < corta ? p.a : p.b, z = talla(p.a, 690, 78), w = 280 + mix(ancho(p.a, z), max(ancho(p.b, z), ancho(p.arriba, 56)), pr(t, corta, 0.24, 'out5'))
    nube(g, 868, 398, w, 196, 62, u, { lado: -1 }, b => {
      for (let i = 0; i < 5; i++) { const f = 1 - pr(t, 2.35 + i * 0.13, 0.3, 'in2'), h = 18 + 104 * f * (0.42 + 0.58 * abs(sin(t * (5.1 + i * 1.3) + i * 1.9))) * [0.62, 0.9, 1, 0.8, 0.55][i]; g.rect(b.x0 + 52 + i * 27, b.y - h / 2, 18, h, 9, f > 0.02 ? '#ffffff' : '#8f9296') }
      letra(g, p.arriba, b.x0 + 214, b.y - 44, 56, { a: 'i', w: 400, c: '#c9cace' }); letra(g, s, b.x0 + 212, b.y + 30, z, { a: 'i', w: 600 })
    })
  })

  // La nota de un lead pierde tinta con cada hora que pasa
  pieza('r-nota-caduca', 'nota', { sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'La nota de un lead pierde tinta en tres cortes de hora y quedan solo los dos puntitos', nombre: 'Caro', a: 'alguien me contesta?', horas: ['hace 1 h', 'hace 9 h', 'hace 20 h', 'hace 23 h'] }, (g, t, p) => {
    const tt = [0, 1.9, 2.95, 3.9], i = tt.filter(q => t >= q).length - 1, tinta = [1, 0.62, 0.32, 0.13][i], [u] = reloj(t, [[0.35, 2], [4.75, 1]]), z = talla(p.a, 800, 78)
    g.en(0, 0, { o: 1 - pr(t, 6, 0.35, 'lin') }, () => {
      V9.pon(g, caja(65, 1330, 700, 164), { t0: 0.1 }, () => { g.rect(65, 1330, 280 + ancho(p.horas[2], 62, 400) + ancho(p.nombre, 62, 600), 164, 82, VID); V9.cara(g, p.nombre, 147, 1412, 70); letra(g, p.nombre, 240, 1412, 62, { a: 'i', w: 600, c: '#ffffff' }); letra(g, p.horas[i], 268 + ancho(p.nombre, 62, 600), 1412, 62, { a: 'i', w: 400, c: '#b9babd' }) }, 'foco')
      nube(g, 200, 1322, ancho(p.a, z) + z * 1.3, z * 2.1, z, u, { c: `rgba(54,56,61,${mix(0.55, 0.92, tinta)})` }, b => g.en(0, 0, { o: tinta }, () => letra(g, p.a, b.x, b.y, z, { c: '#ffffff' })))
    })
  })

  // El dueño pregunta y al setter se le cambia la nota medio segundo después; la segunda vez tarda más
  pieza('r-nota-contagia', 'nota', { sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'Dos notas, la del dueño y la del setter: cuando una cambia, cambia la otra', nombres: ['Vera', 'Julián'], v: ['cómo vamos?', 'cuántas?'], j: ['bien bien', 'estoy contando'] }, (g, t, p) => {
    const b = t > 2.75 ? 1 : 0, d = t > 3.2 ? 1 : 0, lat = d && t < 4.35 ? sin((t - 3.2) * 11) * 7 : 0
    g.en(0, 0, { o: pr(t, 0, 0.25, 'lin') * (1 - pr(t, 6.2, 0.35, 'lin')) }, () => {
      ;[[p.nombres[0], 165, p.v[b], [[0.3, 2], [2.4, 1], [2.75, 2]], 1, 0], [p.nombres[1], 915, p.j[d], [[1.05, 2], [2.9, 1], [4.35, 2]], -1, lat]].forEach(([n, x, s, L, lado, dy]) => { V9.cara(g, n, x, 1404, 94); globo(g, s, x, 1314 + dy, L, { s: talla(s, 415, 62), lado }) })
    })
  })

  // Aprieta «eliminar», la nota se va achicando mientras aguanta el dedo; suelta y vuelve entera
  pieza('r-nota-borra-dedo', 'nota', { sobre: true, pal: 'vidrio-dm', hold: 6, que: 'Aprieta eliminar y la nota se achica; suelta el dedo antes de terminar y vuelve a crecer', a: 'extraño dormir', op: 'eliminar nota' }, (g, t, p) => {
    const z = talla(p.a, 780, 96), y = 1385, menu = caja(540 - 300, 1384, 600, 116), hay = t >= 1.55 && t < 3.95
    const k = t < 3.62 ? mix(1, 0.34, pr(t, 2.55, 1.05, 'in2')) : mix(0.34, 1, res(t, 3.62, 2.3, 0.55)), ap = 1 - 0.05 * pr(t, 1.2, 0.12) * (1 - pr(t, 1.5, 0.15))
    g.en(330, 1290, { s: k * ap }, c => { c.translate(-330, -1290); globo(g, p.a, 300, y - 8, [[0.15, 2], [5.55, 1], [5.8, 0]], { s: z, sel: 4.5 }) })
    if (hay) V9.pon(g, menu, { t0: 1.55, tf: 3.75, entra: 'nace', sale: 'repliega', py: 0 }, () => { g.rect(menu.x0, menu.y0, menu.w, menu.h, 40, t > 2.45 && t < 3.6 ? 'rgba(70,72,76,0.95)' : 'rgba(37,38,40,0.94)'); letra(g, p.op, menu.x0 + 56, menu.y, 62, { a: 'i', w: 400, c: '#ff6b72', an: 420 }); V9.icono(g, 'borrar', menu.x1 - 72, menu.y, 60, '#ff6b72') })
    V9.dedo(g, [[1.05, [640, 1180]], [2.4, [620, 1450]]], { toca: t < 2 ? 1.25 : t < 3.6 ? min(t, 3.6) : 3.6, tf: 3.7 })
  })

  // La fila de notas de los mensajes, llevada por el dedo: todos piden lo mismo
  pieza('r-nota-fila-mensajes', 'nota', { pal: 'azul', hold: 6.6, que: 'La fila de notas arriba de los mensajes: todas hablan de lo mismo', titulo: 'Mensajes', filas: ['Vera|busco setter', 'Leo|necesito setter', 'Bruno|alguien tiene un setter?', 'Nadia|otra vez busco setter', 'Tomás|se me fue el *setter'] }, (g, t, p) => {
    const b = caja(50, 270, 980, 1380), L = p.filas.map(s => s.split('|')), paso = 400, tot = (L.length - 1) * paso - 500, a = pr(t, 1.35, 1.15, 'out'), c = pr(t, 2.95, 1.2, 'out'), sc = tot * (0.52 * a + 0.48 * c)
    g.recorta(q => q.roundRect(b.x0, b.y0, b.w, b.h, 58), () => {
      g.rect(b.x0, b.y0, b.w, b.h, 0, '#ffffff'); letra(g, p.titulo, b.x0 + 60, 372, 92, { a: 'i', w: 700, c: '#0b1014' })
      L.forEach(([n, s], i) => { const x = 260 + i * paso - sc; if (x < -260 || x > 1340) return; suelta(g, s, x, 890, { cara: n, r: 136, s: 62, an: 262, fija: true, t0: -0.35 + i * 0.12, c: '#eff0f3', sel: i === L.length - 1 ? 4.7 : undefined, tema: 'claro' }); letra(g, n, x, 1082, 50, { w: 400, c: '#6d7479' }) })
      ;['Caro', 'Nico', 'Flor'].forEach((n, i) => { const y = 1250 + i * 178; V9.cara(g, n, b.x0 + 130, y, 70); V9.barras(g, b.x0 + 236, y - 42, 620, [[0.42, 0.8], [0.5, 0.62], [0.36, 0.9]][i], 27, '#e4e6e8') })
    })
    for (const [q, k] of [[1.35, a], [2.95, c]]) V9.dedo(g, [[q - 0.12, [840 - tot * 0.5 * k, 960]]], { toca: cl(t, q, q + 0.34), tf: q + 0.34 })
  })

  // La nota no se mueve; lo que cambia por corte es dónde está, siempre con el teléfono en la mano
  const LUG = ['gimnasio', 'cuarto', 'calle', 'cocina']
  pieza('r-nota-foto-cambia', 'nota', { pal: 'gris', hold: 6, que: 'La nota queda quieta y la foto cambia: gimnasio, cama, auto, mesa; en las cuatro está contestando', a: '5 min y bajo' }, (g, t, p) => {
    const tt = [0, 1.7, 2.9, 3.9], i = tt.filter(q => t >= q).length - 1, x = 540, y = 1150, r = 400, v = t - tt[i], piel = '#c08a66', tec = abs(sin(v * 9)) * (v % 1.1 < 0.8 ? 1 : 0.1)
    g.circ(x, y, r + 12, '#ffffff'); V9.foto(g, LUG[i], x - r, y - r, 2 * r, 2 * r, { r, luz: 0.85 })
    g.recorta(c => c.arc(x, y, r, 0, TAU), () => g.en(x + [0, -30, 24, 0][i], y + 90, { r: [-0.07, 0.1, -0.03, 0.05][i] }, () => {
      g.poli(V9.curva([[-60, 520], [-190, 250], [-168, 60], [-40, -20], [150, 40], [196, 260], [120, 520]], 10), col(piel, '#000000', 0.16))
      g.rect(-150, -300, 300, 560, 50, '#0a0c0e'); g.rect(-137, -287, 274, 534, 40, '#ffffff')
      ;[0.62, 0.8, 0.5].forEach((q, j) => g.rect(-117, -252 + j * 82, 200 * q, 58, 29, '#e4e6ea')); g.rect(-41, -6, 158, 58, 29, '#4355fd'); g.rect(-117, 76, 116, 58, 29, '#e4e6ea'); for (let j = 0; j < 3; j++) g.circ(-86 + j * 27, 105 - 7 * sin(TAU * (t * 1.5 - j * 0.13)), 8, '#8c9399')
      for (let j = 0; j < 4; j++) g.rect(-184, -60 + j * 74, 62, 60, 30, piel)
      g.en(178, 330, { r: -0.52 - 0.1 * tec }, () => { g.rect(-46, -258, 92, 330, 46, piel); g.rect(-26, -248, 52, 62, 26, col(piel, '#ffffff', 0.28)) })
    }))
    globo(g, p.a, 330, 812, [[0.15, 2]], { s: talla(p.a, 800, 122), tema: 'claro', sel: 4.75 })
  })

  // Escribe una nota larga, la app no le acepta la última letra y tiene que elegir qué sacar
  const TOPE = 60
  pieza('r-nota-escribe-vera', 'nota', { pal: 'negro', hold: 7, que: 'La nota no entra en el contador de letras; hay que sacar y lo que queda es más claro', nombre: 'Vera', a: 'necesito que alguien me conteste los mensajes mientras duermo', b: 'necesito dormir', letras: 'letras' }, (g, t, p) => {
    const A = p.a.split(' '), B = p.b.split(' '); let n = 0; while (n < B.length - 1 && A[n] === B[n]) n++
    const tg = p.a.slice(0, TOPE).split(' '), esc = V9.tecleo([p.a], t - 0.6, { vel: 3.1, duda: false }), borra = 4.45, v = borra + 0.35, fin = V9.tecleo([p.b], t - v, { vel: 1.3, duda: false })
    const pre = B.slice(0, n).join(' ') + (n ? ' ' : ''), resto = p.b.slice(pre.length), r2 = V9.tecleo([resto], t - v, { vel: 1.4, duda: false }), s = t < 3.4 ? esc.s.slice(0, TOPE) : t < borra ? tg.map((w, i) => i < n ? w : '*' + w).join(' ') : pre + r2.s
    const cae = t >= borra, z = cae ? mix(88, talla(p.b, 800, 124), pr(t, borra + 0.05, 0.45, 'sua')) : 88, q = TOPE - V9.limpia(s).length, u = t - (0.6 + esc.fin)
    const b = V9.nota(g, s || ' ', 270, 1330, { cara: p.nombre, r: 186, s: z, an: 800, fija: true, t0: 0.05, sel: t < borra ? 3.45 : undefined, tema: 'claro' })
    if (t > 0.5 && (t < 3.4 || cae) && ((t - v) % 1 < 0.55 || t < v + 0.6)) { const R = V9.renglones(s || ' ', 800, z, 500), l = R.L[R.n - 1].w + (s.endsWith(' ') ? z * 0.25 : 0); g.rect(b.x0 + (b.w + l) / 2 + 5, b.y1 - z * 1.7, 7, z * 1.22, 4, '#1d6bd9') }
    g.en(790, 1318, { s: q === 0 && u > 0 && u < 0.8 ? 1 + 0.13 * sin(u * 22) * (1 - u / 0.8) : 1 }, () => letra(g, String(q), 0, 0, 230, { w: 560, c: q === 0 ? '#ffffff' : '#8b8f94' })); letra(g, p.letras, 790, 1462, 58, { w: 400, c: '#8b8f94' })
  })

  // A oscuras: los dos puntitos suben, se paran y se apagan. A la tercera se abre y alumbra la cama
  pieza('r-nota-hora-pensar', 'nota', { pal: 'noche-dm', hold: 6.8, que: 'Cama a oscuras: los puntitos suben y se apagan dos veces; a la tercera se abre la nota', a: 'y si le|escribo ahora?' }, (g, t, p) => {
    const L = t < 1.7 ? [[0.45, 3], [1.25, 0]] : t < 3.5 ? [[1.95, 1], [3.05, 0]] : [[3.75, 1], [4.3, 2]], z = min(138, 138 * 760 / ancho(p.a, 138)), luz = V9.prende(t, 4.55) * pr(t, 4.5, 0.1), y = 1210 + 110 * (1 - pr(t, L[0][0], 0.85, 'sua'))
    V9.cuarto(g, { motivo: 'ventana', luz: 0.42, x: 800, y: 560 })
    const N = o => globo(g, p.a, 330, y, L, { s: z, tema: 'claro', sel: 5.35, ...o }), b = N({ solo: true })
    V9.resplandor(g, b, luz, { alcance: 760, fuerza: 0.42 })
    const m = (a, c) => col(a, c, luz), sube = 7 * sin(t * 1.7)
    g.rect(0, 1650, 1080, 300, 0, m('#06080a', '#0d1114')); g.rect(56, 1240, 44, 470, 14, m('#12181c', '#3a4248')); g.rect(980, 1440, 44, 270, 14, m('#12181c', '#262d32'))
    g.rect(90, 1500, 900, 140, 26, m('#161d22', '#4b555c')); g.rect(112, 1398, 330, 116, 54, m('#2a333a', '#a9b4ba'))
    g.circ(300, 1366, 78, m('#0b0e10', '#1c1613')); g.elip(326, 1384, 62, 58, m('#1d2226', '#b98a6c'))
    g.poli([...V9.curva([[372, 1520], [400, 1420 - sube * 0.5], [540, 1368 - sube], [720, 1412 - sube * 0.6], [900, 1452], [1002, 1520]], 14), [1002, 1600], [372, 1600]], m('#1f282f', '#6b7880'))
    N()
  })

  // Una nota enorme proyectada en la pared, cruzada por la persiana. Se apaga el pasillo y la frase sigue ahí
  pieza('r-nota-techo', 'nota', { pal: 'noche-dm', hold: 5.8, que: 'Una nota gigante proyectada en el cuarto: se apaga la luz del pasillo y la frase no', a: 'Caro|no *contestó' }, (g, t, p) => {
    const on = t < 3.1, z = min(190, 190 * 760 / ancho(p.a, 190)), n = p.a.split('|').length, [u] = reloj(t, [[0.5, 2]])
    V9.cuarto(g, { motivo: 'liso' }); g.rect(0, 1530, 1080, 400, 0, '#050708')
    V9.puerta(g, 800, 1530, { w: 300, h: 560, abre: 0.42, bisagra: 'd', luz: on ? '#e6c27e' : '#07090b', c: on ? '#2b2a27' : '#0f1316', marco: on ? '#15171a' : '#0c0f12' })
    if (on) V9.resplandor(g, caja(690, 1000, 120, 520), 1, { alcance: 420, c: '#e6c27e', fuerza: 0.3 })
    g.borroso(3, c => { c.save(); c.transform(1, -0.075, 0.04, 1, -40, 40); const h = n * z * 1.12 + z * 0.8, b = nube(g, 300, 330 + h + z * 0.8, max(ancho(p.a, z), 200) + z * 0.9, h, z * 0.7, u, { c: '#dfe5e6' }, q => letra(g, p.a, q.x, q.y, z, { w: 600, c: '#0a0d10', lh: 1.12, sel: 3.85, cs: { cur: '#1d6bd9', selO: 0.4 } })); if (u > 0) for (let y = b.y0 - 10 + 7 * sin(t * 0.9), i = 0; y < 330 + h + z; y += 74, i++) g.rect(0, y, 1140, 8, 0, 'rgba(10,13,16,0.5)'); c.restore() })
  })

  // Macro del campo: el teclado sigue sonando y la letra ya no entra
  pieza('r-nota-limite', 'nota', { pal: 'campo-dm-noche', hold: 6.6, que: 'La nota se queda sin letras a mitad de palabra; borra y encuentra una más corta', a: 'no llego a todos los mens', b: 'no llego', sigue: 'ajes' }, (g, t, p) => {
    let n = 0; while (n < p.b.length && p.a[n] === p.b[n]) n++
    const op = { vel: 1.55, duda: false }, T0 = 0.45, f = T0 + V9.tecleo([p.a], 1e9, op).fin, golpes = [...p.sigue].map((q, i) => [f + 0.3 + i * 0.24, q]).concat([[f + 1.35, p.sigue[0]], [f + 1.5, p.sigue[0]]]), pasos = [p.a, 2.05, '<' + (p.a.length - n)]; if (n < p.b.length) pasos.push(0.3, p.b.slice(n))
    const ap = golpes.filter(q => t >= q[0]).pop(), v = ap ? t - ap[0] : 9, tira = v < 0.16 ? 16 * sin(v / 0.16 * PI) : 0
    const r = V9.renglon(g, 905, { s: 186, guia: 'Tu nota…', escribe: T0, ...op, pasos, x: 71 - tira }), q = p.a.length - r.s.length
    letra(g, String(q), 540, 500, 420, { w: 560, c: q === 0 ? '#f7f9f9' : '#5d656b', sc: 1 })
    V9.teclado(g, 1230, { tec: v < 0.11 ? { tecla: ap[1] } : r.tec })
  })

  // Cada vez que relee la nota le suma un emoji de por favor, hasta que la frase se va por la izquierda
  pieza('r-nota-aviso-equipo', 'nota', { pal: 'campo-dm', hold: 6.6, que: 'Una nota para el equipo a la que le suma un emoji por cada relectura, hasta tapar la frase', titulo: 'nota para|el equipo', a: 'contesten los chats', emoji: '🙏', otros: ['👍', '❤️', '😂', '🔥', '👀', '😅', '🙏', '💪', '😬', '📞', '⏰', '🫠'] }, (g, t, p) => {
    const E = [0.95, 0.8, 0.6, 0.45, 0.32, 0.24, 0.2, 0.2], pasos = [p.a + ' '].concat(...E.map(q => [q, p.emoji])), r = V9.renglon(g, 800, { s: 190, escribe: 0.35, vel: 1.9, duda: false, pasos }), toques = r.hitos.filter((_, i) => i && i % 2 === 0)
    letra(g, p.titulo, 71, 420, 128, { a: 'i', w: 600, c: '#0b1014' })
    g.rect(0, 1080, 1080, 840, 0, '#eff0f3')
    const i0 = max(0, p.otros.indexOf(p.emoji)), en = i => [172 + (i % 4) * 246, 1220 + floor(i / 4) * 232], u = t - (toques.filter(q => t >= q).pop() ?? -9), [ex, ey] = en(i0)
    g.circ(ex, ey, 112, alfa('#c9ccd3', u < 0.3 ? 1 - u / 0.3 : 0)); p.otros.forEach((e, i) => { const [x, y] = en(i); g.txt(e, x, y, { s: 138, f: 'i', w: 400, ls: 0, sc: i === i0 && u < 0.25 ? 1 - 0.14 * sin(u / 0.25 * PI) : 1 }) })
    V9.dedo(g, [[toques[0] - 0.45, [ex + 180, ey + 200]], [toques[0] - 0.05, [ex + 30, ey + 40]]], { toca: toques, tf: toques[toques.length - 1] + 0.35 })
  })

  // Todos con la misma nota a la vez; se cierran y queda una abierta
  const CORO = ['Caro', 'Nico', 'Flor', 'Tomás', 'Sol', 'Bruno', 'Mili', 'Gael', 'Nadia', 'Iván', 'Romi', 'Ciro', 'Belén', 'Elías', 'Juli', 'Mateo', 'Pilar', 'Dante', 'Meli', 'Hugo', 'Inés', 'Ramiro', 'Vale', 'Simón']
  pieza('r-nota-coro', 'nota', { pal: 'azul', hold: 6, que: 'Una pared de caras abre la misma nota a la vez; se cierran todas menos una', a: 'yo sigo|*esperando' }, (g, t, p) => {
    const z = min(56, 56 * 270 / ancho(p.a, 56)), pos = k => [-55 + (k % 4) * 370 + (floor(k / 4) % 2) * 185, 330 + floor(k / 4) * 335], uno = 13, [ux, uy] = pos(uno), corte = 4.15, w = ancho(p.a, z) + z * 1.3
    V9.plano(g, [[0, null], [corte, [ux + z * 0.2 + w * 0.22, uy - 100], 900 / w]], () => CORO.forEach((n, k) => {
      const [x, y] = pos(k), e = pr(t, 0.02 + 0.3 * rnd(k, 4), 0.2), solo = k === uno, d = 0.05 * rnd(k, 7); g.en(x, y, { s: mix(0.7, 1, e), o: e * (solo ? 1 : 1 - 0.55 * pr(t, 3.1, 0.3)) }, () => { g.circ(0, 0, 88, '#ffffff'); V9.cara(g, n, 0, 0, 82) })
      g.en(x - 400, 0, {}, () => globo(g, p.a, 400, y - 80, solo ? [[1, 2]] : [[1 + d, 2], [2.85 + d * 2, 1], [3.12 + d * 2, 0]], { s: z, tema: 'claro', sel: solo ? 4.75 : undefined }))
    }))
  })

  // Las notas suben, se apelmazan contra el techo y van bajando a la frase
  pieza('r-nota-nubes', 'nota', { pal: 'gris', hold: 6.4, que: 'Pensamientos que suben, se apelmazan arriba y empujan la frase hacia el piso', a: 'todo lo que tenés|en la *cabeza', notas: ['el reel', 'contestar', 'pagar', 'caro', 'los chats', 'la llamada', 'el grupo', 'grabar', 'nico', 'el seguimiento', 'la agenda', 'el setter', 'editar', 'facturas', 'responder', 'dormir', 'el anuncio', 'revisar', 'flor'] }, (g, t, p) => {
    const z = 74, H = 144, F = 158, L = g.memo('nubes' + p.notas.join('|'), () => { const R = [[]]; let w = 0; p.notas.forEach((s, i) => { const a = ancho(s, z) + z * 1.3; if (w + a > 1090) { R.push([]); w = 0 } R[R.length - 1].push({ s, i, a }); w += a + 14 }); return R.flatMap((r, j) => { const W = r.reduce((q, e) => q + e.a + 14, -14); let x = 540 - W / 2 + (j % 2 ? 9 : -9); return r.map(e => { const o = { ...e, j, x }; x += e.a + 14; return o }) }) })
    // viajan cerradas, como dos puntitos, y se abren al llegar a su lugar: así pasan por detrás de la frase sin taparla
    const tl = i => 0.05 + 3.7 * (i / p.notas.length) ** 0.8, piso = 70 + L.reduce((a, e, k) => k && L[k - 1].j === e.j ? a : a + F * pr(t, tl(e.i) + 0.22, 0.32, 'sua'), 0)
    L.forEach(e => { const v = t - tl(e.i), k = pr(v, 0, 0.7, 'out'), y = mix(1990, 70 + e.j * F, k); if (v > 0) nube(g, e.x + e.a * 0.3, y + H + z * 1.15 * (1 - 0.6 * pr(v, 0.5, 0.25)), e.a, H, z, v < 0.55 ? 0.26 : v - 0.29, { x0: e.x, c: '#ffffff', pt: 1 - pr(v, 0.62, 0.2) }, b => letra(g, e.s, b.x, b.y, z, { c: '#0b1014' })) })
    V9.titular(g, p.a, 540, max(620, piso + 180), { s: 150, w: 600, sel: 4.95 })
  })

  // Cientos de notas que nadie abrió; se abre una y las demás se corren
  pieza('r-nota-puntitos', 'nota', { pal: 'negro', hold: 5.6, que: 'Cientos de pares de puntitos sin abrir; se abre uno y todos le hacen lugar', a: 'lo que no|te dicen' }, (g, t, p) => {
    const z = min(168, 168 * 720 / ancho(p.a, 168)), ab = 2, [u] = reloj(t, [[0, 1], [ab, 2]]), k = res(t, ab + 0.02, 1.5, 0.72), n = p.a.split('|').length, bw = (ancho(p.a, z) + z * 1.3) / 2 + 40, bh = (n * z * 1.24 + z * 2.1) / 2 + 40, X = 540, Y = 930
    for (let j = 0; j < 18; j++) for (let i = 0; i < 11; i++) { const q = j * 11 + i; let x = 540 + (i - 5 + (j % 2) * 0.5 - 0.25) * 118 + 24 * (rnd(q, 1) - 0.5), y = 60 + j * 110 + 22 * (rnd(q, 2) - 0.5); const dx = x - X, dy = y - Y, d = max(0.03, ((abs(dx) / bw) ** 3 + (abs(dy) / bh) ** 3) ** (1 / 3)); if (d < 0.09) continue
      const f = d < 3.2 ? (1 + d * (2.2 / 3.2)) / d : 1; x = X + dx * mix(1, f, k); y = Y + dy * mix(1, f, k); const e = pr(t, 0.75 * rnd(q, 3), 0.2), casi = max(0, sin(t * (1.6 + 1.4 * rnd(q, 5)) + 9 * rnd(q, 6))) ** 6, c = alfa('#ffffff', 0.42 + 0.3 * rnd(q, 8)); g.circ(x, y, 10 * e, c); g.circ(x + 17, y - 36, (20 + 5 * casi) * e, c) }
    const ch = 1 - pr(t, ab - 0.02, 0.18), zz = mix(z, 69, ch); globo(g, p.a, mix(X - bw * 0.42, X, ch), mix(Y + bh - 20, Y + 10, ch), [[0, 1], [ab, 2]], { s: zz, tema: 'claro', sel: 3.5 })
  })

  // De espaldas en un banco: cada nota habla del otro
  pieza('r-nota-dos-pensando', 'nota', { pal: 'escena-noche', hold: 6.6, que: 'Dos burbujas de espaldas en un banco: cada una piensa en la otra y ninguna escribe', lead: 'lo pienso', yo: 'dale', a: 'le|escribo?', b: 'me|escribirá?' }, (g, t, p) => {
    const piso = 1380, poses = [[0, 'sentado'], [4.55, 'flojo', 0.5]], zp = min(104, 104 * 590 / (ancho(p.lead, 104, 400) + ancho(p.yo, 104, 400))); V9.piso(g, piso); const s = V9.banco(g, 540, piso, { w: 960, h: 190 }).asiento
    const A = V9.personaje(g, p.lead, 44 + ancho(p.lead, zp, 400) / 2 + zp * 0.86, s, { s: zp, poses, app: 'ig' }), B = V9.personaje(g, p.yo, 1036 - ancho(p.yo, zp, 400) / 2 - zp * 0.86, s, { s: zp, yo: true, poses, app: 'ig' }), baja = 26 * pr(t, 4.55, 0.5, 'sua')
    const z = q => min(92, 92 * 370 / ancho(q, 92))
    globo(g, p.a, 908, B.y0 - 26 + baja, [[0.9, 1], [1.3, 2]], { s: z(p.a), tema: 'claro', lado: -1 }); globo(g, p.b, 160, A.y0 - 26 + baja, [[2.5, 1], [3, 2]], { s: z(p.b), tema: 'claro' })
  })

  // Cada paso le suma una nota encima; la columna la va agachando
  pieza('r-nota-carga', 'nota', { pal: 'escena-domingo', hold: 6.8, que: 'Una burbuja camina y cada paso le suma una nota encima, hasta que se sienta', yo: 'voy', notas: ['grabar', 'contestar', 'pagar', 'revisar'] }, (g, t, p) => {
    const piso = 1500, N = p.notas, tp = i => 0.45 + i * 1.12, fin = tp(N.length) + 0.15, z = 100, H = 186, peso = N.reduce((a, _, i) => a + pr(t, tp(i) + 0.78, 0.16), 0) / N.length, cede = pr(t, fin, 0.45, 'in2'), sy = 1 - 0.2 * peso - 0.16 * cede
    V9.piso(g, piso); const anda = N.map((_, i) => [tp(i), 230 + (i + 1) * 430 / N.length]), m = V9.personaje(g, p.yo, 230, piso, { s: 128, yo: true, anda, solo: true, sombra: false, o: 0 })
    g.elip(m.x, piso + 6, m.w * 0.55, 9, alfa('#000000', 0.18)); g.en(m.x, piso, { sx: 1 + 0.22 * (1 - sy), sy }, c => { c.translate(-m.x, -piso); V9.personaje(g, p.yo, 230, piso, { s: 128, yo: true, anda, sombra: false, poses: [[0, 'parado'], [tp(1) + 0.78, 'sentado', 0.2], [fin, 'flojo', 0.4]] }) })
    const vaiv = N.reduce((a, _, i) => { const v = t - tp(i) - 0.28; return v > 0 ? a + sin(v * 9) * Math.exp(-3.2 * v) : a }, 0) * 9 + 13 * cede, techo = m.y1 - m.h * sy + 22 * cede
    N.forEach((s, i) => { const t0 = tp(i) + 0.32, [u] = reloj(t, [[t0, 2]]), ap = pr(t, t0 + 0.46, 0.2, 'in2'), w = ancho(s, z) + z * 1.3, x = m.x + vaiv * (i + 0.6), y = techo - 8 - i * (H + 8) + z * 1.15 * ap; nube(g, x - z * 0.3, y, w, H, z, u, { x0: x - w / 2, c: '#ffffff', pt: 1 - ap }, b => letra(g, s, b.x, b.y, z, { c: '#0b1014' })) })
  })
}
