import * as T from 'three'
import { clamp, random } from './path'
import { smooth, noise, rockMap, erosion } from './altiplano'
import { neighbourhoods } from './terraces'
import { atmospheric, cityHorizon } from './oruroHorizon'
import { bench, onAscent, createAscents } from './ascents'
import { vaguadaPetot } from './cuestaPetot'
import { enEscalinataPetot } from './petotSurSubida'

// Projected OpenStreetMap summit positions (metres). Heights, ravines and
// individual hillside dwellings are artistic estimates from the street views.
// Use the same tessellation for the mesh and the walking surface at the shrine.
const { min, max, abs, sin, cos, hypot, floor } = Math
function relief(x0, z0, stride, n, m, fn) {
  const cols = n + 1
  const values = new Float32Array(cols * (m + 1))
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const h = fn(x0 + stride * i, z0 + stride * j, i, j)
      const fade = smooth((min(j, i, n - i, m - j) * stride) / 42)
      values[j * cols + i] = max(0, h * fade)
    }
  function at(x, z) {
    const u = (x - x0) / stride,
      v = (z - z0) / stride
    if (u < 0 || u >= n || v < 0 || v >= m) return 0
    const ix = floor(u),
      iz = floor(v),
      a = u - ix,
      b = v - iz
    const k = ix + iz * cols
    return a + b < 1
      ? values[k] * (1 - a - b) + values[k + 1] * a + values[k + cols] * b
      : values[k + cols + 1] * (a + b - 1) + values[k + cols] * (1 - a) + values[k + 1] * (1 - b)
  }
  return { x0, z0, stride, n, m, cols, values, at }
}

let galloCache = null
function getGallo() {
  if (galloCache) return galloCache
  galloCache = relief(-2190, 444, 5, 146, 174, (x, z) => {
    // Keep the foot of the slope behind the sanctuary and the atrium.
    const edge = min(
      -1486 - x,
      -1486 - x - max(z - 891, 0) * 0.477,
      946 - z - (x + 1512) * 0.495,
      987 - z - (x + 1595) * 0.192,
      z - 615,
    )
    const spur = min(140 - hypot((x + 1694) * 0.585, (z - 799) * 0.553), edge * 0.748)
    // The longer shoulder appears between the façades of Adolfo Mier.
    const shoulder = min(
      151 - hypot((x + 1867) * 0.368, (z - 754) * 0.342),
      (-x - 1622 - max(0, z - 1010) * 0.363) * 0.574,
    )
    const pass = 103 - hypot((x + 2021) * 0.312, (z - 613) * 0.286)
    const h = max(0, spur, shoulder, pass)
    const u = z - 821 + 0.42 * (x + 1664) + noise(x / 41, z / 33) * 8
    const cleft = 11 * Math.exp((-u * u) / 170)
    // From Adolfo Mier the bare shoulder rises towards the north. Use a
    // continuous shoulder instead of a second peak over the uppermost houses.
    const flank = smooth((-x - 1651) / 115) * smooth((z - 745) / 82)
    return bench(x, z, h + smooth(h / 19) * (erosion(x, z) * (1 - 0.77 * flank) - cleft * (1 - flank)))
  })
  return galloCache
}
export function hillFloor(x, z) {
  if (x < -2190 || x >= -1460 || z < 444 || z >= 1314) return 0
  return getGallo().at(x, z)
}

