// Junín, right bank of the ascent from the Cívica. The narrow retaining
// wall, fan of steps, 30-step stairway and bathhouse replace overlapping
// roof extrusions. Every staircase is genuinely walkable via juninCornerFloor.
// Street View cKNj7T13SqFBIAgzL-YJyw, wi1L52OjVnpukLridTraUA and rdv1k5bo_UGYq10ZuZ_ujA.
import * as T from 'three'
import { stencil } from './bolivar.js'
import { random } from './path.js'
import { altitude, floorAtDatum, levelObject } from './grade.js'
import * as M from './oeste/materia'

const MATERIA = M.tabla(
  [M.CAL, [0xe8dbc4, 0xe7e2db, 0xe4e2de, 0xeae6df, 0xdfdcd8, 0xdedbd7, 0xdddcd6, 0xd6d6cc, 0xe6ddc8, 0xe4d8bb]],
  [M.PIEDRA, [0xf2efe9]],
  [M.MORTERO, [0xa59e91, 0xd8c5af, 0xaf8b69]],
  [
    M.HORMIGON,
    [
      0xb9a294, 0xb9a599, 0xb19988, 0xb49e8f, 0xbda69a, 0xb6a195, 0xa57970, 0xd7bba8, 0xb4a494, 0xc6b7ac, 0xb18f75,
      0xc9b49f, 0x995348, 0xb49a81, 0x9e9489, 0xb2a598, 0x93887e, 0xd3c3a8, 0xab9f8c,
    ],
  ],
  [M.ESTUCO, [0xa44336, 0xb1c4b9, 0xdab990, 0xe8decc, 0xa6b2a2, 0x953c32, 0x2b9284, 0x758c8d, 0x914332, 0x75281d, 0xb59176, 0xf5dbc4]],
  [M.LADRILLO, [0xaa6750]],
  [M.CALAMINA, [0x774740]],
  [M.MADERA, [0x685748, 0x6d624f, 0x453d35, 0x725047, 0x4a3a30, 0x612d24]],
  [M.CHAPA, [0x38363a, 0x706759, 0x1a3356, 0x17394a]],
)

const { cos, sin, atan2, hypot, max, min } = Math
const az = atan2(8.24, 7.78)
const CA = cos(az)
const SA = sin(az)
const OX = -1410.72
const OZ = 932.29

const clamp = (v, lo, hi) => max(lo, min(hi, v))

function toLocal(x, z) {
  const dx = x - OX
  const dz = z - OZ
  return [dx * CA - dz * SA, dx * SA + dz * CA]
}

// Dos cotas horizontales niveladas para respetar el desnivel natural de Junín
// (la esquina oeste en Baptista está ~0.66 m más alta que el pie de las 30 gradas).
let datumsCache = null
function getDatums() {
  if (datumsCache) return datumsCache
  const cotaWest = altitude(-1410.72, 932.29)
  const cotaEast = altitude(-1395.5, 918.8)
  datumsCache = { cotaWest, cotaEast }
  return datumsCache
}

