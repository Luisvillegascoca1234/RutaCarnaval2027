import { registerStyles } from './calleCentroRuntime'
import { colegiosBelzu } from './colegiosBelzu'
import { casasBelzu } from './casasBelzu'
import { villarroelOeste } from './villarroelOeste'
import { liceoBelzu } from './liceoBelzu'
import { maternoBelzu } from './maternoBelzu'
import { colegioEspana } from './colegioEspana'
import { fachadasParqueUnion } from './fachadasParqueUnion'
import { casasAromaOeste } from './casasAromaOeste'
import { edificiosClaymor } from './claymor'
import { bordadosOeste } from './bordadosAroma'
import { miradoresAroma } from './miradoresAroma'
import { muralesAroma } from './muralesAroma'
import { jardinAroma } from './jardinAroma'
import { cofradiaAroma } from './cofradiaAroma'
import { casasParqueAroma } from './casasParqueAroma'
import { fachadasOctubreNorte } from './fachadasOctubreNorte'

export const groups = [
  colegiosBelzu,
  casasBelzu,
  villarroelOeste,
  liceoBelzu,
  maternoBelzu,
  colegioEspana,
  fachadasParqueUnion,
  casasAromaOeste,
  edificiosClaymor,
  bordadosOeste,
  miradoresAroma,
  muralesAroma,
  jardinAroma,
  { cofradiaAroma },
  casasParqueAroma,
  fachadasOctubreNorte,
]

registerStyles(groups)
