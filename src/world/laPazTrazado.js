// La calle La Paz con su ancho real. El mapa le daba de 15 a 19 m entre fachadas
// de Aroma a Montesinos y parecía una avenida; en las panorámicas proyectadas al
// suelo mide de 7 a 13 m, con una calzada de 5 a 6,5 (fuentes-centro.md). Cada
// esquina va a su sitio: [x, z, X, Z], vértice en el contorno original y posición
// medida. En cada tramo la primera línea es la fachada y la segunda el bordillo;
// al norte de Oblitas sólo se corrige el bordillo y la valla del Hospital Obrero.
export const esquinasLaPaz = [
  // Sargento Flores-Lira, oeste
  [-755.38, -200.13, -751.8, -200.1],
  [-753.97, -201.39, -746.08, -200.56], [-748.33, -133.19, -740.55, -129.91],
  // Lira-Oblitas, oeste
  [-746.96, -120.43, -739.03, -115.29], [-728.89, 12.38, -726.58, 9.89],
  // Aroma-Rodríguez, oeste
  [-711.13, 279.03, -706.84, 278.76], [-701.88, 371.45, -698.67, 371.01],
  [-709.77, 277.56, -704.38, 277.32], [-700.24, 372.74, -695.27, 372.05],
  // Aroma-Rodríguez, este
  [-696.4, 277.67, -696.15, 277.66], [-686.97, 373.61, -685.32, 373.57],
  [-698.05, 276.22, -697.99, 276.21], [-688.33, 375.15, -687.96, 375.14],
  // Rodríguez-León, oeste
  [-700.33, 387.19, -692.64, 386.56], [-688.16, 513.64, -682.09, 513.14],
  [-698.98, 385.57, -691.10, 384.93], [-686.52, 515.01, -679.65, 514.45],
  // Rodríguez-León, este
  [-685.34, 384.48, -683.56, 384.40], [-673.8, 505.23, -673.10, 505.15],
  [-686.98, 383.01, -685.90, 382.96], [-675.14, 506.895, -674.84, 506.86],
  // León-callejón Tupiza, este
  [-670.97, 515.58, -671.62, 515.65], [-663.86, 573.27, -666.23, 573.52],
  [-672.61, 514.27, -675.12, 514.55], [-665.17, 574.92, -669.77, 575.41],
  // Callejón Tupiza-1 de Noviembre, este
  [-662.86, 580.31, -665.89, 580.62], [-650.28, 637.45, -657.18, 638.45],
  [-664.69, 578.99, -668.08, 579.34], [-652.32, 639.26, -659.85, 640.35],
  // Tupiza-1 de Noviembre, oeste
  [-679.26, 575.37, -676.38, 574.99], [-669.79, 638.16, -666.71, 637.96],
  [-678, 573.69, -674.14, 573.18], [-668.06, 639.55, -664.60, 639.33],
  // 1 de Noviembre-Herrera, oeste
  [-668.05, 650.23, -665.15, 650.03], [-658.04, 698.16, -661.50, 698.46],
  [-666.85, 648.64, -663.50, 648.41], [-656.23, 699.51, -658.99, 699.75],
  // 1 de Noviembre-Herrera, este
  [-652.86, 648.54, -656.34, 649.04], [-648.59, 697.1, -651.00, 697.15],
  [-654.47, 647.25, -659.04, 647.91], [-649.96, 698.63, -654.07, 698.70],
  // Herrera-Montesinos, oeste
  [-663.02, 721.67, -659.00, 721.07], [-660.05, 777.81, -654.06, 778.70],
  [-661.74, 717.32, -657.02, 716.61], [-658.45, 779.59, -652.79, 780.44],
  // Herrera-Montesinos, este
  [-647.87, 707.69, -650.67, 707.74], [-644.21, 778.08, -646.32, 777.76],
  [-649.44, 706.22, -652.46, 706.28], [-645.65, 779.3, -647.64, 779.00],
]

// Los bordillos ya están donde se midieron: el ensanche general de aceras no los toca.
const vertices = new Set(esquinasLaPaz.map(([x, z]) => x + ',' + z))
export const bordilloMedido = (p, q) =>
  vertices.has(p?.join()) && vertices.has(q?.join()) && Math.abs(q[1] - p[1]) > 20

// El eje pasa por el medio de la calzada ya estrechada. Los cruces se comparten
// con las bocacalles, que siguen llegando a él.
export const ejeLaPaz = new Map([
  ['-747.9,-206.9', [-741.5, -206.9]], ['-741.3,-126.9', [-735.4, -126.7]], ['-713.2,128.8', [-710.6, 128.8]],
  ['-703.9,271.1', [-702.2, 272.1]], ['-704.02,270.93', [-702.2, 272.1]], ['-703.99,271.02', [-702.2, 272.1]],
  ['-693.21,378.83', [-690.1, 378.8]], ['-680.44,511.32', [-677.4, 511.3]], ['-679.55,519.22', [-678.6, 519.2]],
  ['-673.07,568.35', [-674.6, 568.5]], ['-671.08,578', [-671.4, 578.1]], ['-661.15,644.38', [-661.7, 644.4]],
  ['-656.04,702.54', [-655.8, 702.6]], ['-651.79,784.54', [-650, 784.8]],
])
// Quiebres que el mapa no recoge: tras el primer vértice, camino del segundo.
const quiebres = new Map([
  ['-704.02,270.93,-693.21,378.83', [[-701.1, 282], [-692.2, 368]]],
  ['-693.21,378.83,-680.44,511.32', [[-687.9, 390], [-677.6, 508]]],
])
export const centrarLaPaz = ([nombre, ancho, p]) => [nombre, ancho, p.flatMap((v, i) =>
  [ejeLaPaz.get(v.join()) || v, ...(quiebres.get(v.join() + ',' + p[i + 1]) || [])])]
