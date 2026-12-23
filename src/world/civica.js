// Sanjinés Vincenti (Avenida Cívica) escarpment, permanent concrete grandstands (OSM WAY 513200936),
// walkable north & south connecting stairways to elevated Plaza del Folklore, continuous Adolfo Mier
// ascent, and modern 2024–2026 Estación Socavón del Teleférico (OSM WAY 1210449613).
// Local +x points uphill towards the Socavón, +z north along Avenida Cívica towards Calle Junín.
import * as T from 'three'
import { isPhone, lazyCanvasTexture } from './gpuMemory'
import { random } from './path'
import { altitude, floorAtDatum, levelObject } from './grade'
import * as M from './oeste/materia'
import { east, whitewash } from './civicaEast'
import { civicaDetalles, standDetalles, resting } from './civicaDetalles'
import { juninFloor } from './juninSlope'
import { westEnd, mierCornerBuilding, mierGrade } from './civicaMier'

const signs = [-1, 1],
  stone = 0xc1a995,
  white = 0xf2eee4,
  brick = 0xb5463f,
  wine = 0x923139,
  iron = 0x353943,
  silver = 0xb6bbbc,
  bronze = 0xb0873e,
  gold = 0xebaf28
const { PI, sin, cos } = Math

// Av. Cívica local coordinate frame (origin at Adolfo Mier south junction, +z toward Junín).
const CIV_START = { x: -1372.122479, z: 1037.371514 }
const CIV_YAW = 2.8570259687053117
const CA = cos(CIV_YAW)
const SA = sin(CIV_YAW)
const toWorld = (lx, lz) => [CIV_START.x + CA * lx + SA * lz, CIV_START.z - SA * lx + CA * lz]

// Horizontal leveling datum for Av. Cívica grandstands (Av. Cívica mid-avenue elevation).
export const CIVICA_DATUM_Y = altitude(-1357.2, 986.4)
// Modern Estación Socavón anchor (OSM WAY 1210449613: 25.0 m × 16.0 m, bearing 198°).
export const ESTACION_SOCAVON_COORD = [-17.96724, -67.11815]
export const ESTACION_SOCAVON_WORLD = { x: -1376.0677, z: 944.04555 }
export const ESTACION_SOCAVON_DATUM_Y = altitude(ESTACION_SOCAVON_WORLD.x, ESTACION_SOCAVON_WORLD.z)

// Grandstand & escarpment layout constants in Av. Cívica local coords (aligned to OSM WAY 513200936).
const Z_STAND_S = 13.4
const Z_STAND_N = 69.7
const Z_STAIR_S0 = 9.4
const Z_STAIR_N1 = 74.6
const X_WALL = 10.5
const X_LAND = 14.5
const X_SEAT = 19.0
const X_TOP = 28.9
const X_REAR_FLAT = 30.8
const H_APRON = 3.0 // Walkable lower promenade height above CIVICA_DATUM_Y (~25.80 m world)
const H_TOP = 6.15 // Upper rear promenade height above CIVICA_DATUM_Y (~28.95 m world)

// Exact shared straight seam with atrio.js Plaza del Folklore paving (lx_civ = 38.5,
// where rearDeckWorldY - altitude === 0.000 across all lz ∈ [9.4, 75.5]).
const X_REAR_SEAM = 38.5

// World elevation of the elevated rear promenade behind the grandstands (lx >= 28.9).
// Stays level along the crest walkway (28.9..30.8) then merges smoothly into altitude(x, z)
// cleanly east of the shared lx = 38.5 seam with Plaza del Folklore (atrio.js).
function rearDeckWorldY(lx, lz, wx, wz) {
  const yTop = CIVICA_DATUM_Y + H_TOP
  if (lx <= X_REAR_FLAT) return yTop
  return Math.max(altitude(wx, wz), yTop - (lx - X_REAR_FLAT) * 0.13)
}

// A small, fixed set of instanced primitives per group, including the public.
function kit(parent) {
  const root = new T.Group()
  parent.add(root)
  const mat = M.acabar(new T.MeshLambertMaterial(), { instancia: true })
  const groups = {},
    q = new T.Quaternion(),
    m = new T.Matrix4(),
    p = new T.Vector3(),
    s = new T.Vector3()
  const v = new T.Vector3(),
    up = new T.Vector3(0, 1, 0),
    euler = new T.Euler(),
    c = new T.Color()
  function add(key, color, x, y, z, w, h, d) {
    const a = (groups[key] ??= { data: [], colors: [], clases: [] })
    a.clases.push(key === 'block' ? M.clasePieza(color, w, h, d) : 0)
    m.compose(p.set(x, y, z), q, s.set(w, h, d)).toArray(a.data, a.data.length)
    c.set(color).toArray(a.colors, a.colors.length)
  }
  function box(color, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    q.setFromEuler(euler.set(rx, ry, rz, 'YXZ'))
    add('block', color, x, y, z, w, h, d)
  }
  function beam(color, a, b, r) {
    v.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const h = v.length()
    if (h < 1e-5) return
    q.setFromUnitVectors(up, v.normalize())
    add('block', color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, h, r)
  }
  function oval(color, x, y, z, w, h, d, rx = 0) {
    q.setFromEuler(euler.set(rx, 0, 0))
    add('round', color, x, y, z, w, h, d)
  }
  function post(color, x, y, z, r, h, r2 = r) {
    q.identity()
    add(String(r2 / r), color, x, y, z, r, h, r)
  }
  function panel(x, y, z, w, h, yaw, map, floor = false) {
    const plane = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshLambertMaterial({
        map,
        side: T.DoubleSide,
        polygonOffset: floor,
        polygonOffsetUnits: -2,
        polygonOffsetFactor: -1,
      }),
    )
    plane.rotation.set(floor ? -PI / 2 : 0, yaw, 0, 'YXZ')
    plane.receiveShadow = true
    plane.position.set(x, y, z)
    root.add(plane)
  }
  function finish({ noCull = false } = {}) {
    for (const [key, { data, colors, clases }] of Object.entries(groups)) {
      const geo =
        key === 'block'
          ? new T.BoxGeometry()
          : key === 'round'
            ? new T.IcosahedronGeometry(0.5)
            : new T.CylinderGeometry(+key, 1, 1, 12)
      // Cuatro bytes por pieza: el paso mínimo de atributo en Metal.
      const paso = new Uint8Array(clases.length * 4)
      for (let i = 0; i < clases.length; i++) paso[i * 4] = clases[i]
      geo.setAttribute(
        'clase',
        new T.InterleavedBufferAttribute(new T.InstancedInterleavedBuffer(paso, 4), 1, 0),
      )
      const mesh = new T.InstancedMesh(geo, mat, data.length / 16)
      mesh.castShadow = mesh.receiveShadow = true
      if (noCull) mesh.frustumCulled = false
      mesh.instanceMatrix.array.set(data)
      mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(colors), 3)
      root.add(mesh)
      delete groups[key]
    }
  }
  function dispose() {
    root.removeFromParent()
    for (const m of root.children) {
      m.geometry.dispose()
      m.dispose?.()
      if (m.material !== mat) {
        m.material.map?.dispose()
        m.material.dispose()
      }
    }
    mat.dispose()
  }
  return { root, box, post, beam, oval, panel, finish, dispose, mat }
}

function texture(w, h, paint) {
  const scale = isPhone() && Math.max(w, h) >= 1024 ? 0.5 : 1
  return lazyCanvasTexture(
    () => {
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(w * scale)
      canvas.height = Math.round(h * scale)
      const ctx = canvas.getContext('2d')
      if (scale !== 1) ctx.scale(scale, scale)
      paint(ctx)
      return canvas
    },
    (map) => {
      map.colorSpace = T.SRGBColorSpace
      map.anisotropy = 4
    },
  )
}

function banner(line, bg = '#85253a', fg = '#fff4dc') {
  return texture(1024, 96, (c) => {
    c.fillStyle = bg
    c.fillRect(0, 0, 1024, 96)
    c.fillStyle = fg
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold 64px Arial'
    c.fillText(line, 512, 51, 972)
  })
}

