import { profileAt } from './path'
import { altitude } from './grade'
import { socavonFloor } from './socavon'
import * as T from 'three'

// A puppet is assembled in metres around its hip, looking towards +Z.
// Small geometry batches share one material. Only the bones' matrices move.
const { sin, cos, PI, hypot, min, max } = Math
const tau = PI * 2
const onyx = 0x171027,
  gold = 0xffc02f,
  shine = 0xffea82,
  ochre = 0xc76717
const red = 0xdc0f2f,
  ruby = 0x800e2b,
  ivory = 0xfff8e5,
  blue = 0x1541af
const teal = 0x00c2ce,
  coral = 0xed2263,
  skin = 0xc88052,
  dark = 0x55211b
const navy = 0x142b59
const paint = new T.Color()
// Dyed fabric changes between fraternities. Gold thread, skin and hair stay constant.
const alternate = new Map([
  [red, 0x0561dd],
  [ruby, 0x142382],
  [blue, 0xb51a60],
  [coral, 0x7123b2],
  [teal, 0xff295a],
  [navy, 0x721121],
])

class Tailor {
  points = []
  colors = []
  alternateColors = []
  faces = []
  point(color, x, y, z) {
    paint.setHex(color)
    this.colors.push(paint.r, paint.g, paint.b)
    if (alternate.has(color)) paint.setHex(alternate.get(color))
    this.alternateColors.push(paint.r, paint.g, paint.b)
    this.points.push(x, y, z)
    return this.points.length / 3 - 1
  }
  sheet(color, a, b, c, d) {
    const n = this.point(color, ...a)
    this.point(color, ...b)
    this.point(color, ...c)
    this.point(color, ...d)
    this.faces.push(n, n + 1, n + 2, n, n + 2, n + 3)
  }
  gem(color, x, y, z, w, h, depth = 0.012) {
    const n = this.point(color, x - w, y, z)
    this.point(color, x, y - h, z)
    this.point(color, x + w, y, z)
    this.point(color, x, y + h, z)
    this.point(color, x, y, z + depth)
    for (let i = 0; i < 4; i++) this.faces.push(n + i, n + ((i + 1) % 4), n + 4)
  }
  // loft cross-sections (y, radius x, radius z, x offset, z offset)
  loft(color, n, rings, pleat = 0) {
    let prev
    for (const [y, w, d, x = 0, z = 0] of rings) {
      const row = []
      for (let j = 0; j < (w ? n : 1); j++) {
        const a = (tau * j) / n
        const f = j % 2 ? 1 : 1 - pleat
        row.push(this.point(color, x + sin(a) * w * f, y, z + cos(a) * d * f))
      }
      if (prev)
        for (let j = 0; j < n; j++) {
          const k = (j + 1) % n
          if (prev.length > 1) this.faces.push(prev[j], prev[k], row[j % row.length])
          if (row.length > 1) this.faces.push(prev[k % prev.length], row[k], row[j])
        }
      prev = row
    }
  }
  ball(c, x, y, z, w, h, d, n = 6) {
    this.loft(c, n, [
      [y - h, 0, 0, x, z],
      [y - 0.45 * h, w * 0.93, d * 0.93, x, z],
      [y + 0.4 * h, w, d, x, z],
      [y + h, 0, 0, x, z],
    ])
  }
  cone(c, a, b, r, s, n = 5) {
    const axis = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()
    const side = new T.Vector3(0, 0, 1)
    if (Math.abs(axis.z) > 0.8) side.set(1, 0, 0)
    side.cross(axis).normalize()
    const front = new T.Vector3().crossVectors(axis, side)
    const start = this.points.length / 3
    for (let i = 0; i < n; i++) {
      const v = side
        .clone()
        .multiplyScalar(cos((tau * i) / n))
        .addScaledVector(front, sin((tau * i) / n))
      this.point(c, a[0] + v.x * r, a[1] + v.y * r, a[2] + v.z * r)
      this.point(c, b[0] + v.x * s, b[1] + v.y * s, b[2] + v.z * s)
    }
    for (let i = 0; i < n; i++) {
      const l = start + i * 2,
        k = start + ((i + 1) % n) * 2
      if (r) this.faces.push(l, k, l + 1)
      if (s) this.faces.push(k, k + 1, l + 1)
    }
  }
  mesh() {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.points, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    g.setAttribute('alternateColor', new T.Float32BufferAttribute(this.alternateColors, 3))
    g.setIndex(this.faces)
    g.computeVertexNormals()
    return g
  }
}

