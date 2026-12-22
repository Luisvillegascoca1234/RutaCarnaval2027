import { bandera, cal, desconchado, granate, hierro, losa, marino, medido, miel, nogal, ovalo, pintadas, pretil, tinte, verja } from './piezasPlataMercado'

// La Plata entre Caro y Cochabamba. La acera oeste se mide desde Cochabamba y
// la este desde Caro: en las dos, la izquierda mirando desde la calle.

// ------------------------------- Acera oeste -------------------------------
// Torre de la esquina de Cochabamba: cinco plantas de revoque granulado sobre
// un bajo de tiendas, con fajas claras a la altura de los antepechos.
const torreEntiviPlaM = medido(0, 5.2, (e) => {
  const topo = 0x9a8a72, faja = 0xbdb3a2, y0 = 3.28, piso = 2.88, H = 18.2, fondo = 14
  e.caja(0, 5.2, 0, H, -fondo, 0, topo); pretil(e, 0, 5.2, H, .5, fondo, tinte(topo, 1.05))
  e.caja(0, 5.2, 2.92, y0 + .12, 0, .5, faja); e.trama(0, 5.2, y0 + .12, H + .5, topo, 'estuco', 2.2, 2.2, .01)
  for (let i = 0; i < 5; i++) {
    const y = y0 + i * piso
    e.pano(0, 5.2, y + 2.5, y + 2.84, faja, .02)
    for (const [a, b] of [[.1, 1.95], [2.65, 4.6]]) { e.ventana(a, b, y + .72, y + 2.04, 0x4a3a30, { tile: i % 2 ? 'cortina' : 'visillo', hojas: 3 }); e.caja(a - .06, b + .06, y + .6, y + .72, 0, .16, 0xcac1b0) }
  }
  // Tiendas bajo el vuelo.
  e.pano(0, 5.2, .1, 2.92, 0x6d6152, .012); e.pano(0, .5, .1, 2.92, 0x2e4d9c, .02)
  e.vano('tienda', .6, 1.6, .6, 2.6, hierro, { tile: 'celulares', reja: 0xb89a55 }); e.puerta(1.85, 2.6, 2.55, 0x4a3a32, { tile: 'cristal' }); e.ventana(2.9, 3.95, 1.1, 2.6, 0x4a3a32, { tile: 'cristal', reja: 0x3a3430 }); e.puerta(4.25, 5, 2.55, 0x54443a)
  e.rotulo(.1, .75, 1.5, 2.7, 0xf2cf2a, [['tigo', .22, 0x23418c, .3], ['money', .15, 0x23418c, -.05]], .5)
  e.rotulo(3.85, 4.9, 1.75, 2.7, 0xf2cf2a, [['tigo', .26, 0x23418c, .1]], .12)
  // Caja luminosa de esquina redondeada.
  e.caja(.35, .95, 3.35, 4.05, 0, .5, 0xe9892f); e.pano(.4, .9, 3.4, 4, 0x2f8fd0, .51); e.texto('tigo money', .4, .9, 3.7, .14, cal, .52)
  // Costados que asoman por encima de los vecinos.
  e.izquierda(0, fondo, 0, (m) => {
    m.trama(0, fondo, 3.4, H + .5, topo, 'estuco', 2.2, 2.2, .012)
    for (let i = 0; i < 5; i++) { const y = y0 + i * piso; m.pano(0, fondo, y + 2.5, y + 2.84, faja, .02); for (const s of [.9, 4.2, 7.5, 10.8]) { m.ventana(s, s + 2.2, y + .72, y + 2.04, 0x4a3a30, { hojas: 3, tile: 'cristal' }); m.caja(s - .06, s + 2.26, y + .6, y + .72, 0, .16, 0xcac1b0) } }
  })
  e.derecha(5.2, fondo, 0, (m) => { m.trama(0, fondo, 5, H + .5, 0xc4a797, 'cemento', 2.2, 2.2, .012); for (let i = 1; i < 6; i++) m.pano(0, fondo, y0 + i * piso - .3, y0 + i * piso, 0xb5ada0, .02); for (const s of [0, 4.6, 9.2]) m.pano(s, s + .35, 5, H + .5, 0xb5ada0, .021) })
})

// Casa baja de alero de calamina con ventanucos bajo el tejado.
const ventanucosPlaM = medido(5.2, 10.7, (e) => {
  const beige = 0xcbbd9f
  e.tejado({ tipo: 'chapa', sube: .9, vuelo: .5, color: 0xa39d92, fascia: [.14, 0xd9d0bd], fondo: 7 }, 5.1)
  e.trama(5.2, 10.7, .04, 5.1, beige, 'estuco', 2.4, 2.4, .008); desconchado(e, 5.3, 10.6, .5, 4.8, [0xb5a68a, 0xa99b84, 0xddd2ba], 16)
  e.caja(5.2, 5.6, 0, 5.1, 0, .16, 0xb9aa8c); e.zocalo(.62, 0x9a8a72, 'mamposteria', 5.6, 10.7)
  for (const [a, b, y0, y1] of [[5.95, 7.05, 3.68, 4.56], [8.95, 9.8, 3.75, 4.42]]) { e.pano(a - .06, b + .06, y0 - .06, y1 + .06, 0x574c40, .012); e.ventana(a, b, y0, y1, 0x6b4a38, { tile: 'cristal' }) }
  e.puerta(6.05, 7.05, 2.75, 0x7d5a40, { marco: 0x5c4030 }); e.caja(5.95, 7.15, 2.76, 2.98, 0, .06, 0xa99b84)
  e.pano(8.55, 9.85, 1.15, 2.78, 0x4b4440, .014)
  e.rotulo(8.7, 9.75, 1.2, 2.72, 0xc23a32, [['ESTUDIO', .2, cal, .58], ['JURÍDICO', .2, cal, .34]], .05)
  e.fino(() => { const x = e.X(9.22); e.g.ring(x, 1.72, .07, .3, .3, .04, 0x2a3c66, 16); e.g.line(x, 1.48, x, 1.98, .072, .04, 0x2a3c66); e.g.line(x - .2, 1.88, x + .2, 1.88, .072, .03, 0x2a3c66) })
  pintadas(e, [[5.35, 5.95, 1.5, 0x2a2a2c]])
  // Patio alto de hormigón y ladrillo que asoma detrás.
  e.caja(7.6, 10.7, 4.8, 8.1, -9, -8.7, 0x9b9284); e.caja(7.6, 8.2, 4.8, 8.4, -8.7, -8.3, 0xa8604a)
})

