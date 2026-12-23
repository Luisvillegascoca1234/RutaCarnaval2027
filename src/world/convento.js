import * as T from 'three'
import { altitude, floorAtDatum, levelObject } from './grade.js'
import * as M from './oeste/materia'
import { juninCorner, juninCornerFloor, juninCornerBlocked } from './juninCorner.js'
import { juninSlope, juninFloor, boundary } from './juninSlope.js'

// Convento Siervos de María y Museo Minero del Socavón (OSM way/502237977):
// ala amarilla mostaza de 3 plantas (24.3 m × 16.1 m) con arquería profunda en
// planta baja, bocamina del Museo Minero, cubierta rosada-terracota y pabellón
// blanco porticado de 2 plantas al este frente a la Plaza del Folklore.
// Los antiguos bloqueos gigantes que impedían el paso hacia Junín y El Tobogán
// fueron sustituidos por colisiones precisas de muro.
const ORIGIN_LAT = -17.967477
const ORIGIN_LNG = -67.118897
const ORIGIN_X = (ORIGIN_LNG + 67.10514) * 105770
const ORIGIN_Z = (-17.95875 - ORIGIN_LAT) * 111195
const angle = 1.813
const CA = Math.cos(angle)
const SA = Math.sin(angle)
const { PI, cos, sin, abs, hypot } = Math

// Paleta contemporánea 2024–2026 verificada (Convento mostaza + Pabellón blanco)
const mustard = 0xdba636
const mustardLight = 0xe4b54a
const mustardShadow = 0xc3912b
const cream = 0xf2ede2
const white = 0xf7f4ec
const sandstone = 0xc8b494
const stoneDark = 0x8f8272
const roofRose = 0xb86068
const roofRidge = 0x9b4b53
const walnut = 0x542c1f
const iron = 0x2e3138
const glass = 0x31404c
const caveDark = 0x221b18
const stones = [0x9b8c7c, 0xa99a89, 0x8e7e6f, 0xb2a392, 0x958676, 0xa39382]
const signs = [-1, 1]

const MATERIA = M.tabla(
  [M.ESTUCO, [mustard, mustardLight, mustardShadow, cream, white]],
  [M.CANTERA, [sandstone, stoneDark, ...stones]],
  [M.CHAPA, [roofRose, roofRidge, 0xc8747c]],
  [M.MADERA, [walnut]],
)

let datumsCache = null
function getDatums() {
  if (datumsCache) return datumsCache
  // Anclaje al umbral de la Plaza del Folklore (con zócalo enterrado -3.2 m)
  const cotaConvento = altitude(-1448.0, 946.0)
  const cotaPavilion = altitude(-1440.5, 943.5)
  datumsCache = { cotaConvento, cotaPavilion }
  return datumsCache
}

function toConventoLocal(x, z) {
  const dx = x - ORIGIN_X
  const dz = z - ORIGIN_Z
  return [dx * CA - dz * SA, dx * SA + dz * CA]
}

// Piso caminable del umbral del Convento / Museo Minero, Pabellón blanco,
// escaleras de Junín y subida de Calle Baptista.
export function conventoFloor(x, z) {
  const jCorner = juninCornerFloor(x, z)
  if (jCorner !== 0) return jCorner
  const jSlope = juninFloor(x, z)
  if (jSlope !== 0) return jSlope

  const dx = x - ORIGIN_X
  const dz = z - ORIGIN_Z
  if (abs(dx) > 55 || abs(dz) > 55) return 0
  const [a, d] = toConventoLocal(x, z)
  const { cotaConvento, cotaPavilion } = getDatums()

  // Gradas de acceso a la galería del Museo Minero (cara sur del ala mostaza)
  if (a >= 21.8 && a <= 23.45 && d >= 0.5 && d <= 15.3) {
    const f = Math.max(0, Math.min(1, (a - 21.8) / 1.4))
    return floorAtDatum(cotaConvento, 0.08 + f * 0.28, x, z)
  }
  // Umbral porticado del pabellón blanco de 2 plantas
  if (a >= 23.6 && a <= 25.05 && d >= 15.4 && d <= 24.9) {
    const f = Math.max(0, Math.min(1, (a - 23.6) / 1.25))
    return floorAtDatum(cotaPavilion, 0.06 + f * 0.24, x, z)
  }
  return 0
}

