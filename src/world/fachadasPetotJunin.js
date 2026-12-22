import { estirado } from './alzadoEstirado'
import { calvas, chapas, inclinado, juntas, letraTigo, medianera, medido, paves, rejaAros, sombra, tinte, tono, trapecio, ventanaMarco } from './piezasPetotMercado'

// Petot entre Ayacucho y Junín. En la acera este s=0 es la esquina de
// Ayacucho; en la oeste, la de Junín.
const blanco = 0xf1f0ea

// --------------------------------------------------------------- acera este
// Costado de la casa de adobe de los refrescos: los niveles son los de su
// cara de Ayacucho (adobeRojoAyuW).
const adobeBandasPetM = medido(5.9, 11.4, (e) => {
  const H = 7.6, adobe = 0xb09468, revoque = 0xd0c5ae
  e.trama(5.9, 11.4, .5, H, revoque, 'estuco', 2.6, 2.6, .006)
  // Adobe a la vista en la planta alta, con el contorno del revoque roto.
  for (const [a, b, y] of [[5.9, 6.6, 5], [6.6, 7.9, 6.7], [7.9, 8.6, 5.4], [8.6, 9.6, 5.75], [9.6, 11.4, 5.1]]) e.pano(a, b, y, H, adobe, .012)
  e.fino(() => { for (let y = 5.15, j = 0; y < H; y += .15, j++) { e.pano(8.1, 11.4, y, y + .02, 0x8b7350, .018); for (let s = 8.2 + (j % 2) * .2; s < 11.3; s += .42) e.pano(s, s + .02, y, y + .15, 0x8b7350, .019) } })
  calvas(e, 6, 11.2, 4.7, 5.6, 12, adobe, .02); calvas(e, 6, 11.2, .6, 4.6, 20, 0xb9a88a, .02)
  // Anuncios pintados, ya borrosos.
  e.pano(5.9, 8, .55, 4, 0xb3c0bd, .01); e.pano(8, 9, 2, 4.5, 0xc79c86, .014); e.pano(10.4, 11, 1.9, 4.4, 0xc49a83, .014); e.pano(8, 9, .55, 2, 0xa9bfbe, .014); e.pano(10.4, 11.4, .55, 1.9, 0xb7b6a8, .014)
  ventanaMarco(e, 9, 10.35, 4.2, 5.3, 0x8a3f34, 0xd8ccb2, { hojas: 2, cuadros: 3, tile: 'cristal' }); e.caja(8.9, 10.45, 4.02, 4.15, 0, .16, 0xb9a182)
  e.ventana(9, 10.35, 1.35, 2.5, 0x8a3f34, { hojas: 3, tile: 'cristal', reja: 0xa04238 }); e.caja(8.9, 10.45, 1.2, 1.32, 0, .14, 0xb9a182)
  e.zocalo(.5, 0xa39a8c, 'mamposteria'); e.caja(5.9, 11.4, H, H + .12, -.4, .16, 0xb3a184)
  e.fino(() => { e.linea(7.4, 7.4, 9.2, 5.2, .02, 0x2a2826, .05); e.linea(9.2, 5.2, 9.3, 4, .02, 0x2a2826, .05) }); e.derecha(11.4, 8, 0, (m) => m.trama(0, 8, 4.8, H, adobe, 'estuco', 1.6, 1.6))
})

// Casa de faja azul: el revoque se cae por encima de las ventanas.
const adobeFajaPetM = medido(23.6, 30.9, (e) => {
  const gris = 0xd3cdc1, adobe = 0x9f8568
  e.trama(23.6, 30.9, 2.9, 5, gris, 'estuco', 2.4, 2.4, .006); e.pano(23.6, 30.9, .5, 2.65, 0xc3bdb0, .008)
  e.pano(23.6, 24.35, .75, 2.6, 0x8ea9bd, .014); e.pano(24.35, 24.6, .75, 2.6, blanco, .014); e.pano(26.3, 27.25, .75, 2.6, 0x7f9db8, .014); e.pano(24.6, 26.3, .75, 1.2, 0x8ea9bd, .013); e.pano(27.25, 27.55, .75, 2.6, blanco, .015)
  // Franja irregular de adobe descubierto.
  const y = [2.78, 2.95, 2.86, 3, 2.9, 2.98, 2.84, 2.93, 2.99, 2.87, 2.94, 3.02, 2.9, 2.8]
  for (let i = 0; i < 13; i++) { const a = 23.6 + i * 7.3 / 13, b = a + 7.3 / 13; e.cara([[a, y[(i + 5) % 14] - .32, .02], [b, y[(i + 6) % 14] - .32, .02], [b, y[i + 1], .02], [a, y[i], .02]], i % 3 ? adobe : 0xb09a7c) }
  for (const [a, b, y0, y1] of [[24.75, 26.05, 1.45, 2.6], [27.75, 29, 1.45, 2.6]]) { e.ventana(a, b, y0, y1, 0xa85f30, { hojas: 3, cuadros: 3, tile: 'visillo' }); e.caja(a - .1, b + .1, y0 - .12, y0, 0, .12, 0xb7ab98) }
  e.garabato(27.9, 29.4, 1, 0x3f4548); e.garabato(25, 26.1, .95, 0xb7c4cc); calvas(e, 29.2, 30.8, .6, 1.4, 7, adobe, .024); calvas(e, 23.8, 30.8, 3.1, 4.8, 16, 0xbeb7a9); calvas(e, 30.3, 30.9, 2.4, 4.8, 6, adobe, .02)
  e.fino(() => { e.linea(27.9, 4.9, 27.75, 4, .03, 0x7d7466, .02); e.linea(27.75, 4, 28, 3, .035, 0x7d7466, .02) })
  e.zocalo(.55, 0xa59c8e, 'mamposteria'); e.caja(23.6, 30.9, 4.9, 5.08, -.3, .12, 0xc9c3b6)
})

