import { hierro, medido, tinte } from './piezasAyacuchoMercado'
import { babyCamacho, rejasCamacho } from './esquinasCocW'
import { plancha, rejaHorizontal, tapia, tejadillo, ventanaMarco } from './piezasCamachoMercado'

// Camacho entre Caro y Cochabamba. Acera este: s son metros desde la esquina
// de Caro. Acera oeste: s son metros desde el extremo sur de cada lote.

// --- Acera este ------------------------------------------------------------
// Casa ocre de la esquina de Caro: persiana de recuadro blanco y portón de
// madera bajo un tejadillo rojo. Los primeros 3,2 m de la acera los ocupa la
// ochava, con su reja y su alero (ochavaOcreBor).
const esquinaOcreCamM = medido(3.2, 21, (e) => {
  const ocre = 0xd6ab6c
  e.caja(3.2, 21, 4.39, 4.69, -.18, .14, ocre); e.pano(3.2, 21, 4.24, 4.39, tinte(ocre, .86))
  e.pano(8.3, 21, .1, .82, tinte(ocre, .93)); e.pano(3.2, 8.3, .82, .88, 0xc09a68, .014); e.pano(8.3, 21, .82, .88, 0xe9dfc8, .014)
  e.marco(9.45, 11.15, .1, 2.35, .34, 0xeeeae0, .07); e.persiana(9.45, 11.15, 2.35, 0x8b979d)
  e.marco(15, 16.9, .1, 2.35, .28, 0xeeeae0, .07); e.puerta(15, 16.9, 2.35, 0x5d3a28, { marco: 0x3e281c })
  tejadillo(e, 13.95, 18.1, 3, 3.72, .95, 0x9c4338, 0xe9e2d2)
  e.medidor(14, 1.55); e.tubo(13.4, 2.6, 4.3, 0x6b655c)
  e.garabato(4.6, 6.9, 1.35, 0x2a2628); e.garabato(7.1, 8.5, 1.5, 0x241f22); e.garabato(12.1, 13.6, 1.2, 0x3a3230); e.garabato(5, 9, .65, 0x4a4140); e.garabato(18.6, 20.4, 1.1, 0x40342f)
})

// Adobe revocado de gris con cubierta mitad calamina, mitad teja clara.
const adobeGrisCamM = medido(21, 35.5, (e) => {
  e.tejado({ tipo: 'chapa', sube: 1.25, vuelo: .5, color: 0x9da7ad, hastial: 0x8d857b }, 4.25, 21, 28.6)
  e.tejado({ tipo: 'teja', sube: 1.25, vuelo: .5, color: 0xbfa38c, hastial: 0x8d857b }, 4.25, 28.6, 35.5)
  e.pano(21, 35.5, .1, .8, 0x7d776f)
  for (const [a, b, h] of [[24.4, 26, 2.45], [29.2, 30.5, 2.05], [33.2, 34.6, 2.4]]) { e.pano(a - .12, b + .12, .1, h + .1, 0x6b655e, .01); e.puerta(a, b, h, 0x3a302b, { marco: 0x2a2320 }) }
  e.caja(27.2, 28.5, .85, 1.3, 0, .09, 0x3b3835)
  e.garabato(21.6, 23.4, 1.35, 0x2b2829); e.garabato(31.2, 32.6, 1.2, 0x4b4642); e.tubo(28.6, .2, 4.1, 0x8c8a84)
})

