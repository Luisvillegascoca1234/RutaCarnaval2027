import { acera, cuadra, predio } from './predios'
import { norte as frente } from './mierPetot'

// Sucre entre Camacho y Presidente Montes, y Presidente Montes (acera oeste)
// entre Bolívar y Sucre. Predios y vanos medidos sobre alzados rectificados
// de las panorámicas de agosto de 2015, cotejados con el satélite.
// Cada lote lleva las abscisas reales de sus dos medianeras: desde Camacho o
// Washington hacia el este en la acera norte; desde Washington o Presidente
// Montes hacia el oeste en la sur; desde Sucre hacia Bolívar en Presidente
// Montes. Los vanos de casaSucM usan esas mismas abscisas.
const sucre = 'SUCRE', cam = 'CAMACHO', was = 'WASHINGTON', mon = 'PRESIDENTE MONTES', bol = 'BOLÍVAR', mur = 'MURGUÍA'
const comun = { muroHasta: 0, sinPlaca: true, sinBajante: true, fondo: 8 }
const lote = (o, fin, estilo, alto, color, extras) => predio(fin - o, estilo, alto, color, [], { ...comun, o, ...extras })
const casa = (o, fin, alto, color, extras) => lote(o, fin, 'casaSucM', alto, color, extras)
const propio = { customBlock: true, customRoof: true }
const teja = { customRoof: true, tejado: {} }, zinc = { roof: 'zinc' }, losa = { customRoof: true, losa: 0xaea79b }, faldon = { customRoof: true }

const blanco = 0xf1eee6, piedra = 0x8f877b, guindo = 0x4a2a26, nogal = 0x5c3424, reja = 0x3c332e
const blancas = { reja: 0xe9e6dc, barras: true }

