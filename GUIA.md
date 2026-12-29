# Guía del motor

Todo se dibuja con código sobre un lienzo. Un archivo tuyo puede vivir en `mias/` o en cualquier carpeta de tu proyecto, y se saca con `uv run render.py <ruta>`.

```js
estudio({ kit: 'textos', formato: '9:16' }, V9 => {
  const { pieza, pr, mix } = V9
  pieza('mi-video', 'mias', { hold: 6, pal: { bg: '#101418', tx: '#ffffff', ac: '#ff7a45' }, titulo: 'hola' }, (g, t, p, D) => {
    // g = lienzo · t = segundo actual · p = lo de arriba (p.titulo) · D = duración (hold)
  })
})
```

Opciones de `estudio`, todas opcionales:

| | |
|---|---|
| `kit` | `'explica'`, `'textos'` o `'redes'`: suma las ayudas de esa colección a `g` y a `V9` (ver su `ESTILO.md`). Sin kit queda el motor solo |
| `formato` | `'9:16'` (por defecto) · `'4:5'` · `'1:1'` · `'16:9'` · `[ancho, alto]`. Las medidas del lienzo son `V9.W` y `V9.H` |
| `audio` | `'musica.mp3'`, o una lista de `{ src, en, desde, hasta, volumen }`: `en` = segundo del video en que empieza; `desde` y `hasta` = qué parte del sonido |
| `letras` | `{ '*': 'letras/Mia.woff2' }` cambia todas las letras; `{ g: 'Georgia' }`, solo esa clave. Archivo o letra instalada |
| `colores` | `{ '#ffffff': '#ffe9d6' }` cambia un color escrito dentro de las ayudas del kit (fichas, resaltador, burbujas). `--colores` dice cuáles usa |
| `usa` | `'comun.js'`, o una lista: carga antes otro archivo tuyo, para compartir funciones entre varios videos |

Las rutas de fotos, videos, sonidos y letras se cuentan desde la carpeta de tu archivo. Si registras varias piezas sale la última; las otras, con `--otra <nombre>`. Las ayudas de los kits están pensadas en 1080×1920: en otro formato, úsalas con `g.capa` y acomoda la caja.

## Juntar animaciones, video y ayudas

**`g.animacion(nombre, opciones)`** pinta cualquier animación de la galería, o una de tu mismo archivo, como una capa más.

| Opción | |
|---|---|
| `x, y` · `w, h` | centro y tamaño de la caja; basta con uno de los dos lados. Por defecto, todo el cuadro |
| `ajuste` · `fx, fy` | `'llena'` recorta, `'entra'` deja aire · qué parte se ve al recortar, de 0 a 1 |
| `desde` · `hasta` | en qué segundo entra y sale. Sin `hasta`, sale al terminar; con `queda: true` se congela al final; con `repite: true` vuelve a empezar |
| `empieza` · `velocidad` · `tiempo` | desde qué segundo de la animación arranca · 2 = el doble de rápido · `u => …` para llevar su reloj a mano (pausas, marcha atrás) |
| `props` · `pal` · `colores` · `sinFondo` | sus textos · su paleta · cambiar un color suelto · quitarle el fondo. Sin fondo, `explica/` pasa sus títulos a crema: van sobre algo oscuro |
| `giro` · `r` · `o` · `b` | grados · esquinas redondeadas · opacidad · desenfoque |
| `entra` · `sale` | segundos de fundido |
| `mezcla` · `filtro` | modo de mezcla del canvas (`'multiply'`, `'screen'`) · filtro CSS |
| `id` | obligatorio y distinto si pones dos veces la misma con los mismos textos a la vez |

Todas pueden cambiar en cada fotograma: `x: mix(300, 780, pr(t, 1, 0.5))`. Devuelve su caja `{ x, y, w, h, x0, y0, x1, y1 }`, o `null` si en ese momento no se ve.

**`g.capa(kit, def, (h, K, u) => { … }, opciones)`** dibuja con las ayudas de otro kit sin cambiar el tuyo. `h` es un lienzo transparente de 1080×1920, `K` el `V9` de ese kit, `u` los segundos desde que entró y `def` sus colores (`{ pal: 'noche' }`). Acepta las mismas opciones de lugar y tiempo.

```js
g.capa('redes', { pal: 'noche' }, (h, K) => K.wa(h, 'hola, info', 60, 900, { s: 110, t0: 0.4 }), { desde: 2, x: 300, w: 600 })
g.capa('explica', { pal: 'rojo' }, h => h.objeto('puerta', 540, 1000, { s: 600 }))
```

**`g.video(ruta, x, y, w, h, opciones)`** pinta un video cuadro por cuadro; `x, y` es la esquina de arriba a la izquierda. Acepta `desde`, `hasta`, `empieza`, `velocidad`, `r`, `giro`, `fx, fy`, `o`, `filtro`. El video va mudo: su sonido se suma en `audio`, con el mismo archivo (`audio: 'toma.mp4'`).

