// Calles de La Rotonda al hospital. El mapa las dibuja de diez u once metros
// entre fachadas y casi todas son de ocho a diez: casi siempre sobra en el lado
// oeste o en el sur. Los metros salen de proyectar al suelo las panorámicas de
// 2015-2016, con la cámara a 3 m sobre la calzada (2,8 sobre la acera), y del
// satélite; donde no hay panorámica (6 de Octubre y Arce junto al hospital,
// Ballivián al oeste de Potosí y su escalinata) sólo del satélite.
//
// paños: [x, z] del comienzo y del final en el contorno original, y metros que
// avanza hacia la calle en cada extremo. Con negativo, se retira.
const manzanas = [
  // Entre 6 de Octubre y Potosí, de Aldana a Ballivián.
  [[-885.8, 1598.89, .7], [-801.09, 1627.38, 2.1], [-822.98, 1697.87, 2.1, 2.4], [-826, 1732.78, 0], [-910.78, 1728.57, 0]],
  // De Ballivián a San Felipe, con la línea que la parte en dos.
  [[-920.05, 1760.98, 0], [-914.17, 1739.01, 2.4], [-826.46, 1743.37, 1.9], [-826.62, 1789.18, 0]],
  [[-920.06, 1760.99, 0], [-826.63, 1789.19, 1.9], [-829, 1808.47, 0], [-928.09, 1791.13, 0]],
  // Aldana norte, a los dos lados de 6 de Octubre.
  [[-770.26, 1531.6, 2.3], [-797.89, 1617.27, .8], [-882.14, 1588.94, 0], [-850.94, 1506.76, 0]],
  [[-866.1, 1502.19, 0], [-897.15, 1583.98, .7], [-973.42, 1559.27, 0], [-966.31, 1537.5, 0]],
  // Aldana sur, de Soria Galvarro a 6 de Octubre, y la acera oeste de esta.
  [[-988.95, 1602.81, 0], [-976.86, 1569.3, 1.7], [-900.81, 1593.94, 2.3], [-956.92, 1749.48, 0], [-1033.26, 1725.64, 0]],
  // Entre Presidente Montes y La Plata.
  [[-1138.97, 1692.61, -.4], [-1207.59, 1665.89, 1.2], [-1181.07, 1584.3, 2.6], [-1103.61, 1613.69, .1, 1.1], [-1131.89, 1694.51, 0]],
  // Presidente Montes, acera oeste.
  [[-1213.83, 1570.91, 0], [-1191.87, 1580.02, 2.8], [-1218.86, 1663.05, 0], [-1316.04, 1624.31, 0]],
  [[-1329.48, 1640.38, 0], [-1221.95, 1674.63, 2.5], [-1244.22, 1736.93, 0], [-1261.85, 1733.81, 0]],
  // Ballivián sur, a los dos lados de La Plata.
  [[-1233.17, 1736.86, 0], [-1211.45, 1675.76, 1.4], [-1135.51, 1705.38, 0], [-1153.04, 1754.12, 0]],
  [[-1141.95, 1756.03, 0], [-1125.1, 1707.8, 2.3, 5.5], [-1094.74, 1719.82, 5.5, 2], [-1050.32, 1726.66, 0], [-1063.74, 1768.84, 0]],
  // San Felipe norte, junto a Soria Galvarro.
  [[-954.65, 1750.2, 2.3], [-966.9, 1783.74, 2.7, 1.5], [-1049.6, 1769.43, 0], [-1033.27, 1725.65, 0]],
  // Al oeste del hospital.
  [[-1052.79, 1783.65, 0, -1], [-974.46, 1797.19, 2.2], [-996.02, 1891.33, 2.3], [-1072.71, 1877.5, 0]],
  [[-1075.2, 1888.23, 0], [-998.37, 1902.08, 2.2], [-1008.46, 1957.8, 2.2, 1], [-1016.53, 2002.8, 0], [-1107, 1984.05, 0]],
  // El hospital, corrido entero hacia el este.
  [[-962.3, 1799.2, 0], [-865.4, 1815.95, 1.2, 3.6], [-890, 1929.2, 3.6, 2], [-897.4, 1963.6, 0], [-943, 1952.5, 0], [-946.3, 1968.3, 0],
    [-990.6, 1961.65, 0], [-994.6, 1959.9, -2], [-996.6, 1956.9, -2], [-996.1, 1953.4, -2], [-979.6, 1878.2, -2]],
  // Entre Tarija y Potosí.
  [[-857.94, 1818.88, 0], [-812.65, 1826.84, 2.9, 3.2], [-817.45, 1863.14, 3.2, 3.9], [-825.4, 1928.48, -1], [-876.49, 1922.23, -3.2, -4.1]],
  // La iglesia se corre con el hospital: el paseo de gradas conserva su ancho.
  [[-888.6, 1981.6, -2, -4], [-878.39, 1933.59, .5], [-827.35, 1939.83, 2], [-847.41, 2042.2, 0], [-897, 2027.2, 0], [-890.2, 1986, 0, -2]],
  // Potosí al norte de Aldana, acera oeste, hasta Sucre.
  [[-741.58, 1441.12, 2.7], [-767.03, 1521.5, 0], [-847.25, 1496.8, 0], [-818.52, 1417.68, 0]],
  [[-711.01, 1350.75, 2.6], [-738.28, 1431.05, 0], [-814.81, 1407.73, 0], [-784.52, 1328.44, 0]],
  // La Plata, acera oeste. De Murguía a Aldana es una sola línea y arriba está bien: gira.
  [[-1177.76, 1574.22, 0], [-1057.01, 1447.33, 0], [-1049.7, 1449.55, 0, 2], [-1100.18, 1603.65, -.6]],
  [[-1037.25, 1413.13, -1.94], [-1037.85, 1411.85, 0], [-1114.13, 1385.87, 0], [-1095.14, 1333.89, 0], [-1017.77, 1356.78, 2.7]],
]
// El bordillo de La Plata sigue recto delante de la plaza de los juegos.
const bordillos = [[-1045.41, 1441.34, -1042.86, 1442.22]]

const redondo = (v) => Math.round(v * 100) / 100
// Cada esquina va al encuentro de sus dos paños ya desplazados.
export function rotonda(mover) {
  mover(...bordillos)
  for (const r of manzanas) {
    const n = r.length
    const paño = r.map(([x, z, ini, fin = ini], i) => {
      const [a, b] = r[(i + 1) % n], L = Math.hypot(a - x, b - z)
      const nx = (b - z) / L, nz = (x - a) / L
      return { x: x + nx * ini, z: z + nz * ini, a: a + nx * fin, b: b + nz * fin, u: (a - x) / L, v: (b - z) / L }
    })
    r.forEach(([x, z], i) => {
      const p = paño[(i + n - 1) % n], q = paño[i]
      const cruz = p.u * q.v - p.v * q.u
      let X = (p.a + q.x) / 2, Z = (p.b + q.z) / 2
      if (Math.abs(cruz) > .42) {
        const pu = p.a - p.x, pv = p.b - p.z, qu = q.a - q.x, qv = q.b - q.z
        const t = ((q.x - p.x) * qv - (q.z - p.z) * qu) / (pu * qv - pv * qu)
        X = p.x + pu * t; Z = p.z + pv * t
      }
      if (Math.hypot(X - x, Z - z) > .02) mover([x, z, redondo(X), redondo(Z)])
    })
  }
}
