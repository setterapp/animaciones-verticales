# Cómo escribir una animación nueva

Añádela al final de un archivo de `piezas/` y suma su nombre en el `lista.js` de esa carpeta. `render.py` y la galería la encuentran solos. El motor es `comun/motor.js`; cada colección suma lo suyo en su `kit.js`.

Lienzo de **1080×1920**. Una pieza es una función pura del tiempo: `t` en segundos, de 0 a `D` (= `hold`). Mismo `t`, mismo fotograma. Nada de `Math.random()`, `Date`, `setTimeout`, CSS ni variables que se acumulen: para azar, `rnd(i, semilla)`.

```js
{ const { pieza, pr, res, mix, cl, rnd, alfa, col, TAU } = V9, { sin, cos, PI, min, max, floor } = Math
  pieza('x-nombre', 'familia', { pal: 'paleta', hold: 4, que: 'qué se ve, en una línea', a: 'texto *editable', b: ['uno', 'dos'] }, (g, t, p, D) => {
    g.frase(p.a, 540, 960, { s: 140, t0: 0.2 })
  })
}
```

- `def`: `pal` paleta · `hold` duración · `que` descripción · `sobre: true` capa transparente para poner encima de un video · `sale: true` fundido final · `deriva` acercamiento lento de toda la pieza (0.03 por defecto, 0 = quieta). Todo texto visible va en `def` como string o lista de strings, para poder editarlo desde la galería.
- `g.P` = colores de la paleta: `bg` fondo, `tx` tinta, `mu` apagado, `ln` línea, `sf` superficie, `ac` acento, `b` segundo color, `on` texto sobre acento. Usar estos y no colores sueltos, salvo que la pieza lo pida.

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

Fuente nueva: `@font-face` en `comun/motor.css` con el archivo en `comun/fonts/`, y en `kit.js` `V9.fuente('z', '"Nombre",sans-serif', { ls: -0.03, w: 700 })`; se usa con `f: 'z'`.

## Objetos 3D de verdad
`g.solido(mapa, x, y, { s, rx, ry, rz, mat, c, o, b, z, u })`: `mapa` es GLSL con `float map(vec3 p)`, la distancia con signo a un objeto que cabe en una esfera de radio 1,25 (y hacia arriba). `mat`: `cromo` · `negro` (cromo oscuro) · `yeso` (mate blanco y negro, foto de estudio) · `color` (satinado de color `c`). Para varios colores, sumar `vec3 tinte(vec3 p)`. `u: {a0…a5}` llegan como `float a0…a5` para animar la forma.

Ayudas GLSL: `rot(a)` (mat2) `smin(a,b,k)` `sdEsf(p,r)` `sdCaja(p,medio,redondeo)` `sdToro(p,R,r)` (en el plano xy) `sdCil(p,r,medioAlto,redondeo)` (eje y) `sdCap(p,a,b,r)` `sdCono(p,a,b,ra,rb)` `sdElip(p,r)` `extr(d2d,p.z,medioFondo,redondeo)` (da volumen a una forma plana).

Trampas: si la forma se deforma (torsión, escalas distintas), multiplicar el resultado por 0.6–0.8 o salen agujeros. `mapa` va en una constante fuera de la pieza: cada texto distinto es un programa que se compila, así que lo que se anima entra por `u`, nunca escribiendo el número dentro del texto. Uno o dos sólidos por fotograma; muchas copias iguales, con `g.sprite`.

Shader a pantalla completa: `g.gl(fs, { a0… }, [g.textura(id, fn)])`, con `void main(){ vec2 p = L; … o = vec4(color, 1.); }` (`L` en unidades del lienzo; `tex(T0,p)`, `texB(T0,p,nivel)`, `fbm`, `vn`, `h1`).

## Rendimiento
Menos de 14 ms por fotograma a 540×960. Lo caro: `c.filter`, `g.borroso`, sombras (`shadowBlur`) y crear degradados o canvas en cada fotograma. Lo estático va a `g.sprite`.

## Revisar

`uv run render.py <nombre> --foto 1.2` saca un fotograma. Mira al menos tres momentos: la entrada, el medio y el final.
