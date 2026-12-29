{ const { familia, escalon, palabra, cita, cinta, banda, barre, cortes, fila, letras, enCapa, pon, est, ajusta, largoT, sinMarcas, remarca, cae, imprenta, temblor, bz, ya, pr, mix, cl, col, caja } = V9, { min, max, floor, ceil } = Math
  familia('replica', 'La objeción y la respuesta', 'Dos voces sin burbujas: la fina es del otro, la gruesa es de la persona')

  // capa: sombra ancha y baja detrás de la letra suelta, como en las demás familias. Sobre la remera no se ve; en un plano claro sostiene la voz fina
  const pieza = (n, fam, def, fn) => V9.pieza(n, fam, def, !def.sobre || def.que.startsWith('Banda') ? fn : (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.62)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })

  // En `def` la marca va una vez por turno ('~está caro'); estas la pasan a cada palabra
  const marca = m => s => s.split('|').map(l => l.replace(/[~#]/g, '').trim().split(/\s+/).map(w => m + w).join(' ')).join('|'), fina = marca('~'), gruesa = marca('#')
  const CR = bz(0.4, 0, 0.1, 1), crece = (t, t0, d = 0.3) => CR(cl((t - t0) / d)), IZ = 65, DE = 1015
  // sobre el plano la voz del otro lleva un punto más de cuerpo que «bajito» (290): si no, se pierde encima de un fondo claro
  const baja = o => est('bajito', { w: 350, ...o }), otro = (g, s, x, y, o) => escalon(g, x, y, fina(s), { otro: true, a: 'i', sg: 'borde', an: 950, voces: g.p.sobre ? { bajito: { w: 350 } } : undefined, ...o })
  const desde = (g, x, y, s, fn) => g.en(x, y, { s }, () => g.en(-x, -y, {}, fn))
  const llena = (T, st, an) => { const q = { ...st, s: 100 }; return { ...q, s: 100 * an / largoT(T, q) } } // cuerpo con el que T mide justo `an`

  // La respuesta cae y le saca el lugar: la objeción sube un renglón para no quedar abajo
  pieza('t-replica-turno', 'replica', { pal: 'plano', sobre: true, hold: 3.8, que: 'Voz: la objeción entra fina a la izquierda, medio segundo de nada y la respuesta cae gruesa a la derecha y la empuja un renglón', a: '~¿no se nota|que es una IA?', b: 'leé el chat' }, (g, t, p) => {
    otro(g, p.a, IZ, 1185 + 115 * (1 - crece(t, 1.5, 0.15)), { s2: 132, alto: 250, tt: [0.05, 0.17, 0.27, 0.6, 0.72, 0.82, 0.96] })
    if (ya(t, 1.6)) desde(g, DE, 1510, cae(t, 1.6, 1.25), () => palabra(g, p.b, DE, 1425, { a: 'd', s: 230, an: 860, t0: 1.6 }))
  })

  // La última palabra se va diciendo letra por letra y el palo de la «n» la corta por la mitad
  pieza('t-replica-pisa', 'replica', { pal: 'plano', sobre: true, hold: 3, que: 'Voz: la respuesta entra antes de que el otro termine y le corta la última palabra por la mitad', a: '~pero mi rubro|es distinto', b: 'no' }, (g, t, p) => {
    const L = sinMarcas(p.a).split('|'), ws = L.pop().split(' '), u = ws.pop(), pre = ws.length ? ws.join(' ') + ' ' : '', n = ceil([...u].length / 2), st = baja({ s: min(140, llena(pre + [...u].slice(0, n).join(''), baja(), 480).s) }), x = IZ + largoT(pre, st), tl = 0.72, tn = tl + 0.12 + n * 0.075
    const xc = x + largoT([...u].slice(0, n).join(''), st) - 0.16 * st.s, dx = temblor(t, tn, 0.07, 0.2) * st.s
    g.en(dx, 0, {}, () => { otro(g, L.join('|'), IZ, 1165, { s2: 140, tt: [0.05, 0.24, 0.36] }); if (ya(t, tl - 0.14)) pon(g, pre, IZ, 1395, st, { c: g.P.ac })
      g.recorta(q => q.rect(0, 1200, ya(t, tn) ? xc : 1080, 300), () => pon(g, [...u].slice(0, cl(floor((t - tl) / 0.075) + 1, 0, n)).join(''), x, 1395, st, { c: g.P.ac })) })
    palabra(g, p.b, xc - 6, 1470 - 0.35 * 400, { a: 'i', s: 400, an: DE - xc, t0: tn })
  })

  // Tres intentos en el mismo sitio, cada uno con menos voz; la respuesta entra una vez y no se toca
  pieza('t-replica-afloja', 'replica', { pal: 'plano', sobre: true, hold: 4.2, que: 'Voz: la objeción se repite cada vez más fina y angosta; la respuesta es una sola y no se mueve', a: ['~está caro', '~es caro', '~medio caro'], b: '¿contra|qué?' }, (g, t, p) => {
    const tt = [0, 1.5, 2.35], V = [{ s: 200, w: 480, an: 122 }, { s: 160, w: 370, an: 100 }, { s: 128, w: 280, an: 78 }, { s: 114, w: 220, an: 75 }], i = ya(t, tt[2]) ? 2 : ya(t, tt[1]) ? 1 : 0, k = pr(t, tt[i] + 0.35, 0.5, 'sua'), v = {}
    for (const c in V[0]) v[c] = mix(V[i][c], mix(V[i][c], V[i + 1][c], 0.55), k)
    const T = sinMarcas(p.a[i]); pon(g, T, IZ, 1205, ajusta(T, baja(v), 950), { c: g.P.ac })
    escalon(g, DE, 1388, gruesa(p.b), { a: 'd', s: 215, an: 900, sg: [0, 1], alto: 290, tt: [0.72, 0.9] })
  })

  // «caro» no se mueve: cambia de dueño. Lo que tenía adelante se va y lo que dice la persona entra atrás
  pieza('t-replica-misma', 'replica', { pal: 'plano', sobre: true, hold: 4.2, que: 'Relevo: la palabra clave queda en su sitio, engorda, y todo lo que la rodea cambia a favor de la persona', a: '~me parece', b: 'caro', c: 'es contestar tarde' }, (g, t, p) => {
    const T = sinMarcas(p.b), tc = 1.55, k = crece(t, tc, 0.26), A = ajusta(T, baja({ s: 340 }), 900), B = { ...ajusta(T, est('fuerte', { s: 340 }), 900) }, st = {}
    for (const c of ['s', 'w', 'an', 'ls']) st[c] = mix(A[c], B[c], k)
    if (!ya(t, tc)) otro(g, p.a, IZ, 1130, { s2: 140, alto: 150, tt: [0.05, 0.2] })
    if (ya(t, 0.5)) pon(g, T, IZ, 1385, st, { c: ya(t, tc) ? g.P.tx : g.P.ac })
    escalon(g, IZ + 6, 1470, p.c, { a: 'i', s2: 112, an: 940, tt: [2, 2.12, 2.6] })
  })

  // Diecinueve letras a las apuradas contra una sílaba que se abre hasta ocupar el pecho
  pieza('t-replica-corta', 'replica', { pal: 'plano', sobre: true, hold: 3.4, que: 'Voz: una pregunta larguísima pasa apurada en tres renglones; la respuesta es una sílaba que ocupa todo el pecho', a: ['¿y si escribe', 'a las tres', 'de la mañana?'], b: 'sí' }, (g, t, p) => {
    if (!ya(t, 1.35)) escalon(g, IZ, 1300, p.a.map(s => '>' + s.trim().replace(/\s+/g, '_')), { a: 'i', s: 172, sg: [0, 0.35, 1], an: 950, alto: 410, seca: true, voces: { apurada: { w: 380 } }, colores: p.a.map(() => g.P.ac), tt: [0, 0.27, 0.52] })
    if (ya(t, 1.62)) { const w = mix(330, 950, pr(t, 1.64, 0.26, 'expo')); fila(g, p.b, 540 - w / 2, 540 + w / 2, 1110, 385) }
  })

  // Él queda en el medio: arriba lo que le dicen, en el pecho lo que contesta. El giro está en la última palabra
  pieza('t-replica-techo', 'replica', { pal: 'plano', sobre: true, hold: 4.6, que: 'Escalón: lo que dice el otro va encima de la cabeza y la respuesta en el pecho; la última palabra crece y le da vuelta el sentido', a: '~prefiero contratar gente', b: 'yo también, para|#vender' }, (g, t, p) => {
    otro(g, p.a, IZ, 225, { s2: 100, alto: 200, tt: [0.05, 0.32, 0.62] })
    const u = sinMarcas(p.b).split(/[\s|]+/).length - 1
    escalon(g, DE, 1290, remarca(p.b, { [u]: '' }), { a: 'd', s2: 118, sg: [1, 1], an: 950, tt: [1.35, 1.47, 1.95, 2.1], pasa: [2.75, remarca(p.b, { [u]: '#' }), { s: 270 }] })
  })

  // Las tres excusas se juntan sin aire; la respuesta nace como raya abajo y las prensa contra el techo
  pieza('t-replica-pila', 'replica', { pal: 'plano', sobre: true, hold: 3.6, que: 'Voz: tres peros se apilan sin aire y una respuesta ancha los achata a los tres contra el renglón de arriba', a: ['~no tengo tiempo', '~ahora no', '~el mes que viene'], b: 'por eso' }, (g, t, p) => {
    const T = p.a.map(sinMarcas), z = min(126, ...T.map(s => llena(s, baja(), 940).s)), st = baja({ s: z }), y0 = 1100, lh = 0.84 * z, al = 0.75 * z + lh * (T.length - 1) + 0.2 * z, Y = mix(1500, 1222, imprenta(t, 1.75, 0.3)), k = min(1, (Y - 14 - y0) / al)
    g.en(0, y0, { sy: k }, () => T.forEach((s, i) => { if (ya(t, 0.05 + i * 0.36)) pon(g, s, IZ, 0.75 * z + i * lh, st, { c: g.P.ac }) }))
    fila(g, p.b, IZ, DE, Y, 1500 - Y)
  })

  // Una columna a cada lado de la cabeza. La pregunta insiste; la respuesta es la misma y se estira hasta medir lo que mide su cara
  pieza('t-replica-lados', 'replica', { pal: 'plano', sobre: true, hold: 3.8, que: 'Escalón: cada voz tiene un costado de la cabeza; la pregunta insiste y la misma respuesta se estira de arriba abajo', a: ['~¿bot?', '~¿ni|un|poco?'], b: 'no' }, (g, t, p) => {
    const i = +ya(t, 1.6), Q = p.a.map(s => sinMarcas(s).split(/[\s|]+/)), z = min(96, ...Q.flat().map(s => llena(s, baja({ an: 80, w: 430 }), 186).s)), st = baja({ s: z, an: 80, w: 430, sy: 2 }) // las dos preguntas, del mismo cuerpo
    Q[i].forEach((T, j) => { if (ya(t, i ? 1.6 + j * 0.16 : 0.05)) pon(g, T, 48, 370 + (1.5 + j * 1.95) * z, st, { c: g.P.ac }) })
    if (!ya(t, 0.7)) return; const L = [...p.b], n = L.length, h = mix(125, 620 / n - 12, crece(t, 2.5, 0.3)); L.forEach((ch, j) => fila(g, ch, 902, 1042, 370 + j * (h + 14), h))
  })

  // La misma franja, dos dueños: al contestar cambia de tintas y de lado en el mismo fotograma
  pieza('t-replica-franja', 'replica', { pal: 'plano', sobre: true, hold: 4.8, que: 'Banda: los dos hablan en la misma franja; cuando contesta la persona, las tintas se dan vuelta y el texto pasa de izquierda a derecha', a: '~¿me van a|bloquear la cuenta?', b: 'no, si le habla|#distinto|a cada uno' }, (g, t, p) => {
    const tc = 2, m = ya(t, tc)
    banda(g, { pal: m ? 'manteca-n' : 'manteca', y: 1300, al: 420, t0: 0 }, c => m ? escalon(g, DE, c.cy, p.b, { a: 'd', s: 190, s2: 96, an: 950, alto: 350, sg: [1, 1, 1], tt: [tc, tc + 0.14, tc + 0.24, tc + 0.36, tc + 0.7, tc + 1.15, tc + 1.25, tc + 1.4] })
      : otro(g, p.a, IZ, c.cy, { s2: 114, alto: 330, voces: undefined, tt: [0.12, 0.24, 0.36, 0.62, 0.86, 0.98] }))
  })

  // La franja se parte y abajo aparece lo que la frase tapaba
  pieza('t-replica-parte', 'replica', { pal: 'plano', sobre: true, hold: 4.6, que: 'Banda: la franja con la frase del lead se parte en dos; arriba queda lo que escribió, abajo se abre lo que quiso decir', a: 'ahora no puedo', b: 'no vi para qué|#sirve' }, (g, t, p) => {
    const tp = 1.6, a = pr(t, 0, 0.45), k = pr(t, tp, 0.3, 'expo'), y0 = mix(1300 - 130 * a, 1090, k), y1 = mix(1300 + 130 * a, 1535, k), m = mix(1372, 1240, k), s = 11 * k
    const T = () => cita(g, 128, mix(1300, 1163, k), p.a, { s: min(113, llena(p.a, est('bajito'), 830).s), an: 860, tt: [0.15, 0.4, 0.55] })
    if (!ya(t, tp)) return cinta(g, y0, y1, 'manteca', T)
    cinta(g, y0, m - s, 'manteca', T); cinta(g, m + s, y1, 'vino', () => escalon(g, DE, 1391, p.b, { a: 'd', s: 215, s2: 88, an: 950, alto: 225, sg: [0, 1], tt: [tp + 0.35, tp + 0.47, tp + 0.6, tp + 0.72, tp + 1.05] }))
  })

  // Las dos frases miden lo mismo al píxel: cambia el peso, no el tamaño de lo que ocupa
  pieza('t-replica-traduce', 'replica', { pal: 'plano', sobre: true, hold: 3.8, que: 'Relevo: un bloque barre la frase del otro y debajo queda la misma idea dicha en serio, con el mismo ancho exacto', a: ['lo que dice', 'lo que piensa'], b: ['~lo hablo en casa', 'no me cerró'] }, (g, t, p) => {
    const tc = 1.75, m = ya(t, tc), base = 1410, A = sinMarcas(p.b[0]), B = sinMarcas(p.b[1]), sA = llena(A, baja(), 940), sB = llena(B, est('fuerte', { an: 96 }), 940)
    escalon(g, IZ, 1185, p.a[+m], { a: 'i', s2: 104, tt: [0] })
    if (ya(t, 0.45)) pon(g, m ? B : A, 70, base, m ? sB : sA, { c: m ? g.P.tx : g.P.ac })
    barre(g, caja(66, base - 0.76 * max(sA.s, sB.s), 1014, base + 0.2 * max(sA.s, sB.s)), tc, { d: 0.13, m: 0 })
  })

  // Un carril para cada uno. La última pregunta se queda sola y espera
  pieza('t-replica-pingpong', 'replica', { pal: 'plano', sobre: true, hold: 4.4, que: 'Voz: seis turnos de una palabra, de lado a lado y cada vez más juntos; al último nadie le contesta', a: ['~contraté', '¿y?', '~igual', '¿otro?', '~otro', '¿y?'] }, (g, t, p) => {
    const tt = [0, 0.8, 1.35, 1.75, 2.05, 2.28], n = tt.filter(v => ya(t, v)).length, vacio = 2.28 + 0.5
    p.a.forEach((s, i) => { if (i >= n || i + 2 <= n - 1) return; const T = sinMarcas(s)
      if (i % 2) palabra(g, T, DE, 1395, { a: 'd', s: 270, an: 920, t0: tt[i] }); else if (!ya(t, vacio)) pon(g, T, IZ, 1230, ajusta(T, baja({ s: 200 }), 940), { c: g.P.ac }) })
  })

  // Arrancan pegadas con la misma palabra; se separan cuando dejan de querer lo mismo
  pieza('t-replica-juntos', 'replica', { pal: 'plano', sobre: true, hold: 4.4, que: 'Voz: las dos voces arrancan a la vez con la misma palabra, una fina y otra gruesa, y se separan en el final', a: '~necesito más leads', b: 'necesito|#contestar|los que hay' }, (g, t, p) => {
    const [u, ...r] = sinMarcas(p.a).split(' '), [B1, B2, B3] = sinMarcas(p.b.replace(/#/g, '')).split('|'), k = crece(t, 1.05, 0.34), st = baja({ s: min(116, llena(sinMarcas(p.a), baja(), 945).s) }), ya1 = mix(1290, 1132, k), yb = mix(1400, 1250, k), q = ajusta(B1, est('fuerte', { s: 126, an: 108 }), 940)
    pon(g, u, IZ, ya1, st, { c: g.P.ac }); if (ya(t, 0.62)) pon(g, r.join(' '), IZ + largoT(u + ' ', st), ya1, st, { c: g.P.ac })
    pon(g, B1, IZ, yb, q); const z = ajusta(B2, est('fuerte', { s: 200 }), 950); if (B2) palabra(g, B2, IZ, 1404 - 0.35 * z.s, { a: 'i', s: 200, an: 950, t0: 1.45 }); if (B3) escalon(g, IZ + 4, 1488, B3, { a: 'i', s2: 108, an: 940, tt: [2, 2.12, 2.24] })
  })

  // Los signos cambian de frase: la pregunta que hacía el otro ahora la hace la persona
  pieza('t-replica-devuelve', 'replica', { pal: 'plano', sobre: true, hold: 4.4, que: 'Voz: los signos se despegan de la pregunta del otro, bajan engordando y abrazan a la pregunta de la persona', a: '~¿cuánto sale?', b: '¿cuántos|se te caen?' }, (g, t, p) => {
    const lim = s => sinMarcas(s).replace(/[¿?]/g, ''), T = lim(p.a), L = lim(p.b).split('|'), n = L.length - 1, fino = ajusta(sinMarcas(p.a), baja({ s: 144 }), 930), tc = 1.3, c = g.P.ac, w0 = largoT('¿', fino) + fino.ls * fino.s
    const Q = L.map((s, i) => ajusta((i ? '' : '¿') + s + (i === n ? '?' : ''), est('fuerte', { s: 186 }), 950)), W = L.map((s, i) => largoT((i ? '' : '¿') + s + (i === n ? '?' : ''), Q[i])), B = i => 1492 - (n - i) * 156
    if (ya(t, 0.05)) pon(g, T, IZ + w0, 1155, fino, { c })
    const signo = (ch, x0, st1, x1, y1, t0) => { const k = pr(t, t0, 0.5, 'io5'), st = {}; for (const c of ['s', 'w', 'an', 'ls']) st[c] = mix(fino[c], st1[c], k); if (ya(t, 0.05)) pon(g, ch, mix(x0, x1, k), mix(1155, y1, k), st, { c: col(c, g.P.tx, k) }) }
    signo('¿', IZ, Q[0], DE - W[0], B(0), tc); signo('?', IZ + w0 + largoT(T, fino) + fino.ls * fino.s, Q[n], DE - largoT('?', Q[n]), B(n), tc + 0.12)
    let j = 0; L.forEach((s, i) => { let x = DE - W[i] + (i ? 0 : largoT('¿', Q[0]) + Q[0].ls * Q[0].s); s.split(' ').forEach(w => { if (ya(t, tc + 0.55 + j++ * 0.16)) pon(g, w, x, B(i), Q[i]); x += largoT(w + ' ', Q[i]) + Q[i].ls * Q[i].s }) })
  })

  // Cada mensaje llega con menos voz y el silencio de después dura más. A la derecha, nada
  pieza('t-replica-vacio', 'replica', { pal: 'plano', sobre: true, hold: 5.6, que: 'Voz: el lead habla tres veces a la izquierda, con pausas más largas y cada vez menos voz; el lado de la respuesta queda vacío', a: ['~hola', '~¿sigue|el lugar?', '~dejá, gracias'] }, (g, t, p) => {
    const tt = [0, 1.1, 3.1], V = [{ s: 170, w: 560, an: 112 }, { s: 128, w: 380, an: 100 }, { s: 104, w: 260, an: 88 }]; let y = 1085
    p.a.forEach((s, i) => { const L = sinMarcas(s).split('|'), v = V[min(i, 2)], k = pr(t, (tt[i + 1] ?? 9) + 0.1, 0.7, 'sua'); L.forEach(T => { const st = ajusta(T, baja(v), 620); y += st.s * 0.84; if (ya(t, tt[i])) pon(g, T, IZ, y, { ...st, w: mix(st.w, 220, k) }, { c: g.P.ac }) }); y += 16 })
  })

  // Ocupa todo el cuadro hasta que alguien contesta: queda del grosor de una regla
  pieza('t-replica-aplasta', 'replica', { pal: 'vino', hold: 3.6, que: 'Prensa: la objeción llena el cuadro en fina; la respuesta nace en el piso, sube y la deja del grosor de una regla', a: ['~y si suena', '~a bot'], b: 'probalo' }, (g, t, p) => {
    const n = p.a.length, Y = mix(1880, 40 + n * 34, pr(t, 1.6, 0.5, 'io5')), sep = 14, T = p.a.map((_, i) => i ? 0.2 + i * 0.3 : 0); let h = p.a.map((_, i) => i ? 0 : 1); T.forEach((q, j) => { if (j) h = h.map((v, i) => mix(v, i <= j ? 1 / (j + 1) : 0, imprenta(t, q))) })
    let y = 40; const al = Y - 40 - sep * cl((Y - 100) / 300) * n; p.a.forEach((s, i) => { fila(g, s, 40, 1040, y, h[i] * al, { w: 300 }); y += h[i] * al + sep * cl((Y - 100) / 300) }); if (Y < 1879) fila(g, p.b, 40, 1040, Y + 14, 1866 - Y)
  })

  // Plano y contraplano: cada turno es un cuadro, con las tintas y la esquina del que habla
  pieza('t-replica-contraplano', 'replica', { pal: 'tiza', hold: 5, que: 'Voz: cada turno es un cuadro propio; el otro, fino y arriba a la izquierda; la persona, grueso y abajo a la derecha, con las tintas dadas vuelta', a: ['~ya tengo|setter', '¿y quién|lo mira?', '~yo', 'ahí|está'] }, (g, t, p) => {
    const tt = [0, 1.25, 2.75, 3.6]
    cortes(g, p.a.map((s, i) => ({ en: tt[i] ?? tt[3] + (i - 3), dib: () => i % 2 ? escalon(g, 1020, 1330, s.split('|').map(l => '#' + l.trim().replace(/\s+/g, '_')), { a: 'd', s: 460, an: 960, alto: 640, justo: true, tt: [0, 0.3] }) : otro(g, s, 60, 290, { arriba: true, s2: 250, an: 960, tt: [0, 0.18, 0.42] }) })))
  })

  // La duda todavía se está estirando cuando la respuesta ya pasó
  pieza('t-replica-velocidad', 'replica', { pal: 'plano', sobre: true, hold: 4.2, que: 'Voz: la duda se dice lenta, en letra ancha que sigue abriéndose; la respuesta pasa angosta y termina antes que ella', a: '~eeeh,|dejame verlo', b: '¿hoy o mañana?' }, (g, t, p) => {
    const L = sinMarcas(p.a).split('|'), k = pr(t, 0, 3.3, 'lin')
    L.forEach((T, j) => { const n = [...T].length, st = ajusta(T, baja({ s: 134, an: 125, w: 310 }), 780), aire = (930 - largoT(T, st)) / st.s / max(1, n - 1) * (j ? 1 : 0.8), d = j ? 2 / n : 0.13, t0 = j ? 0.85 : 0
      letras(g, T, IZ, (j ? 1305 : 1168) - 0.35 * st.s, st, i => ({ o: ya(t, t0 + i * d) ? 1 : 0, aire: aire * k }), { a: 'i', c: g.P.ac }) })
    const q = llena(p.b, est('apurada'), 940); let x = 70; p.b.split(' ').forEach((w, i) => { if (ya(t, 1.45 + i * 0.09)) pon(g, w, x, 1475, q); x += largoT(w + ' ', q) + q.ls * q.s })
  })

  // La objeción se abre por el medio y le entra lo que le faltaba
  pieza('t-replica-inserta', 'replica', { pal: 'pino', hold: 4.2, que: 'Relevo: la objeción está completa; en el medio se abre un hueco, entra lo que faltaba y la vuelve cierta a medias', a: ['~la IA', '~suena a|robot'], b: 'mal|hecha' }, (g, t, p) => {
    const tc = 1.7, k = crece(t, tc, 0.34), o = { s2: 250, an: 960 }, y0 = mix(800, 330, k), y1 = mix(840, 1240, k)
    if (k > 0) g.recorta(q => q.rect(0, y0 + 20, 1080, max(1, y1 - y0 - 40)), () => escalon(g, 60, mix(820, 785, k), gruesa(p.b), { a: 'i', s: 380, an: 960, justo: true, alto: 760, tt: [tc + 0.04, tc + 0.12] }))
    otro(g, p.a[0], 60, y0 - 92, { ...o, tt: [0, 0.14] }); otro(g, p.a[1], 60, y1, { ...o, arriba: true, tt: [0.42, 0.58, 0.72] })
  })

  // Mientras el otro habla, la persona solo asiente; cuando calla, se queda con todo el ancho
  pieza('t-replica-aja', 'replica', { pal: 'plano', sobre: true, hold: 5.2, que: 'Voz: mientras el otro habla en renglones finos, a la derecha caen asentimientos chiquitos; cuando calla, la respuesta toma todo el ancho', a: ['~vendo bien,', '~pero no llego', '~a los mensajes'], b: 'ajá', c: 'ahí te|#ayudo' }, (g, t, p) => {
    const tt = [0, 1.2, 2], fin = 3.35, st = est('fuerte', { s: 84, an: 100 }); if (ya(t, fin)) return void escalon(g, DE, 1300, p.c, { a: 'd', s: 360, s2: 124, an: 950, sg: [0, 1], tt: [fin, fin + 0.13, fin + 0.4] })
    p.a.forEach((s, i) => { const y = 1200 + i * 128, T = sinMarcas(s); if (ya(t, tt[i])) pon(g, T, IZ, y, ajusta(T, baja({ s: 124 }), 740), { c: g.P.ac }); const ta = tt[i] + 0.62; if (i !== 1 && ya(t, ta)) pon(g, p.b, DE - largoT(p.b, st), y - 60 * (1 - pr(t, ta, 0.13, 'in2')), st) })
  })
}
