// Manzanas que rodean el Hospital General por el oeste, por detrás y por el
// sureste, hasta la calle Santa Bárbara.
import { alzaHospital } from './grade'
import { acera, cuadra } from './predios'
import { casa } from './juninMercado'

// San Felipe, la terraza de Arce y Potosí se midieron sobre panorámicas de
// agosto de 2015. De 6 de Octubre, la vía de servicio, Soria, Arce oeste y
// Santa Bárbara no hay imágenes a pie de calle: el parcelario, las cubiertas
// y las plantas salen de la imagen satelital y de las vistas oblicuas desde
// los cruces (ver fuentes-centro.md). Las posiciones son metros desde el
// extremo izquierdo de cada paño, mirando desde la calle.
const lote = (s0, s1, alto, color, datos = {}, estilo = 'casaArcS') => casa(s0, s1, alto, color, { sinPlaca: true, ...datos }, estilo)
// San Felipe baja poco: las casas siguen la acera hasta el dintel y asientan a
// nivel desde la primera losa. En las cuestas del hospital ver aNivel.
const frente = (s0, s1, alto, color, datos, estilo) => lote(s0, s1, alto, color, { nivelar: undefined, ...datos }, estilo)
const tinta = 0x2b2c30, grana = 0x6f2c2f, vino = 0x5a3540, roble = 0x6a4a35, hueso = 0xeeebe2, gris = 0xb2aca1, metal = 0x6f7678, ladrillo = 0xa5654c
const ventana = (s, b, y0, h, c = metal, o = {}) => ['ventana', s, b, h, c, y0, o]
const reja = (s, b, y0, h, c = roble, o = {}) => ['reja', s, b, h, c, y0, { reja: 0x3a3734, ...o }]
const puerta = (s, b, h, c = roble, o = {}, y0 = .1) => ['puerta', s, b, h, c, y0, o]
const porton = (s, b, h, c = metal, o = {}, y0 = .06) => ['chapa', s, b, h, c, y0, o]
const chapa = (sube, vuelo, color, o = {}) => ({ tipo: 'chapa', sube, vuelo, color, ...o })
const sillar = (h, c = 0x9b9384) => [h, c, 'baldosa', 0xe2ddd0]
// Las aceras se recorren en sentido contrario a las medidas del alzado.
const desde = (L, ...s) => s.map((x) => L - x).sort((a, b) => a - b)
const cerrada = { sinEje: true, sinInicio: true, sinFin: true, arboles: [], postes: [], aparcar: [] }
const seis = '6 DE OCTUBRE', soria = 'SORIA GALVARRO', sf = 'SAN FELIPE', arce = 'ARCE', barbara = 'SANTA BÁRBARA', via = 'ACCESO AL HOSPITAL'

const sanFelipe = cuadra(sf, soria, seis, acera(-1052.79, 1783.65, [
  // Esquina de Soria: revoque rugoso rojo ladrillo, faja y coronación blancas.
  frente(66.2, 79.5, 7.3, 0x9d6e65, {
    fondo: 9, remate: 'pretil', remateColor: 0xe9e3d6, bandas: [[4.82, .2, 0xe6dfd1, .1]], zocs: [[69.4, 79.5, .95, 0xb9a893, 'baldosa', 0x9a8b78]], pinta: [[66.2, 69.4, 0, .75, 0x8d5449]],
    vanos: [
      ['porton', 67.95, 2.5, 2.65, 0x8a5450, .1, { marco: 0xe6dfd1, ancho: .1, hojas: 4, cuart: 4 }], puerta(71, .95, 2.2, 0x6d2f2f, { hojas: 1, mont: .35, marco: 0xd9d6c6, ancho: .1 }, .35),
      ventana(67.7, 1.85, 5, 1.2, 0x6f4034, { hojas: 4, cuadros: 3, marco: hueso, ancho: .1 }), ventana(71, .95, 5, 1.2, 0x6f4034, { hojas: 2, marco: hueso, ancho: .1 }), ventana(73.7, 1.85, 5, 1.2, 0x6f4034, { hojas: 4, cuadros: 3, marco: hueso, ancho: .1 }),
      reja(73.75, 1.95, 1.6, 1.25, 0x7a4038, { hojas: 3, marco: hueso, ancho: .12, reja: 0x8c4a42 }), reja(78.3, 1.35, 1.6, 1.2, 0x7a4038, { hojas: 2, marco: hueso, ancho: .1, reja: 0x8c4a42 }), ventana(78.3, 1.3, 5, 1.2, 0x6f4034, { hojas: 3, cuadros: 3, marco: hueso, ancho: .1 }),
    ],
    faldones: [[70.35, 71.65, 2.78, 2.92, 0xb7ac9a, .35]], placas: [[71, 2.62, .24, .12, 0x7a5a35, .06]], trazos: [[[[73.5, 4.2], [73.75, 4.2], [73.62, 3.8], [73.5, 4.2]], 0x4a3a35, .03]],
    garabatos: [[75.6, 77.4, 1.35, 0xb89a62]], desconchones: [[66.4, 79.4, 1, 4.6, 46, 0x8c5f57], [66.4, 79.4, 5.2, 7, 26, 0xa97b71], [66.3, 79.4, 1, 3, 16, 0xb38c80]],
  }),
  // Casa blanca del rótulo «Santa Rosa»: revoque desprendido en el piso alto.
  frente(55.8, 66.2, 6.7, 0xdfdfdb, {
    fondo: 9, remate: 'pretil', remateColor: 0xc9b99c, bandas: [[4.28, .12, 0xb59f86, .1]], pinta: [[55.8, 66.2, 0, .62, 0xbdb3a3]], tanques: [[57.1, -2.2, 6.75, .62, 1.2]],
    vanos: [
      puerta(56.1, 1.1, 2.5, 0x57403f, { hojas: 2, cuart: 4, marco: 0xb9ad9b, ancho: .08 }, .2), puerta(59.35, 1.65, 2.45, 0x57403f, { hojas: 2, cuart: 4, marco: 0xb9ad9b, ancho: .06 }, .3),
      ventana(56.2, 1.05, 4.36, 1.35, 0x8d6a44, { hojas: 2, tile: 'cortina' }), ventana(59.45, 1.65, 4.12, 1.5, 0x8d6a44, { hojas: 3, tile: 'cortina', poyo: 0xe9e4d8 }), ventana(63.6, 1.75, 4.12, 1.5, 0x8d6a44, { hojas: 3, tile: 'cortina', poyo: 0xe9e4d8 }),
      reja(63.6, 1.75, 1.45, 1.2, 0x7a3b38, { hojas: 3, poyo: 0xe0dacb, reja: 0xeeece6 }),
    ],
    letreros: [[57.95, 60.45, 2.85, 3.8, 0xb0585a, [['AGENCIA', .17, 0xf4efe8, .33]], .07]], textos: [['SANTA ROSA', 59.2, 3.32, 1.62, .26, 0xf4efe8, { d: .07 }], ['ERIAL', 59.75, 2.98, .6, .13, 0xf4efe8, { d: .07 }]],
    placas: [[58.13, 3.35, .3, .5, 0xd08a82, .085], [60.27, 3.4, .28, .6, 0xe0b3a8, .085], [57.4, 2.62, .2, .1, 0x2e2c2b]], medidores: [[57.75, .95, .36, .5, 0xd8cdb4]],
    desconchones: [[55.9, 66.1, 4.4, 5.6, 40, 0xc7bcaa], [60.4, 63, 4.5, 5.4, 26, 0xb9ad9a], [55.9, 66.1, .3, 1.2, 22, 0xb2a797]],
  }),
  // Muro encalado sobre sillares con el portón de calamina oxidada.
  frente(42.6, 55.8, 3.7, 0xdedbd0, {
    fondo: 1.1, customRoof: true, remate: 'pretil', remateColor: 0xb7aa92, zoc: sillar(1.12), oxido: [49.3, 2.85, 2.95],
    detras: [[50, 55.7, -1.4, -9, 0, 3.9, 0x8f7a62]], cubiertas: [['agua', 50, 55.7, -1.4, -9, 3.9, 1.7, 0x7f6a58, { vuelo: .2, hastial: 0x8a745c }]],
    vanos: [puerta(53.35, 1.0, 2.25, 0x5b3a2c, { hojas: 1, marco: 0xb8ab93, ancho: .08 }, .12)], afiches: [[53.05, 53.65, 1.35, 2.1, 0xb7302f, [['o', .4, .7, .22, 0, 0xe2b59a], ['p', .5, .28, .8, .2, 0xe9e2d2]], .07]],
    medidores: [[47, .95, .42, .55, 0x8c8577]], garabatos: [[44.9, 46.9, 1.72, tinta], [51.4, 52.4, 1.9, tinta]], desconchones: [[43, 55.6, 1.2, 3.5, 30, 0xcbbd9f]],
  }, 'corralArcS'),
  frente(27.2, 42.6, 5.05, 0xe9e8e2, { customBlock: true, customRoof: true, muroHasta: 0 }, 'chaletArcS'),
  // Edificio crema de tres plantas y su cuerpo estrecho de la cochera.
  frente(24.6, 27.2, 8.7, 0xddd6c4, {
    fondo: 9, remate: 'pretil', remateColor: 0xa5584f, caras: [['der', 4.6, 8.6, -9, -.05]],
    vanos: [['cortina', 25.85, 2.1, 2.4, 0x6d3338, .08], ventana(25.9, 2, 3.75, 1.45, 0x6b3a30, { hojas: 4, tile: 'cortina', poyo: 0xefe9d6 }), ventana(25.9, 2, 6.5, 1.4, 0x5c2f2b, { hojas: 3, tile: 'cristal', poyo: 0xefe9d6 })],
    placas: [[25.9, 4.48, 1.96, 1.3, 0x8a6a3c, .05]], bajantes: [[24.7, .2, 8.5, 0x5a2f2c]],
  }),
  frente(16.6, 24.6, 8.7, 0xe2d9c4, {
    fondo: 9, remate: 'pretil', remateColor: 0xa5584f, caras: [['izq', 4.1, 8.6, -9, -.05]], pinta: [[16.6, 24.6, 0, .78, 0x84565a]], vuelos: [[16.6, 24.6, 2.98, 8.62, .8, 0xebe6d8]],
    vanos: [ventana(18.5, 2, 1.28, 1.6, 0x6b3a35, { hojas: 3, poyo: hueso }), ventana(21.4, 2, 1.28, 1.6, 0x6b3a35, { hojas: 3, poyo: hueso }), puerta(23.5, .95, 2.25, 0x5f2a2c, { hojas: 1, cuart: 4 }, .22)],
    sobre: [[.8, [3.78, 6.45].flatMap((y) => [ventana(18.75, 3.4, y, 1.75, 0x6b3a30, { hojas: 5, poyo: hueso }), ventana(22.55, 3.15, y, 1.75, 0x6b3a30, { hojas: 5, poyo: hueso })])]],
    bajantes: [[16.72, .3, 8.5, 0x5a2f2c]], medidores: [[17, .82, .4, .55, 0xe6e2d6]],
  }, 'tresPisosArcS'),
  // Casa de muro aceituna y zócalo rosado, con cubierta de calamina.
  frente(8.9, 16.6, 4.2, 0x8c8570, {
    fondo: 7, tejado: chapa(.7, .14, 0x6d5148, { fascia: [.06, 0x5a4038] }), pinta: [[8.9, 15.2, 0, .85, 0xa8666a], [15.2, 16.6, 0, 1.1, 0xa8666a]], detras: [[11, 12.1, -3.1, -4.2, 4.6, 5.75, 0xd9d6cc]],
    vanos: [puerta(13, 1.05, 2.05, 0x84423e, { hojas: 2, cuart: 3, marco: 0x7a7460, ancho: .05 }, .22)], tigos: [[13.05, 2.72, .24, { burbujas: 'no' }]], placas: [[13.05, 2.72, .1, .1, 0xd98a3a, .02]],
    medidores: [[16.15, .82, .42, .56, 0xe9e4d8]], cables: [[13.2, 3, 4.2]], desconchones: [[9, 16.4, .1, .9, 18, 0x9a4a50], [9.4, 16.2, 1.6, 3.9, 14, 0xa39c88], [13.4, 14.2, 2.3, 2.7, 6, 0xc9c2b0]],
  }),
  // Esquina de 6 de Octubre con la planta alta volada.
  frente(0, 8.9, 5.95, 0xcdbf9f, {
    customRoof: true, vuelo: [0, 8.9], vuelta: 'izq', zoc: sillar(1.12, 0xa39a88), cubiertas: [['cuatro', -.2, 8.8, .3, -7.2, 6.2, .7, 0x8f7f74, { vuelo: .1 }]],
    vanos: [['tienda', 1.5, 1.05, 2.35, 0xe5e0d2, .15, { marco: 0xe5e0d2, ancho: .09 }], ventana(6.3, 2.2, 1.28, 1.35, 0x6f3a38, { hojas: 3, tile: 'abarrotes', marco: 0xeeebe2, ancho: .08 })],
    placas: [[1.75, 2.28, .5, .3, 0xc22f30, .04]], bajantes: [[8.75, .1, 5.9, 0x6b2f2c]], desconchones: [[2.4, 8.6, 1.2, 2.8, 14, 0xe0d5bc]],
  }, 'voladaArcS'),
], { poda: true, arboles: desde(79.5, 7.1, 24.5, 33.5, 45.2, 50.8, 57, 62), postes: desde(79.5, 5.2, 43.2, 78.4), aparcar: desde(79.5, 29, 53) }))

