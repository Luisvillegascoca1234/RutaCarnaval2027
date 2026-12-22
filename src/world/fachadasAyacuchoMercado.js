import { fachadasAyacuchoCamacho } from './fachadasAyacuchoCamacho'
import { fachadasAyacuchoMontes } from './fachadasAyacuchoMontes'
import { fachadasAyacuchoPlata } from './fachadasAyacuchoPlata'

// Estilos singulares de Ayacucho entre Camacho y La Plata, en el entorno del
// Mercado Fermín López. Un estilo por predio, medido sobre los alzados
// rectificados de las panorámicas de agosto de 2015.
export const fachadasAyacuchoMercado = { ...fachadasAyacuchoCamacho, ...fachadasAyacuchoMontes, ...fachadasAyacuchoPlata }
