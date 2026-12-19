import { marcasCentro } from './pavimentoCentro'
import { pintarPlaza } from './frentePlaza'
import { divideGrade } from './grade'
import * as T from 'three'
import { random, sample, nodes, profileAt } from './path'

function texture(w, h, draw, repeat = false) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d')
  draw(c)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  if (repeat) tex.wrapS = tex.wrapT = T.RepeatWrapping
  return tex
}
function grit(c, w, h, rand, strength) {
  const d = c.getImageData(0, 0, w, h)
  for (let i = 0; i < d.data.length; i += 4) {
    const k = (rand() - 0.5) * strength
    d.data[i] += k
    d.data[i + 1] += k
    d.data[i + 2] += k
  }
  c.putImageData(d, 0, 0)
}

export const facades = () =>
  texture(2048, 2048, (c) => {
    const r = random(391)
    const tones = [
      '#d78b5f',
      '#c3694a',
      '#d78c62',
      '#d19175',
      '#fff0c9',
      '#e6be79',
      '#d8e5d9',
      '#9bbec6',
      '#ffdfac',
      '#ffdccb',
      '#f2b66b',
      '#e7dcd1',
      '#f0e8bf',
      '#8cb9bd',
      '#edb5a3',
      '#faf3df',
    ]
    const shops = [
      'FERRETERÍA',
      'SALTEÑAS',
      'MERCADO',
      'SASTRERÍA',
      'LA ORUREÑA',
      'ALTIPLANO',
      'HOSTAL',
      'ARTESANÍAS',
      'FARMACIA',
      'PANADERÍA',
      'CAFÉ ORURO',
      'LA VILLA',
      'EL SOCAVÓN',
      'BORDADOS',
      'HELADERÍA',
      'CONFITERÍA',
    ]
    const box = (color, x, y, w, h) => {
      c.fillStyle = color
      c.fillRect(x, y, w, h)
    }
    for (let i = 0; i < 16; i++) {
      c.save()
      c.translate(512 * (i % 4), 512 * Math.floor(i / 4))
      c.beginPath()
      c.rect(0, 0, 512, 512)
      c.clip()
      const brick = i < 4
      const trim = brick ? '#c2ab95' : i % 3 ? '#fff3db' : '#e3cead'
      const dark = ['#493333', '#1e3540', '#394446', '#423a34'][i % 4]
      box(tones[i], 0, 0, 512, 512)
      if (brick) {
        for (let y = 0; y < 512; y += 6) {
          for (let x = -(y % 12); x < 512; x += 14) {
            box('rgba(70,22,8,' + r() * 0.2 + ')', x, y, 13, 5)
            box('#f9ddd65c', x, y, 14, 0.65)
            box('#ffe5d345', x, y, 1, 6)
          }
        }
      }
      for (let j = 0; j < 80; j++)
        box('rgba(70,35,11,' + r() * 0.06 + ')', r() * 512, r() * 512, 2 + r() * 9, r() * 80)
      for (let f = 0; f < 4; f++) {
        const y = f * 128
        box('#493a3040', 0, y, 512, 11)
        box(trim, 0, y, 512, 5)
        for (const x of [0, 496]) box(trim, x, y, 16, 128)
        if (f === 3) break
        const n = i % 3 === 1 ? 3 : 4
        const w = n === 3 ? 112 : 74
        for (let j = 0; j < n; j++) {
          const x = ((j + 0.5) * 512) / n - w / 2
          const yy = y + 24
          box('#2d201c4b', x + 3, yy + 4, w + 8, 89)
          box(trim, x - 5, yy - 5, w + 10, 88)
          box(dark, x, yy, w, 79)
          const g = c.createLinearGradient(x, yy, x + w / 3, yy + 76)
          g.addColorStop(0, '#4e708b')
          g.addColorStop(0.5, '#395363')
          g.addColorStop(0.51, '#20333c')
          g.addColorStop(1, '#393d3a')
          box(g, x + 4, yy + 3, w - 8, 72)
          if (r() < 0.5) {
            box('#fff7db9c', x + 5, yy + 4, w * 0.18, 71)
            box('#fff7db9c', x + w * 0.78, yy + 4, w * 0.18, 71)
          }
          box(dark, x + w / 2 - 2, yy, 4, 79)
          box(dark, x, yy + 24, w, 3)
          box('#f9e7ce', x - 8, yy + 80, w + 16, 6)
          if (i > 7) {
            box(trim, x - 9, yy - 12, w + 18, 8)
            for (let k = 0; k < w; k += 8) box('#30282a', x + k, yy + 55, 2.5, 24)
            box('#292427', x - 2, yy + 54, w + 5, 4)
          }
        }
      }
      const accent = ['#9a2824', '#1c6c68', '#21476b', '#255a3b', '#a9452a'][i % 5]
      box('#74665e', 0, 469, 512, 43)
      box('#302e2c', 24, 424, 464, 88)
      for (let j = 0; j < 4; j++) {
        const xx = 30 + j * 115
        if (r() < 0.46) {
          box('#8d8883', xx, 425, 110, 86)
          for (let y = 428; y < 510; y += 4) box('#3a333375', xx, y, 110, 1)
        } else {
          box('#273442', xx, 425, 109, 87)
          for (let k = 0; k < 12; k++) box('#8fada628', xx + 5 + r() * 90, 439 + r() * 45, 5, 22)
          box('#929391', xx + 51, 425, 3, 87)
          box('#536472', xx, 429, 109, 11)
        }
      }
      box('#403530', 18, 390, 476, 38)
      box(accent, 21, 392, 470, 31)
      c.textAlign = 'center'
      c.font = 'bold 26px Georgia'
      c.fillStyle = '#fff3c3'
      c.fillText(shops[i], 256, 417)
      box('#17181559', 0, 498, 512, 14)
      c.restore()
    }
    grit(c, 2048, 2048, r, 14)
  })

