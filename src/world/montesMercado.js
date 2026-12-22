import { acera, cuadra, predio } from './predios'
import { cinta } from './piezasCochabambaMercado'

// Mercado de arriba: Presidente Montes de Cochabamba a Adolfo Mier, con la
// cara este de la manzana del Mercado Fermín López, y Cochabamba de Montes a
// La Plata. Cada predio se midió sobre las panorámicas rectificadas de agosto
// de 2015; los rótulos que sólo constan en el recorrido reciente (Biomatica,
// Anviled, Entel, Secret.com, Tecnología, Iluminación LED, el mural de la
// lucha y el baño público) se añaden sobre esos mismos lienzos. Ver
// fuentes-centro.md.
const cocha = 'COCHABAMBA', montes = 'PRESIDENTE MONTES', plata = 'LA PLATA', ayacucho = 'AYACUCHO', junin = 'JUNÍN', mier = 'ADOLFO MIER'

// Fachada singular: su frente s0–s1 en metros reales sobre la acera.
const propia = (s0, s1, estilo, alto, color, extras = {}) => predio(s1 - s0, estilo, alto, color, [], { roof: 'flat', plainRoof: true, nivelar: true, sinBajante: true, sinPlaca: true, ...extras })
// Volumen completo dibujado por el estilo, y cubierta propia sobre el normal.
const libre = { customBlock: true, customRoof: true, muroHasta: 0 }, techada = { customRoof: true }
// En las esquinas la medianera de la otra calle roza la línea de fachada, y
// la cota (nivelar) es la del lote contiguo para que cornisas y aleros sigan.
const esquina = { retiro: -.14 }
const visto = { ladrilloVisto: true }
// Las aceras oeste de Montes y sur de Cochabamba se midieron al revés del
// orden de la calle.
const del = (...predios) => predios.reverse()
const mo = cinta(1)
// Cota del ala de Junín de la casona de alero oscuro: rige también en el
// chaflán y en Montes para que el alero no se quiebre.
export const cotaAlero = [-998.99, 1059.95]

const pardo = 0x5a3226, blanco = 0xf1f0ea, dorado = 0xb39a55

