import { random } from './path'
import { CHAPA, HIERRO, MADERA } from './materia'
// A subset of the tin stalls between the two recorded corners. Their contents
// are illustrative, using categories described in the market study (pp.150–154).
export function mercaderia({ box, q, key, x, d, y, span, h, side }) {
  const r = random(key * 173)
  const depth = side > 0 ? 0.465 : 1.18,
    front = side > 0 ? 0.681 : 2.113
  const metal = HIERRO | 0x726c61,
    cream = 0xf7e3b4,
    black = 0x252933
  const run = span * 0.849
  const rack = side > 0 ? 0.191 : 0.621
  const face = (a, b, z, w, t, col) => {
    const p = (s, u) => [a + s * w * 0.5, b + u * t * 0.5, z]
    q(p(-1, -1), p(1, -1), p(1, 1), p(-1, 1), col)
  }
  // Corrugated partitions and header. Weathered pale steel between bays.
  const col = CHAPA | [0x52827e, 0x724a3e, 0x515972, 0x595e61, 0x764c54][key % 5]
  box(x, 1.34, 0.106, run, 2.42, 0.155, col)
  for (let i = 0; i < 32; i++)
    face(x + run * ((i + 0.5) / 32 - 0.5), 1.278, 0.197, 0.019, 2.17, 0x514d4d)
  for (const s of [-1, 1]) {
    box(x + s * run * 0.483, 1.334, 0.133 + d * 0.216, 0.09, 2.424, d * 0.497, metal)
    box(x + s * run * 0.473, y - 0.08, d * 0.49, 0.056, 0.062, d * 0.813, 0xb9ac91)
  }
  box(x, h * 0.5 + 0.065, front - depth * 0.55, run * 0.946, h - 0.14, depth, MADERA | 0x694330)
  box(x, h, front - depth * 0.47, run, 0.082, depth * 1.1, MADERA | 0xbaa481)
  for (let i = 0; i < 5; i++)
    face(x, h - 0.137 - 0.129 * i, front - depth * 0.05 + 0.012, run * 0.909, 0.083, MADERA | 0x956347)
  const household = key % 2 === 0
  const accents = [0x36a5be, 0x21629d, 0xf7e29d, 0xfb8223, 0xa73c37, 0x287764, 0xdfc639]
  // Rows of boxed appliances or cleaning supplies on a shallow display rack.
  for (let row = 0; row < 3; row++) {
    const level = h + 0.07 + row * 0.422
    const count = household ? 13 : 6
    box(x, level - 0.025, rack + 0.081, run * 0.932, 0.042, 0.336, MADERA | 0xb59f7a)
    const width = (run * 0.899) / count
    for (let j = 0; j < count; j++) {
      const a = x + width * (j - (count - 1) / 2)
      const ink = accents[(key + row + Math.floor(j / 3)) % accents.length]
      const tone = household ? ink : r() < 0.399 ? cream : 0x272d38
      const height = household ? 0.19 + r() * 0.075 : 0.247 + r() * 0.129
      const size = width * (household ? 0.653 : 0.908),
        z = rack + 0.102
      box(a, level + height * 0.5, z, size, height, 0.145, tone)
      if (household) {
        box(a, level + height + 0.035, z, size * 0.583, 0.069, 0.094, cream)
        box(a, level + height + 0.084, z, size * 0.477, 0.036, 0.083, 0xac3224)
        face(a, level + height * 0.55, z + 0.079, size * 0.827, height * 0.596, 0xe1e6d0)
        face(a, level + height * 0.51, z + 0.084, size * 0.695, height * 0.219, 0x267c99)
      } else {
        face(a, level + height * 0.568, z + 0.077, size * 0.76, height * 0.65, ink)
        face(a, level + height * 0.564, z + 0.078, size * 0.687, height * 0.57, 0x253549)
        face(a, level + height * 0.139, z + 0.08, size * 0.632, 0.027, 0xb0b1a9)
        face(a, level + height * 0.784, z + 0.081, size * 0.28, 0.017, 0xc8d6e7)
      }
    }
  }
  const count = household ? 7 : 4
  for (let i = 0; i < count; i++) {
    const at = x + run * 0.746 * ((i + 0.5) / count - 0.5)
    const w = (0.829 * run * 0.746) / count
    const z = front - 0.114
    if (household) {
      box(at, h + 0.184, z, w, 0.286, 0.195, accents[i % 7])
      box(at + w * 0.2, h + 0.37, z, w * 0.25, 0.109, 0.104, 0xf7d9a4)
      face(at, h + 0.164, z + 0.099, w * 0.866, 0.151, 0xf2e9e2)
      face(at, h + 0.156, z + 0.1, w * 0.612, 0.036, 0x286d89)
    } else {
      box(at, h + 0.078, z, w * 0.467, 0.083, 0.16, black)
      box(at, h + 0.267, z, w, 0.303, 0.094, black)
      face(at, h + 0.267, z + 0.048, w * 0.898, 0.244, [0x3c5a6f, 0x516474, 0x374762, 0x586e71][i])
      face(at, h + 0.127, z + 0.049, 0.045, 0.009, cream)
      face(at + w * 0.39, h + 0.127, z + 0.049, 0.014, 0.012, 0x8dda92)
    }
  }
}
