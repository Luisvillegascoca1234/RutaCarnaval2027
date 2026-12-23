import { hierro, medido, tinte } from './piezasAyacuchoMercado'
import { bloques } from './piezasCocW'
import { rejaHorizontal, tejadillo, ventanaMarco } from './piezasCamachoMercado'
import { mata } from './fachadasMurguiaColegios'
import { adobes, capota, manchas, planchas, tinaco, zocaloJunta } from './piezasBalS'

// La Plata entre la prolongación de Aldana y Ballivián. s son metros de
// izquierda a derecha mirando desde la calle: de norte a sur en la acera este
// y de sur a norte en la oeste. Alzados de agosto de 2015.

// --- Acera este --------------------------------------------------------------------
// Casa de gravilla crema sobre muro de contención, con escalera exterior. El
// mural político se resume en su fondo azul, sin nombres ni siglas.
export const crema = 0xd8c6a0, granate = 0x7a3335
const guijarroEscaleraBalS = medido(0, 10.7, (e) => {
  e.pano(0, 10.7, .05, 2.75, 0xa79f92, .01); e.pano(0, 2.6, .15, 2.1, 0x2f62a3, .018); e.fino(() => { for (const [a, b, y, h] of [[.3, 2.2, 1.55, .1], [.3, 1.8, 1.05, .16], [.4, 2.3, .55, .08]]) e.pano(a, b, y, y + h, 0xdfe4ea, .024) })
  bloques(e, 0, 5, 2.75, 3.55, 0xa8a294, 0xcfc9ba, .4, .8); zocaloJunta(e, 5, 10.7, 2.75, 3.6, 0xa58a5a, 0xe3ddcc, 2, .7, .03); e.caja(0, 10.7, 6.15, 6.42, 0, .05, 0x7d4340); e.caja(-.1, 10.8, 6.92, 7.08, -.4, .5, 0xe3dcc8); e.fino(() => { const r = e.g.r; for (let k = 0; k < 110; k++) { const s = r() * 10.5, y = 3.7 + r() * 2.3; e.pano(s, s + .09, y, y + .06, tinte(crema, .78 + r() * .4), .016) } })
  e.ventana(.6, 1.35, 3.75, 5.2, granate, { hojas: 2, cuadros: 4, tile: 'cortina' }); e.puerta(3.1, 4, 5.4, granate, { y0: 3.55, hojas: 1 }); for (const [a, b] of [[5.6, 7], [7.9, 9.6]]) e.ventana(a, b, 5.1, 5.95, 0x5a3a30, { hojas: 3, tile: 'visillo' }); e.ventana(6.4, 8.1, 3.8, 4.75, 0x4d2f28, { hojas: 3, cuadros: 3, tile: 'cortina' })
  // Escalera roja con antepecho macizo de cemento que sube hacia el norte.
  e.cara([[2.7, .03, .56], [9.6, .03, .56], [9.6, .85, .56], [2.7, 3.95, .56]], 0x9b9488); e.cara([[2.7, 3.95, .56], [9.6, .85, .56], [9.6, .85, .44], [2.7, 3.95, .44]], 0xb5afa3); e.cara([[2.7, .03, .56], [2.7, 3.95, .56], [2.7, 3.95, 0], [2.7, .03, 0]], 0x8f887c); for (let k = 0; k < 7; k++) e.caja(8.3 - k * .3, 10.5 - k * .3, k * .17, (k + 1) * .17, .02, .43, k % 2 ? 0x94453f : 0x9f4f48); e.caja(2.7, 4.2, 3.35, 3.55, 0, .5, 0xa79f92)
  e.tubo(2.6, .1, 2.7, 0xb9bbb8, .14); e.fino(() => e.linea(5.4, 3.35, 9.5, 1.55, .05, 0x7a3335, .3)); e.garabato(5, 6.4, 1.2, 0x5f8a80, .57); e.medidor(4.3, 4.4)
})

// Casa blanca de planta alta volada y remate escalonado sobre azulejo marino.
const escalonadaBalS = medido(10.7, 20.3, (e) => {
  const blanco = 0xe5e4df, marino = 0x44536f, V = .75
  e.trama(10.7, 20.3, .05, 4.1, 0x7f8fae, 'azulejos', 1.6, 1.6, .012); e.pano(10.7, 20.3, 3, 3.08, 0xc5ccd6, .018); e.caja(10.7, 20.3, 4.1, 8.7, 0, V, blanco); for (const [a, b, h] of [[10.7, 12, 9.6], [12, 14, 9], [14, 16.6, 9.6], [16.6, 18.6, 9], [18.6, 20.3, 9.6]]) e.caja(a, b, 8.7, h, V - .22, V, blanco)
  for (const [a, b, h0, h1] of [[12, 12.7, 9.6, 9], [13.4, 14, 9, 9.6], [16.6, 17.3, 9.6, 9], [18, 18.6, 9, 9.6]]) e.cara([[a, 8.9, V + .004], [b, 8.9, V + .004], [b, h1, V + .004], [a, h0, V + .004]], blanco); e.caja(10.7, 20.3, 0, 8.7, -7, -6.9, 0xb0664c)
  e.en(V, (m) => { for (const [a, b] of [[11.2, 13.9], [15.6, 18.2]]) { m.ventana(a, b, 5.6, 7.45, 0x4d3a36, { hojas: 4, cuadros: 2, tile: 'cortina' }); m.caja(a - .15, b + .15, 5.42, 5.55, 0, .12, 0xf1f0ea) } m.pano(10.7, 20.3, 8.3, 8.36, 0xcfcdc5, .012); m.tubo(14.65, 4.9, 8.3, 0xd2d4d2, .1) })
  e.cara([[10.7, 4.08, 0], [20.3, 4.08, 0], [20.3, 4.08, V], [10.7, 4.08, V]], 0xc9c8c2); for (const [a, b] of [[11.3, 14.4], [15.4, 17.2]]) { e.pano(a, b, 3.2, 3.95, 0x3c4a4c, .03, 'cristal'); e.fino(() => e.reticula(a, b, 3.2, 3.95, Math.round((b - a) / .6), [3.58], 0x2f3338, .05, .05)); e.pano(a, b, .1, 2.95, 0x3a3d3f, .02); e.fino(() => { for (let s = a + .08; s < b; s += .17) e.pano(s, s + .05, .12, 2.92, 0xa7a9a5, .05); for (const k of [0, .55]) e.linea(a + .1, .5 + k, b - .1, 2.1 + k, .08, 0xb9bab5, .06); e.pano(a, b, 1.45, 1.52, 0xa7a9a5, .062) }) }
  e.medidor(11, 1.1); e.medidor(17.9, 1.4); e.medidor(19.2, 1); e.tubo(15, .1, 4.1, 0xdcdcd6, .12); e.pano(18.4, 20, .1, 2.9, 0x3a3d3f, .02); e.fino(() => { for (let s = 18.5; s < 20; s += .17) e.pano(s, s + .05, .12, 2.88, 0xa7a9a5, .05) }); e.pano(18.4, 20, 3.2, 3.95, marino, .02)
})

