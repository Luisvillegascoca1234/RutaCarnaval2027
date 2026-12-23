import { cal, hierro, medido, tinte } from './piezasAyacuchoMercado'
import { faldones, tigo } from './piezasCocW'
import { tapia } from './piezasCamachoMercado'
import { mata } from './fachadasMurguiaColegios'
import { adobes, ladrillo, litigio, manchas, pie, planchas, portada, verjaCorrida, zocaloJunta } from './piezasBalS'
import { altoLitigio, muroTigo, revoqueViejo, tejadoLitigio, tejadoTigo } from './fachadasBallivianAldana'

// Presidente Montes entre la prolongación de Aldana y Ballivián. s son metros
// de izquierda a derecha mirando desde la calle: de norte a sur en la acera
// este y de sur a norte en la oeste. Alzados de agosto de 2015.
const teja = 0xa97e64, barro = 0xab957a

// --- Acera este --------------------------------------------------------------------
const azulTigoMontesBalS = medido(0, 4.2, (e) => { muroTigo(e, 0, 4.2); tigo(e, 2.45, 2.85, .82, { globos: -1 }); faldones(e, 'izq', tejadoTigo); e.garabato(.5, 1.9, 1.55, 0xc9c8b4); e.garabato(2.2, 3.3, 1.3, 0xc9c8b4) })

// Casa de adobe más alta, con ventana chica y puerta entre jambas de ladrillo.
const adobeRollizosBalS = medido(4.2, 9.6, (e) => {
  e.tejado({ tipo: 'teja', sube: 1.5, vuelo: .65, color: teja, hastial: 0x9b8468 }, 6.15); e.fino(() => { for (let s = 4.4; s < 9.6; s += .5) e.caja(s, s + .1, 5.86, 5.98, 0, .55, 0x6d5339) }); e.laja(4.2, 8.1, .02, 1.45, 0x9b8b74, 0x857762, .025); e.pano(4.2, 9.6, 5.1, 5.75, 0xa08b6e, .012)
  e.marco(4.5, 5.35, 2.5, 3.35, .07, 0x8a734f, .05, true); e.ventana(4.5, 5.35, 2.5, 3.35, 0x7d6644, { hojas: 2 }); for (const s of [7.75, 9.05]) { e.caja(s, s + .3, 0, 2.95, 0, .05, 0xb07a5c); e.fino(() => { for (let y = .1; y < 2.9; y += .12) e.pano(s, s + .3, y, y + .02, 0x7d5642, .056) }) }
  e.pano(8.05, 9.05, .1, 2.9, 0x261f1a, .016); e.vano('tablas', 8.1, 9, .1, 2.55, 0x6d5138, { hojas: 2 }); manchas(e, [[6.8, 3.6, .8, .5, 0xb5a07f], [5.3, 1.9, .7, .3, 0xa3906f]])
})

// Casa gris de adobe, con una puerta encalada y otra de portada clásica.
const adobePortadaBalS = medido(9.6, 16.4, (e) => {
  const muro = 0x9f978b
  e.tejado({ tipo: 'chapa', sube: .5, vuelo: .4, color: 0x7d7468, hastial: muro }, 4); e.cara([[9.6, 4, -2.2], [13.2, 4, -2.2], [13.2, 4.3, -2.2], [9.6, 5.2, -2.2]], 0xa98f72); e.laja(9.6, 16.4, .02, .5, 0x9a8f80, 0x837a6c, .02)
  e.marco(10.55, 11.2, .1, 1.95, .28, cal, .05); e.puerta(10.55, 11.2, 1.95, 0x6b2a2c, { hojas: 1 }); portada(e, 12.85, 14, 2.95, 0xd3cdbf, { t: .36, d: .12 }); e.pano(12.85, 14, .2, 2.9, 0x2b211b, .016); e.vano('tablas', 12.85, 13.4, .2, 2.6, 0x6b4330, { hojas: 1 }); e.fino(() => { for (let s = 13.45; s < 14; s += .11) e.pano(s, s + .035, .2, 2.6, 0x8b3b3b, .06); for (const y of [.9, 1.7, 2.5]) e.pano(13.4, 14, y, y + .04, 0x8b3b3b, .062) })
  e.caja(11.7, 12, .4, 1, .02, .07, 0x3a3a38); e.pano(11.74, 11.96, .45, .95, 0xb9b4a8, .075); manchas(e, [[10.1, 3.1, .4, .5, 0x8f8578], [15.4, 2.4, .7, .7, 0xaaa296]]); e.garabato(14.7, 15.7, 1.4, 0x6d6a66)
})

