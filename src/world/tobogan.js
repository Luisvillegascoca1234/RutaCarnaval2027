import * as T from 'three'
import { altitude, floorAtDatum, levelObject } from './grade.js'
import { random } from './path.js'
import * as M from './oeste/materia'

// Materia de cada color de la obra y de la ermita.
const MATERIA = M.tabla(
  [M.HORMIGON, [0xa9aba8, 0x848688, 0x8e867c, 0xc3bab0, 0xbab1a6, 0xc9bfb2, 0xbdb4a9, 0xcfc4b2, 0xc5b8a4, 0xc7bba9, 0xbdb09d]],
  [M.LABRADA, [0xd2cec5, 0xb5a898, 0xd5cab9, 0xcab699, 0xc8b494, 0xd8cec0, 0xd4c3ab]],
  [M.MORTERO, [0xc2a27d]],
  [M.CAL, [0xf4f2eb, 0xf3f0e6, 0xf4f1e8, 0xf7f5ee]],
  [M.CHAPA, [0x2d3138, 0x30363e]],
  [M.PIEDRA, [0x9b8f80]],
  [M.ESTUCO, [0x1f5fa8, 0x3b82cf]],
)

// El Tobogán del Socavón (OSM way/513200934), escalinata paralela oeste
// (way/513200928 → 932 → 933), Mirador / Calvario con cruz iluminada y
// ermita de la Virgen del Socavón en la cima (node/13443681787).
const { PI, sin, cos, hypot, max, min, floor, abs } = Math

// Huella exacta OSM way/513200934: cima norte (-1432.00, 901.65) hasta
// base sur (-1428.95, 945.48) en el borde norte de la Plaza del Folklore.
const OX = -1432.0
const OZ = 901.65
const BX = -1428.95
const BZ = 945.48
export const TOBOGAN_LENGTH = hypot(BX - OX, BZ - OZ) // 43.936 m
const DX = (BX - OX) / TOBOGAN_LENGTH // +0.06942 (S4°E)
const DZ = (BZ - OZ) / TOBOGAN_LENGTH // +0.99759
const EX = DZ // +0.99759 (E4°N)
const EZ = -DX // -0.06942

// Coordenadas de la ermita / cúpula azul de la Virgen en la cima (node/13443681787).
const SHRINE_X = -1470.2
const SHRINE_Z = 887.6

const clamp = (v, lo, hi) => max(lo, min(hi, v))
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

export function toboganToWorld(s, r) {
  return [OX + s * DX + r * EX, OZ + s * DZ + r * EZ]
}

export function toboganToLocal(x, z) {
  const dx = x - OX
  const dz = z - OZ
  return [dx * DX + dz * DZ, dx * EX + dz * EZ]
}

const altSR = (s, r = 0) => {
  const [x, z] = toboganToWorld(s, r)
  return altitude(x, z)
}

// Perfil vertical de 3 tramos (lanzamiento empinado, aceleración media y
// salida plana a nivel de Plaza del Folklore), calculado dinámicamente sobre
// altitude(x, z) para evitar cortes o enterramientos.
let profileCache = null
function getProfile() {
  if (profileCache) return profileCache
  const hMirador = max(altSR(0, -4.8) + 0.88, altSR(-3.6, -7.5) + 0.28)
  const hNorth = max(hMirador + 0.56, altSR(-7.2, -7.5) + 0.14)
  const hBotChute = altSR(TOBOGAN_LENGTH, -1.6) + 0.14
  const hApron = altSR(46.6, -1.6) + 0.05

  // 3 tramos del tobogán (nodos Hermite cúbicos: [s, yAbs, pendiente dy/ds])
  // Todos los tramos se mantienen estrictamente por encima de altitude(x, z).
  const h1 = max(altSR(16.3, -1.6) + 0.44, hBotChute + (hMirador - hBotChute) * 0.56)
  const h2 = max(altSR(27.0, -1.6) + 0.78, hBotChute + (hMirador - hBotChute) * 0.37)
  const h3 = max(altSR(36.8, -1.6) + 0.62, hBotChute + (hMirador - hBotChute) * 0.17)
  const chuteKnots = [
    [0.0, hMirador, -0.06],
    [16.3, h1, -0.25],
    [27.0, h2, -0.18],
    [36.8, h3, -0.24],
    [TOBOGAN_LENGTH, hBotChute, -0.05],
    [46.6, hApron, 0.0],
  ]

  // Escalinata paralela oeste: dos descansos intermedios elevados estrictamente
  // por encima de altitude() en su arista noroeste (r = -4.8) para impedir cruces con el terreno.
  const hStairBot = altSR(44.2, -4.8) + 0.18
  const hMid1 = max(altSR(24.6, -4.8) + 0.28, hStairBot + (hMirador - hStairBot) * 0.43)
  const hMid2 = max(altSR(14.0, -4.8) + 0.28, hStairBot + (hMirador - hStairBot) * 0.69)

  profileCache = {
    hMirador,
    hNorth,
    hBotChute,
    hApron,
    chuteKnots,
    hStairBot,
    hMid1,
    hMid2,
  }
  return profileCache
}

function hermite(knots, s) {
  if (s <= knots[0][0]) return knots[0][1]
  const last = knots[knots.length - 1]
  if (s >= last[0]) return last[1]
  for (let i = 0; i < knots.length - 1; i++) {
    const [s0, y0, m0] = knots[i]
    const [s1, y1, m1] = knots[i + 1]
    if (s <= s1) {
      const h = s1 - s0
      const t = (s - s0) / h
      const t2 = t * t
      const t3 = t2 * t
      return (
        (2 * t3 - 3 * t2 + 1) * y0 +
        (t3 - 2 * t2 + t) * h * m0 +
        (-2 * t3 + 3 * t2) * y1 +
        (t3 - t2) * h * m1
      )
    }
  }
  return last[1]
}

// Cota absoluta (mundo) de la pista del tobogán en función de s.
function chuteAbsY(s) {
  const p = getProfile()
  return hermite(p.chuteKnots, s)
}

