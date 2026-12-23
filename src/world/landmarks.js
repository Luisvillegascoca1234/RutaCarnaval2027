// Exterior landmarks. Local +z is the front of each façade. Coordinates are in metres.
import * as T from 'three'
import { createConvento, conventoFloor, conventoBlocked } from './convento'
import { createTobogan, toboganFloor, toboganBlocked, isChute } from './tobogan'
import { createHill, hillFloor } from './hill'
import { altitude, alzaOeste, descontarAlza } from './grade'
import { createCrossings, track } from './bridges'
import { createSocavon, socavonFloor, socavonBlocked, socavonInside } from './socavon'
import { createCivica, civicaFloor } from './civica'
import { createPlaza } from './plaza'
import { createNorthPaint } from './norteSkins'
import { createBolivarPaint } from './bolivarPintura'
import { muralJacha, medianVillarroel, revocarJardin } from './jardinJacha'
import { huerto, sinJardin } from './jardineria'
import { JACHA_POS, JACHA_YAW } from './plazuelaJacha'
import { carritosSeis } from './carritosSeis'
import { ubicarPuestoMier } from './montes'
import { sample } from './path'
import { flowerCarts } from './flowerCarts'
import { estacionJacha, panelVillarroel, cartelCarnavalVillarroel, railLamps } from './nortePlazuela'

const PI = Math.PI
const { sin, cos } = Math
const sides = [-1, 1]
const iron = 0x26413e
const noopMasonry = { box() {}, orb() {}, round() {}, beam() {}, verde: sinJardin }
const noopBlock = () => {}

// Bake each architectural ensemble into one indexed vertex-colour mesh.
function masonry() {
  const positions = [],
    normals = [],
    colours = [],
    indices = [],
    cache = new Map()
  const rot = new T.Euler(),
    quat = new T.Quaternion(),
    mat = new T.Matrix4(),
    normal = new T.Matrix3()
  const vec = new T.Vector3(),
    rgb = new T.Color(),
    up = new T.Vector3(0, 1, 0)
  function shape(key, make, colour, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, align = null) {
    if (!cache.has(key)) cache.set(key, make())
    const {
      attributes: { position: p, normal: n },
      index,
    } = cache.get(key)
    if (align) quat.setFromUnitVectors(up, align)
    else quat.setFromEuler(rot.set(rx, ry, rz, 'YXZ'))
    mat.compose(vec.set(x, y, z), quat, new T.Vector3(w, h, d))
    normal.getNormalMatrix(mat)
    rgb.set(colour)
    const offset = positions.length / 3
    for (let i = 0; i < p.count; i++) {
      vec.fromBufferAttribute(p, i).applyMatrix4(mat)
      positions.push(vec.x, vec.y, vec.z)
      vec.fromBufferAttribute(n, i).applyNormalMatrix(normal)
      normals.push(vec.x, vec.y, vec.z)
      const ao = 0.94 + Math.min(0.08, p.getY(i) * 0.14)
      colours.push(rgb.r * ao, rgb.g * ao, rgb.b * ao)
    }
    for (let i = 0; i < (index?.count || p.count); i++)
      indices.push(offset + (index ? index.getX(i) : i))
  }
  function box(...args) {
    shape('box', () => new T.BoxGeometry(), ...args)
  }
  function orb(...args) {
    shape('orb', () => new T.IcosahedronGeometry(1, 0), ...args)
  }
  function round(c, x, y, z, r, h, rt = r, n = 8, angle = 0) {
    const ratio = rt / r
    shape(
      'round' + n + '-' + ratio,
      () => new T.CylinderGeometry(ratio, 1, 1, n),
      c,
      x,
      y,
      z,
      r,
      h,
      r,
      0,
      angle,
    )
  }
  function beam(c, a, b, r, n = 6) {
    const dir = new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a))
    shape(
      'beam' + n,
      () => new T.CylinderGeometry(1, 1, 1, n),
      c,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      r,
      dir.length(),
      r,
      0,
      0,
      0,
      dir.normalize(),
    )
  }
  function mesh(material) {
    const g = new T.BufferGeometry()
    for (const [name, values] of [
      ['position', positions],
      ['normal', normals],
      ['color', colours],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(values, 3))
    g.setIndex(indices)
    for (const geometry of cache.values()) geometry.dispose()
    return new T.Mesh(g, material)
  }
  return { box, orb, round, beam, mesh }
}

