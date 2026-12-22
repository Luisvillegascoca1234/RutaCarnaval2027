import { acera, cuadra, predio } from './predios'
import { cinta } from './piezasCochabambaMercado'
import { C, tono, V } from './piezasSanFelipe'

// San Felipe frente al Hospital General San Juan de Dios, de Soria Galvarro a
// Pagador; los finales de Soria, 6 de Octubre, Tarija y Potosí que bajan a
// ella; y la manzana al este del hospital por sus cuatro caras. Cada predio se
// midió en las panorámicas rectificadas de agosto de 2015. Donde no las hay
// (Soria, 6 de Octubre y Tarija al norte de San Felipe) los frentes salen de
// las vistas oblicuas desde los cruces y del satélite. Ver fuentes-centro.md.
const felipe = 'SAN FELIPE', octubre = '6 DE OCTUBRE', soria = 'SORIA GALVARRO', tarija = 'TARIJA', potosi = 'POTOSÍ', pagador = 'PAGADOR', arce = 'ARCE', ballivian = 'BALLIVIÁN'

// Fachada singular: su frente s0–s1 en metros reales sobre la acera.
const propia = (s0, s1, estilo, alto, color, extras = {}) => predio(s1 - s0, estilo, alto, color, [], { roof: 'flat', plainRoof: true, nivelar: true, sinBajante: true, sinPlaca: true, ...extras })
// Volumen completo dibujado por el estilo, y cubierta propia sobre el normal.
const libre = { customBlock: true, customRoof: true, muroHasta: 0 }, techada = { customRoof: true }
// En las esquinas las dos caras comparten la cota del vértice y el retiro.
const esquina = (P) => ({ retiro: -.14, nivelar: P })
const placa = (alturaPlaca) => ({ sinPlaca: false, alturaPlaca })
// Las aceras que se midieron de sur a norte o de este a oeste.
const del = (...predios) => predios.reverse()
const cerrada = { sinEje: true, sinInicio: true, sinFin: true }
// El motor multiplica el color por la muestra de revoque: se compensa para que
// el muro dé el tono leído en la fotografía.
const cintaSfe = cinta(1), mo = (s0, s1, alto, color, { manchas = [], grietas = [], pegatinas = [], ...datos }) => {
  const f = ([s, ...m]) => [(s - s0) / (s1 - s0), ...m]
  return cintaSfe(s0, s1, alto, tono(color, 'cemento').getHex(), { ...datos, parches: manchas.map(f), grietas: grietas.map((L) => L.map(f)), pegatinas: pegatinas.map(f) }, 'casaSfeS')
}

const blanco = 0xf0eee8, hierro = 0x2f3032, pardo = 0x5a3029, granate = 0x7d2834, crema = 0xc2ad86

