import data from './startBlocks'

// Bordillos de toda la ciudad, para saber si un punto cae sobre una acera o en
// la calzada. Lo usan los postes, que se colocan respecto del eje o del muro.
const celdas = new Map()
const celda = (v) => Math.floor(v / 48)
for (const [tipo, ring, ...huecos] of data.blocks) {
  if (tipo) continue
  const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1])
  for (let i = celda(Math.min(...xs)); i <= celda(Math.max(...xs)); i++)
    for (let j = celda(Math.min(...zs)); j <= celda(Math.max(...zs)); j++) {
      const id = i * 4096 + j
      if (!celdas.has(id)) celdas.set(id, [])
      celdas.get(id).push([ring, huecos])
    }
}
function dentro(x, z, ring) {
  let si = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i], [c, d] = ring[j]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) si = !si
  }
  return si
}
export function enAcera(x, z) {
  return (celdas.get(celda(x) * 4096 + celda(z)) || []).some(
    ([ring, huecos]) => dentro(x, z, ring) && !huecos.some((h) => dentro(x, z, h)),
  )
}
