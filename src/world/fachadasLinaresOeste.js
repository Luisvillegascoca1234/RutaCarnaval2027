import { medido, sombra } from './piezasAyacuchoMercado'
import { blanco, flanco, gradas, hormigon, rombo, rombos, sillarPintado, tinte } from './piezasLinaresMercado'

// Linares, acera oeste, de Junín (s=0) a Ayacucho, y el quiebro que baja a la
// avenida Cívica. Abscisas de los alzados rectificados de agosto de 2015.
const crema = 0xead4a6, verde = 0x4a6b60, junta = 0xeeeadd, pardo = 0x3d2723

// ------------------------------------------------- casa crema de la esquina
// Mismo alero de cinc, zócalo verde y sillería fingida en sus dos calles.
function casaVerde(e, a, b, ventanas, huecos, bajantes) {
  e.pano(a, b, .02, 1.75, verde, .012)
  for (const [p, q, y = .12, filas = 2] of huecos) sillarPintado(e, p, q, y, y + filas * .415, filas, .62, junta)
  for (const [p, q, y0, y1] of ventanas) {
    // Con el mismo estuco que la pared: liso se leía como un parche.
    e.trama(p - .08, q + .3, y0, y1 + .06, crema, 'estuco', 2.6, 2.6, .01)
    e.ventana(p, q, y0, y1, pardo, { hojas: 3, cuadros: 4, tile: 'visillo' }); e.caja(p - .1, q + .1, y0 - .14, y0 - .04, 0, .14, verde)
    if (y0 < 1.8) e.fino(() => { for (const y of [.98, 1.6]) e.pano(p - .1, q + .25, y - .025, y + .025, junta, .022); for (const s of [p - .1, (p + q) / 2 + .07, q + .25]) e.pano(s - .025, s + .025, .98, 1.6, junta, .022) })
  }
  for (const s of bajantes) { e.tubo(s, .1, 3.75, tinte(crema, .82), .16); e.caja(s - .1, s + .1, 3.7, 3.95, .04, .3, tinte(crema, .78)) }
}
const casaVerdeLinM = medido(0, 13.3, (e) => {
  casaVerde(e, 0, 13.3, [[4.85, 5.9, 1.75, 3.3], [9.05, 10.1, 1.75, 3.25]], [[0, 11.85], [12.95, 13.3]], [.3, 11.2])
  e.tejado({ tipo: 'chapa', sube: 1.05, vuelo: .42, color: 0x9a6a5c, fondo: 7, agua: 'izq', fascia: [.1, 0x8c8478] })
  e.pano(11.78, 13.02, .1, 3.5, tinte(crema, .92), .014); e.puerta(11.85, 12.95, 3.35, 0x46291f, { y0: .3, montante: .4 }); e.caja(11.75, 13.05, 0, .28, 0, .22, 0x9b968c)
  e.caja(.95, 1.45, 2.4, 2.72, 0, .03, 0x5b7f92); e.texto('CALLE', 1, 1.4, 2.63, .07, blanco, .04); e.texto('LINARES', .98, 1.42, 2.52, .1, blanco, .04)
  e.caja(12.3, 12.5, 3.62, 3.8, 0, .16, 0xd9d5c8)
})
// Al quiebro: un ventanal junto a la esquina, otro mediano y las bajantes.
// La sillería fingida sube a saltos con la acera.
const casaVerdeQuiebroLinM = medido(4.5, 13.9, (e) => {
  casaVerde(e, 4.5, 13.9, [[6.6, 7.8, 1.8, 3.55], [11.95, 12.85, 1.75, 3.25]], [[4.5, 6.85, 1.32, 1], [6.85, 9.2, .9, 1], [9.2, 11.4, .5, 1], [11.4, 13.9]], [10.6, 13.45])
  e.tejado({ tipo: 'chapa', sube: 1.05, vuelo: .42, color: 0x9a6a5c, fondo: 7, agua: 'der', fascia: [.1, 0x8c8478] })
})

