import {
  balaustres, bandera, barrotes, cal, desconchado, doble, hiladas, losa, losetas, medido, ovalo, pinon, pintadas, tapia, tejadillo, tinte, ventanaMarco,
} from './piezasAyuW'

// Ayacucho entre Camacho y Petot, acera sur: s=0 en Camacho, s=94,47 en Petot.

// Casa de jambas de sillar: la misma de la esquina de Camacho, con el largo
// lienzo encalado, faja ocre y un tejadillo blanco sobre el portal.
const jambasLargaAyuW = medido(0, 20.1, (e) => {
  const ocre = 0xd09c4c, piedra = 0xd9b67a, muro = 0xe0dac8
  e.tejado({ tipo: 'chapa', sube: 1.2, vuelo: .55, color: 0x7d6358, fascia: [.2, 0xc58a3c], agua: 'izq' }, 5.35)
  e.pano(0, 20.1, 4.25, 5.2, ocre); e.trama(0, 20.1, .9, 4.25, muro, 'estuco', 2.4, 2.4, .008); e.zocalo(1, 0xc79a5e, 'baldosa', 0, 20.1, 0xe6d8b6)
  desconchado(e, .2, 19.8, 1.05, 4.15, [0xe9e0c8, 0xcabf9f, 0xd3c8aa], 60)
  for (const [a, b, y0, y1] of [[5.35, 6.75, .1, 3.45], [9.15, 10.15, .5, 3.4], [13.25, 14.5, .2, 3.1], [17.05, 19, .15, 2.55]]) {
    for (const s of [a - .45, b]) { e.caja(s, s + .45, .9, y1 + .38, 0, .08, piedra); e.fino(() => { for (let y = 1.3; y < y1 + .35; y += .42) e.pano(s, s + .45, y, y + .03, 0xf0e4c4, .086) }) }
    e.caja(a, b, y1, y1 + .38, 0, .08, piedra); e.pano(a, b, y0, y1, 0xc58a3c, .014); const alto = Math.min(y1, 2.75)
    e.tijera(a, b, alto, 0x232326, y0); if (y1 > alto + .2) { e.pano(a, b, alto + .04, y1, 0x3a332c, .02); barrotes(e, a, b, alto + .06, y1 - .02, 0x232326, .08, .16) }
  }
  pinon(e, 16.6, 19, 3.55, 5, .95, 0xe3e1d8, piedra); for (const s of [16.85, 18.75]) { e.caja(s - .05, s + .05, 2.95, 3.55, .02, .1, piedra); e.cara([[s - .05, 3.55, .85], [s + .05, 3.55, .85], [s + .05, 2.95, .06], [s - .05, 2.95, .06]], piedra) }
  for (const s of [.12, 8.8, 19.98]) e.tubo(s, .1, 5.1, 0xd0934a, .14)
  pintadas(e, [[.6, 1.9, 1.45, 0x7a8fa0], [1.9, 3.3, 1.45, 0x2c2e36], [7.1, 7.9, 1.6, 0x5f8fb0], [11.1, 12.8, 1.75, 0x4a93b5], [15.2, 16.5, 1.5, 0x23252c]])
  e.fino(() => { for (const s of [2.2, 2.7, 3.2]) e.g.ring(e.X(s), 2.35, .034, .2, .16, .03, 0x9fb0ba, 14) })
})

