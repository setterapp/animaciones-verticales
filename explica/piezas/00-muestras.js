// Muestras del estilo: una por modo. Son el ejemplo a mirar antes de escribir una pieza nueva (ver ESTILO.md)
{ const { pieza, familia, pr, va, mix, rnd, curva, punto, vida, cola, pose, paso } = V9, { abs, sin, sqrt, floor, min, PI } = Math
  familia('muestras', 'Muestras', 'Seis piezas que marcan el rango del estilo: una por modo')

  // 1 · LÁMINA — un objeto en corte. La cámara arranca adentro del balde y al abrirse muestra lo que se perdió
  { const S = 620, X = 540, Y = 1180, E = S / 760, R = 26, PISO = 1544, N = 17, lug = i => { const d = i % 2 === 0, j = floor(i / 2), f = floor(j / 3); return [d ? 868 + (j % 3) * 66 + (f % 2) * 24 : 212 - (j % 3) * 66 - (f % 2) * 24, PISO - R - f * 47] }
    // cada ficha: cuándo cae, si se queda y dónde termina. Todo decidido antes de la pieza
    let q = 0; const F = Array.from({ length: N }, (_, i) => { const n = [3, 9, 13].indexOf(i), queda = n >= 0; return { i, a: -0.75 + i * 0.2, queda, d: q % 2 === 0, L: queda ? [X - 60 + n * 58, Y + 380 * E - R + 6] : lug(q++) } })
    pieza('x-muestra-1', 'muestras', { pal: 'rojo', hold: 5.6, que: 'Balde en corte: lo que entra por arriba se va por dos agujeros', tit: 'Entran más y|quedan los *mismos', der: 'fuera|de hora', izq: 'nadie|siguió' }, (g, t, p) => {
      g.camara([[0, X, 930, 1.8], [1.25, 540, 960, 1, 1.25]], () => {
        const o = { s: S, agujeros: [['d', 0.5], ['i', 0.72]] }, b = g.objeto('balde', X, Y, { ...o, capa: 'atras' }), fuera = []
        g.piso(PISO)
        for (const f of F) { let u = t - f.a; if (u < 0) continue; const x0 = X + (rnd(f.i, 3) - 0.5) * 210, ho = b.p[f.d ? 'agujero0' : 'agujero1'], yd = f.queda ? f.L[1] : ho[1], y0 = 420, T = sqrt((yd - y0) / 1900)
          if (u < T) { g.ficha(x0, y0 + 1900 * u * u, R, { o: min(1, u * 9) }); continue } u -= T
          if (f.queda) { g.ficha(mix(x0, f.L[0], va(u, 0, 0.3)), yd, R); continue }
          if (u < 0.24) { g.ficha(mix(x0, ho[0], pr(u, 0, 0.24, 'in')), yd - sin(u / 0.24 * PI) * 14, R); continue }
          fuera.push([f, u - 0.24, ho]) }
        g.objeto('balde', X, Y, { ...o, capa: 'delante' })
        for (const [f, u, ho] of fuera) { const h = f.L[1] - ho[1], T = sqrt(h / 1900), k = min(1, u / T); g.ficha(mix(ho[0], f.L[0], k), ho[1] + h * k * k, R, u < T ? {} : vida(u - T, { espera: 0.75, fin: 'pierde' })) }
        g.rotulo(p.der, 878, 960, b.p.agujero0, { t0: 2.75, a: 'i' }); g.rotulo(p.izq, 70, 1090, b.p.agujero1, { t0: 3.25, a: 'i' })
      }, { acerca: 0.004 })
      g.titular(p.tit, 90, 220, { t0: 1.9, clave: 3.9 })
    }) }

  // 2 · CARTULINA sobre la persona — la silla que se llena y se vacía. La segunda vuelta va al doble de rápido
  pieza('x-muestra-2', 'muestras', { pal: 'verde', sobre: true, hold: 5.2, que: 'La silla del setter: se sienta, se va, y otra vez', uno: 'contratás', dos: 'formás', tres: 'se va', fin: 'y de vuelta' }, (g, t, p) => {
    const V = [[0, 0.95, 1.8, 2.65], [2.75, 3.05, 3.35, 3.7]], x = 540, y = 1345
    g.recorte(x, y, { t0: 0, modo: 'larga', tf: 4.95 }, () => g.objeto('silla', 0, 0, { s: 260 }))
    for (const [a, b, c, d] of V) {
      g.tira(p.uno, 540, 232, { t0: a, tf: b, s: 104 }); g.tira(p.dos, 540, 232, { t0: b, tf: c, s: 104, tono: 'papel' }); g.tira(p.tres, 540, 232, { t0: c, tf: d, s: 104, tono: 'tema' })
      const k = va(t, c + 0.12, d - c - 0.12, 'in2'), salto = abs(sin(k * 9)) * 26, q = t < d && pose(t, a + 0.3); if (q) g.setter(x + k * 760, y - 92 - salto, 150, { esc: q.s, r: q.r * 57.3 + k * 24 })
      g.recorte(290, 1400, { t0: b, tf: c + 0.12 }, () => g.objeto('libreta', 0, 0, { s: 200, k: 0.5 * pr(paso(t, 8), b + 0.1, 0.4) }))
      if (t >= c && t < d) g.dib(x + 170 + k * 760, y + 40 - salto, { r: -k * 0.3 }, () => g.objeto('valija', 0, 0, { s: 200 })) }
    if (t >= 3.95 && t < 4.95) g.setter(x, y - 92, 150, { vacio: true })
    g.tira(p.fin, 540, 232, { t0: 3.95, tf: 4.95, s: 104 })
  })

  // 3 · PLANO — la misma cola dos veces a la vez. Cambia una sola cosa: quién está del otro lado
  { const base = { n: 12, cada: 0.27, t0: -0.5, aguanta: 1.5, sem: 4 }, A = cola({ ...base, desde: 99 }), B = cola({ ...base, tarda: 0.2 })
    pieza('x-muestra-3', 'muestras', { pal: 'petroleo-plano', hold: 5.6, que: 'Dos bandejas iguales de noche: una espera al lunes, la otra contesta', tit: 'A las 23:00 escriben *igual', a: 'setter', b: 'IA' }, (g, t, p) => {
      g.trazo([[540, 540], [540, 1620]], { t0: -0.2, d: 0.7, lw: 5 })
      g.versiones(2, (i, x) => { const o = { r: 38, paso: 94, aguanta: 1.5, entra: [x, 520], puestos: [[x, 1190]], sale: [x - 138, 1392, 4, 92], rastro: [x - 138, 1576, 4, 92] }
        if (i) { g.ia(x, 1190, 190, { modo: 'late' }); g.cola(B, x, 1030, o) } else { g.cola(A, x, 1030, o); g.setter(x, 1190, 150, { duerme: true }) }
        g.txt(i ? p.b : p.a, x + (i ? 118 : 98), 1190, { s: 60, f: 'n', w: 700, a: 'i' }) }, { sep: 490, t0: -1 })
      g.titular(p.tit, 90, 210, { t0: 0.1, clave: 1.5, s: 108 })
    }) }

  // 4 · EXPEDIENTE — la cuenta que nadie hace: del recibo al papel de abajo, sin cortar
  pieza('x-muestra-4', 'muestras', { pal: 'bordo-mesa', hold: 5.6, que: 'Del recibo del setter a la hoja de lo que no se suma', carpeta: 'Mati', r1: 'Lo que pagás', f1: ['Fijo: _', 'Comisión: _', 'Total: _'], r2: 'Lo que no sumás', f2: ['Buscarlo: _', 'Formarlo: _', 'Revisar chats: domingo', 'Cuando se va: _'] }, (g, t, p) => {
    g.camara([[0, 510, 790, 1.14], [1.2, 600, 1730, 1.16, 1.9, 'viaje']], () => {
      g.plano(0.86, () => g.con('cartulina', () => g.objeto('carpeta', 640, 1140, { s: 780, r: 6, tx: p.carpeta })))
      g.documento(510, 640, 800, 640, { r: -2.2, tit: p.r1, R: p.f1, vivo: 2, tv: 0.55, s: 62 })
      const d = g.documento(600, 1830, 830, 800, { r: 1.6, tit: p.r2, R: p.f2, vivo: 2, s: 62, t0: 1.05, ti: 1.85, sem: 4 })
      g.recuadro(d.v[2], { t0: 3.3, aire: 12 })
      g.plano(1.2, () => g.con('cartulina', () => g.objeto('lapiz', 214, 1210, { s: 560, r: -64 })))
    }, { acerca: 0.009 })
  })

  // 5 · TEATRO — llega con la ficha llena, golpea, y del otro lado no hay nadie
  pieza('x-muestra-5', 'muestras', { pal: 'verde-teatro', hold: 6.4, que: 'El setter cierra, el lead llega y golpea', tit: 'Golpeó y no había *nadie', cartel: 'Setter' }, (g, t, p) => {
    const X = 656, S = 620, Y = 1510 - 0.56 * S, k = pr(t, 0.75, 0.42, 'in2'), go = t > 2.5 && t < 3.5 && floor(t * 10) % 2 ? 4 : 0, v = vida(t, { llega: 2.4, espera: 2.1, fin: 'pierde' }), deja = t >= 4.75, o = { s: S, tx: p.cartel, k }
    g.tablas(1510)
    g.objeto('mostrador', X + go, Y, { ...o, capa: 'atras' }); if (k < 1) g.recorta(c => c.rect(0, 0, 1080, 1400), () => g.figura(X, 1530, 610, { rol: 'setter', mira: -1, hace: [[0, 'habla'], [0.45, 'parado']] })); g.objeto('mostrador', X + go, Y, { ...o, capa: 'delante' })
    g.recorte(466, Y + 0.125 * S - 64, { t0: 4.75, modo: 'seca' }, () => g.ficha(0, 0, 62, { e: 'perdida' }))
    g.figura(-190, 1600, 760, { rol: 'lead', ficha: v, lleva: deja ? null : 'ficha', hace: [[1.05, 'camina', 412, 1.3], [2.45, 'golpea'], [3.55, 'espera'], [4.75, 'hombros'], [5.15, 'camina', -360, 0.9]] })
    g.telon(); g.titular(p.tit, 156, 320, { t0: 3.55, clave: 4.1, s: 116, an: 780 })
  })

  // 6 · NOCHE en tiza sobre la persona — un seguimiento que salta por arriba de la cabeza y vuelve a llenar la ficha
  { const A1 = curva([[118, 800], [96, 560], [200, 300], [380, 150], [540, 252]], 16), A2 = curva([[540, 252], [700, 150], [880, 300], [984, 560], [962, 800]], 16)
    pieza('x-muestra-6', 'muestras', { pal: 'noche', sobre: true, hold: 5.4, que: 'Tres seguimientos en tiza alrededor de la persona', d1: 'día 1', d2: 'día 3', d3: 'día 7', palabra: 'seguimiento' }, (g, t, p) => {
      const T = [0.9, 2.05], d = 0.72, fin = 4.75, st = { f: 'n', s: 72, w: 700, seca: true, tf: fin }
      ;[A1, A2].forEach((A, i) => g.trazo(A, { t0: T[i], d, lw: 15, tf: i ? fin : 2.9 }))
      g.tiza(p.d1, 118, 912, { ...st, t0: 0.15 }); g.tiza(p.d2, 540, 142, { ...st, t0: T[0] + d }); g.tiza(p.d3, 962, 912, { ...st, t0: T[1] + d })
      const u1 = va(t, T[0], d, 'sua'), u2 = va(t, T[1], d, 'sua'), q = t < T[1] ? punto(A1, u1) : punto(A2, u2), vac = t < T[1] ? 0.62 - 0.3 * u1 : 0.32 * (1 - u2)
      if (t < fin + 0.1) g.ficha(q[0], q[1], 52, t < 0.1 ? { e: 'perdida' } : t > T[1] + d + 0.1 ? { e: 'atendida' } : { e: 'espera', k: min(1, vac + (1 - pr(t, 0.1, 0.4)) * 0.38) })
      g.tiza(p.palabra, 540, 1330, { t0: 3.15, s: 178, tf: fin, cada: 0.055 })
      g.trazo(curva([[250, 1448], [420, 1432], [640, 1444], [836, 1426]], 12), { t0: 3.85, d: 0.3, lw: 13, tf: fin })
    }) }
}