// 6 de Octubre, acera del oeste: de San Felipe a la vía de atrás.
const octubre = [
  ...cuadra(seis, sf, arce, acera(-974.46, 1797.19, [
    lote(88.5, 96.6, 5.95, 0xcfc4a8, {
      customRoof: true, vuelo: [91.4, 96.6], vuelta: 'der', zoc: sillar(1.12, 0xa39a88), cubiertas: [['par', 88.5, 91.4, 0, -7, 5.95, .7, 0x8f7f74]],
      vanos: [ventana(90, 1.3, 3.9, 1.25, 0x6a4636, { hojas: 2, poyo: hueso }), reja(90.1, 1.4, 1.35, 1.2, 0x4a3a34, { hojas: 2 }), ventana(94, 1.8, 1.3, 1.3, 0x6f3a38, { hojas: 3, tile: 'abarrotes', marco: 0xeeebe2, ancho: .08 })],
      bajantes: [[88.7, .1, 5.8, 0x6b2f2c]], desconchones: [[89, 96, 1.2, 2.8, 14, 0xb9ad93]],
    }, 'voladaArcS'),
    // Casa color ciruela: pretil liso con faja y antepecho blancos.
    lote(82, 88.5, 4.6, 0x5f4650, {
      fondo: 6, remate: 'pretil', remateColor: 0x6d525e, bandas: [[3.62, .1, 0xdfdad4, .1]], pinta: [[82, 88.5, 3.7, 4.5, 0x68505b]], zoc: sillar(1.2, 0x8f887f), lineas: [[84.1, 88.5, 1.36, 1.38, .1, 0xe6e2dc]],
      vanos: [puerta(83.1, 1, 2.3, 0x4a3540, { hojas: 1, marco: 0xe9e6e0, ancho: .15 }, .15), ventana(86.6, 1.5, 1.55, 1.25, 0x4f3a44, { hojas: 3, marco: 0xe9e6e0, ancho: .09 })],
      detras: [[82.2, 88.3, -6.2, -12, 0, 7.3, 0xd2a8a4]], sobre: [[-6.15, [ventana(84.2, 1.6, 5.2, 1.3, 0x5a4a44, { hojas: 3 }), ventana(86.9, 1.4, 5.2, 1.3, 0x5a4a44, { hojas: 2 })]]],
    }),
    // Muro de ladrillo entre postes; tras él, galpón verdoso y casa crema.
    lote(62, 82, 3, 0x9f8876, {
      fondo: .25, customRoof: true, cerco: [65.4, 82], carteles: [71.2, 71.8, 72.4, 74.6],
      vanos: [porton(63.7, 3, 2.75, 0xa98537)], pilastras: [[62.15, .3, 0xb3a78f, .1], [65.35, .3, 0xb3a78f, .1]],
      detras: [[76.2, 81.7, -1.2, -10, 0, 5, 0x47695f], [66, 75.5, -2.6, -11, 0, 6.7, 0xe2dccb], [65.4, 76, -1.9, -11.4, 6.7, 6.92, 0xc9c3b6]],
      cubiertas: [['pinon', 76.2, 81.7, -1.2, -10, 5, 1.5, 0x8d9a94, { hastial: 0x4f7268 }]],
      sobre: [[-2.55, [ventana(68.6, 1.9, 4.2, 1.5, 0x6b5648, { hojas: 3 }), ventana(72.6, 1.9, 4.2, 1.5, 0x6b5648, { hojas: 3 })]]],
      verde: [['copa', 64.2, -6, 6, 1.8]],
    }, 'cercoArcS'),
    // Casa estrecha a la línea de la calle y pasillo de entrada al fondo.
    lote(54, 62, 5.8, 0xd8cfbb, {
      tejado: chapa(.8, .3, 0xc4c6c2, { fascia: [.16, 0x9f8d78] }), pinta: [[54, 62, 0, .8, 0x8a7d6c]], bandas: [[2.95, .14, 0xbfb39c, .08]],
      vanos: [puerta(55.2, 1, 2.2, 0x5f4030, { hojas: 1 }), reja(57.6, 1.4, 1.05, 1.3, roble), reja(60.3, 1.4, 1.05, 1.3, roble), ventana(56, 1.6, 3.7, 1.25, roble, { hojas: 3, poyo: 0xe7e1d2 }), ventana(59.8, 1.6, 3.7, 1.25, roble, { hojas: 3, poyo: 0xe7e1d2 })],
      medidores: [[61.4, 1.45]], desconchones: [[54.2, 61.8, .7, 1.4, 16, 0xb9ad97]],
    }),
    // Taller: tapia con portón y, al fondo, la nave de calamina con su
    // franja translúcida.
    lote(34, 54, 2.7, 0xb3a28a, {
      fondo: .25, customRoof: true, remate: 'pretil', remateColor: 0x9b8b76, vanos: [porton(52.4, 2.6, 2.5, 0x55646b), porton(44.2, 4.2, 2.6, 0x7d4a3c, { hojas: 4 }), puerta(40.6, .95, 2.1, 0x7d4a3c, { hojas: 1 })],
      pilastras: [[41.8, .34, 0x9d8d78, .1], [46.6, .34, 0x9d8d78, .1], [50.9, .34, 0x9d8d78, .1]], desconchones: [[34.3, 53.6, .1, 1.2, 40, 0x9a8a74]], garabatos: [[36.4, 38.7, 1.5, 0x4c5a6a]],
      detras: [[35, 50.4, -7, -27, 0, 5.2, 0xa89c8c]], cubiertas: [['pinon', 35, 50.4, -7, -27, 5.2, 2.5, 0x93887c, { hastial: 0x9b8f80, luz: [[.42, .58, 0xcdb86a]] }]],
      sobre: [[-6.95, [porton(42.7, 4.4, 3.8, 0x66605a, { hojas: 4 })]]], verde: [['copa', 36.6, -3.4, 6.2, 1.9, 0x66763f], ['copa', 49.2, -3.6, 5.6, 1.7]],
    }),
    // Jardín amurallado de las coníferas.
    lote(20, 34, 2.55, 0xc9bda4, {
      fondo: .25, customRoof: true, remate: 'pretil', remateColor: 0xa99b84, zoc: sillar(.75, 0x938a7c), vanos: [porton(22, 2.5, 2.4, 0x3f5a50), puerta(24.6, .9, 2.05, 0x3f5a50, { hojas: 1 })],
      pilastras: [[20.5, .3, 0xb3a78f, .1], [23.5, .3, 0xb3a78f, .1], [29, .3, 0xb3a78f, .1], [33.7, .3, 0xb3a78f, .1]], desconchones: [[20.3, 33.6, .8, 2.3, 24, 0xb1a48c]],
      detras: [[27.6, 31.4, -6, -17, 0, 3.3, 0xe2ded3]], cubiertas: [['agua', 27.6, 31.4, -6, -17, 3.3, .6, 0xe4e4de]], verde: [['cipres', 24.4, -4.2, 13.5, 3.1], ['cipres', 31.6, -3.6, 12, 2.7], ['copa', 21.4, -7.5, 7.4, 2.4, 0x4f6438]],
    }),
    lote(14.5, 20, 3.1, 0xb58a6c, {
      fondo: 4.5, tejado: chapa(.6, .25, 0x9d9890), vanos: [porton(16.2, 2.4, 2.4, 0x4d5b63), ventana(18.8, 1.1, 1.2, 1.1, 0x5d5a56, { hojas: 2 })], pinta: [[14.5, 20, 0, .6, 0x857867]], desconchones: [[14.6, 19.9, .6, 1.4, 12, 0x9a7258]],
    }),
    // Casa de ladrillo con el hastial a la calle.
    lote(6, 14.5, 5.7, 0xb98a72, {
      customRoof: true, fondo: 16, armazon: { pisos: 2, base: 2.75, alto: 2.75, pilares: [6.2, 10.2, 14.3] }, cubiertas: [['pinon', 6, 14.5, 0, -16, 5.7, 1.7, 0x7d6353, { hastial: 0xb07a62 }]],
      vanos: [porton(8.2, 2.8, 2.45, 0x5a2f2c), puerta(11, .95, 2.15, 0x5a2f2c, { hojas: 1 }), ventana(12.9, 1.4, 1.1, 1.2, 0x5d5a56, { hojas: 3 }), ventana(8.2, 2.1, 3.75, 1.3, 0x5d5a56, { hojas: 4 }), ventana(12.2, 2.1, 3.75, 1.3, 0x5d5a56, { hojas: 4 })],
    }, 'armazonArcS'),
    lote(0, 6, 8.3, 0xd6d0c2, {
      fondo: 6, customRoof: true, cubiertas: [['cuatro', 0, 6, .6, -6, 8.3, .9, 0x8fa396, { vuelo: .15 }]], vuelos: [[0, 6, 3, 8.1, .6, 0xe2dccd]], pinta: [[0, 6, 0, .7, 0x6f6a62]],
      vanos: [['cortina', 1.9, 2.6, 2.4, 0x8b9294, .08], puerta(4.8, .95, 2.15, 0x57443a, { hojas: 1 })], sobre: [[.6, [3.85, 6.4].flatMap((y) => [ventana(1.7, 2, y, 1.3, 0x57504a, { hojas: 3 }), ventana(4.5, 1.7, y, 1.3, 0x57504a, { hojas: 3 })])]],
    }),
  ], { poda: true, arboles: desde(96.6, 85.6, 77.4, 69, 58.4, 46.8, 38.6, 30, 24.2, 16.6, 8), postes: desde(96.6, 94.2, 81.3, 50.2, 12.6), aparcar: desde(96.6, 73, 65, 34.6) })),
  ...cuadra(seis, arce, via, acera(-998.37, 1902.08, [
    lote(98.5, 102.3, 5.8, 0xdedcd2, { customRoof: true, fondo: 4.5, cubiertas: [['cuatro', 98.5, 102.3, 0, -4.5, 5.8, .8, 0xa7a9a5, { vuelo: .25 }]], pinta: [[98.5, 102.3, 0, .9, 0x7f8a84]], vanos: [['cortina', 100.4, 2.3, 2.35, 0x7e8a8c, .08], ventana(100.4, 2.1, 3.9, 1.3, 0x55585a, { hojas: 3, poyo: 0xe9e6dc })] }),
    lote(90, 98.5, 5.9, 0xc08a6e, {
      armazon: { pisos: 2, base: 2.8, alto: 2.85, pilares: [90.2, 94.3, 98.3] }, tejado: chapa(1, .35, 0xa3a19c), vanos: [porton(92.2, 2.7, 2.4, 0x3f5b6b), puerta(95.3, .95, 2.1, 0x3f5b6b, { hojas: 1 }), ventana(97.1, 1.3, 1.1, 1.1, 0x5d5a56), ventana(92.2, 2.2, 3.85, 1.3, 0x5d5a56, { hojas: 4 }), ventana(96.3, 2.2, 3.85, 1.3, 0x5d5a56, { hojas: 4 })],
    }, 'armazonArcS'),
    lote(84, 90, 5.6, 0xb9c6cc, { tejado: chapa(.8, .3, 0xc2ced3, { fascia: [.16, 0xe6e6e0] }), pinta: [[84, 90, 0, .85, 0x6d7f8c]], bandas: [[2.9, .14, 0xe2e4e0, .09]], vanos: [puerta(85.2, 1, 2.15, 0x4c3a33, { hojas: 1, marco: 0xe2e4e0 }), reja(87.9, 1.8, 1.05, 1.25, 0x5b4a40, { hojas: 3, reja: 0xdfe2de }), ventana(85.7, 1.5, 3.65, 1.2, 0x5b4a40, { hojas: 2, poyo: 0xe2e4e0 }), ventana(88.4, 1.5, 3.65, 1.2, 0x5b4a40, { hojas: 2, poyo: 0xe2e4e0 })] }),
    lote(79, 84, 3.2, 0xb79674, { tejado: chapa(1.1, .4, 0x8f4940), zoc: [.5, 0x9a8d79, 'mamposteria'], vanos: [puerta(80.2, 1, 2.1, 0x6a4433, { hojas: 2 }), ['rombos', 82.4, 1.2, 1.1, 0x6a4433, 1.05, { reja: 0x4a3f3a, poyo: 0xd9ccb2 }]], desconchones: [[79.1, 83.9, .5, 2.9, 24, 0x9a7a58]] }),
    lote(69, 79, 5.7, 0xc9a26b, {
      tejado: chapa(1, .35, 0xa59db0, { fascia: [.18, 0xe6dcc2] }), pinta: [[69, 79, 0, .9, 0x8d5a48]], bandas: [[2.92, .16, 0xe9dfc6, .1]],
      vanos: [porton(71, 2.8, 2.45, 0x6b3a30), puerta(73.9, 1, 2.15, 0x6b3a30, { hojas: 1 }), reja(76.9, 2, 1.05, 1.25, 0x6b3a30, { hojas: 3 }), ...[70.8, 74, 77.2].map((s) => ventana(s, 1.8, 3.7, 1.25, 0x6b3a30, { hojas: 3, poyo: 0xe9dfc6 }))], medidores: [[75.1, 1.45]],
    }),
    lote(61, 69, 3, 0xa98468, { tejado: chapa(.9, .3, 0x7d5a48), vanos: [porton(63, 2.6, 2.3, 0x4a5a52), reja(66, 1.4, 1, 1.2, roble), puerta(68, .9, 2.05, roble, { hojas: 1 })], desconchones: [[61.2, 68.8, .1, 2.6, 34, 0x8f6d54]] }),
    lote(58, 61, 2.5, 0x9d8f7c, { fondo: .3, customRoof: true, vanos: [porton(59.5, 2.4, 2.3, 0x6f7678)] }),
    // Casa de tres plantas y cubierta verde con claraboyas.
    lote(47.5, 58, 8.3, 0xdcd6c6, {
      fondo: 9, customRoof: true, cubiertas: [['par', 47.5, 58, 0, -9, 8.3, 1.6, 0x3f5a4b, { luz: [[.2, .26, 0xcfd6cc], [.72, .78, 0xcfd6cc]] }]], pinta: [[47.5, 58, 0, .9, 0x5f6b60]], vuelos: [[47.5, 58, 3, 8.2, .5, 0xe4dfd0]],
      vanos: [['cortina', 49.6, 2.9, 2.45, 0x66756b, .08], ['cortina', 53, 2.7, 2.45, 0x66756b, .08], puerta(55.6, 1, 2.2, 0x3f4c44, { hojas: 1 }), ventana(57, .9, 1.2, 1.1, 0x4c5650)],
      sobre: [[.5, [3.85, 6.45].flatMap((y) => [49.3, 52.7, 56.1].map((s) => ventana(s, 2.3, y, 1.3, 0x4c5650, { hojas: 4 })))]],
    }),
    lote(45.7, 47.5, 2.4, 0xa89a86, { fondo: .3, customRoof: true, vanos: [puerta(46.6, 1, 2.05, 0x5b5f60, { hojas: 1 })] }),
  ], { arboles: [], postes: desde(56.6, 52, 26, 3), aparcar: [14, 38], poda: true })),
  ...cuadra(seis, via, barbara, acera(-1008.46, 1957.8, [
    lote(37.5, 45.7, 3.4, 0xb8906f, { customRoof: true, fondo: 9, cubiertas: [['pinon', 40.4, 45.7, 0, -9, 3.4, 1.1, 0x94664a], ['agua', 37.5, 40.4, 0, -9, 3.4, .5, 0xa5a29b]], vanos: [porton(39, 2.3, 2.35, 0x59646a), puerta(41.5, .95, 2.1, 0x59422f, { hojas: 1 }), ventana(43.8, 1.5, 1.1, 1.15, 0x5d5a56, { hojas: 3 })], desconchones: [[37.7, 45.5, .2, 3, 30, 0x9c7658]] }),
    lote(28, 37.5, 5.8, 0xb8866b, { armazon: { pisos: 2, base: 2.8, alto: 2.8, pilares: [28.2, 32.8, 37.3] }, tejado: chapa(.7, .3, 0xa5a5a1), vanos: [porton(30.4, 2.7, 2.4, 0x6b3a30), puerta(33.8, .95, 2.1, 0x6b3a30, { hojas: 1 }), ventana(35.8, 1.6, 1.1, 1.15, 0x5d5a56), ventana(30.4, 2.2, 3.8, 1.3, 0x5d5a56, { hojas: 4 }), ventana(35, 2.2, 3.8, 1.3, 0x5d5a56, { hojas: 4 })] }, 'armazonArcS'),
    lote(16.5, 28, 5.5, 0xd9d2c0, { tejado: chapa(1, .35, 0x8b9aa3), pinta: [[16.5, 28, 0, .8, 0x7d8a8c]], bandas: [[2.85, .14, 0xb9b3a2, .08]], vanos: [porton(18.6, 2.6, 2.35, 0x4c5a62), puerta(21.4, .95, 2.1, 0x57443a, { hojas: 1 }), reja(23.6, 1.6, 1.05, 1.2, 0x57504a), reja(26.3, 1.6, 1.05, 1.2, 0x57504a), ...[18.5, 22.3, 26].map((s) => ventana(s, 1.8, 3.6, 1.2, 0x57504a, { hojas: 3, poyo: 0xe9e4d6 }))] }),
    lote(11, 16.5, 2.8, 0xb3a28a, { tejado: chapa(.5, .2, 0xc9b26a), vanos: [porton(13.2, 3, 2.35, 0x7a6a3c)] }),
    lote(0, 11, 8.1, 0xba8468, { fondo: 9, armazon: { pisos: 3, base: 2.75, alto: 2.7, pilares: [.2, 5.4, 10.8] }, customRoof: true, cubiertas: [['cuatro', 0, 11, 0, -9, 8.1, 1.4, 0xa95a42, { vuelo: .3 }]], vanos: [['cortina', 2.4, 2.6, 2.35, 0x8b9294, .08], puerta(5.9, .95, 2.1, 0x57443a, { hojas: 1 }), ventana(8.6, 1.8, 1.05, 1.15, 0x5d5a56), ...[3.6, 6.3].flatMap((y) => [2.8, 8.2].map((s) => ventana(s, 2.3, y, 1.25, 0x5d5a56, { hojas: 4 })))] }, 'armazonArcS'),
  ], cerrada)),
]