// Torre encalada del mirador de madera, sobre una cochera negra.
const miradorMaderaPetM = medido(30.9, 35, (e) => {
  const claro = 0xe9e9e4, marron = 0x5a3a2a
  e.pano(30.9, 35, .04, 9.6, claro); e.caja(30.9, 35, 9.52, 9.68, -.3, .1, 0xd9d8d0); e.pano(31, 31.85, 4.2, 5.6, 0xd6d7d4, .02); e.ventana(31.05, 31.8, 4.35, 5.5, marron, { hojas: 1, tile: 'visillo' })
  bloquesJamba(e, 31.05, 31.6); bloquesJamba(e, 34.55, 34.95)
  e.vano('chapa', 31.65, 34.5, .1, 2.8, 0x232427, { hojas: 4 }); e.pano(31.65, 34.5, 2.45, 2.8, 0x17181a, .05); e.fino(() => { for (let s = 31.7; s < 34.4; s += .34) { e.linea(s, 2.47, s + .34, 2.78, .025, 0x4a4c50, .06); e.linea(s, 2.78, s + .34, 2.47, .025, 0x4a4c50, .06) } })
  // Mirador: antepecho blanco, carpintería de madera y tejadillo.
  trapecio(e, 31.7, 35, .45, .02, .72, 3.15, 4.65, claro); trapecio(e, 31.7, 35, .45, .02, .7, 4.65, 6.3, 0xc9c6bd, (m, p, q, i) => {
    m.pano(p + .03, q - .03, 4.72, 6.2, 0xe7e3d8, .01, 'cortina')
    for (const s of i === 1 ? [p, p + (q - p) * .25, p + (q - p) * .5, p + (q - p) * .75, q] : [p, q]) m.pano(s - .05, s + .05, 4.65, 6.3, marron, .02)
    for (const y of [4.66, 6.22]) m.pano(p, q, y, y + .1, marron, .025)
  })
  e.cara([[31.5, 6.3, .95], [35, 6.3, .95], [35, 6.85, .02], [31.5, 6.85, .02]], 0xa88468); e.cara([[31.5, 6.18, .93], [35, 6.18, .93], [35, 6.3, .95], [31.5, 6.3, .95]], 0x7a5a45); e.cara([[35, 6.18, .02], [31.5, 6.18, .02], [31.5, 6.18, .93], [35, 6.18, .93]], 0x6b5040)
  e.fino(() => { for (let s = 31.7; s < 35; s += .28) e.cara([[s - .04, 6.32, .95], [s + .04, 6.32, .95], [s + .04, 6.87, .02], [s - .04, 6.87, .02]], 0x7f5d48) })
  ventanaMarco(e, 32, 33.6, 6.95, 8.05, 0x3a3230, 0xf3f1ea, { hojas: 3, tile: 'visillo' }); e.izquierda(30.9, 8, 0, (m) => medianera(m, 8, 5, 9.5, { c: 0xb99a80, horm: 0xb7a692 }))
})
function bloquesJamba(e, a, b) { for (let y = .1, i = 0; y < 3; y += .28, i++) e.caja(a, b, y, y + .25, 0, .06, tinte(0xb7b9b2, i % 2 ? 1 : .92)) }

// Tres plantas blancas de marcos coral, con toldo sobre las ventanas altas.
const marcosCoralPetM = medido(35, 45.3, (e) => {
  const coral = 0xd06a5c, claro = 0xe7e7e2, negro = 0x2c2c2e
  e.trama(35, 45.3, .04, 3.05, 0xdcdcd8, 'piedra', .5, .5, .006); e.trama(35, 45.3, 3.1, 8.4, claro, 'estuco', 2.6, 2.6, .006)
  e.caja(35, 41.3, 3.05, 3.16, 0, .08, coral); e.pano(35, 35.18, .04, 8.4, 0xb9b6ac, .02); e.pano(41.3, 41.42, .04, 8.4, 0xb9b6ac, .02)
  for (const [a, b] of [[35.75, 38.2], [38.75, 40.8]]) {
    for (const [y0, y1] of [[1, 2.35], [3.9, 5.15], [6.85, 7.95]]) { e.marco(a, b, y0, y1, .09, coral, .06, true); e.ventana(a, b, y0, y1, negro, { hojas: 4, tile: 'cortina' }) }
    rejaAros(e, a, b, 1, 2.35, 0x2c2c2e, .16)
    // Emplomado geométrico de la segunda planta.
    e.fino(() => { const w = (b - a) / 5; for (const [i, y] of [[0, 4.3], [1, 4.75], [2, 4.3], [3, 4.75], [4, 4.3]]) e.pano(a + i * w, a + (i + 1) * w, y - .02, y + .02, negro, .13); for (let i = 1; i < 5; i++) e.pano(a + i * w - .018, a + i * w + .018, 3.9, 5.15, negro, .132) })
  }
  // Alero de chapa entre plantas y toldo amarillo y verde.
  e.cara([[35, 5.72, .62], [41.4, 5.72, .62], [41.4, 5.95, .02], [35, 5.95, .02]], 0x8b7a6c); e.cara([[41.4, 5.7, .02], [35, 5.7, .02], [35, 5.7, .6], [41.4, 5.7, .6]], 0x5d5047); e.fino(() => { for (let s = 35.2; s < 41.4; s += .3) e.cara([[s - .04, 5.74, .62], [s + .04, 5.74, .62], [s + .04, 5.97, .02], [s - .04, 5.97, .02]], 0x6a5a4d) })
  for (const [a, b, c] of [[35.4, 36.5, 0xe3b63a], [36.5, 38.2, 0x3f8a7a], [38.4, 39.7, 0xe3a836], [39.7, 41, 0x3f8a7a]]) e.cara([[a, 7.95, .85], [b, 7.95, .85], [b, 8.35, .02], [a, 8.35, .02]], c)
  e.caja(35.4, 41, 7.88, 7.94, .82, .86, 0x6a6a64); e.caja(35, 45.3, 8.36, 8.5, -.3, .08, 0xc9c6bc)
  // Escalera: bandas verticales de pavés con marco coral.
  for (const [y0, y1] of [[1, 2.4], [3, 5.15]]) { e.marco(42.75, 43.6, y0, y1, .08, coral, .05, true); paves(e, 42.75, 43.6, y0, y1) }
  e.puerta(41.65, 42.45, 2.3, 0x5a2f28, { y0: .12 }); e.caja(41.5, 42.6, 0, .12, 0, .25, 0xa8a397); e.caja(41.4, 42.8, 2.6, 2.72, 0, .5, claro); e.medidor(38.45, 2.05); e.medidor(41.5, 1.9); e.pano(43.7, 45.3, .04, 1.1, 0xd0cfc9, .02); e.fino(() => { for (let s = 43.8; s < 45.3; s += .16) e.pano(s, s + .02, .06, 1.08, 0xb3b1a9, .026) })
})

