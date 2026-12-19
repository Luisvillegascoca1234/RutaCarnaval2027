import * as T from 'three'
import { random } from './path'
import { juninCorner } from './juninCorner'
import { juninSlope, boundary } from './juninSlope'

// North annex seen on the right of the sanctuary from Junín. The covered gallery
// returns towards the plaza. Its upper lookout, split stair and murals are
// visual reconstructions, as are the roof pitches around the inner courtyard.
const angle = 1.813
const { PI, cos, sin } = Math
const ochre = 0xd59c52,
  sand = 0xe6b273,
  white = 0xffefcf,
  limestone = 0xd8c6ad,
  rose = 0xa45643,
  walnut = 0x582d23,
  iron = 0x393740,
  glass = 0x3d4852,
  shadow = 0x433733
const stones = [0x937b69, 0x9e8f79, 0xa79484, 0x96816f, 0x8b796e, 0xab9e89]
const signs = [-1, 1]

// Bake the arcades, tiled roofs, radiating voussoirs and trim into one mesh.
function workshop() {
  const vertices = [],
    indices = [],
    colors = []
  const rgb = new T.Color(),
    mat = new T.Matrix4(),
    rot = new T.Quaternion(),
    up = new T.Vector3(0, 1, 0)
  const p = new T.Vector3(),
    s = new T.Vector3(),
    dir = new T.Vector3(),
    euler = new T.Euler()
  const brick = new T.BoxGeometry()
  function quad(c, a, b, d, e) {
    rgb.set(c)
    const n = vertices.length / 3
    vertices.push(...a, ...b, ...d)
    indices.push(n, n + 1, n + 2)
    if (e) {
      vertices.push(...e)
      indices.push(n, n + 2, n + 3)
    }
    for (let i = 0; i < (e ? 4 : 3); i++) colors.push(rgb.r, rgb.g, rgb.b)
  }
  function add(c, x, y, z, w, h, d) {
    mat.compose(p.set(x, y, z), rot, s.set(w, h, d))
    const n = vertices.length / 3
    const points = brick.attributes.position
    rgb.set(c)
    for (let i = 0; i < points.count; i++) {
      p.fromBufferAttribute(points, i).applyMatrix4(mat)
      vertices.push(p.x, p.y, p.z)
      colors.push(rgb.r, rgb.g, rgb.b)
    }
    for (const i of brick.index.array) indices.push(n + i)
  }
  function box(c, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    rot.setFromEuler(euler.set(rx, ry, rz, 'YXZ'))
    add(c, x, y, z, w, h, d)
  }
  function beam(c, a, b, r) {
    dir.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const h = dir.length()
    rot.setFromUnitVectors(up, dir.normalize())
    add(c, (a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5, r, h, r)
  }
  // Local depth projects from the wall. A side return looks west across the atrium.
  function wall(x, z, yaw) {
    const ca = cos(yaw),
      sa = sin(yaw)
    const point = (a, b, d) => [x + a * ca + d * sa, b, z + d * ca - a * sa]
    const block = (c, a, b, d, w, h, l) => box(c, ...point(a, b, d), w, h, l, 0, yaw)
    const bar = (c, a, b, r) => beam(c, point(...a), point(...b), r)
    function arch(a, b, r, h, door = false, stone = false) {
      const cy = b + h - r,
        t = stone ? 0.216 : 0.112
      const bg = door ? walnut : glass
      const xy = (i, dr, d) =>
        point(a + (r + dr) * cos((i * PI) / 16), cy + (r + dr) * sin((i * PI) / 16), d)
      block(bg, a, (cy + b) / 2, 0.036, 2 * r, cy - b, 0.101)
      if (!door) {
        block(0x51616a, a, b + 0.41, 0.104, 2 * r, 0.78, 0.031)
        for (const v of signs)
          bar(
            0x758291,
            [a + v * r * 0.6 - 0.145, b + 0.07, 0.128],
            [a + v * r * 0.6 + 0.154, b + 0.8, 0.128],
            0.021,
          )
      }
      for (const v of signs) {
        block(
          stone ? stones[3] : limestone,
          a + v * (r + t * 0.5),
          (cy + b) / 2,
          0.125,
          t,
          cy - b,
          0.247,
        )
        block(iron, a + v * (r - 0.022), (cy + b) / 2, 0.149, 0.071, cy - b, 0.085)
        block(white, a + v * (r + t * 0.51), cy, 0.146, t + 0.089, 0.122, 0.249)
        if (door) {
          for (let j = 0; j < 4; j++) {
            const dy = (cy - b - 0.15) / 4
            block(
              0x855036,
              a + v * r * 0.5,
              b + 0.064 + (j + 0.5) * dy,
              0.101,
              r - 0.096,
              dy - 0.066,
              0.071,
            )
            block(
              0x693824,
              a + v * r * 0.5,
              b + 0.064 + (j + 0.5) * dy,
              0.134,
              r - 0.169,
              dy - 0.143,
              0.027,
            )
          }
        }
      }
      for (let i = 0; i < 16; i++) {
        quad(door ? shadow : glass, xy(i, 0, 0.081), xy(i + 1, 0, 0.081), point(a, cy, 0.081))
        quad(
          stone ? stones[i % 6] : limestone,
          xy(i, 0, 0.195),
          xy(i, t, 0.195),
          xy(i + 1, t, 0.195),
          xy(i + 1, 0, 0.195),
        )
        quad(0xa6927a, xy(i, t, 0.195), xy(i, t, 0), xy(i + 1, t, 0), xy(i + 1, t, 0.195))
        quad(0x776454, xy(i, 0, 0.081), xy(i, 0, 0.195), xy(i + 1, 0, 0.195), xy(i + 1, 0, 0.081))
        beam(iron, xy(i, -0.024, 0.141), xy(i + 1, -0.024, 0.141), 0.051)
        if (i && i % 2 === 0) beam(iron, point(a, cy, 0.139), xy(i, -0.03, 0.139), 0.036)
      }
      block(white, a, cy + r + t * 0.42, 0.155, t * 1.396, t * 1.55, 0.173)
      block(iron, a, cy, 0.147, 2 * r, 0.064, 0.089)
      block(iron, a, (cy + b) / 2, 0.152, 0.057, cy - b, 0.07)
      if (!door) {
        for (const v of signs) {
          block(iron, a + v * r * 0.49, (cy + b) / 2, 0.159, 0.031, cy - b, 0.053)
          block(iron, a, b + (cy - b) * (0.5 + v * 0.181), 0.157, 2 * r, 0.04, 0.054)
        }
        block(white, a, b - 0.076, 0.135, 2 * r + 2 * t + 0.158, 0.142, 0.377)
      }
    }
    return { arch, block, bar, point }
  }
  function finish() {
    brick.dispose()
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    g.setIndex(indices)
    g.computeVertexNormals()
    const mesh = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }))
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }
  return { box, beam, wall, quad, finish }
}

