import { alSur } from './bordeSur'
import { separarPlanos } from './separarPlanos'
import { calzadaCuesta } from './calzadaCuesta'
import { enBordePagador } from './pagadorSurDetalle'
import { medianeras } from './medianeras'
import { limitesLote } from './fondoManzana'
import { suelosZonas } from './zonas'
import { muroCochabamba } from './puenteCochabamba'
import { muroVillarroel } from './distribuidorVillarroel'
import { pisosMedianasVillarroel } from './medianasVillarroel'
import { enJardinAnglo } from './predioAnglo'
import { originalRing } from './lineaMunicipal'
import { sueloOeste } from './oeste/trazado'
import { sueloNoreste } from './noreste/suelos'
import { rebajePlaza } from './bordePlaza'
import { plazaPoint, esPlaza } from './frentePlaza'
import { splitFrontage } from './frontage'
import { seguirMuro } from './seguirMuro'
import { locateStores, shopLettering, shopSigns } from './comercio'
import { surfaceFinish } from './patina'
import { LADRILLO, REVOQUE, REVOQUE_VIEJO, Tinta, coloresConMateria, conMateria, rojoMarcado } from './materia'
import { acabadoGenero } from './acabadoGenero'
import { streetWalls, windowGlass } from './glass'
import { crearLetras } from './letreros'
import { abrirPiel, cerrarPiel, mallaObra } from './oeste/materia'
import { altitude, asentarPredio, divideGrade, gradedPavement, marcarCapas, nivelarCota, nivelarPredio, uphill } from './grade'
import { esVerticeContinuoLaPlata } from './muroLaPlata'
import { streetSurface } from './ground'
import * as T from 'three'
import { isPhone } from './gpuMemory'
import { islaEstacion, solarEstacion } from './playaEstacion'
import { esUnion, esRancheria, esFaro } from './bordeOeste'
import data, { recorteInicial } from './startBlocks'
import { facades, masonrySurface } from './textures'
import { bordilloAmarillo } from './pisos/rutaEste'
import { bordilloPintado } from './pisos/ciudadPintura'
import { suelos } from './pisos/ciudad'
import { muestraAcera } from './pisos/muestras'
import { hueco, losaPorFrentes, mallaAceras } from './pisos/aceras'
import { CUNETA, Estampas } from './pisos/pintura'
import { LOSETA } from './pisos/tipos'
import { random, nearest, sample, project } from './path'
import { roofAtlas, rooftop, subdivide, interior } from './roofs'
import {
  colonnade,
  dressLot,
  ensureZone,
  frontFace,
  frontKey,
  getPagador,
  isZoneLoaded,
  preloadAllZones,
  relief,
  zoneAtlas,
  zoneOfKey,
} from './architecture'
import { streetscape } from './streetscape'
import { softenDistance } from './oruroHorizon'
import { Vivero, mezclaDe, soltarVerde, tomarVerde } from './jardineria'
import { createRetryTracker } from './chunkLoader'

const cityRetries = createRetryTracker()
let mierMod = null
let mierPending = null
function ensureMier() {
  if (mierMod) return null
  if (mierPending) return mierPending
  if (cityRetries.blocked('mier')) return null
  const p = import('./mier.js')
    .then((m) => {
      cityRetries.clear('mier')
      mierMod = m
      return true
    })
    .catch(() => {
      cityRetries.markFailed('mier')
      return false
    })
    .finally(() => {
      mierPending = null
    })
  mierPending = p
  return p
}

let plazaSurMod = null
let plazaSurPending = null
function ensurePlazaSur() {
  if (plazaSurMod) return null
  if (plazaSurPending) return plazaSurPending
  if (cityRetries.blocked('plazaSur')) return null
  const p = import('./plazaSur.js')
    .then((m) => {
      cityRetries.clear('plazaSur')
      plazaSurMod = m
      return true
    })
    .catch(() => {
      cityRetries.markFailed('plazaSur')
      return false
    })
    .finally(() => {
      plazaSurPending = null
    })
  plazaSurPending = p
  return p
}

let centroGridCache = null
let centroGridPending = null
function loadCentroGrid() {
  if (centroGridCache) return Promise.resolve(centroGridCache)
  if (centroGridPending) return centroGridPending
  if (cityRetries.blocked('centroGrid')) return Promise.resolve(null)
  const pintado = import('./materialesCentro.js').then((m) => m.adelantarCentro()).catch(() => {})
  centroGridPending = import('./centroGrid.js')
    .then((m) => pintado.then(() => m))
    .then((m) => {
      cityRetries.clear('centroGrid')
      centroGridCache = m
      return m
    })
    .catch(() => {
      cityRetries.markFailed('centroGrid')
      return null
    })
    .finally(() => {
      centroGridPending = null
    })
  return centroGridPending
}

const plazas = new Map([
  ['-594.48,1747.41', 0xbcb7a8],
  ['-898.04,1696.06', 0xbcae9e],
  ['-585.97,366.92', 0xc6b7a1],
  ['-919.03,1184.84', 0xd4c6b4],
  ['-1091.24,1437.33', 0x869259],
  ['-1082.16,1401.59', 0xd5c3b2],
  ['-410.93,129.45', 0xc6b8a3],
  ['-284.12,140.23', 0xcec0ad],
  ['-187.94,147.89', 0xcdbfaf],
  ['-141.98,9.44', 0xe1bb93],
  ['-261.42,-161.08', 0xbbb09f],
  ['-1523.31,1150.51', 0xb3ab9c],
  ['-1310.53,1345.98', 0xc9c1b1],
  ['-968.39,1612.37', 0xb2a99b],
  ...suelosZonas,
])
// Las plataformas elevadas sobre la calzada llevan además su bordillo.
const conBordillo = new Set(['-898.04,1696.06', '-968.39,1612.37', '-919.03,1184.84', '-261.42,-161.08', ...suelosZonas.filter(([, , borde]) => borde).map(([id]) => id)])
const pavimentoJardin = (ring) => plazas.get(ring[0].join())

function basicParcelar(ring, i) {
  const j = (i + 1) % ring.length
  const source = originalRing(ring)
  const [x, z] = ring[i],
    [a, b] = ring[j]
  const d = Math.hypot(a - x, b - z)
  if (d < 0.05) return
  const u = (a - x) / d,
    v = (b - z) / d
  if (source === ring) return { x, z, u, v, d, edges: splitFrontage(x, z, u, v, d) }
  const [X, Z] = source[i],
    [A, B] = source[j]
  if (source[i] === source[j]) {
    return { x, z, u, v, d, edges: [0, d], pendingOchava: true }
  }
  const D = Math.hypot(A - X, B - Z)
  const U = (A - X) / D,
    V = (B - Z) / D
  const old = splitFrontage(X, Z, U, V, D)
  const offset = u * (X - x) + v * (Z - z)
  const edges = old.map((q, k) => (k === 0 ? 0 : k === old.length - 1 ? d : q + offset))
  const original = (k) => {
    const t = (old[k] + old[k + 1]) / 2
    return { x: X + t * U, z: Z + t * V }
  }
  return { x, z, u, v, d, edges, original }
}

const white = new T.Color()
const concrete = new T.Color()
const wallPalette = [
  0xc98462, 0xa7583b, 0xc5785b, 0xd78b68, 0xf4ddc0, 0xe1c388, 0xd9ddd7, 0x9cbac2, 0xf1ce99,
  0xffdcd3, 0xf4b66b, 0xe0d7d2, 0xe7dbb4, 0x8facb3, 0xe8af9b, 0xede3d3,
]
const boxes = new T.BoxGeometry()
const leaves = new T.DodecahedronGeometry(1, 0)
const cylinder = new T.CylinderGeometry(0.9, 1, 1, 6)
const stone = new Tinta()
const v = new T.Vector3(),
  matrix = new T.Matrix4(),
  quat = new T.Quaternion(),
  sc = new T.Vector3()
const euler = new T.Euler()

const vistas = [[0, 0], ...Array.from({ length: 8 }, (_, k) => [38 * Math.cos((k * Math.PI) / 4), 38 * Math.sin((k * Math.PI) / 4)])]

// Geometry batched by neighbourhood to keep one draw call per material per block.
class Batch {
  jardin = null
  // Lo plantado va en su propia malla, con el material de hojas.
  get verde() {
    return (this.jardin ??= new Vivero())
  }
  // Las plantas de una fachada se apuntan al dibujarla. Su pie es un vértice
  // más de la casa y baja o sube con ella; se siembran cuando está asentada.
  semillero = null
  apuntar(que, puntos, resto) {
    const s = this.semillero
    // Al repetir la fachada para su nivel menudo las plantas ya están sembradas.
    if (!s) return
    ;(s.lista ||= []).push([que, s.p.length, puntos.length, resto])
    for (const p of puntos) s.quad(p, p, p, p)
  }
  sembrar() {
    const { p, lista = [] } = this.semillero
    for (const [que, k, n, resto] of lista) {
      const pies = Array.from({ length: n }, (_, j) => p.slice(k + 12 * j, k + 12 * j + 3))
      if (que === 'parche') this.verde.parche(pies, ...resto)
      else if (que === 'seto') this.verde.seto(...pies, ...resto)
      else this.verde[que](...pies[0], ...resto)
    }
  }
  p = []
  c = []
  u = []
  i = []
  finos = []
  // Con muestra, el tinte puede pasar de 1 para aclararla y no lleva materia propia.
  quad(a, b, c, d, color = white, left, right = 1, bot = 0, top = 1) {
    const n = this.p.length / 3
    this.p.push(...a, ...b, ...c, ...d)
    this.i.push(n, n + 1, n + 2, n, n + 2, n + 3)
    this.u.push(left ?? 0, bot, right, bot, right, top, left ?? 0, top)
    const rojo = left == null ? rojoMarcado(color) : color.r
    for (let i = 0; i < 4; i++) this.c.push(rojo, color.g, color.b)
  }
  model(g, x, y, z, sx, sy, sz, color, yaw = 0, pitch = 0) {
    const n = this.p.length / 3,
      pts = g.attributes.position
    matrix.compose(
      v.set(x, y, z),
      quat.setFromEuler(euler.set(pitch, yaw, 0, 'YXZ')),
      sc.set(sx, sy, sz),
    )
    stone.set(color)
    const rojo = rojoMarcado(stone)
    for (let i = 0; i < pts.count; i++) {
      v.fromBufferAttribute(pts, i).applyMatrix4(matrix)
      this.p.push(v.x, v.y, v.z)
      this.c.push(rojo, stone.g, stone.b)
      if (!g.index) this.i.push(n + i)
    }
    if (g.index) for (const i of g.index.array) this.i.push(n + i)
  }
  box(...args) {
    this.model(boxes, ...args)
  }
  mesh(mat) {
    const g = new T.BufferGeometry()
    const sombra = this.i.length
    for (const i of this.finos) this.i.push(i)
    g.setIndex(this.i)
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3))
    coloresConMateria(g, this.c, !!mat.map)
    if (mat.map) g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2))
    g.computeVertexNormals()
    const mesh = new T.Mesh(g, mat)
    mesh.receiveShadow = true
    mesh.castShadow = true
    if (sombra < this.i.length) {
      mesh.onBeforeShadow = () => g.setDrawRange(0, sombra)
      mesh.onAfterShadow = () => g.setDrawRange(0, Infinity)
    }
    return mesh
  }
  // Un cable es más fino que un punto del mapa de sombras y la suya saldría
  // a trazos: sus caras van al final del índice y la pasada de sombra las omite.
  sinSombra(dibuja) {
    const desde = this.i.length
    dibuja()
    this.finos.push(...this.i.splice(desde))
  }
}

