import { enBelzu, nivelPasarela, alturaBelzu, sobrePasarela, rutaPasarela } from './pisoPasarela'
import { pisoUnion, enUnion } from './pisoUnion'
import { enPlaya } from './playaEstacion'
import { isViewHash, loadViewData, getViewData } from './viewLinks'
import { createRetryTracker } from './chunkLoader'
import { altitude } from './grade'
import * as T from 'three'
import { createParade } from './parade'
import { createStands } from './stands'
import { createCrossings, track } from './bridges'
import { createNorthPaint } from './norteSkins'
import { muralJacha, medianVillarroel } from './jardinJacha'
import { arbolesSeis } from './arbolesSeis'
import { puestoMier } from './montes'
import { flowerCarts } from './flowerCarts'
import { estacionJacha, panelVillarroel, railLamps } from './nortePlazuela'
import { createStreetSurface } from './textures'
import { createCityCore } from './cityCore'
import { createSky } from './sky'
import { createOptics } from './optics'
import { createFiesta } from './fiesta'
import { createWalker } from './walker'
import { findPath } from './navigation'
import { createGuide } from './guide'
import { createVisitors } from './visitors'
import { nearest, project, nodes, sample, meters, clamp, clear, streetName, vertices } from './path'
import city from './trazaCentro'

const { sin, cos, abs, hypot, PI } = Math
const landmarkSides = [-1, 1]
const landmarkIron = 0x26413e
const noopMasonry = { box() {}, orb() {}, round() {}, beam() {} }
const noopBlock = () => {}

function landmarkMasonry() {
  const positions = [],
    normals = [],
    colours = [],
    indices = [],
    cache = new Map()
  const rot = new T.Euler(),
    quat = new T.Quaternion(),
    mat = new T.Matrix4(),
    normal = new T.Matrix3()
  const vec = new T.Vector3(),
    rgb = new T.Color(),
    up = new T.Vector3(0, 1, 0)
  function shape(key, make, colour, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, align = null) {
    if (!cache.has(key)) cache.set(key, make())
    const {
      attributes: { position: p, normal: n },
      index,
    } = cache.get(key)
    if (align) quat.setFromUnitVectors(up, align)
    else quat.setFromEuler(rot.set(rx, ry, rz, 'YXZ'))
    mat.compose(vec.set(x, y, z), quat, new T.Vector3(w, h, d))
    normal.getNormalMatrix(mat)
    rgb.set(colour)
    const offset = positions.length / 3
    for (let i = 0; i < p.count; i++) {
      vec.fromBufferAttribute(p, i).applyMatrix4(mat)
      positions.push(vec.x, vec.y, vec.z)
      vec.fromBufferAttribute(n, i).applyNormalMatrix(normal)
      normals.push(vec.x, vec.y, vec.z)
      const ao = 0.94 + Math.min(0.08, p.getY(i) * 0.14)
      colours.push(rgb.r * ao, rgb.g * ao, rgb.b * ao)
    }
    for (let i = 0; i < (index?.count || p.count); i++)
      indices.push(offset + (index ? index.getX(i) : i))
  }
  const box = (...args) => shape('box', () => new T.BoxGeometry(), ...args)
  const orb = (...args) => shape('orb', () => new T.IcosahedronGeometry(1, 0), ...args)
  function round(c, x, y, z, r, h, rt = r, n = 8, angle = 0) {
    const ratio = rt / r
    shape('round' + n + '-' + ratio, () => new T.CylinderGeometry(ratio, 1, 1, n), c, x, y, z, r, h, r, 0, angle)
  }
  function beam(c, a, b, r, n = 6) {
    const dir = new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a))
    shape(
      'beam' + n,
      () => new T.CylinderGeometry(1, 1, 1, n),
      c,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      r,
      dir.length(),
      r,
      0,
      0,
      0,
      dir.normalize(),
    )
  }
  function mesh(material) {
    const g = new T.BufferGeometry()
    for (const [name, values] of [
      ['position', positions],
      ['normal', normals],
      ['color', colours],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(values, 3))
    g.setIndex(indices)
    for (const geometry of cache.values()) geometry.dispose()
    return new T.Mesh(g, material)
  }
  return { box, orb, round, beam, mesh }
}

function summitSculpture(b) {
  const { round, orb, beam } = b
  const pale = 0xe7dfd5,
    amber = 0xe3b565
  round(0xbbb9ac, 0, 163.8, 0, 18, 8.6, 14, 16)
  round(amber, 0, 168.15, 0, 14.5, 0.49)
  round(pale, 0, 179.7, 0, 12.56, 23, 4.81, 24)
  orb(pale, 0, 190, 0, 6.54, 5.15, 5.3)
  orb(0xd7ad91, 0, 194, 2.7, 3.38, 3.55, 2.71)
  round(pale, 0, 192, 0, 5.91, 8.85, 3.41)
  round(amber, 0, 199, 0, 3.39, 4.37, 4.29)
  for (let k = 0; k < 20; k++) {
    const a = (k * PI) / 10
    beam(
      k % 3 ? 0xc8c9c7 : amber,
      [12.52 * sin(a), 168.6, 12.52 * cos(a)],
      [4.88 * sin(a), 190, 4.88 * cos(a)],
      0.36,
    )
    beam(amber, [3.46 * sin(a), 199, 3.46 * cos(a)], [5.36 * sin(a), 202.94, 5.36 * cos(a)], 0.32)
    orb(amber, 5.36 * sin(a), 203, 5.36 * cos(a), 0.42, 0.6, 0.42)
  }
  for (const i of landmarkSides) beam(pale, [i * 3, 189, 1], [i * 6.64, 185.1, 5.3], 2.1)
  beam(amber, [-7.1, 185, 5.4], [-7.1, 192, 5.4], 0.47)
  orb(amber, -7.1, 192.8, 5.4, 0.54, 1, 0.54)
  orb(pale, 5.6, 188, 5.4, 2.1, 3.7, 2.32)
  orb(0xd7ad91, 5.6, 191.6, 5.4, 1.56, 1.83, 1.52)
}