// Colisiones exactas de los volúmenes edificados únicamente (NUNCA bloquea
// el Atrio, Plaza del Folklore, El Tobogán, la escalinata paralela ni Junín).
export function conventoBlocked(x, z) {
  if (boundary(x, z)) return true
  if (juninCornerBlocked(x, z)) return true

  const dx = x - ORIGIN_X
  const dz = z - ORIGIN_Z
  if (abs(dx) > 58 || abs(dz) > 58) return false
  const [a, d] = toConventoLocal(x, z)

  // Ala mostaza de 3 plantas (24.3 m × 16.1 m: a en [23.35, 39.45], d en [-9.0, 15.35])
  if (a > 23.35 && a < 39.45 && d > -9.2 && d < 15.35) return true
  // Claustro posterior cerrado detrás del convento (lejos de El Tobogán y del Calvario)
  if (a >= 39.45 && a < 50.8 && d > -21.5 && d < 11.5) return true
  // Pabellón blanco de 2 plantas al este (a en [25.0, 34.8], d en [15.35, 24.9])
  if (a > 25.0 && a < 34.8 && d >= 15.35 && d < 24.9) return true

  return false
}

function workshop() {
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

    // Ventana o vano con arco de medio punto, dovelas y reja de hierro
    function archWindow(u, yBase, r, h, isDoor = false) {
      const cy = yBase + h - r
      const trimW = 0.14
      const bg = isDoor ? walnut : glass
      const xy = (i, dr, dep) =>
        point(u + (r + dr) * cos((i * PI) / 14), cy + (r + dr) * sin((i * PI) / 14), dep)

      block(bg, u, (cy + yBase) / 2, 0.05, 2 * r, cy - yBase, 0.1)
      for (const v of signs) {
        block(cream, u + v * (r + trimW * 0.5), (cy + yBase) / 2, 0.12, trimW, cy - yBase, 0.22)
        block(iron, u + v * (r - 0.025), (cy + yBase) / 2, 0.15, 0.06, cy - yBase, 0.06)
        block(white, u + v * (r + trimW * 0.52), cy, 0.14, trimW + 0.08, 0.11, 0.24)
      }
      for (let i = 0; i < 14; i++) {
        quad(bg, xy(i, 0, 0.09), xy(i + 1, 0, 0.09), point(u, cy, 0.09))
        quad(cream, xy(i, 0, 0.18), xy(i, trimW, 0.18), xy(i + 1, trimW, 0.18), xy(i + 1, 0, 0.18))
        beam(iron, xy(i, -0.02, 0.13), xy(i + 1, -0.02, 0.13), 0.042)
      }
      block(white, u, cy + r + trimW * 0.45, 0.16, 0.22, 0.24, 0.18)
      block(iron, u, cy, 0.14, 2 * r, 0.055, 0.07)
      block(iron, u, (cy + yBase) / 2, 0.14, 0.05, cy - yBase, 0.06)
      if (!isDoor) {
        block(sandstone, u, yBase - 0.08, 0.16, 2 * r + 0.36, 0.14, 0.34)
        // Barandilla baja tipo balcón francés
        block(iron, u, yBase + 0.48, 0.22, 2 * r + 0.1, 0.04, 0.04)
        for (let k = -2; k <= 2; k++)
          block(iron, u + k * r * 0.42, yBase + 0.24, 0.22, 0.028, 0.5, 0.028)
      }
    }
    return { archWindow, block, bar, point }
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
    return M.materializar(mesh, MATERIA, { pie: 0.1, cornisa: 11.4 })
  }
  return { box, beam, wall, quad, finish }
}