const pieKaluyo = [
  [0, -850], [200, -862], [385, -866], [402, -899], [520, -899],
  [560, -926], [596, -950], [625, -985], [690, -1010],
]
function westernRange() {
  const santa = relief(-2040, 1320, 9, 99, 99, (x, z) => {
    const dx = x + 1628.34,
      dz = z - 1773.2
    // Keep the pedestal of the Virgen on a level crown. The mapped peak
    // itself is slightly to the east of the monument.
    const radial = hypot(dx, dz)
    const shoulder = 132 - hypot((x + 1580) * 0.503, (z - 1769) * 0.481)
    const flank = max(
      159.99 - max(0, hypot(dx * 0.469, dz * 0.436) - 8),
      shoulder,
      86 - hypot((dx + 143) * 0.33, (dz + 69) * 0.312),
      72 - hypot((dx - 129) * 0.419, (dz - 64) * 0.318),
    )
    const h = min(flank, (z - 1351) * 0.62, (-x - 1198) * 0.479)
    return min(
      159.96,
      h +
        smooth(h / 35) *
          smooth((radial - 18) / 56) *
          (erosion(x, z) * 1.4 + 9 * noise(dx / 69, dz / 76) - abs(9 * noise(dx / 39, dz / 94))),
    )
  })
  // Falda oriental sobre la Washington. El pie sigue las casas del lado
  // alto de la calle y la ladera sube hasta la avenida Panorámica. La misma
  // forma se descuenta en scripts/relieve.py al preparar el suelo.
  const falda = (x, z) => {
    let i = 1
    while (i < pieKaluyo.length - 1 && z > pieKaluyo[i][0]) i++
    const [a, b] = pieKaluyo[i - 1], [c, d] = pieKaluyo[i]
    const e = b + (d - b) * clamp((z - a) / (c - a), 0, 1) - x
    return min(e * 0.62, e * 0.3 + 8, (604 - z) * 0.47 - max(0, -1010 - x) * 0.35, 64)
  }
  const kaluyo = relief(-1800, 50, 10, 99, 68, (x, z) => {
    const h = max(
      138 - hypot((x + 1343) * 0.44, (z - 414) * 0.46),
      124 - hypot((x + 1162) * 0.543, (z - 325) * 0.514),
      103 - hypot((x + 1557) * 0.426, (z - 331) * 0.39),
    )
    // Caro sigue al oeste de Petot con casas a los dos lados: el pie queda
    // detrás de su acera norte. Pendientes ajustadas a Copernicus GLO-30.
    const d = (674.46 + 0.341 * (x + 1190.25) - z) * 0.9465 - 14
    const foot = max(d * 0.34 + max(0, d - 62) * 0.5, (-1395 - x) * 0.25)
    const low = min(h, foot)
    return min(max(min(low, (690 - z) * 0.52) + smooth(low / 35) * erosion(x, z), falda(x, z)), vaguadaPetot(x, z))
  })
  const rubiales = relief(-3050, -745, 22, 61, 151, (x, z) => {
    const flank = max(
      197 - hypot((x + 2037) * 0.524, (z - 553) * 0.347),
      186 - hypot((x + 2324) * 0.321, (z - 1232) * 0.229),
      156 - hypot((x + 2269) * 0.31, (z - 1838) * 0.23),
      145 + noise(x / 235, z / 219) * 64 - abs(x + 2380) * 0.318,
    )
    return min(flank, (-x - 1838) * 0.39) + 2 * erosion(x, z) + 16 * noise(x / 66, z / 96)
  })
  return [santa, kaluyo, rubiales]
}

function crags(field, mat, detail) {
  const { x0, z0, stride, n, m, cols, values } = field
  const positions = [],
    colors = [],
    uv = [],
    index = []
  const tint = new T.Color()
  const pale = new T.Color(0xdabb91),
    dark = new T.Color(0x504136),
    blue = new T.Color(0x8a8387)
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const x = x0 + i * stride,
        z = z0 + j * stride,
        k = j * cols + i,
        h = values[k]
      positions.push(x, h || -0.45, z)
      const v = noise(x / 49, z / 44)
      uv.push((x + z * 0.31) / 77, (z - x * 0.283 + h * 0.726) / 64)
      const valley = clamp(
        (values[k + 1] + values[k - 1] + values[k + cols] + values[k - cols] - 4 * h) / stride || 0,
        -1.1,
        1.6,
      )
      const band = abs(noise(x / 29 + v * 0.27, z / 15 + h * 0.027))
      const light = clamp(
        0.47 +
          0.23 * noise(x * 0.182, z * 0.22) +
          0.29 * v +
          0.38 * noise(x / 12, z / 18) +
          0.11 * sin(z * 0.73 + h * 0.9) -
          0.46 * valley -
          0.21 * smooth((0.22 - band) * 8),
        0.01,
        0.98,
      )
      tint.copy(dark).lerp(pale, light)
      if (!detail) tint.lerp(blue, 0.56)
      colors.push(tint.r, tint.g, tint.b)
      if (i < n && j < m && (h || values[k + 1] || values[k + cols] || values[k + cols + 1]))
        index.push(k, k + cols, k + 1, k + 1, k + cols, k + cols + 1)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(index)
  g.computeVertexNormals()
  return new T.Mesh(g, mat)
}

