import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { nearest, random, sample } from './path'
import { altitude } from './grade'
import { PLAZA_COORD, PLAZA_ROT, FOUNTAIN, eastFenceU } from './plazaLayout'

const { sin, cos, PI, hypot, atan2 } = Math
const ink = 0x221d32,
  white = 0xfff2d6,
  gold = 0xffc442,
  denim = 0x273959
const colours = [0xd83251, 0x07848c, 0x2565a5, 0xb32e78, 0xd97022, 0x4b7660]

// Combine all the static parts of each costume before making its instances.
function costume(id) {
  const pollera = id === 0 || id === 3
  const photo = id === 2 || id === 3
  const skin = [0xc57747, 0x9c563b, 0xe1a573][id % 3]
  const shirt = colours[id]
  const pieces = []
  function put(g, c, x, y, z) {
    const p = g.attributes.position
    const rgb = new T.Color(c),
      data = new Float32Array(p.count * 3)
    for (let i = 0; i < p.count; i++) rgb.toArray(data, 3 * i)
    g.setAttribute('color', new T.BufferAttribute(data, 3))
    pieces.push(g.translate(x, y, z))
  }
  function block(c, x, y, z, w, h, d) {
    put(new T.BoxGeometry(w, h, d), c, x, y, z)
  }
  function taper(c, x, y, z, r, t, h, depth = 1, open = false) {
    put(new T.CylinderGeometry(t, r, h, r < 0.1 ? 5 : 8, 1, open).scale(1, 1, depth), c, x, y, z)
  }
  function limb(c, a, b, r, t) {
    const axis = new T.Vector3().subVectors(b, a)
    const geo = new T.CylinderGeometry(t, r, axis.length() + 0.017, 5)
    geo.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), axis.normalize()),
    )
    put(geo, c, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2)
  }
  function finish() {
    const geometry = mergeGeometries(pieces)
    for (const part of pieces) part.dispose()
    pieces.length = 0
    return geometry
  }
  for (const s of [-1, 1]) {
    const x = s * 0.105
    taper(pollera ? skin : denim, x, 0.49, 0, 0.072, 0.097, 0.79, 1, true)
    block(ink, x, 0.074, 0.055, 0.15, 0.141, 0.254)
  }
  if (pollera) {
    taper(id ? 0x30437e : 0x1a696c, 0, 0.618, 0, 0.411, 0.158, 0.691)
    taper(gold, 0, 0.352, 0, 0.392, 0.378, 0.041, 1, true)
    taper(white, 0, 0.287, 0, 0.416, 0.401, 0.036, 1, true)
    taper(shirt, 0, 0.455, 0, 0.358, 0.332, 0.069, 1, true)
  } else taper(denim, 0, 0.831, 0, 0.186, 0.183, 0.144, 0.75)
  const legs = finish()
  // Upper parts pivot at the waist, keeping the soles still as visitors look about.
  taper(shirt, 0, 0.241, 0, 0.199, 0.237, 0.505, 0.746)
  taper(pollera ? gold : ink, 0, 0.052, 0, 0.208, 0.213, 0.044, 0.75, true)
  taper(skin, 0, 0.551, 0, 0.082, 0.086, 0.166, 1, true)
  taper(skin, 0, 0.715, 0.015, 0.122, 0.147, 0.27)
  taper(ink, 0, 0.823, -0.009, 0.15, 0.133, 0.105)
  block(ink, 0, 0.732, -0.102, 0.226, 0.201, 0.085)
  for (const s of [-1, 1]) {
    block(ink, s * 0.057, 0.721, 0.144, 0.024, 0.024, 0.018)
    if (pollera) {
      taper(ink, s * 0.108, 0.466, -0.139, 0.024, 0.044, 0.458)
      taper(gold, s * 0.133, 0.655, 0.006, 0.02, 0.017, 0.07)
    }
    const arm = new T.Vector3(s * 0.211, 0.433, 0)
    const elbow = new T.Vector3(s * 0.256, photo ? 0.272 : 0.137, photo ? 0.189 : 0.036)
    const hand = new T.Vector3(
      s * (photo ? 0.065 : 0.22),
      photo ? 0.615 : s > 0 ? 0.024 : -0.102,
      photo ? 0.362 : s > 0 ? 0.291 : 0.147,
    )
    limb(shirt, arm, elbow, 0.099, 0.067)
    limb(shirt, elbow, hand, 0.071, 0.046)
    taper(skin, hand.x, hand.y, hand.z, 0.053, 0.052, 0.123)
  }
  if (pollera) {
    const felt = id ? ink : 0xb78352
    taper(felt, 0, 0.824, 0, 0.239, 0.234, 0.029)
    taper(felt, 0, 0.906, 0, 0.157, 0.125, 0.156)
    taper(gold, 0, 0.872, 0, 0.156, 0.149, 0.039)
    taper(id ? 0xdad1be : 0xff992a, 0, 0.456, 0, 0.292, 0.167, 0.169, 0.698)
  } else {
    if (id !== 4) {
      taper(shirt, 0, 0.871, 0, 0.153, 0.115, 0.091)
      block(shirt, 0, 0.835, 0.148, 0.205, 0.025, 0.159)
    }
    block(0x604138, 0, 0.277, -0.169, 0.319, 0.395, 0.161)
    block(0x975838, 0, 0.222, -0.234, 0.262, 0.173, 0.092)
    block(gold, 0, 0.259, -0.285, 0.251, 0.026, 0.011)
    for (const s of [-1, 1]) block(ink, s * 0.136, 0.353, 0.126, 0.044, 0.329, 0.061)
  }
  if (photo) {
    block(ink, 0, 0.681, 0.379, 0.109, 0.195, 0.021)
    block(0x91e7ef, 0.028, 0.744, 0.393, 0.03, 0.03, 0.006)
    block(0x489dc5, 0, 0.681, 0.365, 0.094, 0.158, 0.005)
  } else if (!pollera) {
    taper(white, 0.219, 0.077, 0.289, 0.047, 0.061, 0.151)
    taper(shirt, 0.219, 0.081, 0.289, 0.055, 0.059, 0.063)
  }
  return [legs, finish()]
}

