// The stairs are on the pavements of the side street, not along the
// parade. Local +x points east; z follows 6 de Agosto towards the south.
import { sample, random } from './path'
import { leonStreet } from './leonCalle'
const stone = 0xc4b7a3,
  rim = 0xd4c9b6,
  shadow = 0x958877,
  red = 0xae353b,
  black = 0x272a2c
const signs = [-1, 1]
const height = 6.98
const { sin, cos, PI } = Math

function rail({ beam }, from, to, n) {
  const p = (t, h) => [
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t + h,
    from[2] + (to[2] - from[2]) * t,
  ]
  for (const h of [0.14, 0.397, 0.672, 0.924, 1.136])
    beam(red, p(0, h), p(1, h), h > 1 ? 0.043 : 0.022, 6)
  for (let i = 0; i < n; i++) beam(red, p(i / n, 0), p(i / n, 1.133), 0.032, 6)
}

function lights({ box, beam }, x, y, z, east, sign, count) {
  const panel = (color, a, h, d, w, H, b) => {
    if (east) box(color, x + sign * d, y + h, z + a, b, H, w)
    else box(color, x + a, y + h, z + sign * d, w, H, b)
  }
  const glow = east ? 0xff3a39 : 0x45ef9a
  panel(black, 0.47, 0, 0, 1.22, 0.471, 0.272)
  for (let i = 0; i < 3; i++) {
    const a = 0.107 + i * 0.359
    const c = i === 0 ? (east ? glow : 0x562621) : i === 1 ? 0x645329 : east ? 0x284640 : glow
    const p = (d) => (east ? [x + d * sign, y, z + a] : [x + a, y, z + d * sign])
    beam(0x1a1a17, p(0.118), p(0.166), 0.153, 14)
    beam(c, p(0.166), p(0.174), 0.123, 14)
    panel(black, a, 0.163, 0.209, 0.311, 0.038, 0.221)
  }
  if (!count) return
  panel(black, -0.639, 0, 0.025, 1.009, 0.698, 0.193)
  const digit = (a, segments) => {
    for (let k = 0; k < 3; k++)
      panel(segments.includes(k) ? glow : 0x453933, a, 0.282 * (1 - k), 0.13, 0.289, 0.036, 0.022)
    for (let k = 3; k < 7; k++)
      panel(
        segments.includes(k) ? glow : 0x453933,
        a + (k % 2 ? 0.159 : -0.159),
        k < 5 ? 0.141 : -0.141,
        0.13,
        0.035,
        0.238,
        0.022,
      )
  }
  digit(-0.858, east ? [0, 1, 2, 3, 6] : [0, 2, 3, 4, 5, 6])
  digit(-0.423, east ? [0, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5, 6])
}

function stairs(g, block, side, z, hand) {
  const { box, beam } = g
  // Two flights of equal rise with a short rest landing, 1.58 m usable width.
  const n = 19,
    step = height / (2 * n),
    tread = 0.272
  for (let j = 0; j < 2; j++) {
    const x0 = 13.511 + j * (tread * n + 1.617)
    const y0 = height * (1 - j / 2)
    for (let k = 0; k < n; k++) {
      const x = x0 + tread * (k + 0.5),
        y = y0 - (k + 1) * step
      box(stone, x * side, y - 0.104, z, tread + 0.006, 0.207, 1.721)
      box(rim, (x + 0.106) * side, y + 0.007, z, 0.062, 0.016, 1.701)
      if (y < 1.92) block(side * x, z, 0.833)
    }
    const finish = x0 + n * tread
    box(
      shadow,
      side * (x0 + finish) * 0.5,
      y0 - height * 0.25 - 0.209,
      z,
      Math.hypot(n * tread, height * 0.5),
      0.212,
      1.717,
      0,
      0,
      -side * Math.atan2(height * 0.5, n * tread),
    )
    for (const s of signs) {
      const v = z + s * 0.802
      rail(g, [x0 * side, y0, v], [finish * side, y0 - height * 0.5, v], 10)
      if (!j)
        rail(
          g,
          [finish * side, y0 - height * 0.5, v],
          [(finish + 1.618) * side, y0 - height * 0.5, v],
          2,
        )
    }
    if (!j) {
      const a = side * (finish + 0.808)
      box(stone, a, height * 0.5 - 0.151, z, 1.634, 0.309, 1.721)
      box(shadow, a, height * 0.25 - 0.131, z, 0.379, height * 0.5 - 0.221, 0.481)
      block(a, z, 0.24)
    }
  }
  // Inside wall of the landing turns back around the pier.
  const v = z + 0.805 * hand
  rail(g, [10.59 * side, height, v], [13.51 * side, height, v], 3)
  rail(g, [12.68 * side, height, z - 0.805 * hand], [13.51 * side, height, z - 0.805 * hand], 1)
}