// La ochava de la misma casa, con su puerta de tijera entre jambas.
export const jambasOchavaAyuW = medido(0, 3.25, (e) => {
  const ocre = 0xd09c4c, piedra = 0xd9b67a, a = .75, b = 2.5, y1 = 3.05
  e.trama(0, 3.25, .9, 3.95, 0xe0dac8, 'estuco', 2.4, 2.4, .008); e.pano(0, 3.25, 3.95, 5.2, ocre); e.zocalo(1, 0xc79a5e, 'baldosa', 0, 3.25, 0xe6d8b6); desconchado(e, .1, 3.15, 1.05, 3.8, [0xe9e4d6, 0xcfc8b4], 10)
  for (const s of [a - .45, b]) { e.caja(s, s + .45, .9, y1 + .4, 0, .08, piedra); e.fino(() => { for (let y = 1.3; y < y1 + .35; y += .42) e.pano(s, s + .45, y, y + .03, 0xf0e4c4, .086) }) }
  e.caja(a, b, y1, y1 + .4, 0, .08, piedra); e.pano(a, b, .3, y1, 0x3a332c, .014); e.tijera(a, b, 2.75, 0x232326, .3); e.caja(a - .45, b + .45, 0, .3, 0, .06, 0xc79a5e)
  for (const s of [.08, 3.17]) e.tubo(s, .1, 5.1, 0xd0934a, .14); e.garabato(.9, 2.6, 3.75, 0xa9a08c)
  // Faldón del chaflán, entre los de las dos calles.
  const q = .55, t = q * Math.tan(Math.PI / 8); e.cara([[-t, 5.32, q], [3.25 + t, 5.32, q], [1.95, 6.55, -3], [1.3, 6.55, -3]], 0x7d6358); e.caja(-t, 3.25 + t, 5.12, 5.32, 0, q, 0xc58a3c)
})

// Casa de sillares fingidos gris lila, con pretil de pilastrones blancos y
// ventanas altas de carpintería geométrica.
const sillaresLilaAyuW = medido(20.1, 42.9, (e) => {
  const lila = 0xbab7b6, junta = 0xeceae6, blanco = 0xebe8e2, madera = 0x6b4638, H = 7.2
  e.trama(20.1, 42.9, 1.5, 5, lila, 'estuco', 2.2, 2.2, .006); hiladas(e, 20.1, 42.9, 1.5, 4.9, .5, .82, junta, { grosor: .05, d: .016 }); e.pano(20.1, 42.9, 6, H - .35, 0xc2b9ba, .008)
  e.zocalo(1.5, 0xa3988c, 'mamposteria'); e.caja(20.1, 42.9, 1.5, 1.58, 0, .08, 0x9a9086)
  for (const [y0, y1, v] of [[4.95, 5.06, .1], [5.14, 5.34, .22], [5.34, 5.42, .3], [5.78, 5.88, .14], [5.88, 6, .24]]) e.caja(20.1, 42.9, y0, y1, 0, v, blanco)
  e.caja(20.1, 42.9, H - .35, H - .2, 0, .12, blanco); e.caja(20.1, 42.9, H - .2, H, -.3, .2, blanco)
  for (const [a, b, y] of [[20.4, 21, 7.5], [23.9, 24.6, 7.5], [25.7, 26.6, 7.95], [29.7, 30.4, 7.5], [33.3, 34, 7.5], [38.8, 39.5, 7.5], [42.2, 42.88, 7.5]]) { e.caja(a, b, 6, y, -.25, .1, blanco); e.caja(a - .06, b + .06, y - .1, y, -.3, .18, tinte(blanco, 1.03)) }
  const ventanal = (a, b, y0, y1) => {
    e.marco(a, b, y0, y1, .1, 0xd6d0c8, .06, true); e.ventana(a, b, y0, y1, madera, { hojas: 2, tile: 'cortina' }); e.pano(a, b, y1 - .55, y1 - .47, madera, .1)
    e.fino(() => { const m = (a + b) / 2; for (const [p, q] of [[a, m], [m, b]]) { for (const k of [.33, .67]) e.pano(p + (q - p) * k - .012, p + (q - p) * k + .012, y0 + .05, y1 - .55, 0x3f342e, .115); for (const k of [.2, .45, .7]) e.pano(p + (q - p) * (k < .4 || k > .6 ? 0 : .33), p + (q - p) * (k < .4 || k > .6 ? .67 : 1), y0 + (y1 - y0 - .55) * k, y0 + (y1 - y0 - .55) * k + .025, 0x3f342e, .115) } })
  }
  for (const [a, b] of [[26.7, 27.65], [29.4, 30.45]]) { ventanal(a, b, 1.7, 3.8); balaustres(e, a - .12, b + .12, .6, 1.5, 0xefece6, .14, .2) }
  for (const [a, b] of [[36.3, 37.1], [39.6, 40.7]]) { ventanal(a, b, 1.5, 3.3); e.pano(a - .1, b + .1, .45, 1.35, 0xa9bcc4, .03); for (const k of [.27, .73]) { const s = a - .1 + (b - a + .2) * k; e.base(() => ovalo(e, s, .9, .2, .36, 0xe4e0d8, .04, 14)); e.fino(() => e.g.ring(e.X(s), .9, .046, .1, .2, .04, 0xb9c6cb, 12)) } }
  e.marco(22.8, 23.5, .8, 3.9, .12, 0xd6d0c8, .06); e.puerta(22.8, 23.5, 3.9, madera, { y0: .8, montante: .5 }); barrotes(e, 22.92, 23.38, 1.9, 3.3, 0x3f342e, .1, .15); e.caja(22.7, 23.6, 0, .4, 0, .4, 0x9a9086); e.caja(22.75, 23.55, .4, .8, 0, .16, 0xa39990)
  e.marco(32.7, 33.7, .4, 3.62, .14, 0xd6d0c8, .06); e.puerta(32.7, 33.7, 3.6, 0x5a4238, { y0: .45, hojas: 2, montante: .35, paneles: 0x4a352c }); e.caja(32.6, 33.8, 0, .45, 0, .2, 0xa39990); e.numero(33.4, 3.88, '1087')
  pintadas(e, [[31.1, 31.8, 1.75, 0x24262c], [31.8, 32.3, 1.7, 0x24262c], [40.9, 41.6, 1.45, 0x24262c]]); e.izquierda(20.1, 7.5, 0, (m) => m.trama(0, 7.5, 5.2, H, 0xb09f8c, 'estuco', 2.4, 2.4)); e.derecha(42.9, 7.5, 0, (m) => m.trama(0, 7.5, 5, H, 0xb09f8c, 'estuco', 2.4, 2.4))
})

