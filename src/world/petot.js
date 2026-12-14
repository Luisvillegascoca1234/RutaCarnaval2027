import { retorno, remate } from './petotCorner'
import { mierStores } from './mierCalle'
import { stencil } from './bolivar'

// Side elevations along Petot, matched by the centre of each street lot.
// The overlapping survey photos show an incomplete floor on the north end.
const right = [
  [2692, 'ochre', 13.2, 0xe6cc97, 2],
  [2705, 'pair', 4.74, 0xd1c9b8, 4],
  [2717, 'roughcast', 4.35, 0xb0977b, 4],
  [2730, 'frame', 12.55, 0xb56949, 3],
  [2743, 'turquoise', 18.72, 0xbbc3c0, 2],
  [2756, 'turquoise', 18.72, 0xbbc3c0, 2],
  [2768, 'balcony', 6.84, 0xb25337, 0],
  [2774, 'return', 6.84, 0xb25337, 0],
  [2978, 'sage', 4.6, 0xe0d8b9, 9],
  [2984, 'slope', 4.81, 0xc7cfc0, 4],
]
const left = [
  [2691, 'pair', 3.57, 0xd1c29a, 1],
  [2704, 'redPair', 3.57, 0xb8bea1, 3],
  [2716, 'olive', 3.44, 0x798760, 4],
  [2729, 'terrace', 6.3, 0xe4b993, 0],
  [2747, 'viva', 4.08, 0xb9ccac, 0],
  [2791, 'cementHouse', 4.05, 0xe3dfd5, 4],
  [2802, 'yard', 3.75, 0xe4dfce, 4],
  [2813, 'elFaro', 3.55, 0xdaca9a, 4],
  [2824, 'billboard', 3.41, 0xb87356, 4],
  [2835, 'billboard', 3.41, 0x94563d, 4],
]
export function westLot(w) {
  const extra = retorno(w)
  if (extra) return extra
  if (Math.abs(w.m - 2684.61) < 0.15 && w.side > 0 && w.dist > 10 && w.dist < 13)
    return { study: 'gallery', h: 6.329, color: 0xe4e1d8, tile: 0, roof: 'flat', plainRoof: true }
  if (w.m > 2679 && w.m < 2686 && w.dist > 10 && w.dist < 13 && w.side > 0 && Math.abs(w.v) > 0.91)
    return { study: 'petotSouth', h: 7.13, color: 0xe9e8e3, tile: 0, roof: 'flat', plainRoof: true }
  if (w.m < 2688 || w.dist > 13 || w.width < 7) return
  const record = (w.side === 1 ? left : right).find(([meter]) => Math.abs(meter - w.m) < 2.2)
  if (!record) return
  const [, study, h, color, tile] = record
  return { study, h, color, tile, roof: 'flat', plainRoof: true }
}
export function westRelief(w, p, box, q, pollard) {
  const L = w.width,
    H = p.h,
    kind = p.study
  const cream = 0xe9deca,
    iron = 0x403637,
    rust = 0x8a4328,
    sand = 0xc0aa8e
  // Fractions are measured from the left margin in the reference image.
  const X = (u) => L * (0.5 - u)
  if (kind === 'return') {
    const mirror = ([x, y, z]) => [-x, y, z]
    return westRelief(
      w,
      { ...p, study: 'balcony' },
      (x, ...rest) => box(-x, ...rest),
      (a, b, c, d, color) => q(mirror(d), mirror(c), mirror(b), mirror(a), color),
      pollard,
    )
  }
  if (kind === 'pair' || kind === 'redPair') {
    // A change in ridge height occurs inside these two cadastral lots.
    const split = w.side > 0 ? 0.716 : 0.417
    const top = w.side > 0 ? 9.886 : 12.45
    const color = w.side > 0 ? 0xe9bba5 : 0xb7755e
    const segment = (a, b, study, h, c) => {
      const offset = X((a + b) / 2)
      const at = ([x, y, z]) => [x + offset, y, z]
      westRelief(
        { ...w, width: L * (b - a) },
        { ...p, study, h, color: c },
        (x, ...args) => box(x + offset, ...args),
        (a, b, c, d, col) => q(at(a), at(b), at(c), at(d), col),
        pollard,
      )
    }
    if (kind === 'redPair') {
      const a = 0.224
      box(X(0.5 + a / 2), (9.83 + H) / 2, -3.347, L * (1 - a), 9.83 - H, 6.69, 0xdac6af)
      segment(0, a, 'lowEnd', H, p.color)
      segment(a, 1, 'red', 9.83, 0xdac6af)
      return
    }
    if (w.side > 0) {
      // The upper floor stops short of the projecting glass gallery.
      const x = X(split * 0.619)
      box(x, (top + H) * 0.5, -3.347, L * split * 0.765, top - H, 6.69, color)
      box(X(split * 0.118), (H + 6.19) * 0.5, -3.347, L * split * 0.237, 6.19 - H, 6.69, 0xdfdcd2)
    } else box(X(split / 2), (top + H) / 2, -3.347, L * split, top - H, 6.69, color)
    segment(0, split, w.side > 0 ? 'rose' : 'ribbon', top, color)
    segment(split, 1, w.side > 0 ? 'low' : 'plaster', H, p.color)
    return
  }
  const band = (u, v, y, h, c, d = 0.085, depth = 0.12) =>
    box(X((u + v) / 2), y + h / 2, d, L * (v - u), h, depth, c)
  const face = (u, v, y, h, c, d = 0.082) =>
    q([X(u), y, d], [X(v), y, d], [X(v), y + h, d], [X(u), y + h, d], c)
  const jamb = (u, y, h, c, d = 0.131, width = 0.086) => box(X(u), y + h / 2, d, width, h, 0.108, c)
  // Masonry is laid in alternating courses with clipped half blocks at the edges.
  function stone(u, v, y, h, size = 0.29, brick = false, d = 0.093) {
    const palette = brick
      ? [0xa65035, 0xb56348, 0xae5d43, 0xbc7459, 0xa85642]
      : [0x827060, 0x877563, 0x796f64, 0x978475, 0x907761]
    const n = Math.ceil(((v - u) * L) / (size * 1.98)),
      pitch = (v - u) / n
    const rows = Math.max(1, Math.round(h / size))
    for (let k = 0; k < rows; k++)
      for (let j = 0; j <= n; j++) {
        const x = u + (j - (k % 2) * 0.5) * pitch
        if (x >= v - 0.0001) break
        face(
          Math.max(u, x),
          Math.min(v, x + pitch) - 0.0017,
          y + (h * k) / rows,
          h / rows - 0.018,
          palette[(j * 17 + k * 7 + k * j) % 5],
          d,
        )
      }
  }
  function pane(u, v, y, h, n = 3, bars = false, c = iron, d = 0.14) {
    const t = (v - u) / n
    band(u - 0.006, v + 0.006, y - 0.055, h + 0.11, c, d - 0.048, 0.114)
    const colors = [0x434851, 0x646265, 0x5e5c5d, 0x3e434a, 0x565a5c, 0x545159]
    for (let j = 0; j < n; j++) {
      const a = u + j * t,
        b = a + t
      const shade = (j + Math.floor(y * 7 + u * 123)) % colors.length
      face(a, b, y, h, colors[shade], d + 0.017)
      face(a, a + t * 0.066, y, h, 0x848184, d + 0.023)
      face(b - t * 0.22, b, y, h, 0x35373b, d + 0.026)
      if (shade % 3) {
        for (let k = 0; k < 4; k++)
          face(
            a + t * (0.188 + 0.132 * k),
            a + t * (0.247 + 0.132 * k),
            y,
            h * 0.97,
            shade === 1 ? 0x79706c : 0x5e6263,
            d + 0.031,
          )
      }
      jamb(a, y, h, c, d + 0.058, 0.045)
    }
    jamb(v, y, h, c, d + 0.058, 0.047)
    band(u - 0.012, v + 0.012, y - 0.109, 0.12, c === iron ? sand : c, d, 0.31)
    band(u, v, y + h * 0.77, 0.039, c, d + 0.06, 0.075)
    if (bars) {
      const count = Math.ceil(((v - u) * L) / 0.168)
      for (let k = 0; k <= count; k++)
        jamb(u + ((v - u) * k) / count, y - 0.038, h + 0.125, c, d + 0.164, 0.027)
      for (const t of [0.13, 0.61, 0.89])
        band(u - 0.006, v + 0.006, y + t * h, 0.046, c, d + 0.191, 0.056)
    }
  }
  function door(u, v, h = 2.65, c = 0x675248, d = 0.152) {
    const n = Math.max(2, Math.round((L * (v - u)) / 0.44))
    band(u - 0.009, v + 0.009, 0.12, h, 0x373432, d - 0.056, 0.113)
    for (let k = 0; k < n; k++) {
      const a = u + ((v - u) * k) / n,
        b = a + (v - u) / n
      face(a + 0.0009, b - 0.0009, 0.176, h - 0.35, c, d + 0.019)
      for (let i = 0; i < 4; i++) {
        const y = 0.221 + (i * (h - 0.39)) / 4
        face(a + 0.004, b - 0.004, y, (h - 0.51) / 4, 0x403936, d + 0.025)
        face(a + 0.006, b - 0.006, y + 0.037, (h - 0.78) / 4, c, d + 0.033)
      }
      jamb(a, h - 0.215, 0.304, c, d + 0.066, 0.041)
    }
    for (const a of [u, v]) jamb(a, 0.118, h, c, d + 0.048)
    band(u - 0.018, v + 0.018, h + 0.13, 0.108, cream, d + 0.045, 0.429)
    box(X(u + 0.52 * (v - u)), 1.08, d + 0.073, 0.149, 0.062, 0.115, 0xcab785)
  }
  function rail(u, v, y, depth = 1) {
    band(u, v, y - 0.201, 0.203, cream, depth * 0.5, depth + 0.078)
    for (const r of [0.12, 0.83, 0.965]) band(u, v, y + r, 0.047, iron, depth, 0.05)
    const n = Math.ceil(((v - u) * L) / 0.19)
    for (let k = 0; k <= n; k++) jamb(u + ((v - u) * k) / n, y, 0.98, iron, depth, 0.029)
    for (const a of [u, v]) box(X(a), y + 0.966, depth / 2, 0.053, 0.062, depth, iron)
  }
  const edge = kind === 'rose' ? 0.223 : 0
  band(edge, 1, 0, H, p.color, 0.016, 0.109)
  band(edge, 1, H - 0.109, 0.133, 0x9a8775, 0.13, 0.344)
  stone(0, 1, 0.139, 0.731, 0.353)
  const weather = (u, v, y, h, c, d = 0.106) => {
    for (let j = 1; j <= 68; j++) {
      const a = X(u + (v - u) * Math.abs(Math.sin(j * 34.77))),
        b = y + h * Math.cos(j * 63.88) ** 2
      const r = 0.013 + (j % 6) * 0.009
      q([a - r, b, d], [a, b + r, d], [a + r * 0.7, b + 0.043, d], [a + r, b - r, d], c)
    }
  }
  if (p.petotReturn || kind === 'gallery' || kind === 'petotSouth')
    return remate(w, p, {
      X,
      box,
      q,
      band,
      face,
      jamb,
      pane,
      stone,
      door,
      weather,
      pollard,
      rail,
      stencil,
    })
  switch (kind) {
    case 'ochre':
      for (let k = 0; k <= 24; k++) face(k / 25, (k + 0.018) / 25, 0.145, 6.104, 0xc7ad81)
      for (let k = 0; k < 11; k++) face(0, 1, 0.712 + k * 0.53, 0.018, 0xc7ad81)
      for (let j = 0; j < 4; j++) {
        const y = 1.014 + j * 3.07
        if (j > 1) {
          band(0, 0.37, y - 0.96, 3.09, 0xc7773e, 0.347, 0.741)
          band(0.37, 0.726, y - 0.96, 3.09, 0xd99051, 0.143, 0.335)
        }
        pane(0.115, 0.284, y, 1.635, 3, !j, j ? 0xd7c7ac : 0x623128, j > 1 ? 0.741 : 0.14)
        if (j) pane(0.433, 0.633, y, 1.635, 3, false, 0xd6c6ac, j > 1 ? 0.331 : 0.14)
        else for (const a of [0.43, 0.55]) pane(a, a + 0.084, y, 1.612, 2, true, 0x66381e)
        if (j >= 2) band(0.74, 1, y - 0.98, 3.11, 0xe6c492, 0.43, 0.894)
        pane(0.788, 0.987, y, 1.618, 4, !j, j ? 0x99816b : 0x633423, j > 1 ? 0.921 : 0.14)
        if (j >= 2) band(0.74, 1, y - 0.22, 0.154, 0xcf854d, 0.919, 0.229)
      }
      box(X(0.74), 0.69, 0.217, 0.713, 1.13, 0.351, 0x86877d)
      box(X(0.74), 0.78, 0.41, 0.595, 0.868, 0.047, 0xa1a198)
      break
    case 'plaster':
      band(0, 1, 3.891, 0.137, 0xb2a997, 0.153, 0.364)
      pane(0.692, 0.847, 1.471, 1.21, 3, false)
      band(0.673, 0.864, 2.914, 0.109, cream, 0.187, 0.429)
      for (const a of [0.148, 0.43]) door(a, a + 0.086, 2.492, 0x606563)
      weather(0, 1, 2.77, 1.04, 0xb7b3a4)
      stone(0, 1, 0.13, 0.426, 0.215)
      pollard(q, box, X(0.888), w.m + 0.581)
      break
    case 'ribbon':
      band(0, 1, 0, 3.41, 0x817775, 0.049, 0.127)
      door(0.175, 0.303, 2.782, 0x777b7a)
      door(0.426, 0.866, 2.791, 0x787974)
      for (let i = 0; i < 3; i++) {
        const y = 3.38 + i * 3.02
        band(0, 1, y - 0.13, 0.243, 0x938d83, 0.334, 0.747)
        band(0, 1, y + 0.113, 2.806, 0x96604f, 0.17, 0.468)
        stone(0, 1, y + 0.113, 1.139, 0.139, true, 0.419)
        pane(0.051, 0.932, y + 1.25, 1.517, 14, false, 0x938577, 0.445)
      }
      break
    case 'roughcast':
      band(0, 1, 2.81, 1.42, 0xd2c8b3, 0.041, 0.081)
      door(0.046, 0.244, 2.148, 0x797775)
      pane(0.471, 0.672, 1.016, 1.418, 4, true, 0x777875)
      weather(0.018, 0.998, 0.878, 1.93, 0xa78d72)
      for (let j = 0; j < 520; j++) {
        const u = 0.988 * Math.sin(j * 107.282) ** 2
        const h = 0.894 + 1.847 * (0.5 + 0.5 * Math.sin(j * 71.673))
        face(
          u,
          u + 0.0017 * (1 + (j % 4)),
          h,
          0.009 + (j % 5) * 0.006,
          j % 3 ? 0x756347 : 0xcdb8a1,
          0.097,
        )
      }
      box(X(0.308), 0.444, 0.208, 0.46, 0.883, 0.447, 0xa4998d)
      box(X(0.308), 0.469, 0.448, 0.338, 0.537, 0.079, 0x7b756a)
      break
    case 'frame':
      band(0, 1, 0.11, H - 0.1, 0x47382f, 0.042, 0.081)
      for (let i = 0; i < 4; i++) {
        const y = 3.114 * i
        band(0, 1, y + 2.884, 0.273, 0x928676, 0.413, 0.858)
        for (let k = 0; k < 4; k++) {
          const u = k * 0.25
          face(u, u + 0.25, y + 0.07, 2.814, 0x423836, 0.093)
          face(u + 0.012, u + 0.238, y + 0.22, 1.51, 0x242324, 0.102)
          for (let j = 0; j < 4; j++) {
            const a = u + 0.011 + 0.059 * j
            face(a, a + 0.056, y + 1.771, 0.917, 0x6c6151, 0.119)
            face(a + 0.004, a + 0.054, y + 1.807, 0.873, 0x92836d, 0.131)
          }
          for (const a of [u + 0.009, u + 0.232]) jamb(a, y + 0.12, 2.71, 0x807664, 0.262, 0.119)
          for (let j = 0; j < 5; j++) {
            const a = u + 0.05 * j
            q(
              [X(a), y + 2.657, 0.102],
              [X(a + 0.038), y + 2.657, 0.102],
              [X(a + 0.045), y + 2.878, 0.779],
              [X(a + 0.012), y + 2.878, 0.779],
              0x877d6d,
            )
          }
          if (i > 1 && k !== 3) {
            stone(u, u + 0.25, y + 0.157, 0.57, 0.168, true, 0.621)
            stone(u, u + 0.062, y + 0.727, 2.14, 0.178, true, 0.621)
          }
        }
        for (const a of [0.014, 0.248, 0.5, 0.75, 0.986])
          box(X(a), y + 1.481, 0.242, 0.317, 2.97, 0.638, 0x908475)
      }
      band(0, 1, 0.13, 2.19, 0xc9b692, 0.354, 0.74)
      door(0.03, 0.131, 2.132, 0x334e3e, 0.754)
      band(0.176, 0.431, 0.15, 2.385, 0x854034, 0.771, 0.122)
      for (let i = 0; i < 27; i++) jamb(0.177 + 0.0096 * i, 0.175, 2.361, 0x9c5245, 0.817, 0.023)
      pane(0.52, 0.642, 1.148, 0.788, 2, false, 0x473f39, 0.762)
      pane(0.777, 0.895, 1.148, 0.788, 2, true, 0x473f39, 0.762)
      for (let k = 0; k < 12; k++)
        box(X(0.046 + k * 0.081), 2.65, 0.65, 0.071, 0.874, 0.062, 0xb29c72)
      // Lona verde suspendida entre las dos columnas. Su borde libre
      // cae por el peso propio y la esquina sur se sujeta al puntal.
      band(0.027, 0.416, 3.074, 0.109, 0x605339, 0.799, 0.184)
      for (let j = 0; j < 16; j++) {
        const p = (k, v) => [
          X(0.006 + k * 0.0151),
          4.837 -
            0.733 * Math.sin((k * Math.PI) / 16) -
            v * 0.224 +
            v * 0.042 * Math.sin(k * 1.426),
          0.475 + v * 0.842,
        ]
        q(p(j, 0), p(j + 1, 0), p(j + 1, 1), p(j, 1), j % 2 ? 0x86a298 : 0x9eafa8)
        q(p(j, 1), p(j + 1, 1), p(j + 1, 0.979), p(j, 0.979), 0xb7beb4)
      }
      band(0.017, 0.151, 2.316, 0.115, cream, 0.651, 1.111)
      stencil(q, '1537', 0.331, 0.101, (x, y) => [X(0.053) - x, 2.071 + y, 0.861], cream)
      // Interlocking lengths of formwork left above the red construction gate.
      for (let k = 0; k < 23; k++) {
        const a = X(0.272 + 0.099 * Math.sin(k * 67.2)),
          b = 3.124 + 0.043 * Math.floor(k / 2)
        q(
          [a - 0.91, b, 0.832],
          [a - 0.91, b + 0.083, 0.832],
          [a + 1.328, b + 0.078 + 0.036 * Math.sin(k * 9.32), 0.853],
          [a + 1.328, b + 0.036 * Math.sin(k * 9.32), 0.853],
          k % 3 ? 0x8e7859 : 0x60502f,
        )
      }
      for (let k = 0; k < 11; k++) {
        const t = (i) => [
          X(0.693 + i * 0.018),
          2.953 - 0.717 * Math.sin(i * 0.285),
          0.87 + 0.158 * Math.sin(i * 0.329),
        ]
        const c = t(k),
          d = t(k + 1)
        q(
          c,
          d,
          [d[0], d[1] - 0.23, d[2] + 0.033],
          [c[0], c[1] - 0.23, c[2] + 0.033],
          k % 2 ? 0xd5bc82 : 0xd8c48b,
        )
      }
      break
    case 'turquoise':
      band(0, 1, 0.124, 3.13, 0x186071, 0.105, 0.163)
      for (let k = 0; k < 11; k++) face(0, 1, 0.137 + k * 0.29, 0.016, 0x31696d, 0.195)
      for (let k = 0; k < 34; k++) face(k / 34, (k + 0.032) / 34, 0.137, 3.1, 0x31696d, 0.195)
      const south = w.m < 2750
      for (const u of south ? [0.33, 0.742] : [0.159]) {
        pane(u, u + 0.126, 0.368, 2.539, 2, false, 0xa9936e, 0.239)
        for (let k = 0; k < 5; k++)
          band(u, u + 0.126, 2.394 + k * 0.109, 0.091, 0xb9a375, 0.322, 0.113)
        for (let k = 0; k < 3; k++)
          band(
            u - 0.013,
            u + 0.14,
            0.117 + k * 0.108,
            0.115,
            0x998f81,
            0.422 - 0.088 * k,
            0.765 - 0.17 * k,
          )
      }
      for (const u of south ? [0.168, 0.481, 0.889] : [0.018, 0.321, 0.596])
        pane(u, u + 0.104, 1.262, 1.543, 2, true, 0xab9674, 0.232)
      band(0, 1, 3.016, 0.247, 0xd39935, 0.382, 0.859)
      for (const y of [1.825, 2.424]) band(0, 1, y, 0.074, 0xd8ad4c, 0.213, 0.042)
      // Bent zinc closures on either side of the tiled entrance.
      const gap = south ? 0.006 : 0.784,
        span = south ? 0.14 : 0.153
      face(gap, gap + span, 0.164, 2.815, 0x29231e, 0.262)
      for (let k = 0; k < 34; k++) {
        const point = (i, t) => [
          X(gap + span * (0.059 + i * 0.026 + t * 0.055)),
          0.162 + 2.49 * t + 0.041 * Math.sin(i * 0.31),
          0.61 - 0.322 * t + 0.021 * (i % 2),
        ]
        q(
          point(k, 0),
          point(k + 1, 0),
          point(k + 1, 1),
          point(k, 1),
          [0x696053, 0x7d7160, 0x887969][k % 3],
        )
      }
      if (south) {
        band(0.318, 0.653, 3.273, 0.514, 0x90b2cb, 0.985, 0.214)
        stencil(q, 'LIBRERIA', L * 0.175, 0.18, (x, y) => [X(0.467) - x, 3.536 + y, 1.11], cream)
        for (const u of [0.344, 0.579])
          for (let j = 0; j < 8; j++)
            face(
              u + j * 0.006,
              u + j * 0.006 + 0.005,
              3.31,
              0.238 + 0.112 * Math.sin(j * 7),
              j % 2 ? 0xc22d69 : 0x61467c,
              1.114,
            )
        face(0.596, 0.739, 0.659, 1.815, 0x4785a7, 0.345)
        stencil(q, 'LIBRERIA', 1.532, 0.15, (x, y) => [X(0.669) - x, 2.302 + y, 0.367], cream)
        for (let j = 0; j < 14; j++)
          for (let k = 0; k < 3; k++) {
            const u = 0.605 + j * 0.009
            face(
              u,
              u + 0.008,
              0.698 + k * 0.463,
              0.378 + 0.084 * Math.sin(j * 13.2 + k),
              [0x4186b2, 0xf4eed9, 0xdf7131, 0x407889, 0xa73946][(j * 7 + k) % 5],
              0.369,
            )
          }
        face(0.747, 0.861, 0.474, 1.867, 0x2f2924, 0.376)
        for (let k = 0; k < 5; k++) {
          for (let j = 0; j < 4; j++) {
            const u = 0.79 + 0.016 * j
            face(
              u,
              u + 0.015,
              0.861 + k * 0.269,
              0.161 + 0.044 * Math.cos(k + j),
              [0x97724d, 0x5e5952, 0xccb38f][(j + k) % 3],
              0.383,
            )
          }
          face(0.79, 0.86, 0.818 + k * 0.269, 0.044, 0x51433a, 0.388)
        }
        jamb(0.794, 0.476, 1.866, 0xa28458, 0.419, 0.054)
      } else {
        band(0.424, 0.557, 0.16, 2.83, 0xbc9b64, 0.199, 0.137)
        for (let k = 0; k < 22; k++) face(0.424, 0.557, 0.26 + 0.117 * k, 0.03, 0x83623a, 0.281)
        for (let k = 0; k < 8; k++)
          band(0.467, 0.743, 3.261 + k * 1.917, 1.909, k % 2 ? 0x366161 : 0x365259, 1.011, 0.146)
        for (let k = 0; k < 5; k++) jamb(0.467 + 0.069 * k, 3.261, 15.332, 0xd6d0bd, 1.105, 0.061)
        for (let k = 0; k < 20; k++)
          band(0.467, 0.743, 3.261 + 0.768 * k, 0.046, 0xc7c2b3, 1.106, 0.07)
      }
      for (let j = 0; j < 5; j++) {
        const y = 3.271 + 3.066 * j
        const depth = [
          0.191, 0.781, 0.942, 0.761, 0.429, 0.832, 0.931, 0.751, 0.931, 0.931, 0.931, 0.735, 0.942,
          0.935, 0.76, 0.274,
        ]
        const pt = (k, h, d = 0) => [X(k / 15), y + h, depth[k] + d]
        for (let k = 0; k < 15; k++) {
          const panel = (a, b, c, d) =>
            q(pt(k, a, d), pt(k + 1, a, d), pt(k + 1, b, d), pt(k, b, d), c)
          panel(-0.056, 1.02, 0xc5c5bc, 0.032)
          panel(0.891, 0.953, 0xe9decb, 0.059)
          panel(1.02, 2.973, [0x336164, 0x336b6c, 0x457175, 0x346369, 0x40686e][(k + j) % 5], 0)
          panel(2.073, 2.105, 0x719190, 0.026)
          for (let s = 0; s < 5; s++) {
            const edge = (u, h) => {
              const p = pt(k, h, 0.007)
              const b = pt(k + 1, h, 0.007)
              return [p[0] * (1 - u) + b[0] * u, p[1], p[2] * (1 - u) + b[2] * u]
            }
            const u = s * 0.193
            const top = 1.671 + 0.285 * Math.sin(j * 64 + k * 62 + s * 0.31)
            q(
              edge(u, 1.031),
              edge(u + 0.188, 1.031),
              edge(u + 0.188, top),
              edge(u, top),
              s % 3 ? 0x3e6768 : 0x4b7776,
            )
          }
          panel(2.973, 3.021, 0xd1c8b9, 0.016)
          jamb(
            k / 15,
            y + 1.014,
            1.978,
            k === 4 || k === 9 ? 0xddd5c3 : 0x2e5452,
            depth[k],
            k === 4 ? 0.147 : 0.029,
          )
          q(pt(k, 0), pt(k + 1, 0), pt(k + 1, 0, -depth[k + 1]), pt(k, 0, -depth[k]), 0xb0a58b)
        }
      }
      break
    case 'balcony':
      for (const u of [0.052, 0.384, 0.793]) {
        pane(u, u + 0.155, 1.055, 1.461, 3, true)
        pane(u, u + (u === 0.384 ? 0.326 : 0.155), 4.271, 1.731, u === 0.384 ? 7 : 3)
        for (const a of [u - 0.009, u + 0.167])
          for (let j = 0; j < 12; j++) {
            for (const y of [1.083, 4.287])
              if (!(a === u + 0.167 && u === 0.384 && y > 4))
                face(a - 0.008, a + 0.008, y + j * 0.143, 0.032, 0xe5b299, 0.194)
          }
      }
      door(0.639, 0.73, 2.626, 0x633d31)
      rail(0.008, 0.312, 3.467, 1.136)
      band(0.005, 0.312, 3.467, 0.392, 0xeed4b9, 1.131, 0.118)
      stone(0.007, 0.31, 3.467, 0.389, 0.104, true, 1.196)
      band(0, 1, H - 0.244, 0.173, cream, 0.537, 1.191)
      for (const u of [0.052, 0.384, 0.793]) {
        for (let j = 0; j < 3; j++) {
          const x = X(u + (0.155 * (j + 0.5)) / 3),
            dx = (0.155 * L) / 6
          const pts = [
            [x, 1.181],
            [x + dx, 1.703],
            [x, 2.224],
            [x - dx, 1.703],
          ]
          for (let i = 0; i < 4; i++) {
            const [a, b] = pts[i],
              [c, d] = pts[(i + 1) % 4]
            q(
              [a - 0.013, b, 0.361],
              [a + 0.013, b, 0.361],
              [c + 0.013, d, 0.361],
              [c - 0.013, d, 0.361],
              iron,
            )
          }
        }
      }
      for (const a of [0.075, 0.237]) {
        box(X(a), H - 0.369, 0.53, 0.043, 0.274, 0.045, 0x39312a)
        box(X(a), H - 0.527, 0.53, 0.12, 0.168, 0.12, 0xe6d7ac)
        for (const i of [-1, 1]) box(X(a), H - 0.527 + i * 0.094, 0.53, 0.15, 0.029, 0.15, iron)
      }
      if (w.m > 2770) break
      for (let i = 0; i < 9; i++) {
        const p = (t, h, r = 1.14) => [
          X(0.008) + r * Math.sin((t * Math.PI) / 18),
          h,
          r * Math.cos((t * Math.PI) / 18),
        ]
        for (const [y, h, col] of [
          [3.264, 0.201, cream],
          [3.466, 0.397, rust],
          [4.407, 0.036, iron],
          [H - 0.244, 0.173, cream],
        ]) {
          q(p(i, y), p(i + 1, y), p(i + 1, y + h), p(i, y + h), col)
          if (col === cream) q(p(i, y, 0.001), p(i + 1, y, 0.001), p(i + 1, y), p(i, y), cream)
        }
        q(p(i, 3.857), p(i + 0.117, 3.857), p(i + 0.117, 4.41), p(i, 4.41), iron)
      }
      break
    case 'rose':
      band(0, 0.228, 0.12, 6.028, 0xe2dfd1)
      const x0 = X(0.232),
        x1 = X(0.677),
        roof0 = 12.237,
        roof1 = 11.263
      box((x0 + x1) * 0.5, (H + 11.496) * 0.5, -2.017, x0 - x1, 11.496 - H, 4.197, p.color)
      q([x0, H, 0.105], [x1, H, 0.105], [x1, roof1, 0.105], [x0, roof0, 0.105], p.color)
      q([x0, H, 0.103], [x0, roof0, 0.103], [x0, roof0, -4.11], [x0, H, -4.11], 0xc4b1a0)
      q([x0, roof0, 0.117], [x1, roof1, 0.117], [x1, roof1, -4.19], [x0, roof0, -4.19], 0x8b786e)
      q(
        [x0, roof0 - 0.085, 0.143],
        [x1, roof1 - 0.085, 0.143],
        [x1, roof1 + 0.04, 0.143],
        [x0, roof0 + 0.04, 0.143],
        0xb58775,
      )
      pane(0.272, 0.653, 9.867, 1.382, 4, false, 0x734637, 0.142)
      band(0.216, 1, 9.602, 0.132, 0xad755e, 0.163, 0.354)
      band(0.009, 0.218, 3.176, 0.992, 0xe1dfd6, 0.234, 0.512)
      stone(0, 0.207, 0.142, 1.172, 0.245, false, 0.192)
      band(0.036, 0.119, 2.67, 0.304, 0x344c64, 0.277, 0.027)
      stencil(q, 'PETOT', 0.593, 0.151, (x, y) => [X(0.078) - x, 2.806 + y, 0.297], cream)
      // Neighbouring low house and the glazed lookout beside the corner.
      band(0.03, 0.228, 3.811, 2.157, 0xb4aca0, 0.282, 0.61)
      pane(0.042, 0.217, 3.921, 1.865, 5, false, 0x685c52, 0.617)
      band(0.02, 0.229, 5.911, 0.153, rust, 0.424, 0.932)
      band(0.223, 0.992, 0.11, 3.114, 0xecdecd)
      door(0.369, 0.486, 2.545, 0x935d31)
      pane(0.327, 0.539, 2.614, 0.355, 4)
      door(0.621, 0.936, 3.007, 0x722f24)
      for (let j = 0; j < 37; j++) jamb(0.246 + 0.02 * j, 0.13, 2.298, iron, 0.647, 0.022)
      for (const y of [0.23, 1.54, 2.221]) band(0.244, 0.969, y, 0.036, iron, 0.647, 0.044)
      for (let k = 0; k < 2; k++)
        for (const a of [0.275, 0.672])
          pane(a, a + 0.254, 4.317 + k * 2.855, 1.414, 4, false, 0x684230)
      band(0.219, 1, 3.231, 0.205, p.color, 0.18, 0.416)
      band(0.204, 0.235, 0.129, 3.14, 0x994833, 0.127, 0.29)
      break
    case 'low':
    case 'lowEnd': {
      const end = kind === 'lowEnd',
        a = end ? 0.33 : 0.182,
        b = end ? 0.674 : 0.394
      band(0, 1, 0.754, 2.733, end ? 0xa4ad91 : 0x827563, 0.041, 0.078)
      for (const u of end ? [0.5] : [0.288, 0.729]) {
        const d = 0.814 / L
        band(u - d, u + d, 2.037, 0.876, 0xeee8dc, 0.087, 0.074)
        band(u - d * 0.653, u + d * 0.653, 0.138, 2.548, cream, 0.119, 0.062)
      }
      door(a, b, 2.424, 0x512f25, 0.212)
      pane(a + 0.011, b - 0.011, 1.451, 1.061, 2, false, 0x523123, 0.302)
      for (const y of [1.756, 2.122]) band(a, b, y, 0.073, 0x522c22, 0.378, 0.063)
      if (!end) {
        pane(0.623, 0.834, 1.199, 1.324, 3, true, cream, 0.198)
        for (let k = 1; k < 8; k++) band(0.623, 0.834, 1.191 + k * 0.16, 0.029, cream, 0.376, 0.042)
      }
      for (let j = 0; j < 4; j++) face(0, 1, 0.142 + j * 0.206, 0.022, 0xd7cdbc, 0.115)
      for (let j = 0; j < 3; j++)
        for (let x = (j % 2) * 0.219; x < L; x += 0.438)
          face(x / L, (x + 0.019) / L, 0.143 + j * 0.206, 0.201, 0xd7cdbc, 0.115)
      for (let k = 0; k < Math.ceil(L / 0.108); k++)
        box(
          X(0) - 0.108 * k,
          H + 0.307,
          -1.326,
          0.112,
          0.063,
          4.12,
          k % 4 ? 0xaaa396 : 0x948879,
          -0.171,
        )
      band(0, 1, H - 0.113, 0.12, 0x886c59, 0.323, 0.732)
      if (end) break
      pollard(q, box, X(0.081), w.m + 0.35)
      pollard(q, box, X(0.952), w.m + 0.53)
      break
    }
    case 'red':
      for (let k = 0; k < 2; k++)
        for (const u of [0.061, 0.359]) pane(u, u + 0.231, 4.152 + k * 2.93, 1.58, 3)
      door(0.052, 0.152, 2.656)
      pane(0.191, 0.29, 0.958, 1.576, 3, true)
      door(0.348, 0.594, 2.87, 0xc49457)
      band(0.625, 1, 0.132, H, 0x988c7f, 0.285, 0.645)
      band(0.709, 0.93, 0, H + 0.322, 0xb82c35, 0.648, 0.339)
      for (let k = 0; k < 10; k++) {
        const y = 0.162 + k * 0.869
        face(0.744, 0.897, y, 0.859, [0x325777, 0x304766, 0x385c7d][k % 3], 0.839)
        face(0.79, 0.851, y, 0.854, 0x263b53, 0.846)
        for (const a of [0.642, 0.934]) face(a, a + 0.043, y, 0.849, 0x305577, 0.622)
      }
      band(0.658, 0.976, 0.121, 2.914, 0x362327, 0.895, 0.124)
      for (let j = 0; j < 5; j++)
        for (let k = 0; k < 5; k++) {
          const u = 0.679 + j * 0.026
          face(
            u,
            u + 0.021,
            0.388 + 0.386 * k,
            0.356,
            [0xd43827, 0xeeb548, 0x407b7d, 0xeee9ca][(j + k * 3) % 4],
            0.979,
          )
        }
      for (let j = 0; j < 21; j++) jamb(0.674 + 0.014 * j, 0.134, 2.507, 0x902327, 1, 0.022)
      band(0.669, 0.961, 2.56, 0.432, 0x9a2320, 0.987, 0.121)
      stencil(q, 'TIENDA DE', 1.82, 0.141, (a, b) => [X(0.816) - a, 2.891 + b, 1.057], cream)
      stencil(q, 'BARRIO', 1.86, 0.154, (a, b) => [X(0.816) - a, 2.686 + b, 1.057], cream)
      for (let j = 0; j < 9; j++) face(0.007, 0.617, 0.471 + j * 0.281, 0.019, 0x9a8173, 0.109)
      for (let k = 0; k < 6; k++) {
        band(0.614, 0.711, 0.246 + k * 0.291, 0.046, 0xb1a890, 1.045, 0.411)
        for (let j = 0; j < 6; j++) {
          const u = 0.621 + j * 0.014
          face(
            u,
            u + 0.013,
            0.301 + k * 0.291,
            0.194 - 0.052 * Math.sin(j * 8),
            [0xeab670, 0xeceae4, 0x5295ab, 0xc53823][(k * 7 + j * 5) % 4],
            1.213,
          )
        }
      }
      break
    case 'olive':
      band(0.603, 1, 0.15, H - 0.16, 0xdec5a2)
      door(0.123, 0.276, 2.69, 0xd3d0c4)
      door(0.727, 0.846, 2.623, 0x4e3c32)
      pane(0.387, 0.513, 0.759, 1.947, 3, true, 0xe1ddd2)
      band(0, 1, 3.183, 0.152, 0x977d64, 0.304, 0.643)
      weather(0, 0.614, 0.65, 2.382, 0x86976d)
      for (let k = 0; k < 93; k++)
        box(
          X((k + 0.5) / 93),
          H + 0.094,
          -0.232,
          L / 93,
          0.088,
          1.78,
          k % 3 ? 0x897268 : 0x958276,
          0.14,
        )
      for (let k = 0; k < 12; k++) jamb(0.124 + k * 0.013, 0.197, 2.306, 0xcccdc4, 0.292, 0.022)
      band(0.713, 0.868, 2.589, 0.269, cream, 0.158, 0.275)
      box(X(0.314), 3.908, 0.627, 0.105, 1.393, 1.231, 0x396f7b)
      stencil(
        q,
        'INTERNET',
        1.054,
        0.244,
        (a, b) => [X(0.314) - 0.064, 4.024 + b, 0.655 - a],
        cream,
      )
      stencil(
        q,
        'INTERNET',
        1.054,
        0.244,
        (a, b) => [X(0.314) + 0.064, 4.024 + b, 0.655 + a],
        cream,
      )
      for (let k = 0; k < 19; k++) {
        const pt = (i, f) => [
          X(0.541) + 0.022 * (16 * Math.sin(i) ** 3) * f,
          1.484 +
            0.024 *
              (13 * Math.cos(i) - 5 * Math.cos(2 * i) - 2 * Math.cos(3 * i) - Math.cos(4 * i)) *
              f,
          0.116,
        ]
        const a = (k * Math.PI) / 9.5,
          b = ((k + 1) * Math.PI) / 9.5
        q(pt(a, 0.822), pt(a, 1), pt(b, 1), pt(b, 0.822), 0x305537)
      }
      break
    case 'viva':
      band(0, 0.514, 0.12, 6.282, 0xe1ded4, -1.681, 3.67)
      pane(0.116, 0.331, 4.688, 1.101, 3, false, iron, 0.267)
      pane(0.219, 0.416, 2.119, 0.819, 3, true, iron, 0.284)
      door(0.667, 0.922, 2.673, 0x516b57)
      band(0.613, 0.973, 2.665, 0.385, 0x327397, 0.224, 0.433)
      band(0.015, 0.637, 0.162, 0.84, 0xa4b246, 0.125, 0.088)
      // Short return, adjoining passage and the roll-top stall under the blue blind.
      band(0.514, 1.53, 3.684, 0.811, 0x8fa784, -0.85, 1.942)
      band(1, 1.53, 0.111, 3.676, 0xa1af9b, -0.857, 1.984)
      band(1, 1.53, 0.128, 0.864, 0x98ab61, 0.152, 0.076)
      for (let j = 0; j < 32; j++) {
        const pt = (i, v) => [
          X(0.514 + i * 0.03175),
          1.183 + 0.358 * Math.cos(i * 0.232) + v * 1.682,
          0.213,
        ]
        q(pt(j, 0), pt(j + 1, 0), pt(j + 1, 1), pt(j, 1), 0xd9d4c8)
      }
      pane(1.116, 1.351, 2.088, 1.125, 4, true, iron, 0.253)
      weather(1.029, 1.513, 1.024, 1.081, 0xb1a592, 0.239)
      band(1.53, 1.77, 0.219, 2.744, 0x4c4038, -0.883, 0.119)
      for (let k = 0; k < 16; k++) jamb(1.53 + k * 0.016, 0.164, 2.771, 0x753b32, -0.27, 0.038)
      for (const y of [0.325, 1.404, 2.891]) band(1.53, 1.77, y, 0.052, 0x713d35, -0.256, 0.063)
      for (const u of [0.462, 0.705]) jamb(u, 0.123, 2.294, 0x982f25, 1.134, 0.039)
      for (let k = 0; k < 16; k++) {
        const point = (i, u) => [
          X(u),
          2.195 + 0.268 * Math.sin((i * Math.PI) / 16),
          0.856 + 0.439 * Math.cos((i * Math.PI) / 16),
        ]
        q(
          point(k, 0.449),
          point(k, 0.726),
          point(k + 1, 0.726),
          point(k + 1, 0.449),
          k % 2 ? 0xbcbdb2 : 0xd1d1c7,
        )
      }
      band(0.449, 0.726, 1.93, 0.296, 0xb8b8ab, 1.282, 0.088)
      stencil(
        q,
        'J M FOREVER',
        L * 0.233,
        0.141,
        (x, y) => [X(0.587) - x, 2.071 + y, 1.343],
        0x343637,
      )
      band(0.568, 0.677, 0.286, 0.753, 0xa8241c, 0.774, 0.764)
      band(0.554, 0.689, 1.041, 0.112, 0x847e73, 0.76, 0.798)
      band(0.555, 0.668, 1.142, 0.025, 0x332927, 0.76, 0.638)
      for (const u of [0.585, 0.661]) box(X(u), 0.232, 0.928, 0.148, 0.209, 0.152, 0x322a25)
      jamb(-0.203, 0.132, 4.198, 0x695449, 0.416, 0.07)
      for (let i = 0; i < 13; i++) {
        const pt = (j, h) => [
          X(-0.203 + j * 0.0198),
          2.289 + h * 1.63 + 0.094 * Math.sin(j * 0.392),
          0.443 + 0.124 * Math.sin(j * 0.48),
        ]
        q(pt(i, 0), pt(i + 1, 0), pt(i + 1, 1), pt(i, 1), i % 3 ? 0x702131 : 0x7a2636)
      }
      for (let i = 0; i < 24; i++) {
        const x = X(-0.046)
        const at = (j, r) => [
          x + r * Math.cos((j * Math.PI) / 12),
          2.522 + r * Math.sin((j * Math.PI) / 12),
          0.259,
        ]
        q(at(i, 0.001), at(i, 0.717), at(i + 1, 0.717), at(i + 1, 0.001), 0x87afbb)
      }
      for (let k = 0; k < 19; k++) {
        const pt = (i, f) => [
          X(0.178) + 0.019 * (16 * Math.sin(i) ** 3) * f,
          1.791 +
            0.021 *
              (13 * Math.cos(i) - 5 * Math.cos(2 * i) - 2 * Math.cos(3 * i) - Math.cos(4 * i)) *
              f,
          0.264,
        ]
        const a = (k * Math.PI) / 9.5,
          b = ((k + 1) * Math.PI) / 9.5
        q(pt(a, 0.812), pt(a, 1), pt(b, 1), pt(b, 0.812), 0x4b2d2e)
      }
      stencil(
        q,
        '100 PRE',
        L * 0.203,
        0.254,
        (x, y) => [X(0.342) - x, 1.792 + y + 0.062 * x, 0.269],
        0x473537,
      )
      stencil(
        q,
        'MI DULCE',
        L * 0.244,
        0.286,
        (x, y) => [X(0.279) - x, 1.331 + y - 0.107 * x, 0.269],
        0x443334,
      )
      stencil(
        q,
        'TU PRINCESA',
        L * 0.247,
        0.209,
        (x, y) => [X(0.327) - x, 0.915 + y + 0.036 * x, 0.269],
        0x4e3632,
      )
      for (let i = 0; i < 13; i++) {
        const x = X(0.656 + i * 0.0197)
        for (let j = 0; j < 5; j++) {
          const y = 0.173 + j * 0.493
          for (const s of [-1, 1])
            q(
              [x, y, 0.255],
              [x + 0.032, y, 0.255],
              [x + 0.032 + 0.157 * s, y + 0.493, 0.255],
              [x + 0.157 * s, y + 0.493, 0.255],
              0xbdb3a6,
            )
        }
      }
      for (const [u, c, label] of [
        [0.096, 0xeca980, 'FIDEVIVA'],
        [0.354, 0x399152, 'BACKTONES'],
      ]) {
        for (let i = 0; i < 24; i++) {
          const point = (j, r) => [
            X(u) + Math.cos((j * Math.PI) / 12) * r,
            3.64 + Math.sin((j * Math.PI) / 12) * r,
            0.36,
          ]
          q(point(i, 0.001), point(i, 0.87), point(i + 1, 0.87), point(i + 1, 0.001), c)
        }
        stencil(q, label, 1.42, 0.211, (a, b) => [X(u) - a, 3.64 + b + 0.114 * a, 0.367], 0x263d39)
      }
      break
    case 'cementHouse':
    case 'elFaro':
    case 'yard':
    case 'billboard':
      return mierStores({ w, kind, X, L, box, q, band, face, pane, door, stone, weather, jamb })
    case 'terrace':
      for (const u of [0.103, 0.451]) {
        band(u, u + 0.214, 0, H, 0xa87454, 0.093, 0.143)
        pane(u + 0.011, u + 0.203, 4.142, 1.381, 2, false, iron, 0.189)
        band(u, u + 0.214, 3.311, 0.182, 0xd6bda7, 0.137, 0.095)
      }
      band(0, 1, 0.13, 0.843, 0x7e4d39, 0.126, 0.064)
      for (let j = 0; j < 8; j++)
        for (const dx of [0, 0.009])
          face(j * 0.128 + dx, j * 0.128 + dx + 0.003, 0.147, 0.812, cream, 0.174)
      pane(0.111, 0.306, 1.779, 1.271, 4, true, iron, 0.189)
      for (const [a, b] of [
        [0.498, 0.618],
        [0.691, 0.943],
      ]) {
        door(a, b, 2.854, 0x483732, 0.231)
        pane(a, b, 2.727, 0.426, 6, true, iron, 0.289)
        for (let k = 0; k < 14; k++)
          jamb(a + ((b - a) * k) / 14, 0.178, 2.501, 0x342925, 0.31, 0.019)
      }
      face(0.803, 0.833, 2.136, 0.368, cream, 0.374)
      stencil(q, 'E', 0.173, 0.217, (x, y) => [X(0.818) - x, 2.329 + y, 0.392], iron)
      for (let k = 0; k < 20; k++) jamb(1.021 + 0.015 * k, 0.124, 2.579, 0x82332b, -0.443, 0.038)
      for (const y of [0.152, 1.521, 2.564]) band(1, 1.314, y, 0.063, 0x733025, -0.428, 0.066)
      box(X(0.251), H + 1.931, -1.935, L * 0.439, 3.864, 3.865, 0xd6c1ab)
      band(0.172, 0.281, H + 0.083, 3.716, 0x936350)
      pane(0.183, 0.272, H + 1.237, 1.753, 1)
      rail(0.48, 0.955, H, 0.162)
      weather(0.038, 0.455, H + 2.993, 0.754, 0xae9d8d)
      break
    case 'ochreHouse':
      door(0.041, 0.368, 2.826, 0x4c4a44)
      door(0.778, 0.917, 2.718, 0x754230)
      pane(0.469, 0.711, 1.139, 1.421, 5, true)
      for (const u of [0.056, 0.36, 0.662]) pane(u, u + 0.266, 4.022, 1.736, 4)
      band(0, 1, 3.183, 0.182, cream, 0.125, 0.408)
      rail(0.377, 0.603, 3.91, 0.572)
      break
    case 'entry':
      for (const a of [0.072, 0.588]) {
        pane(a, a + 0.332, 4.226, 2.117, 5, false, 0x693d2b)
        band(a - 0.035, a + 0.372, 6.469, 0.195, cream, 0.167, 0.437)
      }
      pane(0.086, 0.424, 1.078, 1.932, 6, true, 0x4b3631)
      door(0.538, 0.904, 2.87, 0x774634)
      for (const a of [0.013, 0.501, 0.986]) {
        jamb(a, 0.119, H, cream, 0.103, 0.217)
        for (let j = 0; j < 9; j++) jamb(a, 0.34 + j * 0.329, 0.283, sand, 0.142, 0.236)
      }
      band(0, 1, 3.567, 0.134, cream, 0.244, 0.585)
      band(0, 1, H - 0.286, 0.259, 0x734738, 0.181, 0.751)
      break
    case 'sage':
    case 'slope': {
      const green = kind === 'sage' ? 0x34504b : 0x6b8b85
      band(0, 1, 0.133, 1.218, green, 0.078, 0.08)
      for (let j = 0; j < 3; j++) {
        face(0, 1, 0.127 + j * 0.323, 0.033, cream, 0.124)
        for (let k = 0; k < 17; k++) {
          const x = (k + 0.5 * (j % 2)) / 17
          face(x, x + 0.0028, 0.13 + j * 0.323, 0.319, cream, 0.124)
        }
      }
      if (kind === 'slope') {
        door(0.064, 0.206, 2.574, 0x334a46)
        weather(0.214, 0.947, 1.417, 2.64, 0x9db1a4)
        pane(0.661, 0.861, 1.694, 1.405, 3, true)
      } else {
        for (const a of [0.115, 0.421]) pane(a, a + 0.158, 1.528, 1.832, 4, true, green)
        door(0.668, 0.811, 2.968, green)
      }
      band(0, 1, H - 0.252, 0.216, green, 0.266, 0.639)
      break
    }
  }
  // Trunks and service pipes are located relative to the doors of each lot.
  const tree = {
    ochre: 0.488,
    plaster: 0.277,
    ribbon: 0.036,
    frame: 0.416,
    turquoise: 0.204,
    red: 0.969,
    terrace: 0.916,
  }[kind]
  if (tree) pollard(q, box, X(tree), w.m)
  if (kind === 'turquoise' || kind === 'terrace')
    pollard(q, box, X(kind === 'turquoise' ? 0.718 : 0.066), w.m + 0.489)
  const drain = kind === 'balcony' ? 0.365 : kind === 'ochre' ? 0.701 : 0.025
  if (kind !== 'turquoise' && kind !== 'frame') {
    jamb(drain, 0.156, H - 0.213, 0x77695d, 0.261, 0.081)
    for (let y = 1.48; y < H; y += 2.798) jamb(drain, y, 0.053, 0x514535, 0.271, 0.14)
  }
}
