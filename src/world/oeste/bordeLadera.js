import { ventana } from '../carpinteria'
import { random } from '../path'
import { tinte } from '../piezasBolivarEste'
import { mata, remiendo } from '../fachadasMurguiaColegios'
import { ladrillo } from './bordeBallivian'
import { caja, elige, pano, porton, puerta, taludOe, terreno } from './casas'
import { chapa, cuerpo } from './mirador'

// Casas sobre el corte de roca al final de la Panamericana y acera norte de
// Adolfo Mier junto al templo del Socavón. No se pisan. a crece de izquierda a
// derecha mirando la fachada.
const hormigon = 0xa9a296, zocalo = 0xb7a08a, matas = [0x66763f, 0x7a7a45, 0x8a8450, 0x55703a]
const roca = (g, detalle, alto, semilla) => taludOe({ ...g, p: { ...g.p, oe: { s: semilla, n: alto } } }, detalle)

// Casa enlucida de una planta, casita de ladrillo y monte bajo sobre la roca.
function taludPanaCn(g, detalle) {
  const { W } = g, s = W / 28.6, T = terreno(g), r = random(811), A = (a) => a * s, Z = T(A(21)) + 5.3, X = T(A(12)) + 5.4, tierra = 0xa68b70
  roca(g, detalle, 5.4, 809)
  if (!detalle) {
    cuerpo(g, A(14.6), W + .4, Z + 3.3, Z + 2.8, -1.9, -8.5, tierra, 0xa98c6d); chapa(g, A(14.4), W + .7, [-1.6, Z + 3.26], [-8.8, Z + 2.76], [0xa5a29a, 0x98948b, 0xaeaaa0], r)
    cuerpo(g, A(10), A(14.6), X + 4.9, X + 4.7, -2.8, -7.5, 0xa9765c, 0x9a8a78); ladrillo(g, A(10), A(14.6), X - 1, X + 4.9, -2.78, 0xc6d0bf)
    pano(g, A(10), A(14.6), X + 2.4, X + 2.65, hormigon, -2.76); const l = g.plano(A(10), -7.5, A(10), -2.8); ladrillo(l, 0, 4.7, X - 1, X + 4.8, .02, 0xc6d0bf)
    for (let k = 0; k < 8; k++) { const a = A(.6 + 9.2 * r()), d = -1.6 - 1.6 * r(); mata(g, false, a, T(a) + 5 + .4 * r(), d, .55 + .5 * r(), .9 + 1 * r(), elige(r, matas)) }
    for (let k = 0; k < 6; k++) mata(g, false, A(15 + 13 * r()), Z - .5, -1.7, .4 + .3 * r(), .7 + .5 * r(), elige(r, matas))
  } else { for (let k = 0; k < 10; k++) { const a = A(15 + 13 * r()); g.panel(a, Z + .5 + 2.3 * r(), -1.885, .3 + .5 * r(), .2 + .3 * r(), elige(r, [0x9c8268, 0xb0957a])) } }
  for (const a of [16.4, 20.6, 26.2]) ventana(g, detalle, A(a), Z + 1.9, 1.35, 1, 0x6b4b38, 'visillo', -1.87, 2)
  puerta({ ...g, box: (a, y, d, ...o) => g.box(a, y, d - 1.9, ...o), panel: (a, y, d, ...o) => g.panel(a, y, d - 1.9, ...o) }, detalle, A(18.4), Z + .15, .95, 2.15, 0xb0763f)
  for (const y of [1.4, 3.9]) ventana(g, detalle, A(12.6), X + y, 1.1, .95, 0x54443a, 'cristal', -2.75, 2)
}