// Wrapped noise at several scales. Interpolate coarse grids on the canvas,
// sharing their edge samples so there is no seam in the 12 m road repeat.
function weather(c, n, r, layers) {
  const grain = document.createElement('canvas')
  c.save()
  c.globalCompositeOperation = 'overlay'
  for (const [count, alpha] of layers) {
    grain.width = grain.height = count + 2
    const cg = grain.getContext('2d'),
      data = cg.createImageData(count + 2, count + 2)
    const dots = Uint8Array.from({ length: count * count }, () => r() * 256)
    let i = 0
    for (let y = 0; y < count + 2; y++)
      for (let x = 0; x < count + 2; x++) {
        const tone = dots[(x % count) + (y % count) * count]
        data.data[i++] = tone
        data.data[i++] = tone
        data.data[i++] = tone
        data.data[i++] = 255
      }
    cg.putImageData(data, 0, 0)
    c.globalAlpha = alpha
    c.drawImage(grain, 1, 1, count, count, 0, 0, n, n)
  }
  c.restore()
}

function fracture(c, r, x, y, angle, count, weight) {
  const p = new Path2D()
  p.moveTo(x, y)
  for (let k = 0; k < count; k++) {
    const dir = angle + 1.96 * (r() - 0.5),
      length = 1 + r() * 6
    x += Math.cos(dir) * length
    y += Math.sin(dir) * length
    if (x < 1 || x > 1023 || y < 1 || y > 1023) break
    p.lineTo(x, y)
    if (weight > 0.9 && r() < 0.047)
      fracture(c, r, x, y, dir + (r() > 0.5 ? 1.02 : -0.98), count * 0.28, weight * 0.52)
  }
  c.lineCap = c.lineJoin = 'round'
  c.lineWidth = weight * 3.4
  c.strokeStyle = '#44372d16'
  c.stroke(p)
  c.lineWidth = weight
  c.strokeStyle = '#2f28217b'
  c.stroke(p)
  c.save()
  c.translate(0.8, 1.1)
  c.lineWidth = weight * 0.7
  c.strokeStyle = '#fff6d944'
  c.stroke(p)
  c.restore()
}

