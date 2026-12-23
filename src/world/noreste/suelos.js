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