// Vía de servicio por detrás del hospital, acera sur.
const trasera = cuadra(via, seis, 'TARIJA',
  acera(-998.81, 1967.44, [
    // Galpones largos de calamina, con el muro bajo a la calle.
    lote(84, 101.1, 3.3, 0xa7937d, { customRoof: true, fondo: 11, cubiertas: [['par', 84, 101.1, 0, -11, 3.3, 1.9, 0x8a7a6d, { luz: [[.3, .36, 0xb9a48c], [.66, .75, 0x6f5d50]] }]], vanos: [porton(97.6, 3.4, 2.7, 0x5b6468, { hojas: 4 }), puerta(93.6, .95, 2.1, 0x5b6468, { hojas: 1 }), ventana(90.6, 1.9, 1.5, .9, 0x5d5a56, { hojas: 3 }), ventana(86.6, 1.9, 1.5, .9, 0x5d5a56, { hojas: 3 })], garabatos: [[88, 89.4, 1.2, 0x4c5a6a]] }, 'galponArcS'),
    lote(65.5, 84, 3.5, 0xb59a80, { customRoof: true, fondo: 11, cubiertas: [['par', 65.5, 84, 0, -11, 3.5, 2, 0xb06a4c, { luz: [[.48, .54, 0xc98a68]] }]], vanos: [porton(68.5, 3.6, 2.8, 0x7d4a3c, { hojas: 4 }), ...[73, 76.6, 80.2].map((s) => ventana(s, 1.9, 1.5, .95, 0x5d5a56, { hojas: 3 })), puerta(82.6, .95, 2.1, 0x7d4a3c, { hojas: 1 })] }, 'galponArcS'),
    lote(57, 65.5, 2.5, 0xa98a70, { fondo: .3, customRoof: true, remate: 'pretil', remateColor: 0x978a78, obra: [[57, 65.5, 1.1, 2.4]], pinta: [[57, 65.5, 0, 1.1, 0x9b8b78]], vanos: [porton(59.2, 2.8, 2.4, 0x59646a)], verde: [['copa', 63.4, -3.2, 5, 1.7]] }),
    lote(47.3, 57, 5.6, 0xb98c70, { customRoof: true, fondo: 8, cubiertas: [['par', 47.3, 57, 0, -8, 5.6, 1.5, 0x7d5c4a]], pinta: [[47.3, 57, 0, .7, 0x867766]], bandas: [[2.85, .14, 0xc9b79a, .08]], vanos: [porton(55, 2.5, 2.35, 0x4c5a52), puerta(52.4, .95, 2.1, 0x57443a, { hojas: 1 }), reja(49.8, 1.7, 1, 1.2, 0x57504a, { hojas: 3 }), ...[49.4, 52.5, 55.3].map((s) => ventana(s, 1.5, 3.65, 1.2, 0x57504a, { hojas: 3, poyo: 0xe0d6c2 }))], desconchones: [[47.5, 56.8, .7, 2.7, 24, 0xa2775d]] }),
  ], { arboles: [], postes: desde(101.1, 96, 66), aparcar: [] }),
  acera(-945.53, 1975.46, [
    lote(43.5, 47.3, 5.6, 0xb98c70, { customRoof: true, fondo: 11, cubiertas: [['pinon', 43.5, 47.3, 0, -11, 5.6, .9, 0x7d5c4a]], pinta: [[43.5, 47.3, 0, .7, 0x867766]], bandas: [[2.85, .14, 0xc9b79a, .08]], vanos: [puerta(44.6, .95, 2.1, 0x57443a, { hojas: 1 }), ventana(45.8, 1.6, 3.65, 1.2, 0x57504a, { hojas: 3, poyo: 0xe0d6c2 })] }),
    lote(36, 43.5, 2.5, 0xb5a48c, { fondo: .3, customRoof: true, remate: 'pretil', remateColor: 0x9b8b76, vanos: [porton(41.4, 2.8, 2.35, 0x6b3a30)], detras: [[37, 43, -8, -12, 0, 2.9, 0xa98a70]], verde: [['copa', 38.6, -3.6, 5.8, 2, 0x5f7340]], desconchones: [[36.2, 43.3, .1, 1.4, 20, 0x9c8a72]] }),
    // Casa blanca de ventanas negras.
    lote(31, 36, 5.9, 0xe9e7e0, { fondo: 9, remate: 'pretil', remateColor: 0xd9d5ca, cubiertas: [['agua', 31.1, 35.9, -.2, -9, 5.9, .5, 0x8a6a58]], customRoof: true, caras: [['izq', 0, 5.8, -9, -.05, 0xe4e1d8]], vanos: [porton(32.9, 2.6, 2.4, 0x3f4245), puerta(35.1, .9, 2.1, 0x3f4245, { hojas: 1 }), ventana(33.5, 2.8, 3.7, 1.35, 0x2e3032, { hojas: 4, tile: 'cristal' })] }),
    // Ladrillo de tres plantas con dos ventanales metálicos arriba.
    lote(20, 31, 8.6, 0xb0664f, {
      fondo: 10, customRoof: true, cubiertas: [['agua', 20, 31, 0, -10, 8.6, .6, 0xa3a19c]], armazon: { pisos: 2, base: 5.6, alto: 2.85, pilares: [20.2, 30.8] },
      vanos: [porton(22.6, 2.8, 2.45, 0x7f8688), puerta(26, .95, 2.1, 0x57443a, { hojas: 1 }), ...[21.8, 24.6, 27.2, 29.6].map((s) => ventana(s, 1.7, 3.75, 1, 0x9a9a92, { hojas: 3, tile: 'cristal' })), ventana(23.4, 2.5, 6.35, 1.6, 0x8a7a55, { hojas: 3, tile: 'cristal', poyo: gris }), ventana(27.9, 2.5, 6.35, 1.6, 0x8a7a55, { hojas: 3, tile: 'cristal', poyo: gris })],
      chimeneas: [[21, 1.1, 0xa5654c], [29.8, 1.1, 0xa5654c]],
    }, 'armazonArcS'),
    // El bloque más alto de la vía: cinco plantas de ladrillo a dos aguas.
    lote(13.5, 20, 13.6, 0xae6650, {
      fondo: 11, customRoof: true, cubiertas: [['pinon', 13.5, 20, 0, -11, 13.6, 1.3, 0x8f4a40, { hastial: 0xb0664f }]], caras: [['izq', 3.1, 13.5, -11, -.05], ['der', 8.6, 13.5, -11, -.05]],
      armazon: { pisos: 4, base: 3, alto: 2.9, pilares: [13.65, 16.7, 19.85], desde: 3 }, pinta: [[13.5, 20, 0, 3, 0xa09a90]],
      vanos: [['cortina', 15.4, 2.6, 2.4, 0x8b9294, .08], puerta(18.5, 1, 2.15, 0x57443a, { hojas: 1 }), ventana(14.5, .8, 4.1, 1.5, 0x55585a, { hojas: 1 }), ventana(14.5, .8, 7.1, 1.5, 0x55585a, { hojas: 1 }), ventana(15, .9, 12.1, .6, 0x55585a, { hojas: 1, tile: 'cristal' }), ventana(18.4, .9, 12.1, .6, 0x55585a, { hojas: 1, tile: 'cristal' })],
      letreros: [[18.2, 19.4, 4, 6.2, 0xb9cfe0, [['', .2, tinta]], .12]],
    }, 'armazonArcS'),
    // Esquina de Tarija, de cubierta gris a dos aguas.
    lote(0, 13.5, 5.9, 0xe6e2d8, {
      fondo: 13.3, customRoof: true, cubiertas: [['pinon', .12, 13.4, 0, -13.2, 5.9, 1.9, 0xc3c5c1, { vuelo: 0 }]], pinta: [[0, 13.5, 0, .85, 0xb0524a]], bandas: [[2.95, .16, 0xc9c4b6, .1]],
      vanos: [['cortina', 2.4, 2.7, 2.45, 0x9aa0a0, .08], ['cortina', 6, 2.7, 2.45, 0xb0524a, .08], puerta(8.9, 1, 2.2, 0x57443a, { hojas: 1 }), reja(11.6, 1.9, 1.05, 1.25, 0x57504a, { hojas: 3 }), ...[2.2, 5.8, 9.2, 11.9].map((s) => ventana(s, 1.7, 3.75, 1.3, 0x57504a, { hojas: 3, poyo: 0xd0cabb }))],
    }),
  ], { arboles: [], postes: desde(47.3, 34, 4), aparcar: [] }))

