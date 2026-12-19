const metal = 0x3a3933,
  brass = 0x917855
const { sin, cos, PI } = Math

// Farol de pared, ménsula de hierro con voluta y urna hexagonal.
export function lantern(box, q, x, y, d = 0.85) {
  box(x, y + 0.116, 0.24, 0.116, 0.653, 0.091, metal)
  box(x, y + 0.381, (d + 0.26) / 2, 0.053, 0.047, d - 0.19, metal, -0.098)
  const anchor = (i, h) => {
    const t = i * 0.371,
      r = 0.259 - 0.009 * i
    return [x, y + 0.163 - r * cos(t) + h, d - 0.393 + r * sin(t)]
  }
  for (let j = 0; j < 20; j++)
    q(anchor(j, 0), anchor(j + 1, 0), anchor(j + 1, 0.029), anchor(j, 0.029), metal)
  box(x, y + 0.289, d, 0.041, 0.279, 0.043, metal)
  const ring = (i, h, r) => [x + sin((i * PI) / 3) * r, y + h, d + cos((i * PI) / 3) * r]
  const layers = [
    [0.202, 0.031],
    [0.087, 0.222],
    [0.056, 0.219],
    [0.056, 0.164],
    [-0.317, 0.11],
    [-0.333, 0.127],
    [-0.39, 0.026],
  ]
  for (let i = 0; i < 6; i++) {
    for (let k = 1; k < layers.length; k++) {
      const a = layers[k - 1],
        b = layers[k]
      q(
        ring(i, ...a),
        ring(i + 1, ...a),
        ring(i + 1, ...b),
        ring(i, ...b),
        k === 4 ? [0xe1dabc, 0xcebf99, 0xaea47c][i % 3] : k === 2 ? brass : metal,
      )
    }
    q(
      ring(i, 0.056, 0.169),
      ring(i + 0.095, 0.056, 0.169),
      ring(i + 0.085, -0.317, 0.117),
      ring(i, -0.317, 0.117),
      brass,
    )
  }
}