// Casa blanca de dos cuerpos con franjas y hastial de color rojo teja.
const rojiblancaBalS = medido(16.4, 23.8, (e) => {
  const rojo = 0xb5514a, blanco = 0xeceae4, laja = 0x857c6c
  e.caja(16.4, 20.4, 0, 6.6, -7, 0, blanco); e.caja(20.4, 23.8, 0, 4.1, -7, 0, blanco); e.cara([[20.4, 4.1, .004], [23.8, 4.1, .004], [22.1, 6.15, .004], [22.1, 6.15, .004]], rojo); e.cara([[20.4, 4.1, -7], [23.8, 4.1, -7], [22.1, 6.15, -7], [22.1, 6.15, -7]], blanco)
  for (const [p, y] of [[20.2, 3.9], [24, 3.9]]) { e.cara([[p, y, .5], [22.1, 6.3, .5], [22.1, 6.3, -7.2], [p, y, -7.2]], 0x9aa8a4); e.cara([[p, y - .28, .51], [22.1, 6, .51], [22.1, 6.34, .51], [p, y + .04, .51]], rojo); e.cara([[p, y - .04, 0], [22.1, 6.24, 0], [22.1, 6.24, .5], [p, y - .04, .5]], tinte(rojo, .75)) }
  e.caja(16.3, 20.4, 6.5, 6.72, -.3, .12, rojo); e.caja(16.4, 20.4, 2.95, 3.35, 0, .1, rojo); e.caja(16.4, 16.62, 0, 6.5, 0, .06, rojo); e.caja(20.4, 23.8, 2.45, 2.7, 0, .16, rojo); for (const s of [20.4, 23.55]) e.caja(s, s + .25, 0, 4, 0, .12, rojo)
  for (const [a, b, y0, y1] of [[16.8, 18.4, 3.45, 4.1], [20.75, 23.45, 2.72, 3.3], [16.8, 17.95, .35, 1.1], [21, 22.4, .1, .75]]) e.laja(a, b, y0, y1, laja, 0x5a5348, .03)
  for (const [a, b, y0, y1] of [[16.85, 18.35, 4.15, 5.5], [21.2, 22.95, 3.4, 4.75]]) { e.ventana(a, b, y0, y1, rojo, { hojas: 3, tile: 'visillo' }); e.fino(() => { for (const [p, q] of [[a, a + .4], [b - .4, b]]) for (let y = y0 + .1; y < y1; y += .2) e.pano(p, q, y, y + .07, rojo, .13) }) }
  const reja = (a, b, y0, y1) => e.fino(() => { for (let s = a; s <= b; s += .16) e.pano(s, s + .03, y0, y1, rojo, .15); for (let y = y0; y <= y1; y += .4) e.pano(a, b, y, y + .04, rojo, .152); e.linea(a, y0, (a + b) / 2, y1, .04, rojo, .155); e.linea(b, y0, (a + b) / 2, y1, .04, rojo, .155) })
  e.ventana(16.85, 17.9, 1.25, 2.4, rojo, { hojas: 2 }); reja(16.8, 17.95, 1.2, 2.45); e.pano(18.5, 20.2, .1, 2.65, 0x2d2b2b, .016); reja(18.5, 20.2, .1, 2.65); e.ventana(21, 22.4, .85, 2.05, rojo, { hojas: 2 }); reja(20.95, 22.45, .8, 2.1); e.puerta(22.65, 23.5, 2.1, 0xe5e7e2, { hojas: 1, marco: 0xc9cbc4 }); e.pano(16.4, 23.8, .02, .12, 0xc08a88, .02); e.medidor(18.2, 1.8)
})

// Casona rosada de arcos encalados, pilastras estriadas y cornisa corrida.
const casonaArcosBalS = medido(23.8, 41.3, (e) => {
  const rosa = 0xb3646a, yeso = 0xe6e3dc, verde = 0x3f4f50
  e.pano(23.8, 41.3, .05, 6.4, rosa, .008)
  e.caja(23.8, 41.3, 5.05, 5.3, 0, .2, yeso); e.caja(23.8, 41.3, 5.75, 6.3, 0, .16, yeso); e.caja(23.75, 41.35, 6.3, 6.5, 0, .3, tinte(yeso, .96)); e.tejado({ tipo: 'teja', sube: 1.5, vuelo: .6, color: 0xa98670, hastial: 0xb98a80 }, 6.75); e.caja(23.8, 41.3, 6.48, 6.7, 0, .12, yeso)
  for (const s of [23.8, 28, 31.6, 36, 40.6]) { e.caja(s, s + .62, .05, 6.3, 0, .1, yeso); e.fino(() => { for (const k of [.14, .28, .42]) e.pano(s + k, s + k + .05, .95, 5, tinte(yeso, .8), .106) }); e.caja(s - .04, s + .66, 5, 5.34, 0, .25, yeso) }
  e.caja(29.9, 41.3, .02, .92, 0, .06, verde); e.caja(29.9, 41.3, .92, 1.15, 0, .14, yeso); for (const [a, b] of [[23.8, 24.4], [26.7, 28.6]]) e.caja(a, b, .02, 1.1, 0, .13, verde)
  const arco = (a, b, y, h) => { e.arco(a, b, y, h, { rim: .3, marco: yeso, reja: hierro, arranque: y + (h - y) * .55 }); e.caja(a - .4, b + .4, y - .1, y, 0, .16, yeso) }
  arco(24.75, 26.3, 3.3, 4.75); arco(28.75, 30, 3.3, 4.75); e.caja(24.4, 30.6, 2.85, 3.15, 0, .22, yeso)
  for (const [a, b] of [[33.35, 34.65], [37.35, 38.65]]) { arco(a, b, 2.15, 4.55); e.caja(a - .3, a, 1.15, 2.2, 0, .12, yeso); e.caja(b, b + .3, 1.15, 2.2, 0, .12, yeso); e.pano(a, b, 1.15, 2.05, 0x8a4a50, .02); e.base(() => { const { g, X } = e; for (let k = 0; k < 5; k++) { const x = X(a + (b - a) * (k + .5) / 5); g.round(x, 1.2, 1.6, .06, .05, yeso, .1, 7); g.round(x, 1.6, 2.02, .06, .1, yeso, .05, 7) } }); e.caja(a - .02, b + .02, 2.02, 2.15, 0, .14, yeso) }
  e.pano(24.45, 26.65, .1, 2.8, 0x5d6a70, .024, 'metal'); e.fino(() => { for (let k = 0; k < 7; k++) { const y = .3 + k * .32; for (const [p, q] of [[24.5, 25.5], [25.6, 26.6]]) { e.linea(p, y, q, Math.min(2.7, y + .8), .03, 0x7f8c92, .036); e.linea(q, y, p, Math.min(2.7, y + .8), .03, 0x7f8c92, .037) } } e.pano(25.52, 25.58, .1, 2.8, 0x3f4a50, .04) })
  e.pano(28.65, 30.6, .1, 2.75, 0x4d2528, .024); e.fino(() => { for (let s = 28.7; s < 30.5; s += .48) for (const [y, h] of [[.3, .7], [1.2, 1.3]]) e.marco(s + .05, s + .4, y, y + h, .04, 0x7a4040, .05, true) })
})

