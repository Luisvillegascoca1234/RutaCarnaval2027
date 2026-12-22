import { cal, medido, tinte } from './piezasAyacuchoMercado'
import { bloques, caido, mitra, ola, rejaTijera, tigo, viva } from './piezasCocW'
import { rejaHorizontal, ventanaMarco } from './piezasCamachoMercado'
import { babyChaflan, babyCochabamba } from './esquinasCocW'

// Cochabamba, acera norte: s son metros desde Petot, mirando desde la calle.
// Alzado rectificado de julio de 2015.
const babyFolliesCocW = medido(81.4, 93.8, babyCochabamba)
const babyOchavaCocW = medido(0, 3.2, babyChaflan)

// --- Edificio de ladrillo de Pollos Criss -------------------------------------
const ladrillo = 0xbb7d66, claro = 0xf0c0a8, vuelo = .8, verde = 0x86bd62, morado = 0x5b4a78, blanco = 0xeceae6, losa = 0xb9aa98
// Bajo pintado: pie blanco, banda verde y remate morado, en ondas.
const olas = (e, a, b, f = 0) => {
  e.pano(a, b, .05, 2.95, verde); ola(e, a, b, .05, (s) => 1.15 + Math.sin(s * .75 + f) * .38, blanco); ola(e, a, b, .05, (s) => .22 + Math.sin(s * .9 + f + 2) * .16, verde, .016)
  for (const [y, c, d] of [[-.07, blanco, .015], [0, morado, .018]]) for (let i = 0; i < 14; i++) { const p = a + (b - a) * i / 14, q = a + (b - a) * (i + 1) / 14, h = (s) => 2.68 + y + Math.sin(s * .8 + f + 1) * .2; e.cara([[p, h(p), d], [q, h(q), d], [q, 2.96, d], [p, 2.96, d]], c) }
}
const pisosLadrillo = (e, a, b, ia, ib, ventanas, altos) => {
  for (const [y0, y1] of altos) { mitra(e, a, b, y0, y1, vuelo, ladrillo, ia, ib); mitra(e, a, b, y0 - .02, y0 + .22, vuelo + .03, losa, ia, ib) }
  e.en(vuelo, (m) => { m.trama(a, b, altos[0][0] + .24, altos.at(-1)[1], claro, 'ladrillo', 1.7, 1.2, .006); for (const y of altos.slice(1)) m.caja(a, b, y[0] - .02, y[0] + .22, 0, .035, losa); for (const [s, t, y, h, n = 3] of ventanas) { m.ventana(s, t, y, y + h, 0x4f3a30, { hojas: n, cuadros: 2, tile: 'cortina' }); m.caja(s - .08, t + .08, y - .11, y - .01, 0, .1, losa) } })
}
const pollosCrissCocW = medido(3, 14.3, (e) => {
  olas(e, 3, 14.3); mitra(e, 3, 6.1, 8.35, 9.2, vuelo, ladrillo, 1, 0); mitra(e, 6.1, 14.3, 8.35, 10.95, vuelo, ladrillo, 0, 0)
  pisosLadrillo(e, 3, 14.3, 1, 0, [3.85, 6.6].flatMap((y) => [[3.7, 6, y - .05, 1.65], [6.75, 8.25, y + .1, 1.4, 2], [8.95, 9.95, y + .75, .7, 2], [11.5, 12.95, y + .05, 1.5, 2]]), [[2.95, 5.65], [5.65, 8.35]])
  e.en(vuelo, (m) => { m.trama(6.1, 14.3, 8.6, 10.95, claro, 'ladrillo', 1.7, 1.2, .006); m.trama(3, 6.1, 8.6, 9.2, claro, 'ladrillo', 1.7, .6, .006); m.caja(3, 14.3, 8.33, 8.57, 0, .035, losa); for (const [a, b, n] of [[6.75, 8.25, 2], [8.95, 9.95, 2], [11.5, 12.95, 2]]) m.ventana(a, b, n === 2 && a === 8.95 ? 9.75 : 9.3, 10.55, 0x4f3a30, { hojas: n, cuadros: 2, tile: 'cristal' }) })
  e.caja(6.1, 14.3, 10.93, 11.08, -.2, vuelo + .08, losa)
  for (const [a, b, h] of [[4.2, 6.6, 2.55], [10.6, 13.9, 2.45]]) { e.pano(a, b, .1, h, 0xa9aea6, .02, 'cortinaMetal'); rejaTijera(e, a, b, h) }
  e.pano(8.2, 9.25, 2.35, 2.85, 0xa3b4ba, .024, 'azulejos'); e.puerta(8.25, 9.2, 2.3, 0x8fae5c, { hojas: 1, marco: 0x7a9a50 }); e.medidor(7.6, 1.7); e.medidor(9.75, 1.7)
  e.rotulo(10.65, 13.05, 2.48, 3.08, 0xc8262b, [], .86); e.fino(() => { e.texto('POLLOS CRISS', 10.8, 12.9, 2.86, .27, 0xf3d64a, .88); e.texto('PORQUE EL VERDADERO SABOR YA TIENE UN NOMBRE', 10.75, 12.95, 2.6, .1, 0xf6f1e6, .88) })
})
const pollosOchavaCocW = medido(0, 4.2, (e) => {
  olas(e, 0, 4.2, 2); mitra(e, 0, 4.2, 8.35, 9.2, vuelo, ladrillo, 1, 1)
  pisosLadrillo(e, 0, 4.2, 1, 1, [3.85, 6.6].map((y) => [.3, 3.9, y - .05, 1.65, 4]), [[2.95, 5.65], [5.65, 8.35]]); e.en(vuelo, (m) => { m.trama(0, 4.2, 8.6, 9.2, claro, 'ladrillo', 1.7, .6, .006); m.caja(0, 4.2, 8.33, 8.57, 0, .035, losa) })
  e.pano(.75, 3.45, .1, 2.6, 0x6f8a5a, .02, 'cortinaMetal'); rejaTijera(e, .75, 3.45, 2.6); e.caja(.6, 3.6, .02, .1, 0, .35, 0x9f988c)
})

