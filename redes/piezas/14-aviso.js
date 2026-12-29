// 14 · Notificaciones que se apilan: el aviso del teléfono, lo que hace y a qué hora suena. Mensajes y nombres inventados.
{ const { pieza, pr, res, mix, cl, caja, rnd } = V9, { min, max, sin, PI } = Math
  V9.familia('aviso', 'Notificaciones que se apilan', 'El aviso del teléfono que llega, se junta con otros y suena a la hora equivocada.')

  const VID = 'rgba(37,38,40,0.86)', AZUL = '#7db4ff', CAMPANA = 'M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5M17 17H3s3-2 3-9a4.7 4.7 0 0 1 .3-1.7M10.3 21a1.9 1.9 0 0 0 3.4 0M2 2l20 20'
  // texto suelto con la voz de la biblioteca (Inter apretada)
  const tx = (g, s, x, y, z, c, o = {}) => g.txt(s, x, y, { s: z, w: 400, f: 'i', a: 'i', c, ls: z >= 110 ? -0.05 : z >= 70 ? -0.034 : -0.02, ...o })
  const an = (s, z, w = 400) => V9.mide(s, { s: z, w, f: 'i', ls: z >= 70 ? -0.034 : -0.02 })
  const conSombra = (g, fn) => { const c = g.c; c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 34 * g.k; fn(); c.restore() }
  const late = u => u < 0 || u > 0.4 ? 1 : 1 + 0.25 * sin(PI * cl(u / 0.34)) * (1 - u / 0.4)
  // 'Caro|hola?|9:12' → { nombre, texto, hora }
  const lee = s => { const [nombre, texto, hora = ''] = s.split('|'); return { nombre, texto, hora } }
  // segundo del último cambio y qué número lleva
  const paso = (t, tt) => { let i = 0; while (i + 1 < tt.length && t >= tt[i + 1]) i++; return i }
  // dibuja fn solo por fuera de la tarjeta r = [x, y, w, h, radio]: el vidrio de adelante no se mancha con el de atrás
  const fuera = (g, r, fn) => { const c = g.c; c.save(); c.beginPath(); c.rect(-3000, -3000, 9000, 9000); c.roundRect(...r); c.clip('evenodd'); fn(); c.restore() }
  // bordes de las tarjetas que quedan atrás de una
  const pila = (g, x0, y0, w, h, n, z = 60) => { const R = i => { const s = 1 - i * 0.055; return [x0 + w * (1 - s) / 2, y0 + i * z * 0.36, w * s, h, z * (i ? 0.5 : 0.86)] }; for (let i = min(3, n); i > 0; i--) fuera(g, R(i - 1), () => g.recorta(c => c.rect(0, y0 + h * 0.5, 1080, h), () => g.rect(...R(i), `rgba(${96 - i * 14},${99 - i * 14},${103 - i * 14},${0.8 - i * 0.12})`))) }
  // lo de adentro de un aviso, sin su fondo: logo o cara, nombre, hora y texto (que se achica hasta entrar). (x0, y0) arriba a la izquierda, alto 3,6 s
  const dentro = (g, x0, y0, w, e, o = {}) => { const z = o.s || 60, D = z * 2.2, P = z * 0.62, X = x0 + P + D + z * 0.45, R = x0 + w - P, y = y0 + z * 1.8
    if (e.cara) V9.cara(g, e.nombre, x0 + P + D / 2, y, D / 2, { app2: e.cara }); else V9.logo(g, e.logo || (g.P.app === 'ig' ? 'instagram' : 'whatsapp'), x0 + P + D / 2, y, D)
    tx(g, e.nombre, X, y - z * 0.62, z, '#ffffff', { w: 600 }); if (e.hora) tx(g, e.hora, R, y - z * 0.62, max(44, z * 0.8), '#b0b1b3', { a: 'd' })
    if (e.texto) V9.titular(g, e.texto, X, y + z * 0.62, { a: 'i', s: z, w: 400, an: R - X, c: '#eceef0', sel: e.sel }); return { X, R, y } }

  // aviso claro con sombra, guardado una vez: se pega con su centro en y
  const carta = (g, id, e, y, z = 64, w = 960) => { const h = z * 3.6; g.pega(g.sprite('av' + id, 1080, h + 80, () => { const k = g.c; k.shadowColor = 'rgba(0,0,0,0.35)'; k.shadowBlur = 26 * g.k; g.rect(540 - w / 2, 40, w, h, z * 0.86, '#f4f4f6'); k.shadowColor = 'transparent'; V9.aviso(g, 540, 40 + h / 2, { ...e, s: z, an: w, tema: 'claro' }) }), 0, y - h / 2 - 40) }

  // ══ VIDRIO ══
  pieza('r-aviso-se-corrige', 'aviso', {
    sobre: true, pal: 'vidrio-dm', hold: 6.6, que: 'El mismo aviso se corrige cuatro veces en el mismo lugar', nombre: 'Inés', m: ['buenas', 'vi tu video', 'es para mi hija', 'tiene 15'], horas: ['21:02', '21:02', '21:03', '21:05'],
  }, (g, t, p, D) => {
    const tt = [0.2, 1.4, 2.55, 3.95], i = paso(t, tt), y0 = 1160, h = 250, X = 290, z = min(100, ...p.m.map(s => 690 / an(s, 100) * 100)), k = i ? pr(t, tt[i], 0.12, 'lin') : 1, Y = y0 + 166, u = t - tt[i]
    V9.pon(g, caja(60, y0, 960, h), { t0: tt[0], tf: D - 0.45 }, () => {
      pila(g, 60, y0, 960, h, i, 62); g.rect(60, y0, 960, h, 54, VID); V9.logo(g, 'instagram', 175, y0 + h / 2, 150)
      tx(g, p.nombre, X, y0 + 68, 62, '#ffffff', { w: 600 }); tx(g, p.horas[i], 980, y0 + 68, 50, '#b0b1b3', { a: 'd' })
      // solo se empuja el renglón: el nombre y la foto no se enteran
      g.recorta(c => c.rect(X - 10, y0 + 104, 720, 126), () => { if (k < 1) tx(g, p.m[i - 1], X, Y - 130 * k, z, '#ffffff'); tx(g, p.m[i], X, Y + 130 * (1 - k), z, '#ffffff') })
    }, 'foco')
  })

  pieza('r-aviso-contenido-oculto', 'aviso', {
    sobre: true, pal: 'vidrio', hold: 5.2, que: 'Llega con el texto oculto; el candado se abre y recién ahí se lee', app: 'WhatsApp', oculto: '1 mensaje', nombre: 'Bruno', a: 'sigue en pie lo de hoy?', hora: '23:58',
  }, (g, t, p, D) => {
    const abre = 1.75, y0 = 1262, z = 62, h = z * 3.6, tf = D - 0.45, k = res(t, abre, 2.6, 0.55), b = 26 * pr(t, abre + 0.1, 0.16, 'in2') , v = t - abre - 0.26
    V9.pon(g, caja(470, 1092, 140, 140), { t0: 0.45, tf }, () => {
      g.circ(540, 1162, 70, VID); const x = 540, y = 1172
      // el arco sube y gira sobre su pata derecha; mientras espera, tironea dos veces
      const tir = t > 1.0 && t < 1.5 ? sin((t - 1.0) / 0.5 * PI * 4) * 3 : 0
      g.en(x + 19 + tir, y - 10 - 13 * k, { sx: mix(1, -0.86, cl(k)) }, c => { c.beginPath(); c.moveTo(0, 14); c.lineTo(0, -10); c.arc(-19, -10, 19, 0, PI, true); c.lineTo(-38, mix(14, -2, cl(k))); c.strokeStyle = '#ffffff'; c.lineWidth = 9; c.lineCap = 'round'; c.stroke() })
      g.rect(x - 32 + tir, y - 2, 64, 48, 12, '#ffffff')
    }, 'foco')
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.2, tf }, () => {
      g.rect(60, y0, 960, h, z * 0.86, VID); const e = v < 0 ? { nombre: p.app, texto: p.oculto, hora: p.hora } : { nombre: p.nombre, texto: p.a, hora: p.hora }
      if (t < abre + 0.1 || v > 0.5) dentro(g, 60, y0, 960, e, { s: z }); else g.borroso(v < 0 ? b : 26 * (1 - pr(v, 0, 0.45, 'out2')), () => dentro(g, 60, y0, 960, e, { s: z }))
    }, 'foco')
  })

  pieza('r-aviso-responde-ahi', 'aviso', {
    sobre: true, pal: 'vidrio', hold: 6.8, que: 'El aviso se estira, se contesta sin abrir la app y se cierra con la respuesta adentro', nombre: 'Pablo', a: 'es online?', b: 'sí, de dónde sos?', hora: '20:14', vos: 'Vos: ',
  }, (g, t, p, D) => {
    const z = 62, h1 = z * 3.6, y0 = 1130, abre = 1.15, esc = 1.85, tec = V9.tecleo([p.b], t - esc, { vel: 1.25 }), env = esc + tec.fin + 0.5, k = pr(t, abre, 0.34, 'sua') - pr(t, env + 0.18, 0.32, 'sua'), h = h1 + 142 * k, ya = t >= env + 0.18, yc = y0 + h1 + 56, an1 = 960 - 2 * z * 0.62
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.2, tf: D - 0.45 }, () => {
      g.rect(60, y0, 960, h, z * 0.86, VID)
      const d = dentro(g, 60, y0, 960, { nombre: p.nombre, texto: ya ? '' : p.a, hora: p.hora }, { s: z })
      if (ya) { const e = pr(t, env + 0.18, 0.12, 'lin'); g.recorta(c => c.rect(d.X - 10, d.y, 760, z * 1.3), () => { if (e < 1) tx(g, p.a, d.X, d.y + z * (0.62 - 1.3 * e), z, '#eceef0'); const Y = d.y + z * (0.62 + 1.3 * (1 - e)); V9.tildes(g, d.X + 64, Y, 64, [env + 0.3, env + 0.6, env + 1.3], { c: '#b0b1b3' }); V9.titular(g, p.vos + p.b, d.X + 82, Y, { a: 'i', s: z, w: 400, an: d.R - d.X - 82, c: '#eceef0' }) }) }
      if (k > 0.02) g.recorta(c => c.roundRect(60, y0, 960, h, z * 0.86), () => g.en(0, 0, { o: cl(k * 2.2 - 1) }, () => {
        const s = ya ? '' : tec.s, x = 60 + z * 0.62, W = an1 - 126, ap = t >= env && !ya, zb = min(62, (W - 90) / an(p.b, 62) * 62); g.rect(x, yc - 56, W, 112, 56, 'rgba(255,255,255,0.15)'); if (s) tx(g, s, x + 44, yc, zb, '#ffffff')
        const ux = tec.u; if (!ya && (t < esc ? (t * 1.6) % 1 < 0.6 : ux < 0.5 || ux % 1 > 0.4)) g.rect(x + 46 + (s ? an(s, zb) : 0), yc - 38, 5, 76, 2, AZUL)
        const bx = 1020 - z * 0.62 - 56; g.en(bx, yc, { s: s ? mix(0.7, 1, pr(t, esc + 0.1, 0.16)) * (ap ? 0.9 : 1) : 0.7, o: s ? 1 : 0.4 }, () => { g.circ(0, 0, 56, ap ? '#3c8a4a' : '#5bbb6c'); V9.icono(g, 'enviar', 3, 0, 62, '#07140b', { lleno: true }) })
      }))
    }, 'foco')
    V9.dedo(g, [[1.0, [700, 1250]]], { toca: 1.05, tf: 1.25 }); V9.dedo(g, [[env - 0.15, [930, yc + 10]]], { toca: env, tf: env + 0.15 })
  })

  pieza('r-aviso-grupo-abre', 'aviso', {
    sobre: true, pal: 'vidrio-dm', hold: 6, que: 'Un paquete que muestra uno solo; se toca, se abre y el del fondo era el más viejo', mas: 'y 2 más', filas: ['Flor|me sumo|18:40', 'Teo|qué días hay?|15:10', 'Ana|era para *hoy|9:05'],
  }, (g, t, p, D) => {
    const z = 60, H = 130, A = 206, toca = 1.45, L = p.filas.map(lee), k0 = pr(t, toca, 0.4, 'sua'), fin = 3.1, K = L.map((_, i) => res(t, toca + 0.05 * i, 2.1, 0.78)), r = i => { const k = K[i], a = mix(i * 24, i * (H + 12), k), s = mix(1 - i * 0.055, 1, k), h = i ? mix(A, H, k) : mix(A, H, k0); return [540 - 480 * s, mix(1186, 1094, k0) + a, 960 * s, h, mix(i ? 34 : 52, 48, k)] }
    V9.pon(g, caja(60, 1094, 960, 410), { t0: 0.2, tf: D - 0.45 }, () => {
      for (let i = L.length - 1; i >= 0; i--) { const R = r(i), dib = () => { const op = i === L.length - 1 ? 1 : 1 - 0.55 * pr(t, fin, 0.3, 'sua'); g.rect(...R, i && K[i] < 0.5 ? `rgba(${88 - i * 14},${91 - i * 14},${95 - i * 14},0.78)` : VID)
          g.en(0, 0, { o: op * (i ? cl(K[i] * 2 - 0.7) : 1) }, () => { const y = R[1] + 65; V9.logo(g, 'instagram', 130, y, 88); tx(g, L[i].nombre, 198, y, z, '#ffffff', { w: 600 }); const x = 198 + an(L[i].nombre, z, 600) + 24; V9.titular(g, L[i].texto, x, y, { a: 'i', s: z, w: 400, an: 850 - x, c: '#eceef0', sel: i === L.length - 1 ? fin + 0.35 : undefined }); tx(g, L[i].hora, 984, y, 50, '#b0b1b3', { a: 'd' }) })
          if (!i && k0 < 1) tx(g, p.mas, 198, R[1] + 144, 54, '#b0b1b3', { o: 1 - cl(k0 * 3) }) }
        i ? fuera(g, r(i - 1), dib) : dib() }
    }, 'foco')
    V9.dedo(g, [[toca - 0.12, [720, 1300]]], { toca, tf: toca + 0.18 })
  })

  pieza('r-aviso-tiron', 'aviso', {
    sobre: true, pal: 'vidrio-dm', hold: 6.2, que: 'El dedo tira el aviso para borrarlo, aparece «Borrar» y se arrepiente', nombre: 'Marta', a: 'me quedó una duda del pago', hora: '19:32', boton: 'Borrar',
  }, (g, t, p, D) => {
    const z = 64, h = z * 3.6, y0 = 1290 - h / 2, suelta = 3.35, tira = V9.tabla(t, [[1.2, 0], [1.55, 190], [1.85, 330], [2.3, 345], [2.75, 452], [3.05, 446], [suelta, 462]]), v = pr(t, suelta, 1.15, 'sua'), dx = -tira * (1 - v), w = -dx - 18, rojo = cl((-dx - 350) / 80)
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.2, tf: D - 0.45 }, () => {
      if (w > 4) { g.rect(1020 - w, y0, w, h, min(z * 0.86, w / 2), V9.col('#4a4d52', '#e5342b', rojo)); g.recorta(c => c.rect(1020 - w, y0, w, h), () => tx(g, p.boton, 1020 - w / 2, 1290, 64, '#ffffff', { a: 'c', w: 600, o: cl((w - 190) / 90), sc: 1 + 0.08 * rojo })) }
      g.rect(60 + dx, y0, 960, h, z * 0.86, VID); dentro(g, 60 + dx, y0, 960, { nombre: p.nombre, texto: p.a, hora: p.hora }, { s: z })
    }, 'foco')
    if (t < suelta + 0.3) V9.dedo(g, [[1.1, [830 + dx, 1320]]], { toca: 1.15, tf: suelta })
  })

  pieza('r-aviso-silencia', 'aviso', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'Silencia el grupo para siempre y el mensaje que importaba llega transparente', grupo: 'Equipo ventas', avisos: ['Fede: jaja', 'Sofi: 😂', 'Fede: quién sigue a Caro?'], ops: ['8 horas', '1 semana', 'siempre'],
  }, (g, t, p, D) => {
    const z = 62, h1 = z * 3.6, y0 = 1094, F = 98, abre = 1.05, tt = [1.55, 2.15, 2.8], elige = 3.35, cierra = 3.6, k = pr(t, abre, 0.34, 'sua') - pr(t, cierra, 0.34, 'sua'), h = mix(h1, 406, k), y = mix(1290 - h1 / 2, y0, k), mudo = pr(t, cierra + 0.3, 0.4, 'sua'), en = [cierra + 0.75, cierra + 1.55], i = t < en[0] ? 0 : t < en[1] ? 1 : 2, u = i ? pr(t, en[i - 1], 0.12, 'lin') : 1, sel = t < tt[1] ? 0 : t < tt[2] ? 1 : 2, yf = V9.valor(t, [[0, 0], [tt[1], 1], [tt[2], 2]], 0.3)
    V9.pon(g, caja(60, y, 960, h), { t0: 0.2, tf: D - 0.45 }, () => {
      if (mudo < 1) g.en(0, 0, { o: 1 - mudo }, () => g.rect(60, y, 960, h, 54, VID))
      if (k > 0.02) g.recorta(c => c.roundRect(60, y, 960, h, 54), () => g.en(0, 0, { o: cl(k * 2 - 0.8) }, () => {
        V9.icono(g, CAMPANA, 128, y + 58, 62, '#ffffff', { lw: 1.9 }); tx(g, p.grupo, 188, y + 58, 60, '#ffffff', { w: 600 }); if (t > tt[0]) g.rect(78, y + 112 + F * yf, 924, F - 6, 34, t >= elige ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.15)')
        p.ops.forEach((s, j) => { const Y = y + 110 + F * (j + 0.5) - 2; tx(g, s, 188, Y, 66, t > tt[0] && j === sel ? '#ffffff' : '#c3c5c8', { w: t > tt[0] && j === sel ? 560 : 400 }); if (j === 2 && t >= elige) V9.icono(g, 'tilde', 940, Y, 66 * late(t - elige), '#ffffff', { lw: 2.6 }) })
      }))
      // ya silenciado: el aviso llega sin tarjeta, casi agua
      const pinta = q => { const o = { s: z }, d = dentro(g, 60, y, 960, { nombre: p.grupo, texto: '' }, o); if (mudo > 0) V9.icono(g, CAMPANA, 960, d.y - z * 0.62, 54 * mudo, '#ffffff', { lw: 2 }); g.recorta(c => c.rect(d.X - 10, d.y, 780, z * 1.32), () => { const T = (s, Y) => V9.titular(g, s, d.X, d.y + z * 0.62 + Y, { a: 'i', s: z, w: 400, an: d.R - d.X, c: '#ffffff' }); if (u < 1) T(p.avisos[i - 1], -z * 1.3 * u); T(p.avisos[i], z * 1.3 * (1 - u)) }) }
      if (k < 0.5) g.en(0, 0, { o: cl(1 - 2 * k) * mix(1, 0.78, mudo) }, () => mudo > 0.5 ? conSombra(g, pinta) : pinta())
    }, 'foco')
    V9.dedo(g, [[abre - 0.15, [640, 1300]], [tt[0] - 0.05, [640, 1262]], [tt[1] + 0.05, [640, 1360]], [tt[2] + 0.05, [640, 1458]]], { toca: [abre, elige], tf: elige + 0.18 })
  })

  pieza('r-aviso-dos-apps', 'aviso', {
    sobre: true, pal: 'vidrio', hold: 6.6, que: 'La misma persona escribe por Instagram arriba y por WhatsApp abajo, con un minuto de diferencia', nombre: 'Lara', a: 'sigue abierto?', b: 'te escribí por *allá', c: 'te escribí por *acá', horas: ['10:14', '10:15', '10:16'],
  }, (g, t, p, D) => {
    const tt = [0.25, 1.35, 2.75, 3.85], tf = D - 0.45, sube = 0.12
    const una = (y0, z, app, t0, t1, b, hs) => { const h = z * 3.6, k = pr(t, t1, sube, 'lin'), e = q => ({ nombre: p.nombre, cara: app, texto: q ? b : p.a, hora: hs[q], sel: q ? t1 + 0.4 : undefined })
      V9.pon(g, caja(60, y0, 960, h), { t0, tf }, () => { g.rect(60, y0, 960, h, z * 0.86, VID); g.recorta(c => c.roundRect(60, y0, 960, h, z * 0.86), () => { if (k < 1) dentro(g, 60, y0 - h * k, 960, e(0), { s: z }); if (k > 0) dentro(g, 60, y0 + h * (1 - k), 960, e(1), { s: z }) }) }, 'foco') }
    una(144, 52, 'instagram', tt[0], tt[2], p.b, [p.horas[0], p.horas[2]]); una(1180, 66, 'whatsapp', tt[1], tt[3], p.c, [p.horas[1], p.horas[2]])
  })

  pieza('r-aviso-reacciono', 'aviso', {
    sobre: true, pal: 'vidrio-dm', hold: 7, que: 'Un pulgar que no dice nada, la hora que pasa y al final las palabras', nombre: 'Bruno', a: 'reaccionó con 👍', b: 'igual tengo una *consulta', horas: ['ahora', 'hace 5 min', 'hace 2 h', 'ahora'], emoji: '👍',
  }, (g, t, p, D) => {
    const tt = [0.2, 1.7, 2.8, 4.1], i = paso(t, tt), z = 64, h = z * 3.6, y0 = 1180, k = pr(t, tt[3], 0.12, 'lin'), e = q => ({ nombre: p.nombre, cara: 'instagram', texto: q ? p.b : p.a, hora: '', sel: q ? tt[3] + 0.6 : undefined })
    V9.pon(g, caja(60, y0, 960, h), { t0: tt[0], tf: D - 0.45 }, () => {
      g.rect(60, y0, 960, h, z * 0.86, VID); g.recorta(c => c.roundRect(60, y0, 960, h, z * 0.86), () => { if (k < 1) dentro(g, 60, y0 - h * k, 960, e(0), { s: z }); if (k > 0) dentro(g, 60, y0 + h * (1 - k), 960, e(1), { s: z }) })
      tx(g, p.horas[i], 980, y0 + z * 1.18, 50, '#b0b1b3', { a: 'd' })
    }, 'foco')
    // el pulgar sale del aviso, se queda mirando y se va cuando por fin hay palabras
    const u = t - 0.75; if (u > 0 && t < tt[3] + 0.25) g.en(905, 1130, { s: mix(0.2, 1, res(t, 0.75, 2.6, 0.5)) * (1 - 0.7 * pr(t, tt[3], 0.25, 'in2')), r: 0.05 + 0.2 * sin(cl((t - 2.8) / 0.5) * PI * 2) * (t > 2.8 && t < 3.3 ? 1 : 0), o: 1 - pr(t, tt[3] + 0.08, 0.16, 'lin') }, () => conSombra(g, () => tx(g, p.emoji, 0, 0, 170, '#ffffff', { a: 'c' })))
  })

  pieza('r-aviso-resumen', 'aviso', {
    sobre: true, pal: 'vidrio', hold: 7, que: 'El resumen de la tarde se abre y lo que decía cada uno ya no sirve', titulo: 'tu resumen de la tarde', sub: '3 mensajes', hora: '18:00', filas: ['Caro|podés a las 10?|9:20', 'Teo|estoy libre ahora|11:45', 'Ana|salgo a las 14|13:10'],
  }, (g, t, p, D) => {
    const L = p.filas.map(lee), abre = 1.6, k = pr(t, abre, 0.46, 'inout'), h1 = 220, F = 98, y0 = mix(1180, 1092, k), h = mix(h1, 412, k), ta = [3.15, 3.75, 4.35]
    V9.pon(g, caja(60, y0, 960, h), { t0: 0.2, tf: D - 0.45 }, () => {
      g.rect(60, y0, 960, h, 54, VID); const xt = mix(330, 100, k), at = mix(640, 620, k)
      V9.titular(g, p.titulo, xt, y0 + mix(78, 60, k), { a: 'i', s: 62, w: 600, an: at }); tx(g, p.hora, 980, y0 + mix(148, 60, k), 52, '#ffffff', { a: 'd', w: 500, sc: late(t - 2.7) }); tx(g, p.sub, 330, y0 + 148, 56, '#c3c5c8', { o: 1 - cl(k * 3) })
      g.recorta(c => c.roundRect(60, y0, 960, h, 54), () => L.map((_, i) => 2 - i).forEach(i => { const f = L[i], Y = y0 + 110 + F * (i + 0.5) - 2, ya = pr(t, ta[i], 0.3, 'sua'), r = mix(62, 38, k), x = mix(142 + i * 54, 138, k), y = mix(y0 + h1 / 2, Y, k)
        g.en(0, 0, { o: 1 - 0.45 * ya }, () => { if (k < 1) g.circ(x, y, r + 7 * (1 - k), '#2a2b2d'); V9.cara(g, f.nombre, x, y, r) }); const o = pr(t, abre + 0.28 + 0.07 * i, 0.25) * (1 - 0.45 * ya); if (o > 0) { tx(g, f.texto, 200, Y, 60, '#ffffff', { o }); tx(g, f.hora, 980, Y, 52, '#c3c5c8', { a: 'd', o }); if (ya > 0) g.rect(192, Y + 2, (an(f.texto, 60) + 16) * ya, 6, 3, '#ffffff') } }))
    }, 'foco')
    V9.dedo(g, [[abre - 0.2, [700, 1310]]], { toca: abre - 0.05, tf: abre + 0.12 })
  })

  pieza('r-aviso-recordatorio', 'aviso', {
    sobre: true, pal: 'vidrio', hold: 7.2, que: 'El mismo recordatorio se pospone tres veces y cada vez entra más abajo', a: 'escribirle a Nico', pos: ['en 1 hora', 'mañana', 'el lunes'],
  }, (g, t, p, D) => {
    const tt = [0.2, 1.95, 3.45, 4.75], toca = [1.35, 2.95, 4.3], i = paso(t, tt), y = [1172, 1236, 1300, 1384][i], h = 232, ult = i === 3, u = ult ? -1 : t - toca[i], s = p.a + (i ? ` (${i + 1})` : ''), z = min(82, 700 / an(p.a + ' (4)', 82, 560) * 82)
    V9.pon(g, caja(60, y - h / 2, 960, h), { t0: tt[i], tf: ult ? D - 0.45 : toca[i] + 0.16, entra: i ? 'aviso' : 'foco', sale: ult ? 'foco' : 'repliega' }, () => {
      g.rect(60, y - h / 2, 960, h, 54, VID); g.circ(156, y, 50, null, 'rgba(255,255,255,0.75)', 6)
      tx(g, s, 246, ult ? y : y - 44, z, '#ffffff', { w: 560 })
      const b = p.pos[i]; if (!ult) { if (u >= 0) g.rect(228, y + 14, an(b, 62, 500) + 38, 82, 26, 'rgba(255,255,255,0.18)'); tx(g, b, 246, y + 54, 62, AZUL, { w: 500 }) }
    })
    toca.forEach((q, j) => V9.dedo(g, [[q - 0.14, [390, [1172, 1236, 1300][j] + 66]]], { toca: q, tf: q + 0.12 }))
  })

  // ══ MESA DE LUZ ══
  pieza('r-aviso-pantalla-bloqueada', 'aviso', {
    pal: 'noche', hold: 6.8, que: 'Teléfono bloqueado: los avisos suben desde abajo hasta taparle los minutos a la hora', hora: '02:18', avisos: ['Nico|me anoto', 'Caro|hay cupo?', 'Teo|sigue abierto?', 'Flor|cómo pago?', 'Luca|hola?'],
  }, (g, t, p) => {
    const tt = [0.85, 1.95, 2.8, 3.45, 3.95], z = 62, H = z * 3.6 + 18, [hh, mm] = p.hora.split(':'), sub = tt.reduce((a, q) => a + V9.empuja(t, q, 0.5), 0), luz = tt.reduce((a, q) => a + 0.2 * V9.prende(t, q), 0)
    V9.cuarto(g, { motivo: 'liso' }); V9.resplandor(g, caja(60, 1900 - H * sub, 960, H * sub + 200), luz, { alcance: 640, fuerza: 0.36 })
    // lo que el primer aviso ya pasó por encima no vuelve a asomar entre uno y otro
    g.recorta(c => c.rect(0, 0, 1080, t < tt[0] ? 1920 : 1840 - H * sub + 60), () => [hh, mm].forEach((s, i) => tx(g, s, 540, 440 + 420 * i, 520, g.P.tx, { a: 'c', w: 500 })))
    p.avisos.forEach((s, i) => { if (t < tt[i]) return; const e = lee(s), y = 1840 - H * (sub - tt.slice(0, i).reduce((a, q) => a + V9.empuja(t, q, 0.5), 0)) + H / 2; V9.aviso(g, 540, y, { ...e, s: z, an: 980, hora: 'ahora', tema: 'claro' }) })
  })

  pieza('r-aviso-boca-abajo', 'aviso', {
    pal: 'noche', hold: 7, que: 'El teléfono boca abajo late con cada mensaje; cuando lo dan vuelta ya se despidió', uno: '1 mensaje', varios: 'mensajes', de: 'de una sola persona', nombre: 'Caro', a: 'bueno, gracias igual', antes: ['estás?', 'es para esta semana'], hora: '22:51',
  }, (g, t, p) => {
    const tt = [0.45, 1.2, 1.6, 2.5, 2.8], n = tt.filter(q => t >= q).length, gira = 4.35, k = pr(t, gira, 0.6, 'inout'), late1 = max(0, ...tt.map(q => t < q ? 0 : Math.exp(-(t - q) * 3.4) * cl((t - q) / 0.05))), S = mix(1, 1.98, k), Y = mix(1230, 1270, k)
    V9.cuarto(g, { motivo: 'liso' }); g.rect(0, 640, 1080, 1280, 0, '#0e1512'); g.rect(0, 640, 1080, 3, 0, '#1b2723')
    if (n && k < 0.05) { V9.titular(g, n < 2 ? p.uno : `${n} ${p.varios}`, 72, 330, { a: 'i', s: 176 }); V9.titular(g, p.de, 72, 510, { a: 'i', s: 104, w: 400, c: '#8e9b95', t0: 3.3 }) }
    // la luz que se escapa por el borde: fuerte y corta contra la mesa, larga y suave alrededor
    if (late1 > 0) { V9.resplandor(g, caja(250, 690, 580, 1080), late1, { alcance: 330, fuerza: 0.9, c: '#cfe9de' }); g.pega(g.sprite('borde', 760, 1260, c => { c.filter = `blur(${26 * g.k * 0.5}px)`; g.rect(120, 120, 520, 1020, 90, null, '#eafff6', 34) }, 0.5), 160, 600, late1) }
    g.en(540, Y, { sx: S * Math.abs(Math.cos(k * PI)), sy: S }, () => {
      if (k < 0.5) { g.rect(-254, -504, 508, 1008, 82, V9.col('#33403b', '#f4fffa', late1)); g.rect(-248, -498, 496, 996, 77, '#161d1a'); g.rect(-214, -464, 196, 204, 54, '#212a26'); [[-162, -410], [-162, -312], [-70, -361]].forEach(([x, y]) => { g.circ(x, y, 37, '#070a09', '#29332f', 5); g.circ(x - 9, y - 9, 8, '#22302b') }) }
      else V9.movil(g, 0, 0, { w: 500, h: 1000, pantalla: '#253a33', halo: false }, () => { V9.hora(g, p.hora, 0, -285, { s: 150 }); [p.a, ...p.antes].forEach((s, i) => V9.aviso(g, 0, -85 + i * 121, { nombre: p.nombre, texto: s, hora: '', s: 31, an: 448, tema: 'claro' })) })
    })
  })

  pieza('r-aviso-cena', 'aviso', {
    pal: 'domingo', hold: 6.8, que: 'Domingo, mesa puesta: tapan el teléfono con la servilleta y la servilleta sigue brillando', dia: 'domingo', hora: '21:15', nombre: 'Marta', a: 'estás ocupado?',
  }, (g, t, p) => {
    const llega = 0.75, tapa = 2.7, otros = [4.0, 4.55, 5.35], k = pr(t, tapa, 0.6, 'out5'), pulso = q => t < q ? 0 : cl((t - q) / 0.06) * Math.exp(-max(0, t - q - 0.35) * 2.2), luz = max(pulso(llega) * 0.6, V9.prende(t, llega) * (1 - 0.75 * k)), bajo = max(0.32, ...otros.map(pulso)) * k
    g.fondo('#3f2816'); V9.resplandor(g, caja(500, 300, 200, 200), 1, { alcance: 900, fuerza: 0.6, c: '#c98a48' }); V9.grano(g, 0, 0, 1080, 1920, 0.05)
    // plato y cubiertos, cortados por el cuadro: el teléfono manda
    const X = 800, Y = 420, r = 350; g.elip(X + 20, Y + 30, r, r, 'rgba(20,10,2,0.35)'); g.circ(X, Y, r, '#eadfc9'); g.recorta(c => c.arc(X, Y, r, 0, V9.TAU), () => V9.resplandor(g, caja(X - 330, Y + 300, 300, 40), max(luz, bajo), { alcance: 210, fuerza: 1, c: '#ffffff' })); g.circ(X, Y, r * 0.7, '#e2d5bb', '#cfc0a2', 5)
    g.recorta(c => c.arc(X, Y, r * 0.66, 0, V9.TAU), () => { for (let i = 0; i < 26; i++) { const a = i * 2.4, q = 24 * Math.sqrt(i); g.en(X + q * Math.cos(a), Y + q * sin(a), { r: a * 1.7 }, () => g.path('M-70 0C-40 -46 40 40 74 -6', null, i % 3 ? '#e6b45c' : '#cf9440', 19)) } g.circ(X - 24, Y - 10, 84, '#b3432a'); g.circ(X + 30, Y + 26, 52, '#c4532f'); g.elip(X + 6, Y - 34, 34, 17, '#5c7f3a', null, 0, 0.5); g.elip(X - 40, Y + 22, 30, 14, '#6d9145', null, 0, -0.7) })
    g.en(330, 440, {}, () => { g.rect(-13, -20, 26, 330, 13, '#cfc7b8'); g.rect(-46, -130, 92, 130, [8, 8, 44, 44], '#cfc7b8'); [-24, 0, 24].forEach(x => g.rect(x - 6, -300, 12, 190, 6, '#cfc7b8')); [-46, 34].forEach(x => g.rect(x, -300, 12, 200, 6, '#cfc7b8')) })
    V9.resplandor(g, caja(80, 900, 800, 1200), luz, { alcance: 330, fuerza: 0.4, c: '#fff1d8' })
    V9.movil(g, 480, 1500, { w: 830, h: 1320, pantalla: V9.col('#07090a', '#24303a', luz), halo: false }, () => { if (t < llega) return; V9.titular(g, p.dia, 480, 940, { s: 64, w: 500, c: '#ffffff' }); V9.hora(g, p.hora, 480, 1085, { s: 200, c: '#ffffff' }); V9.aviso(g, 480, 1330, { nombre: p.nombre, texto: p.a, hora: '', s: 58, an: 750, t0: llega, tema: 'claro' }) })
    // la servilleta cae desde la derecha; abajo, el teléfono no se entera
    if (t >= tapa) g.en(mix(1500, 500, k), 1440, { r: mix(0.3, -0.07, k) }, () => { const T = [-520, -630, 1040, 1300]; g.rect(-496, -596, 1040, 1300, 20, 'rgba(20,10,2,0.4)'); g.rect(...T, 20, '#b9a27c'); g.recorta(c => c.rect(...T), () => { if (bajo > 0) { V9.resplandor(g, caja(-380, -480, 740, 900), bajo, { alcance: 230, fuerza: 0.7, c: '#fff0cf' }); g.pega(g.sprite('tela', 1000, 1200, c => { c.filter = `blur(${20 * g.k * 0.5}px)`; g.rect(120, 120, 750, 1200, 100, '#fff3d6'); g.rect(160, 440, 670, 190, 50, '#ffffff'); c.filter = 'none' }, 0.5), -510, -600, bajo * 0.92) }
      g.rect(-520, -572, 1040, 16, 0, 'rgba(150,54,34,0.75)'); g.rect(-520, -540, 1040, 7, 0, 'rgba(150,54,34,0.75)'); g.rect(-468, -630, 16, 1300, 0, 'rgba(150,54,34,0.75)'); g.rect(-436, -630, 7, 1300, 0, 'rgba(150,54,34,0.75)')
      ;[[-200, 0.05], [90, -0.04], [330, 0.07]].forEach(([x, a]) => { g.en(x, 0, { r: a }, () => { g.rect(-3, -700, 5, 1500, 0, 'rgba(70,45,15,0.16)'); g.rect(4, -700, 14, 1500, 0, 'rgba(255,246,220,0.09)') }) }) }) })
  })

  pieza('r-aviso-mudo-manana', 'aviso', {
    pal: 'noche', hold: 7, que: 'No molestar: a las 8:00 todo lo de la noche entra de un golpe y contesta uno solo', modo: 'no molestar', horas: ['7:59', '8:00'], avisos: ['Nico|tenés un minuto?', 'Flor|me interesa', 'Teo|cómo es para entrar?', 'Ana|hay lugar?', 'Rocío|bueno, otro día'], noche: ['23:40', '0:15', '1:32', '2:50', '6:44'], b: 'buen día|a *todos',
  }, (g, t, p) => {
    const son = 2.75, fin = 4.75, L = p.avisos.map((s, i) => ({ ...lee(s), hora: p.noche[i] })), z = 54, y = i => 740 + i * 208
    // de noche solo se adivina la silueta de cada uno: están, pero no suenan
    const lista = dia => L.forEach((e, i) => { const t0 = 0.35 + i * 0.42; if (!dia && t < t0) return; const golpe = dia ? -90 * (1 - res(g.t, 0, 3.1, 0.52)) * (1 - i * 0.1) : 0; if (dia) carta(g, i, e, y(i) + golpe, z); else g.rect(60, y(i) - z * 1.8, 960, z * 3.6, 46, '#111a17', '#2b3a34', 3) })
    V9.tomas(g, [
      [0, () => { V9.cuarto(g, { motivo: 'liso' }); V9.hora(g, p.horas[0], 540, 320, { s: 330 }); lista(false); const w = an(p.modo, 70, 500) + 96; V9.icono(g, 'luna', 540 - w / 2 + 36, 535, 82, '#a7b6ff', { lleno: true }); tx(g, p.modo, 540 - w / 2 + 96, 535, 70, '#a7b6ff', { w: 500 }) }],
      [son, () => { V9.cuarto(g, { motivo: 'ventana', x: 640, y: 500, tam: 5 }); V9.hora(g, p.horas[1], 540, 320, { s: 330 }); lista(true) }, 'amanecer'],
      [fin, () => { V9.cuarto(g, { motivo: 'ventana', x: 640, y: 500, tam: 5 }); V9.wa(g, p.b, 1010, 960, { yo: true, v: 'c', s: 168, an: 960, hora: p.horas[1], t0: 0.12, sel: 0.85, visto: [0.2, 0.5] }) }, 'amanecer'],
    ])
  })

  // ══ VENTANA ══
  pieza('r-aviso-historial-hora', 'aviso', {
    pal: 'negro', hold: 6.6, que: 'Baja por el centro de avisos, día por día, hasta uno que decía «hoy»', dias: ['hoy', 'ayer', 'el martes', 'el lunes'], filas: ['0|Flor|gracias!|17:10', '0|Teo|dale, avisame|11:32', '1|Ana|me lo pasás?|20:05', '1|Iván|sigo esperando|9:48', '2|Bruno|hay novedades?|13:20', '3|Rocío|podés hoy?|18:22', '3|Nico|te leo|10:06', '3|Marta|buenas|9:15'], marca: 'hoy?',
  }, (g, t, p) => {
    const z = 62, H = z * 3.6 + 20, F = p.filas.map(s => { const [d, ...r] = s.split('|'); return { d: +d, ...lee(r.join('|')) } }), busca = F.findIndex(f => f.d === 3), tira = [[0.95, 560], [1.85, 560], [2.75, 0]]
    let y = 60; const pos = [], tit = []; F.forEach((f, i) => { if (!i || F[i - 1].d !== f.d) { tit.push([f.d, y + 84]); y += 170 } pos.push(y + H / 2); y += H })
    tira[2][1] = pos[busca] - 720 - 1120; const baja = tira.reduce((a, [q, d]) => a + d * pr(t, q, 0.85, 'out5'), 0)
    V9.captura(g, 540, 930, 940, 1430, { r: 0.07, fondo: '#c3ccd4' }, b => {
      const Y = v => b.y0 + v - baja; tit.forEach(([d, v]) => tx(g, p.dias[d], b.x0 + 46, Y(v), 104, '#10161a', { w: 700 }))
      F.forEach((f, i) => { if (Y(pos[i]) > b.y0 - H && Y(pos[i]) < b.y1 + H) V9.aviso(g, 540, Y(pos[i]), { ...f, s: z, an: 860, tema: 'claro' }) })
      const f = F[busca], a = f.texto.indexOf(p.marca); if (a >= 0) { const x = 540 - 430 + z * (0.62 + 2.2 + 0.45), x0 = x + an(f.texto.slice(0, a), z), w = an(p.marca, z); V9.rotula(g, caja(x0, Y(pos[busca]) + z * 0.62 - z * 0.42, w, z * 0.84), { t0: 4.1, tipo: 'raya', c: '#ff3b30', lw: 11, m: 14 }) }
    })
    tira.forEach(([q], i) => V9.dedo(g, [[q - 0.05, [800 - i * 14, 1310]], [q + 0.3, [830 - i * 14, 830]]], { toca: q, tf: q + 0.24 }))
  })

  // ══ MONTÓN ══
  pieza('r-aviso-lluvia-no', 'aviso', {
    pal: 'verde-hondo', hold: 6, que: 'Los avisos empujan desde arriba en una sola columna y aplastan la frase contra el piso', a: '9:00|empieza el *día', avisos: ['Caro|hola?', 'Nico|info', 'Flor|estás?', 'Teo|me llamás?', 'Ana|sigue en pie?', 'Bruno|y el link?', 'Marta|buenas', 'Iván|hay cupo?', 'Rocío|te escribí ayer', 'Lara|perdón, otra vez yo'],
  }, (g, t, p) => {
    const z = 64, h = z * 3.6, pi = 116, N = p.avisos.length, T = p.avisos.map((_, i) => 0.7 + 3.0 * (i / (N - 1)) ** 0.66), E = T.map(q => pr(t, q, 0.26, 'out')), alto = h + 40, piso = 1540, tope = piso - 370 - alto, suma = E.slice(1).reduce((a, e) => a + e * pi, 0), c = min(1, tope / max(1, suma)), B = alto * E[0] + suma * c
    // la frase baja empujada hasta el piso; cuando ya no tiene adónde ir, la columna se comprime y ella acusa cada golpe
    const golpe = T.reduce((a, q, i) => a + (t > q && suma > tope ? Math.exp(-(t - q) * 9) : 0), 0), ap = 1 - 0.035 * min(1.6, golpe)
    g.rect(0, piso, 1080, 420, 0, '#183f31'); g.en(540, min(max(880, B + 370), piso), { sx: 2 - ap, sy: ap }, () => V9.titular(g, p.a, 0, -160, { s: 152, sel: 4.5 }))
    p.avisos.forEach((s, i) => { if (!E[i]) return; const yb = alto * E[i] + E.slice(i + 1).reduce((a, e) => a + e * pi * c, 0); carta(g, i, { ...lee(s), hora: 'ahora' }, yb - h / 2, z) })
  })

  pieza('r-aviso-mismo-remitente', 'aviso', {
    pal: 'crema', hold: 6.4, que: 'Una pared de avisos iguales, todos de la misma persona; solo el del centro cambia, y cuando lo dice la pared se cae', nombre: 'Fede', m: ['jefe', 'consulta', 'renuncio'],
  }, (g, t, p) => {
    // pared de ladrillos: crece desde el centro hacia los bordes, cada fila corrida media pieza
    const tt = [0.15, 2.55, 3.85], h = 172, w = 560, s = h / 3.6, cae = tt[2] + 0.18
    const ladrillo = g.sprite('fede' + p.nombre + p.m[0], w, h, () => V9.aviso(g, w / 2, h / 2, { nombre: p.nombre, texto: p.m[0], hora: '', s, an: w, tema: 'oscuro' }))
    for (let f = 1; f <= 5; f++) for (const l of [-1, 1]) for (let c = -1; c <= 1; c++) {
      const x = 540 + (c + (f % 2 ? 0.5 : 0)) * (w + 18), y = 960 + l * (162 + (f - 0.5) * (h + 18)), lejos = f + Math.abs(x - 540) / 900, t0 = 0.55 + 1.55 * (lejos / 6) ** 0.72 + 0.09 * rnd(f * 7 + c + l * 3, 5), k = pr(t, t0, 0.2, 'out5'), v = max(0, t - cae - 0.035 * (l < 0 ? f + 3 : 5 - f) - 0.05 * rnd(f * 5 + c, 2)); if (k <= 0 || v > 1.2) continue
      g.en(x, y + 3400 * v * v, { s: mix(0.86, 1, k), o: cl(k * 3), r: v * 0.5 * (rnd(f * 3 + c + l, 9) - 0.5) }, () => g.pega(ladrillo, -w / 2, -h / 2)) }
    V9.aviso(g, 540, 960, { nombre: p.nombre, texto: p.m[0], hora: 'ahora', s: 80, an: 980, tema: 'oscuro', t0: tt[0], cambia: [[tt[1], { texto: p.m[1] }], [tt[2], { texto: '*' + p.m[2], sel: tt[2] + 0.75 }]] })
  })

  pieza('r-aviso-se-tachan', 'aviso', {
    pal: 'azul', hold: 6, que: 'Una pasada de dedo borra el muro de avisos y destapa lo que había atrás', a: 'borraste todo|y había|un *cliente', avisos: ['Nico|jaja', 'Flor|gracias!', 'Teo|dale', 'Ana|después te digo', 'Bruno|quiero empezar', 'Marta|ok', 'Iván|buen finde', 'Rocío|👏', 'Luca|nos vemos', 'Inés|listo'],
  }, (g, t, p) => {
    const z = 52, H = 193, t0 = 1.45, d = 1.7, y = mix(-40, 1960, pr(t, t0, d, 'sua')), x = 760 + 70 * sin(y / 190), cuando = v => { let a = 0, b = 1; for (let i = 0; i < 20; i++) { const m = (a + b) / 2; -40 + 2000 * m * m * (3 - 2 * m) < v ? a = m : b = m } return t0 + a * d }
    if (y > 0) g.recorta(c => c.rect(0, 0, 1080, y), () => V9.titular(g, p.a, 540, 960, { s: 190, lh: 1.5, sel: 4.1, cs: { cur: '#ffffff', selO: 0.3 } }))
    p.avisos.forEach((s, i) => { const Y = H * (i + 0.47), e = cuando(Y - 60), k = pr(t, e, 0.42, 'in2'), a = t - 0.03 * (9 - i); if (k < 1 && a > 0) g.en(-1150 * k, -60 * (1 - pr(a, 0, 0.3, 'out5')), { o: cl(a / 0.12) }, () => V9.aviso(g, 540, Y, { ...lee(s), hora: `${20 - i}:${10 + i * 17 % 49}`, s: z, an: 1000, tema: 'claro' })) })
    if (t > t0 - 0.3 && y < 1950) V9.dedo(g, [[t0 - 0.25, [x, max(y, 130)]]], { toca: t0 - 0.05, r: 62 })
  })

  pieza('r-aviso-icono-carga', 'aviso', {
    pal: 'gris', hold: 5.8, que: 'Copias del icono con su globito rojo; la del centro es la única que llega a cero', a: 'en *cero', n: ['3', '8', '17', '24', '5', '31', '12', '9'], centro: ['17', '8', '3'],
  }, (g, t, p) => {
    const fin = 3.5, y = 850, tt = [0, 1.7, 2.5], ico = (n, z) => { V9.logo(g, 'whatsapp', 0, z * 0.06, z * 0.84); if (n) V9.globito(g, n, z * 0.4, -z * 0.33, { s: z * 0.235, app: 'ig' }) }
    V9.monton(g, { t0: 0.3, n: 58, dur: 2.0, alto: [160, 260], prop: 1.1, giro: 16, aire: 30, vari: 8, hueco: { x: 540, y: 960, w: 660, h: 620 }, dib: (g, i, w, h) => ico(p.n[i], h * 0.94) })
    V9.logo(g, 'whatsapp', 540, y, 330); if (t < fin) V9.globito(g, p.centro.map((v, i) => [tt[i], v]), 540 + 160, y - 160, { s: 96, app: 'ig', tf: fin - 0.16, sale: 'funde' })
    V9.titular(g, p.a, 540, 1165, { s: 190, an: 720, t0: fin, sel: fin + 0.5 })
  })

  // ══ REPARTO ══
  pieza('r-aviso-en-la-puerta', 'aviso', {
    pal: 'escena-domingo', hold: 7.2, que: 'Los avisos son carteros: dejan tantos sobres que la puerta ya no abre', dicen: ['correo', 'para vos', 'otra vez'], b: 'no abre',
  }, (g, t, p) => {
    const piso = 1420, X = 752, w = 520, h = 1080, z = 60, va = [0.1, 1.5, 2.8], deja = [[0], [1, 2], [3, 4, 5, 6]], emp = [4.75, 5.25], fz = emp.reduce((a, q) => a + (t > q ? Math.exp(-(t - q) * 6) * cl((t - q) / 0.05) : 0), 0)
    V9.piso(g, piso); V9.puerta(g, X, piso, { w, h, bisagra: 'd' })
    // empuja desde adentro: la hoja se asoma un poco hacia afuera y los sobres la frenan
    if (fz > 0.01) { const x0 = X - w / 2, x1 = X + w / 2, a = 46 * fz, d = 26 * fz, P = (u, v) => [mix(x0 + a, x1, u), mix(mix(piso - h - d, piso - h, u), mix(piso + d, piso, u), v)]; g.rect(x0, piso - h, a + 2, h, 0, '#fff3d4'); g.poli([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], '#c9bfab'); for (const [q, s] of [[0.1, 0.44], [0.54, 0.92]]) g.poli([P(0.16, q), P(0.84, q), P(0.84, s), P(0.16, s)], null, 'rgba(0,0,0,0.14)', 5); g.circ(P(0.1, 0.5)[0], piso - h * 0.5, 13, '#6f6650') }
    // el montón: tres abajo, tres al medio y uno arriba de todo
    const L = [[600, 10, -0.05], [735, 26, 0.04], [885, 8, -0.03], [660, -92, 0.09], [815, -84, -0.07], [742, -176, 0.05], [905, -150, 0.22]]
    const sobre = (x, y, r) => g.en(x, y, { r }, () => { g.rect(-112, -66, 224, 140, 8, 'rgba(60,40,10,0.18)'); g.rect(-112, -74, 224, 140, 8, '#fbf8ef', '#d8ccae', 3); g.linea([[-108, -70], [0, 14], [108, -70]], '#cdbf9c', 5); V9.logo(g, 'whatsapp', 0, 14, 50) })
    deja.forEach((q, j) => q.forEach((n, m) => { const t0 = va[j] + 0.95 + m * 0.13, u = pr(t, t0, 0.42, 'lin'); if (t < t0) return; const [x, y, r] = L[n], s = u >= 1 ? fz * 14 * (0.5 + rnd(n, 2)) : 0; sobre(mix(430, x, u) - s * 0.6, mix(piso - 150, piso + y, u) - 300 * u * (1 - u) - s, r + (1 - u) * -1.4 + s * 0.004) }))
    // cada cartero es un aviso que camina a saltitos, deja lo suyo y se vuelve
    p.dicen.forEach((s, j) => { const W = z * 3.6 + an(s, z + 8, 560) + 6, a = pr(t, va[j], 0.8, 'lin'), v = pr(t, va[j] + (j === 2 ? 1.6 : 1.25), 0.6, 'lin'), xd = mix(-30, 505, a) - 640 * v, anda = (a > 0 && a < 1) || (v > 0 && v < 1), f = (a + v) * 3, sal = anda ? Math.abs(sin(f * PI)) * 24 : 0, gir = (anda ? sin(f * PI) * 0.03 : 0) + 0.09 * sin(PI * cl((t - va[j] - 0.85) / 0.35)), H = 190
      if (!a || v >= 1) return; g.elip(xd - W / 2, piso + 92, W * (0.5 - sal * 0.003), 12, 'rgba(0,0,0,0.17)'); g.en(xd - W / 2, piso + 88 - sal, { r: gir }, () => { g.rect(-W / 2, -H, W, H, 52, '#fafafa'); V9.logo(g, 'whatsapp', -W / 2 + 38 + 58, -H / 2, 116); tx(g, s, -W / 2 + 178, -H / 2, z + 8, '#0b1014', { w: 560 }) }) })
    V9.wa(g, p.b, X, 600, { a: 'c', s: 112, cola: false, t0: emp[1] + 0.3, entra: 'pega' })
  })
}
