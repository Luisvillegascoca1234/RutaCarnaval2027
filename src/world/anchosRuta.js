// Anchos reales de la ruta de la Entrada entre el mercado y Adolfo Mier, y de
// las bocacalles que comparten esquina con ella. Se midieron en las panorámicas
// de frente, por el pie del muro y del bordillo a ambos lados (fuentes-ruta.md).
// Bolívar no es pareja: se abre junto al mercado, se estrecha entre Potosí y
// Soria Galvarro y otra vez entre Washington y Camacho, y Petot es bastante más
// ancha que todas. Positivo entra en la calle, negativo se retira de ella; un par
// [inicio, fin] gira el paño. Los bordillos coinciden con sections.json.
export function ajustarRuta(align) {
  // Bolívar, de Velasco Galvarro a Pagador: 13,1 m entre fachadas.
  align({ muro: -2.25, borde: -0.75 }, [-577.29, 1388.08, -506.52, 1408.94], [-578.36, 1386.2, -504.71, 1407.91])
  align({ muro: -0.95, borde: -0.75 }, [-504.03, 1399.35, -574.79, 1378.49], [-502.98, 1401.23, -576.62, 1379.52])
  // De Pagador a Potosí: 11,8 m y calzada de 7,4.
  align({ muro: -0.85, borde: -0.25 }, [-700.73, 1353.44, -587.48, 1385.15], [-701.69, 1351.61, -585.67, 1384.1])
  align({ muro: -1.05, borde: -0.25 }, [-584.98, 1375.57, -697.47, 1344.07], [-583.93, 1377.42, -699.42, 1345.08])
  // De Potosí a 6 de Octubre: 9,2 m y calzada de 5.
  align({ muro: 0.9, borde: 1.25 }, [-784.52, 1328.44, -711.01, 1350.75], [-785.43, 1326.6, -709.09, 1349.76])
  align({ muro: 0.45, borde: 1.25 }, [-707.56, 1340.82, -780.77, 1318.61], [-706.63, 1342.67, -782.74, 1319.58])
  // De 6 de Octubre a Soria Galvarro las fachadas ya estaban a 12 m, con la acera
  // ancha de la Capilla y el Colegio San Francisco; sobraba calzada.
  align({ muro: 0, borde: 1.25 }, [-883.06, 1297.65, -799.66, 1323.78], [-884.02, 1295.78, -797.69, 1322.82])
  align({ muro: -1.5, borde: 1.25 }, [-795.9, 1313.95, -879.66, 1287.71], [-795, 1315.8, -881.59, 1288.68])
  // De Washington a Camacho: 9,3 m y calzada de 5.
  align({ muro: 0.96, borde: 1.36 }, [-1247.74, 1188.67, -1166.43, 1214.15], [-1248.66, 1186.81, -1164.5, 1213.18])
  align({ muro: 0.46, borde: 1.36 }, [-1162.98, 1204, -1244.09, 1178.58], [-1162.02, 1205.87, -1246.03, 1179.54])
  // De Camacho a Petot: 12 m, con la acera norte ancha.
  align({ muro: 0.06, borde: 0.96 }, [-1338.66, 1159.77, -1257.86, 1185.47], [-1339.6, 1157.89, -1255.91, 1184.52])
  align({ muro: -1.34, borde: 0.96 }, [-1254.2, 1175.39, -1334.63, 1149.8], [-1253.28, 1177.25, -1336.51, 1150.78])
  // Petot, de Bolívar a Adolfo Mier: 14 m. Caben coches a ambos lados y dos carriles.
  align({ muro: [-1.44, -1.74], borde: [-0.59, -0.69] },
    [-1330.23, 1099.46, -1345.36, 1147.53], [-1328.4, 1098.63, -1344.37, 1149.39])
  align({ muro: -1.2, borde: -0.44 },
    [-1325.89, 1084.01, -1328.13, 1092.19], [-1324.07, 1083.03, -1327.14, 1094.26],
    [-1319.35, 1061.08, -1323.86, 1076.78], [-1317.52, 1060.13, -1322.85, 1078.69])
  align({ muro: [-1.74, -2.6], borde: [-0.69, -1.5] },
    [-1334.63, 1149.8, -1308.98, 1064.54], [-1336.51, 1150.78, -1309.99, 1062.62])

  // 6 de Octubre a los dos lados de Bolívar: 8,2 m junto a Adolfo Mier y 9,2 hacia Sucre.
  align({ muro: [3.87, 3.32], borde: [4.18, 3.92] }, [-765.25, 1233.7, -795.9, 1313.95], [-763.28, 1232.73, -795, 1315.8])
  align({ muro: [3.57, 3.72], borde: [4.28, 4.12] }, [-780.77, 1318.61, -750.03, 1238.13], [-782.74, 1319.58, -750.94, 1236.32])
  align({ muro: [3.43, 3.58], borde: [3.53, 3.79] }, [-799.66, 1323.78, -830, 1403.22], [-797.69, 1322.82, -829.09, 1405.04])
  align({ muro: [2.93, 3.18], borde: [3.22, 3.48] }, [-814.81, 1407.73, -784.52, 1328.44], [-816.78, 1408.69, -785.43, 1326.6])
}

// El chaflán del Banco Mercantil quedaba tres metros y medio adentro y abría
// Adolfo Mier a 12,7 m; enfrente de la Gobernación hay 9.
export const esquinaMercantil = [
  [-1041.23, 1134.56, -1042.26, 1137.91],
  [-1044.76, 1136.88, -1045.79, 1140.23],
]
