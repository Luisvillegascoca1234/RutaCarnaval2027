// Aceras de la zona noreste, predio a predio. Cada calle va en su propio fichero
// de esta carpeta y aquí sólo se reúnen.
import { barrioJardinNe } from './barrioJardin'
import { bordesNe } from './bordes'
import { cinturonNe } from './cinturon'
import { cinturonNorteNe } from './cinturonNorte'
import { floresNe } from './flores'
import { fondoEsteNe } from './fondoEste'
import { heroesNe } from './heroes'
import { laPazNe } from './laPaz'
import { liraNe } from './lira'
import { plataNe } from './plata'
import { raikaNe } from './raika'
import { soriaNe } from './soria'
import { sotomayorNe } from './sotomayor'
import { vasquezNe } from './vasquez'
import { velascoNe } from './velasco'

export const acerasNoreste = [...raikaNe, ...heroesNe, ...velascoNe, ...barrioJardinNe, ...fondoEsteNe, ...bordesNe,
  ...sotomayorNe, ...floresNe, ...laPazNe, ...liraNe, ...soriaNe, ...plataNe, ...vasquezNe, ...cinturonNe, ...cinturonNorteNe]
