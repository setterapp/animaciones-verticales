# Imagen: encuadre, zonas libres, color y grabación

## Zonas libres en vertical (1080×1920)

Instagram tapa partes del video con sus botones. Lo importante va dentro de **x 65–1015, y 270–1250**, que es la guía de Meta y vale para anuncios y reels.

Medido en un iPhone, en un reel sin anuncio:

| | Qué lo ocupa |
|---|---|
| Los 53 px de cada lado | se pierden: el video llena el alto de la pantalla y se recorta a lo ancho |
| Hasta y 230 | flecha de volver y botón de crear |
| x desde 915, y desde 1170 | columna de botones |
| y desde 1590 | nombre, texto y audio |

El video de fondo puede seguir debajo. Para comprobarlo, saca una hoja de fotogramas y mira los bordes.

## Encuadre

- **Mide dónde está la cara, no la calcules a ojo.** Mira varios fotogramas repartidos: la gente se inclina. A ojo es fácil errar 200 px.
- De horizontal a vertical, `montar.py --centro 0.46` recorta con la cara en ese punto del ancho.
- Acércate poco: **1,12 como máximo** en vertical. Una cara enorme incomoda y pierde definición.
- Un encuadre fijo por tramo. Cambia al volver de un gráfico, no en cada corte.

## Composiciones que funcionan

- **Cara a pantalla completa** y gráficos que entran a pantalla completa. Es la opción por defecto.
- **Cara arriba y pantalla abajo**, las dos a todo el ancho y con el subtítulo en la unión, para mostrar una demo. Sin franjas negras a los lados. El zoom se aplica solo a la pantalla.
- **Título arriba y video en una caja redondeada**, para el gancho o el cierre.
- Evita la cámara pequeña en una esquina de abajo: ahí están los botones.
- Si dudas entre dos, arma las dos en una sola imagen y que elija la persona.

## Color

Un video que ya sale bien de cámara no necesita color. Si hay que tocarlo, en este orden: exposición, balance, piel, ambiente. Primero la cara, después el fondo.

- **HDR:** muchos iPhone graban en HDR por defecto y, sin convertir, los colores salen lavados o cambian. `montar.py` y `render.py --sobre` lo convierten. Compruébalo con `ffprobe`: `color_transfer` en `arib-std-b67` o `smpte2084` es HDR.
- **Mide la exposición en la cara, no en todo el cuadro:** una pared blanca engaña.
- **Luz de lámpara, todo naranja:** baja apenas el rojo y sube apenas el azul, un 4 o 5 %. Más deja la cara azul.
- **Luces de color:** corrige sobre la piel y después baja la saturación del fondo. Mover la temperatura de todo el cuadro deja la cara amarilla o violeta.
- **Reducción de ruido:** poca. Si te pasas, la piel parece de cera. El ruido viene de la falta de luz.
- **Nitidez:** juzga al 100 % y con mano ligera; Instagram exagera los halos.
- Etalona un clip y copia a los de la misma luz, revisando cada uno.
- Mira el resultado en un teléfono antes de darlo por bueno: el reproductor del Mac lo muestra más claro.

## Grabar mejor ahorra más que editar

- **ISO, velocidad y balance de blancos fijos.** Con ISO automático el brillo sube y baja solo, y eso no se arregla bien después.
- Velocidad según la luz eléctrica: 1/50 a 25 cuadros donde la corriente es de 50 Hz, 1/60 a 30 donde es de 60 Hz. Evita el parpadeo.
- Luz principal a 45°, un poco por encima de los ojos y a un metro o menos. Las luces de color, solo al fondo. Que la pantalla no ilumine la cara.
- Perfiles planos (log) solo si la cámara graba en 10 bits.
- Micro cerca, a menos de 20 cm o de solapa por fuera de la ropa. Una palmada al empezar ayuda a sincronizar.
- Deja un segundo de silencio antes y después de cada frase que repitas.