// Casa blanca retirada tras un jardín con reja oscura.
const jardinRejaBalS = medido(41.3, 52.6, (e) => {
  const muro = 0xe3e1da, F = -4.2
  e.caja(43.2, 49, 0, 2.95, -9, F, muro); e.caja(43, 49.2, 2.95, 3.1, -9.2, F + .5, 0x4a4643); e.caja(49, 52.6, 0, 3, -9, F + 1.2, 0xc9c3b6); e.caja(41.3, 43.2, 0, 2.7, -8, F + 1.6, 0xb5a68f); e.cara([[41.2, 2.6, F + 2], [43.4, 2.6, F + 2], [43.4, 3.5, F - 2], [41.2, 3.5, F - 2]], 0xb9aba0)
  e.en(F, (m) => { for (const [a, b] of [[43.9, 45.4], [46, 47.4]]) m.ventana(a, b, 1.4, 2.35, 0x3a3634, { hojas: 3, tile: 'cristal' }); m.puerta(47.8, 48.6, 2.4, 0x4d3029, { hojas: 1 }); m.pano(45.45, 45.95, 1.3, 2.3, 0xf2f1ec, .02) }); e.en(F + 1.2, (m) => { m.pano(49.3, 51.2, .1, 2.6, 0x7d4a38, .02, 'cochera') })
  e.cara([[41.3, .04, 0], [52.6, .04, 0], [52.6, .04, F], [41.3, .04, F]], 0x9b9688); e.laja(43.2, 48.9, .05, .55, 0x8f7f6b, 0x6d6152, .02); tapia(e, 43, 49.2, .5, 0x9b6250); verjaCorrida(e, 41.4, 49.2, .55, 1.95, 0x3d3a3a, -.16, .15); for (const s of [41.4, 43, 46, 49.2]) pie(e, s, 0, 2, -.17, 0x3d3a3a, .04); pie(e, 52.5, 0, 2.7, -.1, 0xbdb5a6, .1)
  for (const s of [44, 45.7, 47.4, 48.5]) mata(e.g, e.detalle, e.X(s), .45, -.9, .42, .75)
})

// Casa alta de adobe con viga de rollizos y puerta sobre peldaños.
const adobeVigaBalS = medido(52.6, 63.4, (e) => {
  adobes(e, 52.6, 63.4, 5.1, 6.15, 0xb0936f, .012); e.caja(52.6, 63.4, 6.08, 6.22, -5, .05, 0x9a7e60); e.caja(52.5, 63.5, 4.92, 5.08, 0, .16, 0x7d6347); e.fino(() => { for (let s = 53.4; s < 63; s += 1.12) e.caja(s, s + .12, 4.7, 4.86, 0, .55, 0x6d5339) })
  e.laja(52.6, 63.4, .02, .85, 0x9a8d79, 0x857962, .03); e.marco(56.7, 58, .55, 3.35, .1, 0x8f7c60, .05); e.pano(56.7, 58, .55, 3.35, 0x2a221c, .016); e.vano('tablas', 56.75, 57.95, .55, 2.85, 0x6d463a, { hojas: 2 }); e.caja(56.5, 58.3, .02, .3, 0, .5, 0xa79c88); e.caja(56.6, 58.2, .3, .55, 0, .28, 0xa79c88)
  e.ventana(62.05, 63.15, 2.1, 3.7, 0x8a8172, { hojas: 2 }); e.fino(() => { for (let s = 62.1; s < 63.15; s += .15) e.pano(s, s + .025, 2.05, 3.75, 0x5d5a50, .15) }); manchas(e, [[54.2, 3.4, 1, .7, 0xb9a488], [60.2, 3.9, 1.1, .5, 0xa08a6d], [59.4, 1.8, .8, .5, 0xb5a289]]); e.garabato(59, 60.6, 2.1, 0x8f8b84); e.garabato(60.9, 61.8, 1.7, 0x8f8b84)
})

