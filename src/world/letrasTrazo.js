// Letras de rótulo recortado: cada una es un trazo continuo de canto a canto,
// con las curvas en tramos cortos. No usan lámina, así que se leen igual de
// cerca. Alto 1; el ancho va delante de los trazos.
const { cos, sin, PI, hypot, max, min } = Math
const G = 0.19 // grueso
const arco = (x, y, rx, ry, a, b, n) =>
  Array.from({ length: n + 1 }, (_, i) => [x + rx * cos((a + ((b - a) * i) / n) * PI), y + ry * sin((a + ((b - a) * i) / n) * PI)])
const panza = (y, r, ancho, desde = 0) => [[desde, y - r], ...arco(ancho - r, y, r, r, -0.5, 0.5, 6), [desde, y + r]]
const palo = [[0, 0], [0, 1]]
const letras = {
  A: [0.62, [[0, 0], [0.31, 1], [0.62, 0]], [[0.11, 0.3], [0.51, 0.3]]],
  B: [0.5, palo, panza(0.26, 0.26, 0.5), panza(0.77, 0.23, 0.46)],
  C: [0.56, arco(0.31, 0.5, 0.31, 0.5, 0.28, 1.72, 11)],
  D: [0.56, palo, [[0, 0], [0.24, 0], ...arco(0.24, 0.5, 0.32, 0.5, -0.4, 0.4, 7), [0.24, 1], [0, 1]]],
  E: [0.46, palo, [[0, 1], [0.46, 1]], [[0, 0.52], [0.4, 0.52]], [[0, 0], [0.46, 0]]],
  F: [0.44, palo, [[0, 1], [0.44, 1]], [[0, 0.5], [0.38, 0.5]]],
  G: [0.58, [...arco(0.31, 0.5, 0.31, 0.5, 0.28, 1.86, 11), [0.58, 0.46], [0.36, 0.46]]],
  H: [0.54, palo, [[0.54, 0], [0.54, 1]], [[0, 0.51], [0.54, 0.51]]],
  I: [0, palo],
  J: [0.4, [[0.4, 1], ...arco(0.2, 0.22, 0.2, 0.22, 0, -1, 7)]],
  K: [0.54, palo, [[0.52, 1], [0.04, 0.44]], [[0.2, 0.6], [0.54, 0]]],
  L: [0.44, palo, [[0, 0], [0.44, 0]]],
  M: [0.74, [[0, 0], [0, 1], [0.37, 0.28], [0.74, 1], [0.74, 0]]],
  N: [0.56, [[0, 0], [0, 1], [0.56, 0], [0.56, 1]]],
  O: [0.64, arco(0.32, 0.5, 0.32, 0.5, 0.5, 2.5, 14)],
  P: [0.5, palo, panza(0.73, 0.27, 0.5)],
  Q: [0.64, arco(0.32, 0.5, 0.32, 0.5, 0.5, 2.5, 14), [[0.38, 0.26], [0.64, -0.04]]],
  R: [0.52, palo, panza(0.73, 0.27, 0.5), [[0.24, 0.46], [0.52, 0]]],
  S: [0.5, [...arco(0.25, 0.75, 0.24, 0.25, 0.16, 1.5, 7), ...arco(0.25, 0.25, 0.25, 0.25, 0.5, -0.84, 7).slice(1)]],
  T: [0.54, [[0, 1], [0.54, 1]], [[0.27, 0], [0.27, 1]]],
  U: [0.54, [[0, 1], ...arco(0.27, 0.27, 0.27, 0.27, 1, 2, 8), [0.54, 1]]],
  V: [0.6, [[0, 1], [0.3, 0], [0.6, 1]]],
  X: [0.56, [[0, 0], [0.56, 1]], [[0, 1], [0.56, 0]]],
  Y: [0.58, [[0, 1], [0.29, 0.46], [0.58, 1]], [[0.29, 0], [0.29, 0.5]]],
  Z: [0.52, [[0, 1], [0.52, 1], [0, 0], [0.52, 0]]],
}

// Los dos bordes de un trazo, con las esquinas a inglete.
function bordes(p) {
  return p.map(([x, y], i) => {
    const dir = (a, b) => { const l = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
    const a = i ? dir(p[i - 1], p[i]) : dir(p[0], p[1]), b = i < p.length - 1 ? dir(p[i], p[i + 1]) : a
    const nx = -(a[1] + b[1]), ny = a[0] + b[0], q = G / 2 / max(0.42, (hypot(nx, ny) || 1) / 2) / (hypot(nx, ny) || 1)
    return [[x + nx * q, y + ny * q], [x - nx * q, y - ny * q]]
  })
}

// `x` crece hacia la izquierda de quien mira, como en las fachadas de `norte.js`.
export function letrasTrazo(quad, texto, x, y, ancho, alto, z, color) {
  const piezas = [...texto].map((c) => letras[c] || [0.2]), hueco = 0.17
  const largo = piezas.reduce((s, [w]) => s + w + G + hueco, -hueco)
  const k = min(alto / (1 + G), ancho / largo)
  let a = -largo / 2 + G / 2
  for (const [w, ...trazos] of piezas) {
    for (const t of trazos) {
      const b = bordes(t), en = ([u, v]) => [x - (a + u) * k, y + (v - 0.5) * k, z]
      for (let i = 1; i < b.length; i++) quad(en(b[i - 1][1]), en(b[i][1]), en(b[i][0]), en(b[i - 1][0]), color)
    }
    a += w + G + hueco
  }
}