// Un mismo punto de referencia para los retornos de una casa en
// pendiente. La corrección no alcanza al suelo ni al siguiente lote.
function enLadera(w, capas, construir) {
  const punto = w.front.nivelar
  // Un conjunto escalonado en el cerro da sus alturas como cotas absolutas.
  if (punto.cota != null) {
    const antes = marcarCapas(capas)
    construir()
    capas.forEach((c, i) => nivelarCota(punto.cota, c.p, antes[i][0]))
    return
  }
  const cota = punto === true ? altitude(w.x, w.z) : altitude(...punto)
  const desde = marcarCapas(capas)
  construir()
  capas.forEach((c, i) => {
    divideGrade(c.p, c.i, c.u, c.c, desde[i][1])
    nivelarPredio(cota, c.p, desde[i][0])
  })
}

// El resto de las casas de una cuesta. Las de la Cívica y el Socavón
// conservan la nivelación propia de cada módulo.
const seAsienta = (w) => !w.front?.nivelar && uphill(w.x, w.z) < 290

// Las piezas de una celda ya siguen la rasante o compensan cada vértice.
function ajustada(mesh) {
  mesh.geometry.userData.sinCortes = true
  return mesh
}

function rumboLosas(ring) {
  let largo = 0, rumbo = [1, 0]
  ring.forEach(([x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length], d = Math.hypot(a - x, b - z)
    if (d > largo) {
      largo = d
      rumbo = [(a - x) / d, (b - z) / d]
    }
  })
  return rumbo
}

// Cuánto se recorta la medianera por metro de fondo en el vértice i del
// contorno. Es la tangente de medio giro. Cero en un rincón entrante.
function inglete(ring, i) {
  const n = ring.length, [x, z] = ring[i % n]
  const lado = (paso) => {
    for (let k = 1; k < n; k++) {
      const [a, b] = ring[(i + n + paso * k) % n], d = Math.hypot(a - x, b - z)
      if (d > 0.05) return [(a - x) / d, (b - z) / d]
    }
    return [0, 0]
  }
  const [au, av] = lado(-1), [u, v] = lado(1)
  const giro = Math.atan2(av * u - au * v, -au * u - av * v)
  return giro > 0.02 ? Math.min(1.6, Math.tan(giro / 2)) : 0
}

// Da materia de revoque a las caras de pared que aún no llevan ninguna: lo
// pintado del color de la casa, las celdas de estuco y cemento y los paños
// grandes que no son un hueco oscuro ni un portón metálico. Los paños amplios
// de las casas bajas son además revoque viejo, del que salta la pintura.
const tono = (c, j) => c[j] + 8 * c[j + 1] + 64 * c[j + 2]
function medidas(p, j) {
  const x = p[j], y = p[j + 1], z = p[j + 2]
  const a = (p[j + 3] - x) ** 2 + (p[j + 5] - z) ** 2, b = (p[j + 6] - x) ** 2 + (p[j + 8] - z) ** 2
  return [Math.sqrt(Math.max(a, b)), Math.max(y, p[j + 4], p[j + 7], p[j + 10]) - Math.min(y, p[j + 4], p[j + 7], p[j + 10])]
}
function marcarRevoque(lisas, desdeLisas, muestras, desdeMuestras, color, cuidada) {
  const casa = new Set()
  if (color != null) {
    stone.set(color)
    casa.add(stone.r + 8 * stone.g + 64 * stone.b)
  }
  const marcar = ({ p, c }, j) => {
    const [ancho, alto] = cuidada ? [0, 0] : medidas(p, j)
    const suma = ancho > 0.9 && alto > 1.5 ? 2 * (REVOQUE_VIEJO >>> 24) : 2 * (REVOQUE >>> 24)
    // Un encalado de calle no refleja como el papel: lo más claro se modera para
    // que a pleno sol no salga quemado y se lean las nubes del revoque.
    const claro = 0.3 * c[j] + 0.6 * c[j + 1] + 0.1 * c[j + 2], k = claro > 0.42 ? (0.42 + 0.5 * (claro - 0.42)) / claro : 1
    for (let i = 0; i < 12; i++) c[j + i] = c[j + i] * k + (i % 3 ? 0 : suma)
  }
  if (muestras)
    for (let k = desdeMuestras, u = muestras.u; k < muestras.p.length / 3; k += 4) {
      const a = u[2 * k] + u[2 * k + 4], b = u[2 * k + 1] + u[2 * k + 5]
      if (a < 1.5 || b < 0.5 || b > 1 || muestras.c[3 * k] > 1.5) continue
      casa.add(tono(muestras.c, 3 * k))
      marcar(muestras, 3 * k)
    }
  const { p, c } = lisas
  for (let j = 3 * desdeLisas; j < p.length; j += 12) {
    if (c[j] > 1.5 || Math.max(c[j], c[j + 2]) < 0.13 || casa.has(tono(c, j))) continue
    const [ancho, alto] = medidas(p, j)
    if (alto > 2 && ancho * alto > (c[j] > c[j + 2] ? 14 : 30)) casa.add(tono(c, j))
  }
  for (let j = 3 * desdeLisas; j < p.length; j += 12) if (casa.has(tono(c, j))) marcar(lisas, j)
}

function inside(x, z, ring) {
  let value = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i],
      [c, d] = ring[j]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) value = !value
  }
  return value
}

const ladrilloVisto = new Set([
  'azulPotosi', 'torreCochabamba', 'galeriaRosada', 'jesusMaria',
  'ladrillo', 'obra', 'torreHerrera', 'copiasHerrera', 'talleresHerrera', 'construccion',
  'remanso', 'esquinaRodriguez', 'portonesAroma', 'vidrioRodriguez', 'ladrilloMier', 'torreAlba', 'torreMurguia',
  'proveedora', 'upo', 'saracho', 'sarachoLateral',
])

// La estructura gris queda a la vista sobre el ladrillo de muchas medianeras.
// Estas franjas siguen el trapecio real aun en la cara de una ochava.
function estructura(models, pt, a, b, c, d, h, seed) {
  const L = Math.hypot(c - a, d - b)
  if (L < 1.5) return
  const x = (c - a) / L,
    z = (d - b) / L
  const p = (s, y, e) => pt(a + s * x - z * e, y, b + s * z + x * e)
  const franja = (l, r, lo, hi, d, color) =>
    models.quad(p(r, lo, d), p(l, lo, d), p(l, hi, d), p(r, hi, d), color)
  const col = concrete.set([0xb4a494, 0xafa99d, 0xbda894, 0xa4988b][seed % 4])
  const n = Math.max(1, Math.round(L / 3.908)),
    pisos = Math.round(h / 3.37)
  for (let i = 0; i <= n; i++) {
    const u = ((L - 0.298) * i) / n + 0.019
    franja(u, u + 0.26, 3.226, h, 0.022, col)
  }
  for (let i = 1; i <= pisos; i++) {
    const y = (h * i) / pisos
    franja(0, L, y - 0.238, y, 0.033, col)
  }
}

function levantar(models, wall, fronts, sides, mier, market, center, w, centro) {
  const n = models.p.length / 3, m = center.p.length / 3
  streetDetails(models, wall, fronts, sides, mier, market, center, w, centro)
  if (w.front?.calle && alSur(w)) separarPlanos(models, n, center, m)
  marcarRevoque(models, n, center, m, w.front ? w.front.color : wallPalette[w.style], w.front?.plaza || w.h > 10)
}