// Muro pintado de telefonía: ondas moradas y verdes con el logotipo cromado.
const muralVivaCocW = medido(14.3, 21.4, (e) => {
  const h = (s) => 4.55 + Math.sin((s - 14) * .72) * .32
  e.pano(14.3, 21.4, .05, 5.35, verde); ola(e, 14.3, 21.4, .05, (s) => 2.35 + Math.sin((s - 16.4) * .7) * .42, blanco, .0145); ola(e, 18.4, 21.4, .05, (s) => .25 + (s - 18.4) * .16, verde, .017)
  for (const [y, c, d] of [[-.09, blanco, .015], [0, morado, .018]]) for (let i = 0; i < 14; i++) { const p = 14.3 + i * .507, q = p + .507; e.cara([[p, h(p) + y, d], [q, h(q) + y, d], [q, 5.35, d], [p, 5.35, d]], c) }
  viva(e, 16, 18.6, 3.15, 3.85, 0xe6e6ea, 0x55565e, .2); e.base(() => e.g.ring(e.X(17.4), 4.12, .02, .05, .05, .06, 0xd3a04c, 14)); e.caja(14.25, 21.45, 5.32, 5.46, -.35, .3, 0x9b9a93); e.caja(14.3, 20.9, 5.18, 5.3, 0, .14, 0x5d4c66); e.caja(18.9, 20.7, 4.28, 4.36, 0, .1, 0x8fb878)
  e.pano(14.8, 17.3, .1, 2.7, 0xb4b9b2, .022, 'cortinaMetal'); rejaTijera(e, 14.8, 17.3, 2.7); e.marco(19.3, 20.35, .1, 3.8, .1, 0x5b2d2a, .06); e.puerta(19.3, 20.35, 2.4, 0x6a332e, { hojas: 2 }); e.pano(19.35, 20.3, 2.5, 3.75, 0x4b5a58, .03, 'cristal'); e.fino(() => { for (const y of [2.45, 3.1]) e.pano(19.3, 20.35, y, y + .06, 0x5b2d2a, .05); e.pano(19.79, 19.86, 2.5, 3.8, 0x5b2d2a, .05) })
  e.tubo(21.1, .1, 5.3, 0xe6e6e2, .13); caido(e, 20.2, .55, .5, .22, 0xc9c4b8, .02); caido(e, 18.4, 1.7, .3, .28, 0xb4cda6, .02); e.garabato(20.5, 21, 4.3, 0xe6e6e2)
})

// Portón granate del patio entre medianeras.
const portonGranateCocW = medido(21.4, 23.8, (e) => {
  e.cara([[21.4, .04, 0], [23.8, .04, 0], [23.8, .04, -9], [21.4, .04, -9]], 0x8b8171); e.caja(21.4, 23.8, 0, 3.2, -9.2, -9, 0xa8765c)
  for (const [a, b] of [[21.4, 21.58], [23.62, 23.8]]) e.caja(a, b, 0, 2.55, -.25, 0, 0xb5a893); e.caja(21.58, 23.62, .06, 2.4, -.1, -.03, 0x6b2b2e)
  e.en(-.025, (m) => m.fino(() => { for (let s = 21.65; s < 23.6; s += .14) m.caja(s, s + .05, .1, 2.36, 0, .03, 0x7d383a); m.pano(22.57, 22.63, .08, 2.4, 0x3d1719, .035); for (const y of [.5, 1.25, 2]) m.pano(21.6, 23.6, y, y + .05, 0x4d2022, .036) }))
})

