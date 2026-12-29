// 22 · El chat como escenario: teatro de burbujas sin cara. El campo es una cama, el teclado una grada, los días un ascensor. Todo inventado.
{ const { pr, res, mix, cl, col, alfa, rnd, mide, empuja } = V9, { min, max, sin, cos, abs, exp, floor, PI } = Math
  V9.familia('escena', 'El chat como escenario', 'Teatro de burbujas sin cara donde el propio chat es el decorado.')
  // las que van sobre el plano se despiden todas juntas, desenfocándose
  const pieza = (n, def, fn) => V9.pieza(n, 'escena', def, def.sobre ? (g, t, p, D) => { const u = (t - D + 0.42) / 0.36; if (u <= 0) fn(g, t, p, D); else if (u < 1) g.borroso(44 * u, () => fn(g, t, p, D), 1 - u) } : fn)

  // ══ Ayudas de esta familia ══
  const LS = z => z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, an = (s, z, w = 400) => max(...String(s).split('|').map(l => mide(l, { s: z, w, f: 'i', ls: LS(z) })))
  const tx = (g, s, x, y, z, c, a = 'c', w = 400, o = 1) => s && g.txt(String(s), x, y, { s: z, w, f: 'i', ls: LS(z), c, a, o })
  // letra que deja la burbuja en W de ancho, hasta z
  const cabe = (g, s, W, z) => min(z, z * W / (an(s, z) + z * (g.P.app === 'ig' ? 1.74 : 1.28)))
  // actor: burbuja que apoya en (x, y), de W de ancho como mucho, con letra hasta z. Los renglones van con '|'
  const actor = (g, s, x, y, W, z, o = {}) => V9.personaje(g, s, x, y, { visto: false, an: 1400, s: cabe(g, s, W, z), ...o })
  // lo que está vigente en t de una lista [[0, a], [2, b]]
  const va = (t, L) => V9.ahora(t, L)[0]
  // peso: cuánto se aplasta al caer en t1 (rebota una vez y se queda)
  const cae = (t, t1, f = 0.17) => { const u = t - t1; return u < 0 ? 0 : f * exp(-8 * u) * cos(21 * u) * cl(u / 0.03) }
  const salto = (t, t0, d, h) => { const u = (t - t0) / d; return u > 0 && u < 1 ? 4 * h * u * (1 - u) : 0 }
  // tirarse de a a b por el aire
  const arco = (t, t0, d, a, b, h) => { const u = cl((t - t0) / d); return [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4 * h * u * (1 - u)] }
  // dibuja fn con los pies en (0, 0): giro, aplaste y escala desde el piso
  const pisa = (g, x, y, q, fn) => { const k = q.k || 0, e = q.e ?? 1; g.en(x, y, { r: q.r || 0, sx: e * (1 + k * 0.6), sy: e * (1 - k), o: q.o }, fn) }
  const sombra = (g, x, y, w, o = 0.16) => g.elip(x, y, w / 2, max(6, w * 0.026), alfa('#000000', o))

  // ══ Sobre el plano ══
  // Sentada en el campo de escribir, con la cola colgando
  pieza('r-escena-sentada-pecho', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Una burbuja se sienta en el campo de escribir con la cola colgando; otra asoma, pide lugar y se corre', a: 'yo vengo|por el anuncio', b: 'hacé lugar',
  }, (g, t, p) => {
    const Y = 1372, ca = '#4d555b', cb = '#1d5540', za = cabe(g, p.a, 520, 68), zb = cabe(g, p.b, 390, 68), tt = [3.35, 3.6, 3.85]
    V9.campo(g, 540, Y + 70, { s: 66, an: 960, guia: ' ', cursor: false, t0: 0.05 })
    // la cola cuelga del borde y se hamaca; al correrse se queda atrás
    const cola = (x, z, c, a) => g.en(x, Y - z * 0.5, { r: a }, () => g.path(`M ${-z * 0.42} 0 L ${z * 0.42} 0 C ${z * 0.42} ${z * 0.95} ${z * 0.2} ${z * 1.5} ${-z * 0.34} ${z * 1.78} C ${-z * 0.16} ${z * 1.3} ${-z * 0.42} ${z * 0.8} ${-z * 0.42} 0 Z`, c))
    const sube = (t0, x, s, z, c, W, yo) => { const u = cl((t - t0) / 0.5), y = u < 1 ? Y + mix(330, 0, u) - 4 * 150 * u * (1 - u) : Y, m = min(W, an(s, z) + z * 1.28); if (u <= 0) return
      const cor = yo ? 0 : tt.reduce((a, v) => a + sin(PI * cl((t - v) / 0.22)), 0), r = yo ? 0 : -0.055 * pr(t, t0 + 1.0, 0.5, 'sua') * (1 - pr(t, 2.75, 0.25, 'sua')) - 0.05 * cor
      const hay = () => { pisa(g, x, y - 16 * cor, { k: cae(t, t0 + 0.5), r }, () => V9.personaje(g, s, 0, 0, { s: z, an: 1200, c, cola: false, sombra: false, yo, visto: false, poses: [[0, 'parado'], [t0 + 0.5, 'sentado', 0.2]] })); cola(x + (yo ? m * 0.26 : -m * 0.3), z, c, 0.16 * sin((t - t0) * 3.1) * (1 + 1.6 * exp(-2 * max(0, t - t0 - 0.5))) + 0.32 * cor) }
      u < 1 ? g.recorta(c => c.rect(0, 0, 1080, Y), hay) : hay() }
    const X = 540 - 215 * tt.reduce((a, v) => a + pr(t, v, 0.22, 'sua') / 3, 0)
    // la segunda asoma por detrás del borde antes de subir
    const as = pr(t, 2.55, 0.3, 'out5')
    if (as > 0 && t < 4.15) g.recorta(c => c.rect(0, 0, 1080, Y), () => V9.personaje(g, p.b, 800, Y + 200 - 155 * as + 60 * pr(t, 3.95, 0.2, 'sua'), { s: zb, an: 1200, c: cb, yo: true, visto: false, cola: false, sombra: false }))
    sube(0.45, X, p.a, za, ca, 520); sube(4.15, 800, p.b, zb, cb, 390, true)
  })

  // La chica empuja a la grande
  pieza('r-escena-empujadita', {
    sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'Dos burbujas se encuentran en el pecho; la grande frena y la chica la empuja para que hable primero', a: 'eh…', b: 'dale,|preguntale',
  }, (g, t, p) => {
    const Y = 1475, tt = [2.35, 3.1, 3.85], za = cabe(g, p.a, 410, 136), zb = cabe(g, p.b, 425, 74), wa = an(p.a, za) + za * 1.72, wb = an(p.b, zb) + zb * 1.72
    // cada empujón: la chica se inclina, la grande resiste y recién ahí cede
    const emp = tt.reduce((a, v) => a + pr(t, v + 0.16, 0.34, 'sua') / 3, 0), apoya = tt.reduce((a, v) => a + pr(t, v - 0.12, 0.2, 'sua') * (1 - pr(t, v + 0.36, 0.22, 'sua')), 0)
    const X0 = 645, XA = X0 + 160 * emp, XB = XA - (wa + wb) / 2 + 6, llega = 1.35
    const fr = res(t, 1.12, 3.4, 0.4) * (1 - pr(t, 1.6, 0.4, 'sua'))
    pisa(g, t < 1.1 ? 0 : XA, t < 1.1 ? 0 : Y, { r: 0.05 * fr - 0.075 * apoya }, () => V9.personaje(g, p.a, t < 1.1 ? 1340 : 0, t < 1.1 ? Y : 0, { s: za, yo: true, visto: false, c: '#4355fd', anda: t < 1.1 ? [[0.1, X0]] : undefined, paso: 760, poses: [[0, 'parado'], [1.5, 'sentado', 0.3], [4.6, 'estirado', 0.25]] }))
    if (t < llega) V9.personaje(g, p.b, -260, Y, { s: zb, an: 900, visto: false, c: '#3a3f45', anda: [[0.35, XB]], paso: (XB + 260) / 0.98 })
    else pisa(g, XB - 46 * pr(t, 4.75, 0.3, 'sua'), Y, { r: 0.1 * apoya, k: cae(t, llega, 0.08) }, () => V9.personaje(g, p.b, 0, 0, { s: zb, an: 900, visto: false, c: '#3a3f45' }))
  })

  // Dormida arriba de los auriculares
  pieza('r-escena-siesta-arriba', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'Una burbuja duerme arriba de la cabeza, se despierta de golpe, no era para ella y se vuelve a acostar', a: 'turno mañana?', b: 'ah, no era para mí',
  }, (g, t, p) => {
    const Y = 322, s1 = 1.9, dice = t >= 3.35, s = dice ? p.b : p.a, z = cabe(g, s, dice ? 860 : 700, 82), des = pr(t, s1, 0.12, 'out2') * (1 - pr(t, 4.25, 0.55, 'sua'))
    const ron = (1 - des) * sin(t * 2.6) // respira hondo mientras duerme
    const mira = 0.05 * pr(t, s1 + 0.45, 0.2, 'sua') - 0.1 * pr(t, s1 + 0.95, 0.24, 'sua') + 0.05 * pr(t, s1 + 1.35, 0.2, 'sua')
    g.en(0, 0, { o: pr(t, 0.05, 0.3) }, () => pisa(g, 540, Y - salto(t, s1, 0.34, 46), { k: 0.035 * ron + cae(t, s1 + 0.34, 0.2) + cae(t, 4.8, 0.09), r: mira - 0.05 * (1 - des) }, () => V9.personaje(g, s, 0, 0, { s: z, an: 1200, c: '#34393d', visto: false, sombra: false, poses: [[0, 'flojo'], [s1, 'estirado', 0.1], [s1 + 0.4, 'parado', 0.2], [4.25, 'flojo', 0.55]] })))
  })

  // ══ El chat es el decorado ══
  // El campo es la cama y el teclado, la manta
  pieza('r-escena-cama', {
    pal: 'escena-noche', hold: 6.8, que: 'La burbuja se acuesta en el campo de escribir, el teclado sube y la tapa, se apaga la luz y vuelve a asomar', a: 'hasta mañana', b: 'igual una duda',
  }, (g, t, p) => {
    const Y = 1210, luz = t < 3.05, sale = 4.5, dud = t >= sale, k = pr(t, sale, 0.34, 'out5'), manta = 1426 - 356 * empuja(t, 1.7, 0.95) + 62 * k, on = dud ? V9.prende(t, sale) : 0
    // cuarto: ventana con luna y velador
    g.en(0, 70, {}, () => { g.rect(600, 300, 380, 480, 0, '#0a1210'); g.recorta(c => c.rect(616, 316, 348, 448), () => { g.rect(616, 316, 348, 448, 0, luz ? '#22383a' : '#2d484b'); g.circ(876, 436, 56, '#dfe6da'); g.circ(850, 422, 52, luz ? '#22383a' : '#2d484b') }); g.rect(783, 316, 14, 448, 0, '#0a1210') })
    if (luz) V9.resplandor(g, V9.caja(150, 760, 220, 160), 1, { alcance: 640, fuerza: 0.42, c: '#e6c27e' })
    g.rect(252, 900, 16, 420, 0, '#0a100e'); g.poli([[190, 700], [330, 700], [386, 910], [134, 910]], luz ? '#f0d296' : '#2b3833')
    if (dud) V9.resplandor(g, V9.caja(200, 950, 680, 240), on, { alcance: 640, fuerza: 0.42 })
    V9.campo(g, 540, Y + 98, { s: 94, an: 1010, guia: ' ', cursor: false })
    const s = dud ? p.b : p.a, z = cabe(g, s, 780, 122), X = 540
    if (t < 1.0) V9.personaje(g, p.a, -420, Y, { s: z, an: 1200, visto: false, anda: [[0.15, X]], paso: 1160 })
    else pisa(g, X, Y + (dud ? 170 * (1 - k) - 40 * k : 170 * pr(t, 3.05, 0.3, 'sua')), { k: cae(t, 1.45, 0.14) + (dud ? cae(t, sale + 0.16, 0.1) : 0.02 * sin(t * 2.4)), r: dud ? 0.035 * k : -0.03 * pr(t, 1.1, 0.4, 'sua') }, () => V9.personaje(g, s, 0, 0, { s: z, an: 1200, visto: false, sombra: false, poses: dud ? 'parado' : [[0, 'parado'], [1.05, 'flojo', 0.42]] }))
    V9.teclado(g, manta, { alto: 1000 }); g.rect(0, manta, 1080, 5, 0, 'rgba(255,255,255,0.7)')
    if (!luz) { const o = 0.66 - 0.3 * on; g.recorta(c => c.rect(0, manta, 1080, 1920), () => g.rect(0, manta, 1080, 1100, 0, alfa('#0a1411', o))); if (!dud) g.rect(0, 0, 1080, manta, 0, alfa('#0a1411', 0.5)) }
  })

  // El teclado es una grada: bajan las cuatro que hacían falta
  pieza('r-escena-grada', {
    pal: 'escena-dm', hold: 6.6, que: 'Las letras suben a sus asientos en el teclado y las que hacían falta bajan a la pista y se paran en orden', a: 'hola',
  }, (g, t, p) => {
    const F = ['qwertyuiop', 'asdfghjklñ', 'zxcvbnm'], sx = (r, i) => 540 + (i - (F[r].length - 1) / 2) * 101, sy = r => 500 + r * 224, P = {}; F.forEach((f, r) => [...f].forEach((c, i) => { P[c] = [sx(r, i), sy(r)] }))
    const L = [...p.a.toLowerCase()].filter(c => c !== ' ').slice(0, 6), raiz = c => c === 'ñ' ? c : c.normalize('NFD')[0], t0 = i => 2.35 + i * 0.42, Z = min(400, 400 * 900 / (an(p.a, 400, 600) + 60 * L.length)), W = L.map(c => an(c, Z, 600) + 60), T = W.reduce((a, b) => a + b, 0)
    // tres escalones; cada tecla es un asiento
    F.forEach((f, r) => { const y = sy(r); g.rect(-20, y + 66, 1120, 158, 0, col(g.P.sf, '#ffffff', 0.34 - r * 0.12)); g.rect(-20, y + 66, 1120, 7, 0, alfa('#ffffff', 0.5)); for (let i = 0; i < f.length; i++) { const x = sx(r, i); g.rect(x - 44, y - 57, 88, 124, 16, '#a9b0b8'); g.rect(x - 44, y - 62, 88, 124, 16, '#ffffff') } })
    V9.piso(g, 1172); g.elip(540, 1500, 500, 62, alfa('#ffffff', 0.4))
    const ido = new Set(); L.forEach((c, i) => { if (t >= t0(i) - 0.16) ido.add(raiz(c)) })
    let n = 0; F.forEach((f, r) => [...f].forEach((c, i) => { const [x, y] = P[c], q = 0.1 + r * 0.2 + rnd(n++, 3) * 0.6, u = cl((t - q) / 0.5); if (u <= 0 || ido.has(c)) return
      const [X, Y] = arco(t, q, 0.5, [x + (rnd(n, 5) - 0.5) * 340, 1300], [x, y], 150), ola = salto(t, 4.85 + x / 1500, 0.34, 40); g.en(X, Y - ola, { s: u < 1 ? 1.4 - 0.4 * u : 1 }, () => tx(g, c, 0, 0, 72, '#121416', 'c', 500)) }))
    // las que hacían falta: se paran, saltan y caen con peso
    let x = 540 - T / 2; L.forEach((c, i) => { const cx = x + W[i] / 2; x += W[i]; const A = P[raiz(c)]; if (!A || t < t0(i) - 0.16) return; const d = 0.62, u = cl((t - t0(i)) / d), [X, Y] = arco(t, t0(i), d, A, [cx, 1320], 210), k = u < 1 ? 0.14 * sin(PI * cl((t - t0(i) + 0.16) / 0.2)) : cae(t, t0(i) + d, 0.24)
      if (u > 0.3) sombra(g, cx, 1504, W[i] * u, 0.2 * u); pisa(g, X, Y + Z * 0.38 * u, { k, r: (1 - u) * 0.3 * sin(u * PI) }, () => tx(g, c, 0, -Z * 0.38 * u, mix(72, Z, u ** 1.3), '#121416', 'c', 600)) })
  })

  // Los tres puntos son tres personas chiquitas
  pieza('r-escena-tres-puntos', {
    pal: 'escena', hold: 6.8, que: 'Los tres puntos entran en fila a la burbuja, dudan, se van por donde vinieron y vuelven dos', antes: 'escribiendo', a: 'casi te escribe',
  }, (g, t, p) => {
    const piso = 1330, Y = piso - 118, R = 58, solo = t >= 3.35 && t < 4.35
    V9.piso(g, piso)
    const b = V9.personaje(g, '', 540, piso, { s: 218, ancho: 900, visto: false, poses: [[0, 'parado'], [3.4, 'flojo', 0.55], [4.45, 'parado', 0.3]] })
    // camina a saltitos de a hasta b en d
    const pasos = (t0, d, n) => { const k = cl((t - t0) / d); return [k < 1 ? k : 1, k > 0 && k < 1 ? abs(sin(k * PI * n)) : 0] }
    if (!solo) g.recorta(c => c.roundRect(b.x0, b.y0, b.w, b.h, 190), () => { for (let i = 0; i < 3; i++) { const j = 2 - i, X = 540 + (i - 1) * 190, v = t >= 4.35; if (v && i === 2) continue
      // entra primero el de la derecha; se va primero el que quedó más cerca de la puerta
      const [k0, h0] = v ? pasos(4.4 + (1 - i) * 0.24, 0.95, 5) : pasos(0.25 + j * 0.2, 0.8, 4), [k1, h1] = v ? [0, 0] : pasos(2.62 + i * 0.13, 0.55, 3)
      const ola = v ? 0 : max(0, sin((t - 1.5 - i * 0.12) * 9.4)) * pr(t, 1.45, 0.1) * (1 - pr(t, 2.1, 0.12)), duda = v ? 0 : 26 * (pr(t, 2.25 + j * 0.05, 0.14, 'sua') - pr(t, 2.45, 0.12, 'sua')) * (i === 0 ? -1 : i === 1 ? -0.6 : -0.3)
      const mirar = v && t > 5.6 ? 16 * (pr(t, 5.62 + i * 0.1, 0.2, 'sua') - pr(t, 6.1 + i * 0.1, 0.24, 'sua')) : 0, x = mix(b.x0 - 90, X, k0) - (X - b.x0 + 90) * k1 + duda + mirar, y = Y - 46 * h0 - 46 * h1 - 52 * ola, e = 0.1 * (h0 + h1 + ola) - 0.08 * (k0 > 0 && k0 < 1 && h0 < 0.2 ? 1 : 0)
      sombra(g, x, Y + R + 8, R * 1.7, 0.13); g.en(x, y + R, { sx: 1 - e, sy: 1 + e }, () => g.circ(0, -R, R, '#7f8a90')) } })
    // el estado del chat acompaña: está mientras los tres están adentro, se apaga con ellos y al volver dice otra cosa
    V9.titular(g, p.antes, 540, 540, { s: 190, an: 940, t0: 1.25, tf: 3.1, c: g.P.mu }); V9.titular(g, p.a, 540, 540, { s: 190, an: 940, t0: 5.45 })
  })

  // El chat se desliza y la vieja camina para no salirse
  pieza('r-escena-scroll', {
    pal: 'crema', hold: 6.8, que: 'Cada mensaje nuevo empuja el chat: la burbuja vieja vuelve a bajar caminando, se cansa y se la lleva el borde', a: 'acordate de mí', b: 'soy la de abril', meses: ['abril', 'mayo', 'junio'],
  }, (g, t, p) => {
    const D = 262, tt = [0.75, 1.5, 2.2, 2.85, 3.4, 3.9, 5.1, 5.55, 5.95], S = tt.reduce((a, v) => a + D * empuja(t, v, 0.42), 0)
    // lo que va llegando: renglones mudos a un lado y al otro, con el mes en el medio
    for (let i = -1; i < 14; i++) { const y = 860 + i * D - S; if (y < -300 || y > 2000) continue; const m = [-1, 3, 7].indexOf(i), yo = i % 3 === 1; if (m >= 0) V9.sistema(g, p.meses[m] || '', 540, y + 90, { s: 66 }); else V9.wa(g, '', yo ? 1020 : 60, y, { s: 74, an: 620 - 90 * rnd(i, 2), yo, visto: false, mudo: rnd(i, 7) > 0.45 ? [0.95, 0.6] : [0.9], c: yo ? '#d3ebc8' : '#fbf9f5' }) }
    // la vieja: el empuje la sube, camina de vuelta y cada vez recupera menos
    const rec = [262, 262, 238, 190, 90, 0], baja = tt.slice(0, 6).reduce((a, v, i) => a + rec[i] * pr(t, v + 0.3, 0.42, 'lin'), 0), y = 1010 - S + baja, anda = tt.slice(0, 5).some(v => t > v + 0.3 && t < v + 0.72), cans = t >= 4.05, s = cans ? p.b : p.a
    const h = anda ? abs(sin(t * 15)) : 0
    pisa(g, 540, y - 22 * h, { r: anda ? 0.035 * sin(t * 15) : 0, k: cae(t, 4.05, 0.1) }, () => { sombra(g, 0, 8 + 22 * h, 680, 0.13); V9.personaje(g, s, 0, 0, { s: cabe(g, s, 800, 116), an: 1300, sombra: false, visto: false, poses: [[0, 'parado'], [3.95, 'flojo', 0.4]] }) })
  })

  // Prueba de voz: la tercera se queda
  pieza('r-escena-casting', {
    pal: 'escena-noche', hold: 7, que: 'Pasan de a una por la luz a decir cómo abrirían la charla; a la tercera le piden que se quede', dicen: ['Estimado|cliente', 'holaaa|hermoso día!', 'qué te trajo|hasta acá?'], b: 'quedate',
  }, (g, t, p) => {
    const Y = 1180, L = [[0.1, 1.85], [1.95, 3.6], [3.7, 99]], hab = t >= 5.35
    V9.piso(g, 1040); g.poli([[470, -20], [610, -20], [960, Y + 10], [120, Y + 10]], alfa('#e6c27e', 0.13)); g.elip(540, Y + 10, 420, 62, alfa('#f3dba6', 0.4)); g.linea([[505, Y + 44], [575, Y + 44]], alfa('#ffffff', 0.55), 10)
    g.rect(462, -10, 156, 74, 12, '#070c0a')
    L.forEach(([a, b], i) => { if (t < a || t > b + 0.75) return; const ent = pr(t, a, 0.62, 'out2'), sal = pr(t, b, 0.6, 'in2'), X = mix(-380, 540, ent) + 960 * sal, cam = (ent < 0.96 || sal > 0) ? abs(sin((t - a) * 13)) * 20 : 0, br = i === 1 && !sal && ent > 0.96 ? abs(sin((t - a) * 8)) * 44 : 0, os = 1 - 0.72 * cl((abs(X - 540) - 150) / 330)
      g.en(0, 0, { o: os }, () => actor(g, p.dicen[i], X, Y - cam - br, 640, 118, { poses: i === 0 ? [[0, 'estirado'], [b - 0.25, 'flojo', 0.25]] : i === 1 ? [[0, 'parado'], [b - 0.2, 'sentado', 0.2]] : [[0, 'parado'], [5.95, 'estirado', 0.25]] })) })
    // la fila de adelante mira de espaldas, a oscuras
    const bulto = (x, w, z, r) => g.en(x, 1640, { r }, () => V9.wa(g, '', 0, 0, { a: 'c', v: 'b', s: z, ancho: w, c: '#0a110f', visto: false, cola: false }))
    bulto(215, 430, 118, 0.02 * sin(t * 1.1))
    if (hab) pisa(g, 760, 1500, { k: cae(t, 5.35, 0.12) }, () => actor(g, p.b, 0, 0, 520, 132, { yo: true, sombra: false }))
    else bulto(790, 470, 130, 0.02 * sin(t * 1.3 + 2))
    g.rect(-20, 1500, 1120, 460, 0, '#070c0a')
  })

  // ══ Entradas y salidas ══
  // gorra de trabajo: (x, y) = donde apoya; m 1 visera a la derecha, −1 al revés
  const gorra = (g, x, y, z, m, r, c = '#1f8f4e') => g.en(x, y, { s: z, sx: m, r }, () => { g.path('M -92 12 C -98 -60 -60 -100 -4 -100 C 52 -100 88 -64 92 -10 L 92 12 Z', c); g.path('M 20 -14 C 74 -24 150 -20 186 12 C 190 20 182 22 174 20 C 130 10 76 10 18 14 Z', col(c, '#000000', 0.3)); g.linea(V9.curva([[-4, -98], [-22, -50], [-24, 8]], 10), col(c, '#000000', 0.2), 5); g.rect(-18, -110, 28, 16, 8, col(c, '#000000', 0.3)) })
  pieza('r-escena-gorra', {
    pal: 'escena-domingo', hold: 7, que: 'El que se va cuelga la gorra, el que entra se la pone al revés y al rato la tira al piso', dicen: ['último|día', 'primer|día', 'último día,|otra vez'],
  }, (g, t, p) => {
    const piso = 1420, G = [766, 580], c = '#5d4a29', xp = 850
    V9.piso(g, piso); sombra(g, xp, piso + 6, 300); g.rect(xp - 14, 440, 28, piso - 440, 10, c); g.circ(xp, 434, 32, c); for (const l of [-1, 1]) { g.linea([[xp, 640], [xp + 66 * l, 610], [xp + 84 * l, 560]], c, 20); g.linea([[xp, piso - 76], [xp + 104 * l, piso - 4]], c, 24) }
    const uno = t < 2.55, x0 = uno ? 350 : -360, tira = 5.3
    const b = uno ? actor(g, p.dicen[0], x0, piso, 520, 150, { anda: [[0.75, 460], [1.85, -440]], paso: 1300, poses: [[0, 'flojo'], [0.7, 'parado', 0.2]] })
      : t < 4.25 ? actor(g, p.dicen[1], x0, piso, 520, 150, { anda: [[2.6, 420]], paso: 1150, poses: [[0, 'parado'], [3.75, 'estirado', 0.2]] })
      : actor(g, p.dicen[2], 420, piso, 640, 150, { anda: [[5.95, -440]], paso: 1400, poses: [[0, 'parado'], [4.3, 'flojo', 0.3], [5.2, 'parado', 0.12]] })
    // la gorra cuenta el turno: cabeza, perchero, cabeza al revés, piso
    const cab = [b.x, b.y0 + (uno ? 14 : -10) + 36 * (uno ? 1 - pr(t, 0.7, 0.2) : pr(t, 4.3, 0.3) - pr(t, 5.2, 0.1))], z = 1.55
    if (t < 1.3) gorra(g, ...cab, z, 1, -0.03)
    else if (t < 3.4) { const [x, y] = arco(t, 1.3, 0.42, [460, piso - 480], G, 150), u = cl((t - 1.3) / 0.42), h = t > 1.72 ? 0.22 * exp(-4 * (t - 1.72)) * sin((t - 1.72) * 13) : 0; gorra(g, x, y, z, 1, 0.16 * u + h) }
    else if (t < tira) { const [x, y] = arco(t, 3.4, 0.4, G, cab, 130); gorra(g, x, y, z, t < 3.6 ? 1 : -1, t < 4.25 ? 0.05 : -0.1) }
    else { const [x, y] = arco(t, tira, 0.6, [420, piso - 400], [715, piso + 60], 330), u = cl((t - tira) / 0.6), d = pr(t, tira + 0.6, 0.4, 'out2'); if (u >= 1) sombra(g, x + 40 * d, piso + 222, 270); gorra(g, x + 40 * d, y - salto(t, tira + 0.6, 0.22, 34), z, -1, -0.1 - 2.76 * u - 0.36 * d) }
  })

  // Le enseña la frase y se va con la frase
  pieza('r-escena-maestra', {
    pal: 'escena', hold: 7, que: 'Una burbuja le enseña a otra a decir una frase; cuando le sale perfecta, se va por la puerta de al lado', a: 'qué|buscás|lograr?', dicen: ['que|buscas|lograr', 'qué|buscás|lograr!'], b: 'competencia,|buen día',
  }, (g, t, p) => {
    const piso = 1450, X = 738, ab = 4.35, en = 4.7, k = pr(t, ab, 0.4, 'sua'), ade = pr(t, en, 0.5, 'sua'), s = va(t, [[0, ''], [1.15, p.dicen[0]], [2.6, p.dicen[1]], [5.35, p.b]]), sal = pr(t, 3.75, 0.2, 'sua') - pr(t, 4.05, 0.2, 'sua')
    const alumna = (x, y, e) => pisa(g, x, y - salto(t, 2.6, 0.34, 60) - 14 * abs(sin(ade * PI * 2)), { e, r: 0.13 * sal, k: cae(t, 1.15, 0.07) + cae(t, 2.94, 0.14) + cae(t, 5.35, 0.08) }, () => actor(g, s, 0, 0, s === p.b ? 510 : 430, 120, { ...(s ? {} : { mudo: [1, 0.7], s: 92, an: 380 }), sombra: ade < 0.1, poses: [[0, 'parado'], [0.5, 'sentado', 0.2], [2.55, 'parado', 0.12], [5.35, 'estirado', 0.2]] }))
    V9.piso(g, piso)
    V9.puerta(g, X, piso, { w: 530, h: 1000, bisagra: 'd', abre: k, luz: '#e8c98a', dentro: c => { g.rect(c.x0, piso - 130, c.w, 130, 0, '#d3b06c'); if (ade > 0.02) alumna(X, piso - 60 * ade, 1 - 0.05 * ade) } })
    // la que enseña: marca cada palabra, festeja y se queda sola con la frase
    pisa(g, 272, piso - salto(t, 0.35, 0.32, 50) - salto(t, 1.95, 0.32, 50) - salto(t, 3.15, 0.36, 90), { k: cae(t, 0.67, 0.1) + cae(t, 2.27, 0.1) + cae(t, 3.51, 0.15) + 0.07 * pr(t, 5.65, 0.6, 'sua'), r: -0.06 * pr(t, 5.65, 0.6, 'sua') }, () => actor(g, p.a, 0, 0, 430, 120, { yo: true, poses: [[0, 'parado'], [5.65, 'sentado', 0.6]] }))
    if (ade <= 0.02) alumna(X, piso, 1)
  })

  // Lo que sabe el que se va no pasa por la puerta
  const cajon = (g, s, w, h) => { const c = '#c99f68'; g.rect(-w / 2, -h, w, h, 6, c); g.rect(-w / 2, -h, w, 58, 6, col(c, '#ffffff', 0.16)); g.rect(-46, -h, 92, 132, 0, col(c, '#ffffff', 0.34)); g.rect(-w / 2, -14, w, 14, 0, col(c, '#000000', 0.14)); tx(g, s, 0, -h * 0.4, min(120, 120 * (w - 90) / an(s, 120, 600)), '#3d2a10', 'c', 600) }
  pieza('r-escena-caja-mudanza', {
    pal: 'escena-noche', hold: 7, que: 'El que se va quiere llevarse una caja que no pasa por la puerta; la deja y el siguiente se sienta encima', caja: 'historial', a: 'me voy', b: 'y esto|qué es?',
  }, (g, t, p) => {
    const piso = 1440, X = 300, W = 400, wc = 540, hc = 420, za = cabe(g, p.a, 345, 104), ha = za * 2.08, tt = [1.25, 2.05], baja = 2.75, en = 3.35, cierra = 4.0
    const cam = pr(t, 0.05, 1.0, 'out2'), x = mix(1420, X, cam), h = cam < 1 ? abs(sin(cam * PI * 5)) * 22 : 0, emp = tt.reduce((a, v) => a + pr(t, v, 0.13, 'in2') * (1 - pr(t, v + 0.13, 0.4, 'sua')), 0), tiembla = tt.reduce((a, v) => { const u = t - v - 0.13; return a + (u > 0 ? exp(-9 * u) * sin(u * 52) : 0) }, 0), ade = pr(t, en, 0.45, 'sua')
    V9.piso(g, piso)
    const sale = o => pisa(g, x - 200 * pr(t, 3.75, 0.4, 'in2'), piso - 60 * ade - h, { e: 1 - 0.06 * ade, r: 0.02 * tiembla }, () => actor(g, p.a, 0, 0, 345, 104, { yo: true, sombra: ade < 0.1, poses: [[0, 'parado'], [baja + 0.4, 'estirado', 0.15]] }))
    V9.puerta(g, X, piso, { w: W, h: 1010, bisagra: 'i', abre: 1 - pr(t, cierra, 0.35, 'in2'), dentro: () => ade > 0.02 && t < 4.2 && sale() })
    g.en(10 * tiembla, 0, {}, () => { if (ade <= 0.02) sale() })
    // la caja va sobre la cabeza, choca dos veces contra el marco y queda en el piso
    const K = [768, piso], u = cl((t - baja) / 0.46), [cx, cy] = t < baja ? [x, piso - ha - h - 54 * emp] : arco(t, baja, 0.46, [X, piso - ha], K, 90), sube = 4.45, llega = 5.05
    if (u > 0) sombra(g, K[0], piso + 8, wc * u, 0.3 * u)
    pisa(g, cx, cy, { r: 0.045 * tiembla + 0.05 * sin(u * PI), e: 1 - 0.05 * emp, k: cae(t, baja + 0.46, 0.09) + cae(t, llega, 0.14) }, () => cajon(g, p.caja, wc, hc))
    const v = cl((t - sube) / 0.6), hu = 1 - (cae(t, llega, 0.14)); if (v > 0) { const [bx, by] = arco(t, sube, 0.6, [1420, piso - 60], [K[0], piso - hc * hu], 330); pisa(g, bx, by, { k: cae(t, llega, 0.15), r: v < 1 ? -0.12 * (1 - v) : -0.05 * pr(t, 5.6, 0.3, 'sua') }, () => actor(g, p.b, 0, 0, 520, 126, { sombra: false, poses: [[0, 'parado'], [llega, 'sentado', 0.2]] })) }
  })

  // El cartel con el nombre de alguien que no viene
  pieza('r-escena-aeropuerto', {
    pal: 'escena-dm', hold: 7, que: 'Espera con un cartel mientras salen todos los pasajeros; al final el cartel lo levanta el que limpia', vuelo: 'vuelo de las 9', nombre: 'RAMÓN', b: 'es usted|Ramón?',
  }, (g, t, p) => {
    const piso = 1400, corte = 3.85, fin = t >= corte, junta = 5.0
    V9.piso(g, piso); if (fin) g.rect(-20, -20, 1120, 1960, 0, alfa('#20262c', 0.58))
    // ventanal al fondo y el tablero
    for (let i = 0; i < 4; i++) g.rect(60 + i * 245, 620, 225, 560, 0, fin ? '#5d6f80' : '#cfe0ec'); g.rect(60, 330, 960, 170, 22, '#1b2126'); tx(g, p.vuelo, 540, 415, min(108, 108 * 860 / an(p.vuelo, 108, 500)), fin ? alfa('#f4cf73', 0.35) : '#f4cf73', 'c', 500)
    const cartel = (x, y, r, k = 1) => g.en(x, y, { r }, () => { g.rect(-11, -40, 22, 300, 4, '#8a6b43'); g.rect(-245 * k, -260, 490 * k, 230, 10, '#ffffff'); g.rect(-245 * k, -260, 490 * k, 230, 10, null, '#c3c8ce', 4); tx(g, p.nombre, 0, -145, min(118, 118 * 420 / an(p.nombre, 118, 700)), '#121416', 'c', 700) })
    const val = (x, c) => { g.linea([[x + 40, piso - 180], [x + 40, piso - 260], [x + 100, piso - 260], [x + 100, piso - 180]], '#5a626a', 10); g.rect(x, piso - 186, 140, 172, 18, c); g.circ(x + 28, piso - 8, 11, '#3a4046'); g.circ(x + 112, piso - 8, 11, '#3a4046') }
    if (!fin) { const Q = [[0.0, 300, '#3b53ff'], [0.42, 380, '#c4574a'], [0.95, 270, '#3a4046'], [1.3, 340, '#d9a441'], [1.95, 300, '#4b7a63']]; let alza = 0
      const pasan = Q.map(([a, w, c]) => { const v = cl((t - a) / 1.25), x = mix(1300, -420, v); alza = max(alza, exp(-(((x - 520) / 200) ** 2))); return [v, x, w, c, a] })
      const y = piso - 330 - 70 * alza + 80 * pr(t, 3.15, 0.45, 'sua'), r = 0.03 * sin(t * 5) * alza - 0.1 * pr(t, 3.15, 0.45, 'sua')
      // detrás va el que espera; los pasajeros le cruzan por delante
      V9.dm(g, '', 380, piso, { a: 'c', v: 'b', s: 100, an: 500, mudo: [1, 0.6], yo: true, blando: pr(t, 3.15, 0.45, 'sua') }); cartel(380, y, r)
      for (const [v, x, w, c, a] of pasan) if (v > 0 && v < 1) { const s = abs(sin((t - a) * 14)) * 16; sombra(g, x, piso + 66, w * 1.2); g.en(0, 60, {}, () => val(x + w / 2 + 6, c)); V9.dm(g, '', x, piso + 60 - s, { a: 'c', v: 'b', s: 84, an: w, mudo: [1, 0.6], c: '#ffffff' }) } }
    else { // el cartel quedó tirado; la mopa lo encuentra
      const v = pr(t, corte + 0.25, junta - corte - 0.35, 'lin'), x = mix(1330, 640, v), alz = pr(t, junta + 0.12, 0.4, 'back'), bar = v < 1 ? sin(t * 9) : 0, mopa = x - 330 + 50 * bar
      sombra(g, x, piso + 66, 460, 0.2)
      pisa(g, x, piso + 60 - (v < 1 ? abs(sin(t * 9)) * 8 : 0), { r: 0.03 * bar, k: cae(t, junta, 0.08) }, () => actor(g, t < junta + 0.45 ? '' : p.b, 0, 0, 470, 104, { c: '#ffffff', ...(t < junta + 0.45 ? { mudo: [1, 0.6], an: 440, s: 100 } : {}), sombra: false, poses: [[0, 'parado'], [junta + 0.45, 'estirado', 0.2]] }))
      if (alz <= 0) cartel(330, piso + 150, -1.4); else cartel(mix(330, 340, alz), mix(piso + 150, piso - 260, alz), mix(-1.4, -0.06, alz) + 0.03 * sin(t * 6) * (1 - pr(t, 6, 0.3)))
      if (alz <= 0) { g.linea([[x - 190, piso - 250], [mopa, piso + 70]], '#8a6b43', 18); g.rect(mopa - 85, piso + 58, 170, 34, 14, '#e9ecef') } }
  })

  // La mochila del lead
  pieza('r-escena-mochila', {
    pal: 'escena-domingo', hold: 7, que: 'El lead llega cargado y saca una pregunta por vez; con cada respuesta la mochila se achica', dudas: ['y si no|me gusta?', 'y si viajo?', 'y si me|aburro?'], b: 'listo,|era eso',
  }, (g, t, p) => {
    const piso = 1430, X = 320, llega = 0.75, saca = [1.1, 2.4, 3.7], vis = [1.95, 3.25, 4.5], fin = 5.15, H = vis.reduce((a, v, i) => a + [-250, -260, -240][i] * res(t, v + 0.1, 2.2, 0.55), 960), x = mix(-420, X, pr(t, 0, llega, 'out2')) + 150 * pr(t, fin, 0.4, 'sua'), h = t < llega ? abs(sin(t * 12)) * 16 : 0, liv = t >= fin, W = H * 0.62
    V9.piso(g, piso)
    const mochila = (H, W) => { const c = '#3c5a70'; g.linea(V9.curva([[-W * 0.16, -H], [-W * 0.12, -H * 1.09], [W * 0.12, -H * 1.09], [W * 0.16, -H]], 8), col(c, '#000000', 0.35), W * 0.05); g.rect(-W / 2, -H, W, H, [W * 0.36, W * 0.36, W * 0.14, W * 0.14], c); g.rect(-W * 0.36, -H * 0.42, W * 0.72, H * 0.34, W * 0.08, col(c, '#ffffff', 0.12)); g.rect(-W / 2, -H * 0.62, W, H * 0.035, 0, col(c, '#000000', 0.25)); g.rect(-W * 0.045, -H * 0.66, W * 0.09, H * 0.12, W * 0.02, '#d9b979') }
    const abre = saca.reduce((a, v) => a + cae(t, v, 0.12), 0)
    if (!liv) { sombra(g, x + 40, piso + 6, W * 1.1); pisa(g, x + 60, piso - h, { k: 0.02 * sin(t * 3) + abre, r: 0.03 * (1 - pr(t, llega, 0.3)) }, () => mochila(H, W)) }
    // cada duda sale de arriba, cae en la pila y se tilda en azul cuando se la contestan
    let base = piso; p.dudas.forEach((s, i) => { const z = cabe(g, s, 440, 88), hb = z * (0.84 + 1.24 * s.split('|').length), u = cl((t - saca[i]) / 0.55), y = base; base -= hb + 14; if (u <= 0) return; const [bx, by] = arco(t, saca[i], 0.55, [x + 60, piso - H * 0.9], [780, y], 230), w = an(s, z) + z * 1.28
      const vase = pr(t, fin - 0.25 + 0.07 * (2 - i), 0.38, 'in2'); if (vase >= 1) return // contestadas, dejan el lugar libre
      pisa(g, bx + 640 * vase, by, { e: 0.4 + 0.6 * u, r: 0.5 * sin(u * PI) * (1 - u) + (i === 1 ? 0.012 : -0.012), k: cae(t, saca[i] + 0.55, 0.14) }, () => { V9.wa(g, s, 0, 0, { a: 'c', v: 'b', s: z, an: 1200, cola: false, c: '#fffdf6' }); if (t >= vis[i]) g.en(w / 2 - 20, -hb + 14, { s: 1 + 0.35 * exp(-9 * (t - vis[i])) }, () => { g.circ(0, 0, 50, '#ffffff'); V9.tildes(g, 31, 0, 60, 3) }) }) })
    // el lead carga adelante; al final la mochila le cuelga de un costado
    if (liv) { const r = 0.5 * exp(-1.6 * (t - fin)) * sin((t - fin) * 7); g.en(x + 330, piso - 440, { r: r + 0.06 }, () => { g.linea([[-60, 6], [0, 0], [0, 90]], '#26394a', 12); g.en(0, 262, {}, () => mochila(178, 128)) }) }
    pisa(g, x, piso - h, { k: cae(t, llega, 0.08) + cae(t, fin + 0.1, 0.12) }, () => actor(g, liv ? p.b : '', 0, 0, 600, 160, { ...(liv ? {} : { mudo: [1, 0.7], an: 400, s: 92 }), poses: [[0, 'flojo'], [vis[0], 'sentado', 0.4], [vis[2], 'parado', 0.4], [fin, 'estirado', 0.2]] }))
  })

  // ══ Esperas ══
  // Los pisos son los días
  pieza('r-escena-ascensor-dias', {
    pal: 'escena-dm', hold: 7, que: 'Ascensor de vidrio: en cada día se abre la puerta, no sube nadie, y llega arriba sola', lead: 'subís?', pisos: ['piso martes', 'piso jueves', 'piso *nunca'],
  }, (g, t, p) => {
    const L = 230, R = 850, techo = 640, base = 1390, llega = [0.75, 2.7, 4.95], F = 1.0 * pr(t, -0.15, 0.9, 'inout') + pr(t, 1.95, 0.75, 'inout') + 2 * pr(t, 3.9, 1.05, 'inout'), AL = 1010, i = llega.filter(v => t >= v).length - 1, noche = cl(F - 2.6)
    // el edificio pasa por detrás; después del jueves se acaban los pisos y queda el cielo
    g.recorta(c => c.rect(L, 0, R - L, 1920), () => { g.rect(L, 0, R - L, 1920, 0, col('#cdd5dc', '#1f2a36', noche)); for (let f = -1; f <= 3; f++) { const y = base + (F - f) * AL; if (y < -200 || y > 2950) continue; g.rect(L, y - AL + 90, R - L, AL - 90, 0, f % 2 ? '#e8d9ba' : '#d6dfe2'); g.rect(L + 70, y - 560, 170, 250, 6, f % 2 ? '#b9cddb' : '#9db4c5'); g.rect(R - 190, y - 130, 90, 130, [4, 4, 20, 20], '#a5694c'); for (const a of [-0.5, -0.1, 0.35]) g.elip(R - 145 + a * 90, y - 220 + abs(a) * 60, 26, 92, '#5d8d68', null, 0, a); g.rect(L, y, R - L, 90, 0, '#8c959e') }
      if (noche > 0) for (let j = 0; j < 14; j++) g.circ(L + 40 + rnd(j, 1) * (R - L - 80), 200 + rnd(j, 2) * 1050, 3 + 3 * rnd(j, 3), alfa('#ffffff', 0.8 * noche)) })
    // hueco y cabina: lo único que no se mueve
    for (const x of [L - 22, R]) g.rect(x, 0, 22, 1920, 0, '#a7afb8'); const fr = llega.reduce((a, v) => a + cae(t, v, 0.03), 0); g.rect(L, 0, R - L, 1920, 0, alfa('#ffffff', 0.05))
    g.en(0, -260 * fr, {}, () => { g.rect(526, 0, 28, techo, 0, '#6b747d'); g.rect(L, techo - 44, R - L, 44, 0, '#3f474f'); g.rect(L, base, R - L, 44, 0, '#3f474f')
      const ab = llega.reduce((a, v, j) => a + pr(t, v + 0.08, 0.3, 'sua') - (j < 2 ? pr(t, v + 0.88, 0.26, 'sua') : 0), 0), mira = llega.reduce((a, v, j) => a + pr(t, v + 0.3, 0.22, 'sua') - (j < 2 ? pr(t, v + 0.9, 0.25, 'sua') : pr(t, 5.75, 0.4, 'sua')), 0), an2 = (R - L) / 2
      pisa(g, 540, base, { r: 0.075 * mira, k: -0.6 * fr + llega.reduce((a, v) => a + cae(t, v + 0.3, 0.05), 0) }, () => actor(g, p.lead, 0, 0, 500, 150, { yo: true, poses: [[0, 'parado'], [2.05, 'sentado', 0.4], [5.75, 'flojo', 0.5]] }))
      for (const l of [-1, 1]) { const w = an2 * (1 - 0.88 * ab), x = l < 0 ? L : R - w; g.rect(x, techo, w, base - techo, 0, alfa('#ffffff', 0.3)); g.rect(l < 0 ? x + w - 10 : x, techo, 10, base - techo, 0, '#59626b'); g.poli([[x + w * 0.2, base], [x + w * 0.42, base], [x + w * 0.8, techo], [x + w * 0.58, techo]], alfa('#ffffff', 0.2)) } })
    g.rect(0, 0, 1080, 530, 0, g.P.bg); V9.titular(g, p.pisos[max(0, i)], 540, 385, { s: 196, an: 950, ...(i === 2 ? { sel: 5.35 } : {}) })
  })

  // El apuntador
  pieza('r-escena-apunta', {
    pal: 'escena-noche', hold: 7, que: 'El apuntador le susurra la línea, la burbuja del escenario repite cualquier cosa y la pregunta la termina haciendo el público', a: 'preguntale|para qué', b: 'parapeto', c: '¿para qué?',
  }, (g, t, p) => {
    const Y = 1110, dice = t >= 3.0, sop = [1.35, 2.05], fin = 5.2, bul = '#0b1310', tel = '#7c2f2a'
    V9.piso(g, 1000, { c: '#3a2f22' }); g.elip(640, Y + 6, 400, 60, alfa('#f3dba6', 0.3)); g.poli([[560, -20], [720, -20], [1040, Y], [240, Y]], alfa('#e6c27e', 0.1))
    // el del escenario: escucha, escucha mal y lo dice fuerte
    const inc = sop.reduce((a, v) => a + pr(t, v, 0.2, 'sua') - pr(t, v + 0.5, 0.2, 'sua'), 0), z = cabe(g, p.b, 600, 150)
    pisa(g, 670, Y - salto(t, 2.78, 0.26, 40), { r: -0.09 * inc, k: cae(t, 3.04, 0.16) }, () => actor(g, dice ? p.b : '', 0, 0, 600, 150, { yo: true, ...(dice ? {} : { mudo: [1], an: 480, s: z }), poses: [[0, 'parado'], [3.04, 'estirado', 0.15], [4.6, 'flojo', 0.6]] }))
    // telón y bambalina: el apuntador se asoma
    const pliegue = (x0, n, w) => { for (let i = 0; i < n; i++) { g.rect(x0 + i * w, -20, w, 1040, 0, i % 2 ? tel : col(tel, '#000000', 0.22)); g.elip(x0 + (i + 0.5) * w, 1020, w / 2, 16, i % 2 ? tel : col(tel, '#000000', 0.22)) } }
    pliegue(990, 2, 60)
    const as = pr(t, 0.7, 0.4, 'out5') - pr(t, 4.35, 0.5, 'sua'), hb = sop.reduce((a, v) => a + salto(t, v, 0.3, 26), 0)
    if (as > 0) pisa(g, mix(-300, 330, as), 760 - hb, { r: 0.07 * as }, () => actor(g, p.a, 0, 0, 500, 88, { c: '#f5efe2', sombra: false })); pliegue(-20, 2, 62); g.rect(-20, -20, 1120, 250, 0, col(tel, '#000000', 0.34)); for (let i = 0; i < 9; i++) g.elip(60 + i * 122, 230, 62, 34, col(tel, '#000000', 0.34))
    // el público, de espaldas: se mira, y una pregunta
    const mir = pr(t, 3.95, 0.3, 'sua') - pr(t, 4.85, 0.25, 'sua'), hab = t >= fin; g.rect(-20, 1500, 1120, 460, 0, '#070c0a')
    pisa(g, 262, 1512, { r: 0.11 * mir }, () => V9.wa(g, '', 0, 0, { a: 'c', v: 'b', s: 130, ancho: 420, c: bul, cola: false, visto: false }))
    pisa(g, 730, 1512 - salto(t, fin - 0.16, 0.24, 34), { r: -0.11 * mir, k: cae(t, fin + 0.08, 0.12) }, () => hab ? actor(g, p.c, 0, 0, 560, 124, { sombra: false }) : V9.wa(g, '', 0, 0, { a: 'c', v: 'b', s: 130, ancho: 470, c: bul, cola: false, visto: false }))
  })

  // ══ El grupo ══
  // La foto del equipo
  pieza('r-escena-foto-grupal', {
    pal: 'escena', hold: 7, que: 'Se acomodan para la foto: una sale movida, se repite, y en cada foto falta gente', a: 'el equipo', nombres: ['Julián', 'Sofi', 'Fede', 'Pau'], b: 'otra, que|salí movida', c: 'el *equipo',
  }, (g, t, p) => {
    const piso = 1380, Q = [[270, 1150, 130, 0], [800, 1150, 130, 1], [330, piso + 40, 140, 2], [780, piso + 40, 140, 3]], F = [1.45, 3.75, 5.35], foto = v => t >= v && t < v + (v === F[2] ? 99 : 1.0), n = F.filter(v => t >= v).length
    // hay = quiénes están · mov = la que se movió · quieta = foto
    const grupo = (hay, mov, quieta) => { V9.piso(g, piso - 110); V9.banco(g, 540, piso - 60, { w: 900, h: 170 }); for (const [x, y, z, j] of Q) if (hay.includes(j)) { const s = p.nombres[j], W = 420, u = quieta ? 0 : t * 5 + j * 1.9, dib = (dx, o, e = 1) => g.en(dx, 0, { o }, () => pisa(g, x, y - abs(sin(u)) * 9, { r: 0.02 * sin(u) }, () => actor(g, s, 0, 0, W, z, { yo: j % 2 === 1, sombra: e === 1 }))); if (quieta && mov === j) for (let q = 0; q < 6; q++) dib((q - 2) * 34, 0.26, q ? 0 : 1); else dib(0, 1) } }
    const revela = (hay, mov, r) => { g.fondo('#cfc8b8'); g.en(540, 1050, { r }, () => { V9.resplandor(g, V9.caja(-470, -560, 940, 1120), 1, { alcance: 60, fuerza: 0.5, c: '#5a5344' }); g.rect(-480, -580, 960, 1160, 8, '#ffffff'); g.recorta(c => c.rect(-436, -536, 872, 960), () => { g.rect(-436, -536, 872, 960, 0, g.P.bg); g.en(-540 * 0.86, -1190 * 0.86, { s: 0.86 }, () => grupo(hay, mov, true)) }) }) }
    if (foto(F[0])) revela([0, 1, 2, 3], 1, -0.025)
    else if (foto(F[1])) revela([0, 1, 3], 3, 0.02)
    else if (foto(F[2])) revela([3], -1, -0.015)
    else if (n === 1) { grupo([0, 2, 3], -1); pisa(g, 755, 1150 - salto(t, 2.5, 0.3, 40), { k: cae(t, 2.8, 0.12) }, () => actor(g, p.b, 0, 0, 520, 110, { sombra: false, yo: true })) }
    else if (n === 2) grupo([3], -1); else grupo([0, 1, 2, 3], -1)
    V9.titular(g, n > 2 ? p.c : p.a, 540, 325, { s: 190, an: 940, ...(n > 2 ? { sel: 6.0 } : {}) })
    for (const v of F) { const k = 1 - pr(t, v, 0.28, 'out2'); if (t >= v && k > 0) g.rect(-20, -20, 1120, 1960, 0, alfa('#ffffff', k)) }
  })

  // Teléfono descompuesto
  pieza('r-escena-pasa-papel', {
    pal: 'escena-domingo', hold: 7, que: 'El pedido del lead baja de repisa en repisa, de oreja en oreja, y al último le llega otra cosa', dicen: ['quiero empezar|en enero', 'quiere empezar|un enero', 'quiere un perro|en enero', 'quiere un *perro'],
  }, (g, t, p) => {
    const tt = [0.2, 1.65, 3.05, 4.45], Y = [560, 875, 1190, 1490], X = [385, 695, 385, 690]
    p.dicen.slice(0, 4).forEach((s, i) => { const ya = t >= tt[i], sig = tt[i + 1], lado = X[i] < 540 ? 1 : -1, q = sig == null ? 0 : pr(t, sig - 0.5, 0.24, 'sua') - pr(t, sig + 0.12, 0.26, 'sua'), oye = pr(t, tt[i] - 0.45, 0.22, 'sua') - pr(t, tt[i], 0.18, 'sua'), W = 650
      const x0 = lado > 0 ? -20 : X[i] - 310; g.rect(x0, Y[i], lado > 0 ? X[i] + 330 : 1100 - x0, 26, 0, '#8a7248'); g.rect(x0, Y[i] + 26, lado > 0 ? X[i] + 330 : 1100 - x0, 12, 0, alfa('#000000', 0.12))
      // el que pasa se inclina hacia abajo; el que escucha, hacia arriba
      pisa(g, X[i] + lado * 26 * q, Y[i], { r: lado * 0.085 * q + lado * 0.06 * (i ? oye : 0), k: cae(t, tt[i], 0.14) }, () => actor(g, ya ? s.replace('*', '') : '', 0, 0, W, i === 3 ? 100 : 90, { yo: i === 3, ...(ya ? {} : { mudo: [1], an: 330, s: 88 }), ...(i === 3 && ya ? { s: cabe(g, s.replace('*', ''), 640, 104) } : {}), poses: [[0, 'parado'], [i === 3 ? 5.5 : 99, 'flojo', 0.4]] })) })
  })

  // Cada pregunta le suma altura
  pieza('r-escena-crece-marca', {
    pal: 'escena-dm', hold: 7, que: 'Cada vez que le preguntan algo, el lead crece y le hacen otra marca en el marco; cuando llega, entra', dicen: ['info', 'vendo|cursos', 'y no|llego a|contestar|los dms'], preguntas: ['te|escucho', 'y qué|más?'], b: 'ya pasa|por la *puerta',
  }, (g, t, p) => {
    const piso = 1450, X = 710, W = 560, H = 820, tt = [0, 1.5, 3.2], ab = 4.75, en = 5.1, ade = pr(t, en, 0.55, 'sua'), Z = [80, 100, 136], alto = i => { const s = p.dicen[i], z = cabe(g, s, 500, Z[i]); return z * (1.0 + 1.26 * s.split('|').length) }, i = tt.filter(v => t >= v).length - 1, h1 = alto(i), h0 = i ? alto(i - 1) : h1, e = i ? mix(h0 / h1, 1, res(t, tt[i], 2.3, 0.45)) : 1, xm = X - W / 2 - 34
    V9.piso(g, piso)
    const lead = () => pisa(g, X, piso - 70 * ade - 12 * abs(sin(ade * PI * 2)), { e: e * (1 - 0.06 * ade) }, () => actor(g, p.dicen[i], 0, 0, 500, Z[i], { sombra: ade < 0.1, poses: [[0, 'parado'], [4.3, 'estirado', 0.25]] }))
    V9.puerta(g, X, piso, { w: W, h: H, bisagra: 'd', abre: pr(t, ab, 0.4, 'sua'), luz: '#e8c98a', dentro: c => { g.rect(c.x0, piso - 140, c.w, 140, 0, '#d3b06c'); if (ade > 0.02) lead() } })
    if (ade <= 0.02) lead()
    // una marca gruesa en el marco a cada altura: sale del lead hacia la izquierda y se queda
    tt.forEach((v, j) => { const k = pr(t, v + 0.55, 0.22, 'sua'); if (k > 0) { const y = piso - alto(j); g.linea([[xm + 62, y], [xm + 62 - 150 * k, y + 5]], '#1b1f24', 16) } })
    p.preguntas.slice(0, 2).forEach((s, j) => { const a = [0.75, 2.45][j], f = [2.3, 9][j]; if (t >= a && t < f) pisa(g, 195, piso, { k: cae(t, a, 0.14), r: 0.05 * (pr(t, a + 0.1, 0.2) - pr(t, a + 0.7, 0.2)) }, () => actor(g, s, 0, 0, 365, 96, { yo: true })) })
    if (t >= en + 0.35) V9.titular(g, p.b, 540, 325, { s: 168, an: 960, t0: en + 0.35, sel: 6.0 })
  })

  // El reflector sigue a la equivocada
  pieza('r-escena-luz-camerino', {
    pal: 'escena-noche', hold: 7, que: 'El reflector sigue a la que hace reír; la que venía a pagar habla en la sombra y la luz le llega tarde', a: 'jajaja|buenísimo', b: 'yo quería|pagar',
  }, (g, t, p) => {
    const Y = 1300, xa = mix(285, 318, 0.5 + 0.5 * sin(t * 1.3)), va2 = pr(t, 4.75, 0.6, 'inout'), lx = mix(xa, 775, va2) + 14 * sin((t - 5.3) * 9) * exp(-4 * max(0, t - 5.3)) * (t > 5.3 ? 1 : 0), luzEn = x => cl(1 - (abs(x - lx) - 200) / 190)
    V9.piso(g, 1120); g.poli([[492, 60], [588, 60], [lx + 290, Y + 8], [lx - 290, Y + 8]], alfa('#f0d296', 0.17)); g.elip(lx, Y + 8, 290, 52, alfa('#f3dba6', 0.62))
    g.en(540, 40, { r: -(lx - 540) / 1300 }, () => g.rect(-78, -90, 156, 130, 16, '#070c0a'))
    // la graciosa: salta y no para de reírse
    const ri = 1 - pr(t, 4.9, 0.3), sa = abs(sin(t * 7.4)) * 42 * ri * (0.55 + 0.45 * sin(t * 1.7)), oa = 0.2 + 0.8 * luzEn(xa)
    g.en(0, 0, { o: oa }, () => pisa(g, xa, Y - sa, { r: 0.05 * sin(t * 7.4) * ri, k: 0.05 * (1 - sa / 42) * ri }, () => actor(g, p.a, 0, 0, 470, 116)))
    // la otra llega despacio, lo dice bajito, espera y se baja
    const ba = pr(t, 4.0, 0.75, 'in2'), xb = mix(1330, 795, pr(t, 0.85, 0.9, 'out2')) + 620 * ba, an3 = t < 1.75 || ba > 0 ? abs(sin(t * 12)) * 12 : 0
    if (t > 0.85 && ba < 1) g.en(0, 0, { o: 0.84 }, () => pisa(g, xb, Y + 40 - an3 - salto(t, 2.45, 0.3, 34) + 60 * ba, { k: 0.1 * pr(t, 3.35, 0.45, 'sua'), r: -0.05 * (pr(t, 2.4, 0.2, 'sua') - pr(t, 3.0, 0.3, 'sua')) }, () => actor(g, p.b, 0, 0, 440, 108, { sombra: false, poses: [[0, 'parado'], [3.35, 'sentado', 0.45]] })))
  })

  // Todas adentro y la puerta no abre
  pieza('r-escena-tribuna', {
    pal: 'verde-hondo', hold: 6.8, que: 'Las burbujas llenan el vagón apretadas; frena, se van todas para adelante y la puerta no abre', a: 'disculpá,|bajás?', b: 'yo bajo|acá', c: 'nadie|*abre',
  }, (g, t, p) => {
    const D = 1.7, fren = 3.35, sac = 0.012 * sin(t * 4.2) * (1 - pr(t, fren, 0.2)), vaiv = sac + 0.12 * (pr(t, fren, 0.22, 'sua') - res(t, fren + 0.3, 1.9, 0.4)), X = 540, y0 = 300, y1 = 1090, os = '#12332a'
    // la puerta del vagón, de dos hojas
    g.en(X + (t > 3.95 && t < 4.4 ? 6 * sin(t * 60) : 0), 0, {}, () => { g.rect(-262, y0 - 22, 524, y1 - y0 + 44, 26, col(os, '#000000', 0.35)); for (const l of [-1, 1]) { g.rect(l < 0 ? -240 : 4, y0, 236, y1 - y0, [l < 0 ? 18 : 0, l < 0 ? 0 : 18, 0, 0], '#2f7a60'); g.rect(l < 0 ? -200 : 44, y0 + 46, 156, 250, 18, '#0f2a23') } })
    // el pasaje: cada tanda empuja a la anterior; al frenar se inclinan todas para el mismo lado
    const M = g.memo('vagon', () => { const L = []; for (let r = 0; r < 13; r++) for (let j = 0, x = -60 - 150 * rnd(r, 1); x < 1140; j++) { const n = r * 9 + j, w = 230 + 190 * rnd(n, 2), y = 190 + r * 150; if (y - 190 > y1 + 10 || y < y0 - 20 || x + w < X - 205 || x > X + 205) L.push({ x: x + w / 2, y, w, n, t: -0.4 + D * (0.55 * rnd(n, 3) + 0.45 * (1 - r / 12)) }); x += w * 0.94 } return L })
    const c = g.c; c.save(); c.translate(0, 1920); c.transform(1, 0, -vaiv, 1, 0, 0); c.translate(0, -1920)
    const dice = (s, x, y, t0, yo) => t >= t0 && pisa(g, x, y - salto(t, t0, 0.3, 30), { e: mix(0.6, 1, res(t, t0, 3, 0.55)), k: cae(t, t0 + 0.3, 0.1) }, () => { V9.wa(g, s, 0, 16, { a: 'c', v: 'b', an: 1200, s: cabe(g, s, 520, 124), c: 'rgba(6,30,20,0.3)', visto: false, yo }); actor(g, s, 0, 0, 520, 124, { yo, sombra: false, tema: 'claro' }) })
    for (const { x, y, w, n, t: q } of M) { if (t < q) continue; const k = res(t, q, 1.7, 0.62), lado = x < X ? -1 : 1, o = { a: 'c', v: 'b', s: 82, an: w, mudo: n % 3 ? [1, 0.6] : [0.9, 0.7], yo: n % 2 === 0, visto: false }, X2 = x + lado * (1 - k) * (640 + w), Y = y - (n % 4) * 7
      V9.wa(g, '', X2, Y + 12, { ...o, mudo: [0], c: 'rgba(6,30,20,0.26)' }); V9.wa(g, '', X2, Y, { ...o, tema: 'claro', c: ['#e0fbd4', '#ffffff', '#c6ecb6', '#eef3ec'][n % 4] }) }
    dice(p.a, 292, 1400, 1.95); dice(p.b, 778, 1490, 2.65, true); c.restore()
    if (t >= 4.7) V9.titular(g, p.c, X, 828, { s: 172, an: 430, t0: 4.7, sel: 5.4, c: '#ffffff' })
  })
}
