// Fondos de lote de las manzanas que rodean el hospital, dibujados en
// arceSur.js con sus galpones, jardines y patios: ahí no van las viviendas de
// relleno. Cada franja parte de una arista del contorno hacia el interior de
// la manzana: [x, z, x final, z final, fondo].
const franjas = [
  [-1052.79, 1783.65, -974.46, 1797.19, 30], // San Felipe
  [-974.46, 1797.19, -996.02, 1891.33, 33], // 6 de Octubre hasta Arce
  [-998.37, 1902.08, -1008.46, 1957.8, 17],
  [-1008.46, 1957.8, -1016.53, 2002.8, 17],
  [-998.81, 1967.44, -945.53, 1975.46, 44], // vía de servicio, hasta Santa Bárbara
  [-945.53, 1975.46, -898.82, 1982.68, 44],
  [-878.39, 1933.59, -827.35, 1939.83, 14], // terraza de Arce
  [-888.6, 1981.6, -878.39, 1933.59, 13], // paseo de Tarija
]
// Muro de Arce, escalerilla y muro curvo de la vía: cierran al peatón el paseo
// de Tarija, que en el recorrido sólo se mira. conjunto es el de
// jardinesNorte.js; aquí no dibuja nada, la obra está en 'paseoArcS'.
const cierres = [
  [[-826.9, 1937.9], [-888.4, 1930.35], [-891.3, 1930.1]],
  [[-885.2, 1968.3], [-889.5, 1967.4], [-893.4, 1968.6], [-896.3, 1970.6], [-898.6, 1972.6], [-899, 1976]],
  [[-886.9, 1974.4], [-899, 1976]],
]
export function paseoTarija(conjunto) {
  const [x, z] = [-888, 1950]
  conjunto(x, z, 0, (bloqueo) => {
    for (const linea of cierres) for (let i = 1; i < linea.length; i++) {
      const [a, b] = linea[i - 1], [c, d] = linea[i], n = Math.ceil(Math.hypot(c - a, d - b) / .5)
      for (let k = 0; k <= n; k++) bloqueo(a + (c - a) * k / n - x, b + (d - b) * k / n - z, .32)
    }
    return () => {}
  })
}
export function enPatiosArceSur(x, z) {
  if (x < -1060 || x > -820 || z < 1780 || z > 2030) return false
  return franjas.some(([a, b, c, d, fondo]) => {
    const L = Math.hypot(c - a, d - b), u = (c - a) / L, v = (d - b) / L
    const s = (x - a) * u + (z - b) * v, t = (z - b) * u - (x - a) * v
    return s > -2 && s < L + 2 && t > 0 && t < fondo
  })
}
