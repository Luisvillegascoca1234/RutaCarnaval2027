import { registerStyles } from '../calleCentroRuntime'
import { piezasSureste } from './piezas'

// Alzados singulares de la zona sureste. Forman un bloque de carga propio: el juego
// lo pide al acercarse a un predio cuyo estilo figure en ids.js.
export const groups = [piezasSureste]

registerStyles(groups)
