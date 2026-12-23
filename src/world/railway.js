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
  rect(-192, 0, width, height, ['#a39584', '#78726a', '#7c756c', '#6e6a65'][id])
  // Concrete block paving through the Villarroel intersection and along
  // long stretches of the old line. Stagger joints and bevel each block.
  if (pavers) {
    for (let j = -1; j < 86; j++)
      for (let i = -8; i <= 7; i++) {
        const x = (i + (j % 2) * 0.5) * 28,
          y = j * 18
        const v = pick(['#817a72', '#87817a', '#8d857b', '#877f77', '#7d7670'])
        rect(x + 1, y + 1, 27, 17, v)
        rect(x + 2, y + 2, 25, 1, '#f3d8b852')
        rect(x + 1, y + 1, 1, 16, '#ebe3c64a')
        rect(x + 27, y, 1, 18, '#30251e75')
        rect(x + 1, y + 17, 26, 1, '#34241e6b')
      }
  }
  if (slabs) {
    for (let i = 0; i < 16; i++) {
      const y = i * 96
      rect(-52, y + 1, 104, 94, pick(['#867e74', '#898178', '#938b7f', '#887f73']))
      line(-53, y, 52, y, 2.2, '#40352b')
      line(-52, y + 2, 52, y + 2, 1.2, '#cfc3ae')
      for (let x = -48; x <= 48; x += 6) rect(x, y + 4, 2, 87, '#58483834')
    }
  }
  if (!yard) {
    // Bordes longitudinales de la franja de hormigón embutida en el asfalto.
    for (const side of sides) {
      const edge = side * 116
      line(edge, 0, edge, height, 3.2, '#2d262188')
      line(edge - side * 2.5, 0, edge - side * 2.5, height, 1.4, '#b8ae9e48')
    }
  }
  if (yard) {
    // La tierra cubre los durmientes: de alguno asoma un canto entre los rieles.
    for (const [j, x, l] of [[2, -31, 52], [5, 6, 40], [6, -44, 28], [11, -20, 58], [14, 12, 30]]) {
      const y = 96 * j + 5
      for (let k = 0; k < 46; k++) rect(x + r() * l, y + r() * 17, 4 + r() * 22, 1 + r() * 2, r() < 0.6 ? '#5a433229' : '#8d745d38')
    }
    // Piedra menuda suelta y rodadas de tierra más clara.
    for (let i = 0; i < 2600; i++) {
      const x = r() * width - 192, y = r() * height, k = 0.8 + r() ** 4 * 4.2
      rect(x + 0.7, y + 0.8, k, k * 0.8, '#3d2c2066')
      rect(x, y, k, k * 0.8, pick(['#b5a797', '#9b8d7e', '#c7baaa', '#897b6e', '#ab9d8d']))
    }
  }
  // Irregular stains, repair patches and fine fissures in tar and concrete.
  for (let i = 0; i < 590; i++) {
    const x = r() * width - 192,
      y = r() * height,
      k = r() * 63 + 5
    const g = c.createRadialGradient(x, y, 0, x, y, k)
    g.addColorStop(0, r() < 0.48 ? '#4838313a' : yard ? '#dccfbf2b' : '#ecd7b331')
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
      const d = yard ? 11 : 9
      rect(rail - d - erosion * 0.42, j, 2 * d + erosion, 2.4, yard ? '#6d51381f' : '#41281e57')
    }
    for (let i = 0; i < (yard ? 500 : 1900); i++) {
      const k = 0.7 + r() * 4,
        x = rail + side * (r() - 0.33) * (yard ? 72 : 35),
        y = r() * height
      rect(x, y, k, k * 0.87, '#34251e68')
      rect(x - 1, y - 1, k, k * 0.61, pick(['#847060', '#7c6b5c', '#ae9781', '#cfb79b', '#c5b29a']))
    }
    const g = c.createLinearGradient(rail - 18, 0, rail + 18, 0)
    for (const [u, col] of yard ? [
      [0, '#4a2f1e00'],
      [0.3, '#4a2f1e3c'],
      [0.42, '#241711b0'],
      [0.6, '#2b1e18a0'],
      [0.72, '#4a2f1e34'],
      [1, '#32180b00'],
    ] : [
      [0, '#3a1b0c00'],
      [0.24, '#5a301a6e'],
      [0.39, '#1c1411c8'],
      [0.64, '#2b1e18bd'],
      [1, '#32180b00'],
    ])
      g.addColorStop(u, col)
    rect(rail - 18, 0, 36, height, g)
    // Canaleta interior oscura de la vía embutida y cabeza pulida del riel.
    rect(rail - side * 7.5, 0, 5.5, height, yard ? '#2e211ab0' : '#191513e6')
    rect(rail - 4.2, 0, 8.4, height, '#4d372b')
    rect(rail - 2.6, 0, 5.2, height, yard ? '#7d7167' : '#aba69c')
    rect(rail - 1.1, 0, 2.2, height, yard ? '#b3a99d' : '#dbd6cb')
    for (let i = 0; i < 760; i++)
      rect(rail + r() * 7 - 3.5, r() * height, 0.9, r() * 18, r() < 0.5 ? '#48392c68' : '#f2e6cf54')
    // Plates and small bolt heads visible at exposed ties.
    if (yard || slabs)
      for (let i = 0; i < 16; i++) {
        const y = i * 96 + 9
        if (r() < 0.79) continue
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
  const core = yard ? 84 : pavers ? 118 : slabs ? 114 : 108
  const fade = yard ? 74 : pavers ? 48 : 34
  const halfW = width / 2
  // Máscara completa en un lienzo auxiliar para aplicar destination-in una sola
  // vez (aplicarlo franja a franja borra el resto de filas).
  const maskCanvas = document.createElement('canvas')
  maskCanvas.width = width
  maskCanvas.height = height
  const mc = maskCanvas.getContext('2d')
  for (let y = 0; y < height; y += 4) {
    const sv = 4 * Math.sin(y * 0.012) + 2 * Math.cos(y * 0.118) + r() * 11
    const inner = Math.min(halfW - 1, Math.max(8, core + sv))
    const outer = Math.min(halfW, inner + fade)
    const g = mc.createLinearGradient(0, 0, width, 0)
    const oL = Math.max(0, (halfW - outer) / width)
    const iL = Math.max(oL, (halfW - inner) / width)
    const iR = Math.min(1, (halfW + inner) / width)
    const oR = Math.min(1, (halfW + outer) / width)
    const mL = (oL + iL) * 0.5
    const mR = (iR + oR) * 0.5
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(oL, 'rgba(0,0,0,0)')
    g.addColorStop(mL, 'rgba(0,0,0,0.48)')
    g.addColorStop(iL, 'rgba(0,0,0,1)')
    g.addColorStop(iR, 'rgba(0,0,0,1)')
    g.addColorStop(mR, 'rgba(0,0,0,0.48)')
    g.addColorStop(oR, 'rgba(0,0,0,0)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    mc.fillStyle = g
    mc.fillRect(0, y, width, 4)
  }
  c.save()
  c.globalCompositeOperation = 'destination-in'
  c.drawImage(maskCanvas, -halfW, 0)
  c.restore()
  maskCanvas.width = maskCanvas.height = 0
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
    polygonOffset: true,
    polygonOffsetFactor: -1.1,
    polygonOffsetUnits: -1,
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
  const buildPiece = (pts, segAngles, i, d, tileOverride = null, y0 = 0, y1 = 0) => {
    const positions = [],
      colors = [],
      indices = [],
      uv = []
    const count = section.length
    const from = i === 1 ? 0 : Math.tan((segAngles[i] - segAngles[i - 1]) * 0.5)
    const to = i === pts.length - 1 ? 0 : Math.tan((segAngles[i] - segAngles[i + 1]) * 0.5)
    const pieces = Math.max(1, Math.round(d / 14))
    for (let j = 0; j < pieces; j++) {
      const t = (j + 0.5) / pieces
      const z = pts[i - 1][1] * (1 - t) + pts[i][1] * t
      const tile = tileOverride ?? surfaceAt(i, z, j)
      const start = positions.length / 3
      for (let row = 0; row < 2; row++) {
        const q = (j + row) / pieces
        const offset = q === 0 ? from : q === 1 ? to : 0
        const dy = y0 + (y1 - y0) * q
        for (const [x, y, shade] of section) {
          positions.push(x, y + dy, d * (q - 0.5) + x * offset)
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
  const makeSegment = (i, d) => buildPiece(track, angles, i, d)
  makeSegment.segment = (pts, i, d, { tile = 0, y0 = 0, y1 = 0 } = {}) => {
    const segAngles = pts.map(([x, z], k) => (k ? Math.atan2(x - pts[k - 1][0], z - pts[k - 1][1]) : 0))
    return buildPiece(pts, segAngles, i, d, tile, y0, y1)
  }
  makeSegment.dispose = () => {
    tex.dispose()
    material.dispose()
  }
  return makeSegment
}
