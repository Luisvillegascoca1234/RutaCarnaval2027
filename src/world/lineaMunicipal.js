import { ajustarPagadorSotomayor } from './pagadorSotomayorTrazado'
import { ajustarAldana } from './aldanaTrazado'
import { ajustarPotosiNorte } from './potosiNorteTrazado'
import { ajustarOctubreSur } from './octubreSurTrazado'
import { ajustarOctubreNorte } from './octubreNorteTrazado'
import { cortarEsquinas,ochavas } from './ochavas'
import { anchosZonas } from './zonas'
import { ensancheSucre } from './sucreTrazado'
// El ancho por tipo de vía asignaba casi 13 m de calzada a toda 6 de
// Octubre. Entre Ayacucho y Bolívar se ve una fila de vehículos y al sur
// otra de coches aparcados. Desplazar muro y bordillo la misma distancia
// sobre sus transversales conserva la continuidad de cada esquina.
const alignments = new Map()
function align(inset, ...pairs) {
  const obj = typeof inset === 'object'
  const soloOeste = obj && 'oeste' in inset
  const muro = obj ? (soloOeste ? inset.oeste : inset.muro) : inset
  const borde = obj ? (soloOeste ? inset.oeste : inset.borde) : inset
  for (const [x, z, a, b, pasos = 1] of pairs) {
    alignments.set(x + ',' + z, { muro, borde, end: [a, b], pasos, soloOeste, fijos: inset.fijos })
  }
}
// Retirar sólo el muro respecto del bordillo ensancha la acera sin
// estrechar calzadas que ya admiten una sola fila de circulación.
const aceraAncha = (borde, ensanche) => ({ muro: +(borde - ensanche).toFixed(4), borde })
// Los desembarcos de la pasarela ocupan las aceras anchas de los
// colegios. Sólo cambia el borde, se conserva el frente de las aulas.
align(.66,[-817.36,1742.4,-675.95,1752.02])
align(1.936,[-398.39,118.9,-486.62,115.13],[-489.99,145.02,-401.86,150.88])
align(1.23,[-500.87,123.15,-601.57,120.33],[-602.4,133.11,-501.67,135.94],
  [-611.84,120.29,-707.14,122.32],[-706.23,135.2,-612.67,133.21])
// Cada pareja es el comienzo y el fin del paño en el polígono original.
// Incluir también su acera. No depende del orden de las manzanas del mapa.
// 6 de Octubre (Ayacucho–Bolívar): aceras de ~2,40 m como en el video.
align(aceraAncha(4.02,.9),
  [-720.33,1143.56,-688.56,1059.84],[-722.30,1144.52,-689.43,1057.9],
  [-703.43,1054.51,-735.35,1138.6],[-701.48,1053.58,-734.47,1140.51],
  [-746.84,1228.74,-723.82,1153.68],[-748.72,1229.77,-724.81,1151.81],
  [-738.82,1148.72,-762.01,1224.34],[-736.97,1147.79,-761.02,1226.21],
  [-780.77,1318.61,-750.03,1238.13],[-782.74,1319.58,-750.94,1236.32],
  [-765.25,1233.7,-795.90,1313.95],[-763.28,1232.73,-795,1315.80])
align(aceraAncha(3.23,.85),
  [-814.81,1407.73,-784.52,1328.44],[-816.78,1408.69,-785.43,1326.60],
  [-799.66,1323.78,-830,1403.22],[-797.69,1322.82,-829.09,1405.04],
  [-847.25,1496.8,-818.52,1417.68],[-849.2,1497.77,-819.44,1415.83],
  [-833.70,1413.18,-862.4,1492.23],[-831.74,1412.19,-861.47,1494.07],
  [-882.14,1588.94,-850.94,1506.76],[-884.09,1589.86,-851.84,1504.91],
  [-866.1,1502.19,-897.15,1583.98],[-864.13,1501.21,-896.26,1585.85])

