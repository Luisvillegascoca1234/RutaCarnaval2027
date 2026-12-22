import { LAD } from './casas'
import { antejardin, calle, lote, norte, rotulo, sur, tapia } from './lote'

// Transversales que se recorren entre Raika Bakovic y Avenida Brasil, con las
// panorámicas de agosto de 2015 asomadas a cada esquina.
const crema = 0xddd0b1, cal = 0xe6e2d8, gris = 0xa69e92, piedra = 0xa99f91, adobe = 0xb39d7c, vino = 0x7d3134, chapa = 0x8c8f90

export const rodriguez = calle('RODRIGUEZ', 'RAIKA BAKOVIC', 'TARAPACA 1',
  norte('88.15,446.66', [
    lote(4.2, 9.5, 0xe6e3da, 'c1.4@1.4:g p.9@3.2:n', 'v1.5x1.3@2.2:n', { n: 2, base: 3.3, pret: .8, zoc: [3.2, 0xdedad0] }),
    lote(22.4, 13.4, 0xa9bf87, 'd1.2@5.6:n v1.5x1.2@8.4:n v1.4x1.1@11.4:n v1.4x1.1@14.4:n v1.4x1.1@17.2:n v1.4x1.1@20.2:n', Array(3).fill('v2.2x1.4@6:m v.7x.7^1.4@9.4:m v1.6x1.3@11.4:m v.7x.7^1.4@13.4:m v1.6x1.3@15.4:m v.7x.7^1.4@17.4:m v1.6x1.3@19.4:m v.7x.7^1.4@21.4:m'),
      { base: 3.4, vu: .7, pret: .5, losas: 0xc6d2a6, pinta: [3.4, 6.55, 9.7].flatMap((y) => [6, 11.4, 15.4, 19.4].map((s) => [s - .9, s + .9, y + .45, y + .85, 0x8d7a5c])), fondo: 13 }),
    lote(25.6, 7.8, LAD, 'g2.2x2.4@24:r', '', { base: 3.2, pinta: [[22.4, 25.6, 0, 3, 0x9c9285]] }),
    lote(36.2, 9.2, 0xb9a692, 'c2.2@27.4:g p@29.6:m c2.6@32.4:g p@35:m', ['v2.4x1.5@27.6:n v2.4x1.5@33.6:n', 'v2.4x1.5@27.6:n v2.4x1.5@33.6:n'], { base: 3.2, vu: .6, losas: 0xcbbda6, pinta: [[29.4, 32, 3.2, 9, 0xf3e3d8, 'ladrillo']], lat: LAD, fondo: 11 }),
    lote(52, 8.8, LAD, 'g2.6x2.5@39:r v1.4x1@42.4:n c2.4@46:g p@49.4:m', ['v1.6x1.2*4@36.6-51.6:m', 'v1.6x1.2*4@36.6-51.6:m'], { base: 3, lad: 1, pinta: [[36.2, 52, 0, 2.9, 0xa79d8f]] }),
    lote(66.4, 7.4, LAD, 'c2.6x2.4@54.6:g v1.4x1@58:n r1.8x1.2@61.4:n g2.2x2.3@64.6:n', 'v1.8x.8^1.2*3@56-66:n', { base: 3, lad: 2, zoc: [2.8, 0xa2988b], pinta: [[60.4, 66.2, 3.05, 4.4, 0xd9d4c8]] }),
    lote(75.2, 6.8, 0x9a6b4d, 'r2x1.2@68:n d1.4@70.4:n', ['f2.6x1.3@68.6:n f2.6x1.3@72.6:n', 'f2.6x1.3@68.6:n f2.6x1.3@72.6:n'], { base: 2.9, vu: .4, zoc: [2.8, 0x6d665f], pilas: [[66.7, .3, 0x4c4038], [70.8, .3, 0x4c4038], [75, .3, 0x4c4038]], pinta: [[71.8, 75.2, .3, 2.6, 0x79a84a]] }),
    lote(80.1, 13.4, crema, 'v1.2x1@76.6:n p@78.6:n', Array(3).fill('v1.5x1.5@76.6:n v1.5x1.5@79:n'), { base: 3.3, zoc: [3.3, 0x9c3a33], bandas: [3.4, 6.7, 10].map((y) => [y, 1, 0xa9574a, .06]), pilas: [[75.5, .4, 0xd3c49d, .16], [79.9, .4, 0xd3c49d, .16]], fondo: 8 }),
  ], { postes: [23.4, 56.6] }),
  norte('224.06,481.82', [
    // Final del jardín, con dos contenedores metálicos aparcados.
    tapia(7.2, .55, 0xb8544c, '', { coro: 0xe6ded0, casa: [{ d: 1.4, h: 2.2, color: 0x33588f, s: [.4, 3.4], hondo: 2.2, lat: 0x2d4f82 }, { d: 1.6, h: 2.2, color: 0xa32f2b, s: [3.7, 7], hondo: 2.2, lat: 0x8e2926 }] }),
    tapia(18.6, 3.2, cal, 'c1.4x2@17.6:g', { zoc: [.35, 0x3b67a8], coro: 0xb9b0a2, rot: [rotulo('entel', 9.4, 2.1, 2.2, 1.4, 0x2d5f9e, 0xffffff, .03), rotulo('entel', 13.2, 2, 2.2, 1.4, 0x2d5f9e, 0xffffff, .03)] }),
    lote(24.4, 3, gris, 'g2.4x2.3@20.4:n a2x2.1@23.2:y', null, { fondo: 5, casa: { d: 5, h: 4.7, color: 0xa9a195, s: [20.6, 26], altas: 'v1.4x1@24:m', base: 2.6 } }),
    lote(26.8, 2.9, 0xc9a24a, 'a1.8x2@25.6:r', null, { fondo: 4 }),
    tapia(33.2, .9, 0xc9b46a, 'r5.8x1.4^.4@30:b', { casa: { d: 2.6, h: 5.6, color: 0xa98a76, baja: 'p@28:m v1.6x1.1@30:n v1.4x1.1@32.2:n', altas: 'v1.6x1.2@28.2:m v1.6x1.2@31.4:m', base: 2.8, lad: 2, hondo: 9 } }),
    tapia(37, .9, 0xc9b46a, 'r3.4x1.4^.4@35:b', { casa: { d: 2.6, h: 5.4, color: 0xa98a76, baja: 'p@34:m v1.6x1.1@35.8:n', altas: 'v1.4x1.2@34.4:m v1.4x1.2@36.4:m', base: 2.8, lad: 2, hondo: 9 } }),
    tapia(42.6, 3.4, cal, 'c1@37.8:r p.9x2@40.4:r', { zoc: [.5, 0xb9b0a2], coro: 0xb5a78f }),
    tapia(45.6, 3, 0xa8958a, 'g2.4x2.7@44.2:r'),
    lote(55.2, 14.6, 0xe5dfd2, 'j1.6x2.6@47.6:n c1.6x2.4@50.2:g j2.2x2.7@53.4:b', Array(4).fill('v2x1.4@47.4:n v2x1.4@53.4:n'),
      { base: 3.4, vu: .3, zoc: [3.2, 0x9c5a44], vid: [[49.4, 51.6, 3.7, 14.2, 0x2f3a44, 2, 9, .1]], bandas: [3.4, 6.2, 9, 11.8].flatMap((y) => [[y + .05, .22, 0xcf5a35, .06], [y + .5, .34, 0xb5794e, .05], [y + .95, .16, 0xcf5a35, .06]]), pilas: [[48.9, .3, 0xcf5a35, .12], [52.1, .3, 0xcf5a35, .12]], fondo: 13, lat: 0xe2ddd2 }),
    lote(58.4, 5, 0xb9d5de, 'p@56.2:r v1.2x1@57.6:a', 'v1.6x1.1@57:m', { base: 2.7, zoc: [.9, 0xb9aea0] }),
    lote(63.6, 5, 0xcfe0e2, 'p@59.8:r v1x1@61:a g1.8x2.2@62.6:r', 'v1.6x1.1@60:m v1.4x1.1@62.4:m', { base: 2.7, zoc: [.9, 0xb9aea0], bandas: [[2.7, .16, 0x86b4c4, .05]] }),
    lote(75.4, 15, LAD, 'g4.4x2.7@66:z g2.8x2.4@69.9:o g3.8x2.7@73.4:z', ['e4.4x1.9^.4@66.6:b e2.6x1.9^.4@70.2:b e4x1.9^.4@73.2:b', 'e3x2^.4@66.2:b x1.2x2^.4@68.8 e4.4x2^.4@72:b', 'h5.4x2.4^.2*2', 'h5.4x2.4^.2*2'], { base: 3, lad: 1, vu: .3, pret: .5, varillas: 1, fondo: 14 }),
    lote(84.8, 3.4, 0xe9e6de, 's1.4x1.9^.5@78.2:n s1.4x1.9^.5@80.9:n', null, { fondo: 4, casa: { d: 4, h: 4.9, color: 0xcfc3a4, altas: 'v1.2x1.1*4:m', base: 2.6 } }),
    lote(93, 3.7, 0xe9e6de, 'p1.2x2.2@86.2:r', null, { fondo: 5, bandas: [[3.4, .1, 0xcfcac0, .05]] }),
    tapia(95.6, 3, 0xb0705a, 'g2.4x2.8@94.3:r'),
    lote(105.6, 5, 0xe3ddcc, 'p.9x2.1@96.4:r r1.6x1.2@97.9:r m1x2.2@99.4:c r3.2x1.5@101.4:r m2.6x2.3@104:c', 'f3x1.1@97.4:m f3x1.1@100.8:m f2x1.1@104:m', { base: 2.7, vu: .4, bandas: [[2.6, .3, 0x8b3f3a, .05], [4.7, .16, 0xb9ac97, .1]] }),
    antejardin(115.8, 1.1, 0xb89f82, 'g1.8x2.2@107.4:g g1.4x2.2@111.6:n r2.6x1^.8@113.8:n', { d: 1.8, color: 0xe0cf9c, h: 6.8, hondo: 10, baja: 'd1.4@107.6:m v1.8x1.2@110.4:m v1.6x1.2@113.6:m', altas: 'v1.5x1.2@107.6:m v1.1x1.2@110.8:m v1.5x1.2@114:m', n: 2, base: 2.7, cub: ['plana'], pilas: [[109.2, .4, 0x8d6a4d, .1], [112.4, .4, 0x8d6a4d, .1]], bandas: [[2.7, .3, 0x8d6a4d, .06]] }, { pilas: [[106.2, .5, 0xc9b299, .12], [110.4, .5, 0xc9b299, .12], [112.6, .5, 0xc9b299, .12], [115.5, .5, 0xc9b299, .12]] }),
    tapia(121.2, 2.7, 0xb5977c, 'g2.6x2.4@118.9:r', { casa: { d: 7, h: 5, color: LAD, s: [119, 124], altas: 'v1.2x1@121:n', base: 2.7 } }),
    tapia(124.7, 2.6, 0xae9272, '', { rota: [[121.4, 124.4, .3, 2.4, 4]] }),
  ], { arboles: [29.4, 42.2, 102.2], postes: [13.4, 90.8, 115.4] }),
  sur('7.84,436.9', [
    // Casa moderna de aleros inclinados y celosía de madera.
    lote(9, 8.6, 0xe6e2d8, 'v3.4x1.2^.7@2.6:n m2x2.2@6.4:c', '', { base: 3.6, vu: .4, zoc: [.4, 0x9d9488], pinta: [[0, 5.6, 3.9, 8.2, 0xa98a63], [6.2, 9, 3.9, 8.2, 0xb08c62]], bandas: [4.5, 5.2, 5.9, 6.6, 7.3].map((y) => [y, .12, 0x7a5c3e, .08]), pilas: [[5.9, .5, 0xe6e2d8, .16]], cub: ['agua', .8, 0xd9dcdb, .9], fondo: 11 }),
    lote(16.4, 7, 0xb5745d, 'g3x2.4@11.4:g m1.4x2.2@14.4:c', 'v1.2x2^.4@11:n f3x1.4@14.2:c', { base: 3.2, vu: .3, pinta: [[9, 16.4, 0, 3.1, 0xe2ded4]], cub: ['agua', .9, 0xd9dcdb, .8], fondo: 10 }),
    lote(20.6, 5.2, 0xb58a6c, 'c1.8x2.2@18:r', 'v2.4x1.1@18.6:m', { base: 2.9, cub: ['agua', .8, 0xd9dcdb, .7], pinta: [[16.4, 20.6, 0, 2.8, 0xa79d8f]] }),
    tapia(24.4, 2.7, 0xb9ac97, 'g2x2.3@22.8:r', { casa: { d: 4, h: 4.8, color: 0xc9bda5, altas: 'v1.4x1', base: 2.7 } }),
    // Costado acristalado de la torre de la esquina, con su piñón.
    lote(34.3, 16.6, 0xe6e2d8, 'c2.2@26.4:n d1.4@29.4:n c2@32:g', '', { base: 3.4, vu: .8, zoc: [2.9, 0xa9a296], vid: [[24.6, 31, 3.6, 16.2, 0x5b7a86, 6, 10, .2]], altas: Array(4).fill('v1.8x1.6@32.8:c'), bandas: [3.4, 6.7, 10, 13.3].map((y) => [y, .8, 0xc06a6c, .05]), gab: [[24.4, 34.2, 6.5, 0x9a5a44, 10]], rot: [rotulo('SALA|EVENTOS', 28.6, 3.1, 3.2, .8, 0x2f6fa5, 0xf2f2ee, .9)], fondo: 11 }),
  ], { cantos: [3.7, 0], postes: [22.2] }),
  sur('51.34,448.12', [
    // Sólo se ve la esquina de Brasil; el resto se estima por el satélite.
    lote(9.6, 2.9, 0xa8695a, 'r1.4x1.2@2:n g1.8x2.1@5.2:r v1.2x1@8:m', null, { cub: ['chapa', 1.5, 0x9ba0a0, .8], fondo: 9 }),
    tapia(17.4, 2.6, adobe, 'g2.4x2.3@12.2:g', { rota: [[14, 17.2, .3, 2.3, 4]] }),
    lote(25.8, 5.4, LAD, 'g2.4x2.4@19.4:n p@22:m v1.3x1.1@24.2:m', 'v1.5x1.2@19.8:m v1.5x1.2@24:m', { base: 2.8, lad: 1, pinta: [[17.4, 25.8, 0, 2.7, 0xa69c8e]] }),
    lote(35.3, 3.2, cal, 'v1.4x1.1@27.6:m p@30:m v1.4x1.1@32.8:m', null, { zoc: [.7, 0xa59b8c], cub: ['chapa', 1, 0xa7a196], fondo: 7 }),
  ], { postes: [16.2] }),
  sur('100.79,460.88', [
    tapia(0, .3, 0x9a8f80, '', { coro: 0x8a7f70 }),
    lote(6.6, 2.7, 0xd9d2c4, 'p@1.6:r v1.2x.9@3.4:a p@5.2:m', null, { zoc: [.5, 0xb0a596], cub: ['teja', .9, 0xb79c86], fondo: 7 }),
    lote(13.8, 2.8, 0xd3cab6, 'v1.2x.9@8.2:a p@9.8:m v1.2x.9@11.4:a p@12.8:r', null, { zoc: [.5, 0xb0a596], cub: ['teja', .9, 0xb79c86], fondo: 7 }),
    lote(30.9, 17, 0xd39a86, 'c2.8x2.6@16.2:g p1.1@18.4:c p1.1@21:c c2.2x2.6@23.4:g s2.2x2.4@26.2:n s2.4x2.4@29:n', Array(4).fill(''), { base: 3.6, vu: 1, pret: .5, vid: [4.7, 7.9, 11.1, 14.3].map((y) => [15.1, 30.8, y, y + 1.8, 0x3a5558, 9, 1, .06]), zoc: [3.4, 0xd2cec4], pilas: [[14.5, 1.1, 0xc4cbc4, .2], [25, .5, 0xd9d4c8, .1], [27.6, .5, 0xd9d4c8, .1]], bandas: [[6.8, .3, 0xe0b9a4, .03], [10, .3, 0xe0b9a4, .03], [13.2, .3, 0xe0b9a4, .03]], fondo: 14, lat: 0xe3dfd4 }),
  ], { ini: -3.7, arboles: [2.2, 5.8, 21.6, 25.4, 28.8], postes: [.6] }),
)

