// El rótulo de los refrescos va a pincel, que el alfabeto de `letreros.js` no
// tiene. Cada letra es un trazo seguido, con el grueso de una pluma inclinada.
const LETRAS = {
  C: [[1.02, .74], [1.12, .9], [.94, 1.03], [.58, .94], [.24, .6], [.2, .2], [.48, -.01], [.86, .1], [1.2, .4]],
  o: [[.36, .58], [.12, .42], [.06, .14], [.24, -.01], [.46, .14], [.5, .42], [.34, .59], [.52, .5], [.74, .5]],
  c: [[.52, .46], [.4, .6], [.14, .44], [.06, .14], [.26, -.01], [.62, .24]],
  a: [[.5, .5], [.32, .6], [.1, .42], [.04, .12], [.18, -.01], [.4, .2], [.54, .58], [.47, .16], [.56, -.01], [.86, .22]],
  '-': [[.04, .27], [.34, .33]],
  l: [[.02, .2], [.36, .74], [.42, 1.06], [.26, 1.02], [.14, .56], [.14, .12], [.28, -.01], [.54, .2]],
}
const PASO = { C: 1.14, o: .68, c: .6, a: .8, '-': .4, l: .5 }

// Tiras de cuatro esquinas en una caja de alto 1. La proporción es ancho/alto.
export function cursiva(palabra, tramos) {
  const tiras = []
  let x = 0
  for (const letra of palabra) {
    const p = LETRAS[letra].map(([a, b]) => [(x + a) * .56 + b * .27, b])
    x += PASO[letra]
    const puntos = []
    for (let i = 0; i < p.length - 1; i++) {
      const [a, b, c, d] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]]
      for (let k = 0; k < tramos; k++) {
        const t = k / tramos
        puntos.push([0, 1].map((e) => .5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3)))
      }
    }
    puntos.push(p.at(-1))
    let previo = null
    puntos.forEach(([u, v], i) => {
      const [a, b] = [puntos[i - 1] || puntos[i], puntos[i + 1] || puntos[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      const nx = (a[1] - b[1]) / l, ny = (b[0] - a[0]) / l
      const g = (.022 + .058 * Math.abs(nx * .94 + ny * .34)) * Math.min(1, .45 + .3 * Math.min(i, puntos.length - 1 - i))
      const par = [[u - nx * g, v - ny * g], [u + nx * g, v + ny * g]]
      if (previo) tiras.push([previo[0], par[0], par[1], previo[1]])
      previo = par
    })
  }
  return { tiras, proporcion: x * .56 + .1 }
}