// Mural de la calzada, como lo pinta cada año la gente de la Cívica: caras de diablo y de
// moreno sobre manchas de color, cercadas por una cinta de bloques, y el rótulo hacia Junín.
// A lo largo del lienzo corre la avenida, de Mier a Junín; arriba queda la gradería.
function pisal() {
  return texture(3072, 640, (c) => {
    const ink = '#2c2735',
      cream = '#ecd9b0',
      yellow = '#e0a63f',
      red = '#b8452f'
    const rnd = random(417)
    const oval = (x, y, w, h, col, line = ink, sw = 6) => {
      c.beginPath()
      c.ellipse(x, y, w, h, 0, 0, PI * 2)
      c.fillStyle = col
      c.fill()
      if (sw) {
        c.strokeStyle = line
        c.lineWidth = sw
        c.stroke()
      }
    }
    const path = (d, col, stroke = ink, sw = 6) => {
      const p = new Path2D(d)
      c.fillStyle = col
      c.fill(p)
      if (sw) {
        c.strokeStyle = stroke
        c.lineWidth = sw
        c.stroke(p)
      }
    }
    const gradient = (a, b, y = -100, h = 250) => {
      const g = c.createLinearGradient(0, y, 0, y + h)
      g.addColorStop(0, a)
      g.addColorStop(1, b)
      return g
    }
    c.lineJoin = c.lineCap = 'round'
    c.fillStyle = '#c47d5c'
    c.fillRect(0, 0, 3072, 640)
    // Manchas grandes que se enredan de lado a lado: [color, x, ancho, vaivén].
    for (const [col, x, w, v] of [
      ['#41586f', 330, 300, 90], ['#cf9d4c', 660, 200, -120], ['#6d4a58', 900, 250, 70], ['#3f7480', 1180, 260, -100],
      ['#59606e', 1480, 230, 110], ['#4b6a58', 1730, 210, -80], ['#a94b38', 1950, 220, 90], ['#7f8a6c', 2170, 190, -110],
      ['#3c5a80', 2390, 290, 80], ['#a9714c', 2640, 170, -70],
    ]) {
      c.beginPath()
      c.moveTo(x - w * 0.6, 0)
      c.bezierCurveTo(x - w + v, 210, x + v * 2, 430, x - w * 0.5 - v, 640)
      c.lineTo(x + w * 0.7 - v, 640)
      c.bezierCurveTo(x + w + v * 2, 450, x + w * 0.5 + v, 190, x + w * 0.7, 0)
      c.fillStyle = col
      c.fill()
      c.strokeStyle = '#ead9b670'
      c.lineWidth = 7
      c.stroke()
    }
    // La cara mira a cada lado: se pinta para la gradería y para los balcones de enfrente.
    for (const [i, x, y, talla, giro] of [
      [0, 420, 330, 1.12, 0.35], [1, 975, 316, 1.04, PI - 0.3], [2, 1500, 330, 1.16, -0.32], [3, 2030, 318, 1.04, PI + 0.26], [4, 2500, 326, 0.94, 0.2],
    ]) {
      c.save()
      c.translate(x, y)
      c.rotate(giro)
      c.scale(talla, talla)
      const base = ['#2f6a72', '#a5402f', '#5f7650', '#3f688f', '#8a3a44'][i]
      const light = ['#6fae97', '#d98d45', '#c9b45e', '#6fb0a8', '#c9805c'][i]
      const devil = i % 2 === 0
      // Plumas del tocado y pañuelo que ondea detrás.
      for (const v of signs) {
        c.save()
        c.scale(v, 1)
        for (let j = 0; j < 7; j++) {
          c.save()
          c.translate(118, -40)
          c.rotate((j - 1.4) * 0.36)
          path('M-16 0 Q-26 -80 6 -206 Q44 -92 18 0Z', [light, yellow, base, cream][(j + i) % 4], '#ead9b6a0', 5)
          c.restore()
        }
        path('M60 150 Q170 170 232 262 Q120 270 40 214Z', base, '#ead9b6a0', 5)
        c.restore()
      }
      oval(0, 16, 175, 179, gradient(cream, base))
      for (const v of signs) {
        c.save()
        c.scale(v, 1)
        if (devil) {
          path(
            'M105 -58 Q232 -101 197 -214 Q277 -116 219 -64 Q194 -41 125 -8Z',
            gradient(cream, '#a4582f', -174, 102),
          )
          path('M-3 -120 Q77 -155 64 -234 Q154 -184 107 -106 L70 -77Z', gradient(yellow, red, -175, 80))
          path('M90 78 Q222 11 250 58 Q214 139 101 135Z', base)
          path('M107 99 Q179 30 237 63 L180 77 L149 128Z', yellow)
        } else {
          path(
            'M-4 -160 Q24 -256 190 -215 Q229 -197 193 -58 L167 -95 L148 -42Z',
            gradient(yellow, '#9a4d31', -202, 120),
          )
          for (let j = 0; j < 6; j++)
            oval(22 + j * 30, -171 + 0.019 * j * j * 80, 11, 15, j % 2 ? red : light)
          path('M138 19 Q250 121 136 203 Q181 128 100 95Z', gradient('#dcae5c', '#75352f'))
        }
        path('M0 -94 Q110 -160 184 -63 L142 -16 L57 -67Z', base)
        // Pestañas en abanico alrededor del ojo.
        c.strokeStyle = devil ? '#7fa9b8' : '#e6c06a'
        c.lineWidth = 3
        c.beginPath()
        for (let j = 0; j < 26; j++) {
          const a = (j / 26) * PI * 2
          c.moveTo(86 + cos(a) * 78, -16 + sin(a) * 72)
          c.lineTo(86 + cos(a + 0.12) * 106, -16 + sin(a + 0.12) * 98)
        }
        c.stroke()
        oval(86, -16, 80, 74, yellow)
        oval(86, -16, 69, 63, gradient('#eef0e6', '#a3bfd0', -50, 84), '#8a3328', 4)
        oval(77, -11, 38, 40, devil ? '#3c87a0' : '#a0622f')
        oval(73, -14, 24, 27, ink)
        oval(61, -28, 10, 11, '#f4efe2', ink, 0)
        path('M14 -52 Q77 -124 163 -81 Q103 -95 14 -52Z', ink)
        c.restore()
      }
      oval(0, 104, 121, 66, ink, '#7d2a2f', 13)
      oval(0, 129, 54, 21, red, ink, 2)
      for (let a = -3; a <= 3; a++) oval(a * 25, 81 + 1.36 * a * a, 13, 18, cream, '#6a3127', 3)
      for (const sign of signs) {
        c.save()
        c.scale(sign, 1)
        if (devil) path('M68 122 Q112 107 112 40 Q157 117 93 149Z', cream)
        path('M2 -17 Q19 11 33 19 Q89 57 9 68 L-1 62Z', gradient(light, red, 4, 58), ink, 4)
        oval(25, 46, 15, 11, ink)
        c.restore()
      }
      oval(0, -125, 25, 36, yellow)
      oval(0, -122, 15, 24, i % 2 ? '#3b7678' : red)
      c.restore()
    }
    // Rótulo del extremo norte, de cara a quien baja de Junín.
    c.save()
    c.translate(2880, 320)
    c.fillStyle = '#4a7fa3'
    c.fillRect(-140, -320, 340, 640)
    c.rotate(-PI / 2)
    c.textAlign = 'center'
    for (const [texto, y, talla] of [['CARNAVAL', -42, 96], ['ORURO', 92, 148]]) {
      c.font = `900 ${talla}px "Arial Rounded MT Bold", Arial`
      c.strokeStyle = '#a23a32'
      c.lineWidth = 22
      c.strokeText(texto, 0, y, 560)
      c.fillStyle = '#e8e4d6'
      c.fillText(texto, 0, y, 560)
    }
    c.restore()
    // Brochazos: el color no cubre igual y se ve la mano.
    for (let k = 0; k < 2600; k++) {
      const x = rnd() * 3072, y = rnd() * 640, a = sin(x / 210) + cos(y / 130) + (rnd() - 0.5) * 0.5, l = 14 + 46 * rnd()
      c.strokeStyle = k % 3 ? '#f1e4c61f' : '#1e1c2a1c'
      c.lineWidth = 1.5 + 5 * rnd()
      c.beginPath()
      c.moveTo(x, y)
      c.quadraticCurveTo(x + cos(a) * l, y + sin(a) * l, x + cos(a + 0.5) * l * 2, y + sin(a + 0.5) * l * 2)
      c.stroke()
    }
    // Cinta de bloques por los cuatro costados.
    const bloques = ['#e4ddcb', '#d3a13f', '#cf8248', '#b4483a', '#466f98', '#77a9b3', '#5d8565'], canto = 24, largo = 53
    const bloque = (k, x, y, w, h) => {
      c.fillStyle = '#35313a'
      c.fillRect(x, y, w, h)
      c.fillStyle = bloques[((k % 7) + 7) % 7]
      c.fillRect(x + 2, y + 2, w - 4, h - 4)
    }
    for (let k = 0; k * largo < 3072; k++) for (const y of [0, 640 - canto]) bloque(k + (y ? 3 : 0), k * largo, y, largo, canto)
    for (let k = 0; k < 13; k++) for (const x of [0, 3072 - canto]) bloque(k + 2, x, canto + k * 45.6, canto + 2, 45.6)
    gastar(c, rnd)
  })
}

