// Subida de Calle Baptista frente a las gradas de Junín (al este de El Tobogán).
// El empedrado sigue directamente altitude(x, z) (laderaTobogan en grade.js) sin
// doble conteo de desnivel, con acera escalonada caminable y paso abierto hacia arriba.
import * as T from 'three'
import { random } from './path.js'
import * as M from './oeste/materia'

const MATERIA = M.tabla(
  [M.CAL, [0xf3ede0, 0xe6e1d9, 0xe6decf]],
  [M.HORMIGON, [0x857467, 0xa08b76, 0x8a7c6d, 0xb0a090, 0xbba795, 0xdcc9af]],
  [M.ROCA, [0x9e8372, 0x99775b, 0x756453, 0xb09a82, 0xc1ac8e]],
  [M.TIERRA, [0x8c7b67]],
  [M.CHAPA, [0x9e392e, 0x383635, 0x5c5951]],
)

const { sin, cos, min, max, floor, PI } = Math
const az = Math.atan2(8.24, 7.78)
const A = cos(az)
const B = sin(az)
const bend = (t) => (t < 5.4 ? -0.978 + 0.15 * t + 0.113 * t * t : 3.127 + (t - 5.4) * 1.054)
const width = (t) => 7.7 + 6.9 * Math.exp(-max(0, t) * 0.171)
const clamp = (v, lo, hi) => max(lo, min(hi, v))
const smooth = (a, b, x) => {
  const f = clamp((x - a) / (b - a), 0, 1)
  return f * f * (3 - 2 * f)
}
// Ligero bombeo sobre altitude(x, z) que se funde a 0 en ambos extremos (t=0 y t=32)
// para evitar doble conteo con tobHill y saltos al continuar por Baptista.
const crown = (t) => 0.048 * smooth(0, 1.2, t) * smooth(32, 30.8, t)
const sidewalkRise = (t) => 0.21 * smooth(2.2, 3.2, t) * smooth(25.4, 24.4, t)

const local = (x, z) => {
  const a = x + 1410.72
  const b = z - 932.29
  return [a * A - b * B, -a * B - b * A]
}

export function juninFloor(x, z) {
  if (x > -1385 || x < -1445 || z < 881 || z > 947) return 0
  const [u, t] = local(x, z)
  if (t < 0 || t > 32) return 0
  const b = bend(t)
  // Calzada empedrada principal
  if (u >= b - width(t) && u <= b) return crown(t)
  // Acera escalonada interior (lado este, k en [-1.32, 0]): caminable y sin paso subterráneo
  if (t >= 2.2 && t <= 25.4 && u > b && u <= b + 1.32) return crown(t) + sidewalkRise(t)
  return 0
}

export function boundary(x, z) {
  if (x > -1385 || x < -1445 || z < 881 || z > 947) return false
  const [u, t] = local(x, z)
  if (t < 1.2 || t > 30.5) return false
  const k = bend(t) - u
  // Sin muro invisible en t >= 28: paso totalmente abierto hacia Calle Baptista superior.
  // Sólo se bloquean los estrechos pretiles laterales (exterior de la acera este y borde oeste).
  if (t >= 2.4 && t <= 25.2 && k >= -1.86 && k < -1.32) return true
  if (t >= 1.5 && t <= 29.5 && k >= width(t) - 0.24 && k <= width(t) + 0.56) return true
  return false
}