function roof(g, x, z, width, length, base, rise, turn = false) {
  const { point, block, bar } = g.wall(x, z, turn ? PI / 2 : 0)
  const half = width / 2 + 0.21,
    end = length / 2 + 0.234
  for (const v of signs) {
    g.quad(
      0x9c4937,
      point(v * half, base, -end),
      point(v * half, base, end),
      point(0, base + rise, end),
      point(0, base + rise, -end),
    )
    block(walnut, v * half, base - 0.055, 0, 0.145, 0.167, end * 2)
    for (let j = -end; j <= end; j += 0.276)
      bar(0xc47758, [v * half, base + 0.017, j], [0, base + rise + 0.017, j], 0.063)
    for (let j = 1; j < 7; j++)
      block(0xaf6048, (half * v * j) / 7, base + (1 - j / 7) * rise, 0, 0.061, 0.043, end * 2)
    g.quad(
      sand,
      point(-half, base, v * (end - 0.205)),
      point(half, base, v * (end - 0.205)),
      point(0, base + rise, v * (end - 0.205)),
    )
    for (const t of signs)
      bar(white, [0, base + rise - 0.08, v * end], [half * t, base - 0.08, v * end], 0.177)
  }
  block(rose, 0, base + rise + 0.055, 0, 0.222, 0.179, 2 * end)
}