// Tapia larga de adobe con coronación de tejas y puerta granate.
const tapiaMontesBalS = medido(63.4, 74, (e) => {
  e.caja(63.4, 74, 3.98, 4.06, -5, -.02, 0x8f7f68); e.laja(63.4, 69.4, .02, .5, 0x97896f, 0x82755f, .03); manchas(e, [[66.8, 2.4, 1.2, .8, 0x94806a], [68.6, 3.4, .6, .6, 0x8b7660], [65.6, 1.5, .7, .5, 0xbba890]]); e.pano(69.4, 74, .02, 4.05, 0xb0aaa0, .016); e.pano(69.4, 74, .02, .7, 0x9b958a, .02)
  e.cara([[63.4, 4.05, .22], [74, 4.05, .22], [74, 4.35, -.2], [63.4, 4.35, -.2]], teja); e.fino(() => { for (let s = 63.6; s < 74; s += .3) e.caja(s, s + .16, 4, 4.12, .05, .26, tinte(teja, 1.06)) })
  e.marco(63.75, 64.75, .5, 3.05, .08, 0x8b7a62, .05); e.puerta(63.75, 64.75, 3, 0x74353a, { y0: .5, hojas: 1 }); e.caja(63.6, 65, .02, .26, 0, .45, 0xa79c88); e.caja(63.65, 64.9, .26, .5, 0, .24, 0xa79c88); e.garabato(69.8, 70.6, 1.9, 0x4f8fa6); e.garabato(72, 73.4, 2.3, 0x5a8296); e.garabato(70.9, 71.7, 2.1, 0x4a4f55)
})
const tapiaBajaBalS = medido(74, 76.9, (e) => { adobes(e, 74, 76.9, .4, 2.85, 0xa38a6d); e.caja(74, 76.9, 2.85, 2.98, -5, .08, 0x9a5f48); e.laja(74, 76.9, .02, .4, 0x97896f, 0x82755f, .02); e.pano(75, 75.55, .75, 1.6, 0x4a4643, .03); e.fino(() => { for (let k = 0; k < 4; k++) e.pano(75.05 + k * .13, 75.09 + k * .13, .8, 1.55, 0xb9b4a8, .036) }); e.garabato(74.3, 74.8, 1.6, 0x6d8a9a); mata(e.g, e.detalle, e.X(76.4), 2.85, -.5, .3, .45) })

// Esquina de Ballivián: planta alta anaranjada sobre gravilla y piedra careada.
export const corteBallivian = 2.6
const naranja = 0xcf7450, blanco = 0xebe8e0, altoNaranja = 6.2
const base = (e, a, b) => { e.trama(a, b, 1.05, 2.9, 0xcdc1ab, 'cemento', 1.4, 1.4, .01); zocaloJunta(e, a, b, .05, 1.05, 0x9d9382); e.pano(a, b, 2.9, altoNaranja, naranja, .008) }
const tejas = (e, a, b, y = altoNaranja) => { e.cara([[a, y - .05, .4], [b, y - .05, .4], [b, y + .5, -1.4], [a, y + .5, -1.4]], teja); e.caja(a, b, y - .2, y - .05, 0, .3, blanco); e.fino(() => { for (let s = a + .1; s < b; s += .27) e.caja(s, s + .15, y - .1, y + .03, .1, .44, tinte(teja, 1.06)) }) }
const naranjaMontesBalS = medido(76.9, 82.6, (e) => {
  base(e, 76.9, 82.6); tejas(e, 76.8, 82.8); e.cara([[76.9, 6.15, 0], [76.9, 6.15, -7], [76.9, 6.7, -1.4], [76.9, 6.7, -1.4]], naranja); e.ventana(77.35, 78.65, 1.65, 2.55, 0xf0efe9, { hojas: 3, cuadros: 2, tile: 'visillo' }); e.caja(77.25, 78.75, 1.53, 1.63, 0, .1, blanco)
  e.marco(79.25, 80.05, .35, 2.55, .08, blanco, .06); e.puerta(79.25, 80.05, 2.55, 0x6b3a30, { y0: .35, hojas: 1 }); e.caja(79.1, 80.2, .02, .35, 0, .55, 0xb0a898)
  // Mirador con tejaroz blanco y remate de teja.
  e.caja(78.9, 81, 3.75, 3.88, 0, .5, blanco); e.caja(79, 80.9, 3.88, 4.75, 0, .4, blanco); e.en(.41, (m) => m.ventana(79.1, 80.8, 3.92, 4.72, 0xf0efe9, { hojas: 4, cuadros: 2, tile: 'cortina' })); e.cara([[78.7, 5, .75], [81.2, 5, .75], [80.8, 5.6, .02], [79.1, 5.6, .02]], blanco); e.caja(78.7, 81.2, 4.8, 5, 0, .75, blanco); for (const [p, q] of [[78.7, 79.1], [81.2, 80.8]]) e.cara([[p, 5, .75], [p, 5, 0], [q, 5.6, 0], [q, 5.6, .02]], tinte(blanco, .9)); e.fino(() => { for (let s = 79.15; s < 80.8; s += .25) e.caja(s, s + .14, 5.56, 5.68, 0, .16, teja) })
})
const naranjaOchavaBalS = medido(0, 3.7, (e) => {
  base(e, 0, 3.7); tejas(e, -.15, 3.85); e.ventana(.35, 2.75, 3.95, 5.1, 0xf0efe9, { hojas: 4, cuadros: 3, tile: 'cortina' }); e.caja(.2, 2.9, 3.8, 3.93, 0, .16, blanco); e.caja(.25, 2.85, 5.12, 5.25, 0, .3, blanco)
  e.marco(.65, 1.75, .25, 2.5, .11, blanco, .06); e.puerta(.65, 1.75, 2.5, 0x5b2f22, { y0: .25, hojas: 2 }); e.caja(.5, 1.9, .02, .25, 0, .45, 0xb0a898); e.pano(2.05, 2.3, 2.6, 2.75, 0x8f9a8a, .03)
})
export const naranjaBallivian = (e, a, b) => {
  base(e, a, b); e.caja(a, a + 1.9, 4.3, altoNaranja, -5, 0, naranja); tejas(e, a - .15, a + 1.95); e.caja(b - 2.1, b, 4.3, 5, -5, 0, naranja); e.caja(b - 2.15, b, 4.95, 5.08, -5, .08, tinte(naranja, .9))
  e.cara([[a + 1.9, 4.3, .25], [b - 2.1, 4.3, .25], [b - 2.1, 4.75, -1.2], [a + 1.9, 4.75, -1.2]], teja); e.fino(() => { for (let s = a + 2; s < b - 2.1; s += .27) e.caja(s, s + .15, 4.25, 4.38, .05, .28, tinte(teja, 1.06)) })
}

