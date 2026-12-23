// Segunda calzada de la Av. Panamericana, de la curva de Linares hasta pasada la cancha
// Iuricancho: hormigón, del lado del cerro, separada de la vieja por una jardinera
// angosta. No está en el mapa ni en las panorámicas de 2015; se lee en la vista aérea
// de 2025. Sin dependencias: lo leen el trazado, los pisos y el mobiliario.

// Eje de la jardinera, partido en los pasos de peatones de Petot y de Camacho. Van en
// lugar de la cuña de roca y de la isleta que el mapa ponía en medio.
export const jardineras = [
  [[-1582, 1515], [-1572, 1512.8], [-1561.5, 1511.4], [-1549, 1510.4], [-1541.5, 1512.1], [-1534.5, 1516], [-1520, 1526], [-1500, 1540], [-1486, 1549.2]],
  [[-1482, 1551.8], [-1470, 1560], [-1460, 1567], [-1448, 1573.8], [-1440, 1577], [-1430, 1579], [-1420, 1580.6], [-1411, 1582]],
  [[-1407, 1582.6], [-1400, 1584], [-1386.5, 1588.6], [-1374, 1594.6], [-1367.8, 1602.6], [-1361.2, 1619.6]],
]
const ANCHO = 1.1
const { hypot, max, min } = Math

// Línea paralela a d metros, hacia el cerro si es positivo.
export const paralela = (p, d) => p.map(([x, z], i) => {
  const [a, b] = p[max(0, i - 1)], [c, e] = p[min(p.length - 1, i + 1)], l = hypot(c - a, e - b)
  return [+(x - (e - b) / l * d).toFixed(2), +(z + (c - a) / l * d).toFixed(2)]
})
export const contornoJardinera = (p) => [...paralela(p, -ANCHO / 2), ...paralela(p, ANCHO / 2).reverse()]

// Eje de la calzada nueva. Pasada la última manzana sigue por la ladera, al lado de la
// vieja, y muere contra un muro. En la vista aérea sigue hasta z 1722, pero el cerro del
// juego sube ahí mucho más que el de verdad y quedaba como un trampolín.
const ladera = [
  [-1361.6, 1630], [-1354, 1643.5], [-1346.6, 1655.5], [-1342.2, 1668], [-1340.9, 1679],
]
export const calzadaNueva = [...paralela(jardineras.flat(), 5), ...ladera]
// Su losa: hasta debajo de la acera entre manzanas, y entre bordillos en la ladera.
export const losaNueva = [[6, ...paralela(jardineras.flat(), 6).flat()], [4.4, ...calzadaNueva.at(-ladera.length - 1), ...ladera.flat()]]

// Lo que el mapa mete en la calzada, por el vértice original: su sitio nuevo.
const sitio = new Map([
  // Linares a Petot.
  [-1562.68, 1523.15, -1563, 1521.6], [-1556.04, 1523.81, -1555.5, 1520.9], [-1546.42, 1526.29, -1546.6, 1521.6], [-1538.23, 1529.56, -1538.6, 1525.2], [-1485.79, 1562.13, -1484.9, 1560.3],
  [-1561.63, 1524.76, -1561.9, 1523.3], [-1546.89, 1527.71, -1546.9, 1523.4], [-1538.91, 1530.91, -1539.4, 1526.9], [-1487.45, 1562.86, -1486.7, 1561.5],
  // Petot a Camacho.
  [-1481.61, 1564.3, -1481.3, 1563.3], [-1443.61, 1582.11, -1445.5, 1586.3], [-1410.24, 1594.65, -1411.2, 1591.3],
  [-1480.48, 1566.49, -1480.2, 1565.4], [-1444.19, 1583.49, -1446, 1587.7], [-1412.22, 1595.51, -1412.9, 1592.9],
  // De Camacho a la cancha. Entre las dos manzanas vuelve a caber el pasaje de Camacho.
  [-1413.02, 1613.2, -1412.9, 1612.4], [-1404.96, 1593.66, -1406.6, 1596], [-1405.84, 1587.2, -1405.2, 1593.6], [-1405.04, 1583.41, -1403.6, 1592.7],
  [-1387.31, 1589.64, -1390.3, 1596.6], [-1374.77, 1595.66, -1380.2, 1601.6], [-1368.61, 1603.42, -1375.3, 1607.4], [-1357.25, 1630.79, -1367, 1627.2],
  [-1411.01, 1612.27, -1411.4, 1611.2], [-1403.42, 1593.86, -1405.3, 1597], [-1403.93, 1585.39, -1403.9, 1594.2],
  [-1387.89, 1591.03, -1390.9, 1597.9], [-1375.73, 1596.86, -1381.2, 1602.7], [-1369.92, 1604.18, -1376.5, 1608.1], [-1360.09, 1628.33, -1369, 1625.9],
  [-1354.33, 1631.76, -1366.2, 1627.6], [-1353.62, 1635.97, -1362.4, 1637.4], [-1363.05, 1643, -1366.4, 1643],
  [-1357.33, 1629.2, -1368.4, 1627.1], [-1357.53, 1630.7, -1367.7, 1628.6], [-1355.35, 1632.65, -1365.9, 1631.2], [-1354.87, 1635.47, -1363.8, 1637.2], [-1363.43, 1641.85, -1367, 1641.85],
].map(([x, z, X, Z]) => [x + ',' + z, [X, Z]]))

export const desplazarPanamericana = (ring, fuente) =>
  fuente.some((v) => sitio.has(v.join())) ? ring.map((p, i) => sitio.get(fuente[i].join()) || p) : ring
