import * as T from 'three'
import { altitude, floorAtDatum, levelObject } from './grade'
import { sacredArt } from './socavonArt'
import * as M from './oeste/materia'
import { atrioBlocked, buildPlazaEnsemble } from './atrio'

// Coordinates in metres. The facade is parallel to the long axis of the nave.
// OSM way 502237976 fixes the footprint. Updated to 2024–2026 Basílica Menor & Atrio architecture.
const { PI, cos, sin, hypot, abs, max, min, floor, atan2 } = Math
const origin = [-17.967477, -67.118897],
  az = 1.813,
  ca = cos(az),
  sa = sin(az)
const defaultOrigin = {
  x: (origin[1] + 67.10514) * 105770,
  z: (-17.95875 - origin[0]) * 111195,
}
export const SOCAVON_COTA = 34.4
const sides = [-1, 1],
  gold = 0xe5ae47,
  bright = 0xffde86,
  ivory = 0xf7eed7,
  white = 0xfff9ec,
  stucco = 0xf2f0e8,
  trimSand = 0xc8b494,
  trimLight = 0xd8c8ac,
  dadoStone = 0x9e998e,
  skirtStone = 0x827d74,
  graniteDark = 0x3b3d43,
  graniteTread = 0x64676e,
  graniteTreadAlt = 0x5a5d64,
  graniteNos = 0x7a7e86,
  graniteGroove = 0x2f3136,
  steel = 0xc8ccd0,
  iron = 0x252936,
  stone = 0xc4b299,
  ochre = 0xf2f0e8,
  amber = 0x9b622e,
  brick = 0x874536,
  rose = 0xb88b78,
  roseLight = 0xc69e8a,
  roseDark = 0xa37866,
  walnut = 0x68301c,
  oak = 0x98532f,
  wood = 0x824023,
  dark = 0x48241e,
  blue = 0x123878,
  cobalt = 0x174997,
  brass = 0xa27532,
  gray = 0x9b9080,
  plaster = 0xe6dfd0
const blocks = [0xb5a398, 0xb9ad98, 0x9d8979, 0xafa496, 0xcbbb9e, 0xb5a894, 0xc3b6a4]
// Qué materia es cada color; lo que falta aquí queda liso.
const MATERIA = new Map([
  ...[stucco, white, 0xd8dcd8].map((c) => [c, M.CAL]),
  ...[trimSand, trimLight, stone, ivory, plaster, 0xd8ccb8, 0xe8e0d0, 0xa89b8a, 0x887e74, ...blocks].map((c) => [
    c,
    M.CANTERA,
  ]),
  ...[rose, roseLight, roseDark, 0xd8b8a4, 0xdcb9a6].map((c) => [c, M.ROSA]),
  ...[dadoStone, skirtStone].map((c) => [c, M.SILLAR]),
  ...[graniteDark, graniteTread, graniteTreadAlt, graniteNos, graniteGroove, 0x3d3d42].map((c) => [c, M.GRANITO]),
  ...[walnut, oak, wood, dark, 0x7c4627, 0x6d3b20].map((c) => [c, M.MADERA]),
  ...[0x943b45, 0xb85560, 0xa84852, 0xa44550, 0xb95a65, 0xa94a54, 0xb4b8b8, 0xa4a9ab, 0x8c939a].map((c) => [
    c,
    M.CHAPA,
  ]),
  ...[0x78603b, 0x493b25, 0x524536, 0x6d5d48, 0x3f372e, 0x4a4035, 0x574c3e, 0x2e2a26].map((c) => [c, M.BRONCE]),
])
const MATERIA_PLAZA = new Map([
  ...[0x8b4e42, 0x764136, 0x9c5b4b, 0x693a31, 0x915344, 0x7e483c, 0x73443a, 0x5d352c, 0x633930].map((c) => [c, M.ROCA]),
  ...[0xd6bd95, 0xc5ab84, 0xe0ca9f, 0xc6ac85, 0xd5c8b2, 0xe5dac4, 0xdcd0b8, 0xcbbba0, 0xe8dec9, 0xe6dbc4, 0xc9b694].map(
    (c) => [c, M.CANTERA],
  ),
  ...[0x584e40, 0x726450, 0x635b4c].map((c) => [c, M.BRONCE]),
  ...[0x9a9288, 0x9e978e, 0x8e867c, 0x7c746d, 0x88847c].map((c) => [c, M.HORMIGON]),
  ...[0xcfb485, 0x7a5636, 0x47332a].map((c) => [c, M.MADERA]),
  ...[0x8f2c34, 0x1e4c8a, 0x8a2835].map((c) => [c, M.ESTUCO]),
  // Colegio de la plaza.
  ...[0xe3cf9a, 0xe9d8a8, 0xcbb988, 0xd2bf8e, 0xb65f4a, 0xbd6751, 0x9a523a, 0x8c4632].map((c) => [c, M.ESTUCO]),
  ...[0x9c9a94, 0xc4c3be, 0xb9b8b2, 0xa6a29a, 0xa09c94, 0x9a958b, 0x8d8a82, 0x8d877c, 0x8b8780, 0x8a857b, 0x77736a, 0x77726a, 0x6a655e, 0x8f8579, 0xb9a88c].map(
    (c) => [c, M.HORMIGON],
  ),
  ...[0x5c4a40, 0x55463e, 0x4a3c36, 0x3f3230].map((c) => [c, M.MADERA]),
  ...[0x4c2220, 0x5c2a27, 0x5a3a34, 0x6b3a30, 0xb4babb, 0xa9b0b2].map((c) => [c, M.CHAPA]),
  [0x8f4d3a, M.TEJA],
])
// Dentro, los blancos son yeso pintado y no cantera. Pilares y arcos de ladrillo
// visto y zócalo granate, como en la panorámica interior de la basílica.
const ladrillo = 0x7f6152,
  zocalo = 0x6b2f2c
const MATERIA_NAVE = new Map([
  ...MATERIA,
  ...[ivory, plaster, white, 0xf6e8ca, 0xf4ead5, 0xba9a82, 0xc9b99e].map((c) => [c, M.CAL]),
  ...[0x94332a, 0x902f21, zocalo].map((c) => [c, M.ESTUCO]),
  ...[brick, ladrillo, 0x76594a, 0x86695a].map((c) => [c, M.LADRILLO]),
  ...[0xcfc2ae, 0xdccfba, 0xd6c7b0, 0xd2c3ae, 0xd8cbb6, 0xc69c80, 0xa97760, 0x976448, 0xd4b19b, 0xdcbfa6, 0xae9580, 0xd1bfa1].map(
    (c) => [c, M.LABRADA],
  ),
  ...[0x835038, 0xa1633a, 0x9e5c31, 0x98613b, 0xb8773e, 0xb87135, 0xad6c37].map((c) => [c, M.MADERA]),
])
const level = 0.84,
  centre = 10.4,
  portal = 12.8,
  jamb = 1.53,
  limit = 23.2
const RAMP_X0 = 17.0,
  RAMP_X1 = 21.65,
  RAMP_Z1 = 13.5,
  SOUTH_X = -24.5,
  SOUTH_R_TOP = 7.37,
  SOUTH_ARC = PI * 0.233,
  TREAD = 0.4,
  MAX_STEPS = 24
const HANDRAIL_XS = [-24.5, -15.5, -6.8, 5.5]
const rows = [
  -15, -13.95, -12.9, -11.85, -10.8, -9.75, -8.7, -5.9, -4.85, -3.8, -2.75, -1.7, -0.65, 0.4, 3.4, 4.45,
  5.5, 6.55, 7.6, 8.65, 9.7, 15, 16.05, 17.1, 18.15, 19.2,
]
const piers = [-17.8, -11, -4.2, 2.6, 9.4, 16.2, 22.6]
const geometryCache = new Map()

function toWorldAt(x, z, o = defaultOrigin) {
  return [o.x + ca * x + sa * z, o.z - sa * x + ca * z]
}
function zTop(x) {
  if (x >= RAMP_X0) return 5.75 + 0.0032 * (RAMP_X0 + 2.0) ** 2
  const cx = max(SOUTH_X, x)
  return 5.75 + 0.0032 * (cx + 2.0) ** 2
}
function stepDrop(k) {
  return k <= 8 ? k * 0.13 : 8 * 0.13 + (k - 8) * 0.145
}
function stepRunAt(x, o = defaultOrigin) {
  if (x >= RAMP_X0) return RAMP_Z1 - zTop(RAMP_X0)
  const z0 = zTop(x)
  const hTerrace = SOCAVON_COTA + level
  for (let k = 1; k <= MAX_STEPS; k++) {
    const [wx, wz] = toWorldAt(x, z0 + k * TREAD, o)
    if (hTerrace - stepDrop(k) <= altitude(wx, wz) + 0.04) return (k - 0.5) * TREAD
  }
  return MAX_STEPS * TREAD
}
function southStepRunAt(ang, o = defaultOrigin) {
  const hTerrace = SOCAVON_COTA + level
  for (let k = 1; k <= MAX_STEPS; k++) {
    const r = SOUTH_R_TOP + k * TREAD
    const [wx, wz] = toWorldAt(SOUTH_X - sin(ang) * r, cos(ang) * r, o)
    if (hTerrace - stepDrop(k) <= altitude(wx, wz) + 0.04) return (k - 0.5) * TREAD
  }
  return MAX_STEPS * TREAD
}
function rampWorldHeight(lx, lz, o = defaultOrigin) {
  const z0 = zTop(RAMP_X0)
  const t = max(0, min(1, (lz - z0) / (RAMP_Z1 - z0)))
  const [bx, bz] = toWorldAt(lx, RAMP_Z1, o)
  const hBot = altitude(bx, bz) + 0.055
  const hTop = SOCAVON_COTA + level
  const [wx, wz] = toWorldAt(lx, lz, o)
  return max(altitude(wx, wz) + 0.04, hTop * (1 - t) + hBot * t)
}

// Bake repeated detail into indexed layers rather than issuing a draw call per ornament.
function layer(group, material, name, materias = MATERIA) {
  const clases = material.userData.clases ? [] : null
  const p = [],
    rgb = [],
    n = [],
    uv = [],
    ix = []
  const vertex = new T.Vector3(),
    v = new T.Vector3(),
    axis = new T.Vector3(0, 1, 0),
    tint = new T.Color()
  const q = new T.Quaternion(),
    rot = new T.Euler(),
    mat = new T.Matrix4(),
    normal = new T.Matrix3(),
    scale = new T.Vector3()
  function add(key, make, color, x, y, z, w, h, d, ax = 0, ay = 0, az = 0, direction = null) {
    let g = geometryCache.get(key)
    if (!g) {
      g = make()
      geometryCache.set(key, g)
    }
    if (direction) q.setFromUnitVectors(axis, direction)
    else q.setFromEuler(rot.set(ax, ay, az, 'YXZ'))
    mat.compose(v.set(x, y, z), q, scale.set(w, h, d))
    normal.getNormalMatrix(mat)
    const { position: a, normal: b } = g.attributes
    tint.set(color)
    const base = p.length / 3
    let clase = 0
    if (clases) {
      clase = materias.get(color) || 0
      // Una pieza tendida se parte a tizones; una en pie, a hiladas.
      if (clase === M.CANTERA && (abs(az) > 0.05 || w > h * 1.6 || d > h * 1.6)) clase = M.MOLDURA
      if (clase === M.MADERA && max(w, d) > h * 1.25) clase = w > d ? M.TABLA_X : M.TABLA_Z
    }
    for (let i = 0; i < a.count; i++) {
      clases?.push(clase)
      vertex.fromBufferAttribute(a, i).applyMatrix4(mat)
      p.push(vertex.x, vertex.y, vertex.z)
      vertex.fromBufferAttribute(b, i).applyNormalMatrix(normal)
      n.push(vertex.x, vertex.y, vertex.z)
      const value = 0.94 + Math.min(0.07, a.getY(i) * 0.135)
      rgb.push(tint.r * value, tint.g * value, tint.b * value)
    }
    const index = g.index
    for (let j = 0; j < (index?.count || a.count); j++) ix.push(base + (index ? index.array[j] : j))
  }
  function quad(col, a, b, c, d, tile = -1, v0 = 0, v1 = 1) {
    const offset = p.length / 3
    vertex.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    v.set(c[0] - a[0], c[1] - a[1], c[2] - a[2])
    vertex.cross(v).normalize()
    tint.set(col)
    const clase = clases && (materias.get(col) || 0)
    for (const pt of [a, b, c, d]) {
      clases?.push(clase)
      p.push(...pt)
      n.push(vertex.x, vertex.y, vertex.z)
      rgb.push(tint.r, tint.g, tint.b)
    }
    if (tile >= 0) {
      const l = (tile % 4) / 4 + 0.001,
        r = l + 0.248,
        bot = (1 - Math.floor(tile / 4)) * 0.5 + 0.001
      uv.push(l, bot + 0.498 * v0, r, bot + 0.498 * v0, r, bot + 0.498 * v1, l, bot + 0.498 * v1)
    }
    ix.push(offset, offset + 1, offset + 2, offset, offset + 2, offset + 3)
  }
  function uvQuad(a, b, c, d, uvs) {
    const offset = p.length / 3
    vertex.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    v.set(c[0] - a[0], c[1] - a[1], c[2] - a[2])
    vertex.cross(v).normalize()
    for (const pt of [a, b, c, d]) {
      p.push(...pt)
      n.push(vertex.x, vertex.y, vertex.z)
      rgb.push(1, 1, 1)
      clases?.push(0)
    }
    uv.push(...uvs)
    ix.push(offset, offset + 1, offset + 2, offset, offset + 2, offset + 3)
  }
  const panel = (tile, x, y, z, w, h, yaw = 0) => {
    const a = (cos(yaw) * w) / 2,
      b = (-sin(yaw) * w) / 2
    quad(
      0xffffff,
      [x - a, y - h / 2, z - b],
      [x + a, y - h / 2, z + b],
      [x + a, y + h / 2, z + b],
      [x - a, y + h / 2, z - b],
      tile,
    )
  }
  const box = (...args) => add('box', () => new T.BoxGeometry(), ...args)
  const orb = (...args) => add('orb', () => new T.IcosahedronGeometry(1, 0), ...args)
  function column(c, x, y, z, r, h, rt = r, segments = 12, ang = 0) {
    const ratio = rt / r
    add(
      'c' + segments + '/' + ratio,
      () => new T.CylinderGeometry(ratio, 1, 1, segments),
      c,
      x,
      y,
      z,
      r,
      h,
      r,
      0,
      ang,
    )
  }
  function rod(c, a, b, r, k = 6) {
    vertex.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const h = vertex.length()
    add(
      'r' + k,
      () => new T.CylinderGeometry(1, 1, 1, k),
      c,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      r,
      h,
      r,
      0,
      0,
      0,
      vertex.normalize(),
    )
  }
  function arch(c, x, y, z, r, rise, w, d, k = 22, yaw = 0) {
    for (let j = 0; j < k; j++) {
      const a = ((j + 0.5) * PI) / k,
        angle = Math.atan2(rise * cos(a), -r * sin(a))
      const len = (hypot(r * sin(a), rise * cos(a)) * PI) / k
      box(
        c,
        x + r * cos(a) * cos(yaw),
        y + rise * sin(a),
        z - r * cos(a) * sin(yaw),
        len + w * 0.14,
        w,
        d,
        0,
        yaw,
        angle,
      )
    }
  }
  function finish() {
    const g = new T.BufferGeometry()
    for (const [id, arr, size] of [
      ['position', p, 3],
      ['normal', n, 3],
      ['color', rgb, 3],
      ['uv', uv, 2],
    ])
      if (arr.length) g.setAttribute(id, new T.Float32BufferAttribute(arr, size))
    if (clases) {
      const rgba = new Uint8Array(clases.length * 4)
      for (let i = 0; i < clases.length; i++) {
        for (let k = 0; k < 3; k++) rgba[i * 4 + k] = max(0, min(255, Math.round(rgb[i * 3 + k] * 255)))
        rgba[i * 4 + 3] = clases[i]
      }
      g.setAttribute('color', new T.BufferAttribute(rgba, 4, true))
    }
    g.setIndex(ix)
    const m = new T.Mesh(g, material)
    m.name = name
    m.receiveShadow = true
    group.add(m)
    return m
  }
  return { quad, uvQuad, box, orb, column, rod, arch, panel, finish }
}