function mask(m, lod) {
  const near = lod === 2,
    n = [4, 6, 10][lod]
  m.ball(red, 0, 0, 0, 0.205, 0.265, 0.192, n)
  for (const s of [-1, 1]) {
    // Horns and gilt bands grow from the temples and curl inwards.
    const base = [s * 0.125, 0.113, 0],
      elbow = [s * 0.33, 0.27, -0.018]
    const curve = [s * 0.388, 0.438, -0.048],
      tip = [s * 0.292, 0.597, 0.015]
    m.cone(gold, base, elbow, 0.09, 0.058, n)
    m.cone(red, elbow, curve, 0.063, 0.04, n)
    m.cone(shine, curve, tip, 0.042, 0, n)
    m.cone(red, [s * 0.134, 0.03, 0], [s * 0.36, 0.162, -0.04], 0.083, 0, n)
    if (lod) {
      m.cone(ochre, [s * 0.149, -0.05, 0.024], [s * 0.303, 0.01, 0.024], 0.062, 0, n)
      m.ball(gold, s * 0.33, 0.27, -0.018, 0.071, 0.078, 0.068, n)
      m.ball(gold, s * 0.378, 0.381, -0.037, 0.052, 0.044, 0.054, n)
      m.ball(onyx, s * 0.107, 0.005, 0.143, 0.098, 0.102, 0.091, n)
      m.cone(ruby, [s * 0.035, 0.068, 0.19], [s * 0.234, 0.17, 0.12], 0.048, 0.009, n)
      m.cone(gold, [s * 0.035, 0.103, 0.209], [s * 0.234, 0.18, 0.126], 0.018, 0.005, n)
      m.cone(onyx, [s * 0.14, -0.047, 0.154], [s * 0.227, -0.016, 0.142], 0.025, 0.005, n)
    }
    m.ball(ivory, s * 0.107, 0.012, 0.168, 0.08, 0.081, 0.078, n)
    m.ball(onyx, s * 0.099, 0.012, 0.236, 0.034, 0.036, 0.016, n)
    m.cone(ivory, [s * 0.089, -0.133, 0.191], [s * 0.067, -0.245, 0.212], 0.031, 0, n)
    if (near) {
      m.ball(ivory, s * 0.092, 0.029, 0.253, 0.011, 0.01, 0.006)
      for (let k = 0; k < 5; k++) {
        const f = k / 5
        m.gem(
          k % 2 ? teal : ivory,
          s * (0.167 + f * 0.17),
          0.15 + f * 0.129,
          0.078 - f * 0.035,
          0.018,
          0.021,
        )
      }
      m.cone(gold, [s * 0.142, -0.105, 0.121], [s * 0.247, -0.082, 0.11], 0.043, 0.008)
      m.ball(onyx, s * 0.037, -0.092, 0.265, 0.017, 0.019, 0.01)
      m.cone(shine, [s * 0.043, 0.082, 0.18], [s * 0.13, 0.328, 0.016], 0.035, 0)
      m.cone(red, [s * 0.17, 0.104, -0.12], [s * 0.28, 0.31, -0.122], 0.061, 0.003)
      m.ball(gold, s * 0.227, -0.038, 0.039, 0.035, 0.046, 0.038)
      m.gem(teal, s * 0.173, -0.046, 0.157, 0.021, 0.028)
    }
  }
  if (lod) {
    m.ball(onyx, 0, -0.143, 0.137, 0.133, 0.072, 0.056, n)
    m.ball(red, 0, -0.071, 0.218, 0.075, 0.06, 0.071, n)
    m.cone(gold, [0, 0.137, 0.075], [0, 0.47, -0.02], 0.108, 0, n)
    m.gem(gold, 0, 0.138, 0.178, 0.063, 0.093)
    m.gem(teal, 0, 0.14, 0.193, 0.039, 0.056)
    if (near) {
      for (let k = -2; k <= 2; k++)
        m.cone(ivory, [k * 0.026, -0.119, 0.2], [k * 0.026, -0.158, 0.205], 0.014, 0.002)
      m.ball(red, 0, -0.188, 0.188, 0.056, 0.023, 0.012)
      m.ball(ruby, 0, 0.33, 0.055, 0.051, 0.098, 0.045)
      m.gem(shine, 0, 0.351, 0.102, 0.035, 0.08)
      m.cone(teal, [0, 0.274, -0.027], [0, 0.524, -0.116], 0.052, 0)
      m.ball(gold, 0, 0.078, -0.178, 0.157, 0.174, 0.05, 8)
      m.gem(blue, 0, 0.076, -0.238, 0.097, 0.147, -0.015)
    }
  }
}

