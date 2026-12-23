// Pisos del resto de la ciudad: centro, norte, este y sur, vistos en foto cuadra a cuadra;
// donde no hay foto, en la vista aérea. Las aceras y las marcas, en sus módulos.
import { losaNueva } from '../anchosPanamericana'
import { CEMENTO, HEXAGONAL, HORMIGON, MOSAICO, TIERRA } from './tipos'

export { aceras } from './ciudadAceras'
export { marcas } from './ciudadMarcas'

// Tono del bloque: el de barrio lleva años de tierra y aceite.
const sur = { tono: 0.62 }, viejo = { tono: 0.7 }, claro = { tono: 0.8 }

// Las dos orillas de tierra de un camino sin aceras: d, del eje al centro de cada una.
const orillas = (semi, d, ...p) => [1, -1].map(lado => {
  const fila = [TIERRA, semi]
  for (let i = 0; i < p.length; i += 2) {
    const a = Math.max(0, i - 2), b = Math.min(p.length - 2, i + 2), dx = p[b] - p[a], dz = p[b + 1] - p[a + 1], l = Math.hypot(dx, dz)
    fila.push(p[i] - dz / l * d * lado, p[i + 1] + dx / l * d * lado)
  }
  return fila
})

// Suelo de los paseos y parques que se ven en foto: primer punto del contorno, tipo y color.
export const suelos = new Map([
  ['-410.93,129.45', [MOSAICO, 0x8c847d]], ['-284.12,140.23', [MOSAICO, 0x8c847d]], ['-187.94,147.89', [MOSAICO, 0x8c847d]], // Paseo Villarroel
  ['-919.03,1184.84', [MOSAICO, 0x8e837b]], // Castro y Padilla y sus pasajes
  ['-585.97,366.92', [CEMENTO, 0x9f988c]], // Parque de la Unión
  ['-1082.16,1401.59', [CEMENTO, 0xaaa498]], // Colegio Bolívar
])