// Casa parda de gravilla con una puerta alta que da a un desnivel sin gradas.
const guijarroPardoBalS = medido(20.3, 28.6, (e) => {
  const muro = 0x93887a
  e.tejado({ tipo: 'teja', sube: 1.2, vuelo: .6, color: 0x7d6755, hastial: 0x9b8d7a }, 7); e.fino(() => { for (let s = 20.6; s < 28.5; s += .5) e.caja(s, s + .1, 6.7, 6.82, 0, .5, 0x4d3b2b) }); e.trama(20.3, 28.6, 2, 6.9, 0xb0a698, 'piedra', .9, .9, .008); e.laja(20.3, 28.6, .02, 2, 0xa49a88, 0x837b6d, .03); e.fino(() => { for (const y of [.5, 1, 1.5]) e.pano(20.3, 28.6, y, y + .03, 0x857c6d, .048) })
  for (const [a, b, y0, y1] of [[21.6, 22.9, 3.55, 4.85], [23.8, 25.1, 2.3, 4.95]]) e.pano(a - .08, b + .08, y0 - .06, y1 + .08, tinte(muro, .8), .014); e.ventana(21.65, 22.85, 3.6, 4.8, 0x7a3f30, { hojas: 3, cuadros: 2, tile: 'visillo' }); e.puerta(23.85, 25.05, 4.9, 0x7a3a2b, { y0: 2.35, hojas: 2, montante: .5 }); e.fino(() => { for (const s of [24.05, 24.65]) e.pano(s, s + .25, 3.2, 4.1, 0xb9c3c4, .07) }); e.garabato(23.6, 25.6, 1.5, 0x55504a); e.garabato(22, 22.9, 1.45, 0x55504a); manchas(e, [[27, 3.2, 1, .8, 0x857b6e], [21.3, 5.9, .6, .4, 0xa1968a]])
})

// Casa rosada de dos filas de ventanas pequeñas, con un paso granate al lado.
const rosaVentanasBalS = medido(28.6, 36.7, (e) => {
  const rosa = 0xcba795
  e.caja(28.5, 36.8, 7.35, 7.62, -.35, .28, 0xdcc9bb); e.caja(28.6, 36.7, 7, 7.14, 0, .12, 0xdcc9bb); zocaloJunta(e, 29.5, 36.7, .05, 1.4, 0xa39b8c, 0xdfd9ca, 4, .5); e.puerta(28.65, 29.4, 2.5, 0x7a2f33, { hojas: 1 })
  for (const [a, b] of [[30.9, 32.5], [33.9, 35.4]]) for (const [y0, y1] of [[2.6, 3.55], [5.35, 6.3]]) { ventanaMarco(e, a, b, y0, y1, 0x5a3b32, 0xd9c3b4, { hojas: 3, tile: 'visillo' }); e.caja(a - .12, b + .12, y0 - .14, y0 - .04, 0, .12, 0xdcc9bb) }
  e.garabato(31.3, 35.2, 1.75, 0x9d8a84); e.tubo(36.6, .1, 7, 0xb9a092, .08); e.fino(() => { for (const [p, q] of [[29.5, 5.05], [31.6, 4.5], [34.2, 4.9]]) e.linea(p, q, p + 2, q - .2, .02, 0x2f2d2c, .05) }); manchas(e, [[29.9, 4.4, .5, .4, 0xbd9a8a], [32.9, 5, .4, .3, 0xd6b7a6]])
})
// Casa de adobe revocada en rosa: puerta alta con escalera y portón de tablas.
const adobeRosadoBalS = medido(36.7, 46.4, (e) => {
  const rosa = 0xc4aa9a, canto = 0xd9cdbb, junta = 0xe0d9ca, base = (s) => 2 - (s - 36.7) * .06
  e.tejado({ tipo: 'teja', sube: 1.3, vuelo: .5, color: 0xb79a86, hastial: 0xb79c8a }, 6); e.fino(() => { for (let s = 36.9; s < 46.3; s += .45) e.caja(s, s + .1, 5.7, 5.81, 0, .42, 0x6d5339); const r = e.g.r; for (let s = 36.8; s < 46.2; s += .42) e.caja(s, s + .3, 5.98, 6.06 + r() * .1, .2, .44, 0xa58a68) })
  // Mampostería con las juntas encaladas, más alta calle abajo.
  for (const [a, b] of [[36.7, 40.2], [40.2, 44.3], [45.5, 46.4]]) zocaloJunta(e, a, b, .05, base((a + b) / 2), 0xa39a8b, junta, 5, .55, .03)
  for (const [a, b, y0, y1, n] of [[37.6, 38.6, 3, 4, 2], [41.7, 43, 2.95, 3.95, 3]]) { e.pano(a - .14, b + .14, y0 - .1, y1 + .12, canto, .014); e.ventana(a, b, y0, y1, 0x9a6238, { hojas: n, tile: 'visillo' }); e.caja(a - .18, b + .18, y0 - .16, y0 - .05, 0, .1, 0xb7ab98) }
  // Puerta alta con escalera y pretil de cemento.
  e.pano(39.2, 40.55, 1.9, 4.2, canto, .014); e.pano(39.35, 40.4, 1.9, 4.05, 0x2d221b, .018); e.puerta(39.45, 40.35, 4.02, 0x8a5c30, { y0: 1.9, hojas: 2 }); e.pano(40.75, 41, 3.95, 4.08, 0x4a4643, .03); const cemento = 0xaca598
  e.caja(38.4, 40.5, 0, 1.85, 0, .5, cemento); for (let k = 0; k < 8; k++) e.caja(40.5 + k * .24, 40.74 + k * .24, 0, 1.68 - k * .21, 0, .42, tinte(cemento, .94)); e.caja(38.4, 40.5, 1.85, 2.35, .42, .52, cemento); e.base(() => { for (const d of [.42, .52]) e.cara([[40.5, 0, d], [42.4, 0, d], [42.4, .75, d], [40.5, 2.35, d]], cemento); e.cara([[40.5, 2.35, .42], [42.4, .75, .42], [42.4, .75, .52], [40.5, 2.35, .52]], tinte(cemento, 1.08)) }); e.caja(42.36, 42.44, 0, .75, .42, .52, cemento)
  // Portón de tablas bajo dintel rehundido.
  e.pano(44.15, 45.65, .5, 4.45, canto, .014); e.pano(44.3, 45.5, .5, 4.3, rosa, .018); e.pano(44.3, 45.5, .5, 3.35, 0x2a211c, .022); e.vano('tablas', 44.35, 45.45, .5, 3.25, 0x7d5535, { hojas: 2 }); for (let k = 0; k < 3; k++) e.caja(44.1, 45.7, k * .17, (k + 1) * .17, 0, .5 - k * .15, 0xb3aa9a)
  manchas(e, [[37.1, 4.4, .3, .3, 0xa79a8a], [39, 2.9, .22, .6, 0x9a9184], [45.95, 3.6, .3, .45, 0x9f968a], [43.6, 1.95, .5, .2, 0xb0957f], [41.2, 2.2, .5, .3, 0xb0957f]])
})