function streetDetails(models, wall, fronts, sides, mier, market, center, w, centro) {
  const { x, z, u, v, width, style, h, seed } = w
  const rand = random(seed),
    yaw = Math.atan2(-v, u)
  // Local X follows the lot boundary. Positive depth points out into the street.
  const retiro = w.front?.retiro || 0
  const pt = (a, b, d) => [x + u * a + v * (d - retiro), b, z + v * a - u * (d - retiro)]
  const box = (a, b, d, sx, sy, sz, col, rot = 0) =>
    models.box(...pt(a, b, d), sx, sy, sz, col, yaw, rot)
  const s = width / 2
  if (w.front) {
    if (w.shops) shopSigns(w, box)
    if (w.front.plaza) {
      if (plazaSurMod && centro) plazaSurMod.plazaSur(centro.alzado(w, models, center), false)
    } else if (w.front.calle && !w.front.feature) {
      if (centro) centro.calleCentro(centro.alzado(w, models, center), false)
    } else if (w.front.pagador) {
      const pag = getPagador()
      if (pag) pag.marketFacade(market, models, w, pt, box)
    } else if (w.front.feature) {
      if (mierMod) mierMod.mierFacade(mier, models, w, pt, box)
    } else if (w.front.tapia) {
      // Cerco de adobe con su barda de tejas gastadas.
      box(0, h / 2, -0.17, width, h, 0.34, REVOQUE_VIEJO | 0xb39a7c)
      box(0, h + 0.05, -0.17, width, 0.1, 0.46, 0x8a7360)
    } else {
      const key = frontKey(w)
      if (isZoneLoaded(key)) {
        if (!w.front.feria?.calamina) frontFace((fronts[key] ??= new Batch()), pt, w)
        if (w.front.market && w.front.tile > 7) getPagador()?.marketBackdrop(market, w, pt)
        if (w.front.feria) getPagador()?.marketFacade(wall, models, w, pt, box)
      }
    }
    if (w.front.customBlock) return
    const { dz, inicio: corteA, fin: corteB } = medianeras(w)
    const footprint = [
      [-s, -0.035],
      [s, -0.035],
      [s - corteB, -dz],
      [-s + corteA, -dz],
    ]
    const visto = w.front.calle && (w.front.ladrilloVisto || ladrilloVisto.has(w.front.estilo))
    const raw =
      !w.front.plaza &&
      w.front.h > 9 &&
      w.zone !== 2 &&
      !w.front.warehouse &&
      (visto ||
        ((w.seed % 3 || w.zone === 0) &&
          (!w.front.calle || ['oficinas', 'galeria', 'cinta', 'mirador'].includes(w.front.estilo))))
    const fill = stone.set(raw ? [0xc99c86, 0xd3ab96, 0xba8c78, 0xcf9f82][seed % 4] : w.front.tipo === 'L' ? LADRILLO | w.front.color : w.front.color)
    for (let i = 0; i < 4; i++) {
      const [a, b] = footprint[i],
        [c, d] = footprint[(i + 1) % 4]
      const face = i > 0 && raw ? sides : models
      if (i && visto && h > 10) estructura(models, pt, a, b, c, d, h, seed)
      // La normal mira hacia fuera: al revés, el sesgo de la sombra hunde la
      // pared en sí misma y a sol rasante sale un rayado.
      face.quad(
        pt(c, 0, d),
        pt(a, 0, b),
        pt(a, h, b),
        pt(c, h, d),
        fill,
        w.front.tipo === 'L' ? undefined : 0,
        Math.hypot(a - c, b - d) / 6.8,
        0,
        h / 6.8,
      )
    }
    // Recortar la cubierta de la recova sólo en las dos esquinas, sin abrir
    // una cuña entre los paños casi rectos de Presidente Montes.
    const recovaRecta = w.front.arcade && !w.ingletes.some((t) => t > 0.5)
    const cortes = !recovaRecta && (corteA > 0 || corteB > 0) ? [corteA, corteB] : undefined
    rooftop(models, wall, pt, w, dz, yaw, cylinder, x < -850, cortes)
    return
  }
  const trim = style < 4 ? 0xb8aca4 : 0xffebcf
  const left = (style % 4) * 0.25 + 0.0005,
    bot = (3 - Math.floor(style / 4)) * 0.25 + 0.0005
  const len = Math.max(1, Math.round(width / 12))
  for (let j = 0; j < len; j++) {
    const lo = -s + (width * j) / len,
      hi = lo + width / len
    wall.quad(
      pt(hi, 0.12, 0),
      pt(lo, 0.12, 0),
      pt(lo, h, 0),
      pt(hi, h, 0),
      white,
      left,
      left + 0.249,
      0.2 + bot * 0.8,
      0.2 + (bot + (0.249 * h) / 13.6) * 0.8,
    )
  }
  // En una esquina cada casa llega hasta la bisectriz. Una caja completa
  // taparía el frente de la casa que da a la otra calle.
  const [ia, ib] = w.ingletes || [0, 0]
  const dz = Math.min(7, s * 1.6, w.limites?.fondo ?? 7, ia + ib ? (width * 0.86) / (ia + ib) : 7)
  if (ia + ib > 0) {
    const planta = [[-s, -0.12], [s, -0.12], [s - ib * dz, -dz], [-s + ia * dz, -dz]]
    stone.set(wallPalette[style])
    planta.forEach(([a, b], i) => {
      const [c, d] = planta[(i + 1) % 4]
      models.quad(pt(c, 0, d), pt(a, 0, b), pt(a, h, b), pt(c, h, d), stone)
    })
    rooftop(models, wall, pt, w, dz, yaw, cylinder, x < -850, [ia * dz, ib * dz])
  } else {
    box(0, h / 2, -dz / 2 - 0.12, width, h, dz, wallPalette[style])
    rooftop(models, wall, pt, w, dz, yaw, cylinder, x < -850)
  }
  box(0, h - 0.1, 0.16, width, 0.24, 0.45, trim)
  if (width < 5) return
  for (let b = 3.4; b < h - 0.1; b += 3.4) {
    box(0, b, 0.05, width, 0.13, 0.29, trim)
    if (rand() < 0.42 && style > 3) {
      const bw = width * 0.66
      box(0, b + 0.1, 0.53, bw, 0.22, 1.18, trim)
      box(0, b + 1.05, 1.06, bw, 0.08, 0.09, 0x34363c)
      for (let a = -bw / 2; a < bw / 2 + 0.01; a += 0.45)
        models.quad(
          pt(a + 0.025, b + 0.09, 1.06),
          pt(a - 0.025, b + 0.09, 1.06),
          pt(a - 0.025, b + 1.09, 1.06),
          pt(a + 0.025, b + 1.09, 1.06),
          stone.set(0x424047),
        )
      if (rand() < 0.48) {
        for (let i = 0; i < 3; i++)
          box(0, b + 0.92 - i * 0.27, 1.13, 1.8, 0.275, 0.04, [0xcd2b21, 0xffbd20, 0x33884a][i])
      }
    }
  }
  if (rand() < 0.68) {
    const col = [0x208792, 0x993635, 0x2d5b7b, 0xd78a22][seed % 4]
    for (let i = 0; i < 9; i++) {
      const a = ((i - 4) * width) / 10
      const l = a - width / 20,
        r = a + width / 20,
        tone = stone.set(i % 2 ? 0xfff2cb : col)
      models.quad(pt(l, 2.59, 1.19), pt(r, 2.59, 1.19), pt(r, 2.89, 0), pt(l, 2.89, 0), tone)
      models.quad(pt(l, 2.37, 1.19), pt(r, 2.37, 1.19), pt(r, 2.59, 1.19), pt(l, 2.59, 1.19), tone)
    }
  }
  if (seed % 3 === 0) {
    models.model(cylinder, ...pt(-s + 0.8, 3.8, 1.55), 0.116, 7.6, 0.116, 0x605754)
    box(-s + 0.8, 7.6, 2.23, 0.1, 0.1, 1.45, 0x454448)
    box(-s + 0.8, 7.5, 3, 0.38, 0.16, 0.74, 0xfff4c8)
    box(-s + 0.8, 6.35, 1.55, 1.2, 0.1, 0.14, 0x444144)
  }
  if (seed % 9 === 0) {
    const pos = pt(s - 1, 0, 1.34)
    plantar(models, pos[0], pos[2], 4.1, 'copa')
    // Cuadro de tierra con su marco de cemento.
    box(s - 1, 0.13, 1.34, 0.96, 0.016, 0.96, 0x8f897e)
    box(s - 1, 0.14, 1.34, 0.78, 0.012, 0.78, 0x5d4c3c)
  }
}

// Los árboles no se vuelcan en el lote de la celda: van a su arboleda.
function plantar(lote, x, z, h, porte, alza = 0.05) {
  const [especie, alto, forma] = lote.reparto?.(x, z, h, porte) ?? ['olmo', h]
  lote.arboleda?.plantar(x, alza, z, alto, especie, forma)
}

// Mantener el sorteo histórico de cada fachada de la ruta. Al restaurar
// una manzana recortada usamos una serie local para sus nuevas divisiones
// y avanzamos la serie compartida con los lotes de su antiguo contorno.
function sortearLote(r, X, Z) {
  const warehouse = X < -0.24 * Z && X > -0.4 * Z - 44 && Z < 170
  const style = warehouse ? 6 : Math.floor(r() * (X < -850 ? 12 : 16)) + (X < -850 ? 4 : 0)
  const h = 3.4 * (warehouse ? 2 : r() < 0.09 ? 1 : 2 + Math.floor(r() * 3))
  return { style, h, warehouse, seed: Math.floor(r() * 1e6) }
}

// Al correr una cuadra para que case con la vecina, un solar podía pasar a ser galpón
// (o dejar de serlo) y cambiaba la casa de todas las manzanas siguientes: se sortea
// donde estaba.
const sitioSorteo = (edge, j, X, Z) => {
  const o = edge.original?.(j)
  return o ? [o.x, o.z] : [X, Z]
}

function serieManzana(r, ring, seed, parcelarFn) {
  const recorte = recorteInicial(ring)
  if (!recorte) return r
  for (let i = 0; i < recorte.length; i++) {
    const edge = parcelarFn(recorte, i)
    if (!edge) continue
    const { x, z, u, v, edges } = edge
    for (let k = 1; k < edges.length; k++) {
      const s = (edges[k - 1] + edges[k]) / 2
      sortearLote(r, ...sitioSorteo(edge, k - 1, x + u * s, z + v * s))
    }
  }
  return random(seed)
}

function collectNeededChunks(c, centro) {
  const keys = []
  let needMier = false
  let needPlaza = false
  let zones = 0
  for (const w of c.items) {
    const f = w.front
    if (!f) continue
    if (f.plaza) {
      if (!plazaSurMod) needPlaza = true
    } else if (f.calle) {
      // checked via chunksForLots below
    } else if (f.pagador) {
      if (!isZoneLoaded(1)) zones |= 1 << 1
    } else if (f.feature) {
      if (!mierMod) needMier = true
    } else {
      if (f.feria && !isZoneLoaded(1)) zones |= 1 << 1
      const z = zoneOfKey(frontKey(w))
      if (z > 0 && !isZoneLoaded(z)) zones |= 1 << z
    }
  }
  if (needPlaza) keys.push('plazaSur')
  if (needMier) keys.push('mier')
  for (let z = 1; z <= 3; z++) {
    if (zones & (1 << z)) keys.push('zone:' + z)
  }
  const centroNeeded = centro ? centro.chunksForLots(c.items) : null
  if (centroNeeded) {
    for (const name of centroNeeded) keys.push('centro:' + name)
  }
  return keys
}