// El tramo angosto de Potosí tiene incluso una joyería en la ochava.
align(aceraAncha(1.39,.65),[-697.47,1344.07,-667.95,1260.8],[-699.42,1345.08,-668.9,1258.98],
  [-678.19,1257.97,-707.56,1340.82],[-676.24,1256.95,-706.63,1342.67])

// Entre Cochabamba y Mier el ancho cambia. En las panorámicas caben
// dos minibuses y una fila de estacionamiento junto a la acera este.
align({muro:1.71,borde:2.41},[-503.37,1114.58,-480.09,1022.2],[-505.17,1115.58,-481.18,1020.38],
  [-494.75,1015.73,-518.42,1109.62],[-492.94,1014.67,-517.36,1111.56],
  [-527.71,1208.11,-506.01,1124.86],[-529.52,1209.12,-507.06,1122.95],
  [-521.05,1119.92,-542.70,1202.99],[-519.25,1118.95,-541.66,1204.97])
align({muro:2.23,borde:2.88},[-546.82,1284.08,-530.36,1218.5],[-548.62,1285.12,-531.43,1216.59],
  [-545.37,1213.41,-562.03,1279.78],[-543.59,1212.47,-560.95,1281.64])

// Junín se estrecha al oeste de Velasco Galvarro. En la cuadra de los
// colegios el quiebre de la línea municipal se conserva en ambos lados.
align(aceraAncha(1.415,.6),
  [-735.35,1138.60,-815.31,1110.11],[-734.47,1140.51,-817.23,1111.02],
  [-818.80,1120.23,-738.82,1148.72],[-819.74,1118.3,-736.97,1147.79])
align(aceraAncha(1.56,.6),
  [-645.67,1166.34,-720.33,1143.56],[-644.75,1168.19,-722.30,1144.52],
  [-723.82,1153.68,-649.29,1176.42],[-724.81,1151.81,-647.35,1175.45])
align(aceraAncha(1.59,.6),
  [-542.7,1202.99,-635.58,1169.62,2],[-541.66,1204.97,-637.51,1170.54,2],
  [-639.2,1179.69,-545.37,1213.41,2],[-640.12,1177.79,-543.59,1212.47,2])
align(aceraAncha(.949,.6),
  [-458.21,1229.8,-527.71,1208.11],[-457.17,1231.7,-529.52,1209.12],
  [-530.36,1218.5,-461.03,1240.13],[-531.43,1216.59,-459.2,1239.13])

// Una sola fila entre 6 de Octubre y Pagador. Al este vuelve a
// ensancharse junto a los puestos exteriores de Campero.
align(aceraAncha(1.064,.65),[-762.01,1224.34,-844.95,1199.17],[-761.02,1226.21,-846.85,1200.16],
  [-848.38,1208.48,-765.25,1233.7],[-849.24,1206.65,-763.28,1232.73])
align(aceraAncha(1.4,.6),[-674.88,1248.61,-746.84,1228.74],[-673.93,1250.43,-748.72,1229.77],
  [-750.03,1238.13,-678.19,1257.97],[-750.94,1236.32,-676.24,1256.95])
align(aceraAncha(1.21,.6),[-562.03,1279.78,-664.63,1251.44],[-560.95,1281.64,-666.59,1252.46],
  [-667.95,1260.8,-562.64,1289.88],[-668.9,1258.98,-561.29,1288.7])

// En Sucre el estacionamiento sigue principalmente el lado norte.
align(aceraAncha(1.149,.6),[-830,1403.22,-910.6,1380.02],[-829.09,1405.04,-912.52,1381.03],
  [-914.97,1388.23,-831.74,1412.19])
// La cuadra del Colegio Alemán retiró su línea de fachada. El bordillo
// sur no se mueve y toda la acera gana el ancho del ensanche.
align(aceraAncha(1.149,ensancheSucre),[-914.02,1390.06,-833.7,1413.18])
align(aceraAncha(1.193,.6),[-738.28,1431.05,-814.81,1407.73],[-737.33,1432.91,-816.78,1408.69],
  [-818.52,1417.68,-741.58,1441.12],[-819.44,1415.83,-739.69,1440.13])
