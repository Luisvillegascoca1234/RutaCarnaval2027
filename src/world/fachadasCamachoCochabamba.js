import { ocreCamacho } from './esquinasCocW'
import { medido, tinte } from './piezasAyacuchoMercado'
import { monoagua, pinon, rejaHorizontal, tapia, ventanaMarco } from './piezasCamachoMercado'

// Camacho entre Cochabamba y Ayacucho. Acera este: s son metros desde la
// esquina de Cochabamba. Acera oeste: desde el extremo sur de cada lote.
const verde = 0x74c27a, bermellon = 0xd0573b

// --- Acera este ------------------------------------------------------------
// Casa roja de la esquina de Cochabamba, de recercados verdes estriados.
const rojaEsquinaCamM = medido(0, 8.5, (e) => {
  const pilastra = (a, b, y1, c = verde) => { for (const s of [a, b - .26]) { e.caja(s, s + .26, .1, y1, 0, .13, c); e.caja(s - .04, s + .3, y1 * .56, y1 * .56 + .08, 0, .17, c); e.fino(() => { for (const k of [.07, .13, .19]) e.pano(s + k - .012, s + k + .012, .2, y1 - .1, tinte(c, .72), .136) }) } }
  const frontis = (a, b, y) => { e.caja(a - .08, b + .08, y, y + .12, 0, .2, verde); e.cara([[a, y + .12, .15], [b, y + .12, .15], [(a + b) / 2, y + .62, .15], [(a + b) / 2, y + .62, .15]], verde); e.cara([[a + .3, y + .16, .16], [b - .3, y + .16, .16], [(a + b) / 2, y + .47, .16], [(a + b) / 2, y + .47, .16]], 0xc96552) }
  e.tejado({ tipo: 'chapa', sube: 1.3, vuelo: .55, color: 0x9aa39e, fascia: [.24, 0x7fa8a0], agua: 'izq' }, 4)
  e.caja(0, 8.5, 3.6, 3.72, 0, .42, verde); e.pano(0, 8.5, .1, .62, 0xb24a3a)
  // Puerta de la esquina, con cortina naranja y cartel de venta.
  pilastra(.35, 2.35, 2.75, 0xe4ead0); e.caja(.25, 2.45, 2.72, 2.88, 0, .2, verde); e.persiana(.64, 2.06, 2.6, 0xd8803f)
  e.rotulo(.4, 2.3, 2.92, 3.52, 0xf3f2ee, [['CASA', .19, 0xc23a34, .17], ['EN VENTA', .19, 0xc23a34, -.05], ['REF.:', .1, 0x23232a, -.22, -.4]], .24)
  e.tubo(2.95, .1, 3.6, 0x9aa09c, .12)
  e.caja(3.25, 3.95, 2.72, 2.95, 0, .04, 0xe2b52e); e.fino(() => { e.pano(3.72, 3.95, 2.72, 2.95, 0x1f2127, .05); e.linea(3.32, 2.835, 3.66, 2.835, .05, 0x1f2127, .05); e.g.quad([e.X(3.6), 2.77, .052], [e.X(3.7), 2.835, .052], [e.X(3.6), 2.9, .052], [e.X(3.6), 2.9, .052], 0x1f2127) }); e.caja(4.1, 4.9, 2.95, 3.25, 0, .04, 0x2f69ad); e.fino(() => { e.texto('CALLE', 4.15, 4.85, 3.18, .07, 0xf2f3f0, .05); e.texto('CAMACHO', 4.12, 4.88, 3.06, .12, 0xf2f3f0, .05) })
  // Reja plegable verde bajo frontón y ventana del mismo recercado.
  pilastra(4.95, 6.45, 2.6); frontis(4.9, 6.5, 2.58); e.tijera(5.22, 6.18, 2.5, 0x8fc48f)
  e.medidor(6.8, 1.75); e.marco(7.25, 8.05, 1.35, 2.55, .16, verde, .12, true); e.ventana(7.25, 8.05, 1.35, 2.55, 0x57453a, { reja: 0x2e3a34 })
  for (const s of [.15, 2.65, 4.5, 8.3]) { e.caja(s - .08, s + .08, 3.42, 3.62, 0, .3, verde); e.caja(s - .06, s + .06, 3.26, 3.44, 0, .15, verde) }
})