// Cota absoluta (mundo) de la escalinata paralela oeste en función de s.
// Tramos:
//   46.6..44.2: rampa de acceso desde Plaza del Folklore
//   44.2..27.6: tramo inferior (36 peldaños)
//   27.6..24.6: descanso inferior (mirador intermedio)
//   24.6..16.6: tramo medio (18 peldaños)
//   16.6..14.0: descanso superior
//   14.0.. 0.0: tramo superior (32 peldaños) hasta Mirador
function stairAbsY(s) {
  const p = getProfile()
  if (s <= 0.0) return p.hMirador
  if (s < 14.0) return p.hMirador + (p.hMid2 - p.hMirador) * (s / 14.0)
  if (s <= 16.6) return p.hMid2
  if (s < 24.6) return p.hMid2 + (p.hMid1 - p.hMid2) * ((s - 16.6) / 8.0)
  if (s <= 27.6) return p.hMid1
  if (s < 44.2) return p.hMid1 + (p.hStairBot - p.hMid1) * ((s - 27.6) / 16.6)
  if (s <= 46.6) {
    const f = smooth(44.2, 46.6, s)
    return p.hStairBot + (altSR(46.6, -4.8) + 0.05 - p.hStairBot) * f
  }
  return altSR(s, -4.8) + 0.02
}

// Cota absoluta en el Mirador / terraza norte (s en [-7.2, 0.2], r en [-7.5, 2.3]).
function miradorAbsY(s) {
  const p = getProfile()
  if (s >= -3.6) return p.hMirador
  const t = clamp((-3.6 - s) / 3.6, 0, 1)
  return p.hMirador + (p.hNorth - p.hMirador) * t
}

// Distancia a la senda peatonal del Calvario (desde el Mirador hacia la ermita).
const PATH_AX = -1439.4
const PATH_AZ = 899.6
const PATH_BX = -1466.8
const PATH_BZ = 889.0
const PATH_LEN = hypot(PATH_BX - PATH_AX, PATH_BZ - PATH_AZ)
const PATH_UX = (PATH_BX - PATH_AX) / PATH_LEN
const PATH_UZ = (PATH_BZ - PATH_AZ) / PATH_LEN

function onCalvarioPath(x, z) {
  const dx = x - PATH_AX
  const dz = z - PATH_AZ
  const t = dx * PATH_UX + dz * PATH_UZ
  if (t < -0.5 || t > PATH_LEN + 2.5) return false
  const perp = abs(dx * PATH_UZ - dz * PATH_UX)
  return perp <= 2.1
}

export function isChute(x, z) {
  if (x < -1438 || x > -1424 || z < 899 || z > 949) return false
  const [s, r] = toboganToLocal(x, z)
  return s >= -0.05 && s <= TOBOGAN_LENGTH + 0.05 && abs(r) <= 1.54
}

export function toboganFloor(x, z) {
  if (x < -1476 || x > -1423 || z < 882 || z > 952) return 0

  // Ermita de la Virgen del Socavón en la cima
  const dShrine = hypot(x - SHRINE_X, z - SHRINE_Z)
  if (dShrine < 5.2 && dShrine > 2.1) {
    const cota = altitude(SHRINE_X, SHRINE_Z) + 0.16
    const f = smooth(5.2, 3.8, dShrine)
    return (cota - altitude(x, z)) * f
  }

  // Senda del Calvario (WAY 555820289)
  if (onCalvarioPath(x, z)) {
    const dx = x - PATH_AX
    const dz = z - PATH_AZ
    const t = dx * PATH_UX + dz * PATH_UZ
    if (t < 2.2) {
      const p = getProfile()
      const target = p.hMirador + (altitude(x, z) + 0.08 - p.hMirador) * smooth(-0.4, 2.2, t)
      return target - altitude(x, z)
    }
    return 0.08
  }

  const [s, r] = toboganToLocal(x, z)

  // Terraza Mirador / Calvario (s en [-7.2, 0.25], r en [-7.5, 2.3])
  if (s >= -7.2 && s <= 0.25 && r >= -7.5 && r <= 2.3) {
    const yAbs = miradorAbsY(s)
    // En el borde norte (s cerca de -7.2) se funde con altitude(x, z)
    const fadeN = s < -6.4 ? smooth(-7.2, -6.4, s) : 1
    return (yAbs - altitude(x, z)) * fadeN
  }

  // Pista del tobogán + delantal inferior (r en [-1.58, 1.58], s en [0, 47.4])
  if (s > 0.0 && s <= 47.4 && abs(r) <= 1.58) {
    const yAbs = chuteAbsY(min(s, 46.6))
    const ridge = abs(r) < 0.16 && s < TOBOGAN_LENGTH - 0.6 ? 0.12 * (1 - abs(r) / 0.16) : 0
    const fadeS = s > 46.2 ? smooth(47.4, 46.2, s) : 1
    return max(0, (yAbs + ridge - altitude(x, z)) * fadeS)
  }

  // Escalinata paralela oeste + acceso inferior (r en [-4.72, -2.08], s en [0, 47.4])
  if (s > 0.0 && s <= 47.4 && r >= -4.72 && r <= -2.08) {
    const yAbs = stairAbsY(min(s, 46.6))
    const fadeS = s > 46.2 ? smooth(47.4, 46.2, s) : 1
    return max(0, (yAbs - altitude(x, z)) * fadeS)
  }

  return 0
}

export function toboganBlocked(x, z) {
  if (x < -1476 || x > -1423 || z < 882 || z > 950) return false

  // Núcleo interior / altar de la ermita de la Virgen en la cima
  if (hypot(x - SHRINE_X, z - SHRINE_Z) < 2.15) return true

  const [s, r] = toboganToLocal(x, z)

  // Pedestal de la cruz blanca iluminada en el Mirador (s=-4.0, r=-6.05; despeja escalinata r>=-4.75)
  if (abs(s + 4.0) < 1.15 && abs(r + 6.05) < 1.15) return true

  // Balaustrada sur del Mirador mirando al Convento (borde con caída)
  if (s >= -0.25 && s <= 0.55 && r >= -7.55 && r <= -4.78) return true

  // Sólo parapetos estrechos del tobogán y bordes exteriores de caída;
  // la pista, la escalinata, los descansos y las entradas quedan libres.
  if (s >= 0.2 && s <= 43.3) {
    // Parapeto este del tobogán
    if (r >= 1.56 && r <= 2.15) return true
    // Muro divisor entre el tobogán y la escalinata oeste
    if (r >= -2.1 && r <= -1.56) return true
    // Baranda / muro de contención exterior oeste de la escalinata
    if (r >= -5.18 && r <= -4.7) return true
  }

  return false
}

