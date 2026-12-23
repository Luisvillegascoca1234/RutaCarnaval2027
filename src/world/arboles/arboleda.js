import * as T from 'three'
import { antesDelCuadro } from '../antesDelCuadro'
import { isPhone } from '../gpuMemory'
import { altitude } from '../grade'
import { ESPECIES, modelo } from './especies'
import { ESCALA, NIVELES } from './esqueleto'
import { materialArboles } from './material'

// Todos los árboles de la escena, sean de una celda, de la plaza o de un
// patio, se reparten en cada cuadro entre las mismas mallas instanciadas:
// una por modelo y nivel de detalle. Aquí no se guarda geometría propia.
const { min, max, hypot, floor, PI } = Math
const vivas = new Set()
let bosque = null

const revoltijo = (x, z) => {
  let n = (Math.round(x * 100) * 73856093) ^ (Math.round(z * 100) * 19349663)
  return () => {
    n = Math.imul(n ^ (n >>> 15), 2246822519) + 0x6d2b79f5 | 0
    return ((n ^ (n >>> 13)) >>> 0) / 4294967296
  }
}

// Proporción de pies encalados y matiz de cada especie: [cal, desde, hasta].
const RASGOS = {
  olmo: [0.72, 0.1, 0.95], olmoAlto: [0.8, 0.1, 0.8], mocho: [0.55, 0.4, 1], varal: [0, 0.3, 0.9],
  pino: [0.75, 0.05, 0.5], pinoAncho: [0.8, 0.05, 0.55], pinoAlto: [0.7, 0.05, 0.5], cipres: [0.6, 0.1, 0.7], cono: [0, 0.05, 0.4], kiswara: [0.12, 0.2, 0.8],
  frondoso: [0.85, 0, 0.75], bola: [0.9, 0.1, 0.6], palmera: [0, 0.4, 0.6], palma: [0, 0.3, 0.6],
}
const matriz = new T.Matrix4(), lugar = new T.Vector3(), giro = new T.Quaternion(), talla = new T.Vector3(), eje = new T.Vector3(0, 1, 0)

// Una arboleda cuelga de su grupo como cualquier objeto. p, i, u y c siguen
// la forma de los lotes de fachada para que grade.js pueda asentarla.
export class Arboleda extends T.Object3D {
  // muros: predios de la zona, para que ninguna copa atraviese una fachada.
  constructor(muros) {
    super()
    this.muros = muros
    this.name = 'Arboleda'
    this.p = []
    this.i = []
    this.u = []
    this.c = []
    this.pies = []
    this.listos = 0
    vivas.add(this)
    antesDelCuadro.add(repartir)
  }
  plantar(x, y, z, h, especie, { cal, semilla = 0, ancho = 1, radio, giro } = {}) {
    if (!ESPECIES[especie]) throw new Error('Especie de árbol desconocida: ' + especie)
    this.p.push(x, y, z)
    this.pies.push({ h, especie, cal, semilla, ancho, copa: radio, giro, muro: this.muros && muroCercano(this.muros, x, z) })
  }
  soltar() {
    vivas.delete(this)
    this.removeFromParent()
    if (!vivas.size) liberar()
    else if (bosque) bosque.cambio = true
  }
}

// Fachada que el árbol tiene detrás: rumbo de salida [nx, nz], distancia y alto.
function muroCercano(predios, x, z) {
  let mejor = null
  for (const { x: X, z: Z, u, v, width, h, front } of predios) {
    const dx = x - X, dz = z - Z
    if (dx * dx + dz * dz > 900 || Math.abs(dx * u + dz * v) > width / 2 + 0.8) continue
    const d = dx * v - dz * u + (front?.retiro || 0)
    if (d > 0 && d < 4.5 && !(mejor && mejor.d < d)) mejor = { nx: v, nz: -u, d, h: front?.h ?? h }
  }
  return mejor
}
// Los árboles de acera se podan por el lado de la casa y se vencen hacia la
// calzada: e es la matriz del árbol, r el radio de su copa y h su altura.
function apartar(e, { nx, nz, d, h: muro }, r, h) {
  if (muro < h * 0.4) return
  const sobra = r - (d - 0.35)
  if (sobra <= 0) return
  const vence = min(0.1, sobra / (h * 1.3)), k = max(0.42, 1 - max(0, sobra - vence * h * 0.65) / r)
  for (let i = 0; i < 12; i += 4) {
    const s = (k - 1) * (e[i] * nx + e[i + 2] * nz) + vence * e[i + 1]
    e[i] += nx * s
    e[i + 2] += nz * s
  }
}

