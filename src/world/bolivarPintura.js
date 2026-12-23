// Calle Bolívar, between Pagador and La Plata. Basements and
// shopwindows face the street at a common human scale. Each shop keeps its
// own height, fascia and interior; signed coordinates identify the frontage.
import { createSanFranciscoArt } from './sanFranciscoArt'
import { velasco } from './bolivarVelasco'
import * as T from 'three'
import { isCoarse, isPhone, lazyCanvasTexture } from './gpuMemory'
import city from './startBlocks'
import { originalRing } from './lineaMunicipal'
import { nearest, sample, random } from './path'
import { splitFrontage } from './frontage'
import { windowGlass } from './glass'
import { bolivarSigns, signFrames } from './bolivarRotulos'
import { pintarGeneros, LADO, ALTO } from './bolivarGeneros'
import { CHAPA, HIERRO, TELA, de } from './materia'
import { feriaEn } from './feriaTrazo'
import { montarTiendas, montarSueltas, anchoVano, vaciarReparto, PISO, DINTEL } from './bolivarTiendas'
import { enSoria, montarSoria } from './bolivarSoria'

const white = 0xeee9db,
  iron = HIERRO | 0x393334,
  black = 0x282326,
  ash = 0x91887b,
  red = 0xbc2934,
  navy = 0x24396d,
  blue = 0x1c68a2,
  sky = 0x387da4,
  leaf = 0x8faa43,
  cream = 0xe9d8bd,
  teal = 0x2b7669,
  stone = 0xa19b8d,
  wood = 0x714034,
  umber = 0x6f533c,
  brass = 0xb58546
