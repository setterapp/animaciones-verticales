# Gráficos, ritmo y movimiento

## La regla madre

**La cara manda; un gráfico por idea.** Entra en la palabra que lo nombra, se asienta, se queda quieto y se va. Si al quitarlo no se pierde nada, sobra.

## Cuánto y cuándo

- La cara se ve entre el 55 y el 70 % del tiempo.
- En un reel de menos de un minuto, un gráfico cada 6 a 8 s: unos 5 en 35 s.
- Cada uno dura de 1,5 a 3 s, y nunca menos de 1,2 s. Tiene que dar tiempo a leerlo dos veces.
- El gráfico entra cuando empieza la idea, no en el «entonces» que la presenta.
- No adelantes lo que viene: si son tres opciones, aparecen de a una, cuando las nombra.
- El gancho se decide en los primeros segundos: algo que mirar y una frase concreta.
- Termina en la última palabra útil.

## Qué poner en pantalla

- **Un protagonista por pantalla**, grande y en el mismo punto de foco, que **reemplaza** al anterior en vez de sumarse.
- Mejor que uno se transforme en el siguiente que empezar una escena nueva (`ejemplos/transicion.js`).
- Muestra la idea en vez de escribirla. Si voz, subtítulo y gráfico dicen lo mismo, sobra uno.
- Al menos 60 px entre elementos. Nada se toca ni se tapa. Lo centrado, centrado de verdad.
- Fuera títulos que repiten lo que se oye, barras de progreso, contadores, etiquetas pequeñas y texto en las esquinas.
- Un color de acento por pantalla.
- Sobre la cara, solo texto. Los dibujos van a pantalla completa o donde no esté la cara.
- El humor visual funciona.

## Cómo se mueve

| | |
|---|---|
| Entrada | 0,25 a 0,45 s, rápida al principio y frenando (`out`, `out5`, `expo`) |
| Salida | más corta que la entrada, acelerando (`in`, `in2`) |
| Elementos en cadena | 0,06 a 0,10 s entre uno y otro, 0,3 s en total |
| Texto | opacidad, desenfoque de 8 a 14 px que se aclara y subida de 20 a 40 px. Sin rebote |
| Rebote | solo en el protagonista, una vez y pequeño (`back`) |
| Cámara | arranque lento, pico a la mitad y frenada larga; de 1,5 a 2,5 s |
| A la vez | dos o tres cosas moviéndose como mucho |

Después de entrar, quieto. Flotar, latir y brillar sin motivo distraen. En un estilo de cámara continua, una deriva casi imperceptible sí funciona.

Lo que parece caro es el aire, el peso y la frenada, no las sombras ni los brillos.

## Transiciones

Corte seco casi siempre. Una transición visible por video, y con motivo: un objeto que tapa, una forma que se vuelve otra, algo que se borra. Medio segundo.

## Revisar

Saca una hoja con un fotograma cada medio segundo y pregúntate en cada uno:

1. ¿Se sabe adónde mirar en medio segundo?
2. ¿Hay más de tres cosas moviéndose?
3. ¿Repite lo que dice el subtítulo?
4. ¿Algo se corta, se toca o cae bajo los botones?
5. ¿Da tiempo a leerlo?

## Aprender de otro video

Mirar una referencia cuadro por cuadro enseña más que su descripción. Mide lo que hace: cuántos cortes por minuto, cada cuánto entra un gráfico, cuánto dura, cómo entra y sale. Lleva a tu video **las medidas y la idea**, no sus dibujos, textos ni marca.

```bash
ffmpeg -i referencia.mp4 -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 | grep pts_time   # dónde corta
uv run edicion/herramientas/timeline_view.py referencia.mp4 12 16 --n-frames 16                # un tramo de cerca
```
