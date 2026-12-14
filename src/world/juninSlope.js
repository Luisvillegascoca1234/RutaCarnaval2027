// Lateral subida frente a las gradas de Junín. Las distancias que se ven
// desde el atrio son aproximadas. El empedrado y el piso comparten la curva.
import * as T from 'three'
import { random } from './path'

const { sin, cos, abs, min, max, floor, PI } = Math
const az = Math.atan2(8.24, 7.78),
  A = cos(az),
  B = sin(az)
const bend = (t) => (t < 5.4 ? -0.978 + 0.15 * t + 0.113 * t * t : 3.127 + (t - 5.4) * 1.054)
const width = (t) => 7.7 + 6.9 * Math.exp(-Math.max(0, t) * 0.171)
const rise = (t) => max(0, 0.034 + 0.263 * t + 0.064 * Math.sin(t * 0.385))
const local = (x, z) => {
  const a = x + 1410.72,
    b = z - 932.29
  return [a * A - b * B, -a * B - b * A]
}
export function juninFloor(x, z) {
  if (x > -1385 || x < -1445 || z < 881 || z > 947) return 0
  const [u, t] = local(x, z)
  return t >= 0 && t < 32 && u >= bend(t) - width(t) && u <= bend(t) ? rise(t) : 0
}
export function boundary(x, z) {
  if (x > -1385 || x < -1445 || z < 881 || z > 947) return false
  const [u, t] = local(x, z)
  if (t < 0.14 || t > 35) return false
  const k = bend(t) - u
  return k >= -0.43 && k <= width(t) + 0.61 && ((k > 0.0 && t >= 28) || k < 0.36 || k > width(t) - 0.34)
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
      const x = (i + (j % 2) * 0.5) * 42.667,
        y = j * 37
      g.beginPath()
      for (let k = 0; k < 6; k++)
        g.lineTo(x + 23.86 * Math.sin((k * PI) / 3), y + 23.86 * Math.cos((k * PI) / 3))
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
export function juninSlope(g) {
  const { box, beam, quad } = g
  const r = random(2201)
  const pos = [],
    colors = [],
    uv = [],
    indices = []
  const c = new T.Color(),
    white = 0xf3ede0,
    iron = 0x383532
  const stone = [0x9e8372, 0x99775b, 0x756453, 0xb09a82, 0xc1ac8e]
  const edge = (t, side, dy = 0) => [bend(t) - width(t) * side, rise(t) + dy, -t]
  for (let i = 0; i <= 96; i++) {
    const t = i / 3
    for (let j = 0; j <= 12; j++) {
      const k = pos.length / 3,
        u = j / 12
      const p = edge(t, u)
      pos.push(...p)
      uv.push((p[0] - 0.381 * t) / 3.54, (t + 0.381 * p[0]) / 4.09)
      c.set(0xffffff).multiplyScalar(j === 0 || j === 12 ? 0.626 : 0.83 + 0.167 * r())
      colors.push(c.r, c.g, c.b)
      if (i && j) indices.push(k, k - 1, k - 14, k, k - 14, k - 13)
    }
    if (!i) continue
    const b = (i - 1) / 3
    for (const s of [0, 1]) {
      const h = s === 1 ? 0.882 : 0.147
      beam(s ? white : 0x857467, edge(t, s, h), edge(b, s, h), s ? 0.219 : 0.135)
      quad(
        s ? 0xe6e1d9 : 0xa08b76,
        edge(t, s, h),
        edge(b, s, h),
        [edge(b, s)[0], 0, -b],
        [edge(t, s)[0], 0, -t],
      )
      beam(0x8a7c6d, edge(t, s ? 0.979 : 0.019, 0.027), edge(b, s ? 0.979 : 0.019, 0.027), 0.059)
    }
    if (t > 2.55 && t < 25) {
      // Narrow stepped path hugging the inside of the bend.
      const h = rise(t) + 0.227,
        a = bend(t) + 0.612
      box(i % 3 ? 0xb0a090 : 0xbba795, a, h * 0.5, -t, 1.377, h, 0.386)
      box(0xdcc9af, a, h, -t + 0.147, 1.408, 0.027, 0.071)
      box(0xe6decf, a + 0.658, (h + 0.281) / 2, -t, 0.368, h + 0.281, 0.424)
    }
    // Coloured masonry, sparse vegetation and the little white cross above the wall.
    const left = bend(t) - width(t)
    if (t > 6.6) {
      const y = rise(t)
      const d = min(10, (t - 5) * 0.92)
      quad(
        0x867460,
        edge(t, 1),
        edge(b, 1),
        [edge(b, 1)[0] - d, rise(b) + d * 0.41, -b],
        [left - d, y + d * 0.41, -t],
      )
      for (let k = 0; k < 5; k++) {
        const a = 1.311 + r() * d,
          h = 0.076 + r() * 0.186
        box(
          stone[floor(r() * stone.length)],
          left - a,
          y + 0.379 * a + h * 0.214,
          -t,
          h * 2,
          h * 1.61,
          h * 2,
          0.13,
          r(),
          0.29 * r(),
        )
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const road = new T.Mesh(
    geo,
    new T.MeshLambertMaterial({ map: blocks(), side: T.DoubleSide, vertexColors: true }),
  )
  road.receiveShadow = true
  road.position.set(-1410.72, 0, 932.29)
  road.rotation.y = az
  const x = -5.87
  box(0xa69280, x, 2.887, -14.17, 2.516, 5.774, 2.8)
  box(white, x, 5.946, -14.17, 2.311, 0.421, 2.165)
  box(white, x, 9.047, -14.17, 0.337, 6.194, 0.393)
  box(white, x, 10.418, -14.17, 3.607, 0.318, 0.381)
  for (let i = 3; i < 11; i++) {
    const a = -16.22 + i * 2.631,
      b = -17 - i * 0.483
    const y = 2.2 + i * 0.314
    box(stone[i % 5], a, y / 2, b, 2.79, y, 3.16)
    box(0x9d7560, a, y + 0.104, b, 2.831, 0.243, 3.23)
    for (let k = 0; k < 3; k++)
      box(0x5b7541, a + r(), y + 0.343, b + 1, 0.332, 0.551, 0.32, 0.1, r(), r())
  }
  for (let j = 1; j < 5; j++) {
    const a = -14 + j * 6.335
    const cols = [0xc79e6f, 0xb66c46, 0xbd8361, 0xcd9b78, 0x976856]
    const y = -1.31 + j * 0.941 + 1.56 * sin(2.141 * j)
    box(cols[j], a, y * 0.5 + 3.871, -25.3, 6.416, y + 7.742, 6.74)
    box(0x756753, a, y + 7.789, -25.302, 6.47, 0.221, 6.94, 0.08)
    for (let k = 1; k < 2; k++) {
      const b = y + 2.807 + 3.077 * k
      box(0xad9280, a, b - 1.68, -21.907, 6.34, 0.151, 0.211)
      for (const s of [-1, 1]) {
        box(0x403838, a + s * 1.533, b, -21.854, 1.939, 1.348, 0.19)
        for (let m = -1; m <= 1; m++)
          box(0x777376, a + s * 1.533 + 0.619 * m, b, -21.753, 0.545, 1.176, 0.07)
        box(0xe2c4a1, a + s * 1.533, b - 0.698, -21.779, 2.08, 0.126, 0.288)
      }
    }
  }
  for (const p of [
    [-10.71, -0.03, -1.912],
    [-2.59, 4.108, -14.05],
    [11.277, 6.612, -19.47],
  ]) {
    const [x, y, z] = p
    box(0x9e392e, x, y + 5.217, z, 0.097, 10.455, 0.087)
    beam(0x383635, [x, y + 10.386, z], [x + 0.736, y + 10.584, z + 0.471], 0.069)
    box(0x5c5951, x + 0.723, y + 10.593, z + 0.491, 0.509, 0.211, 0.31)
  }
  return road
}