// Manzana de la iglesia: Arce sobre la terraza, a unos 2,1 m de la calzada.
// La cota de la terraza baja 1,9 m de Potosí a Tarija.
const cotaArce = (m) => 14.1 + alzaHospital - 1.9 * m / 51.4
const terraza = (s0, s1, alto, color, datos = {}, estilo = 'terrazaArcS') => lote(s0, s1, alto, color, { fondo: 8, nivelar: { cota: +cotaArce((s0 + s1) / 2).toFixed(3) }, terraza: [cotaArce(s0), cotaArce(s1)], ...datos }, estilo)
const propio = { customBlock: true, customRoof: true, muroHasta: 0 }
const teja = (sube, vuelo, color, o = {}) => ({ tipo: 'teja', sube, vuelo, color, ...o })
const vieja = 0x7d6858
const iglesia = [
  ...cuadra(arce, 'TARIJA', 'POTOSÍ', acera(-878.39, 1933.59, [
    terraza(35.3, 51.4, 6.5, 0xbbae97, propio, 'temploArcS'),
    // Casa de adobe revocado, de puertas viejas y zócalo de cascote.
    terraza(24.4, 35.3, 3.35, 0xc3b8a3, {
      grada: [24.9, 28.1], tejado: teja(1.2, .4, 0xa87257), zoc: [.55, 0x9d917f, 'mamposteria'],
      vanos: [puerta(26.6, .95, 2.2, 0x7d8a72, { hojas: 1, marco: 0xddd3bf, ancho: .14 }), ventana(28.1, 1.05, 1.1, 1, 0xe6e2d6, { hojas: 3, cuadros: 3 }), ventana(29.7, .9, 1.1, 1, 0xd9d4c6, { hojas: 2, cuadros: 2 }), puerta(31.5, 1, 2.1, 0x6d5a46, { hojas: 2 }), puerta(34.1, .9, 2, 0x6d5a46, { hojas: 1 })],
      desconchones: [[24.6, 35.1, .5, 1.5, 30, 0x9d8566], [24.6, 35.1, 2.4, 3.2, 18, 0xa8957a]],
    }),
    terraza(21.2, 24.4, 3, 0xb7a183, { fondo: 6, tejado: chapa(.7, .25, 0xa9a49a), vanos: [puerta(22.5, .95, 2.05, vieja, { hojas: 1 })], desconchones: [[21.4, 24.2, .2, 2.7, 16, 0x9c8565]] }),
    // Casa ocre de tejas con umbrales de piedra.
    terraza(15, 21.2, 3.4, 0xb9a386, { tejado: teja(1.3, .45, 0xb0684c), pinta: [[15, 21.2, 0, .5, 0x9f8d73]], vanos: [puerta(15.95, .95, 2.2, vieja, { hojas: 2, cuart: 3 }, .2), puerta(18.75, 1, 2.2, 0x7c5444, { hojas: 2, cuart: 3 }, .2)], medidores: [[17.3, 1.35]], desconchones: [[15.2, 21, .4, 3, 26, 0xa38b6b], [15.2, 21, .3, 1, 12, 0xcdbfa6]] }),
    // Casa grande de adobe, con el revoque caído y ático de ventanucos.
    terraza(0, 15, 4, 0xcabda6, {
      esquina: true, customRoof: true, cubiertas: [['agua', 0, 15, -.4, -8, 4, .5, 0x9a8a7c, { hastial: 0x9b7c58 }]], remate: 'pretil', remateColor: 0xd6cfbe, atico: [1.6, 3.4, 5.3, 7.2, 9.1, 11, 12.9],
      adobe: [[1.6, 2.7, 2.4, 1.3], [6.9, 2.75, 3.3, 1.1], [11.2, 2.8, 3.6, 1.1, 0x9f8768], [8, .7, 2.2, .8], [14.1, 1.5, 1.3, 2.3], [3, .6, 1.6, .7]],
      vanos: [puerta(4.4, 1.3, 2.4, vieja, { hojas: 2, mont: .4, marco: 0xb5a58a, ancho: .1 }), puerta(9.45, .95, 2.2, 0x7c5444, { hojas: 1, marco: 0xb5a58a, ancho: .08 }), puerta(13.1, .95, 2.2, 0x7c5444, { hojas: 1 })],
      medidores: [[5.5, 1.35]], garabatos: [[6.3, 8.6, 1.5, 0xe9e6dc]], lineas: [], desconchones: [[.3, 14.8, .2, 3.3, 46, 0xb09a7c], [.3, 14.8, 1, 3.3, 24, 0xd6ccb8]],
    }),
  ], cerrada)),
  ...cuadra('TARIJA', arce, via, acera(-888.6, 1981.6, [
    lote(0, 2.9, 5, 0xbbae97, { ...propio, nivelar: { cota: alzaHospital } }, 'paseoArcS'),
    // Edificio rosado contiguo a la iglesia, de ventanas hondas y blancas.
    lote(2.9, 19, 6.9, 0xc0968e, {
      nivelar: { cota: 12.2 + alzaHospital }, fondo: 9, customRoof: true, cubiertas: [['par', 2.4, 19, .2, -9, 6.9, 1.7, 0x7d5c48]], pinta: [[16.3, 19, 0, 6.9, 0xe9e7e0], [2.9, 9, 0, 1.4, 0xb3ada2], [9, 13, 0, .7, 0xb3ada2]],
      vanos: [puerta(4.3, 1, 2.15, 0xe6e4dc, { hojas: 1 }), ...[[6, 3.9], [8.1, 1.7], [10.1, 3.9], [11.3, 3.9], [10.1, 1.4], [11.3, 1.4], [13.9, 3.9], [15.1, 3.9], [13.9, 1.4], [15.1, 1.4]].map(([s, y]) => ventana(s, .75, y, 1.7, 0xe4e1d8, { hojas: 1, tile: 'cristal', marco: 0xf1efe8, ancho: .14, poyo: 0xf1efe8 })), ...[17, 18.2].flatMap((s) => [1.2, 3, 4.9].map((y) => ventana(s, .5, y, .7, 0x55585a, { hojas: 1, tile: 'cristal' })))],
      afiches: [[4.05, 4.55, 1.1, 1.8, 0x3f6fa3, [['p', .5, .7, .7, .25, 0xf0efe9]], .07]], bajantes: [[16.2, .2, 6.7, 0xe9e7e0]],
    }),
    // Casa crema de cuerpos volados, sobre el estribo de piedra.
    lote(19, 29.5, 6.6, 0xe6ddc6, {
      nivelar: { cota: 16.6 + alzaHospital }, muroHasta: 0, fondo: 9, remate: 'losa', remateColor: 0xd6ccb2, detras: [[19, 29.5, -.02, -9, -5, .1, 0xa9a396]], vuelos: [[20.2, 24, 2.9, 6.4, 1, 0xede5d0], [25.4, 28.8, 2.9, 5.4, .7, 0xede5d0]],
      vanos: [puerta(25, 1, 2.15, 0x5b4030, { hojas: 1 }), ventana(22, 2, 1, 1.3, 0x5b4a40, { hojas: 3 }), ventana(27.6, 1.6, 1, 1.3, 0x5b4a40, { hojas: 3 })], sobre: [[1, [ventana(22.1, 2.8, 3.8, 1.5, 0x5b4a40, { hojas: 4 })]], [.7, [ventana(27.1, 2.4, 3.6, 1.3, 0x5b4a40, { hojas: 3 })]]],
    }),
    lote(29.5, 39.5, 8.4, 0xb98a72, { customRoof: true, fondo: 9, armazon: { pisos: 3, base: 2.8, alto: 2.75, pilares: [29.7, 34.5, 39.3] }, cubiertas: [['pinon', 29.5, 39.5, 0, -9, 8.4, 1.6, 0xc9a85c, { hastial: 0xb98a72 }]], vanos: [puerta(30.8, .95, 2.1, 0x5b4030, { hojas: 1 }), ventana(36.8, 1.8, 1, 1.2, 0x5d5a56, { hojas: 3 }), ...[3.7, 6.4].flatMap((y) => [32, 36.9].map((s) => ventana(s, 2.2, y, 1.3, 0x5d5a56, { hojas: 4 })))] }, 'armazonArcS'),
    lote(39.5, 42, 3, 0xe3e0d6, { fondo: 6, tejado: chapa(.4, .2, 0xd6d8d4), vanos: [puerta(40.7, .9, 2.05, 0x5b5f60, { hojas: 1 })] }),
    lote(42, 47, 5.6, 0xb0aca2, { fondo: 8, tejado: chapa(.7, .3, 0xa3a19c), pinta: [[42, 47, 0, .8, 0x7c7a74]], vanos: [porton(43.7, 2.5, 2.35, 0x4c5a62), puerta(46, .9, 2.1, 0x57443a, { hojas: 1 }), ventana(44.5, 2.4, 3.6, 1.3, 0x57504a, { hojas: 4 })] }),
    lote(47, 49.1, 5.5, 0xd2b48c, { fondo: 6, tejado: chapa(.8, .3, 0x9c4a42), vanos: [ventana(48, 1.2, 3.6, 1.2, 0x57504a, { hojas: 2 }), puerta(48, .95, 2.1, 0x57443a, { hojas: 1 })] }),
  ], cerrada)),
  ...cuadra('TARIJA', via, barbara, acera(-890.2, 1986, [
    lote(0, 4.7, 5.5, 0xd2b48c, { fondo: 6, tejado: chapa(.8, .3, 0x9c4a42), pinta: [[0, 4.7, 0, .8, 0x8a5a4c]], vanos: [['cortina', 2.3, 2.5, 2.35, 0x8b9294, .08], ventana(2.3, 2.1, 3.6, 1.2, 0x57504a, { hojas: 3 })] }),
  ], cerrada), acera(-897, 2027.2, [
    lote(0, 12, 5.5, 0xc9c1ae, { tejado: chapa(.8, .3, 0xa3a19c), pinta: [[0, 12, 0, .8, 0x857a6c]], bandas: [[2.85, .14, 0xb2a892, .08]], vanos: [porton(2.2, 2.6, 2.35, 0x4c5a62), puerta(5, .95, 2.1, 0x57443a, { hojas: 1 }), reja(8, 1.7, 1.05, 1.2), ...[2.4, 6, 9.6].map((s) => ventana(s, 1.8, 3.6, 1.2, 0x57504a, { hojas: 3 }))] }),
    lote(12, 24, 3.1, 0xb18e6f, { tejado: chapa(1.1, .35, 0x7d5c48), vanos: [porton(14.4, 2.8, 2.35, 0x6b3a30), puerta(18, .95, 2.05, 0x57443a, { hojas: 1 }), reja(21.4, 1.5, 1, 1.15)], desconchones: [[12.2, 23.8, .1, 2.7, 34, 0x94745a]] }),
    lote(24, 33, 5.6, 0xb8866b, { armazon: { pisos: 2, base: 2.8, alto: 2.8, pilares: [24.2, 28.5, 32.8] }, tejado: chapa(.9, .3, 0x9a5a46), vanos: [porton(26.2, 2.6, 2.35, 0x59646a), puerta(30.4, .95, 2.1, 0x57443a, { hojas: 1 }), ...[26.3, 30.8].map((s) => ventana(s, 2.2, 3.8, 1.25, 0x5d5a56, { hojas: 4 }))] }, 'armazonArcS'),
    lote(33, 41.8, 8.2, 0xe2e0d8, { customRoof: true, pinta: [[33, 41.8, 0, .8, 0x5f7f97]], vanos: [['cortina', 35.4, 2.7, 2.35, 0x8b9294, .08], puerta(39.4, .95, 2.1, 0x57443a, { hojas: 1 }), ...[3.7, 6.3].flatMap((y) => [35.2, 39.4].map((s) => ventana(s, 2.2, y, 1.3, 0x57504a, { hojas: 4 })))] }),
  ], cerrada)),
  // Potosí en cuesta: casas de dos plantas sobre una acera levantada.
  ...cuadra('POTOSÍ', arce, barbara, acera(-827.35, 1939.83, [
    lote(98.6, 104.3, 4.3, 0xcabda6, { fondo: 6, customRoof: true, vanos: [puerta(101.2, 1, 2.1, vieja, { hojas: 1 })], desconchones: [[98.8, 104, .2, 3.6, 34, 0xa88c69]], vereda: .8 }),
    // Muro ciego de cemento con dos puertas blancas.
    lote(83.5, 98.6, 5.2, 0x7e7d7b, { fondo: 8, customRoof: true, remate: 'pretil', remateColor: 0x9b9993, cubiertas: [['agua', 83.5, 98.6, -.3, -8, 5.2, .5, 0xa9a49a]], placas: [[86.5, 3.4, 2.6, 1.9, 0x9a9995], [90.5, 3.4, 2.6, 1.9, 0x94938f]], trazos: [[[[92.4, 3], [94, 4.6], [95.6, 3], [92.4, 3]], 0xb9b7b0, .09]], vanos: [puerta(94, .95, 2.1, 0xe6e4dc, { hojas: 1 }), puerta(97.9, .95, 2.1, 0xe6e4dc, { hojas: 1 })], vereda: .8 }),
    lote(72, 83.5, 5.6, 0xc58a50, { tejado: chapa(.9, .35, 0x8f5a48), zoc: [.6, 0x9a8d79, 'mamposteria'], vanos: [porton(73.6, 1.5, 2.3, 0xc9682f), porton(81.8, 2, 2.3, 0xc9682f), ventana(75.6, 1.6, 3.6, 1.25, 0x5b3a2c, { hojas: 3 }), ventana(80, 1.6, 3.6, 1.25, 0x5b3a2c, { hojas: 3 }), reja(77.8, 1.5, 1.05, 1.2, 0x5b3a2c)], vereda: .9 }),
    // Casa terracota de puertas verdes y revoque caído.
    lote(50, 72, 5.7, 0xb5744f, {
      tejado: teja(1.3, .45, 0xa87257), zoc: [.7, 0x94897a, 'mamposteria'], vanos: [...[52.5, 58.5, 62.5, 69].map((s) => puerta(s, 1.05, 2.25, 0x4f7a5e, { hojas: 2, marco: 0xc79a72, ancho: .1 }, .25)), ...[52.5, 57, 61.5, 66, 70].map((s) => ventana(s, 1.05, 3.55, 1.35, 0x4f7a5e, { hojas: 2, marco: 0xc79a72, ancho: .1 })), reja(55.5, 1, 1.05, 1.2, 0x4f7a5e), reja(65.8, 1, 1.05, 1.2, 0x4f7a5e)],
      desconchones: [[50.2, 71.8, .6, 5.3, 110, 0xc99a74], [50.2, 71.8, .5, 2, 40, 0x9a6a4a]], vereda: 1,
    }),
    lote(39, 50, 3.4, 0xa68a68, { fondo: .4, customRoof: true, zoc: [.7, 0x94897a, 'mamposteria'], vanos: [puerta(44.4, 1.2, 2.1, 0x6d5a46, { hojas: 2 })], cubiertas: [['par', 39, 50, .12, -.5, 3.4, .25, 0xa87257, { vuelo: .12 }]], desconchones: [[39.2, 49.8, .6, 3.1, 50, 0x8d7152]], verde: [['copa', 47, -4, 5.6, 1.9]], vereda: 1 }),
    lote(27.5, 39, 5.9, 0x86624c, { tejado: chapa(.8, .3, 0x9a8a7c), zoc: sillar(.9), vanos: [...[29, 33.2, 37.4].map((s) => puerta(s, 1.05, 2.25, 0x6b2f2c, { hojas: 2, marco: 0xe9e4d8, ancho: .1 }, .2)), ...[29.4, 33.2, 37].map((s) => ventana(s, 1.7, 3.8, 1.25, 0x8a3a34, { hojas: 3, marco: 0xe9e4d8, ancho: .1 }))], vereda: 1 }),
    lote(17, 27.5, 5.7, 0xe0cd9a, { tejado: chapa(.7, .3, 0xa9a49a), zoc: sillar(.85), bandas: [[2.95, .14, 0xc9b27c, .08]], vanos: [['porton', 21.8, 2.5, 2.4, 0xc07a3a, .1, { hojas: 4 }], puerta(25.4, .95, 2.15, 0xa8602f, { hojas: 1 }), reja(18.6, 1.4, 1.05, 1.2, 0x7a3f30), ...[18.8, 22.2, 25.6].map((s) => ventana(s, 1.8, 3.65, 1.25, 0x7a3f30, { hojas: 3 }))], tubos: [[27, 3, 6.4]], vereda: 1 }),
    lote(5.5, 17, 5.7, 0xd9dcc3, { tejado: chapa(.7, .3, 0xa9a49a), zoc: [.8, 0x9d968a, 'piedra'], bandas: [[2.95, .14, 0xd9b84a, .08]], vanos: [['porton', 8, 1.5, 2.35, 0x8a5a34, .25, { hojas: 2, cuart: 4 }], ['tijera', 15.6, 1.1, 2.2, 0xe9e7e0, .1], reja(10.8, 1.4, 1.05, 1.2, 0x5b4a40, { reja: 0xe9e7e0 }), reja(13.2, 1.4, 1.05, 1.2, 0x5b4a40, { reja: 0xe9e7e0 }), ventana(11.2, 4.2, 3.7, 1.25, 0x5b4a40, { hojas: 6, poyo: 0xd9b84a }), ventana(7.4, 1.6, 3.7, 1.25, 0x5b4a40, { hojas: 3, poyo: 0xd9b84a })], vereda: .9 }),
    lote(0, 5.5, 3.4, 0xe3d8bd, { tejado: chapa(.6, .25, 0xa9a49a), vanos: [['porton', 1.9, 2.3, 2.3, 0xe6e4dc, .1, { hojas: 4 }], ventana(4.4, 1.1, 1.05, 1.15, 0x5b4a40, { hojas: 2, cuadros: 2 })], faldones: [[.5, 3.3, 2.5, 2.62, 0xc9c4b6, .6]], vereda: .6 }),
  ], cerrada)),
  ...cuadra(barbara, 'POTOSÍ', 'TARIJA', acera(-847.41, 2042.2, [
    lote(0, 10.5, 8.2, 0xe2e0d8, { customRoof: true, fondo: 8.8, cubiertas: [['cuatro', 0, 10.5, 0, -8.8, 8.2, .9, 0xb9cbd6, { vuelo: .2 }]], pinta: [[0, 10.5, 0, .8, 0x5f7f97]], vanos: [porton(2.8, 2.6, 2.35, 0x4c5a62), puerta(6.4, .95, 2.1, 0x57443a, { hojas: 1 }), ...[3.7, 6.3].flatMap((y) => [2.8, 7.4].map((s) => ventana(s, 2.2, y, 1.3, 0x57504a, { hojas: 4 })))] }),
    lote(10.5, 24, 2.6, 0xb5a48c, { fondo: .3, customRoof: true, zoc: sillar(.9), remate: 'pretil', remateColor: 0x9b8b76, vanos: [porton(13.4, 2.6, 2.3, 0x6b3a30)], verde: [['copa', 20, -4, 5.4, 1.9]] }),
    lote(24, 35.7, 8.3, 0xb0664f, { armazon: { pisos: 3, base: 2.75, alto: 2.75, pilares: [24.2, 28, 31.8, 35.5] }, tanques: [[26, -2.4, 8.3], [27.8, -2.4, 8.3]], vanos: [porton(26, 2.5, 2.35, 0x59646a), puerta(30, .95, 2.1, 0x57443a, { hojas: 1 })], placas: [3, 5.75].flatMap((y) => [26.1, 29.9, 33.6].map((s) => [s, y + 1.45, 2.9, 1.7, 0x2e2826, .012])), barandas: [[24.4, 35.4, 3.05, .5, 0x8a5a44, .8], [24.4, 35.4, 5.8, .5, 0x8a5a44, .8]] }, 'armazonArcS'),
    lote(35.7, 51.8, 5.4, 0xe3d8bd, { fondo: 8, tejado: chapa(.8, .3, 0xa9a49a), pinta: [[35.7, 51.8, 0, .7, 0x9a8f7c]], vanos: [reja(48.6, .9, 1.4, .9), puerta(44.6, .95, 2.1, 0x57443a, { hojas: 1 }), porton(40, 2.6, 2.35, 0x6b3a30), ...[38.2, 43, 48].map((s) => ventana(s, 1.7, 3.6, 1.2, 0x57504a, { hojas: 3 }))] }),
  ], cerrada)),
]