function groupLocations(project, city, landmarks, fiesta) {
  const people = []
  const obstacles = [...landmarks.obstacles, ...fiesta.obstacles]
  const rnd = random(261205)
  function place(x, y, z, yaw, id) {
    if (
      nearest(x, z).dist < 5 ||
      landmarks.plaza.blocked(x, z) ||
      landmarks.church.blocked(x, z) ||
      landmarks.cloister?.blocked(x, z) ||
      landmarks.tobogan?.blocked(x, z) ||
      city.blocked(x, z)
    )
      return
    if (obstacles.some((o) => hypot(o.x - x, o.z - z) < o.r + 0.73)) return
    if (people.some((o) => hypot(o.x - x, o.z - z) < 0.91)) return
    const groundY = Math.max(
      y,
      landmarks.church.floor?.(x, z) || 0,
      landmarks.civicaFloor?.(x, z) || 0,
      landmarks.conventoFloor?.(x, z) || 0,
      landmarks.toboganFloor?.(x, z) || 0,
    )
    people.push({ x, y: groundY, z, yaw, id, phase: rnd() * 2 * PI, h: 0.892 + rnd() * 0.147 })
  }
  // Small conversations occupy only the paving around the flower beds and forecourt.
  function cluster(centre, a, u, v, y, n, sight) {
    const x = centre.x + u * cos(a) + v * sin(a)
    const z = centre.z - u * sin(a) + v * cos(a)
    const start = rnd() * 2 * PI
    for (let i = 0; i < n; i++) {
      const angle = start + (i * 2 * PI) / n
      const r = 0.715 + rnd() * 0.26
      const photo = sight != null && i === 0
      const id = photo ? (rnd() < 0.43 ? 2 : 3) : [0, 1, 4, 5][Math.floor(4 * rnd())]
      place(
        x + r * sin(angle),
        y,
        z + r * cos(angle),
        photo ? sight : angle + PI + (rnd() - 0.5) * 0.68,
        id,
      )
    }
  }
  const garden = project(PLAZA_COORD)
  const chapel = project([-17.967477, -67.118897])
  for (const s of [-1, 1]) {
    for (const v of [-24, -14, -4, 6, 16, 25]) {
      const u = s > 0 ? eastFenceU(v) + 3.6 : -29.3
      cluster(garden, -PLAZA_ROT, u, v, 0.116, 2 + Number(rnd() > 0.34), (s * PI) / 2 - PLAZA_ROT)
    }
    for (const u of [-16, -6, 6, 18, 28]) {
      const v = s > 0 ? 34.8 : -35.6
      cluster(garden, -PLAZA_ROT, u, v, 0.116, 3, s > 0 ? -PLAZA_ROT : PI - PLAZA_ROT)
    }
    for (const t of [-1, 1]) {
      cluster(garden, -PLAZA_ROT, FOUNTAIN[0] + s * 14.5, FOUNTAIN[1] + t * 14.5, 0.116, 2, null)
    }
    for (const [u, v] of [
      [8, 6.6],
      [16, 8.1],
      [20, 13],
      [11, 16],
      [17, 21],
      [8, 26],
      [18, 31],
      [21, 35],
    ]) {
      cluster(chapel, 1.813, s * u, v, 0.033, 2 + Math.floor(rnd() * 3), 1.813 + atan2(-s * u, -v))
    }
  }
  for (const [u, v] of [
    [20.5, 0.2],
    [24.5, 0.2],
    [-7.5, 0.2],
    [6.5, -12.2],
    [6.5, -26.5],
    [6.5, 12.2],
  ]) {
    cluster(garden, -PLAZA_ROT, u, v, 0.116, 2, null)
  }
  for (const cart of fiesta.obstacles.filter((o) => o.menu)) {
    const route = sample(nearest(cart.x, cart.z).meter)
    const a = atan2(route.x - cart.x, route.z - cart.z)
    for (const side of [-1, 1]) {
      const k = a + side * 0.364
      place(
        cart.x + sin(k) * 1.93,
        0.01,
        cart.z + cos(k) * 1.93,
        k + PI,
        side === 1 ? 1 : Math.floor(rnd() * 2) * 4,
      )
    }
  }
  return people
}