// Torre blanca con tienda: mirador de madera y ventana de marco rojo.
const tiendaMiradorPetM = medido(45.3, 49.1, (e) => {
  const marron = 0x5b372b, claro = 0xebebe6
  e.trama(45.3, 49.1, .04, 3.2, 0xdededa, 'piedra', .5, .5, .006); e.pano(45.3, 49.1, 3.2, 9.6, claro, .006); e.caja(45.3, 49.1, 9.5, 9.66, -.3, .1, 0xd6d5cd)
  e.caja(45.55, 48.95, 3.15, 4.4, 0, .62, claro); e.caja(45.55, 48.95, 4.4, 6.05, 0, .6, 0x6a5145); e.pano(45.7, 48.8, 4.5, 5.95, 0xe7e4dc, .61, 'cortina')
  for (let i = 0; i <= 4; i++) { const s = 45.62 + i * 3.26 / 4; e.caja(s - .06, s + .06, 4.4, 6.05, .56, .66, marron) } for (const y of [4.4, 5.95]) e.caja(45.55, 48.95, y, y + .1, .56, .66, marron)
  e.cara([[45.3, 6.05, .82], [49.1, 6.05, .82], [49.1, 6.4, .02], [45.3, 6.4, .02]], 0x8a6a55); e.cara([[49.1, 6.02, .02], [45.3, 6.02, .02], [45.3, 6.02, .8], [49.1, 6.02, .8]], 0x55402f)
  e.marco(46.45, 48.55, 6.7, 7.8, .1, 0xb5463c, .06, true); e.ventana(46.45, 48.55, 6.7, 7.8, 0x3a3a3c, { hojas: 4, tile: 'visillo' })
  // Tienda abierta con la congeladora de helados y los discos de recargas.
  e.pano(46.2, 48.3, .1, 2.85, 0x1f1b19, .02); e.pano(46.3, 48.2, 1.1, 2.6, 0xe6dfd2, .026, 'abarrotes'); e.tijera(46.05, 46.35, 2.85, 0x2d2c2c); e.tijera(48.15, 48.45, 2.85, 0x2d2c2c)
  e.caja(46.7, 48, .12, 1, .1, .55, 0x1f58a8); e.caja(46.65, 48.05, .98, 1.08, .08, .58, 0xdfe6ec); e.caja(47.55, 48.01, .2, .92, .1, .56, 0xe6b32e); e.fino(() => e.texto('Delizia', 46.72, 47.5, .62, .22, blanco, .56))
  for (const [s, c] of [[46.5, 0xb7c943], [47, 0x24449a], [47.55, 0x3a9ac9], [47.98, 0xd2427f]]) e.base(() => e.g.ring(e.X(s), 2.82, .16, 0, 0, .2, c, 16)); e.fino(() => e.texto('tigo', 46.82, 47.18, 2.82, .13, blanco, .18))
  e.pano(48.05, 48.28, 1, 2.6, 0x4fa3c4, .2); e.fino(() => { for (let y = 1.15; y < 2.5; y += .19) e.pano(48.1, 48.23, y, y + .09, 0xf0eee6, .206) }); e.caja(45.5, 45.95, .05, 1.1, .1, .16, 0xc2362f); e.pano(45.54, 45.91, .12, 1.04, 0x2b2c2e, .17); e.garabato(45.58, 45.86, .7, 0xd9d6cc, .18)
  e.caja(46, 48.5, .02, .1, 0, .5, 0xaaa598); e.pano(48.6, 48.9, .35, 1, 0xe5cfd2, .02); e.izquierda(45.3, 6, 0, (m) => m.pano(0, 6, 8.4, 9.5, claro)); e.derecha(49.1, 7, 0, (m) => m.trama(0, 7, 6.1, 9.5, 0xcfcac0, 'cemento', 2.6, 2.6))
})

// Agencia aduanera de sillares grises y, a su lado, el portón dorado.
const aduanaPetM = medido(53.4, 61, (e) => {
  const crema = 0xe3d9c6, dorado = 0xb0964e, sillar = 0x8f96a3
  e.trama(53.4, 55.7, .8, 4.1, 0xdcc8b4, 'estuco', 2.2, 2.2, .006); e.caja(55.75, 61, 4, 4.85, -6, 0, crema); e.pano(55.7, 61, .04, 4.85, crema, .006); e.caja(55.7, 61, 4.8, 4.95, -.3, .14, 0xa85a48)
  // Casita de la agencia: ménsulas de yeso, sillares y cartel verde.
  e.caja(53.4, 55.9, 4, 4.18, -.3, .22, 0xe7e2d5); for (const s of [53.6, 55.55]) { e.caja(s - .12, s + .12, 3.35, 4, 0, .2, 0xe9e4d8); e.caja(s - .16, s + .16, 3.3, 3.42, 0, .26, 0xefebe0) }
  for (let j = 0; j < 7; j++) for (const [s, k] of [[53.4, 1], [55.62, -1]]) { const w = j % 2 ? .42 : .26, a = k > 0 ? s : s - w + .3; e.caja(a, a + w, 1.05 + j * .24, 1.26 + j * .24, 0, .06, j % 3 ? sillar : tinte(sillar, 1.12)) }
  e.zocalo(.95, 0x9b968c, 'mamposteria', 53.4, 55.9); e.vano('porton', 53.95, 54.95, .15, 2.75, 0xb98c3e, { hojas: 2, cuart: 4 })
  e.rotulo(53.7, 55.3, 3.02, 4.05, 0x2f4a35, [['AGENCIA DESPACHANTE', .12, 0xd9d26a, .3], ['DE ADUANA', .12, 0xd9d26a, .13], ['SAGITARIO', .2, 0xe8df5c, -.14]], .12); e.medidor(55.95, .95)
  // Portón de barrotes con montante acristalado y tirantes en diagonal.
  e.marco(57, 60.55, .08, 3.85, .1, 0x9d8344, .05); e.pano(57, 60.55, .08, 3.85, 0x4d4836, .02); e.pano(57, 60.55, 2.95, 3.85, 0x8a9288, .03, 'cristal'); e.pano(57, 60.55, .1, 1.05, dorado, .035)
  for (const y of [1.05, 2.9, 3.35, 3.8]) e.caja(57, 60.55, y, y + .07, .02, .08, dorado); e.caja(58.7, 58.8, .08, 3.85, .02, .1, dorado)
  e.fino(() => { for (let s = 57.1; s < 60.5; s += .17) { e.pano(s, s + .07, 1.1, 2.9, dorado, .07); e.pano(s, s + .02, .12, 1.03, tinte(dorado, .75), .045) } for (let s = 57.6; s < 60.4; s += .6) e.pano(s, s + .035, 2.95, 3.85, tinte(dorado, .9), .07); for (const k of [0, .16]) e.linea(57.05, 1.75 + k, 57.85, 2.5 + k, .07, tinte(dorado, 1.1), .085) })
  e.fino(() => e.linea(57.2, 4.55, 60.2, 4.5, .02, 0x2e2d2b, .05))
})

