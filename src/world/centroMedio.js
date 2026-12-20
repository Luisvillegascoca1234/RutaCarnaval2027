import { registerStyles } from './calleCentroRuntime'
import { edificiosVelasco } from './edificiosVelasco'
import { casasLeonOeste } from './casasLeonOeste'
import { edificiosLeon } from './edificiosLeon'
import { torresPotosiLeon } from './torresPotosiLeon'
import { casasPotosiLeon } from './casasPotosiLeon'
import { edificiosLeonSur } from './edificiosLeonSur'
import { casasLeon } from './casasLeon'
import { edificiosNoviembreOeste } from './edificiosNoviembreOeste'
import { imperio } from './teatroImperio'
import { viviendasNoviembre } from './viviendasNoviembre'
import { edificiosNoviembre } from './edificiosNoviembre'
import { conjuntoSalinasBrayhan } from './casaSalinasNoviembre'
import { casonasNoviembre } from './casonasNoviembre'
import { edificiosHerreraOeste } from './edificiosHerreraOeste'
import { edificiosHerrera } from './edificiosHerrera'
import { edificiosMontesinos } from './edificiosMontesinos'
import { sarachoPotosi } from './sarachoPotosi'
import { edificiosCaro } from './edificiosCaro'
import { edificiosPotosiCentro } from './edificiosPotosiCentro'
import { edificiosCruces } from './edificiosCruces'
import { edificiosCochabamba } from './edificiosCochabamba'

export const groups = [
  edificiosVelasco,
  casasLeonOeste,
  edificiosLeon,
  torresPotosiLeon,
  casasPotosiLeon,
  edificiosLeonSur,
  casasLeon,
  edificiosNoviembreOeste,
  imperio,
  viviendasNoviembre,
  edificiosNoviembre,
  conjuntoSalinasBrayhan,
  casonasNoviembre,
  edificiosHerreraOeste,
  edificiosHerrera,
  edificiosMontesinos,
  sarachoPotosi,
  edificiosCaro,
  edificiosPotosiCentro,
  edificiosCruces,
  edificiosCochabamba,
]

registerStyles(groups)