align(aceraAncha(1.186,.6),[-608.22,1467.09,-728.09,1434],[-607.14,1468.95,-730.02,1435.02],
  [-731.4,1444.08,-610.8,1477.38],[-732.39,1442.25,-608.99,1476.32])
align(aceraAncha(.993,.6),[-527.28,1491.71,-598.03,1470.05],[-526.21,1493.61,-599.84,1471.07],
  [-600.62,1480.35,-529.87,1502.01],[-601.69,1478.45,-528.07,1500.99])

// En Murguía se estaciona al sur y se conserva el cambio de dirección
// frente al Obispado. Las fachadas de la clínica y de la esquina este
// dejan más espacio al final de la calle.
align(aceraAncha(1.13,.6),[-862.4,1492.23,-941.47,1468.89],[-861.47,1494.07,-943.41,1469.88],
  [-945.03,1478.89,-866.1,1502.19],[-945.96,1477.05,-864.13,1501.21])
align(aceraAncha(.707,.6),[-767.03,1521.50,-847.25,1496.8],[-766.05,1523.37,-849.2,1497.77],
  [-850.94,1506.76,-770.26,1531.6],[-851.84,1504.91,-768.36,1530.61])
align(aceraAncha(1.337,.6),[-631.76,1561.73,-756.88,1524.57],[-630.68,1563.62,-758.77,1525.57],
  [-760.11,1534.67,-634.28,1572.04],[-761.09,1532.81,-632.49,1571.01])
align(aceraAncha(.754,.6),[-551.11,1585.69,-621.59,1564.75],[-550.04,1587.57,-623.39,1565.78],
  [-624.10,1575.06,-553.82,1595.94],[-625.19,1573.18,-551.99,1594.92])

// En Rodríguez y en las bocacalles del sector de repuestos queda una
// fila libre junto a los coches. León se abre al este de Pagador.
align(aceraAncha(.972,.55),[-334.46,377.04,-417.82,373.49],[-333.3,378.59,-419.48,374.92],
  [-419.09,384.05,-337.07,387.54],[-420.4,382.49,-335.17,386.12],
  [-228.29,385.39,-323.71,377.74],[-227.15,386.99,-325.59,379.09],
  [-326.31,388.16,-231.03,395.8],[-327.45,386.57,-229.11,394.45])
align(aceraAncha(1.097,.55),[-363.34,493.13,-433.02,486.43],[-362.19,494.75,-434.72,487.78],
  [-434.57,496.93,-365.74,503.55],[-435.83,495.31,-363.92,502.21])
align(aceraAncha(1.161,.55),[-394.11,634.39,-455.59,628.31],[-392.93,636.01,-457.32,629.65],
  [-458.01,638.73,-397.11,644.75],[-459.06,637.12,-395.08,643.44],
  [-293.06,639.99,-383.44,635.17],[-291.9,641.56,-385.28,636.57],
  [-386.22,645.63,-295.92,650.45],[-387.27,644.08,-293.94,649.06])
align(aceraAncha(.943,.55),[-417.49,704.42,-478.67,701.18],[-416.43,705.97,-480.71,702.57],
  [-482.37,711.6,-420.43,714.88],[-483.36,710.04,-418.54,713.47],
  [-314.09,712.25,-406.54,705.16],[-312.99,713.84,-408.59,706.51],
  [-409.68,715.55,-316.98,722.66],[-410.84,713.96,-315.07,721.3])

