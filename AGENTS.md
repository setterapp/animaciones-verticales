# Animaciones verticales

1.516 animaciones hechas con código, el motor con el que se hicieron y una guía para editar videos hablados. **Son material, no plantillas.** Úsalas enteras, en pedazos, mezcladas, cambiadas por dentro o como punto de partida para algo que no existe. No hay nada que respetar: textos, tiempos, colores, letras, tamaños, formato y dibujos se cambian.

La persona que te habla quiere un video y casi nunca sabe programar: háblale claro y sin tecnicismos.

## Elige el camino según el pedido

| Pide | Haz |
|---|---|
| Una animación tal cual, con su texto o sus colores | `uv run render.py <nombre> --props '{…}'` |
| Más rápida, más lenta o con otros colores por dentro | `--props '{"velocidad": 1.5, "colores": {"#ffffff": "#ffe9d6"}}'`; qué colores usa: `--colores` |
| Que se mueva, se vea o termine distinto | `uv run render.py --copiar <nombre> <nuevo>` y edita `mias/<nuevo>.js` |
| Un video con varias escenas, o mezclar colecciones | un archivo en `mias/` con `g.animacion(…)`: `ejemplos/mezcla.js` |
| Que una escena se convierta en la otra | `ejemplos/transicion.js` |
| Algo que no está en la galería | dibújalo en `mias/`: `ejemplos/desde-cero.js`, `GUIA.md` y los `ESTILO.md` |
| Ponerla encima de su video | `uv run render.py <nombre o archivo> --sobre toma.mp4 --en 3.5` |
| Editar su video: cortar, limpiar la voz, subtítulos, qué gráfico va en cada frase | `edicion/EDITAR.md` |

No fuerces el pedido a una animación que ya existe. Si ninguna calza, combina o dibuja una nueva.

## Trabajar

1. **Busca:** `uv run render.py --buscar "reloj espera"`. Con `--transparentes`, solo las que van encima de un video; con `""`, la lista de temas. El código está en `explica/piezas/`, `textos/piezas/` y `redes/piezas/`: léelo para aprender un gesto y llevártelo.
2. **Escribe** en `mias/`. Los originales quedan intactos y puedes volver a copiarlos.
3. **Mírala antes de sacar el video:** `--hoja 12` da doce fotogramas en una imagen y `--foto 2.5` uno entero. Abre el PNG y corrige lo cortado, lo pisado o lo que no se llegue a leer. Para un movimiento rápido: `--hoja 12 --desde 1 --hasta 1.6`. Con `--sobre toma.mp4` se ven ya encima del video.
4. **Muéstrasela a la persona:** `--ver` abre la vista previa en su navegador, con sonido; `--borrador` saca un video rápido.
5. **Saca el video:** la misma orden sin esas opciones. Queda en `videos/`.

`GUIA.md` explica el motor, cómo juntar piezas, video y sonido. Las ayudas de cada kit, con ejemplos, están en `explica/ESTILO.md` (láminas, objetos, diagramas), `textos/ESTILO.md` (letras que actúan) y `redes/ESTILO.md` (chats, historias, avisos, teclado).

## A tener en cuenta

- En los textos, `*palabra` destaca y `|` es salto de línea. En `textos/` las marcas son `#fuerte`, `>rápida` y `~bajita`.
- Lo transparente (`sobre: true`) sale en `.mov`; lo demás, en `.mp4`.
- En Windows pasa los textos en un archivo, `--props textos.json`: PowerShell rompe las comillas del JSON.
- La clave de ElevenLabs, si hace falta para transcribir, la escribe la persona en `.env`. No la pidas en el chat, no la imprimas y avisa del costo antes de transcribir.
- Si falta `uv`, instálalo con https://docs.astral.sh/uv/getting-started/installation/ y avisa antes.
- Los nombres, chats y números de los ejemplos son inventados. No los dejes en un video como si fueran resultados o clientes reales.
- La licencia (`LICENSE.md`) deja usar, cambiar y combinar todo para hacer videos, también para clientes. No deja revender ni redistribuir las animaciones o su código.
