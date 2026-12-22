import * as T from 'three'
import relieve from './relieve.js'
import relieveSur from './relieveSur.js'
import relieveOeste from './relieveOeste.js'
import relieveLadera from './relieveLadera.js'
import relieveCuestas from './relieveCuestas.js'
import relieveCalles from './relieveCalles.js'
import cuestaPagador from './cuestaPagador.js'

// Subida desde Presidente Montes hasta Petot. El cambio de rasante sigue
// los cruces de las manzanas. Pendiente inferida de las vistas de Mier y
// Bolívar, no una nivelación topográfica. La Cívica tiene su propia rampa.
const A = 0.958,
  B = 0.287,
  end = 368,
  slope = 0.066,
  escStart = 356,
  escSpan = 48,
  escSlope = 0.145,
  plazaStart = 404,
  plazaSpan = 44,
  plazaSlope = 0.036
export const uphill = (x, z) => -A * (x + 1040) - B * (z - 1131)
// Relieve del centro, la Ranchería, el parque Avaroa y Conchupata.
// relieve.js guarda, en centímetros, lo que hay que sumar a la rasante
// anterior en cada nudo de una malla girada con las calles de la ruta.
// Procede de tres modelos de elevación abiertos (Copernicus GLO-30,
// ALOS AW3D30 y NASADEM) y de los perfiles de cada calle. Se regenera
// con scripts/relieve.py. JS y el shader interpolan los mismos triángulos.
// relieveSur.js continúa la malla hasta el hospital y la calle Santa Bárbara.
// relieveOeste.js la ensancha por los barrios del cerro y relieveLadera.js
// por la ladera sin manzanas. relieveCuestas.js levanta la loma de Aldana, La
// Plata y Soria Galvarro, que las dos primeras dejaban en el llano,
// y relieveCalles.js nivela de acera a acera las calles que cruzan la ladera.
const { paso, t0 } = relieve
const este = cuestaPagador.este || 0
const s0 = relieve.s0 - este * paso
const columnas = relieveOeste.columnas + este
const filas = [...relieve.filas, ...relieveSur]
const ultimaS = columnas - 1, ultimaT = filas.length - 1
const nudos = new Float32Array(columnas * filas.length)
filas.forEach((fila, j) => fila.forEach((cm, i) => (nudos[j * columnas + i + este] = cm / 100)))
const alza = new Float32Array(nudos.length), manzanas = new Float32Array(nudos.length)
relieveOeste.filas.forEach((fila, j) => fila.forEach((cm, i) => {
  const k = (j + relieveOeste.fila) * columnas + i + relieveOeste.columna + este
  nudos[k] += alza[k] = cm / 100
  manzanas[k] = relieveOeste.manzanas[j][i] / 9
}))
const ladera = new Float32Array(nudos.length)
relieveLadera.filas.forEach((fila, j) => fila.match(/../g).forEach((par, i) => {
  const k = (j + relieveLadera.fila) * columnas + i + relieveLadera.columna + este
  ladera[k] = (parseInt(par, 36) - 648) / 10
  nudos[k] += ladera[k]
  alza[k] += ladera[k]
}))
const cuestas = new Float32Array(nudos.length)
relieveCuestas.filas.forEach((fila, j) => fila.match(/../g).forEach((par, i) => {
  const k = (j + relieveCuestas.fila) * columnas + i + relieveCuestas.columna + este
  nudos[k] += cuestas[k] = parseInt(par, 36) / 50
}))
const calles = new Float32Array(nudos.length)
relieveCalles.filas.forEach((fila, j) => fila.match(/../g).forEach((par, i) => {
  const k = (j + relieveCalles.fila) * columnas + i + relieveCalles.columna + este
  nudos[k] += calles[k] = (parseInt(par, 36) - 648) / 50
}))
const pagador = new Float32Array(nudos.length)
cuestaPagador.filas.forEach((fila, j) => fila.forEach((cm, i) => {
  const k = (j + cuestaPagador.fila) * columnas + i + cuestaPagador.columna
  nudos[k] += pagador[k] = cm / 100
}))
// Coordenadas en pasos de la malla. a crece cuesta arriba y b hacia el sur.
const mallaA = (x, z) => (uphill(x, z) - s0) / paso
const mallaB = (x, z) => (-B * (x + 1040) + A * (z - 1131) - t0) / paso
function enMalla(valores, x, z) {
  const a = mallaA(x, z), b = mallaB(x, z)
  if (!(a > 0 && b > 0 && a < ultimaS && b < ultimaT)) return 0
  const i = Math.floor(a), j = Math.floor(b), k = i + j * columnas
  const f = a - i, g = b - j
  return f + g <= 1
    ? valores[k] * (1 - f - g) + valores[k + 1] * f + valores[k + columnas] * g
    : valores[k + columnas + 1] * (f + g - 1) + valores[k + 1] * (1 - g) + valores[k + columnas] * (1 - f)
}
const incremento = (x, z) => enMalla(nudos, x, z)
// Lo que relieveLadera.js cambia el suelo en un punto.
export const alzaLadera = (x, z) => enMalla(ladera, x, z)
// Lo que relieveCalles.js mueve el suelo en un punto.
export const alzaCalles = (x, z) => enMalla(calles, x, z)
// Lo que cuestaPagador.js levanta Pagador y sus cruces al sur de la FNI.
export const alzaPagador = (x, z) => enMalla(pagador, x, z)
// La manzana del hospital sube en bloque: alzaHospital en todos sus puntos.
export const alzaHospital = relieveCuestas.hospital
// Lo que relieveCuestas.js levanta la calle en un punto.
export const alzaCuestas = (x, z) => enMalla(cuestas, x, z)
// Lo que las dos capas del oeste levantan la rasante, y la parte del cerro
// de hill.js que queda sobre ella: ninguna donde hay calles y manzanas.
export const alzaOeste = (x, z) => enMalla(alza, x, z)
export function descontarAlza(mesh) {
  mesh.updateWorldMatrix(true, false)
  const p = mesh.geometry.attributes.position, v = new T.Vector3()
  for (let k = 0; k < p.count; k++) {
    v.fromBufferAttribute(p, k).applyMatrix4(mesh.matrixWorld)
    p.setY(k, p.getY(k) - alzaOeste(v.x, v.z))
  }
  return mesh
}
export const cerroLibre = (x, z) => 1 - enMalla(manzanas, x, z)
// Suma acumulada de nudos con corrección. Permite saltar en un paso
// los triángulos del llano, donde la malla no tiene ninguna arista.
const cuenta = new Uint32Array((columnas + 1) * (filas.length + 1))
for (let j = 0; j <= ultimaT; j++)
  for (let i = 0, fila = 0; i <= ultimaS; i++) {
    fila += nudos[j * columnas + i] ? 1 : 0
    cuenta[(j + 1) * (columnas + 1) + i + 1] = cuenta[j * (columnas + 1) + i + 1] + fila
  }