const camachoNorte = [
  // Casa amarilla de la esquina de Camacho. En la realidad el portón guindo
  // está en la ochava; aquí queda al principio de la fachada.
  casa(0, 17.7, 4.2, 0xe0a44e, {
    ...zinc, zocalo: [.92, piedra, 'piedra', 0x5a2c28], cornisas: [[3.55, 4.15, .32, 0xeceadf]], canaleta: 0x55302a,
    bajantes: [[3.7, 0x55302a], [11.8, 0x55302a]], recerco: blanco, m: .22, marco: guindo,
    vanos: [
      ['p', .95, 2.2, .1, 2.25, { col: 0x6b2f2c, hojas: 2, dintel: true }],
      ...[[5.55, 6.3], [9.4, 10.4], [12.2, 13.1]].map(([a, b]) => ['v', a, b, .5, 2.2, { reja: guindo, dintel: true, tile: 'cristal' }]),
      ['p', 15.75, 16.55, .15, 2.05, { col: 0x3f3431, dintel: true }],
    ],
    garabatos: [[7.5, 1.6, 1.2, .36, 0x3b2b2c], [14.35, 1.6, .85, .36, 0x9b2f63]],
  }),
  lote(17.7, 31.4, 'maderaSucM', 10.6, 0xc9bfae, { retiro: 1.3, ...faldon }),
  lote(31.4, 45.5, 'obraVallaSucM', 11.1, 0xd2ba8c, propio),
  // Casa café grisácea de dos plantas y su cuerpo bajo con portón metálico.
  casa(45.5, 58.1, 7.27, 0x9d8d74, {
    ...losa, marco: 0x6d3a30, alfeizar: 0xd3c8b2, zocalo: [.35, 0x7d705d, 'cemento'],
    bandas: [[6.98, 7.27, .16, 0xb9aa8e], [7.27, 7.52, .2, 0xb9aa8e, 50.45, 53.3], [3.4, 3.52, .06, 0xa99279], [2.62, 2.8, .42, 0xa39479, 51.35, 52.95], [2.38, 2.44, .04, 0x7a6c58]],
    pilastras: [[50.45, 50.75, 0, 7, .07, 0x8a7b64], [53, 53.3, 0, 7, .07, 0x8a7b64], [47.2, 47.32, 3.5, 7, .04, 0x86785f]],
    panos: [[56.6, 58, 3.6, 4.6, 0x9d8e76], [45.6, 46.4, 6, 6.9, 0xa3947b]],
    vanos: [
      ['v', 46.65, 48.45, 1.4, 2.35, blancas], ['v', 54.4, 56.1, 1.65, 2.6, blancas],
      ['p', 51.8, 52.6, .1, 2.5, { col: 0x6a3a30, montante: .4 }],
      ['v', 46.65, 48.3, 4.45, 5.55, {}], ['v', 51.3, 52.6, 4.4, 5.8, {}], ['v', 54.4, 56, 4.65, 5.75, {}],
    ],
    mastil: [50.95, 3.7],
    garabatos: [[55.3, 1.2, 1.6, .2, 0x9a5a72], [53.75, 1.85, .6, .16, 0x3f7f80], [53.8, 1.55, .8, .18, 0x3b6f7a], [57.2, 1.6, 1.2, .5, 0x5f8f86], [47.4, 1.05, .5, .26, 0x3a3b45]],
  }),
  casa(58.1, 64.9, 4.75, 0x9a896f, {
    ...losa, marco: 0x4b2f28, bandas: [[4.52, 4.75, .15, 0xcdbfa2], [3.82, 3.98, .07, 0xc4b597], [3.4, 3.46, .04, 0x776852]],
    pilastras: [[61.55, 61.95, 0, 4.5, .06, 0x897861], [64.6, 64.9, 0, 4.5, .06, 0x897861]],
    vanos: [['v', 58.3, 60, 1.75, 2.7, blancas], ['p', 62, 64.55, .06, 3.05, { col: 0x7d4a40, tile: 'metal', hojas: 2 }]],
    pintadas: [['LUIGI', 63.25, 1.65, 1.4, .34, 0xd9cfc6, .12]], garabatos: [[59, 1.35, 1.1, .3, 0x3f3a38], [60.6, 1.55, .85, .55, 0x3f3a38]],
  }),
  // Edificio azul de dos pisos volados, terraza con calamina naranja y reja
  // blanca delante del bajo de azulejo.
  casa(64.9, 75, 10, 0x4d6a69, {
    ...losa, fondo: 9.5, terraza: { y: 11, alto: 1.4, d0: .75, d1: -4.6 }, marco: 0xe9e7e0, alfeizar: 0xe9e7e0,
    cuerpos: [[null, null, 2.8, 10, .6]],
    panos: [[null, null, 0, 2.8, 0x4d557c, 'azulejos'], [69.25, 70.5, 2.9, 3.85, 0x455384, 'azulejos'], [69.25, 70.5, 5.55, 6.55, 0x455384, 'azulejos'], [69.25, 70.5, 8.2, 8.95, 0x3d6a82]],
    bandas: [[9.78, 10.2, .14, 0xcfcdc4], [2.7, 2.8, .64, 0xb9bcc0]],
    pilastras: [65.45, 69.12, 70.55, 74.7].map(a => [a - .09, a + .09, 2.8, 9.8, .1, 0xe9e7e0]),
    vanos: [
      ...[[4.2, 5.55], [7.1, 8.45]].flatMap(([y0, y1]) => [['v', 65.75, 68.4, y0, y1, { hojas: 5 }], ['v', 71.65, 74.45, y0, y1, { hojas: 5 }], ['v', 69.3, 70.4, y0 - .25, y1 - .1, { hojas: 2 }]]),
      ['p', 65.9, 66.8, .1, 2.3, { col: 0x5f3428 }], ['t', 71.3, 72.95, .1, 2.35, { tile: 'abarrotes' }],
      ['p', 67.75, 69.35, .5, 2.4, { col: 0xd3d3ce, tile: 'cortinaMetal', hojas: 1 }],
    ],
    verjas: [[65, 69.4, .15, 2.05, 0xeeede8, .52], [73, 74.95, .15, 2.05, 0xeeede8, .52]], matas: [[66.75, 1], [71.9, .8]],
    carteles: [[70.72, 71.2, 1, 1.85, 0xeeeeea, [['FOTO', .5, .72, .8, .22, 0xe0792c], ['COPIA', .5, .38, .84, .22, 0xe0792c]], .05], [71.75, 72.5, 1.4, 1.85, 0x9fb23c, [], .1], [71.78, 72.47, 1.45, 1.74, 0xf3f1ec, [['LÁMINAS', .5, .5, .9, .62, 0xc22f3a]], .12]],
  }),
  // Casa amarilla con tienda: refrescos, golosinas y puerta granate.
  casa(75, 82.45, 7.3, 0xdcab63, {
    ...faldon, faldon: { d0: 1.05, d1: -8, y: 7.22, alto: .75, c: 0x8b4b3b, a1: 7.6 }, marco: 0x5b322b, zocalo: [.9, piedra, 'piedra'],
    cuerpos: [[null, null, 3.4, 7.2, .5]], bandas: [[3.28, 3.42, .52, 0x9b7c4f]],
    vanos: [
      ...[[75.25, 76.5], [77.1, 79.4], [80.8, 81.9]].map(([a, b]) => ['v', a, b, 4.8, 6.2, { rec: blanco, m: .11, tile: 'cortina' }]),
      ['t', 75.5, 77, .15, 2.5, { tile: 'gastronomia' }], ['v', 77.75, 79.7, 1.15, 2.45, { reja: 0x51312a, tile: 'abarrotes' }],
      ['p', 80.75, 81.8, .1, 2.35, { col: 0x5f2430 }],
    ],
    panos: [[81.17, 81.37, 1.78, 1.98, 0x2f8a55]],
    carteles: [[77.12, 77.42, .95, 2.65, 0x2f8d72, [...'LIBRERÍA'].map((l, i) => [l, .3, .93 - i * .118, .5, .085, 0xf3efe6]).concat([...'FOTOCOPIAS'].map((l, i) => [l, .78, .9 - i * .085, .3, .05, 0x9fd3a4])), .1],
      [76.35, 76.85, 2.1, 2.5, 0x23407f, [['tigo', .5, .5, .8, .5, 0xffffff]], .2], [80.1, 80.5, 1.7, 2.2, 0xe9e7de, [], .03], [75.65, 76.6, .2, .95, 0xdb8a35, [['PIL', .5, .5, .5, .45, 0x24408a]], .5], [75.65, 76.6, .95, 1.1, 0xe4e6e4, [], .5], [76.98, 77.26, 2.72, 3.02, 0xb9b23c, [['PIL', .5, .5, .8, .5, 0x24408a]], .05]],
    garabatos: [[80.15, 1.5, .75, .24, 0x6a4a38], [80.35, 1.1, .6, .2, 0x3a3436]],
  }),
  lote(82.45, 86.64, 'esquinaVerdeSucM', 9.05, 0x4f8a78, propio),
]