// El sol, los minibuses y la lluvia se llevan la pintura: falta donde pisan las ruedas y en
// el árido, y las grietas del asfalto la cruzan.
function gastar(c, rnd) {
  c.globalCompositeOperation = 'destination-out'
  const hueco = (x, y, r, a) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(0,0,0,${a})`)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    c.fillStyle = g
    c.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  for (let k = 0; k < 150; k++) hueco(rnd() * 3072, rnd() * 640, 30 + 130 * rnd() ** 2, 0.1 + 0.3 * rnd())
  for (const y of [120, 190, 418, 486]) for (let x = 0; x < 3072; x += 60) hueco(x + 50 * rnd(), y + 12 * rnd(), 46, 0.12 + 0.12 * rnd())
  const grano = document.createElement('canvas')
  grano.width = grano.height = 256
  const g = grano.getContext('2d')
  for (let k = 0; k < 5200; k++) {
    g.fillStyle = `rgba(0,0,0,${0.15 + 0.5 * rnd()})`
    const t = 0.7 + 2.2 * rnd() ** 4
    g.fillRect(rnd() * 256, rnd() * 256, t, t)
  }
  c.fillStyle = c.createPattern(grano, 'repeat')
  c.fillRect(0, 0, 3072, 640)
  grano.width = grano.height = 0
  // Vueltas de rueda de las motos y rayones.
  c.strokeStyle = '#0005'
  for (let k = 0; k < 16; k++) {
    const x = rnd() * 3072, y = 60 + rnd() * 520, r = 22 + 50 * rnd(), a = rnd() * 6
    c.lineWidth = 2 + 3 * rnd()
    for (const d of [0, 9]) c.beginPath(), c.arc(x + d, y, r + d, a, a + 3 + 3 * rnd()), c.stroke()
  }
  const grietas = Array.from({ length: 15 }, (_, k) => {
    const p = new Path2D(), larga = k < 5
    let x = larga ? rnd() * 2700 : rnd() * 3072, y = larga ? 60 + k * 125 : rnd() * 640, a = larga ? 0 : PI / 2 + rnd() - 0.5
    p.moveTo(x, y)
    for (let j = 0, n = larga ? 60 : 22; j < n; j++) {
      const b = a + (rnd() - 0.5) * 1.7
      p.lineTo((x += cos(b) * 12), (y += sin(b) * 12))
    }
    return p
  })
  c.lineWidth = 6
  c.strokeStyle = '#0008'
  for (const p of grietas) c.stroke(p)
  c.globalCompositeOperation = 'source-over'
  c.lineWidth = 1.8
  c.strokeStyle = '#231d19d0'
  for (const p of grietas) c.stroke(p)
}

// Modern 2024–2026 Estación Socavón del Teleférico (OSM WAY 1210449613: 25.0 m × 16.0 m,
// bearing 198°, leveled horizontally to ESTACION_SOCAVON_DATUM_Y with deep retaining plinth).
// Local +Z follows the SSW uphill cables toward Cerro Santa Bárbara.
function terminal(g, block) {
  const { box, post, beam, oval, panel } = g
  const cradleCol = 0xe6e8ec,
    fasciaCol = 0xcdd2dc,
    roofCol = 0xdce0e6,
    roofRib = 0xa9b0ba,
    plinthCol = 0xb8bec5,
    railWhite = 0xf0f2f5,
    cobaltA = 0x1644b4,
    cobaltB = 0x133ca2,
    cobaltC = 0x1d4ec6,
    slitGlass = 0x264c78,
    mullion = 0xc3cad4,
    gilt = 0xb0873e,
    giltHi = 0xcba152,
    giltDark = 0x826029

  // 1. Anchored concrete/aluminum retaining plinth (-2.6..3.25 m) + main structural core (16 m × 25 m).
  box(plinthCol, 0, 0.32, 0, 15.8, 5.85, 24.8)
  box(0x2d323b, 0, 3.24, 0, 16.1, 0.16, 25.1)
  block(-8.05, 8.05, -12.55, 12.55)
  // Upper structural core behind the cobalt-blue curtain walls.
  box(0x113182, 0, 6.75, 0, 15.4, 7.0, 24.2)

  // 2. Both long facades (x = ±7.82 m): vibrant royal/cobalt-blue square-paneled curtain wall,
  //    8 tall narrow vertical glass slits, 9 gilded-bronze high-relief dancers per side (18 total),
  //    and sweeping continuous parabolic U-curved white/light-silver aluminum cradle panels.
  for (const s of signs) {
    const wx = s * 7.78
    // Square-paneled cobalt-blue aluminum composite cladding (18 columns × 6 rows).
    const cols = 18,
      rows = 6,
      colW = 24.0 / cols,
      rowH = 6.9 / rows
    for (let j = 0; j < cols; j++) {
      const z = -12.0 + (j + 0.5) * colW
      for (let r = 0; r < rows; r++) {
        const y = 3.3 + (r + 0.5) * rowH
        const shade = [cobaltA, cobaltB, cobaltC][(j + r) % 3]
        box(shade, wx + s * 0.06, y, z, 0.11, rowH - 0.045, colW - 0.045)
      }
    }
    // 8 tall narrow full-height clear/reflective vertical glass slits with pale-silver mullions.
    for (let k = 0; k < 8; k++) {
      const z = (k - 3.5) * 2.66
      box(slitGlass, wx + s * 0.125, 6.75, z, 0.07, 6.82, 0.28)
      for (const v of signs) box(mullion, wx + s * 0.145, 6.75, z + v * 0.165, 0.06, 6.86, 0.045)
    }

    // 9 monumental gilded-bronze high-relief dancer sculptures per long side (18 official dances),
    // positioned cleanly inside the open cobalt-blue U-cradle above the white parabolic rim.
    // Varied dance silhouettes: Diablada, Morenada, Caporales, Tobas, Tinku, Llamerada, Sikuri, Kullawada, Waka Waka.
    for (let i = 0; i < 9; i++) {
      const z = (i - 4) * 2.12
      const u = (i - 4) / 4
      const baseY = 5.38 + 1.85 * u * u
      const dx = wx + s * 0.28
      const pose = i % 5
      // Sculpted torso & head relief.
      oval(giltHi, dx, baseY + 1.38, z, 0.34, 0.44, 0.38)
      oval(giltDark, dx, baseY + 0.68, z, 0.44, 1.0, 0.68)
      // Distinct lower costume silhouettes (Morenada/Waka Waka hooped skirts vs striding boots/capes).
      if (pose === 1 || pose === 4) {
        post(gilt, dx, baseY + 0.16, z, 0.72, 0.84, 0.34)
        oval(giltHi, dx + s * 0.07, baseY + 0.08, z, 0.36, 0.52, 1.12)
        oval(giltDark, dx + s * 0.05, baseY - 0.26, z, 0.32, 0.24, 1.24)
      } else {
        for (const v of signs) {
          const stride = pose === 2 ? 0.56 : 0.4
          const footY = pose === 2 && v > 0 ? baseY - 0.52 : baseY - 0.78
          beam(gilt, [dx, baseY + 0.24, z], [dx, footY, z + v * stride], 0.18)
          oval(giltDark, dx, footY - 0.06, z + v * (stride + 0.05), 0.16, 0.14, 0.36)
        }
        if (pose === 0) {
          // Diablada flared cape wings behind torso.
          for (const v of signs)
            beam(giltDark, [dx - s * 0.02, baseY + 0.95, z], [dx, baseY + 0.1, z + v * 0.78], 0.28)
        }
      }
      // Varied dynamic arm gestures & props.
      for (const v of signs) {
        const armEndY =
          pose === 0
            ? baseY + 1.38 + 0.35 * v
            : pose === 2
              ? baseY + 1.48 - 0.25 * v
              : pose === 3
                ? baseY + 1.56
                : baseY + 1.12 + 0.28 * v
        beam(gilt, [dx, baseY + 0.98, z], [dx + s * 0.04, armEndY, z + v * 0.76], 0.16)
      }
      // Distinct headdresses: Diablada curved horns, Morenada tiered crown, Caporales brimmed hat,
      // Tobas tall feather fan, Tinku rounded montera helmet.
      if (pose === 0) {
        // Diablada curved twin horns + central crest.
        for (const v of signs) {
          beam(giltHi, [dx, baseY + 1.56, z + v * 0.14], [dx, baseY + 2.02, z + v * 0.52], 0.11)
          beam(giltHi, [dx, baseY + 2.02, z + v * 0.52], [dx, baseY + 2.26, z + v * 0.34], 0.09)
        }
        oval(gilt, dx, baseY + 1.88, z, 0.22, 0.36, 0.28)
      } else if (pose === 1) {
        // Morenada tall silver-gilt plumed crown.
        post(giltHi, dx, baseY + 1.84, z, 0.32, 0.54, 0.44)
        oval(giltHi, dx, baseY + 2.22, z, 0.24, 0.34, 0.54)
      } else if (pose === 2) {
        // Caporales broad brimmed hat + sash.
        box(giltHi, dx, baseY + 1.66, z, 0.26, 0.1, 0.88)
        box(gilt, dx, baseY + 1.86, z, 0.24, 0.3, 0.42)
      } else if (pose === 3) {
        // Tobas sweeping radial feather fan.
        for (const v of signs) {
          for (let f = 0; f < 4; f++) {
            const ang = 0.16 + f * 0.28
            beam(
              giltHi,
              [dx, baseY + 1.6, z],
              [dx, baseY + 1.6 + cos(ang) * 0.84, z + v * sin(ang) * 0.84],
              0.085,
            )
          }
        }
      } else {
        // Tinku rounded montera helmet with side plumes.
        oval(giltHi, dx, baseY + 1.72, z, 0.32, 0.34, 0.58)
        for (const v of signs)
          beam(giltHi, [dx, baseY + 1.82, z + v * 0.22], [dx, baseY + 2.18, z + v * 0.46], 0.08)
      }
    }

    // Subtle architectural concrete rustication & recessed louver panels on lower retaining plinth.
    for (let j = -5; j <= 5; j++)
      box(0xa5acb4, wx + s * 0.14, 0.45, j * 2.15, 0.05, 4.4, 0.06)
    for (const yBand of [0.1, 1.15])
      box(0xa5acb4, wx + s * 0.14, yBand, 0, 0.05, 0.06, 24.4)
    for (const lz of [-7.5, 0, 7.5])
      box(0x4a5058, wx + s * 0.14, 1.05, lz, 0.06, 0.95, 2.2)

    // Sweeping smooth parabolic U-curved white/light-silver aluminum cradle panel (#E6E8EC).
    const cradle = new T.Shape()
    cradle.moveTo(-12.75, 2.0)
    cradle.lineTo(12.75, 2.0)
    cradle.lineTo(12.75, 10.72)
    cradle.lineTo(11.85, 10.72)
    const steps = 32
    for (let k = 0; k <= steps; k++) {
      const z = 11.85 - (23.7 * k) / steps
      const u = Math.abs(z) / 11.85
      const y = 3.32 + 7.4 * Math.pow(u, 3.4)
      cradle.lineTo(z, y)
    }
    cradle.lineTo(-12.75, 10.72)
    cradle.closePath()
    const cradleGeo = new T.ExtrudeGeometry(cradle, {
      depth: 0.36,
      bevelEnabled: false,
      curveSegments: 16,
    })
    const cradleMesh = new T.Mesh(cradleGeo, new T.MeshLambertMaterial({ color: cradleCol }))
    // Shape X maps to station local Z; extrude depth maps along +/- X.
    cradleMesh.rotation.y = PI / 2
    cradleMesh.position.set(s > 0 ? wx + 0.18 : wx - 0.54, 0, 0)
    cradleMesh.castShadow = cradleMesh.receiveShadow = true
    g.root.add(cradleMesh)

    // Smooth pale-gray horizontal aluminum cornice fascia crowning the cobalt wall.
    box(fasciaCol, wx + s * 0.28, 10.48, 0, 0.78, 0.62, 25.6)
    // Sloped white side eaves meeting the central barrel-vault roof.
    box(cradleCol, s * 6.0, 10.72, 0, 4.4, 0.2, 25.4, 0, 0, -s * 0.1)
    for (let j = -7; j <= 7; j++)
      box(fasciaCol, s * 6.0, 10.58, j * 1.72, 4.5, 0.2, 0.12, 0, 0, -s * 0.1)

    // Side cable-deck cheek walls inside the barrel-vault throat.
    box(fasciaCol, s * 3.55, 8.2, 1.0, 0.26, 0.92, 27.2)
  }

  // 3. North (z = -12.5, Junín) & South (z = +12.5, Plaza/Cívica) ground portals + white tubular railings.
  for (const v of signs) {
    const ez = v * 12.52
    box(iron, 0, 1.55, ez, 15.2, 3.05, 0.16)
    for (let k = -7; k <= 7; k++)
      box(k % 2 ? cradleCol : silver, k * 1.05, 1.5, ez + v * 0.1, 0.08, 2.95, 0.08)
    for (let k = 0; k < 12; k++)
      box(roofRib, 0, 0.28 + k * 0.19, ez + v * 0.15, 14.9, 0.028, 0.04)
    // Pale-gray terrace fascia slab & signage band.
    box(fasciaCol, 0, 3.12, ez + v * 0.18, 16.2, 0.68, 0.24)
    // Sleek white horizontal tubular terrace railings (4 horizontal tubes + slender posts).
    for (let k = -7; k <= 7; k += 2)
      box(railWhite, k * 1.08, 3.92, ez + v * 0.1, 0.05, 1.08, 0.05)
    for (let k = 0; k < 4; k++)
      box(railWhite, 0, 3.58 + k * 0.26, ez + v * 0.1, 15.8, 0.048, 0.048)
  }
  panel(
    0,
    3.12,
    12.84,
    15.4,
    0.62,
    0,
    banner('↓   ENTRADA      •      ESTACIÓN SOCAVÓN      •      SALIDA    ×', '#1644b4', '#f4f6fa'),
  )
  panel(
    0,
    3.12,
    -12.84,
    14.8,
    0.62,
    PI,
    banner('TELEFÉRICO TURÍSTICO DE ORURO', '#1644b4', '#f4f6fa'),
  )

  // 4. Ribbed silver-white metallic barrel-vault roof (#DCE0E6) cantilevering over cable exit throat.
  box(0x8e959e, 0, 7.85, 1.0, 7.1, 0.48, 27.4)
  for (let j = -3; j <= 3; j++) {
    const h = 3.45 * Math.sqrt(Math.max(0, 1 - ((j * 0.96) / 3.55) ** 2))
    for (const z of [-12.7, 14.7])
      box(0x283242, j * 0.96, 8.15 + h / 2, z, 0.06, h, 0.1)
  }
  for (let j = 0; j < 20; j++) {
    const a = ((j + 0.5) * PI) / 20
    const col = j % 2 ? roofCol : 0xd0d6de
    box(col, 3.65 * cos(a), 8.2 + 3.45 * sin(a), 1.0, 0.62, 0.18, 27.6, 0, 0, a + PI / 2)
    // Raised metallic standing-seam ribs along the barrel vault.
    box(roofRib, 3.74 * cos(a), 8.2 + 3.54 * sin(a), 1.0, 0.08, 0.12, 27.6, 0, 0, a + PI / 2)
    for (const z of [-12.72, 14.72]) {
      box(fasciaCol, 3.66 * cos(a), 8.2 + 3.48 * sin(a), z, 0.62, 0.18, 0.2, 0, 0, a + PI / 2)
    }
  }
  // Dark shadowed cable bullwheel throat interior facing the SSW cableway (+Z = 14.7, y = 9.0 m).
  box(0x1f2733, 0, 9.25, 14.55, 6.2, 2.35, 0.25)

  // Twin concrete portal piers supporting the cantilevered south barrel-vault throat
  // (keeps the central ENTRADA • ESTACIÓN SOCAVÓN • SALIDA signage completely unobstructed!).
  for (const s of signs) post(plinthCol, s * 2.95, 2.6, 13.75, 0.54, 10.4)
  box(0x626973, 0, 7.62, 13.75, 6.8, 0.24, 1.2)
  block(-3.6, 3.6, 13.1, 14.4)
}

function rail(g, points, y, pillar = brick) {
  for (let j = 1; j < points.length; j++) {
    const [a, b] = points[j - 1],
      [c, d] = points[j]
    const n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 0.483))
    for (const level of [0.09, 0.879]) g.beam(pillar, [a, y + level, b], [c, y + level, d], 0.169)
    for (let k = 0; k < n; k++) {
      const x = a + ((c - a) * k) / n,
        z = b + ((d - b) * k) / n
      if (k % 7 === 0 && n > 3) g.box(pillar, x, y + 0.469, z, 0.243, 0.932, 0.331)
      else {
        g.post(white, x, y + 0.5, z, 0.065, 0.746)
        g.oval(white, x, y + 0.453, z, 0.262, 0.465, 0.262)
      }
    }
  }
}

function obelisk(g, block) {
  const { box, post, beam, oval } = g
  const x = -12.1,
    z = 50.17
  box(0xeae5dc, x, 0.412, z, 6.81, 0.81, 14.39)
  block(x - 3.45, x + 3.43, z - 7.21, z + 7.21)
  const ends = []
  for (const v of signs) {
    post(0xeae5dc, x, 0.409, z + v * 7.19, 3.395, 0.817)
    block(x - 2.825, x + 2.825, z + v * 8.38 - 1.5, z + v * 8.38 + 1.5)
    const arc = []
    for (let k = 0; k <= 12; k++) {
      const a = (k / 12) * PI
      arc.push([x + 3.24 * cos(a) * v, z + v * (7.11 + 3.24 * sin(a))])
    }
    ends.push(...arc)
  }
  rail(g, [...ends.slice(12), ends[0]], 0.806, white)
  rail(g, ends.slice(0, 13), 0.806, white)
  post(0xeeeae3, x, 2.138, z, 2.479, 2.659)
  for (const [dy, c] of [white, 0xe3dfd9, white, 0xe3dfd9, white, 0x898f68].entries())
    post(c, x, 3.087 + 0.156 * dy, z, 2.518, 0.16)
  box(white, x, 2.484, z, 5.471, 3.36, 3.297)
  box(0x433638, x + 2.77, 1.927, z, 0.144, 2.252, 1.058)
  for (let k = -3; k <= 3; k++) box(iron, x + 2.85, 2.052, z + k * 0.134, 0.042, 1.972, 0.035)
  for (const v of signs) {
    box(white, x + 2.77, 1.828, z + 1.235 * v, 0.511, 2.079, 0.561)
    box(white, x + 2.77, 2.928, z + 1.235 * v, 0.627, 0.106, 0.687)
    box(0x778158, x + v * 1.271, 5.796, z, 0.162, 3.749, 0.382)
    box(0x778158, x, 5.796, z + v * 1.271, 0.382, 3.749, 0.162)
    box(bronze, x, 5.751, z + v * 1.394, 0.696, 1.156, 0.071)
    oval(0xcd9e53, x, 5.9, z + v * 1.457, 0.461, 0.438, 0.081)
  }
  box(0x656053, x + 2.874, 3.511, z, 0.063, 0.348, 1.164)
  for (const s of signs) {
    const a = x + 1.29 * s
    box(0x987d54, a, 5.88, z, 0.125, 1.19, 0.82)
    oval(0xbf995f, a + s * 0.062, 5.925, z, 0.257, 0.746, 0.553)
    box(0x776046, a + s * 0.103, 5.495, z, 0.106, 0.128, 0.624)
    for (const v of signs) {
      box(0x72835a, x + s * 1.136, 5.91, z + v * 1.119, 0.339, 3.851, 0.391)
      box(white, x + s * 1.136, 4.175, z + v * 1.119, 0.498, 0.222, 0.466)
    }
  }
  box(white, x, 5.634, z, 2.546, 3.42, 2.546)
  box(white, x, 7.76, z, 1.833, 0.948, 1.833)
  for (let j = 0; j < 4; j++) {
    box(
      0x778158,
      x + cos((PI * j) / 2) * 0.926,
      7.695,
      z + sin((PI * j) / 2) * 0.926,
      0.282,
      1.199,
      0.281,
    )
  }
  post(white, x, 12.269, z, 0.838, 8.171, 0.33)
  beam(iron, [x, 16.33, z], [x, 18.95, z], 0.06)
}

function flood(g, x, z, n = 1, baseY = 0) {
  const { box, beam, oval, post } = g
  post(0xa13c38, x, baseY + 6.13, z, 0.086, 12.26, 0.059)
  for (let j = 0; j < 20; j++) box(iron, x, baseY + 12.07 - j * 0.235, z, 0.058, 0.037, 0.399)
  const w = n > 1 ? 0.479 : 0.94
  box(iron, x, baseY + 12.251, z, 0.076, 0.079, 2 * w + 0.322)
  for (const s of signs) {
    beam(iron, [x, baseY + 11.226, z], [x, baseY + 12.231, z + s * w], 0.041)
    oval(0x51535b, x, baseY + 12.517, z + s * w, 0.476, 0.602, 0.603)
    const a = x > 0 ? -1 : 1
    oval(0xc1b288, x + a * 0.13, baseY + 12.473, z + s * w, 0.339, 0.485, 0.502)
    oval(0xf4e7cb, x + a * 0.218, baseY + 12.437, z + s * w, 0.224, 0.251, 0.248)
  }
}

// Elevated rear upper promenade connecting the grandstand crest seamlessly to Plaza del Folklore
// at the single shared straight seam lx_civ = 38.5 (lz ∈ [9.4, 75.5]), sharing the DAMERO
// finish, identical CIV_YAW UVs in metres (lx, lz) and yOff = +0.032 with atrio.js.
function rearPromenade(g, block) {
  const { box, post, oval, beam } = g,
    rnd = random(233)

  // Subdivided terrain-conforming rear deck spanning [X_TOP..X_REAR_SEAM] × [Z_STAIR_S0..75.5].
  const pos = [],
    uvs = [],
    idx = []
  const nx = 10,
    nz = 28
  const z0 = Z_STAIR_S0,
    z1 = 75.5
  for (let j = 0; j <= nz; j++) {
    const v = j / nz,
      lz = z0 + (z1 - z0) * v
    for (let i = 0; i <= nx; i++) {
      const u = i / nx,
        lx = X_TOP + (X_REAR_SEAM - X_TOP) * u
      const [wx, wz] = toWorld(lx, lz)
      const yLocal = rearDeckWorldY(lx, lz, wx, wz) - altitude(wx, wz) + 0.032
      pos.push(lx, yLocal, lz)
      uvs.push(lx, lz)
      if (i && j) {
        const k = j * (nx + 1) + i
        idx.push(k, k - 1, k - nx - 2, k, k - nx - 2, k - nx - 1)
      }
    }
  }
  const deckGeo = new T.BufferGeometry()
  deckGeo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  deckGeo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
  deckGeo.setIndex(idx)
  deckGeo.computeVertexNormals()
  const deckMesh = new T.Mesh(
    deckGeo,
    M.acabar(
      new T.MeshLambertMaterial({
        side: T.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
      { clase: M.DAMERO, trama: true },
    ),
  )
  deckMesh.receiveShadow = true
  g.root.add(deckMesh)

  // Concrete edge skirts along the south (lz = 9.4) and north (lz = 75.5) rear terrace flanks
  // tucking cleanly down into altitude(x, z) so there are zero floating gaps.
  for (const lz of [z0, z1]) {
    for (let i = 0; i < 8; i++) {
      const lx = X_TOP + 0.5 + i
      const [wx, wz] = toWorld(lx, lz)
      const lift = rearDeckWorldY(lx, lz, wx, wz) - altitude(wx, wz)
      if (lift > 0.05) box(0xbba893, lx, lift * 0.5 - 0.15, lz, 1.04, lift + 0.35, 0.36)
    }
  }

  // Landscaped planters, benches and twin-globe lamps on the elevated promenade (north of El Minero).
  for (const z of [34, 51, 67]) {
    const x = 36.2
    const [wx, wz] = toWorld(x, z)
    const y0 = rearDeckWorldY(x, z, wx, wz) - altitude(wx, wz) + 0.02
    box(0xa54b3d, x, y0 + 0.21, z, 2.4, 0.42, 5.2)
    box(0xd3b99e, x, y0 + 0.43, z, 2.58, 0.09, 5.36)
    box(0x705242, x, y0 + 0.48, z, 2.3, 0.05, 5.0)
    for (let j = 0; j < 18; j++) {
      const xx = x + rnd() * 1.5 - 0.75,
        zz = z + rnd() * 4.2 - 2.1
      oval(j % 2 ? 0x697b38 : 0x527148, xx, y0 + 0.7, zz, 0.88, 0.7, 0.88)
      oval([0xae3237, 0xe2aa28, 0xc73763][j % 3], xx, y0 + 1.0, zz, 0.22, 0.2, 0.25)
    }
    block(x - 1.25, x + 1.25, z - 2.7, z + 2.7)
    post(0x34494b, x, y0 + 2.43, z, 0.071, 4.86)
    for (const s of signs) {
      beam(iron, [x, y0 + 4.11, z], [x + s * 0.63, y0 + 4.62, z], 0.061)
      post(iron, x + s * 0.63, y0 + 4.6, z, 0.14, 0.17)
      oval(0xffedbe, x + s * 0.63, y0 + 4.87, z, 0.478, 0.52, 0.478)
      const xx = x - 1.8
      box(iron, xx, y0 + 0.235, z + s * 0.94, 0.51, 0.47, 0.11)
    }
    for (let j = 0; j < 4; j++) {
      box(0x96532d, x - 2.02 + j * 0.139, y0 + 0.508, z, 0.124, 0.084, 2.45)
      box(0x86502d, x - 1.56, y0 + 0.71 + j * 0.098, z, 0.072, 0.076, 2.45)
    }
    block(x - 2.1, x - 1.5, z - 1.24, z + 1.24)
  }

  // Stepped stone retaining embankment north of the north stairs (lx = 10.6..21.5, lz = 75.5..101.2)
  // bridging Av. Cívica cleanly up to Estación Socavón's lower retaining plinth without touching Junín.
  for (let i = 0; i < 3; i++) {
    const x = 12.2 + i * 3.2
    const zMid = 88.4,
      len = 25.2
    box(i % 2 ? 0xc2b5a4 : 0xb5a694, x, 0.45, zMid, 3.15, 1.2, len)
    box(0xd8cbb9, x - 1.52, 1.08, zMid, 0.24, 0.14, len)
    box(0x6c7c48, x + 0.1, 1.07, zMid, 2.5, 0.08, len - 0.6)
  }
}

// Leveled concrete grandstands (OSM WAY 513200936: lz = 13.4..69.7, 56.3 m long × 11.3 m deep),
// walkable lower promenade (lx = 10.5..19.0), and walkable north & south connecting stairways.
// Drawn into the horizontally leveled stands kit (datum = CIVICA_DATUM_Y).
function terraces(g, seat) {
  const { box, beam } = g
  const zMid = (Z_STAND_S + Z_STAND_N) / 2,
    zLen = Z_STAND_N - Z_STAND_S // 56.3 m

  // 1. Lower front retaining wall & walkable lower promenade deck (lx = 10.5..19.0, y = H_APRON).
  // Skirt extends down to y = -0.4 to embed cleanly into Av. Cívica pavement.
  const frontW = X_SEAT - X_WALL
  box(0xe3dfd7, X_WALL + frontW / 2, (H_APRON - 0.4) / 2, zMid, frontW, H_APRON + 0.4, zLen)
  box(0xd6cdc0, X_WALL + frontW / 2, H_APRON + 0.025, zMid, frontW + 0.08, 0.08, zLen + 0.08)
  box(0x9db77c, X_WALL + 0.28, H_APRON + 0.045, zMid, 0.56, 0.07, zLen + 0.1)
  // Painted/whitewashed concrete front wall facing Av. Cívica.
  g.panel(X_WALL - 0.03, H_APRON * 0.55, zMid, zLen, H_APRON - 0.45, -PI / 2, whitewash(texture, 852, true))
  for (let z = Z_STAND_S + 1; z < Z_STAND_N; z += 2.02) {
    box(0xe0ddd8, X_WALL + 0.02, H_APRON * 0.55, z, 0.05, H_APRON - 0.5, 1.98)
  }
  // Classic green perimeter balustrade along the front of the lower promenade (stops at stair openings!).
  rail(
    g,
    [
      [X_WALL + 0.22, Z_STAND_S + 0.1],
      [X_WALL + 0.22, Z_STAND_N - 0.1],
    ],
    H_APRON + 0.05,
    0x9db77c,
  )

  // 2. Ten concrete seating tiers spanning exact OSM footprint (lx = 19.0..28.8, lz = 13.4..69.7).
  const tones = [
    0x40815c, 0x32754e, 0xd7ab5f, 0xd5b666, 0xa25851, 0xae5b57, 0x457955, 0xa09560, 0xc7ad60, 0xa84947,
  ]
  const enamel = random(1833)
  const seatColor = (j, z) => {
    if (z < 33.0 + Math.min(j, 6) * 0.55) return tones[j]
    if (z < 51.0 - Math.max(0, j - 3) * 0.48) return 0xb25f56
    const gap = Math.abs(z - 59.5)
    return Math.abs(gap - (0.85 + j * 1.15)) < 1.65 || (j >= 6 && Math.abs(gap - 1.6 * (j - 6)) < 1.25)
      ? 0x315c76
      : 0xd3d0c5
  }
  const edges = [Z_STAND_S, 27.5, 41.55, 55.6, Z_STAND_N]
  for (let j = 0; j < 10; j++) {
    const x = 19.45 + j * 0.94,
      y = H_APRON + 0.32 + j * 0.31
    for (let b = 0; b < edges.length - 1; b++) {
      const a = edges[b],
        length = edges[b + 1] - a - 1.38,
        z = a + 0.69 + length / 2
      // Solid concrete riser extending down into the escarpment (no hollow underside).
      box(0x987362, x, (y - 0.4) / 2, z, 0.94, y + 0.4, length)
      box(0xad9781, x - 0.04, y + 0.018, z, 0.98, 0.07, length)
      box(0x392633, x - 0.47, y - 0.07, z, 0.042, 0.055, length)
      // Individual enamelled concrete seats along the tier.
      for (let k = 0.34; k < length; k += 0.63) {
        const zz = a + 0.69 + k
        const shade = new T.Color(seatColor(j, zz)).multiplyScalar(0.82 + 0.28 * enamel()).getHex()
        box(shade, x - 0.14, y + 0.064, zz, 0.62, 0.094, 0.56)
        box(shade, x + 0.12, y + 0.219, zz, 0.1, 0.35, 0.54, -0.017, 0, -0.14)
        box(shade, x + 0.15, y + 0.38, zz, 0.11, 0.074, 0.42, 0, 0, -0.14)
        seat(x - 0.18, y + 0.046, zz, 1, false)
      }
    }
    // Circulation aisle steps between bays.
    for (const a of edges) {
      const z = a === Z_STAND_S ? a + 0.35 : a === Z_STAND_N ? a - 0.35 : a
      for (const v of signs) {
        const h = y + (v === -1 ? -0.14 : 0.02)
        box(0xe2cdb6, x + v * 0.23, (h - 0.4) / 2, z, 0.47, h + 0.4, z === a ? 1.38 : 0.7)
        box(gold, x + v * 0.23 - 0.18, h, z, 0.077, 0.037, z === a ? 1.38 : 0.7)
      }
    }
  }
  for (const z of edges) {
    beam(iron, [19.1, H_APRON + 1.05, z], [28.4, H_TOP + 0.9, z], 0.059)
    for (let j = 0; j <= 5; j++)
      box(iron, 19.1 + 1.86 * j, H_APRON + 0.6 + j * 0.6, z, 0.07, 1.05, 0.07)
  }

  // 3. Upper retaining parapet wall, level rear crest walkway & perimeter balustrade overlooking Cívica.
  box(stone, 29.65, (H_TOP - 0.4) / 2, zMid, 2.2, H_TOP + 0.4, zLen)
  box(0xd5c4b1, 29.65, H_TOP + 0.02, zMid, 2.24, 0.08, zLen)
  box(brick, 28.68, H_TOP + 0.04, zMid, 0.46, 0.1, zLen)
  rail(
    g,
    [
      [28.72, Z_STAND_S + 0.08],
      [28.72, Z_STAND_N - 0.08],
    ],
    H_TOP + 0.06,
    0x9db77c,
  )
  // Low concrete coping along the rear terrace boundary (open to the elevated rear promenade behind).
  for (const z of [13.8, 34.5, 52.0, 69.2]) flood(g, 11.4, z, 2, H_APRON)
  for (const z of [20.5, 41.55, 62.5]) flood(g, 29.0, z, 2, H_TOP)

  // 4. Walkable SOUTH (lz = 9.4..13.3) & NORTH (lz = 69.8..74.6) connecting stairways:
  //    Av. Cívica -> 13 lower steps -> Mid landing (H_APRON) -> 18 upper steps -> Elevated Plaza (H_TOP).
  for (const [z0, z1, outerZ] of [
    [Z_STAIR_S0, Z_STAND_S - 0.05, Z_STAIR_S0],
    [Z_STAND_N + 0.05, Z_STAIR_N1, Z_STAIR_N1],
  ]) {
    const zc = (z0 + z1) / 2,
      zw = z1 - z0
    // Lower flight (13 steps, lx = 10.5..14.5, rising from ~0.70 m above yCiv to H_APRON = 3.00 m).
    const hStart = 0.72
    const nLow = 13,
      treadLow = (X_LAND - X_WALL) / nLow
    for (let i = 0; i < nLow; i++) {
      const h = hStart + ((i + 1) / nLow) * (H_APRON - hStart)
      const x = X_WALL + (i + 0.5) * treadLow
      box(i % 2 ? 0xc8b49d : 0xbea78f, x, (h - 0.4) / 2, zc, treadLow + 0.02, h + 0.4, zw)
      box(0xe2d2be, x - treadLow * 0.42, h + 0.015, zc, 0.06, 0.035, zw)
    }
    // Mid landing (lx = 14.5..19.0, flush with H_APRON and opening onto lower promenade!).
    const midW = X_SEAT - X_LAND
    box(0xcab69f, X_LAND + midW / 2, (H_APRON - 0.4) / 2, zc, midW + 0.04, H_APRON + 0.4, zw)
    box(0xd9c9b5, X_LAND + midW / 2, H_APRON + 0.02, zc, midW + 0.06, 0.06, zw)
    // Upper flight (18 steps, lx = 19.0..28.9, rising from H_APRON = 3.00 m to H_TOP = 6.15 m).
    const nHigh = 18,
      treadHigh = (X_TOP - X_SEAT) / nHigh
    for (let i = 0; i < nHigh; i++) {
      const h = H_APRON + ((i + 1) / nHigh) * (H_TOP - H_APRON)
      const x = X_SEAT + (i + 0.5) * treadHigh
      box(i % 2 ? 0xc8b49d : 0xbea78f, x, (h - 0.4) / 2, zc, treadHigh + 0.02, h + 0.4, zw)
      box(0xe2d2be, x - treadHigh * 0.42, h + 0.015, zc, 0.07, 0.035, zw)
    }
    // Stepped outer retaining cheek wall following the stair profile cleanly (no tall fin wall!).
    for (let i = 0; i < nLow; i++) {
      const h = hStart + ((i + 1) / nLow) * (H_APRON - hStart) + 0.35
      const x = X_WALL + (i + 0.5) * treadLow
      box(0xdcd5cb, x, (h - 0.4) / 2, outerZ, treadLow + 0.03, h + 0.4, 0.24)
    }
    box(0xdcd5cb, (X_LAND + X_SEAT) / 2, (H_APRON + 0.35 - 0.4) / 2, outerZ, X_SEAT - X_LAND + 0.04, H_APRON + 0.75, 0.24)
    for (let i = 0; i < nHigh; i++) {
      const h = H_APRON + ((i + 1) / nHigh) * (H_TOP - H_APRON) + 0.35
      const x = X_SEAT + (i + 0.5) * treadHigh
      box(0xdcd5cb, x, (h - 0.4) / 2, outerZ, treadHigh + 0.03, h + 0.4, 0.24)
    }
    // Dark-iron safety handrails following both stair flights.
    beam(iron, [X_WALL, hStart + 0.95, outerZ], [X_LAND, H_APRON + 0.95, outerZ], 0.065)
    beam(iron, [X_LAND, H_APRON + 0.95, outerZ], [X_SEAT, H_APRON + 0.95, outerZ], 0.065)
    beam(iron, [X_SEAT, H_APRON + 0.95, outerZ], [X_TOP, H_TOP + 0.95, outerZ], 0.065)
    // Inner handrail separating upper flight from the seating tiers.
    const innerZ = z0 < 50 ? Z_STAND_S - 0.04 : Z_STAND_N + 0.04
    beam(iron, [X_SEAT, H_APRON + 0.95, innerZ], [X_TOP, H_TOP + 0.95, innerZ], 0.065)
    for (let k = 0; k <= 5; k++) {
      const f = k / 5
      box(iron, X_SEAT + (X_TOP - X_SEAT) * f, H_APRON + (H_TOP - H_APRON) * f + 0.48, outerZ, 0.06, 0.96, 0.06)
      box(iron, X_SEAT + (X_TOP - X_SEAT) * f, H_APRON + (H_TOP - H_APRON) * f + 0.48, innerZ, 0.06, 0.96, 0.06)
    }
  }

  // 5. White commemorative cross rising above the north section of the upper rear promenade.
  box(white, 30.2, H_TOP + 4.4, 62.72, 0.37, 8.8, 0.37)
  box(white, 30.2, H_TOP + 7.45, 62.72, 0.365, 0.31, 2.56)
}

function temporary(g, block, seat) {
  const { box, beam, panel } = g
  // Lower bleachers, steel braces and wooden treads. Keep the south & north stair openings free!
  for (const side of signs) {
    const starts = side === 1 ? [13.5, 27.0, 40.5, 54.0] : [12, 25.46, 67.4, 80.86]
    for (const [n, a] of starts.entries()) {
      const length = 12.47
      const rows = side === 1 ? 5 : 8,
        front = side === 1 ? 7.265 : 8.021
      const edge = front + rows * 0.529
      block(
        ...(side === 1 ? [front - 0.428, edge] : [-edge, -front + 0.428]),
        a - 0.077,
        a + length + 0.079,
      )
      for (let k = 0; k < rows; k++) {
        const x = (front + 0.249 + k * 0.529) * side,
          y = 0.606 + 0.384 * k
        box(iron, x, y - 0.053, a + length * 0.5, 0.517, 0.066, length)
        box(n % 2 ? 0x6485a1 : 0x658993, x, y, a + length * 0.5, 0.483, 0.064, length)
        for (let z = a + 0.415; z < a + length; z += 0.63)
          seat(x - 0.082 * side, y + 0.039, z, side, k === 0 ? 2 : 1)
      }
      for (let i = 0; i <= 6; i++) {
        const z = a + (i * length) / 6,
          h = rows * 0.384 + 0.188
        box(iron, (edge - 0.084) * side, h * 0.5, z, 0.073, h, 0.081)
        beam(iron, [front * side, 0.34, z], [side * (edge - 0.171), h, z], 0.111)
        beam(iron, [side * (edge - 0.072), 0.06, z], [side * (front + 0.117), 0.362, z], 0.065)
        if (i < 6) {
          beam(iron, [(edge - 0.084) * side, 0.14, z], [(edge - 0.084) * side, h, z + length / 6], 0.059)
          beam(iron, [(edge - 0.084) * side, h, z], [(edge - 0.084) * side, 0.14, z + length / 6], 0.059)
        }
        box(silver, side * (front - 0.431), 0.552, z, 0.056, 1.103, 0.061)
        box(silver, side * (front - 0.431), 0.069, z, 0.419, 0.083, 0.071)
      }
      for (const y of [0.153, 1.081])
        box(silver, side * (front - 0.431), y, a + length * 0.5, 0.053, 0.064, length)
      for (let z = a + 0.15; z < a + length; z += 0.266)
        box(silver, side * (front - 0.431), 0.616, z, 0.022, 0.925, 0.026)
      if (n % 2 === 0) {
        box(wine, side * (front - 0.478), 0.585, a + 6.23, 0.073, 0.656, 6.32)
        panel(
          side * (front - 0.522),
          0.585,
          a + 6.23,
          6.23,
          0.633,
          (-side * PI) / 2,
          banner('ORURO   •   2026'),
        )
      }
      if (side < 0) {
        for (const z of [a + 0.12, a + length - 0.12]) {
          box(iron, -edge, 3.03, z, 0.099, 6.05, 0.092)
          beam(iron, [-edge, 5.89, z], [-front, 5.23, z], 0.112)
          beam(iron, [-edge, 4.29, z], [-front, 5.23, z], 0.082)
        }
        box(
          n % 2 ? 0xbe2b34 : 0xe77a28,
          -(front + edge) / 2,
          5.599,
          a + length / 2,
          4.89,
          0.082,
          length,
          0,
          0,
          -0.154,
        )
        box(n % 2 ? 0xbe2b34 : 0xe77a28, -front + 0.274, 5.03, a + length / 2, 0.059, 0.43, length)
      }
    }
  }
}

// Festival lookout boxes seated cleanly on the leveled lower grandstand promenade (datum = CIVICA_DATUM_Y).
function lookouts(g, seat) {
  const { box, beam, panel } = g
  for (const [x, z] of [
    [12.3, 18.0],
    [12.3, 26.5],
    [12.3, 62.5],
  ]) {
    for (const s of signs)
      for (const v of signs) {
        box(iron, x + s * 1.48, H_APRON + 1.9, z + v * 2.31, 0.113, 3.81, 0.113)
        beam(
          iron,
          [x + s * 1.48, H_APRON + 0.1, z - v * 2.31],
          [x + s * 1.48, H_APRON + 1.95, z + v * 2.31],
          0.066,
        )
      }
    box(iron, x, H_APRON + 2.0, z, 3.14, 0.132, 4.89)
    box(wine, x, H_APRON + 3.85, z, 3.762, 0.16, 5.431)
    for (let j = 0; j < 7; j++) seat(x - 1.15, H_APRON + 2.42, z - 1.91 + j * 0.64, 1, true)
    box(wine, x - 1.52, H_APRON + 2.32, z, 0.147, 0.636, 4.85)
    panel(x - 1.62, H_APRON + 2.3, z, 4.714, 0.586, -PI / 2, banner('AV. CÍVICA'))
  }
}

function crowd(g, seed = 1986) {
  const rand = random(seed)
  const knit = [
    0x19416a, 0x292831, 0x393a4d, 0x903452, 0x12898e, 0x46756b, 0xb83023, 0xc57a43, 0xebe1ce, 0x4275b8,
    0x564569,
  ]
  const pick = (a) => a[Math.floor(rand() * a.length)]
  const clock = { value: 0 }
  g.mat.onBeforeCompile = (shader) => {
    shader.uniforms.clock = clock
    shader.vertexShader =
      'uniform float clock;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      float id=instanceMatrix[3].z;
      transformed.y+=0.04*sin(id*8.5+clock*2.4);
    `,
      )
  }
  function seat(x, y, z, side, close) {
    if (rand() > (close ? 0.83 : 0.64)) return
    const shirt = pick(knit),
      skin = pick([0xae6844, 0xc88c5b, 0xebb88c, 0x975337])
    const hat = rand() < 0.56 ? pick(knit) : 0x292328,
      h = 0.463 + rand() * 0.153
    const top = y + h,
      face = x - 0.093 * side
    g.box(shirt, x, y + h / 2, z, 0.324, h, 0.401, 0, 0, 0.133 * side)
    g.oval(skin, face, top + 0.118, z, 0.261, 0.286, 0.244)
    g.box(hat, face, top + 0.239, z, 0.286, 0.107, 0.279)
    g.box(0x282841, x - 0.258 * side, y - 0.037, z, 0.367, 0.226, 0.354)
    if (rand() < 0.214) g.beam(shirt, [x, top - 0.14, z + 0.133], [face, top + 0.32, z + 0.348], 0.101)
    if (!close) return
    g.box(hat, face - 0.058 * side, top + 0.206, z, 0.347, 0.024, 0.311)
    if (close === 2)
      for (const v of signs) {
        g.box(0x20202a, x - 0.402 * side, y - 0.188, z + v * 0.093, 0.135, 0.335, 0.123)
        g.box(0x272532, x - 0.463 * side, y - 0.343, z + v * 0.093, 0.236, 0.088, 0.129)
        g.beam(
          shirt,
          [x, top - 0.113, z + v * 0.159],
          [face - 0.191 * side, y + 0.155, z + v * 0.226],
          0.116,
        )
        g.box(skin, face - 0.202 * side, y + 0.159, z + v * 0.226, 0.112, 0.094, 0.096)
        g.box(0x241926, face - 0.109 * side, top + 0.131, z + v * 0.049, 0.031, 0.019, 0.027)
        g.box(0x92312a, face - 0.109 * side, top + 0.067, z, 0.032, 0.017, 0.056)
      }
    if (close !== 2 || rand() < 0.3)
      g.box(0x241926, face - 0.119 * side, top + 0.138, z, 0.035, 0.037, 0.173)
  }
  return { seat, clock }
}

