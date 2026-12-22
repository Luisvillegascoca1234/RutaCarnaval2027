import {
  afiches, balaustres, barrotes, cal, desconchado, discoTigo, doble, entramado, hiladas, losa, medido, pintadas, poste, tapia, tinte, ventanaMarco,
} from './piezasAyuW'

// Junín entre Camacho y Linares, acera sur: s=0 en Camacho, s=140,62 en Linares.

// Casa crema de la esquina de Camacho: balcón corrido y zócalo celeste. Las
// cotas son las de su cara de Camacho (mierPetot.js).
const crema = 0xd8c79c, roble = 0x4a3a34, celeste = 0x4a9cc4
const cuerpoEntel = (e, a, b) => {
  e.pano(a, b, .1, 3, 0xe9e2cf, .008); e.pano(a, b, .1, 1.05, celeste, .012); hiladas(e, a, b, .1, 1.05, .24, .4, 0x9fcbe0, { d: .018, grosor: .02 }); e.pano(a, b, 3, 6.45, crema, .008)
}
const cremaEntelAyuW = medido(1.5, 2.9, (e) => {
  cuerpoEntel(e, 1.5, 2.9); e.caja(1.4, 2.9, 3, 3.15, 0, .7, 0x4a3a34); e.caja(1.4, 2.98, 6.44, 6.62, -.2, .5, 0xe9e4d6); e.baranda(1.5, 2.85, 3.15, .62, .9, 0xe9e4d6, true)
  e.ventana(1.65, 2.75, 4.1, 5.7, roble, { hojas: 3, tile: 'visillo' }); e.ventana(1.65, 2.75, 1.25, 2.55, roble, { hojas: 3, tile: 'cortina', reja: roble })
  e.derecha(2.9, 9, 0, (m) => m.trama(0, 9, 3.2, 6.5, 0xc4b08c, 'estuco', 2.4, 2.4))
})
export const entelOchavaAyuW = medido(0, 2.12, (e) => {
  cuerpoEntel(e, 0, 2.12); e.caja(-.35, 2.47, 3, 3.15, 0, .7, 0x4a3a34); e.caja(-.4, 2.5, 6.44, 6.62, -.6, .9, 0xe9e4d6); e.baranda(-.3, 2.42, 3.15, .62, .9, 0xe9e4d6, true)
  e.puerta(.6, 1.5, 5.6, 0x6b5648, { y0: 3.2, hojas: 2, montante: .5 }); e.puerta(.55, 1.6, 2.6, 0x6b4a36, { hojas: 2 }); e.tijera(.55, 1.6, 2.6, 0x4f3a2e)
  e.texto('AQUÍ', .06, .5, 2.35, .15, 0x2f6fb4); e.texto('ENTEL', .03, .53, 2.12, .15, 0x2f6fb4)
  e.cara([[-.4, 6.62, .9], [2.5, 6.62, .9], [1.9, 7.4, -1.6], [.2, 7.4, -1.6]], 0x9a948c)
})

// «Imagen Impresores»: casa blanca de calamina oxidada con raya naranja.
const raya = (e, a, b) => { e.pano(a, b, .95, 1.03, 0xc97a4a, .02); e.pano(a, b, .04, .42, 0x5a6690, .02) }
const imprentaAyuW = medido(2.9, 7.6, (e) => {
  e.trama(2.9, 7.6, .04, 3.4, 0xeeedea, 'estuco', 2.6, 2.6, .006); raya(e, 2.9, 7.6); e.tejado({ tipo: 'onda', sube: .75, vuelo: .3, color: 0xa8806c, hastial: 0xdedbd4, fondo: 6, parches: [[.1, .3, .1, .8, 0x8d5f4c], [.5, .62, .3, 1, 0x935f4a], [.75, .9, 0, .6, 0x9a6a55]] }, 3.5)
  e.ventana(4, 4.6, 2.4, 3.25, 0xa9a49b, { hojas: 2, tile: 'cristal' })
  e.rotulo(4.9, 7, 2.15, 3.2, 0xe3d5b0, [['IMAGEN IMPRESORES', .2, 0x2f3a6a, 0, .28], ['Diseño - Impresión - Acabados', .1, 0x4a4a4c, -.34]], .1); e.fino(() => { for (const [k, c] of [[0, 0xd98a3a], [1, 0xb5403a], [2, 0x3a5a9a]]) e.g.ring(e.X(5.25), 2.62, .118, .09 + k * .06, .11 + k * .07, .035, c, 12) })
  e.vano('tienda', 5.05, 6, .1, 1.7, 0x55504a, { tile: 'oficina' }); e.pano(6, 7.55, .1, 1.72, 0x4a4540, .016); e.tijera(6, 7.55, 1.72, 0xe3e2dd)
  pintadas(e, [[3.5, 3.95, 1.4, 0xd99a4a], [4.1, 4.75, 1.4, 0xb9cbd6]])
})
// Garaje blanco con rejilla y aviso naranja.
const garajeBlancoAyuW = medido(7.6, 12.3, (e) => {
  e.trama(7.6, 12.3, .04, 3.2, 0xedecea, 'estuco', 2.6, 2.6, .006); raya(e, 9.9, 12.3); e.caja(7.6, 12.3, 3.2, 3.32, -.4, .1, 0xcac7be)
  e.pano(8, 9.8, .06, 1.9, 0xe3e2de, .02); e.pano(8, 9.8, 1.6, 1.88, 0x4a4c4e, .024); barrotes(e, 8, 9.8, 1.6, 1.88, 0xe6e5e0, .05, .11); e.fino(() => { e.pano(8.89, 8.92, .08, 1.6, 0xa9a7a0, .03); for (const y of [.5, 1.05]) e.pano(8, 9.8, y, y + .025, 0xbcbab3, .028) }); e.pano(8.35, 8.65, 1.2, 1.52, 0xdf7a32, .03)
  e.pano(10.35, 11.2, 1.55, 1.75, 0x4a4c4e, .02); barrotes(e, 10.35, 11.2, 1.55, 1.75, 0xe6e5e0, .05, .11); e.medidor(9.95, 1.35); e.medidor(11.75, 1.4); e.medidor(12.1, 1.3); pintadas(e, [[10.4, 11, 1.25, 0xb9cbd6]])
  e.caja(8, 9, 3.3, 4, -5, -4.6, 0xb9826c)
})
// Casa blanca de teja donde se copiaban autopartes en fibra.
const fibraAyuW = medido(12.3, 17.4, (e) => {
  e.trama(12.3, 17.4, .04, 3.2, 0xeeedea, 'estuco', 2.6, 2.6, .006); raya(e, 12.3, 17.4); e.tejado({ tipo: 'teja', sube: .85, vuelo: .35, color: 0xa98a74, hastial: 0xdedbd4, fondo: 6 }, 3.2)
  e.vano('tablas', 14.45, 15.5, .1, 1.9, 0xe4e2dc); e.pano(14.45, 15.5, 1.68, 1.9, 0x4a3a30, .05); for (const [t, y] of [['COPIA', 1.52], ['DE AUTOPARTES', 1.37], ['EN FIBRA', 1.22]]) e.texto(t, 14.5, 15.45, y, .12, 0x35508a, .07)
  e.pano(12.95, 13.3, .3, .72, 0x4a4c4e, .02); barrotes(e, 12.95, 13.3, .3, .72, 0xd9d7d0, .04, .09)
  e.pano(17, 17.34, .8, 1.95, 0xd9cf62, .03); e.vertical('ABOGADO', 17.17, .85, 1.9, .12, 0x2a2c30, .038); pintadas(e, [[13.6, 14.3, 1.6, 0x9fc3d6], [13.6, 14.3, 1.15, 0x2a2c30], [16, 16.9, 1.05, 0x2a2c30]])
})

