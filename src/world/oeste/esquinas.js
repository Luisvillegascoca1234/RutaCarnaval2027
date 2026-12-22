// Presidente Montes y Washington, de Tupiza al mercado. El mapa las traía de
// cuatro a siete metros al oeste de su sitio; en el satélite y en el recorrido de
// las panorámicas, La Plata, Linares y Petot caen bien y estas dos no. Cada
// esquina se desliza a lo largo de la transversal, para que las otras calles
// conserven su línea: [x, z, metros al este], vértice en el contorno original.
const eje = [.897, .305]
const deslizar = (filas) => filas.map(([x, z, d]) => [x, z, x + d * eje[0], z + d * eje[1]])

export const esquinasOeste = deslizar([
  // Presidente Montes, acera oeste. La calle era además dos metros más ancha.
  [-919.35, 765.4, 4.7], [-925.25, 774.53, 7], [-952.4, 858.75, 7], [-955.72, 868.81, 7], [-983.78, 952, 7],
  [-987.2, 962.04, 7], [-1014.97, 1043.09, 5], [-1018.18, 1053.31, 4.6],
  // Presidente Montes, acera este
  [-912.16, 767.78, 4.7], [-914.26, 778.23, 4], [-941.4, 862.44, 4], [-944.72, 872.51, 4], [-972.81, 955.76, 4],
  [-976.22, 965.8, 4], [-1004.01, 1046.91, 3], [-1007.2, 1057.13, 2.6],
  // Washington, acera oeste
  [-1012.21, 731.27, 4.5], [-1015.71, 741.28, 4.7], [-1045.41, 826.83, 5], [-1048.79, 836.87, 5], [-1075.49, 918.73, 6],
  [-1078.78, 928.81, 6], [-1105.68, 1011.29, 5.3], [-1108.72, 1021.56, 4.6],
  // Washington, acera este
  [-1002.23, 734.84, 4.5], [-1005.73, 744.85, 4.7], [-1035.38, 830.27, 5], [-1038.76, 840.31, 5], [-1065.49, 922.25, 6],
  [-1068.78, 932.33, 6], [-1095.64, 1014.7, 5.3], [-1098.66, 1024.98, 4.6],
])

// Los ejes acompañan a sus aceras.
const ejes = new Map(deslizar([
  [-918.18, 771.48, 5.2], [-918, 771.5, 5.2], [-948.54, 865.67, 5.5], [-980.03, 959.01, 5.5], [-1011.23, 1050.08, 3.8],
  [-1008.96, 738.01, 4.6], [-1042.16, 833.62, 5], [-1071.94, 925.54, 6], [-1102.3, 1018.02, 5],
]).map(([x, z, ...a]) => [x + ',' + z, a]))
export const centrarOeste = ([nombre, ancho, p]) => [nombre, ancho, p.map((v) => ejes.get(v.join()) || v)]

// Posición corregida de un vértice del contorno original.
const corridas = new Map(esquinasOeste.map(([x, z, ...a]) => [x + ',' + z, a]))
export const enSuSitio = (v) => corridas.get(v.join()) || v