// Edificio blanco de cristales bronce volados entre antepechos curvos.
const bronceCamM = medido(35.5, 41.5, (e) => {
  const blanco = 0xf3f2ec, bronce = 0xd9a062, d = .8
  e.caja(35.5, 41.5, 3.35, 12.95, 0, d - .1, blanco); e.caja(35.5, 41.5, 12.85, 13.1, -.3, d, blanco)
  for (const y of [4.05, 6.95, 9.85]) {
    e.pano(35.62, 40.9, y, y + 1.5, 0x6d4826, d - .09); for (const [a, b] of [[35.72, 36.7], [37.75, 38.7], [39.8, 40.75]]) e.pano(a, b, y + .08, y + 1.42, 0xf0b070, d - .08, 'cortina'); for (const [a, b] of [[36.75, 37.7], [38.75, 39.75]]) e.pano(a, b, y + .08, y + 1.42, 0xc58f58, d - .08, 'cristal')
    e.fino(() => { for (let k = 1; k < 5; k++) e.pano(35.7 + k * 1.02 - .03, 35.7 + k * 1.02 + .03, y, y + 1.5, 0x5a4a38, d - .06) })
    // Antepecho y dintel, rematados en curva hacia el sur.
    for (const [y0, y1] of [[y + 1.5, y + 1.86], [y - .62, y]]) { e.caja(35.5, 41, y0, y1, 0, d, blanco); e.curva(41, d - .5, .5, 0, 90, 4, y0, y1, blanco) }
    e.pano(35.5, 41, y + 1.94, y + 2.16, 0xb98a55, d - .09); e.fino(() => { for (let k = 0; k < 9; k++) e.pano(35.7 + k * .58, 36.05 + k * .58, y + 1.6, y + 1.76, 0x6d5a4a, d + .012) })
  }
  // Medianera ciega del norte, con las fajas que doblan la esquina.
  e.izquierda(35.5, 6, d - .1, (m) => {
    m.pano(0, 6.7, 4.4, 12.95, blanco, .02); for (const y of [6, 8.9, 11.8]) m.pano(0, 6.7, y, y + .2, 0xb98a55, .03)
    m.ventana(1.6, 2.5, 7.4, 8, 0x3a3d3c, { hojas: 2 }); for (const y of [4.05, 6.95, 9.85]) m.pano(5.75, 6.6, y, y + 1.5, bronce, .034, 'cortina')
  })
  for (const s of [36.6, 38]) { e.curva(s, -4.4, .5, 0, 360, 8, 13.05, 14.1, 0x1d1f20); e.tapa(s, -4.4, .5, 0, 360, 8, 14.1, 0x2a2c2d) }
  e.ventana(36.2, 37.7, 1.1, 2.5, 0x6a5038, { reja: 0xe9e6dc, hojas: 2 }); e.puerta(39.4, 40.7, 2.6, 0x8b8d8b, { marco: 0x5d5f5e }); tejadillo(e, 39, 41.1, 2.85, 3.2, .55, 0xa9604a)
})

// Casa estrecha de pilar blanco y faja roja volada sobre un bajo en sombra.
const fajaRojaCamM = medido(41.5, 48.5, (e) => {
  e.caja(41.5, 48.5, 3.15, 10.4, 0, .6, 0xc9c6be); e.caja(41.5, 42.5, 3.15, 10.9, 0, .85, 0xf0eee7); e.caja(42.5, 43.5, 3, 10.2, 0, .95, 0xc02f34)
  e.caja(41.5, 48.5, 10.35, 10.55, -.2, .7, 0xe6e3da)
  for (const y of [4.1, 6.75, 9]) { ventanaMarco(e, 44.2, 45.8, y, y + 1.15, 0x4a4442, 0xe4e0d6, { d: .63, hojas: 2 }); ventanaMarco(e, 46.4, 48, y, y + 1.15, 0x4a4442, 0xe4e0d6, { d: .63, hojas: 2, tile: 'cortina' }) }
  e.pano(41.6, 48.4, .1, 3.1, 0x37322f); e.persiana(42, 44.6, 2.7, 0x7a7d7c); e.puerta(45.1, 46.1, 2.6, 0x4a2f25); e.persiana(46.6, 48.2, 2.7, 0x7a7d7c)
  // Cuerpo alto de ladrillo, retirado de la calle.
  e.caja(42.2, 48.4, 10.5, 12.4, -6.5, -2.2, 0xa96a52); e.en(-2.19, (m) => { m.trama(42.2, 48.4, 10.5, 12.4, 0xc9826a, 'ladrillo', 2.3, 2.3); m.ventana(44.5, 45.7, 11, 12, 0x5a5550) })
})

