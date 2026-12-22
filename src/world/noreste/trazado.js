// Ajustes de trazado de la zona noreste. Sin dependencias pesadas: lo leen la
// geometría de las manzanas, las cubiertas y las pruebas.

import { esquinasNoreste } from './esquinas'

// Chaflanes: bisel(x, z, a, b, corte, calle, frente), con (x, z) el vértice de
// la línea municipal y (a, b) el del bordillo, los dos en el contorno original.
export function chaflanesNoreste(bisel) {}

// Anchos de calle: align(inset, [x, z, a, b], ...) mueve muro y bordillo de una
// arista, como en lineaMunicipal.js; aceraAncha(borde, ensanche) sólo el muro;
// mover([x, z, X, Z], ...) lleva una esquina a su posición real.
export function anchosNoreste(align, aceraAncha, mover) {
  mover(...esquinasNoreste)
}

// Aristas que no son fachada (cortes del mapa, medianeras): 'x,z' del vértice
// inicial en el contorno original.
export const medianerasNoreste = []

// Puntos donde no debe levantarse una casa interior genérica.
export const enPatiosNoreste = (x, z) => false
