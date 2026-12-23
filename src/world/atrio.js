// Modern Plaza del Folklore (2024–2026), Monumento al Minero (1962),
// UNESCO 2001 Heritage plaque, and SW perimeter (U.E. Ntra. Sra. del Socavón).
// Coordinates are in Santuario local metres (+x NNW along facade, +z ENE across plaza).
import { random } from './path'
import { altitude, divideGrade, levelObject } from './grade'
import { unescoPlaqueMap } from './socavonArt'
import * as M from './oeste/materia'
import { buildAceraColegio, buildColegioSocavon, colegioBlocked, COLEGIO_COTA } from './colegioSocavon'

const { PI, cos, sin, hypot, abs, max, min, floor, atan2 } = Math
const ends = [-1, 1]
const iron = 0x2e3138,
  crimson = 0x9e2b2b,
  silver = 0xb4b8bc,
  sandstone = 0xd6bd95,
  cream = 0xe6dbc5

// Shared Av. Cívica coordinate frame for seamless butt-jointed Plaza del Folklore paving
// along the single straight seam lx_civ = 38.5 (lz_civ in [9.4, 75.5]) with civica.js.
const CIV_START = { x: -1372.122479, z: 1037.371514 }
const CIV_YAW = 2.8570259687053117
const CIV_CA = cos(CIV_YAW),
  CIV_SA = sin(CIV_YAW)
const civToWorld = (clx, clz) => [
  CIV_START.x + CIV_CA * clx + CIV_SA * clz,
  CIV_START.z - CIV_SA * clx + CIV_CA * clz,
]
const worldToCiv = (wx, wz) => [
  CIV_CA * (wx - CIV_START.x) - CIV_SA * (wz - CIV_START.z),
  CIV_SA * (wx - CIV_START.x) + CIV_CA * (wz - CIV_START.z),
]
// North outer curb of Adolfo Mier rose-concrete sidewalk (matches civicaMier.js mierCenter + 4.65)
const mierNorthCiv = (clx) => -0.49 + max(0, clx - 10.2) * 0.045 + 4.65
const CIV_SEAM_X = 38.5
const PLAZA_BALCONY_X = 47.0
const PLAZA_SOUTH_Z = 31.0
const PLAZA_NORTH_Z = 75.5

// Exact OSM-derived local positions (origin -17.967477, -67.118897, az = 1.813)
// yaw = +1.35 faces the 1962 bocamina arch & bronze miners NE directly toward Plaza del Folklore & Santuario
const MINERO = { x: -46.6, z: 30.54, rx: 7.4, rz: 6.8, yaw: 1.35 }
const UNESCO = { x: 16.8, z: 16.6 }

// 4 tall crimson-red floodlight masts (clear of route, steps, Convento, Tobogán & view anchors)
const poles = [
  [-29.2, 18.2, 13.4], // south curved sidewalk outside granite steps (2025 photo)
  [22.8, 25.8, 14.8], // NE corner outside white pavilion, clear of Tobogán landing
  [-38.5, 42.5, 13.8], // SE Monumento al Minero promenade
  [-10.93, 56.6, 14.2], // east checkered promenade (civ(44.0, 60.0)), cleanly off asphalt
]

// 2 tall metallic flagpoles flanking Monumento al Minero
const flagpoles = [
  [-51.8, 25.0],
  [-51.8, 36.2],
]

// 6 ornamental dark-iron pedestrian street lamps along the curved plaza & promenade
const lanterns = [
  [-22.0, 17.0],
  [-8.0, 13.2],
  [6.0, 12.2],
  [-34.5, 22.8],
  [-36.2, 34.5],
  [-24.0, 48.0],
]

// 3 religious candle & souvenir kiosks along NE edge (clear of Convento, Pavilion & Tobogán)
const booths = [
  [21.2, 16.8, 0x8f2c34],
  [21.2, 20.3, 0x1e4c8a],
  [21.2, 23.8, 0x8a2835],
]

export function atrioBlocked(x, z) {
  if (z > 62 || z < -95 || x > 32 || x < -72) return false
  // Monumento al Minero fenced enclosure (way/555820292)
  const mdx = x - MINERO.x,
    mdz = z - MINERO.z
  if ((mdx / MINERO.rx) ** 2 + (mdz / MINERO.rz) ** 2 < 1.0) return true
  // UNESCO 2001 Heritage plaque plinth
  if (abs(x - UNESCO.x) < 1.35 && abs(z - UNESCO.z) < 0.72) return true
  // Floodlight masts, flagpoles, and pedestrian lanterns
  if (poles.some(([a, b]) => (x - a) ** 2 + (z - b) ** 2 < 0.28)) return true
  if (flagpoles.some(([a, b]) => (x - a) ** 2 + (z - b) ** 2 < 0.16)) return true
  if (lanterns.some(([a, b]) => (x - a) ** 2 + (z - b) ** 2 < 0.14)) return true
  // Religious souvenir kiosks
  if (booths.some(([a, b]) => abs(x - a) < 1.35 && abs(z - b) < 1.55)) return true
  // U.E. Nuestra Señora del Socavón, on Baptista across Adolfo Mier
  return colegioBlocked(x, z)
}

// Helper: convert Santuario local (lx, lz) to world (wx, wz)
function makeToWorld(o, az) {
  const ca = cos(az),
    sa = sin(az)
  return (lx, lz) => [o.x + ca * lx + sa * lz, o.z - sa * lx + ca * lz]
}

