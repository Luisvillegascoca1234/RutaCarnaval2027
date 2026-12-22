// Aceras de la zona noreste, predio a predio. Cada calle va en su propio fichero
// de esta carpeta y aquí sólo se reúnen.
import { barrioJardinNe } from './barrioJardin'
import { bordesNe } from './bordes'
import { fondoEsteNe } from './fondoEste'
import { heroesNe } from './heroes'
import { raikaNe } from './raika'
import { velascoNe } from './velasco'

export const acerasNoreste = [...raikaNe, ...heroesNe, ...velascoNe, ...barrioJardinNe, ...fondoEsteNe, ...bordesNe]