function star(b, x, y, z, r, col = gold, points = 8, yaw = 0, pitch = 0) {
  const pt = (a, d) => {
    const w = sin(a) * d,
      h = cos(a) * d
    return [
      x + cos(yaw) * w + sin(yaw) * sin(pitch) * h,
      y + cos(pitch) * h,
      z - sin(yaw) * w + cos(yaw) * sin(pitch) * h,
    ]
  }
  const s = PI / points
  for (let i = 0; i < points; i++) {
    const a = 2 * s * i
    b.quad(col, [x, y, z], pt(a + s, r * 0.36), pt(a, r), pt(a - s, r * 0.36))
  }
}

function facadeGlass(b, x, y, z, r, h) {
  const { box, rod, arch } = b
  const cy = y + h - r
  box(0x2f3335, x, (y + cy) / 2, z, r * 2, cy - y, 0.1)
  rod(0x2f3335, [x, cy, z - 0.055], [x, cy, z + 0.055], r, 24)
  for (const s of sides) box(ivory, x + s * (r + 0.067), (y + cy) / 2, z + 0.05, 0.134, cy - y, 0.15)
  arch(ivory, x, cy, z + 0.05, r + 0.07, r + 0.07, 0.138, 0.15, 17)
  for (let k = 0; k < 9; k++) {
    const a = (k * PI) / 8
    rod(0x655542, [x, cy, z + 0.09], [x + r * cos(a), cy + r * sin(a), z + 0.09], 0.025)
  }
  const num = Math.max(4, Math.floor(r * 7))
  for (let j = 1; j < num; j++)
    box(0x716652, x - r + (2 * r * j) / num, (cy + y) / 2, z + 0.09, 0.032, cy - y, 0.04)
  for (let a = y + 0.2; a < cy; a += 0.37) box(0x655542, x, a, z + 0.113, 2 * r, 0.033, 0.05)
  box(ivory, x, y, z + 0.06, r * 2 + 0.43, 0.132, 0.29)
}

function doorway(b, x, open) {
  const { box, column, rod, orb, arch } = b
  const trim = open ? trimSand : rose,
    accent = open ? trimLight : roseLight,
    deep = open ? stone : roseDark,
    cy = 4.13
  for (const s of sides) {
    const width = open ? 1.15 : 2.71
    box(trim, x + s * (jamb + width / 2), 3.6, 0.575, width, 5.55, 0.56)
    box(accent, x + s * (jamb + 0.17), 2.55, 0.76, 0.34, 3.43, 0.49)
    for (let i = 0; i < 6; i++)
      box(
        open ? blocks[(i + 2) % 7] : i % 2 ? roseLight : rose,
        x + s * (jamb + 0.19),
        1.135 + i * 0.528,
        0.97,
        0.36,
        0.499,
        0.13,
      )
    if (!open) {
      // Historic 18th-century Compañía de Jesús rose-ochre sandstone baroque portal:
      // paired fluted columns, baroque scroll volutes (aletas), urn finials & niche statuette.
      for (let k = 0; k < 2; k++) {
        const a = x + s * (2.32 + 1.24 * k)
        box(deep, a, 3.74, 0.86, 0.76, 5.14, 0.38)
        for (let i = -2; i <= 2; i++) column(accent, a + 0.125 * i, 3.55, 1.091, 0.067, 3.94, 0.067, 8)
        for (const [y, w, h] of [
          [1.15, 0.9, 0.51],
          [1.47, 0.87, 0.13],
          [1.68, 0.72, 0.14],
          [5.47, 0.72, 0.16],
          [5.61, 0.83, 0.115],
          [5.77, 0.9, 0.13],
          [6.14, 0.82, 0.57],
          [6.49, 0.98, 0.12],
          [6.74, 1, 0.21],
        ])
          box(trim, a, y, 1.07, w, h, w * 0.58)
        column(accent, a, 7.11, 1.05, 0.31, 0.55, 0.23)
        orb(accent, a, 7.53, 1.05, 0.29, 0.41, 0.29)
        column(deep, a, 7.89, 1.05, 0.075, 0.16, 0.036)
        for (let i = 0; i < 7; i++) box(rose, x + s * 2.94, 1.35 + i * 0.62, 0.95, 0.43, 0.59, 0.18)
      }
      // Baroque scroll volutes (aletas) curving smoothly from upper niche to outer finials
      for (let j = 0; j < 14; j++) {
        const t = j / 13
        const vx = x + s * (1.72 + t * 1.52)
        const vy = 9.32 - t * 2.28 + 0.28 * sin(t * PI)
        const dvx = s * 1.52
        const dvy = -2.28 + 0.28 * PI * cos(t * PI)
        box(roseLight, vx, vy, 0.79, 0.34, 0.32, 0.42, 0, 0, atan2(dvy, dvx))
      }
      orb(roseLight, x + s * 3.16, 7.05, 0.86, 0.26, 0.26, 0.24)
      const tx = x + s * 1.39
      box(trim, tx, 8.33, 0.792, 0.44, 2.63, 0.41)
      for (const y of [7.19, 7.45, 9.32, 9.46, 9.73]) box(accent, tx, y, 0.88, 0.76, 0.12, 0.65)
      for (let i = -1; i <= 1; i++) column(0xd8b8a4, tx + i * 0.12, 8.36, 1.016, 0.053, 1.73, 0.053, 6)
      orb(accent, tx, 10.09, 0.8, 0.25, 0.395, 0.25)
    } else {
      // Active 1992 classical portal: sandstone pilasters, pediment, sunburst fanlight & open glass-wood leaves
      const a = x + s * 2.02
      box(trimSand, a, 3.54, 0.96, 0.37, 5.35, 0.38)
      for (const y of [1, 1.33, 4.22, 5.77, 6.15]) box(trimLight, a, y, 1.01, 0.64, 0.16, 0.58)
      for (let k = 0; k < 3; k++)
        box(
          k === 1 ? trimSand : ivory,
          x + s * 1.22,
          6.64 + 0.13 * k,
          0.87,
          2.72,
          0.115,
          0.49,
          0,
          0,
          -s * 0.41,
        )
      // Open walnut & glass leaves folded neatly inside the jamb thickness
      box(wood, x + s * 1.45, 2.485, -0.12, 0.14, 3.29, 1.54)
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 6; j++) {
          box(j > 3 ? 0x35404a : oak, x + s * 1.367, 1.17 + j * 0.522, -0.61 + i * 0.481, 0.07, 0.418, 0.395)
          if (j <= 3) orb(brass, x + s * 1.296, 1.17 + j * 0.522, -0.61 + i * 0.481, 0.044, 0.052, 0.052)
        }
      box(gold, x + s * 1.277, 2, 0.42, 0.06, 0.37, 0.052)
    }
  }
  for (let j = 0; j < 19; j++) {
    const a = ((j + 0.5) * PI) / 19
    box(
      open ? blocks[(j * 5) % 7] : j % 2 ? roseLight : rose,
      x + 1.748 * cos(a),
      cy + 1.748 * sin(a),
      0.78,
      0.416 + (j === 9 ? 0.125 : 0),
      0.326,
      0.58,
      0,
      0,
      a,
    )
    orb(open ? 0xd8c8ac : 0xdcb9a6, x + 1.735 * cos(a), cy + 1.735 * sin(a), 1.083, 0.076, 0.088, 0.042)
  }
  arch(deep, x, cy, 0.9, 1.554, 1.554, 0.118, 0.41, 28)
  arch(accent, x, cy, 0.81, 1.982, 1.982, 0.108, 0.55, 28)
  for (let j = 0; j < 3; j++)
    box(j === 1 ? deep : accent, x, 6.12 + j * 0.13, 0.815, open ? 4.96 : 8.23, 0.126, 0.63)
  if (open) {
    // Fill curved spandrels above the arch + semicircular sunburst glazed fanlight transom (y = 4.13..5.66)
    for (let i = 0; i < 32; i++) {
      const dx = jamb * ((i + 0.5) / 16 - 1),
        h = 6.12 - cy - Math.sqrt(jamb * jamb - dx * dx)
      box(trimSand, x + dx, 6.12 - h / 2, 0.346, jamb / 16 + 0.002, h, 0.95)
    }
    // Semicircular transom bar & glazed radial sunburst fanlight strictly in upper arch (y >= cy = 4.13)
    box(wood, x, cy, 0.62, jamb * 2.02, 0.11, 0.16)
    const fanR = jamb - 0.05
    for (let k = 0; k < 18; k++) {
      const a0 = (k * PI) / 18,
        a1 = ((k + 1) * PI) / 18
      b.quad(
        0x26323e,
        [x, cy + 0.04, 0.62],
        [x + fanR * cos(a0), cy + 0.04 + fanR * sin(a0), 0.62],
        [x + fanR * cos(a1), cy + 0.04 + fanR * sin(a1), 0.62],
        [x, cy + 0.04, 0.62],
      )
    }
    arch(gold, x, cy + 0.04, 0.67, jamb * 0.48, jamb * 0.48, 0.05, 0.05, 16)
    for (let k = 1; k < 10; k++) {
      const a = (k * PI) / 10
      rod(
        gold,
        [x, cy + 0.04, 0.67],
        [x + (jamb - 0.06) * cos(a), cy + 0.04 + (jamb - 0.06) * sin(a), 0.67],
        0.028,
      )
    }
    for (let j = 0; j < 10; j++) {
      const w = 4.25 * (1 - j / 10)
      box(stucco, x, 6.448 + 0.095 * j, 0.76, w, 0.1, 0.17)
    }
    star(b, x, 6.73, 0.907, 0.34, trimSand, 8)
  } else {
    box(walnut, x, (cy + level) / 2, 0.739, jamb * 2, cy - level, 0.16)
    rod(walnut, [x, cy, 0.65], [x, cy, 0.813], jamb, 26)
    for (let i = 0; i < 10; i++) {
      const a = (i - 4.5) * 0.292,
        h = cy + Math.sqrt(jamb * jamb - a * a) - 1.05
      box(i % 2 ? 0x7c4627 : 0x6d3b20, x + a, level + 0.5 * h, 0.831, 0.283, h, 0.054)
      for (let j = 0; j < h - 0.12; j += 0.42)
        orb(dark, x + a, level + 0.22 + j, 0.89, 0.069, 0.069, 0.072)
    }
    for (const y of [1.52, 3.78, 4.12]) box(dark, x, y, 0.922, 2.97, 0.092, 0.046)
    box(trim, x, 7.72, 0.615, 3.66, 3.42, 0.48)
    facadeGlass(b, x, 7.25, 0.88, 0.75, 1.92)
    box(accent, x, 9.65, 0.79, 3.65, 0.23, 0.63)
    box(accent, x, 10.03, 0.69, 1.58, 0.56, 0.47)
    arch(accent, x, 10.22, 0.705, 0.65, 0.39, 0.236, 0.45, 10)
    star(b, x, 10.19, 0.968, 0.329, deep)
    // Bronze Virgin statuette in upper niche
    column(0x524536, x, 7.816, 1.081, 0.46, 1.03, 0.14)
    orb(0x6d5d48, x, 8.404, 1.089, 0.151, 0.184, 0.14)
    column(gold, x, 8.61, 1.09, 0.127, 0.145, 0.19)
  }
}