// Teleférico & Monumento a la Virgen del Socavón elevation/span anchors (local Y above altitude(x,z)).
export const TELEFERICO_LOWER = [-17.96724, -67.11815]
export const TELEFERICO_UPPER = [-17.9745098, -67.1206075]
export const MONUMENTO_VIRGEN = [-17.9746967, -67.1205356]
const MONUMENT_BASE_Y = 159.5
const UPPER_TERRACE_Y = 158.4
const TELEFERICO_NODES = [
  [0.0, 9.0, 0.0], // Estación Socavón barrel-vault cable exit
  [0.026, 11.4, 0.0], // Pylon 1: lower station entry tower
  [0.097, 17.8, 0.0], // Pylon 2: Adolfo Mier / Linares north
  [0.543, 32.0, 0.0], // Pylon 3: Calle Linares / foot of Cerro Santa Bárbara
  [0.651, 58.0, 29.0], // Pylon 4: lower Santa Bárbara slope
  [0.923, 148.0, 130.0], // Pylon 5: upper Santa Bárbara shoulder
  [1.0, 164.5, UPPER_TERRACE_Y], // Estación Monumento Virgen cable portal
]
export const TELEFERICO_CABIN_COUNT = 16

export function telefericoElevation(t, reach = 849.1) {
  for (let i = 0; i < TELEFERICO_NODES.length - 1; i++) {
    const [t0, h0] = TELEFERICO_NODES[i],
      [t1, h1] = TELEFERICO_NODES[i + 1]
    if (t <= t1 || i === TELEFERICO_NODES.length - 2) {
      const u = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)))
      const sag = (t1 - t0) * reach * 0.0155
      return h0 + (h1 - h0) * u - 4 * sag * u * (1 - u)
    }
  }
  return TELEFERICO_NODES.at(-1)[1]
}

// Las alturas del cable se midieron sobre la rasante anterior al relieve del
// oeste. Las cabinas llevan cota absoluta, así no se tuercen con la ladera.
export function colgarTeleferico(cables, material) {
  descontarAlza(cables)
  const cabina = material.clone()
  cabina.userData.gradeDatum = 0
  return cabina
}
export const cotaCabina = (t, reach, x, z) => telefericoElevation(t, reach) + altitude(x, z) - alzaOeste(x, z)

