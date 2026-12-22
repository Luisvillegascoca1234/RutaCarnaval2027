// Aldeas Infantiles SOS: casitas ocres de cubierta parda repartidas en un parque
// cercado, la administración junto a la entrada y los talleres del ángulo
// noroeste. Plantas y arbolado del satélite; alzados de las panorámicas de 2015.
import { moverEntero } from '../moverEntero'

const { sin, cos, PI } = Math
const lados = [-1, 1]
const ocre = 0xd0a25c, pardo = 0x6d4c3f

const casitas = [[181.6, -292.2], [203.6, -304.4], [226, -317.8], [171, -323.4], [192.8, -333.4], [215.6, -345.6], [240, -362.2], [249.4, -330], [267.8, -303.4], [287.8, -300], [289.4, -337.8]]
const pabellones = [[125.6, -399, .3, 19, 9], [160, -383.4, .24, 17, 9.4], [159, -365.6, 1.8, 18, 9], [142, -344.4, .55, 18, 8.4], [161, -339, -.5, 15, 8]]
const pinos = [[113.6, -381, 9], [118.6, -371, 8], [123, -358, 10], [128, -349, 9], [131, -339, 11], [136.4, -331, 8], [143, -372, 10], [147, -389, 9], [150, -396, 10], [140, -399, 9], [172, -304, 8], [186, -314, 9], [205, -326, 8], [221, -331, 10], [242, -347, 9], [268, -350, 11], [274, -365, 9], [282, -331, 8], [296, -339, 9], [208, -358, 9]]

function casa({ caja, paño }, L, W, alta) {
  const h = 2.7, y = h + W * .21, v = .7
  caja(0, h / 2, 0, L, h, W, ocre); caja(0, .35, 0, L + .06, .5, W + .06, 0xa3623f)
  for (const k of lados) {
    paño([-L / 2 - v, h - .15, k * (W / 2 + v)], [L / 2 + v, h - .15, k * (W / 2 + v)], [L / 2 + v, y, 0], [-L / 2 - v, y, 0], k > 0 ? pardo : 0x755346)
    paño([k * L / 2, h, -W / 2], [k * L / 2, h, W / 2], [k * L / 2, y - .1, 0], [k * L / 2, y - .1, 0], ocre)
    for (const s of [-.3, 0, .3]) { caja(s * L, 1.6, k * (W / 2 + .02), 1.5, 1.1, .05, 0x4a3a30); caja(s * L, 1.6, k * (W / 2 + .04), 1.3, .9, .04, 0x8fa0ab) }
    caja(k * (L / 2 + .02), 1.6, W * .2, .05, 1.1, 1.6, 0x4a3a30)
  }
  // Porche del testero y chimenea.
  caja(-L / 2 - 1.1, h - .25, 0, 2.2, .16, W * .55, pardo); for (const k of lados) caja(-L / 2 - 2, 1.25, k * W * .25, .16, 2.4, .16, 0x5a4436)
  caja(-L / 2 - .02, 1.1, -W * .12, .06, 2.1, 1, 0x5a3a2a)
  if (alta) caja(L * .18, y + .2, W * .1, .6, 1, .6, 0xa3623f)
}

// Las casas se trasladan sin deformarse cuando el muro del recinto cambia de sitio.
const entero = { entero: true }

export function aldeasNoreste(conjunto) {
  for (const [i, [x, z]] of casitas.entries()) conjunto(...moverEntero(x, z, 1.806), (_, plantar) => {
    plantar(5 + i % 3, 8.4, 3.4 + i % 4 * .5, i % 2 ? 'copa' : 'pruned')
    return (g) => casa(g, 13.4, 9.6, true)
  }, entero)
  for (const [x, z, giro, L, W] of pabellones) conjunto(...moverEntero(x, z, giro), () => (g) => casa(g, L, W, false), entero)
  for (const [x, z, h] of pinos) conjunto(x, z, 0, (_, plantar) => { plantar(0, 0, h, 'pine'); return () => {} })
  // Plazoleta de la entrada con su jardinera, y senderos entre las casas.
  conjunto(134.6, -374, 0, () => ({ paño, tubo, viga }) => {
    for (let i = 0; i < 16; i++) { const p = (k, r) => [r * cos(k * PI / 8), .17, r * 1.3 * sin(k * PI / 8)]; paño(p(i + 1, 10), p(i, 10), [0, .17, 0], [0, .17, 0], 0xd2ccbd) }
    tubo(0, .35, 0, 3.4, .45, 0xb9b0a0); tubo(0, .6, 0, 3.1, .1, 0x6d7f45)
    paño([-24, .16, 14], [-8, .16, 6], [-9, .16, 0], [-26, .16, 9], 0xcfc8b8)
    viga([-22, .13, 8], [-22, 8, 8], .1, 0xb9bcbb)
  })
  conjunto(225, -325, 0, () => ({ paño }) => {
    for (const [a, b, c, d] of [[-54, 36, 60, -20], [-22, 12, 40, -34], [6, -24, 34, -44], [-60, -14, -20, 14], [10, 14, 32, -14]]) {
      const L = Math.hypot(c - a, d - b), n = [-(d - b) / L * .8, (c - a) / L * .8]
      paño([a + n[0], .16, b + n[1]], [c + n[0], .16, d + n[1]], [c - n[0], .16, d - n[1]], [a - n[0], .16, b - n[1]], 0xcbbfa6)
    }
  })
  // Talleres del Instituto de Aprendizaje Industrial, tras el muro de la avenida.
  for (const [x, z, giro, L, W, h, muro, techo] of [[127, -424, .24, 24, 15, 4.6, 0xb7aea0, 0xb9b8b2], [115.6, -429, 1.8, 14, 8, 3.4, 0x9a9184, 0x9aa6ac], [116, -407, .24, 11, 13, 3.6, 0xa39a8c, 0x97a2a8], [150, -420, 1.8, 20, 9, 4, 0xb7aea0, 0xa9adad], [178, -411, .24, 26, 7, 3.8, 0xc9803f, 0xd8d8d4], [205, -403, .3, 40, 13, 5.2, 0xd39a4a, 0xe3e3df]])
    conjunto(...moverEntero(x, z, giro), () => ({ caja, paño }) => {
      caja(0, h / 2, 0, L, h, W, muro)
      for (const k of lados) {
        paño([-L / 2 - .3, h, k * (W / 2 + .3)], [L / 2 + .3, h, k * (W / 2 + .3)], [L / 2 + .3, h + W * .16, 0], [-L / 2 - .3, h + W * .16, 0], techo)
        paño([k * L / 2, h, -W / 2], [k * L / 2, h, W / 2], [k * L / 2, h + W * .16, 0], [k * L / 2, h + W * .16, 0], muro)
        for (let j = 0; j < Math.round(L / 5); j++) caja(-L / 2 + (j + .5) * L / Math.round(L / 5), h * .62, k * (W / 2 + .02), 2.6, h * .3, .05, 0x55636a)
      }
    }, entero)
}