function belfry(b, fieldstone, starLayer) {
  const { box, orb, column, rod, quad } = b
  const x = -8.88,
    z = -1.44
  // 1919 Neo-Gothic square bell tower plinth clad in multicolored Andean fieldstone (0.84..9.75 m)
  box(dadoStone, x, 9.654, z, 4.28, 0.78, 4.28)
  box(0x887e74, x, 5.25, z, 4.18, 8.82, 4.18)
  const fx0 = x - 2.13,
    fx1 = x + 2.13,
    fz0 = z - 2.13,
    fz1 = z + 2.13
  const fy0 = level,
    fy1 = 9.52
  const fu = (fx1 - fx0) / M.PIEDRA_M,
    fv = (fy1 - fy0) / M.PIEDRA_M,
    deLado = (k) => [k, k, k + fu, k, k + fu, k + fv, k, k + fv]
  fieldstone.uvQuad([fx0, fy0, fz1], [fx1, fy0, fz1], [fx1, fy1, fz1], [fx0, fy1, fz1], deLado(.37))
  fieldstone.uvQuad([fx1, fy0, fz0], [fx0, fy0, fz0], [fx0, fy1, fz0], [fx1, fy1, fz0], deLado(1.41))
  fieldstone.uvQuad([fx1, fy0, fz1], [fx1, fy0, fz0], [fx1, fy1, fz0], [fx1, fy1, fz1], deLado(2.83))
  fieldstone.uvQuad([fx0, fy0, fz0], [fx0, fy0, fz1], [fx0, fy1, fz1], [fx0, fy1, fz0], deLado(4.19))
  // Subtle cut-stone corner quoins on fieldstone tower shaft
  for (const sx of sides)
    for (const sz of sides)
      for (let j = 0; j < 11; j++)
        box(
          blocks[(j * 3 + (sx > 0 ? 1 : 0)) % 7],
          x + sx * 2.02,
          1.25 + j * 0.76,
          z + sz * 2.02,
          j % 2 ? 0.34 : 0.28,
          0.34,
          j % 2 ? 0.28 : 0.34,
        )

  // Three upper neo-gothic limestone/cream stages (9.95..19.60 m)
  const towerStone = 0xd8ccb8,
    towerTrim = 0xe8e0d0
  for (const [y, w, h] of [
    [9.95, 3.96, 3.98],
    [14.12, 3.21, 3.44],
    [17.68, 2.64, 1.92],
  ]) {
    for (const i of sides)
      for (const j of sides) {
        const a = x + (i * (w - 0.54)) / 2,
          d = z + (j * (w - 0.54)) / 2
        box(towerStone, a, y + h * 0.5, d, 0.54, h, 0.54)
        column(towerTrim, a, y + h + 0.4, d, 0.226, 0.56, 0.027)
      }
    if (y < 12) {
      for (const s of sides)
        for (const dir of [0, 1])
          box(
            towerStone,
            x + (s * dir * (w - 0.5)) / 2,
            y + h / 2,
            z + (s * (1 - dir) * (w - 0.5)) / 2,
            dir ? 0.49 : 0.43,
            h,
            dir ? 0.43 : 0.49,
          )
    }
    // Pointed paired gothic lancets (stage 1) & single belfry arches (stage 2)
    for (const s of sides)
      for (const dir of [0, 1]) {
        const point = (dx, height, depth) => [
          x + (dir ? s * depth : dx),
          y + height,
          z + (dir ? dx : s * depth),
        ]
        for (const dx of y < 12 ? [-0.818, 0.818] : [0]) {
          const r = y < 12 ? 0.619 : y < 17 ? 1.075 : 0.786
          const rise = y < 17 ? 1.145 : 0.01
          for (const side of sides)
            for (let j = 0; j < 7; j++) {
              const at = (i, d, top = false) => {
                const a = i / 7
                return point(
                  dx + side * r * a,
                  top ? h : h - 0.24 - rise * (1 - Math.sqrt(1 - a * 0.49 - a * a * 0.51)),
                  d,
                )
              }
              for (const d of [w / 2, w / 2 - 0.49]) {
                quad(towerStone, at(j, d), at(j + 1, d), at(j + 1, d, true), at(j, d, true))
              }
              quad(
                0xa89b8a,
                at(j, w / 2),
                at(j + 1, w / 2),
                at(j + 1, w / 2 - 0.49),
                at(j, w / 2 - 0.49),
              )
            }
        }
        if (y < 12)
          quad(
            0x36322f,
            point(-1.42, 0, 0.859),
            point(1.42, 0, 0.859),
            point(1.42, h, 0.859),
            point(-1.42, h, 0.859),
          )
        if (y > 17)
          // Solid cream-stone attic wall (backing for the iconic 8-point white star on the east face)
          quad(
            dir === 0 && s === 1 ? stucco : 0x5c554c,
            point(-0.92, 0.06, w / 2 - 0.14),
            point(0.92, 0.06, w / 2 - 0.14),
            point(0.92, h, w / 2 - 0.14),
            point(-0.92, h, w / 2 - 0.14),
          )
      }
    for (let j = 0; j < 3; j++)
      box(
        j === 1 ? trimSand : towerTrim,
        x,
        y - 0.19 + 0.13 * j,
        z,
        w + 0.26 + 0.139 * j,
        0.132,
        w + 0.26 + 0.139 * j,
      )
  }
  // Iconic 2024–2026 large 3D 8-pointed white/silver illuminated star (~1.85 m Ø) on east attic face
  const starZ = z + 1.38,
    starY = 18.66
  star(b, x, starY, starZ - 0.05, 0.96, 0xd4dbe4, 8)
  star(starLayer, x, starY, starZ + 0.02, 0.93, 0xf8fbff, 8)
  star(starLayer, x, starY, starZ + 0.06, 0.52, 0xffffff, 8)
  starLayer.orb(0xffffff, x, starY, starZ + 0.08, 0.14, 0.14, 0.09)

  // Hanging bronze bell in belfry stage
  box(dark, x, 16.77, z, 2.73, 0.22, 0.3)
  column(0x78603b, x, 15.761, z, 0.615, 1.615, 0.27, 18)
  column(0x493b25, x, 14.936, z, 0.736, 0.214, 0.59, 18)
  orb(iron, x, 14.707, z, 0.128, 0.251, 0.128)

  // Steep metallic silver-gray pyramidal spire + iron finial cross (height ~23.1 m)
  box(towerTrim, x, 19.655, z, 2.94, 0.2, 2.94)
  column(0x8c939a, x, 20.85, z, 2.06, 2.38, 0, 4, PI / 4)
  for (const s of sides)
    for (const t of sides) rod(0xb8c0c8, [x, 22.05, z], [x + s * 1.48, 19.73, z + t * 1.48], 0.038)
  box(iron, x, 22.58, z, 0.096, 1.78, 0.096)
  box(iron, x, 22.84, z, 1.18, 0.088, 0.088)
}

function buildCurvedAtrio(b, tileLayer, o) {
  const { box, column, rod, quad } = b
  const hTerrace = SOCAVON_COTA + level

  // Sample ordered boundary points along top terrace edge (south 42° arc + main parabolic curve)
  const samples = []
  const nArc = 10
  for (let i = 0; i <= nArc; i++) {
    const ang = SOUTH_ARC * (1 - i / nArc)
    samples.push({
      x: SOUTH_X - sin(ang) * SOUTH_R_TOP,
      z: cos(ang) * SOUTH_R_TOP,
      nx: -sin(ang),
      nz: cos(ang),
      bx: SOUTH_X,
      bz: 0,
      isArc: true,
    })
  }
  const nMain = 34
  for (let i = 1; i <= nMain; i++) {
    const x = SOUTH_X + (i / nMain) * (RAMP_X0 - SOUTH_X)
    const z = zTop(x)
    const dzdx = 0.0064 * (x + 2.0)
    const len = hypot(1, dzdx)
    samples.push({
      x,
      z,
      nx: -dzdx / len,
      nz: 1 / len,
      bx: x,
      bz: 0.0,
      isArc: false,
    })
  }

  // 1. Elevated cream octagonal-tiled Atrio terrace deck (y = level = 0.84)
  for (let i = 0; i < samples.length - 1; i++) {
    const p0 = samples[i],
      p1 = samples[i + 1]
    // The arc fans out from a single point. The quad takes its normal from the
    // first triangle, so it has to start at the rim or the floor turns black.
    tileLayer.uvQuad(
      [p1.x, level, p1.z],
      [p0.x, level, p0.z],
      [p0.bx, level, p0.bz],
      [p1.bx, level, p1.bz],
      [p1.x, p1.z, p0.x, p0.z, p0.bx, p0.bz, p1.bx, p1.bz],
    )
  }
  // North terrace landing feeding the accessibility ramp (x in [RAMP_X0, RAMP_X1], z in [0, zTop(RAMP_X0)])
  const zRamp0 = zTop(RAMP_X0)
  tileLayer.uvQuad(
    [RAMP_X0, level, 0],
    [RAMP_X1, level, 0],
    [RAMP_X1, level, zRamp0],
    [RAMP_X0, level, zRamp0],
    [RAMP_X0, 0, RAMP_X1, 0, RAMP_X1, zRamp0, RAMP_X0, zRamp0],
  )
  // Solid plinth skirt strictly inside the terrace walls so no underside or corner ever protrudes
  box(graniteDark, -1.4, level - 1.75, 2.85, 45.8, 3.45, 5.5)

  // Dark granite coping lip along top curved terrace edge
  for (let i = 0; i < samples.length - 1; i++) {
    const p0 = samples[i],
      p1 = samples[i + 1]
    const dx = p1.x - p0.x,
      dz = p1.z - p0.z
    const segLen = hypot(dx, dz)
    const yaw = atan2(-dz, dx)
    box(graniteNos, (p0.x + p1.x) * 0.5, level - 0.022, (p0.z + p1.z) * 0.5, segLen + 0.06, 0.056, 0.24, 0, yaw)
  }

  // 2. 24 concentric sweeping charcoal-granite amphitheater steps with crisp tread/riser contrast
  //    Each step extends strictly downward until it tucks smoothly beneath sloped Plaza paving.
  for (let k = 1; k <= MAX_STEPS; k++) {
    const yPrev = k === 1 ? level : level - stepDrop(k - 1)
    const yCur = level - stepDrop(k)
    const dIn = (k - 1) * TREAD
    const dOut = k * TREAD
    const tCol = k % 2 ? graniteTread : graniteTreadAlt
    for (let i = 0; i < samples.length - 1; i++) {
      const s0 = samples[i],
        s1 = samples[i + 1]
      const pt = (s, d) =>
        s.isArc
          ? [SOUTH_X + s.nx * (SOUTH_R_TOP + d), s.nz * (SOUTH_R_TOP + d)]
          : [s.x, s.z + d]
      const [x0i, z0i] = pt(s0, dIn)
      const [x1i, z1i] = pt(s1, dIn)
      const [x0o, z0o] = pt(s0, dOut)
      const [x1o, z1o] = pt(s1, dOut)
      // Vertical riser from yPrev down to yCur
      quad(graniteDark, [x0i, yCur, z0i], [x1i, yCur, z1i], [x1i, yPrev, z1i], [x0i, yPrev, z0i])
      // Horizontal polished slate-granite tread at yCur
      quad(tCol, [x0i, yCur, z0i], [x1i, yCur, z1i], [x1o, yCur, z1o], [x0o, yCur, z0o])
      // Crisp beveled step nosing highlight + subtle dark anti-slip groove
      const [x0n, z0n] = pt(s0, dOut - 0.065)
      const [x1n, z1n] = pt(s1, dOut - 0.065)
      const [x0g, z0g] = pt(s0, dOut - 0.115)
      const [x1g, z1g] = pt(s1, dOut - 0.115)
      quad(
        graniteNos,
        [x0n, yCur + 0.005, z0n],
        [x1n, yCur + 0.005, z1n],
        [x1o, yCur + 0.005, z1o],
        [x0o, yCur + 0.005, z0o],
      )
      quad(
        graniteGroove,
        [x0g, yCur + 0.004, z0g],
        [x1g, yCur + 0.004, z1g],
        [x1n, yCur + 0.004, z1n],
        [x0n, yCur + 0.004, z0n],
      )
    }
  }

  // 3. Radial brushed stainless-steel tubular handrails across the curved granite steps
  function buildStairRail(x0, z0, dirX, dirZ, runLen) {
    const nPosts = max(2, Math.round(runLen / 1.45))
    const topPts = [],
      midPts = []
    for (let j = 0; j <= nPosts; j++) {
      const d = (j / nPosts) * runLen
      const rx = x0 + dirX * d,
        rz = z0 + dirZ * d
      const k = max(0, floor(d / TREAD))
      const yStep = k === 0 ? level : level - stepDrop(min(MAX_STEPS, k))
      column(steel, rx, yStep + 0.48, rz, 0.026, 0.96, 0.026, 8)
      column(graniteDark, rx, yStep + 0.03, rz, 0.06, 0.06, 0.06, 8)
      topPts.push([rx, yStep + 0.94, rz])
      midPts.push([rx, yStep + 0.52, rz])
    }
    for (let j = 0; j < nPosts; j++) {
      rod(steel, topPts[j], topPts[j + 1], 0.028, 8)
      rod(steel, midPts[j], midPts[j + 1], 0.018, 6)
    }
  }
  for (const rx of HANDRAIL_XS) {
    const run = stepRunAt(rx, o)
    buildStairRail(rx, zTop(rx) + 0.15, 0, 1, max(1.2, run - 0.15))
  }

  // 4. South 42° radial retaining cheek wall & stainless-steel balustrade (clean edge clear of Adolfo Mier)
  const sDirX = -sin(SOUTH_ARC),
    sDirZ = cos(SOUTH_ARC)
  const sRun = southStepRunAt(SOUTH_ARC, o)
  const sTotal = SOUTH_R_TOP + sRun
  // Solid granite & white plaster cheek wall from (-24.5, 0) along 42° to step toe
  for (let i = 0; i < 16; i++) {
    const r0 = (i / 16) * sTotal,
      r1 = ((i + 1) / 16) * sTotal
    const rm = (r0 + r1) * 0.5
    const yTop = rm <= SOUTH_R_TOP ? level + 0.18 : level - stepDrop(min(MAX_STEPS, 1 + floor((rm - SOUTH_R_TOP) / TREAD))) + 0.18
    const yBot = -2.4
    box(
      rm <= SOUTH_R_TOP ? stucco : graniteDark,
      SOUTH_X + sDirX * rm,
      (yTop + yBot) * 0.5,
      sDirZ * rm,
      0.32,
      yTop - yBot,
      r1 - r0 + 0.08,
      0,
      -SOUTH_ARC,
    )
    box(
      graniteTread,
      SOUTH_X + sDirX * rm,
      yTop + 0.04,
      sDirZ * rm,
      0.38,
      0.08,
      r1 - r0 + 0.08,
      0,
      -SOUTH_ARC,
    )
  }
  buildStairRail(SOUTH_X + sDirX * 0.4, sDirZ * 0.4, sDirX, sDirZ, SOUTH_R_TOP - 0.4)
  buildStairRail(SOUTH_X + sDirX * (SOUTH_R_TOP + 0.15), sDirZ * (SOUTH_R_TOP + 0.15), sDirX, sDirZ, max(1.2, sRun - 0.15))

  // 5. Wide Walkable North Accessibility Ramp (x in [17.0, 21.65], z in [6.905, 13.50])
  const nRampSeg = 14
  for (let i = 0; i < nRampSeg; i++) {
    const za = zRamp0 + (i / nRampSeg) * (RAMP_Z1 - zRamp0)
    const zb = zRamp0 + ((i + 1) / nRampSeg) * (RAMP_Z1 - zRamp0)
    const y0a = rampWorldHeight(RAMP_X0, za, o) - SOCAVON_COTA
    const y1a = rampWorldHeight(RAMP_X1, za, o) - SOCAVON_COTA
    const y0b = rampWorldHeight(RAMP_X0, zb, o) - SOCAVON_COTA
    const y1b = rampWorldHeight(RAMP_X1, zb, o) - SOCAVON_COTA
    tileLayer.uvQuad(
      [RAMP_X0, y0a, za],
      [RAMP_X1, y1a, za],
      [RAMP_X1, y1b, zb],
      [RAMP_X0, y0b, zb],
      [RAMP_X0, za, RAMP_X1, za, RAMP_X1, zb, RAMP_X0, zb],
    )
    // Dark granite side cheek walls extending well below sloped Plaza paving
    quad(graniteDark, [RAMP_X0, -1.8, za], [RAMP_X0, -1.8, zb], [RAMP_X0, y0b + 0.12, zb], [RAMP_X0, y0a + 0.12, za])
    quad(graniteDark, [RAMP_X1, -1.8, zb], [RAMP_X1, -1.8, za], [RAMP_X1, y1a + 0.12, za], [RAMP_X1, y1b + 0.12, zb])
  }
  // North cheek curb along x = RAMP_X1 from facade (z = 0.4) to ramp top (z = zRamp0), clean seam with Convento
  box(graniteDark, RAMP_X1, -0.5, zRamp0 * 0.5 + 0.2, 0.28, 2.95, zRamp0 - 0.2)
  box(graniteTread, RAMP_X1, level + 0.08, zRamp0 * 0.5 + 0.2, 0.34, 0.1, zRamp0 - 0.15)
  // Brushed stainless-steel double handrails flanking the North Accessibility Ramp (x = 17.02 & 21.62)
  for (const rx of [RAMP_X0 + 0.04, RAMP_X1 - 0.04]) {
    const nP = 6
    const topR = [],
      midR = []
    const zStart = rx > 20 ? 0.8 : zRamp0
    for (let j = 0; j <= nP; j++) {
      const rz = zStart + (j / nP) * (RAMP_Z1 - zStart)
      const yr = rz <= zRamp0 ? level : rampWorldHeight(rx, rz, o) - SOCAVON_COTA
      column(steel, rx, yr + 0.48, rz, 0.026, 0.96, 0.026, 8)
      topR.push([rx, yr + 0.94, rz])
      midR.push([rx, yr + 0.52, rz])
    }
    for (let j = 0; j < nP; j++) {
      rod(steel, topR[j], topR[j + 1], 0.028, 8)
      rod(steel, midR[j], midR[j + 1], 0.018, 6)
    }
  }

  // 6. Five dark charcoal-granite steps up to the Historic Compañía de Jesús Portal (x = -17)
  for (let i = 0; i < 5; i++) {
    const w = 8.7 - i * 0.28
    const zFront = 2.9 - i * 0.36
    const yStep = level + (i + 1) * 0.13
    box(graniteDark, -17, level + (i + 1) * 0.065, zFront * 0.5 + 0.35, w, (i + 1) * 0.13, zFront - 0.7)
    box(i % 2 ? graniteTread : 0x3d3d42, -17, yStep - 0.022, zFront - 0.18, w + 0.04, 0.046, 0.38)
  }
  // Sleek stainless-steel handrails flanking the historic portal's 5 dark-granite steps
  for (const s of sides) {
    const hx = -17 + s * 4.18
    column(steel, hx, level + 0.48, 2.82, 0.024, 0.96, 0.024, 8)
    column(steel, hx, level + 0.65 + 0.48, 1.12, 0.024, 0.96, 0.024, 8)
    rod(steel, [hx, level + 0.94, 2.82], [hx, level + 0.65 + 0.94, 1.12], 0.026, 8)
    rod(steel, [hx, level + 0.54, 2.82], [hx, level + 0.65 + 0.54, 1.12], 0.018, 6)
  }
}

