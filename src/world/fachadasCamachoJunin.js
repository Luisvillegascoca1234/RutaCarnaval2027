import { cipresViejo } from './colegiosPiezas'
import { medido } from './piezasAyacuchoMercado'
import { aroTigo, monoagua, pinon, poste, tapia } from './piezasCamachoMercado'

// Camacho entre Ayacucho y Junín. Acera este: s son metros desde la esquina
// de Ayacucho. Acera oeste: desde el extremo sur de cada lote.

// --- Acera este ------------------------------------------------------------
// Costado del Edificio Ayacucho: mirador convexo de cuatro plantas entre
// machones, paño estriado y un cuerpo recto más bajo a medio nivel.
const edificioAyacuchoCamM = medido(0, 14.1, (e) => {
  const blanco = 0xf0eee6, rosado = 0xd9c9b8, aleta = 0xb9c4a8, plantas = [[3.85, 5.4], [6.85, 8.35], [9.9, 11.35], [13, 14.45]]
  e.caja(0, 9.9, 0, 15.96, -5.5, 0, blanco); e.caja(9.9, 14.1, 0, 12.7, -7, 0, blanco); e.caja(9.9, 14.1, 12.65, 12.85, -7, .08, 0xa39e92); e.caja(0, 9.95, 15.9, 16.12, -5.5, .06, 0xa39e92)
  const facetas = [[2.9, .1, 4.5, .5], [4.5, .5, 6.05, .62], [6.05, .62, 7.6, .5], [7.6, .5, 9.1, .1]]
  for (const [a, da, b, db] of facetas) e.pliegue(a, da, b, db, (m) => {
    m.pano(a, b, 3.1, 15.9, blanco, 0)
    for (const [y0, y1] of plantas) { m.pano(a + .05, b - .05, y0, y1, 0x59625f, .012); m.pano(a + .1, b - .1, y0 + .05, y1 - .05, 0xb9bdb6, .018, 'cortina'); m.caja(a, b, y0 - .16, y0 - .02, 0, .14, aleta) }
    m.fino(() => { for (const [y0, y1] of plantas) { m.pano((a + b) / 2 - .03, (a + b) / 2 + .03, y0, y1, 0x5e6360, .03); m.pano(a, b, y1 - .45, y1 - .4, 0x5e6360, .03) } })
  })
  for (const [a, d] of [[2.9, .16], [3.7, .36], [4.5, .58], [5.28, .64], [6.05, .7], [6.83, .64], [7.6, .58], [8.35, .36]]) e.caja(a - .07, a + .07, 3.1, 16.1, 0, d, aleta)
  e.cara([[2.9, 3.1, .1], [9.1, 3.1, .1], [7.6, 3.1, .5], [4.5, 3.1, .5]], 0xcfcabc); e.cara([[2.9, 15.92, .1], [9.1, 15.92, .1], [7.6, 15.92, .5], [4.5, 15.92, .5]], 0xa39e92)
  // Ventanas de la esquina y machón estriado.
  for (const [y0, y1] of plantas) { e.ventana(.35, 2.6, y0, y1, 0x5e6360, { d: .12, tile: 'cortina', hojas: 3 }); e.caja(.25, 2.75, y0 - .16, y0 - .02, 0, .24, aleta) }
  e.caja(9.1, 9.95, 3.1, 16.1, 0, .2, rosado); e.fino(() => { for (let s = 9.25; s < 9.95; s += .17) e.pano(s - .015, s + .015, 3.15, 16, 0xa89a8a, .21) })
  for (const [y0, y1] of [[3.5, 4.65], [5.85, 7], [8.2, 9.3], [10.4, 11.4]]) { e.ventana(10.3, 13.6, y0, y1, 0x5e6360, { tile: 'visillo', hojas: 5 }); e.caja(10.2, 13.7, y0 - .15, y0 - .02, 0, .2, aleta) }
  e.caja(13.8, 14.1, 0, 12.7, 0, .14, 0xe2ddd0)
  // Bajo: cristales tras rejas, portal con medidores y persiana.
  e.caja(0, 14.1, 2.95, 3.12, 0, .16, 0xcfc6b5); e.pano(0, 14.1, .1, 2.95, 0xd2c8b6); e.laja(.1, 2.7, .05, 2.9, 0xc4b08c, 0x8f8269)
  for (const [a, b] of [[3, 4.5], [4.8, 6.3]]) e.ventana(a, b, 1.35, 2.75, 0x4f4a46, { reja: 0x3f3d3c, hojas: 3 })
  e.pano(3, 6.3, .1, 1.2, 0xa9a08e); e.puerta(6.7, 8.1, 2.7, 0x55504b, { montante: .4 }); for (let k = 0; k < 4; k++) e.medidor(8.5 + (k % 2) * .4, 1.2 + Math.floor(k / 2) * .5)
  e.garabato(8.2, 9.25, 2.4, 0x24262b); e.puerta(9.35, 10.1, 2.4, 0x4a3b36); e.vano('cortina', 10.7, 13.5, .6, 2.45, 0x6d6a68)
  // Medianera del patio hacia el sur.
  e.derecha(14.1, 7, 0, (m) => { m.trama(0, 7, 6, 12.6, 0xc99f86, 'ladrillo', 2.3, 2.3); for (const y of [8.6, 11.2]) m.pano(0, 7, y, y + .28, 0xb2aa9c, .02) })
})

