// Small dwellings on the skirts of the western hills. One tiny atlas for
// windows, exposed brick, rendered masonry and corrugated sheets. Each house
// has its own stepped foundation, roof pitches and overhanging eaves.
import * as T from 'three'
import { random } from './path'
import { altitude, nivelarCota } from './grade'

function walls() {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d'),
    r = random(1701)
  const rect = (x, y, w, h, color) => {
    g.fillStyle = color
    g.fillRect(x, y, w, h)
  }
  for (let i = 0; i < 16; i++) {
    g.save()
    g.translate((i % 4) * 128, Math.floor(i / 4) * 128)
    g.beginPath()
    g.rect(0, 0, 128, 128)
    g.clip()
    rect(0, 0, 128, 128, '#fcf9ef')
    if (i === 15) {
      for (let k = 0; k < 128; k += 5) {
        rect(k, 0, 3, 128, '#aca9a3')
        rect(k + 1, 0, 1, 128, '#747677')
      }
      for (let j = 20; j < 128; j += 32) rect(0, j, 128, 2, '#59504d')
    } else if (i === 14) {
      for (let j = 0; j < 19; j++)
        for (let k = 0; k < 11; k++)
          rect(13 * k - 6 * (j % 2), 7 * j, 12, 6, r() < 0.56 ? '#877869' : '#968876')
    } else {
      if (i < 6 || i === 13) {
        rect(0, 0, 128, 128, '#dfcfb9')
        for (let j = 0; j < 29; j++)
          for (let k = 0; k < 17; k++)
            rect(8 * k - 4 * (j % 2), 4.5 * j, 7.5, 4, r() < 0.56 ? '#f5ece8' : '#d3c3ba')
      }
      if (i < 12) {
        const n = (i % 3) + 2,
          dx = 120 / n
        for (let j = 0; j < n; j++) {
          const a = 7 + j * dx,
            w = dx * 0.68
          const door = j === 0 && i % 2 === 1
          rect(a - 2, 19, w + 4, door ? 120 : 68, '#c0b2a2')
          rect(a, 23, w, door ? 114 : 59, '#352f2c')
          rect(a + 1, 27, w * 0.44, door ? 98 : 50, r() < 0.5 ? '#625f5f' : '#ad9990')
          rect(a + w * 0.55, 26, w * 0.4, door ? 100 : 50, '#63727a')
          rect(a, 39, w, 3, '#473c36')
          if (!door) rect(a - 3, 82, w + 6, 5, '#fff4da')
        }
        rect(0, 1, 128, 9, '#6b5e4f')
        rect(0, 116, 128, 8, '#c0b4a5')
        if (i < 6) for (const x of [0, 63, 125]) rect(x, 0, 4, 128, '#ede8df')
      }
    }
    for (let j = 0; j < 160; j++) rect(r() * 128, r() * 128, r() * 5, r() * 8, '#3c332411')
    g.restore()
  }
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  return t
}

export function neighbourhoods() {
  const p = [],
    uv = [],
    colors = [],
    indices = []
  const r = random(12603)
  const col = new T.Color()
  const pick = (a) => a[Math.floor(r() * a.length)]
  const brick = [0xd2835e, 0xce7359, 0xce9079, 0xc6937b, 0xde9271, 0xc77a55]
  const stucco = [0xe2c4a2, 0xd6ae77, 0xe4d3bc, 0xe8dad0, 0xf5ddad, 0x7ba69d, 0xe4ac91, 0xeee6da]
  const zinc = [0x9c8b80, 0xc8b49e, 0xb29c89, 0x966858, 0xbba99a, 0xb67a66, 0xd4c4bc]
  function side(a, b, c, d, id, color, shade) {
    const i = p.length / 3
    p.push(...a, ...b, ...c, ...d)
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
    const x = (id % 4) * 0.25 + 0.004,
      y = 1 - Math.floor(id / 4) * 0.25 - 0.004
    uv.push(x, y - 0.242, x + 0.242, y - 0.242, x + 0.242, y, x, y)
    col.set(color).multiplyScalar(shade)
    for (let k = 0; k < 4; k++) {
      const s = k < 2 ? 0.81 : 1
      colors.push(col.r * s, col.g * s, col.b * s)
    }
  }
  function house(x, z, y, d, w, h, angle, floors) {
    const a = Math.cos(angle),
      b = Math.sin(angle),
      desde = p.length
    const pt = (u, v, t) => [x + a * u - b * v, y + t, z + b * u + a * v]
    const paint = r() < 0.485
    const color = paint ? pick(stucco) : pick(brick)
    const width = w / 2,
      depth = d / 2
    const sill = h / floors
    const corners = [
      [-depth, -width],
      [depth, -width],
      [depth, width],
      [-depth, width],
    ]
    const shade = 0.88 + r() * 0.26
    const flat = r() < 0.39
    const ridge = flat ? 0.19 : 0.64 + r() * 0.93
    for (let i = 0; i < 4; i++) {
      const [u, v] = corners[i],
        [U, V] = corners[(i + 1) % 4]
      const tone = i === 1 ? shade : i === 0 ? 0.9 : 0.72
      side(pt(u, v, -10), pt(U, V, -10), pt(U, V, 0), pt(u, v, 0), 14, 0xc2a98f, tone)
      for (let f = 0; f < floors; f++) {
        const j = paint ? 6 : 0
        const tile =
          i === 1 || r() < 0.36 ? j + Math.floor(r() * 3) * 2 + (f === 0 ? 1 : 0) : paint ? 12 : 13
        side(
          pt(u, v, sill * f),
          pt(U, V, sill * f),
          pt(U, V, sill * f + sill),
          pt(u, v, sill * f + sill),
          tile,
          color,
          tone,
        )
      }
      if (i % 2 === 0) {
        const apex = pt(0, v, h + ridge)
        side(pt(u, v, h), pt(U, V, h), apex, apex, paint ? 12 : 13, color, tone)
      }
    }
    const roof = pick(zinc)
    for (const dir of [-1, 1]) {
      const u = dir * (depth + 0.25),
        v = width + 0.26
      side(pt(u, -v, h), pt(u, v, h), pt(0, v, h + ridge), pt(0, -v, h + ridge), 15, roof, 1.15)
      side(pt(u, -v, h - 0.19), pt(u, v, h - 0.19), pt(u, v, h), pt(u, -v, h), 12, 0x726252, 0.7)
    }
    nivelarCota(altitude(x, z), p, desde)
  }
  return {
    house,
    mesh() {
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
      g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
      g.setIndex(indices)
      g.computeVertexNormals()
      const mat = new T.MeshLambertMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        map: walls(),
        fog: false,
      })
      return new T.Mesh(g, mat)
    },
  }
}