function preparar(a) {
  a.updateWorldMatrix(true, false)
  const m = a.matrixWorld.elements
  if (a.listos === a.pies.length && a.huella === m[12] + m[14] * 7 + m[0] * 13) return false
  a.huella = m[12] + m[14] * 7 + m[0] * 13
  a.pies.forEach((q, k) => {
    lugar.set(a.p[3 * k], a.p[3 * k + 1], a.p[3 * k + 2]).applyMatrix4(a.matrixWorld)
    const { x, y, z } = lugar, r = revoltijo(x + q.semilla, z), especie = ESPECIES[q.especie]
    const [cal, m0, m1] = RASGOS[q.especie]
    q.modelo = floor(r() * especie.pies.length)
    const vuelta = q.giro ?? r() * 2 * PI, oval = 0.93 + 0.14 * r()
    let grueso = q.ancho * (0.92 + 0.16 * r())
    // Una copa medida en la foto manda sobre la proporción de la especie.
    if (q.copa) {
      const mod = modelo(q.especie, q.modelo, isPhone() ? 0.6 : 1)
      grueso = min(1.5, max(0.55, q.copa / (mod.radio * (q.h / mod.alto) ** 0.86)))
    }
    q.x = x
    q.y = y
    q.z = z
    q.cota = altitude(x, z)
    q.alto = q.h
    giro.setFromAxisAngle(eje, vuelta)
    // Lejos no se distinguen los ejemplares: comparten modelo y llamada de dibujo.
    q.formas = [q.modelo, 0, 0].map((i) => {
      const mod = modelo(q.especie, i, isPhone() ? 0.6 : 1), s = q.h / mod.alto
      // La altura se respeta. La copa engorda algo menos de lo que crece.
      const a0 = s ** 0.86 * grueso, a1 = a0 * oval
      if (i === q.modelo) q.radio = max(q.h * 0.5, mod.radio * max(a0, a1)) * 1.12
      const e = matriz.compose(lugar, giro, talla.set(a0 * ESCALA, s * ESCALA, a1 * ESCALA)).toArray()
      if (q.muro) apartar(e, q.muro, mod.radio * max(a0, a1), q.h)
      return { i, clave: q.especie + i, matriz: e }
    })
    const pintado = q.cal === undefined ? r() < cal : q.cal
    const matiz = m0 + (m1 - m0) * r(), claro = 0.84 + 0.3 * r()
    q.tinte = floor(matiz * 100) + claro * 0.5
    q.altoCal = pintado ? (typeof q.cal === 'number' ? q.cal : min(1.4, 0.7 + 0.09 * q.h + 0.34 * r())) : 0
  })
  a.listos = a.pies.length
  return true
}

const porCercania = (a, b) => a.lejos - b.lejos
function visibleEn(o, escena) {
  for (; o; o = o.parent) {
    if (o === escena) return true
    if (!o.visible) return false
  }
  return false
}

const VACIO = 16
function malla(geometria, material) {
  const m = new T.InstancedMesh(geometria, material, VACIO)
  m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(VACIO * 3), 3)
  m.frustumCulled = false
  m.castShadow = false
  m.receiveShadow = true
  m.matrixAutoUpdate = false
  // Tras los edificios, que tapan muchas copas y ahorran pintarlas.
  m.renderOrder = 1
  m.name = 'Árboles'
  return m
}
// Escribe seguidos los que ve la cámara y los que sólo hacen falta al cristal.
function llenar(m, nivel, vistos, otros) {
  const n = vistos.length + otros.length
  if (n > m.instanceMatrix.count) {
    let cabe = m.instanceMatrix.count
    while (cabe < n) cabe *= 2
    m.dispose()
    m.instanceMatrix = new T.InstancedBufferAttribute(new Float32Array(cabe * 16), 16)
    m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(cabe * 3), 3)
  }
  const a = m.instanceMatrix.array, c = m.instanceColor.array
  for (let i = 0; i < n; i++) {
    const q = i < vistos.length ? vistos[i] : otros[i - vistos.length]
    a.set(q.formas[nivel].matriz, i * 16)
    c[3 * i] = q.tinte
    c[3 * i + 1] = q.altoCal
    c[3 * i + 2] = q.parte
  }
  subir(m.instanceMatrix, n)
  subir(m.instanceColor, n)
}
function subir(b, n) {
  b.clearUpdateRanges()
  b.addUpdateRange(0, n * b.itemSize)
  b.needsUpdate = true
}

function crear(escena) {
  const material = materialArboles()
  bosque = { escena, material, claves: new Map(), cambio: true, camara: null, donde: new T.Vector3(Infinity), hacia: new T.Quaternion(), lente: 0, firma: 0, grupo: new T.Group() }
  bosque.grupo.name = 'Árboles de la ciudad'
  escena.add(bosque.grupo)
}
function juego(q, nivel) {
  const { i, clave } = q.formas[nivel]
  let j = bosque.claves.get(clave)
  if (j) return j
  const mod = modelo(q.especie, i)
  j = { listas: NIVELES.map(() => [[], []]), sombra: [], mallas: mod.niveles.map((g) => malla(g, bosque.material)), modelo: mod }
  for (const m of j.mallas) {
    // La cámara del cristal también necesita los árboles que no se ven de frente.
    m.onBeforeRender = (_, __, camara) => (m.count = camara === bosque.camara ? m.userData.vistos : m.userData.todos)
    bosque.grupo.add(m)
  }
  // Malla que sólo existe para el mapa de sombras.
  const s = malla(mod.niveles[1], bosque.material)
  s.castShadow = true
  s.receiveShadow = false
  s.onBeforeRender = () => (s.count = 0)
  s.onBeforeShadow = () => (s.count = s.userData.todos)
  j.mallaSombra = s
  bosque.grupo.add(s)
  bosque.claves.set(clave, j)
  return j
}

