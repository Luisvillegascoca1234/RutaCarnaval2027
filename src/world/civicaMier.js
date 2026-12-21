// Westward continuation of Adolfo Mier alongside the south end of Av. Cívica stands.
// With grade.js supplying the real monotonic +10.5 m ascent from Av. Cívica South
// past Calle Linares straight onto Plaza del Folklore South, the roadway and sidewalks
// conform directly to altitude(x, z) without double-counting elevation or dead-end walls.
import { random } from './path'

export const MIER_START = 10.2
export const MIER_END = 58.2
export const mierCenter = (x) => -0.49 + Math.max(0, x - MIER_START) * 0.045

// Local sidewalk curb step above altitude(x, z). Roadway returns 0; sidewalks +0.155 m.
export function mierGrade(x, z) {
  if (x < MIER_START || x > MIER_END) return 0
  const d = z - mierCenter(x)
  if (d > 2.6 && d <= 4.55) return 0.155
  if (x <= 28.4 && d < -2.6 && d >= -4.55) return 0.155
  return 0
}

// Continuous terrain-following roadway, rose-concrete sidewalks, curbs and corner stall.
// Drawn into the terrain-following avenue kit so every segment follows altitude(x, z).
export function westEnd(g, block, texture) {
  const { box, beam, panel } = g
  const r = random(21367),
    red = 0x983e38
  const front = Math.PI / 2

  // Segment the climbing roadway and rose-concrete sidewalks along Adolfo Mier (10.2..58.2)
  // so every 4 m panel tracks the grade.js slope and hinge lines (u=356, 368, 404) cleanly.
  const segs = 12
  const dx = (MIER_END - MIER_START) / segs
  const yawShift = Math.atan2(-0.045, 1)
  for (let i = 0; i < segs; i++) {
    const a = MIER_START + i * dx,
      b = a + dx,
      mid = (a + b) * 0.5,
      zc = mierCenter(mid)
    // Light paved roadway flush with altitude(x, z).
    box(0xb4ada3, mid, -0.055, zc, dx + 0.04, 0.13, 5.24, 0, yawShift)
    // Transverse expansion joints.
    box(0x9d968c, mid, 0.012, zc, 0.03, 0.015, 5.14, 0, yawShift)
    // Continuous north rose-concrete sidewalk and curb alongside the escarpment -> Plaza S.
    box(0xb89d8c, mid, 0.078, zc + 3.56, dx + 0.04, 0.155, 1.92, 0, yawShift)
    box(0xb87667, mid, 0.152, zc + 3.56, dx + 0.04, 0.028, 1.54, 0, yawShift)
    box(0xd5c6b2, mid, 0.08, zc + 2.64, dx + 0.04, 0.16, 0.24, 0, yawShift)
    for (let k = 0; k < 4; k++)
      box(0x86796f, a + (k + 0.5) * (dx / 4), 0.162, zc + 3.56, 0.016, 0.014, 1.84, 0, yawShift)
    // South sidewalk east of Calle Linares (lx <= 28.4); leave Calle Linares (28.4..41.0) open;
    // west of Linares (lx >= 41.0) keep a crisp curb flush against Block 248's sidewalk.
    if (b <= 28.6) {
      box(0xb89d8c, mid, 0.078, zc - 3.56, dx + 0.04, 0.155, 1.92, 0, yawShift)
      box(0xb87667, mid, 0.152, zc - 3.56, dx + 0.04, 0.028, 1.54, 0, yawShift)
      box(0xd5c6b2, mid, 0.08, zc - 2.64, dx + 0.04, 0.16, 0.24, 0, yawShift)
      for (let k = 0; k < 4; k++)
        box(0x86796f, a + (k + 0.5) * (dx / 4), 0.162, zc - 3.56, 0.016, 0.014, 1.84, 0, yawShift)
    } else if (a >= 40.5) {
      box(0xd5c6b2, mid, 0.08, zc - 2.66, dx + 0.04, 0.16, 0.24, 0, yawShift)
    }
  }

  // Low retaining curb wall along the north sidewalk ONLY beneath the south grandstand
  // embankment (lx = 13.0..29.6), leaving Calle Linares and Plaza del Folklore South 100% open.
  for (let i = 0; i < 16; i++) {
    const x = 13.5 + i
    const z = mierCenter(x) + 4.62
    box(0xbaa58f, x, 0.42, z, 1.02, 0.84, 0.24)
    box(0xe4dac4, x, 0.86, z, 1.04, 0.08, 0.28)
  }

  // Corner juice stall ('JUGOS') on the wide sidewalk at the foot of the south approach.
  for (const s of [-1, 1]) {
    beam(0x4b4540, [11 + s * 0.93, 0.215, 4.474], [11 + s * 0.93, 2.405, 4.474], 0.043)
    box(0xe8e4db, 11 + s * 0.559, 2.223, 4.448, 1.348, 0.064, 1.639, 0, 0, -0.345 * s)
  }
  box(0xbfb59f, 11, 0.639, 4.492, 1.961, 0.821, 1.342)
  box(red, 11, 1.081, 4.492, 2.078, 0.114, 1.566)
  for (const s of [-1, 1]) {
    box(0xece2cd, 11 + s * 1.179, 1.942, 4.448, 0.057, 0.148, 1.635)
    box(0x614537, 10.314, 1.291, 4.473 + s * 0.57, 0.531, 0.317, 0.058)
    box(0xa96139, 10.122, 1.246, 4.456, 0.081, 0.208, 1.194)
    for (let j = 0; j < 8; j++) {
      const z = 3.973 + j * 0.137
      const color = [0xd4a432, 0xdf6146, 0x748434, 0xa22e22][Math.floor(r() * 4)]
      g.oval(color, 10.263 + s * 0.084, 1.374 + 0.023 * r(), z, 0.168, 0.164, 0.151)
    }
  }
  for (let j = 0; j < 6; j++) {
    const z = 4.152 + j * 0.144
    g.post(j % 2 ? 0xa96725 : 0x71342b, 10.656, 1.261, z, 0.064, 0.266)
    g.post(j % 2 ? 0xfad89b : 0xcf2d23, 10.656, 1.267, z, 0.067, 0.12)
    g.post(0x813321, 10.656, 1.434, z, 0.03, 0.089)
    g.post(red, 10.656, 1.485, z, 0.039, 0.032)
  }
  for (let j = 0; j < 9; j++) {
    const z = 3.826 + j * 0.157
    box(0x794838, 10.004, 0.664, z, 0.048, 0.694, 0.135)
    box(0xdeab62, 9.979, 0.664, z, 0.031, 0.661, 0.122)
  }
  box(0xcdbc96, 9.943, 0.651, 4.468, 0.042, 0.39, 0.941)
  panel(
    9.911,
    0.651,
    4.468,
    0.925,
    0.37,
    -front,
    texture(256, 94, (c) => {
      c.fillStyle = '#ebddbe'
      c.fillRect(0, 0, 256, 94)
      c.fillStyle = '#99381f'
      c.font = 'bold 50px Arial'
      c.fillText('JUGOS', 32, 67, 196)
    }),
  )
  block(10.056, 11.93, 3.859, 5.151)
}

