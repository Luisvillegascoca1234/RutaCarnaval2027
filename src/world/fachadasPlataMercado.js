import { fachadasPlataAyacucho } from './fachadasPlataAyacucho'
import { fachadasPlataCaro } from './fachadasPlataCaro'
import { fachadasPlataCochabamba } from './fachadasPlataCochabamba'
import { fachadasPlataEsquinas } from './fachadasPlataEsquinas'
import { fachadasPlataMier } from './fachadasPlataMier'

// Estilos de La Plata entre Caro y Adolfo Mier, manzana a manzana, y las
// vueltas de sus casas de esquina hacia las transversales.
export const fachadasPlataMercado = { ...fachadasPlataCaro, ...fachadasPlataCochabamba, ...fachadasPlataAyacucho, ...fachadasPlataMier, ...fachadasPlataEsquinas }
