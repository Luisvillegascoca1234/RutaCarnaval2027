import { acero, hierro, medido, sombra, tinte } from './piezasAyacuchoMercado'
import { balcon, calvas, casonaOcre, chapas, cornisa, denticulos, lonaFija, mensula, recercado, sillares, trapecio, tono, calado } from './piezasMontesMercado'

// Presidente Montes entre Cochabamba y Ayacucho: la cara este de la manzana
// del Mercado Fermín López y, enfrente, de la casona ocre al edificio Cóndor.
// Abscisas de los alzados rectificados de agosto de 2015: en la acera oeste
// s=0 es la esquina de Ayacucho; en la este, la de Cochabamba.
const dorado = 0xb39a55, blanco = 0xf1f0ea

// ------------------------------------------------------------- acera oeste
// Costado de BancoSol: sigue la cornisa de la esquina de Ayacucho.
const bancoSolMonM = medido(0, 16.9, (e) => {
  const molde = 0xeed8a6, marron = 0x5a3226
  e.caja(0, 16.9, 9, 9.42, -.4, .02, 0xdcab62); e.caja(0, 16.9, 9.38, 9.52, -.46, .14, molde)
  e.caja(0, 16.9, 8.24, 8.46, 0, .28, molde); e.caja(0, 16.9, 7.98, 8.1, 0, .15, molde); e.caja(0, 16.9, 5.7, 5.8, 0, .08, 0xd2a25c)
  e.pano(0, 16.9, .04, .75, 0xc79a5c)
  for (const [a, b, y0, y1, n] of [[.25, 1.75, 5, 6.45, 4], [3.6, 5.75, 4.98, 6.4, 4], [10.3, 11.75, 4.6, 5.9, 3], [13.8, 15.4, 4.5, 5.8, 3]]) {
    e.ventana(a, b, y0, y1, marron, { hojas: n, cuadros: 3, tile: 'cortina' }); e.caja(a - .2, b + .25, y0 - .14, y0 - .02, 0, .2, molde); e.pano(a - .1, b + .1, y1, y1 + .16, 0xc08f4e, .02)
  }
  // Ventanas bajas con reja blanca de dibujo geométrico.
  for (const [a, b] of [[.25, 1.75], [3.55, 5.75], [10.15, 11.45]]) {
    e.ventana(a, b, .75, 2.95, 0xd9d8d2, { tile: 'visillo', hojas: 3 }); e.caja(a - .08, b + .08, .6, .72, 0, .12, 0x8a5a44)
    e.fino(() => {
      const n = Math.round((b - a) / .5), w = (b - a) / n
      for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const s = a + i * w, y = .78 + j * .54; e.linea(s, y, s + w, y + .54, .028, blanco, .15); e.linea(s + w, y, s, y + .54, .028, blanco, .15) }
      for (let i = 0; i <= n; i++) e.pano(a + i * w - .014, a + i * w + .014, .75, 2.95, blanco, .148)
    })
  }
  e.caja(.15, 5.2, 3.5, 4.86, 0, .22, 0x1f4f9e)
  e.fino(() => { e.g.ring(e.X(3.35), 4.3, .235, 0, 0, .42, 0xe0492e, 18); e.texto('BancoSol', .3, 2.3, 4.15, .5, blanco, .235); e.texto('BancoSol', 2.45, 4.25, 3.86, .34, blanco, .245) })
  e.tubo(2.75, .5, 7.9, 0xd2b98e); e.tubo(16.75, 1.6, 7.3, 0x7b6a55, .06); e.medidor(16.45, 1.5)
  e.garabato(6.6, 8.7, 1.75, 0xd6b52e); e.garabato(6.8, 8.4, 1.3, 0xd6b52e)
})

// Taller de sastrería Modas Henry, casa encalada de dos cuerpos.
const henryMonM = medido(19.3, 31, (e) => {
  const cemento = 0xa9a398, azul = 0x2f4f8c
  e.caja(19.3, 26.1, 8.8, 9.05, -.4, .06, 0xb9b2a4); e.caja(26.1, 31, 8.72, 8.84, -.4, .08, 0xbdb7aa); e.pano(26.06, 26.12, 0, 8.8, 0x8f897d, .014)
  e.pano(19.3, 31, .04, .65, 0x8f8b82); calvas(e, 19.3, 26, .7, 8.6, 30, cemento); calvas(e, 26.2, 31, .7, 8.5, 26, 0xc9c5ba); calvas(e, 19.3, 26, 6.8, 8.7, 9, 0xb0a794)
  for (const [a, b, y0, y1, c, n] of [[22.4, 23.3, 5, 6.4, 0x55301f, 2], [25.15, 26.05, 4.95, 6.3, 0x55301f, 2], [27.55, 28.5, 4.75, 6.4, azul, 2]]) { e.ventana(a, b, y0, y1, c, { hojas: n, cuadros: 3, tile: 'visillo' }); e.caja(a - .1, b + .1, y0 - .1, y0, 0, .12, 0x8a6a58) }
  // Puerta alta sobre gradas, con el armazón del toldo recogido.
  e.pano(21.9, 23.6, .04, 3.4, cemento, .012); e.caja(21.85, 23.65, 0, .3, 0, .5, 0x9b968c); e.caja(21.95, 23.55, .3, .6, 0, .34, 0xa29d93); e.caja(22.05, 23.45, .6, .88, 0, .18, 0xa9a49a)
  e.puerta(22.1, 23.4, 3.1, 0xb98a42, { y0: .9, montante: .32, marco: 0x7a5a30 })
  e.caja(20.9, 23.9, 3.42, 3.54, .02, .3, 0xb5633f); for (const s of [21, 23.8]) e.caja(s - .04, s + .04, 2.1, 3.42, .02, .08, hierro)
  e.puerta(24.85, 25.7, 3.05, 0x5b2f2a, { y0: .1, montante: .3 }); e.medidor(26.3, 1.05)
  // Tienda con la cortina azul a medio bajar y la puerta de vidrio.
  e.pano(27, 28.75, .04, 2.9, 0x23201f, .012); e.persiana(27, 28.75, 2.9, azul, 2.05); e.puerta(27.35, 28.4, 2, 0xa8713d, { tile: 'ropa', hojas: 1 }); e.pano(27.5, 28.25, .45, 1.8, 0x55666a, .07, 'cristal')
  e.rotulo(27, 29, 3.3, 4.28, 0x1f6a4a, [['SASTRERÍA MODAS', .1, blanco, .4], ['Henry', .32, 0xe8dc6a, .13], ['CALIDAD, ESMERO Y PUNTUALIDAD', .07, blanco, -.1], ['ALTA COSTURA PARA AMBOS SEXOS', .08, blanco, -.2], ['Don Costo', .1, 0xbfe0c8, -.34]], .07)
  e.banderola(28.05, 4.9, 8.1, .3, 1.15, 0x2f6a50, [['HENRY', .4, 0xe8dc6a]], { vertical: true, marco: 0x9fb4bf })
  e.tubo(25.9, 2, 7, 0xcfcabd, .07); e.garabato(29.2, 30.6, 1.2, 0x9c98a0); e.garabato(29.4, 30.2, 2.7, 0xb7b1a5)
})