// Textura procedural para los murales folklóricos de Carnaval en los muros
// laterales del Tobogán (Diablada, Morenada, chakanas y bandas de aguayo).
function createMuralTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 256
  const c = canvas.getContext('2d')
  const rnd = random(202701)

  // Fondo cielo altiplánico cálido y bandas de aguayo
  const sky = c.createLinearGradient(0, 0, 1024, 256)
  sky.addColorStop(0, '#184e77')
  sky.addColorStop(0.28, '#1e6091')
  sky.addColorStop(0.55, '#b5342a')
  sky.addColorStop(0.78, '#d9771e')
  sky.addColorStop(1, '#1a5e63')
  c.fillStyle = sky
  c.fillRect(0, 0, 1024, 256)

  // Cenefas superior e inferior de aguayo andino
  const stripes = ['#c62828', '#f9a825', '#00897b', '#ad1457', '#1565c0', '#f5efe0']
  for (let i = 0; i < stripes.length; i++) {
    c.fillStyle = stripes[i]
    c.fillRect(0, i * 6, 1024, 6)
    c.fillRect(0, 256 - (i + 1) * 6, 1024, 6)
  }

  // Triángulos / montañas andinas estilizadas
  const peaks = [
    [0, 180, 140, 250, '#0d3b66'],
    [180, 160, 340, 240, '#8d2424'],
    [400, 165, 580, 245, '#19535f'],
    [620, 155, 810, 240, '#9c361c'],
    [820, 170, 1024, 245, '#1b4332'],
  ]
  for (const [x0, yTop, x1, yBot, col] of peaks) {
    c.fillStyle = col
    c.beginPath()
    c.moveTo(x0, yBot)
    c.lineTo((x0 + x1) * 0.5, yTop)
    c.lineTo(x1, yBot)
    c.closePath()
    c.fill()
  }

  // Chakanas (cruces andinas escalonadas)
  function chakana(cx, cy, r, col, inner) {
    c.fillStyle = col
    c.fillRect(cx - r, cy - r * 0.36, r * 2, r * 0.72)
    c.fillRect(cx - r * 0.36, cy - r, r * 0.72, r * 2)
    c.fillRect(cx - r * 0.68, cy - r * 0.68, r * 1.36, r * 1.36)
    c.fillStyle = inner
    c.fillRect(cx - r * 0.24, cy - r * 0.24, r * 0.48, r * 0.48)
  }
  for (const [cx, cy, r] of [
    [76, 128, 30],
    [340, 128, 28],
    [684, 128, 28],
    [948, 128, 30],
  ]) {
    chakana(cx, cy, r, '#f7c948', '#1565c0')
  }

  // Caretas de Diablada (ojos saltones, cuernos curvos y corona dorada)
  function diabloMask(cx, cy, s, mainCol, hornCol) {
    c.save()
    c.translate(cx, cy)
    // Rayos de aura detrás de la careta
    for (let i = 0; i < 16; i++) {
      const a = (i * PI) / 8
      c.strokeStyle = i % 2 ? '#ffd166' : '#ef476f'
      c.lineWidth = 4
      c.beginPath()
      c.moveTo(cos(a) * s * 0.7, sin(a) * s * 0.7)
      c.lineTo(cos(a) * s * 1.28, sin(a) * s * 1.28)
      c.stroke()
    }
    // Cuernos retorcidos
    for (const side of [-1, 1]) {
      c.strokeStyle = hornCol
      c.lineWidth = 10
      c.lineCap = 'round'
      c.beginPath()
      c.moveTo(side * s * 0.38, -s * 0.38)
      c.quadraticCurveTo(side * s * 0.95, -s * 0.95, side * s * 0.62, -s * 1.18)
      c.stroke()
    }
    // Rostro principal
    c.fillStyle = mainCol
    c.beginPath()
    c.ellipse(0, 0, s * 0.68, s * 0.74, 0, 0, PI * 2)
    c.fill()
    c.lineWidth = 3
    c.strokeStyle = '#ffd166'
    c.stroke()
    // Corona dorada
    c.fillStyle = '#f9c74f'
    c.beginPath()
    c.moveTo(-s * 0.45, -s * 0.56)
    c.lineTo(-s * 0.32, -s * 0.96)
    c.lineTo(-s * 0.1, -s * 0.7)
    c.lineTo(0, -s * 1.05)
    c.lineTo(s * 0.1, -s * 0.7)
    c.lineTo(s * 0.32, -s * 0.96)
    c.lineTo(s * 0.45, -s * 0.56)
    c.closePath()
    c.fill()
    // Ojos saltones brillantes
    for (const side of [-1, 1]) {
      c.fillStyle = '#fff8dc'
      c.beginPath()
      c.arc(side * s * 0.27, -s * 0.12, s * 0.18, 0, PI * 2)
      c.fill()
      c.fillStyle = '#111827'
      c.beginPath()
      c.arc(side * s * 0.27, -s * 0.12, s * 0.085, 0, PI * 2)
      c.fill()
      c.fillStyle = '#fefae0'
      c.beginPath()
      c.arc(side * s * 0.24, -s * 0.16, s * 0.032, 0, PI * 2)
      c.fill()
    }
    // Boca con colmillos
    c.fillStyle = '#2b0909'
    c.beginPath()
    c.ellipse(0, s * 0.32, s * 0.36, s * 0.17, 0, 0, PI * 2)
    c.fill()
    c.fillStyle = '#fffdf7'
    for (let k = -2; k <= 2; k++) {
      c.beginPath()
      c.moveTo(k * s * 0.11 - 4, s * 0.2)
      c.lineTo(k * s * 0.11, s * 0.36)
      c.lineTo(k * s * 0.11 + 4, s * 0.2)
      c.closePath()
      c.fill()
    }
    c.restore()
  }

  diabloMask(208, 134, 52, '#d62828', '#e9c46a')
  diabloMask(512, 134, 58, '#1d6f8a', '#f4a261')
  diabloMask(816, 134, 52, '#b5179e', '#ffd166')

  // Pátina sutil de hormigón pintado al sol
  for (let i = 0; i < 4000; i++) {
    c.fillStyle = i % 2 ? 'rgba(255,248,230,0.06)' : 'rgba(25,20,25,0.06)'
    c.fillRect(rnd() * 1024, rnd() * 256, 2 + rnd() * 3, 2 + rnd() * 2)
  }

  const map = new T.CanvasTexture(canvas)
  map.wrapS = T.RepeatWrapping
  map.wrapT = T.ClampToEdgeWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Textura de hormigón pulido para la pista del tobogán (dos carriles bruñidos).
function createChuteTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 512
  const c = canvas.getContext('2d')
  const rnd = random(5132009)

  c.fillStyle = '#9b9c9e'
  c.fillRect(0, 0, 256, 512)

  // Dos carriles pulidos por décadas de uso
  for (const cx of [64, 192]) {
    const g = c.createLinearGradient(cx - 46, 0, cx + 46, 0)
    g.addColorStop(0, '#8d8f92')
    g.addColorStop(0.25, '#acafb2')
    g.addColorStop(0.5, '#b8babe')
    g.addColorStop(0.75, '#acafb2')
    g.addColorStop(1, '#8d8f92')
    c.fillStyle = g
    c.fillRect(cx - 46, 0, 92, 512)
  }

  // Juntas transversales de dilatación del vaciado de hormigón
  c.fillStyle = '#6f7175'
  for (let y = 0; y < 512; y += 64) {
    c.fillRect(0, y, 256, 3)
  }

  // Micro-textura del cemento
  for (let i = 0; i < 6000; i++) {
    c.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(30,32,36,0.06)'
    c.fillRect(rnd() * 256, rnd() * 512, 1.5 + rnd() * 2, 3 + rnd() * 6)
  }

  const map = new T.CanvasTexture(canvas)
  map.wrapS = T.ClampToEdgeWrapping
  map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Acumulador de malla indexada con colores de vértice en coordenadas de mundo,
// descontando altitude(x, z) en cada vértice para que applyGrade() lo renderice
// exactamente a la cota absoluta deseada.
function worldBuilder() {
  const pos = []
  const col = []
  const idx = []
  const rgb = new T.Color()
  const mat = new T.Matrix4()
  const rot = new T.Quaternion()
  const up = new T.Vector3(0, 1, 0)
  const v = new T.Vector3()
  const s = new T.Vector3()
  const dir = new T.Vector3()
  const euler = new T.Euler()
  const cube = new T.BoxGeometry()

  // Añade un cuadrilátero en coordenadas absolutas (wx, yAbs, wz)
  function quadAbs(hex, a, b, c, d) {
    rgb.set(hex)
    const n = pos.length / 3
    for (const [wx, yAbs, wz] of [a, b, c, d]) {
      pos.push(wx, yAbs - altitude(wx, wz), wz)
      col.push(rgb.r, rgb.g, rgb.b)
    }
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3)
  }

  function addCubeAbs(hex, wx, yAbs, wz, w, h, d) {
    mat.compose(v.set(wx, yAbs, wz), rot, s.set(w, h, d))
    const p = cube.attributes.position
    const n = pos.length / 3
    rgb.set(hex)
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(mat)
      const ao = 0.94 + min(0.06, p.getY(i) * 0.12)
      pos.push(v.x, v.y - altitude(v.x, v.z), v.z)
      col.push(rgb.r * ao, rgb.g * ao, rgb.b * ao)
    }
    for (const k of cube.index.array) idx.push(n + k)
  }

  function boxAbs(hex, wx, yAbs, wz, w, h, d, ry = 0, rx = 0, rz = 0) {
    rot.setFromEuler(euler.set(rx, ry, rz, 'YXZ'))
    addCubeAbs(hex, wx, yAbs, wz, w, h, d)
  }

  function beamAbs(hex, a, b, thick) {
    dir.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const len = dir.length()
    if (len < 1e-4) return
    rot.setFromUnitVectors(up, dir.normalize())
    addCubeAbs(
      hex,
      (a[0] + b[0]) * 0.5,
      (a[1] + b[1]) * 0.5,
      (a[2] + b[2]) * 0.5,
      thick,
      len,
      thick,
    )
  }

  function finish() {
    cube.dispose()
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3))
    g.setIndex(idx)
    g.computeVertexNormals()
    const m = new T.Mesh(
      g,
      new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, shadowSide: T.BackSide }),
    )
    m.castShadow = m.receiveShadow = true
    return M.materializar(m, MATERIA, { cota: true, uso: 0.8 })
  }

  return { quadAbs, boxAbs, beamAbs, finish }
}

