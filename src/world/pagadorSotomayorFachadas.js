import { obrasPagadorSotomayor } from './pagadorSotomayorObra'
import { casasPagadorSotomayor } from './pagadorSotomayorCasas'
import { comercioPagadorSotomayor } from './pagadorSotomayorComercio'
import { tapiasSotomayor } from './pagadorSotomayorTapias'
import { policlinicaSotomayor } from './pagadorSotomayorClinica'
import { patioPagadorNorte } from './pagadorSotomayorPatios'

export const fachadasPagadorSotomayor={
  policlinicaSotomayor,patioPagadorNorte,...tapiasSotomayor,...comercioPagadorSotomayor,
  ...casasPagadorSotomayor,...obrasPagadorSotomayor,
}
