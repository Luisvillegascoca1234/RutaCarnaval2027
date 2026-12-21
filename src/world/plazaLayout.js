import { sample } from './path'

// Single source of truth for Plaza 10 de Febrero geometry, obstacles, beds,
// and street furniture (Option A drop-in inside existing street curbs).
// Pure JS (zero Three.js imports) so walk.js startup stays lightweight.
const { sin, cos, PI, atan2, hypot, sqrt } = Math
const TAU = 2 * PI
const sides = [-1, 1]

export const PLAZA_COORD = [-17.96957, -67.11473]
export const PLAZA_ROT = 0.3
export const PLAZA_COS = cos(PLAZA_ROT)
export const PLAZA_SIN = sin(PLAZA_ROT)

// Canonical interior landmarks in plaza local (u, v) metres:
// +u East (La Plata), -u West (Pres. Montes), -v North (Adolfo Mier), +v South (Bolivar).
export const FOUNTAIN = [6.5, 0.2]
export const GLORIETA = [-18.3, 0.2]
export const GLORIETA_STAIRS = [-13.24, 0.2]
export const ARCE = [33.8, 0.2]
export const NORTH_MEMORIAL = [6.5, -18.8]
export const SOUTH_MEMORIAL = [6.5, 17.9]
export const SOUTH_STATUE = [6.5, 30.4]
export const STOP8_LOCAL = [20.5, 0.2]

export function localToWorld(centre, u, v) {
  return {
    x: centre.x + PLAZA_COS * u - PLAZA_SIN * v,
    z: centre.z + PLAZA_SIN * u + PLAZA_COS * v,
  }
}

export function worldToLocal(centre, x, z) {
  const dx = x - centre.x,
    dz = z - centre.z
  return [dx * PLAZA_COS + dz * PLAZA_SIN, dz * PLAZA_COS - dx * PLAZA_SIN]
}

// Block[418] outer curb helpers and parallel tapered east garden fence
// (keeping Calle La Plata sidewalk a rock-steady ~8.2 m from north to south).
export const eastCurbU = (v) => 46.678 - 0.05193 * v
export const eastFenceU = (v) => 38.3 - 0.05193 * v
export const northCurbV = (u) => -40.049 - 0.007343 * (u + 33.602)
export const EAST_YAW = atan2(0.99865, 0.05186)

const round2 = (n) => Math.round(n * 100) / 100
const pt = (u, v) => [round2(u), round2(v)]

// Outer paved rim polygon flush ~0.20 m inside block[418] outer curbs (N, E, S)
// and flush with west curb (u = -33.45, clearing Presidente Montes parked cars
// at u = -33.655), with realistic ~4.5 x 4.5 m ochavas on all 4 corners.
export const RIM = [
  [-28.95, -39.89], // NW-N
  [43.8, -40.42], // NE-N
  [48.32, -35.9], // NE-E
  [44.69, 34.4], // SE-E
  [40.19, 38.86], // SE-S
  [-28.95, 38.86], // SW-S
  [-33.45, 34.36], // SW-W
  [-33.45, -35.39], // NW-W
]

function ellipseRing(cx, cz, rx, rz, n) {
  const ring = []
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n
    ring.push(pt(cx + rx * cos(a), cz + rz * sin(a)))
  }
  return ring
}

function arcPoints(cx, cz, r, a0, a1, steps) {
  const out = []
  for (let i = 0; i <= steps; i++) {
    const a = a0 + ((a1 - a0) * i) / steps
    out.push(pt(cx + r * cos(a), cz + r * sin(a)))
  }
  return out
}