// Muro de ladrillo del templo: machones y zunchos de hormigón y dos
// vitrales de medio punto con la cruz.
const temploMonM = medido(31, 38.7, (e) => {
  const horm = 0x9a9387
  e.trama(31, 38.7, .04, 6.45, tono(0x9f7e6a, 'ladrillo'), 'ladrillo', 1.25, .95); e.trama(31, 38.7, 6.55, 8.4, tono(0xb87660, 'ladrillo'), 'ladrillo', 2, 1.7, .014)
  for (const s of [31.3, 34.95, 38.45]) e.caja(s - .16, s + .16, 0, 8.4, 0, .05, horm)
  for (const y of [3, 6.42]) e.caja(31, 38.7, y, y + .2, 0, .05, horm)
  e.caja(31, 38.7, 8.34, 8.46, -.3, .06, 0x8f887c); e.pano(31, 38.7, .04, .5, 0x8a8074, .02)
  e.trama(36.35, 36.8, 3.3, 5.6, tono(0xb87660, 'ladrillo'), 'ladrillo', 1.6, 1.3, .02)
  for (const [a, b] of [[33, 33.95], [36.8, 37.7]]) {
    const m = (a + b) / 2
    e.arco(a, b, 3.4, 5.8, { arranque: 5.32, rim: .07, marco: 0x8c7a6b, reja: null, fondo: 0x4c6a78, tile: 'cristal', d: .06 })
    e.cara([[a + .02, 3.42, .045], [m - .1, 3.42, .045], [m - .06, 4.6, .045], [a + .02, 4.2, .045]], 0xa04a33); e.cara([[m + .1, 3.42, .045], [b - .02, 3.42, .045], [b - .02, 4.2, .045], [m + .06, 4.6, .045]], 0xa04a33)
    e.pano(m - .07, m + .07, 3.42, 5.55, 0x1d1b1f, .05); e.pano(a + .12, b - .12, 4.85, 5, 0x1d1b1f, .052)
    e.fino(() => { for (let i = 1; i < 6; i++) e.linea(m, 4.7, a + (b - a) * i / 6, 3.42, .022, 0x5a2a22, .056); for (const y of [3.9, 4.4, 5.3]) e.pano(a, b, y - .012, y + .012, 0x5a2a22, .056) })
  }
  e.fino(() => { e.pano(35, 35.24, 6.7, 8, 0x8a6a4c, .07); for (const s of [31.4, 32.1]) e.linea(s, 7.6, s + .7, 6.8, .1, 0x9b7d5c, .12) })
  e.tubo(37.95, 3, 6.2, 0x3a3a3c, .06)
})

// Villtex: tres plantas pardas y el bajo pintado con olas verdes y blancas.
const villtexMonM = medido(42.8, 48.8, (e) => {
  const verde = 0x7fb356, claro = 0xdfe3dd, crema = 0xd8c9ae
  e.caja(42.8, 48.8, 9.86, 10, -.3, .1, 0x9d8a74); e.caja(42.8, 48.8, 8.95, 9.02, 0, .05, 0x7a6552)
  // Olas: la línea del verde y la del zócalo ondulan al revés.
  const n = 12, ola = (s, f, k) => Math.sin((s - 42.8) * 1.05 + f) * k, paso = 6 / n
  for (let i = 0; i < n; i++) {
    const a = 42.8 + i * paso, b = a + paso
    e.cara([[a, .04, .014], [b, .04, .014], [b, 4.15 + ola(b, 2.2, .16), .014], [a, 4.15 + ola(a, 2.2, .16), .014]], verde)
    e.cara([[a, .55 + ola(a, 0, .22), .02], [b, .55 + ola(b, 0, .22), .02], [b, 2.35 + ola(b, 1.4, .24), .02], [a, 2.35 + ola(a, 1.4, .24), .02]], claro)
    e.cara([[a, 4.15 + ola(a, 2.2, .16), .02], [b, 4.15 + ola(b, 2.2, .16), .02], [b, 4.24 + ola(b, 2.2, .16), .02], [a, 4.24 + ola(a, 2.2, .16), .02]], 0xc9cdb8)
  }
  for (const [a, b, y0, y1, c, m] of [[44.3, 46.4, 7.4, 8.45, crema, 4], [47.35, 48.35, 7.1, 8.1, 0x3a2f2a, 2], [44.3, 46.3, 4.62, 5.62, 0xb79a72, 3], [47.25, 48.25, 4.45, 5.45, 0x3a2f2a, 2]]) recercado(e, a, b, y0, y1, c, crema, { t: .08, d: .1, hojas: m, tile: 'visillo' })
  e.persiana(44.2, 46.3, 3, dorado, 2.75); e.tienda(44.6, 45.9, 2.7, hierro, 'telas'); for (const [a, b] of [[44.2, 44.6], [45.9, 46.3]]) e.tijera(a, b, 2.7, dorado)
  e.puerta(47.2, 48.2, 2.75, 0xb9823f, { montante: .45 })
  e.rotulo(43.45, 46.4, 3.12, 3.95, 0xdfe2df, [], .5); e.texto('Villtex', 44.4, 46.3, 3.6, .36, 0x2f5f9c, .515); e.texto('TEXTILES', 44.7, 46, 3.26, .1, 0x3a3f46, .515)
  e.fino(() => { e.cara([[43.55, 3.8, .515], [43.72, 3.8, .515], [44, 3.3, .515], [43.88, 3.3, .515]], 0x2f5f9c); e.cara([[43.95, 3.45, .515], [44.02, 3.32, .515], [44.35, 3.78, .515], [44.2, 3.78, .515]], 0x6fa3c9) })
  lonaFija(e, 43.3, 46.6, 4.3, 4.02, .62, 0xc9a64a, { faldon: .1 })
  e.tubo(43.7, 4.2, 9.8, 0xc7a236); e.medidor(43.55, 1.7)
  e.fino(() => { for (const y of [.35, .8, 1.25]) e.caja(43, 44.1, y, y + .04, .3, .34, 0x6a4a3c); for (const s of [43, 44.1]) e.caja(s - .02, s + .02, 0, 1.3, .3, .34, 0x6a4a3c) })
})