// Monumento a la Virgen del Socavón (45.4 m on Cerro Santa Bárbara, opened 2013):
// Slatted light-gray octagonal chapel base, 360° glass observation gallery, white
// upturned crescent moon, bright ivory-white dark-starred mantle, crowned Christ Child,
// taper candle, and 4.8 m silver-aluminum openwork imperial crown.
export function summit(b) {
  const { box, round, orb, beam } = b
  const base = MONUMENT_BASE_Y
  const ivory = 0xeaece7,
    ivoryLight = 0xf2f4f0,
    ivoryShade = 0xdadcd7,
    slate = 0x8d949b,
    slateLight = 0xa3aab0,
    slateDark = 0x5d646c,
    glass = 0x26415a,
    glassHi = 0x3b607f,
    silver = 0xd2d7dc,
    silverBright = 0xe5e9ee,
    crystal = 0x6eaed6,
    star = 0x203556,
    skin = 0xdec4aa,
    flame = 0xe8b245

  // 1. Anchored stone summit podium + stepped plinth (extends -3 m into summit crown).
  round(0xa1a5aa, 0, base - 1.4, 0, 20.5, 3.2, 18.0, 16)
  round(0xc3c6c9, 0, base + 0.35, 0, 17.6, 0.7, 16.2, 16)

  // 2. Slatted light-gray octagonal concrete chapel base (8.3 m tall, base..base+8.6).
  round(slateDark, 0, base + 4.35, 0, 13.7, 8.1, 12.6, 8, PI / 8)
  for (let k = 0; k < 32; k++) {
    const a = (k * PI) / 16
    const rx = 14.05 * sin(a),
      rz = 14.05 * cos(a)
    // Leave portal recess open on front (+Z) face.
    if (cos(a) > 0.94 && Math.abs(sin(a)) < 0.22) continue
    box(k % 2 ? slate : slateLight, rx, base + 4.4, rz, 0.42, 8.2, 0.92, 0, a)
  }
  // Chapel front entrance portal (+Z) with dark bronze doors and white cross emblem.
  box(0x3a3531, 0, base + 2.5, 13.4, 3.8, 4.4, 0.5)
  box(slateLight, 0, base + 4.95, 13.75, 4.8, 0.55, 0.9)
  box(ivoryLight, 0, base + 6.5, 13.85, 0.35, 2.2, 0.25)
  box(ivoryLight, 0, base + 6.9, 13.85, 1.35, 0.32, 0.25)
  // Upper chapel cornice ring.
  round(0xb7bdc3, 0, base + 8.6, 0, 14.5, 0.52, 14.2, 16)

  // 3. 360° circular glass-walled observation gallery (3.2 m tall, base+8.6..base+11.9).
  round(glass, 0, base + 10.25, 0, 12.85, 3.15, 12.85, 24)
  round(glassHi, 0, base + 10.85, 0, 12.92, 0.85, 12.92, 24)
  for (let k = 0; k < 24; k++) {
    const a = (k * PI) / 12
    box(silver, 13.02 * sin(a), base + 10.25, 13.02 * cos(a), 0.2, 3.25, 0.26, 0, a)
  }
  // Cantilevered bright-white observation gallery roof deck + perimeter tubular rail.
  round(0xe4e7e3, 0, base + 12.0, 0, 13.95, 0.55, 13.85, 24)
  for (let k = 0; k < 24; k++) {
    const a0 = (k * PI) / 12,
      a1 = ((k + 1) * PI) / 12
    const r = 13.55
    beam(ivoryLight, [r * sin(a0), base + 13.15, r * cos(a0)], [r * sin(a1), base + 13.15, r * cos(a1)], 0.1)
    beam(ivoryLight, [r * sin(a0), base + 12.25, r * cos(a0)], [r * sin(a0), base + 13.2, r * cos(a0)], 0.08)
  }

  // 4. Large white upturned crescent moon beneath the Virgin's robes (sculpted bright front + shaded rim).
  const moonPts = 14
  for (let k = 0; k < moonPts; k++) {
    const u0 = (k / moonPts) * 2 - 1,
      u1 = ((k + 1) / moonPts) * 2 - 1
    const p0 = [u0 * 11.8, base + 12.9 + 5.6 * u0 * u0, 2.8 + 2.8 * (1 - u0 * u0)]
    const p1 = [u1 * 11.8, base + 12.9 + 5.6 * u1 * u1, 2.8 + 2.8 * (1 - u1 * u1)]
    const thickness = 1.65 * (1 - 0.7 * ((u0 + u1) * 0.5) ** 2)
    beam(0xf7f8f4, p0, p1, thickness, 8)
    beam(0xcdd2d8, [p0[0], p0[1] - 0.55, p0[2] - 0.2], [p1[0], p1[1] - 0.55, p1[2] - 0.2], thickness * 0.72, 6)
  }
  for (const s of sides) {
    orb(0xf7f8f4, s * 11.85, base + 18.6, 2.85, 0.55, 0.95, 0.55)
  }

  // 5. 32 m bright ivory-white Virgin statue (base+12.3 .. base+41.0).
  round(ivory, 0, base + 18.6, 0, 10.6, 12.6, 6.9, 24)
  round(ivoryLight, 0, base + 29.2, 0, 7.0, 9.2, 4.9, 24)
  // Flowing sculpted vertical robe drapery folds.
  for (let k = 0; k < 20; k++) {
    const a = (k * PI) / 10
    const col = k % 2 ? ivoryLight : ivoryShade
    beam(col, [10.45 * sin(a), base + 12.6, 10.45 * cos(a)], [5.2 * sin(a), base + 33.4, 5.2 * cos(a)], 0.52)
  }
  // Flared outer mantle wings + broad shoulders.
  for (const s of sides) {
    beam(ivory, [s * 4.5, base + 33.2, -0.4], [s * 8.1, base + 20.5, 1.0], 2.15)
    beam(ivoryLight, [s * 3.1, base + 33.6, 0.7], [s * 6.0, base + 27.6, 4.2], 1.9)
  }
  orb(ivoryLight, 0, base + 34.4, 0.1, 6.2, 3.8, 5.0)

  // Scattered dark metallic-blue stars across the ivory-white mantle.
  for (const [deg, h, rad] of [
    [-68, 16.5, 9.6], [-42, 17.5, 9.3], [-15, 16.8, 9.5], [18, 17.2, 9.4], [48, 16.6, 9.6], [74, 17.4, 9.3],
    [-82, 22.0, 8.1], [-52, 22.8, 8.0], [-24, 21.6, 8.2], [8, 22.5, 8.0], [36, 21.8, 8.2], [64, 22.7, 8.0],
    [-66, 27.5, 6.7], [-34, 28.0, 6.6], [2, 27.2, 6.7], [30, 28.2, 6.6], [62, 27.4, 6.7],
    [-125, 19.0, 8.9], [-160, 23.0, 7.9], [155, 22.5, 8.0], [120, 18.8, 8.9],
    [-145, 28.5, 6.5], [140, 28.0, 6.6],
  ]) {
    const a = (deg * PI) / 180
    orb(star, rad * sin(a), base + h, rad * cos(a), 0.42, 0.42, 0.24)
  }

  // Head, veil hood, and serene sculpted face.
  round(ivoryLight, 0, base + 37.6, -0.3, 4.5, 6.8, 3.1, 16)
  orb(skin, 0, base + 37.0, 2.35, 2.55, 3.1, 2.4)
  orb(ivoryLight, 0, base + 38.8, -0.1, 3.45, 3.0, 3.45)

  // Left arm (+X) cradling the crowned Christ Child.
  orb(ivoryLight, 4.7, base + 29.4, 4.5, 1.9, 3.2, 2.0)
  orb(skin, 4.7, base + 32.8, 4.7, 1.35, 1.55, 1.35)
  // Miniature silver-aluminum openwork crown on Christ Child.
  round(silver, 4.7, base + 34.4, 4.7, 1.15, 0.6, 1.35, 12)
  for (let k = 0; k < 6; k++) {
    const a = (k * PI) / 3
    beam(
      silverBright,
      [4.7 + 1.2 * sin(a), base + 34.6, 4.7 + 1.2 * cos(a)],
      [4.7, base + 35.85, 4.7],
      0.13,
    )
  }
  orb(silverBright, 4.7, base + 36.05, 4.7, 0.24, 0.34, 0.24)

  // Right arm (-X) holding the tall white taper candle with warm flame.
  beam(ivoryLight, [-5.9, base + 27.2, 4.5], [-5.9, base + 34.6, 4.5], 0.48)
  orb(flame, -5.9, base + 35.4, 4.5, 0.52, 1.05, 0.52)

  // 6. 4.8 m tall × 4.0 m Ø silver-aluminum openwork imperial crown + lightning rod.
  round(silver, 0, base + 41.2, 0, 2.55, 1.05, 2.85, 16)
  for (let k = 0; k < 12; k++) {
    const a = (k * PI) / 6
    // Crystal resin inlays around diadem band.
    if (k % 2 === 0) orb(crystal, 2.8 * sin(a), base + 41.25, 2.8 * cos(a), 0.32, 0.36, 0.28)
    // Arched silver openwork imperial ribs curving outward then inward to crown apex.
    const p0 = [2.75 * sin(a), base + 41.5, 2.75 * cos(a)]
    const p1 = [3.75 * sin(a), base + 43.3, 3.75 * cos(a)]
    const p2 = [2.25 * sin(a), base + 45.0, 2.25 * cos(a)]
    const p3 = [0, base + 45.55, 0]
    beam(silverBright, p0, p1, 0.2)
    beam(silverBright, p1, p2, 0.18)
    beam(silverBright, p2, p3, 0.16)
    orb(silverBright, 3.9 * sin(a), base + 43.65, 3.9 * cos(a), 0.26, 0.4, 0.26)
  }
  orb(silverBright, 0, base + 45.85, 0, 0.62, 0.62, 0.62)
  beam(silver, [0, base + 46.2, 0], [0, base + 48.2, 0], 0.12)
  beam(silver, [-0.65, base + 47.0, 0], [0.65, base + 47.0, 0], 0.1)
}

