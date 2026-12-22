// Ajustes de trazado de la zona sureste. Sin dependencias pesadas: lo leen la
// geometría de las manzanas, las cubiertas y las pruebas.
import { anchos } from './anchos'
import { chaflanes } from './chaflanes'

// Chaflanes: bisel(x, z, a, b, corte, calle, frente), con (x, z) el vértice de
// la línea municipal y (a, b) el del bordillo, los dos en el contorno original.
export function chaflanesSureste(bisel) {
  for (const q of chaflanes) bisel(...q)
}

// Anchos de calle: align(inset, [x, z, a, b], ...) mueve muro y bordillo de una
// arista, como en lineaMunicipal.js; aceraAncha(borde, ensanche) sólo el muro.
export function anchosSureste(align) {
  for (const [d, ...aristas] of anchos) align(d, ...aristas)
  // Soria Galvarro, de Aldana a Arce: el mapa ponía el muro oeste siete metros
  // dentro de las casas. Nueve metros entre fachadas hasta San Felipe y doce
  // hasta Arce, medidos en el satélite. Al este, sólo desde Ballivián.
  align({ muro: [7.2, 7.4], borde: [7.2, 7.4] }, [-992.08, 1564.92, -1047.7, 1719.1])
  align({ muro: [6.5, 6.7], borde: [6.5, 6.7] }, [-990.1, 1563.87, -1046.71, 1720.76])
  align({ muro: [-2.7, 0], borde: [-2.7, 0] }, [-1049.6, 1769.43, -1033.27, 1725.65], [-1051.64, 1770.6, -1036.23, 1727.14])
  align(-3.3, [-1072.71, 1877.5, -1052.79, 1783.65], [-1074.5, 1878.7, -1053.95, 1781.92])
  align({ muro: [8.4, 7.1], borde: [8.4, 7.1] }, [-1050.32, 1726.66, -1063.74, 1768.84], [-1048.33, 1725.36, -1062.7, 1770.52])
  // 6 de Octubre frente al hospital: diez metros entre fachadas, no trece.
  align(3, [-974.46, 1797.19, -996.02, 1891.33], [-972.64, 1795.98, -994.88, 1893.06])
  align(2.4, [-998.37, 1902.08, -1016.53, 2002.8, 2], [-996.63, 1900.87, -1015.32, 2004.58, 2])
  align(3.2, [-1063.78, 1779.57, -1084.91, 1879.09], [-1061.98, 1778.34, -1083.74, 1880.82])
}

// Aristas que no son fachada: 'x,z' del vértice inicial en el contorno original.
export const medianerasSureste = [
  // Plaza de los juegos, jardín del colegio e isleta del estacionamiento de la
  // estación: ya están dibujados por dentro y sus bordes son abiertos.
  '-1123.91,1412.63', '-1116.71,1392.92', '-1085.12,1403.68', '-1091.07,1422.67',
  '-1093.19,1436.33', '-1093.69,1447.97', '-1094.98,1454.82', '-1071.2,1460.29', '-1061.04,1461.52', '-1057.01,1447.33',
  '-595.29,1752.64', '-611.24,1750.2', '-596.49,1694.28', '-590.65,1695.97', '-605.19,1745.74', '-602.43,1749.44',
  // Entrada de la estación, con sus verjas y su hastial, y borde del andén
  // hacia la playa de vías.
  '-525.11,1708.73', '-562.66,1705.24', '-548.67,1824.14',
]

// Playa de vías entre el andén y los fondos de Raika Bakovic.
export const vias = [[-444, 1446], [-428, 1452], [-430, 1482], [-411, 1496], [-420, 1554], [-416, 1576], [-392, 1586], [-388, 1622], [-396, 1652], [-414, 1660], [-416, 1674], [-404, 1696], [-385, 1706], [-361, 1716], [-362, 1734], [-390, 1784], [-412, 1792], [-440, 1852], [-480, 1850], [-492, 1866], [-548, 1848], [-548.7, 1824.1], [-492.9, 1618.7], [-470, 1530], [-452, 1480]]
const dentro = (r, x, z) => r.reduce((q, [a, b], i) => { const [c, d] = r[(i + 1) % r.length]; return b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a ? !q : q }, false)

// Puntos donde no debe levantarse una casa interior genérica.
const patios = [
  vias,
  // Mercado Bolívar, con sus naves propias.
  [[-30.76, 1443.61], [67.74, 1473.19], [41.72, 1563.37], [-56.26, 1532.25]],
  // Patio y cancha del colegio de Montesinos.
  [[12, 884], [82, 897], [76, 927], [8, 908]],
]
export const enPatiosSureste = (x, z) => patios.some((r) => dentro(r, x, z))
