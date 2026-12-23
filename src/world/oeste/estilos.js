import { registerStyles } from '../calleCentroRuntime'
import { bordeBallivian } from './bordeBallivian'
import { bordeLadera } from './bordeLadera'
import { bordeWashington } from './bordeWashington'
import { caroMedia } from './caroMedia'
import { casas } from './casas'
import { conPiel } from './conPiel'
import { mirador } from './mirador'

// Alzados singulares de la zona oeste. Forman un bloque de carga propio: el juego
// lo pide al acercarse a un predio cuyo estilo figure en ids.js.
export const groups = [casas, conPiel(caroMedia), conPiel(mirador, 'edificioWashOe'), conPiel(bordeBallivian, 'torreMontesCn bloquesMontesCn'), conPiel(bordeWashington), conPiel(bordeLadera)]

registerStyles(groups)