function face(m, woman, lod) {
  const n = [5, 8, 12][lod]
  m.ball(skin, 0, -0.015, 0.018, 0.115, 0.151, 0.122, n)
  m.ball(onyx, 0, 0.03, -0.037, 0.128, 0.148, 0.117, n)
  if (lod) {
    for (const s of [-1, 1]) {
      m.ball(onyx, s * 0.045, -0.018, 0.133, 0.013, 0.013, 0.008)
      if (woman) {
        m.ball(gold, s * 0.117, -0.064, 0, 0.018, 0.034, 0.017)
        m.cone(onyx, [s * 0.077, 0.01, -0.108], [s * 0.146, -0.431, -0.188], 0.04, 0.017, n)
        m.ball(coral, s * 0.146, -0.432, -0.187, 0.047, 0.064, 0.048)
      }
    }
    m.ball(woman ? coral : dark, 0, -0.095, 0.132, 0.032, 0.011, 0.008)
    m.ball(skin, 0, -0.056, 0.14, 0.019, 0.023, 0.021)
  }
  if (woman) {
    m.loft(onyx, n + 2, [
      [0.064, 0, 0],
      [0.062, 0.232, 0.215],
      [0.082, 0.233, 0.217],
      [0.093, 0.137, 0.138],
      [0.191, 0.121, 0.119],
      [0.207, 0, 0],
    ])
    m.loft(gold, n + 2, [
      [0.088, 0.145, 0.148],
      [0.119, 0.14, 0.143],
    ])
    if (lod) {
      m.ball(coral, 0.123, 0.133, 0.069, 0.051, 0.046, 0.04)
      m.cone(shine, [0.142, 0.137, 0.035], [0.224, 0.313, -0.036], 0.032, 0)
    }
  } else {
    m.loft(navy, n, [
      [0.045, 0, 0],
      [0.056, 0.152, 0.149, 0, 0.055],
      [0.109, 0.166, 0.148],
      [0.147, 0.153, 0.148],
      [0.152, 0, 0],
    ])
    m.loft(gold, n, [
      [0.082, 0.163, 0.154],
      [0.098, 0.168, 0.156],
    ])
    m.gem(gold, 0, 0.121, 0.154, 0.031, 0.034)
  }
}

function mantle(m, lod) {
  const n = [4, 10, 20][lod]
  const edge = (s, t, offset = 0) => [
    s * (0.26 + 0.414 * t),
    -0.94 * t + 0.087 * t * s * s,
    -0.18 * t - 0.018 * Math.cos(s * PI * 5) - offset,
  ]
  for (let i = 0; i < n; i++) {
    const a = (i * 2) / n - 1,
      b = ((i + 1) * 2) / n - 1
    m.sheet(i % 2 ? red : ruby, edge(a, 0), edge(b, 0), edge(b, 1), edge(a, 1))
    if (!lod) continue
    for (const t of [0.13, 0.81, 0.96])
      m.sheet(
        t === 0.81 ? shine : gold,
        edge(a, t, 0.005),
        edge(b, t, 0.005),
        edge(b, t + 0.04, 0.005),
        edge(a, t + 0.04, 0.005),
      )
    if (lod === 2) {
      const [x, y, z] = edge((a + b) / 2, 1)
      m.cone(gold, [x, y, z], [x, y - 0.085, z - 0.02], 0.014, 0.008, 4)
      const j = edge((a + b) / 2, 0.899, 0.029)
      m.gem(i % 2 ? gold : teal, ...j, 0.026, 0.038, -0.014)
    }
  }
  if (lod) {
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6
      m.gem(
        i % 2 ? gold : shine,
        0.277 * sin(a),
        -0.427 + 0.23 * cos(a),
        -0.105 + 0.044 * cos(a),
        0.053,
        0.076,
        -0.012,
      )
    }
    m.gem(blue, 0, -0.425, -0.122, 0.179, 0.204, -0.024)
    m.gem(gold, 0, -0.425, -0.145, 0.138, 0.169, -0.025)
    m.gem(red, 0, -0.425, -0.164, 0.072, 0.104, -0.01)
  }
}

