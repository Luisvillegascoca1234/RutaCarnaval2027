import { hierro, tinte } from './piezasAyacuchoMercado'
import { caido } from './piezasCocW'

// Piezas de las cuadras altas de Montes, La Plata y Ballivián. Reciben el
// estuche de medido(): abscisas en metros de izquierda a derecha.

// Fábrica de ladrillo hueco sin revocar.
export const ladrillo = (e, a, b, y0, y1, d = .014, c = 0xf0c0a8) => e.trama(a, b, y0, y1, c, 'ladrillo', 1.7, 1.2, d)

// Cerco de planchas usadas: [ancho, alto, color] de cada una, desde y0.
export function planchas(e, a, y0, hojas, d = .02) {
  let s = a
  for (const [w, h, c] of hojas) {
    const p = s, q = s + w
    e.caja(p, q, y0, h, d - .04, d, c)
    e.fino(() => { for (let t = p + .1; t < q - .05; t += .2) e.pano(t, t + .07, y0 + .02, h - .02, tinte(c, .78), d + .008); e.pano(p, p + .03, y0, h, tinte(c, .6), d + .01) })
    s = q
  }
}

// Planchas tendidas: la onda corre a lo largo del cerco.
export function planchasTendidas(e, a, b, y0, y1, c, d = .03) {
  e.caja(a, b, y0, y1, d - .04, d, c)
  e.fino(() => { for (let y = y0 + .06; y < y1 - .04; y += .13) e.pano(a, b, y, y + .045, tinte(c, .76), d + .008) })
}

// Muro de adobe a la vista: hiladas marcadas sobre el barro y juntas sueltas.
export function adobes(e, a, b, y0, y1, c, d = .014, alto = .2) {
  e.pano(a, b, y0, y1, c, d)
  e.fino(() => {
    const r = e.g.r
    for (let y = y0 + alto; y < y1 - .04; y += alto) e.pano(a, b, y, y + .02, tinte(c, .78), d + .006)
    for (let k = 0, n = Math.min(70, Math.round((b - a) * (y1 - y0) * 1.5)); k < n; k++) { const s = a + r() * (b - a - .4), y = y0 + Math.floor(r() * ((y1 - y0) / alto - 1)) * alto; e.pano(s, s + .32, y + .025, y + alto, tinte(c, .88 + r() * .26), d + .005) }
  })
}

// Manchas de revoque: [s, y, radio, alto, color].
export const manchas = (e, lista, d = .018) => { for (const [s, y, a, b, c] of lista) caido(e, s, y, a, b, c, d) }

// Zócalo de piedra careada con la junta pintada de blanco.
export function zocaloJunta(e, a, b, y0, y1, c, junta = 0xe9e6dc, filas = 2, ancho = .62, d = .035) {
  e.caja(a, b, y0, y1, 0, d, c)
  e.fino(() => {
    const h = (y1 - y0) / filas
    for (let j = 0; j <= filas; j++) e.pano(a, b, y0 + j * h - .02, y0 + j * h + .02, junta, d + .006)
    for (let j = 0; j < filas; j++) for (let s = a + (j % 2 ? ancho / 2 : 0); s <= b + .01; s += ancho) e.pano(s - .02, s + .02, y0 + j * h, y0 + (j + 1) * h, junta, d + .006)
  })
}

// Pintada del pleito que se repite en la esquina; se omite el teléfono.
export function litigio(e, s, y, k = 1) {
  e.texto('CASA EN', s, s + 1.75 * k, y, .34 * k, 0x26241f, .032); e.texto('LITIGIO', s + .35 * k, s + 1.95 * k, y - .5 * k, .34 * k, 0x26241f, .032)
}

// Tejadillo de dos aguas sobre un vano, como los de la casa verde.
export function capota(e, a, b, y, c = 0xe6e8e2, sube = .42, vuelo = .5, tapa = 0xa9b8b0) {
  const m = (a + b) / 2
  for (const [p, q] of [[a, m], [b, m]]) {
    e.cara([[p, y, 0], [p, y, vuelo], [q, y + sube, vuelo], [q, y + sube, 0]], tapa)
    e.cara([[p, y - .06, 0], [p, y - .06, vuelo], [q, y + sube - .06, vuelo], [q, y + sube - .06, 0]], tinte(c, .8))
    e.cara([[p, y - .2, vuelo + .005], [q, y + sube - .2, vuelo + .005], [q, y + sube, vuelo + .005], [p, y, vuelo + .005]], c)
  }
}

// Portada de tres piezas con cornisa.
export function portada(e, a, b, y, c, { t = .28, d = .1, corona = .28 } = {}) {
  e.caja(a - t, a, 0, y, 0, d, c); e.caja(b, b + t, 0, y, 0, d, c); e.caja(a - t, b + t, y, y + corona, 0, d, tinte(c, 1.03)); e.caja(a - t - .1, b + t + .1, y + corona, y + corona + .12, 0, d + .12, c)
}

// Verja de barrotes sobre murete.
export function verjaCorrida(e, a, b, y0, h, c = hierro, d = -.06, paso = .16) {
  for (const y of [y0 + .1, h - .14]) e.caja(a, b, y - .025, y + .025, d - .02, d + .02, c)
  e.fino(() => { for (let s = a + .05; s < b; s += paso) e.pano(s - .014, s + .014, y0, h, c, d) })
}

// Tinaco de plástico en la cubierta.
export const tinaco = (e, s, y, d, c = 0x23272b, r = .5, h = 1.1) => e.base(() => { const { g, X } = e; g.round(X(s), y, y + h * .86, d, r, c); g.round(X(s), y + h * .86, y + h, d, r, tinte(c, 1.2), r * .35) })

// Pie derecho o tronco delgado.
export const pie = (e, s, y0, y1, d, c, g = .05) => e.caja(s - g, s + g, y0, y1, d - g, d + g, c)
