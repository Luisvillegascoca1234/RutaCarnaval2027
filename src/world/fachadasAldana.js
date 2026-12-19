import { fachadasPagadorEstacion } from './fachadasPagadorEstacion'
import { piedraAldana, retornosAldana } from './aldanaPiedra'
import { seisAldana } from './aldanaSeis'
import { potosiAldana } from './aldanaPotosi'
import { pagadorAldana } from './aldanaPagador'
import { andenAldana } from './aldanaAnden'
import { estacionAldana } from './aldanaEstacion'

export const fachadasAldana = {
  ...piedraAldana,...retornosAldana,...seisAldana,...potosiAldana,...pagadorAldana,...estacionAldana,...andenAldana,
  ...fachadasPagadorEstacion,
}