// Casa vieja de adobe encalado: alero de chapa muy volado, recercos con
// cornisa y zócalo de piedra rosada.
const encaladaViejaAyuW = medido(42.9, 52, (e) => {
  const enc = 0xe0d8c4, piedra = 0xb98a80
  e.trama(42.9, 52, 1.3, 4.9, enc, 'estuco', 2.4, 2.4, .006); e.tejado({ tipo: 'chapa', sube: .7, vuelo: .75, color: 0x9a8568, hastial: 0xb39a7a }, 5.3)
  e.fino(() => { for (const y of [4.75, 4.92, 5.08]) e.pano(42.9, 52, y, y + .025, 0xa8997c, .03) }); e.caja(42.9, 52, 4.62, 5.25, 0, .1, 0xcabb98); e.caja(42.9, 52, 4.9, 5.25, 0, .4, 0xb9a57f)
  e.zocalo(1.3, piedra, 'mamposteria'); desconchado(e, 43, 51.9, 1.4, 4.5, [0xcabd9f, 0xb9a585, 0xe9e3d2, 0xd3c6aa], 50)
  const recerco = (a, b, y1, y0 = .1) => { e.marco(a, b, y0, y1, .3, 0xe9e4d6, .07); e.caja(a - .45, b + .45, y1 + .3, y1 + .42, 0, .16, 0xd9d0ba); e.caja(a - .55, b + .55, y1 + .42, y1 + .54, 0, .26, 0xe4ddca) }
  recerco(44.45, 45.8, 3.65, 1.4); e.pano(44.45, 45.8, 1.35, 3.65, 0xe6e0cf, .02); e.pano(44.5, 45.3, 1.5, 2.42, 0xb3a68c, .024); e.ventana(44.55, 45.2, 1.52, 2.36, 0x8a7a64, { hojas: 2, tile: 'cristal', d: .035 })
  recerco(47.1, 48.05, 3.5); e.pano(47.1, 48.05, 2.15, 3.5, 0xe2dac6, .024); e.puerta(47.12, 48, 2.12, 0x6a4a3e, { hojas: 2, marco: 0x4c342b, paneles: 0x573b31 }); e.pano(47.35, 47.75, 3.1, 3.24, 0x2a3040, .04)
  recerco(50.1, 51.25, 3.35); e.puerta(50.12, 51.2, 2.5, 0x8d3a42, { hojas: 2, marco: 0x63262c, paneles: 0x7a2f36 }); e.pano(50.12, 51.2, 2.55, 2.75, 0x7f99a0, .03); e.pano(50.12, 51.2, 2.75, 3.32, 0x7a4a32, .03); e.numero(50.65, 3.52, '1037')
  e.medidor(48.7, .55); pintadas(e, [[51.35, 51.9, 2.1, 0x4a5a78]]); e.derecha(52, 6, 0, (m) => m.trama(0, 6, 0, 5.3, 0xb3936f, 'estuco', 2.2, 2.2))
})