// Torre de siete plantas: dos miradores facetados rojos y muro cortina azul.
const torreMiradoresCamM = medido(8.5, 28.5, (e) => {
  const rojo = 0xcf4c4c, rosa = 0xdb8c88, naranja = 0xcf8f50, base = 3.55, piso = 2.75, H = 20.05
  const facetas = (c) => [[c - 3.1, .1, c - 1.75, .95], [c - 1.75, .95, c + 1.75, .95], [c + 1.75, .95, c + 3.1, .1]]
  for (const c of [12.1, 24.9]) {
    for (const [a, da, b, db] of facetas(c)) e.pliegue(a, da, b, db, (m) => {
      m.pano(a, b, base, H, rojo, 0)
      for (let k = 0; k < 6; k++) { const y = base + .95 + k * piso; m.pano(a + .06, b - .06, y, y + 1.45, 0x3d3431, .015); m.pano(a + .1, b - .1, y + .05, y + 1.4, k % 3 === 1 ? 0xb99a80 : 0x9c8a86, .02, k % 2 ? 'cortina' : 'cristal'); m.pano(a, b, y - .52, y - .46, 0xf0dcd6, .02) }
      m.fino(() => { const n = b - a > 2 ? 4 : 2; for (let k = 0; k < 6; k++) for (let i = 1; i < n; i++) { const s = a + (b - a) * i / n; m.pano(s - .025, s + .025, base + .95 + k * piso, base + 2.4 + k * piso, 0x4a3430, .03) } })
    })
    for (const y of [base, H]) e.cara([[c - 3.1, y, .1], [c + 3.1, y, .1], [c + 1.75, y, .95], [c - 1.75, y, .95]], y > 9 ? 0xe9dfd8 : 0xb98a84)
    for (const s of [c - 3.45, c + 3.1]) e.caja(s, s + .35, base, H, 0, .12, naranja)
  }
  // Muro cortina entre los miradores.
  e.caja(15.6, 21.4, base, H + .75, 0, .3, 0x33414f); e.en(.3, (m) => { for (let k = 0; k < 6; k++) m.pano(15.7, 21.3, base + .06 + k * piso, base + piso - .06 + k * piso, k % 2 ? 0x5a6d80 : 0x4f6175, .012, 'cristal'); m.fino(() => m.reticula(15.7, 21.3, base, H + .7, 5, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => base + k * piso / 2), 0x8a5a48, .03, .06)) })
  // Bajo retirado en sombra, pilares naranjas y persianas.
  e.pano(8.5, 28.5, .1, base, 0x5a3f36); e.caja(8.5, 28.5, base - .3, base, 0, .3, 0xb98d72)
  for (const s of [8.6, 11.6, 14.8, 21.7, 24.8, 27.9]) e.caja(s, s + .5, 0, base - .25, 0, .28, naranja)
  for (const [a, b] of [[9.3, 11.4], [12.3, 14.6], [22.4, 24.6], [25.5, 27.7]]) e.persiana(a, b, 2.85, 0x8c979e)
  e.tijera(16, 18.3, 2.9, 0x2a2826); e.puerta(18.8, 20.9, 2.9, 0x3a2c28, { montante: .5 })
  // Medianera norte: paño rosa entre fajas naranjas, con ventanas en columna.
  e.izquierda(8.5, 11, 0, (m) => { m.pano(0, 11, 4, H, rosa); m.pano(0, 2.4, 4, H, naranja, .02); m.pano(9.1, 11, 4, H, naranja, .02); for (let k = 0; k < 5; k++) { m.ventana(5.3, 6.1, 6.2 + k * piso, 7.5 + k * piso, 0x5a5552, { d: .03 }); m.ventana(.6, 1.6, 6.6 + k * piso, 7.3 + k * piso, 0x5a5552, { d: .04 }) } })
  // Medianera sur, naranja con grandes parches de revoque gris.
  e.derecha(28.5, 11, 0, (m) => { m.pano(0, 11, 3.5, H, 0xc6803f); m.pano(3.2, 8.4, 5, 15, 0x9d948a, .02); m.pano(1.2, 3.4, 8.5, 12, 0x9d948a, .02); m.pano(8.2, 10, 11, 17.5, 0x8f867c, .02) })
})