// Fricasería Los Amigos: muro bermellón ciego, puertas en recuadro crema y
// galería acristalada volada.
const losAmigosCamM = medido(14.1, 25.3, (e) => {
  const rojo = 0xc4532f, crema = 0xe9dcae, d = 1.05
  e.caja(14.1, 25.3, 6.2, 6.4, -.2, .12, 0x9d9a90); e.pano(14.1, 25.3, .1, .45, 0x7d3a2c)
  e.caja(18.9, 25.3, 3.1, 3.42, 0, d, 0xd9cdb0); e.caja(18.9, 25.3, 3.42, 4.1, 0, d - .05, 0xded5bd); e.caja(18.9, 25.3, 4.1, 5.95, 0, d - .12, 0x6d6a58); e.caja(18.7, 25.5, 5.95, 6.15, 0, d + .55, 0xb1aa95)
  e.en(d - .115, (m) => { m.pano(19, 25.2, 4.12, 5.93, 0xd5d6c2, .01, 'visillo'); m.fino(() => m.reticula(19, 25.2, 4.12, 5.93, 8, [4.7, 5.4], 0xdcd2b2, .03, .07)) })
  for (const l of ['izquierda', 'derecha']) e[l](l === 'izquierda' ? 18.9 : 25.3, 0, d - .12, (m) => m.pano(.05, .88, 4.12, 5.93, l === 'izquierda' ? rojo : 0xb9b59d, .02))
  e.pano(18.9, 25.1, .3, 2.95, 0xd8904a, .014); e.marco(18.9, 25.1, .1, 2.95, .13, crema, .1)
  e.puerta(19.5, 20.5, 2.5, 0x3a2f28, { marco: crema }); e.marco(19.5, 20.5, .1, 2.5, .1, crema, .08); e.marco(21.5, 23.4, .9, 2.5, .1, crema, .08, true); e.ventana(21.5, 23.4, .9, 2.5, 0x4a4038, { reja: 0x2e2a28, hojas: 3 }); e.puerta(24.1, 24.95, 2.5, 0x3a2f28); e.marco(24.1, 24.95, .1, 2.5, .1, crema, .08)
  e.banderola(25.05, 2.95, 5.05, 1.12, 2.45, 0xf2f1ec, [['HUARI', .34, 0xd2453a, .45], ['FRICASERÍA', .15, 0x2a2a2c, -.42], ['LOS AMIGOS', .2, 0x1c1c1e, -.7]], { marco: 0x3a3a3a })
  e.garabato(15.2, 17.2, 1.75, 0x2b2322); e.garabato(15.6, 16.9, 1.2, 0x3a2b2a); e.pano(16.7, 17.6, 1.05, 1.6, 0x7fb0b4, .02); e.fino(() => { for (let k = 0; k < 9; k++) { const r = e.g.r, s = 16.75 + r() * .7; e.pano(s, s + .12, 1.08 + r() * .4, 1.2 + r() * .4, r() > .5 ? 0xd9e0dc : 0xc0574a, .03) } }); e.garabato(14.6, 16.2, .7, 0x3a2b2a)
})

