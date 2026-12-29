# CÁMARA FIJA: chats, DMs e historias

> Ayudas de este kit, con un ejemplo de cada una, y las medidas con las que se hizo la colección. Son un punto de partida: para lo tuyo cambia colores, letras, medidas y composición sin pedir permiso. Se usan en un archivo con `kit: 'redes'`, o desde cualquier otro con `g.capa('redes', …)` (ver `../GUIA.md`).

Comedia seca filmada con trípode adentro del teléfono. El componente de la app es exacto y se porta como en la app; lo que se dirige es el encuadre, la luz, la hora y el silencio antes del remate. Motor: `../GUIA.md`. Ejemplos: `piezas/00-muestras.js` (una pieza por modo).

**Se reconoce por:** una sola voz, Inter apretada y en minúscula, sin punto final · un renglón de sistema agrandado que hace de narrador («jueves», «visto», «23:47», «Julián salió del grupo») · la palabra clave seleccionada con el azul del teléfono y sus dos tiradores, una vez por pieza · burbujas que suben, frenan y se quedan quietas · cortes secos · una espera actuada, un vacío, un remate de 1 a 3 palabras.

## Modos

| Modo | Qué es | Para qué | Paletas |
|---|---|---|---|
| **Vidrio** (`sobre: true`) | Un componente clavado en el pecho o arriba de la cabeza. Entra de borroso a nítido en su sitio; lo que cambia es lo que dice | gancho, ilustrar mientras habla | `vidrio` `vidrio-dm` |
| **Mesa de luz** | Noche a pantalla completa: hora enorme, un mensaje corto, lo demás vacío. La espera la actúan las tildes, el encabezado o la hora | el problema, la historia | `noche` `noche-dm` `amanecer` `amanecer-dm` `mediodia` `mediodia-dm` `domingo` |
| **Borrador** | Macro del campo de escribir, a pantalla completa (letra de 168 a 200): duda, borra, sale otra cosa. O el mensaje mantenido apretado con el resto borroso. Sobre tu video ya es Vidrio | lo que alguien piensa y no manda | `campo` `campo-noche` `campo-dm` `campo-dm-noche` |
| **Ventana** | Historia, reel o comentarios como una ventana sobre negro o un color pleno. Adentro actúa una pieza nativa, llevada por un dedo, 5–12° de giro. Único modo con rotulador y Caveat | comentarios, encuestas, vida diaria | `negro` `negro-wa` `negro-oscuro` `azul` `gris` `crema` |
| **Montón** | Un elemento repetido hasta que la cantidad es el chiste, con un hueco exacto para la frase. Sale vaciándose de golpe | el volumen, el caos | `verde` `verde-hondo` `azul` `crema` `gris` |
| **Reparto** | Plano general quieto: burbujas que actúan sin ojos ni boca, con peso, distancia y postura; decorado mínimo que se descubre tarde | el lead que espera, el setter que no siguió | `escena` `escena-dm` `escena-noche` `escena-domingo` |

La paleta trae el tema (`claro` `oscuro` `vidrio`) y la app (`wa` `ig`): un componente toma sus colores solo. Se pisa con `{ app: 'ig', tema: 'oscuro' }` en sus opciones. Verde de WhatsApp o azul de DM, uno por pieza.

## Medidas

