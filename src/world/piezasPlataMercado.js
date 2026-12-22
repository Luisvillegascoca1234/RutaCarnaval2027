import { banderaBolivia } from './piezasBolivarEste'
import { medido, tinte } from './piezasAyacuchoMercado'

// Piezas comunes de La Plata entre Caro y Adolfo Mier. Las abscisas s son las
// de los alzados rectificados de agosto de 2015 (metros desde la izquierda de
// la acera, mirando desde la calle); las cotas se midieron sobre el pie del
// muro.
export { medido, tinte }
export { cal, sombra, nogal, acero, hierro } from './piezasAyacuchoMercado'
export const granate = 0x7a2f2f, miel = 0xb0722f, marino = 0x23417a

// Suelo de los antejardines y atrios: tapa la calzada hasta el muro retirado.
export const losa = (e, a, b, fondo, c = 0xb9b2a4, y = .2) => e.caja(a, b, 0, y, -fondo, 0, c)

export const bandera = (e, s, y) => banderaBolivia(e.g, e.detalle, e.X(s), y)

// Verja de barrotes entre pilares: [a, b] de paño, altura y color.
export function verja(e, a, b, h, c, d = 0, { bajo = .35, muro = 0x9a958a, paso = .16 } = {}) {
  if (bajo) e.caja(a, b, 0, bajo, d - .12, d + .02, muro)
  e.caja(a, b, bajo + .08, bajo + .13, d - .07, d - .02, c); e.caja(a, b, h - .16, h - .11, d - .07, d - .02, c)
  e.base(() => { for (const s of [a, b]) e.caja(s - .03, s + .03, bajo, h, d - .08, d - .01, c) })
  e.fino(() => { const n = Math.max(2, Math.round((b - a) * e.k / paso)); for (let i = 1; i < n; i++) { const s = a + (b - a) * i / n; e.caja(s - .012, s + .012, bajo, h, d - .055, d - .03, c) } })
}

// Pretil de un cuerpo exento, con el suelo de la azotea.
export function pretil(e, a, b, y, h, fondo, c, d = 0, suelo = 0x9a958b) {
  e.caja(a, b, y - .04, y + .05, d - fondo, d - .1, suelo)
  e.caja(a, b, y, y + h, d - .16, d, c); e.caja(a, b, y, y + h, d - fondo, d - fondo + .16, c)
  for (const [p, q] of [[a, a + .16], [b - .16, b]]) e.caja(p, q, y, y + h, d - fondo, d - .1, c)
}

// Desconchones: manchas irregulares del revoque dentro de un recuadro.
export function desconchado(e, a, b, y0, y1, tonos, n = 10, d = .014) {
  e.fino(() => {
    for (let i = 0; i < n; i++) {
      const s = a + (b - a) * e.g.r(), y = y0 + (y1 - y0) * e.g.r(), w = .12 + e.g.r() * .5, h = .08 + e.g.r() * .4
      e.pano(s, Math.min(b, s + w), y, Math.min(y1, y + h), tonos[i % tonos.length], d + i * .0004)
    }
  })
}

// Disco u óvalo lleno de semiejes A y B: el anillo del alzado crece hacia fuera.
export const ovalo = (e, s, y, A, B, c, d, n = 22) => e.g.ring(e.X(s), y, d, Math.max(0, A - B), Math.max(0, B - A), Math.min(A, B), c, n)

// Quad visible por las dos caras: sofitos, tapas y testeros.
export const doble = (e, a, b, c, d, col) => { e.cara([a, b, c, d], col); e.cara([d, c, b, a], col) }

// Bandera boliviana que cuelga de un asta inclinada.
export function colgada(e, s, y, d = .9, alto = 2.1) {
  e.fino(() => {
    e.g.box(e.X(s), y - .1, d * .5, .04, .04, d, 0x4a4038, .35)
    const p = (u, v) => [s + u * .62 - v * .12, y + .12 - v * alto - u * .5, d + .09 * Math.sin(u * 5 + v * 4)]
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) doble(e, p(i / 6, (j + 1) / 3), p((i + 1) / 6, (j + 1) / 3), p((i + 1) / 6, j / 3), p(i / 6, j / 3), [0xc22b32, 0xf2c230, 0x1e7d4b][i >> 1])
  })
}

// Pintadas con aerosol: trazos sin letras.
export const pintadas = (e, lista) => { for (const [a, b, y, c] of lista) e.garabato(a, b, y, c) }
