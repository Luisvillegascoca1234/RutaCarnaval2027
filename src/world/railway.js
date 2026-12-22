// Railway insets of Héroes del Chaco and 6 de Agosto. Four surfaces share
// the same cross-section, from the dusty yard to the asphalt by the market.
import * as T from 'three'
import { isPhone } from './gpuMemory'
import { random } from './path'

const scale = 112,
  width = 384,
  height = 1536
const sides = [-1, 1]

let gritTile = null
function getGritTile() {
  if (gritTile) return gritTile
  const cv = document.createElement('canvas')
  cv.width = cv.height = 128
  const g = cv.getContext('2d')
  const img = g.createImageData(128, 128)
  const d = img.data
  const rnd = random(98173)
  for (let i = 0; i < d.length; i += 4) {
    const v = (rnd() + rnd() - 1) * 44
    const bright = v >= 0
    d[i] = d[i + 1] = d[i + 2] = bright ? 255 : 0
    d[i + 3] = Math.min(255, Math.round(Math.abs(v) * 1.45))
  }
  g.putImageData(img, 0, 0)
  gritTile = cv
  return gritTile
}

function paving(c, id) {
  const r = random(3480 + id * 2071)
  const pick = (a) => a[Math.floor(r() * a.length)]
  const rect = (x, y, w, h, col) => {
    c.fillStyle = col
    c.fillRect(x, y, w, h)
  }
  function line(x, y, u, v, k, col) {
    c.strokeStyle = col
    c.lineWidth = k
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(u, v)
    c.stroke()
  }
  const yard = id === 0,
    pavers = id === 1,
    slabs = id === 2
  rect(-192, 0, width, height, ['#ab9d8d', '#857e76', '#948b80', '#898482'][id])
  // Concrete block paving through the Villarroel intersection and along
  // long stretches of the old line. Stagger joints and bevel each block.
  if (pavers) {
    for (let j = -1; j < 86; j++)
      for (let i = -8; i <= 7; i++) {
        const x = (i + (j % 2) * 0.5) * 28,
          y = j * 18
        const v = pick(['#928a82', '#98928c', '#9e958a', '#99918a', '#908782'])
        rect(x + 1, y + 1, 27, 17, v)
        rect(x + 2, y + 2, 25, 1, '#ffe0be62')
        rect(x + 1, y + 1, 1, 16, '#f5edcc56')
        rect(x + 27, y, 1, 18, '#3c2f2767')
        rect(x + 1, y + 17, 26, 1, '#412d255c')
      }
  }
  if (slabs) {
    for (let i = 0; i < 16; i++) {
      const y = i * 96
      rect(-48, y + 1, 96, 94, pick(['#968c82', '#978e84', '#a59d8f', '#998f81']))
      line(-49, y, 48, y, 2, '#56483b')
      line(-48, y + 2, 48, y + 2, 1.2, '#ded1bb')
      for (let x = -45; x <= 44; x += 6) rect(x, y + 4, 2, 87, '#68554230')
    }
  }
  if (yard) {
    for (let j = 0; j < 16; j++) {
      const y = 96 * j
      rect(-105, y + 2, 209, 24, '#64493835')
      for (let k = 0; k < 5; k++) rect(-100 + r() * 70, y + r() * 16, 83 + r() * 40, 1, '#4836264a')
    }
  }
  // Irregular stains, repair patches and fine fissures in tar and concrete.
  for (let i = 0; i < 590; i++) {
    const x = r() * width - 192,
      y = r() * height,
      k = r() * 63 + 5
    const g = c.createRadialGradient(x, y, 0, x, y, k)
    g.addColorStop(0, r() < 0.48 ? '#4838313a' : '#ecd7b331')
    g.addColorStop(1, '#b6986500')
    rect(x - k, y - k, 2 * k, 2 * k, g)
  }
  for (let i = 0; i < 25; i++) {
    let x = r() * 264 - 132,
      y = r() * height
    const a = r() * 9 - 4.5
    for (let k = 0; k < 13; k++) {
      const u = x + a + r() * 7 - 3.5,
        v = y + r() * 8
      line(x, y, u, v, 1.5, '#321d1a73')
      line(x, y + 1, u, v + 1, 0.8, '#ebceac48')
      x = u
      y = v
    }
  }
  for (const side of sides) {
    const rail = side * scale * 0.52
    // Broken stone and sand occupy wider bands near the warehouse. In the
    // carriageway, runnels of darker patches follow the flangeway.
    for (let j = 0; j < height; j += 2) {
      const erosion = 3 * Math.sin(j * 0.017) + 4 * Math.sin(j * 0.048) + r() * 9
      const d = yard ? 21 : 9
      rect(rail - d - erosion * 0.42, j, 2 * d + erosion, 2.4, yard ? '#7a533132' : '#41281e57')
    }
    for (let i = 0; i < 1900; i++) {
      const k = 0.7 + r() * 4,
        x = rail + side * (r() - 0.33) * (yard ? 72 : 35),
        y = r() * height
      rect(x, y, k, k * 0.87, '#34251e68')
      rect(x - 1, y - 1, k, k * 0.61, pick(['#847060', '#7c6b5c', '#ae9781', '#cfb79b', '#c5b29a']))
    }
    const g = c.createLinearGradient(rail - 16, 0, rail + 16, 0)
    for (const [u, col] of [
      [0, '#481f0c00'],
      [0.26, '#65371f55'],
      [0.39, '#2a1a1499'],
      [0.64, '#38271e9a'],
      [1, '#35190b00'],
    ])
      g.addColorStop(u, col)
    rect(rail - 16, 0, 32, height, g)
    rect(rail - 3, 0, 6, height, '#554335')
    rect(rail - 2, 0, 4, height, '#837b71')
    rect(rail - 0.5, 0, 1, height, '#ada797')
    for (let i = 0; i < 760; i++)
      rect(rail + r() * 7 - 3.5, r() * height, 0.9, r() * 18, r() < 0.5 ? '#5143355e' : '#e8d7bf3f')
    // Plates and small bolt heads visible at exposed ties.
    if (yard || slabs)
      for (let i = 0; i < 16; i++) {
        const y = i * 96 + 9
        if (!yard && r() < 0.79) continue
        rect(rail - 11, y, 22, 9, '#624d3ee0')
        for (const x of [rail - 8, rail + 6]) {
          rect(x, y + 3, 4, 5, '#412e24')
          rect(x, y + 2, 3, 3, '#b69e80')
        }
      }
  }
  // Blend the worn perimeter into the existing asphalt using GPU-accelerated
  // compositing instead of per-pixel getImageData/putImageData readbacks.
  const pat = c.createPattern(getGritTile(), 'repeat')
  if (pat) {
    c.fillStyle = pat
    c.fillRect(-width / 2, 0, width, height)
  }
  const core = yard ? 95 : pavers ? 111 : slabs ? 77 : 68
  const fade = yard || pavers ? 61 : 41
  const halfW = width / 2
  c.save()
  c.globalCompositeOperation = 'destination-in'
  for (let y = 0; y < height; y += 4) {
    const sv = 4 * Math.sin(y * 0.012) + 2 * Math.cos(y * 0.118) + r() * 13
    const inner = Math.min(halfW - 1, Math.max(8, core + sv))
    const outer = Math.min(halfW, inner + fade)
    const g = c.createLinearGradient(-halfW, 0, halfW, 0)
    const oL = Math.max(0, (halfW - outer) / width)
    const iL = Math.max(oL, (halfW - inner) / width)
    const iR = Math.min(1, (halfW + inner) / width)
    const oR = Math.min(1, (halfW + outer) / width)
    const mL = (oL + iL) * 0.5
    const mR = (iR + oR) * 0.5
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(oL, 'rgba(0,0,0,0)')
    g.addColorStop(mL, 'rgba(0,0,0,0.44)')
    g.addColorStop(iL, 'rgba(0,0,0,1)')
    g.addColorStop(iR, 'rgba(0,0,0,1)')
    g.addColorStop(mR, 'rgba(0,0,0,0.44)')
    g.addColorStop(oR, 'rgba(0,0,0,0)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    c.fillStyle = g
    c.fillRect(-halfW, y, width, 4)
  }
  c.restore()
}

const crossings = [177, 280, 401, 536, 646, 732, 870, 989, 1061, 1180, 1272, 1440]

function surfaceAt(segment, z, section) {
  if (segment === 1) return 0
  if (segment === 2) return 1
  if (segment <= 4) return 2
  if (crossings.some((v) => Math.abs(z - v) < 10)) return 3
  if (z < 529) return 1
  if (z < 645) return 2
  if (z < 810) return 3
  if (z < 1000) return 1
  if (z < 1150) return 3
  return section % 5 === 0 ? 1 : 2
}

export function railway(track) {
  const texScale = isPhone() ? 0.5 : 1
  const canvas = document.createElement('canvas')
  canvas.width = width * 4 * texScale
  canvas.height = height * texScale
  const c = canvas.getContext('2d')
  if (texScale !== 1) c.scale(texScale, texScale)
  for (let i = 0; i < 4; i++) {
    c.save()
    c.translate(width * (i + 0.5), 0)
    c.beginPath()
    c.rect(-width / 2, 0, width, height)
    c.clip()
    paving(c, i)
    c.restore()
  }
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.wrapT = T.RepeatWrapping
  tex.anisotropy = 6
  const material = new T.MeshLambertMaterial({
    map: tex,
    vertexColors: true,
    transparent: true,
    alphaTest: 0.04,
  })
  const angles = track.map(([x, z], i) => (i ? Math.atan2(x - track[i - 1][0], z - track[i - 1][1]) : 0))
  // Rolled iron with a dark groove alongside the polished crown. The outside
  // shoulder is only millimetres above the road. No physical obstacle is added.
  const half = [
    [0, 0.009, 1.03],
    [0.399, 0.009, 1],
    [0.421, 0.016, 1.03],
    [0.447, 0.012, 0.87],
    [0.456, 0.005, 0.6],
    [0.487, 0.005, 0.56],
    [0.49, 0.023, 0.49],
    [0.494, 0.033, 1.04],
    [0.505, 0.037, 1.25],
    [0.531, 0.037, 1.15],
    [0.546, 0.031, 0.91],
    [0.552, 0.007, 0.65],
    [0.571, 0.009, 0.69],
    [0.591, 0.012, 0.93],
    [0.651, 0.01, 1.02],
    [0.88, 0.009, 1],
    [1.65, 0.006, 1],
  ]
  const section = half
    .slice(1)
    .reverse()
    .map(([x, y, k]) => [-x, y, k])
    .concat(half)
  const makeSegment = (i, d) => {
    const positions = [],
      colors = [],
      indices = [],
      uv = []
    const count = section.length
    const from = i === 1 ? 0 : Math.tan((angles[i] - angles[i - 1]) * 0.5)
    const to = i === track.length - 1 ? 0 : Math.tan((angles[i] - angles[i + 1]) * 0.5)
    const pieces = Math.max(1, Math.round(d / 14))
    for (let j = 0; j < pieces; j++) {
      const t = (j + 0.5) / pieces
      const z = track[i - 1][1] * (1 - t) + track[i][1] * t
      const tile = surfaceAt(i, z, j)
      const start = positions.length / 3
      for (let row = 0; row < 2; row++) {
        const q = (j + row) / pieces
        const offset = q === 0 ? from : q === 1 ? to : 0
        for (const [x, y, shade] of section) {
          positions.push(x, y, d * (q - 0.5) + x * offset)
          colors.push(shade, shade, shade)
          uv.push((tile + 0.5 + (x * scale) / width) / 4, row)
        }
      }
      for (let a = 0; a < count - 1; a++) {
        const k = start + a
        indices.push(k, k + count, k + 1, k + 1, k + count, k + count + 1)
      }
    }
    const g = new T.BufferGeometry()
    g.setIndex(indices)
    g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    g.computeVertexNormals()
    const mesh = new T.Mesh(g, material)
    mesh.receiveShadow = true
    return mesh
  }
  makeSegment.dispose = () => {
    tex.dispose()
    material.dispose()
  }
  return makeSegment
}