// Build a subdivided terrain-hugging polygon/strip in WORLD coords, sliced cleanly via divideGrade()
// so Plaza del Folklore paving drapes over the real elevation slope without bridging creases.
function buildGradedStrip(T, gridPts, uScale, vScale, yOff, material, name) {
  const rows = gridPts.length,
    cols = gridPts[0].length
  const p = [],
    uv = [],
    idx = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const [wx, wz, u, v] = gridPts[r][c]
      p.push(wx, yOff, wz)
      uv.push(u / uScale, v / vScale)
    }
  }
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c,
        b = a + 1,
        d = a + cols,
        e = d + 1
      idx.push(a, d, b, b, d, e)
    }
  }
  divideGrade(p, idx, uv)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  const m = new T.Mesh(g, material)
  m.name = name
  m.receiveShadow = true
  return m
}

function buildPlazaPaving(T, parent, toWorld, zTop, stepRunAt, disposables) {
  // La trama va en metros: el sombreador dibuja la losa a su tamaño.
  const firme = (clase, color = 0xffffff, factor = -1) => {
    const m = M.acabar(
      new T.MeshLambertMaterial({
        color,
        side: T.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: factor,
        polygonOffsetUnits: factor,
      }),
      { clase, trama: true },
    )
    disposables.push(m)
    return m
  }
  const tileMat = firme(M.OCTAVO, 0xffffff, -2)
  const paverMat = firme(M.DAMERO)
  const asphMat = firme(M.ASFALTO, 0x66676a)
  const curbMat = M.acabar(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), {
    clase: M.PINTURA,
  })
  disposables.push(curbMat)

  // 1. Curved perimeter beige-tiled sidewalk hugging the outer toe of the curved granite steps
  //    from the south 42° wrap around to the north accessibility ramp (x = 21.65).
  const walkRows = []
  const curbPos = [],
    curbCol = [],
    curbIdx = []
  const blueCurb = new T.Color(0x1f5fb4),
    curbTop = new T.Color(0x2f6fc0)
  const nSeg = 52
  // La escalinata pierde peldaños enteros según sube la plaza; la acera sigue la
  // media para que su bordillo no haga un diente en cada uno.
  const media = (x) => {
    let s = 0, n = 0
    for (let k = -4; k <= 4; k++) {
      const q = min(13.8, max(-24.5, x + k * 1.1)), w = 5 - Math.abs(k)
      s += stepRunAt(q) * w
      n += w
    }
    return s / n
  }
  const smoothRun = (x) => {
    if (x <= 13.8) return media(x)
    if (x >= 18.0) return stepRunAt(x)
    const f = (x - 13.8) / 4.2
    const s = f * f * (3 - 2 * f)
    return media(13.8) * (1 - s) + stepRunAt(18.0) * s
  }
  const spine = []
  for (let i = 0; i <= nSeg; i++) {
    const t = i / nSeg
    if (t < 0.18) {
      const a = (1 - t / 0.18) * (PI * 0.233)
      const rad = 7.37 + media(-24.5)
      spine.push([-24.5 - sin(a) * rad, cos(a) * rad])
    } else {
      const u = (t - 0.18) / 0.82
      const lx0 = -24.5 + u * 46.15 // -24.5 .. +21.65 (cleanly south of Convento Museo Minero steps)
      spine.push([lx0, zTop(lx0) + smoothRun(lx0)])
    }
  }
  // Collect outer sidewalk boundary in CIV coords so central asphalt hugs the blue curb seamlessly
  const curbCivPts = []
  for (let i = 0; i <= nSeg; i++) {
    const [lx0, lz0] = spine[i]
    const prev = spine[max(0, i - 1)]
    const next = spine[min(nSeg, i + 1)]
    const tx = next[0] - prev[0],
      tz = next[1] - prev[1]
    const len = hypot(tx, tz) || 1
    // Outward normal pointing toward +lz (Plaza side) without self-folding at ramp transition
    let nx = -tz / len,
      nz = tx / len
    if (i > 0.18 * nSeg) {
      nx *= 0.45
      const nl = hypot(nx, nz) || 1
      nx /= nl
      nz /= nl
    }
    const row = []
    // Start 2.4 m under the bottom granite step so sloped ground never shows a gap
    for (let k = 0; k <= 4; k++) {
      const off = -2.4 + k * 1.45 // -2.4 .. +3.4 m outer sidewalk width
      const lx = lx0 + nx * off
      const lz = lz0 + nz * off
      const [wx, wz] = toWorld(lx, lz)
      row.push([wx, wz, lx, lz])
    }
    walkRows.push(row)
    const [cwX, cwZ] = toWorld(lx0 + nx * 2.2, lz0 + nz * 2.2)
    curbCivPts.push(worldToCiv(cwX, cwZ))

    // Bright blue concrete curb (#1F6FD6) along outer edge of curved sidewalk (off = 3.38..3.66 m)
    const [wxA, wzA] = toWorld(lx0 + nx * 3.38, lz0 + nz * 3.38)
    const [wxB, wzB] = toWorld(lx0 + nx * 3.66, lz0 + nz * 3.66)
    const base = curbPos.length / 3
    curbPos.push(
      wxA, 0.155, wzA,
      wxB, 0.155, wzB,
      wxB, -0.14, wzB,
      wxA, -0.14, wzA,
    )
    for (let c = 0; c < 4; c++) {
      const col = c < 2 ? curbTop : blueCurb
      curbCol.push(col.r, col.g, col.b)
    }
    if (i > 0) {
      const p = base - 4
      curbIdx.push(p, p + 1, base + 1, p, base + 1, base) // top
      curbIdx.push(p + 1, p + 2, base + 2, p + 1, base + 2, base + 1) // outer face
      curbIdx.push(p + 3, p, base, p + 3, base, base + 3) // inner lip
    }
  }
  parent.add(buildGradedStrip(T, walkRows, 1, 1, 0.055, tileMat, 'Vereda curva del Atrio'))
  divideGrade(curbPos, curbIdx, null, curbCol)
  const cg = new T.BufferGeometry()
  cg.setAttribute('position', new T.Float32BufferAttribute(curbPos, 3))
  cg.setAttribute('color', new T.Float32BufferAttribute(curbCol, 3))
  cg.setIndex(curbIdx)
  cg.computeVertexNormals()
  const curbMesh = new T.Mesh(cg, curbMat)
  curbMesh.name = 'Bordillo azul Plaza del Folklore'
  curbMesh.receiveShadow = true
  parent.add(curbMesh)

  // Interpolate west edge (Atrio blue curb) in CIV lx_civ as a function of clz
  curbCivPts.sort((a, b) => a[1] - b[1])
  function curbWestClx(clz) {
    if (clz <= curbCivPts[0][1]) return curbCivPts[0][0]
    const last = curbCivPts[curbCivPts.length - 1]
    if (clz >= last[1]) {
      // Smooth north edge from ramp toe (clz ~68, clx ~95) to Tobogán/Junín landing (clz 75.5, clx 77)
      const f = min(1, max(0, (clz - last[1]) / max(0.5, PLAZA_NORTH_Z - last[1])))
      return last[0] * (1 - f) + 77.0 * f
    }
    for (let i = 0; i < curbCivPts.length - 1; i++) {
      const [x0, z0] = curbCivPts[i],
        [x1, z1] = curbCivPts[i + 1]
      if (clz <= z1) {
        const f = z1 > z0 ? (clz - z0) / (z1 - z0) : 0
        return x0 + (x1 - x0) * f
      }
    }
    return last[0]
  }

  // 2. Unified South Monumento al Minero Checkered Promenade in CIV coordinates:
  //    Starts strictly at the single shared seam lx_civ = 38.5 (zero overlap with civica.js),
  //    stays strictly north of Adolfo Mier's salmon sidewalk (mierNorthCiv), and reaches the south Atrio curb.
  const promRows = []
  for (let i = 0; i <= 18; i++) {
    const clx = CIV_SEAM_X + (i / 18) * (69.5 - CIV_SEAM_X) // 38.5 .. 69.5
    const zMin = mierNorthCiv(clx)
    const row = []
    for (let k = 0; k <= 12; k++) {
      const clz = zMin + (k / 12) * (PLAZA_SOUTH_Z - zMin)
      const [wx, wz] = civToWorld(clx, clz)
      row.push([wx, wz, clx, clz])
    }
    promRows.push(row)
  }
  parent.add(buildGradedStrip(T, promRows, 1, 1, 0.032, paverMat, 'Explanada Monumento al Minero'))

  // 3. Unified East Balcony Checkered Promenade in CIV coordinates:
  //    Butt-joints civica.js strictly at lx_civ = 38.5 and promRows strictly at lz_civ = 31.0,
  //    matching civica.js's exact 0.90 m stone-paver UV grid (clx / 3.6, clz / 3.6) with ZERO angle clash.
  const eastRows = []
  for (let i = 0; i <= 6; i++) {
    const clx = CIV_SEAM_X + (i / 6) * (PLAZA_BALCONY_X - CIV_SEAM_X) // 38.5 .. 47.0
    const row = []
    for (let k = 0; k <= 18; k++) {
      const clz = PLAZA_SOUTH_Z + (k / 18) * (PLAZA_NORTH_Z - PLAZA_SOUTH_Z) // 31.0 .. 75.5
      const [wx, wz] = civToWorld(clx, clz)
      row.push([wx, wz, clx, clz])
    }
    eastRows.push(row)
  }
  parent.add(buildGradedStrip(T, eastRows, 1, 1, 0.032, paverMat, 'Paseo este Plaza del Folklore'))

  // 4. Central Weathered Gray Asphalt Roadway framed cleanly inside the L-shaped checkered promenade:
  //    Butt-joints eastRows at lx_civ = 47.0 and promRows at lz_civ = 31.0; hugs the curved Atrio blue curb west.
  const asphRows = []
  for (let k = 0; k <= 22; k++) {
    const clz = PLAZA_SOUTH_Z + (k / 22) * (PLAZA_NORTH_Z - PLAZA_SOUTH_Z)
    const westX = max(PLAZA_BALCONY_X + 2.0, curbWestClx(clz))
    const row = []
    for (let i = 0; i <= 12; i++) {
      const clx = PLAZA_BALCONY_X + (i / 12) * (westX - PLAZA_BALCONY_X)
      const [wx, wz] = civToWorld(clx, clz)
      row.push([wx, wz, clx, clz])
    }
    asphRows.push(row)
  }
  parent.add(buildGradedStrip(T, asphRows, 1, 1, 0.024, asphMat, 'Calzada Plaza del Folklore'))

  // 5. Crisp pale limestone curb border (#C9C2B6) cleanly framing the asphalt / checkered promenade L-seam
  const borderPos = [],
    borderCol = [],
    borderIdx = []
  const bTop = new T.Color(0xd2cbc0),
    bSide = new T.Color(0xb2aa9e)
  const addCurbRun = (pts) => {
    for (let i = 0; i < pts.length; i++) {
      const [clx, clz, nx, nz] = pts[i]
      const [wxA, wzA] = civToWorld(clx - nx * 0.14, clz - nz * 0.14)
      const [wxB, wzB] = civToWorld(clx + nx * 0.14, clz + nz * 0.14)
      const base = borderPos.length / 3
      borderPos.push(
        wxA, 0.09, wzA,
        wxB, 0.09, wzB,
        wxB, -0.06, wzB,
        wxA, -0.06, wzA,
      )
      for (let c = 0; c < 4; c++) {
        const col = c < 2 ? bTop : bSide
        borderCol.push(col.r, col.g, col.b)
      }
      if (i > 0) {
        const p = base - 4
        borderIdx.push(p, p + 1, base + 1, p, base + 1, base)
        borderIdx.push(p + 1, p + 2, base + 2, p + 1, base + 2, base + 1)
        borderIdx.push(p + 3, p, base, p + 3, base, base + 3)
      }
    }
  }
  // East run along lx_civ = 47.0 from lz_civ = 31.0..75.5
  addCurbRun(
    Array.from({ length: 19 }, (_, j) => [
      PLAZA_BALCONY_X,
      PLAZA_SOUTH_Z + (j / 18) * (PLAZA_NORTH_Z - PLAZA_SOUTH_Z),
      1,
      0,
    ]),
  )
  // South run along lz_civ = 31.0 from lx_civ = 47.0..69.5
  addCurbRun(
    Array.from({ length: 13 }, (_, j) => [
      PLAZA_BALCONY_X + (j / 12) * (69.5 - PLAZA_BALCONY_X),
      PLAZA_SOUTH_Z,
      0,
      1,
    ]),
  )
  divideGrade(borderPos, borderIdx, null, borderCol)
  const bg = new T.BufferGeometry()
  bg.setAttribute('position', new T.Float32BufferAttribute(borderPos, 3))
  bg.setAttribute('color', new T.Float32BufferAttribute(borderCol, 3))
  bg.setIndex(borderIdx)
  bg.computeVertexNormals()
  const borderMesh = new T.Mesh(bg, curbMat)
  borderMesh.name = 'Cordón piedra Plaza del Folklore'
  borderMesh.receiveShadow = true
  parent.add(borderMesh)
}