// Edificio gris de cuatro plantas sobre el bajo, con balcones de antepecho
// curvo y pretil ondulado.
const balconesOndaCamM = medido(48.5, 62.5, (e) => {
  const gris = 0xbdb9b1, claro = 0xd6d3cb
  for (const y of [3.4, 6.2, 9, 11.8]) {
    for (const c of [51.6, 59.4]) {
      const r = 4, d = .95 - r
      e.curva(c, d, r, 50, 130, 6, y, y + .95, claro); e.tapa(c, d, r, 50, 130, 6, y + .01, 0x9c988f); e.curva(c, d, r + .04, 50, 130, 6, y + .85, y + .97, 0x9a968d)
      e.ventana(c - 1.9, c + 1.9, y + .3, y + 2.25, 0x5a5552, { hojas: 4, tile: c > 55 ? 'cortina' : 'visillo' })
    }
    e.ventana(54.7, 56.3, y + .9, y + 2.1, 0x5a5552, { hojas: 2 }); e.caja(48.5, 62.5, y - .14, y, 0, .12, 0xa9a59c)
  }
  for (let k = 0; k < 14; k++) { const h = (s) => 14.55 + .32 * Math.cos((s - 51.6) * Math.PI * 2 / 7.8), a = 48.5 + k, b = a + 1; e.cara([[a, 14.1, .16], [b, 14.1, .16], [b, h(b), .16], [a, h(a), .16]], claro); e.cara([[a, h(a), .16], [b, h(b), .16], [b, h(b), -.15], [a, h(a), -.15]], 0xa9a59c) }
  e.pano(48.5, 62.5, .1, 3.1, 0xa7a299); for (const [a, b] of [[49, 51.8], [52.4, 55], [57.6, 60.2]]) e.persiana(a, b, 2.75, 0x8a908f)
  e.puerta(55.7, 57, 2.65, 0x3f3a38, { montante: .4 }); e.ventana(60.7, 62, 1.1, 2.5, 0x5a5552, { reja: hierro }); e.medidor(55.35)
})

// Casa blanca de planta alta volada; rejas blancas sobre fondo naranja.
const voladaBlancaCamM = medido(62.5, 71.4, (e) => {
  e.caja(62.5, 71.4, 3, 6.5, 0, .75, 0xf1efe8); e.caja(62.5, 71.4, 6.4, 6.62, -.2, .9, 0xe2dfd5); e.caja(62.5, 71.4, 2.92, 3.08, 0, .8, 0xd0ccc2)
  for (const [a, b] of [[63.2, 65.3], [66, 68], [68.8, 70.8]]) { ventanaMarco(e, a, b, 4.15, 5.6, 0x5a4a40, 0xffffff, { d: .78, hojas: 3, reja: 0xe9e9e6 }) }
  e.pano(62.5, 71.4, 1, 2.92, 0xe0a565); e.pano(62.5, 71.4, 2.2, 2.92, 0xd68e46, .014); e.zocalo(1, 0xe3dfd4, 'baldosa', 62.5, 71.4, 0xb8b2a4)
  e.puerta(63.2, 64.3, 2.55, 0x3a3634, { reja: 0xd5d2c8 }); e.puerta(65.3, 66.3, 2.5, 0x4a3a32); for (const [a, b] of [[67, 68.7], [69.3, 71]]) e.ventana(a, b, 1.2, 2.45, 0x7a5a42, { reja: 0xf3f2ee, hojas: 3 })
})

// Tapia de cemento con portón de calamina celeste y puerta estrecha azul.
const tapiaCelesteCamM = medido(71.4, 82.9, (e) => {
  const gris = 0xb9b5ab
  e.cara([[71.4, .03, 0], [82.9, .03, 0], [82.9, .03, -9], [71.4, .03, -9]], 0x9c917f)
  tapia(e, 74.55, 82.9, 3.05, gris, { tapa: 0xe2dfd5 }); e.caja(71.4, 71.75, 0, 3.55, -.35, .04, 0xc6c2b8); e.caja(74.15, 74.55, 0, 3.55, -.35, .04, 0xc6c2b8); e.caja(71.4, 74.6, 3.05, 3.6, -.35, .02, gris); e.caja(71.35, 74.65, 3.55, 3.68, -.45, .1, 0xe2dfd5)
  e.vano('chapa', 71.8, 74.1, .08, 3, 0x9cc0cc, { hojas: 2 }); e.fino(() => { for (let s = 71.95; s < 74.1; s += .19) e.pano(s - .02, s + .02, .1, 2.95, 0x7ea5b3, .05) })
  e.pano(78.5, 79.5, .1, 2.35, 0x8f8b82); e.vano('chapa', 78.6, 79.4, .1, 2.25, 0x4f7fa6)
  e.pano(74.55, 82.9, .05, .6, tinte(gris, .86)); e.pano(74.55, 82.9, 1.05, 1.09, tinte(gris, .84))
  e.garabato(74.9, 77.7, 1.85, 0x55565c); e.garabato(75.4, 78.2, 1.35, 0x6a6a70); e.garabato(79.9, 82.5, 1.7, 0x77777c); e.caja(77.95, 78.3, 1.2, 1.7, 0, .1, 0xd9d6cd)
})

