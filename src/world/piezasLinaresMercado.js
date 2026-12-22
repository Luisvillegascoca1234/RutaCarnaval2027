import { cinta } from './piezasCochabambaMercado'
import { tinte } from './piezasAyacuchoMercado'
import { tono } from './piezasMontesMercado'
import { predio } from './predios'

export { tinte, tono }

// Piezas comunes de Linares entre Junín y Ayacucho, del quiebro hacia la
// avenida Cívica y de Junín y Ayacucho entre Petot y Linares. Los estilos se
// escriben con medido(): abscisas s en metros desde el extremo izquierdo de
// la acera, mirando desde la calle.
export const propia = (s0, s1, estilo, alto, color, extras = {}) => predio(s1 - s0, estilo, alto, color, [], { roof: 'flat', plainRoof: true, nivelar: true, sinBajante: true, sinPlaca: true, ...extras })
export const casa = cinta(1)
// Volumen completo dibujado por el estilo, y cubierta propia sobre el normal.
export const libre = { customBlock: true, customRoof: true, muroHasta: 0 }, techada = { customRoof: true }
export const esquina = { retiro: -.14 }, visto = { ladrilloVisto: true }
export const del = (...predios) => predios.reverse()

export const ladrillo = 0xb9745c, hormigon = 0xa39b8f, blanco = 0xf1f0ea

// Hastial de torre: ladrillo con sus vigas de hormigón cada planta.
export function flanco(m, a, b, y0, y1, { c = ladrillo, viga = hormigon, piso = 2.8, desde = y0 } = {}) {
  m.trama(a, b, y0, y1, tono(c, 'ladrillo'), 'ladrillo', 2.1, 1.4)
  for (let y = desde + piso; y < y1; y += piso) m.pano(a, b, y - .13, y + .13, viga, .02)
}
// Rombos entrelazados sobre un paño, en listones.
export function rombos(e, a, b, y0, y1, n, c, d, grosor = .05) {
  e.fino(() => {
    const w = (b - a) / n, m = (y0 + y1) / 2
    for (let i = 0; i < n; i++) {
      const p = a + i * w, q = p + w / 2, r = p + w
      e.linea(p, m, q, y1, grosor, c, d); e.linea(q, y1, r, m, grosor, c, d); e.linea(r, m, q, y0, grosor, c, d); e.linea(q, y0, p, m, grosor, c, d)
    }
  })
}
// Rombo macizo.
export const rombo = (e, s, y, b, h, c, d) => e.cara([[s - b / 2, y, d], [s, y - h / 2, d], [s + b / 2, y, d], [s, y + h / 2, d]], c)
// Cortinaje visible tras el vidrio: un paño por ventana, claro u oscuro.
export const vidrio = (e, a, b, y0, y1, d, c = 0x56646c, tile = 'espejo') => e.pano(a, b, y0, y1, c, d, tile)
// Reja de barrotes lisos por delante de un hueco.
export function barrotes(e, a, b, y0, y1, c, d = .12, paso = .15) {
  e.fino(() => {
    for (let s = a; s < b + .01; s += paso) e.pano(s - .014, s + .014, y0, y1, c, d)
    for (const f of [.03, .5, .97]) e.pano(a, b, y0 + (y1 - y0) * f - .02, y0 + (y1 - y0) * f + .02, c, d + .006)
  })
}
// Gradas ante una puerta: n peldaños que se recogen hacia el muro.
export function gradas(e, a, b, alto, n, vuelo, c = 0x9b968c) {
  for (let i = 0; i < n; i++) e.caja(a, b, alto * i / n, alto * (i + 1) / n, 0, vuelo * (n - i) / n, tinte(c, 1 - .04 * i))
}
// Placa blanca de cantos recortados: la que adorna antepechos y dinteles.
export function cartela(e, a, b, y0, y1, c = 0xefe9e2, d = .03) {
  const h = y1 - y0, q = Math.min(.14, h * .26), m = (a + b) / 2
  // Franja vertical entre dos abscisas, con sendos mordiscos en los bordes.
  const franja = (s0, k0, s1, k1) => e.cara([[s0, y0 + k0, d], [s1, y0 + k1, d], [s1, y1 - k1, d], [s0, y1 - k0, d]], c)
  e.pano(a + q, m - q, y0, y1, c, d); e.pano(m + q, b - q, y0, y1, c, d)
  franja(a, q, a + q * .7, q * .7); franja(a + q * .7, q * .7, a + q, 0); franja(b - q, 0, b - q * .7, q * .7); franja(b - q * .7, q * .7, b, q)
  franja(m - q, 0, m - q * .7, q * .7); franja(m - q * .7, q * .7, m, q); franja(m, q, m + q * .7, q * .7); franja(m + q * .7, q * .7, m + q, 0)
}
// Tramo de sillería fingida con las juntas pintadas en blanco.
export function sillarPintado(e, a, b, y0, y1, filas, ancho, junta, d = .02, desde = a) {
  e.fino(() => {
    const k = (y1 - y0) / filas
    for (let j = 0; j <= filas; j++) e.pano(a, b, y0 + j * k - .025, y0 + j * k + .025, junta, d)
    for (let j = 0; j < filas; j++) for (let s = desde + (j % 2 ? .5 : 1) * ancho; s < b; s += ancho) if (s > a) e.pano(s - .025, s + .025, y0 + j * k, y0 + (j + 1) * k, junta, d)
  })
}
