// Presidente Montes y Washington, de Tupiza al mercado. El mapa las traía de
// cuatro a ocho metros al oeste de su sitio; en el satélite y en el recorrido de
// las panorámicas, La Plata, Linares y Petot caen bien y estas dos no. Cada
// esquina se desliza a lo largo de la transversal, para que las otras calles
// conserven su línea: [x, z, metros al este], vértice en el contorno original.
const eje = [.897, .305]
const deslizar = (filas) => filas.map(([x, z, d]) => [x, z, x + d * eje[0], z + d * eje[1]])

// Cuadras que el mapa abría de más. El ancho va de pie de muro a pie de muro, en
// las panorámicas de 2015 proyectadas al suelo con la cámara a 2,9 m, altura que
// casa el suelo común de cada dos vecinas. Aquí va la esquina ya en su sitio.
const estrechadas = [
  // Ayacucho, de Washington a Camacho, acera norte: de 10,6 a 8,2 m.
  [-1075.49, 918.73, -1070.09, 923.1], [-1146.06, 894.71, -1146.84, 896.98],
  // La Plata, de Caro a Cochabamba: de 11,2 a 7,3 m; tres salen del oeste.
  [-822.34, 806.33, -819.47, 807.21], [-852.78, 891.56, -849.93, 892.5],
  [-811.72, 809.88, -812.06, 808.15], [-842.16, 895.13, -843.01, 894.84],
  // La Plata, de Cochabamba a Ayacucho, acera oeste: de 11,2 a 8,4 m arriba y 9,2 abajo.
  [-856.33, 901.55, -853.65, 902.36], [-885.44, 983.7, -883.53, 984.31],
  // La Plata, de Ayacucho a Junín, acera oeste: de 11,2 a 9,2 m arriba y 8,8 abajo.
  [-888.98, 993.7, -887.07, 994.31], [-918.28, 1076.41, -916.01, 1077.19],
  // Caro, de Soria Galvarro a La Plata: de 10,6 a 7,4 m en Soria y 6,6 arriba,
  // donde también se acerca la acera sur.
  [-729.25, 828.54, -729.99, 831.68], [-808.05, 799.93, -808.94, 802.27],
]

export const esquinasOeste = [...deslizar([
  // Presidente Montes, acera oeste. La calle era además dos metros más ancha.
  [-919.35, 765.4, 6.5], [-925.25, 774.53, 9.3], [-952.4, 858.75, 9.3], [-955.72, 868.81, 9.3], [-983.78, 952, 9.3],
  [-987.2, 962.04, 9.3], [-1014.97, 1043.09, 7.2], [-1018.18, 1053.31, 6.8],
  // Presidente Montes, acera este
  [-912.16, 767.78, 6.5], [-914.26, 778.23, 6.3], [-941.4, 862.44, 6.3], [-944.72, 872.51, 6.3], [-972.81, 955.76, 6.3],
  [-976.22, 965.8, 6.3], [-1004.01, 1046.91, 5.2], [-1007.2, 1057.13, 4.8],
  // Washington, acera oeste
  [-1012.21, 731.27, 4.5], [-1015.71, 741.28, 4.7], [-1045.41, 826.83, 5], [-1048.79, 836.87, 5],
  [-1078.78, 928.81, 6.8], [-1105.68, 1011.29, 6.5], [-1108.72, 1021.56, 5.8],
  // Washington, acera este
  [-1002.23, 734.84, 4.5], [-1005.73, 744.85, 4.7], [-1035.38, 830.27, 5], [-1038.76, 840.31, 5], [-1065.49, 922.25, 6.8],
  [-1068.78, 932.33, 6.8], [-1095.64, 1014.7, 6.5], [-1098.66, 1024.98, 5.8],
]), ...estrechadas]

// Los ejes acompañan a sus aceras.
const ejes = new Map(deslizar([
  [-918.18, 771.48, 7], [-918, 771.5, 7], [-948.54, 865.67, 7.8], [-980.03, 959.01, 7.8], [-1011.23, 1050.08, 6],
  [-1008.96, 738.01, 4.6], [-1042.16, 833.62, 5], [-1102.3, 1018.02, 6.2],
]).concat([
  // En medio de las cuadras estrechadas.
  [-1071.94, 925.54, -1066.21, 928.75], [-1152.8, 898.02, -1153.19, 899.15],
  [-815.2, 802.98, -814.37, 803.76], [-723, 836.45, -723.38, 838.01], [-849.24, 898.3, -848.24, 898.63],
]).map(([x, z, ...a]) => [x + ',' + z, a]))
export const centrarOeste = ([nombre, ancho, p]) => [nombre, ancho, p.map((v) => ejes.get(v.join()) || v)]

// Posición corregida de un vértice del contorno original.
const corridas = new Map(esquinasOeste.map(([x, z, ...a]) => [x + ',' + z, a]))
export const enSuSitio = (v) => corridas.get(v.join()) || v