const tope = (n, max) => Math.max(0, Math.min(max, n))
function hayMalla(a0, a1, b0, b1) {
  const i = tope(Math.floor(a0), ultimaS), I = tope(Math.ceil(a1), ultimaS) + 1
  const j = tope(Math.floor(b0), ultimaT), J = tope(Math.ceil(b1), ultimaT) + 1
  const w = columnas + 1
  return cuenta[J * w + I] - cuenta[j * w + I] - cuenta[J * w + i] + cuenta[j * w + i] > 0
}
// Relieve topográfico real del sector Socavón / Plaza del Folklore / El Tobogán
// (Copernicus DEM GLO-30 + IGM RGMO-47). Avenida Cívica (u <= 356) permanece intacta;
// al oeste la escarpa sube +8.54 m hasta el Atrio y +1.85 m de sur a norte por la plaza.
// Al norte de z = 945.5 la ladera del Tobogán y Baptista sube al 24% hasta RGMO-47 (+22 m).
const altoPlazaN = 1.85
const planosPlazaN = [
  [-1420, 1020, 0, -0.025],
  [-1040 - escStart / A, 1131, -A * 0.045, -B * 0.045],
  [-1420, 750, 0, 0.035],
  [-1800, 900, 0.035, 0],
]
const altoTob = 18
const planosTob = [
  [-1429, 945.5, 0, -0.24],
  [-1412, 932, -0.82 * 0.34, -0.57 * 0.34],
  [-1040 - 380 / A, 1131, -A * 0.18, -B * 0.18],
  [-1429, 715, 0, 0.14],
  [-1640, 900, 0.14, 0],
]
const alturaPlano=([a,b,u,v],x,z)=>u*(x-a)+v*(z-b)
function poliedro(alto,planos,caja,x,z){
  if(x<=caja[0]||x>=caja[1]||z<=caja[2]||z>=caja[3])return 0
  let h=alto
  for(const plano of planos)h=Math.min(h,alturaPlano(plano,x,z))
  return Math.max(0,h)
}
const cajaPlazaN=[-1800,-1297,750,1020]
const cajaTob=[-1640,-1311,715,945.5]
const plazaNorte=(x,z)=>poliedro(altoPlazaN,planosPlazaN,cajaPlazaN,x,z)
const laderaTobogan=(x,z)=>poliedro(altoTob,planosTob,cajaTob,x,z)

