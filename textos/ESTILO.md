# La voz impresa: guía y kit de textos

> Ayudas de este kit, con un ejemplo de cada una, y las medidas con las que se hizo la colección. Son un punto de partida: para lo tuyo cambia colores, letras, medidas y composición sin pedir permiso. Se usan en un archivo con `kit: 'textos'`, o desde cualquier otro con `g.capa('textos', …)` (ver `../GUIA.md`).

Motor: `../GUIA.md`. El kit ya trae los números medidos: con las opciones por defecto el movimiento sale bien. Modelo: `piezas/00-muestras.js`.

## Qué lo hace reconocible
1. **Una sola familia que habla.** Mona Sans variable: el grosor es el volumen, el ancho es la velocidad. «3 horas» se ensancha; «3 minutos» pasa angosta.
2. **Dos tintas planas por pieza**, fondo y letra. El golpe es intercambiarlas de un corte. No hay tercera tinta.
3. **Cuando una palabra crece, las vecinas se corren para hacerle lugar.** Nada se pisa por descuido ni salta de sitio.
4. **Aparece, se lee quieta, le pasa UNA cosa.** Lo que le pasa cumple lo que dice.
5. Tinta de borde limpio: sin halo, brillo, degradado, grano ni desenfoque. Única sombra: en `sobre`, una oscura, ancha y floja detrás de la letra blanca suelta, para que se lea sobre un plano claro. Cámara quieta (`deriva` ya está en 0): se mueve la letra.

## Las cuatro voces (y su marca en el texto)
| Marca | Voz | Peso · ancho | Para |
|---|---|---|---|
| `#palabra` | fuerte | 880 · 125 | la palabra que importa. Una por frase |
| `>palabra` | apurada | 840 · 75 | dicho rápido, amontonado |
| (nada) | al paso | 450 · 100 | lo que acompaña |
| `~palabra` | bajito | 290 · 100 | por lo bajo, o lo que dice el otro |
| `*palabra` | serif cursiva | — | menos de 1 de cada 20 piezas |

La marca es de **una palabra**: `#de cero` engorda solo «de»; `#de_cero` las une en un bloque. `|` corta renglón. Con signo que abre valen `#¿quién?` y `¿#quién?`. Dos voces por frase, tres como mucho. Si la palabra fuerte no entra, el kit primero la angosta y después la achica; si no entra un renglón de varias palabras, lo parte solo.

## Tintas
`tiza` (40 %) · `manteca` (20 %) · `bermellon` (15 %) · `vino` (15 %) · `pino` (10 %). Cada una tiene su par dado vuelta: `tiza-n`, `vino-n`… Capas `sobre`: `pal: 'plano'` (blanco frío; `g.P.ac` es manteca, solo para la palabra clave o la voz del otro). En las demás, `g.P.ac` es la misma tinta de la letra.

## Modos
| Modo | Cuándo | Ayuda | Cómo se reconoce quieto, sin ver el movimiento |
|---|---|---|---|
| **Voz** | subtítulos, objeciones imitadas, muletillas | `voz` `dialogo` `cita` | `sobre`, centrado en el pecho (y 1290), 2 o 3 renglones chicos y una palabra gorda en el medio de la frase |
| **Escalón** | frases, ideas, remates tranquilos | `escalon` `costados` | 3 a 6 palabras con mucho salto de tamaño y sangrías distintas, encajadas; o a ancho parejo (`justo`) |
| **Prensa** | gancho de 2 s, contraposición, lista de 3 o 4 | `prensa` + `tintas` | mayúsculas de borde a borde, cuadro lleno |
| **Verbo** | concepto o remate de una o dos palabras | `verbo` `letras` `tajada` `corte` | la palabra **sola** y enorme; si hace falta frase, va lejos y chica, no pegada arriba |
| **Relevo** | mitos, contratar contra automatizar, giros | `relevo` | lo fijo pesa casi igual que lo que cambia (viene así: 1:1,7), sin sangrías |
| **Banda** | pasos, dos opciones, puente entre su plano y el cuadro lleno | `banda` `partida` `tiras` `cinta` | franja de lado a lado, casi siempre `sobre` |