export const pavement = (walk = false) =>
  texture(
    1024,
    1024,
    (c) => {
      const r = random(walk ? 37 : 676)
      c.fillStyle = walk ? '#756e65' : '#8c8a85'
      c.fillRect(0, 0, 1024, 1024)
      if (walk) {
        for (let x = 0; x < 1024; x += 64)
          for (let y = 0; y < 1024; y += 64) {
            const t = r() * 0.11
            const g = c.createLinearGradient(x, y, x + 44, y + 58)
            g.addColorStop(0, '#aea69a')
            g.addColorStop(0.27, '#bcb3a9')
            g.addColorStop(1, '#b6aca1')
            c.fillStyle = g
            c.beginPath()
            c.roundRect(x + 0.64, y + 0.66, 62.7, 62.7, 0.84 + r() * 1.5)
            c.fill()
            c.fillStyle = 'rgba(56,43,31,' + t + ')'
            c.fillRect(x + 1, y + 1, 62, 62)
            c.fillStyle = '#eee0ca8c'
            c.fillRect(x + 2, y + 1, 60, 1.2)
            c.fillRect(x + 1, y + 2, 1.3, 60)
            c.fillStyle = '#4a3e3645'
            c.fillRect(x + 3, y + 61, 58, 2)
            c.fillRect(x + 61, y + 3, 2, 58)
            if (r() < 0.052) fracture(c, r, x, y + r() * 51, 0.7 - r() * 1.4, 18, 0.91)
            for (let k = 0; k < 9; k++) {
              c.fillStyle = k % 2 ? '#31271d54' : '#674d323c'
              if (k % 4) c.fillRect(x + r() * 64, y + r() * 2.6, r() * 3, r() * 2.6)
              else c.fillRect(x + r() * 2, y + r() * 64, r() * 1.9, r() * 4)
            }
          }
      } else {
        for (let i = 0; i < 15; i++) {
          const x = 166 + r() * 692,
            y = 133 + r() * 737
          fracture(c, r, x, y, r() * Math.PI * 2, 12 + Math.round(r() * 39), 0.49 + r() * 0.96)
        }
      }
      weather(c, 1024, r, [
        [7, 0.057],
        [19, 0.051],
        [45, 0.042],
        [89, 0.048],
        [243, 0.068],
        [476, 0.071],
      ])
      // Baked aggregate, pinholes and the occasional small cluster of eroded grit.
      for (let i = 0; i < (walk ? 2050 : 5100); i++) {
        const x = r() * 1024,
          y = r() * 1024,
          n = r() < 0.967 ? 1 : 11
        for (let j = 0; j < n; j++) {
          const a = x + r() * 17,
            b = y + r() * 11,
            t = r() ** 3
          c.fillStyle = r() > 0.48 ? '#130e0969' : '#fff7e373'
          c.fillRect(a, b, 1 + t * 2, 1 + t)
          c.fillStyle = '#10101430'
          c.fillRect(a, b + 1 + t, 1 + t, 0.88)
        }
      }
      grit(c, 1024, 1024, r, walk ? 23 : 32)
    },
    true,
  )

