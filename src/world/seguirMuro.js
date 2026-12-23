import data, { trazo } from './startBlocks'
import { desplazar } from './anchosMedidos'
import { desplazarZonas, sinContinuar } from './anchosZonas'

// Los puntos escritos a mano junto a una fachada acompañan a su muro cuando la
// medida de la calle lo desplaza (anchosMedidos.js). A más de `alcance` metros de
// cualquier muro se quedan donde están.
const muros = []
for (const [tipo, ring, fuente] of trazo) {
  if (!tipo) continue
  const nuevo = desplazarZonas(desplazar(ring, fuente, tipo), fuente, tipo)
  ring.forEach((p, i) => {
    const j = (i + 1) % ring.length
    muros.push([p, ring[j], [nuevo[i][0] - p[0], nuevo[i][1] - p[1]], [nuevo[j][0] - ring[j][0], nuevo[j][1] - ring[j][1]]])
  })
}
export function seguirMuro([x, z], alcance = 3) {
  let cerca = alcance, m = null
  for (const [[a, b], [c, d], u, v] of muros) {
    const L2 = (c - a) ** 2 + (d - b) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / L2))
    const h = Math.hypot(a + (c - a) * t - x, b + (d - b) * t - z)
    if (h < cerca) { cerca = h; m = [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t] }
  }
  return m ? [x + m[0], z + m[1]] : [x, z]
}

// Los conjuntos dibujados a mano (verjas, setos, losas, postes) se midieron sobre
// el trazado previo. Cada punto acompaña a lo que tiene al lado: en la acera, al
// muro y al bordillo según lo cerca que esté de cada uno; tras el muro y en la
// calzada el arrastre se pierde con la distancia.
const PATIO = 14, CALZADA = 3, C = 8
function seguidor(anillos) {
  const aristas = [[], []], casillas = new Map()
  for (const [tipo, ring, nuevo] of anillos) {
    const giro = Math.sign(ring.reduce((s, [x, z], i) => { const [a, b] = ring[(i + 1) % ring.length]; return s + x * b - a * z }, 0))
    ring.forEach(([x, z], i) => {
      const j = (i + 1) % ring.length, [a, b] = ring[j], L = Math.hypot(a - x, b - z)
      if (L < 0.05) return
      const u = [nuevo[i][0] - x, nuevo[i][1] - z], v = [nuevo[j][0] - a, nuevo[j][1] - b]
      aristas[tipo].push({ x, z, L, ux: (a - x) / L, uz: (b - z) / L, giro, u, v, quieta: !(u[0] || u[1] || v[0] || v[1]) })
    })
  }
  // Reparto grueso, para no recorrer todas las aristas de la ciudad en cada casilla.
  const R = PATIO + C * 0.71, G = 40, gruesas = aristas.map((as) => {
    const m = new Map()
    for (const e of as) {
      const a = e.x + e.ux * e.L, b = e.z + e.uz * e.L
      for (let i = Math.floor((Math.min(e.x, a) - R) / G); i <= Math.floor((Math.max(e.x, a) + R) / G); i++)
        for (let j = Math.floor((Math.min(e.z, b) - R) / G); j <= Math.floor((Math.max(e.z, b) + R) / G); j++) {
          const id = i * 8192 + j
          if (m.has(id)) m.get(id).push(e)
          else m.set(id, [e])
        }
    }
    return m
  })
  const cercanas = (x, z) => {
    const i = Math.floor(x / C), j = Math.floor(z / C), id = i * 8192 + j
    if (casillas.has(id)) return casillas.get(id)
    const X = (i + 0.5) * C, Z = (j + 0.5) * C, g = Math.floor(X / G) * 8192 + Math.floor(Z / G)
    const l = gruesas.map((m) => (m.get(g) || []).filter((e) => {
      const s = Math.max(0, Math.min(e.L, (X - e.x) * e.ux + (Z - e.z) * e.uz))
      return Math.hypot(e.x + e.ux * s - X, e.z + e.uz * s - Z) < R
    }))
    const util = l.some((as) => as.some((e) => !e.quieta)) ? l : null
    casillas.set(id, util)
    return util
  }
  const junto = (as, x, z) => {
    let m = null, d = Infinity
    for (const e of as) {
      const s = Math.max(0, Math.min(e.L, (x - e.x) * e.ux + (z - e.z) * e.uz)), h = Math.hypot(e.x + e.ux * s - x, e.z + e.uz * s - z)
      if (h < d - 1e-6) { d = h; m = [e, s] }
    }
    if (!m) return null
    const [e, s] = m, t = s / e.L
    return { d, dentro: ((x - e.x) * -e.uz + (z - e.z) * e.ux) * e.giro > 0, m: [e.u[0] + (e.v[0] - e.u[0]) * t, e.u[1] + (e.v[1] - e.u[1]) * t] }
  }
  return function (x, z) {
    const l = cercanas(x, z)
    if (!l) return [x, z]
    const b = junto(l[0], x, z), m = junto(l[1], x, z)
    const lleva = (o, k) => [x + o.m[0] * k, z + o.m[1] * k]
    if (m?.dentro) return lleva(m, Math.max(0, 1 - m.d / PATIO))
    if (b && !b.dentro) return lleva(b, Math.max(0, 1 - b.d / CALZADA))
    if (!m) return b ? lleva(b, Math.max(0, 1 - b.d / PATIO)) : [x, z]
    if (!b) return lleva(m, Math.max(0, 1 - m.d / PATIO))
    const k = b.d + m.d > 1e-6 ? m.d / (b.d + m.d) : 0
    return [x + m.m[0] * (1 - k) + b.m[0] * k, z + m.m[1] * (1 - k) + b.m[1] * k]
  }
}
export const seguirTrazado = seguidor(trazo.map(([tipo, ring, fuente]) => [tipo, ring, desplazarZonas(desplazar(ring, fuente, tipo), fuente, tipo)]))
// Las vistas se anclaron con las calles ya medidas: sólo les falta lo que las cuadras
// se corrieron después para casar de una esquina a la otra (continuidad.js).
export const seguirContinuo = seguidor(trazo.map(([tipo, ring, fuente]) => {
  const medido = sinContinuar(desplazar(ring, fuente, tipo), fuente, tipo)
  return [tipo, medido, desplazarZonas(desplazar(ring, fuente, tipo), fuente, tipo)]
}))

