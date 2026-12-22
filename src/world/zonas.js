// Las cuatro zonas que completan la ciudad alrededor del centro. Cada una vive
// en su carpeta y se engancha aquí, de modo que varias personas puedan levantar
// calles a la vez sin tocar los mismos ficheros. Este módulo sólo trae trazado:
// las aceras, los alzados y el mobiliario se importan desde donde se usan.
import { anchosNoreste, chaflanesNoreste, medianerasNoreste, enPatiosNoreste } from './noreste/trazado'
import { anchosEste, chaflanesEste, medianerasEste, enPatiosEste } from './este/trazado'
import { anchosSureste, chaflanesSureste, medianerasSureste, enPatiosSureste } from './sureste/trazado'
import { anchosOeste, chaflanesOeste, medianerasOeste, enPatiosOeste } from './oeste/trazado'
import { suelosNoreste } from './noreste/suelos'
import { suelosEste } from './este/suelos'
import { suelosSureste } from './sureste/suelos'
import { suelosOeste } from './oeste/suelos'
import cinturon from './cinturon.json'

export const anchosZonas = (align, aceraAncha, mover) => {
  for (const f of [anchosNoreste, anchosEste, anchosSureste, anchosOeste]) f(align, aceraAncha, mover)
}
export const chaflanesZonas = (bisel) => {
  for (const f of [chaflanesNoreste, chaflanesEste, chaflanesSureste, chaflanesOeste]) f(bisel)
}
export const medianerasZonas = new Set([...medianerasNoreste, ...medianerasEste, ...medianerasSureste, ...medianerasOeste,
  ...cinturon.medianeras, ...cinturon.cortes])
export const enPatiosZonas = (x, z) =>
  enPatiosNoreste(x, z) || enPatiosEste(x, z) || enPatiosSureste(x, z) || enPatiosOeste(x, z)
export const suelosZonas = [...suelosNoreste, ...suelosEste, ...suelosSureste, ...suelosOeste]
