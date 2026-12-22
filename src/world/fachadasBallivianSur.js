import { cal, medido, tinte } from './piezasAyacuchoMercado'
import { rejaHorizontal, tejadillo, ventanaMarco } from './piezasCamachoMercado'
import { mata } from './fachadasMurguiaColegios'
import { ola } from './piezasCocW'
import { adobes, ladrillo, manchas, pie, tinaco, zocaloJunta } from './piezasBalS'
import { cornisaRoja, crema, fachadasBallivianPlata, rojo } from './fachadasBallivianPlata'
import { fachadasBallivianMontes, naranjaBallivian } from './fachadasBallivianMontes'
import { fachadasBallivianAldana } from './fachadasBallivianAldana'

// Ballivián entre Montes y Soria Galvarro, Soria hasta Ballivián y los dos
// callejones. En Ballivián s son metros desde Montes, según los alzados de
// agosto de 2015; las gradas, Soria y los callejones no tienen panorámica
// propia y se han deducido de vistas oblicuas y del satélite.

// --- Ballivián, acera norte ----------------------------------------------------------
const naranjaBallivianBalS = medido(2.2, 9.4, (e) => {
  naranjaBallivian(e, 2.2, 9.4); e.pano(7.05, 9.15, .1, 2.35, 0x8a5a3c, .04, 'cochera'); e.fino(() => { for (let s = 7.1; s < 9.15; s += .2) e.pano(s, s + .03, .12, 2.33, 0x4a2a1e, .052) }); e.medidor(2.45, 1.75); e.tubo(2.45, 1.95, 5.9, 0xc8705a, .05); e.garabato(2.9, 3.9, 1.9, 0x23262c); e.garabato(4, 5, 2, 0x3f5f9a); e.garabato(5.1, 6, 1.7, 0x4a6fb0); e.garabato(6.1, 6.9, 1.75, 0x23262c); e.pano(6.5, 6.9, .8, 1.4, 0x8d8371, .045)
})
// Muro ciego de adobe sin revocar, con una puerta de dos hojas.
const adobeCiegoBalS = medido(9.4, 18.6, (e) => {
  adobes(e, 9.4, 18.6, .35, 4.9, 0xa68b6b, .012, .17); e.caja(9.4, 18.6, 4.86, 4.98, -.4, .06, 0x83705a); e.laja(11.2, 18.6, .02, .4, 0x9a8f7c, 0x7d725f, .03); e.caja(18.15, 18.6, 4.9, 5.5, -.4, .05, 0xc9bfa8); e.marco(9.95, 10.95, .1, 2.15, .1, 0x7d6a4c, .05); e.vano('tablas', 9.95, 10.95, .1, 2.15, 0x8d6a3f, { hojas: 2 }); e.fino(() => { e.pano(11.4, 11.75, .8, 1.35, 0xc9c5b8, .04); for (const s of [12.2, 14.1, 15.9]) e.pano(s, s + .025, .5, 4.7, 0x6d5c48, .022) })
})
// Local de telefonía pintado de verde, con dos puertas grises.
const puntoVerdeBalS = medido(18.6, 23.3, (e) => {
  const verde = 0x86b96a, blanco = 0xe6e8dd, azul = 0x2f3f73, gris = 0x9aa0a4
  e.pano(18.6, 23.3, .05, 3.35, verde); e.caja(18.6, 23.3, 3.35, 3.62, 0, .1, 0xcfc6ac); e.tejado({ tipo: 'chapa', sube: .8, vuelo: .35, color: 0x9a9a92, hastial: 0x9b8d78 }, 3.75); e.fino(() => { for (let s = 18.8; s < 23.3; s += .8) e.caja(s, s + .09, 3.58, 3.68, 0, .3, 0x6d5339) })
  for (let i = 0; i < 8; i++) { const p = 18.6 + i * .3, q = p + .3, h = (s) => 3.32 - Math.cos((s - 18.6) * 1.2) * .28; e.cara([[p, h(p) - .22, .02], [q, h(q) - .22, .02], [q, h(q), .02], [p, h(p), .02]], blanco); if (i > 2) e.cara([[p, h(p), .019], [q, h(q), .019], [q, 3.35, .019], [p, 3.35, .019]], azul) } ola(e, 18.6, 23.3, .05, (s) => .3 + Math.sin(s * 1.4) * .12, 0x9a9484, .02, 10)
  for (const [a, b] of [[19.75, 20.75], [22.2, 23.05]]) { e.marco(a, b, .1, 2.4, .08, 0x8a8f92, .05); e.vano('tablas', a, b, .1, 2.4, gris, { hojas: 2 }) } manchas(e, [[22.1, 2.2, .5, .6, 0x9d907a], [23, .8, .3, .6, 0xa49883], [21.4, .6, .3, .3, 0xb3a992]])
  e.base(() => { e.g.ring(e.X(19.15), 2.5, .024, .24, .24, .07, blanco, 18); e.g.ring(e.X(19.2), 2.5, .026, 0, 0, .2, azul, 16) }); e.fino(() => { for (const [p, y, q, z] of [[21, 3, 21.4, 2.8], [21.4, 2.8, 21.7, 3], [21.7, 3, 22, 2.85], [22, 2.85, 22.4, 3.05], [22.4, 3.05, 22.8, 2.9]]) e.linea(p, y, q, z, .09, blanco, .03); e.texto('PUNTO', 18.72, 19.35, 2.12, .13, azul, .03); e.texto('MÁS CERCA', 18.7, 19.55, 1.8, .14, azul, .03); e.texto('MÁS BARATO', 18.72, 19.6, 1.6, .12, blanco, .03) })
})
// Dos plantas de ladrillo con tienda enrejada.
const ladrilloTiendaBalS = medido(23.3, 27.4, (e) => {
  const V = .7
  e.pano(23.3, 27.4, .05, 3.55, 0x9d907c); e.caja(23.3, 27.4, 3.5, 3.85, 0, V, 0xa39b8e); e.caja(23.3, 27.4, 3.85, 7.5, 0, V, 0xb08c78); e.en(V, (m) => { adobes(m, 23.3, 27.4, 3.85, 7.5, 0xb08c78, .012, .16); m.ventana(23.5, 26.3, 4.95, 6.9, 0xd8d6cc, { hojas: 3, tile: 'cortina' }); m.fino(() => m.pano(23.55, 26.25, 5, 6.85, 0xb5605a, .052, 'cortina')); m.caja(23.4, 26.4, 4.8, 4.92, 0, .1, 0xa39b8e) }); e.caja(23.2, 27.5, 7.5, 7.66, -.3, V + .06, 0xa39b8e); adobes(e, 23.3, 27.4, 2.95, 3.4, 0xa3836f, .016, .16)
  e.pano(23.7, 26, .1, 2.7, 0x2b2623, .02); e.marco(23.7, 26, .1, 2.7, .08, 0xd5d2c6, .05); e.pano(24.3, 25.6, .3, 1.9, 0xffffff, .026, 'abarrotes'); e.fino(() => { for (let s = 23.72; s < 26; s += .14) e.pano(s, s + .028, .1, 2.05, 0x26272a, .13); for (const y of [.15, 1, 2.02]) e.pano(23.7, 26, y, y + .04, 0x26272a, .132); e.g.ring(e.X(24.75), 1.65, .15, 0, 0, .19, 0x2b4a9e, 16); e.texto('tigo', 24.6, 24.9, 1.65, .13, 0xf2f3f6, .156) })
  e.ventana(26.25, 26.95, 1.4, 2.6, 0xd5d2c6, { hojas: 2 }); e.fino(() => { for (let s = 26.28; s < 26.95; s += .13) e.pano(s, s + .03, 1.35, 2.65, 0x2b2c2e, .15) }); e.pano(27.1, 27.4, .3, 2.9, 0x2f55a3, .018); e.medidor(23.5, 1.9); e.medidor(23.5, 1.45)
})
// Casa roja larga con dos molduras amarillentas y portón granate.
const rojaLargaBalS = medido(27.4, 41.6, (e) => {
  const ocre = 0xcfae72, rosado = 0xcb8579
  e.caja(27.4, 41.6, 4.08, 4.26, -.35, .12, ocre); e.caja(27.4, 41.6, 3, 3.16, 0, .1, ocre); e.pano(30.2, 33.05, .1, 2.3, 0x7d2b2e, .024); e.marco(30.2, 33.05, .1, 2.3, .07, 0x5d1f22, .05); e.fino(() => { for (let s = 30.3; s < 33; s += .22) e.pano(s, s + .03, .12, 2.28, 0x5d1f22, .036); e.pano(32.3, 32.6, 1.75, 2.1, 0xe6e4dc, .04); for (let k = 0; k < 4; k++) e.pano(30.5 + k * .6, 30.72 + k * .6, 1.35, 1.42, 0xc0888a, .04) })
  for (const [a, b] of [[33.7, 34.5], [38, 38.75]]) { e.marco(a, b, .1, 2.25, .1, ocre, .04); e.puerta(a, b, 2.25, 0x4d2c28, { hojas: 1 }) } for (const [a, b] of [[35, 36.6], [39.4, 41]]) { ventanaMarco(e, a, b, 1.2, 2.3, 0x4a3a34, ocre, { hojas: 3, t: .09 }); rejaHorizontal(e, a, b, 1.2, 2.3, 0xc9c6bc) }
  manchas(e, [[29, 1, .7, .7, tinte(rosado, 1.14)], [29.4, 3.6, .3, .2, 0xc9a08a], [37.3, .5, .5, .3, 0xa89a8a]]); e.medidor(29.6, 1.75); e.pano(29.2, 29.6, .5, 1.05, 0x55524c, .03); e.garabato(28, 28.8, 1.5, 0x4a4040); e.garabato(38.9, 41.2, .8, 0x7a4a48); tinaco(e, 31.6, 4.55, -.95, 0xc0603f, .62, 1.05)
})
// Casa verde menta de dos plantas y paso lateral de ladrillo.
const mentaBallivianBalS = medido(41.6, 52.4, (e) => {
  const menta = 0xacc9ae, marron = 0x5d2b2a
  e.caja(41.6, 43.1, 0, 2.6, -.5, 0, 0xb5604f); tejadillo(e, 41.5, 43.3, 2.65, 2.95, .4, 0xa8654e); e.pano(41.75, 42.95, .1, 2.2, 0x9a3a34, .024); e.fino(() => { e.pano(42.33, 42.37, .1, 2.2, 0x5d1f1c, .034); e.pano(41.75, 42.95, 1.85, 1.9, 0x5d1f1c, .034) }); e.cara([[43.07, 0, -.02], [43.07, 0, -6], [43.07, 4.7, -6], [43.07, 4.7, -.02]], 0xb58670); e.caja(41.6, 43.1, 0, 4.2, -6, -5.8, 0xa8654c)
  e.caja(43.1, 52.4, 0, 4.7, -7, 0, menta); e.caja(43, 52.5, 4.66, 4.8, -7, .16, tinte(menta, .85)); e.zocalo(.55, 0xa9b39c, 'cemento', 43.1, 52.4)
  for (const [a, b] of [[43.5, 45.2], [47.4, 49.1], [50.1, 51.8]]) { e.pano(a - .12, b + .12, 3.25, 4.2, 0xb79a72, .014); e.ventana(a, b, 3.35, 4.1, 0x8a5a44, { hojas: 3 }); e.pano(a + .06, b - .06, 3.41, 4.04, 0x9a4238, .056, 'cortina'); e.caja(a - .14, b + .14, 3.2, 3.3, 0, .1, 0xb79a72) }
  for (const [a, b] of [[43.8, 45.1], [50.5, 51.9]]) { e.ventana(a, b, 1.15, 2.1, 0x7a4a40, { hojas: 3, reja: 0x5a3a34 }); e.caja(a - .1, b + .1, 1.02, 1.12, 0, .1, 0xc9d3c0) } for (const [a, b] of [[46.6, 47.6], [49.2, 50.2]]) { e.marco(a, b, .1, 2.2, .09, 0xc9d3c0, .05); e.puerta(a, b, 2.2, marron, { hojas: 1 }) } for (const s of [45.5, 45.95]) e.medidor(s, 1.25)
})
// Tapia ocre con celosía y casa amarilla alta de recercos encalados.
const amarillo = 0xe3b562
const ocreCelosiaBalS = medido(52.4, 57, (e) => {
  e.caja(52.4, 57, 0, 3.1, -.4, 0, 0xe0b464); e.caja(52.3, 57.1, 3.05, 3.2, -.45, .1, 0xdcc48a); e.caja(52.4, 57, 3.2, 4.35, -.3, -.04, 0xc59a7c); e.fino(() => { for (let j = 0; j < 6; j++) for (let s = 52.52 + (j % 2) * .1; s < 56.95; s += .2) e.g.ring(e.X(s), 3.3 + j * .18, -.034, 0, 0, .07, 0x5d4034, 4) }); e.caja(52.4, 57, 4.35, 4.45, -.4, .02, 0xb98a6c); e.caja(52.4, 52.7, 0, 3.3, -.4, .05, 0xe0b464); e.pano(52.4, 57, .05, .55, 0x9fb0a4, .014); e.garabato(54.6, 56.3, 1.7, 0x2b2c2e); e.garabato(54.4, 55.6, 1.05, 0x3b3a38)
  e.caja(52.4, 57, 0, 3.6, -7, -6.8, 0xd9d0b8); e.cara([[53.4, 3.6, -6.7], [57, 3.6, -6.7], [57, 6.8, -6.7], [57, 6.8, -6.7]], 0xe3dcc6)
})
const amarillaAltaBalS = medido(57, 67.3, (e) => {
  e.caja(56.9, 67.4, 7.3, 7.46, -.35, .16, 0xd9c9a0); for (const [a, b] of [[57.4, 59.4], [61, 67.3]]) zocaloJunta(e, a, b, .05, .85, 0xa58d62, 0xe6dcc0, 2, .55)
  for (const [a, b, n] of [[59.1, 61.1, 3], [65.2, 66.9, 3]]) { e.pano(a - .2, b + .18, 3.75, 5.5, cal, .02); e.cara([[a - .2, 5.5, .02], [b + .18, 5.5, .02], [b - .35, 5.68, .02], [a + .33, 5.68, .02]], cal); e.ventana(a, b, 3.98, 5.4, 0x5a3a2c, { hojas: n, tile: 'cortina' }); e.caja(a - .22, b + .2, 3.7, 3.82, 0, .1, cal) }
  e.pano(59.6, 61.4, .1, 2.35, cal, .02); e.cara([[59.6, 2.35, .02], [61.4, 2.35, .02], [61, 2.55, .02], [60, 2.55, .02]], cal); e.puerta(59.8, 61.2, 2.25, 0x2f6a44, { hojas: 2 }); e.pano(65.5, 66.9, 1, 2.4, cal, .02); e.ventana(65.7, 66.7, 1.15, 2.2, 0x5a6a50, { hojas: 2, reja: 0x4a5a48 }); e.fino(() => { e.garabato(61.7, 64.8, 1.6, 0x26272a); e.garabato(63.5, 65, 2.7, 0x33322f); e.garabato(65.4, 66.8, 2.95, 0x33322f) }); manchas(e, [[58.4, .75, .8, .2, 0xb5a27c], [64.2, 6.9, .8, .25, tinte(amarillo, 1.08)]])
})
// Casa roja baja de calamina; el muro alto de la esquina sigue por el quiebro.
const chapaRoja = { tipo: 'chapa', sube: 2.1, vuelo: .45, color: 0xc9cac5, hastial: 0x86afa2, fascia: [.14, 0xd9dbd6] }
const rojaCalaminaBalS = medido(67.3, 73.6, (e) => {
  e.tejado(chapaRoja, 3.1); e.pano(67.3, 73.6, 1.02, 1.08, tinte(rojo, .85), .018); e.zocalo(.3, 0x7d6a5c, 'cemento', 67.3, 73.6); e.caja(67.35, 67.5, .1, 3, 0, .12, 0xd3d5d0)
  e.ventana(69.9, 72.4, 1.15, 2.4, 0x4a5a50, { hojas: 4 }); e.fino(() => { for (let s = 69.95; s < 72.4; s += .2) e.pano(s, s + .028, 1.1, 2.45, 0x2f3032, .15) }); e.garabato(68.1, 68.9, 1.55, 0x7a3a30); mata(e.g, e.detalle, e.X(71.6), 3.4, -6.5, 1.1, 3, 0x4d5c44)
})
const rojaPuertaBalS = medido(0, 3.4, (e) => {
  e.tejado(chapaRoja, 3.1); e.pano(0, 3.4, 1.02, 1.08, tinte(rojo, .85), .018); e.zocalo(.3, 0x7d6a5c, 'cemento', 0, 3.4); e.marco(1.4, 2.55, .1, 2.4, .08, 0x9a4a3a, .05); e.vano('tablas', 1.4, 2.55, .1, 2.4, 0x8f3a30, { hojas: 2 }); e.garabato(.2, 1, 1.7, 0x6d342b)
})
const placaBallivianBalS = medido(3.4, 7.3, (e) => {
  cornisaRoja(e, 3.4, 7.3, 4.35); e.pano(4.8, 6, 2.75, 3.55, 0xe6e8e4, .03); e.pano(4.86, 5.94, 2.81, 3.49, 0x2f6fae, .036); e.fino(() => { e.texto('CALLE BALLIVIAN', 4.9, 5.9, 3.17, .13, 0xf2f3f0, .042); for (const y of [2.98, 2.9]) e.pano(5, 5.8, y, y + .03, 0xc9d8e4, .042); for (const s of [5.1, 5.4, 5.7]) e.g.ring(e.X(s), 3.38, .042, 0, 0, .045, 0xd9c26a, 8) })
  for (const [a, b, y, c] of [[3.6, 4.6, 2.3, 0x23262c], [3.6, 5, 1.75, 0x23262c], [3.7, 4.5, .8, 0x2b2c2e], [5.6, 7, 2, 0x23262c], [5.7, 6.9, 1.4, 0x2f4a55]]) e.garabato(a, b, y, c)
})