export const leon = calle('LEÓN', 'RAIKA BAKOVIC', 'TEJERINA',
  norte('-35.19,552.68', [
    lote(4.6, 4.9, 0x2a48a4, 'p1x2.1@2.1:n', null, { pinta: [[1.7, 2.6, 2.3, 2.9, 0xe6e4dc]], zoc: [.5, 0xa59d90], fondo: 6 }),
    lote(10.4, 9.5, 0xcdc2ac, 'v1.3x1.2@7.6:m', ['v1.5x1@6.6:m v1.5x1@9:m', 'v1.5x1@6.6:m v1.5x1@9:m'], { base: 3.4, pret: 1.4, zoc: [3.4, 0xe3dfd3], fondo: 8 }),
  ]),
  norte('11.28,564.38', [
    lote(21.4, 11.2, LAD, 'r1.9x2.2^1@11.6:r c2.7x2.6@15.6:g j2.6x2.8@19.6:n', ['e.5x1.7^1.1@9.1:n e2.2x1.7^1.1@10.9:n e3x1.7^1.1@15.6:n h.26x2.5^.2@18.3 h.26x2.5^.2@19.1 h.26x2.5^.2@19.9 h.26x2.5^.2@20.7', 'e.5x1.6^1.1@9.1:n e2.2x1.6^1.1@10.9:n e4.8x1.6^1.1@16.8:n'], { base: 3.9, vu: .8, pret: .8, zoc: [3.8, 0xb9b09c], bandas: [[3.95, .26, 0xb3a797, .1], [7.2, .16, 0xb3a797, .08]], pinta: [[8.5, 21.4, 4.06, 11.2, 0xf3e3d8, 'ladrillo'], [12.6, 13.6, 4.4, 9.9, 0xa99f92]], pilas: [[8.65, .22, 0xc07f66, .16], [12.4, .22, 0xc07f66, .16]], fondo: 11 }),
    lote(30.2, 6.9, 0xe0d8c8, 'm2.6x2.8@23.6:c p1.2x2.4@27:n v1.6x1.2@29:n', 'v1.8x1.2@23.6:n v1.8x1.2@27.6:n', { base: 3.3, zoc: [3.1, 0xc9826e], cub: ['chapa', .7, 0xa59b90] }),
    lote(37.5, 3.9, cal, 'p1.1x2.3@31.6:n v1.4x1.1@34:m', null, { zoc: [.6, 0xc9826e], cub: ['onda', .9, 0xb58a78], fondo: 6 }),
  ], { cantos: [0, 3.7], ini: 8.5, arboles: [13, 33], postes: [9.6, 21] }),
  norte('57.83,576.71', [
    tapia(8.4, 3.2, 0xd3c7a6, 'p@7.4:m', { zoc: [.6, 0xb0a596], casa: { d: 6, h: 8.4, color: LAD, s: [-1, 8.4], altas: '', base: 4, hondo: 9 } }),
    antejardin(17.4, 1.6, 0xa9a08f, 'g1.6x1.7@10.6:r', { color: 0xc9bda5, h: 3.1, baja: 'v1.6x1@10 p@12.4 v1.6x1@15', cub: ['onda', 1, 0xb58a78] }),
    // Obra tras calaminas, con las columnas del segundo piso a medio levantar.
    tapia(37.5, 2.7, chapa, 'g1.8x2.3@30.4:n', { coro: 0x7a7672, casa: { d: 1, h: 6, base: 3.2, s: [18.2, 36.8], hondo: 11, marco: 0xaea89d } }),
  ], { arboles: [21.8, 28.6, 36], postes: [15.8, 35] }),
  norte('99.34,587.2', [
    lote(4.4, 5.6, 0xa89a83, 'p@3.4:m v1.4x1@1.2:m', 'v1.6x1.2@3:n', { base: 2.8, zoc: [2.7, 0xe3dfd4], rot: [rotulo('movil', 2, 1.4, 1, .8, 0x2b2a2c, 0xe8e2dc, .03)] }),
    antejardin(11, 1.5, 0xb09f88, 'g1x1.6@9.6:n', { color: 0xcbb98f, s: [4.4, 11], baja: 'v1.5x1@6 p@8 v1.4x1@9.8' }),
    tapia(14, 1.9, 0x5d5148, 'g2.6x1.9@12.4:n', { casa: { d: 4, h: 2.9, color: 0xc4b79f, cub: ['chapa', .8, 0xa9a196] } }),
    lote(20, 2.6, 0xb5745d, 'v1.4x.9@15.3:b p.9x1.9@17:b v1.4x.9@18.7:b', null, { zoc: [.5, 0xb0a08c], cub: ['teja', .8, 0xc7bdaf], fondo: 7 }),
    tapia(27, 2.1, LAD, 'g1x1.8@20.8:r g1.6x1.8@23.4:r', { coro: 0xc9b9a0, casa: { d: 7, h: 5.2, color: 0xe3ded2, s: [20.2, 24.6], altas: 'v1.4x1.1*2:m', base: 2.7 } }),
  ], { cantos: [0, 3.7], arboles: [6.4, 9.2], postes: [14.2] }),
  sur('-27.76,566.98', [
    lote(8, 7.8, LAD, 'c2.2x2.3@2:g p@4.4:m v1.4x1.1@6.4:m', ['v1.6x1.2@2.2:m v1.6x1.2@5.8:m', 'v1.6x1.2@2.2:m v1.6x1.2@5.8:m'], { base: 2.8, lad: 1, zoc: [2.7, 0xc9bba0] }),
    lote(14, 3, cal, 'p@9.6:r v1.4x1@12:m', null, { zoc: [.8, 0x9a5a50], cub: ['chapa', .7, 0xa9a196], fondo: 7 }),
    tapia(19.6, 1.6, vino, 'g1.4x1.6@17.4:r', { coro: 0x5f7a45, casa: { d: 4, h: 3, color: 0xe0dbcf, cub: ['chapa', .8, 0xa9a196] } }),
    tapia(33.8, 2.7, 0xe6e2d6, 'p.9x1.9@22.2:g', { coro: 0xc9a24a, pilas: [19.8, 21.4, 24.6, 27.4, 30, 32, 33.6].map((s) => [s, .28, 0xc9a552, .06]), casa: { d: 6, h: 3.4, color: 0xdfe0dc, s: [16, 28], baja: 'v1.4x1@18.6 v1.4x1@22', cub: ['chapa', .7, 0xa9a196] } }),
    tapia(37.4, 2.6, 0x9fae9a, 'g1.2x2@35.4:g'),
  ], { cantos: [3.1, 0], arboles: [31.4], postes: [8.4, 34.2] }),
  sur('-48.66,568.35', [
    // Casa de adobe ochavada (trazado.js), portón rojo y el adobe que sigue.
    lote(5.5, 4.9, 0xb8a487, 'k.6x.7^1.2@4:m', null, { zoc: [.8, 0x9d8d76], rota: [[2.3, 5.3, 1.2, 4.6, 5]], fondo: 6 }),
    tapia(8.8, 2.9, 0xa8453f, 'g3x2.7@7.2:r', { coro: 0x8f3b36 }),
    lote(10.2, 3.9, 0xb8a487, '', null, { zoc: [.5, 0x9d8d76], rota: [[8.9, 10, .8, 3.4, 3]], fondo: 6 }),
  ], { ini: 2.1 }),
  sur('19.16,577.19', [
    lote(6.6, 6, 0xa7c9c6, 'v1.4x1@2:n p@4.6:m', 'v1.5x1.1@2:n v1.5x1.1@4.8:n', { base: 3, zoc: [.9, 0xb0aa9e], bandas: [[5.9, .16, 0xe2ddd0, .08]] }),
    tapia(14.6, 2.5, 0xb9a98f, 'g2.4x2.2@9.6:r', { casa: { d: 5, h: 3.2, color: 0xc9bda5, cub: ['chapa', .9, 0xa59b90] } }),
    lote(23.4, 5.4, 0xc7a184, 'c2.4x2.4@16.8:g p@19.4:m v1.3x1@21.8:m', 'v1.5x1.2@17:m v1.5x1.2@21.4:m', { base: 2.8, lat: LAD }),
    tapia(30.4, 2.6, adobe, 'p1x1.9@28.4:m', { rota: [[24, 27.6, .3, 2.3, 4]] }),
    lote(37.5, 3.3, 0xd6cbb2, 'v1.4x1.1@32:m p@34.2:m v1.2x1.1@36.2:m', null, { zoc: [.7, 0xa59b8c], cub: ['chapa', .9, 0xa39a8f], fondo: 7 }),
  ], { postes: [14.8] }),
)

