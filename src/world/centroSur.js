import { registerStyles } from './calleCentroRuntime'
import { fachadasAldana } from './fachadasAldana'
import { fachadasOctubreSur } from './octubreSurFachadas'
import { casasBallivian } from './casasBallivian'
import { ingenieriaBallivian } from './ingenieriaBallivian'

export const groups = [
  fachadasAldana,
  fachadasOctubreSur,
  casasBallivian,
  ingenieriaBallivian,
]

registerStyles(groups)