function pavers() {
  return texture(
    512,
    512,
    (c) => {
      const r = random(183)
      c.fillStyle = '#645e55'
      c.fillRect(0, 0, 512, 512)
      // Villarroel: staggered six-sided concrete sets up to the tracks.
      for (let j = -1; j <= 16; j++)
        for (let i = -1; i <= 10; i++) {
          const x = i * 51.2 + (j & 1) * 25.6,
            y = j * 32
          c.beginPath()
          for (let k = 0; k < 6; k++) {
            const t = (k * Math.PI) / 3
            c.lineTo(x + Math.sin(t) * 28.85, y + Math.cos(t) * 20.8)
          }
          c.closePath()
          const g = c.createLinearGradient(x - 22, y - 15, x + 22, y + 15)
          g.addColorStop(0, '#c6b7a3')
          g.addColorStop(0.07, '#a69b8c')
          g.addColorStop(0.94, '#978c7e')
          g.addColorStop(1, '#75685a')
          c.fillStyle = g
          c.fill()
          c.fillStyle = 'rgba(57,41,22,' + r() * 0.119 + ')'
          c.fill()
        }
      weather(c, 512, r, [
        [9, 0.081],
        [27, 0.072],
        [116, 0.076],
        [237, 0.087],
      ])
      grit(c, 512, 512, r, 43)
    },
    true,
  )
}