// --- Acera oeste -------------------------------------------------------------------
// Estructura de hormigón de ocho losas, cerrada a ras de calle con planchas.
const esqueletoMontesBalS = medido(0, 15.4, (e) => {
  const gris = 0x9f978a, fondo = -12, pisos = 7, y0 = 4.6, piso = 2.95, zinc = [0x9ea5a5, 0x8f9797, 0xa9a59a, 0x9a9f9e, 0x8a6a58, 0xa5abaa]
  for (let k = 0; k <= pisos; k++) { const y = y0 + k * piso; e.caja(0, 15.4, y - .22, y, fondo, k % 2 ? .95 : k ? .35 : -.2, gris); e.base(() => { const f = y - .235, q = k % 2 ? .9 : .3; e.cara([[.1, f, fondo], [15.3, f, fondo], [15.3, f, q], [.1, f, q]], 0xd3cec1) }); if (k) e.fino(() => { for (let s = .3; s < 15.3; s += 2.4) e.caja(s, s + .22, y - .5, y - .22, -11.8, k % 2 ? .8 : .25, tinte(gris, .86)) }); if (k) { e.caja(0, 15.4, y - .5, y - .2, -.35, -.05, tinte(gris, .92)); if (k < pisos) e.caja(3 + (k % 3) * 1.5, 7.4 + (k % 3) * 1.5, y - .1, y + .4, .2, 1.15, tinte(gris, 1.06)) } }
  for (const s of [.5, 5.2, 9.9, 14.9]) for (const d of [-.3, -6, -11.6]) e.caja(s - .24, s + .24, 0, y0 + pisos * piso, d - .24, d + .1, tinte(gris, d < -1 ? .72 : .97))
  e.caja(5.2, 15.2, 0, y0 + pisos * piso, fondo - .15, fondo, 0x8f7565); e.derecha(15.4, 12, 0, (m) => { adobes(m, 0, 12, y0, y0 + pisos * piso, 0xa8968a, .02, .42); for (let k = 0; k < pisos; k++) for (const [a, b] of [[2.2, 4], [7.6, 9.4]]) m.pano(a, b, y0 + k * piso + 1.3, y0 + k * piso + 1.95, 0x55504b, .036); for (const p of [0, 5.6, 11.5]) m.pano(p, p + .5, y0, y0 + pisos * piso, gris, .032); for (let k = 0; k <= pisos; k++) m.pano(0, 12, y0 + k * piso - .22, y0 + k * piso, gris, .03) }); e.caja(4.4, 9.6, 3.55, 4.15, -.2, .25, gris)
  let s = 0; const hojas = []; for (let k = 0; s < 15.3; k++) { const w = Math.min(15.4 - s, .85 + (k * 37 % 5) * .13); hojas.push([w, 2.7 + (k * 53 % 7) * .14, zinc[k * 7 % 6]]); s += w } planchas(e, 0, .05, hojas); planchas(e, 5.6, 2.6, [[1, 3.7, zinc[0]], [1.4, 3.5, zinc[1]], [1.1, 3.65, zinc[3]], [.8, 3.6, zinc[4]], [1.7, 3.4, zinc[2]]], .06)
  e.cara([[12.4, .05, .1], [13.3, .05, .1], [13.5, 2, .1], [12.6, 2, .1]], 0x9a9286)
})

