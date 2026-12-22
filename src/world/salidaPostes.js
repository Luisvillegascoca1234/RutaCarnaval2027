import * as T from 'three'
import { lazyCanvasTexture } from './gpuMemory'
import { sample } from './path'

// East pavement, starting at Héroes del Chaco. The pole locations are
// estimates from street views 1–9. Group all parallel wire spans in one mesh.
const { sin, cos, PI } = Math
const iron = 0x454444,
  cable = 0x302c2a,
  nut = 0x817366
const pale = 0xd0c7b8,
  shade = 0x736d66,
  red = 0xb4594f
const sides = [-1, 1]
const stations = [2.42, 36, 56, 83, 120, 148]
const lampAt = [20, 76, 112, 152.6]

function sag({ beam }, a, b, drop, r = 0.012, n = 10, sway = 0, c = cable) {
  let prev = a
  for (let j = 1; j <= n; j++) {
    const u = j / n,
      curve = 4 * u * (1 - u)
    const p = [
      a[0] + (b[0] - a[0]) * u + sway * curve,
      a[1] + (b[1] - a[1]) * u - drop * curve,
      a[2] + (b[2] - a[2]) * u,
    ]
    beam(c, prev, p, r, 4)
    prev = p
  }
}

function powerLine(b, block, origin) {
  const { round, beam, box } = b
  // Use the road frame at each mast, even where the axis changes direction.
  const at = (m, offset = 5.7) => {
    const p = sample(m)
    const dx = p.x - origin.x + offset * cos(p.yaw),
      dz = p.z - origin.z - offset * sin(p.yaw)
    return [dx * cos(origin.yaw) - dz * sin(origin.yaw), dx * sin(origin.yaw) + dz * cos(origin.yaw)]
  }
  function bind(x, y, z, r) {
    round(iron, x, y, z, r, 0.043, r, 10)
    box(nut, x - r, y, z, 0.042, 0.074, 0.091)
  }
  function loop(x, y, z, r, n = 10) {
    for (let k = 0; k < n; k++) {
      const pt = (u) => [x, y + r * cos((u * 2 * PI) / n), z + r * sin((u * 2 * PI) / n)]
      beam(cable, pt(k), pt(k + 1), 0.014, 4)
    }
  }
  function insulator(x, y, z) {
    round(nut, x, y + 0.076, z, 0.018, 0.148)
    for (let i = 0; i < 3; i++) round(0x6d584b, x, y + 0.086 + 0.04 * i, z, 0.054, 0.037, 0.037, 7)
    round(0x9e8b72, x, y + 0.207, z, 0.032, 0.069)
  }
  // Separate concrete masts for the service wiring and high three-wire line.
  for (const [i, m] of stations.entries()) {
    const [x, z] = at(m),
      wood = i === 0 || i === 3
    const top = [6.06, 7.96, 8.03, 7.69, 8.31, 11.33][i]
    const r = wood ? 0.086 : 0.158
    const paint = wood ? 0x725746 : i === 1 ? 0xbdb9b2 : 0xa49c91
    round(paint, x, top / 2, z, r, top, r * 0.617, 11)
    round(wood ? 0x4c3f36 : 0x847f75, x, 0.344, z, r + 0.011, 0.687, r * 0.957, 11)
    round(shade, x, 0.098, z, r + 0.03, 0.196, r + 0.022, 11)
    block(x, z, r + 0.026)
    for (const h of [3.53, 4.76, 5.39, 5.611, 6.32, 6.39])
      if (h < top) bind(x, h, z, r * (1 - (0.383 * h) / top) + 0.006)
    for (let j = 0; j < 9; j++) {
      const h = 0.505 + j * 0.695
      if (h > top) break
      box(wood ? 0x56453a : 0x746f6c, x - r * (1 - (0.383 * h) / top), h, z, 0.013, 0.039, 0.033)
    }
    if (i < 5) {
      beam(iron, [x, top - 0.61, z], [x - 0.326, top - 0.61, z], 0.032)
      beam(iron, [x, top - 0.824, z], [x - 0.272, top - 0.61, z], 0.021)
      insulator(x - 0.258, top - 0.61, z)
      bind(x, top - 0.622, z, r * 0.762)
      box(iron, x - 0.108, 5.597, z, 0.062, 0.29, 0.404)
      for (let j = -1; j <= 1; j++) box(shade, x - 0.165, 5.599, z + j * 0.142, 0.047, 0.261, 0.079)
    }
    if (i === 0 || i === 1 || i === 3 || i === 5) {
      loop(x - 0.196, 5.539, z + 0.287, 0.235)
      loop(x - 0.185, 5.521, z + 0.27, 0.201)
      loop(x - 0.229, 5.492, z + 0.282, 0.173)
      sag(
        b,
        [x - 0.179, 5.52, z + 0.287],
        [x - 0.136, Math.min(top - 0.14, 6.41), z],
        0.157,
        0.015,
        6,
        -0.112,
      )
      box(0x57585a, x - 0.097, 5.031, z - 0.061, 0.181, 0.342, 0.197)
      box(0x807f79, x - 0.194, 5.021, z - 0.061, 0.021, 0.26, 0.179)
    }
    if (i === 5) {
      for (const s of sides) {
        box(0x6f5b45, x, 11.136, z + s * 0.136, 2.203, 0.124, 0.113)
        beam(iron, [x, 10.433, z + s * 0.136], [x + s * 0.759, 11.096, z + s * 0.136], 0.027)
        insulator(x + 0.819 * s, 11.191, z + s * 0.13)
        bind(x, 10.41, z, 0.119)
        round(0x928e83, x + 0.393 * s, 8.861, z, 0.31, 0.983, 0.31, 14)
        round(0x575451, x + 0.393 * s, 8.347, z, 0.271, 0.085, 0.271, 12)
        for (const h of [8.431, 9.251, 9.411])
          round(0xa4a298, x + 0.393 * s, h, z, 0.337, 0.066, 0.337, 14)
        for (const v of sides) insulator(x + 0.393 * s, 9.399, z + 0.127 * v)
        sag(
          b,
          [x + 0.819 * s, 11.394, z + 0.136 * s],
          [x + 0.393 * s, 9.603, z + 0.127],
          0.375,
          0.014,
          9,
          0.278 * s,
        )
        sag(b, [x + 0.393 * s, 9.603, z - 0.127], [x, 8.27, z - 0.113], 0.764, 0.017, 8, 0.35 * s)
      }
      insulator(x, 11.31, z)
      for (const y of [8.36, 9.318]) box(iron, x, y, z, 1.396, 0.128, 0.235)
      for (let j = 0; j < 3; j++) {
        const a = x + 0.283 - 0.191 * j
        beam(iron, [x, 10.417, z], [a, 10.413, z + 0.382], 0.047)
        insulator(a, 10.411, z + 0.382)
      }
    }
  }
  const spans = [-16, ...stations]
  for (let i = 1; i < spans.length; i++) {
    const from = spans[i - 1],
      to = spans[i]
    const [x1, z1] = at(from),
      [x2, z2] = at(to)
    const heights = [7.88, 6.06, 7.96, 8.03, 7.69, 8.31, 11.33]
    for (const [j, y] of [3.584, 5.481, 5.602, 5.715, 6.297, 6.395, 0].entries()) {
      const high = !y
      const f = high ? -0.25 : -0.149 - 0.039 * (j % 2)
      const u = i === 2 && y > 5.95 ? y - 0.45 : high ? heights[i - 1] - 0.395 : y
      const v = i === 1 && y > 5.95 ? y - 0.45 : high ? heights[i] - 0.395 : y
      sag(
        b,
        [x1 + f, u, z1],
        [x2 + f, v, z2],
        ((0.276 + 0.094 * sin(1.621 * i + j)) * (to - from)) / 25,
        j === 2 ? 0.019 : j === 0 ? 0.008 : 0.011,
        9,
        0.031 * (j - 2),
      )
    }
    if (from >= 0) {
      const [a, d] = at(to - 5.65, 8.41)
      const [e, k] = at(to + 4.38, 8.47)
      for (const j of [0, 1])
        sag(
          b,
          [x2 - 0.081, 5.657 + j * 0.564, z2],
          j ? [a, 5.25, d] : [e, 4.66, k],
          0.512,
          0.011,
          6,
          0.107 * j,
        )
    }
  }
  // A few service drops are visible above the roofs towards the intersecting street.
  for (const m of [36, 56, 120, 148]) {
    const [x, z] = at(m),
      [a, d] = at(m - 2.94, -10.62)
    if (m > 36) {
      round(0x625043, a, 3.15, d, 0.077, 6.3, 0.059, 8)
      block(a, d, 0.1)
    }
    sag(b, [x, m === 148 ? 10.83 : 7.447, z], [a, 6.25, d], 0.721, 0.011, 13)
  }
  const [a, d] = at(148),
    [x, z] = at(173.39)
  round(0x85735b, x, 5.486, z, 0.136, 10.972, 0.088, 9)
  box(0x756350, x, 10.78, z, 2.069, 0.15, 0.171)
  block(x, z, 0.145)
  for (const s of [-1, 0, 1]) {
    insulator(x + s * 0.821, 10.84, z)
    sag(
      b,
      [a + s * 0.819, s === 0 ? 11.51 : 11.392, d],
      [x + s * 0.821, 11.05, z],
      0.541,
      0.014,
      10,
      -0.084,
    )
    const [v, w] = at(172.5, 10.55)
    sag(b, [x + s * 0.821, 11.05, z], [v, 6.17, w + s * 0.68], 0.619, 0.014, 9, -0.107)
  }
  for (let j = 0; j < 3; j++)
    sag(
      b,
      [a - 0.167, 7.511 + 0.119 * j, d],
      [x - 0.106, 7.668 + 0.107 * j, z],
      0.356 + 0.042 * j,
      0.011,
    )
  // Striped marker beside the return of the cobbled cross street in view 3.
  const [marker, d0] = at(49.39, 5.437)
  round(0x2c3033, marker, 1.085, d0, 0.034, 2.17, 0.034, 10)
  for (let k = 0; k < 7; k++) {
    const y = 0.199 + 0.31 * k
    const p = (t) => [marker + 0.031 * cos(2 * PI * t), y + t * 0.087, d0 + 0.031 * sin(2 * PI * t)]
    for (let i = 0; i < 12; i++) {
      const a = p(i / 12),
        c = p((i + 1) / 12)
      for (let j = 0; j < 4; j++)
        beam(0xd1a448, [a[0], a[1] + j * 0.022, a[2]], [c[0], c[1] + j * 0.022, c[2]], 0.012, 4)
    }
  }
  block(marker, d0, 0.059)
  // Metal guard beside the small sapling opposite the crossing.
  const [cage, u] = at(55.05, 5.519)
  for (const a of sides)
    for (const s of sides) {
      box(0x68736f, cage + s * 0.392, 0.532, u + a * 0.395, 0.038, 0.967, 0.039)
    }
  for (const y of [0.126, 0.588, 0.938])
    for (const v of sides) {
      box(0x68736f, cage, y, u + 0.392 * v, 0.795, 0.034, 0.031)
      box(0x68736f, cage + 0.392 * v, y, u, 0.034, 0.034, 0.795)
    }
  for (let j = -3; j <= 3; j++)
    for (const v of sides) {
      box(0x636b65, cage + 0.099 * j, 0.551, u + 0.392 * v, 0.014, 0.793, 0.017)
      box(0x636b65, cage + 0.392 * v, 0.551, u + 0.099 * j, 0.017, 0.793, 0.014)
    }
  box(0x574331, cage, 0.129, u, 0.74, 0.038, 0.714)
  block(cage, u, 0.399)
  // Slender red lamps on the east side only. The opposite side follows the rails.
  for (const m of lampAt) {
    const [x, z] = at(m, 5.25),
      bent = m === 152.6
    const tint = bent ? 0x51473b : red
    round(0x80645a, x, 0.102, z, 0.128, 0.203, 0.106, 9)
    round(tint, x, 1.51, z, 0.083, 2.82, 0.072, 10)
    round(tint, x, 5.773, z, 0.067, 5.786, 0.039, 9)
    for (let j = 0; j < 17; j++) {
      const angle = 3.442 * j,
        h = 0.174 + 0.151 * j
      box(
        j % 2 ? 0x8c6a5e : 0xae7458,
        x + 0.077 * cos(angle),
        h,
        z + 0.077 * sin(angle),
        0.013,
        0.047 + 0.023 * sin(j),
        0.026,
        0,
        -angle,
      )
    }
    for (const h of [0.386, 2.752, 2.856]) bind(x, h, z, h < 1 ? 0.091 : 0.077)
    block(x, z, 0.092)
    const lift = m === 20 ? 4.32 : 0
    if (lift) round(tint, x, 8.655 + lift * 0.5, z, 0.043, lift, 0.032, 9)
    if (bent) {
      beam(tint, [x, 8.595, z], [x - 0.126, 8.772, z], 0.041)
      beam(tint, [x - 0.126, 8.772, z], [x - 0.55, 8.917, z], 0.039)
    } else beam(tint, [x, 8.632 + lift, z], [x - 0.545, 8.772 + lift, z], 0.043)
    const h = bent ? 9.066 : 8.903 + lift
    beam(tint, [x - 0.525, h - 0.141, z], [x - 1.348, h, z], 0.039)
    box(0xb8b2a4, x - 1.515, h, z, 0.749, 0.125, 0.288, 0, 0, -0.107)
    box(0xddd7c1, x - 1.657, h + 0.064, z, 0.466, 0.102, 0.26, 0, 0, -0.082)
    box(0x685d54, x - 1.637, h - 0.068, z, 0.471, 0.071, 0.234)
    b.orb(0xf1e5c9, x - 1.677, h - 0.111, z, 0.219, 0.061, 0.103)
  }
}