// Garaje gris de cortina ancha y paño celeste desvaído.
const garajeGrisCamM = medido(25.3, 33, (e) => {
  e.caja(25.3, 33, 3.6, 3.8, -.25, .1, 0xbab6ac); e.pano(25.3, 33, .1, .5, 0x7d6f78)
  e.vano('chapa', 25.75, 30.3, .45, 2.95, 0x9c9d9c, { hojas: 3 }); e.pano(30.7, 32.9, .1, 3.55, 0xc6cdd2); e.puerta(31.2, 32.2, 2.35, 0xb7c0c6, { marco: 0x9aa4aa }); e.garabato(27, 29.2, 1.9, 0x2a2b30); e.garabato(31.3, 32.1, 1.3, 0x55565c); e.medidor(32.6, 1.3)
})

// Casa baja rosada de puertas altas pintadas de ocre.
const puertasOcreCamM = medido(33, 43, (e) => {
  const ocre = 0xbfa15c
  e.tejado({ tipo: 'teja', sube: 1.2, vuelo: .5, color: 0xb99a78, hastial: 0xa86a60, fascia: [.16, 0xd2c39a] }, 4.3)
  e.pano(33, 43, .1, 2.95, 0xb08a6a); e.pano(33, 43, .1, .45, 0x8a7660, .014)
  for (const a of [33.4, 35.3, 37.2, 39.1, 41]) { e.marco(a, a + 1.25, .1, 2.95, .16, 0xcdb377, .09); e.puerta(a, a + 1.25, 2.95, ocre, { marco: 0x8f7436, montante: a > 37 && a < 38 ? .45 : 0 }) }
  for (const s of [35, 38.8, 42.7]) e.medidor(s, 1.35, .12)
  e.fino(() => { for (const s of [34.98, 38.78, 42.68]) e.pano(s - .1, s + .1, .75, .95, 0xc2503f, .1) })
})

// Fachada encalada de pilastras, con cartel de refrescos.
const pilastrasCalCamM = medido(43, 47.4, (e) => {
  e.caja(43, 47.4, 4.45, 4.72, -.2, .2, 0xe4dfd2); e.caja(43, 47.4, 3.55, 3.72, 0, .14, 0xe4dfd2)
  for (const s of [43.05, 44.95, 47]) { e.caja(s, s + .35, .1, 4.45, 0, .12, 0xf4f2ea); e.caja(s - .04, s + .39, .1, .7, 0, .16, 0xc98a72) }
  e.puerta(43.55, 44.75, 2.9, 0x8d8f8c, { marco: 0xd9d6cc, montante: .4 }); e.puerta(45.5, 46.75, 2.9, 0x6d5a4a, { marco: 0xd9d6cc, montante: .4 })
  e.banderola(45.1, 2.85, 4.15, .3, 2, 0xcf2027, [['Coca-Cola', .3, 0xf6f3ee, .38]], { marco: 0x8a1a1e }); e.fino(() => { for (const k of [-1, 1]) e.g.box(e.X(45.1) + k * .078, 3.3, .8, .01, .75, .45, 0x7a3a2a) })
})