// --- Gradas de Ballivián, acera norte ------------------------------------------------
// Costado del edificio blanco: ventanas apaisadas, tubería de gas y pretil escalonado.
const blanco = 0xdedad2, gas = 0xb8924a
const costadoGradasBalS = medido(0, 10, (e) => {
  for (const [a, b, h] of [[0, 3.4, 11.9], [3.4, 6.4, 11.3], [6.4, 10, 12.1]]) e.caja(a, b, 10.6, h, -.3, .02, blanco); e.ventana(1.5, 5.3, 3.4, 5, 0x8a5548, { hojas: 7, cuadros: 3, tile: 'visillo' }); e.caja(1.3, 5.5, 3.22, 3.34, 0, .12, blanco); e.ventana(1.6, 5.4, 6.7, 8.1, 0x3d3a38, { hojas: 3, tile: 'cristal' }); e.caja(1.4, 5.6, 6.5, 6.62, 0, .14, blanco); e.ventana(2, 4.6, 9.4, 10.3, 0x8a8a82, { hojas: 3, tile: 'cristal' })
  e.fino(() => { for (const k of [0, .14]) { e.caja(1 - k, 6 + k, 6.2 - k, 6.24 - k, .02, .07, gas); e.caja(6 + k, 6.04 + k, 6.2 - k, 8.5, .02, .07, gas); e.caja(.96 - k, 1 - k, 6.2 - k, 8.5 + k, .02, .07, gas) } for (const [s, y] of [[6.6, 3.2], [6.6, 5.4]]) e.pano(s, s + .3, y, y + .3, 0x8d8a80, .03) })
  // Muro escalonado de las gradas con barandilla verde.
  for (const [a, b, h] of [[0, 2.6, .85], [2.6, 5.1, 1.4], [5.1, 7.4, 1.95]]) { e.caja(a, b, 0, h, .02, .5, 0xaaa498); e.fino(() => { for (const y of [.15, .4, .65]) e.caja(a, b, h + y, h + y + .035, .42, .46, 0x3f8a55); e.caja(a, b, h + .88, h + .94, .4, .47, 0x3f8a55); for (const s of [a + .05, (a + b) / 2, b - .05]) e.caja(s - .03, s + .03, h, h + .92, .41, .47, 0x3f8a55) }) } e.garabato(.6, 1.9, .5, 0x23262c, .51); e.garabato(2.8, 4.8, .8, 0x4f9a80, .51); e.garabato(7.6, 9.4, 2, 0x6a7aa0)
})
const costadoAltoBalS = medido(10, 18, (e) => {
  const lila = 0xb3a6a4
  e.pano(14, 18, .05, 13, lila, .01); e.caja(9.9, 18.1, 12.9, 13.1, -.4, .14, 0xc9c5ba); e.caja(13.6, 14, .05, 12.9, 0, .1, 0x7d6d6a); e.ventana(11.4, 12.7, 8.7, 9.8, 0xb8a04a, { hojas: 3, tile: 'cristal' })
  for (const y of [3.4, 6.4, 9.6]) for (const [a, b] of [[14.4, 15.8], [16.3, 17.7]]) { e.ventana(a, b, y, y + 1.4, 0x3d3330, { hojas: 2, cuadros: 2, tile: 'cristal' }); e.caja(a - .1, b + .1, y - .15, y - .04, 0, .1, 0xcfc9bf) }
  e.puerta(14.6, 15.6, 2.4, 0x4d3530, { hojas: 1 }); tejadillo(e, 14.2, 16, 2.75, 3.05, .7, 0x4a4038, 0x5d4a3a); e.caja(16.2, 16.45, 2, 2.45, .05, .25, 0x2b2b2c); e.fino(() => { e.linea(10.2, 11.2, 13.5, 10.9, .03, 0x2b2b2c, .05); e.linea(10.3, 11.1, 10.4, 7.2, .04, 0x2b2b2c, .05) }); e.caja(13, 13.7, 0, .7, .02, .4, 0x3f6f4a); e.garabato(10.8, 12.6, 2.1, 0x7a7a9a)
})
// Casa salmón de esquina curva con balcón corrido.
const curvaSalmonBalS = medido(18, 29, (e) => {
  const salmon = 0xcf9478, V = .9, centro = 25.4
  for (const y of [3.2, 6.1]) { e.caja(18, centro, y, y + 1.15, 0, V, salmon); e.curva(centro, 0, V, 0, 90, 6, y, y + 1.15, salmon, 1.6); e.tapa(centro, 0, V, 0, 90, 6, y, tinte(salmon, .75), 1.6); e.tapa(centro, 0, V, 0, 90, 6, y + 1.15, tinte(salmon, 1.05), 1.6); e.caja(18, centro, y + 1.12, y + 1.2, V - .12, V + .04, tinte(salmon, 1.1)); for (const [a, b] of [[18.6, 20.6], [21.4, 23.2], [23.9, 25.6]]) e.ventana(a, b, y + 1.25, y + 2.55, 0x4a4442, { hojas: 3, cuadros: 2, tile: 'visillo' }) }
  ladrillo(e, 27.2, 29, .05, 9.2, .014); e.caja(17.9, 29.1, 9.15, 9.3, -.35, .5, 0x9a4f3e); e.pano(18, 27.2, .05, 3.2, tinte(salmon, 1.12), .012); e.puerta(18.8, 19.9, 2.5, 0xd9c6a8, { hojas: 1 }); e.puerta(24.2, 25.4, 2.5, 0x7a4a34, { hojas: 2 }); e.ventana(21.2, 23, 1.1, 2.4, 0x5a3f34, { hojas: 3, reja: 0x3d3634 }); e.zocalo(.6, 0x9c6a58, 'piedra', 18, 27.2)
})

