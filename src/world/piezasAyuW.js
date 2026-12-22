import { tinte } from './piezasAyacuchoMercado'

// Piezas comunes de Ayacucho y Junín al oeste de Camacho. Reciben el estuche
// de medido(): abscisas de los alzados rectificados de agosto de 2015, de
// izquierda a derecha mirando desde la calle.
export { cal, sombra, nogal, acero, hierro, medido, tinte } from './piezasAyacuchoMercado'
export { losa, bandera, verja, pretil, desconchado, ovalo, doble, pintadas } from './piezasPlataMercado'
export { tejadillo, pinon, tapia, poste, plancha, ventanaMarco, rejaHorizontal } from './piezasCamachoMercado'

// Hueco de obra sin carpintería: fondo en sombra, viguetas del forjado
// iluminadas arriba y vierteaguas de hormigón.
export function hueco(e, a, b, y0, y1, d = .02, viga = 0x9a8258) {
  e.pano(a, b, y0, y1, 0x37302a, d); e.pano(a, b, y1 - (y1 - y0) * .42, y1, viga, d + .004)
  e.fino(() => { for (let s = a + .14; s < b; s += .3) e.pano(s, s + .09, y1 - (y1 - y0) * .42, y1, 0x5d4c36, d + .008) })
  e.caja(a - .08, b + .08, y0 - .12, y0, d - .02, d + .1, 0xb7b2a6)
}

// Lienzo de medianera con pilares y vigas de hormigón vistos entre ladrillo.
export function entramado(e, a, b, y0, y1, ladrillo, hormigon, luz = 3.4, piso = 2.8) {
  e.trama(a, b, y0, y1, ladrillo, 'ladrillo', 1.6, 1.1, .012)
  for (let s = a; s < b; s += luz) e.pano(s, Math.min(b, s + .28), y0, y1, hormigon, .02)
  for (let y = y0 + piso; y < y1; y += piso) e.pano(a, b, y - .14, y + .14, hormigon, .021)
}

// Azulejo o sillar fingido: junta a la vista en hiladas contrapeadas.
export function hiladas(e, a, b, y0, y1, alto, largo, junta, { d = .016, grosor = .03, traba = .5 } = {}) {
  e.fino(() => {
    const n = Math.max(1, Math.round((y1 - y0) / alto)), k = (y1 - y0) / n
    for (let j = 0; j <= n; j++) e.pano(a, b, y0 + j * k - grosor / 2, y0 + j * k + grosor / 2, junta, d)
    for (let j = 0; j < n; j++) for (let s = a + largo * (j % 2 ? traba : 1); s < b - .05; s += largo) e.pano(s - grosor / 2, s + grosor / 2, y0 + j * k, y0 + (j + 1) * k, junta, d + .001)
  })
}

// Aplacado de losas rectangulares de tonos mezclados.
export function losetas(e, a, b, y0, y1, ancho, alto, tonos, junta, d = .012) {
  const n = Math.round((b - a) / ancho), m = Math.max(1, Math.round((y1 - y0) / alto)), w = (b - a) / n, h = (y1 - y0) / m
  e.pano(a, b, y0, y1, tonos[0], d); e.fino(() => { e.pano(a, b, y0, y1, junta, d + .004); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) e.pano(a + i * w + .012, a + (i + 1) * w - .012, y0 + j * h + .012, y0 + (j + 1) * h - .012, tinte(tonos[Math.floor(e.g.r() * tonos.length)], .92 + e.g.r() * .14), d + .008) })
}

// Reja de barrotes verticales con marco.
export function barrotes(e, a, b, y0, y1, c, d = .16, paso = .13) {
  e.fino(() => {
    for (const y of [y0, (y0 + y1) / 2, y1]) e.pano(a, b, y - .02, y + .02, c, d)
    for (let s = a; s <= b + .001; s += (b - a) / Math.round((b - a) / paso)) e.pano(s - .012, s + .012, y0, y1, c, d + .002)
  })
}

// Balaustres torneados entre a y b.
export function balaustres(e, a, b, y0, y1, c, d = .12, paso = .2) {
  e.caja(a, b, y0, y0 + .08, d - .1, d + .04, c); e.caja(a, b, y1 - .09, y1, d - .1, d + .05, c)
  e.fino(() => { const n = Math.max(2, Math.round((b - a) / paso)); for (let i = 0; i < n; i++) { const s = a + (b - a) * (i + .5) / n, h = y1 - y0; e.caja(s - .035, s + .035, y0 + .08, y1 - .09, d - .06, d, c); e.caja(s - .06, s + .06, y0 + h * .28, y0 + h * .55, d - .09, d + .03, c) } })
}

// Disco azul de telefonía sobre una banderola o en el muro.
export function discoTigo(e, s, y, r = .16, d = .05) {
  e.base(() => e.g.ring(e.X(s), y, d, 0, 0, r, 0x274a9c, 18))
  e.fino(() => { e.g.ring(e.X(s), y, d + .004, r * .82, r * .82, .015, 0xf2f3f6, 18); e.texto('tigo', s - r * .75, s + r * .75, y, r * .62, 0xf4f5f8, d + .008) })
}

// Afiches y papeles pegados.
export function afiches(e, a, b, y0, y1, n, m, d = .05, tonos = [0xe8e6de, 0xd9b9b0, 0xb9c9d6, 0xe6d9a8]) {
  e.fino(() => { for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const w = (b - a) / n, h = (y1 - y0) / m; e.pano(a + i * w + .02, a + (i + 1) * w - .02, y0 + j * h + .02, y0 + (j + 1) * h - .02, tonos[(i * 3 + j * 5) % tonos.length], d); e.pano(a + i * w + .05, a + (i + 1) * w - .05, y0 + (j + .55) * h, y0 + (j + .8) * h, tinte(tonos[(i + j) % tonos.length], .55), d + .003) } })
}
