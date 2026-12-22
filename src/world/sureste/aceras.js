// Aceras de la zona sureste, calle por calle.
import { agostoAyacucho } from './agostoAyacucho'
import { agostoBolivar } from './agostoBolivar'
import { agostoEjercito } from './agostoEjercito'
import { agostoFondo } from './agostoFondo'
import { agostoJunin } from './agostoJunin'
import { ayacucho } from './ayacucho'
import { bolivar } from './bolivar'
import { brasil } from './brasil'
import { cinturonHospital } from './cinturonHospital'
import { cinturonPagador } from './cinturonPagador'
import { cinturonSoria } from './cinturonSoria'
import { cinturonTarapaca } from './cinturonTarapaca'
import { ejercito } from './ejercito'
import { junin } from './junin'
import { mier } from './mier'
import { montesinos } from './montesinos'
import { poniente } from './poniente'
import { raika } from './raika'
import { tejerina } from './tejerina'
import { transversales } from './transversales'

export const acerasSureste = [
  ...raika, ...brasil, ...ejercito, ...montesinos, ...ayacucho, ...junin,
  ...mier, ...bolivar, ...tejerina, ...transversales, ...poniente,
  ...agostoJunin, ...agostoAyacucho, ...agostoEjercito, ...agostoBolivar, ...agostoFondo,
  ...cinturonSoria, ...cinturonPagador, ...cinturonHospital, ...cinturonTarapaca,
]
