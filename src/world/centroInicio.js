import { registerStyles } from './calleCentroRuntime'
import { administracion } from './surtidor'
import { edificiosPagador } from './edificiosPagador'
import { edificiosOctubre } from './edificiosOctubre'
import { casasBarrientos } from './barrientos'
import { edificiosPaseoPotosi } from './paseoPotosi'
import { edificiosEstacion } from './edificiosEstacion'
import { edificiosNorte } from './edificiosNorte'
import { edificiosRodriguez } from './edificiosRodriguez'
import { edificiosPotosi } from './edificiosPotosi'
import { edificiosVillarroel } from './edificiosVillarroel'
import { fachadasPagadorSotomayor } from './pagadorSotomayorFachadas'
import { liraSur } from './potosiNorteLiraSur'
import { talleresFlores } from './potosiNorteTalleres'
import { casasAlcatraz } from './potosiNorteAlcatraz'
import { casasOrtu } from './potosiNorteOrtu'
import { hospitalSargento } from './potosiNorteHospital'
import { viviendaPotosi } from './potosiNorteCasas'

export const groups = [
  { administracion, viviendaPotosi },
  edificiosPagador,
  edificiosOctubre,
  casasBarrientos,
  edificiosPaseoPotosi,
  edificiosEstacion,
  edificiosNorte,
  edificiosRodriguez,
  edificiosPotosi,
  edificiosVillarroel,
  fachadasPagadorSotomayor,
  liraSur,
  talleresFlores,
  casasAlcatraz,
  casasOrtu,
  hospitalSargento,
]

registerStyles(groups)