function floods({ box, column, rod, orb }, x, z, h) {
  column(0x7c746d, x, 0.22, z, 0.28, 0.44)
  column(crimson, x, h * 0.5, z, 0.118, h, 0.062)
  // Climbing rungs on upper half of mast
  for (let j = 0; j < 24; j++) box(iron, x, h - 0.55 - j * 0.23, z, 0.44, 0.03, 0.036)
  // Top twin/quad stadium floodlight yoke
  for (const s of ends) {
    rod(iron, [x, h - 0.98, z], [x + s * 0.56, h, z], 0.036)
    const a = x + s * 0.55
    box(iron, a, h - 0.06, z, 0.52, 0.12, 0.24)
    for (const t of ends) box(iron, a + t * 0.26, h + 0.13, z, 0.056, 0.44, 0.07)
    orb(0x3e4347, a, h + 0.24, z, 0.27, 0.28, 0.2, 0.32)
    orb(0xa89f8b, a, h + 0.2, z + 0.09, 0.23, 0.24, 0.16, 0.32)
    orb(0xfff4d4, a, h + 0.16, z + 0.15, 0.15, 0.155, 0.13, 0.32)
  }
  // Secondary street-facing luminaire arm
  rod(iron, [x, h - 1.5, z], [x - 0.8, h - 1.05, z + 0.42], 0.032)
  box(iron, x - 0.8, h - 1.05, z + 0.42, 0.64, 0.12, 0.34, 0, 0.36, 0.12)
  box(0xefe2c6, x - 0.82, h - 1.11, z + 0.42, 0.54, 0.085, 0.29, 0, 0.36, 0.12)
}

