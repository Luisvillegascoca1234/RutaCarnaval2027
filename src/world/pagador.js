import { crossroads, velascoFront } from './velasco'
import { FRANJA, pintarMercado, recuadro } from './mercadoLamina'
import { enPercha, sobreMesa } from './generoMercado'
import { CHAPA, HIERRO, MADERA, TELA, Tinta } from './materia'
import { cornerRoof, pharmacyReturn, iceCart } from './pagadorCorner'
import * as T from 'three'
import { isCoarse, isPhone, lazyCanvasTexture } from './gpuMemory'
import { random } from './path'
import { fondosMercado, marketUmbrella } from './bolivar'
import { sobreMuro } from './surtidoTiendas'
import { puestosFeria } from './bolivarFeria'
import { puestosCalamina, vitrinasCalamina } from './feriaCalamina'
import { alPie, frente, lonaCorta } from './generoMercado'

// Looking east from Pagador (ltdBCEhQRvYilP1fJTSDvQ, 63°, 106°, 142°).
// The market hall is a single low volume. The interior bays beyond the
// visible corner use the same construction, with estimated subdivisions.
export function marketProfile(w) {
  const special = velascoFront(w)
  if (special) return special
  if (w.m < 1606 || w.m >= 1689 || w.dist > 65) return
  const along = Math.abs(w.u) > 0.8
  let kind, h, color
  if (w.side < 0) {
    kind = 'hall'
    h = w.m > 1676 && w.dist < 15 ? 2.99 : 3.45
    color = 0xcbbca6
  } else if (w.m > 1673 && w.dist < 18) {
    kind = along ? 'bread' : 'shutter'
    h = 4.67
    color = 0xc0b59c
  } else if (w.m > 1673 && w.dist < 30) {
    kind = 'red'
    h = 16.2
    color = 0xc4bbae
  } else if (along && w.m > 1665) {
    kind = 'pharmacy'
    h = 15.9
    color = 0xf1e9e1
  } else if (along && w.m > 1652) {
    kind = 'brick'
    h = 22.07
    color = 0xbe7a5d
  } else return
  return {
    pagador: kind,
    market: true,
    warehouse: true,
    customRoof: true,
    plainRoof: true,
    h,
    color,
  }
}

// Hand-painted material tiles. No image data from the panorama is used.
export function marketAtlas() {
  const size = isPhone() ? 192 : isCoarse() ? 256 : 512
  return lazyCanvasTexture(
    () => {
      const cv = document.createElement('canvas')
      cv.width = size * 4
      cv.height = size * 6
      pintarMercado(cv.getContext('2d'), size)
      return cv
    },
    (tex) => {
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 8
    },
  )
}
// Qué se vende delante de cada cuadro de la lámina, para que la mesa y el
// fondo sean de la misma tienda.
export const rubroDe = {
  0: 'juguetes', 1: 'ferreteria', 2: 'gorras', 3: 'perfumeria', 9: 'telas', 10: 'plasticos',
  11: 'golosinas', 12: 'ropa', 13: 'telas', 14: 'jeans', 15: 'zapatos', 21: 'especias',
}
const orden = [12, 0, 10, 13, 2, 3, 15, 1, 14, 11, 9]
export const fondoDe = (w, j) => orden[((w.seed % 11) + j * 4) % 11]
const pinturas = [0x29588e, 0xbb5246, 0x44766b, 0x8a6a49, 0xa9855a]

// Segunda pasada, sólo de cerca: el género suelto de las mismas mesas.
export function marketGoods(w, g) {
  const e = ([x, y, d]) => [w.width / 2 - x, y, d]
  marketFacade(null, null, w, null, () => {}, sobreMuro({
    box: (x, y, d, ...r) => g.box(w.width / 2 - x, y, d, ...r),
    quad: (a, b, c, d, col) => g.quad(e(a), e(b), e(c), e(d), col),
  }))
}

// Fondo de los puestos de zinc entre la Velasco y la 6 de Agosto.
export function marketBackdrop(batch, w, p) {
  const blanco = new T.Color(), alto = (w.h ?? w.front.h) - 0.5
  for (const [x, ancho, id] of fondosMercado(w)) {
    const [izq, der, bajo, arriba] = recuadro(id), a = x + ancho / 2 - 0.05, c = x - ancho / 2 + 0.05
    batch.quad(p(a, 0.2, 0.03), p(c, 0.2, 0.03), p(c, alto, 0.03), p(a, alto, 0.03), blanco, izq, der, bajo, arriba)
  }
}

