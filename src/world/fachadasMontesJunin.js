import { estirado } from './alzadoEstirado'
import { nivelesNovedades } from './fachadasAyacuchoMontes'
import { hierro, medido, tinte } from './piezasAyacuchoMercado'
import { balcon, calvas, lonaFija, recercado, sillares, trapecio, tono, canalesLima } from './piezasMontesMercado'

// Presidente Montes entre Ayacucho y Junín. En la acera oeste s=0 es la
// esquina de Junín (casa verde de la pizzería Caruso) y en la este la de
// Ayacucho. Alzados rectificados de agosto de 2015.
const blanco = 0xf1f0ea

// ------------------------------------------------------------- acera oeste
// Casa verde y roja de la esquina: misma cota, alero y molduras que en Junín.
const carusoMonM = medido(0, 13.8, (e) => {
  const verde = 0x6b9280, rojo = 0xb0605c, crema = 0xe4d9bd
  const cubierta = { tipo: 'onda', sube: 2.3, vuelo: .75, color: 0x8a7464, agua: 'izq', fascia: [.2, 0xb58a4e] }
  e.tejado(cubierta); canalesLima(e, cubierta, 'izq')
  e.caja(0, 13.8, 7.85, 8.45, 0, .1, 0xb58a4e); e.fino(() => { for (const y of [8.02, 8.18, 8.33]) e.pano(0, 13.8, y - .012, y + .012, 0x7a5a34, .106); for (let s = .9; s < 13.6; s += 1.9) e.pano(s - .015, s + .015, 7.86, 8.44, 0x7a5a34, .107) })
  e.caja(0, 13.8, 4.66, 4.84, 0, .12, 0xc9c0aa); calvas(e, .2, 13.6, 4.9, 7.7, 30, 0x5a7d6b); calvas(e, 3.5, 9, 1, 4.5, 14, 0x5a7d6b)
  e.pano(0, 3.3, .9, 4.65, rojo); e.pano(9.2, 13.8, .95, 4.65, 0xe0d9cf); calvas(e, 1.7, 3.2, .95, 2.4, 14, 0xe0c9b0, .02); calvas(e, 11.4, 13.6, 1, 2.4, 9, 0xc3bcb2, .02)
  e.zocalo(.95, 0x4f7a66, 'liso', 0, 3.3); e.zocalo(.98, 0x5f5854, 'sillar', 3.3, 13.8)
  for (const [a, b] of [[.35, 1.7], [4.7, 6.1], [10, 11.35]]) recercado(e, a, b, 5.95, 7.5, crema, 0xeceade, { t: .1, d: .07, cuadros: 3, tile: 'visillo', alfeizar: true })
  // Escaparate con la carta en vinilo y la puerta tras la tijera blanca.
  e.pano(.15, 2.75, .85, 2.65, 0xd8d4c8, .02); e.pano(.25, 2.65, .95, 2.55, 0xe4e2da, .03, 'gastronomia'); e.reticula(.25, 2.65, .95, 2.55, 3, [], 0xd8d4c8, .05, .07); e.texto('CARUSO', .5, 2.4, 1.9, .36, 0x3fae5a, .06)
  for (const [a, b, y] of [[4.3, 6, 2.45], [9.75, 11.35, 2.5]]) { e.pano(a - .08, b + .08, .04, y + .1, 0xd9d5ca, .018); e.pano(a, b, .1, y, 0x3a3330, .024); e.fino(() => e.pano(a + .2, b - .2, .9, 2, 0xd9d6cc, .03, 'afiches')); e.tijera(a, b, y, 0xe4e2da) }
  // Farmacia San Agustín: tres planchas blancas de letras rojas.
  e.banderola(7.55, 3.95, 5.35, .15, 1.55, 0xf0efec, [['FARMACIA', .27, 0xc42a2c, .45], ['SAN', .27, 0xc42a2c, 0], ['AGUSTÍN', .27, 0xc42a2c, -.45]], { marco: 0x8a8d8c })
  e.fino(() => { for (const k of [-1, 1]) for (const y of [4.42, 4.88]) e.g.quad([e.X(7.55) + k * .085, y - .02, .2], [e.X(7.55) + k * .085, y - .02, 1.5], [e.X(7.55) + k * .085, y + .02, 1.5], [e.X(7.55) + k * .085, y + .02, .2], 0x8a8d8c) })
  e.rotulo(9.8, 11.4, 2.95, 3.85, 0x2f7a52, [['DISEÑOS', .13, blanco, .3, -.35], ['JUANITA', .3, 0xd9362f, .08], ['VESTIDOS DE FIESTA Y VELOS', .08, blanco, -.3]], .06)
  e.fino(() => { for (const [s, c] of [[10.05, 0xc43a3a], [10.45, blanco], [10.9, blanco], [11.2, blanco]]) e.cara([[s - .12, 3, .072], [s + .12, 3, .072], [s + .03, 3.42, .072], [s - .03, 3.42, .072]], c) })
  lonaFija(e, 9.55, 11.55, 2.92, 2.78, .3, 0xe0703a, { faldon: .14 }); e.medidor(8.95, 1.7); e.tubo(12.3, 3.9, 4.6, 0x8a4a34, .3); e.tubo(13.65, 3, 8, 0x8b8f90, .08)
})

