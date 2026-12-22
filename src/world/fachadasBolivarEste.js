import { fachadasBolivarHexagone } from './fachadasBolivarHexagone'
import { fachadasBolivarMontes } from './fachadasBolivarMontes'
import { fachadasBolivarTorre } from './fachadasBolivarTorre'
import { fachadasCamachoEste } from './fachadasCamachoEste'
import { fachadasWashingtonSur } from './fachadasWashingtonSur'

// Fachadas singulares del corredor este: Bolívar entre Presidente Montes y
// Camacho (ruta del carnaval), Washington entre Bolívar y Sucre y la acera
// este de Camacho entre Adolfo Mier y Bolívar. Predio a predio, medidas sobre
// alzados rectificados de las panorámicas de agosto de 2015.
export const fachadasBolivarEste = {
  ...fachadasBolivarMontes,
  ...fachadasBolivarTorre,
  ...fachadasBolivarHexagone,
  ...fachadasWashingtonSur,
  ...fachadasCamachoEste,
}