// Adjacent modern white Estación Monumento Virgen terrace on Cerro Santa Bárbara.
export function upperTerminal(b) {
  const { box, round, beam } = b
  const y0 = UPPER_TERRACE_Y
  const white = 0xeceeea,
    shell = 0xe4e7eb,
    roof = 0xdce0e6,
    blue = 0x1644b4,
    glass = 0x24394e,
    lawn = 0x4f8d48,
    lawnLight = 0x5ea055,
    concrete = 0xbec3c8

  // Deep stone-gray concrete retaining wall with architectural buttresses anchoring terrace cleanly into Cerro Santa Bárbara.
  box(0x9ca1a7, 0, y0 - 6.0, 0, 28.8, 12.0, 23.8)
  for (let i = -3; i <= 3; i++) {
    box(0xb4b9be, i * 4.2, y0 - 5.8, -12.0, 0.65, 11.6, 0.45)
    box(0xb4b9be, i * 4.2, y0 - 5.8, 12.0, 0.65, 11.6, 0.45)
  }
  // Broad white viewing terrace deck.
  box(white, 0, y0 + 0.18, 0, 29.6, 0.36, 24.6)

  // Curved green astro-turf lawns flanking the white viewing terrace.
  for (const s of sides) {
    round(lawn, s * 10.2, y0 + 0.44, 4.4, 4.8, 0.22, 4.8, 14)
    round(lawnLight, s * 10.2, y0 + 0.46, -4.8, 4.3, 0.22, 4.3, 14)
    box(white, s * 10.2, y0 + 0.47, 0, 1.4, 0.2, 18.0)
  }

  // Sleek white horizontal tubular terrace railings along outer perimeter.
  const rx = 14.55,
    rz = 12.05
  for (const h of [0.55, 0.95, 1.32]) {
    for (const s of sides) {
      beam(white, [s * rx, y0 + h, -rz], [s * rx, y0 + h, rz], 0.06)
      beam(white, [-rx, y0 + h, s * rz], [rx, y0 + h, s * rz], 0.06)
    }
  }
  for (let i = -4; i <= 4; i++) {
    for (const s of sides) {
      box(white, s * rx, y0 + 0.72, i * 2.8, 0.09, 1.38, 0.09)
      box(white, i * 3.4, y0 + 0.72, s * rz, 0.09, 1.38, 0.09)
    }
  }

  // Modern white upper cableway terminal building aligned with arriving cables (z = 0).
  box(shell, 0, y0 + 3.6, 1.5, 13.6, 6.8, 17.5)
  box(glass, 0, y0 + 4.1, 1.5, 13.85, 3.1, 15.2)
  box(blue, 0, y0 + 2.25, 1.5, 13.92, 0.75, 17.7)
  box(white, 0, y0 + 7.15, 1.5, 14.4, 0.55, 18.2)
  // Ribbed silver-white barrel-vault roof matching Estación Socavón.
  for (let j = 0; j < 14; j++) {
    const a = ((j + 0.5) * PI) / 14
    box(
      j % 2 ? roof : 0xcbd1d9,
      3.5 * cos(a),
      y0 + 7.2 + 2.6 * sin(a),
      0.8,
      0.78,
      0.18,
      19.2,
      0,
      0,
      a + PI / 2,
    )
  }
  // Cable entry throat portal facing NNE (-Z) toward Cerro/Plaza del Folklore.
  box(0x28323e, 0, y0 + 6.0, -7.35, 6.2, 3.2, 0.4)
}