// Tapia encalada y portón de barrotes rojos bajo un tejadillo de garaje.
const tapiaRosadaAyuW = medido(52, 60.7, (e) => {
  const blanco = 0xe6e4de
  losa(e, 52, 60.7, 1.05, 0xb1aba0, .15); e.cara([[52, .05, -1], [60.7, .05, -1], [60.7, .05, -13], [52, .05, -13]], 0xa89a86)
  e.en(-.95, (m) => {
    tapia(m, 52, 57.45, 3.2, blanco, { teja: 0xc9c6be }); m.trama(52, 57.45, .1, 3.15, blanco, 'estuco', 2.6, 2.6, .006); m.zocalo(.55, 0xbcb7ad, undefined, 52, 57.45)
    for (const s of [57.45, 60.55]) m.caja(s, s + .15, 0, 3.3, -.3, .05, cal); m.pano(57.6, 60.55, .1, 3.1, 0x2f2623, -.22)
    m.caja(57.6, 60.55, 2.95, 3.12, -.1, -.02, 0x7a2f28); m.base(() => { for (let s = 57.65; s < 60.5; s += .26) m.caja(s, s + .13, .12, 2.95, -.1, -.03, 0x8d3a30) }); for (const y of [.25, 1.3]) m.caja(57.6, 60.55, y, y + .1, -.12, -.02, 0x7a2f28); m.caja(59.45, 59.6, .1, 2.95, -.1, 0, 0x6d2a24)
    tejadillo(m, 57.3, 60.7, 3.3, 3.75, .75, 0xd6d2c8); m.garaje(58.6, 2.4, .02, .5)
    pintadas(m, [[52.6, 53.6, 1.7, 0x4a93b5], [53.8, 54.6, 1.65, 0x4a93b5], [54, 55, 1.4, 0xc8493c], [55.1, 55.8, 1.65, 0x4a4c50]])
  })
  // Muro rosado de la nave del fondo, con su aguada inclinada.
  e.cara([[54.4, 0, -7], [60.7, 0, -7], [60.7, 7.7, -7], [54.4, 4.6, -7]], 0xb98a7c); e.pano(56.4, 57.5, 3.7, 4.3, 0x4c4340, -6.96); e.cara([[54.3, 4.55, -6.9], [60.7, 7.7, -6.9], [60.7, 7.85, -6.9], [54.3, 4.7, -6.9]], 0xd9cbbd)
})