export const noviembre = calle('1 DE NOVIEMBRE', 'RAIKA BAKOVIC', 'TEJERINA',
  norte('-15.55,685.58', [
    tapia(2, 1, 0xa86a58, ''),
    tapia(10, 2.6, 0xbba487, '', { coro: 0x9a8a72 }),
    tapia(12.2, 2.7, 0xa58d73, 'g1.9x2.3@11.1:r'),
    tapia(17.2, 2.6, 0xb08d70, 'g1.7x2.3@16.2:r', { casa: { d: 6, h: 4.2, color: 0xa8a094, s: [8, 12], altas: '' } }),
    tapia(19.2, 2.6, 0x9d8a72, 'g1.5x2@18.4:r'),
    tapia(31, 2.8, 0x2f5f5c, '', { zoc: [.5, 0x3f7a55], coro: 0x2a4f4a, pinta: [[20.4, 21.8, .8, 2, 0xb9704a], [23, 25.4, .5, 1.1, 0x4f9079], [27, 28.6, .7, 1.8, 0x5a9a86], [28.8, 30.4, .5, 1.2, 0x7ab09a]] }),
    lote(35.3, 5.6, LAD, 'v1.3x1.1@32.4:n p@34.2:r', 'v1.4x1.2@33:n', { base: 2.8, lad: 1, zoc: [2.7, 0xa59b8c], fondo: 6 }),
  ], { arboles: [1.4], postes: [34.6] }),
  norte('26.99,695.84', [
    lote(9.6, 14.4, LAD, 'g2.5x2.6@1.3:z p.8x2.3@3:o g3x2.6@5:z g2.9x2.6@8:z', ['h2.8x1.6@2.4 h3.4x1.6@6.8', 'h2.6x1.4@2.4 h2.6x1.4@6.8', 'h2.6x1.4@2.4 h2.6x1.4@6.8', 'h2.6x1.4@2.4 h2.6x1.4@6.8'], { base: 3, lad: 1, vu: .3, varillas: 1, fondo: 14 }),
    lote(12.6, 5, LAD, 'g1.6x2.2@11:r', 'v2.2x1.1@11:n', { base: 2.8, vu: .3, zoc: [2.7, 0xa58c78], losas: 0xb0a596 }),
    lote(18.8, 5.2, 0xc09a72, 'g2.6x2.4@14.8:r p.9x2@17.6:n', 'f2.6x1.1@14.8:n f2x1.1@17.6:b', { base: 2.8, vu: .3, zoc: [2.7, 0xb0705a], losas: 0xb0a596, lat: LAD }),
    lote(27.6, 4.8, 0xd8c188, 'v1.2x1@24.6:n', 'v1.2x1@20.6:n v1.4x1@25:n', { base: 2.6, bandas: [[2.4, .3, 0x8d3f35, .03], [3.7, .22, 0x8d3f35, .03]], cub: ['chapa', .7, 0x9b8f86] }),
    tapia(33.1, 2.3, 0xb09a78, 'g2.2x2.2@29.2:m', { casa: { d: 5, h: 4.4, color: 0xd8c188, s: [27.8, 31], altas: '' } }),
  ], { cantos: [4.4, 0], arboles: [31.4, 24.2] }),
  sur('-52.28,687.62', [
    tapia(5, 2.5, 0xb39a7a, 'p1x2@3.6:m', { pilas: [[2.9, .4, 0xd3c7b0, .1], [4.4, .4, 0xd3c7b0, .1]] }),
    tapia(7.4, 2.5, 0xb39a7a, 'g1.8x2.3@6.1:m', { casa: { d: 6, h: 3.6, color: LAD, s: [2, 7], altas: '' } }),
    tapia(18.2, 2.5, 0xb99e7c, 'g1.7x2.3@11.7:m', { coro: 0xa58d6c }),
    tapia(20.3, 2.5, 0xb87a68, 'g2x2.1@19.2:g', { coro: 0x8a4a40 }),
    tapia(24.4, 1.15, 0xb0a596, '', { verja: [1.95, 0x2e2d2e] }),
    tapia(30, 1.15, 0xb0a596, '', { verja: [1.95, 0x2e2d2e] }),
    lote(35.2, 6.8, LAD, 'd1.2@31.6:g v1.2x1@33.8:g', 'v1.4x1.2@31.4:g v1.4x1.2@33.8:g', { base: 3.2, pilas: [[30.3, .5, 0xa1887a, .16], [34.9, .5, 0xa1887a, .16]], bandas: [[3.2, .3, 0xa1887a, .1]], fondo: 7 }),
  ], { arboles: [], postes: [1.6, 30.4, 34.8] }),
  sur('-7.73,698.37', [
    tapia(5, 1.6, LAD, 'g2x1.8@3:g', { casa: { d: 2, h: 3, color: cal, cub: ['chapa', .9, 0xa59b90] } }),
    lote(9.6, 2.7, 0xe2ded4, '', null, { cub: ['agua', .5, 0xa9a196], fondo: 6 }),
    lote(17, 2.7, 0xe0dcd0, 'r.8x.7@11:y', null, { cub: ['agua', .5, 0xa9a196], fondo: 6 }),
    tapia(23.2, 2.5, 0xd9d3c4, 'g1.8x2.1@18.4:m p.9x2.1@20:r g1.8x2.1@21.8:m', { casa: { d: 6, h: 3.6, color: 0xc9b49a, cub: ['chapa', .9, 0xa5806e] } }),
    lote(32.9, 2.8, 0xe6e3da, 'd1.1x2@26.2:m d1.1x2@29.4:m v1.3x1.4@31.8:m', null, { zoc: [.8, 0xb8262b], bandas: [[1.15, .14, 0xb8262b, .03], [2.7, .2, 0x9a7a58, .2]], cub: ['chapa', .6, 0xa5806e, .6], fondo: 7 }),
  ], { cantos: [0, 4.4], arboles: [25.8, 28.8, 31], postes: [2.2] }),
  sur('39.58,710', [
    tapia(2, 2, LAD, ''),
    lote(8.6, 2.8, LAD, 'x.6x.4^1.4@3.4 x.6x.4^1.4@5.6', null, { cub: ['hastial', .9, 0x8d8a84], fondo: 6 }),
    lote(11.4, 2.8, LAD, 'm1.2x1.7@8.9:c x.6x.4^1.4@10.6', null, { cub: ['hastial', .7, 0x8d8a84], fondo: 6 }),
    lote(15, 2.8, LAD, 'm1.5x1.7@12.8:c', null, { cub: ['hastial', .8, 0x8d8a84], fondo: 6 }),
    tapia(17, 2.9, cal, 'g1.7x2.6@16:n'),
    lote(20, 4.6, 0xe6e4dd, 'r1.2x1@18:n r.8x1@19.4:n', 'v1.4x1.1@18.4:n', { base: 2.7, zoc: [.5, 0xb39a7a], cub: ['agua', .6, 0xa9a196] }),
    tapia(22, 2.8, cal, 'g1.7x2.5@21:n'),
    lote(30.1, 5, 0xe6e4dd, 'r1x1@23.2:n p@25:n r1x1@26.6:n p@28.4:n', 'v1.4x1.2@23.4:n v1.8x1.2@25.8:n v1.6x1.2@28.6:n', { base: 2.7, vu: .3, zoc: [.5, 0xb39a7a], gab: [[27.2, 30, .9, 0xa9a196, 6]], cub: ['agua', .5, 0xa9a196] }),
  ], { arboles: [10.4, 14.4, 20.8, 26.2], postes: [.4, 28.6] }),
)

