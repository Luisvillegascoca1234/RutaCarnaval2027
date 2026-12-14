import { sample, random } from './path'

// Floristas de la 6 de Agosto. The crossing stays open between both islands.
export function flowerCarts(add) {
  const p = sample(1473.5),
    r = random(4816),
    sides = [-1, 1]
  const iron = 0x41484c,
    steel = 0xbcbdb0,
    teal = 0x188c92,
    coal = 0x242634
  add(p, p.yaw, ({ box, beam, orb, round }, block) => {
    // Concrete junction post, spooled service cable and individual roof drops
    const X = -13.9,
      Z = 5.12
    round(0xbdb39a, X, 4.62, Z, 0.145, 3.63, 0.092)
    box(iron, X, 6.08, Z, 0.51, 0.091, 0.13)
    round(0x9e9383, -12.14, 4.95, 26, 0.134, 5.25, 0.089)
    box(iron, -11.45, 3.59, 5.32, 0.034, 1.28, 0.034)
    beam(iron, [-11.45, 4.21, 5.32], [X, 5.98, Z], 0.012)
    for (let i = 0; i < 5; i++) {
      const x = X - (i * 1.92 - 0.6)
      round(iron, x, 4.53, -17, 0.061, 3.69, 0.05)
    }
    for (let i = 0; i < 17; i++) {
      const end = i < 12 ? -17 : 26,
        dx = i < 12 ? (i % 5) * 1.92 - 0.6 : X + 12.14
      const wire = (t) => [
        X - dx * t,
        6.12 +
          r() * 0.033 -
          (i % 4) * 0.129 -
          ((i % 3) + 0.4) * 0.32 * 4 * t * (1 - t) -
          t * (i < 12 ? (i % 4 === 0 ? 1.6 : 0.38) : -1.2),
        Z + (end - Z) * t,
      ]
      let q = wire(0)
      for (let j = 1; j <= 8; j++) {
        const b = wire(j / 8)
        beam(0x292a30, q, b, i % 4 ? 0.012 : 0.021, 4)
        q = b
      }
    }
    for (let i = 0; i < 7; i++) {
      const radius = 0.18 + r() * 0.32,
        x = X + r() * 0.48 - 0.16
      const point = (t) => [
        x + radius * Math.cos(t),
        6.06 - radius + radius * Math.sin(t),
        Z + 0.21 * Math.sin(t + i),
      ]
      for (let j = 0; j < 13; j++) beam(iron, point(j * 0.4833), point((j + 1) * 0.4833), 0.012, 4)
    }
    // Ridges of the long zinc roof behind the red valances
    for (let j = 0; j < 2; j++) {
      const z = -0.51 - j * 11.71
      box(0xb3b2ac, -15.51, 3.71, z, 7.11, 0.08, 11.73, 0, 0, -0.128)
      for (let i = 0; i < 86; i++)
        box(
          i % 5 ? 0xd5d4c9 : 0xa7a8a4,
          -15.51,
          3.783,
          z + (i - 42.5) * 0.136,
          7.11,
          0.068,
          0.044,
          0,
          0,
          -0.128,
        )
    }
    function vendor(x, z, dir, coat, hat, skirt) {
      block(x, z, 0.245)
      for (const s of sides) {
        const a = z + s * 0.107
        orb(coal, x + 0.043 * dir, 0.078, a, 0.162, 0.085, 0.093)
        beam(coal, [x, 0.13, a], [x, 0.87, a], 0.098)
        beam(coat, [x, 1.268, z + 0.188 * s], [x + 0.076 * dir, 1.015, z + 0.24 * s], 0.09)
        beam(
          coat,
          [x + 0.076 * dir, 1.015, z + 0.24 * s],
          [x + 0.323 * dir, 0.971, z + 0.162 * s],
          0.072,
        )
        orb(0xad714e, x + 0.362 * dir, 0.971, z + 0.162 * s, 0.072, 0.061, 0.049)
        beam(0x28222a, [x - 0.087 * dir, 1.503, a], [x - 0.154 * dir, 1.11, a], 0.042)
      }
      if (skirt) {
        round(skirt, x, 0.634, z, 0.339, 0.557, 0.18, 16)
        for (let i = 0; i < 2; i++)
          round(0xc99080, x, 0.401 + i * 0.05, z, 0.333 - i * 0.015, 0.016, 0.33 - i * 0.015, 16)
      }
      orb(coat, x, 1.09, z, 0.221, 0.371, 0.292)
      orb(0x27212a, x, 1.476, z, 0.165, 0.193, 0.151)
      orb(0xa96947, x + 0.07 * dir, 1.484, z, 0.122, 0.153, 0.124)
      orb(0xc28762, x + 0.172 * dir, 1.461, z, 0.04, 0.042, 0.03)
      for (const s of sides) orb(coal, x + 0.178 * dir, 1.502, z + s * 0.046, 0.009, 0.009, 0.01)
      round(hat, x, 1.588, z, 0.306, 0.025, 0.301, 20)
      round(hat, x, 1.66, z, 0.157, 0.143, 0.128, 14)
      round(skirt || coal, x, 1.614, z, 0.16, 0.028, 0.151, 14)
      if (dir === 1) orb(0x233e48, x - 0.184, 1.121, z, 0.116, 0.283, 0.19)
    }
    function trolley(x, z, color, cover) {
      for (const s of sides) {
        block(x, z + 0.34 * s, 0.49)
        const a = x + s * 0.524
        const spoke = (t) => [a, 0.327 + 0.295 * Math.sin(t), z + 0.295 * Math.cos(t)]
        for (let i = 0; i < 16; i++) {
          beam(coal, spoke((i * Math.PI) / 8), spoke(((i + 1) * Math.PI) / 8), 0.033)
          if (i % 2 === 0) beam(steel, [a, 0.327, z], spoke((i * Math.PI) / 8), 0.01, 4)
        }
        beam(iron, [x, 0.327, z], [a, 0.327, z], 0.051)
        box(steel, x + s * 0.379, 0.51, z - 0.672, 0.043, 1.013, 0.045)
        box(steel, x + s * 0.376, 0.938, z - 0.855, 0.04, 0.036, 0.419)
      }
      box(color, x, 0.554, z, 0.939, 0.487, 1.424)
      box(steel, x, 0.811, z, 1.001, 0.045, 1.511)
      box(iron, x, 0.95, z - 1.052, 0.808, 0.038, 0.036)
      const bottles = [0xe7ddbe, 0x55969c, 0xf7b62f, 0xece2cd, 0x587d45, 0x9a382d]
      for (let i = 0; i < 32; i++) {
        const X = x + ((i % 4) - 1.5) * 0.199,
          Z = z + (Math.floor(i / 4) - 3.5) * 0.166
        const c = bottles[Math.floor(r() * 6)],
          h = 0.16 + r() * 0.158
        round(c, X, 0.827 + h / 2, Z, 0.072, h, 0.059)
        round(0xf2e7ce, X, 0.819 + h * 0.47, Z, 0.069, h * 0.289)
        round(i % 2 ? 0xc3242b : steel, X, 0.85 + h, Z, 0.034, 0.062)
      }
      for (const s of sides) {
        box(steel, x + s * 0.471, 0.986, z, 0.017, 0.028, 1.484)
        box(steel, x, 0.986, z + s * 0.73, 0.936, 0.028, 0.021)
        for (let j = -4; j <= 4; j++)
          box(steel, x + s * 0.471, 0.911, z + j * 0.174, 0.013, 0.178, 0.013)
      }
      if (!cover) return
      const blue = color === 0x285b98,
        shade = blue ? 0x396eac : 0xd07c50
      for (const s of sides)
        for (const t of sides) box(iron, x + s * 0.464, 1.631, z + t * 0.702, 0.041, 1.653, 0.041)
      for (let i = -7; i <= 7; i++) {
        const a = x + i * 0.137,
          h = 2.505 - 0.026 * Math.abs(i) + r() * 0.026
        box(i % 4 ? cover : shade, a, h, z, 0.149, 0.056, 2.246, 0.034, 0, -0.18 * Math.sign(i))
        const drape = (blue ? 0.914 : 0.995) + 0.097 * Math.cos(i * 0.66) + r() * 0.073
        box(
          blue ? (i % 3 ? cover : shade) : i % 3 ? 0xe6e2ca : 0xd1cdbb,
          a,
          h - drape / 2,
          z - 1.09 + 0.031 * Math.sin(i),
          0.158,
          drape + 0.087,
          0.044,
          -0.053,
          0.165 * Math.cos(i),
        )
        if (!blue)
          for (const y of [0.392, 0.762])
            box(0x7f9180, a, h - y, z - 1.146 + 0.031 * Math.sin(i), 0.151, 0.038, 0.018)
        box(cover, x - 1.002, 1.877, z + i * 0.145, 0.04, 0.925, 0.156, 0, 0.14 * Math.sin(i))
      }
      for (const side of sides) block(x + side * 0.472, z - 1.064, 0.518)
    }
    trolley(-9.186, 4.63, teal)
    vendor(-8.369, 4.55, -1, 0x344754, 0xf8eccf)
    vendor(-10.038, 4.914, 1, 0xca6436, 0xe1d5a7, 0x373447)
    vendor(-9.387, 5.72, 1, 0x8f9366, 0xfff5d3, 0x592d49)
    trolley(-8.09, 26.204, 0x285b98, 0x9ab0af)
    trolley(-7.55, 8.676, 0x285b98, 0x4b8dcc)
    trolley(-10.538, 7.99, 0x715f46, 0xf39b70)
    vendor(-9.668, 7.87, -1, 0x332e39, 0x5a4953)
    vendor(-8.19, 7.146, 1, 0x4b3630, 0x543b36, 0x614c4f)
    vendor(-7.224, 25.741, -1, 0xd4d3c5, 0xeee5c3)
  })
}