// Velasco Galvarro. En el tramo ancho se ven dos carriles y dos
// filas de estacionamiento. Al llegar a Junín se mantiene el acceso
// existente a las galerías y los puestos de la calle Bolívar.
align({muro:-1.28,borde:-.58},
  [-174.47,173.84,-199.44,271.97],[-172.53,172.29,-198.29,273.54],
  [-188.60,272.37,-163.80,174.88],[-190.52,273.83,-164.87,173.01],
  [-202.1,282.43,-228.29,385.39],[-200.2,281.04,-227.15,386.99],
  [-217.57,386.24,-191.28,282.92],[-219.46,387.6,-192.44,281.4],
  [-231.03,395.8,-261.61,509.3],[-229.11,394.45,-260.51,511],
  [-251.15,511.22,-220.28,396.66],[-253.01,512.37,-221.41,395.07],
  [-264.22,519.61,-293.06,639.99],[-262.38,518.39,-291.9,641.56],
  [-282.25,640.34,-253.77,521.5],[-284.14,641.81,-254.89,519.75],
  [-295.92,650.45,-314.09,712.25],[-293.94,649.06,-312.99,713.84],
  [-303.30,713.13,-285,650.89],[-305.26,714.47,-286.11,649.37],
  [-316.98,722.66,-347.82,838.25],[-315.07,721.3,-346.73,839.99],
  [-337.44,840.46,-306.24,723.52],[-339.29,841.58,-307.37,721.92],
  [-350.53,848.52,-376.35,947.73],[-348.67,847.35,-375.31,949.67],
  [-366.29,951.15,-340.15,850.72],[-368.09,952.13,-341.23,848.93],
  [-379.14,957.98,-398.59,1026.17],[-377.31,957.02,-397.54,1027.97],
  [-387.33,1025.35,-369.09,961.4],[-389.26,1026.65,-370.1,959.47])
// El ancho de partida de city.json cambia en Cochabamba.
align({muro:1.376,borde:2.026},
  [-405.45,1040.74,-432.89,1137.05],[-403.58,1039.66,-431.87,1138.95],
  [-417.12,1139.34,-390.72,1046.71],[-418.96,1140.33,-391.77,1044.92],
  [-435.74,1147.27,-458.21,1229.8],[-433.92,1146.28,-457.17,1231.7],
  [-443.15,1234.66,-421.35,1154.57],[-444.97,1235.63,-422.39,1152.67],
  [-461.03,1240.13,-478.49,1303.83],[-459.2,1239.13,-477.44,1305.7])
// Tras la salida de la feria reaparece la fila de quioscos azules.
align({muro:2.26,borde:2.91},[-529.87,1502.01,-551.11,1585.69],[-528.07,1500.99,-550.04,1587.57],
  [-553.82,1595.94,-579.38,1688.19],[-551.99,1594.92,-578.34,1690.06],
  [-565.56,1697.49,-537.26,1595.32],[-567.01,1697.11,-538.63,1594.65])

// Ayacucho. La fila de circulación cabe al lado de una fila de
// vehículos en espera frente a Bethania y al museo. En Soria Galvarro
// las esquinas de los colegios flanquean una calle de una sola vía.
align(aceraAncha(4.109,.65),
  [-781.7,1017.01,-751.41,937.49],[-783.66,1017.93,-752.3,935.62],
  [-766.4,932.46,-796.73,1012.07],[-764.45,931.54,-795.83,1013.93],
  [-815.31,1110.11,-785.39,1026.95],[-817.23,1111.02,-786.3,1025.06],
  [-800.41,1022.02,-830.27,1105.02],[-798.47,1021.07,-829.35,1106.9],
  [-844.95,1199.17,-818.8,1120.23],[-846.85,1200.16,-819.74,1118.3],
  [-833.76,1115.14,-860.08,1194.6],[-831.86,1114.18,-859.11,1196.46])
align(aceraAncha(4.02,.9),
  [-672.35,963.29,-699.85,1044.53],[-670.44,962.33,-698.91,1046.43],
  [-684.97,1049.86,-657.32,968.16],[-686.86,1050.75,-658.26,966.28])