// Edificio rosado de tres plantas sobre un soportal de puestos.
const soportalRosadoAyuW = medido(17.4, 26.1, (e) => {
  const rosa = 0xb58d78, claro = 0xe0cfae, H = 6.6, z = 9, m0 = -1.3
  e.caja(17.4, 26.1, 2, 4.45, -z, 0, rosa); e.caja(17.4, 24.1, 4.45, H, -z, 0, rosa); e.caja(17.4, 26.1, 0, 2, -z, m0, 0x8d7565); losa(e, 17.4, 26.1, -m0, 0xb5ada0, .15)
  e.trama(17.4, 26.1, 2.1, 4.3, rosa, 'estuco', 2.6, 2.6, .006); e.trama(17.4, 24.1, 4.4, 5.7, rosa, 'estuco', 2.6, 2.6, .006); e.pano(17.4, 24.1, 5.72, H, claro, .008); e.caja(17.4, 26.1, 1.96, 2.12, -.1, .06, claro); e.caja(17.4, 26.1, 4.2, 4.42, -.1, .06, claro); e.caja(17.2, 24.4, H, H + .14, -z, .45, 0xc9c6be); e.caja(17.4, 17.55, 2, H, 0, .05, claro)
  for (const y of [3, 5]) for (const [a, b, n] of [[17.7, 19, 4], [21, 22.55, 4]]) { e.ventana(a, b, y, y + .85, 0x5a3a2c, { hojas: n, tile: 'visillo' }); e.caja(a - .1, b + .1, y - .12, y, 0, .14, claro) }
  for (const y of [3.35, 5.25]) for (const [a, b] of [[19.8, 20.4], [23.2, 23.8]]) { e.ventana(a, b, y, y + .45, 0x5a3a2c, { hojas: 2, tile: 'cristal' }); e.caja(a - .1, b + .1, y - .1, y, 0, .12, claro) }
  e.ventana(24.55, 25.9, 3, 3.95, 0x5a3a2c, { hojas: 4, tile: 'cortina' }); e.caja(24.4, 26, 2.86, 3, 0, .14, claro)
  // Terraza del último cuerpo bajo un toldo rayado.
  e.caja(24.1, 26.1, 4.42, 4.95, -.12, 0, rosa); e.caja(25.98, 26.1, 4.42, 4.95, -4, 0, rosa); e.base(() => { for (let k = 0; k < 14; k++) { const a = 24.15 + k * .157, c = k % 2 ? 0x3f9a6a : 0xe6ece4; e.cara([[a, 6.05, -.6], [a + .157, 6.05, -.6], [a + .157, 6.1, .05], [a, 6.1, .05]].reverse(), tinte(c, .9)); e.pano(a, a + .157, 5 + (k % 3) * .04, 6.1, c, .07) } }); for (const s of [24.2, 26.05]) poste(e, s, 4.9, 6.05, -.05, 0x7a7c7a, .03)
  // Soportal: puerta de madera, puestos azules y mercadería.
  e.en(m0, (m) => { m.pano(17.5, 26, .1, 1.98, 0x3c332d, .01); m.puerta(18, 18.6, 1.95, 0x9a6234); for (const [a, b, t] of [[19.2, 21.6, 'abarrotes'], [22.2, 23.9, 'abarrotes'], [24.5, 25.7, 'oficina']]) m.vano('tienda', a, b, .1, 1.95, 0x54483e, { tile: t }) })
  for (const s of [17.5, 21.95, 24.2, 25.95]) e.caja(s - .12, s + .12, 0, 2, -.3, -.06, tinte(rosa, .95))
  for (const [a, b] of [[18.9, 21.5], [22.1, 23.9]]) { doble(e, [a, 1.95, -.75], [b, 1.95, -.75], [b, 1.72, .42], [a, 1.72, .42], 0x4468b0); for (const s of [a + .05, b - .05]) poste(e, s, .1, 1.74, .38, 0x9a9c9c, .018); e.caja(a + .2, b - .3, .1, .62, -.7, -.12, 0x2f5290); e.fino(() => { for (let k = 0; k < 9; k++) { const s = a + .3 + k * (b - a - .7) / 9; e.caja(s, s + .16, .62, .78 + (k % 3) * .05, -.6, -.2, [0xc8493c, 0xe0b23a, 0x4f9a5a, 0xe6e2d8][k % 4]) } }) }
  desconchado(e, 18, 23.8, 2.2, 2.7, [0xcfb39f, 0xd9c3b0], 10); e.izquierda(17.4, z, 0, (m) => entramado(m, 0, z, 3.2, H, 0xdf9f86, 0xb5ada0)); e.derecha(26.1, z, 0, (m) => m.trama(0, z, 2.2, 4.4, 0xc4a18c, 'estuco', 2.4, 2.4))
})