## Medidas
| Qué | Valor |
|---|---|
| Fuerte | cuadro lleno 300–760 (hasta 5 letras), 200–340 (más largas) · `sobre` 150–230 |
| Acompañante | 84–118 · nunca menos de 60 |
| Salto entre las dos | 1:2 a 1:3 en lo corriente; 1:5 en un golpe. No todas al máximo |
| Largo | fuerte: 1 a 11 letras por bloque · acompañante: hasta 22 por renglón · Prensa: hasta 9 por renglón, y el primero mejor de 7 o menos · `voz`: 2 a 5 palabras y hasta 18 letras por renglón |
| Márgenes | 60–70 px en Escalón, Verbo y Relevo · 40 en Prensa |
| Entrada | corte seco; el grosor llega 3 fotogramas después y frena en 0,16 s |
| Entre palabras | 0,12–0,33 s, desiguales · entre renglones con pausa 0,65 |
| Quieta antes de actuar | 0,6–1,2 s |
| Acción | 0,3–0,6 s; hasta 0,75 si participan todas las letras |
| Entre letras | 0,03–0,1 s |
| Final quieto | 0,8 s o más |
| Pieza | 2 a 5 s |
| Su cara | x 250–895, y 340–1075: libre. `sobre` va en y 1100–1500, a los costados (2 a 5 letras, o una palabra larga con `acostado`), o arriba en y 150–320 |

## Composición y ritmo
- **Que no sea siempre una tira a mitad de cuadro.** Es el defecto que más se repite: renglón chico, palabra ancha de margen a margen, todo cerca de y 960. En un archivo, a cuadro lleno, reparte el apoyo: arriba (y 420–640), abajo (y 1200–1400) y centro, y usa al menos cuatro de estas formas:
  - dos o tres sílabas apiladas que ocupan medio cuadro: `escalon(g, 60, 960, '#segui|#miento', { a: 'i', an: 960, s: 400, justo: true })`
  - palabra corta enorme en dos pisos («se» / «va» a 760), con la frase chica arriba de todo
  - palabra larga a lo alto del cuadro con `acostado` (1 de cada 15)
  - letra que se sale por un borde con `sangra`: se corta menos de media letra y la palabra se sigue leyendo entera
  - palabra a la derecha (`a: 'd'`, x 1020) con todo el vacío a la izquierda
  - la chica en una punta del cuadro y la fuerte en la otra, con el silencio en el medio
- En un gancho, el fotograma 0 ya tiene letra. `tt: [0, …]`.
- A la izquierda o a la derecha, con sangrías decididas (`sg` de 0 a 1, nunca parejas). El centro es para los subtítulos.
- Lo ya puesto no se reacomoda, salvo que ese sea el gesto de la pieza (`pasa`), y después de leerla.
- Los tiempos van a mano con `tt` cuando la frase tiene un remate: la palabra fuerte se hace esperar. Sin `tt`, `compas` ya reparte huecos desiguales.
- El silencio también cuenta: 0,3 s de cuadro quieto antes del golpe lo hace más fuerte.
- El cambio de fondo cae en el mismo fotograma que la palabra nueva o en el pico del movimiento, nunca en plena pose. Un destello por pieza.
- Dos piezas del mismo modo difieren en gesto, composición y tintas. Antes de escribir, mira las que ya hay en tu archivo.
- No pongas nada decisivo solo debajo de y 1600 (ahí va la interfaz del Reel). En Prensa sangra hasta abajo porque la letra es gigante; con cuatro renglones parejos usa `y1: 1600`.
- El desenfoque de movimiento lo pone el render solo: no lo dibujes.

## Ayudas (todas en `V9`, reciben `g` primero)
Comunes: `t0` cuándo empieza · `tt` lista de segundos, uno por **palabra** (en `prensa`, `apila`, `tiras`: uno por renglón; en `relevo`: uno por cambio) · `tf` corta · `s` cuerpo · `an` ancho máximo · `a` `'i'|'d'|'c'` (sin `a`, centrado en x) · `c` color. (x, y) = borde o centro según `a`, y centro vertical. Devuelven `{ x0, x1, y0, y1, cx, cy, w, h }`, casi todas con `st` (la letra) y `fin`. Con una lista vacía no dibujan nada.

**Voz**
- `voz(g, x, y, frase, { tt, t0, dur, s: 108, crece: 1.85, modo, pend: 0.5, vuelve, ck, tf })` la frase entera está apagada y se enciende palabra por palabra → `voz(g, 540, 1290, 'se te va el setter|y volvés de #cero', { t0: 0.2 })`
  - `modo: 'pesa'`: cada palabra entra gruesa y se afina cuando llega la próxima · `vuelve: true`: la fuerte se desinfla al seguir · `se·gui·mien·to` salta por sílabas (el punto es `·`)
  - Varias frases: lista, con un `tt` por frase → `voz(g, 540, 1290, p.a, { tt: [[0.1, 0.3], [1.6, 1.8, 2]] })`. Para calzar una duración, `dur`