// Casa verde de dos torres y patio alto, con tejaroces blancos en cada vano.
const verdeCapotasBalS = medido(46.4, 61.7, (e) => {
  const verde = 0x3f8a74, claro = 0xdfe6de, F = -7.5
  e.caja(46.4, 48.4, 0, 6.6, F, 0, verde); e.caja(48.4, 51.4, 0, 11.6, F, 0, verde); e.caja(51.4, 56.7, 0, 10.6, F, -1.7, verde); e.caja(56.7, 61.7, 0, 11.8, F, 0, verde)
  for (const [a, b, d] of [[48.3, 51.5, 0], [51.3, 56.8, -1.7], [56.6, 61.8, 0]]) { const y = d ? 10.6 : a > 50 ? 11.8 : 11.6; e.caja(a, b, y, y + .1, F, d + .4, 0x7d4a3c); e.cara([[a, y + .1, d + .4], [b, y + .1, d + .4], [b - .4, y + .9, -5], [a + .4, y + .9, -5]], 0x8b5747); e.caja(a, b, 7.35, 7.52, d - .1, d + .12, claro); e.caja(a, b, y - .35, y, d - .1, d + .1, claro) }
  // Terraza cubierta sobre el cuerpo bajo.
  e.caja(46.4, 48.4, 6.6, 6.72, F, .1, 0x6d4a34); e.cara([[46.4, 8, -.2], [48.4, 8, -.2], [48.4, 8.3, -3], [46.4, 8.3, -3]], 0xd0a24a); for (const s of [46.5, 48.3]) e.caja(s - .05, s + .05, 6.7, 8, -.3, -.2, 0x6d4a34); e.caja(46.4, 48.4, 7.5, 7.6, -.3, -.22, 0x8d5a34)
  e.fino(() => e.baranda(47.4, 48.3, 6.7, -.05, .7, 0x8d5a34)); bloques(e, 46.4, 48.4, 1.6, 3, 0x9ba39e, 0x6f7a74, .45, .9)
  const vanoAlto = (m, a, b, y0, y1) => { m.ventana(a, b, y0, y1, 0x6d3b30, { hojas: 3, cuadros: 3, tile: 'visillo' }) }, conReja = (m, a, b, y0, y1) => { m.ventana(a, b, y0, y1, 0x5a4038, { hojas: 2 }); m.fino(() => { for (let s = a + .05; s < b; s += .15) m.pano(s, s + .03, y0 - .05, y1 + .05, 0xeceee9, .15); for (const y of [y0 + .3, y1 - .3]) m.pano(a - .04, b + .04, y, y + .03, 0xeceee9, .152) }) }
  conReja(e, 46.7, 48, 3.6, 5.2); capota(e, 46.5, 48.3, 5.55); conReja(e, 49.3, 50.3, 3.6, 5.25); capota(e, 48.7, 50.9, 5.6); vanoAlto(e, 49.4, 50.4, 8.3, 9.9); capota(e, 48.9, 50.9, 10.3)
  e.puerta(48.9, 50.6, 2.7, 0x6d3f35, { hojas: 3, montante: .5 }); e.fino(() => { for (const s of [49, 49.6, 50.15]) e.pano(s + .06, s + .4, 1.3, 2.05, 0xd2d8d6, .07) }); capota(e, 48.5, 51.2, 3.05, claro, .4, .6)
  e.en(-1.68, (m) => { conReja(m, 52.4, 53.6, 3.7, 5.1); capota(m, 52, 54, 5.45); vanoAlto(m, 52.8, 53.9, 8, 9.6); capota(m, 52.3, 54.3, 9.75, claro, .3); vanoAlto(m, 55.4, 56.3, 8.3, 9.7); capota(m, 55, 56.6, 9.8, claro, .3); m.puerta(55, 56.2, 5.1, 0x6d3f35, { y0: 2.3, hojas: 2, montante: .5 }); capota(m, 54.6, 56.6, 5.45) })
  // Jardinera alta del patio.
  e.caja(51.4, 56.4, 0, 2.05, -1.7, 0, tinte(verde, .96)); e.caja(51.4, 56.4, 2.05, 2.15, -1.7, .05, 0x9ba39e); for (const [s, r, h] of [[52.3, .75, 1.7], [53.5, .85, 2.1], [54.5, .5, 1.2]]) mata(e.g, e.detalle, e.X(s), 2.1, -.75, r, h, 0x6d7a3f); e.fino(() => { for (const y of [.75, 1.15, 1.55]) e.garabato(51.9, 55.6, y, 0xd3e0d6) })
  vanoAlto(e, 58.6, 60, 8.1, 9.9); capota(e, 58, 60.6, 10.4); conReja(e, 58.6, 59.9, 3.8, 6.1); capota(e, 58, 60.5, 6.5); e.pano(57.2, 60.4, .1, 2.7, 0x6d4236, .024, 'cochera'); e.marco(57.2, 60.4, .1, 2.7, .12, 0xb5bdb5, .05); e.fino(() => { for (let s = 57.4; s < 60.2; s += .4) for (const y of [.4, 1.2]) e.marco(s, s + .28, y, y + .55, .035, 0x4d2b24, .05, true) }); capota(e, 56.8, 61.5, 3.2, claro, .45, .6); e.medidor(47, 1.1)
  for (const s of [51.1, 61.2]) e.caja(s - .5, s + .5, 0, .55, .05, .5, 0x4f8a78)
})