// Casa blanca larga con la tiendita de recargas y fotocopias.
const fotocopiasAyuW = medido(26.1, 40.1, (e) => {
  const H = 3.9
  e.trama(26.1, 40.1, .9, H, 0xeeedeb, 'estuco', 2.8, 2.8, .006); e.pano(26.1, 40.1, .04, .92, 0xd9c3b9, .008); e.caja(26.1, 40.1, H, H + .1, -.4, .12, 0xc9c6be)
  e.ventana(27.4, 28.1, 1, 1.82, 0x5a3a30, { hojas: 2, tile: 'cristal', reja: 0x4a3a34 }); e.vano('tienda', 30.25, 31, .1, 1.7, 0x54483e, { tile: 'abarrotes' }); e.pano(29.85, 30.2, .8, 1.7, 0x8fc0d9, .03); e.banderola(30.62, 1.85, 2.2, .1, .45, 0x274a9c, [['tigo', .15, cal]])
  // Caballetes de «Fotocopias» en la puerta.
  for (const s of [31.3, 33]) { e.caja(s, s + .3, .15, 1.15, .16, .22, 0x3a5a7c); e.vertical('FOTOCOPIAS', s + .15, .2, 1.1, .085, 0xf0e6c8, .232) }
  e.puerta(33.9, 34.7, 1.8, 0x7a2f33, { marco: 0x55201f, y0: .15 }); e.medidor(34.95, 1.55); e.medidor(35.25, 1.55); e.ventana(37.4, 38.5, 1, 1.68, 0x8d3a32, { hojas: 4, tile: 'cortina', reja: 0x7a2f2a }); e.fino(() => e.linea(35.1, 1.6, 35.15, 3.6, .02, 0x9a9893, .02))
  pintadas(e, [[26.3, 27.1, 1.2, 0x2f3034], [28.9, 29.5, 1.25, 0xa9cfe0], [36.6, 37.2, 1.4, 0xa9cfe0]]); desconchado(e, 26.3, 39.9, .1, .85, [0xe6d6cf, 0xc9b0a6], 12)
})

// Adobe encalado de teja, con un mural de propaganda sin letras.
const adobeLargoAyuW = medido(40.1, 57.5, (e) => {
  const enc = 0xdedbd3
  e.trama(40.1, 57.5, .04, 2.8, enc, 'estuco', 2.6, 2.6, .006); e.zocalo(.45, 0xa39888, 'mamposteria'); e.tejado({ tipo: 'teja', sube: 1.15, vuelo: .5, color: 0xa3856f, hastial: 0xc4b79f, fondo: 6.5, parches: [[.1, .5, 0, .16, 0xb9958a]] }, 2.85)
  desconchado(e, 40.2, 49.3, .4, 2.6, [0xc9c2b3, 0xb5aa96, 0xeae8e2], 40); e.tubo(41, .1, 2.7, 0x6a6f74, .12); e.pano(41.5, 42.45, .1, 2.45, 0x4f4a44, .012); e.puerta(41.5, 42.05, 2.4, 0x8d3f34, { y0: .2 })
  e.marco(45.4, 47.6, 1.4, 2.5, .1, 0xc9c2b3, .05, true); e.ventana(45.4, 47.6, 1.4, 2.5, 0x6a6058, { hojas: 4, tile: 'cristal' }); e.fino(() => { for (let k = 0; k < 8; k++) { const s = 45.42 + k * .27; e.linea(s, 1.42, s + .27, 2.48, .018, 0x8d8a84, .16); e.linea(s + .27, 1.42, s, 2.48, .018, 0x8d8a84, .16) } }); e.ventana(48.6, 49.35, 2.05, 2.42, 0x5a5048, { hojas: 2, tile: 'cristal', reja: 0x4a4440 })
  mural(e, 49.5, 57.5); e.ventana(51.25, 52.2, 1.15, 2.2, 0x5a4a40, { hojas: 2, tile: 'cristal', reja: 0x3a3330 }); pintadas(e, [[48.2, 49.2, 1.2, 0x2f3034], [43.6, 44.8, 1.1, 0x8d8f90]])
})
// Fondo azul con brochazos blancos, sin palabras.
function mural(e, a, b) {
  e.pano(a, b, .45, 2.62, 0x3b74b8, .014); e.fino(() => { const r = e.g.r; for (let k = 0; k < (b - a) * 9; k++) { const s = a + .1 + r() * (b - a - .7), y = .6 + Math.floor(r() * 5) * .4; if (s < 52.4 && s > 50.6 && b > 53) continue; e.pano(s, s + .08 + r() * .42, y, y + .05 + r() * .14, r() > .25 ? 0xe9edf2 : 0x6a9acb, .02) } })
}