- `dialogo(g, x, y, ['~¿cuánto sale?', 'depende'], { s: 170, tt })` `~` = habla el otro, en fina a la izquierda; quien contesta, en gruesa a la derecha. Un turno largo se parte solo; más de 14 letras por turno ya queda chico → `dialogo(g, 540, 1300, p.a, { tt: [0.1, 0.25, 1] })`
- `cita(g, x, y, frase, { s: 112, an: 820 })` fina, con «» colgadas; x = margen izquierdo → `cita(g, 130, 900, 'después te escribo', { s: 150 })`

**Escalón**
- `escalon(g, x, y, frase, { s: 260, s2, sg, tam: { 2: 90 }, an: 900, alto, aire, justo, pasa, minimo })` los renglones se encajan solos en el hueco del anterior, tildes incluidas → `escalon(g, 60, 900, 'tu setter|#agenda|para cobrar', { a: 'i', s: 340, sg: 'cuelga' })`
  - `sg`: lista de 0 a 1 por renglón, o `cuelga baja sube zig monta borde` · `sg: [0]` deja todo contra el margen, sin sangrías · `aire`: espacio entre renglones, en px · `arriba: true`: y = borde superior · `alto`: tope de altura, achica todo junto
  - `justo: true`: los renglones cortos crecen hasta el mismo ancho (bloque de afiche en minúscula, sin sangrías). Sirve para sílabas y para frases de 4 o 5 renglones
  - `pasa: [2.3, remarca(p.a, { 2: '', 4: '#' }), { s: 640, sg }]` cambia de voz un bloque ya puesto; `remarca(frase, { nº de palabra: marca })`. Se encadenan: `pasa: [[1.5, …], [2.5, …]]`. También para una sola palabra que cambia de voz: `escalon(g, 60, 700, '~después', { a: 'i', s2: 150, pasa: [1.2, '#después', { s: 420 }] })`
- `costados(g, izq, der, pecho, { tt: [0, 0.14, 0.4], s: 230 })` una palabra a cada lado de la cabeza (hasta 5 letras) y la fuerte en el pecho → `costados(g, 'otro', 'mes', 'igual')`

**Prensa**
- `prensa(g, renglones, { tt, gana: 2.4, y0, y1, altos })` cada renglón nace como raya y achata a los demás; el último gana → `prensa(g, ['contratás', 'formás', 'se va'], { tt: [0, 0.6, 1.15] })`. Devuelve `pico`, el segundo más rápido
  - `{ lista: true, tt, cierra }` todos puestos y crece el activo · `fila(g, s, x0, x1, y, alto)` un renglón suelto estirado a su caja

**Tintas y escenas**
- `tintas(g, [1.4], { destello, pal })` da vuelta fondo y letra. Primera línea de la pieza → `tintas(g, 1.7, { destello: true })`
- `cortes(g, [{ dib: t => … }, { en: 1.5, dib: (t, D) => … }])` escenas por corte, cada una con su reloj en 0 y las tintas al revés de la anterior (`igual: true` las deja, `pal` pone otras)
- `barre(g, caja, t0)` bloque macizo que pasa sobre una palabra en 0,2 s y la tapa entera justo en `t0` (el resaltador de acá). Va después de dibujarla → `palabra(g, ya(t, 1.2) ? p.b : p.a, 540, 960); barre(g, cajaDe(p.a, 540, 960), 1.2)`

**Verbo**
- `verbo(g, x, y, palabra, { gesto, t0: 1, s: 360, cual, lado: 1|-1, d })` → `verbo(g, 60, 900, 'se va', { gesto: 'seva', a: 'i', t0: 1.4 })`. `cual` = índice de la letra (−1 la última). Se ve desde el segundo 0; `t0` es cuándo actúa
  - `seva tarde tumba caen decero(piso) estira acordeon ola grito apaga alinea desordena dispara infla vocales amontona aplasta hunde asoma borra(queda) insiste(pasos, tt)`
  - Son 21 para 110 piezas: cada uno, 4 veces como mucho (`dispara caen decero`, 3). Lo demás, con `letras`
