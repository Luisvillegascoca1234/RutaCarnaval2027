import { acera, cuadra, predio } from './predios'
import { norte as casa } from './mierPetot'

// Linares entre Bolívar y Murguía, y Murguía entre Linares y Petot: la
// acera oeste que baja de Bolívar al Anglo Americano, las dos del tramo que
// sigue a Sucre y las dos de la calle que llega al parque Postel. Cierran
// la zona las bocacalles de Petot y Camacho y la salida a Washington. Medidas sobre las panorámicas de agosto de 2015 (ver
// fuentes-centro.md). Abscisas desde la izquierda del frente, mirando
// desde la calle; las aceras se listan de norte a sur. La acera este entre
// Bolívar y Sucre la declara transversalesSucre.js.
const cam = 'CAMACHO', sinNombre = 'CALLE SIN NOMBRE', alta = 'MURGUÍA ALTA'
const lin = 'LINARES', bol = 'BOLÍVAR', sucre = 'SUCRE', mur = 'MURGUÍA', pet = 'PETOT'
const propio = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true, sinBajante: true, plainRoof: true, nivelar: true }
const hito = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { ...propio, ...extras })

const caoba = 0x4b2620, hueso = 0xf1eee4
const piedra = (h, c = 0x9a8f7e) => [h, c, 'mamposteria']
const reja = (s, b, h, y0, c = caoba, o = {}) => ['reja', s, b, h, c, y0, o]
const ventana = (s, b, h, y0, c = caoba, o = {}) => ['ventana', s, b, h, c, y0, { tile: 'cortina', ...o }]