// Casa blanca de una planta con losa volada sobre el garaje.
const losaVoladaCamM = medido(28.5, 38.5, (e) => {
  e.caja(28.5, 38.5, 3.55, 3.78, -.25, .06, 0xe6e4dd)
  e.caja(30.6, 38.5, 2.75, 3.6, 0, .95, 0xf3f2ee); e.caja(30.6, 38.5, 2.68, 2.78, 0, .97, 0xcfccc3)
  e.pano(28.5, 30.4, .1, 3.5, 0xd9d6cd); e.caja(28.6, 30.3, 0, 2.55, 0, .1, 0xd9cfc8); e.vano('bloque', 29.1, 29.8, 1.4, 2.1); e.tubo(30.45, .1, 3.5, 0x9a9c9a)
  e.pano(30.6, 38.5, .1, .55, 0x9b978e); e.persiana(31.3, 34.1, 2.45, 0xb9bdb8); e.puerta(34.7, 35.7, 2.35, 0x6d5646); e.ventana(36.4, 38, 1.05, 2.25, 0x6a6660, { reja: 0xdad8d0 })
  // Cuerpos altos del fondo del lote: revoque claro y ladrillo con estructura.
  e.caja(29, 33.2, 0, 9.6, -11.6, -6.6, 0xd6ddd3); e.caja(33.2, 38, 0, 9.2, -11.4, -6.6, 0xb9806a)
  e.en(-6.58, (m) => { m.trama(33.2, 38, 3.6, 9.2, 0xd39a84, 'ladrillo', 2.3, 2.3); for (const s of [33.3, 35.5, 37.7]) m.pano(s, s + .25, 3.6, 9.2, 0xb8b0a4, .02); m.pano(33.2, 38, 6.3, 6.55, 0xb8b0a4, .021); m.ventana(30.2, 31.6, 6.4, 7.6, 0x6a6f70) })
})

// Casa blanca de dos plantas cuya cubierta cae hacia el patio.
const aguaAlPatioCamM = medido(38.5, 45, (e) => {
  monoagua(e, 38.5, 45, 7, 8.1, 0xf1f0ea, 0xa8a59b, 0x8f918c)
  for (const [a, b] of [[39.5, 40.5], [42.9, 43.9]]) { ventanaMarco(e, a, b, 4.25, 5.6, 0x4a4643, 0xffffff, { hojas: 2 }); e.caja(a - .15, b + .15, 4.08, 4.18, 0, .12, 0xd8d5cb) }
  e.caja(38.5, 45, 3.02, 3.2, 0, .1, 0xd5cfc9); e.pano(38.5, 45, .1, .8, 0xb1ada3)
  e.puerta(39.2, 40.2, 2.45, 0x4a4643); e.ventana(41, 42.3, 1, 2.35, 0x55504b, { reja: 0x3a3a3a }); e.puerta(43.2, 44.2, 2.45, 0x55504b)
})

// Muro beige con reja de garaje bajo un alero de calamina.
const rejaGarajeCamM = medido(45, 57.5, (e) => {
  e.cara([[45, .03, 0], [57.5, .03, 0], [57.5, .03, -8], [45, .03, -8]], 0x978d7e)
  e.caja(45, 57.5, 0, 4.4, -8.3, -8, 0xb4a78f); e.caja(45, 51.8, 2.75, 4.7, -.35, 0, 0xddd3bb); e.caja(45, 45.5, 0, 2.75, -.35, 0, 0xddd3bb); e.caja(51.3, 51.8, 0, 2.75, -.35, 0, 0xc9bda4); e.caja(45, 51.9, 4.65, 4.8, -.4, .06, 0xc2b69c)
  e.pano(45.5, 51.3, .1, 2.75, 0x3b3631, -.3); e.fino(() => { for (let s = 45.6; s < 51.3; s += .17) e.pano(s, s + .035, .1, 2.7, 0xe3e1d9, -.05); for (const y of [.25, 1.3, 2.55]) e.pano(45.5, 51.3, y, y + .07, 0xe3e1d9, -.045); for (const s of [47.4, 49.35]) e.pano(s, s + .09, .1, 2.7, 0xe3e1d9, -.044) })
  e.marquesina(45.2, 52, 2.85, 3.2, .95, 0xa9a695, 0x7f7a6a)
  tapia(e, 51.8, 57.5, 3.5, 0xa08b72, { teja: 0x9d7a66 }); e.puerta(52.6, 53.9, 2.5, 0x5a4030, { marco: 0xcdbfa4 }); e.fino(() => { for (let k = 0; k < 40; k++) { const r = e.g.r, s = 51.9 + r() * 5.2, y = .2 + r() * 3; e.pano(s, s + .3, y, y + .13, r() > .5 ? 0x8a765f : 0xb59f84, .006) } }); e.garabato(54.6, 57, 1.5)
})