// Edificio ochavado de ladrillo con cortinas azules sobre basamento de piedra.
function ochavaPanaCn(g, detalle) {
  const { W } = g, T = terreno(g), B = T(6) + 4.3, H = B + 6.1, P = [[.5, -3], [8.7, -4.3], [10.9, -6.4], [11.4, -12], [1.4, -12]]
  roca(g, detalle, 3.6, 821)
  P.slice(0, 4).forEach(([a, d], k) => {
    const [X, E] = P[k + 1], l = g.plano(a, d, X, E), L = Math.hypot(X - a, E - d)
    if (!detalle) {
      ladrillo(l, 0, L, B, H, .0, k ? 0xc6cfbd : 0xc2ccba); l.mosaico(L / 2, B - 1.6, .02, L, 3.2, zocalo, 'piedra', 2.2, 1.7)
      for (const y of [-.05, 2.75, 5.5]) pano(l, 0, L, B + y, B + y + .24, hormigon, .03)
      for (const x of k ? [0, L - .3] : [0, 2.7, 5.5, L - .3]) pano(l, x, x + .3, B, H, hormigon, .035)
    }
    if (k < 3) for (const x of k ? [L / 2] : [1.5, 4.25, 6.9]) { ventana(l, detalle, x, B + 1.5, k ? 1.3 : 1.55, 1.35, 0x4a5a68, 'cristal', .04, 2); if (!detalle && k < 2) l.panel(x, B + 1.5, .06, k ? 1 : 1.3, 1.1, 0x4a83bd, 'cortina'); ventana(l, detalle, x, B + 4.3, 1.45, 1.2, 0x5a4336, 'cortina', .04, 2) }
  })
  if (!detalle) { g.quad([P[0][0], H, P[0][1]], [P[1][0], H, P[1][1]], [P[2][0], H, P[2][1]], [P[4][0], H, P[4][1]], 0x9a8c7c); g.quad([P[4][0], H, P[4][1]], [P[2][0], H, P[2][1]], [P[3][0], H, P[3][1]], [P[3][0], H, P[3][1]], 0x9a8c7c); const l = g.plano(1.4, -12, .5, -3); ladrillo(l, 0, 9, B - 2, H, 0, 0xc6cfbd); mata(g, false, 9.8, B - 1, -3, .9, 1.3, matas[0]) }
}

// Escalera de hormigón entre barandas azules y casa enlucida de dos aguas.
function gradaPanaCn(g, detalle) {
  const { W } = g, T = terreno(g), r = random(831), B = T(4) + 4.6, n = 14, a0 = W - 2.1, a1 = W - .5, t = T(W - 1)
  roca({ ...g, W: W - 2.3 }, detalle, 4.2, 829)
  if (!detalle) {
    for (let k = 0; k < n; k++) caja(g, a0, a1, t - .5, t + 4.4 * (k + 1) / n, -.1 - .3 * k - (k === n - 1 ? 2 : .3), -.1 - .3 * k, tinte(hormigon, 1 - .06 * (k % 2)))
    for (const a of [a0 - .12, a1 + .12]) g.quad([a, t - .4, 0], [a, t + .5, 0], [a, t + 5, -4.4], [a, t - .4, -4.4], 0xb3aca0)
    cuerpo(g, .6, 5, B + 4.9, B + 5.8, -4.2, -10, 0x9f9484, 0xa79a88); cuerpo(g, 5, W - 2.4, B + 2.6, B + 3.3, -4, -9, 0xa79b8a, 0xa79a88); cuerpo(g, W - 2.4, W + .4, B + 1.4, B + 1.4, -4.6, -5, 0xa79b8a)
  }
  for (const a of [a0 - .1, a1 + .1]) for (const h of [.55, .95]) if (detalle === (h < .7)) g.line(a, t + h + .3, a, t + h + 4.7, -.1, .05, 0x4b86b4)
  ventana(g, detalle, 2.8, B + 3.6, 1.5, 1, 0x55483d, 'cristal', -4.17, 2); ventana(g, detalle, 6, B + 1.6, .6, .6, 0x55483d, 'cristal', -3.97, 1)
}