export const linaresColegios = [
  ...cuadra(lin, bol, sucre,
    acera(-1443.02, 1130.08, [
      hito(8.3, 'naranjaLin', 9.7, 0xe3a57f, { lateral: true }),
      casa(60.7, 77.8, 7.3, 0xf2f0ea, {}, 'frisoLin'),
      hito(7.4, 'patioLin', 3.1, 0xcfc6b4),
      hito(7.8, 'salmonLin', 6.7, 0xdda27a),
      hito(15, 'labradaLin', 5.1, 0xb39474),
      casa(14, 30.5, 6.75, 0xeadfc0, {
        remate: 'pretil', remateColor: 0xd8cdae, bandas: [[4.75, .1, 0xf3ecd6, .14], [4.9, .16, 0xe4d8b6, .26], [6.1, .08, 0xf3ecd6, .1]], pilastras: [[14.2, .38, 0xf1ead4, .08], [30.35, .3, 0xf1ead4, .08]],
        zocs: [[14, 28, .95, 0x33302e]], lineas: [[14, 28, .15, .95, .22, 0xe6e2d8], [14, 28, .06, .5, .62, 0xe6e2d8, true], [14.3, 28, .5, .95, .47, 0xe6e2d8, true]], medidores: [[27.4, 1.4]], garabatos: [[25.8, 27.4, .7, 0x6f8fb0]],
        vanos: [reja(17.55, 1.05, 2.65, 1, 0x3f2a28, { marco: hueso, ancho: .26, dintel: hueso, cuadros: 4 }), ['puerta', 21.6, .85, 3.3, 0x3f2a28, .5, { mont: .5, marco: hueso, ancho: .28, dintel: hueso, hojas: 1, cuart: 5 }],
          reja(25.6, 1.2, 2.6, 1.15, 0x3f2a28, { marco: hueso, ancho: .26, dintel: hueso, cuadros: 4 }), ['porton', 29.15, 2.15, 3.55, 0x352a2a, .1, { mont: 1, hojas: 4, cuart: 5, marco: hueso, ancho: .24 }]],
      }),
      casa(0, 14, 6.1, 0xeeebe4, {
        tejado: { tipo: 'teja', sube: .9, vuelo: .5, color: 0x8f7565, fascia: [.5, 0x5b2a26] }, zoc: [.95, 0xb0a18c, 'piedra'], bandas: [[5.45, .2, 0x6b332d, .12]], garabatos: [[.2, 2.6, 1.7, 0x3b3c3e], [8.7, 9.6, 1.3, 0x3a3a3c], [11, 12.9, 1.3, 0x3a3a3c]],
        placas: [[13.35, 3.4, .28, .7, 0x3f7a55], [12.6, 2.65, .42, .16, 0x55504a]],
        vanos: [reja(4.3, .75, 2.05, 2, 0x4a2c28), reja(8.95, 1, 2, 2, 0x4a2c28), ['espiga', 6.35, 2.5, 2.35, 0x6d4636, .1, { hojas: 2, aviso: true }], ['puerta', 13.5, .95, 2.85, 0x5a2b24, .1, { hojas: 1, cuart: 4 }]],
      }),
    ], { aparcar: [24.1, 46.4, 60.3], postes: [2.4, 61, 84], arboles: [15.2, 83.2], poda: true }),
    // Ochava de la casa naranja en la esquina de Bolívar.
    acera(-1443.43, 1128.65, [hito(1.49, 'ochavaNaranjaLin', 7.2, 0xe3a57f)], { sinEje: true, aparcar: [] })),
  ...cuadra(lin, sucre, mur,
    // Acera oeste: la casona gris, la escuela y los edificios de renta.
    acera(-1472.24, 1222.29, [
      casa(73.4, 95.1, 7.6, 0xa8a196, {
        zoc: piedra(.95, 0x8f8778), remate: 'pretil', remateColor: 0x8d7c62, bandas: [[5.55, .1, 0xd9d3c4, .12], [6.05, .16, 0x9c8a68, .22], [6.3, .3, 0xa8946f, .42], [6.55, .12, 0x87755a, .5]],
        pinta: [[73.8, 74.2, 6.7, 7.5, 0xd9d0b8], [76.1, 76.55, 6.7, 7.5, 0xd9d0b8], [78.9, 79.35, 6.7, 7.5, 0xd9d0b8], [81.7, 82.15, 6.7, 7.5, 0xd9d0b8], [84.5, 84.95, 6.7, 7.5, 0xd9d0b8], [87.3, 87.75, 6.7, 7.5, 0xd9d0b8], [90.1, 90.55, 6.7, 7.5, 0xd9d0b8], [93, 93.45, 6.7, 7.5, 0xd9d0b8]],
        bajantes: [[77.9, 3, 5.6, 0x9a5d50], [81.1, 3, 5.6, 0x9a5d50], [84.2, 3, 5.6, 0x9a5d50]], garabatos: [[76.3, 78.2, 1.5, 0x35393f], [82.4, 84.4, 1.4, 0xd9dde0], [80.6, 81.4, 2.4, 0xb8544a]], manchas: [[74.8, 5.1, 1.3, .8, 0x6d675e]],
        vanos: [reja(75.4, .75, 1.7, 2.2, 0x7a3a36, { marco: hueso, ancho: .36, poyo: hueso, reja: 0x5a4a46 }), ['balconera', 79.5, 1.2, 2.65, 0x8a3b3a, 1, { marco: hueso, ancho: .36 }], ['balconera', 85.7, 1.2, 2.65, 0x8a3b3a, 1, { marco: hueso, ancho: .36 }], ['balconera', 91.6, 1.2, 2.65, 0x8a3b3a, 1, { marco: hueso, ancho: .36 }]],
      }),
      hito(13, 'escuelaLin', 8.2, 0xeae4d2),
      hito(5.4, 'rejaAzulLin', 2.45, 0x2c62a8),
      hito(14.3, 'curvaEscuelaLin', 5, 0xe3b98c),
      hito(8.4, 'veterinariaLin', 11.9, 0x9d958b),
      hito(8.1, 'arcosLin', 11.6, 0x9c948a),
      hito(10, 'filetesLin', 11.7, 0xf0ede6),
      hito(14.2, 'miradorAzulLin', 5.1, 0xe9dfc4),
    ], { aparcar: [27.4, 54.6, 66.2, 80.7], postes: [6.6, 90.4], arboles: [9.4, 24.6, 32.3, 41.2, 45.4, 49.8], poda: true }),
    // Acera este: el chalé de ladrillo, la quinta de las dos portadas y las
    // casas gemelas.
    acera(-1489.75, 1308.99, [
      hito(15.5, 'hastialLin', 6, 0x9d6354),
      hito(13.6, 'lajaLin', 7.3, 0xa08c7c),
      casa(29.1, 39.2, 6, 0xeadfc6, {
        remate: 'losa', remateColor: 0xb98d72, pinta: [[29.1, 39.2, .05, 2.6, 0xc99a86], [31, 36.4, 2.65, 3.7, 0xe3e0d8]], bandas: [[2.65, .14, 0xe9e4d6, .2]],
        vanos: [['puerta', 33, .95, 2, 0x4a2226, 3.72, { hojas: 1 }], ventana(37, 1.6, 1.1, 3.95, 0x4a2c28, { hojas: 3 }), reja(33.1, 1.6, 1.3, .95, 0x4a2c28, { hojas: 3 }), ['puerta', 30.4, .95, 2.35, caoba, .1, {}], ['porton', 37.2, 2.4, 2.35, 0x5a3a34, .1, {}]],
      }),
      hito(20.4, 'quintaLin', 5.4, 0xf1efe8),
      hito(7.5, 'cocheraLin', 2.6, 0xc9ad82),
      hito(15.7, 'parejaLin', 6.1, 0xe7dcc6),
      casa(82.8, 88.1, 6, 0xbfb6a8, {
        remate: 'pretil', remateColor: 0xcfc6b8, roturas: [[83, 88, .4, 5.4, 16, 0xa89e90]], zoc: piedra(.5, 0x9a9184), garabatos: [[83.1, 83.9, 1, 0x4a86b8]],
        vanos: [['puerta', 84.7, 1, 2.25, 0x3f2c2a, .1, { hojas: 1 }], reja(87, .9, 1.2, 1.6, 0x4a3a34)],
      }),
    ], { aparcar: [5.8, 19.6, 63.4, 78.4], postes: [.6, 85.8], arboles: [21.2, 26.2, 31.4, 35.2, 47.4], poda: true })),
  ...cuadra(mur, lin, pet,
    // Acera norte: la casa de adobe de la esquina, su tapia y los chalés.
    acera(-1405.18, 1329.24, [
      hito(37.1, 'adobeMgu', 5.8, 0xa98c6d),
      hito(10.3, 'ocreMgu', 5.3, 0xddaa55),
      hito(2.8, 'rampaMgu', 2, 0xe9e9e6),
      hito(10.8, 'terracotaMgu', 5.4, 0xead6b0),
      hito(6, 'espigaMgu', 3.2, 0x9b968c),
      hito(15.2, 'hastialMgu', 5.1, 0xdcc6a6),
      hito(4.8, 'postesMgu', 2.9, 0x9b968c),
    ], { aparcar: [44.4, 57.6, 71.5], postes: [1, 64.2], arboles: [75.4, 80.6] }),
    // Acera sur: muros de jardín con las casas retiradas detrás.
    acera(-1493.09, 1319.09, [
      hito(20.7, 'curvaMgu', 2.7, 0x9d9890),
      hito(8, 'oxidoMgu', 2.6, 0xb3a894),
      hito(7.6, 'salmonMgu', 2.2, 0xf0ede4),
      hito(16.2, 'pizarraMgu', 2.7, 0x30363a),
      hito(18, 'rosaMgu', 3.4, 0xbe5f5c),
      hito(16.6, 'saucesMgu', 3.2, 0xa1735c),
    ], { aparcar: [80.2], postes: [26, 59.4], arboles: [51.4, 69.4, 73.3, 78, 82.2] })),

  // Petot, acera oeste entre Sucre y Murguía. La esquina de Sucre, la casa
  // de las buhardillas y el muro de Murguía salen en las panorámicas de los
  // cruces; el centro se estima por las cubiertas del satélite.
  ...cuadra(pet, sucre, mur,
    acera(-1379.89, 1249.62, [
      hito(13, 'adobePetotMgu', 4.3, 0xd6c7a9),
      casa(0, 14.5, 6.6, 0xd9b98a, {
        zoc: piedra(.7, 0x9c8a74), remate: 'pretil', remateColor: 0xb09a7c, bandas: [[3.2, .14, 0xe9dcc0, .1]], garabatos: [[1.2, 3, 1.3, 0x2f7f9c]],
        vanos: [ventana(2.4, 1.7, 1.3, 4.1), ventana(6.6, 1.7, 1.3, 4.1), ventana(11, 1.7, 1.3, 4.1), ['porton', 3, 2.6, 2.5, 0x5b3b2e, .1, {}], ['puerta', 7, 1, 2.4, caoba, .1, {}], reja(11, 1.8, 1.3, 1.1)],
      }),
      casa(0, 18, 9.4, 0xdcd8ce, {
        zoc: [.6, 0x8c877c], remate: 'losa', remateColor: 0xb7b2a6, bandas: [[3, .18, 0xc4bfb2, .18], [6, .18, 0xc4bfb2, .18]], tanques: [[13.4, -2.4, 9.6]],
        vanos: [...[2.5, 6.8, 11.2, 15.5].flatMap((s) => [ventana(s, 2, 1.4, 3.9, 0x4a4643, { hojas: 3 }), ventana(s, 2, 1.4, 6.9, 0x4a4643, { hojas: 3 })]), ['porton', 3.2, 2.8, 2.5, 0x54504a, .1, {}], ['cortina', 8, 2.4, 2.4, 0x8d9294, .1, {}], ['puerta', 11.4, 1, 2.4, 0x54342a, .1, {}], reja(15, 1.8, 1.3, 1.1, 0x4a4643)],
      }),
      casa(0, 16.6, 9.2, 0xb98a72, {
        pinta: [[0, 16.6, 2.95, 9, 0xb27a62]], remate: 'pretil', remateColor: 0xe4ddd0, bandas: [[2.9, .2, 0xe4ddd0, .2], [5.9, .2, 0xe4ddd0, .14]], pilastras: [[.3, .3, 0xe4ddd0, .12], [5.6, .3, 0xe4ddd0, .12], [11, .3, 0xe4ddd0, .12], [16.3, .3, 0xe4ddd0, .12]],
        vanos: [...[2.9, 8.3, 13.7].flatMap((s) => [ventana(s, 2, 1.4, 3.8, 0x5a3a30, { hojas: 3 }), ventana(s, 2, 1.4, 6.8, 0x5a3a30, { hojas: 3 })]), ['porton', 2.9, 2.9, 2.45, 0x7d3f34, .1, {}], ['puerta', 8.3, 1.1, 2.4, 0x5a332c, .1, {}], ['porton', 13.7, 2.9, 2.45, 0x7d3f34, .1, {}]],
      }),
      hito(11.6, 'almenasPetotMgu', 8.9, 0xefebe2),
      hito(9.84, 'postesMgu', 2.9, 0x9b968c, { lateral: true }),
    ], { sinEje: true, arboles: [6, 11, 21, 34, 46, 57, 66, 74], poda: true })),
  ...cuadra(pet, mur, alta,
    acera(-1408.4, 1339.37, [
      hito(22, 'saucesMgu', 3.2, 0xa1735c),
      casa(0, 13, 6.2, 0xdccfb4, { tejado: { tipo: 'chapa', sube: .8, vuelo: .4, color: 0x9a8a78 }, zoc: piedra(.8), vanos: [ventana(3, 1.6, 1.2, 3.9), ventana(9.6, 1.6, 1.2, 3.9), reja(3, 1.6, 1.2, 1.2), ['puerta', 6.3, 1, 2.3, caoba, .1, {}], ['porton', 10, 2.5, 2.4, 0x5b3b2e, .1, {}]] }),
      casa(0, 9.7, 3.1, 0xb9a488, { remate: 'pretil', remateColor: 0xa08c72, vanos: [['porton', 5, 2.8, 2.4, 0x5d6a5a, .1, {}]] }),
      casa(0, 20, 12.2, 0xe9e6de, { remate: 'losa', remateColor: 0xc9c5ba, bandas: [[3, .18, 0xcfcabe, .2], [6, .18, 0xcfcabe, .2], [9, .18, 0xcfcabe, .2]], vanos: [...[2.6, 7.6, 12.4, 17.4].flatMap((s) => [3.9, 6.9, 9.9].map((y) => ventana(s, 2.2, 1.4, y, 0x5b5f60, { hojas: 3 }))), ['porton', 4, 3, 2.5, 0x5b5f60, .1, {}], ['puerta', 10, 1.2, 2.4, 0x3f3a36, .1, {}], ['cortina', 15.6, 2.8, 2.4, 0x9aa0a2, .1, {}]] }),
      casa(0, 20, 5.8, 0xcaa58c, { zoc: piedra(.7), remate: 'pretil', remateColor: 0xb18f78, vanos: [ventana(4, 1.6, 1.2, 3.7), ventana(10, 1.6, 1.2, 3.7), ventana(16, 1.6, 1.2, 3.7), reja(4, 1.6, 1.2, 1.1), ['puerta', 9.6, 1, 2.3, caoba, .1, {}], ['porton', 15.6, 2.6, 2.4, 0x6b4634, .1, {}]] }),
    ], { sinEje: true, aparcar: [8, 20, 33, 47, 61], postes: [28, 70], arboles: [3.4, 13, 24.5, 38, 52] }),
    acera(-1426.08, 1426.43, [
      hito(23, 'calaminaPetotMgu', 2.8, 0x8f979b),
      casa(0, 16, 3, 0xb08d72, { remate: 'pretil', remateColor: 0x9a7a62, roturas: [[1, 15, .4, 2.6, 14, 0xa07e65]], vanos: [['porton', 8, 2.8, 2.4, 0x5f6b70, .1, {}]] }),
      casa(0, 17.8, 9.2, 0xe6e2d8, { remate: 'losa', remateColor: 0xc4bfb2, bandas: [[3, .18, 0xcfc9bb, .2], [6, .18, 0xcfc9bb, .2]], vanos: [...[2.8, 8.9, 15].flatMap((s) => [ventana(s, 2.2, 1.4, 3.9, 0x4f4a46, { hojas: 3 }), ventana(s, 2.2, 1.4, 6.9, 0x4f4a46, { hojas: 3 })]), ['cortina', 3, 2.8, 2.4, 0x9aa0a2, .1, {}], ['puerta', 8.9, 1.1, 2.4, 0x54342a, .1, {}], ['porton', 14.6, 2.9, 2.45, 0x5d4a3e, .1, {}]] }),
      casa(0, 15, 6, 0xd3b48e, { tejado: { tipo: 'chapa', sube: .7, vuelo: .4, color: 0x8f8f8a }, vanos: [ventana(4, 1.6, 1.2, 3.8), ventana(11, 1.6, 1.2, 3.8), reja(4, 1.6, 1.2, 1.1), ['puerta', 7.6, 1, 2.3, caoba, .1, {}], ['porton', 11.4, 2.6, 2.4, 0x6b4634, .1, {}]] }),
      casa(0, 17, 4.4, 0xc9b79b, { tejado: { tipo: 'teja', sube: .9, vuelo: .4 }, zoc: piedra(.7), vanos: [reja(3, 1, 1.7, 1.1), ['puerta', 6.4, 1, 2.3, caoba, .1, {}], reja(10, 1, 1.7, 1.1), ['porton', 14, 2.5, 2.4, 0x5b3b2e, .1, {}]] }),
    ], { sinEje: true, aparcar: [6, 13, 27, 40, 54], postes: [17, 60], arboles: [2.4, 10.4, 30, 46] })),

  // Linares al sur de Murguía: el muro y la casa blanca que doblan la
  // esquina, y enfrente la ladera baldía con los bloques de departamentos.
  ...cuadra(lin, mur, alta,
    acera(-1510.42, 1371.48, [
      hito(17, 'flancoMgu', 2.7, 0x9d9890),
      casa(0, 13.2, 6.2, 0xcfa193, { remate: 'losa', remateColor: 0xb98d82, zoc: piedra(.7), vanos: [ventana(3, 1.7, 1.3, 3.9), ventana(9.8, 1.7, 1.3, 3.9), reja(3, 1.7, 1.2, 1.2), ['puerta', 6.4, 1, 2.3, caoba, .1, {}], ['porton', 10, 2.6, 2.4, 0x5b3b2e, .1, {}]] }),
      casa(0, 12, 5.8, 0xd8b06f, { tejado: { tipo: 'teja', sube: .9, vuelo: .4 }, vanos: [ventana(3, 1.6, 1.2, 3.6), ventana(9, 1.6, 1.2, 3.6), reja(3, 1.6, 1.2, 1.1), ['puerta', 6, 1, 2.3, caoba, .1, {}], ['porton', 9.4, 2.5, 2.4, 0x6b4634, .1, {}]] }),
      casa(0, 13, 8.6, 0xb98a76, { remate: 'losa', remateColor: 0xb7b2a6, bandas: [[2.9, .18, 0xb7b2a6, .16], [5.7, .18, 0xb7b2a6, .16]], vanos: [...[3, 9.8].flatMap((s) => [ventana(s, 2, 1.3, 3.7, 0x4a4643, { hojas: 3 }), ventana(s, 2, 1.3, 6.5, 0x4a4643, { hojas: 3 })]), ['porton', 3.4, 2.8, 2.4, 0x5d6a6e, .1, {}], ['puerta', 8, 1, 2.3, 0x54342a, .1, {}]] }),
    ], { sinEje: true, arboles: [9, 20, 31], postes: [15, 45] }),
    acera(-1505.44, 1322.65, [hito(44.04, 'laderaMgu', 1, 0xb39d78)], { sinEje: true, postes: [9], arboles: [] })),
  ...cuadra(sinNombre, 'BAPTISTA', lin,
    acera(-1558.89, 1305.08, [hito(37, 'condominioMgu', 14.4, 0xe4e2dc), hito(19.26, 'laderaMgu', 1, 0xb39d78)], { sinEje: true })),

  // Camacho, acera este entre Sucre y Murguía: la casa blanca de Sucre, los
  // edificios de renta y la casa de teja de Murguía, vistos en escorzo desde
  // los dos cruces.
  ...cuadra(cam, sucre, mur,
    acera(-1305.57, 1358.38, [
      hito(25.4, 'blancaCam', 5.9, 0xf0ede4),
      casa(0, 9, 9.2, 0xd2bfa0, {
        tejado: { tipo: 'chapa', sube: .8, vuelo: .3, color: 0xa08878 }, bandas: [[2.95, .16, 0xb9a688, .14], [5.95, .14, 0xb9a688, .1]], zoc: [.6, 0x8f7a66],
        vanos: [...[2.4, 6.6].flatMap((s) => [ventana(s, 1.7, 1.5, 3.8, 0x7a5a44), ventana(s, 1.7, 1.5, 6.7, 0x7a5a44)]), ['cortina', 2.6, 2.6, 2.4, 0x8d7466, .1, {}], ['puerta', 6.8, 1.1, 2.4, 0x54342a, .1, {}]],
      }),
      hito(12.4, 'rosadaCam', 11.2, 0xefe6dc),
      casa(0, 10, 7.2, 0xd9c8a6, {
        remate: 'cornisa', remateColor: 0xb9867a, bandas: [[3.1, .2, 0xb9867a, .24], [6.2, .16, 0xb9867a, .2]], garabatos: [[.5, 1.5, 1.4, 0x3a3b3e]],
        vanos: [...[1.9, 5, 8.1].map((s) => ventana(s, 1.5, 1.7, 3.9, 0x6b4a3a)), ['porton', 3, 3.4, 2.6, 0x8a3330, .1, {}], ['cortina', 7.7, 2.6, 2.5, 0x8a3330, .1, {}]],
      }),
      casa(0, 8, 5.9, 'cal', { zoc: piedra(.7), remate: 'pretil', remateColor: 0xd9d3c4, vanos: [ventana(2.2, 1.4, 1.2, 3.7), ventana(5.8, 1.4, 1.2, 3.7), ['puerta', 2, 1, 2.3, caoba, .1, {}], ['tienda', 5.6, 2.2, 2.4, 0x4a5d6a, .1, {}]] }),
      casa(0, 7.2, 4.8, 0xa9d4c0, {
        zoc: piedra(.6, 0x8a9a90), remate: 'cornisa', remateColor: 0xdfe9de, manchas: [[2.6, 2.2, 1.6, 1.4, 0x9cc4b1]],
        vanos: [['puerta', 5.4, 1, 2.7, 0x5a4a3c, .1, { mont: .4, marco: 0xe4ece2, ancho: .2 }], reja(2, 1, 1.8, 1.2, 0x5a4a3c, { marco: 0xe4ece2, ancho: .18 })],
      }),
      casa(0, 3.6, 6.5, 0xd9b9ae, { remate: 'pretil', remateColor: 0xe9e4da, pinta: [[0, 3.6, 3.1, 6.4, 0xe6dfd4]], textos: [], vanos: [ventana(1.8, 2, 1.4, 4, 0x6b4a40, { hojas: 3 }), ['tienda', 1.8, 2.4, 2.5, 0xa83a34, .1, {}]] }),
      hito(7.6, 'verdeCam', 4.1, 0xf0efec),
    ], { aparcar: [9.5, 20, 31, 44, 57, 70], postes: [3.4, 41.6, 80.2] })),

  // Murguía entre Camacho y Washington.
  ...cuadra(mur, cam, 'WASHINGTON',
    acera(-1226.14, 1382.84, [
      hito(7.6, 'muralMge', 4.4, 0xe6dfcc),
      casa(7.6, 17.5, 4.75, 0xe4cf9f, {
        zoc: [.35, 0x9a917f, 'piedra'], remate: 'pretil', remateColor: 0xcdb888, bandas: [[3.85, .14, 0xf0ead8, .12]], pilastras: [[7.75, .24, 0xf0ead8, .1]], medidores: [[11.8, 1.8]], manchas: [[14.8, 3, 1.4, 1, 0xd2ba88]],
        vanos: [reja(9.55, 1, 1.85, .4, 0xdedccf), ['puerta', 12.9, 1.3, 2.35, 0xe6e4dc, .1, {}], reja(15.85, 1.05, 1.75, .75, 0xdedccf)],
      }),
      casa(17.5, 28.8, 7.2, 0xd9c096, {
        zoc: piedra(.35, 0xa79c88), pinta: [[17.5, 28.8, 4.75, 7.15, 0xece9e0]], remate: 'pretil', remateColor: 0xd9d3c4, bandas: [[4, .1, 0xefe9d8, .1], [4.6, .12, 0xcdb58a, .16]], pilastras: [[17.65, .24, 0xf0ead8, .1]], roturas: [[20.5, 26, 5.4, 6.8, 9, 0xb59a86]], medidores: [[24.1, 1]], garabatos: [[21.5, 22.1, 1.4, 0x2f3034], [25, 26, 1.5, 0x4a86a8]],
        vanos: [reja(19.95, 1.1, 1.85, .65, 0xcfccbd), ['puerta', 23, 1.35, 2.5, 0xc9d3d6, .15, {}], reja(25.95, 1.1, 1.85, .9, 0xcfccbd)],
      }),
      hito(8.9, 'rentaMge', 9.6, 0xf0ede4),
      hito(4.3, 'ladrilloMge', 8.9, 0xa5705c),
      hito(4.7, 'pulpoMge', 2.95, 0x8a938f),
      hito(3.7, 'espigaMge', 3.3, 0xd9d4c8),
      hito(7.4, 'duraznoMge', 6.2, 0xefbd92),
      hito(6.9, 'setoMge', 3.4, 0xefb27c),
      hito(8.4, 'tablasMge', 6.4, 0xd9bd78),
      hito(9.91, 'porcheMge', 5.4, 0xd9bd78),
    ], { aparcar: [13, 32, 60, 74.5, 81], postes: [2.5, 46.7], arboles: [] }),
    // Acera sur, de Camacho hacia Washington.
    acera(-1308.9, 1368.44, [
      hito(9.2, 'esquinaMge', 6.6, 0xe9ba94),
      hito(2.9, 'calaminaMge', 2.55, 0x8f979b),
      hito(14.4, 'aletasMge', 10.8, 0xf0ede4),
      hito(9.5, 'crujiasMge', 7.8, 0xf0ede4),
      hito(11.7, 'verdeMge', 5.9, 0x4a9c88),
      hito(16.1, 'palmerasMge', 4, 0xe9e6de),
      hito(18.86, 'rosaJardinMge', 2, 0xdb8088),
    ], { aparcar: [18, 37, 47, 56, 66, 76], postes: [9.6, 52], arboles: [] })),

  // Bocacalles al sur de Murguía: el arranque se ve desde el cruce; más
  // arriba, casas estimadas por las cubiertas.
  ...cuadra('WASHINGTON', mur, alta,
    acera(-1229.9, 1392.77, [
      hito(19, 'rojoWas', 3.7, 0xdb8088),
      hito(11, 'grisWas', 4, 0xb5a995),
      casa(0, 6.4, 6.4, 0xe3cf98, { remate: 'pretil', remateColor: 0xc9b47d, zoc: [.45, 0x7d5a50], vanos: [ventana(2.4, 1.6, 1.2, 3.9), ['porton', 3.6, 2.6, 2.5, 0x4e3428, .1, {}]] }),
      hito(8.88, 'iglesiaNorteMgS', 3, 0xefece4, { tramoJunin: [0, 12.8] }),
    ], { aparcar: [14, 24], postes: [9, 31], arboles: [] })),
  ...cuadra(cam, mur, alta,
    acera(-1336.83, 1449, [
      hito(9, 'flancoEsquinaMge', 6.6, 0xe9ba94),
      casa(0, 14, 6.2, 'cal', { remate: 'pretil', remateColor: 0xd9d3c4, vanos: [ventana(3, 1.6, 1.2, 3.8), ventana(7.4, 1.6, 1.2, 3.8), ventana(11.4, 1.6, 1.2, 3.8), ['puerta', 6, 1, 2.3, caoba, .1, {}], ['porton', 11, 2.6, 2.4, 0x5b3b2e, .1, {}], reja(2.6, 1.6, 1.2, 1.1)] }),
      casa(0, 18, 4.3, 0xc7a27f, { tejado: { tipo: 'teja', sube: 1, vuelo: .4 }, zoc: piedra(.6), vanos: [reja(3, 1, 1.6, 1.1), ['puerta', 6.4, 1, 2.3, caoba, .1, {}], reja(10, 1, 1.6, 1.1), ['porton', 15, 2.6, 2.4, 0x5b3b2e, .1, {}]] }),
      casa(0, 14, 8.8, 0xb58c78, { remate: 'losa', remateColor: 0xb7b2a6, bandas: [[2.9, .18, 0xb7b2a6, .16], [5.8, .18, 0xb7b2a6, .16]], vanos: [...[3, 7, 11].flatMap((s) => [ventana(s, 1.8, 1.3, 3.7, 0x4a4643), ventana(s, 1.8, 1.3, 6.6, 0x4a4643)]), ['cortina', 3, 2.6, 2.4, 0x9aa0a2, .1, {}], ['puerta', 7, 1, 2.3, 0x54342a, .1, {}], ['porton', 11, 2.6, 2.4, 0x5d6a6e, .1, {}]] }),
      casa(0, 14, 5.9, 0xdcc6a0, { tejado: { tipo: 'chapa', sube: .7, vuelo: .4, color: 0x8f8f8a }, vanos: [ventana(3, 1.6, 1.2, 3.6), ventana(10.4, 1.6, 1.2, 3.6), reja(3, 1.6, 1.2, 1.1), ['puerta', 6.8, 1, 2.3, caoba, .1, {}], ['porton', 10.6, 2.6, 2.4, 0x6b4634, .1, {}]] }),
      casa(0, 16.26, 4.4, 0xd3c3a8, { tejado: { tipo: 'teja', sube: 1, vuelo: .4 }, vanos: [reja(3, 1, 1.6, 1.1), ['puerta', 7, 1, 2.3, caoba, .1, {}], reja(12, 1, 1.6, 1.1)] }),
    ], { aparcar: [14, 28, 46, 63], postes: [20, 55], arboles: [] }),
    acera(-1319.06, 1365.38, [
      casa(0, 24, 4.4, 0xb0906e, {
        tejado: { tipo: 'teja', sube: 1.2, vuelo: .45, color: 0xa98a72 }, zoc: piedra(.6, 0x8f8270), roturas: [[2, 22, .7, 4, 22, 0x9a7a5c]], bandas: [[3.9, .1, 0xc4a988, .12]],
        vanos: [reja(20.6, 1.6, 1.3, 1.6, 0x4a3a32), ['puerta', 16.8, 1, 2.3, caoba, .1, {}], reja(12, 1, 1.6, 1.2, 0x4a3a32), ['porton', 5, 2.6, 2.4, 0x5b3b2e, .1, {}]],
      }),
      casa(0, 14, 6.3, 0xe6e0d2, { remate: 'pretil', remateColor: 0xcfc8b8, vanos: [ventana(3, 1.6, 1.2, 3.8), ventana(10.6, 1.6, 1.2, 3.8), reja(3, 1.6, 1.2, 1.1), ['puerta', 6.8, 1, 2.3, caoba, .1, {}], ['porton', 10.8, 2.6, 2.4, 0x5b3b2e, .1, {}]] }),
      casa(0, 13, 3.2, 0xa7755f, { remate: 'pretil', remateColor: 0x8f6552, vanos: [['porton', 6.4, 2.8, 2.4, 0x5f6b70, .1, {}]] }),
      casa(0, 17, 6.2, 0xd6b79a, { tejado: { tipo: 'chapa', sube: .7, vuelo: .4, color: 0x9a8a78 }, vanos: [ventana(3, 1.6, 1.2, 3.8), ventana(8.5, 1.6, 1.2, 3.8), ventana(14, 1.6, 1.2, 3.8), reja(3, 1.6, 1.2, 1.1), ['puerta', 8.5, 1, 2.3, caoba, .1, {}], ['porton', 13.6, 2.6, 2.4, 0x6b4634, .1, {}]] }),
      casa(0, 16.82, 4.3, 0xcdb594, { tejado: { tipo: 'teja', sube: 1, vuelo: .4 }, vanos: [reja(3.4, 1, 1.6, 1.1), ['puerta', 7.6, 1, 2.3, caoba, .1, {}], reja(12.8, 1, 1.6, 1.1)] }),
    ], { aparcar: [30, 48, 66], postes: [1.5, 40], arboles: [] })),
]