| Qué | Valor |
|---|---|
| Duración | 3 a 8 s; hasta 4 burbujas; una espera; vacío 0,5–1 s; remate; 0,8 s sin nada en movimiento (1,4–2 en Mesa de luz) |
| Lectura quieta | 0,9–1,6 s por mensaje, siempre desparejo |
| Letra | se lee: 52 px o más (en chat 76–110; titular 110–300; hora 340–380). Nada bajo 44: lo que no se lee, renglón mudo |
| Burbuja (`seca`) | sube 103 px en 0,38 s, opaca, sin rebote; el chat se corre en 0,28 s |
| Foco (`foco`, la de `sobre`) | opacidad 0,26 s, nítido a los 0,5 s; sale en 0,36 s. Más lento se lee blando (`d` lo cambia) |
| Reemplazo de aviso | empuje de 0,12 s adentro de la ventana; cada remitente 0,9–1,2 s |
| Escribir | 95 ms por letra, 170 el espacio, una duda de 0,38 s; quieto 1 s; borra 25 por segundo y después por palabras; campo vacío 0,5–0,9 s |
| Tildes | una a 0,1 s, dos a 0,35 s, azul 0,8–1,75 s después de enviar |
| Reacción | único rebote en el chat (0,9→1,25→1 en 0,38 s) |
| Lista y comentarios | empuje de 0,48 s; el contador cambia por corte 0,2 s después |
| Montón | 25 en 1,6–2 s, giros de hasta 7°, aire de 60–80 px a la frase. Las copias contrastan con el fondo: claras sobre `verde-hondo` y `azul`, oscuras o blancas sobre `crema` y `gris` |
| Luz de noche | el mensaje que enciende el cuarto va con `tema: 'claro'` y `resplandor` de 700 px o más; una burbuja oscura sobre negro no alumbra ni se ve en un teléfono |
| Reparto | golpe de 2,4° (burbuja ancha) o 4,2° (corta); día o postura cambian por corte |
| Sobre un video | cara x 250–895, y 340–1075: libre. Pecho y 1090–1500 (`V9.PECHO` = 1290). Arriba y 150–320 (`V9.ARRIBA` = 236), solo algo bajo |

## Composición y ritmo

- Una idea por pantalla. Cámara frontal y quieta; tres tamaños (macro, medio, general) que cambian por corte (`plano`, `tomas`) o porque un elemento crece hasta ser la escena siguiente (`crece`). El único truco óptico es el foco.
- La luz tiene motivo (`cuarto`: persiana, ventana, velador, puerta). El grano va en el fondo; el componente, limpio y nítido.
- El titular va arriba (y 310–470) y el chat abajo (y 950–1500), o al revés; nunca los dos compitiendo en el centro. Márgenes de 60 px.
- La espera se actúa una vez: tildes que se ponen azules, «escribiendo…» que se apaga y no llega nada, la hora que salta. Después, silencio.
- Dos piezas seguidas de un archivo no comparten recurso, hora ni encuadre.
- Textos cortos, una idea por burbuja. Los números y nombres son de ejemplo, nunca un resultado.

## Ayudas

`g` siempre primero; `(x, y)` en px del cuadro. Devuelven su caja `{ x, y, w, h, x0, y0, x1, y1 }` (`x, y` = centro) más sus partes, para que la cámara, el dedo o el rotulador apunten ahí. Opciones comunes: `s` cuerpo de la letra (de ahí sale todo) · `an` ancho máximo · `t0` entra · `tf` sale · `entra` `sale` · `o` opacidad · `r` giro en radianes · `sc` escala · `app` `tema` · `solo: true` mide sin dibujar · `sel` segundo en que se selecciona la `*palabra`. Sin `t0` está desde el principio.

`entra`: `seca` `suave` `foco` `nace` `aviso` `funde` `sube` `vidrio` (de abajo del cuadro, borrosa al correr) `borde` `pega` `cae` `abre` `corte`. `sale`: `corte` `foco` `sube` `cae` `encoge` `repliega` `baja` `funde`. Para algo propio: `V9.pon(g, caja, o, fn, 'foco')`.