function forecourt(b, art, fieldstone, tileLayer, starLayer, o) {
  const { box, orb, column, quad } = b

  // Remodeled 2024–2026 elevated cream-tiled Atrio, curved dark-granite amphitheater steps & north ramp
  buildCurvedAtrio(b, tileLayer, o)

  // Main front facade walls: crisp modern off-white stucco (#F2F0E8), cut-stone dado & deep buried skirt
  const bounds = [
    [-24.39, portal - jamb],
    [portal + jamb, limit],
  ]
  for (const [l, r] of bounds) {
    const x = (l + r) / 2
    box(skirtStone, x, -1.25, 0.214, r - l, 4.2, 0.6)
    box(stucco, x, 5.28, 0.214, r - l, 9.79, 0.554)
    box(dadoStone, x, 1.394, 0.492, r - l, 1.2, 0.156)
  }
  box(stucco, portal, 8, 0.217, jamb * 2, 4.29, 0.56)
  box(trimLight, -0.595, 10.059, 0.183, 47.75, 0.25, 0.968)
  for (const [x, w] of [
    [-23.08, 2.52],
    [8.14, 30.07],
  ]) {
    box(stucco, x, 10.814, 0.235, w, 1.39, 0.477)
    box(trimSand, x, 11.567, 0.255, w + 0.033, 0.14, 0.613)
  }
  // Fluted warm cream-sandstone pilasters framing the four facade zones
  for (const x of [-24.22, -21.41, -12.11, -11.05, 3.39, 9.75, 15.85, 22.85]) {
    box(trimSand, x, 5.865, 0.537, 0.515, 9.964, 0.391)
    for (let i = -1; i <= 1; i++) box(trimLight, x + i * 0.16, 5.899, 0.753, 0.085, 9.497, 0.046)
    for (const y of [1.14, 1.51, 9.83, 10.11, 10.46]) box(plaster, x, y, 0.633, 0.664, 0.166, 0.562)
  }
  // Triangular gables crowning Zone B (historic portal) and Zone D (modern active frontispiece)
  for (const [x, half, rise] of [
    [-17, 5.62, 2.26],
    [portal, 3.23, 1.29],
  ]) {
    const base = x < 0 ? 10.262 : 11.392
    for (const s of sides) {
      quad(
        stucco,
        [x, 0.01 + base, 0.536],
        [x + s * half, base, 0.536],
        [x + s * 0.02, base + rise, 0.536],
        [x, base + rise, 0.536],
      )
      box(
        trimSand,
        x + s * half * 0.5,
        base + rise * 0.5,
        0.513,
        hypot(half, rise) + 0.252,
        0.204,
        0.762,
        0,
        0,
        -s * atan2(rise, half),
      )
    }
  }
  // Slender iron cross atop Zone B historic gable
  box(iron, -17, 13.32, 0.54, 0.075, 1.48, 0.075)
  box(iron, -17, 13.56, 0.54, 0.76, 0.07, 0.07)

  // Zone D modern projecting frontispiece & large dark royal-blue 5-pointed star
  box(stucco, portal, 10.527, 0.596, 5.52, 1.978, 0.056)
  for (const s of sides) {
    const a = portal + 2.71 * s
    box(trimSand, a, 9.2, 0.686, 0.241, 4.55, 0.24)
    box(trimLight, a, 9.2, 0.802, 0.182, 4.55, 0.072)
    box(trimLight, a, 11.63, 0.661, 0.515, 0.238, 0.445)
    box(trimSand, portal + 2.07 * s, 9.16, 0.662, 0.087, 3.178, 0.095)
  }
  box(trimSand, portal, 10.75, 0.664, 4.185, 0.116, 0.101)
  star(b, portal, 13.244, 0.719, 0.96, 0x17326b, 5)
  star(b, portal, 13.244, 0.738, 0.66, 0x28509a, 5)
  orb(gold, portal, 13.24, 0.771, 0.12, 0.126, 0.083)

  // Zone C central wall (x = -11.0..+3.35): textured irregular multicolored Andean fieldstone (0.84..5.65 m)
  // topped by cut-stone belt cornice and crisp white stucco above (5.65..10.2 m)
  box(0x887e74, -3.82, 3.25, 0.58, 14.35, 4.82, 0.18)
  const cwU = 14.35 / M.PIEDRA_M,
    cwV = (5.65 - level) / M.PIEDRA_M
  fieldstone.uvQuad(
    [-11.0, level, 0.69],
    [3.35, level, 0.69],
    [3.35, 5.65, 0.69],
    [-11.0, 5.65, 0.69],
    [0, 0, cwU, 0, cwU, cwV, 0, cwV],
  )
  // Molded sandstone belt ledge separating lower fieldstone from upper white plaster
  box(trimLight, -3.82, 5.72, 0.66, 14.48, 0.18, 0.34)
  box(trimSand, -3.82, 5.58, 0.62, 14.42, 0.12, 0.26)

  // Zone B left bay window + square gray commemorative marble/stone plaque mounted beneath it
  facadeGlass(b, -22.782, 4.796, 0.612, 0.565, 3.233)
  box(0x7c8084, -22.78, 2.92, 0.57, 1.24, 1.18, 0.09)
  box(0x52565a, -22.78, 2.92, 0.62, 1.06, 1.0, 0.04)
  for (let row = 0; row < 4; row++) box(0xbac0c4, -22.78, 3.22 - row * 0.19, 0.65, 0.78, 0.045, 0.02)

  // Zone C narrow arched window cleanly in white plaster band above fieldstone belt cornice + lower tower arch
  facadeGlass(b, -2.443, 5.95, 0.72, 0.694, 3.05)
  facadeGlass(b, -8.894, 0.873, 0.876, 0.473, 2.107)
  // Zone D monumental stained-glass windows flanking active portal
  for (const s of sides) {
    const x = portal + s * 6.497
    facadeGlass(b, x, 3.45, 0.662, 1.312, 5.399)
    art.panel(3, x, 5.464, 0.731, 2.5, 3.949)
    facadeGlass(b, portal + s * 4.076, 1.963, 0.661, 0.766, 3.1)
    art.panel(s === 1 ? 5 : 4, portal + s * 4.076, 3.115, 0.737, 1.415, 2.164)
  }

  // Sculpted bronze bust of Padre Fray Alfonso Massignani on stepped sandstone pedestal (x = -2.47, z = 1.25)
  box(graniteDark, -2.47, level + 0.09, 1.25, 1.28, 0.18, 1.24)
  box(trimSand, -2.47, level + 0.28, 1.25, 1.06, 0.22, 1.02)
  column(trimLight, -2.47, level + 0.96, 1.25, 0.54, 1.18, 0.44, 4, PI / 4)
  box(ivory, -2.47, level + 1.62, 1.25, 0.86, 0.14, 0.84)
  box(0x2e2a26, -2.47, level + 0.96, 1.64, 0.44, 0.48, 0.05) // inscribed bronze dedication plaque
  for (let row = 0; row < 3; row++) box(0x9a8258, -2.47, level + 1.08 - row * 0.11, 1.67, 0.3, 0.025, 0.02)
  // Bronze shoulders, clerical robe & head
  column(0x3f372e, -2.47, level + 1.88, 1.25, 0.36, 0.42, 0.26, 12)
  orb(0x4a4035, -2.47, level + 2.02, 1.25, 0.35, 0.24, 0.22)
  orb(0x574c3e, -2.47, level + 2.34, 1.25, 0.17, 0.22, 0.18)

  doorway(b, -17, false)
  doorway(b, portal, true)
  belfry(b, fieldstone, starLayer)
}

function chapelShell(b, art, calle) {
  const { box, column, quad, rod, orb } = b
  // Converted to nave axes, +x towards the hillside and -z towards the apse.
  // The last five facets wrap the sanctuary behind the retablo.
  const plan = [
    [-10.74, -24.39],
    [-10.74, 23.18],
    [13.58, 23.18],
    [13.58, -22.67],
    [9.1, -25.38],
    [6.93, -25.24],
    [3.7, -29.63],
    [0.14, -30.54],
    [-2.97, -30.13],
  ]
  for (let i = 1; i < plan.length; i++) {
    const [x, z] = plan[i],
      [a, d] = plan[(i + 1) % plan.length]
    const len = hypot(x - a, z - d),
      yaw = Math.atan2(z - d, a - x)
    const u = (a + x) * 0.5,
      v = (d + z) * 0.5
    // Modern crisp off-white exterior walls, stone dado & deep buried foundation skirt (-3.4 m)
    calle.box(skirtStone, u, -1.7, v, len + 0.28, 3.4, 0.52, 0, yaw)
    calle.box(stucco, u, 5.13, v, len + 0.164, 10.26, 0.416, 0, yaw)
    calle.box(dadoStone, u, 1.01, v, len + 0.23, 2.04, 0.48, 0, yaw)
    calle.box(trimLight, u, 9.944, v, len + 0.31, 0.285, 0.55, 0, yaw)
    box(white, u - 0.225 * sin(yaw), 5.78, v - 0.225 * cos(yaw), len + 0.07, 8.13, 0.064, 0, yaw)
    box(dadoStone, u - 0.21 * sin(yaw), 1.01, v - 0.21 * cos(yaw), len + 0.07, 2.04, 0.08, 0, yaw)
    // Zone A South Curving Apse Wing (facets i = 5..8): exterior pilasters & 3 semicircular arched barred windows
    if (i >= 5) {
      // Hasta la cimentación: la calle cae hacia el ábside y la pilastra colgaría.
      calle.box(trimSand, a, 3.35, d, 0.42, 13.5, 0.57, 0, yaw)
      const ox = sin(yaw),
        oz = cos(yaw),
        tx = cos(yaw),
        tz = -sin(yaw)
      const offsets = i === 8 ? [-2.2, 2.2] : i === 7 ? [0] : []
      for (const off of offsets) {
        const wx = u + tx * off + ox * 0.24,
          wz = v + tz * off + oz * 0.24
        const wy = 4.6,
          r = 0.68,
          hRect = 2.0
        calle.box(0x283038, wx, wy + hRect * 0.5, wz, r * 2, hRect, 0.12, 0, yaw)
        calle.rod(0x283038, [wx - ox * 0.05, wy + hRect, wz - oz * 0.05], [wx + ox * 0.05, wy + hRect, wz + oz * 0.05], r, 18)
        calle.arch(trimLight, wx + ox * 0.05, wy + hRect, wz + oz * 0.05, r + 0.08, r + 0.08, 0.14, 0.16, 14, yaw)
        for (const s of sides)
          calle.box(trimLight, wx + tx * s * (r + 0.07) + ox * 0.05, wy + hRect * 0.5, wz + tz * s * (r + 0.07) + oz * 0.05, 0.14, hRect, 0.16, 0, yaw)
        calle.box(trimSand, wx + ox * 0.08, wy - 0.06, wz + oz * 0.08, r * 2 + 0.42, 0.15, 0.28, 0, yaw)
        // Wrought-iron window grille bars
        for (let g = -2; g <= 2; g++)
          calle.box(iron, wx + tx * g * 0.24 + ox * 0.08, wy + hRect * 0.55, wz + tz * g * 0.24 + oz * 0.08, 0.032, hRect + r * 0.65, 0.04, 0, yaw)
        for (let row = 0; row < 4; row++)
          calle.box(iron, wx + ox * 0.08, wy + 0.45 + row * 0.54, wz + oz * 0.08, r * 1.9, 0.032, 0.04, 0, yaw)
      }
    }
  }
  // Interior wall facing the historic portal, leaving the new doorway entirely open.
  for (const [l, r] of [
    [-24.29, portal - jamb],
    [portal + jamb, 23.18],
  ]) {
    box(ivory, -10.291, 5.24, (l + r) * 0.5, 0.09, 9.09, r - l)
    box(0xba9a82, -10.216, 1.549, (l + r) * 0.5, 0.116, 1.44, r - l)
  }
  box(ivory, -10.289, 7.812, portal, 0.09, 3.77, jamb * 2)
  box(0xc9b99e, 13.24, 1.41, 0.071, 0.319, 1.395, 45.41)
  for (const [x, z, l] of [
    [-10.102, -6.71, 35.956],
    [-10.102, 18.67, 8.63],
    [13.107, 0.04, 45.84],
  ]) {
    for (const y of [1.057, 2.034, 2.157]) box(0x976e52, x, y, z, 0.11, 0.098, l)
    for (const y of [8.448, 8.607, 8.858]) box(y > 8.57 ? ivory : gold, x, y, z, 0.26, 0.174, l)
  }
  // Window bays and individual paintings of the processional side aisles.
  for (const s of sides)
    for (let j = 0; j < 6; j++) {
      const x = s < 0 ? -10.077 : 13.086,
        z = piers[j] + 3.4
      if (s < 0 && j === 4) continue
      const col = j % 2 ? brass : amber
      box(col, x, 5.6, z, 0.238, 3.98, 2.39)
      rod(col, [x - 0.12, 7.59, z], [x + 0.12, 7.59, z], 1.182, 24)
      art.panel(3, x - s * 0.135, 5.63, z, 2.11, 3.872, (-s * PI) / 2)
      rod(0xffdfa5, [x - 0.137, 7.479, z], [x + 0.137, 7.479, z], 1.014, 21)
      star(b, x - s * 0.159, 7.625, z, 0.819, amber, 8, PI / 2)
      for (let i = -2; i <= 2; i++) box(0x564136, x - s * 0.177, 5.51, z + i * 0.384, 0.065, 3.71, 0.04)
      for (let i = 0; i < 4; i++) box(0x594737, x - s * 0.175, 3.972 + i * 0.933, z, 0.066, 0.043, 2.19)
      box(plaster, x - s * 0.097, 3.603, z, 0.444, 0.16, 2.73)
      const p = z - 2.221
      box(dark, x, 4.277, p, 0.285, 2.289, 1.65)
      box(gold, x - s * 0.085, 4.277, p, 0.175, 2.173, 1.534)
      art.panel(4 + ((j + (s === 1 ? 1 : 0)) % 4), x - s * 0.183, 4.277, p, 1.336, 1.982, (-s * PI) / 2)
    }
  // Framed entrance to the side chapel, under the choir.
  for (const x of [-6, 0, 6]) {
    box(wood, x, 2.771, 22.753, 3.04, 3.886, 0.128)
    rod(wood, [x, 4.597, 22.68], [x, 4.597, 22.817], 1.518, 24)
    for (let i = -2; i <= 2; i++)
      for (let j = 0; j < 5; j++) box(oak, x + i * 0.573, 1.297 + j * 0.722, 22.632, 0.463, 0.644, 0.09)
    for (let i = -2; i <= 2; i++) box(amber, x + i * 0.533, 4.902, 22.619, 0.073, 0.97, 0.086)
  }
  box(walnut, 0, 5.677, 21.119, 9.67, 0.41, 3.29)
  box(gold, 0, 5.85, 19.527, 9.754, 0.086, 0.191)
  for (let i = -17; i <= 17; i++) column(oak, i * 0.262, 6.323, 19.534, 0.066, 0.93, 0.056, 6)
  box(wood, 0, 6.803, 19.518, 9.68, 0.12, 0.238)
  // Return mouldings at the inner threshold.
  for (const s of sides) {
    box(plaster, -10.17, 2.514, portal + s * 1.691, 0.226, 3.359, 0.316)
    box(brass, -10.031, 2.482, portal + s * 1.659, 0.037, 3.274, 0.069)
    for (const y of [1.35, 4.13]) box(white, -10.136, y, portal + s * 1.72, 0.325, 0.252, 0.565)
  }
  b.arch(plaster, -10.17, 4.13, portal, 1.659, 1.659, 0.248, 0.214, 25, PI / 2)
  b.arch(gold, -10.05, 4.13, portal, 1.603, 1.603, 0.042, 0.072, 25, PI / 2)
  for (let i = -13; i <= 13; i++) {
    const h = 1.849 + 0.75 * cos(i * 0.479)
    column(i % 3 ? 0xb79f7b : brass, i * 0.219, 6.166 + h * 0.5, 21.636, 0.082, h, 0.082, 7)
    column(0x60402b, i * 0.219, 6.345, 21.636, 0.089, 0.106, 0.089, 7)
  }
  for (let x of [-3.172, 3.172]) box(walnut, x, 7.211, 21.813, 0.303, 2.815, 0.392)
  box(walnut, 0, 8.774, 21.79, 6.622, 0.254, 0.491)
  box(gold, 0, 8.957, 21.784, 6.725, 0.098, 0.539)
}