// Muro de ladrillo levantado sobre el corte de roca del cerro.
const ladrilloRocaBalS = medido(15.4, 23, (e) => {
  const perfil = (s) => 4.35 - Math.abs(s - 18.6) * .22 + Math.sin(s * 2.3) * .16
  e.caja(15.4, 23, 0, 6, -5, -.3, 0xa88570); adobes(e, 15.4, 23, 3, 6, 0xa88570, -.28, .16); e.caja(15.4, 17, 6, 7.9, -5, -.3, 0xa88570); adobes(e, 15.4, 17, 6, 7.9, 0xa88570, -.28, .16); e.caja(15.4, 23, 5.95, 6.1, -5, -.22, 0xa29a8e)
  // Frente rocoso: estratos tendidos, con repisas y grietas en sombra.
  e.base(() => {
    const r = e.g.r, n = 24, m = 10, tierra = [0x8d7a63, 0x94826b, 0x857259, 0x9b8a73, 0x7c6a54]
    const capa = Array.from({ length: m }, (_, j) => [tierra[j * 3 % 5], (j % 3 === 1 ? .16 : 0) + r() * .1])
    const P = Array.from({ length: m + 1 }, (_, j) => Array.from({ length: n + 1 }, (_, i) => {
      const s = 15.4 + 7.6 * i / n, f = j / m, borde = i && i < n && j && j < m
      return [s + (borde ? (r() - .5) * .16 : 0), perfil(s) * f + (borde ? Math.sin(s * .9 + 1) * .13 + (r() - .5) * .12 : 0),
        j === m || !i || i === n ? -.27 : .3 - f * .34 + capa[j][1] + Math.sin(s * 1.7 + j * .5) * .09 + (r() - .5) * .09]
    }))
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      const [a, b, c, d] = [P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i]], hondo = (a[2] + b[2] - c[2] - d[2]) / 2
      const t = tinte(capa[j][0], .95 + r() * .1 - Math.max(-.16, Math.min(.16, -hondo * .9)))
      e.cara([a, b, c, c], t); e.cara([a, c, d, d], tinte(t, .97))
    }
  })
  // Casa crema de la ladera, asomada por encima del muro.
  e.caja(16.6, 20.6, 5.5, 8.4, -9.5, -6, 0xb9b0a0); e.caja(20.6, 23, 5.5, 9, -9.5, -6.2, 0xd9cba4); e.en(-6.15, (g) => { for (const y of [6.3, 7.8]) g.ventana(21, 22.7, y, y + .85, 0x6d8aa0, { hojas: 3, tile: 'cristal' }) }); e.en(-5.98, (g) => g.pano(17, 20.2, 6.7, 7.9, 0x6d665c, .02)); e.caja(16.4, 20.8, 9.6, 9.75, -10, -5.6, 0x9f988b); for (const s of [16.8, 20.4]) pie(e, s, 8.4, 9.6, -6, 0x9f988b, .1)
})

// Garaje de ladrillo con viga de hormigón, portón rojo y puerta de madera.
const garajeLadrilloBalS = medido(23, 32.2, (e) => {
  adobes(e, 23, 32.2, .05, 5.5, 0xa88570, .012, .16); e.caja(23, 32.2, 5.45, 5.6, -.35, .06, 0x9b7a68); e.caja(23, 32.2, 3.9, 4.12, 0, .05, 0xa79f94); manchas(e, [[24.4, .6, 1.2, .5, 0xa49a8c], [26.3, .35, .8, .3, 0x9b9184], [31.5, .9, .4, .7, 0xa49a8c]])
  e.caja(26.8, 30, 2.95, 3.2, 0, .07, 0xb0a899); e.pano(26.95, 29.9, .1, 2.95, 0x8a322e, .022); e.fino(() => { e.pano(28.4, 28.45, .1, 2.95, 0x4d1c1a, .034); for (const y of [1, 2.6]) e.pano(26.95, 29.9, y, y + .03, 0x5d2220, .033); for (const [s, y] of [[27.5, 1.9], [29.2, 1.5]]) e.pano(s, s + .14, y, y + .1, 0xc9c6bc, .035) }); e.marco(30.2, 31.25, .1, 2.95, .1, 0xa89f90, .05); e.puerta(30.2, 31.25, 2.95, 0x5a2b25, { hojas: 2, montante: .4 }); e.caja(30, 31.5, .02, .12, 0, .4, 0xaba497)
  for (const s of [25.3, 26]) { e.caja(s, s + .5, .75, 1.35, 0, .05, 0x5a5751); e.pano(s + .06, s + .44, .81, 1.29, 0x9b968b, .056) }; e.garabato(23.2, 24.6, 1.9, 0x3d3a38); e.garabato(24.8, 26, 1.75, 0x5d5751)
})

