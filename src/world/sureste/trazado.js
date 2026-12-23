// Ajustes de trazado de la zona sureste. Sin dependencias pesadas: lo leen la
// geometría de las manzanas, las cubiertas y las pruebas.
import { anchos } from './anchos'
import { chaflanes } from './chaflanes'
import { rotonda } from './rotonda'

// Chaflanes: bisel(x, z, a, b, corte, calle, frente), con (x, z) el vértice de
// la línea municipal y (a, b) el del bordillo, los dos en el contorno original.
export function chaflanesSureste(bisel) {
  for (const q of chaflanes) bisel(...q)
}

// Anchos de calle: align(inset, [x, z, a, b], ...) mueve muro y bordillo de una
// arista, como en lineaMunicipal.js; aceraAncha(borde, ensanche) sólo el muro.
export function anchosSureste(align, _, mover) {
  rotonda(mover)
  for (const [d, ...aristas] of anchos) align(d, ...aristas)
  // Aldana y Potosí junto a la iglesia: con las fachadas en su sitio (rotonda.js), aceras de metro y medio.
  align({ muro: .223, borde: .35 },
    [-897.15, 1583.98, -973.42, 1559.27], [-896.26, 1585.85, -975.31, 1560.23],
    [-976.86, 1569.3, -900.81, 1593.94], [-977.78, 1567.42, -898.88, 1592.99])
  align({ muro: 0, borde: .1 },
    [-801.09, 1627.38, -826, 1732.78, 2], [-799.22, 1626.42, -824.63, 1734.35, 2],
    [-815.41, 1733.41, -791.02, 1630.7, 2], [-817.04, 1734.8, -792, 1628.81, 2])
  // Potosí, de Sucre a Aldana, con las mismas aceras.
  align({ muro: 0, borde: .1 },
    [-711.01, 1350.75, -738.28, 1431.05], [-709.09, 1349.76, -737.33, 1432.91], [-728.09, 1434, -700.73, 1353.44], [-730.02, 1435.02, -701.69, 1351.61],
    [-741.58, 1441.12, -767.03, 1521.5], [-739.69, 1440.13, -766.05, 1523.37], [-756.88, 1524.57, -731.4, 1444.08], [-758.77, 1525.57, -732.39, 1442.25],
    [-770.26, 1531.6, -797.89, 1617.27], [-768.36, 1530.61, -796.92, 1619.17], [-787.82, 1620.6, -760.11, 1534.67], [-789.71, 1621.56, -761.09, 1532.81])
  // La acera este se retira donde el pie del muro queda más lejos que en el mapa.
  align({ muro: [-.4, -1.3], borde: [-.3, -1.2] }, [-787.82, 1620.6, -760.11, 1534.67], [-789.71, 1621.56, -761.09, 1532.81])
  align({ muro: -1.6, borde: -1.5 }, [-816.09, 1792.13, -815.86, 1744], [-817.62, 1793.26, -817.36, 1742.4])
  align(-.4, [-813.96, 1928.18, -801.45, 1828.65], [-815.65, 1929.59, -802.74, 1826.92])
  // 6 de Octubre, de Sucre a Aldana: 9 m entre fachadas hasta Murguía y de 8 a 8,8 después.
  align({ muro: 2.88, borde: 3 }, [-833.7, 1413.18, -862.4, 1492.23], [-831.74, 1412.19, -861.47, 1494.07])
  align({ muro: 3.93, borde: 4.05 }, [-847.25, 1496.8, -818.52, 1417.68], [-849.2, 1497.77, -819.44, 1415.83])
  align({ muro: [3.25, 3.35], borde: [3.25, 3.35] }, [-866.1, 1502.19, -897.15, 1583.98], [-864.13, 1501.21, -896.26, 1585.85])
  align({ muro: [3.55, 4.45], borde: [3.55, 4.45] }, [-882.14, 1588.94, -850.94, 1506.76], [-884.09, 1589.86, -851.84, 1504.91])
  // 6 de Octubre, de Aldana a Ballivián: la acera oeste mide metro y medio largo.
  align({ muro: 2.39, borde: 2.6 }, [-900.81, 1593.94, -956.92, 1749.48], [-898.88, 1592.99, -956.01, 1751.34])
  // Montesinos, de Soria Galvarro a 6 de Octubre: diez metros escasos entre fachadas, no quince.
  align({ muro: 0, borde: 0 }, [-653.73, 792.2, -613, 800.91], [-653.13, 790.79, -611.04, 799.79])
  align({ muro: [2.4, 3.05], borde: [2.6, 3.25] }, [-608.58, 785.7, -644.21, 778.08], [-607.47, 787.47, -645.65, 779.3])
  mover([-658.54, 788.8, -658.54, 788.77], [-657.16, 790.5, -656.82, 788.76], [-653.73, 792.2, -653.2, 789.46], [-613, 800.91, -612.32, 797.4])
  // Soria Galvarro, de Montesinos a Caro: de doce metros al norte a diez en Caro, no dieciséis.
  align({ muro: [3.4, 3.3], borde: [2.7, 2.6] }, [-717.68, 779.22, -729.25, 828.54], [-715.85, 777.83, -728.18, 830.53])
  align({ muro: [3.1, 1.2], borde: [3.1, 1.2] }, [-714.28, 833.9, -703.27, 786.98], [-716.05, 834.87, -704.26, 784.65])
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
  // Velasco Galvarro, de San Felipe a Arce: la vereda oeste, a su sitio en las panorámicas.
  align(3.5, [-621.77, 1860.74, -645.97, 1957.51], [-619.93, 1859.57, -644.86, 1959.26])
  // Tarapacá, de Montesinos a Herrera: la vereda oeste está once metros más al este.
  align(11, [233.59, 881.78, 213.7, 954.2], [235.42, 880.73, 214.75, 955.98])
  // Cochabamba, medida por el pie de los muros en las panorámicas: 11,8 m de
  // Pagador a Velasco Galvarro; de 12,3 en Velasco a 14,5 en la 6 de Agosto.
  align(1.9, [-398.59, 1026.17, -478.95, 1006.2], [-397.54, 1027.97, -480.73, 1007.3])
  align(2.1, [-480.09, 1022.2, -405.45, 1040.74], [-481.18, 1020.38, -403.58, 1039.66])
  align({ muro: [5.8, 5.6], borde: [5.8, 5.6] }, [-296.03, 1047.52, -387.33, 1025.35], [-294.93, 1049.32, -389.26, 1026.65])
  align({ muro: [4.5, 0.9], borde: [4.5, 0.9] }, [-390.72, 1046.71, -301.26, 1068.01], [-391.77, 1044.92, -299.42, 1066.9])
  // Ayacucho, de Velasco Galvarro a 6 de Agosto: de doce metros a once y medio. La acera
  // norte baja entera; el chaflán de siete metros la une a la esquina de la avenida.
  align({ oeste: 2.6 }, [-333.58, 1165.79, -417.12, 1139.34], [-334.1, 1167.2, -418.96, 1140.33])
  mover([-333.58, 1165.79, -334.85, 1169.79])
  // Avenida del Ejército, de 6 de Agosto a Raika Bakovic: 26 metros. Sobraba al
  // norte en toda la cuadra y al sur sólo en la esquina de la avenida.
  align({ muro: [3.3, 3.7], borde: [3.3, 3.7] }, [-172.57, 1070.21, -269.51, 1042.51], [-171.51, 1072.07, -271.32, 1043.56])
  align({ muro: [2, 0], borde: [2, 0] }, [-277.37, 1073.49, -179.45, 1098.41], [-278.45, 1071.67, -177.62, 1097.33])
  // Santa Bárbara, de La Plata a Potosí: de 11 a 16 metros entre fachadas, no de 16 a 32.
  // La vereda sur coincide con el satélite; la norte quedaba dentro de los patios.
  align({ muro: [9.5, 17.1], borde: [9.5, 17.1] }, [-1117.96, 1979.37, -1210.37, 1951.99], [-1116.93, 1981.23, -1212.29, 1952.98])
  // Su esquina de La Plata va ocho metros más al este.
  align({ muro: [-8, 0], borde: [-8, 0] }, [-1210.37, 1951.99, -1183.71, 1872.96], [-1212.29, 1952.98, -1184.72, 1871.27])
  // Al oeste de La Plata la nave de calamina sólo deja un pasaje de cuatro metros y medio.
  mover([-1227.15, 1968.3, -1229.2, 1978.8], [-1254.65, 1961.41, -1256.8, 1972.2], [-1259.71, 1957.06, -1262.8, 1964.2])
  // La 6 de Octubre llega a Santa Bárbara dos metros más al este.
  align({ muro: [0, 2], borde: [0, 2] }, [-1008.46, 1957.8, -1016.53, 2002.8], [-1006.98, 1958.07, -1015.32, 2004.58])
  align({ muro: [-1.8, 0], borde: [-1.8, 0] }, [-1005.55, 2005.06, -998.81, 1967.44], [-1007.28, 2006.24, -1000.03, 1965.74])
  align({ muro: [8.8, 7.4], borde: [8.8, 7.4] }, [-1016.53, 2002.8, -1107, 1984.05], [-1015.32, 2004.58, -1108.9, 1985.19])
  align({ muro: [7.6, 8.8], borde: [7.6, 8.8] }, [-906.8, 2025.2, -1005.55, 2005.06], [-905.61, 2026.97, -1007.28, 2006.24])
  align({ muro: [3.2, 7.4], borde: [3.2, 7.4] }, [-847.41, 2042.2, -897, 2027.2], [-846.26, 2044.12, -898.69, 2028.25])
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
