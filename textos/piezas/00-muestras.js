{ const { pieza, familia, voz, escalon, remarca, prensa, cortes, verbo, palabra, relevo, banda, cinta, ya, pr } = V9
  familia('muestras', 'Muestras', 'Seis piezas que marcan el rango del estilo: una por modo')

  // PRENSA · los renglones se achatan para hacer lugar; el remate vuelve a empezar con las tintas dadas vuelta
  pieza('t-muestra-1', 'muestras', { pal: 'bermellon', hold: 3.8, que: 'Prensa: contratás, formás, se va llenan el cuadro y el cartel vuelve a empezar', a: ['contratás', 'formás', 'se va'], b: ['otra', 'vez'] }, (g, t, p) => cortes(g, [
    { dib: () => prensa(g, p.a, { tt: [0, 0.6, 1.15] }) },
    { en: 2.5, dib: () => prensa(g, p.b, { tt: [0, 0.32] }) },
  ]))

  // VOZ · el ancho es la velocidad: «3 horas» se ensancha y pesa, «3 minutos» pasa angosta y de golpe
  pieza('t-muestra-2', 'muestras', { pal: 'plano', hold: 4.4, sobre: true, que: 'Voz: subtítulo donde lo lento se ensancha y lo rápido se angosta', a: ['tu setter contesta|en #3_horas', 'el de al lado,|en >3_minutos'] }, (g, t, p) => {
    voz(g, 540, 1290, p.a, { tt: [[0.1, 0.3, 0.55, 0.95, 1.1], [2.35, 2.47, 2.55, 2.7, 2.98, 3.06]] })
  })

  // VERBO · dos sílabas enormes llenan el cuadro; se leen quietas y después la última letra se va caminando
  pieza('t-muestra-3', 'muestras', { pal: 'tiza', hold: 3.8, que: 'Verbo: la última letra de «se va» se va caminando y deja el hueco', a: 'formás a un setter y', b: 'se', c: 'va' }, (g, t, p) => {
    escalon(g, 70, 330, p.a, { a: 'i', s2: 96, tt: [0, 0, 0, 0, 0] })
    palabra(g, p.b, 50, 760, { a: 'i', s: 760, an: 980, t0: 0.4 })
    if (ya(t, 0.58)) verbo(g, 50, 1290, p.c, { gesto: 'seva', a: 'i', s: 760, an: 980, t0: 1.6 })
  })

  // RELEVO · la frase se queda y pesa casi igual que lo que cambia; el tachón aplasta una palabra y la otra sale de ahí
  pieza('t-muestra-4', 'muestras', { pal: 'manteca', hold: 3.8, que: 'Relevo: se tacha «setter» y del tachón sale «sistema»', a: 'te falta|un buen|[]', b: ['setter', 'sistema'] }, (g, t, p) => {
    relevo(g, 60, 1080, p.a, p.b, { por: 'tacha', a: 'i', an: 960, s: 340, tt: [1.9] })
  })

  // ESCALÓN · el bloque se apoya abajo y se arma por golpes de voz; al final «pagás» se queda con el lugar de «vendés»
  pieza('t-muestra-5', 'muestras', { pal: 'vino', hold: 4.2, que: 'Escalón: cuanto más vendés, más pagás; la segunda crece y achica a la primera', a: 'cuanto más|#vendés,|más|pagás' }, (g, t, p) => {
    escalon(g, 60, 1230, p.a, { a: 'i', an: 960, s: 400, s2: 112, tt: [0, 0.14, 0.42, 1.1, 1.3], sg: [0, 0, 0.62, 0.95], pasa: [2.3, remarca(p.a, { 2: '', 4: '#' }), { s: 640, sg: [0, 0, 0.45, 0] }] })
  })

  // BANDA · se abre en el pecho, tapa todo de un golpe, y la escena llena se cierra como una guillotina
  pieza('t-muestra-6', 'muestras', { pal: 'plano', hold: 4, sobre: true, que: 'Banda: la franja se abre en el pecho, tapa el cuadro y se cierra devolviendo el plano', a: ['pagás anuncios para dejar', '#leads'], b: ['en', 'visto'] }, (g, t, p) => {
    if (t < 2.08) return banda(g, { pal: 'bermellon', t0: 0.05, llena: 1.96, a: 'i' }, p.a)
    const k = pr(t, 3.2, 0.42); cinta(g, 960 * k + 330 * k * k, 1920 - 630 * k, 'bermellon-n', () => prensa(g, p.b, { tt: [2.08, 2.2] }))
  })
}