// Casa gris de fachada alta y cubierta hacia el patio, zócalo rojo estriado.
const zocaloEstriadoCamM = medido(47.4, 60.2, (e) => {
  monoagua(e, 47.4, 60.2, 7, 7.25, 0xc3beb4, 0x8d7763, 0x9a8f86)
  e.pano(47.4, 60.2, .1, 4.65, 0xcfcabf, .01); e.caja(47.4, 60.2, 4.62, 4.84, 0, .16, 0xe6e2d8)
  e.caja(47.4, 60.2, .05, 1.1, 0, .06, 0xb8483a); e.fino(() => { for (let s = 47.6; s < 60.2; s += .24) e.pano(s, s + .05, .1, 1.05, 0x8f3429, .066) }); e.caja(47.4, 60.2, 1.08, 1.16, 0, .09, 0xd8d2c5)
  for (const [a, b, c] of [[48.2, 49.4, 0x6d6a66], [51.4, 53, 0x55524e], [54.4, 55.6, 0x6d6a66], [57.6, 59.2, 0x55524e]]) { e.pano(a - .14, b + .14, .1, 3.55, 0xb3aea3, .066); e.puerta(a, b, 3.4, c, { marco: 0x3f3d3b, montante: .5, d: .08 }) }
  e.garabato(56, 57.3, 1.8, 0x8a8780); e.garabato(49.8, 51, 1.7, 0x8a8780)
  e.fino(() => { for (let k = 0; k < 12; k++) { const r = e.g.r, s = 47.6 + r() * 11, y = 4.9 + r() * 1.8; e.pano(s, s + .6 + r() * 1.2, y, y + .1 + r() * .25, r() > .5 ? 0xb5b0a5 : 0xcdc9bf, .02) } })
})

// Casa de adobe azul de Tigo en la esquina de Junín.
const tigoCamachoCamM = medido(60.2, 87.7, (e) => {
  const azul = 0x2438a0
  e.tejado({ tipo: 'teja', sube: 1.35, vuelo: .3, color: 0xb08468, hastial: 0x8a765f, fondo: 6, agua: 'der' }, 3.75)
  e.cara([[80.8, 4.32, -1.05], [87.2, 4.32, -1.05], [88, 3.79, .5], [80, 3.79, .5]], 0xd4d5d0); e.caja(80, 88, 3.68, 3.79, .4, .52, 0x8f7450)
  e.fino(() => { for (let k = 1; k < 36; k++) { const f = k / 36; e.cara([[80.8 + 6.4 * f - .02, 4.335, -1.05], [80.8 + 6.4 * f + .02, 4.335, -1.05], [80 + 8 * f + .02, 3.805, .5], [80 + 8 * f - .02, 3.805, .5]], 0xa9aba6) } })
  // Faldón corto de la limatesa: tapa el hastial de la casa de Junín.
  e.cara([[81.5, 3.79, .1], [87.7, 3.79, .1], [84.7, 5.2, .03], [84.7, 5.2, .03]], 0xb08468)
  e.fino(() => { for (let k = 1; k < 21; k++) { const s = 81.5 + k * .295, y = 3.79 + 1.4 * Math.min((s - 81.5) / 3.2, (87.7 - s) / 3); e.cara([[s - .06, 3.8, .12], [s + .06, 3.8, .12], [s + .06, y, .05], [s - .06, y, .05]], 0x86634c) } })
  e.caja(60.2, 87.7, 3.3, 3.7, 0, .12, 0xe6e2d6); e.caja(60.2, 87.7, 3.56, 3.72, 0, .2, 0xeeeae0)
  e.pano(60.2, 85.3, .35, 3.3, azul); e.pano(85.3, 87.7, .1, 3.3, 0xa9a6a0); e.caja(60.2, 87.7, .05, .36, 0, .08, 0x8f8574)
  // Vanos angostos de reja, de jambas azules, y ventana del chaflán.
  for (const [a, b] of [[64.8, 66], [75.2, 76.3], [69.6, 70.4]]) { e.pano(a, b, .55, 2.45, 0x1c1a1c, .016); e.fino(() => { for (let s = a + .1; s < b; s += .16) e.pano(s, s + .035, .55, 2.45, 0x5a4038, .05); for (const y of [.95, 1.7, 2.3]) e.pano(a, b, y, y + .05, 0x5a4038, .054) }) }
  e.vano('tijera', 85.75, 87.25, .3, 2.45, 0x6a4a3e)
  aroTigo(e, 62.7, 1.8, .82, .46); aroTigo(e, 72.7, 1.75, 1.28, .72); aroTigo(e, 82, 1.7, 1.42, .82); e.fino(() => e.texto('tigo', 67, 69, 1.75, .5, 0xf4f5f8))
  for (const [s, y, r, c] of [[70.75, 1.9, .42, 0xe3cf8a], [71.1, 1.25, .2, 0x6fae6a], [64.35, 2.6, .16, 0xc9486a], [77.9, 2, .24, 0xd8506a], [79.9, 1.2, .3, 0x6fae6a]]) e.base(() => e.g.ring(e.X(s), y, .022, 0, 0, r, c, 16))
  e.caja(84.1, 85, 2.45, 2.85, 0, .04, 0xe2a72e); e.fino(() => { e.linea(84.2, 2.65, 84.7, 2.65, .12, 0x26262a, .05); e.g.quad([e.X(84.62), 2.52, .052], [e.X(84.9), 2.65, .052], [e.X(84.62), 2.78, .052], [e.X(84.62), 2.78, .052], 0x26262a) })
  e.fino(() => { for (let k = 0; k < 34; k++) { const r = e.g.r, s = 61 + r() * 23.5, y = .36 + r() * r() * 1.7; e.pano(s, s + .12 + r() * .45, y, y + .1 + r() * .3, r() > .4 ? 0xb39b7c : 0xd3cbb9, .02) } })
})