- `letras(g, s, x, y, st, (i, n, letra) => ({ w, an, s, sx, sy, dx, dy, r, py, o, aire, hueco, libre }), { a, fija })` gesto propio. `dx dy aire` en em; `hueco: 0` cierra su lugar; `libre` no la arrastran las demás; `fija` nadie se corre; `py: 0` gira sobre su pie. `st` = `est('fuerte', { s: 400 })` o `cajaDe(…).st`
- `palabra(g, s, x, y, { s: 300, an: 960, voz, seca })` una sola, por corte · `cajaDe(s, x, y, o)` su caja sin dibujarla
- `tajada(g, caja, { t0, letras: [4, 6], hacia: [0, 1], cierra }, fn)` le sacan una porción → `tajada(g, cajaDe(p.a, 540, 860, o), { t0: 1, letras: [4, 6], cierra: 1.5 }, () => palabra(g, p.a, 540, 860, o))`
- `corte(g, caja, { t0, ang, resto: 24, separa }, fn)` partida por una recta que nunca termina de encajar

**Relevo**
- `relevo(g, x, y, '¿quién|[]?', opciones, { por, tt, s: 210, s2 })` `[]` = hueco; se abre o se cierra y corre al resto. `tt` = segundo de cada cambio → `relevo(g, 60, 1080, 'te falta|un buen|[]', ['setter', 'sistema'], { por: 'tacha', a: 'i', s: 340, tt: [1.9] })`
  - `por`: `corte` · `tacha` (tachón de imprenta; empieza 0,62 s antes del cambio) · `barrido` · `letra` (cambian solo las letras distintas) · `borra` (borra y escribe) · `tambor` (`fin: 2`, `vueltas: 2`; frena en la última)
  - Cada opción que haya que leer, 0,7 s o más · la frase fija es la misma toda la pieza: si la cambias en el medio, salta · hueco y frase en el mismo renglón solo con palabras cortas · `tachon(g, caja, k)` el tachón solo, `k` de 0 a 1

**Banda**
- `banda(g, { y: 1288, al: 356, pal, t0, tf, llena, a, s, tt }, textos | caja => …)` → `banda(g, { pal: 'bermellon', a: 'i', tf: 2.6 }, ['pagás anuncios para dejar', '#leads'])`. `llena: 2` tapa el cuadro en 0,12 s; después sigue con otra escena
- `partida(g, { pales: ['manteca', 'vino'], parte: 1.3, tf }, textos, caja => …, caja => …)` se parte y cada mitad lleva su idea → `c => palabra(g, p.b, 60, c.cy, { a: 'i', s: 150 })`
- `tiras(g, items, { y0: 1096, al: 132, tt, pales, sg })` una franja por ítem · `cinta(g, y0, y1, pal, fn)` la franja cruda, para animarla a mano. Adentro, `g.P` son las tintas de la franja

**Listas y números**
- `apila(g, x, y, items, { s: 190, s2: 84, tt, todas, cierra, medio })` el activo va grueso y lo ya dicho se afina y se junta → `apila(g, 60, 960, p.a, { medio: true })`
- `numero(g, x, y, { de: 1, hasta: 3, t0, pasos, formato })` cambia a golpes y el último llega ancho. Solo números del mecanismo · `hora(g, x, y, '21:47', { s: 120, tt: { 1.2: '21:48' } })`

**Espacio, máscara y salida** (con cuentagotas)
- `acostado(g, fn, { lado: 1|-1 })` adentro, el lienzo es de 1920 × 1080 girado un cuarto de vuelta (x corre a lo alto) y vale cualquier ayuda. Cuadro lleno: `acostado(g, () => verbo(g, 80, 540, 'seguimiento', { gesto: 'ola', a: 'i', s: 620, an: 1760 }))`. Al costado de su cabeza: `acostado(g, () => palabra(g, 'automatizar', 700, 124, { a: 'i', s: 190, an: 1100 }))`; con `lado: -1`, al otro costado
- `sangra(g, fn)` avisa que la letra se sale del cuadro a propósito → `sangra(g, () => palabra(g, 'chau', -30, 1300, { a: 'i', s: 560, an: 1300 }))`
- `plano(g, 'id', w, h, () => dibujo quieto, { rx: -0.9 | ry: 0.8, x, y, corre })` letra impresa en un piso (`rx` negativo) o una pared (`ry`); `corre` la hace avanzar. 1 de cada 40
- `ventana(g, () => letras, () => adentro)` lo de adentro se ve solo por la letra · `mete(g, caja, { t0 }, fn)` se mete por el trazo más grueso hasta llenar el cuadro y devuelve `true` → sigue con `g.P = alReves(g.P)`
- `pisa(g, fnA, fnB)` dos palabras que se cruzan a propósito, con el cruce en otro tono · `flecha(g, x0, y0, x1, y1, { e: 22 })`: Mona Sans no trae → ni ←
- `sale(g, { t0, modo, y }, fn)` `corte guillotina achata lado cerca`. Lo normal es terminar quieto y que corte el editor