// Build modern crimson-red & matte-black panoramic Teleférico cabin geometry with white 'T' logo.
export function buildTelefericoCabin(makeMasonry) {
  const cabin = makeMasonry()
  const crimson = 0xb81d2b,
    black = 0x1d1e22,
    tinted = 0x1a232e,
    steel = 0x525861,
    white = 0xf3f5f7

  // Overhead rope grip carriage + curved steel hanger arm locked to cable at y = 0.
  cabin.box(steel, 0, 0.02, 0, 0.28, 0.24, 0.64)
  cabin.beam(steel, [0, -0.05, 0], [0, -1.22, 0], 0.095)
  cabin.beam(steel, [0, -1.16, 0], [0, -1.32, 0], 0.16)
  // Matte-black & crimson aerodynamic roof cap.
  cabin.box(black, 0, -1.36, 0, 2.38, 0.16, 2.26)
  cabin.box(crimson, 0, -1.46, 0, 2.46, 0.12, 2.34)
  // Dark tinted panoramic glass cabin body + slim matte-black corner posts.
  cabin.box(tinted, 0, -2.14, 0, 2.34, 1.24, 2.22)
  for (const s of sides) {
    for (const i of sides) cabin.box(black, s * 1.15, -2.14, i * 1.09, 0.11, 1.32, 0.11)
    cabin.box(black, s * 1.18, -2.14, 0, 0.05, 1.24, 0.08)
  }
  // Crimson-red sculpted lower cabin body + matte-black bumper base.
  cabin.box(crimson, 0, -3.14, 0, 2.42, 0.84, 2.28)
  cabin.box(black, 0, -3.6, 0, 2.26, 0.16, 2.12)
  // Circular white 'T' logo badge on both sides of the crimson lower cabin.
  for (const s of sides) {
    const x = s * 1.225
    cabin.orb(white, x, -3.12, 0, 0.04, 0.29, 0.29)
    cabin.box(crimson, x + s * 0.025, -3.02, 0, 0.03, 0.065, 0.28)
    cabin.box(crimson, x + s * 0.025, -3.16, 0, 0.03, 0.26, 0.068)
  }
  return cabin
}

