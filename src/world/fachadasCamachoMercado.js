import { fachadasCamachoCaro } from './fachadasCamachoCaro'
import { fachadasCamachoCochabamba } from './fachadasCamachoCochabamba'
import { fachadasCamachoJunin } from './fachadasCamachoJunin'

// Estilos singulares de Camacho entre Junín y Caro, borde oeste del mercado
// de arriba. Un estilo por predio.
export const fachadasCamachoMercado = { ...fachadasCamachoCaro, ...fachadasCamachoCochabamba, ...fachadasCamachoJunin }