// Bazar La Botonera: dos cintas de ventanas blancas y el bajo rosa estriado.
const botoneraMonM = medido(13.8, 24.3, (e) => {
  const lila = 0xb5a2a0, marco = 0xe6e4dc, v = .32
  e.caja(13.8, 24.3, 3.4, 9.1, -.1, v, lila); e.caja(13.8, 24.3, 8.86, 9.16, -.3, v + .28, 0xa9adae)
  for (const [y0, y1] of [[4.5, 6], [7.25, 8.72]]) {
    e.pano(14, 24.2, y0, y1, 0xd3d8d6, v + .012, 'cristal'); e.reticula(14, 24.2, y0, y1, 17, [], marco, v + .03, .06)
    e.fino(() => { for (let i = 0; i < 17; i++) { const a = 14 + i * .6; e.pano(a, a + .6, (i % 2 ? y0 + .45 : y1 - .45) - .025, (i % 2 ? y0 + .45 : y1 - .45) + .025, marco, v + .03) } e.pano(18.4, 19.4, y0 + .08, y1 - .1, 0xc9b9a0, v + .018); e.pano(21.6, 22.7, y0 + .05, y1 - .3, 0xd9b9a4, v + .018) })
    e.caja(13.8, 24.3, y0 - .14, y0, 0, v + .1, 0xd8d0c8)
  }
  e.fino(() => { e.baranda(14.2, 18, 9.16, v, .5, 0x4a4c4e); calvas(e, 14, 24, 3.6, 4.3, 12, 0xa08c8a, v + .01) })
  e.pano(13.8, 24.3, .04, 3.4, 0xc9988c, .012); e.zocalo(.85, 0x55504e, 'sillar')
  e.fino(() => { for (let s = 13.95; s < 24.2; s += .16) if (!((s > 14.2 && s < 15.3) || (s > 15.9 && s < 20.25) || (s > 20.95 && s < 23.3))) e.pano(s, s + .05, .9, 3.35, 0xe0b9ae, .02) })
  e.puerta(14.3, 15.2, 2.65, 0x7f3a34, { montante: .3 })
  for (const [a, b] of [[16, 17.75], [18, 20.2], [21, 23.2]]) { e.pano(a, b, .1, 2.75, 0x4a372e, .02, 'cortinaMetal'); e.tijera(a, b, 2.75, 0x3b2f2a) }
  e.rotulo(15.95, 23.3, 2.78, 3.32, 0xe9e2d0, [['BAZAR LA BOTONERA', .36, 0x2a2c33]], .14); e.fino(() => { for (const [a, b] of [[15.95, 16.12], [23.13, 23.3]]) e.pano(a, b, 2.78, 3.32, 0xd9713a, .15) })
  e.banderola(19.35, 3.42, 4.25, .55, 2, blanco, [['BAZAR LA', .19, 0xc8402f, .2], ['BOTONERA', .22, 0x2f4f9c, -.06]], { marco: 0x9aa0a0 })
})