// Edificio blanco de franjas salmón y vidrio oscuro, volado sobre el bajo.
const franjasSalmonAyuW = medido(60.7, 69.6, (e) => {
  const blanco = 0xeceae6, salmon = 0xdf7f68, v = .1, z = 11, H = 12.3, cuerpo = 66.3
  e.caja(60.7, 69.6, 0, 3.3, -z, -.95, 0x93877b); losa(e, 60.7, 69.6, .97, 0xa9a298, .15)
  e.caja(60.7, cuerpo, 3.3, H, -z, v - .28, 0x3a4348); e.caja(cuerpo, 69.6, 3.1, H, -z, v, blanco)
  for (const [y0, y1, c, d] of [[3.3, 4.6, blanco, 0], [4.65, 5.9, salmon, .06], [7.75, 8.55, blanco, 0], [8.65, 10, salmon, .06], [11.75, H, blanco, 0]]) e.caja(60.7, cuerpo - .05, y0, y1, -.5, v + d, c)
  e.fino(() => { for (const y of [4.7, 8.7]) for (const s of [62.3, 65.8]) e.pano(s, s + .05, y, y + 1.15, 0x4c4a4a, v + .07) })
  e.en(v - .27, (m) => { for (const [y0, y1] of [[5.9, 7.75], [10, 11.75]]) { m.pano(60.75, cuerpo - .05, y0, y1, 0xaab4b8, .006, 'cristal'); m.reticula(60.8, cuerpo - .1, y0, y1, 5, [], 0x5d6467, .03, .07); m.caja(62.05, 62.2, y0, y1, 0, .2, 0x3a3f42) } })
  // Cuerpo ciego con ventanal vertical y franja salmón al pie.
  e.pano(67.75, 68.75, 5.4, 11.6, 0x3d3a38, v + .01); e.en(v + .01, (m) => { m.pano(67.85, 68.65, 5.5, 11.5, 0xc9d0cf, .01, 'visillo'); m.reticula(67.8, 68.7, 5.45, 11.55, 2, [7.4, 9.5], 0x4a4a4a, .03, .07) }); e.cara([[68.9, 3.1, v + .012], [69.6, 3.1, v + .012], [69.6, 5.8, v + .012], [69.3, 4.4, v + .012]], salmon)
  // Bajo retirado.
  e.en(-.95, (m) => {
    m.trama(60.7, 69.6, .1, 3.25, 0x93877b, 'estuco', 2.4, 2.4, .006); m.pano(60.7, 66.4, .15, 1.1, 0xbcb8b0, .012); m.caja(60.7, 66.5, 1.08, 1.2, 0, .12, 0xa9a298); m.ventana(62.1, 65.6, 1.35, 3.05, 0x4a423c, { hojas: 4, tile: 'oficina' }); barrotes(m, 62.1, 65.6, 1.35, 3.05, 0x2b2a2a, .15, .2)
    m.puerta(67.2, 68.35, 2.8, 0x4a4643, { hojas: 2 }); m.puerta(68.75, 69.5, 2.55, 0xb0603a, { marco: 0x7d4026 }); m.medidor(66.75, .9); m.caja(66.35, 66.6, .1, 3.2, 0, .1, 0x877b70)
  })
  for (const [lado, s] of [['izquierda', 60.7], ['derecha', 69.6]]) e[lado](s, z, 0, (m) => m.trama(0, z, 3.4, H, 0xdedbd5, 'estuco', 2.8, 2.8))
})