// Reja negra bajo visera de teja plástica y, retirada, la torre de vidrio curvo.
const torreCurvaPetM = medido(61, 66, (e) => {
  const crema = 0xd9b678, claro = 0xdad8d0, r = 1.45, m = 62.65
  e.caja(61, 65.9, -.3, 4.2, -9, -1.3, 0xb9b2a4); e.caja(61.05, 64.25, 4.2, 8.05, -8.5, -1.3, crema); e.caja(63.2, 66, 4.2, 7.6, -9, -2.6, 0xb7705a); e.en(-2.58, (q) => q.trama(64.3, 66, 4.2, 7.6, tono(0xbf7a63, 'ladrillo'), 'ladrillo', 2, 1.8, 0))
  e.pano(61, 66, 7.6, 7.7, 0xa39b8f, -2.5)
  for (const [y0, y1, z] of [[4.35, 5.6, 6.1], [6.35, 7.35, 7.9]]) {
    e.curva(m, -1.3, r, 18, 162, 8, y0, y1, (i) => tinte(0x5f7f9c, .85 + .1 * (i % 3)), .82); e.nervios(m, -1.3, r + .01, 18, 162, 8, y0, y1, 0x3a4048, .05, .82)
    e.curva(m, -1.3, r + .12, 10, 170, 10, y1, z, crema, .85); e.tapa(m, -1.3, r + .12, 10, 170, 10, y1, tinte(crema, .75), .85); e.tapa(m, -1.3, r + .12, 10, 170, 10, z, tinte(crema, 1.05), .85)
    e.curva(m, -1.3, r + .135, 25, 155, 9, (y1 + z) / 2 - .1, (y1 + z) / 2 + .1, 0xa89a86, .85); e.curva(m, -1.3, r + .1, 10, 170, 10, y0 - .16, y0, crema, .85)
  }
  e.caja(61.05, 64.25, 8.05, 8.2, -8.5, -1.25, tinte(crema, .9)); for (const s of [61.15, 64.05]) e.caja(s - .1, s + .2, 4.2, 8.05, -1.32, -1.12, 0xcfa763); e.izquierda(61.05, 8.5, -1.3, (q) => q.pano(0, 7.2, 4.9, 8.05, 0xc9bda6))
  // Pilares grises, visera y reja.
  for (const [a, b] of [[61, 61.45], [64.05, 65.95]]) e.caja(a, b, 0, 3.4, -1.3, 0, claro); e.caja(61, 65.95, 3.1, 3.4, -1.3, 0, claro)
  e.cara([[60.95, 3.42, .5], [65.4, 3.42, .5], [65.4, 4, -.6], [60.95, 4, -.6]], blanco); e.cara([[65.4, 3.38, -.6], [60.95, 3.38, -.6], [60.95, 3.38, .5], [65.4, 3.38, .5]], 0xc9c7bf)
  for (let s = 61; s < 65.3; s += .3) e.caja(s, s + .2, 3.34, 3.5, .46, .54, blanco); e.fino(() => { for (let s = 61.1; s < 65.3; s += .3) e.cara([[s, 3.45, .5], [s + .1, 3.45, .5], [s + .1, 4.03, -.6], [s, 4.03, -.6]], 0xbfc0bc) })
  e.pano(61.45, 64.05, .06, 2.75, 0x1e1f22, -.1); e.marco(61.5, 64, .06, 2.72, .06, 0x2a2b2e, -.04, true)
  e.fino(() => { for (const [a, b, y0, y1] of [[61.6, 62.7, 2, 2.6], [61.6, 62.2, 1.4, 1.9], [62.3, 62.7, 1.2, 1.9], [61.6, 62.7, .3, 1.1], [62.85, 63.9, 2.1, 2.6], [62.85, 63.3, 1.3, 2], [63.4, 63.9, 1.1, 2], [62.85, 63.9, .3, 1]]) e.marco(a, b, y0, y1, .03, 0xd5d6d3, -.04, true); for (let s = 61.7; s < 64; s += .26) e.pano(s, s + .025, .1, 2.7, 0x0f1012, -.05) })
  e.medidor(64.4, 1.4); e.medidor(61.2, .9)
})

// Esquina roja de Junín: teja y cornisa como las de su otra cara.
const rojoComibol = 0xa8352e, escocia = 0xdccbaa
const comibolPetM = medido(83.2, 88.3, (e) => {
  const a = 83.2, b = 88.3
  e.trama(a, b, .04, 3.4, rojoComibol, 'estuco', 2.4, 2.4, .006); e.caja(a, b, 3.35, 3.5, 0, .06, tinte(escocia, .94)); e.cara([[a, 3.5, .02], [b, 3.5, .02], [b, 3.85, .16], [a, 3.85, .16]], escocia); e.cara([[a, 3.85, .16], [b, 3.85, .16], [b, 4.08, .42], [a, 4.08, .42]], tinte(escocia, .97))
  e.tejado({ tipo: 'teja', sube: .7, vuelo: .5, color: 0xa08672, fondo: 5.5, agua: 'der' }, 4.12)
  ventanaMarco(e, 84.45, 85.6, 1, 2.4, 0x3f2a26, 0xd9cfc0, { hojas: 2, tile: 'cortina', reja: 0x2d2826 }); e.caja(84.3, 85.75, .82, .95, 0, .12, 0xb9aea2)
  e.caja(86.4, 87.1, 2.75, 3, 0, .03, 0x27498f); e.fino(() => { e.texto('CALLE', 86.45, 87.05, 2.93, .06, blanco, .04); e.texto('PETOT', 86.45, 87.05, 2.83, .09, blanco, .04) })
  calvas(e, a, b, .1, 1, 14, 0x8d8076, .02); calvas(e, a, b, 1.2, 3.2, 8, 0xb9584c, .02)
})

