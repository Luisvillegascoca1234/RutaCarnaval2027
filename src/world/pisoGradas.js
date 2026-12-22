import { altitude } from './grade.js'

// Gradas que suben al cerro desde La Plata y Presidente Montes: León
// (OSM 918075837), Rodríguez (918075833) y Tupiza (397153585). El trazado y
// el ancho proceden del plano. No hay vistas de cerca, así que el reparto de
// los vuelos es estimado: se ajusta a la ladera con contrahuellas de 17 cm.
// Las del sur de Murguía (OSM 93271212) son dos escaleras a los lados de una
// jardinera, sin pasamanos, como en las panorámicas de julio de 2015.
// Van centradas entre las fachadas: el eje del plano queda hasta 3 m al norte.
const MODULO = 3.9, HUELLA = 0.325, CONTRAHUELLA = 0.17
const RESALTE = 0.05

// a, b: ejes de la calle. desde y hasta dejan libres los cruces. remate es
// el largo de la losa que baja del último descanso a la calzada. En el quiebre
// de Tupiza no hay remate: el tramo de arriba prolonga ese mismo descanso.
let anterior
export const gradasCerro = [
  { a: [-801.96, 530.2], b: [-849.41, 530.87], desde: 7.4, hasta: 41.2, ancho: 1.65 },
  { a: [-849.41, 527.93], b: [-890.93, 527.96], desde: 6.1, hasta: 36.4, ancho: 2.51 },
  { a: [-796.47, 388.85], b: [-841.46, 390], desde: 7.3, hasta: 38.8, ancho: 2.3 },
  { a: [-841.46, 388.8], b: [-894.23, 391.95], desde: 6.2, hasta: 46.6, ancho: 2.98 },
  { a: [-867.4, 596.72], b: [-895.58, 595.64], desde: 6.3, hasta: 28.2, ancho: 2.62, remate: 0 },
  { a: [-895.58, 595.64], b: [-926.59, 600.25], desde: -0.55, llano: 1.1, hasta: 25.6, ancho: 2.61 },
  { a: [-1215.91, 1562.25], b: [-1278.71, 1543.95], desde: 6, hasta: 54, ancho: 1.25, libre: true },
  { a: [-1217.36, 1567.2], b: [-1280.16, 1548.9], desde: 9, hasta: 54, ancho: 1.06, libre: true },
].map(({ a, b, desde, hasta, ancho, llano = 0, remate = 1.6, libre }) => {
  const largo = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u = (b[0] - a[0]) / largo, v = (b[1] - a[1]) / largo
  const punto = (s, d = 0) => [a[0] + u * s - v * d, a[1] + v * s + u * d]
  // Cada descanso va a nivel y se apoya en el lado alto de la calle. El
  // primer peldaño nace a ras del lado bajo y muere enterrado en el alto.
  // Arriba se entrega a la cota del eje.
  const cotas = (s) => [-ancho, 0, ancho].map((d) => altitude(...punto(s, d)))
  const suelo = (s) => Math.max(...cotas(s)) + RESALTE
  const inicio = desde + llano
  const n = Math.round((hasta - inicio) / MODULO), paso = (hasta - inicio) / n
  const vuelos = []
  let cota = anterior ?? Math.min(...cotas(desde))
  for (let k = 0; k < n; k++) {
    const s = inicio + k * paso, fin = s + paso
    const alto = Math.max(cota, k === n - 1 && remate ? altitude(...punto(fin)) + 0.03 : suelo(fin), suelo(s + paso / 2))
    const peldaños = Math.max(1, Math.round((alto - cota) / CONTRAHUELLA))
    const tramo = Math.min(peldaños * HUELLA, paso * 0.86)
    vuelos.push({ s, arriba: s + tramo, fin, peldaños, cota, alto })
    cota = alto
  }
  anterior = remate ? undefined : cota
  return { origen: a, giro: Math.atan2(v, u), punto, u, v, desde, hasta, remate, ancho, vuelos, libre }
})

export function pisoGradas(x, z) {
  const norte = x < -786 && x > -930 && z > 380 && z < 606
  if (!norte && !(x < -1218 && x > -1280 && z > 1543 && z < 1568)) return 0
  for (const { origen, u, v, desde, hasta, remate, ancho, vuelos } of gradasCerro) {
    const dx = x - origen[0], dz = z - origen[1]
    const s = dx * u + dz * v, d = dz * u - dx * v
    if (s < desde || s > hasta + remate || Math.abs(d) > ancho) continue
    if (s > hasta) {
      const borde = [origen[0] + u * hasta - v * d, origen[1] + v * hasta + u * d]
      return Math.max(0.01, (vuelos.at(-1).alto - altitude(...borde)) * (1 - (s - hasta) / remate))
    }
    const q = vuelos.find((q) => s <= q.fin) ?? vuelos.at(-1)
    const t = Math.min(1, Math.max(0, (s - q.s) / (q.arriba - q.s)))
    return Math.max(0.01, q.cota + (q.alto - q.cota) * t - altitude(x, z))
  }
  return 0
}
