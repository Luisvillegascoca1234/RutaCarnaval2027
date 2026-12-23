import { altitude } from './grade'
import { sillares } from './aldanaPiedra'
import { colgante } from './jardinFachada'
import { medido, tinte } from './piezasAyacuchoMercado'
import { bloques } from './piezasCocW'
import { crema, granate } from './fachadasBallivianPlata'

// Cierre del callejón inexistente que el mapa abría al este de La Plata
// frente a la prolongación de Aldana (entre contencionLaPlata y
// guijarroEscaleraBalS). En la realidad el muro de contención sigue continuo
// con un angosto paso escalonado cerrado por una reja gris (panorámicas
// 5fIIlov57LLW8sBT-6LnXg, y2HL9D-IAan8l2RINSRA7A, Y3rwJdE3Ypu4O3qwS97Xcg).
const MUESCA_BORDILLO = new Set([
  '-1072.62,1617', '-1069.83,1616.17', '-1068.45,1613.62', '-1069.28,1610.83', '-1071.83,1609.44',
])
const MUESCA_MURO = new Set([
  '-1072.48,1618.52', '-1068.81,1617.44', '-1066.83,1613.79', '-1068.01,1609.81', '-1071.38,1607.98',
])
// Vértices del bordillo que delimitaban el falso callejón: ya no son esquina.
const BORDILLO_CONTINUO = new Set(['-1091.21,1607.42', '-1093.72,1614.79'])
export const esVerticeContinuoLaPlata = (v) => !!v && BORDILLO_CONTINUO.has(v.join())

export function cerrarCallejonLaPlata(block) {
  const [tipo, ring] = block
  if (!ring?.length) return block
  const clave = ring[0].join()
  if (tipo === 0 && clave === '-1123.26,1699.21')
    return [tipo, ring.filter((p) => !MUESCA_BORDILLO.has(p.join())), ...block.slice(2)]
  if (tipo === 1 && clave === '-1121.35,1698.3')
    return [tipo, ring.filter((p) => !MUESCA_MURO.has(p.join())), ...block.slice(2)]
  return block
}

export function esCallejonFalsoLaPlata([nombre, , pts]) {
  if (nombre || pts.length !== 2) return false
  return pts.some(([x, z]) => Math.hypot(x + 1072.23, z - 1613.22) < 0.5) &&
    pts.some(([x, z]) => Math.hypot(x + 1096.63, z - 1610.67) < 0.5)
}

// Zona interior detrás del cierre donde no deben generarse viviendas genéricas
// que invadan el muro retranqueado ni la escalera cerrada.
export function enCierreMuroLaPlata(x, z) {
  if (x < -1096 || x > -1072 || z < 1602 || z > 1621) return false
  const u = x + 1090.7, v = z - 1611.3
  const along = -0.32 * u + 0.947 * v
  const inside = 0.947 * u + 0.32 * v
  return along > -6.5 && along < 6.5 && inside > -2 && inside < 14
}

// Punto de partida para la cota horizontal de los tramos del muro de piedra
// sobre La Plata: cada tramo se nivela a la cota de su borde norte (el más bajo)
// y hunde el sillar por debajo de la calzada para que las hiladas horizontales
// entren limpiamente en la cuesta. Coordenadas ya desplazadas por anchosMedidos.
const NORTE_MURO = [-1067.61, 1544.45]
const SUR_MURO = [-1088.06, 1606.24]
const LARGO_MURO = 64.58
export function cotaMuroLaPlata(s) {
  const t = s / LARGO_MURO
  return altitude(
    NORTE_MURO[0] + (SUR_MURO[0] - NORTE_MURO[0]) * t,
    NORTE_MURO[1] + (SUR_MURO[1] - NORTE_MURO[1]) * t,
  )
}

// Cota horizontal a la que asentarPredio nivela el cuerpo alto de
// guijarroEscaleraBalS, para que su flanco norte empalme sin escalón aunque se
// recalcule el relieve.
const GUIJARRO_INI = [-1093.26, 1616.35]
const GUIJARRO_FIN = [-1120.3, 1698.63]
function cotaGuijarro() {
  const L = Math.hypot(GUIJARRO_FIN[0] - GUIJARRO_INI[0], GUIJARRO_FIN[1] - GUIJARRO_INI[1])
  const u = (GUIJARRO_FIN[0] - GUIJARRO_INI[0]) / L, v = (GUIJARRO_FIN[1] - GUIJARRO_INI[1]) / L
  const w = 10.7 * (L / 85.5)
  const frente = [0, 0.25, 0.5, 0.75, 1].map((f) => altitude(GUIJARRO_INI[0] + u * w * f, GUIJARRO_INI[1] + v * w * f))
  const alto = Math.max(...frente), caida = alto - Math.min(...frente)
  return alto - Math.min(0.3 * caida, 0.45)
}