// Al incorporar cada plano sólo hay que cortar sus intersecciones
// con la superficie acumulada. Las caras previas ya son planas.
function recortarPoliedro(p,i,uv,rgb,alto,planos,caja,desde=0){
  const [minX,maxX,minZ,maxZ]=caja
  const caras=[]
  for(let j=desde;j<i.length;j+=3){
    const a=i[j]*3,b=i[j+1]*3,c=i[j+2]*3
    if(Math.min(p[a],p[b],p[c])>=maxX||Math.max(p[a],p[b],p[c])<=minX||
      Math.min(p[a+2],p[b+2],p[c+2])>=maxZ||Math.max(p[a+2],p[b+2],p[c+2])<=minZ)continue
    caras.push(j)
  }
  if(!caras.length)return
  let perfil=()=>alto
  for(const plano of planos){
    const antes=perfil,nuevo=(x,z)=>alturaPlano(plano,x,z)
    cortar(p,i,uv,rgb,(x,z)=>nuevo(x,z)-antes(x,z),[0],caras)
    perfil=(x,z)=>Math.min(antes(x,z),nuevo(x,z))
  }
  cortar(p,i,uv,rgb,perfil,[0],caras)
}

// Fuera del llano un clic debe seguir la superficie, no un plano horizontal.
export const enLadera = (x, z) => altitude(x, z) > 0.03
export function socavonRelief(x, z) {
  const s = uphill(x, z)
  const esc = Math.max(0, Math.min(escSpan, s - escStart)) * escSlope
  const plazaW = Math.max(0, Math.min(plazaSpan, s - plazaStart)) * plazaSlope
  return esc + plazaW + plazaNorte(x, z) + laderaTobogan(x, z)
}
export const altitude = (x, z) =>
  Math.max(0, Math.min(end, uphill(x, z))) * slope + incremento(x, z) + socavonRelief(x, z)

// Compensar sólo el predio recién dibujado. La fachada, sus relieves,
// los rótulos y el techo pueden ir en mallas distintas. El zócalo
// absorbe la diferencia de cota sin levantar el umbral de la acera.
export function nivelarPredio(cota, p, inicio) {
  for (let i = inicio; i < p.length; i += 3) {
    const diferencia = cota - altitude(p[i], p[i + 2])
    const y = p[i + 1] - 0.15
    // La transición debe crecer en la parte alta de un solar largo
    // para que la cota de una hilada nunca invierta la de la anterior.
    const base = Math.max(0.96, 0.48 - diferencia)
    if (y > 0) p[i + 1] += diferencia * Math.min(1, y / base)
  }
}

// Compensación rígida a una cota horizontal absoluta para geometrías en
// coordenadas de mundo (terrazas, gradas, muros con zócalo enterrado).
export function nivelarCota(cota, p, inicio = 0) {
  for (let i = inicio; i < p.length; i += 3) p[i + 1] += cota - altitude(p[i], p[i + 2])
}

// Altura local sobre altitude(x, z) correspondiente a un plano horizontal a cota + hLocal.
export const floorAtDatum = (cota, hLocal, x, z) => cota + hLocal - altitude(x, z)

