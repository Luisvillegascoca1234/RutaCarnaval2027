import { desplazarSeisAgosto } from './anchosSeisAgosto'
import { desplazarVillarroel } from './anchosVillarroel'
import { ajustarCochabamba } from './anchosCochabamba'

// Anchos medidos por zonas, sobre los generales de anchosMedidos. Cada capa sólo
// toca los contornos de su zona y devuelve el mismo contorno si no lo cambia.
const capas = [desplazarSeisAgosto, desplazarVillarroel, ajustarCochabamba]

export const desplazarZonas = (ring, fuente, tipo) => capas.reduce((r, capa) => capa(r, fuente, tipo), ring)