// Dos plantas crema y verdes con la alta en voladizo y un balcón hundido.
const balconVerdeLinM = medido(13.3, 23.65, (e) => {
  const v = .6, H = 7
  // Planta alta: caja volada con la logia abierta a la derecha.
  e.caja(13.3, 19.75, 3.7, 6.3, 0, v, crema); e.caja(22.75, 23.65, 3.7, 6.3, 0, v, crema); e.pano(19.75, 22.75, 3.7, 5.95, tinte(crema, .88), .02)
  e.caja(13.3, 23.65, 3.32, 3.72, 0, v + .04, verde); e.caja(13.3, 23.65, 5.9, 6.3, 0, v + .16, verde)
  e.caja(13.3, 23.65, 6.3, H, 0, v + .06, crema); e.caja(13.3, 23.65, 6.95, H + .06, -.2, v + .1, tinte(crema, .9))
  for (const [a, b] of [[13.3, 13.55], [16.4, 17.05], [19.85, 20.5], [23.15, 23.65]]) e.caja(a, b, 6.26, H + .04, 0, v + .12, verde)
  for (const s of [13.42, 23.45]) e.caja(s - .1, s + .1, 3.7, 6, v, v + .1, verde)
  for (const s of [16.2, 19.5]) e.caja(s - .35, s + .35, 3.05, 3.34, 0, v * .8, verde)
  e.caja(19.75, 22.75, 3.7, 3.74, 0, v, 0xb0a892)
  for (const [a, b] of [[20, 21.2], [21.35, 22.55]]) e.caja(a, b, 3.72, 4.42, v - .1, v + .06, crema)
  e.en(v, (m) => {
    for (const [a, b, n] of [[13.95, 16, 3], [16.65, 19.15, 4]]) { m.ventana(a, b, 4.42, 5.75, 0x33251f, { hojas: n, tile: 'visillo' }); m.fino(() => m.pano(a, b, 5.3, 5.35, 0x33251f, .115)); m.caja(a - .12, b + .15, 4.28, 4.37, 0, .12, verde) }
  })
  e.puerta(20.2, 20.95, 5.55, 0x4a3026, { y0: 3.75, montante: .3 }); e.ventana(21.2, 22.55, 4.6, 5.55, 0x33251f, { hojas: 3, tile: 'cortina' })
  // Planta baja.
  e.pano(13.3, 23.65, .02, 1.4, verde, .012)
  e.ventana(13.35, 14.2, 1.95, 3, 0x33251f, { reja: 0x3f3a36, tile: 'visillo' }); e.caja(13.3, 14.3, 1.8, 1.9, 0, .1, verde)
  e.puerta(14.6, 15.35, 2.85, 0x4a2a22, { y0: .75, montante: .25, hojas: 1 }); gradas(e, 14.5, 15.45, .72, 3, .5)
  e.ventana(15.95, 18.4, 1.8, 2.95, 0x33251f, { hojas: 5, reja: 0x3f3a36, tile: 'visillo' }); e.caja(15.85, 18.5, 1.66, 1.76, 0, .1, verde); e.medidor(18.3, 1.25)
  e.pano(18.8, 21.15, .55, 2.8, sombra, .014); e.pano(19.6, 20.55, .6, 2.5, 0xffffff, .02, 'abarrotes'); e.puerta(18.85, 19.6, 2.72, 0x33211c, { y0: .58, hojas: 1 }); e.puerta(20.6, 21.12, 2.72, 0x33211c, { y0: .58, hojas: 1 }); gradas(e, 18.9, 21.1, .54, 2, .4)
  e.fino(() => { e.pano(21.6, 21.9, 1.5, 1.95, 0xd9dccf, .02, 'afiches') })
})

