import { fachadasPetotJunin } from './fachadasPetotJunin'
import { fachadasPetotAyacucho } from './fachadasPetotAyacucho'
import { fachadasPetotCaro } from './fachadasPetotCaro'

// Alzados singulares de Petot entre Junín y Caro, agrupados por cuadra.
export const fachadasPetotMercado = { ...fachadasPetotJunin, ...fachadasPetotAyacucho, ...fachadasPetotCaro }