function pollera(m, lod) {
  const n = [8, 16, 32][lod]
  const r = (y, w) => [y, w, 0.94 * w]
  m.loft(teal, n, [r(0.051, 0.148), r(-0.105, 0.3), r(-0.36, 0.471), r(-0.478, 0.498)], 0.08)
  m.loft(ivory, n, [r(-0.459, 0.48), r(-0.51, 0.467), r(-0.519, 0.339)], 0.08)
  if (!lod) return
  for (const [y, w, c] of [
    [-0.173, 0.356, coral],
    [-0.336, 0.463, gold],
    [-0.397, 0.496, coral],
    [-0.449, 0.503, shine],
  ]) {
    m.loft(c, n, [r(y, w), r(y - 0.029, w + 0.009)], 0.08)
  }
  if (lod === 2)
    for (let j = 0; j < n; j += 2) {
      const a = ((j + 1) * tau) / n
      m.ball(j % 4 ? ivory : gold, 0.42 * sin(a), -0.273, 0.396 * cos(a), 0.028, 0.039, 0.027, 4)
    }
}

function jacket(m, kind, lod) {
  const diablo = kind === 0,
    woman = kind === 1,
    n = [5, 8, 12][lod]
  const trim = woman ? coral : gold,
    main = diablo ? red : woman ? teal : navy
  m.loft(main, n, [
    [-0.053, 0.192, 0.14],
    [0.123, 0.143, 0.112],
    [0.382, 0.233, 0.15],
    [0.476, 0.221, 0.12],
    [0.53, 0.075, 0.073],
  ])
  m.loft(diablo ? gold : skin, n, [
    [0.485, 0.078, 0.075],
    [0.65, 0.069, 0.064],
  ])
  if (lod) {
    m.loft(trim, n, [
      [0.033, 0.184, 0.138],
      [0.104, 0.164, 0.124],
    ])
    m.loft(shine, n, [
      [0.035, 0.185, 0.139],
      [0.049, 0.181, 0.136],
    ])
    if (woman) {
      m.loft(coral, n, [
        [0.48, 0.178, 0.13],
        [0.41, 0.296, 0.179],
        [0.297, 0.271, 0.166],
        [0.238, 0.21, 0.147],
      ])
      m.loft(gold, n, [
        [0.297, 0.277, 0.17],
        [0.27, 0.253, 0.166],
      ])
    }
    for (const s of [-1, 1]) {
      if (diablo) {
        m.cone(gold, [s * 0.013, 0.223, 0.139], [s * 0.213, 0.443, 0.083], 0.023, 0.036, n)
        m.cone(shine, [s * 0.025, 0.217, 0.148], [s * 0.207, 0.355, 0.114], 0.009, 0.017, n)
      } else if (!woman) {
        m.cone(gold, [s * 0.018, 0.432, 0.146], [s * 0.207, 0.453, 0.074], 0.016, 0.023, n)
      }
      m.ball(gold, s * 0.23, 0.473, 0, 0.114, 0.05, 0.125, n)
      if (lod === 2) {
        for (let k = -2; k <= 2; k++) {
          const x = s * (0.237 + k * 0.037)
          m.cone(shine, [x, 0.477, 0.103], [x, 0.377, 0.122], 0.012, 0.007, 4)
        }
      }
    }
    if (diablo) {
      m.gem(gold, 0, 0.346, 0.162, 0.085, 0.119)
      m.gem(blue, 0, 0.346, 0.178, 0.061, 0.093)
      m.gem(teal, 0, 0.346, 0.193, 0.035, 0.061)
      m.gem(blue, 0, 0.065, 0.14, 0.062, 0.051)
      m.loft(blue, n, [
        [0.022, 0.209, 0.145],
        [-0.128, 0.245, 0.174],
      ])
      m.loft(gold, n, [
        [-0.107, 0.251, 0.183],
        [-0.133, 0.253, 0.185],
      ])
      if (lod === 2)
        for (let k = -3; k <= 3; k++) {
          const a = (k * PI) / 7
          m.gem(shine, 0.217 * sin(a), -0.051, 0.174 * cos(a), 0.032, 0.048)
        }
    } else for (let i = 0; i < 4; i++) m.gem(gold, 0, 0.196 + i * 0.06, 0.17, 0.018, 0.022)
  }
  if (kind === 2) {
    // Brass trumpet with a rolled bell, valve block and return loop.
    m.cone(shine, [0, 0.566, 0.13], [0, 0.568, 0.558], 0.017, 0.027, n)
    m.cone(gold, [0, 0.568, 0.558], [0, 0.57, 0.741], 0.032, 0.126, n)
    m.cone(ochre, [0, 0.57, 0.741], [0, 0.57, 0.67], 0.126, 0.02, n)
    m.cone(shine, [0, 0.57, 0.74], [0, 0.57, 0.751], 0.134, 0.134, n)
    if (lod) {
      for (let i = 0; i < 3; i++)
        m.cone(gold, [0, 0.457, 0.318 + i * 0.046], [0, 0.604, 0.318 + i * 0.046], 0.018, 0.017, 5)
      m.cone(gold, [0, 0.451, 0.256], [0, 0.45, 0.503], 0.018, 0.016, 5)
      m.cone(shine, [0, 0.45, 0.503], [0, 0.565, 0.532], 0.018, 0.014, 5)
    }
  }
}

