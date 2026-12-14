// Av. 6 de Agosto: the corrugated sheds and pavement shops as seen from
// Ayacucho and Bolívar. Plots run left-to-right in the observer's view.
const white = 0xece7d9,
  linen = 0xd5c7a6,
  slate = 0x787b80,
  iron = 0x38332e,
  umber = 0x745943,
  blue = 0x315381
const plastic = [0xc32d40, 0xe35524, 0x248954, 0x177e9f, 0x274e98, 0x8fa430, 0xe0aa36, 0x962961]
const metals = [0x8f8b85, 0xb1b3b7, 0xd0ceca, 0xeee4d9, 0xa6a6a6, 0xe3e5e3, 0x787e88, 0xd1cfc6]
const zinc = [0xc9c2b0, 0xaeaaa2, 0x92877c, 0xc1bbb0, 0x9b9185]
export function streetFeria(
  p,
  { W, H, box, quad, panel, line, rand, pick, awning, parasol, garment, counter },
) {
  const L = W * 0.5,
    east = p > 0
  const rod = (x, y, d, h, c = iron, w = 0.03) => box(x, y + h * 0.5, d, w, h, w, c)
  function shell(x, z, y, r1, r2, h, c, n = 8) {
    const at = (j, r, v) => [
      x + r * Math.cos((j * 2 * Math.PI) / n),
      y + v,
      z + r * Math.sin((j * 2 * Math.PI) / n),
    ]
    for (let j = 0; j < n; j++) {
      const col = c || metals[j]
      quad(at(j, r1, 0), at(j + 1, r1, 0), at(j + 1, r2, h), at(j, r2, h), col)
    }
  }
  function lid(x, z, y, r, c) {
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI * 0.5
      const pt = (t) => [x + Math.cos(a + t) * r, y, z + Math.sin(a + t) * r]
      quad([x, y, z], pt(0), pt(Math.PI * 0.25), pt(Math.PI * 0.5), c)
    }
  }
  function pails(x, z, count, size, shiny) {
    const dy = shiny ? 0.316 : 0.237
    for (let i = 0; i < count; i++) {
      const y = 0.133 + i * dy * size,
        r = 0.179 * size
      const c = shiny ? null : pick(plastic)
      shell(x, z, y, r * (shiny ? 0.97 : 0.806), r, dy * size, c)
      shell(x, z, y + dy * size - 0.024, r * 1.098, r * 1.098, 0.022, shiny ? 0xd5d2c9 : c)
      if (shiny) {
        for (let s of [-1, 1])
          box(x + s * (r + 0.025), y + 0.231 * size, z, 0.074, 0.035, 0.108, iron)
      } else line([x - r, y + 0.043, z + 0.064], [x + r, y + 0.163, z + 0.093], 0.018, slate)
    }
    const top = 0.134 + count * dy * size
    lid(x, z, top, 0.178 * size, shiny ? 0xb9b8b4 : 0x483c38)
    if (shiny) box(x, top + 0.026, z, 0.09, 0.046, 0.045, iron)
  }
  function brooms(x, z, n) {
    for (let k = 0; k < n; k++) {
      const lean = (k - (n - 1) / 2) * 0.127
      const y = 1.384 + rand() * 0.77,
        c = pick(plastic)
      const a = x + lean * 1.41,
        b = z + rand() * 0.068
      line([x + lean * 0.42, 0.139, b], [a, y, b], 0.026, 0xc98e46)
      line([x + lean * 0.44, 0.188, b + 0.016], [a, y * 0.816, b + 0.016], 0.022, pick(plastic))
      box(a, y, b, 0.265, 0.073, 0.093, c)
      for (let j = 0; j < 9; j++)
        panel(a + (j - 4) * 0.031, y + 0.026, b + 0.01, 0.027, 0.092 + rand() * 0.034, c)
    }
    box(x, 0.309, z, 0.417, 0.356, 0.258, 0x907348)
    panel(x, 0.317, z + 0.135, 0.392, 0.051, 0x604636)
  }
  function parcels(x, z, b) {
    const n = Math.max(3, Math.round(b / 0.324))
    const unit = b / n
    for (let j = 0; j < n; j++) {
      const a = x + unit * (j - (n - 1) / 2),
        count = 1 + Math.trunc(rand() * 3)
      for (let k = 0; k < count; k++) {
        const y = 0.27 + k * 0.302
        const c = pick(plastic)
        box(a, y, z, unit - 0.007, 0.291, 0.384, c)
        panel(a, y - 0.041, z + 0.196, unit * 0.924, 0.088, pick([white, linen, c]))
        panel(a, y + 0.092, z + 0.197, unit * 0.876, 0.014, slate)
        panel(a + unit * 0.279, y - 0.139, z + 0.202, 0.021, 0.286, 0xe8cea3)
        panel(a - unit * 0.261, y - 0.139, z + 0.202, 0.021, 0.286, 0xddcc9e)
      }
    }
  }
  function display(x, z, b, h, col) {
    const y = 0.166
    box(x, y + h * 0.482, z - 0.064, b, h, 0.108, 0x403537)
    const rows = Math.ceil(h / 0.313)
    for (let k = 0; k < rows; k++) {
      const lineY = y + (k * h) / rows
      panel(x, lineY, z + 0.034, b, 0.033, col)
      for (let i = 0; i < 8; i++) {
        const a = x + (i - 3.5) * b * 0.123,
          w = b * 0.108,
          hh = 0.136 + rand() * 0.124
        panel(a, lineY + 0.025, z + 0.02, w, hh, pick(plastic))
        panel(a, lineY + 0.078, z + 0.023, w * 0.769, 0.035, pick([white, white, linen, 0xf3c756]))
      }
    }
  }
  function shade(x, z, b, h, tint) {
    const sag = 0.066 + rand() * 0.212
    const end = (i, j, drop = 0) => {
      const t = i / 16
      return [
        x + b * (t - 0.5),
        h - j * (0.345 + sag * Math.sin(t * Math.PI) + 0.037 * (i % 2)) - drop,
        0.198 + (z - 0.198) * j + 0.023 * Math.cos(i * 13),
      ]
    }
    for (let j = 0; j < 16; j++) {
      quad(end(j, 0), end(j + 1, 0), end(j + 1, 1), end(j, 1), tint)
      quad(end(j, 1), end(j + 1, 1), end(j + 1, 1, 0.123), end(j, 1, 0.123), tint)
    }
    for (let s of [-1, 1])
      line([x + s * b * 0.482, h - 0.431, z], [x + s * b * 0.499, h + 0.176, 0.141], 0.017, iron)
  }
  function sheet(x, z, b, y, reach, slope, c) {
    const n = Math.max(12, 2 * Math.round(b / 0.156))
    const at = (t, j, step = 0) => [
      x + b * (t / n - 0.5),
      y - slope * j + (t % 2 ? 0.029 : 0) - step,
      z + j * reach,
    ]
    for (let i = 0; i < n; i++) {
      const tone = i % 2 ? c : 0xb6b2a8
      quad(at(i, 0), at(i + 1, 0), at(i + 1, 1), at(i, 1), tone)
      quad(at(i, 1), at(i + 1, 1), at(i + 1, 1, 0.032), at(i, 1, 0.032), 0x827d71)
    }
    box(x, y - slope - 0.059, z + reach - 0.176, b, 0.065, 0.062, umber)
  }
  function sack(x, z, h, r) {
    const c = pick([0xc8d5e2, 0xf4eddc, 0x96b4d6, 0xd3dbe9, 0x8eb4dc])
    const y = 0.122
    shell(x, z, y, r * 0.81, r, 0.315 * h, c)
    shell(x, z, y + 0.315 * h, r, r * 0.936, 0.586 * h, c)
    shell(x, z, y + 0.901 * h, r * 0.936, r * 0.837, 0.102 * h, c)
    shell(x, z, y + h, r * 0.88, r * 0.89, 0.036, white)
    lid(x, z, y + h + 0.005, 0.851 * r, 0xaca29b)
    for (let j = 0; j < 4; j++) {
      const a = x + 0.454 * r * Math.cos(j * 1.6),
        d = z + 0.432 * r * Math.sin(j * 1.6)
      box(a, y + h + 0.047 + rand() * 0.062, d, 0.237, 0.141, 0.182, pick([c, white, linen]))
    }
    for (let j = 0; j < 4; j++)
      panel(x, y + h * (0.215 + 0.033 * j), z + r + 0.004, r * 1.05, 0.011, j % 2 ? slate : c)
    panel(x, y + 0.571 * h, z + r + 0.005, r * 0.817, 0.124, white)
  }
  function bagShop(x, b, j) {
    const v = rand(),
      high = 2.69 + v * 0.336,
      d = 1.89 + rand() * 0.43
    sheet(x, 0.239, b * 0.999, high + 0.392, 1.289, 0.319, pick(zinc))
    if (j % 3 !== 1)
      shade(
        x,
        d,
        b * (0.945 + rand() * 0.045),
        high,
        pick([0x787f99, 0x7086ac, 0x385b8d, 0xced9de]),
      )
    for (let s of [-1, 1]) rod(x + s * b * 0.47, 0.121, 1.289, high - 0.143, slate, 0.046)
    panel(x, 0.151, 0.509, b * 0.974, 2.532, j === 2 ? 0x646560 : 0x434147)
    if (j === 0) display(x, 0.598, b * 0.718, 2.125, linen)
    else
      for (let k = 0; k < 7; k++) {
        const a = x + (k - 3) * b * 0.131
        rod(a, 0.836, 0.635, 1.372, slate, 0.033)
        garment(
          a,
          2.026,
          0.801,
          pick([0x78747b, 0x5e4c54, 0x69544e, 0xaa6754, 0x303853, 0x987b66]),
          1.17,
        )
      }
    const count = Math.max(2, Math.floor(b / 0.712))
    for (let i = 0; i < count; i++) {
      const a = x + ((i - (count - 1) / 2) * b * 0.91) / count
      const z = 1.216 + 0.48 * rand()
      sack(a, z, 0.589 + 0.64 * rand(), 0.222 + rand() * 0.116)
      if ((i + j) % 3 === 0)
        for (let k = 0; k < 4; k++)
          panel(a, 1.136 + k * 0.103, z + 0.338, 0.349, 0.082, pick(plastic))
    }
  }
  function rail(x, b, z) {
    const h = 1.56 + rand() * 0.358
    for (let s of [-1, 1]) {
      rod(x + s * b * 0.475, 0.114, z, h, slate)
      box(x + s * b * 0.475, 0.153, z, 0.094, 0.037, 0.627, iron)
    }
    box(x, h + 0.122, z, b, 0.032, 0.04, slate)
    const n = Math.max(3, Math.floor(b / 0.221))
    for (let k = 0; k < n; k++) {
      const a = x + ((k - (n - 1) / 2) * b * 0.875) / n
      garment(a, h - 0.165, z + k * 0.007, pick(plastic), 1.022 + rand() * 0.251)
      panel(a, h - 0.426, z + 0.173, 0.073, 0.046, white)
    }
  }
  if (east) {
    if (p === 1289 || p === 1299 || p === 1309) {
      for (let i = 0; i < 3; i++) bagShop((W * (i - 1)) / 3, W / 3, i)
      return
    }
    if (
      [
        1333, 1348, 1359, 1368, 1376, 1392, 1403, 1413, 1420, 1427, 1434, 1443, 1452, 1465, 1479,
      ].includes(p)
    ) {
      const wear = [1333, 1368, 1376, 1427, 1434, 1452, 1465, 1479].includes(p)
      let x = W * (p % 2 ? 0.223 : -0.25)
      if (wear) rail(x, Math.min(1.961, W * 0.311), 1.842)
      if ([1333, 1348, 1403, 1413, 1443, 1452, 1465, 1479].includes(p)) {
        const y = 2.178 + rand() * 0.173
        parasol(-x, 1.645, y, 1.059)
        if (p === 1452 || p === 1465) rail(-x, 1.718, 1.496)
        else parcels(-x, 1.685, 1.146)
      }
      if (p === 1403 || p === 1413 || p === 1479)
        shade(x, 2.657, W * 0.399, 2.823, p === 1403 ? 0x38598a : 0xece3ca)
      if (p === 1434 || p === 1443 || p === 1420)
        awning(0, 3.563, W * 0.968, 1.376, p === 1420 ? 0x84373b : 0x675644)
    }
    return
  }
  if (p > -1323) return
  // Western roof: a raised, continuous shed is visible over the low stalls.
  const long = p <= -1342
  if (long) {
    const y0 = p === -1342 ? H + 0.062 : H + 0.835
    quad(
      [-L, H - 0.16, -0.121],
      [L, H - 0.16, -0.121],
      [L, y0 + 0.255, -0.121],
      [-L, y0 + 0.255, -0.121],
      0x9b8873,
    )
    const pt = (a, j, t = 0) => [W * (a - 0.5), y0 + 3.327 * j + t, 0.497 - 6.62 * j]
    for (let j = 0; j < 3; j++) {
      const low = j / 3,
        hi = (j + 1.017) / 3
      quad(pt(0, low), pt(1, low), pt(1, hi), pt(0, hi), 0xaca394)
      box(0, y0 + 3.327 * low, 0.496 - 6.62 * low, W, 0.069, 0.141, 0x776e63)
    }
    for (let j = 0; j < 51; j++) {
      const a = (j + 0.5) / 51
      quad(pt(a, 0), pt(a + 0.003, 0, 0.035), pt(a + 0.003, 1, 0.035), pt(a, 1), 0x938b7d)
    }
    for (let j = 0; j < 5; j++) {
      const a = W * (j - 2) * 0.209
      line([a, H + 0.726, 0.042], [a, y0, 0.463], 0.058, iron)
      box(
        a,
        H + 0.263,
        0.084,
        W * 0.207,
        0.709,
        0.208,
        pick([0x4d687e, 0x65777b, 0x655547, 0x827666, 0x416993]),
      )
    }
  }
  const n = [-1354, -1379, -1415, -1438].includes(p) ? 5 : 4
  const types = {
    '-1323': 'ccfs',
    '-1330': 'csff',
    '-1342': 'fcfb',
    '-1354': 'ssbpf',
    '-1367': 'cbsb',
    '-1379': 'bbmbs',
    '-1391': 'mbpm',
    '-1403': 'spps',
    '-1415': 'ffpsb',
    '-1426': 'bmps',
    '-1438': 'pbmps',
    '-1450': 'spbf',
  }
  const order = types[p] || 'sfbp'
  let edge = -L
  for (let j = 0; j < n; j++) {
    const b = j === n - 1 ? L - edge : (W / n) * (0.864 + rand() * 0.223)
    const x = edge + b / 2
    edge += b
    const y = 2.497 + rand() * 0.374
    const d = 1.653 + rand() * 0.512
    sheet(x, 0.154, b + 0.017, y + 0.378, d, 0.417, pick(zinc))
    const type = order[j]
    if (type === 'c') {
      box(x, 1.352, 0.654, b - 0.104, 2.421, 0.916, pick([0x956123, 0x375476, 0xba862e]))
      for (let i = 0; i < 17; i++) panel(x + (i - 8) * b * 0.054, 0.171, 1.118, 0.013, 2.371, umber)
      continue
    }
    if (rand() > 0.519)
      shade(
        x,
        2.232 + rand() * 0.332,
        b * 0.921,
        y - 0.039,
        pick([blue, 0x9ca4ab, 0xf4ecd7, 0x938489, 0x536883]),
      )
    for (let s of [-1, 1]) rod(x + s * b * 0.472, 0.128, d - 0.212, y - 0.211, umber)
    panel(x, 0.112, 0.366, b * 0.982, 2.487, pick([0x4d4542, 0x44434f, 0x775242]))
    if (type === 'p' || type === 'f') display(x, 0.481, b * 0.937, 2.202, 0x7d6251)
    else {
      for (let i = 0; i < 3; i++)
        box(x, 0.941 + i * 0.561, 0.528, b * 0.927, 0.053, 0.437, 0x927452)
      for (let i = 0; i < 8; i++) {
        const a = x + (i - 3.5) * b * 0.115
        panel(a, 1.545, 0.667, 0.152, 0.418, pick(plastic))
        panel(a, 2.132, 0.667, 0.174, 0.353, pick(plastic))
      }
    }
    if (type === 'b') {
      pails(x - b * 0.326, 1.361, 3, 0.865, false)
      pails(x - b * 0.118, 1.581, 4, 0.959, false)
      brooms(x + b * 0.176, 1.742, 6)
      brooms(x + b * 0.263, 1.163, 5)
    } else if (type === 'm') {
      for (let a = 0; a < 5; a++) {
        pails(
          x + (a - 2) * b * 0.187,
          1.053 + rand() * 0.701,
          2 + Math.floor(rand() * 4),
          0.787 + rand() * 0.495,
          true,
        )
      }
      brooms(x + 0.256 * b, 1.931, 4)
    } else if (type === 'p') {
      counter(x - 0.174 * b, b * 0.549, 0.975, 1)
      parcels(x + b * 0.32, 1.554, b * 0.273)
      for (let s of [-1, 1]) {
        const a = x + b * (0.069 + s * 0.172)
        rod(a, 0.147, 1.781, 1.52, iron)
        for (let i = 0; i < 7; i++) {
          const c = pick(plastic),
            y = 0.376 + 0.178 * i
          box(a, y, 1.785, 0.362, 0.158, 0.174, c)
          for (let k = 0; k < 3; k++)
            panel(a, y - 0.038 + k * 0.031, 1.879, 0.349, 0.016, k === 1 ? 0xf4d688 : linen)
        }
      }
    } else if (type === 's') {
      rail(x + b * 0.148, b * 0.552, 1.444)
      parcels(x - b * 0.264, 1.58, b * 0.336)
      counter(x + b * 0.176, b * 0.51, 0.908, 0)
    } else {
      parcels(x, 1.267, b * 0.91)
      counter(x, b * 0.844, 0.713, 1)
      for (let k = 0; k < 6; k++) {
        const a = x + (k - 2.5) * b * 0.146
        for (let j = 0; j < 4; j++)
          panel(a + 0.01 * rand(), 1.286 + j * 0.228, 1.021, 0.213, 0.191, pick(plastic))
      }
    }
  }
}