// The five metal panels over the approach are present in the historic view
// of Héroes del Chaco. Recreate the lettering and pictograms locally.
function signFace(w, h) {
  const map = lazyCanvasTexture(
    () => {
      const canvas = document.createElement('canvas')
      canvas.width = 2048
      canvas.height = 256
      const c = canvas.getContext('2d')
  const chalk = '#fffcf3',
    ink = '#272429'
  const gradient = c.createLinearGradient(0, 0, 0, 256)
  gradient.addColorStop(0, '#158975')
  gradient.addColorStop(0.56, '#058777')
  gradient.addColorStop(1, '#077467')
  c.fillStyle = '#525c5d'
  c.fillRect(0, 0, 2048, 256)
  function words(line, x, y, sz, width, align = 'center', color = chalk) {
    c.fillStyle = color
    c.textAlign = align
    c.textBaseline = 'middle'
    c.font = 'bold ' + sz + 'px Arial'
    c.fillText(line, x, y, width)
  }
  function poly(points, fill) {
    c.beginPath()
    for (const [u, v] of points) c.lineTo(u, v)
    c.closePath()
    c.fillStyle = fill
    c.fill()
  }
  const ranges = [0, 512, 768, 1280, 1536, 2048]
  for (let j = 0; j < 5; j++) {
    const x = ranges[j],
      width = ranges[j + 1] - x
    c.fillStyle = [gradient, '#f4d895', gradient, '#f3f3ec', gradient][j]
    c.fillRect(x + 2, 1, width - 4, 254)
    c.strokeStyle = j === 1 ? ink : j === 3 ? '#675c52' : chalk
    c.lineWidth = j === 1 ? 4 : 6
    c.strokeRect(x + 8, 7, width - 16, 242)
  }
  function turn(x, s) {
    c.save()
    c.translate(x, 0)
    c.scale(s, 1)
    c.fillStyle = chalk
    const p = new Path2D(
      'M108 220L108 166Q108 122 66 91 L46 118 L13 29 L110 36 L91 58 Q150 99 150 168 L150 220Z',
    )
    c.fill(p)
    c.restore()
  }
  turn(6, 1)
  turn(2042, -1)
  const left = ['TERMINAL DE BUSES', 'AVENIDA TACNA', 'CIRCUNVALACION', 'AEROPUERTO']
  const right = [
    'AV. SARGENTO FLORES',
    'POLICLINICA 10 DE FEBRERO',
    'CANCHA ORURO ROYAL',
    'BARRIOS MINEROS',
  ]
  for (let j = 0; j < 4; j++) {
    words(left[j], 490, 48 + j * 54, 49, 324, 'right')
    words(right[j], 1555, 48 + j * 54, 48, 338, 'left')
  }
  for (const s of sides)
    poly(
      [
        [522, 128 + s * 116],
        [640, 128 + s * 39],
        [758, 128 + s * 116],
      ],
      ink,
    )
  words('4.5m', 640, 130, 78, 217, 'center', ink)
  words('AV. 6 DE AGOSTO', 1024, 46, 50, 436)
  words('ESTACION DE FFCC', 1024, 98, 50, 439)
  words('TERMINAL DE BUSES', 791, 156, 42, 171, 'left')
  words('AEROPUERTO', 791, 211, 44, 171, 'left')
  words('AV. VILLARROEL', 1259, 148, 38, 158, 'right')
  words('HOSPITAL MATERNO', 1259, 189, 36, 169, 'right')
  words('INFANTIL', 1259, 224, 34, 149, 'right')
  c.strokeStyle = chalk
  c.lineWidth = 12
  c.beginPath()
  c.arc(1027, 185, 36, 0, 2 * PI)
  c.stroke()
  for (const a of [0, PI, -PI / 2]) {
    c.save()
    c.translate(1027, 185)
    c.rotate(a)
    poly(
      [
        [37, -7],
        [52, -7],
        [52, -15],
        [72, 0],
        [52, 15],
        [52, 7],
        [37, 7],
      ],
      chalk,
    )
    c.restore()
  }
  c.strokeStyle = '#a51f2c'
  c.lineWidth = 14
  c.fillStyle = '#302c30'
  c.beginPath()
  c.arc(1408, 92, 68, 0, 2 * PI)
  c.stroke()
  c.fillRect(1354, 69, 63, 35)
  c.fillRect(1420, 79, 25, 26)
  c.fillRect(1444, 89, 14, 17)
  for (const x of [1369, 1398, 1438]) {
    c.beginPath()
    c.arc(x, 109, 9, 0, PI * 2)
    c.fill()
  }
  c.beginPath()
  c.moveTo(1359, 141)
  c.lineTo(1458, 43)
  c.stroke()
  // The secondary wording is too soft to read reliably in the panorama.
  for (let j = 0; j < 4; j++) {
    c.fillStyle = '#b7b7b0'
    c.fillRect(1327 + (j % 2) * 12, 179 + j * 16, 162 - 24 * (j % 2), 5)
  }
  for (const x of [16, 496, 528, 752, 784, 1264, 1296, 1520, 1552, 2032]) {
    for (const y of [16, 240]) {
      c.fillStyle = '#697f7a'
      c.beginPath()
      c.arc(x, y, 3.11, 0, 2 * PI)
      c.fill()
    }
  }
      return canvas
    },
    (tex) => {
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 8
    },
  )
  const mesh = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshLambertMaterial({ map, emissive: 0x10110b }),
  )
  mesh.rotation.y = PI
  mesh.receiveShadow = true
  return mesh
}
function gantry(place) {
  const a = 5.293,
    b = -8.647,
    x = (a + b) / 2,
    h = 5.806,
    w = 8.874,
    depth = 0.165
  const frame = place(
    sample(159.108),
    ({ box, round, beam }) => {
      for (const s of [a, b]) {
        round(0x9a9994, s, 0.126, 0, 0.193, 0.249, 0.185, 13)
        round(0xb6bab8, s, 3.358, 0, 0.117, 6.673, 0.088, 12)
        round(0xe0dcd2, s, 6.685, 0, 0.094, 0.056, 0.086, 12)
        const side = s === a ? -1 : 1
        beam(shade, [s, 4.95, 0], [s + 0.484 * side, 5.35, 0], 0.044)
        for (const y of [h - 0.472, h + 0.472]) {
          round(0x969a98, s, y, 0, 0.124, 0.181, 0.124, 10)
          box(pale, s + side * 0.123, y, 0, 0.251, 0.171, 0.152)
          for (const v of sides) box(shade, s + side * 0.183, y + 0.041 * v, -0.077, 0.032, 0.033, 0.032)
        }
        for (let j = 0; j < 3; j++) {
          const u = s + side * (0.118 + 0.804 * j)
          beam(0xdededa, [u, h - 0.481, 0], [u + 0.793 * side, h + 0.481, 0], 0.041)
          beam(0xc1c2bf, [u, h - 0.481, 0], [u, h + 0.481, 0], 0.039)
        }
      }
      for (const s of sides) {
        beam(0xdfded6, [a, h + s * 0.478, 0], [b, h + s * 0.478, 0], 0.048, 9)
        beam(0xa8aeac, [a, h + s * 0.478, depth], [b, h + s * 0.478, depth], 0.035, 8)
        for (let i = 0; i < 13; i++) {
          const u = a - 0.109 - ((a - b - 0.218) * i) / 12
          beam(shade, [u, h + s * 0.478, -0.036], [u, h + s * 0.478, depth + 0.022], 0.021)
        }
      }
      const widths = [2, 1, 2, 1, 2]
      let u = x + w / 2
      for (const unit of widths) {
        const length = (unit * w) / 8
        box(0x999e9c, u - length / 2, h, -0.078, length - 0.009, 1.137, 0.103)
        box(0xe8e6df, u - length / 2, h + 0.56, -0.12, length - 0.009, 0.046, 0.054)
        for (const s of sides)
          box(0x848d8b, u - length / 2 + s * length * 0.399, h, 0.061, 0.057, 1.144, 0.077)
        u -= length
      }
    },
    240,
    true,
  )
  frame.name = 'Villarroel · pórtico de orientación'
  frame.userData.historic = true
  const plate = signFace(w, 1.119)
  plate.position.set(x, h, -0.162)
  frame.add(plate)
}