// Cubierta rosada-terracota de calamina ondulada a dos aguas
function pitchedRoof(g, x, z, width, length, base, rise, turn = false, gableColor = mustardLight) {
  const { point, block, bar } = g.wall(x, z, turn ? PI / 2 : 0)
  const half = width / 2 + 0.32
  const end = length / 2 + 0.3
  for (const v of signs) {
    g.quad(
      roofRose,
      point(v * half, base, -end),
      point(v * half, base, end),
      point(0, base + rise, end),
      point(0, base + rise, -end),
    )
    block(walnut, v * half, base - 0.06, 0, 0.16, 0.18, end * 2)
    // Costillas de calamina ondulada rosada
    for (let j = -end; j <= end; j += 0.42)
      bar(0xc8747c, [v * half, base + 0.025, j], [0, base + rise + 0.025, j], 0.052)
    g.quad(
      gableColor,
      point(-half, base, v * (end - 0.24)),
      point(half, base, v * (end - 0.24)),
      point(0, base + rise, v * (end - 0.24)),
    )
    for (const t of signs)
      bar(cream, [0, base + rise - 0.07, v * end], [half * t, base - 0.07, v * end], 0.16)
  }
  block(roofRidge, 0, base + rise + 0.07, 0, 0.26, 0.2, 2 * end)
}

// Letrero de entrada del Museo Minero del Socavón
function createMuseumSign() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const c = canvas.getContext('2d')
  c.fillStyle = '#3b1e16'
  c.fillRect(0, 0, 512, 128)
  c.strokeStyle = '#e5b84b'
  c.lineWidth = 8
  c.strokeRect(8, 8, 496, 112)
  c.fillStyle = '#f8efd4'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold 34px Georgia, serif'
  c.fillText('MUSEO MINERO', 256, 48)
  c.fillStyle = '#e5b84b'
  c.font = 'bold 24px Georgia, serif'
  c.fillText('DEL SOCAVÓN · BOCAMINA', 256, 90)

  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const mesh = new T.Mesh(
    new T.PlaneGeometry(3.4, 0.85),
    new T.MeshLambertMaterial({ map, side: T.DoubleSide }),
  )
  // Orientado mirando hacia el sur (-a en el marco del Convento = Plaza del Folklore),
  // adelantado a la cornisa (x = 22.90) para lectura nítida.
  mesh.position.set(22.9, 4.26, 8.6)
  mesh.rotation.y = -PI / 2
  mesh.name = 'Letrero Museo Minero del Socavón'
  return { mesh, map }
}

