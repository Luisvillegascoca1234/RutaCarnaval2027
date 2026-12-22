import { acera, cuadra, predio } from './predios'
import { norte as casa } from './mierPetot'

// Petot al sur de Murguía, hasta la escalinata del cerro. El recorrido sólo
// la mira desde el cruce. p son metros desde la línea de Murguía. La esquina
// y los dos primeros lotes de cada acera se midieron en las panorámicas de
// agosto de 2015; más arriba mandan la planta y las sombras del satélite de
// 2026 (ver fuentes-centro.md). Abscisas desde la izquierda del frente,
// mirando desde la calle: en la acera oeste crecen hacia Murguía.
const pet = 'PETOT', mur = 'MURGUÍA', alta = 'MURGUÍA ALTA', cerro = 'GRADAS DEL CERRO'
const propio = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true, sinBajante: true, plainRoof: true, nivelar: true }
const hito = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { ...propio, ...extras })

const roble = 0x5a3d30, caoba = 0x4b2620, oxido = 0x84614e, cinc = 0xa3a7a6
const chapa = (sube, color, vuelo = .4) => ({ tipo: 'chapa', sube, vuelo, color })
const puerta = (s, b = 1, h = 2.2, c = caoba) => ['puerta', s, b, h, c, .1, { hojas: 1 }]
const porton = (s, b, h, c, o = {}) => ['porton', s, b, h, c, .1, o]
const reja = (s, b, h, y0, c = roble) => ['reja', s, b, h, c, y0, {}]
const ventana = (s, b, h, y0, c = roble, o = {}) => ['ventana', s, b, h, c, y0, { tile: 'cortina', ...o }]

// Casas de la ladera: base es la altura del terreno en el extremo alto del
// lote y por debajo asoma el muro de piedra que la salva.
const ladera = (ancho, base, plantas, color, datos = {}) =>
  hito(ancho, 'laderaPetS', base + .3 + plantas * 2.7, color, { ladera: { base, plantas, ...datos } })

// Casas del callejón, que desde Petot sólo se ven de refilón.
const teja = { tipo: 'teja', sube: 1.1, vuelo: .35, color: 0xb0765a }
const vecina = (ancho, alto, color, datos = {}, plantas = alto > 4.6 ? 2 : 1) => {
  const n = Math.max(1, Math.round(ancho / 3.6)), b = ancho / n, h = (alto - .3) / plantas
  const altas = Array.from({ length: plantas - 1 }, (_, k) => Array.from({ length: n }, (_, i) => ventana((i + .5) * b, 1.4, 1.2, (k + 1) * h + .95))).flat()
  return casa(0, ancho, alto, color, { sinPlaca: true, ...datos, vanos: [...altas, ...Array.from({ length: n }, (_, i) => i % 3 === 1 ? puerta((i + .5) * b) : i % 3 ? porton((i + .5) * b, Math.min(2.4, b - .5), 2.35, 0x6a6258) : reja((i + .5) * b, 1.1, 1.2, 1.1))] })
}