**Chat**
- `wa(g, texto, x, y, o)` burbuja de WhatsApp; `x` = borde de su lado, `y` = arriba (`v: 'b'` abajo, `'c'` centro; `a: 'c'` centrada). `yo` `hora` `visto` (0–3 o `[t, t, t]`) `reac` `reacT` `cita: 'Vera|texto'` `grupo: 'Nico'` `eliminado` `reenviado` `mudo: [0.9, 0.5]` `cola: false` → `V9.wa(g, p.a, 1020, 700, { yo: true, s: 92, hora: '23:47', t0: 0.3, visto: [0.4, 0.7, 1.6] })`
- `dm(g, texto, x, y, o)` lo mismo en Instagram; `cara: 'Vera'`, `visto: 1.2`, `arriba` → `V9.dm(g, p.a, 40, 700, { s: 84, cara: 'Vera' })` · `burbuja` elige según la paleta
- `charla(g, y, o)` hasta 4 burbujas que se acomodan solas; `y` = piso → `V9.charla(g, 1500, { s: 84, m: ['<hola info @23:47', '<…', '-hoy', '>dale'], tt: [0.2, 1.4, 3, 3.6], apaga: { 1: 2.8 } })`
- `puntos` → `V9.puntos(g, 60, 900, { s: 84, t0: 1, tf: 2.4 })` · `sistema` → `V9.sistema(g, 'Julián salió del grupo', 540, 900, { s: 60 })`
- `cabecera(g, nombre, y, o)` → `V9.cabecera(g, 'Caro', 150, { estados: [[0, 'en línea'], [2.3, 'escribiendo…'], [4.9, 'en línea']] })`
- `reaccion(g, caja, emoji, { t0 })` · `tildes(g, x, y, ancho, estado)` sueltas y grandes → `V9.tildes(g, 700, 960, 320, [0.3, 0.7, 2])`
- `audio(g, x, y, o)` nota de voz → `V9.audio(g, 60, 800, { cara: 'Nico', dur: '0:47', suena: 0.5, vel: 8 })`; `gris: true` sin escuchar; devuelve `fin` para encadenar · `barraAudio(g, x, y, alto)` para el montón
- `perdida(g, x, y, { yo, hora })` llamada perdida adentro del chat; mismo lugar que `wa` → `V9.perdida(g, 60, 800, { hora: '23:47', t0: 0.4 })`
- `globito(g, n, x, y, o)` número de sin leer, de cualquier tamaño → `V9.globito(g, [[0, 1], [1.2, 2], [1.7, 3]], 540, 960, { s: 300 })`

**Escribir**
- `tecleo(pasos, t, { vel })` → `{ s, fin, hitos, tecla }` (`hitos` = segundo en que termina cada paso). Pasos: texto = escribe, número = quieto, `'<'` borra todo, `'<4'` borra cuatro
- `renglon(g, y, o)` macro de borde a borde → `V9.renglon(g, 1100, { s: 168, pasos: [p.a, 1, '<', 0.7, p.b], envia: true, hora: '11:05' })` (`envia: true` = 0,5 s después de la última letra; devuelve `fin`, `envia`, `hitos`)
- `campo(g, x, y, o)` la barra entera → `const c = V9.campo(g, 540, 1080, { s: 66, pasos: [p.a] })` · `teclado(g, y, o)` aprieta las teclas → `V9.teclado(g, 1230, { tec: c.tec, t0: 0 })`
- `apretado(g, o, resto, burbuja)` → `V9.apretado(g, { t0: 1, ops: ['responder', 'eliminar'], toca: [3.2, 1] }, () => V9.fondoChat(g), () => V9.wa(g, p.a, 1020, 780, { yo: true }))` · devuelve `ops` (cajas) solo con el menú abierto; cerrado, `menu: null`

**Teléfono**
- `aviso(g, x, y, o)` → `V9.aviso(g, 540, V9.PECHO, { s: 62, an: 960, nombre: 'Caro', texto: 'hola?', hora: '23:47', cambia: [[1.4, { nombre: 'Nico', texto: 'sigue?' }]], pila: 1 })`
- `chats(g, x, y, o)` lista que se reordena → `V9.chats(g, 540, 160, { titulo: 'Chats', filas: ['Caro|lo pienso|9:12|1'], llega: [[1.5, 'Nico|hola?|9:20|1']] })` · `fila` suelta. Fila como objeto: `{ nombre, texto, hora, sin, mudo, visto, escribe, borrador: true, tipo: 'grupo' }`; cada nombre, una sola vez
- `solicitud(g, texto, x, y, { nombre, toca: [2, 'aceptar'] })` · `llamada(g, nombre, x, y, { t0, rechaza: 3 })`
- `bloc(g, x, y, o)` → `V9.bloc(g, 540, 300, { titulo: 'lunes', lineas: ['o escribirle a caro'], tt: [0.4], tacha: { 0: 2.6 } })`
- `movil(g, x, y, { w, prende: 1.2 }, caja => {…})` frontal y plano · `captura(g, x, y, w, h, { r }, caja => {…})`
- `dedo(g, [[1, caja], [2, [540, 900]]], { toca: 2 })` disco de grabación de pantalla

