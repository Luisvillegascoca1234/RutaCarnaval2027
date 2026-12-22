// Caro, acera sur entre La Plata y Soria Galvarro.
import { acera, cuadra } from './predios'
import { casa } from './juninMercado'

// Medidas sobre panorámicas de julio y agosto de 2015 rectificadas en el
// plano del muro (ver fuentes-centro.md). Las posiciones son metros desde la
// esquina de Soria, a la izquierda mirando desde la calzada: la calle mide
// 77,1 m y el trazado del juego 84,6, que se reparten a escala.
const tinta = 0x2b2c30, cola = 0xb23a34, grana = 0x6b2f2c, pardo = 0x5a4034, hueso = 0xeeece4
const ventana = (s, b, y0, h, c = pardo, o = {}) => ['ventana', s, b, h, c, y0, o]
const reja = (s, b, y0, h, c = pardo, o = {}) => ['reja', s, b, h, c, y0, o]
const puerta = (s, b, h, c = pardo, o = {}, y0 = .1) => ['puerta', s, b, h, c, y0, o]
const chapa = (sube, vuelo, color, o = {}) => ({ tipo: 'chapa', sube, vuelo, color, ...o })

export const caroSur = cuadra('CARO', 'LA PLATA', 'SORIA GALVARRO',
  acera(-811.72, 809.88, [
    // Esquina crema de La Plata: alero de yeso, zócalo granate y pintadas.
    casa(66.3, 77.1, 4.95, 0xddd3b4, {
      fondo: 7, sinPlaca: true, tejado: chapa(1.4, .5, 0xd3dade, { fascia: [.22, 0xd9d0b4] }), pinta: [[69, 77.1, 0, .8, 0x7c3230]],
      vanos: [ventana(68, .75, 2.25, .85, 0x8a302f, { hojas: 1 }), ['tablas', 67.9, .5, .42, 0x4a3a32, 4.12, { hojas: 1 }], reja(72, 1.6, 1.6, 1.5, 0x8a3a34, { reja: 0x7a4a44, hojas: 3, marco: 0x7c3230, ancho: .1 }), puerta(75.3, 1.25, 2.6, 0x9a2f2c, { hojas: 2 })],
      placas: [[67, .5, .3, .22, 0x5b5048]], medidores: [[70.2, 1.5]],
      garabatos: [[68.9, 70.6, 1.75, tinta], [70, 71.3, 1.25, 0x6f6f9c], [72.9, 74.4, 1.8, tinta], [73.1, 74.2, 1.3, cola], [76, 77, 1.5, 0x3a8c93]],
      desconchones: [[66.4, 77, 3.5, 4.7, 12, 0xb79f80], [66.4, 69, .2, 1.6, 12, 0xb09a80]],
    }),
    // Casa turquesa: un solo zócalo rosado y tres cubiertas escalonadas.
    casa(62, 66.3, 4.6, 0x7bada6, {
      tejado: chapa(1.0, .35, 0x9c8f84), ventanaRota: [64.1, 1.3, 2.05, 3.4], pinta: [[62, 66.3, 0, .75, 0xb99a8e]],
      vanos: [['rombos', 64.1, 1.3, .9, 0x6a4a3c, 2.05, { marco: hueso, ancho: .17, reja: 0xe8e6de }]],
      garabatos: [[62.4, 63.3, 1.5, 0x3f6f70], [65, 66.1, 1.6, tinta]], desconchones: [[62.1, 66.2, .55, 1.0, 14, 0xb99a8e], [62.1, 66.2, 3.5, 4.5, 8, 0xa9cdc8]],
    }, 'turquesaCarS'),
    casa(56.4, 62, 4.3, 0x7bada6, {
      tejado: chapa(1.0, .35, 0x9c8f84), ventanaRota: [59.6, 1.3, 1.5, 2.65, true], pinta: [[56.4, 62, 0, .7, 0xb99a8e]],
      vanos: [['rombos', 59.6, 1.3, .9, 0x6a4a3c, 1.5, { marco: hueso, ancho: .17, reja: 0xe8e6de }]],
      medidores: [[56.9, 1.35]], garabatos: [[57.4, 58.5, 1.3, tinta], [60.8, 61.7, 1.5, 0x3f6f70]], desconchones: [[56.5, 61.9, .5, .95, 16, 0xb99a8e], [56.5, 61.9, 3.2, 4.2, 9, 0xa9cdc8]],
    }, 'turquesaCarS'),
    casa(51.5, 56.4, 4.55, 0x7bada6, {
      tejado: chapa(1.0, .35, 0x9c8f84), ventanaRota: [53.5, 1.3, 1.35, 2.75], pinta: [[51.5, 56.4, 0, .65, 0xb99a8e]],
      vanos: [['rombos', 53.5, 1.3, .9, 0x6a4a3c, 1.35, { marco: hueso, ancho: .17, reja: 0xe8e6de }], puerta(55.6, .85, 2.1, 0x6f4a38, { hojas: 1 })],
      garabatos: [[51.8, 52.6, 1.5, tinta]], desconchones: [[51.6, 55.1, .5, .9, 12, 0xb99a8e], [51.6, 56.3, 3.4, 4.4, 9, 0xa9cdc8]],
    }, 'turquesaCarS'),
    // Muro de adobe retirado, sin revoque en el metro superior.
    casa(44.9, 51.5, 4.5, 0x9d8b72, {
      retiro: .8, fondo: 6, sinPlaca: true, tejado: chapa(.5, .15, 0x8f8478), adobes: [3.35, 4.45],
      vanos: [reja(45.9, 1.1, .4, 1.5, 0x4a3a32, { reja: hueso })],
      garabatos: [[47, 48.6, 1.75, tinta], [48.7, 50.6, 1.7, tinta], [49, 50.2, 1.15, cola]], desconchones: [[45, 51.4, .2, 3.2, 34, 0x8a775d], [45, 51.4, 2.6, 3.5, 9, 0xb09f86]],
    }, 'adobeVistoCarS'),
    // Casa estrecha de dos tonos.
    casa(42.3, 44.9, 4.6, 0xc68558, {
      retiro: .5, tejado: chapa(.6, .2, 0x9a8c7e), pinta: [[42.3, 44.9, 0, 2.4, 0xe3d5b2]], bandas: [[2.42, .05, 0xb9703a, .04]],
      vanos: [puerta(43.4, 1.1, 2.1, 0x6a4433, { hojas: 2 }, .2)], gradas: [[43.4, 1.2, .2]], garabatos: [[44.1, 44.7, 1.4, tinta]],
      desconchones: [[42.4, 44.8, .1, .7, 8, 0xb7a584]],
    }, 'plintoCarN'),
    // Casa malva del portón granate y las pintadas.
    casa(35.6, 42.3, 5.5, 0xaa9ba3, {
      retiro: .5, tejado: chapa(.7, .3, 0x9d9890, { fascia: [.2, 0xe6e4dc] }), zoc: [.35, 0x8f7f84],
      vanos: [['tijera', 37.9, 1.9, 2.45, 0x7a2f2e, .1], ventana(38.5, 1.8, 3.8, 1.0, 0xb0793c, { hojas: 3, poyo: 0xd6c6cc }), puerta(41.3, .95, 2.2, 0x5f4030, { hojas: 1 }, .3)],
      gradas: [[41.3, 1.1, .28]], bajantes: [[40.5, .2, 5.3, 0xd9d6ce]], medidores: [[39.6, 1.45]],
      garabatos: [[42, 42.25, 1.5, tinta]], textos: [['YOLAND', 39.95, 1.95, .8, .22, 0x3b4a78, { d: .02, roll: .05 }], ['DESKR', 36.25, 1.75, .8, .24, tinta, { d: .02, roll: -.05 }], ['Santy', 39.9, 1.05, .7, .22, 0x7a2f55, { d: .02 }]],
      desconchones: [[35.7, 42.2, .2, .9, 12, 0x9c878f]],
    }, 'plintoCarN'),
    // Casa blanca de zócalo de piedra con cajón volado en la planta alta.
    casa(32.1, 35.6, 7.0, 0xe9e8e2, {
      retiro: .5, zoc: [1.1, 0x9b9388, 'mamposteria'], remate: 'losa', remateColor: 0xd7d5cc, cajon: [5.2, 7.0, .8],
      vanos: [reja(32.75, .95, 1.15, 1.05, 0x8d8a84, { reja: 0xf4f3ee }), puerta(33.9, .75, 1.9, 0x8b8e90, { hojas: 1 }), ventana(33.95, 1.8, 3.2, 1.15, 0x6b5648, { hojas: 3, poyo: 0xd7d5cc })],
      medidores: [[35.2, 1.4]], bajantes: [[32.25, .2, 6.8, 0xc7c5bd]],
    }, 'cajonBlancoCarS'),
    casa(30.35, 32.1, 3.1, 0xb9ab98, {
      retiro: .5, fondo: 4, sinPlaca: true, tejado: chapa(.4, .15, 0x8a7868), vanos: [puerta(31.3, .6, 1.8, 0x5f4030, { hojas: 1 })], desconchones: [[30.4, 32, .2, 2.8, 8, 0x9d8d78]],
    }),
    // Casa de adobe revocado, agrietada, con portón negro de tablas.
    casa(25.65, 30.35, 2.8, 0xa39e97, {
      fondo: 6, tejado: chapa(1.1, .35, 0x978779, { parches: [[.2, .45, .1, .7, 0xa9a099], [.62, .8, .3, .95, 0x7d5a48]] }),
      vanos: [['tablas', 27.9, 1.1, 1.85, 0x2c2a2a, .1, { hojas: 2 }]], grietas: [[26.4, 2.7, 26.9, .4], [29.3, 2.6, 28.9, .9], [29.9, 1.8, 29.5, .2]],
      desconchones: [[25.7, 30.3, .1, 2.6, 20, 0x8f8576], [28.6, 30.3, 1.2, 2.6, 9, 0x978469]], garabatos: [[25.9, 26.9, 1.3, tinta]],
    }, 'agrietadaCarS'),
    // Casa gris de revoque rugoso y puertas turquesa bajo un gran tejado.
    casa(16.5, 25.65, 3.0, 0xa8a49b, {
      nivelar: true, fondo: 8, tejado: chapa(1.5, .45, 0x7d5b4b, { fascia: [.24, 0xe2dac4], parches: [[.55, .75, .15, .8, 0x8d6c5a]] }), zoc: [.3, 0x8c877e],
      vanos: [puerta(18.45, 1.1, 2.55, 0x3f8f95, { mont: .4 }), puerta(21.5, 1.1, 2.55, 0x3f8f95, { mont: .4 })], placas: [[19.35, .55, .34, .24, 0x4f4a45]],
      cantos: [[20, .55, .4, .34]], textos: [['Edwin TE AMO', 23.5, 1.7, 1.9, .24, tinta, { d: .02, roll: .04 }]], garabatos: [[19.4, 20.8, 1.75, 0x5a6a8a], [22.4, 24.6, 1.2, tinta], [24.7, 25.5, 1.8, cola]],
      desconchones: [[16.6, 25.5, .3, 2.7, 30, 0x928d83], [16.6, 25.5, .3, 2.7, 20, 0xbab6ad]], medidores: [[17.1, 1.4]],
    }, 'poyosCarS'),
    // Casa ocre del 625: molduras crema y tejadillo azulado al costado.
    casa(10.2, 16.5, 3.3, 0xb98350, {
      fondo: 7, tejado: chapa(.9, .3, 0xb9b4a8, { fascia: [.16, 0xe6dcc2] }), bandas: [[3.0, .1, 0xe9dfc6, .16], [2.86, .06, 0xe9dfc6, .1]], pinta: [[12.7, 16.5, 0, .75, 0xc79a8c], [15.2, 16.5, .75, 2.72, 0xb58054]],
      vanos: [puerta(11.6, 1.25, 2.6, 0x7a2a2c, { hojas: 2, mont: .5, num: '625', marco: 0xe0c49a, ancho: .08 }), ['tablas', 13, .4, .35, 0x4a3a32, 1.75, { hojas: 1 }], ['rombos', 14.6, 1.05, 1.15, 0x6f4a38, 1.05, { reja: 0x4a3f3a, poyo: 0xe6dcc2 }], puerta(15.65, .7, 2.0, 0x5f4433, { hojas: 1 })],
      faldones: [[15.15, 16.5, 2.72, 2.84, 0x7f93a3, .4]], cantos: [[13.9, .6, .42, .36]], medidores: [[16.25, 1.5]],
      garabatos: [[12.3, 13.4, 1.35, tinta]], desconchones: [[10.4, 16.4, .7, 1.1, 14, 0xb27a45], [12.4, 15, 2.1, 2.8, 6, 0xdba566]],
    }, 'poyosCarS'),
    // Casona oliva de dos plantas: ménsulas, balcones de forja y sillares.
    casa(3.43, 10.2, 6.9, 0x87826c, {
      sinPlaca: true, tejado: { tipo: 'teja', sube: 1.1, vuelo: .5, color: 0x9b6a50 }, zoc: [.7, 0x9d968a, 'piedra'], remate: 'cornisa', remateColor: 0xb1a985, bandas: [[3.5, .22, 0xa8a07a, .12]],
      vanos: [puerta(5.2, 1.15, 2.7, 0x8f2f2a, { hojas: 2, mont: .45, marco: 0xcbc3a0, ancho: .14 }), ['balconera', 8.2, 1.15, 2.5, 0x8f2f2a, .35, { marco: 0xcbc3a0, ancho: .14 }], ...[5.2, 8.2].map((s) => puerta(s, 1.1, 2.1, 0x8f2f2a, { hojas: 2, mont: .35, marco: 0xcbc3a0, ancho: .14 }, 3.98))],
      balcones: [5.2, 8.2], medidores: [[6.4, 1.5]], bajantes: [[10.05, .2, 6.6, 0x6b6a5c]], desconchones: [[3.6, 10, .7, 3.2, 16, 0xa39c7a]],
    }, 'mensulasCarS'),
    // Costado rosa de la esquina de Soria.
    casa(0, 3.43, 8.874, 0xe4dedb, {
      sinPlaca: true, pinta: [[0, 3.43, .8, 2.3, 0xc3a09f], ...Array.from({ length: 12 }, (_, k) => [k * 3.43 / 12, (k + 1) * 3.43 / 12, 0, .8, k % 2 ? 0xf0ece2 : 0xb63a36])], pilastras: [[.15, .16, 0xf0ece2, .06], [3.28, .16, 0xf0ece2, .06]], bandas: [[2.3, .1, 0xf0ece2, .08], [8.62, .24, 0xf0ece2, .14]],
      vanos: [reja(2.2, .55, 1.7, .5, 0x4a3a34, { reja: 0x3a3230, hojas: 1 })], medidores: [[.6, 1.45]], placas: [[1, 2.7, .62, .42, 0xe9b93c, .05]], textos: [['BCP', 1, 2.76, .4, .15, 0x27407c, { d: .062 }]],
      trazos: [[[[.8, 2.58], [1.2, 2.58], [1.1, 2.63]], 0x27407c]],
    }),
  ], { aparcar: [9, 24, 57], postes: [30.4, 60.9], arboles: [] }))