// Casona de la esquina Philips: balcones de hierro sobre arcos de sillería.
const philipsMonM = medido(39.2, 49.2, (e) => {
  const crema = 0xd3bf9e, piedra = 0xb0a48e, hoja = 0x6a3a36, herr = 0x5a3530
  e.tejado({ tipo: 'chapa', sube: 1.7, vuelo: .55, color: 0x8c6a58, fascia: [.16, 0x6a4034] }, 7.75)
  e.caja(39.2, 49.2, 6.75, 7.6, 0, .12, 0xc08d4e); e.fino(() => { for (const y of [6.95, 7.16, 7.38]) e.pano(39.2, 49.2, y - .012, y + .012, 0x8a5f30, .126) })
  e.pano(39.2, 49.2, .5, 3.72, piedra); sillares(e, 39.2, 49.2, .5, 3.72, 0x8c826e, { h: .4, l: .85, t: .025 }); e.caja(39.2, 49.2, 3.72, 3.88, 0, .16, 0xc9bda4)
  e.zocalo(.5, 0x7a4a44, 'liso'); calvas(e, 39.3, 49, 4, 6.6, 18, 0xc3ad8a); calvas(e, 39.3, 40.2, 4, 7, 9, 0xa9786a)
  for (const s of [40.7, 43.2, 45.6, 48.1]) {
    e.arco(s - .42, s + .42, 4.05, 6.1, { arranque: 5.62, rim: .1, marco: tinte(crema, 1.08), reja: null, fondo: 0x4a4650, d: .08 })
    e.vano('tablas', s - .4, s + .4, 4.05, 5.6, hoja); e.pano(s - .28, s + .28, 4.95, 5.5, 0x57647a, .08, 'cristal')
    balcon(e, s - .75, s + .75, 3.95, .5, { losa: 0xb9ae98, baranda: herr, alto: .92 }); e.fino(() => { for (let k = -2; k <= 2; k++) e.g.ring(e.X(s + k * .28), 4.45, .47, .09, .09, .02, herr, 8) })
  }
  ;[[40.7, 'tablas'], [43.2, 'tijera'], [45.7, 'tijera'], [48.05, 'tijera']].forEach(([s, t], i) => {
    e.arco(s - .68, s + .68, .1, 3.3, { arranque: 2.62, rim: .16, marco: 0xbdb19a, reja: null, fondo: 0x2f2926, d: .07 })
    t === 'tablas' ? e.vano(t, s - .66, s + .66, .1, 2.6, hoja) : (e.pano(s - .66, s + .66, .1, 2.6, 0x3a302b, .03), i === 1 && e.pano(s - .4, s + .5, .4, 2, 0xd5d5d0, .034, 'celulares'), e.tijera(s - .66, s + .66, 2.6, 0x4a2c28))
    e.fino(() => { for (let k = 1; k < 8; k++) { const t = Math.PI * k / 8; e.g.line(e.X(s), 2.62, e.X(s) + Math.cos(t) * .62, 2.62 + Math.sin(t) * .64, .08, .024, 0x3a2a26) } })
  })
  e.banderola(45.4, 3.36, 4, .35, 1.75, 0x1f63b0, [['PHILIPS', .3, blanco, .06]], { marco: 0x9fb0bf })
  e.garabato(44.4, 45, 1.9, 0x3a3634); e.garabato(46.3, 47.3, 1.6, 0x3a3634); e.garabato(46.3, 47.2, 2.2, 0x3a3634); e.garabato(41.6, 42.5, 1.25, 0xb0485a); e.garabato(48.8, 49.15, 1.3, 0xb0485a); e.tubo(39.35, .3, 7.4, 0x5d3a34)
  e.pano(43.95, 44.45, .4, 1.6, 0xd9d8d0, .08, 'afiches')
})

