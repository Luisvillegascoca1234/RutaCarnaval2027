// Suelo de los parques de la zona, por el primer vértice de su contorno. Los que
// figuran aquí no reciben césped ni arbolado al azar: van dibujados en plazas.js,
// mobiliario.js o baldio.js.
export const suelosNoreste = [
  ['-94.32,-316.2', 0xb9ab95], ['-94.1,-316', 0xb9ab95], ['-31.5,-397.8', 0xc9c2b4], ['-15,-328', 0xc4b69e], ['-15.1,-344.8', 0xc4b69e],
  ['36.4,-365.8', 0xcdc6b9], ['103.3,-373.5', 0xb39b80], ['137.6,-288.4', 0xb9a98c], ['332.07,-282.8', 0xb3a07c],
]

// Islas de la zona que no son manzanas de casas: medianas, plazuela, rotonda y
// triángulo. Sin esto llevaban el ladrillo pardo de los corazones de manzana.
const islas = new Map([
  ['-26.47,-368.26', 0xa99c84], ['27.03,-347.42', 0xcdc6b9], ['-18.16,-452.54', 0xc9c2b4], ['135.13,-295.34', 0xb9a98c], ['131.7,-305.52', 0xb39b80],
])
export const sueloNoreste = ([v]) => islas.get(v.join())
