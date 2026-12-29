# Animaciones verticales

1.516 animaciones 9:16 para Reels, TikTok, Shorts e historias. Cambias el texto y el color, y sale el video a 60 fps.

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

Abre Claude Code en la carpeta y pega la orden. También puedes pedirlo con tus palabras: «haz tres animaciones para un video sobre seguimientos, con mi texto». Claude instala lo que falta.

### En la terminal

Necesitas [uv](https://docs.astral.sh/uv/getting-started/installation/) y Google Chrome. Lo demás se descarga solo la primera vez.

```bash
uv run render.py x-reco-cano
uv run render.py x-reco-cano --props '{"tit": "Del reel a la *venta"}'
```

El video queda en `videos/`. Las transparentes salen en `.mov` (ProRes 4444, para DaVinci Resolve, Premiere o Final Cut) y pesan unos 25 MB por segundo; las demás, en `.mp4`. Todas las opciones: `uv run render.py --help`.

En los textos, `*palabra` la destaca y `|` es un salto de línea.

## Qué puedes hacer

Usarlas gratis en tus videos, también en los de tu empresa y en los que haces para tus clientes. No puedes revender ni redistribuir las animaciones o su código. Los detalles, en [LICENSE.md](LICENSE.md).

Los nombres, chats y números que se ven son inventados. Cámbialos por los tuyos y no los presentes como resultados reales.

Hecho por [setterapp.ai](https://setterapp.ai).