// Casona ruinosa de dos plantas: cornisa y bajantes granates, revoque caído y
// zócalo de sillares rojizos.
const ruinosaPlaM = medido(10.7, 21.4, (e) => {
  const crema = 0xd3cdbd, vino = 0x6f3a34
  e.trama(10.7, 21.4, .04, 6, crema, 'estuco', 2.6, 2.6, .008)
  desconchado(e, 10.8, 21.3, .9, 5.7, [0xb3a68e, 0xc3b9a4, 0x9d907b, 0xe2ddd0], 44)
  e.caja(10.7, 21.4, 5.75, 5.92, 0, .2, crema); e.caja(10.7, 21.4, 5.92, 6.1, 0, .34, tinte(crema, 1.04)); e.caja(10.7, 21.4, 6.1, 6.34, -.1, .42, vino)
  for (const s of [10.8, 21.3]) e.tubo(s, .1, 6.1, vino, .14)
  e.pano(10.9, 21.2, 2.98, 3.32, 0x9a907f, .016)
  e.zocalo(.95, 0x8d5f52, 'mamposteria'); e.fino(() => { for (let i = 0; i < 26; i++) { const s = 10.8 + (i % 13) * .81; if (s + .7 < 21.3) e.pano(s, s + .7, .12 + (i / 13 | 0) * .42, .48 + (i / 13 | 0) * .42, [0x8a5146, 0x9a6658, 0x7d4a40][i % 3], .03) } })
  for (const [a, b, n] of [[11.7, 13.6, 3], [14.35, 16, 3], [16.45, 18.45, 3], [19.4, 20.45, 2]]) { e.ventana(a, b, 3.8, 5.28, 0x5e3a30, { tile: a > 16 && a < 17 ? 'cortina' : 'visillo', hojas: n }); e.caja(a - .12, b + .12, 5.28, 5.4, 0, .1, 0x7b4238); e.caja(a - .1, b + .1, 3.68, 3.8, 0, .12, 0xb9b0a0) }
  e.pano(11.35, 12.65, .1, 2.72, 0x4f2d28, .02); e.tijera(11.4, 12.6, 2.7, 0x6b3d33)
  for (const [a, b] of [[13, 13.8], [18, 18.75]]) e.pano(a, b, 1.35, 2.72, 0x9c9384, .02, 'estuco')
  e.ventana(14.2, 15.2, 1.1, 2.62, 0x3c3a38, { tile: 'cortina', reja: 0xe6e4dc })
  e.pano(16.55, 17.75, .1, 2.45, 0x7d2d28, .02); e.tijera(16.6, 17.7, 2.42, 0xa3382f)
  e.puerta(19.4, 20.25, 2.42, 0x4a3a34, { marco: 0x352a26 }); e.medidor(20.65, 1.65); e.medidor(21, 1.65); e.pano(20.4, 20.75, .3, .8, 0x2e2f30, .03)
  e.rotulo(18.2, 20, 2.62, 3.44, 0xc4412f, [['SERVICIOS LEGALES', .2, 0xf3e6c4, .2]], .07); e.fino(() => { for (let j = 0; j < 3; j++) e.pano(18.5, 19.7, 2.74 + j * .13, 2.78 + j * .13, 0xf3e6c4, .075) })
  e.banderola(11.05, 2.75, 3.2, .1, .5, 0xb1403c, [['ABOGADA', .1, cal]])
  // Medianera de hormigón al fondo y la mata que brota en la cornisa.
  e.caja(10.7, 21.4, 5, 7.7, -6.4, -6.1, 0xa39a8c); e.caja(17.2, 17.7, 7, 7.25, -6.12, -6.08, 0x2d2a28)
  e.fino(() => { const x = e.X(18.7); for (let i = 0; i < 14; i++) { const a = -.9 + i * .14; e.g.line(x, 6.2, x + Math.sin(a) * .8, 6.2 + Math.cos(a) * (.7 + .3 * (i % 3)), .1, .03, 0x93a05c) } })
})

// Portoncito de tablas rojas entre la casona y la casa durazno.
const portoncitoPlaM = medido(21.4, 22.9, (e) => {
  e.trama(21.4, 22.9, .04, 4.6, 0xc6bca9, 'estuco', 2, 2, .008); e.caja(21.4, 22.9, 4.5, 4.62, -.2, .12, 0xb1a794); e.caja(21.6, 21.85, 3.6, 5, 0, .16, 0xb9bcba)
  e.pano(21.6, 22.8, .08, 2.25, 0x4a2a26, .014); e.pano(21.65, 22.75, .1, 2.2, 0x9b3a34, .024)
  e.fino(() => { for (let i = 1; i < 7; i++) e.pano(21.65 + i * .157 - .01, 21.65 + i * .157 + .01, .1, 2.2, 0x74302b, .03) })
  e.rotulo(21.7, 22.7, 2.5, 3.2, 0xd9743a, [['ASISTENCIA LEGAL', .1, 0x6b2f1f, .26]], .06); e.fino(() => { for (let j = 0; j < 4; j++) e.pano(22.05, 22.6, 2.8 + j * .09, 2.83 + j * .09, 0x6b2f1f, .065); ovalo(e, 21.86, 2.95, .13, .27, 0xf2cf2a, .066, 14) }); e.banderola(22.75, 2.75, 3.25, .08, .5, 0x23231f, [['ABOGADA', .12, 0xe6c83a]])
})

// Casa durazno de pretil y zócalo rojo naranja.
const duraznoAlcoaPlaM = medido(22.9, 34.4, (e) => {
  const muro = 0xcdb8a0, teja = 0xc25f45
  e.caja(22.9, 34.4, 7.55, 7.72, 0, .22, 0xc9ab74); e.pano(22.9, 34.4, 7.72, 8.92, teja, .016); e.caja(22.9, 34.4, 8.92, 9.1, -.1, .2, 0xd2a888)
  e.pano(22.9, 34.4, .04, 1.25, teja, .016); e.caja(26.6, 33.4, 5.38, 5.58, 0, .2, teja)
  for (const [a, b, n] of [[25.65, 27, 3], [27.8, 29.6, 4], [31.05, 32.95, 4]]) { e.caja(a - .1, b + .1, 5.6, 7.25, 0, .07, teja); e.ventana(a, b, 5.7, 7, 0x7d3d2c, { tile: 'visillo', hojas: n, d: .08, cuadros: 3 }) }
  for (const [a, b, y] of [[25.5, 26.5, 3.45], [28.9, 29.85, 3.15], [31.5, 32.65, 3.1]]) { e.pano(a - .14, b + .14, .1, y + .12, 0xb59c82, .012); e.puerta(a, b, y, 0x8a4b2f, { marco: 0x5c3021, montante: .5, hojas: 2 }); e.caja(a - .25, b + .25, 0, .22, 0, .4, 0xa9a196) }
  e.medidor(27.55, 1.75); e.medidor(27.95, 1.75); e.pano(30.35, 30.75, .35, .85, 0xb9b2a4, .03); e.tubo(28.6, 5.8, 7.5, 0x4a4542, .06)
  e.banderola(29.75, 2.85, 4.05, .1, 1.1, 0xf0efe9, [['ALCOA', .3, 0x2c5b9e, .22], ['MEDICAMENTOS', .16, 0x2c5b9e, -.2]])
  // Caja luminosa grande, de canto a la calle.
  e.banderola(23.6, 4.1, 6.1, .15, 1.2, 0xd8d4c8, [], { marco: 0x8a8f92 }); e.fino(() => { for (const y of [6.4, 6.8]) e.linea(23.6, y, 24.4, y, .03, 0xb9bcba, .7) })
  pintadas(e, [[23.1, 25.2, 1.7, 0x2c2d31], [30, 31.3, 1.7, 0x33363c], [32.9, 34.1, 1.75, 0x2f5a66], [26.7, 27.4, 1.55, 0xb5483a]])
  e.izquierda(22.9, 7.5, 0, (m) => m.trama(0, 7.5, 4.6, 9, 0xc4ae97, 'estuco', 2.4, 2.4))
  e.derecha(34.4, 7.5, 0, (m) => m.trama(0, 7.5, 7.4, 9, 0xb39d88, 'estuco', 2.4, 2.4))
})