// Casa larga roja y crema de la esquina de Ayacucho:
// ventanas de recuadro crema, toldos recogidos y zócalo bermellón.
const rojaLargaCamM = medido(57.5, 86.3, (e) => {
  const crema = 0xf2ead2
  e.pano(57.5, 86.3, .1, 3.3, 0xeeebe4); e.pano(57.5, 80.5, .1, .75, bermellon, .014); e.pano(80.5, 86.3, .1, 1.35, bermellon, .014); e.pano(57.5, 86.3, 3.3, 6, bermellon)
  e.caja(57.5, 86.3, 7.26, 7.42, -.2, .1, 0xc04a35)
  for (const s of [60.7, 65.9, 71.1, 76.6, 82.4]) { e.marco(s - .7, s + .7, 4.4, 5.75, .17, crema, .06, true); e.ventana(s - .7, s + .7, 4.4, 5.75, 0x3a2f2a, { tile: s > 70 ? 'cortina' : 'visillo', hojas: 2 }) }
  // Toldos naranjas recogidos contra el muro, con sus tornapuntas.
  for (const [a, b] of [[58.2, 62.4], [63.6, 67.6], [68.6, 72.2]]) { e.caja(a, b, 3.18, 3.4, 0, .22, 0xd9743f); e.caja(a, b, 3.1, 3.2, .1, .24, 0xb85a30); e.fino(() => { for (const s of [a + .2, b - .2]) e.linea(s, 3.15, s + .5, 1.9, .035, 0x8a8a86, .06) }) }
  for (const [a, b, h] of [[59.3, 60.8, 2.5], [64.6, 66.2, 2.5], [69.6, 71, 2.5], [73.6, 74.9, 2.45], [76, 77.9, 2.5], [81.75, 82.95, 2.55]]) { e.marco(a, b, .1, h, .13, 0xdedbd2, .06); e.persiana(a, b, h, 0xc3c5bd) }
  e.puerta(61.6, 62.5, 2.5, 0x7a5a42); e.puerta(67.4, 68.3, 2.5, 0x6a4a36)
  e.caja(75.6, 78.3, 2.95, 3.35, 0, .3, 0xa7aaa6); e.caja(75.6, 78.3, 2.9, 2.96, .2, .32, 0x7f8380)
  e.toldo(84.9, 86.25, 3.5, 0xe0702f, .85); e.fino(() => e.linea(84.95, 3.1, 85.8, 1.75, .04, 0x9a9a94, .3)); e.persiana(84.3, 86, 2.6, 0xcfd0c8, .7)
  e.garabato(78.6, 80.3, 1.6, 0xc46a78); e.garabato(80.7, 81.5, .9, 0x8a3a34); e.garabato(83.2, 84.1, 1.75, 0x23262c); e.garabato(62.8, 64.3, 1.6, 0x6d7078); e.garabato(72.3, 73.4, 1.5, 0x55565c)
  // Medianera norte de adobe a la vista.
  e.izquierda(57.5, 6, 0, (m) => { m.pano(0, 6, 3, 7.3, 0x8f7d66); m.fino(() => { for (let k = 0; k < 60; k++) { const r = m.g.r, s = r() * 5.6, y = 4 + r() * 3; m.pano(s, s + .36, y, y + .14, r() > .5 ? 0x7d6b55 : 0xa3917a, .02) } }) })
})

// --- Acera oeste -------------------------------------------------------------
// Edificio ocre de la esquina de Cochabamba: seis plantas, ventanas de
// recuadro rojo, losa blanca sobre ménsulas y bajo de azulejo naranja. La
// curva y la cara de Cochabamba están en esquinasCocW.js.
const ocreMarcosRojosCamM = medido(0, 16.8, ocreCamacho)