function createChurchStub(o) {
  const az = 1.813,
    ca = cos(az),
    sa = sin(az),
    level = 0.84,
    centre = 10.4,
    portal = 12.8,
    limit = 23.2
  const rows = [
    -15, -13.95, -12.9, -11.85, -10.8, -9.75, -8.7, -5.9, -4.85, -3.8, -2.75, -1.7, -0.65, 0.4, 3.4,
    4.45, 5.5, 6.55, 7.6, 8.65, 9.7, 15, 16.05, 17.1, 18.15, 19.2,
  ]
  const piers = [-17.8, -11, -4.2, 2.6, 9.4, 16.2, 22.6]
  const poles = [
    [-30.2, 5.96],
    [21.27, 24.84],
    [27.47, 52.82],
    [-36, 34],
  ]
  const houses = [
    [-31, -4.1, 10],
    [-41, -4.5, 10],
    [-40, -10.35, 10.7],
    [-46, 6.5, 9.25],
  ]
  const booths = [
    [19.73, 19.63],
    [19.79, 23.74],
    [20.11, 27.53],
  ]
  const toLocal = (x, z) => {
    const dx = x - o.x,
      dz = z - o.z
    return [ca * dx - sa * dz, sa * dx + ca * dz]
  }
  const loc = (x, z, yaw) => ({ x: o.x + ca * x + sa * z, z: o.z - sa * x + ca * z, yaw })
  function floorAt(x, z) {
    if (z > 5.35 || x < -35.5 || x > limit) return 0
    if (x < -24.39 && z <= 0) return 0
    if (z > 0) {
      const i = Math.min(6, 1 + Math.floor((5.35 - z) / 0.43))
      if (abs(x + 17) < 4.325 && z < 2.85)
        return level + 0.138 * Math.min(3, 1 + Math.floor((2.85 - z) / 0.235))
      return Math.max(0, i * 0.14)
    }
    if (z < -24) return 0
    const u = -z - centre
    if (x < -16.617 && abs(u) < 9.43) {
      if (x < -20.416 && abs(u) < 4.64)
        return 1.272 + 0.134 * Math.min(3, 1 + Math.floor((-20.416 - x) / 0.297))
      return level + 0.144 * Math.min(3, 1 + Math.floor((-16.617 - x) / 0.321))
    }
    return level
  }
  const insideAt = (x, z) => x > -24.39 && x < limit && z < 0.5 && z > -24
  function solidAt(x, z) {
    if (
      z <= 54 &&
      z >= -16 &&
      x <= 29 &&
      x >= -52 &&
      ((x > -35.73 && x < -24.1 && abs(z + 0.089) < 0.32) ||
        poles.some(([a, b]) => (x - a) ** 2 + (z - b) ** 2 < 0.235) ||
        houses.some(([a, b, w]) => abs(x - a) < w / 2 + 0.29 && z < b + 0.35 && z > b - 5.6) ||
        booths.some(([a, b]) => abs(x - a) < 1.51 && abs(z - b) < 1.73))
    )
      return true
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
  const test = (fn, x, z) => fn(...toLocal(x, z))
  return {
    entrance: loc(portal, 2.5, az - PI),
    exit: loc(portal, -1.5, az),
    nave: loc(portal, -centre, az - PI / 2),
    altar: loc(-11.2, -centre, az - PI / 2),
    inside: (x, z) => test(insideAt, x, z),
    floor: (x, z) => test(floorAt, x, z),
    blocked: (x, z) => test(solidAt, x, z),
  }
}

function createPlazaStub(centre, obstacles) {
  const beds = []
  const block = (u, v, r) =>
    obstacles.push({
      x: centre.x + cos(0.3) * u - sin(0.3) * v,
      z: centre.z + sin(0.3) * u + cos(0.3) * v,
      r,
    })
  const treeBlock = (x, z, h, style, edge = false) => {
    const radius = Math.min(0.317, h * 0.024) * (style === 'bare' ? 0.79 : 1)
    block(x, z, edge ? 0.71 : radius + 0.04)
  }
  const benchBlock = (x, z, a) => {
    for (const t of [-0.81, 0, 0.81]) block(x + t * cos(a), z - t * sin(a), 0.28)
  }
  for (const s of landmarkSides)
    for (const t of landmarkSides) {
      const p = (x, z) => [-1.5 + s * x, 0.6 + t * z]
      const ring = [p(1.67, 7.55), p(7.02, 7.55), p(7.55, 7.02), p(7.55, 1.67)]
      for (let i = 0; i <= 10; i++) {
        const a = 0.302 + i * 0.097
        ring.push(p(5.32 * cos(a), 5.32 * sin(a)))
      }
      beds.push(ring)
    }
  for (const s of landmarkSides) {
    const west = s < 0,
      px = (u) => -1.5 + s * u
    for (const t of landmarkSides) {
      const p = (u, v) => [px(u), v * t + 0.43]
      const a = [
        p(2.6, 11.3),
        p(3.4, 10.9),
        p(7.8, 10.9),
        p(8.6, 11.3),
        p(west ? 24.3 : 26.7, 29.7),
        p(west ? 22.7 : 25, 31.3),
      ]
      if (t === 1) a.push(p(17.6, 31.3), p(14, 26), p(9, 22), p(4, 20.6), p(2.6, 20.2))
      else a.push(p(3.4, 31.3), p(2.6, 30.4))
      beds.push(a)
      const d = [
        p(11, 3.15),
        p(17, 3.15),
        p(20.7, 6.15),
        p(24.2, 7.56),
        p(27.7, 7.56),
        p(28.4, 8.12),
        p(28.4, 24.7),
        p(27.5, 25.4),
        p(11.4, 8.6),
        p(11, 7.5),
      ]
      if (!west) d.splice(1, 5, p(28.3, 3.15), p(29.4, 4.15), p(29.4, 24.65))
      beds.push(d)
      for (let i = 0; i < 3; i++) {
        benchBlock(...p(5.7 + i * 7.84, 35.22), t === 1 ? 0 : PI)
        benchBlock(...p(west ? 30.22 : 31.98, 10 + i * 7.3), (s * PI) / 2)
      }
      benchBlock(...p(6.3, 10.16), t === 1 ? PI : 0)
      benchBlock(...p(10.2, 5.1), (-s * PI) / 2)
      block(...p(8.53, 9.02), 0.21)
      block(...p(26.7, 28.2), 0.21)
      block(...p(29.77, 7.6), 0.21)
      block(...p(2.94, 32.54), 0.21)
      treeBlock(...p(25, 16.77), west ? 9.35 : 14.36, west && t === 1 ? 'pruned' : 'pine')
      treeBlock(...p(18.8, 27.95), t > 0 ? 6.43 : 8.6, t > 0 ? 'pruned' : 'thin')
      treeBlock(...p(15.9, 7.3), 7.5, 'pruned')
      treeBlock(...p(9.63, 17.4), 9.3, t === 1 ? 'pruned' : 'pine')
    }
  }
  beds.push([
    [-16.1, 31.6],
    [-13, 28.4],
    [-10.7, 26.45],
    [-6.5, 24.87],
    [-2.1, 24.3],
    [3.1, 25.3],
    [6.95, 27.3],
    [9.5, 31.6],
  ])
  block(-2, 28.19, 3.77)
  block(-8.4, 28.96, 2.89)
  block(4.24, 29.45, 2.15)
  for (const row of [
    [42.23, 24.4, 10.7, 'bare'],
    [43.52, 11.33, 6.3, 'pruned'],
    [44.2, -4.62, 7.42, 'pruned'],
    [44.6, -15.51, 12.4, 'broad'],
    [43.5, -24.84, 9.45, 'broad'],
    [34.03, -36.88, 11.5, 'broad'],
    [19.38, -37.1, 10.62, 'broad'],
    [8.64, -37.03, 11.36, 'thin'],
    [-11.41, -36.96, 10.62, 'bare'],
    [-22.32, -37.04, 9.4, 'thin'],
    [-32.67, -27.69, 9.4, 'thin'],
    [-32.56, -11.56, 10.67, 'broad'],
    [-32.57, -1.25, 6.7, 'pruned'],
    [-32.62, 15.12, 10.51, 'bare'],
    [-32.63, 23.04, 11.91, 'broad'],
  ])
    treeBlock(...row, true)
  for (const row of [
    [-14.7, -27.9, 11.7, 'pine'],
    [7.9, -19, 6.84, 'pruned'],
    [21.2, -16.5, 9.45, 'broad'],
    [34.1, -14.1, 14.42, 'pine'],
    [-27.2, -16.2, 10.73, 'broad'],
    [36.7, 24.3, 10.31, 'broad'],
    [39, -28.72, 12.27, 'pine'],
    [-22.3, -7.9, 6.27, 'pruned'],
    [16.6, 28.3, 11.67, 'broad'],
    [9.9, -28.8, 9.71, 'thin'],
    [34.8, 8.7, 13.81, 'pine'],
    [-24.3, 20.7, 7.23, 'pruned'],
  ])
    treeBlock(...row)
  for (const row of [
    [-23.32, 37.22, 11.1, 'broad'],
    [-13.31, 37.11, 10.6, 'thin'],
    [-3.23, 37.28, 12.6, 'broad'],
    [9.91, 37.07, 11.98, 'broad'],
    [20.12, 36.91, 10.31, 'thin'],
    [32.22, 36.81, 12.3, 'broad'],
  ])
    treeBlock(...row, true)
  for (const [x, z] of [
    [-31.39, 52.07],
    [42.35, 52.1],
  ])
    block(x, z, 0.153)
  for (const x of [-16.24, 4.32, 28.74]) block(x, 38.004, 0.105)
  for (const [x, z] of [
    [-30.4, 36.6],
    [37.6, 33.1],
    [37, -33.3],
  ])
    block(x, z, 1.05)
  block(21.9, 0.7, 2.05)
  for (const [x, z] of [
    [-0.6, -17.3],
    [-2, 18.3],
    [-2.1, 27.2],
  ])
    block(x, z, 1.09)
  block(-26.5, 1, 4.39)
  block(-21.44, 1, 1.18)
  block(-1.5, 0.6, 5.66)
  for (const [m, d, h] of [
    [1551, 8.04, 13.8],
    [1590, 8.64, 11.85],
    [1593, 7.64, 14.54],
  ]) {
    const q = sample(m)
    obstacles.push({
      x: q.x + d * cos(q.yaw),
      z: q.z - d * sin(q.yaw),
      r: Math.min(0.317, h * 0.024) + 0.04,
    })
  }
  const bounds = beds.map((ring) => {
    const xs = ring.map((p) => p[0]),
      zs = ring.map((p) => p[1])
    return {
      ring,
      left: Math.min(...xs) - 0.24,
      right: Math.max(...xs) + 0.24,
      top: Math.min(...zs) - 0.24,
      bottom: Math.max(...zs) + 0.24,
    }
  })
  return function blocked(x, z) {
    const dx = x - centre.x,
      dz = z - centre.z
    if (abs(dx) > 49 || abs(dz) > 49) return false
    const u = dx * cos(0.3) + dz * sin(0.3),
      v = dz * cos(0.3) - dx * sin(0.3)
    for (const { ring, left, right, top, bottom } of bounds) {
      if (u < left || u > right || v < top || v > bottom) continue
      let inside = false
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [a, p] = ring[j],
          [b, q] = ring[i]
        if (p > v !== q > v && u < ((b - a) * (v - p)) / (q - p) + a) inside = !inside
        const du = b - a,
          dv = q - p
        const t = Math.max(0, Math.min(1, ((u - a) * du + (v - p) * dv) / (du * du + dv * dv)))
        if ((u - a - t * du) ** 2 + (v - p - t * dv) ** 2 < 0.0576) return true
      }
      if (inside) return true
    }
    return false
  }
}