// Casa blanca de revoque rugoso con pretil y recercados azules.
const recercosAzulesPlaM = medido(34.4, 47.3, (e) => {
  const blanco = 0xe9e7e2, azul = 0x3b6a90
  e.trama(34.4, 47.3, .04, 7.3, blanco, 'estuco', 1.6, 1.6, .008); e.caja(34.4, 47.3, 7.28, 7.5, -.1, .16, azul)
  e.zocalo(1.15, 0xa3a6a6, 'baldosa', 34.4, 46.2, 0x6f7a86)
  const marco = (a, b, y0, y1) => e.marco(a, b, y0, y1, .1, azul, .07, true)
  for (const [a, b] of [[35.45, 36.4], [37.7, 38.6], [40.25, 41.1], [42.4, 43.25], [44.6, 45.5]]) { marco(a, b, 4, 4.85); e.ventana(a, b, 4, 4.85, 0x44607a, { tile: 'visillo', cuadros: 2 }) }
  marco(42.4, 43.25, 1.35, 2.2); e.ventana(42.4, 43.25, 1.35, 2.2, 0x5b4a40, { tile: 'cristal', reja: 0x3c4a56, cuadros: 3 })
  for (const [a, b, c] of [[35.35, 36.1, 0xa8a596], [37.75, 38.65, 0x9aa1a0], [40.25, 41.05, 0x6d8aa0], [44.7, 45.4, 0x9aa1a0]]) { e.marco(a, b, .1, 2.3, .1, azul, .07); e.puerta(a, b, 2.28, c, { marco: 0x55646e }) }
  bandera(e, 40.35, 3.9); e.medidor(41.6, 2.05); e.banderola(42.25, 2.65, 3.15, .05, .3, 0x33414d, [['ABOGADO', .08, cal]]); e.pano(41.65, 42, .35, .85, 0xb5b8b6, .03)
  e.caja(46.2, 47.3, 0, 7.28, 0, .1, tinte(blanco, .93)); e.vertical('ABOGADO', 46.65, 1, 2.65, .17, 0x20242a, .12)
  // Cuerpo alto retirado y galería blanca de la azotea.
  e.caja(34.4, 37.4, 7.2, 8.75, -6, -.6, blanco); e.caja(34.4, 37.4, 8.7, 8.9, -6.1, -.5, 0xc9c6be); e.caja(34.4, 37.4, 7.62, 7.85, -.6, -.52, azul)
  e.en(-.6, (m) => { m.marco(36.35, 37.3, 7.85, 8.5, .1, azul, .07, true); m.ventana(36.35, 37.3, 7.85, 8.5, azul, { cuadros: 2 }) })
  e.caja(37.4, 40.4, 7.4, 8.5, -7, -3.2, 0xe6e4da); e.caja(37.3, 40.6, 8.5, 8.62, -7, -3, 0x8f9a97)
})

// Casona crema de cornisa de ménsulas, balcones de forja y puertas de arco.
const casonaMensulasPlaM = medido(47.3, 68, (e) => {
  const crema = 0xddd6c8, moldura = 0xcfc3a8, caoba = 0x6a3a31, H = 9.55
  e.caja(47.3, 68, 7.62, 7.78, 0, .16, moldura); e.caja(47.3, 68, 8.62, 8.8, 0, .5, tinte(moldura, 1.06)); e.caja(47.3, 68, 8.8, 9, 0, .62, moldura); e.caja(47.3, 68, 9, H, -.2, .2, tinte(crema, .97))
  for (const [a, b] of [[47.3, 49.4], [53.2, 54.8], [59, 60.8], [66.4, 68]]) e.caja(a, b, H, H + .22, -.24, .26, moldura)
  e.base(() => { for (let i = 0; i < 30; i++) { const s = 47.75 + i * .69; e.caja(s, s + .2, 8.12, 8.62, 0, .38, moldura) } })
  e.fino(() => { for (let i = 0; i < 30; i++) { const s = 47.75 + i * .69; e.caja(s + .02, s + .18, 7.95, 8.12, 0, .22, moldura) } e.pano(47.3, 68, 7.95, 8.6, tinte(crema, .92), .014) })
  desconchado(e, 47.5, 67.8, 8.9, 9.6, [0x9a8c74, 0xb3a68e, 0x7f745f], 26, .206); desconchado(e, 47.5, 67.8, .7, 7.3, [0xd2c9b8, 0xe6e1d6, 0xc7bda9], 22)
  e.zocalo(.6, 0xb7ab96, 'mamposteria'); e.caja(47.3, 68, 3.5, 3.6, 0, .05, tinte(crema, .9))
  // Balcones: losa sobre ménsulas, puerta de cuarterones y ojivas de vidrio.
  for (const [i, [a, b]] of [[49.25, 50.2], [53.6, 54.65], [59.35, 60.35], [63.75, 64.8]].entries()) {
    e.pano(a - .35, b + .1, 4.3, 7.35, tinte(crema, .86), .012); e.pano(a, b, 4.32, 6.95, 0x4a2822, .02)
    for (const p of [a + .04, (a + b) / 2 + .02]) { const q = p + (b - a) / 2 - .06; e.pano(p, q, 4.36, 6.45, caoba, .03); e.pano(p + .09, q - .09, 5.2, 6.2, 0x3b4a58, .036, 'cristal') }
    e.ventana(a, b, 6.5, 6.95, caoba, { tile: 'cristal', hojas: 2 })
    e.fino(() => { for (const p of [a + .04, (a + b) / 2 + .02]) e.g.arch((e.X(p + .09) + e.X(p + (b - a) / 2 - .15)) / 2, 6.18, .05, .13, .13, .05, caoba, 0x3b4a58, 8, 0) })
    if (i === 3) continue
    e.caja(a - .55, b + .55, 4.14, 4.3, 0, .62, moldura); e.caja(a - .4, b + .4, 4, 4.14, 0, .45, tinte(moldura, .95)); for (const s of [a - .35, b + .1]) e.caja(s, s + .25, 3.6, 4, 0, .35, moldura)
    if (i === 0) e.baranda(a, b, 4.75, .12, .85, 0x4a4240, true); else e.baranda(a - .5, b + .5, 4.75, .56, .9, 0x4a4240, true)
  }
  // Portales de medio punto con abanico.
  for (const [i, [a, b]] of [[49.2, 50.35], [53.4, 54.6], [58.35, 60]].entries()) {
    e.arco(a, b, .12, 3.42, { arranque: 2.82, rim: .14, marco: tinte(crema, .92), reja: null, abanico: true, tile: 'cristal' })
    if (i < 2) e.vano('puerta', a, b, .1, 2.8, caoba, { hojas: 2 }); else { e.pano(a, b, .1, 2.8, 0x5a3029, .034); e.tijera(a - .1, b + .1, 2.8, 0x7d4438) }
    e.fino(() => { const x = (e.X(a) + e.X(b)) / 2, r = (e.X(b) - e.X(a)) / 2; for (let k = 1; k < 6; k++) { const t = Math.PI * k / 6; e.g.line(x, 2.84, x + Math.cos(t) * r * .95, 2.84 + Math.sin(t) * .56, .1, .035, 0xb9a48a) } })
  }
  e.arco(63, 64.25, .12, 3.05, { arranque: 2.7, rim: .12, marco: tinte(crema, .92), reja: null, tile: 'cristal' }); e.pano(63, 64.25, .1, 2.7, 0x40322f, .034); e.tijera(63, 64.25, 2.7, 0x5c4a45)
  e.rotulo(62.7, 64.55, 2.5, 3.05, 0xf1f0ec, [['ABOGADO', .24, 0xb23a35]], .12); for (const s of [62.72, 64.3]) { e.pano(s - .12, s + .1, .55, 2.5, 0xe9ecee, .03); e.fino(() => { for (let j = 0; j < 9; j++) e.pano(s - .1, s + .08, .7 + j * .2, .8 + j * .2, 0x3f7fae, .036) }) }
  e.banderola(62.5, 3.15, 3.75, .05, .4, 0x9fc4dc, [['ABOGADO', .1, marino]])
  for (const s of [52.4, 52.75, 55.1, 55.4, 62.4]) e.medidor(s, 1.65); e.pano(55, 55.4, .55, 1.05, 0xb9b2a4, .03)
  pintadas(e, [[50.8, 51.7, 1.7, 0x5e8296], [55.6, 58, 1.6, 0x4f86a0], [55.4, 57.6, 1.15, 0xb8524a], [60.4, 62.1, 1.5, 0x8fa9bb], [65.8, 66.9, 1.8, 0x5f93bd]])
  e.fino(() => { for (const s of [52.95, 55.55]) e.linea(s, 3.2, s, 7.2, .02, 0x6d675e, .03) })
  e.izquierda(47.3, 7.5, 0, (m) => { m.trama(0, 7.5, 7.4, 9.5, 0xc2b6a2, 'estuco', 2.4, 2.4) })
  e.derecha(68, 7.5, 0, (m) => { m.trama(0, 7.5, 7.2, 9.5, 0xc2b6a2, 'estuco', 2.4, 2.4) })
})

