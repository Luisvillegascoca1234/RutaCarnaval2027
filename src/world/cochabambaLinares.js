// Cochabamba entre Petot y Linares, y Linares entre Cochabamba y Ayacucho.
import { acera, cuadra } from './predios'
import { casa } from './juninMercado'

// Medidas sobre panorámicas de julio de 2015 rectificadas en el plano de cada
// muro (ver fuentes-centro.md). s va de izquierda a derecha mirando desde la
// calle: Linares en la acera norte de Cochabamba, Petot en la sur, Cochabamba
// en la acera este de Linares y Ayacucho en la oeste. Al norte de Cochabamba y
// al oeste de Linares sólo están vistos los primeros metros; lo demás se estima.
const cocha = 'COCHABAMBA', petot = 'PETOT', linares = 'LINARES', ayacucho = 'AYACUCHO', caro = 'CARO', baptista = 'BAPTISTA'
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
const techada = { customRoof: true, sinPlaca: true }
const lisa = { sinPlaca: true }
const pardo = 0x5a4034, granate = 0x6b3431, hueso = 0xeeece4
const chapa = (sube, vuelo, color) => ({ tipo: 'chapa', sube, vuelo, color })
const reja = (s, b, y0, h, c = pardo, o = {}) => ['reja', s, b, h, c, y0, o]
const ventana = (s, b, y0, h, c = pardo, o = {}) => ['ventana', s, b, h, c, y0, o]
const puerta = (s, b, h, c = pardo, o = {}) => ['puerta', s, b, h, c, .1, o]
const cortina = (s, b, h, c = 0xa9acaa) => ['cortina', s, b, h, c, .1, {}]
// Vivienda sobria para los frentes sin fotografía cercana.
const estimada = (s0, s1, alto, color, vanos, o = {}) => casa(s0, s1, alto, color, { ...techada, tejado: chapa(.9, .25, 0x9b9088), zoc: [.6, 0x9b968b], vanos, ...o })