function gallery(g) {
  const { box } = g
  // The long southern elevation rises perpendicular to the sanctuary facade.
  box(ochre, 27.41, 5.421, -9.116, 8.068, 10.842, 36.24)
  box(ochre, 23.27, 5.242, -11.891, 0.235, 10.484, 24.713)
  const south = g.wall(23.376, 0, -PI / 2)
  const { block, arch } = south
  for (let k = 0; k < 6; k++) {
    const x = k * 1.456 + 0.843
    arch(x, 8.132, 0.444, 1.79)
    arch(x, 5.19, 0.444, 1.854)
    arch(x, 0.888, 0.549, 3.187, true, true)
    for (let j = 0; j < 8; j++)
      block(stones[(k + j) % 6], x - 0.722, 1.047 + j * 0.324, 0.274, 0.259, 0.313, 0.209)
    block(0xc4aa8d, x - 0.722, 0.882, 0.263, 0.358, 0.265, 0.293)
    for (let j = -2; j <= 2; j++) block(iron, x + j * 0.181, 2.193, 0.211, 0.027, 2.61, 0.027)
  }
  for (const y of [4.462, 7.52, 10.647]) block(white, 4.507, y, 0.116, 8.99, 0.154, 0.497)
  block(0x9a8775, 4.472, 0.433, 0.121, 9.014, 0.871, 0.232)
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 12; k++) {
      block(stones[(j * 4 + k) % 6], 0.371 + k * 0.746, 0.215 + j * 0.406, 0.25, 0.732, 0.391, 0.123)
    }
  block(limestone, 4.468, 0.845, 0.221, 9.008, 0.153, 0.356)
  block(0xa08169, 4.462, 4.181, 0.189, 9.025, 0.334, 0.162)
  for (const z of [0.14, 3.03, 5.966, 8.87]) block(limestone, z, 7.521, 0.075, 0.152, 6.253, 0.231)
  for (let z = 0.18; z < 9; z += 0.328) block(walnut, z, 10.622, 0.351, 0.085, 0.202, 0.416)
  roof(g, 27.41, -9.116, 8.068, 36.24, 10.872, 1.782)

  // Front gable with a half-round band of brick louvres.
  const front = g.wall(27.41, 9.008, 0)
  for (const x of [-3.13, -2.033, 2.033, 3.13]) front.arch(x, 7.155, 0.417, 2.46)
  const y = 10.255
  for (let j = 0; j < 34; j++) {
    const x = (j - 16.5) * 0.103
    const h = 1.231 * Math.sqrt(1 - (x / 1.783) ** 2)
    front.block(j % 7 < 5 ? 0x88483c : white, x, y + h * 0.5, 0.196, 0.108, h, 0.096)
  }
  for (let j = 0; j < 20; j++) {
    const p = (i) => [cos((i * PI) / 20) * 1.806, y + 1.26 * sin((i * PI) / 20), 0.264]
    front.bar(limestone, p(j), p(j + 1), 0.129)
  }
  front.block(limestone, 0, y, 0.21, 4.016, 0.123, 0.156)
  // Open second-floor loggia with brick piers and timber roof.
  front.block(0x322826, 0, 7.96, 0.103, 4.6, 4.036, 0.145)
  for (const x of [-1.184, 0, 1.184]) front.arch(x, 7.129, 0.459, 1.617, true)
  front.block(ochre, 0, 6.591, 0.488, 5.031, 1.39, 0.81)
  front.block(white, 0, 7.303, 0.666, 5.128, 0.109, 0.564)
  front.block(white, 0, 5.932, 0.627, 5.126, 0.142, 0.719)
  for (const x of [-2.432, -1.204, 1.204, 2.432]) {
    for (let j = 0; j < 22; j++)
      front.block(j % 2 ? rose : 0xb06c52, x, 7.387 + j * 0.121, 0.797, 0.237, 0.118, 0.237)
    for (const yy of [7.411, 9.952]) front.block(white, x, yy, 0.791, 0.357, 0.172, 0.36)
  }
  front.block(walnut, 0, 10.029, 0.516, 5.508, 0.207, 1.133)
  front.block(white, 0, 9.882, 0.922, 5.52, 0.123, 0.322)
  for (let x = -2.58; x < 2.65; x += 0.22) front.block(rose, x, 10.166, 0.59, 0.134, 0.131, 1.187)
  for (const x of [-2.454, 2.454]) front.block(limestone, x, 3.48, 0.773, 0.342, 5.861, 0.402)
  // Deep glazed entrance beneath the loggia and a second arched doorway.
  front.block(0x364245, 0, 3.247, 0.162, 4.388, 5.276, 0.193)
  for (let j = -4; j < 4; j++) {
    const x = (j + 0.5) * 0.496
    front.block(j % 2 ? 0x465659 : 0x404e51, x, 2.533, 0.271, 0.426, 2.86, 0.051)
    front.block(0x51646a, x, 4.965, 0.261, 0.43, 1.139, 0.063)
  }
  front.block(0x845039, 0, 4.257, 0.311, 4.329, 0.273, 0.164)
  front.block(limestone, 0, 4.472, 0.327, 4.554, 0.109, 0.216)
  for (const v of signs) {
    front.block(0xbe8f51, v * 0.113, 2.277, 0.353, 0.052, 0.417, 0.073)
    front.block(0xac9582, v * 2.465, 1.453, 0.797, 0.559, 1.224, 0.484)
    front.block(limestone, v * 2.465, 2.039, 0.791, 0.61, 0.143, 0.499)
  }
  for (let j = -4; j <= 4; j++) front.block(0x675846, j * 0.496, 3.249, 0.284, 0.068, 5.073, 0.084)
  for (const h of [1.259, 3.935, 4.359, 5.595]) front.block(0x928573, 0, h, 0.313, 4.3, 0.073, 0.096)
  front.arch(-3.263, 0.82, 0.559, 3.79, true, true)
  for (const x of [-3.965, 3.966]) {
    front.block(limestone, x, 5.637, 0.154, 0.223, 10.157, 0.226)
    front.block(white, x, 10.625, 0.154, 0.362, 0.265, 0.374)
  }
  for (let j = 0; j < 6; j++) {
    const z = 5.34 - 0.43 * j
    box(0xad6050, 23.247, 0.07 * (j + 1), z / 2, 0.148, 0.14 * (j + 1), z)
  }
  // A low plinth wraps onto the approach to the side stair.
  box(limestone, 27.449, 0.412, 9.061, 8.27, 0.824, 0.171)
  for (let j = 0; j < 5; j++) {
    const h = (j + 1) * 0.16
    box(stones[j], 27.478, h / 2, 9.929 - j * 0.191, 6.223, h, 0.215)
  }
}