// Bajo de laja con el cartel volado de un distribuidor de copiadoras.
const aepralAyuW = medido(69.6, 78.4, (e) => {
  const crema = 0xd8c7a0
  e.pano(69.6, 78.4, .04, 4.6, 0x8a7c66, .006); losetas(e, 69.6, 78.4, .1, 2.42, .48, .78, [0x958a72, 0xa08b6b, 0x918c76, 0x988369, 0x8b8772], 0x5f5647); losetas(e, 69.6, 78.4, 2.64, 4.3, .48, .83, [0x8f8c76, 0x978a6e, 0x868773, 0x9b896c], 0x5f5647)
  for (const y of [2.42, 4.32]) { e.caja(69.6, 78.4, y, y + .22, 0, .05, crema); e.fino(() => { for (let s = 69.9; s < 78.3; s += .52) { const x = e.X(s), m = y + .11; e.g.quad([x - .08, m, .056], [x, m - .08, .056], [x + .08, m, .056], [x, m + .08, .056], 0x9a4a36) } }) }
  e.puerta(71, 71.85, 2.42, 0x9a6a3c, { y0: .15, tile: 'cristal' }); e.puerta(74.7, 75.75, 2.35, 0xa5562f, { y0: .2, marco: 0x6d3820, paneles: 0x8d4726 }); e.caja(74.55, 75.9, 0, .2, 0, .3, 0x9b9384)
  // Cartel en caja, sobre la línea del bajo.
  e.caja(69.6, 78.35, 4.75, 6.9, -.1, .85, 0xf0efec); e.caja(69.55, 78.4, 4.7, 4.78, -.1, .88, 0x9aa0a4)
  e.en(.86, (m) => { m.pano(69.7, 78.25, 5.02, 5.1, 0xc4303a, .006); m.pano(69.7, 78.25, 6.62, 6.68, 0x9fb0c6, .006); m.texto('AEPRAL', 69.8, 74.2, 5.92, 1.15, 0x33506f, .012); m.texto('Canon', 75, 78.1, 5.9, 1.05, 0xc4252f, .012) })
  e.izquierda(69.6, 0, .85, (m) => { m.texto('Canon', .06, .8, 5.95, .34, 0xc4252f, .02) })
  e.derecha(78.36, 0, .85, (m) => { m.texto('Canon', .06, .8, 6.1, .3, 0xc4252f, .02); m.fino(() => { m.g.ring(m.X(.42), 5.45, .02, 0, 0, .18, 0x3f8f4a, 12); m.g.ring(m.X(.52), 5.55, .024, 0, 0, .07, 0xd0a23a, 8) }) })
  e.caja(78.16, 78.34, 0, 7, .72, .9, 0x7a332c); e.caja(78.16, 78.34, 4.5, 4.68, 0, .9, 0x7a332c); e.pano(77.9, 78.4, .1, 2.4, 0xbab4a6, .02); bandera(e, 78.1, 3)
  e.caja(69.6, 78.4, 4.55, 4.62, -7, .1, 0x9a9388)
})

