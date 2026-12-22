import { trazo } from './startBlocks'
import { desplazar } from './anchosMedidos'

// Los puntos escritos a mano junto a una fachada acompañan a su muro cuando la
// medida de la calle lo desplaza (anchosMedidos.js). A más de `alcance` metros de
// cualquier muro se quedan donde están.
const muros = []
for (const [tipo, ring, fuente] of trazo) {
  if (!tipo) continue
  const nuevo = desplazar(ring, fuente, tipo)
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