export function createHill(scene, masonry, { progressive = false } = {}) {
  const root = new T.Group()
  scene.add(root)
  const homes = []
  let built = false

  function ensureBuilt() {
    if (built) return
    built = true
    const gallo = getGallo()
    const r = random(76848)
    const residential = neighbourhoods()
    const [santa, kaluyo, rubiales] = westernRange()
    const stone = rockMap()
    const mat = atmospheric(new T.MeshLambertMaterial({ vertexColors: true, map: stone }), true)
    root.add(cityHorizon())
    for (const field of [gallo, santa, kaluyo, rubiales]) root.add(crags(field, mat, field !== rubiales))
    const rocks = masonry()
    const tones = [0x735d48, 0xbc9775, 0xaf8868, 0x846a53, 0xd0ac8d, 0xae9382]
    for (const field of [gallo, santa]) {
      const { x0, z0, n, m, stride } = field
      for (let i = 0; i < 680; i++) {
        const x = x0 + r() * stride * n,
          z = z0 + r() * stride * m
        const h = field.at(x, z)
        if (field === gallo && onAscent(x, z, 10)) continue
        if (h < 13 || h > 153 || noise(x / 18, z / 24) < -0.22) continue
        const size = 0.55 + r() * (h < 38 ? 1.12 : 2.18)
        rocks.orb(
          tones[floor(r() * tones.length)],
          x,
          h - size * 0.27,
          z,
          size,
          size * (0.51 + r() * 0.97),
          size * 1.23,
          0.1,
          r() * 6,
          r() * 0.76,
        )
      }
    }
    const roads = createAscents(gallo, residential, rocks)
    // Long sightline from the centre, beyond the walking network. Break up
    // the bright paving with parked cars, clear of intersections and landings.
    for (const [t, side, body, van] of [
      [12, -1, 0xb2bbb7, 0],
      [19, 1, 0x953b32, 0],
      [25, -1, 0xe4e0d3, 1],
      [39, 1, 0x585450, 1],
      [48, -1, 0x863e32, 0],
      [53, 1, 0xcbdacf, 0],
      [82, -1, 0x765042, 0],
      [92, 1, 0x375473, 1],
      [103, 1, 0xe1c798, 0],
      [117, -1, 0x903831, 0],
    ]) {
      const x = -1574 - t
      const axis = (u) => 973 - u * 0.314 - 0.0054 * max(u - 104.52, 0) ** 2
      const z = axis(t) + side * 2.51
      const y = gallo.at(x, z) + 0.106
      const slope = (axis(t - 2) - axis(t + 2)) * 0.25
      const yaw = Math.atan2(1, slope)
      const pitch = Math.atan2(
        gallo.at(x - 2, z - 2 * slope) - gallo.at(x + 2, z + 2 * slope),
        4 * hypot(1, slope),
      )
      const box = (color, u, h, d, w, k, l) => {
        const f = d * cos(pitch) + h * sin(pitch)
        rocks.box(
          color,
          x + u * cos(yaw) + f * sin(yaw),
          y + h * cos(pitch) - d * sin(pitch),
          z - u * sin(yaw) + f * cos(yaw),
          w,
          k,
          l,
          pitch,
          yaw,
        )
      }
      box(0x564536, 0, 0.025, 0, 2.16, 0.042, 4.69)
      box(0x2c2723, 0, 0.217, 0, 1.792, 0.395, 3.88)
      box(body, 0, 0.676, 0, 1.89, 0.689, 4.32)
      box(0x303537, 0, 1.271 + van * 0.143, -0.14, 1.763, 0.561 + van * 0.298, 2.61 + van * 0.887)
      box(body, 0, 1.578 + van * 0.291, -0.14, 1.767, 0.123, 2.604 + van * 0.866)
      box(0x443e37, 0, 0.681, 2.16, 0.84, 0.33, 0.071)
      for (const s of [-1, 1]) {
        box(0xf2debb, s * 0.643, 0.779, 2.167, 0.428, 0.225, 0.069)
        box(0xab2d20, s * 0.657, 0.756, -2.159, 0.461, 0.287, 0.085)
        box(body, s * 0.849, 1.281 + van * 0.14, -0.12, 0.082, 0.62 + van * 0.28, 0.082)
      }
    }
    atmospheric(roads.material)
    root.add(roads, rocks.mesh(atmospheric(new T.MeshLambertMaterial({ vertexColors: true }))))

    // Build rows on the break of slope, with gaps for stairs and dirt paths.
    function terrace(field, x, z, angle, cap, walk = false) {
      if (field === gallo && onAscent(x, z, 19)) return
      const y = field.at(x, z)
      if (y < 5 || y > cap || r() < 0.177) return
      const w = 7.42 + r() * 3.16,
        d = 6.9 + r() * 2.59
      const floors = r() < 0.49 ? 1 : r() < 0.84 ? 2 : 3
      if (field === santa && enEscalinataPetot(x, z)) return
      residential.house(x, z, y + 0.72, d, w, 3.06 * floors, angle, floors)
      if (walk) homes.push({ x, z, w: w / 2 + 0.18, d: d / 2 + 0.18 })
    }
    // East-facing blocks behind the church. Reduce density at the crest and
    // leave bare rock either side of the diagonal drainage channel.
    for (let j = 0; j < 42; j++)
      for (let i = 0; i < 20; i++) {
        if (j % 8 === 7) continue
        const x = -1495 - i * 13.1 + r() * 2.4,
          z = 638 + j * 11.88 + r() * 1.6
        if (abs(z - 821 + 0.42 * (x + 1664)) < 9 || (x < -1696 && z < 911)) continue
        const cap = 71 + 12 * noise(x * 0.018, z * 0.013) + 11 * smooth((z - 873) / 92)
        terrace(gallo, x, z, 0, cap, true)
      }
    for (let j = 0; j < 19; j++)
      for (let i = 0; i < 37; i++) {
        const x = -1465 - i * 12.73 + r() * 2.51,
          z = 1000 + j * 14.2 + r() * 2.72
        if (x > -1761 || abs(j - i * 0.45) < 1) continue
        terrace(gallo, x, z, 1.49, 68)
      }
    // Staggered tiers between the switchback on Mier and the bare ridge.
    // Keep the upper skyline clear as in the viewpoints at 766 and 1167.
    for (let i = 0; i < 11; i++)
      for (let j = 0; j < 18; j++) {
        const x = -1705 - i * 10.9 + r() * 1.7
        const z = 808 + j * 10.88 + 0.19 * (x + 1705) + r() * 1.25
        if ((z > 910 && x > -1761) || z >= 995 || Math.abs(z - 819 + (x + 1664) * 0.42) < 5) continue
        const cap = 58 + 7 * noise(i / 3, j / 4) + 3 * sin(j + i * 0.84)
        terrace(gallo, x, z, 0.11 + 0.18 * sin(j * 0.45), cap)
      }
    for (let j = 0; j < 21; j++)
      for (let i = 0; i < 52; i++) {
        const x = -1190 - i * 12.61 + r() * 2,
          z = 1388 + j * 12.42 + r() * 2
        if (j % 9 === 4 || abs(i - 1.12 * j - 5) < 1.6 || abs(i - j * 0.35 - 32) < 1.31) continue
        terrace(santa, x, z, -1.48 + 0.27 * sin(i * 0.137), 93 + 14 * sin(i * 0.59))
      }
    for (let j = 0; j < 17; j++)
      for (let i = 0; i < 49; i++) {
        const x = -950 - i * 13.23 + r() * 3,
          z = 654 - j * 13.4 + r() * 2
        if (i % 10 === 1 || abs(i - 0.88 * j - 19) < 1.58) continue
        terrace(kaluyo, x, z, 1.43 + 0.078 * j, 68 + 8 * noise(i / 4, j / 3))
      }
    // Hileras entre la Washington y la avenida Panorámica, de cara al llano.
    for (let j = 0; j < 27; j++)
      for (let i = 0; i < 4; i++) {
        const z = 216 + j * 13.7 + r() * 2.4, x = -908 - i * 13.9 - r() * 2.2 - max(0, z - 520) * 0.55
        if (j % 7 === 6) continue
        terrace(kaluyo, x, z, 0.06 * sin(j), 40)
      }
    const village = residential.mesh()
    atmospheric(village.material)
    root.add(village)
  }

  return {
    ensureBuilt,
    isBuilt: () => built,
    blocked(x, z) {
      if (x >= -1486) return false
      ensureBuilt()
      return homes.some((h) => abs(h.x - x) < h.d && abs(h.z - z) < h.w)
    },
    dispose() {
      scene.remove(root)
      if (!built) return
      const materials = new Set()
      for (const mesh of root.children) {
        mesh.geometry.dispose()
        materials.add(mesh.material)
      }
      for (const m of materials) {
        m.map?.dispose()
        m.dispose()
      }
    },
  }
}