// Paired green posts facing each other on Villarroel, one above the small
// drainage bridge. The count is the static value seen in view 8.
function villarroelLights(place) {
  for (const s of sides) {
    const x = s < 0 ? -7.772 : 5.411
    const m = s < 0 ? 186.942 : 172.55
    const lamp = place(
      sample(m),
      ({ box, beam, round }) => {
        const green = 0x28463e
        const face = (u, y) => {
          box(0x26292a, u, y, 0, 0.49, 1.364, 0.288)
          box(0x454844, u, y, -s * 0.161, 0.392, 1.207, 0.052)
          for (let j = -1; j <= 1; j++) {
            const h = y + 0.435 * j
            beam(0x181918, [u, h, s * 0.137], [u, h, s * 0.19], 0.206, 16)
            beam(
              j === -1 ? 0x31c987 : j === 0 ? 0x584d33 : 0x553938,
              [u, h, s * 0.19],
              [u, h, s * 0.208],
              0.164,
              20,
            )
            if (j === -1) {
              beam(0x87e7c2, [u, h, s * 0.208], [u, h, s * 0.213], 0.133, 16)
              for (let i = -4; i <= 4; i++)
                for (let k = -4; k <= 4; k++)
                  if (i * i + k * k < 19) {
                    box(0xc9ffed, u + i * 0.029, h + k * 0.029, s * 0.216, 0.016, 0.016, 0.009)
                  }
            }
            for (let k = 0; k < 10; k++) {
              const a = ((k + 0.5) * PI) / 10
              box(
                0x222526,
                u + 0.193 * cos(a),
                h + 0.193 * sin(a),
                s * 0.255,
                0.072,
                0.029,
                0.204,
                0,
                0,
                a + PI / 2,
              )
            }
          }
        }
        round(green, x, 2.183, 0, 0.094, 4.366, 0.078, 11)
        round(0x54665a, x, 0.366, 0, 0.114, 0.701, 0.109, 10)
        round(0x233d37, x, 1.198, 0, 0.102, 0.088, 0.102)
        if (s < 0)
          for (const a of sides) {
            box(0x89857a, x + 0.141 * a, 0.405, 0, 0.051, 0.819, 0.323)
            box(0x706d62, x, 0.201, a * 0.148, 0.244, 0.052, 0.059)
          }
        let prev = [x, 4.326, 0]
        for (let j = 1; j <= 10; j++) {
          const a = (j * PI) / 20
          const v = [x - s * 1.577 * (1 - cos(a)), 4.326 + 1.547 * sin(a), 0]
          beam(green, prev, v, 0.071 - j * 0.0019, 9)
          prev = v
        }
        const arm = x - s * 5.438
        beam(green, prev, [arm, 5.912, 0], 0.054, 9)
        for (const t of [0.288, 1.154, 3.333])
          beam(0x566863, [arm + s * t, 5.904, 0], [arm + s * (t + 0.103), 5.904, 0], 0.063)
        face(x, 3.33)
        face(arm, 5.781)
        const display = arm + s * 0.746
        box(0x252824, display, 5.814, 0, 0.944, 0.801, 0.172)
        for (const [n, bars] of ['abdeg', 'acdefg'].entries()) {
          const u = display - s * (0.214 - n * 0.428)
          for (const [i, t] of ['a', 'g', 'd'].entries()) {
            box(
              bars.includes(t) ? 0x99eab4 : 0x475c4b,
              u,
              6.112 - i * 0.294,
              s * 0.092,
              0.268,
              0.047,
              0.012,
            )
          }
          for (const [i, t] of ['f', 'b', 'e', 'c'].entries()) {
            box(
              bars.includes(t) ? 0x99eab4 : 0x475c4b,
              u + s * (i % 2 ? 0.158 : -0.158),
              5.815 + (i < 2 ? 0.152 : -0.152),
              s * 0.092,
              0.044,
              0.231,
              0.012,
            )
          }
        }
      },
      157,
      true,
    )
    lamp.name = 'Av. Villarroel · semáforo'
  }
}