// Muro blanco y pila de bloque ante el pabellón de óculos.
const oculosAyuW = medido(57.5, 61.4, (e) => {
  const enc = 0xe3e1da
  tapia(e, 57.5, 60, 2.7, enc, { tapa: 0xb5ab98 }); mural(e, 57.5, 58.4); e.caja(60, 61.35, 0, 2.6, -.45, .05, 0xa39e94); hiladas(e, 60, 61.35, .05, 2.6, .2, .42, 0x7d786f, { d: .056 }); e.medidor(58.65, 1.4); e.medidor(59.2, 1.4); e.pano(59.55, 59.85, .3, 1.65, 0x4a4c50, .02); e.fino(() => { for (let y = .4; y < 1.6; y += .3) e.pano(59.6, 59.8, y, y + .12, enc, .024) })
  e.cara([[57.5, .03, -.4], [61.4, .03, -.4], [61.4, .03, -13], [57.5, .03, -13]], 0xa89a84)
  // Pabellón del fondo, con cornisa y ventanas redondas.
  e.en(-5.5, (m) => { m.caja(57.7, 61.2, 0, 3.7, -5, 0, 0xcdbf9d); m.caja(57.5, 61.4, 3.6, 3.82, -5.1, .25, 0xd9d0b9); for (const s of [58.3, 60.6]) { m.base(() => m.g.ring(m.X(s), 3.2, .03, 0, 0, .17, 0x4a4238, 14)); m.fino(() => m.g.ring(m.X(s), 3.2, .036, .17, .17, .06, 0xe0d6bd, 14)) } m.arco(59.1, 59.9, 2.5, 3.1, { arranque: 2.75, rim: .08, marco: 0xe0d6bd, reja: null, tile: 'cristal' }) })
})

// Entrada abierta al patio: reja parda, pila de bloque y teléfono público.
const pasoRejaAyuW = medido(61.4, 68.5, (e) => {
  e.cara([[61.4, .04, 0], [68.5, .04, 0], [68.5, .04, -13], [61.4, .04, -13]], 0xb3a68f); const fierro = 0x5a3a30
  // Hojas abatidas hacia dentro.
  for (const [s, k] of [[62.1, .5], [66.6, -.5]]) { doble(e, [s, .15, -.1], [s + k, .15, -2.3], [s + k, .95, -2.3], [s, .95, -.1], fierro); for (let i = 0; i <= 8; i++) { const f = i / 8; e.caja(s + k * f - .025, s + k * f + .025, .15, 2.55, -.1 - 2.2 * f - .025, -.1 - 2.2 * f + .025, fierro) } for (const y of [1.75, 2.5]) doble(e, [s, y, -.1], [s + k, y, -2.3], [s + k, y + .07, -2.3], [s, y + .07, -.1], fierro) }
  for (const s of [62.05, 66.6]) e.caja(s - .06, s + .06, 0, 2.7, -.14, -.02, fierro)
  e.caja(66.7, 68.4, 0, 2.55, -.45, .02, 0xa39e94); hiladas(e, 66.7, 68.4, .05, 2.55, .2, .42, 0x7d786f, { d: .026 }); e.caja(66.6, 68.5, 2.53, 2.64, -.5, .07, 0x8d887e)
  e.caja(67.65, 68.15, .75, 1.45, .02, .22, 0xd9dcdc); e.caja(67.6, 68.2, 1.45, 1.55, .02, .4, 0x9aa2a6); e.pano(67.78, 68.02, .95, 1.3, 0x2f3a4a, .226)
  // Galpón crema al fondo del patio.
  e.en(-9, (m) => { m.caja(63, 68.5, 0, 3.2, -3, 0, 0xc9b691); m.caja(62.9, 68.5, 3.2, 3.34, -3, .5, 0xa3836f); m.puerta(64.2, 65.2, 2.2, 0x8d3f34); m.ventana(66, 67.3, 1.1, 2.1, 0x6b5a4c, { hojas: 3 }) })
})

// Edificio crema de dos plantas y cinco ejes.
const cremaGrisAyuW = medido(68.5, 83, (e) => {
  const muro = 0xddd6c4, H = 6.3
  e.trama(68.5, 83, .8, H, muro, 'estuco', 3, 3, .006); e.zocalo(.82, 0xa89c88, 'mamposteria'); e.caja(68.5, 83, H - .04, H + .14, -.4, .22, 0xe3ddcd); e.pano(68.5, 83, 3.3, 3.34, 0xc3bba8, .012); e.caja(68.5, 83, 2.34, 2.42, 0, .06, 0xcdc5b2)
  for (const [a, b] of [[69.6, 71.2], [72.5, 73.95], [74.2, 75.7], [77.8, 79.2], [80.4, 81.9]]) { e.ventana(a, b, 3.6, 4.55, 0x6a5a4c, { hojas: 3, cuadros: 2, tile: 'cortina' }); e.caja(a - .14, b + .14, 3.44, 3.58, 0, .2, 0xcdc5b2); e.caja(a - .14, b + .14, 4.55, 4.65, 0, .1, 0xcdc5b2) }
  for (const [a, b] of [[69.6, 71.2], [72.5, 73.65], [74.6, 75.8], [77.9, 79.1], [80.4, 81.95]]) { ventanaMarco(e, a, b, 1.05, 2.15, 0x5f4c42, 0xcdc5b2, { hojas: 3, tile: 'cristal', reja: 0x4a3a34, t: .1 }); e.caja(a - .14, b + .14, .88, 1.02, 0, .16, 0xc4bba6) }
  pintadas(e, [[71.4, 72, 1.4, 0x4a4c50], [73.8, 74.5, 1.75, 0x5a5c60], [73.8, 74.5, 1.45, 0x5a5c60], [76.1, 77.4, 1.3, 0x5a5c60], [79.3, 80.3, 1.35, 0x5a5c60], [79.2, 82.8, .95, 0x6a6c70], [82.1, 82.9, 1.45, 0x7a7c80]]); desconchado(e, 68.7, 82.8, 2.5, 6, [0xd0c8b4, 0xe6e0d0], 18)
  for (const [l, s] of [['izquierda', 68.5], ['derecha', 83]]) e[l](s, 9, 0, (m) => { m.trama(0, 9, .1, H, 0xcfc3a8, 'estuco', 3, 3); m.caja(0, 9, H - .02, H + .12, 0, .12, 0xe3ddcd); for (const y of l === 'izquierda' ? [3.6] : []) for (const q of [1.6, 5.2]) m.ventana(q, q + 1.8, y, y + .95, 0x6a5a4c, { hojas: 4 }) })
})