// Casa art déco de franjas verticales turquesa y crema.
const franjasTurquesaPlaM = medido(68, 79.2, (e) => {
  const crema = 0xd9dcd2, agua = 0x9ec3c4, H = 7.35
  const franjas = [[68, 68.55, agua], [69.6, 72.2, agua], [73.95, 74.95, agua], [76.75, 77.75, agua], [78.85, 79.2, agua]]
  for (const [a, b, c] of franjas) { e.caja(a, b, 1.1, H, 0, .1, c); e.caja(a - .04, b + .04, H, H + .16, -.12, .16, 0xc6cabd) }
  e.caja(68, 79.2, H - .02, H + .08, -.14, .06, 0xb7b9ab); e.caja(68, 79.2, 6.55, 6.68, 0, .14, 0xc3c7ba); e.caja(68, 79.2, 4.15, 4.32, 0, .16, 0xc3c7ba)
  e.pano(68, 79.2, .04, 1.1, 0x9aa19c, .02); e.caja(68, 79.2, 1.06, 1.14, 0, .12, 0x8b918b)
  for (const [a, b, n] of [[68.65, 69.5, 2], [72.5, 73.75, 3], [75.2, 76.55, 4], [77.85, 78.75, 2]]) { e.ventana(a, b, 4.85, 5.8, 0xf0f1ec, { tile: 'visillo', hojas: n, cuadros: 2 }); e.caja(a - .1, b + .1, 4.72, 4.85, 0, .16, 0xc9ccc0) }
  e.ventana(68.65, 69.4, 2.95, 3.75, 0xf0f1ec, { cuadros: 2 }); e.pano(68.6, 69.45, 2.35, 2.9, 0xe9e9e4, .03); e.fino(() => { for (let j = 0; j < 3; j++) e.pano(68.75, 69.3, 2.47 + j * .13, 2.51 + j * .13, 0x8a8f92, .036) })
  // Celosías de lamas blancas.
  for (const [a, b] of [[71.9, 73.35], [74.85, 76.2]]) { e.pano(a, b, 2.4, 3.3, 0x3c4446, .02); e.base(() => { for (let j = 0; j < 7; j++) e.caja(a, b, 2.44 + j * .125, 2.51 + j * .125, .02, .09, 0xe9ebe6) }); e.caja(a - .06, b + .06, 2.3, 2.4, 0, .14, 0xc9ccc0) }
  e.puerta(68.55, 69.35, 2.3, 0xeeeeea, { marco: 0xcfd2cb, paneles: 0xdde0da })
  e.pano(69.45, 71.55, .5, 2.95, 0xece8df, .108); e.pano(69.45, 71.55, 2.88, 2.95, 0xb5453c, .112); e.pano(69.45, 71.55, .5, .66, 0xb5453c, .112)
  e.texto('Venta de', 69.7, 71.3, 2.68, .2, 0x35383c, .116); e.texto('COMPUTADORAS', 69.5, 71.5, 2.4, .2, 0x35383c, .116); e.texto('MANTENIMIENTO', 69.5, 71.5, 2.02, .18, 0x2f6f96, .116); e.texto('Y REPARACIÓN DE', 69.5, 71.5, 1.76, .17, 0x2f6f96, .116); e.texto('FOTOCOPIADORAS', 69.5, 71.5, 1.5, .18, 0x2f6f96, .116); e.texto('WINDOWS XP', 69.7, 71.3, 1.12, .13, 0xb5453c, .116)
  e.tienda(77.2, 78.3, 2.35, 0x4a4440, 'abarrotes'); e.caja(77.25, 78.15, .1, 1.05, .1, .45, 0xc9242b); e.fino(() => e.linea(77.35, .62, 78.05, .8, .07, cal, .456))
  e.fino(() => { for (const [y, r] of [[2.3, .14], [1.75, .2], [1.2, .14]]) ovalo(e, 78.42, y, r, r, 0xc22a30, .16, 14) }); e.tubo(78.62, .1, 4.1, 0x8a8f8c, .1); e.pano(74.35, 74.7, .62, 1.05, 0xd3cdb9, .13)
  desconchado(e, 70, 72, 4.2, 5.2, [0x8f8a7f], 5, .104); pintadas(e, [[72.6, 74, 1.55, 0x8b929a], [73.4, 74.4, 1.25, 0x9aa3a8]])
})