function sideAltars(b, art, lit) {
  const { box, column, rod, arch } = b
  // Recessed stations, gilt frames and votive stands at the heads of the two aisles.
  for (const s of sides) {
    const x = s * 7.216,
      z = -21.65
    box(0xe8d6b0, x, 4.759, z - 1.371, 4.501, 7.63, 2.69)
    box(walnut, x, 4.347, z, 3.104, 5.804, 0.296)
    rod(walnut, [x, 7.213, z - 0.135], [x, 7.213, z + 0.13], 1.557, 26)
    arch(gold, x, 7.213, z + 0.162, 1.436, 1.43, 0.115, 0.128)
    star(lit, x, 7.714, z + 0.199, 0.611, gold, 16)
    for (const a of sides) {
      const u = x + 1.382 * a
      column(white, u, 4.921, z + 0.225, 0.168, 4.254, 0.133)
      for (const y of [2.842, 3.076, 6.968, 7.201]) column(gold, u, y, z + 0.225, 0.221, 0.126)
    }
    box(brass, x, 5.007, z + 0.126, 2.378, 3.905, 0.174)
    box(0xefd28b, x, 5.007, z + 0.21, 2.229, 3.76, 0.092)
    art.panel(s === 1 ? 6 : 7, x, 5.007, z + 0.267, 2.121, 3.635)
    box(oak, x, 2.167, z + 0.36, 3.393, 1.56, 0.761)
    box(white, x, 2.828, z + 0.36, 3.517, 0.172, 1.201)
    for (const j of [-1, 1]) {
      vessel(b, x + j * 1.053, 2.925, z + 0.645, 0.641)
      for (let i = 0; i < 4; i++) {
        const u = x + j * (0.139 + i * 0.166),
          h = 0.387 + 0.134 * sin(i * 2.39)
        column(ivory, u, 2.912 + h * 0.5, z + 0.667, 0.039, h)
        lit.orb(0xffc03f, u, 2.977 + h, z + 0.667, 0.03, 0.082, 0.03)
      }
    }
  }
}

function roof(b) {
  const { box, quad, column } = b
  // Modern 2024–2026 crimson-terracotta corrugated nave roof & crisp white clerestory skylight
  for (const s of sides) {
    const mid = s > 0 ? 7.715 : 5.874
    const w = s > 0 ? 12.459 : 10.917
    const a = s > 0 ? -0.157 : 0.177
    box(0x943b45, s * mid, 10.807, -0.526, w, 0.183, 47.817, 0, 0, a)
    for (let i = 0; i < 167; i++) {
      const z = -24.255 + i * 0.286
      box(i % 4 === 2 ? 0xb85560 : 0xa84852, s * mid, 10.93, z, w, 0.106, 0.151, 0, 0, a)
    }
    box(stucco, s * 3.796, 11.97, -1, 0.172, 1.928, 46.902)
    box(0x4a5964, s * 3.836, 12.465, -1, 0.122, 0.589, 46.587)
    for (let i = 0; i < 39; i++) box(ivory, s * 3.929, 12.465, -23.384 + i * 1.19, 0.143, 0.671, 0.13)
    box(0xa44550, s * 1.951, 13.4, -1, 4.125, 0.244, 47.48, 0, 0, -s * 0.284)
    for (let i = 0; i < 85; i++)
      box(0xb95a65, s * 1.944, 13.555, -24 + i * 0.55, 4.137, 0.078, 0.132, 0, 0, -s * 0.284)
  }
  for (const z of [-24.41, 22.41]) {
    box(stucco, 0, z < 0 ? 12.335 : 11.493, z, 7.633, z < 0 ? 1.127 : 2.815, 0.21)
    quad(stucco, [-3.863, 12.84, z], [3.863, 12.84, z], [0.01, 13.958, z], [0, 13.958, z])
  }
  // Octagonal Crossing Cupola Lantern rising behind the 1919 bell tower (white drum + crimson-terracotta spire)
  const cz = -8.5
  column(stucco, 0, 14.55, cz, 3.35, 3.4, 3.35, 8, PI / 8)
  column(trimLight, 0, 16.3, cz, 3.55, 0.24, 3.55, 8, PI / 8)
  for (let i = 0; i < 8; i++) {
    const ang = (i * PI) / 4
    const wx = sin(ang) * 3.16,
      wz = cz + cos(ang) * 3.16
    box(0x2f3a44, wx, 14.8, wz, 1.12, 1.55, 0.18, 0, ang)
    box(trimLight, wx, 13.95, wz, 1.32, 0.14, 0.26, 0, ang)
  }
  column(0xa94a54, 0, 17.65, cz, 3.62, 2.55, 0.18, 8, PI / 8)
  column(gold, 0, 19.05, cz, 0.22, 0.35, 0.14, 8)
  box(iron, 0, 19.65, cz, 0.08, 1.15, 0.08)
  box(iron, 0, 19.86, cz, 0.72, 0.07, 0.07)

  // Zone A curving apse semi-conical roof: pale silver-gray standing-seam metal (#B6B9B8)
  for (const s of sides) box(0xd8dcd8, s * 6.319, 10.126, -22.571, 3.066, 0.225, 4.327)
  for (let i = 0; i < 28; i++) {
    const a = (i * PI) / 28,
      bAng = ((i + 1) * PI) / 28
    quad(
      i % 2 ? 0xb4b8b8 : 0xa4a9ab,
      [8.6 * cos(a), 10.134, -23.48 - 7.098 * sin(a)],
      [8.6 * cos(bAng), 10.134, -23.48 - 7.098 * sin(bAng)],
      [0.001 * cos(bAng), 13.354, -23.48],
      [0.001 * cos(a), 13.354, -23.48],
    )
  }
}

function vessel(b, x, y, z, k = 1) {
  const { orb, column } = b
  column(brass, x, y + 0.27 * k, z, 0.19 * k, 0.54 * k, 0.399 * k)
  column(gold, x, y + 0.54 * k, z, 0.42 * k, 0.088 * k)
  for (let j = 0; j < 19; j++) {
    const a = j * 2.4,
      h = 0.934 + sin(j * 5.6) * 0.168
    const u = x + cos(a) * 0.34 * k,
      v = z + sin(a) * 0.34 * k
    orb(j % 3 ? 0x38623a : 0x567236, u, y + 0.761 * k, v, k * 0.101, k * 0.359, k * 0.114, 0, -a, 0.73)
    orb(
      j % 5 === 0 ? 0xe9a146 : j % 3 === 0 ? 0xc44631 : 0xfff6db,
      u,
      y + h * k,
      v,
      k * 0.13,
      k * 0.146,
      k * 0.131,
    )
  }
}

function colonnade(b) {
  const { box, column, orb, arch, quad } = b
  // Recessed brick arcades, the soffits set back from the pale and gold pilasters.
  for (const s of sides) {
    const x = s * 4.82
    for (const z of piers) {
      box(ladrillo, x, 3.36, z, 0.954, 5.103, 1.044)
      box(zocalo, x, 1.442, z, 1.43, 1.226, 1.45)
      box(zocalo, x, 0.986, z, 1.553, 0.295, 1.561)
      box(0xe4d6b9, x, 2.051, z, 1.541, 0.182, 1.555)
      box(0xf3eee0, x - s * 0.432, 5.371, z, 0.261, 6.647, 0.673)
      for (let k = -1; k <= 1; k++)
        box(k === 0 ? ivory : gold, x - s * 0.572, 5.257, z + k * 0.237, 0.051, 6.247, 0.059)
      for (const [y, w, h] of [
        [8.276, 0.956, 0.185],
        [8.493, 1.121, 0.178],
        [8.688, 1.224, 0.115],
      ])
        box(y < 8.4 ? gold : ivory, x - s * 0.22, y, z, 0.975, h, w)
    }
    for (let i = 0; i < piers.length - 1; i++) {
      const z = (piers[i] + piers[i + 1]) * 0.5,
        r = (piers[i + 1] - piers[i]) * 0.5 - 0.52
      const base = 5.48
      for (let j = 0; j < 24; j++) {
        const a = (j * PI) / 24,
          d = ((j + 1) * PI) / 24
        for (const dir of sides) {
          const u = x + dir * 0.402
          quad(
            white,
            [u, base + r * sin(a), z + r * cos(a)],
            [u, base + r * sin(d), z + r * cos(d)],
            [u, 9.204, z + r * cos(d)],
            [u, 9.204, z + r * cos(a)],
          )
        }
        const yaw = PI / 2
        const m = (a + d) * 0.5
        box(
          j % 3 ? 0x76594a : 0x86695a,
          x,
          base + (r + 0.076) * sin(m),
          z - (r + 0.076) * cos(m),
          0.41,
          0.255,
          0.986,
          0,
          yaw,
          m + PI / 2,
        )
      }
      arch(plaster, x - s * 0.456, base, z, r + 0.236, r + 0.236, 0.096, 0.11, 24, PI / 2)
    }
    for (const [y, w, h, c] of [
      [8.76, 0.87, 0.216, plaster],
      [8.884, 1.08, 0.104, gold],
      [9.047, 1.214, 0.207, ivory],
      [9.196, 1.324, 0.074, bright],
    ])
      box(c, x, y, 2.368, w, h, 41.327)
    for (let i = 0; i < 65; i++)
      box(brass, x - s * 0.536, 8.731, -17.708 + i * 0.625, 0.195, 0.202, 0.196)
    for (const v of [-18.095, -23.887]) {
      const u = s * 4.336
      column(plaster, u, 1.951, v, 0.696, 1.967)
      column(white, u, 5.451, v, 0.463, 6.611, 0.402, 20)
      for (const y of [2.278, 2.453, 8.166, 8.403, 8.657]) {
        const R = y < 3 ? 0.587 : 0.674
        column(y === 8.403 ? brass : gold, u, y, v, R, 0.145, R, 20)
      }
      for (let j = 0; j < 10; j++)
        orb(bright, u + 0.48 * cos(j * 0.628), 8.303, v + 0.48 * sin(j * 0.628), 0.138, 0.36, 0.166)
      box(ivory, u, 8.817, v, 1.444, 0.253, 1.414)
    }
    arch(brick, x, 5.724, -20.908, 2.611, 2.803, 0.37, 0.822, 24, PI / 2)
  }
}

