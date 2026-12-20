import { nearest, sample } from './path'
import boundaries from './boundaries.json'

// Chainages estimated from street-facing plot divisions on the city's public
// Metro Lineal map. Project them onto the block edge, not the centre of the road.
// Some small plots share a facade. Broad gaps may contain several houses.
export function splitFrontage(x, z, u, v, d) {
  // Adolfo Mier, entre Presidente Montes y La Plata. Medidas desde la esquina oeste.
  if (Math.hypot(x + 950.16, z - 1165.7) < 0.2 && u < -0.9)
    return [0, 19, 31, 52, 64.5, d].reverse().map((q) => d - q)
  // Adolfo Mier, acera norte desde el chaflán del Banco Mercantil (4 vanos ≈ 14,4 m).
  // Conservar exactamente 7 lotes en la cuadra para no alterar el sorteo del resto.
  if (Math.hypot(x + 1044.76, z - 1136.88) < 0.25 && u < -0.9) {
    const banco = 14.4
    const resto = (d - banco) / 6
    return [0, banco, ...Array.from({ length: 6 }, (_, i) => banco + resto * (i + 1))]
  }
  const cx = x + (u * d) / 2,
    cz = z + (v * d) / 2
  const { meter, dist } = nearest(cx, cz)
  const p = sample(meter),
    cs = Math.cos(p.yaw),
    sn = Math.sin(p.yaw)
  const side = (cx - p.x) * cs - (cz - p.z) * sn
  const alignment = u * sn + v * cs
  const uniform = () => {
    const count = Math.max(1, Math.round(d / 12))
    return Array.from({ length: count + 1 }, (_, i) => (d * i) / count)
  }
  // Retain the bespoke grids of the sports hall, market and plaza arcades.
  if (
    d < 10 ||
    dist > 17 ||
    Math.abs(alignment) < 0.95 ||
    meter >= 2680 ||
    (meter > 628 && meter < 751) ||
    (meter > 1460 && meter < 1604) ||
    (meter > 2010 && meter < 2490) ||
    (meter < 171 && side < 0)
  )
    return uniform()
  const minimum = meter < 1490 ? 5.8 : 5.1
  const marks = []
  for (const station of side > 0 ? boundaries.left : boundaries.right) {
    if (Math.abs(station - meter) > d / 2 + 3) continue
    const a = sample(station)
    const t = (a.x - x) * u + (a.z - z) * v
    if (t > minimum && t < d - minimum) marks.push(t)
  }
  const edge = [0]
  for (const t of [...marks.sort((a, b) => a - b), d]) {
    const start = edge.at(-1),
      gap = t - start
    if (gap < minimum && t !== d) continue
    const count = gap > 18 ? Math.round(gap / 11.2) : 1
    for (let j = 1; j < count; j++) edge.push(start + (gap * j) / count)
    edge.push(t)
  }
  return edge
}