function makeBlocker(origin, angle, out, solid = false) {
  return (x0, x1, z0, z1) => {
    const r = Math.max(0.15, Math.min(solid ? 2.1 : 1.57, (x1 - x0) / 2, (z1 - z0) / 2))
    const w = Math.max(0, x1 - x0 - 2 * r),
      d = Math.max(0, z1 - z0 - 2 * r)
    const nx = Math.ceil(w / (1.42 * r)),
      nz = Math.ceil(d / (1.42 * r))
    for (let i = 0; i <= nx; i++)
      for (let j = 0; j <= nz; j++) {
        if (!solid && i && j && i < nx && j < nz) continue
        const x = x0 + r + (w * i) / (nx || 1),
          z = z0 + r + (d * j) / (nz || 1)
        out.push({
          x: origin.x + cos(angle) * x + sin(angle) * z,
          z: origin.z - sin(angle) * x + cos(angle) * z,
          r,
        })
      }
  }
}

export function collectCivicaObstacles(start, yaw, cable, cableYaw) {
  const obstacles = [],
    festivalObstacles = []
  const block = makeBlocker(start, yaw, obstacles, false)
  const solidBlock = makeBlocker(start, yaw, obstacles, true)
  const temp = makeBlocker(start, yaw, festivalObstacles, false)
  const terminalSolid = makeBlocker(cable, cableYaw, obstacles, true)
  const terminalEdge = makeBlocker(cable, cableYaw, obstacles, false)

  // 1. Permanent grandstand seating core (OSM WAY 513200936): SOLID block so walkers cannot phase
  //    inside the concrete stands, while keeping the lower promenade (lx=10.5..19.0), south stairs
  //    (lz=9.4..13.3), north stairs (lz=69.8..74.6), and upper rear promenade (lx>=28.9) 100% OPEN!
  solidBlock(X_SEAT + 0.15, X_TOP - 0.15, Z_STAND_S + 0.1, Z_STAND_N - 0.1)
  // Front retaining wall balustrade along Av. Cívica (blocks stepping off the 2.3 m drop between stairs).
  block(X_WALL - 0.15, X_WALL + 0.25, Z_STAND_S + 0.1, Z_STAND_N - 0.1)
  // Outer cheek walls of the south and north stairways (narrow rails only; stairways stay 100% open!).
  block(X_WALL, X_TOP, Z_STAIR_S0 - 0.22, Z_STAIR_S0 + 0.08)
  block(X_WALL, X_TOP, Z_STAIR_N1 - 0.08, Z_STAIR_N1 + 0.22)
  // North retaining embankment between Av. Cívica and Estación Socavón (clear of Junín lz>=102!).
  solidBlock(10.8, 21.4, 75.8, 101.2)
  // Upper white cross pedestal.
  block(29.9, 30.5, 62.45, 63.01)

  // 2. Adolfo Mier (civicaMier): NO dead-end cliff wall, NO blocking side walls, Calle Linares OPEN!
  //    Only block the SW exposed-brick corner building and the JUGOS stall.
  solidBlock(10.7, 26.8, -12.48, -5.8)
  block(10.056, 11.93, 3.859, 5.151)

  // 3. East limestone walk + Obelisco al Soldado Desconocido (unchanged).
  block(-20.05, -18.52, 6.5, 95.7)
  block(-12.1 - 3.45, -12.1 + 3.43, 50.17 - 7.21, 50.17 + 7.21)
  for (const v of signs)
    block(-12.1 - 2.825, -12.1 + 2.825, 50.17 + v * 8.38 - 1.5, 50.17 + v * 8.38 + 1.5)
  for (const z of [7.24, 26, 35.36, 64.63, 75.571, 91.78]) block(-14.535, -14.25, z - 0.144, z + 0.144)
  block(-13.54, -12.348, 12.42, 14.16)

  // 4. civicaDetalles (Junín newspaper rack, elevated rear promenade trees).
  block(4.474, 5.961, 112.422, 112.799)
  for (const [x, z] of [
    [33.8, 55.2],
    [34.6, 60.2],
    [33.6, 65.4],
  ])
    block(x - 0.71, x + 0.71, z - 0.71, z + 0.71)

  // 5. Elevated rear promenade planters & benches (clear north of Monumento al Minero).
  for (const z of [34, 51, 67]) {
    const x = 36.2
    block(x - 1.25, x + 1.25, z - 2.7, z + 2.7)
    block(x - 2.1, x - 1.5, z - 1.24, z + 1.24)
  }

  // 6. Modern Estación Socavón (25.0 m × 16.0 m solid footprint + twin south portal piers).
  terminalSolid(-8.05, 8.05, -12.55, 12.55)
  for (const s of signs) terminalEdge(s * 2.95 - 0.65, s * 2.95 + 0.65, 13.1, 14.4)

  // 7. Temporary festival bleachers (leaves south & north stairway entries open even during festival!).
  for (const side of signs) {
    const starts = side === 1 ? [13.5, 27.0, 40.5, 54.0] : [12, 25.46, 67.4, 80.86]
    const length = 12.47,
      rows = side === 1 ? 5 : 8,
      front = side === 1 ? 7.265 : 8.021,
      edge = front + rows * 0.529
    for (const a of starts) {
      temp(
        ...(side === 1 ? [front - 0.428, edge] : [-edge, -front + 0.428]),
        a - 0.077,
        a + length + 0.079,
      )
    }
  }
  return { obstacles, festivalObstacles }
}

