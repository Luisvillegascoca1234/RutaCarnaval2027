// Corrección de anchos de toda la Av. Villarroel (6 de Octubre – este de Av. Tacna),
// basada en la aérea Bing z19, Esri 2025-06-21 y panorámicas Street View (fuentes-anchos.md).
// Capa independiente de anchosMedidos.json: desplaza muros, bordillos y medianas
// deslizando las esquinas sobre las calles transversales sin cerrar ninguna bocacalle.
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

// Aristas desplazadas hacia el exterior del bloque (positivo = hacia la calzada
// para manzanas exteriores, o ensanchando la losa en las medianas tipo 0).
// Clave: tipo + '|' + fuente[i] + '|' + fuente[j] -> [avanceInicio, avanceFin] en metros.
const entradas = [
  // Tramo 1: 6 de Octubre (Pasarela Belzu) – Potosí.
  // Se acota en el extremo oeste para despejar las escaleras de la pasarela Belzu.
  [0, '-398.39,118.9', '-486.62,115.13', 1.8, 0.9],
  [1, '-399.73,117.34', '-484.88,113.7', 1.8, 0.9],
  [0, '-489.99,145.02', '-401.86,150.88', 0.3, 1.2],
  [1, '-488.71,146.61', '-403.53,152.27', 0.3, 1.2],

  // Tramo 2: Potosí – Pagador (acera ~2,9 m, calzadas ~6,1–6,2 m, alameda ~15 m).
  [0, '-269.12,131.29', '-390.78,119.22', 2.4, 2.4],
  [1, '-270.27,129.67', '-389.12,117.79', 1.8, 1.8],
  [0, '-394.28,151.5', '-277.37,163.15', 1.2, 1.2],
  [1, '-392.96,153.14', '-279.28,164.47', 0.6, 0.6],

  // Tramo 3: Pagador – Velasco Galvarro (dos cuadras por lado, alameda con glorieta).
  [0, '-218.97,135.59', '-261.47,131.99', 2.1, 2.1],
  [1, '-220.14,133.99', '-259.61,130.64', 1.5, 1.5],
  [0, '-166.26,144.16', '-211.4,136.6', 1.5, 1.5],
  [1, '-167.37,142.45', '-209.58,135.38', 0.9, 0.9],
  [0, '-269.71,163.92', '-237.62,167.11', 1.5, 1.5],
  [1, '-268.59,165.54', '-239.51,168.43', 0.9, 0.9],
  [0, '-229.97,167.85', '-179.36,172.45', 1.5, 1.5],
  [0, '-179.36,172.45', '-172.53,172.29', 1.5, 1.5],
  [1, '-228.83,169.46', '-174.47,173.84', 0.9, 0.9],

  // Tramo 4: Velasco Galvarro – Raika Bakovic (laterales del distribuidor; muros ya
  // coinciden con 2025, sólo se llevan los bordillos al ancho real de acera ~2,8–3,0 m).
  [0, '-96.75,151.19', '-155.52,143.72', 0.7, 0.7],
  [0, '-155.52,143.72', '-158.37,144', 0.7, 0.7],
  [0, '-164.87,173.01', '-89.98,186.2', 0.7, 0.7],
  [0, '62.13,192.39', '-38.34,165.18', 0.6, 0.6],
  // La nave del molino empieza unos 2 m más al este que el plano; así su costado a la
  // Raika Bakovic sigue en línea con las casas de la 6 de Agosto (Bing z19, Esri 2025).
  [0, '-38.34,165.18', '-8.81,54.8', -1.2, 0],
  [1, '-36.51,164.12', '-7.73,56.57', -2.2, 0],
  [0, '-42.21,198.33', '53.89,219.87', 0.6, 0.6],

  // Tramo 5: Raika Bakovic – Av. Brasil. El frente de SeLA se adelanta hacia la Av.
  // Brasil para seguir en línea con el esqueleto (aérea Bing z19).
  [0, '162.97,220.04', '69.46,194.39', 0.9, 0.5],
  [1, '162.9,218.47', '71.34,193.35', 0.6, 0],

  // Tramo 6: Av. Brasil – Tejerina y Tejerina – Borde Este.
  // El esqueleto conserva su muro, retirado tras una acera ancha. Se arriman su bordillo
  // y la explanada sur (donde anchosMedidos había corrido el bordillo al sur) y se ensanchan las dos losas de mediana de ~4,5–6 m a ~10,1 m.
  [0, '225.12,236.54', '184.25,226.6', 1.4, 1.4],
  [0, '184.24,256.72', '279.23,280.18', 2.0, 2.0],
  [1, '185.43,258.55', '277.36,281.23', 1.4, 1.4],
  // Mediana 1 (Brasil – Tejerina): ensanche principalmente hacia el sur (5,6 m).
  [0, '265.48,263.35', '185.94,243.96', 5.6, 5.6],
  // Mediana 2 (Tejerina – Borde Este): ensanche al sur hasta 10,1 m uniformes.
  [0, '384.52,295.61', '277.88,266.55', 3.2, 4.2],
  [0, '278.91,262.93', '385.66,291.29', 0.3, 0.3],

  // Tramo 7A: Borde Este – Av. Tacna (cinturón). En el oeste de la primera manzana
  // norte el bordillo ya rodea la obra redonda (este/trazado.js).
  [0, '449.8,295.08', '402.02,282.39', 2.0, 0.6],
  [1, '448.99,293.67', '403.43,281.57', 0.8, 0.2],
  [0, '399.7,313.92', '440.48,324.45', 1.9, 1.9],
  [1, '400.76,315.74', '438.63,325.52', 0.7, 0.7],
  [0, '510.09,310.12', '457.17,296.97', 2.0, 2.0],
  [1, '509.05,308.32', '459.01,295.89', 0.8, 0.8],
  [0, '447.84,326.35', '500.79,340.03', 1.9, 1.9],
  [1, '448.89,328.18', '498.96,341.11', 0.7, 0.7],

  // Tramo 7B: Este de Av. Tacna (cinturón). La avenida pasa de ~32 m a ~25 m entre muros
  // (~19,5 m entre bordillos) con mediana fina de 3 m.
  [0, '643.23,347.91', '522.46,313.42', 3.4, 4.8],
  [1, '642.18,346.05', '524.32,312.39', 2.0, 3.4],
  [0, '513.21,343.13', '585.76,361.94', 6.2, 5.4],
  [1, '514.28,344.96', '584.45,363.15', 4.8, 4.0],
  [0, '597.14,364.82', '635.87,374.19', 5.2, 4.8],
  [1, '597.7,366.5', '634,375.28', 3.8, 3.4],
]