// Left-to-right as seen from the carriageway. First field is the share of
// the full parcel. The short codes describe the merchandise or type of gate.
const plots = [
  [1710, 0xede4cf, [0.32, '', 'wood', 0xac5d39], [0.68, '', 'desk', white]],
  [1717, 0xd45264, [0.36, '', 'gate', 0xbc3c4d], [0.64, 'HUARI', 'snacks', red]],
  [
    1725,
    0xeee9e2,
    [0.28, 'SAMSUNG', 'phone', navy],
    [0.26, '', 'bags', 0x79a7bb],
    [0.46, ' ', 'phone', 0x343664],
  ],
  [
    1738,
    0xeae8df,
    [0.45, 'Tip Top', 'diner', 0xe4bea8],
    [0.21, '', 'tops', 0x367a87],
    [0.34, 'FUJI COLOR', 'photo', 0x2e8550],
  ],
  [
    1752,
    0xd9d5cb,
    [0.29, '', 'shut', 0x776159],
    [0.38, ' ', 'lobby', white],
    [0.33, 'Zona Casual', 'tops', 0x932546],
  ],
  [
    1763,
    0x969d95,
    [0.25, '', 'wood', 0x66605c],
    [0.28, '', 'half', 0x958479],
    [0.22, '', 'bags', sky],
    [0.25, '', 'half', 0xa39589],
  ],
  [
    1772,
    white,
    [0.39, 'Punto tigo', 'phone', blue],
    [0.3, 'mayorista', 'phone', 0xe3e2d7],
    [0.31, 'ROMAN JEANS', 'tops', navy],
  ],
  [1780, 0xe4dfd2, [0.59, 'Silvia', 'tops', red], [0.41, '', 'shut', 0x9f8678]],
  [
    1787,
    0xc7948b,
    [0.25, 'VIVA', 'phone', leaf],
    [0.49, 'REGAL', 'lobby', 0x774836],
    [0.26, '', 'window', 0x785043],
  ],
  [
    1796,
    0xd5d0bf,
    [0.24, '', 'metal', 0x767875],
    [0.4, '', 'racks', 0xb1ab9d],
    [0.36, '', 'tops', 0x504845],
  ],
  [
    1808,
    0xe7e3d8,
    [0.35, '', 'racks', ash],
    [0.26, '', 'half', 0x625a52],
    [0.39, 'ROCK MANIA', 'tops', 0x252528],
  ],
  [
    1814,
    0xe0dfd3,
    [0.25, '', 'metal', 0x69766b],
    [0.18, '', 'arch', 0x70685d],
    [0.28, '', 'shut', ash],
    [0.29, 'VIVA', 'phone', leaf],
  ],
  [
    1824,
    0xd9d3b9,
    [0.26, '', 'wood', 0x59463b],
    [0.42, '', 'shut', 0x968763],
    [0.32, '', 'phone', navy],
  ],
  [
    1829,
    0xe3decc,
    [0.29, 'Punto tigo', 'phone', navy],
    [0.36, 'entel', 'phone', white],
    [0.35, '', 'shut', 0x95564e],
  ],
  [
    1842,
    0xe0dcce,
    [0.18, '', 'shut', 0x928d7f],
    [0.19, '', 'desk', 0x787366],
    [0.63, 'Punto tigo    ACHO CEL', 'phone', blue],
  ],
  [
    1856,
    0xd6c6ae,
    [0.31, '', 'redDoor', red],
    [0.35, 'entel', 'phone', white],
    [0.34, 'Polar', 'wood', 0x9b907e],
  ],
  [1867, 0xd3c5af, [0.79, 'Los Andes ProCredit', 'banco', white], [0.21, '', 'gate', 0xb6b5af]],
  [
    1873,
    0x925a4b,
    [0.32, '', 'shut', 0x8b8276],
    [0.38, 'GALERÍA IRMA', 'lobby', 0x764340],
    [0.3, 'HILDA    tigo', 'phone', navy],
  ],
  [-1714, 0xbb9d7e, [0.62, 'SAN JORGE', 'pharmacy', white], [0.38, '', 'wood', wood]],
  [-1719, 0xb49b7a, [0.78, 'VIVA', 'phone', leaf], [0.22, '', 'wood', wood]],
  [-1727, 0xb89878, [0.61, 'XCLUSIVO', 'tops', 0x333338], [0.39, '', 'shoes', 0x396c73]],
  [
    -1738,
    0xceae97,
    [0.42, '', 'tops', 0x548674],
    [0.41, ' ', 'shoes', 0x38517c],
    [0.17, '', 'wood', 0x916b53],
  ],
  [
    -1752,
    0xccaa8d,
    [0.173, '', 'lobby', 0x742e29],
    [0.181, '', 'window', 0xbdafa1],
    [0.108, '', 'wood', 0x6d332b],
    [0.353, ' ', 'mannequins', 0x5899a6],
    [0.185, '', 'wood', 0xa67552],
  ],
  [
    -1768,
    0xb9957a,
    [0.37, '', 'lobby', 0x866d55],
    [0.39, 'NUEVA CEL    tigo', 'half', 0x35467f],
    [0.24, 'GREYMAR CELL', 'phone', 0x374783],
  ],
  [
    -1779,
    0xc3aa95,
    [0.28, ' ', 'tops', 0x764546],
    [0.49, '', 'hogar', 0xb7a18d],
    [0.23, '', 'wood', wood],
  ],
  [-1787, 0xc2b8a9, [0.62, 'PUNTO IDEAL', 'desk', 0xe4dbce], [0.38, '', 'phone', 0xb0ae9f]],
  [-1794, 0xe2c8a2, [1, ' ', 'window', 0x58a6a0]],
  [-1800, 0xe0c5a6, [0.62, '', 'mannequins', 0xcebaa8], [0.38, '', 'shut', 0xad9d83]],
  [-1808, 0xebe1cd, [1, ' ', 'shoes', 0xece6da]],
  [
    -1812,
    0xe7dcc4,
    [0.25, '', 'metal', 0x8b735e],
    [0.37, '', 'shoes', 0xeae3d8],
    [0.38, 'Bata', 'window', 0xe9e3d7],
  ],
  [
    -1823,
    0xe2a54a,
    [0.28, '', 'window', 0xcf8836],
    [0.34, '', 'shut', 0xc68a3f],
    [0.38, '', 'wood', wood],
  ],
  [
    -1829,
    0xe2a24b,
    [0.388, '', 'kidshoes', 0xdea657],
    [0.301, '', 'phone', 0xd99c4f],
    [0.311, '', 'mannequins', 0xe6d8a3],
  ],
  [
    -1843,
    0xd1aa73,
    [0.28, '', 'wood', wood],
    [0.27, ' ', 'wood', 0xe2d5c0],
    [0.25, '', 'tops', 0xc4a172],
    [0.2, '', 'tops', 0x8f3d31],
  ],
  [-1879, 0xcab99e, [0.29, '', 'wood', 0xae876d], [0.71, 'SONY', 'photo', black]],
  [-1887, 0xd0c6a9, [0.42, 'VIVA', 'half', 0xaab343], [0.58, 'SAN MIGUEL', 'pharmacy', white]],

  [
    1896,
    0xe0dfd9,
    [0.31, '', 'half', ash],
    [0.34, '', 'half', ash],
    [0.35, 'ATHLETIC', 'shoes', 0xee792a],
  ],
  [
    1901,
    0xe0dfd9,
    [0.22, 'ATHLETIC', 'shoes', 0xee792a],
    [0.28, '', 'half', ash],
    [0.24, '', 'wood', wood],
    [0.26, 'ÓPTICA', 'optic', red],
  ],
  [
    -1896,
    0xe1ddd0,
    [0.33, 'tigo', 'phone', navy],
    [0.46, 'Óptica Nueva Visión', 'optic', 0xe7ad98],
    [0.21, '', 'window', white],
  ],
  [-1899, 0xe1ddd0, [0.4, '', 'wood', wood], [0.29, '', 'shut', ash], [0.31, 'tigo', 'phone', navy]],
  [
    1917,
    cream,
    [0.27, '', 'shut', ash],
    [0.27, '', 'window', white],
    [0.23, 'VIVA', 'phone', leaf],
    [0.23, '', 'lobby', ash],
  ],
  [
    1922,
    cream,
    [0.19, '', 'window', ash],
    [0.32, 'VIVA', 'phone', leaf],
    [0.25, 'Punto tigo', 'phone', navy],
    [0.24, 'FOTOCOPIAS', 'desk', blue],
  ],
  [
    -1915,
    0xd2b482,
    [0.27, '', 'window', white],
    [0.24, '', 'photo', white],
    [0.24, '', 'window', white],
    [0.25, '', 'gate', ash],
  ],
  [
    -1922,
    0xd2b482,
    [0.29, '', 'shut', ash],
    [0.24, '', 'tops', ash],
    [0.29, 'VIVA', 'phone', leaf],
    [0.18, '', 'window', ash],
  ],
  [
    1934,
    0xdbd9cf,
    [0.23, '', 'shut', ash],
    [0.22, 'EDIFICIO PINTO', 'lobby', 0x554138],
    [0.29, 'Punto tigo', 'phone', navy],
    [0.26, '', 'racks', ash],
  ],
  [
    -1936,
    0xb5a88e,
    [0.2, '', 'half', ash],
    [0.3, 'Punto tigo   LA CATALANA', 'phone', navy],
    [0.23, 'VIVA', 'shut', leaf],
    [0.27, '', 'tops', ash],
  ],
  [
    1947,
    0xaca189,
    [0.18, '', 'shut', ash],
    [0.44, 'ATHLETIC', 'shoes', 0xe67e39],
    [0.38, '', 'racks', ash],
  ],
  [
    1959,
    0xc1b7a1,
    [0.22, '', 'window', ash],
    [0.31, '', 'lobby', ash],
    [0.21, '', 'tops', ash],
    [0.26, '', 'racks', ash],
  ],
  [
    1970,
    0xccbba6,
    [0.22, '', 'gate', 0xb9bab4],
    [0.53, 'Manaco', 'shoes', white],
    [0.25, 'Punto tigo', 'phone', blue],
  ],
  // Portal rosado: los vanos caen bajo los arcos, que van de quinto en quinto.
  [
    1985,
    0xc68a79,
    [0.2, '', 'racks', ash, 1.74],
    [0.2, '', 'mannequins', ash, 1.74],
    [0.28, 'FARMACIA', 'pharmacy', red],
    [0.12, '', 'optic', ash],
    [0.2, '', 'redDoor', wood, 1.74],
  ],
  [
    1999,
    0xe5dfce,
    [0.32, 'Banco Ecofuturo', 'banco', 0xe5dfce],
    [0.33, '', 'wood', ash],
    [0.35, '', 'banco', wood],
  ],
  [
    2004,
    0xe5dfce,
    [0.25, 'Banco Ecofuturo', 'wood', 0xe5dfce],
    [0.26, '', 'banco', ash],
    [0.2, '', 'gate', 0xb9bab4],
    [0.29, '', 'banco', ash],
  ],
  [
    -1999,
    0xd6a050,
    [0.32, '', 'wood', wood],
    [0.41, 'MODA CELULAR', 'phone', teal],
    [0.27, '', 'window', white],
  ],
  // Ala del colegio San Francisco: la librería, Runner, Codecell y Punto Tigo.
  [-1963, 0xe2dfd6, [0.17, '', 'wood', 0xe2dfd6], [0.16, '', 'desk', 0xe2dfd6], [0.25, '', 'paper', 0xe2dfd6], [0.25, '', 'paper', 0xe2dfd6], [0.17, '', 'desk', 0xe2dfd6]],
  [-1950, 0xe2dfd6, [0.19, '', 'sport', 0xe2dfd6], [0.17, '', 'kidshoes', 0xe2dfd6], [0.2, '', 'mannequins', 0xe2dfd6], [0.16, '', 'shut', 0x6e4a3c], [0.13, '', 'phone', 0xe2dfd6], [0.15, '', 'phone', 0xe2dfd6]],
  // De la 6 de Agosto a media cuadra (feriaTrazo.js).
  [-5001, 0xb29d80, [0.33, '', 'kids', 0x3573a8], [0.3, '', 'shut', 0x2f5f96], [0.37, '', 'racks', 0x3f7fae]],
  [-5002, 0xc3ae8c, [0.32, '', 'racks', 0x9aa09c], [0.36, '', 'telas', 0x9aa09c], [0.32, '', 'kids', 0x3d6796]],
  [-5003, 0x6d3a31, [0.42, 'VIVA', 'phone', leaf], [0.58, '', 'hogar', 0x5d3029]],
  [-5004, 0xcdbfae, [0.46, 'GALERÍA ORURO', 'arch', 0x5f7fae], [0.54, 'POLLOS', 'diner', 0xb5342b]],
  [-5005, 0xcdbfae, [0.4, 'FARMACIA', 'pharmacy', 0xe6e2d6], [0.2, '', 'lobby', 0x8a8175], [0.4, '', 'shut', 0xc4232f]],
  [5001, 0xa9aca6, [0.42, 'AMPLIFICACIÓN', 'audio', 0x33725a], [0.3, 'VIVA', 'shut', 0x8fbe2f], [0.28, '', 'shut', 0x2f62a5]],
  [5002, 0x8f7a66, [0.36, '', 'optic', 0x9c8a72], [0.3, '', 'half', 0x7d5a40], [0.34, '', 'phone', 0xa4bf3f]],
  [5003, 0x8c9a94, [0.34, '', 'optic', 0x7f958c], [0.36, '', 'bags', 0x7d6a52], [0.3, '', 'paper', 0x9aa09c]],
  [5004, 0x9aa09c, [0.33, '', 'racks', 0x6d7f86], [0.4, 'KRISTELL', 'phone', navy], [0.27, '', 'shut', 0x2f62a5]],
  [5005, 0x9aa09c, [0.34, '', 'tops', 0x5f8f8a], [0.28, 'REPOSTERÍA', 'snacks', 0xd5c7a2], [0.38, '', 'window', 0x7f958c]],
  [-2003, 0xd6a050, [0.4, '', 'window', ash], [0.3, '', 'gate', wood], [0.3, '', 'wood', wood]],
]
const wallKey = (w) => w.side * Math.round(w.m)
const lookup = new Map(plots.map((lot, i) => [lot[0], i]))
function locate(w) {
  if (w.m <= 1695 || w.m >= 2010 || w.dist > 12.01) return
  return lookup.get(wallKey(w))
}
const garments = [
  0xc73d35, 0x8fa0b3, 0xaeb88d, 0xc59740, 0x704561, 0x243950, 0xaf7055, 0xe3d3b9, 0x3b736c, 0x33678f,
]
const tinta = new T.Color()
export function createBolivarPaint(scene) {
  let built = false,
    disposeSigns = null,
    disposeSanFrancisco = null,
    mesh = null,
    geometry = null,
    texture = null,
    material = null

  function ensureBuilt() {
    if (built) return
    built = true
    vaciarReparto()
    const coarse = isCoarse()
    const size = isPhone() ? 812 : coarse ? 1248 : 2304
    const signs = bolivarSigns(scene, coarse)
    const sfArt = createSanFranciscoArt(scene, coarse)
    const positions = [],
      uv = [],
      tonos = [],
      indices = []
    for (const [kind, ...rings] of city.blocks) {
      if (!kind) continue
      for (const ring of rings) {
        const source = originalRing(ring)
        ring.forEach(([x, z], i) => {
          const next = (i + 1) % ring.length
          const [u2, v2] = ring[next],
            len = Math.hypot(u2 - x, v2 - z)
          if (
            len < 3 ||
            Math.min(x, u2) > -318 ||
            Math.max(x, u2) < -937 ||
            Math.max(z, v2) < 1230 ||
            Math.min(z, v2) > 1466
          )
            return
          const u = (u2 - x) / len,
            v = (v2 - z) / len
          let edges = splitFrontage(x, z, u, v, len)
          let origMid = null
          if (source !== ring && source[i] !== source[next]) {
            const [X0, Z0] = source[i],
              [A0, B0] = source[next]
            const D0 = Math.hypot(A0 - X0, B0 - Z0)
            if (D0 > 0.05) {
              const U0 = (A0 - X0) / D0,
                V0 = (B0 - Z0) / D0
              const old = splitFrontage(X0, Z0, U0, V0, D0)
              const offset = u * (X0 - x) + v * (Z0 - z)
              edges = old.map((q, k) => (k === 0 ? 0 : k === old.length - 1 ? len : q + offset))
              origMid = (j) => {
                const t = (old[j - 1] + old[j]) * 0.5
                return [X0 + t * U0, Z0 + t * V0]
              }
            }
          }
          for (let j = 1; j < edges.length; j++) {
            const mid = (edges[j - 1] + edges[j]) * 0.5,
              width = edges[j] - edges[j - 1],
              a = x + mid * u,
              b = z + mid * v
            const [refX, refZ] = origMid ? origMid(j) : [a, b]
            const { meter: m, dist } = nearest(refX, refZ)
            const feria = m > 1480 && m < 1495 && feriaEn(refX, refZ, u)
            if (!feria && (m < 1695 || m > 2080 || dist > 12.01)) continue
            const s = sample(m)
            const side = (refX - s.x) * Math.cos(s.yaw) - (refZ - s.z) * Math.sin(s.yaw) >= 0 ? 1 : -1
            const key = feria ? feria.clave : wallKey({ m, side })
            if (m > 2010 && !enSoria(key)) continue
            const id = feria ? lookup.get(key) : locate({ m, side, dist })
            signs.attach(key, a, b, u, v, width)
            sfArt.attach(key, a, b, u, v, width)
            const pon = (esquinas, [u0, v0, u1, v1], color) => {
              const k = positions.length / 3
              tinta.set(color)
              for (const [t, y, d] of esquinas) {
                positions.push(a + u * t + v * d, y, b + v * t - u * d)
                tonos.push(tinta.r, tinta.g, tinta.b)
              }
              for (const q of [u0, v0, u1, v0, u1, v1, u0, v1]) uv.push(Math.round((uv.length % 2 ? 1 - q : q) * 65535))
              indices.push(k, k + 1, k + 2, k, k + 2, k + 3)
            }
            montarSueltas(key, width, pon)
            montarSoria(key, width, pon)
            if (id === undefined) continue
            if (feria?.calamina) montarTiendas(...tiendaBaja(plots[id], width, pon))
            else montarTiendas(plots[id], width, pon)
          }
        })
      }
    }
    geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    geometry.setAttribute('uv', new T.Uint16BufferAttribute(uv, 2, true))
    geometry.setAttribute('color', new T.Float32BufferAttribute(tonos, 3))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    texture = lazyCanvasTexture(
      () => {
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = Math.round((size * ALTO) / LADO)
        pintarGeneros(canvas.getContext('2d'), size)
        return canvas
      },
      (tex) => {
        tex.colorSpace = T.SRGBColorSpace
        tex.anisotropy = 4
      },
    )
    material = new T.MeshLambertMaterial({ map: texture, vertexColors: true, side: T.DoubleSide })
    windowGlass(scene, material)
    mesh = new T.Mesh(geometry, material)
    mesh.receiveShadow = true
    mesh.name = 'Vitrinas de la calle Bolívar'
    scene.add(mesh)
    disposeSigns = signs.finish()
    disposeSanFrancisco = sfArt.finish()
  }

  return {
    update(x, z) {
      const dx = Math.max(0, -937 - x, x + 543)
      const dz = Math.max(0, 1230 - z, z - 1450)
      if (Math.hypot(dx, dz) < 360) ensureBuilt()
    },
    dispose() {
      if (!built) return
      disposeSigns()
      disposeSanFrancisco()
      scene.remove(mesh)
      geometry.dispose()
      texture.dispose()
      material.dispose()
    },
  }
}

