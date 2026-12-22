// Ajustes de trazado de la zona sureste. Sin dependencias pesadas: lo leen la
// geometría de las manzanas, las cubiertas y las pruebas.
import { anchos } from './anchos'
import { chaflanes } from './chaflanes'

// Chaflanes: bisel(x, z, a, b, corte, calle, frente), con (x, z) el vértice de
// la línea municipal y (a, b) el del bordillo, los dos en el contorno original.
export function chaflanesSureste(bisel) {
  for (const q of chaflanes) bisel(...q)
}

// Anchos de calle: align(inset, [x, z, a, b], ...) mueve muro y bordillo de una
// arista, como en lineaMunicipal.js; aceraAncha(borde, ensanche) sólo el muro.
export function anchosSureste(align) {
  for (const [d, ...aristas] of anchos) align(d, ...aristas)
}

// Aristas que no son fachada (cortes del mapa, medianeras): 'x,z' del vértice
// inicial en el contorno original.
export const medianerasSureste = []

// Puntos donde no debe levantarse una casa interior genérica.
export const enPatiosSureste = (x, z) => false