// Adolfo Mier junto al templo: de derecha a izquierda, verja, pilar con sus
// gradas, tapial con puerta, casa ocre de dos plantas y, detrás, el pabellón.
// Cuerpo de cubierta a un agua que sube hacia el fondo, de y0 a y1.
function aUnAgua(g, a0, a1, y0, y1, d0, d1, c, l) {
  cuerpo(g, a0, a1, y0, y0, d0, d1, c, l)
  for (const a of [a0, a1]) g.quad([a, y0, d0], [a, y0, d1], [a, y1, d1], [a, y1, d1], l)
  g.quad([a1, y0, d1], [a0, y0, d1], [a0, y1, d1], [a1, y1, d1], l)
}
function verjaMierCn(g, detalle) {
  const { W, quad } = g, s = W / 31, T = terreno(g), A = (a) => a * s, r = random(839), ocre = 0xd8a653, adobe = 0x9c7b5e, B = T(A(4)), C = T(A(15)), E = T(A(27))
  if (!detalle) {
    // Casa ocre con testero de ladrillo y cubierta a un agua.
    aUnAgua(g, 0, A(9), B + 5.85, B + 7.4, 0, -11, ocre, 0xa87860); const l = g.plano(A(9), 0, A(9), -11); for (let k = 0; k < 5; k++) ladrillo(l, k * 2.2, k * 2.2 + 2.2, B + 1, B + 5.8 + k * .3, .02, 0xc4ccba)
    pano(l, 0, .5, B - .4, B + 5.8, ocre, .04); quad([-.3, B + 5.9, .5], [A(9) + .3, B + 5.9, .5], [A(9) + .3, B + 7.5, -11.2], [-.3, B + 7.5, -11.2], 0xa3694d); caja(g, 0, A(9), B - .6, B + .35, 0, 1.1, 0xa2988a)
    // Tapial de adobe con el cobertizo detrás.
    for (let k = 0; k < 10; k++) { const a = 9 + 9.3 * k / 10, y = C + 3.1 + .15 * r(); cuerpo(g, A(a), A(a + .93), y, y, 0, -.45, tinte(adobe, .95 + .1 * r())) }
    quad([A(9), C + 3.35, .25], [A(18.3), C + 3.35, .25], [A(18.3), C + 4.3, -5], [A(9), C + 4.3, -5], 0x8c8a88); quad([A(9), C + 4.3, -5], [A(18.3), C + 4.3, -5], [A(18.3), C + 1, -5], [A(9), C + 1, -5], adobe)
    pano(g, A(18.3), A(21.2), C - .5, C + 3.4, 0xb2a48f, -.28); caja(g, A(18.2), A(18.6), C - .5, C + 3.5, -.4, .05, 0xc6b492)
    for (let k = 0; k < 4; k++) caja(g, A(19.4 + k * .75), A(22.4), C - .6, C + .68 - k * .17, 0, 1 + k * .32, tinte(0xb3aa9c, 1 - .05 * (k % 2)))
    // Pilares revocados y aula baja de piedra detrás de la verja.
    caja(g, A(21.2), A(22.9), E - .5, E + 3.5, -2.2, .05, 0xb69d83); caja(g, A(21.9), A(23.3), E - .5, E + 4.3, -1.2, -.5, 0xcbb69a); caja(g, A(23.3), A(24.1), E - .5, E + 2.6, -.7, .05, 0xc3ae94)
    aUnAgua(g, A(22.9), A(28.3), E + 3.7, E + 4.4, -6.5, -11, 0xb09a7f, 0x88847c); quad([A(22.7), E + 3.7, -6], [A(28.5), E + 3.7, -6], [A(28.5), E + 4.5, -11.2], [A(22.7), E + 4.5, -11.2], 0x7c7a78)
    // Zócalo de piedra y pilares de la verja, como los del atrio.
    caja(g, A(26.4), W, E - .5, E + 1, -.45, 0, 0xa89b89); g.mosaico(A(28.7), E + .3, .02, A(4.6), 1.5, 0xb6ab9b, 'piedra', 2, 1.4)
    for (const a of [26.6, 28.8, 30.8]) { caja(g, A(a) - .28, A(a) + .28, E - .3, E + 2.9, -.55, .06, 0xd8cdb8); caja(g, A(a) - .34, A(a) + .34, E + 2.85, E + 3, -.6, .12, 0xc7baa3) }
    // Pabellón anaranjado del colegio, girado respecto a la calle.
    const Q = [[.1, -19.8], [14.1, -29.6], [6.5, -43.6], [-8.3, -34.1]], Y = B + 9.6, naranja = 0xdd9a3c
    Q.forEach(([a, d], k) => { const [x, z] = Q[(k + 1) % 4], q = g.plano(a, d, x, z), L = Math.hypot(x - a, z - d); q.panel(L / 2, B + 3.5, 0, L, 12.2, naranja); if (k === 0 || k === 2) q.quad([0, Y, 0], [L, Y, 0], [L / 2, Y + 2.9, 0], [L / 2, Y + 2.9, 0], naranja) })
    const m = (p, q) => [(p[0] + q[0]) / 2, Y + 3, (p[1] + q[1]) / 2], M = m(Q[0], Q[1]), N = m(Q[3], Q[2]), t = ([a, d]) => [a, Y, d]
    quad(t(Q[1]), t(Q[2]), N, M, 0xa9563c); quad(t(Q[3]), t(Q[0]), M, N, 0xb35f43)
    // Campanario blanco junto a la nave, con mirador y dos ventanas de medio punto.
    const x0 = 12.7, x1 = 16.1, e0 = -23, e1 = -26.4, V = 0xebe6da, faja = 0x9d9b89, t0 = B - 1
    g.box((x0 + x1) / 2, (t0 + B + 15.6) / 2, (e0 + e1) / 2, x1 - x0, B + 15.6 - t0, x1 - x0, V); g.box((x0 + x1) / 2, B + 16.2, (e0 + e1) / 2, x1 - x0 - .7, 1.2, x1 - x0 - .7, 0x3c4a52)
    for (const a of [x0 + .15, x1 - .15]) for (const d of [e0 - .15, e1 + .15]) g.box(a, (t0 + B + 16.8) / 2, d, .42, B + 16.8 - t0, .42, faja)
    for (const y of [7.6, 9.95, 12.5, 14.4]) g.box((x0 + x1) / 2, B + y, (e0 + e1) / 2, x1 - x0 + .1, .32, x1 - x0 + .1, faja)
    g.box((x0 + x1) / 2, B + 16.95, (e0 + e1) / 2, x1 - x0 + .1, .35, x1 - x0 + .1, V); g.box((x0 + x1) / 2, B + 17.2, (e0 + e1) / 2, x1 - x0 + .9, .16, x1 - x0 + .9, 0xc9bfa9)
    for (const l of [g.plano(x0, e0, x1, e0), g.plano(x0, e1, x0, e0)]) for (const y of [10.5, 13]) { l.panel(1.7, B + y + .4, .06, 1.15, .85, 0x3f5560); l.arch(1.7, B + y + .8, .06, .575, .6, .12, 0x8d6a58, 0x5d3f35, 10, .02); l.box(1.7, B + y - .06, .06, 1.35, .1, .12, 0xb8a994) }
    // A la derecha del campanario ya empieza la nave: ahí no cabe ninguno.
    for (const [a, d, h] of [[11, -16, 7], [4.5, -15.5, 8], [-3, -15, 6.5]]) { g.round(A(a), B - .3, B + h * .5, d, .16, 0x6b5743); mata(g, false, A(a), B + h * .32, d, h * .2, h * .42, 0x4d6236); mata(g, false, A(a) + .4, B + h * .6, d - .3, h * .15, h * .4, 0x56693a) }
  } else {
    for (let k = 0; k < 26; k++) { const a = 9.4 + 8.6 * r(); remiendo(g, A(a), C + .3 + 2.5 * r(), .3 + .6 * r(), .15 + .3 * r(), elige(r, [0x8d6f55, 0xaa8a6c, 0xb39678]), .015, k * 5) }
    for (let k = 0; k < 10; k++) for (const [a, b] of [[24.2, 26.3], [26.9, 28.5], [29.1, 30.5]]) { const x = a + (b - a) * (k + .5) / 10; g.box(A(x), E + (a < 25 ? 1.35 : 1.85), -.2, .035, a < 25 ? 2.5 : 1.7, .035, 0x3b332d) }
    for (const y of [1.2, 2.5]) g.box(A(27.4), E + y, -.2, A(6.4), .05, .05, 0x3b332d)
  }
  porton(g, detalle, A(2.3), B + .4, 2.6, 2.7, 0x3f6152); porton(g, detalle, A(6.1), B + .4, 2.6, 2.7, 0x3f6152)
  for (const a of [1.7, 4.4, 7.1]) ventana(g, detalle, A(a), B + 4.6, 1.15, 1.45, 0x3f5b46, 'visillo', .03, 2)
  puerta({ ...g, box: (a, y, d, ...o) => g.box(a, y, d - .3, ...o), panel: (a, y, d, ...o) => g.panel(a, y, d - .3, ...o) }, detalle, A(20), C + .55, 1.5, 2.6, 0xd8c98e)
  for (const a of [24.6, 27.1]) ventana(g, detalle, A(a), E + 2.2, 1.3, 1.1, 0x6a4a36, 'visillo', -6.47, 2)
  const q = g.plano(.1, -19.8, 14.1, -29.6); for (const a of [3, 6.6, 10.2, 13.8]) ventana(q, detalle, a, B + 7.6, 1.5, 1.2, 0x4e6f8e, 'cristal', .04, 2)
}

export const bordeLadera = { taludPanaCn, ochavaPanaCn, gradaPanaCn, verjaMierCn }