// Altura local sobre altitude(x, z) en TODAS las escaleras y descansos de Junín:
// - Escalinata principal de 30 peldaños + mirador superior (lx 16.25..24.35)
// - Escalera curva exterior junto al muro blanco (lx -1.15..4.7)
// - Andén detrás del muro blanco (lx 0.35..8.35, lz -1.68..-0.15)
// - Abanico de gradas rosadas + descanso superior (lx 0.6..8.35, lz -6.6..-1.68)
export function juninCornerFloor(x, z) {
  if (x < -1418 || x > -1386 || z < 900 || z > 938) return 0
  const [lx, lz] = toLocal(x, z)
  const { cotaWest, cotaEast } = getDatums()

  // 1. Escalinata de 30 peldaños y descanso panorámico superior (bloque este)
  if (lx >= 16.24 && lx <= 24.36 && lz >= -13.55 && lz <= 2.65) {
    if (lz > 1.81) {
      // Transición suave desde la calzada de Junín (lz=2.65) al primer peldaño (lz=1.81)
      const f = clamp((2.65 - lz) / 0.84, 0, 1)
      return floorAtDatum(cotaEast, 0.21, x, z) * f
    }
    let hLocal
    if (lz >= -8.0) {
      const i = clamp((1.81 - lz) / 0.327, 0, 30)
      hLocal = min(5.33, 0.21 + i * 0.171)
    } else {
      hLocal = 5.33
    }
    return floorAtDatum(cotaEast, hLocal, x, z)
  }

  // 2. Tramo curvo exterior inferior (arranque junto a la esquina Baptista/Junín)
  if (lx >= -1.15 && lx <= 0.42 && lz >= -1.55 && lz <= 0.58) {
    const f = clamp((0.58 - lz) / 2.13, 0, 1)
    const hLocal = 0.08 + f * 1.38
    return floorAtDatum(cotaWest, hLocal, x, z)
  }

  // 3. Andén horizontal detrás del muro blanco de contención hacia el abanico rosado
  if (lx > 0.35 && lx <= 8.38 && lz >= -1.7 && lz <= -0.18) {
    return floorAtDatum(cotaWest, 1.46, x, z)
  }

  // 4. Abanico rosado de 16 peldaños + descanso superior conectado a la escalera curva
  if (lx >= 0.4 && lx <= 8.38 && lz >= -6.65 && lz < -1.68) {
    const minX = 0.4 + clamp((-1.68 - lz) / 4.97, 0, 1) * 4.4
    if (lx >= minX) {
      const i = clamp((-1.69 - lz) / 0.314, 0, 15.5)
      const hLocal = 1.56 + i * 0.153
      return floorAtDatum(cotaWest, hLocal, x, z)
    }
  }

  // 5. Tramo diagonal superior de la escalera curva (sube hasta el borde del abanico)
  if (lx >= -0.45 && lx <= 5.2 && lz >= -6.2 && lz <= -1.2) {
    const dx = lx - 0.074
    const dz = lz + 1.43
    const len = hypot(3.97, -3.76)
    const ux = 3.97 / len
    const uz = -3.76 / len
    const proj = dx * ux + dz * uz
    const perp = Math.abs(dx * uz - dz * ux)
    if (proj >= -0.35 && proj <= len + 0.55 && perp <= 0.85) {
      const t = clamp(proj / len, 0, 1)
      const hLocal = 1.35 + t * 2.48
      return floorAtDatum(cotaWest, hLocal, x, z)
    }
  }

  return 0
}

// Bloquea ÚNICAMENTE los volúmenes edificados y muros verticales (Baño Público,
// muro blanco frontal, casas de esquina y testeros traseros). Todas las escaleras
// (30 peldaños, abanico rosado, escalera curva y sus descansos) permanecen ABIERTAS.
export function juninCornerBlocked(x, z) {
  if (x < -1418 || x > -1386 || z < 900 || z > 938) return false
  const [lx, lz] = toLocal(x, z)

  // Baño Público (volumen cerrado entre abanico rosado y escalinata de 30 peldaños)
  if (lx >= 8.38 && lx <= 16.22 && lz >= -6.22 && lz <= 0.42) return true

  // Muro blanco frontal de contención (se bordea por la escalera curva en lx < 0.35)
  if (lx >= 0.38 && lx <= 16.2 && lz >= -0.34 && lz <= 0.16) return true

  // Casas pintadas de esquina al este de las 30 gradas
  if (lx >= 24.38 && lx <= 30.2 && lz >= -17.6 && lz <= 2.55) return true

  // Muro pintado detrás del descanso superior de las 30 gradas
  if (lx >= 16.0 && lx <= 24.5 && lz >= -16.95 && lz <= -13.55) return true

  // Respaldo superior detrás del abanico rosado y el Baño Público (estrictamente
  // al este del borde de Calle Baptista bend(-lz) + 1.5 para no invadir la subida)
  if (lz >= -13.5 && lz <= -6.68 && lx <= 16.25) {
    const t = -lz
    const baptistaEast = 3.127 + (t - 5.4) * 1.054 + 1.55
    if (lx >= baptistaEast) return true
  }

  return false
}

function makeWorkshop() {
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
  function wall(x, z, yaw) {
    const ca = cos(yaw)
    const sa = sin(yaw)
    const point = (a, b, d) => [x + a * ca + d * sa, b, z + d * ca - a * sa]
    const block = (c, a, b, d, w, h, l) => box(c, ...point(a, b, d), w, h, l, 0, yaw)
    const bar = (c, a, b, r) => beam(c, point(...a), point(...b), r)
    return { block, bar, point }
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
    return M.materializar(mesh, MATERIA, { cota: 'nivel' })
  }
  return { box, beam, quad, wall, finish }
}