Lo que se llama después queda encima. Si solo quieres poner una animación sobre una toma, es más rápido `--sobre toma.mp4`, que conserva su sonido y su duración.

## Cambiar una que ya existe

`uv run render.py --copiar x-reco-cano mi-cano` deja en `mias/mi-cano.js` el código de esa animación y las ayudas que usa, y comprueba que se vea igual que la original. Desde ahí todo se puede tocar.

Para lo más común no hace falta copiarla. Estas dos valen con `--props` en cualquier animación:

- **`velocidad`**: `1.5` la acelera entera, `0.7` la frena, y la duración se ajusta sola. Para cambiar solo un tramo, copia y mueve sus tiempos.
- **`colores`**: algunas escenas llevan colores propios que no siguen a `pal` (los cuartos de `redes/`, los papeles de `explica/`, las burbujas). `uv run render.py r-muestra-2 --colores` los lista, del más usado al menos, y `--props '{"colores": {"#viejo": "#nuevo"}}'` los cambia.

## Colores

`pal` es el nombre de una paleta o los tuyos: `{ bg, tx, ac }`, en `#rrggbb`. Lo que no digas se calcula. `{ de: 'azul', ac: '#0a7cff' }` parte de una paleta y cambia solo eso.

En `explica/` el papel tiñe un poco la tinta, como en una impresión: si necesitas el color exacto de una marca, sácalo con `--foto` y mídelo.

## Cómo se piensa una pieza

Una pieza es una función pura del tiempo: `t` en segundos, de 0 a `D` (= `hold`). Mismo `t`, mismo fotograma. Nada de `Math.random()`, `Date`, `setTimeout`, CSS ni variables que se acumulen: para azar, `rnd(i, semilla)`.

- `def`: `pal` paleta · `hold` duración · `que` descripción · `sobre: true` capa transparente para poner encima de un video · `sale: true` fundido final · `deriva` acercamiento lento de toda la pieza (0.025 en `explica/`, 0 en lo demás). Todo texto visible va en `def` como string o lista de strings, para poder cambiarlo con `--props`.
- `g.P` = colores de la paleta: `bg` fondo, `tx` tinta, `mu` apagado, `ln` línea, `sf` superficie, `ac` acento, `b` segundo color, `on` texto sobre acento. Con estos, la pieza cambia de color entera al cambiar `pal`.

## Tiempo
| | |
|---|---|
| `pr(t, t0, d, curva)` | 0→1 desde `t0` en `d` s. Curvas: `out` (por defecto) `out5` `out2` `in` `in2` `inout` `io5` `sua` `expo` `back` `lin` |
| `res(t, t0, f, z)` | resorte 0→1 (`f` vueltas/s, `z` freno: 0.3 rebota, 0.6 apenas) |
| `mix(a,b,k)` `cl(v,0,1)` `rnd(i,s)` `ruido(x,y,z)` | mezcla, límite, azar fijo, ruido suave −1…1 |

## Dibujo (métodos de `g`; `g.c` es el contexto 2D ya escalado)
| | |
|---|---|
| `g.txt(s, x, y, {s,w,f,c,a,o,b,sc,r,tr,ls,it})` | texto suelto. `s` tamaño, `w` peso, `f` fuente, `c` color, `a` `'i'` izquierda / `'d'` derecha / centro, `o` opacidad, `b` desenfoque, `sc` escala, `r` giro, `tr` solo contorno, `ls` tracking en em. `y` = centro óptico |
| `g.frase(s, x, y, {s,t0,paso,d,a,c,ck,w,f,lh,tf,sube})` | entra palabra a palabra, de desenfocada a nítida. `*palabra` = serif cursiva en acento, `\|` = salto de línea, `tf` = cuándo se va |
| `g.cabe(s, ancho, tope, w)` · `g.mide(s, o)` | tamaño para que la frase entre en `ancho` · ancho de un texto |
| `g.rect(x,y,w,h,r,relleno,trazo,lw)` `g.circ(x,y,r,…)` `g.elip` `g.poli(pts,…)` `g.linea(pts,color,lw,dash)` `g.path(d,…)` `g.ico(n,x,y,tam,color)` | formas. Iconos: chat corazon reloj cal check cruz persona play tel flecha rayo lupa enviar estrella |
| `g.en(x,y,{s,sx,sy,r,o}, c => {})` | grupo trasladado, escalado, girado |
| `g.cam(x,y,s,r, c => {})` | cámara 2D: centra (x,y) con zoom s |
| `g.recorta(c => ruta, c => dentro)` | máscara |
| `g.borroso(b, c => {}, o)` | desenfoca un grupo entero (caro: solo mientras se mueve) |
| `g.sprite(id,w,h,fn)` + `g.pega(sp,x,y,o)` | dibujo guardado: lo pesado se dibuja una vez |
| `g.puntosDe(id,n,fn)` | n puntos sobre la forma de un dibujo (partículas que arman letras) |
| `g.burbuja(x,y,s,{lado,s,sc,puntos})` | burbuja de chat |
| `g.foto(src,x,y,w,h,{r,filtro,zoom,fx,fy})` | foto; devuelve `false` si no hay, y entonces la pieza dibuja su relleno |
| `V9.cam3({rx,ry,rz,d,f,cx,cy})` | proyector 3D: `(x,y,z) → [X,Y,escala,z]` |
| `V9.curva` `bez` `punto` `parcial` `reparte` `rectR` | trazos: `parcial(pts,0,k)` = línea que se dibuja |