export function createCivica(scene, project, festival = scene) {
  const start = project([-17.9680793, -67.1181127]),
    end = project([-17.9671616, -67.1178305])
  const cable = project(ESTACION_SOCAVON_COORD),
    summit = project([-17.9745098, -67.1206075])
  const yaw = Math.atan2(end.x - start.x, end.z - start.z)
  const cableYaw = Math.atan2(summit.x - cable.x, summit.z - cable.z)
  const { obstacles, festivalObstacles } = collectCivicaObstacles(start, yaw, cable, cableYaw)

  let built = false,
    avenue = null,
    stands = null,
    mierBldg = null,
    station = null,
    lower = null,
    standLookouts = null,
    tempPeople = null,
    standPeople = null,
    locals = null,
    paint = null,
    clocks = [],
    all = [],
    soltarArboles = null

  function ensureBuilt() {
    if (built) return
    built = true
    avenue = kit(scene)
    stands = kit(scene)
    mierBldg = kit(scene)
    station = kit(scene)
    lower = kit(festival)
    standLookouts = kit(festival)
    tempPeople = kit(festival)
    standPeople = kit(festival)
    locals = kit(scene)
    const noop = () => {}
    for (const [g, origin, angle] of [
      [avenue, start, yaw],
      [stands, start, yaw],
      [mierBldg, start, yaw],
      [lower, start, yaw],
      [standLookouts, start, yaw],
      [tempPeople, start, yaw],
      [standPeople, start, yaw],
      [locals, start, yaw],
      [station, cable, cableYaw],
    ]) {
      g.root.position.set(origin.x, 0, origin.z)
      g.root.rotation.y = angle
    }
    const cTemp = crowd(tempPeople, 1986)
    const cStand = crowd(standPeople, 2026)
    clocks = [cTemp.clock, cStand.clock]

    // Terrain-following avenue elements (mural, east walk, Adolfo Mier road/sidewalks, rear promenade, Junín details).
    const art = pisal()
    avenue.panel(0.221, 0.008, 53.015, 69.4, 16.48, -PI / 2, art, true)
    paint = avenue.root.children.at(-1)
    paint.material.transparent = true
    paint.material.depthWrite = false
    westEnd(avenue, noop, texture)
    east(avenue, noop, texture, obelisk, flood)
    rearPromenade(avenue, noop)
    soltarArboles = civicaDetalles(avenue, noop, texture, (lx, lz) => {
      const [wx, wz] = toWorld(lx, lz)
      return Math.max(0, rearDeckWorldY(lx, lz, wx, wz) - altitude(wx, wz))
    })

    // Horizontally leveled permanent concrete grandstands + walkable stairs (datum = CIVICA_DATUM_Y).
    terraces(stands, cStand.seat)
    standDetalles(stands, texture, H_APRON, H_TOP)
    lookouts(standLookouts, cStand.seat)
    resting(locals, H_APRON)

    // Horizontally leveled exposed-brick SW corner building on Adolfo Mier.
    const [mbx, mbz] = toWorld(18.75, -9.143)
    const mierBldgDatum = altitude(mbx, mbz)
    mierCornerBuilding(mierBldg, noop, texture, mierBldgDatum, (lx, lz) => altitude(...toWorld(lx, lz)))

    // Horizontally leveled modern Estación Socavón del Teleférico (datum = ESTACION_SOCAVON_DATUM_Y).
    terminal(station, noop)

    // Terrain-following temporary Carnaval bleachers on Av. Cívica roadway.
    temporary(lower, noop, cTemp.seat)

    all = [avenue, stands, mierBldg, station, lower, standLookouts, tempPeople, standPeople, locals]
    avenue.finish()
    lower.finish()
    tempPeople.finish()
    for (const g of [stands, mierBldg, station, standLookouts, standPeople, locals])
      g.finish({ noCull: true })

    // Apply shader-level horizontal leveling via grade.js levelObject().
    levelObject(stands.root, CIVICA_DATUM_Y)
    levelObject(standLookouts.root, CIVICA_DATUM_Y)
    levelObject(standPeople.root, CIVICA_DATUM_Y)
    levelObject(locals.root, CIVICA_DATUM_Y)
    levelObject(mierBldg.root, mierBldgDatum)
    levelObject(station.root, ESTACION_SOCAVON_DATUM_Y)

    for (const mesh of [...tempPeople.root.children, ...standPeople.root.children])
      mesh.castShadow = false
  }

  return {
    obstacles,
    festivalObstacles,
    update(time, x, z) {
      const d = Math.hypot((start.x + end.x) / 2 - x, (start.z + end.z) / 2 - z)
      if (d < 360) ensureBuilt()
      if (!built) return
      const mainVis = d < 329
      station.root.visible = avenue.root.visible = stands.root.visible = mierBldg.root.visible = mainVis
      lower.root.visible = standLookouts.root.visible = d < 236
      tempPeople.root.visible = standPeople.root.visible = d < 159
      locals.root.visible = d < 148 && !festival.visible
      // Fuera de Carnaval, gastado como en las panorámicas de agosto de 2015.
      paint.material.opacity = festival.visible ? 1 : 0.32
      for (const clk of clocks) clk.value = time
    },
    dispose() {
      soltarArboles?.()
      for (const g of all) g.dispose()
    },
  }
}