function courtyard(g) {
  const { box } = g
  // Four wings enclose a tiled court. The return at the stair is one level lower.
  box(sand, 39.95, 4.143, -0.833, 17.1, 8.286, 7.691)
  box(ochre, 39.96, 4.541, -23.757, 17.07, 9.082, 6.952)
  box(ochre, 45.68, 4.17, -12.445, 5.639, 8.34, 15.779)
  roof(g, 40.061, -0.833, 7.689, 17.181, 8.288, 1.112, true)
  roof(g, 40.061, -23.757, 6.956, 17.162, 9.083, 1.219, true)
  roof(g, 45.687, -12.461, 5.638, 15.66, 8.348, 1.217)
  const entry = g.wall(31.44, 3.018, 0)
  for (let i = 0; i < 4; i++) entry.arch(i * 1.705 + 1.252, 5.177, 0.544, 2.137)
  entry.arch(8.778, 4.896, 0.765, 2.61, true, true)
  for (const y of [4.738, 8.211]) entry.block(white, 8.476, y, 0.117, 17.155, 0.182, 0.328)
  // Exposed return walls and the balcony corridors on each side of the court.
  for (const [x, z, yaw, count] of [
    [31.45, -4.861, PI / 2, 6],
    [42.864, -20.183, -PI / 2, 6],
    [31.551, -20.277, 0, 4],
    [42.679, -4.687, PI, 4],
    [48.492, -4.672, PI / 2, 6],
    [48.482, -27.236, PI, 7],
  ]) {
    const side = g.wall(x, z, yaw)
    for (let j = 0; j < count; j++) {
      const u = 1.313 + j * 2.492
      // These windows are only visible from the high aerial camera.
      for (const y of [2.091, 6.175]) {
        side.block(glass, u, y, 0.028, 1.237, 1.944, 0.067)
        side.block(walnut, u, y, 0.073, 0.071, 1.941, 0.072)
        side.block(walnut, u, y + 0.284, 0.074, 1.227, 0.067, 0.071)
        side.block(white, u, y - 0.971, 0.087, 1.435, 0.11, 0.17)
      }
      side.block(limestone, u - 1.191, 2.277, 0.141, 0.286, 4.368, 0.277)
    }
    for (const h of [4.186, 7.929])
      side.block(limestone, 1.246 * count, h, 0.14, 2.493 * count, 0.173, 0.359)
  }
  box(limestone, 37.126, 0.217, -12.468, 11.332, 0.431, 15.745)
  box(0x78914b, 37.126, 0.459, -12.468, 6.832, 0.183, 10.144)
  for (const s of signs) {
    box(0xaf7867, 37.126 + s * 3.513, 0.436, -12.468, 0.214, 0.353, 10.539)
    box(0xaf7867, 37.126, 0.436, -12.468 + s * 5.166, 6.825, 0.353, 0.218)
    for (let i = -1; i <= 1; i++) {
      const x = 37.126 + 2.391 * s,
        z = -12.468 + 3.628 * i
      box(walnut, x, 1.326, z, 0.157, 1.769, 0.148)
      for (let j = 0; j < 6; j++)
        box(
          j % 2 ? 0x536f3a : 0x7e9241,
          x,
          2.415 + j * 0.481,
          z,
          1.699 - j * 0.239,
          0.745,
          1.712 - j * 0.226,
          0,
          j * 1.25,
          0,
        )
    }
  }
  box(0xceb18f, 37.13, 0.592, -12.467, 6.912, 0.081, 1.085)
  box(0xceb18f, 37.13, 0.599, -12.467, 1.051, 0.081, 10.151)
}