// 1. Four small fountain parterres centered on FOUNTAIN (+6.5, +0.2):
// outer +/-7.70 m (chamfered 0.60 m), inner +/-1.70 m, concave arc r = 5.35 m.
export const FOUNTAIN_PARTERRES = []
for (const s of sides) {
  for (const t of sides) {
    const p = (du, dv) => pt(FOUNTAIN[0] + s * du, FOUNTAIN[1] + t * dv)
    const ring = [p(1.7, 7.7), p(7.1, 7.7), p(7.7, 7.1), p(7.7, 1.7)]
    const aStart = Math.asin(1.7 / 5.35)
    const aEnd = PI / 2 - aStart
    for (let i = 0; i <= 10; i++) {
      const a = aStart + ((aEnd - aStart) * i) / 10
      ring.push(p(5.35 * cos(a), 5.35 * sin(a)))
    }
    const flowers = []
    for (let i = 0; i < 8; i++) {
      const tint = i % 2 ? 0xffc526 : 0xf55e23
      flowers.push([...p(2.22 + i * 0.68, 7.14), 0.34, tint])
      flowers.push([...p(7.14, 2.22 + i * 0.68), 0.34, tint])
    }
    FOUNTAIN_PARTERRES.push({ s, t, ring, yucca: [...p(5.55, 5.55), 3.22], flowers })
  }
}

// 2. Eight main parterre garden beds (Option A):
// North fence v = -32.35 (~8.0 m N sidewalk)
// South fence v = +31.50 (~7.5 m S sidewalk)
// West fence  u = -25.70 (~7.75 m W sidewalk)
// East fence  u = eastFenceU(v) (~8.2 m E sidewalk, parallel to La Plata curb)
const V_NORTH = -32.35
const V_SOUTH = 31.5
const U_WEST = -25.7
const [U0, V0] = FOUNTAIN