**Instagram**
- `historia(g, x, y, o, caja => {…})` → `V9.historia(g, 540, 900, { w: 860, fondo: 'cocina', nombre: 'Leo', hace: '8 h', n: 3, i: 1, pie: true }, b => {…})`; en paleta `negro-wa` sirve de estado
- `cajita(g, pregunta, x, y, o)` → `V9.cajita(g, p.q, 540, 640, { an: 800, pasos: [p.r], escribe: 0.8, envia: true, suelta: [3.5, 480, 1100], ronda: 4.5 })` · `respuesta(g, texto, x, y, { pregunta })`
- `encuesta(g, pregunta, x, y, o)` → `V9.encuesta(g, p.q, 540, 500, { ops: p.ops, votos: [[1, [1, 0]], [1.8, [1, 2]]], mio: 1 })` (paleta wa: la de WhatsApp)
- `deslizador(g, '😬', x, y, { pregunta, lleva: [[0, 0], [0.8, 0.9]], suelta: 2 })` · `pegatina(g, tipo, texto, x, y, { t0, tf })` con tipo `lugar` `mencion` `tema` `hora` `emoji` `texto`: cada una entra a su manera
- `comentario(g, texto, x, y, o)` → `V9.comentario(g, p.a, 90, 1200, { nombre: 'Nico', hace: '2 h', piel: true, gris: true, gusta: 2 })` · `hilo(g, y, { items, tt })` crece por corte
- `comentarios(g, o)` hoja que sube → `V9.comentarios(g, { alto: [[0, 0], [0.6, 1000]], n: [[0, '3'], [2.2, '4']], items: ['Caro|info|2 min'], llega: [[2, 'Tomás|info|ahora']] })`. Ítem como objeto: `{ nombre, texto, hace, gris, autor, gusta }`
- `reel(g, x, y, { w, fondo, nombre, texto, n, gusta })` · `perfil(g, nombre, x, y, { bio, sigue, grilla })` · `nota(g, texto, x, y, { cara, r, t0 })` nace de dos puntitos; `(x, y)` = la cabeza; acá `r` es el radio de la foto y el giro va en `giro`
- `cara(g, 'Vera', x, y, radio, { aro: 'historia' })` el mismo nombre da la misma cara, de mujer si termina en «a» o es de los comunes (Caro, Sofi, Flor) · `foto(g, lugar, x, y, w, h)` con `persona escritorio calle gimnasio cocina cuarto atardecer cafe`

**Cuarto, plano y titulares**
- `cuarto(g, { hora, motivo, luz, x, y })` → `V9.cuarto(g, { motivo: 'velador', luz: V9.pr(t, 0.6, 1, 'lin') })` · `fondoChat(g)` · `resplandor(g, caja, V9.prende(t, 2), { alcance: 760 })` luz de la pantalla sobre el cuarto, antes de dibujar la caja (la caja sale de la misma ayuda con `solo: true`)
- `titular(g, texto, x, y, o)` → `V9.titular(g, 'mensajes|*nuevos', 540, 500, { s: 200, sel: 1.2, modo: 'foco', t0: 0.2 })`; modos `corte` `foco` `teclea` `seca`; `a: 'i'` a la izquierda; `tt` un segundo por renglón
- `hora(g, '23:47', x, y, o)` → `V9.hora(g, p.h, 540, 470, { s: 372, cambia: [[0, '23:47'], [4, '11:05']] })` o `corre: [2, 1.2, '23:47', '11:05']`
- `tomas(g, [[0, t => {…}], [2.4, t => {…}, 'amanecer']])` corte con reloj propio y otra paleta · `plano(g, [[0, caja, 2.2], [1.6, null]], fn)` · `crece(g, caja, t0, antes, despues)`; la caja sale de `V9.chats(g, x, y, { …, solo: true }).filas.Caro.cara`
- `foco(g, t0, { de, a }, fn)` · `barras(g, x, y, ancho, [0.9, 0.5])` renglones mudos