export const sanFelipe = [
  // ------------------------------------------------- San Felipe, acera norte
  ...cuadra(felipe, soria, octubre, acera(-966.9, 1783.74, [
    propia(1.9, 7.6, 'ruinaSfeS', 3, 0x9a7f5c, { ...libre, ...esquina(V.soria) }),
    mo(7.6, 12.9, 4.5, crema, {
      tejado: { tipo: 'teja', sube: 1, vuelo: .35, color: 0x9c7a62 }, zoc: [.5, 0x8f8a7d], bandas: [[4.35, .12, 0xb09c78, .14]],
      v: [['porton', 9.75, 10.6, .15, 2.75, pardo, { hojas: 2, cuart: 3, mont: .4 }], ['porton', 11.5, 12.35, .35, 2.45, pardo, { hojas: 2, cuart: 3 }]], placas: [[8.6, .75, .42, .5, 0x4a453d]], manchas: [[8.4, 2.4, .9, 1.3, 0xb7a37e], [11, 3.4, 1.4, .5, 0xccb890]],
    }),
    mo(12.9, 18.6, 4.45, 0xc4b08a, {
      remate: 'pretil', remateColor: 0xa8946f, zoc: [.45, 0x948d7f],
      v: [['porton', 14.45, 15.45, .1, 2.55, pardo, { hojas: 2, cuart: 3, mont: .3, marco: 0xe6dfcf, ancho: .1 }]], medidores: [[13.95, 1.7, .32, .36, 0x5a554d]], manchas: [[17, 2.1, 1.5, .9, 0xb9a57e], [13.4, .9, .5, .9, 0xa3957a]],
    }),
    mo(18.6, 23.2, 5.1, crema, {
      remate: 'pretil', remateColor: 0xa8946f, zoc: [.45, 0x948d7f], v: [['porton', 20.45, 21.45, .5, 2.8, pardo, { hojas: 2, cuart: 3, mont: .35, marco: 0xe6dfcf, ancho: .1 }]],
      placas: [[19.7, .75, .42, .5, 0x4a453d]], bajantes: [[21.6, 2.9, 5, 0x5d564b]], manchas: [[22.4, 3.2, .8, 1.6, 0xb9a57e]],
    }),
    propia(23.2, 36.4, 'torreDameroSfeS', 13.6, 0xe9e7e2, libre),
    propia(36.4, 48, 'rayosSfeS', 4.7, 0xa03a33),
    mo(48, 56.7, 4.75, 0x8a4f5e, {
      tejado: { tipo: 'teja', sube: 1.35, vuelo: .3, color: 0x94735f }, bandas: [[4.55, .28, 0xe6e0d6, .14]], zoc: [.55, 0x6d6766],
      v: [['porton', 49.85, 50.7, .15, 2.75, 0x3f2a25, { hojas: 1, cuart: 4, mont: .4, marco: 0xe9e5dd, ancho: .13 }], ['chapa', 52.45, 55.75, .1, 3.15, 0x4a2c2a, { hojas: 2, marco: 0xe9e5dd, ancho: .12, num: '105' }]],
      medidores: [[51.35, .8, .36, .5, 0xa89a80]], textos: [['85', 52.85, 1.55, .34, .24, 0xe9e5dd, { d: .06 }]], bajantes: [[54.1, 4.2, 4.6, 0x7a4a3a]],
    }),
    propia(56.7, 65.4, 'remendadaSfeS', 6.9, 0x77746a),
    mo(65.4, 72.8, 6.4, 0xc9a270, {
      remate: 'pretil', remateColor: 0xa8453a, zoc: [.3, 0xa06a4a],
      v: [['ventana', 66.6, 67.75, 3.55, 4.6, 0x7a3a34, { hojas: 2, cuadros: 2, marco: 0xe6ddc8, ancho: .07 }], ['ventana', 68.2, 69.35, 3.55, 4.6, 0x7a3a34, { hojas: 2, cuadros: 2, marco: 0xe6ddc8, ancho: .07 }], ['porton', 66.6, 69.25, .1, 2.1, 0x5a2430, { hojas: 4, cuart: 4, marco: 0xe6ddc8, ancho: .06 }], ['porton', 70.5, 71.4, .1, 1.95, 0x5a2430, { hojas: 1, cuart: 3, marco: 0xe6ddc8, ancho: .07 }]],
      placas: [[71.45, 1.95, 1.9, .16, 0x8f7a5c, .02], [72.25, .9, .2, 1.95, 0x8f7a5c, .02]], bajantes: [[71.6, 4.3, 6.3, 0x4a3f38], [71.95, 4.3, 6.3, 0x4a3f38]], medidores: [[72, .75, .34, .48], [70, .6, .34, .42, 0x9a8f7c]], lineas: [[65.4, 72.8, 3, 3, 1, 0xa07238]],
    }),
    propia(72.8, 82.6, 'esquinaOcreSfeS', 7.2, 0xcaa373, { ...libre, ...esquina(V.octubre) }),
  ], { arboles: [8.5, 13, 34, 63.5, 74], poda: true, postes: [4.6, 40.8, 81], semaforo: 'fin', aparcar: [45, 58, 67.5] })),
  ...cuadra(felipe, octubre, tarija, acera(-938.92, 1789.34, [
    propia(0, 8.2, 'farmaciaSfeS', 11.9, 0xeae7e0, { ...libre, ...esquina(V.cunaO) }),
    propia(8.2, 18.3, 'torreMalvaSfeS', 22.6, 0xe0cba0, { ...libre, ...esquina(V.cunaE) }),
  ], { arboles: [2.6, 10.4], poda: true, postes: [1.6] })),
  ...cuadra(felipe, tarija, potosi, acera(-829, 1808.47, [
    propia(-1.5, 10.2, 'aleroNegroSfeS', 5.35, 0xeceae4, { ...libre, ...esquina(V.tarija) }),
    mo(10.2, 16.9, 5.85, 0xc48d42, {
      remate: 'losa', remateColor: 0x8a4a3c, zocs: [[10.2, 14.5, 1, 0x9a6a5a, 'mamposteria']], chimeneas: [[10.6, .75, 0xb5754a]], bandas: [[3.3, .1, 0x9a6d34, .05]], pilastras: [[12.75, .14, 0xb07c38, .06], [16.8, .16, 0x9a6d34, .08]],
      v: [['ventana', 11, 12.45, 4.1, 4.95, 0x7a3038, { hojas: 3, cuadros: 2, tile: 'cristal' }], ['ventana', 14.25, 15.8, 4.1, 5.05, 0x7a3038, { hojas: 4, cuadros: 2, poyo: 0xe0c890 }], ['ventana', 11.05, 12.45, 1.45, 2.35, 0x7a3038, { hojas: 4, cuadros: 2, tile: 'cortina', poyo: 0x9a6d34 }], ['porton', 13.1, 14.05, .6, 2.3, 0x7d2a33, { hojas: 1, cuart: 5 }], ['porton', 14.6, 16.65, .1, 1.9, 0x7d2a33, { hojas: 6, cuart: 5 }], ['ventana', 14.6, 16.65, 1.95, 2.3, 0x7d2a33, { hojas: 6, tile: 'cristal' }]],
      bajantes: [[10.3, .1, 5.7, 0x8f6a45]],
    }),
    mo(16.9, 24.9, 6, 0xd59a38, {
      remate: 'pretil', remateColor: 0xb07c30, zoc: [.9, 0x6d2530], bandas: [[2.8, .1, 0xa87a2e, .08], [5.45, .12, 0xc48c33, .1]], pilastras: [[17.75, .16, 0x8a3a34, .1], [24.75, .16, 0x8a3a34, .1]],
      v: [['ventana', 18.4, 20.9, 4.15, 5.2, 0x8a3038, { hojas: 4, tile: 'cortina' }], ['ventana', 21.35, 22.3, 4.15, 5.2, 0x8a3038, { hojas: 2, tile: 'cortina' }], ['ventana', 22.65, 24.35, 4.15, 5.2, 0x8a3038, { hojas: 3, tile: 'cortina' }], ['porton', 18.7, 19.6, .55, 2.4, 0x7d2a33, { hojas: 1, cuart: 4 }], ['ventana', 20.05, 21.15, 1.6, 2.4, 0x8a3038, { hojas: 3, cuadros: 2, tile: 'afiches' }], ['porton', 21.5, 22.45, .55, 2.4, 0x7d2a33, { hojas: 1, cuart: 4 }], ['ventana', 22.8, 24.3, 1.55, 2.4, 0x8a3038, { hojas: 3, tile: 'afiches' }]],
      letreros: [[18.3, 20.95, 2.75, 3.95, 0xf1eee6, [['CONSULTORIO MÉDICO', .24, 0xb5353c, .22], ['SEÑOR DE EXALTACIÓN', .24, 0xb5353c, -.2]], .07], [22.55, 24.45, 2.75, 3.9, 0xf1eee6, [['RAYOS X', .3, 0xb5353c, .12]], .07]],
      medidores: [[20.05, 1.05, .3, .46, 0xd6d2c6]],
    }),
    propia(24.9, 35.5, 'clinicaSfeS', 23.3, 0xe9e6e1, libre),
    propia(35.6, 44.8, 'casonaVerdeSfeS', 9.95, 0x82958a, { fondo: 9 }),
    mo(44.9, 57.3, 6.05, 0xb09a77, {
      remate: 'pretil', remateColor: 0x8d7b5e, pinta: [[44.9, 51.2, .05, 2.6, 0xbdb19a, 'piedra', 1.2, 1], [51.3, 57.3, .05, 2.6, 0xb7a68a, 'piedra', 1.2, 1]], zocs: [[53, 57.3, .75, 0x7d7b78, 'sillar']], bandas: [[2.95, .08, 0x6d5748, .05], ...Array.from({ length: 14 }, (_, i) => [3.16 + i * .2, .08, 0x947f5d, .022])], pilastras: [[51.25, .1, 0x9a8663, .05]],
      v: [['ventana', 45.45, 46.75, 3.5, 4.55, 0x5f7a5a, { hojas: 3, cuadros: 2, tile: 'cristal' }], ['ventana', 47.5, 48.5, 3.5, 4.55, 0x3f6a4a, { hojas: 2, cuadros: 2 }], ['ventana', 50.35, 51.15, 3.95, 5, 0x3f7a4a, { hojas: 2 }], ['ventana', 52.25, 53.35, 3.95, 5, 0x5b3a2c, { hojas: 3 }], ['ventana', 54.35, 56.15, 3.95, 5, 0x5b3a2c, { hojas: 5 }], ['tablas', 45.4, 46.75, .85, 1.95, 0x8a463f, { hojas: 2 }], ['porton', 47.55, 48.5, .15, 1.95, 0x8a463f, { hojas: 2, cuart: 2 }], ['porton', 50.4, 51.3, .35, 2.35, 0x8a5a44, { hojas: 2, cuart: 3 }], ['porton', 52.3, 53.35, .35, 2.4, 0x7d352f, { hojas: 2, cuart: 1 }], ['porton', 54, 56.25, .4, 2.4, 0x8a3f38, { hojas: 4, cuart: 4 }]],
      medidores: [[53.65, 1.6, .3, .34, 0x4a4844], [51.75, .95, .3, .5, 0xb5b0a2], [49.2, .45, .4, .55, 0x7f8a72]],
    }),
    mo(57.3, 60.8, 5.05, 0xcbb888, {
      remate: 'pretil', remateColor: 0x6d3a34, zoc: [.9, 0x8f8a82], bandas: [[2.85, .08, 0x8a4a40, .05]], pilastras: [[57.4, .12, 0x7a3a36, .06]],
      v: [['ventana', 57.95, 59.2, 3.25, 4.25, 0x7a3a34, { hojas: 3, tile: 'cortina' }], ['tablas', 57.85, 59.1, 1.05, 2.1, 0x7a2f30, { hojas: 2 }], ['porton', 59.7, 60.6, .15, 2.3, 0x7a2f30, { hojas: 1, cuart: 4 }]],
    }),
    mo(60.8, 66.6, 5.85, 0xcfbd90, {
      remate: 'pretil', remateColor: 0x7a3a36, zoc: [.7, 0x8f8a82], bandas: [[3.05, .08, 0xa98f62, .05]], pilastras: [[66.45, .16, 0xb8a273, .08]],
      v: [['ventana', 62, 63.95, 3.75, 4.9, 0x7a3a34, { hojas: 4, cuadros: 2, tile: 'cortina' }], ['ventana', 64.3, 66.1, 3.75, 4.9, 0x7a3a34, { hojas: 4, cuadros: 2, tile: 'cortina' }], ['porton', 61, 62.1, .15, 2.3, 0x7a2f30, { hojas: 1, cuart: 4 }], ['reja', 62.75, 64.4, 1.35, 2.4, 0x7a3a34, { hojas: 3, cuadros: 2, reja: 0x6d2f30 }], ['porton', 65.05, 65.9, .15, 2.3, 0x7a2f30, { hojas: 1, cuart: 4 }]],
      medidores: [[64.75, 1.6]],
    }),
    // Tapia parda con el portón rojo y los adobes de la casa caída detrás.
    mo(66.6, 75.3, 2.85, 0x9b8562, {
      fondo: .5, remate: 'pretil', remateColor: 0x7f6b4c, zoc: [.35, 0x8d8372], v: [['chapa', 67.55, 69.75, .15, 2.7, 0x98312f, { hojas: 2 }]], pilastras: [[67.4, .2, 0xb5a27c, .1], [69.9, .2, 0xb5a27c, .1]], garabatos: [[71, 73.2, 1.6, 0x7a4a3a]], manchas: [[72.2, 1.2, 2.6, .9, 0xa89270], [74.2, 2, 1.4, 1, 0x8c7756]],
    }),
    propia(75.3, 94.4, 'casonaPiedraSfeS', 4.75, 0x97897a, { ...techada, fondo: 7 }),
    propia(94.4, 102.9, 'tigoSfeS', 4.75, 0x2b449c, { ...libre, ...esquina(V.potosi) }),
  ], { arboles: [4.8], poda: true, postes: [19.6, 45, 84.6], aparcar: [7, 21.5, 31] })),
  ...cuadra(felipe, potosi, pagador, acera(-700.3, 1830.4, [
    propia(0, 20.1, 'curvaLadrilloSfeS', 7.05, 0xdccfae, { ...libre, ...esquina(V.potosiE) }),
    propia(20.1, 29.4, 'verdeMiradoresSfeS', 6.3, 0x2f6255, { fondo: 8 }),
    propia(29.4, 46, 'centenarioSfeS', 13.6, 0xd9c79f, libre),
    propia(46, 85.2, 'muroFniSfeS', 3.75, 0x9d978d, libre),
    propia(85.2, 113, 'arcosGranateSfeS', 5.05, 0xd4b784, { ...techada, retiro: -.14, fondo: 9 }),
  ], { arboles: [33, 46.3, 51, 58, 65, 73, 81, 95], poda: true, postes: [11.2, 53, 89], baldosas: 'damero' })),

  // ----------------------------------------------- calles que bajan del norte
  ...cuadra(soria, ballivian, felipe, acera(-1049.6, 1769.43, [
    // Sin panorámicas: patio y casa larga del satélite, vistos desde el cruce.
    mo(0, 9.5, 4.6, 0xb59a78, { tejado: { tipo: 'chapa', sube: 1.2, vuelo: .35, color: 0x8b7d70 }, zoc: [.6, 0x8a7a66], v: [['ventana', 1.3, 2.6, 1.3, 2.6, 0x6d4a38, { cuadros: 2 }], ['porton', 4.2, 5.3, .1, 2.5, 0x5b3a2c, { hojas: 2, mont: .4 }], ['ventana', 7, 8.3, 1.3, 2.6, 0x6d4a38, { cuadros: 2 }]], medidores: [[3.4, 1.6]] }),
    mo(9.5, 18.5, 2.8, 0x957a58, { fondo: .5, remate: 'pretil', remateColor: 0x7d6547, zoc: [.35, 0x8a7d69], v: [['chapa', 15.4, 17.6, .1, 2.4, 0x6f625a, { hojas: 2 }]], manchas: [[11.4, 1.5, 2.2, 1, 0xa88d68], [13.7, 2.1, 1.2, .7, 0x856c4c]] }),
    mo(18.5, 32.7, 4.2, 0xa3876a, { tejado: { tipo: 'chapa', sube: 1.4, vuelo: .35, color: 0x7f6a5c }, zoc: [.5, 0x887a66], v: [['porton', 20.2, 21.3, .1, 2.4, 0x5b3a2c, { hojas: 2, mont: .35 }], ['ventana', 23.4, 24.5, 1.3, 2.45, 0x5f4636, { cuadros: 2 }], ['ventana', 26.6, 27.7, 1.3, 2.45, 0x5f4636, { cuadros: 2 }], ['tablas', 30, 31, .1, 2.2, 0x6b4a36, { hojas: 1 }]], manchas: [[22.4, 1.6, 1, 1.4, 0xb59a7b], [28.8, 2.8, 1.8, .8, 0x957a5e]] }),
    propia(32.7, 46.7, 'ruinaSoriaSfeS', 3, 0x9a7f5c, { ...libre, ...esquina(V.soria) }),
  ], { postes: [6] })),
  ...cuadra(octubre, ballivian, felipe,
    acera(-954.65, 1750.2, del(
      propia(0, 11, 'ocreOctubreSfeS', 7.2, 0xc48b4b, { ...libre, ...esquina(V.octubre) }),
      propia(11, 20, 'voladaColorSfeS', 6.6, 0xddcfae, { fondo: 8 }),
      propia(20, 28.6, 'crudoMalvaSfeS', 11.6, 0x9a857c, libre),
      propia(28.6, 35.7, 'obraOctubreSfeS', 8.8, 0xb5694e, libre),
    ), { postes: [14], aparcar: [22] }),
    acera(-956.1, 1786.2, [
      mo(0, 11.4, 3.3, 0xd6cdb8, { remate: 'pretil', remateColor: 0xb0a48d, zoc: [.5, 0x9a9184], v: [['chapa', 1.6, 4.4, .1, 2.6, 0x6b7478, { hojas: 2 }], ['ventana', 6.4, 8, 1.3, 2.4, 0x6d4a38, { cuadros: 2 }], ['porton', 9.3, 10.3, .1, 2.3, 0x5b3a2c, { hojas: 1 }]] }),
      mo(11.4, 25.4, 6.2, 0xe0d2ac, {
        remate: 'losa', remateColor: 0xb9a57f, zoc: [.7, 0xa08a6c, 'piedra'], bandas: [[3.05, .12, 0xc4ae84, .1]],
        v: [...[12.4, 15.8, 19.2, 22.6].map((a) => ['ventana', a, a + 1.7, 3.95, 5.2, 0x6d4a38, { hojas: 3, cuadros: 2, tile: 'cortina', poyo: 0xcbb78f }]), ['porton', 12.6, 13.8, .1, 2.4, 0x6b4630, { hojas: 2, mont: .4 }], ['ventana', 15.8, 17.5, 1.2, 2.4, 0x6d4a38, { hojas: 3, reja: hierro }], ['cortina', 19.2, 21.4, .1, 2.6, 0x8f938f], ['ventana', 22.6, 24.3, 1.2, 2.4, 0x6d4a38, { hojas: 3 }]],
        colgantes: [[18.4, 3.5, 4.7, .3, 1.7, 0x2f8fb8, [['LABORATORIO', .17, blanco, .34], ['CLÍNICO', .17, blanco, .08], ['SANTIAGO', .19, 0xf3e36a, -.24]], {}]], medidores: [[14.5, 1.65]],
      }),
      propia(25.4, 34.8, 'farmaciaOctSfeS', 11.9, 0xeae7e0, { ...libre, ...esquina(V.cunaO), ...placa(3.05) }),
    ], { postes: [16], semaforo: 'fin' })),
  ...cuadra(tarija, ballivian, felipe,
    acera(-929.8, 1758, del(
      propia(0, 15.5, 'torreMalvaTarSfeS', 22.6, 0xe0cba0, { ...libre, ...esquina(V.cunaE) }),
      mo(15.5, 24.4, 5.6, 0xd2b48c, { remate: 'losa', remateColor: 0xa98c66, zoc: [.6, 0x93806a, 'piedra'], bandas: [[2.95, .1, 0xb5966e, .08]], v: [['ventana', 16.5, 18.2, 3.6, 4.7, 0x6d4a38, { hojas: 3, tile: 'cortina' }], ['ventana', 20.8, 22.5, 3.6, 4.7, 0x6d4a38, { hojas: 3, tile: 'cortina' }], ['porton', 16.4, 18.8, .1, 2.4, 0x7a4a34, { hojas: 4 }], ['porton', 20, 21, .1, 2.3, 0x5b3a2c, { hojas: 1, mont: .35 }], ['ventana', 22, 23.4, 1.2, 2.3, 0x6d4a38, { hojas: 2 }]] }),
      mo(24.4, 32.6, 3, 0xc8bda6, { fondo: .5, remate: 'pretil', remateColor: 0xa39a86, zoc: [.45, 0x8f8776], v: [['chapa', 27.4, 30, .1, 2.6, 0x6a5a50, { hojas: 2 }]] }),
    ), { postes: [20] }),
    acera(-928.09, 1791.13, [
      // Casitas de tres hastiales que asoman tras la esquina del alero negro.
      mo(0, 5.4, 5.2, 0xc98f86, { remate: 'pretil', remateColor: 0xa56f68, zoc: [.5, 0x8d7a70], v: [['ventana', .9, 2.3, 3.4, 4.5, 0x6d4a38, { cuadros: 2 }], ['ventana', 3.2, 4.6, 3.4, 4.5, 0x6d4a38, { cuadros: 2 }], ['porton', .9, 1.9, .1, 2.3, 0x5b3a2c, { hojas: 1 }], ['cortina', 2.6, 4.8, .1, 2.5, 0x9a9a92]] }),
      ...[5.4, 10.2, 15].map((a, i) => mo(a, a + 4.8, 4.3, 0xe6e3da, {
        tejado: { tipo: 'chapa', sube: 1.1, vuelo: .3, color: [0x9a9089, 0x8f7f76, 0xa39a92][i], fondo: 7 }, pinta: [[a, a + 4.8, .05, 1.3, 0xb5694e, 'ladrillo', 1.6, 1.1]], pilastras: [[a + .08, .14, 0xcfcabd, .08]],
        v: [['tablas', a + .7, a + 1.7, .1, 2.3, [0x8a5a38, 0x6f4630, 0x7d5236][i], { hojas: 1 }], ['ventana', a + 2.5, a + 4.1, 1.5, 2.7, 0x6d4a38, { hojas: 3, cuadros: 2, tile: 'cortina', poyo: 0xb9a58c }]],
        ...(i === 1 && { colgantes: [[a + 2.1, 2.5, 4.1, .1, .75, 0x3f8f4c, [['', .1, blanco, 0]], {}]] }),
      })),
      propia(19.8, 31.3, 'aleroNegroTarSfeS', 5.35, 0xeceae4, { ...libre, ...esquina(V.tarija) }),
    ], { postes: [12] })),
  ...cuadra(potosi, ballivian, felipe,
    acera(-826.63, 1789.19, del(
      propia(-8.5, 2.4, 'tigoPotosiSfeS', 4.75, 0x2b449c, { ...libre, ...esquina(V.potosi) }),
      propia(2.4, 12.4, 'beigePotosiSfeS', 4.75, 0xb7a287, { ...techada, retiro: -.14, fondo: 7.6 }),
    ), { postes: [-1.4] }),
    acera(-811.8, 1797.2, [
      propia(0, 6.6, 'chaflanGranateSfeS', 9.823, 0xb4625a, { ...libre, nivelar: [-816.09, 1792.13] }),
    ], { sinEje: true, sinFin: true }),
    acera(-810.3, 1811.6, [
      propia(0, 8.6, 'sillaresPotosiSfeS', 4.1, 0xa98e64),
      propia(8.6, 14.5, 'curvaPotosiSfeS', 7.05, 0xdccfae, { ...libre, ...esquina(V.potosiE) }),
    ], { sinInicio: true })),
  ...cuadra(pagador, ballivian, felipe, acera(-698.85, 1825.12, [
    propia(0, 5.5, 'arcosPagadorSfeS', 6.2, 0xd4b784, { retiro: -.14 }),
  ], { sinInicio: true, sinEje: true })),

  // ---------------------------------------- manzana al este del hospital
  ...cuadra(felipe, tarija, potosi, acera(-857.94, 1818.88, del(
    propia(-4.5, 8.6, 'salmonFelipeSfeS', 5.3, 0xcf8a74, { ...libre, ...esquina(C.potosiS), ...placa(2.88) }),
    propia(8.7, 22.3, 'casaBlancaSfeS', 4.95, 0xdad8d2, { ...techada, fondo: 7.5 }),
    propia(22.3, 33.5, 'casaHundidaSfeS', 4.35, 0x958269, { ...techada, fondo: 7 }),
    propia(33.5, 41.3, 'amarillaSfeS', 3.95, 0xc89a3c, { ...libre, ...esquina(V.hospital) }),
  ), { arboles: [23, 27.5, 35.5], poda: true, postes: [10.6, 29.4] })),
  ...cuadra(tarija, felipe, arce, acera(-876.49, 1922.23, [
    propia(0, 18.8, 'amarillaTarSfeS', 3.95, 0xcdaa62, { ...libre, ...esquina(V.hospital), ...placa(3) }),
    propia(18.9, 29.9, 'miradoresTarijaSfeS', 15.4, 0xe4e2dc, libre),
    propia(29.9, 42.3, 'clasicaTarijaSfeS', 6.9, 0xe6e5df, { ...techada, fondo: 7.5 }),
    propia(42.3, 46.7, 'anexoTarijaSfeS', 6.1, 0xe6e5df, { ...techada, fondo: 7.5 }),
    propia(46.7, 60.1, 'coralSfeS', 7.7, 0xb95c56, libre),
    mo(60.1, 66.6, 2.75, 0xc4bcae, { tejado: { tipo: 'chapa', sube: .85, vuelo: .3, color: 0x6f8494, fondo: 6 }, zoc: [.35, 0xa79c8c, 'mamposteria'], v: [['porton', 60.2, 60.85, .15, 2.1, 0xa04032, { hojas: 1 }], ['porton', 61.85, 62.9, .15, 2.15, 0x8a3a32, { hojas: 2 }], ['ventana', 63.65, 64.45, .5, 1.55, 0x7a3a32, { hojas: 2, cuadros: 3, marco: 0xe9e6de, ancho: .16 }]], medidores: [[61.35, 1.7, .3, .4, 0x3f3e3b]] }),
    mo(66.6, 75.9, 3.4, 0xb9b2a4, { tejado: { tipo: 'teja', sube: 1.35, vuelo: .4, color: 0xa3785f, fondo: 7 }, zoc: [.45, 0xb5a994, 'mamposteria'], v: [['porton', 69.25, 70.15, .15, 2.15, 0x9a4034, { hojas: 1, cuart: 5, mont: .3 }], ['ventana', 73.1, 73.6, 1.5, 2.5, 0x8a3a32, { hojas: 1, cuadros: 3, marco: 0xe2ddd2, ancho: .08 }]], manchas: [[67.6, 2.3, 1.2, .7, 0xbdb2a2], [71.8, 1.6, 1.7, .8, 0x9f9384]], garabatos: [[74.1, 75.6, .95, 0x6f675c]] }),
    propia(75.9, 80.6, 'portadaTarijaSfeS', 7.9, 0xe9e7e2),
    propia(80.6, 90.4, 'voladaTarijaSfeS', 6.4, 0xe6e4de, libre),
    propia(90.4, 101.5, 'cremaArceTarSfeS', 5.6, 0xdcd0b2, { ...libre, ...esquina(V.arce) }),
  ], { arboles: [55], postes: [6.4, 46.8, 90], aparcar: [51, 60] })),
  ...cuadra(arce, tarija, potosi, acera(-825.4, 1928.48, [
    propia(3, 11.5, 'ocreArceSfeS', 5.6, 0xd8bd92, { ...libre, ...esquina(V.arce) }),
    mo(11.5, 20.3, 3.1, 0xd8bd92, { tejado: { tipo: 'chapa', sube: 1.35, vuelo: .3, color: 0xb3a597, fondo: 7 }, zoc: [.35, 0xb3a78e, 'sillar'], v: [['porton', 16.55, 17.85, .1, 1.95, granate, { hojas: 2, cuart: 4, marco: 0xeee8da, ancho: .09 }]], medidores: [[12, 1.2], [18.55, .6, .36, .55, 0x8f887b]], garabatos: [[12.9, 14.6, .95, 0x9a5a44], [14.6, 16.2, 1.35, 0xa0503f]] }),
    propia(20.3, 29.3, 'arcosArceSfeS', 5.45, 0xdcd5c6, techada),
    mo(29.3, 36.1, 4.85, 0xa93f50, {
      remate: 'pretil', remateColor: 0xddd6c4, pinta: [[29.3, 36.1, 3.1, 3.75, 0xe0d8c4], [29.3, 36.1, 2.4, 2.46, 0xe0d8c4], [29.3, 36.1, 1.2, 1.7, 0xe0d8c4]], zoc: [.75, 0x9d9684, 'sillar', 0xe6ddc8],
      v: [['ventana', 30.55, 32.05, 3, 3.8, 0xe6e0d0, { hojas: 4, cuadros: 2, tile: 'cortina', marco: 0xeee9dc, ancho: .07 }], ['ventana', 33.3, 34.7, 3, 3.8, 0xe6e0d0, { hojas: 4, cuadros: 2, tile: 'cortina', marco: 0xeee9dc, ancho: .07 }], ['reja', 30.2, 31.4, 1.2, 1.8, 0xe6e0d0, { hojas: 4, reja: 0xe6e0d0, marco: 0xeee9dc, ancho: .07 }], ['porton', 32.35, 33.4, .1, 1.75, 0x5a1f28, { hojas: 2, cuart: 4, marco: 0xe0d8c4, ancho: .06 }], ['porton', 34.95, 35.6, .1, 1.7, 0x5a1f28, { hojas: 1, cuart: 4, marco: 0xe0d8c4, ancho: .06 }]],
      medidores: [[34.4, 1.05, .34, .5, 0xb9b0a0]], garabatos: [[33.6, 34.3, 1.75, 0xd9b9b0], [35.65, 36, 1.4, 0xc06a60]], bandas: [[4.75, .1, 0xddd6c4, .08]],
    }),
    propia(36.1, 55, 'tapiaArceSfeS', 4.75, 0xcdbf9f, libre),
  ], { ...cerrada, postes: [25.4] })),
  ...cuadra(potosi, felipe, arce,
    // Medida de sur a norte. La esquina salmón es la misma casa de San Felipe.
    acera(-812.65, 1826.84, del(
      propia(.4, 14.7, 'salmonAltaSfeS', 5.6, 0xcf8a74, techada),
      propia(14.7, 36.4, 'salmonPotosiSfeS', 5.3, 0xcf8a74, { ...libre, ...esquina(C.potosiS) }),
    ), cerrada),
    acera(-817.45, 1863.14, del(
      mo(0, 8, 4.35, 0xcdbf9f, { tejado: { tipo: 'teja', sube: 1.5, vuelo: .4, color: 0xa8806a, fondo: 5.7 }, zoc: [1, 0x8a4438], v: [['ventana', .8, 2.4, 1.3, 3.5, 0x4a2a24, { hojas: 3, cuadros: 5, tile: 'cristal' }], ['ventana', 5.3, 6.8, 1.3, 3.6, 0x4a2a24, { hojas: 3, cuadros: 5, tile: 'cristal' }]], manchas: [[4, 1.5, 1.8, .7, 0x9f9484], [7.4, 1.2, .8, 1.4, 0x9f9484], [.4, 2, .6, .6, 0x9f9484]], garabatos: [[3, 3.9, 2.1, 0x3a3a40]] }),
      mo(8, 9.9, 4.6, 0xb5ab98, { remate: 'pretil', remateColor: 0x9a9080, v: [['chapa', 8.05, 8.75, .1, 3.7, 0x9a5a3a, { hojas: 1 }]], manchas: [[9.3, 3.2, .7, 1.5, 0x8f8676], [9.3, .7, .9, .9, 0x8a4438]] }),
      mo(9.9, 22.9, 5.1, 0xcabfa6, { grietas: [[[15.5, 4.9], [15.7, 4.1], [15.4, 3.3], [15.8, 2.6]], [[18.4, 5], [18.6, 4.4], [18.2, 3.6], [18.5, 3.1]], [[21.7, 5], [21.6, 4.2], [21.9, 3.4], [21.7, 2.4]]], remate: 'pretil', remateColor: 0xa39274, zoc: [.45, 0x93836a, 'mamposteria'], v: [['ventana', 12.35, 14.1, 1.1, 2, 0xc9b98a, { hojas: 4, cuadros: 2, reja: 0xc9b98a, poyo: 0x9a8f7c }], ['tablas', 19.95, 21.45, .1, 2.2, 0x4a2a24, { hojas: 2, marco: 0xa39a88, ancho: .1 }]], medidores: [[22.3, 1.85], [21.9, .85, .5, .85, 0xb9b2a2]], manchas: [[11, .7, 1.7, .6, 0xa89a80], [17, 2.2, 3, 1.6, 0xc6b496]] }),
      mo(22.9, 24.8, 5.3, 0xa38a76, { pinta: [[22.9, 24.8, 2.8, 5.2, 0xb8a090, 'ladrillo', 1.5, 1.1]], v: [['porton', 23.2, 24.35, .1, 2.65, 0x4f2520, { hojas: 1, cuart: 3 }]], medidores: [[24.55, 2.4, .26, .36]] }),
      mo(24.8, 28.6, 4.6, 0xb58270, { fondo: .5, pinta: [[25.1, 28.4, .05, 4.55, 0xd9cfc8, 'ladrillo', 1.5, 1.1]], pilastras: [[25, .26, 0x9d988e, .05], [28.5, .22, 0x9d988e, .05]], placas: [[27.9, 2.5, .5, .5, 0x9a5038, .03]] }),
      mo(28.6, 29.9, 3.5, 0xa39c8e, { fondo: .5, v: [['tablas', 28.9, 29.85, .1, 3.3, 0xb58a3c, { hojas: 2 }]] }),
      mo(29.9, 41.5, 5.2, 0xa3a099, { grietas: [[[36.2, 5.1], [36.1, 4.3], [36.4, 3.7], [36.3, 2.6], [36.6, 1.4]], [[39.6, 5.1], [39.8, 4.2], [39.5, 3.2]], [[33.8, 5.1], [34, 4.4], [33.7, 3.8]]], tejado: { tipo: 'onda', sube: .5, vuelo: .3, color: 0xa39a8c, fondo: 7.5 }, zoc: [.4, 0x948b7d], v: [['cortina', 30.25, 35.1, .1, 3.7, 0xa7a9a6], ['porton', 37.4, 38.5, .1, 2.8, 0x4a3326, { hojas: 2, cuart: 3 }]], medidores: [[39.1, 2.15, .4, .46], [39.1, 1.6, .4, .46]], manchas: [[37.1, 1.2, .5, 2, 0xb9b2a4], [40.4, .5, 1.6, .7, 0x8a7a64]] }),
      propia(41.5, 49.8, 'adobePotosiSfeS', 5.9, 0x9d8370, techada),
      mo(49.8, 52.5, 7, 0xd6ceb8, { remate: 'pretil', remateColor: 0xb0a68c, toldos: [[49.9, 52.4, 3.65, 3.2, .7, 0xb3826a, { faldon: .1 }]], v: [['porton', 50.2, 51.4, .15, 2.8, 0x3f2520, { hojas: 2, cuart: 6, marco: 0xd9cfae, ancho: .16 }]] }),
      mo(52.5, 57.2, 8, 0xd2c9b9, { grietas: [[[56.9, 7.9], [56.8, 6.6], [57.05, 5.6], [56.9, 4.3], [57.1, 3.2], [57, 1.5]], [[52.7, 5.6], [53.8, 5.75], [55, 5.5], [56.6, 5.7]], [[54.6, 3.75], [55.4, 3.95], [56.2, 3.8]]], remate: 'pretil', remateColor: 0xa99c84, v: [['cortina', 54.1, 56, .5, 3.2, 0x5b4038], ['ventana', 52.6, 53, 1.9, 3.2, 0x5b4038, { hojas: 1 }]], manchas: [[53.6, 5.4, 1.2, .3, 0x9a8f7c], [55.8, 3.8, 1, .16, 0x9a8f7c], [56.7, 5, .3, .3, 0x9a8f7c], [53.6, 4.9, .5, 1.3, 0xb09f84]] }),
      mo(57.2, 66.3, 7.8, 0xd2cab8, { grietas: [[[57.4, 7.6], [57.6, 6.4], [57.4, 5.2], [57.7, 4], [57.5, 3.1]], [[60.8, 7.6], [60.6, 6.7], [61, 5.8]]], pegatinas: [[59.35, 1.75, .27, 'AQUÍ', 0x2f73b8]], remate: 'pretil', remateColor: 0x938a78, zocs: [[57.2, 61.7, .8, 0x9a917f, 'piedra']], bandas: [[3.1, .08, 0xa89e8a, .05]], v: [['ventana', 58.5, 60.2, 4.3, 5.7, 0x55382e, { hojas: 3, cuadros: 3, tile: 'cortina' }], ['ventana', 64.3, 66, 5.4, 6.8, 0x55382e, { hojas: 3, cuadros: 2, tile: 'cortina' }], ['tienda', 58.85, 59.95, .1, 2.6, 0x8f887a, {}], ['chapa', 61.9, 63.7, .1, 3.3, 0x7a2c36, { hojas: 2 }], ['ventana', 64.4, 65.5, 3.05, 3.45, 0x9aa09a, { hojas: 4, tile: 'cristal' }]], manchas: [[62.2, 5.7, 1.6, 1.6, 0xb3a790], [65, 2.6, 1.9, 3, 0x9d9a92], [58, 3.2, 1.2, .5, 0xaea38d], [61.4, 1.5, .8, 2.2, 0x9d9a92]], medidores: [[65.6, 1.35, .34, .6]] }),
    ), cerrada)),
]
