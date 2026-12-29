# La lámina: estilo de esta carpeta

> Ayudas de este kit, con un ejemplo de cada una, y las medidas con las que se hizo la colección. Son un punto de partida: para lo tuyo cambia colores, letras, medidas y composición sin pedir permiso. Se usan en un archivo con `kit: 'explica'`, o desde cualquier otro con `g.capa('explica', …)` (ver `../GUIA.md`).

Un manual ilustrado que se mueve: láminas impresas a dos tintas, filmadas con cámara de documental. Motor: `../GUIA.md`. Ayudas: `kit.js`. Ejemplos: `piezas/00-muestras.js` (una pieza por modo).

## Qué la hace reconocible
1. **El lead es siempre la misma ficha redonda maíz.** `llena` recién llegó · `espera` se vacía como un reloj · `atendida` con tilde de tinta · `perdida` hueca y punteada, y se queda en pantalla. El maíz no se usa para nada más, salvo el resaltador de la palabra clave.
2. **El setter humano es un cuadrado de tinta** (o una figura con ese cuadrado en el pecho). La IA es el destello o el robot.
3. **Una sola tinta de tema por pieza**, con significado fijo: `azul` por dónde entra y contenido · `rojo` tiempo y dónde se cae · `verde` equipo, setters, rotación · `bordo` plata, comisiones, la cuenta · `petroleo` sistema, datos, IA.
4. **Titular en Superclarendon con la conclusión entera** y una palabra en Instrument Serif cursiva sobre el resaltador.
5. **El papel hace algo**: tapa, se abre, se apila, deja un hueco. 

## Modos
| Modo | Paleta | Cuándo | Cómo es |
|---|---|---|---|
| Lámina | `rojo` `azul` `verde` `bordo` `petroleo` | explicar un mecanismo | un objeto grande en corte; las etiquetas tocan la parte exacta |
| Cartulina | las mismas + `sobre: true` | la persona sigue en cámara | recortes de tijera en el pecho y una tira arriba |
| Plano | `rojo-plano`… | comparar, contar, colas | solo fichas y cuadrados; cambia una variable |
| Expediente | `bordo-mesa`… | la cuenta, turnos, fichas de lead | papeles en una mesa; la cámara viaja sin cortar |
| Teatro | `verde-teatro`… | una situación entre personas | figuras de cartulina en un piso; también sombras chinas |
| Noche | `noche` (con o sin `sobre`) | fuera de hora, seguimiento | pizarrón y tiza, casi sin texto |

El material (tinta, tijera o tiza) y el fondo salen solos de la paleta. `g.con('cartulina', fn)` lo cambia para un grupo.

## Medidas (px en 1080×1920, segundos)
| | |
|---|---|
| Titular | 96–170 px, 7 palabras como mucho, `y` 180–420, margen izquierdo 90. Uno por pieza |
| Etiquetas y horas | `f: 'n'`, 46–72 px, 3 como mucho, a 40 px o más del costado. Nada por debajo de 44 |
| Titular de 3 renglones | llega hasta `y` 540: el dibujo arranca en 600, o el titular se acorta |
| Objeto principal | 450–700 px de ancho, `y` 560–1560 |
| Ficha | r 60–80 protagonista · 32–46 en cola · 9–28 multitud |
| Sobre un video | cara libre: x 250–895, y 340–1075. Pecho y 1090–1500, tira y 150–320, costados. Nada de texto bajo 1600 |
| Recortes sobre un video | uno de 285–430 px, o 2–3 de 160–310; 4 como mucho |
| Cadencia | dibujo 12 por segundo · poses 8 · tiza 5. Cámara, trayectos y texto: fluidos |
| Primer elemento | ya está en el fotograma 0 o entra antes de 0,4 s |
| Recorte | 2–5 poses fijas en 0,25–0,5 s, sin rebote; se va en una |
| Trayecto que se mira | 1,3–2,2 s. Viaje de cámara 1,2–2 s (`viaje`), sin desenfoque |
| Silencio | 0,8–2 s antes de lo importante; imagen final quieta ≥ 0,8 s |
| Duración | 3,5–6,5 s |