const ajustes = new Map(entradas.map(([t, a, b, d0, d1]) => [`${t}|${a}|${b}`, [d0, d1]]))
const clave = (p) => `${p[0]},${p[1]}`

export function desplazarVillarroel(ring, fuente, tipo) {
  if ((tipo !== 0 && tipo !== 1) || !fuente || ring.length < 3 || fuente.length !== ring.length) return ring
  const n = ring.length
  let tocado = false
  const marcas = new Array(n)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const a = ajustes.get(`${tipo}|${clave(fuente[i])}|${clave(fuente[j])}`)
    if (a) {
      marcas[i] = a
      tocado = true
    }
  }
  if (!tocado) return ring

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
    // Normal hacia afuera del polígono: opuesta a la normal interior (-uz*giro, ux*giro).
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

// Ensanche real de las tres alamedas/paseos del tramo oeste (park[8], park[12], park[15]).
// Se conserva el vértice 0 exacto para no romper la clave de pavimentoJardin.
const parquesOeste = new Map([
  // Paseo Villarroel (6 de Octubre – Potosí): 9–10,6 m -> ~11,5–12 m.
  [
    '-410.93,129.45',
    [
      [-410.93, 129.45],
      [-481.57, 125.55],
      [-483.84, 126.4],
      [-485.26, 130.58],
      [-484.97, 134.1],
      [-481.57, 135.75],
      [-411.21, 142.28],
      [-407.81, 140.25],
      [-406.39, 136.0],
      [-406.96, 132.4],
    ],
  ],
  // Alameda Villarroel (Potosí – Pagador): 14,0 m -> ~15,0 m.
  [
    '-284.12,140.23',
    [
      [-284.12, 140.23],
      [-376.6, 129.95],
      [-382.84, 130.55],
      [-385.96, 133.25],
      [-386.25, 137.11],
      [-385.4, 140.9],
      [-382.84, 143.6],
      [-370.08, 145.95],
      [-287.24, 155.03],
      [-280.71, 153.55],
      [-278.44, 151.4],
      [-279.01, 144.4],
    ],
  ],
  // Alameda de la glorieta (Pagador – Velasco Galvarro): 14,3 m -> ~14,8 m.
  [
    '-187.94,147.89',
    [
      [-187.94, 147.89],
      [-252.34, 142.4],
      [-257.17, 146.19],
      [-257.45, 150.16],
      [-256.31, 154.5],
      [-252.06, 157.18],
      [-184.82, 163.43],
      [-181.42, 160.25],
      [-180.57, 152.3],
      [-182.55, 149.65],
    ],
  ],
])

export const parquesVillarroel = (ring) => parquesOeste.get(ring[0].join()) || ring