export const herrera = calle('HERRERA', 'RAIKA BAKOVIC', 'TEJERINA',
  norte('-44.47,797.28', [
    tapia(1.6, 1.2, 0xa8433f, ''),
    lote(6.4, 2.9, 0xc2553f, '', null, { cub: ['hastial', .9, 0x9a6a58], fondo: 7 }),
    lote(10, 2.8, 0xc2553f, '', null, { cub: ['hastial', .8, 0x9a6a58], fondo: 7 }),
    tapia(16.2, 2.7, 0xc45a45, 'g1.9x1.8@11.6:b'),
    tapia(23, 2.8, 0xb09a7a, 'p@18.2:m p@22.2:r', { rota: [[16.6, 20, .3, 2.4, 4]] }),
    tapia(30.2, 2.7, 0xb39b78, '', { rota: [[24, 30, .3, 2.4, 6]], casa: { d: 6, h: 3.4, color: 0xa99a85, cub: ['hastial', .9, 0x9b8f86] } }),
    tapia(36.8, 2.7, 0xae9674, 'g1.3x2.1@31.2:r g2.4x2.4@34.9:r'),
  ], { postes: [18.6, 36.2] }),
  norte('-2.7,808.45', [
    tapia(11.6, 2.1, 0xb8923f, '', { rot: [rotulo('NIDO', 1.6, 1.3, 1.8, .8, 0xe3dfcf, 0x2f5f86, .02)], casa: [{ d: 3, h: 2.7, color: 0xc49c4a, s: [1.4, 5.6], cub: ['hastial', .8, 0x8a7a62] }, { d: 3, h: 2.7, color: 0xc49c4a, s: [7.4, 11], cub: ['hastial', .8, 0x8a7a62] }] }),
    lote(20, 4.4, 0xb0755f, 'g1.8x2.1@13:n p.8x1.9@14.8:n v1.2x1@17:n', 'v1.2x1@13.4:n v1.2x1@16.6:n', { base: 2.4, lad: 2, zoc: [2.3, 0xa0958a], pret: .2 }),
    lote(28.4, 4.4, 0xb0755f, 'v1.2x1@21.6:r p.9x1.9@24.4:r v1.2x1@26.8:r', 'v1.3x1@22:n v1.3x1@24:n v1.3x1@27:n', { base: 2.4, lad: 2, zoc: [2.3, 0xa0958a], pret: .2 }),
    lote(32.6, 3, 0xa8433f, 'c1.4x2@30.2:g', null, { fondo: 4 }),
  ], { cantos: [4.4, 0], arboles: [17.4], postes: [2.4, 29.6] }),
  norte('41.02,820.19', [
    lote(4.8, 5.8, 0xd9cdb0, 'v1.4x1@2.4:b', 'v1.6x1.2@2.4:m', { base: 2.8, cub: ['agua', .7, 0x9b7466], lat: LAD }),
    lote(14.4, 5.6, 0x8a5f4a, 'c3x2.3@7.4:n v1.4x1.2@10.4:n g1.8x2.2@13:n', 'v1.6x1.2@6:n v1.8x1.2@8.6:n v1.8x1.2@11.4:n v1.4x1.2@13.6:n', { base: 2.7, vu: .6, zoc: [2.6, 0x6d5f54], bandas: [[2.7, .5, 0xd9d0bd, .05], [4.9, .7, 0xd9d0bd, .05]], pilas: [[7.3, .3, 0xd9d0bd, .06], [10, .3, 0xd9d0bd, .06], [12.6, .3, 0xd9d0bd, .06]] }),
    lote(23, 4.4, 0xd3c49d, 'g1.6x2.1@16.3:r p.8x2@17.8:r r1x.8@19.8:r r1.2x.8@21.8:r', 'v.8x.8@15.6:m v1.6x1@19.6:r v2x1@22:r', { base: 2.5, vu: .3, zoc: [.3, 0xa59b8c], pinta: [[21, 23, 2.6, 4.3, 0xf3e3d8, 'ladrillo']] }),
    tapia(29.4, 1.6, 0xa65a4a, 'g1.4x1.6@28:r', { casa: { d: 6, h: 3, color: 0xc9bda5, cub: ['chapa', .8, 0xa59b90] } }),
  ], { arboles: [2, 12.6, 22.6, 25.2] }),
)