// --- Acera oeste -------------------------------------------------------------
// Casa ocre de la esquina de Ayacucho: jambas de sillar almohadillado, rejas
// plegables negras y puerta de madera bajo un tejadillo de dos aguas.
const jambasSillarCamM = medido(0, 12.9, (e) => {
  const ocre = 0xd8a85c, piedra = 0xd9b67a
  const sillar = (a, b, y1) => { for (const s of [a - .5, b]) { e.caja(s, s + .5, .9, y1 + .4, 0, .08, piedra); e.fino(() => { for (let y = 1.3; y < y1 + .3; y += .42) e.pano(s, s + .5, y, y + .03, 0xf0e4c4, .086) }) } e.caja(a, b, y1, y1 + .4, 0, .08, piedra) }
  e.tejado({ tipo: 'chapa', sube: 1.2, vuelo: .55, color: 0x7d6358, fascia: [.2, 0xc58a3c], agua: 'der' }, 5.35)
  e.pano(0, 12.9, 3.9, 5.15, 0xd09c4c); e.pano(0, 12.9, .9, 3.9, 0xd8cdb2); e.fino(() => { for (let k = 0; k < 110; k++) { const r = e.g.r, s = r() * 12.7, y = .95 + r() * 2.8; e.pano(s, s + .07 + r() * .1, y, y + .05 + r() * .08, r() > .5 ? 0xb9ad92 : 0xece3cb, .012) } })
  e.zocalo(.95, 0xc79a5e, 'baldosa', 0, 12.9, 0xe6d8b6)
  sillar(1.6, 2.9, 2.95); e.pano(1.6, 2.9, .1, 2.95, 0xc58a3c, .014); e.tijera(1.6, 2.9, 2.5, 0x1f2022)
  sillar(9, 10.6, 2.95); e.pano(9, 10.6, .1, 2.95, 0xc58a3c, .014); e.tijera(9, 10.6, 2.5, 0x1f2022)
  e.puerta(5, 6.4, 2.35, 0x7a4a2a, { marco: 0x55321e }); pinon(e, 4, 7.2, 2.6, 3.5, .95, 0xe3e1d8, 0xd9b67a); for (const s of [4.25, 6.95]) { e.linea(s, 2, s, 2.6, .08, 0xd9b67a, .1); e.cara([[s - .05, 2.6, .85], [s + .05, 2.6, .85], [s + .05, 2, .04], [s - .05, 2, .04]], 0xd9b67a) }
  e.ventana(2.15, 3.2, 4.15, 5, 0x5a2f28, { hojas: 1 }); e.caja(2, 3.35, 4.02, 4.13, 0, .14, piedra)
  e.rotulo(11.25, 12.55, 3.35, 4.05, 0x3f5f7f, [['CASA EN', .2, 0xf2efe6, .15], ['VENTA', .2, 0xd8574c, -.13]], .05)
  e.tubo(.12, .1, 5.1, 0xd0934a, .14); e.garabato(7.8, 8.4, 1.6, 0x3a3230); e.fino(() => { for (let k = 0; k < 4; k++) e.linea(3.4 + k * .2, 4.6 + k * .1, 6 + k * .6, 4.3 - k * .1, .025, 0x3a3430, .05) })
})

