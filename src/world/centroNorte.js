import { registerStyles } from './calleCentroRuntime'
import { edificiosSotomayor } from './edificiosSotomayor'
import { colegioArceFlores } from './colegioArceFlores'
import { frontonFlores } from './frontonFlores'
import { fabricaHarasic } from './fabricaHarasic'
import { casasOblitas } from './casasOblitas'
import { edificiosAroma } from './edificiosAroma'
import { fachadasPotosiNorte } from './fachadasPotosiNorte'

export const groups = [
  edificiosSotomayor,
  colegioArceFlores,
  frontonFlores,
  fabricaHarasic,
  casasOblitas,
  edificiosAroma,
  fachadasPotosiNorte,
]

registerStyles(groups)
