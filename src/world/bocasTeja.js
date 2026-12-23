import { random } from './path'
import { medianeras } from './medianeras'
import { clay } from './roofs'

// Alero de teja colonial: las bocas de las cobijas asoman sobre el canto del
// tejado y su lomo sube por la primera hilada. Repite el sorteo de
// `rooftop` para apoyarse en la misma pendiente y tomar el mismo color.
const oscuro = (c, k) => [16, 8, 0].reduce((s, b) => s | Math.min(255, Math.round((c >> b & 255) * k)) << b, 0)
export function bocasTeja({ w, W, H, quad }) {
  const { front } = w
  if (front?.roof !== 'tile' || front.customRoof || W < 3) return
  const r = random(w.seed ^ 0x699b), { dz } = medianeras(w)
  r()
  const sorteo = clay[Math.floor(r() * clay.length)], c = oscuro(front.losa ?? sorteo, .92 + .17 * r())
  const base = H + .12 + r() * .16, cresta = dz * (.44 + r() * .13), sube = (.14 + r() * .12) * dz / (cresta + .33)
  const n = Math.round((W - .1) / .27), b = (W - .1) / n, d0 = .4, d1 = -.22
  for (let i = 0; i < n; i++) {
    const a = .05 + (i + .5) * b, q = Math.sin(i * 12.9 + w.seed) * .5 + .5, k = .74 + .42 * q, l = b * .33, m = l * .62
    const y0 = base - .1 - .02 * q, y1 = y0 + (d0 - d1) * sube, h = .12, p = d0 - .03 * (1 - q), lomo = oscuro(c, k), canto = oscuro(c, k * .84)
    quad([a - l, y0, p], [a + l, y0, p], [a + m, y0 + h, p], [a - m, y0 + h, p], canto)
    quad([a - l * .55, y0 + .012, p + .004], [a + l * .55, y0 + .012, p + .004], [a + m * .5, y0 + h * .62, p + .004], [a - m * .5, y0 + h * .62, p + .004], 0x3a2a22)
    quad([a - m, y0 + h, p], [a + m, y0 + h, p], [a + m, y1 + h, d1], [a - m, y1 + h, d1], lomo)
    quad([a - l, y0, p], [a - m, y0 + h, p], [a - m, y1 + h, d1], [a - l, y1, d1], canto)
    quad([a + m, y0 + h, p], [a + l, y0, p], [a + l, y1, d1], [a + m, y1 + h, d1], canto)
  }
}