// Tapia de adobe con albardilla de teja y, al norte, un tramo encalado.
const tapiaTejasCamM = medido(0, 18, (e) => {
  e.cara([[0, .03, 0], [18, .03, 0], [18, .03, -9], [0, .03, -9]], 0x94866f)
  tapia(e, 0, 11.4, 3.2, 0xb9a488, { teja: 0xa5694f }); e.caja(11.4, 11.85, 0, 3.6, -.4, .05, 0xe2ddd0); tapia(e, 11.85, 18, 2.7, 0xa08a70, { teja: 0x9a7a66 })
  e.fino(() => { for (let k = 0; k < 46; k++) { const r = e.g.r, s = 11.95 + r() * 5.6, y = .2 + Math.floor(r() * 14) * .17; e.pano(s, s + .36, y, y + .13, r() > .5 ? 0x8d785f : 0xb39d82, .008) } for (let k = 0; k < 12; k++) { const r = e.g.r, s = r() * 10.4, y = .2 + r() * 2.4; e.pano(s, s + .4 + r() * .6, y, y + .2 + r() * .4, r() > .5 ? 0xa8937a : 0xcbb89e, .008) } })
  e.vano('chapa', 12.6, 14.6, .1, 2.35, 0x6d5a4c, { hojas: 2 }); e.garabato(1.2, 4.6, 1.55, 0x2d2a2c); e.garabato(5.4, 8.8, 1.45, 0x3a3436); e.garabato(1.6, 4.2, .95, 0x4b4446)
})

// Edificio beige y granate retirado tras una tapia: ventanas apareadas bajo
// tejadillos blancos y un cuerpo volado en el centro.
const granateCamM = medido(0, 16, (e) => {
  const beige = 0xcfbd98, granate = 0x7c3b3d, D = -1.6
  e.cara([[0, .03, 0], [16, .03, 0], [16, .03, D], [0, .03, D]], 0x9a8f7e); tapia(e, 0, 16, 2.9, 0xbba78c, { teja: 0xa5694f }); e.vano('chapa', 10.4, 12.8, .1, 2.45, 0x7a3238, { hojas: 2 }); e.garabato(1.5, 5, 1.5, 0x35302f); e.garabato(6, 9.2, 1.35, 0x4a4240)
  e.caja(0, 16, 0, 10.8, -9.5, D, beige)
  e.en(D, (m) => {
    m.pano(5.4, 7.6, 3, 10.7, granate); m.caja(7.6, 11.6, 6, 10.4, 0, .9, beige); m.caja(7.55, 11.65, 5.85, 6.05, 0, .95, 0xe8e2d2); m.pano(7.6, 11.6, 3, 5.85, granate)
    for (const y of [4, 6.9, 9]) for (const [a, b] of [[.7, 2.3], [2.9, 4.6], [12.3, 13.7], [14.2, 15.6]]) m.ventana(a, b, y - .2, y + 1.15, 0x3f4345, { hojas: 2, tile: (a + y) % 2 > 1 ? 'cortina' : 'cristal' })
    m.en(.9, (n) => { for (const y of [6.8, 8.9]) for (const [a, b] of [[8, 9.4], [9.9, 11.3]]) n.ventana(a, b, y, y + 1.2, 0x3f4345, { hojas: 2 }) })
    for (const [a, b, y] of [[.5, 4.8, 8.2], [12.1, 15.8, 8.2], [7.5, 11.7, 10.4], [.5, 4.8, 10.4], [12.1, 15.8, 10.4]]) pinon(m, a, b, y, y + .65, y > 10 && a > 7 && a < 9 ? 1.25 : .55, 0xdfe0db, 0xf0eee7)
    m.caja(0, 16, 10.7, 10.95, -.3, .2, 0xb8a582)
  })
  for (const l of ['izquierda', 'derecha']) e[l](l === 'izquierda' ? 0 : 16, 9.5, D, (m) => { m.trama(0, 7.9, 3, 10.8, 0xd9a08a, 'ladrillo', 2.3, 2.3); for (const s of [.1, 3.7, 7.5]) m.pano(s, s + .3, 3, 10.8, 0xb2a89a, .02); for (const y of [5.5, 8.2]) m.pano(0, 7.9, y, y + .28, 0xb2a89a, .021) })
})