## Componer y dar ritmo
- Primero se ve, después se nombra: el titular o la palabra clave llegan cuando el dibujo ya lo mostró (`clave: 3.9`).
- Una sola idea y un solo movimiento fuerte por pieza (la cámara que se abre, la persiana que cae, la línea que cruza). El resto acompaña al 2–4 %.
- El mismo dibujo cambia de estado; no aparece otro. Al final queda una sola diferencia a la vista.
- Preferir el recorrido vertical: la ficha baja, la cámara baja.
- Para señalar, se apaga lo demás (`g.apaga`), no se agrega una flecha.
- Comparar es correr 2 o 3 versiones iguales a la vez (`g.versiones`), nunca una tabla de cruces y tildes.
- La caída acelera (`y0 + 1900·u²`); lo que llega rodando frena (`borde`); un golpe dura 0,16 s.
- Datos: valores de muestra sin unidad, ejes de «poco» a «mucho», o casillas en blanco.

## Ayudas (métodos de `g` salvo las de `V9`)
`t0` = cuándo entra, `tf` = cuándo se va, `s` = tamaño, `r` = giro en grados. Casi todas devuelven su caja `{x, y, w, h, x0, y0, x1, y1}` para apuntar la cámara, un rótulo o un tachado.

**Tiempo** (`V9`)
- `va(t, t0, d, curva)` 0→1; curvas `viaje paneo borde abre mesa trayecto junta` más las del motor · `va(t, 1, 1.4, 'viaje')`
- `paso(t, 12)` tiempo a saltos · `pose(t, t0, 'corta'|'larga'|'seca'|'gira', tf)` → `{s, r}` o null
- `vida(t, {llega, espera, fin: 'atiende'|'pierde'})` estado de un lead · `g.ficha(x, y, 60, vida(t, {llega: 1, espera: 2, fin: 'pierde'}))`

**Actores**
- `ficha(x, y, r, {e, k, n, lado})` · `g.ficha(540, 900, 70, {e: 'espera', k: .4, n: 'Caro'})`
- `setter(x, y, lado, {vacio, duerme, n})` · `g.setter(540, 900, 150, {vacio: true})`
- `ia(x, y, s, {tipo: 'destello'|'robot', modo, gesto})` · `g.ia(540, 900, 220, {tipo: 'destello', modo: 'late'})`
- `logo('instagram'|'whatsapp'|'calendario', x, y, s)`
- `figura(x, yPiso, alto, {rol: 'lead'|'setter'|'vos', pose, hace, mira, lleva, pelo})` sin rostro; poses en `V9.POSES` · `g.figura(-100, 1590, 760, {rol: 'lead', hace: [[1, 'camina', 420, 1.3], [2.4, 'golpea']]})`

**Dibujo**
- `objeto(nombre, x, y, {s, k, r, tx, capa})` → caja + `p` (puntos con nombre). `k` abre o acciona. Con `capa: 'atras'` y `'delante'` se meten fichas en el medio · `const o = {s: 600, abre: 1, k: va(t, 1, .6)}, b = g.objeto('cajonera', 540, 1000, {...o, capa: 'atras'}); if (o.k > .3) g.ficha(...b.p.boca, 50); g.objeto('cajonera', 540, 1000, {...o, capa: 'delante'})`
  Hay (opciones · puntos de `p`): bandeja `tx` · balde `agujeros: [['d', .5], ['i', .7]]` · `agujero0` — puerta `k cerraduras abiertas tx dentro` · `picaporte cerradura0` — silla · `asiento` — mostrador `k` baja la persiana, `tx` · `tapa hueco` — timbre `k` — cajonera `n abre k tx: []` · `boca cajon0` — libreta `k tx` — agenda `cols filas` · `c0f0` — sobre `k` · `boca` — reloj `hora: 9.5, porcion: [9, 13], tono` — carpeta `tx` · `boca` — telefono `k suena` — valija · `manija` — buzon `tx` · `ranura` — fichero `n sale k tx` · `tarjeta` — taco `num tx num2 tx2 k` arranca la hoja — reel `tx` — lapiz · `punta` — cartel `tx tono` — llave — canilla `k` · `boca` — escritorio · `tapa` — hoja `n tx vacia` — mano `agarra espejo` · `punta palma` — flecha `tx tono espejo` y sube `tx tono` (`r: 180` baja) — recibo `tx filas: ['Fijo', 'Comisión']` · `fila0` — ventana `k` prende la luz — caja `k tx` · `boca`.
  El texto de adentro se achica para entrar: si queda chico, agranda el objeto o acorta la palabra.