function buildMainParterres() {
  const beds = []
  const flowerPalette = [0xe74933, 0xf8b72d, 0xfff8d4, 0xcd4479]

  // NW-N (s = -1) & NE-N (s = +1) with concave r = 5.0 m cutout around North Memorial.
  const nArcDy = sqrt(5 * 5 - 2 * 2) // 4.583
  for (const s of sides) {
    const px = (du) => U0 + s * du
    const arcPts = []
    for (let i = 0; i <= 6; i++) {
      const a = atan2(nArcDy, 2) - ((2 * atan2(nArcDy, 2)) * i) / 6
      arcPts.push(pt(U0 + s * 5 * cos(a), NORTH_MEMORIAL[1] + 5 * sin(a)))
    }
    const ring = [
      pt(px(2.0), V0 - 10.7),
      pt(px(7.7), V0 - 10.7),
      pt(px(28.35), V_NORTH + 1.2),
      pt(px(27.15), V_NORTH),
      pt(px(2.6), V_NORTH),
      pt(px(2.0), V_NORTH + 0.6),
      ...arcPts.reverse(),
    ]
    const flowers = []
    for (let i = 0; i < 8; i++) {
      const d = 2.6 + i * 2.55
      flowers.push([
        round2(px(7.7 + d - 1.15)),
        round2(V0 - 10.7 - d - 0.55),
        0.52,
        flowerPalette[(i + (s < 0 ? 1 : 0)) % 4],
      ])
    }
    const shrubs = [
      pt(px(7.2), V0 - 16.0),
      pt(px(9.4), V0 - 19.0),
      pt(px(11.6), V0 - 22.0),
    ]
    beds.push({ id: s < 0 ? 'NW-N' : 'NE-N', ring, flowers, shrubs })
  }

  // SW-S (s = -1) & SE-S (s = +1) with concave cutouts around South Memorial (r = 4.8 m) & Escudo shield.
  const sArcDy = sqrt(4.8 * 4.8 - 2 * 2) // 4.363
  for (const s of sides) {
    const px = (du) => U0 + s * du
    const sArc = []
    for (let i = 0; i <= 4; i++) {
      const a = -atan2(sArcDy, 2) + ((atan2(sArcDy, 2) + 0.45) * i) / 4
      sArc.push(pt(U0 + s * 4.8 * cos(a), SOUTH_MEMORIAL[1] + 4.8 * sin(a)))
    }
    const ring = [
      pt(px(2.0), V0 + 10.7),
      pt(px(7.7), V0 + 10.7),
      pt(px(27.1), V_SOUTH - 1.2),
      pt(px(25.9), V_SOUTH),
      pt(px(4.5), V_SOUTH),
      pt(px(5.6), 26.5),
      pt(px(5.5), 23.5),
      ...sArc.reverse(),
    ]
    const flowers = []
    for (let i = 0; i < 8; i++) {
      const d = 2.5 + i * 2.4
      flowers.push([
        round2(px(7.7 + d - 1.15)),
        round2(V0 + 10.7 + d + 0.55),
        0.52,
        flowerPalette[(i + (s < 0 ? 2 : 1)) % 4],
      ])
    }
    const shrubs = [
      pt(px(7.2), V0 + 16.0),
      pt(px(9.4), V0 + 19.0),
      pt(px(11.4), V0 + 22.0),
    ]
    beds.push({ id: s < 0 ? 'SW-S' : 'SE-S', ring, flowers, shrubs })
  }

  // W-N (t = -1) & W-S (t = +1) wrapping Glorieta at (-18.3, +0.2) with concave cutout r = 7.8 m.
  const gA0 = Math.asin(2.0 / 7.8)
  for (const t of sides) {
    const gArc = arcPoints(GLORIETA[0], GLORIETA[1], 7.8, t * gA0, t * (PI / 2), 6)
    const vDiagEnd = V0 + t * 28.2
    const ring = [
      pt(U0 - 10.7, V0 + t * 2.0),
      ...gArc,
      pt(U_WEST, GLORIETA[1] + t * 7.8),
      pt(U_WEST, V0 + t * 27.2),
      pt(U_WEST + 1.0, vDiagEnd),
      pt(U0 - 10.7, V0 + t * 7.7),
    ]
    const flowers = []
    for (let i = 0; i < 7; i++) {
      const d = 2.4 + i * 2.45
      flowers.push([
        round2(U0 - 10.7 - d - 0.65),
        round2(V0 + t * (7.7 + d - 1.1)),
        0.52,
        flowerPalette[(i + (t > 0 ? 1 : 0)) % 4],
      ])
    }
    const shrubs = [
      pt(U0 - 15.8, V0 + t * 8.2),
      pt(U0 - 18.8, V0 + t * 10.4),
      pt(U0 - 21.8, V0 + t * 12.6),
    ]
    beds.push({ id: t < 0 ? 'W-N' : 'W-S', ring, flowers, shrubs })
  }

  // E-N (t = -1) & E-S (t = +1) wrapping Aniceto Arce at (+33.8, +0.2) with concave cutout r = 6.8 m
  // and east fence tapering parallel to east curb (u = eastFenceU(v)).
  const aA0 = Math.asin(2.0 / 6.8)
  for (const t of sides) {
    const aArc = arcPoints(
      ARCE[0],
      ARCE[1],
      6.8,
      t < 0 ? PI + aA0 : PI - aA0,
      t < 0 ? (3 * PI) / 2 : PI / 2,
      6,
    )
    const vCut = ARCE[1] + t * 6.8
    const vCorner = t < 0 ? -27.85 : 25.3
    const uCorner = eastFenceU(vCorner)
    const vBlunt = t < 0 ? -28.97 : 26.37
    const uBlunt = t < 0 ? 38.67 : 35.67
    const ring = [
      pt(U0 + 10.7, V0 + t * 2.0),
      ...aArc,
      pt(eastFenceU(vCut), vCut),
      pt(uCorner, vCorner),
      pt(uBlunt, vBlunt),
      pt(U0 + 10.7, V0 + t * 7.7),
    ]
    const flowers = []
    for (let i = 0; i < 7; i++) {
      const d = 2.4 + i * 2.35
      flowers.push([
        round2(U0 + 10.7 + d + 0.65),
        round2(V0 + t * (7.7 + d - 1.1)),
        0.52,
        flowerPalette[(i + (t > 0 ? 2 : 3)) % 4],
      ])
    }
    const shrubs = [
      pt(U0 + 15.8, V0 + t * 8.2),
      pt(U0 + 18.8, V0 + t * 10.4),
      pt(U0 + 21.8, V0 + t * 12.6),
    ]
    beds.push({ id: t < 0 ? 'E-N' : 'E-S', ring, flowers, shrubs })
  }

  return beds
}