// Casa ocre de la visera: gran bóveda cóncava sobre la galería de madera.
const viseraLinM = medido(23.65, 32.85, (e) => {
  const ocre = 0xc9953f, ala = 0xb9822f, beige = 0xd3ab86, v = .55, n = 10, H = 7, y0 = 5.2
  // Bajo macizo y, encima, la galería retirada bajo la bóveda, que arranca
  // del dintel y se abre hacia la calle.
  const z = -1.25, p = (i) => { const t = Math.PI / 2 * i / n; return [y0 + (6.85 - y0) * Math.sin(t), z + (v - z) * (1 - Math.cos(t))] }
  e.caja(23.7, 32.8, -.3, 3.25, -7, 0, ala); e.caja(23.7, 32.8, 3.25, H - .1, -7, z, ala); e.caja(23.7, 32.8, 3.2, 3.3, z, 0, 0xa89a88)
  for (let i = 0; i < n; i++) { const [a, d] = p(i), [b, q] = p(i + 1); e.cara([[24, a, d], [32.5, a, d], [32.5, b, q], [24, b, q]], tinte(ocre, .74 + .03 * i)) }
  e.caja(24, 32.5, 6.82, H, v - .02, v + .08, tinte(ocre, 1.08)); e.caja(23.7, 32.8, 6.86, H - .04, -7, v, 0xa8937a)
  for (const [a, b] of [[23.65, 23.98], [32.52, 32.85]]) { e.caja(a, b, 3, H + .22, z, v + .3, ala); e.caja(a, b, 0, 3, 0, .18, ala) }
  // Costados blancos de la bóveda y galería de cuatro paños.
  e.fino(() => { for (const [s, k] of [[24.02, 1], [32.48, -1]]) for (let i = 0; i < n; i++) { const [a, d] = p(i), [b, q] = p(i + 1); e.cara([[s, a, d + .02], [s + k * .08, a, d + .03], [s + k * .08, b, q + .03], [s, b, q + .02]], blanco) } })
  e.en(z, (m) => {
    m.caja(24, 32.5, 5.16, 5.24, 0, .12, blanco)
    for (const [a, b, t] of [[25.5, 27.35, 'visillo'], [29.3, 32.4, 'visillo']]) m.ventana(a, b, 4.35, 5.12, 0xc08a45, { hojas: b - a > 2 ? 5 : 3, tile: t, d: .05 })
    m.pano(27.5, 28.25, 4.35, 5.12, 0xcf9d55, .06); m.pano(28.35, 29.15, 4.35, 5.12, 0xcf9d55, .06); for (const s of [25.35, 27.42, 28.3, 29.22]) m.caja(s - .05, s + .05, 4.35, 5.16, 0, .12, blanco)
  })
  // Antepecho beige con tres rombos.
  e.caja(23.9, 32.6, 3.2, 4.4, v - .16, v, beige); e.caja(23.9, 32.6, 3.2, 3.32, 0, v, beige); e.caja(23.85, 32.65, 4.34, 4.44, v - .2, v + .05, blanco); e.caja(23.85, 32.65, 3.16, 3.24, 0, v + .03, blanco)
  for (const s of [25.8, 28.3, 30.8]) { rombo(e, s, 3.82, 1.55, .72, ocre, v + .012); rombo(e, s, 3.82, .82, .56, 0xf6f4ee, v + .02) }
  // Bajos: reja panzuda, puerta con tres gradas y garaje.
  e.pano(23.98, 32.52, 1.7, 3.2, ocre, .012); e.pano(23.98, 28.55, .04, 1.7, 0xcf9f82, .014); e.pano(29.7, 32.52, .04, 1.7, 0xcf9f82, .014)
  e.ventana(25.75, 28.4, 1.75, 3.1, 0x6a4a2c, { hojas: 4, tile: 'visillo' })
  e.fino(() => { for (let s = 25.7; s < 28.46; s += .17) { e.pano(s - .02, s + .02, 1.95, 2.9, 0x26262a, .3); e.cara([[s - .02, 2.9, .3], [s + .02, 2.9, .3], [s + .02, 3.1, .06], [s - .02, 3.1, .06]], 0x26262a); e.cara([[s - .02, 1.75, .06], [s + .02, 1.75, .06], [s + .02, 1.95, .3], [s - .02, 1.95, .3]], 0x26262a) } for (const y of [1.98, 2.86]) e.pano(25.65, 28.5, y - .02, y + .02, 0x26262a, .31) })
  e.puerta(28.8, 29.6, 3, 0x6a4a35, { y0: .9, montante: .35 }); e.tijera(28.8, 29.6, 3, 0x2c2a2a, .9); gradas(e, 28.4, 29.9, .88, 3, .56, 0xb7a494)
  e.puerta(29.95, 32.3, 2.8, 0x8a6f5f, { y0: .3, tile: 'cochera', hojas: 4 }); e.tijera(29.95, 32.3, 2.8, 0x2c2a2a, .3)
})

