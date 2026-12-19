const RETRY_MS = 3000
const retryLists = new Set()

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    for (const map of retryLists) map.clear()
  })
}

export function isOffline() {
  if (typeof globalThis !== 'undefined' && globalThis.oruroAssets) return false
  if (typeof location !== 'undefined' && location.protocol === 'file:') return false
  return typeof navigator !== 'undefined' && navigator.onLine === false
}

export function createRetryTracker() {
  const failedAt = new Map()
  retryLists.add(failedAt)
  return {
    blocked(key) {
      if (isOffline()) return true
      const ts = failedAt.get(key)
      return ts !== undefined && Date.now() - ts < RETRY_MS
    },
    markFailed(key) {
      failedAt.set(key, Date.now())
    },
    clear(key) {
      failedAt.delete(key)
    },
  }
}