**Números sueltos**: `cae(t, t0)` escala de gigante a 1 · `pasa(t, t0)` crece, se pasa y vuelve · `alCorte(t, fin)` acelera hacia el corte · `imprenta(t, t0)` el golpe de Prensa de 0 a 1 · `temblor(t, t0)` en em · `compas(palabras, { t0, dur })` · `ya(t, t0)` · `pon(g, s, x, base, st)` escribe apoyado en la línea · `largoT(s, st)` ancho · `ajusta(s, st, an)` · `parte(s, st, an)` renglones · `bz(a, b, c, d)` curva propia

## Trampas
- `render.py` puede avisar `LETRA CHICA` (algo quedó en menos de 56 px) y `FRASE LARGA` (más de 3 renglones en `voz`). Se arreglan acortando el texto, no agrandando a mano.
- El peso y el ancho se animan sin costo, pero nunca con `b` (desenfoque): guarda una imagen por cada valor.
- `V9.lista` es del motor (carga fuentes). La lista que se apila es `apila`. `g.frase` no se usa: entra desenfocada y con otra letra.
- En `voz`, `escalon` y `relevo` los textos van enteros en `def`, con sus marcas; nunca se arman a mano dentro de la pieza.
- `tt` cuenta palabras y `#de_cero` es una sola. Si faltan segundos, las que sobran entran cada 0,25 s.
- Las opciones que cambian el armado (`s`, `sg`, `an`, `s2`) son fijas: no se animan con `t`. Para eso está `pasa`, o `g.en` alrededor.
- En una capa `sobre`, para tapar el cuadro usa `banda` con `llena` o `cinta(g, 0, 1920, …)`; `g.fondo()` ahí tapa para siempre.
- Relevo con «¿…?»: si el signo va pegado al hueco, escríbelo pegado (`[]?`) y toma la voz del hueco.

## Tres ejemplos completos
```js
{ const { pieza, dialogo, tintas, prensa, letras, escalon, cajaDe, pr } = V9
  // 1 · Voz: la objeción imitada, sin burbuja
  pieza('t-ej-1', 'ejemplos', { pal: 'plano', hold: 3.2, sobre: true, que: 'Voz: el otro pregunta en fina y la persona contesta en gruesa', a: ['~¿y si suena a bot?', 'leé el chat'] }, (g, t, p) => {
    dialogo(g, 540, 1300, p.a, { s: 190, tt: [0, 0.12, 0.24, 0.4, 0.52, 1.3, 1.42, 1.54] })
  })
  // 2 · Prensa: contraposición con destello de tintas en el golpe
  pieza('t-ej-2', 'ejemplos', { pal: 'manteca', hold: 2.6, que: 'Prensa: contratar se achata cuando entra ordenar', a: ['contratar', 'ordenar'] }, (g, t, p) => {
    tintas(g, 0.98, { destello: true }); prensa(g, p.a, { tt: [0, 0.88], altos: [[1, 0], [1, 3]] })
  })
  // 3 · Verbo con un gesto propio, escrito con letras(): una «o» se ensancha y las demás se afinan y se juntan
  pieza('t-ej-3', 'ejemplos', { pal: 'pino', hold: 3.6, que: 'Verbo: en «foco» una letra se ensancha y las demás le ceden el lugar', a: 'una cosa por vez', b: 'foco' }, (g, t, p) => {
    escalon(g, 60, 420, p.a, { a: 'i', s2: 100, tt: [0, 0, 0, 0] }); const c = cajaDe(p.b, 60, 1320, { a: 'i', s: 400 }), k = pr(t, 1.2, 0.4, 'io5')
    letras(g, p.b, 60, 1320, c.st, i => i === 1 ? { an: 125, sx: 1 + 0.35 * k } : { an: 125 - 50 * k, w: 880 - 560 * k }, { a: 'i' })
  })
}
```
