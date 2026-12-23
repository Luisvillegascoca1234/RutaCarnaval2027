// Banco Bisa de la esquina de Adolfo Mier (708) y La Plata.
// En la foto desde la plaza se distinguen los cinco ejes y el tejado;
// la vista lateral muestra las dos hojas de carpintería y los ventanucos.
import { HIERRO, PIEDRA, TABLA, de } from './materia'
const adobe = '#fff6df',
  clay = '#b14f32',
  iron = HIERRO | 0x292323,
  walnut = TABLA | 0x562f1d,
  meranti = TABLA | 0x74391f
const pi = Math.PI
// Los ejes se leyeron sobre un paño de veinte metros. El frente de Adolfo Mier mide
// veinticuatro: se separan los ejes, no se ensanchan los arcos.
export const largoBisa = 24
const openings = [1.78, 5.73, 10.01, 14.21, 18.39].map((v) => (v * largoBisa) / 20)
const stations = [0, 3.78, 7.82, 12.24, 16.32, 20].map((v) => (v * largoBisa) / 20)
const pillars = de(PIEDRA, [0x997861, 0x9c795e, 0xb09374, 0x91765b, 0xa7866a])
export function bisaPaint(id, { c, w, h, rect, arch, text, grad, r }) {
  const sans = 'bold 100px Arial'
  const oval = (x, y, rx, ry, color) => {
    c.beginPath()
    c.ellipse(x, y, rx, ry, 0, 0, pi * 2)
    c.fillStyle = color
    c.fill()
  }
  if (id === 'bisaRotulo' || id === 'envio') {
    grad(0, 0, w, h, ['#fda821', '#ffcb38', '#e5a129'])
    if (id === 'envio') {
      oval(0.52, 0.39, 0.46, 0.36, '#11295f')
      text('Envía', 0.52, 0.32, 0.231, adobe, 0.84, 'italic bold 100px Arial')
      text('Bolivia', 1.43, 0.32, 0.234, '#292538', 0.94, 'italic bold 100px Arial')
    } else {
      oval(1.294, 0.665, 0.345, 0.19, '#18243c')
      text('banco', 0.58, 0.588, 0.213, '#11192d', 0.704, sans)
      text('bisa', 1.297, 0.589, 0.219, '#f9b537', 0.56, sans)
      rect(0.03, 0.284, w - 0.129, 0.167, '#202335')
      text('Cajero Automático', 1.136, 0.32, 0.113, '#ffcc40', 1.584, sans)
      text('24 HORAS', 1.419, 0.092, 0.175, '#10233c', 1.048, sans)
      rect(w - 0.134, 0, 0.134, h, '#4e91a7')
    }
    return
  }
  if (id === 'bisaVidrio') {
    grad(0, 0, w, h, ['#2c363b', '#232a2b', '#344549', '#564f44'])
    for (const y of [0.25, 0.91, 1.54]) rect(0, y, w, 0.596, '#9fa99d6e')
    text('banco', 0.449, 1.74, 0.206, '#0b1b23', 0.735, sans)
    oval(1.197, 1.818, 0.334, 0.213, '#14212d')
    oval(1.197, 1.818, 0.304, 0.194, '#48524e')
    text('bisa', 1.2, 1.761, 0.2, '#13191d', 0.522, sans)
    return
  }
  const side = id === 'bisaLateral'
  const door = (x, y, r, bottom, wooden, entry) => {
    arch(x, bottom, r * 2 + 0.083, y - bottom, '#4d2518')
    arch(x, bottom, r * 2, y - bottom, '#24282c')
    rect(x - r, bottom, 2 * r, y - bottom, '#2c1a14')
    if (entry) {
      grad(
        x - r + 0.05,
        bottom,
        r * 2 - 0.1,
        y - bottom,
        ['#100f14', '#2c2524', '#71695b', '#343332'],
        false,
      )
      rect(x + 0.04, bottom + 0.24, r - 0.099, 1.97, '#414d50')
      rect(x + 0.04, 1.796, r - 0.099, 0.116, '#c2913e')
      grad(x - r, bottom, r * 2, 0.26, ['#292621', '#736657'])
    } else if (wooden) {
      for (const k of [-1, 1]) {
        const centre = x + k * r * 0.49
        grad(
          centre - r * 0.462,
          bottom,
          r * 0.924,
          y - bottom,
          ['#592e19', '#a85732', '#67331e'],
          false,
        )
        for (let j = 0; j < 4; j++) {
          let yy = bottom + 0.096 + (j * (y - bottom - 0.11)) / 4
          rect(centre - r * 0.405, yy, 0.81 * r, (y - bottom - 0.11) / 4 - 0.109, '#3a170f')
          grad(centre - r * 0.383, yy + 0.019, 0.763 * r, (y - bottom - 0.11) / 4 - 0.15, [
            '#7d3e23',
            '#995731',
            '#602d17',
          ])
        }
      }
    }
    oval(x, y + 0.011, r * 0.253, r * 0.189, '#814c33')
  }
  rect(0, 0, w, h, adobe)
  grad(0, 0, w, 0.752, ['#776452', '#aa9377', '#93806b'])
  // Aparejo en rombos de ladrillo visto, con los cuatro ladrillos de la cruz central.
  for (let j = 0; j < 35; j++)
    for (let i = 0; i < Math.ceil(w / 0.134); i++) {
      const x = i * 0.134,
        y = 0.747 + j * 0.131
      if (!side && x > stations[2] - 0.024 && x < stations[3]) continue
      const a = Math.abs((i % 12) - 6),
        b = Math.abs((j % 8) - 4)
      const d = a / 6 + b / 4
      if (Math.abs(d - 1) < 0.174 || a + b === 1 || a + b === 9) {
        rect(x, y, 0.137, 0.132, '#763c29')
        rect(x, y + 0.011, 0.133, 0.118, r() < 0.35 ? '#b65330' : '#be5938')
      }
    }
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 2; i++) {
      const y = 5.79 + j * 0.514 + i * 0.125
      rect(0, y, w, 0.126, '#8c4329')
      rect(0, y + 0.016, w, 0.102, '#bc5936')
      for (let k = i * 0.19; k < w; k += 0.393) rect(k, y, 0.014, 0.114, '#783317')
    }
  const centers = side ? [2] : openings
  for (const [i, x] of centers.entries()) {
    const isEntrance = !side && (i === 2 || i === 4)
    const y = !side && i === 2 ? 3.296 : 3.038,
      rad = !side && i === 2 ? 0.986 : 0.759
    door(x, y, rad, isEntrance ? 0.151 : 0.737, side, isEntrance)
    door(x, 7.884, 0.591, 5.292, true, false)
    rect(x - 0.49, 5.921, 0.984, 1.851, '#242128')
    for (let j = 0; j < 3; j++) rect(x - 0.473 + 0.348 * j, 5.965, 0.241, 1.751, '#38424a')
    for (const k of [-1, 1]) {
      for (let v = -3; v <= 3; v++)
        for (let u = -2; u <= 2; u++)
          if (Math.abs(u) + Math.abs(v) <= 3 && (u === 0 || v === 0 || Math.abs(u) === Math.abs(v)))
            rect(x + 1.358 * k + 0.103 * u, 8.33 + 0.101 * v, 0.1, 0.093, clay)
    }
    grad(x - 1.397, 2.986, 2.79, 1.613, ['#40231100', '#36150629', '#411b0b02'])
  }
  if (!side) {
    const x = stations[3] + 0.048,
      y = 4.146
    oval(x, y, 1.168, 0.77, '#1e2230')
    oval(x, y, 1.104, 0.723, '#d1a34c')
    oval(x, y, 1.043, 0.68, '#1a2a4a')
    text('bisa', x + 0.024, y - 0.368, 1.126, '#191220', 1.641, sans)
    text('bisa', x, y - 0.31, 1.126, '#dfac54', 1.641, sans)
  }
  for (const y of [5.16, 9.98]) grad(0, y - 1.01, w, 1.04, ['#39201a00', '#351c1029', '#42241383'])
  for (let j = 0; j < 4870; j++)
    rect(r() * w, r() * h, r() * 0.033, r() * 0.087, j % 2 ? '#41190919' : '#e6b77325')
}