function blocks() {
  const canvas = document.createElement('canvas')
  const g = canvas.getContext('2d')
  canvas.width = 512
  canvas.height = 592
  const r = random(551)
  g.fillStyle = '#6c635a'
  g.fillRect(0, 0, 512, 592)
  const stone = ['#b5aca3', '#c4baad', '#bbafa4', '#aca299', '#bfb5ab', '#c1b5a5']
  for (let j = -1; j <= 16; j++)
    for (let i = -1; i <= 12; i++) {
      const x = (i + (j % 2) * 0.5) * 42.667
      const y = j * 37
      g.beginPath()
      for (let k = 0; k < 6; k++)
        g.lineTo(x + 23.86 * sin((k * PI) / 3), y + 23.86 * cos((k * PI) / 3))
      g.closePath()
      g.fillStyle = stone[floor(r() * stone.length)]
      g.fill()
      g.strokeStyle = '#86796d'
      g.lineWidth = 1.8
      g.stroke()
      g.beginPath()
      g.moveTo(x - 18, y - 11)
      g.lineTo(x, y - 21)
      g.lineTo(x + 19, y - 11)
      g.strokeStyle = '#efe4cbbb'
      g.lineWidth = 1.28
      g.stroke()
    }
  for (let j = 0; j < 48000; j++) {
    g.fillStyle = j % 3 ? '#56452f1f' : '#f7f3e423'
    g.fillRect(r() * 512, r() * 592, r() * 2.5, 1.6)
  }
  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

function localWorkshop() {
  const vertices = []
  const indices = []
  const colors = []
  const rgb = new T.Color()
  const mat = new T.Matrix4()
  const rot = new T.Quaternion()
  const up = new T.Vector3(0, 1, 0)
  const p = new T.Vector3()
  const s = new T.Vector3()
  const dir = new T.Vector3()
  const euler = new T.Euler()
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
    if (h < 1e-4) return
    rot.setFromUnitVectors(up, dir.normalize())
    add(c, (a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5, r, h, r)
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
    return M.materializar(mesh, MATERIA, { pie: 0 })
  }
  return { box, beam, quad, finish }
}

// Devuelve un T.Group que sigue directamente altitude(x, z) (sin levelObject).
export function juninSlope() {
  const holder = new T.Group()
  holder.name = 'Calle Baptista · subida empedrada'
  const g = localWorkshop()
  const { box, beam, quad } = g
  const r = random(2201)
  const pos = []
  const colors = []
  const uv = []
  const indices = []
  const c = new T.Color()
  const white = 0xf3ede0
  const stone = [0x9e8372, 0x99775b, 0x756453, 0xb09a82, 0xc1ac8e]

  const edge = (t, side, dy = 0) => [bend(t) - width(t) * side, crown(t) + dy, -t]

  for (let i = 0; i <= 96; i++) {
    const t = i / 3
    for (let j = 0; j <= 12; j++) {
      const k = pos.length / 3
      const u = j / 12
      const p = edge(t, u)
      pos.push(...p)
      uv.push((p[0] - 0.381 * t) / 3.54, (t + 0.381 * p[0]) / 4.09)
      c.set(0xffffff).multiplyScalar(j === 0 || j === 12 ? 0.65 : 0.84 + 0.15 * r())
      colors.push(c.r, c.g, c.b)
      if (i && j) indices.push(k, k - 1, k - 14, k, k - 14, k - 13)
    }
    if (!i) continue
    const b = (i - 1) / 3

    // Pretil bajo oeste (s=1) y cordón este (s=0) siguiendo altitude(x, z)
    for (const s of [0, 1]) {
      const taper = s === 1 ? smooth(0.8, 2.2, t) * smooth(30.5, 29.0, t) : smooth(0, 1.0, t) * smooth(32, 31, t)
      const h = (s === 1 ? 0.72 : 0.12) * taper
      if (h > 0.02) {
        const hb = (s === 1 ? 0.72 : 0.12) * (s === 1 ? smooth(0.8, 2.2, b) * smooth(30.5, 29.0, b) : smooth(0, 1.0, b) * smooth(32, 31, b))
        beam(s ? white : 0x857467, edge(t, s, h), edge(b, s, hb), s ? 0.2 : 0.12)
        quad(
          s ? 0xe6e1d9 : 0xa08b76,
          edge(t, s, h),
          edge(b, s, hb),
          [edge(b, s)[0], -0.4, -b],
          [edge(t, s)[0], -0.4, -t],
        )
      }
      beam(0x8a7c6d, edge(t, s ? 0.979 : 0.019, 0.024), edge(b, s ? 0.979 : 0.019, 0.024), 0.055)
    }

    // Acera escalonada interior (lado este), ahora integrada en juninFloor(x, z)
    if (t >= 2.2 && t <= 25.4) {
      const h = crown(t) + sidewalkRise(t)
      const a = bend(t) + 0.65
      box(i % 3 ? 0xb0a090 : 0xbba795, a, (h - 0.35) * 0.5, -t, 1.32, h + 0.35, 0.36)
      box(0xdcc9af, a, h, -t + 0.14, 1.34, 0.028, 0.075)
      // Murete exterior de la acera (bloqueado en boundary)
      const wallH = h + 0.34
      box(0xe6decf, a + 0.76, (wallH - 0.35) * 0.5, -t, 0.36, wallH + 0.35, 0.39)
    }

    // Talud rocoso acotado al oeste (<= 2.6 m) para no invadir el corredor de El Tobogán
    if (t > 6.6 && t < 29.5) {
      const left = bend(t) - width(t)
      const d = min(2.6, (t - 6.0) * 0.45)
      const y = crown(t)
      quad(
        0x8c7b67,
        edge(t, 1, 0.02),
        edge(b, 1, 0.02),
        [edge(b, 1)[0] - d, crown(b) + d * 0.18, -b],
        [left - d, y + d * 0.18, -t],
      )
      for (let k = 0; k < 2; k++) {
        const a = 0.65 + r() * (d - 0.5)
        const h = 0.07 + r() * 0.15
        box(
          stone[floor(r() * stone.length)],
          left - a,
          y + 0.16 * a + h * 0.2,
          -t,
          h * 2,
          h * 1.4,
          h * 2,
          0.1,
          r(),
          0.2 * r(),
        )
      }
    }
  }

  // Postes de alumbrado carmesí a lo largo de la subida de Baptista (anclados a altitude)
  for (const [x, z] of [
    [-10.71, -1.912],
    [1.8, -14.05],
    [11.277, -19.47],
  ]) {
    box(0x9e392e, x, 5.15, z, 0.097, 10.35, 0.087)
    beam(0x383635, [x, 10.28, z], [x + 0.736, 10.48, z + 0.471], 0.069)
    box(0x5c5951, x + 0.723, 10.49, z + 0.491, 0.509, 0.211, 0.31)
  }

  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const roadTex = blocks()
  const road = new T.Mesh(
    geo,
    new T.MeshLambertMaterial({ map: roadTex, side: T.DoubleSide, vertexColors: true }),
  )
  road.receiveShadow = true
  road.position.set(-1410.72, 0, 932.29)
  road.rotation.y = az

  const curbs = g.finish()
  curbs.position.set(-1410.72, 0, 932.29)
  curbs.rotation.y = az

  holder.add(road, curbs)
  holder.userData.roadTex = roadTex
  return holder
}