function roadwayAtlas(rects, r) {
  return texture(1024, 1024, (c) => {
    function cell(id, x, y, w, h, paint) {
      rects[id] = [
        (x + 0.5) / 1024,
        1 - (y + h - 0.5) / 1024,
        (x + w - 0.5) / 1024,
        1 - (y + 0.5) / 1024,
      ]
      c.save()
      c.translate(x, y)
      c.beginPath()
      c.rect(0, 0, w, h)
      c.clip()
      paint(w, h)
      c.restore()
    }
    // Faded longitudinal strokes, holes and irregular edges of old road paint.
    for (let i = 0; i < 4; i++)
      cell(i, i * 124, 0, 122, 679, (w, h) => {
        c.fillStyle = '#fffef2'
        c.fillRect(3, 3, w - 6, h - 6)
        for (let k = 0; k < 123; k++) {
          c.fillStyle = r() > 0.57 ? '#43382c0d' : '#4c403113'
          c.fillRect(r() * w, 0, 0.64 + r() ** 4 * 3.2, h)
        }
        c.globalCompositeOperation = 'destination-out'
        for (let j = 0; j < 46; j++) {
          c.fillStyle = 'rgba(0,0,0,' + r() * 0.31 + ')'
          const x = r() * w,
            y = r() * h
          c.fillRect(x, y, r() * 7, 29 + r() * 329)
        }
        for (let k = 0; k < 3620; k++) {
          const edge = k % 4 === 0
          const x = edge ? (k % 8 === 0 ? w - 6 : 0) : r() * w
          c.fillStyle = r() > 0.5 ? '#0007' : '#000c'
          c.fillRect(x, r() * h, 0.74 + r() ** 3 * (edge ? 12 : 4), 1 + r() ** 4 * 12)
        }
        for (let k = 0; k < 48; k++) {
          const x = r() * w,
            y = r() * h
          c.fillStyle = '#000a'
          for (let j = 0; j < 27; j++)
            c.fillRect(x + r() * 9, y + r() * 29, 1 + r() * 2, 1 + r() * 8)
        }
      })
    // Paired traces of tyres, plus dark dust in the gutter.
    for (const id of [4, 5])
      cell(id, id === 4 ? 498 : 756, 0, 254, 680, (w, h) => {
        const g = c.createLinearGradient(0, 0, w, 0)
        if (id === 4) {
          g.addColorStop(0, '#302b2300')
          g.addColorStop(0.18, '#302b2322')
          g.addColorStop(0.42, '#302b2300')
          g.addColorStop(0.6, '#302b2300')
          g.addColorStop(0.82, '#302b2322')
          g.addColorStop(1, '#302b2300')
        } else {
          g.addColorStop(0, '#18100b00')
          g.addColorStop(0.39, '#271d1418')
          g.addColorStop(0.86, '#392e254b')
          g.addColorStop(1, '#24191403')
        }
        c.fillStyle = g
        c.fillRect(0, 0, w, h)
        c.globalCompositeOperation = 'source-atop'
        for (let k = 0; k < 1330; k++) {
          c.fillStyle = r() > 0.5 ? '#bea78948' : '#28222238'
          c.fillRect(r() * w, r() * h, 1 + r() * 3, 4 + r() ** 2 * 98)
        }
        c.globalCompositeOperation = 'destination-in'
        const f = c.createLinearGradient(0, 0, 0, h)
        f.addColorStop(0, '#0000')
        f.addColorStop(0.13, '#000')
        f.addColorStop(0.84, '#000')
        f.addColorStop(1, '#0000')
        c.fillStyle = f
        c.fillRect(0, 0, w, h)
      })
    // Cast-iron access cover, with a toothed ring and diagonal grip pattern.
    cell(6, 0, 684, 336, 336, () => {
      c.translate(168, 168)
      const circle = (size, col) => {
        c.beginPath()
        c.arc(0, 0, size, 0, 2 * Math.PI)
        c.fillStyle = col
        c.fill()
      }
      circle(164, '#312d265b')
      circle(153, '#443b31')
      circle(144, '#7d7669')
      circle(138, '#2b2825')
      circle(132, '#655e54')
      c.rotate(0.59)
      c.save()
      c.clip()
      for (let i = -7; i <= 7; i++)
        for (let j = -7; j <= 7; j++) {
          c.fillStyle = '#403837'
          c.fillRect(i * 21 - 8, j * 21 - 7, 14, 14)
          c.fillStyle = '#b0a492'
          c.fillRect(i * 21 - 8, j * 21 + 5, 14, 3)
        }
      c.restore()
      circle(62, '#372e27')
      circle(56, '#777165')
      c.fillStyle = '#403837'
      c.font = 'bold 22px Arial'
      c.textAlign = 'center'
      c.fillText('ORURO', 0, 7)
      for (let i = 0; i < 12; i++) {
        c.rotate(Math.PI / 6)
        c.fillRect(-3, 140, 7, 7)
      }
    })
    cell(7, 347, 690, 215, 332, (w, h) => {
      c.fillStyle = '#453e36'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#796e5f'
      c.fillRect(6, 6, w - 12, h - 12)
      c.fillStyle = '#221e19'
      c.fillRect(13, 14, w - 26, h - 28)
      for (let j = 0; j < 11; j++) {
        c.fillStyle = '#655c50'
        c.fillRect(12, 34 + j * 26, w - 24, 9)
        c.fillStyle = '#928a7c'
        c.fillRect(12, 34 + j * 26, w - 24, 3)
      }
      c.fillStyle = '#7a7065'
      c.fillRect(98, 12, 14, h - 24)
    })
    // Individual oil and bitumen repairs break up the base ground repeat.
    cell(8, 570, 686, 452, 334, () => {
      for (let i = 0; i < 83; i++) {
        const x = 206 + (r() - 0.5) * 237,
          y = 161 + (r() - 0.5) * 131,
          size = r() ** 3 * 84 + 2
        const g = c.createRadialGradient(x, y, 0, x, y, size)
        g.addColorStop(0, '#251b1443')
        g.addColorStop(0.67, '#30231b19')
        g.addColorStop(1, '#372a2000')
        c.fillStyle = g
        c.fillRect(x - size, y - size, 2 * size, 2 * size)
      }
      for (let i = 0; i < 138; i++) {
        c.fillStyle = r() > 0.41 ? '#2e231b63' : '#64524474'
        c.fillRect(37 + r() * 345, 19 + r() * 279, 1 + r() ** 3 * 4, 1 + r() ** 3 * 7)
      }
    })
    grit(c, 1024, 1024, r, 52)
  })
}

// Shared metres, bay count, spacing, angle and unoccupied spaces around the plaza.
export const plazaBays = [
  [2120.17, 25, 2.749, 1.36, [6, 11, 12, 17, 23]],
  [2212.95, 26, 2.661, 1.321, [1, 5, 9, 13, 17, 21, 24]],
  [2309.91, 26, 2.782, 1.379, [2, 7, 8, 11, 12, 13, 16, 19, 20, 24]],
]