// Ala principal de 3 plantas en amarillo mostaza (#DBA636, 24.3 m × 16.1 m)
function buildYellowConvento(g) {
  const { box, beam, quad } = g
  // Footprint local: a ∈ [23.35, 39.45] (16.1 m N-S), d ∈ [-9.0, 15.3] (24.3 m E-W).
  // En Three.js rotation.y = angle: local X = a (norte), local Z = d (este).
  const aMid = 31.4
  const aLen = 16.1
  const dMid = 3.15
  const dLen = 24.3
  const eavesH = 11.7

  // Basamento enterrado -3.2 m bajo cotaConvento para anclar sobre la pendiente
  box(stoneDark, aMid, -1.6, dMid, aLen, 3.2, dLen)
  // Cuerpo superior (plantas 2 y 3 en amarillo mostaza #DBA636)
  box(mustard, aMid, 7.9, dMid, aLen, 7.6, dLen)
  // Cuerpo trasero de planta baja (retranqueado 1.85 m en la fachada sur para crear la arquería profunda!)
  box(mustardShadow, aMid + 0.92, 2.05, dMid, aLen - 1.85, 4.1, dLen)
  // Techo de la galería porticada y solado interior
  box(sandstone, 24.25, 0.24, 7.6, 1.9, 0.48, 15.2)
  box(cream, 24.25, 4.02, 7.6, 1.9, 0.22, 15.2)

  // Fachada SUR (mirando a la Plaza del Folklore y al Atrio, normal en -X local)
  const south = g.wall(23.35, 0, -PI / 2)
  // Nota: en wall(x, z, -PI/2), point(u, y, dep) -> [x - dep, y, z + u]!
  // Así u recorre d = 0..15.3 (de oeste junto al Santuario hacia el este).
  const bays = 7
  const baySpan = 2.05
  const startU = 0.72

  // Arquería profunda de medio punto en planta baja (7 arcos)
  for (let k = 0; k < bays; k++) {
    const u = startU + (k + 0.5) * baySpan
    const pierU = startU + k * baySpan
    // Pilar almohadillado de piedra/estuco con basa e imposta
    south.block(stones[k % 6], pierU, 1.85, 0.05, 0.48, 3.4, 0.52)
    south.block(sandstone, pierU, 0.35, 0.06, 0.58, 0.65, 0.58)
    south.block(cream, pierU, 3.02, 0.06, 0.6, 0.18, 0.58)

    // Arco semicircular de la galería
    const r = 0.78
    const cy = 3.05
    const arcPt = (i, dr, dep) =>
      south.point(u + (r + dr) * cos((i * PI) / 12), cy + (r + dr) * sin((i * PI) / 12), dep)
    for (let i = 0; i < 12; i++) {
      quad(
        i % 2 ? mustardLight : cream,
        arcPt(i, 0, 0.28),
        arcPt(i, 0.22, 0.28),
        arcPt(i + 1, 0.22, 0.28),
        arcPt(i + 1, 0, 0.28),
      )
      // Intradós profundo del arco
      quad(
        mustardShadow,
        arcPt(i, 0, -0.25),
        arcPt(i, 0, 0.28),
        arcPt(i + 1, 0, 0.28),
        arcPt(i + 1, 0, -0.25),
      )
    }
    // Enjutas entre arcos
    south.block(mustard, pierU, 3.68, 0.08, 0.56, 0.85, 0.44)

    // Entrada especial BOCAMINA del Museo Minero en los arcos 3 y 4 (u ≈ 8.6)
    if (k === 3 || k === 4) {
      // Fondo oscuro de galería minera con marcos de madera (callapos)
      south.block(caveDark, u, 1.75, -1.62, 1.78, 3.1, 0.25)
      if (k === 3) {
        // Entibado minero de madera rústica en la bocamina
        south.block(walnut, u - 0.68, 1.6, -1.38, 0.18, 2.9, 0.22)
        south.block(walnut, u + 0.68, 1.6, -1.38, 0.18, 2.9, 0.22)
        south.block(walnut, u, 3.02, -1.38, 1.65, 0.22, 0.24)
        // Farolillo minero cálido sobre la bocamina
        south.block(0xffdf80, u, 2.75, -1.32, 0.22, 0.24, 0.18)
      }
    } else {
      // Puertas de madera y comercios/claustro al fondo de la arquería
      south.block(walnut, u, 1.55, -1.58, 1.24, 2.7, 0.16)
      south.block(sandstone, u, 2.95, -1.54, 1.46, 0.18, 0.2)
    }

    // Plantas 2 y 3: hileras rítmicas de ventanas de medio punto
    south.archWindow(u, 4.85, 0.48, 2.15)
    south.archWindow(u, 8.2, 0.48, 2.15)
  }
  // Pilar extremo este
  const endU = startU + bays * baySpan
  south.block(stones[0], endU, 1.85, 0.05, 0.54, 3.4, 0.54)
  south.block(sandstone, endU, 0.35, 0.06, 0.64, 0.65, 0.6)
  south.block(cream, endU, 3.02, 0.06, 0.64, 0.18, 0.6)
  south.block(mustard, endU, 3.68, 0.08, 0.6, 0.85, 0.44)

  // Impostas horizontales crema y cornisa superior en toda la fachada sur
  for (const y of [4.18, 7.62, 11.42]) {
    south.block(cream, 7.8, y, 0.16, 15.4, 0.22, 0.48)
  }
  // Pilastras verticales crema en las esquinas y tramos
  for (const u of [0.55, 5.2, 10.35, 15.15]) {
    south.block(cream, u, 7.8, 0.1, 0.28, 7.3, 0.24)
  }
  // Canecillos de madera bajo el alero
  for (let u = 0.4; u <= 15.2; u += 0.48) {
    south.block(walnut, u, 11.55, 0.34, 0.09, 0.18, 0.44)
  }
  // Dos peldaños corridos de piedra frente a la arquería (caminables)
  south.block(stones[1], 7.8, 0.08, 0.92, 15.1, 0.36, 1.1)
  south.block(stones[3], 7.8, 0.22, 0.42, 15.1, 0.32, 0.68)

  // Fachada ESTE (d = 15.3, mirando hacia el Pabellón blanco y Plaza NE)
  const east = g.wall(aMid, 15.3, 0)
  for (const u of [-5.2, -1.8, 1.8, 5.2]) {
    east.archWindow(u, 4.85, 0.46, 2.1)
    east.archWindow(u, 8.2, 0.46, 2.1)
  }
  for (const y of [4.18, 7.62, 11.42]) east.block(cream, 0, y, 0.14, aLen + 0.2, 0.2, 0.36)

  // Cubierta a dos aguas rosada-terracota con cumbrera E-O paralela a la fachada sur
  pitchedRoof(g, aMid, dMid, aLen, dLen, eavesH, 2.35, false, mustardLight)

  // Claustro posterior compacto detrás del convento (a ∈ [39.45, 50.6], d ∈ [-21.0, 11.0])
  box(stoneDark, 45.0, -0.4, -5.0, 11.2, 4.2, 32.0)
  box(mustardLight, 45.0, 5.4, -5.0, 11.0, 7.6, 31.6)
  pitchedRoof(g, 45.0, -5.0, 11.0, 31.6, 9.2, 1.65, false, mustardLight)
  // Ventanas sencillas del claustro mirando al este
  const courtE = g.wall(45.0, 10.8, 0)
  for (let i = 0; i < 4; i++) {
    const u = -3.8 + i * 2.5
    courtE.archWindow(u, 5.6, 0.4, 1.85)
  }
}

