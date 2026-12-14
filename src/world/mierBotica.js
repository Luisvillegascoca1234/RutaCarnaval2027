// Adolfo Mier, adjoining the projecting gallery. The pharmacy and the
// boutique share one timber balcony. Measurements are in facade coordinates.
import { random } from './path'
export function pharmacyPaint(id, { c, w, h, rect, grad, text }) {
  const gold = '#ffdf93',
    ivory = '#f8e2bb'
  const r = random(223)
  if (id === 'letrero') {
    grad(0, 0, w, h, ['#121850', '#283193', '#3848a7'])
    for (let i = 0; i < 8; i++) {
      text('FARMACIA'[i], w / 2, 1.437 - 0.193 * i, 0.206, gold, 0.241)
    }
    for (let j = 0; j < 32; j++)
      rect(
        r() * w,
        1.645 + r() * 0.245,
        0.033 + r() * 0.061,
        0.048,
        ['#f6f5e9', '#a62332', '#118f92', '#bdd9fb'][j % 4],
      )
    rect(0, 1.609, w, 0.025, ivory)
    return
  }
  if (id === 'botica') {
    rect(0, 0, w, h, ivory)
    grad(0.025, 0.023, w - 0.05, h - 0.046, ['#1c2776', '#3d4c96', '#293884'])
    c.save()
    c.translate(w / 2, 0.42)
    c.scale(0.00519, -0.0063)
    c.font = '900 100px Georgia'
    c.textAlign = 'center'
    c.lineWidth = 4.1
    c.strokeStyle = gold
    c.strokeText('FARMACIA', 0, 0, 522)
    c.fillStyle = '#b68a53'
    c.fillText('FARMACIA', 0, 0, 522)
    c.lineWidth = 1.3
    c.strokeStyle = '#4f3017'
    c.strokeText('FARMACIA', 0, 0, 522)
    c.restore()
    text('MARÍA AUXILIADORA', w / 2, 0.089, 0.269, gold, w - 0.17)
    return
  }
  if (id === 'venta') {
    rect(0, 0, w, h, '#e6d4a5')
    grad(0.026, 0.028, w - 0.052, h - 0.05, ['#962719', '#c74228', '#a63927'])
    text('Mall Boutique', 1.8, 0.849, 0.252, ivory, 1.895, 'italic bold 100px Georgia')
    text('brandili', 1.815, 0.299, 0.573, ivory, 1.977, '900 100px Arial')
    text('crianças bonitas todo dia', 1.788, 0.099, 0.174, ivory, 1.937)
    for (let i = 0; i < 4; i++) {
      c.save()
      c.translate(0.54, 0.614)
      c.rotate((i * Math.PI) / 2 + 0.474)
      rect(-0.113, 0.011, 0.226, 0.414, ivory)
      rect(-0.082, 0.022, 0.164, 0.381, ['#db633b', '#a02847', '#408eb6', '#4d8b48'][i])
      c.restore()
    }
    rect(0.405, 0.488, 0.272, 0.251, ivory)
    rect(0.461, 0.547, 0.159, 0.132, '#98513a')
    for (let j = 0; j < 5; j++) rect(2.859, 0.046 + j * 0.218, 0.107, 0.151, '#b5a58c')
    return
  }
  if (id === 'estante') {
    rect(0, 0, w, h, '#1e1d1e')
    for (let i = 0; i < 7; i++) {
      const y = (i * h) / 7
      let x = 0.015
      for (let k = 0; k < 21; k++) {
        const a = 0.06 + r() * 0.105,
          ht = 0.098 + r() * 0.18
        if (x + a > w) break
        const col = ['#bef3fa', '#0082ad', '#f3ddca', '#de524b', '#72914b', '#f1c03d', '#1b6392'][
          Math.floor(r() * 7)
        ]
        rect(x, y, a, ht, col)
        rect(x + a * 0.111, y + 0.025, a * 0.78, ht * 0.373, ivory)
        for (let l = 0; l < 4; l++)
          rect(x + a * 0.104, y + 0.035 + l * 0.009, a * r() * 0.69, 0.005, '#23273b')
        rect(x + a * 0.118, y + ht * 0.72, a * 0.689, 0.017, '#ebe3ca')
        x += a + 0.007
      }
      rect(0, y, w, 0.039, '#636972')
      rect(0, y + 0.031, w, 0.013, '#cbc8bd')
      grad(0, y + 0.031, w, 0.277, ['#061a3026', '#06081288'])
    }
  }
}
export function pharmacyDetails({ b, quad, wire, surface, arch, width, white, wood, oak }) {
  const ink = 0x39312c
  // White glazing bars. The short bars terminate against the two outer
  // lights and leave a clear centre, as in the 2015 panorama.
  const dx = (width - 0.43) / 9
  for (let i = 0; i < 9; i++) {
    const x = 0.26 + dx * (i + 0.5)
    for (const side of [-1, 1]) {
      const a = x + side * dx * 0.357
      for (const y of [5.473, 6.726]) {
        b(a, y, 1.098, 0.222 * dx, 0.029, 0.032, white)
      }
      b(x + side * dx * 0.227, 6.062, 1.096, 0.031, 2.879, 0.041, white)
      b(x + side * dx * 0.419, 6.062, 1.092, 0.035, 2.879, 0.044, white)
    }
    b(x, 4.617, 1.107, dx - 0.176, 0.045, 0.04, white)
    for (const side of [-1, 1]) {
      b(x + side * dx * 0.206, 3.969, 1.103, 0.047, 0.769, 0.036, oak)
      b(x + side * dx * 0.055, 3.969, 1.105, 0.032, 0.765, 0.037, oak)
    }
  }
  // Tiles and the serrated timber valance below the eaves.
  for (let j = 0; j < 72; j++) {
    const x = ((j + 0.5) * width) / 72
    for (let k = 0; k < 5; k++) {
      const point = (i, d) => [
        x + 0.093 * Math.cos((i * Math.PI) / 5),
        7.98 + 0.072 * Math.sin((i * Math.PI) / 5) + 0.18 * (1 - d),
        1.55 * d - 0.01,
      ]
      quad(
        point(k, 0),
        point(k, 1),
        point(k + 1, 1),
        point(k + 1, 0),
        [0x925039, 0xb57048, 0xb95740][j % 3],
      )
    }
    quad(
      [x - 0.084, 7.945, 1.524],
      [x + 0.084, 7.945, 1.524],
      [x + 0.009, 7.854, 1.524],
      [x - 0.015, 7.854, 1.524],
      oak,
    )
  }
  // Paired pharmacy placards, wrapping around the pilasters.
  for (const [x, side] of [
    [1.084, -1],
    [2.987, 1],
  ]) {
    const a = x + side * 0.14
    b(x, 1.405, 0.293, 0.31, 1.67, 0.295, 0x21378d)
    surface('letrero', x - 0.157, 0.57, 0.453, x + 0.157, 2.239)
    surface('letrero', a + side * 0.03, 0.57, 0.438, a + side * 0.03, 2.239, 0.142)
  }
  surface('estante', 1.246, 0.788, 0.128, 2.827, 2.224)
  for (let j = 0; j <= 3; j++) b(1.247 + j * 0.526, 1.538, 0.15, 0.019, 1.53, 0.022, 0x9a9b8e)
  for (let j = 0; j <= 2; j++) b(2.029, 0.788 + j * 0.754, 0.151, 1.601, 0.027, 0.026, 0x939496)
  for (let j = 0; j < 6; j++) b(2.038, 2.368 + j * 0.053, 0.123, 1.712, 0.047, 0.114, 0x492b27)
  b(2.01, 0.528, 0.097, 1.728, 0.542, 0.179, 0x31231f)
  b(2.011, 0.168, 0.19, 1.741, 0.112, 0.379, 0x877666)
  for (const [name, x, y, span] of [
    ['botica', 2.166, 2.723, 2.733],
    ['venta', 6.967, 2.703, 3.051],
  ]) {
    const left = x - span / 2,
      right = x + span / 2
    b(x, y, 0.309, span, 0.951, 0.547, 0x452b23)
    surface(name, left, y - 0.473, 0.592, right, y + 0.473)
    for (const s of [-1, 1]) {
      const end = x + s * (span / 2 + 0.006)
      surface(name, end, y - 0.464, s < 0 ? 0.02 : 0.599, end, y + 0.464, s < 0 ? 0.599 : 0.02)
      wire([x + s * 0.54, 3.335, 0], [end, 3.475, 0.5], 0.018)
    }
  }
  // The lower side window sits on an irregular stone plinth.
  for (const x of [4.434, 8.851]) {
    b(x, 0.47, 0.033, 1.448, 0.747, 0.081, 0x897865)
    for (let i = 0; i < 7; i++) {
      const a = x - 0.72 + i * 0.211
      wire([a, 0.114, 0.077], [a + 0.127, 0.514, 0.077], 0.018, ink)
      wire([a + 0.127, 0.514, 0.077], [a + 0.034, 0.804, 0.077], 0.014, ink)
      wire([a + 0.127, 0.514, 0.077], [a + 0.304, 0.329, 0.077], 0.016, ink)
    }
    b(x, 0.846, 0.094, 1.582, 0.087, 0.202, 0x473028)
    for (const s of [-1, 1]) b(x + 0.703 * s, 1.71, 0.054, 0.07, 1.687, 0.103, wood)
    if (x < 6) {
      surface('estante', 3.786, 0.912, 0.032, 5.075, 2.455)
      b(x, 1.625, 0.087, 1.315, 0.061, 0.061, oak)
    } else {
      b(x, 1.728, 0.023, 1.357, 1.682, 0.11, 0x53271f)
      for (let i = -2; i < 3; i++) b(x + i * 0.256, 1.758, 0.085, 0.22, 1.526, 0.036, 0x64312a)
    }
  }
  for (const sign of [-1, 1]) {
    const x = 6.876 + sign * 0.363
    b(x, 1.376, 0.064, 0.706, 2.412, 0.109, 0x3e211e)
    for (let j = -1; j <= 1; j++) b(x + j * 0.202, 1.762, 0.127, 0.168, 1.389, 0.04, 0x5e342a)
    for (let j = 0; j < 3; j++) b(x, 0.299 + j * 0.229, 0.131, 0.581, 0.162, 0.043, 0x542c24)
    for (const y of [0.634, 0.823]) b(6.876 + sign * 0.097, y, 0.165, 0.082, 0.08, 0.071, 0xa09c91)
  }
  b(10.59, 1.094, 0.078, 1.448, 1.937, 0.181, 0x241819)
  for (let i = -5; i <= 5; i++) b(10.59 + i * 0.115, 1.154, 0.182, 0.081, 1.814, 0.037, 0x38201b)
  for (let i = 0; i < 16; i++) {
    const p = (j) => [
      10.59 + 0.679 * Math.cos((j * Math.PI) / 16),
      2.024 + 0.661 * Math.sin((j * Math.PI) / 16),
      0.19,
    ]
    wire([10.59, 2.024, 0.175], p(i), 0.024, ink)
  }
  for (const r of [0.71, 0.857, 0.917]) arch(10.59, 2.039, 0.183, r, 0.05, white)
  for (const s of [-1, 1]) b(10.59 + s * 0.831, 1.07, 0.148, 0.211, 2.006, 0.206, white)
  // A hanging Bolivian tricolour, wrapped back around the staff.
  wire([7.155, 4.134, 1.093], [7.155, 7.983, 1.991], 0.046, 0x62503e)
  function cloth(u, v) {
    const twist = 6.718 * v + 0.5
    const span = 0.83 + 0.24 * Math.cos(v * 5)
    return [
      7.14 + 0.262 * Math.sin(4 * v) + (u - 0.5) * span * Math.cos(twist),
      7.687 - v * 4.311 - 0.376 * u + 0.078 * Math.sin(17 * u + 6 * v),
      1.981 + 0.326 * v + (u - 0.5) * span * Math.sin(twist) + 0.067 * Math.cos(17 * u + 8 * v),
    ]
  }
  for (let j = 0; j < 27; j++)
    for (let k = 0; k < 9; k++) {
      const u = k / 9,
        v = j / 27
      quad(
        cloth(u, v),
        cloth(u + 1 / 9, v),
        cloth(u + 1 / 9, v + 1 / 27),
        cloth(u, v + 1 / 27),
        [0xb42f22, 0xe9b928, 0x13724f][Math.floor(k / 3)],
      )
    }
  for (let k = 0; k < 4; k++) {
    let prev
    for (let i = 0; i <= 33; i++) {
      const t = i / 33
      const p = [
        t * width,
        3.567 + 0.05 * k - 0.216 * Math.sin(3 * Math.PI * t) + 0.03 * Math.sin(t * 24 + k),
        0.239 + k * 0.061,
      ]
      if (prev) wire(prev, p, 0.013, ink)
      prev = p
    }
  }
}