// Muro continuo de cierre entre el último tramo de contencionLaPlata (s=0, norte)
// y la casa crema guijarroEscaleraBalS (s=10.87, sur), nivelado a la cota del
// extremo norte (~19,75 m). Reproduce y2HL9D-IAan8l2RINSRA7A y
// 5fIIlov57LLW8sBT-6LnXg: continuación de sillares con el torreón curvo de
// ladrillo encima, cuatro peldaños de hormigón, terrazas de piedra irregular
// con remate de ladrillo y pretil crema festoneado, reja metálica gris cerrando
// la escalera interior y flanco norte de la casa crema.
const piedra = 0x8f8474
const junta = 0xded8c8
const sillarTonos = [0xb6ac94, 0xb4a584, 0xbaad91, 0x998d78, 0xa99f8e, 0x9b8e7b, 0xa89b88]
const ladrillo = 0xb8694a
const pretilCrema = 0xd9cdb6
const remateRojo = 0xa95a42
const rejaGris = 0x7b838a

// Pretil crema festoneado con hilada inferior y albardilla de ladrillo rojo.
function pretilFestoneado(e, a, b, y, d, alto = 0.68) {
  const m = (a + b) / 2, q = (b - a) * 0.2
  e.caja(a, b, y - 0.02, y + 0.11, d - 0.34, d + 0.08, remateRojo)
  for (const [p, r, h] of [[a, m - q, alto], [m - q, m + q, alto * 0.52], [m + q, b, alto]]) {
    e.caja(p, r, y + 0.11, y + 0.11 + h, d - 0.28, d + 0.03, pretilCrema)
    e.caja(p, r, y + 0.11 + h, y + 0.21 + h, d - 0.33, d + 0.08, remateRojo)
  }
}

