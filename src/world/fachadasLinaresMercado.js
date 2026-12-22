import { fachadasLinaresAyacucho } from './fachadasLinaresAyacucho'
import { fachadasLinaresEste } from './fachadasLinaresEste'
import { fachadasLinaresJunin } from './fachadasLinaresJunin'
import { fachadasLinaresOeste } from './fachadasLinaresOeste'

// Estilos de linaresMercado.js, agrupados por acera.
export const fachadasLinaresMercado = { ...fachadasLinaresOeste, ...fachadasLinaresEste, ...fachadasLinaresJunin, ...fachadasLinaresAyacucho }
