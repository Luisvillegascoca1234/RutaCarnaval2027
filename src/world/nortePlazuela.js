import * as T from 'three'
import { jardin } from './jardinJacha'
import { nearest } from './path'
// Plazuela Jacha Flores between the tracks and the western carriageway.
// Origin at the mapped pedestal. The plinth, hedge and lamps are static.
const { sin, cos, PI } = Math
const blue = 0x2c5282,
  bronze = 0x756044,
  lit = 0x997948,
  black = 0x2f312d,
  red = 0x9a4b38,
  trim = 0xe6d5af
const sides = [-1, 1]

// Red steel poles alongside the tracks of Héroes del Chaco, up to Villarroel.
// The 6 de Agosto keeps its roadway clear: its light comes from the kerb poles.
export function railLamps(track, add) {
  const marks = [0, 30, 62, 96, 124, 155]
  const lamps = []
  for (const z of marks) {
    const j = track.findIndex((p) => p[1] > z)
    const [a, b] = track[j - 1],
      [u, v] = track[j]
    const x = a + ((u - a) * (z - b)) / (v - b)
    const yaw = Math.atan2(u - a, v - b)
    const offsets = sides.map((s) => {
      const X = x + s * 1.406 * cos(yaw),
        Z = z - s * 1.406 * sin(yaw)
      return { x: X, z: Z, d: nearest(X, Z).dist }
    })
    // Keep at least 1.25 metres clear to either side of the path.
    const point = offsets.find((p) => p.d > 1.48)
    if (!point) continue
    lamps.push(
      add(point, yaw, ({ box, round, beam }) => {
        const paint = 0xad332c,
          y = 7.438
        round(paint, 0, y * 0.5, 0, 0.087, y, 0.047, 7)
        round(0x867664, 0, 0.164, 0, 0.141, 0.326, 0.133)
        for (const h of [0.36, 1.26, 1.423, y - 0.727])
          round(h < 2 ? 0xe4dcca : 0x565656, 0, h, 0, 0.098, 0.081)
        beam(paint, [0, y - 0.437, 0], [0.761, y - 0.197, 0], 0.039)
        box(0x695f53, 0.849, y - 0.17, 0, 0.599, 0.131, 0.219, 0, 0, 0.191)
        box(0xe3e0c8, 0.869, y - 0.236, 0, 0.508, 0.046, 0.192, 0, 0, 0.191)
      }),
    )
  }
  return lamps
}

