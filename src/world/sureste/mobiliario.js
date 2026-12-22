// Árboles, postes, escaleras, muros y puestos de la zona sureste.
// conjunto(x, z, giro, dibujar) es el de jardinesNorte.js.
import { bandejasAvenidas, centroBrasil, filasBrasil } from './avenidaBrasil'
import { cochesCinturon, mobiliarioCinturon } from './cinturonMobiliario'
import { cochesPagadorSur, mobiliarioPagadorSur } from '../pagadorSurDetalle'
import { patiosSureste } from './patios'
import { playaVias } from './playaVias'
import { gradasSoria } from './gradasSoria'

export function conjuntosSureste(conjunto) {
  playaVias(conjunto)
  centroBrasil(conjunto)
  bandejasAvenidas(conjunto)
  gradasSoria(conjunto)
  patiosSureste(conjunto)
  mobiliarioCinturon(conjunto)
  mobiliarioPagadorSur(conjunto)
}

// Coches parados: aparcado(x, z, giro, tipo, color, franja, extension). La
// extensión es un identificador de grupo y no puede repetirse entre zonas.
export function aparcadosSureste(aparcado) {
  filasBrasil(aparcado)
  cochesCinturon(aparcado)
  cochesPagadorSur(aparcado)
}