// Casa roja: galería corrida de cuarterones, filetes ocres y piedra con junta amarilla.
const rojaLinM = medido(32.85, 41.3, (e) => {
  const rojo = 0xa9242c, ocre = 0xc9953f, H = 6.3, v = .32
  e.caja(32.85, 41.3, 6.02, H, 0, .62, 0xd9d6cc); e.tejado({ tipo: 'chapa', sube: .8, vuelo: .62, color: 0xb5b2a8, fondo: 6.5, fascia: [.08, 0xe6e4dc] })
  e.caja(33.1, 41.1, 3.3, 4.55, 0, v, rojo); e.pano(33.1, 41.1, 4.55, 6, 0x8a6f5f, .02)
  e.en(v - .04, (m) => {
    for (const [a, b, n] of [[33.2, 37.4, 9], [37.7, 41, 7]]) { m.pano(a, b, 4.58, 5.98, 0xe0bfae, 0, 'visillo'); m.reticula(a, b, 4.58, 5.98, n, [5.02, 5.55], 0xe9e0c4, .03, .055) }
    m.caja(37.42, 37.68, 4.5, 6, 0, .1, ocre)
  })
  for (const s of [33.08, 41.02]) e.caja(s - .1, s + .1, 4.5, 6.02, 0, v, rojo)
  e.caja(33.05, 41.15, 3.3, 3.5, 0, v + .04, ocre); e.pano(33.1, 41.1, 4.06, 4.16, ocre, v + .012); e.caja(33.05, 41.15, 4.5, 4.58, 0, v + .05, ocre); e.pano(32.85, 41.3, 2.6, 2.7, ocre, .014)
  // Ventanas de contraventanas blancas.
  for (const [a, b] of [[33.4, 34.85], [35.2, 36.65]]) { e.marco(a, b, 2.1, 3.1, .07, 0xe9e4d8, .06, true); e.pano(a, b, 2.1, 3.1, 0xe3ddcf, .05); e.fino(() => { const w = (b - a) / 4; for (let i = 0; i < 4; i++) for (const [p, q] of [[2.16, 2.58], [2.64, 3.04]]) e.pano(a + i * w + .05, a + (i + 1) * w - .05, p, q, i % 3 ? 0xb9c0bd : 0xd2ccbd, .06); e.pano((a + b) / 2 - .015, (a + b) / 2 + .015, 2.1, 3.1, 0x8a857a, .065) }) }
  // Piedra gris con las juntas en amarillo.
  for (const [a, b] of [[32.95, 37.2], [39.95, 41.05]]) {
    e.pano(a, b, .9, 1.7, 0x73736a, .014)
    e.fino(() => { const f = 3, k = .8 / f; for (let j = 0; j <= f; j++) e.pano(a, b, .9 + j * k - .022, .9 + j * k + .022, 0xb9a23f, .024); for (let j = 0; j < f; j++) for (let s = a + .3 + .35 * (j % 2); s < b; s += .55 + .25 * e.g.r()) e.pano(s - .02, s + .02, .9 + j * k, .9 + (j + 1) * k, 0xb9a23f, .024) })
  }
  e.puerta(37.4, 39.6, 3, 0xe9e6dc, { y0: .8, hojas: 4, marco: 0xd2cec2 }); gradas(e, 37.4, 39.75, .78, 3, .56, 0x8f8a82)
  for (const s of [32.98, 41.12]) { e.tubo(s, .2, 5.9, 0xe6e4dc, .14); e.fino(() => e.linea(s, 5.9, s + (s < 35 ? .15 : -.15), 6.05, .1, 0xe6e4dc, .3)) }
  e.fino(() => { e.caja(34.3, 34.42, 3.95, 4.2, v, v + .1, 0x3a3836); e.linea(33.2, 3.72, 41, 3.62, .02, 0x33302e, v + .02) })
})