Fuentes (`f`): `g` Geist · `i` Inter · `x` Mona Sans ancha · `n` Mona Sans angosta · `a` Anton · `s` Instrument Serif cursiva · `r` Instrument Serif recta · `c` Snell Roundhand en Mac, Caveat en el resto · `m` Geist Mono · `h` Caveat, a mano.

Letra propia: `letras` en `estudio({ … })`. Con una clave nueva, `letras: { z: 'letras/Mia.woff2' }`, se usa con `f: 'z'`. Las animaciones de `textos/` juegan con el grosor y el ancho de Mona Sans: con otra letra pierden parte del gesto.

## Objetos 3D de verdad
`g.solido(mapa, x, y, { s, rx, ry, rz, mat, c, o, b, z, u })`: `mapa` es GLSL con `float map(vec3 p)`, la distancia con signo a un objeto que cabe en una esfera de radio 1,25 (y hacia arriba). `mat`: `cromo` · `negro` (cromo oscuro) · `yeso` (mate blanco y negro, foto de estudio) · `color` (satinado de color `c`). Para varios colores, sumar `vec3 tinte(vec3 p)`. `u: {a0…a5}` llegan como `float a0…a5` para animar la forma.

Ayudas GLSL: `rot(a)` (mat2) `smin(a,b,k)` `sdEsf(p,r)` `sdCaja(p,medio,redondeo)` `sdToro(p,R,r)` (en el plano xy) `sdCil(p,r,medioAlto,redondeo)` (eje y) `sdCap(p,a,b,r)` `sdCono(p,a,b,ra,rb)` `sdElip(p,r)` `extr(d2d,p.z,medioFondo,redondeo)` (da volumen a una forma plana).

Trampas: si la forma se deforma (torsión, escalas distintas), multiplicar el resultado por 0.6–0.8 o salen agujeros. `mapa` va en una constante fuera de la pieza: cada texto distinto es un programa que se compila, así que lo que se anima entra por `u`, nunca escribiendo el número dentro del texto. Uno o dos sólidos por fotograma; muchas copias iguales, con `g.sprite`.

Shader a pantalla completa: `g.gl(fs, { a0… }, [g.textura(id, fn)])`, con `void main(){ vec2 p = L; … o = vec4(color, 1.); }` (`L` en unidades del lienzo; `tex(T0,p)`, `texB(T0,p,nivel)`, `fbm`, `vn`, `h1`).

## Recetas

- **Poner algo justo sobre una letra:** el ancho de lo que va antes es `g.mide(s.slice(0, i), o)`, con las mismas opciones que usas en `g.txt`. En `textos/`, `V9.largoT`.
- **Tapar líneas de atrás en una pieza transparente:** no hay fondo con que taparlas. Borra con `g.c.globalCompositeOperation = 'destination-out'`, pinta la forma y vuelve a `'source-over'`.
- **Que una escena nazca de otra:** haz crecer un objeto hasta que sea el fondo de la siguiente (`ejemplos/transicion.js`).
- **Seguir la voz:** `subtitulos.py` (`edicion/EDITAR.md`) deja el segundo exacto de cada frase; úsalos en `desde`.

## Rendimiento
Menos de 14 ms por fotograma a 540×960. Lo caro: `c.filter`, `g.borroso`, sombras (`shadowBlur`) y crear degradados o canvas en cada fotograma. Lo estático va a `g.sprite`.

## Revisar

- `--hoja 12`: doce fotogramas en una imagen. `--desde 1 --hasta 1.6` mira solo ese tramo.
- `--foto 1.2`: un fotograma entero.
- Las dos aceptan `--sobre toma.mp4`, para ver la pieza encima del video.
- `--ver`: vista previa en el navegador, con sonido. La barra espaciadora pausa y las flechas van de a un cuadro.
- `--borrador`: el video, rápido y a media resolución.