export function bisaDetails({
  b,
  wire,
  quad,
  surface,
  width,
  side,
  arch,
  scroll,
  band,
  lateralEnd,
}) {
  // El segundo tramo de La Plata sólo lleva los dos últimos ejes.
  const n = lateralEnd ? 2 : side ? 4 : 5,
    unit = width / n
  // Las molduras siguen a la pintura, que se reparte a lo ancho de la pared.
  const enPared = (v) => (v * width) / 20
  const rows = side
    ? Array.from({ length: n }, (_, i) => unit * (i + 0.5))
    : openings.map((v) => (v * width) / largoBisa)
  const cross = side
    ? Array.from({ length: n + 1 }, (_, i) => unit * i)
    : stations.map((v) => (v * width) / largoBisa)
  const ink = 0x331e17,
    cream = 0xf7eed6
  const cap = side ? 3.1 : enPared(14.11)
  const a = side ? -0.971 : cap,
    z = side ? cap : width + 0.972
  if (side) {
    for (let i = 0; i < n; i++) surface('bisaLateral', i * unit, 0.01, 0, (i + 1) * unit, 9.98)
  }
  function fan(x, y, r, high) {
    const p = (t, r, d) => [x + r * Math.cos(t), y + r * Math.sin(t), d]
    for (let j = 0; j < 11; j++) {
      const t = (pi * j) / 11,
        g = (pi * (j + 1)) / 11
      const extra = high ? 0.328 : j % 2 ? 0.452 : 0.344
      const col = high ? [0xb0482d, 0xb64b2d, 0xae4129][j % 3] : pillars[j % 5]
      quad(
        p(t, r, 0.16),
        p(g - 0.008, r, 0.16),
        p(g - 0.008, r + extra, 0.16),
        p(t, r + extra, 0.16),
        col,
      )
      quad(p(t, r, 0.16), p(g, r, 0.16), p(g, r, 0.003), p(t, r, 0.003), high ? walnut : 0x654833)
      quad(
        p(t, r + extra, 0.16),
        p(g, r + extra, 0.16),
        p(g, r + extra, 0),
        p(t, r + extra, 0),
        col,
      )
    }
    arch(x, y, 0.051, r - 0.045, 0.061, meranti)
    b(x, y, 0.041, 2 * r, 0.074, 0.084, walnut)
    for (let j = 1; j < 10; j++)
      wire(p((pi * j) / 10, r * 0.159, 0.049), p((pi * j) / 10, r - 0.018, 0.049), 0.024, iron)
    arch(x, y, 0.06, 0.19, 0.031, iron)
    b(x, y + r + 0.233, 0.178, 0.157, 0.36, 0.058, 0x997352)
  }
  for (const [i, x] of rows.entries()) {
    if (lateralEnd && i > 1) break
    const entry = !side && i === 2,
      atm = !side && i === 4,
      door = entry || atm || (side && (i === 0 || i === 2 || (lateralEnd && i === 1)))
    const r = entry ? 0.986 : 0.759,
      y = entry ? 3.296 : 3.038
    const step = door ? 0.149 : 0.748
    fan(x, y, r, false)
    for (const k of [-1, 1]) {
      const count = door ? 8 : 6
      for (let j = 0; j < count; j++) {
        const dy = (y - step) / count,
          sw = j % 2 ? 0.407 : 0.328
        b(
          x + k * (r + sw / 2),
          y - (j + 0.5) * dy,
          0.081,
          sw,
          dy - 0.016,
          0.179,
          pillars[(j + 2 * i) % 5],
        )
      }
      b(x + k * (r - 0.04), y * 0.5 + step / 2, 0.048, 0.076, y - step, 0.128, walnut)
    }
    if (!door) {
      surface('bisaVidrio', x - r + 0.056, 0.758, 0.026, x + r - 0.056, y - 0.039)
      b(x, 0.711, 0.091, 2 * r + 0.1, 0.098, 0.279, 0x997e62)
    } else if (side) {
      for (const k of [-1, 1]) b(x + k * 0.07, 1.407, 0.052, 0.04, 0.37, 0.092, 0x9b835c)
    }
    if (!side || i % 2 === 0) {
      fan(x, 7.884, 0.596, true)
      for (const k of [-1, 1]) {
        b(x + k * 0.569, 6.578, 0.089, 0.084, 2.614, 0.18, walnut)
        b(x + k * 0.574, 7.054, 0.158, 0.12, 1.48, 0.109, meranti)
        const d = i % 2 ? 0.339 : 0.295
        quad(
          [x + k * 0.6, 6.521, 0.129],
          [x + k * 0.997, 6.521, d],
          [x + k * 0.997, 7.906, d],
          [x + k * 0.6, 7.906, 0.129],
          walnut,
        )
        b(x + k * 0.997, 7.19, d, 0.061, 1.469, 0.078, meranti)
        b(x + k * 0.173, 6.864, 0.04, 0.042, 1.926, 0.083, meranti)
      }
    }
    if (!side && i === 2) {
      for (const k of [-1, 1]) {
        const a = x + k * 0.416
        wire([a, 1.192, 0.061], [a, 0.966, 1.412], 0.044, 0xbabbb7)
        for (const z of [0.181, 1.351]) b(a, 0.6 - z * 0.167, z, 0.046, 1.13, 0.043, 0xa3a3a2)
      }
      quad(
        [x - 0.46, 0.386, 0],
        [x + 0.46, 0.386, 0],
        [x + 0.46, 0.122, 1.56],
        [x - 0.46, 0.122, 1.56],
        0xbfb9ae,
      )
      for (let i = 0; i < 4; i++)
        b(x, 0.354 - i * 0.059, 0.22 + 0.352 * i, 0.877, 0.012, 0.079, 0x2e2c2a)
    }
  }
  for (const [i, x] of cross.entries()) {
    if (lateralEnd && i > 2) break
    for (let j = 0; j < 23; j++) {
      const y = 0.905 + j * 0.389
      if (y < 5.14 && i === 3 && !side && y > 3.34) continue
      if (y > 5.2 && side) continue
      b(
        x === 0 ? 0.168 : x >= width - 0.12 ? width - 0.168 : x,
        y,
        0.058,
        j % 2 ? 0.413 : 0.344,
        0.381,
        0.134,
        pillars[(j + i) % 5],
      )
    }
    if (!side && x > 0 && x < width) {
      b(x, 4.798, 0.43, 1.16, 0.06, 0.076, cream)
      for (const s of [-1, 1])
        wire([x + s * 0.435, 4.8, 0.421], [x + s * 0.435, 5.172, 0.515], 0.021, iron)
    }
  }
  const ledge = (x0, x1, d) => {
    const m = (x0 + x1) * 0.5
    for (const [y, dy, dz, col] of [
      [5.052, 0.217, d, meranti],
      [5.167, 0.058, d + 0.042, ink],
      [5.005, 0.035, d + 0.062, walnut],
      [4.878, 0.06, d - 0.06, walnut],
    ])
      b(m, y, dz / 2, x1 - x0, dy, dz, col)
    for (let j = x0 + 0.06; j < x1; j += 0.128) b(j, 4.92, d - 0.072, 0.063, 0.09, 0.146, ink)
  }
  const railing = (x0, x1, d) => {
    const m = (x0 + x1) / 2
    b(m, 6.332, d, x1 - x0, 0.093, 0.136, walnut)
    b(m, 5.276, d, x1 - x0, 0.07, 0.101, walnut)
    const n = Math.round((x1 - x0) / 0.209),
      dx = (x1 - x0) / n
    for (let j = 0; j < n; j++) {
      const x = x0 + dx * j
      b(x, 5.807, d, 0.027, 0.991, 0.028, iron)
      const d2 = d + 0.009
      arch(x + dx / 2, 6.078, d2, dx * 0.434, 0.02, iron)
      for (let k = 0; k < 7; k++) {
        const p = (a) => [x + dx / 2 + 0.086 * Math.cos(a), 5.487 - 0.118 * Math.sin(a), d2]
        wire(p((k * pi) / 7), p(((k + 1) * pi) / 7), 0.021, iron)
      }
      if (j % 2 === 0) scroll(x + 0.091, 5.797, d2, 0.069, 0.065, 0.016, iron)
      if (j % 12 === 0) b(x, 5.786, d, 0.107, 1.083, 0.116, walnut)
    }
  }
  if (!lateralEnd) {
    if (!side) {
      ledge(0.046, cap, 1.014)
      railing(0.062, cap, 0.937)
    } else
      for (const x of rows.slice(1)) {
        ledge(x - 0.849, x + 0.849, 0.472)
        railing(x - 0.824, x + 0.824, 0.446)
      }
    // El mirador de las dos calles comparte el montante exterior de esquina.
    ledge(a, z, 1.044)
    const per = side ? 4 : 7,
      dx = (z - a) / per
    for (let j = 0; j < per; j++) {
      const x = a + j * dx,
        l = x + dx * 0.5
      b(l, 5.882, 0.924, dx, 1.399, 0.152, meranti)
      b(l, 5.872, 1.005, dx - 0.146, 1.105, 0.055, walnut)
      b(l, 5.871, 1.037, dx - 0.189, 1.055, 0.037, 0x80442a)
      for (const k of [-1, 0, 1])
        b(l + k * 0.161, 5.859, 1.066, 0.056, k ? 0.387 : 0.731, 0.052, ink)
      surface(j % 3 === 0 ? 'persiana' : 'vidrio', x, 6.55, 0.951, x + dx, 9.442)
      b(l, 8.013, 0.966, 0.038, 2.977, 0.047, walnut)
      for (let k = 1; k < 5; k++) b(l, 6.55 + k * 0.579, 0.981, dx, 0.049, 0.05, walnut)
    }
    for (let j = 0; j <= per; j++) b(a + dx * j, 7.407, 1.014, 0.113, 4.443, 0.161, walnut)
    for (const y of [6.508, 6.608, 9.433]) b((a + z) / 2, y, 1.019, z - a, 0.076, 0.187, meranti)
    const end = side ? z : a
    surface('persiana', end, 6.563, 0.01, end, 9.372, 0.965)
    for (let j = 0; j < 6; j++) b(end, 6.561 + j * 0.557, 0.486, 0.093, 0.044, 0.97, walnut)
  }

  const roofEnd = width,
    roofStart = side && !lateralEnd ? -1.091 : 0
  for (const [y, dy, d, col] of [
    [9.549, 0.191, 1.28, walnut],
    [9.651, 0.063, 1.387, meranti],
    [9.719, 0.085, 1.428, ink],
    [9.816, 0.133, 1.493, meranti],
  ]) {
    const xx = side ? roofEnd : roofEnd + d
    b((xx + roofStart) / 2, y, d * 0.399, xx - roofStart, dy, d * 1.21, col)
  }
  for (let k = roofStart; k < roofEnd; k += 0.169) b(k, 9.593, 1.34, 0.073, 0.101, 0.118, ink)
  // Limatesa y dos aguas principales de la cubierta.
  const tile = 0xae6743
  const roof = side
    ? [
        [roofStart, 9.912, 1.418],
        [roofEnd, 9.912, 1.418],
        [roofEnd, 11.954, -5.945],
        [lateralEnd ? 0 : 6.196, 11.954, -5.945],
      ]
    : [
        [0, 9.913, 1.486],
        [width + 1.45, 9.913, 1.486],
        [width - 6.014, 11.936, -5.953],
        [0, 11.936, -5.953],
      ]
  quad(...roof, tile)
  if (side) {
    // El faldón que da al patio y, donde acaba la casa, el hastial. Sin ellos
    // la cubierta de La Plata era una lámina suelta sobre las casas vecinas.
    const inicio = lateralEnd ? 0 : 6.196
    quad([roofEnd, 11.954, -5.945], [inicio, 11.954, -5.945], [inicio, 9.95, -7.45], [roofEnd, 9.95, -7.45], 0x884631)
    if (lateralEnd) quad([roofEnd, 9.9, 1.2], [roofEnd, 9.9, -7.45], [roofEnd, 11.94, -5.945], [roofEnd, 11.94, -5.945], cream)
  }
  if (!side) {
    for (let k = 0.054; k < width + 1.47; k += 0.182) {
      const v = Math.min(1, (width + 1.47 - k) / 7.48)
      wire(
        [k, 9.928, 1.487],
        [k, 9.928 + 2.02 * v, 1.487 - v * 7.431],
        0.036,
        k % 0.44 < 0.23 ? 0xbc7851 : 0xc07b57,
      )
    }
    quad(
      [0, 11.94, -5.951],
      [width - 6, 11.94, -5.951],
      [width - 6, 9.996, -14],
      [0, 9.996, -14],
      0x884631,
    )
    for (const x of [2.499, 6.61, 11.15].map(enPared)) {
      wire([x, 9.483, 0.279], [x, 9.18, 2.37], 0.078, iron)
      wire([x, 9.207, 2.329], [x, 9.73, 1.37], 0.031, iron)
    }
    for (let k = 0; k < 2; k++) {
      const x = enPared(8.079 + k * 3.865)
      wire([x, 6.141, 0.911], [x, 8.736, 2.371], 0.039, iron)
      for (let j = 0; j < 6; j++) {
        const p = (i, y) => [
          x + i * 0.084 + Math.sin(y * 0.92) * i * 0.026,
          8.701 - 0.33 * y - 0.372 * i,
          2.359 + 0.34 * i + 0.308 * Math.sin(0.985 * i - y * 0.13),
        ]
        for (let i = 0; i < 4; i++)
          quad(
            p(i, j),
            p(i + 1, j),
            p(i + 1, j + 1),
            p(i, j + 1),
            !k ? 0x87202d : [0xc22029, 0xe6b82b, 0x087450][Math.floor(j / 2)],
          )
      }
    }
    // Semáforo orientado hacia el cruce. El brazo se curva sobre la calzada.
    const poste = enPared(17.419)
    b(poste, 2.385, 1.205, 0.103, 4.791, 0.108, 0x204334)
    let last = [poste, 4.761, 1.205]
    for (let j = 1; j <= 12; j++) {
      const t = (j * pi) / 24,
        next = [poste, 4.766 + 1.506 * Math.sin(t), 2.712 - 1.506 * Math.cos(t)]
      wire(last, next, 0.085, 0x244335)
      last = next
    }
    wire(last, [poste, 6.27, 5.51], 0.082, 0x294637)
    for (const [y, d] of [
      [3.29, 1.502],
      [5.765, 5.261],
    ]) {
      b(poste - 0.011, y, d, 0.35, 1.155, 0.419, 0x172425)
      for (let n = 0; n < 3; n++) {
        const light = y + 0.36 - 0.36 * n
        for (let i = 0; i < 14; i++) {
          const p = (j, x, r) => [
            x,
            light + r * Math.sin((j * pi) / 7),
            d + r * Math.cos((j * pi) / 7),
          ]
          quad(
            p(0, poste + 0.177, 0),
            p(i, poste + 0.177, 0.132),
            p(i + 1, poste + 0.177, 0.132),
            p(0, poste + 0.177, 0),
            [0x632424, 0x574328, 0x12d39c][n],
          )
          quad(
            p(0, poste - 0.202, 0),
            p(i, poste - 0.202, 0.132),
            p(i + 1, poste - 0.202, 0.132),
            p(0, poste - 0.202, 0),
            [0x431c1b, 0x432c1f, 0x118472][n],
          )
          if (i < 7)
            quad(
              p(i, poste + 0.177, 0.152),
              p(i + 1, poste + 0.177, 0.152),
              p(i + 1, poste + 0.349, 0.152),
              p(i, poste + 0.349, 0.152),
              iron,
            )
        }
      }
    }
    // El paño de la ochava queda libre para el letrero del cajero.
    const cajero = enPared(18.455)
    b(cajero, 4.418, 0.784, 0.179, 0.879, 1.588, 0x3d7786)
    for (const s of [-1, 1]) {
      const x = cajero + s * 0.102
      surface('bisaRotulo', x, 3.994, s < 0 ? 0.004 : 1.574, x, 4.85, s < 0 ? 1.574 : 0.004)
    }
  } else if (!lateralEnd) {
    b(9.288, 4.209, 0.997, 0.119, 0.848, 1.946, 0x545660)
    wire([9.288, 4.603, 1.753], [9.288, 5.381, 0.01], 0.024, iron)
    for (const s of [-1, 1]) {
      const x = 9.288 + s * 0.065
      surface('envio', x, 3.807, s < 0 ? 0.058 : 1.971, x, 4.613, s < 0 ? 1.971 : 0.058)
    }
  }
}