function sleeve(m, s, kind, lod) {
  const n = [4, 6, 8][lod],
    c = [red, teal, navy][kind]
  const u = [0, 0, 0]
  const elbow = kind === 2 ? [s * 0.092, -0.186, 0.167] : [s * 0.05, -0.287, 0.025]
  const hand = kind === 2 ? [-s * 0.163, 0.076, 0.363] : [s * 0.147, -0.487, 0.212]
  m.cone(c, u, elbow, 0.111, 0.068, n)
  m.cone(c, elbow, hand, 0.082, 0.046, n)
  m.ball(kind === 0 ? ivory : skin, ...hand, 0.057, 0.074, 0.063, n)
  if (lod) {
    m.ball(c, ...elbow, 0.079, 0.075, 0.077, n)
    m.cone(
      gold,
      elbow,
      elbow.map((v, i) => v * 0.81 + hand[i] * 0.19),
      0.086,
      0.081,
      n,
    )
    m.cone(
      gold,
      hand.map((v, i) => v * 0.724 + elbow[i] * 0.276),
      hand,
      0.064,
      0.047,
      n,
    )
    if (s === 1 && kind !== 2) {
      m.sheet(ivory, hand, [0.173, -0.538, 0.232], [0.354, -0.721, 0.298], [0.182, -0.774, 0.226])
      m.sheet(0xd2e4fd, hand, [0.182, -0.774, 0.226], [0.129, -0.759, 0.167], [0.076, -0.583, 0.147])
    }
  }
}

function rig(kind, lod) {
  const [chest, head, train, left, right, thigh, boot, foot] = Array.from(
    { length: 8 },
    () => new Tailor(),
  )
  const n = [4, 6, 9][lod],
    woman = kind === 1
  jacket(chest, kind, lod)
  if (kind === 0) {
    mask(head, lod)
    mantle(train, lod)
  } else {
    face(head, woman, lod)
    if (woman) pollera(train, lod)
  }
  sleeve(left, -1, kind, lod)
  sleeve(right, 1, kind, lod)
  thigh.cone([blue, skin, navy][kind], [0, 0.02, 0], [0, -0.415, 0], 0.108, 0.08, n)
  boot.loft(woman ? skin : kind ? navy : blue, n, [
    [0.048, 0.08, 0.077],
    [-0.117, 0.087, 0.092],
    [-0.373, 0.058, 0.061],
  ])
  foot.ball(onyx, 0, -0.012, 0.055, 0.084, 0.074, 0.159, n)
  if (lod) {
    foot.loft(onyx, n, [
      [-0.045, 0.078, 0.144, 0, 0.059],
      [-0.079, 0.078, 0.144, 0, 0.059],
      [-0.081, 0, 0, 0, 0.059],
    ])
    if (kind === 0) {
      boot.loft(gold, n, [
        [0.004, 0.084, 0.086],
        [-0.042, 0.088, 0.089],
      ])
      boot.loft(gold, n, [
        [-0.28, 0.072, 0.077],
        [-0.314, 0.071, 0.075],
      ])
      boot.gem(gold, 0, -0.161, 0.096, 0.055, 0.099)
      boot.gem(red, 0, -0.161, 0.112, 0.032, 0.064)
    }
  }
  return [chest, head, train, left, right, thigh, boot, foot].map((p) =>
    p.faces.length ? p.mesh() : null,
  )
}