// Caras sin paso y sin imagen a pie de calle: el parcelario, el tono de cada
// cubierta y las plantas son los del satélite; los huecos, supuestos y sin
// rótulos. [s0, s1, plantas, muro, cubierta, forma, fondo]. 'esquina' es la
// vuelta de una casa cuya cubierta ya pone la otra cara.
const muros = { crema: 0xdcd0b4, cal: 0xe2dfd5, adobe: 0xab8b6b, ocre: 0xc39c66, verde: 0x9db39c, rosa: 0xc6a29a, gris: 0xb3aea4, ladrillo: 0xb98a72, celeste: 0xb3c3c9, rojo: 0x9d6e65 }
const carpinterias = [0x57504a, 0x6a4a35, 0x5d5a56, 0x6b3a30, 0x4c5a62], hojasDe = [0x4c5a62, 0x6b3a30, 0x7d6a3f, 0x59646a, 0x5a2f2c, 0x4a5a52]
const vecina = (s0, s1, n, muro, techo, forma = 'casa', hondo) => {
  const w = s1 - s0, k = Math.round(s0 * 7 + s1 * 3), color = muros[muro], c = carpinterias[k % 5], p = hojasDe[k % 6], alto = [0, 3.2, 5.6, 8.2][n]
  if (forma === 'tapia' || forma === 'arboles') return lote(s0, s1, 2.4 + (k % 3) * .12, color, {
    fondo: .3, customRoof: true, remate: 'pretil', remateColor: 0x9b8b76, ...(k % 2 && { zoc: [.6, 0x9d917f, 'mamposteria'] }),
    vanos: w > 4 ? [porton(s0 + 2.2, 2.4, 2.2, p)] : [puerta(s0 + w / 2, .95, 2.05, p, { hojas: 1 })], desconchones: [[s0 + .2, s1 - .2, .2, 1.8, Math.round(w * 2.4), 0x94775c]],
    ...(forma === 'arboles' && { verde: [['copa', s0 + w * .62, -3.4, 5.4, 1.8]] }), ...(techo && { detras: [[s0 + w * .2, s1 - .2, -6.5, -11, 0, 2.9, color]] }),
  })
  // De izquierda a derecha: portón o tienda cerrada, puerta y ventanas.
  const garaje = w > 6.4, x = s0 + (garaje ? 3.6 : 1.1), libres = s1 - x - .9, m = Math.max(1, Math.round(libres / 2.7)), q = Math.max(1, Math.round(w / 3.1)), inverso = k % 2 ? (s) => s0 + s1 - s : (s) => s
  const vanos = [...(garaje ? [porton(inverso(s0 + 1.9), 2.5, 2.35, p)] : []), puerta(inverso(x + .2), .95, 2.1, c, { hojas: 1 }), ...(libres > 1.5 ? Array.from({ length: m }, (_, i) => (k % 3 ? reja : ventana)(inverso(x + 1 + (i + .5) * (libres - .2) / m), Math.min(1.5, libres / m - .5), 1.05, 1.15, c, { hojas: 2 })) : [])]
  for (let f = 1; f < n; f++) for (let i = 0; i < q; i++) vanos.push(ventana(s0 + (i + .5) * w / q, Math.min(1.9, w / q - .9), .95 + 2.65 * f, 1.2, c, { hojas: 3, ...(k % 4 && { poyo: tono(color) }) }))
  const obra = muro === 'ladrillo', largo = hondo ?? Math.max(6, Math.min(11, w * .95))
  return lote(s0, s1, alto, color, {
    vanos, fondo: largo, ...(obra ? { armazon: { pisos: n, base: 2.75, alto: 2.65, pilares: [s0 + .15, ...(w > 7 ? [(s0 + s1) / 2] : []), s1 - .15] } } : { pinta: [[s0, s1, 0, .7, zocaloDe(color)]], ...(n > 1 && { bandas: [[2.85, .12, tono(color), .07]] }) }),
    ...(forma === 'esquina' ? { customRoof: true } : forma === 'cuatro' ? { customRoof: true, cubiertas: [['cuatro', s0, s1, 0, -largo, alto, Math.min(1.7, Math.min(w, largo) * .17), techo, { vuelo: .25 }]] } : forma === 'pinon' ? { customRoof: true, cubiertas: [['pinon', s0, s1, 0, -largo, alto, Math.min(1.7, w * .17), techo, { hastial: color }]] } : forma === 'terraza' ? { remate: 'pretil', remateColor: tono(color), tanques: [[s0 + 1.6, -2, alto]] } : { tejado: chapa(Math.min(1.4, largo * .13), .3, techo) }),
    ...(n === 1 && !obra && { desconchones: [[s0 + .2, s1 - .2, .3, 2.8, Math.round(w * 2.2), zocaloDe(color)]] }),
  }, obra ? 'armazonArcS' : 'casaArcS')
}
const mezcla = (c, f) => [16, 8, 0].reduce((a, b) => a | Math.min(255, Math.round((c >> b & 255) * f)) << b, 0)
const tono = (c) => mezcla(c, 1.08), zocaloDe = (c) => mezcla(c, .74)
const cara = (x, z, filas) => acera(x, z, filas.map((f) => vecina(...f)), cerrada)
const alReves = (filas) => [...filas].reverse()

