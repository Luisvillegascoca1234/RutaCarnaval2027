import { sample, random } from './path'
const { sin, cos } = Math

// Arbolado del jardín cercado y ejemplares con poda de invierno.
export function arbolesSeis(add) {
  function site(m, d, draw) {
    const p = sample(m)
    add({ x: p.x + cos(p.yaw) * d, z: p.z - sin(p.yaw) * d }, p.yaw, draw)
  }
  const bark = [0x635143, 0x57493b, 0x83705a, 0x77624b]
  const arbolInvierno = (seed, scale) => ({ beam, box, round }, block) => {
    const r = random(seed)
    const h = 1.87 * scale
    box(0x786452, 0, 0.137, 0, 0.72, 0.034, 0.81)
    round(0x8b8170, 0, 0.68, 0, 0.214, 1.19, 0.15)
    beam(bark[0], [0, 1, 0], [0.1, h, 0.08], 0.145)
    for (let i = 0; i < 6; i++) {
      const a = i * 2.4,
        radius = (0.39 + r() * 0.63) * scale
      const end = [sin(a) * radius, h + 0.73 + r() * 0.81, cos(a) * radius]
      const mid = [end[0] * 0.68, h + 0.59, end[2] * 0.71]
      beam(bark[i % 4], [0.1, h - 0.07, 0.08], mid, 0.104)
      beam(bark[0], mid, end, 0.083)
      for (let j = 0; j < 6; j++) {
        const off = a + r() * 3 - 1.5
        const sprout = [
          end[0] + sin(off) * (0.16 + r() * 0.41),
          end[1] + r() * 1.27,
          end[2] + cos(off) * (0.12 + r() * 0.41),
        ]
        beam(bark[j % 4], end, sprout, 0.019, 4)
        beam(
          bark[0],
          sprout,
          [sprout[0] + 0.33 * sin(a + j), sprout[1] + r() * 0.49, sprout[2] + 0.37 * cos(off)],
          0.009,
          3,
        )
      }
    }
    block(0, 0, 0.212)
  }
  for (const [m, d, scale] of [
    [346.7, -10.36, 1.1],
    [406.8, -10.45, 0.97],
    [497.24, 10.04, 1.18],
    [525.48, 9.94, 1.06],
    [270.63, -22.46, 1.02],
    [245.57, -28.77, 1.16],
  ]) {
    site(m, d, arbolInvierno(Math.floor(m * 16), scale))
  }
  // Ejemplares adicionales en la acera oeste frente a la Plazuela Jach'a Flores.
  for (const [x, z, scale, seed] of [
    [-90.75, 208.0, 1.04, 3328],
    [-93.15, 268.0, 0.98, 4288],
  ]) {
    add({ x, z }, -0.04, arbolInvierno(seed, scale))
  }
  const colors = [
    [0x778147, 0x75845a, 0x93a06a, 0x596241],
    [0x778040, 0x7a803f, 0x919055, 0x535b39],
    [0x455637, 0x526838, 0x5f733c, 0x3d4d34],
  ]
  for (const [j, m, h] of [
    [0, 343.4, 8.46],
    [1, 346.74, 5.28],
    [2, 350.24, 8.3],
  ]) {
    site(m, 16.05, ({ beam, orb, round }) => {
      const r = random(823 + j * 13)
      round(bark[2], 0, h * 0.471, 0, 0.143, h * 0.943, 0.047)
      for (let i = 0; i < 40; i++) {
        const a = i * 2.4,
          t = i / 40,
          rad = (j === 2 ? 1.31 : 1.12) * (0.69 + 0.41 * r()) * (1 - t ** 2.3)
        const x = sin(a) * rad,
          z = cos(a) * rad,
          y = 2.55 + t * (h - 2.42)
        beam(bark[i % 4], [0, y - 0.46 - 0.4 * r(), 0], [x, y, z], 0.039, 4)
        for (let k = 0; k < 7; k++) {
          const angle = r() * 6.28,
            d = r() * 0.58,
            rx = j === 1 ? 0.132 : 0.16 + 0.182 * r(),
            ry = j === 1 ? 0.99 : 0.27 + 0.27 * r()
          orb(
            colors[j][Math.floor(r() * 4)],
            x + d * sin(angle),
            y + (j === 1 ? -0.51 : 0.1) + r() * 0.54,
            z + d * cos(angle),
            rx,
            ry,
            rx,
            0.1 + r() * 0.4,
            angle,
            j === 2 ? 0.89 : 0.25 * r(),
          )
        }
      }
    })
  }
  // Carrito de venta azul y asador sobre ruedas frente al toldo naranja.
  for (const [m, d, c] of [
    [282.62, 7.4, 0x2b66ab],
    [453.69, -13.3, 0x302b28],
  ]) {
    site(m, d, ({ box, round, beam }, block) => {
      const shop = m < 300
      box(c, 0, 1, 0, 0.594, 0.89, 1.291)
      for (const s of [-1, 1]) {
        for (const x of [-0.267, 0.267]) {
          box(0x282528, x, 0.423, s * 0.539, 0.043, 0.588, 0.062)
          beam(0x333034, [x - 0.042, 0.32, s * 0.54], [x + 0.036, 0.32, s * 0.54], 0.167, 10)
          beam(0x766a52, [x - 0.05, 0.32, s * 0.54], [x + 0.046, 0.32, s * 0.54], 0.071, 10)
        }
      }
      box(0x867f71, 0, 1.46, 0, 0.693, 0.072, 1.326)
      if (shop) {
        box(c, 0.19, 1.69, 0, 0.052, 0.69, 1.421)
        box(0x396fbb, 0.059, 2, 0, 0.514, 0.052, 1.43, 0.06)
        for (let i = -2; i <= 2; i++)
          round(i % 2 ? 0xb77c39 : 0xb13e2c, -0.124, 1.58, i * 0.205, 0.056, 0.21, 0.037)
      } else {
        box(0x141311, 0.302, 1.08, 0, 0.031, 0.485, 1.103)
        for (let k = 0; k < 7; k++) box(0x685d4b, 0.328, 1.29 - k * 0.068, 0, 0.018, 0.014, 1.086)
        round(0x282525, -0.22, 1.72, 0.485, 0.096, 0.499)
      }
      block(0, 0.39, 0.42)
      block(0, -0.39, 0.42)
    })
  }
}
