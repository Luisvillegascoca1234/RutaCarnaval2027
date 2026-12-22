// Mercado de arriba: la manzana de Junín, Presidente Montes, Adolfo Mier y
// La Plata, y Caro entre Camacho y Washington.
import { acera, cuadra } from './predios'
import { casa } from './juninMercado'
import { washingtonCaro } from './caroNorte'
import { caroNorteOeste } from './caroCochabambaOeste'

// Predios medidos sobre panorámicas de agosto de 2015 rectificadas en el
// plano de cada acera (ver fuentes-centro.md). Las posiciones son metros
// reales desde el extremo izquierdo mirando desde la calle: el este en las
// aceras sur, el oeste en la norte y el sur en la oeste. El trazado del
// juego es algo más ancho o más corto que la calle y las reparte a escala.
const propio = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
const roble = 0x5b4032, granate = 0x6b2f2c, tiza = 0xf4f1e8, tinta = 0x26282c, cola = 0xc4202b, marino = 0x23306b
const sillar = 0xb7a07c, azulTienda = 0x1f7fc0
const lisa = (h, c) => [h, c]
const ventana = (s, b, y0, h, c = roble, o = {}) => ['ventana', s, b, h, c, y0, o]
const enrejada = (s, b, y0, h, c = roble, o = {}) => ['reja', s, b, h, c, y0, o]
const puerta = (s, b, h, c = granate, o = {}) => ['puerta', s, b, h, c, .1, o]
const cortina = (s, b, h, c, o = {}) => ['cortina', s, b, h, c, .1, o]