function flagpole({ column, orb, quad }, x, z, flagColors) {
  column(0x88847c, x, 0.24, z, 0.26, 0.48)
  column(0xd0d4d8, x, 5.6, z, 0.055, 11.2, 0.032)
  orb(0xe4b84e, x, 11.3, z, 0.095, 0.12, 0.095)
  // Gently rippling flag banner near top
  const bands = flagColors.length
  for (let b = 0; b < bands; b++) {
    for (let j = 0; j < 6; j++) {
      const pt = (k, row) => [
        x + 0.05 + k * 0.29,
        11.0 - (row * 1.18) / bands - k * 0.045 + 0.04 * sin(k * 1.25),
        z + 0.08 * sin(k * 1.15),
      ]
      quad(flagColors[b], pt(j, b + 1), pt(j + 1, b + 1), pt(j + 1, b), pt(j, b))
    }
  }
}

function streetLamp({ column, orb, box }, x, z) {
  column(iron, x, 0.42, z, 0.16, 0.84, 0.095)
  column(iron, x, 2.35, z, 0.062, 3.85, 0.046)
  box(iron, x, 4.3, z, 0.42, 0.08, 0.42)
  orb(0xfff1c9, x, 4.62, z, 0.24, 0.3, 0.24)
  column(iron, x, 4.94, z, 0.28, 0.16, 0.05)
}