export function createCityCore(scene, options = {}) {
  const progressive = !!options.progressive
  let centro = options.centroGrid || centroGridCache || null
  const r = random(74255)
  const wallMat = new T.MeshLambertMaterial({
    map: roofAtlas(facades()),
    side: T.DoubleSide,
    vertexColors: true,
  })
  const material = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  const finish = surfaceFinish()
  conMateria(finish.finish(material), finish.texture)
  finish.finish(wallMat)

  let masonry = null
  function getMasonry() {
    if (!masonry) {
      masonry = new T.MeshLambertMaterial({
        map: masonrySurface(),
        vertexColors: true,
        side: T.DoubleSide,
      })
      softenDistance(masonry)
    }
    return masonry
  }

  let lettering = null
  function getLettering() {
    lettering ??= crearLetras()
    return lettering
  }

  let mierMat = null,
    marketMat = null,
    centerMat = null
  function facadeMesh(paint) {
    centerMat ??= centro.conNorte(windowGlass(
      scene,
      finish.finish(
        new T.MeshLambertMaterial({
          map: centro.materialesCentro(),
          vertexColors: true,
          side: T.DoubleSide,
        }),
        'centro',
      ),
      'centro',
    ))
    if (paint.metros) centerMat.userData.cargarNorte()
    return paint.mesh(centerMat)
  }

  const frontMats = [null, null, null, null, null]
  function getFrontMat(key) {
    if (!frontMats[key]) {
      const map = zoneAtlas(key)
      if (!map) return null
      const mat = new T.MeshLambertMaterial({ map, side: T.DoubleSide })
      finish.finish(mat)
      windowGlass(scene, mat)
      softenDistance(mat)
      frontMats[key] = mat
    }
    return frontMats[key]
  }

  const walkMat = new T.MeshLambertMaterial({
    map: muestraAcera(),
    side: T.DoubleSide,
    vertexColors: true,
  })
  const groundMat = new T.MeshLambertMaterial()
  const ground = new T.Mesh(gradedPavement(), groundMat)
  ground.receiveShadow = true
  scene.add(ground)
  // La Plata se separa del suelo para subir junto al paredón del Faro.
  const cuesta = new T.Mesh(calzadaCuesta(), groundMat)
  cuesta.receiveShadow = true
  scene.add(cuesta)

  const cells = new Map()
  const pillars = []
  const buildings = [],
    size = 92
  const cell = (x, z) => {
    const i = Math.floor(x / size),
      j = Math.floor(z / size),
      k = i + ':' + j
    if (!cells.has(k))
      cells.set(k, {
        x: (i + 0.5) * size,
        z: (j + 0.5) * size,
        items: [],
        trees: [],
        yards: [],
        group: null,
        details: null,
        letters: null,
        panels: null,
        detailsBuilt: false,
        dirty: false,
        hasFront: false,
        waitingChunks: null,
      })
    return cells.get(k)
  }
  // Predios de la celda y de las que la rodean.
  const vecinos = ({ x, z }) => {
    const lista = []
    for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) {
      const v = cells.get(Math.floor(x / size + i) + ':' + Math.floor(z / size + j))
      if (v) lista.push(...v.items)
    }
    return lista
  }
  const paving = new Batch()
  const kerbs = new Batch()
  const pendingKerbRings = []
  const ringside = plazaPoint(-32, 51.65)
  // Cast concrete kerb, bevel and sunken gutter. Follow the actual block polygon
  // so the stripes stop at corners and leave the side streets unobstructed.
  // Las medianas, las plazuelas y las aceras sin eje declarado también llevan
  // bordillo donde se camina, salvo contra otra losa: ahí no hay calzada.
  const losas = [...data.blocks.map(([, r]) => r), ...data.parks].map((r) => {
    const xs = r.map((p) => p[0]), zs = r.map((p) => p[1])
    return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), r]
  })
  const enLosa = (x, z) =>
    losas.some(([a, b, c, d, r]) => x > a && x < b && z > c && z < d && inside(x, z, r))
  // Tangente del medio giro entre la arista i y la siguiente (paso 1) o la anterior
  // (paso -1): lo que se alarga cada pieza por metro que sobresale del bordillo.
  const medioGiro = (ring, i, paso) => {
    const n = ring.length
    const lado = (k) => {
      const [x, z] = ring[k], [a, b] = ring[(k + 1) % n], d = Math.hypot(a - x, b - z)
      return d < 0.11 ? null : [(a - x) / d, (b - z) / d]
    }
    const [u, v] = lado(i)
    for (let k = 1; k < n; k++) {
      const q = lado((i + paso * k + n) % n)
      if (!q) continue
      return Math.max(-1.5, Math.min(1.5, (paso * (u * q[1] - v * q[0])) / Math.max(0.05, 1 + u * q[0] + v * q[1])))
    }
    return 0
  }
  const phone = isPhone()
  const buildDist = phone ? 175 : 308
  const releaseDist = phone ? 215 : 346
  const detailDist = phone ? 78 : 158
  const detailVis = phone ? 96 : 178
  const letterVis = phone ? 94 : 168
  const detailReleaseDist = 135
  const hojasDist = phone ? 78 : 122
  // Género de tiendas y puestos, molduras de puertas: sólo a unos pasos.
  const menudoDist = phone ? 42 : 60
  // Una arista larga puede empezar en un cruce por el que se pasa y tener el medio
  // fuera del paseo: basta con que se vea desde él para que lleve bordillo.
  const aLaVista = (x, z, a, b, d) => {
    const tramos = Math.max(1, Math.ceil(d / 9))
    for (let k = 0; k <= tramos; k++) {
      const X = x + ((a - x) * k) / tramos, Z = z + ((b - z) * k) / tramos
      for (const [u, v] of vistas) if (centro.zonaPaseo(X + u, Z + v, nearest(X + u, Z + v).dist)) return true
    }
    return false
  }
  // La mugre del bordillo sigue sin corte alrededor de la manzana: metros hasta cada vértice.
  const avances = new WeakMap()
  const avance = (ring, i) => {
    if (!avances.has(ring)) {
      let s = 0
      avances.set(ring, ring.map(([x, z], k) => {
        const [a, b] = ring[(k + 1) % ring.length], antes = s
        s += Math.hypot(a - x, b - z)
        return antes
      }))
    }
    return avances.get(ring)[i]
  }
  const kerbEdge = (ring, source, i, outBatch, onlyCentro = false) => {
    const [x, z] = ring[i]
    const [a, b] = ring[(i + 1) % ring.length]
    const d = Math.hypot(a - x, b - z)
    if (d < 0.11) return
    const u = (a - x) / d,
      v = (b - z) / d
    const n = nearest((x + a) / 2, (z + b) / 2)
    if (onlyCentro && n.dist <= 54) return
    const curva = source[i] === source[(i + 1) % source.length]
    const isCentro =
      n.dist > 54 &&
      ((curva && (!centro || aLaVista(x, z, a, b, d))) || (centro ? centro.juntoAlFrente([x, z], [a, b], source[i], source[(i + 1) % source.length]) : false))
    const suelto =
      (n.dist > 54 || n.meter > 2839) && (!isCentro || n.meter > 2839) && !!centro &&
      (aLaVista(x, z, a, b, d) || enBordePagador((x + a) / 2, (z + b) / 2)) &&
      !enLosa((x + a) / 2 + v * 0.7, (z + b) / 2 - u * 0.7)
    if (!suelto && ((!isCentro && n.dist > 54) || n.meter > 2839)) return
    // En cada esquina las piezas se cortan a inglete con las de la arista vecina.
    const ini = medioGiro(ring, i, -1), fin = medioGiro(ring, i, 1)
    const p = (t, h, o) => {
      const alarga = (k) => Math.max(-d / 2.1, o * k)
      const s = t < 1e-6 ? -alarga(ini) : t > d - 0.02 ? d + alarga(fin) : t
      return [x + u * s + v * o, h, z + v * s - u * o]
    }
    const strip = (start, end, y, dy, z1, z2, col) =>
      outBatch.quad(p(start, y, z1), p(end, y, z1), p(end, dy, z2), p(start, dy, z2), stone.set(col))
    // Donde la rasante quiebra a media cuadra, una sola pieza volaría
    // sobre la calzada: partir el caz en tramos cortos.
    const rebaje = i % 2 && esPlaza(ring)
    const cota = (t) => altitude(x + u * t, z + v * t)
    const muestras = suelto ? Math.max(5, Math.ceil(d / 2)) : 5
    const quiebra = Array.from({ length: muestras - 1 }, (_, i) => (i + 1) / muestras).some((f) => Math.abs(cota(d * f) - cota(0) - (cota(d) - cota(0)) * f) > 0.03)
    const piezas = quiebra ? Math.ceil(d / (suelto ? 0.8 : 2)) : 1
    for (let k = 0; k < piezas; k++) {
      const t = (d * k) / piezas,
        end = (d * (k + 1)) / piezas
      if (!rebaje) strip(t, end, 0.001, 0.11, 0, 0, 0x60595a)
    }
    if (d > 0.25) {
      const q = (t, o) => {
        const [X, , Z] = p(t, 0, o)
        return [X, Z]
      }
      const s = avance(ring, i)
      ;(outBatch.cunetas ??= new Estampas()).banda(CUNETA, [q(0, 0.02), q(d, 0.02), q(d, 0.72), q(0, 0.72)], s, s + d)
    }
    if (rebaje) {
      rebajePlaza(d, p, (a, b, c, e, color) => outBatch.quad(a, b, c, e, stone.set(color)))
      return
    }
    const mier =
      (n.meter > 2200 && n.meter < 2295 && u < -0.8 && n.dist < 8) ||
      (n.meter > 2118 && n.meter < 2198 && v < -0.8 && n.dist < 8) ||
      (source[i][0] === ringside[0] && source[i][1] === ringside[1])
    const count = Math.max(1, Math.round(d / (suelto ? (quiebra ? 0.8 : 4) : mier ? 1.5 : 1.35))),
      step = d / count
    for (let k = 0; k < count; k++) {
      const t = k * step,
        end = t + step - 0.011,
        f = (k + 0.5) / count,
        medio = [x + (a - x) * f, z + (b - z) * f],
        amarillo = bordilloPintado(...medio) ?? bordilloAmarillo(...medio)
      const yellow = amarillo != null
        ? amarillo
        : suelto
        ? false
        : isCentro
        ? !curva && (
          (k < 2 && !esVerticeContinuoLaPlata(source[i])) ||
          (k >= count - 2 && !esVerticeContinuoLaPlata(source[(i + 1) % source.length]))
        )
        : n.meter < 1480
          ? false
          : mier
            ? k % 2 === 0
            : k === 0 && d > 10
      strip(t, end, 0.02, 0.094, 0.026, 0.026, yellow ? 0xc4984d : mier ? 0x33302e : 0x857f74)
      strip(t, end, 0.094, 0.13, 0.026, -0.016, yellow ? 0xe0b559 : mier ? 0x393834 : 0xa8a195)
      strip(
        t,
        end,
        0.13,
        0.13,
        -0.016,
        -0.17,
        yellow ? 0xe7bb62 : mier ? 0x454240 : k % 3 === 0 ? 0xa39c90 : 0xada699,
      )
    }
  }
  const kerb = (ring, outBatch = kerbs, onlyCentro = false) => {
    const source = originalRing(ring)
    if (progressive && outBatch === kerbs && !onlyCentro) {
      for (let i = 0; i < ring.length; i++) {
        const [x, z] = ring[i],
          [a, b] = ring[(i + 1) % ring.length]
        if (Math.hypot(a - x, b - z) < 0.11) continue
        const c = cell((x + a) / 2, (z + b) / 2)
        ;(c.kerbEdges ??= []).push([ring, source, i])
      }
      return
    }
    for (let i = 0; i < ring.length; i++) kerbEdge(ring, source, i, outBatch, onlyCentro)
  }
  const plaza = project([-17.96957, -67.11473])
  const loseta = new T.Color(LOSETA[3])
  function floor(rings, y, tint = white) {
    const [tipo, propio] = suelos.get(rings[0][0].join()) ?? [], [, ancho, fondo] = tipo ?? [0, 0.5625, 0.5625]
    if (tipo) tint = stone.set(propio)
    const base = tipo ? white : loseta, marca = tipo ? 2 * tipo[0] : 0
    const pts = rings.map((r) => r.map((p) => new T.Vector2(...p)))
    const triangles = T.ShapeUtils.triangulateShape(pts[0], pts.slice(1))
    const n = paving.p.length / 3
    // Las losas van paralelas al lado más largo de su manzana.
    const [cu, sv] = rumboLosas(rings[0])
    for (const p of pts.flat()) {
      paving.p.push(p.x, y, p.y)
      paving.u.push((p.x * cu + p.y * sv) / ancho, (p.y * cu - p.x * sv) / fondo)
      paving.c.push(tint.r * base.r + marca, tint.g * base.g, tint.b * base.b)
    }
    for (const [a, b, c] of triangles) paving.i.push(n + a, n + c, n + b)
  }
  // Adoquín rosado pequeño en diagonal sobre las medianas del este (reutiliza walkMat).
  for (const { ring, origin, yaw } of pisosMedianasVillarroel) {
    const pts = ring.map((p) => new T.Vector2(...p))
    const triangles = T.ShapeUtils.triangulateShape(pts, [])
    const n = paving.p.length / 3
    const ang = yaw + Math.PI / 4
    const ca = Math.cos(ang)
    const sa = Math.sin(ang)
    stone.set(0xd7bdb3)
    for (const p of pts) {
      const rx = p.x - origin[0]
      const rz = p.y - origin[1]
      paving.p.push(p.x, 0.145, p.y)
      paving.u.push((rx * ca + rz * sa) / 0.225, (-rx * sa + rz * ca) / 0.225)
      paving.c.push(stone.r * loseta.r, stone.g * loseta.g, stone.b * loseta.b)
    }
    for (const [a, b, c] of triangles) paving.i.push(n + a, n + c, n + b)
  }

  const parcelarFn = centro ? centro.parcelar : basicParcelar
  const deferredEdges = centro ? null : []
  let numeroManzana = 0
  // Corazones de manzana que llevan suelo propio: la acera se abre debajo de ellos.
  const corazones = data.blocks.filter(([t, ring]) => {
    if (!t || ring.every(([x, z]) => Math.hypot(x - plaza.x, z - plaza.z) < 62)) return false
    const origen = originalRing(ring)
    return !(solarEstacion(origen) || esFaro(origen) || esUnion(origen) || esRancheria(origen) ||
      ['-895.43,1279.13', '-1123.91,1412.63', '-1421.89,1005.34'].includes(origen[0].join()))
  }).map(([, ring]) => ring)
  const huecos = (acera) => {
    const xs = acera.map((p) => p[0]), zs = acera.map((p) => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...zs), d = Math.max(...zs)
    return corazones.filter(([[x, z]]) => x > a && x < b && z > c && z < d).map((ring) => hueco(acera, ring)).filter(Boolean)
  }
  const chaflanCatedral = seguirMuro([-939.585, 1171])
  for (const [t, ...rings] of data.blocks) {
    if (!t) {
      const origen = originalRing(rings[0])[0].join()
      if (
        islaEstacion(originalRing(rings[0])) ||
        esFaro(originalRing(rings[0])) ||
        ['-1423.06,1003.84', '-1402.69,938.84'].includes(origen)
      )
        continue
      const medianaEste =
        origen === '186.67,240.36' ? pisosMedianasVillarroel[0].ring :
        origen === '384.52,295.61' ? pisosMedianasVillarroel[1].ring : null
      if (esPlaza(rings[0])) floor(rings, 0.009)
      else if (!medianaEste) losaPorFrentes([...rings, ...huecos(rings[0])], 0.115, paving)
      for (const ring of rings) {
        if (ring[0][0] === -894.24 && ring[0][1] === 1280.22) {
          // Continuidad de la calle peatonal hasta la isleta y la fuente.
          floor(
            [
              [
                [-935.77, 1236.76],
                [-880.73, 1255.2],
                [-890.49, 1282.54],
                [-896.05, 1284.52],
                [-911.25, 1279.57],
                [-904.51, 1258.51],
                [-919.6, 1253.66],
                [-920.09, 1251.88],
                [-926.51, 1249.78],
                [-937.73, 1245.993],
              ],
            ],
            0.147,
            stone.set(0xd4c6b4),
          )
        } else {
          const borde = medianaEste || ring
          kerb(borde)
          if (!centro && !progressive) pendingKerbRings.push(borde)
        }
      }
      continue
    }
    // The gap between the mapped garden and La Plata is a sidewalk, not a row of houses.
    if (rings[0].every(([x, z]) => Math.hypot(x - plaza.x, z - plaza.z) < 62)) continue
    const isleta =
      solarEstacion(originalRing(rings[0])) || esFaro(originalRing(rings[0])) ||
      ['-895.43,1279.13', '-1123.91,1412.63', '-1421.89,1005.34'].includes(originalRing(rings[0])[0].join())
    const seed = 934595 + numeroManzana++ * 6337
    const sorteo = serieManzana(r, rings[0], seed, parcelarFn)
    if (esUnion(originalRing(rings[0]))) continue
    if (esRancheria(originalRing(rings[0]))) {
      floor(rings, 0.123, stone.set(0xd9c9bd))
      continue
    }
    if (!isleta) {
      const huella = centro ? rings.map(centro.contorno) : rings
      const xs = huella[0].map((p) => p[0]),
        zs = huella[0].map((p) => p[1])
      floor(rings, 0.13, stone.set(sueloOeste(originalRing(rings[0])) ?? sueloNoreste(originalRing(rings[0])) ?? 0xb3907a))
      subdivide(rings, inside, cell, seed)
      buildings.push({
        minX: Math.min(...xs),
        maxX: Math.max(...xs),
        minZ: Math.min(...zs),
        maxZ: Math.max(...zs),
        rings: huella,
        rawRings: centro ? null : rings,
      })
    }
    for (const ring of rings)
      ring.forEach((_, i) => {
        const edge = parcelarFn(ring, i)
        if (!edge) return
        const { x, z, u, v, edges } = edge,
          n = edges.length - 1
        if (edge.ochava) {
          const [lot] = centro.surveyedLots(ring, i, edge, Math.round(edge.d * 1561)).lots
          cell(lot.x, lot.z).items.push(lot)
          return
        }
        if (edge.pendingOchava) {
          deferredEdges.push({ ring, i, ochava: true })
          return
        }
        let surveyed
        let seed0 = 0
        const genericSlots = !centro && !isleta && Math.hypot(x, z) > 95 ? [] : null
        for (let j = 0; j < n; j++) {
          const t = (edges[j] + edges[j + 1]) / 2,
            X = x + t * u,
            Z = z + t * v
          const lot = {
            x: X,
            z: Z,
            u,
            v,
            start: j === 0,
            end: j === n - 1,
            width: edges[j + 1] - edges[j],
            ingletes: [j ? 0 : inglete(ring, i), j < n - 1 ? 0 : inglete(ring, i + 1)],
            limites: limitesLote(ring, i, edges[j], edges[j + 1]),
            ...sortearLote(sorteo, ...sitioSorteo(edge, j, X, Z)),
          }
          if (isleta) continue // conservar la serie de semillas del resto de la ciudad
          if (j === 0) {
            seed0 = lot.seed
            if (centro) {
              surveyed = centro.surveyedLots(ring, i, edge, lot.seed)
              if (surveyed) for (const item of surveyed.lots) cell(item.x, item.z).items.push(item)
            }
          }
          if (surveyed && !surveyed.keep(j)) continue
          if (edge.original) Object.assign(lot, edge.original(j))
          dressLot(lot)
          lot.x = X
          lot.z = Z
          // The 1.50 m bevel of the cathedral garden is carried by the iron
          // fence. Do not extrude a separate sliver of shopfront through it.
          if (Math.hypot(X - chaflanCatedral[0], Z - chaflanCatedral[1]) < 0.1) continue
          // The custom corner brick building includes this rear roof on Mier.
          if (Math.hypot(X + 1400.725, Z - 1039.555) < 0.12) continue
          // The three overlapping eaves at this triangular block are replaced
          // by the public baths, retaining wall and exterior steps in juninCorner.
          if (lot.front?.painted === 'terracing' || Math.hypot(X + 1396.95, Z - 920.44) < 0.12)
            continue
          // Evitar superposición sobre las casas de esquina modeladas en juninCorner.
          if (X > -1408 && X < -1390 && Z > 901 && Z < 920) {
            const jx = (X + 1410.72) * 0.6865 - (Z - 932.29) * 0.7271
            const jz = (X + 1410.72) * 0.7271 + (Z - 932.29) * 0.6865
            if (jx > 23.5 && jx < 26.2 && jz > -16.5 && jz < 3.0) continue
          }
          // Low stepped retaining walls behind the Junín stairway.
          if (
            Math.hypot(X + 1425.1, Z - 921.03) < 0.12 ||
            Math.hypot(X + 1427.57, Z - 921.59) < 0.12 ||
            Math.hypot(X + 1407.52, Z - 913.62) < 0.12
          ) {
            lot.h = X < -1420 ? 1.86 : 2.07
            lot.plainRoof = true
            lot.front = { h: lot.h, tile: 7, color: 0xc3b2a3, roof: 'flat', painted: 'terracing' }
          }
          // Low houses on the south-west rim of the plaza del Folklore.
          if (X < -1413 && X > -1470 && Z > 1011 && Z < 1029) {
            lot.h = 3.65
            lot.style = 5
            if (lot.front) lot.front = { h: lot.h, tile: 4, color: 0xdaceab, roof: 'zinc' }
          }
          if (lot.zone === 2) pillars.push(...colonnade(lot))
          if (
            lot.front &&
            lot.m > 1498 &&
            lot.m < 1595 &&
            lot.side < 0 &&
            lot.dist >= 16 &&
            lot.dist < 45
          ) {
            lot.h = Math.min(lot.h, 4.18)
            lot.front = { ...lot.front, tile: 8, warehouse: true, roof: 'zinc', deep: false }
            lot.warehouse = true
          }
          const c = cell(X, Z)
          c.items.push(lot)
          if (genericSlots) genericSlots.push({ j, cell: c, lot })
        }
        if (genericSlots) deferredEdges.push({ ring, i, seed0, slots: genericSlots })
      })
  }
  for (let ring of data.parks) {
    const jardin = pavimentoJardin(ring)
    // El jardín del Colegio Bolívar acaba detrás de su verja.
    if (ring[0][0] === -1091.24 && ring[0][1] === 1437.33)
      ring = ring.map(([x, z]) => {
        const d = Math.max(0, (x + 1049.97) * 0.261 - (z - 1449.48) * 0.9654 + 0.45)
        return [x - 0.261 * d, z + 0.9654 * d]
      })
    if (conBordillo.has(ring[0].join())) {
      const borde = [...ring].reverse()
      kerb(borde)
      if (!centro && !progressive) pendingKerbRings.push(borde)
    }
    if (jardin) floor([ring], 0.123, stone.set(jardin))
    // Los que se midieron verdes son jardín: su suelo se planta.
    if (((jardin >> 8) & 255) > jardin >> 16) {
      const [x, z] = [0, 1].map((k) => ring.reduce((s, p) => s + p[k], 0) / ring.length)
      ;(cell(x, z).paseos ||= []).push((b) => b.verde.parche(ring.map((p) => [p[0], 0.15, p[1]]), { ...mezclaDe(jardin), densidad: 2.4 }))
    }
    else if (!jardin && ring.every(([x, z]) => nearest(x, z).dist > 9))
      floor([ring], 0.06, stone.set(0xaede7e))
    if (Math.hypot(ring[0][0] + 80.71, ring[0][1] - 270.45) < 0.1) continue
    const xs = ring.map((p) => p[0]),
      zs = ring.map((p) => p[1])
    const width = Math.max(...xs) - Math.min(...xs),
      height = Math.max(...zs) - Math.min(...zs)
    for (let i = 0; i < Math.min(65, (width * height) / 58); i++) {
      const x = Math.min(...xs) + r() * width,
        z = Math.min(...zs) + r() * height
      if (inside(x, z, ring) && nearest(x, z).dist > 10) {
        // Conservar la serie de los demás parques al sustituir el arbolado.
        const t = [x, z, 0.65 + r() * 0.75, Math.floor(r() * 9999)]
        if (!jardin) cell(x, z).trees.push(t)
      }
    }
  }
  for (const c of cells.values()) {
    c.hasFront = !!c.inscripciones || !!c.cercanos || c.items.some((w) => w.front)
  }
  const lots = [...cells.values()].flatMap((c) => c.items)
  let ocupado = () => false
  let edgingCentro = null
  if (centro) {
    ocupado = centro.equiparCentro(cell, lots)
  }
  let verde = null
  streetWalls(scene, lots)
  const groundMask = streetSurface(lots, groundMat, walkMat, finish.texture, {
    progressive,
    x: options.focusX ?? 0,
    z: options.focusZ ?? 0,
  })
  for (const m of [material, wallMat, groundMat, walkMat]) softenDistance(m)
  let storeCount = locateStores(lots)
  divideGrade(paving.p, paving.i, paving.u, paving.c)
  const groundWalk = mallaAceras(paving, walkMat)
  groundWalk.castShadow = false
  scene.add(groundWalk)
  if (!progressive && kerbs.p.length) {
    // El caz va a ras de la calzada: si no comparte sus aristas, el suelo lo tapa a trechos.
    divideGrade(kerbs.p, kerbs.i, kerbs.u, kerbs.c)
    const edging = kerbs.mesh(material)
    edging.name = 'Bordillos'
    edging.castShadow = false
    scene.add(edging)
    const sucio = kerbs.cunetas?.malla('Cunetas', -7)
    if (sucio) scene.add(sucio)
  }
  const paint = new Batch()
  streetscape(scene, paint, cylinder, blocked)
  const markings = paint.mesh(material)
  markings.castShadow = false
  scene.add(markings)

  let disposed = false
  let lastX = 1e9,
    lastZ = 1e9
  let hasPendingCells = false
  let needsRebuild = false
  let onChunkReadyCb = null
  const inFlight = new Map()
  let centroApplied = !!centro
  let centroLoading = null
  let groundFinished = !progressive

  function applyCentroGrid(mod) {
    if (centroApplied || disposed || !mod) return
    centro = mod
    centroApplied = true
    const touchedCells = new Set()
    const newSurveyed = []
    if (deferredEdges) {
      for (const entry of deferredEdges) {
        const edge = mod.parcelar(entry.ring, entry.i)
        if (!edge) continue
        if (entry.ochava || edge.ochava) {
          const [lot] = mod.surveyedLots(entry.ring, entry.i, edge, Math.round(edge.d * 1561)).lots
          const c = cell(lot.x, lot.z)
          c.items.push(lot)
          c.hasFront = true
          lots.push(lot)
          newSurveyed.push(lot)
          touchedCells.add(c)
          continue
        }
        const surveyed = mod.surveyedLots(entry.ring, entry.i, edge, entry.seed0)
        if (!surveyed) continue
        for (const s of entry.slots) {
          if (!surveyed.keep(s.j)) {
            const idx = s.cell.items.indexOf(s.lot)
            if (idx >= 0) s.cell.items.splice(idx, 1)
            touchedCells.add(s.cell)
          }
        }
        for (const item of surveyed.lots) {
          const c = cell(item.x, item.z)
          c.items.push(item)
          c.hasFront = true
          lots.push(item)
          newSurveyed.push(item)
          touchedCells.add(c)
        }
      }
      deferredEdges.length = 0
    }
    for (const b of buildings) {
      if (b.rawRings) {
        const huella = b.rawRings.map(mod.contorno)
        const xs = huella[0].map((p) => p[0]),
          zs = huella[0].map((p) => p[1])
        b.minX = Math.min(...xs)
        b.maxX = Math.max(...xs)
        b.minZ = Math.min(...zs)
        b.maxZ = Math.max(...zs)
        b.rings = huella
        b.rawRings = null
      }
    }
    if (pendingKerbRings.length) {
      const kb = new Batch()
      for (const ring of pendingKerbRings) kerb(ring, kb, true)
      pendingKerbRings.length = 0
      if (kb.p.length) {
        divideGrade(kb.p, kb.i, kb.u, kb.c)
        edgingCentro = kb.mesh(material)
        edgingCentro.name = 'Bordillos'
        edgingCentro.castShadow = false
        scene.add(edgingCentro)
        const sucio = kb.cunetas?.malla('Cunetas', -7)
        if (sucio) edgingCentro.add(sucio)
      }
    }
    const prevCounts = new Map()
    for (const c of cells.values()) {
      if (c.group) {
        prevCounts.set(c, (c.equipo?.length || 0) + (c.paseos?.length || 0) + (c.arboles?.length || 0))
      }
    }
    ocupado = mod.equiparCentro(cell, lots)
    for (const [c, prev] of prevCounts) {
      const now = (c.equipo?.length || 0) + (c.paseos?.length || 0) + (c.arboles?.length || 0)
      if (now !== prev) touchedCells.add(c)
    }
    for (const c of cells.values()) {
      if (c.group && (c.sinArboles || c.items.some((w) => w.front?.plaza) || (progressive && c.kerbEdges?.length)))
        touchedCells.add(c)
    }
    for (const c of touchedCells) {
      c.hasFront = !!c.inscripciones || !!c.cercanos || c.items.some((w) => w.front)
      if (c.group) {
        c.dirty = true
        needsRebuild = true
      }
    }
    if (newSurveyed.length) {
      streetWalls(scene, newSurveyed)
      storeCount = locateStores(lots)
    }
    groundMask.finishFull(lots, true)
    groundFinished = true
    onChunkReadyCb?.()
  }

  function ensureCentroGrid() {
    if (centroApplied) return Promise.resolve(centro)
    if (centroLoading) return centroLoading
    centroLoading = loadCentroGrid().then((mod) => {
      centroLoading = null
      if (mod && !disposed) applyCentroGrid(mod)
      return centro
    })
    return centroLoading
  }

  function release(c) {
    if (c.group) {
      scene.remove(c.group)
      c.arboleda?.soltar()
      c.arboleda = null
      c.sinArboles = false
      c.group.children.forEach((m) => m.geometry.dispose())
      c.group = null
      c.details = null
      c.letters = null
      c.panels = null
      c.brotes = null
      c.hojas = null
      c.hierba = null
      c.semillas = null
      c.piel = null
      c.detailsBuilt = false
      c.menudo = null
      c.dirty = false
      c.waitingChunks = null
    }
  }

  function pruneUnusedAtlases() {
    if (!phone) return
    const used = new Set()
    for (const c of cells.values()) {
      if (!c.group) continue
      for (const m of c.group.children) if (m.material) used.add(m.material)
    }
    if (mierMat && !used.has(mierMat)) {
      mierMat.map?.dispose()
      mierMat.dispose()
      mierMat = null
    }
    if (marketMat && !used.has(marketMat)) {
      marketMat.map?.dispose()
      marketMat.dispose()
      marketMat = null
    }
    for (let k = 0; k < frontMats.length; k++) {
      const fm = frontMats[k]
      if (fm && !used.has(fm)) {
        fm.map?.dispose()
        fm.dispose()
        frontMats[k] = null
      }
    }
  }

  function triggerKey(key) {
    let p = null
    if (key === 'mier') p = ensureMier()
    else if (key === 'plazaSur') p = ensurePlazaSur()
    else if (key.startsWith('zone:')) p = ensureZone(Number(key.slice(5)))
    else if (key.startsWith('centro:')) p = centro ? centro.loadCentroChunk(key.slice(7)) : null
    if (!p) return null
    if (!inFlight.has(key)) {
      const wrapped = p
        .then((ok) => {
          inFlight.delete(key)
          if (disposed) return
          let marked = false
          for (const c of cells.values()) {
            if (c.group && c.waitingChunks?.has(key)) {
              c.waitingChunks.delete(key)
              if (ok !== false && c.waitingChunks.size === 0) {
                c.dirty = true
                marked = true
              }
            }
          }
          if (marked) needsRebuild = true
          onChunkReadyCb?.()
        })
        .catch(() => {
          inFlight.delete(key)
        })
      inFlight.set(key, wrapped)
    }
    return inFlight.get(key)
  }

  function requestCellChunks(c) {
    const keys = collectNeededChunks(c, centro)
    if (!keys.length) {
      c.waitingChunks = null
      return []
    }
    c.waitingChunks = new Set(keys)
    const promises = []
    for (const k of keys) {
      const p = triggerKey(k)
      if (p) promises.push(p)
    }
    return promises
  }

  function buildBase(c, deferChunks = false) {
    if (c.dirty) release(c)
    if (c.group) return
    menudoPendiente = true
    if (!deferChunks) {
      requestCellChunks(c)
    } else {
      const keys = collectNeededChunks(c, centro)
      c.waitingChunks = keys.length ? new Set(keys) : null
    }
    const fronts = [null, null, null, null, null],
      mier = new Batch(),
      market = new Batch(),
      walls = new Batch(),
      center = new Batch(),
      b = new Batch(),
      a = new Batch(),
      obra = new Batch()
    // Hasta que llega el centro no hay árboles: la celda se rehace entonces.
    b.arboleda = centro ? new centro.Arboleda(vecinos(c)) : { plantar: () => (c.sinArboles = true) }
    b.reparto = centro?.reparto
    obra.arboleda = b.arboleda
    obra.reparto = b.reparto
    const plantas = (b.semillero = new Batch())
    centro?.abrirNorte(center)
    const enLaderaSocavon = (w) => w.x < -1405 && w.x > -1485 && w.z > 840 && w.z < 895
    for (const w of c.items) {
      if (seAsienta(w)) {
        for (let k = 0; k < 5; k++) fronts[k] ??= new Batch()
        const capas = [b, a, walls, center, mier, market, ...fronts, plantas]
        const marcas = marcarCapas(capas)
        levantar(b, a, fronts, walls, mier, market, center, w, centro)
        asentarPredio(capas, marcas, w)
      } else if (w.front?.nivelar)
        enLadera(w, [b, a, walls, center, plantas, ...(centro ? [b.arboleda] : [])], () =>
          levantar(b, a, fronts, walls, mier, market, center, w, centro))
      else if (enLaderaSocavon(w)) {
        const cota = altitude(w.x, w.z)
        const baseBatches = [b, a, walls, center, plantas]
        const baseStart = baseBatches.map((m) => m.p.length)
        const frontStart = fronts.map((f) => (f ? f.p.length : 0))
        levantar(b, a, fronts, walls, mier, market, center, w, centro)
        baseBatches.forEach((m, i) => nivelarPredio(cota, m.p, baseStart[i]))
        fronts.forEach((f, i) => {
          if (f) nivelarPredio(cota, f.p, frontStart[i])
        })
      } else levantar(b, a, fronts, walls, mier, market, center, w, centro)
    }
    b.sembrar()
    const patios = marcarCapas([b, a]), sueltas = b.p.length / 3
    for (const yard of c.yards) interior(b, a, yard, leaves, cylinder)
    marcarRevoque(b, sueltas)
    divideGrade(b.p, b.i, b.u, b.c, patios[0][1])
    divideGrade(a.p, a.i, a.u, a.c, patios[1][1])
    for (const [x, z, talla] of c.trees) plantar(b, x, z, 5.3 * talla, 'copa')
    if (centro) {
      for (const item of c.equipo || []) centro.mobiliario(b, cylinder, item, leaves)
      const obras = b.p.length / 3
      // Las plantas de esas obras van con las demás de la celda.
      if (c.paseos?.some((q) => q.materia)) obra.jardin = b.verde
      for (const construir of c.paseos || []) construir(construir.materia ? obra : b, cylinder, leaves)
      marcarRevoque(b, obras)
    }
    c.group = new T.Group()
    if (obra.p.length) c.group.add(ajustada(mallaObra(obra)))
    if (centro) {
      for (const arbol of c.arboles || []) plantar(b, ...arbol)
      c.arboleda = b.arboleda
      c.arboleda.muros = null
      c.group.add(c.arboleda)
    }
    centro?.abrirNorte(null)
    if (b.p.length) c.group.add(ajustada(b.mesh(material)))
    if (a.p.length) c.group.add(ajustada(a.mesh(wallMat)))
    if (center.p.length && centro) c.group.add(ajustada(facadeMesh(center)))
    if (market.p.length) {
      const pag = getPagador()
      if (pag) {
        marketMat ??= windowGlass(
          scene,
          finish.finish(
            new T.MeshLambertMaterial({ map: pag.marketAtlas(), side: T.DoubleSide }),
          ),
        )
        c.group.add(ajustada(market.mesh(marketMat)))
      }
    }
    if (mier.p.length && mierMod) {
      mierMat ??= windowGlass(
        scene,
        finish.finish(
          new T.MeshLambertMaterial({ map: mierMod.createMierAtlas(), side: T.DoubleSide }),
        ),
        true,
      )
      c.group.add(ajustada(mier.mesh(mierMat)))
    }
    for (let k = 0; k < 5; k++) {
      if (fronts[k]?.p.length) {
        const mat = getFrontMat(k)
        if (mat) c.group.add(ajustada(fronts[k].mesh(mat)))
      }
    }
    if (walls.p.length) c.group.add(ajustada(walls.mesh(getMasonry())))
    if (b.jardin?.p.length || b.jardin?.cerca.length) {
      verde ??= tomarVerde()
      c.group.add(ajustada(b.jardin.mesh(verde)))
      c.hierba = b.jardin.cerca
      c.hasFront ||= c.hierba.length > 0
    }
    if (progressive && c.kerbEdges?.length) {
      const kb = new Batch()
      for (const [ring, source, idx] of c.kerbEdges) kerbEdge(ring, source, idx, kb, false)
      if (kb.p.length) {
        divideGrade(kb.p, kb.i, kb.u, kb.c)
        const km = kb.mesh(material)
        km.name = 'Bordillos'
        km.castShadow = false
        c.group.add(km)
        const sucio = kb.cunetas?.malla('Cunetas', -7)
        if (sucio) c.group.add(ajustada(sucio))
      }
    }
    scene.add(c.group)
  }

  function buildDetails(c) {
    if (!c.group || c.detailsBuilt || !c.hasFront) return
    const detail = new Batch(),
      signs = new Batch(),
      close = new Batch()
    const texto = getLettering().texto
    centro?.abrirNorte(close)
    for (const dibujar of c.inscripciones || []) dibujar(signs, texto)
    const piel = abrirPiel()
    for (const construir of c.cercanos || []) construir(detail, cylinder, leaves)
    const plantas = (detail.semillero = new Batch())
    marcarRevoque(detail, 0)
    const capas = [detail, close, signs, plantas, piel]
    for (const w of c.items) {
      const marcas = seAsienta(w) && marcarCapas(capas)
      const n = detail.p.length / 3, m = close.p.length / 3
      const revocar = () => marcarRevoque(detail, n, close, m, w.front.color, w.front.plaza || w.h > 10)
      if (w.front?.plaza) {
        if (plazaSurMod && centro)
          plazaSurMod.plazaSur(centro.alzado(w, detail, close, signs, texto), true)
        revocar()
      } else if (w.front?.calle) {
        if (centro) {
          const g = centro.alzado(w, detail, close, signs, texto)
          const vestir = () => {
            centro.calleCentro(g, true)
            revocar()
          }
          if (w.front.nivelar) enLadera(w, capas, vestir)
          else vestir()
        }
      } else if (w.front) {
        if (w.x < -1405 && w.x > -1485 && w.z > 840 && w.z < 895) {
          const cota = altitude(w.x, w.z)
          const d0 = detail.p.length
          const s0 = signs.p.length
          relief(detail, w, signs, texto)
          nivelarPredio(cota, detail.p, d0)
          nivelarPredio(cota, signs.p, s0)
        } else relief(detail, w, signs, texto)
        if (w.shops) shopLettering(signs, detail, w, texto)
        revocar()
      }
      if (marcas) asentarPredio(capas, marcas, w)
    }
    detail.sembrar()
    centro?.abrirNorte(null)
    c.piel = cerrarPiel(piel)
    if (c.piel) c.group.add(ajustada(c.piel))
    if (close.p.length && centro) {
      // Paños pegados al muro: su sombra sería la del propio muro.
      c.panels = ajustada(facadeMesh(close))
      c.panels.castShadow = false
      c.group.add(c.panels)
    }
    if (signs.p.length) {
      c.letters = ajustada(signs.mesh(getLettering().mat))
      c.letters.castShadow = false
      c.group.add(c.letters)
    }
    if (detail.jardin?.p.length) {
      verde ??= tomarVerde()
      c.brotes = ajustada(detail.jardin.mesh(verde))
      c.group.add(c.brotes)
    }
    c.semillas = (c.hierba || []).concat(detail.jardin?.cerca || [])
    if (detail.p.length) {
      c.details = ajustada(detail.mesh(material))
      c.group.add(c.details)
    }
    c.detailsBuilt = true
  }

  // La hierba suelta y las hojas menudas pesan más que la propia mata: sólo se
  // siembran en las celdas de alrededor y se retiran al alejarse.
  function brotar(c, d) {
    if (!c.semillas?.length) return
    if (!c.hojas && d < hojasDist) {
      const cerca = new Batch()
      for (const sembrar of c.semillas) sembrar(cerca.verde)
      verde ??= tomarVerde()
      c.hojas = ajustada(cerca.jardin.mesh(verde))
      c.group.add(c.hojas)
    } else if (c.hojas && d > hojasDist + 22) {
      c.group.remove(c.hojas)
      c.hojas.geometry.dispose()
      c.hojas = null
    }
  }

  function releaseDetails(c) {
    if (!c.group || !c.detailsBuilt) return
    c.semillas = null
    for (const key of ['details', 'panels', 'letters', 'brotes', 'hojas', 'piel']) {
      if (c[key]) {
        c.group.remove(c[key])
        c[key].geometry.dispose()
        c[key] = null
      }
    }
    c.detailsBuilt = false
  }

  // Tercer nivel de detalle, por cuartos de celda: lo que sólo se distingue
  // desde la acera de enfrente. Lo aportan los estilos con .menudo(alzado) y
  // los puestos anotados en c.menudos como [x, z, dibujar]. Con todo = false
  // hace un cuarto por fotograma.
  let menudoMat = null
  let menudoX = 1e9, menudoZ = 1e9, menudoPendiente = false
  function buildMenudo(x, z, todo) {
    if (!centro || (!menudoPendiente && Math.hypot(menudoX - x, menudoZ - z) < 4)) return
    menudoX = x
    menudoZ = z
    menudoPendiente = false
    for (const c of cells.values()) {
      if (!c.group || Math.abs(c.x - x) > 160 || Math.abs(c.z - z) > 160) continue
      c.menudo ??= [null, null, null, null]
      for (let k = 0; k < 4; k++) {
        const este = k & 1, sur = k >> 1
        const d = Math.hypot(c.x + (este ? 23 : -23) - x, c.z + (sur ? 23 : -23) - z)
        if (d > menudoDist + 22 && c.menudo[k]) {
          if (c.menudo[k].geometry) {
            c.group.remove(c.menudo[k])
            c.menudo[k].geometry.dispose()
          }
          c.menudo[k] = null
        }
        if (d > menudoDist || c.menudo[k]) continue
        if (menudoPendiente) continue
        const fino = new Batch(), capas = [fino]
        const toca = (px, pz) => px >= c.x === !!este && pz >= c.z === !!sur
        for (const [px, pz, dibujar] of c.menudos || []) if (toca(px, pz)) dibujar(fino, cylinder, leaves)
        for (const w of c.items) {
          if (w.zone === 0 && w.front?.study >= 0 && toca(w.x, w.z)) {
            const marcas = seAsienta(w) && marcarCapas(capas)
            centro.tiendasAvenida(w, fino)
            if (marcas) asentarPredio(capas, marcas, w)
            continue
          }
          if (w.front?.flowerAvenue && toca(w.x, w.z)) centro.floresSeis(w, fino)
          const mercado = (w.front?.pagador || w.front?.feria) && getPagador()
          if (!(w.front?.calle || mercado) || !toca(w.x, w.z)) continue
          const marcas = seAsienta(w) && marcarCapas(capas), g = centro.alzado(w, fino)
          if (mercado) {
            mercado.marketGoods(w, g)
            if (marcas) asentarPredio(capas, marcas, w)
            continue
          }
          if (w.front.nivelar) enLadera(w, capas, () => centro.menudoCentro(g))
          else centro.menudoCentro(g)
          if (marcas) asentarPredio(capas, marcas, w)
        }
        c.menudo[k] = true
        if (!fino.p.length) continue
        const malla = ajustada(fino.mesh((menudoMat ??= conMateria(acabadoGenero(), finish.texture))))
        malla.name = 'Menudo'
        malla.castShadow = false
        c.group.add((c.menudo[k] = malla))
        if (!todo) menudoPendiente = true
      }
    }
  }

  function updateVisibility(c, d) {
    if (phone && c.detailsBuilt && d > detailReleaseDist) {
      releaseDetails(c)
      return
    }
    if (c.details) c.details.visible = d < detailVis
    if (c.panels) c.panels.visible = d < detailVis
    if (c.brotes) c.brotes.visible = d < detailVis
    brotar(c, d)
    if (c.piel) c.piel.visible = d < detailVis * 0.45
    if (c.letters) c.letters.visible = d < letterVis
  }

  function preloadAt(x, z) {
    const promises = []
    if (!centroApplied) {
      promises.push(ensureCentroGrid())
    }
    const seen = new Set()
    for (const c of cells.values()) {
      if (Math.hypot(c.x - x, c.z - z) > buildDist) continue
      const keys = collectNeededChunks(c, centro)
      if (keys.length && c.group) {
        c.waitingChunks ??= new Set()
        for (const k of keys) c.waitingChunks.add(k)
      }
      for (const k of keys) {
        if (seen.has(k)) continue
        seen.add(k)
        const p = triggerKey(k)
        if (p) promises.push(p)
      }
    }
    return promises.length ? Promise.all(promises) : Promise.resolve()
  }

  // In non-progressive (synchronous test) mode, kick off background preloading
  // of all district chunks without mutating the scene outside update().
  if (!progressive) {
    preloadAllZones()
    ensureMier()
    ensurePlazaSur()
    centro?.preloadAllCentro()
  }

  let juegosAntiguos
  function update(x, z, updateOptions = {}) {
    if (disposed) return
    const mostrarJuegos = centro && updateOptions.aligned && Math.hypot(x + 126, z - 164) < 245
    if (mostrarJuegos && !juegosAntiguos) {
      juegosAntiguos = centro.juegosVillarroel()
      buildBase(juegosAntiguos)
      juegosAntiguos.group.name = 'Juegos de Villarroel'
    }
    if (juegosAntiguos) juegosAntiguos.group.visible = !!mostrarJuegos
    if (updateOptions.onChunkReady) onChunkReadyCb = updateOptions.onChunkReady

    if (!progressive) {
      const moved = Math.hypot(lastX - x, lastZ - z)
      if (moved < 10 && !needsRebuild) return
      lastX = x
      lastZ = z
      needsRebuild = false
      for (const c of cells.values()) {
        const d = Math.hypot(c.x - x, c.z - z)
        if (d > 346) release(c)
        else if (d < 308) {
          buildBase(c)
          if (d < 158) buildDetails(c)
          updateVisibility(c, d)
        }
      }
      menudoPendiente = true
      buildMenudo(x, z, true)
      return
    }

    const firstFrame = !!updateOptions.firstFrame
    const urgent = !!updateOptions.urgent
    if (!firstFrame) buildMenudo(x, z, false)
    const budgetMs = updateOptions.budgetMs ?? 6
    const moved = Math.hypot(lastX - x, lastZ - z)
    const isJump = moved > 80 && lastX < 1e8

    if (!firstFrame && !centroApplied) {
      ensureCentroGrid()
      if (!urgent) return
    }
    if (!firstFrame && !groundFinished && centroApplied) {
      groundMask.finishFull(lots, true)
      groundFinished = true
    } else if (urgent && !groundFinished) {
      groundMask.finishFull(lots, centroApplied)
      if (centroApplied) groundFinished = true
    }

    if (!firstFrame && !urgent && !hasPendingCells && !needsRebuild && moved < 6) {
      return
    }
    lastX = x
    lastZ = z
    needsRebuild = false

    let fx = updateOptions.forwardX ?? 0
    let fz = updateOptions.forwardZ ?? 0
    const flen = Math.hypot(fx, fz)
    if (flen > 1e-4) {
      fx /= flen
      fz /= flen
    } else {
      fx = 0
      fz = 0
    }

    const queue = []
    let releasedAny = false
    for (const c of cells.values()) {
      const d = Math.hypot(c.x - x, c.z - z)
      if (d > releaseDist) {
        if (c.group) releasedAny = true
        release(c)
        continue
      }
      if (d > buildDist) continue
      if (c.group && !c.dirty) {
        updateVisibility(c, d)
        if (!firstFrame && c.waitingChunks?.size) {
          for (const k of c.waitingChunks) triggerKey(k)
        }
        if (d >= detailDist || c.detailsBuilt || !c.hasFront) continue
      }
      const dot = flen > 1e-4 && d > 1 ? ((c.x - x) * fx + (c.z - z) * fz) / d : 0
      const score = d * (1 - 0.35 * dot)
      queue.push({ c, d, dot, score })
    }
    if (releasedAny) pruneUnusedAtlases()

    if (!queue.length) {
      hasPendingCells = false
      return
    }

    queue.sort((a, b) => a.score - b.score)

    if (firstFrame) {
      let remaining = 0
      for (const item of queue) {
        const { c, d, dot } = item
        const immediate = d < (phone ? 120 : 145) && (d < 62 || flen <= 1e-4 || dot > 0.08)
        if (immediate) {
          buildBase(c, true)
          if (d < detailDist && !c.detailsBuilt && c.hasFront) buildDetails(c)
          updateVisibility(c, d)
        } else {
          remaining++
        }
      }
      hasPendingCells = remaining > 0
      return
    }

    if (urgent || isJump) {
      preloadAt(x, z)
      const t0 = performance.now()
      let built = 0
      for (const item of queue) {
        const { c, d } = item
        if (d < (phone ? 125 : 165) || performance.now() - t0 < budgetMs) {
          buildBase(c)
          if (d < detailDist && !c.detailsBuilt && c.hasFront) buildDetails(c)
          updateVisibility(c, d)
          built++
        } else {
          break
        }
      }
      hasPendingCells = built < queue.length
      return
    }

    // Normal progressive streaming frame: build highest-priority cells within
    // the frame budget and trigger async chunks only for near cells (<= 175m)
    // or cells actually being built, avoiding distant chunk storms on boot.
    const t0 = performance.now()
    let built = 0
    for (const { c, d } of queue) {
      if (built > 0 && performance.now() - t0 >= budgetMs) break
      buildBase(c)
      if (d < detailDist && !c.detailsBuilt && c.hasFront) buildDetails(c)
      updateVisibility(c, d)
      built++
    }
    hasPendingCells = built < queue.length
  }

  function hasPending() {
    return hasPendingCells || needsRebuild || inFlight.size > 0 || !centroApplied
  }

  function blocked(x, z) {
    if (muroVillarroel(x, z) || muroCochabamba(x, z) || ocupado(x, z)) return true
    if (
      x < -1030 &&
      x > -1150 &&
      pillars.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < (p.r + 0.17) ** 2)
    )
      return true
    if (x < -394 && x > -500 && z > 1390 && z < 1450) {
      const { meter, dist } = nearest(x, z)
      if (meter > 1503 && meter < 1594) {
        const p = sample(meter)
        if (dist > (z < p.z ? 5.3 : 3.8) && dist < 13) return true
      }
    }
    for (const b of buildings) {
      if (x < b.minX || x > b.maxX || z < b.minZ || z > b.maxZ) continue
      if (inside(x, z, b.rings[0]) && !b.rings.slice(1).some((r) => inside(x, z, r)) && !enJardinAnglo(x, z)) return true
    }
    return false
  }

  return {
    get storeCount() {
      return storeCount
    },
    update,
    hasPending,
    preloadAt,
    ensureCentroGrid,
    zonaPaseo: (x, z, dist) => (centro ? centro.zonaPaseo(x, z, dist) : dist <= 240),
    blocked,
    dispose() {
      disposed = true
      inFlight.clear()
      hasPendingCells = false
      needsRebuild = false
      onChunkReadyCb = null
      if (juegosAntiguos) release(juegosAntiguos)
      for (const c of cells.values()) release(c)
      if (edgingCentro) {
        scene.remove(edgingCentro)
        edgingCentro.traverse((m) => m.geometry.dispose())
        edgingCentro = null
      }
      soltarVerde(verde)
      masonry?.map.dispose()
      masonry?.dispose()
      wallMat.map.dispose()
      wallMat.dispose()
      finish.dispose()
      lettering?.dispose()
      groundMask.dispose()
      centerMat?.map.dispose()
      centerMat?.dispose()
      mierMat?.map.dispose()
      mierMat?.dispose()
      marketMat?.map.dispose()
      marketMat?.dispose()
      for (const mat of frontMats) {
        mat?.map.dispose()
        mat?.dispose()
      }
    },
  }
}
