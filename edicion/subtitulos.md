# Subtítulos

Van en todo el video, también en el gancho, sobre los gráficos y en el cierre. Mucha gente mira sin sonido.

## Cómo se ven

- **1 a 3 palabras por vez**, unas 16 letras. Se leen de un vistazo y siguen el ritmo de la voz.
- **Que no terminen en palabra floja** («de», «que», «y», «un»): `subtitulos.py` parte cada frase buscando el mejor sitio.
- Sin puntos ni comas. Se quedan ¿? y ¡!.
- Minúsculas, salvo marcas y siglas. Si la persona prefiere mayúscula normal, `--mayusculas`; en ese caso, solo al empezar la oración, no en cada línea.
- Letra gruesa y simple, blanca con sombra suave. Un contorno negro grueso abarata. Sobre ropa blanca, usa tinta oscura con halo claro.
- Una sola palabra destacada cada tanto, no en todos.

## Dónde van

- Cara a pantalla completa en 1080×1920: centro entre **y 1060 y 1210**, sobre el pecho y sin tapar la barbilla. Con la columna de botones cerca, no pases de 640 px de ancho por debajo de y 1170.
- Pantalla dividida: en la unión de las dos partes.
- Sobre un gráfico: una línea, al menos 60 px por debajo de lo último.
- Siempre en la capa de más arriba.

## No repitas lo que ya está escrito

Si el gráfico muestra una palabra en ese momento, quítala del subtítulo. Dos veces la misma palabra en pantalla distrae. Quita solo esas, no el subtítulo entero.

## Revisa el texto entero

Las transcripciones fallan en nombres propios, marcas y palabras en otro idioma.

1. Lee de corrido lo que imprime `subtitulos.py`.
2. Lo que esté mal va en un archivo de cambios y se vuelve a generar: `--cambios cambios.json`, con `{"cloud": "Claude", "mani chat": "ManyChat"}`.
3. Para que la transcripción los escriba bien desde el principio, pon los nombres en `keyterms.txt` dentro de `edit/`, uno por línea. Encarece la transcripción un 20 %.
4. Si no se entiende qué dijo, pregunta. No lo inventes.
5. Cuidado con las palabras que a veces son muletilla y a veces no: «este» es las dos cosas.

`verify_cut.py --srt` avisa si un subtítulo dice algo que no se oye o entra a destiempo.

## Cambiarles el estilo

El `.js` que sale es una animación transparente como cualquier otra: abre el archivo y cambia letra, color, altura o la entrada. Para que actúen más, mira la colección `textos/` y su `ESTILO.md`.