function vault(b, art, lit) {
  const { box, quad, arch, rod } = b
  const R = 4.77,
    B = 9.095,
    H = 2.387
  const pt = (a, z, dr = 0) => [(R + dr) * cos(a), B + (H + dr) * sin(a), z]
  for (let j = 0; j < 32; j++) {
    const a = (j * PI) / 32,
      d = ((j + 1) * PI) / 32
    quad(j < 5 || j >= 27 ? blue : cobalt, pt(a, 23.302), pt(a, -24.02), pt(d, -24.02), pt(d, 23.302))
  }
  // Vault stars are cut-out eight-point figures, conforming to the tangent of the barrel.
  for (let i = 0; i < 36; i++) {
    const z = -22.535 + i * 1.262
    for (let j = -4; j <= 4; j++) {
      if (j === 0 && i % 3 !== 0) continue
      const a = PI * 0.5 + (j + (i % 2) * 0.466) * 0.264
      const [x, y] = pt(a, z, -0.062)
      const k = j === 0 ? 0.179 : 0.123
      const point = (theta, r) => [
        x - sin(a) * r * sin(theta),
        y + (H / R) * cos(a) * r * sin(theta),
        z + r * cos(theta),
      ]
      for (let l = 0; l < 8; l++) {
        const t = l * PI * 0.25
        lit.quad(
          bright,
          [x, y, z],
          point(t - 0.392, k * 0.282),
          point(t, k * (l % 2 ? 0.64 : 1)),
          point(t + 0.392, k * 0.282),
        )
      }
    }
  }
  // Apse semi-dome, laid in concentric courses.
  const dome = (a, d) => [4.7 * cos(a) * cos(d), B + H * sin(d), -23.9 - 5.38 * sin(a) * cos(d)]
  for (let i = 0; i < 24; i++) {
    const a = (i * PI) / 24,
      t = ((i + 1) * PI) / 24
    for (let j = 0; j < 9; j++) {
      const h = (j * PI) / 18,
        l = ((j + 1) * PI) / 18
      quad(blue, dome(a, h), dome(t, h), dome(t, l), dome(a, l))
      if (i % 4 === 0) rod(gold, dome(a, h), dome(a, l), 0.048)
    }
    const p = dome(a, 0),
      q = dome(t, 0)
    rod(gold, p, q, 0.103)
    quad(white, p, q, [q[0], 1.708, q[2]], [p[0], 1.708, p[2]])
    if (i % 2) {
      for (const h of [0.265, 0.693, 1.061]) {
        const [x, y, z] = dome(a, h)
        star(lit, x * 0.989, y - 0.045, z + 0.043, 0.125, bright, 8, a - PI / 2, 0.78)
      }
    }
  }
  for (const z of [-23.853, -17.832, 20.3]) {
    arch(ivory, 0, 8.77, z, 4.568, 2.518, 0.668, 0.75, 34)
    for (const dz of [-0.389, 0.389]) {
      arch(gold, 0, 8.77, z + dz, 4.366, 2.332, 0.042, 0.043, 34)
      arch(gold, 0, 8.77, z + dz, 4.831, 2.731, 0.061, 0.057, 34)
    }
    for (let j = 0; j < 18; j++) {
      const a = ((j + 0.5) * PI) / 18,
        t = Math.atan2(2.514 * cos(a), -4.568 * sin(a)),
        w = (hypot(2.514 * cos(a), 4.568 * sin(a)) * PI) / 18
      const x = 4.568 * cos(a),
        y = 8.77 + 2.514 * sin(a)
      box(brass, x, y, z + 0.411, w * 0.724, 0.373, 0.044, 0, 0, t)
      box(ivory, x, y, z + 0.445, w * 0.618, 0.281, 0.042, 0, 0, t)
    }
  }
  for (const s of sides) {
    const x = s === 1 ? 9 : -7.616,
      w = s === 1 ? 8.72 : 5.893
    const a = x - w / 2,
      cerro = s === 1,
      fondo = cerro ? -22.235 : -24.899
    box(0x98613b, x, 9.494, (23.081 + fondo) / 2, w, 0.8, 23.081 - fondo)
    if (cerro)
      quad(0x98613b, [a, 9.094, fondo], [a + w, 9.094, fondo], [chaflan(-24.899), 9.094, -24.899], [a, 9.094, -24.899])
    for (let i = 0; i <= 6; i++) {
      const u = a + (i * w) / 6,
        z = cerro ? max(-24.568, -22.67 + (u - 13.1) / 1.653) : -24.568
      box(oak, u, 8.997, (23.126 + z) / 2, 0.098, 0.248, 23.126 - z)
    }
    for (let j = 0; j <= 34; j++) {
      const z = -24.53 + 1.394 * j,
        l = cerro ? min(w, chaflan(z) - a) : w
      box(j % 5 ? wood : brass, a + l / 2, 8.958, z, l, 0.254, 0.139)
    }
  }
  for (let j = 0; j < 4; j++) {
    const z = -13.721 + j * 9.048
    box(brass, 0, 11.253, z, 2.06, 0.072, 2.727)
    box(ivory, 0, 11.204, z, 1.977, 0.059, 2.644)
    art.quad(
      0xffffff,
      [-0.884, 11.17, z + 1.217],
      [0.884, 11.17, z + 1.217],
      [0.884, 11.17, z - 1.217],
      [-0.884, 11.17, z - 1.217],
      4 + j,
    )
    chandelier(b, lit, 0, 7.434, z, 3.756, 1)
    for (const s of sides) chandelier(b, lit, s * 7.439, 6.889, z, 2.277, 0.72)
  }
}

function chandelier(b, lit, x, y, z, h, k) {
  const { column, orb, rod } = b
  column(iron, x, y + h / 2, z, 0.027, h, 0.027, 7)
  column(brass, x, y + 0.085 * k, z, 0.261 * k, 0.473 * k, 0.105 * k)
  orb(gold, x, y - 0.188 * k, z, 0.161 * k, 0.2 * k, 0.161 * k)
  for (let j = 0; j < 7; j++) {
    const a = (j * PI * 2) / 7,
      u = x + cos(a) * 0.734 * k,
      v = z + sin(a) * 0.734 * k
    rod(gold, [x, y, z], [u, y - 0.043 * k, v], 0.032 * k)
    column(amber, u, y + 0.061 * k, v, 0.044 * k, 0.186 * k, 0.149 * k)
    lit.column(0xfffae3, u, y + 0.292 * k, v, 0.161 * k, 0.277 * k, 0.104 * k)
    orb(bright, u, y - 0.217 * k, v, 0.035 * k, 0.165 * k, 0.035 * k)
  }
  lit.orb(0xffffed, x, y - 0.398 * k, z, 0.316 * k, 0.264 * k, 0.316 * k)
}

// El muro del ábside corta en chaflán la esquina del cerro: hasta dónde llega
// el interior en x a la altura z.
const chaflan = (z) => min(13.25, 13.1 + (z + 22.67) * 1.653)

function naveFloor(b) {
  const { box, quad } = b
  box(0xae9580, 1.442, 0.471, 0.44, 23.61, 0.692, 45.35)
  quad(0xae9580, [-10.36, 0.817, -22.235], [13.25, 0.817, -22.235], [chaflan(-24.687), 0.817, -24.687], [-10.36, 0.817, -24.687])
  const stone = [0xcfc2ae, 0xdccfba, 0xd6c7b0, 0xd2c3ae, 0xd8cbb6]
  for (let j = 0; j < 47; j++) {
    for (let i = -10; i < 13; i++) {
      const x = i + 0.494,
        z = j - 23.48
      const c = stone[(7 * j + 13 * i + 200) % 5]
      quad(
        c,
        [min(x - 0.495, chaflan(z + 0.495)), level, z + 0.495],
        [min(x + 0.495, chaflan(z + 0.495)), level, z + 0.495],
        [min(x + 0.495, chaflan(z - 0.495)), level, z - 0.495],
        [min(x - 0.495, chaflan(z - 0.495)), level, z - 0.495],
      )
    }
  }
  // Rose-coloured stone borders and central processional path.
  box(0xc69c80, 0, level - 0.022, 2.72, 2.34, 0.055, 39.49)
  for (let j = 0; j < 39; j++) {
    const z = -16.022 + j * 0.976
    box(0x9f7960, 0, level + 0.009, z, 2.33, 0.004, 0.012)
  }
  for (const s of sides) {
    box(0xa97760, s * 1.237, level - 0.015, 2.72, 0.14, 0.056, 39.49)
    box(0x976448, s * 1.362, level - 0.017, 2.72, 0.055, 0.055, 39.49)
    for (const z of rows) {
      const x = s * 2.788
      box(0x835038, x, level + 0.003, z, 3.025, 0.016, 0.787)
      box(wood, x, level + 0.472, z, 2.756, 0.098, 0.499)
      box(walnut, x, level + 0.777, z + 0.216, 2.754, 0.444, 0.096, -0.114)
      box(0xa1633a, x, level + 0.937, z + 0.267, 2.836, 0.109, 0.115, -0.072)
      box(walnut, x, level + 0.172, z + 0.543, 2.684, 0.073, 0.164)
      for (const j of sides) {
        const a = x + j * 1.353
        box(oak, a, level + 0.534, z, 0.102, 0.256, 0.551)
        box(wood, a, level + 0.509, z + 0.217, 0.125, 0.918, 0.148)
        box(wood, a, level + 0.252, z - 0.193, 0.124, 0.47, 0.122)
        box(walnut, a, level + 0.087, z + 0.128, 0.122, 0.102, 0.993)
        box(0x9e5c31, a, level + 0.677, z, 0.136, 0.097, 0.57)
      }
    }
  }
  // Two flights to the high altar. Match floorAt exactly.
  for (let j = 0; j < 3; j++) {
    const front = -16.617 - j * 0.321
    box(
      j === 1 ? 0xd4b19b : 0xdcbfa6,
      0,
      level + (j + 1) * 0.072,
      (front - 24.35) / 2,
      18.86,
      0.144 * (j + 1),
      front + 24.35,
    )
    box(0xf2d7b6, 0, level + (j + 1) * 0.144 - 0.028, front, 18.874, 0.052, 0.076)
  }
  for (let j = 0; j < 3; j++) {
    const front = -20.416 - j * 0.297
    box(0xd0ad97, 0, 1.272 + (j + 1) * 0.067, (front - 25.13) / 2, 9.281, 0.134 * (j + 1), front + 25.13)
    box(0xefd7b9, 0, 1.272 + (j + 1) * 0.134 - 0.029, front, 9.296, 0.052, 0.072)
  }
  box(0xd0ae9d, 0, 1.44, -26.46, 8.651, 0.468, 3.877)
  b.column(0xceae9c, 0, 1.477, -26.125, 3.754, 0.394, 3.754, 24)
  for (const s of sides) {
    quad(
      0xc59c84,
      [s * 9.92, 0.839, -23.83],
      [s * 6.2, 0.839, -24.8],
      [0, 0.839, -30.435],
      [0, 0.839, -23.83],
    )
    for (let i = 0; i < 4; i++)
      box(0x7f5f4e, s * 5.319, level + 0.502, -17.248 + i * 0.51, 0.091, 0.057, 0.461)
  }
}

function angel(b, x, y, z, s) {
  const { orb, column, rod } = b
  column(white, x, y + 0.45, z, 0.258, 0.91, 0.158)
  for (let j = -3; j <= 3; j++) {
    const a = j * 0.422
    rod(
      plaster,
      [x + 0.252 * sin(a), y + 0.04, z + 0.26 * cos(a)],
      [x + 0.106 * sin(a), y + 0.904, z + 0.121 * cos(a)],
      0.032,
    )
  }
  orb(ivory, x, y + 0.958, z, 0.225, 0.229, 0.162)
  orb(0xe7bb80, x + s * 0.054, y + 1.249, z, 0.159, 0.203, 0.152)
  orb(gold, x + s * 0.045, y + 1.375, z - 0.021, 0.173, 0.129, 0.159)
  for (let i = 0; i < 5; i++)
    orb(
      white,
      x - s * (0.281 + 0.041 * i),
      y + 1.114 - i * 0.087,
      z - 0.056,
      0.094,
      0.454,
      0.078,
      0,
      0,
      -0.535 * s,
    )
  rod(ivory, [x, y + 1.082, z], [x + s * 0.24, y + 0.905, z + 0.148], 0.092)
  rod(white, [x + s * 0.24, y + 0.905, z + 0.148], [x + s * 0.492, y + 1.207, z + 0.199], 0.067)
  orb(0xf2ce99, x + s * 0.504, y + 1.227, z + 0.19, 0.07, 0.087, 0.065)
}

function flag(b, x, y, z, k, cols) {
  const { column, orb, quad } = b
  column(gold, x, y + 1.472, z, 0.028, 3.061)
  orb(bright, x, y + 3.087, z, 0.069, 0.121, 0.069)
  const p = (j, i) => [
    x + k * (0.025 + j * 0.096),
    y + 2.906 - 0.67 * i - (0.413 * j) / 7 + 0.047 * sin(j * 0.7),
    z + 0.067 * sin(j * 1.7),
  ]
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 7; j++) quad(cols[i], p(j, i + 1), p(j + 1, i + 1), p(j + 1, i), p(j, i))
}