export const MAIN_PARTERRES = buildMainParterres()

// 3. Four axial specialty beds (all iron-fenced lawn beds).
export const NORTH_MEMORIAL_BED = ellipseRing(NORTH_MEMORIAL[0], NORTH_MEMORIAL[1], 2.5, 2.5, 16)
export const SOUTH_MEMORIAL_BED = ellipseRing(SOUTH_MEMORIAL[0], SOUTH_MEMORIAL[1], 2.2, 2.6, 16)
export const ESCUDO_BED = [
  [3.5, 23.7],
  [9.5, 23.7],
  [9.4, 26.0],
  [8.3, 27.8],
  [6.5, 28.8],
  [4.7, 27.8],
  [3.6, 26.0],
]
export const ARCE_BED = ellipseRing(ARCE[0], ARCE[1], 3.5, 3.5, 20)

export const AXIAL_BEDS = [
  { id: 'NORTH_MEMORIAL', ring: NORTH_MEMORIAL_BED },
  { id: 'SOUTH_MEMORIAL', ring: SOUTH_MEMORIAL_BED },
  { id: 'ESCUDO', ring: ESCUDO_BED },
  { id: 'ARCE', ring: ARCE_BED },
]

export const ALL_BEDS = [
  ...FOUNTAIN_PARTERRES.map((b) => b.ring),
  ...MAIN_PARTERRES.map((b) => b.ring),
  ...AXIAL_BEDS.map((b) => b.ring),
]

// 4. Statues & corner octagonal kiosks.
export const STATUES = [
  { u: NORTH_MEMORIAL[0], v: NORTH_MEMORIAL[1], yaw: 0, tall: false },
  { u: SOUTH_MEMORIAL[0], v: SOUTH_MEMORIAL[1], yaw: PI, tall: false },
  { u: SOUTH_STATUE[0], v: SOUTH_STATUE[1], yaw: PI, tall: true },
]

// All 4 corners (NW, NE, SE, SW), each clearing beds, benches, and curbside trees by >= 1.5 m.
export const KIOSKS = [
  [-20.0, -35.3], // NW
  [40.5, -34.3], // NE
  [38.5, 33.7], // SE
  [-23.5, 35.2], // SW
]

// 5. Benches [u, v, yaw] — (sin(yaw), cos(yaw)) faces away from the backing fence.
// 24 perimeter + 8 inner square + 16 diagonal = 48 benches.
function buildBenches() {
  const list = []
  const offset = 0.58
  // North perimeter (facing North, yaw = PI)
  for (const u of [-15.5, -8.5, -1.5, 14.0, 21.0, 28.0])
    list.push([u, round2(V_NORTH - offset), PI])
  // South perimeter (facing South, yaw = 0)
  for (const u of [-16.0, -9.5, -3.0, 15.5, 22.0, 28.5])
    list.push([u, round2(V_SOUTH + offset), 0])
  // West perimeter (facing West, yaw = -PI/2)
  for (const v of [-23.5, -17.3, -11.1, 11.5, 17.7, 23.9])
    list.push([round2(U_WEST - offset), v, -PI / 2])
  // East perimeter (following east fence taper, facing East)
  const ex = sin(EAST_YAW),
    ez = cos(EAST_YAW)
  for (const v of [-23.5, -17.0, -10.5, 10.5, 16.2, 21.9])
    list.push([round2(eastFenceU(v) + offset * ex), round2(v + offset * ez), EAST_YAW])
  // 8 inner fountain-square benches (facing inward toward fountain square)
  for (const s of sides) {
    for (const t of sides) {
      list.push([round2(U0 + s * 4.85), round2(V0 + t * (10.7 - offset)), t > 0 ? PI : 0])
      list.push([round2(U0 + s * (10.7 - offset)), round2(V0 + t * 4.85), (-s * PI) / 2])
    }
  }
  // 16 diagonal walkway benches (2 per side along all 4 diagonal walks)
  const dOff = offset / sqrt(2)
  for (const s of sides) {
    for (const t of sides) {
      for (const r of [16.0, 22.5]) {
        // Backing against N/S-side bed diagonal fence, facing into diagonal walk
        list.push([
          round2(U0 + s * (r - 1.5) + s * dOff),
          round2(V0 + t * (r + 1.5) - t * dOff),
          atan2(s, -t),
        ])
        // Backing against E/W-side bed diagonal fence, facing into diagonal walk
        list.push([
          round2(U0 + s * (r + 1.5) - s * dOff),
          round2(V0 + t * (r - 1.5) + t * dOff),
          atan2(-s, t),
        ])
      }
    }
  }
  return list
}