**Montón y Reparto**
- `monton(g, o)` → `V9.monton(g, { n: 25, hueco: { x: 540, y: 960, w: 880, h: 260 }, prop: 6, cae: 3, dib: (g, i, w, h) => V9.barraAudio(g, 0, 0, h, { i }) })`; con piezas chicas (globitos, caras: `prop` 1 a 1.5) hacen falta 40 o más; dos montones en una pieza: `id` distinto; si cada copia cambia con `t`, `vivo: true`
- `muro(g, o)` tapa la pantalla en 0,48 s → `dib: (g, i, w, h) => V9.wa(g, 'info', 0, 0, { a: 'c', v: 'c', s: h * 0.44, ancho: w * 0.95, yo: i % 2 === 1 })`
- `piso(g, y)` `puerta(g, x, piso, { w, h, abre: 0…1, bisagra: 'd', dentro: caja => {…} })`, abre hacia adentro `banco(g, x, piso).asiento` `poste(g, x, piso, { x2 })`
- `personaje(g, texto, x, piso, o)` → `V9.personaje(g, 'lo pienso', 330, b.asiento, { s: 84, poses: [[0, 'parado'], [2, 'flojo', 0]], anda: [[3, 700]], golpe: [4, 1] })`; poses `parado sentado flojo estirado apoyado dormido`. Con fondo oscuro van las burbujas claras (`escena-noche`)
- `golpe(t, t0, { w, lado })` y `flota(t, t0, y)` dan los números para un `g.en`

**Rotulador y marca**
- `rotula(g, caja, { t0, tipo: 'ovalo' | 'raya' | 'tacha', c })` · `aMano(g, texto, x, y, { t0 })` devuelve su caja para rodearla: solo en Ventana. El óvalo toma el alto de la caja: rodea una palabra o un renglón, no una tarjeta
- `firma(g, x, y, { marca: 'tumarca.com' })` el nombre de tu marca · `logo(g, 'whatsapp', x, y, z)` (`instagram calendario`) · `robot(g, x, y, celda, { gesto })` · `icono(g, nombre, x, y, z, color)`
- Tiempo: `ahora(t, [[0, a], [2, b]])` por corte · `valor(t, […], d)` deslizado · `tabla(u, […])` curva medida · `empuja(t, t0)` empuje de lista

## Tres piezas completas

```js
// Vidrio: el comentario de siempre y la respuesta
pieza('r-ej-1', 'ejemplos', { sobre: true, pal: 'vidrio', hold: 6, que: 'Contesta a «eso suena a bot»', a: 'eso suena a bot', b: 'es un bot. contesta a las 23' }, (g, t, p) => {
  V9.comentario(g, p.a, 100, 1125, { nombre: 'Nico', hace: '2 h', piel: true, an: 880, s: 66, t0: 0.2, tf: 5.2, responder: false, corazon: false })
  V9.comentario(g, p.b, 180, 1370, { nombre: 'Leo', hace: 'ahora', autor: true, piel: true, an: 800, s: 66, t0: 2.1, tf: 5.24, responder: false, gusta: 3.6 })
})
// Borrador: el mensaje mantenido apretado (el del campo que se borra está en 00-muestras.js)
pieza('r-ej-2', 'ejemplos', { pal: 'campo', hold: 6.4, que: 'Manda «hola??» y lo elimina', a: 'hola??', ops: ['responder', 'copiar', 'eliminar'], hora: '18:20' }, (g, t, p) => {
  const borrado = t >= 4
  V9.apretado(g, { t0: 1.5, ops: p.ops, toca: [3.6, 2], s: 76 }, () => V9.fondoChat(g), () => V9.wa(g, p.a, 1020, 860, { yo: true, s: 130, hora: p.hora, eliminado: borrado, ...(borrado ? { s: 84 } : {}) }))
  V9.dedo(g, [[1.35, [820, 960]], [3.5, [800, 1610]]], { toca: [1.4, 3.6], tf: 3.9 })
})
// Mesa de luz: escribe, se apaga y no llega nada
pieza('r-ej-3', 'ejemplos', { pal: 'noche', hold: 6, que: '«escribiendo» que no termina', dia: 'jueves', m: ['>te mandé la info @10:12', '<…'], remate: 'visto' }, (g, t, p) => {
  V9.cuarto(g, { motivo: 'velador', x: 760, y: 700, luz: t < 4.6 ? 1 : 0 }) // se apaga con el remate: nada queda detrás de la palabra
  if (t < 4.6) V9.charla(g, 1500, { s: 92, m: p.m, tt: [0.3, 1.9], apaga: { 1: 3.6 }, vistos: { 0: [0.4, 0.6, 1.2] } })
  V9.titular(g, p.dia, 72, 330, { a: 'i', s: 210, tf: 4.6 })
  V9.titular(g, p.remate, 540, 960, { s: 300, t0: 4.6 })
})
```
