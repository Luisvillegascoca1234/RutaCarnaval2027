// Caro al oeste de Petot, hasta Linares, y el arranque de la cuesta que une
// Petot con Washington. Son el fondo del cruce: el paseo termina en Petot.
import { acera, cuadra } from './predios'
import { casa } from './juninMercado'

// Medidas sobre panorámicas de julio de 2015 rectificadas en el plano de cada
// muro (ver fuentes-centro.md). En la acera norte la fachada real está tres
// metros más cerca de la cámara que la del mapa. s va de izquierda a derecha
// mirando desde la calle: Linares en la acera norte y Petot en la sur. Los
// últimos metros junto a Linares y las casas altas de la cuesta son estimados.
const caro = 'CARO', petot = 'PETOT', linares = 'LINARES', wash = 'WASHINGTON'
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
const techada = { customRoof: true, sinPlaca: true }
const hueso = 0xeeece4, pardo = 0x5a4034, granate = 0x6b3431
const chapa = (sube, vuelo, color) => ({ tipo: 'chapa', sube, vuelo, color })
const reja = (s, b, y0, h, c = pardo, o = {}) => ['reja', s, b, h, c, y0, o]
const ventana = (s, b, y0, h, c = pardo, o = {}) => ['ventana', s, b, h, c, y0, o]
const puerta = (s, b, h, c = pardo, o = {}) => ['puerta', s, b, h, c, .1, o]
// La cuesta no está en el mapa de calles: se omite la búsqueda de su eje.
const sinCalle = { sinEje: true, arboles: [], postes: [], aparcar: [] }
// La cuesta gana ocho metros: cada casa se asienta en su peldaño de la calle.
const enCuesta = (cota) => ({ nivelar: { cota } })