// Colegio William Booth, retirado 1,9 m, y las cuatro casas hasta Camacho.
const booth = { retiro: 1.9, customRoof: true }
const camachoSur = [
  lote(0, 4.33, 'esquinaBoothSucM', 12.9, 0x92808c, { ...booth, ...propio }),
  lote(4.33, 13.27, 'boothSucM', 12.6, 0x92808c, booth),
  lote(13.27, 27.72, 'boothSucM', 12.6, 0x92808c, booth),
  lote(27.72, 44.2, 'boothSucM', 12.6, 0x92808c, booth),
  lote(44.2, 52.6, 'boothSucM', 12.6, 0x92808c, booth),
  lote(52.6, 60.4, 'boothSucM', 9.8, 0x92808c, { ...booth, pisos: 3 }),
  // Casa n.º 979, con friso de madera y el mural azul de Tigo en el costado
  // que asoma junto al colegio.
  casa(60.4, 67.7, 4.7, 0xdad6cc, {
    ...teja, zocalo: [.8, 0x6d4752, 'cemento', 0x5c3b46], bandas: [[4.2, 4.66, .3, 0x8a5230], [4.12, 4.2, .36, 0x6b3c26]],
    marco: 0x8a4c38, canaleta: 0x7a5a48,
    vanos: [['p', 61.2, 62.35, .15, 2.6, { col: 0x6b2c2d, hojas: 2 }], ['v', 63.8, 66.2, 1.3, 2.6, { ...blancas, alf: 0x8d6a60 }]],
    carteles: [[61.6, 61.95, 2.68, 2.86, 0x2b3c55, [['979', .5, .5, .8, .7, 0xffffff]], .04]],
    garabatos: [[66.95, 1.5, 1.1, .55, 0x2f2f33]],
    medianeras: [['izq', -1.9, 0, .6, 4, 0x21458f, null, [['tigo', .5, 2.4, 1.4, .6, 0xffffff]]]],
  }),
  casa(67.7, 75.4, 4.5, 0xdddad1, {
    ...teja, zocalo: [.45, 0x8d827c, 'cemento'], cornisas: [[3.85, 4.42, .32, 0xe6e1d5]], marco: 0x5f3a33, canaleta: 0x8f8a80, bajantes: [[67.95, 0xb9b3a8, 2.6, 4.2]],
    vanos: [['p', 69.35, 70.2, .15, 2.5, { col: 0x4b2a2a }], ['v', 71.65, 73.45, 1.35, 2.45, { reja: 0x5a3a34, alf: 0xe6e1d5, rec: 0xe6e1d5, m: .12 }], ['p', 74.3, 75.05, .15, 2.5, { col: 0x5a2c30 }]],
    garabatos: [[68.35, 1.55, 1, .4, 0x3a3f55], [72.4, .95, 1.5, .2, 0xb5707c]],
  }),
  lote(75.4, 82.6, 'galeriaAltaSucM', 10.1, 0xe0ddd5, {
    ...faldon, fondo: 7.4, zocalo: [.4, 0x9b958b, 'piedra'], marco: 0x6b4a34, cuerpos: [[78.1, 81.95, 3.6, 7.2, .7, 0xb5a78f]],
    bandas: [[7.62, 7.86, .16, 0x86715f], [3.5, 3.66, .76, 0xa07563, 78, 82.05], [7.1, 7.24, .78, 0xa79a84, 78, 82.05], [5.9, 6.05, .05, 0xd9d5cb, 82, 82.6]],
    bajantes: [[81.35, 0x9a948a, .1, 3.5]],
    vanos: [
      ['p', 75.9, 77.2, .15, 2.85, { col: 0x5e352f, hojas: 2, montante: .5, vidrio: 'verde' }],
      ['v', 78.6, 80.45, 1.65, 2.85, { reja: 0x51453c, alf: 0xcfc9bd }],
      ['v', 76.35, 77.2, 4.65, 6.15, { rec: 0xc9b896, m: .07, marco: 0x8b6238 }],
      ['v', 79.15, 81.2, 5.1, 6.9, { marco: 0xa06f3c, alf: 0xb08a55, hojas: 3 }],
    ],
    pintadas: [['RUDY', 79.3, .98, 1.4, .42, 0x23242a], ['+ KEVIN', 78.05, 1.8, .85, .17, 0x33353c, 1.1]], garabatos: [[80.7, 1.25, .8, .16, 0x4b8fae], [80.7, .95, 1.1, .16, 0x4b8fae]],
  }),
  // Esquina blanca de Camacho, de dos plantas.
  casa(82.6, 86.52, 7.5, 0xe2dfd7, {
    plainRoof: true, zocalo: [.95, piedra, 'piedra'], marco: 0x6b4a34, bandas: [[7.2, 7.5, .22, 0xdedacf], [3.5, 3.62, .05, 0xd8d3c7]],
    vanos: [['v', 83.7, 85, 1.35, 2.8, { reja: 0x4c423a }], ['v', 83.5, 85.2, 4.5, 6.1, { marco: 0x8b6238 }]],
  }),
]

