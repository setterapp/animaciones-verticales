// Tres escenas que nacen una de la otra: el punto de la pregunta cae y se vuelve el fondo del chat, y la burbuja crece hasta ser el cierre.
// uv run render.py ejemplos/transicion.js
estudio({ kit: 'textos', formato: '9:16' }, V9 => {
  const { pieza, pr, mix, W, H } = V9, NOCHE = '#17223b', CLARO = '#f6f0e2', CORAL = '#ff6b4a'

  pieza('transicion', 'mias', { pal: { bg: CLARO, tx: NOCHE, ac: CORAL }, hold: 8, pregunta: 'cuánto tardas|en #contestar', chat: 'hola, ¿sigue disponible?', cierre: 'ahora' }, (g, t, p) => {
    // 1 · la pregunta. El punto cae acelerando y, cuando llega al centro, crece hasta taparlo todo
    V9.escalon(g, 70, 620, p.pregunta, { a: 'i', s: 210, s2: 110, sg: [0], tt: [0, 0.15, 0.4, 0.6] })
    const cae = pr(t, 1.5, 0.55, 'in2'), abre = pr(t, 2.05, 0.6, 'io5')
    if (t > 1.1) g.circ(mix(990, W / 2, cae), mix(714, H / 2, cae), 26 * pr(t, 1.1, 0.2, 'back') + 1200 * abre, NOCHE)

    // 2 · el chat, sobre el fondo que dejó el punto
    if (t < 2.5) return
    const crece = pr(t, 5.2, 0.7, 'io5'), w = mix(860, W + 80, crece), h = mix(190, H + 80, crece), entra = pr(t, 2.7, 0.4, 'out5')
    g.en(W / 2, H / 2 + 120 * (1 - entra), { o: entra }, () => { // 3 · la burbuja misma se agranda y es el fondo del cierre
      g.rect(-w / 2, -h / 2, w, h, mix(70, 0, crece), CORAL)
      g.txt(p.chat, 0, 0, { s: 72, w: 600, c: NOCHE, o: 1 - pr(t, 5.2, 0.25) })
    })
    if (t > 5.8) V9.palabra(g, p.cierre, W / 2, H / 2, { s: 360, an: 940, c: NOCHE })
  })
})
