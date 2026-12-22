import { acera, cuadra, predio } from './predios'
import { norte as casa } from './mierPetot'

// Sucre entre Baptista y Camacho, Baptista al norte de Sucre, Murguía
// frente al parque Postel y las bocacalles de Petot y Camacho: las calles
// que unen el Colegio Alemán y el Anglo Americano con el centro. Medidas
// sobre las panorámicas de agosto de 2015 (ver fuentes-centro.md).
//
// Cada predio se escribe con sus metros desde el extremo izquierdo del
// frente, mirando desde la calle. Las aceras se listan de oeste a este y
// de norte a sur, así que en la sur y en la este las abscisas decrecen.
const sucre = 'SUCRE', bap = 'BAPTISTA', lin = 'LINARES', pet = 'PETOT', cam = 'CAMACHO', bol = 'BOLÍVAR', mur = 'MURGUÍA'
const propio = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true, sinBajante: true, plainRoof: true, nivelar: true }
const hito = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { ...propio, ...extras })
// Petot no tiene eje cartografiado entre Sucre y Murguía.
const sinEje = { sinEje: true }

const roble = 0x55382d, caoba = 0x4b2620, granate = 0x5e2c28, hueso = 0xf1eee4, gris = 0x8e8a82
const piedra = (h, c = 0x9a8f7e) => [h, c, 'mamposteria']
const reja = (s, b, h, y0, c = roble, o = {}) => ['reja', s, b, h, c, y0, o]
const ventana = (s, b, h, y0, c = roble, o = {}) => ['ventana', s, b, h, c, y0, { tile: 'cortina', ...o }]

