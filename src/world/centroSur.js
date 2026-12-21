import { registerStyles } from './calleCentroRuntime'
import { fachadasAldana } from './fachadasAldana'
import { fachadasOctubreSur } from './octubreSurFachadas'
import { casasBallivian } from './casasBallivian'
import { ingenieriaBallivian } from './ingenieriaBallivian'
import { esquinaCasonaMurguia } from './casonaMurguia'
import { localGuadalquivir } from './guadalquivir'
import { edificioMineria } from './camaraMineria'
import { portonesGalaxia } from './portonesGalaxia'
import { talleresMurguia } from './talleresMurguia'
import { portadasDeIngavi } from './portadasIngavi'
import { casasFrenteRotonda } from './consultoriosIngavi'

export const groups = [
  fachadasAldana,
  fachadasOctubreSur,
  casasBallivian,
  ingenieriaBallivian,
  esquinaCasonaMurguia,
  localGuadalquivir,
  edificioMineria,
  portonesGalaxia,
  talleresMurguia,
  portadasDeIngavi,
  casasFrenteRotonda,
]

registerStyles(groups)
