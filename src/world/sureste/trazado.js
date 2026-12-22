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
  // Esquinas de pocos metros entre esas medianeras.
  '-555.57,1824.8', '-553.23,1826.61', '-550.28,1826.23', '-492.91,1618.74', '-493.24,1616.12', '-495.59,1614.31', '-560.49,1698.06', '-563.12,1698.32', '-565,1700.62', '-564.7,1703.57', '-1095.98,1445.33', '-1095.48,1446.97', '-1095.37,1453.01', '-1074.19,1462.73', '-1072.18,1462.23', '-1063.7,1463.01', '-1062.05,1462.79', '-594.7,1750.2', '-596.42,1750.73',
  // Quiebre de Brasil y Montesinos, que ya ocupa la ochava.
  '-32.12,917.97',
  // Bordes interiores de los patios dibujados en patios.js: el colegio al norte
  // de Ayacucho y la manzana de la nave, la cancha y el graderío.
  '-393.16,1242.84', '-373.76,1248.81', '-371.76,1248.36', '-363.41,1219.72', '-363.87,1217.73', '-383.1,1211.94', '-385.12,1212.38', '-393.48,1241.03',
  '-318.37,934.06', '-317.18,932.66', '-309.35,901.07',
  '-305.61,895.52', '-306.65,896.82', '-317.47,936.22', '-315.96,937.86', '-294.71,943.58', '-293.08,942.07', '-281.96,902.95', '-283.47,901.31', '-303.96,895.33',
  '-282.71,914.3', '-283.69,915.62', '-291.4,948.01', '-289.94,949.75', '-276.96,952.68', '-275.18,951.06', '-267.47,918.67', '-269.1,916.88', '-281.09,914.03',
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
  // Colegio al norte de Ayacucho, manzana de la cancha y nave deportiva.
  [[-387, 1206], [-352, 1216], [-368, 1254], [-396, 1247]],
  [[-337, 892], [-268, 904], [-279, 958], [-347, 938]],
  [[-180, 1774], [-147, 1784], [-160, 1840], [-197, 1829]],
]
export const enPatiosSureste = (x, z) => patios.some((r) => dentro(r, x, z))