// Galería Concord: cinco plantas de miradores trapeciales sobre un portal de
// bóveda con dos columnas; junto a ella, la grieta de la obra sin rematar.
const concordMonM = medido(48.8, 59.5, (e) => {
  const horm = 0x978f83, lad = 0xc06a4c, claro = 0xd8d2c2, vid = 0x3c4a66, H = 19.6
  e.trama(51, 59.5, 7.7, H, tono(0xb9785f, 'ladrillo'), 'ladrillo', 2, 1.6); e.pano(48.8, 59.5, .04, 7.7, 0xa3998a)
  // Pilar y hueco sin cerrar.
  e.pano(49.5, 51, 4.6, H, sombra, .012); e.caja(48.8, 49.45, 0, H + .3, 0, .3, horm); e.caja(50.9, 51.2, 0, H, 0, .12, 0x857d70)
  e.ventana(49.5, 50.85, 2, 4.4, 0x55524c, { tile: 'cristal', reja: 0x3a3936 }); e.medidor(49.7, 1.65)
  for (let j = 0; j < 5; j++) {
    const y = 5.35 + j * 2.86, bruto = j < 2, c = bruto ? 0xa89f90 : lad
    for (const [a, b] of [[51.25, 54], [57, 59.45]]) trapecio(e, a, b, .62, .02, .85, y - .72, y + 1.95, c, (m, p, q, i) => {
      m.pano(p + (i ? .04 : 0), q - .04, y + .05, y + 1.72, j ? vid : 0x9fb0b0, .02, j ? 'espejo' : 'cristal')
      if (!bruto) m.trama(p, q, y - .7, y - .04, tono(0xb9785f, 'ladrillo'), 'ladrillo', 1.8, 1.1, .012)
      m.pano(p, q, y - .1, y + .04, claro, .03); m.pano(p, q, y + 1.74, y + 1.9, bruto ? horm : claro, .03)
      m.fino(() => { for (const s of i === 1 ? [p, (p + q) / 2, q] : [q]) m.pano(s - .03, s + .03, y, y + 1.75, j ? 0x2b2f38 : claro, .035) })
    })
    e.caja(54.05, 56.95, y - .5, y - .35, 0, .3, claro)
    e.ventana(54.3, 56.7, y - .2, y + 1.75, j ? 0x2b2f38 : claro, { tile: j ? 'espejo' : 'cristal', hojas: 3, d: .05 })
  }
  // Cornisa quebrada y coronación sobre cada mirador.
  e.caja(51, 59.5, 19.25, 19.75, -.4, .35, lad); e.caja(51, 59.5, 19.7, 19.86, -.45, .5, claro)
  for (const [a, b] of [[51.4, 53.9], [57.1, 59.4]]) { e.caja(a, b, 19.1, 19.9, 0, .95, lad); e.caja(a - .06, b + .06, 19.88, 20.1, -.2, 1.05, 0xb98a5e) }
  // Portal: columnas adosadas y bóveda de cañón.
  e.caja(51.2, 54, 4.15, 4.35, 0, .3, claro); e.caja(57, 59.4, 4.45, 4.62, 0, .3, claro); e.pano(51.4, 53.9, 3.35, 4.1, 0xb9c4c2, .02, 'cristal')
  for (const s of [54.35, 56.75]) {
    const x = e.X(s)
    e.base(() => { e.g.round(x, .55, 2.95, .4, .17, 0x8f8f90, .15, 10); e.g.box(x, .28, .36, .46, .56, .5, 0xa39d90); e.g.box(x, 3.03, .4, .46, .18, .44, claro) })
  }
  const X0 = e.X(55.55), R = e.X(56.95) - X0
  e.base(() => {
    e.g.arch(X0, 3.12, .95, R - .2, 1.02, .24, claro, 0x7f8f8a, 14, .8)
    for (let i = 0; i < 12; i++) { const p = (k) => [X0 + Math.cos(Math.PI * k / 12) * (R + .04), 3.12 + Math.sin(Math.PI * k / 12) * 1.26]; const [a, y] = p(i), [b, z] = p(i + 1); e.g.quad([a, y, .95], [a, y, 0], [b, z, 0], [b, z, .95], 0xb7b1a3) }
  })
  e.pano(54.55, 56.55, .04, 3.1, 0x37322c, .02); e.pano(55, 56.1, .1, 2.6, 0x6a6a58, .03, 'espejo')
  for (const [a, b] of [[51.25, 52.55], [52.7, 53.95], [54.55, 55], [56.1, 56.55]]) e.tijera(a, b, 2.75, dorado)
  e.persiana(57.15, 59.1, 2.75, 0xc9c6bb, 2.5); e.tienda(57.5, 58.75, 2.45, hierro, 'ferreteria'); for (const [a, b] of [[57.15, 57.5], [58.75, 59.1]]) e.tijera(a, b, 2.45, dorado)
  e.rotulo(57.35, 59.25, 3.2, 4.35, 0x2f6fb4, [['COMERCIAL', .16, 0xd9462e, .4], ['LIGHT', .3, 0xe06a3a, .12], ['BRIDGE', .3, 0x23406a, -.18], ['LÁMPARAS', .1, blanco, -.45]], .1)
  e.banderola(55.35, 5.1, 10.9, 1, 1.85, 0xece9ea, [['CONCORD', .62, 0xb8357c]], { vertical: true, marco: 0xb9b5b5 })
  e.fino(() => { for (const k of [-1, 1]) e.g.label('GALERÍA', e.X(55.35) + k * .09, 10.72, 1.42, .74, .16, 0xc23a52, -k * Math.PI / 2) })
})