// Esquina de Caro: bajos de bloque gris con junta blanca, miradores volados y
// alero de teja. El costado mira a Caro con su reja de tijera amarilla.
const esquinaMiradoresPlaM = medido(79.2, 90.5, (e) => {
  const agua = 0xaec6b6, bloque = 0x7d766b, junta = 0xe9e6dc, reborde = 0xd2d0c2, H = 9.35, fondo = 7.15, caro = 3.25, b0 = 90.38
  // Hacia Caro sólo mide una crujía; detrás se ensancha.
  e.caja(79.2, 85.4, 0, H, -fondo, 0, agua); e.caja(85.4, b0, 0, H, -caro, 0, agua); e.caja(79.2, 85.4, H, H + .12, -fondo, .5, 0xcfc4ae); e.caja(85.4, b0 + .1, H, H + .12, -caro, .5, 0xcfc4ae)
  e.zocalo(2.85, bloque, 'baldosa', 79.2, b0, junta); e.caja(79.2, b0 + .1, 2.86, 3.12, 0, .55, reborde)
  // Alero de teja y cuarto de la azotea.
  e.cara([[79.2, H + .12, .62], [b0 + .3, H + .12, .62], [b0 + .1, H + .5, .05], [79.2, H + .5, .05]], 0xb5684a); e.caja(79.2, b0, H + .1, H + .5, -.12, .05, 0xb5684a)
  e.fino(() => { for (let s = 79.35; s < 90.7; s += .27) e.cara([[s, H + .16, .64], [s + .13, H + .2, .64], [s + .13, H + .56, .06], [s, H + .52, .06]], 0xc47a58) })
  e.caja(79.4, 83.2, H, 11.9, -6.8, -2.2, 0xcfccbd); e.caja(79.2, 83.6, 11.9, 12.05, -7, -1.7, 0x6f6a61); e.fino(() => { e.baranda(83.2, 88.2, H + .95, -1.6, .9, 0x8a8a86); e.g.round(e.X(83.9), H + .3, H + 1.1, -1, .4, 0xe0b23a, .4, 12) })
  // Miradores en dos plantas, con vidrio también en los cantos.
  for (const [a, b] of [[79.75, 82], [83.05, 85]]) for (const y of [3.12, 6.2]) {
    e.caja(a, b, y, y + .75, 0, .75, agua); e.caja(a, b, y + 2.55, y + 2.8, 0, .75, reborde); e.caja(a - .03, b + .03, y + .72, y + .82, 0, .8, reborde)
    e.caja(a + .05, b - .05, y + .8, y + 2.55, 0, .7, 0x8fa0a6)
    e.en(.71, (m) => { m.pano(a + .05, b - .05, y + .82, y + 2.55, 0xe3eef0, .004, 'cristal'); m.reticula(a + .05, b - .05, y + .82, y + 2.52, a > 82 ? 3 : 4, [y + 2], 0xb9bfb8, .012, .05) })
  }
  for (const [a, b, y] of [[85.95, 87.95, 3.75], [85.95, 87.95, 6.75]]) { e.ventana(a, b, y, y + 1.05, 0xa9aea6, { tile: 'visillo', hojas: 4, reja: 0xd7d9d2 }); e.caja(a - .1, b + .1, y - .12, y, 0, .14, reborde) }
  for (const y of [3.75, 6.75]) e.ventana(89, 90.1, y, y + 1.05, 0xa9aea6, { tile: 'cristal', reja: 0xd7d9d2 })
  e.fino(() => { e.linea(85.4, 3.1, 85.4, 9.2, .06, 0x3a3a38, .06); e.linea(79.3, 4.1, 85.4, 3.4, .05, 0x2f3032, .78); desconchado(e, 79.3, 90.4, 3.2, 9.2, [0x9db7a8, 0xc3cfc0, 0x8f9e91], 30) })
  // Bajos: celosía, puerta de madera y reja amarilla de la tienda.
  e.pano(80.3, 81.9, 1.55, 2.6, 0x3c4446, .03); e.base(() => { for (let j = 0; j < 7; j++) e.caja(80.3, 81.9, 1.6 + j * .14, 1.68 + j * .14, .02, .1, 0xc9ccc4) })
  e.pano(83.75, 85.1, .1, 2.55, 0xc6c2b4, .02); e.puerta(84, 84.85, 2.25, 0x6f4632, { marco: 0x4c3224, d: .04 }); e.pano(80.6, 80.95, .3, .6, 0x3a3632, .03)
  e.pano(88.7, 90.5, .1, 2.8, 0x2f2c28, .03); e.tijera(88.75, 90.45, 2.78, 0xc9a83a); pintadas(e, [[85.7, 87.9, 1.4, 0x3b3d42]])
  e.izquierda(79.2, fondo, 0, (m) => { m.trama(0, fondo, 7.2, H, 0xb48a76, 'cemento', 2.2, 2.2); m.pano(0, fondo, 6.2, 6.5, 0xb3aa9b, .02) })
  // La cara de Caro es miradoresCaroPlaM; aquí, la medianera de ladrillo que
  // asoma sobre las casas bajas.
  e.derecha(85.4, fondo, -caro, (m) => m.trama(0, fondo - caro, 0, H, 0xb48a76, 'cemento', 2.2, 2.2))
})

// -------------------------------- Acera este -------------------------------
// Casa de adobe de la esquina de Caro: media cubierta de calamina y media de
// teja vencida, con zócalo y carpintería granates.
const adobeCaroPlaM = medido(0, 15.4, (e) => {
  const crema = 0xddd3b4, H = 4.95
  e.tejado({ tipo: 'chapa', sube: 1.55, vuelo: .5, color: 0xd3dade, agua: 'izq', fascia: [.2, 0xd9d0b4], fondo: 7 }, H, 0, 10.2)
  e.tejado({ tipo: 'teja', sube: 1.5, vuelo: .42, color: 0xa06d52, fondo: 7, hastial: 0xc9bd9e }, H + .08, 10.2, 15.4)
  e.trama(0, 15.4, .04, H, crema, 'estuco', 1.8, 1.8, .008); e.pano(0, 15.4, -.3, .72, granate, .02); e.caja(0, 10.2, H - .26, H, 0, .12, tinte(crema, 1.05))
  desconchado(e, 9.8, 15.2, 3.4, 4.8, [0xb79f80, 0xa98c70, 0xe6dfc6], 14)
  e.pano(5.05, 6.25, .1, 3.02, 0x5a2624, .012); e.puerta(5.2, 6.12, 2.92, 0x8a302f, { marco: 0x6b2526 }); e.caja(5, 6.4, 0, .24, 0, .35, 0xa9a196)
  for (const [a, b, y] of [[7.3, 9.45, 2.05], [12.3, 13.8, 2.2]]) { e.marco(a, b, y, y + 1.15, .12, granate, .08, true); e.ventana(a, b, y, y + 1.15, 0x8a3a34, { tile: 'visillo', hojas: b - a > 2 ? 4 : 3, cuadros: 2, reja: 0x7a4a44 }); e.caja(a - .15, b + .15, y - .24, y - .12, 0, .2, 0xb9ab8e) }
  e.rotulo(1.9, 2.3, 3.2, 3.5, 0x2f3b52, [['BCP', .13, 0xe8a33a]], .04)
  pintadas(e, [[1.7, 2.7, 1.5, 0x26282c], [2.8, 3.6, 1.2, 0xb9503f], [6.7, 8.2, 1.35, 0x6f6f9c], [9.6, 11.4, 1.75, 0x26282c], [13.3, 15.2, 1.7, 0x3a8c93]])
  // Vuelta a Caro.
  e.izquierda(0, 7, .02, (m) => { m.trama(0, 7, .04, H, crema, 'estuco', 1.8, 1.8, .012); m.pano(0, 7, 0, .72, granate, .02); m.puerta(2, 3, 2.7, 0x8a302f, { marco: 0x6b2526 }); m.ventana(4.4, 5.8, 1.7, 2.9, granate, { cuadros: 2 }) })
})

// Casa blanca de pretil pizarra con calamina gris azulada en el bajo.
const lamasRojasPlaM = medido(15.4, 21.8, (e) => {
  const blanco = 0xe9ebe9, pizarra = 0x66717c, rojo = 0x93352f, H = 6.15
  e.caja(15.4, 21.8, 5.72, H, -.1, .2, pizarra); e.caja(15.4, 21.8, H, H + .1, -.16, .3, tinte(pizarra, 1.2))
  e.ventana(15.75, 17, 4.25, 5.35, 0x4a3530, { tile: 'cristal' }); e.base(() => { for (let i = 0; i < 4; i++) e.caja(15.75 + i * .4, 15.87 + i * .4, 4.2, 5.42, .04, .24, rojo) })
  for (const [a, b] of [[17.45, 18.7], [19.35, 20.65]]) e.ventana(a, b, 4.3, 5.35, rojo, { tile: 'visillo', hojas: 3, cuadros: 2 })
  for (const [a, b] of [[15.7, 17.1], [17.4, 18.75], [19.3, 20.7]]) e.caja(a, b, 4.12, 4.22, 0, .14, 0xc9ccca)
  for (const [a, b] of [[18.1, 19.35], [20.05, 21.5]]) { e.ventana(a, b, 1.75, 2.85, rojo, { tile: 'visillo', hojas: 3, reja: 0xc7ccca }); e.caja(a - .06, b + .06, 1.62, 1.75, 0, .14, 0xc9ccca) }
  e.puerta(16.15, 17.25, 2.6, 0x8f322e, { marco: 0x6b2526 }); e.caja(15.95, 17.5, 2.66, 2.8, 0, .3, 0xb9c0c2); e.pano(17.3, 17.75, .15, 1.6, 0x9b6a5c, .02, 'ladrillo')
  e.pano(17.85, 21.8, .05, 1.6, 0x71808d, .03); e.pano(15.4, 16.05, .05, 1.5, 0x71808d, .03)
  e.fino(() => { for (let s = 17.95; s < 21.75; s += .17) e.caja(s, s + .07, .05, 1.6, .03, .06, 0x8493a0) })
  e.pano(18.8, 21.4, .28, .52, 0x2f3438, .034)
  e.izquierda(15.4, 6, 0, (m) => m.trama(0, 6, 4.6, 6.1, 0xd9dcda, 'estuco', 2, 2))
})