function retablo(b, art, lit) {
  const { box, column, rod, orb, arch } = b
  // A shallow red scallop surmounts the gilded frame. The image is recessed between four columns.
  const z = -27.49
  box(0x8f4a24, 0, 5.702, z, 3.427, 6.607, 0.59)
  box(0xdbab59, 0, 6.329, z + 0.338, 3.207, 4.987, 0.158)
  box(dark, 0, 6.019, z + 0.431, 2.631, 4.234, 0.091)
  art.panel(0, 0, 6.019, z + 0.493, 2.448, 3.968)
  arch(gold, 0, 6.971, z + 0.513, 1.244, 1.081, 0.072, 0.133, 26)
  for (const y of [3.922, 4.034, 8.047, 8.141, 8.564, 8.711, 8.872]) {
    box(y === 8.141 ? brass : gold, 0, y, z + 0.493, 3.354, 0.098, 0.154)
    for (let i = -8; i <= 8; i++)
      orb(i % 2 ? amber : bright, i * 0.189, y, z + 0.591, 0.048, 0.041, 0.061)
  }
  for (const s of sides) {
    for (let j = 0; j < 4; j++)
      box(j % 2 ? brass : bright, s * (1.265 + j * 0.107), 6.006, z + 0.505, 0.094, 4.169, 0.124)
    for (let j = 0; j < 17; j++) {
      const y = 4.162 + j * 0.233
      orb(gold, s * 1.466, y, z + 0.61, 0.172, 0.089, 0.106, 0, 0, s * 0.58)
      orb(bright, s * 1.498, y + 0.068, z + 0.658, 0.067, 0.132, 0.091, 0, 0, -s * 0.65)
    }
    // Vertical garlands, cream and white blossoms alternating with eucalyptus.
    for (let j = 0; j < 49; j++) {
      const u = s * (1.697 + 0.079 * sin(j * 1.92)),
        v = z + 0.694 + 0.059 * cos(j * 1.08),
        y = 3.214 + 0.11 * j
      orb(j % 2 ? 0x425b27 : 0x68863d, u, y, v, 0.172, 0.124, 0.112, 0, 0, j * 0.4)
      if (j % 2) orb(j % 3 ? ivory : 0xffecbf, u + 0.059 * s, y + 0.027, v + 0.079, 0.085, 0.093, 0.086)
    }
    for (let j = 0; j < 2; j++) {
      const x = s * (1.881 + 0.482 * j)
      column(white, x, 6.009, z + 0.229, 0.19, 5.87, 0.155, 15)
      for (let i = 0; i < 56; i++) {
        const p = (k) => [
          x + 0.186 * sin(k * 0.88),
          3.707 + k * 0.086,
          z + 0.245 + 0.186 * cos(k * 0.88),
        ]
        rod(j ? brass : plaster, p(i), p(i + 1), 0.033, 5)
      }
      for (const y of [3.425, 3.58, 8.528, 8.693, 8.893]) {
        column(y === 8.693 ? bright : ivory, x, y, z + 0.235, 0.26, 0.141, 0.285)
      }
      box(plaster, x, 9.239, z + 0.213, 0.486, 0.514, 0.427)
      orb(ivory, x, 9.639, z + 0.213, 0.191, 0.239, 0.19)
    }
    const u = s * 3.356
    box(brass, u, 5.767, z + 0.956, 1.786, 5.236, 0.496)
    rod(brass, [u, 8.287, z + 0.716], [u, 8.287, z + 1.214], 0.9, 18)
    for (let i = -5; i <= 5; i++) {
      const a = i * 0.144
      const top = 8.228 + Math.sqrt(0.719 - a * a)
      column(
        i % 2 ? 0xe7a833 : 0xf1be52,
        u + a,
        (top + 3.34) * 0.5,
        z + 1.222,
        0.112,
        top - 3.34,
        0.07,
        8,
      )
    }
    arch(bright, u, 8.271, z + 1.247, 0.888, 0.938, 0.074, 0.116)
    column(plaster, u, 3.546, z + 1.671, 0.402, 2.824, 0.274)
    column(white, u, 4.797, z + 1.644, 0.31, 0.696, 0.707, 20)
    column(gold, u, 5.141, z + 1.652, 0.73, 0.07, 0.727, 20)
    for (let j = -4; j <= 4; j++) {
      const a = j * 0.311
      orb(gold, u + 0.617 * sin(a), 5.011, z + 1.654 + 0.62 * cos(a), 0.048, 0.123, 0.054, 0, a, 0.342)
    }
    angel(b, u, 5.204, z + 1.697, -s)
    for (let j = 0; j < 3; j++) {
      const cols = [
        [0xbb262b, 0xf2c029, 0x16894b],
        [0x9f1628, 0xa91e29, 0xb5242b],
        [0x254985, 0x2557a6, 0x214479],
        [0xffdf43, 0xffe6a8, 0xf7f0da],
        [0xac1b1c, 0xcc202d, 0xa21828],
        [0x183761, 0x102948, 0x244277],
      ]
      flag(b, s * (4.077 + 0.092 * j), 4.202, -24.991 + j * 0.884, -s, cols[j + (s === 1 ? 0 : 3)])
    }
    for (const x of [1.04, 2.351, 3.441]) {
      for (let j = 0; j < 3; j++) {
        const a = s * (x + (j - 1) * 0.193),
          y = 2.274 + Math.sin(j) * 0.19
        column(gold, a, y, -24.909, 0.036, 1.038, 0.044)
        column(ivory, a, y + 0.741, -24.909, 0.064, 0.471)
        lit.orb(0xffcc48, a, y + 1.037, -24.909, 0.042, 0.113, 0.042)
      }
    }
  }
  rod(0x902f21, [0, 8.855, z], [0, 8.855, z + 0.411], 1.43, 32)
  for (let j = 0; j < 15; j++) {
    const a = ((j + 0.5) * PI) / 15
    rod(gold, [0, 8.877, z + 0.452], [1.405 * cos(a), 8.877 + 1.289 * sin(a), z + 0.452], 0.029)
  }
  arch(gold, 0, 8.855, z + 0.389, 1.47, 1.42, 0.136, 0.179, 31)
  arch(bright, 0, 8.855, z + 0.411, 1.371, 1.287, 0.045, 0.162, 31)
  orb(gold, 0, 8.867, z + 0.527, 0.275, 0.285, 0.146)
  // Folded tricolour below the painting, as in photographs of Candelaria 2026.
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 22; j++) {
      const p = (row, k) => [
        (k - 11) * 0.137,
        3.812 - row * 0.197 - 0.276 * sin((k * PI) / 22),
        z + 0.839 + 0.039 * sin(k * 2.1),
      ]
      b.quad([0xb92027, 0xffca2b, 0x208541][i], p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), p(i, j))
    }
  box(brass, 0, 2.321, -25.964, 5.591, 1.388, 1.164)
  box(0xf0cf84, 0, 2.943, -25.956, 5.786, 0.201, 1.381)
  for (let j = -5; j <= 5; j++) {
    box(0x7f411d, j * 0.475, 2.388, -25.327, 0.415, 0.773, 0.091)
    star(lit, j * 0.475, 2.396, -25.263, 0.178, gold)
  }
  box(ivory, 0, 2.308, -25.223, 1.192, 1.236, 0.337)
  box(amber, 0, 2.306, -25.031, 0.814, 0.849, 0.084)
  star(lit, 0, 2.313, -24.97, 0.351, bright, 13)
  for (let j = -3; j <= 3; j++) vessel(b, j * 0.794, 1.68, -24.127, 0.78 + cos(j * 2) * 0.112)
}

function sanctuary(b, art, lit) {
  const { box, rod, column, orb } = b
  // A pale terrazzo mensa with a scalloped altar cloth.
  column(0xf4ead5, 0, 1.687, -22.372, 2.864, 0.044, 2.854, 38)
  box(0xd1bfa1, 0, 2.199, -22.035, 2.609, 1.022, 1.037)
  box(0xf6e8ca, 0, 2.676, -22.035, 3.089, 0.133, 1.332)
  box(white, 0, 2.642, -21.328, 3.089, 0.201, 0.086)
  for (let i = -10; i <= 10; i++) {
    orb(ivory, i * 0.145, 2.566, -21.296, 0.088, 0.084, 0.046)
    orb(bright, i * 0.145, 2.582, -21.241, 0.023, 0.024, 0.012)
  }
  for (let j = -2; j <= 2; j++) vessel(b, 0.462 * j, 1.733, -21.004, 0.519 + 0.104 * cos(j))
  // Reading desk and book. Offset from the principal path to the altar.
  box(walnut, 2.955, 1.359, -19.325, 0.855, 0.157, 0.724)
  box(oak, 2.955, 1.952, -19.325, 0.515, 1.113, 0.436)
  box(0xb8773e, 2.955, 1.96, -19.1, 0.396, 0.978, 0.065)
  box(brass, 2.955, 2.025, -19.044, 0.038, 0.357, 0.078)
  box(brass, 2.955, 2.101, -19.044, 0.196, 0.038, 0.078)
  box(walnut, 2.955, 2.543, -19.325, 0.943, 0.123, 0.709, -0.216)
  box(0x94332a, 2.955, 2.619, -19.325, 0.532, 0.046, 0.396, -0.216)
  for (const s of sides)
    box(ivory, 2.955 + s * 0.121, 2.671, -19.329, 0.231, 0.046, 0.356, -0.216, 0, s * 0.098)
  rod(iron, [3.275, 2.532, -19.276], [3.065, 2.928, -19.419], 0.013)
  orb(iron, 3.065, 2.928, -19.419, 0.041, 0.045, 0.073)
  for (const s of sides) {
    const x = s * 3.26,
      z = -21.255
    box(wood, x, 3.214, z, 1.299, 3.051, 0.792)
    for (const y of [1.836, 1.995, 2.533, 2.715, 4.457, 4.707])
      box(y === 2.715 ? gold : oak, x, y, z, 1.534, 0.095, 0.94)
    for (const k of sides) {
      column(0xad6c37, x + k * 0.576, 3.552, z + 0.407, 0.071, 1.733, 0.081)
      box(0xb87135, x + k * 0.334, 4.935, z + 0.205, 0.868, 0.137, 0.623, 0, 0, -0.574 * k)
      orb(gold, x + k * 0.669, 4.972, z + 0.333, 0.066, 0.186, 0.068)
    }
    if (s === 1) {
      box(ivory, x, 3.409, z + 0.428, 0.927, 1.015, 0.103)
      art.panel(0, x, 3.409, z + 0.497, 0.717, 0.974)
    } else {
      star(lit, x, 3.651, z + 0.514, 0.598, gold, 26)
      rod(ivory, [x, 3.651, z + 0.536], [x, 3.651, z + 0.571], 0.226, 24)
      box(brass, x, 3.646, z + 0.597, 0.036, 0.294, 0.041)
      box(brass, x, 3.711, z + 0.598, 0.166, 0.036, 0.041)
    }
    const u = s * 3.815
    art.panel(s === 1 ? 2 : 1, u, 5.262, -17.107, 1.04, 5.479)
    box(brass, u, 8.047, -17.116, 1.272, 0.068, 0.104)
    box(gold, u, 2.515, -17.116, 1.091, 0.052, 0.065)
    // Brass stanchions and marine blue cords, with a clear central passage.
    for (let j = 0; j < 3; j++) {
      const a = s * (1.364 + j * 1.281)
      column(walnut, a, 1.831, -18.664, 0.091, 1.129, 0.074)
      for (const y of [1.349, 1.42, 2.277, 2.401]) column(gold, a, y, -18.664, 0.128, 0.072)
      orb(gold, a, 2.507, -18.664, 0.12, 0.132, 0.121)
      if (j === 2) continue
      const cord = (t) => [a + s * t * 1.281, 2.277 - 0.278 * sin(PI * t), -18.664]
      for (let i = 0; i < 7; i++) rod(0x182361, cord(i / 7), cord((i + 1) / 7), 0.035)
    }
  }
}

function toLocal(x, z, o = defaultOrigin) {
  const dx = x - o.x,
    dz = z - o.z
  return [ca * dx - sa * dz, sa * dx + ca * dz]
}
function location(o, x, z, yaw) {
  return { x: o.x + ca * x + sa * z, z: o.z - sa * x + ca * z, yaw }
}

// Floor and collision queries match the horizontally leveled Santuario (SOCAVON_COTA = 34.40 m),
// curved dark-granite amphitheater steps, historic portal steps, and north accessibility ramp.
function floorAt(x, z, wx, wz, o = defaultOrigin) {
  if (z > 20.5 || z < -24.0 || x < -42.5 || x > limit) return 0
  if (z <= 0) {
    if (x < -24.39) return 0
    const u = -z - centre
    let yLocal = level
    if (x < -16.617 && abs(u) < 9.43) {
      if (x < -20.416 && abs(u) < 4.64)
        yLocal = 1.272 + 0.134 * min(3, 1 + floor((-20.416 - x) / 0.297))
      else yLocal = level + 0.144 * min(3, 1 + floor((-16.617 - x) / 0.321))
    }
    return floorAtDatum(SOCAVON_COTA, yLocal, wx, wz)
  }
  // North Accessibility Ramp (x in [17.0, 21.65], z in (0, 13.55])
  if (x >= RAMP_X0 && x <= RAMP_X1) {
    if (z > RAMP_Z1 + 0.05) return 0
    const z0 = zTop(RAMP_X0)
    if (z <= z0) return max(0, floorAtDatum(SOCAVON_COTA, level, wx, wz))
    return max(0, rampWorldHeight(x, z, o) - altitude(wx, wz))
  }
  if (x > RAMP_X1) return 0

  // Historic Compañía de Jesús portal 5 dark-granite steps (x = -17 ± 4.35, z <= 2.90)
  if (abs(x + 17) < 4.35 && z < 2.9) {
    const k = min(5, 1 + floor((2.9 - z) / 0.36))
    return max(0, floorAtDatum(SOCAVON_COTA, level + k * 0.13, wx, wz))
  }

  // Main curved Atrio terrace & sweeping dark-granite amphitheater steps (x in [-24.5, 17.0))
  if (x >= SOUTH_X) {
    const z0 = zTop(x)
    if (z <= z0) return max(0, floorAtDatum(SOCAVON_COTA, level, wx, wz))
    const k = 1 + floor((z - z0) / TREAD)
    if (k > MAX_STEPS) return 0
    return max(0, floorAtDatum(SOCAVON_COTA, level - stepDrop(k), wx, wz))
  }

  // South 42° quarter-arc terrace & steps around (-24.5, 0)
  const dx = SOUTH_X - x
  const ang = atan2(dx, z)
  if (ang > SOUTH_ARC) return 0
  const r = hypot(dx, z)
  if (r <= SOUTH_R_TOP) return max(0, floorAtDatum(SOCAVON_COTA, level, wx, wz))
  const k = 1 + floor((r - SOUTH_R_TOP) / TREAD)
  if (k > MAX_STEPS) return 0
  return max(0, floorAtDatum(SOCAVON_COTA, level - stepDrop(k), wx, wz))
}

function insideAt(x, z) {
  return x > -24.39 && x < limit && z < 0.5 && z > -24
}

function solidAt(x, z, o = defaultOrigin) {
  if (atrioBlocked(x, z)) return true
  // North cheek curb & ramp side handrails (keeps 4.25 m walkable width inside ramp)
  if (z > 0.4 && z < RAMP_Z1 + 0.15) {
    if (abs(x - RAMP_X1) < 0.24) return true
    if (z > zTop(RAMP_X0) && abs(x - RAMP_X0) < 0.18) return true
  }
  // Radial stainless-steel handrails on curved granite steps (well clear of route & portals)
  if (z > 5.7 && z < 16.0) {
    for (const rx of HANDRAIL_XS) {
      if (abs(x - rx) < 0.15) {
        const z0 = zTop(rx)
        if (z > z0 + 0.1 && z < z0 + stepRunAt(rx, o)) return true
      }
    }
  }
  // Historic portal step handrails
  if (z > 1.0 && z < 2.92 && (abs(x + 17 - 4.18) < 0.16 || abs(x + 17 + 4.18) < 0.16)) return true

  // South 42° radial cheek wall / balustrade preventing lateral drop-offs off the curved south Atrio
  if (x < SOUTH_X + 0.4 && z > -0.4 && z < 14.5) {
    const dx = SOUTH_X - x
    const along = dx * sin(SOUTH_ARC) + z * cos(SOUTH_ARC)
    const perp = dx * cos(SOUTH_ARC) - z * sin(SOUTH_ARC)
    if (along >= -0.2 && along <= SOUTH_R_TOP + southStepRunAt(SOUTH_ARC, o) + 0.2 && abs(perp) < 0.34)
      return true
  }

  if (z > 2.03 || z < -24.32 || x > 23.49 || x < -30.86) return false
  const u = -z - centre
  if (x < -24.39)
    return z < 0.18 && z > -19.62 + (abs(x) - 24.39) * 1.057 && z < 0.18 - (abs(x) - 24.39) * 1.211
  if (z > -1.25) {
    if (abs(x + 2.47) < 0.786 && z < 1.966) return true
    if (abs(x - portal) < 1.059) return false
    return z < (abs(x + 17) < 4.588 || abs(x - portal) < 2.692 ? 1.605 : 1.062)
  }
  if (x > 22.205 || z < -23.107 || x < -23.573) return true
  if (abs(u) < 5.83 && abs(u) > 3.721 && piers.some((v) => abs(x - v) < 1.095)) return true
  if (abs(u) > 1.045 && abs(u) < 4.51 && rows.some((v) => abs(x - v - 0.112) < 0.678)) return true
  if (x < -16.316) {
    if (abs(x + 19.325) < 0.691 && abs(u - 2.955) < 0.829) return true
    if (x < -20.29 && abs(u) > 5.167) return true
    if (abs(u) > 8.844) return true
    if (x < -20.111 && abs(u) > 4.316) return true
    if (abs(u) < 1.898 && x < -20.605) return true
    if (abs(abs(u) - 3.26) < 1.07 && abs(x + 21.255) < 0.845) return true
    if (abs(x + 18.664) < 0.427 && abs(u) > 1.036 && abs(u) < 4.366) return true
  }
  return false
}