const ocre = 0xc6a96c, ladrilloClaro = 0xc28457, moldura = 0xddd1b6
const vanoBlanco = { marco: 0xeeebe2, tile: 'cortina', hojas: 2, alf: 0xd9d1bf }
const washingtonNorte = [
  // Casa ocre de la esquina de Washington, en tres cuerpos de una planta.
  casa(0, 7.25, 5.1, ocre, {
    ...teja, zocalo: [.95, 0x938d80, 'piedra'], cornisas: [[4.25, 5.05, .45, moldura]], canaleta: 0xa9a59b, bajantes: [[7.1, 0xb5b2aa]],
    recerco: ladrilloClaro, m: .28,
    vanos: [['v', 3.95, 5, .15, 2.4, { ...vanoBlanco, puertaventana: true }]],
    carteles: [[2.5, 3.15, 2.62, 2.86, 0xe0a92b, [], .05], [2.95, 3.2, 2.62, 2.86, 0x24386e, [['BCP', .5, .5, .8, .5, 0xffffff]], .06]],
    pintadas: [['EL', 2.75, 2.1, .3, .2, 0x4a463f], ['FABO', 2.85, 1.8, .6, .2, 0x4a463f]], garabatos: [[6.1, 1.7, 1.7, .28, 0x45413a], [6.15, 1.3, 1.1, .22, 0x45413a]],
  }),
  casa(7.25, 22.3, 4.9, ocre, {
    ...teja, zocalo: [.85, 0x938d80, 'piedra'], cornisas: [[4.05, 4.85, .42, moldura]], canaleta: 0xa9a59b, recerco: ladrilloClaro, m: .3,
    bajantes: [[21.95, 0x6b5a48]],
    vanos: [
      ...[[8.7, 9.7], [12.4, 13.4]].map(([a, b]) => ['v', a, b, .25, 2.55, { ...vanoBlanco, puertaventana: true, balaustre: 0xf0eee8 }]),
      ['p', 14.35, 15.3, .12, 2.5, { col: 0xe9e5da, montante: .35, hojas: 1 }],
      ['v', 17.9, 19.05, 1.2, 2.3, { ...vanoBlanco, reja: 0xeceae3 }], ['p', 20.85, 21.65, .12, 2.35, { col: 0x6d3029 }],
    ],
    garabatos: [[16.55, 1.75, 1.3, .45, 0x4a463f], [7.75, 1.7, .7, .3, 0x5a5146], [11.2, 1.7, 1, .2, 0x7a705c]],
  }),
  casa(22.3, 27.9, 4.95, ocre, {
    ...teja, zocalo: [.85, 0x938d80, 'piedra'], cornisas: [[4.1, 4.9, .42, moldura]], canaleta: 0xa9a59b, recerco: ladrilloClaro, m: .24, bajantes: [[27.2, 0xb5b2aa]],
    vanos: [['v', 24.35, 25.55, 1.15, 2.3, { marco: 0x5d2c26, reja: 0x5d2c26 }]],
    garabatos: [[23, 1.55, .9, .5, 0x4a463f], [26.55, 1.75, .5, .28, 0x3f7f6a], [26.6, 1.4, 1.2, .26, 0x3f78a8]],
  }),
  // Casa naranja con balcón corrido.
  casa(27.9, 36.3, 7.55, 0xbd5c33, {
    ...losa, marco: 0xeeebe2, bandas: [[7.28, 7.58, .32, 0x8d877d], [6.5, 6.58, .05, 0x3b2f2a], [0, .4, .03, 0x8a8478]],
    panos: [[null, null, 6.58, 7.28, 0xece8de], ...[[28.7, 30.1], [31.6, 33.1], [33.9, 35.7]].map(([a, b]) => [a, b, 2.5, 3.05, 0xefece4])],
    balcones: [[28.05, 36.2, 4.1, .85, 0xb0a99c, 0xf1efe9, .92]], bajantes: [[36.05, 0x9c6a55], [28.05, 0x9c4a2c, .1, 3.7]],
    vanos: [
      ['v', 28.35, 30, 4.55, 6.05, { rec: 0xefece4, m: .13, hojas: 4 }], ['p', 30.5, 31.15, 4.15, 6, { col: 0xe9e5da, rec: 0xefece4, m: .1 }],
      ['v', 33.35, 35.1, 4.5, 6.15, { rec: 0xefece4, m: .16, hojas: 4 }],
      ['p', 29, 29.75, .12, 2.45, { col: 0xe4e2da }], ['v', 31.85, 32.8, .7, 2.45, { reja: 0xf0eee8, tile: 'cortina' }], ['p', 34.3, 35.25, .12, 2.45, { col: 0xe4e2da, hojas: 2 }],
    ],
    medianeras: [['izq', -8, 0, 5.2, 7.5, 0xa86a4e, 'ladrillo'], ['der', -8, 0, 6.2, 7.5, 0xa86a4e, 'ladrillo']],
  }),
  // Par de casas beige con la planta alta volada.
  casa(36.3, 43.9, 5.85, 0xb3a689, {
    ...faldon, faldon: { d0: .95, d1: -8, y: 5.78, alto: .8, c: 0x5c3a31 }, marco: 0x4d352c, cuerpos: [[null, null, 2.6, 5.75, .5, 0xb0a387]],
    zocalo: [.9, 0xdedcd4, 'azulejos'], bajantes: [[36.45, 0x4d352c]], pilastras: [[41.35, 41.6, 2.6, 5.7, .1, 0xa89a7f]],
    vanos: [
      ['v', 37.25, 40.95, 3.9, 5.05, { hojas: 6, tile: 'cortina' }], ['v', 41.95, 43.7, 3.95, 5.05, { hojas: 3, tile: 'cortina' }],
      ['p', 37.1, 38, .1, 2.15, { col: 0x43281f }], ['v', 38.85, 40.6, 1.15, 2.2, { reja: 0x43281f, tile: 'cristal' }], ['p', 42.05, 43.6, .1, 2.2, { col: 0x5b3227, hojas: 2 }],
    ],
    garabatos: [[38.45, 1.55, .5, .35, 0x4a463f]],
  }),
  casa(43.9, 50.2, 5.85, 0xb7ab8e, {
    ...faldon, faldon: { d0: .95, d1: -8, y: 5.78, alto: .8, c: 0x5c3a31 }, marco: 0x4d352c, cuerpos: [[null, null, 2.6, 5.75, .5, 0xb3a78a]],
    zocalo: [1.15, 0xe2e1db, 'azulejos'], bajantes: [[44.05, 0x4d352c], [50, 0x4d352c]],
    vanos: [['v', 45.15, 48.9, 4.05, 5.25, { hojas: 6, tile: 'cortina' }], ['v', 44.7, 46.5, 1.25, 2.35, { reja: 0x43281f, tile: 'cristal' }], ['v', 47.15, 49, 1.25, 2.35, { reja: 0x43281f, tile: 'cristal' }]],
  }),
  // Casa rosada de puertas altas.
  casa(50.2, 58, 5.15, 0xb4766c, {
    ...zinc, zocalo: [.75, 0x5c2933, 'cemento', 0x4d222b], bandas: [[4.72, 5.12, .34, 0x632f28], [4.4, 4.72, .18, 0x6f3830], [4.28, 4.34, .06, 0x5b2a25]], bajantes: [[50.42, 0x5b2a25]],
    marco: 0x46251f, recerco: 0xd9c6bb, m: .08,
    vanos: [
      ['v', 51.75, 52.3, .85, 3.3, { balaustre: 0xe9e4da, tile: 'cristal' }], ['p', 52.6, 53.55, .12, 3.45, { col: 0x402420, montante: .8 }],
      ['v', 54.15, 54.85, .85, 3.45, { balaustre: 0xe9e4da, tile: 'cristal' }], ['p', 56.2, 57.35, .12, 3.5, { col: 0x402420, montante: .8, hojas: 2 }],
    ],
    carteles: [[53.65, 54.08, 2.5, 2.88, 0xe6e8ee, [['pil', .5, .5, .7, .55, 0x5f8fae]], .06]],
    garabatos: [[55.4, 1.55, .6, .28, 0x7d5550], [55.45, 1.2, 1, .28, 0x7d5550]],
  }),
  // Casa vino de dos plantas entre pilastras blancas.
  casa(58, 67.8, 8.2, 0x84404a, {
    ...losa, zocalo: [.45, 0x99928a, 'piedra'], panos: [[null, null, 3.45, 4.35, 0xcdb8bb]],
    bandas: [[3.36, 3.46, .08, 0xe3dcd1], [4.32, 4.44, .1, 0xe3dcd1], [7.85, 8.25, .22, 0xe0d9ce]],
    pilastras: [[58, 58.5, 0, 8.2, .13, 0xe0dad1], [67.25, 67.8, 0, 8.2, .13, 0xe0dad1]], bajantes: [[58.62, 0xe0dad1, .1, 7.2]],
    marco: 0xeeebe2, recerco: 0xe6e0d6, m: .1,
    vanos: [
      ...[[59.95, 61.05], [62.45, 64], [65.5, 66.7]].map(([a, b]) => ['v', a, b, 5.15, 6.55, { tile: 'cortina', m: .16 }]),
      ['p', 60.15, 61.1, .12, 2.45, { col: 0xe4e0d6, montante: .45, hojas: 2 }], ['v', 62.65, 63.95, .95, 2.35, { reja: 0xeceae3, tile: 'cortina' }],
      ['p', 65.5, 66.8, .12, 2.6, { col: 0xe4e0d6, montante: .5, hojas: 2 }], ['v', 64.05, 65, .2, .95, { rec: null, reja: 0xcfc9bd, tile: 'malla' }],
    ],
    carteles: [[61.75, 62.1, 1.05, 1.5, 0xd98a55, [], .03]],
    garabatos: [[67.5, 1.5, .35, .8, 0x2b2b30], [59.35, 1.75, .8, .4, 0xb08a8c]],
    medianeras: [['izq', -8, 0, 5.2, 8.2, 0xbab2a6, 'estuco'], ['der', -8, 0, 0, 8.2, 0x7a3a42, 'estuco']],
  }),
  // Portón metálico del solar junto a la torre.
  casa(67.8, 71.2, 2.95, 0x8d8579, {
    ...propio, muro: .01, vanos: [['p', 67.95, 71.1, .05, 2.8, { col: 0x5b413a, tile: 'metal', hojas: 3 }]], bandas: [[2.8, 2.95, .1, 0x4b3630]],
    carteles: [[68.2, 68.55, 1.85, 2.3, 0xeeece6, [['E', .5, .55, .7, .5, 0xc0302c]], .06], [70.1, 70.45, 1.85, 2.3, 0xeeece6, [['E', .5, .55, .7, .5, 0xc0302c]], .06]],
  }),
  lote(71.2, 84.53, 'torreSucreSucM', 25, 0xd9cfbe, propio),
]

