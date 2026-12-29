# DaVinci Resolve

Para quien quiere seguir editando a mano. Las piezas transparentes salen en `.mov` ProRes 4444 y entran con su transparencia sin tocar nada. Los subtítulos, en `.srt`.

## Orden de pistas

Video abajo, gráficos encima, subtítulos arriba de todo. Un gráfico opaco por encima de los subtítulos los borra sin avisar. En audio: voz, efectos y música, cada uno en su pista.

## Proyecto vertical

- 1080×1920, con los cuadros por segundo de la cámara. Se fijan antes de importar: después no se pueden cambiar.
- En escalado de imagen, «Scale full frame with crop». Si no, un clip horizontal entra con franjas.
- Guarda un proyecto plantilla con las pistas, el estilo de subtítulos y la cadena de voz ya puestos, y duplícalo. El estilo de la pista de subtítulos no se puede fijar por programa.
- En la cadena de voz el limitador va al final. El volumen de la pista y la compensación del compresor se aplican después del limitador de la pista: sube la voz en el clip.

## Manejarlo por programa

La API de Resolve (Python o Lua) puede montar, pero tiene trampas. Probado en Resolve Studio 21. Guarda con `SaveProject()` después de cada paso.

| Llamada | Qué pasa | En su lugar |
|---|---|---|
| `AutoSyncAudio` | puede quedarse colgado | `sincronizar.py` |
| `GrabStill`, `ExportStills` | cierra el programa | `ExportCurrentFrameAsStill`, o un render corto |
| `ApplyGradeFromDRX` en clips Rec.709 | cierra el programa | `SetCDL` en el nodo 1 |
| `CreateSubtitlesFromAudio` | no crea la pista | importar el `.srt` |
| `AppendToTimeline` con una imagen fija | puede dejar un solo cuadro | usa un clip de video |
| `AppendToTimeline` con un `.srt` | lo pone al final si ya hay clips | añádelo primero, con la línea de tiempo vacía y el primer subtítulo en 0 |

- `endFrame` no se incluye: usa inicio + cantidad.
- **`Pan` no va en píxeles.** Con un clip 4K horizontal en 1080×1920, una unidad mueve unos 3,2 píxeles. Mide en un cuadro exportado.
- En clips girados por la cámara, los recortes de arriba y abajo están invertidos.
- El visor no se actualiza al cambiar una propiedad: mueve el cabezal un cuadro.
- Si regeneras un archivo ya importado, **cámbiale el nombre**: Resolve guarda los datos del primero.
- Renders: si `StartRendering` devuelve `False`, cierra las ventanas flotantes, borra la cola, espera dos segundos y vuelve a intentar. Comprueba que el archivo tenga imagen y sonido.
- No borres ni muevas la carpeta de salida mientras exporta.
- Un programa que borra o reconstruye la línea de tiempo tiene que abrir su proyecto y su línea por nombre, y parar si no coinciden. Si no, puede vaciar otra que estaba abierta.

## Color por nodos

Un nodo por tarea, en este orden: entrada de color, reducción de ruido, balance, exposición y contraste, piel, cara con una ventana suave, fondo, viñeta, curvas y salida de color. El trabajo va entre los dos nodos de conversión («Color Space Transform»), en el espacio amplio de DaVinci: aguanta mejor los cambios.

Para comprobarlo, mira las tres curvas de la imagen: los grises tienen que alinearse, la cara queda entre el 60 y el 70 % y nada toca el techo. Después recorre el clip entero, no solo un cuadro.
