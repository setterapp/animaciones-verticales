// 24 · Sobre tu video: rótulos y apoyos con piezas de sistema que casi nadie mira. Todas `sobre`, con el texto cambiable. Charlas y nombres inventados.
{ const { pieza, pr, mix, cl, caja, rnd } = V9, { min, max, sin, cos, PI, floor, round } = Math
  V9.familia('plano', 'Sobre tu video', 'Rótulos y apoyos para cualquier video hablado: fijado, cifrado, ubicación, documento, etiqueta.')

  // texto suelto con la voz de la biblioteca (Inter apretada)
  const tx = (g, s, x, y, z, c, o = {}) => g.txt(s, x, y, { s: z, w: 400, f: 'i', a: 'i', c, ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, ...o })
  // cuerpo con el que una frase (partida con |) entra en `an`
  const entra = (s, an, tope, w = 400) => { let z = tope; for (let i = 0; i < 2; i++) z = min(z, floor(z * an / V9.renglones(s, 1e6, z, w).W)); return z } // dos vueltas: la letra chica va menos apretada
  // tarjeta de vidrio con lo de adentro recortado. fn(caja, colores)
  const panel = (g, x, y, w, h, o, fn) => { const b = caja(x, y, w, h), q = V9.tema(g), r = o.radio ?? 50; V9.pon(g, b, o, () => { g.rect(x, y, w, h, r, q.sup); g.recorta(c => c.roundRect(x, y, w, h, min(r, h / 2)), () => fn(b, q)) }, 'foco'); return b }
  // algo cambia por empuje adentro de su ventana. L [[t, valor], …] · fn(valor, corrimiento)
  const rueda = (g, b, L, fn, d = 0.26) => { const [v, a, u] = V9.ahora(g.t, L), k = a === undefined ? 1 : pr(u, 0, d, 'sua'); g.recorta(c => c.rect(b.x0, b.y0, b.w, b.h), () => { if (k < 1) fn(a, -b.h * k); fn(v, b.h * (1 - k)) }) }
  // golpe corto: 0 → 1 → 0
  const toque = (t, t0, d = 0.3) => t < t0 || t > t0 + d ? 0 : sin(PI * (t - t0) / d) * (1 - (t - t0) / d)
  const CHINCHE = 'M9 10.760a2 2 0 0 1-1.110 1.790l-1.780.9A2 2 0 0 0 5 15.240V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.760a2 2 0 0 0-1.110-1.790l-1.780-.9A2 2 0 0 1 15 10.760V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'
  const ETIQUETA = 'M2.500 7a2.500 2.500 0 0 1 2.500-2.500h9.600a2.500 2.500 0 0 1 2 1L21.500 12l-4.900 6.500a2.500 2.500 0 0 1-2 1H5A2.500 2.500 0 0 1 2.500 17z'
  const SALIDA = 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9'

  pieza('r-plano-fijado', 'plano', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Una idea queda fijada arriba de la cabeza mientras otras tres pasan por el pecho', fijo: 'no es el *lead', otras: ['el precio', 'el horario', 'el guion'],
  }, (g, t, p, D) => {
    const z = 104, H = z * 2.08, paso = H + 26, tt = [0.25, 2.1, 3.0, 3.9], tp = 1.15, sale = 5.0, limpio = V9.limpia(p.fijo)
    // el chat del pecho empuja hacia arriba y lo que se va de la zona se apaga
    ;[limpio, ...p.otras].forEach((s, i) => {
      const y = 1500 - tt.reduce((a, q, j) => j > i ? a + paso * pr(t, q, 0.28) : a, 0), o = cl((y - H - 1010) / 70)
      if (o > 0) V9.wa(g, s, i ? 60 : 1020, y, { v: 'b', yo: !i, s: entra(s, 820, z), an: 960, t0: tt[i], tf: sale, o })
    })
    const golpe = toque(t, tp + 0.2, 0.26), zf = entra(limpio, 690, 88, 600)
    V9.pon(g, caja(60, 160, 960, 150), { t0: tp, tf: D - 0.45 }, () => g.en(0, 9 * golpe, {}, () => {
      const q = V9.tema(g); g.rect(60, 160, 960, 150, 50, q.sup); g.rect(84, 184, 102, 102, 28, q.hond)
      const k = pr(t, tp + 0.04, 0.2, 'in2'); g.en(135, 235, { s: mix(1.9, 1, k), r: mix(0.9, 0.35, k), o: k * 3 }, () => { g.ico(CHINCHE, 0, 0, 70, null, 1, '#ffffff'); g.ico('M12 17v5', 0, 0, 70, '#ffffff', 2) })
      V9.titular(g, p.fijo, 226, 235, { a: 'i', s: zf, w: 600, sel: 5.4 })
    }), 'foco')
  })

  pieza('r-plano-cifrado', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'El cartel de «los mensajes están cifrados»: se toca y el segundo renglón ya no es el de la app', a: 'los mensajes|están cifrados', b: 'nadie fuera de este|chat los lee', c: 'adentro,|tampoco',
  }, (g, t, p, D) => {
    const am = '#ffd279', tt = 2.75, k = pr(t, tt + 0.1, 0.32, 'back'), zb = entra(p.b, 650, 62)
    panel(g, 60, 1095, 960, 405, { t0: 0.2, tf: D - 0.45 }, (b, q) => {
      const apag = 1 - 0.55 * pr(t, tt + 0.1, 0.2, 'lin'), zl = 176
      // el candado se abre con el toque: el arco sube y gira sobre su pata derecha
      g.en(178, 1300, { s: zl / 24 * (1 - 0.06 * toque(t, tt, 0.3)) }, c => { c.translate(-12, -12.5); g.en(17, 11 - 2.6 * k, { r: 0.42 * k }, () => g.path('M-10 1V-4a5 5 0 0 1 10 0V1', null, am, 2.2)); g.rect(2.500, 10.500, 19, 12, 3, am) })
      V9.titular(g, p.a, 310, 1194, { a: 'i', s: entra(p.a, 660, 74, 600), w: 600, c: am, o: apag })
      if (t < tt + 0.12) V9.titular(g, p.b, 310, 1385, { a: 'i', s: zb, w: 400, c: '#e9c987' })
      V9.titular(g, p.c, 310, 1385, { a: 'i', s: entra(p.c, 660, 94, 600), w: 600, lh: 1.04, t0: tt + 0.12, sel: tt + 0.85, modo: 'foco' })
    })
    V9.dedo(g, [[tt - 0.35, [860, 1460]], [tt, [700, 1400]]], { toca: tt, tf: tt + 0.3 })
  })

  pieza('r-plano-reenviado', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'El consejo de siempre llega reenviado muchas veces; el consejo se apaga y queda la etiqueta', a: 'contratá otro|setter y listo', b: 'reenviado|muchas veces',
  }, (g, t, p, D) => {
    const z = 100, q = V9.tema(g), o = { s: z, ancho: 960, an: 960, t0: 0.2, tf: D - 0.45, entra: 'foco' }, b = V9.wa(g, ' | | ', 60, 1105, o), k = pr(t, 2.9, 0.5, 'inout'), [w1, w2] = p.b.split('|')
    V9.pon(g, b, { ...o, ancho: 0 }, () => {
      V9.titular(g, p.a, 122, b.y0 + 262, { a: 'i', s: entra(p.a, 830, 122), w: 400, lh: 1.08, o: 1 - pr(t, 2.45, 0.3, 'lin') })
      // la etiqueta chiquita de arriba crece hasta ser el mensaje: cada palabra viaja a su renglón
      const z0 = 56, z1 = entra(p.b, 830, 140, 600), s = mix(z0, z1, k), w = 400 + 200 * k, c = V9.col('#a5a5a2', '#ffffff', k), an = V9.mide(w1, { s: z0, w: 400, f: 'i', ls: -0.02, it: true }), y0 = b.y0 + 78
      for (let i = 0; i < 2; i++) { const kk = pr(t, 0.75 + i * 0.16, 0.16), dx = i * 27; g.linea([[126 + dx, y0 - 17], [144 + dx, y0], [126 + dx, y0 + 17]], V9.alfa('#a5a5a2', kk * cl(1 - k * 9)), 7) }
      tx(g, w1, mix(200, 122, k), mix(y0, b.y0 + 126, k), s, c, { w, it: k < 0.5 }); const kb = pr(t, 2.72, 0.42, 'inout'), ks = pr(t, 3.0, 0.4, 'inout') // la segunda baja primero y crece después: no se pisan
      tx(g, w2, mix(200 + an + 18, 122, pr(t, 2.82, 0.42, 'inout')), mix(y0, b.y0 + 126 + z1 * 1.08, kb), mix(z0, z1, ks), c, { w, it: k < 0.5 })
      // y sigue reenviándose
      for (let i = 0; i < 9; i++) { const kk = pr(t, 3.55 + i * 0.13, 0.12); if (kk > 0) { const x = 130 + i * 62; g.linea([[x, b.y1 - 78], [x + 26, b.y1 - 52], [x, b.y1 - 26]], V9.alfa(q.ac, kk), 11) } }
    })
  })

  pieza('r-plano-ubicacion', 'plano', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Ubicación en tiempo real de un lead: del reel al perfil, y se va antes de llegar a los DM', nombre: 'Nico', a: 'ubicación en tiempo real', estados: ['mirando tu reel', 'en tu perfil', 'saliendo de tu perfil'], lugares: ['tu reel', 'tu perfil', 'tus DM'],
  }, (g, t, p, D) => {
    const y0 = 1085, hm = 256, yc = y0 + 172, X = [186, 486, 876], x = V9.valor(t, [[0, X[0]], [1.0, X[1]], [3.2, 690]], 1.0, 'sua'), y = yc + 190 * pr(t, 4.75, 0.9, 'in2')
    // una sola calle con los tres lugares: para en el perfil, avanza, duda a media cuadra de los DM y dobla para irse
    panel(g, 60, y0, 960, 420, { t0: 0.2, tf: D - 0.45 }, (b, q) => {
      g.recorta(c => c.rect(60, y0, 960, hm), () => {
        g.rect(60, y0, 960, hm, 0, '#1f2624'); g.rect(214, yc + 20, 244, 90, 0, '#23382c'); g.rect(904, y0, 130, 160, 0, '#23382c')
        for (const v of [336, 690]) g.linea([[v, y0 - 30], [v, y0 + hm + 30]], '#3d4844', 34); g.linea([[0, yc], [1100, yc]], '#4b5753', 50)
        g.linea(y > yc + 1 ? [[X[0], yc], [690, yc], [690, y]] : [[X[0], yc], [x, yc]], '#63bfe8', 14)
        p.lugares.forEach((s, i) => { g.circ(X[i], yc, 17, '#ffffff'); g.circ(X[i], yc, 9, '#1f2624'); tx(g, s, X[i], y0 + 66, 58, '#ffffff', { a: 'c', w: 600, o: i === (t < 1.4 ? 0 : t < 3.4 ? 1 : 2) || i === 2 ? 1 : 0.6 }) })
        const f = (t * 0.7) % 1; g.circ(x, y, 46 + 60 * f, V9.alfa('#63bfe8', 0.34 * (1 - f))); g.circ(x, y, 56, '#ffffff'); V9.cara(g, p.nombre, x, y, 49)
      })
      const yb = y0 + hm, z = entra(p.nombre + ', ' + p.estados[2], 880, 72, 600), vivo = V9.col('#63bfe8', '#8e9296', pr(t, 5.55, 0.25)) // se fue: la señal se apaga
      g.circ(114, yb + 44, 11, V9.alfa(vivo, 0.72 + 0.28 * cos(min(t, 5.6) * 4))); tx(g, p.a, 142, yb + 44, 50, vivo); rueda(g, caja(90, yb + 72, 900, 88), [[0, 0], [1.75, 1], [3.45, 2]], (n, dy) => tx(g, p.nombre + ', ' + p.estados[n], 100, yb + 114 + dy, z, '#ffffff', { w: 600 }))
    })
  })

  pieza('r-plano-documento', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'El guion del equipo engorda en cada versión y nadie lo abrió', docs: ['guion_final.pdf|2 páginas', 'guion_final_v3.pdf|9 páginas', 'guion_final_v7.pdf|31 páginas'], c: 'sin *abrir',
  }, (g, t, p, D) => {
    const tt = [0.2, 1.7, 2.9], i = t < tt[1] ? 0 : t < tt[2] ? 1 : 2, F = p.docs.map(d => d.split('|')), N = F.map(f => min(34, parseInt(f[1]) || 1)), z = entra(F.map(f => f[0]).join('|'), 560, 66), zp = entra(F.map(f => f[1]).join('|'), 560, 116, 600)
    V9.pon(g, caja(60, 1095, 960, 405), { t0: 0.2, tf: D - 0.45 }, () => {
      const q = V9.tema(g); g.rect(60, 1095, 960, 405, 50, q.sup)
      // una hoja más por cada página: el pilón crece y se sale de la tarjeta
      const de = i ? N[i - 1] : 0, hay = de + (N[i] - de) * pr(t, tt[i], i ? 0.45 : 0.01, 'sua')
      for (let n = 0; n < N[i]; n++) { if (n >= hay) break; const u = i && n >= de ? 1 - pr(hay - n, 0, 2.5, 'sua') : 0, X = 104 + (rnd(n, 4) - 0.5) * 14, Y = 1440 - n * 10.2 - 46 * u; g.poli([[X + 46, Y - 62], [X + 262, Y - 62], [X + 226, Y], [X, Y]], n % 2 ? '#f4f4f1' : '#e4e4df', '#a9a9a3', 2)
        if (n === N[i] - 1 || n + 1 >= hay) { g.poli([[X + 24, Y - 14], [X + 104, Y - 14], [X + 120, Y - 44], [X + 42, Y - 44]], '#e5484d'); g.linea([[X + 142, Y - 40], [X + 226, Y - 40]], '#a9a9a3', 6); g.linea([[X + 130, Y - 20], [X + 204, Y - 20]], '#a9a9a3', 6) } }
      tx(g, F[i][0], 412, 1165, z, '#d3d5d8'); rueda(g, caja(400, 1205, 610, 140), tt.map((s, n) => [n ? s : 0, n]), (n, dy) => tx(g, F[n][1], 408, 1277 + dy, zp, '#ffffff', { w: 600 }), 0.16)
      V9.titular(g, p.c, 412, 1415, { a: 'i', s: entra(p.c, 560, 84, 600), w: 500, t0: 4.0, sel: 4.6, modo: 'foco' })
    }, 'foco')
  })

  pieza('r-plano-contacto', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'Guarda un contacto y el nombre dice lo que hacía falta saber', a: 'contacto', boton: 'guardar', listo: 'guardado', n: 'Vera, la que viaja los *martes',
  }, (g, t, p, D) => {
    const tq = 1.3, te = 1.85, lim = V9.limpia(p.n), k = V9.tecleo([lim], t - te, { vel: 1.7 * max(1, lim.length / 26) }), fin = te + k.fin, ok = fin + 0.35, s = k.s, zn = [84, 74, 64, 54].find(z => V9.renglones(p.n, 660, z, 600).n < 3) || 54, R = V9.renglones(p.n, 660, zn, 600), q = V9.tema(g)
    panel(g, 60, 1095, 960, 405, { t0: 0.2, tf: D - 0.45 }, () => {
      if (s) V9.cara(g, lim, 184, 1212, 82, { tipo: 'inicial', c: '#4e7d6c' }); else V9.cara(g, '', 184, 1212, 82, { tipo: 'gris' })
      if (t < te - 0.25) tx(g, p.a, 306, 1212, 84, q.gr, { w: 600 })
      else if (t < fin + 0.15) { let n = s.length, X = 306, Y = 1165; R.L.forEach((l, i) => { const v = l.s.slice(0, max(0, n)), y = 1210 + (i - (R.n - 1) / 2) * 100; if (v || !i) { tx(g, v, 306, y, zn, '#ffffff', { w: 600 }); X = 306 + (v ? V9.mide(v, { s: zn, w: 600, f: 'i', ls: zn >= 70 ? -0.034 : -0.02 }) : 0); Y = y } n -= l.s.length + 1 }); if (t < te || k.u < 0.5) g.rect(X + 5, Y - 50, 7, 100, 3, q.cur) }
      else V9.titular(g, R.L.map(l => l.m ? l.s.split(' ').map(w => p.n.includes('*' + w) ? '*' + w : w).join(' ') : l.s).join('|'), 306, 1210, { a: 'i', s: zn, lh: 100 / zn, w: 600, sel: ok + 0.45 })
      const ya = t >= ok, ap = t >= tq && t < te - 0.25; g.rect(60, 1366, 960, 2, 0, q.ln); g.en(540, 1433, { s: 1 - 0.06 * toque(t, tq) }, () => { const zb = 72, w = V9.mide(ya ? p.listo : p.boton, { s: zb, w: 600, f: 'i', ls: -0.034 }), c = ya ? q.gr : s || ap ? V9.alfa('#5bbb6c', 0.5) : '#5bbb6c'; tx(g, ya ? p.listo : p.boton, ya ? 38 : 0, 0, zb, c, { a: 'c', w: 600 }); if (ya) V9.icono(g, 'tilde', -w / 2 - 14, 2, 66, q.ac, { lw: 2.8 }) })
    })
    V9.dedo(g, [[0.95, [800, 1470]], [tq, [610, 1440]]], { toca: tq, tf: tq + 0.25 })
  })

  pieza('r-plano-etiqueta', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'Le pone etiqueta al chat y la cambia dos veces: con cada una se lo nombra distinto', nombre: 'Caro', ops: ['nuevo', 'en espera', 'seguir el jueves'],
  }, (g, t, p, D) => {
    const C = ['#6fa8ff', '#f0b83f', '#ef7a62'], X = [250, 540, 830], tt = [1.25, 2.75, 4.2], v = 0.34, i = tt.filter(q => t >= q).length - 1, yP = 1420, yE = 1258, z = 80
    const tag = (x, y, s, c, o = 1) => g.en(x, y, { s: s / 24, o }, () => { g.en(-12, -12, {}, () => g.path(ETIQUETA, c)) })
    panel(g, 60, 1095, 960, 405, { t0: 0.2, tf: D - 0.45 }, (b, q) => {
      V9.cara(g, p.nombre, 190, 1212, 86, {}); tx(g, p.nombre, 312, 1165, 88, '#ffffff', { w: 600 }); g.rect(60, 1336, 960, 2, 0, q.ln)
      const [l, , u] = V9.ahora(t, [[0, -1], ...tt.map((s, j) => [s + v * 0.85, j])]); if (l < 0) V9.barras(g, 316, yE - 15, 420, [0.8], 30, q.hond)
      else { tag(350, yE, 84 * (1 + 0.22 * toque(u, 0, 0.26)), C[l]); V9.titular(g, p.ops[l], 408, yE, { a: 'i', s: entra(p.ops[l], 580, z), w: 500, sel: l === 2 ? tt[2] + 0.95 : undefined }) }
      X.forEach((x, j) => tag(x, yP, 104 * (1 + 0.16 * pr(t, tt[j], 0.16) * (i === j ? 1 : 0)), C[j], (i < 0 || i === j ? 1 : 0.42) * pr(t, 0.6 + j * 0.07, 0.2)))
      if (i >= 0 && t < tt[i] + v) { const k = pr(t, tt[i], v, 'inout'); tag(mix(X[i], 350, k), mix(yP, yE, k) - 30 * sin(PI * k), mix(118, 84, k), C[i]) }
    })
    V9.dedo(g, [[1, [360, 1470]], [tt[0], [X[0] + 14, yP + 14]], [tt[1], [X[1] + 14, yP + 14]], [tt[2], [X[2] + 14, yP + 14]]], { toca: tt, tf: tt[2] + 0.35 })
  })

  pieza('r-plano-temporales', 'plano', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Mensajes temporales: el reloj corre y las ideas se borran en orden, menos la última', a: 'se apagan en 3 s', m: ['lo que probaste', 'lo que pagaste', 'lo que quedó sin contestar'],
  }, (g, t, p, D) => {
    const n = +(/\d+/.exec(p.a) || [3])[0], ts = 2.0, paso = 3 / n, queda = cl(n - floor(max(0, t - ts) / paso + 1e-6), 0, n), an = [0.3, 0.85, 1.4], fin = ts + 3, q = V9.tema(g)
    V9.pon(g, caja(130, 160, 820, 150), { t0: 0.2, tf: fin + 0.35 }, () => {
      const z = entra(p.a, 610, 80, 500); g.rect(130, 160, 820, 150, 75, q.sup)
      for (let i = 0; i < 12; i++) { const a = -PI / 2 + PI * 2 * (i + 0.5) / 12, on = i / 12 >= cl((t - ts) / 3); g.linea([[210 + 38 * cos(a), 235 + 38 * sin(a)], [210 + 50 * cos(a), 235 + 50 * sin(a)]], on ? q.ac : V9.alfa('#ffffff', 0.2), 9) }
      tx(g, p.a.replace(/\d+/, queda), 292, 235, z, '#ffffff', { w: 500 })
    }, 'foco')
    p.m.forEach((s, i) => {
      const ult = i === 2, z = entra(V9.limpia(s), 860, 66), y1 = 1500 - (2 - i) * 142, o = { yo: true, v: 'b', s: z, an: 960, t0: an[i] }, b = V9.wa(g, V9.limpia(s), 1020, y1, { ...o, solo: true })
      if (ult) { const k = pr(t, fin + 0.1, 0.5, 'inout'); return g.en(0, -130 * k, {}, () => { V9.wa(g, s, 1020, y1, { ...o, tf: D - 0.45, sel: fin + 0.75 }) }) }
      const u = t - ts - 1 - i; if (u < 0) return V9.wa(g, s, 1020, y1, o)
      // se vacía y queda un segundo la línea de puntos de los mensajes temporales
      V9.wa(g, s, 1020, y1, { ...o, o: 1 - pr(u, 0, 0.3, 'lin') }); const k = 1 - pr(u, 0.35, 0.45, 'lin'); if (k > 0) { const c = g.c; c.save(); c.setLineDash([4, 20]); c.lineCap = 'round'; c.beginPath(); c.roundRect(b.x0 + 4, b.y0 + 4, b.w - 8, b.h - 8, 56); c.strokeStyle = V9.alfa('#d9efe3', k * pr(u, 0, 0.15)); c.lineWidth = 7; c.stroke(); c.restore() }
    })
  })

  pieza('r-plano-cambio-numero', 'plano', {
    sobre: true, pal: 'vidrio', hold: 5.6, que: 'El renglón de sistema avisa que alguien cambió de número y, después de una pausa, se corrige', a: 'Julián cambió de', b: 'número', c: 'empresa',
  }, (g, t, p, D) => {
    const tc = 2.7, z = entra(p.b + '|' + V9.limpia(p.c), 660, 176, 600)
    panel(g, 60, 1110, 960, 380, { t0: 0.2, tf: D - 0.45, radio: 90 }, (b, q) => {
      g.circ(206, 1300, 96, q.hond); rueda(g, caja(110, 1204, 192, 192), [[0, 'tel'], [tc, SALIDA]], (n, dy) => g.en(n === 'tel' ? 206 : 212, 1300 + dy, { r: n === 'tel' ? 0.16 * sin(t * 34) * cl((t - 0.7) * 6) * cl((1.35 - t) * 6) : 0 }, () => V9.icono(g, n, 0, 0, 104, '#ffffff', { lw: 2 })), 0.3)
      tx(g, p.a, 344, 1205, entra(p.a, 640, 76), q.gr); rueda(g, caja(330, 1255, 690, 220), [[0, p.b], [tc, p.c]], (s, dy) => V9.titular(g, s, 340, 1362 + dy, { a: 'i', s: z, w: 600, an: 660, sel: s === p.c ? tc + 0.75 : undefined }), 0.3)
    })
  })

  pieza('r-plano-buscar-chat', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'Busca una palabra en el chat: la flecha salta de coincidencia y arriba queda cuál es', busca: 'mañana', de: '1 de 6', saltos: [1, 4, 6].map(String), m: ['*mañana te paso', '*mañana lo veo', 'sí sí, *mañana', '*mañana sin falta', 'hoy no, *mañana', 'ahora sí, *mañana'],
  }, (g, t, p, D) => {
    const tt = [0.9, 2.55, 4.1], S = p.saltos.map(s => cl(+s - 1, 0, p.m.length - 1)), i = max(0, tt.filter(q => t >= q).length - 1), H = 196, pos = S[0] + (S[1] - S[0]) * pr(t, tt[1], 0.5, 'inout') + (S[2] - S[1]) * pr(t, tt[2], 0.42, 'inout'), tf = D - 0.45, z = min(...p.m.map(s => entra(V9.limpia(s), 830, 92)))
    V9.pon(g, caja(60, 160, 960, 150), { t0: 0.2, tf }, () => {
      const q = V9.tema(g), n = round(pos) + 1; g.rect(60, 160, 960, 150, 75, q.sup); V9.icono(g, 'lupa', 138, 235, 66, q.gr, { lw: 2.2 }); tx(g, p.busca, 196, 235, entra(p.busca, 360, 78), '#ffffff')
      tx(g, p.de.replace(/\d+/, n), 846, 235, 68, q.gr, { a: 'd' }); g.en(936, 235, { s: 1 - 0.14 * max(toque(t, tt[1] - 0.1), toque(t, tt[2] - 0.1)) }, () => { g.circ(0, 0, 54, q.hond); g.linea([[-20, -9], [0, 12], [20, -9]], '#ffffff', 9) })
    }, 'foco')
    V9.pon(g, caja(60, 1085, 960, 420), { t0: 0.35, tf }, () => g.recorta(c => c.rect(0, 1080, 1080, 432), () => p.m.forEach((s, j) => {
      const d = j - pos, a = Math.abs(d); if (a > 1.6) return; const yo = j % 3 === 2, act = S[i] === j && t >= tt[i]
      V9.wa(g, s, yo ? 1020 : 60, 1296 + d * H, { v: 'c', yo, s: z, an: 960, o: mix(1, 0.3, cl(a)), sel: act ? tt[i] + (i ? 0.45 : 0) : undefined })
    })), 'foco')
  })

  pieza('r-plano-llega-tarde-sub', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'El subtítulo es una burbuja que se escribe con la voz; las tildes se ponen azules en el remate', a: 'no te falta gente', b: 'te falta|el que *sigue', hora: '18:20',
  }, (g, t, p, D) => {
    const pal = s => s.split(/(?=[ |])/), A = pal(p.a), B = pal('|' + p.b), tA = A.map((_, i) => 0.3 + i * 0.2), tB = B.map((_, i) => 2.35 + i * 0.22), rem = 2.35 + B.length * 0.22 + 0.45
    const s = A.filter((_, i) => t >= tA[i]).join('') + B.filter((_, i) => t >= tB[i]).join(''), z = entra(p.a + '|' + V9.limpia(p.b), 850, 98), alto = s => V9.wa(g, s || ' ', 1020, 0, { yo: true, s: z, an: 960, hora: p.hora, solo: true }).h, i = tB.filter(q => t >= q).length - 1
    // cuando un renglón nuevo la agranda, el chat la empuja hacia arriba
    const dy = i < 0 ? 0 : (alto(s) - alto(p.a + B.slice(0, i).join(''))) * (1 - pr(t, tB[i], 0.2))
    V9.wa(g, s || ' ', 1020, 1500 + dy, { v: 'b', yo: true, s: z, an: 960, hora: p.hora, t0: tA[0], tf: D - 0.45, visto: [tA[0], tA[A.length - 1] + 0.45, rem], sel: t >= rem ? rem + 0.1 : undefined })
  })

  pieza('r-plano-dos-lados', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.4, que: 'El que escribe entra de una por la izquierda; el que contesta se asoma dos veces antes de entrar', a: 'el que escribe,|una sola vez', b: 'el que contesta,|cuando puede',
  }, (g, t, p, D) => {
    const q = V9.tema(g), z = min(entra(p.a, 860, 96), entra(p.b, 860, 96)), h = 198, tf = D - 0.45, W = s => V9.renglones(s, 1e6, z, 400).W + 65 + 60
    const wa = W(p.a), wb = W(p.b), asoma = (t0, d) => toque(t, t0, d) * 1.75, xb = mix(wb + 40, 0, pr(t, 3.85, 0.45, 'out5')) - (t < 3.85 ? 190 * asoma(1.45, 0.75) + 300 * asoma(2.55, 0.85) : 0)
    const xa = -(wa + 40) * (1 - pr(t, 0.25, 0.42, 'out5')) + 26 * (asoma(1.5, 0.8) + asoma(2.6, 0.9)) // cada vez que el otro se asoma, este se adelanta un poco
    V9.pon(g, caja(0, 1095, 1080, 410), { tf }, () => {
      g.rect(xa - 80, 1095, wa + 80, h, 74, q.suya); V9.titular(g, p.a, 65 + xa, 1095 + h / 2, { a: 'i', s: z, w: 400 })
      g.rect(1080 - wb + xb, 1307, wb + 80, h, 74, q.mia); V9.titular(g, p.b, 1140 - wb + xb, 1307 + h / 2, { a: 'i', s: z, w: 400, sel: 4.6 })
    })
  })

  pieza('r-plano-numero-globito', 'plano', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'El globito de sin leer numera los puntos y se apaga cuando cada uno queda resuelto', m: ['contestar', 'preguntar', 'volver a escribir'],
  }, (g, t, p, D) => {
    const on = [0.35, 2.3, 4.25], off = [1.85, 3.8, 5.6], i = max(0, on.filter(q => t >= q).length - 1), z = entra(p.m.join('|'), 690, 100, 600), fh = 132, n = V9.valor(t, on.map((q, j) => [q, j + 1]), 0.3, 'sua'), h = fh * n + 20
    if (t >= on[i]) V9.globito(g, i + 1, 540, 232, { s: 108, t0: on[i], tf: off[i], sale: 'repliega' })
    panel(g, 60, 1095, 960, h, { t0: 0.2, tf: D - 0.45, radio: 56 }, (b, q) => p.m.forEach((s, j) => {
      if (t < on[j]) return; const y = 1105 + fh * (j + 0.5), k = pr(t, off[j], 0.25, 'sua'); if (j) g.rect(112, y - fh / 2, 856, 2, 0, q.ln)
      tx(g, s, 112, y, z, V9.col('#ffffff', '#a5a5a2', k), { w: 600, o: pr(t, on[j], 0.2) }); V9.tildes(g, 966, y, 96, [on[j] + 0.1, on[j] + 0.5, off[j]], { c: q.gr })
    }))
  })

  pieza('r-plano-antes-cursor', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'Media frase escrita y el cursor late donde falta una palabra; llega y se selecciona sola', a: 'tu techo es la *gente que podés controlar',
  }, (g, t, p, D) => {
    const [, antes, pal, desp] = /^(.*?)\*(\S+)\s*(.*)$/.exec(p.a) || [0, p.a, '', ''], tp = 2.7, k = V9.tecleo([pal], t - tp, { vel: 1.5 }), fin = tp + k.fin, zp = entra(pal, 800, 150, 600)
    panel(g, 60, 1090, 960, 415, { t0: 0.2, tf: D - 0.45, radio: 84 }, (b, q) => {
      tx(g, antes.trim(), 118, 1150, entra(antes.trim(), 840, 82), q.gr); tx(g, desp, 118, 1436, entra(desp, 700, 82), q.gr)
      V9.titular(g, (t >= fin + 0.4 ? '*' : '') + (k.s || ' '), 116, 1300, { a: 'i', s: zp, w: 600, sel: fin + 0.4 })
      // late en su lugar hasta que llega la palabra
      const w = k.s ? V9.mide(k.s, { s: zp, w: 600, f: 'i', ls: -0.05 }) : 0; if (t < tp ? (t + 0.45) % 1 > 0.4 : t < fin + 0.4) g.rect(122 + w, 1300 - 76, 12, 152, 6, q.cur)
      g.en(930, 1418, { s: 1 + 0.12 * toque(t, fin + 0.1, 0.3), o: t < fin ? 0.32 : 1 }, () => { g.circ(0, 0, 60, q.bot); V9.icono(g, 'enviar', 3, 0, 66, q.onBot, { lleno: true, lw: 1 }) })
    })
  })

  pieza('r-plano-no-disponible', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'El aviso de mensaje no disponible tapa un renglón; el dedo lo corre y se lee lo que decía', a: 'este mensaje|no está disponible', b: 'sigue el *lugar?',
  }, (g, t, p, D) => {
    const o = { s: 106, ancho: 960, an: 960, tf: D - 0.45, entra: 'foco' }, q = V9.tema(g), b = V9.wa(g, ' | ', 60, 1125, { ...o, solo: true }), ti = 2.6, dx = 1080 * V9.tabla(t, [[ti, 0], [ti + 0.3, 0.12], [ti + 0.55, 0.2], [ti + 0.95, 0.62], [ti + 1.3, 1.02]])
    if (dx > 0) g.recorta(c => c.rect(0, 1000, 62 + dx + min(70, dx), 700), () => { V9.wa(g, ' | ', 60, 1125, o); V9.pon(g, b, o, () => V9.titular(g, p.b, 112, b.y, { a: 'i', s: entra(p.b, 856, 170, 500), w: 500, sel: 4.3 })) })
    if (dx < 1080) g.en(dx, 0, {}, () => { V9.wa(g, ' | ', 60, 1125, { ...o, t0: 0.2, c: '#2b2f32' }); V9.pon(g, b, { ...o, t0: 0.2 }, () => { V9.icono(g, 'prohibido', 184, b.y, 120, q.gr, { lw: 1.7 }); V9.titular(g, p.a, 282, b.y, { a: 'i', s: entra(p.a, 690, 88), w: 400, c: '#d3d5d8', lh: 1.16 }) }) })
    V9.dedo(g, [[ti - 0.4, [260, 1440]], [ti, [270, 1420]], [ti + 0.5, [470, 1410]], [ti + 0.95, [900, 1410]]], { toca: ti, tf: ti + 1.05 })
  })

  pieza('r-plano-ultima-conexion', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'El estado del chat sigue a la voz: habla y escribe, hace una pausa, y queda la hora en que se calló', escribe: 'Sofía está escribiendo…', linea: 'Sofía, en línea', ultima: 'Sofía, últ. vez', hora: '22:14',
  }, (g, t, p, D) => {
    const q = V9.tema(g), habla = [[0.45, 1.9], [2.6, 3.9]], tf = D - 0.45, z = 72, E = [[0, p.escribe], [1.9, p.linea], [2.6, p.escribe], [3.9, p.linea], [4.6, p.ultima]], an = s => V9.mide(s, { s: zz(s), w: 500, f: 'i', ls: -0.034 }), zz = s => entra(s, 840, z, 500), w = V9.valor(t, E.map(([a, s]) => [a, an(s)]), 0.22, 'sua') + 120
    V9.pon(g, caja(540 - w / 2, 165, w, 140), { t0: 0.2, tf }, () => { g.rect(540 - w / 2, 165, w, 140, 70, q.sup); const [s] = V9.ahora(t, E); g.recorta(c => c.roundRect(560 - w / 2, 165, w - 40, 140, 50), () => tx(g, s, 540, 235, zz(s), s === p.escribe ? q.ac : '#ffffff', { a: 'c', w: 500 })) }, 'foco')
    for (const [a, b] of habla) V9.puntos(g, 1020, 1190, { yo: true, s: 120, t0: a, tf: b, entra: 'nace', sale: 'repliega' })
    V9.pon(g, caja(60, 1100, 960, 400), { t0: 4.75, tf }, () => { const c = g.c; c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 40 * g.k; V9.hora(g, p.hora, 540, 1300, { s: 370 }); c.restore() }, 'foco')
  })

  pieza('r-plano-lista-difusion', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'Un mensaje sale para muchas caras a la vez, todas lo reciben igual y ninguna se siente nombrada', a: 'lista de difusión', b: 'hola a todos', c: 'y a *nadie',
  }, (g, t, p, D) => {
    const N = ['Caro', 'Nico', 'Vera', 'Tomás', 'Flor', 'Bruno', 'Mili', 'Luca', 'Sol', 'Dante', 'Romi', 'Iván'], q = V9.tema(g), tf = D - 0.45, tg = 3.5, s = 92, tr = 1.3
    N.forEach((n, i) => { const der = i % 2, f = floor(i / 2), x = der ? 986 : 94, y = 976 - f * 138, t0 = 0.5 + i * 0.045, llega = tr + 0.12 + f * 0.09, k = pr(t, llega - 0.02 - f * 0.05, 0.3 + f * 0.05, 'inout')
      V9.pon(g, caja(x - 58, y - 58, 116, 116), { t0, tf: tf - 0.02 * f }, () => { g.circ(x, y, 62, 'rgba(20,22,24,0.55)'); if (t < tg + f * 0.05 + der * 0.025) V9.cara(g, n, x, y, 56); else V9.cara(g, '', x, y, 56, { tipo: 'gris' }) }, 'pega')
      // la misma burbujita para todos: sale de abajo y sube por el costado hasta su cara
      if (k > 0) V9.pon(g, caja(x - 40, y, 80, 60), { tf: tf - 0.02 * f }, () => { const yy = mix(1130, y + 44, k), X = x + (der ? -30 : 30); g.rect(X - 41, yy - 25, 82, 50, 22, '#0b1512'); g.rect(X - 37, yy - 21, 74, 42, 19, '#2f9a5f'); g.rect(X - 22, yy - 4, 44, 8, 4, '#e0fbd4') }) })
    const dos = t >= tg + 0.35, b = V9.wa(g, dos ? ' | | ' : ' | ', 60, 1500, { v: 'b', s, ancho: 960, an: 960, yo: false, t0: 0.2, tf, entra: 'foco', c: q.mia, cola: false })
    V9.pon(g, b, { t0: 0.2, tf }, () => { const y = b.y0 + 88; V9.icono(g, 'm3 11 18-5v12L3 14v-3zM11.600 16.800a3 3 0 1 1-5.800-1.600', 150, y, 68, q.hrm, { lw: 2 }); tx(g, p.a, 200, y, entra(p.a, 760, 58), q.hrm); tx(g, p.b, 118, b.y0 + 206, entra(p.b, 840, 128, 600), '#ffffff', { w: 600 }); if (dos) V9.titular(g, p.c, 118, b.y0 + 334, { a: 'i', s: entra(p.c, 840, 128, 600), w: 600, sel: tg + 0.95 }) }, 'foco')
  })

  pieza('r-plano-enlace-previa', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6, que: 'Un enlace pegado tarda en armar su tarjeta: gris, gris, y el título que aparece es el tema', a: 'cargando|vista previa', b: 'por qué se te|van los setters', enlace: 'https://',
  }, (g, t, p, D) => {
    const tc = 2.3, q = V9.tema(g), k = pr(t, tc, 0.45, 'sua')
    panel(g, 60, 1095, 960, 405, { t0: 0.2, tf: D - 0.45 }, () => {
      g.rect(60, 1095, 960, 405, 0, '#1a4835'); g.rect(84, 1119, 912, 276, 34, '#143626')
      g.recorta(c => c.roundRect(84, 1119, 276, 276, [34, 0, 0, 34]), () => { g.rect(84, 1119, 276, 276, 0, '#2a4a3c'); if (k > 0) { V9.foto(g, 'escritorio', 84, 1119 + 276 * (1 - k), 276, 276 * k, { luz: 1, fy: 0.42 }); g.en(222, 1257, { s: pr(t, tc + 0.35, 0.2, 'back') }, () => { g.circ(0, 0, 54, 'rgba(0,0,0,0.55)'); V9.icono(g, 'play', 4, 0, 60, '#ffffff', { lleno: true, lw: 1 }) }) } })
      if (t < tc) { for (let i = 0; i < 8; i++) { const a = PI / 4 * i, f = ((i / 8 - t * 1.1) % 1 + 1) % 1; g.linea([[222 + 30 * cos(a), 1257 + 30 * sin(a)], [222 + 52 * cos(a), 1257 + 52 * sin(a)]], V9.alfa('#ffffff', 0.2 + 0.7 * f), 9) } V9.titular(g, p.a, 402, 1257, { a: 'i', s: entra(p.a, 560, 76), w: 400, c: q.hrm, lh: 1.2 }) }
      else V9.titular(g, p.b, 402, 1257, { a: 'i', s: entra(p.b, 570, 96, 600), w: 600, lh: 1.14, tt: [tc + 0.05, tc + 0.4], sel: tc + 1.1 })
      // el enlace no hace falta leerlo entero
      const kl = pr(t, 0.5, 0.35, 'sua'), w = V9.mide(p.enlace, { s: 62, f: 'i', w: 400, ls: -0.02 }); g.recorta(c => c.rect(100, 1396, 900 * kl, 110), () => { tx(g, p.enlace, 108, 1446, 62, q.tick); g.rect(118 + w, 1436, 500, 26, 13, V9.alfa('#63bfe8', 0.4)) })
    })
  })

  // el menú negro que sale al seleccionar, con su punta
  const menu = (g, s, x, y, t0, tq) => { const t = g.t, z = 66, w = V9.mide(s, { s: z, w: 500, f: 'i', ls: -0.02 }) + 92, k = pr(t, t0, 0.16), v = pr(t, tq + 0.16, 0.14); if (k <= 0 || v >= 1) return; g.en(x, y, { s: mix(0.8, 1, k), o: k * (1 - v) }, () => { g.rect(-w / 2, -54, w, 108, 34, t >= tq ? '#4b4f54' : '#0d0e0f', 'rgba(255,255,255,0.22)', 3); g.poli([[-22, 53], [22, 53], [0, 76]], t >= tq ? '#4b4f54' : '#0d0e0f'); tx(g, s, 0, 0, z, '#ffffff', { a: 'c', w: 500 }) }) }

  pieza('r-plano-copiado', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'Selecciona lo que está diciendo, toca copiar, y al pegarlo ya es una pregunta', a: 'es culpa del lead', copiar: 'copiar', pegar: 'pegar', b: '¿y si no fuera el lead?',
  }, (g, t, p, D) => {
    const tc = 2.0, tp = 3.75, tf = D - 0.45, q = V9.tema(g), sube = pr(t, tc + 0.35, 0.4, 'inout'), y = mix(1290, 1148, sube), zb = entra(p.b, 830, 92, 500), todo = p.a.replace(/(^|\s)(?=\S)/g, '$1*'), ya = t >= tp + 0.18
    const c = g.c; c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 34 * g.k; c.globalAlpha *= 1 - 0.55 * pr(t, tp + 0.2, 0.3, 'lin'); V9.titular(g, t < tc + 0.3 ? todo : p.a, 540, y, { s: entra(p.a, 900, 128, 600), w: 600, t0: 0.2, tf, modo: 'foco', sel: 0.95 }); c.restore()
    menu(g, p.copiar, 540, 1150, 1.45, tc)
    V9.pon(g, caja(60, 1352, 960, 150), { t0: tc + 0.55, tf }, () => {
      g.rect(60, 1352, 960, 150, 75, q.sup); const w = ya ? V9.mide(p.b, { s: zb, w: 500, f: 'i', ls: zb >= 70 ? -0.034 : -0.02 }) : 0, u = t - tp - 0.18, bri = ya ? 1 - pr(u, 0.05, 0.4, 'lin') : 0
      if (bri > 0) g.rect(104, 1427 - zb * 0.6, w + 24, zb * 1.2, 8, V9.alfa('#3d8bff', 0.55 * bri)); if (ya) tx(g, p.b, 116, 1427, zb, '#ffffff', { w: 500 }); if ((t + 0.1) % 1 > 0.42 || (ya && u < 0.5)) g.rect(122 + w, 1427 - 50, 8, 100, 4, q.cur)
    }, 'foco')
    menu(g, p.pegar, 232, 1274, 3.1, tp)
    V9.dedo(g, [[1.65, [760, 1260]], [tc, [560, 1168]], [2.9, [420, 1440]], [tp, [262, 1284]]], { toca: [tc, tp], tf: tp + 0.25 })
  })

  pieza('r-plano-invitacion', 'plano', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'Invitación a otro grupo de setters: el dedo va a tocar, el renglón recuerda en cuáles ya está, y el dedo se vuelve', a: 'te invitaron a', nombre: 'Setters 3', b: 'ya estás en el 1 y el 2', boton: 'unirse al grupo',
  }, (g, t, p, D) => {
    const cerca = pr(t, 1.45, 0.45, 'sua') * (1 - pr(t, 3.15, 0.35, 'sua')), off = pr(t, 3.75, 0.35, 'sua'), dice = 2.5
    panel(g, 60, 1095, 960, 405, { t0: 0.2, tf: D - 0.45, radio: 60 }, (b, q) => {
      // el nombre sube y se achica para hacerle lugar a lo que ya sabía
      const k = pr(t, dice, 0.3, 'sua'), zn = entra(p.nombre, 650, 112, 600); V9.cara(g, '', 196, 1208, 86, { tipo: 'grupo' }); g.recorta(c => c.rect(300, 1112, 700, 190), () => { tx(g, p.a, 316, 1162 - 90 * k, 66, q.gr); tx(g, p.nombre, 314, mix(1250, 1162, k), mix(zn, 80, k), '#ffffff', { w: 600 }); tx(g, p.b, 314, 1254 + 90 * (1 - k), entra(p.b, 670, 80), '#ffffff', { o: k }) })
      g.en(540, 1405, { s: 1 + 0.025 * cerca }, () => { g.rect(-440, -65, 880, 130, 65, V9.col('#5bbb6c', '#3a3d40', off)); tx(g, p.boton, 0, 0, entra(p.boton, 780, 80, 600), V9.col('#07140b', '#8e9296', off), { a: 'c', w: 600 }) })
    })
    // llega casi a tocar, tiembla en el aire y se retira
    const h = [[1.25, [930, 1660]], [1.85, [700, 1452]], [2.15, [682, 1440]], [2.45, [706, 1456]], [2.75, [676, 1436]], [3.05, [690, 1448]], [3.6, [960, 1680]]]
    V9.dedo(g, h, { r: 62, tf: 3.6 })
  })
}