// Construye la malla texturizada de la pista del tobogán (3 tramos suaves).
function buildChuteMesh(chuteTex) {
  const pos = []
  const uv = []
  const idx = []
  const stepsS = 92
  const stepsR = 8
  const rHalf = 1.56
  for (let i = 0; i <= stepsS; i++) {
    const s = (i / stepsS) * 46.5
    const yBase = chuteAbsY(s)
    for (let j = 0; j <= stepsR; j++) {
      const f = j / stepsR
      const r = -rHalf + f * rHalf * 2
      // Perfil ligeramente cóncavo en cada carril con lomo central bajo
      const laneEdge = abs(abs(r) - 0.78)
      const dish = s < TOBOGAN_LENGTH ? 0.045 * (laneEdge / 0.78) ** 2 : 0
      const ridge = s < TOBOGAN_LENGTH - 0.6 && abs(r) < 0.16 ? 0.13 * (1 - abs(r) / 0.16) : 0
      const [wx, wz] = toboganToWorld(s, r)
      const yAbs = yBase + dish + ridge
      pos.push(wx, yAbs - altitude(wx, wz), wz)
      uv.push(f, s / 8.0)
      if (i > 0 && j > 0) {
        const k = i * (stepsR + 1) + j
        idx.push(k, k - 1, k - (stepsR + 1) - 1, k, k - (stepsR + 1) - 1, k - (stepsR + 1))
      }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({ map: chuteTex, side: T.DoubleSide })
  const mesh = new T.Mesh(g, mat)
  mesh.receiveShadow = true
  mesh.castShadow = false
  mesh.name = 'El Tobogán · pista'
  return mesh
}

// Construye los muros laterales con murales folklóricos (este y oeste).
function buildMuralWalls(muralTex) {
  const pos = []
  const uv = []
  const idx = []
  const segs = 64

  function addWall(rFace, flip) {
    const base = pos.length / 3
    for (let i = 0; i <= segs; i++) {
      const s = 0.6 + (i / segs) * (TOBOGAN_LENGTH - 1.4)
      const [wx, wz] = toboganToWorld(s, rFace)
      const alt = altitude(wx, wz)
      const yTop = chuteAbsY(s) + 0.64
      const yBot = min(alt - 0.25, chuteAbsY(s) - 1.05)
      const u = (s / 14.0) * 1.0
      pos.push(wx, yBot - alt, wz)
      uv.push(u, 0)
      pos.push(wx, yTop - alt, wz)
      uv.push(u, 1)
      if (i > 0) {
        const k = base + i * 2
        if (flip) idx.push(k - 2, k, k + 1, k - 2, k + 1, k - 1)
        else idx.push(k - 2, k + 1, k, k - 2, k - 1, k + 1)
      }
    }
  }

  // Cara exterior este (visible desde Plaza NE y Calle Baptista)
  addWall(2.03, false)
  // Cara oeste hacia la escalinata paralela (visible al subir los peldaños)
  addWall(-2.03, true)

  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({ map: muralTex, side: T.DoubleSide })
  const mesh = new T.Mesh(g, mat)
  mesh.receiveShadow = true
  mesh.name = 'El Tobogán · murales folklóricos'
  return mesh
}

// Construye la ermita blanca con cúpula azul de la Virgen del Socavón en la cima.
function buildHilltopShrine() {
  const cota = altitude(SHRINE_X, SHRINE_Z)
  const g = new T.Group()
  g.name = 'Ermita Virgen del Socavón (Calvario)'
  g.position.set(SHRINE_X, 0, SHRINE_Z)

  const pos = []
  const col = []
  const idx = []
  const rgb = new T.Color()
  const cube = new T.BoxGeometry()
  const cyl8 = new T.CylinderGeometry(1, 1, 1, 8)
  const sphere = new T.SphereGeometry(1, 12, 8, 0, PI * 2, 0, PI * 0.55)
  const mat = new T.Matrix4()
  const rot = new T.Quaternion()
  const euler = new T.Euler()
  const v = new T.Vector3()
  const sc = new T.Vector3()

  function emit(geom, hex, x, y, z, sx, sy, sz, ry = 0) {
    rot.setFromEuler(euler.set(0, ry, 0))
    mat.compose(v.set(x, y, z), rot, sc.set(sx, sy, sz))
    const p = geom.attributes.position
    const n = pos.length / 3
    rgb.set(hex)
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(mat)
      pos.push(v.x, v.y, v.z)
      col.push(rgb.r, rgb.g, rgb.b)
    }
    const ix = geom.index
    if (ix) {
      for (let i = 0; i < ix.count; i++) idx.push(n + ix.getX(i))
    } else {
      for (let i = 0; i < p.count; i++) idx.push(n + i)
    }
  }

  // Basamento circular de piedra enterrado profundamente en la ladera
  emit(cyl8, 0x9b8f80, 0, -1.65, 0, 4.4, 3.6, 4.4, PI / 8)
  // Terraza octogonal clara
  emit(cyl8, 0xd8cec0, 0, 0.24, 0, 4.5, 0.24, 4.5, PI / 8)
  // 8 pilares blancos del templete + tambor superior
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    const px = cos(a) * 2.55
    const pz = sin(a) * 2.55
    emit(cube, 0xf3f0e6, px, 2.25, pz, 0.44, 3.8, 0.44, -a)
    emit(cube, 0xcab699, px, 0.52, pz, 0.56, 0.36, 0.56, -a)
    emit(cube, 0xcab699, px, 4.12, pz, 0.54, 0.24, 0.54, -a)
  }
  // Cornisa octogonal y tambor de cúpula
  emit(cyl8, 0xf4f1e8, 0, 4.65, 0, 2.9, 1.0, 2.9, PI / 8)
  emit(cyl8, 0xc8b494, 0, 5.2, 0, 3.12, 0.22, 3.12, PI / 8)
  // Cúpula azul característica (#1f5fa8)
  emit(sphere, 0x1f5fa8, 0, 5.25, 0, 2.75, 2.6, 2.75)
  // Nervaduras claras en la cúpula
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4
    emit(cube, 0x3b82cf, cos(a) * 1.4, 6.55, sin(a) * 1.4, 0.14, 2.1, 0.14, -a)
  }
  // Linterna blanca y cruz dorada superior
  emit(cyl8, 0xf4f1e8, 0, 8.15, 0, 0.62, 0.9, 0.62, PI / 8)
  emit(sphere, 0x1f5fa8, 0, 8.58, 0, 0.66, 0.5, 0.66)
  emit(cube, 0xe5b84b, 0, 9.55, 0, 0.12, 1.25, 0.12)
  emit(cube, 0xe5b84b, 0, 9.72, 0, 0.72, 0.12, 0.12)

  // Pedestal interior y figura blanca/dorada de la Virgen
  emit(cyl8, 0xd4c3ab, 0, 0.85, 0, 0.92, 1.15, 0.92, PI / 8)
  emit(cyl8, 0xf7f5ee, 0, 2.25, 0, 0.45, 1.75, 0.45)
  emit(sphere, 0xe7c262, 0, 3.18, 0, 0.26, 0.34, 0.26)
  emit(cyl8, 0xe7c262, 0, 3.45, 0, 0.22, 0.2, 0.22)

  cube.dispose()
  cyl8.dispose()
  sphere.dispose()

  const geom = new T.BufferGeometry()
  geom.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geom.setAttribute('color', new T.Float32BufferAttribute(col, 3))
  geom.setIndex(idx)
  geom.computeVertexNormals()
  const mesh = new T.Mesh(geom, new T.MeshLambertMaterial({ vertexColors: true }))
  mesh.castShadow = mesh.receiveShadow = true
  M.materializar(mesh, MATERIA, { pie: 0.3 })
  g.add(mesh)
  levelObject(g, cota)
  return g
}

