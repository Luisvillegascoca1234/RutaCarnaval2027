// Pisos del resto de la ciudad: centro, norte, este y sur.
import { HEXAGONAL, TIERRA } from './tipos'

const sur = { tono: 0.74 }

export const calzadas = [
  // Norte de la Villarroel.
  [HEXAGONAL, 5.8, -209.6, -100.6, -266.7, 137.6],
  [HEXAGONAL, 4.5, -251.3, -122.2, -363.6, -122.2, -451.3, -124.07], // Lira
  [HEXAGONAL, 4.5, -463.1, -124.23, -593, -124.9],
  [HEXAGONAL, 6, -208.1, -312, -239.1, -163], // Pasaje Ortuño
  [HEXAGONAL, 5.5, -134, 30.71, -190.21, 27.59, -385, 24.47], // Oblitas
  [HEXAGONAL, 5.5, -385, 21.17, -472, 20.01], [HEXAGONAL, 5.5, -484, 19.78, -598, 16.8],
  [HEXAGONAL, 5.5, -128.4, -196, -166, -60], // Prolongación
  [HEXAGONAL, 15.1, -158, 159.1, -94, 168.5], // Costado del parque
  [HEXAGONAL, 5.8, -361.3, -153, -366.2, -119], [HEXAGONAL, 5.4, -366.4, -119, -383.9, 24.47, -394.7, 120], // Potosí
  [HEXAGONAL, 8.5, -313.6, -331, -331.1, -273, -353.4, -179.6], // Alameda Potosí
  [HEXAGONAL, 5, -580, -365.6, -427, -342.5], [HEXAGONAL, 5, -327, -327.4, -319.3, -326.2, -153, -305.2], // Sotomayor
  [HEXAGONAL, 4.9, -329, -270.1, -212, -257], // Pasaje Barrientos
  // Noreste, según las panorámicas; las avenidas, Raika Bakovic y el resto del Barrio Jardín son de asfalto.
  [HEXAGONAL, 8.7, -317.8, -330, -281.6, -464], // Potosí, de Sotomayor a Santa Cruz
  [HEXAGONAL, 5.6, -128.4, -194, -102, -300.1, -97.4, -321.7, -82.4, -372.2, -61, -450], // Prolongación Velasco Galvarro
  [HEXAGONAL, 10, 27, -361, 29.4, -339.6], [HEXAGONAL, 6.1, 27.4, -340.2, 78.8, -327.8], // Costados de la plazuela de la fuente; el sur llega hasta los raíles
  [HEXAGONAL, 6, -721.6, 18.6, -594.4, 18], [HEXAGONAL, 7, -735, -126.7, -587.4, -123], // Oblitas y Lira, de La Paz a Vásquez
  [HEXAGONAL, 7, -587.4, -123, -594.4, 18], // Vásquez, de Lira a Oblitas
  [HEXAGONAL, 7.6, -578, -361.4, -752, -386.1], // Sotomayor, de Vásquez a La Paz
  [HEXAGONAL, 6, -791.6, 272.7, -762.6, 274.6, -706.4, 272.4], [HEXAGONAL, 6.4, -791.7, 391, -754.1, 389.3, -694, 379.6], // Aroma y Rodríguez hasta La Paz
  [HEXAGONAL, 6.5, -762.6, 274.6, -754.1, 389.3, -736, 525.1, -735.4, 532], [HEXAGONAL, 6.5, -791.6, 268, -791.7, 391, -794.3, 441.9, -799.4, 535], // Soria Galvarro y La Plata
  [HEXAGONAL, 7, -856.1, 277.2, -848.7, 296, -841.8, 337.3, -841.6, 390, -847.5, 520.2], // Presidente Montes
  [HEXAGONAL, 6, -799.4, 530.5, -736, 525.1, -682, 519.6], // León, de La Plata a La Paz
  // Este: el Pasaje D (Paralela 5), de León a Herrera, en las panorámicas de 2015.
  [HEXAGONAL, 5.4, 284.5, 575, 216.5, 838],
  // Sureste, cuadra por cuadra según las panorámicas de 2015-2016.
  [HEXAGONAL, 7.4, -314, 1182, -204.7, 1217.2, sur], // Ayacucho
  [HEXAGONAL, 5.7, -204.7, 1217.2, -116, 1248.2, sur], [HEXAGONAL, 5.7, -96.5, 1254.3, 7.8, 1289.8, 126, 1328.4, sur],
  [HEXAGONAL, 9.4, -268, 1295.3, -229.1, 1307.1, sur], [HEXAGONAL, 7.7, -229.1, 1307.1, -141, 1335.9, sur], [HEXAGONAL, 6.6, -120, 1342.6, -16.9, 1374.9, 92, 1407.4, sur], // Junín
  [HEXAGONAL, 6, -349, 1339.2, -247.2, 1368.7, -157.5, 1399.2, sur], [HEXAGONAL, 7, -137, 1405.2, -34.5, 1437.3, 50, 1462.8, sur], // Adolfo Mier
  [HEXAGONAL, 7, -374, 1442.6, -272.2, 1471.7, -180.3, 1500.6, -62.5, 1534.9, 52, 1571.2, sur], // Bolívar, al este de la 6 de Agosto
  [HEXAGONAL, 4.4, -350.5, 1570.1, -302, 1583.2, sur], [HEXAGONAL, 6.5, -302, 1583.2, -203.8, 1614.9, sur], // Sucre
  [HEXAGONAL, 6, -376, 1675.5, -328.9, 1687.8, -229.4, 1714.8, sur], // Murguía
  [HEXAGONAL, 5.4, -398, 1790.2, -358.4, 1798.8, -256.3, 1821.5, sur], // Aldana
  [HEXAGONAL, 5.1, -204.7, 1217.2, -229.1, 1307.1, -247.2, 1368.7, -272.2, 1471.7, sur], [HEXAGONAL, 5.1, -272.2, 1471.7, -302, 1583.2, -328.9, 1687.8, -356, 1790, -384, 1897, sur], // Raika Bakovic
  [HEXAGONAL, 6.2, 119, 1326.1, 74.2, 1470, 43, 1577, sur], // Tarapacá
  [HEXAGONAL, 4.6, 7.8, 1289.8, -16.9, 1374.9, -34.5, 1437.3, sur], [HEXAGONAL, 8.4, -34.5, 1437.3, -62.5, 1534.9, sur], // Tejerina
  [HEXAGONAL, 9.2, -166, 1475, -203.8, 1614.9, -229.4, 1714.8, sur], [HEXAGONAL, 11.4, -229.4, 1714.8, -256.3, 1821.5, sur], [HEXAGONAL, 9.8, -260, 1821, -287.8, 1929.6, sur], // Av. Brasil
  // Triángulo raso entre la punta sur de Jach'a Flores y la vía férrea.
  [HEXAGONAL, 0, -85, 274.5, -80.4, 274.5, -87.5, 298, { tono: 0.79 }],
  // Subidas del oeste.
  [HEXAGONAL, 12, -592.06, 1695.12, -607.1, 1752.2], // Parada de taxis
  [HEXAGONAL, 4.1, -1458, 584.2, -1299, 638.6], // Caro alta
  [HEXAGONAL, 4.2, -1068, 635.9, -1022, 663, -987, 672], // Washington
  [HEXAGONAL, 3.5, -982.3, 1571, -991.1, 1596], [HEXAGONAL, 3.4, -951.5, 1477, -980.6, 1561], // Soria Galvarro
  // Pie rocoso del Tobogán.
  [TIERRA, 0, -1425, 894, -1425, 942, -1520, 942, -1520, 894],
]
export const aceras = []