export const calzadas = [
  // Norte de la Villarroel.
  [HEXAGONAL, 5.8, -209.6, -100.6, -266.7, 137.6, claro],
  [HEXAGONAL, 4.5, -251.3, -122.2, -363.6, -122.2, -451.3, -124.07, claro], // Lira
  [HEXAGONAL, 6.4, -463.1, -122.8, -593, -121.8, claro],
  [HEXAGONAL, 6, -208.1, -312, -239.1, -163, claro], // Pasaje Ortuño
  [HEXAGONAL, 5.5, -134, 30.71, -190.21, 27.59, -385, 24.47, claro], // Oblitas
  [HEXAGONAL, 5.5, -385, 21.17, -472, 20.01, claro], [HEXAGONAL, 5.5, -484, 19.78, -598, 16.8, claro],
  [HEXAGONAL, 5.5, -128.4, -196, -166, -60, claro], // Prolongación
  [HEXAGONAL, 15.1, -158, 159.1, -94, 168.5, claro], // Costado del parque
  [HEXAGONAL, 7.4, -361, -153, -366.2, -119, claro], [HEXAGONAL, 5.4, -366.4, -119, -383.9, 24.47, -394.7, 120, claro], // Potosí
  [HEXAGONAL, 8.5, -313.6, -331, -331.1, -273, -353.4, -179.6, claro], // Alameda Potosí
  [HEXAGONAL, 4.6, -580, -361.5, -427, -341, claro], [HEXAGONAL, 5, -327, -327.4, -319.3, -326.2, -153, -305.2, claro], // Sotomayor
  [HEXAGONAL, 4.9, -329, -270.1, -212, -257, claro], // Pasaje Barrientos
  // Noreste, según las panorámicas; las avenidas, Raika Bakovic y el resto del Barrio Jardín son de asfalto.
  [HEXAGONAL, 9.6, -315.2, -328, -281, -464, claro], // Potosí, de Sotomayor a Santa Cruz
  [HEXAGONAL, 5.6, -128.4, -194, -102, -300.1, -97.4, -321.7, -82.4, -372.2, -61, -450, claro], // Prolongación Velasco Galvarro
  [HEXAGONAL, 10, 27, -361, 29.4, -339.6, claro], [HEXAGONAL, 6.1, 27.4, -340.2, 78.8, -327.8, claro], // Costados de la plazuela de la fuente; el sur llega hasta los raíles
  [HEXAGONAL, 6, -721.6, 18.6, -594.4, 18, claro], [HEXAGONAL, 7, -735, -126.7, -587.4, -123, claro], // Oblitas y Lira, de La Paz a Vásquez
  [HEXAGONAL, 7, -587.4, -123, -594.4, 18, claro], // Vásquez, de Lira a Oblitas
  [HEXAGONAL, 7.6, -578, -361.4, -752, -386.1, claro], // Sotomayor, de Vásquez a La Paz
  [HEXAGONAL, 6, -791.6, 272.7, -762.6, 274.6, -706.4, 272.4, claro], [HEXAGONAL, 6.4, -791.7, 391, -754.1, 389.3, -694, 379.6, claro], // Aroma y Rodríguez hasta La Paz
  [HEXAGONAL, 6.5, -762.6, 274.6, -754.1, 389.3, -736, 525.1, -735.4, 532, claro], [HEXAGONAL, 6.5, -791.6, 268, -791.7, 391, -794.3, 441.9, -799.4, 535, claro], // Soria Galvarro y La Plata
  [HEXAGONAL, 7, -856.1, 277.2, -848.7, 296, -841.8, 337.3, -841.6, 390, -847.5, 520.2, claro], // Presidente Montes
  [HEXAGONAL, 6, -799.4, 530.5, -736, 525.1, -682, 519.6, claro], // León, de La Plata a La Paz
  // Este: el Pasaje D (Paralela 5), de León a Herrera, en las panorámicas de 2015.
  [HEXAGONAL, 5.4, 284.5, 575, 216.5, 838, 208.6, 864, claro],
  // Sureste, cuadra por cuadra según las panorámicas de 2015-2016.
  [HEXAGONAL, 7.4, -314, 1182, -204.7, 1217.2, sur], // Ayacucho
  [HEXAGONAL, 5.7, -204.7, 1217.2, -116, 1248.2, sur], [HEXAGONAL, 5.7, -96.5, 1254.3, 7.8, 1289.8, 126, 1328.4, sur],
  [HEXAGONAL, 9.4, -268, 1295.3, -229.1, 1307.1, sur], [HEXAGONAL, 7.7, -229.1, 1307.1, -141, 1335.9, sur], [HEXAGONAL, 6.6, -120, 1342.6, -16.9, 1374.9, 92, 1407.4, sur], // Junín
  [HEXAGONAL, 6, -349, 1339.2, -247.2, 1368.7, -157.5, 1399.2, sur], [HEXAGONAL, 8, -137, 1405.2, -34.5, 1437.3, 70, 1468.6, sur], // Adolfo Mier
  [HEXAGONAL, 7, -374, 1442.6, -272.2, 1471.7, -180.3, 1500.6, -62.5, 1534.9, 52, 1571.2, sur], // Bolívar, al este de la 6 de Agosto
  [HEXAGONAL, 4.4, -350.5, 1570.1, -302, 1583.2, sur], [HEXAGONAL, 6.5, -302, 1583.2, -203.8, 1614.9, sur], // Sucre
  [HEXAGONAL, 6, -376, 1675.5, -328.9, 1687.8, -229.4, 1714.8, sur], // Murguía
  [HEXAGONAL, 5.4, -398, 1790.2, -358.4, 1798.8, -256.3, 1821.5, sur], // Aldana
  [HEXAGONAL, 5.1, -204.7, 1217.2, -229.1, 1307.1, -247.2, 1368.7, -272.2, 1471.7, sur], [HEXAGONAL, 5.1, -272.2, 1471.7, -302, 1583.2, -328.9, 1687.8, -356, 1790, -384, 1897, sur], // Raika Bakovic
  [HEXAGONAL, 6.2, 119, 1326.1, 74.2, 1470, 43, 1577, sur], // Tarapacá
  [HEXAGONAL, 4.6, 7.8, 1289.8, -16.9, 1374.9, -34.5, 1437.3, sur], [HEXAGONAL, 8.4, -34.5, 1437.3, -62.5, 1534.9, sur], // Tejerina
  [HEXAGONAL, 10.6, -166.5, 1475, -204.3, 1614.9, -229.9, 1714.8, sur], [HEXAGONAL, 11.4, -229.4, 1714.8, -256.3, 1821.5, sur], [HEXAGONAL, 9.8, -260, 1821, -287.8, 1929.6, sur], // Av. Brasil
  // Triángulo raso entre la punta sur de Jach'a Flores y la vía férrea.
  [HEXAGONAL, 0, -85, 274.5, -80.4, 274.5, -87.5, 298, claro],
  // Subidas del oeste.
  [HEXAGONAL, 12, -592.06, 1695.12, -607.1, 1752.2, claro], // Parada de taxis
  [HEXAGONAL, 4.1, -1458, 584.2, -1299, 638.6, claro], // Caro alta
  [HEXAGONAL, 4.2, -1068, 635.9, -1022, 663, -987, 672, claro], // Washington
  [HEXAGONAL, 3.5, -982.3, 1571, -991.1, 1596, claro], [HEXAGONAL, 3.4, -951.5, 1477, -980.6, 1561, claro], // Soria Galvarro
  // Villarroel, las dos calzadas del paso a desnivel, y la boca de la Sargento Flores.
  [HEXAGONAL, 0, -35, 166, 61, 192, 54, 220, -42, 196, { tono: 0.7, rumbo: 105 }],
  [HEXAGONAL, 0, -74, 170, -92, 176, -112.5, 122, -116.5, 88, -97, 86, viejo],
  // Norte: Lira y Oblitas al oeste de La Paz, Sotomayor y las transversales de la vía.
  [HEXAGONAL, 6.5, -844.4, -126.2, -742.4, -124.6, claro], [HEXAGONAL, 4.4, -825.1, 23.1, -729.2, 18.2, claro],
  [HEXAGONAL, 3.8, -215.9, 139.3, -190.3, 27.9, claro],
  [HEXAGONAL, 4.4, -320, -326, -418.1, -339.5, claro], [HEXAGONAL, 5.3, -35.9, -543.6, -83.3, -372.4, claro],
  [HEXAGONAL, 7.2, -83.3, -371.5, -32.8, -358.2, 66.9, -329.5, claro], [HEXAGONAL, 4.8, -18, -366.6, 26, -355, claro],
  [HEXAGONAL, 5, 71.8, 152.1, 28.8, 141.9, 25.3, 138.2, 42, 67.9, 41, 62, -6.9, 51.4, viejo],
  // Este: pasajes paralelos, 1 de Noviembre y Raika Bakovic de León a Herrera.
  [HEXAGONAL, 3.2, 177.3, 478.3, 145.5, 600.2, viejo], [HEXAGONAL, 3.1, 216.4, 488.3, 184.8, 610.3, viejo],
  [HEXAGONAL, 3.1, 254.2, 501.3, 223.9, 620.5, viejo], [HEXAGONAL, 5.3, 299.2, 512.9, 267.9, 634.9, viejo],
  [HEXAGONAL, 5.7, -167.1, 653.2, -59.1, 683.2, viejo],
  [HEXAGONAL, 6.7, -31.6, 567, -59.9, 683.2, -87.6, 791.3, -104.5, 857.3, viejo],
  // Sureste: la punta de Raika Bakovic, la Brasil y las diagonales junto a la vía.
  [HEXAGONAL, 5.2, -329.4, 1688.8, -440, 2109.5, sur],
  [HEXAGONAL, 10.8, -232, 1715.5, -288, 1929.5, -317, 2034.4, sur], [HEXAGONAL, 10.8, -260, 1821.6, -310.9, 2013.7, sur],
  [HEXAGONAL, 3.7, -372.3, 1673.3, -351.2, 1573.5, sur], [HEXAGONAL, 3.7, -349.7, 1567.3, -322.7, 1469.4, sur],
  [TIERRA, 2.6, -426.6, 1870.5, -407, 1797.9, -402.4, 1790.5],
  // Oeste: León a Tupiza y las cuadras altas de Washington y Herrera.
  [HEXAGONAL, 4, -800.9, 533.3, -804.7, 584.3, claro], [HEXAGONAL, 3.9, -849.7, 532, -866.6, 596.9, claro],
  [HEXAGONAL, 5.8, -890.7, 427.9, -878.5, 457.7, -877.9, 475.6, -883, 509.1, -888.8, 522.9, -926.2, 600.3, viejo],
  [HEXAGONAL, 4.2, -926.3, 600.2, -931, 610.8, -948, 631.3, -975.6, 657.3, -982.3, 672.7, viejo],
  [HEXAGONAL, 4, -892.2, 682.7, -937.8, 682.1, -991.4, 688.4, -1003, 734.1, viejo],
  [HEXAGONAL, 4, -980.5, 673.9, -1022.3, 663.2, -1036.1, 656.7, -1066, 637.8, -1120.6, 606.1, -1148.1, 597.7, -1165.7, 595.8, viejo],
  [HEXAGONAL, 2.9, -926.6, 600.2, -895.6, 595.6, -870, 596.6, viejo],
  [HEXAGONAL, 3.3, -658.4, 702.4, -775.5, 713.6, -782.3, 713.1, -787.6, 709.5, -804.4, 683.5, claro],
  // Pie del cerro en la curva de la Washington.
  [TIERRA, 0, -906, 424, -893, 425, -881.6, 458, -881, 476, -886, 508, -891.5, 521, -929, 599, -965, 600, -930, 545, -906, 520],
  // Caro, de Soria Galvarro a Linares.
  [HEXAGONAL, 3.1, -728.9, 835.7, -810.4, 805.1, claro], [HEXAGONAL, 3.7, -820, 801.9, -906.2, 776, claro],
  [HEXAGONAL, 3.9, -914.1, 773.3, -1001.3, 741, claro], [HEXAGONAL, 3.9, -1007.5, 738.6, -1086.9, 711.2, claro],
  [HEXAGONAL, 3.9, -1096.2, 708.3, -1190.3, 674.7, -1294.9, 640.1, viejo],
  // Linares, Cochabamba y Ayacucho altas.
  [HEXAGONAL, 4.9, -1355.4, 870, -1341.9, 831.3, -1324.7, 793.9, -1314.3, 734.4, -1294.7, 639.7, viejo],
  [HEXAGONAL, 5.4, -1315.3, 740.2, -1227.5, 770.9, viejo], [HEXAGONAL, 4.5, -1255.1, 862.1, -1341.7, 831.4, -1392.5, 813.1, viejo],
  // Ladera: Baptista norte, Av. Panorámica, Murguía alta y las subidas a las casas.
  [HEXAGONAL, 4, -1384.1, 589.3, -1392.7, 621.9, -1393.5, 633.9, -1392.1, 643.8, -1383.8, 661.5, -1377.8, 678.4, -1377.3, 695.7, -1379, 725, viejo], [HEXAGONAL, 4.6, -1379, 722, -1383.8, 765, -1389.5, 785, viejo],
  [HEXAGONAL, 4.9, -1008.2, 613.8, -1021, 615.5, -1029.7, 614, -1038.5, 609.2, -1061.2, 588.5, -1073.7, 575.7, -1102.9, 555.1, -1119.9, 540.3, -1141.3, 516.1, -1153.5, 505.6, -1165.8, 498, -1174.3, 496.6, -1182.8, 498.6, -1192.3, 505.4, -1213.6, 524.4, -1227.5, 533, -1244.1, 540.9, -1260.5, 546, -1278.8, 549.7, -1297.5, 551.4, -1319, 551.7, -1343.5, 546.6, -1388.5, 527.9, -1474.1, 485, -1486, 482.1, -1500, 481.2, -1580.9, 487.7, -1591.2, 489.7, -1600.4, 493.9, -1643.8, 521.2, -1673, 544.1, claro],
  [HEXAGONAL, 4.1, -1663.9, 536.3, -1655.3, 557.7, -1483.3, 611.4, claro], [HEXAGONAL, 3.4, -1611.5, 537.5, -1474.7, 583.4, -1466.3, 584.6, claro],
  [HEXAGONAL, 4.1, -1599.6, 528.7, -1494.5, 528.9, -1484.5, 531.2, -1287.3, 596.2, -1170.5, 595.9, claro],
  [HEXAGONAL, 3.1, -1586.3, 575, -1579.8, 551.9, claro], [HEXAGONAL, 4.5, -1501.5, 528.8, -1472, 577.5, claro],
  [HEXAGONAL, 4.5, -1557.6, 1299.3, -1500.6, 1318, claro], [HEXAGONAL, 5.1, -1490.7, 1313.4, -1406, 1333.6, claro],
  // Segunda calzada de la Panamericana: losa de hormigón, en la vista aérea de 2025.
  ...losaNueva.map((fila) => [HORMIGON, ...fila, claro]),
  // Ladera por la vista aérea: sin foto a pie de calle.
  [HEXAGONAL, 3.7, -1594, 619.4, -1570.1, 630.2, -1543.7, 650.6, -1472.2, 693.5, -1507.7, 722.1, claro], [HEXAGONAL, 3.7, -1507.7, 722.1, -1511.7, 702, -1518.2, 688.4, -1543.7, 650.6, claro],
  [HEXAGONAL, 3.3, -1485.6, 881.5, -1472.8, 776.6, -1479.4, 702.7, claro], [HEXAGONAL, 3.1, -1466, 371.4, -1446.7, 395.8, -1426, 419.4, -1414.5, 428.7, -1313.8, 489.5, claro],
  [HEXAGONAL, 3.7, -1436.5, 884.5, -1426.6, 782.8, -1427.2, 770.4, -1434, 755.2, -1441.7, 748.6, -1458.1, 716.9, -1472, 693.4, claro],
  [HEXAGONAL, 2.6, -1413, 719.8, -1404.7, 695.7, -1406.1, 682.7, -1411.3, 669.9, -1440.2, 630.5, -1444.4, 623.1, -1444.4, 615.5, -1438.6, 595.9, claro],
  [HEXAGONAL, 4.4, -1459.2, 375.5, -1464.9, 386.3, -1481, 410.1, -1493.8, 425.6, -1506.1, 436.6, -1524.2, 442.5, -1593.3, 442.4, -1599.9, 445.4, -1605.4, 452.4, -1620.5, 478, -1632.2, 491.4, -1666.7, 517.8, -1681.5, 538.1, -1693.6, 547.5, -1676.7, 579.4, -1656.1, 585, claro],
  ...orillas(4, 9, -1459.2, 375.5, -1464.9, 386.3, -1481, 410.1, -1493.8, 425.6, -1506.1, 436.6, -1524.2, 442.5, -1593.3, 442.4, -1599.9, 445.4, -1605.4, 452.4, -1620.5, 478, -1632.2, 491.4, -1666.7, 517.8, -1681.5, 538.1, -1693.6, 547.5, -1676.7, 579.4, -1656.1, 585),
  [HEXAGONAL, 3.4, -1744.5, 1257.7, -1743.1, 1227.9, -1746.8, 1193.8, -1746.6, 1163.8, -1747.5, 1135.2, -1750.7, 1084.2, -1761.8, 1053.8, -1771.1, 1022.3, claro],
  [HEXAGONAL, 4.6, -1800.3, 1410.3, -1789.1, 1394.5, -1775, 1347.1, -1762.8, 1283, -1758.8, 1271.9, -1750.2, 1260.6, -1745.8, 1258.7, claro],
  [HEXAGONAL, 5.4, -1772.2, 1134.9, -1746.5, 1192.4, claro],
  [TIERRA, 4.2, -1832.6, 1032, -1804.9, 1060.2, -1794.7, 1075.3, -1784, 1095.7, -1772.1, 1134.9],
  [TIERRA, 14, -1504.9, 876.2, -1499.5, 857.7, -1498.9, 780.6, -1500, 754.8, -1507.1, 732.3, -1507.7, 722.2],
  // Pistas del cerro, vistas desde el aire.
  [TIERRA, 4.6, -1850.7, 998.5, -1850.1, 992.2, -1845, 989.4, -1828, 988.2, -1811.3, 984.5, -1783.7, 976.3, -1751.4, 969.5, -1612.4, 934.3, -1567.6, 926.7, -1543.5, 913, -1513.1, 885, -1504.6, 875.9, -1499.5, 857.7, -1499.5, 808.6, -1498.9, 780.6, -1500, 754.8, -1507.1, 732.3, -1507.7, 722.1],
  [TIERRA, 4.6, -1850.7, 998.5, -1846.4, 1009, -1771.1, 1022.3, -1741.8, 1019.4, -1697.5, 1010.9, -1689.5, 1005.3, -1668, 998.5, -1620.8, 1001.7, -1604.3, 1004.2, -1586.6, 1008.1, -1579.8, 1007.5, -1572.4, 1005.5, -1558.5, 997.6, -1542, 982.8],
  [TIERRA, 4.6, -1846.4, 1009, -1843.6, 1015.5, -1838.2, 1025.4, -1831.1, 1034.8, -1805.3, 1060.6, -1795.2, 1075.6],
  [TIERRA, 5.8, -1926.4, 881.6, -1925, 858.3, -1920.2, 843.8, -1917.7, 827.1, -1913.1, 811.8, -1893.5, 790.8, -1892.4, 786, -1893.5, 782.5, -1896.1, 780.3, -1900.1, 779.7, -1904.6, 780.9, -1911.7, 788.2, -1943.2, 814.3, -1948.3, 817.2, -1956.2, 817.2, -1967.6, 809.2, -1998.8, 781.7, -2006.2, 769.5, -2006.2, 765.5, -2003.3, 763.8, -1999.3, 763.3, -1993.1, 766.7, -1982, 774.9, -1967.3, 780.6, -1955.7, 778.9, -1946.6, 772.9, -1936.1, 761.3, -1925, 750.8, -1900.3, 744, -1854.4, 726.4, -1824.3, 709.9, -1782, 689.5, -1746, 674.5, -1658.9, 652, -1620.6, 652.3, -1599, 658, -1582, 665.1, -1554.2, 678.4, -1537.2, 692.3, -1526.4, 708.2, -1517.3, 727.8, -1507.7, 722.1],
  // Pasaje Brasil, sin pavimentar.
  [TIERRA, 5.9, 223.7, -216, 239.7, -279.4, 242.4, -285],
  // Pie rocoso del Tobogán.
  [TIERRA, 0, -1425, 894, -1425, 942, -1520, 942, -1520, 894],
]