// Edificio de ladrillo sobre bajo de azulejo celeste.
const azulejoCelesteCocW = medido(23.8, 31, (e) => {
  const V = .75
  const ladrillo = 0xb56f52
  e.trama(23.8, 31, .05, 3.3, 0x4a679b, 'azulejos', 1.6, 1.6, .012); e.pano(23.8, 31, 2.02, 2.12, 0xc9d6e4, .018); e.caja(23.8, 31, 3.3, 11.7, 0, V, ladrillo)
  e.cara([[23.8, 3.3, V], [31, 3.3, V], [31, 2.95, .05], [23.8, 2.95, .05]], 0xcfccc4)
  e.en(V, (m) => { m.trama(23.8, 31, 3.55, 11.7, claro, 'ladrillo', 1.7, 1.2, .006); for (let k = 0; k < 3; k++) { const y = 3.3 + k * 2.8; m.caja(23.8, 31, y, y + .24, 0, .04, 0xd9d6ce); m.ventana(24.15, 27, y + 1.36, y + 2.68, 0x5a3f38, { hojas: 4, tile: 'cristal' }); m.ventana(27.5, 30.7, y + 1.36, y + 2.68, 0x5a3f38, { hojas: 5, tile: 'cristal' }); m.caja(24.05, 30.8, y + 1.3, y + 1.4, 0, .08, losa) } })
  e.caja(23.75, 31.05, 11.7, 11.95, -.3, V + .08, 0xd9d6ce); e.baranda(24, 30.8, 11.95, .6, .7, 0x8d8a84)
  for (const [a, b] of [[25, 26.3], [27.9, 30]]) e.pano(a, b, 2.5, 2.92, 0x23282c, .024, 'cristal')
  e.puerta(25, 26.3, 2.4, 0xa88460, { hojas: 2, marco: 0x8d6a48 }); e.pano(27, 27.6, .9, 1.9, 0x8f8c84, .03, 'metal'); e.pano(27.85, 30.05, .05, 2.5, 0x4b2c1e, .02); e.pano(27.9, 30, .08, 2.45, 0x8a5535, .028)
  e.fino(() => { for (let k = 0; k < 10; k++) { const y = .12 + k * .22; e.linea(27.95, y, 28.92, Math.min(2.4, y + .55), .03, 0x5b3320, .036); e.linea(29.95, y, 28.98, Math.min(2.4, y + .55), .03, 0x5b3320, .036) } e.caja(28.92, 28.98, .1, 2.45, .02, .06, 0x4b2c1e) }); e.tubo(27.25, .1, 11.6, 0xe3e3df, V + .1)
})

// Pared larga azul de telefonía con puertas verdes y ventanas de reja.
const tigoLargaCocW = medido(31, 47.6, (e) => {
  e.pano(31, 47.6, .75, 4.35, 0x2343a2); e.trama(31, 47.6, .05, .78, 0x8b8273, 'piedra', 2.1, .9, .016); e.caja(31, 47.6, 4.28, 4.44, -.35, .2, 0x8a7a66); e.fino(() => { for (let s = 31.2; s < 47.6; s += .55) e.caja(s, s + .1, 4.16, 4.28, 0, .16, 0x6b5442) })
  for (const [a, b] of [[31.8, 32.75], [45, 46.3]]) { e.marco(a, b, .1, 2.15, .1, 0x1d3a86, .05); e.puerta(a, b, 2.15, 0x3f7a55, { hojas: b - a > 1 ? 2 : 1 }) }
  for (const [a, b, y] of [[34, 34.75, 1.1], [35.6, 36.55, 1.05], [38.9, 40.15, 1], [42.45, 43.55, 1]]) { e.caja(a - .08, b + .08, y - .12, y - .02, 0, .12, 0x2f52b0); e.ventana(a, b, y, y + 1, 0x5d5148, { hojas: 2 }); rejaHorizontal(e, a, b, y, y + 1, 0xd9d8d0) }
  tigo(e, 37.7, 2.85, 1.02, { globos: -1 }); tigo(e, 44.2, 2.95, .98, { globos: -1 }); for (const [s, y] of [[33.4, 1.2], [41.3, .95], [46.9, 1.3]]) caido(e, s, y, .45, .16, 0x5a6fae); e.garabato(41, 42.1, 1.6, 0xb9c4dc); e.medidor(33.3, 1.75)
})