// Casa de franjas de baldosa salmón y blanca con escalera de costado.
const salmonFranjasBalS = medido(61.7, 73.3, (e) => {
  const salmon = 0xc78a6e, blanca = 0xe0dcd2, cremaAlta = 0xddc89f
  e.trama(61.7, 73.3, .9, 3.2, 0xe0a488, 'baldosa', 1.6, 1.6, .006); e.trama(61.7, 73.3, 3.2, 5.1, 0xf0ece2, 'baldosa', 1.3, 1.3, .013); e.trama(61.7, 73.3, 5.1, 7.05, 0xe0a488, 'baldosa', 1.6, 1.6, .012); e.pano(61.7, 73.3, 4.1, 4.28, 0x9b7460, .02); e.zocalo(.92, 0x5a5650, 'baldosa', 61.7, 73.3, 0x8a857a); e.pano(61.7, 73.3, 2.02, 2.08, 0xe9e0d0, .018)
  e.pano(61.7, 73.3, 7.05, 8.7, cremaAlta, .008); e.caja(61.6, 73.4, 7, 7.16, 0, .12, 0xe6dfcd); e.caja(61.6, 67.8, 8.62, 8.8, -.3, .16, 0xe9e4d6); e.caja(67.8, 73.3, 8.7, 11, -7, 0, cremaAlta); e.caja(67.7, 73.4, 10.95, 11.12, -7.1, .16, 0xe9e4d6); ventanaMarco(e, 70, 72.3, 8.8, 10.1, 0x4a4038, 0xe6dfcd, { hojas: 3, tile: 'cristal' })
  for (const [a, b] of [[63.8, 65.3], [69.5, 72]]) { ventanaMarco(e, a, b, 3.4, 5, 0xe9e8e2, 0xf1efe8, { hojas: b - a > 2 ? 4 : 2, tile: 'visillo' }); rejaHorizontal(e, a, b, 3.4, 5, 0x3d3f42); e.caja(a - .2, b + .2, 3.1, 3.25, 0, .16, 0xeae6da) }
  e.puerta(66.8, 67.95, 4.95, 0x5a2b2c, { y0: 2.7, hojas: 2, montante: .45 }); e.persiana(63.7, 65.2, 2.05, 0x7a3a34); e.medidor(66.2, 4); e.fino(() => { e.linea(66.3, 5.6, 66.3, 7, .05, 0x3b3733, .2); e.linea(66, 6.8, 66.7, 6.8, .05, 0x3b3733, .22) })
  // Antepecho de cemento de la escalera.
  e.cara([[64.9, .02, .56], [70.6, .02, .56], [70.6, .6, .56], [68, 2.95, .56]], 0x9a9489); e.cara([[64.9, .02, .56], [68, 2.95, .56], [68, 2.95, .56], [64.9, 2.95, .56]], 0x9a9489); e.cara([[64.9, 2.95, .56], [68, 2.95, .56], [68, 2.95, 0], [64.9, 2.95, 0]], 0xb0aa9f); e.cara([[68, 2.95, .56], [70.6, .6, .56], [70.6, .6, .4], [68, 2.95, .4]], 0xb0aa9f); e.cara([[64.9, .02, 0], [64.9, .02, .56], [64.9, 2.95, .56], [64.9, 2.95, 0]], 0x8b857b); e.garabato(65.4, 66.8, 1.2, 0x55504a, .57); e.garabato(67.2, 68.8, 1.5, 0x4a4f55, .57)
})