// -------------------------------------------------------------- acera oeste
// Hastial de adobe encalado que da a la calle por el costado.
const hastialPetM = medido(10.4, 18.4, (e) => {
  const c = 0xdccfb6, teja = 0x96755f
  e.cara([[10.4, 5.55, .1], [11.15, 5.95, .1], [11.15, 5.95, -8], [10.4, 5.55, -8]], teja); inclinado(e, 10.4, 11.15, 5.5, 5.9, 8, c, teja); inclinado(e, 11.15, 18.4, 5.9, 3.35, 8, c, teja)
  calvas(e, 10.6, 13, 3, 5.2, 8, 0xc6b899); calvas(e, 13, 18.2, .6, 3.2, 20, 0xb9a688, .02); calvas(e, 11, 16, .5, 1.6, 9, 0xa8cfc2, .021); calvas(e, 14.4, 15.4, .7, 1.4, 5, 0x9a8260, .024)
  e.pano(12.05, 13.45, .3, 2.75, 0xc9896c, .016); e.puerta(12.35, 13.2, 2.6, 0x5a3022, { y0: .35, montante: .3, hojas: 1 }); e.caja(12.15, 13.4, 0, .32, 0, .3, 0x9b9184)
  e.marco(15.8, 16.95, 1.05, 2.5, .13, 0xc98a6c, .05, true); e.ventana(15.8, 16.95, 1.05, 2.5, 0xa9b3a0, { hojas: 2, cuadros: 4, tile: 'visillo', reja: 0x6a6a5e }); e.caja(15.7, 17.05, .85, 1, 0, .16, 0xa39884)
  for (const [a, b, h] of [[13.5, 14.3, .5], [14.3, 15.2, .62], [15.2, 16.4, .55], [16.4, 17.5, .6], [17.5, 18.3, 1.15]]) e.caja(a + .03, b - .03, 0, h, 0, .07, tinte(0xa39885, .92 + .12 * (Math.round(a * 10) % 3) / 2))
  e.caja(17.3, 17.75, .1, 1, .05, .24, 0x8f8674); e.garabato(17, 17.8, 1.7, 0x8e9b96); e.garabato(14, 14.4, 1.6, 0x4a6a78)
  e.fino(() => { e.linea(15, 3.9, 15.15, 2.7, .02, 0x8f826c, .02); for (let s = 11.4; s < 18.2; s += .32) { const y = 5.9 - (s - 11.15) * .3517; e.caja(s, s + .2, y - .02, y + .1, .1, .2, 0xa07f69) } })
})

// Pasaje en gradas entre la casa de adobe y la granate.
const pasajePetM = medido(18.4, 21, (e) => {
  const piso = 0x9d958a
  for (let i = 0; i < 7; i++) e.caja(18.4, 21, i ? -.3 : -.35, .16 * (i + 1), -9, -.1 - i * 1.05, tinte(piso, i % 2 ? .94 : 1.02))
  e.caja(18.3, 21, 0, 4.6, -9.3, -9, 0xa0584c); e.en(-8.98, (m) => { m.ventana(19, 19.9, 2.7, 3.7, 0x4a3a34, { hojas: 2 }); m.puerta(20, 20.8, 3.1, 0x4a2c28, { y0: 1.15 }) }); e.derecha(18.4, 9, 0, (m) => m.pano(0, 9, 0, 3.4, 0xd2c5ac)); e.izquierda(21, 9, 0, (m) => { m.trama(0, 9, .5, 5.5, 0x7d3a43, 'estuco', 2.5, 2.5); m.trama(5, 9, .3, 1, 0xb59a72, 'piedra', .6, .6, .02); m.marco(4.6, 5.3, 3.4, 4.5, .1, blanco, .03, true); m.pano(4.6, 5.3, 3.4, 4.5, 0x4d4f52, .02, 'cristal') })
  e.fino(() => { for (let s = 19.2; s < 20.95; s += .13) e.pano(s, s + .03, .35, 2.75, 0x4a2a28, -1.2); for (const y of [.5, 1.6, 2.7]) e.pano(19.2, 20.95, y, y + .05, 0x4a2a28, -1.19) }); e.base(() => e.caja(19.05, 19.2, 0, 2.85, -1.3, -1.14, 0x5a302c))
})

// Casa encalada cuya coronación baja hacia la vecina.
const encaladaPetM = medido(26.6, 34.8, (e) => {
  const c = 0xe2ded2, teja = 0x8c5548
  inclinado(e, 26.6, 31.4, 4.65, 3.35, 7, c, teja); inclinado(e, 31.4, 34.8, 3.35, 3.25, 7, c, teja)
  for (const [a, b, y0, y1] of [[27.85, 28.75, .45, 2.5], [33.25, 34.05, .3, 2.45]]) { e.pano(a - .06, b + .14, y0, y1 + .06, sombra, .014); e.puerta(a, b, y1, 0x4f2b24, { y0, hojas: 2, paneles: 0x5e362b }); e.caja(a - .1, b + .1, 0, y0, 0, .22, 0xb1a99a) }
  e.numero(33.65, 2.3, '1370'); e.medidor(27.45, 1.7); e.tubo(27.3, 1.9, 4.4, 0xb7b0a0, .06); e.fino(() => { e.linea(27, 4.5, 27.6, 2.9, .035, 0x8a8375, .06); e.linea(29.1, 3.2, 29.3, 3.35, .1, 0xb9b2a2, .1) })
  calvas(e, 26.8, 34.6, .1, .9, 16, 0xb7ab96, .02); calvas(e, 26.8, 34.6, 1, 3, 12, 0xd0cabb); e.garabato(30.6, 31.3, 1.8, 0xb9b8b4); e.medidor(34.55, .75)
  e.fino(() => { for (let s = 27; s < 34.7; s += .3) { const y = s < 31.4 ? 4.65 - (s - 26.6) * .271 : 3.35 - (s - 31.4) * .03; e.caja(s, s + .18, y - .02, y + .1, .1, .22, 0x9c6455) } })
})

