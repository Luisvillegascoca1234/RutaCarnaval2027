// Corrección de anchos de la Av. 6 de Agosto junto a la Plazuela Jach'a Flores
// (Villarroel – calle transversal al sur de Aroma, z 185…333), basada en la aérea
// Bing z19 calibrada contra Esri 2025-06-21 y las panorámicas Street View
// (medidas_bolivar_6agosto.txt).
// Capa independiente de anchosMedidos.json: desplaza muros y bordillos deslizando
// las esquinas sobre las calles transversales, sin alterar la Av. Villarroel
// (z < 185) ni la Av. 6 de Agosto al sur de z 333 (~29 m ya verificados).
const DET_MIN = 0.12

function areaSigno(ring) {
  let s = 0
  for (let i = 0; i < ring.length; i++) {
    const [x, z] = ring[i]
    const [a, b] = ring[(i + 1) % ring.length]
    s += x * b - a * z
  }
  return Math.sign(s)
}

// Aristas desplazadas hacia el exterior del bloque (positivo = hacia la calzada,
// negativo = retranqueo hacia el interior de la manzana).
// Clave: tipo + '|' + fuente[i] + '|' + fuente[j] -> [avanceInicio, avanceFin] en metros.
const entradas = [
  // Frente este entre Villarroel y Aroma (bloques #547/#548):
  // En las fotos y aéreas la calzada este mide ~10,8–11,2 m del murete al bordillo
  // y la acera ~4,5–4,9 m. El juego dejaba ~4 m de asfalto sobrante por este lado.
  [0, '-65.22,280.59', '-42.21,198.33', 3.9, 4.0],
  [1, '-63.36,279.5', '-41.15,200.1', 3.6, 3.6],

  // Frente este entre Aroma y la transversal (bloques #545/#546):
  // Empalma en línea continua el borde real de Aroma (norte) con la avenida de 29 m
  // al sur de z 333 (bloque #543/#544, sin tocar).
  [0, '-81.02,321.82', '-67.59,287.84', 0.2, 3.2],
  [1, '-79.09,320.78', '-66.67,289.6', 0.4, 3.2],
]

// Esquina suroeste de Aroma (bloque #601, vértice [6]):
// anchosSeisAgosto desliza este quiebre 9 m al norte por ángulo rasante con el tramo sur.
// Se recoloca sobre el plano real de la fachada (Bing/Esri 2025) conservando el largo original.
const verticesFijos = new Map([['1|-98.67,303.72', [-100.3, 303.7]]])

const ajustes = new Map(entradas.map(([t, a, b, d0, d1]) => [`${t}|${a}|${b}`, [d0, d1]]))
const clave = (p) => `${p[0]},${p[1]}`

export function desplazarJacha(ring, fuente, tipo) {
  if ((tipo !== 0 && tipo !== 1) || !fuente || ring.length < 3 || fuente.length !== ring.length) return ring
  const n = ring.length
  let tocado = false
  const marcas = new Array(n)
  let fijo = false
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const a = ajustes.get(`${tipo}|${clave(fuente[i])}|${clave(fuente[j])}`)
    if (a) {
      marcas[i] = a
      tocado = true
    }
    if (verticesFijos.has(`${tipo}|${clave(fuente[i])}`)) fijo = true
  }
  if (!tocado && !fijo) return ring
  if (!tocado) {
    return ring.map((p, i) => verticesFijos.get(`${tipo}|${clave(fuente[i])}`) || p)
  }

  const giro = areaSigno(ring)
  const aristas = new Array(n)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const [x0, z0] = ring[i]
    const [x1, z1] = ring[j]
    const L = Math.hypot(x1 - x0, z1 - z0)
    const ux = L > 1e-6 ? (x1 - x0) / L : 0
    const uz = L > 1e-6 ? (z1 - z0) / L : 0
    const m = marcas[i]
    if (!m || L < 1e-6) {
      aristas[i] = { px: x0, pz: z0, ux, uz, L, movida: false }
      continue
    }
    const outX = uz * giro
    const outZ = -ux * giro
    const ax = x0 + outX * m[0]
    const az = z0 + outZ * m[0]
    const bx = x1 + outX * m[1]
    const bz = z1 + outZ * m[1]
    const L2 = Math.hypot(bx - ax, bz - az)
    aristas[i] = {
      px: ax,
      pz: az,
      ux: L2 > 1e-6 ? (bx - ax) / L2 : ux,
      uz: L2 > 1e-6 ? (bz - az) / L2 : uz,
      L: L2,
      movida: true,
    }
  }

  return ring.map((p, i) => {
    const prev = aristas[(i - 1 + n) % n]
    const cur = aristas[i]
    if (!prev.movida && !cur.movida) return p
    const det = prev.ux * cur.uz - prev.uz * cur.ux
    if (Math.abs(det) > DET_MIN) {
      const dx = cur.px - prev.px
      const dz = cur.pz - prev.pz
      const t = (dx * cur.uz - dz * cur.ux) / det
      return [prev.px + t * prev.ux, prev.pz + t * prev.uz]
    }
    const ex = prev.px + prev.ux * prev.L
    const ez = prev.pz + prev.uz * prev.L
    return [(ex + cur.px) * 0.5, (ez + cur.pz) * 0.5]
  })
}

// Huella real de la Plazuela Jach'a Flores en el plano/minimapa (z 191…276).
// Conserva el vértice 0 (-80.71, 270.45) que identifica el parque en cityCore.js.
const huellaPlazuela = [
  [-80.71, 270.45],
  [-60.35, 196.2],
  [-81.8, 191.1],
  [-85.13, 273.5],
  [-84.45, 275.8],
  [-82.45, 275.8],
  [-81.13, 273.5],
]

export const parqueJacha = (ring) =>
  ring[0][0] === -80.71 && ring[0][1] === 270.45 ? huellaPlazuela : ring