// Casa larga de calamina roja con el anuncio pintado de las becas.
const calaminaBecasAyuW = medido(83, 102.2, (e) => {
  const enc = 0xd9d2c2, rosa = 0xcfa593
  e.trama(83, 85.9, .04, 3, 0xe0cfc6, 'estuco', 2.6, 2.6, .006); e.trama(85.9, 99.9, .04, 3, enc, 'estuco', 2.6, 2.6, .006); e.trama(99.9, 102.2, .04, 3, 0xb99a86, 'estuco', 2.4, 2.4, .006); e.zocalo(.45, 0x9b907f, 'mamposteria')
  e.tejado({ tipo: 'onda', sube: 1.05, vuelo: .4, color: 0xa8685f, fascia: [.1, 0x8d5048], hastial: 0xc4b39c, fondo: 6.5, parches: [[.82, 1, 0, 1, 0x9a8a78], [.3, .42, .2, .7, 0xb57a70]] }, 3.05); e.tubo(83.1, .1, 2.9, 0x7a6a62, .12)
  for (const [a, b, y0, y1] of [[83.4, 85, .55, 1.7], [86.7, 87.65, .5, 2.2], [89.95, 90.95, .5, 2.05], [98.6, 99.75, .7, 2.4]]) { e.pano(a - .08, b + .08, y0 - .08, y1 + .08, 0xc9bda9, .012); e.ventana(a, b, y0, y1, 0x5f3f36, { hojas: 2, tile: 'cristal', reja: 0x4a2f2a }) }
  e.pano(87.72, 89.9, .5, 1.9, 0x4f8cc4, .014); e.pano(87.8, 89.8, 1.36, 1.8, 0xe6e9e8, .018); e.pano(88, 89.75, .75, 1.28, 0xe6e9e8, .018); e.texto('BECAS PARA', 87.85, 89.75, 1.58, .3, 0x35629a, .034); e.texto('PROFESIONALES', 88.05, 89.7, 1.02, .24, 0x35629a, .034); desconchado(e, 87.8, 89.8, .6, 1.85, [0xd3d0c6, 0xbcc9d3], 8, .0185)
  e.pano(94.5, 95.75, .1, 2.65, 0xb9a18c, .012); e.puerta(94.6, 95.65, 2.6, 0x6f4f3c, { y0: .25, hojas: 2, montante: .4, marco: 0x4a3327, paneles: 0x5c4030 }); barrotes(e, 94.6, 95.65, 2.22, 2.58, 0x3a2a22, .12, .12); e.medidor(95.95, 1.45); e.pano(95.9, 96.5, 1.7, 2.9, 0xc99a80, .01)
  desconchado(e, 86, 99.8, .4, 2.9, [0xc4b8a2, 0xe6e1d5, rosa, 0xb5a892], 60); desconchado(e, 99.9, 102.1, .4, 2.9, [0x9d7a64, 0xc9ab96, 0x8d6e5a], 26); pintadas(e, [[91.2, 92, 1.8, 0x4a4240], [91.3, 92.3, .7, 0x6a5a54], [93, 94.2, 1.1, 0xb08a78]]); e.fino(() => { for (const s of [91.7, 93.3]) { e.g.ring(e.X(s), 2, .034, .2, .26, .03, 0x6a5a54, 14) } }); e.pano(93.55, 93.95, 2.75, 2.92, 0x3a4a78, .03)
})

