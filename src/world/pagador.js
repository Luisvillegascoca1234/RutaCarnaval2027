import { marketPaint, crossroads, velascoFront } from './velasco'
import { cornerRoof, pharmacyReturn, iceCart } from './pagadorCorner'
import * as T from 'three'
import { isCoarse, isPhone, lazyCanvasTexture } from './gpuMemory'
import { random } from './path'
import { marketUmbrella } from './bolivar'

// Looking east from Pagador (ltdBCEhQRvYilP1fJTSDvQ, 63°, 106°, 142°).
// The market hall is a single low volume. The interior bays beyond the
// visible corner use the same construction, with estimated subdivisions.
export function marketProfile(w) {
  const special = velascoFront(w)
  if (special) return special
  if (w.m < 1606 || w.m >= 1689 || w.dist > 65) return
  const along = Math.abs(w.u) > 0.8
  let kind, h, color
  if (w.side < 0) {
    kind = 'hall'
    h = w.m > 1676 && w.dist < 15 ? 2.99 : 3.45
    color = 0xcbbca6
  } else if (w.m > 1673 && w.dist < 18) {
    kind = along ? 'bread' : 'shutter'
    h = 4.67
    color = 0xc0b59c
  } else if (w.m > 1673 && w.dist < 30) {
    kind = 'red'
    h = 16.2
    color = 0xc4bbae
  } else if (along && w.m > 1665) {
    kind = 'pharmacy'
    h = 15.9
    color = 0xf1e9e1
  } else if (along && w.m > 1652) {
    kind = 'brick'
    h = 22.07
    color = 0xbe7a5d
  } else return
  return {
    pagador: kind,
    market: true,
    warehouse: true,
    customRoof: true,
    plainRoof: true,
    h,
    color,
  }
}