// Ground decals are one draw call, independent of both cars and carnival mode.
export function createStreetSurface(scene) {
  const rects = [],
    r = random(97311),
    atlas = roadwayAtlas(rects, r)
  const positions = [],
    uv = [],
    colors = [],
    indices = [],
    col = new T.Color()
  function stamp(id, m, d, w, h, color = 0xffffff, turn = 0) {
    const p = sample(m)
    stampAt(id, p.x+d*Math.cos(p.yaw), p.z-d*Math.sin(p.yaw), p.yaw+turn, w, h, color)
  }
  function stampAt(id, x, z, a, w, h, color) {
    const u = Math.cos(a), v = Math.sin(a), n = positions.length / 3
    const [l, b, t, f] = rects[id]
    const y = id < 4 ? 0.005 : id < 6 ? 0.002 : 0.006
    col.set(color)
    for (const [i, j] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      positions.push(x + (i * u * w + j * v * h) * 0.5, y, z + (j * u * h - i * v * w) * 0.5)
      colors.push(col.r, col.g, col.b)
      uv.push(i === -1 ? l : t, j === -1 ? b : f)
    }
    indices.push(n, n + 2, n + 1, n, n + 3, n + 2)
  }
  for (let m = 9; m < 2830; m += 14.1) {
    const { left, right } = profileAt(m)
    if ((m > 2189 && m < 2216) || (m > 2288 && m < 2308)) continue
    for (const s of [-1, 1]) {
      const edge = s > 0 ? left : right
      if (!nodes.some((n) => Math.abs(n.meter - m) < 10))
        stamp(5, m, s * (edge - 0.562), s * 1.071, 15.7)
      if (edge < 4.2 && s === 1) continue
      const offset = edge < 4.2 ? 0.047 : s * (edge > 9 ? 4.72 : 1.844)
      stamp(4, m, offset + (r() - 0.5) * 0.16, 2.28, 16.9)
    }
    if (r() > 0.44)
      stamp(
        8,
        m + r() * 7,
        (r() - 0.5) * 4,
        0.56 + r() * 2.33,
        0.74 + r() * 1.56,
        0xffffff,
        r() * 6,
      )
  }
  for (let m = 31; m < 2830; m += 49 + r() * 33) {
    const { left, right } = profileAt(m)
    if ((m > 2190 && m < 2216) || (m > 2287 && m < 2308)) continue
    const s = r() > 0.5 ? -1 : 1
    stamp(7, m, s * ((s > 0 ? left : right) - 0.42), 0.369, 0.749)
    if (r() > 0.41) stamp(6, m + r() * 8, s * 1.14, 0.817, 0.817, 0xe7ded7, r() * 6)
  }
  for (let m = 208; m < 520; m += 6) {
    if (nodes.some((n) => Math.abs(n.meter - m) < 12)) continue
    for (const s of [-1, 1]) stamp(Math.floor(r() * 4), m, s * 5.68, 0.09, 3.3, 0xdac393)
  }
  for (const [start, count, step, angle] of plazaBays) {
    for (let i = 0; i <= count; i++) {
      const m = start + step * (i - 0.5)
      stamp(i % 4, m, 3.695, 0.084, 4.91, 0xebe5d8, angle)
      if (i < count) stamp(i % 4, m + step * 0.5 - 0.532, 1.341, 0.091, step * 0.746, 0xece5d7)
    }
  }
  // Crossing of the north arm of Presidente Montes at the corner bank.
  for (let i = 0; i < 9; i++)
    stamp(i % 4, 2290.96 + 0.822 * i, -8.94, 0.407, 2.459, 0xe3dfd2, Math.PI / 2)
  stamp(0, 2294.288, -10.624, 6.95, 0.249, 0xebe7dc)
  stamp(7, 2290.31, -9.97, 0.713, 0.324, 0xa89c89)
  const crossings = nodes.slice(1, 11).map((n) => n.meter - 8.5)
  crossings.push(546.84, 669.71, 764.46, 1092.73, 2286.24, 2401.6)
  for (const m of crossings) {
    if (Math.abs(m - 1681.8) < 0.5) continue
    const { left, right } = profileAt(m)
    for (let i = -Math.floor((right - 0.61) / 0.837); i <= Math.floor((left - 0.61) / 0.837); i++)
      stamp(
        Math.floor(r() * 4),
        m,
        i * 0.837,
        0.447,
        2.746,
        r() > 0.5 ? 0xf7efe2 : 0xeee5d8,
        r() * 0.014 - 0.007,
      )
    const span = (left + right - 0.85) / 4
    for (let i = 0; i < 4; i++)
      stamp(
        Math.floor(r() * 4),
        m - 2.053,
        -right + 0.425 + (i + 0.5) * span,
        0.276,
        span + 0.04,
        0xede5dc,
        Math.PI * 0.5,
      )
  }
  pintarPlaza(stampAt)
  marcasCentro(stampAt)
  divideGrade(positions, indices, uv, colors)
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({
    map: atlas,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -0.65,
    polygonOffsetUnits: -1,
  })
  const markings = new T.Mesh(geometry, mat)
  markings.name = 'Pintura vial y desgaste'
  markings.receiveShadow = true
  markings.renderOrder = -6
  scene.add(markings)
  const q = sample(189.2),
    map = pavers()
  map.repeat.set(6.2, 6.91)
  const surface = new T.Mesh(
    new T.PlaneGeometry(21.25, 29.52).rotateX(-Math.PI / 2),
    new T.MeshLambertMaterial({
      map,
      polygonOffset: true,
      polygonOffsetUnits: -1,
      polygonOffsetFactor: -0.3,
    }),
  )
  surface.position.set(q.x, 0.001, q.z)
  surface.rotation.y = q.yaw
  surface.receiveShadow = true
  scene.add(surface)
  return {
    dispose() {
      for (const obj of [markings, surface]) {
        obj.removeFromParent()
        obj.geometry.dispose()
        obj.material.map.dispose()
        obj.material.dispose()
      }
    },
  }
}