// Edificio blanco de cuatro plantas, bajo de baldosa negra y aletas verticales.
const blancaAletasBalS = medido(73.3, 85.5, (e) => {
  const blanco = 0xdedad2, V = .85, marco = 0x5a3434
  e.trama(73.3, 85.5, .7, 3.5, 0x4a4f57, 'baldosa', 1.6, 1.6, .012); e.zocalo(.7, 0x9f988b, 'cemento', 73.3, 85.5); e.caja(73.3, 85.5, 3.48, 3.62, 0, .06, 0xd0ccc2)
  for (const y of [4.7, 7.5, 10.2]) { e.ventana(73.8, 77.2, y, y + 1.35, y === 7.5 ? marco : 0x8d8a82, { hojas: 6, cuadros: y === 7.5 ? 1 : 3, tile: y === 7.5 ? 'cortina' : 'visillo' }); e.caja(73.6, 77.4, y - .16, y - .04, 0, .14, blanco); for (const [a, b] of [[77.9, 78.45], [78.95, 79.75]]) e.pano(a, b, y - .9, y + .9, 0x9fb0ac, .02, 'azulejos') }
  for (const s of [78.62, 79.9]) e.caja(s - .1, s + .1, 2.9, 12, 0, .38, 0xeceae4); e.caja(73.2, 85.6, 12, 12.18, -.4, .3, 0xd0ccc2)
  for (const y of [6.1, 8.95]) { e.caja(80.4, 85.5, y, y + 1.05, 0, V, blanco); e.caja(80.4, 85.5, y + 2.65, y + 2.85, 0, V, blanco); e.en(V - .1, (m) => { m.pano(80.5, 85.4, y + 1.05, y + 2.65, 0x4a4d50, 0, 'cristal'); m.fino(() => m.reticula(80.5, 85.4, y + 1.05, y + 2.65, 7, [y + 2.1], 0x4a3a34, .02, .07)) }); for (const s of [80.4, 85.4]) e.cara([[s, y, 0], [s, y, V], [s, y + 2.85, V], [s, y + 2.85, 0]], tinte(blanco, .93)); e.cara([[80.4, y, 0], [85.5, y, 0], [85.5, y, V], [80.4, y, V]], tinte(blanco, .8)) }
  for (const [a, b] of [[80.7, 82.4], [83, 84.9]]) e.ventana(a, b, 4.2, 5.55, marco, { hojas: 3, cuadros: 3, tile: 'cortina' })
  e.pano(73.8, 76.9, .1, 2.45, granate, .026, 'cochera'); e.ventana(73.8, 76.9, 2.5, 3.1, granate, { hojas: 4, tile: 'cristal' }); e.puerta(77.3, 78.4, 2.6, granate, { hojas: 1 }); e.ventana(79.9, 81.2, 1.25, 2.65, granate, { hojas: 3 }); e.fino(() => { for (let s = 79.95; s < 81.2; s += .16) e.pano(s, s + .025, 1.2, 2.7, 0xc9c5ba, .15) }); e.puerta(82.2, 83.9, 2.65, 0x7a342e, { hojas: 3, montante: .4 }); e.caja(84.35, 84.75, .55, 2.1, 0, .22, 0xc89a3a); e.fino(() => { for (const s of [84.4, 84.52, 84.64]) e.caja(s, s + .04, 2.1, 6, .04, .1, 0xc89a3a) }); e.tubo(73.45, .1, 12, 0x6d3b38, .12); e.tubo(85.2, .1, 6.1, 0xd9d6cd, .14)
})

