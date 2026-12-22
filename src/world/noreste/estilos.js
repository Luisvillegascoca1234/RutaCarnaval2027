import { registerStyles } from '../calleCentroRuntime'
import { casaNe } from './casaNe'

// Alzados de la zona noreste. Forman un bloque de carga propio: el juego lo pide
// al acercarse a un predio cuyo estilo figure en ids.js.
export const groups = [{ casaNe }]

registerStyles(groups)