// Muro gris de la propiedad de la iglesia: tiendas en alto, sobre gradas.
const gradasTextilMonM = medido(49.2, 63.8, (e) => {
  const muro = 0xb5a692
  const gradas = (a, b, y, n = 3) => { for (let i = 0; i < n; i++) e.caja(a - .02, b + .02, 0, y * (n - i) / n, 0, .2 + .16 * i, tinte(0x9b968c, 1 - .04 * i)) }
  e.caja(49.2, 63.8, 5.24, 5.38, -.3, .1, 0x8a5f4e); e.caja(49.2, 63.8, 4.42, 4.6, 0, .13, tinte(muro, 1.08)); calvas(e, 49.4, 63.6, .3, 4.3, 32, 0xab9e8b); calvas(e, 58.6, 63, 2.6, 4.2, 6, 0x7f6a55)
  e.pano(50.15, 52.25, .04, 3.15, 0xd9d4c8, .012); gradas(50.45, 51.95, .5); e.pano(50.45, 51.95, .5, 2.95, 0x221d1b, .02); e.persiana(50.45, 51.95, 3, 0x6a6660, 2.72)
  e.fino(() => { for (const [s, c] of [[50.72, 0x5f4a3a], [51.68, 0x2c2f38]]) { e.cara([[s - .17, .95, .07], [s + .17, .95, .07], [s + .2, 2.2, .07], [s - .2, 2.2, .07]], c); e.g.ring(e.X(s), 2.36, .07, 0, 0, .1, 0xc79a7a, 10) } })
  e.puerta(52.5, 53.6, 2.85, 0x6a4a36, { montante: .5, y0: .15 }); for (const [a, b] of [[52.3, 52.5], [53.62, 53.95]]) e.vano('chapa', a, b, .1, 2.85, 0x2f3032); e.pano(53.05, 53.6, .1, 2, 0xd9dcda, .09)
  gradas(55.35, 58.1, .5); e.pano(55.35, 58.1, .5, 2.95, 0x2a211d, .02)
  e.fino(() => { for (const [i, c] of [0xd9c7c4, 0xe4e2de, 0x33457c, 0x2f3f74, 0xb7453f, 0xe4c9cc, 0xa8b7c9, 0xd98a94, 0xdfd9d0, 0xb23c3a].entries()) e.g.round(e.X(55.55 + i * .27), .55, 1.75 + .5 * ((i * 7) % 5) / 5, .16, .11, c, .11, 8) })
  gradas(61.05, 63.1, .5); e.pano(61.05, 63.1, .5, 2.95, 0x2a2422, .02); e.pano(61.4, 62.8, .6, 2.5, 0xffffff, .026, 'telas'); e.persiana(61.05, 63.1, 3, 0xc9c6bb, 2.72); for (const [a, b] of [[60.98, 61.35], [62.8, 63.15]]) e.vano('tijera', a, b, .5, 2.9, 0x2f3032)
  // El rótulo vertical azul y rosa y el de Agencias del Sur.
  e.banderola(53.3, 3.3, 5.95, .3, .95, 0x2c5a86, [], { marco: 0xcfd2d2 }); e.fino(() => { for (const k of [-1, 1]) for (let i = 0; i < 7; i++) e.g.quad(...[[-.14, -.13], [.14, -.13], [.14, .13], [-.14, .13]].map(([u, w]) => [e.X(53.3) + k * .084, 3.6 + i * .34 + w * .7, .62 + u]), i % 3 ? 0xd9c65a : 0xd98a94) })
  e.banderola(56.2, 3.25, 4.65, .35, 1.95, 0xe9ebec, [['AS', .36, 0x2c4a86, .3], ['AGENCIAS DEL SUR', .15, 0x2c4a86, -.02], ['TEXTILES', .3, 0xc23a34, -.42]], { marco: 0x3f6f9c })
  e.garabato(58.9, 60.4, 1.8, 0x7a6f64); e.garabato(59.6, 60.2, 1.3, 0x7a6f64); e.garabato(54.1, 54.4, 1.1, 0x5f9aa5); for (const y of [1.5, 1.95]) e.medidor(52.2, y)
})
// Portal de la cruz: hastial escalonado y arco de granito.
const portalCruzMonM = medido(63.8, 67.8, (e) => {
  const muro = 0xcbbca7, gran = 0xa8a196
  e.caja(64.2, 67.2, 5.6, 5.95, -.4, 0, muro); e.caja(64.8, 66.4, 5.9, 6.1, -.4, 0, muro); e.caja(64.15, 67.25, 5.55, 5.63, -.42, .05, tinte(muro, .85))
  e.caja(65.92, 66.08, 4.55, 5.75, 0, .06, 0xd6cbb8); e.caja(65.6, 66.4, 5.22, 5.4, 0, .06, 0xd6cbb8)
  e.arco(65.05, 66.95, .1, 3.35, { arranque: 2.4, rim: .36, marco: gran, reja: null, fondo: 0x4f2c26, d: .08 }); e.vano('tablas', 65.05, 66.95, .1, 2.42, 0x5f342c, { hojas: 2 })
  e.fino(() => { for (let k = 1; k < 9; k++) { const t = Math.PI * k / 9; e.g.line(e.X(66) + Math.cos(t) * .97 * e.k, 2.4 + Math.sin(t) * .97, e.X(66) + Math.cos(t) * 1.3 * e.k, 2.4 + Math.sin(t) * 1.3, .085, .025, 0x6f6b64) } for (const s of [64.87, 67.13]) for (const y of [.6, 1.2, 1.8]) e.pano(s - .18, s + .18, y - .012, y + .012, 0x6f6b64, .085); for (let k = 1; k < 6; k++) { const t = Math.PI * k / 6; e.g.line(e.X(66), 2.45, e.X(66) + Math.cos(t) * .85, 2.45 + Math.sin(t) * .85, .06, .03, 0x3f221d) } e.linea(65.2, 1.35, 65.55, 1.2, .05, blanco, .08) })
  e.zocalo(.5, 0x9a8f80, 'liso', 63.8, 64.6)
})
// Costado de Mil Novedades: mirador curvo, aletas verdes y la proa de vidrio.
const milNovedadesMonM = medido(77, 85.7, (e) => {
  const muro = 0xe8f0eb, verdeN = 0x3d7a5f, menta = 0x4ca896, marco = 0x5c6b62
  trapecio(e, 77.1, 80.25, .85, 0, .55, 3.2, 12.3, muro, (m, p, q, i) => {
    for (const [y0, y1] of [[4.35, 6.4], [7.85, 9.8]]) { m.ventana(p + (i ? .06 : .2), q - (i === 2 ? .2 : .06), y0, y1, marco, { tile: i === 1 ? 'cortina' : 'cristal', hojas: i === 1 ? 3 : 1, d: .015 }); m.pano(p, q, y0 - .2, y0 - .06, 0x8fb7a4, .02) }
    m.pano(p, q, 7.1, 7.26, verdeN, .02); m.pano(p, q, 12.14, 12.34, verdeN, .03); m.pano(p, q, 3.2, 3.4, verdeN, .02)
  })
  for (const s of [80.35, 83.1]) e.caja(s, s + .34, 0, 13.1, 0, .5, verdeN)
  e.ventana(80.95, 82.9, 4.35, 6.4, marco, { tile: 'cristal', hojas: 2 }); e.ventana(80.95, 82.9, 7.85, 9.8, marco, { tile: 'visillo', hojas: 2 }); e.caja(80.7, 83.1, 7.05, 7.25, 0, .12, verdeN); e.caja(80.7, 83.1, 11.36, 11.56, -.3, .12, verdeN)
  e.pano(83.44, 85.7, 3.1, 10.9, menta, .02, 'cristal'); e.reticula(83.44, 85.7, 3.1, 10.9, 4, [4.4, 5.6, 6.8, 8, 9.2], 0x2f6d58, .035, .06); e.cara([[83.44, 10.9, .03], [85.7, 10.9, .03], [85.7, 11.2, .03], [83.44, 12.4, .03]], muro)
  // Valla publicitaria: armazón naranja sin lona.
  e.caja(83.6, 85.4, 12.9, 14.1, -.5, -.42, 0xc9764a); e.fino(() => { for (const s of [83.6, 84.2, 84.8, 85.4]) e.linea(s, 11.4, s, 12.9, .07, 0xb5643c, -.44); e.linea(83.6, 11.6, 85.4, 12.8, .06, 0xb5643c, -.43); e.linea(85.4, 11.6, 83.6, 12.8, .06, 0xb5643c, -.43); for (let s = 83.75; s < 85.4; s += .22) e.pano(s, s + .03, 12.92, 14.08, 0x9a5434, -.41) })
  e.caja(77, 85.7, 2.95, 3.2, 0, .12, verdeN); e.pano(77, 85.7, .04, 2.95, 0x9fb5ab); e.zocalo(.5, 0x6f7f78, 'liso')
  e.pano(77.2, 78.6, .1, 2.8, 0x4a2f2d, .02); e.tienda(77.4, 78.5, 2.7, 0x7a3430, 'gastronomia'); e.persiana(78.9, 79.9, 2.9, 0x5f93a3, 2.4); e.tienda(78.9, 79.9, 2.4, 0x5f93a3, 'abarrotes')
  e.persiana(81, 82.7, 2.9, 0x5f93a3, 2.35); e.tienda(81, 82.7, 2.35, hierro, 'ropa'); e.pano(83.6, 85.5, .55, 2.9, 0x6a706c, .02, 'telas'); e.reticula(83.6, 85.5, .55, 2.9, 3, [], 0x2f6d58, .04, .06)
  lonaFija(e, 77.05, 80.2, 2.86, 2.5, .6, 0xc43a3a, { faldon: .22 })
})

