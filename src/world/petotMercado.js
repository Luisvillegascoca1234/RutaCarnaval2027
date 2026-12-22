import { acera, cuadra, predio } from './predios'
import { cinta } from './piezasCochabambaMercado'

// Mercado de arriba: Petot de Caro a Junín, el paso de las calles de feria
// hacia el Socavón. Cada predio se midió sobre las panorámicas rectificadas
// de agosto de 2015. Las esquinas que tienen cara en Junín, Ayacucho,
// Cochabamba o Caro siguen las cotas y los colores de esa otra cara
// (caroCochabambaOeste.js, ayacuchoJuninOeste.js y linaresMercado.js). Ver
// fuentes-centro.md.
const petot = 'PETOT', caro = 'CARO', cocha = 'COCHABAMBA', ayacucho = 'AYACUCHO', junin = 'JUNÍN'

// Fachada singular: su frente s0–s1 en metros reales sobre la acera.
const propia = (s0, s1, estilo, alto, color, extras = {}) => predio(s1 - s0, estilo, alto, color, [], { roof: 'flat', plainRoof: true, nivelar: true, sinBajante: true, sinPlaca: true, ...extras })
// Volumen completo dibujado por el estilo, y cubierta propia sobre el normal.
const libre = { customBlock: true, customRoof: true, muroHasta: 0 }, techada = { customRoof: true }
// En las esquinas la medianera de la otra calle roza la línea de fachada, y
// la cota (nivelar) es la del vértice para que cornisas y aleros sigan.
const vertice = (x, z) => ({ retiro: -.14, nivelar: [x, z] })
const visto = { ladrilloVisto: true }
// Las aceras oeste se midieron de sur a norte.
const del = (...predios) => predios.reverse()
const mo = cinta(1)

const blanco = 0xf1f0ea, rojoJunin = 0xa8352e

