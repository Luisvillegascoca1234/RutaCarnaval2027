import { registerStyles } from './calleCentroRuntime'
import { edificiosUniversidad } from './edificiosUniversidad'
import { economiaPotosi } from './economiaPotosi'
import { economiaCochabamba } from './economiaCochabamba'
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
import { edificiosWashington } from './edificiosWashington'
import { edificiosMontesNorte } from './edificiosMontesNorte'
import { graficaModerna } from './modernaMier'
import { esquinaSofia } from './sofiaMier'
import { especialMier } from './especialMier'
import { agenciaYTiendas } from './agenciaMier'
import { prendasMier } from './torreMier'
import { puestosDelMercado } from './camperoMier'
import { fortalezaMier } from './fortalezaMier'
import { esquinaJuninVelasco } from './obraJunin'
import { recargasVelasco } from './recargasVelasco'
import { imprentaAiker } from './torreAiker'
import { tintoreriaSocavon } from './tintoreriaAyacucho'
import { sanMartinPotosi } from './sanMartinPotosi'
import { consultoriosPotosi } from './consultoriosPotosi'
import { esquinaOrmoj } from './ormojJunin'
import { polifuncionalUTO } from './polifuncionalEconomia'
import { copycentroPotosi } from './copycentroPotosi'
import { tejasPotosi } from './tejasPotosi'
import { copiasDeLaSeis } from './patioDeLasCopias'
import { libreriasEnLaSeis } from './libreriasDeLaSeis'
import { ingresoRectorado } from './rectoradoSeis'
import { facultadArquitectura } from './facultadArquitectura'
import { colegioAnglo } from './angloAmericano'
import { pabellonAngloEstilos } from './pabellonAnglo'
import { coliseoColegioAleman } from './coliseoAleman'
import { colegioPostel } from './colegioPostel'
import { fachadasBolivarEste } from './fachadasBolivarEste'
import { fachadasBolivarOeste } from './fachadasBolivarOeste'
import { fachadasSucreMontes } from './fachadasSucreMontes'
import { fachadasEnlaceSocavon } from './fachadasEnlaceSocavon'
import { fachadasMierPetot } from './fachadasMierPetot'
import { fachadasSucreColegios } from './fachadasSucreColegios'
import { fachadasLinaresColegios } from './fachadasLinaresColegios'
import { fachadasMurguiaColegios } from './fachadasMurguiaColegios'
import { fachadasPetotSur } from './fachadasPetotSur'
import { fachadasMurguiaEste } from './fachadasMurguiaEste'
import { fachadasTransversalesSucre } from './fachadasTransversalesSucre'

// Los estilos del mercado de arriba van en centroMercado.js.
export const groups = [
  edificiosUniversidad,
  edificiosAyacucho,
  economiaPotosi,
  economiaCochabamba,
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
  edificiosWashington,
  edificiosMontesNorte,
  graficaModerna,
  esquinaSofia,
  especialMier,
  agenciaYTiendas,
  prendasMier,
  puestosDelMercado,
  fortalezaMier,
  esquinaJuninVelasco,
  recargasVelasco,
  imprentaAiker,
  tintoreriaSocavon,
  sanMartinPotosi,
  consultoriosPotosi,
  esquinaOrmoj,
  polifuncionalUTO,
  copycentroPotosi,
  tejasPotosi,
  copiasDeLaSeis,
  libreriasEnLaSeis,
  ingresoRectorado,
  facultadArquitectura,
  colegioAnglo,
  pabellonAngloEstilos,
  coliseoColegioAleman,
  colegioPostel,
  fachadasBolivarEste,
  fachadasBolivarOeste,
  fachadasSucreMontes,
  fachadasEnlaceSocavon,
  fachadasMierPetot,
  fachadasSucreColegios,
  fachadasLinaresColegios,
  fachadasMurguiaColegios,
  fachadasPetotSur,
  fachadasMurguiaEste,
  fachadasTransversalesSucre,
]

registerStyles(groups)