// Casa baja de sillarejo gris con cubierta de calamina clara.
const sillarejoCamM = medido(0, 17, (e) => {
  const gris = 0x8f8575
  e.tejado({ tipo: 'chapa', sube: 1.2, vuelo: .55, color: 0xd5d9d8, hastial: 0x8a7a66 }, 3.95)
  for (const y of [.75, 1.55, 2.35, 3.15]) e.pano(0, 17, y, y + .05, 0xb8b0a0, .014)
  e.fino(() => { for (let k = 0; k < 40; k++) { const r = e.g.r, s = r() * 16.3, j = Math.floor(r() * 4); e.pano(s, s + .05, .1 + j * .8 - (j ? .1 : 0), .7 + j * .8, 0xaaa292, .013) } for (let k = 0; k < 14; k++) { const r = e.g.r, s = r() * 16, y = .2 + r() * 3; e.pano(s, s + .5 + r(), y, y + .3 + r() * .3, tinte(gris, r() > .5 ? .9 : 1.1), .011) } })
  e.persiana(1.1, 2.7, 2.5, 0x8d9490); e.pano(.85, 3, 2.55, 2.95, 0xb5aa98, .05); e.puerta(3.1, 3.7, 2.5, 0x4a4a52)
  for (const [a, b, y0, y1] of [[6.2, 7.4, 1.2, 2.55], [10, 11.4, 1.1, 2.6]]) { e.ventana(a, b, y0, y1, 0x3f4a5a, { hojas: 2 }); e.caja(a - .1, b + .1, y0 - .1, y0, 0, .1, 0x9a907f) }
  e.puerta(13.9, 15.7, 2.7, 0x3d3936, { marco: 0x2a2624 }); e.garabato(4.2, 5.9, 1.3); e.garabato(8, 9.6, 1.1, 0x4a4442)
})

