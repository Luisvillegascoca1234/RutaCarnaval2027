// Westward continuation of Mier alongside the south end of the stands.
// Shared grade for the footpath, the roadway mesh and the walker.
import { random } from './path'
const grade = (x) => Math.max(0, Math.min(6.74, (x - 10.2) * 0.237))
const lowerWalk = (x, z) => (z > 2.11 || z < -3.09 ? 0.157 : 0)

export function mierGrade(x, z) {
  if (x < 10.2 || x > 46.19 || z < -5.47 || z > 5.59) return 0
  return grade(x) + lowerWalk(x, z)
}

export function westEnd(g, block, texture) {
  const { box, beam, panel } = g
  const r = random(21367),
    grey = 0x87807b,
    red = 0x983e38
  const front = Math.PI / 2
  // Sidewalks in rose concrete on either side of a narrow, light road.
  for (const [a, b] of [
    [10.2, 38.645],
    [38.645, 46.19],
  ]) {
    const dy = grade(b) - grade(a),
      l = Math.hypot(dy, b - a),
      rot = Math.atan2(dy, b - a)
    const add = (color, z, y, d, h) =>
      box(color, (a + b) * 0.5, (grade(a) + grade(b)) * 0.5 + y - h * 0.5, z, l + 0.021, h, d, 0, 0, rot)
    add(0xb6afa5, -0.49, 0.012, 5.227, 0.146)
    for (const side of [-1, 1]) {
      const z = side > 0 ? 3.859 : -4.246
      add(0xb89d8c, z, 0.148, side > 0 ? 3.49 : 2.326, 0.161)
      add(0xb87667, z, 0.161, 1.831, 0.039)
      add(0xd5c6b2, side > 0 ? 2.122 : -3.119, 0.154, 0.249, 0.147)
    }
  }
  for (let i = 0; i < 38; i++) {
    const x = 10.679 + i * 0.949
    for (const s of [-1, 1])
      box(0x86796f, x, grade(x) + 0.162, s > 0 ? 3.861 : -4.26, 0.013, 0.021, 2.176)
    if (i % 3 === 0) box(0xa1998f, x, grade(x) + 0.011, -0.5, 0.015, 0.022, 5.112)
  }
  // A side wall carries the ramp, keeping the public walk free underneath.
  for (const s of [-1, 1]) {
    const z = s > 0 ? 5.57 : -5.45
    for (let i = 0; i < 36; i++) {
      const x = 10.705 + i,
        y = grade(x)
      box(0xbaa58f, x, y / 2, z, 0.999, y + 0.172, 0.216)
      if (s < 0 || i > 14) {
        box(0xd1bf9f, x, y + 0.603, z, 0.999, 0.963, 0.192, 0, 0, x < 38.5 ? 0.233 : 0)
        box(0xe7dcc6, x, y + 1.074, z, 1.042, 0.073, 0.231, 0, 0, x < 38.5 ? 0.233 : 0)
      }
    }
    block(10.29, 46.25, z - 0.077, z + 0.094)
  }
  block(45.76, 46.19, -5.5, 5.59)
  box(0xbbaa91, 46.15, 3.86, 0.037, 0.413, 7.713, 11.201)
  box(0xe7ddc3, 46.15, 7.726, 0.037, 0.484, 0.157, 11.244)
  // Exposed brick and slender concrete piers of the building at the bend.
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
  const cream = 0xc7bba8
  for (const z of [-7.48, -10.72]) {
    box(0x5e463b, 10.637, 1.489, z, 0.135, 2.67, 2.649)
    box(0x716e60, 10.545, 1.489, z, 0.077, 2.504, 2.431)
    for (let j = 0; j < 20; j++) box(0x534b40, 10.501, 0.262 + j * 0.127, z, 0.022, 0.016, 2.423)
    box(cream, 10.515, 2.837, z, 0.366, 0.112, 2.815)
  }
  for (const [x, z, w, h, levels] of [
    [17.29, -9.143, 13.18, 14.37, 4],
    [29.58, -9.143, 11.337, 16.31, 4],
    [41.67, -9.143, 12.764, 13.134, 3],
  ]) {
    box(0xa66047, x, h / 2, z, w, h, 6.734)
    block(x - w * 0.5, x + w * 0.5, z - 3.341, z + 3.341)
    panel(x, h * 0.5, z + 3.38, w, h, 0, brick)
    panel(x - w * 0.5 - 0.011, h * 0.5, z, 6.741, h, -front, brick)
    box(0xb7ae9c, x, h, z, w + 0.591, 0.247, 7.071)
    for (let j = 0; j < levels; j++) {
      const y = h - j * 2.872 - 1.402
      box(cream, x, y - 1.331, z + 3.381, w, 0.159, 0.131)
      box(cream, x - w * 0.5, y - 1.331, z, 0.161, 0.159, 6.742)
      for (let k = 0; k < 3; k++) {
        const a = x + (k - 1) * w * 0.32
        box(0x624b41, a, y, z + 3.407, w * 0.251, 1.344, 0.123)
        for (let m = 0; m < 5; m++)
          box(
            [0x738087, 0x555656, 0x908a81][(m + 2 * k + j) % 3],
            a + (m - 2) * w * 0.047,
            y,
            z + 3.481,
            w * 0.044,
            1.176,
            0.048,
          )
        box(cream, a, y - 0.691, z + 3.436, w * 0.261, 0.085, 0.247)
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
    for (let j = 0; j <= 3; j++) box(cream, x + w * (j / 3 - 0.5), h * 0.5, z + 3.372, 0.192, h, 0.212)
    for (let j = 0; j < 3; j++) {
      const a = x + (j - 1) * w * 0.317,
        y = grade(a) + 1.512
      box(j === 1 ? 0x684337 : grey, a, y, z + 3.397, 2.516, 2.716, 0.202)
      for (let k = 0; k < 20; k++)
        box(0x534b40, a, y - 1.252 + 0.129 * k, z + 3.502, 2.476, 0.018, 0.026)
    }
  }
  // Awning by the bottom of the steps.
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
