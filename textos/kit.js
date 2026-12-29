// Kit de textos, «la voz impresa» (2026-12-25): se carga después de motor.js y agrega ayudas a V9. Guía con ejemplos: ESTILO.md
// Una sola familia (Mona Sans) que habla: el grosor es el volumen, el ancho es la velocidad. Dos tintas planas por pieza.
// Todas las ayudas reciben `g` primero, son funciones puras de g.t, traen puestos los números medidos y devuelven su caja { x0, x1, y0, y1, cx, cy }.
{
  const { W, H, TAU, cl, mix, pr, rnd, col, hoja, paleta, PAL, Lienzo, cam3 } = V9, { sin, cos, PI, min, max, floor, ceil, abs, round, sign } = Math
  const K = {}, G = PI / 180, F = 1 / 60

  // ══ TINTAS ══ cada pieza se imprime con dos: fondo y letra. `-n` es el mismo par dado vuelta
  // mu = lo ya dicho · ln = línea · sf = apenas distinto del fondo · b = donde dos palabras se pisan (sobreimpresión)
  const par = (n, bg, tx, b) => { const p = (bg, tx, b) => ({ bg, tx, mu: col(tx, bg, 0.42), ln: col(tx, bg, 0.75), sf: col(bg, tx, 0.07), ac: tx, b, on: bg }); paleta(n, p(bg, tx, b)); paleta(n + '-n', p(tx, bg, col(bg, tx, 0.45))) }
  par('tiza', '#E8EBEF', '#0D0F18', '#5a6072')
  par('manteca', '#FFE9A6', '#3A0F1C', '#9c5a3e')
  par('bermellon', '#F2391F', '#14070A', '#7a1a10')
  par('vino', '#3D0B20', '#FFB7C5', '#a24d66')
  par('pino', '#0A3A2F', '#CDEBCB', '#5f9679')
  // sobre tu video: blanco frío, y manteca solo para la palabra clave o para lo que dice el otro
  paleta('plano', { bg: '#0D0F18', tx: '#F3F5FA', mu: '#A9AEBB', ln: '#5a6072', sf: '#1a1d28', ac: '#FFE9A6', b: '#8d93a3', on: '#0D0F18' })
  const TINTAS = ['tiza', 'manteca', 'bermellon', 'vino', 'pino']
  Object.assign(V9.DEFECTO, { pal: 'tiza', hold: 3.2, deriva: 0 })
  const _iv = new WeakMap(), alReves = P => { let v = _iv.get(P); if (!v) _iv.set(P, v = { ...P, bg: P.tx, tx: P.bg, mu: col(P.bg, P.tx, 0.42), ln: col(P.bg, P.tx, 0.75), sf: col(P.tx, P.bg, 0.07), ac: P.bg, on: P.tx, b: col(P.bg, P.tx, 0.45) }); return v }
  // en cada fotograma se vuelve a las tintas de la pieza: tintas(), cortes() y cinta() las cambian solo por el resto del fotograma
  const uno0 = Lienzo.prototype._uno
  Lienzo.prototype._uno = function (t) { this._P0 = this._P0 || this.P; this.P = this._P0; this._llena = !this.p.sobre; return uno0.call(this, t) }
  const suelta0 = Lienzo.prototype.suelta
  Lienzo.prototype.suelta = function () { this._cp = null; return suelta0.call(this) } // los lienzos de paso se devuelven con la pieza
  // letra que quedó demasiado chica para un teléfono: lo dice pruebas/hoja.py en una línea «consola:» (una vez por texto)
  const _av = new Set(), avisa = (T, s, por = '', m = 56) => { if (s > m - 1 || !String(T ?? '').trim() || _av.has(T)) return; if (_av.size > 400) _av.clear(); _av.add(T); console.warn(`LETRA CHICA: «${T}» quedó en ${round(s)} px (mínimo ${m})${por}: acortá la frase o partila`) }

  // ══ TIEMPO ══
  const bz = (a, b, c, d) => { const f = (p, q, u) => 3 * (1 - u) * (1 - u) * u * p + 3 * (1 - u) * u * u * q + u * u * u; return x => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; f(a, c, m) < x ? lo = m : hi = m } return f(b, d, (lo + hi) / 2) } }
  const PRENSA = bz(0.8, 0, 0, 1), CRECE = bz(0.4, 0, 0.1, 1)
  const ya = (t, t0 = 0) => t + 1e-6 >= t0
  const imprenta = (t, t0, d = 0.25) => PRENSA(cl((t - t0) / d))            // el golpe de Prensa: medio recorrido en un fotograma
  const cae = (t, t0 = 0, de = 2.4) => t < t0 ? de : 1 + (de - 1) * 2 ** (-(t - t0) / 0.033) // escala: de gigante a 1, el exceso a la mitad en cada fotograma
  const pasa = (t, t0 = 0, a = 1.22) => { const u = t - t0; return u <= 0 ? 0 : u < 0.22 ? mix(0.2, a, pr(u, 0, 0.22, 'out2')) : mix(a, 1, pr(u, 0.27, 0.3, 'sua')) } // escala: 0,2 → 1,22 → 1
  const alCorte = (t, fin, m = 0.5) => 1 + m * 2 ** (min(0, t - fin) / 0.033)  // escala que acelera en los últimos 5 fotogramas y corta en plena velocidad
  const temblor = (t, t0, a = 0.06, d = 0.3) => { const u = t - t0; return u < 0 || u > d ? 0 : a * (floor(u * 30) % 2 ? -1 : 1) * (1 - u / d) } // en em
  // tiempos por palabra con huecos desiguales: las largas duran más, la coma respira y la fuerte se hace esperar. `dur` ajusta todo a una duración
  const compas = (ws, { t0 = 0.1, dur, paso = 1, tt } = {}) => {
    if (tt?.length) { const T = ws.map((_, i) => tt[i] ?? tt[tt.length - 1] + 0.25 * (i - tt.length + 1)); T.fin = (T[T.length - 1] ?? t0) + 0.3; return T }
    let a = 0; const T = ws.map((w, i) => { const s = String(w.T ?? w), f = w.v === '#' || s[0] === '#'; if (i && f) a += 0.08 * paso; const v = a; a += (min(0.34, 0.1 + 0.024 * s.replace(/[^\p{L}\p{N}]/gu, '').length) + (/[.,:;?!…]$/.test(s) ? 0.17 : 0)) * paso; return v })
    const k = dur ? dur / (a || 1) : 1, R = T.map(v => t0 + v * k); R.fin = t0 + a * k; return R
  }

  // ══ LETRA ══ st = { s cuerpo, w peso 200–900, an ancho 75–125, ls espacio en em, sx, sy }. Peso y ancho se animan continuos.
  const VOZ = {
    fuerte:  { w: 880, an: 125, ls: -0.03 },   // la palabra que importa: las letras se rozan, no se funden
    apurada: { w: 840, an: 75, ls: -0.012 },   // dicho rápido o amontonado
    paso:    { w: 450, an: 100, ls: -0.035 },  // lo que acompaña
    bajito:  { w: 290, an: 100, ls: -0.03 },   // por lo bajo, o lo que dice el otro
    cursiva: { f: 's', w: 400, an: 100, ls: -0.02 },
  }
  const MARCA = { '#': 'fuerte', '>': 'apurada', '~': 'bajito', '*': 'cursiva' }
  const est = (v, o) => ({ s: 100, ...VOZ[v] || VOZ.paso, ...o })
  // '#palabra' fuerte · '>palabra' apurada · '~palabra' bajito · '*palabra' cursiva (casi nunca) · sin marca, al paso. '_' une dos palabras en un bloque
  // la marca también vale detrás de un signo que abre: '¿#quién?' = '#¿quién?'
  const SIGNO = /^([¿¡«"(]*)([#>~*])(?=\S)/, lee = s => { s = String(s ?? ''); const m = SIGNO.exec(s), v = m ? m[2] : ''; return { v, voz: MARCA[v] || 'paso', T: (m ? m[1] + s.slice(m[0].length) : s).replace(/_/g, ' ') } }
  const sinMarcas = s => String(s ?? '').replace(/(^|\s)([¿¡«"(]*)[#>~*](?=\S)/g, '$1$2').replace(/_/g, ' ')
  const renglones = s => (Array.isArray(s) ? s : [s]).flatMap(l => String(l ?? '').split('|')).map(l => l.trim().split(/\s+/).filter(Boolean).map(lee)).filter(l => l.length)
  // la misma frase con otras marcas, por número de palabra: remarca('cuanto más|#vendés', { 1: '#', 2: '' }) → 'cuanto #más|vendés'
  const remarca = (s, q) => { let n = 0; return (Array.isArray(s) ? s : String(s).split('|')).map(l => String(l).trim().split(/\s+/).map(w => { const i = n++; return i in q ? q[i] + w.replace(SIGNO, '$1') : w }).join(' ')).join('|') }
  const ANCHOS = Array.from({ length: 11 }, (_, i) => 75 + i * 5)
  ANCHOS.forEach(a => V9.fuente('w' + a, `"Mona ${a}","Mona Sans","Geist V",sans-serif`, { ls: -0.035, w: 800 }))
  const guarda = tope => { const m = new Map(); return (id, fn) => { let v = m.get(id); if (v === undefined) { if (m.size >= tope) m.clear(); v = fn(); m.set(id, v) } return v } }
  const _m = guarda(9000), _p = guarda(260), _b = guarda(1600), _l = guarda(240) // todo lo que se guarda tiene tope
  const M = (T, w, an) => _m(w + '|' + an + '|' + T, () => V9.mide(T, { s: 200, w, f: 'w' + an, ls: 0 }) / 200)
  const em = (T, st) => { if (st.f) return _m(st.f + '|' + T, () => V9.mide(T, { s: 200, f: st.f, ls: 0 }) / 200)
    const w = cl(st.w, 200, 900), an = cl(st.an, 75, 125), w0 = floor(w / 20) * 20, w1 = min(900, w0 + 20), a0 = floor(an / 5) * 5, kw = (w - w0) / 20, ka = (an - a0) / 5, q = a => kw < 0.03 ? M(T, w0, a) : mix(M(T, w0, a), M(T, w1, a), kw); return ka < 0.03 ? q(a0) : mix(q(a0), q(a0 + 5), ka) }
  const largo = (T, st) => T ? (em(T, st) + (st.ls ?? -0.035) * ([...T].length - 1)) * st.s * (st.sx ?? 1) : 0
  // escribe T con su borde izquierdo en x y apoyado en `base`
  const pon = (g, T, x, base, st, o = {}) => {
    if (!T || st.s < 1 || (o.o ?? 1) < 0.004) return
    const c = o.c ?? st.c ?? g.P.tx; let q, sx = st.sx ?? 1; const sy = st.sy ?? 1
    if (st.f) q = { s: st.s, f: st.f, ls: st.ls, c, a: 'i', o: o.o, b: o.b, tr: o.tr }
    else { const w = cl(round(st.w / 10) * 10, 200, 900), an = cl(round(st.an / 5) * 5, 75, 125), r = M(T, w, an); if (r) sx *= em(T, st) / r; q = { s: st.s, w, f: 'w' + an, ls: st.ls, c, a: 'i', o: o.o, b: o.b, tr: o.tr } }
    if (abs(sx - 1) < 0.0015 && sy === 1) g.txt(T, x, base - st.s * 0.35, q); else g.en(x, base, { sx, sy }, () => g.txt(T, 0, -st.s * 0.35, q))
  }
  // que entre en `an`: primero se angosta la letra (apurada), y recién después se achica
  const ajusta = (T, st, an) => { const q = { ...st }; let w = largo(T, q); if (w <= an) return q; if (!q.f) while (q.an > 75 && w > an) { q.an = max(75, q.an - 2.5); w = largo(T, q) } if (w > an) q.s *= an / w; return q }
  // reparte n cosas en los menos renglones posibles, parejos y sin dejar una palabra corta colgando al final. ancho(i, j) = lo que mide de i a j (sin j); corta(i) = esa palabra no debería cerrar renglón
  const enRenglones = (n, ancho, tope, corta = () => false) => { for (let i = 0; i < n; i++) tope = max(tope, ancho(i, i + 1)); for (let k = 1; k <= n; k++) { let mejor = null, costo = 1e9; const va = (i, q, max0, mal, cs) => { if (q === 1) { const m = max(max0, ancho(i, n)), c = m + mal * tope * 0.12; if (c < costo && (m <= tope || k === n)) { costo = c; mejor = [...cs, n] } return } for (let j = i + 1; j <= n - q + 1; j++) { const w = ancho(i, j); if (w > tope && j > i + 1) break; va(j, q - 1, max(max0, w), mal + (corta(j - 1) ? 1 : 0), [...cs, j]) } }; if (k < 7 || k === n) va(0, k, 0, 0, []); if (mejor) return mejor } return n ? [n] : [] }
  const CORTA = T => /^[\p{L}\p{N}]{1,3}$/u.test(T) // artículos y preposiciones; con coma o punto sí pueden cerrar
  // parte una frase larga en renglones parejos de hasta `an`
  const parte = (s, st, an) => _l(`parte|${s}|${an}|${st.s}|${st.w}|${st.an}|${st.f}`, () => { const ws = String(s).trim().split(/\s+/).filter(Boolean); let i = 0; return enRenglones(ws.length, (a, b) => largo(sinMarcas(ws.slice(a, b).join(' ')), st), an, a => CORTA(sinMarcas(ws[a]))).map(j => { const l = ws.slice(i, j).join(' '); i = j; return l }) })
  // contorno de la tinta por columnas, en em: con esto los renglones se encajan sin chocar
  const cvP = hoja(1600, 240), cP = cvP.getContext('2d', { willReadFrequently: true })
  const perfil = (T, st) => { const w = round(cl(st.w, 200, 900) / 10) * 10, an = round(cl(st.an, 75, 125) / 5) * 5; return _p((st.f || w + '|' + an) + '|' + st.ls + '|' + T, () => {
    const z = 100, n = min(1600, ceil(largo(T, { ...st, w, an, s: z, sx: 1 })) + 60); cP.setTransform(1, 0, 0, 1, 0, 0); cP.clearRect(0, 0, 1600, 240)
    cP.font = st.f ? `italic 400 ${z}px "Instrument Serif"` : `${w} ${z}px "Mona ${an}","Mona Sans"`; cP.letterSpacing = (st.ls ?? 0) * z + 'px'; cP.fillStyle = '#000'; cP.textBaseline = 'alphabetic'; cP.fillText(T, 30, 160)
    const d = cP.getImageData(0, 0, n, 240).data, m = floor(n / 2), up = new Float32Array(m).fill(-9), dn = new Float32Array(m).fill(-9)
    for (let i = 0; i < m; i++) for (let y = 0; y < 240; y++) if (d[(y * n + i * 2) * 4 + 3] > 90) { if (up[i] < -8) up[i] = (160 - y) / z; dn[i] = (y + 1 - 160) / z } return { up, dn, m, top: max(...up), bot: max(...dn) } }) }
  // distancia mínima entre dos líneas base para que B, debajo de A, no la toque (−1e9 si no se cruzan)
  const distancia = (A, xa, B, xb, aire) => { const p = perfil(A.T, A.st), q = perfil(B.T, B.st), sa = A.st.s * 0.02, sb = B.st.s * 0.02; let r = -1e9
    for (let i = 0; i < q.m; i++) { if (q.up[i] < -8) continue; const x = xb + (i - 15) * sb, i0 = max(0, floor((x - aire - xa) / sa + 15)), i1 = min(p.m - 1, ceil((x + sb + aire - xa) / sa + 15)); let d = -9; for (let j = i0; j <= i1; j++) if (p.dn[j] > d) d = p.dn[j]; if (d > -8) r = max(r, d * A.st.s + q.up[i] * B.st.s + aire) } return r }
  const caja = (x0, y0, x1, y1, q) => ({ x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, ...q })
  const desde = (x, w, a = 'c') => a === 'i' ? x : a === 'd' ? x - w : x - w / 2
  const luz = (g, fn) => { const c = g.c; if (g._llena) return fn(g.P.bg); c.save(); c.globalCompositeOperation = 'destination-out'; fn('#000000'); c.restore() } // «borra» con el fondo, o deja ver el plano si es una capa
  // lienzo de paso, del tamaño del cuadro; dos por pieza como mucho
  const enCapa = (g, fn, pinta = true) => { const n = g._ni || 0; if (n > 1) return fn(g.c); const L = g._cp || (g._cp = []), cv = g.cv; if (!L[n] || L[n].width !== cv.width || L[n].height !== cv.height) L[n] = hoja(cv.width, cv.height); const h = L[n], c = h.getContext('2d'), real = g.c; c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, h.width, h.height); c.setTransform(real.getTransform()); g._ni = n + 1; g.c = c; c.save(); try { fn(c) } finally { c.restore(); g.c = real; g._ni = n } if (pinta) { real.save(); real.setTransform(1, 0, 0, 1, 0, 0); real.drawImage(h, 0, 0); real.restore() } }

  // ══ LETRAS SUELTAS ══ la base del modo Verbo. fn(i, n, letra) devuelve lo que cambia en esa letra:
  // w an s(escala) sx sy · dx dy r · o c · aire (em que se agregan después) · hueco (1 = su lugar, 0 = cerrado) · libre (no la arrastran las demás)
  // Cuando una letra crece o su hueco se cierra, las vecinas se corren solas. o: { a, st…, fija } fija = nadie se corre
  const letras = (g, T, x, y, st, fn, o = {}) => {
    const L = [...T], n = L.length, base = y + st.s * 0.35, ls = st.ls ?? -0.035, m = L.map((ch, i) => fn && fn(i, n, ch) || {})
    const avance = (i, q) => ((i < n - 1 ? em(L[i] + L[i + 1], q) - em(L[i + 1], q) : em(L[i], q)) + (i < n - 1 ? ls : 0)) * q.s * (q.sx ?? 1)
    const quieto = []; let R = 0; for (let i = 0; i < n; i++) { quieto.push(R); R += avance(i, st) }
    const qs = m.map(v => ({ ...st, w: v.w ?? st.w, an: v.an ?? st.an, s: st.s * (v.s ?? 1), sx: (st.sx ?? 1) * (v.sx ?? 1), sy: (st.sy ?? 1) * (v.sy ?? 1) })), xs = []; let X = 0
    for (let i = 0; i < n; i++) { xs.push(X); X += avance(i, qs[i]) * (m[i].hueco ?? 1) + (m[i].aire ?? 0) * st.s }
    const xq = desde(x, R, o.a), x0 = o.fija ? xq : desde(x, X, o.a), cs = []
    for (let i = 0; i < n; i++) { const v = m[i], q = qs[i], w = largo(L[i], q), lx = (v.libre || o.fija ? xq + quieto[i] - (o.fija ? (w - largo(L[i], st)) / 2 : 0) : x0 + xs[i]) + (v.dx ?? 0) * st.s, ly = base + (v.dy ?? 0) * st.s
      cs.push({ x0: lx, x1: lx + w, cx: lx + w / 2, base: ly, w }); if (L[i] === ' ' || (v.o ?? 1) < 0.004 || lx > H + 400 || lx + w < -400 || ly < -400 || ly > H + 900) continue
      if (v.r) { const px = lx + w * (v.px ?? 0.5), py = ly - q.s * (v.py ?? 0.35); g.en(px, py, { r: v.r }, () => pon(g, L[i], lx - px, ly - py, q, { c: v.c ?? o.c, o: (v.o ?? 1) * (o.o ?? 1) })) } else pon(g, L[i], lx, ly, q, { c: v.c ?? o.c, o: (v.o ?? 1) * (o.o ?? 1) }) }
    const p = perfil(T, st); return caja(x0, base - p.top * st.s, x0 + X, base + max(0, p.bot) * st.s, { base, letras: cs, st, quieto: xq, ancho: R })
  }
  // una palabra que entra por corte y suelta el grosor 3 fotogramas después. o: s voz an(ancho máx.) a t0 tf de(peso inicial) c, o cualquier dato de st
  // cajaDe(s, x, y, o) = la misma medida sin dibujar (para tajada, corte y mete)
  const cajaDe = (s, x, y, o = {}) => { const l = lee(s), st = ajusta(l.T, est(o.voz || (l.v ? l.voz : 'fuerte'), { s: o.s ?? 300, ...(o.w && { w: o.w }), ...(o.ancho && { an: o.ancho }) }), o.an ?? 960), w = largo(l.T, st), x0 = desde(x, w, o.a), base = y + st.s * 0.35, p = perfil(l.T, st); return caja(x0, base - p.top * st.s, x0 + w, base + max(0, p.bot) * st.s, { base, st, T: l.T }) }
  const palabra = (g, s, x, y, o = {}) => {
    const t = o.t ?? g.t, l = lee(s), t0 = o.t0 ?? 0, r = cajaDe(s, x, y, o), { st, base } = r
    if (!ya(t, t0) || (o.tf != null && ya(t, o.tf))) return r
    const k = o.seca ? 1 : pr(t, t0 + 0.05, 0.16, 'expo'), q = { ...st, w: mix(min(st.w, o.de ?? st.w * 0.55), st.w, k), an: mix(min(st.an, 95), st.an, k) }, wq = largo(l.T, q)
    pon(g, l.T, desde(x, wq, o.a), base, q, { c: o.c, o: o.o }); return r
  }

  // ══ VOZ ══ subtítulo que actúa cómo se dice. La frase entera ya está apagada; cada palabra se enciende al decirse y la fuerte engorda y empuja.
  // frase: '|' renglón, '#fuerte' '~susurro' '>apurada', 'se·gui·mien·to' salta por sílabas. Lista de frases = una detrás de otra
  // o: s 108 · crece 1,85 · tt [segundo de cada palabra] (en lista de frases, uno por frase) · t0 · dur · modo 'voz'|'pesa' · pend 0,5 · vuelve (la fuerte se desinfla al seguir) · a · an · c · tf
  const voz = (g, x, y, frase, o = {}) => {
    const t = o.t ?? g.t
    if (Array.isArray(frase)) { frase = frase.filter(f => renglones(f).length); if (!frase.length) return caja(x, y, x, y, { fin: 0 }); let a = o.t0 ?? 0.1, k = 0, T0 = a, n = 0; const corrido = typeof o.tt?.[0] === 'number' // tt también puede venir de corrido, sin separar por frase
      const T = frase.map((f, i) => { const L = renglones(f).flat(), r = compas(L, { t0: a, tt: corrido ? o.tt.slice(n, n + L.length) : o.tt?.[i], paso: o.paso }); n += L.length; a = r.fin + (o.pausa ?? 0.3); return r }); T.forEach((r, i) => { if (ya(t, r[0] - 0.12)) { k = i; T0 = r[0] } }); return { ...voz(g, x, y, frase[k], { ...o, tt: T[k], t0: T0 }), i: k, fin: T[T.length - 1].fin } }
    const ws = renglones(frase).flat(), T = compas(ws, o), an = o.an ?? 940, cre = o.crece ?? 1.85, pesa = o.modo === 'pesa', base0 = est('paso', { w: 440 })
    if (!ws.length) return caja(x, y, x, y, { fin: 0 })
    // cuerpo que deja entrar el renglón más ancho con su palabra ya crecida; el que no entra ni achicado un 12 % se parte solo
    const { z, pico, L } = _l(`voz|${frase}|${o.s}|${cre}|${an}|${o.modo}|${!!o.vuelve}`, () => { const z = o.s ?? 108, L = [], pico = ws.map(w => { const T = w.T.replace(/·/g, ''), q = pesa ? est('fuerte', { an: w.v === '#' ? 125 : 105 }) : w.v ? est(w.voz) : base0, s = z * (w.v === '#' ? cre : w.v === '>' ? cre * 0.85 : w.v === '~' ? 0.68 : 1); return ajusta(T, { ...q, s }, an * 0.96) }); let k = 1, i = 0
      const alto = ws.map((w, u) => largo(w.T.replace(/·/g, ''), pico[u])), bajo = ws.map(w => largo(w.T.replace(/·/g, ''), { ...base0, s: z * 0.92 })), ancho = (a, b) => { let s = -0.26 * z, extra = 0; for (let u = a; u < b; u++) { const crece = ws[u].v && !pesa && !o.vuelve; s += 0.26 * z + (crece ? max(alto[u], bajo[u]) : bajo[u]); if (!crece) extra = max(extra, alto[u] - bajo[u]) } return s + extra }
      for (const l of renglones(frase)) { const i0 = i; i += l.length; let a = i0; for (const j of enRenglones(l.length, (p, q) => ancho(i0 + p, i0 + q), an / 0.88, p => !l[p].v && CORTA(l[p].T))) { L.push(ws.slice(a, i0 + j)); k = min(k, an / ancho(a, i0 + j)); a = i0 + j } } avisa(ws.map(w => w.T).join(' '), z * k * 0.92); if (L.length > 3) console.warn(`FRASE LARGA: «${ws.map(w => w.T).join(' ')}» ocupa ${L.length} renglones en voz(): partila en varias frases (lista)`); return { L, z: z * k, pico: pico.map(q => ({ ...q, k: q.s * k / (z * k) })) } })
    const sube = i => CRECE(cl((t - T[i] + 0.04) / (ws[i].v === '>' ? 0.13 : 0.27))), baja = i => i < ws.length - 1 ? CRECE(cl((t - T[i + 1] + 0.06) / 0.27)) : 0
    const env = ws.map((w, i) => pesa ? (ya(t, T[i]) ? 1 - baja(i) : 0) : w.v ? sube(i) * (o.vuelve ? 1 - baja(i) : 1) : 0)
    let n = 0; const filas = L.map(l => { const i0 = n; n += l.length; const kf = max(...l.map((w, j) => w.v === '#' || w.v === '>' || pesa ? env[i0 + j] : 0)), ap = pesa ? 1 : 1 - 0.09 * kf // las vecinas se achican un 9 % y se corren
      const q = l.map((w, j) => { const i = i0 + j, e = env[i], P = pico[i], T = w.T.replace(/·/g, ''), st = w.v === '*' ? { ...est('cursiva'), s: z * 1.12 } : { s: z * mix(w.v === '#' || w.v === '>' ? 1 : ap, P.k, e), w: mix(base0.w, P.w, e), an: mix(base0.an, P.an, e), ls: mix(base0.ls, P.ls, e) }; return { w, i, T, st, an: largo(T, st) } }), esp = 0.25 * z * ap
      return { q, w: q.reduce((a, b) => a + b.an, 0) + esp * (q.length - 1), esp, alto: max(...q.map(v => v.st.s)) } })
    let Y = 0; filas.forEach((f, j) => { f.y = Y += j ? f.alto * 0.74 + z * 0.24 : 0 }); const arriba = filas[0].alto * 0.74, dy = y - (Y - arriba + z * 0.1) / 2
    const vis = o.tf == null || !ya(t, o.tf), c = o.c ?? g.P.tx, cajas = []
    for (const f of filas) { let X = desde(x, f.w, o.a); for (const v of f.q) { const u = t - T[v.i], dicho = ya(u, 0.03), b = f.y + dy
      // ola: baja 0,08 em, sube 0,16 mientras se enciende y vuelve, en medio segundo
      const ola = q => q < -0.12 || q > 0.38 ? 0 : q < 0 ? 0.08 * sin(PI / 2 * pr(q, -0.12, 0.12, 'sua')) : q < 0.17 ? mix(0.08, -0.16, pr(q, 0, 0.17, 'sua')) : mix(-0.16, 0, pr(q, 0.17, 0.21, 'sua'))
      cajas.push({ x0: X, x1: X + v.an, base: b, st: v.st, T: v.T })
      if (vis && !(pesa && !ya(u, 0))) { if (/·/.test(v.w.T)) { const si = v.w.T.split('·'); let i = 0, a = X; si.forEach((s, j) => { const uj = u - j * 0.15, w = largo(s, v.st) + v.st.ls * v.st.s; pon(g, s, a, b + (uj < -0.1 || uj > 0.28 ? 0 : uj < 0 ? 0.1 * sin(PI * (uj + 0.1) / 0.2) : -0.42 * sin(PI * uj / 0.28)) * z, v.st, { c, o: ya(uj, 0.02) ? 1 : o.pend ?? 0.5 }); a += w; i += s.length }) }
        else pon(g, v.T, X, b + (pesa ? 22 * (z / 96) * (1 - pr(u, 0, 0.12)) : ola(u) * z * (v.w.v ? 0.6 : 1)), v.st, { c: v.w.v === '#' && o.ck ? o.ck : c, o: dicho || pesa ? 1 : o.pend ?? 0.5 }) }
      X += v.an + f.esp } }
    const x0 = min(...cajas.map(v => v.x0)), x1 = max(...cajas.map(v => v.x1)); return caja(x0, filas[0].y + dy - arriba, x1, Y + dy + z * 0.2, { palabras: cajas, tt: T, fin: T.fin, st: { s: z } })
  }

  // ══ ESCALÓN ══ bloque de renglones con tamaños de 1 a 6, cada uno con su sangría, encajados en el hueco que deja el anterior (medido sobre la tinta)
  // s: renglones; cada palabra con su marca. o: s cuerpo de la fuerte (260) · s2 de la que acompaña (s/2,7; piso 60) · tam {renglón: cuerpo} · sg [sangrías 0–1] o forma · an ancho del bloque · a · tt
  const FORMAS = { baja: [0, 0.35, 0.8, 0.5, 1], sube: [1, 0.6, 0.15, 0, 0], zig: [0, 1, 0.12, 0.85, 0.3], borde: [0, 0, 0, 0, 0], cuelga: [0.06, 0, 0.94, 0.3, 0.7], monta: [0.75, 0, 0.3, 1, 0.1] }
  const armado = (s, o = {}) => _l('esc|' + JSON.stringify([s, o.s, o.s2, o.tam, o.sg, o.an, o.minimo, o.aire, o.alto, o.voces, o.justo]), () => {
    const L0 = renglones(s); if (!L0.length) return { fs: [], w: 0, y0: 0, y1: 0, h: 0 }; const an0 = o.an ?? 900, S = o.s ?? 260, S2 = o.s2 ?? max(60, S / 2.7), sg = o.justo ? [0] : Array.isArray(o.sg) ? o.sg : FORMAS[o.sg || 'cuelga']
    // un renglón de una sola voz que no entra se parte en varios (misma sangría) en lugar de achicarse; los números de renglón de `sg` y `tam` siguen siendo los escritos
    const L = L0.flatMap((l, i) => { const gr = l.every(w => w.v === '#' || w.v === '>'), ch = !l.some(w => w.v === '#' || w.v === '>'); if (l.length < 2 || !(gr || ch)) return [{ l, i }]; const st = l.map(w => est(w.voz, { s: o.tam?.[i] ?? (gr ? S : w.v === '*' ? S * 0.8 : S2), ...o.voces?.[w.voz], ...(gr && { an: 95 }) })), e = 0.24 * min(...st.map(q => q.s)), an = l.map((w, j) => largo(w.T, st[j])), W = (a, b) => an.slice(a, b).reduce((p, q) => p + q + e, -e); let a = 0
      return enRenglones(l.length, W, an0 * 1.06, j => CORTA(l[j].T)).map((b, j) => { const r = { l: l.slice(a, b), i, sigue: j > 0 }; a = b; return r }) })
    const hace = k => { const an = o.justo ? an0 * k : an0, fs = L.map(({ l, i, sigue }) => { const ws = l.map(w => { const z = (o.tam?.[i] ?? (w.v === '#' || w.v === '>' ? S : w.v === '*' ? S * 0.8 : S2)) * k; return { ...w, st: est(w.voz, { s: z, ...o.voces?.[w.voz] }) } }), esp = 0.24 * min(...ws.map(w => w.st.s))
        let w = ws.reduce((a, q) => a + largo(q.T, q.st), 0) + esp * (ws.length - 1); if (w > an) { const libre = an - esp * (ws.length - 1), fijo = ws.filter(q => !'#>'.includes(q.v) || !q.v).reduce((a, q) => a + largo(q.T, q.st), 0), gr = ws.filter(q => q.v && '#>'.includes(q.v)); if (gr.length && fijo < libre * 0.7) { let an2 = 125, s2 = 1; const cabe = (an, s) => gr.reduce((a, b) => a + largo(b.T, { ...b.st, an: min(b.st.an, an), s: b.st.s * s }), 0) <= libre - fijo; while (an2 > 75 && !cabe(an2, 1)) an2 -= 2.5; while (s2 > 0.1 && !cabe(an2, s2)) s2 -= 0.01; gr.forEach(q => { q.st = { ...q.st, an: min(q.st.an, an2), s: q.st.s * s2 } }) } else ws.forEach(q => { q.st = { ...q.st, s: q.st.s * an / w } }); w = ws.reduce((a, q) => a + largo(q.T, q.st), 0) + esp * (ws.length - 1) }
        // justo: los renglones que quedan cortos crecen hasta el mismo ancho (la fuerte hasta ×2,6; la que acompaña hasta ×1,6)
        let e2 = esp; if (o.justo && w < an) { const f = min(an / w, ws.some(q => q.v === '#' || q.v === '>') ? 2.6 : 1.6); ws.forEach(q => { q.st = { ...q.st, s: q.st.s * f } }); e2 *= f }
        let X = 0; ws.forEach(q => { q.x = X; q.w = largo(q.T, q.st); X += q.w + e2 }); return { ws, w: X - e2, i, sigue } })
      const A = max(o.minimo || 0, ...fs.map(f => f.w)), G = {}; fs.forEach(f => { G[f.i] = max(G[f.i] || 0, f.w) }); fs.forEach(f => { const q = sg[f.i % sg.length] ?? 0; f.der = q > 0.5; f.x = (A - G[f.i]) * cl(q) + (f.der ? G[f.i] - f.w : 0); f.ws.forEach(q => { q.x += f.x }) })
      fs.forEach((f, i) => { if (!i) { f.y = 0; return } let d = -1e9; const zi = max(...f.ws.map(q => q.st.s)); for (let j = 0; j < i; j++) for (const A of fs[j].ws) for (const B of f.ws) { const e = o.aire ?? cl(0.13 * min(A.st.s, B.st.s), 11, 26); d = max(d, fs[j].y + distancia(A, A.x, B, B.x, e)) } f.y = max(d, fs[i - 1].y + zi * (f.sigue ? 0.92 : 0.32)) })
      let y0 = 1e9, y1 = -1e9; fs.forEach(f => f.ws.forEach(q => { const p = perfil(q.T, q.st); y0 = min(y0, f.y - p.top * q.st.s); y1 = max(y1, f.y + p.bot * q.st.s) })); return { fs, w: A, y0, y1, h: y1 - y0 } }
    let r = hace(1); if (o.alto && r.h > o.alto) r = hace(o.alto / r.h); r.fs.forEach(f => avisa(f.ws.map(q => q.T).join(' '), min(...f.ws.map(q => q.st.s)))); return r })
  const escalon = (g, x, y, s, o = {}) => {
    const t = o.t ?? g.t, B = armado(s, o), ws = B.fs.flatMap(f => f.ws), T = compas(ws, { t0: 0, ...o }), X = desde(x, B.w, o.a), Y = o.arriba ? y - B.y0 : y - (B.y0 + B.y1) / 2, out = []; let n = 0
    // pasa: [[segundo, 'los mismos renglones con otras marcas', { s, sg, tam… }], …] — las palabras cambian de voz y todas se corren para hacerse lugar
    const ps = (o.pasa ? (Array.isArray(o.pasa[0]) ? o.pasa : [o.pasa]) : []).filter(v => t > v[0]); let mv = null
    if (ps.length) { const sitio = (A, oo) => { const X = desde(x, A.w, o.a), Y = o.arriba ? y - A.y0 : y - (A.y0 + A.y1) / 2; return A.fs.flatMap(f => f.ws.map(q => ({ x: X + q.x, b: Y + f.y, ...q.st, v: q.v, T: q.T }))) }; let C = sitio(B); for (const [tp, s2, o2] of ps) { const k = CRECE(cl((t - tp) / 0.32)), D = sitio(armado(s2 ?? s, { ...o, ...o2 })); C = C.map((q, i) => { const r = D[i] || q, m = { T: q.T, v: r.v, f: r.f }; for (const c of ['x', 'b', 's', 'w', 'an', 'ls']) m[c] = mix(q[c], r[c], k); return m }) } mv = C }
    if (mv) { mv.forEach((q, i) => { const st = { s: q.s, w: q.w, an: q.an, ls: q.ls, f: q.f }, w = largo(q.T, st), p = perfil(q.T, st); out.push(caja(q.x, q.b - p.top * q.s, q.x + w, q.b + max(0, p.bot) * q.s, { base: q.b, st, T: q.T, v: q.v })); if (ya(t, T[i]) && !(o.tf != null && ya(t, o.tf)) && o.sin !== i) pon(g, q.T, q.x, q.b, st, { c: o.colores?.[i] ?? (q.v === '~' && o.otro ? g.P.ac : q.v === '#' && o.ck ? o.ck : o.c), o: o.o }) }); return caja(min(...out.map(q => q.x0)), min(...out.map(q => q.y0)), max(...out.map(q => q.x1)), max(...out.map(q => q.y1)), { palabras: out, tt: T, fin: T.fin }) }
    for (const f of B.fs) for (const q of f.ws) { const i = n++, u = t - T[i], x0 = X + q.x, b = Y + f.y, p = perfil(q.T, q.st); out.push(caja(x0, b - p.top * q.st.s, x0 + q.w, b + max(0, p.bot) * q.st.s, { base: b, st: q.st, T: q.T, v: q.v })); if (!ya(u, 0) || (o.tf != null && ya(t, o.tf)) || o.sin === i) continue
      const k = '#>'.includes(q.v) && q.v && !o.seca ? pr(u, 0.05, 0.16, 'expo') : 1, st = k < 1 ? { ...q.st, w: mix(480, q.st.w, k), an: mix(min(q.st.an, 95), q.st.an, k) } : q.st // entra por corte en su lugar; el grosor llega 3 fotogramas después
      pon(g, q.T, x0 + (f.der ? q.w - largo(q.T, st) : 0), b, st, { c: o.colores?.[i] ?? (q.v === '~' && o.otro ? g.P.ac : q.v === '#' && o.ck ? o.ck : o.c), o: o.o }) }
    return caja(X, Y + B.y0, X + B.w, Y + B.y1, { palabras: out, tt: T, fin: T.fin })
  }
  // reparto alrededor de la cara: una palabra corta a cada lado, a la altura de los ojos, y la fuerte cruzando el pecho (entra más grande que el cuadro y se asienta)
  const costados = (g, izq, der, pecho, o = {}) => { const t = o.t ?? g.t, tt = o.tt ?? [0, 0.14, 0.4], y = o.y ?? 620, s = o.s2 ?? 92, st = (T, an) => ajusta(T, est('apurada', { s, w: 780, an: 100 }), an)
    ;[[izq, 124, 206], [der, 988, 160]].forEach(([w, x, an], i) => { if (!w || !ya(t, tt[i])) return; const { T } = lee(w), q = st(T, an); avisa(T, q.s, ' al costado (entran 5 letras)'); pon(g, T, x - largo(T, q) / 2, y + q.s * 0.35, q) })
    const { T } = lee(pecho), q = ajusta(T, est('fuerte', { s: o.s ?? 230 }), o.an ?? 900), yp = o.yp ?? 1250, w = largo(T, q), k = 1 + 0.33 * (1 - pr(t, tt[2], 0.6, 'expo')); if (ya(t, tt[2])) g.en(540, yp, { s: k }, () => pon(g, T, -w / 2, q.s * 0.35, q, { c: o.ck })); return caja(540 - w / 2, yp - q.s * 0.4, 540 + w / 2, yp + q.s * 0.4, { base: yp + q.s * 0.35, st: q }) }
  // diálogo sin burbuja: '~lo que dice el otro' en fina (manteca sobre el plano) a la izquierda; lo de la persona, gruesa, a la derecha
  // un turno largo se parte solo en renglones; todo junto no pasa de `alto` (480) para no subir a la cara
  const dialogo = (g, x, y, turnos, o = {}) => { const l = turnos.map(s => { const q = String(s ?? '').replace(/\|/g, ' ').trim(), e = q[0] === '~'; return q.replace(/^~/, '').split(/\s+/).filter(Boolean).map(w => (e ? '~' : SIGNO.test(w) ? '' : '#') + w).join(' ') }).filter(Boolean), z = o.s ?? 170; return escalon(g, x, y, l, { otro: true, sg: l.map(s => s[0] === '~' ? 0 : 1), an: 900, minimo: 900, alto: g.p.sobre ? 480 : 1500, s: z, s2: o.s2 ?? z * 0.62, aire: z * 0.13, ...o }) }
  // cita: lo que dicen los demás, en fina y con comillas colgadas del margen
  const cita = (g, x, y, s, o = {}) => { const st = est('bajito', { s: o.s ?? 112, w: o.w ?? 290 }), L = parte(s, st, o.an ?? 820), lh = st.s * 0.98, t = o.t ?? g.t, T = compas(L.join(' ').split(' '), { t0: 0, ...o }), y0 = y - (L.length - 1) * lh / 2 + st.s * 0.35; let n = 0, w = 0; const c = o.c ?? g.P.ac
    L.forEach((l, i) => { let X = x; l.split(' ').forEach((q, j) => { const { T: s, v } = lee(q), a = v === '#' ? est('fuerte', { s: st.s, an: 105 }) : st, k = n++; if (!i && !j) { if (ya(t, T[0])) pon(g, '«', X - largo('«', st) - st.s * 0.06, y0, st, { c }) } if (ya(t, T[k])) pon(g, s, X, y0 + i * lh, a, { c }); X += largo(s, a); if (i === L.length - 1 && j === l.split(' ').length - 1 && ya(t, T[k])) pon(g, '»', X + st.s * 0.04, y0 + i * lh, st, { c }); w = max(w, X - x); X += st.s * 0.25 }) }); return caja(x, y0 - st.s * 0.74, x + w, y0 + (L.length - 1) * lh + st.s * 0.2, { base: y0, st, fin: T.fin, renglones: L.length }) }

  // ══ PRENSA ══ mayúsculas de borde a borde. Cada renglón nace como una raya abajo, con todo el ancho, y achata a los de arriba; el contorno no se mueve
  const _x = hoja(4, 4).getContext('2d'), tinta = (ch, an) => _b(an + ch, () => { _x.font = `900 200px "Mona ${an}","Mona Sans"`; const m = _x.measureText(ch); return { l: -m.actualBoundingBoxLeft / 200, r: m.actualBoundingBoxRight / 200, u: m.actualBoundingBoxAscent / 200, d: m.actualBoundingBoxDescent / 200, a: m.width / 200 } })
  const CAP = 0.729, LLENA = /[\p{L}\p{N}¿?¡!]/u, COLA = /[QJ]/, TILDE = /[ÁÉÍÓÚÜÑ]/, CORTE = 0.748, CUERPO = 0.9 // CORTE: entre la letra y su tilde
  // un renglón estirado para llenar la caja. El eje de ancho acompaña al alto y ¿ se acorta para entrar en el mismo alto. Con tilde o eñe, la letra ocupa el 90 % y la tilde se aplana en el resto: si se achica todo junto, «FRÍO» se lee «FRíO»
  const fila = (g, s, x0, x1, y, h, o = {}) => {
    // el giro de 1e-9 no se ve: le dice a pruebas/hoja.py que mida otra cosa (tomaba la caja de «¡» y «¿» estirados por un corte)
    s = sinMarcas(s).trim(); if (h < 1.5 || !s) return; const T = s.toLocaleUpperCase('es'), L = [...T], w = o.w ?? 900, ls = o.ls ?? -0.012
    const nat = an => { const a = tinta(L[0], an), z = tinta(L[L.length - 1], an); return M(T, w, an) + ls * (L.length - 1) - a.l - (z.a - z.r) }, n75 = nat(75), n125 = nat(125), quiere = (x1 - x0) * CAP / h, an = round((75 + 50 * cl((quiere - n75) / (n125 - n75))) / 5) * 5, sx = (x1 - x0) / nat(an)
    let X = x0 - tinta(L[0], an).l * sx; L.forEach((ch, i) => { const m = tinta(ch, an), lleva = LLENA.test(ch), alto = lleva ? m.u + (COLA.test(ch) ? 0 : max(0, m.d)) : CAP, k = h / alto, b = y + h - (lleva && !COLA.test(ch) ? max(0, m.d) * k : 0)
      if (TILDE.test(ch) && m.u > CORTE) { const d = max(0, m.d), hb = h * CUERPO, k1 = hb / (CORTE + d), k2 = (h - hb) / (m.u - CORTE), pinta = (y0, a, base, sy) => g.recorta(c => c.rect(X - 400, y0, 2400, a), () => g.en(X, base, { sx: sx / 200, sy: sy / 200, r: 1e-9 }, () => g.txt(ch, 0, -70, { s: 200, w, f: 'w' + an, ls: 0, a: 'i', c: o.c ?? g.P.tx, o: o.o })))
        pinta(y + h - hb, hb + 2, y + h - d * k1, k1); pinta(y - 2, h - hb + 2, y + m.u * k2, k2) }
      else if (ch !== ' ') g.en(X, b, { sx: sx / 200, sy: k / 200, r: 1e-9 }, () => g.txt(ch, 0, -70, { s: 200, w, f: 'w' + an, ls: 0, a: 'i', c: o.c ?? g.P.tx, o: o.o }))
      X += ((i < L.length - 1 ? M(ch + L[i + 1], w, an) - M(L[i + 1], w, an) : m.a) + ls) * sx })
  }
  // o: tt segundo de cada renglón (el primero ya está en el fotograma 0) · x0 x1 y0 y1 caja (a sangre, margen 40) · sep 8 · gana alto del último contra los demás (2,4; 1 = parejos)
  //    lista: todos puestos y crece el activo (tt = cuándo toca cada uno; cierra = segundo en que quedan parejos) · altos [[…]] reparto propio por paso
  const prensa = (g, L, o = {}) => {
    L = (Array.isArray(L) ? L : [L]).flatMap(s => String(s ?? '').split('|')).filter(s => s.trim()); if (!L.length) return caja(o.x0 ?? 40, o.y0 ?? 40, o.x1 ?? 1040, o.y1 ?? 1880, { filas: [], tt: [], pico: 0, fin: 0 }); const t = o.t ?? g.t, n = L.length, x0 = o.x0 ?? 40, x1 = o.x1 ?? 1040, y0 = o.y0 ?? 40, y1 = o.y1 ?? 1880, sep = o.sep ?? 8, gana = o.gana ?? (o.lista ? 4.2 : 2.4), d = o.d ?? 0.25
    const T = o.tt ?? L.map((_, i) => o.lista ? 0.6 + i * 0.6 : i ? 0.12 + i * 0.42 : 0), reparto = j => { const a = o.altos?.[j] ?? L.map((_, i) => o.lista ? (i === j ? gana : 1) : i > j ? 0 : i === j && j === n - 1 && n > 2 ? gana : 1), s = a.reduce((p, q) => p + q, 0); return a.map(v => v / s) }
    let h = o.lista ? L.map(() => 1 / n) : reparto(0); T.forEach((q, j) => { if (!o.lista && !j) return; const k = imprenta(t, q, d); if (k > 0) { const r = reparto(j); h = h.map((v, i) => mix(v, r[i], k)) } }); if (o.cierra != null) { const k = imprenta(t, o.cierra, d); h = h.map(v => mix(v, 1 / n, k)) }
    const gs = h.map((v, i) => i ? sep * cl(v * 14) : 0), al = y1 - y0 - gs.reduce((a, b) => a + b, 0), cajas = []; let Y = y0
    L.forEach((s, i) => { Y += gs[i]; const a = h[i] * al; fila(g, s, x0, x1, Y, a, { w: o.w, c: o.c }); cajas.push(caja(x0, Y, x1, Y + a)); Y += a })
    return caja(x0, y0, x1, y1, { filas: cajas, tt: T, pico: T[n - 1] + d * 0.42, fin: T[n - 1] + d })
  }

  // ══ TINTAS QUE SE DAN VUELTA ══ siempre de un corte, nunca con mezcla
  // tintas(g, [1.4, 2]) cambia fondo y letra en esos segundos y repinta el fondo · { destello: true } dura 4 fotogramas y vuelve. Va en la primera línea de la pieza
  const tintas = (g, tt, o = {}) => { const n = [].concat(tt).filter(q => ya(g.t, q) && (!o.destello || g.t < q + (o.d ?? 4 * F))).length, v = n % 2 === 1; if (v) g.P = o.pal ? PAL[o.pal] : alReves(g.P); if (g._llena && !g.p.sobre) g.fondo(); return v }
  // escenas por corte seco: [{ dib: (t, D) => …, en: 1.2, pal, igual }]. Cada una con su reloj en 0; sin `pal`, la tinta de la letra pasa a ser el fondo de la siguiente (`igual: true` = mismas tintas)
  const cortes = (g, E, o = {}) => { const t = g.t, D = g.D, P = g.P; let k = 0; E.forEach((e, i) => { if (ya(t, e.en ?? 0)) k = i }); const vueltas = E.slice(1, k + 1).filter(e => !e.pal && !e.igual).length, e = E[k], fin = E[k + 1]?.en ?? D; g.P = e.pal ? PAL[e.pal] : vueltas % 2 ? alReves(P) : P; g.t = t - (e.en ?? 0); g.D = fin - (e.en ?? 0); try { if (!g.p.sobre) g.fondo(); e.dib(g.t, g.D) } finally { g.t = t; g.D = D } return k }

  // ══ VERBO ══ la palabra se lee quieta y después cumple UNA acción, solo con sus letras.
  // verbo(g, x, y, 'se va', { gesto, t0: 1, s, voz, cual: índice de la letra, d, lado: 1|-1, an }). Más gestos, a mano con letras()
  const pie = { py: 0 } // gira sobre su pie
  const GESTOS = {
    // la letra se va caminando y las demás cierran el hueco
    seva: c => i => { if (i !== c.cual) return; const p = c.d ?? 0.115, u = max(0, c.u / p), j = floor(u), f = u - j, k = j + pr(f, 0, 0.75, 'sua'); return c.u <= 0 ? {} : { libre: true, dx: c.lado * 0.36 * k, dy: -0.05 * abs(sin(PI * f)), r: c.lado * (0.05 + 0.09 * (j % 2 ? 1 : -1) * sin(PI * f)), ...pie, hueco: 1 - pr(c.u, 0, 0.3, 'lin') } },
    // llega cuando el renglón ya se había cerrado, y se le hace lugar
    tarde: c => i => { if (i !== c.cual) return; const k = pr(c.u, 0, 0.34, 'io5'); return { o: c.u > 0 ? 1 : 0, hueco: pr(c.u, 0.04, 0.24, 'io5'), dx: c.lado * 3.2 * (1 - k), r: 0.1 * c.lado * sin(PI * k), ...pie } },
    // una letra se cae de costado y queda acostada en la línea
    tumba: c => i => { if (i !== c.cual) return; const k = pr(c.u, 0, 0.34, 'in2'), b = c.u > 0.34 ? 5 * G * sin(PI * cl((c.u - 0.34) / 0.16)) : 0; return { r: c.lado * (k * PI / 2 - b), py: 0, px: c.lado > 0 ? 1 : 0, dx: -0.3 * k * c.lado, aire: k * 0.4 } },
    // caen de a una fuera del cuadro
    caen: c => (i, n) => { const j = c.orden === 'azar' ? floor(rnd(i, 4) * n) : c.lado > 0 ? n - 1 - i : i, k = max(0, c.u - j * (c.d ?? 0.09)); return { dy: 14 * k * k, r: (rnd(i, 2) - 0.5) * 5 * k * k } },
    // todo cae al piso (o.piso, en y) y se vuelve a armar igual, letra por letra
    decero: c => i => { const h = (c.piso ?? c.y + c.s * 1.35) - c.y - c.s * 0.35, a = pr(c.u, i * 0.025, 0.2 + 0.16 * Math.sqrt(max(0.2, h / 400)), 'in2'), b = pr(c.u, 1 + i * 0.055, 0.32, 'io5'), k = a * (1 - b); return { dy: k * (h / c.s + 0.1 * rnd(i, 1)), r: k * (rnd(i, 5) - 0.5) * 3, dx: k * (rnd(i, 8) - 0.5) * 0.36, py: 0.27 } },
    // el espacio entre letras se estira hasta los márgenes, sin frenar
    estira: c => (i, n) => i < n - 1 ? { aire: pr(c.u, 0, c.d ?? 1.1, 'lin') * ((c.anMax - c.w) / (n - 1)) / c.s } : {},
    // aire que viaja por la palabra: donde pasa, abre lugar
    acordeon: c => (i, n) => { const u = c.u / (c.d ?? 1.1) * (n + 3) - 2 - i; return { aire: 0.42 * Math.exp(-u * u / 1.6) } },
    // salto en ola: la letra se agranda, sube y las vecinas le abren
    ola: c => (i, n) => { const j = c.lado > 0 ? i : n - 1 - i, e = sin(PI * cl((c.u - j * 0.04) / 0.36)); return { s: 1 + 0.42 * e, dy: -0.3 * e, aire: 0.05 * e } },
    // el volumen recorre la palabra
    grito: c => (i, n) => { const k = pr(c.u, i * (c.d ?? 0.06), 0.45, 'expo'); return { w: mix(290, 900, k), an: mix(85, c.an, k), s: mix(0.78, 1, k) } },
    // al revés: se va quedando sin voz
    apaga: c => (i, n) => { const k = pr(c.u, (n - 1 - i) * (c.d ?? 0.09), 0.5, 'sua'); return { w: mix(c.st.w, 200, k), an: mix(c.st.an, 90, k) } },
    // torcidas que se alinean, una por una
    alinea: c => i => { const k = pr(c.u, i * 0.055, 0.25, 'io5'); return { r: (1 - k) * (rnd(i, 6) > 0.5 ? 1 : -1) * (0.16 + 0.22 * rnd(i, 7)), dy: (1 - k) * (rnd(i, 9) - 0.5) * 0.3 } },
    desordena: c => i => { const k = pr(c.u, i * 0.03, 0.22, 'io5'); return { r: k * (rnd(i, 6) - 0.5) * 0.5, dy: k * (rnd(i, 9) - 0.5) * 0.26 } },
    // salen disparadas para arriba, salteadas
    dispara: c => (i, n) => { const orden = [...Array(n).keys()].sort((a, b) => rnd(a, 3) - rnd(b, 3)).indexOf(i), u = c.u - orden * 0.13; if (u <= 0) return; const v = u / 0.25; return { libre: true, o: v < 1 ? 1 : 0, dy: -7.2 * v * (1 - 0.45 * v) * 0.55, dx: 0.25 * v, s: max(0.02, 1 - v * 0.85), hueco: 1 - pr(u, 0, 0.28, 'lin') } },
    // una letra engorda y empuja a todas hacia los bordes
    infla: c => i => i === c.cual ? { w: 900, an: mix(c.st.an, 125, pr(c.u, 0, 0.2)), sx: 1 + (c.d ?? 0.75) * CRECE(cl(c.u / 0.45)) } : { an: mix(c.st.an, 75, CRECE(cl(c.u / 0.45))), w: mix(c.st.w, 600, CRECE(cl(c.u / 0.45))) },
    // desaparecen las vocales y nadie cierra el hueco
    vocales: c => (i, n, ch) => ({ o: /[aeiouáéíóúü]/i.test(ch) && ya(c.u, 0) ? 0 : 1 }),
    // se amontonan contra un borde
    amontona: c => (i, n) => { const k = pr(c.u, (c.lado > 0 ? n - 1 - i : i) * 0.03, 0.3, 'io5'); return { aire: -0.075 * k, r: k * (i % 2 ? 1 : -1) * (0.07 + 0.13 * rnd(i, 4)), an: mix(c.st.an, 75, k), dx: c.lado * k * (c.d ?? 0) } },
    // aplastada, como un suspiro: baja y se ensancha
    aplasta: c => () => { const k = CRECE(cl(c.u / 0.5)); return { sy: mix(1, 0.42, k), sx: mix(1, 1.08, k), an: mix(c.st.an, min(125, c.st.an + 12), k) } },
    // se hunde detrás de su propia línea · asoma: se asoma, se esconde y vuelve
    hunde: c => { c.corta = 1 - pr(c.u, 0, 0.1); return () => ({ dy: (c.d ?? 0.44) * CRECE(cl(c.u / 0.5)) }) },
    asoma: c => { c.corta = pr(c.u, 1.22, 0.08); const k = 1.1 - 0.8 * pr(c.u, 0, 0.2, 'io5') + 0.8 * pr(c.u, 0.6, 0.14, 'io5') - 1.1 * pr(c.u, 1.1, 0.22, 'io5'); return () => ({ dy: k }) },
    // se vacía desde la última letra
    borra: c => (i, n) => { const v = ya(c.u, (n - 1 - i) * (c.d ?? 0.05)); return i > (c.queda ?? -1) && v ? { o: 0, hueco: 0 } : {} },
    // la letra se repite y empuja
    insiste: c => () => ({}),
  }
  const LUGAR = { aplasta: 0.82, tumba: 0.86, acordeon: 0.68, ola: 0.8, infla: 0.92, alinea: 0.94, desordena: 0.94 } // cuánto del ancho puede ocupar quieta para que el gesto no se salga
  const verbo = (g, x, y, s, o = {}) => {
    const t = o.t ?? g.t, l = lee(s), anMax = o.an ?? 960, st = ajusta(l.T, est(o.voz || (l.v ? l.voz : 'fuerte'), { s: o.s ?? 360, ...(o.w && { w: o.w }), ...(o.ancho && { an: o.ancho }) }), anMax * (LUGAR[o.gesto] ?? 1)), n = [...l.T].length, c = { t, u: t - (o.t0 ?? 1), n, st, s: st.s, an: st.an, w: largo(l.T, st), anMax, y, piso: o.piso, lado: o.lado ?? 1, d: o.d, orden: o.orden, queda: o.queda, cual: o.cual == null ? n - 1 : o.cual < 0 ? n + o.cual : o.cual }
    let q = st; if (o.gesto === 'estira') { q = est('apurada', { s: st.s, w: st.w }); q = ajusta(l.T, q, anMax * 0.62); c.st = q; c.s = q.s; c.w = largo(l.T, q) }
    if (o.gesto === 'insiste') { // la misma palabra, cada vez más cerca, a corte
      const pasos = o.pasos || [0.34, 0.6, 1], T = o.tt || pasos.map((_, i) => i * 0.62); let i = 0; T.forEach((v, j) => { if (ya(t, v)) i = j }); const z = { ...st, s: st.s * pasos[i], w: mix(420, st.w, i / (pasos.length - 1)), an: st.an }; return letras(g, l.T, x, y, z, null, { a: o.a, c: o.c }) }
    const fn = GESTOS[o.gesto] ? GESTOS[o.gesto](c) : o.gesto, b = y + st.s * 0.35, va = () => letras(g, l.T, x, y, q, fn, { a: o.a, c: o.c, o: o.o, fija: o.fija ?? /^(decero|alinea|desordena|caen|vocales)$/.test(o.gesto) })
    if (c.corta == null) return va(); let r; g.recorta(q => q.rect(-W, b - st.s * 1.4, W * 3, st.s * (1.4 + 0.3 * c.corta)), () => { r = va() }); return r
  }
  // envoltorios: sirven para cualquier dibujo. `c` es la caja que devolvió la ayuda
  // tajada(g, cajaDe(…), { t0, letras: [4, 6], hacia: [0, 1] }, fn): le sacan una porción vertical (desde la letra 4 hasta antes de la 6), que se suelta y se va; `cierra` (s después) junta lo que quedó
  const tajada = (g, c, o, fn) => { const u = g.t - (o.t0 ?? 1), h = (o.incl ?? 0.04) * c.h, L = [...c.T || ''], xl = i => c.x0 + largo(L.slice(0, i).join(''), c.st) - 0.01 * c.st.s, a = o.letras ? xl(o.letras[0]) : c.x0 + c.w * (o.de ?? 0.62), b = o.letras ? xl(o.letras[1]) : a + c.w * (o.an ?? 0.16); if (u <= 0) return fn(); const k = pr(u, 0, 0.45, 'expo'), s = pr(u, o.sale ?? 0.75, 0.3, 'in2'), z = o.cierra ? pr(u, o.cierra, 0.28, 'io5') * (b - a) : 0, T = c.y0 - 60, B = c.y1 + 60, zona = (p, q) => r => { r.moveTo(p + h, T); r.lineTo(q + h, T); r.lineTo(q - h, B); r.lineTo(p - h, B); r.closePath() }, hx = o.hacia?.[0] ?? 0, hy = o.hacia?.[1] ?? 1
    g.en(z / 2, 0, {}, () => g.recorta(zona(-W, a), fn)); g.en(-z / 2, 0, {}, () => g.recorta(zona(b, W * 2), fn)); g.en(hx * (c.h * k + 1500 * s), hy * ((o.lejos ?? 1.06) * c.h * k + 1700 * s), {}, () => g.recorta(zona(a + 3, b - 3), fn)) }
  // corte(g, caja, { t0, ang, abre: 117, resto: 24 }, fn): partida por una recta. Las mitades llegan corridas y no terminan de encajar; con `separa` está entera y se parte
  const corte = (g, c, o, fn) => { const k = pr(g.t, o.t0 ?? 0, 0.45, 'expo'), res = o.resto ?? 24, v = o.separa ? (ya(g.t, o.t0 ?? 0) ? (o.abre ?? 90) * k : 0) : mix(o.abre ?? 117, res, k); if (v < 0.5) return fn(); const a = o.ang ?? -0.12, cy = c.cy + (o.dy ?? 0) * c.h, m = 1600, mitad = s => g.en(s * v * 0.5 * cos(a), s * v * 0.5 * sin(a), {}, () => g.recorta(q => { const e = [[-m, 0], [m, 0], [m, s * m], [-m, s * m]].map(([x, y]) => [c.cx + x * cos(a) - y * sin(a), cy + x * sin(a) + y * cos(a)]); e.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath() }, fn)); mitad(-1); mitad(1) }

  // ══ RELEVO ══ la frase se queda y cambia una parte. `[]` marca el hueco; al cambiar, el hueco se abre o se cierra y corre al resto
  // relevo(g, x, y, '¿quién|[]?', ['contesta', 'sigue'], { por, tt: [segundo de cada cambio], s, s2, a, an, sg })
  // por: 'corte' · 'tacha' (tachón de imprenta y la nueva sale de adentro) · 'barrido' (bloque macizo que pasa) · 'tambor' (gira y frena en la última) · 'letra' (cambian solo las letras distintas) · 'borra' (se borra y se escribe)
  const tachon = (g, c, k, o = {}) => { if (k <= 0) return; const z = c.st?.s ?? c.h, e = (o.grueso ?? 0.13) * z * (o.alto ?? 1), l = 0.045 * z * (o.alto ?? 1), x0 = c.x0 - 0.07 * z, w = (c.x1 - c.x0 + 0.14 * z) * k, y = (c.base ?? c.y1) - (o.y ?? 0.27) * z; if (e < 0.5) return; luz(g, q => g.rect(x0, y - e / 2 - l, w, e + 2 * l, 0, q)); g.rect(x0, y - e / 2, w, e, 0, o.c ?? g.P.tx) }
  const comun = (a, b) => { const A = [...a], B = [...b]; let i = 0; while (i < min(A.length, B.length) && A[i] === B[i]) i++; let j = 0; while (j < min(A.length, B.length) - i && A[A.length - 1 - j] === B[B.length - 1 - j]) j++; return [i, j] }
  const relevo = (g, x, y, frase, ops, o = {}) => {
    ops = ops?.length ? ops.map(q => lee(q).T) : ['']; frase = String(frase ?? ''); if (!frase.includes('[]')) frase += '|[]'
    // lo fijo va a S/2,6 si comparte renglón con el hueco, y a S/1,7 si tiene renglón propio: pesa casi como lo que cambia, y así un relevo no se confunde con un escalón
    const t = o.t ?? g.t, por = o.por || 'corte', S = o.s ?? 210, an = o.an ?? 940, tt = o.tt ?? ops.slice(1).map((_, i) => 1.1 + i * 0.95)
    // el cuerpo es el mismo para todas; las largas van más angostas
    const R = _l('rel|' + JSON.stringify([frase, ops, S, o.s2, an, o.voz, o.sg, o.aire]), () => { const v0 = o.voz || 'fuerte', chica = s => min(o.s2 ?? S / 2.6, max(min(60, s), (o.s2 ?? S / 2.6) * s / S))
      let S2p = o.s2 ?? max(60, S / 1.7); const arma = () => frase.split('|').map((l, i) => [l.trim(), i]).filter(q => q[0]).flatMap(([l, i]) => { if (l.includes('[]')) { const [a, b] = l.split('[]').map(z => z.trim()), v = lee(a).voz; return [{ hay: true, i, a: sinMarcas(a), b: sinMarcas(b), voz: v, sig: /^[?!.,…»]+$/.test(b), abre: /^[¿¡«]+$/.test(a) }] }
        const v = lee(l).voz, st = est(v, { s: lee(l).v && !'~*'.includes(lee(l).v) ? S : S2p }), T = sinMarcas(l), w = largo(T, st); let q = st, ps = [T]; if (w > an) { if (w * 0.8 <= an) q = { ...st, s: st.s * an / w }; else if (T.includes(' ')) for (const f of [0.8, 0.65, 0.5]) { q = { ...st, s: max(min(st.s, 60), st.s * f) }; ps = parte(T, q, an); if (ps.length < 3) break } else q = ajusta(T, st, an) } return ps.map((a, j) => ({ a, st: q, i, sigue: j > 0 })) })
      const hueco = arma().filter(f => f.hay), ancho = (f, q, s, an) => { const st = est(v0, { s, an }), z = chica(s); return largo(q, st) + (f.a ? (f.abre ? largo(f.a, st) + 0.03 * s : largo(f.a, est(f.voz, { s: z })) + 0.24 * z) : 0) + (f.b ? (f.sig ? largo(f.b, st) + 0.03 * s : largo(f.b, est('paso', { s: z })) + 0.24 * z) : 0) }, entra = (q, s, w) => hueco.every(f => ancho(f, q, s, w) <= an)
      let s = S; while (s > 20 && !ops.every(q => entra(q, s, 75))) s *= 0.96
      const sts = ops.map(q => { const st = est(v0, { s }); while (st.an > 75 && !entra(q, s, st.an)) st.an -= 2.5; return st }), S2 = chica(s); if (o.s2 == null) S2p = max(60, min(S2p, s * 0.72)) // si el hueco tuvo que achicarse, lo fijo también
      const filas = arma(); filas.forEach(f => { if (f.hay) f.st = est(f.voz, { s: S2 }); else avisa(f.a, f.st.s) }); avisa(frase, s, ' en el hueco (dale un renglón propio con «|»)', 100)
      // renglones: líneas base que sirven para todas las opciones, así nada salta de alto
      let Y = 0; const ys = filas.map((f, i) => { if (!i) return 0; let d = 0; const de = q => q.hay ? ops.map((T, j) => ({ T, st: sts[j] })) : [{ T: q.a, st: q.st }]; if (f.sigue || !f.hay && !filas[i - 1].hay && f.st.s === filas[i - 1].st.s) return Y += f.st.s * 0.95; for (const A of de(filas[i - 1])) for (const B of de(f)) { const e = perfil(A.T, A.st).bot * A.st.s + perfil(B.T, B.st).top * B.st.s; d = max(d, e + (o.aire ?? 0.09) * min(A.st.s, B.st.s)) } return Y += d }); return { filas, ys, sts, s, S2, stB: est('paso', { s: S2 }) } }), S2 = R.S2
    let j = 0; tt.forEach((q, i) => { if (i < ops.length - 1 && ya(t, q)) j = i + 1 }); const u = j ? t - tt[j - 1] : 1e3, sig = j < ops.length - 1 ? tt[j] - t : 1e3, wDe = i => largo(ops[i], R.sts[i]), Y0 = y - (R.ys[R.ys.length - 1] - R.s * 0.7) / 2; let cajaH = null
    // ancho del hueco: se corre en 5 fotogramas. En el tambor, junto con el freno
    const lento = por === 'tambor' ? 0.1 : 0.085, wH = por === 'tambor' ? largo(ops[ops.length - 1], R.sts[ops.length - 1]) : j ? mix(por === 'borra' ? 0 : wDe(j - 1), wDe(j), pr(u, 0, lento, 'out5')) : wDe(0)
    R.filas.forEach((f, i) => { const b = Y0 + R.ys[i]; const sg = (o.sg?.[f.i] ?? 0) * an; if (!f.hay) { if (ya(t, o.t0 ?? 0)) pon(g, f.a, desde(x, largo(f.a, f.st), o.a) + sg, b, f.st, { c: o.c }); return }
      const stX = R.sts[j], pega = 0.03 * R.s, A = f.a ? { T: f.a, st: f.abre ? stX : f.st } : null, B = f.b ? { T: f.b, st: f.sig ? stX : R.stB } : null, esp = 0.24 * S2, wa = A ? largo(A.T, A.st) + (f.abre ? pega : esp) : 0, wb = B ? largo(B.T, B.st) + (f.sig ? pega : esp) : 0
      let w = wH; const T = ops[j], st = R.sts[j]
      if (por === 'borra' && sig < 1e2) { const m = [...T].length, d0 = 0.28 + m * 0.034, q = cl(floor((d0 - sig) / 0.034 + 1e-6), 0, m); if (sig < d0) w = largo([...T].slice(0, m - q).join(''), st) } if (por === 'borra' && j) w = largo([...T].slice(0, 1 + floor(u / 0.07 + 1e-6)).join(''), st)
      const X0 = desde(x, wa + w + wb, o.a) + sg, X = X0 + wa; if (A && ya(t, o.t0 ?? 0)) pon(g, A.T, X0, b, A.st, { c: o.c }); if (B && ya(t, o.t0 ?? 0)) pon(g, B.T, X + w + (f.sig ? pega : esp), b, B.st, { c: f.sig ? o.ck ?? o.c : o.c })
      const p = perfil(T, st), cj = cajaH = caja(X, b - p.top * st.s, X + w, b + max(0, p.bot) * st.s, { base: b, st }), q = { c: o.ck ?? o.c }, xm = b - 0.27 * st.s
      if (por === 'corte') { const k = j ? pr(u, 0.03, 0.14, 'expo') : 1; pon(g, T, X, b, { ...st, w: mix(560, st.w, k) }, q) }
      else if (por === 'tacha') { // cruza 0,2 s, espera 0,3, la vieja se aplasta en el tachón y la nueva se abre desde ahí
        const apl = j < ops.length - 1 ? pr(sig, 0, 0.1, 'lin') : 1, abre = j ? pr(u, 0, 0.17, 'expo') : 1, sy = max(0.02, min(apl, abre)); g.en(X, xm, { sy }, () => pon(g, T, 0, b - xm, st, q)); if (j < ops.length - 1 && sig < 0.62) tachon(g, cj, pr(-sig, -0.62, 0.2, 'io5'), q); if (j && u < 0.12) tachon(g, cj, 1, { ...q, alto: 1 - pr(u, 0, 0.12) }) }
      else if (por === 'barrido') { const d = 0.1, y0 = b - 0.78 * R.s, al = 0.99 * R.s, v = sig < d ? [0, 1 - sig / d] : u < d ? [u / d, 1] : null; pon(g, T, X, b, st, q); if (v) { const a = cj.x0 - 0.06 * R.s, l = max(w, sig < d ? 0 : wDe(j)) + 0.12 * R.s; luz(g, z => g.rect(v[0] ? a + l * v[0] : a, y0, l * (v[1] - v[0]), al, 0, z)); g.rect(a + l * v[0], y0, l * (v[1] - v[0]), al, 0, q.c ?? g.P.tx) } }
      else if (por === 'letra') { if (!j || u > 0.2) pon(g, T, X, b, st, q); else { const [i0, i1] = comun(ops[j - 1], T), L = [...T]; letras(g, T, X, b - st.s * 0.35, st, (i, n) => { if (i < i0 || i >= n - i1) return; const k = pr(u, 0.02, 0.15, 'expo'); return { w: mix(400, st.w, k), dy: -0.12 * (1 - k) } }, { a: 'i', ...q }); void L } }
      else if (por === 'borra') { const n = [...T].length; let m = n; if (j) m = min(n, 1 + floor(u / 0.07 + 1e-6)); if (sig < 0.28 + n * 0.034) m = min(m, n - cl(floor((0.28 + n * 0.034 - sig) / 0.034 + 1e-6), 0, n)); pon(g, [...T].slice(0, m).join(''), X, b, st, q) }
      else if (por === 'tambor') { // avanza por casillas y frena: los últimos tres pasos duran 6, 9 y 14 fotogramas (de 30)
        const n = ops.length, tot = (o.vueltas ?? 2) * n + n - 1, fin = o.fin ?? 2; let a = fin, p = tot; for (let k = tot; k > 0; k--) { const d = k === tot ? 0.3 : k === tot - 1 ? 0.2 : k === tot - 2 ? 0.14 : 0.085; if (t >= a) { p = k; break } a -= d; p = k - 1 } const ua = t - a, e = p === tot && t < fin ? 0 : 1, paso = pr(t < fin ? ua : t - fin, 0, 0.07, 'out'), al = 1.02 * R.s, kf = pr(t, fin + 0.06, 0.16, 'expo'); void e
        g.recorta(z => z.rect(X - 300, b - 0.86 * R.s, w + 700, 1.12 * R.s), () => { for (let k = p - 1; k <= p; k++) { if (k < 0) continue; const T = ops[k % n], s0 = R.sts[k % n], ultima = k === tot, q0 = { ...s0, w: ultima ? mix(620, s0.w, kf) : 620, an: ultima ? s0.an : 85 }, dy = (k - p + 1 - (p === 0 ? 1 : paso)) * al; pon(g, T, X + (o.a === 'c' || !o.a ? (w - largo(T, q0)) / 2 : o.a === 'd' ? w - largo(T, q0) : 0), b + dy, q0, q) } }) }
    }); return caja(cajaH.x0, Y0 - R.s, cajaH.x1, Y0 + R.ys[R.ys.length - 1] + R.s * 0.2, { hueco: cajaH, i: j, tt, st: R.sts[j] })
  }
  // barre(g, caja, t0): bloque macizo del color de la letra que pasa en 0,2 s y tapa todo justo en t0. Va después de dibujar: palabra(g, ya(t, 1.2) ? 'ahora' : 'después', …); barre(g, c, 1.2)
  const barre = (g, c, t0, o = {}) => { const d = o.d ?? 0.1, u = g.t - t0; if (u >= -d && u < d) { const m = o.m ?? 14, l = c.x1 - c.x0 + 2 * m, a = u < 0 ? 0 : u / d, b = u < 0 ? 1 + u / d : 1; g.rect(c.x0 - m + l * a, c.y0 - m, l * (b - a), c.y1 - c.y0 + 2 * m, 0, o.c ?? g.P.tx) } return u >= 0 }

  // ══ BANDA ══ franja maciza de lado a lado, recta, que se abre desde una línea. Es un fondo que entra: el texto aparece por corte y los bordes lo recortan
  // cinta = la pieza suelta: pinta y recorta entre y0 e y1 con las tintas `pal`
  const cinta = (g, y0, y1, pal, fn) => { if (y1 - y0 < 0.5) return; const P = g.P, ll = g._llena; g.P = typeof pal === 'string' ? PAL[pal] : pal || (g.p.sobre ? PAL.manteca : alReves(P)); g._llena = true; try { g.rect(-W, y0, W * 3, y1 - y0, 0, g.P.bg); if (fn) g.recorta(q => q.rect(-W, y0, W * 3, y1 - y0), () => fn(g.P)) } finally { g.P = P; g._llena = ll } }
  // banda(g, { y: 1288, al: 356, pal, t0, tf (se cierra), llena (tapa el cuadro en 5 fotogramas) }, texto | caja => …)
  // texto = renglones de escalón, con tt; sin tt, la chica entra a los 0,4 s y la grande a 1,1
  const banda = (g, o, que) => {
    const t = o.t ?? g.t, t0 = o.t0 ?? 0.1, y = o.y ?? 1288, al = o.al ?? 356; let k = pr(t, t0, 0.7, 'out'); if (o.tf != null) k *= 1 - pr(t, o.tf, 0.4, 'out'); let y0 = y - al * k / 2, y1 = y + al * k / 2; if (o.llena != null) { const q = pr(t, o.llena, 5 * F * 2 * 0.5 + 0.04, 'inout'); y0 = mix(y0, 0, q); y1 = mix(y1, H, q) }
    const c = caja(0, y - al / 2, W, y + al / 2, { y0v: y0, y1v: y1, k }); cinta(g, y0, y1, o.pal, P => { if (typeof que === 'function') return que(c, P); if (que == null) return; const L = Array.isArray(que) ? que : [que]; c.texto = escalon(g, o.x ?? (o.a === 'i' ? 64 : o.a === 'd' ? 1016 : 540), y, L, { an: 952, s: o.s ?? 230, s2: o.s2 ?? 84, alto: al - 72, sg: o.sg ?? 'borde', ...o, y: undefined, tt: o.tt ?? (() => { const n = renglones(L).map(l => l.length), a = []; n.forEach((m, i) => { for (let j = 0; j < m; j++) a.push(t0 + (i ? 0.95 + (i - 1) * 0.4 : 0.4) + j * 0.13) }); return n.length < 2 ? a.map(v => v) : a })(), tf: undefined, t0: undefined }) }); return c
  }
  // la banda se parte en dos y cada mitad lleva su idea: partida(g, { t0, parte: 1.2, y, al, sep, pales: [a, b] }, dibEntera, dibArriba, dibAbajo) — cada dib recibe su caja
  const partida = (g, o, antes, A, B) => { const t = g.t, y = o.y ?? 1290, al = o.al ?? 356, tp = o.parte ?? 1.3, u = t - tp; if (u < 0) return banda(g, { ...o, y, al, pal: o.pales?.[0] ?? o.pal }, antes); const k = pr(u, 0, 0.22, 'expo'), s = (o.sep ?? 26) * k / 2, c = o.crece ?? 0, y0 = y - al / 2 - c * k, y1 = y + al / 2 + c * k, z = o.tf != null ? pr(t, o.tf, 0.4) : 0, a0 = mix(y0, (y0 + y - s) / 2, z), a1 = mix(y - s, (y0 + y - s) / 2, z), b0 = mix(y + s, (y1 + y + s) / 2, z), b1 = mix(y1, (y1 + y + s) / 2, z); cinta(g, a0, a1, o.pales?.[0] ?? o.pal, () => A(caja(0, y0, W, y - s))); cinta(g, b0, b1, o.pales?.[1] ?? o.pales?.[0] ?? o.pal, () => B(caja(0, y + s, W, y1))) }
  // tiras apiladas, una por renglón: tiras(g, ['contestá', 'seguí'], { y0: 1100, al: 132, tt, pales, activo }) cada una se abre desde su borde de arriba
  const tiras = (g, L, o = {}) => { const t = g.t, y0 = o.y0 ?? 1096, al = o.al ?? 132, tt = o.tt ?? L.map((_, i) => 0.1 + i * 0.6), ps = o.pales ?? ['manteca', 'manteca-n', 'manteca']; return L.map((s, i) => { const y = y0 + i * al, k = pr(t, tt[i], 0.5, 'expo') * (o.tf != null ? 1 - pr(t, o.tf + (L.length - 1 - i) * 0.05, 0.25) : 1), l = lee(s), st = ajusta(l.T, est(l.v ? l.voz : 'fuerte', { s: o.s ?? al * 0.86 }), 960); avisa(l.T, st.s); cinta(g, y, y + al * k + (k > 0.99 ? 0.6 : 0), ps[i % ps.length], () => { if (ya(t, tt[i] + 0.1)) pon(g, l.T, desde(o.a === 'd' ? 1020 : o.a === 'c' ? 540 : 60, largo(l.T, st), o.a || 'i') + (o.sg?.[i] ?? 0) * 960, y + al / 2 + st.s * 0.27, st) }); return caja(0, y, W, y + al) }) }

  // ══ LISTAS Y NÚMEROS ══
  // apila(g, x, y, items, { s: 190, s2: 84, tt, an, todas, cierra }): el activo va ancho y grueso; lo ya dicho baja a paso y se junta. y = borde de arriba (o centro con { medio: true })
  const apila = (g, x, y, L, o = {}) => {
    if (!L?.length) return caja(x, y, x, y, { items: [], tt: [], fin: 0 }); const t = o.t ?? g.t, S = o.s ?? 190, S2 = o.s2 ?? 84, an = o.an ?? 920, tt = o.tt ?? L.map((_, i) => 0.1 + i * 0.75), q = L.map(s => lee(s)), g0 = q.map(l => ajusta(l.T, est('fuerte', { s: S }), an)), s = min(...g0.map(v => v.s)), chico = q.map(l => ajusta(l.T, est('paso', { s: S2 }), an))
    const k = L.map((_, i) => CRECE(cl((t - tt[i]) / 0.24)) * (i < L.length - 1 ? 1 - CRECE(cl((t - tt[i + 1]) / 0.24)) : 1) * (o.cierra != null ? 1 - CRECE(cl((t - o.cierra) / 0.24)) : 1)), vis = L.map((_, i) => o.todas || ya(t, tt[i])), alto = L.map((_, i) => vis[i] ? mix(S2, s, k[i]) * (o.lh ?? 0.94) : 0), tot = alto.reduce((a, b) => a + b, 0), out = []; let Y = o.medio ? y - tot / 2 : y
    q.forEach((l, i) => { avisa(l.T, chico[i].s); Y += alto[i]; if (!vis[i]) return; const G0 = { ...g0[i], s }, st = { s: mix(chico[i].s, s, k[i]), w: mix(450, G0.w, k[i]), an: mix(100, G0.an, k[i]), ls: mix(-0.035, G0.ls, k[i]) }, w = largo(l.T, st), X = desde(x, w, o.a || 'i'), b = Y - st.s * 0.16; pon(g, l.T, X, b, st, { c: k[i] > 0.5 ? o.ck ?? o.c : o.c, o: o.todas && t < tt[i] ? 0.45 : 1 }); out.push(caja(X, b - st.s * 0.74, X + w, b + st.s * 0.2, { base: b, st, k: k[i] })) })
    return caja(x, o.medio ? y - tot / 2 : y, x + an, Y, { items: out, tt, fin: tt[tt.length - 1] + 0.3 })
  }
  // numero(g, x, y, { de, hasta, t0, s, pasos: [segundos entre cambios], uni }): cambia a golpes, angosta mientras corre; el último llega ancho y grueso
  const numero = (g, x, y, o = {}) => { const t = o.t ?? g.t, de = o.de ?? 1, a = o.hasta ?? 3, n = abs(a - de), sg = sign(a - de) || 1, ps = o.pasos, t0 = o.t0 ?? 0.7; let i = 0, q = t0; for (let j = 0; j < n; j++) { if (ya(t, q)) { i = j + 1; if (i < n) q += ps ? ps[min(j, ps.length - 1)] : j > n - 4 ? 0.24 : 0.12 } } const u = t - q, fin = i === n, k = fin ? pr(u, 0.04, 0.18, 'expo') : 0, T = String(o.formato ? o.formato(de + sg * i) : de + sg * i), st0 = ajusta(String(o.formato ? o.formato(a) : a), est('fuerte', { s: o.s ?? 620 }), o.an ?? 900), st = { ...st0, w: mix(700, st0.w, k), an: mix(75, st0.an, k), ls: -0.05 }, w = largo(T, st), X = desde(x, w, o.a), b = y + st.s * 0.35; pon(g, T, X, b, st, { c: o.ck }); return caja(X, b - st.s * 0.73, X + w, b, { base: b, st, n: de + sg * i, llego: fin, fin: q }) }
  // hora o contador del mecanismo, en Geist Mono: hora(g, 540, 300, '21:47', { s: 120, tt: { 1.2: '21:48' } })
  const hora = (g, x, y, s, o = {}) => { const t = g.t; let T = s; for (const q of Object.keys(o.tt || {}).map(Number).sort((a, b) => a - b)) if (ya(t, q)) T = o.tt[q]; if (!ya(t, o.t0 ?? 0)) return; const z = o.s ?? 120, w = V9.mide(T, { s: z, f: 'm', ls: -0.04 }), X = desde(x, w, o.a); g.txt(T, X, y, { s: z, f: 'm', ls: -0.04, a: 'i', c: o.c ?? g.P.tx }); return caja(X, y - z * 0.36, X + w, y + z * 0.36, { base: y + z * 0.35 }) }
  // flecha de trazo recto, del grosor de la letra (Mona Sans no trae → ni ←)
  const flecha = (g, x0, y0, x1, y1, o = {}) => { const k = pr(g.t, o.t0 ?? 0, 0.2, 'io5'), e = o.e ?? 22, a = Math.atan2(y1 - y0, x1 - x0), X = mix(x0, x1, k), Y = mix(y0, y1, k), p = e * 2.1, c = g.c; if (k <= 0) return; c.save(); c.strokeStyle = o.c ?? g.P.tx; c.lineWidth = e; c.lineCap = 'butt'; c.lineJoin = 'miter'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(X - cos(a) * e * 0.6, Y - sin(a) * e * 0.6); c.moveTo(X + p * cos(a + 2.36), Y + p * sin(a + 2.36)); c.lineTo(X, Y); c.lineTo(X + p * cos(a - 2.36), Y + p * sin(a - 2.36)); c.stroke(); c.restore() }

  // ══ ESPACIO, MÁSCARA Y SALIDAS ══
  // acostado(g, fn, { lado }): lo de adentro se dibuja en un lienzo de 1920 × 1080 girado un cuarto de vuelta: la palabra larga corre a lo alto. x = 0 abajo (lado 1, se lee subiendo) o arriba (lado -1); y = 0 a la izquierda (o a la derecha)
  const acostado = (g, fn, o = {}) => { const l = o.lado ?? 1; g.en(l > 0 ? 0 : W, l > 0 ? H : 0, { r: -l * PI / 2 }, fn) }
  // sangra(g, fn): la letra se sale del cuadro a propósito. No cambia el dibujo: solo evita el aviso CORTADO de pruebas/hoja.py (por el giro de 1e-9)
  const sangra = (g, fn) => g.en(0, 0, { r: 1e-9 }, fn)
  // plano(g, 'id', w, h, c => dibujo quieto, { rx | ry, y, x, z }): el dibujo impreso sobre una pared (ry) o un piso (rx), con perspectiva exacta. Se dibuja una sola vez por id
  const plano = (g, id, w, h, fn, o = {}) => { const P = g.P, sp = g.sprite('pl:' + id + P.bg, w, h, fn, o.nit ?? 1.3), p = cam3({ rx: o.rx || 0, ry: o.rx ? 0 : o.ry || 0, cx: o.x ?? 540, cy: o.y ?? 960, d: o.d ?? 1500, f: o.d ?? 1500 }), z = o.z ?? 0, n = 200, ex = 2.5 / g.k; for (let i = 0; i < n; i++) { if (o.rx) { const a = i / n * h, b = (i + 1) / n * h, A = p(0, a - h / 2 + (o.corre || 0), z), B = p(0, b - h / 2 + (o.corre || 0), z), s = (A[2] + B[2]) / 2; if (B[3] < -1300 || B[1] < -50 || A[1] > H + 50) continue; const e = min(ex, h - b), q = (B[1] - A[1]) / (b - a); g.corte(sp, 0, a, w, b - a + e, A[0] - w * s / 2, A[1], w * s, B[1] - A[1] + e * q) } else { const a = i / n * w, b = (i + 1) / n * w, A = p(a - w / 2 + (o.corre || 0), 0, z), B = p(b - w / 2 + (o.corre || 0), 0, z), s = (A[2] + B[2]) / 2; if (A[3] < -1300 || B[0] < -50 || A[0] > W + 50) continue; const e = min(ex, w - b), q = (B[0] - A[0]) / (b - a); g.corte(sp, a, 0, b - a + e, h, A[0], A[1] - h * s / 2, B[0] - A[0] + e * q, h * s) } } }
  // ventana(g, forma, dentro): lo de `dentro` se ve solo a través de lo que dibuja `forma` (letras)
  const ventana = (g, forma, dentro) => enCapa(g, c => { forma(c); c.globalCompositeOperation = 'source-atop'; const ll = g._llena; g._llena = true; dentro(c); g._llena = ll })
  // punto más grueso de la tinta de una palabra → [x, y, radio] en em desde (borde izquierdo, línea base)
  const grueso = (T, st) => { const w = round(cl(st.w, 200, 900) / 10) * 10, an = round(cl(st.an, 75, 125) / 5) * 5; return _p('gr|' + w + '|' + an + '|' + T, () => { const z = 100, n = min(1600, ceil(largo(T, { ...st, w, an, s: z, sx: 1 })) + 60); cP.setTransform(1, 0, 0, 1, 0, 0); cP.clearRect(0, 0, 1600, 240); cP.font = `${w} ${z}px "Mona ${an}","Mona Sans"`; cP.letterSpacing = (st.ls ?? 0) * z + 'px'; cP.fillStyle = '#000'; cP.textBaseline = 'alphabetic'; cP.fillText(T, 30, 160)
    const d = cP.getImageData(0, 0, n, 240).data, D = new Int16Array(n * 240); let r = [0, 0, 0]; for (let y = 1; y < 240; y++) for (let x = 1; x < n; x++) if (d[(y * n + x) * 4 + 3] > 200) { const v = 1 + min(D[(y - 1) * n + x], D[y * n + x - 1], D[(y - 1) * n + x - 1]); D[y * n + x] = v; if (v > r[2]) r = [x, y, v] } return [(r[0] - r[2] / 2 - 30) / z, (r[1] - r[2] / 2 - 160) / z, r[2] / 2 / z] }) }
  // mete(g, cajaDe(…), { t0, d }, fn): la cámara se mete por el trazo más grueso de la palabra hasta que su tinta llena el cuadro; después devuelve true (seguí con las tintas al revés)
  const mete = (g, c, o, fn) => { const [a, b, r] = grueso(c.T, c.st), x = c.x0 + a * c.st.s, y = c.base + b * c.st.s, k = pr(g.t, o.t0 ?? 1, o.d ?? 0.45, 'in'); if (k >= 1) { g.rect(-W, -H, W * 3, H * 3, 0, o.c ?? g.P.tx); return true } const s = (1150 / (r * c.st.s)) ** k; g.en(mix(x, 540, k), mix(y, 960, k), { s }, () => g.en(-x, -y, {}, fn)); return false }
  // pisa(g, A, B): dos palabras que se cruzan a propósito; donde se tocan sale el tono de sobreimpresión (g.P.b)
  const pisa = (g, A, B) => { A(); B(); const P = g.P; enCapa(g, c => { A(); c.globalCompositeOperation = 'source-atop'; g.P = { ...P, tx: P.b, ac: P.b }; try { B() } finally { g.P = P } }) }
  // sale(g, { t0, modo, y, x }, fn) modos: corte · guillotina (los bordes se cierran sobre la línea y) · achata (se aplasta en y) · lado (se va de costado, acelerando) · cerca (crece y corta)
  const sale = (g, o, fn) => { const t = g.t, u = t - o.t0, m = o.modo || 'corte', y = o.y ?? 960, x = o.x ?? 540; if (u < 0 && m !== 'cerca') return fn(); if (m === 'corte') return
    if (m === 'guillotina') { const k = 1 - pr(u, 0, 0.4), h = (o.al ?? 900) / 2 * k; if (h > 0.5) g.recorta(q => q.rect(-W, y - h, W * 3, h * 2), fn) } else if (m === 'achata') { const k = 1 - imprenta(t, o.t0, 0.25); if (k > 0.003) g.en(0, y, { sy: k }, () => g.en(0, -y, {}, fn)) } else if (m === 'lado') { const k = pr(u, 0, 0.26, 'in'); if (k < 1) g.en((o.lado ?? 1) * 1300 * k, 0, {}, fn) } else if (u < 0.0) g.en(x, y, { s: alCorte(t, o.t0) }, () => g.en(-x, -y, {}, fn)) }

  Object.assign(K, { TINTAS, VOZ, GESTOS, FORMAS, alReves, bz, ya, imprenta, cae, pasa, alCorte, temblor, compas, est, lee, renglones, remarca, largoT: largo, pon, ajusta, parte, perfil, letras, palabra, voz, armado, escalon, costados, dialogo, cita, fila, prensa, tintas, cortes, verbo, tajada, corte, tachon, relevo, barre, cinta, banda, partida, tiras, apila, numero, hora, flecha, acostado, sangra, sinMarcas, plano, ventana, mete, cajaDe, grueso, pisa, sale, enCapa, caja })
  for (const n in K) { if (V9[n] !== undefined) console.error('kit: ya existe V9.' + n); else V9[n] = K[n] }
}