function bridge(g, block) {
  const { box, beam, round, orb } = g
  const r = random(5437)
  box(stone, 0, height - 0.186, 0, 21.84, 0.376, 3.64)
  for (const s of signs) {
    box(shadow, 0, height - 0.516, 1.352 * s, 21.842, 0.328, 0.311)
    box(rim, 0, height - 0.298, 1.686 * s, 21.842, 0.499, 0.313)
    rail(g, [-8.018, height, 1.751 * s], [8.018, height, 1.751 * s], 21)
    lights(g, 3.16 * s, height - 0.391, 1.921 * s, false, s, true)
    for (let i = -2; i <= 2; i++) {
      const x = i * 3.723
      box(0xaaa59a, x, height - 0.415, 0, 0.594, 0.113, 0.361)
      box(0xe9e6da, x, height - 0.476, 0, 0.516, 0.028, 0.294)
      if (s === 1) {
        round(0x7b7470, x, height + 1.647, 1.698, 0.046, 3.298, 0.039, 8)
        round(0x596063, x, height + 3.32, 1.698, 0.305, 0.129, 0.23, 10)
        orb(0xece5d9, x, height + 3.38, 1.698, 0.384, 0.144, 0.384)
      }
    }
  }
  for (const side of signs) {
    // Al oeste las dos escaleras bajan por las aceras de Montesinos, a cada lado
    // de su calzada de nueve metros.
    const x = 10.677 * side,
      center = side > 0 ? -0.955 : 0.5
    const radius = side > 0 ? 4.153 : 5.7
    const width = radius * 2
    box(stone, side * 11.775, height - 0.181, center, 3.498, 0.369, width + 1.715)
    box(stone, side * 10.796, 5.134, center, 0.942, 1.242, width)
    box(shadow, side * 10.243, 5.713, center, 0.224, 0.15, width + 0.288)
    box(rim, side * 10.791, 4.524, center, 0.967, 0.127, width)
    lights(g, 9.999 * side, 5.039, center, true, -side, side > 0)
    rail(
      g,
      [13.448 * side, height, center - radius + 0.811],
      [13.448 * side, height, center + radius - 0.811],
      8,
    )
    for (const hand of signs) {
      const z = center + hand * radius
      box(stone, x, height / 2, z, 1.231, height, 0.777)
      box(rim, x, height - 0.649, z, 1.366, 1.173, 0.928)
      box(shadow, x, 0.187, z, 1.316, 0.376, 0.891)
      for (let j = -1; j <= 1; j++) block(x + j * 0.41, z, 0.399)
      for (let i = 0; i < 13; i++) {
        const y = 0.76 + r() * 2.467,
          v = z + r() * 0.503 - 0.25
        box(i % 3 ? 0x8c699c : 0xc1a895, x - 0.626 * side, y, v, 0.027, 0.212, 0.149)
        for (let k = 0; k < 3; k++)
          box(
            k === 1 ? 0xb79bc9 : 0xefe3cb,
            x - 0.641 * side,
            y + 0.061 - 0.042 * k,
            v,
            0.007,
            0.019,
            0.127,
          )
      }
      for (const a of [9.612, 10.618, 11.602]) {
        round(black, a * side, 0.397, z - hand * 0.623, 0.054, 0.794)
        for (const h of [0.254, 0.598]) round(0xdab440, a * side, h, z - hand * 0.623, 0.056, 0.135)
        block(a * side, z - hand * 0.623, 0.067)
      }
      // A flared landing joining the narrow central span.
      const arc = (t) => [
        side * (8.018 + 2.572 * sin(t * PI * 0.5)),
        height,
        hand * 1.751 + (z + hand * 0.805 - hand * 1.751) * (1 - cos(t * PI * 0.5)),
      ]
      for (let i = 0; i < 11; i++) {
        const p = arc(i / 11),
          q = arc((i + 1) / 11)
        rail(g, p, q, 1)
        const a = (p[0] + q[0]) * 0.5,
          d = (p[2] + q[2]) * 0.5
        box(
          stone,
          a,
          height - 0.193,
          d,
          0.327,
          0.379,
          0.092,
          0,
          -Math.atan2(q[2] - p[2], q[0] - p[0]),
        )
        box(
          stone,
          (a + side * 10.656) * 0.5,
          height - 0.211,
          d,
          Math.abs(10.656 * side - a) + 0.252,
          0.387,
          Math.abs(q[2] - p[2]) + 0.073,
        )
      }
      stairs(g, block, side, z, hand)
    }
  }
}

export function leonBridge(place) {
  leonStreet(place)
  place(sample(901), bridge, 223).name = 'Av. 6 de Agosto · pasarela peatonal de hormigón'
}