export function createVisitors(scene, project, city, landmarks, fiesta) {
  const people = groupLocations(project, city, landmarks, fiesta)
  const material = new T.MeshLambertMaterial({ vertexColors: true })
  const batches = colours.map((_, i) =>
    costume(i).map((g) => {
      const m = new T.InstancedMesh(g, material, Math.max(1, people.filter((p) => p.id === i).length))
      m.name = 'Público · ' + i
      m.castShadow = m.receiveShadow = true
      m.instanceMatrix.setUsage(T.DynamicDrawUsage)
      m.frustumCulled = false
      m.count = 0
      scene.add(m)
      return m
    }),
  )
  const list = batches.flat()
  const pose = new T.Matrix4(),
    turn = new T.Matrix4(),
    scale = new T.Vector3()
  const frustum = new T.Frustum()
  const bounds = new T.Sphere(new T.Vector3(), 3.5)
  function update(time, x, z, camera = null) {
    const camAlt = camera ? altitude(camera.position.x, camera.position.z) : 0
    if (camera) {
      camera.updateMatrixWorld()
      frustum.setFromProjectionMatrix(
        pose.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      )
    }
    for (const m of list) m.count = 0
    for (const p of people) {
      const dx = x - p.x,
        dz = z - p.z
      if (dx * dx + dz * dz > 112 * 112) continue
      bounds.center.set(p.x, p.y + 1 + (camera ? altitude(p.x, p.z) - camAlt : 0), p.z)
      if (camera && !frustum.intersectsSphere(bounds)) continue
      const d = hypot(dx, dz)
      if (d < 0.89) continue
      const h = p.h * Math.min(1, (d - 0.89) / 0.43, (112 - d) / 12)
      const [lower, upper] = batches[p.id]
      pose.makeRotationY(p.yaw).scale(scale.setScalar(h)).setPosition(p.x, p.y, p.z)
      lower.setMatrixAt(lower.count++, pose)
      const photo = p.id === 2 || p.id === 3
      const wobble = sin(time * 1.86 + p.phase)
      turn
        .makeRotationY((photo ? 0.086 : 0.295) * sin(time * 0.94 + p.phase))
        .setPosition(0, 0.858 + 0.008 * wobble, 0)
      pose.multiply(turn).multiply(turn.makeRotationX((photo ? -0.076 : 0.013) + 0.029 * wobble))
      upper.setMatrixAt(upper.count++, pose)
    }
    for (const m of list) {
      m.visible = m.count > 0
      if (m.visible) m.instanceMatrix.needsUpdate = true
    }
  }
  function dispose() {
    for (const m of list) {
      scene.remove(m)
      m.geometry.dispose()
      m.dispose()
    }
    material.dispose()
  }
  return { update, dispose }
}