// Casa del balcón corrido bajo un gran alero de calamina.
const balconCorridoPlaM = medido(21.8, 30.2, (e) => {
  const crema = 0xe0d4b4, hierroPardo = 0x7a5240, vuelo = 1.15, techo = 6.75, fondo = 7
  e.caja(21.8, 30.2, 0, techo, -fondo, 0, crema)
  // Cielo inclinado del alero y calamina encima.
  e.cara([[21.8, techo, .02], [30.2, techo, .02], [30.2, techo + .55, vuelo + .35], [21.8, techo + .55, vuelo + .35]], 0xece4cc)
  e.cara([[21.6, techo + .7, vuelo + .5], [30.35, techo + .7, vuelo + .5], [30.35, techo + .1, -fondo], [21.6, techo + .1, -fondo]], 0x8b857a); e.caja(21.6, 30.35, techo + .55, techo + .7, vuelo + .36, vuelo + .5, 0x57504a)
  for (const s of [21.8, 30.08]) { e.cara([[s, 4.2, 0], [s, 4.2, vuelo], [s, techo + .55, vuelo + .3], [s, techo, 0]], tinte(crema, .95)); e.cara([[s + .12, 4.2, 0], [s + .12, techo, 0], [s + .12, techo + .55, vuelo + .3], [s + .12, 4.2, vuelo]], tinte(crema, .9)) }
  e.caja(21.8, 30.2, 3.98, 4.24, 0, vuelo, 0xd3c6a4); e.baranda(21.95, 30.05, 4.7, vuelo - .06, .92, hierroPardo)
  e.ventana(22.2, 23.55, 5.75, 6.35, 0x7d4a38, { tile: 'cristal' }); for (const [a, b] of [[24.2, 25.55], [26.05, 27.35], [27.9, 29.2]]) e.ventana(a, b, 5.05, 6.35, 0x7d4a38, { tile: a < 25 ? 'cristal' : 'cortina', hojas: 3, cuadros: 2 })
  for (const [a, b] of [[22.75, 24.05], [24.7, 25.9], [26.45, 27.75], [28.3, 29.6]]) { e.ventana(a, b, 2.95, 3.78, 0x5c4038, { tile: 'cristal', hojas: 3, reja: 0x57504a }); e.caja(a - .06, b + .06, 2.84, 2.94, 0, .12, 0xc6b994) }
  e.pano(24.4, 30.2, .04, 2.78, 0xa39a90, .014, 'cemento'); e.fino(() => { for (let j = 0; j < 17; j++) e.pano(24.4, 30.2, .2 + j * .15, .23 + j * .15, j % 3 ? 0x7d746b : 0x8f7a6e, .018) }); e.trama(21.8, 22.6, .04, 2.78, crema, 'estuco', 2, 2, .012)
  e.pano(22.95, 24.4, .08, 2.6, 0xb9ac8c, .012); e.puerta(23.15, 24.25, 2.45, 0xe3e1da, { marco: 0xb5b1a6, paneles: 0xd2cfc6 }); e.medidor(24.8, 1.85); e.medidor(25.1, 1.85)
  e.pano(25.1, 26.3, .75, 1.25, 0x3a3430, .024); e.base(() => { for (let i = 0; i < 5; i++) e.caja(25.1 + i * .29, 25.14 + i * .29, .75, 1.25, .02, .07, 0xb0a596) })
  e.pano(27.05, 29.65, .08, 2.12, 0x8d857a, .02); for (let i = 0; i < 4; i++) e.puerta(27.12 + i * .62, 27.7 + i * .62, 2.05, 0xe6e5df, { marco: 0xc4c2ba, paneles: 0xd6d4cd, d: .034 }); pintadas(e, [[27.3, 29.4, 1.2, 0x47a3b5]])
  desconchado(e, 22, 30, 4.4, 5, [0xcabd9b, 0xefe7d1], 8)
  for (const [lado, s] of [['izquierda', 21.8], ['derecha', 30.2]]) e[lado](s, fondo, 0, (m) => m.trama(0, fondo, 4.5, techo, 0xd6c9a8, 'estuco', 2.2, 2.2))
})

// Casas rosas de guardas blancas sobre bajos de piedra con junta clara.
const rosasGuardasPlaM = medido(30.2, 43.4, (e) => {
  const rosa = 0xd99591, blanco = 0xefe7e4, piedra = 0x6a6a68, H = 5.55, vuelo = .32
  e.caja(30.2, 36.6, 2.35, 5.05, 0, .06, rosa); e.caja(36.6, 38.6, 2.35, 5.1, 0, .06, rosa); e.caja(38.6, 43.4, 2.45, H, 0, vuelo, rosa)
  // Altos sin revocar.
  e.trama(31, 36.5, 3.72, 5.1, 0xa8705c, 'ladrillo', 1.6, 1.6, .066); e.caja(30.2, 36.6, 5.05, 5.4, -.25, .05, 0x9b6a58); e.caja(36.6, 38.6, 5.08, 5.2, -.2, .2, 0xcfcac2); e.caja(38.6, 43.4, H - .3, H + .15, -.2, vuelo + .06, blanco)
  for (const [a, b] of [[31.6, 33.2], [33.7, 36]]) { e.pano(a, b, 3.8, 4.75, 0x35302d, .072, 'cristal'); e.fino(() => { for (let k = 1; k < 4; k++) e.caja(a + (b - a) * k / 4 - .03, a + (b - a) * k / 4 + .03, 3.8, 4.75, .07, .1, 0x6b5a4e) }) }
  // Guardas blancas.
  e.base(() => {
    for (const [a, b, y] of [[30.2, 31, 3.75], [30.2, 32.6, 2.75], [35.6, 36.6, 2.75], [36.6, 38.6, 4.5]]) e.pano(a, b, y, y + .13, blanco, .07)
    e.linea(32.6, 3.35, 33, 2.8, .12, blanco, .072); e.linea(33, 3.35, 35, 3.35, .12, blanco, .072); e.linea(35.4, 2.8, 35, 3.35, .12, blanco, .072)
    for (const [a, b, y] of [[38.6, 39.3, 4.7], [42.4, 43.4, 4.7], [38.6, 40.3, 3.15], [41.4, 43.4, 3.15]]) e.pano(a, b, y, y + .14, blanco, vuelo + .012)
  })
  e.ventana(39.4, 41.8, 3.55, 4.7, 0xb9b6ad, { tile: 'cortina', hojas: 3, d: vuelo + .02 }); e.marco(39.4, 41.8, 3.55, 4.7, .09, 0xc9b7ac, vuelo + .06, true)
  e.caja(38.6, 43.4, 2.3, 2.46, 0, vuelo + .04, 0xa8433b); bandera(e, 41.5, 4.2)
  // Bajos aplacados de piedra oscura.
  e.pano(30.2, 43.4, .04, 2.35, 0xcfc9bf, .01); for (const [a, b] of [[30.3, 31.4], [33.7, 34.5], [36, 36.55], [38, 38.55], [40.65, 41.1], [42.1, 42.6]]) e.zocalo(2.15, piedra, 'baldosa', a, b, 0xd9d5cc)
  for (const [a, b, c, p] of [[31.45, 32.2, miel, tinte(miel, .85)], [32.7, 33.6, miel, tinte(miel, .85)], [35.1, 35.95, 0xeceae4, 0xd9d7d0], [37, 37.95, 0xeceae4, 0xd9d7d0], [39.1, 40.55, 0xeceae4, 0xd9d7d0], [41.3, 42, 0xeceae4, 0xd9d7d0], [42.75, 43.25, 0xeceae4, 0xd9d7d0]]) e.puerta(a, b, 2.15, c, { marco: 0x8a7f70, paneles: p })
  e.medidor(40.9, 1.6); e.tubo(36.6, 0, 5.1, 0x8a9096, .16); pintadas(e, [[30.4, 31.3, 1.1, 0x2c6f86]])
  e.izquierda(30.2, 7, 0, (m) => m.trama(0, 7, 4.8, 5.4, 0x9b6a58, 'ladrillo', 2, 2)); e.derecha(43.4, 7, 0, (m) => m.trama(0, 7, 4.6, H, 0xd99591, 'estuco', 2, 2))
})

