import { registerStyles } from '../calleCentroRuntime'
import { casaEs } from './casas'

// Alzados singulares de la zona este. Forman un bloque de carga propio: el juego
// lo pide al acercarse a un predio cuyo estilo figure en ids.js.
export const groups = [{ casaEs }]

registerStyles(groups)
