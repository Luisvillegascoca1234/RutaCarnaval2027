import { fachadasSanFelipeOeste } from './fachadasSanFelipeOeste'
import { fachadasSanFelipeCentro } from './fachadasSanFelipeCentro'
import { fachadasSanFelipeEste } from './fachadasSanFelipeEste'
import { fachadasSanFelipeTarija } from './fachadasSanFelipeTarija'
import { fachadasSanFelipePotosi } from './fachadasSanFelipePotosi'
import { fachadasSanFelipeCruce } from './fachadasSanFelipeCruce'
import { casaSfeS } from './piezasSanFelipe'

// Estilos de San Felipe, frente al Hospital General San Juan de Dios, y de las
// calles que bajan a ella (ver sanFelipe.js).
export const fachadasSanFelipe = { casaSfeS, ...fachadasSanFelipeOeste, ...fachadasSanFelipeCentro, ...fachadasSanFelipeEste, ...fachadasSanFelipeTarija, ...fachadasSanFelipePotosi, ...fachadasSanFelipeCruce }