// Casa de cemento verdoso y gris, de cubierta a un agua, sobre pie rocoso.
const cementoAguaBalS = medido(32.2, 43.4, (e) => {
  const verdoso = 0xa39c8a, gris = 0x988e82, F = -7
  e.caja(32.2, 34.5, 0, 4.5, F, 0, verdoso); e.caja(32.2, 34.5, 4.45, 4.58, F, .06, 0x8b8375); e.caja(34.5, 37, 0, 7.2, F, 0, verdoso); ladrillo(e, 34.5, 37, 6.95, 7.2, .012); e.caja(37, 43.4, 0, 7.4, F, 0, gris)
  for (const d of [.004, F]) e.cara([[37, 7.35, d], [43.4, 7.35, d], [43.4, 7.55, d], [37, 8.7, d]], gris); e.cara([[37, 7.3, 0], [37, 7.3, F], [37, 8.7, F], [37, 8.7, 0]], tinte(gris, .92)); e.cara([[36.9, 8.8, .12], [43.5, 7.65, .12], [43.5, 7.65, F], [36.9, 8.8, F]], 0x8d8a84); e.cara([[36.9, 8.66, .121], [43.5, 7.5, .121], [43.5, 7.65, .121], [36.9, 8.8, .121]], 0x6d6a64); e.trama(37, 43.4, .6, 7.3, 0xb3a99c, 'cemento', 3, 3, .01)
  e.pano(33, 33.95, .1, 2.75, 0x2a2521, .016); e.puerta(33.05, 33.9, 2.6, 0x4a3a33, { hojas: 1 }); e.ventana(35.35, 36.4, 3.9, 5.05, 0x6d6253, { hojas: 2, cuadros: 2, tile: 'visillo' }); e.pano(35.45, 35.95, 3.95, 4.45, 0xe6e4dd, .13)
  e.marco(38.7, 41.4, 5.85, 6.9, .1, 0xb9ab8c, .06, true); e.ventana(38.7, 41.4, 5.85, 6.9, 0x5a4a3e, { hojas: 4, tile: 'cortina' }); e.fino(() => e.pano(38.75, 41.35, 5.9, 6.85, 0x3f55a0, .05, 'cortina')); e.marco(39.2, 41.3, 2.5, 3.6, .08, 0x7a6a55, .05, true); e.ventana(39.2, 41.3, 2.5, 3.6, 0x4d3a2e, { hojas: 3, tile: 'visillo' }); e.fino(() => { for (let s = 39.25; s < 41.3; s += .17) e.pano(s, s + .025, 2.5, 3.6, 0xc9c6bc, .15) })
  e.base(() => { const r = e.g.r; for (let s = 37; s < 43.2; s += .55) e.caja(s, s + .35 + r() * .35, 0, .5 + r() * .8, 0, .06 + r() * .22, tinte(0x9a7f62, .85 + r() * .3)) }); e.garabato(41.6, 43.2, 1.95, 0x4a4643); e.garabato(35.6, 36.4, 2.5, 0x55504a)
})

// Casa baja gris de dos puertas de madera, junto a un cuerpo de cubierta caída.
const grisDosPuertasBalS = medido(43.4, 56.5, (e) => {
  const muro = 0x958d80
  e.caja(43.4, 47.6, 3.9, 5.8, -6, 0, muro); e.cara([[43.4, 5.75, .004], [47.6, 5.75, .004], [47.2, 6.6, .004], [43.4, 5.9, .004]], muro); e.cara([[43.3, 5.95, .2], [47.3, 6.7, .2], [47.3, 6.7, -6], [43.3, 5.95, -6]], 0x8d8a84); e.cara([[47.6, 3.9, 0], [47.6, 3.9, -6], [47.4, 6.6, -6], [47.4, 6.6, 0]], tinte(muro, .9))
  e.caja(47.6, 56.5, 3.86, 4.02, -.4, .14, 0x8b8578); e.puerta(43.95, 45, 2.55, 0x5d3630, { hojas: 2 }); e.ventana(45.5, 47.2, 1.5, 3, 0x6d543c, { hojas: 3, cuadros: 2, tile: 'madera' }); e.caja(45.4, 47.3, 1.38, 1.48, 0, .1, 0x7d6347)
  for (const [a, b, y] of [[48.3, 49.8, 2.5], [50.9, 52.4, 2.75]]) { e.marco(a, b, .1, y, .1, 0x6d5540, .06); e.puerta(a, b, y, 0x4d3428, { hojas: 2, montante: .35 }) }
  for (const [s, y] of [[47.85, .55], [54.5, .35]]) { e.caja(s, s + .5, y, y + .65, 0, .05, 0xc9c5b8); e.fino(() => e.g.ring(e.X(s + .25), y + .32, .056, .1, .14, .05, 0x4a4843, 8)) } e.garabato(52.9, 53.9, .95, 0x3f7a80); e.tubo(47.65, .1, 3.8, 0x7d766a, .08); mata(e.g, e.detalle, e.X(52), 3.2, -5, 1.3, 2.4, 0x8d8068)
})

