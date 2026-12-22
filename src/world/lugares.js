// Lugares de interés del mapa. `x, z` es el edificio (el alfiler) y
// `llegada` el punto de la calle desde donde se ve: [x, z, rumbo, inclinación],
// con el rumbo en grados desde el norte, como en las panorámicas.
export const CATEGORIAS = [
  {
    id: 'iglesias',
    nombre: 'Iglesias',
    lugares: [
      { nombre: 'Santuario del Socavón', x: -1462, z: 985, llegada: [-1418, 961.5, 252, 10] },
      { nombre: 'Catedral', x: -890, z: 1160, llegada: [-901, 1191, 350, 22] },
      { nombre: 'La Rotonda', x: -908, z: 1662, llegada: [-902, 1632, 190, 14] },
      { nombre: 'San Gerardo', x: -522, z: 178, llegada: [-498, 181, 277, 24] },
      { nombre: 'San Miguel', x: -786, z: 654, llegada: [-808.3, 650.1, 104, 8] },
    ],
  },
  {
    id: 'colegios',
    nombre: 'Colegios',
    lugares: [
      { nombre: 'Colegio Anglo Americano', x: -1545, z: 1175, llegada: [-1542.5, 1179.5, 286, 5] },
      { nombre: 'Colegio Alemán', x: -878, z: 1416, llegada: [-873.5, 1396.4, 197, 18] },
      { nombre: 'Colegio Simón Bolívar', x: -1096, z: 1462, llegada: [-1087.2, 1432.6, 197, 18] },
      { nombre: 'Colegio Saracho', x: -456, z: 794, llegada: [-433.4, 797.5, 280, 14] },
      { nombre: 'Colegio España', x: -446, z: 144, llegada: [-427.3, 125.8, 226, 10] },
    ],
  },
  {
    id: 'plazas',
    nombre: 'Plazas y parques',
    lugares: [
      { nombre: 'Plaza 10 de Febrero', x: -1014, z: 1203, parada: 8 },
      { nombre: 'Parque de la Unión Nacional', x: -562, z: 322, llegada: [-541.8, 309.1, 219, 6] },
      { nombre: 'Parque Avaroa', x: -824, z: 636, llegada: [-807.1, 634.4, 267, 8] },
      { nombre: 'Plaza de la Ranchería', x: -704, z: 546, llegada: [-675.5, 553.4, 264, 2] },
      { nombre: 'Avenida Cívica', x: -1346, z: 1012, llegada: [-1356.5, 986.5, 340, 12] },
    ],
  },
  {
    id: 'edificios',
    nombre: 'Edificios',
    lugares: [
      { nombre: 'Casa Patiño', x: -776, z: 1006, llegada: [-793.6, 1018.6, 56, 24] },
      { nombre: 'Teatro Palais Concert', x: -1050, z: 1268, llegada: [-1040.4, 1242.8, 199, 26] },
      { nombre: 'Estación de trenes', x: -574, z: 1712, llegada: [-572.2, 1703.8, 72, 9] },
      { nombre: 'Terminal de buses', x: 106, z: 352, llegada: [27.8, 358.5, 75, 6] },
      { nombre: 'Universidad Técnica de Oruro', x: -660, z: 1016, llegada: [-680.9, 1009.5, 108, 18] },
      { nombre: 'Mercado Campero', x: -546, z: 1335, llegada: [-567.8, 1327.2, 110, 7] },
    ],
  },
  {
    id: 'miradores',
    nombre: 'Miradores',
    lugares: [
      { nombre: 'Faro de Conchupata', x: -833, z: 735, llegada: [-846, 752, 20, 12] },
      { nombre: 'El Tobogán', x: -1431, z: 916, llegada: [-1419.5, 950.5, 338, 14] },
    ],
  },
]

export const LUGARES = CATEGORIAS.flatMap((c) => c.lugares.map((l) => ({ ...l, categoria: c.id })))

/** Punto de llegada en las unidades del paseo (radianes, giro desde +z). */
export function llegada(lugar) {
  const [x, z, rumbo, inclinacion] = lugar.llegada
  return { x, z, yaw: Math.PI - (rumbo * Math.PI) / 180, pitch: (inclinacion * Math.PI) / 180 }
}

/** Lugar junto al que está el jugador, si hay alguno a mano. */
export function lugarCerca(x, z, radio = 34) {
  let mejor = null,
    d = radio
  for (const l of LUGARES) {
    const [a, b] = l.llegada || [l.x, l.z]
    const n = Math.min(Math.hypot(a - x, b - z), Math.hypot(l.x - x, l.z - z))
    if (n < d) {
      d = n
      mejor = l
    }
  }
  return mejor
}
