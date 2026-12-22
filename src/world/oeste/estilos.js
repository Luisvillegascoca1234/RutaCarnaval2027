import { registerStyles } from '../calleCentroRuntime'
import { bordeBallivian } from './bordeBallivian'
import { bordeLadera } from './bordeLadera'
import { bordeWashington } from './bordeWashington'
import { caroMedia } from './caroMedia'
import { casas } from './casas'
import { mirador } from './mirador'

// Alzados singulares de la zona oeste. Forman un bloque de carga propio: el juego
// lo pide al acercarse a un predio cuyo estilo figure en ids.js.
export const groups = [casas, caroMedia, mirador, bordeBallivian, bordeWashington, bordeLadera]

registerStyles(groups)
