import { registerStyles } from '../calleCentroRuntime'
import { casaEs } from './casas'
import { curvaBlancaEs, curvaEs, curvaLadrilloEs, curvaSalmonEs } from './esquinas'

// Alzados singulares de la zona este. Forman un bloque de carga propio: el juego
// lo pide al acercarse a un predio cuyo estilo figure en ids.js.
export const groups = [{ casaEs, curvaBlancaEs, curvaEs, curvaLadrilloEs, curvaSalmonEs }]

registerStyles(groups)
