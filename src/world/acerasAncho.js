import { nearest, sample, project } from './path'
import { islaEstacion } from './playaEstacion'
import { esUnion } from './bordeOeste'
import { pasajesNoreste } from './noreste/trazado'
import { bordilloMedido } from './laPazTrazado'

const plazaCentro = project([-17.96957, -67.11473])
const GRID = 64

function signedArea(ring) {
  let a = 0
  for (let i = 0, n = ring.length; i < n; i++) {
    const [x1, z1] = ring[i]
    const [x2, z2] = ring[(i + 1) % n]
    a += x1 * z2 - x2 * z1
  }
  return a * 0.5
}

// Normal unitaria hacia el exterior del polígono (calzada).
function edgeNormal(ring, i, areaSign) {
  const [x1, z1] = ring[i]
  const [x2, z2] = ring[(i + 1) % ring.length]
  const dx = x2 - x1,
    dz = z2 - z1
  const L = Math.hypot(dx, dz)
  if (L < 1e-4) return null
  const ux = dx / L,
    uz = dz / L
  // En coordenadas (x, z), si area > 0 (CCW matemático), (dz, -dx) apunta afuera.
  const nx = areaSign >= 0 ? uz : -uz
  const nz = areaSign >= 0 ? -ux : ux
  return { x1, z1, x2, z2, ux, uz, nx, nz, L, mx: (x1 + x2) * 0.5, mz: (z1 + z2) * 0.5 }
}

function indexEdges(rings) {
  const grid = new Map()
  const key = (cx, cz) => cx * 2048 + cz
  for (let rIdx = 0; rIdx < rings.length; rIdx++) {
    const ring = rings[rIdx]
    const sign = signedArea(ring) >= 0 ? 1 : -1
    for (let i = 0; i < ring.length; i++) {
      const e = edgeNormal(ring, i, sign)
      if (!e || e.L < 3.5) continue
      e.rIdx = rIdx
      const minX = Math.floor((Math.min(e.x1, e.x2) - 24) / GRID)
      const maxX = Math.floor((Math.max(e.x1, e.x2) + 24) / GRID)
      const minZ = Math.floor((Math.min(e.z1, e.z2) - 24) / GRID)
      const maxZ = Math.floor((Math.max(e.z1, e.z2) + 24) / GRID)
      for (let cx = minX; cx <= maxX; cx++) {
        for (let cz = minZ; cz <= maxZ; cz++) {
          const k = key(cx, cz)
          let list = grid.get(k)
          if (!list) {
            list = []
            grid.set(k, list)
          }
          list.push(e)
        }
      }
    }
  }
  return (x, z) => grid.get(key(Math.floor(x / GRID), Math.floor(z / GRID))) || []
}

// Distancia perpendicular desde una arista de bordillo hacia el muro interior
// paralelo del mismo bloque. Si no hay muro detrás, es parque o isleta.
function distanciaMuro(e, queryBld) {
  let best = Infinity
  for (const b of queryBld(e.mx, e.mz)) {
    if (e.nx * b.nx + e.nz * b.nz < 0.94) continue
    const t = (e.mx - b.x1) * b.ux + (e.mz - b.z1) * b.uz
    if (t < -2.5 || t > b.L + 2.5) continue
    // El bordillo queda en el lado exterior (+normal) respecto del muro.
    const perp = (e.mx - b.x1) * b.nx + (e.mz - b.z1) * b.nz
    if (perp > 0.45 && perp < 5.5 && perp < best) best = perp
  }
  return best
}

// Distancia libre de calzada hasta el bordillo enfrentado al otro lado de la calle.
function anchoCalzada(e, rIdx, queryKerb) {
  let best = Infinity
  for (const o of queryKerb(e.mx + e.nx * 5, e.mz + e.nz * 5)) {
    if (o.rIdx === rIdx) continue
    if (e.nx * o.nx + e.nz * o.nz > -0.92) continue
    const t = (e.mx - o.x1) * o.ux + (e.mz - o.z1) * o.uz
    if (t < -4 || t > o.L + 4) continue
    const perp = (o.x1 - e.mx) * e.nx + (o.z1 - e.mz) * e.nz
    if (perp > 2.6 && perp < 28 && perp < best) best = perp
  }
  return best
}

// Desplaza cada arista de un polígono hacia afuera por deltas[i] mediante
// intersección de rectas paralelas, preservando vértices y orden.
function offsetPolygon(ring, deltas, areaSign) {
  const n = ring.length
  if (!deltas.some((d) => Math.abs(d) > 1e-4)) return ring
  const lines = []
  for (let i = 0; i < n; i++) {
    const e = edgeNormal(ring, i, areaSign)
    const d = deltas[i] || 0
    if (!e) {
      lines.push(null)
    } else {
      lines.push({
        px: e.x1 + e.nx * d,
        pz: e.z1 + e.nz * d,
        ux: e.ux,
        uz: e.uz,
        nx: e.nx,
        nz: e.nz,
        d,
      })
    }
  }
  const out = new Array(n)
  for (let i = 0; i < n; i++) {
    const a = lines[(i + n - 1) % n]
    const b = lines[i]
    const [ox, oz] = ring[i]
    if (!a && !b) {
      out[i] = [ox, oz]
      continue
    }
    if (!a || !b || (Math.abs(a.d) < 1e-4 && Math.abs(b.d) < 1e-4)) {
      out[i] = [ox, oz]
      continue
    }
    const cross = a.ux * b.uz - a.uz * b.ux
    if (Math.abs(cross) < 0.09) {
      const mx = (a.nx * a.d + b.nx * b.d) * 0.5
      const mz = (a.nz * a.d + b.nz * b.d) * 0.5
      out[i] = [ox + mx, oz + mz]
      continue
    }
    const dx = b.px - a.px,
      dz = b.pz - a.pz
    const t = (dx * b.uz - dz * b.ux) / cross
    const ix = a.px + t * a.ux
    const iz = a.pz + t * a.uz
    const shift = Math.hypot(ix - ox, iz - oz)
    const maxShift = Math.max(Math.abs(a.d), Math.abs(b.d)) * 3.2 + 0.5
    if (!Number.isFinite(shift) || shift > maxShift) {
      out[i] = [ox + (a.nx * a.d + b.nx * b.d) * 0.5, oz + (a.nz * a.d + b.nz * b.d) * 0.5]
    } else {
      out[i] = [ix, iz]
    }
  }
  return out
}