const conjunto = new T.Matrix4(), campo = new T.Frustum(), esfera = new T.Sphere(), activas = [], ninguno = []
const FIN = 330, CERCA = 130, SOMBRA = 55
// El reparto sólo se rehace al andar PASO metros o girar unos dos grados. La
// holgura cubre lo que asoma por el borde de la pantalla entre dos repartos.
const PASO = 0.4, GIRO = 0.99985, HOLGURA = 0.055

function repartir(escena, camara) {
  let cambio = false, firma = 0
  activas.length = 0
  for (const a of vivas) {
    if (!a.pies.length || !visibleEn(a, escena)) continue
    if (preparar(a)) cambio = true
    activas.push(a)
    firma += a.id * a.pies.length + 1
  }
  if (!bosque) {
    if (!activas.length) return
    crear(escena)
  }
  if (bosque.escena !== escena) {
    if (!activas.length) return
    escena.add(bosque.grupo)
    bosque.escena = escena
  }
  const lente = camara.projectionMatrix.elements[0] + camara.projectionMatrix.elements[5] * 7
  if (!cambio && !bosque.cambio && bosque.firma === firma && bosque.camara === camara && bosque.lente === lente
    && bosque.donde.distanceToSquared(camara.position) < PASO * PASO && Math.abs(bosque.hacia.dot(camara.quaternion)) > GIRO) return
  bosque.cambio = false
  bosque.firma = firma
  bosque.camara = camara
  bosque.lente = lente
  bosque.donde.copy(camara.position)
  bosque.hacia.copy(camara.quaternion)
  camara.updateMatrixWorld()
  campo.setFromProjectionMatrix(conjunto.multiplyMatrices(camara.projectionMatrix, camara.matrixWorldInverse))
  const { x: cx, y: cy, z: cz } = camara.position, nivelCamara = altitude(cx, cz), pleno = isPhone() ? 9 : 14
  for (const j of bosque.claves.values()) {
    for (const l of j.listas) l[0].length = l[1].length = 0
    j.sombra.length = 0
  }
  for (const a of activas) for (const q of a.pies) {
    const plano = hypot(q.x - cx, q.z - cz)
    if (plano > FIN) continue
    const y = q.y + q.cota - nivelCamara
    const d = hypot(plano, max(0, cy - y - q.alto * 0.6, y - cy))
    esfera.center.set(q.x, y + q.alto * 0.5, q.z)
    esfera.radius = q.radio + PASO + d * HOLGURA
    const visto = campo.intersectsSphere(esfera)
    if (plano < SOMBRA) juego(q, 1).sombra.push(q)
    if (!visto && plano > CERCA) continue
    const parte = q.parte = min(1, max(0.05, ((pleno * (q.alto / 6) ** 0.5) / max(d - q.radio * 0.5, 0.1)) ** 1.1))
    let n = NIVELES.length - 1
    while (n && NIVELES[n] < min(0.9, parte * 1.17)) n--
    q.lejos = d
    juego(q, n).listas[n][visto ? 0 : 1].push(q)
  }
  for (const j of bosque.claves.values()) {
    for (let n = 0; n < NIVELES.length; n++) {
      const [vistos, otros] = j.listas[n], m = j.mallas[n], total = vistos.length + otros.length
      m.visible = total > 0
      if (!total) continue
      m.userData.vistos = m.count = vistos.length
      m.userData.todos = total
      llenar(m, n, vistos.sort(porCercania), otros)
    }
    const s = j.mallaSombra
    s.visible = j.sombra.length > 0
    if (s.visible) {
      s.userData.todos = j.sombra.length
      llenar(s, 1, j.sombra, ninguno)
    }
  }
}

function liberar() {
  antesDelCuadro.delete(repartir)
  if (!bosque) return
  for (const j of bosque.claves.values()) {
    for (const m of [...j.mallas, j.mallaSombra]) m.dispose()
    for (const g of j.modelo.niveles) g.dispose()
  }
  bosque.grupo.removeFromParent()
  bosque.material.map.dispose()
  bosque.material.dispose()
  bosque = null
}

// Medidas para las herramientas de revisión.
export const recuentoArboles = () => ({
  arboledas: vivas.size,
  pies: [...vivas].flatMap((a) => a.pies),
  modelos: bosque ? [...bosque.claves].map(([k, j]) => [k, j.modelo.vertices, ...j.modelo.triangulos]) : [],
})