function stall({ box, orb, column, rod }, rng, a, b, c) {
  box(0x47332a, a, 0.56, b, 1.66, 1.12, 2.55)
  box(c, a, 0.62, b, 1.74, 0.92, 2.66)
  box(0xcfb485, a, 1.09, b, 1.82, 0.1, 2.72)
  for (const s of ends) {
    for (const t of ends) {
      column(iron, a + s * 0.78, 1.2, b + t * 1.22, 0.036, 2.4)
      rod(iron, [a + s * 0.78, 2.3, b + t * 1.23], [a, 2.68, b + t * 1.23], 0.04)
    }
    box(c, a + s * 0.55, 2.48, b, 1.26, 0.065, 3.04, 0, 0, -s * 0.34)
    box(c, a + s * 1.12, 2.18, b, 0.048, 0.28, 3.05)
    for (let j = 0; j < 10; j++)
      box(j % 2 ? 0xe2d3b4 : c, a + s * 1.12, 2.04, b + (j - 4.5) * 0.29, 0.066, 0.085, 0.26)
  }
  // Peluches sentados en los dos cantos del mostrador, mirando afuera.
  const felpa = [0x9a6238, 0xd8b27c, 0xe9dcc6, 0x6b4630, 0xc98f8a, 0x7f8fa8]
  for (const s of ends)
    for (let j = 0; j < 4; j++) {
      const col = felpa[floor(rng() * felpa.length)],
        claro = col === 0xe9dcc6 ? 0xc9b79a : 0xe9dcc6
      const x = a + s * 0.68,
        z = b - 0.98 + j * 0.65 + (rng() - 0.5) * 0.12,
        k = 0.92 + rng() * 0.24,
        y = 1.14
      orb(col, x, y + 0.11 * k, z, 0.09 * k, 0.115 * k, 0.095 * k)
      orb(claro, x + s * 0.035 * k, y + 0.1 * k, z, 0.066 * k, 0.082 * k, 0.066 * k)
      orb(col, x, y + 0.275 * k, z, 0.085 * k, 0.08 * k, 0.09 * k)
      orb(claro, x + s * 0.072 * k, y + 0.258 * k, z, 0.034 * k, 0.03 * k, 0.04 * k)
      box(0x1d1714, x + s * 0.106 * k, y + 0.268 * k, z, 0.012, 0.018 * k, 0.024 * k)
      for (const t of ends) {
        orb(col, x, y + 0.352 * k, z + t * 0.066 * k, 0.022 * k, 0.034 * k, 0.034 * k)
        box(0x1d1714, x + s * 0.079 * k, y + 0.298 * k, z + t * 0.034 * k, 0.012, 0.02 * k, 0.018 * k)
        orb(col, x + s * 0.088 * k, y + 0.04 * k, z + t * 0.062 * k, 0.07 * k, 0.036 * k, 0.036 * k)
        rod(col, [x, y + 0.19 * k, z + t * 0.08 * k], [x + s * 0.07 * k, y + 0.1 * k, z + t * 0.12 * k], 0.028 * k)
      }
    }
  // En medio, un escalón con velas, estampas enmarcadas y cajas de sahumerio.
  box(0x7a5636, a, 1.24, b, 0.78, 0.2, 2.4)
  const cera = [0xf4ecd6, 0xc8352d, 0xe7b53c, 0x2f6fb0, 0xf4ecd6]
  for (let j = 0; j < 22; j++) {
    const h = 0.14 + 0.14 * rng(),
      x = a + (rng() - 0.5) * 0.62,
      z = b - 1.1 + j * 0.05
    column(cera[floor(rng() * 5)], x, 1.34 + h / 2, z, 0.021, h, 0.021, 6)
    box(0x2b2320, x, 1.35 + h, z, 0.006, 0.024, 0.006)
  }
  for (const s of ends)
    for (let j = 0; j < 3; j++) {
      const z = b + 0.18 + j * 0.36
      box(0xc79a3a, a + s * 0.26, 1.5, z, 0.03, 0.32, 0.25, 0, 0, s * 0.16)
      box(0x24477f, a + s * 0.279, 1.503, z, 0.016, 0.26, 0.19, 0, 0, s * 0.16)
      box(0xe8c25a, a + s * 0.291, 1.475, z, 0.012, 0.17, 0.12, 0, 0, s * 0.16)
      box(0xeccfae, a + s * 0.286, 1.575, z, 0.014, 0.05, 0.045, 0, 0, s * 0.16)
    }
  // Caretas de diablo colgadas del faldón.
  for (const s of ends)
    for (let j = 0; j < 4; j++) {
      const x = a + s * 1.04,
        z = b - 1.02 + j * 0.68,
        y = 1.9
      const col = [0xb3261e, 0x1f7a4a, 0xc94a1c, 0x2b4f9a][(j + (s > 0 ? 1 : 0)) % 4]
      rod(0x3b332c, [x, y + 0.12, z], [x, y + 0.3, z], 0.006, 4)
      orb(col, x, y, z, 0.06, 0.135, 0.11)
      box(0xe9b93f, x + s * 0.045, y + 0.09, z, 0.03, 0.035, 0.17)
      box(0xf6f1e2, x + s * 0.052, y - 0.065, z, 0.022, 0.028, 0.1)
      for (const t of ends) {
        orb(0xf6f1e2, x + s * 0.052, y + 0.03, z + t * 0.045, 0.024, 0.028, 0.03)
        box(0x15110f, x + s * 0.076, y + 0.03, z + t * 0.045, 0.012, 0.02, 0.02)
        rod(0xe9dcc0, [x, y + 0.1, z + t * 0.06], [x + s * 0.02, y + 0.24, z + t * 0.13], 0.017, 5)
      }
    }
}