const adobeCrema = 0xc8b48a
const washingtonSur = [
  lote(-.5, 7.6, 'vivaSucM', 8.3, 0xd8b277, { ...faldon, fondo: 7.5 }),
  // Casa crema larga: tienda, cortina metálica, cartel celeste y portada.
  casa(7.6, 18.5, 5.3, adobeCrema, {
    ...zinc, zocalo: [.75, 0xb5afa5, 'piedra'], cornisas: [[4.5, 5.25, .45, 0xb9a985]],
    vanos: [['t', 8.95, 11, .1, 2.6, { tile: 'oficina' }], ['p', 15.05, 16.15, .12, 3, { col: 0xa79f92, tile: 'cortinaMetal', hojas: 1, rec: 0xefe9da, m: .28 }]],
    carteles: [[8.85, 11.25, 2.62, 3.85, 0x233440, [['LINO', .36, .76, .56, .3, 0xf3f1ea], ['INTERNACIONAL', .5, .5, .6, .11, 0xe3e1da]], .32],
      [16.55, 17.5, 2.1, 3.75, 0x6fa7bd, [['Pro-C-Pro', .56, .92, .8, .1, 0xb52f35], ['LOTES Y VEHÍCULOS', .5, .825, .92, .05, 0x22435f], ['A CRÉDITO', .5, .765, .5, .045, 0x22435f], ['CRÉDITOS INMEDIATOS', .5, .4, .88, .045, 0x22435f], ['PASE CONSULTE', .5, .27, .85, .06, 0xb52f35], ['SIN COMPROMISO', .5, .2, .85, .055, 0xb52f35], ['OFICINA N.º 4', .5, .09, .8, .065, 0x1f2f3f]], .05]],
    panos: [[11.5, 14, 1.86, 2.12, 0x8d5a4e], [13.65, 14.15, 1.1, 1.4, 0x9a5c50]],
    garabatos: [[12.6, 1.45, 2.5, .3, 0x2b2a2c], [12.2, 1.95, 1.4, .22, 0x3a2a2c], [8.3, 1.9, .8, .3, 0x3a3430], [8.3, 1.55, .8, .26, 0x3a3430], [17.5, 1.75, 1.7, .2, 0x3a3430], [17.45, 1.35, 1.9, .26, 0x3a3430]],
  }),
  casa(18.5, 27.6, 5.2, 0xcdbd95, {
    ...teja, zocalo: [.7, 0xb5afa5, 'piedra'], cornisas: [[4.45, 5.15, .42, 0xc3b492]], marco: 0x5a4438,
    arcos: [[19.45, 21, 2.6, { col: 0xcfc6b2, rec: 0xdfd8c8, m: .28 }]],
    vanos: [['v', 24.55, 25.7, .8, 2.75, { rec: 0xf0ece0, m: .32, pie: .3, reja: 0x57504a, balaustre: 0xf0eee8, tile: 'cristal' }]],
    garabatos: [[21.7, 1.45, .6, .5, 0x3f3b36], [23, 1.4, .9, .4, 0x3f3b36]], pintadas: [['TE AMO', 26.9, 1.6, .7, .17, 0xb98a9c]],
  }),
  lote(27.6, 40.7, 'migracionSucM', 6.6, 0xb79a8c, { customRoof: true }),
  lote(40.7, 49.6, 'jardinSucM', 4, 0xc98a8e, propio),
  lote(49.6, 56.9, 'jeansSucM', 11.8, 0xdeb98f, { customRoof: true, fondo: 13, medianeras: [['izq', -13, 0, 0, 11.8, 0xbf8f66, 'estuco'], ['der', -13, 0, 6.8, 11.8, 0xa9684c, 'ladrillo']] }),
  // Casa blanca de listones de ladrillo, laja y portones de madera, n.º 867.
  casa(56.9, 70.3, 6.9, 0xe4e1da, {
    ...zinc, zocalo: [.6, 0x8f7d60, 'piedra'], panos: [[null, null, 2.55, 3, 0x8f7d60, 'piedra'], [56.9, 57.4, .6, 2.55, 0x8f7d60, 'piedra']],
    bandas: [[6.5, 6.85, .5, 0xe4e1da]], cornisas: [[5.95, 6.5, .45, 0xeceae4]], marco: 0x8a5c38, bajantes: [[70.1, 0xe4e1da]],
    pilastras: [58.98, 61.3, 62.05, 64.42, 65.98, 68.68].map(a => [a - .12, a + .12, 3, 5.75, .09, 0x7d5241, 'ladrillo']),
    vanos: [
      ...[[59.25, 61.1], [62.3, 64.2], [66.25, 68.45]].map(([a, b]) => ['v', a, b, 4.05, 5.45, { hojas: 4, tile: 'cortina' }]),
      ['v', 59.1, 61, 1.35, 2.5, { reja: 0x9b3f38, rec: null }],
      ...[[61.75, 64.9, 2], [66, 68.45, 2], [68.95, 69.95, 1]].map(([a, b, hojas]) => ['p', a, b, .08, 2.5, { col: 0xb98a56, hojas }]),
    ],
    carteles: [[69.2, 69.5, 2.62, 2.8, 0x2b3c55, [['867', .5, .5, .8, .7, 0xffffff]], .04]],
    garabatos: [[65.45, 1.25, .7, .2, 0x4f78a0]],
  }),
  lote(70.3, 78.4, 'ladrilloRejaSucM', 10.9, 0xc59a8d, propio),
  lote(78.4, 84.76, 'esquinaLilaSucM', 4.8, 0xc3b8c4, propio),
]