// Casa Norma: adobe ocre de cornisa corrida.
const casaNormaPlaM = medido(43.4, 56.1, (e) => {
  const ocre = 0xd1a565, gris = 0x9d9a92, H = 4.65
  e.trama(43.4, 56.1, .04, H, ocre, 'estuco', 2.6, 2.6, .008); e.caja(43.4, 56.1, 3.28, 3.42, 0, .2, tinte(ocre, .88)); e.caja(43.4, 56.1, 3.42, 3.5, 0, .28, 0xb79a6c); e.caja(43.4, 56.1, H, H + .1, -.2, .14, 0xa58c66)
  desconchado(e, 43.6, 56, 3.55, 4.6, [0xb58f5c, 0xc79a5c, 0xdcb67a], 26); desconchado(e, 43.6, 56, .8, 3.1, [0xc2985c, 0xdab577, 0xb58d58], 20)
  e.pano(43.4, 56.1, .04, .68, gris, .014, 'cemento'); e.pano(54.4, 56.1, .04, .85, 0xb0ada5, .016, 'cemento')
  for (const [a, b, y, c, m] of [[43.7, 44.4, 2.05, 0x7a4d42, gris], [46.75, 47.65, 2, 0x8a4c40, gris], [52.1, 52.85, 2.2, miel, ocre], [53.05, 53.6, 2.2, miel, ocre]]) { e.pano(a - .22, b + .2, .06, y + .5, m, .018, 'cemento'); e.puerta(a, b, y, c, { d: .04, marco: tinte(c, .7) }) }
  e.rotulo(51.75, 53.8, 2.7, 3.35, 0xc2272d, [['Casa Norma', .34, cal, .08], ['ARTÍCULOS DE REPOSTERÍA', .1, 0xf2d86a, -.2]], .3)
  bandera(e, 44.2, 3.4); e.pano(46.95, 47.2, 2.55, 3, 0xc3bba6, .05); e.pano(44.75, 45.15, .55, 1.05, 0xb9b6ad, .03); e.fino(() => { const x = e.X(55.2); for (let i = 0; i < 6; i++) e.g.line(x, 4.4, x + .3 * Math.sin(i * 2), 3.7 - .1 * i, .06, .03, 0x3a3430) })
  pintadas(e, [[45.2, 46.6, 1.4, 0x9a7440], [48.3, 50.5, 1.75, 0x86694a], [48.4, 51.6, 1.25, 0x86694a], [54.2, 55.7, 1.35, 0x3b3f45], [45.2, 45.6, .45, 0x2d2e31]])
  e.derecha(56.1, 7, 0, (m) => { m.trama(0, 7, .1, H, 0xc79f68, 'estuco', 2.4, 2.4); m.pano(0, 7, .1, .5, gris, .014) })
})

// Edificio de departamentos retirado tras una verja: dos cuerpos salientes con
// antepechos de franjas y balcones hundidos entre ellos.
const departamentosPlaM = medido(56.1, 70.3, (e) => {
  const crema = 0xe2dac4, verde = 0x9dbfa8, y0 = 3.05, piso = 2.75, H = 12, r = 3.3, fondo = 12, roja = 0x84423a
  losa(e, 56.1, 70.3, r + 1.2, 0xc4beb2, .24)
  e.caja(56.1, 70.3, 0, H, -fondo, -r - 1.1, tinte(crema, .96)); pretil(e, 56.1, 70.3, H, .25, fondo - r - 1.1, 0x8d8a80, -r - 1.1)
  const cuerpos = [[56.1, 58.5, -r - .5, .2], [58.5, 61.1, -r, .55], [65.4, 68, -r, .55], [68, 70.3, -r - .5, .2]]
  for (const [i, [a, b, d, alto]] of cuerpos.entries()) {
    e.caja(a, b, i % 3 ? 0 : 0, H + alto, -r - 1.4, d, crema); e.caja(a - .05, b + .05, H + alto, H + alto + .12, -r - 1.4, d + .22, 0x9a978d)
    e.en(d, (m) => {
      for (let j = 0; j < 3; j++) {
        const y = y0 + j * piso, n = Math.round((b - a) / .27)
        m.caja(a + .06, b - .06, y + .1, y + .2, 0, .12, 0xcfc8b4); m.caja(a + .06, b - .06, y + 2.42, y + 2.55, 0, .12, 0xcfc8b4)
        for (let k = 0; k < n; k += 2) m.pano(a + .1 + k * (b - a - .2) / n, a + .1 + (k + 1) * (b - a - .2) / n, y + .22, y + 1, j < 1 ? 0xcdbfa9 : verde, .012)
        m.ventana(a + .12, b - .12, y + 1.05, y + 2.35, 0xe9e9e3, { tile: j === 1 ? 'cortina' : 'visillo', hojas: 4, cuadros: 2 })
      }
      m.ventana(a + .35, a + 1.25, 1.15, 2.35, 0x6b4a3a, { tile: 'visillo' }); m.puerta(b - 1.05, b - .25, 2.3, 0x8d5f3e, { marco: 0x5c4030 })
    })
  }
  // Balcones hundidos y muro blanco central.
  e.en(-r - 1.1, (m) => {
    for (let j = 0; j < 4; j++) { const y = j ? y0 + (j - 1) * piso : .1; for (const a of [61.4, 64.1]) { m.puerta(a, a + .85, y + 2.1, 0x7d5a44, { y0: y + .1 }) } }
    m.caja(62.55, 63.85, 0, H + .3, 0, 1.1, 0xefece2)
  })
  for (let j = 0; j < 3; j++) for (const [a, b] of [[61.1, 62.55], [63.85, 65.4]]) { const y = y0 + j * piso; e.caja(a, b, y - .12, y + .05, -r - 1.1, -r - .1, 0xd6ceb8); e.caja(a, b, y + .05, y + .55, -r - .2, -r - .1, j ? verde : crema); e.baranda(a, b, y + .75, -r - .15, .4, 0xe6e6df) }
  e.cara([[61.1, H + .5, -r + .1], [65.4, H + .5, -r + .1], [65.4, H + .2, -r - 1.2], [61.1, H + .2, -r - 1.2]], 0xb5ae9c); e.cara([[61.1, H + .2, -r - 1.2], [65.4, H + .2, -r - 1.2], [65.4, H + .44, -r + .1], [61.1, H + .44, -r + .1]], 0xd9d2bd)
  // Verja, pilares y letreros de la línea municipal.
  for (const s of [56.25, 58.35, 61.9, 63.3, 67.75, 69, 70.15]) { e.caja(s - .16, s + .16, 0, 2.6, -.32, 0, 0x9c988e); e.caja(s - .2, s + .2, 2.6, 2.7, -.36, .04, 0xb2aea4) }
  verja(e, 56.4, 58.2, 2.25, roja, 0, { bajo: .1 }); verja(e, 58.5, 61.75, 2.25, roja); verja(e, 63.45, 67.6, 2.25, roja); verja(e, 69.15, 70, 2.25, roja)
  for (const [a, b] of [[62.05, 63.15], [67.9, 68.85]]) { e.pano(a, b, .1, 1.05, 0xa3352f, -.05); verja(e, a, b, 2.25, 0xa3352f, 0, { bajo: 0 }) }
  e.rotulo(68.9, 70.3, 2.7, 3.45, 0x1f4b57, [['SKYCOMP', .3, 0xe9ecec, .04]], .08)
  e.caja(58.6, 61.6, 2.4, 2.58, -.1, .02, 0xdde3e8); e.texto('ESTUDIO JURÍDICO', 58.7, 61.5, 2.49, .13, 0x2f5a8c, .034); e.caja(65.2, 67.6, 2.4, 2.58, -.1, .02, 0xdde3e8); e.texto('COLEGIOS Y CASAS PARTICULARES', 65.25, 67.55, 2.49, .13, 0xb5453c, .034)
  e.rotulo(61.85, 62.95, 1.9, 2.35, 0xefece4, [['ABOGADO', .16, 0x2a2c30]], .05); e.rotulo(62.9, 63.7, 1.95, 2.85, 0xe2cf6e, [['EMPRESA MINERA', .1, 0x2a3c66, .2], ['COLQUIRI', .13, 0x2a3c66, .04], ['SEGURO MÉDICO', .1, 0x2a3c66, -.16]], .05)
  e.en(-r, (m) => { m.cara([[65.6, 3.35, .5], [67, 3.05, .5], [67, 3.75, .5], [65.6, 4.1, .5]], 0x2f8fb5) })
  for (const [lado, s] of [['izquierda', 56.1], ['derecha', 70.3]]) e[lado](s, fondo, -r - .5, (m) => { m.trama(0, fondo - r - .5, 3, H, 0xad7f6a, 'cemento', 2.2, 2.2); for (const y of [5.6, 8.4, 11.2]) m.pano(0, fondo - r - .5, y, y + .28, 0xb3aa9b, .02) })
})