// Casa art déco: cuerpo de esquina redondeada, fajas granates y zócalo de
// sillares. La cochera repite el mismo lenguaje.
const cremaD = 0xe0d2ad, granate = 0x94534c
const decoPetM = medido(34.8, 39.3, (e) => {
  const x = 37.75, r = 1.5, piso = (y0, y1, d, c) => { e.caja(34.8, x, y0, y1, -.3, d, c); e.curva(x, -r, r + d, 0, 90, 7, y0, y1, c); e.tapa(x, -r, r + d, 0, 90, 7, y1, tinte(c, 1.05)); e.tapa(x, -r, r + d, 0, 90, 7, y0, tinte(c, .7)); e.caja(39.25, 39.25 + d, y0, y1, -6, -r, c) }
  e.caja(34.8, x, -.3, 5.65, -7, 0, cremaD); e.caja(x, 39.25, -.3, 5.65, -7, -r, cremaD); e.curva(x, -r, r, 0, 90, 7, -.3, 5.65, cremaD)
  piso(3.1, 3.24, .36, granate); piso(4.25, 4.37, .07, granate); piso(5.6, 5.74, .1, granate); e.caja(34.8, 35.65, 5.6, 6, -1, .02, cremaD); e.caja(34.75, 35.75, 5.98, 6.12, -1.1, .12, granate); e.caja(35.65, 37.1, 5.72, 5.84, -.4, .08, tinte(granate, 1.08))
  const zoc = 0xab9a7d; e.caja(34.8, x, 0, 1.4, 0, .05, zoc); e.curva(x, -r, r + .05, 0, 90, 7, 0, 1.4, zoc); juntas(e, 34.8, x, .02, 1.4, .72, .46, 0xe0d6bd, .06, .024)
  e.marco(35.5, 36.55, 1.45, 2.9, .12, 0xeadfbf, .06); for (const [a, b] of [[35.5, 36.55], [37.15, 37.75]]) { e.ventana(a, b, 1.45, 2.9, 0x4a2a22, { hojas: 2, tile: 'cristal' }); e.fino(() => { for (let y = 1.55; y < 2.9; y += .15) e.pano(a, b, y, y + .02, 0x3a2520, .14); for (const s of [a + .02, (a + b) / 2, b - .02]) e.pano(s - .012, s + .012, 1.45, 2.9, 0x3a2520, .145) }) }
  e.pliegue(38.25, -.08, 38.85, -.47, (m) => { m.pano(38.27, 38.83, 1.45, 2.9, 0x3b3532, .04, 'cristal'); m.marco(38.27, 38.83, 1.45, 2.9, .05, 0x4a2a22, .05, true) })
  e.fino(() => { e.garabato(37, 37.5, 1.2, 0x5a4a3a, .07); for (const s of [35, 35.12]) e.linea(s, 3.3, s + .03, 5.6, .025, 0x4a4038, .06) })
})
const jardinPetM = medido(39.3, 44.5, (e) => {
  const verde = 0x4d6a3a
  e.caja(39.3, 44.5, -.3, .06, -6, 0, 0xa39a86); e.caja(39.3, 44.5, -.3, 4.25, -10, -5, cremaD); for (const y of [2.95, 4.2]) e.caja(39.3, 44.5, y, y + .13, -5.1, -4.86, granate); e.en(-4.98, (m) => { m.puerta(39.6, 40.5, 2.4, 0x3f2a24); m.ventana(41.6, 43.4, 1.3, 2.5, 0x4a2a22, { hojas: 3, tile: 'cristal' }) })
  // Muro de piedra tomada con mortero claro y seto encima.
  e.caja(40.25, 44.5, 0, 1.25, -.35, 0, 0xa8926f); e.trama(40.25, 44.5, .04, 1.25, tono(0xa9926d, 'piedra'), 'piedra', .9, .9, .008); e.caja(40.2, 44.5, 1.22, 1.34, -.4, .05, 0xb9a684)
  e.caja(40.5, 44.45, 1.34, 3, -.55, -.02, verde); e.caja(40.8, 43.6, 2.95, 3.25, -.5, -.08, tinte(verde, 1.1))
  e.fino(() => { const r = e.g.r; for (let i = 0; i < 110; i++) { const s = 40.55 + 3.8 * r(), y = 1.4 + 1.75 * r(), w = .1 + .12 * r(); e.cara([[s - w, y, .02 + .1 * r()], [s, y - w, .06], [s + w, y, .02 + .1 * r()], [s, y + w, .05]], tinte(verde, .7 + .7 * r())) } })
  // Cancela de hierro con su zócalo de chapa.
  e.caja(40.02, 40.24, 0, 2.6, -.2, .02, 0xa9906b); e.pano(39.35, 40, .08, 1.2, 0x6a3a34, .01); e.fino(() => { for (let s = 39.38; s < 40; s += .1) e.pano(s, s + .02, 1.2, 2.3, 0x4a2f2c, .012); for (const y of [1.2, 1.75, 2.28]) e.pano(39.35, 40, y, y + .04, 0x4a2f2c, .014) }); e.medidor(40.4, .7)
})
const cocheraDecoPetM = medido(44.5, 48.5, (e) => {
  e.pano(44.5, 48.5, .04, 5.7, cremaD, .006); e.caja(44.5, 48.05, 2.95, 3.1, 0, .22, granate); e.caja(44.9, 48.5, 4.15, 4.27, 0, .07, granate); e.caja(44.9, 48.5, 5.64, 5.78, -.4, .12, granate)
  e.pano(44.5, 45.05, .04, 1.25, 0xab9a7d, .02); e.pano(48.1, 48.5, .04, .9, 0xb2ab98, .02); calvas(e, 45.4, 47.8, 3.2, 3.9, 9, 0xd9d6ca)
  const p = 0x4c302a; e.pano(45.2, 48.05, .05, 2.55, p, .02); e.pano(45.25, 48, 2.28, 2.52, 0x5d6362, .03, 'cristal'); e.fino(() => { for (let s = 45.3; s < 48; s += .14) e.pano(s, s + .025, 1.2, 2.25, tinte(p, .65), .05); for (const y of [1.18, 2.24]) e.pano(45.2, 48.05, y, y + .05, tinte(p, .8), .05); for (const s of [45.9, 47.35]) { e.g.ring(e.X(s), 1, .05, 0, 0, .1, 0xe6e3dc, 14); e.texto('E', s - .1, s + .1, 1, .12, 0x2b2b2d, .06) } })
  e.caja(46.58, 46.68, .05, 2.3, 0, .06, tinte(p, .7)); e.marco(45.2, 48.05, .05, 2.55, .09, 0xcfc09c, .05); e.fino(() => e.linea(44.6, 4.9, 48.4, 5.2, .02, 0x2f2b28, .06))
})