// Casa gris de tres vanos altos de sillar y bajantes acodadas.
const bajantesCamM = medido(0, 10.6, (e) => {
  const gris = 0xa5a199, piedra = 0xc4bfb3
  e.tejado({ tipo: 'chapa', sube: 1.3, vuelo: .6, color: 0x8a7468, fascia: [.16, 0x8f8b84] }, 5.6)
  e.pano(0, 10.6, .1, 1.15, 0x86827b); e.caja(0, 10.6, 1.12, 1.22, 0, .06, 0x989389); e.pano(0, 10.6, 1.22, 2.9, 0xb7b2a6); e.fino(() => { for (let k = 0; k < 70; k++) { const r = e.g.r, s = r() * 10.4, y = 1.3 + r() * 1.5; e.pano(s, s + .07 + r() * .1, y, y + .05 + r() * .07, r() > .5 ? 0x98938a : 0xd0ccc1, .012) } })
  for (const [a, b] of [[4.7, 6], [7.9, 9.3]]) { for (const s of [a - .5, b]) { e.caja(s, s + .5, 1.15, 3.75, 0, .08, piedra); e.fino(() => { for (let y = 1.55; y < 3.7; y += .45) e.pano(s, s + .5, y, y + .03, 0x7a766e, .086) }) } e.caja(a - .5, b + .5, 3.75, 4.35, 0, .1, piedra); e.pano(a, b, 1.2, 3.75, 0x8f9088, .014); e.ventana(a + .12, b - .12, 1.35, 3.6, 0x6b5a4a, { hojas: 2, tile: 'cortina' }) }
  e.marco(.6, 2, .1, 3.6, .2, 0xb3ada1, .08); e.puerta(.6, 2, 3.6, 0x6e3230, { marco: 0x4a2422, montante: .6 }); e.caja(.4, 2.4, 4.1, 4.75, 0, .06, 0xb39a90)
  for (const [s, q] of [[2.7, .5], [3.8, .6], [7.2, .6]]) { e.linea(s + q, 5.4, s, 4.5, .1, 0x8d8f8d, .12); e.tubo(s, .15, 4.52, 0x8d8f8d, .14) }
})

// Restaurant Charcas: muro encalado de ventanas hondas y zócalo rojizo.
const charcasCamM = medido(0, 15.7, (e) => {
  e.tejado({ tipo: 'teja', sube: 1.7, vuelo: .35, color: 0xa06a55, hastial: 0x85705c }, 5.4)
  e.pano(0, 15.7, .1, 1.45, 0xb0766a); e.fino(() => { for (let k = 0; k < 22; k++) { const r = e.g.r, s = r() * 15, y = r() * 1.2 + .15; e.pano(s, s + .3 + r() * .8, y, y + .12 + r() * .25, r() > .5 ? 0xc3a193 : 0x9b6258, .014) } for (let k = 0; k < 14; k++) { const r = e.g.r, s = r() * 14.6, y = 4 + r() * 1; e.pano(s, s + .5 + r(), y, y + .15 + r() * .3, r() > .5 ? 0xd3cdbc : 0xc8c0ae, .012) } })
  // Vanos abocinados: jambas en sombra y carpintería al fondo.
  for (const a of [1.8, 4.2, 6.6, 9.2, 12.2]) { const b = a + 1.15; e.pano(a - .3, b + .3, 1.5, 3.75, 0xf4f1e6, .012); e.cara([[a - .3, 1.5, .016], [a, 1.6, .016], [a, 3.65, .016], [a - .3, 3.75, .016]], 0xb7b09e); e.ventana(a, b, 1.6, 3.65, 0x7a6a4e, { hojas: 2, tile: 'cortina', d: .02 }); e.caja(a - .35, b + .35, 1.4, 1.52, 0, .1, 0xcfc6b2) }
  e.puerta(14.1, 15.2, 2.7, 0x6b4a38, { marco: 0x4a3226 }); e.caja(13.55, 13.9, 1.5, 2.05, 0, .14, 0xd9d6ca)
  e.banderola(15.35, 3.05, 5.05, .3, 1.75, 0xcf2430, [['Coca-Cola', .26, 0xf6f3ee, -.35]], { marco: 0x7a2028 }); e.base(() => e.g.box(e.X(15.35), 4.72, 1.025, .15, .62, 1.45, 0xe9e2a4)); e.fino(() => { for (const k of [-1, 1]) for (const [t, h, y] of [['RESTAURANT', .16, 4.86], ['CHARCAS', .2, 4.6]]) e.g.label(t, e.X(15.35) + k * .09, y, 1.025, 1.32, h, 0x23231f, -k * Math.PI / 2) })
})

