// Estudio: junta las tres colecciones en un mismo video y deja usar cualquier animación como material.
//   estudio({ kit, formato, audio, letras }, V9 => { V9.pieza('mi-video', 'mias', { hold: 8 }, (g, t, p, D) => { … }) })
// Suma a `g`:  g.animacion(nombre, o) · g.capa(kit, def, fn, o) · g.video(ruta, x, y, w, h, o).  Guía: ../GUIA.md
//
// Cómo está hecho: cada colección tiene su propio motor (motor.js cargado otra vez, con su kit encima). Los kits leen la
// variable global V9 mientras pintan, así que cada pintada pone la suya y al terminar devuelve la que había.
window.ESTUDIO = (() => {
  const RAIZ = new URL('../', document.currentScript.src).href, Q = new URLSearchParams(location.search), RENDER = Q.get('render') === '1'
  const COL = { x: 'explica', t: 'textos', r: 'redes' }, FORMATOS = { '9:16': [1080, 1920], '4:5': [1080, 1350], '1:1': [1080, 1080], '16:9': [1920, 1080] }
  const { min, max, abs, round, floor, hypot, PI } = Math

  // ── Cargar de a uno: mientras un archivo carga, window.V9 es el motor que se está armando
  let cola = Promise.resolve(), letras = {}
  const enFila = fn => { const p = cola.then(fn); cola = p.catch(() => { }); return p }
  const baja = src => new Promise((ok, mal) => { const s = document.createElement('script'); s.src = src; s.onload = () => { s.remove(); ok() }; s.onerror = () => { s.remove(); mal(Error('no encuentro ' + decodeURI(src))) }; document.head.append(s) })
  const una = (mapa, id, fn) => { if (!mapa.has(id)) mapa.set(id, fn()); return mapa.get(id) }

  // Lo que falta para pintar un fotograma (piezas, fotos, cuadros de video) se pide mientras se pinta y seek() espera a que llegue
  const pedidos = new Map(), listo = new Map(); let pend = new Set(), fallas = []
  const pide = (id, fn) => { if (listo.has(id)) return listo.get(id); pend.add(una(pedidos, id, () => fn().then(v => { listo.set(id, v) }, e => { fallas.push(e.message || String(e)) }))) }

  // ── Letras propias: { '*': 'letras/Mia.woff2', k: 'Arial Black' } — clave de letra (o '*', todas) → archivo o familia instalada
  const familias = new Map(), familia = v => una(familias, v, async () => { if (!/\.(woff2?|ttf|otf)$/i.test(v)) return v; const n = 'Propia ' + familias.size, f = new FontFace(n, `url("${new URL(v, document.baseURI).href}")`, { weight: '100 900' }); await f.load().catch(() => { throw Error('no pude cargar la letra ' + v) }); document.fonts.add(f); return n })

  // ── Cambiar colores que una pieza trae escritos por dentro: { '#f6c62f': '#6d2437' }. Se cambian al pintar, así que vale para cualquier animación
  let tintes = null; const anotados = new Map(), anota = v => { v = v.toLowerCase(); if (/^#[0-9a-f]{6}$/.test(v)) anotados.set(v, (anotados.get(v) || 0) + 1) }
  const largo6 = v => { const h = v.toLowerCase(); return h.length === 4 ? '#' + [...h.slice(1)].map(x => x + x).join('') : h }
  const normal = c => { const q = {}; for (const [a, b] of Object.entries(c || {})) { if (![a, b].every(v => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v))) throw Error(`colores: «${a}» → «${b}»; los dos van como #rrggbb`); q[largo6(a)] = largo6(b) } return Object.keys(q).length ? q : null }
  let puesto = false; const vigila = () => { if (puesto) return; puesto = true; const cambia = v => { if (typeof v !== 'string' || v[0] !== '#') return v; if (ESTUDIO.anota) anota(v); return tintes?.[largo6(v)] || v }
    for (const k of ['fillStyle', 'strokeStyle', 'shadowColor']) { const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, k); Object.defineProperty(CanvasRenderingContext2D.prototype, k, { ...d, set(v) { d.set.call(this, cambia(v)) } }) }
    const pon = CanvasGradient.prototype.addColorStop; CanvasGradient.prototype.addColorStop = function (k, v) { return pon.call(this, k, cambia(v)) } }

  // ── Motores
  const MOTORES = new Map(), LISTAS = new Map(), ARCHIVOS = new Map()
  const nuevoMotor = (kit, tam, color) => enFila(async () => {
    if (color) vigila(); window.V9_TAM = tam; window.V9_TINTES = tintes = color; await baja(RAIZ + 'comun/motor.js'); const I = window.V9; if (kit) await baja(`${RAIZ}${kit}/kit.js`); delete window.V9_TAM; delete window.V9_TINTES; tintes = null
    const con = fn => function (...a) { const v = window.V9, q = tintes; window.V9 = I; tintes = color; try { return fn.apply(this, a) } finally { window.V9 = v; tintes = q } }, P = I.Lienzo.prototype, pinta = P.pinta, suelta = P.suelta
    P.pinta = con(function (t, mb) { t *= this.p.velocidad || 1; this.tc = t; return pinta.call(this, t, mb) }); P.suelta = function () { this._hijos?.forEach(h => h.suelta()); return suelta.call(this) }
    I.crea = con(I.crea); I.con = con; I.kit = kit; P.motor = I; Object.assign(P, METODOS)
    for (const [k, v] of Object.entries(letras)) I.cambiaLetra(k, await familia(v))
    await I.lista(); return I
  })
  const motor = (kit, colores) => { const color = normal(colores); return una(MOTORES, kit + JSON.stringify(color), () => nuevoMotor(kit, undefined, color)) }
  const lista = kit => una(LISTAS, kit, () => enFila(async () => { await baja(`${RAIZ}${kit}/lista.js`); return window.V9_LISTA }))
  // la pieza de una colección, con su archivo ya cargado: { I, T }
  const trae = async (n, colores) => { const kit = COL[n[0]], L = n[1] === '-' && kit ? await lista(kit) : null; if (!L?.de[n]) throw Error(`no existe la animación «${n}»; búscala con: uv run render.py --buscar "…"`)
    const I = await motor(kit, colores), f = `${RAIZ}${kit}/piezas/${L.de[n]}`; await una(ARCHIVOS, f + JSON.stringify(normal(colores)), () => enFila(async () => { window.V9 = I; tintes = normal(colores); try { await baja(f) } finally { tintes = null } })); return { I, T: I.TODAS[n] } }

  // ── Colocar un lienzo adentro de otro. x, y = centro · w, h = caja · ajuste: 'llena' recorta, 'entra' deja aire · fx, fy = qué parte se ve al recortar (0 a 1)
  const TALLAS = [180, 360, 540, 720, 1080, 1620, 2160, 3240]
  const lugar = (g, o, an, al, ajuste) => { const { W, H } = g.motor, w = o.w ?? (o.h ? o.h * an / al : W), h = o.h ?? (o.w ? o.w * al / an : H), x = o.x ?? W / 2, y = o.y ?? H / 2, k = (o.ajuste || ajuste) === 'llena' ? max(w / an, h / al) : min(w / an, h / al); return { x, y, w, h, x0: x - w / 2, y0: y - h / 2, x1: x + w / 2, y1: y + h / 2, dw: an * k, dh: al * k } }
  const estampa = (g, im, b, o, vis = 1) => { const c = g.c, a = (o.o ?? 1) * vis; if (a <= 0.002) return; c.save(); c.translate(b.x, b.y); if (o.giro) c.rotate(o.giro * PI / 180); c.globalAlpha *= min(1, a); if (o.mezcla) c.globalCompositeOperation = o.mezcla
    const f = [o.filtro, o.b > 0 && `blur(${(o.b * g.k).toFixed(2)}px)`].filter(Boolean).join(' '); if (o.r || b.dw > b.w + 0.5 || b.dh > b.h + 0.5) { c.beginPath(); c.roundRect(-b.w / 2, -b.h / 2, b.w, b.h, o.r || 0); c.clip() }
    if (f) c.filter = f; c.imageSmoothingQuality = 'high'; c.drawImage(im, -b.w / 2 + (b.w - b.dw) * (o.fx ?? 0.5), -b.h / 2 + (b.h - b.dh) * (o.fy ?? 0.5), b.dw, b.dh); c.restore() }
  const talla = (g, dw) => { const m = g.c.getTransform(), q = dw * hypot(m.a, m.b) * 0.985; return TALLAS.find(z => z >= q) || TALLAS.at(-1) }
  // reloj de algo que entra en `desde`: el corte se decide con el centro del fotograma, para que el desenfoque de movimiento no lo mezcle con el vecino
  const reloj = (g, o, dura) => { const desde = o.desde || 0, v = o.velocidad ?? 1, T = abs(g.t - g.tc) < 0.02 ? g.tc : g.t, fin = o.hasta ?? (dura === Infinity || o.queda || o.repite || o.tiempo != null || v <= 0 ? Infinity : desde + (dura - (o.empieza || 0)) / v); if (T < desde - 1e-6 || T >= fin - 1e-6) return null
    const u = max(0, g.t - desde), vis = min(o.entra ? min(1, u / o.entra) : 1, o.sale && fin < Infinity ? max(0, min(1, (fin - g.t) / o.sale)) : 1); let t = o.tiempo == null ? (o.empieza || 0) + u * v : typeof o.tiempo === 'function' ? o.tiempo(u) : o.tiempo; if (dura < Infinity) t = o.repite ? ((t % dura) + dura) % dura : min(t, dura - 0.001); return { t: max(0, t), vis } }
  const hijo = (g, id, px, I, T, props) => { const M = g._hijos ||= new Map(); id += '|' + px; let h = M.get(id); if (!h) { if (M.size > 30) { const [k, x] = M.entries().next().value; x.suelta(); M.delete(k) } const cv = I.hoja(px, round(px * I.H / I.W)); h = new I.Lienzo(cv, T, props); M.set(id, h) } return h }
  let hondo = 0
  const anida = (n, fn) => { if (++hondo > 6) { hondo = 0; throw Error(`«${n}» se incluye a sí misma`) } try { return fn() } finally { hondo = max(0, hondo - 1) } }

  const METODOS = {
    // cualquier animación, de cualquier colección o de este mismo archivo, como una capa más. Devuelve su caja, o null si en este momento no se ve
    animacion(n, o = {}) {
      const X = this.motor.TODAS[n] ? { I: this.motor, T: this.motor.TODAS[n] } : pide('a:' + n + JSON.stringify(o.colores || 0), () => trae(n, o.colores)); if (!X) return null
      const { I, T } = X, props = { ...T.def, ...o.props, ...(o.pal ? { pal: o.pal, acento: undefined } : {}), ...(o.sinFondo ? { sobre: true } : {}) }, R = reloj(this, o, props.hold / (props.velocidad || 1)); if (!R) return null
      const b = lugar(this, o, I.W, I.H, props.sobre ? 'entra' : 'llena'), h = hijo(this, `${n}|${o.id || ''}|${JSON.stringify(o.props || 0)}${JSON.stringify([o.pal || 0, o.colores || 0])}${!!o.sinFondo}`, talla(this, b.dw), I, T, props)
      anida(n, () => h.pinta(R.t)); estampa(this, h.cv, b, o, R.vis); return b
    },
    // dibuja con las ayudas de otra colección: fn(h, K, t), con h su lienzo de 1080×1920 y K su V9
    capa(kit, def, fn, o = {}) {
      const I = pide('m:' + kit + JSON.stringify(o.colores || 0), () => Object.values(COL).includes(kit) ? motor(kit, o.colores) : Promise.reject(Error(`no existe el kit «${kit}»: explica, textos o redes`))); if (!I) return null
      const R = reloj(this, o, Infinity); if (!R) return null; const props = { ...I.DEFECTO, deriva: 0, sobre: true, hold: this.D, ...def }, b = lugar(this, o, I.W, I.H, 'entra')
      const h = hijo(this, `capa ${kit}|${o.id || ''}|${JSON.stringify([def, o.colores || 0])}`, talla(this, b.dw), I, { n: 'capa', fam: '', def: props }, props); h.def.draw = (g, t) => fn(g, I, t); anida('capa', () => h.pinta(R.t)); estampa(this, h.cv, b, o, R.vis); return b
    },
    // un video (o su cara, o su pantalla) recortado para llenar la caja. x, y = esquina de arriba a la izquierda, como g.foto
    video(ruta, x = 0, y = 0, w = this.motor.W, h = this.motor.H, o = {}) {
      const R = reloj(this, o, Infinity); if (!R) return null; const im = cuadro(ruta, R.t); if (!im) return null
      const b = lugar(this, { ajuste: o.ajuste, x: x + w / 2, y: y + h / 2, w, h }, im.naturalWidth || im.videoWidth, im.naturalHeight || im.videoHeight, 'llena'); estampa(this, im, b, o, R.vis); return b
    },
  }

  // ── Video: al sacar el archivo, render.py entrega los cuadros exactos; en la vista previa se usa el reproductor del navegador
  const VIDEOS = new Map(), TROZO = 60
  const cuadro = (ruta, t) => {
    const url = new URL(ruta, document.baseURI).href
    if (!RENDER) { const v = una(VIDEOS, url, () => { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.onerror = () => fallas.push('no puedo abrir ' + ruta); v.src = url; return v }); if (v.readyState < 2) return null; const q = min(t, (v.duration || 1e9) - 0.05); if (ESTUDIO.corre) { if (v.paused) v.play().catch(() => { }); if (abs(v.currentTime - q) > 0.2) v.currentTime = q } else { v.pause(); if (abs(v.currentTime - q) > 0.02 && !v.seeking) { v.currentTime = q; v.onseeked = () => ESTUDIO.repinta?.() } } return v }
    const m = pide('v:' + url, () => window.__video(url, -1)); if (!m) return null; const i = min(m.n - 1, max(0, floor(t * m.fps + 1e-3))), z = floor(i / TROZO), id = `c:${url}:${i}`, d = pide(`z:${url}:${z}`, () => window.__video(url, z)); if (!d) return null
    const im = pide(id, async () => { const im = new Image(); im.src = d[min(i - z * TROZO, d.length - 1)]; await im.decode(); return im }); if (im) { m.usados ||= []; if (m.usados.at(-1) !== id) m.usados.push(id); while (m.usados.length > 24) { const q = m.usados.shift(); if (!m.usados.includes(q)) { listo.delete(q); pedidos.delete(q) } } } return im
  }

  // ── Abrir: una pieza de una colección (p) o un archivo propio (.js)
  let cabecera = null
  window.estudio = (c, fn) => { cabecera = typeof c === 'function' ? { fn: c } : { ...c, fn } }
  const abre = async (p, props = {}, otra) => {
    const E = ESTUDIO; let I, n
    if (E.anota) vigila()
    if (/\.js$/i.test(p)) {
      const roto = new Promise((_, mal) => addEventListener('error', e => mal(Error(`${e.message} (línea ${e.lineno})`)), { once: true })); await Promise.race([baja(p), roto]); if (!cabecera?.fn) throw Error('el archivo tiene que llamar a estudio({ … }, V9 => { … })')
      const { kit = '', formato = '9:16', fn } = cabecera, tam = Array.isArray(formato) ? formato : FORMATOS[formato]; if (!tam) throw Error(`formato «${formato}»: usa ${Object.keys(FORMATOS).join(', ')} o [ancho, alto]`); if (tam.some(v => !(v > 0) || v % 2)) throw Error('el ancho y el alto tienen que ser números pares'); if (kit && !Object.values(COL).includes(kit)) throw Error(`kit «${kit}»: usa explica, textos o redes, o quítalo`)
      letras = { ...cabecera.letras, ...props.letras }; for (const f of [].concat(cabecera.usa || [])) await enFila(() => baja(new URL(f, document.baseURI).href)); const color = normal({ ...cabecera.colores, ...props.colores }); I = await nuevoMotor(kit, tam, color); if (!kit) I.DEFECTO.deriva = 0; const antes = new Set(Object.keys(I.TODAS))
      // archivos hechos con --copiar: del original solo se registra la pieza elegida, con su nombre nuevo
      I.solo = (de, como) => { const pieza = I.pieza; I.pieza = (m, fam, def, draw) => { if (m === de) pieza(como, 'mias', def, draw); else if (!/^[xtr]-/.test(m)) pieza(m, fam, def, draw) } }
      I.con(fn)(I); const N = Object.keys(I.TODAS).filter(x => !antes.has(x)); if (!N.length) throw Error('el archivo no registró ninguna animación con V9.pieza(…)'); n = otra || N.at(-1); if (!I.TODAS[n]) throw Error(`no hay ninguna «${n}» en el archivo; hay: ${N.join(', ')}`); E.piezas = N; E.audio = cabecera.audio
    } else { letras = props.letras || {}; ({ I } = await trae(p, props.colores)); n = p }
    delete props.letras; delete props.colores; E.I = I; E.n = n; E.props = { ...I.TODAS[n].def, ...props }; E.D = E.props.hold / (E.props.velocidad || 1); E.W = I.W; E.H = I.H; E.sobre = !!E.props.sobre; await I.fotos(E.props); return E
  }
  // dice en qué línea del archivo se rompió
  const donde = e => { const m = String(e.stack || '').split('\n').find(l => /\.js:\d+/.test(l) && !/comun\/(estudio|motor)\.js/.test(l))?.match(/([^/]+\.js):(\d+)/); if (m && !/línea/.test(e.message)) e.message += ` (${decodeURI(m[1])}, línea ${m[2]})`; return e }
  // pinta el fotograma t y espera lo que falte, hasta que esté completo
  const seek = async (g, t, mb) => { for (let i = 0; i < 60; i++) { pend = new Set(); try { g.pinta(min(t, ESTUDIO.D - 0.001), mb) } catch (e) { throw donde(e) } if (fallas.length) throw Error([...new Set(fallas)].join(' · ')); if (!pend.size) return; await Promise.all(pend) } throw Error('hay algo que no termina de cargar') }
  // el fotograma t encima de una toma, como va a quedar en el video. toma: { ruta, w, h, en, desde }
  const encima = async (c, cv, t, toma, x, y, w, h) => { if (toma) { let im; for (let i = 0; i < 9 && !im; i++) { pend = new Set(); im = cuadro(toma.ruta, max(0, toma.en + t - toma.desde)); if (fallas.length) throw Error(fallas[0]); await Promise.all(pend) } c.drawImage(im, x, y, w, h) } const k = min(w / cv.width, h / cv.height); c.drawImage(cv, x + (w - cv.width * k) / 2, y + (h - cv.height * k) / 2, cv.width * k, cv.height * k) }
  const foto = async (t, toma, ancho) => { const { I, W, H } = ESTUDIO, w = toma?.w || ancho, h = toma?.h || round(w * H / W), S = I.hoja(w, h), k = min(w / W, h / H), cv = I.hoja(round(W * k), round(H * k)), g = I.crea(cv, ESTUDIO.n, ESTUDIO.props), c = S.getContext('2d'); await seek(g, t, 8); await encima(c, cv, t, toma, 0, 0, w, h); return S.toDataURL('image/png').split(',')[1] }
  // n fotogramas repartidos en una sola imagen, con su segundo escrito: para revisar el movimiento de un vistazo
  const hoja = async (n, desde = 0, hasta = ESTUDIO.D, toma) => { const { I, W, H, D } = ESTUDIO, [aw, ah] = toma ? [toma.w, toma.h] : [W, H], col = min(n, aw > ah ? 4 : 6), fil = Math.ceil(n / col), w = aw > ah ? 440 : 270, h = round(w * ah / aw), q = min(w / W, h / H), S = I.hoja(col * (w + 8) + 8, fil * (h + 34) + 8), c = S.getContext('2d'), cv = I.hoja(round(W * q * 2), round(H * q * 2)), g = I.crea(cv, ESTUDIO.n, ESTUDIO.props); c.fillStyle = '#26282d'; c.fillRect(0, 0, S.width, S.height); c.font = '600 18px system-ui'
    for (let i = 0; i < n; i++) { const t = min(D - 0.02, desde + (hasta - desde) * (n > 1 ? i / (n - 1) : 0.5)), x = 8 + i % col * (w + 8), y = 8 + floor(i / col) * (h + 34); await seek(g, t, 1); c.fillStyle = ESTUDIO.sobre ? '#565b66' : '#000'; c.fillRect(x, y, w, h); c.imageSmoothingQuality = 'high'; await encima(c, cv, t, toma, x, y, w, h); c.fillStyle = '#fff'; c.fillText(t.toFixed(2) + ' s', x + 2, y + h + 20) } return S.toDataURL('image/png').split(',')[1] }
  // qué colores usa, del más usado al menos: para saber qué poner en `colores`
  const usados = async () => { const { I } = ESTUDIO, cv = I.hoja(270, 480), g = I.crea(cv, ESTUDIO.n, ESTUDIO.props); for (let i = 0; i < 16; i++) await seek(g, ESTUDIO.D * i / 16, 1); const P = Object.entries(g.P).filter(([k, v]) => typeof v === 'string' && v[0] === '#'); return [...anotados].sort((a, b) => b[1] - a[1]).map(([c, n]) => [c, n, P.filter(p => p[1].toLowerCase() === c).map(p => p[0])]) }
  // unos fotogramas en chico (bytes en base64), para comparar dos versiones de lo mismo
  const huella = async (ts, w = 108) => { const { I, W, H } = ESTUDIO, cv = I.hoja(w, round(w * H / W)), g = I.crea(cv, ESTUDIO.n, ESTUDIO.props), R = []; for (const k of ts) { await seek(g, k * ESTUDIO.D, 1); const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let q = ''; for (let i = 0; i < d.length; i += 4096) q += String.fromCharCode(...d.subarray(i, i + 4096)); R.push(btoa(q)) } g.suelta(); return R }
  return { abre, seek, hoja, foto, usados, huella, donde, trae, motor, fallas: () => fallas, RENDER, corre: false, anota: Q.has('anota') }
})()
