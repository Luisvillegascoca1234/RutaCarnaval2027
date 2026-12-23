import { desplazarSeisAgosto } from './anchosSeisAgosto'
import { desplazarJacha } from './anchosJacha'
import { desplazarVillarroel } from './anchosVillarroel'
import { desplazarBolivar } from './anchosBolivar'
import { desplazarNorte } from './anchosNorte'
import { ajustarCochabamba } from './anchosCochabamba'
import { desplazarPanamericana } from './anchosPanamericana'
import { desplazarPadilla } from './pisoPadilla'
import { continuar } from './continuidad'

// Anchos medidos por zonas, sobre los generales de anchosMedidos. Cada capa sólo
// toca los contornos de su zona y devuelve el mismo contorno si no lo cambia.
const capas = [desplazarSeisAgosto, desplazarJacha, desplazarVillarroel, desplazarBolivar, desplazarNorte, ajustarCochabamba, desplazarPanamericana, desplazarPadilla]

export const sinContinuar = (ring, fuente, tipo) => capas.reduce((r, capa) => capa(r, fuente, tipo), ring)
export const desplazarZonas = (ring, fuente, tipo) => continuar(sinContinuar(ring, fuente, tipo), fuente, tipo)
