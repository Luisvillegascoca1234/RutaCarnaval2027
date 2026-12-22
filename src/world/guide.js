import { altitude, divideGrade } from './grade'
import * as T from 'three'
import { nodes, segments, project } from './path'
import { stops } from '../route'
import city from './trazaCentro'
import { LUGARES } from './lugares'

const { hypot, abs, PI } = Math
// A single ribbon follows the surveyed polyline. Its UVs measure distance
// along the street so arrows slide around the bends with no per-frame mesh edits.
function createRibbon() {
  const img = document.createElement('canvas')
  img.width = 128
  img.height = 512
  const ctx = img.getContext('2d')
  ctx.fillStyle = '#57250b99'
  ctx.fillRect(10, 0, 108, 512)
  ctx.fillStyle = '#ffba28'
  ctx.fillRect(19, 0, 90, 512)
  ctx.fillStyle = '#ffd568'
  ctx.fillRect(29, 0, 70, 512)
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(13, 234)
  ctx.lineTo(64, 297)
  ctx.lineTo(115, 234)
  for (const [color, width] of [
    ['#974309', 34],
    ['#fffaf1', 24],
  ]) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke()
  }
  const texture = new T.CanvasTexture(img)
  texture.colorSpace = T.SRGBColorSpace
  texture.wrapT = T.RepeatWrapping
  texture.anisotropy = 4
  const positions = [],
    uv = [],
    indices = []
  for (const s of segments) {
    const n = positions.length / 3
    for (const t of [0, s.d]) {
      for (const side of [-1, 1]) {
        positions.push(
          s.x + t * s.dx + side * s.dz * 0.41,
          0.131,
          s.z + t * s.dz - side * s.dx * 0.41,
        )
        uv.push((1 + side) * 0.5, (s.start + t) / 4.25)
      }
    }
    indices.push(n, n + 1, n + 2, n + 2, n + 1, n + 3)
  }
  divideGrade(positions, indices, uv)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(indices)
  const mesh = new T.Mesh(
    g,
    new T.MeshBasicMaterial({
      map: texture,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      forceSinglePass: true,
    }),
  )
  mesh.frustumCulled = false
  return mesh
}

function createTrail() {
  const mat = new T.MeshBasicMaterial({
    color: 0x64fff2,
    transparent: true,
    opacity: 0.94,
    depthWrite: false,
  })
  const dots = new T.InstancedMesh(new T.CircleGeometry(0.14, 12).rotateX(-PI / 2), mat, 460)
  const goal = new T.Mesh(new T.RingGeometry(0.46, 0.61, 32).rotateX(-PI / 2), mat)
  const temp = new T.Matrix4()
  dots.frustumCulled = goal.frustumCulled = false
  dots.renderOrder = goal.renderOrder = 3
  return {
    dots,
    goal,
    update(time, x, z, distance, path, floor, nivel) {
      dots.visible = goal.visible = path.length > 0
      if (!path.length) return
      const end = path.at(-1)
      const scale = Math.max(1, distance / 40)
      goal.position.set(end.x, 0.18 + (end.altura ?? floor(end.x, end.z)), end.z)
      goal.scale.setScalar(scale * (1.1 + 0.15 * Math.sin(time * 6)))
      let count = 0,
        gap = 0
      for (const p of path) {
        const dx = p.x - x,
          dz = p.z - z
        const d = hypot(dx, dz)
        for (; gap < d && count < 460; gap += 0.66 * scale) {
          const a = x + (dx * gap) / d,
            b = z + (dz * gap) / d
          const h=p.altura==null?floor(a,b):nivel+(p.altura-nivel)*gap/d
          temp.makeScale(scale, 1, scale).setPosition(a, 0.19 + h, b)
          dots.setMatrixAt(count++, temp)
        }
        nivel=p.altura??0
        gap -= d
        x = p.x
        z = p.z
      }
      dots.count = count
      dots.instanceMatrix.needsUpdate = true
    },
  }
}

