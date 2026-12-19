import { registerStyles } from './calleCentroRuntime'
import { edificiosUniversidad } from './edificiosUniversidad'
import { edificiosAyacucho } from './edificiosAyacucho'
import { edificiosSoria } from './edificiosSoria'
import { edificiosMier } from './edificiosMier'
import { edificiosJunin } from './edificiosJunin'
import { vitralesMier, lateralMatriz } from './matrizMier'
import { edificiosMurguia } from './edificiosMurguia'
import { bancosPlata } from './bancosPlata'
import { fachadasSoriaSur } from './fachadasSoriaSur'
import { edificiosPlataSur } from './edificiosPlataSur'
import { edificiosSucre } from './edificiosSucre'
import { colegio } from './colegioBolivar'

export const groups = [
  edificiosUniversidad,
  edificiosAyacucho,
  edificiosSoria,
  edificiosMier,
  edificiosJunin,
  { vitralesMier, lateralMatriz },
  edificiosMurguia,
  bancosPlata,
  fachadasSoriaSur,
  edificiosPlataSur,
  edificiosSucre,
  colegio,
]

registerStyles(groups)