// Build 5 steel support pylons and segmented catenary haul cables between lower and upper terminals.
export function buildTelefericoLine(b, reach) {
  const { box, beam, round, orb } = b
  const mast = 0x828991,
    gantry = 0x5a616a,
    concrete = 0xa2a6ab,
    sheave = 0x353b42,
    pulley = 0xbac0c7,
    cableCol = 0x363b42

  // 5 real OSM steel support pylons (nodes 1..5).
  for (let i = 1; i <= 5; i++) {
    const [t, h, groundY] = TELEFERICO_NODES[i]
    const z = t * reach
    const footY = groundY - 2.5
    const towerH = h - footY
    // Concrete base pier anchored into ground/hillside.
    round(concrete, 0, groundY + 0.55, z, 1.05, 3.1, 0.85, 8)
    // Tapered tubular steel mast.
    round(mast, 0, footY + towerH / 2, z, 0.86, towerH, 0.46, 10)
    // Steel cross-arm gantry + diagonal struts.
    box(gantry, 0, h - 0.34, z, 6.4, 0.46, 0.66)
    for (const s of sides) {
      beam(gantry, [0, h - 2.1, z], [s * 2.85, h - 0.34, z], 0.2)
      // Dual roller-sheave battery frames and pulley wheels on each cable line.
      box(sheave, s * 2.0, h - 0.16, z, 0.22, 0.26, 4.4)
      for (let j = -3; j <= 3; j++) {
        orb(sheave, s * 2.0, h + 0.06, z + j * 0.6, 0.16, 0.28, 0.28)
        orb(pulley, s * 2.11, h + 0.06, z + j * 0.6, 0.09, 0.19, 0.19)
      }
    }
    // Upper maintenance catwalk rails.
    for (const v of sides) {
      beam(pulley, [-3.0, h + 0.62, z + v * 0.56], [3.0, h + 0.62, z + v * 0.56], 0.055)
    }
  }

  // Smooth segmented catenary cables connecting Estación Socavón -> 5 pylons -> Estación Monumento Virgen.
  const sub = 6
  for (let i = 0; i < TELEFERICO_NODES.length - 1; i++) {
    const t0 = TELEFERICO_NODES[i][0],
      t1 = TELEFERICO_NODES[i + 1][0]
    for (let k = 0; k < sub; k++) {
      const a = t0 + ((t1 - t0) * k) / sub,
        c = t0 + ((t1 - t0) * (k + 1)) / sub
      const ha = telefericoElevation(a, reach),
        hc = telefericoElevation(c, reach)
      for (const s of sides) beam(cableCol, [s * 2.0, ha, a * reach], [s * 2.0, hc, c * reach], 0.055, 4)
    }
  }
}

