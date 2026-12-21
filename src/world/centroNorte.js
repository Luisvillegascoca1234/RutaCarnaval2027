import { registerStyles } from './calleCentroRuntime'
import { edificiosSotomayor } from './edificiosSotomayor'
import { colegioArceFlores } from './colegioArceFlores'
import { frontonFlores } from './frontonFlores'
import { fabricaHarasic } from './fabricaHarasic'
import { casasOblitas } from './casasOblitas'
import { edificiosAroma } from './edificiosAroma'
import { fachadasPotosiNorte } from './fachadasPotosiNorte'
import { miradoresJunio } from './miradoresJunio'
import { seisDeJunio } from './seisDeJunio'
import { pagadorRodamientos } from './pagadorRodamientos'
import { residencialPagador } from './residencialPagador'
import { patioPagador } from './patioPagador'
import { ventanasAromaPagador } from './ventanasAromaPagador'
import { chaletsPagador } from './chaletsPagador'
import { casasPagadorAroma } from './casasPagadorAroma'
import { esquinaExpress } from './esquinaExpress'
import { lateralJesusMaria } from './lateralJesusMaria'
import { jardinesPagador } from './jardinesPagador'
import { pagadorParabolica } from './pagadorParabolica'
import { miradoresDePagador } from './miradoresDePagador'
import { pagadorDojo } from './pagadorDojo'
import { viajerosFloresOeste } from './viajerosFlores'
import { gomeriaFlores } from './gomeriaFlores'
import { frentesPeriodista } from './frentesPeriodista'
import { garajesLira } from './garajeLira'
import { ventanalesLira } from './ventanalesLira'

export const groups = [
  edificiosSotomayor,
  colegioArceFlores,
  frontonFlores,
  fabricaHarasic,
  casasOblitas,
  edificiosAroma,
  fachadasPotosiNorte,
  miradoresJunio,
  seisDeJunio,
  pagadorRodamientos,
  residencialPagador,
  patioPagador,
  ventanasAromaPagador,
  chaletsPagador,
  casasPagadorAroma,
  esquinaExpress,
  lateralJesusMaria,
  jardinesPagador,
  pagadorParabolica,
  miradoresDePagador,
  pagadorDojo,
  viajerosFloresOeste,
  gomeriaFlores,
  frentesPeriodista,
  garajesLira,
  ventanalesLira,
]

registerStyles(groups)