// Walkable floor elevation offset (local Y above altitude(x, z)) for Avenida Cívica:
// - East limestone walk & steps
// - Continuous Adolfo Mier sidewalk curbs (zero elevation double-counting!)
// - Walkable south & north grandstand stairways (Av. Cívica <-> lower promenade <-> Plaza del Folklore)
// - Elevated rear upper promenade smoothly merging into Plaza del Folklore
export function civicaFloor(x, z) {
  if (x < -1385 && z < 947) return juninFloor(x, z)
  const dx = x - CIV_START.x,
    dz = z - CIV_START.z
  if (dx < -68 || dx > 56 || dz > 18 || dz < -102) return 0
  const a = dx * CA - dz * SA
  const b = dx * SA + dz * CA

  // Continuous Adolfo Mier corridor (curb offset only; grade.js provides the real +10.5 m climb).
  if (a >= 10.2 && a <= 58.2 && b >= -5.6 && b <= 6.8) return mierGrade(a, b)

  // Walkable escarpment: south stairs, north stairs, lower promenade, and elevated rear promenade.
  if (a >= X_WALL - 0.15 && a <= 44.5 && b >= Z_STAIR_S0 - 0.1 && b <= 75.6) {
    const onStairBand =
      (b >= Z_STAIR_S0 - 0.1 && b <= Z_STAND_S + 0.05) ||
      (b >= Z_STAND_N - 0.05 && b <= Z_STAIR_N1 + 0.1)
    // Lower flight (13 steps rising from Av. Cívica up to H_APRON).
    if (onStairBand && a < X_LAND) {
      const [wx0, wz0] = toWorld(X_WALL, b)
      const y0 = altitude(wx0, wz0)
      const step = Math.min(13, Math.max(0, Math.floor(((a - X_WALL) / (X_LAND - X_WALL)) * 13) + 1))
      const yTarget = y0 + (step / 13) * (CIVICA_DATUM_Y + H_APRON - y0)
      return Math.max(0, yTarget - altitude(x, z))
    }
    // Walkable lower promenade & mid stair landings (level at CIVICA_DATUM_Y + H_APRON).
    if (a < X_SEAT) return Math.max(0, floorAtDatum(CIVICA_DATUM_Y, H_APRON, x, z))
    // Upper flight (18 steps rising from H_APRON up to H_TOP).
    if (onStairBand && a < X_TOP) {
      const step = Math.min(18, Math.max(0, Math.floor(((a - X_SEAT) / (X_TOP - X_SEAT)) * 18) + 1))
      const yTarget = CIVICA_DATUM_Y + H_APRON + (step / 18) * (H_TOP - H_APRON)
      return Math.max(0, yTarget - altitude(x, z))
    }
    // Elevated rear upper promenade (smoothly merges to 0 onto Plaza del Folklore at shared lx = 38.5 seam).
    if (a >= X_TOP && a <= X_REAR_SEAM + 0.1)
      return Math.max(0, rearDeckWorldY(a, b, x, z) - altitude(x, z))
    return 0
  }

  // East raised limestone sidewalk & approach steps along Av. Cívica.
  if (a < -19.88 || a > -11.77 || b < 4.93 || b > 97.59) return 0
  if (a > -13.57) {
    if (Math.abs(b - 74.598) < 0.909 && a < -12.51)
      return Math.min(0.938, 0.184 * (1 + Math.floor((-12.51 - a) / 0.225)))
    if (Math.abs(b - 39.55) < 0.769 && a < -12.57)
      return Math.min(0.683, 0.136 * (1 + Math.floor((-12.57 - a) / 0.221)))
    return 0
  }
  if (b < 6.5) return Math.min(0.8, (1 + Math.floor((b - 4.93) / 0.31)) * 0.16)
  if (b > 96) return Math.min(0.704, (1 + Math.floor((97.59 - b) / 0.31)) * 0.1408)
  return 0.032 + (b < 39.55 ? 0.799 : b < 53.36 ? 0.625 : b < 74.45 ? 0.979 : 0.733)
}
