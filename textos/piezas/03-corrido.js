{ const { pieza, familia, voz, renglones, compas, est, pon, largoT, ajusta, perfil, letras, enCapa, sangra, ya, bz, pr, mix, cl } = V9, { sin, PI, min, max, exp } = Math
  familia('corrido', 'Subtítulo corrido', 'El subtítulo que acompaña varios segundos seguidos y sirve para cualquier frase')

  // ── lo común del archivo ──
  const Y = 1290, PEND = 0.58 /* lo que todavía no se dijo */, CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.27) => CRECE(cl((t - t0) / d))
  // toda la capa se imprime de una vez con una sombra floja debajo: en la remera negra no se ve, en un plano claro sostiene al blanco
  const sub = (n, def, fn) => pieza(n, 'corrido', { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => { const c = g.c; c.save(); c.shadowColor = 'rgba(13,15,24,.62)'; c.shadowBlur = 24 * g.k; enCapa(g, () => fn(g, t, p, D)); c.restore() })
  const lee = s => { let i = 0; return renglones(s).map(l => l.map(w => ({ ...w, i: i++ }))) }           // renglones de palabras numeradas
  const entre = (a, b, k) => ({ s: mix(a.s, b.s, k), w: mix(a.w, b.w, k), an: mix(a.an, b.an, k), ls: mix(a.ls, b.ls, k), sx: mix(a.sx ?? 1, b.sx ?? 1, k) })
  const por = (st, k) => ({ ...st, s: st.s * k })
  // renglón de palabras sueltas, cada una con su letra: [{ T, st, o, c, dy, aire }]
  const aire = ws => 0.25 * min(...ws.map(w => w.st.s)), ancho = (ws, e = aire(ws)) => ws.reduce((a, w, i) => a + largoT(w.T, w.st) + (i ? e : 0) + (w.aire ?? 0), 0)
  const tira = (g, x, base, ws, o = {}) => { const e = o.esp ?? aire(ws); let X = x - ancho(ws, e) * (o.a === 'i' ? 0 : o.a === 'd' ? 1 : 0.5); return ws.map(w => { const l = largoT(w.T, w.st), r = { x0: X, x1: X + l, cx: X + l / 2 }; pon(g, w.T, X, base + (w.dy ?? 0), w.st, { o: w.o, c: w.c }); X += l + e + (w.aire ?? 0); return r }) }
  const entra = (filas, an = 940) => min(1, ...filas.map(ws => an / ancho(ws)))                           // cuánto achicar para que entre el renglón más largo
  const paso = s => est('paso', { s }), fuerte = (s, an = 125) => est('fuerte', { s, an })

  // 1 · la frase apagada se enciende con una ola corta; la marcada engorda y corre a las vecinas
  sub('t-corrido-ola', { hold: 3.7, que: 'La frase está apagada y cada palabra se enciende con una ola corta; la marcada engorda y empuja', a: ['cada vez que|se va uno,', 'volvés a|#empezar'] }, (g, t, p) => {
    voz(g, 540, Y, p.a, { s: 138, t0: 0.15, paso: 1.2, pausa: 0.25, pend: PEND })
  })

  // 2 · el peso va siempre en la palabra que se está diciendo
  sub('t-corrido-pesa', { hold: 3.4, que: 'Cada palabra entra gruesa y se afina en cuanto llega la próxima', a: 'le pagás por|escribir lo mismo|#todo_el_día' }, (g, t, p) => {
    voz(g, 540, Y, p.a, { modo: 'pesa', s: 124, t0: 0.1, paso: 1.35 })
  })

  // 3 · un solo renglón que corre a la izquierda: la palabra que suena está siempre en el centro
  sub('t-corrido-riel', { hold: 4.2, que: 'Un renglón que se desliza: la palabra que suena está en el centro y lo dicho sale afinándose', a: 'primero saluda, después pregunta y al final #agenda' }, (g, t, p) => {
    const ws = lee(p.a).flat(), T = compas(ws, { t0: 0.15, paso: 1.4 }), z = 150, n = ws.length
    const q = ws.map((w, i) => { const e = va(t, T[i] - 0.05), b = i < n - 1 ? va(t, T[i + 1] - 0.05) : 0, G = ajusta(w.T, w.v === '#' ? fuerte(z * 1.6) : fuerte(z * 1.12, 105), 900); return { T: w.T, st: entre(entre(paso(z * 0.86), G, e), est('bajito', { s: z * 0.86, w: 220, an: 78 }), b), o: ya(t, T[i]) ? 1 : PEND } })
    const e = z * 0.3; let X = 0, c = 0; if (n > 1) q[n - 2].aire = va(t, T[n - 1] - 0.05, 0.4) * max(0, 560 - largoT(q[n - 1].T, q[n - 1].st) / 2 - e) // la última se queda sola
    q.forEach((w, i) => { const l = largoT(w.T, w.st), cx = X + l / 2; c = i ? mix(c, cx, va(t, T[i] - 0.08, 0.32)) : cx; X += l + e + (w.aire ?? 0) })
    sangra(g, () => tira(g, 540 - c, Y + 50, q, { a: 'i', esp: e }))
  })

  // 4 · abajo lo que se dice; al empezar otro renglón sube, se angosta y queda en fina
  sub('t-corrido-pisos', { hold: 4.6, que: 'Dos pisos fijos: abajo lo que se dice, arriba lo último dicho, angosto y en fina', a: ['el lead escribe', 'a las once', 'tu setter lo lee', '#mañana'] }, (g, t, p) => {
    let a = 0.1; const L = p.a.map(s => { const ws = lee(s).flat(), T = compas(ws, { t0: a, paso: 1.3 }); a = T.fin + 0.2; return { ws, T } })
    L.forEach(({ ws, T }, j) => { const m = j < L.length - 1 ? va(t, L[j + 1].T[0] - 0.2, 0.36) : 0, sig = L[j + 2]; if (!ya(t, T[0] - 0.05) || (sig && ya(t, sig.T[0] - 0.2))) return
      const dicho = ws.map((w, i) => ({ T: w.T, st: w.v === '#' ? entre(paso(150), fuerte(235), va(t, T[i] - 0.04)) : est('paso', { s: 158, w: 560 }), o: ya(t, T[i]) ? 1 : PEND })), k = min(1, 940 / ancho(ws.map(w => ({ T: w.T, st: w.v === '#' ? fuerte(235) : est('paso', { s: 158, w: 560 }) }))))
      tira(g, 540, mix(1450, 1240, m), dicho.map(w => ({ ...w, st: entre(por(w.st, k), est('bajito', { s: 126, w: 320, an: 75 }), m) }))) })
  })

  // 5 · el grosor no cambia: el ancho de cada palabra es lo que dura en la voz
  sub('t-corrido-dura', { hold: 4.4, que: 'El grosor no cambia nunca: cada palabra se ensancha mientras dura en la voz', a: 'lo dejó pensando|un #ratito' }, (g, t, p) => {
    const F = lee(p.a), ws = F.flat(), T = compas(ws, { t0: 0.15, paso: 1.7 }), dur = i => i < ws.length - 1 ? T[i + 1] - T[i] : 1.5
    const st = (w, k) => ({ s: w.v === '#' ? 236 : 128, w: 640, ls: -0.03, an: mix(75, 75 + 50 * cl(dur(w.i) / 0.5), k), sx: w.v === '#' ? mix(0.8, 1.12, k) : 1 }), k = entra(F.map(l => l.map(w => ({ T: w.T, st: st(w, 1) }))))
    F.forEach((l, j) => tira(g, 540, 1235 + j * (175 * k + 56), l.map(w => ({ T: w.T, st: por(st(w, cl((t - T[w.i]) / dur(w.i))), k), o: ya(t, T[w.i]) ? 1 : PEND }))))
  })

  // 6 · cada palabra entra un escalón más gruesa que la anterior
  sub('t-corrido-sube', { hold: 3.6, que: 'La frase gana volumen de punta a punta: cada palabra entra más gruesa que la anterior y ninguna baja', a: 'hoy uno, mañana|otro y el lunes|#todos' }, (g, t, p) => {
    const F = lee(p.a), n = F.flat().length, T = compas(F.flat(), { t0: 0.1, paso: 1.4 }), st = i => { const f = i / (n - 1); return { s: mix(126, 142, f) * (i === n - 1 ? 1.9 : 1), w: mix(200, 900, f), an: mix(84, 120, f), ls: -0.03 } }
    const k = entra(F.map(l => l.map(w => ({ T: w.T, st: st(w.i) })))); let b = 1160
    F.forEach((l, j) => { const z = max(...l.map(w => st(w.i).s)) * k; if (j) b += z * 0.74 + 36; tira(g, 540, b, l.map(w => ({ T: w.T, st: por(entre({ ...st(max(0, w.i - 1)), s: st(w.i).s }, st(w.i), pr(t, T[w.i] + 0.05, 0.16, 'expo')), k), o: ya(t, T[w.i]) ? 1 : 0 }))) })
  })

  // 7 · arranca gruesa y ancha y se queda sin voz: lo último es un hilo contra el margen derecho
  sub('t-corrido-baja', { hold: 3.6, que: 'Arranca gruesa y ancha y se queda sin voz, hasta que lo último es un hilo a la derecha', a: 'te iba a|escribir pero|se me hizo|tarde' }, (g, t, p) => {
    const F = lee(p.a), m = F.length - 1, n = F.flat().length, T = compas(F.flat(), { t0: 0.05, paso: 1.4 }); let b = 1208 // el primer renglón queda debajo del mentón
    F.forEach((l, j) => { const f = m ? j / m : 0, z = mix(166, 122, f), st = i => { const q = i / (n - 1); return { s: z, w: mix(900, 240, q), an: mix(125, 80, q), ls: -0.03 } }, k = entra([l.map(w => ({ T: w.T, st: st(w.i) }))], 900), W = ancho(l.map(w => ({ T: w.T, st: por(st(w.i), k) }))); if (j) b += z * k * 0.9
      tira(g, 75 + (935 - W) * f, b, l.map(w => ({ T: w.T, st: por(st(w.i), k), o: ya(t, T[w.i]) ? 1 : 0 })), { a: 'i' }) })
  })

  // 8 · de a una, con el borde izquierdo clavado: solo se nota cuánto mide cada una
  sub('t-corrido-una', { hold: 3.3, que: 'Una palabra por vez con el borde izquierdo clavado: las cortas apretadas, las largas abiertas', a: 'tu lead ya le compró a otro' }, (g, t, p) => {
    const ws = lee(p.a).flat(), n = ws.length, T = compas(ws, { t0: 0, paso: 1.7 }); let i = 0; ws.forEach((_, j) => { if (ya(t, T[j])) i = j })
    const fin = i === n - 1, L = [...ws[i].T].length, st = ajusta(ws[i].T, fuerte(300, fin ? 125 : 75 + 10 * min(5, L - 1)), 880), k = fin ? va(t, T[i] + 0.05, 0.6) : pr(t, T[i], 0.12, 'expo')
    pon(g, ws[i].T, 100, 1395, { ...st, an: mix(75, st.an, k), sx: fin ? mix(1, max(1, 880 / largoT(ws[i].T, st)), k) : 1 })
  })

  // 9 · la chica se apoya siempre a la misma altura y la grande entra pegada debajo, a todo el ancho
  sub('t-corrido-pares', { hold: 4.4, que: 'De a dos: la chica siempre a la misma altura y la grande pegada debajo; el par cambia por corte', a: ['contestás|#rápido', 'agendás|#hoy', 'vendés|#tranquilo'] }, (g, t, p) => {
    const d = [0, 1.25, 2.4]; let i = 0; p.a.forEach((_, j) => { if (ya(t, d[j] ?? 2.4 + 1.15 * (j - 2))) i = j }); const u = t - (d[i] ?? 2.4 + 1.15 * (i - 2)), [a, b = []] = lee(p.a[i])
    const chica = a.map(w => ({ T: w.T, st: paso(130) })), ka = entra([chica], 900); tira(g, 90, 1186, chica.map(w => ({ ...w, st: por(w.st, ka) })), { a: 'i' })
    if (!b.length || !ya(u, 0.32)) return
    const T = b.map(w => w.T).join(' '), st = fuerte(100); st.s = min(350, 9e4 / largoT(T, st)); const k = pr(u, 0.35, 0.2, 'expo'), q = { ...st, w: mix(480, st.w, k), an: mix(80, st.an, k) }
    pon(g, T, 84, 1222 + perfil(T, st).top * st.s, q)
  })

  // 10 · avanza por sílabas: cada una salta a su lugar a la velocidad en que se pronuncia
  sub('t-corrido-silabas', { hold: 3.8, que: 'Avanza por sílabas: cada una salta a su lugar y la palabra larga se arma como se pronuncia', a: 'no es ma·gia,|es se·gui·#mien·to' }, (g, t, p) => {
    let u = 0.1; const F = String(p.a).split('|').map(l => l.trim().split(/\s+/).map(w => { const S = w.split('·').map(s => { const f = s[0] === '#', r = { T: s.replace('#', ''), f, t: u }; u += 0.2; return r }); u += /[,.;:]$/.test(w) ? 0.45 : 0.06; return S }))
    const st = s => s.f ? fuerte(200, 112) : est('paso', { s: 164, w: 620, an: 90 }), W = l => l.reduce((a, S, i) => a + (i ? 38 : 0) + S.reduce((x, s) => x + largoT(s.T, st(s)) + st(s).ls * st(s).s, 0), 0)
    F.forEach((l, j) => { const k = min(1, 940 / W(l)); let X = 540 - W(l) * k / 2; l.forEach(S => { S.forEach(s => { const q = por(st(s), k), v = t - s.t, e = pr(v, 0, 0.24, 'out2'); if (ya(v, 0)) pon(g, s.T, X, 1220 + j * 176 - sin(PI * e) * 64 + (1 - e) * 44, q); X += largoT(s.T, q) + q.ls * q.s }); X += 38 * k }) })
  })

  // 11 · un renglón arriba de la cabeza: cada palabra cuelga del borde y se recoge a su altura
  sub('t-corrido-techo', { hold: 3.2, que: 'El subtítulo se muda arriba de la cabeza: cada palabra cuelga del borde del cuadro y se recoge a su altura', a: ['esto te pasa', 'si tenés un', '#setter'] }, (g, t, p) => {
    let a = 0.05; const L = p.a.map(s => { const ws = lee(s).flat(), T = compas(ws, { t0: a, paso: 1.45 }); a = T.fin + 0.1; return { ws, T } }); let i = 0; L.forEach((l, j) => { if (ya(t, l.T[0])) i = j })
    const { ws, T } = L[i], q = ws.map(w => ({ T: w.T, st: w.v === '#' ? fuerte(220) : est('paso', { s: 180, w: 620 }) })), k = entra([q], 930), base = 306
    sangra(g, () => tira(g, 540, base, q.map((w, j) => { const st = por(w.st, k), alto = perfil(w.T, st).top * st.s; return { T: w.T, st: { ...st, sy: mix(base / alto + 0.2, 1, va(t, T[j] + 0.03, 0.3)) }, o: ya(t, T[j]) ? 1 : 0 } })))
  })

  // 12 · cada renglón arranca donde terminó la primera palabra del anterior
  sub('t-corrido-peldanos', { hold: 3.5, que: 'El párrafo baja como escalera: cada renglón arranca donde terminó la primera palabra del de arriba', a: 'abrí un chat,|bajá todo|y #mirá' }, (g, t, p) => {
    const F = lee(p.a), T = compas(F.flat(), { t0: 0.1, paso: 1.5 }), z = 150, m = F.length, st = w => w.v === '#' ? fuerte(z * 1.25) : est('paso', { s: z, w: 520 }), xs = [0]
    F.forEach((l, j) => xs.push(xs[j] + largoT(l[0].T, st(l[0])) + z * 0.25)); const k = min(1, 940 / max(...F.map((l, j) => xs[j] + ancho(l.map(w => ({ T: w.T, st: st(w) }))))))
    // la primera de cada renglón se descuelga del de arriba: crece hacia abajo, con el borde superior quieto
    F.forEach((l, j) => tira(g, 70 + xs[j] * k, 1165 + j * min(z * k * 1.04, 360 / (m - 1 || 1)), l.map(w => { const q = por(st(w), k), e = w === l[0] && j ? mix(0.12, 1, va(t, T[w.i], 0.3)) : 1; return { T: w.T, st: { ...q, sy: e }, dy: -(1 - e) * perfil(w.T, q).top * q.s, o: ya(t, T[w.i]) ? 1 : 0 } }), { a: 'i' }))
  })

  // 13 · la marcada se desinfla y el bulto recorre el renglón letra por letra hasta la próxima marcada
  sub('t-corrido-traga', { hold: 4.2, que: 'La marcada se desinfla y el bulto que deja viaja letra por letra hasta la próxima marcada', a: '#vos hacés el reel|y los chats|los lee #otro' }, (g, t, p) => {
    const F = lee(p.a), ws = F.flat(), n = ws.length, T = compas(ws, { t0: 0.2, paso: 1.5 }), z = 168; let c = 0
    const C = ws.map(w => { const r = { a: c, b: c + w.T.length }; c = r.b + 1; return r }); let pos = (C[0].a + C[0].b - 1) / 2; ws.forEach((w, i) => { if (i) pos = mix(pos, (C[i].a + C[i].b - 1) / 2, pr(t, T[i] - 0.12, 0.34, 'sua')) })
    const env = ws.map((w, i) => w.v !== '#' ? 0 : va(t, T[i] - 0.04) * (i < n - 1 && ws.slice(i + 1).some(q => q.v === '#') ? 1 - va(t, T[i + 1] - 0.08) : 1)), solo = cl(1 - max(...env)) // lo que viaja es lo que la marcada soltó
    const st = est('paso', { s: z, an: 92 }), tope = F.map(l => l.map(w => ({ T: w.T, st: w.v === '#' ? fuerte(z * 1.5) : { ...st, an: 98 } }))), k0 = entra(tope)
    F.forEach((l, j) => { const k = min(k0 * 1.3, entra([tope[j]])), T0 = l.map(w => w.T).join(' '), de = C[l[0].i].a, dueño = []; l.forEach((w, x) => { if (x) dueño.push(l[x - 1]); for (const _ of w.T) dueño.push(w) })
      letras(g, T0, 540, 1165 + j * 170 - z * k * 0.35, por(st, k), i => { const w = dueño[i], e = env[w.i], b = max(e, solo * exp(-(((de + i - pos) / 1.5) ** 2))); return { w: mix(450, 880, b), an: mix(92, 125, b), s: 1 + (e >= b ? 0.5 : 0.3) * b, o: ya(t, T[w.i]) ? 1 : PEND } }) })
  })

  // 14 · cinco palabras sin aire en medio segundo, un silencio, y la que sigue entra ancha y calma
  sub('t-corrido-apura', { hold: 5, que: 'Cinco palabras pasan angostas y sin aire en medio segundo; silencio, y la que sigue entra ancha y calma', a: '>contratás >formás|>corregís >reclamás|>perseguís', b: 'y recién ahí|#vendés' }, (g, t, p) => {
    if (t < 1.5) { const F = lee(p.a); let b = 1085; return F.forEach(l => { const q = l.map(w => ({ T: w.T, st: est('apurada', { s: 100, w: 880 }) })), z = min(270,100 * 930 / ancho(q, 9)); b += z * 0.75 + 12; tira(g, 75, b, l.map((w, i) => ({ T: w.T, st: por(q[i].st, z / 100), o: ya(t, 0.05 + 0.1 * w.i) ? 1 : 0 })), { a: 'i', esp: 0.09 * z }) }) }
    const F = lee(p.b), T = compas(F.flat(), { tt: [2.1, 2.35, 2.75, 3.25] }), st = w => w.v === '#' ? fuerte(230) : est('paso', { s: 128 }), k = entra(F.map(l => l.map(w => ({ T: w.T, st: st(w) }))))
    F.forEach((l, j) => tira(g, 540, 1200 + j * 215, l.map(w => { const q = por(st(w), k), e = pr(t, T[w.i], 1, 'out2'); return { T: w.T, st: w.v === '#' ? { ...q, an: mix(78, q.an, e), w: mix(560, 880, e) } : q, o: ya(t, T[w.i]) ? 1 : 0 } })))
  })

  // 15 · dos tintas en la misma oración: el que habla tiene la suya encendida y la del otro baja
  sub('t-corrido-dostintas', { hold: 3.9, que: 'En la misma oración, lo del lead va en manteca y fina y lo tuyo en blanco; el que habla enciende su tinta', a: 'me pone ~lo_pienso|y le pregunto|#qué_piensa' }, (g, t, p) => {
    const F = lee(p.a), ws = F.flat(), T = compas(ws, { t0: 0.1, paso: 1.7 }), otro = w => w.v === '~'; let h = 0; ws.forEach((w, i) => { if (i && otro(w) !== otro(ws[i - 1])) h = mix(h, otro(w) ? 1 : 0, va(t, T[i] - 0.05, 0.25)) })
    const st = (w, h) => otro(w) ? est('bajito', { s: 176, w: mix(270, 340, h), an: mix(88, 102, h) }) : w.v === '#' ? fuerte(216) : est('paso', { s: 146, w: mix(640, 330, h) }); let b = 1165
    F.forEach((l, j) => { const k = entra([l.map(w => ({ T: w.T, st: st(w, otro(w) ? 1 : 0) }))]), z = max(...l.map(w => st(w, 0).s)) * k; if (j) b += z * 0.74 + 48; tira(g, 540, b, l.map(w => ({ T: w.T, st: por(st(w, h), k), c: otro(w) ? g.P.ac : g.P.tx, o: !ya(t, T[w.i]) ? 0 : otro(w) ? mix(0.85, 1, h) : mix(1, 0.6, h) }))) })
  })

  // 16 · la fuerte de una frase no se va: la siguiente se arma alrededor
  sub('t-corrido-hereda', { hold: 5, que: 'La palabra fuerte no se va: queda quieta en su lugar y la frase siguiente se arma a su alrededor', a: 'arrancá por|los #chats', b: 'esos #chats|no los abre nadie' }, (g, t, p) => {
    const A = lee(p.a), B = lee(p.b), Ta = compas(A.flat(), { t0: 0.1, paso: 1.5 }), t1 = Ta.fin + 0.55, Tb = compas(B.flat(), { t0: t1, paso: 1.5 }), es = w => w.v === '#', st = w => es(w) ? fuerte(236) : est('paso', { s: 134 }), q = l => l.map(w => ({ T: w.T, st: st(w) }))
    const con = F => F.find(l => l.some(es)) || F[F.length - 1], izq = l => ancho(q(l.slice(0, l.findIndex(es)))) + 34, k = entra([...A, ...B].map(q)), eje = con(A).find(es), w = largoT(eje.T, st(eje)) * k, i0 = max(izq(con(A)), izq(con(B))) * k, X = 540 - (i0 + w) / 2 + i0, base = 1325
    const pinta = (F, T, tf) => { const m = F.indexOf(con(F)); F.forEach((l, j) => { const tr = l.map(v => ({ T: v.T, st: por(st(v), k), o: ya(t, T[v.i]) && t < tf ? 1 : 0, dy: 26 * Math.sign(j - m) * (1 - pr(t, T[v.i], 0.14, 'out')) * -1 })); if (j === m) return tira(g, X - 34 * k, base, tr.filter((_, i) => !es(l[i])), { a: 'd' }); tira(g, 540, j < m ? base - 200 * k - (m - 1 - j) * 140 * k : base + (j - m) * 150 * k, tr) }) }
    if (t < t1) pinta(A, Ta, 99); else pinta(B, Tb, 99)
    const e = va(t, Ta[eje.i] - 0.02), f = fuerte(236 * k); if (ya(t, Ta[eje.i])) pon(g, eje.T, X, base, { ...f, w: mix(480, f.w, e), an: mix(90, f.an, e) })
  })

  // 17 · el silencio se ve: el renglón se abre lo que dura la pausa y se cierra cuando llega lo que faltaba
  sub('t-corrido-hueco', { hold: 4.8, que: 'El silencio se ve: el renglón se abre por el medio lo que dura la pausa y se cierra con la palabra que faltaba', a: 'le mandé el precio|y después #nada' }, (g, t, p) => {
    const F = lee(p.a), ws = F.flat(), T = compas(ws, { t0: 0.1, paso: 1.3 }), m = ws.findIndex(w => w.v === '#'), t0 = T[m] ?? 9, t1 = t0 + 1.3; for (let i = max(0, m); i < ws.length; i++) T[i] += 1.3
    const st = (w, e = 1) => w.v === '#' ? entre(paso(140), fuerte(214, 112), e) : paso(140), abre = pr(t, t0 - 0.05, 1.25, 'out2') * (1 - va(t, t1 - 0.06, 0.2)), e = va(t, t1 - 0.04, 0.22)
    F.forEach((l, j) => { const k = entra([l.map(w => ({ T: w.T, st: st(w) }))]), q = l.map(w => ({ T: w.T, st: por(st(w, e), k), o: ya(t, T[w.i]) ? 1 : PEND })), i = l.findIndex(w => w.v === '#'); if (i > 0) q[i - 1].aire = abre * (944 - ancho(q)); tira(g, 540, 1200 + j * 185, q) })
  })

  // 18 · palabras en fina y signos en la voz más gruesa: marcan el compás como palmas
  sub('t-corrido-coma', { hold: 3.8, que: 'Las palabras van en fina y los signos enormes: comas y puntos caen como golpes de palma', a: 'lee, pregunta,|anota, sigue.' }, (g, t, p) => {
    const F = lee(p.a), T = compas(F.flat(), { t0: 0.05, paso: 1.5 }), z = 150, fina = est('bajito', { s: z, w: 300 }), sg = fuerte(z * 2.7), corta = w => /^(.*?)([.,;:!?…]*)$/.exec(w.T).slice(1), cae = w => T[w.i] + 0.34
    const W = l => l.reduce((a, w, i) => { const [x, s] = corta(w); return a + largoT(x, fina) + (s ? largoT(s, sg) + 14 : 0) + (i ? 34 : 0) }, 0)
    F.forEach((l, j) => { const k = min(1, 940 / W(l)); let X = 540 - W(l) * k / 2, dy = 0; l.forEach(w => { const u = t - cae(w); if (corta(w)[1] && u >= 0) dy = max(dy, 20 * exp(-u * 16)) })
      l.forEach(w => { const [x, s] = corta(w), u = t - cae(w), b = 1200 + j * 220; if (ya(t, T[w.i])) pon(g, x, X, b + dy, por(fina, k)); X += largoT(x, fina) * k + 14 * k; if (s) { const c = largoT(s, sg) * k; if (ya(u, 0)) g.en(X + c / 2, b - 20, { s: 1 + 1.3 * exp(-u * 26) }, () => pon(g, s, -c / 2, 20, por(sg, k))); X += c } X += 34 * k }) })
  })

  // 19 · la caja no se mueve: adentro, la palabra que se dice se abre y aprieta a las de su renglón
  sub('t-corrido-caja', { hold: 4.4, que: 'Bloque de ancho fijo: la palabra que se dice se abre y las de su renglón se aprietan para seguir llenando la caja', a: 'tu marca tardó años|y se juega|en un #chat' }, (g, t, p) => {
    const F = lee(p.a), ws = F.flat(), n = ws.length, T = compas(ws, { t0: 0.15, paso: 1.7 }), A = 910; let b = 1085
    F.forEach(l => { const s = min(240, 100 * A / ancho(l.map(w => ({ T: w.T, st: est('paso', { s: 100, w: 640, an: 98 }) }))), 1e4), esp = s * 0.2; b += s * 0.74 + 34
      const q = l.map(w => { const e = va(t, T[w.i] - 0.05) * (w.i < n - 1 ? 1 - va(t, T[w.i + 1] - 0.05) : 1); return { T: w.T, st: { s, w: mix(ya(t, T[w.i]) ? 520 : 480, 880, e), an: mix(l.length > 1 ? 82 : 98, 125, e), ls: -0.03 }, o: ya(t, T[w.i]) ? 1 : PEND } }), f = (A - esp * (l.length - 1)) / ancho(q, 0)
      tira(g, 85, b, q.map(w => ({ ...w, st: { ...w.st, sx: f } })), { a: 'i', esp }) })
  })

  // 20 · la palabra que no entra se corta con guion, espera, y el pedazo que falta cae abajo mucho más grueso
  sub('t-corrido-guion', { hold: 4.6, que: 'La palabra que no entra se corta con guion, espera un tiempo y el pedazo que falta cae abajo mucho más grueso', a: 'la venta se te va|en ese des-|#pués' }, (g, t, p) => {
    const F = lee(p.a), ws = F.flat(), T = compas(ws, { t0: 0.1, paso: 1.4 }); ws.forEach((w, i) => { if (i && /-$/.test(ws[i - 1].T)) for (let j = i; j < ws.length; j++) T[j] += 0.75 })
    const st = w => w.v === '#' ? fuerte(400) : est('paso', { s: 140 }); let b = 1130
    F.forEach((l, j) => { const q = l.map(w => ({ T: w.T, st: st(w) })), k = min(1, 930 / ancho(q)), z = max(...q.map(w => w.st.s)) * k, cae = l.some(w => w.v === '#'), u = t - T[l[0].i], e = pr(u, 0, 0.26, 'in2'), alto = perfil(q[0].T, q[0].st).top * z, kc = cae ? mix(0.35, 1, e) : 1; if (j) b += cae ? alto + 46 : z * 0.95
      tira(g, 540, b - (1 - kc) * alto, l.map((w, i) => ({ T: w.T, st: { ...por(q[i].st, k * kc), /* sale de debajo del guion y crece hacia el piso */ ...(cae && { w: mix(450, 880, e), an: mix(90, q[i].st.an, e) }) }, o: ya(t, T[w.i]) ? 1 : 0 }))) })
  })
}