// Casona de Iluminaciones Anviled: sillares crema, ventanas francesas y
// balcones blancos. Conserva la altura de su costado de Cochabamba.
const anviledMonM = medido(59.5, 84.3, (e) => {
  const claro = 0xf3eee0, blancoV = 0xf0f0ec, pardo = 0x4c2a27, y0 = 4.1, y1 = 6.42
  e.zocalo(1.2, 0x7f7a72, 'liso'); e.caja(59.5, 84.3, 3.62, 3.76, 0, .1, claro)
  cornisa(e, 59.5, 84.3, 7.35, 7.8, .5, claro); e.caja(59.5, 84.3, 7.05, 7.16, 0, .12, claro); denticulos(e, 59.5, 84.3, 7.2, .14, .16, claro, .42)
  sillares(e, 59.5, 84.3, 1.24, 3.62, 0xdcd2b6, { h: .6, l: 1.35, t: .022 }); sillares(e, 59.5, 84.3, 3.8, 7.05, 0xe2d9c0, { h: .65, l: 1.5, t: .018 })
  const altos = [[61.1, 0], [63.4, 1], [67.85, 0], [71, 1], [74.1, 0], [77.5, 1], [81.7, 0]]
  for (const [s, saliente] of altos) {
    e.ventana(s - .47, s + .47, y0, y1, blancoV, { tile: 'cristal', cuadros: 5 }); e.marco(s - .47, s + .47, y0, y1, .1, claro, .08); e.pano(s - .5, s + .5, y0, y0 + .55, blancoV, .13)
    for (const k of [-1, 1]) { e.caja(s + k * .72 - .13, s + k * .72 + .13, 4.3, 6.75, 0, .07, claro); mensula(e, s + k * .72, 7.36, .62, .4, .22, claro) }
    if (saliente) { balcon(e, s - .98, s + .98, 4, .72, { losa: claro, baranda: blancoV, alto: .95 }); for (const k of [-1, 1]) mensula(e, s + k * .7, 3.94, .36, .5, .2, claro) }
    else { e.caja(s - .85, s + .85, 3.86, 4.02, 0, .26, claro); for (const k of [-1, 1]) mensula(e, s + k * .62, 3.88, .26, .2, .16, claro); e.baranda(s - .5, s + .5, y0, .24, .72, blancoV) }
  }
  e.puerta(60.35, 61.35, 3.2, pardo, { montante: .5, y0: .12 }); e.puerta(62.6, 64, 3.2, pardo, { montante: .85, y0: .12 })
  e.puerta(70.05, 71.6, 3.25, pardo, { montante: .5, y0: .25 }); e.caja(69.95, 71.7, .02, .24, 0, .3, 0x9d978b)
  for (const [a, b] of [[67, 68.4], [73.4, 74.8], [81, 82.25]]) { e.vano('tablas', a, b, 1.35, 3.2, pardo); e.fino(() => e.caja(a - .12, b + .12, 1.85, 1.93, .06, .12, 0x2b2320)); e.caja(a - .08, b + .08, 1.22, 1.35, 0, .14, 0xbab3a3) }
  e.tijera(76.8, 78.15, 3.2, 0x4a2c28)
  e.rotulo(62.62, 63.98, 2.42, 2.98, 0xb5262b, [['Sweet Passion', .2, blanco, .08], ['PERFUMERÍA', .07, blanco, -.12]], .09)
  for (const s of [60, 69.25, 79.95]) e.tubo(s, .8, 7.3, 0xe6e6e2)
  // Rótulo que lucía en la esquina en el recorrido reciente.
  e.rotulo(78.4, 84.1, 3.2, 3.95, 0x2a63a8, [['ILUMINACIONES ANVILED', .38, blanco]], .3)
  e.garabato(66, 68.4, .85); e.garabato(73.6, 75.6, .95); e.garabato(71.8, 73, 1, 0x4a5a60); e.garabato(64.6, 65.6, .8, 0x9a3a3a)
})