// Local polychrome mural for the tall wall between the flights.
function paintedWall() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 256
  const c = canvas.getContext('2d'),
    rnd = random(581)
  const grad = c.createLinearGradient(0, 0, 1024, 256)
  grad.addColorStop(0, '#8aafa8')
  grad.addColorStop(0.36, '#62aec0')
  grad.addColorStop(0.71, '#296891')
  grad.addColorStop(1, '#4d7292')
  c.fillStyle = grad
  c.fillRect(0, 0, 1024, 256)
  function arc(x, y, r, col) {
    c.fillStyle = col
    c.beginPath()
    c.arc(x, y, r, 0, PI * 2)
    c.fill()
  }
  for (let j = 0; j < 25; j++) {
    const x = rnd() * 1024,
      y = rnd() * 256,
      r = rnd() * 57
    arc(x, y, r, '#ccead556')
    arc(x, y, r * 0.77, '#16688759')
  }
  c.strokeStyle = '#d4e4c3'
  for (let k = 0; k < 6; k++) {
    c.beginPath()
    c.moveTo(0, 189 + 11 * k)
    c.bezierCurveTo(224, -185 + 28 * k, 251, 342 + 17 * k, 592, 117 + 14 * k)
    c.bezierCurveTo(816, -32 + 10 * k, 926, 147 + 19 * k, 1024, 65 + 9 * k)
    c.lineWidth = [5, 11, 9, 6, 12, 7][k]
    c.strokeStyle = ['#d4e4c3', '#337a89', '#be796e', '#003759', '#853e34', '#dcad5f'][k]
    c.stroke()
  }
  for (let j = 0; j < 5; j++) {
    c.save()
    c.translate(116 + j * 208, 113 + cos(j * 2.3) * 25)
    c.rotate(j * 0.31)
    for (let i = 0; i < 14; i++) {
      c.rotate(PI / 7)
      c.fillStyle = i % 2 ? '#eed186' : '#c97954'
      c.beginPath()
      c.moveTo(-8, -38)
      c.lineTo(0, -69)
      c.lineTo(8, -38)
      c.closePath()
      c.fill()
    }
    arc(0, 0, 42, '#184964')
    arc(0, 0, 36, '#d68243')
    arc(0, 0, 29, '#edc67b')
    arc(0, 0, 16, '#146d75')
    arc(-6, -7, 5, '#edf7cf')
    c.restore()
  }
  const tile = document.createElement('canvas')
  tile.width = tile.height = 128
  const tg = tile.getContext('2d')
  for (let j = 0; j < 900; j++) {
    tg.fillStyle = j % 2 ? '#f6e3c423' : '#40364b1d'
    tg.fillRect(128 * rnd(), 128 * rnd(), rnd() * 4, rnd() * 4)
  }
  const pat = c.createPattern(tile, 'repeat')
  if (pat) {
    c.fillStyle = pat
    c.fillRect(0, 0, 1024, 256)
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const mat = new T.MeshLambertMaterial({ map, side: T.DoubleSide })
  const geom = new T.PlaneGeometry(1, 1),
    p = geom.attributes.position
  for (let j = 0; j < 4; j++) {
    const x = 33.346 + (p.getX(j) + 0.5) * 10.211
    p.setXYZ(j, x, 1.498 + (x - 33.346) * 0.332 + 1.304 * p.getY(j), 7.286)
  }
  const mesh = new T.Mesh(geom, mat)
  mesh.receiveShadow = true
  return mesh
}

