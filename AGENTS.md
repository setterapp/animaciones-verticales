# Animaciones verticales

Galería de animaciones 9:16 hechas con código. La persona que te habla quiere sacar videos con sus textos, casi siempre sin saber programar: háblale claro y sin tecnicismos.

## Sacar un video

1. Elige la animación. Los nombres y qué se ve en cada una están en `explica/piezas/`, `textos/piezas/` y `redes/piezas/`, en `pieza('nombre', 'familia', { que: 'descripción', … })`. Busca por `que:`. Prefijos: `x-` explica, `t-` textos, `r-` redes.
2. Mira qué textos acepta: `uv run render.py <nombre> --textos`.
3. Revisa antes un fotograma con sus textos: `uv run render.py <nombre> --props '{"a": "…"}' --foto 2.5`, y mira el PNG. Si el texto queda cortado o muy chico, acórtalo.
4. Saca el video: la misma orden sin `--foto`. Queda en `videos/`.

- Todas las opciones: `uv run render.py --help`. Un video de 5 segundos tarda alrededor de medio minuto.
- En Windows, pasa los textos en un archivo: `--props textos.json`. PowerShell rompe las comillas del JSON.
- `*palabra` la destaca, `|` es salto de línea. Respeta la forma de cada campo: si es una lista, manda una lista del mismo largo.
- El color va en `"pal"`. Un nombre que no existe devuelve la lista de los que hay.
- `sobre: true` significa transparente: sale en `.mov` para ponerla encima de un video.
- Si falta `uv`, instálalo con las instrucciones de https://docs.astral.sh/uv/getting-started/installation/ y avisa antes.

## Cuidado

- Los nombres, chats y números son de ejemplo. No los dejes en un video como si fueran resultados o clientes reales.
- No edites las piezas para cambiar un texto: usa `--props`.
- Para crear una animación nueva, lee `GUIA.md`.
- La licencia (`LICENSE.md`) permite usarlas en videos, no revenderlas ni redistribuirlas.
