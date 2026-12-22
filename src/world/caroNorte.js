// Caro entre Washington y Presidente Montes, acera norte, y Washington al
// norte de Caro, acera este. Posiciones en metros reales desde el extremo
// izquierdo mirando desde la calle, medidas sobre las panorámicas de agosto
// de 2015 (ver fuentes-centro.md): el oeste en Caro y el norte en Washington.
import { casa } from './juninMercado'

const propio = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
const granate = 0x6f3a36, sillarejo = 0x9c9180
const chapa = (sube, color, o = {}) => ({ tipo: 'chapa', sube, vuelo: .4, color, ...o })
const alta = (s, b, y0, h, c, o = {}) => ['ventana', s, b, h, c, y0, { poyo: 0xe6ddc6, marco: 0xe6ddc6, ancho: .12, ...o }]
const reja = (s, b, y0, h, c, o = {}) => ['reja', s, b, h, c, y0, o]
const puerta = (s, b, y0, h, c, o = {}) => ['puerta', s, b, h, c, y0, o]

// Las dos últimas casas antes de Montes ya estaban hechas (prediosPresidente).
export const caroNorte = [
  casa(5.5, 20.2, 5.4, 0xad3a30, { sinPlaca: false, alturaPlaca: 4.9, tejado: { ...chapa(1.5, 0x77706a), tipo: 'chapa', parches: [[.2, .98, .55, 1, 0x9a6a52]] } }, 'boschCarN'),
  casa(20.2, 28.1, 8.9, 0xe2d5b4, {
    losa: 0xd2c8ae, zoc: [1.2, sillarejo, 'mamposteria'], bandas: [[1.22, .07, 0x8a4a46, .06]], bajantes: [[20.4, .3, 8.6, 0x6a3a34], [27.9, .3, 8.6, 0x6a3a34]],
    vanos: [alta(23.1, 1.85, 5.9, 1.0, 0x5a3430, { hojas: 3 }), alta(26.5, 1.2, 5.9, 1.0, 0x5a3430, { hojas: 2 }), reja(23.2, 1.8, 2.25, 1.3, 0x5a3a34, { reja: 0x6a4038, marco: 0xece4d2, ancho: .1 }), puerta(26.4, 1.15, 1.05, 2.6, granate, { num: '874', marco: 0xece4d2, ancho: .1 })],
    gradas: [[26.4, 1.5, 1.0]], medidores: [[25.45, 2.55, .26, .36, 0x5a3430], [25.3, 1.7, .5, .7, 0xa99a86]],
  }, 'plintoCarN'),
  casa(28.1, 31.9, 5.8, 0xb39a78, {
    zoc: [.9, 0x8f8574, 'mamposteria'], tejado: { tipo: 'teja', sube: 1.2, vuelo: .45, color: 0xa87a5e }, pinta: [[28.1, 31.9, .9, 4.1, 0xb98274]],
    vanos: [puerta(30.05, 1.2, .95, 3.0, 0x5f4a42)], gradas: [[30.05, 1.4, .9]], desconchones: [[28.2, 31.7, 1.1, 5.6, 26, 0xa8906e], [28.2, 31.7, 3.2, 5.4, 14, 0xcfb48c]],
  }, 'plintoCarN'),
  casa(31.9, 41.2, 5.35, 0x9d8f78, {
    zoc: [1.2, 0x9a907e, 'mamposteria'], tejado: chapa(1.0, 0xa39c90, { vuelo: .6 }), pinta: [[31.9, 35.1, 1.2, 3.6, 0xb97a70], [31.9, 34.9, 3.6, 5.2, 0xa89a80]],
    vanos: [reja(32.6, 1.45, 2.55, 1.25, 0x5f6a56, { reja: 0x6d7462 }), puerta(36.15, 1.35, .45, 3.2, 0x6a5038, { mont: .4, marco: 0x857a66, ancho: .1 }), reja(39.85, 1.5, 2.5, 1.25, 0x5f6a56, { reja: 0x6d7462 })],
    gradas: [[36.15, 1.4, .4]], medidores: [[37.5, 2.45, .5, .62, 0xc9c5ba], [34.55, 1.25, .46, .66, 0xa99f8c]], tubos: [], desconchones: [[32, 35, 1.3, 4.8, 26, 0xae8a78], [35.2, 41, 1.4, 5.1, 26, 0x8f826c]], garabatos: [[32, 33.4, 1.65, 0x7f9ab0]], platos: [[37.9, 5.0, .22, .35]],
  }, 'plintoCarN'),
  casa(41.2, 53.2, 7.9, 0xd3a48c, {
    losa: 0x7a6a60, zoc: [1.55, 0x8f7d72, 'mamposteria'], vanos: [['porton', 42.9, 2.1, 2.65, 0x4a4440, .2, { cuart: 4 }]],
    medidores: [[46.75, 2.75, .36, .42], [47.15, 2.78, .36, .42]], desconchones: [[44.2, 47.6, .4, 1.7, 14, 0x9d9284], [50, 53, .4, 1.6, 10, 0x6a5650]], sinPlaca: true,
  }, 'quebradaCarN'),
  casa(53.2, 63.2, 6.35, 0xe9e6de, {
    tejado: chapa(.95, 0xc3c6c5, { vuelo: .6, fascia: [.16, 0xb4b8b8] }), vanos: [puerta(54.7, 1.2, 1.0, 3.3, 0xa87844, { mont: .75 })], medidores: [[53.55, 2.45, .42, .5, 0x8a8578]],
  }, 'philipsCarN'),
  casa(63.2, 73.6, 8.6, 0xa3b7bf, {
    losa: 0xb0b8b8, zoc: [.55, sillarejo, 'mamposteria'], pinta: [[63.2, 73.6, .55, 3.05, 0x9b9184]],
    vanos: [puerta(63.75, .95, .35, 2.4, 0x7a4038, { hojas: 1, marco: 0xe6e2d6, ancho: .08 }), puerta(66.6, 1.25, .4, 2.4, 0x7f4238, { marco: 0xe6e2d6, ancho: .08 }), reja(69.2, 1.35, 1.75, 1.05, 0xd9d4c6, { reja: 0xeceae2, marco: 0xe6ddc6, ancho: .1 }), puerta(71.95, 1.35, .4, 2.6, 0x7f4238, { marco: 0xe6e2d6, ancho: .08 }),
      ...[66.45, 69.05, 71.7].map((s) => alta(s, 1.25, 5.4, .95, 0x6a4a58, { hojas: 2 }))],
    placas: [[72.05, 3.25, .3, .2, 0xeceae2], [67.2, 3.3, .26, .2, 0xeceae2]], desconchones: [[63.4, 73.4, 3.2, 8.2, 40, 0x94abb5], [66, 72.5, 4.1, 5.2, 16, 0xa58a78]],
  }, 'plintoCarN'),
  casa(73.6, 78.5, 10.1, 0xeae5d8, { ...propio }, 'pilastrasVerdesCarN'),
]