// Casa de la esquina de Cochabamba: planta alta gris volada con ventanales
// de barrotillos y bajo de bloques, antiguo estudio de fotografía.
const estudioFotoCamM = medido(82.9, 90.8, (e) => {
  const gris = 0xb5b2aa, d = .7
  e.tejado({ tipo: 'chapa', sube: .9, vuelo: .85, color: 0x8f918c, agua: 'der', fascia: [.24, 0xe9e6dc] }, 6.1)
  e.caja(82.9, 90.8, 3.05, 6.05, 0, d, gris); e.caja(82.9, 90.8, 2.88, 3.4, 0, d + .06, 0xefece3)
  for (const [a, b, c, n] of [[83.35, 84.35, 0x4d2f24, 2], [84.9, 87.3, 0x8a4a34, 5], [87.9, 90.3, 0x5b5a56, 5]]) { ventanaMarco(e, a, b, 4.3, 5.7, c, 0xf2f0e8, { d: d + .03, hojas: n, cuadros: 3, t: .12, tile: 'visillo' }) }
  e.fino(() => { e.texto('FOTO color', 87.8, 90.4, 4, .3, 0xb98a7c, d + .02); e.texto('Video FILMACIONES', 87.8, 90.4, 3.65, .24, 0xb07c74, d + .02) })
  e.zocalo(2.85, 0xc7c1b3, 'baldosa', 82.9, 90.8, 0xe3dfd4)
  e.fino(() => { for (let k = 0; k < 26; k++) { const r = e.g.r, s = 83 + r() * 7.3, y = .1 + Math.floor(r() * 9) * .31; e.pano(s, s + .42, y + .02, y + .28, r() > .5 ? 0xb3a88f : 0xd8d3c6, .014) } })
  for (const s of [83.6, 86, 88.4, 90.3]) e.caja(s - .1, s + .1, 2.6, 2.9, 0, d, 0xd9d5ca)
  e.puerta(83.5, 84.5, 2.5, 0xb98a52, { marco: 0xe6e1d3 }); e.ventana(85.7, 87.9, 1.15, 2.35, 0x5a3a2c, { hojas: 3 }); rejaHorizontal(e, 85.7, 87.9, 1.15, 2.35, 0x6a4636)
  e.puerta(88.8, 90.1, 2.35, 0x5e2a28, { marco: 0xe6e1d3 }); e.rotulo(89.9, 90.65, 2.42, 2.76, 0xe3b32c, [['Kodacolor', .15, 0x4a2a20]], .3)
  e.garabato(85.2, 87.6, .7, 0x8f5a50)
})

// --- Acera oeste -------------------------------------------------------------
// Edificio de la esquina de Caro: bajo de laja con rejas verdes, dos plantas
// de balcón corrido verde y miradores de vidrio, y terraza cubierta. Dobla
// por el chaflán hacia Caro (esquinasCocW.js).
const rejasVerdesCamM = medido(0, 6.6, rejasCamacho)

