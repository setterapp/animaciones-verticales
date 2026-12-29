// 04 · Énfasis dentro de la frase: la frase está quieta en el pecho y una palabra (la que lleva marca) se destaca cada vez de otra manera
{ const { pieza, familia, letras, fila, barre, renglones, compas, est, ajusta, perfil, pon, largoT, enCapa, caja, bz, ya, pr, mix, cl } = V9, { min, max, atan } = Math
  familia('enfasis', 'Énfasis dentro de la frase', 'Una frase quieta en el pecho y una sola palabra marcada, cada vez de otra manera')

  const CRECE = bz(0.4, 0, 0.1, 1), va = (t, t0, d = 0.4) => CRECE(cl((t - t0) / d)), PASO = { s: 1, w: 480, an: 100, ls: -0.035 }
  const em = (T, st) => largoT(T, { ...PASO, ...st }), emFila = l => l.reduce((a, q) => a + em(q.T) + 0.25, -0.25) // anchos en em
  const anchoDe = (g, T, st, fn) => letras(g, T, 0, 0, st, (i, n, c) => ({ ...fn(i, n, c), o: 0 }), { a: 'i' }).w / st.s // lo que mide una palabra con cada letra distinta, sin dibujarla
  // sombra ancha y baja detrás de todo: sobre la remera no se ve; en un plano claro sostiene la letra blanca
  const enf = (n, def, fn) => pieza('t-enfasis-' + n, 'enfasis', { pal: 'plano', sobre: true, ...def }, (g, t, p, D) => {
    if (g._ni) return fn(g, t, p, D); enCapa(g, () => fn(g, t, p, D), false)
    const c = g.c; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(13,15,24,.62)'; c.shadowBlur = 30 * g.k; c.drawImage(g._cp[0], 0, 0); c.restore()
  })
  // bloque: la frase en renglones, con cada palabra en su propio estado. fn(q, t, T) devuelve lo que cambia en la palabra q { T, v, m (marcada), i, j renglón, k lugar en el renglón }:
  // s w an ls sx sy · ancho (en em, la estira hasta ahí) · dx dy o c · ox oy (0–1: cuánto lugar ocupa a lo ancho y a lo alto) · aire (em a cada lado) · baja (em libres debajo de la línea) · sitio (estado con el que guarda lugar) o lugar (em)
  // orilla (−1 a 1: corre su renglón hacia un margen) · clava (em desde x: la palabra no se mueve de ahí y su renglón se acomoda alrededor) · t0 · dib(caja). El cuerpo sale de mirar la pieza entera: el mayor con el que nunca pasa de `an` ni de `alto`. o: x y a s an alto dur tt
  const bloque = (g, frase, fn = () => {}, o = {}) => {
    const F = renglones(frase); let n = 0
    F.forEach((l, j) => l.forEach((q, k) => { if (q.T.includes('·')) { q.sil = q.T.split('·'); q.T = q.sil.join('').replace('#', ''); q.v = '#' } Object.assign(q, { i: n++, j, k, m: !!q.v, alta: perfil(q.T, est('fuerte')).top, cola: max(0, perfil(q.T, est('fuerte')).bot) }) }))
    const T = compas(F.flat(), { t0: 0, dur: 1, ...o }), Z = o.s ?? 138, an = o.an ?? 940, alto = o.alto ?? 410
    const arma = (t, z) => { const f = F.map(l => { let X = 0, sube = 0.74 * z, baja = 0.27 * z, pres = 0, orilla = 0, hay = 0, clava
        const qs = l.map((q, k) => { const e = { ...PASO, ox: 1, oy: 1, aire: 0, ...fn(q, t, T) }, st = { s: e.s * z, w: e.w, an: e.an, ls: e.ls, sx: e.sx ?? 1, sy: e.sy ?? 1 }; if (e.ancho) st.sx = e.ancho * z / largoT(q.T, st)
          const w = e.lugar ? e.lugar * z : largoT(q.T, st), sitio = e.sitio ? largoT(q.T, { ...st, ...e.sitio, s: (e.sitio.s ?? e.s) * z }) : w; X += 0.25 * z * e.ox * hay + e.aire * z; hay = max(hay, e.ox); const x = X + (sitio - w) / 2; X += sitio * e.ox + e.aire * z
          sube = max(sube, q.alta * st.s * st.sy); baja = max(baja, q.cola * st.s * st.sy + 0.06 * z, (e.baja ?? 0) * z); pres = max(pres, e.oy); orilla = e.orilla ?? orilla; if (e.clava != null) clava = e.clava * z - x; return { q, e, st, w, x } })
        return { qs, w: X, sube: sube * pres, baja: baja * pres, orilla, clava } })
      let Y = 0; f.forEach(r => { Y += r.sube; r.y = Y; Y += r.baja }); return { f, w: max(...f.map(r => r.w)), h: Y } }
    const z = g.fijo('z|' + JSON.stringify([frase, Z, an, alto, g.D]), () => { let w = 1, h = 1; for (let t = 0; t <= g.D; t += 0.1) { const r = arma(t, Z); w = max(w, r.w); h = max(h, r.h) } return Z * min(1, an / w, alto / h) })
    const t = g.t, B = arma(t, z), a = o.a || 'c', x = { i: 66, c: 540, d: 1014 }[a], y0 = (o.y ?? 1290) - B.h / 2, out = []
    for (const r of B.f) { const X1 = r.clava != null ? x + r.clava : a === 'i' ? x : a === 'd' ? x - r.w : x - r.w / 2, X0 = r.orilla ? mix(X1, r.orilla < 0 ? 66 : 1014 - r.w, Math.abs(r.orilla)) : X1
      for (const { q, e, st, w, x } of r.qs) { const X = X0 + x + (e.dx ?? 0) * z, b = y0 + r.y + (e.dy ?? 0) * z, c = caja(X, b - q.alta * st.s * st.sy, X + w, b, { base: b, st, q, z, fx0: X0, fw: r.w }); out.push(c); if (!ya(t, e.t0 ?? T[q.i])) continue; e.dib ? e.dib(c) : pon(g, q.T, X, b, st, { c: e.c, o: e.o }) } }
    return out
  }

  // la marcada engorda hacia arriba y hacia abajo; los renglones vecinos se separan y quedan separados
  enf('abre', { hold: 3.8, que: 'La palabra marcada engorda hacia arriba y hacia abajo y separa los renglones vecinos', a: 'no te falta|#gente|en el equipo' }, (g, t, p) => {
    bloque(g, p.a, (q, t) => { const k = va(t, 1.5, 0.45); return q.m && { s: mix(1, 2.2, k), w: mix(480, 880, k), an: mix(100, 120, k) } }, { alto: 440 })
  })

  // ella no se mueve: las demás se afinan de golpe
  enf('resta', { hold: 4, que: 'La marcada no se mueve: las demás se afinan de golpe y la dejan sola con el peso', a: 'el problema no|es el lead,|es la #espera' }, (g, t, p) => {
    const B = { w: 820, an: 105 }, L = renglones(p.a).find(l => l.some(q => q.v)) || [], sitio = l => l.reduce((a, q) => a + em(q.T, B) + 0.25, 0), clava = sitio(L.slice(0, L.findIndex(q => q.v))) - (sitio(L) - 0.25) / 2
    bloque(g, p.a, (q, t) => { const k = va(t, 1.6, 0.2); return q.m ? { ...B, clava } : { w: mix(820, 240, k), an: mix(105, 96, k) } })
  })

  // el renglón mide siempre lo mismo: la marcada se ensancha y aplasta de costado a las que comparten su línea
  enf('aprieta', { hold: 4.2, que: 'El renglón no cambia de ancho: la marcada se ensancha despacio y aplasta de costado a las otras', a: 'tu setter #tarda|y el lead no' }, (g, t, p) => {
    const L = renglones(p.a).find(l => l.some(q => q.v)) || [], otras = L.filter(q => !q.v).reduce((a, q) => a + em(q.T), 0)
    bloque(g, p.a, (q, t) => { const k = va(t, 1.4, 1), A = em(q.T); if (q.m) return { w: mix(480, 880, k), an: mix(100, 125, k), ancho: A + otras * 0.56 * k }; if (L.some(w => w.T === q.T)) return { w: mix(480, 560, k), an: mix(100, 75, k), ancho: A * (1 - 0.56 * k) } }, { s: 158, an: 948 })
  })

  // se suelta de la frase, cae a un renglón propio más grande y la frase se cierra sobre el hueco
  enf('baja', { hold: 4, que: 'La marcada se suelta de la frase, cae a un renglón propio más grande y la frase se cierra', a: 'tus setters|#nunca insisten' }, (g, t, p) => {
    const T0 = 1.5; let q
    bloque(g, p.a, (q, t) => q.m && { ox: 1 - va(t, T0 + 0.2, 0.3), dib: c => { q.c = c } }, { a: 'i', y: 1180, alto: 250 }).forEach(c => { if (c.q.m && c.q.c) q = c })
    if (!q) return; const k = pr(t, T0, 0.27, 'in2'), m = va(t, T0 + 0.13, 0.26), z = ajusta(q.q.T, est('fuerte', { s: 250 }), 945)
    pon(g, q.q.T, mix(q.x0, 60, m), mix(q.base, 1486, k), { s: mix(q.st.s, z.s, m), w: mix(480, 880, m), an: mix(100, z.an, m), ls: mix(-0.035, -0.03, m) })
  })

  // nada se mueve ni engorda: un corte de tinta, y después las demás bajan a la mitad
  enf('tinta', { hold: 4.6, que: 'En un corte la marcada pasa a manteca; después las demás se apagan a la mitad', a: 'lo que vende|es la #respuesta,|no el saludo' }, (g, t, p) => {
    bloque(g, p.a, (q, t) => ({ w: 640, c: q.m && ya(t, 1.4) ? g.P.ac : g.P.tx, o: !q.m && ya(t, 3) ? 0.42 : 1 }), { a: 'i' })
  })

  // la palabra se subraya, y el subrayado crece hacia arriba hasta taparla: por donde pasa la tinta, la letra queda en negativo
  enf('sumerge-04', { hold: 4, que: 'Un subrayado macizo crece hacia arriba hasta tapar la marcada: donde llega la tinta, la letra queda en negativo', a: 'se te va|el #domingo|revisando chats' }, (g, t, p) => {
    bloque(g, p.a, (q, t) => { const k = va(t, 1.75, 0.42); if (q.m) return { s: 1.35, w: 820, an: 112, baja: 0.52, oy: mix(1, 1.12, k), aire: 0.1 * k, dib: c => {
      pon(g, q.T, c.x0, c.base, c.st); const S = c.st.s, x = c.x0 - 0.12 * S, w = (c.w + 0.24 * S) * va(t, 1.4, 0.25), y1 = c.base + 0.27 * S, y0 = y1 - mix(0.09, 1.13, k) * S; if (w < 1) return
      g.rect(x, y0, w, y1 - y0, 0, g.P.tx); if (k > 0) g.recorta(r => r.rect(x, y0, w, y1 - y0 - 0.09 * S * (1 - k)), () => pon(g, q.T, c.x0, c.base, c.st, { c: g.P.on })) } } })
  })

  // el énfasis es bajar la voz: el resto va grueso y ella queda fina y chica, con aire a los dos lados
  enf('susurro', { hold: 4.2, que: 'El resto va grueso; la marcada baja a un susurro fino y chico, con aire a los dos lados', a: 'todos miran likes|y ~casi_nadie mira|los chats' }, (g, t, p) => {
    bloque(g, p.a, (q, t) => { const k = va(t, 1.6, 0.45); return q.m ? { s: mix(1, 0.62, k), w: mix(820, 260, k), aire: 0.42 * k, an: mix(95, 100, k), dy: -0.06 * k } : { w: 820, an: 95 } })
  })

  // su lugar queda abierto y vacío mientras el resto ya se lee; llega tarde y lo llena justo
  enf('tarda', { hold: 4, que: 'El lugar de la marcada queda vacío mientras el resto ya se lee; llega tarde y lo llena justo', a: 'contesta #tarde|y el lead ya|está en otra' }, (g, t, p) => {
    const T0 = 1.75; bloque(g, p.a, (q, t) => q.m && { t0: T0, w: 880, an: 112, s: 1.15, sitio: { an: 112, sx: 1 }, sx: max(0.02, va(t, T0, 0.24)) }, { a: 'i', dur: 0.95 })
  })

  // se cierra su hueco al final, se abre otro adelante y la misma frase empieza por ella
  enf('adelante', { hold: 4.2, que: 'El lugar de la marcada se cierra al final de la frase y se abre al principio, más grande', a: 'se enfrían en visto', b: 'tus_leads' }, (g, t, p) => {
    const T0 = 1.6; bloque(g, `#${p.b}|${p.a}|#${p.b}`, (q, t, T) => { if (!q.m) return { t0: T[q.i] - T[1] }; const k = va(t, T0, 0.45), v = q.j ? 1 - k : k; return { s: q.j ? 1 : 1.7, w: q.j ? 480 : 880, an: q.j ? 100 : 115, oy: v, sy: max(0.001, v), t0: q.j ? T[q.i] - T[1] : T0, o: v < 0.02 ? 0 : 1 } }, { dur: 1.3 })
  })

  // abre el aire entre sus letras hasta el ancho del renglón más largo, como quien lo dice despacio
  enf('deletrea', { hold: 4, que: 'La marcada abre el aire entre sus letras hasta ocupar el renglón, y cada letra pesa al nombrarla', a: 'el seguimiento es|#todos|los días' }, (g, t, p) => {
    const R = max(...renglones(p.a).map(emFila))
    bloque(g, p.a, (q, t) => { if (!q.m) return; const n = [...q.T].length, s = 1.3, w = em(q.T, { s }), abre = max(0, R - 0.12 - w) * va(t, 1.45, 0.6)
      return { s, lugar: w + abre, dib: c => letras(g, q.T, c.x0, c.base - c.st.s * 0.35, c.st, i => { const e = va(t, 1.6 + i * 0.13, 0.22); return { w: mix(480, 900, e), an: mix(100, 118, e), dx: abre / s / max(1, n - 1) * i } }, { a: 'i', fija: true }) } })
  })

  // un bloque macizo pasa por encima: entra al paso y sale gruesa, sin cambiar de palabra
  enf('barre', { hold: 3.8, que: 'Un bloque macizo pasa por encima de la marcada: entra al paso y sale gruesa', a: 'antes de contratar,|leé los #chats|que ya tenés' }, (g, t, p) => {
    const T0 = 1.6; bloque(g, p.a, (q, t) => { if (!q.m) return; const k = va(t, T0 - 0.13, 0.26), f = ya(t, T0); return { s: mix(1, 1.4, k), w: f ? 880 : 480, an: f ? 118 : 100, sitio: { w: mix(480, 880, k), an: mix(100, 118, k) }, dib: c => { pon(g, q.T, c.x0, c.base, c.st); barre(g, c, T0, { d: 0.13, m: 12 }) } } }, { a: 'i' })
  })

  // salta a mayúsculas estiradas a todo el pecho durante medio segundo y vuelve a su lugar en el renglón
  enf('mayuscula', { hold: 4, que: 'La marcada salta a mayúsculas de lado a lado del pecho, se queda medio segundo y vuelve a su renglón', a: 'el lead dijo|que #no y nadie|preguntó por qué' }, (g, t, p) => {
    const K = t => va(t, 1.5, 0.2) * (1 - va(t, 2.25, 0.22)); bloque(g, p.a, (q, t) => { const k = K(t), f = ya(t, 2.25); if (!q.m) return { o: k > 0.01 ? 0 : 1 }
      return { w: f ? 880 : 480, sitio: { w: 880, an: 100 }, dib: c => k > 0.01 ? fila(g, q.T, mix(c.x0, 60, k), mix(c.x1, 1020, k), mix(c.y0, 1096, k), mix(c.h, 400, k)) : pon(g, q.T, c.x0, c.base, c.st) } })
  })

  // el grosor sube letra por letra: la primera es un hilo y la última una losa
  enf('crece-letras', { hold: 4, que: 'Dentro de la marcada el grosor sube letra por letra: la primera es un hilo y la última una losa', a: 'estás #cansado|de repetirlo' }, (g, t, p) => {
    bloque(g, p.a, (q, t) => { if (!q.m) return; const fn = (i, n) => { const u = i / max(1, n - 1), k = va(t, 1.4 + i * 0.07, 0.3); return { w: mix(480, mix(200, 900, u), k), an: mix(100, mix(88, 125, u), k), s: mix(1, mix(0.95, 1.6, u * u), k) } }
      return { s: 1.0, lugar: anchoDe(g, q.T, { ...PASO, s: 100 }, fn), oy: 1 + 0.3 * va(t, 1.4, 0.6), dib: c => letras(g, q.T, c.x0, c.base - c.st.s * 0.35, c.st, fn, { a: 'i' }) } }, { a: 'i', s: 150 })
  })

  // engorda solo la sílaba que se acentúa; las otras se angostan y quedan de escolta
  enf('tonica', { hold: 4, que: 'Engorda solo la sílaba que se acentúa; las otras de la misma palabra se angostan', a: 'no es sueldo,|es co·mi·#sión' }, (g, t, p) => {
    bloque(g, p.a, (q, t) => { if (!q.sil) return; const j = max(0, q.sil.findIndex(s => s[0] === '#')), i0 = [...q.sil.slice(0, j).join('')].length, i1 = i0 + [...q.sil[j].replace('#', '')].length, k = va(t, 1.4, 0.4)
      const fn = i => i >= i0 && i < i1 ? { w: mix(480, 900, k), an: mix(100, 125, k), s: mix(1, 1.75, k) } : { w: mix(480, 560, k), an: mix(100, 75, k) }
      return { lugar: anchoDe(g, q.T, { ...PASO, s: 100 }, fn), oy: 1 + 0.75 * k, dib: c => letras(g, q.T, c.x0, c.base - c.st.s * 0.35, c.st, fn, { a: 'i' }) } }, { s: 150 })
  })

  // baja media altura por debajo de su línea y ahí se queda, torciendo el renglón
  enf('hunde', { hold: 4, que: 'La marcada se hunde media altura por debajo de su línea y tuerce el renglón', a: 'la llamada venía|bien y se #cayó' }, (g, t, p) => {
    const J = renglones(p.a).findIndex(l => l.some(q => q.v))
    bloque(g, p.a, (q, t) => { if (q.j !== J) return; const k = pr(t, 1.5, 0.22, 'in2'), w = va(t, 1.62, 0.22), H = 0.62 * k
      return { ...(q.m && { w: mix(480, 880, w), an: mix(100, 118, w), s: mix(1, 1.25, w) }), dib: c => { const n = [...q.T].length, curva = x => { const u = cl((x - c.fx0) / (c.fw * 0.62)); return [H * u * u, 2 * H * u / (c.fw * 0.62) * c.z] }
        letras(g, q.T, c.x0, c.base - c.st.s * 0.35, c.st, i => { const [dy, r] = q.m ? [H * c.z / c.st.s, 0] : curva(c.x0 + (i + 0.5) / n * c.w); return { dy, r: atan(r), py: 0 } }, { a: 'i' }) } } }, { a: 'i', y: 1265 })
  })

  // toda la frase desaparece de un corte y la marcada sigue exactamente donde estaba
  enf('quita', { hold: 3.8, que: 'La frase desaparece de un corte y la marcada sigue donde estaba, con el vacío alrededor', a: 'quiero saber|de dónde viene|cada #venta' }, (g, t, p) => {
    bloque(g, p.a, (q, t) => q.m ? { w: 880, an: 120, s: 1.3 } : { o: ya(t, 2) ? 0 : 1 }, { a: 'd', s: 144 })
  })

  // lo que se dice por lo bajo entra a mitad de tamaño y levantado; las de al lado se corren
  enf('aparte', { hold: 4, que: 'El paréntesis entra a mitad de tamaño y levantado, y las palabras de al lado se corren para no taparlo', a: 'tu ~(tercer) setter|se va el viernes' }, (g, t, p) => {
    const T0 = 1.55; bloque(g, p.a, (q, t) => q.m ? { s: 0.6, w: 340, dy: -0.36, ox: va(t, T0 - 0.12, 0.3), t0: T0 } : { w: 760, an: 105 }, { s: 150 })
  })

  // la misma palabra tres veces en un renglón que no crece: cada una le roba ancho a las anteriores
  enf('tresveces', { hold: 4.4, que: 'La palabra se repite tres veces y cada una le roba ancho a las anteriores hasta quedar todo de la última', a: 'contratás|#más #más #más|y vendés lo mismo' }, (g, t, p) => {
    const L = renglones(p.a), R = max(...L.filter(l => !l.some(q => q.v)).map(emFila)) + 0.1
    bloque(g, p.a, (q, t, T) => { if (!q.m) return; const c = T.filter((_, i) => i >= q.i - q.k && i < q.i - q.k + L[q.j].length), peso = c.map((a, i) => (i ? va(t, a, 0.24) : 1) * c.slice(i + 1).reduce((v, b) => v * mix(1, 0.58, va(t, b, 0.24)), 1)), tot = peso.reduce((a, b) => a + b, 0), u = peso[q.k] / tot, aire = 0.2 * c.slice(1).reduce((a, b) => a + va(t, b, 0.24), 0)
      return { s: 2.2, w: mix(620, 900, u), an: mix(75, 125, cl(u * 1.4)), ls: -0.02, ancho: max(0.01, (R - aire) * u), ox: 1, aire: q.k ? 0.1 * va(t, c[q.k], 0.24) - 0.125 : 0 } }, { tt: [0, 0.35, 1.05, 1.7, 2.5, 2.62, 2.85, 2.97], s: 130 })
  })

  // los renglones de arriba y abajo se corren hacia lados opuestos y dejan sola a la del medio
  enf('pasillo', { hold: 4, que: 'Los renglones vecinos se corren hacia lados opuestos y dejan a la marcada sola en un pasillo', a: 'chatear|#no_es|vender' }, (g, t, p) => { // con renglones cortos: el corrimiento es el gesto
    const J = renglones(p.a).findIndex(l => l.some(q => q.v)); bloque(g, p.a, (q, t) => { const k = va(t, 1.5, 0.5); return q.m ? { s: mix(1, 1.25, k), w: mix(480, 880, k), an: mix(100, 112, k), oy: 1 + 0.12 * k } : { orilla: (q.j < J ? -1 : 1) * k } }, { s: 160, alto: 430 })
  })

  // una palabra corta crece hasta medir todos los renglones y las demás se acomodan a su derecha
  enf('capitular', { hold: 3.8, que: 'La palabra corta crece hasta medir dos renglones de alto y el resto se acomoda a su derecha', a: '#no|hace falta|otro sueldo' }, (g, t, p) => {
    const [[m], ...L] = renglones(p.a); if (!L.length) return; const N = L.map(l => l.map(q => q.T).join(' ')), S = est('fuerte', { s: 1, an: 90, w: 900 }), alta = perfil(m.T, S).top, lh = 1.06, R = max(...N.map(T => em(T))), s = ((N.length - 1) * lh + 0.74) / alta, A = largoT(m.T, { ...S, s })
    const z = min(150, 948 / (A + 0.22 + R), 948 / (em(m.T) + 0.25 + em(N[0]))), k = va(t, 1.35, 0.42), kx = va(t, 1.29, 0.38), T = compas([m.T, ...N.join(' ').split(' ')], { t0: 0, dur: 0.9 }), y0 = 1290 - ((N.length - 1) * lh + 0.74) * z / 2 + 0.74 * z; let i = 1
    pon(g, m.T, mix(66, 58, k), y0 + (N.length - 1) * lh * z * k, { s: z * mix(1, s, k), w: mix(480, 900, k), an: mix(100, 90, k), ls: -0.035 })
    N.forEach((l, j) => { let X = 66 + z * mix(j ? 0 : em(m.T) + 0.25, A + 0.22, kx); l.split(' ').forEach(w => { if (ya(t, T[i++])) pon(g, w, X, y0 + j * lh * z, { ...PASO, s: z }); X += (em(w) + 0.25) * z }) })
  })
}
