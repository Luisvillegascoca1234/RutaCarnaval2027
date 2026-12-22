import { LAD } from './casas'
import { calle, este, lote, norte, rotulo, sur, tapia } from './lote'

// Medias cuadras entre Velasco Galvarro y Raika Bakovic. La mitad que da a
// Velasco ya tenía estudio y se conserva; aquí va la que llega a Raika. En
// 1 de Noviembre y Villarroel hay panorámicas de frente; en las demás
// transversales las fachadas se leen al sesgo desde el cruce con Raika y se
// miden sobre el satélite.
const cal = 0xe6e2d8, crema = 0xdacdb0, adobe = 0xa8927a, gris = 0xa79f93, ocre = 0xc79a4e, chapa = 0x8c8f90, losa = 0xb5aea2
const libre = { postes: [], arboles: [], aparcar: [] }
// Las abscisas siguen contando sobre la acera entera, `largo` incluido.
const media = (conservar, largo, ini, datos = {}) => ({ retorno: 'inicio', conservar, largo, ini, ...libre, ...datos })
const obra = (n, t) => Array(n).fill(t)

export const mediasCuadras = [
  ...calle('AV. HÉROES DEL CHACO', 'BORDE NORTE', 'CALLE DE LOS TALLERES',
    este('-5.04,46.31', [
      // Vallas de calamina, gris y oxidada, con carteles pegados.
      tapia(6.8, 3, chapa, 'g2.2x2.95*3@.1-6.7:z', { coro: 0x7a7672, rot: [[2.2, 1.6, .7], [3.8, 1.4, 1.1], [5.6, 1.8, .9]].map(([s, y, h]) => ['', s, y, 1.1, h, 0x9fb1bd, 0, .09]) }),
      tapia(20.6, 3, 0x6b4632, 'g2.2x2.95*4@6.8-15.6:m g1.2x2.95@16.4:z g1.8x2.95*2@17-20.6:m', { coro: 0x5d4034, rot: [[9.6, 1.7, 2.6, .8], [12.6, 1.5, 3, .8], [14.8, 1.3, 1.2, .7], [18.4, 1.9, 1.2, 1.2]].map(([s, y, a, h]) => ['', s, y, a, h, 0x8aa6b8, 0, .09]) }),
      tapia(23.5, 2.9, 0x84898a, 'g1.4x2.85*2@20.6-23.4:z', { coro: 0x7a7672 }),
    ], media(9, 129.34, 0, { retorno: 'fin', postes: [5.6] }))),
  ...calle('CALLEJÓN DE LOS TALLERES', 'AV. HÉROES DEL CHACO', 'CALLE DE LOS TALLERES',
    este('32.55,137.38', [
      // Costado ciego de la nave: ladrillo con vigas y pilares de hormigón.
      lote(70.8, 6, LAD, '', null, { lad: 1, bandas: [[2.9, .26, 0xaea89d, .05], [5, .2, 0xaea89d, .05]], cub: ['agua', .7, 0x8a7f76, .3], fondo: 12 }),
    ], media(4, 70.76, 47.2, { eje: '' }))),

  ...calle('AV. VILLARROEL', 'VELASCO GALVARRO', 'RAIKA BACKOVIC',
    norte('61.11,190.56', [
      // Galpón de paredes desconchadas y la nave del viejo mural de telefonía.
      lote(73, 5.6, 0xb8ab95, 'a1.6x2.2@65.4:r c1.7x2.3@68.7:g p.8x2.1@70.3:v g1.7x2.6@71.9:n', null, { cub: ['hastial', 3.4, 0x8f857b], fondo: 14, pinta: [[64, 66.6, 3.6, 5.2, 0x93b0ba], [70.9, 72.9, .3, 5.3, 0x9aa886], [67.2, 69.4, 4, 5.3, 0xc9c0ae], [68.37, 68.45, 6.48, 6.68, 0xa53a35]], rota: [[63.4, 72.8, 2.7, 5.5, 14], [66, 70.4, 5.6, 7.4, 6]], tigo: [[67.1, 2.4, .34]], rot: [rotulo('', 68.1, 7.4, 2.5, .8, 0x4f7f58, 0xffffff, .05), rotulo("GOLD'S GYM", 68.1, 6.35, 3.7, .8, null, 0xa53a35), rotulo('GUARDA EQUIPAJES', 68.7, 3, 2.3, .45, 0xe9e6da, 0x3a3430)] }),
      lote(86.3, 5.4, 0xc2c0b6, '', null, { cub: ['hastial', 4.1, 0x8f857b], fondo: 14, pinta: [[73.2, 86.2, .1, 1.1, 0x8f9f86], [73.8, 76.9, 3.6, 5.3, 0x8fae84], [78.7, 80.6, 6.35, 7.1, 0x3b3a36]], disco: [[78.6, 4.5, 1.05, 0x3a6f96], [81.6, 5.9, .95, 0xc98f92], [84.1, 4.3, 1, 0x4f9a6c], [79.4, 2.3, 1.1, 0xd0a184]], rot: [rotulo('En VIVA|un MUNDO de|BENEFICIOS', 75.3, 4.45, 3, 1.5, null, 0x54785a), rotulo('VIVA', 78.6, 4.5, 1.4, .5, null, 0xe6ebe8, .04)], rota: [[73.4, 86, .5, 5, 14]], toldos: [[80, 3.2, 2.3, 0x2c4fa6, 1.3], [83.8, 3.6, 2.2, 0x2c4fa6, 1.3]] }),
      // Costado del esqueleto de cinco plantas de la esquina.
      lote(99.8, 20.5, 0xb9745b, 'g2x2.6@87.4:z g2x2.6@89.5:z g3.6x2.7@92.6:o g2.1x2.6@95.8:z g2.1x2.6@98.1:z h2.6x.8^2.9*4:b', ['h3.5x2.5^1.5*3', ...obra(4, 'h3.5x1.9^1*3')], { base: 4, vu: 1, lad: 1, pinta: [[86.3, 99.8, 0, 2.6, chapa], [86.3, 99.8, 2.62, 3.9, cal], [86.3, 99.8, 4, 5.5, 0xe9e6df]], pret: 1.1, fondo: 11, varillas: 1, toldos: [[89, 2, 2.2, 0x2c4fa6, 1.2], [97.6, 1.6, 2.1, 0xd0693a, 1.2]] }),
    ], media(5, 99.84, 63.2)),
    sur('-41.15,200.1', [
      // Las casas quedan detrás de una vereda ancha que se estrecha hacia el oeste.
      tapia(10.4, .14, losa, '', { coro: losa, casa: { d: 5.8, h: 6.6, color: 0xddd5c2, s: [2.4, 10.4], hondo: 8, baja: 'm1.3x2.2@3.6:o p1.3x2.2@6.4:r r1.5x1.5@8.8:o', altas: 'v.9x1.3@3.6:o v1.5x1.3@6.4:o v1.5x1.3@8.8:o', base: 3.1, pret: .35, zoc: [1, 0xa49883], bandas: [[6.35, .2, 0x8d6a52]], tq: [[4.4, 6.6], [5.7, 6.6]], lat: 0xddd5c2 } }),
      tapia(18.2, .14, losa, '', { coro: losa, casa: { d: 5.5, h: 4.7, color: 0x678a4a, s: [10.4, 18.2], hondo: 8, baja: 'p1x2.1@11.6:m r1.6x1.2@14:n g2.6x2.4@16.5:o', base: 4.7, pret: .3, pinta: [[15.2, 17.9, 2.75, 4.2, 0x9aa04a], [12.4, 15, .1, 1, 0xb3b79c]], disco: [[13.3, 3.6, .95, 0xdf9a3c], [12.7, 2.5, .42, 0xe3bd4f], [13.9, 2.5, .42, 0x9ab04a]], rot: [rotulo('JUGOS', 13.3, 4.2, 1.2, .35, null, 0xf0ead0), rotulo('Del Trópico', 13.3, 3.65, 2.9, .75, null, 0x2c5f8c), rotulo('Dale sabor a tu vida!', 13.3, 3.05, 2.6, .36, null, 0xf4f0dc)] } }),
      tapia(23.5, .14, losa, '', { coro: losa, casa: { d: 5, h: 4.7, color: 0x9db9c6, s: [18.2, 23.5], hondo: 8, baja: 'p1x2.1@20.4:n', base: 4.7, pret: .3, pinta: [[18.5, 19.6, .7, 2.6, 0x6f9ab4], [21.2, 23.2, .5, 2.6, 0x6f9ab4], [18.5, 23.2, 2.75, 3.25, 0xc9b56a]], rot: [rotulo('SETRAE ORURO', 20.9, 4.05, 4.7, .7, null, 0x2f6290), rotulo('SERVICIO TURÍSTICO', 20.9, 3, 4.2, .4, null, 0x39506a), rotulo('DESTINOS', 19.05, 2.35, .95, .25, null, 0xeef1ee)] } }),
      tapia(35, .14, losa, '', { coro: losa, casa: { d: 2.4, h: 16.4, color: 0xd99c86, s: [23.6, 35], hondo: 12, baja: 'c2.2x2.4@25.2:g p1.1@27.2:b c2.2x2.4@29.4:g c2.2x2.4@32.2:g p1@34.2:b', altas: obra(4, 'v1.6x1.5@24.8:k w4.6x1.7^.7@29.3:k v1.6x1.5@33.8:k'), base: 3.4, pret: .4, vu: .4, zoc: [3.2, 0xc8743c], losas: 0xe3cdb8, mira: 0xd99c86, tigo: [[34.4, 2.9, .4]], toldos: [[29.4, 2.4, 2.75, 0xe3d9c0], [32.2, 2.4, 2.75, 0xe3d9c0]], lat: 0xb98272 } }),
    ], media(5, 94.65, 0, { arboles: [6.5], postes: [1, 32.5] }))),

  ...calle('AROMA', 'VELASCO GALVARRO', 'RAIKA BACKOVIC',
    norte('30.65,302.1', [
      tapia(57.8, 3.2, 0xc4a596, 'g2.6x2.4@51.4:r', { casa: { d: 5, h: 3.4, color: adobe, s: [49, 57], cub: ['chapa', 1.1, 0xa39b90] } }),
      lote(66.5, 7, ocre, 'g2.6x2.4@60:m p@62.6:m v1.4x1.2@64.8:m', 'v1.6x1.3*3:m', { base: 3.2, pret: .5, lat: LAD }),
      lote(71, 12, LAD, 'g2.4x2.4@68.8:g', 'h1.7x1.3*2', { n: 3, base: 3.1, lad: 1, varillas: 1, fondo: 10 }),
      lote(81.5, 13.4, 0xaca79c, 'h2.8x2.5^.1*3@71.4-81.2', ['', '', ''], { base: 3.2, pret: .3, vid: [[71.3, 78, 5.4, 13, 0x6f8dab, 5, 7, .14]], pinta: [[78, 81.5, 3.3, 13.2, 0xa39d92]], losas: 0x9f998e, bandas: [[3.2, .3, 0xaea89d]], lat: 0xaaa599, varillas: 1, fondo: 11 }),
      lote(95.9, 4, 0xcf7035, 'r.8x.9^1.3@83:n p.9x1.8@84.8:n r.8x.9^1.3@86.6:n p.9x1.8@88.6:n r.9x.9^1.2@90.8:n p1.1@93:n', null, { fondo: 5, cub: ['chapa', .4, 0x9c9489], zoc: [.6, 0xa8552c], bandas: [[2.55, .06, 0xa8552c, .06]], rot: [rotulo('BAR RESTAURANT MIAMI', 90, 3.15, 11, .75, null, 0x5a2a1e), rotulo('HUARI', 87.6, 2.2, 1.3, .4, 0xe6e1d2, 0xa3322c)] }),
    ], media(4, 95.89, 48.3)),
    sur('-66.67,289.6', [
      lote(3.1, 3.2, 0xdedbd2, 'g1.1x1.9@1.8:b', null, { rota: [[.2, 1.2, 1.6, 3, 3]], fondo: 5 }),
      lote(16.3, 5.4, 0xeceae4, 'j1.9x2.2@4.6:a p.9@7.6:o g2.9x2.2@10.8:r p.9@13:o p.9@14.8:g', 'v1.6x1.2@4.6:g f2x1.2@8.7:g v.7x1.2@11.3:g v1.1x1.2@13:g f1.6x1.2@14.9:g', { base: 2.7, vu: .5, pret: .3, pilas: [[10.4, .2, 0xe3e0d8, .1], [12.1, .2, 0xe3e0d8, .1], [13.8, .2, 0xe3e0d8, .1]], cub: ['chapa', .9, 0xa8786c], lat: 0xdedbd2 }),
      lote(18.2, 3.7, cal, 'p@17.2:m', null, { fondo: 6 }),
      lote(27.5, 9.4, 0xcbbd9e, 'g2.2x2.3@19.8:r a2x2.2@22.8:n a2x2.2@25.8:n', obra(3, 'v1x1.1@19.4:n f5.6x1.4^.45@24.4:n'), { base: 3, vu: .4, pret: .35, losas: 0xb9ab8c, toldos: [[22.8, 2.4, 2.6, 0xb03330], [25.8, 2.4, 2.6, 0xb03330]], lat: LAD, fondo: 11 }),
      lote(31.7, 3.7, cal, 'g2.2x2.3@29.6:g', null, { fondo: 6 }),
      lote(35.5, 7, 0xe9e7e0, 'p@32.6:m v1.3x1.1@34.3:m', ['v1.2x1*2:m', 'v1.2x1*2:m'], { base: 2.7, pret: .2, lat: LAD }),
      tapia(47.9, 3, 0xcdbf9f, 'g2.8x2.4@44:r', { casa: { d: 4, h: 3.2, color: adobe, s: [36.4, 42], cub: ['chapa', 1, 0xa39b90] } }),
    ], media(4, 96.68, 0))),

  // La transversal entre Aroma y Rodríguez no lleva nombre en el mapa.
  ...calle('TRANSVERSAL ENTRE AROMA Y RODRIGUEZ', 'VELASCO GALVARRO', 'RAIKA BACKOVIC',
    norte('19.56,347.07', [
      lote(63, 8.5, LAD, 'g2.4x2.4@58.6:g p@61:m', 'h1.7x1.3*2', { n: 2, base: 3, lad: 1, varillas: 1 }),
      lote(73, 11, 0xc9b391, 'g2.6x2.5@65:m p1@67.6:m c2.4x2.5@70.6:g', ['v1.7x1.4*3:n', 'v1.7x1.4*3:n', 'v1.7x1.4*3:n'], { base: 3.2, vu: .5, pret: .3, losas: 0xb5a07e, lat: LAD, fondo: 10 }),
      tapia(86.5, 3.5, 0xcdbf9f, 'g2.8x2.5@83.6:r p@75.4:m', { casa: { d: 1.2, h: 3.6, color: 0xcdbf9f, s: [73.6, 86], hondo: 8, cub: ['chapa', 1.2, 0xa9a298] } }),
      lote(92, 8.1, 0xc9c0ae, 'a1.8x2@87.8:n a1.8x2@90.4:n', 'e.9x3.6^.9@88:n e.9x3.6^.9@90.4:n', { base: 2.3, vu: .7, pret: .4, lat: LAD }),
      lote(94, 3.2, 0xb7b0a4, 't1.7x2.6^.1@93:n', null, { fondo: 4 }),
      // Costado del edificio en obra de la esquina.
      lote(101.3, 13.6, 0xaea79c, 'h2.6x2.6@95.8:g h2.6x2.6@99.2:n', ['f6x2.2^.3:g', 'h2.6x2.2^.4*2', 'h2.6x2.2^.4*2'], { base: 3.1, vu: .8, bandas: [[3.1, .5, 0xa92a2c, .16], [6.2, .45, 0xa92a2c, .16]], losas: 0xb8b1a5, varillas: 1, pinta: [[94, 101.3, 0, 2, chapa]] }),
    ], media(5, 101.29, 56.7, { eje: '' })),
    sur('-81.72,331.05', [
      lote(12.4, 8.2, 0xd6d1c5, 'p@2:m v1.4x1.2@4.4:m j2.6x2.4@8.6:g p@11.2:m', 'v1.5x1.3@2.2:m v1.5x1.3@5:m v1.5x1.3@8:m v1.5x1.3@10.8:m', { base: 3.3, pret: .5, rot: [['', 6.6, 3.5, 1.6, .7, 0x2f5fa3, 0xffffff, .1]], casa: { d: 4, h: 9.4, color: 0xc4803a, s: [1, 12], cub: ['chapa', .8, 0xc98a45], hondo: 5 } }),
      lote(17.5, 6.4, 0xc4806f, 'p1@13.6:o g1.8x2.3@15.8:o', 'e1.1x2.2^.4@13.9:o e1.1x2.2^.4@16.2:o', { base: 2.9, pret: .3 }),
      lote(25.9, 8.5, 0xe6e3da, 'g2.4x2.4@19.2:g p1@21.6:b c2.2x2.4@24:g', ['v1.7x1.4*3:b', 'v1.7x1.4*3:b'], { base: 3, vu: .4, pret: .3, losas: 0xcfcabd, rot: [['', 25.5, 4.4, .9, .9, 0xe3bf3a, 0xffffff, .7]], lat: LAD, casa: { d: 3, h: 9.9, color: 0xe6e3da, s: [19, 24], hondo: 5 } }),
      tapia(34.6, 3.5, 0xc7a99a, 'g2.6x2.4@28.4:r p@32.6:m', { casa: { d: 4, h: 3.6, color: 0xb9a08e, s: [26.6, 34], cub: ['chapa', 1.1, 0xa39b90] } }),
      tapia(44.7, 2.9, 0xc9c6bd, 'g2.8x2.4@41.4:g', {}),
    ], media(5, 101.52, 0, { eje: '' }))),

  ...calle('RODRIGUEZ', 'VELASCO GALVARRO', 'RAIKA BACKOVIC',
    norte('0.34,423.98', [
      lote(54, 6.6, 0xe6e2d8, 'p@51.8:r', 'v1.3x1.2@52.4:r', { base: 3.1, pinta: [[50.9, 51.6, 0, 6.4, 0x7d2f35], [53.2, 53.9, 0, 6.4, 0x7d2f35]] }),
      lote(64, 9.8, 0xcfa648, 'g2.4x2.5@55.8:m p1.1@58.4:m c2.4x2.5@61.6:g', ['b1.2x2.1@56.6:m v1.4x1.4@59:m b1.2x2.1@61.6:m', 'b1.2x2.1@56.6:m v1.4x1.4@59:m b1.2x2.1@61.6:m'], { base: 3.2, vu: .5, pret: .3, losas: 0xe6d9ac, gab: [[54.2, 58.8, 1.7, 0xa35f45, 8], [59.2, 63.8, 1.7, 0xa35f45, 8]], lat: LAD, fondo: 10 }),
      lote(68.5, 12.5, 0xcbb98c, 'g2x2.4@65.4:m p1@67.5:m', obra(3, 'v1.6x1.5@65.3:n v1.3x1.5@67.4:n'), { base: 3.2, pret: .4, vu: .4, pilas: [[64.2, .3, 0xb59f6c, .1], [68.3, .3, 0xb59f6c, .1]], lat: LAD, fondo: 10 }),
      lote(77, 7.3, 0xb7ab92, 'v1.3x1.1@69.6:n p@71.2:m v1.3x1.1@72.9:n g2.2x2.3@75.4:g', 'v1.5x1.4@70:n v1.5x1.4@72.6:n v1.4x1.4@75.4:n', { base: 3.1, pret: .3, lat: LAD, cub: ['agua', -1, 0x9a8f80] }),
            lote(84.9, 8.4, 0xb98a48, 'p1@78:m v1.4x1.3@79.8:n g2.4x2.4@82.4:n p@84.3:m', ['v1.5x1.4@79:n v1.5x1.4@81.8:n v.9x1.4@84:n', 'v1.5x1.2@79:n v1.5x1.2@81.8:n v.9x1.2@84:n'], { base: 3.1, vu: .5, pret: .3, pinta: [[78.2, 79.8, 3.2, 3.85, 0x77603f], [81, 82.6, 3.2, 3.85, 0x77603f], [78.2, 79.8, 5.8, 6.35, 0x77603f], [81, 82.6, 5.8, 6.35, 0x77603f], [80.1, 80.7, 3.6, 7.9, 0xa57c46]], disco: [[78.3, 7.95, .38, 0x77603f], [80.4, 7.95, .38, 0x77603f], [83.2, 7.95, .38, 0x77603f]], losas: 0x9c7a48, zoc: [2.8, 0xc9a05a], lat: 0xb5a894 }),
      lote(89.7, 5.3, 0xc9803a, 'p1x2.2@86.4:n/m v1x1@88.6:n/m', 'v.9x1.2@85.8:n/m f2.4x1.2@88.1:n/m', { base: 3, pret: .35, zoc: [.8, 0xb0a08c], bandas: [[5.1, .16, 0xe6e0d2, .12]] }),
      lote(95.7, 11, 0x7f3f45, 'c2.6x2.5@91.5:r v1.4x1.2@94.2:n', ['f2.2x1.3^1.1@91.2:a f2.2x1.3^1.1@94.2:a', 'f2.2x1.3^1.1@91.2:a f2.2x1.3^1.1@94.2:a', 'f2.2x1.3^1.1@91.2:a f2.2x1.3^1.1@94.2:a'], { base: 3.4, pret: .3, vu: .5, ca: 0x84464f, pinta: [[89.9, 95.5, 2.7, 3.3, 0xc9b06c, 'piedra'], ...[3.55, 5.98, 8.42].flatMap((y) => [[90.1, 92.3, y, y + .85, 0xd6c08a, 'piedra'], [93.1, 95.3, y, y + .85, 0xd6c08a, 'piedra']])], lat: LAD, fondo: 10 }),
      // Costado de la esquina roja y verde.
      lote(100.9, 4.4, 0xb9443a, 'c1.4@97.2:k c1.3@99.6:k', 'v1@97.2 v1.1@99.6', { base: 2.9, ca: 0xa1ad55, vu: .35, cub: ['chapa', .4, 0xb7b0a5] }),
    ], media(4, 100.86, 50.8)),
    sur('-100.57,408.16', [
      lote(1.6, 5.7, 0xd5834a, '', 'v.9x1.2@.8:n/m', { base: 3, mold: 0xefe8d8, zoc: [.55, 0x8a453c] }),
      lote(6.8, 4, 0xd5834a, 'r.9x1.2@2.2:m/m p.95@3.2:m/m p1x1.9@5.4:m/m', null, { fondo: 6, mold: 0xefe8d8, zoc: [.55, 0x8a453c], cub: ['teja', .7, 0x9a5a48] }),
      lote(11.5, 5.3, 0xd5834a, 'p1x2.1@7.6:m/m r.9x1@9.8:m/m', 'v1.7x1.3@9.8:m/m', { base: 2.9, mold: 0xefe8d8, zoc: [.55, 0x8a453c] }),
      lote(14.6, 5.9, 0xdcd0b8, 'g2.2x2.4@13:m', 'v1.1x1.1@13:m/m', { base: 3.1, zoc: [.5, 0x8a6a5c] }),
      lote(23.8, 3.9, 0xd9cbb0, 'p@16.8:m r1.1x1@19.5:m p1@23:m', null, { fondo: 7, zoc: [.45, 0x8a6a5c], bandas: [[3.75, .14, 0xb9a98c]] }),
      lote(33, 9.6, 0x8f877b, 'g2.2x2.5@25.4:n p1.1@28.4:n c2.6x2.4@31:g', ['', ''], { base: 3.1, pret: .3, vu: .4, vid: [[24.2, 32.8, 3.3, 9.3, 0x3a4048, 6, 5, .12]], rot: [['', 28.8, 4.6, .6, 2.6, 0xb23330, 0xffffff, .7]], lat: 0x8f8578, fondo: 12 }),
      lote(34.4, 7, crema, '', 'v.9x1.2@33.7:m', { base: 3 }),
      lote(49.4, 5.5, 0xc4754a, 'g2.6x2.3@37:m v1.4x1.1@40:m p@42.6:m g2.6x2.3@46.4:m', 'v1.4x1.1*5:m', { base: 2.9, pret: .2, zoc: [2.5, 0xb9966a], lad: 2 }),
    ], media(4, 100.15, 0))),

  ...calle('LEÓN', 'VELASCO GALVARRO', 'RAIKA BACKOVIC',
    norte('-46.81,545.98', [
      lote(58.5, 6.7, 0xc9a04e, 'p@52.4:m v1.2x1.1@54.3:m g2.5x2.3@56.9:g', 'v1.3x1.2*3:m', { base: 3.1, pret: .5, casa: { d: 6.5, h: 8.2, color: LAD, lad: 1, s: [51, 58], altas: 'h1.6x1.2*2', base: 5.4, hondo: 4 } }),
      lote(66.6, 4.6, 0xcbbd9c, 'a1.6x2.2@60.6:n p1.1x2.2@63.4:n v1.2x1.1@65.4:m', null, { fondo: 7, bandas: [[4.45, .16, 0xa39478]], zoc: [.5, 0x9d958a] }),
      lote(76.6, 4.8, 0xa89d92, 'p1x2.1@70.3:n p1x2.1@73.6:n', null, { rota: [[67, 76.4, .5, 4.4, 10]], zoc: [.5, 0x8f867b], fondo: 7, bandas: [[4.65, .16, 0x8d8378]] }),
      lote(80.7, 4.7, 0xb5a798, 'p1.1x2.1@77.4:n p1x2.2@79.6:o', null, { rota: [[76.8, 80.5, 2.4, 4.4, 5]], zoc: [.5, 0x8f867b], fondo: 7, bandas: [[4.55, .16, 0x968b7e]] }),
      lote(85.7, 4.9, 0x23495c, 'g2x2.2@83.8:n', null, { pinta: [[81, 82, .3, 2.5, 0x3f7f68], [82.6, 85.1, 2.35, 3, 0x4f8a72]], disco: [[81.8, 3.9, .52, 0xe8ebe8], [81.8, 3.9, .44, 0x2f5fae]], bandas: [[2.35, .1, 0x6fa38c, .2]], fondo: 7, zoc: [.4, 0xa59d90] }),
      lote(89.1, 4.9, 0x2a48a4, 'r1.5x1.1@86.7:b', null, { tigo: [[88.1, 3.3, .78]], zoc: [.5, 0xa59d90], fondo: 7 }),
    ], media(4, 89.06, 50.9)),
    sur('-138.65,545.65', [
      lote(4.1, 3.9, 0xb8a487, 'p1x1.9@2.6:v', null, { rota: [[.2, 4, .4, 3.4, 5]], zoc: [.5, 0x9d8d76], fondo: 6, casa: { d: 4, h: 5, color: LAD, lad: 1, s: [-1, 5], altas: '', base: 3, hondo: 4 } }),
      lote(11.2, 5.2, 0xc3cbcd, 'a2x2@7:r p@9.8:g', null, { pinta: [[4.2, 11.1, 0, 1, 0xb23a3c], [4.2, 11.1, 1, 2.5, 0xe6e4de], [4.2, 11.1, 3.1, 3.25, 0xa7b0b3]], toldos: [[7, 3, 2.95, 0xb5272b, 1.1]], rot: [rotulo('Coca-Cola', 7, 2.62, 1.8, .4, 0xb5272b, 0xf4f1e8, 1.16)], disco: [[10.3, 1.9, .36, 0xc23338]], fondo: 7 }),
      tapia(16.2, 2.6, 0x9d8a72, 'g1.6x2.3@12.1:z', { coro: 0x7a6a58, casa: { d: 1.6, h: 3.6, color: 0x8d7a64, s: [11.6, 16], baja: 'p@13:n v1.4x1@14.8:m', cub: ['onda', .5, 0xb39a72], hondo: 6 } }),
      tapia(20.6, 1.9, chapa, 'g2.1x1.85*2@16.3-20.5:z', { coro: 0x7a7672 }),
      tapia(23.1, 3, 0xcdbd9e, 'p@22:m'),
      lote(29.7, 5.6, 0x6fb5a8, 'p1x2.1@24.4:r c2x2.2@26.6:g p1@28.9:r', 'v1.3x1.1@24.8:b v1.3x1.1@27:b v1.1x1.1@28.9:b', { base: 2.8, pret: .3, bandas: [[2.75, .16, 0xdfe6e0, .1]] }),
      lote(34.8, 5.6, cal, 'g1.9x2.2@31.2:n p1x2.2@33.7:n', 'v1.3x1.1@31.2:n v1.3x1.1@33.6:n', { base: 2.8, pret: .3 }),
    ], media(5, 92.81, 0, { arboles: [15.1, 29.1] }))),

  ...calle('1 DE NOVIEMBRE', 'VELASCO GALVARRO', 'RAIKA BACKOVIC',
    norte('-60.11,674.68', [
      lote(58.3, 12.2, 0xcfc8b8, 'j2.4x2.6@50.3:g j2.2x2.6@53:n s2.9x2.5@56.1:n', ['', '', ''], { base: 3.2, pret: .2, pinta: [[54.8, 57.4, .35, 2.5, 0x1f2124]], vid: [[49.2, 51.4, 3.6, 5.6, 0x3a4350, 1, 1, .03], [54.6, 57.6, 3.6, 5.6, 0x3a4350, 1, 1, .03], [51.8, 54.2, 3.2, 12, 0x4a5a70, 2, 6, .35], [48.9, 51.7, 6.1, 12, 0x2b2f4c, 2, 3, .85], [54.3, 58, 6.1, 12, 0x2b2f4c, 3, 3, .85]], bandas: [[2.95, .28, 0xdcd6c6, .12]], pilas: [48.95, 51.6, 54.4, 58.05].map((s) => [s, .45, 0xd6cfbe, .1]), rot: [rotulo('CRISTAL', 56.1, 2.1, 1.9, .5, null, 0xc4a75a, .06), rotulo('DISTRIBUCIONES', 56.1, 1.68, 2, .28, null, 0xc4a75a, .06), rotulo('AZTECA   MACONAL', 56.1, 1.2, 2.2, .24, null, 0xe9e8e2, .06)], lat: LAD, fondo: 11 }),
      lote(62.3, 8.1, 0xdcc99a, 'm2.6x2.4@60.3:m', ['v1.7x1.2@60.1:b', 'v1.7x1.2@60.1:b'], { base: 3, pret: .3, pilas: [[58.45, .14, 0x4f3a30, .1]], pinta: [[59, 59.14, 3.2, 7.8, 0x4f3a30], [61.1, 61.24, 3.2, 7.8, 0x4f3a30]], zoc: [.7, 0x8f8a84], lat: LAD }),
      lote(69.4, 8.4, 0xddd0a8, 'p.9@62.9:n p@64.3:m r1.3x1.2@65.7:n p@67:m r1.4x1.2@68.5:n', ['v1.6x1.2@63.3:b v1.5x1.2@65.8:b v1.5x1.2@68.3:b', 'v1.6x1.2@63.3:b v1.5x1.2@65.8:b v1.5x1.2@68.3:b'], { base: 3, pret: .3, zoc: [.8, 0x8f8a84], bandas: [[5.6, .16, 0x4f3a30, .3], [8.2, .2, 0x4f3a30, .2]], pinta: [62.5, 64.5, 67, 69.2].map((s) => [s - .1, s + .1, 5.7, 8.1, 0x4f3a30]), lat: LAD }),
      lote(76.2, 4.6, 0xcfb05c, 'r1.6x1.1@71.7:n p@74.6:m', null, { fondo: 7, zoc: [.5, 0xd9d5ca], pinta: [[69.5, 76.1, .5, 2.55, 0xd9c890]], rota: [[70, 76, 2.4, 3.6, 5]], bandas: [[4.45, .16, 0x8f857b]] }),
      lote(86.8, 4.5, 0x7fa394, 'p@77.2:m v1.2x1.1@79:n p@81.4:m r1.6x1.1@84.6:n', null, { fondo: 7, zoc: [.5, 0xd9d5ca], pinta: [[76.3, 86.7, .5, 2.4, 0xd6cba4], [79.4, 86.7, 2.45, 4.4, 0xb4bab0, 'ladrillo']], rota: [[76.6, 86, 2.3, 4.3, 8]] }),
      lote(103.3, 10.6, LAD, 'm2.6x2.6@89:y m1x2.5@91.5:y r1.9x1.5@94.6:n r1.9x1.5@97.4:n p1.4x2.3@101.4:y s1.6x1.8@99.7:b', ['h3x1.7^.9@89.4 h1.9x1.4@93 h2x1.6@96.6 h2.6x2.2^.3@101.2', 'h3x2^.1@89.4 h2.4x2^.1@93 h2.6x2^.1@96.8 h2.6x2^.1@101.2'], { base: 3.4, lad: 1, vu: .5, pret: .5, pinta: [[86.8, 103.3, 0, 3.3, 0x9a968e], [86.8, 103.3, 3.42, 4.1, 0xa39e95]], zoc: [.7, 0xc4a596], varillas: 1, rot: [rotulo('FARMACIA|MAGONI', 101.6, 4.1, 2.6, 1.2, 0xe6e9ee, 0xb03a3a, .12)], fondo: 11 }),
    ], media(4, 103.27, 48.7)),
    sur('-168.58,656.54', [
      tapia(16.1, 3.3, 0xd3cdc0, '', { coro: 0xa58d73, pinta: [[0, 3.2, 0, 3.3, adobe]], rota: [[1, 15.8, .2, 1.2, 12]], rot: [rotulo('WACKER', 5.8, 1.5, 2.9, .55, null, 0x7d7a74), rotulo('EQUIPOS DE|CONSTRUCCIÓN', 11.2, 1.75, 5.4, 1.5, null, 0x7d7a74)] }),
      lote(26, 4.4, 0xc4baa8, 'r1.5x1.2@17.9:b p@20:z p@22.8:z r1.3x1.2@24.8:b', null, { fondo: 7, rota: [[16.4, 25.8, 2.4, 4.2, 9]], bandas: [[4.3, .14, 0x9a8a72]] }),
      lote(34.8, 5.9, 0xbdb2a2, 'r1.6x1.3@28.4:k r1.6x1.3@32.6:k', 'v1.8x1.3@28.4:c v1.8x1.3@32.6:c', { base: 3, pret: .35, pilas: [26.2, 29.9, 31.1, 34.6].map((s) => [s, .22, 0xc9bfae, .12]), bandas: [[3, .2, 0xa3988a, .14], [5.6, .3, 0xa58a72, .3]], zoc: [.7, 0xa39b90], lat: adobe }),
      tapia(42.8, 2.6, 0xa9aeb0, 'g2x2.56*4@34.8-42.8:z', { coro: 0x8a8580 }),
      lote(48.8, 21.6, 0xa9aaa6, 'p.9x2.2@43.6:c g2.4x2.5@47:z h2.6x.6^2.75@44.3 h2.3x.6^2.75@47.4', obra(6, 'v2x1.4@44.4:b v2x1.4@47.2:b'), { base: 3.6, vu: .6, pret: .4, losas: 0x98938a, lat: LAD, fondo: 12, pilas: [[42.95, .24, 0x9c9d9a, .12], [48.65, .24, 0x9c9d9a, .12]] }),
      lote(51.8, 4.5, 0xcfc6b4, 'g2.6x2.6@50.2:r', null, { fondo: 7, rota: [[48.9, 49.2, .5, 3, 2]] }),
      lote(55.8, 6.5, 0xd8cfb8, 'm2x2.4@53:c p@55:c', 'v1.7x1.3@53:b v.9x1.3@55.1:b', { base: 2.9, vu: .5, pret: .6, pinta: [[52, 54, 3, 3.7, 0xdcdccf, 'ladrillo'], [54.4, 55.6, 3, 3.7, 0xdcdccf, 'ladrillo'], [52, 54, 5.3, 6.3, 0xd6b493]], pilas: [[51.95, .22, 0x5f9a90, .1], [54.2, .3, 0x5f9a90, .1], [55.65, .22, 0x5f9a90, .1]], bandas: [[2.95, .2, 0x5f9a90, .1]], gab: [[52.4, 54, .5, 0x5f9a90, .4]], lat: LAD }),
    ], media(4, 104.57, 0))),

  ...calle('HERRERA', 'VELASCO GALVARRO', 'RAIKA BACKOVIC',
    norte('-90.1,784.63', [
      lote(61, 5.5, 0xa58a72, 'g2.6x2.4@51:r p@54:m v1.3x1.1@56.6:m v1.3x1.1@59:m', 'v1.4x1.1*4:m', { base: 2.9, pret: .3, casa: { d: 6, h: 7.4, color: LAD, lad: 1, s: [49, 60], altas: 'h1.6x1.2*3', base: 4.6, hondo: 5 } }),
      lote(72.7, 3.6, ocre, 'p@63:m v1.3x1.1@66:m p@69:m v1.2x1.1@71.2:m', null, { fondo: 6, cub: ['chapa', .8, 0xa39b90] }),
      lote(84.6, 6.7, 0x8fc3a4, 'm2.6x2.5@74.6:m p@77.6:m v1.4x1.2@80:m v1.4x1.2@82.8:m', 'v1.5x1.3*4:m', { base: 3.2, pret: .4, bandas: [[3.2, .16, 0xe3e6da]] }),
      lote(93, 8.3, 0xb5584e, 'c2.2x2.5@86.2:g m2.6x2.6@90.6:m', ['b1.2x2.1@86.4:m v1.4x1.4@88.8:m b1.2x2.1@91.4:m', 'v1.4x1.2@86.4:m v1.4x1.2@88.8:m v1.4x1.2@91.4:m'], { base: 3.2, pret: .3, vu: .5, pinta: [[84.6, 88.5, 0, 3.1, 0xe6e2d8]], pilas: [[84.9, .25, 0xc98a78, .3], [88.8, .25, 0xc98a78, .3], [92.7, .25, 0xc98a78, .3]], losas: 0xc98a78, lat: LAD }),
      lote(101, 9.4, LAD, 'd1.4x2.4@96:r c2.2x2.4@99.4:g p@93.8:n', ['h1x1*3', 'h1x1*3'], { base: 3.2, lad: 1, pret: .5, rot: [rotulo('HUARI|LICORERÍA', 97.8, 3.4, 2.6, .9, 0x2b2422, 0xe2b84a)], varillas: 1, fondo: 10 }),
      // Costado de la esquina con ventanas corridas azules.
      lote(104.3, 11.6, LAD, 'r1.6x1.4@102.6:m', ['e2.4x1^.5@102.6:a', 'e2.2x1.6^.5@102.6:a', 'e2.2x1.6^.5@102.6:a'], { base: 3.4, pinta: [[101, 104.3, 0, 3.3, 0xa89f91]], losas: 0xb0a89b, vu: .4 }),
    ], media(4, 104.33, 48.3))),
]