// Muro largo de mampostería revocada hasta Junín: albardilla, puerta con
// tejadillo y pies derechos con malla.
const muroPostesCamM = medido(0, 48.5, (e) => {
  const revoque = 0xc9c5b8, piedra = 0xa08c6e
  e.cara([[0, .03, 0], [48.5, .03, 0], [48.5, .03, -24], [0, .03, -24]], 0x9c8b72)
  tapia(e, 0, 41.4, 3.15, revoque, { grueso: .45, tapa: 0xe3dfd3 }); tapia(e, 43.2, 48.5, 3.3, 0xe0dccf, { grueso: .45, tapa: 0xb98a76 })
  e.caja(41.4, 43.2, 2.5, 3.15, -.45, 0, 0xe0dccf); e.pano(41.4, 43.2, .1, 2.5, 0x3f3530, -.2); e.puerta(41.7, 42.9, 2.4, 0x55443a, { d: -.15 }); pinon(e, 40.8, 43.9, 3.2, 3.95, .45, 0xb0705a, 0xeeebe0)
  // Mampostería al descubierto en la mitad baja y revoque caído al sur.
  e.trama(9.5, 41, .1, 1.75, piedra, 'piedra', 2.3, 1.15, .008); e.zocalo(1.6, piedra, 'mamposteria', 9.5, 41); e.trama(0, 9.5, .1, 1.05, 0xa8957a, 'piedra', 2.3, 1.15, .008); e.pano(0, 9.5, 1.95, 3.1, 0xb9c0c2, .008)
  e.fino(() => { for (let k = 0; k < 60; k++) { const r = e.g.r, s = r() * 40, y = 1.5 + r() * 1.3; e.pano(s, s + .5 + r() * 1.6, y, y + .12 + r() * .35, [0xbfbbad, 0xd2cec1, 0xb8b2a3][Math.floor(r() * 3)], .014) } for (let k = 0; k < 26; k++) { const r = e.g.r, s = r() * 9; const y = .9 + r() * 1; e.pano(s, s + .2 + r() * .5, y, y + .1 + r() * .35, r() > .5 ? 0xc7bfae : 0xb3a48c, .014) } })
  for (const [a, b, y, c] of [[29, 30.2, 1.9, 0x3f79a8], [24.4, 25.2, 1.7, 0xe6e4da], [22.2, 23, 1.7, 0x5a8a6a], [13.2, 14.8, 2, 0x3f79a8]]) e.pano(a, b, y, y + .55, c, .02)
  // Dos pinos viejos del patio, que asoman sobre el muro.
  e.base(() => { cipresViejo(e.g, e.X(8.5), -17, 10, 3, .4, 6); cipresViejo(e.g, e.X(20.5), -18, 12.5, 3.6, .5, 7) })
  // Pies derechos y malla parda.
  for (let s = 1.6; s < 39.6; s += 2.7) poste(e, s, 3.1, 5.15, -.25, 0x5a4a3c, .07)
  e.fino(() => { for (const y of [3.7, 4.3, 4.9]) e.linea(1.6, y, 39.4, y, .03, 0x6b5b4c, -.25); for (let s = 1.6; s < 39.3; s += .54) { e.linea(s, 3.3, s + .54, 4.9, .014, 0x7a6a58, -.26); e.linea(s, 4.9, s + .54, 3.3, .014, 0x7a6a58, -.26) } })
})

export const fachadasCamachoJunin = {
  edificioAyacuchoCamM, losAmigosCamM, garajeGrisCamM, puertasOcreCamM, pilastrasCalCamM, zocaloEstriadoCamM, tigoCamachoCamM,
  jambasSillarCamM, bajantesCamM, charcasCamM, muroPostesCamM,
}
