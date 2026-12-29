// 16 · El grupo de WhatsApp de setters: crearlo, renombrarlo, preguntar y que nadie conteste, los que salen y los que se suman. Charlas y nombres inventados.
{ const { pr, res, mix, cl, col, alfa, rnd, caja, tecleo, mide } = V9, { min, max, sin, cos, abs, floor, PI } = Math
  // las que van sobre el plano se despiden todas juntas, desenfocándose
  const pieza = (n, def, fn) => V9.pieza(n, 'grupo', def, def.sobre ? (g, t, p, D) => { const u = (t - D + 0.42) / 0.36; if (u <= 0) fn(g, t, p, D); else if (u < 1) g.borroso(44 * u, () => fn(g, t, p, D), 1 - u) } : fn)
  V9.familia('grupo', 'El grupo de WhatsApp de setters', 'El chat del equipo donde se pregunta y nadie contesta.')

  // ══ Ayudas de esta familia ══
  const LS = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, an = (s, z, w = 400) => mide(String(s), { s: z, w, f: 'i', ls: LS(z) })
  const tx = (g, s, x, y, z, c, a = 'i', w = 400, o = 1) => s && g.txt(String(s), x, y, { s: z, w, f: 'i', ls: LS(z), c, a, o })
  // letra que entra en A: la más grande hasta z
  const entra = (s, A, z, w = 400) => min(z, z * A / an(s, z, w))
  const late = u => u < 0.52 || (u - 0.52) % 1 >= 0.4
  const cursor = (g, x, y, z, u) => { if (late(u)) g.rect(x + z * 0.04, y - z * 0.6, max(5, z * 0.07), z * 1.2, z * 0.04, V9.tema(g).cur) }
  const vidrio = (g, x, y, w, h, r = 50) => g.rect(x, y, w, h, r, V9.tema(g).sup)
  // cara que aparece con un salto corto y se va encogiendo
  const asoma = (g, n, x, y, r, t0, o = {}) => { const k = (t0 == null ? 1 : res(g.t, t0, 3.2, 0.6)) * (o.tf == null ? 1 : 1 - pr(g.t, o.tf, 0.24, 'in2')); if (k > 0.01) g.en(0, 0, { o: o.o ?? 1 }, () => V9.cara(g, n, x, y, r * k, o)) }

  // ══ VIDRIO ══
  // El nombre del grupo se vuelve a escribir: cada vez pide menos
  pieza('r-grupo-nombre', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Le cambia el nombre al grupo dos veces y cada nombre pide menos', a: 'Setters 🚀', b: 'Setters, contesten', c: 'Uno que conteste', aviso: 'Cambiaste el nombre del grupo', gente: 'Julián, Sofi, Fede, vos',
  }, (g, t, p) => {
    let n = 0; while (n < p.b.length && p.a[n] === p.b[n]) n++
    const vel = { vel: 1.6, duda: false }, ya = tecleo([p.a], 0, vel).fin, t0 = 0.95, k = tecleo([p.a, 1, '<' + ([...p.a].length - n), 0.15, p.b.slice(n), 1.25, '<', 0.01, p.c], ya + 1 + t - t0, vel), h = k.hitos.map(v => v - ya - 1 + t0), g1 = h[4] + 0.3, g2 = h[8] + 0.3
    const z = min(104, entra(p.b, 850, 104, 600), entra(p.c, 850, 104, 600), entra(p.a, 850, 104, 600))
    for (const [a, b] of [[g1, h[5]], [g2, 99]]) if (t < b) V9.sistema(g, p.aviso, 540, 1124, { s: 54, t0: a, tf: b, entra: 'seca', sale: 'funde' })
    V9.pon(g, caja(60, 1190, 960, 312), { t0: 0.15 }, () => {
      vidrio(g, 60, 1190, 960, 312); V9.cara(g, '', 164, 1278, 56, { tipo: 'grupo' }); tx(g, p.gente, 246, 1278, entra(p.gente, 720, 54), V9.tema(g).gr)
      tx(g, k.s, 108, 1414, z, '#ffffff', 'i', 600); if (t < g2) cursor(g, 108 + an(k.s, z, 600), 1414, z, t < t0 ? t : k.u)
    }, 'foco')
  })

  // «Leído por» se llena; «contestó» no
  pieza('r-grupo-leido-por', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Abajo de la pregunta van apareciendo las caras de los que leyeron: están todos y no contestó nadie', a: 'quién habló con Olga?', hora: '12:40', quien: ['Julián', 'Sofi', 'Fede'], leido: ['leído por', '1', '2', 'todos'], fin: ['contestó', 'nadie'],
  }, (g, t, p) => {
    const tt = [1.05, 1.6, 2.45], f = 4.0, no = t >= f, i = tt.filter(q => t >= q).length, u = t - (no ? f : tt[max(0, i - 1)]), Y = 1258
    V9.wa(g, p.a, 1020, 1086, { yo: true, s: entra(p.a, 720, 70), an: 960, hora: p.hora, t0: 0.15, entra: 'foco', visto: [0.2, 0.55, tt[2]] })
    V9.pon(g, caja(60, Y, 960, 246), { t0: 0.45 }, () => {
      vidrio(g, 60, Y, 960, 246); tx(g, no ? p.fin[0] : p.leido[0], 108, Y + 72, 58, V9.tema(g).gr)
      const s = no ? p.fin[1] : i ? p.leido[i] : ''; g.en(108, Y + 164, { s: 1 + 0.12 * sin(PI * cl(u / 0.26)) }, () => tx(g, s, 0, 0, 112, '#ffffff', 'i', 600))
      p.quien.slice(0, 3).forEach((n, j) => { const x = 938 - (2 - j) * 186, o = no ? mix(1, 0.24, pr(t, f + j * 0.12, 0.2)) : 1; asoma(g, n, x, Y + 96, 66, tt[j], { o }); if (t >= tt[j] + 0.08) tx(g, n, x, Y + 200, entra(n, 176, 48), '#ffffff', 'c', 400, o) })
    }, 'foco')
  })

  // Escriben uno, dos, tres… y nada
  pieza('r-grupo-escriben-dos', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'El encabezado dice que escribe uno, después dos, después los tres, y vuelve al principio sin que llegue nada', nombre: 'Equipo ventas', quien: ['Sofi', 'Fede', 'Julián'], estados: ['Sofi está escribiendo…', 'Sofi y Fede escriben…', 'escriben los tres…'], fin: 'Julián, Sofi, Fede, vos',
  }, (g, t, p) => {
    const tt = [0.95, 1.95, 2.8], f = 4.45, ab = pr(t, tt[0], 0.3, 'sua') - pr(t, f + 0.12, 0.34, 'sua'), h = 232 + 178 * ab, y0 = 1295 - h / 2, q = V9.tema(g), i = t >= f ? -1 : tt.filter(v => t >= v).length - 1, s = i < 0 ? p.fin : p.estados[i], u = t - (i < 0 ? (t >= f ? f : -9) : tt[i])
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.15 }, () => {
      vidrio(g, 60, y0, 960, h, 60); V9.cara(g, '', 180, y0 + 116, 78, { tipo: 'grupo' }); tx(g, p.nombre, 292, y0 + 78, entra(p.nombre, 690, 84, 600), '#ffffff', 'i', 600)
      tx(g, s, 292, y0 + 160, entra(s, 690, 60), i < 0 ? q.gr : q.ac, 'i', 400, cl(u / 0.1))
      if (ab > 0.02) g.recorta(c => c.rect(60, y0 + 226, 960, h - 226), () => { const y = y0 + 300, n = tt.reduce((a, v) => a + pr(t, v, 0.3), 0), sale = t >= f; g.rect(108, y0 + 226, 864, 2, 0, q.ln); p.quien.slice(0, 3).forEach((c, j) => asoma(g, c, 172 + j * 122, y, 62, tt[j], { tf: f + j * 0.05 })); if (!sale) V9.puntos(g, 126 + n * 122, y - 62, { s: 60, t0: tt[0], entra: 'nace' }) })
    }, 'foco')
  })

  // Menciona a todos y contesta el que ya no está
  pieza('r-grupo-mencion', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Con la arroba menciona a todos, de a uno; el único que contesta es el que ya no trabaja ahí', quien: ['Julián', 'Sofi', 'Fede'], b: 'yo ya no estoy, eh', hora: '9:30',
  }, (g, t, p) => {
    const N = p.quien.slice(0, 3), tt = [1.15, 1.95, 2.65], env = 3.3, z = 68, q = V9.tema(g), n = tt.filter(v => t >= v).length, az = '#8cc4ff', H = 112, Y = 1430, arr = t < 0.65 ? '' : n < 3 && t >= (n ? tt[n - 1] + 0.3 : 0.65) ? '@' : ''
    const s = N.slice(0, n).map(v => '@' + v + ' ').join('') + arr, todo = N.map(v => '@' + v).join(' '), zb = entra(todo, 850, 78)
    if (t < env + 0.12) {
      // la lista queda apoyada en el campo: al nombrar a uno, los de arriba bajan y el dedo toca siempre en el mismo lugar
      if (n < 3 && t >= 0.7) { const baja = n ? H * (1 - pr(t, tt[n - 1], 0.22, 'sua')) : 0, h = (3 - n) * H + baja, y1 = 1346, k = pr(t, 0.7, 0.24); g.en(0, 60 * (1 - k), { o: k }, () => { vidrio(g, 60, y1 - h - 24, 960, h + 24); g.recorta(c => c.roundRect(60, y1 - h - 24, 960, h + 24, 50), () => { N.slice(n).forEach((v, j) => { const y = y1 - 12 - H * (j + 0.5) - baja, pin = j === 0 && tt[n] - t < 0.12; if (pin) g.rect(60, y - H / 2, 960, H, 0, q.hond); V9.cara(g, v, 148, y, 42); tx(g, v, 220, y, 64, '#ffffff', 'i', 500) }) }) }) }
      V9.pon(g, caja(60, Y - 72, 960, 144), { t0: 0.15 }, () => { g.rect(60, Y - 72, 804, 144, 72, q.campo); if (s) tx(g, s.trimEnd(), 112, Y, entra(todo + ' ', 700, z), az); else tx(g, 'Mensaje', 126, Y, z, q.ph); const zz = entra(todo + ' ', 700, z); cursor(g, 112 + an(s, zz), Y, zz, t < 0.65 ? t : (t - 0.65) % 0.5); g.circ(948, Y, 72, t >= env ? '#a5d6ae' : q.bot); V9.icono(g, 'enviar', 951, Y, 78, q.onBot, { lleno: true }) }, 'foco')
      V9.dedo(g, [[1.0, [560, 1290]], [tt[1], [566, 1286]], [tt[2], [560, 1290]], [env, [948, Y + 8]]], { toca: [...tt, env] })
    } else {
      const b = V9.wa(g, todo, 1020, 1120, { yo: true, s: zb, an: 960, t0: env + 0.12, visto: false }); if (t >= env + 0.12) tx(g, todo, b.x0 + zb * 0.63, b.y0 + zb * 1.04 + 103 * (1 - pr(t, env + 0.12, 0.38, 'out5')), zb, az)
      V9.wa(g, p.b, 60, b.y1 + 30, { grupo: N[2], s: entra(p.b, 700, 80), an: 960, hora: p.hora, t0: env + 1.35 })
    }
  })

  // Se va uno, entra otro, y las tareas del día siguen sin tildar
  pieza('r-grupo-sale', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'La lista del día cambia de responsable: sale uno, entra otro con el enlace, y no se tildó nada', tareas: ['contestar a Bruno', 'seguir a Gabi', 'cargar los datos'], sale: 'Julián', entra: 'Pau', a: 'Julián salió del grupo', b: 'Pau se unió con el enlace', c: 'hola! qué hay que hacer?',
  }, (g, t, p) => {
    const f = 1.5, e = 2.9, m = 4.2, H = 96, y0 = 1080, q = V9.tema(g), h = H * 3 + 20
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.15 }, () => {
      vidrio(g, 60, y0, 960, h); p.tareas.slice(0, 3).forEach((s, i) => { const y = y0 + 10 + H * (i + 0.5); if (i) g.rect(200, y - H / 2, 820, 2, 0, q.ln); g.circ(138, y, 28, null, 'rgba(255,255,255,0.5)', 5); tx(g, s, 200, y, entra(s, 640, 64), '#ffffff'); if (t > f) g.circ(946, y, 33, null, 'rgba(255,255,255,0.28)', 4); asoma(g, p.sale, 946, y, 38, null, { tf: f + i * 0.09 }); asoma(g, p.entra, 946, y, 38, e + 0.1 + i * 0.12) })
    }, 'foco')
    const Y = 1452; if (t < e) V9.sistema(g, p.a, 540, Y, { s: 58, t0: f, entra: 'seca' }); else if (t < m) V9.sistema(g, p.b, 540, Y, { s: 58, t0: e, entra: 'suave' }); else V9.wa(g, p.c, 60, Y + 32, { v: 'c', s: entra(p.c, 860, 74), an: 960, t0: m })
  })

  // Contesta algo de hace nueve días
  pieza('r-grupo-cita-vieja', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Llega un «listo» citando otro mensaje; al tocar la cita el chat retrocede nueve días hasta encontrarlo', quien: 'Fede', a: 'le escribís a Gabi?', b: 'listo, le escribo', dias: ['hoy', 'ayer', 'domingo', 'viernes', 'miércoles', 'martes'], fin: 'hace 9 días',
  }, (g, t, p) => {
    const f = 1.75, k = pr(t, f, 1.75, 'io5'), S = 4300, d = k * S, arriba = 1060, abajo = 1530, q = V9.tema(g), z = min(86, entra(p.a, 800, 86))
    // lo que se acerca a un borde de la ventana se apaga
    const ver = (y0, y1) => cl((y0 - arriba) / 70 + 0.25) * cl((abajo - y1) / 90 + 0.2)
    if (d < 700) { const b = V9.wa(g, p.b, 60, 1500 + d, { v: 'b', grupo: p.quien, cita: `Vos|${p.a}`, s: 80, an: 940, t0: 0.15, entra: 'foco', o: cl(1 - d / 210) }); V9.dedo(g, [[1.25, [b.x0 + 420, 1330]]], { toca: f - 0.12, tf: f + 0.05 }) }
    if (k > 0 && k < 1) for (let i = 0; i < 27; i++) { const y = 1230 + d - 170 - i * 152, h = i % 2 ? 142 : 96; // chat apretado: se nota que pasaron muchos mensajes
 if (y > abajo || y + h < arriba) continue; const yo = i % 3 === 1; V9.wa(g, '', yo ? 1020 : 60, y, { yo, visto: false, mudo: i % 2 ? [0.62 + 0.3 * rnd(i, 2), 0.4] : [0.4 + 0.5 * rnd(i, 3)], s: 56, an: 760, o: ver(y, y + h) }) }
    const y = 1240 - S + d; if (y > arriba - 100) { const u = t - f - 1.75, o = solo => ({ yo: true, s: z, an: 960, v: 'b', solo, o: ver(y - 40, y), visto: false }), b = V9.wa(g, p.a, 1020, y + 110, o(true)); if (u > -0.1) g.rect(b.x0 - 26, b.y0 - 22, 1080 - b.x0 + 4, b.h + 44, 60, alfa(q.ac, 0.42 * (1 - pr(u, 0.55, 0.6, 'sua')))); V9.wa(g, p.a, 1020, y + 110, o(false)) }
    if (d > 200 && t < f + 1.95) V9.sistema(g, p.dias[min(p.dias.length - 1, floor(k * (p.dias.length - 0.01)))], 540, 1100, { s: 58, c: '#33363a', tx: '#ffffff' })
    const c = g.c; c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 34 * g.k; V9.titular(g, p.fin, 540, 1452, { s: 146, an: 900, t0: f + 2.35, modo: 'foco' }); c.restore()
  })

  // ══ MESA DE LUZ ══
  // Domingo: los que están en línea se apagan de a uno
  pieza('r-grupo-luz-cocina', {
    pal: 'domingo', hold: 7, que: 'Domingo a la tarde: pregunta en el grupo y los que estaban en línea se van apagando con la luz', estado: 'en línea', quien: ['Sofi', 'Fede', 'vos'], a: 'alguien por acá?', hora: '18:40', b: 'solo|*vos',
  }, (g, t, p) => {
    const env = 1.15, sale = [2.35, 3.2], f = 4.3, luz = V9.valor(t, [[0, 1], [sale[0], 0.72], [sale[1], 0.4]], 0.3)
    V9.cuarto(g, { motivo: 'ventana', x: 640 + 16 * t, y: 900 + 6 * t, tam: 4.6, luz, fuerza: 1 })
    tx(g, p.estado, 72, 306, 84, g.P.mu)
    // «vos» no se mueve: al final «solo» se le para encima
    if (t < f) p.quien.slice(0, 3).forEach((n, i) => { const k = i < 2 ? pr(t, sale[i], 0.16) : 0; tx(g, n, 66, 498 + i * 220, 232, g.P.tx, 'i', 560, mix(1, 0.13, k)) })
    else V9.titular(g, p.b, 66, 828, { a: 'i', s: 232, lh: 0.95, sel: f + 0.5 })
    V9.wa(g, p.a, 1020, 1330, { yo: true, s: entra(p.a, 780, 108), an: 980, hora: p.hora, t0: env, visto: [env + 0.1, env + 0.4, 2.0] })
  })

  // Toda la noche entre un mensaje y su respuesta
  pieza('r-grupo-doble-turno', {
    pal: 'noche', hold: 7, que: 'Pide ayuda a la 1:10; el chat baja por toda la noche vacía hasta el pulgar de las 9:40', de: '1:10', a: 'me tapan|los mensajes', quien: ['Sofi', 'Fede'], hasta: '9:40', b: '👍',
  }, (g, t, p) => {
    const f = 1.9, H = 3560, k = pr(t, f, 2.7, 'io5'), d = H * k, dia = pr(k, 0.45, 0.5, 'sua'), c = dia < 0.42 ? '#eef2ef' : '#14191b', h0 = parseInt(p.de) + 1, n = max(1, parseInt(p.hasta) - h0 + 1), paso = (H - 1290) / max(1, n - 1)
    g.fondo(col('#050807', '#b4bbbf', dia)); V9.grano(g)
    const o = { s: 126, an: 980, grupo: p.quien[0], tema: 'claro' }, y = 640 - d
    if (y > -700) { const b = V9.wa(g, p.a, 60, y, { ...o, solo: true }); V9.resplandor(g, b, V9.prende(t, 0.3), { alcance: 760, fuerza: 0.42 }); V9.wa(g, p.a, 60, y, { ...o, t0: 0.3, entra: 'corte' }); V9.hora(g, p.de, 66, 400 - d, { s: 340, a: 'i', c }) }
    // las horas vacías, una por renglón
    for (let i = 0; i < n; i++) { const yy = 1330 + i * paso - d; if (yy > -120 && yy < 2040) { tx(g, `${h0 + i}:00`, 72, yy, 96, c, 'i', 400, 0.42); g.rect(400, yy - 2, 620, 4, 2, alfa(c, 0.13)) } }
    if (y + H < 2000) { V9.hora(g, p.hasta, 66, 400 + H - d, { s: 340, a: 'i', c }); V9.wa(g, p.b, 60, 640 + H - d, { ...o, s: 150, grupo: p.quien[1], t0: f + 3.1 }) }
  })

  // ══ BORRADOR ══
  // El parte del día, lleno de signos de pregunta
  pieza('r-grupo-parte', {
    pal: 'campo', hold: 6.8, que: 'Escribe el parte del día: al lado de cada setter pone un signo de pregunta, y el único que sabe es el suyo', lineas: ['Sofi: ?', 'Fede: ?', 'Julián: ?', 'yo: 9 chats'],
  }, (g, t, p) => {
    const L = p.lineas, z = min(168, ...L.map(s => entra(s, 900, 168))), lh = z * 1.24, q = V9.tema(g), P = L.flatMap((s, i) => { const j = s.indexOf('?'), nl = i ? '|' : ''; return j > 0 ? [nl + s.slice(0, j), 0.32, s.slice(j)] : [nl + s] }), k = tecleo(P, t - 0.35, { vel: 1.7, duda: false }), fin = 0.35 + k.fin, R = k.s.split('|'), y = i => 310 + (i + 0.5) * lh, sel = fin + 0.75
    g.fondo(q.campo); V9.teclado(g, 1250, { tec: k })
    const S = L.map((s, i) => [s.indexOf('?'), i]).filter(([j]) => j >= 0); let kk = 0
    S.forEach(([j, i], m) => { const x = 72 + an(L[i].slice(0, j), z), w = an('?', z), a = pr(t, sel + m * 0.16, 0.16, 'sua'); if (a > 0) { g.rect(x - 8, y(i) - z * 0.6, (w + 16) * a, z * 1.2, 6, alfa(q.cur, 0.26)); kk++ } })
    R.forEach((s, i) => tx(g, s, 72, y(i), z, q.tx))
    if (kk && kk === S.length) for (const [m, d] of [[0, -1], [S.length - 1, 1]]) { const [j, i] = S[m], x = 72 + an(L[i].slice(0, j), z) + (d < 0 ? -8 : an('?', z) + 8); g.rect(x - 4, y(i) - z * 0.6, 8, z * 1.2, 0, q.cur); g.circ(x, y(i) + d * z * 0.64, 18, q.cur) }
    if (t < sel) cursor(g, 72 + an(R[R.length - 1], z), y(R.length - 1), z, t < 0.35 ? t : k.u)
  })

  // Un grupo nuevo para lo que nadie hace
  pieza('r-grupo-crear', {
    pal: 'campo-noche', hold: 7, que: 'Prueba nombres para el grupo nuevo; con el que dice la verdad se quedan todos afuera', titulo: 'Nuevo grupo', nombres: ['Equipo', 'Ahora sí', 'Los que siguen leads'], quien: ['Julián', 'Sofi', 'Fede'], pie: 'Participantes:',
  }, (g, t, p) => {
    const q = V9.tema(g), z = 164, lh = z * 1.14, P = p.nombres.flatMap((s, i) => i ? [0.6, '<', 0.01, s] : [s]), k = tecleo(P, t - 0.25, { vel: 2.2, duda: false }), fin = 0.25 + k.fin, R = V9.renglones(k.s || ' ', 940, z, 600).L, N = p.quien.slice(0, 3), tt = N.map((_, i) => fin + 0.55 + i * 0.42), n = N.length - tt.filter(v => t >= v).length, u = t - (tt.filter(v => t >= v).pop() ?? 99)
    tx(g, p.titulo, 540, 320, 72, q.gr, 'c', 500); g.circ(540, 500, 108, q.hond); V9.icono(g, 'camara', 540, 498, 112, q.gr)
    R.forEach((l, i) => tx(g, l.s, 72, 736 + i * lh, z, q.tx, 'i', 600)); if (k.s === '') tx(g, 'Nombre', 90, 736, z, q.ph, 'i', 600)
    if (t < fin + 0.5) { const l = k.s ? R[R.length - 1].s : ''; cursor(g, 72 + an(l, z, 600), 736 + (k.s ? R.length - 1 : 0) * lh, z, t < 0.25 ? t : k.u) }
    g.rect(72, 1036, 936, 4, 2, q.ac)
    const w = an(p.pie, 72); tx(g, p.pie, 72, 1130, 72, q.gr); g.en(72 + w + 60, 1130, { s: 1 + 0.4 * sin(PI * cl(u / 0.3)) }, () => tx(g, String(n), 0, 0, 92, q.tx, 'c', 600))
    N.forEach((v, i) => { const x = 190 + i * 350, o = 1 - pr(t, tt[i], 0.2); asoma(g, v, x, 1310, 116, null, { tf: tt[i] }); tx(g, v, x, 1476, 58, q.tx, 'c', 400, o) })
  })

  // Solo administradores: el grupo entero para él solo
  pieza('r-grupo-solo-admin', {
    pal: 'campo', hold: 6.8, que: 'Prende «solo administradores», festeja el silencio y al rato le pesa', opcion: 'solo administradores', quien: ['Fede', 'Sofi'], ruido: ['jajaja', 'quién abrió el excel?'], a: 'por fin silencio', b: 'demasiado silencio',
  }, (g, t, p) => {
    const tq = 1.35, on = pr(t, tq, 0.22, 'sua'), q = V9.tema(g), Y = 1440, z = min(140, entra(p.a, 950, 140)), zb = min(108, entra(p.b, 810, 108)), t2 = 4.9
    V9.fondoChat(g); let y = 560; p.quien.slice(0, 2).forEach((n, i) => { const o = { grupo: n, s: 84, an: 940 }; y = V9.wa(g, p.ruido[i], 60, y, { ...o, t0: i ? 0.75 : 0.2, tf: tq + 0.15 + 0.12 * (1 - i), sale: 'repliega' }).y1 + 34 })
    // el interruptor: lo único que se toca
    g.rect(60, 290, 960, 190, 60, '#ffffff'); tx(g, p.opcion, 116, 385, entra(p.opcion, 640, 82), q.tx); g.rect(790, 330, 184, 110, 55, col('#d3d7da', '#34c759', on)); g.circ(mix(845, 919, on), 385, 46, '#ffffff')
    const b = V9.renglon(g, Y, { s: z, fondo: false, pasos: [p.a], escribe: 1.95, vel: 1.9, envia: t < 1.95 ? undefined : true, sb: 1, visto: false }), env = b.envia ?? 99, y2 = b.y0 - 80, sube = pr(t, t2, 0.28) * (zb * 2.08 + 30)
    if (t >= env) { V9.wa(g, p.a, 1010, y2 - sube, { yo: true, v: 'b', s: zb, an: 960, t0: env, visto: false }); if (t >= t2) g.recorta(c => c.rect(0, 0, 1080, b.y0 - z * 0.24), () => V9.wa(g, p.b, 1010, y2 + zb * 2.08 + 30 - sube, { yo: true, v: 'b', s: zb, an: 960, visto: false })) }
    V9.dedo(g, [[1.0, [760, 440]], [1.3, [890, 400]]], { toca: tq, tf: 1.6 })
  })

  // ══ VENTANA ══
  // Las reglas del grupo, tachadas de a una
  pieza('r-grupo-info', {
    pal: 'negro-wa', hold: 6.4, que: 'La ficha del grupo: el rotulador tacha cada regla que nadie cumplió y rodea la única que sí', nombre: 'Setters', sub: 'Reglas del grupo', reglas: ['contestar en el día', 'cargar los datos', 'avisar si faltás', 'no mandar stickers'], mano: 'esta sí',
  }, (g, t, p) => {
    const q = V9.tema(g), tt = [1.2, 1.95, 2.55], n = p.reglas.length, H = 168, z = min(92, ...p.reglas.map(s => entra(s, 800, 92))), fin = 3.7
    V9.captura(g, 540, 930, 960, 1400, { r: -0.05, fondo: '#ffffff', t0: 0.05 }, b => {
      V9.cara(g, '', 190, b.y0 + 170, 92, { tipo: 'grupo' }); tx(g, p.nombre, 326, b.y0 + 132, entra(p.nombre, 640, 118, 700), q.tx, 'i', 700); ['Julián', 'Sofi', 'Fede', 'Pau'].forEach((v, i) => V9.cara(g, v, 356 + i * 70, b.y0 + 238, 34))
      g.rect(b.x0, b.y0 + 330, b.w, 26, 0, '#f0eee9'); tx(g, p.sub, 116, b.y0 + 446, 62, q.gr)
      p.reglas.forEach((s, i) => { const y = b.y0 + 590 + i * H, w = an(s, z), ult = i === n - 1; if (i) g.rect(116, y - H / 2, 804, 2, 0, q.ln); tx(g, s, 116, y, z, ult || t < tt[i] + 0.3 ? q.tx : '#8a9196'); V9.rotula(g, caja(116, y - z * 0.5, w, z), ult ? { t0: fin, c: '#1f8f4e', lw: 13, m: 20 } : { t0: tt[i], d: 0.3, tipo: 'tacha', c: '#ff3b30', lw: 13, sem: i }) })
      V9.aMano(g, p.mano, 700, b.y0 + 594 + n * H, { s: 150, c: '#1f8f4e', t0: fin + 0.65 })
    })
  })

  // Entran por abajo, salen por arriba, siempre son cuatro
  pieza('r-grupo-enlace', {
    pal: 'verde', hold: 6.6, que: 'Con el mismo enlace entran nombres por abajo mientras se van los de arriba; la lista siempre mide lo mismo', titulo: '4 participantes', enlace: 'Invitar con el enlace', quien: ['Julián', 'Sofi', 'Fede', 'Pau', 'Rocío', 'Teo', 'Marta', 'Iván', 'Luca', 'Ana'], sale: 'salió', entra: 'se unió',
  }, (g, t, p) => {
    const q = V9.tema(g), N = p.quien, tt = [1.3, 2.25, 2.95, 3.5, 3.95, 4.35].slice(0, max(0, N.length - 4)), k = tt.reduce((a, v) => a + V9.empuja(t, v, 0.44), 0), H = 236, z = 96
    V9.captura(g, 540, 930, 930, 1380, { r: 0.045, fondo: '#ffffff' }, b => {
      const y0 = b.y0 + 420
      g.recorta(c => c.rect(b.x0, y0, b.w, H * 4), () => N.forEach((n, i) => { const y = y0 + (i - k + 0.5) * H; if (y < y0 - H || y > y0 + H * 4.6) return; const va = tt[i] != null && t >= tt[i] - 0.38, lle = i > 3 ? tt[i - 4] : null, s = va ? p.sale : lle != null && t >= lle ? p.entra : ''; g.en(0, 0, { o: va ? 0.45 : 1 }, () => { V9.cara(g, n, 222, y, 82); tx(g, n, 344, y, z, q.tx, 'i', 500) }); tx(g, s, 966, y, 60, va ? '#d7263d' : q.ac, 'd', 500); if (i) g.rect(344, y - H / 2, 640, 2, 0, q.ln) }))
      g.rect(b.x0, b.y0, b.w, 420, 0, '#ffffff'); const a = entra(p.titulo, 780, 112, 700); tx(g, p.titulo, 140, b.y0 + 130, a, q.tx, 'i', 700); g.circ(222, b.y0 + 312, 62, q.bot); V9.icono(g, 'mas', 222, b.y0 + 312, 78, '#ffffff', { lw: 2.4 }); tx(g, p.enlace, 344, b.y0 + 312, entra(p.enlace, 620, 74), q.ac, 'i', 500)
      V9.rotula(g, caja(140, b.y0 + 130 - a * 0.42, an(p.titulo, a, 700), a * 0.84), { t0: 5.05, c: '#0b1014', lw: 13, m: 24 })
    })
  })

  // ══ MONTÓN ══
  // El mismo mensaje de todas las mañanas
  pieza('r-grupo-novedades', {
    pal: 'verde', hold: 6.4, que: 'El mismo «novedades?» de todos los días hasta rodear la respuesta de siempre; se cae todo y mañana arranca de nuevo', a: 'novedades?', dias: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], b: 'ahora|te *digo', c: 'mañana',
  }, (g, t, p) => {
    const cae = 3.75, n = p.dias.length
    V9.titular(g, p.b, 540, 960, { s: 210, t0: 1.5, modo: 'foco', sel: 2.5 })
    V9.monton(g, { t0: 0.1, n: 28, dur: 1.9, alto: [140, 200], prop: 3.7, aire: 40, giro: 6, vari: n, hueco: { x: 540, y: 960, w: 800, h: 390 }, cae, dib: (g, i, w, h) => V9.wa(g, p.a, 0, 0, { a: 'c', v: 'c', yo: true, visto: false, s: min(h * 0.45, entra(p.a, w * 0.56, h * 0.45)), an: w * 1.4, hora: p.dias[i] }) })
    V9.wa(g, p.a, 1020, 1330, { yo: true, s: entra(p.a, 560, 110), hora: p.c, t0: 5.0, visto: false, an: 980 })
  })

  // Una pila de «ok» y abajo de todo, el dato
  pieza('r-grupo-ok', {
    pal: 'verde-hondo', hold: 6.4, que: 'Una pila de respuestas de una sílaba; se vacía de golpe y queda la única que decía algo', cortas: ['ok', 'dale', 'va', 'sí', 'listo', 'joya', 'ya', 'okk'], a: 'Tomás agendó|el *jueves',
  }, (g, t, p) => {
    const cae = 3.2, S = 60, H = 128, C = p.cortas
    // hileras desde el piso: cada burbuja cae y se apoya sobre las de abajo
    const L = g.memo('ok:' + C.join(), () => { const R = [], anc = C.map(s => V9.wa(g, s, 0, 0, { s: S, solo: true, visto: false }).w); for (let f = 0, i = 0; f < 11; f++) { let x = -60 + 70 * rnd(f, 1) + (f > 8 ? 260 * rnd(f, 2) : 0); while (x < 1090 - (f > 8 ? 240 : 0)) { const j = floor(rnd(i, 5) * C.length), w = anc[j]; R.push({ j, yo: rnd(i, 6) > 0.5, x: x + w / 2, y: 1862 - f * (H - 14) + 12 * (rnd(i, 7) - 0.5), r: 0.16 * (rnd(i, 8) - 0.5), z: rnd(i, 9), w }); x += w + 6; i++ } } R.forEach((e, i) => { e.t = 0.1 + 2.1 * (i / R.length) ** 0.8 + 0.12 * e.z }); return R })
    const uno = (e, i) => { const u = t - e.t; if (u < 0) return; let y = mix(-160, e.y, pr(u, 0, 0.42, 'in2')) - 9 * sin(PI * cl((u - 0.42) / 0.16)), r = e.r * pr(u, 0.2, 0.3); if (t > cae) { const k = max(0, (t - cae) / 0.75 - 0.12 * e.z); y += 2300 * k ** 2.67; r += (i % 2 ? 1 : -1) * 0.14 * k; if (y > 2050) return } const w = e.w + 60, sp = g.sprite(`ok${C[e.j]}|${+e.yo}`, w + 40, H + 50, () => { const c = g.c; c.save(); c.shadowColor = 'rgba(0,0,0,0.28)'; c.shadowBlur = 16 * g.k; c.shadowOffsetY = 4 * g.k; V9.wa(g, C[e.j], (w + 40) / 2, (H + 50) / 2, { a: 'c', v: 'c', s: S, yo: e.yo, visto: false, tema: 'claro' }); c.restore() }); g.en(e.x, y, { r }, () => g.pega(sp, -(w + 40) / 2, -(H + 50) / 2)) }
    const m = floor(L.length * 0.46), k = pr(t, cae + 0.2, 0.75, 'inout'), u = t - L[m].t, zf = entra(p.a.split('|').reduce((a, b) => a.length > b.length ? a : b), 800, 132)
    L.forEach((e, i) => { if (Math.hypot((e.x - 610) / 1.9, e.y - 1240) > 95) uno(e, i) })
    if (u > 0) g.en(mix(610, 540, k), mix(mix(-200, 1240, pr(u, 0, 0.42, 'in2')), 960, k), { s: mix(S / zf, 1, k), r: mix(-0.05, 0, k) }, () => V9.wa(g, p.a, 0, 0, { a: 'c', v: 'c', s: zf, an: 1000, tema: 'claro', sel: cae + 1.25 }))
  })

  // Todos los que se fueron, y arriba de todo, quién lo armó
  pieza('r-grupo-salieron', {
    pal: 'gris', hold: 6.6, que: 'Los avisos de los que se fueron tapan la pantalla; el dedo sube hasta el primero: el grupo lo creaste vos', quien: ['Julián', 'Teo', 'Rocío', 'Iván', 'Marta', 'Luca', 'Pau', 'Ana', 'Bruno', 'Flor', 'Dani', 'Inés', 'Pablo', 'Lola'], a: 'salió del grupo', b: 'creaste|este *grupo',
  }, (g, t, p) => {
    const N = 30, H = 146, y0 = 240, f = 3.2, at = i => 0.15 + 2.5 * (i / N) ** 0.5, n = (() => { let c = 0; while (c < N && t >= at(c)) c++; return c })()
    // el chat empuja hacia arriba con cada aviso; después, la mano lo lleva al principio de todo
    let baja = 0; for (let i = 0; i < n; i++) if (y0 + i * H > 1690) baja += H * pr(t, at(i), 0.12)
    const s = mix(baja, -1010, pr(t, f, 1.15, 'io5'))
    for (let i = 0; i < n; i++) { const y = y0 + i * H - s; if (y > -100 && y < 2020) V9.sistema(g, `${p.quien[i % p.quien.length]} ${p.a}`, 540, y, { s: 72, app: 'wa', t0: at(i), entra: 'pega' }) }
    if (s < 0) V9.titular(g, p.b, 540, y0 - 480 - s, { s: 214, an: 880, sel: f + 1.75 })
    V9.dedo(g, [[f - 0.1, [800, 620]], [f + 0.42, [812, 1420]]], { toca: f, tf: f + 0.45 })
  })

  // Demasiados grupos
  pieza('r-grupo-grupos', {
    pal: 'verde-hondo', hold: 6.4, que: 'Grupos con nombres casi iguales que se amontonan; el dedo levanta uno, después otro, y no sabe dónde lo dijo', grupos: ['Ventas', 'Ventas nuevo', 'Ventas OK', 'Ventas 2', 'Setters', 'Setters bis', 'Ventas real', 'Equipo'], b: '¿en cuál|lo *dije?',
  }, (g, t, p) => {
    const n = p.grupos.length, hu = { x: 540, y: 960, w: 820, h: 400 }, F = ['#4e7d6a', '#7e93a8', '#b5705a', '#5a6480', '#a78445', '#3e5a4a', '#8a6a86', '#6d7479']
    const dib = (g, i, w, h) => { g.rect(-w / 2, -h / 2, w, h, h * 0.3, '#ffffff'); g.circ(-w / 2 + h * 0.5, 0, h * 0.35, F[i % 8]); V9.icono(g, 'personas', -w / 2 + h * 0.5, 0, h * 0.4, '#ffffff', { lw: 2.1 }); tx(g, p.grupos[i], -w / 2 + h * 1.02, 0, entra(p.grupos[i], w - h * 1.3, h * 0.42, 600), '#0b1014', 'i', 600) }
    const M = V9.monton(g, { t0: 0.1, n: 30, dur: 1.7, alto: [116, 160], prop: 3.4, giro: 6, aire: 40, vari: n, hueco: hu, dib })
    V9.titular(g, p.b, 540, 960, { s: 210, t0: 1.9, modo: 'foco', sel: 4.75, cs: { cur: '#ffffff', selO: 0.28 } })
    // tres paradas: va, frena arriba de uno, y no toca
    const cerca = (x, y) => M.L.reduce((a, e) => Math.hypot(e.x - x, e.y - y) < Math.hypot(a.x - x, a.y - y) ? e : a), tt = [2.3, 3.0, 3.65, 4.2, 5.2], ex = 1 + 0.013 * max(0, t - 0.1), d = [[260, 600], [800, 1330], [780, 560], [330, 1340]].map(([x, y]) => { const e = cerca(x, y); return { e, x: hu.x + (e.x - hu.x) * ex, y: hu.y + (e.y - hu.y) * ex } })
    // la ficha que tiene el dedo encima se levanta y tapa a las vecinas; al irse vuelve a su lugar
    d.forEach(({ e, x, y }, j) => { const k = pr(t, tt[j] - 0.12, 0.2, 'out5') * (1 - pr(t, tt[j + 1] - 0.38, 0.2)); if (k > 0) g.en(mix(x, cl(x, 330, 750), k), y, { r: e.r * (1 - k), s: mix(1, 168 * 1.05 / e.h, k) }, () => { g.rect(-e.w / 2, -e.h / 2 + 10, e.w, e.h, e.h * 0.3, `rgba(0,0,0,${0.3 * k})`); dib(g, M.L.indexOf(e) % n, e.w, e.h) }) })
    V9.dedo(g, d.map(({ x, y }, j) => [tt[j], [cl(x, 330, 750) + 40, y + 24]]), { tf: 5.0, r: 62 })
  })

  // ══ REPARTO ══
  // La pregunta da la vuelta entera
  pieza('r-grupo-ronda', {
    pal: 'escena', hold: 7, que: 'Burbujas en ronda: la pregunta del medio le toca a cada una, que se la pasa a la de al lado hasta volver a vos', dia: 'reunión', a: 'quién lo sigue?', dicen: ['yo no', 'ni yo', 'hoy no', 'yo menos', 'y vos?'],
  }, (g, t, p) => {
    const Q = [[262, 1725, 128, 1], [232, 1140, 100, 1], [540, 830, 84, 1], [838, 1140, 100, -1], [815, 1725, 128, -1]], tt = [1.1, 1.85, 2.5, 3.1, 3.95], i = tt.filter(v => t >= v).length - 1
    g.rect(-20, 580, 1120, 1380, 0, g.P.sf); g.elip(540, 1270, 580, 530, col(g.P.sf, '#000000', 0.07))
    V9.titular(g, p.dia, 540, 360, { s: 220 })
    const una = j => { const [x, y, s, l] = Q[j], ya = t >= tt[j]; V9.personaje(g, ya ? p.dicen[j] : '', x, y, { s: ya ? entra(p.dicen[j], 310, s) : s, c: '#ffffff', yo: l < 0, visto: false, ...(ya ? {} : { mudo: [0.18] }), golpe: [tt[j], l], poses: j === 4 ? 'parado' : [[0, 'parado'], [tt[j] + 0.8, 'flojo', 0.4]] }) }
    una(2); una(1); una(3)
    // la del medio se vuelve hacia quien le toca
    const dx = [0, -70, -76, 0, 76, 70], X = 540 + tt.reduce((a, v, j) => a + (dx[j + 1] - dx[j]) * pr(t, v - 0.22, 0.22, 'sua'), 0), gi = (X - 540) / 76 * 0.06
    g.en(X, 1415, { r: gi }, () => V9.personaje(g, p.a, 0, 0, { s: entra(p.a, 740, 108), c: '#e0fbd4', t0: 0.25, poses: [[0, 'parado'], [tt[4] + 1.0, 'flojo', 0.5]], golpe: i === 4 ? [tt[4] + 0.05, 1] : undefined }))
    una(0); una(4)
  })

  // Cambian las sillas, la pila no
  pieza('r-grupo-silla', {
    pal: 'escena-domingo', hold: 6.8, que: 'Cuatro sillas: en cada corte falta uno y los demás se corren; la pila de mensajes sigue en el mismo lugar', meses: ['enero', 'marzo', 'mayo', 'julio'], quien: ['Julián', 'Sofi', 'Fede', 'Pau'], pila: ['hola?', 'info', 'sigue?', 'precio?', 'hola, info', 'estás?'], b: 'quién sigue?',
  }, (g, t, p) => {
    const tt = [0, 1.5, 2.8, 4.0], i = tt.filter(v => t >= v).length - 1, piso = 1010, X = j => 165 + j * 250, c = '#6d5834', q = p.quien
    V9.titular(g, p.meses[i], 72, 390, { a: 'i', s: 236 }); V9.piso(g, piso)
    for (let j = 0; j < 4; j++) { const x = X(j); g.elip(x, piso + 66, 110, 12, 'rgba(0,0,0,0.14)'); for (const d of [-78, 60]) { g.rect(x + d, piso - 300, 18, 250, 0, col(c, '#000000', 0.12)); g.rect(x + d, piso - 60, 18, 126, 0, col(c, '#000000', 0.22)) } g.rect(x - 78, piso - 290, 156, 70, 8, c); g.rect(x - 98, piso - 84, 196, 30, 8, c) }
    // el que estaba primero ya no está; el resto se corre un lugar
    q.slice(i).forEach((n, j) => { const k = i ? pr(t, tt[i] + 0.12, 0.4, 'sua') : 1, ult = i === 3 && t >= 5.1, x = mix(X(j + 1), X(j), k); V9.personaje(g, ult ? p.b : n, ult ? max(x, 225) : x, piso - 84 - 40 * sin(PI * k), { s: ult ? entra(p.b, 330, 72) : entra(n, 172, 62), c: '#ffffff', sombra: false, poses: [[0, 'sentado'], ...(ult ? [[5.1, 'parado', 0.14]] : [])] }) })
    const M = [[250, 1540, -0.05, 4], [560, 1550, 0.03, 0], [830, 1540, 0.04, 3], [400, 1420, 0.05, 2], [700, 1424, -0.04, 5], [555, 1302, 0.03, 1]]; g.elip(540, 1548, 430, 20, 'rgba(0,0,0,0.16)')
    for (const [x, y, r, k] of M) g.en(x, y, { r }, () => V9.personaje(g, p.pila[k % p.pila.length], 0, 0, { s: 64, c: k % 2 ? '#f6f2e8' : '#ffffff', sombra: false, poses: 'flojo' }))
  })

  // Del otro lado de la puerta están todos
  pieza('r-grupo-paredes', {
    pal: 'escena-noche', hold: 6.8, que: 'Pregunta por los leads del lado de afuera; adentro se ríen de otra cosa, se abre la puerta y se callan', a: 'che, los leads|de ayer?', risa: ['jajaja', 'jaja', 'jajajaja'], b: 'eh, sí,|los leads',
  }, (g, t, p) => {
    const piso = 1470, X = 790, W = 450, Hp = 740, ab = 2.75, calla = 3.8, habla = 4.75, luz = '#e6c27e', rie = t < calla, k = pr(t, ab, 0.45, 'sua')
    const adentro = () => [[X - 104, piso - 210, 58, 1], [X + 92, piso - 220, 58, 0], [X, piso - 20, 82, 2]].forEach(([x, y, z, j]) => { const di = j === 2 && t >= habla, sal = rie ? abs(sin(t * 11 + j * 1.3)) * 22 : 0; g.en(x, y - sal, { r: rie ? 0.07 * sin(t * 13 + j * 2) : 0 }, () => V9.personaje(g, di ? p.b : p.risa[j], 0, 0, { s: di ? entra(p.b.split('|').reduce((a, b) => a.length > b.length ? a : b), 310, 78) : entra(p.risa[j], 310, z), c: '#ffffff', yo: true, visto: false, sombra: !rie, ...(rie || di ? {} : { mudo: [0.22] }), golpe: di ? [habla, 1] : undefined })) })
    V9.piso(g, piso)
    // la ventanita de arriba de la puerta: se los ve pasar de alegres, fuera de foco
    g.rect(X - W / 2 - 27, 350, W + 54, 360, 0, '#0a0f0d'); g.recorta(c => c.rect(X - W / 2, 377, W, 306), () => { g.rect(X - W / 2, 377, W, 306, 0, luz); g.borroso(4, () => [[X - 90, 0], [X + 70, 2]].forEach(([x, j]) => { const y = 496 + j * 72 - (rie ? abs(sin(t * 11 + j)) * 46 : -420 * pr(t, calla, 0.2, 'in2')); g.en(x, y, { r: rie ? 0.09 * sin(t * 13 + j * 2) : 0 }, () => V9.wa(g, p.risa[j], 0, 0, { a: 'c', v: 'c', s: entra(p.risa[j], 260, 92), c: '#ffffff', cola: false })) })) })
    const tiem = rie && t < ab ? 3 * sin(t * 48) * max(0, sin(t * 6)) : 0
    g.en(tiem, 0, {}, () => V9.puerta(g, X, piso, { w: W, h: Hp, bisagra: 'd', abre: k * 0.96, luz, dentro: () => adentro() }))
    if (k <= 0) g.rect(X - W / 2, piso - 8, W, 10, 0, luz)
    V9.personaje(g, p.a, 300, piso + 60, { s: entra(p.a.split('|')[0], 440, 78), yo: true, visto: false, poses: [[0, 'parado'], [1.7, 'apoyado', 0.35], [ab, 'parado', 0.18]], golpe: [0.35, 1] })
  })
}