// Monumento al Minero (1962, Hugo Barrenechea) at exact OSM node/5362111844
// Volcanic reddish-brown rock mound, sandstone '1962' bocamina arch, bronze miners,
// ore cart on rails, El Tío, seated Palliri, crowning rifle-raising miner & silver picket fence.
function buildMonumentoMinero(b) {
  const { box, column, rod, orb, arch } = b
  const rng = random(196205)
  const cx = MINERO.x,
    cz = MINERO.z,
    yaw = MINERO.yaw
  const cy = cos(yaw),
    sy = sin(yaw)
  // Local frame centered at monument: +u = right, +v = front (facing Santuario/Plaza)
  const pt = (u, y, v) => [cx + u * cy + v * sy, y, cz - u * sy + v * cy]
  const mBox = (col, u, y, v, w, h, d, rx = 0, ry = 0, rz = 0) =>
    box(col, ...pt(u, y, v), w, h, d, rx, yaw + ry, rz)
  const mOrb = (col, u, y, v, rx, ry, rz, ax = 0, ay = 0, az = 0) =>
    orb(col, ...pt(u, y, v), rx, ry, rz, ax, yaw + ay, az)
  const mCol = (col, u, y, v, r, h, rt = r, seg = 10) => column(col, ...pt(u, y, v), r, h, rt, seg)
  const mRod = (col, p1, p2, r) => rod(col, pt(...p1), pt(...p2), r, 6)

  const rockCols = [0x8b4e42, 0x764136, 0x9c5b4b, 0x693a31, 0x915344, 0x7e483c]
  const bronze = 0x584e40,
    bronzeHi = 0x726450,
    rail = 0x4a4c50

  // 1. Stone foundation & island platform slab (-2.2m to +0.12m) so mound sits rock-solid on sloped plaza
  mCol(0x73443a, 0, -0.98, -0.3, 4.4, 2.35, 3.8, 12)
  mCol(0x9a9288, 0, -0.58, 0, 6.25, 1.38, 6.1, 8)

  // 2. Dark recessed mine interior cavity (bocamina vault)
  mBox(0x1f1918, 0, 1.55, -0.55, 2.75, 2.7, 2.1)
  mBox(0x3a2c26, 0, 0.25, 0.2, 3.1, 0.42, 3.2)

  // 3. Cut buff-sandstone semicircular bocamina arch framing the mine opening + '1962' keystone
  for (const s of ends) {
    for (let j = 0; j < 5; j++) {
      mBox(j % 2 ? sandstone : 0xc5ab84, s * 1.48, 0.55 + j * 0.42, 0.82, 0.56, 0.39, 0.92)
    }
  }
  // Voussoirs of semicircular arch centered at y = 2.42, radius 1.48
  for (let k = 0; k < 15; k++) {
    const a = ((k + 0.5) * PI) / 15
    const u = cos(a) * 1.48,
      y = 2.42 + sin(a) * 1.48
    mBox(k === 7 ? 0xe0ca9f : k % 2 ? sandstone : 0xc6ac85, u, y, 0.82, 0.42, 0.54, 0.95, 0, 0, a - PI / 2)
  }
  // Dark '1962' date plate at keystone
  mBox(0x2d241e, 0, 3.9, 1.32, 0.44, 0.24, 0.06)

  // 4. Craggy volcanic reddish-brown ore rock mound enveloping the arch (sides, rear & crown)
  for (let i = 0; i < 68; i++) {
    const ang = (i / 68) * PI * 2 + rng() * 0.3
    const tier = i % 4
    const rad = 2.9 - tier * 0.55 + rng() * 0.65
    const u = cos(ang) * rad * 1.05
    const v = sin(ang) * rad * 0.88 - 0.35
    const y = 0.45 + tier * 0.95 + rng() * 0.55
    // Keep front arch opening clear
    if (v > 0.15 && abs(u) < 1.55 && y < 3.65) continue
    const sx = 0.55 + rng() * 0.62,
      sy2 = 0.45 + rng() * 0.52,
      sz = 0.52 + rng() * 0.58
    mOrb(rockCols[i % rockCols.length], u, y, v, sx, sy2, sz, rng(), rng() * 6, rng())
  }
  // Rocky peak pedestal at y = 4.05..4.65 supporting the crowning miner
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * PI * 2
    mOrb(
      rockCols[k % rockCols.length],
      cos(a) * 1.15,
      4.25 + rng() * 0.35,
      sin(a) * 0.95 + 0.15,
      0.58 + rng() * 0.26,
      0.42 + rng() * 0.22,
      0.55 + rng() * 0.24,
      rng(),
      a,
      rng(),
    )
  }
  mBox(0x5d352c, 0, 4.46, 0.2, 1.85, 0.36, 1.45)

  // 5. Twin iron mine rails & ore cart (carro metalero) emerging from bocamina
  for (const s of ends) mBox(rail, -0.42 + s * 0.36, 0.44, 0.95, 0.06, 0.06, 2.35)
  mBox(0x454442, -0.42, 1.05, 0.92, 1.05, 0.72, 1.08) // cart hopper body
  mBox(0x363638, -0.42, 0.66, 0.92, 0.88, 0.18, 0.95) // chassis
  for (const s of ends)
    for (const t of ends) mOrb(0x28292c, -0.42 + s * 0.42, 0.54, 0.92 + t * 0.36, 0.06, 0.14, 0.14)

  // 6. Heroic bronze miners inside bocamina + shadowy El Tío in rear
  function bronzeMiner(u, y0, v, armRaise = 1, tool = 'hammer') {
    for (const s of ends) mCol(bronze, u + s * 0.16, y0 + 0.45, v, 0.095, 0.92, 0.085, 8)
    mBox(bronze, u, y0 + 1.18, v, 0.44, 0.64, 0.26)
    mOrb(bronzeHi, u, y0 + 1.66, v, 0.14, 0.16, 0.14)
    mCol(bronzeHi, u, y0 + 1.77, v, 0.18, 0.09, 0.14, 10) // guardatojo hard hat
    mRod(bronze, [u + 0.24, y0 + 1.42, v], [u + 0.36, y0 + 1.42 + armRaise * 0.58, v + 0.12], 0.075)
    mRod(bronze, [u - 0.24, y0 + 1.42, v], [u - 0.32, y0 + 1.08, v + 0.15], 0.07)
    if (tool === 'hammer') {
      mRod(0x5c4632, [u + 0.36, y0 + 1.98, v + 0.12], [u + 0.34, y0 + 2.38, v + 0.14], 0.032)
      mBox(0x2c2b29, u + 0.34, y0 + 2.38, v + 0.14, 0.24, 0.11, 0.11)
    }
  }
  bronzeMiner(0.68, 0.44, 0.98, 1.0, 'hammer') // foreground right miner raising hammer
  bronzeMiner(-1.02, 0.44, 0.72, 0.85, 'hammer') // left miner behind ore cart
  // Shadowy horned El Tío enthroned deep in rear recess
  mBox(0x3a2f26, 0.05, 1.28, -0.35, 0.48, 0.82, 0.34)
  mOrb(0x4a3b2c, 0.05, 1.84, -0.32, 0.17, 0.2, 0.17)
  for (const s of ends)
    mRod(0x524232, [0.05 + s * 0.1, 1.98, -0.32], [0.05 + s * 0.26, 2.22, -0.28], 0.032)

  // 7. Seated bronze Palliri (female ore-sorter) on right rock shoulder
  mBox(0x633930, 2.45, 0.88, 1.05, 1.25, 1.05, 1.1)
  mCol(bronze, 2.45, 1.66, 1.1, 0.34, 0.58, 0.24, 10) // pollera skirt
  mBox(bronzeHi, 2.45, 2.12, 1.08, 0.42, 0.44, 0.26) // shawl & torso
  mOrb(bronzeHi, 2.45, 2.48, 1.08, 0.13, 0.15, 0.13) // head
  mCol(bronze, 2.45, 2.63, 1.08, 0.22, 0.13, 0.15, 10) // traditional bowler hat

  // 8. Crowning Heroic Bare-Chested Bronze Miner atop peak holding rifle aloft with broken chains!
  const topY = 4.62
  // Wide heroic striding legs + boots
  mRod(bronze, [-0.52, topY, 0.24], [-0.18, topY + 1.02, 0.22], 0.115)
  mRod(bronze, [0.46, topY, 0.18], [0.18, topY + 1.02, 0.22], 0.115)
  mBox(0x282624, -0.56, topY + 0.14, 0.28, 0.22, 0.28, 0.34)
  mBox(0x282624, 0.5, topY + 0.14, 0.22, 0.22, 0.28, 0.34)
  // Muscular torso & waist belt
  mBox(bronze, 0, topY + 1.06, 0.22, 0.52, 0.24, 0.3)
  mBox(bronzeHi, 0, topY + 1.48, 0.22, 0.6, 0.64, 0.32)
  // Head tilted proudly upward + guardatojo mining helmet
  mOrb(bronzeHi, -0.02, topY + 1.98, 0.22, 0.16, 0.19, 0.16)
  mCol(0x635b4c, -0.02, topY + 2.12, 0.22, 0.23, 0.11, 0.17, 12)
  // Right arm clenched outward + broken chain hanging from wrist
  mRod(bronzeHi, [-0.32, topY + 1.72, 0.22], [-0.62, topY + 1.38, 0.28], 0.085)
  mRod(bronzeHi, [-0.62, topY + 1.38, 0.28], [-0.46, topY + 1.24, 0.36], 0.075)
  mRod(0x2c2a28, [-0.46, topY + 1.24, 0.36], [-0.48, topY + 0.78, 0.36], 0.024) // broken chain
  // Left arm thrust high holding rifle horizontally overhead + dangling broken chain!
  mRod(bronzeHi, [0.32, topY + 1.72, 0.22], [0.64, topY + 2.28, 0.22], 0.085)
  mRod(0x2c2a28, [0.64, topY + 2.26, 0.22], [0.66, topY + 1.84, 0.22], 0.024) // broken chain
  // Horizontal rifle held triumphantly overhead
  mRod(0x2a2724, [-0.42, topY + 2.38, 0.24], [1.36, topY + 2.24, 0.22], 0.044)
  mBox(0x3a2e25, 1.18, topY + 2.22, 0.22, 0.42, 0.14, 0.07, 0, 0, -0.09)

  // 9. Silver-gray octagonal metal picket fence enclosing Monumento al Minero (way/555820292)
  const fPts = [
    [-6.6, -2.0],
    [-4.2, -5.8],
    [4.4, -5.8],
    [6.6, -1.6],
    [5.8, 5.2],
    [-4.6, 5.6],
    [-6.6, 1.8],
  ]
  for (let i = 0; i < fPts.length; i++) {
    const [u1, v1] = fPts[i],
      [u2, v2] = fPts[(i + 1) % fPts.length]
    const len = hypot(u2 - u1, v2 - v1)
    const ang = atan2(u2 - u1, v2 - v1)
    const mu = (u1 + u2) * 0.5,
      mv = (v1 + v2) * 0.5
    // Low stone perimeter curb extending downward to sit flush on slope
    mBox(0x9e978e, mu, -0.52, mv, 0.24, 1.3, len + 0.16, 0, ang)
    // Upper & lower horizontal silver fence rails
    for (const ry of [0.34, 1.18]) mRod(silver, [u1, ry, v1], [u2, ry, v2], 0.032)
    // Corner post + vertical pickets
    mCol(silver, u1, 0.72, v1, 0.055, 1.38, 0.055, 8)
    const nP = max(2, floor(len / 0.24))
    for (let k = 1; k < nP; k++) {
      const f = k / nP
      mCol(silver, u1 + (u2 - u1) * f, 0.78, v1 + (v2 - v1) * f, 0.016, 1.24, 0.014, 4)
    }
  }
}