// Edificio a medio terminar: bandas crema y espejo azul sobre una planta de
// hormigón visto; arriba, el encofrado de madera de otra losa.
const encofradoLinM = medido(41.3, 47.55, (e) => {
  const v = .75, fondo = 11.5, H = 13, lad = 0xb0735c, cre = 0xe6dabd, azul = 0x3260a8
  e.caja(41.35, 47.5, -.3, H, -fondo, -.02, 0xa86a52)
  e.izquierda(41.35, fondo, 0, (m) => flanco(m, 0, fondo, 5.4, H, { c: lad, desde: 3.1 })); e.derecha(47.5, fondo, 0, (m) => flanco(m, 0, fondo, 5.2, H, { c: lad, desde: 3.1 }))
  e.pano(41.3, 47.55, 0, 3.1, 0x958c7e, 0); for (const s of [41.5, 43.6, 44.75, 46.9, 47.4]) e.caja(s - .13, s + .13, 0, 3.1, 0, .06, hormigon)
  for (const [a, b] of [[41.75, 43.4], [44.95, 46.7]]) { e.persiana(a, b, 2.6, 0x9aa19c, .3); e.caja(a - .1, b + .1, 0, .28, 0, .25, 0x8f8a82) }
  for (const [a, b] of [[41.75, 43.4], [43.85, 44.6], [44.95, 46.7]]) { e.pano(a, b, 2.65, 3, 0x5a4a3f, .02); e.fino(() => { for (let s = a + .3; s < b; s += .3) e.pano(s - .02, s + .02, 2.65, 3, 0xb5a08a, .03) }) }
  e.puerta(43.85, 44.6, 2.5, 0x9a4a2a, { y0: .3, hojas: 1 })
  e.caja(41.35, 47.5, 3.1, 4.3, 0, v, 0x9f988b); e.pano(46.1, 47.45, 3.35, 4.25, 0xe9e7df, v + .012)
  e.fino(() => { const r = e.g.r; for (let i = 0; i < 22; i++) { const s = 41.5 + 5.6 * r(), y = 3.2 + .95 * r(); e.pano(s, s + .15 + .4 * r(), y, y + .06 + .2 * r(), tinte(0x9f988b, .85 + .28 * r()), v + .008) } })
  for (const s of [41.9, 43.9, 46.6]) e.caja(s - .12, s + .12, 2.85, 3.12, 0, v * .85, hormigon)
  // Bandas: ventana oscura, crema, azul, crema, azul, crema.
  e.caja(41.35, 47.5, 4.3, 5.7, 0, v - .12, 0x2b2d2e); e.en(v - .1, (m) => { m.pano(41.4, 47.45, 4.34, 5.68, 0x6f6a5c, 0, 'cortina'); m.reticula(41.4, 47.45, 4.34, 5.66, 9, [], 0x2a2a2a, .02, .07) })
  for (const [y0, y1] of [[5.7, 7], [8.6, 9.9], [11.5, 13]]) { e.caja(41.35, 47.5, y0, y1, 0, v + .05, cre); e.pano(41.35, 47.5, (y0 + y1) / 2 - .012, (y0 + y1) / 2 + .012, 0xcdbf9e, v + .058) }
  for (const [y0, y1] of [[7, 8.6], [9.9, 11.5]]) { e.caja(41.35, 47.5, y0, y1, 0, v - .02, 0x274d86); e.en(v, (m) => { m.pano(41.38, 47.47, y0 + .03, y1 - .03, azul, 0, 'espejo'); m.reticula(41.38, 47.47, y0 + .03, y1 - .03, 6, [y0 + .8], 0x1f3a63, .012, .03); m.fino(() => { for (const s of [42.4, 46.1]) { m.linea(s, y0 + 1.25, s + 1.1, y0 + 1.25, .05, 0x16233a, .02); m.linea(s + 1.1, y0 + 1.25, s + 1.1, y0 + .1, .05, 0x16233a, .02) } }) }) }
  // Puntales y tablones del encofrado.
  e.caja(41.3, 47.7, 14.35, 14.6, v - .2, v + .15, 0xa9835a); e.caja(41.3, 47.7, 14.45, 14.6, -3.5, v, 0x9a774f)
  for (let i = 0; i < 13; i++) { const s = 41.6 + i * .48, q = (i * 7 % 5 - 2) * .05; e.cara([[s - .04, 13, v - .1], [s + .04, 13, v - .1], [s + .04 + q, 14.4, v - .1], [s - .04 + q, 14.4, v - .1]], tinte(0xa9835a, .85 + .06 * (i % 4))); if (i % 2) e.caja(s - .04, s + .04, 13, 14.4, -2.1, -2, 0x8a6844) }
  e.fino(() => { for (const [a, b] of [[42, 43.2], [44.6, 45.7], [46, 47]]) e.linea(a, 13.05, b, 14.35, .08, 0xa9835a, v - .05); for (let s = 41.7; s < 47.6; s += .5) e.caja(s, s + .08, 14.6, 14.95, v - .1, v, 0x9a774f) })
})