// Looking north from the first comparison point. These three masts
// are before the route origin, so keep their frame separate from sample().
function approach(b, block) {
  const { beam, box, round, orb } = b
  const x = 5.291
  for (const z of [-14.01, -31.21, -52.74]) {
    round(0x806756, x, 3.337, z, 0.097, 6.674, 0.061, 9)
    round(0xc5ba97, x, 0.577, z, 0.113, 1.154, 0.103)
    round(0x493e32, x, 6.592, z, 0.08, 0.117)
    block(x, z, 0.128)
  }
  for (const z of [-22.78, -48.03]) {
    round(0x944b3c, x, 4.514, z, 0.084, 9.03, 0.044, 10)
    round(0x656058, x, 0.117, z, 0.124, 0.234, 0.096)
    block(x, z, 0.122)
    beam(red, [x, 8.969, z], [x - 1.815, 9.252, z], 0.037)
    box(0x56514c, x - 1.875, 9.231, z, 0.671, 0.169, 0.301)
    orb(0xefe6c4, x - 1.979, 9.118, z, 0.246, 0.082, 0.135)
  }
  let prev = [5.7, 5.873, 2.42]
  for (const z of [-14.01, -31.21, -52.74]) {
    const next = [x, 6.489, z]
    sag(b, prev, next, 0.691, 0.011)
    sag(b, [prev[0], prev[1] - 0.236, prev[2]], [x, 6.341, z], 1.117, 0.012, 12, 0.11)
    prev = next
  }
  sag(b, [x, 6.446, -14.01], [-10.012, 6.223, -11.971], 0.823, 0.014)
  const flagX = -9.861,
    z = -28.86
  round(0x71675b, flagX, 3.316, z, 0.048, 6.632, 0.033)
  orb(0xcfa045, flagX, 6.645, z, 0.074, 0.083, 0.074)
  block(flagX, z, 0.079)
  for (let i = 0; i < 11; i++) {
    const t = i * 0.619
    for (const [j, col] of [0xad2d30, 0xe7ae32, 0x337242].entries()) {
      box(
        col,
        flagX + 0.142 * i,
        6.342 - 0.329 * j - 0.029 * i + 0.076 * sin(t),
        z + 0.123 * sin(t),
        0.179,
        0.346,
        0.023,
        0,
        -0.46 * cos(t),
        -0.19 + 0.267 * cos(t),
      )
    }
  }
  // Small sign seen edge-on between the railway warehouse and the first light.
  round(iron, -8.81, 1.256, -2.241, 0.033, 2.514)
  box(0x736b58, -8.812, 2.328, -2.241, 0.031, 0.521, 0.392)
  block(-8.812, -2.241, 0.079)
  // Ribbed water tank above the first white workshop, behind the parapet.
  round(0x364344, 8.553, 6.361, 7.24, 0.553, 1.297, 0.544, 14)
  for (let i = 0; i < 6; i++) round(0x516465, 8.553, 5.813 + i * 0.206, 7.24, 0.568, 0.069, 0.565, 14)
  round(0x414742, 8.553, 7.04, 7.24, 0.341, 0.101, 0.344, 14)
}