// Common exposed medianeras: brick courses and grey mortar between concrete beams.
// Multiplying the map by a vertex tint gives differently weathered clay and plaster.
export const masonrySurface = () =>
  texture(
    1024,
    1024,
    (c) => {
      const r = random(57155)
      c.fillStyle = '#b9aba4'
      c.fillRect(0, 0, 1024, 1024)
      for (let j = 0; j < 48; j++)
        for (let i = -1; i < 24; i++) {
          const x = (1024 * (i + (j % 2) * 0.5)) / 24,
            y = (j * 1024) / 48
          c.fillStyle =
            'hsl(' + (18 + r() * 10) + ', ' + (5 + r() * 11) + '%, ' + (72 + r() * 22) + '%)'
          c.fillRect(x, y, 41.6, 20.1)
          c.fillStyle = '#44272019'
          c.fillRect(x, y, 41.6, 2)
          if (r() < 0.4) c.fillRect(x + r() * 30, y + r() * 8, 5 + r() * 6, 0.9)
        }
      for (const y of [0, 512]) {
        c.fillStyle = '#cbc8c4'
        c.fillRect(0, y, 1024, 32)
        c.fillStyle = '#584a4359'
        c.fillRect(0, y + 32, 1024, 3)
        c.fillRect(0, y, 1024, 1.5)
        for (let j = 0; j < 62; j++) {
          c.fillStyle = '#5440330b'
          c.fillRect(r() * 1024, y + 18, r() * 12, r() * 165)
        }
      }
      for (const x of [0, 488]) {
        c.fillStyle = '#d6d2cc'
        c.fillRect(x, 0, 32, 1024)
        c.fillStyle = '#54423830'
        c.fillRect(x + 31.5, 0, 2, 1024)
      }
      grit(c, 1024, 1024, r, 31)
    },
    true,
  )