export function createTobogan(options = {}) {
  const group = new T.Group()
  group.name = 'El Tobogán del Socavón y Mirador'
  if (options.scene) options.scene.add(group)

  const p = getProfile()
  const yaw = Math.atan2(DX, DZ) // ~0.069 rad
  const b = worldBuilder()
  const fl = worldBuilder()
  const concrete = 0xa9aba8
  const concreteDark = 0x848688
  const coping = 0xd2cec5
  const stepFace = 0x8e867c
  const stepTop = 0xc3bab0
  const ochreWall = 0xc2a27d
  const iron = 0x2d3138
  const white = 0xf4f2eb

  // 1. Parapetos elevados (0.68 m) y muros de contención a ambos lados del tobogán
  const paraSegs = 44
  for (let i = 0; i < paraSegs; i++) {
    const s0 = (i / paraSegs) * TOBOGAN_LENGTH
    const s1 = ((i + 1) / paraSegs) * TOBOGAN_LENGTH
    const y0 = chuteAbsY(s0)
    const y1 = chuteAbsY(s1)
    for (const side of [-1, 1]) {
      const rIn = side * 1.56
      const rOut = side * 2.02
      const [x0i, z0i] = toboganToWorld(s0, rIn)
      const [x1i, z1i] = toboganToWorld(s1, rIn)
      const [x0o, z0o] = toboganToWorld(s0, rOut)
      const [x1o, z1o] = toboganToWorld(s1, rOut)
      const h0 = s0 > 41.5 ? 0.68 * (1 - (s0 - 41.5) / 2.6) : 0.68
      const h1 = s1 > 41.5 ? 0.68 * (1 - (s1 - 41.5) / 2.6) : 0.68
      const top0 = y0 + max(0.08, h0)
      const top1 = y1 + max(0.08, h1)
      const base0 = min(altitude(x0o, z0o) - 1.6, y0 - 1.6)
      const base1 = min(altitude(x1o, z1o) - 1.6, y1 - 1.6)

      // Cara superior (albardilla)
      b.quadAbs(coping, [x0i, top0, z0i], [x0o, top0, z0o], [x1o, top1, z1o], [x1i, top1, z1i])
      // Cara interior hacia la pista
      b.quadAbs(concrete, [x0i, y0, z0i], [x1i, y1, z1i], [x1i, top1, z1i], [x0i, top0, z0i])
      // Cara exterior estructural (detrás de los murales)
      b.quadAbs(concreteDark, [x0o, base0, z0o], [x0o, top0, z0o], [x1o, top1, z1o], [x1o, base1, z1o])
    }
    // Faldón inferior del lecho del tobogán en la cima (s = 0):
    // el centro ([-1.56, +1.56]) termina al ras de y0 para dejar el acceso 100% abierto;
    // sólo los dos parapetos laterales se cierran hasta y0 + 0.68.
    if (i === 0) {
      const [xlo, zlo] = toboganToWorld(0, -2.02)
      const [xli, zli] = toboganToWorld(0, -1.56)
      const [xri, zri] = toboganToWorld(0, 1.56)
      const [xro, zro] = toboganToWorld(0, 2.02)
      b.quadAbs(concreteDark, [xli, y0 - 1.5, zli], [xri, y0 - 1.5, zri], [xri, y0, zri], [xli, y0, zli])
      b.quadAbs(concreteDark, [xlo, y0 - 1.5, zlo], [xli, y0 - 1.5, zli], [xli, y0 + 0.68, zli], [xlo, y0 + 0.68, zlo])
      b.quadAbs(concreteDark, [xri, y0 - 1.5, zri], [xro, y0 - 1.5, zro], [xro, y0 + 0.68, zro], [xri, y0 + 0.68, zri])
    }
  }

  // Bordillo divisor central en relieve bajo (caminable)
  for (let i = 0; i < 36; i++) {
    const s0 = (i / 36) * (TOBOGAN_LENGTH - 1.2)
    const s1 = ((i + 1) / 36) * (TOBOGAN_LENGTH - 1.2)
    const [x0, z0] = toboganToWorld(s0, 0)
    const [x1, z1] = toboganToWorld(s1, 0)
    b.beamAbs(coping, [x0, chuteAbsY(s0) + 0.09, z0], [x1, chuteAbsY(s1) + 0.09, z1], 0.16)
  }

  // Remate superior de arranque: barras metálicas laterales en la salida
  for (const side of [-1, 1]) {
    const [x0, z0] = toboganToWorld(-0.8, side * 1.78)
    const [x1, z1] = toboganToWorld(1.2, side * 1.78)
    const yTop = p.hMirador + 0.95
    b.beamAbs(iron, [x0, p.hMirador, z0], [x0, yTop, z0], 0.065)
    b.beamAbs(iron, [x1, chuteAbsY(1.2) + 0.68, z1], [x1, chuteAbsY(1.2) + 1.15, z1], 0.065)
    b.beamAbs(iron, [x0, yTop, z0], [x1, chuteAbsY(1.2) + 1.15, z1], 0.06)
  }

  // 2. Escalinata paralela oeste (WAY 513200928 → 932 → 933)
  const rW = -4.74
  const rE = -2.04

  function addStairFlight(sStart, sEnd, steps) {
    for (let i = 0; i < steps; i++) {
      const a = sStart + ((sEnd - sStart) * i) / steps
      const c = sStart + ((sEnd - sStart) * (i + 1)) / steps
      const yLo = stairAbsY(c)
      const yHi = stairAbsY(a)
      const [xal, zal] = toboganToWorld(a, rW)
      const [xar, zar] = toboganToWorld(a, rE)
      const [xcl, zcl] = toboganToWorld(c, rW)
      const [xcr, zcr] = toboganToWorld(c, rE)
      // Huella horizontal (sin auto-sombra)
      fl.quadAbs(i % 2 ? stepTop : 0xbab1a6, [xal, yHi, zal], [xar, yHi, zar], [xcr, yHi, zcr], [xcl, yHi, zcl])
      // Contrahuella mirando al sur (+s)
      b.quadAbs(stepFace, [xcl, yLo, zcl], [xcr, yLo, zcr], [xcr, yHi, zcr], [xcl, yHi, zcl])
      // Muro lateral oeste de contención
      const base = min(altitude(xcl, zcl) - 1.8, yLo - 1.5)
      b.quadAbs(ochreWall, [xal, base, zal], [xcl, base, zcl], [xcl, yHi + 0.18, zcl], [xal, yHi + 0.18, zal])
    }
  }

  function addLanding(sNorth, sSouth, yAbs) {
    const [xnl, znl] = toboganToWorld(sNorth, rW)
    const [xnr, znr] = toboganToWorld(sNorth, rE)
    const [xsl, zsl] = toboganToWorld(sSouth, rW)
    const [xsr, zsr] = toboganToWorld(sSouth, rE)
    fl.quadAbs(0xc9bfb2, [xnl, yAbs, znl], [xnr, yAbs, znr], [xsr, yAbs, zsr], [xsl, yAbs, zsl])
    const baseN = min(altitude(xnl, znl) - 1.8, yAbs - 1.5)
    const baseS = min(altitude(xsl, zsl) - 1.8, yAbs - 1.5)
    b.quadAbs(ochreWall, [xnl, baseN, znl], [xsl, baseS, zsl], [xsl, yAbs + 0.22, zsl], [xnl, yAbs + 0.22, znl])
    // Borde de descanso
    b.beamAbs(coping, [xnl, yAbs + 0.16, znl], [xsl, yAbs + 0.16, zsl], 0.22)
  }

  // Tramos y descansos
  addStairFlight(0.0, 14.0, 32)
  addLanding(14.0, 16.6, p.hMid2)
  addStairFlight(16.6, 24.6, 18)
  addLanding(24.6, 27.6, p.hMid1)
  addStairFlight(27.6, 44.2, 36)

  // Rampa de enlace inferior en Plaza del Folklore (s = 44.2..46.6)
  for (let i = 0; i < 6; i++) {
    const a = 44.2 + (i / 6) * 2.4
    const c = 44.2 + ((i + 1) / 6) * 2.4
    const ya = stairAbsY(a)
    const yc = stairAbsY(c)
    const [xal, zal] = toboganToWorld(a, rW)
    const [xar, zar] = toboganToWorld(a, rE)
    const [xcl, zcl] = toboganToWorld(c, rW)
    const [xcr, zcr] = toboganToWorld(c, rE)
    fl.quadAbs(0xbdb4a9, [xal, ya, zal], [xar, ya, zar], [xcr, yc, zcr], [xcl, yc, zcl])
  }

  // Barandas metálicas de la escalinata paralela (ambos lados, abiertas en base y cima)
  const railS = [0.2, 7.0, 14.0, 16.6, 20.6, 24.6, 27.6, 33.0, 38.5, 43.8]
  for (const rRail of [rW + 0.08, rE - 0.08]) {
    for (let i = 0; i < railS.length; i++) {
      const s = railS[i]
      const [wx, wz] = toboganToWorld(s, rRail)
      const y = stairAbsY(s)
      b.beamAbs(iron, [wx, y, wz], [wx, y + 0.96, wz], 0.055)
      if (i > 0) {
        const sp = railS[i - 1]
        const [px, pz] = toboganToWorld(sp, rRail)
        const yp = stairAbsY(sp)
        b.beamAbs(iron, [px, yp + 0.94, pz], [wx, y + 0.94, wz], 0.06)
        b.beamAbs(iron, [px, yp + 0.48, pz], [wx, y + 0.48, wz], 0.04)
      }
    }
  }

  // Faroles peatonales a lo largo de la escalinata
  for (const sLamp of [15.3, 26.1, 41.5]) {
    const [wx, wz] = toboganToWorld(sLamp, rW - 0.22)
    const y = stairAbsY(sLamp)
    b.beamAbs(0x30363e, [wx, y, wz], [wx, y + 3.6, wz], 0.11)
    b.boxAbs(0xfff4cf, wx, y + 3.78, wz, 0.36, 0.42, 0.36, yaw)
    b.boxAbs(0x30363e, wx, y + 4.02, wz, 0.46, 0.09, 0.46, yaw)
  }

  // 3. Terraza Mirador / Calvario superior (s en [-7.2, 0.0], r en [-7.5, 2.3])
  // Termina exactamente en s = 0.0 para no superponerse con el arranque del tobogán ni la escalinata.
  const mirSlices = 6
  for (let i = 0; i < mirSlices; i++) {
    const s0 = -7.2 + (i / mirSlices) * 7.2
    const s1 = -7.2 + ((i + 1) / mirSlices) * 7.2
    const y0 = miradorAbsY(s0)
    const y1 = miradorAbsY(s1)
    const [x0l, z0l] = toboganToWorld(s0, -7.5)
    const [x0r, z0r] = toboganToWorld(s0, 2.3)
    const [x1l, z1l] = toboganToWorld(s1, -7.5)
    const [x1r, z1r] = toboganToWorld(s1, 2.3)
    fl.quadAbs(i % 2 ? 0xcfc4b2 : 0xc5b8a4, [x0l, y0, z0l], [x0r, y0, z0r], [x1r, y1, z1r], [x1l, y1, z1l])
  }
  // Muro de sostén sur y este del Mirador
  {
    const [xSL, zSL] = toboganToWorld(0.2, -7.5)
    const [xSM, zSM] = toboganToWorld(0.2, -4.74)
    const [xSR, zSR] = toboganToWorld(0.2, 2.3)
    const [xNR, zNR] = toboganToWorld(-7.2, 2.3)
    const yM = p.hMirador
    b.quadAbs(ochreWall, [xSL, yM - 2.6, zSL], [xSM, yM - 2.6, zSM], [xSM, yM, zSM], [xSL, yM, zSL])
    b.quadAbs(ochreWall, [xSR, yM - 2.2, zSR], [xNR, p.hNorth - 2.0, zNR], [xNR, p.hNorth, zNR], [xSR, yM, zSR])
    // Balaustrada blanca del Mirador sobre el borde sur mirando al Santuario
    b.beamAbs(white, [xSL, yM + 0.96, zSL], [xSM, yM + 0.96, zSM], 0.14)
    b.beamAbs(white, [xSL, yM + 0.16, zSL], [xSM, yM + 0.16, zSM], 0.16)
    for (let k = 0; k <= 6; k++) {
      const f = k / 6
      const [px, pz] = toboganToWorld(0.2, -7.45 + f * 2.65)
      b.beamAbs(white, [px, yM + 0.15, pz], [px, yM + 0.96, pz], 0.085)
    }
  }

  // 4. Gran Cruz Blanca Iluminada (~9.2 m) en el Mirador (s = -4.0, r = -6.05)
  const [cx, cz] = toboganToWorld(-4.0, -6.05)
  const cy = miradorAbsY(-4.0)
  // Pedestal escalonado de 3 gradas
  b.boxAbs(0xb5a898, cx, cy + 0.25, cz, 2.2, 0.5, 2.2, yaw)
  b.boxAbs(0xd5cab9, cx, cy + 0.72, cz, 1.75, 0.44, 1.75, yaw)
  b.boxAbs(white, cx, cy + 1.15, cz, 1.3, 0.42, 1.3, yaw)
  // Fuste vertical (8.0 m sobre pedestal → 9.35 m total) y brazos transversales (4.4 m)
  b.boxAbs(white, cx, cy + 5.35, cz, 0.58, 8.0, 0.46, yaw)
  b.boxAbs(white, cx, cy + 7.15, cz, 4.4, 0.52, 0.46, yaw)
  // Remates moldeados de los brazos
  b.boxAbs(coping, cx, cy + 9.4, cz, 0.68, 0.14, 0.56, yaw)
  for (const side of [-1, 1]) {
    const [bx, bz] = toboganToWorld(-4.0, -6.05 + side * 2.22)
    b.boxAbs(coping, bx, cy + 7.15, bz, 0.14, 0.62, 0.56, yaw)
  }

  // 5. Senda empedrada del Calvario (WAY 555820289) hacia la ermita de la Virgen
  const pathSegs = 14
  for (let i = 0; i < pathSegs; i++) {
    const t0 = (i / pathSegs) * PATH_LEN
    const t1 = ((i + 1) / pathSegs) * PATH_LEN
    const p0x = PATH_AX + PATH_UX * t0
    const p0z = PATH_AZ + PATH_UZ * t0
    const p1x = PATH_AX + PATH_UX * t1
    const p1z = PATH_AZ + PATH_UZ * t1
    const nx = -PATH_UZ * 1.45
    const nz = PATH_UX * 1.45
    const y0 = altitude(p0x, p0z) + (i === 0 ? p.hMirador - altitude(p0x, p0z) : 0.08)
    const y1 = altitude(p1x, p1z) + 0.08
    fl.quadAbs(
      i % 2 ? 0xc7bba9 : 0xbdb09d,
      [p0x - nx, y0, p0z - nz],
      [p0x + nx, y0, p0z + nz],
      [p1x + nx, y1, p1z + nz],
      [p1x - nx, y1, p1z - nz],
    )
  }

  // Franja luminosa de la cruz blanca (malla independiente con brillo cálido)
  const glowPos = []
  const glowIdx = []
  const gCube = new T.BoxGeometry()
  const gm = new T.Matrix4()
  const gq = new T.Quaternion().setFromEuler(new T.Euler(0, yaw, 0))
  const gv = new T.Vector3()
  const gs = new T.Vector3()
  function addGlow(wx, yAbs, wz, w, h, d) {
    gm.compose(gv.set(wx, yAbs, wz), gq, gs.set(w, h, d))
    const pt = gCube.attributes.position
    const n = glowPos.length / 3
    for (let i = 0; i < pt.count; i++) {
      gv.fromBufferAttribute(pt, i).applyMatrix4(gm)
      glowPos.push(gv.x, gv.y - altitude(gv.x, gv.z), gv.z)
    }
    for (const k of gCube.index.array) glowIdx.push(n + k)
  }
  // Banda frontal luminosa orientada al sur (hacia Plaza del Folklore)
  const [gx, gz] = toboganToWorld(-3.75, -6.05)
  addGlow(gx, cy + 5.38, gz, 0.22, 7.6, 0.08)
  addGlow(gx, cy + 7.15, gz, 4.05, 0.2, 0.08)
  gCube.dispose()
  const glowGeo = new T.BufferGeometry()
  glowGeo.setAttribute('position', new T.Float32BufferAttribute(glowPos, 3))
  glowGeo.setIndex(glowIdx)
  const glowMat = new T.MeshBasicMaterial({ color: 0xfffbe6 })
  const glowMesh = new T.Mesh(glowGeo, glowMat)
  glowMesh.name = 'Cruz del Socavón · iluminación'

  const concreteMesh = b.finish()
  concreteMesh.name = 'El Tobogán · estructura, escalinata y Mirador'
  const pavingMesh = fl.finish()
  pavingMesh.castShadow = false
  pavingMesh.receiveShadow = true
  pavingMesh.name = 'El Tobogán · pavimentos y huellas'
  const chuteTex = createChuteTexture()
  const muralTex = createMuralTexture()
  const chuteMesh = buildChuteMesh(chuteTex)
  const muralMesh = buildMuralWalls(muralTex)
  const shrineGroup = buildHilltopShrine()

  group.add(concreteMesh, pavingMesh, chuteMesh, muralMesh, glowMesh, shrineGroup)

  return {
    group,
    floor: toboganFloor,
    blocked: toboganBlocked,
    isChute,
    update(time, x, z) {
      group.visible = hypot(x - OX, z - OZ) < 420
    },
    dispose() {
      group.removeFromParent()
      chuteTex.dispose()
      muralTex.dispose()
      group.traverse((child) => {
        if (child.geometry) child.geometry.dispose()
        if (child.material) {
          if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose())
          else child.material.dispose()
        }
      })
    },
  }
}