export const petotMercado = [
  // Petot (Caro → Cochabamba).
  ...cuadra(petot, caro, cocha,
    // Acera este: s=0 en Caro.
    acera(-1214.55, 769.53, [
      propia(1.9, 8.1, 'vivaPetM', 6.9, 0xeceef0, { ...vertice(-1186.84, 681.29), sinPlaca: false, alturaPlaca: 2.6 }),
      propia(8.1, 16.1, 'ladrilloAletasPetM', 10, 0xb0a393, visto),
      propia(16.1, 26.8, 'miradoresRojosPetM', 12.8, 0xece8de, libre),
      mo(26.8, 34.4, 5.35, 0xe4e4df, {
        remate: 'pretil', remateColor: 0xa9836c, bandas: [[2.92, .08, 0xd2d2cb, .05]], zoc: [.55, 0x5f8f87], pinta: [[26.8, 34.4, .55, 2.88, 0xcfcfc9, 'piedra', .5, .5]],
        v: [['ventana', 26.95, 28.35, 1.15, 2.65, 0x4f8a80, { hojas: 3, marco: 0x5f9a90, ancho: .1, poyo: 0x6fa89e }], ['ventana', 29.7, 32.2, 1.15, 2.65, 0x4f8a80, { hojas: 4, marco: 0x5f9a90, ancho: .1, poyo: 0x6fa89e }], ['porton', 33.15, 34, .12, 2.6, 0xa8662f, { hojas: 1, cuart: 4, mont: .35, marco: 0x4f8a80, ancho: .1, num: '1186' }]],
        medidores: [[34.2, 1.6], [32.7, .75, .36, .5, 0xb9b9b2]], garabatos: [[27.3, 28.5, 3.7, 0xd4d5d2]], bajantes: [[34.3, .1, 5.1, 0xc9c9c4]],
      }),
      propia(34.4, 44, 'cartelasAzulesPetM', 6.45, 0xd9dde2),
      propia(44, 52.7, 'beigeVerjaPetM', 12.4, 0xd3c3b4, libre),
      mo(52.7, 60.8, 4.15, 0xd9c0ae, {
        bandas: [[4.1, .14, 0x9fb6bd, .42], [3.86, .1, 0xc9cfca, .22], [3.62, .16, 0xb98a70, .1], [3.42, .1, 0xc9cfca, .16]], zoc: [.95, 0x8f6a80, 'baldosa'],
        v: [['reja', 53.4, 54.15, .95, 2.05, 0x7a2f38, { reja: 0x7a2f38, tile: 'cristal' }], ['tablas', 54.9, 55.95, .15, 2.15, 0x7a2f38, { hojas: 2 }], ['porton', 56.8, 57.65, .15, 2.15, 0x7a2f38, { hojas: 1, cuart: 5 }], ['reja', 59.4, 60.15, .35, 2.05, 0x7a2f38, { reja: 0x5a2a30 }]],
        medidores: [[58.25, 1.65], [58.6, .55, .36, .5, 0xa9a69c], [52.85, 2.15, .3, .36]], bajantes: [[52.8, .1, 4, 0x9fb0b8]], roturas: [[55, 60.6, 1.2, 3.2, 10, 0xc9ab98]],
      }),
      mo(60.8, 73, 5.65, 0xb98a8d, {
        tejado: { tipo: 'onda', sube: 1, vuelo: .5, color: 0xa3826c, fascia: [.12, 0xd9d2c2] }, bandas: [[5.45, .2, 0xe3dccb, .12]], pinta: [[60.8, 73, .5, 5.35, 0xbf9294, 'piedra', .55, .55]], zoc: [.48, 0x9b9c98, 'mamposteria'],
        v: [...[[61.9, 64.3], [65.75, 68.15], [69.7, 72.1]].map(([a, b]) => ['ventana', a, b, 3.6, 4.85, 0x7a4038, { hojas: 4, cuadros: 2, tile: 'cortina', marco: 0xece9df, ancho: .09, poyo: 0xc08a6a }]),
          ['tablas', 62.15, 62.95, .7, 2.35, 0x6d3638, { hojas: 2, marco: 0xece9df, ancho: .12 }], ['porton', 66.3, 67.4, .1, 2.4, 0x6d3638, { hojas: 2, cuart: 4, marco: 0xece9df, ancho: .1, mont: .55 }], ['porton', 68.1, 69, .1, 2.35, 0x6d3638, { hojas: 1, cuart: 4, marco: 0xece9df, ancho: .1 }],
          ['reja', 70.65, 71.8, 1.35, 2.35, 0x6d3638, { marco: 0xece9df, ancho: .09, reja: 0xe4e0d6, tile: 'cristal' }]],
        medidores: [[67.75, .75, .34, .5, 0xb9b0a8]], roturas: [[61, 72.8, .6, 1.4, 9, 0xc9a6a6]],
      }),
      propia(73, 81.7, 'obraCurvaPetM', 19.6, 0xaaa498, libre),
      propia(81.7, 86.8, 'obraLadrilloPetM', 20.3, 0xb9694c, libre),
      propia(86.8, 90.6, 'pollosPetM', 9.2, 0xbb7d66, vertice(-1214.55, 769.53)),
    ], { postes: [34.2, 72.6], baldosas: true }),
    // Acera oeste: s=0 en Cochabamba.
    acera(-1196.87, 677.85, del(
      propia(4.6, 20.2, 'coliseumPetM', 13, 0xb09a7a, vertice(-1224.58, 766.08)),
      propia(20.2, 28.9, 'esqueletoPetM', 19.3, 0xa79a88, libre),
      propia(28.9, 36, 'grisLonasPetM', 12.9, 0x9f968a, libre),
      propia(36, 47.5, 'vidrioRojoPetM', 14.9, 0xecebe6, libre),
      propia(47.5, 71.3, 'castilloPetM', 9, 0x8f8069, libre),
      propia(71.3, 77, 'azulejoVerdePetM', 15.9, 0xb8735c, visto),
      mo(77, 90.3, 5.35, 0xdcc79a, {
        ...vertice(-1196.87, 677.85), remate: 'pretil', remateColor: 0x6b3835, bandas: [[3.88, .12, 0x6b3835, .08]], pinta: [[77, 90.3, 3.95, 5.25, 0xc9b086]], zocs: [[77, 90.3, .75, 0x6b3835]],
        v: [['porton', 78.1, 79.2, .12, 2.5, 0x6d3530, { hojas: 2, cuart: 4 }], ['reja', 81.3, 83.2, .95, 2.4, 0x5a2f2c, { hojas: 4, marco: 0x6b3835, ancho: .1, poyo: 0x6b3835 }], ['reja', 86.7, 88.6, .95, 2.4, 0x5a2f2c, { hojas: 4, marco: 0x6b3835, ancho: .1, poyo: 0x6b3835 }]],
        roturas: [[77.4, 90, 1.2, 3.6, 12, 0xd2bb8c]], garabatos: [[85.2, 86, 1.7, 0xc9a85a]], sinPlaca: false, alturaPlaca: 3.35,
      }),
    ), { aparcar: [9, 78], postes: [.8, 62.5], bolardos: [] }),
  ),

  // Petot (Cochabamba → Ayacucho).
  ...cuadra(petot, cocha, ayacucho,
    // Acera este: s=0 en Cochabamba.
    acera(-1245.37, 859.87, [
      propia(3.9, 9.4, 'muralCelestePetM', 5, 0x7390bf, vertice(-1217.86, 779.6)),
      propia(9.4, 20, 'plasticosPetM', 4.5, 0xe3d6bb, techada),
      propia(20, 24.8, 'gravillaPetM', 5, 0xc3b19d),
      propia(24.8, 33, 'vidrioAzulPetM', 13.4, 0xe8cf9a, libre),
      propia(33, 41.6, 'rosaVoladaPetM', 6.15, 0xb46a76),
      propia(41.6, 50.2, 'cremaVoladaPetM', 6.1, 0xe9deb6, techada),
      mo(50.2, 53.5, 5.5, 0xe9e6de, {
        cuerpos: [[50.2, 51.6, 5.9, 0xd9c6ae]], pinta: [[50.2, 51.4, 2.6, 5.4, 0xc9a58c, 'ladrillo', 1.5, 1.1]], zoc: [.42, 0xa59f94], bandas: [[1.05, .08, 0xb9a88f, .05]],
        v: [['ventana', 50.45, 51.2, 3.7, 5, 0x6b5a4a, { hojas: 1 }], ['ventana', 52, 53, 3.7, 5, 0x6b5a4a, { hojas: 2 }], ['tablas', 51.5, 53, 1.15, 2.3, 0xa07a4a, { hojas: 2, poyo: 0xb9b2a4 }]], garabatos: [[50.4, 51.1, 1.75, 0x2b2c30]], medidores: [[50.9, .8]],
      }),
      propia(53.5, 60.9, 'tapiaBloquePetM', 3.1, 0xb5ab9a, libre),
      propia(60.9, 69.6, 'viguetasPetM', 3.05, 0xc4b0a2),
      propia(69.6, 86.3, 'obraPetotPetM', 18.6, 0x9a958a, { ...libre, ...vertice(-1245.37, 859.87) }),
    ], { postes: [1.2, 57.4], baldosas: true }),
    // Acera oeste: s=0 en Ayacucho.
    acera(-1227.88, 776.15, del(
      propia(-1, 15.9, 'verdeVivaPetM', 6.1, 0x97c971, vertice(-1255.37, 856.34)),
      propia(15.9, 22.2, 'europaPetM', 16.2, 0xe0d5c1, libre),
      mo(22.2, 34.9, 4.25, 0xe4d29a, {
        tejado: { tipo: 'onda', sube: .8, vuelo: .3, color: 0x9a948b, fascia: [.12, 0xc9c2b2] }, bandas: [[2.66, .07, 0x24547c, .05]], pinta: [[22.2, 28.9, 2.9, 4.2, 0x5b9ab8], [28.9, 34.9, 2.7, 4.2, 0x2f7ba6]], zocs: [[22.2, 29, .85, 0x4f8fae], [29, 34.9, .5, 0x4a5a6a]],
        v: [['cortina', 24.55, 25.95, .1, 2.6, 0xd6d6d2, { marco: 0x2f7ba6, ancho: .1 }], ['tablas', 26.05, 27, .1, 2.6, 0x2f7ba6], ['tablas', 28.4, 29.1, .1, 2.2, 0x2a6f98], ['tablas', 32.7, 33.7, .1, 2.6, 0x2f7ba6, { hojas: 2 }], ['cortina', 33.85, 34.7, .1, 2.6, 0xc6c8c4]],
        roturas: [[22.5, 24.4, .9, 2.5, 26, 0x3f4a55], [29.4, 32.4, .5, 2.5, 30, 0x55606a], [22.4, 34.8, 2.8, 4, 8, 0x4a8fb0]], garabatos: [[22.6, 24.2, 2, 0x2f343a], [22.8, 24.3, 1.3, 0x2f343a]],
      }),
      mo(34.9, 50.9, 4.2, 0xe6d096, {
        bandas: [[4.1, .2, 0xc9bfa8, .3]], zoc: [.5, 0xa39c8e, 'mamposteria'], zocs: [[41.6, 46.4, .85, 0x9f9a8c, 'mamposteria']],
        v: [['porton', 37, 37.75, .35, 2.4, 0x6b3a28, { hojas: 1, cuart: 5, marco: 0xd9c48a, ancho: .3 }], ['porton', 40, 40.95, .35, 2.4, 0x6b3a28, { hojas: 2, cuart: 5, marco: 0xd9c48a, ancho: .3 }], ['tablas', 42.35, 43.45, .3, 2.65, 0x5a2f28, { hojas: 2 }], ['reja', 44.2, 45.5, 1.5, 2.5, 0x6b3f35, { hojas: 3, reja: 0x7a5a4a, poyo: 0xe0d6bd, tile: 'cristal' }], ['porton', 47.05, 49.45, .1, 2.65, 0x5f3428, { hojas: 4, vidrio: .45, mont: .25 }]],
        bajantes: [[45.75, .2, 4, 0xa9adb0], [50.75, 2.8, 4, 0x7a6a58]], garabatos: [[43.5, 44.4, 1.05, 0x4f94b0]], medidores: [[41.6, .75, .24, .3, 0x5a4636]], roturas: [[35.2, 50.6, .6, 3.8, 18, 0xd9c085]],
      }),
      propia(50.9, 63.9, 'ocreTejaPetM', 4.25, 0xdba75a, techada),
      mo(63.9, 80.2, 5.7, 0xc3c8bd, {
        ...vertice(-1227.88, 776.15), remate: 'pretil', remateColor: 0xcfcabd, zocs: [[63.9, 80.2, 1.1, 0x8a9a90]], bandas: [[1.1, .06, 0x9fada3, .05]],
        v: [['reja', 66, 67.9, 1.35, 2.5, 0x8a3a34, { hojas: 4, marco: 0x9aa79c, ancho: .08, reja: 0x9a4a40, tile: 'cristal' }], ['reja', 69.9, 71.7, 1.35, 2.5, 0x8a3a34, { hojas: 4, marco: 0x9aa79c, ancho: .08, reja: 0x9a4a40 }], ['porton', 72.6, 73.7, .15, 2.55, 0x9c3a40, { hojas: 1, cuart: 5, mont: .4 }], ['reja', 76, 77.8, 1.2, 2.35, 0x8a3a34, { hojas: 4, marco: 0x9aa79c, ancho: .08, reja: 0x9a4a40, tile: 'cristal' }]],
        lineas: [[63.9, 72.5, 1.1, 5.6, 8.55, 0x9fa59b, true]], roturas: [[64, 80, 1.3, 5.4, 22, 0xb5bbb0]], medidores: [[72.4, 3.15, .16, .2]],
      }),
    ), { aparcar: [10, 47, 57], postes: [84], bolardos: [] }),
  ),

  // Petot (Ayacucho → Junín).
  ...cuadra(petot, ayacucho, junin,
    // Acera este: s=0 en Ayacucho.
    acera(-1274.99, 952.87, [
      propia(5.9, 11.4, 'adobeBandasPetM', 7.6, 0xd0c5ae, vertice(-1248.69, 869.93)),
      mo(11.4, 23.6, 4.85, 0xe3e6e2, {
        remate: 'pretil', remateColor: 0xb5dccb, bandas: [[4.72, .12, 0xc4e2d5, .14]], zoc: [.45, 0xa9a298, 'mamposteria'], pilastras: [[20.3, .06, 0xb9bdb9, .03]],
        pinta: [[11.4, 20.2, .45, 2.75, 0xaecfd1], [12.2, 12.65, .5, 3.7, 0xe9ebe8], [11.55, 12.15, .6, 3.6, 0xb7c3cf], [16.6, 17.2, .6, 3.4, 0xe9ebe8], [20.2, 23.6, .45, 2.75, 0xb5d2d3], [22, 23.45, 2.6, 2.75, 0xd9e4e2]],
        v: [['reja', 13.95, 15.2, 1.25, 2.35, 0x7a3a30, { hojas: 3, reja: 0xa9826a, tile: 'cristal', marco: 0x9fbccb, ancho: .09 }], ['porton', 17.65, 18.7, .2, 2.35, 0xb5652f, { hojas: 1, cuart: 5 }], ['tijera', 21.75, 23.4, .1, 2.65, 0x2b2b2d]],
        garabatos: [[13.2, 16.2, 3.2, 0xb3bcc2], [14.4, 15, 2.75, 0x7f97a5], [15.5, 16.4, 1.6, 0x2b3138], [16.8, 17.5, 1.45, 0x2b3138], [12, 13.6, 1.7, 0x8fb0b6], [20.6, 21.3, 1.4, 0x6f8f96]], medidores: [[19.5, 1.85], [19.65, 1.2]], roturas: [[11.6, 23.4, .5, 4.4, 26, 0xd2dcda], [20.4, 21.6, .6, 2.4, 9, 0x8fb5b9]],
      }),
      propia(23.6, 30.9, 'adobeFajaPetM', 5, 0xc3bdb0),
      propia(30.9, 35, 'miradorMaderaPetM', 9.6, 0xe9e9e4),
      propia(35, 45.3, 'marcosCoralPetM', 8.4, 0xe7e7e2),
      propia(45.3, 49.1, 'tiendaMiradorPetM', 9.6, 0xebebe6),
      mo(49.1, 53.4, 6.1, 0xb3aea6, {
        remate: 'pretil', remateColor: 0xc4bfb4, pinta: [[49.1, 53.4, .04, 6, 0xb3aea6, 'cemento', 2.6, 2.6]],
        v: [['ventana', 49.5, 50.95, 3.6, 4.4, 0x5a352c, { hojas: 3, cuadros: 3, poyo: 0xc4bfb4 }], ['ventana', 51.35, 52.7, 3.6, 4.4, 0x5a352c, { hojas: 3, cuadros: 3, poyo: 0xc4bfb4 }], ['porton', 50.25, 51.45, .12, 2.1, 0x5f2f33, { hojas: 2, cuart: 3 }], ['tablas', 52.4, 53.1, .12, 2.1, 0x5f2f33, { hojas: 1 }]],
        roturas: [[49.3, 53.2, 2.4, 5.9, 12, 0xa49f97], [49.2, 50.2, .1, .8, 5, 0xc4beb2]], bajantes: [[53.25, 1.6, 5.9, 0xb9b4aa]], medidores: [[49.75, 1.6, .24, .3]],
      }),
      propia(53.4, 61, 'aduanaPetM', 4.1, 0xe3d9c6),
      propia(61, 66, 'torreCurvaPetM', 8, 0xd9b678, libre),
      mo(66, 70.4, 3.85, 0xb04a44, {
        tejado: { tipo: 'teja', sube: .35, vuelo: .22, color: 0xa08070, fondo: 2.2 }, pinta: [[66, 70.4, .55, 3.8, 0xb04a44, 'estuco', 2.4, 2.4]], zoc: [.5, 0x9a5a50],
        v: [['reja', 67.75, 69, .85, 2.25, 0x4a2a28, { reja: 0x3a2826, hojas: 3, marco: 0xe3d9cb, ancho: .06, tile: 'cristal' }]], garabatos: [[69.4, 70.2, 1.8, 0xe3d9d2], [66.3, 67.2, 1.4, 0xd9b4ac]], roturas: [[66.2, 70.2, .3, 3.4, 12, 0xbf6a60], [66.1, 66.8, 2.5, 3.6, 5, 0x7f8f96]],
      }),
      mo(70.4, 83.2, 3.05, 0xb04a44, {
        tejado: { tipo: 'onda', sube: .85, vuelo: .38, color: 0x8b8a84 }, pinta: [[70.4, 77, .4, 3, 0xb5584a, 'estuco', 2.4, 2.4], [77, 83.2, .4, 3, rojoJunin, 'estuco', 2.4, 2.4]], zoc: [.42, 0x95635a],
        v: [['reja', 72.05, 73.75, .5, 1.95, 0x4a2a28, { reja: 0x2f2624, hojas: 3, marco: 0xe3d9cb, ancho: .06, poyo: 0xb9a89c, tile: 'cristal' }], ['reja', 76.4, 77.9, .9, 2.25, 0x4a2a28, { reja: 0x2f2624, hojas: 4, marco: 0xe3d9cb, ancho: .06, poyo: 0xb9a89c, tile: 'cristal' }], ['tablas', 80.25, 81, .2, 2.2, 0x5a3a34, { hojas: 1, marco: 0xe3d9cb, ancho: .06 }], ['reja', 82, 83.1, .85, 2.25, 0x4a2a28, { reja: 0x2f2624, hojas: 3, marco: 0xe3d9cb, ancho: .05, poyo: 0xd9d0c4 }]],
        garabatos: [[74.3, 76.2, 1.5, 0x2a2627], [74.6, 75.8, 1.05, 0x2a2627], [78.2, 79.2, 1.6, 0x2a2627]], placas: [[81.55, .82, .34, .55, 0xe4e3df]], roturas: [[70.6, 83, .1, .6, 14, 0xc9a69a], [70.6, 83, 1, 2.8, 14, 0xbf6a5c]], bajantes: [[78.9, 2.5, 3, 0xb9c0c2]],
      }),
      propia(83.2, 88.3, 'comibolPetM', 4.1, rojoJunin, { ...techada, ...vertice(-1274.99, 952.87) }),
    ], { postes: [2.4, 33.6], baldosas: true }),
    // Acera oeste: s=0 en Junín.
    acera(-1258.69, 866.41, del(
      mo(-2.4, 10.4, 4.7, 0xdfc09a, {
        ...vertice(-1285, 949.36), remate: 'pretil', remateColor: 0xcfb08a, zocs: [[-2.4, 7.6, .9, 0x94867a, 'cemento']], pinta: [[-2.4, 7.6, .9, 4.55, 0xdfccab, 'estuco', 2.6, 2.6], [7.6, 10.4, .04, 4.55, 0xd6b7a3, 'estuco', 2.6, 2.6], [-1.4, .1, .85, 1.15, 0xcf7f8f], [2.3, 2.5, .9, 3, 0xa39c90]],
        v: [['reja', -2, -.7, 1.45, 2.95, 0x6a3a2a, { hojas: 2, reja: 0x6a4a3a, poyo: 0xa39c90, tile: 'visillo' }], ['reja', .75, 1.95, 1.45, 2.95, 0x6a3a2a, { hojas: 2, reja: 0x6a4a3a, poyo: 0xa39c90, tile: 'visillo' }], ['reja', 2.8, 4.15, 1.45, 2.95, 0x6a3a2a, { hojas: 2, reja: 0x6a4a3a, poyo: 0xa39c90, tile: 'cristal' }], ['chapa', 7.75, 10.2, .05, 3.05, 0x7a3a36, { hojas: 2 }]],
        garabatos: [[4.95, 6, 1.9, 0x2b2c30], [5.1, 5.8, 1.45, 0x2b2c30], [6.2, 7.3, 1.85, 0x2b2c30]], medidores: [[4.15, .55, .4, .66, 0xb9b3a6], [8.35, 2.65, .24, .3]], roturas: [[-2.2, 7.4, 3.2, 4.4, 22, 0xb5a487], [-2.2, 7.4, 1, 1.5, 9, 0xb0d6c8], [-2, 7.4, .8, 3.2, 10, 0xd0bb9a]],
      }),
      propia(10.4, 18.4, 'hastialPetM', 4.6, 0xdccfb6, libre),
      propia(18.4, 21, 'pasajePetM', 3, 0x7d3a43, libre),
      mo(21, 26.6, 5.5, 0x7d3a43, {
        remate: 'pretil', remateColor: 0xb98a82, zoc: [.7, 0xb59a72, 'mamposteria'],
        v: [...[[22.3, 24, 3.4, 4.35], [24.4, 26.1, 3.4, 4.35], [22.6, 23.85, 1.3, 2.25]].map(([a, b, y, z]) => ['reja', a, b, y, z, 0x4a2a24, { hojas: 3, marco: blanco, ancho: .11, reja: 0x5a3a34, poyo: blanco, tile: 'cristal' }]), ['porton', 24.85, 25.75, .4, 2.3, 0x3f2622, { hojas: 2, cuart: 2, marco: blanco, ancho: .07 }]],
        medidores: [[22, .75, .36, .5, 0xb9b3a8]], bajantes: [[21.25, 1.9, 2.9, 0xb98a4e]], garabatos: [[21.3, 22.4, 1.7, 0x6a5a70]],
      }),
      propia(26.6, 34.8, 'encaladaPetM', 4, 0xe2ded2, libre),
      propia(34.8, 39.3, 'decoPetM', 5.7, 0xe0d2ad, libre),
      propia(39.3, 44.5, 'jardinPetM', 3, 0xe0d2ad, libre),
      propia(44.5, 48.5, 'cocheraDecoPetM', 5.7, 0xe0d2ad),
      propia(48.5, 55.6, 'tapiaNaranjaPetM', 3.2, 0xc9764a, libre),
      mo(55.6, 58.1, 5.5, 0xd2bfa0, {
        bandas: [[5.43, .16, 0xc9bba0, .14]], zoc: [.55, 0xa3937c, 'mamposteria'], pinta: [[55.6, 58.1, .55, 5.35, 0xd2bfa0, 'estuco', 2.4, 2.4], [56.2, 57.1, 2.6, 3.1, 0xd09a5a]],
        v: [['ventana', 56.15, 57.7, 3.3, 4.15, 0x5a3024, { hojas: 3, cuadros: 2, poyo: 0xb9ab92, tile: 'cristal' }], ['porton', 56.55, 57.4, .2, 2.05, 0x6b3a26, { hojas: 1, cuart: 4 }]],
        roturas: [[55.7, 58, .6, 3.2, 9, 0xc4a98a], [55.7, 58, 4.3, 5.3, 8, 0xb59f82]], medidores: [[57.75, 1.7]], bajantes: [[57.85, 2, 5.1, 0x9a8f7e]],
      }),
      propia(58.1, 68.6, 'azulTigoPetM', 5.7, 0x2f4b9b),
      propia(68.6, 82.5, 'blancaCornisaPetM', 5.75, 0xe9e8e3, vertice(-1258.69, 866.41)),
    ), { aparcar: [28.5, 55, 74.5], postes: [], baldosas: false }),
  ),
]