// Leveled exposed-brick corner building on the south side of Adolfo Mier (east of Linares,
// lx = 10.7..26.8, lz = -9.14 ± 3.34). Built in its own leveled horizontal kit so its walls
// stay strictly plumb while its stone/brick plinth beds cleanly into the sloping sidewalk.
export function mierCornerBuilding(g, block, texture, datumY, altAtLocal) {
  const { box, panel } = g
  const r = random(21367),
    grey = 0x87807b,
    cream = 0xc7bba8,
    front = Math.PI / 2

  const brick = texture(768, 768, (c) => {
    c.fillStyle = '#c0a196'
    c.fillRect(0, 0, 768, 768)
    for (let j = 0; j < 48; j++)
      for (let i = 0; i < 26; i++) {
        c.fillStyle = ['#bd765e', '#c87e62', '#ba775e', '#b56c50', '#b46d56'][Math.floor(5 * r())]
        c.fillRect(32 * i - (j % 2) * 16, j * 16, 31, 15)
      }
    for (let j = 0; j < 42000; j++) {
      c.fillStyle = j % 2 ? '#ffeac233' : '#3119181b'
      c.fillRect(r() * 768, r() * 768, r() * 3, r() * 2)
    }
  })

  // East-facing ground shutters onto Av. Cívica South (at local terrain level).
  const eastFloor = altAtLocal(10.6, -9.1) - datumY
  for (const z of [-7.48, -10.72]) {
    box(0x5e463b, 10.637, eastFloor + 1.489, z, 0.135, 2.67, 2.649)
    box(0x716e60, 10.545, eastFloor + 1.489, z, 0.077, 2.504, 2.431)
    for (let j = 0; j < 20; j++)
      box(0x534b40, 10.501, eastFloor + 0.262 + j * 0.127, z, 0.022, 0.016, 2.423)
    box(cream, 10.515, eastFloor + 2.837, z, 0.366, 0.112, 2.815)
  }

  // Two-bay corner brick block east of Calle Linares (leaves Calle Linares lx=28.4..41.0 open!).
  const x = 18.75,
    z = -9.143,
    w = 16.1,
    h = 15.2,
    levels = 4,
    skirt = 3.2
  // Main brick volume + buried plinth down to y = -skirt.
  box(0xa66047, x, (h - skirt) / 2, z, w, h + skirt, 6.734)
  box(0x8e7e71, x, -skirt / 2 + 0.2, z, w + 0.12, skirt + 0.4, 6.82)
  block(x - w * 0.5, x + w * 0.5, z - 3.341, z + 3.341)
  panel(x, h * 0.5, z + 3.38, w, h, 0, brick)
  panel(x - w * 0.5 - 0.011, h * 0.5, z, 6.741, h, -front, brick)
  panel(x + w * 0.5 + 0.011, h * 0.5, z, 6.741, h, front, brick)
  box(0xb7ae9c, x, h, z, w + 0.591, 0.247, 7.071)

  for (let j = 0; j < levels; j++) {
    const y = h - j * 2.872 - 1.402
    box(cream, x, y - 1.331, z + 3.381, w, 0.159, 0.131)
    box(cream, x - w * 0.5, y - 1.331, z, 0.161, 0.159, 6.742)
    box(cream, x + w * 0.5, y - 1.331, z, 0.161, 0.159, 6.742)
    for (let k = 0; k < 4; k++) {
      const a = x + (k - 1.5) * w * 0.235
      box(0x624b41, a, y, z + 3.407, w * 0.19, 1.344, 0.123)
      for (let m = 0; m < 5; m++)
        box(
          [0x738087, 0x555656, 0x908a81][(m + 2 * k + j) % 3],
          a + (m - 2) * w * 0.036,
          y,
          z + 3.481,
          w * 0.034,
          1.176,
          0.048,
        )
      box(cream, a, y - 0.691, z + 3.436, w * 0.2, 0.085, 0.247)
    }
    for (const v of [-1, 1]) {
      box(0x4e433a, x - w * 0.5 - 0.038, y, z + v * 1.624, 0.143, 1.367, 2.639)
      for (let k = 0; k < 4; k++)
        box(
          k % 2 ? 0x7d7873 : 0x595654,
          x - w * 0.5 - 0.119,
          y,
          z + v * 1.624 + (k - 1.5) * 0.59,
          0.068,
          1.222,
          0.552,
        )
    }
  }
  for (let j = 0; j <= 4; j++) box(cream, x + w * (j / 4 - 0.5), h * 0.5, z + 3.372, 0.192, h, 0.212)
  // Ground-floor rolling shop shutters aligned cleanly to the ascending Adolfo Mier sidewalk.
  for (let j = 0; j < 4; j++) {
    const a = x + (j - 1.5) * w * 0.235
    const yFloor = altAtLocal(a, z + 3.4) - datumY + 0.15
    const y = yFloor + 1.38
    box(j === 1 ? 0x684337 : grey, a, y, z + 3.397, 2.516, 2.716, 0.202)
    for (let k = 0; k < 20; k++)
      box(0x534b40, a, y - 1.252 + 0.129 * k, z + 3.502, 2.476, 0.018, 0.026)
  }
}