// Obra en marcha detrás de un cerco de calaminas: cuatro plantas con
// antepechos de cemento, andamio de palos y un solar libre al sur.
const obraCamM = medido(0, 21.6, (e) => {
  const muro = 0xb39a86, cemento = 0x837d76, x0 = 6.3
  e.cara([[0, .03, 0], [21.6, .03, 0], [21.6, .03, -9], [0, .03, -9]], 0x9b8d7a)
  e.caja(0, x0, 0, 4.4, -9.2, -9, 0xc7a093)
  e.caja(x0, 21.6, 0, 15.9, -9, -1.1, muro); e.caja(x0 - .05, 21.6, 15.8, 16.05, -9.05, -.2, 0x9a938b)
  e.en(-1.1, (m) => {
    for (const y of [3.7, 6.75, 9.8, 12.85]) for (const [a, b] of [[7, 12.8], [15, 20.8]]) { m.pano(a + .7, b - .7, y + .1, y + 2.3, 0x3c332d); m.pano((a + b) / 2 - .16, (a + b) / 2 + .16, y + .1, y + 2.3, 0x9a8a7a, .02); m.pano(a + 1, a + 2.2, y + .9, y + 2.2, 0x6d5f55, .02) }
    m.pano(x0, 21.6, .1, 3.3, 0x5d5148); for (const s of [6.5, 11.4, 14, 17.8, 21.1]) m.caja(s, s + .4, 0, 15.8, 0, .12, 0xa49a90)
  })
  for (const y of [3.45, 6.5, 9.55]) for (const [a, b] of [[7, 12.6], [15.1, 20.8]]) { e.caja(a, b, y, y + .16, -1.1, .55, 0xa7a097); e.caja(a, b, y + .16, y + 1.45, .4, .55, cemento); for (const s of [a, b - .14]) e.caja(s, s + .14, y + .16, y + 1.45, -1.1, .55, tinte(cemento, .9)); e.caja(a - .06, b + .06, y + 1.43, y + 1.55, .34, .62, tinte(cemento, .72)) }
  // Andamio de la última planta.
  e.caja(6.8, 21, 12.7, 12.78, -.6, .75, 0xa98250); for (const s of [7.2, 10.4, 13.8, 17.2, 20.6]) { e.linea(s, 9.7, s + .25, 15.2, .09, 0xb48e5c, .7); e.linea(s, 12.7, s + 1.6, 14.6, .07, 0x9a7648, .72) } e.linea(6.8, 14.3, 21, 14.45, .08, 0xb48e5c, .74)
  // Cerco: planchas azuladas al sur, plateadas al norte.
  const azul = [0x71808a, 0x7f8c92, 0x66747e, 0x8a979c]
  for (let k = 0; k < 9; k++) plancha(e, k * 1.68, k * 1.68 + 1.66, 2.45 + (k * 7 % 4) * .08, azul[k % 4], .02 + (k % 2) * .03)
  for (let k = 0; k < 4; k++) plancha(e, 15.15 + k * 1.61, 16.74 + k * 1.61, 2.55 + (k % 2) * .1, 0xb6bab8, .02 + (k % 2) * .03)
  e.linea(14.9, .1, 14, 6.4, .17, 0x9a7a55, .12); e.fino(() => { e.caja(18, 18.6, 1.5, 1.85, .06, .08, 0x4a4a4a); for (const s of [2, 6, 10.5]) e.linea(s, 1.9, s + 1.5, 1.95, .06, 0x9a7a55, .09) })
})

// Casa beige con dos cajas acristaladas voladas en la planta alta.
const cajasVidrioCamM = medido(0, 8.6, (e) => {
  const crema = 0xe0d0a9
  e.caja(0, 8.6, 2.75, 3, 0, .35, crema); e.caja(0, 8.6, 6.35, 6.6, -.2, .3, 0xb49f7d)
  for (const [a, b] of [[.5, 3.7], [4.9, 8.1]]) {
    e.caja(a, b, 2.8, 4, 0, .8, crema); e.caja(a, b, 5.5, 6.75, 0, .8, crema); e.caja(a + .1, b - .1, 4, 5.5, 0, .7, 0x59646a)
    e.en(.7, (m) => { m.pano(a + .15, b - .15, 4, 5.5, 0xffffff, .012, 'visillo'); m.fino(() => m.reticula(a + .12, b - .12, 4, 5.5, 4, [4.5, 5], 0xc9b98f, .03, .06)) })
    for (const s of [a, b - .12]) e.caja(s, s + .12, 4, 5.5, .58, .8, crema)
  }
  e.zocalo(.6, 0x8d7a62, 'piedra'); e.puerta(.6, 1.7, 2.35, 0x6a432c); e.persiana(2.2, 4.4, 2.45, 0x8f8f86); e.ventana(5.1, 6.4, 1.05, 2.2, 0x5a4636, { reja: 0x4a3a30 }); e.puerta(7, 7.9, 2.3, 0x7a5234); e.garabato(4.5, 5, 1.4)
})

// Edificio rosado de tres plantas entre pilastras claras.
const pilastrasRosadasCamM = medido(0, 7, (e) => {
  e.pano(0, 7, 3.2, 10.7, 0xd3a99c); for (const s of [0, 2.2, 4.5, 6.65]) e.caja(s, s + .35, 3.1, 10.8, 0, .26, 0xe5dac8)
  for (const y of [3.05, 5.7, 8.3]) e.caja(0, 7, y, y + .18, 0, .2, 0xd9cdbb)
  e.caja(0, 7, 10.7, 10.95, -.2, .3, 0xd9cdbb)
  for (const y of [4.05, 6.65, 9.2]) for (const [a, b] of [[.55, 2], [2.75, 4.3], [5.05, 6.45]]) e.ventana(a, b, y, y + 1.25, 0x4f4642, { hojas: 2, tile: a > 2 && a < 4 ? 'cortina' : 'visillo' })
  e.pano(0, 7, .1, 3.05, 0xbfae99); e.persiana(.4, 2.6, 2.6, 0x9aa09d); e.puerta(3, 3.95, 2.55, 0x4f3528); e.persiana(4.35, 6.6, 2.6, 0x7f9088)
})

