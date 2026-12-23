import { hexagonales } from '../hexagonal'

// Suelo de las plazuelas de la zona este: [primer vértice del contorno, color, bordillo]. Las que
// figuran aquí no reciben césped ni arbolado al azar: van dibujadas en plazas.js y mobiliario.js.
// La textura de losetas entibia el tono: los grises se anotan algo azulados.
export const suelosEste = [
  ['153.63,269.32', 0xb9c3c8, true],
  // Calzada norte de Villarroel: la mediana está al sur de la mancha del mapa.
  ['61.71,202.08', 0xb7c2c5],
  ['68.24,338.83', 0xbdc8cf],
  ['239.59,183.92', 0xd5dfe6],
  ['244.13,750.49', 0xd5dfe6],
  ['282.71,242.93', 0xd5dfe6],
  ['333.21,27.31', 0xcfd8de],
  ['353.63,-4.47', 0xcfd8de],
]

// La única calzada de bloque hexagonal de la zona: el Pasaje D (Paralela 5), de León a Herrera,
// en las panorámicas de 2015. Las demás son de hormigón o asfalto.
export const hexagonalEste = () => hexagonales([[5.4, 284.5, 575, 216.5, 838]])