align(aceraAncha(1.476,.6),
  [-796.73,1012.07,-874.77,987.11],[-795.83,1013.93,-876.7,988.07],
  [-878.31,997.11,-800.41,1022.02],[-879.24,995.24,-798.47,1021.07],
  [-699.85,1044.53,-781.7,1017.01],[-698.91,1046.43,-783.66,1017.93],
  [-785.39,1026.95,-703.43,1054.51],[-786.3,1025.06,-701.48,1053.58],
  [-613.55,1077.13,-684.97,1049.86],[-612.57,1079.11,-686.86,1050.75],
  [-688.56,1059.84,-616.85,1087.22],[-689.43,1057.9,-614.94,1086.34])
align(aceraAncha(1.315,.6),
  [-830.27,1105.02,-907.66,1079.96],[-829.35,1106.9,-909.59,1080.91],
  [-911.25,1090.04,-833.76,1115.14],[-912.17,1088.17,-831.86,1114.18])

// Soria Galvarro frente a Castro y Padilla. La alineación quiebra
// a la altura de las galerías y sigue hasta el mirador de San Francisco.
align({muro:2.884,borde:3.584},[-879.66,1287.71,-848.38,1208.48,2],[-881.59,1288.68,-849.24,1206.65,2])

// Bolívar entre 6 de Octubre y Soria Galvarro: acera norte ancha (3,60 m)
// a lo largo de toda la cuadra de la Capilla y el Colegio San Francisco,
// conservando el bordillo a 3,15 m del eje como el resto del tramo en sections.json.
align(aceraAncha(.6,2.1),[-795.9,1313.95,-879.66,1287.71],[-795,1315.8,-881.59,1288.68])

// Al sur del teatro. La fachada del Beaterio da a una sola fila de coches.
align(aceraAncha(4.05,.7),[-898.16,1292.98,-925.71,1375.39],[-896.25,1292,-924.76,1377.28],
  [-910.6,1380.02,-883.06,1297.65],[-912.52,1381.03,-884.02,1295.78])
align(aceraAncha(3.825,.7),[-929.14,1385.43,-956.69,1464.52],[-927.22,1384.47,-955.73,1466.35],
  [-941.47,1468.89,-914.02,1390.06],[-943.41,1469.88,-914.97,1388.23],
  [-960.25,1474.53,-988.6,1554.86,2],[-958.29,1473.52,-987.61,1556.67,2],
  [-973.42,1559.27,-945.03,1478.89,2],[-975.31,1560.23,-945.96,1477.05,2])

// La Plata pierde el estacionamiento entre la Alcaldía y Sucre.
align(aceraAncha(1.137,.65),[-1003.63,1350.07,-976.07,1269.16],[-1005.54,1351.03,-977.02,1267.3])
align(aceraAncha(.815,.65),[-1035.58,1442.61,-1007.07,1360.1],[-1037.52,1443.63,-1008.01,1358.22],
  [-1017.77,1356.78,-1037.25,1413.13])
align(aceraAncha(1.122,.6),[-925.71,1375.39,-1003.63,1350.07],[-924.76,1377.28,-1005.54,1351.03],
  [-1007.07,1360.1,-929.14,1385.43],[-1008.01,1358.22,-927.22,1384.47])
align(aceraAncha(.876,.6),[-956.69,1464.52,-1035.58,1442.61],[-955.73,1466.35,-1037.52,1443.63],
  [-1038.94,1452.68,-960.25,1474.53],[-1039.93,1450.85,-958.29,1473.52])

// Cuadra de los dos jardines infantiles y la Brigada Parlamentaria.
align(aceraAncha(1.127,.6),[-1136.07,1412.11,-1216.03,1386.04],[-1135.16,1413.99,-1217.96,1386.99],
  [-1219.77,1395.97,-1139.55,1422.12],[-1220.65,1394.11,-1137.66,1421.17])
align(aceraAncha(.971,.65),[-1106.27,1330.54,-1136.07,1412.11],[-1104.32,1329.57,-1135.16,1413.99],
  [-1114.13,1385.87,-1095.14,1333.89])

