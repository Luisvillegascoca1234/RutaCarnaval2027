// Exterior landmarks. Local +z is the front of each façade. Coordinates are in metres.
import * as T from 'three'
import { createConvento } from './convento'
import { createHill } from './hill'
import { createCrossings, track } from './bridges'
import { createSocavon } from './socavon'
import { createCivica } from './civica'
import { createPlaza } from './plaza'
import { createNorthPaint } from './norteSkins'
import { createBolivarPaint } from './bolivarPintura'
import { muralJacha, medianVillarroel } from './jardinJacha'
import { arbolesSeis } from './arbolesSeis'
import { puestoMier } from './montes'
import { sample } from './path'
import { flowerCarts } from './flowerCarts'
import { estacionJacha, panelVillarroel, railLamps } from './nortePlazuela'

const PI = Math.PI
const { sin, cos } = Math
const sides = [-1, 1]
const iron = 0x26413e
const noopMasonry = { box() {}, orb() {}, round() {}, beam() {} }
const noopBlock = () => {}

// Bake each architectural ensemble into one indexed vertex-colour mesh.
function masonry() {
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
  function box(...args) {
    shape('box', () => new T.BoxGeometry(), ...args)
  }
  function orb(...args) {
    shape('orb', () => new T.IcosahedronGeometry(1, 0), ...args)
  }
  function round(c, x, y, z, r, h, rt = r, n = 8, angle = 0) {
    const ratio = rt / r
    shape(
      'round' + n + '-' + ratio,
      () => new T.CylinderGeometry(ratio, 1, 1, n),
      c,
      x,
      y,
      z,
      r,
      h,
      r,
      0,
      angle,
    )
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

function summit(b) {
  const { round, orb, beam } = b
  // The crown, terraced neighbourhoods and Santa Bárbara relief are in hill.js.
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
  for (const i of sides) beam(pale, [i * 3, 189, 1], [i * 6.64, 185.1, 5.3], 2.1)
  beam(amber, [-7.1, 185, 5.4], [-7.1, 192, 5.4], 0.47)
  orb(amber, -7.1, 192.8, 5.4, 0.54, 1, 0.54)
  orb(pale, 5.6, 188, 5.4, 2.1, 3.7, 2.32)
  orb(0xd7ad91, 5.6, 191.6, 5.4, 1.56, 1.83, 1.52)
}

function buildCoreLandmarks(scene, project, festival, progressive) {
  const material = new T.MeshLambertMaterial({ vertexColors: true })
  const distant = new T.MeshLambertMaterial({ vertexColors: true, fog: false })
  const obstacles = [],
    clusters = [],
    pieces = [],
    cleanups = []
  function add(coord, yaw, build, far = false, onBuild = null) {
    const { x, z } = Array.isArray(coord) ? project(coord) : coord
    const block = (u, v, r) =>
      obstacles.push({ x: x + u * cos(yaw) + v * sin(yaw), z: z - u * sin(yaw) + v * cos(yaw), r })
    if (far) {
      const b = masonry()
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
  const northPaint = createNorthPaint(scene, { progressive })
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
  const hill = createHill(scene, masonry, { progressive })
  const crossings = createCrossings(scene, masonry, festival)
  obstacles.push(...crossings.obstacles)
  add([-17.9746967, -67.1205356], PI - 0.3, summit, true)
  const station = [-17.96724, -67.11815]
  const start = project(station),
    end = project([-17.9745098, -67.1206075])
  const yaw = Math.atan2(end.x - start.x, end.z - start.z)
  const reach = Math.hypot(end.x - start.x, end.z - start.z)
  // The paired cables rise along the actual line between its mapped termini.
  const elevation = (t) => 7 + 161 * t - 8 * sin(PI * t)
  const cableway = add(
    station,
    yaw,
    ({ box, beam, round }) => {
      for (let i = 0; i <= 8; i++) {
        const t = i / 8,
          h = elevation(t)
        if (i > 0) {
          round(0x868987, 0, h / 2, t * reach, 1.19, h, 0.56)
          box(0x606769, 0, h - 0.28, t * reach, 6, 0.53, 0.82)
        }
        if (i < 8)
          for (const s of sides)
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
  const cabin = masonry()
  cabin.box(0xe74530, 0, -3.12, 0, 2.36, 0.89, 2.23)
  cabin.box(0x263e56, 0, -2.04, 0, 2.3, 1.31, 2.19)
  cabin.box(0xf5e5d3, 0, -1.28, 0, 2.48, 0.21, 2.3)
  cabin.box(iron, 0, -0.57, 0, 0.16, 1.18, 0.19)
  for (const s of sides)
    for (const i of sides) cabin.box(iron, s * 1.11, -2, i * 1.06, 0.12, 1.49, 0.12)
  const proto = cabin.mesh(distant)
  const gondolas = new T.InstancedMesh(proto.geometry, distant, 18)
  gondolas.frustumCulled = false
  scene.add(gondolas)
  pieces.push(gondolas)
  const pose = new T.Matrix4()
  const lampSet = new Set(lamps)

  function updateCore(time, x, z, aerial, aligned, { firstFrame = false, urgent = false } = {}) {
    if (!progressive || !firstFrame || (urgent && x < -1200)) hill.ensureBuilt()
    northPaint.update(x, z)
    // Las panoramicas historicas son anteriores al teleferico.
    gondolas.visible = cableway.visible = !aligned
    crossings.update(x, z, aerial, aligned)
    for (const item of clusters) {
      const g = item.holder
      const near = Math.hypot(g.position.x - x, g.position.z - z) < 302
      const visible = near && (!lampSet.has(g) || (!aerial && !festival.visible))
      if (visible && !item.built) {
        item.built = true
        const b = masonry()
        item.build(b, noopBlock)
        const built = b.mesh(material)
        built.receiveShadow = true
        built.castShadow = true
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
        .makeRotationY(yaw)
        .setPosition(
          start.x + (end.x - start.x) * t + side * 2 * cos(yaw),
          elevation(t),
          start.z + (end.z - start.z) * t - side * 2 * sin(yaw),
        )
      gondolas.setMatrixAt(i, pose)
    }
    gondolas.instanceMatrix.needsUpdate = true
  }

  function disposeCore() {
    for (const fn of cleanups) fn()
    northPaint.dispose()
    hill.dispose()
    crossings.dispose()
    for (const obj of pieces) {
      scene.remove(obj)
      obj.traverse((child) => child.geometry?.dispose())
    }
    gondolas.dispose()
    material.dispose()
    distant.dispose()
  }

  return {
    obstacles,
    hill,
    northPaint,
    updateCore,
    disposeCore,
  }
}

export function createLandmarks(scene, project, festival, { progressive = false } = {}) {
  const core = buildCoreLandmarks(scene, project, festival, progressive)
  const bolivarPaint = createBolivarPaint(scene)
  const cloister = createConvento(scene, project)
  const church = createSocavon(scene, project)
  const plaza = createPlaza(scene, project)
  core.obstacles.push(...plaza.obstacles)
  const avenue = createCivica(scene, project, festival)
  core.obstacles.push(...avenue.obstacles)
  return {
    obstacles: core.obstacles,
    church,
    hill: core.hill,
    plaza,
    cloister,
    festivalObstacles: avenue.festivalObstacles,
    preloadAt(x, z) {
      core.northPaint.preloadAt(x, z)
    },
    hasPending() {
      return !core.hill.isBuilt()
    },
    update(time, x, z, aerial, aligned, opts) {
      core.updateCore(time, x, z, aerial, aligned, opts)
      bolivarPaint.update(x, z)
      cloister.update(time, x, z)
      church.update(time, x, z, aerial)
      plaza.update(time, x, z)
      avenue.update(time, x, z)
    },
    dispose() {
      bolivarPaint.dispose()
      cloister.dispose()
      church.dispose()
      plaza.dispose()
      avenue.dispose()
      core.disposeCore()
    },
  }
}