// --------------------------------------------------------------- acera este
// Casa gris de la esquina: tiendas pintadas, toldo rasgado y el mural.
const tiendasGrisesMonM = medido(0, 16.3, (e) => {
  const muro = 0xd8d4ca, azul = 0x3f5f96
  e.caja(0, 4.4, 4.5, 4.78, 0, .24, 0xb9ad99); e.caja(4.4, 8, 4.3, 4.62, -.35, .08, tinte(muro, .94)); e.caja(8, 11.8, 4.75, 5.0, -.4, .1, 0xb07a62); e.caja(11.8, 13.6, 4.4, 4.7, -.35, .06, tinte(muro, .92)); e.caja(13.6, 16.3, 4.75, 5.05, -.4, .1, 0xa89a86)
  e.pano(4.4, 8.2, .5, 4.3, 0xcdbf9f, .011); calvas(e, .2, 16, .6, 4.3, 46, 0xbcb09a); calvas(e, 10.3, 16.2, .6, 4, 22, 0xe9e7e0); e.zocalo(.5, 0xa79c8a, 'piedra', 0, 10.2); e.zocalo(.55, azul, 'mamposteria', 10.2, 16.3)
  e.puerta(.15, 1.35, 3.2, 0x4e2c28, { montante: .5 }); e.puerta(4.8, 6.15, 3.3, 0x6a2c2a, { montante: .55, y0: .1 }); e.puerta(8.5, 10.1, 3.1, 0x3a302b, { montante: .4 }); e.puerta(12.05, 13.5, 3.5, 0xd2cfc6, { montante: .5, marco: 0x9a958a })
  // Lona azul hecha jirones.
  e.caja(7.55, 10.35, 3.75, 4.12, .02, .12, 0x3f8fc0)
  e.fino(() => { const r = e.g.r; for (let i = 0; i < 14; i++) { const a = 7.6 + i * .2, l = 3 + .5 * r(), k = .16 + .3 * (i % 3) / 3; e.cara([[a, 3.75, .1], [a + .21, 3.75, .1], [a + .19 - .05 * r(), l + .1 * r(), k], [a + .04, l, k]], tinte(0x6fb0d0, .9 + .16 * r())) } })
  // Anuncios pintados, ya comidos por el sol, que no llegan a leerse.
  e.fino(() => {
    for (const [a, b, y, c] of [[6.4, 7.4, 3, 0x7a9a8c], [6.45, 7.6, 2.5, 0x9a8f7a], [6.45, 7.5, 2.1, 0x8a9a90], [6.45, 7.6, 1.7, 0xa39a86], [6.5, 7.4, 1.3, 0x8a9a90], [10.4, 11.2, 3.5, 0x6f8fa0], [10.4, 11.4, 2.9, 0x8aa07a], [11, 11.8, 2.2, 0x7a9a8c], [12.2, 13.8, 4.25, 0x8fa39a], [14.5, 15.6, 3.7, 0x7f93a8]]) e.garabato(a, b, y, c, .024)
    e.pano(7.75, 7.95, .8, 2.4, 0x8d8272, .024); e.g.ring(e.X(7.85), 2.55, .024, 0, 0, .1, 0x8d8272, 10)
  })
  e.vertical('PCG', 13.7, 1.2, 2.8, .24, 0x4f5f66, .03); e.caja(14.5, 14.66, .7, 5.4, .05, .18, 0x6a4334); e.medidor(15.05, 1.6)
  // Mural del recorrido reciente, en el lienzo ciego entre las dos puertas.
  e.pano(1.65, 4.6, .98, 3.05, 0x1e1f22, .026); e.pano(1.65, 4.6, .98, 1.5, 0xb82428, .03); e.texto('LA LUCHA', 1.75, 4.5, 2.45, .42, 0xeae6de, .034); e.texto('CONTINUA...', 1.75, 4.5, 1.25, .32, 0xf2ebe0, .036)
})
// Casona en ruina de los dos arcos con abanico de forja.
const ruinaArcosMonM = medido(28.8, 38.9, (e) => {
  const piedra = 0xc2b491, claro = 0xd2c6a6
  sillares(e, 28.8, 38.6, .3, 5, 0x9c8f70, { h: .42, l: .9, t: .026 }); calvas(e, 29, 38.6, .4, 5.3, 44, 0xb0a07c); calvas(e, 32.9, 34.2, .3, 2.6, 8, 0xa9a69e, .02)
  e.caja(28.8, 38.2, 5.44, 5.62, -.4, .24, 0xa8977a); for (const [a, b] of [[30, 32.2], [34.4, 36.4]]) e.caja(a, b, 5.12, 5.58, 0, .34, tinte(piedra, .92)); for (const s of [30.1, 32.1, 34.5, 36.3]) e.caja(s - .12, s + .12, 4.75, 5.2, 0, .2, piedra)
  // Borde derecho roto y arranque de un tercer arco.
  e.cara([[38.2, 5.6, .02], [38.9, 5.6, .02], [38.9, 3, .02], [38.55, 4.3, .02]], 0xa08a6c); calvas(e, 38, 38.9, 3.2, 5.4, 8, 0x8a745a, .03)
  for (const [m, zig] of [[31.85, 1], [35.3, 0]]) {
    e.arco(m - 1.03, m + 1.03, .1, 3.55, { arranque: 2.5, rim: zig ? .4 : .24, marco: claro, reja: null, fondo: 0x4a5a5c, d: .1 })
    e.vano('tablas', m - 1, m + 1, .1, 2.45, zig ? 0x55383a : 0x4d3a40, { hojas: 3 }); e.caja(m - 1.03, m + 1.03, 2.42, 2.55, 0, .1, 0x4a3530)
    e.fino(() => {
      const x = e.X(m)
      for (let k = 1; k < 9; k++) { const t = Math.PI * k / 9; e.g.line(x + Math.cos(t) * .3, 2.55 + Math.sin(t) * .3, x + Math.cos(t) * .98, 2.55 + Math.sin(t) * .96, .075, .045, 0x3f2f2a) }
      for (const r of [.3, .66]) e.g.ring(x, 2.55, .076, r, r, .035, 0x3f2f2a, 18)
      if (zig) for (let k = 0; k < 15; k++) { const t = Math.PI * (k + .5) / 15, u = t + .1; e.g.line(x + Math.cos(t) * 1.12, 2.5 + Math.sin(t) * 1.12, x + Math.cos(u) * 1.36, 2.5 + Math.sin(u) * 1.36, .108, .05, 0x8f8264) }
    })
    if (!zig) { e.caja(m - .28, m + .28, 3.75, 3.92, 0, .24, claro); e.caja(m - .2, m + .2, 3.92, 4.15, 0, .2, claro) }
  }
  e.puerta(37.45, 38.15, 2.55, 0x4f2f2c, { y0: .15 }); e.pano(38.2, 38.85, .3, 2.6, 0xe6e3da, .03); e.vertical('ODONTÓLO', 38.52, .55, 2.5, .2, 0xc0353c, .036); e.garabato(36.7, 37, 1, 0xc0353c)
  e.zocalo(.3, 0xa79a80, 'mamposteria'); e.medidor(29.75, 1.75); e.medidor(29.75, .65)
})
// Portón de chapa roja del solar que dejó la casa derruida.
const portonRojoMonM = medido(38.9, 43.4, (e) => {
  const rojo = 0xa8342f
  e.caja(39, 43.3, 0, 2.7, -.08, .02, rojo); e.caja(41.1, 41.2, 0, 2.95, 0, .08, tinte(rojo, .8)); for (const y of [.5, 2.3]) e.caja(38.95, 43.35, y, y + .07, 0, .06, tinte(rojo, .85))
  e.fino(() => { for (let s = 39.1; s < 43.3; s += .17) e.pano(s, s + .05, .05, 2.68, tinte(rojo, .82), .028); for (let s = 39.05; s < 43.3; s += .24) e.cara([[s - .025, 2.7, .03], [s + .025, 2.7, .03], [s, 2.95, .03], [s, 2.95, .03]], 0x5a2422) })
  // Cobertizo rosado del fondo del solar.
  e.caja(38.95, 43.35, 0, 3.6, -9, -6.5, 0xb9a58c); e.cara([[38.95, 3.6, -6.4], [43.35, 3.6, -6.4], [43.35, 4.5, -9], [38.95, 4.5, -9]], 0xc9645c); e.cara([[43.35, 4.5, -9], [43.35, 3.6, -9.1], [38.95, 3.6, -9.1], [38.95, 4.5, -9]], 0xb0564f)
  e.izquierda(38.95, 7, 0, (m) => { m.pano(0, 7, 0, 5.2, 0xb39c7c); m.trama(1, 6.5, .4, 4.6, tono(0xb5987a, 'ladrillo'), 'ladrillo', 1.6, 1.2) }); e.derecha(43.35, 7, 0, (m) => m.trama(0, 7, 0, 5.4, tono(0xb99a80, 'ladrillo'), 'ladrillo', 1.6, 1.2))
})
// Sastrería Colflor: revoque blanco caído a trozos.
const colflorMonM = medido(43.4, 54, (e) => {
  const cal = 0xe4e1d8
  e.caja(43.4, 54, 6.05, 6.24, -.4, .14, 0xa99878); e.caja(43.4, 54, 4.95, 5.08, 0, .16, 0xcfc8b8); for (const s of [43.75, 49.6]) e.caja(s, s + .5, 5.05, 6.3, 0, .16, 0xc9bfa6)
  e.pano(44.4, 54, 5.08, 6.05, cal); e.pano(47.6, 54, .5, 4.95, 0xdad6cb); calvas(e, 44, 53.8, 5.1, 6, 14, 0xb06a4a, .02); calvas(e, 43.5, 53.8, .3, 4.9, 40, 0xbdb29c, .018); calvas(e, 52.9, 54, 1, 3.4, 9, 0xa9a59b, .022)
  e.vano('porton', 45, 47.6, .12, 3.2, 0xa87c3e, { mont: .35, cuart: 4 }); e.persiana(48.45, 49.75, 2.85, 0x7a4a4a); e.pano(48.45, 49.75, 2.85, 3.35, 0x2c2624, .02)
  e.vano('tablas', 51, 53, .35, 2.6, 0x743a3a, { hojas: 3 }); e.pano(51, 53, 2.62, 3.4, 0x5f302f, .03); e.texto('SASTRERÍA', 51.1, 52.8, 3.02, .28, 0xcfc4b0, .04); e.texto('Colflor', 51.1, 52.6, 2.2, .46, blanco, .1)
  e.vertical('COLFLOR', 50.3, .8, 3.3, .26, 0xb9a58c, .03); e.fino(() => { e.pano(48.05, 48.3, .9, 2.9, 0xc6c4bc, .024); for (let y = 1; y < 2.9; y += .16) e.pano(48.08, 48.27, y, y + .05, 0x8a8f94, .028) })
  e.medidor(43.75, 1.55); e.medidor(44.05, .55); e.medidor(48.2, .45); e.zocalo(.25, 0x9c968a, 'liso')
})
// Esquina curva pintada con marcas de tocador.
const niveaMonM = medido(80, 88, (e) => {
  const crema = 0xd9cdb0, molde = 0xcabd9f, marron = 0x5a3530, azul = 0x1f3f86
  e.zocalo(.9, azul, 'liso', 81.1, 88); e.zocalo(.6, 0xc9b896, 'liso', 80, 81.1)
  e.caja(80, 88, 3.73, 3.87, 0, .1, molde); e.caja(80, 88, 7.14, 7.26, 0, .16, molde); e.caja(80, 88, 8.54, 8.7, -.3, .16, 0xe2d8c0); calvas(e, 80.2, 87.6, 3.95, 7, 14, 0xcbbd9c)
  for (const [a, b, n] of [[82.1, 84.2, 4], [85, 85.75, 2], [86.15, 86.95, 2]]) { e.ventana(a, b, 5.45, 6.75, marron, { hojas: n, cuadros: 3, tile: 'cortina' }); e.caja(a - .25, b + .25, 5.28, 5.42, 0, .2, 0xe2d8c0) }
  e.fino(() => { for (let y = 5.5; y < 6.75; y += .09) for (const [a, b] of [[81.2, 81.95], [84.35, 84.85]]) e.pano(a, b, y, y + .02, 0xb9ab8c, .014) })
  // Balcón redondeado de la esquina, visto de perfil.
  e.curva(87.6, 0, .85, 5, 175, 8, 4.75, 5.95, 0xd3c5a4); e.tapa(87.6, 0, .85, 5, 175, 8, 4.76, 0xb5a684); e.tapa(87.6, 0, .85, 5, 175, 8, 5.94, 0xe2d8c0); for (const y of [5.1, 5.5]) e.curva(87.6, 0, .87, 5, 175, 8, y, y + .05, molde)
  // Bajo comercial.
  e.pano(80, 81.1, .6, 3.7, 0x9a5250, .012); e.pano(81.25, 82, .6, 3.05, azul, .016); e.fino(() => e.marco(81.25, 82, .6, 3.05, .06, blanco, .03, true)); e.vertical('NIVEA', 81.62, .62, 3, .4, blanco, .024)
  e.tijera(82.25, 82.8, 2.85, 0xc9c6bc); e.persiana(82.8, 84.45, 2.85, 0x4f9fc0); e.texto('NIVEA', 83.4, 84.4, 2.4, .26, 0x22355f, .05); e.fino(() => { e.cara([[82.85, 1.1, .045], [83.6, 1.1, .045], [83.45, 2.3, .045], [82.95, 2.45, .045]], 0xc98f6e); e.cara([[82.85, 1.5, .047], [83.15, 1.3, .047], [83.2, 2.5, .047], [82.85, 2.55, .047]], 0x3a2622) })
  e.pano(84.5, 85.1, .9, 3, 0x3f74ac, .016); e.texto('NIVEA', 84.52, 85.08, 2.55, .16, blanco, .024); e.fino(() => e.pano(84.6, 85, 1, 1.9, 0xdfe6ea, .022, 'afiches'))
  e.persiana(85.25, 87, 2.85, 0xe3b52e, .92); e.texto('WELLA', 86.2, 86.95, 2.15, .22, 0xc0353c, .05); e.fino(() => { e.cara([[85.4, 1.1, .045], [86.4, 1.1, .045], [86.2, 2, .045], [85.6, 2.6, .045]], 0xe9d9a0); for (const [k, y] of [2.4, 2.48, 2.56].entries()) e.linea(86.25 + k * .05, y, 86.9, y + .03, .04, 0xc0353c, .05) })
  e.pano(87.1, 88, .92, 3.55, 0x7fb9d0, .016)
  for (const [t, y, c, h] of [['UNILEVER', 3.35, 0x2f5f9c, .16], ['SEDAL', 2.95, 0x23405f, .17], ['AXE', 2.55, 0x8f3038, .2], ['REXONA', 2.12, 0x23405f, .17], ['DOVE', 1.85, 0x23405f, .15], ['PEPSODENT', 1.5, 0x3a4f7a, .14], ['LUX', 1.18, 0xb08a3a, .18]]) e.texto(t, 87.14, 87.96, y, h, c, .024)
  for (const [a, b, c, t] of [[82, 84.6, 0xbfd3d6, 'OLA'], [84.8, 87.3, 0xcfe0b8, 'UNO']]) { e.cara([[a, 3.15, .55], [b, 3.15, .55], [b, 3.62, .04], [a, 3.62, .04]], c); e.cara([[a, 2.95, .55], [b, 2.95, .55], [b, 3.15, .55], [a, 3.15, .55]], tinte(c, .94)); e.texto(t, a + .7, b - .7, 3.05, .16, 0x2f4f8a, .57) }
  e.tubo(80.95, .3, 7, 0x6a3a34)
})

export const fachadasMontesJunin = { carusoMonM, botoneraMonM, philipsMonM, gradasTextilMonM, portalCruzMonM, milNovedadesMonM: estirado(milNovedadesMonM, nivelesNovedades), tiendasGrisesMonM, ruinaArcosMonM, portonRojoMonM, colflorMonM, niveaMonM }
