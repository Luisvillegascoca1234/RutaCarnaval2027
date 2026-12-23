// Árboles, postes, escaleras, muros y puestos de la zona este.
// conjunto(x, z, giro, dibujar) es el de jardinesNorte.js.
import { aparcadosBorde, conjuntosBorde } from './borde'
import { arriates, centroEsqueleto, centroOporto, centroPlacita, centroRecinto, deposito, depositos, esqueleto, explanada, jardineras, oporto, paseoEste, placita, recinto, rotonda, rotulosOporto } from './piezas'
import { aceraNorte, centroAceraNorte, centroCanchas, centroExplanada, centroJardin, centroLeon, centroMediana, centroReloj, centroTerrazas, explanadaTerminal, jardinTerminal, medianaAgua, medianaLeon, parqueCanchas, plazaReloj, plazaTerrazas, rotulosJardin } from './plazas'
import { centroEncomiendas, centroObra, esquinaEncomiendas, obraRaika, rotulosEncomiendas } from './cruceRaika'
import { medianaBrasil, rotondaTerminal } from './isletas'
import { soladosEste } from './solados'
import { centroTerminal, escaleraTerminal, ovaloTerminal, rotuloEscalera, rotulosTerminal, terminal } from './terminal'

export function conjuntosEste(conjunto, piezas) {
  conjuntosBorde(conjunto)
  soladosEste(conjunto)
  conjunto(...centroTerminal, terminal, { inscripciones: rotulosTerminal })
  conjunto(...centroTerminal, () => escaleraTerminal, { entero: true, inscripciones: rotuloEscalera })
  conjunto(...centroTerminal, ovaloTerminal)
  conjunto(...centroOporto, oporto, { inscripciones: rotulosOporto })
  conjunto(...centroEsqueleto, esqueleto)
  conjunto(...centroRecinto, recinto)
  conjunto(...centroPlacita, placita)
  conjunto(...centroJardin, jardinTerminal, { inscripciones: rotulosJardin })
  conjunto(...centroEncomiendas, esquinaEncomiendas, { inscripciones: rotulosEncomiendas })
  conjunto(...centroObra, obraRaika)
  for (const [centro, pieza] of [[centroMediana, medianaAgua], [centroLeon, medianaLeon], [centroTerrazas, plazaTerrazas], [centroReloj, plazaReloj], [centroCanchas, parqueCanchas], [centroAceraNorte, aceraNorte]])
    conjunto(...centro, pieza(piezas.banco))
  conjunto(185.43, 258.55, .2419, explanada(94.69, 11.8, [[91.4, 5, 2.4, 0], [76.4, 5, 2, 5.4], [58, 5.4, 2.4, 4.8], [34.6, 5, 3, 6], [15.6, 5.4, 3.2, 0]]))
  conjunto(287.59, 284.02, .266, explanada(100.1, 11.8, [[94, 5, 2.6, 5.2], [72, 5.4, 2.6, 6.2], [53.4, 5, 2.4, 5], [32, 5.4, 2.8, 6.4], [12, 5, 2.4, 5.6]]))
  const [x0, z0, radio] = rotondaTerminal
  conjunto(x0, z0, 0, rotonda(radio))
  // Por isleta: [centro, largo] de cada arriate, en fracción del eje y metros, y farolas.
  const camas = [[[[.55, 6.4]], [.16]], [[[.1, 10], [.29, 11], [.5, 11], [.71, 11], [.9, 9]], [.02, .4, .81]], [[[.5, 9]], []]]
  medianaBrasil.forEach(([p, q, ancho], i) => conjunto(...p, Math.atan2(q[1] - p[1], q[0] - p[0]), arriates(p, q, ancho, ...camas[i])))
  conjunto(...centroExplanada, explanadaTerminal)
  // Arbolado de la acera norte, que no tiene calzada propia en el mapa.
  conjunto(285.77, 241.41, .2387, (_, arbol) => { for (const s of [14, 34, 54, 76]) arbol(s, 1.6, 5.4 + s % 3 * .4, 'bare'); return () => {} })
  conjunto(278.96, 195.54, 1.7996, paseoEste(piezas.banco, piezas.farol))
  for (const [x, z, r, h] of depositos) conjunto(x, z, 0, deposito(r, h))
  // Césped del jardín de Brasil, partido por el acceso de coches.
  conjunto(115.67, 408.3, 1.852, () => ({ paño, verde }) => {
    for (const [a, b] of [[.4, 17], [21.4, 43.6]]) verde.lecho([[a, .5, -7.6], [b, .5, -7.6]], [[a, .5, -.5], [b, .5, -.5]], { desgaste: .24, seco: .45, hunde: 0, paso: 2.4 })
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
  // Al este van en fila junto al andén y al oeste en batería dentro del patio, sin
  // atravesar el carril que pasa entre ambos ni pisar sus aceras.
  for (const [s, d, giro, color, franja] of [
    [25.6, -4, Math.PI, 0xe9e6da, 0x2b5fa0], [25.6, 8.4, Math.PI, 0xe8b13c, 0x2f7a4a], [25.6, 20.8, Math.PI, 0xd9682f, 0xe8d9a8],
    [-41.4, -9, 1.12, 0xeeeae0, 0x2a4f93], [-41.4, 6, 1.12, 0xe7e4dc, 0xc6572f], [-41.4, 21, 1.12, 0x3f9a5a, 0xf0ead8],
  ]) aparcado(...patio(s, d), giro - G, 'coach', color, franja, n++)
  for (const [s, d, giro, tipo, color] of [
    [42.6, -6, 1.2, 'wagon', 0xe9e8e2], [42.6, 2.8, 1.2, 'micro', 0xf1efe8], [42.6, 11.4, 1.2, 'sedan', 0x4a5a6c],
    [42.6, 24.8, 1.2, 'micro', 0xe6e2d6], [42.6, 33.6, 1.2, 'taxi', 0xe8e5dc],
  ]) aparcado(...patio(s, d), giro - G, tipo, color, 0x4c6f9e, n++)
  // Explanada de Villarroel.
  const villarroel = (x, z, g) => (s, d) => [x + s * Math.cos(g) - d * Math.sin(g), z + s * Math.sin(g) + d * Math.cos(g)]
  const a = villarroel(185.43, 258.55, .2419), b = villarroel(287.59, 284.02, .266)
  for (const [p, giro, tipo, color] of [
    [a(82.6, 6.4), .3, 'wagon', 0x9c9486], [a(79.8, 8.6), .1, 'wagon', 0x3b4148], [a(26.4, 7.6), 1.35, 'micro', 0xd3d6d8], [a(21.4, 7.2), 1.35, 'wagon', 0xe9e8e2],
    [b(43, 8.4), 1.3, 'sedan', 0x24282c],
  ]) aparcado(...p, giro - .25, tipo, color, 0x4c6f9e, n++)
  // Patio de la facultad.
  const facultad = villarroel(...centroRecinto)
  for (const [s, d, giro, tipo, color] of [[134, 88, .4, 'wagon', 0xe6e5df], [130.5, 93, .4, 'sedan', 0x2f3438], [127, 49, 1.5, 'micro', 0xeceae2]])
    aparcado(...facultad(s, d), giro - .25, tipo, color, 0x4c6f9e, n++)
  aparcadosBorde(aparcado, n)
}
