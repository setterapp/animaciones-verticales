// Familia 18: dos charlas, dos relojes o dos personas a ritmos distintos en el mismo cuadro. Conversaciones inventadas.
{ const { pieza, pr, res, mix, cl, rnd, alfa, col, TAU, caja } = V9, { sin, cos, min, max, floor, ceil, abs, PI } = Math
  V9.familia('ritmo', 'El chat a dos velocidades', 'Dos charlas, dos relojes o dos personas a ritmos distintos en el mismo cuadro')

  // ── lo que comparten las piezas de este archivo ──
  const VID = 'rgba(37,38,40,0.88)'
  const est = (z, w = 600, m) => ({ s: z, w, f: 'i', ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, ...m })
  const tx = (g, s, x, y, z, w, c, a = 'c', o = 1) => g.txt(s, x, y, est(z, w, { c, a, o }))
  const cabe = (s, z, an, w = 600) => z * min(1, an / max(...String(s).split('|').map(l => V9.mide(l, est(z, w)))))
  // en qué paso de la lista de segundos está t
  const paso = (t, L) => { let i = 0; while (i + 1 < L.length && t >= L[i + 1]) i++; return i }
  // contador con cifras de ancho fijo: no tiembla mientras corre
  const reloj = (g, s, x, y, z, c, w = 500) => { const e = V9.mide('0', { s: z, w, f: 'i', ls: 0 }) * 0.94, an = q => q === ':' ? e * 0.5 : e, W = [...s].reduce((a, q) => a + an(q), 0); let X = x - W / 2; for (const q of s) { g.txt(q, X + an(q) / 2, y - (q === ':' ? z * 0.045 : 0), { s: z, w, f: 'i', ls: 0, c }); X += an(q) } return W }
  const hms = s => { s = floor(s); const h = floor(s / 3600), m = floor(s / 60) % 60, d = v => String(v).padStart(2, '0'); return (h ? h + ':' + d(m) : m) + ':' + d(s % 60) }

  // ══ VIDRIO ══

  // Salen juntas. Abajo la charla corre dos renglones a la vez; arriba lo único que se mueve es el reloj.
  pieza('r-ritmo-mismo-hola', 'ritmo', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'Dos mensajes iguales arrancan juntos: el de abajo recibe respuesta y sigue, al de arriba solo le cambia la hora',
    lead: 'hola, info', hora: '18:05', horas: ['18:05', '18:50', '20:15', '21:40'], m: ['>hola! para vos?', '<sí, para mí', '>te sirve el jueves?'],
  }, (g, t, p) => {
    const s = 64, tf = 6.35, h = V9.wa(g, p.lead, 0, 0, { s, hora: p.hora, solo: true }).h, y0 = 1078, y1 = y0 + h + 34, L = ['<' + p.lead, ...p.m], tt = [0.2, 1.05, 2.35, 3.75], th = [0, 1.7, 3.1, 4.6], i = paso(t, th), k = i ? pr(t, th[i], 0.22) : 1
    V9.wa(g, p.lead, 65, y0, { s, hora: p.hora, t0: 0.2, entra: 'foco', tf })
    V9.pon(g, caja(705, y0, 310, h), { t0: 0.2, tf }, () => { g.rect(705, y0, 310, h, h * 0.42, VID); g.recorta(c => c.rect(705, y0, 310, h), () => { if (k < 1) reloj(g, p.horas[i - 1], 860, y0 + h / 2 - h * k, 94, '#ffffff'); reloj(g, p.horas[i], 860, y0 + h / 2 + h * (1 - k), 94, '#ffffff') }) }, 'foco')
    // carril de abajo: se ven dos; al llegar otra, la más vieja se apaga donde está
    const corre = tt.slice(2).reduce((a, q) => a + pr(t, q, 0.3, 'inout'), 0)
    L.forEach((m, i) => { const q = i - corre, yo = m[0] === '>', o = 1 - cl(-q * 2.2); if (o > 0) V9.wa(g, m.slice(1), yo ? 1015 : 65, y1 + max(q, q * 0.25) * (h + 12), { s, yo, o, visto: yo ? 3 : undefined, hora: i ? undefined : p.hora, t0: tt[i], entra: i ? 'suave' : 'foco', tf }) })
  })

  // El separador de fecha de cada charla. A la izquierda sigue siendo hoy.
  pieza('r-ritmo-tres-minutos', 'ritmo', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Dos charlas con su fecha arriba: en una sigue siendo hoy, en la otra el mensaje se va haciendo viejo sin respuesta',
    fechas: ['hoy', 'ayer', 'lunes', '12 de mayo'], lead: 'hola, info', yo: 'contame!',
  }, (g, t, p) => {
    const tt = [0, 1.9, 3.0, 4.05], i = paso(t, tt), z = 92, h = 146, tf = 5.95, yp = 1160, viejo = [1, 0.74, 0.54, 0.36], an = s => V9.mide(s, est(cabe(s, z, 380), 600)) + 84
    const ficha = (x, L, i, k) => { const w = mix(an(L[max(0, i - 1)]), an(L[i]), k); V9.pon(g, caja(x - w / 2, yp - h / 2, w, h), { t0: 0.15, tf }, () => { g.rect(x - w / 2, yp - h / 2, w, h, 52, VID); g.recorta(c => c.roundRect(x - w / 2, yp - h / 2, w, h, 52), () => { if (k < 1) tx(g, L[i - 1], x, yp - h * k, cabe(L[i - 1], z, 380), 600, '#ffffff'); tx(g, L[i], x, yp + h * (1 - k), cabe(L[i], z, 380), 600, '#ffffff') }) }, 'foco') }
    const s = cabe(p.lead, 66, 330, 400), o = { s, an: 460, tf }
    ficha(297, p.fechas, 0, 1); ficha(783, p.fechas, i, i ? pr(t, tt[i], 0.22) : 1)
    // con cada fecha que pasa, el mensaje sin contestar se apaga un poco más
    V9.wa(g, p.lead, 65, 1248, { ...o, t0: 0.4, entra: 'foco' }); V9.wa(g, p.lead, 551, 1248, { ...o, t0: 0.4, entra: 'foco', o: i ? mix(viejo[i - 1], viejo[i], pr(t, tt[i], 0.22)) : 1 })
    V9.wa(g, p.yo, 529, 1248 + s * 2.16, { ...o, yo: true, visto: [1.4, 1.6, 2.4], t0: 1.15, entra: 'suave' })
  })

  // Dos encabezados. El que la persona nombra baja al pecho; el otro sube y se achica.
  pieza('r-ritmo-dos-encabezados', 'ritmo', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Un encabezado que escribe arriba de la cabeza y otro que se fue hace rato en el pecho; cambian de lugar',
    a: 'Vera', ea: 'escribiendo…', b: 'Leo', eb: 'últ. vez a las 14:10',
  }, (g, t, p) => {
    const tc = 3.0, k = pr(t, tc, 0.46, 'io5'), v = sin(PI * k)
    const barra = (n, e, q, lado) => { const S = mix(0.86, 1.04, q); V9.pon(g, caja(80, mix(236, 1290, q) - 90, 920, 180), { t0: lado > 0 ? 0.55 : 0.2, tf: 5.95 }, () => g.borroso(16 * v, () => g.en(540 + lado * 60 * v, mix(238, 1290, q), { s: S * (1 - 0.14 * v) }, () => { g.rect(-460, -88, 920, 176, 88, VID); V9.cabecera(g, n, 0, { s: 66, x: -434, fondo: false, atras: false, estados: e }) })), 'foco') }
    barra(p.b, [[0, p.eb]], 1 - k, 1)
    barra(p.a, [[0, 'en línea'], [0.75, p.ea], [2.3, 'en línea'], [2.75, p.ea]], k, -1)
  })

  // Todavía escribe la pregunta y ya le contestaron. Relee y borra lo que sobraba.
  pieza('r-ritmo-respuesta-en-frio', 'ritmo', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Alguien escribe su pregunta y la respuesta le entra antes de terminarla; frena, relee y borra el final',
    a: 'hola, cuánto', fin: ' cues', yo: 'hola! decime para qué|lo querés y te cuento', nombre: 'Vera',
  }, (g, t, p) => {
    const tf = 6.15, pasos = [p.a, p.fin, 1.35, '<' + ([...p.a].length + [...p.fin].length - 6), 0.9, 'es para mí'], c = V9.campo(g, 540, 1440, { s: 58, an: 974, escribe: 0.55, pasos, duda: false, t0: 0.15, tf })
    V9.wa(g, p.yo, 65, 1340, { v: 'b', s: cabe(p.yo, 78, 860, 400), an: 950, t0: c.hitos[0] + 0.05, entra: 'suave', tf })
  })

  // Entraron a la misma hora. Uno se clava al segundo; el otro sigue corriendo hasta que la pieza se va.
  pieza('r-ritmo-corre-los-dos', 'ritmo', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Debajo de la misma pregunta, dos contadores: uno se clava enseguida y el otro no para', lead: 'hola, info', hora: '10:00', a: 'contestado', b: 'sin contestar',
  }, (g, t, p) => {
    const t1 = 0.95, u = max(0, t - t1), tf = 6.6, ya = u >= 2, w = 465, h = 262, y = 1240
    V9.wa(g, p.lead, 540, 1068, { a: 'c', s: 72, hora: p.hora, t0: 0.2, entra: 'foco', tf })
    const carta = (x, s, pie, on) => V9.pon(g, caja(x, y, w, h), { t0: 0.45, tf }, () => { g.rect(x, y, w, h, 58, on ? 'rgba(26,72,53,0.94)' : VID); reloj(g, s, x + w / 2, y + 100, 116, '#ffffff'); if (pie) tx(g, pie, x + w / 2, y + 202, cabe(pie, 56, w - 70, 500), 500, on ? '#a9cdbc' : '#c9cbcd') }, 'foco')
    carta(65, hms(min(2, u)), ya && p.a, ya)
    // el que nadie atiende: los primeros segundos van a la par, después se dispara
    carta(550, hms(u < 2 ? u : 2 + (u - 2) + 170 * (u - 2) ** 2.9), u > 2.9 && p.b)
  })

  // El segundo negocio entra cuando el lead ya cerró con el primero. Lo barre para arriba sin abrirlo.
  pieza('r-ritmo-llega-segundo', 'ritmo', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'Un lead ya dijo que sí a uno cuando le llega el saludo del otro; lo saca de la pantalla sin abrirlo',
    a: 'te sirve el martes?', yo: 'dale, el martes', nombre: 'Leo', b: 'hola! en qué te ayudo?', hora: 'ahora',
  }, (g, t, p) => {
    const s = 82, tf = 6.4, b = V9.wa(g, p.a, 65, 1120, { s: cabe(p.a, s, 850, 400), an: 950, t0: 0.2, entra: 'foco', tf })
    V9.wa(g, p.yo, 1015, b.y1 + 26, { yo: true, s: cabe(p.yo, s, 760, 400), an: 950, visto: [1.45, 1.7, 2.3], t0: 1.35, entra: 'suave', tf })
    const te = 4.9, x = pr(t, te - 0.24, 0.48, 'inout')
    if (x < 1) g.en(0, -420 * x, {}, () => V9.aviso(g, 540, 232, { s: 56, an: 940, nombre: p.nombre, texto: p.b, hora: p.hora, t0: 2.95, entra: 'aviso' }))
    V9.dedo(g, [[te - 0.5, [560, 262]], [te + 0.24, [572, -60]]], { toca: te - 0.24, tf: te + 0.1 })
  })

  // Contesta citando el mensaje. Las dos horas salen de sus burbujas y se quedan solas.
  pieza('r-ritmo-tardanza-cita', 'ritmo', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'La respuesta cita el mensaje original; las dos horas se despegan, crecen y quedan solas', lead: 'hola, info', ha: '9:12', nombre: 'Caro', yo: 'hola! acá estoy', hb: '15:47',
  }, (g, t, p) => {
    const s = 64, tc = 3.1, k = pr(t, tc, 0.5, 'io5'), a = { s, hora: k > 0 ? undefined : p.ha }, y1 = 1085
    const A = V9.wa(g, p.lead, 65, y1, { ...a, hora: p.ha, solo: true }), o = { yo: true, s, an: 940, cita: p.nombre + '|' + p.lead, visto: 2 }, B = V9.wa(g, p.yo, 1015, A.y1 + 22, { ...o, hora: p.hb, solo: true })
    if (k < 1) g.en(0, 0, { o: 1 - pr(t, tc, 0.26, 'lin') }, () => { V9.wa(g, p.lead, 65, y1, { ...a, hora: p.ha, t0: 0.2, entra: 'foco' }); V9.wa(g, p.yo, 1015, A.y1 + 22, { ...o, hora: p.hb, t0: 1.4, entra: 'suave' }) })
    if (t < tc) return
    V9.pon(g, caja(65, 1090, 950, 400), { tf: 6.1 }, () => [[p.ha, A, 300, 1290], [p.hb, B, 760, 1290]].forEach(([h, b, X, Y], i) => {
      const z = mix(47, 168, k), w = mix(190, i ? 500 : 400, k), hh = mix(70, 250, k), x = mix(b.hora ? b.hora.x : b.x1 - 120, i ? 765 : 275, k), y = mix(b.hora ? b.hora.y : b.y1 - 60, Y, k)
      g.rect(x - w / 2, y - hh / 2, w, hh, hh * 0.34, i ? alfa('#1a4835', 0.94 * k) : `rgba(37,38,40,${0.9 * k})`); reloj(g, h, x, y, z, '#ffffff')
    }))
  })

  // ══ MESA DE LUZ ══

  // El cielo que se ve por una ventana. k: 0 día, 1 atardecer, 2 noche
  const W1 = 950, H1 = 540, CIELO = [['#8fb9d6', '#e4eef2', '#7f97a3', '#92a9b3'], ['#57607f', '#e8a468', '#3a3b4c', '#4a4757'], ['#060c14', '#16242f', '#04080c', '#0a1219']]
  const cielo = (g, i) => g.sprite('ritmo-cielo' + i, W1, H1, c => { const [a, b, e, e2] = CIELO[i], q = c.createLinearGradient(0, 0, 0, H1); q.addColorStop(0, a); q.addColorStop(1, b); g.rect(0, 0, W1, H1, 0, q); for (let j = 0; j < 11; j++) { const x = j * 92 - 20, h = 70 + 150 * rnd(j, 8), w = 80 + 46 * rnd(j, 9); g.rect(x, H1 - h, w, h, 0, j % 2 ? e : e2); if (i) for (let n = 0; n < 14; n++) if (rnd(n + j * 20, i) < (i === 2 ? 0.5 : 0.2)) g.rect(x + 14 + (n % 3) * 26, H1 - h + 20 + floor(n / 3) * 34, 12, 16, 0, '#e8c27a') } })
  const ventana = (g, y, k, sol, fn) => {
    const x = 65, F = '#d8d4c8', f = col(col(F, '#c99a72', cl(k)), '#2b322f', cl(k - 1))
    V9.resplandor(g, caja(x, y, W1, H1), 1 - k * 0.47, { alcance: 300, fuerza: 0.42, c: k > 1 ? '#5d6f78' : '#e9f2f2' })
    g.recorta(c => c.rect(x, y, W1, H1), () => { g.pega(cielo(g, 0), x, y); if (k > 0) g.pega(cielo(g, 1), x, y, cl(k)); if (k > 1) g.pega(cielo(g, 2), x, y, cl(k - 1)); if (sol < 1.2) { g.circ(x + 760, y + mix(80, H1 + 60, sol), 46, col('#fffbe6', '#ffb45e', cl(k))) } fn() })
    g.rect(x - 16, y - 16, W1 + 32, 16, 0, f); g.rect(x - 16, y, 16, H1, 0, f); g.rect(x + W1, y, 16, H1, 0, f); g.rect(x - 44, y + H1, W1 + 88, 30, 4, f)
  }
  pieza('r-ritmo-dos-ventanas', 'ritmo', {
    pal: 'noche', hold: 7, que: 'Dos ventanas en la misma pared: en una es de día y ya hablan de la llamada; en la otra anochece sobre el primer hola',
    lead: 'hola, info', yo: 'te viene bien|a las 17:00?', si: 'sí, dale', solo: 'hola, hay alguien?',
  }, (g, t, p) => {
    const s = 82, c = { s, x0: 100, x1: 980, tema: 'claro' }, ya = 290, yb = 930, k = 2 * pr(t, 1.5, 3.2, 'sua'), sol = pr(t, 0.6, 3.4, 'sua') * 1.2
    ventana(g, ya, 0, 0.07 * t / 7, () => V9.charla(g, ya + H1 - 26, { ...c, m: ['<' + p.lead, '>' + p.yo, '<' + p.si], tt: [0.35, 1.3, 2.7], vistos: { 1: [1.4, 1.6, 2.1] } }))
    ventana(g, yb, k, sol, () => V9.charla(g, yb + H1 - 26, { ...c, m: ['<' + p.lead, '<' + p.solo], tt: [0.35, 5.0], extra: { 0: { c: col('#ffffff', '#8d979c', cl(k - 1)) } } }))
  })

  // Una sola pantalla alumbra. El lead va y vuelve entre dos chats, y cada vez se queda más en el mismo.
  pieza('r-ritmo-un-lead-dos-celus', 'ritmo', {
    pal: 'noche', hold: 7, que: 'El teléfono del lead: pasa de un chat a otro con el dedo y termina quedándose en el que le contesta',
    nada: 'todavía nada', lead: 'hola, info', a: 'Leo', ea: 'últ. vez a las 14:10', b: 'Vera', m: ['<hola! es para vos?', '>sí, para arrancar ya', '<jaja, contame más'],
  }, (g, t, p) => {
    const cambios = [[0, 0], [1.75, 1], [3.5, 0], [4.55, 1]], k = V9.valor(t, cambios, 0.42, 'inout'), solo = k < 0.5
    const m = { w: 860, h: 1800 }, y = 480 + m.h / 2, b0 = V9.movil(g, 540, y, { ...m, solo: true })
    // cuando ya no se va más, el plano se acerca a esa charla
    V9.plano(g, [[0, null], [5.1, [540, 1190], 1.2]], () => {
    V9.cuarto(g, { luz: 0.22, motivo: 'velador', x: 860, y: 520 }); V9.resplandor(g, b0.fuera, V9.prende(t, 0.15), { alcance: 420, fuerza: 0.3 })
    if (solo) V9.titular(g, p.nada, 540, 345, { s: 146, t0: 0.6 })
    V9.movil(g, 540, y, { ...m, prende: 0.15 }, b => {
      V9.fondoChat(g)
      const hoja = (dx, n, e, fn) => { if (abs(dx) < b.w - 1) g.en(dx, 0, {}, () => { g.recorta(c => c.rect(b.x0, b.y0, b.w, b.h), () => { fn(); V9.cabecera(g, n, b.y0 + 116, { s: 56, x: b.x0 + 34, estados: e }) }) }) }
      const c = { s: 68, an: 640, x0: b.x0 + 34, x1: b.x1 - 34 }
      hoja(-b.w * k, p.a, [[0, p.ea]], () => V9.charla(g, 1000, { ...c, m: ['>' + p.lead], vistos: { 0: 2 } }))
      hoja(b.w * (1 - k), p.b, [[0, 'escribiendo…'], [2.45, 'en línea'], [4.75, 'escribiendo…'], [5.8, 'en línea']], () => V9.charla(g, 1440, { ...c, m: ['>' + p.lead, ...p.m], tt: [0, 2.45, 5.1, 5.8], vistos: { 0: 3, 2: [5.2, 5.4, 5.7] } }))
    }) })
    for (const [q, d] of cambios.slice(1)) V9.dedo(g, [[q - 0.1, [d ? 800 : 280, 1240]], [q + 0.4, [d ? 280 : 800, 1240]]], { toca: q, tf: q + 0.38 })
  })

  // Arriba la hora no se mueve y la charla va por la quinta. Corte: ahora vuela la hora y la charla no.
  pieza('r-ritmo-reloj-parado', 'ritmo', {
    pal: 'mediodia', hold: 7, que: 'Primero la hora no avanza mientras la charla corre; después la hora vuela y la charla no se mueve',
    h1: '16:02', h2: '19:30', m: ['<hola, info', '>hola! para vos?', '<sí, para mí', '>jueves o viernes?', '<jueves'], lead: 'hola, info', fin: 'sigo acá',
  }, (g, t, p) => {
    V9.tomas(g, [[0, () => {
      V9.cuarto(g, { luz: 0.75, x: 760, y: 1000 })
      V9.charla(g, 1530, { s: 74, m: p.m, tt: [0.2, 0.85, 1.4, 1.9, 2.55], vistos: { 1: 3, 3: 3 } })
      V9.hora(g, p.h1, 540, 375, { s: 350 })
    }], [3.45, u => {
      const k = pr(u, 0.5, 1.45, 'sua'), P = g.P, osc = k > 0.62
      if (osc) g.P = V9.PAL.noche
      V9.cuarto(g, { hora: osc ? 'noche' : 'mediodia', luz: osc ? 0.35 : 0.75 * (1 - k * 0.9), x: 760 + 260 * k, y: 1000 })
      V9.charla(g, 1530, { s: 96, tema: 'claro', m: ['<' + p.lead + ' @' + p.h1, '<' + p.fin + ' @' + p.h2], tt: [-9, 2.3] })
      // las horas pasan de a saltos y nunca vuelven para atrás
      const M = h => { const [a, b] = h.split(':'); return +a * 60 + +b }, n = floor(k * 22), m = floor(mix(M(p.h1), M(p.h2), n / 22) + (n && n < 21 ? 8 * rnd(n, 3) : 0))
      if (n <= 0 || k >= 1) V9.hora(g, k >= 1 ? p.h2 : p.h1, 540, 375, { s: 350 }); else reloj(g, floor(m / 60) + ':' + String(m % 60).padStart(2, '0'), 540, 375, 350, g.P.tx)
      g.P = P
    }]])
  })

  // La sombra de una taza cruza la mesa como la aguja de un reloj. Los dos teléfonos sonaron a la vez.
  pieza('r-ritmo-sol-corre', 'ritmo', {
    pal: 'domingo', hold: 7, que: 'Una sombra cruza la mesa durante toda la pieza; un teléfono contesta a mitad de camino, el otro cuando la sombra ya pasó',
    lead: 'hola, info', h0: '12:40', a: 'te anoto|entonces', ha: '14:05', b: 'recién|llego', hb: '19:20',
  }, (g, t, p) => {
    const T0 = 5.2, k = pr(t, 0.2, T0, 'lin'), an = mix(163, 17, k) * PI / 180, cx = 540, cy = 400, tarde = pr(t, 2.6, 3.4, 'sua')
    g.pega(g.sprite('ritmo-mesa', 1080, 1920, () => { g.rect(0, 0, 1080, 1920, 0, '#c8ae80'); for (let i = 0; i < 6; i++) { g.rect(0, i * 330 - 60, 1080, 330, 0, alfa(i % 2 ? '#b8995f' : '#d6bf93', 0.35)); g.rect(0, i * 330 - 60, 1080, 4, 0, alfa('#6d5526', 0.45)); for (let j = 0; j < 5; j++) g.rect(-60 + rnd(j, i) * 800, i * 330 + rnd(j, i + 9) * 240, 260 + 300 * rnd(j, i + 5), 3, 2, alfa('#6d5526', 0.14)) } }), 0, 0)
    const tel = (x, tp, h, s) => { const antes = t < 1.75, on = antes ? t >= 0.3 : t >= tp; return { on: on && !(antes && t > 1.6), dib: () => V9.movil(g, x, 1010, { w: 440, h: 900, ...(antes ? { prende: 0.3, apaga: 1.6 } : { prende: tp }), pantalla: '#eef1ef', halo: false }, b => { reloj(g, antes ? p.h0 : h, b.x, b.y0 + 170, 128, '#0b1014'); V9.wa(g, antes ? p.lead : s, b.x, b.y0 + 300, { a: 'c', s: cabe(antes ? p.lead : s, 72, 292, 400), an: 396, yo: !antes, visto: false, tema: 'claro' }) }) } }
    const L = [tel(285, 2.75, p.ha, p.a), tel(795, T0 + 0.1, p.hb, p.b)]
    L.filter(q => !q.on).forEach(q => q.dib())
    // aguja de sombra: se estira a medida que baja el sol
    const som = g.sprite('ritmo-aguja', 1900, 420, c => { const w = V9.hoja(c.canvas.width, c.canvas.height), q = w.getContext('2d'), e = c.canvas.width / 1900; q.scale(e, e); q.fillStyle = '#2b1c06'; q.beginPath(); q.moveTo(60, 85); q.lineTo(1750, 100); q.quadraticCurveTo(1840, 210, 1750, 320); q.lineTo(60, 335); q.closePath(); q.fill(); c.save(); c.filter = `blur(${16 * e}px)`; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(w, 0, 0); c.restore() })
    g.en(cx, cy, { r: an, sx: mix(0.82, 1.05, abs(k - 0.5) * 2), sy: 1, o: 0.5 }, () => g.pega(som, -60, -210))
    g.rect(0, 0, 1080, 1920, 0, alfa('#3a1f08', 0.42 * tarde))
    for (const q of L) if (q.on) q.dib()
    g.circ(cx, cy, 178, '#e9e2d3'); g.circ(cx, cy, 178, null, alfa('#8d7a55', 0.4), 4); g.circ(cx, cy, 124, '#d9d0bd'); g.rect(cx + 100, cy - 26, 96, 52, 26, null, '#f7f3ea', 20); g.circ(cx, cy, 112, '#f7f3ea'); g.circ(cx, cy, 90, '#4a2d1c'); g.circ(cx - 10, cy - 12, 60, '#5d3a24')
    g.circ(cx, cy, 200, alfa('#3a1f08', 0.3 * tarde))
  })

  // ══ BORRADOR ══

  // Dos campos enormes. Arriba buscan el tono; abajo ya lo mandaron.
  pieza('r-ritmo-dos-dedos', 'ritmo', {
    pal: 'campo', hold: 7, que: 'Dos campos de escribir: en el de arriba escriben y borran buscando el tono; el de abajo ya mandó y vuelve a estar vacío',
    lead: 'hola, info', a: ['estimada, le escrib', 'buenas tardes', 'estima'], b: 'dale, contame qué buscás',
  }, (g, t, p) => {
    V9.fondoChat(g)
    const o = { s: 158, alto: 1.8, fondo: false }, [a, b, c] = p.a
    V9.wa(g, p.lead, 60, 262, { s: 92 })
    V9.renglon(g, 650, { ...o, escribe: 0.4, vel: 2.1, pasos: [a, 0.45, '<', b, 0.4, '<', c] })
    g.recorta(q => q.rect(0, 860, 1080, 1060), () => {
      const te = V9.tecleo([p.b], 1e9, { vel: 2.1, duda: false }).fin + 1.0
      V9.wa(g, p.lead, 60, 912, { s: 92 })
      V9.renglon(g, 1490, { ...o, escribe: 0.5, vel: 2.1, duda: false, pasos: [p.b], envia: te, sb: cabe(p.b, 82, 830, 400), visto: [te + 0.1, te + 0.35, te + 1.2] })
    })
    g.rect(0, 846, 1080, 22, 0, '#0b1014')
  })

  // El mismo texto a dos velocidades. El lento llega bien escrito y tarde.
  pieza('r-ritmo-mismo-mensaje', 'ritmo', {
    pal: 'campo-noche', hold: 7, que: 'Dos personas teclean lo mismo a distinta velocidad; cuando el lento termina, el lead ya contestó', txt: 'te cuento|las opciones', a: 'Vera', b: 'Leo', lead: 'ya compré, gracias',
  }, (g, t, p) => {
    V9.fondoChat(g)
    const s = 148, plano = p.txt.replace(/\|/g, ' '), fin = (v, t0) => t0 + V9.tecleo([plano], 1e9, { vel: v }).fin
    const quien = (n, y, vel, t0) => {
      const te = fin(vel, t0) + 0.35
      V9.cara(g, n, 124, y, 64); tx(g, n, 214, y, 72, 600, '#f7f9f9', 'i')
      if (t < te) V9.titular(g, p.txt, 64, y + 252, { a: 'i', s, w: 400, modo: 'teclea', vel, t0 })
      else V9.wa(g, p.txt, 1020, y + 78, { yo: true, s: cabe(p.txt, 108, 780, 400), an: 960, visto: [te + 0.1, te + 0.4], t0: te, entra: 'nace', py: 1 })
      return te
    }
    quien(p.a, 320, 2.3, 0.5); quien(p.b, 1096, 0.56, 0.5)
    V9.wa(g, p.lead, 60, 790, { s: cabe(p.lead, 98, 860, 400), an: 980, t0: 3.5, entra: 'nace' })
  })

  // ══ VENTANA ══

  // La misma pregunta en la misma publicación. Una respuesta fue un emoji; la otra se volvió charla.
  pieza('r-ritmo-dos-hilos', 'ritmo', {
    pal: 'negro', hold: 7, que: 'Dos personas comentan lo mismo: un hilo tiene un emoji de respuesta, el otro crece hasta salirse del cuadro',
    pregunta: 'sirve si tengo|la rodilla mal?', a: 'Lucía', b: 'Bruno', autor: 'Vera', verA: 'Ver 1 respuesta', verB: 'Ver 9 respuestas', emoji: '💪',
    hilo: ['>qué te pasó en la rodilla?', '<me operé del menisco', '>hace cuánto?', '<un año', '>y hoy entrenás?', '<dos veces por semana', '>te escribo y vemos'],
  }, (g, t, p) => {
    const ta = 1.1, tb = 2.5, x = 96, w = 888, z = 62, X = x + 142, tt = [0, 0.75, 1.3, 1.75, 2.1, 2.4, 2.65].map(q => tb + 0.1 + q)
    g.recorta(c => c.roundRect(36, 270, 1008, 1750, 54), () => {
      g.rect(36, 270, 1008, 1750, 0, '#ffffff')
      const com = (n, y) => V9.comentario(g, p.pregunta, x, y, { nombre: n, hace: '2 h', s: z, an: w })
      const ver = (s, y, tq) => { if (t < tq + 0.1) { g.rect(X, y - 2, 64, 4, 2, '#c3c8cc'); tx(g, s, X + 86, y, 52, 600, t >= tq ? '#0b1014' : '#6d7479', 'i') } return [X + 260, y] }
      const resp = (n, s, y, t0, o) => V9.comentario(g, s, X, y, { nombre: n, hace: n === p.autor ? 'Autor' : '1 h', s: 58, rf: 0.74, an: w - 142, responder: false, corazon: false, t0, ...o })
      const A = com(p.a, 330), ya = A.y1 + 20, da = ver(p.verA, ya + 34, ta), k = pr(t, ta + 0.1, 0.32, 'out5')
      if (t >= ta) resp(p.autor, p.emoji, ya, ta + 0.1)
      const B = com(p.b, ya + 122 + 72 * k), db = ver(p.verB, B.y1 + 54, tb)
      let y = B.y1 + 28; p.hilo.forEach((m, i) => { const r = resp(m[0] === '>' ? p.autor : p.b, m.slice(1), y, tt[i]); y = r.y1 + 30 })
      V9.dedo(g, [[ta - 0.35, da], [tb - 0.1, db]], { toca: [ta, tb], tf: tb + 0.2 })
    })
  })

  // Las dos barras corren igual. Abajo, a uno le contestan; al otro se le acaba el tiempo.
  pieza('r-ritmo-dos-historias', 'ritmo', {
    pal: 'negro', hold: 6.8, que: 'Dos historias iguales corren a la vez: debajo de una la charla arranca, la otra se termina con la respuesta sin contestar',
    a: 'Vera', b: 'Leo', pide: 'respondé|«quiero»', lead: 'quiero', yo: 'te escribo|ahora mismo', sigue: 'dale!', fin: 'esta historia|ya pasó',
  }, (g, t, p) => {
    const tf = 5.0, w = 492, h = 830, y = 620, s = 74, ido = t >= tf
    const his = (x, n, muere) => { const osc = muere && ido ? 0.1 : 1
      V9.historia(g, x, y, { w, h, fondo: 'calle', va: 1e6, luz: osc }, b => { const v = muere && ido ? p.fin : p.pide, z = cabe(v, 98, 440); v.split('|').forEach((l, i) => tx(g, l, x, b.y + 70 + (i - 0.5) * z * 1.12, z, 600, '#ffffff'))
        V9.cara(g, n, b.x0 + 78, b.y0 + 112, 46); tx(g, n, b.x0 + 142, b.y0 + 112, 60, 600, '#ffffff', 'i') })
      // la barra, gruesa: es el reloj de las dos
      g.rect(x - w / 2 + 28, y - h / 2 + 22, w - 56, 16, 8, '#5b626d'); g.rect(x - w / 2 + 28, y - h / 2 + 22, max(16, (w - 56) * cl(t / tf)), 16, 8, '#ffffff') }
    his(286, p.a, false); his(794, p.b, true)
    const o = { s, an: 480, tema: 'oscuro' }, y0 = 1068
    const A = V9.dm(g, p.lead, 50, y0, { ...o, t0: 0.9 }); V9.dm(g, p.lead, 550, y0, { ...o, t0: 0.9 })
    const B = V9.dm(g, p.yo, 530, A.y1 + 16, { ...o, yo: true, s: cabe(p.yo, s, 336, 400), t0: 1.75 })
    V9.dm(g, p.sigue, 50, B.y1 + 16, { ...o, t0: 3.1, reac: '❤️', reacT: 4.1 })
  })

  // Lucía escribió primero. Cada vez que alguien contesta a otro, baja un lugar.
  pieza('r-ritmo-carrera-lista', 'ritmo', {
    pal: 'verde', hold: 7, que: 'Lista de chats por hora: Bruno, al que le contestan, sube una y otra vez; Lucía baja un lugar cada vez', titulo: 'Chats',
    lucia: 'Lucía|hola, info|18:05|1', ayer: 'ayer', bruno: ['Bruno|hola, info|18:04|1', 'Bruno|sí, para mí|18:06', 'Bruno|arranco ya|18:09', 'Bruno|el jueves puedo|18:12', 'Bruno|dale, agendado|18:15'], otros: ['Caro', 'Tomás', 'Nico'],
  }, (g, t, p) => {
    const m = (n, hora) => ({ nombre: n, hora, mudo: 0.45 + 0.08 * n.length }), [b0, ...B] = p.bruno, [c, d, e] = p.otros, z = 64, l = V9.leeFila(p.lucia)
    g.rect(36, 285, 1008, 1290, 60, '#ffffff')
    V9.chats(g, 540, 330, { s: z, an: 900, titulo: p.titulo, fondo: '#ffffff', alto: z * 3.35 * 5, filas: [t < 5.75 ? l : { ...l, hora: p.ayer }, b0, m(c, '17:50'), m(d, '17:31'), m(e, '16:58')],
      llega: [[1.0, B[0]], [1.85, m(c, '18:08')], [2.5, B[1]], [3.15, m(d, '18:11')], [3.75, B[2]], [4.35, m(e, '18:14')], [4.95, B[3]]] })
  })

  // ══ MONTÓN ══

  // La misma respuesta a toda hora menos a la hora. Se van de la que más tardó a la que menos.
  pieza('r-ritmo-relojes', 'ritmo', {
    pal: 'verde-hondo', hold: 7, que: 'La misma respuesta repetida, cada una con su hora; se van las que más tardaron y queda la del mismo minuto',
    lead: 'hola, info', hora: '18:05', yo: 'hola!', horas: ['12:15', '9:05', '7:40', '0:20', '23:10', '21:30', '19:48'], fin: 'en el *mismo|minuto',
  }, (g, t, p) => {
    const n = 32, H = p.horas, o = { t0: 0.45, dur: 1.7, n, hueco: { x: 540, y: 900, w: 800, h: 190 }, prop: 3.05, alto: [128, 168], aire: 40, vivo: true }, base = 72
    const L = g.memo('ritmo-relojes', () => V9.mudo(g, () => V9.monton(g, { ...o, dib: () => { } })).L), que = g.memo('ritmo-queda', () => L.reduce((a, q, i) => Math.hypot(q.x - 700, q.y - 1250) < Math.hypot(L[a].x - 700, L[a].y - 1250) ? i : a, 0))
    // cada copia: su hora y su turno de salida, de la más tardía a la más nueva
    const turno = i => (i * 5 + 2) % H.length, sale = i => 3.0 + 1.35 * (turno(i) + 0.8 * rnd(i, 2)) / H.length
    const copia = (h, z) => { const sp = g.sprite('ritmo-rel' + h, 560, 200, () => V9.wa(g, p.yo, 280, 100, { a: 'c', v: 'c', yo: true, s: base, hora: h, visto: 3, tema: 'claro' })); g.en(0, 0, { s: z }, () => g.pega(sp, -280, -100)) }
    V9.monton(g, { ...o, dib: (g, i, w, h) => { if (i === que) { if (t < 4.75) copia(p.hora, h / 150); return } const u = t - sale(i), k = cl(u / 0.2); if (k < 1) g.en(0, 0, { s: 1 - 0.55 * k * k, o: 1 - k }, () => copia(H[turno(i)], h / 150)) } })
    const k = pr(t, 4.75, 0.5, 'inout'), ex = 1 + 0.013 * (t - 0.45), q = L[que]
    const m = { a: 'c', v: 'c', s: 116, an: 960, hora: p.hora, tema: 'claro', t0: 0.15 }, W = V9.wa(g, p.lead, 0, 0, { ...m, solo: true }).w
    V9.wa(g, p.lead, mix(540, 60 + W / 2, k), mix(900, 1010, k), m)
    if (t >= 4.75) g.en(mix(540 + (q.x - 540) * ex, 1020 - 240 * 1.6 + 10, k), mix(900 + (q.y - 900) * ex, 1290, k), { r: q.r * (1 - k), s: mix(q.h / 150, 1.6, k) }, () => V9.wa(g, p.yo, 0, 0, { a: 'c', v: 'c', yo: true, s: base, hora: p.hora, visto: 3, tema: 'claro' }))
    V9.titular(g, p.fin, 540, 560, { s: 172, t0: 5.2, sel: 5.55 })
  })

  // ══ REPARTO ══

  // Escalera mecánica de costado, con peldaños de verdad que suben sin parar. fase en peldaños
  const EDX = 240, EDY = -128, escalon = (y0, n) => [-200 + EDX * n, y0 + EDY * n]
  const escalera = (g, y0, fase, fn) => {
    const f = fase % 1, at = n => escalon(y0, n), a = at(-1), b = at(6), franja = (d0, d1, c) => g.poli([[a[0], a[1] + d0], [b[0], b[1] + d0], [b[0], b[1] + d1], [a[0], a[1] + d1]], c)
    franja(-330, 60, '#f6f2e9')                                                                 // vidrio, con las juntas de los paños
    for (const x of [-60, 420, 900]) { const y = y0 + EDY * (x + 200) / EDX; g.rect(x, y - 330, 5, 390, 0, '#ddd6c6') }
    franja(-352, -318, '#3f3a30')                                                               // pasamanos
    for (let i = 7; i >= -1; i--) { const [x, y] = at(i - 1 + f); g.rect(x, y, EDX + 2, 210, 0, '#b3a994'); for (let j = 0; j < 9; j++) g.rect(x + 14 + j * 26, y + 26, 8, 170, 4, alfa('#000000', 0.1)); g.rect(x, y, EDX + 2, 18, 0, '#5d5647'); g.rect(x, y, EDX + 2, 6, 0, '#e3b94a') }
    fn(n => { const [x, y] = at(n + fase); return [x + EDX / 2, y] })
    franja(150, 300, '#8d8470'); franja(150, 166, '#5d5647'); franja(284, 300, '#776f5d')         // zócalo de adelante
  }
  pieza('r-ritmo-escalera-mecanica', 'ritmo', {
    pal: 'escena', hold: 6.8, que: 'Dos escaleras mecánicas: en una suben charlando; en la otra uno sube solo y se baja a mitad de camino',
    lead: ['hola, info', 'para|ahora'], yo: ['hola!', 'para cuándo|lo querés?'], solo: ['hola, info', 'me bajo acá'],
  }, (g, t, p) => {
    const v = 0.15, fa = 0.14 + t * v, fb = 0.2 + t * v, s = 86, tb = 4.9, ty = 1.5, tl = 3.1, B = 1770
    V9.piso(g, 1790)
    escalera(g, 1060, fa, en => {
      const [x, y] = en(3), [x2, y2] = en(1)
      V9.personaje(g, t < tl ? p.lead[0] : p.lead[1], x, y, { s, golpe: t < tl ? undefined : [tl, 1] })
      V9.personaje(g, t < ty ? p.yo[0] : p.yo[1], x2, y2, { s: t < ty ? s : cabe(p.yo[1], s, 340, 400), yo: true, visto: false, golpe: t < ty ? undefined : [ty, -1] })
    })
    escalera(g, B, fb, en => {
      const [x, y] = en(1)
      if (t < tb) V9.personaje(g, t < 3.5 ? p.solo[0] : p.solo[1], x, y, { s: t < 3.5 ? s : 78, poses: [[0, 'parado'], [1.3, 'flojo', 0.8], [3.5, 'parado', 0]] })
    })
    // salta del escalón hacia adelante y cae por debajo del cuadro
    if (t >= tb) { const u = t - tb, [x, y] = escalon(B, 1.2 + tb * v); if (u < 1.4) V9.personaje(g, p.solo[1], x + EDX / 2 + 230 * u, y - 900 * u + 1900 * u * u, { s: 78 * (1 + 0.16 * u), r: 0, sombra: false, poses: 'estirado' }) }
  })

  const taza = (g, x, y, z = 1) => g.en(x, y, { s: z }, () => { g.elip(0, 0, 48, 7, '#d8d2c4'); g.rect(22, -40, 30, 24, 12, null, '#f4f0e6', 8); g.rect(-30, -50, 60, 48, [6, 6, 22, 22], '#f4f0e6'); g.elip(0, -49, 27, 5, '#4a2d1c') })
  const silla = (g, x, piso, lado) => { const c = '#7d9186', c2 = '#55675d'; g.rect(x - 156, piso - 130, 18, 130, 0, c2); g.rect(x + 138, piso - 130, 18, 130, 0, c2); g.rect(x - 180, piso - 150, 360, 28, 8, c); g.rect(lado < 0 ? x - 180 : x + 156, piso - 500, 24, 370, 8, c); return piso - 150 }
  pieza('r-ritmo-mesa-de-al-lado', 'ritmo', {
    pal: 'escena-noche', hold: 7, que: 'Dos mesas de bar: en una van por el segundo café; en la otra alguien espera frente a una silla con un cartel',
    lead: ['hola,|info', 'dale!'], yo: ['hola!', 'te va el|jueves?'], solo: 'hola,|info', cartel: 'ahora|viene',
  }, (g, t, p) => {
    const P1 = 960, P2 = 1760, apaga = 5.6, S = 92
    const mesa = (piso, luz, fn) => {
      g.rect(0, piso, 1080, 60, 0, g.P.sf)
      g.rect(536, piso - 740, 8, 130, 0, '#0a0f0d')
      if (luz > 0) g.en(0, 0, { o: luz }, () => { g.poli([[450, piso - 520], [630, piso - 520], [1010, piso], [70, piso]], alfa('#e6c27e', 0.15)); g.elip(540, piso + 4, 480, 15, alfa('#e6c27e', 0.2)) })
      g.poli([[500, piso - 615], [580, piso - 615], [644, piso - 520], [436, piso - 520]], luz > 0.5 ? '#e6c27e' : '#3a4640')
      const a = silla(g, 220, piso, -1), b = silla(g, 860, piso, 1)
      g.rect(530, piso - 220, 20, 220, 0, '#55675d'); g.rect(462, piso - 16, 156, 16, 8, '#55675d'); fn(a, b, piso - 244); g.rect(408, piso - 244, 264, 26, 8, '#8a7857')
    }
    mesa(P1, 1, (a, b, m) => {
      // segunda vuelta: las tazas vacías se corren al medio y caen dos nuevas
      const k = pr(t, 2.5, 0.3, 'inout'), otra = (x, t0) => { if (t >= t0) taza(g, x, m - 160 * (1 - pr(t, t0, 0.18, 'in2')), 0.94) }
      taza(g, mix(464, 510, k), m, 0.94); taza(g, mix(604, 566, k), m, 0.94); otra(452, 2.8); otra(620, 3.05)
      V9.personaje(g, t < 4.4 ? p.lead[0] : p.lead[1], 222, a, { s: S, poses: 'sentado', golpe: t < 4.4 ? undefined : [4.4, -1] })
      V9.personaje(g, t < 1.2 ? p.yo[0] : p.yo[1], 848, b, { s: t < 1.2 ? S : cabe(p.yo[1], S, 256, 400), yo: true, visto: false, poses: 'sentado', golpe: t < 1.2 ? undefined : [1.2, 1] })
    })
    mesa(P2, t < apaga ? 1 : 0, (a, b, m) => {
      taza(g, 464, m, 0.94)
      V9.personaje(g, p.solo, 222, a, { s: S, c: t < apaga ? undefined : '#9aa49e', poses: [[0, 'sentado'], [2.0, 'dormido', 1.2]] })
      // el cartel quedó apoyado en la silla y todavía se mueve un poco
      const r = 0.05 * Math.exp(-t * 0.9) * sin(t * 7) - 0.04
      g.en(850, b, { r }, () => { g.rect(-172, -304, 344, 300, 16, t < apaga ? '#f4f0e6' : '#6f756f'); const z = cabe(p.cartel, 112, 296); p.cartel.split('|').forEach((l, i) => tx(g, l, 0, -154 + (i - 0.5) * z * 1.08, z, 600, '#17150f')) })
    })
  })

  // Dos filas iguales. En una llaman sin parar; en la otra el banquito todavía gira.
  pieza('r-ritmo-colas', 'ritmo', {
    pal: 'escena-dm', hold: 7, que: 'Dos filas iguales frente a dos ventanillas: una avanza sin parar; en la otra el que atiende se levantó y el banquito gira',
    llama: 'siguiente', cartel: 'ya vengo', fila: ['info', 'precio?', 'hola!', 'horarios?', 'cuánto?', 'hola, info', 'sigue?', 'info?', 'hola?', 'info'],
  }, (g, t, p) => {
    const s = 72, F = 850, D = 178, cada = 0.86, t1 = 0.7, W = 440, y0 = 300, mos = 650
    const caseta = (x, fn) => { g.rect(x - W / 2 - 24, y0 - 24, W + 48, mos - y0 + 24, 14, '#8f98a1'); g.rect(x - W / 2, y0, W, mos - y0, 6, '#f5f3ea'); g.recorta(c => c.rect(x - W / 2, y0, W, mos - y0), fn); g.rect(x - W / 2 - 44, mos, W + 88, 34, 8, '#5f6871'); g.rect(x - W / 2 - 24, mos + 34, W + 48, 70, 0, '#a9b1b9') }
    // cuántos llamados van y cuánto avanzó la fila
    const n = max(0, floor((t - t1) / cada) + 1), av = Array.from({ length: n }, (_, i) => pr(t, t1 + i * cada + 0.26, 0.36, 'inout')).reduce((a, b) => a + b, 0), ult = t1 + (n - 1) * cada
    caseta(290, () => V9.personaje(g, p.llama, 290, mos + 4, { s: cabe(p.llama, 78, 330, 400), yo: true, golpe: n ? [ult, 1] : undefined, sombra: false }))
    caseta(790, () => {
      // banquito: el respaldo pasa de frente a canto cada vez más despacio
      const a = 26 * (1 - Math.exp(-t * 0.62)), c = cos(a), x = 790; g.rect(x - 9, mos - 130, 18, 140, 0, '#6d757d'); g.rect(x - 95, mos - 152, 190, 30, 15, '#3b444c'); const w = 20 + 150 * abs(c); g.rect(x + 62 * sin(a) - w / 2, mos - 310, w, 128, 20, c > 0 ? '#59646e' : '#3b444c'); g.rect(x + 62 * sin(a) - 8, mos - 190, 16, 50, 0, '#3b444c')
    })
    g.en(790, mos - 6, { r: 0.05 * Math.exp(-t) * sin(t * 6) }, () => { const z = cabe(p.cartel, 72, 300); g.rect(-180, 6, 360, 118, 12, '#ffffff'); tx(g, p.cartel, 0, 65, z, 600, '#121416') })
    const L = p.fila
    for (let i = L.length - 1; i >= 0; i--) {
      // al que llaman sale para el costado; recién ahí avanza el resto, con un saltito
      const q = i - av, y = F + 133 + max(q, 0) * D, hop = q > 0 && av % 1 > 0 ? 24 * sin(PI * (av % 1)) : 0, sale = pr(t, t1 + i * cada, 0.36, 'in2')
      if (sale < 1 && y < 2100) g.en(-560 * sale, 0, {}, () => V9.personaje(g, L[i], 290, y - hop, { s, c: '#ffffff', sombra: false }))
    }
    // la otra fila es la misma gente y no avanza: se afloja, y el último se va
    for (let i = 5; i >= 0; i--) V9.personaje(g, L[i], 790, F + 133 + i * D, { s, c: '#ffffff', sombra: false, poses: [[0, 'parado'], [2.2 + i * 0.3, 'flojo', 0.7]], anda: i === 3 ? [[4.9, 1400]] : undefined })
  })
}
