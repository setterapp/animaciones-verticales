// 08 · Una sola letra: el protagonista es una letra, una tilde o un signo, y el resto de la palabra le hace lugar
{ const { pieza, familia, letras, pon, est, ajusta, perfil, largoT, escalon, sangra, acostado, enCapa, bz, ya, pr, mix, cl } = V9, { sin, abs, min, max, PI } = Math
  familia('letra', 'Una sola letra', 'Una letra, una tilde o un signo hace todo el trabajo y el resto de la palabra le hace lugar')

  const CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CRECE(cl((t - t0) / d)), QUIETA = Array(12).fill(0), VOCAL = /[aeiouáéíóú]/i
  const letra = (n, def, fn) => pieza('t-letra-' + n, 'letra', def, fn)
  // sobre el plano: sombra ancha y baja detrás de todo; en la remera no se ve, en un plano claro sostiene la letra blanca
  const sobre = (n, def, fn) => letra(n, { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.62)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })
  // la letra sin su signo («ó» → «o», «i» → «ı») y el signo suelto, centrado en (x, y): así la tilde, la virgulilla y el punto se mueven solos
  const pela = ch => ch.normalize('NFD').replace(/\p{M}/gu, '').replace('i', 'ı')
  const signo = (ch, st) => { const a = perfil(ch, st), z = perfil(pela(ch), st).top + 0.015, c = [...a.up.keys()].filter(i => a.up[i] > z); return { x: ((c[0] + c[c.length - 1] + 1) / 2 - 15) * 0.02, an: c.length * 0.02, y: (a.top + z) / 2, z, al: a.top - z } }
  const ponSigno = (g, ch, x, y, st, o = {}) => { const m = signo(ch, st), s = st.s; g.en(x, y, o, () => g.recorta(c => c.rect(-s, -s, 2 * s, s + (m.y - m.z) * s), () => pon(g, ch, -m.x * s, m.y * s, st))) }
  const conSigno = T => max(0, [...T].findIndex(c => pela(c) !== c))

  // cada «s» entra más fina y angosta que la anterior, hasta que la última no cabe
  letra('plural', { pal: 'tiza', hold: 3.8, que: 'A «setter» se le suman eses, una por golpe, cada vez más finas, hasta no caber', a: 'un sueldo|más por|cada', b: 'setters' }, (g, t, p) => {
    escalon(g, 60, 470, p.a, { a: 'i', s2: 158, sg: [0], tt: QUIETA })
    const e = p.b.slice(-1), T = p.b.slice(0, -1), st = { ...ajusta(T, est('apurada', { s: 300 }), 610), sy: 1.7 }, base = 1420; let x = 60 + largoT(T, st) - 0.01 * st.s, t0 = 0.95
    sangra(g, () => { pon(g, T, 60, base, st); for (let i = 0; x < 1080 && i < 12; i++) { const q = { ...st, w: mix(840, 240, min(1, i / 6)), sx: 0.9 * 0.78 ** i }; if (ya(t, t0)) pon(g, e, x + 90 * (1 - pr(t, t0, 0.12)), base, q); x += largoT(e, q) + 7; t0 += max(0.15, 0.42 - i * 0.05) } })
  })

  // la tilde cae como un peso y aplasta su vocal; las demás siguen altas
  letra('tilde', { pal: 'manteca', hold: 3.4, que: 'La tilde cae como un peso sobre la «o» y la aplasta: «llamo» pasa a «llamó»', a: 'y después', b: 'lla|mó' }, (g, t, p) => {
    escalon(g, 60, 340, p.a, { a: 'i', s2: 150, tt: QUIETA })
    const [A, B] = p.b.split('|'), i0 = conSigno(B), sa = ajusta(A, est('fuerte', { s: 600, an: 118 }), 950), s = sa.s, st = ajusta(B, est('fuerte', { s, an: 118 }), 900), ch = [...B][i0], m = signo(ch, st), T0 = 1.25, k = pr(t, T0 + 0.26, 0.14), base = 1430
    pon(g, A, 60, base - 0.87 * st.s, sa); const r = letras(g, [...B].map(pela).join(''), 60, base - st.s * 0.35, st, i => i === i0 ? { sy: mix(1, 0.46, k), sx: mix(1, 1.14, k) } : {}, { a: 'i' }), o = r.letras[i0]
    const techo = base - (m.z - 0.01) * st.s * mix(1, 0.46, k) - m.al * st.s * 0.62; ponSigno(g, ch, o.cx, mix(-260, techo, pr(t, T0, 0.26, 'in2')), st, { s: 1.25 })
  })

  // la virgulilla sale a pasear por encima de todas y vuelve
  letra('ene', { pal: 'vino', hold: 4.8, que: 'La rayita de la «ñ» recorre las otras letras sin decidirse y vuelve a su lugar', a: 'te escribo', b: 'ma|ñana' }, (g, t, p) => {
    escalon(g, 60, 390, p.a, { a: 'i', s2: 168, tt: QUIETA })
    const F = p.b.split('|'), st = ajusta(F.reduce((a, b) => a.length > b.length ? a : b), est('fuerte', { s: 420 }), 955), L = F.flatMap((T, j) => letras(g, [...T].map(c => c === 'ñ' ? 'n' : c).join(''), 60, 1420 - (F.length - 1 - j) * 1.02 * st.s - st.s * 0.35, st, null, { a: 'i' }).letras)
    const n0 = max(0, [...F.join('')].indexOf('ñ')), m = signo('ñ', st), I = [...L.keys()], R = [n0, ...I.filter(i => i > n0), ...I.filter(i => i < n0).reverse()].map(i => [L[i].cx, L[i].base - m.y * st.s]), N = R.length - 1
    // ida a saltitos, con una duda en cada letra; vuelta de un tirón
    const u = max(0, t - 1.1) / 0.33, j = min(N, Math.floor(u)), ida = j >= N ? N : j + pr(u - j, 0, 0.72, 'sua'), T1 = 1.1 + N * 0.33 + 0.35, k = ida * (1 - pr(t, T1, 0.6, 'io5')), a = min(N - 1, Math.floor(k)), f = k - a
    ponSigno(g, 'ñ', mix(R[a][0], R[a + 1][0], f), mix(R[a][1], R[a + 1][1], f) - 0.09 * st.s * sin(PI * f), st, { r: 0.28 * sin(PI * 2 * f) })
  })

  // el punto de la «i» era el punto final
  letra('cae-punto', { pal: 'tiza', hold: 3.4, que: 'El punto de la «i» salta por encima de la última letra y se apoya: era el punto final', a: 'nadie le volvió|a escribir', b: 'fin' }, (g, t, p) => {
    escalon(g, 60, 440, p.a, { a: 'i', s2: 128, sg: [0], tt: QUIETA })
    const T = [...p.b], i0 = max(0, T.lastIndexOf('i')), st = ajusta(p.b, est('fuerte', { s: 640 }), 800), m = signo('i', st), s = st.s, r = letras(g, T.map((c, i) => i === i0 ? 'ı' : c).join(''), 60, 1430 - s * 0.35, st, null, { a: 'i' }), x0 = r.letras[i0].x0 + m.x * s, y0 = r.base - m.y * s, x1 = r.x1 + (0.05 + m.an / 2) * s, y1 = r.base - m.al / 2 * s
    // toma impulso hacia abajo y vuela en parábola
    const T0 = 1.15, baja = 0.035 * s * sin(PI * cl((t - T0) / 0.16)), k = cl((t - T0 - 0.14) / 0.52), h = 0.3 * s, H = y1 - y0, v = 2 * h + 2 * Math.sqrt(h * (h + H))
    ponSigno(g, 'i', mix(x0, x1, k), y0 + baja * (k ? 0 : 1) - v * k + (v + H) * k * k, st)
  })

  // una coma gigante entre las dos palabras y la frase dice lo contrario
  letra('coma', { pal: 'bermellon', hold: 3.6, que: '«no volvió»: cae una coma gigante, separa las dos palabras y dice lo contrario', a: 'no volvió', b: ',' }, (g, t, p) => {
    const [A, ...q] = p.a.split(' '), B = q.join(' '), sa = ajusta(A, est('fuerte', { s: 540, an: 110 }), 610), sb = ajusta(B, est('fuerte', { s: 400 }), 960), T0 = 1.3, k = pr(t, T0 + 0.24, 0.2), base = 800, sc = est('fuerte', { s: 1150 }), x = 60 + largoT(A, sa)
    pon(g, A, 60, base, sa); pon(g, B, 60, base + 0.8 * sb.s + 40 + 250 * k, sb)
    if (ya(t, T0)) sangra(g, () => pon(g, p.b, x, mix(-150, base, pr(t, T0, 0.26, 'in2')), sc))
  })

  // las dos «l» son paredes; el resto queda a sus pies
  letra('eles', { pal: 'tiza', hold: 3.6, que: 'Las dos «l» de «llamadas» crecen hasta el techo como dos paredes', a: 'día|lleno|de', b: 'llamadas' }, (g, t, p) => {
    const n = /^(.)\1*/.exec(p.b)[0].length, st = ajusta(p.b, est('fuerte', { s: 250, an: 105 }), 850), alto = 1500 / (0.72 * st.s), base = 1430
    sangra(g, () => letras(g, p.b, 60, base - st.s * 0.35, st, i => { if (i >= n) return; const k = va(t, 1 + i * 0.12, 0.6); return { sy: mix(1, alto, k), sx: mix(1, 1.75, k), aire: 0.05 * k } }, { a: 'i' }))
    escalon(g, 410, 640, p.a, { a: 'i', s2: 190, sg: [0], an: 600, tt: QUIETA })
  })

  // la «h» es muda hasta que la decís en voz alta
  sobre('hache', { hold: 3.2, que: 'La «h» está en hilo, muda; cuando se dice en voz alta engorda ella sola y empuja', a: 'hoy' }, (g, t, p) => {
    const st = ajusta(p.a, est('fuerte', { s: 400 }), 840), i0 = max(0, p.a.toLowerCase().indexOf('h')), k = va(t, 1.4, 0.36)
    letras(g, p.a, 540, 1280, st, i => i === i0 ? { w: mix(200, 900, k), an: mix(80, 125, k), sx: mix(1, 1.12, k) } : {})
  })

  // las erres corren y abren un vacío en el medio de la palabra
  letra('erres', { pal: 'manteca', hold: 3.8, que: 'Las dos erres de «correr» salen corriendo y abren un vacío en el medio', a: 'todo|el día a', b: 'correr' }, (g, t, p) => {
    escalon(g, 60, 480, p.a, { a: 'i', s2: 190, sg: [0], tt: QUIETA })
    const i0 = max(1, p.b.indexOf('rr')), st = { ...ajusta(p.b, est('fuerte', { s: 330 }), 900), sy: 1.45 }, q = { ...st, an: 75 }, u = cl((t - 1.1) / 0.75), k = pr(t, 1.1, 0.75, 'io5'), hueco = (980 - largoT(p.b, q)) / st.s - 0.07, corre = pr(t, 1, 0.15) * (1 - pr(t, 1.72, 0.14))
    letras(g, p.b, 50, 1260, st, i => { const c = i === i0 || i === i0 + 1, an = mix(st.an, 75, pr(t, 1.1 + (i > i0 + 1 ? 0.1 : 0), 0.3)); return { an, aire: i === i0 - 1 ? hueco * k : c ? 0.035 * k + (i > i0 ? 0.17 : 0.03) * corre : 0, ...(c && { r: 0.19 * corre, py: 0, dy: -0.1 * abs(sin(PI * (4 * u + (i - i0) * 0.5))) * sin(PI * u) }) } }, { a: 'i' })
  })

  // solo cambia la inicial: tres renglones de alto
  sobre('mayuscula', { hold: 3.2, que: 'La inicial de «vos» pasa a mayúscula de tres renglones de alto; las otras dos no cambian', a: 'vos' }, (g, t, p) => {
    const v = p.a[0], V = v.toUpperCase(), st = ajusta(p.a, est('fuerte', { s: 230 }), 520), T0 = 1.1, k = va(t, T0, 0.4), s0 = perfil(v, st).top / perfil(V, st).top, M = ya(t, T0)
    letras(g, (M ? V : v) + p.a.slice(1), 540, 1490 - st.s * 0.35, st, i => i === 0 && M ? { s: mix(s0, min(2.5, 400 / (perfil(V, st).top * st.s)), k) } : {})
  })

  // la boca del que habla: solo se mueven las vocales
  sobre('boca', { hold: 4.2, que: 'Solo se mueven las vocales: se abren y se cierran con cada sílaba, como una boca', a: ['hablá', 'con ellos'] }, (g, t, p) => {
    const abre = [0.25, 0.45, 0.75, 0.95, 1.15, 2.1, 2.36, 2.72, 2.98, 3.24]; let n = 0; const N = p.a.reduce((a, s) => a + [...s].filter(c => VOCAL.test(c)).length, 0)
    p.a.forEach((s, j) => { const T = [...s], st = ajusta(s, est('fuerte', { s: j ? 205 : 310, an: 100 }), 840), id = T.map(c => VOCAL.test(c) ? n++ : -1)
      letras(g, s, 540, j ? 1412 : 1205, st, i => { if (id[i] < 0) return; const k = [id[i], id[i] + N].reduce((a, q) => { const u = t - (abre[q] ?? 99); return max(a, pr(u, -0.05, 0.12) * (1 - pr(u, 0.12, 0.16, 'sua'))) }, 0); return { an: mix(75, 125, k), sx: mix(0.86, 1.5, k), w: mix(700, 900, k) } }) })
  })

  // la «l» no termina nunca: sale por los dos bordes y parte la frase
  letra('larga', { pal: 'tiza', hold: 4, que: 'La «l» de «larga» se estira hasta salir por los dos bordes y parte la frase de arriba', a: 'la espera|se hace', b: 'larga' }, (g, t, p) => {
    // cada renglón se abre por su primer espacio: a la izquierda de la «l» queda la palabra corta
    const F = p.a.split('|').map(s => { const [A, ...q] = s.trim().split(' '); return [A, q.join(' ')] }), f = est('paso', { s: 196 }), wa = max(...F.map(q => largoT(q[0], f))); f.s *= min(1, 700 / max(...F.map(q => largoT(q[1], f))), 230 / wa)
    const xl = 95 + wa, st = ajusta(p.b, est('fuerte', { s: 420 }), 1000 - xl), L0 = largoT(p.b[0], st), base = 1330, alto = perfil(p.b[0], st).top * st.s, xm = xl + L0 * 0.62
    const k = pr(t, 1, 1.3, 'inout'), arr = mix(base - alto, -60, k), aba = mix(base, 1980, pr(t, 1.15, 1.15, 'inout')), hueco = max(0, L0 * 0.5 + 24 - 0.125 * f.s)
    sangra(g, () => letras(g, p.b, xl, base - st.s * 0.35, st, i => i ? {} : { sy: (aba - arr) / alto, dy: (aba - base) / st.s, sx: mix(1, 1.2, k), aire: 0.03 * k }, { a: 'i' }))
    F.forEach(([A, B], j) => { const y = 560 + j * f.s * 0.98; pon(g, A, 60, y, f); pon(g, B, mix(60 + largoT(A, f) + 0.25 * f.s, xm + 0.125 * f.s + hueco, cl((y + 0.12 * f.s - arr) / 70)), y, f) })
  })

  // mmm: cada una dura más que la anterior
  letra('eme', { pal: 'vino', hold: 4.6, que: 'Tres emes, cada una más ancha que la anterior; la última ocupa todo el renglón', a: 'mmm', b: 'lo tengo que ver' }, (g, t, p) => {
    const T = [...p.a], fin = [400, 640, 955], t0 = [0, 0.75, 1.55], d = [0.45, 0.6, 1]
    T.slice(0, 3).forEach((ch, i) => { if (!ya(t, t0[i])) return; const k = pr(t, t0[i] + 0.06, d[i], 'sua'), st = est('fuerte', { s: 500, an: mix(75, min(125, 75 + i * 50), k), w: mix(700, [880, 860, 700][i], k) }); st.sx = mix(280, fin[i], k) / largoT(ch, st); pon(g, ch, 60, 610 + i * 335, st) })
    escalon(g, 66, 1430, p.b, { a: 'i', s2: 132, tt: [2.85, 2.97, 3.12, 3.24] })
  })

  // la primera y la última cambian de lugar; las del medio ni se enteran
  letra('trueque', { pal: 'bermellon', hold: 4.2, que: 'En «lead» la primera y la última letra cambian de lugar, una por arriba y otra por abajo: «deal». Al pie, la frase que lo explica', a: 'lead', b: 'las mismas letras,|otro orden' }, (g, t, p) => {
    const T = [...p.a], n = T.length, M = T.slice(1, -1).join(''), sy = 1.5, st = { ...est('fuerte', { s: 400 }), sy }, w = largoT(M, st), a = largoT(T[0], st), z = largoT(T[n - 1], st), e = min(1, 945 / (w + 2 * max(a, z))), y = 860, k = pr(t, 1.22, 0.5, 'inout'), arco = pr(t, 1.1, 0.24, 'io5') * (1 - pr(t, 1.6, 0.24, 'io5')) /* primero se apartan, después cruzan */, sube = (perfil(M, st).top + 0.12) * st.s * sy, baja = (perfil(T[n - 1], st).top + 0.12) * st.s * sy
    g.en(540, y, { s: e }, () => { const x0 = -w / 2 - 6, x1 = w / 2 + 6; pon(g, M, -w / 2, 0, st); if (n < 3) return
      pon(g, T[0], mix(x0 - a, x1, k), -sube * arco, st); pon(g, T[n - 1], mix(x1, x0 - z, k), baja * arco, st) })
    escalon(g, 1020, 1390, p.b, { a: 'd', s2: 118, sg: [1], tt: [2.3, 2.42, 2.6, 2.95, 3.08] })
  })

  // el signo de apertura espera solo; la palabra llega y lo encoge a su medida
  letra('apertura', { pal: 'tiza', hold: 4, que: 'El «¿» espera solo, enorme; llega la palabra, lo encoge a su medida y al final entra el «?»', a: '¿quién?' }, (g, t, p) => {
    const a = p.a[0], z = p.a.slice(-1), T = p.a.slice(1, -1), st = ajusta(p.a, est('fuerte', { s: 400, an: 105 }), 915), wa = largoT(a, st), aire = 0.01 * st.s, S0 = 1500, base = 1130, xf = 60 + wa + aire
    const x = mix(1130, xf, pr(t, 1.15, 0.5, 'io5')), s = min(S0, st.s * (x - 60 - aire) / wa), k = (S0 - s) / (S0 - st.s); st.sy = mix(1, 1.5, k)
    pon(g, a, 60, mix(1240, base, k), { ...st, s }); if (ya(t, 1.15)) sangra(g, () => pon(g, T, x, base, st)); if (ya(t, 2.5)) pon(g, z, xf + largoT(T, st) + aire, base, { ...st, w: mix(480, st.w, pr(t, 2.55, 0.16, 'expo')) })
  })

  // la palabra venía sin freno; el punto la para
  letra('tope', { pal: 'pino', hold: 3.6, que: '«excel» se desliza sin freno; el punto cae en el margen, la detiene y las letras se comprimen contra él', a: 'hasta acá|llegó el', b: 'excel.' }, (g, t, p) => {
    escalon(g, 60, 500, p.a, { a: 'i', s2: 172, sg: [0], tt: QUIETA })
    const T = p.b.slice(0, -1), z = p.b.slice(-1), st = { ...ajusta(T, est('fuerte', { s: 330 }), 660), sy: 1.45 }, sz = est('fuerte', { s: 620 }), xz = 1030 - largoT(z, sz), T1 = 1.62, base = 1400, x1 = mix(60 + largoT(T, st), xz + 0.005 * sz.s, cl((t - 0.95) / (T1 - 0.95)) ** 2.2)
    if (ya(t, 1.2)) pon(g, z, xz, mix(-60, base, pr(t, 1.2, 0.27, 'in2')), sz)
    letras(g, T, x1, base - st.s * 0.35, st, (i, n) => { const k = pr(t, T1 + (n - 1 - i) * 0.03, 0.2); return { an: mix(st.an, 75, k), sx: mix(1, 0.62, k), w: mix(st.w, 900, k) } }, { a: 'd' })
  })

  // cada punto empuja la palabra un tramo hacia afuera
  letra('suspenso', { pal: 'manteca', hold: 3.8, que: 'Los tres puntos entran de a uno por la derecha y cada uno empuja la palabra hacia afuera', a: 'te|aviso...' }, (g, t, p) => {
    const F = p.a.replace(/[.…]+$/, '').split('|'), st = ajusta(F.reduce((a, b) => a.length > b.length ? a : b), est('fuerte', { s: 460 }), 955), sz = est('fuerte', { s: 860 }), dw = largoT('.', sz), K = [0, 1, 2].map(i => pr(t, 1 + i * 0.62, 0.24, 'out5')), P = K.reduce((a, b) => a + b * dw, 30 * K[0]), base = 1240
    sangra(g, () => { F.forEach((T, j) => pon(g, T, 60 - P, base - (F.length - 1 - j) * 0.98 * st.s, st)); K.forEach((k, i) => { if (k > 0) pon(g, '.', 60 + largoT(F[F.length - 1], st) - P + 50 + i * dw, base, sz) }) })
  })

  // las dos «t» comparten travesaño; una se cae
  letra('tes', { pal: 'tiza', hold: 3.6, que: 'Las dos «t» de «setter» comparten travesaño; una pierde apoyo y se acuesta, la otra queda sola', a: 'se cayó|tu', b: 'setter' }, (g, t, p) => {
    escalon(g, 60, 470, p.a, { a: 'i', s2: 180, sg: [0], tt: QUIETA })
    const i0 = max(0, p.b.indexOf('tt')), st = est('fuerte', { s: 190, an: 100 }), G = 2.9; st.s *= min(1, 965 / (largoT(p.b, st) + st.s * 2.9)); const q = { ...st, s: st.s * G }, w = largoT('t', q) / st.s, h = perfil('t', q).top * G, k = pr(t, 1.2, 0.36, 'in2'), b = t > 1.56 ? 0.07 * sin(PI * cl((t - 1.56) / 0.16)) : 0
    letras(g, p.b, 50, 1330, st, i => i === i0 ? { s: G, aire: -0.16 * (1 - k) } : i === i0 + 1 ? { s: G, r: k * PI / 2 - b, py: 0, px: 1, dx: -0.8 * w * k, aire: k * (h - 0.8 * w + 0.05) } : {}, { a: 'i' })
  })

  // se abre un espacio, cae la tilde y la respuesta pasa a ser pregunta
  letra('espacio', { pal: 'manteca', hold: 3.6, que: 'Entre las sílabas de «porque» se abre un espacio, cae la tilde y queda la pregunta: «por qué»', a: 'por qué' }, (g, t, p) => acostado(g, () => {
    const [A, B = ''] = p.a.split(' '), i0 = conSigno(B), st0 = ajusta(A + B, est('apurada', { s: 640 }), 1420), st = { ...st0, sy: 1.45 }, wa = largoT(A, st) + st.ls * st.s, k = va(t, 1.1, 0.4), base = 730, x = 150 + wa + 240 * k
    pon(g, A, 150, base, st); const r = letras(g, [...B].map(pela).join('').replace('ı', 'i'), x, base - st.s * 0.35, st, null, { a: 'i' }), ch = [...B][i0], m = signo(ch, st0)
    if (ya(t, 1.65)) ponSigno(g, ch, r.letras[i0].cx + 0.03 * st.s, mix(-200, base - m.y * st.s * 1.45, pr(t, 1.65, 0.2, 'in2')), st0, { sy: 1.45 })
  }))

  // al 1 se le para otro igual al lado, y otro más
  sobre('uno', { hold: 3.6, que: 'Al «1» se le para al lado otro igual y otro más; «sin leer» se achica con cada uno', a: ['1', '11', '111'], b: 'sin leer' }, (g, t, p) => {
    const L = p.a, st = ajusta(L[L.length - 1], est('fuerte', { s: 420, an: 105 }), 540), base = 1440, W = L.map(s => largoT(s, st)), tt = L.map((_, i) => i * 0.85 + (i ? 0.15 : 0)); let w = W[0]
    L.forEach((s, i) => { if (i) w = mix(w, W[i], va(t, tt[i], 0.24)) }); letras(g, L[L.length - 1], 90, base - st.s * 0.35, st, i => { const j = L.findIndex(s => s.length > i), k = j > 0 ? va(t, tt[j], 0.24) : 1; return { sy: k, o: k > 0.01 ? 1 : 0 } }, { a: 'i' })
    const q = est('paso', { s: 100, w: 560 }); q.s = (900 - w - 30) / (largoT(p.b, q) / 100); pon(g, p.b, 120 + w, base, q)
  })

  // el signo de admiración se cansa y cae sobre la palabra, como un tachón
  sobre('exclama', { hold: 3.4, que: 'El «!» del final se inclina, cae de costado y queda acostado encima de la palabra, como un tachón', a: '¡urgente!' }, (g, t, p) => {
    const z = p.a.slice(-1), T = p.a.slice(0, -1), st = ajusta(T, est('fuerte', { s: 300 }), 780), sz = est('apurada', { s: 760, w: 640 }), base = 1400, wz = largoT(z, sz), h = perfil(z, sz).top * sz.s, k = pr(t, 1.15, 0.42, 'in2') - (t > 1.57 ? 0.045 * sin(PI * cl((t - 1.57) / 0.16)) : 0), largo = mix(1, 860 / h, k), dib = o => pon(g, z, o[0], o[1], sz, { c: g.P.ac })
    pon(g, T, 70, base, st)
    g.en(mix(1010 - wz, 940, k), mix(base, base - 0.27 * st.s + wz * 0.35, k), { r: -k * PI / 2, sy: largo, sx: mix(1, 0.7, k) }, () => { const c = g.c; if (k > 0) { c.globalCompositeOperation = 'destination-out'; for (let a = 0; a < 8; a++) dib([12 * Math.cos(a * PI / 4), 12 * sin(a * PI / 4)]); c.globalCompositeOperation = 'source-over' } dib([0, 0]) })
  })
}