// Postes y árboles sueltos que se colocaron a ojo, a tantos metros de una fachada:
// los que caen en la cuneta o en la calzada vuelven a la acera, a `margen` del canto.
const cantos = new Map()
for (const [tipo, ...rings] of data.blocks) {
  if (tipo) continue
  for (const ring of rings) {
    const giro = Math.sign(ring.reduce((s, [x, z], i) => { const [a, b] = ring[(i + 1) % ring.length]; return s + x * b - a * z }, 0))
    ring.forEach(([x, z], i) => {
      const [a, b] = ring[(i + 1) % ring.length], L = Math.hypot(a - x, b - z)
      if (L < 0.05) return
      const e = { x, z, L, ux: (a - x) / L, uz: (b - z) / L, giro }
      for (let c = Math.floor((Math.min(x, a) - 4) / C); c <= Math.floor((Math.max(x, a) + 4) / C); c++)
        for (let f = Math.floor((Math.min(z, b) - 4) / C); f <= Math.floor((Math.max(z, b) + 4) / C); f++) {
          const id = c * 8192 + f
          if (!cantos.has(id)) cantos.set(id, [])
          cantos.get(id).push(e)
        }
    })
  }
}
export function subirALaAcera([x, z], margen = 0.35) {
  let d = 4, sitio = null
  for (const e of cantos.get(Math.floor(x / C) * 8192 + Math.floor(z / C)) || []) {
    const s = Math.max(0, Math.min(e.L, (x - e.x) * e.ux + (z - e.z) * e.uz)), a = e.x + e.ux * s, b = e.z + e.uz * s, h = Math.hypot(a - x, b - z)
    if (h >= d) continue
    d = h
    const nx = -e.uz * e.giro, nz = e.ux * e.giro
    sitio = (x - a) * nx + (z - b) * nz >= margen ? null : [a + nx * margen, b + nz * margen]
  }
  return sitio || [x, z]
}
