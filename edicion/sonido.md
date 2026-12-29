# Sonido

## Objetivo

Voz a **−14 LUFS** (±1) con picos por debajo de **−1 dBTP**, a **48000 Hz**. `montar.py` lo deja ahí con una sola ganancia para todo el video, que no sube y baja como un normalizador automático.

## La voz

- Usa el micro cercano, no el de la cámara. El de la cámara sirve para sincronizar.
- **Empieza sin procesar.** Ecualizar o quitar ruido por costumbre empeora una voz limpia. Actúa solo si oyes o mides un problema.
- **Respiraciones y saliva:** `respiraciones.py` baja 18 dB los huecos entre palabras. Una puerta de ruido no sirve para esto: la respiración no es un ruido constante.
- **Ruido de sala:** mide el nivel en una pausa. Por debajo de −50 dB está limpio. Por encima de −40 dB hace falta un aislador de voz, y mucho aislador deja la voz encajonada.
- **Voz apagada, de micro de solapa bajo la ropa:** −2,5 dB en 200 y 350 Hz, +3 dB en 3,5 kHz y +4 dB por encima de 8 kHz la abren. Es un arreglo, no un paso fijo.

## Cuando algo suena mal

| Se oye | Suele ser |
|---|---|
| Voz aguda o acelerada; los labios se desfasan cada vez más | frecuencia equivocada (44100 contra 48000), no la sincronía. Regenera a 48000 **con otro nombre**: los editores recuerdan los datos del archivo viejo |
| Labios siempre desfasados lo mismo | el desfase. Vuelve a correr `sincronizar.py` |
| Webcam atrasada | la imagen por HDMI o capturadora llega 0,15 a 0,20 s tarde: adelántala |
| 3 dB más fuerte de lo esperado | micro mono puesto en los dos canales |
| Clic en los cortes | falta el fundido corto (`montar.py` pone 30 ms) o el corte cayó sobre sonido |
| Saturado al exportar, aunque hay limitador | algo sube el volumen después del limitador |

## Música

- **16 a 20 dB por debajo de la voz**: cerca de −30 LUFS mientras hablan y −22 donde no hay voz.
- Que entre con la primera imagen y baje cuando empieza a hablar.
- Si tiene un golpe, haz que caiga en un corte o en la palabra importante.
- En este motor: `audio: [{ src: 'musica.mp3', volumen: 0.12 }]`. Mide y ajusta.

## Efectos

- **2 a 4 cada 10 segundos**, y solo donde algo se mueve en pantalla. Nunca un silbido en cada corte.
- **6 a 16 dB por debajo de los picos de la voz**: los golpes más arriba, los clics de interfaz más abajo.
- El golpe del sonido cae en el cuadro en que el objeto toca, o uno antes. Nunca después.
- Ninguno encima de una palabra clave: mueve el gráfico 0,2 s.
- Con pocos alcanza: aparición, envío, llegada de mensaje, tecleo bajito, marca de contador, barrido suave y un solo golpe fuerte por video.
- Suenan mejor las grabaciones reales que los generados.

## Licencias

Este repo no trae música ni efectos. Busca en bibliotecas que permitan uso comercial y lee sus condiciones: muchas dejan usar el sonido dentro de un video pero no repartir el archivo. Guarda de dónde salió cada uno, por si la plataforma reclama.