// Edificio blanco de terrazas voladas con jardineras.
const terrazasAyuW = medido(102.2, 111.7, (e) => {
  const blanco = 0xefeeea, z = 10, negro = 0x2a2b2d, v = .55, corte = 107
  e.caja(102.6, 111.7, 0, 9.3, -z, -1, blanco); e.caja(102.6, corte, 9.3, 12, -z, -.1, blanco); losa(e, 102.2, 111.7, 1.02, 0xb0aba0, .15); e.caja(102.2, 102.62, 0, 3.4, -.5, 0, 0xb99a86)
  e.caja(102.6, corte, 3.6, 5.5, -1, 0, blanco)
  // Remate ondulado del cuerpo alto.
  e.base(() => { const n = 12, f = (u) => 12 + .3 * Math.cos(u * Math.PI * 2.2) * (1 - u * .4); for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, a = 102.6 + (corte - 102.6) * u0, b = 102.6 + (corte - 102.6) * u1; e.cara([[a, 11.6, -.07], [b, 11.6, -.07], [b, f(u1), -.07], [a, f(u0), -.07]], blanco); e.cara([[b, 11.6, -.4], [a, 11.6, -.4], [a, f(u0), -.4], [b, f(u1), -.4]], blanco); e.cara([[a, f(u0), -.07], [b, f(u1), -.07], [b, f(u1), -.4], [a, f(u0), -.4]], 0xd6d4cc) } })
  // Antepechos corridos.
  for (const [y0, y1] of [[2.5, 3.6], [5.5, 6.45], [8, 9.3]]) { e.caja(102.6, 111.7, y0, y1, v - .16, v, blanco); e.caja(102.6, 111.7, y0, y0 + .22, -1, v, tinte(blanco, .95)); e.caja(102.55, 111.75, y1 - .07, y1 + .02, v - .2, v + .05, 0xf6f5f2); for (const s of [102.6, 111.55]) e.caja(s, s + .15, y0, y1, -1, v, blanco) }
  // Plantas: ventanales, puertas y jardineras.
  e.ventana(103.05, 106.6, 3.7, 5.4, negro, { hojas: 6, tile: 'visillo' }); e.en(-1, (m) => { m.ventana(107.3, 110.9, 3.65, 5.35, negro, { hojas: 6, tile: 'cortina' }); m.ventana(103, 105.6, 6.6, 7.75, negro, { hojas: 5, tile: 'cortina' }); m.ventana(107.5, 110.6, 6.55, 7.75, negro, { hojas: 6, tile: 'cortina' }) }); e.en(-.1, (m) => m.ventana(103.2, 106.3, 9.5, 11.05, negro, { hojas: 5, tile: 'visillo' })); e.caja(107, 107.18, 3.6, 5.5, -1, v - .1, blanco)
  for (const [a, b, y] of [[107.2, 111.5, 3.6], [102.8, 106.8, 6.45], [107.6, 111.5, 6.45], [107.2, 111.6, 9.3]]) { for (const k of [.18, .38]) e.caja(a, b, y + k, y + k + .035, v - .14, v - .1, negro); for (let s = a; s <= b + .01; s += (b - a) / 3) e.caja(s - .02, s + .02, y, y + .42, v - .15, v - .1, negro) }
  e.fino(() => { const r = e.g.r; for (let k = 0; k < 90; k++) { const alto = k % 3 === 0, s = (alto ? 103 : 107.4) + r() * (alto ? 3.6 : 4), y = (alto ? 6.45 : 3.6) + r() * .16; e.caja(s, s + .1, y, y + .1 + r() * .1, v - .1, v + .03, [0x4f7a42, 0x5f8a4a, 0xb5476a, 0x3f6a38][Math.floor(r() * 4)]) } })
  // Garajes negros.
  e.en(-1, (m) => { m.pano(102.6, 111.7, .1, 2.5, 0xe0dfda, .006); for (const [a, b] of [[102.7, 104.4], [104.85, 105.6], [106.1, 107.1], [107.6, 108.2], [108.4, 111]]) { m.pano(a, b, .08, 2.4, 0x3a3f46, .012); m.base(() => { for (let s = a; s < b - .05; s += .21) m.caja(s, s + .1, .1, 2.4, .02, .07, 0x24262a) }); m.fino(() => { for (const y of [.12, 1.2, 2.32]) m.caja(a, b, y, y + .07, .05, .09, 0x1c1d20) }) } for (const s of [104.4, 105.65, 107.2, 111.1]) m.caja(s, s + .4, 0, 2.5, 0, 1.2, blanco) })
  for (const [l, s, y] of [['izquierda', 102.6, 9.3], ['derecha', 111.7, 9.3]]) e[l](s, z, -1, (m) => m.trama(0, z - 1, 3.4, y, 0xe4e2dc, 'estuco', 3, 3)); e.izquierda(102.6, z, -.1, (m) => { m.trama(0, z - .1, 9.3, 12, 0xe4e2dc, 'estuco', 3, 3); for (const y of [3.9, 9.6]) m.ventana(z - 1.4, z - .5, y, y + 1.3, negro, { hojas: 1 }) })
})

// Torre de muros cortina entre antepechos blancos, con terraza de cubierta volada.
const torreBronceAyuW = medido(111.7, 119.6, (e) => {
  const blanco = 0xeee9df, rojo = 0xa22a2a, z = 12, v = .5, mostaza = 0xd6b878
  e.caja(111.7, 119.6, 0, 13.3, -z, 0, 0xc9bfae); e.caja(111.9, 119.4, 13.3, 14.1, -z, -3.2, 0xb0684e); e.caja(111.7, 119.6, 3, 13.3, 0, v - .12, 0x5b5148)
  for (const [y0, y1] of [[3, 4.4], [6.55, 7.5], [9.3, 10.2], [12, 13.3]]) {
    e.caja(111.7, 119.65, y0, y1, 0, v, blanco); for (const y of [y0 + .06, y1 - .12]) e.caja(111.65, 119.7, y, y + .08, 0, v + .07, 0xf6f3ec)
    e.fino(() => { for (const [a, b] of [[112, 113.9], [114.3, 116.9], [117.3, 119.3]]) { e.en(v, (m) => m.fino(() => { m.marco(a, b, y0 + .34, y1 - .3, .05, 0xf6f3ec, .05, true); m.pano(a, b, y0 + .34, y1 - .3, 0xe0d9ca, .012) })) } })
  }
  e.en(v - .11, (m) => { for (const [y0, y1, t] of [[4.4, 6.55, 0xc9a884], [7.5, 9.3, 0xb5aba4], [10.2, 12, 0xaeb4b8]]) { m.pano(111.75, 119.55, y0, y1, t, .006, y0 < 5 ? 'cortina' : 'espejo'); m.reticula(111.8, 119.5, y0 + .03, y1 - .03, 9, [y1 - .55], 0x4a4038, .03, .07); for (const s of [113.55, 117.35]) { m.pano(s, s + .75, y0 + .45, y1 - .62, 0x2c2826, .034); m.marco(s, s + .75, y0 + .45, y1 - .62, .04, 0x3a322c, .05, true) } } })
  // Terraza: losa de viguetas, pretil y frontón de remate.
  e.caja(111.6, 119.8, 15, 15.25, -6, 1.5, 0xd9cfb8); e.caja(111.6, 119.8, 15.2, 16.3, 1.3, 1.5, blanco); for (const s of [111.6, 119.62]) e.caja(s, s + .18, 15.2, 16.3, -6, 1.5, blanco); e.caja(111.55, 119.85, 16.25, 16.4, 1.22, 1.6, 0xf6f3ec); e.fino(() => { for (let s = 111.9; s < 119.7; s += .55) e.caja(s, s + .2, 14.88, 15, -5.8, 1.35, 0x9a845a) }); e.base(() => e.caja(111.7, 119.7, 14.96, 15, -5.9, 1.4, 0x8d7a58))
  for (const s of [111.9, 119.3]) e.caja(s, s + .22, 13.3, 15, -5.6, -5.3, blanco); for (const s of [114.6, 117.2]) e.caja(s - .16, s + .16, 15.3, 17.1, 1.35, 1.66, mostaza); e.fronton(114.2, 117.6, 16.95, .95, blanco, mostaza, 1.68); doble(e, [114.2, 16.95, 1.2], [117.6, 16.95, 1.2], [115.9, 17.9, 1.2], [115.9, 17.9, 1.2], mostaza)
  // Bajo de persianas rojas entre machones.
  e.pano(111.7, 119.6, .04, 3, 0xd9c49a, .006); e.pano(112, 113.75, .1, 2.9, 0x4a2422, .014); e.tijera(112, 113.75, 2.85, 0xb5322f); for (const [a, b, n] of [[114, 114.85, 2], [115.2, 119.3, 5]]) { e.puerta(a, b, 2.85, rojo, { hojas: n, tile: 'cortinaMetal', marco: 0x7a2020 }) } for (const s of [115.9, 117.2]) e.pano(s, s + .35, 1.95, 2.3, 0xeeeeec, .08); e.caja(111.7, 111.95, 0, 3, 0, .12, 0xc9a45c); e.caja(113.8, 113.98, 0, 3, 0, .12, 0xc9a45c); e.caja(114.88, 115.15, 0, 3, 0, .12, 0xc9a45c); e.medidor(113.9, .5)
  for (const [l, s] of [['izquierda', 111.7], ['derecha', 119.6]]) e[l](s, z, 0, (m) => entramado(m, 0, z, l === 'izquierda' ? 9 : 7.4, 13.3, 0xdf9f86, 0xb5ada0, 4, 2.8))
})