// Potosí, desde la cabecera de los arcos hasta la Mutual.
align({muro:-.237,borde:.413},[-533.88,812.18,-564.83,885.47],[-531.76,811.02,-563.99,887.33],
  [-554.72,888.79,-523.2,814.14],[-556.74,889.71,-524.1,812.43])
align({muro:.34,borde:.99},[-567.99,895.59,-585.43,980.24],[-566.26,894.59,-584.3,982.18],
  [-575.23,983.27,-557.86,898.91],[-576.99,984.35,-558.99,896.97])

// En Caro la acera norte alberga una fila de estacionamiento.
align(aceraAncha(.512,.55),[-633.45,862.28,-714.28,833.9],[-632.51,864.2,-716.05,834.87],
  [-717.35,844.05,-637.06,872.25],[-718.26,842.15,-635.1,871.35])
align(aceraAncha(.597,.55),[-564.83,885.47,-618.51,867.42],[-563.99,887.33,-620.41,868.37],
  [-622.11,877.39,-567.99,895.59],[-622.98,875.52,-566.26,894.59])
align(aceraAncha(1.126,.55),[-653.73,792.2,-613,800.91],[-653.13,790.79,-611.04,799.79],
  [-608.58,785.7,-644.21,778.08],[-607.47,787.47,-645.65,779.3])
align(aceraAncha(1.196,.55),[-529.73,802.13,-593.66,791.2],[-528.79,803.82,-595.49,792.41],
  [-596.53,801.47,-533.88,812.18],[-597.54,799.77,-531.76,811.02])
align(aceraAncha(3.126,.85),[-589.46,706.6,-608.58,785.7],[-587.55,705.07,-607.47,787.47],
  [-593.66,791.2,-573.25,706.79],[-595.49,792.41,-574.42,705.23])

// Herrera se angosta a ambos lados de la 6. En el tramo este se
// estaciona junto al bordillo norte, casi pegado a las viviendas.
align(aceraAncha(1.487,.55),[-489.64,700.6,-571.44,696.27],[-488.57,702.16,-573.13,697.68],
  [-573.25,706.79,-493.54,711.01],[-574.42,705.23,-491.37,709.62])
align(aceraAncha(.969,.55),[-587.32,695.96,-648.59,697.1],[-586,697.44,-649.96,698.63],
  [-647.87,707.69,-589.46,706.6],[-649.44,706.22,-587.55,705.07])
// El corredor de Imperio y el frente de la cooperativa. La calle
// transversal tiene un solo carril libre al lado de los coches.
align(2.214,[-559.74,503.19,-578.56,627.04],
  [-562.44,626.17,-543.55,501.79])
align(3.244,[-557.97,501.48,-577.24,628.37],[-564.18,627.64,-544.85,500.36])
align(aceraAncha(2.732,.85),[-580.02,637.97,-587.32,695.96],[-578.28,636.2,-586,697.44],
  [-571.44,696.27,-563.94,636.75],[-573.13,697.68,-565.26,635.23])
// Arbolado a ambos lados de Potosí y coches sólo frente a Trabajo.
align(-1.053,[-445.28,496.81,-466.22,627.66],[-455.59,628.31,-434.57,496.93])
align(-.577,[-443.51,495.21,-464.94,629.19],[-457.32,629.65,-435.83,495.31])
align({muro:.329,borde:.979},[-469.01,638.22,-489.64,700.6],[-466.94,636.75,-488.57,702.16],
  [-478.67,701.18,-458.01,638.73],[-480.71,702.57,-459.06,637.12])
align(aceraAncha(1.124,.55),[-466.22,627.66,-562.44,626.17],[-464.94,629.19,-564.18,627.64],
  [-563.94,636.75,-469.01,638.22],[-565.26,635.23,-466.94,636.75])
align(aceraAncha(1.152,.55),[-578.56,627.04,-650.28,637.45],[-577.24,628.37,-652.32,639.26],
  [-652.86,648.54,-580.02,637.97],[-654.47,647.25,-578.28,636.2])