// Las casas siguen la calle hasta el dintel y se asientan a nivel desde la
// primera losa. En la parte baja el muro crece, igual que en una cuesta
// real. capas son los lotes de geometría y marcas, sus longitudes previas.
const DINTEL = 2.55, LOSA = 3.3, CASA_BAJA = 4.6, TAPIA = 2.9
export const marcarCapas = (capas) => capas.map((c) => (c ? [c.p.length, c.i.length] : [0, 0]))
export function asentarPredio(capas, marcas, { x, z, u, v, width, h, front }) {
  const s = width / 2
  const frente = [-s, -s / 2, 0, s / 2, s].map((t) => altitude(x + u * t, z + v * t))
  const alto = Math.max(...frente), caida = alto - Math.min(...frente)
  const fondo = altitude(x + v * -8, z + u * 8)
  if (caida < 0.02 && Math.abs(fondo - frente[2]) < 0.02) return
  const nivelada = caida > 0.3 && h > TAPIA && front?.nivelar !== false
  const cota = alto - Math.min(0.3 * caida, 0.45)
  const inclinacion = Math.max(0, 1 - 2.9 / Math.max(caida, 1e-3))
  const losa = h > CASA_BAJA ? LOSA : h - 0.2
  const dintel = h > CASA_BAJA ? DINTEL : Math.min(DINTEL, losa - 0.62)
  capas.forEach((capa, n) => {
    if (!capa) return
    const [vertices, caras] = marcas[n]
    const { p, i, u: uv, c } = capa
    if (i.length === caras) return
    divideGrade(p, i, uv, c, caras)
    if (!nivelada) return
    cortarNivel(p, i, uv, c, dintel, caras)
    cortarNivel(p, i, uv, c, losa, caras)
    for (let k = vertices; k < p.length; k += 3) {
      const y = p[k + 1]
      if (y <= dintel) continue
      const suelo = altitude(p[k], p[k + 2])
      const diferencia = (cota - suelo) * (1 - inclinacion)
      // Un cuerpo trasero metido en la ladera no puede quedar sepultado.
      p[k + 1] += Math.max(diferencia, -0.45 * (y - 0.5)) * Math.min(1, (y - dintel) / (losa - dintel))
    }
  })
}

// Un triángulo de calzada, de acera o de pintura no debe salvar el cambio
// de pendiente como una cuerda. Se subdividen sólo los que lo cruzan.
// desde permite tratar únicamente las caras recién añadidas a un lote.
export function divideGrade(p, i, uv, rgb, desde = 0) {
  const extra = []
  const punto = (k) => [p[3 * k], p[3 * k + 2]]
  const mezclar = (a, b, t) => {
    const idx = p.length / 3
    for (const [arr, dim] of [[p, 3], [uv, 2], [rgb, 3]])
      if (arr && arr.length >= dim * idx)
        for (let d = 0; d < dim; d++) arr.push(arr[a * dim + d] * (1 - t) + arr[b * dim + d] * t)
    return idx
  }
  for (let j = desde, n = i.length; j < n; j += 3) {
    if (!cruzaArista(p, 3 * i[j], 3 * i[j + 1], 3 * i[j + 2])) continue
    const caras = partir([i[j], i[j + 1], i[j + 2]], punto, mezclar)
    if (!caras) continue
    for (let k = 0; k < 3; k++) i[j + k] = caras[k]
    for (let k = 3; k < caras.length; k++) extra.push(caras[k])
  }
  for (const k of extra) i.push(k)
  recortarPoliedro(p, i, uv, rgb, altoPlazaN, planosPlazaN, cajaPlazaN, desde)
  recortarPoliedro(p, i, uv, rgb, altoTob, planosTob, cajaTob, desde)
}