function pedestal({ round, orb, beam, box }) {
  for (const [height, radius, depth, top, c] of [
    [0.25, 2.03, 0.264, 2.03, blue],
    [0.566, 1.927, 0.37, 1.566, bronze],
    [0.953, 1.571, 0.416, 1.31, blue],
    [1.828, 1.272, 1.347, 1.272, black],
    [2.599, 1.319, 0.2, 1.319, blue],
    [2.768, 1.208, 0.159, 1.282, lit],
    [2.944, 1.324, 0.177, 1.324, blue],
    [3.138, 1.21, 0.189, 1.281, lit],
    [3.32, 1.324, 0.17, 1.324, blue],
    [3.495, 1.246, 0.198, 1.283, lit],
    [3.725, 1.351, 0.263, 1.351, blue],
  ])
    round(c, 0, height, 0, radius, depth, top, 18)
  for (let j = 0; j < 9; j++) {
    const a = (j * PI * 2) / 9,
      x = sin(a),
      z = cos(a)
    box(0x584931, x * 1.216, 1.813, z * 1.216, 0.787, 1.204, 0.085, 0, a)
    box(black, x * 1.259, 1.813, z * 1.259, 0.725, 1.126, 0.06, 0, a)
    for (let k = 0; k < 6; k++)
      box(
        0x75634e,
        x * 1.292,
        2.137 - k * 0.104,
        z * 1.292,
        k === 0 ? 0.414 : 0.573,
        0.013,
        0.014,
        0,
        a,
      )
    orb(lit, x * 1.497, 0.97, z * 1.497, 0.115, 0.134, 0.079, 0, a)
  }
  // The bronze group with its drum-shaped base, carved masks, poncho and raised hat.
  round(bronze, 0, 4.561, 0, 0.61, 1.49, 0.577, 11)
  for (const a of [-1.45, 0, 1.45, PI]) {
    const x = sin(a) * 0.556,
      z = cos(a) * 0.556
    orb(0x66563c, x, 4.882, z, 0.349, 0.433, 0.221, 0, a)
    for (const s of sides) {
      const u = x + s * 0.116 * cos(a) + 0.154 * sin(a),
        v = z - s * 0.116 * sin(a) + 0.154 * cos(a)
      orb(0x9d8055, u, 4.961, v, 0.11, 0.072, 0.041, 0, a)
    }
  }
  for (const s of sides) {
    const x = s < 0 ? -0.546 : 0.268
    beam(bronze, [x, 4.061, 0.454], [x, 4.868, 0.654], 0.191, 8)
    orb(0x594832, x, 4.007, 0.618, 0.221, 0.143, 0.311)
    beam(bronze, [x, 4.841, 0.642], [s * 0.232, 5.62, 0.114], 0.238, 9)
  }
  // Tapered folds on the mantle spread between the extended arms.
  for (let i = -8; i <= 8; i++) {
    const x = i * 0.098,
      y = 6.665 - 0.22 * x
    beam(
      i % 3 === 0 ? 0x796444 : bronze,
      [x * 1.03, 5.476 - 0.067 * cos(i * 1.637), 0.186],
      [x * 0.764, y, 0.11],
      0.143,
      7,
    )
  }
  orb(bronze, 0, 6.187, 0.056, 0.616, 0.833, 0.409)
  for (let i = -3; i <= 3; i++)
    beam(i % 2 ? 0x66523b : 0x89704d, [i * 0.126, 5.469, 0.349], [i * 0.086, 6.512, 0.341], 0.069)
  beam(bronze, [-0.451, 6.629, 0], [-1.014, 6.978, -0.001], 0.208, 9)
  beam(bronze, [-1.014, 6.978, -0.001], [-1.291, 7.621, 0.201], 0.156, 9)
  orb(bronze, -1.304, 7.597, 0.2, 0.138, 0.16, 0.151)
  beam(0x5e513b, [-1.312, 7.603, 0.21], [-1.24, 7.852, 0.168], 0.094)
  orb(0x645036, -1.214, 7.952, 0.18, 0.366, 0.101, 0.317, 0, 0, -0.659)
  orb(0x5c4b36, -1.169, 8.046, 0.18, 0.217, 0.146, 0.225, 0, 0, -0.659)
  beam(bronze, [0.463, 6.424, 0.03], [0.852, 6.172, 0.057], 0.217, 8)
  beam(bronze, [0.852, 6.172, 0.057], [1.036, 6.582, 0.405], 0.133, 9)
  orb(bronze, 1.034, 6.597, 0.438, 0.128, 0.12, 0.141)
  box(black, 1.102, 6.742, 0.476, 0.34, 0.057, 0.415, -0.451, 0.22, 0.276)
  round(bronze, 0, 6.726, 0.084, 0.14, 0.313)
  orb(0x846b48, 0, 6.999, 0.121, 0.245, 0.298, 0.239)
  orb(bronze, 0, 6.989, 0.333, 0.059, 0.087, 0.069)
  for (const s of sides) orb(0x5a4938, s * 0.092, 7.057, 0.307, 0.054, 0.025, 0.034)
  round(0x5c4936, 0, 7.236, 0.127, 0.404, 0.065, 0.421, 17)
  round(bronze, 0, 7.359, 0.127, 0.249, 0.195, 0.172, 11)
}