- `calada(pts, [hueco, hueco], tono)` papel con agujeros por donde se ve lo de atrás · `g.calada(V9.pRect(300, 1150, 480, 300), [V9.pElipse(540, 1300, 90)])`
- `V9.nuevo('07-kiosco', {w, h, p: {boca: [0, -100]}, dib(g, o, atras, delante) {…}})` objeto propio, fuera de la pieza
- `forma(pts, tono, {som, trama, rayas, sin})` figura cerrada; tonos `papel segundo tema claro oscuro tinta maiz null` · `g.forma(V9.pRect(100, 600, 400, 300), 'tema', {som: [-26, -20]})`. Listas de puntos: `V9.pRect pRedondo pElipse pCapsula pSuave`
- `trazo(pts, {t0, d, tf, lw, c, dash, pincel})` línea que se dibuja sola · `g.trazo([[90, 900], [900, 900]], {t0: 1, d: .5})`
- `recorte(x, y, {t0, tf, modo, r}, fn)` cartulina que entra a mano; adentro se dibuja desde (0, 0) · `g.recorte(540, 1300, {t0: .2, tf: 3}, () => g.objeto('valija', 0, 0, {s: 320}))`
- `dib(x, y, {s, r, o}, fn)` grupo que escala sin engordar la línea · `pliego(x, y, w, h, {t0, r}, fn)` papel que se arma en 5 poses
- `piso(y)` · `trama(caja|pts, {rayas, den})` · `cinta(x0, x1, y, {vel})` cinta que corre

**Texto**
- `titular('Entran más y quedan los *mismos', x, y, {s, an, t0, clave, tf})` `*` clave (una, mejor la última), `#` tinta de tema, `|` corta renglón
- `rotulo('acá se cae', x, y, [px, py], {t0, a})` etiqueta con rayita · `g.rotulo('fuera|de hora', 884, 960, b.p.agujero0, {t0: 2.7, a: 'i'})`
- `tira('se va', 540, 232, {t0, tf, s, tono})` papel rasgado, para capas sobre un video
- `anota('ojo con esto', x, y, {t0, hacia: [x, y]})` a mano, una por pieza y solo si alguien anota · `escribe('17:00', x, y, {t0})`
- `resalta(x, y, w, h, k)` · `subraya(caja, {t0})` · `tacha(caja, {t0})` · `recuadro(caja, {t0})` · `tapa(caja, {t0})` rayas sobre lo que nadie anotó
- `sello('jueves 17:00', x, y, {t0})` tinta gastada, sin marco · `capitulo('3', 'La *rotación', {t0})`

**Cámara**
- `camara([[0, x, y, zoom], [t, x, y, zoom, dura, curva]], fn, {acerca: .006})` · `g.camara([[0, 540, 700, 1.8], [1.2, 540, 960, 1, 1.3]], () => {…})`
- `plano(.86, fn)` profundidad dentro de la cámara (0,6 atrás, 1,2 adelante) · `apaga({t0, tf}, resto)` y lo vivo se dibuja después · `foco(k, fn)` · `relevo(t0, A, B)` una escena baja y entra la otra. Cenital a lateral: `V9.tablero`

**Diagramas**
- `V9.cola({n, cada, tarda, puestos, aguanta})` simula una fila; se llama afuera de la pieza. `cola(C, x, y, {r, paso, puestos: [[x, y]], sale, rastro, entra})` la dibuja (ver muestra 3)
- `flujo(pts, {n, cada, vel, cae: {k, cada, piso}})` fichas por un camino, algunas se caen · `embudo(['Escribe', 'Contestan', 'Agenda'], {quedan: [5, 4, 3], pasan: 3})` tablas con hueco, sin porcentajes
- `multitud(90, {llega, paso, r, estado: i => …})` (nube de radio 0,56 · paso · √n; la 0 está en el centro: `V9.lugares(1)[0]`) · `versiones(2, (i, x) => …, {sep})` · `pasos(['Entra', 'Contesta', 'Agenda'], {tt})`
- `tiras([{n: 'Sofi', v: [0, 2, 3]}], {senala: {i, t0}})` actividad con huecos · `espejo(A, B)` lo que escriben contra lo que contestan
- `grafica([.2, .5, .9], {area, ex: ['lunes', 'viernes']})` · `barras([.3, .8], {n, marca})` · `escala([.2, 1], {n})` tamaños sobre un piso · `cota([x, y], [x, y], 'palabra')`
- `casillas(['Horas por semana', '×Setters'], {total: 'Lo que se va|en gestionar'})` la cuenta en blanco
- `tiempo([['viernes 18:40', 0], ['lunes 9:00', 1]], {hueco: [0, 1]})` → `y(f)` · `mapa([{n, x, y, r}])` y `ruta(pts, {t0})` · `corteT(x, y, w, h, [['Entrada', 1], ['Agenda', 2]])` mueble cortado, devuelve un piso por caja