export const BENCHES = buildBenches()

// 6. 21 Victorian 5-globe cast-iron plaza lamps [u, v].
export const LAMPS = [
  // 4 inner square corners
  [U0 - 9.2, V0 - 9.2],
  [U0 + 9.2, V0 - 9.2],
  [U0 - 9.2, V0 + 9.2],
  [U0 + 9.2, V0 + 9.2],
  // 2 flanking Glorieta inside its circular ring
  [-13.6, -5.35],
  [-13.6, 5.75],
  // 2 flanking Aniceto Arce inside its circular ring
  [29.8, -4.6],
  [29.8, 5.0],
  // 2 flanking North Memorial ring
  [2.05, NORTH_MEMORIAL[1]],
  [10.95, NORTH_MEMORIAL[1]],
  // 2 flanking South Memorial ring
  [2.25, SOUTH_MEMORIAL[1]],
  [10.75, SOUTH_MEMORIAL[1]],
  // 1 centered inside the Escudo de Oruro heraldic shield
  [6.5, 25.7],
  // 4 near outer diagonal corners
  [-22.2, -32.9],
  [35.6, -32.9],
  [34.4, 32.1],
  [-21.2, 32.1],
  // 4 flanking outer E (Arce) & W (Glorieta) perimeter entrances
  [round2(eastFenceU(-6.8) + 0.58), -6.8],
  [round2(eastFenceU(7.2) + 0.58), 7.2],
  [round2(U_WEST - 0.58), -7.9],
  [round2(U_WEST - 0.58), 8.3],
]

// 7. Four single-row curbside tree lines (square 1.25 m planters, edge = true, ~1.25 m inside curbs).
export const CURB_TREES = [
  // East (Calle La Plata): 8 trees along u_curb - 1.45, clear of kiosks & open framing for Arce
  ...[-29.0, -21.5, -14.0, -6.5, 6.5, 13.5, 20.5, 27.5].map((v, i) => [
    round2(eastCurbU(v) - 1.45),
    v,
    [10.4, 12.2, 7.6, 6.8, 7.2, 9.8, 11.4, 10.6][i],
    ['broad', 'broad', 'pruned', 'pruned', 'pruned', 'broad', 'bare', 'broad'][i],
  ]),
  // North (Calle Adolfo Mier): 7 trees along v = -38.80
  [-24.5, -38.75, 9.8, 'thin'],
  [-15.0, -38.8, 10.6, 'bare'],
  [-5.5, -38.85, 11.4, 'broad'],
  [1.5, -38.85, 10.8, 'thin'],
  [14.5, -38.9, 11.5, 'broad'],
  [24.5, -38.95, 10.5, 'broad'],
  [34.5, -39.0, 11.2, 'thin'],
  // West (Calle Presidente Montes): 7 trees along u = -32.20
  [-32.2, -29.0, 9.6, 'thin'],
  [-32.2, -20.5, 10.8, 'broad'],
  [-32.2, -12.0, 10.2, 'broad'],
  [-32.2, -4.5, 6.9, 'pruned'],
  [-32.2, 11.5, 10.4, 'bare'],
  [-32.2, 20.5, 11.8, 'broad'],
  [-32.2, 29.5, 10.9, 'thin'],
  // South (Calle Bolivar): 7 trees along v = +37.60
  [-26.5, 37.6, 11.1, 'broad'],
  [-16.5, 37.6, 10.6, 'thin'],
  [-6.5, 37.6, 12.4, 'broad'],
  [1.5, 37.6, 11.8, 'broad'],
  [13.5, 37.6, 10.4, 'thin'],
  [23.5, 37.6, 11.9, 'broad'],
  [33.5, 37.6, 12.1, 'broad'],
]