function siding(b, block) {
  const { box, beam, round } = b
  for (const z of [-42.93, -41.24]) {
    round(0xb8a889, -12.841, 3.492, z, 0.626, 1.162, 0.637, 14)
    for (let k = 0; k < 3; k++) round(0xe3d5c1, -12.841, 3.12 + k * 0.461, z, 0.661, 0.092, 0.651, 14)
  }
  // Roof vents, thin seams and the top edge of the painted train livery.
  for (const z of [-12.5, 7.6, 27.7, 47.8]) {
    box(0x304953, -12.166, 3.438, z, 0.147, 0.27, 19.279)
    box(0xb7a88c, -12.179, 3.579, z, 0.169, 0.042, 19.293)
    for (let i = -9; i <= 9; i++) {
      const offset = z + i * 1.019
      box(0x959a96, -12.408, 3.661, offset, 0.544, 0.063, 0.032, 0, 0, -0.485)
      box(0xb8b8af, -12.881, 3.829, offset, 0.558, 0.049, 0.029, 0, 0, -0.214)
    }
    for (const i of [-7.86, -2.641, 2.641, 7.86]) {
      box(0xb7b4ae, -13.413, 4.182, z + i, 0.827, 0.143, 0.608)
      box(0xe8e4d9, -13.413, 4.252, z + i, 0.924, 0.044, 0.694)
    }
  }
  for (const z of [-39.3, -32.7, -4.46, 23.44, 51.69]) {
    const x = -16.337
    round(0x655448, x, 3.638, z, 0.094, 7.276, 0.069)
    for (let j = 0; j < 3; j++) box(0x463f3a, x, 6.12 + j * 0.427, z, 0.099, 0.094, 1.446)
    let prev = [x, 7.275, z]
    for (let j = 1; j <= 8; j++) {
      const next = [x, 7.275 + 0.48 * sin((PI * j) / 8), z + 0.48 - 0.48 * cos((PI * j) / 8)]
      beam(iron, prev, next, 0.029)
      prev = next
    }
    round(0x525251, x, 7.222, z + 0.96, 0.198, 0.116, 0.053)
    round(0xd3c7a2, x, 7.134, z + 0.96, 0.149, 0.062, 0.161)
  }
  for (let i = 0; i < 3; i++) {
    const v = i * 0.386 + 6.18
    for (const [a, d] of [
      [-39.3, -32.7],
      [-32.7, -4.46],
      [-4.46, 23.44],
      [23.44, 51.69],
    ])
      sag(b, [-16.337, v, a], [-16.337, v, d], 0.629, 0.009)
  }
  for (const z of [-44.89, -30.43, -27.47, -21.83, -14.28]) {
    const x = 5.084
    const y = z < -35 ? 1.71 : 1.094
    beam(0x5d4936, [x, 0.066, z], [x + 0.071, y, z], 0.023)
    for (let k = 0; k < 7; k++) {
      const dx = 0.348 * cos(k * 2.366),
        dz = 0.348 * sin(k * 2.366)
      const a = [x + 0.05, y - 0.512 + 0.075 * k, z],
        d = [x + dx, y + 0.15 + k * 0.081, z + dz]
      beam(0x786047, a, d, 0.011, 4)
      for (let j = 1; j < 4; j++) {
        const u = x + dx * j * 0.24,
          v = a[1] + 0.136 * j,
          w = z + dz * j * 0.24
        beam(0x715642, [u, v, w], [u + dx * 0.62, v + 0.283, w + dz * 0.431], 0.007, 4)
      }
    }
    block(x, z, 0.056)
  }
}

export function salidaPostes(place) {
  const origin = sample(86)
  const utilities = place(origin, (b, block) => powerLine(b, block, origin), 264, true)
  utilities.name = 'Héroes del Chaco · línea de servicios y farolas'
  place(sample(0), approach, 167, true).name = 'Héroes del Chaco · retorno norte'
  place(sample(100), siding, 204, true).name = 'Héroes del Chaco · patio de trenes'
  gantry(place)
  villarroelLights(place)
}
