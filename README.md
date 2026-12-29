# Animaciones verticales

1.516 animaciones para Reels, TikTok, Shorts e historias, hechas con código. Úsalas como están, cámbiales lo que quieras, júntalas en un video o pídele a Claude una nueva hecha con las mismas piezas. Trae además lo que aprendimos editando videos, para que Claude edite los tuyos.

| Colección | Animaciones | Para qué |
|---|---|---|
| Explicar una idea | 504 | Láminas ilustradas: embudos, seguimiento, tiempos, equipo, datos |
| Textos | 506 | Ganchos, subtítulos, preguntas, listas y cierres, solo con letras |
| Redes | 506 | Escenas dentro del móvil: DMs, historias, comentarios, notas de voz, llamadas |

595 de ellas son transparentes, para ponerlas encima de tu video.

## Empezar

1. Descarga el repo: botón verde **Code → Download ZIP**, y descomprímelo. O `git clone https://github.com/setterapp/animaciones-verticales`.
2. Abre `index.html` con doble clic. Es la galería: busca, abre una animación, cambia sus textos y su color.
3. Toca **Copiar orden** y sigue por uno de estos dos caminos.

### Con Claude Code

Abre Claude Code en la carpeta y pídelo con tus palabras. No tienes que elegir de la galería ni quedarte con lo que hay:

- «Haz un video de 15 segundos sobre seguimientos: empieza con una pregunta, sigue con un chat y cierra con mi marca.»
- «Toma `x-reco-cano`, que vaya más rápido, en mis colores, y que al final la ficha se caiga.»
- «Pon estos tres textos encima de `toma.mp4`, justo cuando los digo.»
- «Edita `toma.mp4`: quédate con la mejor toma, quita las pausas, ponle subtítulos y dos gráficos.»
- «Inventa una animación de una agenda que se llena sola, en cuadrado.»

Claude instala lo que falta.

### En la terminal

Necesitas [uv](https://docs.astral.sh/uv/getting-started/installation/) y Google Chrome. Lo demás se descarga solo la primera vez.

```bash
uv run render.py x-reco-cano
uv run render.py x-reco-cano --props '{"tit": "Del reel a la *venta"}'
uv run render.py --buscar "reloj espera"            # encontrar una por lo que muestra
uv run render.py x-reco-cano --sobre toma.mp4       # ponerla encima de tu video
uv run render.py --copiar x-reco-cano mi-cano       # copiar su código para cambiarla
uv run render.py ejemplos/mezcla.js                 # un video con piezas de las tres colecciones
```

El video queda en `videos/`. Las transparentes salen en `.mov` (ProRes 4444, para DaVinci Resolve, Premiere o Final Cut) y pesan unos 25 MB por segundo; las demás, en `.mp4`. Todas las opciones: `uv run render.py --help`.

En los textos, `*palabra` la destaca y `|` es un salto de línea.

Para escribir las tuyas: [GUIA.md](GUIA.md) y los tres archivos de `ejemplos/`.

## Editar tus videos

La carpeta [edicion/](edicion/EDITAR.md) tiene el método con el que editamos en setterapp.ai: elegir la toma, cortar en el silencio, limpiar la voz, subtítulos, encuadre, color, qué gráfico poner y cuándo, YouTube, DaVinci Resolve y cómo revisar antes de publicar. Vienen también las herramientas que hacen esos pasos.

Necesitas además [ffmpeg](https://ffmpeg.org/download.html). La transcripción usa ElevenLabs con tu propia clave y se paga por hora de audio; Claude te dice el costo antes. Lo demás corre gratis en tu computadora.

## Qué puedes hacer

Usarlas, cambiarlas y combinarlas gratis en tus videos, también en los de tu empresa y en los que haces para tus clientes. No puedes revender ni redistribuir las animaciones o su código. Los detalles, en [LICENSE.md](LICENSE.md).

Los nombres, chats y números que se ven son inventados. Cámbialos por los tuyos y no los presentes como resultados reales.

Hecho por [setterapp.ai](https://setterapp.ai).
