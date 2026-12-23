import { sample } from './path'
const { sin, cos } = Math

export function carritosSeis(add) {
  function site(m, d, draw) {
    const p = sample(m)
    add({ x: p.x + cos(p.yaw) * d, z: p.z - sin(p.yaw) * d }, p.yaw, draw)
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