// Casa larga en litigio, de revoque blanquecino caído y cubierta de calamina.
const litigioLargaBalS = medido(56.5, 78, (e) => {
  const muro = 0xd6c7a6, tierra = 0x9a7d5e, alto = 3.8
  e.pano(56.5, 59.4, .05, 4.1, 0x9a8d7c, .012); e.caja(56.5, 59.4, 3.3, 4.7, -5, 0, 0x9a8d7c); e.caja(59.4, 60.5, 3.3, 4.6, -.7, -.1, 0xb5a58c)
  // Dos cubiertas de chapa a distinta altura, separadas por un machón.
  e.caja(59.4, 69.9, 3.2, alto + .05, -.4, 0, muro); const zinc = { tipo: 'chapa', sube: .95, vuelo: .5, color: 0xb9bcb8, hastial: barro }
  e.tejado({ ...zinc, parches: [[.55, .7, 0, .5, 0x8a6a58]] }, alto, 59.4, 69.9); e.tejado({ ...zinc, parches: [[.3, .42, .2, .9, 0x9a9f9e]] }, 3.35, 69.9, 78); e.caja(69.65, 70.1, 0, 4.4, -.5, .05, 0xab9a82); e.caja(69.65, 71.2, 3.3, 5.1, -3, -.8, 0xa58a70)
  // Medianera de adobe que quedó en pie detrás.
  for (const d of [-4.6, -5]) { e.cara([[59.6, 4, d], [76, 4, d], [74.6, 5, d], [59.6, 7.3, d]], 0x9a785e) } e.cara([[59.6, 7.3, -4.6], [74.6, 5, -4.6], [74.6, 5, -5], [59.6, 7.3, -5]], 0xb08e70); e.caja(59.4, 59.8, 3, 7.4, -5.1, -4.5, 0x8f7057); e.caja(75, 77.4, 4, 5.6, -5, -4.6, 0x9a785e)
  e.laja(59.4, 78, .02, .45, 0x8f8069, 0x7a6d59, .02); manchas(e, [[60.7, 1.6, 1, .5, tierra], [61, 2.7, .4, .3, tierra], [64.6, 1.1, 1, .35, tierra], [63.9, 2.2, .35, .3, tierra], [66.1, 1.6, .5, .5, tierra], [68.6, 1.8, .7, .8, tierra], [69.2, .9, .9, .5, 0x94806a], [70.5, 1.6, .4, .9, tierra], [74.4, 1, 1.5, .5, tierra], [73.4, 2, .35, .25, tierra], [76.7, 2.3, .7, .6, tierra], [77.4, 1, .5, .6, 0x94806a], [70.3, 2.7, .3, .3, 0xb9c0c0]])
  for (const [a, b, y, c] of [[61.9, 63.2, 2.75, 0x7a3434], [66.7, 67.7, 3, 0x2f6284], [71, 72.5, 2.75, 0x7d5544]]) { e.marco(a, b, .1, y, .12, 0x9a8a72, .05); e.pano(a, b, .1, y, 0x2d2520, .016); e.vano('tablas', a, b, .1, y - .35, c, { hojas: 2 }); e.pano(a + .05, b - .05, y - .28, y - .03, 0x8a9a94, .03, 'cristal') } e.pano(66.95, 67.45, 2.3, 2.85, 0xc9cfe0, .13)
  litigio(e, 63.6, 2.95, .85); litigio(e, 73.1, 2.95, 1); for (const s of [63.35, 72.8]) e.pano(s, s + .22, 2.72, 2.82, 0x55504a, .03); e.garabato(57, 58.7, 1.75, 0xc9c0ae); e.fino(() => { for (let s = 60; s < 77.5; s += 1.4) { const y = s < 69.9 ? alto : 3.35; e.caja(s, s + .09, y - .28, y - .17, 0, .42, 0x6d5339) } })
})
const litigioMontesBalS = medido(78, 86, (e) => {
  faldones(e, 'der', tejadoLitigio); revoqueViejo(e, 78, 86); e.caja(78, 78.3, 0, altoLitigio - .3, 0, .06, 0xb5a58c)
  e.marco(83.6, 85, 4.45, 5.5, .08, 0x7a6450, .05, true); e.ventana(83.6, 85, 4.45, 5.5, 0x5f7f86, { hojas: 3, cuadros: 2 }); e.marco(82.1, 84.4, 1.9, 3.35, .1, 0x7a6450, .05, true); e.ventana(82.1, 83, 1.9, 3.35, 0x5d5a48, { hojas: 2, cuadros: 3 }); e.pano(83, 84.4, 1.9, 3.35, 0x7d5a40, .04, 'madera'); litigio(e, 84.75, 3.35, .62); e.garabato(84.9, 85.8, 1.3, 0x5a5148); e.fino(() => e.pano(84.9, 85.5, 3.7, 3.85, 0x4a4643, .04))
})

export const fachadasBallivianMontes = {
  azulTigoMontesBalS, adobeRollizosBalS, adobePortadaBalS, rojiblancaBalS, casonaArcosBalS, jardinRejaBalS, adobeVigaBalS, tapiaMontesBalS, tapiaBajaBalS, naranjaMontesBalS, naranjaOchavaBalS,
  esqueletoMontesBalS, ladrilloRocaBalS, garajeLadrilloBalS, cementoAguaBalS, grisDosPuertasBalS, litigioLargaBalS, litigioMontesBalS,
}