// Portón de chapa dorada bajo teja blanca y tapia naranja de cantos fingidos.
const tapiaNaranjaPetM = medido(48.5, 55.6, (e) => {
  const naranja = 0xc9764a, oro = 0xc0ad6a, claro = 0xefece2
  e.caja(48.5, 52.35, 3, 3.4, -.3, 0, claro); e.caja(48.5, 48.75, 0, 3, -.3, 0, claro); e.caja(51.85, 52.35, 0, 3, -.3, 0, claro); e.caja(52.35, 55.6, 0, 3.05, -.3, 0, naranja); chapas(e, 48.75, 51.85, 3, oro, .02); e.pano(50.85, 51.35, .3, 2, 0x57504a, .05); e.pano(50.9, 51.3, .35, 1.95, 0x9fa0a0, .06); e.fino(() => { for (const s of [50, 50.55]) e.pano(s, s + .42, 1.4, 1.55, 0xb9863c, .06) })
  // Cantos y despiece blanco con junta naranja.
  for (const [a, b] of [[48.5, 48.75], [51.85, 52.35], [55.15, 55.6]]) for (let y = .55; y < 2.95; y += .42) { e.pano(a + .02, b - .02, y, y + .38, claro, .012); e.fino(() => e.pano(a, b, y + .38, y + .42, 0xc77f45, .016)) }
  e.pano(52.35, 55.15, .04, .5, 0xd9c9ae, .012); e.fino(() => { for (let s = 52.6; s < 55.2; s += .75) e.pano(s, s + .06, .04, .5, claro, .018); for (let s = 48.8; s < 52.3; s += .55) e.pano(s, s + .05, 3.05, 3.38, 0xc77f45, .014) })
  e.cara([[48.4, 3.45, .5], [52.5, 3.45, .5], [52.5, 4, -.7], [48.4, 4, -.7]], 0xe9e4de); e.cara([[52.5, 3.41, -.7], [48.4, 3.41, -.7], [48.4, 3.41, .5], [52.5, 3.41, .5]], 0xb9b2a8); for (let s = 48.45; s < 52.4; s += .31) { e.caja(s, s + .2, 3.38, 3.54, .46, .54, 0xf1eee9); e.fino(() => e.cara([[s + .2, 3.48, .5], [s + .3, 3.48, .5], [s + .3, 4.03, -.7], [s + .2, 4.03, -.7]], 0xc09a90)) }
  e.cara([[52.3, 3.05, .2], [55.6, 3.05, .2], [55.6, 3.3, -.25], [52.3, 3.3, -.25]], 0xe6e0d9); for (let s = 52.4; s < 55.5; s += .31) e.caja(s, s + .2, 2.98, 3.12, .16, .24, 0xf1eee9)
  // Patio y fondo del solar.
  e.caja(48.5, 55.6, -.3, .05, -9, -.3, 0x9f978a); e.caja(48.5, 55.6, 0, 3.6, -10, -9, 0xb98a6a); e.derecha(48.5, 9, 0, (m) => m.pano(0, 9, 0, 5.6, 0xc7b793)); e.izquierda(55.6, 9, 0, (m) => m.trama(0, 9, 0, 5.7, tono(0xb98a70, 'ladrillo'), 'ladrillo', 2, 1.8))
  e.medidor(52.75, 2.35); e.tubo(52.75, 2.5, 3.9, 0x9aa0a2, .08); e.garabato(54, 54.8, 1.5, 0xdcc9b8)
})