// Casa durazno: catorce módulos de ventana corrida, piedra entre los locales.
const duraznoLinM = medido(47.55, 59.2, (e) => {
  const c = 0xdcb58c, v = .4, H = 6.2
  e.caja(47.55, 59.4, 5.95, H, 0, .85, 0x6a302b); e.tejado({ tipo: 'chapa', sube: .9, vuelo: .8, color: 0x8a5a4c, fondo: 7, fascia: [.12, 0x6a302b] })
  e.caja(47.6, 59.1, 3.35, 4.42, 0, v, c); e.caja(47.6, 59.1, 4.42, 5.95, 0, v - .08, 0x8a7f70)
  e.en(v - .06, (m) => { for (let i = 0; i < 7; i++) m.pano(47.7 + i * 1.62, 47.7 + (i + 1) * 1.62, 4.46, 5.92, [0xf0ead8, 0xe2e2da, 0xf2ecd8][i % 3], 0, 'visillo'); m.reticula(47.7, 59.04, 4.46, 5.92, 21, [5.45], 0xe9e0c0, .03, .055) })
  e.caja(47.55, 59.2, 3.26, 3.4, 0, v + .1, tinte(c, .86)); e.caja(47.6, 59.1, 4.4, 4.5, 0, v + .05, tinte(c, 1.06))
  const zocs = [[47.6, 48.65], [50.35, 51.65], [53.25, 54.65], [55.45, 55.85], [58.15, 59.1]]
  for (const [a, b] of zocs) { e.trama(a, b, .3, 1.45, 0xa49a8c, 'piedra', 1.8, 1.1, .014); e.fino(() => { for (let j = 0; j < 5; j++) { e.pano(a, b, .3 + j * .28, .32 + j * .28, 0xcfc6b6, .022); for (let s = a + (j % 2 ? .22 : .44); s < b && j < 4; s += .44) e.pano(s - .01, s + .01, .3 + j * .28, .58 + j * .28, 0xcfc6b6, .022) } }) }
  e.persiana(48.7, 50.3, 3, 0x9ba39f, .5); e.persiana(51.75, 53.2, 3, 0x9ba39f, .5); for (const [a, b] of [[48.6, 50.4], [51.65, 53.3]]) gradas(e, a, b, .48, 2, .4)
  e.puerta(54.7, 55.4, 2.75, 0xe6e2d6, { y0: .4, montante: .35, hojas: 1, marco: 0xd2cec2 })
  e.puerta(55.95, 58.1, 2.75, 0xe9e6dc, { y0: .2, hojas: 4, marco: 0xcfc8b6, montante: .42 }); e.fino(() => { for (let s = 56.2; s < 58; s += .27) e.pano(s - .015, s + .015, 2.34, 2.74, 0xe9e6dc, .06); e.g.ring(e.X(56.75), 2.05, .07, 0, 0, .22, 0xd9b63a, 16); e.g.ring(e.X(56.75), 2.05, .076, .1, .1, .03, 0x7a4a2a, 14) })
  e.tubo(58.75, .3, 5.9, 0x7a4a40, .12)
  e.base(() => e.g.box(e.X(54.9), 4.2, v + .28, .04, 1.3, .04, 0xc9c4b8)); e.fino(() => e.g.flag(e.X(54.9), 4.8, v + .3, .7, .95, [0xc22b32, 0xf2c230, 0x1e7d4b]))
  e.fino(() => { for (const y of [.55, 1.05]) e.garabato(47.7, 48.5, y + .2, 0x6a6a68, .03) })
})

