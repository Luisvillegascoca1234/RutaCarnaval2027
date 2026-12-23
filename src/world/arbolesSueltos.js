// Árboles de acera que antes dibujaba cada tramo por su cuenta. Aquí sólo se
// dice dónde están: [x, z, alto, porte, radio del tronco, cota del pie].
const seisDeOctubre = [
  [-104.63, 330.86, 5.9, 'bare', .21], [-118.87, 389.25, 5.2, 'bare', .21], [-122.93, 481.61, 6.3, 'bare', .21], [-130.57, 508.8, 5.7, 'bare', .21],
  [-92.29, 255.18, 5.5, 'bare', .21], [-91.62, 229.35, 6.2, 'bare', .21], [-90.75, 208, 5.6, 'bare', .21], [-93.15, 268, 5.3, 'bare', .21],
  // Coníferas del jardín cercado.
  [-78.18, 333.87, 8.5, 'cipres', .2], [-78.97, 337.12, 5.4, 'cono', .2], [-79.8, 340.52, 8.3, 'pino', .2],
]
export const seisDeAgosto = [
  [-150.39, 585.12, 5], [-187.44, 636.72, 6], [-190.77, 736.43, 5.1], [-201.4, 776.02, 4.7],
  [-226.5, 783.24, 4.7], [-257.66, 897.8, 6.1], [-273.59, 961.85, 5.8], [-275.31, 968.64, 6.3],
].map((p) => [...p, 'bare', .17])
// Arbolitos recortados de las jardineras de Jach'a Flores.
const jachaFlores = [
  [-63.26, 204.55], [-67.81, 221.38], [-70.57, 231.58], [-80.19, 216.39], [-80.63, 227.38], [-75.3, 249.11], [-81.7, 252.85],
].map(([x, z], i) => [x, z, 3 + .14 * (i * 3 % 4), 'bola', .26, .14])
// Pino tras el muro de la pasarela de la 6 de Agosto: sólo asoma la copa.
const tapiaSeis = [[-263.3, 881.6, 11, 'pinoAlto']]
// Jardinera de la esquina de COTEOR, en el pasaje de Padilla.
const padilla = [[-928.04, 1247.4, 3.5, 'bola', 0, .42]]

export function arbolesSueltos(cell, disco) {
  for (const [x, z, h, porte, tronco, alza = .05] of [...seisDeOctubre, ...seisDeAgosto, ...jachaFlores, ...tapiaSeis, ...padilla]) {
    ;(cell(x, z).arboles ??= []).push([x, z, h, porte, alza])
    if (tronco) disco(x, z, tronco)
  }
}