// Casa blanca de molduras rosas con balcón de piedra y balaustres.
const molduraRosaAyuW = medido(119.6, 128.2, (e) => {
  const blanco = 0xeeebe4, rosa = 0xc98d80, z = 9, v = .75, H = 7.5, miel = 0xb07a45
  e.caja(119.6, 128.2, 0, 3.4, -z, -.35, 0xcfc8ba); e.caja(119.6, 128.2, 3.4, H - 1.1, -z, -.6, blanco); losa(e, 119.6, 128.2, .4, 0xb5ada0, .15)
  for (const [a, b] of [[119.6, 120.55], [127.45, 128.2]]) e.caja(a, b, 3.7, 6.45, -.6, v, blanco); e.caja(119.55, 128.25, 3.4, 3.72, -.6, v + .15, rosa)
  // Antepecho de piedra con balaustres en el centro.
  e.caja(120.55, 122.85, 3.72, 4.65, v - .2, v, 0xb5a894); e.caja(124.65, 127.45, 3.72, 4.65, v - .2, v, 0xb5a894); e.en(v, (m) => { for (const [a, b] of [[120.55, 122.85], [124.65, 127.45]]) m.laja(a, b, 3.75, 4.62, 0xbcae98, 0x857a6a) }); e.caja(120.5, 122.95, 4.63, 4.78, v - .3, v + .1, rosa); e.caja(124.6, 127.5, 4.63, 4.78, v - .3, v + .1, rosa); balaustres(e, 122.95, 124.6, 3.74, 4.66, 0xf3f1ec, v - .02, .22); e.caja(122.9, 124.65, 4.64, 4.76, v - .3, v + .08, 0xf3f1ec)
  // Ventanales oscuros y puerta-balcón remetida.
  for (const [a, b] of [[120.55, 123.15], [125, 127.45]]) { e.caja(a, b, 4.7, 6.3, -.6, v - .35, 0x4a5054); e.en(v - .34, (m) => { m.pano(a, b, 4.78, 6.25, 0xb5bfc4, .006, 'espejo'); m.reticula(a, b, 4.8, 6.23, 3, [], 0x3a3f44, .03, .06) }) } e.en(-.6, (m) => { m.pano(123.15, 125, 3.8, 6.3, 0xe6dfd0, .01); m.puerta(123.35, 124.75, 6.1, miel, { y0: 3.85, hojas: 4, marco: 0x7a4f2a }) }); e.fino(() => e.g.ring(e.X(124.05), 6, .2, .1, .08, .03, 0x3a3230, 10))
  // Pretil con el rebaje central en V.
  const perfil = [[119.55, 7.6], [122.95, 7.55], [123.4, 7], [124.6, 6.95], [125.05, 7.35], [128.25, 7.35]]
  e.caja(119.55, 128.25, 6.3, 6.5, -.6, v + .15, rosa); e.base(() => { for (let i = 0; i < 5; i++) { const [a, y0] = perfil[i], [b, y1] = perfil[i + 1]; e.cara([[a, 6.5, v], [b, 6.5, v], [b, y1, v], [a, y0, v]], 0xe6e3dc); e.cara([[b, 6.5, v - .24], [a, 6.5, v - .24], [a, y0, v - .24], [b, y1, v - .24]], 0xd6d2c8); e.cara([[a, y0, v + .12], [b, y1, v + .12], [b, y1, v - .25], [a, y0, v - .25]], tinte(rosa, 1.05)); e.cara([[a, y0 - .14, v + .12], [b, y1 - .14, v + .12], [b, y1, v + .12], [a, y0, v + .12]], rosa) } for (const [s, h] of [[119.55, 7.58], [128.07, 7.33]]) e.caja(s, s + .18, 6.5, h, -z, v - .02, 0xdedad2) }); e.fino(() => { for (let s = 120.4; s < 128; s += .85) e.caja(s, s + .025, 6.55, s > 123 && s < 125 ? 6.8 : 7.2, v - .01, v + .012, 0xb9b4aa) }); e.caja(119.6, 128.2, 6.36, 6.46, -z, -.5, 0xb0aa9e)
  // Bajo: portón de tablas en diagonal y persianas de tijera.
  e.en(-.35, (m) => {
    m.pano(119.6, 128.2, .1, 3.4, 0xb5ada0, .006); m.pano(120, 122.65, .1, 3.05, 0x3a2a20, .012); m.ventana(120.05, 122.6, 2.65, 3.3, miel, { hojas: 6, tile: 'cristal' })
    m.base(() => { for (const [a, b, q] of [[120.05, 121.45, 1], [122.1, 122.6, -1]]) { m.pano(a, b, .15, 2.55, 0x8d5f35, .02); for (let s = a; s < b - .06; s += .17) m.caja(s, s + .09, .15, 2.55, .02, .06, miel); m.linea(a, q > 0 ? 1.2 : 1.9, b, q > 0 ? 2.1 : 1.2, .12, 0xd9b98a, .08) } }); m.pano(121.5, 122.05, .15, 2.4, 0x221c1a, .024)
    for (const [a, b] of [[122.95, 124.85], [125.2, 127.25]]) { m.pano(a, b, .1, 2.65, 0x6a4a30, .014); m.tijera(a, b, 2.65, 0xc08a50); m.ventana(a, b, 2.8, 3.25, 0x5a4a40, { hojas: 3, tile: 'cristal' }) } for (const s of [122.72, 124.92, 127.32]) m.caja(s, s + .22, 0, 3.4, 0, .3, 0xb5b0a6); m.medidor(127.7, 1.5)
  })
  e.derecha(128.2, z, -.35, (m) => entramado(m, 0, z - .4, 2.4, 6.4, 0xdf9f86, 0xb5ada0, 3.6, 2.6))
})