// Casa blanca de coronación parda y machones grises entre ventanas de acero.
const blancaLinM = medido(59.2, 67.6, (e) => {
  const c = 0xecebe5, pardoL = 0x5f3f36, v = .28, H = 7.1
  e.caja(59.2, 67.6, 6.95, H + .05, -.4, .42, pardoL); e.caja(59.25, 67.55, 2.85, 6.95, 0, v, c)
  e.caja(59.2, 67.6, 4, 4.1, 0, v + .06, pardoL); e.caja(59.2, 67.6, 2.7, 2.84, 0, v + .06, pardoL)
  e.en(v, (m) => { for (const [a, b, n] of [[59.3, 60.6, 2], [61.4, 62.7, 2], [63.5, 64.75, 2], [65.65, 67, 2]]) { m.ventana(a, b, 4.14, 5.3, n && a < 63 ? 0x5f8f86 : 0x7f8c90, { hojas: 3, cuadros: 2, tile: 'cristal' }) } for (const [a, b] of [[60.72, 61.28], [62.85, 63.38], [64.9, 65.5], [67.1, 67.5]]) m.pano(a, b, 4.12, 5.35, 0x8d8a86, .012) })
  e.fino(() => { for (let s = 59.6; s < 67.5; s += 1.55) e.caja(s - .08, s + .08, 2.5, 2.72, 0, v, pardoL); e.pano(64.2, 67.4, 5.6, 6.8, 0xf6f5f0, v + .008) })
  // Planta baja: reja de cuadros, puerta y garaje seccional.
  e.pano(59.25, 67.55, .02, .95, 0xb7b0a2, .012); e.laja(59.25, 62.6, .04, .95, 0xa9a192); e.laja(66.4, 67.55, .04, .95, 0xa9a192)
  e.ventana(59.55, 61.7, 1.6, 2.65, 0x4a3029, { hojas: 4, tile: 'cristal' })
  e.fino(() => { for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const s = 59.6 + i * .27, y = 1.62 + j * .26; e.linea(s, y, s + .26, y + .26, .025, 0x4a2a24, .14); e.linea(s, y + .26, s + .26, y, .025, 0x4a2a24, .14) } })
  e.caja(59.4, 61.85, 1.42, 1.54, 0, .14, pardoL); e.puerta(62.7, 63.25, 2.65, 0x33211d, { y0: .2, hojas: 1 })
  e.pano(64.2, 66.2, .35, 2.5, 0x4a2f29, .03); e.fino(() => { for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) e.pano(64.26 + i * .49, 64.68 + i * .49, .42 + j * .42, .76 + j * .42, 0x5c3b33, .04) })
  e.garabato(59.6, 61.9, 1.2, 0x3a3a40); e.garabato(60, 61.5, 1.02, 0x3a3a40)
})

export const fachadasLinaresOeste = {
  casaVerdeLinM, casaVerdeQuiebroLinM, balconVerdeLinM, viseraLinM, rojaLinM, encofradoLinM, duraznoLinM, blancaLinM,
}
