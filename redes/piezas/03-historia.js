// Familia 03: mirar, publicar y responder historias, y todo lo que se pierde cuando vencen. Conversaciones inventadas.
{ const { pieza, pr, mix, cl, alfa, col, TAU, caja } = V9, { sin, cos, min, max, floor, ceil, abs, PI } = Math
  V9.familia('historia', 'La historia', 'Mirar, publicar y responder historias, con todo lo que se pierde cuando vencen')

  // ── lo que comparten las piezas de este archivo ──
  const VID = 'rgba(37,38,40,0.86)', AZ = '#4a5dfc', VERDE = '#1cb14a'
  const ENLACE = 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'
  const OJO = 'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6'
  const est = (z, w = 600, m) => ({ s: z, w, f: 'i', ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, ...m })
  const tx = (g, s, x, y, z, w, c, a = 'c', o = 1) => g.txt(s, x, y, est(z, w, { c, a, o }))
  // cuerpo de letra para que el renglón más ancho entre en `an`
  const cabe = (s, z, an, w = 600) => z * min(1, an / max(...s.split('|').map(l => V9.mide(l, est(z, w)))))
  // toque: se hunde y vuelve, sin rebote largo
  const hunde = (t, t0) => t < t0 ? 1 : V9.tabla(t - t0, [[0, 1], [0.07, 0.92], [0.2, 1.025], [0.32, 1]])
  // la historia casi a pantalla completa
  const win = (g, o, fn) => V9.historia(g, 540, 960, { w: 960, h: 1660, luz: 0.86, ...o }, fn)
  // texto de historia: una caja por renglón, como lo pone la app. (x, y) = centro
  const cap = (g, s, x, y, o = {}) => {
    const z = cabe(s, o.s || 120, (o.an ?? 860) - 40, 700), L = s.split('|'), lh = z * 1.36, W = L.map(l => V9.mide(l, est(z, 700)) + z * 0.62), w = max(...W), h = lh * L.length, b = caja(x - w / 2, y - h / 2, w, h, { s: z })
    V9.pon(g, b, o, () => {
      L.forEach((l, i) => g.rect(x - W[i] / 2, b.y0 + i * lh - 1, W[i], lh + 2, z * 0.24, o.f || '#ffffff'))
      L.forEach((l, i) => tx(g, l, x, b.y0 + (i + 0.5) * lh, z, 700, o.c || '#0b1014'))
    }, 'pega')
    return b
  }

  // El pie de la historia, solo, en el pecho: se escribe, se enciende el avión y la respuesta se va para arriba por el costado.
  pieza('r-histo-pie', 'historia', {
    sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'El pie de una historia en el pecho: se escribe la respuesta y sale para arriba por el costado',
    guia: 'Enviar mensaje', a: 'y esto cuánto dura?', rotulo: 'respondió a tu historia',
  }, (g, t, p) => {
    const te = 0.9, k = V9.tecleo([p.a], t - te, { vel: 1.45 }), en = te + k.fin + 0.45, s = t < en + 0.16 ? k.s : '', y = 1424, z = 64, sale = en + 1.75
    V9.pon(g, caja(65, y - 70, 950, 140), { t0: 0.15, tf: 5.75 }, () => {
      g.rect(65, y - 68, 676, 136, 68, VID, 'rgba(255,255,255,0.5)', 3)
      const a = V9.mide(s, est(z, 400)), d = max(0, a - 570)
      g.recorta(c => c.rect(105, y - 66, 596, 132), () => {
        tx(g, s || p.guia, 115 - d, y, z, 400, s ? '#ffffff' : '#c9cbcd', 'i')
        if (t > te - 0.4 && s === k.s && (k.u < 0.5 || t < te)) g.rect(115 - d + (s ? a : -4) + 3, y - 38, 6, 76, 3, '#6aa8ff')
      })
      const on = pr(t, te + 0.05, 0.16) * (1 - pr(t, en + 0.2, 0.2))
      g.circ(812, y, 62, VID); V9.icono(g, 'corazon', 812, y + 2, 72, '#ffffff')
      g.en(950, y, { s: hunde(t, en) }, () => { g.circ(0, 0, 65, VID); g.circ(0, 0, 65, alfa(AZ, on)); V9.icono(g, 'avion', -3, 3, 68, '#ffffff') })
    })
    if (t < en + 0.12) return
    // sale achicándose contra el borde derecho para no taparle la cara
    const q = pr(t, sale, 0.55, 'in2'), f = pr(t, sale, 0.34, 'inout'), nace = pr(t, en + 0.12, 0.34, 'out5')
    if (q < 1) g.en(1015, 1318 + 90 * (1 - nace) - 1500 * q, { s: mix(1, 0.2, f), o: pr(t, en + 0.12, 0.1) }, () => {
      const b = V9.dm(g, p.a, 0, 0, { yo: true, s: 74, an: 930, v: 'b' }), w = V9.mide(p.rotulo, est(50, 500)) + 60
      V9.pon(g, caja(-w, b.y0 - 104, w, 88), { t0: en + 0.42, entra: 'foco' }, () => { g.rect(-w, b.y0 - 104, w, 88, 44, VID); tx(g, p.rotulo, -w / 2, b.y0 - 60, 50, 500, '#e7e9ec') })
    })
  })

  // Tres caras con historia sin ver: se abre una, gira el aro, queda gris. La última espera encendida.
  pieza('r-histo-aro', 'historia', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'Tres caras con el aro prendido; al nombrarlas se van apagando y la última queda encendida', nombres: ['Caro', 'Nico', 'Inés'],
  }, (g, t, p) => {
    const tt = [1.1, 2.6, 4.1], R = 122, y = 1250
    p.nombres.slice(0, 3).forEach((n, i) => {
      const x = 222 + 318 * i, ul = i === 2, u = t - tt[i], visto = !ul && u > 0.75, foco = pr(t, tt[i], 0.22) * (ul ? 1 : 1 - pr(t, tt[i] + 1.15, 0.3, 'sua')), z = cabe(n, 60, 250), w = V9.mide(n, est(z)) + 62
      V9.pon(g, caja(x - 160, y - 160, 320, 420), { t0: 0.15 + i * 0.13, tf: 5.55 }, () => {
        g.en(x, y, { s: 0.94 + 0.12 * foco }, () => {
          g.circ(0, 0, R + 30, 'rgba(20,21,23,0.9)'); g.en(0, 0, { o: visto ? 0.62 : 1 }, () => V9.cara(g, n, 0, 0, R))
          // cargando: el aro se corta en tramos y gira hasta que abre
          if (!ul && u > 0 && !visto) g.en(0, 0, { r: TAU * 0.9 * pr(t, tt[i], 0.75, 'inout') }, () => V9.aro(g, 0, 0, R + 16, { n: 14 }))
          else V9.aro(g, 0, 0, R + 16, visto ? { modo: 'visto' } : { t0: 0.3 + i * 0.13 })
        })
        g.rect(x - w / 2, y + 170, w, 88, 44, VID); tx(g, n, x, y + 214, z, 600, visto ? '#a5a8ac' : '#ffffff')
      })
    })
  })

  // La pegatina de cuenta atrás. Al llegar a cero no hay papelitos: cambia el título.
  pieza('r-histo-cuenta-atras', 'historia', {
    sobre: true, pal: 'vidrio-dm', hold: 6.4, que: 'La cuenta atrás llega a cero en el pecho y cambia el título', a: 'termina la ventana|para contestar', b: 'terminó', partes: ['horas', 'min', 'seg'],
  }, (g, t, p) => {
    const cero = 4.05, n = q => max(0, ceil(cero - q - 1e-6)), fin = t >= cero, Y = 1090
    V9.pon(g, caja(80, Y, 920, 410), { t0: 0.2, tf: 5.9 }, () => {
      g.rect(80, Y, 920, 410, 58, VID)
      if (fin) tx(g, p.b, 540, Y + 98, cabe(p.b, 132, 840, 700), 700, '#ffffff')
      else { const z = cabe(p.a, 66, 820, 700); p.a.split('|').forEach((l, i, L) => tx(g, l, 540, Y + 98 + (i - (L.length - 1) / 2) * z * 1.16, z, 700, '#ffffff')) }
      const N = String(n(t)).padStart(6, '0'), A = String(n(t - 0.2)).padStart(6, '0'), kk = 1 - (((cero - t) % 1) + 1) % 1, k = fin ? pr(t, cero, 0.2) : pr(kk, 0, 0.2)
      g.en(0, 0, { o: fin ? mix(0.36, 1, 1 - pr(t, cero, 0.25)) : 1 }, () => [...N].forEach((d, i) => {
        const x = 176 + i * 112 + floor(i / 2) * 42, y = Y + 262
        g.rect(x - 0, y - 72, 102, 144, 24, 'rgba(255,255,255,0.14)')
        g.recorta(c => c.rect(x, y - 72, 102, 144), () => { if (A[i] !== d && k < 1) { tx(g, A[i], x + 51, y - 144 * k, 112, 600, '#ffffff'); tx(g, d, x + 51, y + 144 * (1 - k), 112, 600, '#ffffff') } else tx(g, d, x + 51, y, 112, 600, '#ffffff') })
        if (i % 2) tx(g, p.partes[(i - 1) / 2], x - 5, Y + 368, 46, 500, '#b9babd')
      }))
    })
  })

  // La mención se toca y cambia de estilo, como en la app; al segundo toque ya no dice quién sino qué quiere.
  pieza('r-histo-mencion', 'historia', {
    sobre: true, pal: 'vidrio-dm', hold: 5.4, que: 'La mención cambia de estilo con cada toque hasta decir lo que el lead quiere', a: 'Caro te mencionó', b: 'quiere info',
  }, (g, t, p) => {
    const tt = [1.55, 2.6], e = t < tt[0] ? 0 : t < tt[1] ? 1 : 2, y = 1392
    V9.pon(g, caja(65, 1090, 950, 400), { t0: 0, entra: 'corte', tf: 5 }, () => g.en(540, y, { s: hunde(t, tt[0]) * hunde(t, tt[1]) }, () => {
      const s = e < 2 ? p.a : p.b, z = e < 2 ? 112 : 168, w = min(900, V9.mide(s, est(z)) + z * 1.1)
      // al cambiar de texto queda apoyada en el mismo borde izquierdo
      V9.pegatina(g, 'mencion', s, -450 + w / 2, 0, { s: z, an: 900, t0: 0.2, estilo: e ? 2 : 0, c: e < 2 ? '#43474d' : '#3b53ff' })
    }))
    V9.dedo(g, [[1.3, [600, 1345]]], { toca: tt, tf: 2.95 })
  })

  // La pegatina de música con la letra: las palabras se encienden de a una y la letra es el mensaje de un lead.
  pieza('r-histo-letra', 'historia', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'La letra que pasa en la pegatina de música es lo que un lead quería', nombre: 'Caro', a: 'yo solo quería|que me pasaras|el horario',
  }, (g, t, p) => {
    const L = p.a.split('|'), z = cabe(p.a, 102, 670, 700), lh = min(108, z * 1.1), Y = 1295 - L.length * lh / 2, y0 = 1095, tt = [0.75, 1.05, 1.4, 2.15, 2.4, 2.65, 3.55, 3.85], fin = 4.6
    V9.pon(g, caja(65, y0, 950, 400), { t0: 0.15, tf: 5.55 }, () => {
      g.rect(65, y0, 950, 400, 58, VID)
      // a la derecha la tapa del tema, que es su foto, y el sonido: cuatro barras que se aplastan cuando termina la letra
      g.recorta(c => c.roundRect(828, y0 + 46, 146, 146, 30), () => V9.cara(g, p.nombre, 901, y0 + 119, 106)); tx(g, p.nombre, 901, y0 + 234, 50, 600, '#ffffff')
      const viva = 1 - pr(t, fin, 0.3); for (let i = 0; i < 4; i++) { const h = 14 + viva * 66 * abs(sin(t * (5.2 + i * 1.7) + i * 1.3)); g.rect(846 + i * 30, y0 + 354 - h, 18, h, 6, '#ffffff') }
      let n = 0; L.forEach((l, i) => { let x = 112; for (const q of l.split(' ')) { const w = V9.mide(q, est(z, 700)), y = Y + (i + 0.5) * lh, k = pr(t, tt[n] ?? 3.85 + (n - 7) * 0.3, n === 7 ? 0.6 : 0.26, 'lin'); tx(g, q, x, y, z, 700, 'rgba(255,255,255,0.34)', 'i'); if (k > 0) g.recorta(c => c.rect(x - 6, y - z, (w + 12) * k, z * 2), () => tx(g, q, x, y, z, 700, '#ffffff', 'i')); x += w + z * 0.24; n++ } })
    })
  })

  // Toca, toca, toca: pasa de largo la única que importaba y vuelve con el borde izquierdo.
  pieza('r-histo-toca-toca', 'historia', {
    pal: 'negro', hold: 6.6, que: 'El dedo pasa historias cada vez más rápido, se pasa de la importante y vuelve', textos: ['una', 'otra', 'otra', 'otra', 'nadie|le contestó', 'pará, volvé'], lead: 'hola, sigue abierto?',
  }, (g, t, p) => {
    const tt = [0, 1.05, 1.7, 2.12, 2.42, 2.62], vuelve = 3.9, atras = t >= vuelve, i = atras ? 4 : tt.filter(q => t >= q).length - 1, F = ['cafe', 'calle', 'gimnasio', 'cocina', 'cuarto', 'atardecer'], C = [[540, 700], [500, 1130], [580, 620], [540, 960], [540, 700], [540, 800]]
    win(g, { fondo: F[i], nombre: 'Leo', hace: '8 h', n: 6, i, t0: atras ? vuelve : tt[i], va: 5 }, () => {
      cap(g, p.textos[i], ...C[i], { s: i === 4 ? 150 : 176, an: 860 })
      if (i === 4) V9.dm(g, p.lead, 110, 1010, { s: 80, cara: 'Inés', an: 830 })
    })
    V9.dedo(g, [[0.75, [930, 1330]], [3.75, [150, 1330]]], { toca: [...tt.slice(1), vuelve], tf: 4.4 })
  })

  // Quién la vio: cambian las historias y los demás; la primera es siempre la misma y nadie le escribió.
  pieza('r-histo-vieron', 'historia', {
    pal: 'negro', hold: 6.4, que: 'La lista de quién la vio: Rocío, primera, en las cinco historias', nombre: 'Rocío', a: 'la vio Rocío', b: 'la vio Rocío otra vez', otros: ['Nico', 'Sol', 'Tomás', 'Mili', 'Bruno', 'Flor', 'Dani', 'Vale', 'Ema', 'Noe'],
  }, (g, t, p) => {
    const tt = [1.9, 2.75, 3.4, 3.9], pos = V9.valor(t, [[0, 0], ...tt.map((q, i) => [q, i + 1])], 0.36, 'sua'), i = tt.filter(q => t >= q + 0.18).length, k = pr(t, 0.45, 0.55, 'inout'), F = ['cafe', 'gimnasio', 'escritorio', 'calle', 'atardecer']
    F.forEach((f, j) => { const d = j - pos, e = 1 - 0.24 * cl(abs(d)), w = mix(960, 330, k) * e, h = mix(1660, 560, k) * e, x = 540 + d * mix(1100, 326, k); if (abs(x - 540) < 900) { V9.foto(g, f, x - w / 2, mix(960, 555, k) - h / 2, w, h, { r: mix(54, 30, k), luz: 1 - 0.5 * cl(abs(d)) }) } })
    const Y = mix(1960, 880, pr(t, 0.45, 0.55, 'inout')); g.rect(0, Y, 1080, 1100, [60, 60, 0, 0], '#ffffff')
    const s = i ? p.b : p.a, z = cabe(p.b, 82, 800, 700); g.ico(OJO, 118, Y + 124, 92, '#0b1014', 1.9); tx(g, s, 186, Y + 122, z, 700, '#0b1014', 'i')
    g.rect(65, Y + 214, 950, 3, 0, '#e4e6e8')
    const sola = pr(t, 4.75, 0.4, 'sua')
    ;[p.nombre, p.otros[i * 2], p.otros[i * 2 + 1]].forEach((n, j) => { const y = Y + 322 + j * 188; g.en(540, y, { s: j ? 1 : hunde(t, i ? tt[i - 1] + 0.18 : 99), o: j ? 1 - 0.86 * sola : 1 }, () => { V9.cara(g, n, -400, 0, 76); tx(g, n, -290, 0, 78, j ? 400 : 700, '#0b1014', 'i'); V9.icono(g, 'avion', 420, 0, 70, j ? '#9aa0a5' : '#0b1014') }) })
  })

  // La misma foto dos veces. Con el aro de todos dice una cosa; con el verde, la verdad.
  pieza('r-histo-verde', 'historia', {
    pal: 'negro', hold: 6, que: 'La misma foto para todos y para mejores amigos, con textos distintos', nombre: 'Leo', a: 'equipo a full 💪', b: 'contesté todo yo', amigos: 'mejores amigos',
  }, (g, t, p) => {
    const te = 2.5, k = V9.empuja(t, te, 0.55), una = (x, verde) => {
      if (x < -500 || x > 1580) return
      V9.historia(g, x, 960, { w: 960, h: 1660, fondo: 'escritorio', luz: 1, n: 2, i: +verde, t0: verde ? te : 0, va: verde ? 5 : te, r: (x - 540) * 0.00006 }, b => {
        const cy = b.y0 + 168, cx = b.x0 + 128; V9.cara(g, p.nombre, cx, cy, 72)
        if (verde) { const kk = pr(t, te + 0.3, 0.4, 'sua'); g.c.beginPath(); g.c.arc(cx, cy, 86, PI * 0.75, PI * 0.75 + TAU * kk); g.c.strokeStyle = VERDE; g.c.lineWidth = 11; g.c.lineCap = 'round'; g.c.stroke() } else V9.aro(g, cx, cy, 86)
        tx(g, p.nombre, cx + 112, cy, 66, 600, '#ffffff', 'i')
        if (verde) { const w = V9.mide(p.amigos, est(50)) + 128, X = b.x1 - 44 - w; V9.pon(g, caja(X, cy - 48, w, 96), { t0: te + 0.55, entra: 'pega' }, () => { g.rect(X, cy - 48, w, 96, 48, VERDE); V9.icono(g, 'destacar', X + 56, cy, 54, '#ffffff', { lleno: true }); tx(g, p.amigos, X + 96, cy, 50, 600, '#ffffff', 'i') }) }
        cap(g, verde ? p.b : p.a, b.x, 1240, { s: 130, an: 860, t0: verde ? te + 0.95 : 0.35 })
      })
    }
    una(540 - 1090 * k, false); if (t >= te) una(540 + 1090 * (1 - k), true)
    V9.dedo(g, [[2.2, [890, 1000]], [te + 0.42, [250, 1000]]], { toca: 2.35, tf: te + 0.42 })
  })

  // Tres toques para una llamada: la pegatina, el globito que pide confirmar, y otra vez.
  pieza('r-histo-enlace', 'historia', {
    pal: 'negro', hold: 6.8, que: 'La pegatina de enlace pide confirmar y abre recién al tercer toque', a: 'agendá tu llamada', globo: 'ver enlace', titulo: 'elegí un horario', horas: ['jueves 17:00', 'jueves 18:30', 'viernes 10:00'],
  }, (g, t, p) => {
    const tt = [1.1, 2.5, 3.9], y = 1390
    win(g, { fondo: 'persona', quien: 'Leo', nombre: 'Leo', hace: '2 h', n: 3, i: 2, va: 12 }, () => {
      const z = cabe(p.a, 92, 690), w = V9.mide(p.a, est(z)) + z * 2.3
      g.en(540, y, { s: hunde(t, tt[0]), r: -0.035 }, () => { g.rect(-w / 2, -z * 0.98, w, z * 1.96, z * 0.46, '#ffffff'); g.ico(ENLACE, -w / 2 + z * 1.02, 0, z * 1.04, AZ, 2.3); tx(g, p.a, -w / 2 + z * 1.72, 0, z, 600, '#0b1014', 'i') })
      // el globito: aguanta un toque sin hacer nada
      const u = t - tt[1], zg = 76, wg = V9.mide(p.globo, est(zg)) + 190, dx = u > 0 && u < 0.4 ? 13 * sin(u * 34) * (1 - u / 0.4) : 0
      if (t > tt[0] + 0.12) g.en(540 + dx, y - 128, { s: mix(0.5, 1, pr(t, tt[0] + 0.12, 0.24, 'out5')) * hunde(t, tt[1]) * hunde(t, tt[2]), o: pr(t, tt[0] + 0.12, 0.1) }, () => { g.poli([[-34, -26], [34, -26], [0, 14]], '#1c2023'); g.rect(-wg / 2, -190, wg, 168, 46, '#1c2023'); tx(g, p.globo, -wg / 2 + 62, -106, zg, 600, '#ffffff', 'i'); V9.icono(g, 'sigue', wg / 2 - 64, -106, 70, '#98a1a6') })
    })
    const S = 1920 - 1270 * pr(t, tt[2] + 0.25, 0.45, 'out5')
    if (S < 1918) {
      g.rect(0, S, 1080, 1600, [60, 60, 0, 0], '#ffffff'); g.rect(490, S + 28, 100, 10, 5, '#d5d9dc')
      const z = cabe(p.titulo, 112, 930, 700); tx(g, p.titulo, 75, S + 170, z, 700, '#0b1014', 'i')
      p.horas.forEach((h, i) => { const Y = S + 300 + i * 230; g.rect(75, Y, 930, 194, 44, '#eff0f3'); V9.icono(g, 'reloj', 164, Y + 97, 76, AZ); tx(g, h, 236, Y + 97, 82, 500, '#0b1014', 'i') })
    }
    V9.dedo(g, [[0.85, [590, y + 20]], [2.25, [560, y - 230]], [3.8, [600, y - 225]]], { toca: tt, tf: 4.25 })
  })

  // «Día productivo», pero dos dedos agrandan el fondo y se lee el chat que quedó abierto.
  pieza('r-histo-que-ves', 'historia', {
    pal: 'negro', hold: 5.2, que: 'Zoom con dos dedos sobre la foto del escritorio: en la pantalla del fondo hay un lead esperando', a: 'día productivo', lead: 'te sigo esperando', hora: 'ayer',
  }, (g, t, p) => {
    const F = [742, 742], S = [250, 166], k = pr(t, 1.75, 1.05, 'sua'), z = 3.75 ** k, X = mix(F[0], 540, k), Y = mix(F[1], 900, k)
    g.recorta(c => c.roundRect(60, 130, 960, 1660, 54), () => g.en(X, Y, { s: z }, c => {
      c.translate(-F[0], -F[1])
      const sp = g.sprite('mesa', 960, 1660, c => { const q = (f, x, y, w, h, r = 0) => g.rect(x, y, w, h, r, f); c.filter = `blur(${(7 * g.k).toFixed(1)}px)`
        q('#c4c8c2', -40, -40, 1040, 1780); q('#e6e8e1', 60, -20, 360, 500); q('#f6f6ef', 84, 0, 148, 456); q('#f6f6ef', 248, 0, 148, 456)          // pared y ventana
        q('#8f7355', 520, 250, 400, 22); for (const [x, h, f] of [[548, 104, '#5a6480'], [584, 122, '#b5705a'], [622, 92, '#e2dccf'], [660, 116, '#4e5d52'], [700, 100, '#c7a98a']]) q(f, x, 250 - h, 32, h)
        q('#a9825c', -40, 790, 1040, 900); q('#bb9269', -40, 790, 1040, 26)                                                                                  // mesa
        q('#6d8065', 96, 690, 100, 112, 14); g.elip(146, 640, 92, 86, '#5f7a55'); g.elip(90, 676, 50, 44, '#6f8d62')
        q('#f2efe8', 110, 1090, 470, 380, 12); q('#d8d3c6', 344, 1090, 6, 380); q('#2b2f33', 610, 1130, 18, 300, 8)                                           // cuaderno y lapicera
        g.elip(770, 1200, 150, 150, '#e9e4da'); g.elip(770, 1192, 104, 104, '#ffffff'); g.elip(770, 1192, 88, 88, '#4a2d1c') })
      g.pega(sp, 60, 130)
      // la computadora del fondo, chiquita
      const [w, h] = S, x0 = F[0] - w / 2, y0 = F[1] - h / 2; g.poli([[x0 - 26, y0 + h + 34], [x0 + w + 26, y0 + h + 34], [x0 + w + 6, y0 + h + 6], [x0 - 6, y0 + h + 6]], '#9ea3a6'); g.rect(x0 - 9, y0 - 9, w + 18, h + 18, 12, '#1a1d20'); g.rect(x0, y0, w, h, 5, '#f3efe8')
      g.recorta(c => c.rect(x0, y0, w, h), () => { const e = 0.24, m = { app: 'wa', tema: 'claro' }; g.en(x0, y0, { s: e }, () => {
        const W = w / e; g.rect(0, 0, W, 150, 0, '#ffffff'); V9.cara(g, 'Caro', 92, 75, 52); g.rect(170, 58, 260, 34, 17, '#d5d9dc')
        V9.wa(g, '', W - 30, 190, { ...m, yo: true, s: 62, an: 520, mudo: [0.9], visto: false }); V9.wa(g, p.lead, 36, 370, { ...m, s: 88, an: W - 60, hora: p.hora }) }) })
      if (k < 0.96) cap(g, p.a, 540, 430, { s: 124, an: 860, t0: 0.3 })
    }))
    const o = 1 - pr(t, 1.7, 0.2); if (o > 0) g.en(0, 0, { o }, () => { for (let i = 0; i < 3; i++) g.rect(90 + i * 304, 158, 292, 8, 4, i ? 'rgba(255,255,255,0.4)' : '#ffffff'); V9.cara(g, 'Leo', 144, 250, 52); tx(g, 'Leo', 222, 250, 54, 600, '#0b1014', 'i') })
    const a = mix(70, 330, k); for (const d of [-1, 1]) V9.dedo(g, [[1.45, [X + d * a * 0.8, Y - d * a]]], { toca: 1.7, tf: 2.95 })
  })

  // paso de una persona a otra: dos caras de un cubo que gira. k 0 → 1
  const cubo = (g, k, A, B) => {
    if (k <= 0) return A(); if (k >= 1) return B()
    const cara = (x, a, fn, s) => { if (a > 0.004) g.recorta(c => c.rect(x, 0, 1080 * a, 1920), () => { g.en(x, 0, { sx: a }, fn); g.rect(x, 0, 1080 * a, 1920, 0, alfa('#000000', s)) }) }
    cara(0, 1 - k, A, 0.7 * k); cara(1080 * (1 - k), k, B, 0.7 * (1 - k))
  }

  // Se acaba el tiempo justo antes de la última palabra y ya estás viendo la historia de otra persona.
  pieza('r-histo-se-corta', 'historia', {
    pal: 'negro', hold: 6.6, que: 'La historia vence antes de la última palabra; hay que volver atrás para leerla', a: 'lo que más|te cuesta es…', b: 'seguir|escribiendo', otra: 'buen día', nombres: ['Leo', 'Vera'],
  }, (g, t, p) => {
    const T1 = 2.5, T2 = 4.05, k = pr(t, T1, 0.4, 'inout') - pr(t, T2, 0.4, 'inout'), vuelta = t >= T2, W = p.a.split('|').map(l => l.split(' '))
    cubo(g, k, () => win(g, { fondo: 'escritorio', luz: 0.5, nombre: p.nombres[0], hace: '5 h', n: 1, t0: vuelta ? T2 : 0, va: vuelta ? 6 : T1 }, () => {
      const z = cabe(p.a, 134, 820, 700); let n = 0
      W.forEach((L, j) => { let x = 130; for (const q of L) { if (vuelta || t >= 0.3 + n * 0.34) tx(g, q, x, 520 + j * z * 1.14, z, 700, '#ffffff', 'i'); x += V9.mide(q, est(z, 700)) + z * 0.24; n++ } })
      if (vuelta) cap(g, p.b, 540, 1090, { s: 156, an: 860, t0: T2 + 0.55 })
    }), () => win(g, { fondo: 'cafe', nombre: p.nombres[1], hace: '1 h', n: 1, t0: T1, va: 5 }, () => cap(g, p.otra, 540, 1290, { s: 130 })))
    V9.dedo(g, [[3.65, [150, 1250]]], { toca: 3.95, tf: 4.2 })
  })

  // Tapar un dato con el rotulador del teléfono: el trazo es medio transparente y se lee igual.
  pieza('r-histo-tapa', 'historia', {
    pal: 'negro', hold: 6, que: 'Tapan un dato con el rotulador, pero abajo se lee igual', a: 'todo bajo control', b: '14 chats|abiertos',
  }, (g, t, p) => {
    const t0 = 1.35, d = 1.7, Y = 1010, pts = g.memo('zig', () => V9.curva(Array.from({ length: 13 }, (_, i) => [i % 2 ? 870 + 26 * sin(i * 3) : 205 + 22 * sin(i * 2), Y - 176 + i * 29.5 + 9 * sin(i * 5)]), 12)), k = pr(t, t0, d, 'inout'), cerca = t >= 3.95
    V9.plano(g, cerca ? [[0, [540, Y - 40], 1.24]] : [[0, null]], () => win(g, { fondo: 'cuarto', luz: 1, nombre: 'Leo', hace: '1 h', n: 2, i: 0, va: 8 }, () => {
      cap(g, p.a, 540, 520, { s: 124, an: 760 })
      g.rect(130, Y - 230, 820, 460, 60, '#ffffff'); const z = cabe(p.b, 178, 720, 700); p.b.split('|').forEach((l, i, L) => tx(g, l, 540, Y + (i - (L.length - 1) / 2) * z * 1.08, z, 700, '#0b1014'))
      if (k > 0) { const q = V9.parcial(pts, 0, k); g.linea(q, 'rgba(0,0,0,0.56)', 84); g.fin = q[q.length - 1] }
    }))
    if (t < 3.3) V9.dedo(g, [[t0 - 0.35, k > 0 ? g.fin : pts[0]]], { toca: t < t0 + d ? min(t, t0) : t0 + d - 0.05, tf: t0 + d })
  })

  // Contestó a la historia; cuando por fin abren el chat, de la historia queda un cuadro gris.
  pieza('r-histo-ya-no', 'historia', {
    pal: 'negro-oscuro', hold: 6.8, que: 'La respuesta a una historia que ya venció: la miniatura queda gris', nombre: 'Caro', dia: 'ayer 21:40', rotulo: 'respondió a tu historia', a: 'quiero lo de tu historia!', aviso: 'historia no|disponible', b: 'qué historia?', foto: 'rutina|nueva',
  }, (g, t, p) => {
    const te = 2.6, ve = te + 0.6, x0 = 96, y0 = 560, w = 300, h = 470
    V9.cabecera(g, p.nombre, 236, { s: 78, fondo: false }); g.rect(0, 350, 1080, 3, 0, '#22262b')
    V9.sistema(g, p.dia, 540, 420, { s: 52 })
    V9.pon(g, caja(65, 480, 700, 560), { t0: 0.35, entra: 'seca' }, () => {
      tx(g, p.rotulo, 65, 505, 54, 400, '#98a1a6', 'i'); g.rect(65, y0, 9, h, 5, '#2d3337')
      g.en(x0 + w / 2, y0 + h / 2, { s: hunde(t, te) }, () => {
        if (t < ve) { V9.foto(g, 'gimnasio', -w / 2, -h / 2, w, h, { r: 40 }); cap(g, p.foto, 0, 40, { s: 62, an: 270 }); if (t > te + 0.08) { g.rect(-w / 2, -h / 2, w, h, 40, 'rgba(0,0,0,0.45)'); g.c.beginPath(); g.c.arc(0, 0, 52, t * 9, t * 9 + 4.4); g.c.strokeStyle = '#ffffff'; g.c.lineWidth = 9; g.c.lineCap = 'round'; g.c.stroke() } }
        else { g.rect(-w / 2, -h / 2, w, h, 40, '#23272c'); g.ico(OJO, 0, 0, 104, '#6f777d', 1.7); g.linea([[-44, -44], [44, 44]], '#23272c', 22); g.linea([[-44, -44], [44, 44]], '#6f777d', 8) }
      })
    })
    if (t >= ve) { const z = cabe(p.aviso, 104, 590); p.aviso.split('|').forEach((l, i, L) => tx(g, l, 436, y0 + h / 2 + (i - (L.length - 1) / 2) * z * 1.16, z, 600, '#c6cdd1', 'i')) }
    const b = V9.dm(g, p.a, 65, 1072, { s: 88, an: 760, t0: 0.6 })
    V9.dm(g, p.b, 1015, b.y1 + 34, { s: 88, yo: true, t0: 4.9 })
    V9.dedo(g, [[te - 0.4, [x0 + 190, y0 + 300]]], { toca: te, tf: ve })
  })

  // Las historias del día se guardan en círculos con nombre. El último nombre no es para mostrar.
  pieza('r-histo-destaca', 'historia', {
    pal: 'negro', hold: 6.6, que: 'Las historias se achican hasta ser destacadas: viajes, clientes, chats sin leer', nombres: ['viajes', 'clientes', 'chats sin leer'], sin: '23',
  }, (g, t, p) => {
    const tt = [0.95, 2.15, 3.35], F = ['atardecer', 'persona', 'cuarto'], glob = (x, y, s) => V9.globito(g, p.sin, x, y, { s, app: 'ig' })
    if (t >= 4.55) {
      const u = t - 4.55, R = 330, z = cabe(p.nombres[2], 150, 930, 600); g.en(540, 800, {}, () => { g.circ(0, 0, R + 26, null, '#5b6066', 7); V9.foto(g, F[2], -R, -R, 2 * R, 2 * R, { r: R, luz: 1 }) }); glob(790, 560, mix(170, 150, pr(u, 0, 0.16))); return void tx(g, p.nombres[2], 540, 1330, z, 600, '#ffffff')
    }
    // de atrás para adelante: la que viene ya está puesta cuando la de arriba se achica
    for (let i = 2; i >= 0; i--) {
      if (i && t < tt[i - 1]) continue
      const k = V9.tabla(t - tt[i], [[0, 0], [0.12, 0.06], [0.3, 0.62], [0.44, 0.93], [0.6, 1]]), cx = 215 + 325 * i, w = mix(880, 252, k), h = mix(1010, 252, k), x = mix(540, cx, k), y = mix(690, 1330, k), nace = i ? pr(t, tt[i - 1] + 0.12, 0.35) : 1
      g.en(x, y, { s: i ? mix(0.94, 1, nace) : 1, o: nace }, () => {
        if (k > 0.9) g.circ(0, 0, 126 + 15, null, alfa('#5b6066', (k - 0.9) * 10), 5)
        V9.foto(g, F[i], -w / 2, -h / 2, w, h, { r: mix(52, 126, k), quien: 'Vera', luz: 1 })
        if (k < 0.7) g.en(0, h * 0.26, { s: mix(1, 0.4, k), o: 1 - k / 0.7 }, () => cap(g, p.nombres[i], 0, 0, { s: 140, an: 800 }))
        if (i === 2) glob(w * 0.36, -h * 0.4, mix(110, 62, k))
      })
      if (k > 0.6) tx(g, p.nombres[i], cx, 1520, cabe(p.nombres[i], 60, 306, 500), 500, '#ffffff', 'c', (k - 0.6) / 0.4)
    }
  })

  // Una noche sobre la mesa: cada respuesta alumbra medio segundo. A la mañana siguen todas ahí, apagadas.
  pieza('r-histo-amanece', 'historia', {
    pal: 'noche-dm', hold: 7.3, que: 'Cada respuesta a la historia prende el teléfono un momento; a la mañana quedan en fila, sin abrir', a: 'subiste|una historia', b: 'contestaron|cinco', c: 'buen día', quienes: ['Caro', 'Nico', 'Inés', 'Tomás', 'Sol'],
  }, (g, t, p) => {
    const P = g.P, tt = [1.35, 2.15, 2.5, 3.5, 4.0], dia = t >= 5.75, j = tt.filter(q => t >= q).length - 1, u = j < 0 ? 9 : t - tt[j], dur = 0.52, L = u < dur ? V9.prende(u, 0) : max(0, 1 - (u - dur) / 0.12)
    if (dia) g.P = V9.PAL['amanecer-dm']
    V9.cuarto(g, { motivo: 'persiana', luz: dia ? 1 : 0.22, y: 1100 })
    const s = dia ? p.c : t >= 4.6 ? p.b : p.a; V9.titular(g, s, 540, dia ? 430 : 410, { s: dia ? 230 : 156 })
    const w = 410, h = 620, y = 964; if (!dia) V9.resplandor(g, caja(540 - w / 2, y - h / 2, w, h), L, { alcance: 640, fuerza: 0.42 })
    // cada respuesta sale de abajo del teléfono y se queda en la fila
    p.quienes.forEach((q, i) => {
      const k = pr(t, tt[i] + dur, 0.45, 'sua'), z = 158; if (k <= 0) return
      const x = mix(540, 540 + (i - 2) * 190, k), yy = mix(y, 1406, k); g.en(x, yy, { s: mix(0.6, 1, k), o: cl(k * 3) }, () => {
        g.rect(-z / 2, -z / 2, z, z, 36, dia ? '#8b9498' : '#2b3439'); g.en(0, 0, { o: dia ? 0.6 : 0.85 }, () => V9.cara(g, q, 0, 0, 56))
      })
    })
    V9.movil(g, 540, y, { w, h, prende: j < 0 ? 99 : tt[j], apaga: j < 0 || dia ? 0 : tt[j] + dur, pantalla: '#f7f7f8' }, b => {
      const q = p.quienes[max(0, j)]; V9.cara(g, q, b.x, b.y - 90, 104, { aro: 'visto' }); tx(g, q, b.x, b.y + 84, cabe(q, 72, 340), 600, '#0b1014'); V9.barras(g, b.x - 120, b.y + 150, 240, [1, 0.6], 28, '#c9ced3')
    })
    // apagado se tiene que ver que es un teléfono: un filo de luz en el borde y la pantalla un punto más clara que la noche
    if (!dia && L < 1) g.en(0, 0, { o: 1 - L }, () => { g.rect(540 - w / 2 + 16, y - h / 2 + 16, w - 32, h - 32, w * 0.115, '#141b1f'); g.rect(540 - w / 2, y - h / 2, w, h, w * 0.15, null, '#46535a', 5) })
    g.P = P
  })

  // Lo único que se mueve es la barra. Debajo, lo que el lead llegó a escribir antes de que terminara.
  pieza('r-histo-dos-velas', 'historia', {
    pal: 'noche-dm', hold: 6.6, que: 'La barra de la historia cruza el negro mientras el lead escribe; termina antes que él', a: '15 *segundos', b: 'tenés lugar esta semana?',
  }, (g, t, p) => {
    const T0 = 0.4, T1 = 5.05, k = cl((t - T0) / (T1 - T0)), fin = t >= T1, y = 880, z = 118, tk = V9.tecleo([p.b], min(t, T1) - 2.8, { vel: 1 })
    V9.cuarto(g, { motivo: 'liso' })
    if (!fin) {
      V9.titular(g, p.a, 72, 470, { a: 'i', s: 172, an: 940, sel: 0.7 })
      V9.resplandor(g, caja(65, y - 40, max(1, 950 * k), 80), 1, { alcance: 300, fuerza: 0.32 })
      g.rect(65, y - 42, 950, 84, 42, 'rgba(255,255,255,0.16)'); g.recorta(c => c.roundRect(65, y - 42, 950, 84, 42), () => g.rect(65, y - 42, 950 * k, 84, 0, '#ffffff'))
    }
    const R = V9.renglones(tk.s || ' ', 900, z, 400), Y = 1160; R.L.forEach((l, i) => tx(g, l.s, 72, Y + i * z * 1.2, z, 400, fin ? '#ffffff' : '#c3cace', 'i'))
    if (t > 2 && (fin || tk.u < 0.5 || t < 2.8)) { const l = R.L[R.n - 1]; g.rect(78 + (tk.s ? l.w : 0), Y + (R.n - 1) * z * 1.2 - z * 0.6, 8, z * 1.2, 4, '#3d8bff') }
  })

  // Del lado del lead: la barra corre arriba y el campo se va con la frase a medias.
  pieza('r-histo-pie-duda', 'historia', {
    pal: 'campo-dm-noche', hold: 5.9, que: 'Macro del campo: la historia termina y se lleva la frase a medio escribir', guia: 'Enviar mensaje', a: 'me re sirve, cómo emp', nombres: ['Leo', 'Vera'],
  }, (g, t, p) => {
    const te = 1.1, k = V9.tecleo([p.a], t - te, { vel: 1.05 }), T1 = te + k.fin + 0.14, z = 176, y = 1120
    const una = (i, s, q, on) => () => {
      V9.foto(g, i ? 'cocina' : 'persona', 0, 0, 1080, 1920, { quien: p.nombres[i], luz: i ? 0.5 : 0.42 })
      g.rect(65, 296, 950, 30, 15, 'rgba(255,255,255,0.3)'); g.recorta(c => c.roundRect(65, 296, 950, 30, 15), () => g.rect(65, 296, 950 * q, 30, 0, '#ffffff'))
      V9.cara(g, p.nombres[i], 160, 470, 95); tx(g, p.nombres[i], 290, 470, 108, 600, '#ffffff', 'i')
      // el campo se sale del cuadro por la derecha: estamos muy cerca
      g.rect(65, y - 190, 1300, 380, 190, 'rgba(8,10,13,0.55)', 'rgba(255,255,255,0.55)', 6)
      const a = V9.mide(s, est(z, 400)), d = max(0, 175 + a - 1036)
      g.recorta(c => c.roundRect(68, y - 187, 1300, 374, 187), () => { tx(g, s || p.guia, 175 - d, y, z, 400, s ? '#ffffff' : 'rgba(255,255,255,0.5)', 'i'); if (on) g.rect(175 - d + (s ? a + 4 : -14), y - z * 0.62, 12, z * 1.24, 6, '#3d8bff') })
    }
    cubo(g, pr(t, T1, 0.42, 'inout'), una(0, k.s, cl(t / T1), t > te - 0.5 && (k.u < 0.5 || t < te)), una(1, '', cl((t - T1) / 5), false))
  })

  // Montón de caras con el aro prendido. Se apagan todas a la vez, sin caerse, y cambia la pregunta.
  pieza('r-histo-monton-aros', 'historia', {
    pal: 'gris', hold: 6, que: 'Todas las caras que miraron la historia se apagan a la vez', a: 'todos miraron', b: '¿quién *contestó?',
  }, (g, t, p) => {
    const N = ['Caro', 'Nico', 'Inés', 'Tomás', 'Sol', 'Bruno', 'Mili', 'Dani', 'Flor', 'Ema', 'Vale', 'Juan', 'Noe', 'Pablo'], T = 3.2, off = t >= T
    V9.titular(g, off ? p.b : p.a, 540, 960, { s: 152, an: 920, sel: off ? T + 0.45 : undefined })
    V9.monton(g, { id: off ? 'no' : 'si', t0: 0.3, n: 92, dur: 2.2, prop: 1, alto: [190, 290], vari: 14, giro: 5, aire: 6, hueco: { x: 540, y: 960, w: 920, h: 190 }, dib: (g, i, w, h) => {
      const r = h * 0.37; g.circ(0, 0, h / 2, off ? '#d3d6da' : '#ffffff'); if (off) g.c.filter = 'grayscale(1) opacity(0.5)'; V9.cara(g, N[i], 0, 0, r); g.c.filter = 'none'; V9.aro(g, 0, 0, h * 0.44, { modo: off ? 'visto' : 'historia' })
    } })
  })

  // Las respuestas se encajan alrededor de la historia hasta empujarla fuera del cuadro.
  pieza('r-histo-respuestas-caen', 'historia', {
    pal: 'azul', hold: 6.4, que: 'Las respuestas rodean la historia como baldosas y la terminan sacando de cuadro', a: 'subiste|una *pregunta', lados: ['info', 'yo!', 'precio?', 'hola', 'cómo es?', 'dale', 'cuándo?', 'yo', 'sigue?', 'contame'], centro: ['me interesa', 'hay lugar?', 'cómo empiezo?', 'me sirve', 'pasame info', 'lo quiero'],
  }, (g, t, p) => {
    const H = 158, S = 176, W = 460, hs = S * 5 - 18, junta = pr(t, 0.95, 0.5, 'inout'), y0 = 960 - hs / 2
    // cuatro empujones desde abajo, cada vez más seguidos
    const PU = [3.05, 3.75, 4.25, 4.6, 4.85], sube = PU.reduce((a, q) => a + V9.empuja(t, q, 0.4), 0) * S * 1.62
    const tile = (s, x, y, w, t0, sem, dx) => { const k = pr(t, t0, 0.3, 'out5'); if (k <= 0 || y > 1930 || y < -H) return; const osc = sem % 4 === 1; g.en(x + dx * (1 - k), y + H / 2, { o: pr(t, t0, 0.08) }, () => { g.rect(-w / 2, -H / 2, w, H, 66, osc ? '#1b2dbd' : '#ffffff'); const z = cabe(s, 74, w - 50, 500); tx(g, s, 0, 0, z, 500, osc ? '#ffffff' : '#0b1014') }) }
    for (const l of [-1, 1]) for (let i = 0; i < 12; i++) { const y = -122 + i * S + (l > 0 ? 88 : 0), d = abs(i - 5) + (l > 0 ? 0.5 : 0); tile(p.lados[(i * 3 + (l > 0 ? 5 : 0)) % p.lados.length], 540 + l * (W / 2 + 14 + 156 - 6), y, 300, 1.25 + d * 0.21, i * 2 + (l > 0 ? 3 : 0), l * 420) }
    // la columna del centro corre como una cinta: arriba, abajo y lo que viene detrás
    for (let i = -3; i < 16; i++) { if (i >= 0 && i < 5) continue; const abajo = i >= 5; tile(p.centro[(i + (abajo ? 1 : 6)) % p.centro.length], 540, y0 + i * S - sube, W, abajo ? (i < 8 ? 1.9 + (i - 5) * 0.4 : 2.7) : 2.1 + (-1 - i) * 0.35, i + 7, 0) }
    const ys = 960 - sube, e = mix(1.72, 1, junta); if (ys > -1000) V9.historia(g, 540, ys, { w: W * e, h: hs * e, radio: 44 * e, fondo: 'persona', quien: 'Leo', n: 1, va: 5, luz: 0.8 }, () => V9.titular(g, p.a, 540, ys + 150 * e, { s: 74 * e, an: (W - 50) * e, w: 700, c: '#ffffff', sel: 0.45 }))
  })

  // La historia es una función de cine. Termina, dos se van y una levanta la mano.
  pieza('r-histo-cola-pantalla', 'historia', {
    pal: 'escena-noche', hold: 7, que: 'Tres burbujas miran la historia como en el cine; se apaga, dos se van y, de cerca, una levanta la mano', fin: 'fin', a: 'yo tengo|una duda',
  }, (g, t, p) => V9.plano(g, [[0, null], [4.75, [540, 1300], 1.55]], () => {
    const T1 = 1.5, T2 = 2.75, on = t < T2 ? 1 : max(0, 1 - (t - T2) / 0.12), piso = 1610, b = caja(270, 236, 540, 880)
    V9.piso(g, piso - 60); V9.resplandor(g, b, on, { alcance: 620, fuerza: 0.42 })
    g.rect(b.x0 - 14, b.y0 - 14, b.w + 28, b.h + 28, 52, '#0a0f0d'); g.rect(b.x0, b.y0, b.w, b.h, 40, '#101614')
    if (on > 0) g.en(0, 0, { o: on }, () => V9.historia(g, b.x, b.y, { w: b.w, h: b.h, fondo: t < T1 ? 'persona' : '#0b1014', quien: 'Leo', luz: 1, n: 1, va: T1 }, () => { if (t >= T1) tx(g, p.fin, b.x, b.y, cabe(p.fin, 250, 460), 600, '#ffffff') }))
    const as = V9.banco(g, 540, piso, { w: 1000, h: 150 }).asiento, m = { s: 84, mudo: [0.95, 0.55], an: 300, sombra: false }, Tm = 4.75
    V9.personaje(g, '', 200, as, { ...m, poses: [[0, 'sentado'], [3.1, 'parado', 0.25]], anda: [[3.45, -260]], paso: 520 })
    V9.personaje(g, '', 880, as, { ...m, yo: false, poses: [[0, 'sentado'], [3.45, 'parado', 0.25]], anda: [[3.8, 1340]], paso: 560 })
    if (t < Tm) V9.personaje(g, '', 540, as, { ...m, poses: 'sentado' })
    else {
      const k = V9.res(t, Tm + 0.1, 2.6, 0.62), z = cabe(p.a, 96, 560, 400), y = as - z * 3.3
      // la mano sale de atrás de la burbuja
      g.en(690, y + 130 - 225 * k, { r: 0.1 + 0.05 * sin((t - Tm) * 5) * k }, () => g.txt('✋', 0, 0, { s: 190, f: 'i', w: 400, ls: 0 }))
      V9.personaje(g, p.a, 540, as, { s: z, an: 900, poses: [[Tm, 'sentado'], [Tm + 0.02, 'estirado', 0.25], [Tm + 0.5, 'parado', 0.25]], sombra: false })
    }
  }))
}