const cierreMuroLaPlata = medido(0, 10.87, (e) => {
  const { g } = e
  const dy = cotaGuijarro() - cotaMuroLaPlata(LARGO_MURO)
  // 1) Tramo norte (0..2.75 m): prolongación del muro de sillares horizontales
  //    que empalma con contencionLaPlata y sostiene el torreón curvo de ladrillo.
  e.base(() => {
    e.caja(-0.25, 2.75, -0.8, 4.2, -3.4, 0, 0x948774)
    sillares(g, e.X(0), e.X(2.75), -0.8, 5.0, sillarTonos, 0.015, 0.43)
    e.caja(-0.25, 2.75, 4.1, 4.26, -0.35, 0.16, 0xb9ae94)
    // Parapeto de sillares al mismo plano y cota que contencionLaPlata (62.4..64.58).
    e.caja(-0.3, 2.2, 4.2, 5.55, -0.5, 0, 0x9e927d)
    sillares(g, e.X(-0.15), e.X(2.2), 4.2, 1.35, sillarTonos, 0.015, 0.36)
    // Torreón redondo de ladrillo visto (cerrado arriba y abajo) y casa detrás.
    g.round(e.X(2.1), 4.2, 6.78, -1.15, 1.05, ladrillo, 1.05, 16)
    g.round(e.X(2.1), 6.72, 6.77, -1.15, 1.04, tinte(ladrillo, 0.72), 1.12, 16)
    g.round(e.X(2.1), 6.76, 6.92, -1.15, 1.12, tinte(ladrillo, 0.8), 1.12, 16)
    g.round(e.X(2.1), 6.92, 6.98, -1.15, 1.12, tinte(ladrillo, 0.75), 0.15, 16)
    e.caja(0.1, 2.2, 4.2, 6.8, -5.8, -1.35, 0xb58665)
    e.caja(0, 2.3, 6.75, 6.92, -6, -1.15, 0x8f745a)
    // Cuerpo de ladrillo que sube al fondo por el costado norte de la escalinata.
    e.caja(1.1, 3.8, 3.8, 7.8, -11.5, -5.8, 0xb78862)
    e.cara([[1.1, 7.8, -5.8], [3.8, 7.8, -5.8], [3.8, 8.9, -11.5], [1.1, 8.9, -11.5]], 0x9a644a)
    // Cara lateral sur del muro principal que da hacia los peldaños.
    e.cara([[2.75, -0.5, 0], [2.75, -0.5, -1.7], [2.75, 4.2, -1.7], [2.75, 4.2, 0]], 0x8f826f)
  })
  // 2) Cuatro peldaños de hormigón al pie (2.75..7.05 m), retranqueados sin abrir calle.
  //    La calzada sube aquí de y≈0.34 m (norte) a y≈0.85 m (sur) sobre la cota norte.
  e.base(() => {
    for (let k = 0; k < 4; k++) {
      const y0 = -0.4, y1 = 0.9 + k * 0.22
      const d0 = -1.7, d1 = 0.03 - k * 0.36
      e.caja(2.75, 7.05, y0, y1, d0, d1, k % 2 ? 0xb4afa2 : 0xa9a396)
    }
    // Descansillo superior ante la reja metálica.
    e.caja(2.75, 7.05, -0.4, 1.68, -2.1, -1.4, 0xb2ada0)
  })
  // 3) Terraza de piedra irregular izquierda (2.75..5.05 m), detrás del rellano.
  e.laja(2.75, 5.05, 1.55, 4.25, piedra, junta, -1.42)
  e.base(() => {
    e.caja(2.75, 5.05, 1.55, 4.25, -4.6, -1.45, piedra)
    pretilFestoneado(e, 2.75, 5.05, 4.25, -1.45, 0.68)
    e.caja(2.75, 5.05, 4.25, 4.35, -4.6, -1.7, 0x8a8268)
  })
  e.fino(() => colgante(g, e.X(3.85), 4.55, -2.5, 0.65, 1.15))
  // 4) Reja metálica gris cerrando la escalera privada (5.05..7.05 m) y gradas detrás.
  e.base(() => {
    // Muros laterales del pasaje interior detrás de la reja.
    e.cara([[5.05, 1.65, -1.6], [5.05, 1.65, -11.5], [5.05, 7.8, -11.5], [5.05, 4.25, -1.6]], 0x9b9485)
    e.cara([[7.05, 1.65, -1.6], [7.05, 4.25, -1.6], [7.05, 7.8, -11.5], [7.05, 1.65, -11.5]], 0xb3ab9b)
    // Tramo de peldaños que suben detrás de la reja cerrada.
    for (let k = 0; k < 14; k++) {
      const y = 1.78 + k * 0.36, d = -1.9 - k * 0.65
      e.caja(5.05, 7.05, y - 0.4, y, d - 0.66, d, k % 2 ? 0xa7a59a : 0x9d9c92)
    }
    // Muro de fondo alto del pasaje, cerrando por completo la visual.
    e.caja(4.2, 8.2, 5.8, 9.2, -12, -11.3, 0xb8b0a0)
    // Marco y travesaños de la reja metálica cerrada.
    for (const s of [5.1, 7.0]) e.caja(s - 0.04, s + 0.04, 1.68, 4.08, -1.66, -1.58, rejaGris)
    for (const y of [1.78, 2.88, 4.02]) e.caja(5.06, 7.04, y - 0.04, y + 0.04, -1.66, -1.58, rejaGris)
  })
  e.fino(() => {
    for (let s = 5.22; s < 6.95; s += 0.14) e.pano(s, s + 0.032, 1.72, 4.06, rejaGris, -1.61)
    colgante(g, e.X(5.02), 2.55, -1.35, 0.45, 1.65)
    colgante(g, e.X(6.1), 6.2, -7.2, 0.75, 1.45)
  })
  // 5) Muro de piedra irregular derecho (7.05..10.87 m) empalmando con guijarroEscaleraBalS.
  //    Va en línea continua junto a la calzada, con pretil crema y remate de ladrillo.
  e.laja(7.05, 10.87, -0.2, 3.55, piedra, junta, 0.02)
  e.base(() => {
    e.caja(7.05, 10.95, -0.2, 3.55, -5.5, 0, piedra)
    // Cara lateral izquierda del muro derecho junto a los 4 peldaños.
    e.cara([[7.05, -0.2, 0], [7.05, 3.55, 0], [7.05, 3.55, -1.65], [7.05, -0.2, -1.65]], 0x918676)
    pretilFestoneado(e, 7.05, 10.87, 3.55, 0, 0.65)
    // Flanco norte de la casa crema (guijarroEscaleraBalS), alineado a su cota real.
    e.caja(7.8, 11.05, 3.55, 3.55 + dy, -8.8, -0.45, 0xa8a294)
    e.caja(7.8, 11.05, 3.55 + dy, 6.95 + dy, -8.8, -0.45, crema)
    e.caja(7.75, 11.05, 6.15 + dy, 6.42 + dy, -8.9, -0.35, 0x7d4340)
    e.caja(7.55, 11.05, 6.92 + dy, 7.08 + dy, -9.1, 0.05, 0xe3dcc8)
    // Tejado bajo a un agua sobre la casa crema.
    e.cara([[7.55, 7.08 + dy, -0.05], [11.05, 7.08 + dy, -0.05], [11.05, 7.98 + dy, -8.8], [7.55, 7.98 + dy, -8.8]], 0xa56956)
  })
  // Bloques de cemento y puerta lateral granate sobre la terraza de piedra.
  e.en(-0.44, (m) => {
    bloques(m, 7.8, 10.87, 2.75 + dy, 3.55 + dy, 0xa8a294, 0xcfc9ba, 0.4, 0.8)
    m.puerta(8.9, 9.85, 5.4 + dy, granate, { y0: 3.55 + dy, hojas: 1 })
  })
  e.fino(() => colgante(g, e.X(7.45), 4.25, -2.0, 0.5, 0.95))
})

export const fachadasMuroLaPlata = { cierreMuroLaPlata }