// Hand-painted material tiles. No image data from the panorama is used.
export function marketAtlas() {
  const size = isPhone() ? 192 : isCoarse() ? 256 : 512
  return lazyCanvasTexture(
    () => {
      const cv = document.createElement('canvas'),
        ctx = cv.getContext('2d'),
        r = random(1710)
      cv.width = size * 4
      cv.height = size * 6
  const rect = (x, y, w, h, c) => {
    ctx.fillStyle = c
    ctx.fillRect(x, y, w, h)
  }
  const type = (t, x, y, s, w, color, f = 'Arial') => {
    ctx.fillStyle = color
    ctx.font = 'bold ' + s + 'px ' + f
    ctx.textAlign = 'center'
    ctx.fillText(t, x, y, w)
  }
  const tile = (n, fn) => {
    ctx.save()
    ctx.translate((n % 4) * size, Math.floor(n / 4) * size)
    ctx.scale(size / 512, size / 512)
    ctx.beginPath()
    ctx.rect(0, 0, 512, 512)
    ctx.clip()
    fn()
    for (let j = 0; j < 6200; j++)
      rect(r() * 512, r() * 512, r() * 6 + 1, r() * 3 + 1, j % 2 ? '#3924121a' : '#fff6de1f')
    const shadow = ctx.createLinearGradient(0, 0, 0, 512)
    shadow.addColorStop(0, '#2114177d')
    shadow.addColorStop(0.14, '#25171600')
    shadow.addColorStop(0.8, '#25171600')
    shadow.addColorStop(1, '#261d2233')
    rect(0, 0, 512, 512, shadow)
    ctx.restore()
  }
  const items = [
    '#8b2426',
    '#d1bdb2',
    '#b04f37',
    '#1978ab',
    '#f0d79a',
    '#4b3a23',
    '#5ba294',
    '#dad6bf',
    '#353544',
    '#f8f3e9',
  ]
  for (let i = 0; i < 4; i++)
    tile(i, () => {
      rect(0, 0, 512, 512, '#1e181b')
      for (let k = 0; k < 4; k++) {
        let x = 5
        while (x < 503) {
          const w = 10 + r() * 42,
            h = 24 + r() * 77
          rect(x, 118 + k * 120 - h, w, h, items[Math.floor(r() * items.length)])
          rect(x + 2, 129 + k * 120 - h, w * 0.75, h * 0.27, '#efe5d581')
          rect(x + w * 0.75, 118 + k * 120 - h, w * 0.25, h, '#13152157')
          x += w + 2
        }
        rect(0, k * 120 + 118, 512, 6, '#bda586')
      }
      rect(0, 0, 512, 512, i === 1 ? '#17141f50' : '#1b273689')
      for (let x = 0; x < 512; x += 124) {
        rect(x, 0, 7, 512, '#b2ada2')
        rect(x + 7, 0, 3, 512, '#464845')
        rect(x + 14, 5, 4, 495, '#b7ddf641')
        rect(x + 8, r() * 80, 112, 180 + r() * 120, '#a1b3ac21')
      }
      rect(0, 176, 512, 6, '#bbb8ad')
      rect(0, 374, 512, 6, '#c6c2ba')
    })
  tile(4, () => {
    rect(0, 0, 512, 512, '#c9bca9')
    for (let y = 0; y < 512; y += 10) {
      rect(0, y, 512, 2, '#8e806f')
      rect(0, y + 2, 512, 2, '#e4dbcc')
    }
    for (let j = 0; j < 80; j++) rect(r() * 512, 512, 1 + r() * 7, -r() * 150, '#4f2c2114')
  })
  tile(5, () => {
    rect(0, 0, 512, 512, '#32675f')
    for (let i = 0; i < 10; i++) {
      const x = i * 51
      rect(x, 0, 50, 512, i % 2 ? '#90bead36' : '#0519141f')
      rect(x, 0, 2, 512, '#203737')
      rect(x + 2, 0, 1, 512, '#babbb3')
      rect(x, 230 + r() * 35, 50, 245, '#35373636')
    }
    for (let y of [56, 102, 395, 490]) rect(0, y, 512, 5, '#284445')
  })
  tile(6, () => {
    rect(0, 0, 512, 512, '#ceb697')
    for (let y = 0; y < 512; y += 24)
      for (let x = y % 48 ? -32 : 0; x < 512; x += 64) {
        rect(x, y, 62, 22, ['#c87759', '#bf7156', '#ce8665', '#b76a51'][Math.floor(r() * 4)])
        for (let k = 0; k < 4; k++) rect(x + 1, y + 1 + k * 5, 59, 2, '#86472e36')
      }
  })
  tile(7, () => {
    rect(0, 0, 512, 512, '#aea894')
    for (let i = 0; i < 5800; i++)
      rect(r() * 512, r() * 512, 1 + r() * 14, 1 + r() * 7, i % 2 ? '#6a5d4e22' : '#eee8d824')
    for (let x = 0; x < 512; x += 8) rect(x, 0, r() * 7, r() ** 2 * 410, '#251c121b')
  })
  tile(8, () => {
    rect(0, 0, 512, 512, '#fffdf2')
    ctx.scale(6.4, 1)
    for (const [i, letter] of [...'FARMACIA'].entries())
      type(letter, 40, 61 + i * 61, 68, 59, '#c12740', 'Georgia')
    ctx.scale(1 / 6.4, 1)
  })
  tile(9, () => {
    rect(0, 0, 512, 512, '#f0e7dc')
    rect(6, 8, 500, 60, '#c74035')
    rect(6, 444, 500, 60, '#9c2725')
    type('NUEVO !!!', 140, 179, 87, 208, '#5a902a')
    type('PAN MOLDE', 148, 288, 109, 252, '#2a2722')
    type('PRECIO DE', 388, 148, 79, 195, '#922326')
    type('PROMOCIÓN', 388, 212, 78, 208, '#922326')
    rect(305, 230, 180, 196, '#b4302c')
    type('5⁵⁰', 393, 390, 176, 152, '#fff3de')
    for (let i = 0; i < 12; i++) rect(24 + i * 20, 317 + r() * 16, 19, 80, '#bd8056')
  })
  tile(10, () => {
    rect(0, 0, 512, 512, '#24674f')
    type('ORUMIX', 256, 218, 166, 450, '#ffe78a')
    type('DISTRIBUIDORA', 256, 356, 76, 429, '#f7efe1')
  })
  tile(11, () => {
    rect(0, 0, 512, 512, '#913737')
    type('FARMACIA', 256, 348, 249, 466, '#fff4ee')
  })
  for (let i = 0; i < 4; i++)
    tile(12 + i, () => {
      rect(0, 0, 512, 512, '#1b171a')
      for (let j = 0; j < 2; j++)
        for (let k = 0; k < 11; k++) {
          const x = k * 47,
            y = j * 239 + 21 + r() * 58,
            c = items[Math.floor(r() * 10)]
          rect(x, y, 41, 151, c)
          rect(x + 2, y + 52, 17, 128, c)
          rect(x + 23, y + 52, 18, 128, c)
          rect(x + 5, y, 7, 151, '#31242666')
          rect(x + 25, y, 8, 160, '#efe6df28')
          rect(x + 4, y + 22, 29, 12, '#dbdcc264')
        }
      rect(0, 0, 512, 512, '#14151b68')
    })
  marketPaint(tile, rect, type, ctx, r)
      return cv
    },
    (tex) => {
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 8
    },
  )
}
export function marketFacade(batch, models, w, p, b) {
  const { h, seed, width: W } = w,
    k = w.front.pagador,
    s = W / 2,
    r = random(seed),
    white = new T.Color()
  const surface = (id, x, y, z, width, height, reach = 0) => {
    const u = (id % 4) / 4,
      v = 1 - (1 + Math.floor(id / 4)) / 6
    const a = x + width / 2,
      c = x - width / 2
    const vert = (t, Y) => (reach ? p(x, Y, z + t) : p(t, Y, z))
    const lo = reach ? 0 : a,
      hi = reach ? reach : c
    batch.quad(
      vert(lo, y),
      vert(hi, y),
      vert(hi, y + height),
      vert(lo, y + height),
      white,
      u + 0.001,
      u + 0.249,
      v + 0.001,
      v + 1 / 6 - 0.001,
    )
  }
  const beam = (a, c, dy, dz, color) => {
    const A = new T.Vector3(...p(...a)),
      B = new T.Vector3(...p(...c))
    const v = B.clone().sub(A),
      o = A.add(B).multiplyScalar(0.5)
    models.box(
      o.x,
      o.y,
      o.z,
      dy,
      v.length(),
      dz,
      color,
      Math.atan2(v.x, v.z),
      Math.atan2(Math.hypot(v.x, v.z), v.y),
    )
  }
  const zinc = (height, project, depth, color, lip = 0.25) => {
    b(0, height, project - depth / 2, W + 0.035, 0.095, depth, color, -0.09)
    for (let x = -s + 0.03; x < s; x += 0.125)
      b(x, height + 0.06, project - depth / 2, 0.03, 0.03, depth, color, -0.09)
    const edge = height - depth * 0.045
    b(0, edge, project, W + 0.03, 0.125, 0.08, 0x726b62)
    b(0, edge - 0.075, project - 0.1, W, 0.068, 0.08, 0xa7a6a0)
    for (let x = -s + 0.06; x < s; x += 1.62) {
      b(x, edge - 0.03, project / 2, 0.07, 0.083, project, 0x6b533e, -0.09)
      beam([x, edge - 0.67, 0.02], [x, edge - 0.07, project * 0.77], 0.05, 0.05, 0x5d564d)
    }
    b(0, height - lip, -3.72, W, 0.16, 7.46, 0x7b6c5d)
  }
  const display = (x, span, id, high = 2.85) => {
    b(x, (high + 0.13) / 2, 0.038, span, high - 0.13, 0.075, 0x383330)
    surface(id, x, 0.18, 0.083, span - 0.09, high - 0.18)
    for (let side of [-1, 1])
      b(x + side * (span / 2 - 0.036), (high + 0.14) / 2, 0.111, 0.07, high - 0.13, 0.15, 0xaba9a1)
    b(x, high, 0.108, span, 0.12, 0.136, 0xd9d5c8)
    b(x, 0.172, 0.108, span, 0.055, 0.13, 0x969288)
  }
  const tint = new T.Color()
  const detailQuad = (a, c, d, e, col) =>
    models.quad(p(...a), p(...c), p(...d), p(...e), tint.set(col))
  if (k === 'velasco') return crossroads({ w, b, beam, surface, display, quad: detailQuad, r })
  if (k === 'hall') {
    const cross = Math.abs(w.u) < 0.5,
      n = Math.max(2, Math.round(W / 2.78)),
      span = W / n
    const corner = w.m > 1676 && w.dist < 15
    surface(4, 0, 0.13, 0.009, W, h - 0.13)
    for (let j = 0; j < n; j++) {
      const x = -s + (j + 0.5) * span
      const closed = r() < 0.29 && !corner
      const id = closed ? 4 : corner || r() < 0.54 ? j % 4 : 12 + (j % 4)
      if (corner && cross && (j === 1 || j === 3)) {
        b(x, 1.354, 0.029, span * 0.721, 2.512, 0.052, 0x171413)
        surface(0, x - 0.545, 0.122, 0.083, 0.91, 2.39)
        b(x + 0.626, 0.132, 0.157, 0.842, 0.097, 0.231, 0x645b52)
      } else display(x, span * (corner ? 0.714 : 0.9), id, corner ? 2.49 : 2.85)
      if (closed) b(x, 1.05, 0.148, 0.27, 0.05, 0.045, 0x55504c)
      if (id > 11) {
        b(x, 0.55, 0.38, span - 0.38, 0.84, 0.64, [0x29588e, 0xbb5246, 0x44766b][j % 3])
        b(x, 1, 0.38, span - 0.35, 0.07, 0.67, 0xcdb594)
        for (let a = 0; a < 5; a++)
          for (let l = 0; l < 2 + r() * 3; l++)
            b(
              x + ((a - 2) * (span - 0.36)) / 5,
              1.07 + l * 0.075,
              0.41,
              (span - 0.42) / 5,
              0.07,
              0.45,
              [0xd5aa61, 0xb8b7a0, 0x707b91, 0x755a45, 0xcb6b67][Math.floor(r() * 5)],
            )
      }
      if (!corner && !closed && j % 2 === 0) {
        b(x, 2.63, 0.65, span - 0.22, 0.054, 1.46, seed % 3 === 1 ? 0x266055 : 0x344885, -0.23)
        b(x, 2.39, 1.36, span - 0.22, 0.16, 0.05, 0x414861)
      }
    }
    if (corner) {
      b(0, 2.779, 0.08, W, 0.346, 0.166, 0xc9bcaa)
      for (let j = 0; j < 5; j++) b(0, 2.659 + j * 0.067, 0.178, W, 0.019, 0.025, 0x8e806f)
      if (!cross) cornerRoof(s, b, beam, detailQuad)
    } else zinc(3.58, 1.05, 4.2, cross || w.m > 1639 ? 0xb54d49 : 0x9c9990, 0.17)
    return
  }
  if (k === 'bread' || k === 'shutter') {
    surface(7, 0, 0.13, 0.005, W, h - 0.13)
    zinc(4.88, 0.98, 5.76, 0x978e7b)
    b(0, 4.33, 0.07, W, 0.082, 0.15, 0x68594e)
    for (let i = 0; i < 5; i++) b(0, 4.13 + i * 0.044, 0.16 + i * 0.013, W, 0.017, 0.017, 0x312d29)
    for (let j = 0; j < 3; j++) {
      const x = ((j - 1) * W) / 3
      display(x, W * 0.247, j === 0 && k === 'shutter' ? 4 : j % 2 ? 12 : 1)
      if (k === 'shutter') {
        b(x, 3.53, 0.056, 1.21, 0.58, 0.115, 0x635644)
        b(x, 3.53, 0.107, 1.07, 0.47, 0.04, 0x271e19)
        b(x, 3.37, 0.11, 0.62, 0.25, 0.046, 0xc1b9ae)
      }
    }
    const x = -W / 3 - 0.184
    if (k === 'bread') {
      iceCart(x, b, detailQuad, marketUmbrella)
      for (let i = 0; i < 6; i++) {
        beam(
          [x - 1.433, 4.215 - i * 0.069, 0.364],
          [s, 4.24 - i * 0.068, 0.55],
          0.023,
          0.024,
          0x282626,
        )
        beam(
          [x + 1.38, 3.49 - i * 0.038, 0.282],
          [x + 3.21, 4.442 - i * 0.058, 0.43],
          0.019,
          0.018,
          0x37312d,
        )
      }
      b(x, 3.34, 0.11, 3.25, 0.96, 0.09, 0x675851)
      surface(9, x, 2.88, 0.17, 3.2, 0.92)
      surface(10, x + 4.43, 2.81, 0.18, 2.45, 0.79)
      b(x, 2.59, 0.643, 3.19, 0.05, 1.23, 0xe49379, -0.437)
      b(x, 2.27, 1.18, 3.2, 0.156, 0.04, 0xc97861)
      for (let j = 0; j < 9; j++)
        for (let t = 0; t < 3; t++)
          for (let sign of [-1, 1]) {
            const a = x - 1.42 + j * 0.308,
              y = 0.19 + t * 0.71
            beam([a, y, 0.193], [a + 0.31 * sign, y + 0.71, 0.193], 0.018, 0.018, 0xab9984)
          }
      b(x + 1.98, 1.39, 0.62, 1.44, 2.52, 0.072, 0x2979cb)
      for (let a = 0; a < 10; a++) b(x + 1.31 + a * 0.146, 1.4, 0.67, 0.024, 2.49, 0.038, 0x508ed8)
      for (let y of [0.19, 1.04, 2.6]) b(x + 1.85, y, 0.71, 1.24, 0.083, 0.069, 0x1c4568)
    }
    return
  }
  const brick = k === 'brick',
    red = k === 'red'
  const n = brick ? 6 : 4,
    dy = (h - 3.35) / n,
    accent = brick ? 0xb7a593 : red ? 0xc53d4e : 0xf0aa98
  const bays = brick ? 4 : 3,
    span = W / bays
  b(0, h, -3.73, W, 0.19, 7.54, 0xbdb2a2)
  for (let j = 0; j < bays; j++) {
    const x = -s + (j + 0.5) * span
    display(x, span - 0.08, j === 2 && !brick ? 3 : 12 + j)
  }
  for (let floor = 0; floor < n; floor++) {
    const y = 3.35 + floor * dy
    if (brick) surface(6, 0, y, 0.01, W, dy)
    b(0, y, 0.08, W, brick ? 0.31 : 0.74, brick ? 0.56 : 0.65, accent)
    b(0, y + 0.34, 0.35, W, 0.09, 0.096, brick ? 0x9c8873 : 0xfaf2e6)
    for (let j = 0; j < bays; j++) {
      const x = -s + (j + 0.5) * span
      if (brick) {
        b(x - span / 2 + 0.09, y + dy / 2, 0.05, 0.25, dy, 0.43, 0xb9ab9b)
        if (j === 1 || j === 3) {
          b(x, y + dy * 0.58, 0.05, span - 0.49, 1.83, 0.095, 0x342b26)
          b(x, y + 0.72, 0.27, span - 0.26, 0.17, 0.78, 0xbdac90)
          b(x + 0.41, y + 1.63, 0.14, 0.19, 1.82, 0.15, 0x6e5a46)
        }
        if (floor === n - 1) {
          b(x - span / 2 + 0.12, h + 0.52, 0.04, 0.26, 1.06, 0.29, 0xb7a598)
          for (const ox of [0, 0.12])
            b(x - span / 2 + 0.064 + ox, h + 1.45, 0.053, 0.019, 0.83, 0.018, 0x664e3a)
        }
      } else {
        surface(5, x, y + 0.37, 0.039, span - 0.055, dy - 0.71)
        b(x - span / 2 + 0.019, y + dy / 2, 0.079, 0.061, dy - 0.69, 0.103, 0x39625a)
        b(x, y + dy - 0.56, 0.086, span, 0.06, 0.099, 0x4c6d5d)
      }
    }
  }
  if (k === 'brick' || k === 'pharmacy') {
    const col = new T.Color()
    const quad = (a, c, d, e, color) =>
      models.quad(p(...a), p(...c), p(...d), p(...e), col.set(color))
    for (const [x, i] of brick
      ? [
          [3.4, 0],
          [-0.46, 1],
          [-4.46, 2],
        ]
      : [[0.53, 1]]) {
      marketUmbrella(b, quad, x, 1.43, 2.89, 0.99, i)
      b(x, 0.592, 1.33, 1.49, 0.84, 0.63, [0x274c73, 0x853737, 0x418575][i])
      b(x, 1.034, 1.33, 1.58, 0.065, 0.69, 0xbca276)
      for (let j = 0; j < 7; j++)
        for (let l = 0; l < 3; l++)
          b(
            x + (j - 3) * 0.2,
            1.115 + l * 0.1,
            1.41,
            0.19,
            0.099,
            0.37,
            [0xe4b87e, 0xb5372a, 0x2d6a98, 0x737776, 0x808ca3, 0xe5dac2][Math.floor(r() * 6)],
          )
    }
  }
  if (k === 'pharmacy') {
    pharmacyReturn(s, h, dy, b, beam, surface)
    b(-s + 0.29, 6.38, 1.12, 0.11, 4.77, 0.91, 0xe4e2cd)
    for (let y of [4.3, 8.52]) b(-s + 0.29, y, 0.4, 0.07, 0.061, 0.77, 0x42413d)
    for (let dx of [-0.059, 0.059])
      surface(8, -s + 0.29 + dx, 4.04, dx < 0 ? 1.553 : 0.693, 0.86, 4.69, dx < 0 ? -0.86 : 0.86)
    surface(11, 0, 2.82, 0.42, 4.5, 0.78)
    b(0, 2.69, 0.66, W, 0.046, 1.4, 0xa9373d, -0.26)
  }
}
