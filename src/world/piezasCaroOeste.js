import { tinte } from './piezasAyacuchoMercado'

// Piezas comunes a Caro al oeste de Petot, Cochabamba y Linares altas.
export const barrotes = (e, a, b, y0, y1, c = 0x2f2d2c, d = .15, paso = .14) => e.fino(() => {
  for (let s = a + paso / 2; s < b; s += paso) e.pano(s, s + .026, y0, y1, c, d)
  for (const y of [y0 + .08, y1 - .14]) e.pano(a, b, y, y + .035, c, d + .003)
})
export const gradas = (e, a, b, n, alto, c) => { for (let k = 0; k < n; k++) e.caja(a, b, 0, alto * (k + 1) / n, 0, .28 * (n - k), k % 2 ? c : tinte(c, 1.06)) }
export const poyo = (e, a, b, y, c = 0xd9d6cc, vuelo = .1) => e.caja(a - .1, b + .1, y - .1, y, 0, vuelo, c)
export const gabinete = (e, s, y = .85, c = 0x4d4842) => { e.pano(s - .22, s + .22, y - .34, y + .34, 0xc9c5ba, .03); e.fino(() => { for (let k = -2; k < 3; k++) e.linea(s - .2, y + k * .13 - .06, s + .2, y + k * .13 + .1, .02, c, .04) }) }
export const tableros = (e, a, b, y0, y1, c, n, d = .03) => {
  e.pano(a - .06, b + .06, y0, y1 + .06, tinte(c, .6), d - .01); e.pano(a, b, y0, y1, c, d)
  e.fino(() => { const w = (b - a) / n; for (let i = 0; i < n; i++) { const s = a + i * w; for (const [p, q] of [[.05, .36], [.4, .66], [.7, .95]]) e.marco(s + w * .14, s + w * .86, y0 + (y1 - y0) * p, y0 + (y1 - y0) * q, .035, tinte(c, .72), d + .02, true); e.pano(s - .012, s + .012, y0, y1, tinte(c, .45), d + .024) } })
}
export const baldosas = (e, a, b, y0, y1, c, junta, paso, d = .014) => {
  e.pano(a, b, y0, y1, c, d)
  e.fino(() => { for (let s = a; s <= b + .01; s += paso) e.pano(s - .012, s + .012, y0, y1, junta, d + .006); for (let y = y0; y <= y1 + .01; y += paso) e.pano(a, b, y - .012, y + .012, junta, d + .006) })
}
export const chapa = (sube, vuelo, color, o = {}) => ({ tipo: 'chapa', sube, vuelo, color, ...o })
// Vidriera corrida: paño y retícula de n vanos con un travesaño por cota.
export const vidriera = (e, a, b, y0, y1, n, c, marco, d = .02, tr = []) => { e.pano(a, b, y0, y1, c, d); e.fino(() => e.reticula(a, b, y0, y1, n, tr, marco, d + .02, .045)) }