const streets = city.roads.flatMap(([name, , pts]) => {
  if (!name) return []
  const spots = []
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = pts[i - 1]
    const dx = pts[i][0] - a,
      dz = pts[i][1] - b
    const length = hypot(dx, dz)
    if (length < 13) continue
    const n = Math.ceil(length / 52)
    for (let j = 0; j < n; j++) {
      const f = (j + 0.5) / n
      spots.push({ name, x: a + dx * f, z: b + dz * f, dx: dx / length, dz: dz / length })
    }
  }
  return spots
})
const plaza = project([-17.96957, -67.11473])
const temple = project([-17.967477, -67.118897])
const landmarks = nodes.map((n) => ({
  ...n,
  ...(n.i === 8 ? plaza : n.i === 13 ? temple : {}),
  name: n.i === 0 ? 'Inicio de la entrada' : stops[n.i].name,
  height: n.i === 13 ? 14 : n.i === 8 ? 6 : 0.8,
}))

const lugares = LUGARES.map((l) => ({
  x: l.x,
  z: l.z,
  name: l.nombre,
  height: ['iglesias', 'miradores'].includes(l.categoria) ? 12 : 5,
  lugar: l,
}))

export function createGuide(scene, camera, overlay, troupe, fiesta, inspect) {
  const ribbon = createRibbon()
  const trail = createTrail()
  scene.add(ribbon, trail.dots, trail.goal)
  const pins = [...overlay.querySelectorAll('.map-tag')]
  const faces = [...overlay.querySelectorAll('.road-name')]
  const compass = overlay.parentNode.querySelector('.north svg')
  const v = new T.Vector3()
  let w = 0,
    h = 0
  const point = (p, y = 0, step = 0) => {
    v.set(p.x + (step ? p.dx * step : 0), y, p.z + (step ? p.dz * step : 0))
    v.y += altitude(v.x, v.z) - altitude(camera.position.x, camera.position.z)
    v.project(camera)
    return { u: ((1 + v.x) * w) / 2, v: ((1 - v.y) * h) / 2, behind: v.z > 1 || v.z < 0 }
  }
  const tracking = new Map()
  for (const [i, el] of pins.entries()) {
    el.onclick = () => {
      const p = tracking.get(el)
      if (p) inspect({ x: p.x, z: p.z, kind: i, stop: p.i, menu: p.menu, lugar: p.lugar, dancer: i < 3 ? p : null })
    }
  }
  const boxes = []
  function clear(u, v, r, t) {
    if (u < r + 12 || u > w - r - 12 || v < t + Math.min(125, h * 0.14) || v > h - t - 68)
      return false
    return !boxes.some((b) => abs(u - b.u) < r + b.r + 10 && abs(v - b.v) < t + b.t + 8)
  }
  function place(el, choices, r, height, dir) {
    const prev = tracking.get(el)
    const use = (p) => {
      const pos = point(p, p.height ?? height)
      if (pos.behind) return false
      if (pos.u < 3 || pos.u > w - 3 || pos.v > h - 25) return false
      let side = dir || (pos.u < w / 2 ? -1 : 1)
      let u = pos.u + (r + 24) * side
      const v = pos.v - 42
      if (!clear(u, v, r, 17) && w < 760) {
        side *= -1
        u = pos.u + (r + 24) * side
      }
      if (!clear(u, v, r, 17)) return false
      boxes.push({ u, v, r, t: 17 })
      el.style.transform = 'translate3d(' + Math.round(pos.u) + 'px,' + Math.round(pos.v) + 'px,0)'
      el.dataset.side = side > 0 ? 'right' : 'left'
      if (p.name || p.menu) {
        const caption = el.querySelector('span')
        const text = p.name || p.menu
        if (caption.textContent !== text) caption.textContent = text
      }
      tracking.set(el, p)
      return true
    }
    const ok = (prev && choices.includes(prev) && use(prev)) || choices.some(use)
    el.hidden = !ok
    if (!ok) tracking.delete(el)
    return ok
  }
  function update(time, x, z, distance, path, yaw, festival, floor, nivel=0) {
    const visible = distance > 2.8
    ribbon.visible = visible && festival
    const opacity = Math.min(1, Math.max(0, (distance - 2.8) / 10))
    ribbon.material.opacity = 0.9 * opacity
    ribbon.material.map.offset.y = -time * 0.227
    trail.update(time, x, z, distance, path, floor, nivel)
    compass.style.transform = 'rotate(' + (yaw - PI) + 'rad)'
    overlay.hidden = distance < 10
    if (overlay.hidden) return
    w = overlay.clientWidth
    h = overlay.clientHeight
    boxes.length = 0
    boxes.push(
      { u: w * 0.5, v: h * 0.55, r: 46, t: 60 },
      { u: 0, v: h, r: w < 760 ? 175 : 355, t: w < 760 ? 149 : 208 },
      { u: w, v: h, r: w < 760 ? 130 : 235, t: w < 760 ? 140 : 203 },
      { u: w, v: 180, r: w < 760 ? 120 : 98, t: 170 },
      { u: 0, v: 183, r: w < 760 ? 62 : 98, t: 118 },
    )
    if (w < 760) boxes.push({ u: 40, v: h * 0.74, r: 95, t: 76 }, { u: 0, v: 118, r: 146, t: 82 })
    else boxes.push({ u: w, v: 116, r: 180, t: 45 })
    const maxD = Math.max(35, distance * 1.65)
    const near = (p) => abs(x - p.x) < maxD && hypot(x - p.x, z - p.z) < maxD
    const byDist = (a, b) => (a.x - x) ** 2 + (a.z - z) ** 2 - (b.x - x) ** 2 - (b.z - z) ** 2
    const important = (festival ? landmarks : lugares).filter(near).sort(byDist)
    place(pins[3], important, 84, 1, -1)
    const dancers = festival
      ? troupe.visible.slice(0, 120).filter((p) => p.dist < maxD && Math.abs(p.side) === 3)
      : []
    for (let i = 0; i < 3; i++) {
      const side = i === 1 ? 1 : -1
      place(
        pins[i],
        dancers.filter((p) => p.kind === i && p.side * side > 0),
        i === 2 ? 69 : 52,
        1.98,
        -side,
      )
    }
    place(
      pins[4],
      festival ? fiesta.obstacles.filter((p) => p.menu && near(p)).sort(byDist) : [],
      63,
      2.55,
    )
    const seen = new Set()
    if (distance >= 43)
      for (const p of streets.filter(near).sort(byDist)) {
        if (seen.size === faces.length) break
        if (seen.has(p.name)) continue
        const a = point(p, 0.15),
          b = point(p, 0.15, 1)
        if (a.behind || b.behind) continue
        let angle = Math.atan2(b.v - a.v, b.u - a.u)
        if (abs(angle) > PI / 2) angle -= Math.sign(angle) * PI
        const size = 3.4 * p.name.length
        const r = abs(Math.cos(angle)) * size + 10,
          t = abs(Math.sin(angle)) * size + 10
        if (!clear(a.u, a.v, r, t)) continue
        const el = faces[seen.size]
        if (el.textContent !== p.name) el.textContent = p.name
        el.style.transform =
          'translate3d(' + a.u + 'px,' + a.v + 'px,0) translate(-50%,-50%) rotate(' + angle + 'rad)'
        boxes.push({ u: a.u, v: a.v, r, t })
        seen.add(p.name)
      }
    faces.forEach((el, i) => {
      el.hidden = i >= seen.size
    })
  }
  return {
    update,
    dispose() {
      for (const el of pins) el.onclick = null
      trail.dots.dispose()
    },
  }
}