export const petotSur = [
  ...cuadra(pet, mur, alta,
    // Acera oeste: el jardín de la casa blanca, el edificio de cuatro plantas,
    // el chalé de hormigón y la casa del tejado rojo.
    acera(-1408.4, 1339.37, [
      hito(36.5, 'jardinBlancoPetS', 3.2, 0xa1735c),
      casa(39, 45.4, 3.1, 0xb9a488, {
        tejado: chapa(.35, cinc, .15), zoc: [.6, 0x9a8f7e, 'mamposteria'], manchas: [[43.9, 1.5, .9, .8, 0xa38d72]],
        vanos: [porton(41.6, 2.9, 2.45, 0x5d6a5a), puerta(44.4, .95, 2.15)],
      }),
      hito(15.4, 'cuatroPlantasPetS', 12.2, 0xeceae3),
      hito(12.2, 'chalePetS', 5.9, 0xc8bda2),
      hito(11.7, 'tejadoRojoPetS', 5.1, 0xd2a08a),
    ], { sinEje: true, aparcar: [] }),
    // Acera este: el cerco de calaminas, la casa de adobe en ruinas, la torre
    // crema y la larga fila de adobe con cubiertas de chapa oxidada.
    acera(-1426.08, 1426.43, [
      hito(18.8, 'calaminaPetS', 3, 0x8795a3),
      hito(21.3, 'ruinaPetS', 4.6, 0xa58a6c),
      hito(9, 'torreCremaPetS', 22.4, 0xdcd8cc),
      casa(52.3, 64, 4.3, 0xb59a7b, {
        tejado: chapa(1.1, oxido), zoc: [.7, 0x968772, 'mamposteria'], desconchones: [[52.6, 63.8, .8, 4, 16, 0x957658]],
        vanos: [puerta(54, 1.05, 2.3, roble), reja(57, 1.05, 1.5, 1.05), porton(60.2, 2.5, 2.5, 0x6d4a38), reja(62.9, .9, 1.4, 1.1)],
      }),
      casa(64, 77, 4.8, 0xc6b294, {
        tejado: chapa(1.2, 0x7b5a49), zoc: [.6, 0x8f8270, 'mamposteria'], bandas: [[4.35, .14, 0xa9947a, .1]], desconchones: [[64.4, 76.6, .7, 4.2, 14, 0xa3835f]], garabatos: [[67.6, 69.4, 1.2, 0x3a3b40]],
        vanos: [reja(66, 1.05, 1.6, 1.1), puerta(70.2, 1.1, 2.4, 0x3f4f47), reja(73, 1.05, 1.6, 1.1), puerta(75.6, .95, 2.2)],
      }),
      casa(77, 88.8, 4.1, 0xa8896a, {
        tejado: chapa(1, 0x8e6b58), desconchones: [[77.3, 88.4, .4, 3.8, 18, 0x8f7053], [78, 88, 1.2, 3.6, 7, 0xd2c5ac]],
        vanos: [porton(79.4, 2.6, 2.4, 0x59666a), puerta(83.2, 1, 2.2, roble), reja(86.4, 1, 1.4, 1.1)],
      }),
    ], { sinEje: true, aparcar: [] })),
  ...cuadra(pet, alta, cerro,
    // Las casas que flanquean la escalinata suben con la ladera.
    acera(-1436.44, 1430.46, [
      casa(0, 8.4, 3.3, 0xc9bfae, { tejado: chapa(.5, cinc), zoc: [.6, 0x8f8270, 'mamposteria'], vanos: [porton(2.4, 2.6, 2.4, 0x6b6f70), puerta(5, .95, 2.15), reja(7, 1, 1.3, 1.1)] }),
      hito(10, 'cincoPlantasPetS', 15.2, 0xa9a69d),
      ladera(7, 1.7, 1, 0xb9b2a4, { techo: cinc }),
      ladera(6.6, 1.85, 1, 0xc7a48c, { techo: 0x8f5a49 }),
      ladera(7, 1.95, 2, 0xd3a39a, { techo: cinc, marco: 0xe9e4d8 }),
      ladera(7, 2.05, 1, 0xa9664c, { ladrillo: true, techo: cinc }),
      ladera(6.6, 2.5, 2, 0xb0705a, { ladrillo: true }),
      ladera(11.53, 2.45, 1, 0xcfc4b0, { techo: 0x8b7466 }),
    ], { sinEje: true, aparcar: [] }),
    acera(-1450.5, 1493.43, [
      casa(0, 8, 3.9, 0xa98c6d, { tejado: chapa(.9, oxido), desconchones: [[.3, 7.8, .5, 3.6, 10, 0x8f7053]], vanos: [puerta(2, 1, 2.2, roble), reja(5.4, 1, 1.4, 1.1)] }),
      casa(8, 18, 4.3, 0xb79d80, { tejado: chapa(1.1, 0x80604f), vanos: [porton(10.4, 2.6, 2.5, 0x6d4a38), puerta(13.6, 1, 2.2), reja(16.2, 1, 1.4, 1.1)] }),
      ladera(7, 1.25, 1, 0xb3a999, { techo: cinc }),
      ladera(7, 1.6, 2, 0xe9e7e0, { techo: 0xe2e3e2 }),
      ladera(7, 1.25, 1, 0xd98f45, { techo: 0xd19a55 }),
      ladera(7, 1.45, 2, 0xad6a50, { ladrillo: true }),
      ladera(7, 2.25, 1, 0xc9b99f, { techo: cinc }),
      ladera(6, 2.55, 2, 0xb2745c, { ladrillo: true, techo: 0x8b7466 }),
      ladera(6.75, 3.3, 1, 0xd8cdb8, { techo: 0x8f5a49 }),
    ], { sinEje: true, aparcar: [] }),
    // Quiebre de la línea entre las dos filas de adobe.
    acera(-1428.81, 1431.36, [hito(4.33, 'tapialPetS', 4, 0xa98c6d)], { sinEje: true, aparcar: [] }),
    acera(-1425.92, 1428.13, [hito(1.71, 'tapialPetS', 4, 0xa98c6d)], { sinEje: true, aparcar: [] })),
  // Callejón entre las dos manzanas: cubiertas y alturas del satélite.
  ...cuadra('CALLEJÓN PETOT', 'LINARES', pet,
    acera(-1434.04, 1420.12, [
      vecina(14, 5.8, 0xc9a384, { tejado: teja }), vecina(13, 5.6, 0xd9b8a4, { tejado: chapa(1, 0xb34a40) }), vecina(13, 3.2, 0xb8a78c), vecina(12, 8.4, 0xc9a45c, {}, 3),
      vecina(20.5, 6.2, 0xb98a6a, { tejado: { ...teja, color: 0xa8745c } }), vecina(5.5, 3.4, 0xcf9a8c, { tejado: chapa(.5, 0xb5605a) }), vecina(10.09, 4.9, 0xd2a08a, { fondo: .5, customRoof: true }),
    ], { sinEje: true, aparcar: [] }),
    acera(-1519.95, 1405.03, [
      vecina(20, 5.6, 0xc99a86, { tejado: teja }), vecina(10, 5.4, 0xe6e2d8, { tejado: chapa(.7, cinc) }), vecina(10, 5.8, 0xa9826a, { tejado: chapa(.8, 0x8b6a58) }), vecina(11, 11.2, 0xc9a486, {}, 4),
      vecina(9, 3.3, 0xb7aa94, { tejado: chapa(.6, cinc) }), vecina(10, 3.2, 0xa98c6d, { tejado: chapa(.7, oxido) }), vecina(9, 3.4, 0xd3c4aa, { tejado: chapa(.6, 0x8e8078) }), vecina(8.3, 3.3, 0xc9bfae, { tejado: chapa(.5, cinc) }),
    ], { sinEje: true, aparcar: [] })),
]