// UNESCO 2001 Heritage Plaque Monument on north flank of Plaza del Folklore
function buildUnescoMonument(T, b, parent, disposables) {
  const { box, column } = b
  const x = UNESCO.x,
    z = UNESCO.z
  // Stepped cream granite base (facing south-west toward center of plaza)
  box(0x8e867c, x, -0.3, z, 2.5, 0.9, 1.15)
  box(0xd5c8b2, x, 0.28, z, 2.35, 0.32, 1.02)
  box(0xe5dac4, x, 0.56, z, 2.05, 0.24, 0.82)
  box(0xdcd0b8, x, 1.62, z, 1.68, 1.95, 0.32)
  for (const s of ends) {
    column(0xcbbba0, x + s * 0.92, 1.62, z, 0.13, 1.96, 0.11, 10)
    box(0xe8dec9, x + s * 0.92, 2.64, z, 0.32, 0.14, 0.32)
  }
  box(0xe6dbc4, x, 2.7, z, 2.25, 0.18, 0.54)
  box(0xc9b694, x, 2.86, z, 1.75, 0.16, 0.4)

  const tex = unescoPlaqueMap()
  const mat = new T.MeshLambertMaterial({ map: tex, side: T.DoubleSide })
  disposables.push(tex, mat)
  const plaque = new T.Mesh(new T.PlaneGeometry(1.38, 1.72), mat)
  plaque.position.set(x, 1.64, z + 0.18)
  plaque.name = 'Placa UNESCO 2001'
  parent.add(plaque)
}