function stairs(g) {
  const { box, beam, quad } = g
  const start = 31.6,
    step = 0.329,
    count = 39,
    run = count * step,
    landing = start + run
  const at = (i) => i * 0.159 + 0.125
  // A shallow approach wraps around the end of the raised portico.
  for (let i = 0; i < count; i++) {
    const x = start + (i + 0.5) * step
    for (const lower of [true, false]) {
      const h = at(i) * (lower ? 0.56 : 1)
      const z = lower ? 8.397 : 5.152,
        d = lower ? 2.141 : 3.879
      box(i % 4 ? 0xb5957f : 0xb18775, x, h * 0.5, z, step + 0.001, h, d)
      box(i % 3 ? 0xc6a794 : 0xddbc9e, x - 0.118, h, z, 0.116, 0.04, d)
    }
    const h = at(i) + 0.671
    box(limestone, x, h * 0.5, 7.121, step + 0.003, h, 0.301)
    box(white, x, h * 0.504, 3.191, step + 0.001, h, 0.21)
    const low = at(i) * 0.56 + 0.235
    box(white, x, low * 0.5, 9.602, step + 0.001, low, 0.289)
    if (i % 5 === 0) {
      box(iron, x, h + 0.381, 7.112, 0.051, 0.883, 0.045)
      box(iron, x, h + 0.382, 3.41, 0.061, 0.873, 0.06)
    }
  }
  for (const z of [3.41, 7.111]) {
    for (const dy of [0.41, 0.797])
      beam(iron, [start, 0.791 + dy, z], [landing, at(count) + 0.668 + dy, z], 0.065)
    beam(limestone, [start, 0.833, z], [landing, at(count) + 0.692, z], 0.148)
  }
  beam(white, [start, 0.298, 9.601], [landing, at(count) * 0.56 + 0.258, 9.601], 0.161)
  for (const i of [0, 38])
    for (const z of [7.112, 3.41])
      box(iron, start + (i + 0.5) * step, at(i) + 1.083, z, 0.055, 0.891, 0.063)
  box(0xb9987d, 46.319, at(count) * 0.5, 6.412, 3.814, at(count), 6.636)
  box(limestone, 46.319, at(count) + 0.057, 6.411, 3.883, 0.108, 6.645)
  for (let j = 0; j < 13; j++)
    box(white, 44.563 + j * 0.288, at(count) + 0.463, 9.711, 0.078, 0.833, 0.069)
  box(white, 46.314, at(count) + 0.88, 9.711, 3.871, 0.088, 0.111)
  box(0xb49a84, 46.48, at(count) + 0.46, 5.941, 1.782, 0.858, 1.745)
  box(limestone, 46.48, at(count) + 0.94, 5.941, 1.48, 0.175, 1.461)
  for (let j = 0; j < 10; j++)
    box(j % 2 ? stones[2] : stones[1], 44.602 + j * 0.393, 1.806, 9.753, 0.386, 3.612, 0.095)
  box(limestone, 46.354, 3.645, 9.74, 3.974, 0.109, 0.339)
  box(white, 46.48, at(count) + 4.46, 5.941, 0.441, 7.16, 0.463)
  box(white, 46.48, at(count) + 6.281, 5.941, 4.579, 0.407, 0.449)
}