// Casa baja de revoque áspero gris ocre.
const revoqueAsperoPlaM = medido(70.3, 80.9, (e) => {
  const muro = 0xb8ad98, H = 4.1
  e.trama(70.3, 80.9, .04, 3.3, muro, 'estuco', 1.1, 1.1, .008); e.pano(70.3, 80.9, 3.3, H, 0xc4bba6, .01, 'cemento'); e.caja(70.3, 80.9, H, H + .12, -.2, .26, 0x9c978b); e.caja(70.3, 80.9, 3.24, 3.32, 0, .06, 0xa39a87)
  e.pano(70.55, 73.2, .04, .82, 0xb9ae97, .03, 'cemento'); e.pano(75.9, 78.4, .04, .85, 0xb9ae97, .03, 'cemento'); desconchado(e, 70.6, 80.7, .9, 4, [0xa0957f, 0xcdc4b0, 0x928873], 26)
  e.pano(73.1, 74.35, .08, 2.45, 0x5c3330, .014); e.vano('porton', 73.15, 74.3, .1, 2.35, 0x7d3a38, { hojas: 2 }); e.caja(73, 74.5, 2.42, 2.56, 0, .06, 0xa39a87)
  e.pano(74.55, 74.98, .7, 2.4, 0xe9eef2, .05); e.vertical('ABOGADO', 74.76, .75, 2.35, .2, 0x2c62a5, .06)
  e.vano('porton', 74.95, 75.95, .1, 2.45, 0x7a4a45, { hojas: 2 }); e.caja(74.9, 76.1, 2.5, 2.62, 0, .06, 0xa39a87)
  e.pano(78.45, 79.85, .08, 2.3, 0xe3ddcf, .02); e.puerta(78.7, 79.2, 2.2, miel, { d: .03 }); e.pano(79.2, 79.75, .1, 2.2, 0x201e1d, .034)
  // Disco de Coca-Cola, de canto a la calle.
  for (const lado of ['izquierda', 'derecha']) e[lado](79.1 + (lado === 'derecha' ? .04 : -.04), 0, .8, (m) => { m.base(() => ovalo(m, lado === 'derecha' ? .3 : .5, 2.8, .4, .4, 0xc4222b, .01, 20)); m.fino(() => m.g.label('Coca-Cola', lado === 'derecha' ? .3 : .5, 2.8, .02, .6, .16, cal)) })
  e.caja(79.07, 79.13, 2.78, 2.82, 0, .3, 0x8a8f92)
  for (const y of [1.15, 1.72]) e.pano(80.2, 80.55, y, y + .42, 0x6e7273, .05); e.fino(() => e.linea(80.35, 2.1, 80.45, 4, .1, 0xa9a08d, .02)); pintadas(e, [[71, 72.6, 1.65, 0x7c838f], [76.4, 78.2, 1.55, 0xc4786a]])
})

// Casa roja de la esquina de Cochabamba, con zócalo de piedra clara.
const esquinaRojaPlaM = medido(80.9, 90.5, (e) => {
  const rojo = 0xb5574c, piedra = 0xb9b2a0, H = 4.75
  e.trama(80.9, 90.5, .04, H, rojo, 'estuco', 1.8, 1.8, .008); e.caja(80.9, 90.5, H, H + .14, -.2, .1, 0xd9cfb4); e.caja(87.2, 90.5, 4, 4.1, 0, .1, tinte(rojo, .85))
  e.zocalo(.85, piedra, 'sillar')
  for (const [a, b, c] of [[81.05, 81.65, 0x7a322f], [82.65, 83.6, 0x5c2a28], [85.25, 86.2, 0x5c3228], [87.6, 88.5, 0x5c3228]]) { e.pano(a - .12, b + .2, .06, 2.45, a > 85 ? 0xe3ddc9 : tinte(rojo, .82), .02); e.puerta(a, b, 2.3, c, { d: .035, hojas: 2 }) }
  e.tubo(84.55, .8, 4.4, 0x8d5148, .1); e.tubo(87.25, .1, 4.7, 0x6b3a33, .12)
  e.banderola(83.1, 2.75, 3.25, .1, .8, 0x2f5a4c, [['ABOGADA', .15, cal]]); e.rotulo(85.7, 86.55, 2.75, 3.15, 0x3b2f2a, [['TRÁMITES EN GRAL.', .1, 0xe0b23a, -.02]], .06); e.fino(() => e.pano(85.78, 86.47, 2.99, 3.07, 0xe0b23a, .066))
  pintadas(e, [[84.7, 85.1, 1.6, 0x4a3b44], [88.7, 90.2, 1.6, 0x4a3b44], [86.6, 87.4, 1.3, 0x4a3b44]])
})

export const fachadasPlataCaro = {
  torreEntiviPlaM, ventanucosPlaM, ruinosaPlaM, portoncitoPlaM, duraznoAlcoaPlaM, recercosAzulesPlaM, casonaMensulasPlaM, franjasTurquesaPlaM, esquinaMiradoresPlaM,
  adobeCaroPlaM, lamasRojasPlaM, balconCorridoPlaM, rosasGuardasPlaM, casaNormaPlaM, departamentosPlaM, revoqueAsperoPlaM, esquinaRojaPlaM,
}
