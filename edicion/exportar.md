# Exportar y revisar

## Ajustes

| | Instagram, TikTok y Shorts | YouTube |
|---|---|---|
| Tamaño | 1080×1920 | el de tu original; 1440p o 4K si lo tienes |
| Códec | H.264 High, 4:2:0, MP4 | igual |
| Datos | 8 a 20 Mb/s, 25 como máximo | 8 en 1080p, 16 en 1440p, 35 a 45 en 4K |
| Cuadros | los de la grabación, constantes; mejor 30 o más | los de la grabación |
| Sonido | AAC 48 kHz, −14 LUFS | igual |
| Color | BT.709, etiquetado | igual |

- `montar.py` y `render.py` ya salen así.
- Todas las plataformas vuelven a comprimir. Un archivo enorme no lo evita; una imagen limpia ayuda.
- Activa en Instagram la opción de subir con la máxima calidad.
- El grano fino se vuelve manchas. Los degradados oscuros muy saturados hacen franjas.
- Para seguir editando, ProRes. Pesa mucho: mira el espacio antes.

## Antes de publicar

1. `verify_cut.py` sin ningún `FAIL`, y cada `WARN` mirado. Vuelve a transcribir el resultado, así que cuesta unos céntimos.
2. Una hoja de fotogramas: textos completos, nada bajo los botones, cara bien expuesta.
3. La primera y la última frase, leídas en la transcripción del resultado.
4. Que la persona lo escuche entero, con auriculares y en el teléfono.
5. Nombres, chats y cifras de ejemplo, cambiados por reales o quitados.

## Trampas de ffmpeg

- **El video sale lavado o con otro tono:** heredó la etiqueta HDR del original. Fuerza `setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709` al final de los filtros.
- **`-ss` va delante de cada `-i`.** Si falta en una entrada, esa capa sale del segundo 0.
- **Se queda colgado al final:** hay una entrada infinita (`-loop 1`). Ponle `-t` y `shortest=1` en `overlay`. Si `frame=` no avanza en dos minutos, no va a terminar.
- **`alimiter` sube todo a 0 dB:** trae un nivel automático encendido. Usa `level=false`.
- **Lentísimo:** recorta y escala antes de los filtros de color, y deja `fps=` para el final. Mide 30 segundos antes de lanzar uno largo.
- **Decenas de `between()` en un `select`** fallan por memoria. Corta por pedazos y únelos, como hace `montar.py`.
- **`frame` fuera de los que existen:** espera para siempre. Ajusta el tiempo a la rejilla de cuadros.
- El archivo puede dejar de crecer un rato a mitad del trabajo. Terminó cuando ffmpeg termina.