// Casita de adobe con el disco azul de las recargas.
const casitaTigoAyuW = medido(128.2, 133.2, (e) => {
  const enc = 0xdccfae
  e.trama(128.2, 133.2, .04, 2.5, enc, 'estuco', 2.4, 2.4, .006); e.pano(128.2, 129.1, .04, 2.4, 0xb9a48c, .01); e.zocalo(.45, 0x9d917f, 'mamposteria', 129, 133.2); e.tejado({ tipo: 'onda', sube: .5, vuelo: .5, color: 0x9a8f86, hastial: 0xc9b896, fondo: 5, parches: [[.1, .5, .1, .8, 0xa87f72]] }, 2.55)
  e.ventana(129.62, 130.2, .6, 1.72, 0x3f3a36, { hojas: 1, tile: 'cristal', reja: 0x35312e }); discoTigo(e, 130.42, 1.9, .17); e.pano(129.75, 130.05, 1.95, 2.08, 0x2a3040, .03); ventanaMarco(e, 130.85, 131.95, .6, 1.68, 0x6b5a48, 0xc9b896, { hojas: 2, tile: 'cortina', reja: 0x4a3f36 }); e.puerta(132.5, 133.02, 1.6, 0x6a3a2e, {}); e.medidor(132.15, 1.5)
  e.pano(129.5, 130.1, .1, .7, 0xdfe5ea, .03); pintadas(e, [[129.55, 130.05, .4, 0x7f9fc0], [128.3, 128.9, .9, 0x4a4c50]]); afiches(e, 128.65, 129.05, .4, 1.6, 1, 2, .03, [0xc9dbe8, 0xe6e8ea])
  // Muros de ladrillo de las casas del fondo y antena.
  e.caja(131.3, 133.2, 2.5, 3.9, -5, -4.4, 0xd9d4c8); e.ventana(131.6, 132.9, 2.9, 3.6, 0x8d9294, { hojas: 4, d: -4.36 })
})

// Muro gris verdoso de la esquina de Linares, con una valla vista por detrás.
const esquinaValladaAyuW = medido(133.2, 140.62, (e) => {
  const muro = 0xa3a48f, H = 3.9
  e.trama(133.2, 140.62, .04, H, muro, 'estuco', 2.6, 2.6, .006); e.pano(133.2, 140.62, 2.95, H, 0xb9b398, .01); e.caja(133.2, 140.62, 2.9, 2.98, 0, .05, 0x9d9a82); e.caja(133.2, 140.62, H - .02, H + .12, -.4, .12, 0xb0a98f)
  e.pano(134.95, 136, .4, 1.8, 0xb5b29b, .012); e.puerta(135.05, 135.9, 1.72, 0x6a4a34, { y0: .5, marco: 0x4a3222 }); e.pano(135.05, 135.9, .1, .5, 0x8d8a78, .014); desconchado(e, 133.3, 140.5, .3, 2.8, [0x93947f, 0xb3b49f, 0x86876f], 34)
  e.fino(() => { const r = e.g.r; for (let k = 0; k < 12; k++) { const s = 137 + k * .11, y = 1.62; e.linea(s, y + r() * .1, s + .06 - r() * .12, y - .18 - r() * .08, .035, cal, .034) } }); pintadas(e, [[136.4, 137.4, .75, 0xe3e3da], [134.2, 134.8, 1.4, 0xb9bba6], [133.8, 134.4, 1, 0xc4c6b2]])
  // Bastidor de la valla publicitaria sobre la cubierta.
  for (const s of [136.4, 138.6, 140.4]) { poste(e, s, H, 8.4, -1.7, 0x4a4c4c, .06); doble(e, [s, H, -3.2], [s, H + .12, -3.2], [s, 7.4, -1.75], [s, 7.28, -1.75], 0x4a4c4c) } e.caja(136.2, 140.6, 5, 8.6, -1.62, -1.55, 0x77797a); e.fino(() => { for (const y of [5.4, 6.4, 7.4, 8.3]) e.caja(136.2, 140.6, y, y + .06, -1.72, -1.62, 0x5a5c5c) })
})

export const juninSurAyuW = {
  cremaEntelAyuW, entelOchavaAyuW, imprentaAyuW, garajeBlancoAyuW, fibraAyuW, soportalRosadoAyuW, fotocopiasAyuW, adobeLargoAyuW, oculosAyuW, pasoRejaAyuW, cremaGrisAyuW, calaminaBecasAyuW, terrazasAyuW, torreBronceAyuW, molduraRosaAyuW, casitaTigoAyuW, esquinaValladaAyuW,
}