export const mercadoBordes = [
  // Junín, acera sur, de Washington a Camacho: tiendas de la pensión, casa
  // verde, solar de calaminas, casa de puertas verdes, sede blanca de la
  // bandera, casa de azulejo crema, casa rosada y retorno del Registro Civil.
  ...cuadra('JUNÍN', 'CAMACHO', 'WASHINGTON',
    acera(-1182.31, 997.52, [
      casa(67.05, 72.9, 6.9, 0xe6e0cf, {
        losa: 0xa9a59b,
        pinta: [[67.05, 72.9, 5.5, 6.9, 0xdac6bc, 'ladrillo'], [67.05, 72.9, 4.95, 5.5, 0xa5a199]], bandas: [[5.2, .5, 0xa5a199, .55], [2.95, .07, 0x7d5a54, .05], [2.65, .05, 0x7d5a54, .04]], zoc: lisa(.4, 0xd6cfc4),
        vanos: [68.05, 70.4].flatMap((s, i) => [ventana(s, 1.8, 3.4, .6, 0x4a3a30, { hojas: 6 }), cortina(s, 1.75, 2.1, i ? 0xeedfda : 0xe6e8e6)]),
        textos: [['CLAUSURADO', 67.9, 1.55, .9, .13, 0xb5343c, { d: .06 }]], colgantes: [[69.4, 4.45, 6.0, .25, 1.15, 0x86bcc6, [['MODA & ESTILO', .13, 0xb5282d, .62], ['Fashion', .2, 0xf0d648, .4], ['GIRLS', .23, 0x8c2f3a, .13], ['VENTA DE ROPA', .1, 0x2f3338, -.52], ['Y ACCESORIOS', .1, 0x2f3338, -.65]], { marco: 0xc9d2d8 }]],
      }),
      casa(59.2, 67.05, 5.95, 0xe6dfd4, {
        losa: 0xe2ded4,
        zoc: [.8, 0xb3a897, 'mamposteria'], pinta: [[59.2, 67.05, 3.3, 4.1, 0xb9b2a4]],
        vanos: [enrejada(60.0, 1.55, 1.15, 2.0, 0x7a7068, { reja: 0x6a5a54, tile: 'cristal' }), puerta(62.6, 1.45, 3.0, 0x83585a, { mont: .55 }), puerta(65.7, 1.35, 3.1, 0x80585a, { mont: .42 })],
        desconchones: [[59.4, 66.8, .9, 3.3, 14, 0xb5aa98], [64, 65, 1.6, 2.4, 9, 0xa59883]],
      }, 'pretilRosaJunS'),
      casa(48.7, 59.2, 3.95, 0xddd2bc, {
        zoc: lisa(.55, 0xc9c0ac), tejado: { tipo: 'chapa', sube: .75, vuelo: .55, color: 0xc4c2bd, fascia: [.26, 0xa3706a] }, lineas: [[48.7, 59.2, .7, 3.3, .42, 0xcdbf9f], [48.7, 59.2, .55, 3.4, .42, 0xcdbf9f, true]],
        vanos: [['reja', 51.25, 1.2, 2.05, 0x7a4f34, .8, { reja: 0x5a4438, tile: 'cristal' }], ['reja', 54.6, 1.25, 2.05, 0x7a4f34, .8, { reja: 0x5a4438, tile: 'cristal' }], puerta(57.7, 1.25, 2.65, 0x9a7a52, { mont: .5 })],
        placas: [[56.55, 2.62, .36, .22, 0xc79a5a], [54.75, 1.6, .3, .42, 0xf0eeea]], bajantes: [[48.85, .3, 3.5, 0x8a4a46], [59.05, .3, 3.5, 0x8a4a46]],
      }),
      casa(33.9, 48.7, 5.15, 0xe9e7e0, {
        losa: 0xc9ccc8,
        zoc: [.7, 0x9fb0b8, 'mamposteria'],
        vanos: [enrejada(36.05, 1.9, 1.45, 1.35, 0xe9e6dc, { reja: 0xf0eee8, hojas: 3 }), enrejada(46.3, 2.1, 1.35, 1.4, 0xe9e6dc, { reja: 0xf0eee8, hojas: 3 }), puerta(39.6, .8, 2.4, 0xe0dfd8, { hojas: 1, mont: 0 })],
        zaguanes: [[42.42, 1.95, 2.6, 0xc9ccca]], medidores: [[38.3, .85, .42, .5], [40.95, .8, .4, .5]], garabatos: [[40.6, 41.2, 1.7, 0x8fa9bb], [44.2, 45, 1.75, 0x9fb4c4]],
      }, 'sedeBanderaJunS'),
      casa(24.4, 33.9, 4.45, 0xeeece2, {
        losa: 0xd3d1c4,
        zoc: lisa(.5, 0xd3c6ae), remate: 'pretil', remateColor: 0xe2dfd2, bandas: [[3.75, .07, 0xd9d5c6, .08]], lineas: [[28, 33.8, .6, 3.6, .4, 0xdedaca]], pinta: [[33.55, 33.9, 0, 4.45, 0xa38d74]],
        vanos: [puerta(26.15, 1.0, 2.35, 0x3f6a50), enrejada(29.0, .95, .75, 2.35, 0x4a6456, { reja: 0x3c5a4a }), enrejada(32.1, .95, .75, 2.35, 0x4a6456, { reja: 0x3c5a4a })],
        placas: [[24.6, 1.25, .5, .1, 0x8a765c], [24.6, 2.55, .5, .1, 0x8a765c]], medidores: [[27.4, 1.75], [27.35, .85, .36, .5, 0xcfc9ba]], pilastras: [[32.4, .2, 0x4a7a5c, .03]], desconchones: [[24.6, 33.7, .5, 4.3, 20, 0xd6cfbd], [28.2, 31.6, .5, .8, 8, 0xa8c9b4]],
      }),
      casa(19.1, 24.4, 3.3, 0xc9beb0, { ...propio }, 'solarCalaminasJunS'),
      casa(11.8, 19.1, 4.6, 0x7b9a8b, {
        losa: 0x87a294,
        cornisa: [0x64806f, 0x8ea99b], dados: [14.2, 18.4], zoc: lisa(.45, 0x8ba698), pinta: [[18.55, 19.1, 0, 4.6, 0x6c8f7e]],
        vanos: [['reja', 12.7, 1.1, 1.4, 0x5a5048, .75, { reja: 0xe6e6e0, tile: 'cristal' }], ['tijera', 16.7, 2.7, 2.2, 0xcfc4a0, .1]],
        medidores: [[12.0, 1.6, .26, .4]], garabatos: [[13.7, 15, 1.9, 0x9fcabb], [13.9, 14.9, 1.5, 0x9fcabb]], desconchones: [[12, 19, 3.8, 4.5, 14, 0xa8c4b6], [12, 19, .5, 2.8, 12, 0x86b8a4]],
      }, 'denticulosJunS'),
      casa(-4.5, 11.8, 4.6, 0xf0eeea, {
        losa: 0xd9d5c9,
        cornisa: [0xb3aa9a, 0xe0dacb], dados: [.7, 5.4], ladrillo: [6.7, 11.8], pension: 3.1, zoc: lisa(.35, 0xe0ddd6),
        vanos: [-1.46, 1.93, 6.95].map((s) => ['tijera', s, 1.7, 2.45, 0x5a4a42, .1]).concat([puerta(4.25, .85, 2.15, 0x5a2a26), ['tijera', 10.3, 1.75, 2.2, 0x6a5046, .1]]),
        alerillos: [[-1.46, 2.1, 2.62], [1.93, 2.0, 2.62], [4.25, 1.1, 2.6], [6.95, 1.9, 2.62], [10.3, 1.9, 2.68]],
        placas: [[10.3, 2.45, 1.75, .3, 0xb9aca0, .05]], textos: [['Hojas · Cuadernos · Variedad', 10.3, 2.52, 1.6, .1, 0x3a2f2c, { d: .055 }], ['Cartón corrugado · Cartulinas', 10.3, 2.39, 1.6, .1, 0x3a2f2c, { d: .055 }], ['MATERIAL ESCOLAR', 10.3, 2.98, 2.5, .2, 0x2f5f94, { d: .03 }], ...'FOTOCOPIAS'.split('').flatMap((l, i) => [[l, 9.05, 2.42 - i * .2, .24, .18, 0x4f7fb5], [l, 11.5, 2.42 - i * .2, .24, .18, 0x4f7fb5]])],
        garabatos: [[-3.5, -2.8, 1.5, 0x9fc4d6]], medidores: [[5.05, 1.6, .32, .44, 0x3a3a3c]], platos: [[-3.9, 4.85, .4, .2]], banderas: [[-4.2, 3.9]], desconchones: [[-4.3, 11.6, 3.8, 4.5, 22, 0xd3ccbf]],
      }, 'denticulosJunS'),
    ], { aparcar: [8, 20, 33, 47, 60], postes: [27, 52], arboles: [] }),
  ),

  // Junín, acera sur: de la esquina de alero oscuro de Montes a la blanca
  // de balcones de La Plata.
  ...cuadra('JUNÍN', 'PRESIDENTE MONTES', 'LA PLATA',
    acera(-1007.2, 1057.13, [
      casa(68.2, 81.5, 9.3, 0xf0eeea, {
        zoc: lisa(.8, 0x5f4440), bandas: [[5.05, .3, 0x5d4842, .16], [5.24, .08, 0x7a625a, .24]], bajantes: [[70.45, .3, 9, 0x6a5148]],
        vanos: [...[69.25, 72, 74.95, 77.75, 80.5].map((s) => ventana(s, 1.1, 6.0, 1.95, 0x6a5140, { cuadros: 5, poyo: 0x7d6556 })),
          ['tijera', 69.15, 1.45, 3.1, 0x4f3a36, .12], ['tijera', 71.55, 2.0, 2.45, 0x4f3a36, .12], ['tijera', 74.7, 1.55, 3.3, 0x4f3a36, .12],
          ...[77.65, 80.5].map((s) => ['tablas', s, 1.35, 2.0, 0x54403c, 1.25, { hojas: 2 }])],
        letreros: [[70.45, 72.75, 2.62, 3.72, 0x3a1f20, [['RON', .16, 0xe9d9b0, .34], ['ABUELO', .4, tiza, .02, .2], ['PANAMÁ', .13, 0xe9d9b0, -.34]], .16]],
        garabatos: [[78.6, 79.7, 1.9], [80, 81.2, 1.55]], desconchones: [[69, 81, 3.7, 4.8, 9, 0xd6cfc6]],
      }, 'esquinaAleroBor'),
      casa(48.6, 68.2, 9.1, 0xf3f1ee, {
        pinta: [[48.6, 57.5, 0, 4.0, 0x2f7f68], [57.5, 62.4, 0, 4.0, 0xa78a5e], [62.4, 68.2, 0, 4.0, 0xcfc4ae]],
        vanos: [puerta(50.35, 1.2, 2.75, 0x5a3a30, { mont: .45, marco: 0xf3f1ea, ancho: .2 }), puerta(56.55, 1.2, 2.9, 0x6a3f2c, { marco: 0xf3f1ea, ancho: .2 }),
          enrejada(58.65, 1.65, 1.0, 1.95, 0xd9d2c0, { reja: 0x6a4038 }), ['tijera', 60.6, 1.25, 2.8, 0x8a8078, .12],
          ['chapa', 63.65, 1.5, 2.5, 0x8a3a44, .1, { mont: .4, marco: 0xd9d2c4, ancho: .1 }], ['tienda', 65.65, 1.25, 2.75, 0x2f6f9c, .1, { tile: 'abarrotes', marco: 0xeceae2, ancho: .22 }]],
        zaguanes: [[52.4, 1.15, 2.85, 0x7a4a34]],
        letreros: [[64.55, 67, 3.4, 3.85, 0xcfc3ac, [['BAZAR MERCERÍA', .25, 0xb0402f]], .05], [64.8, 66.6, 2.98, 3.32, 0xd8cfba, [['FANTASÍA', .24, 0x2a6f9c]], .05]],
        colgantes: [[61.55, 1.5, 3.0, .12, .5, 0x3a3f86, [['FOTOCOPIAS', .17, 0xe9d24a]], { vertical: true }]],
        medidores: [[55.4, 1.35]], garabatos: [[53.4, 55.2, 1.1, 0xd9e6e0], [67.1, 68, 1.75], [67.1, 68, 1.3], [61.9, 62.6, 1.6]], desconchones: [[57.6, 68, .2, 3.6, 22, 0xb9a889]],
      }, 'miradoresBor'),
      casa(42, 48.6, 8.2, 0xefece6, {
        pinta: [[42, 48.6, .5, 3.35, 0xb2d3b2], [42, 43.4, 2.2, 3.35, 0xe6e4da]], zoc: lisa(.5, 0xc7c4ba), remate: 'pretil', remateColor: 0x8a7f74,
        vanos: [ventana(43.9, 1.95, 4.75, 1.35, roble, { hojas: 4, cuadros: 3, poyo: 0xd9d5ca }), ventana(46.45, 1.95, 4.75, 1.35, roble, { hojas: 4, cuadros: 3, poyo: 0xd9d5ca }),
          ['tablas', 43.55, 1.55, 2.15, 0xa3c4a2, .35, { hojas: 2 }]],
        zaguanes: [[46.5, 1.2, 2.45, 0x5a3a30]], bajantes: [[48.3, .3, 7.4, 0xd9d5ca]], medidores: [[47.8, 1.5]],
        desconchones: [[42.2, 48.4, .6, 3.6, 26, 0xd6ddcf]],
      }, 'huariBor'),
      casa(31.8, 42, 8.3, 0xdedbd4, {
        zoc: lisa(.45, 0xc0bbb0), remate: 'pretil', remateColor: 0x8a7f74, pinta: [[36.9, 37.95, .5, 2.6, 0x3c3e42], [31.8, 42, 3.9, 4.0, 0xcfcac0]],
        vanos: [ventana(33.95, 1.85, 4.8, 1.45, roble, { hojas: 4, cuadros: 3, poyo: 0xc9c4b8 }), ventana(36.45, 1.75, 4.8, 1.45, roble, { hojas: 4, cuadros: 3, poyo: 0xc9c4b8 }),
          ventana(38.65, .5, 5.0, 1.4, roble, { hojas: 1 }), ventana(40.95, .5, 5.0, 1.4, roble, { hojas: 1 }), ['balconera', 39.8, .95, 2.1, roble, 4.15],
          puerta(33.7, 1.4, 2.55, granate, { cuart: 5 })],
        zaguanes: [[36.35, 1.2, 2.6, 0xc08a3a], [39.9, 1.5, 2.6, 0x7a3a2c]], bajantes: [[32.2, .3, 7.3, 0xcfcabc]],
        letreros: [[37.0, 37.85, 1.55, 2.4, 0x34363a, [['HUARI', .16, 0xb98a5a, .1]], .05], [40.95, 41.75, 1.1, 2.55, 0x2a1c18, [['AQUÍ SE TRANSMITIRÁN', .06, 0xd9b45a, .62], ['LOS PARTIDOS', .05, 0xd9b45a, .53]], .05]],
        platos: [[35.2, .55, .5, .4]], medidores: [[32.75, 2.65]], desconchones: [[32, 38, .6, 3.8, 16, 0xc4bfb4]],
      }, 'arabeBor'),
      casa(23.3, 31.8, 11.6, 0xefede9, { ...propio }, 'octogonosBor'),
      casa(15.2, 23.3, 9.8, 0xeeeeea, { ...propio }, 'recreoRojoBor'),
      casa(4.6, 15.2, 9.3, 0xf0eee8, { ...propio }, 'azulejoBor'),
      casa(1.8, 4.6, 8.7, 0xf2efe9, { cara: 'junin', customRoof: true, sinPlaca: true }, 'esquinaBlancaBor'),
    ], { aparcar: [40, 52, 66], postes: [4, 34, 63], arboles: [] }),
  ),

  // La Plata, acera oeste: la esquina blanca, el solar de tapia, el edificio
  // Oruro, la casa de sillar de Monika y las casas bajas junto al Banco Bisa.
  ...cuadra('LA PLATA', 'JUNÍN', 'ADOLFO MIER',
    acera(-921.87, 1086.49, [
      casa(70.3, 79.9, 8.7, 0xf2efe9, { cara: 'plata', customRoof: true, sinPlaca: true }, 'esquinaBlancaBor'),
      casa(52.9, 70.3, 4.1, 0x9a8871, { ...propio }, 'solarTapiaBor'),
      casa(38.7, 52.9, 16, 0xcbb491, { ...propio }, 'edificioOruroBor'),
      casa(24.5, 38.7, 10.2, sillar, { ...propio }, 'sillarMonikaBor'),
      casa(15.8, 24.5, 5.2, 0xeeece6, {
        zoc: lisa(.35, 0xb9b2a4), tejado: { tipo: 'chapa', sube: 1.1, vuelo: .35, color: 0x9a5a4c, fascia: [.12, 0x7a3a34] },
        vanos: [puerta(17.8, 1.7, 2.3, 0x6a3a34, { mont: .3, marco: 0xf6f4ee, ancho: .3 }), ['tablas', 22.1, 1.5, 3.3, 0x7d3f36, .05, { hojas: 2, marco: 0xf6f4ee, ancho: .3 }]],
        letreros: [[16.6, 17.05, .6, 2.4, 0xb5343c, [['A', .22, tiza, .7], ['B', .22, tiza, .42], ['O', .22, tiza, .14], ['G', .22, tiza, -.14], ['A', .22, tiza, -.42], ['D', .22, tiza, -.7]], .14]],
        colgantes: [[22.75, 3.35, 4.25, .15, 1.35, 0xe9e7de, [['CENTRO DE BELLEZA', .14, 0x3f5660, .3], ['REVLON', .26, 0xc8642a, .04], ['PELUQUERÍA', .13, 0x2c2f33, -.2], ['UNISEX', .11, 0xb98f1a, -.36]]]], banderas: [[21.3, 4.7]], medidores: [[20.0, 1.75, .5, .5]],
        desconchones: [[19, 24.3, .3, 4.6, 10, 0xdedbd2]],
      }),
      casa(11.8, 15.8, 5.2, 0xd6c9ae, {
        pinta: [[11.8, 15.8, .35, 5.0, 0xd6c9ae, 'ladrillo', 2.4, 1.2]], zoc: lisa(.35, 0xa89c88), tejado: { tipo: 'chapa', sube: 1.6, vuelo: .3, color: 0x9a5a4c, fascia: [.12, 0x7a3a34], hastial: 0xd2c4a8 },
        vanos: [enrejada(12.5, .95, 1.3, 1.3, 0x4a3a34, { poyo: 0xb9ad98 }), puerta(14.8, 1.15, 2.9, 0x4f2f2a, { marco: 0xeeece6, ancho: .16 })],
        letreros: [[11.9, 13.3, 2.85, 3.2, 0xd6c9ae, [['COPIAS', .28, 0x2f4f8a]], .05], [11.9, 13.3, 3.45, 4.0, 0x7a5a8a, [['FOTOCOPIAS', .2, tiza]], .1], [13.95, 15.7, 3.0, 3.42, 0x3a2624, [['', .1, tiza]], .3],
          [13.72, 14.12, .55, 2.35, 0xb5343c, [['A', .22, tiza, .7], ['B', .22, tiza, .42], ['O', .22, tiza, .14], ['G', .22, tiza, -.14], ['A', .22, tiza, -.42], ['D', .22, tiza, -.7]], .1]],
      }),
      // Dos últimos ejes del Banco Bisa, dibujados por bisa.js.
      { width: 6.6, feature: 'bisaLateral', lateralEnd: true, h: 9.98, color: 0xf4e8d5, trim: 0xffefce, roof: 'flat', plainRoof: true, customRoof: true, fondo: 7.5, locales: [] },
    ], { retorno: 'fin', conservar: 1, aparcar: [16, 27, 38, 63], postes: [30.5, 58] }),
  ),

  // Caro, acera sur: esquina ocre de Camacho, casa verde, solar con lonas,
  // las dos casas bajas de revoque pardo y la casa de almenas.
  ...cuadra('CARO', 'CAMACHO', 'WASHINGTON',
    acera(-1086.72, 716.7, [
      casa(65.4, 77, 4.6, 0xd6ab6c, {
        zoc: [.75, 0xbd9560], remate: 'cornisa', remateColor: 0xc9a052, pinta: [[72.6, 77, .75, 4.3, 0xdcb680]],
        zaguanes: [[68.4, 1.6, 2.35, 0xd9d3c4]], vanos: [enrejada(71.1, 1.0, 1.0, 1.5, 0xeceae2, { reja: 0x3a3634 }), ],
        garabatos: [[66.1, 67.4, 1.5, 0x9fc0c8], [71.8, 73, 1.3]], enseres: [[69.6, .75, .85, 0x2f7fb0], [70.35, .7, 1.7, 0xf0efec]]
      }, 'pardaBor'),
      casa(49.8, 65.4, 6.2, 0x9aa588, {
        zocs: [[49.8, 65.4, 1.45, 0x5f7a62]], pinta: [[51, 65.4, 1.45, 2.78, 0x7f8c78], [51, 65.4, 2.78, 4.0, 0xb7c0b4], [49.8, 51, 1.45, 6.0, 0xaebf9f]], bandas: [[4.0, .1, 0x5f7a62, .08]],
        remate: 'losa', remateColor: 0xe0e2d6, sinPlaca: true,
        vanos: [puerta(51.85, .8, 2.65, 0xcfd3d6, { hojas: 1 }), enrejada(56.35, 1.7, 1.5, 1.2, 0xe6e6e2, { reja: 0xeceae6, hojas: 3 }), enrejada(62.1, 1.6, 1.5, 1.2, 0xe6e6e2, { reja: 0xeceae6, hojas: 3 })],
        medidores: [[52.9, .55, .5, .65, 0xe0e4dc]], tubos: [[53.3, 4.1, 5.6, 0xb9d0a6]], desconchones: [[50, 65, 1.5, 6, 20, 0x95a084], [50, 65, .1, .4, 12, 0x7f8f80]],
      }),
      casa(37.4, 49.8, 3.3, 0xb99a72, { ...propio }, 'solarLonasBor'),
      casa(31.9, 37.4, 3.75, 0x8f8169, {
        zoc: [.75, 0xa3947a, 'mamposteria'], tejado: { tipo: 'chapa', sube: .35, vuelo: .15, color: 0x9a9388 },
        vanos: [['tablas', 34.6, 1.1, 2.35, 0x7a2f2a, .1, { hojas: 1, marco: 0x9c8c72, ancho: .1 }]], medidores: [[32.95, 1.75]], desconchones: [[32, 37.3, .9, 3.5, 16, 0xa08f74]],
      }),
      casa(16.6, 31.9, 4.95, 0xb5a488, {
        zocs: [[16.6, 31.9, .85, 0xaea38f]], enseres: [[19.45, .65, 1.85, 0xeeeeec], [18.75, .6, .85, 0xf0efec], [21.95, .6, 1.9, 0xe6e8ea], [22.75, .75, 2.05, 0xb9c3cc]],
        vanos: [cortina(29.1, 1.5, 2.3, 0x7d3f3e, { marco: 0xe0dbcf, ancho: .12 }), ['tablas', 25.35, .8, 2.45, 0x6a3a32, .1, { hojas: 1 }]],
        zaguanes: [[19.35, 1.35, 2.75, 0x6a4038], [22.35, 1.6, 2.75, 0x6a4038]], garabatos: [[30.2, 31.5, 1.6], [30.4, 31.2, 1.25]],
      }, 'pardaBor'),
      casa(6.9, 16.6, 7.6, 0xead9d3, { ...propio }, 'almenasBor'),
      casa(-4.5, 6.9, 13.4, 0xeceae4, { ...propio }, 'cristalCaroBor'),
    ], { aparcar: [22, 48, 60], postes: [28.6, 62], arboles: [] }),

    // Acera norte.
    acera(-1012.21, 731.27, [
      casa(-.5, 6.3, 6.2, 0xdba95a, {
        zoc: [.65, 0x9a8f7e, 'mamposteria'], tejado: { tipo: 'chapa', sube: 1, vuelo: .35, color: 0x8f8a80, agua: 'izq' },
        vanos: [ventana(2.4, 2.3, 4.05, 1.1, roble, { hojas: 5, cuadros: 2, tile: 'cristal' }), ventana(5.3, 1.3, 4.05, 1.05, roble, { hojas: 3, cuadros: 2 }), ['tijera', 2.8, 1.7, 2.45, 0x3f302c, .1], enrejada(5.35, .95, 1.35, 1.15, roble)],
        placas: [[4.7, 3.05, .5, .26, 0x3f6f94]], bajantes: [[3.9, .3, 5.9, 0xc99a50]], garabatos: [[.2, 1.3, 1.5]],
      }),
      casa(6.3, 14.6, 5.75, 0x9c9281, {
        zocs: [[6.3, 14.6, .95, 0xc0a08c, 'mamposteria']], tejado: { tipo: 'teja', sube: .5, vuelo: .18, color: 0x7d6656 }, pinta: [[6.3, 7.3, 1, 5.6, 0xa89f8f], [11.2, 14.6, 1, 3.4, 0x948a7a]],
        vanos: [ventana(8.05, 1.2, 1.5, 1.0, 0xc9a56a, { hojas: 4, poyo: 0xb99a88 }), puerta(9.75, 1.05, 2.45, 0x6fa3ab, { cuart: 4, mont: .3 }), puerta(13.3, 1.35, 2.5, 0x7fb0b6, { cuart: 4 })],
        letreros: [[11, 13.45, 3.45, 5.05, 0x8f2238, [['INCA-FS', .34, tiza, .52, .35], ['ALCALDE', .26, tiza, -.6, .3]], .05]], afiches: [[11.1, 12.3, 3.6, 4.75, 0x4a2438, [['o', .5, .62, .26, 0, 0xc99a7a], ['p', .5, .2, .7, .36, 0x2f5f8a]], .075]],
        bajantes: [[11.05, .3, 5.4, 0xb9b2a2], [14.45, .3, 5.6, 0x6f6455]], medidores: [[10.75, 1.7]], garabatos: [[12.8, 13.8, 1.6]], desconchones: [[6.6, 14.4, 1.1, 5.4, 34, 0xb3a996]],
      }),
      casa(14.6, 22.3, 6.4, 0xe9e1cf, { ...propio }, 'geometricaBor'),
      casa(22.3, 33.7, 7.0, 0xf0eeea, { ...propio }, 'garajeRojoBor'),
      casa(33.7, 43.6, 3.2, 0x9b8d77, {
        zoc: [.3, 0x8f8270], remate: 'pretil', remateColor: 0x7d705e, fondo: 4, plainRoof: true,
        vanos: [['chapa', 34.5, 1.35, 2.75, 0xb0ada6, .05, { hojas: 1 }], ['tablas', 36.4, 1.5, 2.3, 0x7a3a30, .1, { hojas: 2 }], ['tablas', 43, 1.05, 2.25, 0x7a2430, .1, { hojas: 1 }]],
        medidores: [[41.1, 1.5], [39.4, .75]], desconchones: [[34, 43.4, .3, 3, 40, 0xb0a087]], placas: [[43, 2.0, .3, .3, 0xe9e7e0, .14]],
      }),
      casa(43.6, 48.5, 3.5, 0xd9b9ab, {
        zoc: [.75, 0xb9877d], tejado: { tipo: 'onda', sube: .5, vuelo: .3, color: 0xa7a49c },
        vanos: [['tijera', 47.2, 1.7, 2.3, 0xe2ddcf, .1]], garabatos: [[44.2, 46, 1.35, 0x4f8f94]], medidores: [[45.9, 1.65], [44.5, .55, .45, .6]], desconchones: [[43.8, 48.4, .8, 3.3, 14, 0xcbaa9c]],
      }),
      casa(48.5, 57.6, 4.7, 0xefeadb, {
        lineas: [], bandas: [[4.62, .12, 0xa5503f, .12], [3.98, .07, 0xa5503f, .04], [3.1, .07, 0xa5503f, .04], [2.2, .07, 0xa5503f, .04], [1.3, .07, 0xa5503f, .04]], zoc: lisa(.3, 0xb56a4a),
        vanos: [puerta(49.35, .95, 2.3, 0x4f2f2c, { hojas: 1 }), ['tienda', 51, 1.35, 2.75, 0x6a3a38, .1, { tile: 'repuestos' }], cortina(53.65, 1.95, 2.85, 0x5f3436), ['tienda', 56.15, 1.75, 2.85, 0x5f3436, .1, { tile: 'repuestos' }]],
        faldones: [], letreros: [], enseres: [[51.55, .5, .85, 0xf0efec], [55.6, .55, .75, 0x2f8fc0], [57, .75, 1.6, 0xb8402f]], marquesinas: [[50.7, 55, 3.2, 4.2, 'COMERCIAL']],
      }, 'pardaBor'),
      casa(57.6, 68.5, 9.3, 0xa8937d, { ...propio }, 'pilastrasRosadasBor'),
      casa(68.5, 77.4, 22.6, 0xb9674a, { ...propio, cara: 'caro' }, 'ladrilloCaroBor'),
    ], { aparcar: [8, 30, 44], postes: [1.2, 31, 58], arboles: [] }),
  ),

  // Caro, acera norte: los lotes de caroCochabambaOeste.js desde Petot y el
  // edificio Consul en la esquina de Camacho.
  ...cuadra('CARO', 'PETOT', 'CAMACHO',
    acera(-1091.99, 703.63, [
      ...caroNorteOeste,
      casa(25, 37.5, 13.6, 0x9fdcb2, { ...propio, ancho: 8.4, cara: 'caro' }, 'consulBor'),
    ], { adoquin: true, aparcar: [12, 41, 82], postes: [64.8], arboles: [] }),
  ),
  // Camacho al norte de Caro, cuesta arriba. Sólo consta en vistas oblicuas
  // desde el cruce: anchos y huecos del tramo alto son estimados.
  ...cuadra('CAMACHO', null, 'CARO',
    acera(-1071.28, 640.26, [
      casa(42, 66.7, 8.6, 0xb4765c, { zoc: lisa(.5, 0x9a8a78), bandas: [[2.95, .2, 0xa59a8c, .1], [5.75, .2, 0xa59a8c, .1]], ladrilloVisto: true, vanos: [45, 51, 57, 63].flatMap((s) => [ventana(s, 1.5, 3.8, 1.2, 0x5a4a40), ventana(s, 1.5, 6.6, 1.2, 0x5a4a40), puerta(s + 1.6, 1.0, 2.2, 0x6a4a3c)]) }),
      casa(30, 42, 8.8, 0xe4dcc4, { zoc: lisa(.5, 0xb9ae98), remate: 'pretil', vanos: [32.4, 35.6, 39].flatMap((s) => [ventana(s, 1.9, 3.9, 1.2, 0x4a4a4c, { hojas: 3 }), ventana(s, 1.9, 6.7, 1.2, 0x4a4a4c, { hojas: 3 })]).concat([puerta(33, 1.1, 2.3, 0x5a4a40), cortina(37.6, 2.4, 2.4, 0x9a9a98)]) }),
      casa(12.5, 30, 4.3, 0xc4ab84, { tejado: { tipo: 'chapa', sube: .8, vuelo: .3, color: 0x93897e }, zoc: [.5, 0xa39177, 'mamposteria'], vanos: [enrejada(15, 1.0, 1.1, 1.3, 0x5a3f33), puerta(18, 1.1, 2.3, 0x5a3a30), enrejada(21.5, 1.0, 1.1, 1.3, 0x5a3f33), puerta(26, 1.2, 2.3, 0x6a4438)], desconchones: [[13, 29.5, .6, 4, 26, 0xb39a74]] }),
      casa(0, 12.5, 13.6, 0x9fdcb2, { ...propio, cara: 'camacho' }, 'consulBor'),
    ], { aparcar: [], postes: [14], arboles: [], sinEje: true }),
    acera(-1084.91, 706.11, [
      casa(0, 14, 6.2, 0xb4765c, { ladrilloVisto: true, bandas: [[3, .2, 0xa59a8c, .1]], vanos: [3, 7, 11].flatMap((s) => [ventana(s, 1.3, 4, 1.1, 0x5a4a40), puerta(s + 1.7, 1, 2.2, 0x6a4a3c)]) }),
      casa(14, 24, 4.1, 0xb5a081, { tejado: { tipo: 'chapa', sube: .7, vuelo: .3, color: 0x93897e }, vanos: [enrejada(17, 1.0, 1.1, 1.3, 0x5a3f33), puerta(20.5, 1.1, 2.3, 0x5a3a30)], desconchones: [[14.5, 23.5, .5, 3.8, 20, 0xa38e70]] }),
      casa(24, 35, 6.1, 0xb4765c, { ladrilloVisto: true, pinta: [[24, 35, 0, 3, 0xe4ddcf]], bandas: [[3, .2, 0xa59a8c, .1]], vanos: [enrejada(27, 1.2, 1.1, 1.2, 0x4a4038), puerta(30, 1, 2.2, 0x5a3a30), ventana(28, 1.4, 4, 1.1, 0x5a4a40), ventana(32, 1.4, 4, 1.1, 0x5a4a40)] }),
      casa(35, 46.5, 5.9, 0xf0eee8, { tejado: { tipo: 'chapa', sube: .9, vuelo: .35, color: 0x8f8a80 }, zoc: lisa(.5, 0xd9d4c8), vanos: [ventana(38, 1.0, 4.1, 1.05, 0x6a3f33), ventana(43.4, 1.5, 4.1, 1.1, 0x6a3f33, { hojas: 3 }), ventana(40.4, .6, 3.2, .7, 0x6a3f33), enrejada(44.5, 1.2, 1.1, 1.3, 0x4a3a34, { reja: 0xd9d6cc }), puerta(38.4, 1.0, 2.2, 0x5a4038)], bajantes: [[36.7, .3, 5.6, 0xb9b6ae]] }),
      casa(46.5, 65, 6.2, 0xdba95a, {
        zoc: [.65, 0x9a8f7e, 'mamposteria'], tejado: { tipo: 'chapa', sube: 1, vuelo: .35, color: 0x8f8a80, agua: 'der' },
        vanos: [ventana(49.2, 1.0, 4.05, 1.0, roble, { cuadros: 2 }), ventana(54.4, 1.35, 4.05, 1.1, roble, { hojas: 3, cuadros: 2 }), ventana(60.8, 2.5, 4.05, 1.1, roble, { hojas: 5, cuadros: 2, tile: 'cristal' }), enrejada(49, 1.0, 1.3, 1.2, roble), puerta(51.2, 1.0, 2.3, 0x5a3426)],
        medidores: [[52.3, 1.7], [52.75, 1.7]], bajantes: [[52, .3, 5.9, 0xb98f4c]],
      }),
    ], { aparcar: [40, 50], postes: [57], arboles: [], sinEje: true }),
  ),
  // Washington al norte de Caro, acera oeste: la obra del comercial, el
  // edificio de cristal y las casas de la cuesta (tramo alto estimado).
  ...cuadra('WASHINGTON', null, 'CARO',
    acera(-995.27, 683.17, [
      casa(37, 51, 19.5, 0xb4765c, { ladrilloVisto: true, bandas: [3, 5.8, 8.6, 11.4, 14.2, 17].map((y) => [y, .22, 0xa59a8c, .7]), pilastras: [[37.2, .3, 0xa59a8c, .1], [44, .3, 0xa59a8c, .1], [50.8, .3, 0xa59a8c, .1]], vanos: [3.8, 6.6, 9.4, 12.2, 15].flatMap((y) => [40.4, 47.4].map((s) => ventana(s, 2.6, y, 1.3, 0x4a4038, { hojas: 3, tile: 'cristal' }))).concat([cortina(40.4, 2.6, 2.5, 0x9a9a98), cortina(47.4, 2.6, 2.5, 0x9a9a98)]) }),
      casa(30, 37, 5.4, 0xd99a3f, { remate: 'pretil', zoc: lisa(.5, 0xa87a3a), vanos: [ventana(31.8, 1.4, 3.7, 1.0, 0x5a3a2c), ventana(35, 1.4, 3.7, 1.0, 0x5a3a2c), cortina(33.6, 2.6, 2.5, 0x8a6a4c)] }),
      casa(22.5, 30, 9.2, 0xc27a52, { ladrilloVisto: true, bandas: [[3.1, .2, 0xe0d6c0, .5], [6.1, .2, 0xe0d6c0, .5]], remate: 'losa', vanos: [24.4, 28].flatMap((s) => [ventana(s, 1.9, 3.9, 1.35, 0x4a3a34, { hojas: 3, tile: 'cristal' }), ventana(s, 1.9, 6.9, 1.35, 0x4a3a34, { hojas: 3, tile: 'cristal' }), cortina(s, 2.2, 2.5, 0x9a9a98)]) }),
      casa(13.5, 22.5, 13, 0xd9cdb0, { ...propio }, 'cristalWashBor'),
      casa(0, 13.5, 22.6, 0xb9674a, { ...propio, cara: 'washington' }, 'ladrilloCaroBor'),
    ], { aparcar: [22], postes: [16], arboles: [], sinEje: true }),
    acera(-1002.23, 734.84, washingtonCaro, { aparcar: [], postes: [27, 41], arboles: [], sinEje: true }),
  ),
]