// --------------------------------------------------------------- acera este
const letrasOcre = (e, s0, s1, y0, y1, d) => {
  const L = (s1 - s0) / 8, t = (txt, k, w, y, h, c) => e.texto(txt, s0 + k * L, s0 + (k + w) * L, y, h, c, d + .014)
  e.fino(() => {
    e.pano(s0 + 1.1 * L, s0 + 2.1 * L, y0 + .35, y1 - .15, 0x1d3f7a, d + .01); e.g.ring(e.X(s0 + 1.6 * L), (y0 + y1) / 2 + .1, d + .014, 0, 0, .3, blanco, 16)
  })
  t('hp', 1.3, .6, (y0 + y1) / 2 + .1, .4, 0x1d3f7a); t('EPSON', 2.4, 1.1, y1 - .32, .28, 0x20304f); t('SONY', 2.4, 1.1, y1 - .72, .28, 0xb8433f)
  t('SAMSUNG', 4, 1.2, y1 - .38, .2, blanco); t('Canon', 5.3, 1, y1 - .38, .3, 0xc0473d); t('COMPAQ', 6.4, 1.1, y1 - .85, .18, 0xb8433f)
  e.fino(() => { e.g.ring(e.X(s0 + 6.95 * L), y1 - .38, d + .014, .13, .13, .09, 0xb8433f, 14) })
}
// Casona ocre de la esquina, por el lado de Montes.
const casonaOcreMonM = medido(2.75, 14.4, (e) => {
  const marron = 0x6b4537
  casonaOcre(e, { a: 2.75, b: 14.4, cara: 'izquierda', liso: [2.75, 5.6], ejes: [[7.65, 1.2, 1], [10.4, .85, 0], [12.7, 1.15, 1]], mensulas: [6.1, 9.25, 11.45, 14.05] })
  e.rotulo(2.95, 3.7, 2.5, 2.92, 0x2f6fa8, [['CALLE', .09, blanco, .11], ['PDTE. MONTES', .1, blanco, -.06]], .13); e.fino(() => { e.pano(3.78, 4.6, 2.55, 2.85, 0xe0bd3a, .125); e.linea(3.9, 2.7, 4.45, 2.7, .07, 0x26282c, .13) })
  e.caja(4.75, 5.55, .02, 2.15, 0, .42, 0x9b9b96); e.fino(() => { for (const y of [.5, 1.05, 1.6]) e.pano(4.95, 5.35, y - .2, y + .2, 0xb9c27a, .43, 'afiches') })
  for (const [a, b, y] of [[6.6, 8, 2.95], [10.15, 11.2, 2.9]]) { e.persiana(a, b, y, marron); e.caja(a - .12, b + .12, y, y + .22, 0, .1, 0xd8b568) }
  e.persiana(12.95, 14.1, 2.9, marron, 1.05)
  e.caja(5.95, 13.95, 3.3, 4.42, 0, .72, 0x2a86b8); letrasOcre(e, 5.95, 13.95, 3.3, 4.42, .72)
  e.fino(() => { for (const s of [7, 8.8, 11, 13]) e.linea(s, 3.3, s, 3.05, .05, 0x55585a, .4); })
  e.tubo(13.85, 4.5, 7.8, 0xb9803c); e.medidor(9.35, 2.4)
})

// Su chaflán a Cochabamba: portón de tablas y balcón al centro.
const chaflanOcreMonM = medido(0, 2.95, (e) => {
  casonaOcre(e, { a: 0, b: 2.95, cara: 'chaflan', liso: [0, 2.95], ejes: [], mensulas: [], labrado: false, portal: [.6, 2.32, 2.95] })
  e.puerta(.72, 2.2, 2.9, 0xb28a55, { montante: .5, marco: 0x6a4a2c })
  recercado(e, .92, 2.02, 4.75, 7, 0xb9803c, 0xe0d6c4, { t: .16, cuadros: 4, tile: 'cristal' })
  balcon(e, .4, 2.55, 4.5, .68, { losa: 0xe6e1d5, baranda: 0xcdb98c, alto: .92 })
})
// Chaflán de la casona de Anviled hacia Cochabamba: puerta y balcón blanco.
const chaflanAnviledMonM = medido(0, 2.1, (e) => {
  const claro = 0xf3eee0, blancoV = 0xf0f0ec, pardo = 0x4c2a27
  e.zocalo(1.2, 0x7f7a72, 'liso'); e.caja(-.04, 2.14, 3.62, 3.76, 0, .1, claro)
  for (const [i, v] of [.167, .333, .5].entries()) e.caja(-v * .41, 2.1 + v * .41, 7.35 + i * .15, 7.5 + i * .15, 0, v, tinte(claro, .9 + i * .05)); e.caja(-.05, 2.15, 7.05, 7.16, 0, .12, claro); denticulos(e, 0, 2.1, 7.2, .14, .16, claro, .42)
  sillares(e, 0, 2.1, 3.8, 7.05, 0xe2d9c0, { h: .65, l: 1.5, t: .018 })
  e.ventana(.58, 1.52, 4.1, 6.42, blancoV, { tile: 'cristal', cuadros: 5 }); e.marco(.58, 1.52, 4.1, 6.42, .1, claro, .08); e.pano(.55, 1.55, 4.1, 4.65, blancoV, .13)
  for (const s of [.33, 1.77]) { e.caja(s - .13, s + .13, 4.3, 6.75, 0, .07, claro); mensula(e, s, 7.36, .62, .4, .22, claro); mensula(e, s, 3.94, .36, .5, .2, claro) }
  balcon(e, .08, 2.02, 4, .72, { losa: claro, baranda: blancoV, alto: .95 })
  e.puerta(.45, 1.65, 3.1, pardo, { montante: .35, y0: .3 }); e.caja(.3, 1.8, .02, .28, 0, .36, 0x9d978b)
})