function buildCoreLandmarks(scene, project, festival, progressive) {
  const material = new T.MeshLambertMaterial({ vertexColors: true })
  const distant = new T.MeshLambertMaterial({ vertexColors: true, fog: false })
  const obstacles = [],
    clusters = [],
    pieces = [],
    cleanups = []
  function add(coord, yaw, build, far = false, onBuild = null) {
    const { x, z } = Array.isArray(coord) ? project(coord) : coord
    const block = (u, v, r) =>
      obstacles.push({ x: x + u * cos(yaw) + v * sin(yaw), z: z - u * sin(yaw) + v * cos(yaw), r })
    if (far) {
      const b = masonry()
      build(b, block)
      const mesh = b.mesh(distant)
      mesh.rotation.y = yaw
      mesh.position.set(x, 0, z)
      mesh.receiveShadow = true
      mesh.castShadow = false
      scene.add(mesh)
      pieces.push(mesh)
      return mesh
    }
    build(noopMasonry, block)
    const holder = new T.Group()
    holder.rotation.y = yaw
    holder.position.set(x, 0, z)
    holder.visible = false
    scene.add(holder)
    pieces.push(holder)
    clusters.push({ holder, build, built: false, onBuild })
    return holder
  }
  const northPaint = createNorthPaint(scene, { progressive })
  const lamps = railLamps(track, add)
  flowerCarts(add)
  ubicarPuestoMier(add)
  carritosSeis(add)
  add(JACHA_POS, JACHA_YAW, estacionJacha, false, (holder, obra) => {
    cleanups.push(revocarJardin(obra), muralJacha(holder))
  })
  const cruce = sample(187.22)
  add(
    { x: cruce.x - 24.35 * cos(cruce.yaw), z: cruce.z + 24.35 * sin(cruce.yaw) },
    cruce.yaw - PI / 2,
    medianVillarroel,
    false,
    (_, obra) => cleanups.push(revocarJardin(obra)),
  )
  const cartelCarnaval = add(
    { x: -72.92, z: 196.371 },
    -Math.atan2(5.11, 8.32),
    panelVillarroel,
    false,
    (holder) => {
      cleanups.push(cartelCarnavalVillarroel(holder))
    },
  )
  const hill = createHill(scene, masonry, { progressive })
  const crossings = createCrossings(scene, masonry, festival)
  obstacles.push(...crossings.obstacles)
  add(MONUMENTO_VIRGEN, PI - 0.3, summit, true)
  const start = project(TELEFERICO_LOWER),
    end = project(TELEFERICO_UPPER)
  const yaw = Math.atan2(end.x - start.x, end.z - start.z)
  const reach = Math.hypot(end.x - start.x, end.z - start.z)
  const upperStation = add(TELEFERICO_UPPER, yaw, upperTerminal, true)
  const cableway = add(TELEFERICO_LOWER, yaw, (b) => buildTelefericoLine(b, reach), true)
  const colgante = colgarTeleferico(cableway, distant)
  const proto = buildTelefericoCabin(masonry).mesh(colgante)
  const gondolas = new T.InstancedMesh(proto.geometry, colgante, TELEFERICO_CABIN_COUNT)
  gondolas.frustumCulled = false
  scene.add(gondolas)
  pieces.push(gondolas)
  const pose = new T.Matrix4()
  const lampSet = new Set(lamps)

  function updateCore(time, x, z, aerial, aligned, { firstFrame = false, urgent = false } = {}) {
    if (!progressive || !firstFrame || (urgent && x < -1200)) hill.ensureBuilt()
    northPaint.update(x, z)
    // Las panoramicas historicas son anteriores al teleferico.
    gondolas.visible = cableway.visible = upperStation.visible = !aligned
    crossings.update(x, z, aerial, aligned)
    for (const item of clusters) {
      const g = item.holder
      const near = Math.hypot(g.position.x - x, g.position.z - z) < 302
      const visible =
        near &&
        (g !== cartelCarnaval || festival.visible) &&
        (!lampSet.has(g) || (!aerial && !festival.visible))
      if (visible && !item.built) {
        item.built = true
        const b = masonry()
        const plantado = (item.huerto = huerto(g))
        b.verde = plantado.verde
        item.build(b, noopBlock)
        plantado.montar()
        const built = b.mesh(material)
        built.receiveShadow = true
        built.castShadow = true
        g.add(built)
        item.onBuild?.(g, built)
        item.build = item.onBuild = null
      }
      if (visible) item.huerto.acercar(Math.hypot(g.position.x - x, g.position.z - z))
      g.visible = visible
    }
    const perSide = TELEFERICO_CABIN_COUNT / 2
    for (let i = 0; i < TELEFERICO_CABIN_COUNT; i++) {
      const side = i < perSide ? 1 : -1
      let t = (time / 192 + (i % perSide) / perSide) % 1
      if (side < 0) t = 1 - t
      const cx = start.x + (end.x - start.x) * t + side * 2.0 * cos(yaw)
      const cz = start.z + (end.z - start.z) * t - side * 2.0 * sin(yaw)
      pose.makeRotationY(yaw).setPosition(cx, cotaCabina(t, reach, cx, cz), cz)
      gondolas.setMatrixAt(i, pose)
    }
    gondolas.instanceMatrix.needsUpdate = true
  }

  function disposeCore() {
    for (const fn of cleanups) fn()
    for (const item of clusters) item.huerto?.soltar()
    northPaint.dispose()
    hill.dispose()
    crossings.dispose()
    for (const obj of pieces) {
      scene.remove(obj)
      obj.traverse((child) => child.geometry?.dispose())
    }
    gondolas.dispose()
    material.dispose()
    distant.dispose()
    colgante.dispose()
  }

  return {
    obstacles,
    hill,
    northPaint,
    updateCore,
    disposeCore,
  }
}