export const cochabambaLinares = [
  ...cuadra(cocha, linares, petot,
    acera(-1224.58, 766.08, [
      casa(0, 13.2, 14.7, 0x2b4a58, libre, 'cristalCoL'),
      casa(13.2, 22.2, 12.1, 0xe2c896, lisa, 'orladasCoL'),
      casa(22.2, 29.2, 16.9, 0xe6d3a4, lisa, 'mestizoCoL'),
      casa(29.2, 37.7, 7, 0xa39a84, lisa, 'bloqueCoL'),
      casa(37.7, 42, 16.9, 0xe3cf9f, lisa, 'rojiblancoCoL'),
      casa(42, 46.4, 8, 0xb0674f, lisa, 'galeriaObraCoL'),
      casa(46.4, 53.5, 15.6, 0xb0674f, lisa, 'azuladoCoL'),
      casa(53.5, 67.5, 14.4, 0x8b8478, lisa, 'obraCurvaCoL'),
      casa(67.5, 85.95, 13, 0xd98a48, lisa, 'coliseumCoL'),
    ], { aparcar: [16, 36, 72], postes: [38, 69], arboles: [] }),
    acera(-1311.68, 746.55, [
      casa(75, 88.9, 5.4, hueso, techada, 'esquinaBlancaCoL'),
      casa(70.8, 75, 5.5, 0xdfe0da, techada, 'galeriaBlancaCoL'),
      casa(66.2, 70.8, 14.2, 0xb0674f, { ...lisa, ladrilloVisto: true }, 'rojoAltoCoL'),
      casa(60.6, 66.2, 12, 0xb0674f, { ...lisa, ladrilloVisto: true }, 'amarilloAltoCoL'),
      casa(49.6, 60.6, 5, 0xe9e4d6, techada, 'cornisaTejaCoL'),
      casa(44.8, 49.6, 5.3, 0xe2d6c6, lisa, 'tresVanosCoL'),
      casa(35.6, 44.8, 5.4, 0xdcb39c, libre, 'rosaRejasCoL'),
      casa(20.2, 35.6, 5.4, 0xcfc3b2, lisa, 'pretilRosaCoL'),
      casa(3, 20.2, 5.5, 0xb7bfb2, lisa, 'verdegrisCoL'),
    ], { aparcar: [27], postes: [30, 63], arboles: [51] })),
  ...cuadra(linares, cocha, ayacucho,
    acera(-1320.2, 795.24, [
      casa(0, 15.9, 3.7, hueso, techada, 'techoRojoCoL'),
      casa(15.9, 25.7, 5.1, 0xe9e8e3, lisa, 'tiendaBlancaCoL'),
      casa(25.7, 34.2, 6, 0xe3e1da, techada, 'listonesCoL'),
      casa(34.2, 41.4, 17, 0xe9d9b0, lisa, 'cilindroCoL'),
      casa(41.4, 46.9, 4.5, 0xe3ebe8, lisa, 'miradorVerdeCoL'),
      casa(46.9, 49.43, 6.4, 0xb5d3d0, { ...techada, zoc: [.5, 0x9a8a78], pinta: [[46.9, 49.43, 3.3, 6.4, 0x9a968c]], bandas: [[2.75, .13, 0x4f8a78, .04]], vanos: [reja(48.1, 1.4, .55, 1.4, 0x2f5a4a, { reja: hueso })], tejado: chapa(.5, .3, 0x6b5a50) }),
    ], { aparcar: [22, 44], postes: [32.8], arboles: [] }),
    acera(-1335.34, 828.01, [
      casa(0, 5.7, 5.9, 0xb5d3d0, techada, 'aguamarinaCoL'),
      casa(5.7, 13.3, 7.4, 0xeae4d2, techada, 'patioBlancoCoL'),
      casa(13.3, 20.5, 15.4, 0xb0674f, techada, 'vuelosLadrilloCoL'),
      casa(20.5, 36.1, 13.4, 0x6f6c68, libre, 'marcosBlancosCoL'),
    ], { aparcar: [8], postes: [2], arboles: [] }),
    acera(-1330.37, 791.99, [
      casa(23, 35.72, 18.8, 0xc9b69a, lisa, 'espejoCoL'),
      casa(18, 23, 17.1, 0xeceef0, lisa, 'azulBlancoCoL'),
      casa(9, 18, 16.1, 0xcdb694, lisa, 'bronceCoL'),
      casa(0, 9, 8.4, 0xe6dcc6, lisa, 'mirandaCoL'),
    ], { aparcar: [20], postes: [], arboles: [] }),
    acera(-1321.84, 742.9, [
      casa(33.3, 49.86, 3.5, 0x8f8a80, libre, 'muralAzulCoL'),
      casa(18.7, 33.3, 18.8, 0xcf7a5a, lisa, 'salmonAltoCoL'),
      casa(5.8, 18.7, 9.2, 0xe0c79a, lisa, 'basamentoCoL'),
      casa(0, 5.8, 18.8, 0xc9b69a, lisa, 'espejoNorteCoL'),
    ], { aparcar: [30], postes: [], arboles: [] })),
  // Calle alta de Linares hacia Caro.
  ...cuadra(linares, caro, cocha,
    acera(-1309.77, 735.98, [
      estimada(0, 15, 5.2, 0xd6cdb8, [reja(3, 1.3, 1.1, 1.2), puerta(6, 1, 2.2), reja(9.4, 1.3, 1.1, 1.2), puerta(12.6, 1.6, 2.4, granate)]),
      estimada(15, 27, 7.4, 0xc58a6a, [ventana(17.6, 1.5, 4.4, 1.3), ventana(21, 1.5, 4.4, 1.3), ventana(24.4, 1.5, 4.4, 1.3), cortina(18, 2.2, 2.5), puerta(21.4, 1, 2.2), reja(24.6, 1.4, 1.1, 1.2)]),
      estimada(27, 40, 4.6, 0xb9a88c, [reja(29.8, 1.2, 1.1, 1.2), puerta(33, 1, 2.2, granate), reja(36.6, 1.2, 1.1, 1.2)]),
      estimada(40, 54, 7.8, 0xdad2c2, [ventana(42.6, 1.5, 4.6, 1.3), ventana(47, 1.5, 4.6, 1.3), ventana(51.4, 1.5, 4.6, 1.3), cortina(43, 2.2, 2.5, 0x8c4a3c), puerta(47, 1, 2.2), cortina(51, 2.2, 2.5)]),
      estimada(54, 69, 5, 0xa9b7ad, [reja(57, 1.3, 1.1, 1.2), puerta(60.6, 1, 2.2), reja(64, 1.3, 1.1, 1.2), puerta(67, 1.5, 2.3, granate)]),
      casa(69, 87.4, 14.5, 0x2b4a58, lisa, 'cristalAltoCoL'),
      casa(87.4, 91.26, 3, 0xe3e1da, libre, 'chaflanCoL'),
    ], { aparcar: [40], postes: [48], arboles: [] }),
    acera(-1300.81, 643.34, [
      estimada(70, 91.02, 4.6, 0xb79a76, [reja(74, 1.2, 1.1, 1.2), puerta(78, 1, 2.2), reja(82, 1.2, 1.1, 1.2), puerta(87, 1.6, 2.4, granate)]),
      estimada(52, 70, 5.2, 0xd4c3a4, [reja(55, 1.3, 1.1, 1.2), puerta(58.6, 1, 2.2), reja(62.2, 1.3, 1.1, 1.2), puerta(66.6, 1.8, 2.4, granate)]),
      estimada(36, 52, 4.8, 0xc9b594, [reja(39, 1.2, 1.1, 1.2), puerta(43, 1, 2.2), reja(47, 1.2, 1.1, 1.2), puerta(50, 1.5, 2.3, granate)]),
      estimada(22, 36, 7.6, 0xb0674f, [ventana(24.8, 1.5, 4.5, 1.3), ventana(29, 1.5, 4.5, 1.3), ventana(33.2, 1.5, 4.5, 1.3), puerta(25, 1, 2.2), cortina(29, 2.2, 2.5), reja(33.4, 1.4, 1.1, 1.2)], { ladrilloVisto: true }),
      casa(0, 22, 4.6, 0xc4ae88, { ...techada, nivelar: false }, 'adobeEsquinaCoL'),
    ], { aparcar: [], postes: [], arboles: [] })),
  // Cochabamba hacia el oeste de Linares: el fondo de la calle.
  ...cuadra(cocha, baptista, linares,
    acera(-1319.83, 732.34, [
      estimada(0, 17, 5, 0xb9a88c, [reja(3, 1.2, 1.1, 1.2), puerta(7, 1, 2.2), reja(11, 1.2, 1.1, 1.2), puerta(14.8, 1.6, 2.4, granate)]),
      estimada(17, 34.5, 7.2, 0xc58a6a, [ventana(20, 1.5, 4.3, 1.3), ventana(25.6, 1.5, 4.3, 1.3), ventana(31, 1.5, 4.3, 1.3), puerta(20, 1, 2.2), cortina(25.6, 2.2, 2.5), reja(31, 1.4, 1.1, 1.2)]),
      casa(34.5, 56.54, 4.6, 0xc4ae88, { ...techada, nivelar: false }, 'adobeEsquinaCoL'),
    ], { aparcar: [], postes: [], arboles: [] }),
    acera(-1373.53, 723.86, [
      estimada(34, 55.08, 4.8, 0xc9b594, [reja(37, 1.2, 1.1, 1.2), puerta(41, 1, 2.2), reja(45, 1.2, 1.1, 1.2), puerta(50, 1.6, 2.4, granate)]),
      estimada(17, 34, 5.4, 0xa9a196, [reja(20, 1.3, 1.1, 1.2), puerta(24, 1, 2.2), reja(28, 1.3, 1.1, 1.2), cortina(31.6, 2.2, 2.5)]),
      casa(7, 17, 6.6, 0x9f988c, lisa, 'verdeAltaCoL'),
      casa(0, 7, 3.5, 0x2f62a8, libre, 'muralEsquinaCoL'),
    ], { aparcar: [], postes: [], arboles: [] })),
]