// The north wing projects into the square. Widen the arcade and continue
// the stairs well past the glazing. Keep the join to the church stationary.
function stretch(mesh) {
  const p = mesh.geometry.attributes.position
  for (let j = 0; j < p.count; j++) {
    const x = p.getX(j),
      z = p.getZ(j),
      y = p.getY(j)
    const a = x + 0.53 * Math.max(0, Math.min(8.1, x - 23.35))
    const d = z + 0.91 * Math.max(0, z)
    p.setXYZ(j, a, y * 1.17, d)
  }
  mesh.geometry.computeVertexNormals()
  return mesh
}

export function createConvento(scene, project) {
  const center = project([-17.967477, -67.118897]),
    ca = cos(angle),
    sa = sin(angle)
  const holder = new T.Group()
  holder.name = 'Galería norte y escalinata'
  holder.visible = false
  scene.add(holder)
  let built = false,
    stone = null,
    art = null,
    corner = null,
    road = null
  function ensureBuilt() {
    if (built) return
    built = true
    const root = new T.Group()
    root.position.set(center.x, 0, center.z)
    root.rotation.y = angle
    const g = workshop()
    gallery(g)
    courtyard(g)
    stairs(g)
    stone = stretch(g.finish())
    art = stretch(paintedWall())
    root.add(stone, art)
    const street = workshop()
    road = juninSlope(street)
    corner = juninCorner(street)
    holder.add(root, corner, road)
  }
  return {
    update(time, x, z) {
      const near = (x - center.x) ** 2 + (z - center.z) ** 2 < 321 ** 2
      if (near) ensureBuilt()
      holder.visible = built && near
    },
    blocked(x, z) {
      if (boundary(x, z)) return true
      // The projecting corners of the steps lie just outside the parcel.
      if (x > -1416 && x < -1391 && z > 910 && z < 935) {
        const u = (x + 1410.72) * 0.6865 - (z - 932.29) * 0.7271
        const v = (x + 1410.72) * 0.7271 + (z - 932.29) * 0.6865
        if (u > -1.1 && u < 24.58 && v > -7.1 && v < (u < 11.32 ? 0.5 : u < 16.15 ? 0.85 : 2.07))
          return true
      }
      const dx = x - center.x,
        dz = z - center.z
      if (Math.abs(dx) > 52 || Math.abs(dz) > 60) return false
      const a = dx * ca - dz * sa,
        d = dx * sa + dz * ca
      return a > 22.851 && a < 53.11 && d > -27.571 && d < 19.39
    },
    dispose() {
      holder.removeFromParent()
      if (!built) return
      road.material.map.dispose()
      art.material.map.dispose()
      for (const mesh of [stone, art, corner, road]) {
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
    },
  }
}