// --- Soria Galvarro, acera este --------------------------------------------------------
// Tapia de piedra y revoque con albardilla de teja y los árboles del patio detrás.
const teja = 0xa3694f, revoque = 0xc9bca2
const tapiaPiedra = (e, a, b, h, hp) => { e.caja(a, b, 0, h, -.45, 0, revoque); e.trama(a, b, .03, hp, 0xb5a78e, 'piedra', 1.8, 1.1, .02); e.cara([[a, h - .02, .24], [b, h - .02, .24], [b, h + .26, -.22], [a, h + .26, -.22]], teja); e.cara([[a, h - .02, -.7], [b, h - .02, -.7], [b, h + .26, -.22], [a, h + .26, -.22]], tinte(teja, .9)); e.fino(() => { for (let s = a + .12; s < b; s += .3) e.caja(s, s + .16, h - .06, h + .06, .06, .28, tinte(teja, 1.08)) }) }
const tapiaArbolesBalS = medido(0, 17, (e) => {
  tapiaPiedra(e, 0, 17, 3.4, 1.5); for (const [s, d, h, r] of [[3.4, -4.5, 5.6, 1.7], [8.6, -7, 6.4, 2], [13.8, -5, 5.2, 1.6]]) { pie(e, s, 0, h * .55, d, 0x6d5a48, .13); mata(e.g, e.detalle, e.X(s), h * .42, d, r, h * .62, 0x5d6f45) } manchas(e, [[4.6, 2.5, .9, .4, 0xb8a98c], [11.8, 2.2, 1.1, .5, 0xd6cab2]]); e.garabato(8, 9.6, 1.8, 0x8d8a80)
})
// Pabellón de dos plantas con cubierta granate a cuatro aguas.
const pabellonGranateBalS = medido(0, 28, (e) => {
  const muro = 0xcdc2ab, granateT = 0x7d3f3c, F = -13
  e.caja(0, 28, 0, 6.6, F, 0, muro); e.caja(-.3, 28.3, 6.55, 6.75, F - .4, .5, 0xb5a78c); const y = 6.75, c = y + 3.2, v = .55
  e.cara([[-v, y, v], [28 + v, y, v], [21.4, c, F / 2], [6.6, c, F / 2]], granateT); e.cara([[28 + v, y, F - v], [-v, y, F - v], [6.6, c, F / 2], [21.4, c, F / 2]], tinte(granateT, .9)); e.cara([[-v, y, F - v], [-v, y, v], [6.6, c, F / 2], [6.6, c, F / 2]], tinte(granateT, 1.05)); e.cara([[28 + v, y, v], [28 + v, y, F - v], [21.4, c, F / 2], [21.4, c, F / 2]], tinte(granateT, .95))
  e.trama(0, 28, .05, .9, 0xb0a48e, 'piedra', 1.8, .9, .02); e.caja(0, 28, 3.35, 3.55, 0, .12, 0xb5a78c); for (let k = 0; k < 7; k++) { const s = 1.2 + k * 3.8; if (k === 3) { e.marco(s + .2, s + 1.8, .1, 2.9, .2, 0xe3d9c0, .08); e.puerta(s + .2, s + 1.8, 2.9, 0x6d3a2e, { hojas: 2, montante: .5 }) } else ventanaMarco(e, s, s + 1.9, 1.3, 2.75, 0xe9e4d6, 0xe3d9c0, { hojas: 3, cuadros: 2, tile: 'visillo' }); ventanaMarco(e, s, s + 1.9, 4.3, 5.8, 0xe9e4d6, 0xe3d9c0, { hojas: 3, cuadros: 2, tile: 'visillo' }) }
})
// Patio que se abre a Soria: muros de los costados y nave de ladrillo al fondo.
const muroPatioBalS = medido(0, 23, (e) => {
  e.trama(0, 23, .05, 1.4, 0xb5a78e, 'piedra', 1.8, 1.1, .02); e.caja(0, 23, 1.4, 1.5, 0, .08, 0xa89a82); e.caja(-.05, 23.05, 5.1, 5.26, -.4, .22, 0x8d8a82); for (let k = 0; k < 6; k++) { const s = 1.6 + k * 3.7; e.ventana(s, s + 1.7, 3.6, 4.5, 0x5a5f60, { hojas: 3, tile: 'cristal' }) } for (let k = 0; k <= 6; k++) e.caja(k * 3.77, k * 3.77 + .28, 0, 5.1, 0, .1, 0xb9ac92); manchas(e, [[6, 2.6, 1, .4, 0xb8a98c], [15.4, 2.3, 1.2, .5, 0xd6cab2]])
})
const rinconPatioBalS = medido(0, 1.8, (e) => { e.trama(0, 1.8, .05, 1.4, 0xb5a78e, 'piedra', 1.8, 1.1, .02); e.caja(0, 1.8, 5.1, 5.26, -.4, .22, 0x8d8a82) })
const naveSoriaBalS = medido(0, 18.1, (e) => {
  const L = 18.1, losa = 0xa39b8e; ladrillo(e, 0, L, .9, 6.6); e.zocalo(.9, 0x9a9184, 'cemento', 0, L); for (let k = 0; k <= 4; k++) e.caja(Math.min(k * 4.42, L - .4), Math.min(k * 4.42, L - .4) + .4, 0, 6.6, 0, .14, losa); for (const y of [3.3, 6.45]) e.caja(0, L, y, y + .28, 0, .12, losa); for (let k = 0; k < 4; k++) e.pano(1 + k * 4.42, 3.8 + k * 4.42, 4.6, 5.6, 0x4a5054, .02, 'cristal')
  const p = (t) => [6.73 + Math.sin(t) * 4.6, .35 - (1 - Math.cos(t)) * 14.5]; e.base(() => { for (let k = 0; k < 6; k++) { const [y0, d0] = p(k * Math.PI / 12), [y1, d1] = p((k + 1) * Math.PI / 12); e.cara([[-.1, y0, d0], [L + .1, y0, d0], [L + .1, y1, d1], [-.1, y1, d1]], tinte(0x8d8b84, 1 - k * .015)); for (const s of [0, L]) e.cara([[s, 6.6, d0], [s, 6.6, d1], [s, y1, d1], [s, y0, d0]], 0xa8654c) } })
})

