// Familia 06 · El tiempo de respuesta: lo que se gasta, se lava, llega tarde o se cansa mientras nadie contesta
{ const { pieza, familia, nuevo, pr, va, mix, cl, rnd, alfa, curva, punto, vida, paso, pRect, pRedondo, pElipse, pSuave, pCapsula, TINTA, TIZA, CREMA, TAU } = V9, { abs, sin, cos, min, max, floor, sqrt, PI, atan2, exp } = Math
  const ruta = (c, q) => q.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])), F = 'respuesta'
  // tiza suelta sobre el video: la misma palabra en oscuro detrás, para que se lea también sobre un plano claro
  const tizaS = (g, s, x, y, o) => { for (const d of [4, 8]) g.tiza(s, x + d, y + d, { ...o, c: '#10151a' }); return g.tiza(s, x, y, o) }
  familia(F, 'El tiempo de respuesta', 'Lo que le pasa al lead mientras nadie contesta.')

  // ── 1 · mate en corte: la yerba es maíz porque la yerba es el lead. Cada hora, una cebada; la tinta se va de arriba hacia abajo
  { const X = 590, Y = 1120, M = (d, b) => pSuave([[-200 + d, -300], [-250 + d, -160], [-310 + d, 40], [-262 + d, 230], [-120 + d * 0.5, 330 - d], [120 - d * 0.5, 330 - d], [262 - d, 230], [310 - d, 40], [250 - d, -160], [200 - d, -300]], 8, false), FUERA = M(0), DENTRO = M(46)
    const SUP = pSuave([[-300, -215], [-150, -205], [0, -150], [140, -110], [300, -105]], 8, false), HOJAS = Array.from({ length: 300 }, (_, i) => [mix(-262, 262, rnd(i, 1)), mix(-215, 292, rnd(i, 2)), rnd(i, 3) * TAU, 9 + 22 * rnd(i, 4), i % 6 ? 4.5 : 8])
    nuevo('06-pava', { w: 900, h: 640, p: { pico: [-448, -92] }, dib(g) { g.trazo(curva([[-120, -190], [-60, -330], [150, -340], [230, -190]], 10), { lw: 26, c: 'tinta' }); g.forma([[-448, -106], [-404, -124], [-190, 40], [-190, 190], [-250, 120]], 'tema', { som: [0, -14] }); g.forma(pSuave([[-190, -170], [250, -170], [330, 40], [330, 250], [-250, 250], [-250, 40]], 6), 'tema', { som: [-40, -24] }); g.forma(pRect(-130, -214, 320, 44), 'oscuro', { lw: 5 }); g.forma(pElipse(30, -236, 34, 26, 18), 'papel', { lw: 5 }) } })
    pieza('x-resp-mate', F, { pal: 'rojo', hold: 5.8, que: 'Un mate en corte: cada hora es una cebada más y la yerba va perdiendo la tinta', tit: 'Ese lead ya|está *lavado', horas: ['10:00', '12:00', '15:00'] }, (g, t, p) => {
      const T = [0.45, 1.5, 2.5], L = T.reduce((a, s) => a + va(t, s + 0.12, 0.75, 'sua') / 3, 0), fr = mix(-250, 330, L)
      g.piso(Y + 334)
      g.en(X, Y, {}, () => {
        g.forma(FUERA, 'tema', { som: [-34, -10] }); g.forma(DENTRO, 'papel', { lw: 5 })
        g.recorta(c => ruta(c, DENTRO), c => { const zona = [...SUP, [300, 340], [-300, 340]]; g.poli(zona, g.P.b)
          g.recorta(q => ruta(q, zona), () => { const o = []; for (let i = 0; i <= 14; i++) o.push([-300 + i * 43, fr + 20 * sin(i * 1.3 + 1) + 12 * sin(i * 2.9)]); g.poli([[-300, -400], ...o, [302, -400]], g.P.bg)
            for (const [x, y, a, l, w] of HOJAS) { const s = cl((fr - y) / 90 + 0.5); g.linea([[x, y], [x + cos(a) * l, y + sin(a) * l]], s > 0.5 ? g.P.ln : TINTA, w) } })
          g.trazo(SUP, { lw: 6 }) })
        g.forma(pCapsula([20, 170], [-216, -560], 12), 'papel', { lw: 5 }); g.forma(pElipse(28, 196, 38, 50, 20), 'papel', { lw: 5 }); g.trazo([[10, 176], [46, 176]], { lw: 5 }); g.trazo([[8, 204], [48, 204]], { lw: 5 })
        g.forma(pRect(-216, -334, 432, 46), 'papel', { som: [-26, 0] }) })
      for (const s of T) { const k = va(t, s - 0.4, 0.34, 'borde') * (1 - pr(t, s + 0.6, 0.3, 'in2')); if (k <= 0) continue; const b = g.objeto('06-pava', 962 + 640 * (1 - k), 640, { s: 560, r: -20 * va(t, s - 0.16, 0.2, 'sua') * (1 - va(t, s + 0.42, 0.15)) }), [x, y] = b.p.pico
        if (t > s && t < s + 0.5) g.trazo([[x - 4, y + 6], [x - 12, Y - 140]], { k: cl((t - s) / 0.1), k0: cl((t - s - 0.38) / 0.12), lw: 17, dash: [70, 20], corre: -t * 1500, c: g.P.mu }) }
      p.horas.slice(0, 3).forEach((h, i) => g.rotulo(h, 70, Y - 150 + i * 178, [X - [246, 300, 262][i], Y - 143 + i * 173], { t0: T[i] + 0.3, a: 'i' }))
      g.titular(p.tit, 90, 230, { t0: 3.7, clave: 4.35, s: 142 })
    }) }

  // ── 2 · buzón en corte: se contesta el de arriba; la cámara baja hasta el primero que llegó
  { const N = 26, BASE = 2860, X = 540, cae = i => [0.05, 0.45, 0.8, 1.1, 1.35][i - N + 5]; let y = BASE
    const S = Array.from({ length: N }, (_, i) => { const h = i ? mix(34, 96, (i / (N - 1)) ** 0.8) : 84; y -= h; return { h, y: y + h / 2, dx: (rnd(i, 1) - 0.5) * 50, r: (rnd(i, 2) - 0.5) * 0.035 } })
    const sobre = (g, i, x, y) => { const { h, r } = S[i], w = 540; g.dib(x, y, { r }, () => { g.forma([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], i % 3 ? 'papel' : 'segundo', { lw: 5, sem: i }); g.trazo([[-w / 2, -h / 2], [-h * 0.4, h * 0.12], [h * 0.4, h * 0.12], [w / 2, -h / 2]], { lw: 4 }) }) }
    pieza('x-resp-buzon-pila', F, { pal: 'rojo', hold: 6.4, que: 'Un buzón lleno: se agarra el de arriba y el primero que llegó queda aplastado en el fondo', tit: 'El primero en|escribir queda|*último' }, (g, t, p) => {
      const saca = va(t, 2.05, 0.6, 'in2'), foco = va(t, 4, 0.5, 'sua')
      g.camara([[0, X, 1010, 1], [2.55, X, BASE + 70, 1.12, 1.9, 'mesa']], () => {
        g.forma([[180, 640], ...pElipse(X, 640, 360, 210, 26, PI, TAU), [900, 640]], 'tema', { som: [-30, -20] }); g.forma(pRect(220, 636, 640, BASE - 636), 'papel', { lw: 5, som: [36, 0], den: 0.2 })
        for (const [x, a, b] of [[180, 640, 700], [180, 830, BASE + 60], [860, 640, 880], [860, 1250, BASE + 60]]) g.forma(pRect(x, a, 40, b - a), 'tema', { lw: 5 })
        g.forma(pRect(180, BASE, 720, 64), 'tema', { som: [0, -14] }); g.piso(BASE + 64, { x0: -600, x1: 1700 })
        S.forEach((s, i) => { const T = cae(i), u = T == null ? 9 : t - T; if (u < 0 || (i === N - 1 && saca >= 1)) return; const e = va(u, 0, 0.2, 'out2'), d = s.y - 765, uc = max(0, u - 0.16), yy = min(s.y, 765 + 2600 * uc * uc), x = mix(-60, X + s.dx, e) + (i === N - 1 ? saca * 900 : 0)
          const dibu = () => { sobre(g, i, x, yy); if (i) g.ficha(x, yy + s.h * 0.04, max(14, s.h * 0.36), i > N - 5 ? {} : { e: 'espera', k: 0.96 * (1 - i / (N - 1)) }) }
          if (i === N - 1 && t > 1.7) { const m = { s: 640, agarra: t > 2 }, mx = x + 470 + 560 * (1 - va(t, 1.7, 0.3, 'borde')), my = yy + 14; g.objeto('mano', mx, my, { ...m, capa: 'atras' }); dibu(); g.objeto('mano', mx, my, { ...m, capa: 'delante' }) } else i && foco ? g.en(0, 0, { o: 1 - 0.72 * foco }, dibu) : dibu() })
        g.en(X + S[0].dx, S[0].y + 4, { sy: 0.42 }, () => { g.poli(pElipse(0, 0, 96), g.P.bg); g.ficha(0, 0, 92, t < 4 ? { e: 'espera', k: 0.99 } : { e: 'perdida' }) })
        g.titular(p.tit, 180, BASE + 230, { t0: 4.15, clave: 5, s: 116, an: 750 })
      })
    }) }

  // ── 3 · el timbre: la cámara va pegada al pulso, por adentro de la pared, hasta un cuarto vacío
  { const P = [[452, 3300], [540, 3300], [540, 2580], [566, 2540], [566, 2440], [540, 2400], [540, 1600], [566, 1560], [566, 1460], [540, 1420], [540, 720], [742, 720]]
    nuevo('06-campana', { w: 320, h: 330, p: { cano: [0, -150], base: [0, 110] }, dib(g, o) { g.forma(pRect(-20, -165, 40, 60), 'tinta', { lw: 4 }); g.forma([[-160, 110], [-120, 60], ...pElipse(0, -10, 108, 110, 18, PI, TAU), [120, 60], [160, 110]], 'tema', { som: [-26, -10] }); g.dib(0, 118, { r: o.gira || 0 }, () => { g.forma(pElipse(0, 26, 34, 34, 18), 'tinta', { lw: 4 }) }) } })
    pieza('x-resp-cable-timbre', F, { pal: 'rojo', hold: 6.2, deriva: 0, que: 'Un dedo toca el timbre y la cámara sube por la pared con el pulso hasta un cuarto vacío', tit: 'Sonó. No|había *quién' }, (g, t, p) => {
      const k = va(t, 0.55, 2.35, 'trayecto'), q = punto(P, k), w = va(t, 2.15, 1.05, 'viaje'), llego = 2.9, suena = t > llego && t < llego + 1.1, ap = va(t, 0.32, 0.12), gi = suena ? sin(t * 52) : 0
      g.cam(mix(q[0] + 10, 980, w), mix(q[1], 890, w), mix(1.36, 1, w), 0, () => {
        g.piso(3620, { x0: -900, x1: 460 }); for (const y of [3560, 2470, 1500]) g.forma(pRect(612, y, 1100, 62), 'tema', { lw: 6, som: [0, -20] })
        if (q[1] > 2200) g.objeto('puerta', 960, 3204, { s: 400 }); if (q[1] > 1200 && q[1] < 3200) g.objeto('cajonera', 930, 2226, { s: 350 })
        g.forma(pRect(380, 430, 1400, 56), 'tema', { som: [0, -18] }); g.forma(pRect(460, 480, 156, 3140), 'tema', { som: [-20, 0], den: 0.3 }); g.forma(pRect(500, 640, 80, 2720), 'papel', { lw: 5 }); g.poli(pRect(574, 688, 50, 64), g.P.bg)
        g.trazo(P, { lw: 8 }); g.trazo(P, { k, lw: 20, c: 'tema' })
        g.forma(pRect(434 + ap * 12 * (1 - va(t, 0.6, 0.15)), 3262, 34, 76), 'papel', { lw: 5 })
        if (q[1] > 2000) g.objeto('mano', 166 - 190 * (1 - va(t, 0, 0.32, 'borde')) + ap * 10 - 260 * va(t, 0.75, 0.5, 'in2'), 3322, { s: 600, espejo: true })
        if (q[1] < 2400) { g.objeto('silla', 1200, 1210, { s: 296 }); g.dib(790 + gi * 5, 770, { r: gi * 0.09 }, () => g.objeto('06-campana', 0, 0, { s: 250, gira: gi * 0.5 })); if (suena) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) if (floor(t * 12) % 2 || i) g.trazo(pElipse(790, 770, 165 + i * 44, undefined, 9, s < 0 ? PI - 0.42 : -0.42, s < 0 ? PI + 0.42 : 0.42), { lw: 7, c: 'tema' }) }
        const u = t - llego - 0.05; if (u < 0) g.ficha(q[0], q[1], 34); else { const T = sqrt(580 / 1700), f = min(1, u / T); g.ficha(790 + 130 * va(u, 0, 1, 'borde') , min(1448, 860 + 1700 * u * u), mix(34, 52, f), f < 1 ? {} : vida(u - T, { espera: 1.35, fin: 'pierde' })) }
      })
      g.titular(p.tit, 90, 220, { t0: 3.6, clave: 4.75, s: 138 })
    }) }

  // ── 4 · círculos de espera: vos avanzás de a un anillo; otro entra de una
  // van acostados, como ondas en el agua: los más grandes se salen del cuadro y no se leen como un blanco de tiro
  { const C = [540, 1100], R = [185, 305, 425, 545, 665], E = 0.6, T = [0.35, 0.95, 1.55]
    pieza('x-resp-radios', F, { pal: 'rojo-plano', hold: 5.4, que: 'Tu setter avanza de a una onda hacia el lead y, cuando le falta una, otro ya está al lado', vos: 'vos', otro: 'otro', tit: 'Llegaste|*segundo' }, (g, t, p) => {
      const paso1 = T.reduce((a, s) => a + va(t, s, 0.3, 'viaje'), 0), r = R[4] - paso1 * 120, a = 2.22, llega = 2.5, o = va(t, llega, 0.36, 'junta'), b = -0.72, ro = mix(1100, 215, o)
      // las ondas ya cruzadas quedan en tinta; las que faltan, punteadas
      R.forEach((q, i) => { const ya = i >= 4 - floor(paso1 + 0.01); g.trazo([...pElipse(...C, q, q * E, 80), [C[0] + q, C[1]]], { lw: ya ? 8 : 6, c: ya ? 'tinta' : g.P.mu, dash: ya ? undefined : [18, 20], fija: true, k: va(t, -0.5 + i * 0.05, 0.5) }) })
      const x = C[0] + cos(a) * r, y = C[1] + sin(a) * r * E, e = va(t, -0.1, 0.2)
      g.ficha(...C, 92, t < llega + 0.3 ? { e: 'espera', k: 0.05 + 0.8 * cl(t / 2.8) } : { e: 'atendida' })
      // la etiqueta corta la onda: lleva papel atrás
      const nom = (s, X, Y, o) => { const w = V9.mide(s, { s: 92, f: 'n', w: 700 }) + 28; g.poli(pRect(X - (o.a ? 14 : w / 2), Y - 50, w, 100), g.P.bg); g.txt(s, X, Y, { s: 92, f: 'n', w: 700, ...o }) }
      if (t > 0.15) nom(p.vos, x - 6, y + 122, {}); g.setter(x, y, 132 * e, { r: -8 })
      if (o > 0) { const X = C[0] + cos(b) * ro, Y = C[1] + sin(b) * ro * E; if (o > 0.9) nom(p.otro, X + 88, Y - 6, { a: 'i', c: g.P.ac }); g.forma(pRect(X - 67, Y - 67, 134, 134), 'tema', { som: [-16, -16] }) }
      g.titular(p.tit, 90, 240, { t0: 3.3, clave: 3.75, s: 158 })
    }) }

  // ── 5 · ocho fichas: el vaciado corre más que quien contesta
  { const N = 8, Y = i => 640 + i * 130, X = 520, V = i => 0.35 + i * 0.4, A = i => 0.75 + i * 1.15
    pieza('x-resp-persigue', F, { pal: 'rojo-plano', hold: 5.5, deriva: 0, que: 'Un cuadrado contesta siempre a la misma velocidad y el vaciado se le escapa; la cámara se abre para alcanzarlo', tit: 'Vas siempre|*atrás' }, (g, t, p) => {
      // arranca pegada a los dos y tiene que abrirse porque el vaciado se va del cuadro
      g.camara([[0, 440, 860, 1.8], [1.05, 540, 960, 1, 2, 'viaje']], () => {
      const n = [1, 2, 3].reduce((a, i) => a + va(t, A(i) - 0.5, 0.5, 'sua'), 0), ys = Y(n), yv = Y(cl((t - V(0) - 0.75) / 0.4, 0, N - 1))
      for (let i = 0; i < N; i++) g.ficha(X, Y(i), 58, vida(t, i ? { llega: V(i), espera: 0.92, fin: 'pierde' } : { llega: 0.1, espera: A(0) - 0.1, vacia: 1.2 }))
      g.setter(X - 210, ys, 132, { r: n % 1 > 0.05 && floor(t * 8) % 2 ? 5 : -3 })
      // la llave roja es la distancia entre quien contesta y quien se cansa
      if (yv - ys > 30) { const x = X + 230; g.trazo([[x - 56, ys], [x, ys], [x, yv], [x - 56, yv]], { lw: 17, c: 'tema' }) }
      }, { acerca: 0.004 })
      g.titular(p.tit, 90, 230, { t0: 3.3, clave: 4.2, s: 150 })
    }) }

  // ── 6 · la respuesta es una cuña; cuando llega, lo que queda de la ficha es más angosto
  { const C = [540, 900], R = 372, G = PI / 180, B = 22, AN = 46
    pieza('x-resp-porcion', F, { pal: 'rojo-plano', hold: 5.4, que: 'Una ficha enorme se gasta como un reloj y la respuesta no entra en lo que queda', carta: 'hola', tit: 'Llegó cuando|ya no *cabía' }, (g, t, p) => {
      const g0 = va(t, 0.2, 2.35, 'lin') * (360 - B), a0 = -PI / 2 + g0 * G, eje = -PI / 2 - B / 2 * G, hondo = R * sin(B / 2 * G) / Math.tan(AN / 2 * G) + 6
      g.poli(pElipse(...C, R, R, 80), g.P.bg)
      g.poli([C, ...pElipse(...C, R, R, 70, a0, PI * 1.5)], g.P.b)
      if (g0 > 1) { const S = [C, ...pElipse(...C, R, R, 70, -PI / 2, a0)]; g.trama(S, { rayas: true, den: 0.3, c: 'tema' }); g.trazo([[C[0], C[1] - R], C, [C[0] + cos(a0) * R, C[1] + sin(a0) * R]], { lw: 8 }) }
      g.trazo([...pElipse(...C, R, R, 80), [C[0] + R, C[1]]], { lw: 10 })
      // la cuña baja por el eje de lo que queda; se traba en los bordes y empuja dos veces
      const k = va(t, 0.9, 1.75, 'in2'), emp = [2.95, 3.3].reduce((a, s) => a + (t > s && t < s + 0.2 ? sin((t - s) / 0.2 * PI) : 0), 0), d = R - hondo + (1 - k) * 760 + 26 * sin(cl((t - 2.65) / 0.16) * PI) + emp * 22
      const L = 420, tip = [C[0] + cos(eje) * d, C[1] + sin(eje) * d]
      if (t > 0.9) g.dib(...tip, { r: eje + PI / 2 + emp * 0.05 }, () => { g.forma([[0, 0], ...pElipse(0, 0, L, L, 14, -PI / 2 - AN / 2 * G, -PI / 2 + AN / 2 * G)], 'tinta', { lw: 5 }); g.txt(p.carta, 0, -L * 0.75, { s: g.entra(p.carta, 230, 110), f: 'n', w: 800, c: CREMA }) })
      g.titular(p.tit, 90, 1400, { t0: 3.3, clave: 4, s: 128 })
    }) }

  // ── 7 · restaurante: el mozo pasa tres veces sin mirar; a la cuarta la silla está corrida
  { const PASA = [[0.1, 1.15], [1.35, 1.1], [2.55, 1.05], [4.35, 1.25]]
    pieza('x-resp-restaurante', F, { pal: 'rojo-teatro', hold: 6.8, que: 'La lead espera sentada, el mozo pasa tres veces de largo y a la cuarta ya no está', tit: '¿Vos te|quedarías|*sentado?' }, (g, t, p) => {
      const S = 0.76, x = 300, y = 1640, sale = 3.55, fue = t >= sale + 0.3, v = vida(t, { llega: 0, espera: 3.5, fin: 'pierde' })
      const bandeja = q => { q.forma(pElipse(0, -48, 128, 100, 20, PI, TAU), 'papel', { lw: 5 }); q.forma(pElipse(0, -156, 16, 16, 12), 'papel', { lw: 5 }); q.forma(pRect(-190, -48, 380, 26), 'segundo', { lw: 5 }) }
      g.tablas(1510)
      PASA.forEach(([a, d], i) => { if (t < a || t > a + d) return; const u = (t - a) / d; g.figura(mix(-260, 1340, u), 1530 - 12 * abs(sin(u * PI * 4)), 750, { rol: 'setter', hace: [[-1, 'saluda', false]], lleva: bandeja, mira: 1 }) })
      g.forma(pRect(-60, 1210, 1200, 330), 'oscuro', { som: [0, -22] }); g.forma(pRect(-60, 1190, 1200, 40), 'claro')
      g.dib(x + (fue ? -96 : 0), y, { s: S, r: fue ? -0.1 : 0 }, () => { for (const s of [-1, 1]) g.forma(pRect(s * 90 - 18, -174, 36, 174), 'segundo', { lw: 5 }); g.forma(pRect(-130, -200, 260, 40), 'claro', { lw: 5 }) })
      if (t < sale + 1.7) g.figura(x, y, 1000 * S, { rol: 'lead', banco: false, ficha: v, lleva: t >= sale ? null : 'ficha', curva: 'sua', hace: [[-1, 'sentado'], [sale, 'hombros'], [sale + 0.35, 'camina', -640, 1.3]] })
      g.forma([[510, 1346], [890, 1346], [925, 1640], [475, 1640]], 'papel', { som: [-30, 0] }); g.forma(pElipse(700, 1346, 226, 40, 30), 'segundo'); g.forma(pElipse(690, 1340, 108, 20, 24), 'papel', { lw: 5 }); g.forma([[826, 1240], [886, 1240], [876, 1340], [836, 1340]], 'claro')
      if (t >= sale) g.recorte(690, 1278, { t0: sale, modo: 'seca' }, () => g.ficha(0, 0, 54, { e: 'perdida' }))
      g.telon(); g.titular(p.tit, 156, 310, { t0: 5, clave: 5.65, s: 108, an: 780 })
    }) }

  // ── 8 · dos cuartos y un solo cielo pintado en un disco
  { const EST = Array.from({ length: 16 }, (_, i) => { const a = -PI * (0.06 + 0.88 * rnd(i, 1)), r = 150 + 350 * rnd(i, 2); return [cos(a) * r, sin(a) * r, 5 + 5 * rnd(i, 3)] })
    pieza('x-resp-dos-cuartos', F, { pal: 'rojo-teatro', hold: 6, que: 'Ella escribe de noche, el cielo gira y él lee cuando ya es mediodía', a: 'Ella,|a las 23', b: 'Él, al|*mediodía' }, (g, t, p) => {
      const d = va(t, 1.75, 1.7, 'trayecto'), des = 3.35, v = vida(t, { llega: 1.5, espera: 2.5, fin: 'pierde' }), f = va(t, 1.05, 0.55, 'viaje')
      g.recorta(c => c.rect(0, 500, 1080, 1000), () => g.en(540, 1010, { r: d * PI }, () => { g.forma(pElipse(0, 0, 640, 640, 40, PI, TAU), 'tinta', { sombra: false }); g.forma(pElipse(0, 0, 640, 640, 40, 0, PI), 'claro', { sombra: false }); EST.forEach(([x, y, r]) => g.circ(x, y, r, CREMA)); g.forma([...pElipse(-250, -240, 74, 74, 20, 0.6, TAU - 0.6), ...pElipse(-206, -240, 52, 60, 14, TAU - 0.9, 0.9)], 'papel'); g.forma(pElipse(-250, 250, 84, 84, 30), 'papel') }))
      g.calada(pRect(-20, 500, 1120, 1030), [pRect(116, 610, 330, 360), pRect(634, 610, 330, 360)], 'tema', { fija: true })
      g.rect(-20, 500, 1120, 1030, 0, alfa(TINTA, 0.34 * (1 - d)))
      for (const x of [281, 799]) g.forma(pRect(x - 190, 966, 380, 30), 'segundo')
      g.tablas(1510); g.forma(pRect(516, 470, 48, 1060), 'oscuro'); g.forma(pRect(-20, 470, 1120, 44), 'oscuro')
      g.figura(200, 1590, 660, { rol: 'lead', lleva: t < 1.05 ? 'ficha' : null, hace: [[-1, 'escribe'], [1.15, 'sentado']] })
      // él duerme dándole la espalda; se da vuelta recién con el sol
      g.figura(t < des ? 778 : 840, 1590, 590, { rol: 'setter', mira: t < des ? 1 : -1, hace: [[-1, 'duerme'], [des, 'sentado'], [des + 0.35, 'escribe']] })
      g.forma(pRect(576, 1396, 130, 28), 'segundo'); g.forma(pRect(626, 1424, 30, 166), 'segundo', { sombra: false })
      if (t >= 1.05) g.ficha(mix(330, 640, f), 1342 - 330 * sin(f * PI), 52, v)
      g.titular(p.a, 90, 230, { t0: 0.3, s: 90, an: 420 }); g.titular(p.b, 610, 230, { t0: des + 0.15, clave: des + 0.7, s: 100, an: 380 })
    }) }

  // ── 9 · la fachada: se apagan todas menos una, y después esa
  { const Q = Array.from({ length: 20 }, (_, i) => [i % 4, floor(i / 4)]), YO = 6, OFF = Q.map((_, i) => 0.5 + 2.35 * (1 - (1 - rnd(i, 14)) ** 1.3))
    pieza('x-resp-fachada', F, { pal: 'noche', hold: 6, que: 'Una fachada de tiza se va apagando y una sola ventana espera', tit: 'Se fue a|*dormir' }, (g, t, p) => {
      const FIN = 4.1, x0 = 150, y0 = 680
      g.camara([[0, 540, 960, 1], [2.2, 590, 1000, 1.16, 2, 'viaje'], [FIN + 0.15, 540, 960, 1, 1, 'viaje']], () => {
        g.trazo([[-80, 1740], [1160, 1740]], { lw: 11 }); g.forma(pRect(x0, y0 - 40, 780, 1100), 'papel', { lw: 11 }); g.forma(pRect(x0 - 24, y0 - 76, 828, 40), 'papel', { lw: 9 }); g.forma(pRect(700, y0 - 186, 130, 110), 'tema', { lw: 8 })
        Q.forEach(([c, f], i) => { const x = x0 + 50 + c * 182, y = y0 + 16 + f * 178, off = i === YO ? t >= FIN : t >= OFF[i], q = pRect(x, y, 134, 132); if (i === YO) { g.forma(q, off ? 'papel' : 'tinta', { lw: 8 }); g.forma(q, null, { lw: 8 }); if (!off) { g.poli(pElipse(x + 67, y + 68, 52, 52), g.P.bg); g.ficha(x + 67, y + 68, 46, { e: 'espera', k: cl(t / FIN) * 0.97 }) } } else off ? g.en(0, 0, { o: 0.42 }, () => g.forma(q, 'papel', { lw: 5 })) : g.forma(q, 'tinta', { sem: i }) })
        g.forma(pRect(x0 + 330, 1580, 120, 160), 'papel', { lw: 8 })
      })
      g.titular(p.tit, 90, 210, { t0: FIN + 0.5, clave: FIN + 0.95, s: 140 })
    }) }

  // ── 10 · el faro: cada vuelta la encuentra más vacía y más lejos; la cuarta alumbra agua
  { const L = [226, 806], B = [226, 1130], ACH = 0.42, W0 = TAU / 1.4, f0 = -0.6, POS = [[500, 1330, 74, 0.12], [712, 1262, 62, 0.5], [928, 1206, 48, 0.84]], ang = (x, y) => atan2((y - B[1]) / ACH, x - B[0]), HIT = POS.map(([x, y], n) => (ang(x, y) + TAU * n - f0) / W0), FIN = 4.4, PF = 0.36 + TAU * 3
    const OLAS = Array.from({ length: 46 }, (_, i) => { const y = 1040 + 560 * rnd(i, 2) ** 1.2; return [mix(30, 1050, rnd(i, 1)), y, mix(20, 60, (y - 1040) / 560) * (0.7 + 0.6 * rnd(i, 3))] }).filter(q => q[0] > 420 || q[1] > 1440)
    pieza('x-resp-faro', F, { pal: 'noche', hold: 6.5, que: 'El haz de un faro encuentra al lead cada vez más vacío y más lejos, hasta que alumbra solo agua', tit: 'Cada vuelta,|más *lejos' }, (g, t, p) => {
      const t1 = (PF - f0) / W0 - 0.35, fi = t < t1 ? f0 + W0 * t : PF - W0 * 0.35 * (1 - pr(t, t1, 1.05, 'out')), P = (a, d) => [B[0] + cos(a) * d, B[1] + sin(a) * d * ACH], w = 0.2, luz = a => { let d = (fi - a) % TAU; if (d < -PI) d += TAU; if (d > PI) d -= TAU; return d < -w ? 0 : d < w ? 1 : exp(-(d - w) * 1.5) }
      g.trazo([[-40, 1000], [1120, 1000]], { lw: 8 })
      const H = [L, P(fi - w, 3200), P(fi + w, 3200)]; g.poli(H, alfa(TIZA, 0.13)); g.poli([L, P(fi - w * 0.5, 3200), P(fi + w * 0.5, 3200)], alfa(TIZA, 0.12)); g.trazo([L, H[1]], { lw: 5 }); g.trazo([L, H[2]], { lw: 5 })
      for (const [x, y, l] of OLAS) g.en(0, 0, { o: 0.22 + 0.78 * luz(ang(x, y)) }, () => g.trazo([[x - l, y], [x - l * 0.4, y - l * 0.22], [x + l * 0.3, y], [x + l, y - l * 0.16]], { lw: 6 }))
      POS.forEach(([x, y, r, k], n) => { const u = t - HIT[n]; if (u > -0.06 && u < 0.62) g.ficha(x + u * 34, y - u * 8 + sin(t * 5) * 5, r, { e: 'espera', k, o: cl((u + 0.06) / 0.06) * (1 - pr(u, 0.1, 0.5, 'sua')) }) })
      g.forma(pSuave([[60, 1400], [90, 1310], [190, 1280], [300, 1300], [380, 1400]], 6), 'papel', { lw: 9 }); g.forma([[176, 860], [276, 860], [306, 1300], [146, 1300]], 'papel', { lw: 10 }); for (const [a, b] of [[0.12, 0.34], [0.58, 0.8]]) g.forma([[mix(176, 146, a), mix(860, 1300, a)], [mix(276, 306, a), mix(860, 1300, a)], [mix(276, 306, b), mix(860, 1300, b)], [mix(176, 146, b), mix(860, 1300, b)]], 'tinta', { lw: 6 })
      g.forma(pRect(186, 760, 80, 96), 'tinta', { lw: 8 }); g.forma([[166, 762], [226, 700], [286, 762]], 'papel', { lw: 9 }); g.forma(pRect(158, 850, 136, 20), 'papel', { lw: 7 })
      g.titular(p.tit, 90, 270, { t0: FIN + 0.1, clave: FIN + 0.75, s: 128 })
    }) }

  // ── 11 · huellas de tiza: llega, da dos vueltas frente a la puerta, espera y se va
  { const IDA = curva([[250, 1880], [330, 1640], [520, 1440], [560, 1290], [540, 1180]], 14), RONDA = Array.from({ length: 41 }, (_, i) => { const a = -PI / 2 + i / 40 * TAU * 2, r = i < 21 ? 150 : 205; return [540 + cos(a) * r, 1290 + sin(a) * r * 0.8] }), VUELTA = curva([[560, 1200], [660, 1330], [700, 1500], [850, 1700], [930, 1900]], 14)
    const pasos = (pts, n, t0, d) => Array.from({ length: n }, (_, i) => { const [x, y, a] = punto(pts, (i + 0.5) / n), s = i % 2 ? 1 : -1; return [x - sin(a) * 27 * s, y + cos(a) * 27 * s, a + PI / 2, t0 + d * i / n, s] })
    const T1 = 1.35, T2 = 2.75, T3 = 3.95, H = [...pasos(IDA, 11, 0, T1), ...pasos(RONDA, 26, T1, T2 - T1), [508, 1064, 0, T2, -1], [572, 1064, 0, T2 + 0.06, 1], ...pasos(VUELTA, 12, T3, 1.15)]
    const en = t => t < T1 ? punto(IDA, t / T1) : t < T2 ? punto(RONDA, (t - T1) / (T2 - T1)) : t < T3 ? [540, mix(1190, 1040, va(t, T2 - 0.05, 0.2)), 0] : punto(VUELTA, cl((t - T3) / 1.15))
    pieza('x-resp-huellas', F, { pal: 'noche', hold: 5.6, que: 'Pisadas de tiza llegan a una puerta, dan vueltas, esperan y se van', a: '23:12', b: '23:40' }, (g, t, p) => {
      g.objeto('puerta', 540, 620, { s: 392 }); g.trazo([[90, 972], [990, 972]], { lw: 9 })
      for (const [x, y, a, T, s] of H) if (t >= T) g.en(x, y, { r: a, sx: s, o: t > T3 && T < T3 ? 0.55 : 1 }, () => { g.poli(pSuave([[-3, -31], [14, -24], [15, 0], [8, 14], [-9, 13], [-15, -8], [-13, -24]], 4), TIZA); g.poli(pElipse(-2, 28, 10, 11, 14), TIZA) })
      const q = en(t); g.poli(pElipse(q[0], q[1], 58, 58, 24), g.P.bg); g.ficha(q[0], q[1], 50, t < T1 ? {} : t < T3 ? { e: 'espera', k: cl((t - T1) / (T3 - T1)) } : { e: 'perdida' })
      g.tiza(p.a, 190, 560, { t0: T1, s: 104, f: 'n', seca: true, an: 250 }); g.tiza(p.b, 890, 560, { t0: T3, s: 104, f: 'n', seca: true, an: 250 })
    }) }

  // ── 12 · amanece: un borrador limpia la noche de abajo hacia arriba y aparecen las que ya estaban
  { const FI = [[230, 1540, 92], [560, 1610, 98], [880, 1530, 90], [130, 1290, 72], [400, 1330, 76], [670, 1290, 72], [930, 1320, 74], [280, 1090, 56], [530, 1120, 58], [790, 1080, 56], [420, 910, 44], [680, 920, 44]], N = 6, AL = 212, D = 0.46, T = i => -0.08 + i * 0.5
    pieza('x-resp-amanece', F, { pal: 'noche', hold: 5.8, que: 'Un borrador limpia la noche desde abajo y descubre fichas vacías que ya estaban ahí', tit: 'Amaneció y ya|eran *doce' }, (g, t, p) => {
      const K = i => va(t, T(i), D, 'sua'), Y = i => 1930 - (i + 1) * AL, borde = (i, d) => { const k = K(i), iz = i % 2, x = iz ? 1130 - 1180 * k : -50 + 1180 * k, y0 = Y(i) - d, y1 = Y(i) + AL + 26, q = []; if (k <= 0) return null; const A = iz ? 1130 : -50; for (let j = 0; j <= 12; j++) q.push([mix(A, x, j / 12), y0 + 16 * sin(j * 1.7 + i * 2) + 8 * sin(j * 4.1)]); q.push([x + (iz ? -34 : 34) + d, mix(y0, y1, 0.5)], [x, y1], [A, y1]); return q }
      for (const [d, o] of [[34, 0.16], [14, 0.3]]) for (let i = 0; i < N; i++) { const q = borde(i, d); if (q) g.poli(q, alfa('#e6d9bc', o)) }
      g.recorta(c => { for (let i = 0; i < N; i++) { const q = borde(i, 0); if (q) { ruta(c, i % 2 ? [...q].reverse() : q); c.closePath() } } }, () => { g.rect(-60, 500, 1200, 1500, 0, '#e6d9bc'); g._e0 = true; g.con('lamina', () => { for (const [y, a] of [[1000, 0.5], [1200, 0.7], [1440, 0.9]]) g.trazo(curva([[-60, y], [260, y - 34], [600, y + 22], [900, y - 20], [1140, y + 16]], 8), { lw: 5, c: '#a89c78' }); FI.forEach(([x, y, r]) => g.ficha(x, y, r, { e: 'perdida' })) }); g._e0 = false })
      const i = min(N - 1, floor((t + 0.08) / 0.5 + 1e-6)), u = t - T(N - 1) - D
      if (u < 0.4) { const k = K(i), x = i % 2 ? 1130 - 1180 * k : -50 + 1180 * k; g.dib(x + (i % 2 ? -1 : 1) * max(0, u) * 900, Y(i) + AL / 2 + 20 * sin(t * 22), { r: 0.12 * sin(t * 11) + 0.1 }, () => { g.forma(pRedondo(-66, -128, 132, 256, 20), 'papel', { lw: 9 }); g.forma(pRect(-66, -128, 44, 256), 'tinta', { lw: 7 }) }) }
      g.titular(p.tit, 90, 270, { t0: 3.5, clave: 4.2, s: 124 })
    }) }

  // ── 13 · quien espera, garabatea: la tiza llena los costados y el pecho
  { const caj = (x, y, s) => [[[x, y], [x + s, y], [x + s, y + s], [x, y + s], [x, y]], [[x, y], [x + s * 0.4, y - s * 0.36], [x + s * 1.4, y - s * 0.36], [x + s, y]], [[x + s * 1.4, y - s * 0.36], [x + s * 1.4, y + s * 0.64], [x + s, y + s]]], esp = (x, y, r, v = 3.5) => [Array.from({ length: 60 }, (_, i) => { const a = i / 59 * TAU * v; return [x + cos(a) * r * i / 59, y + sin(a) * r * i / 59] })], palos = (x, y, h = 90) => [0, 1, 2, 3].map(i => [[x + i * 30, y - h / 2], [x + i * 30 + 5, y + h / 2]]).concat([[[x - 20, y + h * 0.36], [x + 112, y - h * 0.36]]]), zig = (x, y, w, n, h) => [Array.from({ length: n + 1 }, (_, i) => [x + w * i / n, y + (i % 2 ? -h : h)])], est = (x, y, r) => [Array.from({ length: 6 }, (_, i) => { const a = -PI / 2 + i * TAU * 0.4; return [x + cos(a) * r, y + sin(a) * r] })], tateti = (x, y, s) => [[[x - s / 3, y - s], [x - s / 3, y + s]], [[x + s / 3, y - s], [x + s / 3, y + s]], [[x - s, y - s / 3], [x + s, y - s / 3]], [[x - s, y + s / 3], [x + s, y + s / 3]]], rulo = (x, y, w, n, r) => [Array.from({ length: n * 14 }, (_, i) => { const a = i / 14 * TAU; return [x + w * i / (n * 14) + cos(a) * r, y + sin(a) * r] })]
    const G = [palos(72, 470), esp(966, 520, 84), caj(74, 700, 96), zig(916, 730, 110, 6, 34), esp(150, 930, 78, 4), palos(918, 930, 100), rulo(130, 1180, 230, 5, 34), est(962, 1156, 68), caj(806, 1520, 90), tateti(170, 1480, 82), zig(320, 1525, 380, 13, 30), rulo(560, 1150, 210, 5, 26), est(146, 250, 76), esp(938, 260, 82, 3), palos(58, 1335, 76), zig(330, 200, 420, 15, 26)]
    // cada garabato sale más rápido que el anterior: el aburrimiento se acelera
    const TG = G.map((_, i) => 0.5 + 3.3 * (1 - (1 - i / G.length) ** 1.6)), DG = i => mix(0.5, 0.22, i / G.length)
    pieza('x-resp-garabatos', F, { pal: 'noche', sobre: true, hold: 5.2, que: 'Alguien espera con una tiza en la mano y llena todo de garabatos alrededor de la persona', a: 'sigo acá' }, (g, t, p) => {
      G.forEach((q, i) => { const n = q.length; q.forEach((l, j) => { const d = DG(i) / n; if (t > TG[i] + j * d) g.trazo(l, { t0: TG[i] + j * d, d: d * 1.3, lw: 11, curva: 'lin', sem: i }) }) })
      tizaS(g, p.a, 550, 1330, { t0: 0.05, s: 236, an: 690, cada: 0.05 })
      for (const [T, y] of [[2.3, 1440], [4.15, 1462]]) g.trazo(curva([[262, y], [470, y - 14], [640, y - 4], [822, y - 18]], 10), { t0: T, d: 0.28, lw: 13 })
    }) }

  // ── 14 · un arco que no llega: pierde grosor, se corta arriba y la ficha cae por el costado
  { const A = curva([[118, 1010], [92, 760], [130, 480], [290, 240], [470, 170], [600, 176]], 16), LW = [22, 18, 14, 10, 7, 4.5], T0 = 0.35, D = 1.25, TC = T0 + D
    pieza('x-resp-arco-corto', F, { pal: 'noche', sobre: true, hold: 4.6, que: 'Un arco de tiza se afina, se corta arriba de la cabeza y la ficha cae por el costado', a: 'te escribió', b: 'no llegaste' }, (g, t, p) => {
      const k = va(t, T0, D, 'out2'), n = LW.length
      LW.forEach((lw, i) => { const a = i / n * 0.94, b = min(k, (i + 1.08) / n * 0.94); if (b > a) g.trazo(V9.parcial(A, a, b), { lw, sem: i, dash: i > 4 ? [16, 20] : undefined }) })
      const u = t - TC - 0.12, q = punto(A, k), piso = 1080, T = sqrt((piso - 176) / 1500)
      if (u <= 0) g.ficha(q[0], q[1] + (t > TC ? 3 * sin(t * 60) : 0), 54, { e: 'espera', k: 0.1 + 0.6 * k })
      else { const w = max(0, u - T), bote = w > 0 && w < 0.24 ? 40 * sin(w / 0.24 * PI) : 0; g.ficha(600 + 365 * (1 - exp(-u * 6)), min(piso, 176 + 1500 * u * u) - bote, 54, w > 0.24 ? { e: 'perdida' } : { e: 'espera', k: 0.7 + 0.28 * cl(u / T) }) }
      tizaS(g, p.a, 64, 1136, { t0: 0.05, s: 92, f: 'n', a: 'i', seca: true }); tizaS(g, p.b, 540, 1360, { t0: TC + 1.15, s: 210, an: 880, cada: 0.045 })
    }) }

  // ── 15 · «ahora» se va en polvo desde la última letra
  { const N = 2600, Y = 1310, PU = [[0.75, 0.24], [1.5, 0.5], [2.35, 1]]
    pieza('x-resp-se-vuela', F, { pal: 'noche', sobre: true, hold: 4.4, deriva: 0, que: 'La palabra escrita en el pecho se vuela en polvo de tiza, letra por letra', a: 'ahora' }, (g, t, p) => {
      const z = g.entra(p.a, 860, 430, { f: 's' }), w = V9.mide(p.a, { f: 's', s: z }), x1 = 540 + w / 2, fr = k => x1 + 30 - (w + 60) * k, k = PU.reduce((a, [T, h], i) => a + (h - (i ? PU[i - 1][1] : 0)) * va(t, T, 0.62, 'sua'), 0), F0 = fr(k)
      const Q = g.puntosDe('ahora' + p.a, N, () => g.txt(p.a, 540, Y, { s: z, f: 's', c: '#ffffff' }), 5)
      // la huella que deja la tiza al volarse
      if (k > 0) g.en(0, 0, { o: 0.13 }, () => g.txt(p.a, 540, Y, { s: z, f: 's', c: TIZA }))
      g.recorta(c => ruta(c, [[-50, Y - z], [F0 + 26, Y - z], [F0 - 14, Y - z * 0.2], [F0 + 18, Y + z * 0.2], [F0 - 20, Y + z], [-50, Y + z]]), () => tizaS(g, p.a, 540, Y, { t0: 0, s: z, an: 9999, cada: 0.05 }))
      if (k > 0) { const c = g.c; c.fillStyle = TIZA; for (let i = 0; i < N; i++) { const x = Q[i * 2], y = Q[i * 2 + 1], kp = (x1 + 30 - x) / (w + 60) + (rnd(i, 1) - 0.5) * 0.05; if (kp > k) continue
        // en qué momento pasó el soplido por este grano
        let T = 0; for (let j = 0, a = 0; j < 3; j++) { const [s, h] = PU[j]; if (kp <= h) { T = s + 0.62 * cl(0.12 + 0.76 * (kp - a) / (h - a)); break } a = h; T = s + 0.62 } const u = t - T; if (u < 0) continue; const vida = 0.9 + 0.9 * rnd(i, 2); if (u > vida) continue
        const v = 300 + 620 * rnd(i, 3), X = x + v * u * (0.35 + 0.65 * min(1, u * 2)), Yp = y - (70 + 190 * rnd(i, 4)) * u + 34 * V9.ruido(x / 90 + u * 1.6, y / 90, i % 5) * u * 2, s = 5.5 * (1 - 0.6 * u / vida); c.globalAlpha = 1 - (u / vida) ** 2; c.fillRect(X, Yp, s, s) } c.globalAlpha = 1 }
    }) }

  // ── 16 · la paleta helada se gasta y queda el palito, con algo impreso
  { const W2 = 172, ALTO = [-250, -150, -40, 60, 150], T = [0, 0.7, 1.25, 1.75, 2.2, 2.6]
    const cuerpo = n => { const q = []; if (!n) q.push(...pElipse(0, -90, W2, 180, 20, PI, TAU)); else for (let i = 0; i <= 24; i++) { const x = mix(-W2, W2, i / 24); q.push([x, ALTO[n] - 46 * abs(sin(i / 24 * PI * 3 + n * 0.9)) + (i / 24 - 0.5) * (n % 2 ? 60 : -50)]) } return [...q, [W2, 176], [W2 - 24, 200], [-W2 + 24, 200], [-W2, 176]] }
    pieza('x-resp-paleta', F, { pal: 'rojo', sobre: true, hold: 5.2, que: 'Una paleta helada pierde un pedazo por pose y en el palito hay algo impreso', a: 'ya le compró a otro' }, (g, t, p) => {
      const n = T.filter(s => t >= s).length - 1, giro = t >= 3.05, gq = giro ? floor((t - 3.05) * 8 + 1e-6) : 0
      if (!giro) g.recorte(540, 1330, { t0: 0, modo: 'larga', r: n % 2 ? 7 : 4 }, () => {
        g.forma(pRedondo(-42, -60, 84, 400, 40), 'segundo'); if (n < 5) { g.forma(cuerpo(n), 'tema'); if (n < 3) for (const x of [-76, 76]) g.forma(pRedondo(x - 15, [-150, -40, 60][n], 30, [260, 160, 70][n], 15), 'claro', { sombra: false }) }        for (let i = 0; i < min(n, 5); i++) { const u = t - T[i + 1]; if (u < 0.55) g.forma(pElipse([-70, 80, -30, 60, 0][i] + u * 60 * (i % 2 ? 1 : -1), 160 + 1500 * u * u, 26, 32, 14), 'tema') } })
      else { const r = [-52, -16, -4][min(2, gq)], s = [0.8, 0.94, 1][min(2, gq)]; g.recorte(540, 1310, { t0: 3.05, modo: 'seca', r, s }, () => { g.forma(pRedondo(-475, -92, 950, 184, 92), 'segundo'); if (t > 3.45) g.txt(p.a, 0, 0, { s: g.entra(p.a, 830, 128, { f: 'n', w: 800 }), f: 'n', w: 800, c: TINTA, o: 0.86 }) }) }
    }) }

  // ── 17 · «vuelvo en 5»: se arranca el número y abajo hay otro mayor
  { const T = [1.15, 2.3]
    const hoja = (g, s) => { g.forma(pRect(-270, 0, 540, 230), 'papel'); g.txt(s, 0, 118, { s: g.entra(s, 470, 170, { f: 'k', w: 700 }), f: 'k', w: 700, c: TINTA }) }
    pieza('x-resp-vuelvo-en', F, { pal: 'rojo', sobre: true, hold: 4.4, que: 'Una mano arranca el número del cartel y abajo siempre hay uno mayor', cab: 'vuelvo', n: ['en 5', 'en 30', 'mañana'] }, (g, t, p) => {
      const i = T.filter(s => t >= s).length, u = i ? t - T[i - 1] : 9, tiron = i < 2 && t > T[i] - 0.12 ? 1 : 0, bal = i ? sin(u * 9) * 5 * exp(-u * 2.6) : 0
      g.recorte(540, 1290, { t0: 0, modo: 'corta', r: -2 + bal + tiron * 2 }, () => {
        g.trazo([[-230, -120], [0, -232], [230, -120]], { lw: 8, c: CREMA }); g.forma(pRect(-320, -130, 640, 400), 'tema'); g.txt(p.cab, 0, -66, { s: g.entra(p.cab, 540, 118, { f: 'k', w: 700 }), f: 'k', w: 700, c: CREMA })
        hoja(g, p.n[min(i, p.n.length - 1)] || '') })
      // la mano llega, agarra la hoja y se la lleva
      T.forEach((s, j) => { const a = s - 0.36; if (t < a || t > s + 0.42) return; const v = max(0, t - s), kx = va(t, a, 0.3, 'borde'), sx = 900 * v * v * 5, sy = 260 * v, X = 790 + 420 * (1 - kx) + sx, m = { s: 560, r: -6 + v * 30, agarra: t > s - 0.08 }, my = 1440 + sy; g.con('cartulina', () => { g.objeto('mano', X + 230, my, { ...m, capa: 'atras' }); if (v > 0) g.dib(540 + sx, 1290 + sy, { r: v * 0.5 }, () => hoja(g, p.n[j] || '')); g.objeto('mano', X + 230, my, { ...m, capa: 'delante' }) }) })
    }) }

  // ── 18 · dos sobres salen juntos: uno ya volvió contestado, el otro sigue a mitad de camino
  pieza('x-resp-dos-sobres', F, { pal: 'rojo', sobre: true, hold: 5, que: 'Salen dos sobres a la vez; uno vuelve abierto y contestado mientras el otro sigue de camino', a: 'ya contestó', b: 'sigue en camino' }, (g, t, p) => {
    const Y1 = 1200, Y2 = 1430, ida = va(t, 0, 0.95, 'sua'), vuelve = va(t, 1.35, 0.6, 'borde'), x1 = t < 1.3 ? mix(-60, 1300, ida) : mix(1300, 770, vuelve), x2 = mix(-20, 400, paso(t, 8) / 5) + 6 * sin(paso(t, 8) * 9), ab = t >= 1.3
    for (const [x, y] of [[t < 1.3 ? x1 : 1200, Y1], [x2, Y2]]) if (x > 150) g.trazo([[20, y + 20], [x - 170, y + 20]], { lw: 9, dash: [30, 26], c: CREMA, fija: true })
    g.recorte(x2, Y2, { t0: 0, modo: 'seca', r: 3 + 2 * (floor(t * 8) % 2) }, () => g.objeto('sobre', 0, 0, { s: 290 }))
    g.recorte(x1, Y1, { t0: 0, modo: 'seca', r: ab ? -4 : 6 }, () => { const o = { s: ab ? 360 : 290, k: ab ? 1 : 0 }; g.objeto('sobre', 0, 0, { ...o, capa: 'atras' }); if (ab) g.ficha(0, -64, 66, t > 2 ? { e: 'atendida' } : {}); g.objeto('sobre', 0, 0, { ...o, capa: 'delante' }) })
    g.tira(p.a, 540, 232, { t0: 2, tf: 3.15, s: 112 }); g.tira(p.b, 540, 232, { t0: 3.15, s: 112, tono: 'tema' })
  })

  // ── 19 · el timbre se achica con cada toque; la última vez el dedo no encuentra nada
  { const S = [430, 300, 190, 105], T = [0.55, 1.3, 2, 2.65, 3.3], Y = 1490
    pieza('x-resp-timbre-chico', F, { pal: 'rojo', sobre: true, hold: 4.8, que: 'Con cada toque el timbre de mostrador es más chico, hasta que el dedo no encuentra nada', a: 'insiste menos' }, (g, t, p) => {
      const i = T.filter(s => t >= s + 0.3).length, s = S[i], top = q => S[q] == null ? Y : Y - S[q] * 0.68, toca = T.reduce((a, v) => a + (t > v - 0.14 && t < v + 0.2 ? sin((t - v + 0.14) / 0.34 * PI) : 0), 0), k = cl((toca - 0.75) * 4), h = i ? mix(top(i - 1), top(i), va(t, T[i - 1] + 0.3, 0.2, 'sua')) : top(0)
      g.recorte(500, Y + 6, { t0: 0, modo: 'larga' }, () => g.forma(pRect(-330, 0, 660, 40), 'papel'))
      if (s) { g.con('cartulina', () => g.objeto('timbre', 500, Y - s * 0.334, { s, k })); const u = t - T[i]; if (u > 0 && u < 0.3) for (const a of [-2.75, -2.3, -0.85, -0.4]) { const r0 = s * 0.62, r1 = r0 + s * 0.2; g.trazo([[500 + cos(a) * r0, Y - s * 0.3 + sin(a) * r0], [500 + cos(a) * r1, Y - s * 0.3 + sin(a) * r1]], { lw: 5 + s * 0.02, c: CREMA, fija: true }) } }
      const x = 512, y = h - 66 * (1 - toca) + (i > 3 ? 0 : s * 0.05 * k), r = -24 * PI / 180, z = 470, e = z / 900, en = va(t, 0.05, 0.3, 'borde'); g.con('cartulina', () => g.objeto('mano', x + (440 * cos(r) + 30 * sin(r)) * e + 380 * (1 - en), y + (440 * sin(r) + 30 * cos(r)) * e - 120 * (1 - en), { s: z, r: -24 }))
      g.tira(p.a, 540, 232, { t0: 3.6, s: 104, tono: 'papel' })
    }) }

  // ── 20 · una tijera le saca gajos al reloj; al final queda una tajada
  { const G = PI / 180, C = [540, 1290], R = 214, PA = 72, T = [0.75, 1.45, 2.1, 2.7], A = i => -90 + PA * i, PISO = [[330, 1545, 24], [800, 1540, -40], [610, 1570, 8], [470, 1572, 60]]
    const gajo = (g, a0, a1) => { const s = (r, d = 0) => a1 - a0 > 359 ? pElipse(0, 0, r) : [[cos((a0 + a1) / 2 * G) * d, sin((a0 + a1) / 2 * G) * d], ...pElipse(0, 0, r, r, 26, a0 * G, a1 * G)]; g.forma(s(R), 'tema'); g.forma(s(R * 0.83, 9), 'papel', { sombra: false }); for (let h = 0; h < 12; h++) { const a = -90 + h * 30 + 3; if (a > a0 && a < a1) g.trazo([[cos(a * G) * R * 0.62, sin(a * G) * R * 0.62], [cos(a * G) * R * 0.76, sin(a * G) * R * 0.76]], { lw: h % 3 ? 7 : 12, c: 'tinta', fija: true }) } }
    nuevo('06-tijera', { w: 700, h: 300, p: { punta: [-350, 0], eje: [0, 0] }, dib(g, o) { const k = (o.k || 0) * 0.42; for (const s of [-1, 1]) g.dib(0, 0, { r: s * k }, () => { g.forma([[-350, s * 4], [-20, s * -34], [120, s * 30], [120, s * 76], [-20, s * 26]], 'papel', { lw: 5 }); g.calada(pElipse(210, s * 74, 128, 74, 26), [pElipse(214, s * 76, 82, 38, 20)], 'claro') }); if (!g._neg) g.circ(0, 0, 15, TINTA) } })
    pieza('x-resp-gajos', F, { pal: 'rojo', sobre: true, hold: 4.6, que: 'Una tijera corta gajos de un reloj de papel; caen sobre la remera y queda una tajada', a: 'queda menos' }, (g, t, p) => {
      const n = T.filter(s => t >= s).length
      T.forEach((s, i) => { const u = t - s; if (u < 0) return; const a = A(i + 0.5) * G, [X, Y, r] = PISO[i], T1 = 0.42, k = cl(u / T1); g.recorte(mix(C[0] + cos(a) * 40, X, k), mix(C[1] + sin(a) * 40, Y, k * k), { t0: s, modo: 'seca', r: r * k, s: mix(1, 0.86, k) }, () => { g.en(-cos(a) * 110 * k, -sin(a) * 110 * k, {}, () => gajo(g, A(i), A(i + 1))) }) })
      // lo que queda se corre al medio y se agranda: es lo único que hay para mirar
      const q = va(t, T[3] + 0.12, 0.35, 'sua'); g.recorte(C[0] + 92 * q, C[1] + 80 * q, { t0: 0, modo: 'larga', r: 3 * q, s: 1 + 0.3 * q }, () => gajo(g, A(n), 270))
      if (t < T[3] + 0.5 && t > 0.3) { const i = min(3, T.filter(s => t >= s + 0.16).length), a = A(i + 1) * G, u = t - T[i], cierra = cl((u + 0.12) / 0.14), d = R + 60 - 90 * cl((u + 0.4) / 0.3), z = 420; g.con('cartulina', () => g.objeto('06-tijera', C[0] + cos(a) * d, C[1] + sin(a) * d, { s: z, r: a / G, k: 1 - cierra })) }
      g.tira(p.a, 540, 232, { t0: T[3] + 0.35, s: 112 })
    }) }
}
