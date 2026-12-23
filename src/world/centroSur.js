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
import { fachadasBallivianSur } from './fachadasBallivianSur'
import { fachadasHospitalNorte } from './fachadasHospitalNorte'
import { fachadasHospitalCostados } from './fachadasHospitalCostados'
import { fachadasArceSur } from './fachadasArceSur'
import { fachadasArceSurTemplo } from './fachadasArceSurTemplo'
import { fachadasSanFelipe } from './fachadasSanFelipe'
import { fachadasMurguiaSur } from './fachadasMurguiaSur'
import { fachadasMuroLaPlata } from './muroLaPlata'
import { casaBallivianTarija } from './casaBallivianTarija'
import { fachadasBahiasSucre } from './bahiasSucre'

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
  fachadasBallivianSur,
  fachadasHospitalNorte,
  fachadasHospitalCostados,
  fachadasArceSur,
  fachadasArceSurTemplo,
  fachadasSanFelipe,
  fachadasMurguiaSur,
  fachadasMuroLaPlata,
  casaBallivianTarija,
  fachadasBahiasSucre,
]

registerStyles(groups)