// La cuadra de YPFB vuelve a abrirse hacia Montesinos.
align(aceraAncha(3.212,.85),
  [-613,800.91,-633.45,862.28],[-611.04,799.79,-632.51,864.2],
  [-618.51,867.42,-596.53,801.47],[-620.41,868.37,-597.54,799.77])

// De 6 de Octubre a Soria cruzando el entorno universitario.
align(aceraAncha(4.035,.85),
  [-637.06,872.25,-668.73,953.32],[-635.1,871.35,-667.85,955.18],
  [-653.67,958.2,-622.11,877.39],[-655.65,959.14,-622.98,875.52])
align(aceraAncha(4.035,.65),
  [-747.71,927.54,-717.35,844.05],[-749.65,928.49,-718.26,842.15],
  [-732.23,838.74,-762.7,922.52],[-730.31,837.84,-761.79,924.42])
align(aceraAncha(1.217,.6),
  [-668.73,953.32,-747.71,927.54],[-667.85,955.18,-749.65,928.49],
  [-751.41,937.49,-672.35,963.29],[-752.3,935.62,-670.44,962.33])
// Calle universitaria entre Potosí y la 6.
align(aceraAncha(1.221,.6),[-585.43,980.24,-653.67,958.2],[-584.3,982.18,-655.65,959.14],
  [-657.32,968.16,-587.98,990.56],[-658.26,966.28,-586.13,989.58])

// El ensanche del paso a desnivel gana ancho a medida que se acerca
// a la avenida. Se respeta la posición de los retornos sobre la ruta.
align({oeste:3.48},[-296.03,1047.52,-387.33,1025.35],[-294.93,1049.32,-389.26,1026.65],
  [-390.72,1046.71,-301.26,1068.01],[-391.77,1044.92,-299.42,1066.9])
align({oeste:1.015},[-333.58,1165.79,-417.12,1139.34],[-334.1,1167.2,-418.96,1140.33],
  [-421.35,1154.57,-339.05,1180.63],[-422.39,1152.67,-338.53,1179.22],
  [-354.01,1264.37,-443.15,1234.66],[-352.98,1266.29,-444.97,1235.63],
  [-445.98,1244.99,-356.76,1274.73],[-447,1243.07,-354.96,1273.75])

// Al norte de la oficina del surtidor hay un patio abierto a las dos
// calles. El bordillo termina en la oficina, dejando el patio a nivel
// de la calzada.
const estacion = new Map([
  ['-130.37,31.71',[-119.053,73.976]],
  ['-120.51,56.08',[-114.23,76.649]],
  ['-136.3,59.12',[-140.713,76.095]],
  ['-129.85,36.38',[-119.372,75.514]],
  ['-121.93,56.58',[-115.487,77.667]],
  ['-134.84,59.46',[-139.525,77.486]],
])
ajustarOctubreSur(align,null)
ajustarOctubreNorte(align,null)
ajustarPotosiNorte(align,null)
ajustarPagadorSotomayor(align,null)
ajustarAldana(align,null)
align(1.34,[-520.95,268.81,-535.72,372.46])
// En Oblitas el adoquín se estrecha al dejar las ochavas de Potosí.
align({oeste:1.535},[-391.37,15.78,-469.43,14.75],[-391.68,17.28,-471.16,16.23],
  [-472.3,23.81,-393.29,24.86],[-471.02,25.33,-393.61,26.35])
align(aceraAncha(1.357,.55),[-443.67,486.11,-541.77,491.09],[-442.36,487.55,-543.57,492.68],
  [-543.55,501.79,-445.28,496.81],[-544.85,500.36,-443.51,495.21])
align(aceraAncha(1.087,.55),[-558.02,492.33,-673.8,505.23],[-556.74,493.7,-675.14,506.895],
  [-670.97,515.58,-559.74,503.19,2],[-672.61,514.27,-557.97,501.48,2])
