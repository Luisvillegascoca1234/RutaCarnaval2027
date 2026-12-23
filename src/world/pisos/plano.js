import * as T from 'three'
import { isPhone } from '../gpuMemory'
import { EMPEDRADO, HEXAGONAL, HORMIGON, LABRADA, TIERRA } from './tipos'
import * as rutaEste from './rutaEste'
import * as rutaOeste from './rutaOeste'
import * as ciudad from './ciudad'

// Qué piso hay en cada punto de la ciudad. Antes cada calle de adoquín era una condición
// del sombreador, y todo el suelo pagaba un centenar de comprobaciones por punto. Ahora es
// una lectura: cada canal guarda los metros que faltan para salir de ese material, que se
// interpolan sin escalones aunque la muestra sea de cuatro metros, o de cinco y medio en el teléfono.
//   rojo hormigón · verde hexagonal · azul piedra · alfa tierra
// El segundo mapa, sin interpolar, da el rumbo y, en un solo canal, el tono y si es empedrado.
// Abarca la ciudad entera, más que el mapa de desgaste de ground.js.
export const ORIGEN = [-1920, -784], TALLA = [2640, 3080]
const ALCANCE = 12
const GRUESO = 8, w = TALLA[0] / GRUESO, h = TALLA[1] / GRUESO
const CANAL = { [HORMIGON]: 0, [HEXAGONAL]: 1, [LABRADA]: 2, [EMPEDRADO]: 2, [TIERRA]: 3 }

// Distancia con signo, negativa dentro.
function aTramo(px, pz, { x, z, dx, dz, largo, semi, antes, luego }) {
  const t = (px - x) * dx + (pz - z) * dz, d = Math.abs((px - x) * dz - (pz - z) * dx)
  return Math.max(d - semi, -t - antes, t - largo - luego)
}
function aContorno(px, pz, p) {
  let cerca = Infinity, dentro = false
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
    const a = p[i], b = p[i + 1], ex = p[j] - a, ez = p[j + 1] - b
    const t = Math.max(0, Math.min(1, ((px - a) * ex + (pz - b) * ez) / (ex * ex + ez * ez)))
    cerca = Math.min(cerca, Math.hypot(px - a - ex * t, pz - b - ez * t))
    if (b > pz !== p[j + 1] > pz && px < (ex * (pz - b)) / ez + a) dentro = !dentro
  }
  return dentro ? -cerca : cerca
}

// Entrada: [material, semiancho, x, z, x, z…]. Con semiancho 0 los puntos cierran un
// contorno. El semiancho puede pasarse del bordillo: la acera va encima.
// Un objeto al final cambia el tono (1 el normal) o el rumbo en grados.
function leer([material, semi, ...p]) {
  const extra = typeof p.at(-1) === 'object' ? p.pop() : {}
  const piezas = []
  if (!semi) piezas.push({ contorno: p, dx: p[2] - p[0], dz: p[3] - p[1] })
  else
    for (let i = 0; i + 3 < p.length; i += 2) {
      const [x, z, a, b] = p.slice(i, i + 4), largo = Math.hypot(a - x, b - z)
      // En un quiebro los dos tramos se solapan para no dejar una cuña.
      piezas.push({ x, z, dx: (a - x) / largo, dz: (b - z) / largo, largo, semi, antes: i ? semi * 0.4 : 0, luego: i + 5 < p.length ? semi * 0.4 : 0 })
    }
  return { material, extra, piezas, xs: p.filter((_, i) => !(i % 2)), zs: p.filter((_, i) => i % 2) }
}

export const calzadas = () => [...ciudad.calzadas, ...rutaOeste.calzadas, ...rutaEste.calzadas]

// Material de un punto: 0 si es asfalto. Manda la última fila que lo cubre.
let filas = null
export function materialEn(x, z) {
  filas ??= calzadas().map(leer)
  for (let k = filas.length - 1; k >= 0; k--)
    if (filas[k].piezas.some((q) => (q.contorno ? aContorno(x, z, q.contorno) : aTramo(x, z, q)) < 0)) return filas[k].material
  return 0
}

export function planoDePisos() {
  const PASO = isPhone() ? 5.5 : 4, W = TALLA[0] / PASO, H = TALLA[1] / PASO
  const plano = new Uint8Array(W * H * 4), rumbos = new Uint8Array(w * h * 2), cerca = new Float32Array(w * h).fill(1e9)
  const recorrer = (paso, W, H, x0, x1, z0, z1, hacer) => {
    const i0 = Math.max(0, Math.floor((x0 - ORIGEN[0]) / paso)), i1 = Math.min(W - 1, Math.ceil((x1 - ORIGEN[0]) / paso))
    const j0 = Math.max(0, Math.floor((z0 - ORIGEN[1]) / paso)), j1 = Math.min(H - 1, Math.ceil((z1 - ORIGEN[1]) / paso))
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) hacer(i, j, ORIGEN[0] + (i + 0.5) * paso, ORIGEN[1] + (j + 0.5) * paso)
  }
  for (const fila of calzadas()) {
    const { material, extra, piezas, xs, zs } = leer(fila), canal = CANAL[material]
    for (const q of piezas) {
      const lejos = q.contorno ? (x, z) => aContorno(x, z, q.contorno) : (x, z) => aTramo(x, z, q)
      const X = q.contorno ? xs : [q.x, q.x + q.dx * q.largo], Z = q.contorno ? zs : [q.z, q.z + q.dz * q.largo], m = (q.semi || 0) + ALCANCE
      const caja = [Math.min(...X) - m, Math.max(...X) + m, Math.min(...Z) - m, Math.max(...Z) + m]
      recorrer(PASO, W, H, ...caja, (i, j, x, z) => {
        const k = (j * W + i) * 4 + canal, v = Math.max(0, Math.min(255, Math.round(255 * (0.5 - lejos(x, z) / (2 * ALCANCE)))))
        if (v > plano[k]) plano[k] = v
      })
      if (material === TIERRA) continue
      // El dibujo se repite cada media vuelta.
      const giro = extra.rumbo != null ? (extra.rumbo * Math.PI) / 180 : Math.atan2(q.dx, -q.dz)
      const angulo = Math.round(((((giro / Math.PI) % 1) + 1) % 1) * 256) & 255
      recorrer(GRUESO, w, h, ...caja, (i, j, x, z) => {
        const d = lejos(x, z), k = j * w + i
        if (d >= cerca[k]) return
        cerca[k] = d
        rumbos.set([angulo, Math.min(127, Math.round(85 * (extra.tono ?? 1))) + (material === EMPEDRADO ? 128 : 0)], k * 2)
      })
    }
  }
  const textura = (datos, ancho, alto, filtro, formato) => {
    const t = new T.DataTexture(datos, ancho, alto, formato)
    t.unpackAlignment = 1
    t.magFilter = t.minFilter = filtro
    t.needsUpdate = true
    return t
  }
  return { plano: textura(plano, W, H, T.LinearFilter, T.RGBAFormat), rumbos: textura(rumbos, w, h, T.NearestFilter, T.RGFormat) }
}
