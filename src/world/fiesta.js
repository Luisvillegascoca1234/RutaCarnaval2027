import * as T from 'three'
import { nodes, clear, sample, nearest, profileAt, underBridge } from './path'
import { stops } from '../route'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

function sign(title, subtitle, color) {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 192
  const ctx = c.getContext('2d')
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1024, 192)
  ctx.strokeStyle = '#ffd07a'
  ctx.lineWidth = 6
  ctx.strokeRect(7, 7, 1010, 178)
  for (let x of [58, 966])
    for (let y of [43, 96, 149]) {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(Math.PI / 4)
      ctx.fillStyle = y === 96 ? '#ffcc51' : '#feefcc'
      ctx.fillRect(-16, -16, 32, 32)
      ctx.fillStyle = color
      ctx.fillRect(-8, -8, 16, 16)
      ctx.restore()
    }
  ctx.textAlign = 'center'
  ctx.fillStyle = '#ffda76'
  ctx.font = 'bold 34px Arial'
  ctx.fillText(subtitle, 512, 62, 820)
  ctx.font = 'bold 78px Georgia'
  ctx.fillStyle = '#fff4dd'
  ctx.fillText(title, 512, 146, 838)
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return new T.MeshBasicMaterial({ map: t })
}
export function createFiesta(scene, city) {
  const items = [],
    obstacles = [],
    signMats = []
  const mat = new T.MeshLambertMaterial({ vertexColors: true })
  function assembly(x, z, yaw, fn) {
    const group = new T.Group()
    const parts = []
    function push(geom, X, Y, Z, tint) {
      geom.translate(X, Y, Z)
      const color = new T.Color(tint)
      const a = new Float32Array(geom.attributes.position.count * 3)
      for (let i = 0; i < a.length; i += 3) color.toArray(a, i)
      geom.setAttribute('color', new T.BufferAttribute(a, 3))
      parts.push(geom)
    }
    function box(X, Y, Z, w, h, d, tint) {
      push(new T.BoxGeometry(w, h, d), X, Y, Z, tint)
    }
    function label(s, X, Y, Z, width, angle = 0) {
      const obj = new T.Mesh(new T.PlaneGeometry(width, (width * 192) / 1024), s)
      obj.position.set(X, Y, Z)
      obj.rotation.y = angle
      obj.frustumCulled = false
      group.add(obj)
    }
    fn(box, label, push)
    const obj = new T.Mesh(mergeGeometries(parts), mat)
    obj.castShadow = true
    obj.receiveShadow = true
    obj.frustumCulled = false
    for (const g of parts) g.dispose()
    group.add(obj)
    group.position.set(x, 0, z)
    group.rotation.y = yaw
    scene.add(group)
    return group
  }
  const red = 0xa51d28,
    gold = 0xffca46,
    metal = 0x444455
  for (const [m, title] of [[16, 'CARNAVAL DE ORURO']]) {
    const { x, z, yaw } = sample(m)
    for (const side of [-1, 1]) {
      obstacles.push({
        x: x + 4.68 * side * Math.cos(yaw),
        z: z - 4.68 * side * Math.sin(yaw),
        r: 0.25,
      })
    }
    items.push({
      x,
      z,
      group: null,
      build() {
        const banner = sign(title, '✦    B O L I V I A     •     2 0 2 6    ✦', '#891521')
        signMats.push(banner)
        return assembly(x, z, yaw, (box, label) => {
          for (const side of [-1, 1]) {
            box(4.68 * side, 3.15, 0, 0.23, 6.3, 0.33, red)
            box(4.68 * side, 0.46, 0, 0.39, 0.92, 0.45, gold)
            for (let h = 1; h <= 6; h += 0.52) box(4.68 * side, h, 0, 0.27, 0.12, 0.38, gold)
            label(banner, 0, 5.52, 0.19 * side, 9.65, side === 1 ? 0 : Math.PI)
          }
          box(0, 5.52, 0, 9.64, 1.8, 0.34, red)
          for (let j = -23; j <= 23; j++) {
            box(j * 0.2, 4.57, 0, 0.075, 0.15, 0.15, gold)
            box(j * 0.2, 6.45, 0, 0.09, 0.08, 0.1, 0xffeed4)
          }
        })
      },
    })
  }
  for (const node of nodes.slice(1, 11)) {
    const n = node.i
    const { x, z, yaw } = sample(node.meter + 0.75)
    const side = n % 2 ? 1 : -1
    if (underBridge(node.meter)) continue
    const at = Math.min(6.6, profileAt(node.meter + 0.75).left)
    const xx = x + side * at * Math.cos(yaw),
      zz = z - side * at * Math.sin(yaw)
    if (nearest(xx, zz).dist < at - 0.4) continue
    const title = stops[n].name.toUpperCase()
    const subtitle = 'ORURO  ·  PARADA ' + (n + 1)
    items.push({
      x: xx,
      z: zz,
      group: null,
      build() {
        const plaque = sign(title, subtitle, '#133d53')
        signMats.push(plaque)
        return assembly(xx, zz, yaw, (box, label) => {
          box(0, 1.97, 0, 0.085, 3.94, 0.085, metal)
          box(0, 3.54, 0, 2.65, 0.52, 0.12, metal)
          label(plaque, 0, 3.54, -0.072, 2.64, Math.PI)
          label(plaque, 0, 3.54, 0.072, 2.64)
        })
      },
    })
  }
  const menus = ['API Y PASTELES', 'SALTEÑAS', 'HELADOS', 'TOJORÍ']
  const menuColors = ['#983129', '#85422f', '#155b78', '#5b3465']
  const kiosks = []
  function kioskMat(kind) {
    if (!kiosks[kind]) {
      kiosks[kind] = sign(menus[kind], '✦  ORURO  ✦', menuColors[kind])
      signMats.push(kiosks[kind])
    }
    return kiosks[kind]
  }
  // Set the carts back on cross streets, leaving a passage along both sides.
  let cart = 0
  for (let m = 24; m < nodes[11].meter; m += 6) {
    if ((m > 2090 && m < 2410) || underBridge(m)) continue
    const { x, z, yaw } = sample(m)
    const side = cart % 2 === 0 ? 1 : -1
    const X = x + side * 11.75 * Math.cos(yaw),
      Z = z - side * 11.75 * Math.sin(yaw)
    if (
      city.blocked(X, Z) ||
      clear(x + 6 * side * Math.cos(yaw), z - 6 * side * Math.sin(yaw)) ||
      nearest(X, Z).dist < 10
    )
      continue
    if (
      [
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ].some(([a, b]) => city.blocked(X + 1.55 * a, Z + 1.55 * b))
    )
      continue
    const kind = cart % 4
    const tint = [0xb92832, 0x2c8b6c, 0x356bbd, 0xbf5332][kind]
    const angle = yaw - (side * Math.PI) / 2
    items.push({
      x: X,
      z: Z,
      group: null,
      build() {
        return assembly(X, Z, angle, (box, label, push) => {
          box(0, 0.62, 0, 2.38, 0.86, 1.28, tint)
          box(0, 1.1, 0, 2.5, 0.095, 1.35, 0xf9cd7e)
          for (const k of [-1, 1]) {
            box(k * 1.08, 1.54, -0.44, 0.065, 1.9, 0.065, metal)
            for (const a of [-1, 1])
              push(
                new T.CylinderGeometry(0.28, 0.28, 0.09, 12).rotateX(Math.PI / 2),
                k * 0.92,
                0.3,
                a * 0.65,
                metal,
              )
          }
          for (let i = 0; i < 9; i++) {
            box((i - 4) * 0.305, 2.52, 0, 0.305, 0.11, 1.97, i % 2 ? tint : 0xffedbd)
            box((i - 4) * 0.305, 2.37, 0.96, 0.305, 0.25, 0.08, i % 2 ? tint : 0xffedbd)
          }
          for (let j = 0; j < 6; j++) {
            push(
              new T.CylinderGeometry(0.12, 0.11, 0.24, 10),
              j * 0.27 - 0.22,
              1.27,
              0.18,
              j % 2 ? 0xc1a183 : 0xe0ab4a,
            )
            push(new T.CylinderGeometry(0.116, 0.116, 0.04, 10), j * 0.27 - 0.22, 1.4, 0.18, 0xecdccd)
          }
          push(new T.CylinderGeometry(0.3, 0.28, 0.46, 12), -0.78, 1.37, 0, 0xcdcacc)
          label(kioskMat(kind), 0, 0.67, 0.65, 2.3)
        })
      },
    })
    obstacles.push({ x: X, z: Z, r: 1.16, menu: menus[kind] })
    m += 36
    cart++
  }
  return {
    obstacles,
    update(x, z) {
      for (const item of items) {
        const d2 = (item.x - x) ** 2 + (item.z - z) ** 2
        if (!item.group && d2 < 220 ** 2) {
          item.group = item.build()
          item.build = null
        }
        if (item.group) item.group.visible = d2 < 146 ** 2
      }
    },
    dispose() {
      for (const item of items) {
        if (!item.group) continue
        scene.remove(item.group)
        item.group.traverse((c) => c.geometry?.dispose())
      }
      for (const s of signMats) {
        s.map?.dispose()
        s.dispose()
      }
      mat.dispose()
    },
  }
}