// Standalone helpers for Wave B walk.js integration
export function socavonFloor(x, z) {
  const [lx, lz] = toLocal(x, z, defaultOrigin)
  return floorAt(lx, lz, x, z, defaultOrigin)
}
export function socavonBlocked(x, z) {
  const [lx, lz] = toLocal(x, z, defaultOrigin)
  return solidAt(lx, lz, defaultOrigin)
}
export function socavonInside(x, z) {
  const [lx, lz] = toLocal(x, z, defaultOrigin)
  return insideAt(lx, lz)
}

// Analytic pools of light avoid a separate dynamic light and shadow pass per chandelier.
// All positions are fixed in the nave. Contact shadows stay aligned when the roof is hidden.
function chapelMaterial() {
  const mat = new T.MeshLambertMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    emissive: 0x181419,
  })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec3 vNave;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvNave = position;',
      )
    shader.fragmentShader =
      'varying vec3 vNave;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
     vec3 p=vNave;
     float lateral=abs(p.x);
     float bay=abs(mod(p.z+21.2,6.8)-3.4);
     float lampZ=abs(mod(p.z+18.245,9.048)-4.524);
     float lampX=min(lateral,abs(lateral-7.439));
     float dist2=lampZ*lampZ+lampX*lampX;
     float spots=exp(-.124*dist2);
     float sanctuary=1.-smoothstep(-25.,-15.,p.z);
     float shrine=exp(-.14*pow(max(0.,abs(p.z+26.)-1.),2.)-.045*p.x*p.x);
     float sun=exp(-.158*pow(abs(p.z-12.8+.16*p.x),2.)-.025*pow(abs(p.x+9.),2.));
     float aisle=smoothstep(4.7,7.8,lateral);
     float glazing=aisle*(.65+.35*cos((p.z-12.8)*.924))*(.24+.76*exp(-.2*pow(abs(p.y-6.),2.)));
     vec3 lightColor=mix(vec3(.79,.78,.83),vec3(1.,.93,.88),sanctuary);
     lightColor+=vec3(.37,.31,.18)*spots+vec3(.49,.414,.21)*shrine+vec3(.47,.44,.35)*sun+vec3(.58,.56,.51)*glazing;
     if(p.y<1.7){
       float piers=length(vec2(max(0.,abs(lateral-4.82)-.65),max(0.,bay-.67)));
       float pews=smoothstep(.87,1.85,lateral)*(1.-smoothstep(4.,4.69,lateral))*(1.-smoothstep(10.,10.44,p.z))*smoothstep(-16.,-15.,p.z);
       float floorPatches=exp(-.44*pow(abs(bay-3.22),2.)-.069*pow(abs(lateral-6.),2.));
       lightColor*=1.-.52*exp(-3.7*piers)-.24*pews;
       lightColor+=vec3(1.,.78,.49)*floorPatches*.36;
       float border=min(13.1-p.x,p.x+10.27);
       lightColor*=.6+.4*smoothstep(.0,1.75,border);
       lightColor*=1.-.55*exp(-2.*abs(p.z+21.5)-.45*p.x*p.x);
     }
     if(p.y>8.82){
       float soffit=smoothstep(8.82,9.52,p.y)*(1.-smoothstep(3.2,5.,lateral));
       lightColor=mix(lightColor,vec3(1.61,2.12,2.8)+vec3(.32,.47,.67)*spots,soffit);
     }
     float grain=fract(52.982*fract(dot(floor(p*85.),vec3(.0671,.00583,.2117))));
     outgoingLight*=lightColor*(.94+.105*grain);
     if(diffuseColor.r>diffuseColor.g*1.45 && diffuseColor.g>diffuseColor.b*2.3){
       outgoingLight+=vec3(.243,.168,.064)*pow(max(0.,dot(normal,normalize(vViewPosition))),9.)*diffuseColor.r;
     }
     #include <opaque_fragment>
   `,
      )
  }
  return mat
}

function lightBloom(parent) {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 128
  const c = cv.getContext('2d'),
    g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [offset, alpha] of [
    [0, 0.63],
    [0.07, 0.57],
    [0.15, 0.33],
    [0.32, 0.162],
    [0.55, 0.053],
    [1, 0],
  ])
    g.addColorStop(offset, 'rgba(255,225,145,' + alpha + ')')
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
  const tex = new T.CanvasTexture(cv)
  tex.colorSpace = T.SRGBColorSpace
  const mat = new T.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  const lights = new T.Group()
  for (let i = 0; i < 4; i++)
    for (const x of [-7.439, 0, 7.439]) {
      const s = new T.Sprite(mat),
        k = x === 0 ? 2.72 : 1.921
      s.position.set(x, x === 0 ? 7.214 : 6.741, -13.721 + i * 9.048)
      s.scale.set(k, k, 1)
      lights.add(s)
    }
  parent.add(lights)
  return {
    lights,
    dispose() {
      tex.dispose()
      mat.dispose()
    },
  }
}

export function createSocavon(scene, project) {
  const o = project(origin)
  const root = new T.Group()
  root.position.set(o.x, 0, o.z)
  root.rotation.y = az
  root.name = 'Santuario del Socavón'
  root.visible = false
  scene.add(root)

  let exteriorBuilt = false,
    interiorBuilt = false
  let nave = null,
    plazaEnsemble = null,
    outside = null,
    insideMat = null,
    exteriorGlass = null,
    fieldstoneTex = null,
    fieldstoneMat = null,
    atrioTileMat = null,
    starMat = null,
    lamps = null,
    lit = null,
    art = null,
    artMap = null
  let facade = [],
    upper = [],
    outerRoof = null,
    inner = [],
    pendingDecor = []

  function ensureExterior() {
    if (exteriorBuilt) return
    exteriorBuilt = true
    nave = new T.Group()
    nave.rotation.y = PI / 2
    nave.position.z = -centre
    root.add(nave)
    outside = M.acabar(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), {
      pie: level,
      cornisa: 9.93,
      faja: 4.4,
    })
    insideMat = M.acabar(chapelMaterial(), { pie: level, uso: 0.3 })
    exteriorGlass = new T.MeshBasicMaterial({ color: 0x3a3e48, side: T.DoubleSide })
    fieldstoneTex = M.mampuestoMap()
    fieldstoneMat = M.acabar(new T.MeshLambertMaterial({ map: fieldstoneTex, side: T.DoubleSide }), {
      modo: 'mampuesto',
      pie: level,
      faja: 5.5,
    })
    atrioTileMat = M.acabar(new T.MeshLambertMaterial({ side: T.DoubleSide }), { clase: M.OCTAVO, trama: true })
    starMat = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })

    const front = layer(root, outside, 'Portadas, campanario y gradas')
    const fieldstone = layer(root, fieldstoneMat, 'Muro y base de piedra andina')
    const atrioTiles = layer(root, atrioTileMat, 'Atrio y rampa norte')
    const towerStar = layer(root, starMat, 'Estrella luminosa campanario')
    const windows = layer(root, exteriorGlass, 'Vitrales del atrio')
    const shell = layer(nave, insideMat, 'Muros del templo', MATERIA_NAVE)
    const cover = layer(nave, outside, 'Cubierta y linterna')
    const captureDecor = {
      panel(...args) {
        pendingDecor.push(args)
      },
    }
    forecourt(front, windows, fieldstone, atrioTiles, towerStar, o)
    chapelShell(shell, captureDecor, cover)
    roof(cover)
    facade = [front.finish(), fieldstone.finish(), atrioTiles.finish(), towerStar.finish(), windows.finish()]
    const attrs = facade[0].geometry.attributes
    // Subtle weathering only near the lower cut-stone dado so modern white stucco stays crisp
    for (let i = 0; i < attrs.position.count; i++) {
      const x = attrs.position.getX(i),
        y = attrs.position.getY(i),
        z = attrs.position.getZ(i)
      if (z > 2.3 || z < -0.5 || x > 23.3 || x < -24.5 || y > 2.4) continue
      const shade = (0.92 + 0.08 * min(1, max(0, y * 0.42))) * (0.97 + 0.03 * cos(2 * x + 3 * y))
      attrs.color.setXYZ(
        i,
        attrs.color.getX(i) * shade,
        attrs.color.getY(i) * shade,
        attrs.color.getZ(i) * shade,
      )
    }
    shell.finish()
    outerRoof = cover.finish()
    levelObject(root, SOCAVON_COTA)

    // Mount Plaza del Folklore, Monumento al Minero (1962), UNESCO plaque & U.E. Socavón directly on scene
    plazaEnsemble = buildPlazaEnsemble(T, scene, o, az, {
      zTop,
      stepRunAt: (lx) => stepRunAt(lx, o),
      layer: (group, material, name) => layer(group, material, name, MATERIA_PLAZA),
    })
    plazaEnsemble.holder.visible = root.visible

    for (const g of geometryCache.values()) g.dispose()
    geometryCache.clear()
  }

  function ensureInterior() {
    if (interiorBuilt) return
    ensureExterior()
    interiorBuilt = true
    artMap = sacredArt()
    exteriorGlass.map = artMap
    exteriorGlass.color.setHex(0x777c83)
    exteriorGlass.needsUpdate = true
    lamps = lightBloom(nave)
    lit = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
    art = new T.MeshBasicMaterial({ map: artMap, side: T.DoubleSide })
    const decor = layer(nave, art, 'Vitrales y cuadros')
    for (const args of pendingDecor) decor.panel(...args)
    pendingDecor = []
    const furniture = layer(nave, insideMat, 'Pisos y bancos', MATERIA_NAVE)
    const columns = layer(nave, insideMat, 'Arcadas', MATERIA_NAVE)
    const gilding = layer(nave, insideMat, 'Presbiterio', MATERIA_NAVE)
    const icon = layer(nave, art, 'Imagen de la Candelaria')
    const rays = layer(nave, lit, 'Dorado y velas')
    const ceiling = layer(nave, insideMat, 'Bóveda', MATERIA_NAVE)
    const fresco = layer(nave, art, 'Pinturas del cielo raso')
    const stars = layer(nave, lit, 'Estrellas y lámparas')
    sideAltars(gilding, icon, rays)
    naveFloor(furniture)
    colonnade(columns)
    vault(ceiling, fresco, stars)
    retablo(gilding, icon, rays)
    sanctuary(gilding, icon, rays)
    upper = [ceiling.finish(), stars.finish(), fresco.finish()]
    inner = [
      columns.finish(),
      decor.finish(),
      furniture.finish(),
      gilding.finish(),
      icon.finish(),
      rays.finish(),
    ]
    levelObject(root, SOCAVON_COTA)
    for (const g of geometryCache.values()) g.dispose()
    geometryCache.clear()
  }

  return {
    plan(c, x, z, yaw) {
      const [a, b] = toLocal(x, z, o)
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.fillStyle = '#222a31'
      c.fillRect(0, 0, 480, 360)
      c.save()
      c.translate(240, 180)
      c.rotate(-az)
      c.scale(5.8, 5.8)
      c.translate(0, 11)
      c.fillStyle = '#776353'
      c.fillRect(-24, -23.6, 46.8, 23.6)
      c.lineWidth = 0.62
      c.strokeStyle = '#e7d1ab'
      c.strokeRect(-24, -23.6, 46.8, 23.6)
      c.fillStyle = '#ba9063'
      c.fillRect(-23.4, -18.8, 6.8, 16.8)
      c.fillStyle = '#ead2a4'
      c.fillRect(-16.6, -centre - 1.2, 38, 2.4)
      c.fillRect(portal - 1.2, -centre, 2.4, 10.5)
      c.fillStyle = '#433225'
      for (const sign of [-1, 1]) {
        for (const row of rows) c.fillRect(row - 0.2, -centre + (sign === 1 ? 1.3 : -4.1), 0.64, 2.8)
        for (const px of piers) c.fillRect(px - 0.85, -centre + sign * 5.1 - 0.85, 1.7, 1.7)
      }
      c.fillStyle = '#ffbe56'
      c.fillRect(-22, -centre - 1.9, 1.7, 3.8)
      c.fillStyle = '#87ede2'
      c.fillRect(portal - 1.2, -0.3, 2.4, 2.5)
      const label = (u, v, text, col) => {
        c.save()
        c.translate(u, v)
        c.rotate(az)
        c.fillStyle = col
        c.font = 'bold 4.4px Arial'
        c.textAlign = 'center'
        c.fillText(text, 0, 1.55)
        c.restore()
      }
      label(portal, 10.4, 'Atrio', '#8ce6df')
      label(-19.5, -31, 'Altar', '#ffcc71')
      c.translate(a, b)
      c.rotate(az - yaw)
      c.lineWidth = 0.7
      c.strokeStyle = '#19222b'
      c.fillStyle = '#fff'
      c.beginPath()
      c.moveTo(0, 3.7)
      c.lineTo(-2.5, -2.5)
      c.lineTo(0, -1.5)
      c.lineTo(2.5, -2.5)
      c.closePath()
      c.stroke()
      c.fill()
      c.restore()
    },
    entrance: location(o, portal, 2.5, az - PI),
    exit: location(o, portal, -1.5, az),
    nave: location(o, portal, -centre, az - PI / 2),
    altar: location(o, -11.2, -centre, az - PI / 2),
    inside: (x, z) => insideAt(...toLocal(x, z, o)),
    floor: (x, z) => {
      const [lx, lz] = toLocal(x, z, o)
      return floorAt(lx, lz, x, z, o)
    },
    blocked: (x, z) => solidAt(...toLocal(x, z, o), o),
    update(time, x, z, aerial) {
      const [a, b] = toLocal(x, z, o),
        d = hypot(a, b)
      if (d < 440) ensureExterior()
      if (d < 140) ensureInterior()
      root.visible = exteriorBuilt && d < 420
      if (plazaEnsemble) plazaEnsemble.holder.visible = root.visible
      if (!root.visible) return
      const cut = aerial && insideAt(a, b)
      if (lamps) lamps.lights.visible = !cut && d < 64
      if (outerRoof) outerRoof.visible = !cut
      for (const m of upper) m.visible = !cut && d < 111
      for (const m of facade) m.visible = !cut
      for (const m of inner) m.visible = d < 111
    },
    dispose() {
      scene.remove(root)
      plazaEnsemble?.dispose()
      lamps?.dispose()
      root.traverse((m) => m.geometry?.dispose())
      artMap?.dispose()
      if (fieldstoneTex) M.soltarMampuesto()
      for (const m of [art, exteriorGlass, lit, insideMat, outside, fieldstoneMat, atrioTileMat, starMat])
        m?.dispose()
    },
  }
}
