// Distancias desde el muro de fondo de la Gobernación hacia Presidente Montes.
export const frenteArco = 3.59
export const ejePilar = frenteArco - 0.216

// La acera base sólo cubre 1,50 m. Llevar el bordillo hasta el exterior
// de los zócalos, manteniendo la esquina de Bolívar achaflanada.
export function aceraRecova(ring, fuente) {
  if (fuente[0][0] !== -1154.89 || fuente[0][1] !== 1208.51) return ring
  const borde = ring.slice()
  const avance = ejePilar + 0.53 - 1.5
  for (let i = 2; i <= 4; i++) {
    const [x, z] = ring[i]
    const [a, b] = ring[Math.max(2, i - 1)]
    const [c, d] = ring[Math.min(4, i + 1)]
    const largo = Math.hypot(c - a, d - b)
    const u = (c - a) / largo, v = (d - b) / largo
    const remate = i === 4 ? 0.83 : 0
    borde[i] = [x + v * avance + u * remate, z - u * avance + v * remate]
  }
  return borde
}