// Casa de adobe de dos plantas: revoque caído arriba y carpinterías rojas.
const adobeRojoAyuW = medido(78.4, 91.87, (e) => {
  const revoque = 0xc9b999, adobe = 0xb09468, H = 7.6, rojo = 0xa8433a
  e.trama(78.4, 91.87, .8, H, revoque, 'estuco', 2.8, 2.8, .006); e.trama(78.4, 84.5, 5.75, H, adobe, 'estuco', 1.4, 1.4, .012); hiladas(e, 78.4, 84.5, 5.75, H, .15, .4, 0x8d7450, { d: .02, grosor: .025 })
  e.pano(78.4, 80.4, .8, 5.75, 0xd9d1bd, .014); e.pano(84.5, 85.2, 6.2, 7.45, 0xd6cfbf, .016); e.caja(78.4, 91.87, H, H + .12, -.4, .16, 0xb3a184)
  desconchado(e, 78.5, 91.6, 1, 5.6, [0xb7a586, 0xd6c9ac, 0xa8946f], 50); desconchado(e, 85.4, 91.6, 5.6, 7.4, [0xd3c6aa, 0xb9a988], 16); e.zocalo(.85, 0xa8a094, 'mamposteria')
  for (const [a, b] of [[79, 80.45], [83.05, 84.2], [85.7, 86.9], [89.1, 90]]) { e.pano(a - .1, b + .1, 4.05, 5.35, 0xdcd3be, .02); e.ventana(a, b, 4.2, 5.2, 0x7d3f36, { hojas: b - a > 1.2 ? 3 : 2, cuadros: 2, tile: 'cristal' }); e.caja(a - .16, b + .16, 4.02, 4.16, 0, .16, 0xc3b698) }
  for (const [a, b] of [[79.8, 80.95], [83, 84.2]]) { e.pano(a - .1, b + .1, .1, 2.5, 0xd9d0bc, .02); e.puerta(a, b, 2.4, rojo, { y0: .12, hojas: 2, marco: 0x7a2c26, paneles: 0x95382f }) }
  for (const [a, b] of [[85.75, 86.75], [88.95, 89.9]]) { ventanaMarco(e, a, b, 1.35, 2.35, 0x7d3f36, 0xd9d0bc, { hojas: 2, tile: 'cortina', reja: 0x9a3a30 }); e.caja(a - .14, b + .14, 1.2, 1.33, 0, .12, 0xc3b698) }
  // Banderola morada, ilegible en las tomas.
  e.caja(80.85, 80.91, 3, 5, .1, 1.35, 0x3a2f45); e.caja(80.83, 80.93, 4.94, 5.02, .02, 1.38, 0x2b2a2c); e.caja(80.83, 80.93, 2.96, 3.04, .02, 1.38, 0x2b2a2c); e.fino(() => { e.g.box(e.X(80.88), 4.3, .75, .08, .1, .7, 0xb39a5a); e.g.box(e.X(80.88), 3.6, .75, .08, .05, .8, 0x8d7a56) })
  e.medidor(84.7, .55); e.tubo(84.45, .9, 3.3, 0xb3a68c, .06); pintadas(e, [[81.3, 82.7, 1.7, 0x4a9aa8], [81.6, 82.6, 1.4, 0xc05a4a], [87, 88.6, 1.6, 0xc8493c], [85.9, 88.8, 2.75, 0x6a6660]])
  e.izquierda(78.4, 8, 0, (m) => m.trama(0, 8, 4.6, H, adobe, 'estuco', 1.6, 1.6))
})
export const cocaOchavaAyuW = medido(0, 3.68, (e) => {
  const revoque = 0xd6cbb3, H = 7.6
  e.trama(0, 3.68, .04, H, revoque, 'estuco', 2.4, 2.4, .006); e.caja(0, 3.68, H, H + .12, -.4, .16, 0xb3a184); desconchado(e, .1, 3.6, 3.6, 7.3, [0xb39a72, 0xc6b594, 0xa68b62], 18); desconchado(e, 1.6, 3.4, 5.6, 7, [0xa68b62, 0x9a7f58], 9, .02)
  e.pano(0, 3.68, .04, .55, 0xb8352f, .02); e.pano(0, 3.68, .55, 1, cal, .02)
  e.pano(1.15, 2.5, .1, 2.45, 0xe0d8c6, .018); e.vano('tienda', 1.25, 2.4, .15, 2.35, 0x4a3029, { tile: 'abarrotes' })
  e.ventana(1.25, 2.4, 4.2, 5.25, 0x8a3f34, { hojas: 3, cuadros: 2, tile: 'cristal' }); e.caja(1.05, 2.6, 4.02, 4.16, 0, .18, 0xc9bda2)
  // Toldo rojo de refrescos y disco del mismo anuncio.
  const rojo = 0xc2242c
  e.cara([[.5, 2.75, 1], [3.2, 2.75, 1], [3.2, 3.3, .02], [.5, 3.3, .02]], 0xc9636a); for (const s of [.5, 3.2]) doble(e, [s, 2.4, .02], [s, 2.4, 1], [s, 2.75, 1], [s, 3.3, .02], rojo); e.caja(.5, 3.2, 2.4, 2.76, .97, 1, rojo)
  e.fino(() => { for (const [a, b] of [[.58, 1.4], [1.45, 2.25], [2.3, 3.1]]) e.texto('Coca-Cola', a, b, 2.57, .2, cal, 1.02) })
  e.base(() => e.g.ring(e.X(3), 1.65, .04, 0, 0, .42, rojo, 22)); e.texto('Coca-Cola', 2.65, 3.35, 1.65, .2, cal, .055)
})

export const ayacuchoSurAyuW = {
  jambasLargaAyuW, jambasOchavaAyuW, sillaresLilaAyuW, encaladaViejaAyuW, tapiaRosadaAyuW, franjasSalmonAyuW, aepralAyuW, adobeRojoAyuW, cocaOchavaAyuW,
}
