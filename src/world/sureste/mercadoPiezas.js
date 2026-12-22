import { tinte } from '../mierPetotPiezas'
import { casaSe } from './piezas'

// Cubierta del Mercado Bolívar: cuatro naves en aspa que van del centro a las
// esquinas y una pirámide translúcida en el cruce, tomadas del satélite. La
// dibuja la portada de Adolfo Mier; p.centro es [abscisa, fondo] del cruce. La
// de Tarapacá lleva en p.tanque la abscisa y el fondo del tanque elevado.
export function mercadoSe(g, detalle) {
  casaSe(g, detalle)
  if (detalle) return
  const { quad, box } = g, { centro, tanque, s } = g.p, abscisa = (v) => (v - s[0]) * g.W / (s[1] - s[0])
  if (tanque) {
    const x = abscisa(tanque[0]), d = -tanque[1]
    for (const i of [-1, 1]) for (const k of [-1, 1]) box(x + i * 1.4, 6, d + k * 1.4, .4, 12, .4, 0xc98a55)
    box(x, 13.9, d, 3.4, 4.2, 3.4, 0xd19660)
  }
  if (!centro) return
  const [cs, cd] = centro, x0 = abscisa(cs)
  const teja = 0xa88f55, muro = 0xe3c79c
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    // u avanza por la nave, v la cruza.
    const p = (u, v, y) => [x0 + (sx * u + sz * v) * Math.SQRT1_2, y, -cd + (sz * u - sx * v) * Math.SQRT1_2]
    for (const k of [-1, 1]) {
      quad(p(11, k * 13, 5.9), p(46, k * 13, 5.9), p(46, k * 6, 8), p(11, k * 6, 8), teja)
      quad(p(11, k * 6, 8), p(42, k * 6, 8), p(42, k * 6, 9.2), p(11, k * 6, 9.2), 0x6f6a5c)
      quad(p(11, k * 6.6, 9.1), p(42.6, k * 6.6, 9.1), p(42.6, 0, 10.8), p(11, 0, 10.8), tinte(teja, k > 0 ? 1.06 : .95))
      quad(p(46, k * 13, 5.7), p(46, k * 13, 5.9), p(46, 0, 9.6), p(46, 0, 5.7), muro)
      quad(p(46, k * 6, 8), p(46, 0, 9.6), p(42, 0, 9.6), p(42, k * 6, 8), teja)
      quad(p(42, k * 6, 8), p(42, k * 6, 9.2), p(42, 0, 10.8), p(42, 0, 8), 0x8f8a78)
      quad(p(10, k * 13, .1), p(46, k * 13, .1), p(46, k * 13, 5.9), p(10, k * 13, 5.9), muro)
      for (const u of [16, 24, 32]) quad(p(u, k * 7.6, 7.55), p(u + 3.6, k * 7.6, 7.55), p(u + 3.6, k * 11.4, 6.42), p(u, k * 11.4, 6.42), 0xc9c7b6)
    }
  }
  const q = [[0, -13], [13, 0], [0, 13], [-13, 0]].map(([a, d]) => [x0 + a, 9.4, -cd + d]), cima = [x0, 13.4, -cd]
  q.forEach((a, i) => quad(a, q[(i + 1) % 4], cima, cima, [0xb5b3a8, 0xc4c2b6, 0xa8a69b, 0x9c9a90][i]))
}

export const mercadoPiezas = { mercadoSe }
