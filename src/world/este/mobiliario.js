// Árboles, postes, escaleras, muros y puestos de la zona este.
// conjunto(x, z, giro, dibujar) es el de jardinesNorte.js.
import { centroEsqueleto, centroOporto, deposito, depositos, esqueleto, jardineras, oporto, paseoEste, rotulosOporto } from './piezas'
import { centroTerminal, ovaloTerminal, rotulosTerminal, terminal } from './terminal'

export function conjuntosEste(conjunto, piezas) {
  conjunto(...centroTerminal, terminal, { inscripciones: rotulosTerminal })
  conjunto(...centroTerminal, ovaloTerminal)
  conjunto(...centroOporto, oporto, { inscripciones: rotulosOporto })
  conjunto(...centroEsqueleto, esqueleto)
  conjunto(189.6, 242.75, .2425, jardineras(73, 14.6))
  conjunto(282, 265.15, .2597, jardineras(100, 14.3))
  conjunto(278.96, 195.54, 1.7996, paseoEste(piezas.banco, piezas.farol))
  for (const [x, z, r, h] of depositos) conjunto(x, z, 0, deposito(r, h))
  // Césped del jardín de Brasil, partido por el acceso de coches.
  conjunto(115.67, 408.3, 1.852, () => ({ paño }) => {
    for (const [a, b] of [[.4, 17], [21.4, 43.6]]) paño([a, .5, -.5], [b, .5, -.5], [b, .5, -7.6], [a, .5, -7.6], 0x77894f)
    paño([17, .17, -.4], [21.4, .17, -.4], [21.4, .17, -13], [17, .17, -13], 0xa39c91)
    paño([.4, .17, -7.6], [43.6, .17, -7.6], [43.6, .17, -14], [.4, .17, -14], 0xa39c91)
  })
}

// Coches parados: aparcado(x, z, giro, tipo, color, franja, extension). La
// extensión es un identificador de grupo y no puede repetirse entre zonas.
const [X, Z, G] = centroTerminal
const patio = (s, d) => [X + s * Math.cos(G) - d * Math.sin(G), Z + s * Math.sin(G) + d * Math.cos(G)]
export function aparcadosEste(aparcado) {
  // Autobuses en los andenes de la terminal, con el modelo de flota del juego.
  let n = 40000
  for (const [s, d, giro, color, franja] of [
    [31, -4, -1.12, 0xe9e6da, 0x2b5fa0], [31, 8.4, -1.12, 0xe8b13c, 0x2f7a4a], [31, 20.8, -1.12, 0xd9682f, 0xe8d9a8],
    [-31, -9, 1.12, 0xeeeae0, 0x2a4f93], [-31, 6, 1.12, 0xe7e4dc, 0xc6572f], [-31, 21, 1.12, 0x3f9a5a, 0xf0ead8],
  ]) aparcado(...patio(s, d), giro - G, 'coach', color, franja, n++)
  for (const [s, d, giro, tipo, color] of [
    [42.6, -6, 1.2, 'wagon', 0xe9e8e2], [42.6, 2.8, 1.2, 'micro', 0xf1efe8], [42.6, 11.4, 1.2, 'sedan', 0x4a5a6c],
    [42.6, 24.8, 1.2, 'micro', 0xe6e2d6], [42.6, 33.6, 1.2, 'taxi', 0xe8e5dc],
  ]) aparcado(...patio(s, d), giro - G, tipo, color, 0x4c6f9e, n++)
}
