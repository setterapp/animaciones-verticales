# Elegir tomas y cortar

## Elegir la toma

La gente no graba de corrido: empieza, se traba y vuelve a empezar. Casi siempre la buena es **el último arranque completo**, hasta la despedida.

1. Lee `takes_packed.md` entero. El mapa de tomas marca cada vuelta a empezar; `last` es el último intento de esa frase. Es una pista: confírmalo leyendo.
2. Descarta pruebas de micro, comentarios al aire y lo que venga después de la despedida.
3. Si un guion se grabó en dos mitades, saldrán dos `last` seguidos: hacen falta los dos.
4. Cuando la persona pregunte cuál tomaste, dile la hora real o el minuto, no solo el nombre del archivo.

## Dónde cae el corte

**La transcripción sirve para elegir qué palabras quedan, no dónde cortar.** Marca el inicio de una palabra hasta 0,15 s tarde y el final antes de tiempo: cortar ahí se come la «s» inicial o la cola de la última sílaba. `cut_points.py` mueve cada corte al silencio real y dice qué encontró:

| Tipo | Qué es | Qué hacer |
|---|---|---|
| `sil` | silencio | nada |
| `dip` | bajón de volumen | vale |
| `breath` | la palabra termina en respiración | vale; escúchalo si es el final del video |
| `coart` | palabras pegadas | se va a notar: mueve el límite o deja la muletilla |

Si nunca encuentra silencio, el micro tiene más ruido de fondo de lo normal: mira el piso que imprime y ajusta `--silence-db`.

## Cuánto aire dejar

- **Reels y anuncios:** 0,10 a 0,15 s entre pedazos, y las pausas de adentro de una toma también se recortan a eso cuando pasan de 0,23 s. Con 0,30 s ya se nota el hueco.
- **Video largo o tono tranquilo:** 0,25 a 0,35 s.
- Entre dos frases debe quedar algo: 0,06 s suena atropellado.
- No cortes para ganar menos de 0,2 s: el salto de imagen molesta más que la pausa.
- Si dos tramos son de la misma toma, la pausa es corta y no quitas nada en medio, no cortes.

## Muletillas y tropiezos

- Quita las muletillas con silencio real a los dos lados. Las pegadas («y bueno», «o sea») se dejan: el corte se oye más que la muletilla.
- Un tropiezo se quita por frase entera, entre dos pausas de verdad.
- Si una palabra buena solo existe en otro intento, puedes usar la imagen de la toma buena con el audio del otro.
- Las transcripciones pegan silencios a la palabra siguiente: una palabra de más de 1 s suele esconder una pausa.
- Pide la transcripción literal. Los modos que «limpian» muletillas borran justo lo que hay que ver.

## La imagen en el corte

- Si el corte solo quita un silencio, **el encuadre no cambia**. Un zoom en cada corte cansa y no significa nada.
- No tapes un mal corte con un zoom: busca otro punto.
- Antes de darlo por bueno, lee el texto unido de corrido y busca palabras sueltas, repetidas o frases sin sentido.

## Compruébalo contra lo que querías

`verify_cut.py` vuelve a transcribir el resultado y lo compara. Una palabra suelta distinta es normal; dos seguidas que faltan, o la primera o la última cambiadas, son un corte malo. Lee siempre la primera y la última frase: si el error estaba en tu lista de cortes, la comparación puede salir perfecta y el video mal.