export const montesMercado = [
  // Cochabamba (Presidente Montes → La Plata).
  ...cuadra(cocha, montes, plata,
    // Acera norte: s=0 en Montes.
    acera(-852.78, 891.56, [
      propia(0, 8.3, 'biomaticaMonM', 9.6, 0xd8b66c, { ...esquina, nivelar: [-938.7, 854], sinPlaca: false }),
      propia(8.3, 24.3, 'rojosMonM', 9.5, 0xe6dfd2, techada),
      propia(24.3, 40.6, 'elFaroMonM', 4.85, 0xc88a48, techada),
      propia(40.6, 47.6, 'piedra740MonM', 9.3, 0xb3a283),
      propia(47.6, 60.3, 'melgarejoMonM', 5.3, 0xd9cdb5, techada),
      propia(60.3, 71.2, 'lenovoMonM', 5.55, 0xd2c4a6, techada),
      propia(71.2, 76.2, 'angostaMonM', 9, 0xc9a55e, techada),
      propia(76.2, 85, 'obraCochaMonM', 18.2, 0xb96a4c, libre),
      propia(85, 93.3, 'secretMonM', 18.2, 0xa89c88, { ...esquina, ...visto, sinPlaca: false }),
    ], { postes: [8.3, 38, 72], bolardos: [86.5, 89.2, 91.5], baldosas: true }),
    // Acera sur: s=0 en La Plata.
    acera(-944.72, 872.51, del(
      propia(0, 17.2, 'arcosRosaMonM', 8.9, 0xd0ae9c, { ...esquina, sinPlaca: false, alturaPlaca: 3.6 }),
      mo(17.2, 26.5, 5.75, 0xe3e1da, {
        remate: 'losa', remateColor: 0xc9c4b8, bandas: [[3.42, .12, 0xd2cec4, .1], [2.95, .2, 0xb9b4a8, .3]], bajantes: [[26.3, .4, 5.4, 0xc4a86a]],
        v: [['ventana', 17.4, 19.7, 3.6, 4.95, 0x9aa09c, { hojas: 5 }], ['ventana', 20, 21.95, 3.6, 4.95, 0x9aa09c, { hojas: 4, tile: 'cortina' }], ['ventana', 22.2, 25.7, 3.6, 4.95, 0x9aa09c, { hojas: 6 }],
          ['tienda', 17.6, 19.4, .1, 2.4, 0x55585a, { tile: 'celulares' }], ['tienda', 20, 21.8, .1, 2.4, 0x8fa9b4, { tile: 'celulares' }], ['puerta', 22.3, 23, .1, 2.2, 0xb9bcbd, { hojas: 1 }], ['tienda', 23.7, 25.5, .1, 2.3, 0x6a5a50, { tile: 'repuestos' }]],
        letreros: [[23.8, 25.4, 2.38, 2.78, 0x2f343a, [], .05]], colgantes: [[20.2, 3.2, 3.9, .3, 1.4, 0x2f8a8a, [['COMPUTACIÓN', .17, blanco, .12], ['SERVICIO TÉCNICO', .1, 0xf0dc6a, -.16]]]],
      }),
      mo(26.5, 35.4, 4.95, 0xe6e3da, {
        tejado: { tipo: 'chapa', sube: .9, vuelo: .4, color: 0x8a7a70 }, bandas: [[2.36, .1, 0xc9c4b6, .16]], bajantes: [[35.2, .3, 4.7, 0xd9d6cc]],
        pinta: [[26.5, 27, .85, 2.7, 0xb5946c, 'ladrillo', 1.1, .8], [28.95, 29.6, .85, 2.3, 0xb5946c, 'ladrillo', 1.1, .8], [31.75, 32.75, .85, 2.3, 0xb5946c, 'ladrillo', 1.1, .8], [34.95, 35.4, .85, 2.3, 0xb5946c, 'ladrillo', 1.1, .8]], zoc: [.85, 0xa08a74],
        v: [['ventana', 26.9, 28.85, 3.2, 4.25, 0xd9dcd8, { hojas: 4, tile: 'cristal' }], ['ventana', 29.7, 31.75, 3.1, 4.15, 0xb9bdbb, { hojas: 4, tile: 'cortina' }], ['ventana', 32.8, 34.9, 3.1, 4.2, 0xd9dcd8, { hojas: 4, tile: 'cortina' }],
          ['porton', 26.8, 28.85, .1, 2.05, 0x5f2f2c, { cuart: 3 }], ['porton', 29.65, 31.75, .1, 2.05, 0x5f2f2c, { cuart: 3, mont: .3 }], ['porton', 32.8, 34.9, .1, 2.05, 0x5f2f2c, { cuart: 3, mont: .3 }]],
        letreros: [[26.8, 29, 2.12, 2.66, 0xe0dccb, [['SASTRERÍA MODAS', .15, 0xb5403a, .13], ['PARÍS', .2, 0x3f5f78, -.1]], .2]], roturas: [[26.8, 35, 2.5, 3, 8, 0xd2cec3]], medidores: [[32.4, .5]],
      }),
      mo(35.4, 41.3, 4.95, 0xe3bd6e, {
        tejado: { tipo: 'chapa', sube: .9, vuelo: .4, color: 0xa8584a, fascia: [.1, 0xb04a3a] }, zoc: [.8, 0x8fab8a, 'baldosa'], pinta: [[35.95, 38, 2.1, 3.3, 0xe9e5d9], [38.55, 40.55, 2.1, 3.3, 0xe9e5d9]],
        bajantes: [[35.5, .3, 4.8, 0xa8483a], [38.25, 1.3, 4.7, 0x9a7a54]],
        v: [['ventana', 36.1, 38, 3.35, 4.4, 0x9a3a30, { hojas: 4, tile: 'cristal' }], ['ventana', 38.7, 40.6, 3.35, 4.35, 0x9a3a30, { hojas: 4 }], ['porton', 35.9, 37.95, .1, 2.2, 0x9a3a30, { cuart: 4, mont: .55 }], ['tijera', 38.55, 40.5, .1, 2.2, 0xb0443a]], medidores: [[38.2, .85]],
      }),
      propia(41.3, 50.4, 'dameroMonM', 4.95, 0xd9d5cc, techada),
      propia(50.4, 61, 'torreVidrioMonM', 19.8, 0xe3c08c, libre),
      mo(61, 67.8, 3.35, 0xe6e4dd, {
        tejado: { tipo: 'chapa', sube: .8, vuelo: .35, color: 0xa39a8e }, zoc: [.45, 0xb0aba0],
        v: [['puerta', 62.3, 63.4, .1, 2.35, 0x4a3a34, { marco: 0xb9b4a8 }], ['tablas', 65.4, 66.2, .1, 2.0, 0xb5814a], ['puerta', 67, 67.7, .1, 2.2, 0xa9aba6, { hojas: 1 }]],
        colgantes: [[63.75, 1.4, 2.6, .12, .4, 0x3f8fb0, []]], roturas: [[61.2, 67.6, .5, 3.1, 14, 0xd2cec4]],
      }),
      mo(67.8, 70.9, 2.9, 0xc4ab78, {
        tejado: { tipo: 'teja', sube: .7, vuelo: .4, color: 0xa8705a, fondo: 1.6 }, pinta: [[67.8, 68.9, .5, 2.9, 0xe3e1da]], v: [['tablas', 69.4, 70.4, .1, 2.35, 0xb0803f, { marco: 0xb59a66 }]], medidores: [[70.7, 1]],
        fondo: 4,
      }),
      propia(70.9, 91, 'casonaOcreCochaMonM', 8.6, 0xd3c491, { fondo: 7.5, nivelar: [-944.72, 872.51], ...techada, sinPlaca: false }),
    ), { aparcar: [14, 28, 44, 61, 76], postes: [9, 45, 81] }),
  ),

  // Presidente Montes (Cochabamba → Ayacucho).
  ...cuadra(montes, cocha, ayacucho,
    // Acera oeste, cara este del mercado: s=0 en Ayacucho.
    acera(-955.72, 868.81, del(
      propia(0, 16.9, 'bancoSolMonM', 9, 0xdcab62, { ...esquina, sinPlaca: false, alturaPlaca: 3.34 }),
      mo(16.9, 19.3, 7.35, 0xd7a660, {
        remate: 'pretil', remateColor: 0xeed8a6, pinta: [[16.9, 19.3, .04, .75, 0xc79a5c]],
        v: [['ventana', 17.35, 18.6, 4.3, 5.55, 0x4a6a78, { hojas: 3, cuadros: 3, tile: 'cortina', poyo: 0xeed8a6 }], ['tablas', 17.4, 18.6, .1, 2.35, 0x3f2b28]],
        tijeras: [[17.15, 17.4, .1, 2.35, 0x4a2c28], [18.6, 18.9, .1, 2.35, 0x4a2c28]], letreros: [[17.65, 18.3, 2.68, 3.02, 0xe6ebf0, [['ABOGADA', .11, 0x2f4f86, .04]], .05]],
      }),
      propia(19.3, 31, 'henryMonM', 8.8, 0xdedad0),
      propia(31, 38.7, 'temploMonM', 8.4, 0xa9806c, visto),
      mo(38.7, 42.8, 8.35, 0xe9e2d0, {
        remate: 'pretil', remateColor: 0xd9b478, bandas: [[6.35, .22, 0xd9b67e, .05], [2.98, .22, 0xd9b67e, .06]], zoc: [.9, 0xb5a07c, 'piedra'],
        v: [['reja', 39.7, 40.75, 4.2, 5.5, 0x4a3f55, { marco: 0xd9b67e, ancho: .08, reja: 0x5a4a5f, tile: 'cristal' }], ['reja', 38.85, 39.6, 1.05, 2.8, 0x8a5226, { reja: 0x6a3f22, tile: 'cristal' }], ['porton', 39.95, 42.6, .1, 2.8, 0xb8743a, { mont: .6, cuart: 4 }]],
        tijeras: [[39.95, 42.6, .1, 2.15, 0x2c2a2a]], colgantes: [[42, 3.12, 3.88, .3, 1.85, 0x5a6f48, [['LIBRERÍA', .22, 0xe0dc6a, .16], ['JUAN PABLO II', .16, blanco, -.12]]]],
      }),
      propia(42.8, 48.8, 'villtexMonM', 9.9, 0xb59a80),
      propia(48.8, 59.5, 'concordMonM', 19.6, 0xb0705a, visto),
      propia(59.5, 85.7, 'anviledMonM', 7.8, 0xf6edd4, { nivelar: [-959.8, 867.4], sinPlaca: false, alturaPlaca: 2.75 }),
    ), { aparcar: [14.5, 29, 46, 64], postes: [5.5, 36, 71] }),
    // Acera este: s=0 en Cochabamba.
    acera(-972.81, 955.76, [
      propia(2.1, 14.4, 'casonaOcreMonM', 8.6, 0xcba250, { fondo: 7.5, nivelar: [-944.72, 872.51], ...techada }),
      propia(14.4, 26.1, 'obraMonM', 28.4, 0xb96a4c, libre),
      propia(26.1, 35.9, 'panelesVerdesMonM', 9.1, 0xe6ddd2),
      propia(35.9, 46.5, 'miradorRojoMonM', 8, 0xd9a63e, techada),
      propia(46.5, 58.8, 'magisterioMonM', 7.6, 0xd6cbb2, techada),
      mo(58.8, 71, 7.7, 0xe0cf94, {
        tejado: { tipo: 'chapa', sube: 1.4, vuelo: .7, color: 0x7a5a48, fascia: [.16, 0x7a4436] }, pinta: [[62.9, 71, .4, 4.2, 0xd8c78e]],
        v: [['ventana', 59.7, 63.9, 4.45, 6.1, pardo, { hojas: 4, cuadros: 2, tile: 'cristal' }], ['ventana', 66.6, 69.4, 4.7, 6.3, pardo, { hojas: 4, cuadros: 3, tile: 'cristal' }], ['chapa', 60.35, 63.4, .1, 2.2, 0x5f2b30, { hojas: 2 }], ['tienda', 66.5, 69.2, .1, 2, 0x6a4a3c, { tile: 'abarrotes' }], ['cortina', 66.5, 69.2, 2, 2.4, 0x8a6a58]],
        bajantes: [[65.55, .3, 7.2, 0x5a3530], [70.7, .3, 7.2, 0x5a3530]], roturas: [[59, 70.8, 2.6, 4.3, 14, 0xe6d8a4], [64.2, 66.2, .5, 7, 9, 0xe6d8a4], [59, 59.6, .5, 7, 5, 0xd2c186]], garabatos: [[59.2, 60.1, .5, 0x4f8a8a]], medidores: [[64.35, .35, .5, .7, 0x3a3c3c]],
      }),
      propia(71, 88, 'condorMonM', 19.6, 0xb5403a, { ...libre, ...esquina }),
    ], { postes: [9, 44, 78], baldosas: true }),
  ),

  // Presidente Montes (Ayacucho → Junín).
  ...cuadra(montes, ayacucho, junin,
    // Acera oeste: s=0 en Junín.
    acera(-987.2, 962.04, del(
      propia(0, 13.8, 'carusoMonM', 8.7, 0x6b9280, { ...esquina, nivelar: [-1022.5, 1040.4], ...techada, sinPlaca: false, alturaPlaca: 5.35 }),
      propia(13.8, 24.3, 'botoneraMonM', 9.1, 0xcab6b1),
      mo(24.3, 31.4, 7.65, 0xb0a497, {
        remate: 'pretil', remateColor: 0x8a7f74, bandas: [[7.0, .1, 0x8a7f74, .1], [4.35, .1, 0x857a6f, .06]], pilastras: [[24.5, .4, 0x9f9489, .1]], pinta: [[24.4, 28.9, .75, 2.9, 0xc9c0ac], [29, 31.4, .75, 3, 0xb9ad9a]], zoc: [.75, 0x9a4a38],
        v: [['reja', 25.05, 26.6, 5.3, 6.2, 0x5f3a2c, { reja: 0xc9a8a0, hojas: 3, tile: 'telas' }], ['reja', 28.4, 29.9, 5.3, 6.2, 0x5f3a2c, { reja: 0xc9a8a0, hojas: 3, tile: 'telas' }], ['bloque', 28.3, 30.1, 3.25, 3.65, 0x9a9488],
          ['cortina', 24.8, 26.45, .1, 2.6, 0xc9c6bd, { marco: 0xddd5c2, ancho: .1 }], ['tijera', 27.65, 28.85, .1, 2.8, 0x5a3530, { marco: 0xe6decb, ancho: .1 }], ['tablas', 29.35, 30.15, .1, 2.75, 0x7a5236, { mont: .4 }]],
        tijeras: [[24.8, 26.45, .1, 2.6, 0xdad8d0]], medidores: [[27, 1.7, .3, .32], [30.7, .95, .36, .5, 0x3a3836]], bajantes: [[24.45, .6, 6.8, 0xb9b7b0], [30.4, 2.6, 6.8, 0x857a70]], roturas: [[24.8, 31.3, 4.4, 5.1, 9, 0xb9ad9f], [24.8, 31.3, 6.4, 7, 9, 0xa99d90]],
        letreros: [[24.75, 28.2, 3.05, 4, 0x2f4f96, [['TIENDA DE INSTRUMENTOS MUSICALES', .17, blanco, .28], ['Y EQUIPOS DE SONIDO EN GENERAL', .16, blanco, .05], ['GUITARRAS · BATERÍAS · TECLADOS', .1, 0xf0dc6a, -.2]], .16]],
      }),
      mo(31.4, 39.2, 7.2, 0xaea294, {
        remate: 'pretil', remateColor: 0x857a6f, bandas: [[6.35, .1, 0x857a6f, .1], [4.1, .1, 0x857a6f, .06]], pilastras: [[33.9, .35, 0x9a8f84, .06], [36.7, .35, 0x9a8f84, .06]], zocs: [[31.4, 34.4, .7, 0x8a4438], [36.1, 36.9, .9, 0x4f6a52]],
        pinta: [[31.4, 34.4, .7, 2.6, 0xb0a593], [33.3, 34.4, .9, 2.5, 0x7fae5f], [34.4, 36.9, .9, 3.2, 0x7fae5f], [36.7, 38.5, 2.6, 3.2, 0x8fb86a]],
        v: [['reja', 31.9, 33.2, 5.1, 5.95, 0x5f3a2c, { reja: 0xc9a8a0, hojas: 3, tile: 'telas' }], ['ventana', 34.8, 36.1, 5, 5.85, 0x5f3a2c, { hojas: 3 }], ['ventana', 37.65, 39, 4.95, 5.75, 0x5f3a2c, { hojas: 3 }], ['bloque', 34.65, 36.1, 3.3, 3.65, 0x9a9488], ['bloque', 37.5, 39, 3.2, 3.55, 0x9a9488],
          ['tijera', 31.5, 32.2, .1, 2.9, 0x5a3530], ['tablas', 32.4, 33, .1, 2.8, 0x5a3a30], ['cortina', 34.65, 36.1, .4, 2.8, 0x9a5a4a], ['tienda', 36.85, 38.35, .1, 2.6, 0x8a5a4a, { tile: 'ropa' }], ['tablas', 38.45, 39.1, .1, 2.2, 0x6a3a40]],
        colgantes: [[34, 2.8, 3.55, .15, 1.35, 0x5a3a3f, [['BAZAR', .2, blanco, .16], ['TUPIZA', .2, blanco, -.14]]]], roturas: [[31.6, 39, 4, 4.8, 9, 0xb9ad9d], [31.6, 39, 6, 6.8, 9, 0xa69a8c], [36.6, 39, 6.5, 7.1, 6, 0xc0b5a5]], medidores: [[33.3, 1.25, .36, .46, 0x3a3836]], garabatos: [[34.9, 35.9, 1.4, 0xb9c0c4]],
      }),
      propia(39.2, 49.2, 'philipsMonM', 7.7, 0xd3bf9e, techada),
      propia(49.2, 63.8, 'gradasTextilMonM', 5.3, 0xb5a692),
      propia(63.8, 67.8, 'portalCruzMonM', 5.6, 0xcbbca7),
      mo(67.8, 77, 5.2, 0xb8a993, {
        remate: 'pretil', remateColor: 0x93705c, bandas: [[4.35, .16, 0xab9e8b, .13]], roturas: [[68, 76.8, 3, 4.2, 14, 0xc3b49e], [68, 76.8, .4, .95, 8, 0xab9d88]], zoc: [.4, 0x8f8476],
        v: [['reja', 68.55, 69.4, 1.1, 2.75, 0x8a5a2c, { reja: 0x7a4a26, tile: 'cristal', marco: 0x8f8374 }], ['reja', 70.2, 71.15, 1.2, 2.85, 0x8a5a2c, { reja: 0x7a4a26, tile: 'cristal', marco: 0x8f8374 }], ['porton', 72, 73.6, .3, 2.9, 0xa87840, { mont: .35, cuart: 4 }], ['reja', 74.6, 75.55, 1.2, 2.85, 0x8a5a2c, { reja: 0x7a4a26, tile: 'cristal', marco: 0x8f8374 }]],
        placas: [[76.45, 3.1, .62, .2, 0xe0bd3a, .04], [76.45, 2.72, .54, .36, 0x4f8ab4, .04]], textos: [['PDTE. MONTES', 76.45, 2.72, .5, .09, blanco, { d: .045 }]], medidores: [[68.3, 1.85], [69.5, 2.0]],
      }),
      propia(77, 85.7, 'milNovedadesMonM', 9, 0xe8f0eb, { ...esquina, nivelar: [-996.6, 958.6], sinPlaca: false, alturaPlaca: 3.4 }),
    ), { aparcar: [], sombrillas: [5.5], postes: [4.5, 36, 72], baldosas: true }),
    // Acera este: s=0 en Ayacucho.
    acera(-1004.01, 1046.91, [
      propia(0, 16.3, 'tiendasGrisesMonM', 4.75, 0xd8d4ca, esquina),
      mo(16.3, 28.8, 3.7, 0xaea292, {
        tejado: { tipo: 'chapa', sube: 1, vuelo: .35, color: 0x8a7a6e }, pinta: [[23.7, 25.8, .4, 3.7, 0xb5a898], [25.8, 28.8, .5, 3.7, 0xe9e8e2], [17.45, 17.95, .5, 2.7, 0xdedcd2], [19.35, 19.65, .5, 2.7, 0xdedcd2]], zocs: [[16.3, 23, .35, 0xa3947e, 'mamposteria'], [25.8, 28.8, .5, 0x4f6fa0]],
        v: [['puerta', 18.05, 19.3, .1, 2.65, 0x7a4a32, { marco: 0xb0a48f }], ['tienda', 23.1, 24.8, .1, 2.8, 0x4a3a34, { tile: 'gastronomia' }], ['puerta', 27, 28.2, .1, 2.85, 0xe6e6e0, { marco: 0xd2d0c8, ancho: .08 }]],
        toldos: [[22.8, 25, 3.25, 2.95, .4, 0xdedcd6, { faldon: .22 }]], roturas: [[19.7, 22.8, .5, 3.4, 10, 0xbab09f], [16.5, 19.6, 2.8, 3.5, 5, 0xbab09f], [20.2, 21.4, .8, 1.5, 6, 0x5f74a0]], placas: [[25.35, 1.7, .3, 1.2, 0xc9b68c]], medidores: [[22.5, 1.3]],
        textos: ['J', 'O', 'Y', 'A', 'S'].flatMap((l, i) => [[l, 17.7, 2.45 - i * .38, .34, .28, 0x4f7f8a], [l, 19.5, 2.45 - i * .38, .3, .24, 0x6f9aa5]]),
      }),
      propia(28.8, 38.9, 'ruinaArcosMonM', 5.55, 0xcfc3a3),
      propia(38.9, 43.4, 'portonRojoMonM', 2.8, 0xa8342f, libre),
      propia(43.4, 54, 'colflorMonM', 6.15, 0xc9bfa8),
      mo(54, 68.7, 6, 0xc4aa74, {
        remate: 'pretil', remateColor: 0xa8906a, bandas: [[4.92, .18, 0xeeebe0, .14]], pilastras: [[54.15, .3, 0xb9a06c, .05]], zoc: [.45, 0xb5a07e, 'piedra'], pinta: [[56.9, 59.6, .5, 2, 0xd3b468]],
        v: [['puerta', 55.35, 57, .1, 3.05, 0x6a2c26, { marco: blanco, ancho: .3, mont: .4 }], ['tijera', 60.45, 62.4, .1, 3.1, 0x3a3230, { marco: blanco, ancho: .28 }], ['tienda', 65.3, 67.3, .1, 3.2, 0x7a3a40, { marco: blanco, ancho: .3, tile: 'abarrotes' }]],
        placas: [[63.1, 1.5, .26, .42, 0xdfe3e2]], garabatos: [[63.3, 64.7, 1.4, 0x2a2a2c]], medidores: [[54.3, 1.35, .4, .34], [54.3, .5, .4, .5, 0x3a3836]], cuerpos: [[58.3, 58.8, 6.2, 0xb9a06c, .4], [64, 64.4, 6.2, 0xb9a06c, .4]], roturas: [[54.3, 68.5, 3.5, 4.7, 12, 0xcdb584], [57.5, 60, .6, 3.4, 5, 0xcdb584], [62.9, 64.9, .6, 3.4, 5, 0xb9a06c]],
      }),
      mo(68.7, 80, 8.2, 0x9a5250, {
        remate: 'pretil', remateColor: 0xeee9da, bandas: [[7.05, .2, 0xe9e2cf, .16]], zocs: [[71.9, 80, .72, 0xd8c8a8, 'piedra'], [68.7, 69.6, .6, 0x5f3a34]], bajantes: [[68.85, .6, 6.8, 0x7a3432], [71.4, .3, 6.9, 0xb9aea6]],
        v: [['ventana', 72.7, 74.5, 5.2, 6.35, 0xe6dfc4, { hojas: 3, cuadros: 4, poyo: 0xe9e2cf }], ['ventana', 75.15, 75.9, 5.2, 6.35, 0xe6dfc4, { hojas: 2, cuadros: 4, poyo: 0xe9e2cf }], ['ventana', 76.2, 76.95, 5.2, 6.35, 0xe6dfc4, { hojas: 2, cuadros: 4, poyo: 0xe9e2cf }], ['ventana', 77.8, 79.4, 5.2, 6.4, 0xe6dfc4, { hojas: 3, cuadros: 4, poyo: 0xe9e2cf }], ['ventana', 70.75, 71.3, 6, 6.4, 0x7a3432, { hojas: 1, marco: blanco, ancho: .05 }],
          ['porton', 69.7, 71.6, .1, 2.75, 0xc9b88f, { cuart: 5 }], ['tijera', 72.8, 74.6, .1, 2.9, dorado], ['cortina', 75.2, 77, .85, 2.7, 0xb98a58, { marco: 0xb5694a, ancho: .06 }], ['tijera', 77.8, 79.7, .1, 3, 0xe6e4da]],
        faldones: [[68.7, 71.6, 3.28, 3.5, 0xd8cdb8, .55]], colgantes: [[79.55, 3.9, 4.8, .15, 1.1, 0xdfe3da, [['BAZAR', .22, 0x3f7a4a, .2], ['SILVANA', .2, 0xb5403a, -.16]]]],
        toldos: [[72.25, 75.8, 3.4, 2.75, .6, 0xd99a78, { faldon: .5, cFaldon: 0xc4dce2, texto: [['BAZAR SILVANA', .3, 0xb0353a]] }], [75.7, 79.2, 3.55, 2.95, .6, 0xc95a42, { faldon: .5, cFaldon: 0xc4dce2, texto: [['BAZAR SILVANA', .28, 0x2f4f8c]] }]],
        medidores: [[71.75, .95, .36, .56, 0x4a4a48], [71.8, 2.75]],
      }),
      propia(80, 88, 'niveaMonM', 8.7, 0xd9cdb0, { ...esquina, nivelar: [-992.4, 1050.9], sinPlaca: false, alturaPlaca: 4.35 }),
    ], { aparcar: [14, 32, 56], postes: [9, 45, 76] }),
  ),

  // Presidente Montes (Junín → Adolfo Mier). Conserva el Banco Mercantil Santa
  // Cruz y su lote contiguo al oeste, y el retorno de Adolfo Mier 766 al este.
  ...cuadra(montes, junin, mier,
    // Acera oeste: s=0 en Adolfo Mier; lo levantado empieza en Correos.
    acera(-1018.18, 1053.31, del(
      propia(25, 56.4, 'correosMonM', 10.1, 0xe0d3b6, libre),
      propia(56.4, 62, 'ojosMonM', 8.55, 0xc08a48),
      propia(62, 75.4, 'balconMaderaMonM', 8.35, 0xf0eee8, techada),
      propia(75.4, 89, 'mileyMonM', 8.4, 0xe6e6e4, { ...esquina, nivelar: [-1026.5, 1050.4], sinPlaca: false, alturaPlaca: 3.9 }),
    ), { retorno: 'fin', conservar: 2, aparcar: [], postes: [5.5, 36, 65], baldosas: true }),
    // Acera este: s=0 en Junín; los primeros 4,6 m son el chaflán, que se
    // declara en ochavas.js con el alero común de aleroChaflan.js.
    acera(-1031.08, 1141.31, [
      propia(4.6, 13.35, 'aleroOscuroMonM', 9.3, 0xf0eeea, { ...techada, fondo: 7.5, nivelar: cotaAlero, sinPlaca: false, alturaPlaca: 4.2 }),
      propia(13.35, 28.35, 'polarMonM', 9.35, 0xeef0ea, techada),
      propia(28.35, 42.6, 'alianzaMonM', 9.8, 0xd9a95c),
      propia(42.6, 60.2, 'manacoMonM', 10, 0xb9a582),
      propia(60.2, 69.2, 'laCasonaMonM', 9.8, 0xf1f0ec),
      propia(69.2, 83.9, 'dreamtoysMonM', 5.9, 0xe8cb8a),
    ], { retorno: 'fin', conservar: 1, aparcar: [], postes: [10, 42, 68], baldosas: true }),
  ),
]