// Pabellón blanco porticado de 2 plantas inmediatamente al este del ala mostaza
function buildWhitePavilion(g) {
  const { box, quad } = g
  // Footprint local: a ∈ [25.0, 34.8] (9.8 m N-S), d ∈ [15.35, 24.85] (9.5 m E-W).
  // Deja ~2.5 m de paso limpio al oeste de la escalinata paralela de El Tobogán.
  const aMid = 29.9
  const aLen = 9.8
  const dMid = 20.1
  const dLen = 9.5
  const eavesH = 7.45

  // Basamento enterrado -2.8 m bajo cotaPavilion
  box(stoneDark, aMid, -1.4, dMid, aLen, 2.8, dLen)
  // Volumen principal blanco/crema (retranqueado 1.5 m en frente sur para doble pórtico)
  box(cream, aMid + 0.75, 3.7, dMid, aLen - 1.5, 7.4, dLen)
  // Losas de pórtico en planta baja y logia en planta alta
  box(sandstone, 25.8, 0.16, dMid, 1.7, 0.34, dLen)
  box(white, 25.8, 3.62, dMid, 1.7, 0.24, dLen)
  box(white, 25.8, 7.28, dMid, 1.7, 0.24, dLen)

  // Columnata sur de 4 arcos en dos niveles mirando a la Plaza del Folklore
  const south = g.wall(25.0, 15.35, -PI / 2)
  const bays = 4
  const span = dLen / bays
  for (let k = 0; k < bays; k++) {
    const u = (k + 0.5) * span
    const pierU = k * span + 0.16
    // Pilares de planta baja y planta alta
    south.block(white, pierU, 1.85, 0.06, 0.36, 3.4, 0.38)
    south.block(sandstone, pierU, 0.32, 0.06, 0.44, 0.44, 0.46)
    south.block(white, pierU, 5.45, 0.06, 0.32, 3.45, 0.34)
    south.block(sandstone, pierU, 3.82, 0.06, 0.4, 0.24, 0.42)

    // Arcos de medio punto en ambos pisos
    for (const cy of [2.75, 6.22]) {
      const r = 0.88
      const arcPt = (i, dr, dep) =>
        south.point(u + (r + dr) * cos((i * PI) / 12), cy + (r + dr) * sin((i * PI) / 12), dep)
      for (let i = 0; i < 12; i++) {
        quad(
          white,
          arcPt(i, 0, 0.22),
          arcPt(i, 0.2, 0.22),
          arcPt(i + 1, 0.2, 0.22),
          arcPt(i + 1, 0, 0.22),
        )
        quad(
          0xdcd4c6,
          arcPt(i, 0, -0.18),
          arcPt(i, 0, 0.22),
          arcPt(i + 1, 0, 0.22),
          arcPt(i + 1, 0, -0.18),
        )
      }
    }
    // Balaustrada de la logia del 2.º piso
    south.block(white, u, 4.55, 0.12, span - 0.32, 0.1, 0.18)
    for (let j = -2; j <= 2; j++) {
      south.block(cream, u + j * 0.34, 4.12, 0.12, 0.09, 0.78, 0.09)
    }
    // Puertas/ventanas oscuras al fondo de cada arco
    south.block(walnut, u, 1.45, -1.38, 1.15, 2.55, 0.14)
    south.block(glass, u, 5.15, -1.38, 1.15, 2.2, 0.12)
  }
  // Pilar extremo este
  south.block(white, dLen - 0.16, 1.85, 0.06, 0.36, 3.4, 0.38)
  south.block(white, dLen - 0.16, 5.45, 0.06, 0.32, 3.45, 0.34)

  // Cornisas y escalones de umbral hacia Plaza del Folklore
  for (const y of [3.64, 7.36]) south.block(sandstone, dLen * 0.5, y, 0.14, dLen + 0.18, 0.2, 0.42)
  south.block(stones[2], dLen * 0.5, 0.06, 0.85, dLen + 0.1, 0.3, 1.0)
  south.block(stones[4], dLen * 0.5, 0.18, 0.4, dLen + 0.1, 0.26, 0.56)

  // Fachada este del pabellón mirando a la escalinata de El Tobogán
  const east = g.wall(aMid, 24.85, 0)
  for (const u of [-2.4, 2.2]) {
    east.archWindow(u, 1.1, 0.44, 2.0)
    east.archWindow(u, 4.5, 0.44, 1.95)
  }
  for (const y of [3.64, 7.36]) east.block(sandstone, 0, y, 0.12, aLen + 0.16, 0.18, 0.32)

  // Cubierta rosada-terracota con cumbrera E-O y hastiales crema sobre el pabellón blanco
  pitchedRoof(g, aMid, dMid, aLen, dLen, eavesH, 1.45, false, cream)
}

