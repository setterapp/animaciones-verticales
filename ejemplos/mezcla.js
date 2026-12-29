// Un video que junta piezas de las tres colecciones, con colores propios, textos propios y una transición hecha a mano.
// uv run render.py ejemplos/mezcla.js
estudio({ formato: '9:16' }, V9 => {
  const { pieza, pr, mix } = V9
  const MARCA = { bg: '#10231c', tx: '#f4efe2', ac: '#ff7a45' } // la paleta de este video

  pieza('mezcla', 'mias', { pal: MARCA, hold: 9.4, gancho: ['te escriben|y no #contestas'], cierre: 'contesta *antes' }, (g, t, p) => {
    // 1 · un gancho de textos/, con otra letra y a otra velocidad
    g.animacion('t-muestra-2', { pal: MARCA, hasta: 2.2, velocidad: 1.2, props: { a: p.gancho } })

    // 2 · una escena de redes/ que entra como tarjeta desde abajo y después se achica para dejar lugar
    const sube = pr(t, 2.1, 0.6, 'out5'), corre = pr(t, 4.8, 0.7, 'io5')
    g.animacion('r-muestra-2', { desde: 2.1, hasta: 7.4, queda: true, w: mix(900, 460, corre), h: mix(1600, 818, corre), x: mix(540, 290, corre), y: mix(2800, 960, sube), giro: mix(0, -4, corre), r: 48 })

    // 3 · al lado, una lámina de explica/ con sus colores cambiados
    g.animacion('x-muestra-3', { desde: 5.4, hasta: 7.4, w: 460, h: 818, x: 790, y: 960, giro: 4, r: 48, entra: 0.25, pal: { de: 'azul-plano', ac: MARCA.ac } })

    // 4 · un cierre propio, con las ayudas de letras de textos/
    g.capa('textos', { pal: MARCA }, (h, K, u) => K.escalon(h, 70, 960, p.cierre.replace('*', '#'), { a: 'i', s: 300, t0: 0.1 }), { desde: 7.4 })
  })
})
