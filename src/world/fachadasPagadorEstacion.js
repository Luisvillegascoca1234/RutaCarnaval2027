import { fachadasVelascoEstacion } from './pagadorEstacionVelasco'
import { fachadasBallivian } from './pagadorEstacionBallivian'
import { casasPagadorEstacion } from './pagadorEstacionCasas'
import { edificiosFni } from './pagadorEstacionFni'

export const fachadasPagadorEstacion={...edificiosFni,...casasPagadorEstacion,...fachadasBallivian,...fachadasVelascoEstacion}