// --- Callejón de La Plata ---------------------------------------------------------------
// Costado sur: terrazas de piedra con pretil festoneado y flanco de la casa de gravilla.
const junta = 0xd9d3c4, piedra = 0x8d8272
const festonBajo = (e, a, b, h, d = 0) => { e.laja(a, b, .02, h, piedra, junta, d + .02); e.caja(a, b, 0, h, d - .4, d, piedra); const m = (a + b) / 2, q = (b - a) * .18; for (const [p, r, y] of [[a, m - q, .62], [m - q, m + q, .3], [m + q, b, .62]]) { e.caja(p, r, h, h + y, d - .25, d + .02, 0xd3c4a8); e.caja(p, r, h + y, h + y + .1, d - .3, d + .07, 0xa8583f) } e.caja(a, b, h, h + .09, d - .3, d + .06, 0xa8583f) }
const terrazaCallejonBalS = medido(0, 20.3, (e) => {
  e.caja(0, 10.8, 0, 3.4, -5.4, -5, 0xa9a08e); e.caja(10.8, 20.3, 0, 7, -7, 0, crema); e.trama(10.8, 20.3, .05, 3.5, 0xa9a294, 'piedra', 1.6, 1, .014); e.caja(10.7, 20.4, 6.92, 7.08, -7.2, .45, 0xe3dcc8); e.cara([[10.8, 6.05, .02], [20.3, 6.05, .02], [20.3, 6.35, .02], [10.8, 6.35, .02]], 0x7d4340); for (const [a, b, y0, y1] of [[12, 13, 4.3, 5.5], [14.6, 15.8, 4.3, 5.5]]) e.ventana(a, b, y0, y1, 0x7a3335, { hojas: 2, cuadros: 2, tile: 'cortina' }); e.puerta(17.6, 18.6, 5.6, 0x7a3335, { y0: 3.6, hojas: 1 }); e.caja(17.2, 20.3, 3.35, 3.6, 0, .5, 0xa79f92)
  festonBajo(e, 0, 5.2, 2.2); festonBajo(e, 5.2, 10.8, 1.7); e.cara([[0, 2.1, -.2], [10.8, 2.1, -.2], [10.8, 2.1, -5], [0, 2.1, -5]], 0x7d7658); for (const [s, r, h] of [[1.8, .7, 1.3], [4.1, .5, .9], [7.2, .8, 1.5], [9.6, .5, 1]]) mata(e.g, e.detalle, e.X(s), 2.05, -1.4, r, h, 0x6d7f4a)
  for (let k = 0; k < 4; k++) e.caja(15.2 + k * .35, 17.2, k * .16, (k + 1) * .16, .02, .55, 0x9aa89a)
})
// Costado norte: machón redondo de ladrillo y casa de ladrillo sobre muro de piedra.
const torreonLadrilloBalS = medido(0, 17.9, (e) => {
  const obra = 0xb8694a
  e.trama(0, 17.9, .05, 2.5, 0xb5a88f, 'piedra', 1.8, 1.1, .02); e.caja(0, 17.9, 2.45, 2.6, 0, .1, 0xa99c84); e.trama(4.6, 17.9, 2.6, 7, 0xf0b898, 'ladrillo', 1.7, 1.2, .012); e.pano(0, 4.6, 2.6, 7, 0xc08a68, .01); e.caja(-.1, 18, 6.95, 7.1, -.35, .35, 0x9b8a78); e.fino(() => { for (let s = 5; s < 17.8; s += .6) e.caja(s, s + .1, 6.75, 6.92, 0, .32, 0x6d5339) })
  e.base(() => { const { g, X } = e; g.round(X(1.7), 2.6, 5.4, .05, 1.35, obra, 1.35, 16); g.round(X(1.7), 5.4, 5.55, .05, 1.42, tinte(obra, .8), 1.42, 16) }); for (const [a, b] of [[7.6, 8.7], [12.4, 13.6]]) { e.ventana(a, b, 4.2, 5.3, 0x5a3f30, { hojas: 2, tile: 'cristal' }); e.caja(a - .1, b + .1, 4.05, 4.17, 0, .1, 0xa79a86) } e.puerta(10, 10.95, 2.3, 0x5a3f34, { hojas: 1 }); e.pano(15.2, 15.7, 3.4, 3.8, 0xd9d6cb, .03)
})
const muroCallejonBalS = medido(0, 4, (e) => { e.laja(0, 4, .02, 2.6, piedra, junta, .02); e.caja(0, 4, 0, 2.6, -.5, 0, piedra); e.caja(-.05, 4.05, 2.6, 2.74, -.55, .07, 0xa8583f); mata(e.g, e.detalle, e.X(2), 2.6, -1.1, .8, 1.5, 0x6d7f4a) })

const fachadasBallivianEsteOeste = {
  naranjaBallivianBalS, adobeCiegoBalS, puntoVerdeBalS, ladrilloTiendaBalS, rojaLargaBalS, mentaBallivianBalS, ocreCelosiaBalS, amarillaAltaBalS, rojaCalaminaBalS, rojaPuertaBalS, placaBallivianBalS,
  costadoGradasBalS, costadoAltoBalS, curvaSalmonBalS, tapiaArbolesBalS, pabellonGranateBalS, muroPatioBalS, rinconPatioBalS, naveSoriaBalS, terrazaCallejonBalS, torreonLadrilloBalS, muroCallejonBalS,
}
export const fachadasBallivianSur = { ...fachadasBallivianAldana, ...fachadasBallivianMontes, ...fachadasBallivianPlata, ...fachadasBallivianEsteOeste }
