import { enSuSitio } from './oeste/esquinas'

// Solares abiertos en torno al mercado de arriba y al sur de Murguía, vistos en las panorámicas
// de 2015: sin volúmenes de relleno detrás de la tapia. Cada uno parte de un
// extremo de la acera: [x, z, x final, z final, desde, hasta, fondo].
const solares = [
  [-1108.72, 1021.56, -1182.31, 997.52, 23.4, 29, 13], // calaminas de Junín
  [-1015.71, 741.28, -1086.72, 716.7, 36.5, 51, 24], // lonas de Caro
  [-950.16, 1165.7, -921.87, 1086.49, 56, 72, 15], // tapia de La Plata
  [-1086.72, 716.7, -1114.66, 803.06, 0, 35.5, 14], // casas bajas de Camacho llegando a Caro
  [-1086.72, 716.7, -1114.66, 803.06, 71.6, 82.9, 14], // tapia celeste de Camacho
  [-1096.73, 713.2, -1124.7, 799.65, 9.4, 31.4, 14], // obra tras calaminas de Camacho
  [-1118.02, 813.11, -1146.06, 894.71, 29.3, 59.1, 14], // losa volada y reja de garaje de Camacho
  [-1128.05, 809.71, -1156.08, 891.25, 20, 54, 14], // tapias de teja y edificio granate de Camacho
  [-1170.88, 897.25, -1200.21, 979.94, 40, 87.7, 13], // muro largo de Camacho hasta Junín, medido 12 m adentro
  [-878.31, 997.11, -907.66, 1079.96, 8, 39, 15], // atrio del Palacio de Justicia y pasaje del puesto rojo de La Plata
  [-911.25, 1090.04, -939.92, 1170.33, 20, 59, 15], // Casa Social y viviendas retiradas de La Plata
  [-811.72, 809.88, -842.16, 895.13, 55, 71, 14], // departamentos retirados de La Plata
  [-1186.84, 681.29, -1096.73, 713.2, 55.79, 58.69, 14], // portón de tejas de Caro
  [-1186.84, 681.29, -1096.73, 713.2, 12.29, 18.09, 9], // casa de la verja azul de Caro
  [-1183.66, 671.17, -1091.99, 703.63, 43.4, 45, 9], // portada roja de Caro
  [-1183.66, 671.17, -1091.99, 703.63, 55.6, 57.2, 9], // puertas del 1068 de Caro
  [-1214.55, 769.53, -1124.7, 799.65, 21.4, 23.8, 10], // portón granate de Cochabamba
  [-1245.37, 859.87, -1156.08, 891.25, 33.6, 52.2, 14], // garaje de tablas, Krani y portón de Ayacucho
  [-1159.57, 901.26, -1248.69, 869.93, 52, 69.6, 14], // tapia rosada y edificio de franjas salmón de Ayacucho
  [-1274.99, 952.87, -1188.9, 983.95, 73.8, 91.5, 13], // cancha y calamina roja de Junín
  [-1192.34, 994.08, -1324.87, 947.07, 17.4, 26.1, 10], // soportal rosado de Junín
  [-1192.34, 994.08, -1324.87, 947.07, 55, 74, 24], // óculos y entrada con reja de Junín
  [-1192.34, 994.08, -1324.87, 947.07, 102.2, 128.2, 13], // terrazas, torre y molduras rosas de Junín
  [-1217.86, 779.6, -1245.37, 859.87, 50, 66, 14], // tapias y viguetas de Petot
  [-1285, 949.36, -1258.69, 866.41, 20, 23, 14], // pasaje granate de Petot
  [-1285, 949.36, -1258.69, 866.41, 40, 57.5, 14], // jardín y tapia naranja de Petot
  [-1255.37, 856.34, -1227.88, 776.15, 16, 26, 14], // edificio retirado tras la verja roja de Petot
  [-1224.58, 766.08, -1196.87, 677.85, 17, 26, 14], // esqueleto de hormigón de Petot
  [-1207.59, 1665.89, -1181.07, 1584.3, 9, 45, 12], // tapias y jardín con reja de Montes, llegando a Ballivián
  [-1218.86, 1663.05, -1191.87, 1580.02, 0, 23, 13], // estructura y corte de roca de Montes con Ballivián
  [-1033.26, 1725.64, -996.56, 1623.91, 78, 97, 17], // tapia con árboles de Soria al sur de la cancha
  [-1033.26, 1725.64, -996.56, 1623.91, 51, 79, 14], // pabellón granate de Soria
  [-1246.5, 1434.9, -1248.03, 1448.08, -2, 16, 21], // iglesia de la calle curva al sur de Murguía
  [-1229.9, 1392.77, -1246.5, 1434.9, 32, 46, 21], // portón y jardín de la misma iglesia
  [-1220.45, 1518.57, -1217.26, 1560.55, 7.6, 31.6, 12], // instituto y casa rosa retirados
  [-1219.77, 1395.97, -1236.13, 1437.5, 0, 27, 13], // chalé de la verja
  [-1217.35, 1491.26, -1209.97, 1516.67, 8, 22.5, 8], // tapia terracota
  [-1209.97, 1516.67, -1206.48, 1562.48, 26.7, 46, 9], // tapia de teja
  [-1206.48, 1562.48, -1188.55, 1569.92, 0, 19.4, 9], // la misma, al doblar la esquina
  [-1216.01, 1568.73, -1284.4, 1548.77, 9.4, 26, 7], // muro de adobe de las gradas
  [-378.9, 1445.6, -277.6, 1474.1, 1.5, 62, 24], // solar detrás de los puestos de calamina de Bolívar
].map(([a, b, c, d, ...resto]) => [...enSuSitio([a, b]), ...enSuSitio([c, d]), ...resto])
export function enSolaresMercado(x, z) {
  return solares.some(([a, b, c, d, desde, hasta, fondo]) => {
    const L = Math.hypot(c - a, d - b), u = (c - a) / L, v = (d - b) / L
    const s = (x - a) * u + (z - b) * v, t = (x - a) * v - (z - b) * u
    return s > desde && s < hasta && t < 2 && t > -fondo || s > desde && s < hasta && t > -2 && t < fondo
  })
}
