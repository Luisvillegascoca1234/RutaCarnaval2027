import { calleCentro, markAllCentroLoaded } from './calleCentroRuntime'
import './centroInicio'
import './centroNorte'
import './centroOctubreNorte'
import './centroMedio'
import './centroPlaza'
import './centroMercado'
import './centroSur'
import './noreste/estilos'
import './este/estilos'
import './sureste/estilos'
import './oeste/estilos'

// Importing calleCentro.js directly (e.g. scripts/test-centro.js) synchronously
// registers every singular center facade into calleCentroRuntime.js.
markAllCentroLoaded()

export { calleCentro }
