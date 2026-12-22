import { nearest, sample } from './path'

// Ensanche entre muros de la Av. 6 de Agosto (~24,5 m -> ~28,9 m), manteniendo
// la calzada (~20,1 m) y deslizando las esquinas sobre las calles transversales.
// Capa independiente de anchosMedidos.json.
const DET_MIN = 0.12

function enBanda(ring) {
  for (let i = 0; i < ring.length; i++) {
    const [x, z] = ring[i]
    if (x > -430 && x < -25 && z > 185 && z < 1510) return true
  }
  return false
}

function areaSigno(ring) {
  let s = 0
  for (let i = 0; i < ring.length; i++) {
    const [x, z] = ring[i]
    const [a, b] = ring[(i + 1) % ring.length]
    s += x * b - a * z
  }
  return Math.sign(s)
}

function objetivo(m, lado, dist) {
  if (lado > 0) {
    // Frente este: 11,95 m -> 14,20 m (y suavizado en la esquina sur con Bolívar).
    return m > 1430 && dist > 12.3 ? 14.35 : 14.2
  }
  // Frente oeste: 12,55 m -> 14,70 m; entre Montesinos y Caro se frena en 14,55 m
  // para respetar el patio interior de la manzana (a 15,65 m del eje).
  if (m > 904 && m < 1025) return 14.55
  return 14.7
}

export function desplazarSeisAgosto(ring, _fuente, tipo) {
  if (tipo !== 1 || ring.length < 3 || !enBanda(ring)) return ring
  const giro = areaSigno(ring)
  const n = ring.length
  const aristas = new Array(n)
  let tocado = false

  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const [x0, z0] = ring[i]
    const [x1, z1] = ring[j]
    const L = Math.hypot(x1 - x0, z1 - z0)
    const ux = L > 1e-6 ? (x1 - x0) / L : 0
    const uz = L > 1e-6 ? (z1 - z0) / L : 0
    let px = x0,
      pz = z0,
      movida = false

    if (L >= 4) {
      const mx = (x0 + x1) * 0.5
      const mz = (z0 + z1) * 0.5
      const cerca = nearest(mx, mz)
      if (cerca.meter >= 192 && cerca.meter <= 1495 && cerca.dist >= 10.5 && cerca.dist <= 13.9) {
        const s = sample(cerca.meter)
        const sx = Math.sin(s.yaw),
          sz = Math.cos(s.yaw)
        if (Math.abs(ux * sx + uz * sz) > 0.92) {
          const rx = Math.cos(s.yaw),
            rz = -Math.sin(s.yaw)
          const lado = (mx - s.x) * rx + (mz - s.z) * rz >= 0 ? 1 : -1
          // Normal hacia el interior del polígono: sólo desplaza muros exteriores
          // cuyo interior cae alejándose de la avenida (excluye patios).
          const inX = -uz * giro,
            inZ = ux * giro
          const haciaFuera = inX * (lado * rx) + inZ * (lado * rz)
          if (haciaFuera > 0.7) {
            const meta = objetivo(cerca.meter, lado, cerca.dist)
            const delta = Math.max(0, Math.min(2.4, meta - cerca.dist))
            if (delta > 0.05) {
              px = x0 + inX * delta
              pz = z0 + inZ * delta
              movida = true
              tocado = true
            }
          }
        }
      }
    }
    aristas[i] = { px, pz, ux, uz, L, movida }
  }

  if (!tocado) return ring

  return ring.map((p, i) => {
    const prev = aristas[(i - 1 + n) % n]
    const cur = aristas[i]
    if (!prev.movida && !cur.movida) return p
    const det = prev.ux * cur.uz - prev.uz * cur.ux
    if (Math.abs(det) > DET_MIN) {
      const dx = cur.px - prev.px,
        dz = cur.pz - prev.pz
      const t = (dx * cur.uz - dz * cur.ux) / det
      return [prev.px + t * prev.ux, prev.pz + t * prev.uz]
    }
    const ex = prev.px + prev.ux * prev.L,
      ez = prev.pz + prev.uz * prev.L
    return [(ex + cur.px) * 0.5, (ez + cur.pz) * 0.5]
  })
}