export function buildPlazaEnsemble(T, root, origin, az, { zTop, stepRunAt, layer }) {
  const toWorld = makeToWorld(origin, az)
  const disposables = []

  // 1. World-space terrain-following Plaza del Folklore paving (uses divideGrade)
  const pavingGroup = new T.Group()
  pavingGroup.name = 'Pavimento Plaza del Folklore'
  buildPlazaPaving(T, pavingGroup, toWorld, zTop, stepRunAt, disposables)

  // 2. Terrain-following Plaza props (floodlight masts, flagpoles, lamps, kiosks, UNESCO plaque)
  const propsGroup = new T.Group()
  propsGroup.position.set(origin.x, 0, origin.z)
  propsGroup.rotation.y = az
  propsGroup.name = 'Mobiliario Plaza del Folklore'
  const propMat = M.acabar(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), { pie: 0 })
  disposables.push(propMat)
  const pg = layer(propsGroup, propMat, 'Postes, faroles y quioscos')
  const rng = random(765155)
  buildAceraColegio(pg)
  for (const pole of poles) floods(pg, ...pole)
  flagpole(pg, flagpoles[0][0], flagpoles[0][1], [0xc62828, 0xf2c029, 0x1e8449]) // Bolivia
  flagpole(pg, flagpoles[1][0], flagpoles[1][1], [0xa81c24, 0xb8222a, 0xa81c24]) // Oruro crimson
  for (const lamp of lanterns) streetLamp(pg, ...lamp)
  for (const p of booths) stall(pg, rng, ...p)
  buildUnescoMonument(T, pg, propsGroup, disposables)
  pg.finish()

  // 3. Horizontally leveled Monumento al Minero (1962) at exact OSM node/5362111844
  const [mWx, mWz] = toWorld(MINERO.x, MINERO.z)
  const mineroCota = altitude(mWx, mWz)
  const mineroGroup = new T.Group()
  mineroGroup.position.set(origin.x, 0, origin.z)
  mineroGroup.rotation.y = az
  mineroGroup.name = 'Monumento al Minero (1962)'
  const mineroMat = M.acabar(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), { pie: 0 })
  disposables.push(mineroMat)
  const mg = layer(mineroGroup, mineroMat, 'Esculturas y bocamina El Minero')
  buildMonumentoMinero(mg)
  mg.finish()
  levelObject(mineroGroup, mineroCota)

  // 4. Horizontally leveled U.E. Nuestra Señora del Socavón (OSM way/1158454888) across Adolfo Mier
  const [uWx, uWz] = toWorld(...COLEGIO_COTA)
  const ueCota = altitude(uWx, uWz)
  const ueGroup = new T.Group()
  ueGroup.position.set(origin.x, 0, origin.z)
  ueGroup.rotation.y = az
  ueGroup.name = 'U.E. Nuestra Señora del Socavón'
  const ueMat = M.acabar(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), { pie: 0 })
  disposables.push(ueMat)
  const ug = layer(ueGroup, ueMat, 'Colegio Nuestra Señora del Socavón')
  buildColegioSocavon(ug)
  ug.finish()
  levelObject(ueGroup, ueCota)

  const holder = new T.Group()
  holder.name = 'Plaza del Folklore'
  holder.add(pavingGroup, propsGroup, mineroGroup, ueGroup)
  root.add(holder)

  return {
    holder,
    dispose() {
      holder.removeFromParent()
      holder.traverse((obj) => obj.geometry?.dispose?.())
      for (const d of disposables) d.dispose?.()
    },
  }
}

// Keep lightweight no-op compatibility hooks if anything inspects legacy exports
export function atrio() {}
export function shadowApron() {
  return () => {}
}