// Edificio gris claro de cuatro plantas con cobertizo de calamina arriba.
const cobertizoCamM = medido(0, 9, (e) => {
  const muro = 0xcac8c0
  e.caja(0, 9, 3.05, 13.1, 0, .55, muro); e.caja(0, 9, 13, 13.25, -.2, .65, 0xb0ada4)
  for (const s of [0, 4.3, 8.6]) e.caja(s, s + .4, 3.05, 13, .55, .68, 0xe4e2da)
  for (const y of [3.9, 6.35, 8.85, 11.35]) for (const [a, b] of [[.75, 2.3], [2.6, 4], [5, 6.5], [6.85, 8.3]]) e.ventana(a, b, y, y + 1.3, 0x4c5355, { d: .58, hojas: 2, tile: (a + y) % 2 > 1 ? 'cortina' : 'cristal' })
  // Cobertizo oscuro de planchas sobre la terraza.
  e.caja(.4, 8.8, 13.2, 15.3, -7.2, -.7, 0x646b6a); e.caja(.2, 9, 15.25, 15.42, -7.4, -.4, 0x43494a)
  e.en(-.69, (m) => { for (let k = 0; k < 6; k++) m.pano(.6 + k * 1.36, 1.8 + k * 1.36, 13.6, 14.9, k % 2 ? 0x8a9594 : 0x7b8685, .01, 'cristal') })
  e.pano(0, 9, .1, 3.05, 0x9f9c94); e.persiana(.5, 3, 2.65, 0x6c8c84); e.puerta(3.4, 4.4, 2.6, 0x3f3a38, { montante: .4 }); e.persiana(4.9, 8.4, 2.65, 0x8b908e)
  e.banderola(6.8, 3.5, 4.5, .75, 2.05, 0x1f4d5a, []); e.fino(() => { for (const k of [-1, 1]) for (const y of [3.75, 4.05, 4.3]) e.g.box(e.X(6.8) + k * .078, y, 1.4, .01, .09, .9, 0x7fc2a4) })
})

// Casas bajas de adobe ocre, una de teja y otra de calamina.
const adobesOcresCamM = medido(0, 19.7, (e) => {
  e.tejado({ tipo: 'chapa', sube: 1.15, vuelo: .5, color: 0xaeb3b1, hastial: 0xb08a5e }, 4.05, 0, 9.4); e.tejado({ tipo: 'teja', sube: 1.35, vuelo: .5, color: 0xa87960, hastial: 0xb08a5e }, 4.05, 9.4, 19.7)
  e.pano(9.4, 19.7, 0, 4, 0xb8966a); e.pano(0, 19.7, .05, .75, 0x9a8468, .014)
  e.puerta(1.2, 2.5, 2.4, 0x5b3b2c); e.ventana(3.6, 4.8, 1.1, 2.3, 0x5a4030, { reja: hierro }); e.puerta(6.2, 7.5, 2.45, 0xb85a2c, { marco: 0x8c4322 }); e.tubo(9.4, .2, 3.9, 0x8c8a84)
  e.puerta(10.6, 11.8, 2.4, 0x4a3228); e.ventana(13, 14.1, 1.1, 2.3, 0x5a4030, { reja: hierro }); e.puerta(15.6, 16.9, 2.4, 0x5b3b2c); e.persiana(17.6, 19.2, 2.35, 0x8b8f8d)
  e.fino(() => { for (let k = 0; k < 16; k++) { const r = e.g.r, s = .3 + r() * 18, y = .8 + r() * 2.6; e.pano(s, s + .3 + r() * .7, y, y + .15 + r() * .4, r() > .5 ? 0xa58a62 : 0xcdb088, .009) } })
  e.garabato(8, 9.2, 1.3); e.garabato(12, 12.9, 1.5, 0x4a3f60)
})

// Tienda de artículos de bebé; su puerta y su letrero están en el chaflán.
const babyFolliesCamM = medido(3.2, 15.2, babyCamacho)

export const fachadasCamachoCaro = {
  esquinaOcreCamM, adobeGrisCamM, bronceCamM, fajaRojaCamM, balconesOndaCamM, voladaBlancaCamM, tapiaCelesteCamM, estudioFotoCamM,
  rejasVerdesCamM, obraCamM, cajasVidrioCamM, pilastrasRosadasCamM, cobertizoCamM, adobesOcresCamM, babyFolliesCamM,
}
