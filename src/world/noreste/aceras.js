// Aceras de la zona noreste, predio a predio. Cada calle va en su propio fichero
// de esta carpeta y aquí sólo se reúnen.
import { heroesNe } from './heroes'
import { raikaNe } from './raika'

export const acerasNoreste = [...raikaNe, ...heroesNe]
