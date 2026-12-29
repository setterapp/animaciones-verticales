// Una animación que no existía, dibujada desde cero y en cuadrado. Sin kit: solo el motor.
// uv run render.py ejemplos/desde-cero.js
estudio({ formato: '1:1' }, V9 => {
  const { pieza, pr, res, rnd, mix, TAU, W, H } = V9, { sin, cos } = Math

  pieza('desde-cero', 'mias', { pal: { bg: '#f3f0ff', tx: '#1b1238', ac: '#6a3df0' }, hold: 4.5, titulo: 'todo gira|en torno a *esto' }, (g, t, p) => {
    const junta = pr(t, 2.2, 0.9, 'io5')
    for (let i = 0; i < 90; i++) { // noventa puntos que orbitan y terminan juntos en el centro
      const a = rnd(i) * TAU + t * mix(0.3, 1.2, rnd(i, 1)), r = mix(250, 640, rnd(i, 2)) * (1 - junta), k = res(t, i * 0.008, 2, 0.5)
      g.circ(W / 2 + cos(a) * r, H / 2 + sin(a) * r, mix(5, 17, rnd(i, 3)) * k, i % 5 ? g.P.tx : g.P.ac)
    }
    g.circ(W / 2, H / 2, 640 * pr(t, 2.85, 0.5, 'out5'), g.P.ac)
    if (t > 3) g.frase(p.titulo, W / 2, H / 2, { s: 120, t0: 3, c: g.P.on, ck: g.P.on })
  })
})
