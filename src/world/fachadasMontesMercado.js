import { fachadasMontesCochabamba } from './fachadasMontesCochabamba'
import { fachadasMontesCochaEste } from './fachadasMontesCochaEste'
import { fachadasMontesJunin } from './fachadasMontesJunin'
import { fachadasMontesMier } from './fachadasMontesMier'

// Alzados singulares de Presidente Montes (Cochabamba–Adolfo Mier) y de
// Cochabamba (Montes–La Plata), agrupados por cuadra.
export const fachadasMontesMercado = {
  ...fachadasMontesCochabamba, ...fachadasMontesCochaEste, ...fachadasMontesJunin, ...fachadasMontesMier,
}