export function createConvento(scene, project) {
  const center = project([ORIGIN_LAT, ORIGIN_LNG])
  const holder = new T.Group()
  holder.name = 'Convento Siervos de María, Museo Minero y Junín'
  holder.visible = false
  scene.add(holder)

  let built = false
  let yellowRoot = null
  let pavRoot = null
  let signMap = null
  let corner = null
  let road = null

  function ensureBuilt() {
    if (built) return
    built = true
    const { cotaConvento, cotaPavilion } = getDatums()

    // 1. Ala mostaza de 3 plantas + Museo Minero (nivelada horizontalmente)
    yellowRoot = new T.Group()
    yellowRoot.name = 'Convento Siervos de María y Museo Minero'
    yellowRoot.position.set(center.x, 0, center.z)
    yellowRoot.rotation.y = angle
    const gy = workshop()
    buildYellowConvento(gy)
    const yellowMesh = gy.finish()
    const sign = createMuseumSign()
    signMap = sign.map
    yellowRoot.add(yellowMesh, sign.mesh)
    levelObject(yellowRoot, cotaConvento)

    // 2. Pabellón blanco porticado de 2 plantas (nivelado a Plaza del Folklore)
    pavRoot = new T.Group()
    pavRoot.name = 'Pabellón blanco del Convento'
    pavRoot.position.set(center.x, 0, center.z)
    pavRoot.rotation.y = angle
    const gp = workshop()
    buildWhitePavilion(gp)
    pavRoot.add(gp.finish())
    levelObject(pavRoot, cotaPavilion)

    // 3. Subida de Calle Baptista (terreno-dependiente) y gradas/baño de Junín (niveladas)
    road = juninSlope()
    corner = juninCorner()

    holder.add(yellowRoot, pavRoot, corner, road)
  }

  return {
    update(time, x, z) {
      const near = hypot(x - center.x, z - center.z) < 340
      if (near) ensureBuilt()
      holder.visible = built && near
    },
    floor: conventoFloor,
    blocked: conventoBlocked,
    dispose() {
      holder.removeFromParent()
      if (!built) return
      signMap?.dispose()
      road?.userData?.roadTex?.dispose()
      holder.traverse((child) => {
        if (child.geometry) child.geometry.dispose()
        if (child.material) {
          if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose())
          else child.material.dispose()
        }
      })
    },
  }
}