// Keep the centres of the blocks fixed so that one can always walk through.
// Ease the transverse axes near a corner instead of letting the rows overlap.
function cast(length) {
  const entries = []
  const order = [0, 0, 0, 2, 2, 1, 1, 1, 1, 2, 0, 0, 0, 0, 2, 2, 1]
  for (let row = 0; 5.45 * row < length; row++) {
    const m = 5 + row * 5.45
    const kind = order[row % order.length]
    for (const side of [-1, 1, -3, 3]) {
      const station = m + (Math.abs(side) === 3 ? 0.91 : 0) + side * 0.12
      const across = side * 0.968 + Math.sign(side) * 0.22
      const rng = sin(row * 72.32 + side * 3.67)
      entries.push({
        x: 0,
        z: 0,
        station,
        across,
        kind,
        row,
        side,
        yaw: 0,
        seed: row * 0.724 + side * 0.09 + rng * 0.19,
        height: 1 + rng * 0.039 - (kind === 1 ? 0.062 : 0),
        dist: 0,
      })
    }
  }
  return entries
}

function shadow() {
  const n = 48,
    bytes = new Uint8Array(n * n * 4)
  for (let i = 0; i < n * n; i++) {
    const a = (((i % n) + 0.5) * 2) / n - 1,
      b = ((Math.floor(i / n) + 0.5) * 2) / n - 1
    bytes[4 * i + 3] = Math.round(145 * max(0, 1 - a * a - b * b) ** 1.3)
  }
  const texture = new T.DataTexture(bytes, n, n)
  texture.magFilter = T.LinearFilter
  texture.needsUpdate = true
  const material = new T.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -1,
  })
  const geo = new T.PlaneGeometry(1.65, 1.04).rotateX(-PI / 2)
  return new T.InstancedMesh(geo, material, 180)
}