// Progressive landmarks loader: keeps pure-math collision synchronous while
// splitting distant landmark modules into async chunks loaded on approach.
function createProgressiveLandmarks(scene, proj, festival) {
  const material = new T.MeshLambertMaterial({ vertexColors: true })
  const distant = new T.MeshLambertMaterial({ vertexColors: true, fog: false })
  const obstacles = [],
    festivalObstacles = [],
    clusters = [],
    pieces = [],
    cleanups = []
  function add(coord, yaw, build, far = false, onBuild = null) {
    const { x, z } = Array.isArray(coord) ? proj(coord) : coord
    const block = (u, v, r) =>
      obstacles.push({ x: x + u * cos(yaw) + v * sin(yaw), z: z - u * sin(yaw) + v * cos(yaw), r })
    if (far) {
      const b = landmarkMasonry()
      build(b, block)
      const mesh = b.mesh(distant)
      mesh.rotation.y = yaw
      mesh.position.set(x, 0, z)
      mesh.receiveShadow = true
      mesh.castShadow = false
      scene.add(mesh)
      pieces.push(mesh)
      return mesh
    }
    build(noopMasonry, block)
    const holder = new T.Group()
    holder.rotation.y = yaw
    holder.position.set(x, 0, z)
    holder.visible = false
    scene.add(holder)
    pieces.push(holder)
    clusters.push({ holder, build, built: false, onBuild })
    return holder
  }
  const northPaint = createNorthPaint(scene, { progressive: true })
  const lamps = railLamps(track, add)
  flowerCarts(add)
  const pm = sample(2294.8)
  add(
    {
      x: pm.x + cos(pm.yaw) * 0.43 + sin(pm.yaw) * 7.8,
      z: pm.z - sin(pm.yaw) * 0.43 + cos(pm.yaw) * 7.8,
    },
    pm.yaw,
    puestoMier,
  )
  arbolesSeis(add)
  add({ x: -82.25, z: 238.91 }, -0.054, estacionJacha, false, (holder) => {
    cleanups.push(muralJacha(holder))
  })
  const cruce = sample(187.22)
  add(
    { x: cruce.x - 24.35 * cos(cruce.yaw), z: cruce.z + 24.35 * sin(cruce.yaw) },
    cruce.yaw - PI / 2,
    medianVillarroel,
  )
  add({ x: -72.92, z: 196.371 }, -Math.atan2(5.11, 8.32), panelVillarroel)
  let hillMod = null,
    hillPromise = null,
    hillFloorFn = null
  const hill = {
    blocked: (x, z) => (hillMod ? hillMod.blocked(x, z) : false),
    isBuilt: () => !!hillMod?.isBuilt(),
    ensureBuilt() {
      if (hillMod) return hillMod.ensureBuilt()
      if (hillPromise || landmarkRetries.blocked('hill')) return
      pendingLoads++
      hillPromise = import('./hill')
        .then(({ createHill, hillFloor }) => {
          landmarkRetries.clear('hill')
          if (disposed) return
          hillFloorFn = hillFloor
          hillMod = createHill(scene, landmarkMasonry, { progressive: true })
          hillMod.ensureBuilt()
        })
        .catch(() => {
          landmarkRetries.markFailed('hill')
          hillPromise = null
        })
        .finally(() => pendingLoads--)
    },
    dispose() {
      hillMod?.dispose()
    },
  }
  const crossings = createCrossings(scene, landmarkMasonry, festival)
  obstacles.push(...crossings.obstacles)
  add([-17.9746967, -67.1205356], PI - 0.3, summitSculpture, true)
  const station = [-17.96724, -67.11815]
  const start = proj(station),
    end = proj([-17.9745098, -67.1206075])
  const cableYaw = Math.atan2(end.x - start.x, end.z - start.z)
  const reach = hypot(end.x - start.x, end.z - start.z)
  const elevation = (t) => 7 + 161 * t - 8 * sin(PI * t)
  const cableway = add(
    station,
    cableYaw,
    ({ box, beam, round }) => {
      for (let i = 0; i <= 8; i++) {
        const t = i / 8,
          h = elevation(t)
        if (i > 0) {
          round(0x868987, 0, h / 2, t * reach, 1.19, h, 0.56)
          box(0x606769, 0, h - 0.28, t * reach, 6, 0.53, 0.82)
        }
        if (i < 8)
          for (const s of landmarkSides)
            beam(
              0x555860,
              [s * 2, h, t * reach],
              [s * 2, elevation(t + 0.125), (t + 0.125) * reach],
              0.048,
              4,
            )
      }
    },
    true,
  )
  const cabin = landmarkMasonry()
  cabin.box(0xe74530, 0, -3.12, 0, 2.36, 0.89, 2.23)
  cabin.box(0x263e56, 0, -2.04, 0, 2.3, 1.31, 2.19)
  cabin.box(0xf5e5d3, 0, -1.28, 0, 2.48, 0.21, 2.3)
  cabin.box(landmarkIron, 0, -0.57, 0, 0.16, 1.18, 0.19)
  for (const s of landmarkSides)
    for (const i of landmarkSides) cabin.box(landmarkIron, s * 1.11, -2, i * 1.06, 0.12, 1.49, 0.12)
  const proto = cabin.mesh(distant)
  const gondolas = new T.InstancedMesh(proto.geometry, distant, 18)
  gondolas.frustumCulled = false
  scene.add(gondolas)
  pieces.push(gondolas)
  const pose = new T.Matrix4()
  const lampSet = new Set(lamps)

  const socavonPos = proj([-17.967477, -67.118897])
  const plazaPos = proj([-17.96957, -67.11473])
  const marketPos = sample(1571)
  const civStart = proj([-17.9680793, -67.1181127])
  const civEnd = proj([-17.9671616, -67.1178305])
  const civMid = { x: (civStart.x + civEnd.x) / 2, z: (civStart.z + civEnd.z) / 2 }
  const churchMath = createChurchStub(socavonPos)
  const plazaBlocked = createPlazaStub(plazaPos, obstacles)
  const caConv = cos(1.813),
    saConv = sin(1.813)

  let disposed = false,
    pendingLoads = 0,
    lastTime = 0,
    lastX = 0,
    lastZ = 0,
    lastAerial = false
  let bolivarMod = null,
    bolivarPromise = null,
    cloisterMod = null,
    cloisterPromise = null,
    churchMod = null,
    churchPromise = null,
    plazaMod = null,
    plazaPromise = null,
    civicaMod = null,
    civicaPromise = null,
    civicaFloorFn = null

  const landmarkRetries = createRetryTracker()

  function loadBolivar() {
    if (bolivarMod || bolivarPromise || landmarkRetries.blocked('bolivar')) return
    pendingLoads++
    bolivarPromise = import('./bolivarPintura')
      .then(({ createBolivarPaint }) => {
        landmarkRetries.clear('bolivar')
        if (disposed) return
        bolivarMod = createBolivarPaint(scene)
        bolivarMod.update(lastX, lastZ)
      })
      .catch(() => {
        landmarkRetries.markFailed('bolivar')
        bolivarPromise = null
      })
      .finally(() => pendingLoads--)
  }
  function loadCloister() {
    if (cloisterMod || cloisterPromise || landmarkRetries.blocked('cloister')) return
    pendingLoads++
    cloisterPromise = import('./convento')
      .then(({ createConvento }) => {
        landmarkRetries.clear('cloister')
        if (disposed) return
        cloisterMod = createConvento(scene, proj)
        cloisterMod.update(lastTime, lastX, lastZ)
      })
      .catch(() => {
        landmarkRetries.markFailed('cloister')
        cloisterPromise = null
      })
      .finally(() => pendingLoads--)
  }
  function loadChurch() {
    if (churchMod || churchPromise || landmarkRetries.blocked('church')) return
    pendingLoads++
    churchPromise = import('./socavon')
      .then(({ createSocavon }) => {
        landmarkRetries.clear('church')
        if (disposed) return
        churchMod = createSocavon(scene, proj)
        churchMod.update(lastTime, lastX, lastZ, lastAerial)
      })
      .catch(() => {
        landmarkRetries.markFailed('church')
        churchPromise = null
      })
      .finally(() => pendingLoads--)
  }
  function loadPlaza() {
    if (plazaMod || plazaPromise || landmarkRetries.blocked('plaza')) return
    pendingLoads++
    plazaPromise = import('./plaza')
      .then(({ createPlaza }) => {
        landmarkRetries.clear('plaza')
        if (disposed) return
        plazaMod = createPlaza(scene, proj)
        plazaMod.update(lastTime, lastX, lastZ)
      })
      .catch(() => {
        landmarkRetries.markFailed('plaza')
        plazaPromise = null
      })
      .finally(() => pendingLoads--)
  }
  function loadCivica() {
    if (civicaMod || civicaPromise || landmarkRetries.blocked('civica')) return
    pendingLoads++
    civicaPromise = import('./civica')
      .then(({ createCivica, civicaFloor }) => {
        landmarkRetries.clear('civica')
        if (disposed) return
        civicaFloorFn = civicaFloor
        civicaMod = createCivica(scene, proj, festival)
        obstacles.push(...civicaMod.obstacles)
        festivalObstacles.push(...civicaMod.festivalObstacles)
        civicaMod.update(lastTime, lastX, lastZ)
      })
      .catch(() => {
        landmarkRetries.markFailed('civica')
        civicaPromise = null
      })
      .finally(() => pendingLoads--)
  }
  function checkTriggers(x, z) {
    if (hypot(x - socavonPos.x, z - socavonPos.z) < 480) {
      loadChurch()
      loadCloister()
    }
    if (hypot(x - civMid.x, z - civMid.z) < 480) loadCivica()
    if (hypot(x - plazaPos.x, z - plazaPos.z) < 480 || hypot(x - marketPos.x, z - marketPos.z) < 480)
      loadPlaza()
    const bdx = Math.max(0, -937 - x, x + 543)
    const bdz = Math.max(0, 1230 - z, z - 1450)
    if (hypot(bdx, bdz) < 480) loadBolivar()
  }

  const church = {
    ...churchMath,
    plan(c, x, z, yaw) {
      churchMod?.plan(c, x, z, yaw)
    },
  }
  const plaza = {
    obstacles: [],
    blocked: (x, z) => (plazaMod ? plazaMod.blocked(x, z) : plazaBlocked(x, z)),
  }
  const cloister = {
    blocked(x, z) {
      if (cloisterMod) return cloisterMod.blocked(x, z)
      if (x > -1416 && x < -1391 && z > 910 && z < 935) {
        const u = (x + 1410.72) * 0.6865 - (z - 932.29) * 0.7271
        const v = (x + 1410.72) * 0.7271 + (z - 932.29) * 0.6865
        if (u > -1.1 && u < 24.58 && v > -7.1 && v < (u < 11.32 ? 0.5 : u < 16.15 ? 0.85 : 2.07))
          return true
      }
      const dx = x - socavonPos.x,
        dz = z - socavonPos.z
      if (abs(dx) > 52 || abs(dz) > 60) return false
      const a = dx * caConv - dz * saConv,
        d = dx * saConv + dz * caConv
      return a > 22.851 && a < 53.11 && d > -27.571 && d < 19.39
    },
  }

  return {
    obstacles,
    church,
    hill,
    plaza,
    cloister,
    festivalObstacles,
    civicaFloor: (x, z) => (civicaFloorFn ? civicaFloorFn(x, z) : 0),
    hillFloor: (x, z) => (hillFloorFn ? hillFloorFn(x, z) : 0),
    preloadAt(x, z) {
      lastX = x
      lastZ = z
      northPaint.preloadAt(x, z)
      checkTriggers(x, z)
    },
    hasPending: () => pendingLoads > 0 || !hill.isBuilt(),
    update(time, x, z, aerial, aligned, { firstFrame = false, urgent = false } = {}) {
      lastTime = time
      lastX = x
      lastZ = z
      lastAerial = aerial
      if (!firstFrame || (urgent && x < -1200)) hill.ensureBuilt()
      northPaint.update(x, z)
      gondolas.visible = cableway.visible = !aligned
      crossings.update(x, z, aerial, aligned)
      for (const item of clusters) {
        const g = item.holder
        const near = hypot(g.position.x - x, g.position.z - z) < 302
        const visible = near && (!lampSet.has(g) || (!aerial && !festival.visible))
        if (visible && !item.built) {
          item.built = true
          const b = landmarkMasonry()
          item.build(b, noopBlock)
          const built = b.mesh(material)
          built.receiveShadow = built.castShadow = true
          g.add(built)
          item.onBuild?.(g)
          item.build = item.onBuild = null
        }
        g.visible = visible
      }
      for (let i = 0; i < 18; i++) {
        const side = i < 9 ? 1 : -1
        let t = (time / 192 + i / 9) % 1
        if (side < 0) t = 1 - t
        pose
          .makeRotationY(cableYaw)
          .setPosition(
            start.x + (end.x - start.x) * t + side * 2 * cos(cableYaw),
            elevation(t),
            start.z + (end.z - start.z) * t - side * 2 * sin(cableYaw),
          )
        gondolas.setMatrixAt(i, pose)
      }
      gondolas.instanceMatrix.needsUpdate = true
      checkTriggers(x, z)
      bolivarMod?.update(x, z)
      cloisterMod?.update(time, x, z)
      churchMod?.update(time, x, z, aerial)
      plazaMod?.update(time, x, z)
      civicaMod?.update(time, x, z)
    },
    dispose() {
      disposed = true
      for (const fn of cleanups) fn()
      northPaint.dispose()
      bolivarMod?.dispose()
      cloisterMod?.dispose()
      churchMod?.dispose()
      plazaMod?.dispose()
      civicaMod?.dispose()
      hill.dispose()
      crossings.dispose()
      for (const obj of pieces) {
        scene.remove(obj)
        obj.traverse((child) => child.geometry?.dispose())
      }
      gondolas.dispose()
      material.dispose()
      distant.dispose()
    },
  }
}
const margin = [
  [3, 0],
  [-3, 0],
  [0, 3],
  [0, -3],
]
let routesCache = null
function getRoutes() {
  if (!routesCache) {
    routesCache = city.roads.map(([name, type, pts]) => {
      const xs = pts.map(([x]) => x),
        zs = pts.map(([, z]) => z)
      return {
        name,
        pts,
        w: type === 6 ? 13 : 9,
        minX: Math.min(...xs) - 175,
        maxX: Math.max(...xs) + 175,
        minZ: Math.min(...zs) - 134,
        maxZ: Math.max(...zs) + 134,
      }
    })
  }
  return routesCache
}
function radar(canvas, x, z, yaw, street) {
  const routes = getRoutes()
  const c = canvas.getContext('2d')
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.fillStyle = '#26313b'
  c.fillRect(0, 0, 480, 360)
  c.save()
  c.translate(240, 180)
  c.scale(1.45, 1.45)
  c.translate(-x, -z)
  c.lineCap = c.lineJoin = 'round'
  for (const road of routes) {
    // Las calles largas siguen visibles lejos del primer vértice de la vía.
    if (x < road.minX || x > road.maxX || z < road.minZ || z > road.maxZ) continue
    c.beginPath()
    for (const pt of road.pts) c.lineTo(...pt)
    c.strokeStyle = street && street === road.name ? '#6098af' : '#4d5a63'
    c.lineWidth = road.w
    c.stroke()
  }
  for (const ring of city.parks) {
    c.beginPath()
    for (const p of ring) c.lineTo(...p)
    c.fillStyle = '#3f6556'
    c.fill()
  }
  c.beginPath()
  for (const p of vertices) c.lineTo(p.x, p.z)
  c.lineWidth = 5
  c.strokeStyle = '#ffca4c'
  c.stroke()
  for (const n of nodes) {
    c.fillStyle = '#ffcb54'
    c.strokeStyle = '#30251f'
    c.lineWidth = 3
    c.beginPath()
    c.arc(n.x, n.z, 6, 0, PI * 2)
    c.fill()
    c.stroke()
  }
  c.restore()
  c.translate(240, 180)
  c.rotate(-yaw)
  c.fillStyle = '#84d9ff66'
  c.beginPath()
  c.moveTo(0, 0)
  c.arc(0, 0, 75, PI * 0.28, PI * 0.72)
  c.fill()
  c.fillStyle = '#fff'
  c.lineWidth = 5
  c.strokeStyle = '#242528'
  c.beginPath()
  c.moveTo(0, 26)
  c.lineTo(16, -16)
  c.lineTo(0, -10)
  c.lineTo(-16, -16)
  c.closePath()
  c.stroke()
  c.fill()
}