const calladas = [
  // Arce, norte: medida de oeste a este.
  ...cuadra(arce, soria, seis, cara(-996.02, 1891.33, [
    [0, 6, 2, 'crema', 0, 'esquina'], [6, 17, 1, 'adobe', 0x96664a], [17, 26, 2, 'cal', 0xa3a29d], [26, 40, 2, 'gris', 0x9f9cab], [40, 54, 1, 'rojo', 0x9c4a42], [54, 65.5, 2, 'crema', 0xc3c5c1], [65.5, 71.9, 3, 'ladrillo', 0xa3a19c, 'casa', 6], [71.9, 77.9, 3, 'cal', 0, 'esquina'],
  ]), cara(-1075.2, 1888.23, alReves([
    [0, 4.5, 2, 'cal', 0, 'esquina'], [4.5, 10, 2, 'adobe', 0x5f4a3e, 'casa', 4], [10, 24, 2, 'celeste', 0x8b9aa3], [24, 31, 1, 'adobe', 0, 'tapia'], [31, 38.5, 1, 'crema', 0xc9b99a, 'pinon'], [38.5, 45, 3, 'ocre', 0xd9c987], [45, 54, 2, 'rosa', 0xb39db0], [54, 61, 1, 'adobe', 0x7d5c48], [61, 69, 2, 'ladrillo', 0x96543f], [69, 78.1, 2, 'cal', 0, 'esquina'],
  ]))),
  // Soria: al norte, la casa roja de la esquina de San Felipe y la verde de
  // tres plantas que se ve desde el cruce.
  ...cuadra(soria, sf, arce, acera(-1072.71, 1877.5, [
    lote(0, 9.5, 7.3, 0x9d6e65, { fondo: 9, remate: 'pretil', remateColor: 0xe9e3d6, bandas: [[4.82, .2, 0xe6dfd1, .1]], zocs: [[0, 9.5, .95, 0xb9a893, 'baldosa', 0x9a8b78]], vanos: [ventana(1.7, 1.6, 5, 1.2, 0x6f4034, { hojas: 3, cuadros: 3, marco: hueso, ancho: .1 }), reja(1.7, 1.6, 1.6, 1.2, 0x7a4038, { hojas: 3, marco: hueso, ancho: .1, reja: 0x8c4a42 }), ventana(6.4, 1.8, 5, 1.2, 0x6f4034, { hojas: 4, cuadros: 3, marco: hueso, ancho: .1 }), reja(6.4, 1.8, 1.6, 1.2, 0x7a4038, { hojas: 3, marco: hueso, ancho: .1, reja: 0x8c4a42 })], desconchones: [[.2, 9.3, 1, 4.6, 26, 0x8c5f57]] }),
    lote(9.5, 25, 8.4, 0x7d9c86, { fondo: 10, remate: 'pretil', remateColor: 0xe6e8e0, bandas: [[2.95, .3, 0xe6e8e0, .1], [5.7, .3, 0xe6e8e0, .1]], vanos: [porton(11.6, 2.8, 2.4, 0x4c5a52), puerta(14.6, 1, 2.15, 0x4c5a52, { hojas: 1 }), reja(17.6, 2, 1.05, 1.2, 0x57504a), reja(21.8, 2, 1.05, 1.2, 0x57504a)], corridas: [[10, 24.5, 3.75, 5.1, 0, 12, 0xe6e8e0], [10, 24.5, 6.45, 7.8, 0, 12, 0xe6e8e0]] }),
    vecina(25, 31, 2, 'crema', 0xb5683f), vecina(31, 40, 1, 'gris', 0, 'arboles'),
    lote(40, 64, 2.6, 0x7a5f4e, { fondo: .3, customRoof: true, remate: 'pretil', remateColor: 0xe6e2d6, vanos: [porton(43.4, 4.2, 2.4, 0x5a4a40, { hojas: 4 })], pilastras: Array.from({ length: 9 }, (_, i) => [40.3 + i * 2.93, .34, 0x8f7260, .12]), desconchones: [[40.2, 63.8, 2.2, 2.56, 40, 0xe6e2d6]] }),
    vecina(64, 72.5, 1, 'adobe', 0x7d5c48), vecina(72.5, 85, 1, 'gris', 0x9f9d97), vecina(85, 95.9, 2, 'crema', 0xa9654a, 'cuatro', 6),
  ], cerrada)),
  ...cuadra(soria, arce, barbara, cara(-1090.84, 1929.45, [
    [0, 13, 2, 'cal', 0xc3c5c1, 'cuatro', 9.1], [13, 24, 1, 'adobe', 0x5f4a3e], [24, 32, 2, 'ladrillo', 0x7d5c48], [32, 37, 1, 'gris', 0xa3a19c], [37, 44.1, 1, 'adobe', 0x7d5c48, 'arboles'],
  ]), cara(-1107, 1984.05, [
    [0, 4, 1, 'adobe', 0x5f4a3e], [4, 9, 2, 'rosa', 0x9a8288], [9, 16, 2, 'ladrillo', 0xa3a19c], [16, 20, 1, 'adobe', 0, 'tapia'], [20, 29, 1, 'adobe', 0x5f4a3e], [29, 35, 1, 'gris', 0, 'tapia'], [35, 47, 1, 'adobe', 0, 'arboles'], [47, 52, 1, 'cal', 0xc3c5c1], [52, 56.9, 1, 'crema', 0, 'arboles'],
  ])),
  ...cuadra(barbara, soria, seis, cara(-1016.53, 2002.8, [
    [0, 4, 1, 'adobe', 0, 'tapia'], [4, 11, 1, 'verde', 0x8a8263], [11, 18, 2, 'rosa', 0xc09a92], [18, 27, 2, 'gris', 0x9f9cab], [27, 34, 1, 'adobe', 0xb5683f], [34, 43, 2, 'ladrillo', 0xa3a19c], [43, 49, 1, 'adobe', 0x7d5c48], [49, 56, 1, 'crema', 0xc3c5c1], [56, 63, 2, 'celeste', 0xa3a19c], [63, 69, 2, 'crema', 0xcbbd9c, 'terraza'], [69, 76, 1, 'rojo', 0x9c4a42], [76, 83.4, 3, 'ladrillo', 0x9c4a42], [83.4, 92.4, 3, 'ladrillo', 0, 'esquina'],
  ])),
  // Manzana de atrás: Tarija, Santa Bárbara y el remate de 6 de Octubre.
  ...cuadra('TARIJA', via, barbara, cara(-898.82, 1982.68, alReves([
    [0, 6, 1, 'adobe', 0, 'esquina'], [6, 10.5, 1, 'gris', 0, 'tapia'], [10.5, 22, 2, 'ocre', 0xc9a85c, 'pinon'], [22, 30, 1, 'adobe', 0x5a4a42], [30, 43.3, 2, 'cal', 0, 'esquina'],
  ]))),
  ...cuadra(barbara, seis, 'TARIJA', cara(-906.8, 2025.2, [
    [0, 10.5, 3, 'crema', 0x8b9aa3, 'cuatro', 6.7], [10.5, 17.5, 1, 'adobe', 0x9a8288, 'casa', 12], [17.5, 24.5, 1, 'ocre', 0xb5785a, 'casa', 15], [24.5, 32, 2, 'ladrillo', 0xa3a19c, 'casa', 13], [32, 38, 1, 'gris', 0, 'arboles'], [38, 46, 3, 'ladrillo', 0xc9a85c, 'pinon', 15], [46, 54, 1, 'adobe', 0x7d5c48, 'casa', 17], [54, 62, 2, 'cal', 0xa3a29d, 'casa', 12], [62, 70.5, 1, 'adobe', 0x7d5c48, 'casa', 16], [70.5, 80, 2, 'rosa', 0x8f3f38, 'pinon', 17], [80, 84.5, 1, 'gris', 0xa3a19c, 'casa', 9], [84.5, 95, 2, 'crema', 0xa8643f, 'casa', 13], [95, 100.8, 1, 'adobe', 0x7d5c48, 'cuatro', 6],
  ])),
  ...cuadra(seis, via, barbara, cara(-1005.55, 2005.06, [
    [0, 11, 1, 'adobe', 0, 'esquina'], [11, 20, 2, 'gris', 0x7d5c48], [20, 26, 1, 'crema', 0xc9b99a], [26, 31.5, 1, 'adobe', 0, 'arboles'], [31.5, 38.2, 3, 'crema', 0, 'esquina'],
  ])),
]

export const arceSur = [...sanFelipe, ...octubre, ...trasera, ...iglesia, ...calladas]
