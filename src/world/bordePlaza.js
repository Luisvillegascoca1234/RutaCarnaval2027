// Un solo contorno para la baldosa, la acera transitable y el bordillo.
// Orden horario desde Adolfo Mier. Los lados impares son las ochavas.
export const RIM = [
  [-28.95, -39.89],
  [43.8, -40.42],
  [48.32, -35.9],
  [44.69, 34.4],
  [40.19, 38.86],
  [-28.95, 38.86],
  [-33.45, 34.36],
  [-33.45, -35.39],
]

const fondo = 1.56
const ancho = 1.12
const ala = 0.75

// Hueco en la baldosa para el plano inclinado y sus dos alas laterales.
export const baldosaPlaza = RIM.flatMap(([x, z], i) => {
  if (!(i % 2)) return [[x, z]]
  const [a, b] = RIM[(i + 1) % RIM.length]
  const d = Math.hypot(a - x, b - z)
  const u = (a - x) / d, v = (b - z) / d
  const punto = (t, h) => [x + u * (d / 2 + t) - v * h, z + v * (d / 2 + t) + u * h]
  return [
    [x, z],
    punto(-ancho - ala, 0), punto(-ancho - ala, 0.17),
    punto(-ancho, fondo), punto(ancho, fondo),
    punto(ancho + ala, 0.17), punto(ancho + ala, 0),
  ]
})

// La cuneta y los dos ingletes extremos los comparte con el bordillo de la calle.
export function rebajePlaza(d, p, cara) {
  const a = d / 2 - ancho, b = d / 2 + ancho
  const pie = 0.018, alto = 0.122
  const tramo = (s, t, h, k) => {
    cara(p(s, 0, 0.026), p(t, 0, 0.026), p(t, k * 0.75, 0.026), p(s, h * 0.75, 0.026), 0x978d81)
    cara(p(s, h * 0.75, 0.026), p(t, k * 0.75, 0.026), p(t, k, -0.016), p(s, h, -0.016), 0xb4a89c)
    cara(p(s, h, -0.016), p(t, k, -0.016), p(t, k, -0.17), p(s, h, -0.17), 0xc7bcad)
  }
  tramo(0, a - ala, alto, alto)
  tramo(a - ala, a, alto, pie)
  tramo(a, b, pie, pie)
  tramo(b, b + ala, pie, alto)
  tramo(b + ala, d, alto, alto)
  const izq = p(a, 0.122, -fondo), der = p(b, 0.122, -fondo)
  const inicio = p(a, pie, -0.17), fin = p(b, pie, -0.17)
  cara(izq, der, fin, inicio, 0xb4ada6)
  cara(izq, inicio, p(a - ala, alto, -0.17), izq, 0xc5b8aa)
  cara(der, p(b + ala, alto, -0.17), fin, der, 0xc5b8aa)
}