// 8. 30 interior garden trees strictly inside the 8 main parterre beds (edge_dist >= 1.2 m).
export const INTERIOR_TREES = [
  // NW-N (4)
  [-12.5, -28.0, 11.8, 'pine'],
  [-3.0, -28.2, 9.6, 'broad'],
  [-6.8, -22.2, 8.4, 'pruned'],
  [1.2, -26.8, 7.6, 'thin'],
  // NE-N (4)
  [24.5, -28.0, 12.2, 'pine'],
  [15.5, -28.2, 10.2, 'broad'],
  [19.5, -22.2, 7.8, 'pruned'],
  [11.8, -26.8, 9.4, 'thin'],
  // SW-S (3)
  [-12.0, 27.5, 10.8, 'broad'],
  [-3.8, 27.6, 8.9, 'thin'],
  [-6.0, 21.5, 7.2, 'pruned'],
  // SE-S (3)
  [24.0, 27.5, 11.4, 'broad'],
  [16.5, 27.6, 7.4, 'pruned'],
  [19.0, 21.5, 9.6, 'pine'],
  // W-N (4)
  [-22.2, -19.5, 11.2, 'pine'],
  [-21.8, -11.5, 9.8, 'broad'],
  [-15.5, -13.2, 6.8, 'pruned'],
  [-9.2, -5.8, 7.4, 'pruned'],
  // W-S (4)
  [-22.2, 20.0, 10.4, 'broad'],
  [-21.8, 12.0, 7.3, 'pruned'],
  [-15.5, 13.5, 9.2, 'pine'],
  [-9.2, 6.2, 6.9, 'pruned'],
  // E-N (4)
  [35.2, -19.8, 13.8, 'pine'],
  [34.8, -11.0, 10.6, 'broad'],
  [28.2, -13.0, 9.4, 'broad'],
  [22.8, -5.8, 7.2, 'pruned'],
  // E-S (4)
  [33.2, 18.2, 13.2, 'pine'],
  [33.5, 11.2, 9.8, 'broad'],
  [27.5, 13.0, 7.6, 'pruned'],
  [22.8, 6.2, 7.0, 'pruned'],
]

// 9. 12 yuccas: 4 in small fountain parterres + 8 in the 8 main beds.
export const YUCCAS = [
  ...FOUNTAIN_PARTERRES.map((b) => b.yucca),
  [1.4, -13.2, 2.8],
  [11.6, -13.2, 2.8],
  [1.4, 13.6, 2.75],
  [11.6, 13.6, 2.75],
  [-7.0, -4.5, 2.5],
  [-7.0, 4.9, 2.5],
  [20.0, -4.5, 2.55],
  [20.0, 4.9, 2.55],
]

// 10. Existing Bolivar traffic lights (untouched) & tall cobra streetlamps on all 4 curbs.
export const TRAFFIC_LIGHTS = [
  [-31.39, 52.07, 1],
  [42.35, 52.1, -1],
]

// [u, v, yaw] — (sin(yaw), cos(yaw)) points arm outward over the bordering roadway.
export const STREETLAMP_POLES = [
  // South (Bolivar)
  [-21.5, 38.5, 0],
  [6.5, 38.5, 0],
  [28.5, 38.5, 0],
  // North (Adolfo Mier)
  [-19.5, round2(northCurbV(-19.5) + 0.55), PI],
  [6.5, round2(northCurbV(6.5) + 0.55), PI],
  [29.5, round2(northCurbV(29.5) + 0.55), PI],
  // East (La Plata)
  [round2(eastCurbU(-25.2) - 0.55), -25.2, EAST_YAW],
  [round2(eastCurbU(-10.2) - 0.55), -10.2, EAST_YAW],
  [round2(eastCurbU(10.0) - 0.55), 10.0, EAST_YAW],
  [round2(eastCurbU(24.0) - 0.55), 24.0, EAST_YAW],
  // West (Presidente Montes)
  [-32.95, -24.8, -PI / 2],
  [-32.95, -8.2, -PI / 2],
  [-32.95, 16.0, -PI / 2],
]