// Casa azul de telefonía: tres rótulos repetidos entre las dos plantas.
const azulTigoPetM = medido(58.1, 68.6, (e) => {
  const azul = 0x2f4b9b, pardo = 0x55322a
  e.trama(58.1, 68.6, .04, 6.5, azul, 'estuco', 2.8, 2.8, .006); e.caja(58.1, 68.6, 6.42, 6.58, -.3, .1, 0x7d8aa8); e.pano(58.1, 68.6, .04, 1.05, 0x2a438c, .012); e.caja(58.1, 68.6, 1.02, 1.1, 0, .04, 0x27407f)
  for (const [a, b, n] of [[58.85, 60.2, 3], [61.85, 63.75, 4], [66.15, 67.5, 3]]) { e.ventana(a, b, 3.9, 5.1, pardo, { hojas: n, tile: n === 4 ? 'cortina' : 'cristal' }); e.caja(a - .1, b + .1, 3.76, 3.88, 0, .14, 0x3a57a6) }
  for (const s of [58.98, 62.1, 64.95]) letraTigo(e, s, 3.05, .8)
  e.ventana(58.6, 60.5, 1.2, 2.35, pardo, { hojas: 4, cuadros: 2, tile: 'visillo' }); e.caja(58.5, 60.6, 1.08, 1.18, 0, .12, 0x3a57a6)
  e.persiana(60.95, 62.8, 2.35, 0x6d3b3c, .12); e.fino(() => { const r = e.g.r; for (const [s, y, w, h, c] of [[61.9, 1.75, .3, .22, 0xd7a838], [62.1, 1.35, .42, .3, 0xd9ac3c], [61.95, 1.4, .24, .14, 0xc2493c], [61.35, 1.85, .16, .2, 0xc9a040], [62.05, .55, .16, .2, 0x7fa9c2], [62.5, .55, .15, .2, 0xc98f8a]]) e.cara([[s - w, y - h * .2, .062], [s - w * .2, y - h, .062], [s + w, y - h * .1, .062], [s + w * .1, y + h, .062]], c); for (let i = 0; i < 22; i++) { const s = 61 + 1.7 * r(), y = 1.75 + .5 * r(); e.pano(s, s + .05, y, y + .05, 0xd9b9b4, .06) } })
  e.puerta(63.45, 64.35, 2.35, pardo, { y0: .15, montante: .3 }); e.ventana(65, 65.45, 1.4, 2.35, 0x7a4636, { hojas: 1, tile: 'cristal' }); e.vano('tablas', 66.1, 67.35, .1, 2.15, 0x5a332c); e.ventana(67.8, 68.15, 1.25, 2, 0x7a4636, { hojas: 1, tile: 'cristal' })
  calvas(e, 58.3, 68.4, .1, .95, 24, 0x8a93ad, .02); calvas(e, 58.3, 68.4, 5.3, 6.3, 12, 0x3f5ba8); e.medidor(68.35, 1.7); e.tubo(68.45, 2, 6, 0xb9bcc0, .07); e.caja(58.1, 58.2, 1.2, 6, 0, .03, 0xd9a93f)
})
// Edificio blanco de cornisa azul: ojo de buey, pavés y esquina volada.
const blancoB = 0xe9e8e3, zocB = 0xa5998a
const cuerpoBlanco = (e, a, b, d = 0) => { e.trama(a, b, 3.4, 7.3, blancoB, 'estuco', 2.6, 2.6, d + .006); e.caja(a, b, 3.3, 3.44, 0, d + .1, 0xe1dfd8); e.caja(a, b, 7.24, 7.42, -.3, d + .16, 0x33509c) }
const blancaCornisaPetM = medido(68.6, 82.5, (e) => {
  cuerpoBlanco(e, 68.6, 82.5); e.trama(68.6, 82.5, .9, 3.3, blancoB, 'estuco', 2.6, 2.6, .006); e.pano(68.6, 82.5, .04, .92, zocB, .014); juntas(e, 68.6, 82.5, .04, .92, 1.1, .3, 0x857a6d, .02)
  e.base(() => { e.g.ring(e.X(70.55), 5.1, .05, .34, .34, .12, 0xf0efea, 20); e.g.ring(e.X(70.55), 5.1, .03, 0, 0, .35, 0x3a4640, 20) }); e.fino(() => { e.pano(70.2, 70.9, 5.08, 5.12, 0x2c2b28, .055); e.pano(70.53, 70.57, 4.76, 5.44, 0x2c2b28, .055) })
  for (const [a, b] of [[71.5, 73.05], [76.15, 77.65], [80, 81.55]]) { e.ventana(a, b, 4.6, 5.65, 0x37302a, { hojas: 3, tile: 'cortina' }); e.caja(a - .1, b + .1, 4.45, 4.57, 0, .16, 0xf2f1ec) }
  for (const [a, b] of [[71.5, 73.05], [76.15, 77.65]]) { paves(e, a, b, 1.45, 2.45, 0x8f8f7f, 0xd6d3c4); e.caja(a - .08, b + .08, 1.3, 1.42, 0, .14, 0xeceae4) }
  for (const [a, b] of [[70, 70.95], [79.75, 80.65]]) { e.puerta(a, b, 2.4, 0x3f332c, { y0: .15, tile: 'metal', hojas: 1 }); e.caja(a - .1, b + .1, 0, .15, 0, .25, 0x9c9488) }
  calvas(e, 69, 76, 5.9, 7.1, 26, 0xcdbfa8); calvas(e, 69, 82, 1, 3.2, 16, 0xd3cbbb); e.garabato(74.2, 75.6, 1.7, 0x2b2c30); e.garabato(73.4, 74, 1.55, 0x2b2c30); e.tubo(78.6, 3.5, 6.9, 0x8d8a84, .06); e.pano(81.3, 81.5, 2.4, 2.55, 0x8f8f8a, .02)
  e.caja(69.4, 69.55, 7.4, 8.1, -1.3, -1.15, 0xe4e3de)
})
// La planta alta vuela y el bajo queda cortado en diagonal.
const ochavaBlancaPetM = medido(0, 3.68, (e) => {
  const v = .42; e.pano(0, 3.68, .9, 3.3, blancoB); e.pano(0, 3.68, .04, .92, zocB, .014); juntas(e, 0, 3.68, .04, .92, 1.1, .3, 0x857a6d, .02)
  e.caja(-.17, 3.85, 3.36, 7.3, -.2, v, blancoB); e.cara([[3.85, 3.36, 0], [-.17, 3.36, 0], [-.17, 3.36, v], [3.85, 3.36, v]], 0xb9b7ae); e.caja(-.2, 3.88, 7.24, 7.42, -.3, v + .14, 0x33509c)
  e.ventana(.55, 3.15, 4.35, 5.4, 0x37302a, { hojas: 4, tile: 'cortina', d: v + .02 }); e.caja(.45, 3.25, 4.2, 4.32, v, v + .15, 0xf2f1ec); paves(e, .75, 2.9, 1.5, 2.5, 0x8f8f7f, 0xd6d3c4)
})

// Cotas de la casa blanca en su cara de Ayacucho (esquinaVidrioLinM), puestas
// en el vértice; la casa azul conserva su proporción con ella.
const nivelesBlanca = [[0, 0], [2.4, 2.15], [3.36, 2.5], [4.6, 3.3], [5.65, 4.25], [7.3, 5.75]]
const nivelesAzul = [[0, 0], [2.35, 2.1], [6.5, 5.7]]

export const fachadasPetotJunin = {
  adobeBandasPetM, adobeFajaPetM, miradorMaderaPetM, marcosCoralPetM, tiendaMiradorPetM, aduanaPetM, torreCurvaPetM, comibolPetM,
  hastialPetM, pasajePetM, encaladaPetM, decoPetM, jardinPetM, cocheraDecoPetM, tapiaNaranjaPetM,
  azulTigoPetM: estirado(azulTigoPetM, nivelesAzul), blancaCornisaPetM: estirado(blancaCornisaPetM, nivelesBlanca), ochavaBlancaPetM: estirado(ochavaBlancaPetM, nivelesBlanca),
}