export const aroma = calle('AROMA', 'RAIKA BAKOVIC', '21 DE ENERO',
  sur('22.65,380.79', [
    // Las panorámicas sólo dan nítida la esquina del banco; de Brasil a la
    // mitad se leen volúmenes y colores a través de la terminal.
    lote(9.4, 13.4, 0xe3dccb, 's2.6x2.4@2.4:n p1.1@5:c s2.6x2.4@7.4:n', Array(3).fill('f3x1.5@2.8:n f3x1.5@7:n'), { base: 3.4, vu: .7, losas: 0xd3c7ae, bandas: [[3.3, .5, 0xa9574a, .06]], toldos: [[2.4, 3.6, 3, 0xb8623a, 1.4], [7.4, 3.4, 3, 0x9a8f7c, 1.4]], fondo: 13 }),
    lote(17.4, 10.4, 0xb9b5aa, 'c2.4@11:g c2.4@13.8:g p@16.2:m', ['e6.4x1.7@13.4:n', 'e6.4x1.7@13.4:n'], { base: 3.3, vu: .8, losas: 0xddd6c6, bandas: [[6.6, .4, 0xddd6c6, .05]], toldos: [[12.4, 5, 3, 0xc9923f, 1.4]], fondo: 12, lat: LAD }),
    lote(25, 10.6, 0xd9c7a2, 's2.4x2.4@19.2:n p@21.2:c a2.4@23.4:n', ['v1.8x1.5@19.4:m v1.8x1.5@23:m', 'v1.8x1.5@19.4:m v1.8x1.5@23:m'], { base: 3.4, vu: .6, pilas: [[17.7, .4, 0xb59a72, .1], [21.2, .4, 0xb59a72, .1], [24.7, .4, 0xb59a72, .1]], toldos: [[21.2, 6.4, 3, 0xb8463a, 1.6]], fondo: 12, lat: LAD }),
    lote(33.6, 12.8, 0xc98a6c, 'a2.6@27.2:n c2.4@30:g p@32.4:n', Array(3).fill('e6.6x1.5^.9@29.4:n'), { base: 3.3, vu: .8, losas: 0xe0d3bd, toldos: [[28.6, 5.6, 3, 0xc9a24a, 1.5]], fondo: 13, lat: LAD }),
    lote(41.4, 10.2, 0xe4e0d6, 'a2.4@35.4:n p@37.6:m a2.4@39.8:n', Array(2).fill('v1.7x1.4@35.6:n v1.7x1.4@39.2:n'), { base: 3.3, vu: .5, toldos: [[37.4, 6.6, 3, 0x9a8f7c, 1.5]], bandas: [[3.3, .4, 0xb9b0a0, .06]], fondo: 12, lat: LAD }),
    lote(45.6, 10, 0xe6e2da, 'c2.6@43.4:g', ['v1.6x1.4@43.4:n', 'v1.6x1.4@43.4:n'], { base: 3.3, lat: LAD, fondo: 12 }),
    lote(54, 13.2, 0xa9764a, 'c2.4@47.4:m a2.4@50.2:n p@52.6:m', Array(3).fill('v1.8x1.5@47.6:c v2.4x1.5@50.4:c v1.2x1.5@53:c'), { base: 3.6, vu: .6, losas: 0xd9c49a, pinta: [3.6, 6.7, 9.8].map((y) => [51.8, 54, y, y + 3, 0xd3bb8c]), toldos: [[49, 5, 3.1, 0x8f8a7c, 1.5]], fondo: 13 }),
    lote(61.2, 13, 0xe7e6e2, 'c2x2.4@55.8:g a2@58:n c1.8x2.4@60.2:g', Array(3).fill('v1.4x1.3@56.4:n v1.4x1.3@59.6:n'), { base: 3.6, vu: .4, toldos: [[56, 3, 3.1, 0xd6cba9, 1.6], [59.4, 3.4, 3.1, 0xd6cba9, 1.6]], fondo: 13, lat: 0xdedbd3 }),
    lote(66.6, 8.6, 0xcfcec9, 'c1.8@62.4:g c2.4@65:a', ['v2.4x1.2@62.6:n v1.4x1.2@65.4:n', 'v2x1.2@63.4:n v1.4x1.2@65.6:n'], { base: 3, vu: .6, bandas: [[3.05, .5, 0x9cc4d2, .05]], toldos: [[64, 5, 3, 0xb8532f, 1.8]], fondo: 11, lat: LAD }),
    lote(73, 11.2, 0xe3e1d9, 'a1.7x2.2@67.9:r p1x2.3@69.8:a c1.9x2.2@71.7:a f2.2x1.3^3.6@68:n f2.6x1.3^3.6@71.3:n', ['f2.2x1.3^.9@68:g f2.6x1.3^.9@71.3:g', 'f2.2x1.3^.9@68:g f2.6x1.3^.9@71.3:g'], { base: 5.4, vu: .8, pret: .4, zoc: [2.3, 0xd8d6cc], bandas: [[2.67, .5, 0x55719f, .1], [3.23, .6, 0x8dbdd0, .06]], pinta: [[66.9, 69.1, 5.6, 6.3, 0x8dbdd0], [70, 72.6, 5.6, 6.3, 0x8dbdd0]], toldos: [[68, 3, 2.9, 0xc4613a, 1.8], [71.6, 2.4, 2.9, 0xd9d2c0, 1.4]], rot: [rotulo('RESIDENCIAL', 69.8, 2.75, 1.7, .5, 0xb9c3c9, 0x35507e, .5)], fondo: 11 }),
  ], { arboles: [], postes: [48, 78.6], aparcar: [] }),
  // Punta del jardín triangular, delante del Hotel Oporto.
  sur('115.67,408.3', [tapia(7.4, .55, 0xb8544c, '', { coro: 0xe6ded0 })]),
)