// Aristas de la rasante en el eje de subida, en pasos de la malla.
const quiebres = [0, escStart, end, plazaStart, plazaStart + plazaSpan].map((s) => (s - s0) / paso)
const EPS = 2e-6
// Descarte rápido. Casi todas las piezas de una fachada caben en una cara.
function cruzaArista(p, u, v, w) {
  const a0 = mallaA(p[u], p[u + 2]), a1 = mallaA(p[v], p[v + 2]), a2 = mallaA(p[w], p[w + 2])
  const amin = Math.min(a0, a1, a2), amax = Math.max(a0, a1, a2)
  for (const q of quiebres) if (q > amin + EPS && q < amax - EPS) return true
  if (amin >= ultimaS) return false
  const b0 = mallaB(p[u], p[u + 2]), b1 = mallaB(p[v], p[v + 2]), b2 = mallaB(p[w], p[w + 2])
  const bmin = Math.min(b0, b1, b2), bmax = Math.max(b0, b1, b2)
  const dentro = (lo, hi) => Math.floor(lo + EPS) + 1 < hi - EPS
  if (!dentro(amin, amax) && !dentro(bmin, bmax) &&
      !dentro(Math.min(a0 + b0, a1 + b1, a2 + b2), Math.max(a0 + b0, a1 + b1, a2 + b2))) return false
  return hayMalla(amin, amax, bmin, bmax)
}
// Corta un triángulo por los quiebres y por las tres familias de aristas de
// la malla. Devuelve los índices de las caras nuevas o undefined si es plano.
function partir(tri, punto, mezclar) {
  const cota = new Map()
  const nivel = (k) => {
    let q = cota.get(k)
    if (!q) {
      const [x, z] = punto(k), a = mallaA(x, z), b = mallaB(x, z)
      cota.set(k, (q = [a, b, a + b]))
    }
    return q
  }
  const rango = (poly, f) => {
    let lo = Infinity, hi = -Infinity
    for (const k of poly) {
      const v = nivel(k)[f]
      if (v < lo) lo = v
      if (v > hi) hi = v
    }
    return [lo, hi]
  }
  let polys = [tri], cortado = false
  for (let f = 0; f < 3; f++) {
    const salida = []
    for (const poly of polys) {
      const [lo, hi] = rango(poly, f)
      const [a0, a1] = f ? rango(poly, 0) : [lo, hi]
      const [b0, b1] = f === 1 ? [lo, hi] : rango(poly, 1)
      const niveles = f ? [] : quiebres.filter((q) => q > lo + EPS && q < hi - EPS)
      if (hayMalla(a0, a1, b0, b1)) {
        const fin = f === 0 ? ultimaS : f === 1 ? ultimaT : ultimaS + ultimaT
        for (let q = Math.max(0, Math.floor(lo) + 1); q < hi - EPS && q <= fin; q++)
          if (q > lo + EPS) niveles.push(q)
        niveles.sort((a, b) => a - b)
      }
      let resto = poly
      for (const q of niveles) {
        const bajo = [], alto = []
        for (let k = 0; k < resto.length; k++) {
          const u = resto[k], v = resto[(k + 1) % resto.length]
          let h = nivel(u)[f] - q, g = nivel(v)[f] - q
          if (Math.abs(h) < EPS) h = 0
          if (Math.abs(g) < EPS) g = 0
          if (h <= 0) bajo.push(u)
          if (h >= 0) alto.push(u)
          if (h * g < 0) {
            const idx = mezclar(u, v, h / (h - g))
            nivel(idx)[f] = q
            bajo.push(idx)
            alto.push(idx)
          }
        }
        if (bajo.length < 3 || alto.length < 3) continue
        salida.push(bajo)
        resto = alto
        cortado = true
      }
      salida.push(resto)
    }
    polys = salida
  }
  if (!cortado) return
  const caras = []
  for (const q of polys) for (let k = 2; k < q.length; k++) caras.push(q[0], q[k - 1], q[k])
  return caras
}

// Junta horizontal a la altura y en las caras que la cruzan.
function cortarNivel(p, i, uv, rgb, y, desde) {
  const local = []
  for (let j = desde; j < i.length; j += 3) {
    const a = p[3 * i[j] + 1], b = p[3 * i[j + 1] + 1], c = p[3 * i[j + 2] + 1]
    if (Math.min(a, b, c) < y - 0.02 && Math.max(a, b, c) > y + 0.02) local.push(j)
  }
  if (local.length) cortar(p, i, uv, rgb, (k) => p[3 * k + 1] - y, [0], local, true)
}

function cortar(p, i, uv, rgb, altura, limites, local, porIndice) {
  const levels = []
  const nivel = k => levels[k] ??= porIndice ? altura(k) : altura(p[3*k], p[3*k+2])
  const ajuste = x => Math.abs(x) < 1e-7 ? 0 : x
  for (const limit of limites) {
    const n = local ? local.length : i.length / 3
    for (let t = 0; t < n; t++) {
      const j = local ? local[t] : 3*t
      const a = i[j],
        b = i[j + 1],
        c = i[j + 2]
      if (
        Math.min(nivel(a), nivel(b), nivel(c)) >= limit - 1e-6 ||
        Math.max(levels[a], levels[b], levels[c]) <= limit + 1e-6
      )
        continue
      const lower = [],
        upper = []
      for (const [u, v] of [
        [a, b],
        [b, c],
        [c, a],
      ]) {
        const h = ajuste(levels[u] - limit),
          k = ajuste(levels[v] - limit)
        if (h <= 0) lower.push(u)
        if (h >= 0) upper.push(u)
        if (h * k < 0) {
          const t = h / (h - k),
            idx = p.length / 3
          for (const arr of [p, uv, rgb]) {
            const dim = arr === uv ? 2 : 3
            // Un lote sin textura no guarda coordenadas para todos los vértices.
            if (!arr || arr.length < dim * idx) continue
            for (let d = 0; d < dim; d++)
              arr.push(arr[u * dim + d] * (1 - t) + arr[v * dim + d] * t)
          }
          levels[idx] = limit
          lower.push(idx)
          upper.push(idx)
        }
      }
      i[j] = lower[0]
      i[j + 1] = lower[1]
      i[j + 2] = lower[2]
      const start = i.length
      i.push(upper[0], upper[1], upper[2])
      for (const q of [upper, lower]) if (q.length === 4) i.push(q[0], q[2], q[3])
      if (local) for (let k = start; k < i.length; k += 3) local.push(k)
    }
  }
}

