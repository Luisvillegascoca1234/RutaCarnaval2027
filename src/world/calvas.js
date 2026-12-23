import { tinte } from './piezasAyacuchoMercado'
import { desconches } from './desconche'

// El desconche común sobre el estuche de medido(): abscisas de la acera.
const lienzo = (e) => ({ r: e.g.r, quad: (...q) => e.cara(q.slice(0, 4), q[4]) })
export const calvas = (e, a, b, y0, y1, n, c, d = .013) => e.fino(() => desconches(lienzo(e), a, b, y0, y1, n, c & 0xffffff, d))

// Capas de pintura vieja que asoman: cada tono, en su plano.
export const capas = (e, a, b, y0, y1, n, tonos, d = .013) => tonos.forEach((c, i) => calvas(e, a, b, y0, y1, n / tonos.length, c, d + i * .009))

// Chorretes de óxido o de agua: nacen anchos en una junta y se afilan.
export function chorretes({ r, quad }, a0, a1, y, n, largo, c, d) {
  for (let i = 0; i < n; i++) {
    const w = .015 + .03 * r(), x = a0 + w + (a1 - a0 - 2 * w) * (i + r()) / n, l = largo * (.25 + .75 * r()), k = (r() - .5) * w
    quad([x - w, y - .02 * r(), d], [x - w * .25 + k, y - l * .7, d], [x + w * .3 + k, y - l, d], [x + w, y, d], tinte(c, .9 + .2 * r()))
  }
}