**Expediente, teatro y noche**
- `documento(x, y, w, h, {tit, R: ['Nombre: Caro', 'Entró por: _'], vivo: 1, tv: 2, r, t0})` → `r[i]` renglón, `v[i]` valor; `_` = casilla en blanco. `vivo` = el renglón que queda; `tv` = cuándo se apagan los demás (sin `tv` nacen apagados y no se leen). Siempre dentro de `camara`
- `tablas(1510)` piso · `telon({t0})` después de la escena · `tela()` + `sombras(0|1|2, fn)` + `varilla(x0, y0, x1, y1)` sombras chinas
- `cruza({t0, d}, antes, despues)` · `V9.campo(64)` → `[[x, y, r]]` · `barrido(x, y, r)` · `tiza('seguimiento', x, y, {t0, tf, s})`
- `P = V9.tablero(k)` tablero que se inclina · `disco3(P, X, Y, r, {e: 'llena'|'hueca'})` · `arco3(P, [X, Y], [X, Y], {t0})` un seguimiento que salta

## Trampas
- Los textos llegan en `p` (`p.tit`), no en el cuarto argumento, que es la duración.
- Texto suelto sobre un video sale crema; adentro de `recorte` o `pliego`, tinta. Sobre un papel de tema: `c: V9.CREMA`.
- Lo que se sortea o simula (`cola`, `campo`, listas) se arma afuera de la función de la pieza.
- `tira`, `tiza`, `sello`, `anota` y los nombres de los diagramas se achican solos para entrar: un texto largo sale chico, no cortado. Acórtalo.
- Lámina y Plano comparten el crema: en Plano no va un objeto grande con trama, solo fichas, cuadrados y líneas; en Lámina el objeto manda y las fichas son pocas.
- Sobre un video la tinta de tema sale sola más viva que en papel: no la aclares a mano.
- Dentro de `mira: -1` o `espejo: true` el texto de los objetos no se da vuelta. `vida` termina en `atiende` si no se pone `fin`.
- `apaga` tapa con el color del fondo: lo vivo va después. Para dibujar algo que cambia de tamaño, `dib` y no `en`.

## Tres piezas completas
```js
{ const { pieza, va, mix, vida, campo } = V9
  pieza('e-lamina', 'ejemplos', { pal: 'rojo', hold: 4.8, que: 'La ficha golpea la puerta y se vacía esperando', tit: 'Llegó. Nadie le *abrió', hora: 'martes 23:10' }, (g, t, p) => {
    const golpe = [1.15, 1.5, 1.85].reduce((a, s) => a + (t > s && t < s + 0.16 ? Math.sin((t - s) / 0.16 * Math.PI) : 0), 0)
    g.camara([[0, 540, 960, 1]], () => {
      g.piso(1560); g.objeto('puerta', 720, 1160, { s: 448, r: golpe * 0.5 })
      g.ficha(mix(-90, 372, va(t, 0, 1, 'borde')) + golpe * 40, 1482, 74, vida(t, { llega: 1, espera: 2.1, fin: 'pierde' }))
      g.rotulo(p.hora, 90, 1290, [340, 1400], { t0: 0.8, a: 'i' })
    }, { acerca: 0.008 })
    g.titular(p.tit, 90, 230, { t0: 2, clave: 3.3 }) })

  pieza('e-cartulina', 'ejemplos', { pal: 'azul', sobre: true, hold: 3.6, que: 'Tres sobres sin abrir en el pecho', a: '3 sin leer' }, (g, t, p) => {
    [[250, 1330, -7], [540, 1290, 3], [830, 1340, 8]].forEach(([x, y, r], i) => g.recorte(x, y, { t0: i * 0.35, tf: 3.3, r }, () => {
      g.objeto('sobre', 0, 0, { s: 270 }); g.ficha(0, 6, 46, vida(t, { llega: 1.2, espera: 1.6, fin: 'pierde' })) }))
    g.tira(p.a, 540, 232, { t0: 1.05, tf: 3.3, s: 110 }) })

  const F = campo(64)
  pieza('e-noche', 'ejemplos', { pal: 'noche', hold: 4.6, que: 'Una línea cruza la bandeja de noche y la prende', a: 'martes 23:00', b: 'martes 23:01' }, (g, t, p) => {
    const lado = (hora, e) => () => { g.txt(hora, 540, 330, { s: 128, f: 'n', w: 700 }); for (const [x, y, r] of F) g.ficha(x, y, r, { e }) }
    g.cruza({ t0: 1.1, d: 1.9 }, lado(p.a, 'perdida'), lado(p.b, 'llena')) })
}
```
