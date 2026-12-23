// Pisos de la primera mitad del recorrido: 6 de Agosto, calle Bolívar y el mercado.
import { profileAt, sample } from '../path'
import { HEXAGONAL, PANO_ROJO } from './tipos'

const ESTE = 1, OESTE = -1

export const calzadas = [
  // Bloque hexagonal de hormigón de la Villarroel, hasta los raíles.
  [HEXAGONAL, 10.6, -41.5, 159.6, -49.6, 188],
]

// Acera del recorrido de un metro a otro, por el bordillo de ese lado.
function acera(tipo, lado, desde, hasta, color = null) {
  const p = [], n = Math.max(1, Math.round((hasta - desde) / 40))
  for (let k = 0; k <= n; k++) {
    const m = desde + ((hasta - desde) * k) / n, { x, z, yaw } = sample(m), borde = profileAt(m), d = lado * (lado > 0 ? borde.left : borde.right)
    p.push(x + d * Math.cos(yaw), z - d * Math.sin(yaw))
  }
  return [tipo, color, ...p]
}

export const aceras = [
  // Paños de cemento con el recuadro rojo: toda la avenida hasta el Ejército.
  acera(PANO_ROJO, ESTE, 190, 1000),
  acera(PANO_ROJO, OESTE, 292, 1086),
]