// Off-plaza Mercado Campero trees built alongside Plaza 10 de Febrero.
export const MARKET_TREES = [
  [1551, 8.04, 13.8, 4.08],
  [1590, 8.64, 11.85, 4.27],
  [1593, 7.64, 14.54, 4.24],
]

export function collectPlazaLayout(centre) {
  const obstacles = []
  const block = (u, v, r) => {
    const p = localToWorld(centre, u, v)
    obstacles.push({ x: p.x, z: p.z, r })
  }
  const treeBlock = (u, v, h, style, edge = false) => {
    const radius = Math.min(0.317, h * 0.024) * (style === 'bare' ? 0.79 : 1)
    block(u, v, edge ? 0.71 : radius + 0.04)
  }
  for (const [u, v, a] of BENCHES) {
    for (const t of [-0.81, 0, 0.81]) block(u + t * cos(a), v - t * sin(a), 0.28)
  }
  for (const [u, v] of LAMPS) block(u, v, 0.21)
  for (const row of CURB_TREES) treeBlock(...row, true)
  for (const row of INTERIOR_TREES) treeBlock(...row, false)
  for (const [u, v] of TRAFFIC_LIGHTS) block(u, v, 0.153)
  for (const [u, v] of STREETLAMP_POLES) block(u, v, 0.105)
  for (const [u, v] of KIOSKS) block(u, v, 1.05)
  block(ARCE[0], ARCE[1], 2.05)
  for (const s of STATUES) block(s.u, s.v, 1.09)
  block(GLORIETA[0], GLORIETA[1], 4.39)
  block(GLORIETA_STAIRS[0], GLORIETA_STAIRS[1], 1.18)
  block(FOUNTAIN[0], FOUNTAIN[1], 5.66)
  for (const [m, d, h] of MARKET_TREES) {
    const q = sample(m)
    obstacles.push({
      x: q.x + d * cos(q.yaw),
      z: q.z - d * sin(q.yaw),
      r: Math.min(0.317, h * 0.024) + 0.04,
    })
  }
  return { obstacles, beds: ALL_BEDS }
}

export function createPlazaBlocked(centre, beds = ALL_BEDS) {
  const bounds = beds.map((ring) => {
    const xs = ring.map((p) => p[0]),
      zs = ring.map((p) => p[1])
    return {
      ring,
      left: Math.min(...xs) - 0.24,
      right: Math.max(...xs) + 0.24,
      top: Math.min(...zs) - 0.24,
      bottom: Math.max(...zs) + 0.24,
    }
  })
  return function blocked(x, z) {
    const dx = x - centre.x,
      dz = z - centre.z
    // Widened cutoff so the NE corner (dx ~ +57 m) never bypasses collision.
    if (Math.abs(dx) > 64 || Math.abs(dz) > 64) return false
    const u = dx * PLAZA_COS + dz * PLAZA_SIN,
      v = dz * PLAZA_COS - dx * PLAZA_SIN
    if (u < -36 || u > 52 || v < -44 || v > 43) return false
    for (const { ring, left, right, top, bottom } of bounds) {
      if (u < left || u > right || v < top || v > bottom) continue
      let inside = false
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [a, p] = ring[j],
          [b, q] = ring[i]
        if (p > v !== q > v && u < ((b - a) * (v - p)) / (q - p) + a) inside = !inside
        const du = b - a,
          dv = q - p
        const t = Math.max(0, Math.min(1, ((u - a) * du + (v - p) * dv) / (du * du + dv * dv)))
        if ((u - a - t * du) ** 2 + (v - p - t * dv) ** 2 < 0.0576) return true
      }
      if (inside) return true
    }
    return false
  }
}
