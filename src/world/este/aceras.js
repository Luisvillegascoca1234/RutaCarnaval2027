import { aromaA, aromaB } from './aroma'
import { brasil } from './brasil'
import { brasilEste } from './brasilEste'
import { cinturonEste } from './cinturon'
import { enero } from './enero'
import { estimadas } from './estimadas'
import { leonBrasil } from './leonBrasil'
import { mediasCuadras } from './mediasCuadras'
import { paralelas } from './paralelas'
import { raikaHerrera } from './raikaHerrera'
import { raikaNorte } from './raikaNorte'
import { raikaLeon, raikaNoviembre, raikaTerminal } from './raikaSur'
import { aroma, herrera, leon, noviembre, rodriguez, talleres } from './transversales'
import { rotonda, villarroel } from './villarroel'

// Aceras de la zona este, predio a predio. Cada calle va en su propio fichero
// de esta carpeta y aquí sólo se reúnen.
export const acerasEste = [
  ...raikaNorte, ...raikaTerminal, ...raikaLeon, ...raikaNoviembre, ...raikaHerrera,
  ...brasil, ...brasilEste, ...rodriguez, ...leon, ...noviembre, ...herrera, ...aroma, ...talleres,
  ...aromaA, ...aromaB, ...enero, ...leonBrasil, ...paralelas, ...villarroel, ...rotonda, ...estimadas, ...mediasCuadras,
  // El límite oriental se ve y no se pisa: sin desgaste menudo.
  ...cinturonEste.map((a) => ({ ...a, predios: a.predios.map((p) => ({ ...p, lejano: 1 })) })),
]