// Edificio en obra: diez forjados sin cerrar, petos de ladrillo y la valla de
// calamina empapelada.
const obraMonM = medido(14.4, 26.1, (e) => {
  const horm = 0xa8a195, lad = 0xc57858, H = 28.4, fondo = 9
  e.caja(14.5, 26, -.4, H - .4, -fondo, -2, 0xa86a52)
  e.izquierda(14.5, fondo, -1, (m) => { m.trama(0, fondo - 1, 8.5, H - .4, tono(0xbf8068, 'ladrillo'), 'ladrillo', 2.1, 2.1); for (let j = 2; j < 10; j++) m.pano(0, fondo - 1, 3.2 + j * 2.7, 3.45 + j * 2.7, horm, .02) })
  e.derecha(26, fondo, -1, (m) => { m.trama(1, fondo, 8.5, H - .4, tono(0xbf8068, 'ladrillo'), 'ladrillo', 2.1, 2.1); for (let j = 2; j < 10; j++) m.pano(1, fondo, 3.2 + j * 2.7, 3.45 + j * 2.7, horm, .02) })
  const cuerpos = [[14.45, 17.6, .55], [17.6, 20.5, .95], [20.5, 26.05, .7]]
  for (let j = 0; j < 10; j++) {
    const y = 3.2 + j * 2.7
    e.pano(14.5, 26, y - 2.45, y, j ? 0x3a332d : 0x2a2623, -1.9)
    cuerpos.forEach(([a, b, d], i) => {
      const v = j ? d : .05
      e.caja(a, b, y, y + .32, -2, v, tinte(horm, .94 + .05 * ((i + j) % 3)))
      if (j < 9 && (j > 1 || i)) { e.caja(a + .08, b - .08, y + .32, y + (j > 4 ? 1.35 : i === 1 ? 1.2 : .72), v - .16, v - .02, lad); e.trama(a + .08, b - .08, y + .32, y + (j > 4 ? 1.35 : i === 1 ? 1.2 : .72), tono(0xc47f62, 'ladrillo'), 'ladrillo', 1.8, 1.2, v - .012) }
    })
    if (j < 9) for (const s of [14.7, 17.6, 20.5, 25.8]) e.caja(s - .14, s + .14, y + .3, y + 2.7, -.45, -.15, horm)
    if (j > 1 && j < 9) e.caja(17.5, 17.62, y + .3, y + 2.7, -1.9, .5, 0xb9694c)
  }
  for (const s of [14.7, 17.6, 20.5, 25.8]) e.caja(s - .16, s + .16, 0, 3.2, -.45, -.12, horm)
  e.caja(14.45, 26.05, H - .1, H, -fondo, .5, horm)
  chapas(e, 14.4, 26.1, 2.95, 0xa3a7a4, .12)
  e.fino(() => { for (const [a, b, y0, y1, c] of [[15.5, 16, .1, .75, 0x3a6fa8], [18.1, 18.6, .15, .75, 0xc0503f], [23.2, 23.9, 1.4, 2.6, 0x5f93b8], [21, 21.6, 1.5, 2.3, 0x9a8aa8], [24.6, 25.4, .6, 1.5, 0xb54a3a]]) e.pano(a, b, y0, y1, c, .15, 'afiches') })
  e.texto('REQUIERO MAESTROS', 17.9, 20.2, 8.84, .17, 0xe9e7e0, .97); e.texto('ENCOFRADORES', 18.4, 20, 8.67, .14, 0xe9e7e0, .97)
  e.pano(15.2, 16.5, 4.05, 5.3, 0x3f5f86, -.1)
})

// Tres plantas de paneles acanalados blancos entre pilastras verdes.
const panelesVerdesMonM = medido(26.1, 35.9, (e) => {
  const verde = 0x2c6a52, blancoP = 0xece4da, gris = 0xb9bdb9
  e.caja(26.1, 35.9, 9.1, 9.24, -.3, .14, 0xcfc7b8); for (const [a, b] of [[26.1, 26.62], [28.98, 29.5], [31.95, 32.45], [35.38, 35.9]]) e.caja(a, b, 3.1, 9.12, 0, .16, verde)
  for (const [a, b, n] of [[26.62, 28.98, 5], [29.5, 31.95, 5], [32.45, 35.38, 6]]) {
    for (const [y0, y1] of [[4.22, 5.55], [6.75, 8.02]]) { e.ventana(a + .1, b - .05, y0, y1, gris, { tile: 'cortina', hojas: n, d: .03 }); e.caja(a, b, y0 - .13, y0 - .02, 0, .13, blancoP) }
    e.fino(() => { const m = Math.round((b - a) / .22); for (let i = 1; i < m; i++) for (const [y0, y1] of [[3.15, 4.05], [5.66, 6.6], [8.12, 9.05]]) e.pano(a + (b - a) * i / m - .014, a + (b - a) * i / m + .014, y0, y1, 0xb7aea2, .014) })
  }
  e.caja(26.1, 35.9, 2.9, 3.06, 0, .62, 0xbfc4c4); e.pano(26.1, 35.9, .04, 2.9, 0xdcd6ca)
  e.tijera(26.35, 29.1, 2.7, dorado); e.persiana(29.6, 32.95, 2.75, dorado); e.tijera(33.5, 35.75, 2.75, dorado)
  e.fino(() => { e.linea(31, 6.4, 31.05, 8.6, .04, 0x3a3a3a, .5); e.g.flag(e.X(30.75), 6.75, .5, .32, 1, [0x1e7d4b, 0xf2c230, 0xc22b32]) })
  e.medidor(33.15, 1.2)
})