export function startWalk(canvas, mini, overlay, index, report, remember, inspect) {
  const context = canvas.getContext('webgl2', { antialias: false, alpha: false })
  if (!context)
    throw Error(
      'WebGL 2 no está disponible. Activa la aceleración gráfica del navegador o utiliza Street View.',
    )
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: false })
  renderer.debug.checkShaderErrors = false
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(68, 1, 0.065, 5600)
  const sky = createSky(scene, renderer)
  const optics = createOptics(renderer)
  const focusPos = sample(nodes[index].meter + (index === 0 ? 1.45 : 0.05))
  const city = createCityCore(scene, { progressive: true, focusX: focusPos.x, focusZ: focusPos.z })
  const zonaPaseo = (a, b, dist) =>
    dist <= 240 || enUnion(a, b) || enPlaya(a, b) || city.zonaPaseo(a, b, dist)
  const nearEdge = (a, b, dist) =>
    dist > 237 && margin.some(([dx, dz]) => !zonaPaseo(a + dx, b + dz, nearest(a + dx, b + dz).dist))
  let streetSurface = null,
    streetSurfaceStarted = false
  let traffic = null,
    trafficLoading = null,
    disposed = false
  const festival = new T.Group()
  scene.add(festival)
  const fiesta = createFiesta(festival, city)
  const stands = createStands(festival, sample, meters, clear)
  const troupe = createParade(festival, sample, meters)
  const landmarks = createProgressiveLandmarks(scene, project, festival)
  const { church } = landmarks
  const surface = (x, z) =>
    landmarks.hillFloor(x, z) || church.floor(x, z) || pisoUnion(x, z) || landmarks.civicaFloor(x, z)
  const visitors = createVisitors(festival, project, city, landmarks, fiesta)
  const walker = createWalker(scene)
  const guide = createGuide(scene, camera, overlay, troupe, fiesta, inspect)
  const initialHash = location.hash
  const hasInitialView = isViewHash(initialHash)
  let firstFrame = true,
    urgent = false
  const poke = () => {}
  const trafficRetries = createRetryTracker()
  function ensureTraffic() {
    if (traffic || trafficLoading || disposed || trafficRetries.blocked('traffic'))
      return trafficLoading
    trafficLoading = import('./traffic')
      .then(({ createTraffic }) => {
        trafficRetries.clear('traffic')
        trafficLoading = null
        if (disposed) return
        traffic = createTraffic(scene, city, { streetSurface: false })
        if (!festival.visible && !nivel && blocked(x, z)) {
          const p = sample(nearest(x, z).meter)
          x = p.x
          z = p.z
        }
      })
      .catch(() => {
        trafficRetries.markFailed('traffic')
        trafficLoading = null
      })
    return trafficLoading
  }
  const keys = new Set(),
    stick = { x: 0, z: 0 }
  const coarse = matchMedia('(pointer:coarse)').matches
  const motion = matchMedia('(prefers-reduced-motion:reduce)').matches
  let x,
    z,
    yaw,
    pitch,
    nivel = 0,
    pace = 0,
    clock = 0,
    auto = false,
    paused = false,
    distance =
      hasInitialView ||
      ['#mercado', '#velasco', '#3d', '#socavon', '#civica', '#plaza'].includes(initialHash)
        ? 0
        : 30,
    targetDistance = distance,
    lastDistance = distance || 30,
    tilt = 0,
    heading = 0,
    notice = '',
    until = 0,
    visiting = '',
    turn = null,
    aligned = false,
    path = [],
    alongside = null,
    nextTarget = 0,
    pinch = null,
    hand = null,
    run = false
  let vx = 0,
    vz = 0,
    t0 = 0,
    raf = 0,
    nextHud = 0,
    lastName = '',
    nextName = 0
  let ratio = Math.min(devicePixelRatio, coarse ? 1.2 : 1.55),
    frameTime = 0.018,
    frames = 0
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(ratio, Math.sqrt(2600000 / (w * h))))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const obs = new ResizeObserver(resize)
  obs.observe(canvas)
  resize()
  const abort = new AbortController()
  function on(target, event, fn, options) {
    target.addEventListener(event, fn, { ...options, signal: abort.signal })
  }
  function reset() {
    keys.clear()
    hand = null
    pinch = null
    stick.x = stick.z = 0
    run = false
    vx = vz = 0
  }
  function stopWalking() {
    if (aligned && isViewHash(location.hash)) history.replaceState(null, '', '#3d')
    aligned = false
    visiting = ''
    turn = null
    path = []
    alongside = null
    auto = false
    until = 0
    nextHud = 0
  }
  function teleport(i, initial = false) {
    nivel=0
    reset()
    stopWalking()
    nextHud = nextName = 0
    const m = nodes[i].meter
    const p = sample(m + (i === 0 ? 1.45 : 0.05))
    x = p.x
    z = p.z
    yaw = p.yaw
    pitch = 0.026
    if ([1, 3, 4].includes(i) && !targetDistance) {
      const view = sample(m - (i === 3 ? 11 : 19))
      x = view.x
      z = view.z
      pitch = 0.074
    }
    if (i === 13) {
      x = nodes[13].x + 30
      z = nodes[13].z - 11.5
      yaw = -1.27
      pitch = 0.17
      if (canvas.clientWidth < 550) yaw -= 0.12
    }
    if (i === 8) {
      const centre = project([-17.96957, -67.11473])
      x = centre.x + 12
      z = centre.z + 3.7
      yaw = -1.87
      pitch = 0.11
    }
    heading = yaw
    if (targetDistance && i < 13) yaw += canvas.clientWidth < 600 ? 0.19 : 0.46
    tilt = i === 13 ? -0.26 : 0
    if (!initial || i > 0) {
      urgent = true
      city.preloadAt?.(x, z)
      landmarks.preloadAt?.(x, z)
    }
  }
  teleport(index, true)
  if (remember.current?.index === index) {
    ;({ x, z, yaw, pitch, heading, nivel=0 } = remember.current)
    if (remember.current.houses) {
      festival.visible = false
      aligned = remember.current.aligned || false
      distance = targetDistance = remember.current.distance || 0
      if (aligned && !hasInitialView) {
        const vd = getViewData()
        if (vd) history.replaceState(null, '', vd.viewHash(aligned))
      }
    }
  }
  function zoomTo(d) {
    if (d) aligned = false
    if (!d && targetDistance) {
      lastDistance = targetDistance
      yaw = heading
      pitch = church.inside(x, z) ? 0.12 : nearest(x, z).index === 13 ? 0.17 : 0.035
    }
    targetDistance = clamp(d, 0, 112)
    const hash = targetDistance ? '#mapa-3d' : '#3d'
    if (location.hash !== hash) history.replaceState(null, '', hash)
    nextHud = 0
  }
  function toggleView() {
    zoomTo(targetDistance ? 0 : lastDistance)
  }
  function zoom(step) {
    const next = (targetDistance + 7) * Math.exp(step) - 7
    zoomTo(next < 4 && step < 0 ? 0 : Math.max(4, next))
  }
  function look(dx, dy) {
    yaw -= dx
    if (targetDistance) tilt = clamp(tilt - dy, -0.55, 0.64)
    else pitch = clamp(pitch - dy, -1.36, 1.36)
    if ((dx || dy) && (auto || visiting || turn != null)) stopWalking()
  }
  function pointDown(e) {
    if (paused || e.button !== 0 || pinch) return
    if (e.target === canvas || hand) {
      canvas.focus({ preventScroll: true })
      canvas.setPointerCapture(e.pointerId)
    }
    if (hand) {
      if (hand.tag) canvas.setPointerCapture(hand.id)
      hand.drag = true
      pinch = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        span: hypot(e.clientX - hand.x, e.clientY - hand.y),
        initial: targetDistance,
      }
    } else
      hand = { id: e.pointerId, x: e.clientX, y: e.clientY, drag: false, tag: e.target !== canvas }
  }
  on(canvas, 'pointerdown', pointDown)
  // Either finger of a pinch may land on a moving label. Keep a single tap
  // available to the label and move both pointers to the map on a pinch.
  on(overlay, 'pointerdown', (e) => {
    if (e.pointerType === 'touch') pointDown(e)
  })
  const clearTag = (e) => {
    if (hand?.tag && e.pointerId === hand.id && !pinch) hand = null
  }
  on(overlay, 'pointerup', clearTag)
  on(overlay, 'pointercancel', clearTag)
  on(canvas, 'pointermove', (e) => {
    if (paused || !hand) return
    if (pinch) {
      const p = pinch.id === e.pointerId ? pinch : hand
      p.x = e.clientX
      p.y = e.clientY
      const span = hypot(hand.x - pinch.x, hand.y - pinch.y)
      const next = ((pinch.initial + 9) * pinch.span) / Math.max(1, span) - 9
      zoomTo(next < 3 ? 0 : Math.max(4, next))
      return
    }
    if (hand.id !== e.pointerId) return
    if (!hand.drag && hypot(e.clientX - hand.x, e.clientY - hand.y) < 5) return
    hand.drag = true
    const k = (e.pointerType === 'touch' ? 2.8 : 2.25) / canvas.clientHeight
    look((e.clientX - hand.x) * k, (e.clientY - hand.y) * k)
    hand.x = e.clientX
    hand.y = e.clientY
  })
  const ray = new T.Raycaster()
  const ground = new T.Plane(new T.Vector3(0, 1, 0), 0)
  function goTo(a, b, arriba=false) {
    stopWalking()
    vx = vz = 0
    path = nivel || arriba ? rutaPasarela(x,z,nivel,a,b,arriba,blocked,findPath) : findPath(x, z, a, b, blocked)
    if (!path.length && hypot(x - a, z - b) > 0.7) {
      notice = 'Elige un punto de la calle más cercano'
      until = clock + 2
    }
  }
  function visit(toAltar = false) {
    if (visiting) return stopWalking()
    const leave = church.inside(x, z)
    if (!leave && hypot(x - church.entrance.x, z - church.entrance.z) > 88) teleport(13)
    reset()
    stopWalking()
    zoomTo(0)
    const door = church.entrance,
      axis = church.exit
    const atrium = { x: door.x + 10 * sin(axis.yaw), z: door.z + 10 * cos(axis.yaw) }
    const points = toAltar
      ? [church.altar]
      : leave
        ? [axis, door, atrium]
        : [door, axis, church.nave]
    let last = { x, z }
    for (const point of points) {
      if (hypot(point.x - last.x, point.z - last.z) < 0.05) continue
      const steps = findPath(last.x, last.z, point.x, point.z, blocked)
      if (!steps.length || hypot(steps.at(-1).x - point.x, steps.at(-1).z - point.z) > 0.2) {
        stopWalking()
        notice = 'Acércate a la puerta del lado derecho'
        until = clock + 3
        return
      }
      path.push(...steps)
      last = point
    }
    visiting = toAltar ? 'altar' : leave ? 'out' : 'in'
    nextHud = 0
  }
  function matchView(view, hash) {
    if (!view) {
      if (aligned && isViewHash(location.hash)) history.replaceState(null, '', '#3d')
      aligned = false
      nextHud = 0
      return
    }
    const vd = getViewData()
    if (!vd) {
      loadViewData().then((loaded) => {
        if (!disposed && loaded) matchView(view, hash)
      })
      return true
    }
    const pose = vd.registerView(view, view.nivel ? (a,b)=>!sobrePasarela(a,b) : blocked)
    if (!pose) {
      notice = 'Punto ocupado. Prueba otra vista de la calle.'
      until = clock + 3
      return false
    }
    reset()
    stopWalking()
    if (targetDistance) zoomTo(0)
    ;({ x, z, yaw, pitch } = pose)
    nivel=view.nivel || 0
    aligned = view
    history.replaceState(null, '', hash || vd.viewHash(view))
    heading = yaw
    nextName = 0
    urgent = true
    city.preloadAt?.(x, z)
    landmarks.preloadAt?.(x, z)
    return true
  }
  function accompany(dancer) {
    reset()
    stopWalking()
    if (dancer.dist > 230) return
    alongside = dancer
    nextTarget = 0
  }
  function trackDancer() {
    if (!alongside || clock < nextTarget) return
    nextTarget = clock + 0.55
    const p = alongside
    const m = p.meter - 2.2
    if (hypot(p.x - x, p.z - z) > 230 || m < -32 || m > meters - 10) return stopWalking()
    const target = sample(m)
    const gap = hypot(x - target.x, z - target.z)
    if (gap > 0.3) path = findPath(x, z, target.x, target.z, blocked)
    if (gap > 1 && !path.length) {
      stopWalking()
      notice = 'Acércate a la comparsa para acompañarla'
      until = clock + 2
    }
  }
  on(canvas, 'pointerup', (e) => {
    if (!hand || paused || hand.drag || hand.id !== e.pointerId || !targetDistance) return
    const rect = canvas.getBoundingClientRect()
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rect.left) * 2) / rect.width - 1,
        1 - ((e.clientY - rect.top) * 2) / rect.height,
      ),
      camera,
    )
    const level = altitude(camera.position.x, camera.position.z)
    // Proyectar primero sobre el tablero. Si el rayo queda fuera de él,
    // el destino sigue siendo la calle, incluso al salir desde arriba.
    if(ray.ray.direction.y<0 && hypot(x+495,z-130)<264){
      ground.constant = -alturaBelzu - altitude(-495,130) + level
      const puente=ray.ray.intersectPlane(ground,new T.Vector3())
      if(puente && sobrePasarela(puente.x,puente.z)&&hypot(x-puente.x,z-puente.z)<240)
        return goTo(puente.x,puente.z,true)
    }
    ground.constant = -surface(x, z) - altitude(x, z) + level
    const at = ray.ray.intersectPlane(ground, new T.Vector3())
    if (at && (at.x < -900 || x < -900)) {
      let a = 0,
        b = at.distanceTo(camera.position) + 260
      for (let i = 0; i < 18; i++) {
        const mid = (a + b) * 0.5
        ray.ray.at(mid, at)
        if (at.y > surface(at.x, at.z) + altitude(at.x, at.z) - level) a = mid
        else b = mid
      }
    }
    if (at && hypot(x - at.x, z - at.z) < 240) goTo(at.x, at.z)
    else {
      notice = 'Acércate para elegir un destino'
      until = clock + 2
    }
  })
  on(canvas, 'lostpointercapture', (e) => {
    if (hand?.id === e.pointerId) hand = null
    pinch = null
  })
  on(
    canvas,
    'wheel',
    (e) => {
      e.preventDefault()
      if (!paused) zoom(clamp(e.deltaY * (e.deltaMode ? 0.055 : 0.0023), -0.37, 0.37))
    },
    { passive: false },
  )
  on(window, 'blur', reset)
  on(window, 'keydown', (e) => {
    if (paused || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('select,dialog,input'))
      return
    if (
      !/^(Key[WASDQERV]|Arrow(Left|Right|Up|Down)|Shift(Left|Right)|Escape|Equal|Minus)$/.test(
        e.code,
      )
    )
      return
    e.preventDefault()
    if (e.code === 'KeyR') return teleport(nearest(x, z).index)
    if (e.code === 'Escape') return stopWalking()
    if (e.code === 'KeyV') return !e.repeat && toggleView()
    if (e.code === 'Equal' || e.code === 'Minus') return zoom(e.code === 'Equal' ? -0.34 : 0.34)
    keys.add(e.code)
    if (!e.code.startsWith('Shift')) stopWalking()
  })
  on(window, 'keyup', (e) => keys.delete(e.code))
  function blocked(a, b) {
    if (!festival.visible && traffic?.blocked(a, b)) return true
    if (
      landmarks.cloister.blocked(a, b) ||
      landmarks.hill.blocked(a, b) ||
      church.blocked(a, b) ||
      landmarks.plaza.blocked(a, b) ||
      city.blocked(a, b) ||
      (festival.visible && stands.blocked(a, b))
    )
      return true
    if (
      (festival.visible &&
        landmarks.festivalObstacles.some(
          (o) => (o.x - a) ** 2 + (o.z - b) ** 2 < (o.r + 0.19) ** 2,
        )) ||
      landmarks.obstacles.some((o) => (o.x - a) ** 2 + (o.z - b) ** 2 < (o.r + 0.19) ** 2) ||
      (festival.visible &&
        fiesta.obstacles.some((o) => (o.x - a) ** 2 + (o.z - b) ** 2 < (o.r + 0.19) ** 2))
    )
      return true
    return !zonaPaseo(a, b, nearest(a, b).dist)
  }
  function avanzar(a,b) {
    const alto=nivelPasarela(a,b,nivel)
    if(alto==null || (!alto&&blocked(a,b)))return false
    x=a
    z=b
    nivel=alto
    return true
  }
  const is = (a, b) => Number(keys.has(a) || keys.has(b))
  function update(dt) {
    const fast = run || is('ShiftLeft', 'ShiftRight')
    if (turn != null) {
      const a = Math.atan2(sin(turn - yaw), cos(turn - yaw))
      yaw += a * Math.min(1, dt * 4.6)
      const targetPitch = hypot(x - church.altar.x, z - church.altar.z) < 1 ? 0.24 : 0.14
      pitch += (targetPitch - pitch) * Math.min(1, dt * 4.6)
      if (Math.abs(a) < 0.014 && Math.abs(pitch - targetPitch) < 0.009) turn = null
    }
    trackDancer()
    if (path.length) {
      const { x: a, z: b } = path[0]
      const dx = a - x,
        dz = b - z
      const remaining = hypot(dx, dz)
      const approaching =
        visiting === 'in' &&
        !church.inside(x, z) &&
        hypot(x - church.entrance.x, z - church.entrance.z) > 5
      if (visiting) {
        const a = Math.atan2(dx, dz) - yaw
        yaw += Math.atan2(sin(a), cos(a)) * Math.min(1, dt * 7)
        pitch += ((approaching ? 0.087 : 0.048) - pitch) * Math.min(1, dt * 5)
      }
      const walkingSpeed = visiting
        ? approaching
          ? 6.4
          : 2.62
        : alongside && path.length === 1
          ? clamp(remaining * 1.8, 0.5, 3.65)
          : 3.65
      const step = Math.min(remaining, (fast ? 7.8 : walkingSpeed) * dt)
      const amount = step / (remaining || 1)
      x += dx * amount
      z += dz * amount
      nivel+=((path[0].altura||0)-nivel)*amount
      if (step >= remaining) {
        nivel=path[0].altura||0
        path.shift()
        if (!path.length && visiting) {
          if (visiting !== 'out') turn = church.nave.yaw
          visiting = ''
        }
      }
      pace += dt * (fast ? 12 : 8)
      if (!targetDistance && !visiting && turn == null)
        yaw += Math.atan2(sin(heading - yaw), cos(heading - yaw)) * Math.min(1, dt * 7)
      return
    }
    if (auto) {
      const h = nearest(x, z)
      const m = clamp(h.meter + dt * (fast ? 13 : 4.2), 0, meters)
      const p = sample(m),
        a = sample(m + 3)
      const view =
        (m > meters - 14 ? -1.33 : Math.atan2(a.x - x, a.z - z)) + (targetDistance ? 0.38 : 0)
      yaw += Math.atan2(sin(view - yaw), cos(view - yaw)) * Math.min(dt * 4.8, 1)
      pitch += ((m > meters - 18 ? 0.22 : 0.01) - pitch) * dt * 3
      x = p.x
      z = p.z
      pace += dt * 7
      if (m >= meters - 0.02) auto = false
      return
    }
    const right = is('KeyD') - is('KeyA') + stick.x
    const forward = is('KeyW', 'ArrowUp') - is('KeyS', 'ArrowDown') + stick.z
    yaw += (is('ArrowLeft', 'KeyQ') - is('ArrowRight', 'KeyE')) * dt * 1.85
    const speed = (fast ? 7.8 : targetDistance ? 3.25 : 2.52) / Math.max(1, hypot(right, forward))
    const alpha = 1 - Math.exp(-15 * dt)
    vx += ((forward * sin(yaw) - right * cos(yaw)) * speed - vx) * alpha
    vz += ((forward * cos(yaw) + right * sin(yaw)) * speed - vz) * alpha
    if (hypot(vx, vz) < 0.01) return
    // Aun corriendo y con pocos fotogramas, probar cada peldaño.
    const n = enBelzu(x,z) ? Math.max(1, Math.ceil(hypot(vx,vz)*dt/.093)) : 1
    const dx=vx*dt/n, dz=vz*dt/n
    for(let i=0;i<n;i++) {
      if(avanzar(x+dx,z+dz))continue
      avanzar(x+dx,z)
      avanzar(x,z+dz)
    }
    pace += dt * (fast ? 12 : 8)
  }
  let clearance = 0,
    lensHeight = 1.64,
    lensFov = 66
  function positionView(dt, speed) {
    distance += (targetDistance - distance) * (motion ? 1 : 1 - Math.exp(-8 * dt))
    if (Math.abs(distance - targetDistance) < 0.025) distance = targetDistance
    const aerial = clamp(distance / 8, 0, 1)
    // Gradually incline towards the vertical as the map zooms out.
    const angle = clamp(0.39 + distance * 0.012 + tilt, 0.22, 1.525)
    const base =
      pitch * (1 - aerial) - (church.inside(x, z) ? Math.max(angle, 1.17) : angle) * aerial
    let avoid = 0
    if (aerial) {
      for (let d = 0.65; d < Math.min(distance * cos(base), 20); d += 1.15) {
        if (city.blocked(x - sin(yaw) * d, z - cos(yaw) * d)) {
          avoid = Math.max(0, Math.atan2(21, d) + base)
          break
        }
      }
    }
    clearance += (avoid - clearance) * (1 - Math.exp(-(avoid > clearance ? 16 : 4) * dt))
    const angleY = clamp(base - clearance * aerial, -1.53, 1.36)
    // The panoramas were taken above eye level. Ease down to walking height
    // when the visitor leaves a matched view, without a sudden vertical jump.
    const settle = motion || aligned ? 1 : 1 - Math.exp(-6.5 * dt)
    lensHeight += ((aligned ? aligned.eye || 2.36 : 1.64) - lensHeight) * settle
    lensFov += ((aligned?.fov || 66) - lensFov) * settle
    const pivot =
      (nivel || surface(x, z)) +
      lensHeight -
      0.87 * aerial +
      (motion ? 0 : 0.026 * sin(pace) * Math.min(1, speed) * (1 - aerial))
    camera.position.set(
      x - sin(yaw) * distance * cos(angleY),
      pivot - distance * sin(angleY),
      z - cos(yaw) * distance * cos(angleY),
    )
    camera.position.y += altitude(x, z) - altitude(camera.position.x, camera.position.z)
    camera.rotation.set(angleY + 0.062 * aerial, yaw + PI, 0, 'YXZ')
    camera.near = 0.065 + distance * 0.018
    camera.fov = (camera.aspect < 0.9 ? 82 : lensFov) - (camera.aspect < 0.9 ? 22 : 15) * aerial
    camera.updateProjectionMatrix()
    scene.fog.near = 71 + distance * 0.65
    scene.fog.far = 248 + distance * 0.38
  }
  function frame(now) {
    raf = requestAnimationFrame(frame)
    const elapsed = (now - t0) / 1000
    t0 = now
    if (paused || document.hidden) return
    const dt = Math.min(0.075, elapsed)
    if (++frames > 40 && elapsed < 0.2) {
      frameTime = frameTime * 0.96 + elapsed * 0.04
      if (frames % 100 === 0 && frameTime > 0.032 && ratio > 0.79) {
        ratio = Math.max(0.76, ratio - 0.16)
        resize()
      }
    }
    clock += dt
    const oldX = x,
      oldZ = z
    update(dt)
    const speed = hypot(x - oldX, z - oldZ) / (dt || 1)
    if (speed > 0.03) {
      const dir = Math.atan2(x - oldX, z - oldZ)
      heading += Math.atan2(sin(dir - heading), cos(dir - heading)) * Math.min(dt * 14, 1)
    } else if (!targetDistance) heading = yaw
    const h = nearest(x, z)
    const atTemple =
      h.index === 13 &&
      (church.inside(x, z) || hypot(x - church.entrance.x, z - church.entrance.z) < 41)
    positionView(dt, speed)
    sky.update(clock, x, z)
    city.update(x, z, {
      aligned: !!aligned,
      firstFrame,
      budgetMs: 6,
      urgent,
      forwardX: sin(yaw),
      forwardZ: cos(yaw),
      onChunkReady: poke,
    })
    if (!firstFrame && !streetSurface && !streetSurfaceStarted) {
      streetSurfaceStarted = true
      city.ensureCentroGrid().then((cg) => {
        if (disposed || streetSurface) return
        streetSurface = createStreetSurface(scene, cg?.marcasCentro)
      })
    }
    if (!festival.visible) ensureTraffic()
    traffic?.update(clock, x, z, !festival.visible, camera, landmarks)
    if (festival.visible) {
      fiesta.update(x, z)
      stands.update(clock, x, z, h.meter, church.inside(x, z))
      troupe.update(clock, x, z, h.meter, camera)
      visitors.update(clock, x, z, camera)
    } else camera.updateMatrixWorld()
    landmarks.update(clock, x, z, distance > 4, !!aligned, { firstFrame, urgent })
    if (city.hasPending?.() || landmarks.hasPending?.()) {
      // Progressive chunks/landmarks continue streaming on subsequent RAF frames.
    }
    firstFrame = false
    urgent = false
    const scale = distance < 1.7 ? 0 : clamp(distance * 0.056, 1, 4)
    walker.update(clock, x, z, heading, Math.min(8, speed), scale, nivel||surface(x, z))
    const inside = church.inside(x, z)
    guide.update(
      clock,
      x,
      z,
      inside ? 0 : distance,
      path,
      yaw,
      festival.visible && !inside,
      surface,
      nivel,
    )
    optics.render(scene, camera)
    if (now >= nextHud) {
      nextHud = now + 100
      if (now >= nextName) {
        nextName = now + 400
        lastName = streetName(x, z)
      }
      remember.current = {
        index: h.index,
        meter: h.meter,
        dist: h.dist,
        houses: !festival.visible,
        aligned,
        distance: targetDistance,
        x,
        z,
        yaw,
        pitch,
        heading,
        nivel,
      }
      const left = path.reduce(
        (d, p, i) => d + hypot(p.x - (i ? path[i - 1].x : x), p.z - (i ? path[i - 1].z : z)),
        0,
      )
      report({
        ...h,
        x,
        z,
        aligned,
        edge: nearEdge(x, z, h.dist),
        atTemple,
        inside,
        visiting,
        nearAltar: hypot(x - church.altar.x, z - church.altar.z) < 2,
        street: lastName,
        auto,
        alongside: alongside?.kind,
        left: Math.ceil(left),
        notice: clock < until ? notice : '',
        aerial: targetDistance > 0,
        far: targetDistance >= 112,
      })
      if (inside) church.plan(mini.getContext('2d'), x, z, yaw)
      else radar(mini, x, z, yaw, !festival.visible && (aligned?.id || h.dist > 17) && lastName)
    }
  }
  if (hasInitialView) {
    festival.visible = false
    ensureTraffic()
    Promise.all([loadViewData(), city.ensureCentroGrid()]).then(([loaded]) => {
      if (disposed || !loaded) return
      const v = loaded.linkedView(initialHash)
      if (v) matchView(v, initialHash)
    })
  } else if (['#mercado', '#velasco'].includes(location.hash)) {
    const cross = location.hash === '#velasco'
    festival.visible = false
    ensureTraffic()
    ;({ x, z, yaw } = sample(cross ? 1602.6 : 1534))
    heading = yaw
    pitch = cross ? 0.139 : 0.046
    notice = cross ? 'Bolívar y Velasco Galvarro' : 'Mercado Campero'
    until = clock + 3
    urgent = true
    city.preloadAt?.(x, z)
    landmarks.preloadAt?.(x, z)
  } else if (!festival.visible) {
    ensureTraffic()
  }
  frame(performance.now())
  return {
    teleport,
    visit,
    matchView,
    zoom,
    toggleView,
    goTo,
    accompany,
    stopWalking,
    showFestival(value) {
      stopWalking()
      festival.visible = value
      if (!value) ensureTraffic()
      if (value && (isViewHash(location.hash) || ['#mercado', '#velasco'].includes(location.hash)))
        history.replaceState(null, '', '#3d')
      if (!nivel && blocked(x, z)) {
        const p = sample(nearest(x, z).meter)
        x = p.x
        z = p.z
      }
    },
    north() {
      yaw = PI
      tilt = 0.34
      auto = false
    },
    setStick(a, b, boost) {
      stick.x = a
      stick.z = b
      run = boost
      stopWalking()
    },
    pause(value) {
      paused = value
      if (value) reset()
    },
    light: sky.setLight,
    follow() {
      const start = !auto
      stopWalking()
      const h = nearest(x, z)
      if (start && h.meter > meters - 1) teleport(0)
      else if (start && h.dist > 1) {
        const p = sample(h.meter)
        x = p.x
        z = p.z
      }
      reset()
      nivel=0
      auto = start
      nextHud = 0
    },
    dispose() {
      disposed = true
      abort.abort()
      obs.disconnect()
      cancelAnimationFrame(raf)
      for (const part of [
        sky,
        optics,
        city,
        streetSurface,
        traffic,
        stands,
        troupe,
        landmarks,
        fiesta,
        walker,
        guide,
        visitors,
      ])
        part?.dispose()
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.map?.dispose()
        o.material?.dispose()
      })
      renderer.dispose()
    },
  }
}
