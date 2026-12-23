import * as T from 'three'
import { isPhone } from './gpuMemory'
import { clamp, random } from './path'
import { smooth, noise, rockMap, erosion } from './altiplano'
import { neighbourhoods } from './terraces'
import { atmospheric, cityHorizon } from './oruroHorizon'
import { vaguadaPetot } from './cuestaPetot'
import { altitude, cerroLibre } from './grade'
import { cajaSierra, cotaSierra } from './oeste/sierra'
import { pisaCamino } from './oeste/caminos'
import { mallaLadera } from './oeste/ladera'
import { casasLadera } from './noreste/huellas'

// Projected OpenStreetMap summit positions (metres). Heights, ravines and
// individual hillside dwellings are artistic estimates from the street views.
// Use the same tessellation for the mesh and the walking surface at the shrine.
const { min, max, abs, sin, cos, hypot, floor } = Math
function relief(x0, z0, stride, n, m, fn) {
  const cols = n + 1
  const values = new Float32Array(cols * (m + 1))
  // Fuera del cerro la malla baja lo que baja su perfil, y no siempre lo mismo: así
  // corta la calle por el pie de la ladera y no por los escalones de la cuadrícula.
  const bajo = new Float32Array(cols * (m + 1)).fill(-.45)
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const x = x0 + stride * i, z = z0 + stride * j, h = fn(x, z, i, j)
      const fade = smooth((min(j, i, n - i, m - j) * stride) / 42)
      values[j * cols + i] = max(0, h * fade) * cerroLibre(x, z)
      if (h < 0) bajo[j * cols + i] = clamp(h, -6, -.05)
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
  // Cota de la malla dibujada: cada vértice sube con la rasante que tiene debajo.
  function cota(x, z) {
    const i = floor((x - x0) / stride), j = floor((z - z0) / stride)
    if (i < 0 || i >= n || j < 0 || j >= m) return -Infinity
    const a = (x - x0) / stride - i, b = (z - z0) / stride - j, k = i + j * cols
    const h = [k, k + 1, k + cols, k + cols + 1]
    if (!h.some((q) => values[q])) return -Infinity
    const y = (q, u, v) => (values[q] || bajo[q]) + altitude(x0 + (i + u) * stride, z0 + (j + v) * stride)
    return max(altitude(x, z) - .45, a + b < 1
      ? y(k, 0, 0) * (1 - a - b) + y(k + 1, 1, 0) * a + y(k + cols, 0, 1) * b
      : y(k + cols + 1, 1, 1) * (a + b - 1) + y(k + cols, 0, 1) * (1 - a) + y(k + 1, 1, 0) * (1 - b))
  }
  return { x0, z0, stride, n, m, cols, values, bajo, at, cota }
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
    return h + smooth(h / 19) * (erosion(x, z) * (1 - 0.77 * flank) - cleft * (1 - flank))
  })
  return galloCache
}
// Cordón que cierra por el oeste las calles de Caro, Bolívar y Panamericana.
let sierraCache = null
const getSierra = () => (sierraCache ??= relief(
  cajaSierra.x0, cajaSierra.z0, 16, cajaSierra.ancho / 16, cajaSierra.largo / 16,
  (x, z) => {
    const h = cotaSierra(x, z)
    return h && max(0, h + smooth(h / 34) * erosion(x, z) * .9)
  },
))
export function hillFloor(x, z) {
  if (x >= -1460) return 0
  const cerro = x < -2190 || z < 444 || z >= 1314 ? 0 : getGallo().at(x, z)
  return x < -1540 ? max(cerro, getSierra().at(x, z)) : cerro
}

const pieKaluyo = [
  [0, -927], [72, -927], [80, -907], [166, -907], [186, -903], [262, -867], [370, -866], [384, -901], [402, -899], [520, -899],
  [560, -926], [596, -950], [625, -985], [690, -1010],
]
let cordillera = null
const westernRange = () => (cordillera ??= levantarCordillera())
// Lo más alto del cerro sobre un punto, sin contar la rasante descubierta.
export const cotaCerro = (x, z) => max(...[getGallo(), getSierra(), ...westernRange()].map((f) => f.cota(x, z)))
function levantarCordillera() {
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
  // El pie se ha retirado después al poniente de la Soria Galvarro, donde hay
  // manzanas, y en las gradas de Rodríguez, que quedaban bajo la ladera.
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

function crags(field, mat, detail, matorral = 0) {
  const { x0, z0, stride, n, m, cols, values, bajo } = field
  const positions = [],
    colors = [],
    uv = [],
    index = []
  const tint = new T.Color()
  const pale = new T.Color(0xdabb91),
    dark = new T.Color(0x504136),
    blue = new T.Color(0x8a8387),
    monte = new T.Color(0x5b4a38)
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const x = x0 + i * stride,
        z = z0 + j * stride,
        k = j * cols + i,
        h = values[k]
      positions.push(x, h || bajo[k], z)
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
      if (matorral) tint.lerp(monte, matorral * (.75 + .25 * v))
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
  if (!detail || isPhone()) g.userData.sinCortes = true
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
    root.add(crags(getSierra(), mat, true, .72))
    const rocks = masonry()
    const tones = [0x735d48, 0xbc9775, 0xaf8868, 0x846a53, 0xd0ac8d, 0xae9382]
    for (const field of [gallo, santa]) {
      const { x0, z0, n, m, stride } = field
      for (let i = 0; i < 680; i++) {
        const x = x0 + r() * stride * n,
          z = z0 + r() * stride * m
        const h = field.at(x, z)
        if (cerroLibre(x, z) < .8) continue
        if (h < 13 || h > 153 || noise(x / 18, z / 24) < -0.22) continue
        const size = 0.55 + r() * (h < 38 ? 1.12 : 2.18)
        const roca = [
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
        ]
        if (!pisaCamino(x, z, size)) rocks.orb(...roca)
      }
    }
    root.add(rocks.mesh(atmospheric(new T.MeshLambertMaterial({ vertexColors: true }))))

    // Build rows on the break of slope, with gaps for stairs and dirt paths.
    function terrace(field, x, z, angle, cap, walk = false) {
      const y = field.at(x, z)
      if (cerroLibre(x, z) < .96 || y < 5 || y > cap || r() < 0.177) return
      const w = 7.42 + r() * 3.16,
        d = 6.9 + r() * 2.59
      const floors = r() < 0.49 ? 1 : r() < 0.84 ? 2 : 3
      // Las que quedarían dentro de la sierra se asientan sobre ella.
      const suelo = x < -1540 ? max(y, getSierra().at(x, z)) : y
      // En la ladera de la Soria Galvarro las casas salen de sus huellas.
      if (suelo > cap + 6 || pisaCamino(x, z, w / 2 + 1) || (x > -1126 && z < 404)) return
      residential.house(x, z, suelo + 0.72, d, w, 3.06 * floors, angle, floors)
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
    for (const [x, z, d, w, giro, plantas] of casasLadera()) residential.house(x, z, kaluyo.at(x, z) + .72, d, w, 2.9 * plantas, giro, plantas)
    const village = residential.mesh()
    atmospheric(village.material)
    root.add(village)
    // Casas y caminos reales de la ladera, con la niebla del cerro.
    const ladera = mallaLadera()
    atmospheric(ladera.material)
    root.add(ladera)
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