// Casa rosada de dos plantas sobre bajo de bloque gris verdoso, n.º 1048.
const rosadaBloqueCocW = medido(47.6, 61.5, (e) => {
  const rosa = 0xd0b1a6, bloque = 0x8d9085, marco = 0xeceae4
  e.pano(47.6, 61.5, 3.4, 7.1, rosa); bloques(e, 47.6, 61.5, .05, 3.3, bloque, 0xc9cac2); e.caja(47.6, 61.5, 3.28, 3.42, 0, .1, 0xd9d3c8); e.caja(47.55, 61.55, 7.05, 7.28, -.3, .2, 0xb99a8e); e.pano(47.6, 61.5, 6.1, 6.16, tinte(rosa, .86), .018)
  for (const [a, b, n] of [[48.1, 49.8, 3], [50.3, 51.6, 2], [52.3, 53.4, 2], [55.2, 57, 3], [58.5, 61, 4]]) { e.ventana(a, b, 4.1, 5.15, marco, { hojas: n, tile: 'cortina' }); e.caja(a - .1, b + .1, 3.97, 4.08, 0, .13, 0xe4d2cb) }
  for (const [a, b] of [[48.2, 49.8], [50.5, 51.6], [55.9, 57.4]]) { e.marco(a, b, .1, 2.35, .08, 0xb9beb2, .05); e.persiana(a, b, 2.35, 0xa3a8a4) }
  e.puerta(52.5, 53.5, 2.4, 0xe3e2dc, { hojas: 1, marco: 0xbfc0ba, montante: .35 }); e.puerta(58.7, 61.3, 2.6, 0xe5e4df, { hojas: 4, marco: 0xb9bab4, montante: .45 }); e.numero(58.2, 2.2, '1048'); e.garaje(60, 1.6)
  e.medidor(57.8, 1.85); e.medidor(57.8, 1.4); e.tubo(58.05, 3.4, 7, 0xe6e4df, .12); e.garabato(54, 55.4, 1.3, 0x4a5a56)
})

// Casa amarilla de tejado bajo y zócalo verde azulado.
const amarillaTejaCocW = medido(61.5, 71.7, (e) => {
  const muro = 0xe0c47c
  e.tejado({ tipo: 'teja', sube: 1.5, vuelo: .55, color: 0xa58068, hastial: 0xc9ad72 }, 3.92); e.caja(61.5, 71.7, 3.72, 3.84, .42, .56, 0x9b3530); e.tubo(71.4, .1, 3.75, 0x9b3530, .12); e.caja(61.5, 71.7, 3.45, 3.6, 0, .1, tinte(muro, 1.06))
  e.pano(61.5, 71.7, .05, .62, 0x3f8078, .018); e.pano(61.5, 71.7, .62, .67, 0x2d5f5a, .02); e.marco(66.6, 68, 1.55, 2.55, .12, 0xeadfae, .05, true); e.ventana(66.6, 68, 1.55, 2.55, 0x7a4a30, { hojas: 3, reja: 0x5a3a2a })
  e.marco(63.2, 64.4, .1, 2.45, .12, 0xeadfae, .05); e.puerta(63.2, 64.4, 2.45, 0x7a4a30, { hojas: 2 }); e.medidor(65.4, 1.7); caido(e, 69.6, 1.1, .7, .35, 0xcbb07c); caido(e, 62.2, 2.9, .4, .3, 0xd2b878)
})

// Casa crema de puerta y reja rojas, bajo teja.
const cremaRojaCocW = medido(71.7, 81.4, (e) => {
  const muro = 0xe6d9b8
  e.tejado({ tipo: 'teja', sube: 1.55, vuelo: .55, color: 0xa07a64, hastial: 0xcdbd98 }, 4.32); e.caja(71.7, 81.4, 3.85, 4, 0, .1, tinte(muro, .92)); e.zocalo(.46, 0x93918a, 'cemento', 71.7, 81.4)
  e.marco(72.1, 73.4, .1, 2.65, .16, cal, .07); e.puerta(72.1, 73.4, 2.65, 0xa8322c, { hojas: 2, marco: 0x7a2420, montante: .45 }); e.medidor(73.95, 1.7); ventanaMarco(e, 77.6, 78.65, .75, 2.45, 0xa8322c, cal, { reja: 0xa8322c, hojas: 2 })
  caido(e, 75.6, .8, .8, .28, 0xcdbf9f); caido(e, 80.4, 3.2, .5, .4, 0xd6c8a6); e.garabato(74.9, 76.4, 1.5, 0x3a3f46); e.garabato(79.4, 80.8, 1.45, 0x5a6470)
})

export const fachadasCochabambaNorteCocW = {
  pollosCrissCocW, pollosOchavaCocW, muralVivaCocW, portonGranateCocW, azulejoCelesteCocW, tigoLargaCocW, rosadaBloqueCocW, amarillaTejaCocW, cremaRojaCocW, babyFolliesCocW, babyOchavaCocW,
}