export function estacionJacha(b, block) {
  const { box, orb, round, beam } = b
  pedestal(b)
  block(0, 0, 2.047)
  box(0xb88771, 0, 0.087, 1.462, 5.879, 0.096, 8.152)
  for (const z of [4.797, 5.15, 5.508]) box(trim, 0, 0.153, z, 4.792, 0.052, 0.157)
  const lamp = (x, z) => {
    round(black, x, 2.308, z, 0.058, 4.446, 0.047)
    round(black, x, 0.33, z, 0.165, 0.526, 0.087)
    round(black, x, 4.492, z, 0.091, 0.178, 0.144)
    orb(0xede7d5, x, 4.813, z, 0.257, 0.266, 0.261)
    block(x, z, 0.255)
  }
  const greenery = (x, z, scale) => {
    round(0x766b48, x, 0.446 * scale, z, 0.066 * scale, 0.782 * scale)
    for (let i = 0; i < 11; i++) {
      const a = i * 2.399
      orb(
        i % 3 ? 0x56663e : 0x647441,
        x + cos(a) * 0.208 * scale,
        1.035 * scale,
        z + sin(a) * 0.208 * scale,
        0.141 * scale,
        0.482 * scale,
        0.115 * scale,
        0,
        -a,
        0.799,
      )
    }
  }
  const planter = (x, z, width, len) => {
    box(0x8a9956, x, 0.132, z, width, 0.175, len)
    for (const s of sides) {
      const a = x + (s * width) / 2
      box(red, a, 0.203, z, 0.185, 0.332, len)
      box(trim, a, 0.389, z, 0.275, 0.068, len + 0.18)
      for (const y of [0.449, 0.911]) box(0xb8a995, a, y, z, 0.027, 0.021, len)
      const n = Math.floor(len / 0.635)
      for (let i = 0; i < n; i++) {
        const v = z - len / 2 + (i * len) / n
        box(0x998e78, a, 0.68, v, 0.024, 0.569, 0.027)
        beam(0xbdac87, [a, 0.911, v], [a, 1.076, v + 0.306], 0.014, 4)
        beam(0xbdac87, [a, 1.076, v + 0.306], [a, 0.911, v + len / n], 0.014, 4)
      }
      const v = z + (s * len) / 2
      box(red, x, 0.207, v, width, 0.314, 0.183)
      box(trim, x, 0.383, v, width + 0.169, 0.076, 0.281)
      block(x, v, width * 0.44)
    }
    for (let j = -len * 0.41; j < len * 0.48; j += 3.452) {
      greenery(x, z + j, 0.682 + 0.126 * sin(j))
      block(x, z + j, width * 0.47)
    }
  }
  for (const s of sides) lamp(s * 2.32, -1.97)
  jardin(b, block, lamp)
  for (const z of [-10, -34]) {
    const k = -z * 0.179
    lamp(k, z)
    lamp(-2.156, z)
    planter(k * 0.69, z, 1.56, z === -10 ? 8.59 : 6.78)
  }
  for (const s of sides) greenery(s * 2.321, 1.354, 1.48)
  for (const z of [9, 17]) {
    lamp(-1.851, z)
    planter(-1.341, z, 1.266, 6.93)
  }
}

export function panelVillarroel({ box, round, beam }, block) {
  const W = Math.hypot(8.32, 5.11)
  round(0x3b3835, 0, 2.998, 0.22, 0.355, 5.813, 0.261, 12)
  round(0x887360, 0, 0.281, 0.22, 0.719, 0.455, 0.596, 12)
  box(0x524a40, 0, 7.872, 0.193, W + 0.164, 4.955, 0.285)
  for (const s of sides) box(0x71645c, 0, 7.86 + s * 2.476, 0.187, W + 0.296, 0.081, 0.447)
  for (let i = -4; i <= 4; i++) {
    const x = i * 1.094
    box(0x463b36, x, 7.875, 0.52, 0.081, 4.783, 0.224)
    beam(black, [x - 0.536, 5.471, 0.511], [x + 0.55, 10.241, 0.511], 0.037)
  }
  block(0, 0.22, 0.815)
}

export function cartelCarnavalVillarroel(holder) {
  const cv = document.createElement('canvas')
  cv.width = 512
  cv.height = 256
  const c = cv.getContext('2d')
  const g = c.createLinearGradient(0, 0, 0, 256)
  g.addColorStop(0, '#7c1624')
  g.addColorStop(1, '#221327')
  c.fillStyle = g
  c.fillRect(0, 0, 512, 256)
  c.textAlign = 'center'
  c.fillStyle = '#f6cea2'
  c.font = 'bold 62px Georgia'
  c.fillText('ORURO', 256, 76, 440)
  c.fillStyle = '#f2ede1'
  c.font = 'bold 46px Arial'
  c.fillText('CARNAVAL', 256, 132, 410)
  c.fillStyle = '#e8ab5c'
  c.font = 'bold 68px Georgia'
  c.fillText('2026', 256, 198, 380)
  c.fillStyle = '#f2ede1'
  c.font = 'bold 26px Arial'
  c.fillText('BOLIVIA', 256, 236, 320)
  const map = new T.CanvasTexture(cv)
  map.colorSpace = T.SRGBColorSpace
  const W = Math.hypot(8.32, 5.11)
  const face = new T.Mesh(
    new T.PlaneGeometry(W, 4.826),
    new T.MeshLambertMaterial({ map }),
  )
  face.position.set(0, 7.872, 0.04)
  face.rotation.y = PI
  holder.add(face)
  return () => {
    face.removeFromParent()
    face.geometry.dispose()
    map.dispose()
    face.material.dispose()
  }
}