// Calle sin nombre al sur de los talleres, junto al edificio de la empresa de agua.
export const talleres = calle('CALLE DE LOS TALLERES', 'RAIKA BAKOVIC', 'BORDE OESTE',
  norte('73.8,147.21', [
    lote(19.4, 6.2, LAD, 'g5x4.6@13:r', null, { lad: 1, bandas: [[2.9, .26, 0xaea89d, .05], [4.8, .26, 0xaea89d, .05]], cub: ['hastial', 3.6, 0x8f8278, .15], pilas: [[4, .3, 0xaea89d, .05], [9.4, .3, 0xaea89d, .05], [16.6, .3, 0xaea89d, .05]], fondo: 16 }),
    lote(29.6, 4.4, LAD, 'x.8x.7^1.4@20 r1.4x1.2@22.6:n r2.6x1.2@26:n', null, { lad: 1, varillas: 1, fondo: 8, casa: { d: 8.4, h: 7.6, color: LAD, s: [27, 31], altas: '', base: 3 } }),
    lote(37.4, 7.8, LAD, 'x.6x.8^1.4@30.4 m1.6x2.6@31.8:y r1.8x1.2@35.4:n', 'k1x1.7@31.6:b', { base: 4, lad: 1, cub: ['agua', .5, 0x8f8278, .3] }),
    lote(42.4, 7.8, 0xc99b4a, 'v1.4x1.2@39.6:n', 'v2x1.4@39.6:m', { base: 3.6, bandas: [[3.4, .4, 0x7d4a37, .05], [4.6, .3, 0x7d4a37, .05]], cub: ['agua', .5, 0x8f8278, .3] }),
  ], { eje: '', postes: [41.6] }),
  sur('26.11,146.74', [
    lote(8.4, 3, 0xb9b0a0, 'r1.8x1.2@4.6:b m1.1x2@7:c', null, { cub: ['chapa', .5, 0x9c9184], fondo: 6, rota: [[1, 8, .3, 2.6, 4]] }),
    tapia(11, 2.8, chapa, ''),
    tapia(15.4, 2.5, 0xa87a66, ''),
    lote(28.6, 6, 0xdcd9d0, 'j1.8x1.8@17.4:n h2.4x1.4^2@21.6 r1.4x1@27:n', null, { cub: ['hastial', 2.6, 0x8a7a6c, .4], rota: [[16, 28, .4, 5, 10]], fondo: 18 }),
    lote(43.6, 6, 0xdcd9d0, 'j2x2.2@30.4:n j2.2x2.2@41.4:r', null, { cub: ['hastial', 2.6, 0x8a7a6c, .4], pinta: [[34.6, 37, 5, 6.1, 0x3a3532]], rota: [[29, 43, .4, 5, 10]], rot: [rotulo('A8', 30.4, 2.6, .8, .5, null, 0xa8433f), rotulo('A9', 41.4, 2.6, .8, .5, null, 0xa8433f)], fondo: 18 }),
    lote(46.1, 6, 0xdcd9d0, 'h1.8x1^1.8@45', null, { rota: [[43.8, 46, .3, 4, 3]], fondo: 18 }),
  ], { eje: '', arboles: [11.6, 14], postes: [35.4] }),
)