export function createLandmarks(scene, project, festival, { progressive = false } = {}) {
  const core = buildCoreLandmarks(scene, project, festival, progressive)
  const bolivarPaint = createBolivarPaint(scene)
  const cloister = createConvento(scene, project)
  const tobogan = createTobogan({ scene })
  const church = createSocavon(scene, project)
  const plaza = createPlaza(scene, project)
  core.obstacles.push(...plaza.obstacles)
  const avenue = createCivica(scene, project, festival)
  core.obstacles.push(...avenue.obstacles)
  return {
    obstacles: core.obstacles,
    church,
    hill: core.hill,
    plaza,
    cloister,
    tobogan,
    festivalObstacles: avenue.festivalObstacles,
    civicaFloor,
    hillFloor,
    conventoFloor,
    toboganFloor,
    socavonFloor,
    isChute,
    preloadAt(x, z) {
      core.northPaint.preloadAt(x, z)
    },
    hasPending() {
      return !core.hill.isBuilt()
    },
    update(time, x, z, aerial, aligned, opts) {
      core.updateCore(time, x, z, aerial, aligned, opts)
      bolivarPaint.update(x, z)
      cloister.update(time, x, z)
      tobogan.update(time, x, z)
      church.update(time, x, z, aerial)
      plaza.update(time, x, z)
      avenue.update(time, x, z)
    },
    dispose() {
      bolivarPaint.dispose()
      cloister.dispose()
      tobogan.dispose()
      church.dispose()
      plaza.dispose()
      avenue.dispose()
      core.disposeCore()
    },
  }
}

export {
  createConvento,
  createTobogan,
  createHill,
  createSocavon,
  createCivica,
  createPlaza,
  createBolivarPaint,
  conventoFloor,
  conventoBlocked,
  toboganFloor,
  toboganBlocked,
  socavonFloor,
  socavonBlocked,
  socavonInside,
  civicaFloor,
  hillFloor,
  isChute,
}