// Excluir manzanas singulares (plazas, isletas, parques, borde oeste escarpado).
function esExcluida(ring, source) {
  if (ring.length < 3) return true
  if (islaEstacion(source) || esUnion(source)) return true
  if (ring[0][0] === -894.24 && ring[0][1] === 1280.22) return true
  if (ring.every(([x, z]) => Math.hypot(x - plazaCentro.x, z - plazaCentro.z) < 62)) return true
  const avgX = ring.reduce((s, p) => s + p[0], 0) / ring.length
  if (avgX < -1360) return true
  return false
}

// Ensancha de forma uniforme los bordillos (type === 0) que aún conservan
// la acera angosta de 1,50 m en el mapa, tomando como referencia los anchos
// reales observados en el centro de Oruro (1,95–2,40 m según vía).
export function ensancharAceras(bloques, getOriginal) {
  const kerbRings = []
  const bldRings = []
  for (const [type, ring] of bloques) {
    if (type === 0) kerbRings.push(ring)
    else bldRings.push(ring)
  }
  const queryBld = indexEdges(bldRings)
  const queryKerb = indexEdges(kerbRings)

  let kIdx = 0
  return bloques.map(([type, ...rings]) => {
    if (type !== 0) return [type, ...rings]
    const ring = rings[0]
    const myIdx = kIdx++
    const source = getOriginal(ring)
    if (esExcluida(ring, source)) return [type, ...rings]

    // Preservar el bloque sur de la plaza (frentePlaza ya define bahías exactas)
    const esSurPlaza = source[0][0] === -1064.07 && source[0][1] === 1243.59
    const sign = signedArea(ring) >= 0 ? 1 : -1
    const deltas = new Array(ring.length).fill(0)

    for (let i = 0; i < ring.length; i++) {
      const e = edgeNormal(ring, i, sign)
      if (!e || e.L < 4.5) continue

      // No alterar los cuatro bordes del frente sur de la plaza (frentePlaza)
      if (esSurPlaza && i < 4) continue
      // Preservar el chaflán del Banco Mercantil en Mier y Presidente Montes
      // acompañando el ensanche de las dos calles adyacentes.
      if (
        e.L < 12 &&
        (Math.hypot(e.x1 + 1042, e.z1 - 1137) < 4 ||
          Math.hypot(e.x2 + 1042, e.z2 - 1137) < 4)
      ) {
        deltas[i] = 0.6
        continue
      }

      const sw = distanciaMuro(e, queryBld)
      if (sw > 1.72) continue // Ya tiene acera ensanchada o es parque sin muro
      if (pasajesNoreste.has(source[i]?.join())) continue
      if (bordilloMedido(source[i], source[(i + 1) % source.length])) continue

      // Comprobar si la arista corre paralela al eje de la Entrada
      const n = nearest(e.mx, e.mz)
      const p = sample(n.meter)
      const parallelRoute = Math.abs(e.ux * Math.sin(p.yaw) + e.uz * Math.cos(p.yaw)) > 0.85
      const side = (e.mx - p.x) * Math.cos(p.yaw) - (e.mz - p.z) * Math.sin(p.yaw) >= 0 ? 1 : -1

      let delta = 0
      if (n.dist < 14 && parallelRoute) {
        const m = n.meter
        if (m < 170) {
          delta = side > 0 ? 0.5 : 0
        } else if (m >= 176 && m < 1455) {
          delta = 0.7
        } else if (m >= 1455 && m < 1690) {
          // Sector puestos de flores y mercado Campero
          delta = 0
        } else if (m >= 1690 && m < 1818) {
          // Bolívar: Pagador a Potosí
          delta = 0.45
        } else if (m >= 1818 && m < 2106) {
          // Bolívar: Potosí, 6 de Octubre, Soria Galvarro hasta La Plata
          delta = 0.6
        } else if (m >= 2106 && m < 2295 && side < 0) {
          // La Plata (este) y Adolfo Mier (norte) rodeando plaza 10 de Febrero
          delta = 0.7
        } else if (m >= 2295 && m < 2392) {
          // Recova de la Gobernación (ya cuenta con galería cubierta)
          delta = 0
        } else if (m >= 2392 && m < 2489) {
          // Bolívar: Presidente Montes a Washington
          delta = 0.45
        } else if (m >= 2489 && m < 2779) {
          // Bolívar (Washington a Petot) y Petot
          delta = 0.55
        } else {
          delta = 0
        }
      } else {
        // Resto de calles del centro y barrios: ensanchar según calzada real
        const road = anchoCalzada(e, myIdx, queryKerb)
        if (road >= 8.2) delta = 0.8
        else if (road >= 7.2) delta = 0.7
        else if (road >= 6.4) delta = 0.55
        else if (road >= 5.7) delta = 0.4
      }
      deltas[i] = delta
    }

    const updated = offsetPolygon(ring, deltas, sign)
    return [type, updated, ...rings.slice(1)]
  })
}
