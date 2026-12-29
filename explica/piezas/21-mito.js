// 21 · Mitos y desmentidas: la creencia se ve entera y después un gesto físico la desarma. Se discute con la idea, nunca con una persona
{ const { pieza, familia, nuevo, va, mix, cl, rnd, ruido, punto, parcial, curva, bez, vida, paso, pose, pRect, pRedondo, pElipse, pCapsula, pSuave, TINTA, CREMA } = V9, { abs, sin, cos, min, max, floor, exp, hypot, PI, sign } = Math, F = 'mito', G = PI / 180, SOM = 'rgba(12,15,13,.42)'
  V9.familia(F, 'Mitos y desmentidas', 'Una frase que todos repiten y el gesto físico que la desarma.')
  // golpe corto 0 → 1 → 0 · temblor que se apaga
  const golpe = (t, t0, d = 0.16) => t > t0 && t < t0 + d ? sin((t - t0) / d * PI) : 0, tiembla = (t, t0, f = 16, z = 5) => t > t0 ? sin((t - t0) * f) * exp(-(t - t0) * z) : 0
  // frase centrada en (x, y), ya puesta. Con t0 entra palabra por palabra
  const dice = (g, s, x, y, o = {}) => { const q = { a: 'c', an: 800, ...o }, m = g.titular(s, 0, 0, { ...q, t0: 1e3, clave: 1e3 }); return g.titular(s, x, y - m.y, o.t0 == null ? { ...q, quieto: true } : q) }
  // papel con la frase adentro: entra a mano y se va en una pose
  const letrero = (g, s, x, y, o = {}) => { const m = g.titular(s, 0, 0, { a: 'c', s: 100, an: 800, ...o, t0: 1e3, clave: 1e3 }), w = m.w + (o.mx ?? 92), h = m.h + (o.my ?? 50); g.recorte(x, y, { ...o, s: 1 }, () => { g.forma(pRect(-w / 2, -h / 2, w, h), o.tono || 'papel', { fija: true }); dice(g, s, 0, 0, { s: 100, an: 800, ...o, t0: null }) }); return { ...m, w, h } }
  // recorte que se dibuja en coordenadas del lienzo, pero entra y se va alrededor de (x, y)
  const cuadro = (g, x, y, o, fn) => g.recorte(x, y, { modo: 'seca', ...o }, c => { c.translate(-x, -y); fn(c) })
  // lápiz apoyado con la punta en (x, y); r = para dónde sale el mango
  const lapiz = (g, x, y, s, r) => g.con('cartulina', () => g.objeto('lapiz', x + cos(r * G) * s / 2, y + sin(r * G) * s / 2, { s, r }))

  // ── 1 · el cartel ondula lejos y retrocede lo mismo que se camina; al llegar hay un palo
  nuevo('21-cactus', { w: 300, h: 460, dib(g) { const v = { som: [-16, 0] }; g.forma(pCapsula([-10, -20], [-108, -20], 30), 'tema', { lw: 5 }); g.forma(pCapsula([-108, -20], [-108, -120], 32), 'tema', { lw: 5, ...v }); g.forma(pCapsula([10, 60], [104, 60], 28), 'tema', { lw: 5 }); g.forma(pCapsula([104, 60], [104, -40], 30), 'tema', { lw: 5, ...v }); g.forma([...pElipse(0, -180, 52, 52, 14, PI, 2 * PI), [52, 230], [-52, 230]], 'tema', v) } })
  pieza('x-mito-espejismo', F, { pal: 'rojo', hold: 5.8, que: 'En el desierto el cartel retrocede lo que se camina; al llegar queda un palo', a: '“Con más|leads lo|*arreglo”' }, (g, t, p) => {
    const V = 375, ta = 4, S = 150 + 110 * va(t, 0, 0.9, 'sua') + 270 * va(t, 2.9, 1.1, 'sua'), W = V * min(t, ta) - (S - 150), X = 560 + 90 * va(t, 0, 0.9, 'sua') + 30 * va(t, 2.9, 1.1, 'sua'), k = va(t, 2.95, 0.95, 'in2')
    g.camara([[0, 540, 960, 1], [3.5, 610, 1130, 1.42, 1.5]], () => {
      g.forma(pElipse(866, 1010, 96, 96, 40), 'tema', { sin: true, sem: 3 })
      const D = (y, a, f, d) => { const q = []; for (let x = -40; x <= 1120; x += 40) q.push([x, y + a * sin((x + W * f) * 0.0052 + d) + a * 0.4 * sin((x + W * f) * 0.0113 + d * 2)]); return [...q, [1120, 2000], [-40, 2000]] }
      g.forma(D(1130, 40, 0.22, 0), 'segundo', { som: [0, 30], den: 0.2, lw: 5 }); g.forma(D(1270, 26, 0.5, 2), 'papel', { lw: 5 })
      // el palo está siempre; el cartel es aire
      g.forma(pRect(X - 17, 800, 34, 500), 'claro', { som: [-10, 0] })
      const w = 740, h = 540, sp = g.sprite('esp' + p.a, w, h, () => { g.forma(pRect(20, 24, 700, 480), 'papel', { som: [-26, -22], fija: true, lw: 8 }); dice(g, p.a, 372, 262, { s: 138, an: 620 }) }), n = 45, a = 5 + 95 * k
      for (let i = 0; i < n; i++) { const v = i / n, ido = cl((k * 1.7 - rnd(i, 4) * 0.7)), y = 330 + v * h, dx = sin(v * 15 - t * 6.5) * a * (0.35 + 0.65 * v) + sin(v * 41 + t * 9) * a * 0.3; if (ido < 1) { g.c.save(); g.c.globalAlpha *= 1 - ido; g.c.drawImage(sp, 0, sp.height * v, sp.width, sp.height / n, X - w / 2 + dx, y, w, h / n + 0.7); g.c.restore() } }
      if (k < 1) for (let i = 0; i < 3; i++) { const q = []; for (let j = 0; j <= 16; j++) q.push([X - 300 + j * 38, 925 + i * 58 + sin(j * 1.05 + t * 6.5 + i * 2) * 10]); g.trazo(q, { k0: i * 0.13, k: 1 - i * 0.13 - 0.5 * k, lw: 6, c: 'tema', fija: true }) }
      g.forma([[-40, 1512], [1120, 1512], [1120, 2000], [-40, 2000]], 'papel', { sin: true }); g.piso(1512)
      for (const [x, s] of [[640, 230], [1230, 300], [2010, 250]]) if (abs(x - W - 540) < 760) g.objeto('21-cactus', x - W, 1512 - s * 0.76, { s })
      for (const [x, r] of [[330, 34], [1130, 46], [1910, 30]]) g.forma(pElipse(x - W, 1512, r * 1.7, r, 12, PI, 2 * PI), 'segundo', { lw: 5 })
      g.figura(S - V * min(t, ta), 1530, 660, { rol: 'vos', hace: [[0, 'camina', V * ta, ta], [4.05, 'ofrece'], [4.75, 'hombros']], curva: 'lin' })
    }, { acerca: 0.006 })
  })

  // ── 2 · la fruta madura se cae sola; recién entonces alguien se agacha
  { const R = 50, PISO = 1500, L = [[300, 790], [420, 650], [560, 590], [705, 640], [820, 770], [410, 800], [545, 730], [690, 800], [330, 930], [480, 930], [625, 940], [775, 920]], ORD = [6, 3, 9, 1, 11, 4, 0, 7, 10, 2, 8, 5], PIE = [470, 760, 190, 350, 905, 620, 110, 540, 830, 270, 690, 410], COPA = pSuave(Array.from({ length: 30 }, (_, i) => { const a = i / 30 * 2 * PI, k = i % 2 ? 1.05 : 0.95; return [560 + cos(a) * 372 * k, 775 + sin(a) * 292 * k] }), 5)
    pieza('x-mito-fruta', F, { pal: 'rojo', hold: 6.2, que: 'Un árbol de fruta madura que nadie junta: pasan los días y se cae sola', tit: 'No eran malos.|Se *pasaron', dias: ['lunes', 'martes', 'miércoles', 'jueves'] }, (g, t, p) => {
      const dia = min(p.dias.length - 1, floor(max(0, t - 0.1) / 0.8)), cae = ORD.map((_, i) => 1.15 + i * 0.185), mece = tiembla(t, 0.9 + dia * 0.8, 10, 3)
      g.camara([[0, 560, 830, 1.42], [0.95, 540, 960, 1, 1.3]], () => {
        g.piso(PISO, { h: 46 })
        g.forma([[516, 1010], [612, 1010], [606, 1300], [668, PISO], [456, PISO], [520, 1300]], 'tinta')
        // la copa: un contorno de hojas en festón
        g.forma(COPA, 'tema', { som: [-46, -38], den: 0.3 }); for (const [x, y] of [[620, 520], [350, 700], [760, 690], [500, 830], [640, 870], [270, 860], [860, 860], [470, 545], [400, 1000], [700, 1010]]) g.trazo(pElipse(x + mece * 4, y, 30, 22, 9, PI * 1.1, PI * 1.95), { lw: 6, c: 'tinta', fija: true })
        for (const [i, f] of ORD.entries()) { const [x, y] = L[f], u = t - cae[i], k = cl(t / (cae[i] + 0.5)) * 0.8; if (u < 0) { g.trazo([[x, y - R - 26], [x + 4, y - R + 4]], { lw: 8, c: 'tinta', fija: true }); g.ficha(x + mece * 5, y, R, { e: 'espera', k }); continue }
          const Y = PISO - R + (i % 2 ? 78 : 6), T = Math.sqrt((Y - y) / 1900), X = PIE[i], v = u - T, bote = v > 0 && v < 0.26 ? sin(v / 0.26 * PI) * 34 : 0; g.ficha(mix(x, X, cl(u / (T + 0.26))), min(Y, y + 1900 * u * u) - bote, R, v < 0.26 ? { e: 'espera', k: 0.85 } : { e: 'perdida' }) }
        g.figura(1260, 1590, 620, { rol: 'vos', pelo: 'corto', tonoPelo: 'tinta', hace: [[3.5, 'camina', -360, 1.05], [4.65, 'cansado']] })
      }, { acerca: 0.005 })
      if (t < 3.95) g.txt(p.dias[dia], 90, 232, { s: 150, f: 'n', w: 800, a: 'i' })
      g.titular(p.tit, 90, 222, { t0: 4, clave: 4.95, s: 124 })
    }) }

  // ── 3 · hacen fuerza de más y la caja sale volando: no tenía nada adentro
  nuevo('21-cajon', { w: 760, h: 980, dib(g, o) { if (!o.abierta) { g.forma(pRect(-380, -490, 760, 980), 'tema', { som: [-36, -28] }); g.trazo([[-380, -396], [380, -396]], { lw: 5, c: 'tinta' }); g.forma(pRect(-56, -490, 112, 150), 'claro', { lw: 5 }); return }
    const a = [[-380, -490], [380, -490], [380, 490], [-380, 490]], b = [[-250, -376], [250, -376], [250, 330], [-250, 330]]; for (const [i, tn] of ['oscuro', 'claro', 'papel', 'claro'].entries()) { const j = (i + 1) % 4; g.forma([a[i], a[j], b[j], b[i]], tn, { lw: 6 }) } g.forma(b, 'segundo', { lw: 6, som: [-34, 40], den: 0.3 })
    for (const s of [-1, 1]) g.forma([[s * 380, -490], [s * 470, -560], [s * 470, 420], [s * 380, 490]], 'tema', { som: [s * -20, 0] }) } })
  pieza('x-mito-caja-liviana', F, { pal: 'verde', hold: 5.6, que: 'Dos personas se preparan para levantar la caja de la agenda y sale volando: estaba vacía', a: '“Tenemos|la agenda|*llena”' }, (g, t, p) => {
    const T = 2.05, u = t - T, CAE = 3.2, PISO = 1500, fuerza = t > 1.2 && t < T ? sin(t * 52) * 3 * va(t, 1.2, 0.6) : 0, tumba = va(t, T + 0.06, 0.3, 'in2')
    const Y = 1048, caja = () => { g.objeto('21-cajon', 0, 0, { s: 700 }); g.forma(pRect(-278, -392, 556, 430), 'papel', { lw: 6 }); dice(g, p.a, 0, -178, { s: 116, an: 490 }) }
    g.camara([[0, 540, 960, 1], [T, 540, 940, 0.95, 0.5, 'out'], [CAE, 540, 980, 1, 1.3]], () => {
      g.piso(PISO, { h: 44, x0: -400, x1: 1500 })
      const fig = (x, m, rol, pelo) => g.figura(x + m * 34 * tumba, PISO + 34, 690, { rol, pelo, mira: m, lleva: null, banco: false, asiento: -132, hace: [[0, 'parado'], [0.75, 'ofrece'], [1.2, 'carga'], [T + 0.12, 'sentado']] })
      if (u < 0) g.dib(540 + fuerza, Y, { r: fuerza * 0.002 }, caja)
      else if (t < CAE - 0.32) { const y = Y - 4400 * u + 1500 * u * u; if (y > -800) g.dib(540 + 60 * u, y, { r: u * 1.5 }, caja) }
      else { const v = t - CAE, y = v < 0 ? Y - 1750 * (1 - (1 + v / 0.32) ** 1.6) : Y, bote = golpe(t, CAE + 0.02, 0.26) * 46; g.objeto('21-cajon', 540, y - bote, { s: 700, abierta: true, r: v < 0 ? v * 34 : 0 }) }
      fig(104, 1, 'setter', 'rulos'); fig(976, -1, 'setter', 'corto')
    })
  })

  // ── 4 · el fantasma del pasillo era una pila de mensajes iguales
  { const FAN = pSuave([[540, 566], [690, 604], [794, 740], [816, 1000], [830, 1260], [866, 1520], [770, 1500], [690, 1536], [610, 1500], [540, 1536], [465, 1500], [385, 1536], [315, 1500], [214, 1522], [250, 1260], [264, 1000], [286, 740], [390, 604]], 5), AG = [866, 1520], N = 8
    pieza('x-mito-fantasma', F, { pal: 'petroleo', hold: 5.6, que: 'Tiran de la sábana de un fantasma y abajo hay una pila de mensajes iguales', tit: 'El miedo era|a *repetirse', msg: 'hola, te interesa?' }, (g, t, p) => {
      const T = 1.95, tapa = t < 3.4, flota = t < T ? sin(t * 3.2) * 16 : sin(T * 3.2) * 16 * (1 - va(t, T, 0.2)), s = mix(0.86, 1, va(t, 0, 1.5, 'sua')), as = va(t, T + 0.55, 0.3)
      // el pasillo ocupa todo; cuando la pila quedó a la vista baja y deja arriba la hoja del titular
      const ba = va(t, 2.7, 0.7, 'viaje'); g.forma(pRect(-30, -30, 1140, 2000), 'tema', { sin: true }); g.c.save(); g.c.translate(0, -170 * (1 - ba))
      const li = { lw: 6, c: 'papel', fija: true }; g.forma(pRect(368, 640, 344, 640), 'oscuro', { lw: 5 }); for (const q of [[[368, 640], [-30, 470]], [[712, 640], [1110, 470]], [[368, 1280], [-30, 1720]], [[712, 1280], [1110, 1720]]]) g.trazo(q, li)
      g.forma([[368, 1280], [712, 1280], [1110, 1720], [1110, 2200], [-30, 2200], [-30, 1720]], 'claro', { lw: 5 })
      for (const m of [-1, 1]) for (const [a, b] of [[210, 300], [372, 540]]) { const q = d => [540 + m * d, mix(640, 470, (d - 172) / 398)], z = d => mix(1280, 1720, (d - 172) / 398); g.forma([[540 + m * a, q(a)[1] + (z(a) - q(a)[1]) * 0.24], [540 + m * b, q(b)[1] + (z(b) - q(b)[1]) * 0.24], [540 + m * b, z(b)], [540 + m * a, z(a)]], 'oscuro', { lw: 5 }) }
      if (t > T) for (let i = 0; i < N; i++) { const y = 1512 - 47 - i * 96, m = tiembla(t, T + 0.5 + i * 0.03, 24, 6) * i * 1.6; g.dib(540 + (rnd(i, 3) - 0.5) * 34 + m, y, { r: (rnd(i, 5) - 0.5) * 0.07 }, () => { g.forma(pRect(-242, -46, 484, 92), i % 2 ? 'segundo' : 'papel', { lw: 5, sem: i }); g.txt(p.msg, 0, 2, { s: g.entra(p.msg, 436, 70, { f: 'n', w: 700 }), f: 'n', w: 700, c: TINTA }) }) }
      if (tapa) { const lleva = q => { const d = hypot(q[0] - AG[0], q[1] - AG[1]) / 1000, u = va(t, T + d * 0.5, 0.8, 'in2'); return [q[0] + 1500 * u, q[1] - 330 * sin(u * PI * 0.8) - 50 * u] }, base = q => [540 + (q[0] - 540) * s + sin(q[1] * 0.006 + t * 3) * (t < T ? 9 : 0), 1500 + (q[1] - 1500) * s - (t < T ? abs(flota) : 0) * cl((1500 - q[1]) / 600 + 0.35)], P = FAN.map(q => lleva(base(q)))
        g.forma(P, 'papel', { som: [-40, -14], den: 0.25, lw: 8 }); for (const m of [-1, 1]) g.forma(pElipse(540 + m * 68, 806, 32, 48, 18).map(q => lleva(base(q))), 'tinta', { lw: 4 }); g.forma(pElipse(540, 936, 36, 52, 18).map(q => lleva(base(q))), 'tinta', { lw: 4 })
        const m = lleva(base(AG)); if (t > 1.3) g.objeto('mano', m[0] + 188 + 560 * (1 - va(t, 1.3, 0.45, 'borde')), m[1] - 6, { s: 480, agarra: t > 1.78 }) }
      g.c.restore(); if (ba > 0) g.forma(pRect(-30, -40, 1140, 40 + 505 * ba), 'papel')
      g.titular(p.tit, 90, 215, { t0: 3.2, clave: 3.85, s: 128 })
    }) }

  // ── 5 · más cuadrados a los dos lados; las fichas siguen de a una y los nuevos hacen su propia fila
  { const T = [0, 0.95, 1.6, 2.1, 2.5, 2.85, 3.15, 3.4], lug = i => i < 4 ? [112 + i * 106, 1070] : [430, 1070 + (i - 3) * 106], C = [[540, 2050], [540, 540], [1300, 540]], LC = 1510 + 760
    pieza('x-mito-misma-puerta', F, { pal: 'verde-plano', hold: 5.6, que: 'Se suman cuadrados a los dos lados de la puerta y las fichas siguen pasando de a una', tit: 'Más manos,|la misma *puerta' }, (g, t, p) => {
      const cada = 0.62, q = t / cada + 0.35, n = floor(q) + va(q % 1, 0.35, 0.65, 'sua')
      for (const s of [-1, 1]) { g.trazo([[540 + s * 74, 962], [540 + s * 620, 962]], { lw: 16, c: 'tema', fija: true }); g.trazo([[540 + s * 74, 916], [540 + s * 74, 1008]], { lw: 16, c: 'tema', fija: true }) }
      for (let i = -2; i < 26; i++) { const d = 1050 + 104 * (i - n + 0.5); if (d < 60 || d > LC - 20) continue; const [x, y] = punto(C, d / LC); g.ficha(x, y, 42, y > 975 ? { e: 'atendida' } : { e: 'espera', k: cl(0.66 - (d - 1085) / 1000) }) }
      for (let i = 0; i < T.length; i++) for (const s of [-1, 1]) { const [x, y] = lug(i), k = i ? va(t, T[i] + (s > 0 ? 0.09 : 0), 0.4, 'borde') : 1; if (k > 0) g.setter(540 + s * mix(700, x, k), y, 86, { sem: i }) }
      g.titular(p.tit, 90, 205, { t0: 1.7, clave: 3.75, s: 126 })
    }) }

  // ── 6 · la carátula acusa al lead; tres hojas de horas después, el lápiz corrige el nombre
  { const w = 900, h = 1120, X = 540, Y0 = 380, FL = [0.95, 1.95, 2.9], VU = 3.9
    pieza('x-mito-causa', F, { pal: 'rojo-mesa', hold: 6.9, que: 'Una carátula acusa al lead; las hojas de horas cuentan otra cosa y el lápiz la corrige', car: 'Venta perdida', fue: 'Fue:', lead: 'el lead', demora: 'la *demora', esc: 'Escribió', con: 'Le contestaron', h: ['10:12', '18:40', '13:05', '21:30', '23:10', '11:45'] }, (g, t, p) => {
      const b = { a: 'i', f: 'n', w: 700, c: TINTA }, hora = (s, y, c) => g.txt(s, 72, y, { ...b, s: g.entra(s, w - 150, 210), w: 800, c }), hojas = [
        () => { g.txt(p.car, 80, 130, { ...b, s: 76 }); g.linea([[80, 200], [w - 80, 200]], TINTA, 6); g.txt(p.fue, 80, 380, { ...b, f: 'k', s: 150 }); g.txt(p.lead, 80, 590, { ...b, f: 'k', s: g.entra(p.lead, 740, 190, { f: 'k', w: 700 }) }) },
        ...[0, 1, 2].map(i => () => { g.txt(p.esc, 80, 160, { ...b, s: 82, w: 500 }); hora(p.h[i * 2], 310, TINTA); g.linea([[80, 470], [w - 80, 470]], g.P.ln, 5); g.txt(p.con, 80, 580, { ...b, s: 82, w: 500 }); hora(p.h[i * 2 + 1], 730, g.P.ac); g.ficha(w - 170, 940, 88, i < 2 ? { e: 'espera', k: 0.55 + i * 0.27 } : { e: 'perdida' }) })]
      // f: 0 apoyada → 1 dada vuelta por arriba del borde
      const f = i => i > 2 ? 0 : va(t, FL[i], 0.42, 'sua') * (1 - va(t, VU + (2 - i) * 0.12, 0.42, 'sua'))
      const cara = i => { const k = f(i), sy = cos(k * PI); if (abs(sy) < 0.02) return; g.dib(X, Y0, { sy, sx: 1 + 0.05 * sin(k * PI) }, c => g.con('cartulina', () => { g.forma(pRect(-w / 2, 0, w, h), sy > 0 ? 'papel' : 'segundo', { fija: true, sem: i }); if (sy < 0) return; c.translate(-w / 2, 0); g._papel = true; hojas[i](); g._papel = false; const o = 0.22 * sin(k * PI); if (o > 0.01) g.rect(0, 0, w, h, 0, `rgba(29,36,33,${o.toFixed(2)})`) })) }
      g.camara([[0, 540, 960, 1], [4.55, 540, 900, 1.12, 1.4]], () => { g.en(0, 0, { r: -0.014 }, () => {
        g.con('cartulina', () => g.forma(pRect(X - w / 2 + 14, Y0 + 16, w, h), 'segundo', { fija: true }))
        const o = [3, 2, 1, 0], sube = o.filter(i => f(i) > 0.5).sort((a, b) => a - b), baja = o.filter(i => f(i) <= 0.5); baja.forEach(cara); sube.forEach(cara)
        g.con('cartulina', () => g.forma(pRect(X - w / 2 - 12, Y0 - 26, w + 24, 54), 'tema', { fija: true }))
        if (t > 4.6) { const P = [[150, 1010], [350, 975], [560, 985], [800, 945]], Q = curva(P, 10), k = va(t, 5.05, 0.3, 'sua'), k2 = va(t, 5.6, 0.75, 'lin'), lle = va(t, 4.6, 0.45, 'borde'), sal = va(t, 6.4, 0.4, 'in2'); g.trazo(Q, { k, lw: 26, c: 'tema', pincel: true }); g.con('cartulina', () => { g._papel = true; const m = g.titular(p.demora, 170, 1175, { s: 158, an: 720, t0: 5.6, paso: 0.2, clave: 5.95 }); g._papel = false
          const q = punto(Q, k), z = t < 5.45 ? q : [mix(q[0], mix(170, m.x1 + 30, k2), va(t, 5.4, 0.2, 'sua')), mix(q[1], 1270 + sin(t * 34) * 18 * (k2 < 1 ? 1 : 0), va(t, 5.4, 0.2, 'sua'))]; lapiz(g, z[0] + 700 * (1 - lle) + 500 * sal, z[1] + 500 * (1 - lle) + 500 * sal, 560, 38) }) }
      }) }, { acerca: 0.004 })
    }) }

  // ── 7 · los consejos de siempre se van cruzando; en el último el lápiz frena sin tocarlo
  pieza('x-mito-consejos', F, { pal: 'rojo-mesa', hold: 6, que: 'Un lápiz rojo cruza los consejos de siempre y frena en el último', l: ['Contratá más', 'Publicá más', 'Bajá el precio', '*Medí'] }, (g, t, p) => {
    const n = p.l.length, y = i => 430 + i * 262, T = i => 1.15 + i * 0.85, X = 130, fin = T(n - 1)
    g.camara([[0, 500, 760, 1.13], [fin - 0.35, 540, 1080, 1.06, 1]], () => g.en(540, 960, { r: -0.03 }, c => { c.translate(-540, -960)
      g.con('cartulina', () => { g._papel = true; g.forma(pRect(36, 210, 1300, 2100), 'papel', { fija: true })
        const B = p.l.map((s, i) => g.titular(s, X, y(i), { quieto: true, resalta: false, lin: 1, s: i === n - 1 ? 190 : 138, an: 800 }))
        if (t > fin + 0.75) g.titular(p.l[n - 1], X, y(n - 1), { t0: -9, clave: fin + 0.75, lin: 1, s: 190, an: 800 }); g._papel = false
        const R = i => curva([[X - 34, y(i) + 20], [mix(X, B[i].x1, 0.35), y(i) - 6], [mix(X, B[i].x1, 0.7), y(i) + 12], [B[i].x1 + 44, y(i) - 24]], 10); let m = [1300, 380], gi = 32
        for (let i = 0; i < n; i++) { const Q = R(i), a = T(i) - 0.38, ll = va(t, a, 0.34, 'sua'); if (t < a) break; const de = i ? R(i - 1).at(-1) : [1300, 300], d = i === n - 1 ? [Q.at(-1)[0] + 30, y(i) + 16] : Q[0]; if (i < n - 1) { const k = va(t, T(i), 0.24, 'sua'); g.trazo(Q, { k, lw: 28, pincel: true, c: 'tema' }); m = k > 0 ? punto(Q, k) : [mix(de[0], d[0], ll), mix(de[1], d[1], ll) - sin(ll * PI) * 60] } else { const duda = sin((t - T(i)) * 9) * 9 * exp(-max(0, t - T(i)) * 1.4), sale = va(t, fin + 1.15, 0.6, 'in2'); gi = mix(32, 12, ll); m = [mix(de[0], d[0], ll) + 900 * sale, mix(de[1], d[1], ll) - sin(ll * PI) * 60 + (t > T(i) ? duda : 0) + 260 * sale] } }
        lapiz(g, m[0], m[1], 660, gi) }) }), { acerca: 0.004 })
  })

  // ── 8 · el pañuelo con la promesa sale de la galera… y a la galera le llegaba desde tu bolsillo
  { const CAM = curva([[846, 1238], [800, 1440], [690, 1548], [560, 1560], [476, 1500], [470, 1300], [472, 1080], [452, 930], [352, 800], [262, 720], [186, 760], [150, 960], [172, 1200], [128, 1430], [40, 1560]], 12), LT = V9.largo(CAM).at(-1), BOCA = 0.44
    const banda = (g, P, an, s, corre, k0, k1) => { const Q = parcial(P, k0, k1), a = [], b = []; Q.forEach((q, i) => { const A = Q[max(0, i - 1)], B = Q[min(Q.length - 1, i + 1)], d = hypot(B[0] - A[0], B[1] - A[1]) || 1, nx = -(B[1] - A[1]) / d * an / 2, ny = (B[0] - A[0]) / d * an / 2; a.push([q[0] + nx, q[1] + ny]); b.push([q[0] - nx, q[1] - ny]) }); g.forma([...a, ...b.reverse()], 'papel', { fija: true })
      const st = { f: 'k', w: 700, s: an * 0.72, c: g.P.bg }, L = [...(s + '   ')], w = L.map(ch => ch === ' ' ? an * 0.24 : g.mide(ch, st)), tot = w.reduce((x, y) => x + y, 0); let d = -(corre % tot); const m = (w.reduce((x, y) => max(x, y), 0) / 2 + 6) / LT; for (let i = 0; d < LT; i = (i + 1) % L.length) { const v = d + w[i] / 2, u = 1 - v / LT; if (L[i] !== ' ' && u > k0 && u < min(k1, 1 - m)) { const q = punto(P, u); g.txt(L[i], q[0], q[1], { ...st, r: q[2] + PI }) } d += w[i] } }
    pieza('x-mito-galera', F, { pal: 'bordo-teatro', hold: 6.2, que: 'Un mago saca un pañuelo larguísimo de la galera; el pañuelo salía de tu bolsillo', tit: 'Salió de|tu *bolsillo', promesa: 'más leads más ventas' }, (g, t, p) => {
      const tir = [0.2, 0.95, 1.7, 3.1], corre = tir.reduce((s, a) => s + 230 * va(t, a, 0.5, 'viaje'), 0), sac = tir.reduce((s, a) => s + golpe(t, a + 0.05, 0.4), 0)
      g.camara([[0, 330, 1010, 1.62], [2.25, 540, 960, 1, 1.25, 'abre']], () => {
        g.tablas(1510, { x0: -600, x1: 1800 })
        banda(g, CAM, 84, p.promesa, corre, 0, BOCA)
        g.recorte(476, 0, { modo: 'seca' }, () => { g.forma(pRect(-116, 1236, 232, 34), 'claro'); g.forma(pRect(-14, 1266, 28, 300), 'claro'); g.forma([[-90, 1590], [90, 1590], [40, 1556], [-40, 1556]], 'claro'); g.forma(pElipse(0, 1062, 122, 30, 30), 'oscuro'); g.forma(pElipse(0, 1060, 78, 17, 24), 'tinta', { sombra: false }) })
        g.figura(262, 1560, 720, { rol: 'lead', ropa: 'tinta', pantalon: 'tinta', pelo: 'corto', tonoPelo: 'tinta', lleva: null, hace: [[0, 'saluda', false], ...tir.flatMap(a => [[a, 'ofrece'], [a + 0.25, 'saluda', false]])] })
        banda(g, CAM, 84, p.promesa, corre, BOCA, 1)
        g.recorte(476, 0, { modo: 'seca' }, () => { g.forma([...pElipse(0, 1062, 122, 30, 16, 0, PI), [-78, 1074], [-70, 1236], [70, 1236], [78, 1074]].slice(0, 17).concat([[-80, 1080], [-70, 1236], [70, 1236], [80, 1080]]), 'tinta', { sombra: false }); g.forma([[-76, 1140], [76, 1140], [72, 1186], [-72, 1186]], 'tema', { sombra: false }) })
        const tiron = golpe(t, 3.15, 0.35) * 18; g.figura(868 - tiron, 1575, 740, { rol: 'vos', mira: -1, pose: 'parado', hace: [[0, 'parado'], [3.5, 'cansado'], [4.9, 'hombros']] })
        g.recorte(848 - tiron, 1236, { modo: 'seca' }, () => g.forma(pRect(-52, -14, 104, 34), 'oscuro'))
      })
      g.telon(); g.titular(p.tit, 156, 300, { t0: 3.95, clave: 4.55, s: 128, an: 780 })
    }) }

  // ── 9 · todos señalan a la ficha; se abre la puerta del fondo y entra a declarar el reloj
  { const patas = (g, x, y, s, anda) => { const f = anda ? floor(g.t * 7) % 4 : 1, L = s * 0.5, A = [[26, -24], [0, 0], [-24, 26], [0, 0]][f], sube = f % 2 && anda ? 0.03 * s : 0; for (const [i, a] of A.entries()) { const x0 = x + (i ? 1 : -1) * s * 0.15, x1 = x0 + sin(a * G) * L * 0.8 + (anda ? 0 : (i ? 1 : -1) * s * 0.04), y1 = y - (anda && f === (i ? 1 : 3) ? s * 0.09 : 0); g.forma(pCapsula([x0, y - L - s * 0.04], [x1, y1 - s * 0.05], s * 0.05, s * 0.042), 'tinta', { lw: 4, sombra: false }); g.forma([...pElipse(x1 + s * 0.045, y1, s * 0.12, s * 0.085, 12, PI, 2 * PI)], 'tinta', { lw: 4, sombra: false }) } return y - L - s * 0.44 - sube }
    pieza('x-mito-juicio', F, { pal: 'rojo-teatro', hold: 6.3, que: 'Todos señalan a la ficha del banquillo y entra a declarar el reloj', tit: 'Que pase|el *reloj' }, (g, t, p) => {
      const ab = va(t, 1.55, 0.45, 'sua'), k = va(t, 2.05, 1.75, 'trayecto'), anda = t > 2.05 && t < 3.72, s = mix(235, 330, k), x = mix(520, 536, k), y = mix(1505, 1590, k), baja = t > 2.5, jab = d => t < 1.5 ? golpe((t + d) % 0.62, 0.05, 0.2) * 14 : 0
      g.tablas(1510)
      const pu = { s: 430, k: ab, dentro: 'papel' }; g.objeto('puerta', 520, 1510 - 384, pu)
      const reloj = () => { const Y = patas(g, x, y, s, anda); g.objeto('reloj', x, Y, { s, hora: 16.67, r: anda ? (floor(t * 7) % 2 ? 4 : -4) : 0 }) }
      if (t > 1.95 && k < 0.35) g.recorta(c => c.rect(k < 0.12 ? 345 : 0, 0, k < 0.12 ? 352 : 1080, 1920), reloj)
      // el banquillo, con la ficha sentada
      g.recorte(822, 1530, { modo: 'seca' }, () => { g.forma(pRect(-128, -640, 256, 330), 'oscuro'); g.ficha(tiembla(t, 0.1, 30, 0.9) * 5 * (t < 1.6 ? 1 : 0), -392, 100, { e: 'espera', k: 0.5 }); g.forma(pRect(-150, -290, 300, 290), 'claro'); g.forma(pRect(-172, -322, 344, 48), 'papel'); for (const a of [-84, 0, 84]) g.forma(pRect(a - 13, -246, 26, 220), 'oscuro', { sombra: false }) })
      g.figura(352 + jab(0.3), 1540, 640, { rol: 'setter', hace: [[0, 'senala'], [2.6, 'parado']], pelo: 'rulos' })
      g.figura(192 + jab(0), 1585, 700, { rol: 'setter', hace: [[0, 'senala'], [2.75, 'parado']] })
      if (k >= 0.35) reloj()
      g.telon(); g.titular(p.tit, 156, 330, { t0: 3.35, clave: 3.95, s: 138, an: 780 })
    }) }

  // ── 10 · no se discute: le pasás el teléfono, lee, y el cartel baja solo
  pieza('x-mito-hater', F, { pal: 'petroleo-teatro', hold: 6.2, que: 'Alguien levanta un cartel con su queja; le pasan el teléfono, lee y el cartel baja solo', a: '“Se nota|que es|un *bot”', tit: 'Escribile *vos' }, (g, t, p) => {
    const da = va(t, 1.95, 0.4, 'sua'), baja = [2.75, 3.1, 3.45, 3.8].reduce((s, a) => s + va(t, a, 0.26, 'in2') * 0.25, 0), pi = golpe(t, 4.06, 0.2) * 16, ag = t < 1 ? sin(t * 9) * 3 : 0, cx = 690, cy = mix(530, 1345, baja) - pi
    g.tablas(1510)
    const v = g.figura(-150, 1590, 740, { rol: 'vos', hace: [[0.7, 'camina', 385, 0.95], [1.7, 'ofrece'], [2.45, 'parado']] })
    const l = g.figura(745, 1560, 760, { rol: 'lead', mira: -1, lleva: null, pelo: 'rodete', hace: [[-1, 'saluda', false], [1.95, 'espera']] })
    // el cartel con su palo: pasa por delante del teléfono
    const cartel = () => g.recorte(cx, cy, { modo: 'seca', r: ag + mix(0, -5, baja) }, () => { g.forma(pRect(-14, 150, 28, mix(230, 60, baja)), 'claro', { fija: true }); g.forma(pRect(-262, -200, 524, 400), 'papel', { fija: true }); dice(g, p.a, 0, 0, { s: 122, an: 460 }) })
    if (t > 1.55) { const A = v.mano, B = [l.mano[0] + 6, l.mano[1] - 40]; g.recorte(mix(A[0] + 14, B[0], da), mix(A[1] - 46, B[1], da) - sin(da * PI) * 30, { modo: 'seca', r: mix(8, -10, da) }, () => { g.forma(pRedondo(-46, -82, 92, 164, 16), 'tinta', { fija: true }); g.forma(pRect(-34, -64, 68, 128), 'papel', { fija: true, sombra: false }); for (let i = 0; i < 3; i++) if (t > 2.5 + i * 0.4 || i < 1) g.forma(pRect(i % 2 ? -8 : -26, -50 + i * 38, 34, 22), i % 2 ? 'claro' : 'tema', { fija: true, sombra: false }) }) }
    cartel(); g.telon(); g.titular(p.tit, 156, 390, { t0: 4.05, clave: 4.4, s: 138, an: 780, lin: 1 })
  })

  // ── 11 · la marca se borra de un casillero, cruza y se vuelve a dibujar en el otro
  { const A = [292, 1262], B = [788, 1262], z = 132, M = c => curva([[c[0] - 74, c[1] + 6], [c[0] - 22, c[1] + 68], [c[0] + 96, c[1] - 104]], 1), CA = c => [[c[0] - z, c[1] - z], [c[0] + z, c[1] - z + 6], [c[0] + z - 4, c[1] + z], [c[0] - z + 3, c[1] + z - 4], [c[0] - z, c[1] - z]], N = 150
    // pedazo de pizarra de borde partido: da fondo a la tiza sin parecer una caja de interfaz
    const PIZ = (c, s) => { const q = [], x0 = c[0] - z - 52, x1 = c[0] + z + 52, y0 = c[1] - z - 46, y1 = c[1] + z + 150, e = (n, a, b) => { for (let i = 0; i < n; i++) q.push([mix(a[0], b[0], i / n) + (rnd(q.length, s + 40) - 0.5) * 34, mix(a[1], b[1], i / n) + (rnd(q.length, s + 60) - 0.5) * 34]) }; e(5, [x0, y0], [x1, y0]); e(6, [x1, y0], [x1, y1]); e(5, [x1, y1], [x0, y1]); e(6, [x0, y1], [x0, y0]); return q }
    pieza('x-mito-casillero', F, { pal: 'noche', sobre: true, hold: 4.9, que: 'La marca de tiza se borra de «mito», cruza y se dibuja en «posta»', a: 'mito', b: 'posta' }, (g, t, p) => {
      const fin = 4.55, bo = va(t, 1.75, 0.55, 'sua'), T = 1.8
      if (t < fin + 0.25) for (const [i, c] of [A, B].entries()) { g.poli(PIZ(c, i), `rgba(23,35,31,${(0.82 * va(t, 0.1 + i * 0.22, 0.3) * (1 - va(t, fin, 0.2))).toFixed(2)})`); g.trazo(CA(c), { t0: -0.1 + i * 0.22, d: 0.5, lw: 13, tf: fin }) }
      g.tiza(p.a, A[0], 1478, { f: 'n', w: 700, s: 116, an: 420, seca: true, t0: 0.12, tf: fin }); g.tiza(p.b, B[0], 1478, { f: 'n', w: 700, s: 116, an: 420, seca: true, t0: 0.34, tf: fin, c: t > 3.05 ? 'maiz' : undefined })
      // el dedo la arrastra hacia el costado: queda un manchón
      if (bo < 1) g.borroso(bo * 14, () => g.en(bo * 46, bo * 8, { o: 1 - bo * 0.75 }, () => g.trazo(M(A), { t0: 0.75, d: 0.28, lw: 30 })))
      if (bo > 0 && t < fin) for (let i = 0; i < 7; i++) g.trazo([[A[0] - 84 + i * 8, A[1] - 66 + i * 23], [A[0] + 60 + i * 9, A[1] - 84 + i * 26]], { k: cl(bo * 1.6 - i * 0.08), lw: 12, c: '#5f6d66', fija: true })
      const pt = M(A), pd = M(B); if (t > T && t < fin + 0.2) for (let i = 0; i < N; i++) { const u = rnd(i, 3), t1 = T + rnd(i, 1) * 0.45, queda = i % 3 === 0, k = va(t, t1, 0.85, 'sua') * (queda ? 0.15 + 0.7 * rnd(i, 7) : 1); if (t < t1 || (!queda && k >= 1)) continue; const a = punto(pt, u), b = punto(pd, u), d = (rnd(i, 9) - 0.5) * 120 * sin(k * PI); g.circ(mix(a[0], b[0], k), mix(a[1], b[1], k) - sin(k * PI) * 130 + d, 2.5 + 4 * rnd(i, 5), `rgba(228,223,211,${queda && t > 3 ? 0.55 : 0.9})`) }
      g.trazo(M(B), { t0: 2.75, d: 0.3, lw: 30, c: 'maiz', tf: fin })
    }) }

  // ── 12 · la nube llueve lo que decía: la frase se lava y el agua cae por detrás de la cabeza
  { const NU = pSuave([[150, 318], [92, 262], [118, 190], [210, 178], [262, 118], [380, 104], [470, 132], [566, 92], [700, 100], [768, 148], [872, 140], [944, 198], [990, 262], [934, 322], [760, 336], [540, 330], [330, 338]], 7), n = 64, X0 = 110, an = 860 / n
    pieza('x-mito-nube', F, { pal: 'noche', sobre: true, hold: 5.6, que: 'Una nube de tiza con la frase adentro; llueve y la lluvia la borra', a: 'con otro setter', b: 'se arregla' }, (g, t, p) => {
      const T = 1.75, fin = 5.2, u = t - T, k = va(t, 0, 0.7, 'sua'), cae = i => rnd(i, 4) * 1.15 + 0.1 * abs(i - n / 2) / n, som = cl(1 - va(t, fin, 0.3))
      if (t > 0.2) { g.c.save(); g.c.globalAlpha *= va(t, 0.2, 0.4) * som * 0.72; g.poli(NU, g.P.bg); g.c.restore() }
      const frase = () => { g.tiza(p.a, 540, 184, { t0: 0.45, cada: 0.028, f: 'n', w: 700, s: 108, an: 720 }); g.tiza(p.b, 540, 276, { t0: 0.95, cada: 0.03, s: 136, an: 680, c: 'maiz' }) }
      if (u < 0) frase(); else if (u < 2.4) g.recorta(c => { for (let i = 0; i < n; i++) { const y = 100 + 250 * va(u, cae(i), 0.6, 'in2'); if (y < 345) c.rect(X0 + i * an, y, an + 0.5, 350 - y) } }, frase)
      g.trazo([...NU, NU[0]], { k, lw: 13, tf: fin })
      // la lluvia no pisa la cara: la cabeza la tapa
      if (u > 0) g.recorta(c => { c.rect(0, 326, 222, 1300); c.rect(922, 326, 158, 1300); c.moveTo(222, 326); c.lineTo(922, 326); c.lineTo(922, 710); c.ellipse(572, 710, 350, 425, 0, 0, -PI, true); c.closePath() }, () => { for (let i = 0; i < 330; i++) { const x = 112 + rnd(i, 1) * 870, t1 = rnd(i, 2) ** 0.8 * 2.3, v = u - t1; if (v < 0) continue; const y = 300 + 380 * v + 1100 * v * v, L = 46 + min(80, 160 * v); if (y > 1450) continue; g.linea([[x - 6, y], [x, y - L]], `rgba(228,223,211,${(0.9 * cl((1450 - y) / 300)).toFixed(2)})`, 5 + 4 * rnd(i, 3)) } })
    }) }

  // ── 13 · a la frase le habían sacado un pedazo: la mano lo calza en el medio y dice otra cosa
  { const w = 800, h = 138, filo = Array.from({ length: 21 }, (_, i) => [-w / 2 + w * i / 20, (i % 2 ? 7 : -7) * (0.4 + rnd(i, 3))]), corre = (P, dy) => P.map(q => [q[0], q[1] + dy]), rev = [...filo].reverse(), ARR = [[-w / 2, -h], [w / 2, -h], ...rev], ABA = [...filo, [w / 2, h], [-w / 2, h]], MED = [...corre(filo, -h / 2), ...corre(rev, h / 2)]
    pieza('x-mito-pedazo', F, { pal: 'rojo', sobre: true, hold: 5.7, que: 'A una frase le habían sacado el pedazo del medio y una mano lo vuelve a calzar', a: 'los leads', falta: 'sin *contestar', b: 'se pierden' }, (g, t, p) => {
      const Y = 1296, ab = va(t, 1.45, 0.55, 'sua') * h, lle = va(t, 0.85, 0.5, 'borde'), va1 = va(t, 2.1, 0.45, 'sua'), k = va(t, 2.75, 0.75, 'viaje'), sal = va(t, 3.6, 0.45, 'in2'), P0 = [560, 1575], P1 = [540, Y], px = mix(P0[0], P1[0], k), py = mix(P0[1], P1[1], k) - sin(k * PI) * 30, giro = mix(-7, 0, k) * G, cae = golpe(t, 3.48, 0.2) * 8, st = { s: 122, an: 700, lin: 1 }
      const pie = () => g.dib(px, py, { r: giro }, () => { const vu = cos(PI * cl(1 - (k - 0.1) / 0.5)); g.dib(0, 0, { sx: max(0.04, abs(vu)) }, () => { g.forma(MED, vu > 0 ? 'papel' : 'segundo', { fija: true }); if (vu > 0) dice(g, p.falta, 0, 2, st) }) })
      cuadro(g, 540, Y, { tf: 5.4 }, () => {
        if (k < 1) pie()
        g.dib(540, Y - ab / 2 - cae, {}, () => { g.forma(ARR, 'papel', { fija: true }); dice(g, p.a, 0, -h / 2 - 2, st) }); g.dib(540, Y + ab / 2 + cae, {}, () => { g.forma(ABA, 'papel', { fija: true }); dice(g, p.b, 0, h / 2 + 2, st) })
        if (k > 0) pie()
        // una sola mano: baja la mitad de abajo, va por el pedazo y lo calza
        const mx = mix(1090, mix(1105, px + w / 2 + 130, va1), 1) + 480 * (1 - lle) + 560 * sal, my = mix(Y + ab / 2 + 90, py + 24, va1); if (t > 0.8 && sal < 1) g.objeto('mano', mx, my, { s: 430, agarra: true, r: mix(0, -6, va1) * (1 - k) })
      })
    }) }

  // ── 14 · se dobla hacia atrás lo del medio, las puntas se tocan y con eso alcanza
  { const w = 920, ha = 164, hm = 170
    pieza('x-mito-pliega-medio', F, { pal: 'verde', sobre: true, hold: 5, que: 'Un consejo en un cartel: se dobla para atrás la parte del medio y lo que queda alcanza', a: 'necesitás', m: 'otro setter para', b: 'vender', c: '*vender' }, (g, t, p) => {
      const k = 0.16 * va(t, 1.35, 0.3, 'sua') + 0.84 * va(t, 1.95, 0.6, 'viaje'), f = k * PI / 2, me = hm / 2 * cos(f), en = 96 * sin(f), s = 1 + 0.06 * va(t, 3, 0.4, 'sua'), cho = golpe(t, 2.52, 0.18) * 7, st = { s: 146, an: w - 80, lin: 1 }
      g.recorte(540, 1302, { modo: 'corta', tf: 4.75, s }, c => {
        // las dos caras del doblez: se angostan hacia atrás y se oscurecen
        if (me > 1) for (const d of [-1, 1]) { const q = [[-w / 2, d * me], [w / 2, d * me], [w / 2 - en, 0], [-w / 2 + en, 0]]; g.forma(q, 'papel', { fija: true, sombra: false }); g.recorta(e => q.forEach((v, i) => i ? e.lineTo(...v) : e.moveTo(...v)), () => { g.en(0, 0, { sy: cos(f), sx: 1 - 0.1 * sin(f) }, () => dice(g, p.m, 0, 0, st)); g.rect(-w / 2, d < 0 ? -me : 0, w, me, 0, `rgba(29,36,33,${((d < 0 ? 0.5 : 0.28) * sin(f)).toFixed(2)})`) }) }
        const pa = (d, s1) => g.dib(0, d * (me + ha / 2 + cho), {}, () => { g.forma(pRect(-w / 2, -ha / 2, w, ha), 'papel', { fija: true }); dice(g, s1, 0, 0, st) }); pa(-1, p.a)
        if (t < 3.05) pa(1, p.b); else { pa(1, ''); dice(g, p.c, 0, me + ha / 2, { ...st, t0: -9, clave: 3.05 }) }
      })
    }) }

  // ── 15 · el cartel se sostiene por atrás con dos palitos; se sacan de a uno y se acuesta solo
  { const w = 700, h = 340, E = 21 * G, se = sin(E), ce = cos(E)
    pieza('x-mito-puntales', F, { pal: 'rojo', sobre: true, hold: 6, que: 'Un cartel se sostiene por atrás con dos palitos: se sacan y se acuesta solo', a: '“los leads|son *malos”', b: 'llegaron tarde', c: 'nadie *preguntó' }, (g, t, p) => {
      const gi = va(t, 0.95, 0.6, 'sua') * 38 * G, ca = cos(gi), sa = sin(gi), T1 = 2, T2 = 3.15, u = t - T2 - 0.1, th = (6 * va(t, 0.95, 0.6, 'sua') + 7 * va(t, T1 + 0.1, 0.22, 'in2') + tiembla(t, T1 + 0.3, 20, 6) * 2.5 + (u > 0 ? min(77, 77 * (u / 0.5) ** 2.4) : 0) - (u > 0.5 ? abs(tiembla(t, T2 + 0.6, 18, 8)) * 9 : 0)) * G, cx = mix(540, 400, gi / (38 * G)), by = 1490
      const pr3 = (x, y, z) => [cx + x * ca + z * sa, by - y * ce - (z * ca - x * sa) * se], tab = (a, v) => pr3(a, v * cos(th), v * sin(th)), o0 = tab(0, 0), U = pr3(1, 0, 0).map((v, i) => v - pr3(0, 0, 0)[i]), VV = tab(0, 1).map((v, i) => v - o0[i])
      cuadro(g, 540, 1400, { tf: 5.75 }, c => {
        // cada palito: del borde de arriba del cartel al piso de atrás
        for (const [a, T] of [[310, T1], [185, T2]]) { const v = t - T, A = tab(a, h * 0.86), B = pr3(a, 0, 470); if (v < 0) { g.forma(pCapsula(A, B, 13, 13), 'claro', { fija: true }); continue } if (v < 0.8) { const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = [(B[0] - A[0]) / 2, (B[1] - A[1]) / 2]; g.dib(m[0] + 700 * v, m[1] - 260 * v + 1500 * v * v, { r: v * 4 }, () => g.forma(pCapsula([-d[0], -d[1]], d, 13, 13), 'claro', { fija: true })) } }
        const q = [tab(-w / 2, 0), tab(w / 2, 0), tab(w / 2, h), tab(-w / 2, h)], can = 16 * cos(th); g.forma(q.map(m => [m[0] + 15 * sa, m[1] - can * 0.4]), 'oscuro', { fija: true }); g.forma(q, 'papel', { fija: true, sombra: false })
        c.save(); c.transform(U[0], U[1], -VV[0], -VV[1], o0[0], o0[1]); dice(g, p.a, 0, -h / 2, { s: 138, an: 620 }); c.restore()
      })
      letrero(g, p.b, 540, 232, { t0: T1, tf: T2 - 0.12, r: -1.5, s: 112, lin: 1 }); letrero(g, p.c, 540, 232, { t0: T2, tf: 5.75, r: 1, s: 112, lin: 1 })
    }) }

  // ── 16 · una gota corre una de las dos tintas; lo que resiste dice lo contrario
  { const w = 720, h = 470, Y = 1300, x0 = 540 - w / 2, y0 = Y - h / 2, T = 1.55
    pieza('x-mito-se-corre', F, { pal: 'petroleo', sobre: true, hold: 5.1, que: 'Un cartel escrito con dos tintas: una gota corre una y lo que queda dice lo contrario', a: 'nadie', b: 'compra por', c: '*chat' }, (g, t, p) => {
      const u = t - T, st = { s: 142, an: w - 110, lin: 1 }
      cuadro(g, 540, Y, { tf: 4.85 }, c => {
        g.dib(540, Y, { r: -0.02 }, () => {
          g.forma(pRect(-w / 2, -h / 2, w, h), 'papel', { fija: true }); c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip()
          const sp = g.sprite('tin' + p.a, w, 170, () => g.txt(p.a, w / 2, 85, { f: 'k', w: 700, s: g.entra(p.a, w - 110, 158, { f: 'k', w: 700 }), c: '#25818d' })), n = 72
          if (u < 0) g.pega(sp, -w / 2, -h / 2 + 8); else {
            g.c.save(); g.c.globalAlpha *= 0.16 * va(u, 0.2, 1.2); g.forma(pSuave(Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 2 * PI; return [cos(a) * 250 * (0.85 + 0.3 * rnd(i, 2)), -h / 2 + 100 + sin(a) * 78 * (0.8 + 0.4 * rnd(i, 5))] }), 5), '#25818d', { sombra: false, fija: true }); g.c.restore()
            for (let i = 0; i < n; i++) { const xi = i / n, d0 = abs(xi - 0.42), ui = max(0, u - d0 * 0.55), v = 0.45 + 0.55 * abs(ruido(i * 0.42, 3)) + 0.7 * (rnd(floor(i / 3), 6) > 0.72 ? 1 : 0), dy = 420 * v * ui * ui, o = 1 - cl((ui - 0.35) / 0.95); if (o <= 0) continue; c.save(); c.globalAlpha *= o; c.drawImage(sp, sp.width * xi, 0, sp.width / n, sp.height, -w / 2 + w * xi, -h / 2 + 8 + dy * 0.35, w / n + 0.6, 170 + dy); c.restore() } }
          c.restore(); dice(g, p.b, 0, 14, st); dice(g, p.c, 0, 152, { ...st, resalta: false }); if (t > 3.3) dice(g, p.c, 0, 152, { ...st, t0: -9, clave: 3.3 })
        })
        // la gota baja por el costado de la cara y pega en la palabra
        const v = t - (T - 0.42); if (v > 0 && u < 0) { const y = 180 + 5100 * v * v, a = 40 + 30 * v; g.forma(pSuave([[196 + 280 * v, y - a * 1.7], [196 + 280 * v + a * 0.62, y - a * 0.1], [196 + 280 * v, y + a * 0.62], [196 + 280 * v - a * 0.62, y - a * 0.1]], 7), 'claro', { fija: true, som: [-8, -8] }) }
        if (u > 0 && u < 0.3) for (let i = 0; i < 7; i++) { const a = -PI * (0.12 + 0.76 * i / 6), r = 60 + 420 * u; g.forma(pElipse(320 + cos(a) * r, y0 + 95 + sin(a) * r * 0.8 + 700 * u * u, 15 - 30 * u, undefined, 10), 'claro', { fija: true, sombra: false }) }
      })
    }) }

  // ── 17 · a la promesa le crece la nariz, un tramo por vez, hasta que se dobla
  { const T = [1.15, 1.55, 1.95, 2.35, 2.75], LA = 88
    pieza('x-mito-nariz', F, { pal: 'verde', sobre: true, hold: 5, que: 'A un cartel con una promesa le crece una nariz de papel hasta que se dobla', a: 'mañana|sin *falta' }, (g, t, p) => {
      cuadro(g, 540, 1300, { tf: 4.75 }, () => {
        const em = T.reduce((s, a) => s + golpe(t, a, 0.2), 0), n = T.filter(a => t >= a).length, dob = va(t, 3.2, 0.42, 'in2') + tiembla(t, 3.6, 13, 3.5) * 0.16, ang = i => (i < 2 ? 2 : i === 2 ? 14 : 27) * dob * G, S = []; let x = 588, y = 1352, a = -4 * G
        for (let i = 0; i < n; i++) { const k = i === n - 1 ? [0.45, 0.8, 1][min(2, floor((t - T[i]) * 12))] : 1; a += ang(i); S.push([x, y, a, k]); x += cos(a) * LA * k; y += sin(a) * LA * k }
        g.dib(330, 1285, { r: -0.03 - em * 0.012 }, () => { g.forma(pRect(-272, -180, 544, 360), 'papel', { fija: true }); dice(g, p.a, -8, 0, { s: 132, an: 470 }) })
        for (let i = n - 1; i >= 0; i--) { const [X, Y, r, k] = S[i], r0 = 62 - i * 6, r1 = 56 - i * 6, L = LA * k + 10; g.dib(X, Y, { r }, () => g.forma(i === n - 1 ? [[-8, -r0], [L * 0.5, -r1], ...pElipse(L * 0.6, 0, r1 * 0.95, r1, 9, -PI / 2, PI / 2), [L * 0.5, r1], [-8, r0]] : [[-8, -r0], [L, -r1], [L, r1], [-8, r0]], i === n - 1 ? 'tema' : i % 2 ? 'papel' : 'segundo', { fija: true })) }
      })
    }) }

  // ── 18 · se despega la etiqueta y el frasco ya tenía otra impresa en el vidrio
  { const L = [], w = 560; for (const [y, n, d] of [[1482, 5, 0], [1396, 4, 0], [1310, 5, 0], [1224, 4, 0]]) for (let i = 0; i < n; i++) L.push([540 + (i - (n - 1) / 2) * 104, y])
    const VI = [[-190, -250], [190, -250], [206, -190], [282, -140], [282, 200], [262, 238], [-262, 238], [-282, 200], [-282, -140], [-206, -190]]
    pieza('x-mito-frasco', F, { pal: 'rojo', sobre: true, hold: 5.3, que: 'A un frasco de leads se le despega la etiqueta y abajo tenía otra impresa', a: 'leads|fríos', b: 'leads sin|*contestar' }, (g, t, p) => {
      const cu = va(t, 1.2, 0.55, 'sua'), T = 1.85, v = t - T, cuel = v > 0 ? (62 * (1 - exp(-v * 5) * cos(v * 9))) * G : 0, w1 = t - 2.95, W = 470, H = 262
      g.recorte(540, 1362, { modo: 'larga', tf: 5.05 }, () => {
        g.poli(pSuave(VI, 4), 'rgba(243,235,216,.2)'); L.forEach(([x, y], i) => g.ficha(x - 540, y - 1310, 49, { e: 'espera', k: cl(0.42 + 0.35 * rnd(i, 3) + t * 0.05), sem: i })); g.poli(pSuave(VI, 4), 'rgba(243,235,216,.1)', CREMA, 15); g.linea([[-236, -96], [-240, 110]], 'rgba(255,255,255,.75)', 13)
        g.forma(pRedondo(-218, -306, 436, 76, 14), 'tema', { fija: true })
        // la impresa en el vidrio
        g.forma(pElipse(0, 20, 268, 138, 44), 'tema', { fija: true, sombra: false }); dice(g, p.b, 0, 18, { s: 104, an: 420, c: CREMA })
        if (w1 < 0.9) g.dib(-W / 2 - 34 + (w1 > 0 ? -60 * w1 : 0), 20 - H / 2 - 12 + (w1 > 0 ? 1900 * w1 * w1 : 0), { r: cuel + (w1 > 0 ? w1 * 2 : 0) }, () => {
        const WW = W + 68, HH = H + 24, e = 150 * cu * (1 - va(t, T, 0.25)), P = e > 4 ? [[0, 0], [WW - e, 0], [WW, e], [WW, HH], [0, HH]] : pRect(0, 0, WW, HH); g.forma(P, 'papel', { fija: true, sombra: w1 < 0.02 }); dice(g, p.a, WW / 2, HH / 2, { s: 122, an: 420 }); if (e > 4) g.forma([[WW - e, 0], [WW, e], [WW - e * 0.92, e * 0.86]], 'segundo', { fija: true }) })
      })
    }) }

  // ── 19 · del gancho cuelga un cartel de otro, hasta que se abre
  { const T = [0.15, 0.95, 1.75], TC = 2.75, Y = [1236, 1346, 1456], PI0 = [1452, 1512, 1574], PG = [-7, 5, -3] // dónde y cómo queda tirado cada uno
    pieza('x-mito-gancho', F, { pal: 'verde', sobre: true, hold: 4.9, que: 'De un gancho se cuelga un cartel de otro; el gancho se abre y quedan los tres en el piso', l: ['más equipo', 'más equipo', 'y más *equipo'] }, (g, t, p) => {
      const cu = T.reduce((s, a, i) => s + va(t, a + 0.1, 0.2) * [0.1, 0.2, 0.3][i], 0) + 0.4 * va(t, 2.3, TC - 2.3, 'in2'), peso = T.reduce((s, a, i) => s + golpe(t, a + 0.1, 0.24) * (10 + i * 5), 0), u = t - TC, vuelve = u > 0 ? tiembla(t, TC, 15, 3.2) : 0, giro = vuelve * 0.16
      // gancho: baja recto y se curva; con el peso la curva se endereza
      const Q = [[0, 0], [0, 60]]; { let x = 0, y = 60, a = PI / 2; const n = 16, vu = mix(212, 34, cu) * G; for (let i = 0; i < n; i++) { a -= vu / n; x += cos(a) * 11; y += sin(a) * 11; Q.push([x, y]) } } const iB = Q.reduce((m, q, i) => q[1] > Q[m][1] ? i : m, 0), B = Q[iB]
      cuadro(g, 540, 1080, { tf: 4.65 }, () => {
        g.dib(520, 1086 + peso * 0.4, { r: giro }, () => { g.poli(Q.map(q => [q[0] + 5, q[1] + 8]), null, SOM, 30, false); g.poli(Q, null, TINTA, 38, false); g.poli(Q, null, CREMA, 24, false) })
        g.forma(pRect(250, 1048 + peso * 0.3, 580, 52), 'tema', { fija: true })
        for (let i = 2; i >= 0; i--) { if (t < T[i]) continue; const e = va(t, T[i], 0.16, 'in2'), v = max(0, u - (2 - i) * 0.03), cae = 260 * v + 2300 * v * v, bal = (tiembla(t, T[i] + 0.12, 11, 2.6) * 0.05 + sin(t * 2.2 + i) * 0.008) * (1 - cl(v * 5)), y = min(PI0[i], Y[i] + peso * (0.5 + i * 0.3) + cae - 70 * (1 - e)) - golpe(v, 0.24, 0.16) * 16, q = cl(v / 0.26), x = 520 + B[0] * 0.6 * (1 - q) + [46, -18, 30][i] * q, s = p.l[i]
          g.dib(x, y - 60, { r: bal * (i + 1) + PG[i] * G * q }, () => { const arr = i ? -20 : -34; for (const m of [-1, 1]) for (const [c, z] of [[TINTA, 15], [CREMA, 7]]) g.linea([[m * 150, 16], [i ? m * 150 : 0, arr]], c, z); g.forma(pRect(-318, 6, 636, 94), 'papel', { fija: true, sem: i }); dice(g, s, 0, 53, { s: 88, an: 580, lin: 1 }) }) }
      })
    }) }

  // ── 20 · la careta baja y la hoja está escrita con tu letra
  nuevo('21-careta', { w: 620, h: 470, p: { palo: [0, 230] }, dib(g) { const f = { fija: true, sombra: false }; g.forma(pRect(-13, -300, 26, 90), 'claro', { fija: true }); g.forma(pRect(-34, -330, 68, 44), 'oscuro', { fija: true }); for (const s of [-1, 1]) g.forma(pRect(s * 318 - 28, -70, 56, 150), 'oscuro', { fija: true }); g.forma(pRect(-300, -220, 600, 440), 'segundo', { fija: true }); for (const s of [-1, 1]) { g.forma(pRect(s * 140 - 68, -120, 136, 104), 'tinta', f); g.forma(pRect(s * 140 - 20, -92, 40, 46), 'papel', f) } g.forma(pRect(-170, 70, 340, 84), 'tinta', f); for (let i = 1; i < 6; i++) g.forma(pRect(-170 + i * 57 - 7, 66, 14, 92), 'segundo', f); for (const [x, y] of [[-262, -184], [262, -184], [-262, 184], [262, 184]]) g.forma(pElipse(x, y, 13, 13, 8), 'oscuro', f) } })
  pieza('x-mito-careta', F, { pal: 'petroleo', sobre: true, hold: 5, que: 'Una careta de cartón baja y atrás hay una hoja escrita con tu letra', a: 'suena a bot', b: 'suena a *vos', nota: ['dale, contame', 'qué probaste', 'hasta ahora'] }, (g, t, p) => {
    const T = 1.75, k = va(t, T, 0.6, 'in2'), d = -26 * va(t, T - 0.3, 0.28, 'sua') + 900 * k, r = sin(t * 3) * 1.2 * (1 - k) + 13 * k
    g.recorte(540, 1350, { modo: 'seca', tf: 4.75, r: 1.5 }, () => { g.forma(pRect(-385, -212, 770, 424), 'papel', { fija: true }); p.nota.forEach((s, i) => { const y = -122 + i * 124; g.linea([[-335, y + 48], [335, y + 48]], '#cfc3a4', 4); if (t > T) g.escribe(s, -325, y, { t0: T + 0.5 + i * 0.4, cps: 34, s: 128, an: 650, c: 'tema' }) }) })
    if (k < 1) g.recorte(540, 1366 + d, { modo: 'seca', r }, () => { g.forma(pRect(-17, 190, 34, 330), 'claro', { fija: true }); g.objeto('21-careta', 0, 0, { s: 610 }) })
    letrero(g, p.a, 540, 226, { t0: 0.25, tf: T + 0.1, r: -1.5, s: 116, lin: 1 }); letrero(g, p.b, 540, 226, { t0: T + 0.45, tf: 4.75, r: 1, s: 116, lin: 1 })
  })
}