export function gradedPavement() {
  const geo = new T.BufferGeometry()
  const p = [],
    uv = [],
    i = []
  for (let k = 0; k <= 36; k++)
    for (let j = 0; j <= 36; j++) {
      p.push(j * 100 - 2400, 0, k * 100 - 1100)
      uv.push(j / 36, 1 - k / 36)
      const a = k * 37 + j
      if (j && k) i.push(a - 38, a - 1, a - 37, a - 1, a, a - 37)
    }
  divideGrade(p, i, uv)
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(i)
  geo.computeVertexNormals()
  return geo
}

// El sistema local conserva y=0 al pie del caminante. Aplicamos el desnivel
// a cada vértice, incluidas instancias y vehículos, antes de la proyección.
// El mapa de sombras se calcula y se consulta en las mismas coordenadas locales.
const registered = new WeakSet()
const glNum = (n) => {
  const s = String(n)
  return s.includes('.') || s.includes('e') || s.includes('E') ? s : s + '.'
}
const polyGL = (alto, planos, p) => {
  const perfil = planos.reduce(
    (prev, [x, z, u, v]) =>
      `min(${prev},dot(${p}+vec2(${glNum(-x)},${glNum(-z)}),vec2(${glNum(u)},${glNum(v)})))`,
    glNum(alto),
  )
  return `max(0.,${perfil})`
}
const mallaGL = new T.DataTexture(nudos, columnas, filas.length, T.RedFormat, T.FloatType)
mallaGL.needsUpdate = true
const gradeFnGL = `
uniform highp sampler2D uRelieve;
float relieve(float u,float v){
  vec2 q=(vec2(u,v)-vec2(${glNum(s0)},${glNum(t0)}))/${glNum(paso)};
  if(q.x<=0.||q.y<=0.||q.x>=${glNum(ultimaS)}||q.y>=${glNum(ultimaT)})return 0.;
  vec2 c=floor(q),f=q-c;
  ivec2 k=ivec2(c);
  float b=texelFetch(uRelieve,k+ivec2(1,0),0).r,d=texelFetch(uRelieve,k+ivec2(0,1),0).r;
  return f.x+f.y<=1.
    ?texelFetch(uRelieve,k,0).r*(1.-f.x-f.y)+b*f.x+d*f.y
    :texelFetch(uRelieve,k+ivec2(1),0).r*(f.x+f.y-1.)+b*(1.-f.y)+d*(1.-f.x);
}
float westGradeAlt(vec2 p){
  float u=dot(p+vec2(1040.,-1131.),vec2(${glNum(-A)},${glNum(-B)}));
  float s=clamp(u,0.,${glNum(end)})*${glNum(slope)}
    +clamp(u-${glNum(escStart)},0.,${glNum(escSpan)})*${glNum(escSlope)}
    +clamp(u-${glNum(plazaStart)},0.,${glNum(plazaSpan)})*${glNum(plazaSlope)};
  return s+relieve(u,dot(p+vec2(1040.,-1131.),vec2(${glNum(-B)},${glNum(A)})))
    +${polyGL(altoPlazaN, planosPlazaN, 'p')}
    +${polyGL(altoTob, planosTob, 'p')};
}
`
const commonGrade = `#include <common>\n${gradeFnGL}`
const commonFixed = `#include <common>\nuniform float uGradeDatum;\n${gradeFnGL}`
const projectGrade = T.ShaderChunk.project_vertex.replace(
  'mvPosition = modelViewMatrix * mvPosition;',
  `
  vec2 roadPoint=(modelMatrix*mvPosition).xz;
  mvPosition=modelViewMatrix*mvPosition;
  mvPosition.xyz+=viewMatrix[1].xyz*(westGradeAlt(roadPoint)-westGradeAlt(cameraPosition.xz));
`,
)
const projectFixed = T.ShaderChunk.project_vertex.replace(
  'mvPosition = modelViewMatrix * mvPosition;',
  `
  mvPosition=modelViewMatrix*mvPosition;
  mvPosition.xyz+=viewMatrix[1].xyz*(uGradeDatum-westGradeAlt(cameraPosition.xz));
`,
)