// Casa del mirador rojo corrido: iluminación e importaciones Yuko.
const miradorRojoMonM = medido(35.9, 46.5, (e) => {
  const rojo = 0xa8443a, rosa = 0xd9a0a6, v = .62
  // Último piso retirado, con techo de calamina.
  e.caja(36, 46.4, 8, 10.1, -6.2, -1.7, 0xbd4a30); e.caja(35.9, 46.5, 10.05, 10.22, -6.4, -1.1, 0xb9bdba); e.pano(37, 38.4, 8.2, 9.7, 0x55302a, -1.68); e.pano(40.5, 43, 8.3, 9.6, 0xd9b04e, -1.68); e.caja(43.8, 46.4, 10.2, 10.75, -6, -1.6, 0xbd4a30)
  e.caja(35.9, 46.5, 7.18, 7.85, 0, v + .06, 0xb03f34); e.caja(35.9, 46.5, 7.85, 8.02, -.2, v + .16, 0xd9dcdb)
  e.baranda(36, 46.4, 8.02, v - .02, 1.1, rosa); e.fino(() => { for (let s = 36.1; s < 46.2; s += .5) { e.linea(s, 8.1, s + .5, 9.05, .02, rosa, v); e.linea(s + .5, 8.1, s, 9.05, .02, rosa, v) } })
  e.caja(35.9, 46.5, 4.42, 4.62, 0, v + .1, rojo); e.caja(36.1, 46.4, 4.62, 7.18, 0, v - .04, 0x5a5550)
  e.pano(36.1, 46.4, 4.64, 7.18, 0xc6cfcc, v - .02, 'cristal'); e.reticula(36.1, 46.4, 4.64, 7.18, 14, [5.35, 6.35], rojo, v, .07)
  e.caja(36.05, 36.12, 4.62, 7.18, 0, v, rojo); e.caja(46.38, 46.45, 4.62, 7.18, 0, v, rojo)
  e.caja(35.9, 46.5, 3.0, 3.22, 0, .58, rojo); e.pano(35.9, 46.5, 3.22, 3.5, 0xe6d9bd); e.zocalo(.75, 0xaaa394, 'piedra')
  for (const [a, b, y] of [[37, 38.4, 2.45], [43.2, 44.8, 2.55]]) { e.pano(a - .16, b + .16, .04, y + .18, 0xe9e4d6); e.puerta(a, b, y, 0x7a2f2b) }
  e.persiana(44.85, 45.2, 2.55, 0x3f4a42); e.vano('tablas', 45.75, 46.3, .7, 2.6, 0x7a2f2b)
  e.pano(39.3, 41.35, .04, 1.95, 0x231c1a, .014); e.tienda(39.9, 41.3, 1.95, 0x8a8a86, 'ferreteria')
  e.rotulo(38.65, 42.6, 1.92, 2.92, 0x1c3f86, [['YUKO', .34, 0xe6c03a, .24, .2], ['ILUMINACIONES E IMPORTACIONES', .13, blanco, -.02, .1]], .5)
  e.fino(() => { for (const [k, c] of [0xe0a03c, 0xdfe6ee, 0xdfe6ee, 0xd9d38a, 0xc9d8e2].entries()) e.g.ring(e.X(39 + k * .52), 2.16, .515, 0, 0, .13, c, 10); for (const s of [42.05, 42.38]) e.pano(s - .13, s + .13, 2.02, 2.75, 0x5a3a30, .516); e.g.round(e.X(42), 1.45, 1.8, .4, .12, 0xc4302b, .12, 8) })
  e.banderola(43.55, 3.95, 5.35, .7, 1.5, blanco, [['MERCADO', .2, 0x2c2e34, .35]], { marco: 0x6f665a })
})

// Casa Social del Magisterio Urbano de Oruro, con su pulpería.
const magisterioMonM = medido(46.5, 58.8, (e) => {
  const rojo = 0xa8382f, tijera = 0x3b2b2a
  e.tejado({ tipo: 'chapa', sube: 1.3, vuelo: .78, color: 0x7d5a4a, fascia: [.16, 0x6b4438] }, 7.62)
  e.pano(46.5, 58.8, 6.95, 7.6, 0xcfc9bd, .014); calvas(e, 53, 58.4, 7.05, 7.5, 9, 0x8f8474); e.caja(46.5, 58.8, 3.5, 3.62, 0, .16, 0xc3b8a0)
  e.zocalo(.45, 0x9a9488, 'mamposteria'); calvas(e, 46.6, 58.6, .6, 3.3, 24, 0xe2dac6); calvas(e, 46.6, 58.6, 3.8, 6.6, 18, 0xc8bda2)
  for (const [a, b, y0, y1, n] of [[48, 49.2, 4.55, 6.05, 2], [51.7, 54.05, 4.65, 6.2, 3], [56.35, 57.05, 4.7, 6.3, 1]]) { e.pano(a - .18, b + .18, y0 - .18, y1 + .2, 0xe6dfce, .012); e.ventana(a, b, y0, y1, 0x5c3527, { hojas: n, cuadros: 3, tile: 'cristal' }) }
  e.pano(49.95, 51, 3.7, 6.75, 0xdfe0e2, .016); e.pano(54.9, 56.25, 3.7, 6.75, 0xdfe0e2, .016)
  e.vertical('URBANO', 50.4, 3.75, 6.7, .42, rojo, .03); e.texto('CASA', 51.5, 52.7, 6.58, .34, rojo); e.texto('SOCIAL', 52.9, 54.6, 6.58, .34, rojo); e.texto('DE', 55.4, 56.1, 6.55, .36, rojo); e.vertical('ORURO', 55.75, 3.75, 6.3, .42, rojo, .03); e.texto('MAGISTERIO', 56.5, 58.5, 6.6, .28, rojo)
  e.caja(48.1, 49.3, 3.62, 4.15, 0, .4, 0xe2dfd6); e.fino(() => e.pano(48.15, 49.05, 3.68, 4.1, 0xa04a4a, .41, 'afiches'))
  e.rotulo(52.5, 57, 2.52, 3.46, 0xb52b2e, [['PULPERÍA DEL MAGISTERIO', .28, 0xe9e6e0, .28], ['CREADA EL 3 DE JUNIO DE 2011', .13, blanco, .02], ['¡BUENA, BONITA Y BARATA!', .16, 0xf0dc5a, -.26]], .09)
  for (const [a, b] of [[48, 49.2], [51.3, 53.4], [56.4, 58.25]]) { e.pano(a, b, .1, 2.42, 0x2b2321, .012); if (b - a > 2) e.pano(a + .1, b - .1, .5, 2, 0xd8d2c4, .018, 'abarrotes'); e.tijera(a, b, 2.42, tijera) }
  e.vano('tablas', 54.5, 56.2, .62, 2.42, 0x7c3d35); e.medidor(49.7, 1.25)
  for (const s of [47.6, 58.65]) e.tubo(s, .1, 6.9, 0x5d3f38)
})