export function createParade(scene, sample, length) {
  const cycle = Math.floor((length + 26) / 5.45) * 5.45
  const dancers = cast(cycle - 0.01)
  // Sample the centre line once, smoothing the direction of the rows around corners.
  const path = Array.from({ length: Math.ceil(cycle * 2) + 8 }, (_, i) => {
    const m = i * 0.5 - 32
    const a = sample(m - 4.5),
      b = sample(m + 4.5)
    const len = hypot(b.x - a.x, b.z - a.z)
    const center = sample(m)
    return {
      x: center.x * 0.52 + (a.x + b.x) * 0.24,
      z: center.z * 0.52 + (a.z + b.z) * 0.24,
      dx: (b.x - a.x) / len,
      dz: (b.z - a.z) / len,
    }
  })
  const surface = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.64,
    metalness: 0.08,
    side: T.DoubleSide,
  })
  surface.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'attribute vec3 alternateColor; attribute float dye;\n' +
      shader.vertexShader.replace(
        '#include <color_vertex>',
        '#include <color_vertex>\nvColor.rgb=mix(vColor.rgb,alternateColor,dye);',
      )
  }
  const shade = shadow()
  const batches = [shade]
  const puppets = [0, 1, 2].map((kind) =>
    [0, 1, 2].map((lod) => {
      const sizes = [120, 35, 14]
      return rig(kind, lod).map((g, i) => {
        if (!g) return null
        const part = new T.InstancedMesh(g, surface, sizes[lod] * (i >= 5 ? 2 : 1))
        g.setAttribute(
          'dye',
          new T.InstancedBufferAttribute(new Float32Array(part.count), 1).setUsage(
            T.DynamicDrawUsage,
          ),
        )
        part.name = ['Diablada', 'Polleras', 'Banda de bronces'][kind]
        part.castShadow = lod > 0
        batches.push(part)
        return part
      })
    }),
  )
  for (const mesh of batches) {
    mesh.count = 0
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled = false
    mesh.receiveShadow = true
    scene.add(mesh)
  }
  const root = new T.Matrix4(),
    torso = new T.Matrix4(),
    thigh = new T.Matrix4(),
    local = new T.Matrix4()
  const euler = new T.Euler()
  const frustum = new T.Frustum(),
    projection = new T.Matrix4()
  const bounds = new T.Sphere(new T.Vector3(), 3.6)
  const pool = []
  const rot = (matrix, x, y, z) => matrix.makeRotationFromEuler(euler.set(x, y, z, 'YXZ'))
  let dye = 0
  function pose(mesh, matrix) {
    mesh.geometry.attributes.dye.setX(mesh.count, dye)
    mesh.setMatrixAt(mesh.count++, matrix)
  }
  function add(mesh, parent, x, y, z, rx = 0, ry = 0, rz = 0) {
    rot(local, rx, ry, rz).setPosition(x, y, z).premultiply(parent)
    pose(mesh, local)
  }

  function dance(person, time, lod) {
    const { kind, side, row, seed, height, yaw, x, z } = person
    dye =
      kind === 1
        ? row % 2
        : kind === 2
          ? Math.floor(row / 9) % 2
          : row % 17 >= 10 || row % 17 === 2
            ? 1
            : 0
    const [body, head, train, handL, handR, legs, boots, feet] = puppets[kind][lod]
    const devil = kind === 0,
      woman = kind === 1
    const beat = (time * PI * 128) / 60 + seed
    const swing = sin(beat),
      weight = cos(beat),
      step = weight * weight
    const pulse = sin(beat * 0.5)
    const scale = height * min(1, max(0.001, (156 - person.dist) * 0.11))
    // Short turns on the downbeat, with the pollera following the hips.
    const t = (time * 0.125 + row * 0.089 + side * 0.019 + 1) % 1
    const turn = min(1, max(0, (t - 0.51) * 5))
    const spin = woman || (devil && row % 3 === 1) ? tau * turn * turn * (3 - 2 * turn) : 0
    const turnBeat = (time / 15 + row * 0.13) % 1
    const salute = min(1, max(0, (turnBeat - 0.38) * 10)) - min(1, max(0, (turnBeat - 0.79) * 10))
    const angle = yaw + (kind === 2 ? 0 : PI * (1 - salute)) + spin + swing * 0.126 + pulse * 0.105
    const drift = swing * (devil ? 0.125 : 0.079)
    const forward = pulse * 0.262
    const xx = x + cos(yaw) * drift + sin(yaw) * forward
    const zz = z - sin(yaw) * drift + cos(yaw) * forward
    const supportAngle = (weight > 0 ? 1 : -1) * swing * 0.214
    const plantedY = 0.408 * cos(supportAngle) + 0.372 * cos(supportAngle + 0.07) + 0.081
    const groundY = person.meter > 3055 ? socavonFloor(xx, zz) : 0
    const y = groundY + (plantedY + (devil ? 0.05 : woman ? 0.011 : 0) * step * step) * scale
    root.makeRotationY(angle).scale(bounds.center.setScalar(scale)).setPosition(xx, y, zz)
    shade.setMatrixAt(
      shade.count++,
      local.makeRotationY(yaw).scale(bounds.center.setScalar(scale)).setPosition(xx, groundY + 0.033, zz),
    )
    rot(torso, devil ? 0.045 * pulse : 0.025, weight * 0.164, swing * 0.076).premultiply(root)
    pose(body, torso)
    add(
      head,
      torso,
      0,
      devil ? 0.742 : 0.657,
      0,
      devil ? 0.082 * weight : 0,
      kind === 2 ? 0 : 0.17 * pulse,
      -swing * 0.053,
    )
    if (devil)
      add(train, torso, 0, 0.465, -0.147, 0.19 + 0.126 * weight, 0.34 * swing, -0.101 * weight)
    if (woman) add(train, root, 0, 0.046, 0, 0.075 * weight, -0.35 * weight, swing * 0.15)
    for (const s of [-1, 1]) {
      const arm = s < 0 ? handL : handR
      const raise =
        (devil ? 0.9 : woman ? 0.41 : 0) + (s * weight * 0.65 + pulse * 0.36) * (kind === 2 ? 0 : 1)
      add(arm, torso, s * 0.22, 0.425, 0, kind === 2 ? 0 : -0.34 + s * swing * 0.36, 0, s * raise)
      const lift = max(0, weight * s) ** 2
      const flex = devil ? 0.925 : 0.432
      const legAngle = -s * swing * 0.214 - lift * flex
      const kneeAngle = 0.07 + lift * flex * 1.28
      rot(thigh, legAngle, 0, s * 0.054)
        .setPosition(s * 0.102, 0, 0)
        .premultiply(root)
      pose(legs, thigh)
      add(boots, thigh, 0, -0.408, 0, kneeAngle, 0, 0)
      // Resolve the ankle rotation back to horizontal as the sole touches down.
      const ankleY = -0.408 - 0.372 * cos(kneeAngle)
      add(feet, thigh, 0, ankleY, -0.372 * sin(kneeAngle), -legAngle + 0.2 * lift, 0, -s * 0.054)
    }
  }

  function update(time, x, z, meter = 0, camera = null) {
    for (const batch of batches) batch.count = 0
    const camAlt = camera ? altitude(camera.position.x, camera.position.z) : 0
    if (camera) {
      camera.updateMatrixWorld()
      frustum.setFromProjectionMatrix(
        projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      )
    }
    pool.length = 0
    const travel = max(0, time - 4) * 0.5
    for (const p of dancers) {
      p.meter = ((p.station + travel + 31) % cycle) - 31
      const u = (p.meter + 32) * 2
      const i = Math.floor(u),
        f = u - i,
        a = path[i],
        b = path[i + 1]
      if (Math.abs(a.x - x) > 161 || Math.abs(a.z - z) > 161) continue
      const dx = a.dx + f * (b.dx - a.dx),
        dz = a.dz + f * (b.dz - a.dz)
      const across = p.across * (p.meter < 1485 ? 1 : Math.min(1, profileAt(p.meter).stand * 0.19))
      p.x = a.x + f * (b.x - a.x) + dz * across
      p.z = a.z + f * (b.z - a.z) - dx * across
      p.yaw = Math.atan2(dx, dz)
      p.dist = hypot(x - p.x, z - p.z)
      if (p.dist >= 156) continue
      if (p.dist < 1.65) {
        const side = (p.x - x) * dz - (p.z - z) * dx < 0 ? -1 : 1
        const step = side * (1.65 - p.dist) * 0.68
        p.x += dz * step
        p.z -= dx * step
      }
      const groundY = p.meter > 3055 ? socavonFloor(p.x, p.z) : 0
      bounds.center.set(p.x, groundY + 1.2 + (camera ? altitude(p.x, p.z) - camAlt : 0), p.z)
      if (camera && !frustum.intersectsSphere(bounds)) continue
      pool.push(p)
    }
    pool.sort((a, b) => a.dist - b.dist)
    for (let i = 0; i < min(pool.length, 120); i++) {
      const p = pool[i]
      const lod = i < 12 && p.dist < 13 ? 2 : i < 33 && p.dist < 39 ? 1 : 0
      dance(p, time, lod)
    }
    for (const batch of batches) {
      batch.visible = batch.count > 0
      if (batch.count) {
        if (batch !== shade) batch.geometry.attributes.dye.needsUpdate = true
        batch.instanceMatrix.clearUpdateRanges()
        batch.instanceMatrix.addUpdateRange(0, batch.count * 16)
        batch.instanceMatrix.needsUpdate = true
      }
    }
  }
  function dispose() {
    for (const mesh of batches) {
      scene.remove(mesh)
      mesh.geometry.dispose()
      mesh.dispose()
    }
    shade.material.map.dispose()
    shade.material.dispose()
    surface.dispose()
  }
  // References to the actual visible dancers for the moving map labels.
  return { update, dispose, visible: pool }
}