// Edificio de la esquina de Ayacucho: chaflán curvo, plantas voladas sobre
// ménsulas inclinadas, rejas horizontales y zócalo de piedra oscura.
const incredibleToysCamM = medido(0, 15.2, (e) => {
  const beige = 0xcbb491, d = .75, c = 2.4, r = 2.4, D = d - r
  e.caja(c, 15.2, 3.75, 9.2, 0, d, beige); e.curva(c, D, r, 90, 137, 5, 3.75, 9.2, beige); e.tapa(c, D, r, 90, 137, 5, 3.75, 0xb9a88c)
  e.caja(c, 15.2, 3.55, 3.8, 0, d + .08, 0xd8ccb4); e.curva(c, D, r + .08, 90, 137, 5, 3.55, 3.8, 0xd8ccb4)
  e.caja(c, 15.3, 9.1, 9.34, -.3, d + .5, 0x7f4138); e.curva(c, D, r + .5, 90, 137, 5, 9.1, 9.34, 0x7f4138); e.tapa(c, D, r + .5, 90, 137, 5, 9.1, 0x6d3a32); e.tapa(c, D, r + .5, 90, 137, 5, 9.34, 0x8f5548)
  for (const y of [4.5, 7.15]) for (const [a, b] of [[4.7, 6.5], [8.1, 9.9], [11.9, 13.8]]) { e.ventana(a, b, y, y + 1.35, 0xb3aa98, { d: d + .025, hojas: 3, tile: a > 10 ? 'cortina' : 'visillo' }); e.caja(a - .12, b + .12, y - .14, y - .02, d, d + .2, 0xbfae90) }
  // Balcón de la esquina, con su cartel de juguetería.
  for (const y of [5.1, 7.3]) { e.curva(c, D, r + .02, 98, 132, 3, y, y + 1.35, 0x6b6257); e.fino(() => e.nervios(c, D, r + .03, 98, 132, 4, y, y + 1.35, 0xc9beaa, .05)) }
  e.curva(c, D, r + .45, 90, 144, 6, 3.8, 4.6, 0xc4b397); e.tapa(c, D, r + .45, 90, 144, 6, 3.8, 0xb9a88c); e.cara([[c, 3.8, d], [c, 3.8, d + .45], [c, 4.6, d + .45], [c, 4.6, d]], 0xc4b397)
  e.pliegue(.1, .7, 2.9, 1.45, (m) => m.rotulo(.1, 2.9, 4.05, 5.05, 0x14151c, [], .06))
  e.pliegue(.1, .7, 2.9, 1.45, (m) => { m.texto('VARGTEC', .25, 1.4, 4.84, .19, 0xe3c437, .08); m.texto('Incredible Toys', .7, 2.8, 4.33, .24, 0xe58fb0, .08); m.fino(() => { m.g.ring(m.X(1.95), 4.72, .08, .02, .02, .17, 0xd23a33, 18); for (let k = 0; k < 22; k++) { const r = m.g.r, s = .2 + r() * 2.6, y = 4.12 + r() * .86; m.pano(s, s + .025, y, y + .025, 0xf0e9c0, .076) } }) })
  // Bajo: sillares oscuros, rejas entre ménsulas y anuncios pintados.
  e.pano(0, 15.2, 1.75, 3.6, 0xd9ccb2); e.trama(0, 15.2, .05, 1.75, 0x7d7064, 'piedra', 2.3, 1.15); e.caja(0, 15.2, 1.72, 1.84, 0, .1, 0xb9a98e)
  for (const [a, b] of [[1.2, 2.1], [3, 3.9], [5.2, 7], [8.4, 10.1]]) { e.ventana(a, b, 1.95, 3.3, 0x6b352a, { hojas: b - a > 1.2 ? 3 : 2 }); rejaHorizontal(e, a, b, 1.9, 3.35, 0xe6dfcd) }
  for (const s of [4.35, 7.65, 10.8, 14.6]) { for (const k of [-.16, .16]) e.cara([[s + k, 3.6, .02], [s + k, 3.6, d], [s + k, 1.95, .02], [s + k, 1.95, .02]], 0xd8ccb4); e.cara([[s - .16, 3.6, d], [s + .16, 3.6, d], [s + .16, 1.95, .04], [s - .16, 1.95, .04]], 0xe0d5bf) }
  e.rotulo(.1, 1.05, 2.85, 3.35, 0x244f44, [['O Boticário', .16, 0xf0efe6]], .03); e.fino(() => { e.texto('PERFUMES', .1, 1.1, 2.62, .17, 0x2f3a4a); e.texto('Y', .1, 1.1, 2.4, .15, 0x2f3a4a); e.texto('COSMETICOS', .1, 1.1, 2.18, .15, 0x2f3a4a) })
  e.pano(2.2, 2.9, 1.9, 3.4, 0xd8d3c8, .02); e.pano(2.2, 2.9, 2.6, 3.22, 0xd98a94, .024); e.pano(2.2, 2.9, 3.22, 3.4, 0x3a5a8a, .024); e.fino(() => { e.texto('GENUINE', 2.2, 2.9, 3.31, .11, 0xf0efe6, .035); e.texto('BARBIE', 2.2, 2.9, 2.9, .17, 0xf4eef0, .035) }); e.vertical('JUGUETES', 2.55, 1.92, 2.58, .08, 0x33526b, .03)
  e.caja(3.95, 4.18, 2, 3.4, 0, .03, 0xe4e0d4); e.pano(7.12, 7.5, 1.95, 3.35, 0xe4e0d4, .02)
  e.pano(10.2, 10.65, 1.9, 3.4, 0xe9e5d8, .02); e.fino(() => { e.linea(10.42, 2.45, 10.45, 3.05, .04, 0x2f6a4a, .034); for (const k of [-.18, -.09, 0, .09, .18]) e.linea(10.45, 3.05, 10.45 + k, 3.2 - Math.abs(k) * .6, .05, 0x2f6a4a, .034); e.texto('Sundown', 10.16, 10.7, 2.32, .1, 0x2f4f6a, .034); e.texto('VITAMINAS', 10.16, 10.7, 2.18, .08, 0x33363f, .034); e.texto('NATURALES', 10.16, 10.7, 2.06, .08, 0x33363f, .034) })
  e.puerta(11.6, 12.7, 3.1, 0x5a2f26, { montante: .5 }); e.puerta(13.1, 14.1, 3.1, 0x5a2f26, { montante: .5 })
  for (const s of [4.05, 10.8, 14.95]) { e.tubo(s, 3.8, 9.1, 0x8a8d8a, d + .1); e.tubo(s, .1, 3.5, 0x6d706c, .1) }
  e.garabato(.8, 3, 1, 0xd9d5cc); e.garabato(5.6, 7.6, .95, 0xb5a84a)
})

export const fachadasCamachoCochabamba = {
  rojaEsquinaCamM, torreMiradoresCamM, losaVoladaCamM, aguaAlPatioCamM, rejaGarajeCamM, rojaLargaCamM,
  ocreMarcosRojosCamM, tapiaTejasCamM, granateCamM, sillarejoCamM, incredibleToysCamM,
}