const montesOeste = [
  lote(0, 24.65, 'torreMontesSucM', 25, 0xd9cfbe, propio),
  lote(24.65, 44.7, 'adolfoMierSucM', 8, 0xcf6a45, { customRoof: true, fondo: 9 }),
  lote(44.7, 54.8, 'casonaArcoSucM', 4.05, 0xcfc5b1, teja),
  lote(54.8, 70.5, 'anexoBcpSucM', 14.2, 0xf1efe9, propio),
]

export const sucreMontes = [
  ...cuadra(sucre, cam, was,
    acera(-1193.61, 1292.7, camachoNorte, { aparcar: [9.5, 16.5, 34, 41, 60.5, 67.5], postes: [16, 51.2, 84] }),
    acera(-1280.37, 1279.01, camachoSur.toReversed(), { colegio: true, aparcar: [12, 19, 26, 50, 57, 72], postes: [3.4, 43.2, 70] })),
  ...cuadra(sucre, was, mon,
    acera(-1102.64, 1320.56, washingtonNorte, { aparcar: [20, 27, 40, 47, 63], postes: [17.5, 41.6, 78] }),
    acera(-1186.98, 1305.72, washingtonSur.toReversed(), { aparcar: [10, 17, 36, 50, 57, 70], postes: [2.2, 41.5, 82.5] })),
  ...cuadra(mon, bol, sucre,
    // Se conserva el Banco de Crédito, primer lote de la acera, dibujado
    // desde Bolívar.
    acera(-1074.67, 1243.2, montesOeste.toReversed(), { retorno: 'inicio', conservar: 1, colegio: true, postes: [15.8, 43.4, 74.4] })),
  // Arranque de Washington al sur de Sucre: el costado del William Booth y la
  // casa lila de enfrente cierran las dos esquinas; el resto se conserva.
  ...cuadra(was, sucre, mur,
    acera(-1197.16, 1302.71, [
      predio(4.5, 'atrioBoothSucM', 12.6, 0x8d4c5c, [], { ...comun, ...propio }),
      predio(29.5, 'costadoBoothSucM', 12.6, 0x8d4c5c, [], { ...comun, customRoof: true }),
      predio(29.5, 'costadoBoothSucM', 12.6, 0x8d4c5c, [], { ...comun, customRoof: true }),
      predio(21.71, 'retamasWas', 5.4, 0xd9bd78, [], { ...comun, ...propio, customRoof: true, nivelar: true }),
    ], {}),
    acera(-1216.03, 1386.04, [
      predio(5.6, 'costadoLilaSucM', 4.8, 0xe3dfdd, [], { ...comun, ...propio }),
      predio(6.6, 'adobe', 4.3, 0xe9e5dd, []),
      frente(0, 20, 7, 0xd8c8a8, {
        remate: 'pretil', remateColor: 0xc4b28f, zoc: [.7, 0x8f8778, 'mamposteria'], bandas: [[3.3, .16, 0xc4b28f, .12]],
        vanos: [...[2.6, 7.4, 12.4, 17.4].map((x) => ['ventana', x, 1.5, 1.5, 0x5a3a30, 4.2, { tile: 'cortina' }]), ['reja', 2.6, 1.5, 1.4, 0x5a3a30, 1.2, {}], ['puerta', 7.4, 1.1, 2.4, 0x4b2620, .1, {}], ['porton', 12.4, 2.7, 2.5, 0x5b3b2e, .1, {}], ['reja', 17.4, 1.5, 1.4, 0x5a3a30, 1.2, {}]],
      }),
      // Muro celeste de rejas amarillas y la esquina crema de Murguía.
      frente(0, 43, 4.9, 0x5f9fc0, {
        remate: 'cornisa', remateColor: 0xd9dcd6, zoc: [.8, 0x3f7196], bandas: [[4.1, .12, 0xd9e3e6, .1]], pilastras: [.2, 7.3, 14.4, 21.5, 28.6, 35.7, 42.8].map((x) => [x, .34, 0x4f8fb3, .1]),
        vanos: [3.8, 10.9, 18, 25.1, 39.2].flatMap((x) => [['reja', x, 3.6, 1.5, 0xd9cf6a, 1.6, { hojas: 5, reja: 0xe3d96a }]]).concat([['porton', 32.2, 3, 2.8, 0x2f5a7a, .1, {}]]),
      }),
      frente(0, 10.21, 5.5, 0xe9ddc0, {
        remate: 'cornisa', remateColor: 0xd6c8a6, zoc: [.7, 0xb9ab8c], pilastras: [[1, .4, 0xf6f3ea, .14], [2, .4, 0xf6f3ea, .14], [3, .4, 0xf6f3ea, .14]], garabatos: [[1, 2.6, .9, 0x3a3b3e]],
        vanos: [['reja', 2, 1.6, 1.4, 0x7a4a34, 1.3, { hojas: 3 }], ['reja', 7.4, 2.4, 1.3, 0x8a7a4a, 1.3, { hojas: 4 }]],
      }),
    ], {})),
]