export function marketFacade(batch, models, w, p, b, genero = null) {
  if (w.front.feria) {
    const tono = new Tinta()
    const paño = (a, c, d, e, col) => models.quad(p(...a), p(...c), p(...d), p(...e), tono.set(col))
    if (w.front.feria.calamina && !genero) {
      // La calamina del atlas de techos ocupa el segundo cuarto de su franja baja.
      const chapa = (a, c, d, e, col, largo) => batch.quad(p(...a), p(...c), p(...d), p(...e), tono.set(col), 0.251, 0.251 + 0.248 * Math.min(1, largo / 4.6), 0.001, 0.199)
      puestosCalamina(w, b, paño, chapa)
    }
    if (w.front.feria.calamina && genero) vitrinasCalamina(w, genero)
    return puestosFeria(w, b, paño, genero)
  }
  const { h, seed, width: W } = w,
    k = w.front.pagador,
    s = W / 2,
    r = random(seed),
    white = new T.Color()
  const surface = (id, x, y, z, width, height, reach = 0) => {
    if (genero) return
    const [izq, der, bajo, alto] = recuadro(id)
    const a = x + width / 2,
      c = x - width / 2
    const vert = (t, Y) => (reach ? p(x, Y, z + t) : p(t, Y, z))
    const lo = reach ? 0 : a,
      hi = reach ? reach : c
    batch.quad(vert(lo, y), vert(hi, y), vert(hi, y + height), vert(lo, y + height), white, izq, der, bajo, alto)
  }
  const beam = (a, c, dy, dz, color) => {
    if (genero) return
    const A = new T.Vector3(...p(...a)),
      B = new T.Vector3(...p(...c))
    const v = B.clone().sub(A),
      o = A.add(B).multiplyScalar(0.5)
    models.box(
      o.x,
      o.y,
      o.z,
      dy,
      v.length(),
      dz,
      color,
      Math.atan2(v.x, v.z),
      Math.atan2(Math.hypot(v.x, v.z), v.y),
    )
  }
  const zinc = (height, project, depth, color, lip = 0.25) => {
    b(0, height, project - depth / 2, W + 0.035, 0.095, depth, color, -0.09)
    for (let x = -s + 0.03; x < s; x += 0.125)
      b(x, height + 0.06, project - depth / 2, 0.03, 0.03, depth, color, -0.09)
    const edge = height - depth * 0.045
    b(0, edge, project, W + 0.03, 0.125, 0.08, CHAPA | 0x726b62)
    b(0, edge - 0.075, project - 0.1, W, 0.068, 0.08, CHAPA | 0xa7a6a0)
    for (let x = -s + 0.06; x < s; x += 1.62) {
      b(x, edge - 0.03, project / 2, 0.07, 0.083, project, MADERA | 0x6b533e, -0.09)
      beam([x, edge - 0.67, 0.02], [x, edge - 0.07, project * 0.77], 0.05, 0.05, HIERRO | 0x5d564d)
    }
    b(0, height - lip, -3.72, W, 0.16, 7.46, 0x7b6c5d)
  }
  const display = (x, span, id, high = 2.85) => {
    b(x, (high + 0.13) / 2, 0.038, span, high - 0.13, 0.075, 0x383330)
    surface(id, x, 0.18, 0.083, span - 0.09, high - 0.18)
    for (let side of [-1, 1])
      b(x + side * (span / 2 - 0.036), (high + 0.14) / 2, 0.111, 0.07, high - 0.13, 0.15, 0xaba9a1)
    b(x, high, 0.108, span, 0.12, 0.136, 0xd9d5c8)
    b(x, 0.172, 0.108, span, 0.055, 0.13, 0x969288)
  }
  const tint = new Tinta()
  const detailQuad = (a, c, d, e, col) =>
    genero || models.quad(p(...a), p(...c), p(...d), p(...e), tint.set(col))
  const toldo = (x, ancho, y, fuera, cae, col) =>
    genero || lonaCorta(detailQuad, x - ancho / 2, x + ancho / 2, y, y - cae, 0.09, fuera, TELA | col, seed + x)
  // Mesa del puesto: el cajón va siempre; su frente y el género, de cerca.
  const mesa = (rubro, x, ancho, j, d = 0.38, f = 0.64) => {
    const c = pinturas[(seed + j) % 5], n = seed + j * 13
    b(x, 0.55, d, ancho, 0.84, f, MADERA | c)
    b(x, 1, d, ancho + 0.03, 0.07, f + 0.03, MADERA | 0xcdb594)
    if (!genero) return
    frente(genero, x - ancho / 2, x + ancho / 2, 0.14, 0.96, d + f / 2 + 0.012, n % 3, n % 3 ? TELA | [0x8f2b46, 0x2f4c78, 0x33716f, 0xc5492f][n % 4] : MADERA | c, random(n))
    sobreMesa(genero, rubro, x - ancho / 2, x + ancho / 2, 1.037, d, f, n)
  }
  if (k === 'velasco') return crossroads({ w, b, beam, surface, display, quad: detailQuad, mesa, genero })
  if (k === 'hall') {
    const cross = Math.abs(w.u) < 0.5,
      n = Math.max(2, Math.round(W / 2.78)),
      span = W / n
    const corner = w.m > 1676 && w.dist < 15
    surface(4, 0, 0.13, 0.009, W, h - 0.13)
    for (let j = 0; j < n; j++) {
      const x = -s + (j + 0.5) * span
      const closed = r() < 0.29 && !corner
      const conMesa = closed || corner || r() >= 0.54
      const id = closed ? 4 : corner ? [11, 3, 1, 10][j % 4] : fondoDe(w, j)
      if (corner && cross && (j === 1 || j === 3)) {
        b(x, 1.354, 0.029, span * 0.721, 2.512, 0.052, 0x171413)
        surface(11, x - 0.545, 0.122, 0.083, 0.91, 2.39)
        b(x + 0.626, 0.132, 0.157, 0.842, 0.097, 0.231, 0x645b52)
      } else display(x, span * (corner ? 0.714 : 0.9), id, corner ? 2.49 : 2.85)
      if (closed) b(x, 1.05, 0.148, 0.27, 0.05, 0.045, 0x55504c)
      if (!closed && !corner) {
        if (conMesa) mesa(rubroDe[id], x, span - 0.38, j)
        if (genero) {
          enPercha(genero, rubroDe[id], x - span / 2 + 0.2, x + span / 2 - 0.2, 2.3, 0.5, seed + j)
          if (!conMesa) for (const k of [-1, 1]) if ((seed + j + k) % 3) alPie(genero, x + k * (span / 2 - 0.42), 0.36, seed + j * 5 + k)
        }
      }
      if (!corner && !closed && j % 2 === 0) {
        toldo(x, span - 0.22, 2.8, 1.38, 0.34, [0x266055, 0x344885, 0xe5dcc6, 0xb4552f, 0x3f77a6][(seed + j) % 5])
      }
    }
    if (corner) {
      b(0, 2.779, 0.08, W, 0.346, 0.166, 0xc9bcaa)
      for (let j = 0; j < 5; j++) b(0, 2.659 + j * 0.067, 0.178, W, 0.019, 0.025, 0x8e806f)
      if (!cross) cornerRoof(s, b, beam, detailQuad)
    } else zinc(3.58, 1.05, 4.2, CHAPA | (cross || w.m > 1639 ? 0xb54d49 : 0x9c9990), 0.17)
    return
  }
  if (k === 'bread' || k === 'shutter') {
    surface(7, 0, 0.13, 0.005, W, h - 0.13)
    zinc(4.88, 0.98, 5.76, CHAPA | 0x978e7b)
    b(0, 4.33, 0.07, W, 0.082, 0.15, 0x68594e)
    for (let i = 0; i < 5; i++) b(0, 4.13 + i * 0.044, 0.16 + i * 0.013, W, 0.017, 0.017, 0x312d29)
    for (let j = 0; j < 3; j++) {
      const x = ((j - 1) * W) / 3
      display(x, W * 0.247, j === 0 && k === 'shutter' ? 4 : j % 2 ? 11 : 21)
      if (k === 'shutter') {
        b(x, 3.53, 0.056, 1.21, 0.58, 0.115, 0x635644)
        b(x, 3.53, 0.107, 1.07, 0.47, 0.04, 0x271e19)
        b(x, 3.37, 0.11, 0.62, 0.25, 0.046, 0xc1b9ae)
      }
    }
    const x = -W / 3 - 0.184
    if (k === 'bread') {
      iceCart(x, b, detailQuad, marketUmbrella)
      for (let i = 0; i < 6; i++) {
        beam(
          [x - 1.433, 4.215 - i * 0.069, 0.364],
          [s, 4.24 - i * 0.068, 0.55],
          0.023,
          0.024,
          0x282626,
        )
        beam(
          [x + 1.38, 3.49 - i * 0.038, 0.282],
          [x + 3.21, 4.442 - i * 0.058, 0.43],
          0.019,
          0.018,
          0x37312d,
        )
      }
      b(x, 3.34, 0.11, 3.25, 0.96, 0.09, 0x675851)
      surface(FRANJA + 6, x, 2.88, 0.17, 3.2, 0.92)
      surface(FRANJA + 4, x + 4.43, 2.81, 0.18, 2.45, 0.79)
      toldo(x, 3.19, 2.86, 1.2, 0.54, 0xe08a6e)
      for (let j = 0; j < 9; j++)
        for (let t = 0; t < 3; t++)
          for (let sign of [-1, 1]) {
            const a = x - 1.42 + j * 0.308,
              y = 0.19 + t * 0.71
            beam([a, y, 0.193], [a + 0.31 * sign, y + 0.71, 0.193], 0.018, 0.018, 0xab9984)
          }
      b(x + 1.98, 1.39, 0.62, 1.44, 2.52, 0.072, 0x2979cb)
      for (let a = 0; a < 10; a++) b(x + 1.31 + a * 0.146, 1.4, 0.67, 0.024, 2.49, 0.038, 0x508ed8)
      for (let y of [0.19, 1.04, 2.6]) b(x + 1.85, y, 0.71, 1.24, 0.083, 0.069, 0x1c4568)
    }
    return
  }
  const brick = k === 'brick',
    red = k === 'red'
  const n = brick ? 6 : 4,
    dy = (h - 3.35) / n,
    accent = brick ? 0xb7a593 : red ? 0xc53d4e : 0xf0aa98
  const bays = brick ? 4 : 3,
    span = W / bays
  b(0, h, -3.73, W, 0.19, 7.54, 0xbdb2a2)
  for (let j = 0; j < bays; j++) {
    const x = -s + (j + 0.5) * span
    display(x, span - 0.08, k === 'pharmacy' ? 3 : fondoDe(w, j))
  }
  for (let floor = 0; floor < n; floor++) {
    const y = 3.35 + floor * dy
    if (brick) surface(6, 0, y, 0.01, W, dy)
    b(0, y, 0.08, W, brick ? 0.31 : 0.74, brick ? 0.56 : 0.65, accent)
    b(0, y + 0.34, 0.35, W, 0.09, 0.096, brick ? 0x9c8873 : 0xfaf2e6)
    for (let j = 0; j < bays; j++) {
      const x = -s + (j + 0.5) * span
      if (brick) {
        b(x - span / 2 + 0.09, y + dy / 2, 0.05, 0.25, dy, 0.43, 0xb9ab9b)
        if (j === 1 || j === 3) {
          b(x, y + dy * 0.58, 0.05, span - 0.49, 1.83, 0.095, 0x342b26)
          b(x, y + 0.72, 0.27, span - 0.26, 0.17, 0.78, 0xbdac90)
          b(x + 0.41, y + 1.63, 0.14, 0.19, 1.82, 0.15, 0x6e5a46)
        }
        if (floor === n - 1) {
          b(x - span / 2 + 0.12, h + 0.52, 0.04, 0.26, 1.06, 0.29, 0xb7a598)
          for (const ox of [0, 0.12])
            b(x - span / 2 + 0.064 + ox, h + 1.45, 0.053, 0.019, 0.83, 0.018, 0x664e3a)
        }
      } else {
        surface(5, x, y + 0.37, 0.039, span - 0.055, dy - 0.71)
        b(x - span / 2 + 0.019, y + dy / 2, 0.079, 0.061, dy - 0.69, 0.103, 0x39625a)
        b(x, y + dy - 0.56, 0.086, span, 0.06, 0.099, 0x4c6d5d)
      }
    }
  }
  if (k === 'brick' || k === 'pharmacy') {
    const col = new Tinta()
    const quad = (a, c, d, e, color) =>
      genero || models.quad(p(...a), p(...c), p(...d), p(...e), col.set(TELA | color))
    for (const [x, i] of brick
      ? [
          [3.4, 0],
          [-0.46, 1],
          [-4.46, 2],
        ]
      : [[0.53, 1]]) {
      marketUmbrella(b, quad, x, 1.43, 2.89, 0.99, i)
      mesa(['golosinas', 'gorras', 'juguetes'][i], x, 1.49, i, 1.33, 0.63)
    }
  }
  if (k === 'pharmacy') {
    pharmacyReturn(s, h, dy, b, beam, surface)
    b(-s + 0.29, 6.38, 1.12, 0.11, 4.77, 0.91, 0xe4e2cd)
    for (let y of [4.3, 8.52]) b(-s + 0.29, y, 0.4, 0.07, 0.061, 0.77, 0x42413d)
    for (let dx of [-0.059, 0.059])
      surface(8, -s + 0.29 + dx, 4.04, dx < 0 ? 1.553 : 0.693, 0.86, 4.69, dx < 0 ? -0.86 : 0.86)
    surface(FRANJA + 5, 0, 2.82, 0.42, 4.5, 0.78)
    toldo(0, W, 2.79, 1.34, 0.36, 0xa9373d)
  }
}
