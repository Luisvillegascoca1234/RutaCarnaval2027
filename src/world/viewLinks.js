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