// Edificio Cóndor por Montes: el volumen que empieza en Ayacucho sigue con
// machones de ladrillo, celosías y terrazas sobre el azulejo naranja.
const condorMonM = medido(71, 88, (e) => {
  const naranja = 0xe0662a, ladrillo = 0xb9583f, filete = 0xe8772f, crema = 0xe9e2c6, H = 19.6, y0 = 7.15, piso = 3.02, v = .55, fondo = 8.5
  e.caja(71.1, 87.2, -.4, H, -fondo, -.08, 0xa8675a); e.caja(71, 88, 0, 7.2, -.1, 0, ladrillo)
  e.caja(71, 88, y0, H, -.1, v, ladrillo); e.trama(71, 88, y0, H, tono(0xc4654e, 'ladrillo'), 'ladrillo', 1.9, 1.9, v + .008)
  e.caja(71, 88, y0 - .02, y0 + .3, 0, v + .03, naranja); e.caja(71, 88, 6.95, y0, 0, v, crema)
  e.izquierda(71.1, fondo, 0, (m) => { m.trama(0, fondo, 7.8, H, tono(0xb9745c, 'ladrillo'), 'ladrillo', 2.2, 2.2); for (const y of [10.2, 13.2, 16.2]) m.pano(0, fondo, y, y + .28, 0xbdb3a6, .02) })
  e.caja(71, 88, H, H + .22, -.2, v + .1, filete); e.caja(71.1, 87.2, H - .02, H + .06, -fondo, -.2, 0x9c978d)
  for (const [a, b, p, q] of [[71.1, 71.35, -fondo, -.2], [71.1, 87.2, -fondo, -fondo + .2]]) e.caja(a, b, H, H + .7, p, q, tinte(ladrillo, 1.05))
  // Machones que cortan los pisos altos y el costillar de la entreplanta.
  for (const [a, b] of [[76.6, 77.1], [80.15, 80.45], [83.1, 83.45], [84.05, 84.3], [87.15, 87.55]]) e.caja(a, b, y0 + .2, H + .3, v, v + .3, tinte(ladrillo, .92))
  for (let j = 0; j < 4; j++) {
    const y = y0 + .35 + j * piso
    e.caja(71, 88, y + 2.7, y + 2.92, v, v + .1, filete)
    // Terraza abierta con peto de celosía.
    e.pano(71.35, 76.5, y + 1.2, y + 2.68, 0xd9cdb8, v + .012); e.pano(72.4, 75.6, y + 1.2, y + 2.4, 0x55504a, v + .016, 'cristal'); calado(e, 71.35, 76.5, y + .1, y + 1.1, v + .03, 0xc4654e); e.caja(71.2, 76.6, y + 1.08, y + 1.2, v, v + .16, 0x8b8f8c)
    calado(e, 77.15, 80.1, y + .1, y + .85, v + .03, 0xc4654e); e.pano(78.2, 80.1, y + .05, y + 2.7, 0xe6e4de, v + .04); e.ventana(77.2, 78.15, y + .95, y + 2.6, 0xb9bdb9, { tile: 'cristal', d: v + .02 }); e.ventana(78.35, 79.95, y + .95, y + 2.6, 0xc9ccc8, { tile: 'cortina', hojas: 3, d: v + .045 })
    for (const [a, b] of [[80.5, 83.05], [84.35, 87.1]]) { calado(e, a, b, y + .1, y + .82, v + .03, 0xc4654e); e.caja(a, b, y + .84, y + .96, v, v + .2, 0x8b8f8c); e.ventana(a + .15, b - .05, y + 1, y + 2.62, 0x9aa09c, { tile: j % 2 ? 'cortina' : 'cristal', hojas: 4, d: v + .02 }) }
  }
  // Entreplanta de escaparates y bajos de azulejo.
  e.trama(71, 88, .04, 3.45, naranja, 'azulejos', 2.2, 1.7); e.pano(71, 88, 2.48, 2.64, 0x5a2a1e, .02); e.pano(71, 88, 2.7, 2.95, 0xa3262c, .02)
  e.caja(76, 88, 3.42, 3.98, 0, .32, crema); e.caja(76, 88, 3.62, 3.72, 0, .35, 0xe8b437); e.caja(76, 88, 3.86, 4, 0, .36, naranja)
  e.trama(71.2, 76, 3.75, 6.1, tono(0xc4654e, 'ladrillo'), 'ladrillo', 1.9, 1.9); e.pano(71.2, 76, 6.1, 6.95, crema); e.ventana(72.4, 73.9, 4.6, 5.95, 0x3a3f40, { tile: 'cristal' }); e.ventana(74.2, 74.75, 4.65, 5.85, blanco, { tile: 'cristal', hojas: 1 })
  calado(e, 76.7, 87.8, 4.02, 4.82, .2, 0xc4654e); e.caja(76.4, 88, 4.82, 4.94, 0, .4, 0x8b8f8c); e.pano(76.7, 87.8, 4.94, 6.95, 0xdfe3e2, .16, 'telas'); e.reticula(76.7, 87.8, 4.94, 6.9, 12, [5.9], 0x9aa09c, .2, .06)
  for (const s of [76.4, 80.6, 87.1]) e.caja(s, s + .4, 3.95, 6.95, 0, .42, tinte(ladrillo, .94))
  // Comercios del bajo.
  e.tienda(72.65, 74.4, 2.45, hierro, 'celulares'); e.persiana(76, 77.45, 2.6, acero); e.persiana(79.35, 80.75, 2.6, acero); e.tienda(84.45, 85.95, 2.45, hierro, 'celulares')
  e.puerta(82, 83.45, 2.95, 0xb98a4e, { montante: .5 }); e.pano(82.75, 83.4, .1, 2.4, 0x2b2421, .06); e.pano(75.9, 77.5, 2.98, 3.3, 0x2a2a28, .03)
  e.banderola(79.5, 3.75, 8.85, .95, 1.85, 0x2f7d46, [['CONDOR', .62, 0xc9302c]], { vertical: true, marco: 0xd9d4c8 })
  e.fino(() => { for (const k of [-1, 1]) e.g.label('GALERÍA', e.X(79.5) + k * .1, 9.05, 1.4, .8, .2, 0xe0662a, -k * Math.PI / 2) })
  // Rótulo de iluminación LED del recorrido reciente.
  e.rotulo(84.2, 87.8, 3.02, 3.46, 0x2a63a8, [['ILUMINACIÓN LED', .26, blanco]], .42)
  e.caja(76, 80.8, .02, .16, 0, .25, 0x9a9488)
})

export const fachadasMontesCochabamba = { bancoSolMonM, henryMonM, temploMonM, villtexMonM, concordMonM, anviledMonM, casonaOcreMonM, chaflanOcreMonM, chaflanAnviledMonM, obraMonM, panelesVerdesMonM, miradorRojoMonM, magisterioMonM, condorMonM }