// Nivelación horizontal por shader para edificios, graderías o estaciones
// construidos en grupos/InstancedMesh sobre terreno en pendiente.
export function levelMaterial(mat, cota) {
  if (!mat || mat.isShaderMaterial) return mat
  mat.userData.gradeDatum = cota
  if (mat.userData._gradeDatumUniform) mat.userData._gradeDatumUniform.value = cota
  return mat
}
export function levelObject(obj, cota) {
  const cloned = new Map()
  const tag = (mat) => {
    if (!mat || mat.isShaderMaterial) return mat
    const clash = typeof mat.userData.gradeDatum === 'number' && mat.userData.gradeDatum !== cota
    const alreadyTerrain = registered.has(mat) && !mat.userData._gradeDatumUniform
    if (clash || alreadyTerrain) {
      if (!cloned.has(mat)) {
        const copy = mat.clone()
        copy.userData = { ...mat.userData, gradeDatum: cota }
        delete copy.userData._gradeDatumUniform
        cloned.set(mat, copy)
      }
      return cloned.get(mat)
    }
    return levelMaterial(mat, cota)
  }
  obj.traverse((child) => {
    if (!child.material) return
    if (Array.isArray(child.material)) child.material = child.material.map(tag)
    else child.material = tag(child.material)
  })
  return obj
}

function prepare(mat) {
  if (!mat || mat.isShaderMaterial || registered.has(mat)) return
  registered.add(mat)
  const fixed = typeof mat.userData?.gradeDatum === 'number'
  const datumUniform = fixed ? (mat.userData._gradeDatumUniform ??= { value: mat.userData.gradeDatum }) : null
  const previous = mat.onBeforeCompile,
    cache = mat.customProgramCacheKey()
  mat.onBeforeCompile = function (shader, renderer) {
    previous.call(this, shader, renderer)
    shader.uniforms.uRelieve = { value: mallaGL }
    if (fixed) shader.uniforms.uGradeDatum = datumUniform
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', fixed ? commonFixed : commonGrade)
      .replace('#include <project_vertex>', fixed ? projectFixed : projectGrade)
  }
  mat.customProgramCacheKey = () => cache + (fixed ? '-fixedGrade' : '-westGrade')
}
// Red de seguridad para las mallas estáticas que ningún módulo cortó. Las
// celdas de casas y las terrazas ya vienen ajustadas (userData.sinCortes). Un
// bordillo o una losa larga con vértices sólo en los extremos salvaría el
// valle entre dos aristas como una cuerda y quedaría en el aire.
const ajustadas = new WeakSet()
const LARGO = 4.5, DESMEDIDO = 300
function ajustarMalla(mesh) {
  const g = mesh.geometry
  if (!g || ajustadas.has(g)) return
  ajustadas.add(g)
  const position = g.attributes.position
  const atributos = Object.entries(g.attributes)
  if (!position || !position.array || position.usage !== T.StaticDrawUsage || g.userData.sinCortes || g.groups.length || g.morphAttributes.position ||
      atributos.some(([, q]) => !q.array || q.isInterleavedBufferAttribute || q.isInstancedBufferAttribute)) return
  mesh.updateWorldMatrix(true, false)
  const e = mesh.matrixWorld.elements, q = position.array
  const p = new Float64Array(position.count * 3)
  for (let k = 0; k < p.length; k += 3) {
    p[k] = e[0] * q[k] + e[4] * q[k + 1] + e[8] * q[k + 2] + e[12]
    p[k + 2] = e[2] * q[k] + e[6] * q[k + 1] + e[10] * q[k + 2] + e[14]
  }
  const total = g.index ? g.index.count : position.count
  const leer = g.index ? (k) => g.index.getX(k) : (k) => k
  const pendientes = []
  for (let j = 0; j < total; j += 3) {
    const u = 3 * leer(j), v = 3 * leer(j + 1), w = 3 * leer(j + 2)
    const ancho = Math.max(
      Math.max(p[u], p[v], p[w]) - Math.min(p[u], p[v], p[w]),
      Math.max(p[u + 2], p[v + 2], p[w + 2]) - Math.min(p[u + 2], p[v + 2], p[w + 2]),
    )
    if (ancho > LARGO && ancho < DESMEDIDO && cruzaArista(p, u, v, w)) pendientes.push(j)
  }
  if (!pendientes.length) return
  const base = position.count, nuevos = atributos.map(() => []), xz = []
  const punto = (k) => (k < base ? [p[3 * k], p[3 * k + 2]] : xz[k - base])
  const mezclar = (a, b, t) => {
    const A = punto(a), B = punto(b)
    xz.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t])
    atributos.forEach(([, { array, itemSize }], n) => {
      const valor = (k, d) => (k < base ? array[k * itemSize + d] : nuevos[n][(k - base) * itemSize + d])
      for (let d = 0; d < itemSize; d++) nuevos[n].push(valor(a, d) * (1 - t) + valor(b, d) * t)
    })
    return base + xz.length - 1
  }
  const indices = Array.from({ length: total }, (_, k) => leer(k))
  for (const j of pendientes) {
    const caras = partir(indices.slice(j, j + 3), punto, mezclar)
    if (!caras) continue
    for (let k = 0; k < caras.length; k++) k < 3 ? (indices[j + k] = caras[k]) : indices.push(caras[k])
  }
  atributos.forEach(([nombre, { array, itemSize, normalized }], n) => {
    const junto = new array.constructor(array.length + nuevos[n].length)
    junto.set(array)
    junto.set(nuevos[n], array.length)
    g.setAttribute(nombre, new T.BufferAttribute(junto, itemSize, normalized))
  })
  g.setIndex(indices)
}

