import { createRetryTracker } from './chunkLoader'

const SHORTCUT_HASHES = new Set([
  '#adolfo-mier',
  '#el-socavon',
  '#el-tobogan',
  '#avenida-civica',
  '#plaza-sur',
  '#6-de-octubre',
  '#potosi',
  '#pagador',
])

export function isViewHash(hash) {
  if (!hash) return false
  if (SHORTCUT_HASHES.has(hash)) return true
  if (hash.startsWith('#calle-') && hash.length > 7) return true
  return /^#vista-\d+(?:-(?:izquierda|derecha|atras|catedral))?$/.test(hash)
}

export const STREET_MENU = {
  interest: [
    ['socSantuario', 'El Socavón'],
    ['socTobogan', 'El Tobogán'],
    ['civExplanada', 'Avenida Cívica'],
  ],
  primary: [
    ['plazaCalle', 'Plaza 10 de Febrero'],
    ['comOPeniel', '6 de Octubre'],
    ['potMier', 'Potosí'],
    ['pagBanco', 'Pagador'],
  ],
  other: [
    ['novOOeste', '1 de Noviembre'],
    ['matFachada', 'Adolfo Mier'],
    ['aldMansarda', 'Aldana'],
    ['aroSEsquina', 'Aroma'],
    ['sarOPlacas', 'Av. Sargento Flores'],
    ['vilOAlto', 'Av. Villarroel'],
    ['ayaPatino', 'Ayacucho'],
    ['balOCruzSur', 'Ballivián'],
    ['belBordados', 'Belzu'],
    ['padEntel', 'Bolívar'],
    ['tupEntrada', 'Callejón Tupiza'],
    ['crMSenal', 'Caro'],
    ['comCSoria', 'Cochabamba'],
    ['dgEntrada', 'Diagonal'],
    ['hrPLomo', 'Herrera'],
    ['junPotosi', 'Junín'],
    ['lpAroma', 'La Paz'],
    ['plAPaves', 'La Plata'],
    ['leoOOeste', 'León'],
    ['lirPRevoco', 'Lira'],
    ['mtWGradas', 'Montesinos'],
    ['plMuKinder', 'Murguía'],
    ['oblORoja', 'Oblitas'],
    ['avPPuente', 'Parque Avaroa'],
    ['unionSetos', 'Parque de la Unión Nacional'],
    ['sarPOSotomayor', 'Pje. Arcilia Ortuño'],
    ['barriCruce', 'Pje. Barrientos'],
    ['ranMercado', 'Plaza de la Ranchería'],
    ['plMoCruce', 'Presidente Montes'],
    ['rodOLaPaz', 'Rodríguez'],
    ['soNPenny', 'Soria Galvarro'],
    ['sotoHacia6', 'Sotomayor'],
    ['plSuProgreso', 'Sucre'],
    ['tupOSoria', 'Tupiza'],
    ['sarABC', 'Velasco Galvarro'],
  ],
}

const retries = createRetryTracker()
let cached = null
let pending = null

export function getViewData() {
  return cached
}

export function loadViewData() {
  if (cached) return Promise.resolve(cached)
  if (pending) return pending
  if (retries.blocked('views')) return Promise.resolve(null)
  pending = Promise.all([import('./references'), import('./vistasCentro')])
    .then(([refs, vistas]) => {
      retries.clear('views')
      cached = { ...refs, ...vistas }
      return cached
    })
    .catch(() => {
      retries.markFailed('views')
      return null
    })
    .finally(() => {
      pending = null
    })
  return pending
}
