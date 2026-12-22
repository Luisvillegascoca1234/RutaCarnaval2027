import { brasil } from './brasil'
import { raikaHerrera } from './raikaHerrera'
import { raikaNorte } from './raikaNorte'
import { raikaLeon, raikaNoviembre, raikaTerminal } from './raikaSur'

// Aceras de la zona este, predio a predio. Cada calle va en su propio fichero
// de esta carpeta y aquí sólo se reúnen.
export const acerasEste = [
  ...raikaNorte, ...raikaTerminal, ...raikaLeon, ...raikaNoviembre, ...raikaHerrera,
  ...brasil,
]