// La GPU desplaza cada vértice, pero el recorte por cámara usa la esfera
// sin desplazar. Se amplía para abarcar ambas posiciones; de otro modo una
// calle alta desaparece al mirarla desde el llano.
const esferas = new WeakMap()
const centro = new T.Vector3()
function ampliarEsfera(mesh, nivelCamara) {
  const g = mesh.geometry
  let dato = esferas.get(mesh)
  if (!dato || dato.g !== g) {
    if (!g.boundingSphere) g.computeBoundingSphere()
    esferas.set(mesh, (dato = { g, x: NaN, z: NaN, cota: 0, margen: 0 }))
    mesh.boundingSphere = new T.Sphere()
  }
  const { center, radius } = g.boundingSphere
  const e = mesh.matrixWorld.elements
  const escala = Math.hypot(e[4], e[5], e[6]) || 1
  centro.copy(center).applyMatrix4(mesh.matrixWorld)
  if (Math.abs(centro.x - dato.x) > 0.5 || Math.abs(centro.z - dato.z) > 0.5 || dato.x !== dato.x) {
    const { x, z } = centro, r = Math.min(400, radius * escala)
    dato.x = x
    dato.z = z
    dato.cota = altitude(x, z)
    dato.margen = 0
    if (r > 3)
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]])
        dato.margen = Math.max(dato.margen, Math.abs(altitude(x + a * r, z + b * r) - dato.cota))
  }
  const salto = (dato.cota - nivelCamara) / escala
  mesh.boundingSphere.center.copy(center)
  mesh.boundingSphere.center.y += salto / 2
  mesh.boundingSphere.radius = radius + Math.abs(salto) / 2 + dato.margen / escala
}

export function applyGrade(scene, camera) {
  const nivel = camera ? altitude(camera.position.x, camera.position.z) : 0
  scene.traverseVisible((obj) => {
    const mat = obj.material
    if (!mat) return
    if (Array.isArray(mat)) mat.forEach(prepare)
    else prepare(mat)
    if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh || obj.isBatchedMesh || Array.isArray(mat)) return
    if (mat.isShaderMaterial || typeof mat.userData?.gradeDatum === 'number') return
    ajustarMalla(obj)
    if (camera && obj.frustumCulled) ampliarEsfera(obj, nivel)
  })
}