// En los puestos de calamina la misma tienda pintada llega a 2,26 m, sin dintel
// de revoque ni pilares: encima va ya la chapa (feriaCalamina.js).
function tiendaBaja([m, muro, ...locales], W, pon) {
  const bajo = (y) => PISO + (y - PISO) * 0.9
  return [
    [m, muro, ...locales.map(([f, titulo, clase, tono]) => [f, titulo, clase, tono, W * f - 0.16])],
    W,
    (esquinas, uv, color) => {
      if (esquinas.every(([, y]) => y > DINTEL - 0.001)) return
      pon(esquinas.map(([t, y, d]) => [t, Math.min(bajo(y), 2.26), d]), uv, color)
    },
  ]
}

export function bolivarStudy(w, p, box, q, stencil, shopSign) {
  const id = locate(w)
  if (id === undefined || !p.elevation) return false
  box(0, 3.435, 0.089, w.width, 0.102, 0.356, p.trim)
  return true
}
// Bundles run parallel to the cornice, with separate drops into the old
// housings. Curves share endpoints at the boundary of each property.
export function calleBolivar(w, p, box, q, stencil, shopSign) {
  if (w.m <= 1695 || w.m >= 2010 || w.dist > 12) return
  const gray = 0x897d72,
    W = w.width,
    S = W / 2,
    m = wallKey(w),
    H = p.h,
    X = (t) => W * (0.5 - t),
    rand = random(w.seed + 97131)
  const c = p.color,
    trim = p.trim || white
  function surface(x, y, d, b, h, color) {
    q([x - b / 2, y, d], [x + b / 2, y, d], [x + b / 2, y + h, d], [x - b / 2, y + h, d], color)
  }
  function lead(from, to, r = 0.02, tint = 0x313034) {
    const dy = Math.abs(from[1] - to[1]),
      dx = Math.abs(from[0] - to[0])
    const u = dx > dy ? 0 : r,
      v = dx > dy ? r : 0
    q(from, to, [to[0] + u, to[1] + v, to[2]], [from[0] + u, from[1] + v, from[2]], tint)
    if (dx < 0.2) q(from, to, [to[0], to[1] + r, to[2] + r], [from[0], from[1] + r, from[2] + r], tint)
  }
  function banner(a, y, b, color, d = 1.05) {
    color = de(TELA, color)
    box(a, y, d, 0.047, 1.96, 0.04, iron)
    for (let k = 0; k < 3; k++) {
      const pos = (t, u) => [
        a + b * t,
        y - 0.17 * Math.sin(t * 6) - 0.25 * (k + u),
        d + Math.sin(t * 7) * 0.159,
      ]
      for (let j = 0; j < 6; j++)
        q(pos(j / 6, 0), pos((j + 1) / 6, 0), pos((j + 1) / 6, 1), pos(j / 6, 1), color[k])
    }
  }
  function awning(x, y, b, depth, color) {
    color = TELA | color
    for (let j = 0; j < 15; j++) {
      const a = x + (b * (j - 7)) / 15
      box(a, y, 0.16 + depth * 0.5, b / 14.86, 0.041, depth, color, 0.179)
      box(a, y - depth * 0.09 - 0.084, 0.136 + depth, b / 14.83, 0.17, 0.033, j % 3 ? color : TELA | 0x466781)
    }
    for (let s of [-1, 1])
      box(x + s * b * 0.45, y - 0.235, 0.162 + depth * 0.46, 0.028, 0.034, depth * 0.96, iron, -0.393)
  }
  function sign(a, y, width, h, title, tint, ink, z = 0.471) {
    box(a, y, z * 0.51, width, h, z, CHAPA | tint)
    stencil(q, title, Math.min(width * 0.886, title.length * h * 0.42), h * 0.479, (u, v) => [a - u, y + v, z * 1.012], ink)
  }
  function tallSign(a, b, word, paper, ink) {
    const height = word.length * 0.341 + 0.287
    box(a, b + height * 0.5, 0.877, 0.159, height, 0.702, CHAPA | paper)
    for (let y of [b, b + height]) box(a, y, 0.606, 0.166, 0.06, 1.248, HIERRO | 0x60524a)
    for (let side of [-1, 1])
      for (let i = 0; i < word.length; i++)
        stencil(
          q,
          word[i],
          0.352,
          0.272,
          (u, v) => [a + side * 0.085, b + height - 0.291 - i * 0.339 + v, 0.877 + side * u],
          ink,
        )
  }
  if (w.m > 1895) velasco(w, p, box, q, stencil, shopSign, { banner, tallSign, sign, awning, lead })
  const row = lookup.get(m)
  signFrames(m, W, box)
  if (row !== undefined) {
    const [, wall, ...shops] = plots[row]
    let end = 0
    for (const [f, name, k, , luz] of shops) {
      const a = X(end + f * 0.5),
        b = luz ?? anchoVano(W * f, k),
        gate = k === 'gate' || k === 'wood' || k === 'redDoor' || k === 'shut'
      end += f
      for (let s of [-1, 1]) box(a + s * (b * 0.5 + 0.032), 1.297, 0.11, 0.07, 2.4, 0.131, gate ? umber : stone)
      if (name) box(a, 2.558, 0.198, W * f - 0.044, 0.068, 0.244, 0x786961)
      if (!gate) box(a, 0.126, 0.161, b, 0.052, 0.344, 0x867c72)
    }
  }
  if (m === -1714) tallSign(X(0.82), 3.384, 'FARMACIA', white, navy)
  // Shrink-wrapped chairs, painted service logos and the folding grilles
  // at the entrances are prominent from the opposite sidewalk.
  function oval(x, y, d, rx, ry, color) {
    const pt = (i) => [x + rx * Math.cos((i * Math.PI) / 12), y + ry * Math.sin((i * Math.PI) / 12), d]
    for (let j = 0; j < 24; j += 2) q([x, y, d], pt(j), pt(j + 1), pt(j + 2), color)
  }
  function rosette(x, y, d, R) {
    for (let k = 0; k < 36; k++) {
      const pt = (i, r) => [
        x + R * Math.cos((i * Math.PI) / 18) * r,
        y + R * Math.sin((i * Math.PI) / 18) * r,
        d + 0.016 * (i % 2),
      ]
      for (const [a, b, c] of [
        [0.69, 1, k % 2 ? 0xb7282d : 0xec3841],
        [0.384, 0.69, k % 2 ? 0xf2cb55 : 0xd5a73d],
        [0, 0.384, k % 2 ? 0x39765b : 0x225a48],
      ])
        q(pt(k, a), pt(k, b), pt(k + 1, b), pt(k + 1, a), c)
    }
  }
  function foldingGrate(x, y, height, b, d, color) {
    for (let k = 0; k < 6; k++) {
      const a = x + (k * b) / 6
      box(a, y + height / 2, d, 0.018, height, 0.047, color)
      for (let j = 0; j < 3; j++) {
        const yy = y + height * (j / 3)
        lead([a, yy, d], [a + b / 6, yy + height / 3, d], 0.013, color)
        lead([a + b / 6, yy, d], [a, yy + height / 3, d], 0.013, color)
      }
    }
  }
  if (m === 1725 || m === 1856) {
    const phone = m === 1725
    const labels = ['MOVIL', '10', 'ENTEL', '4G', 'ANCHA']
    for (let j = 0; j < 5; j++) {
      const x = X((phone ? 0.424 : 0.221) + j * (phone ? 0.116 : 0.166))
      const y = (phone ? 6.277 : 4.022) + 0.202 * Math.cos(j * Math.PI)
      const r = j === 2 ? 0.782 : 0.498
      oval(x, y, 0.172, r + 0.023, 0.348, 0xb3abb1)
      oval(x, y, 0.185, r, 0.318, [0xbd4942, 0x3684ac, 0x3376a2, 0x473e40, 0xb87937][j])
      stencil(q, labels[j], r * 1.564, 0.211, (a, b) => [x - a, y + b, 0.212], white)
    }
    if (phone) {
      for (let j = 0; j < 9; j++) surface(X(0.163), 4.016 + j * 0.557, 0.111, W * 0.31, 0.023, 0x897e70)
      for (const [u, col] of [
        [0.556, 0x8bca67],
        [0.836, 0xc35b50],
      ]) {
        const x = X(u)
        for (let k = 0; k < 12; k++) {
          const y = 0.606 + k * 0.093
          box(x, y, 0.704, 0.462, 0.042, 0.456, col)
          for (const s of [-1, 1]) {
            box(x + s * 0.196, y - 0.21, 0.893, 0.046, 0.418, 0.068, col)
            box(x + s * 0.196, y + 0.19, 0.499, 0.044, 0.402, 0.062, col)
          }
          box(x, y + 0.361, 0.488, 0.43, 0.12, 0.064, col)
        }
      }
    } else {
      for (let k = 0; k < 9; k++) {
        const x = X(0.019 + 0.031 * k)
        box(x, 3.28, 0.353, W * 0.028, 0.218, 0.028, 0xe3e0ce)
        stencil(q, 'SI', W * 0.016, 0.106, (a, b) => [x - a, 3.27 + b, 0.38], 0x396175)
      }
      for (let j = 0; j < 6; j++) surface(X(0.156), 0.293 + j * 0.411, 0.126, W * 0.297, 0.024, 0x85272e)
      shopSign(box, q, X(0.684), 2.92, 1.08, 0.618, ['POLAR'], 0x24372c, 0x6ac389)
    }
  }
  if (m === -1719) {
    for (const [u, s] of [
      [0.044, 1],
      [0.731, -1],
    ]) {
      const x = X(u)
      box(x, 1.298, 0.223, 1.19, 2.291, 0.054, 0xe6e3d4)
      q(
        [x - 0.59 * s, 0.161, 0.265],
        [x + 0.59 * s, 0.161, 0.265],
        [x + 0.59 * s, 2.409, 0.265],
        [x - 0.59 * s, 0.473, 0.265],
        0xabc640,
      )
      if (s === 1) {
        oval(x, 1.294, 0.277, 0.349, 0.343, 0xf1eee8)
        oval(x, 1.294, 0.288, 0.297, 0.293, 0xa5be42)
      } else {
        stencil(q, 'VIVA', 0.932, 0.21, (a, b) => [x - a, 2.026 + b, 0.298], 0x799934)
      }
    }
    box(X(0.387), 2.32, 0.327, 2.274, 0.235, 0.195, 0xa0b339)
  }
  if (m === -1768) {
    shopSign(box, q, X(0.221), 3.561, 1.151, 0.627, ['INTERNET', 'FOTOCOPIAS'], 0xeee6d8, 0x952933)
    for (const x of [X(0.408), X(0.683)]) {
      box(x, 1.262, 0.236, 0.743, 2.199, 0.179, 0x273f86)
      oval(x, 1.483, 0.344, 0.315, 0.321, 0xf2eddc)
      oval(x, 1.483, 0.365, 0.296, 0.301, 0x20347b)
      stencil(q, 'TIGO', 0.474, 0.159, (a, b) => [x - a, 1.483 + b, 0.397], white)
    }
  }
  if (m === -1752) {
    const x=X(.087)
    // Dark entrance, cylindrical columns with brass bands and three
    // bullnose steps below the matching upper storeys of the arcade.
    box(x,1.632,.302,3.101,2.994,.151,0x5e2625)
    surface(x,.322,.391,2.39,2.38,0x231b19)
    for(const s of [-1,1]){
      for(const [lo,hi,r,col] of [
        [.128,.227,.248,0x907461],[.227,.81,.213,0x5e2924],[.81,2.683,.207,0xdecfba],
        [.81,.873,.222,0xb18d63],[1.817,1.91,.219,0xad7d52],[2.596,2.759,.247,0xd3bb9d]
      ]){
        const pt=(i,h)=>[x+s*1.315+r*Math.cos(i*Math.PI/8),h,.64+r*Math.sin(i*Math.PI/8)]
        for(let i=0;i<16;i++)q(pt(i,lo),pt(i+1,lo),pt(i+1,hi),pt(i,hi),col)
      }
      for(let j=0;j<6;j++)surface(x+s*(.963-.067*j),.54+.033*j,.412,.05,1.922-.09*j,j%2?0x6f503d:0x382526)
    }
    for(let j=0;j<3;j++){
      const h=.119+j*.132
      const pt=(i,y,d)=>[x+(1.116-.057*j)*Math.cos(Math.PI*i/18),y,.398+d*(.701-.172*j)*Math.sin(Math.PI*i/18)]
      for(let i=0;i<18;i++){
        q(pt(i,h,1),pt(i+1,h,1),pt(i+1,h+.132,1),pt(i,h+.132,1),0x795448)
        q(pt(i,h+.132,0),pt(i+1,h+.132,0),pt(i+1,h+.132,1),pt(i,h+.132,1),j===2?0x9e352b:0xac8c78)
      }
    }
    stencil(q,'350',.342,.141,(a,b)=>[x-a,2.498+b,.41],0xd3a873)
    const windowX=x-3.073
    box(windowX,2.856,.427,3.151,.511,.283,0x644c40)
    for(let i=0;i<4;i++)box(x-1.479,2.741+i*.082,.731,6.178,.045,.083,0x433432)
    for(let i=0;i<25;i++){
      const a=x+1.436-i*.244
      lead([a,2.739,.776],[a+.174,2.991,.776],.019,0x92745b)
    }
    shopSign(box,q,x+1.53,4.095,1.509,.622,['ISRAEL'],0xe4d4a7,0x6a3d34)
    rosette(x,4.484,.941,.426)
    for(const [j,c] of [red,0xe1af35,0x387251].entries()){
      const a=x-.042+j*.05
      q([a,4.146,.945],[a+.05,4.146,.945],[a-.077,3.764,.959],[a-.126,3.806,.959],c)
    }
    for(const s of [-1,1]){
      const a=x-2.706+s*.282
      box(a,1.652,.791,.029,3.058,.031,iron)
      for(let i=0;i<7;i++){
        const y=.147+i*.398
        lead([a,y,.794],[a+.12,y+.198,.794],.017,iron)
        lead([a+.12,y+.198,.794],[a,y+.395,.794],.017,iron)
      }
    }
    box(x-2.668,1.493,.789,.778,1.291,.077,0x926a46)
    surface(x-2.668,.893,.839,.691,1.192,0xe9e3d5)
  }
  if (m === -1779) {
    const x = X(0.553)
    for (let s of [-1, 1]) {
      foldingGrate(x + s * 0.976 - 0.245, 0.149, 2.237, 0.558, 0.421, 0x918c81)
    }
  }
  if (m === -1794) {
    const x = X(0.541)
    oval(x, 3.876, 0.383, 1.017, 0.709, 0xedeadc)
    oval(x, 3.942, 0.419, 0.432, 0.359, 0x437fa0)
    oval(x, 3.942, 0.427, 0.376, 0.294, 0xeee9d9)
    lead([x + 0.261, 3.857, 0.447], [x, 4.189, 0.447], 0.063, 0x386397)
    lead([x - 0.261, 3.857, 0.447], [x, 4.189, 0.447], 0.063, 0x336595)
    for (const s of [-1, 1])
      for (let j = 0; j < 3; j++) {
        const pt = (t, b) => [
          x + s * t * 1.468,
          2.168 - 0.693 * t - 0.075 * j + b,
          0.367 + 0.126 * Math.sin(t * 2.97),
        ]
        for (let i = 0; i < 12; i++)
          q(
            pt(i / 12, 0),
            pt((i + 1) / 12, 0),
            pt((i + 1) / 12, 0.08),
            pt(i / 12, 0.08),
            [red, 0xd3aa28, 0x397458][j],
          )
      }
  }
  if (m === 1808) {
    rosette(X(0.817), 2.247, 0.39, 0.267)
    for (const u of [0.028, 0.305, 0.643, 0.924])
      foldingGrate(X(u), 0.158, 2.233, 0.258, 0.339, 0x4d4d49)
    awning(X(0.818), 3.619, 3.668, 0.829, 0x849097)
  }
  if (m === -1808) rosette(-0.671, 1.421, 0.421, 0.497)
  if (m === -1829) {
    // The children's shop occupies the west end, adjacent to the spa.
    const x = X(0.194)
    box(0,3.445,.18,W,.983,.195,0xe8d1a9)
    box(0,4.255,.125,W,.588,.284,0xf1ddbc)
    for(const y of [3.645,4.512])box(0,y,.255,W,.097,.279,0x9e5a39)
    box(X(.173),4.47,.22,W*.301,.234,.327,0xecd2ad)
    box(X(.173),4.601,.229,W*.318,.086,.431,0x995130)
    for(const y of [2.266,2.631])box(x,y,.299,3.397,.093,.127,0x885337)
    for(let k=0;k<31;k++)box(x+(k-15)*.106,2.47,.286,.052,.257,.143,0xa56841)
    for(let k=0;k<3;k++){
      const a=x+.81-.344*k
      box(a,.266,.501,.295,.245,.318,0xbf3454)
      oval(a,.324,.667,.077,.041,0xe7a2a8)
    }
    // Hanging right-hand side of the angled shop panel and display lights.
    for(const s of [-1,1]){
      const a=x+s*2.061
      q([a,2.783,.659],[a,4.166,.659],[a,4.166,.218],[a,2.783,.218],0x8b9892)
      box(x+s*1.041,2.202,.317,.941,.045,.096,0xdde5dc)
    }
    const stall=X(.539)
    box(stall,2.717,.293,2.946,.332,.111,0x8f5633)
    for(let j=0;j<27;j++)box(stall+(j-13)*.104,2.707,.358,.046,.276,.064,0xb77947)
    for(const s of [-1,1]){
      const a=stall+s*1.267
      box(a,1.312,.321,.254,2.368,.163,0x2f3248)
      for(const [i,ch] of [...'AMIGA'].entries())stencil(q,ch,.134,.182,(u,v)=>[a-u,1.944-.232*i+v,.425],0xf2cc4d)
    }
    // Service box and the loose loops visible at the roof joint.
    const a=X(.018)
    box(a,3.938,.319,.262,.327,.096,0xd6c8a5)
    stencil(q,'62',.151,.101,(u,v)=>[a-u,3.897+v,.378],0x4f4a44)
    for(let i=0;i<4;i++)for(let k=0;k<19;k++){
      const pt=j=>[a+.174*Math.cos(j*.331+i)+i*.037,3.758+.373*Math.sin(j*.331+i),.419+.014*i]
      lead(pt(k),pt(k+1),.014,0x3c3028)
    }
  }
  if (m === 1867) {
    for (const s of [-1, 1]) {
      const x = X(0.392) + 1.315 * s
      for (const j of [-1, 1]) box(x + j * 1.122, 1.383, 0.278, 0.061, 2.345, 0.103, 0x933339)
      surface(x, 1.049, 0.279, 2.205, 0.113, 0xa02e35)
      if (s > 0) {
        surface(x, 0.447, 0.302, 1.782, 1.725, 0xd9cfbe)
        stencil(q, 'LOS ANDES', 1.303, 0.184, (u, v) => [x - u, 1.41 + v, 0.315], 0x9a262a)
        stencil(q, 'PROCREDIT', 1.125, 0.113, (u, v) => [x - u, 1.161 + v, 0.315], 0x9a262a)
      } else {
        box(x, 1.341, 0.283, 0.047, 2.247, 0.063, 0x99958a)
        box(x + 0.093, 1.197, 0.347, 0.041, 0.358, 0.079, 0xd4c5a1)
      }
    }
  }
  if (m === 1829) {
    box(X(0.641), 1.274, 0.306, 1.519, 2.26, 0.113, 0xe6e2d6)
    box(X(0.641), 0.389, 0.378, 1.509, 0.414, 0.033, 0x427ab5)
    for (let k = 0; k < 12; k++) {
      const t = k / 11
      box(X(0.81), 0.304 + t * 1.919, 0.099, 2.785, 0.041, 0.033, 0xa05947)
    }
  }
  if (m === -1857) {
    const x = X(0.941)
    awning(x, 2.107, 2.207, 1.386, 0x204d4a)
    box(x, 0.714, 1.113, 1.575, 1.159, 0.566, 0x644332)
  }
  if (m === -1727) shopSign(box, q, X(0.304), 3.714, 1.318, 0.607, ['XCLUSIVO'], black, white)
  if (m === -1719) {
    awning(X(0.387), 2.586, W * 0.735, 0.725, leaf)
  }
  if (m === -1752) shopSign(box, q, X(0.774), 3.328, 1.47, 0.695, ['ZONA CASUAL'], 0x428597, white)
  if (m === -1768) awning(X(0.534), 2.653, W * 0.357, 1.112, navy)
  if (m === -1879) tallSign(X(0.726), 3.482, 'SONY', 0x30282a, white)
  if (m === -1887) tallSign(X(0.705), 3.126, 'FARMACIA', white, red)
  if (m === 1717) shopSign(box, q, X(0.91), 3.399, 1.331, 0.733, ['HUARI'], 0xc0525c, white)
  if (m === 1738) {
    awning(X(0.217), 2.489, W * 0.407, 1.153, 0xcc9b85)
    shopSign(box, q, X(0.043), 3.461, 1.244, 0.574, ['TIP TOP'], 0xdaa285, teal)
    for (let a of [0.448, 0.661, 0.96]) {
      box(X(a), 1.325, 0.209, 0.398, 2.475, 0.353, 0x287a92)
      for (let j = 0; j < 7; j++) surface(X(a), 0.214 + j * 0.322, 0.393, 0.359, 0.016, 0x9bc1c6)
    }
  }
  if (m === 1752) {
    for (let j = 0; j < 4; j++) {
      let y = 4.175 + j * 3.434
      let a = X(0.704)
      box(a, y, 0.357, W * 0.472, 0.18, 0.784, white)
      for (let i = 0; i < 4; i++) box(a, y + 0.236 + i * 0.214, 0.772, W * 0.45, 0.036, 0.039, 0xbab3aa)
      for (let s of [-1, 0, 1]) box(a + s * W * 0.217, y + 0.461, 0.774, 0.046, 0.927, 0.038, gray)
    }
  }
  if (m === 1772) shopSign(box, q, X(0.832), 3.851, 1.315, 0.592, ['ROMAN'], navy, white)
  if (m === 1787) shopSign(box, q, X(0.779), 14.577, 1.637, 0.813, ['REGAL'], navy, brass)
  if (m === 1842) awning(X(0.677), 2.538, W * 0.615, 1.041, blue)
  if (m === 1829 || m === 1824 || m === 1814) {
    for (let i = 0; i < 12; i++) surface(0, 3.551 + i * 0.362, 0.088, W, 0.014, 0xaca089)
    if (m === 1829) shopSign(box, q, X(0.11), 3.339, 1.362, 0.795, ['TIGO'], blue, white)
  }
  if (m === -1808 || m === -1812) {
    const a = (m === -1808 ? 1 : -1) * (S - 1.252)
    box(a, H * 0.674, 0.353, 2.312, 3.485, 0.519, white)
    box(a, H * 0.678, 0.624, 1.962, 2.998, 0.062, 0x52555a)
    for (let j = 0; j < 5; j++) box(a + (j - 2) * 0.466, H * 0.681, 0.689, 0.061, 3.039, 0.061, white)
    for (let t of [4.768, 6.852, 7.647]) box(a, t, 0.72, 1.942, 0.064, 0.05, cream)
    for (let k = 0; k < 4; k++)
      surface(a + 0.464 * (k - 1.5), 7.116, 0.673, 0.383, 0.452, k % 2 ? 0x346444 : 0x3b594e)
    box(a, 4.295, 0.394, 2.596, 0.207, 0.973, white)
    box(a, 4.483, 0.411, 2.452, 0.118, 0.917, 0xd1cdc3)
    for (let s of [-1, 1]) {
      q(
        [a, 8.568, 0.757],
        [a + s * 1.346, 7.812, 0.757],
        [a + s * 1.346, 7.939, 0.757],
        [a, 8.75, 0.757],
        white,
      )
      q([a, 7.812, 0.722], [a + s * 1.346, 7.812, 0.722], [a, 8.568, 0.722], [a, 8.568, 0.722], 0xe5e0d7)
    }
    if (m === -1808) {
      const xx = S - 0.192
      box(xx, 3.987, 0.443, 0.097, 3.407, 0.103, iron)
      box(xx, 3.855, 0.606, 0.358, 0.887, 0.325, 0x282829)
      for (let i = 0; i < 3; i++) {
        const by = 4.137 - i * 0.278
        const pt = (a) => [xx + 0.108 * Math.cos(a), by + 0.108 * Math.sin(a), 0.779]
        for (let a = 0; a < 12; a++) {
          const t = (a * Math.PI) / 6
          q(
            pt(t),
            pt(t + Math.PI / 6),
            [xx, by, 0.779],
            [xx, by, 0.779],
            [0x8f2523, 0x674a1d, 0x214736][i],
          )
        }
        box(xx, by + 0.114, 0.817, 0.281, 0.033, 0.223, iron)
      }
      for (let j = 0; j < 18; j++) {
        const t = (j * Math.PI) / 9,
          r = 0.342
        const color = [red, 0xeacc34, 0x327052, red][j % 4]
        surface(-0.671 + r * Math.cos(t), 1.423 + r * Math.sin(t), 0.362, 0.112, 0.125, color)
      }
    }
  }
  if (m === -1857 || m === -1869) {
    for (let j = 0; j < 3; j++) {
      const a = (W * (1 - j)) / 3
      for (let s of [-1, 1]) {
        const x = a + s * W * 0.109
        for (let i = 0; i < 7; i++) {
          let t = i / 6
          box(
            x,
            4.029 + t * 0.101 * 6,
            0.759 + t * t * 0.102,
            0.243 + 0.184 * t,
            0.095,
            0.309 + 0.273 * t,
            i % 2 ? 0xd6c5ac : 0xc4b392,
          )
        }
      }
      for (let s of [-1, 1])
        for (let k = 0; k < 10; k++)
          box(a + s * W * 0.132, 0.387 + k * 0.398, 0.667, 0.364, 0.356, 0.183, 0xebdec5)
    }
  }
  if (m === -1829) shopSign(box, q, X(0.661), 4.068, 1.647, .791, ['FHUSIONCEL','ACCESORIOS'], 0x285068, 0xffe087)
  if (m === 1884) shopSign(box, q, X(0.746), 3.723, 1.044, 0.517, ['TIGO'], blue, white)

  // El Gran Galaxia y su letrero lateral se construyen en su predio de
  // Pagador. Desde aquí se ve primero el quiosco bajo de la esquina.
  // Follow the slope of the street; x runs left in local coordinates.
  if (Math.abs(w.u) < 0.83) {
    if (Math.abs(m) === 1812 || m === 1814 || m === 1824 || m === -1823 || w.m > 1895) {
      for (let j = 0; j < 5; j++) {
        const edge = (t) => [
          (t - 0.5) * W,
          4.477 + j * 0.055 - 0.326 * Math.sin(t * Math.PI),
          0.408 + 0.101 * Math.cos(t * Math.PI),
        ]
        for (let k = 0; k < 12; k++) lead(edge(k / 12), edge((k + 1) / 12), 0.016)
      }
    }
    return
  }
  // The phone bundles stop at the entrance to San Francisco.
  if (m === -1988) return
  if (m === -1975) {
    // Sobre el ingreso del Colegio los cables cruzan altos junto al borde del voladizo.
    for (let j = 0; j < 3; j++) {
      const edge = (t) => {
        const x = W * (t - 0.5),
          d = Math.sin(t * Math.PI)
        return [x, 7.66 + 0.08 * j - d * 0.14, 1.32 + 0.04 * j]
      }
      for (let k = 0; k < 11; k++) lead(edge(k / 11), edge((k + 1) / 11), 0.015)
    }
    return
  }
  const side = w.side
  const y = (w.m < 1819 ? 4.084 : 4.117) + (side < 0 ? 0.145 : 0)
  const height = (t) => y - 0.153 * Math.cos(0.26 * t + side * 2.18) + 0.198 * Math.sin(0.078 * t)
  const a = S - 0.153
  const yy = height(w.m - side * a)
  const z = side < 0 ? 0.429 : 0.392
  const schoolEast = m === -1963 || m === -1950
  if (!schoolEast) {
    box(a, yy - 0.018, 0.377, 0.066, 0.841, 0.787, iron)
    box(a, yy + 0.196, 0.558, 0.086, 0.079, 0.625, iron)
  }
  for (let j = 0; j < 5; j++) {
    let offset = 0.062 * j
    const edge = (t) => {
      const x = W * (t - 0.5),
        d = Math.sin(t * Math.PI)
      return [
        x,
        height(w.m - x * side) + offset - d * (0.076 + j * 0.037),
        (schoolEast ? 0.96 : z) + 0.051 * j + 0.018 * d,
      ]
    }
    for (let k = 0; k < 11; k++) lead(edge(k / 11), edge((k + 1) / 11), j === 2 ? 0.029 : 0.016)
  }
  if (!schoolEast && Math.abs(m) % 3 === 0) {
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 14; i++) {
        const point = (t) => [
          a - 0.312 + 0.179 * Math.cos((Math.PI * t) / 7),
          yy - 0.139 + 0.178 * Math.sin((Math.PI * t) / 7),
          z + 0.14 + 0.033 * k,
        ]
        lead(point(i), point(i + 1), 0.018, 0x3c3838)
      }
    box(a - 0.274, yy - 0.063, 0.374, 0.04, 0.072, 0.866, iron)
    box(a - 0.149, yy - 0.648, 0.161, 0.315, 0.543, 0.19, 0x858076)
    surface(a - 0.149, yy - 0.634, 0.261, 0.243, 0.16, 0x3c4244)
  }
  if ([1710, 1738, 1763, 1787, 1808, 1856, 1873, 1896, 1922, 1947, 1970, 1985, 1999].includes(m)) {
    const span = w.dist * 2 + (w.m > 1910 && w.m < 2010 ? 1.5 : w.m > 1818 && w.m <= 1910 ? 0.46 : 0)
    const rise = m === 1970 || m === 1985 ? 3.35 : 0.43
    for (let j = 0; j < 3; j++) {
      const point = (t) => [
        a + t * 2.537,
        yy + 0.186 + 0.123 * j + rise * t - 0.696 * Math.sin(Math.PI * t),
        0.662 + t * (span - 1.168),
      ]
      for (let k = 0; k < 14; k++) lead(point(k / 14), point((k + 1) / 14), 0.023)
    }
  }
}