// Washington, cuesta arriba desde Caro. Sólo la casa turquesa se ve de
// frente; las otras tres constan en escorzo y sus vanos son estimados.
export const washingtonCaro = [
  casa(0, 9, 5.9, 0xb4765c, { ladrilloVisto: true, tejado: chapa(.7, 0xa9b0b2), bandas: [[2.9, .2, 0xa59a8c, .1]], vanos: [reja(2.4, 2.1, 1.2, 1.4, 0x5a4a40), puerta(5.0, 1.0, .1, 2.2, 0x6a4a3c), alta(2.4, 2.0, 3.8, 1.3, 0x5a4a40, { hojas: 4 }), alta(6.6, 2.0, 3.8, 1.3, 0x5a4a40, { hojas: 4 })] }),
  casa(9, 18, 6.8, 0xe6e0d0, { losa: 0xc9c3b3, zoc: [.6, 0xb0a48e], remate: 'cornisa', remateColor: 0xd3cab6, vanos: [11, 15.6].flatMap((s) => [alta(s, 1.4, 4.1, 1.4, 0x5a4038, { hojas: 3 }), reja(s, 1.3, 1.2, 1.4, 0x5a4038)]).concat([puerta(13.3, 1.1, .1, 2.4, 0x5a3a34)]), toldos: [[10, 12.2, 3.1, 2.75, .7, 0x3fa3b5]] }),
  casa(18, 28, 6.1, 0xb4765c, { enCuesta: true, ladrilloVisto: true, pinta: [[18, 28, 0, 3.1, 0x93b8a6]], zoc: [.7, 0x9a907e, 'mamposteria'], bandas: [[3.1, .16, 0xa59a8c, .08]], vanos: [puerta(20, 1.1, .3, 2.4, 0x6a5a4a), reja(23, 1.1, 1.3, 1.2, 0x5f5a4e), puerta(26, 1.1, .3, 2.4, 0x7a6a58)], desconchones: [[18.2, 27.8, .8, 3, 22, 0xa8947c]] }),
  casa(28, 44.4, 4.3, 0x86b09f, {
    zoc: [.85, 0x8b7f70, 'mamposteria'], tejado: { tipo: 'teja', sube: 1.4, vuelo: .55, color: 0x9a6a52 },
    vanos: [puerta(30.4, 1.1, 1.5, 2.4, 0x7a6a55), puerta(34, 1.1, .85, 2.4, 0x6a5a4a), reja(37, 1.0, 1.4, 1.2, 0x5f5a4e), ['cortina', 42.6, 1.7, 2.6, 0xa9a49a, .4]],
    desconchones: [[28.2, 44.2, .9, 4.1, 34, 0xa48f76]], garabatos: [[39.4, 40.4, 1.9, 0x8a3a4a]],
  }, 'turquesaCarN'),
]
export const ochavaTurquesa = (predio) => predio(1, 'turquesaCarN', 4.3, 0x86b09f, [], { cara: 'ochava', customRoof: true, plainRoof: true, sinBajante: true, sinPlaca: true })
