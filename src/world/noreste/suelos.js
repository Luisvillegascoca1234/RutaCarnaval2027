import { hexagonales } from '../hexagonal'

// Suelo de los parques de la zona, por el primer vértice de su contorno. Los que
// figuran aquí no reciben césped ni arbolado al azar: van dibujados en plazas.js,
// mobiliario.js o baldio.js.
export const suelosNoreste = [
  ['-94.32,-316.2', 0xb9ab95], ['-94.1,-316', 0xb9ab95], ['-31.5,-397.8', 0xc9c2b4], ['-15,-328', 0xc4b69e], ['-15.1,-344.8', 0xc4b69e],
  ['36.4,-365.8', 0xcdc6b9], ['103.3,-373.5', 0xb39b80], ['137.6,-288.4', 0xb9a98c], ['332.07,-282.8', 0xb3a07c],
]

// Islas y recintos de la zona que no son manzanas de casas: medianas, plazuela,
// rotonda, triángulo, Hospital Obrero y Regimiento Camacho. Sin esto llevaban el
// ladrillo pardo de los corazones de manzana.
const islas = new Map([
  ['-26.47,-368.26', 0xa99c84], ['27.03,-347.42', 0xcdc6b9], ['-18.16,-452.54', 0xc9c2b4], ['135.13,-295.34', 0xb9a98c], ['131.7,-305.52', 0xb39b80],
  // Hospital Obrero (losa clara del patio y estacionamiento) y sectores del RA-1 Camacho
  ['-837.59,-215.29', 0xc8c3b8], ['-870.84,-394.99', 0xbda98d], ['-787.21,-491.46', 0x7e8e58],
  ['-993.89,-611.92', 0xc4bcac], ['-1060.78,-519.23', 0xc2aa89],
])
export const sueloNoreste = ([v]) => islas.get(v.join())

// Calzadas de bloque hexagonal según las panorámicas; las avenidas, Raika Bakovic y el
// resto del Barrio Jardín son de asfalto. Semiancho y centro de la calzada.
export const hexagonalNoreste = () => hexagonales([
  [8.7, -317.8, -330, -281.6, -464], // Potosí, de Sotomayor a Santa Cruz
  [5.6, -128.4, -194, -102, -300.1, -97.4, -321.7, -82.4, -372.2, -61, -450], // Prolongación Velasco Galvarro
  [10, 27, -361, 29.4, -339.6], [6.1, 27.4, -340.2, 78.8, -327.8], // Costados de la plazuela de la fuente; el sur llega hasta los raíles
  [6, -721.6, 18.6, -594.4, 18], [7, -735, -126.7, -587.4, -123], // Oblitas y Lira, de La Paz a Vásquez
  [7, -587.4, -123, -594.4, 18], // Vásquez, de Lira a Oblitas
  [7.6, -578, -361.4, -752, -386.1], // Sotomayor, de Vásquez a La Paz
  [6, -791.6, 272.7, -762.6, 274.6, -706.4, 272.4], [6.4, -791.7, 391, -754.1, 389.3, -694, 379.6], // Aroma y Rodríguez hasta La Paz
  [6.5, -762.6, 274.6, -754.1, 389.3, -736, 525.1, -735.4, 532], [6.5, -791.6, 268, -791.7, 391, -794.3, 441.9, -799.4, 535], // Soria Galvarro y La Plata
  [7, -856.1, 277.2, -848.7, 296, -841.8, 337.3, -841.6, 390, -847.5, 520.2], // Presidente Montes
  [6, -799.4, 530.5, -736, 525.1, -682, 519.6], // León, de La Plata a La Paz
])
