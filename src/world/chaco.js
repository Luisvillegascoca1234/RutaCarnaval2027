// One-storey shop, unfinished corner and the return towards the side street.
// Derived from the sight lines from the first three public comparison points.
import { random } from './path'
import { railArt, railRelief } from './chacoPatio'
export const chacoLots = [
  [0xe4dcd0, 3.72, 'flat'],
  [0xb99986, 15.34, 'flat'],
  [0xb99986, 15.34, 'flat'],
  ...Array.from({ length: 8 }, () => [0xa49680, 2.87, 'flat']),
  [0xa49279, 3.79, 'zinc'], // 11 railway office
  [0xc9b891, 3.79, 'zinc'],
  [0xd7cec0, 3.22, 'zinc'],
  [0xa66851, 2.38, 'flat'], // 14 boundary beyond the unfinished building
  [0xb18c78, 8.92, 'flat'],
  [0xbc866c, 3.43, 'flat'], // 16 small ventilated shed by the sidings
]
const concrete = 0xb0a799,
  lintel = 0xe2dacc,
  trim = 0x403b38
export function chacoPaint(
  id,
  { c, rect, line, window, door, masonry, script, rand, rise, wash, text },
) {
  if (id >= 3 && id <= 10) return railArt(id, { c, rect, line, text, rand, wash })
  if (id >= 11) {
    if (id === 15) {
      masonry(0, 0, 512, 512, 16, 10, true)
      for (let j = 0; j < 3; j++) {
        const y = j * 167
        rise(0, y, 512, 12, 0x9d8d7b, 0.186)
        for (let k = 0; k < 3; k++) {
          const x = 40 + k * 159
          rect(x, y + 47, 124, 88, 0x453c39)
          for (let i = 0; i < 12; i++) rect(x + 1, y + 49 + i * 7, 122, 6, k % 2 ? 0x866755 : 0xaca597)
          rise(x - 4, y + 135, 132, 5, 0xa39783, 0.227)
          rise(x - 29, y + 12, 11, 157, 0xc3aa98, 0.123)
        }
      }
      door(183, 366, 147, 0x854a3c, 3)
    } else if (id === 14) {
      rect(0, 0, 512, 512, 0xbe826d)
      masonry(0, 0, 512, 512, 15, 29, true)
      for (let j = 0; j < 5; j++) rise(7 + j * 104, 0, 9, 512, 0xaca198, 0.052)
      rise(0, 0, 512, 17, 0xc3997f, 0.124)
      script(141, 312, 39, 7)
    } else if (id === 16) {
      masonry(0, 0, 512, 512, 12, 15, true)
      for (let k = 0; k < 9; k++) {
        const x = 37 + k * 54
        rect(x, 119, 23, 63, 0x51473f)
        rise(x - 2, 180, 28, 7, 0xe3cfb3, 0.1)
      }
      for (let k = 0; k < 6; k++) {
        const x = 4 + k * 99
        rise(x, 83, 9, 429, 0xb9aa96, 0.087)
      }
      rise(0, 76, 512, 14, 0xc4b9a7, 0.085)
      for (let i = 0; i < 86; i++) {
        const x = rand() * 512
        line(
          x,
          365 + rand() * 73,
          x + rand() * 67 - 33,
          234 + rand() * 104,
          i % 2 ? '#d5cfafc0' : '#4e7d87a6',
          7 + rand() * 10,
        )
      }
      rect(0, 469, 512, 43, 0x998979)
    } else {
      rect(0, 411, 512, 101, 0x756d5c)
      masonry(0, 0, 512, 512, 15, 15, true)
      for (let i = 0; i < 4; i++) {
        const x = 9 + i * 127
        rise(x, 4, 7, 503, 0xd8c9b2, 0.181)
        if (id === 13) {
          rect(x + 9, 12, 107, 439, 0xe9e4dc)
          if (i === 2) door(x + 7, 111, 109, 0xc3beb2, 4, true)
        } else if (id === 11 && i === 0) door(18, 127, 111, 0x315862, 3)
        else window(x + 22, 137, 78, 139, 3, true, 0xd9cbab)
      }
      rise(0, 0, 512, 23, 0xc8bda2, 0.421)
    }
    return
  }
  if (!id) {
    wash(0, 0, 512, 512, '#e2d8cb', '#d8cdaf')
    rise(0, 18, 512, 17, 0xd4c9b5, 0.138)
    rise(0, 94, 512, 8, 0xe7dcc7, 0.071)
    c.beginPath()
    for (let i = 0; i <= 32; i++) c.lineTo(16 * i, 316 + 27 * Math.cos(i * 0.37))
    c.lineTo(512, 512)
    c.lineTo(0, 512)
    c.fillStyle = '#8eb48b'
    c.fill()
    door(0, 119, 96, 0x53675d, 4)
    window(225, 201, 90, 167, 3, true, 0x9d876e)
    door(404, 152, 44, 0x824432)
    for (const [x, col, word] of [
      [136, '#418c9e', 'recarga'],
      [193, '#ae8832', 'FideVIVA'],
      [359, '#168473', 'internet'],
    ]) {
      c.fillStyle = '#5a5948'
      c.beginPath()
      c.ellipse(x + 2, 179, 31, 97, 0, 0, 6.29)
      c.fill()
      c.fillStyle = col
      c.beginPath()
      c.ellipse(x, 174, 31, 97, 0, 0, 6.29)
      c.fill()
      const glow = c.createRadialGradient(x - 13, 144, 0, x - 8, 152, 31)
      glow.addColorStop(0, '#fdf3cd80')
      glow.addColorStop(1, '#faefbf00')
      c.save()
      c.translate(x, 116)
      c.scale(1, 2.7)
      c.translate(-x, -130)
      c.fillStyle = glow
      c.fillRect(x - 28, 123, 54, 59)
      c.restore()
      c.save()
      c.translate(x, 196)
      c.scale(1, 2.8)
      c.rotate(0.15)
      text(word, 0, -9, 53, 12, 0xeeeedd)
      c.restore()
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 65; i++) {
          const y = 332 + 17 * Math.sin(i * 0.164)
          line(
            x - 34 + i,
            y + j * 4,
            x - 33 + i,
            332 + 17 * Math.sin((i + 1) * 0.164) + j * 4,
            j ? 0xdcd6c2 : 0x5f6f6d,
            8,
          )
        }
    }
    for (let i = 0; i < 1300; i++)
      rect(rand() * 512, 510 - rand() ** 3 * 118, rand() * 4, rand() * 14, '#5a3c2852')
    for (let i = 0; i < 17; i++) {
      let x = rand() * 505,
        y = rand() * 420
      for (let j = 0; j < 9; j++) {
        const a = x + 14 * rand() - 7,
          b = y + rand() * 12
        line(x, y, a, b, '#5f554b69', 0.92)
        x = a
        y = b
      }
    }
    rect(404, 151, 44, 44, 0x372f23)
    for (const a of [411, 434]) rect(a, 151, 8, 44, 0xb6a48d)
    for (const x of [407, 426])
      for (const y of [211, 285, 419]) {
        rect(x, y, 17, 62, 0x552e26)
        rect(x + 1, y + 4, 14, 54, 0x743a30)
      }
    for (const x of [100, 217]) rise(x, 31, 3, 476, 0xcfbfaa, 0.103)
    script(453, 238, 40, 5)
    return
  }
  rect(0, 0, 512, 512, 0xb18471)
  masonry(0, 0, 512, 512, 14, 5)
  for (const y of [0, 95, 199, 303]) {
    wash(0, y, 512, 73, '#322d29', '#806c57')
    for (let x = 14; x < 512; x += 49) rect(x, y, 2, 71, 0x241f1e)
    if (id === 1 && y < 240)
      for (let x = 0; x < 512; x += 51) rect(x, y, 49, 70, x % 2 ? '#8f6d4741' : '#9976531f')
    rise(0, y + 67, 512, 29, y === 0 ? 0xc1826c : concrete, 0.146)
  }
  rect(0, 399, 512, 113, 0x726e61)
  const x = id === 1 ? 43 : 252
  rect(x - 4, 423, 147, 89, 0x42392e)
  for (let k = 0; k < 21; k++) {
    rect(x, 425 + k * 4.1, 140, 4.1, 0x938e81)
    rect(x, 425 + k * 4.1, 140, 1.7, 0xd5cdbd)
  }
  for (let k = 0; k < 23; k++) rect(x + k * 6, 414, 3.6, 9, 0xb4ada1)
  const d = id === 1 ? 249 : 52
  rect(d, 407, 117, 30, 0x221f1c)
  for (let i = 0; i < 4; i++) rect(d + 6 + 33 * i, 407, 5, 31, 0x413d33)
  script(d + 44, 477, 20, 8)
  const k = id === 1 ? 412 : 438
  rect(k, 422, 52, 90, 0x6a6861)
  for (let i = 0; i < 13; i++) rect(k + 4 * i, 422, 1.2, 90, 0x928679)
  script(k + 4, 479, 17, 5)
}
export function chacoDetail(id, { w, profile, box, quad }) {
  const W = w.width,
    S = W / 2,
    h = profile.h
  if (id >= 3 && id <= 10) return railRelief(id, { box, w, profile })
  if (id >= 11) {
    box(0, h, -2.346, W, 0.141, 5.572, id === 14 ? 0xa78b78 : 0xaca694)
    if (id === 14) {
      for (let i = -2; i <= 2; i++) box(i * 2.39, h + 0.288, 0, 0.035, 0.766, 0.045, 0x453d35)
      for (let i = 0; i < 3; i++) box(0, h + 0.201 + i * 0.157, 0, W, 0.023, 0.019, 0x5c4a3b)
    }
    if (id === 11 || id === 12) {
      for (let j = id === 11 ? 1 : 0; j < 4; j++) {
        const x = S - ((70 + j * 127) * W) / 512
        for (let k = -4; k <= 4; k++) box(x + k * 0.197, 2.291, 0.097, 0.022, 1.041, 0.022, trim)
        for (const y of [2.024, 2.55]) box(x, y, 0.094, 1.868, 0.027, 0.031, trim)
      }
    }
    if (id === 16) {
      for (let k = -2; k <= 2; k++) {
        box(k * 2.321, h + 0.463, -3.355, 2.467, 0.158, 6.331, 0x928574, 0, 0, 0.161)
        box(k * 2.321, h + 0.232, -0.311, 2.391, 0.493, 0.142, 0xa37252)
      }
    }
    return
  }
  if (!id) {
    box(0, h, -2, W, 0.123, 4.23, 0x9c8f7d)
    for (let i = 0; i < 7; i++) box(S - 0.125 - i * 0.38, 1.46, 0.1, 0.058, 2.65, 0.099, 0x494c3d)
    return
  }
  const corner = id === 1 ? -1 : 1
  const seed = random(4562)
  for (let j = 0; j < 4; j++) {
    const floor = 3.25 + 3.09 * j
    box(0, floor, 0.424, W + 0.06, 0.252, 1.05, lintel)
    box(0, floor + 0.185, 0.862, W + 0.05, 0.17, 0.15, 0x898276)
    const ledge = j === 0 ? 1.24 : 1.05
    box(-corner * 1.23, floor + 0.52, 0.84, W - 2.46, ledge, 0.208, j === 3 ? 0xbd846e : concrete)
    for (const a of [S - 0.116, 1.11, -S + 0.15, -S + 2.5])
      box(a * -corner, floor + 1.545, 0.43, 0.226, 3.09, 0.73, lintel)
    if (j > 0) {
      for (let x = -S + 0.14; x < S; x += 0.986)
        box(x, floor + 1.81, 0.819, 0.048, 2.46, 0.058, 0x2b2726)
      for (const y of [1.02, 2.96]) box(0, floor + y, 0.843, W, 0.05, 0.059, trim)
    }
    box(corner * (S - 1.23), floor + 0.484, 0.847, 2.46, 0.73, 0.095, j === 0 ? concrete : 0xab6352)
    for (let k = 0; k < 4; k++)
      box(corner * (S - 1.23), floor + 0.9 + 0.681 * k, 0.87, 2.55, 0.039, 0.052, trim)
    for (let k = 0; k < 10; k++)
      box(-S + 0.52 + (k * (W - 1)) / 9, floor - 0.176, 0.414, 0.115, 0.115, 1, 0x968a78)
  }
  for (const x of [S - 0.12, 0.021, -S + 0.13]) box(x, 1.684, 0.108, 0.26, 3.282, 0.24, 0x928b7d)
  box(0, h, -3, W, 0.25, 7.99, lintel)
  if (id === 2) return
  // The north wall is much deeper than the shop lots. Its occupied spans
  // alternate with a recessed stairwell and continuous exposed floor edges.
  const sx = S + 0.087
  const face = (d, y, width, height, col, depth = 0) =>
    quad(
      [sx + depth, y, -d],
      [sx + depth, y, -d - width],
      [sx + depth, y + height, -d - width],
      [sx + depth, y + height, -d],
      col,
    )
  box(0, h * 0.5, -7.18, W - 0.06, h, 14.3, 0xb48c76)
  const brick = (d, y, width, height) => {
    face(d, y, width, height, 0xe3c1ae, 0.011)
    const colors = [0xd8a699, 0xddae9c, 0xd39c91, 0xd6a89b, 0xd9b3a4, 0xd3a396, 0xce9889]
    for (let row = 0; row < height / 0.185; row++) {
      for (let col = -1; col < width / 0.407; col++) {
        const at = (col + 0.5 * (row % 2)) * 0.407
        const a = Math.max(at, 0),
          b = Math.min(width, at + 0.39)
        if (b > a)
          face(
            d + a,
            y + row * 0.185,
            b - a,
            Math.min(0.17, height - row * 0.185),
            colors[Math.floor(seed() * colors.length)],
            0.024,
          )
      }
    }
  }
  for (const d of [-0.26, 2.05, 6.42, 9.72, 13.37, 14.62]) box(sx, h * 0.5, -d, 0.14, h, 0.198, lintel)
  for (let j = 0; j < 5; j++) {
    const y = 0.14 + 3.05 * j
    box(sx, y, -6.93, 0.172, 0.206, 15.64, lintel)
    for (const [a, b] of [
      [-0.15, 1.95],
      [2.16, 6.29],
      [9.84, 13.24],
      [13.49, 14.54],
    ]) {
      brick(a, y + 0.11, b - a, 1.88)
      brick(a, y + 2.31, b - a, 0.622)
      face(a, y + 1.99, b - a, 0.321, j > 1 ? 0x474949 : 0x94755f, 0.013)
      box(sx + 0.05, y + 1.981, -(a + b) * 0.5, 0.128, 0.073, b - a, 0xada99e)
    }
    const d = 8.076
    face(6.53, y + 0.115, 3.08, 2.82, 0x514b48, 0.028)
    box(sx + 0.036, y + 0.227, -d, 0.185, 0.25, 3.15, 0xdad3bf)
    for (let k = 0; k < 7; k++) {
      box(sx + 0.032, y + 0.425 + k * 0.154, -6.784 - k * 0.352, 0.05, 0.132, 0.362, 0x776b60)
    }
    box(sx + 0.064, y + 1.592, -d, 0.14, 0.101, 3.06, lintel)
    box(sx + 0.035, y + 0.451, 0.435, 0.2, 0.823, 1.05, j > 0 ? 0xad715c : concrete)
  }
  box(0, h, -6.85, W + 0.31, 0.258, 15.82, lintel)
  brick(-0.78, h + 0.118, 7.29, 0.87)
  brick(9.41, h + 0.118, 5.2, 2.162)
  box(S - 2.52, h + 1, -11.96, 4.94, 2.09, 5.41, 0xbe816e)
  box(S - 2.51, h + 2.087, -11.96, 5.16, 0.115, 5.52, lintel)
  face(9.8, h + 1.12, 0.61, 0.485, 0x302521, 0.042)
  box(S - 1.312, h + 0.74, -7.77, 0.136, 1.479, 3.73, 0xb68868)
  box(S - 1.3, h + 1.37, -6.744, 0.941, 1.28, 0.996, 0x486868)
  for (const y of [1.086, 1.351, 1.76, 2.01]) box(S - 1.3, h + y, -6.744, 1.002, 0.073, 1.07, 0x35575c)
  for (const d of [1.9, 6.452, 9.005, 13.23]) {
    for (let k = 0; k < 3; k++) box(S - 0.092 * k, h + 0.644, -d, 0.027, 1.31, 0.021, trim)
  }
}