// Esquinas llevadas una a una a su sitio. Lejos del centro hay manzanas enteras
// corridas varios metros en el mapa, y no por igual en sus cuatro lados: mover
// aristas no basta. Cada entrada es [x, z, X, Z], el vértice de la línea municipal
// en el contorno original y su posición real; el bordillo acompaña a su esquina.
const esquinas = new Map()
const celdaEsquina = v => Math.floor(v / 4)
const mover = (...puntos) => {
  for (const [x, z, X, Z] of puntos) {
    const clave = celdaEsquina(x) + ',' + celdaEsquina(z)
    if (!esquinas.has(clave)) esquinas.set(clave, [])
    esquinas.get(clave).push({ x, z, dx: X - x, dz: Z - z })
  }
}
function esquinaMovida([x, z], alcance) {
  let mejor = null
  const i = celdaEsquina(x), j = celdaEsquina(z)
  for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) {
    for (const e of esquinas.get(a + ',' + b) || []) {
      const d = Math.hypot(e.x - x, e.z - z)
      if (d <= alcance) { alcance = d; mejor = e }
    }
  }
  return mejor
}
anchosZonas(align,aceraAncha,mover)
const originals = new WeakMap()
export const originalRing = ring => originals.get(ring) || ring
export function registrarOriginal(ring, source) {
  if (ring !== source) originals.set(ring, source)
}
export function ajustarBase(ring, tipo = 1) {
  const n = ring.length
  let adjusted = estacion.has(ring[0].join()) ? ring.map(p => estacion.get(p.join()) || p) : ring
  for (let i = 0; i < n; i++) {
    const spec = alignments.get(ring[i].join())
    if (!spec || ring[(i + spec.pasos) % n].join() !== spec.end.join()) continue
    const inset = tipo === 0 ? spec.borde : spec.muro
    if (!inset) continue
    if (adjusted === ring) adjusted = ring.slice()
    for (const sign of [-1, 1]) {
      const j = sign === -1 ? i : (i + spec.pasos) % n
      // Un extremo fijo es la esquina de una acera ya medida: el paño gira sobre él.
      if (spec.fijos?.includes(sign < 0 ? '-' : '+')) continue
      if (spec.soloOeste && ring[j][0] === Math.max(ring[i][0], spec.end[0])) continue
      const [x, z] = ring[j], [a, b] = ring[(j + sign + n) % n]
      // [inicio, fin] gira la línea cuando el mapa se desvía de la calle.
      const d = (Array.isArray(inset) ? inset[+(sign === 1)] : inset) / Math.hypot(x - a, z - b)
      const [X, Z] = adjusted[j]
      adjusted[j] = [X + (x - a) * d, Z + (z - b) * d]
    }
    for (let k = 1; k < spec.pasos; k++) {
      const j = (i + k) % n
      const [x, z] = ring[(j + n - 1) % n], [a, b] = ring[(j + 1) % n]
      const d = inset / Math.hypot(x - a, z - b)
      const [X, Z] = adjusted[j]
      adjusted[j] = [X + (b - z) * d, Z + (x - a) * d]
    }
  }
  for (let i = 0; i < n; i++) {
    const e = esquinaMovida(ring[i], tipo === 0 ? 3.4 : 0.02)
    if (!e) continue
    if (adjusted === ring) adjusted = ring.slice()
    adjusted[i] = [adjusted[i][0] + e.dx, adjusted[i][1] + e.dz]
  }
  if (adjusted !== ring) originals.set(adjusted, ring)
  return adjusted
}
export function aplicarOchavas(ring, baseOriginal) {
  const source0 = baseOriginal || originalRing(ring)
  if (!source0.some(q => ochavas.has(q.join()))) {
    if (ring !== source0) originals.set(ring, source0)
    return ring
  }
  const [adjusted, source] = cortarEsquinas(ring, source0)
  if (adjusted !== source) originals.set(adjusted, source)
  return adjusted
}
export function ajustarAncho(ring, tipo = 1) {
  const base = ajustarBase(ring, tipo)
  return aplicarOchavas(base, ring)
}