// --- Acera oeste -------------------------------------------------------------------
const teja = 0xa5765f
// Casa baja roja de la esquina de Ballivián.
export const rojo = 0xc77860
export const cornisaRoja = (e, a, b, y) => { e.caja(a, b, y - .12, y + .06, -.35, .1, tinte(rojo, .9)); e.pano(a, b, 1.18, 1.26, tinte(rojo, .82), .018); e.zocalo(.3, 0x7d6a5c, 'cemento', a, b) }
const rojaMolleBalS = medido(0, 12.9, (e) => {
  cornisaRoja(e, 0, 12.9, 4.35); for (const [a, b, y0, y1] of [[3.3, 5.3, 1.15, 2.7], [10.4, 11.5, 1.45, 2.75]]) { e.ventana(a, b, y0, y1, 0x5a3a34, { hojas: 3, tile: 'cristal' }); e.fino(() => { for (let s = a + .05; s < b; s += .15) e.pano(s, s + .025, y0 - .05, y1 + .05, 0x3b3331, .15) }) }
  e.pano(8.75, 9.85, .1, 2.55, 0x35211c, .016); e.puerta(9.3, 9.85, 2.5, 0x5a2d24, { hojas: 1 }); e.fino(() => { for (let s = 8.8; s < 9.8; s += .16) e.pano(s, s + .08, .12, 1.45, 0xb08a5c, .08); for (const y of [.3, 1.2]) e.pano(8.78, 9.82, y, y + .07, 0xb08a5c, .085) })
  e.base(() => { const { g, X } = e; g.ring(X(12.4), 2.75, .05, 0, 0, .24, 0x3f6fae, 16) }); e.garabato(.5, 1.7, 2.3, 0x23262c); e.garabato(.6, 1.6, 1.6, 0x2f7a5a); e.garabato(2, 3, 1.9, 0x4a4040); e.garabato(6.9, 7.9, 1.7, 0x3b3331)
})
// Casa parda de tejado bajo con chimenea y piedra irregular en la base.
const tejaChimeneaBalS = medido(12.9, 18.8, (e) => {
  const muro = 0xa99878
  e.tejado({ tipo: 'teja', sube: 1.7, vuelo: .5, color: teja, hastial: muro, fascia: [.2, 0xd9cdb4] }, 3.5); e.caja(17.9, 18.85, 0, 5.6, -1.4, .05, muro); e.caja(18.05, 18.65, 5.6, 6.5, -1.1, -.4, muro); for (const [y, v] of [[5.6, .18], [6.5, .14]]) { e.cara([[17.9 - v, y, .1], [18.85 + v, y, .1], [18.7, y + .28, -.7], [18.05, y + .28, -.7]], teja); e.caja(17.9 - v, 18.85 + v, y - .06, y, -1.5, .1, teja) }
  e.laja(12.9, 18.8, .02, .95, 0x9b7f62, 0x6d6152, .04); e.ventana(14.95, 16.35, 1.2, 2.85, 0x9a6d3c, { hojas: 3, cuadros: 3 }); e.fino(() => { for (let s = 15; s < 16.35; s += .19) e.pano(s, s + .025, 1.15, 2.9, 0x2f3134, .15) }); for (const [y0, y1] of [[2.9, 3.12], [1, 1.12]]) e.caja(14.75, 16.55, y0, y1, 0, .1, 0xa3553f); e.pano(12.95, 13.35, 1.1, 1.6, 0x8d8371, .02); e.garabato(17, 17.8, 1.5, 0x857a68)
})
const pardaPuertaBalS = medido(18.8, 23, (e) => {
  const muro = 0xa39275
  e.caja(18.8, 23, 4.85, 5, -.35, .1, 0x8d8470); tinaco(e, 19.6, 5, -1.3); e.laja(20.55, 23, .02, .9, 0x9b7f62, 0x6d6152, .04); e.caja(18.95, 20.6, 2.75, 2.98, 0, .12, 0xa3553f); e.pano(19.1, 20.4, .1, 2.7, 0xa8783c, .026, 'madera'); e.fino(() => { for (let s = 19.15; s < 20.4; s += .22) e.pano(s, s + .02, .12, 2.68, 0x5d3d1c, .036) })
  e.ventana(21.7, 23, .95, 2.3, 0x7d5a36, { hojas: 3, cuadros: 2, reja: hierro }); e.caja(21.5, 23, 2.35, 2.5, 0, .1, 0xa3553f); manchas(e, [[21, 3.9, .7, .4, tinte(muro, .93)]])
})
// Cuerpo de dos plantas con dinteles y alféizares de ladrillo.
const pardaLadrillosBalS = medido(23, 31.2, (e) => {
  const muro = 0xa39275
  e.caja(22.9, 31.3, 6.1, 6.28, -.4, .16, 0x8d8a7d); e.laja(23, 31.2, .02, 1.05, 0x9b7f62, 0x6d6152, .04)
  for (const [a, b, y0, y1, n] of [[25.2, 26.15, 4.35, 5.65, 2], [27.5, 29.25, 4.3, 5.6, 3], [25.35, 26.25, 1.65, 3, 2], [27.65, 29.3, 1.55, 3, 3]]) { e.ventana(a, b, y0, y1, 0x9a6d3c, { hojas: n, tile: y0 > 4 ? 'cortina' : 'cristal' }); e.caja(a - .15, b + .15, y1 + .04, y1 + .2, 0, .1, 0xa3553f); e.caja(a - .15, b + .15, y0 - .2, y0 - .05, 0, .14, 0xa3553f) }
  e.fino(() => { e.pano(27.75, 29.2, 1.65, 2.9, 0x2f7a55, .052, 'cortina'); for (const [a, b] of [[25.35, 26.25], [27.65, 29.3]]) for (let s = a + .06; s < b; s += .17) e.pano(s, s + .025, 1.6, 3.05, 0x2f3134, .15) }); e.laja(30.45, 31.2, 3.1, 4.2, 0x8d6a4f, 0x6d5a48, .03); manchas(e, [[24.1, 3.4, .5, .5, tinte(muro, 1.07)], [30.6, 2.2, .4, .8, 0x8f7a5e]]); e.garabato(29.8, 30.6, 1.4, 0x7a705e)
})
// Casa azul larga bajo teja: portón de arco, vanos chicos y recercos blancos.
const azul = 0x7fa6b8, blanco = 0xe6e4db
const azulTeja = (e, a, b, y) => { e.tejado({ tipo: 'teja', sube: 1.6, vuelo: .5, color: 0xc4a18a, hastial: tinte(azul, .9), fascia: [.18, 0xc9c0ae] }, y); e.caja(a, b, y - .55, y - .4, 0, .12, 0xd8d3c5); manchas(e, [[a + (b - a) * .3, .4, 1, .22, 0xa9a294], [a + (b - a) * .75, .35, .8, .2, 0xb5ac9b]]) }
const azulArcoBalS = medido(31.2, 35, (e) => { azulTeja(e, 31.2, 35, 3.8); e.arco(31.7, 33.25, .1, 3, { rim: .32, marco: blanco, reja: null, arranque: 2.15 }); e.pano(31.7, 33.25, .1, 2.2, 0x8d928f, .03, 'madera'); e.fino(() => { e.pano(32.45, 32.5, .1, 2.2, 0x4a4f50, .04); for (let k = 1; k < 6; k++) { const t = Math.PI * k / 6; e.linea(32.475, 2.2, 32.475 + Math.cos(t) * .7, 2.2 + Math.sin(t) * .72, .03, 0x3b3836, .035) } }); for (const s of [33.75, 34.2]) { e.caja(s, s + .4, 1.4, 1.95, 0, .06, 0x3b3d3e); e.pano(s + .06, s + .34, 1.47, 1.88, 0xb9b8b0, .066) }; e.pano(33.65, 34.7, 1.3, 2.05, 0xd8d5ca, .016) })
const azulLargaBalS = medido(35, 46.2, (e) => { azulTeja(e, 35, 46.2, 4.55); for (const [a, b, y0, y1] of [[36.45, 37.75, 1.6, 3], [38.45, 39.55, 2.2, 3]]) { e.ventana(a, b, y0, y1, 0x5a4a3e, { hojas: 2 }); rejaHorizontal(e, a, b, y0, y1, 0x4a4038, .14, .16) } e.marco(43.45, 44.6, .1, 2.5, .24, blanco, .05); e.puerta(43.45, 44.6, 2.5, 0x5a4034, { hojas: 2 }); e.garabato(45, 45.9, 1.4, 0xb5484a); e.medidor(41.5, 1.5) })
const azulFinalBalS = medido(46.2, 52.4, (e) => { azulTeja(e, 46.2, 52.4, 5.2); e.marco(49, 50.25, .1, 2.65, .28, blanco, .05); e.vano('tablas', 49, 50.25, .1, 2.65, 0x7a7264, { hojas: 2 }); e.ventana(51, 51.85, 1.9, 2.9, 0x6d6656, { hojas: 2, tile: 'madera' }); e.tubo(52.25, 3.6, 5, 0x55504a, .06) })
// Casa rosada baja de recercos claros.
const rosaTejaBalS = medido(52.4, 58.4, (e) => {
  const rosa = 0xb8686c, marco = 0xd9cfb0
  e.tejado({ tipo: 'teja', sube: 1.4, vuelo: .5, color: 0xc4a18a, hastial: tinte(rosa, .9), fascia: [.18, 0xc9c0ae] }, 4.5); e.pano(52.4, 58.4, 3.45, 3.7, 0xb8a39b, .014); e.caja(52.4, 58.4, 3.72, 3.8, 0, .06, marco); e.marco(53.05, 54, .1, 2.6, .17, marco, .05); e.puerta(53.05, 54, 2.6, 0x5a2f28, { hojas: 1 }); e.caja(52.7, 54.35, 2.95, 3.06, 0, .08, marco)
  e.pano(55.05, 57.1, 1.3, 2.95, marco, .02); e.ventana(55.4, 56.75, 1.6, 2.7, 0x6d4a34, { hojas: 3, reja: 0x5a3f30 }); for (const s of [57.55, 58]) e.pano(s, s + .14, .5, 3.4, marco, .02); e.garabato(54.3, 55, 1.2, 0x8a4a50)
})
// Farmacia: cuerpo anaranjado volado sobre bajo de baldosa blanca.
const farmaciaTurnoBalS = medido(58.4, 66.2, (e) => {
  const naranja = 0xc19a76, V = .7, marron = 0x4a2a26
  e.pano(58.4, 66.2, 1.55, 3.9, 0xdfd8c6, .012); bloques(e, 58.4, 66.2, .05, 1.55, 0xb08a68, 0x7d6048, .13, .36); e.caja(58.4, 66.2, 3.9, 7.3, 0, V, naranja); e.cara([[58.4, 3.88, 0], [66.2, 3.88, 0], [66.2, 3.88, V], [58.4, 3.88, V]], 0xcfc7b8)
  e.en(V, (m) => { for (const [a, b] of [[60.1, 61.9], [62.9, 64.7]]) { m.marco(a, b, 4.75, 6.7, .1, 0xeeece4, .05, true); m.ventana(a, b, 4.75, 6.7, marron, { hojas: 3, cuadros: 2, tile: 'cortina' }) } }); manchas(e, [[62.35, 5.7, .22, .22, 0xa8483c]], V + .016)
  e.cara([[58.2, 7.35, V + .45], [66.3, 7.35, V + .45], [66.3, 8.3, -2.5], [58.2, 8.3, -2.5]], 0x9a4a3a); e.caja(58.3, 66.25, 7.18, 7.34, 0, V + .4, 0xe3ddcf); e.fino(() => { for (let s = 58.3; s < 66.3; s += .28) e.cara([[s, 7.37, V + .45], [s + .1, 7.37, V + .45], [s + .1, 8.32, -2.5], [s, 8.32, -2.5]], 0x7a382c) })
  e.ventana(59.6, 60.7, 2, 3.45, 0x5a4a40, { hojas: 2 }); rejaHorizontal(e, 59.6, 60.7, 2, 3.45, 0x5a3a34); for (const [a, b, y0] of [[61.6, 62.85, .55], [64.2, 65.2, .5]]) { e.puerta(a, b, y0 + 2.6, marron, { y0, hojas: 2 }); e.marco(a, b, y0, y0 + 2.6, .08, 0xc9bba6, .05); for (let k = 0; k < 3; k++) e.caja(a - .15, b + .15, k * y0 / 3, (k + 1) * y0 / 3, 0, .56 - k * .16, 0xb0a898) }
  e.banderola(58.75, 3.7, 7.05, V + .02, V + .75, 0xc2512f, [['FARMACIA', .36, 0x23303a]], { vertical: true }); e.fino(() => { for (const s of [60.8, 64.1]) e.linea(s, 4.05, s + .5, 3.95, .04, 0x3a3836, V + .04) })
})
// Edificio crema y rosa de tres pisos sobre cocheras plegables.
const cremaRosaBalS = medido(66.2, 73, (e) => {
  const rosa = 0xb27a80, muro = 0xdccfa8, V = .75, marron = 0x5a322b
  e.trama(66.2, 73, .05, 3.1, 0x5a6d86, 'baldosa', 1.6, 1.6, .012); for (const [a, b, h] of [[66.5, 68.7, 2.45], [70, 72.4, 2.9]]) { e.marco(a, b, .1, h, .08, 0xcfcabd, .05); e.pano(a, b, .1, h, 0x7a3b30, .024, 'cochera'); e.fino(() => { for (let k = 1; k < 4; k++) e.pano(a + (b - a) * k / 4 - .02, a + (b - a) * k / 4 + .02, .1, h, 0x4a221c, .036) }) } tejadillo(e, 66.2, 68.9, 2.62, 2.95, .55, 0x9a6d58); e.medidor(69.45, 1); e.tubo(69.75, .1, 3.1, 0xc9c6bc, .1)
  e.caja(66.2, 69, 3.1, 11.5, 0, .25, muro); e.caja(69, 73, 3.1, 11.5, 0, V, muro); e.cara([[69, 3.08, 0], [73, 3.08, 0], [73, 3.08, V], [69, 3.08, V]], 0xcfc5ae)
  for (let k = 0; k < 3; k++) { const y = 3.1 + k * 2.8; e.caja(66.2, 69, y, y + .75, .2, .28, rosa); e.caja(69, 73, y, y + .75, V - .05, V + .03, rosa); e.en(.25, (m) => m.ventana(66.9, 68.5, y + .85, y + 2.6, marron, { hojas: 3, cuadros: 3, tile: 'visillo' })); e.en(V, (m) => { m.ventana(69.75, 72.5, y + .85, y + 2.65, marron, { hojas: 3, tile: 'cortina' }); m.fino(() => { for (const q of [1.2, 1.6, 2, 2.3]) m.pano(69.75, 70.6, y + q, y + q + .035, marron, .11) }); m.caja(69.6, 72.65, y + .74, y + .84, 0, .1, 0xd9cfb8) }) }
  e.en(V, (m) => m.fino(() => { for (const s of [69.1, 69.28, 69.46]) m.pano(s, s + .07, 3.85, 11.4, rosa, .035) }))
  // Del rótulo sólo se copian las dos palabras que se leen.
  e.rotulo(69.02, 69.7, 4.35, 5.2, 0x232b45, [], V + .06); e.fino(() => { e.texto('PENIEL', 69.05, 69.67, 4.88, .2, 0xc9cbd0, V + .08); e.texto('ENCUENTRO', 69.05, 69.67, 4.55, .11, 0xd9a63a, V + .08) }); e.caja(66.1, 73.1, 11.5, 11.9, -.4, V + .1, rosa); e.caja(66.2, 73, 11.9, 12.6, -6, -.6, 0xb3654c)
})
// Edificio de seis plantas con la medianera de ladrillo a la vista.
const oscuraSeisBalS = medido(73, 79.5, (e) => {
  const V = .85, negro = 0x3d4348, blanco2 = 0xdad3c3
  e.trama(73, 79.5, .05, 4, 0x4a5056, 'baldosa', 1.4, .7, .012); e.pano(73.1, 79.3, 4, 5.75, 0x5d6468, .02, 'cristal'); e.fino(() => e.reticula(73.1, 79.3, 4, 5.75, 6, [], negro, .035, .07)); e.caja(73, 79.5, 5.7, 5.95, 0, .1, blanco2)
  for (let k = 0; k < 4; k++) { const y = 5.95 + k * 2.75; e.caja(73, 79.5, y, y + 1.05, 0, V, blanco2); e.caja(73, 79.5, y + 2.6, y + 2.75, 0, V, blanco2); e.en(V - .12, (m) => { m.pano(73.05, 79.45, y + 1.05, y + 2.6, 0x59708c, 0, 'cristal'); m.fino(() => m.reticula(73.05, 79.45, y + 1.05, y + 2.6, 6, [y + 1.5], negro, .02, .07)) }); e.cara([[79.5, y, 0], [79.5, y, V], [79.5, y + 2.75, V], [79.5, y + 2.75, 0]], blanco2) }
  e.cara([[73, 5.94, 0], [79.5, 5.94, 0], [79.5, 5.94, V], [73, 5.94, V]], 0xb5ae9f); e.caja(76.4, 78.6, 16.9, 18.7, -5.5, -2.5, 0xb56f52); tinaco(e, 77.5, 18.7, -4, 0xd2d2cc, .6, 1.2)
  e.pano(73.35, 76.1, .1, 3, 0x2f3538, .024, 'metal'); e.fino(() => { for (let s = 73.4; s < 76.1; s += .2) e.pano(s, s + .05, .12, 2.98, 0x4a5256, .036) }); e.pano(76.4, 79.1, .1, 2.6, 0x23201e, .018); e.persiana(76.4, 79.1, 2.65, 0x77736a, 1.95); e.pano(76.45, 79.05, .1, 1.9, 0xffffff, .026, 'abarrotes')
  e.fino(() => { for (let s = 76.5; s < 79.1; s += .3) e.pano(s, s + .035, .85, 1.95, 0xd9c06a, .1); for (const y of [.9, 1.4, 1.9]) e.pano(76.4, 79.1, y, y + .035, 0xd9c06a, .102); [0xc8485a, 0xd26a8a, 0xb93a3a, 0x4f9a5a, 0xc8485a, 0xe0dcd0].forEach((c, k) => { const s = 76.45 + k * .43; e.pano(s, s + .38, .12, .82, c, .09); e.pano(s + .08, s + .3, .4, .66, tinte(c, 1.3), .094) }) })
  e.caja(76.05, 76.4, .05, 1.1, .1, .5, 0x8fc23f)
})
// Solar de la esquina: muro de adobe y planchas sobre la roca descubierta.
const solarCalaminaPlataBalS = medido(79.5, 87, (e) => {
  e.caja(79.5, 87, 0, 2.1, -.4, 0, 0x978a78); adobes(e, 79.5, 87, .4, 2.1, 0x9f927f); planchas(e, 79.5, 2, [[1.2, 3.35, 0x9aa3a3], [1.3, 3.3, 0x9aa3a3], [1.5, 3.55, 0x8d9797], [1.4, 3.6, 0xa3aaa8], [1.1, 3.6, 0x94604a], [1, 3.7, 0x8d5540]])
  e.base(() => { const r = e.g.r; for (let s = 79.6; s < 86.6; s += .55) e.caja(s, s + .3 + r() * .4, 0, .25 + r() * .5, 0, .15 + r() * .35, tinte(0xb09c80, .85 + r() * .3)) })
})

export const fachadasBallivianPlata = {
  guijarroEscaleraBalS, escalonadaBalS, guijarroPardoBalS, rosaVentanasBalS, adobeRosadoBalS, verdeCapotasBalS, salmonFranjasBalS, blancaAletasBalS,
  rojaMolleBalS, tejaChimeneaBalS, pardaPuertaBalS, pardaLadrillosBalS, azulArcoBalS, azulLargaBalS, azulFinalBalS, rosaTejaBalS, farmaciaTurnoBalS, cremaRosaBalS, oscuraSeisBalS, solarCalaminaPlataBalS,
}