export function juninCorner() {
  const { cotaWest, cotaEast } = getDatums()
  const root = new T.Group()
  root.name = 'Junín · escaleras y baño público'
  root.position.set(OX, 0, OZ)
  root.rotation.y = az

  const rnd = random(153154)
  const red = 0xa44336
  const plaster = 0xe8dbc4
  const iron = 0x38363a
  const cream = 0xe7e2db
  const mortar = 0xa59e91
  const encalada = 0xf2efe9
  const sand = [0xb9a294, 0xb9a599, 0xb19988, 0xb49e8f, 0xbda69a, 0xb6a195]

  // --- SECTOR OESTE (muro blanco, escalera curva, abanico rosado y Baño Público) ---
  const gw = makeWorkshop()
  {
    const { box, beam, quad } = gw
    function slab(x, w, y = 1.425, z = 0) {
      // Zócalo enterrado -1.8 m para absorber la pendiente sin flotar
      box(mortar, x + w / 2, (y - 1.8) / 2, z - 0.19, w, y + 1.8, 0.368)
      // Piedra irregular encalada, como en la foto de 2015.
      box(encalada, x + w / 2, y / 2, z - 0.067, w, y, 0.158)
      box(cream, x + w / 2, y, z - 0.11, w, 0.069, 0.325)
    }
    slab(0.375, 10.94)
    slab(11.315, 4.77, 1.425, 0.52)
    box(0xb4a494, 5.61, 0.0, -0.852, 10.56, 2.8, 1.427)
    box(0xc6b7ac, 5.61, 1.427, -0.86, 10.56, 0.057, 1.406)
    for (let i = 1; i < 12; i++) box(0x9b8c7f, 0.375 + i * 0.893, 1.46, -0.91, 0.014, 0.009, 1.447)
    for (let i = 0; i < 25; i++) {
      const x = 0.72 + rnd() * 6.55
      box(0x6a7341, x, 1.502, -0.166, 0.035, 0.082 + rnd() * 0.08, 0.059, 0.15, rnd(), rnd() - 0.5)
    }
    for (const x of [3.08, 5.82, 8.4, 10.2, 11.07]) box(iron, x, 0.655, 0.03, 0.072, 0.162, 0.019)

    // Escalera curva exterior rodeando el muro blanco (caminable)
    for (let i = 0; i < 23; i++) {
      const a = i < 6 ? -0.43 + i * 0.084 : 0.074 + (i - 6) * 0.248
      const d = i < 6 ? 0.26 - 0.281 * i : -1.43 - (i - 6) * 0.235
      const h = 0.223 + i * 0.154
      const yaw = i < 6 ? 0.249 : 0.761
      box(sand[i % 6], a, (h - 1.2) / 2, d, 1.24, h + 1.2, 0.414, 0, -yaw)
      box(
        0xd8c5af,
        a + 0.153 * sin(yaw),
        h - 0.011,
        d + 0.153 * cos(yaw),
        1.24,
        0.042,
        0.122,
        0,
        -yaw,
      )
      box(
        cream,
        a - 0.628 * cos(yaw),
        h / 2 + 0.084,
        d - 0.628 * sin(yaw),
        0.092,
        h + 0.151,
        0.436,
        0,
        -yaw,
      )
    }
    // Abanico de gradas rosadas y murete diagonal (caminable)
    for (let i = 0; i < 16; i++) {
      const z = -1.692 - i * 0.314
      const x = 1.686 + i * 0.418
      const h = 1.562 + i * 0.153
      box(sand[i % 6], x - 0.533, (h - 1.0) / 2, z, 1.134, h + 1.2, 0.318)
      box(i < 5 ? sand[i % 6] : 0xa57970, (x + 8.4) / 2, (h - 1.0) / 2, z, 8.4 - x, h + 1.0, 0.317)
      box(0xd7bba8, (x + 8.4) / 2, h - 0.012, z + 0.147, 8.4 - x, 0.046, 0.039)
    }
    beam(0xb59176, [0.64, 1.714, -1.536], [7.16, 4.11, -6.5], 0.211)

    // Edificio de esquina: Baño Público + cornisa roja en zig-zag + cartel Carnaval
    box(plaster, 12.316, 4.164, -2.949, 7.824, 9.478, 6.36)
    box(0xd3c3a8, 12.316, 8.981, -2.949, 8.18, 0.198, 6.65)
    box(red, 12.316, 1.596, 0.277, 7.854, 0.343, 0.242)
    box(red, 12.316, 8.767, 0.297, 7.854, 0.137, 0.257)
    for (let j = 0; j < 13; j++) {
      box(cream, 12.316, 1.842 + j * 0.169, 0.294, 7.806, 0.162, 0.079)
      for (let i = 0; i < 17; i++)
        box(0xc8beaa, 8.46 + i * 0.456 + (j % 2) * 0.227, 1.842 + j * 0.169, 0.336, 0.011, 0.169, 0.009)
    }
    for (const a of [9.388, 12.459, 15.012]) {
      box(0x612d24, a, 3.112, 0.331, 0.861, 1.35, 0.091)
      box(0x425158, a, 3.112, 0.381, 0.721, 1.196, 0.028)
      for (let i = -1; i <= 1; i++) box(iron, a + i * 0.182, 3.112, 0.433, 0.042, 1.259, 0.039)
      box(iron, a, 3.19, 0.422, 0.79, 0.057, 0.05)
    }
    for (const x of [10.772, 12.732]) {
      box(0x914332, x, 7.673, 0.287, 1.385, 0.716, 0.13)
      box(0x4a4546, x, 7.673, 0.366, 1.199, 0.546, 0.061)
      box(0x75281d, x, 7.364, 0.432, 1.492, 0.122, 0.192)
    }
    for (const [y, h] of [
      [4.34, 0.62],
      [4.93, 0.128],
      [6.776, 0.098],
    ]) {
      box(red, 10.092, y, 0.369, 3.397, h, 0.284)
      const rise = y > 6 ? 0 : 2.05
      box(
        red,
        14.009,
        y + rise / 2,
        0.369,
        hypot(4.455, rise),
        h,
        0.284,
        0,
        0,
        atan2(rise, 4.455),
      )
      box(red, 8.36, y, -2.946, 0.222, h, 6.451)
    }
    for (let i = 0; i < 6; i++) box(0xaf8b69, 8.604, 5.104 + i * 0.686, 0.293, 0.432, 0.67, 0.087)
    const letter = (word, c, x, y, w, h) =>
      stencil(
        (a, b, d, e, color) => quad(color, a, b, d, e),
        word,
        w,
        h,
        (a, b) => [x + a, y + b, 0.471],
        c,
      )
    letter('BANO', red, 14.821, 7.84, 1.539, 0.404)
    letter('PUBLICO', 0x325580, 14.895, 7.433, 1.397, 0.222)
    box(red, 14.973, 8.125, 0.472, 0.247, 0.047, 0.038, 0, 0, 0.167)

    // Panel superior CARNAVAL DE ORURO
    for (const x of [8.66, 11.03, 13.46, 15.96]) {
      box(iron, x, 10.487, -0.24, 0.092, 3.387, 0.135)
      beam(iron, [x, 9.052, -2.315], [x, 11.871, -0.223], 0.069)
    }
    box(0x1a3356, 12.304, 10.699, -0.111, 7.721, 2.947, 0.181)
    for (const y of [9.26, 12.124]) box(iron, 12.312, y, 0.012, 7.857, 0.101, 0.105)
    for (let i = 0; i < 5; i++) {
      const a = 9.253 + i * 1.51
      const b = 10.59
      for (let j = 0; j < 12; j++) {
        const t = (j * Math.PI) / 6
        const X = cos(t)
        const Y = sin(t)
        beam(
          j % 2 ? 0xeba947 : 0x9e5744,
          [a + X * 0.278, b + Y * 0.327, 0.033],
          [a + X * 0.69, b + Y * 0.805, 0.035],
          0.13,
        )
      }
      box(i % 2 ? 0xb0523e : 0x2b7786, a, b, 0.082, 0.744, 0.814, 0.046, 0, 0, 0.765)
      for (const s of [-1, 1])
        box(0xf1e2a4, a + s * 0.189, b + 0.051, 0.146, 0.241, 0.136, 0.054, 0, 0, s * 0.44)
      box(0x362727, a, b - 0.206, 0.143, 0.341, 0.127, 0.028)
    }
    letter('CARNAVAL DE ORURO', 0xf1d590, 12.313, 11.681, 5.789, 0.315)
    letter('ORURO', 0xf8e6bc, 12.313, 9.517, 1.93, 0.242)
    for (let i = 0; i < 3; i++) {
      box(0x594333, 8.376, 7.618, -1.024 - i * 2.15, 0.176, 0.67, 1.535)
      box(0x32414a, 8.264, 7.618, -1.024 - i * 2.15, 0.075, 0.55, 1.413)
    }

    const side = gw.wall(8.214, -2.959, -Math.PI / 2)
    side.block(0xe6ddc8, 0, 6.507, 0.027, 6.256, 1.881, 0.136)
    side.block(red, 0, 8.069, 0.054, 6.268, 0.352, 0.131)
    for (let i = 0; i < 3; i++) {
      const a = (i - 1) * 1.893
      side.block(iron, a, 3.618, 0.044, 1.228, 0.935, 0.164)
      for (let j = 0; j < 5; j++)
        side.block(0x8a725d, a + (j - 2) * 0.257, 3.63, 0.166, 0.026, 0.936, 0.031)
      for (let j = 0; j < 4; j++)
        side.block(iron, a + (j - 1.5) * 0.278, 7.626, 0.173, 0.041, 0.594, 0.045)
    }
    for (let i = 0; i < 13; i++) side.block(0xaa6750, (i - 6) * 0.471, 3.218, 0.203, 0.027, 2.959, 0.032)
    side.block(0x17394a, 0, 10.648, -0.244, 6.257, 2.993, 0.184)
    for (let i = 0; i < 4; i++) {
      const a = (i - 1.5) * 1.435
      for (let j = 0; j < 18; j++) {
        const ang = j * 0.349066
        const step = (d) => [a + 0.633 * d * cos(ang), 10.55 + 0.927 * d * sin(ang), -0.092]
        side.bar(j % 3 === 0 ? 0xb7a151 : 0x418b58, step(0.381), step(1), 0.149)
      }
      side.block(0x776149, a, 10.438, -0.056, 0.639, 0.71, 0.11)
      for (const s of [-1, 1]) side.block(0xc8b476, a + s * 0.143, 10.558, 0.026, 0.211, 0.129, 0.055)
      side.block(iron, a, 10.28, 0.026, 0.369, 0.102, 0.065)
    }
    for (const u of [-2.91, 0, 2.91]) side.block(iron, u, 9.411, -0.313, 0.077, 1.346, 0.085)

    const eastern = gw.wall(16.259, -2.965, Math.PI / 2)
    eastern.block(0xe4d8bb, 0, 6.542, 0.021, 6.199, 4.677, 0.117)
    for (let j = 0; j < 5; j++) {
      const a = (j - 2) * 1.172
      eastern.block(iron, a, 7.871, 0.153, 0.821, 0.591, 0.106)
      for (let k = 0; k < 4; k++)
        eastern.block(0x7a6960, a + (k - 1.5) * 0.199, 7.871, 0.218, 0.029, 0.574, 0.038)
      if (j < 3) eastern.block(iron, a, 4.869, 0.147, 0.847, 0.829, 0.067)
    }
    eastern.block(red, 0, 6.817, 0.166, 6.364, 0.101, 0.059)
    eastern.block(red, 0, 8.728, 0.161, 6.364, 0.166, 0.069)
  }

  // --- SECTOR ESTE (escalinata de 30 peldaños, descanso superior y casas pintadas) ---
  const ge = makeWorkshop()
  {
    const { box, beam } = ge
    for (const [u, v, w, h, paint] of [
      [24.43, -0.296, 5.49, 4.356, 0xb1c4b9],
      [24.42, -6.632, 7.16, 9.511, 0xdab990],
      [23.886, -13.813, 7.432, 13.612, 0xe8decc],
    ]) {
      // Basamento enterrado -2.2 m bajo cotaEast
      box(paint, u + 2.803, (h - 2.2) / 2, v, 5.606, h + 2.2, w)
      const face = ge.wall(u, v, -Math.PI / 2)
      face.block(0x685748, 0, h - 0.065, 0.153, w, 0.117, 0.365)
      face.block(0x953c32, 0, h + 0.028, 0.152, w + 0.183, 0.102, 0.591)
      box(0x774740, u + 2.743, h + 0.313, v, 5.968, 0.089, w + 0.218, 0, 0, 0.116)
      const y0 = h < 5 ? 0.749 : h < 11 ? 3.477 : 6.26
      face.block(0x6d624f, -w * 0.264, y0 + 1.186, 0.063, 1.146, 2.434, 0.129)
      face.block(0x453d35, -w * 0.264, y0 + 1.184, 0.159, 0.981, 2.312, 0.069)
      for (let i = 0; i < 4; i++)
        face.block(0x725047, -w * 0.264, y0 + 0.371 + i * 0.529, 0.212, 0.78, 0.394, 0.049)
      face.block(0xab9f8c, -w * 0.264, y0 - 0.027, 0.23, 1.34, 0.091, 0.529)
      for (let j = 0; j < (h > 5 ? 2 : 1); j++) {
        for (const a of j ? [-0.206, 0.216] : [0.207]) {
          const y = y0 + 1.675 + j * 2.553
          face.block(0x4a3a30, w * a, y, 0.086, 1.394, 1.379, 0.132)
          face.block(0x606869, w * a, y, 0.173, 1.246, 1.236, 0.076)
          for (let k = -3; k <= 3; k++) face.block(iron, w * a + 0.179 * k, y, 0.25, 0.034, 1.373, 0.032)
          for (const k of [-1, 1]) face.block(iron, w * a, y + 0.337 * k, 0.241, 1.381, 0.041, 0.04)
          face.block(0xf5dbc4, w * a, y - 0.736, 0.163, 1.658, 0.115, 0.411)
        }
      }
      if (h < 5) {
        for (const x of [u + 1.434, u + 4.264]) {
          box(iron, x, 2.187, v + w / 2 + 0.063, 1.196, 1.413, 0.148)
          for (let k = 0; k < 4; k++)
            box(0x637470, x + (k - 1.5) * 0.261, 2.192, v + w / 2 + 0.154, 0.208, 1.267, 0.056)
        }
      }
      for (let i = 0; i < 117; i++) {
        const a = (rnd() - 0.5) * w
        face.block(
          0xa39782,
          a,
          h - rnd() * 0.673,
          0.094,
          0.023 + 0.06 * rnd(),
          0.04 + 0.067 * rnd(),
          0.012,
        )
      }
    }
    // Terraza superior caminable (y = 5.33 m) al remate de las 30 gradas
    box(0xb18f75, 20.354, 1.763, -11.239, 8.155, 7.126, 6.551)
    box(0xc9b49f, 20.354, 5.33, -10.65, 8.12, 0.06, 5.75)
    box(0xa6b2a2, 20.311, 4.771, -15.276, 8.279, 9.54, 3.24)
    for (let j = 0; j < 31; j++)
      box(
        j % 2 ? 0x2b9284 : 0x758c8d,
        16.31 + j * 0.265,
        8.097 + 0.28 * sin(j * 0.26),
        -13.592,
        0.271,
        1.386,
        0.201,
      )

    // Escalinata principal de 30 peldaños (caminable desde Junín hasta el descanso superior)
    for (let i = 0; i < 30; i++) {
      const h = 0.21 + i * 0.171
      const z = 1.81 - i * 0.327
      box(i > 20 ? 0x995348 : sand[i % 6], 20.322, (h - 1.2) / 2, z, 8.17, h + 1.2, 0.332)
      box(0xb49a81, 20.322, h - 0.018, z + 0.142, 8.18, 0.052, 0.062)
      for (let j = 0; j < 7; j++) {
        const a = 16.76 + j * 1.079 + 0.198 * sin(i * 0.74)
        box(0x796758, a, h + 0.007, z, 0.012, 0.014, 0.286)
        if (rnd() < 0.09) box(0x877354, a, h + 0.031, z - 0.144, 0.124, 0.051, 0.09)
      }
    }
    for (let j = 0; j < 6; j++) box(iron, 17.023, 0.62 + j * 0.856, 1.82 - j * 1.634, 0.059, 0.913, 0.059)
    beam(0x706759, [17.023, 1.034, 1.86], [17.023, 5.953, -7.485], 0.079)
  }

  // --- ACERA PEATONAL DE JUNÍN (sigue directamente altitude(x, z) sin levelObject) ---
  // Así los peatones caminan al ras de la acera frente al Baño Público sin hundirse en un zócalo nivelado.
  const gs = makeWorkshop()
  for (let i = 0; i < 15; i++) {
    const x = 0.359 + i * 1.038
    const d = i > 10 ? 0.56 : 0
    gs.box(i % 4 === 0 ? 0x9e9489 : 0xb2a598, x + 0.517, 0.055, d + 0.613, 1.032, 0.11, 1.198)
    gs.box(0x93887e, x + 0.517, 0.05, d + 1.302, 1.034, 0.14, 0.181)
  }
  const sidewalkMesh = gs.finish()
  sidewalkMesh.castShadow = false
  sidewalkMesh.name = 'Junín · acera frontal'

  const westMesh = gw.finish()
  westMesh.name = 'Junín · baño público y abanico rosado'
  levelObject(westMesh, cotaWest)

  const eastMesh = ge.finish()
  eastMesh.name = 'Junín · escalinata de 30 peldaños'
  levelObject(eastMesh, cotaEast)

  root.add(sidewalkMesh, westMesh, eastMesh)
  return root
}
