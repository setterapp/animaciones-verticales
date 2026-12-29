# Editar un video hablado

Lo que setterapp.ai aprendió editando sus reels, anuncios y videos largos: cómo elegir la toma, cortar, limpiar la voz, poner subtítulos y gráficos, y comprobar el resultado antes de publicar. Los números salen de videos medidos y corregidos. Son un punto de partida: el gusto de la persona manda.

## Qué leer

| Vas a… | Lee |
|---|---|
| Elegir tomas y cortar | [cortes.md](cortes.md) |
| Limpiar la voz, sumar música y efectos | [sonido.md](sonido.md) |
| Poner subtítulos | [subtitulos.md](subtitulos.md) |
| Encuadrar, respetar los botones de Instagram, tocar el color, grabar mejor | [imagen.md](imagen.md) |
| Decidir qué gráficos poner, cuándo y cómo se mueven | [ritmo.md](ritmo.md) |
| Hacer un video de YouTube, su miniatura o clips | [horizontal.md](horizontal.md) |
| Montar en DaVinci Resolve | [resolve.md](resolve.md) |
| Exportar y revisar antes de publicar | [exportar.md](exportar.md) |

## Qué hace falta

- **ffmpeg** instalado (trae `ffprobe`): `brew install ffmpeg` en Mac, `winget install ffmpeg` en Windows, `apt install ffmpeg` en Linux. Y `uv`, como el resto del repo.
- **Una transcripción con el tiempo de cada palabra.** Las herramientas usan Scribe, de ElevenLabs, que se paga por hora de audio (0,20 USD la hora en noviembre de 2026; mira el precio actual). La persona crea su clave y la guarda ella misma en un archivo `.env` en la raíz del repo, con la línea `ELEVENLABS_API_KEY=…`. No le pidas que la pegue en el chat ni la imprimas. Antes de transcribir, dile cuántos minutos son y cuánto cuesta.
- Si ya tiene otra transcripción por palabra, sirve con esta forma: `{"words": [{"text": "hola", "start": 1.20, "end": 1.48, "type": "word"}]}`.

## El recorrido

Los originales no se tocan. Trabaja en una carpeta propia, por ejemplo `videos/mi-video/`.

```bash
H=edicion/herramientas; V=videos/mi-video

uv run $H/transcribe.py $V/toma.mp4 --language es                 # → $V/edit/transcripts/toma.json
uv run $H/pack_transcripts.py --edit-dir $V/edit                  # → $V/edit/takes_packed.md: léelo y elige
uv run $H/cut_points.py $V/toma.mp4 --range 57.2,60.6 --range 63.4,65.8 --json $V/cortes.json
uv run $H/montar.py $V/cortes.json --video $V/toma.mp4 --salida $V/corte.mp4
uv run $H/subtitulos.py --transcript $V/edit/transcripts/toma.json --cortes $V/cortes.json --salida $V/subs
uv run render.py $V/subs.js --sobre $V/corte.mp4 --hoja 12        # mira y corrige
uv run render.py $V/subs.js --sobre $V/corte.mp4 --salida $V/final.mp4
uv run $H/verify_cut.py $V/final.mp4 --source-transcript $V/edit/transcripts/toma.json --cuts $V/cortes.json --srt $V/subs.srt
```

Con un micro aparte: transcribe el micro en vez del video, saca el desfase con `sincronizar.py camara.mp4 micro.m4a` y pásalo a `montar.py` con `--audio` y `--desfase`. Si se oyen respiraciones o saliva, pasa antes `respiraciones.py`.

Para sumar animaciones, escribe un archivo que las junte sobre el corte (`GUIA.md`, `g.animacion`) y usa los tiempos de las palabras ya cortadas, los del `.srt`. Los subtítulos van siempre encima de todo.

## Las herramientas

| | |
|---|---|
| `transcribe.py` · `transcribe_batch.py` | un archivo · una carpeta entera. Lo ya transcrito no se vuelve a pagar |
| `pack_transcripts.py` | las frases con sus tiempos y un mapa de tomas: dónde la persona volvió a empezar |
| `cut_points.py` | lleva cada corte al silencio que hay junto a la palabra |
| `timeline_view.py` | fotogramas, onda y palabras de un tramo en una imagen, para decidir un corte dudoso |
| `sincronizar.py` | calza el micro aparte con la cámara |
| `respiraciones.py` | baja los ruidos entre palabras sin tocar la voz |
| `montar.py` | une los pedazos, encuadra, empareja el volumen y pasa el HDR a color normal |
| `subtitulos.py` | subtítulos cortos en `.srt` y como animación |
| `verify_cut.py` | vuelve a escuchar el resultado y lo compara con lo planeado |

## Reglas que ahorran rehacer

- **Mide antes de suponer.** Con `ffprobe`: orientación, cuadros por segundo, si es HDR, frecuencia del audio y duración. La mitad de los errores raros salen de ahí.
- **Las herramientas miden; los cortes los decides tú**, leyendo lo que se dice.
- **Muestra antes de sacar el video entero:** una hoja de fotogramas o un tramo corto. Un render largo se lanza cuando la persona ya aprobó.
- **Cambiar un corte mueve todo lo que cuelga de los tiempos:** subtítulos, gráficos y sonidos. Rehazlos en el mismo paso.
- **Lo aprobado no se mueve.** Si pide sumar algo, lo demás queda donde estaba.
- **Di lo que no comprobaste.** Puedes medir el sonido, no oírlo: la mezcla la aprueba la persona con sus oídos.
- **Nada inventado:** cifras, testimonios y chats de un video tienen que ser reales o verse claramente como ejemplo.