export const caroOeste = [
  ...cuadra(caro, linares, petot,
    acera(-1193.69, 667.73, [
      casa(0, 12.9, 4.6, 0xa39480, techada, 'azulTigoCaO'),
      casa(12.9, 16.7, 5, 0xa79c8a, techada, 'portadaCaO'),
      casa(16.7, 22.3, 5.9, 0xe2ded6, { sinPlaca: true }, 'costillasCaO'),
      casa(22.3, 31.6, 12.5, 0xb0674f, libre, 'ladrilloCaO'),
      casa(31.6, 33.8, 3.4, 0xc07a3a, { sinPlaca: true }, 'naranjaCaO'),
      casa(33.8, 50.5, 6.9, 0xe0d49c, {}, 'amarillaCaO'),
      casa(50.5, 68, 7.4, 0xb9706a, libre, 'rosadaCaO'),
      casa(68, 82.7, 5.2, 0xdccfb4, techada, 'modillonesCaO'),
      casa(82.7, 88.5, 3.1, 0xb39c7c, libre, 'adobeCaO'),
      casa(88.5, 100, 5.6, 0xe5cf98, libre, 'sermefCaO'),
    ], { aparcar: [38, 60], postes: [21, 52, 84], arboles: [] }),
    acera(-1290.7, 646.74, [
      casa(90.6, 98.86, 6.4, 0xd6d0c2, { ...techada, tejado: chapa(.9, .3, 0x9b9088), zoc: [.6, 0x9b968b], vanos: [reja(92.3, 1.2, 1.2, 1.1), puerta(94, 1, 2.2, granate), reja(96.4, 1.2, 1.2, 1.1), ventana(92.3, 1.3, 4, 1.2), ventana(94.8, 1.3, 4, 1.2), ventana(97.3, 1.2, 4, 1.2)] }),
      casa(82.8, 90.6, 6.9, 0xe2c88c, techada, 'balconCaO'),
      casa(78.7, 82.8, 4.15, 0x9c9386, techada, 'vencidaCaO'),
      casa(68.5, 78.7, 5.2, hueso, libre, 'redondaCaO'),
      casa(55.3, 68.5, 5.4, 0xb34a44, techada, 'rojaCaO'),
      casa(53.4, 55.3, 5.6, 0xd6c8a8, { sinPlaca: true }, 'listadaCaO'),
      casa(46.1, 53.4, 7.8, 0xc4a488, { sinPlaca: true }, 'tiendaCaO'),
      casa(38.9, 46.1, 4.6, 0xa9a48e, { sinPlaca: true }, 'verdegrisCaO'),
      casa(35.1, 38.9, 5.3, 0x2f5f8f, { sinPlaca: true }, 'balaustresCaO'),
      casa(28.4, 35.1, 8.9, 0xb9d0d3, { sinPlaca: true }, 'celesteCaO'),
      casa(23.2, 28.4, 13.5, 0xcbb089, { sinPlaca: true }, 'beigeCaO'),
      casa(20.6, 23.2, 3.7, 0xe4e3de, libre, 'tapiaBlancaCaO'),
      casa(12, 20.6, 5, 0xd3d1ca, { sinPlaca: true }, 'ventanucosCaO'),
      casa(2.2, 12, 5, 0xbab3a6, techada, 'encaladaCaO'),
      casa(-.3, 2.2, 5.35, 0xe2c98f, { sinPlaca: true }, 'sonrieCaO'),
    ], { aparcar: [48], postes: [33, 70], arboles: [] })),
  // Cuesta de Petot: en la acera oeste s crece desde Caro; en la este, hacia Caro.
  ...cuadra(petot, wash, caro,
    acera(-1172.81, 601.25, [
      casa(55, 69.68, 5.6, 0xb9a58a, { ...techada, ...enCuesta(31), tejado: chapa(.9, .3, 0x9b9088), vanos: [reja(57.5, 1.4, 1.1, 1.2), puerta(60.5, 1, 2.2), reja(64, 1.4, 1.1, 1.2), puerta(67, 1, 2.2, granate)] }),
      casa(41, 55, 6.2, 0xd9c79c, { ...techada, ...enCuesta(28.9), tejado: chapa(.9, .3, 0xa39a90), vanos: [ventana(43.5, 1.4, 3.7, 1.2), ventana(47.5, 1.4, 3.7, 1.2), ventana(51.5, 1.4, 3.7, 1.2), puerta(45.5, 1, 2.2), reja(49.5, 1.4, 1.1, 1.2), puerta(53, 1.6, 2.4, granate)] }),
      casa(31.4, 41, 14, 0x4f6f86, { sinPlaca: true, ...enCuesta(27.3) }, 'vidrioCaO'),
      casa(20.4, 31.4, 11.4, 0xdc9c94, { sinPlaca: true, ...enCuesta(25.9) }, 'rosadoAltoCaO'),
      casa(0, 20.4, 3, 0xe5cf98, libre, 'jardinCaO'),
    ], sinCalle),
    acera(-1183.66, 671.17, [
      casa(0, 13, 5.4, 0xb79a76, { ...techada, ...enCuesta(31.6), tejado: chapa(.9, .3, 0x9b9088), vanos: [reja(2.5, 1.3, 1.1, 1.2), puerta(5.5, 1, 2.2), reja(8.5, 1.3, 1.1, 1.2), puerta(11.4, 1, 2.2, granate)] }),
      casa(13, 25, 6, 0xc7a58d, { ...techada, ...enCuesta(29.8), tejado: chapa(.9, .3, 0xa39a90), vanos: [ventana(15.5, 1.4, 3.6, 1.2), ventana(19, 1.4, 3.6, 1.2), ventana(22.5, 1.4, 3.6, 1.2), reja(15.5, 1.4, 1, 1.2), puerta(19, 1, 2.2), puerta(22.5, 1.8, 2.4, granate)] }),
      casa(25, 37, 12, 0xb0674f, { ...libre, ...enCuesta(28) }, 'esqueletoCaO'),
      casa(37, 58, 3, 0xa98a68, { ...libre, ...enCuesta(25.6) }, 'tapiaCuestaCaO'),
      casa(58, 72.82, 5.9, 0xd6d4cf, { sinPlaca: true, zoc: [.7, 0x8b8f92], vanos: [reja(63, 1.4, 1.2, 1.2), reja(68.5, 1.4, 1.2, 1.2)] }),
    ], sinCalle)),
]