export const sucreColegios = [
  // Sucre, acera sur, Baptista–Linares: el muro del club de tenis, la casa
  // de vidrios azules, los machones del solar y la casona gris de Linares.
  ...cuadra(sucre, bap, lin,
    acera(-1541.03, 1201.94, [
      hito(34.4, 'muroTenis', 5, 0xf4f2ea),
      hito(8, 'espejoSuc', 10.9, 0xe2b48f),
      hito(6.4, 'machonesSuc', 3.2, 0xa29b8f),
      casa(0, 19.94, 7.7, 0xa8a196, {
        zoc: [.55, 0x9b958b], remate: 'pretil', remateColor: 0x8d7c62,
        bandas: [[5.75, .1, 0xd9d3c4, .12], [6.35, .16, 0x9c8a68, .22], [6.6, .3, 0xa8946f, .42], [6.85, .12, 0x87755a, .5]],
        pinta: [[1.1, 1.65, 6.95, 7.6, hueso], [4.6, 5.15, 6.95, 7.6, hueso], [7, 7.55, 6.95, 7.6, hueso], [10.3, 10.85, 6.95, 7.6, hueso], [13.5, 14.05, 6.95, 7.6, hueso], [16.7, 17.25, 6.95, 7.6, hueso]],
        pilastras: [[19.55, .6, 0xe2dccd, .1]], bajantes: [[2.1, 1.6, 6.2, 0x9a5d50], [7.5, 2, 5.6, 0x9a5d50], [11.2, .4, 5.7, 0x8f9a9a], [15, 3, 5.6, 0x9a5d50]],
        medidores: [[2.2, 1.35]], garabatos: [[7.8, 10.6, 1.3, 0x35393f], [8.4, 10.8, .55, 0xd9dde0], [14.2, 15.8, 1.5, 0x77706a]],
        manchas: [[17.6, 1.2, 1.4, 1.1, 0x8d877c]],
        vanos: [['puerta', 3.55, 1.5, 3.55, 0x8a3b3a, .1, { mont: .65, marco: hueso, ancho: .42, hojas: 2, cuart: 4 }],
          ['balconera', 12.95, 1.35, 3, 0x8a3b3a, .1, { marco: hueso, ancho: .38 }]],
      }),
    ], { aparcar: [37.2, 44.1, 57.4], postes: [1.4, 34, 66.2], arboles: [4.8, 11.2, 17.6, 24.1, 50, 67], poda: true, paso: .4 })),

  // Baptista, acera este, Bolívar–Sucre: el adobe largo de la esquina, la
  // casa esmeralda, la ocre de ventanas blancas y el jardín de cipreses.
  ...cuadra(bap, bol, sucre,
    acera(-1520.33, 1107.29, [
      casa(62.2, 86.1, 5.3, 0x9f876a, {
        tejado: { tipo: 'chapa', sube: 1.7, vuelo: .55, color: 0xc3c6c3, fascia: [.2, 0xc9b58f] },
        zoc: piedra(.8, 0x6f6455), garabatos: [[70.6, 74.2, 1.5, 0x37506a], [79.4, 81.2, 2.2, 0x2c2a29], [79.3, 80.8, 1.5, 0x4a4540]],
        manchas: [[71.5, 1.1, 2.4, .7, 0x86705a], [80.2, 1.1, 1.8, .8, 0x8c7660]],
        placas: [[83.6, 1.6, 1.1, .5, 0x4f9a78]],
        vanos: [ventana(63.2, .95, 1.1, 3.75, 0xa9743f), ventana(66.1, 1, 1.25, 3.7, 0xa9743f), ['puerta', 63.1, 1.05, 2.55, 0xb07a55, .15, { hojas: 1 }],
          ventana(66.3, .75, 1.3, 1.4, 0xa9743f), ventana(69.9, 1.05, 2.45, 1.05, 0xa9743f, { cuadros: 4 }), ventana(74.9, 1.05, 2.5, 1.15, 0xa9743f, { cuadros: 4 }),
          ['puerta', 78.1, 1.15, 3.4, 0xb3705a, .2, { mont: .6, hojas: 1, cuart: 4 }], ventana(81.5, 1.05, 2.5, 1.2, 0xa9743f, { cuadros: 4 }), ventana(84.9, 1.1, 2.4, .5, 0xa9743f, { cuadros: 4 })],
      }),
      casa(60.4, 62.2, 4, 0xcf9a4e, {
        remate: 'pretil', remateColor: 0xb98743, faldones: [[60.5, 62.1, 3.05, 3.4, 0x9a3a36, .5]], medidores: [[62, 1.1]],
        vanos: [['chapa', 61.25, 1.05, 2.3, 0xb1322e, .1]],
      }),
      hito(9.4, 'esmeraldaBap', 7.1, 0x23806c, { customBlock: false, customRoof: false, muroHasta: undefined }),
      casa(39.5, 51, 4.25, 0xc2a263, {
        tejado: { tipo: 'chapa', sube: 1, vuelo: .5, color: 0xd3d4cf, fascia: [.14, 0xd8cdb0] }, zoc: [.65, 0xb7a68a], pilastras: [[39.65, .3, 0xb08c50, .1]],
        bajantes: [[41.2, 1, 4.2, 0xe4dfd2]], medidores: [[49.05, 1.1]],
        vanos: [reja(43.35, 1.15, 1.75, 1.55, 0xeceae0, { marco: hueso, ancho: .32, poyo: hueso, reja: 0xf2f0ea }), reja(47.1, 1.15, 1.75, 1.55, 0xeceae0, { marco: hueso, ancho: .32, poyo: hueso, reja: 0xf2f0ea }),
          ['puerta', 50.15, .95, 3, 0xe9e6da, .1, { hojas: 2, marco: hueso, ancho: .22, num: '7450', yn: -.3 }]],
      }),
      hito(11.9, 'onduladaBap', 6.4, 0xe3d6b4),
      hito(27.6, 'angloPabellon', 4.65, 0xf5f3ec),
    ], { colegio: true, aparcar: [6.4, 13.3, 32.6, 39.4, 46.4], postes: [1.6, 27, 62.1], arboles: [20.1, 32.2, 42.6, 54.2], poda: true, sombrillas: [9.4, 62.5] })),

  ...cuadra(sucre, lin, pet,
    // Acera sur, de Linares a Petot.
    acera(-1462.07, 1225.3, [
      hito(17.8, 'chaletSuc', 6, 0xa9543f),
      casa(55, 67.9, 6.85, 0xd3af80, {
        zoc: [.5, 0x65565c], remate: 'pretil', remateColor: hueso, bandas: [[5.55, .16, hueso, .16]],
        pinta: [[55, 58.8, .55, 5.5, 0xd3a665]], medidores: [[59.4, 1.5]], bajantes: [[67.7, .3, 5, 0x9a8a78]],
        vanos: [['porton', 57.2, 2.6, 2.75, 0x5c464a, .1, { hojas: 3, cuart: 5 }],
          ['portal', 62.65, 1.2, 2.2, 0x4a3f42, .15, { marco: hueso }], ['portal', 65.2, 1.15, 1.35, 0x4a3f42, 1, { marco: hueso }]],
      }),
      hito(10.8, 'rosadoSuc', 16.9, 0xf0ebe3),
      hito(8.7, 'ruinaSuc', 4.8, 0xcdc3b0),
      casa(23.4, 35.5, 7.1, 0xa8987f, {
        zoc: [.4, 0xb59d88], remate: 'pretil', remateColor: 0xd8c8b0, bandas: [[5, .14, 0x8f7f68, .18], [5.18, .2, 0xb7a68c, .34]],
        pinta: [[23.4, 35.5, 5.3, 7, 0xb3a28a]], medidores: [[28.1, .7]],
        garabatos: [[23.8, 25.8, 1, 0x6b6358], [28.6, 31, .95, 0x5b544a], [33.2, 35, 1.5, 0x6b6358]],
        vanos: [reja(26.1, 2, 1.5, 1.45, 0x6d6a66, { reja: 0xe7e5de, hojas: 3, poyo: 0xc9b9a0 }), reja(31.6, 2.4, 1.5, .95, 0x6d6a66, { reja: 0xe7e5de, hojas: 4, poyo: 0xc9b9a0 })],
      }),
      casa(10.4, 23.4, 8.9, 0xf1eee6, {
        zoc: [.75, 0x65505a], remate: 'pretil', remateColor: 0x9a6a50, medidores: [[14.6, 1.1], [14.9, 1.65]], bajantes: [[22.9, .4, 5, 0xb9b4a8]],
        garabatos: [[19.3, 20.9, .9, 0x3a3a3c], [16.4, 17, 1.3, 0x5a5a5c], [21.6, 22.4, 1.8, 0x7fb3c4]],
        vanos: [['porton', 12.4, 3.1, 3.1, 0x4c343a, .1, { hojas: 4, cuart: 5 }], ['puerta', 17.5, .95, 2.6, 0x4c343a, .1, { hojas: 1, mont: .5, cuart: 4 }],
          reja(20.55, 1.75, 1.3, 1.3, 0x4c343a, { reja: 0x3a3a3c, hojas: 3, poyo: 0x4c343a }), ventana(13.45, 1.95, 1.3, 4.95, 0x5a4238, { hojas: 3 }), ventana(17.3, 1.35, 1.3, 4.75, 0x6a4c3a), ventana(20.75, 1.9, 1.35, 4.55, 0x4a4244, { hojas: 3 })],
      }),
      casa(7, 10.4, 4.45, 0xe7e3d8, {
        tejado: { tipo: 'teja', sube: .8, vuelo: .55, color: 0xa98a6c }, moldura: hueso,
        vanos: [['chapa', 8.7, 1.8, 2.95, 0x8c332e, .05, { marco: 0xf4f2ec, ancho: .3 }]], manchas: [[7.4, 3.2, .7, .6, 0xcfc8ba]],
      }),
      casa(0, 7, 7, 0xefece4, {
        remate: 'pretil', remateColor: 0xb9b6ae, zoc: [.45, 0x9a7468], pinta: [[.02, 2.45, .05, 3.75, 0x7e4d50]], bajantes: [[2.95, .2, 6.9, 0xd9d6cc]],
        placas: [[1.1, 4.25, .75, .16, 0x26406f]], garabatos: [[4.4, 6.6, 1.05, 0xb8423f], [4.6, 5.4, 1.8, 0x5f9ac0], [5.9, 6.8, 1.5, 0x3f7fae]],
        vanos: [['porton', 1.22, 1.9, 2.9, 0x5a3a35, .15, { hojas: 2, cuart: 2, vidrio: .5 }], ventana(1.2, 1.15, 1.05, 4.95, 0x7a5a44), ventana(4.75, 1.75, 1.25, 4.9, 0x7a5a44, { hojas: 3 })],
      }),
    ], { aparcar: [13.2, 26.6, 47.4, 67.4], postes: [2.6, 30.4, 58.3], arboles: [8.2, 32.4], poda: true }),
    // Acera norte, de Linares a Petot.
    acera(-1376.54, 1239.55, [
      casa(0, 15.2, 6.1, 0xc9bbae, {
        zoc: piedra(.75, 0xab9a7e), remate: 'pretil', remateColor: 0x8a5a40, bandas: [[4.95, .16, 0x7a4c34, .16], [5.12, .14, 0x9a6a4a, .28]],
        pinta: [[0, 15.2, 5.25, 6.05, 0xc0a890], [4.4, 15.2, 3.1, 4.85, 0xcdb4a8]], bajantes: [[8.75, .8, 4.8, 0x8d7f74]],
        garabatos: [[3.4, 4.3, 1.6, 0x35363a], [4.7, 6, 1.4, 0x3f9a90], [10.4, 11.6, 1.7, 0x3f7fc0], [10.6, 14.4, 1, 0x4a4a4c]],
        vanos: [reja(2.5, 1.1, 1.65, .95, 0x7a4038, { reja: 0xe9e7e0 }), reja(7.1, 1.2, 1.85, 1.15, 0x7a4038, { reja: 0xe9e7e0 }), ['puerta', 9.55, 1.1, 2.9, 0x4c2a26, .1, { mont: .5, cuart: 4 }], reja(12.35, 1.1, 1.85, 1.3, 0x7a4038, { reja: 0xe9e7e0 })],
      }),
      casa(15.2, 28.2, 4.1, 0xe0d2a8, {
        remate: 'pretil', remateColor: 0xb9b4a4, pinta: [[15.2, 16.1, .6, 2.5, 0xd4746a], [19.1, 20.35, .6, 2.6, 0xd4746a], [21.75, 23.2, .6, 2.6, 0xd4746a], [26.3, 28, .6, 3.05, 0xd4746a], [23.2, 26.3, .6, 1.3, 0xd4746a]],
        zocs: [[15.2, 16.1, .6, 0x6a2a28], [19.1, 20.35, .6, 0x6a2a28], [21.75, 28, .6, 0x6a2a28]], lineas: [[19.1, 20.35, .1, .6, .42, 0xe0d2a8, true], [21.75, 28, .1, .6, .45, 0xe0d2a8, true]],
        medidores: [[20.05, 1.45]], garabatos: [[23.8, 25.6, 1.05, 0x4a3a38], [26.4, 27.8, 1.25, 0x7a3a38]],
        vanos: [['espiga', 17.6, 2.8, 3, 0x7a4430, .1, { hojas: 2 }], ['puerta', 21.05, 1.15, 2.6, 0x4a2a28, .1, { cuart: 4, dintel: 0x8a4a48 }], reja(24.8, 2.9, 1.2, 1.45, 0x6a3a34, { reja: 0xe3dfd3, hojas: 4, poyo: 0x5e2c28 })],
      }),
      hito(12.4, 'ladrilloAltoSuc', 14.6, 0xb8623f),
      hito(8.8, 'piedraSuc', 8.3, 0xd8c9a6),
      casa(49.4, 57, 6, 0x6e3a30, {
        remate: 'pretil', remateColor: 0x4f3a32, pinta: [[49.4, 57, 4.85, 5.85, 0xdccfa8], [49.4, 55, 2.3, 3.2, 0xdccfa8]], lineas: [[52, 56.6, .55, .56, .3, 0xb98f6a]], medidores: [[52.2, .8], [52.2, 1.5]],
        vanos: [['puerta', 50.95, 1.75, 2.1, 0x5f2a26, .08, { hojas: 2, cuart: 3 }], reja(54.15, 1.45, .95, 1.35, 0x4a2c28, { reja: 0x2e2a28, hojas: 3, poyo: 0x5a2c28 })],
      }),
      casa(57, 65, 3.75, 0xd2cbbf, {
        tejado: { tipo: 'teja', sube: 1.5, vuelo: .5, color: 0xb0a08c }, zoc: piedra(.55, 0xa79c8a), bandas: [[3.1, .1, 0xe4dfd3, .1]], medidores: [[64.4, .9]],
        garabatos: [[57.3, 58.7, .75, 0x4a4a48]], vanos: [['puerta', 59.95, .95, 2.15, 0x5a2e28, .1, { hojas: 1 }], reja(62.6, 1, .95, 1.45, 0x6a4a3a, { reja: 0x4a3a34 })],
      }),
      hito(7.4, 'polleriaSuc', 13.9, 0xdc9a4a),
      casa(72.4, 85.78, 8.1, 0xd8d1c6, {
        zoc: [2, 0x9d948a], bandas: [[7.45, .16, 0xa99f94, .14], [7.75, .3, 0xb9aea2, .24], [3.55, .1, 0xe4ded3, .08]], remate: 'pretil', remateColor: 0x8f867a,
        garabatos: [[74.2, 75.2, .85, 0x3a3a3c], [80.4, 82.2, 1.1, 0x5a5550], [83.2, 84.4, 1.35, 0x5a5550]], manchas: [[79, 5.2, 1.4, .7, 0xc4bbae], [73.4, 6.4, 1.1, .5, 0xc4bbae]],
        lineas: [[72.5, 85.7, 3.42, 3.6, .09, 0x2e2c2b]], placas: [[84.7, 3.05, 1.75, .8, 0x232120]], textos: [['CACAO', 84.7, 3.2, 1.35, .3, 0xf0ece2], ['CAFÉ', 84.9, 2.8, .7, .18, 0xf0ece2]],
        vanos: [ventana(74.6, 1, 1.45, 4.55, 0x6a706e, { poyo: 0xe4ded3 }), ventana(77.25, 1, 1.45, 4.55, 0x6a706e, { poyo: 0xe4ded3 }), ventana(79.9, 1, 1.45, 4.55, 0x6a706e, { poyo: 0xe4ded3 }), ventana(83.1, 1, 1.45, 4.55, 0x6a706e, { poyo: 0xe4ded3 }),
          ventana(74.75, 1, 1.5, 1.3, 0xc9c5ba, { cuadros: 3 }), ['puerta', 77.5, 1.05, 2.75, 0xd5d1c4, .1, { mont: .55 }], ventana(80.3, 1, 1.5, 1.3, 0xb8623f, { cuadros: 3 }), ventana(82.6, .85, 1.4, 1.35, 0xc9c5ba, { cuadros: 3 }), ['puerta', 84.75, 1.15, 2.5, 0xcfcabc, .1, { mont: .5, vidrio: .35 }]],
      }),
    ], { aparcar: [7.7, 20.6, 34.4, 47.6, 77.2], postes: [.8, 40.3, 84.4], arboles: [62.6], poda: true })),

  ...cuadra(sucre, pet, cam,
    // Acera sur, de Petot a Camacho.
    acera(-1370.78, 1252.31, [
      hito(18.4, 'esquinaPetotSuc', 5.75, 0xe6dcc6),
      hito(21.4, 'miradoresSuc', 13.4, 0xf0ece4),
      casa(28.1, 43.7, 9.25, 0xe9e6de, {}, 'sillaresSuc'),
      casa(19.6, 28.1, 4.55, 0xbfb2a0, {
        fondo: 4, pinta: [[19.6, 28.1, 3.05, 4.55, 0x8f7a62], [19.6, 20.9, 0, 3, 0xa89a86]], lineas: [[19.6, 28.1, 3.15, 4.5, .19, 0x6d5a46]], roturas: [[20.4, 28, .1, 1.1, 16, 0x9b8770], [20, 28, 2.4, 3.1, 9, 0xa5937c]],
        medidores: [[20.4, .3]], garabatos: [[24.9, 27.7, 1.1, 0x4a86b8], [21.2, 22, 1.2, 0x6a625a]],
        vanos: [['balconera', 23.95, 1.1, 2.1, 0x3c3836, .2, { marco: 0xd8cfc0, ancho: .3 }]],
      }),
      casa(14.6, 19.6, 3.5, 0x8fa3a2, {
        fondo: .3, lineas: [[14.6, 19.6, .05, 3.45, .17, 0x718584, true]], pilastras: [[14.72, .24, 0xa9795c, .12], [19.5, .22, 0x8a7662, .1]],
        pinta: [[15, 16.6, .9, 2.4, 0x86b2d4], [16.5, 18.2, 1, 2.6, 0xc6d8e4], [18.1, 19.2, .8, 2.3, 0x76a5cc], [15.2, 16.2, 1.8, 2.5, 0xdfe6ea], [17, 17.8, .6, 1.2, 0xb4cede]],
      }),
      hito(14.6, 'persianasSuc', 11.1, 0xf1eee6),
    ], { colegio: true, aparcar: [24.6, 38.2, 51.4], postes: [2.1, 5.8, 42.6, 80.1], arboles: [] }),
    // Acera norte, de Petot a Camacho.
    acera(-1287.14, 1266.01, [
      hito(14.9, 'calaveraSuc', 3.15, 0xa67f6c),
      hito(9, 'cristalSuc', 16.4, 0xe5d8b8),
      casa(23.9, 33.6, 3.45, 0x9c8272, {
        fondo: .6, remate: 'pretil', remateColor: 0x8a7264, garabatos: [[26.4, 28, 1.1, 0x4a3c36], [28.7, 31.4, 1.9, 0x4a3c36], [28.6, 30.6, 1.2, 0x5a4a42], [32, 33.3, 1.3, 0x2f2a28]],
        manchas: [[24.7, 2.05, 1.3, .4, 0xded8cc], [25.6, 3.1, .22, 1.6, 0xded8cc]], medidores: [[25.6, 1.5]],
        vanos: [['tablas', 24.7, .95, 1.8, 0xa9713c, .1], ventana(31.3, .95, .5, 1.05, 0x8a3a34, { tile: 'cristal', hojas: 1 })],
      }),
      casa(33.6, 44.4, 5.7, 0xd07a40, {
        zoc: [.6, 0xb9b5aa, 'baldosa'], remate: 'pretil', remateColor: 0xb0a496, garabatos: [[34, 35.2, 1.5, 0x3f9ab0], [36.4, 38.2, 1.7, 0x35302e], [38.4, 41.6, 1.95, 0x4a86a0], [36.8, 38, 1.15, 0x5a3a30]],
        medidores: [[42.4, .9]], vanos: [ventana(35.3, 1.5, .95, 3.05, 0x6b3a2c, { hojas: 3, poyo: hueso }), ventana(38.75, 1.5, .95, 3.05, 0x6b3a2c, { hojas: 3, poyo: hueso }), ventana(43.4, .8, .95, 3.3, 0x5a3a34, { poyo: hueso }),
          reja(35.5, .85, .9, .65, 0x3a4048, { reja: 0x35506a }), reja(39.1, .95, .9, .65, 0x3a4048, { reja: 0x2e3238 }), ['puerta', 43.5, 1.1, 1.85, 0x5c2a26, .15, { hojas: 2, dintel: 0xc9bba6 }]],
      }),
      casa(44.4, 54, 4.15, 0xa3ae86, {
        zoc: [.75, 0xb3a893, 'sillar'], remate: 'pretil', remateColor: 0xc4c5ae, bandas: [[2.3, .08, 0xdfe2d0, .1]], medidores: [[46.9, 1.25]],
        lineas: [[44.4, 54, 3.25, 3.26, .1, 0xe3e6d6], [46.6, 53.9, 2.4, 4, 1.55, 0xe3e6d6, true]], pilastras: [[46.55, .24, 0xacb68f, .08], [49.55, .24, 0xacb68f, .08], [52.35, .24, 0xacb68f, .08]],
        vanos: [['porton', 45.45, 1.9, 1.85, 0xe9e7de, .12, { hojas: 4, cuart: 4 }], reja(47.95, 1.6, .95, 1.2, 0xe9e7de, { reja: 0xe9e7de, hojas: 3 }), reja(50.8, 1.1, .95, 1.2, 0xe9e7de, { reja: 0xe9e7de }), reja(53.2, 1, .95, 1.2, 0xe9e7de, { reja: 0xe9e7de })],
      }),
      hito(10.6, 'zigzagSuc', 6.2, 0xf0e9d8),
      casa(64.6, 70.1, 4.2, 0xdcd6c8, {
        remate: 'pretil', remateColor: 0xa9a294, zoc: [.35, 0xa39c8f], roturas: [[64.7, 70, 3.3, 4.1, 9, 0xb5ab9c]], placas: [[67.9, 2.98, 1.05, .24, 0xe0a94a]], dibujos: [['matraz', 66.6, 2.35, 1]],
        garabatos: [[68.5, 69.9, 1.05, 0x4a7fa8]], textos: [['MACA FORTE', 67.9, 3.28, 1.15, .17, 0x2f2a28]],
        vanos: [['puerta', 65.45, .8, 2.2, 0x5a332c, .12, { hojas: 1 }], reja(68.1, 1.35, 1.05, 1.35, 0x7a322c, { reja: 0x7a322c, hojas: 3, poyo: 0xa39c8f })],
      }),
      casa(70.1, 83.72, 4.35, 0x86a57c, {
        zoc: [2.15, 0xb5ab9a, 'baldosa', 0xa39a8a], remate: 'pretil', remateColor: 0x9db38e, bandas: [[3.62, .1, 0xe9ece0, .12], [3.76, .1, 0x9a8a72, .16]], chimeneas: [[81.8, .55, 0x9aa07c]],
        lineas: [[71.8, 83.6, 2.25, 3.5, 1.72, 0xdfe6d6, true]], garabatos: [[70.6, 71.4, 1.4, 0x35332f], [73.4, 74.4, 1.8, 0x3a4a4c], [75.9, 77, 1.55, 0x35332f], [78.3, 79.8, 1.2, 0x35332f], [80.4, 82.6, 1, 0x3f6fae]],
        vanos: [reja(72.35, 1.4, .85, 1.35, 0x7e2f2a, { reja: 0x7e2f2a, hojas: 3 }), reja(75.2, 1.4, .85, 1.35, 0x7e2f2a, { reja: 0x7e2f2a, hojas: 3 }), ['puerta', 77.9, .7, 1.95, 0x8a2f2a, .3, { hojas: 1 }], reja(80.95, 1.5, .9, 1.5, 0x7e2f2a, { reja: 0x7e2f2a, hojas: 3 })],
      }),
    ], { aparcar: [10.4, 23.6, 31.1, 47.1, 69.1], postes: [33.4, 54.2, 82.9], arboles: [2.3], poda: true })),

  // Murguía, acera sur, frente al parque Postel.
  ...cuadra(mur, pet, cam,
    acera(-1399.2, 1341.8, [
      hito(15.8, 'chapasMur', 2.9, 0x83898c),
      hito(9.9, 'pergolaMur', 6.4, 0xf2efe7),
      hito(10.3, 'balconMur', 6.35, 0xe9c98a),
      hito(8.6, 'dienteMur', 5.4, 0xeee7d3),
      hito(16.8, 'jardinMur', 3, 0xe9ece4),
      casa(9.7, 18.9, 3, 0xb09b80, {
        fondo: .45, pinta: [[10.8, 12.4, 1.8, 3, 0xe0d9ca], [12.3, 15.6, 2, 2.95, 0xd9b765]], roturas: [[10, 18.7, .2, 2.7, 26, 0x957f66], [12.4, 18.6, .6, 2.4, 10, 0xc9b79c]], remate: 'pretil', remateColor: 0x6f6257, zoc: piedra(.4, 0x9a8b76),
      }),
      casa(0, 9.7, 4.45, 0xc2ad90, {
        zoc: piedra(.45, 0xa38f77), bandas: [[3.72, .1, 0xa88f72, .16], [3.9, .14, 0xb79c80, .24]], pinta: [[0, 9.7, 3.98, 4.45, 0xb98a70]], lineas: [[0, 9.7, 4.02, 4.42, .1, 0x9a6f58]],
        tejado: { tipo: 'teja', sube: .5, vuelo: .1, color: 0xb08a78, fondo: 5 }, placas: [[.1, 3.3, .45, .22, 0x26406f]], roturas: [[1.5, 7.5, .5, 3.3, 9, 0xb19c80]],
        vanos: [reja(1, 1, 1.15, 1.5, 0x5a4a42, { reja: 0x4a4644 }), reja(5.8, 1.35, 1.1, 1.5, 0x5a4a42, { reja: 0x4a4644, hojas: 3 }), ['puerta', 8.55, 1.05, 2.4, 0x8a5a4c, .25, { hojas: 1 }]],
      }),
    ], { aparcar: [11.5, 27.3, 44, 57.2, 74.4], postes: [18.4, 48.4, 82.4], arboles: [3, 10, 16.2, 34.6, 40.6, 61.2, 70, 79], poda: true, paso: 75.5 })),

  // Camacho al sur de Sucre. Las esquinas se ven desde Sucre; el resto de
  // la cuadra no tiene panorámicas y se estima por el satélite.
  ...cuadra(cam, sucre, mur,
    acera(-1290.55, 1276.05, [
      hito(13.2, 'persianasSuc', 11.1, 0xf1eee6, { lateral: true }),
      casa(0, 5, 3.4, 0x2f4f9a, { fondo: .5, remate: 'pretil', remateColor: 0xb9b4a8, tigos: [[2.7, 1.9, .95, { aro: false, burbujas: 'no' }]] }),
      casa(0, 10.8, 10.4, 0xa8705a, { ladrilloVisto: true, pinta: [[0, 10.8, 0, 10.4, 0xe3bfae, 'ladrillo', 1.9, .92]], bandas: [[3.1, .2, 0xb3a898, .03], [5.9, .2, 0xb3a898, .03], [8.7, .2, 0xb3a898, .03]], vanos: [['cortina', 2.8, 3, 2.5, 0x8d8a84, .1], ['chapa', 7.6, 1.2, 2.4, 0x5a3a34, .1]] }),
      casa(0, 10, 7.2, 0xf0ece2, { zoc: [.6, 0x9a948c], remate: 'pretil', vanos: [['porton', 2.2, 2.7, 2.5, 0x6a6158, .1], ['puerta', 5.6, 1, 2.4, 0x5a3a2e, .1], reja(8.1, 1.6, 1.2, 1.2, 0x4a4a4a), ventana(2.4, 2, 1.3, 4.4, 0x4a4a4a, { hojas: 3 }), ventana(6.9, 2, 1.3, 4.4, 0x4a4a4a, { hojas: 3 })] }),
      predio(31.52, 'cinta', 9.82, 0xcd6d3c, [], { nivelar: true, marco: 0xf3f0e8, ejes: 9, zocalo: 0x8d4b33 }),
    ], { colegio: true, aparcar: [14.6, 28.4, 42.2], postes: [2.2, 36.4, 68.4] }),
  ),

  // Petot al sur de Sucre: el edificio de los cilindros y la torre blanca
  // se ven desde la esquina.
  ...cuadra(pet, sucre, mur,
    acera(-1395.94, 1331.71, [
      hito(10.6, 'esquinaPetotSuc', 5.75, 0xe6dcc6, { lateral: true }),
      hito(11.4, 'cilindrosPet', 18.9, 0xe6e0d0),
      hito(24, 'torreBlancaPet', 38.2, 0xeceae4),
      casa(0, 8, 3.4, 0xe7dcc4, { fondo: .5, zoc: [.5, 0xa99a7e], remate: 'pretil', vanos: [['chapa', 4, 3, 2.7, 0x4c5a3a, .1]] }),
      hito(29.3, 'flancoPostelPet', 9, 0xeae2cc),
    ], { eje: 7.0, colegio: true, arboles: [25, 36, 76.5], poda: true, postes: [6, 44, 79.8], aparcar: [18, 30, 56, 65] }),
    // Retallos de la manzana junto al parque: jardín abierto, sin edificio.
    acera(-1391.97, 1320.38, [hito(12.01, 'jardinPostelPet', .3, 0x7f9455)], { ...sinEje, aparcar: [] }),
    acera(-1389.73, 1319.11, [hito(2.57, 'jardinPostelPet', .3, 0x7f9455)], { ...sinEje, aparcar: [] }),
  ),
]
