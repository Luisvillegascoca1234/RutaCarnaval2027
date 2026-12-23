// Aceras del resto de la ciudad que no son el cemento corriente, medidas en el bordillo del
// juego y vistas a pie de calle (fuentes-pisos-ciudad.md). De 870 lados vistos, 765 son cemento.
import { AJEDREZ, CEMENTO, FRANJA, LAJA, LOSETA, MOSAICO } from './tipos'

// Hasta que lleguen a tipos.js.
const RECUADRO = FRANJA, AMARILLA = [4, 0.33, 0.33, 0xcdab74], ADOQUIN = [2, 0.4, 0.4, 0xb59a90]
const tierra = 0x8f8270

export const aceras = [
  // Cemento con paños pintados de rojo.
  [RECUADRO, null, -519.3, 1118.5, -607.3, 1089.2], // Ayacucho
  [RECUADRO, null, -420, 711.9, -574.7, 704.3], // Herrera
  [RECUADRO, null, -593.3, 793.8, -531.4, 802.2], // Montesinos
  [RECUADRO, null, -663.5, 955.3, -631.9, 874.9, -607.7, 799.4, -584.2, 705.7, -575, 628.3, -535.5, 382.4], [RECUADRO, null, -543.7, 491.1, -525.2, 382], [RECUADRO, null, -508, 259.7, -490.1, 144], [RECUADRO, null, -497.1, 125.1, -483.4, 23.8], [RECUADRO, null, -461.3, -130.5, -455, -166.3], // 6 de Octubre
  [RECUADRO, null, -457, 1240.8, -474.1, 1303.3], // Velasco Galvarro
  // Adoquín rosado.
  [ADOQUIN, null, -334.3, -230.6, -305, -330.3, -274, -450.8], [ADOQUIN, null, -274.4, -450.1, -299.8, -350.7], [ADOQUIN, null, -308.2, -319.2, -320.7, -276.5], [ADOQUIN, null, -331.1, -268.1, -350.4, -185.2, -348.4, -182.7, -349.7, -180.2], // Potosí
  [ADOQUIN, null, -309.7, 276.1, -406.1, 271.2], // Aroma
  [ADOQUIN, null, -635.4, 1173, -541, 1206.5], // Junín
  [ADOQUIN, null, 159.9, -245.3, 140.4, -290.6], // Raika Bakovic
  [ADOQUIN, null, -521.4, 373.9, -430.4, 376], // Rodriguez
  [ADOQUIN, null, -1012, 1349.4, -1093.3, 1325.1], // Sucre
  [ADOQUIN, null, -436, -175.6, -365.7, -166.8], [ADOQUIN, null, -365.4, -169.1, -435.7, -178], [ADOQUIN, null, -102.6, 49.6, -109, 30.6, -129.3, -9.2, -161.2, -61.1], [ADOQUIN, null, -728.3, -219.8, -536, -196.9], // Av. Sargento Flores
  [ADOQUIN, null, -488, 142.9, -403.4, 147.8], [ADOQUIN, null, 186.1, 249.6, 278.7, 271.9, 382, 299.9], [ADOQUIN, null, 384.6, 290, 281.3, 262.4, 189.1, 240.1], // Av. Villarroel
  [ADOQUIN, null, -875.3, 1260.5, -915.7, 1378.9], // Soria Galvarro
  // Adoquín rojizo.
  [ADOQUIN, 0x9d5f55, -523.8, 371, -510, 271.5], // 6 de Octubre
  // Loseta amarilla y parda.
  [AMARILLA, null, -843.1, 897.8, -760.6, 926.4], [AMARILLA, null, -478.6, 1010.7, -297.2, 1052.5], // Cochabamba
  [AMARILLA, null, -488.2, 1005, -471.3, 928.5], // Pagador
  [AMARILLA, null, -386.6, 1031.5, -352.8, 1039.5], // Paso a Desnivel Av. Del Ejército
  [AMARILLA, null, -540.1, 1595.9, -567.9, 1696.1], [AMARILLA, null, -393.8, 1043.9, -420.5, 1139.3], // Velasco Galvarro
  // Ajedrez amarillo y rojo de los edificios públicos.
  [AJEDREZ, 0xcdab74, -695.8, 1827, -675.6, 1753], // Pagador
  [AJEDREZ, 0xcdab74, -809.8, 1815, -701.1, 1832.6], // San Felipe
  // Mediana de la Brasil, junto a la terminal.
  [RECUADRO, null, 139.1, 397, 166.5, 287.5, 171.6, 259.6], [RECUADRO, null, 167.5, 259.7, 162.4, 286.2, 134.6, 397.9], // Av. Brasil
  // Loseta.
  [LOSETA, null, -35.8, -284.5, -18.1, -348.5], [LOSETA, null, 303.7, 515, 271.8, 637.9], // Barrio
  [LOSETA, null, -721.7, 650.6, -667.4, 647.1], [LOSETA, null, -457.7, 637.3, -396.3, 642.9], // 1 de Noviembre
  [LOSETA, null, 269.5, 345.2, 374.5, 373.2], // Aroma A
  [LOSETA, null, -946.6, 1167.7, -918.2, 1087.2], // La Plata
  [LOSETA, null, -673.6, 1743.1, -656.1, 1673.8], [LOSETA, null, -605.6, 1468.6, -560.4, 1292, -541.7, 1212.6, -538.8, 1205.4, -517.2, 1121.5], [LOSETA, null, -415.2, 704.6, -394.8, 644.5], // Pagador
  [LOSETA, null, 9.9, 435.5, -21.8, 552.3], // Raika Bakovic
  [LOSETA, null, -217.3, -309.7, -305.8, -320.8], // Sotomayor
  [LOSETA, null, -1097.3, 1015.8, -1008.9, 742.9], // Washington
  [LOSETA, null, -668.1, 580.5, -661, 639.3], [LOSETA, null, -713.6, 134.2, -706.1, 264.6], // La Paz
  // Laja.
  [LAJA, null, -914.3, 769.8, -998, 738.8], // Caro
  // Barrio sin acera hecha: cemento comido por la tierra.
  [CEMENTO, tierra, 102, 87.3, 368.7, 160.1, 670.6, 239.9], [CEMENTO, tierra, 221.1, -213.9, 178.4, -226.9], [CEMENTO, tierra, 217.3, -221.3, 173.9, -233.9], [CEMENTO, tierra, 247.3, -289.2, 378.5, -256.5, 382.7, -256.8, 465.7, -234.4, 518.3, -223.1, 574.1, -214.8], [CEMENTO, tierra, 247.7, -277.9, 351, -253.2, 386.6, -247.3, 467.9, -226.1, 519, -215.3, 574.5, -206.9, 591.7, -207.9, 611.4, -215.5], [CEMENTO, tierra, 262.6, 639.9, 261.9, 646.7, 234.1, 749.8], [CEMENTO, tierra, -161.7, 172, -90.1, 184.9], // Barrio
  [CEMENTO, tierra, -281.6, 641.4, -188.8, 642.6], [CEMENTO, tierra, -51.8, 680.7, -18.5, 689.1, -8.3, 689.3, 37.6, 700.3, 231.8, 750.6], [CEMENTO, tierra, 35.4, 709, 229.2, 760.8], // 1 de Noviembre
  [CEMENTO, tierra, -126.1, -437.4, -93.7, -563.8, -80.4, -623.3], // Pagador
  [CEMENTO, tierra, 209.2, -161.1, 221.9, -212.5], [CEMENTO, tierra, 214.4, -160, 228.4, -214.8], // Pasaje Brasil
  [CEMENTO, tierra, -335.1, 1692.4, -444.3, 2108.7], [CEMENTO, tierra, 164.4, -216.1, 163.7, -235.3], // Raika Bakovic
  [CEMENTO, tierra, 62.5, 1086.9, 122.5, 855.7], // Tejerina
  [CEMENTO, tierra, -985.5, 668.9, -1021.4, 660.1, -1033.4, 654.4, -1065.3, 634.2, -1119.1, 603.5, -1146.5, 595.2, -1159.8, 593.5], [CEMENTO, tierra, -890, 531.4, -921.7, 595.8], // Washington
  [CEMENTO, tierra, -52.6, 163.3, -6.9, -1.1, -5.2, -2.7, 19, -86.3, 33.4, -123.1, 77, -318.5, 95.4, -379.6, 98.9, -387.4], [CEMENTO, tierra, -6.9, 46.7, 25.3, -79.6], [CEMENTO, tierra, 31, -85.2, 44.2, -121.7, 74.3, -241.6, 94.8, -312.8], [CEMENTO, tierra, 80.5, -451.6, 81.7, -428.4, 81.1, -396.4, 77, -335.3], [CEMENTO, tierra, 98.9, -387.4, 95.4, -414.4, 95.1, -434.4, 93.2, -450.3], // Av. Héroes del Chaco
  [CEMENTO, tierra, -161.7, 172, -92.5, 184.3, -22.5, 201.3], [CEMENTO, tierra, 507.1, 311.4, 400.2, 284.5, 383.1, 277.4], // Av. Villarroel
  [CEMENTO, tierra, -788.6, 393.7, -793.7, 526.4], // La Plata
  [CEMENTO, tierra, -920.8, 597, -896.3, 593.6, -871.1, 594.5], // Tupiza
]
