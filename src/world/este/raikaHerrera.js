import { LAD } from './casas'
import { antejardin, calle, este, lote, oeste, rotulo, tapia } from './lote'

// Raika Bakovic entre León y Herrera, con las panorámicas de agosto de 2015:
// al este, viviendas bajas con antejardín; al oeste, tapias y talleres.
const crema = 0xdccfb0, adobe = 0xb39d7c, vino = 0x7a2f33, cal = 0xe5e1d6, piedra = 0xa79e90, menta = 0x8fc4b0

export const raikaHerrera = [
  ...calle('RAIKA BAKOVIC', 'LEÓN', '1 DE NOVIEMBRE',
    este('-49.83,677.31', [
      tapia(9.8, 2.8, 0xb9ab95, 'g2.2x2.2@8.4:v', { cub: ['onda', .3, 0xb0705c] }),
      tapia(13, 2.9, 0xc4b79f, '', { pinta: [[9.8, 13, 1.9, 3.1, 0x5f7a45]] }),
      lote(15.4, 2.9, 0xd7d0c0, 'p.8x1.9@14:g', null, { fondo: 5 }),
      lote(17.7, 4.4, 0xd9c48c, 'g1.9x1.9@16.5:r', 'v1.6x1.1@16.5:v', { base: 2.8, cub: ['chapa', .4, 0x8f867b], casa: { d: 7.6, h: 4.2, color: 0xd9c48c, s: [17.7, 23.4], altas: 'v3.4x1:v', base: 2.4, cub: ['chapa', .5, 0x8f867b] } }),
      tapia(26, 2.4, 0xd3cbbb, 'g1.1x2@20:r p.8x2@23:m', { cub: ['onda', .2, 0xb39a88] }),
      tapia(34.6, 2.5, menta, 'p@33.1:n', { casa: { d: 4, h: 3.1, color: menta, s: [27, 34.6], cub: ['chapa', 1, 0xaaa398] } }),
      lote(37, 3.3, 0x93c8bc, 'v.8x.8@35.4:c p@36.4:m', null, { fondo: 6 }),
      lote(39.8, 3.3, 0xb3a898, 'v.9@37.6:m c1.1x2@38.9:m', null, { fondo: 6 }),
      lote(42.3, 3.3, 0xa79c8c, 'c1.2x2@41.4:m', null, { fondo: 6 }),
      antejardin(52, 1.2, piedra, 'g.7x1.1@44.7:r', { color: cal, s: [42.6, 52], baja: 'v1.4x1@46.4 v1.2x1@49 p@50.6' }),
      antejardin(59.6, 1.3, piedra, 'g.7x1.2@54.2:r g2.2x1.3@57.9:r', { color: crema, s: [52, 58.6], baja: 'v1.5x1@53.6 p@55 v1.4x1@56.8' }),
      lote(62.6, 2.9, 0xa8a195, 'r.7x1@60:b p1x1.8@61.4:b', null, { cub: ['chapa', .7, 0xa39b90], fondo: 6 }),
      antejardin(71.6, 1.6, piedra, 'g.9x1.9@66.8:b', { color: 0x9fbcd6, s: [63.4, 71.6], baja: 'v1.5x1@65 p@67 v1.5x1@69.2:b' }),
      lote(76.4, 3.5, 0xaba497, 'r1.1x1@73:n r.5x1@74.5:n', null, { fondo: 6 }),
      lote(79.6, 3.3, 0xb1a89a, 'g.8x2@76.9:n v1.6x1@78.6:m', null, { cub: ['chapa', .5, 0xa39b90], fondo: 6 }),
      tapia(82.8, 3.1, 0xb7ab97, 'g2.9x2.8@81.2:m'),
      antejardin(92.4, .5, 0xbab4a8, 'r9.4x1.7^.35@87.6:n', { color: 0xd9b45c, h: 3, s: [82.8, 92.4], baja: 'v1.6x1.2@84.6:m p@87:m v2x1.2@90:m', cub: ['teja', 1.1, 0x9fae9a] }),
      antejardin(105.2, 1.7, 0xb0705a, 'g1.3x1.7@98.8:m', { color: 0xcbb98f, s: [92.4, 104], baja: 'v1.6@95 p@98 v1.6@101', cub: ['teja', 1.1, 0xa39b90] }),
      tapia(112.5, 2.9, 0xa79f93, '', { casa: { d: 3, h: 3.6, color: 0xb1a89a, s: [105.2, 110], cub: ['hastial', 1, 0x9b948a] } }),
    ], { arboles: [28.6, 45.6, 96.4, 107.6], postes: [24, 65.6, 77.2, 106.6] }),
  ),
  ...calle('RAIKA BAKOVIC', '1 DE NOVIEMBRE', 'HERRERA',
    este('-79.89,787.47', [
      lote(8.2, 7.6, 0xb3685a, 't2.2x2.5@3.4:g', 'v1.6x1.2@3.8:g v1x1@6.8:m', { base: 3.4, lad: 2, pinta: [[0, 8.2, 0, 3.3, 0xb0705a]], pilas: [[.4, .6, 0xa1887a, .16], [5.6, .6, 0xa1887a, .16]], toldos: [[3.4, 2.4, 2.8, 0xb9b3a4, .6]], cub: ['hastial', .9, 0xa06a58] }),
      antejardin(16.6, 1.1, 0xc7bba8, 'r3x1^1@10:n g1x2@13.1:n r2.4x1^1@15.4:n', { color: 0xc48d7f, h: 3, s: [8.2, 16.6], baja: 'v1.8@10.4 p@13 v1.6@15' }, { pilas: [[8.6, .4, 0xc48d7f], [12.3, .4, 0xc48d7f], [14, .4, 0xc48d7f], [16.3, .4, 0xc48d7f]] }),
      lote(26, 3.1, 0xb5655a, 'r1.7x1.5^.9@19:r g1x2.1@21.9:r r1.2x1.4^.9@23.2:r m1.4x2@25.1:y', null, { mat: 'ladrillo', zoc: [1.05, 0xb3aea3, 'piedra'], cub: ['chapa', .9, 0xb06a5c], fondo: 7 }),
      lote(33.8, 3, menta, 'r1.4x1.3@28.4:r c1.8x2.2@30.8:m v1x1@33:m', null, { zoc: [.8, 0x9d958a], cub: ['chapa', .8, 0xa9a398], fondo: 7 }),
      antejardin(41.6, 1.4, 0x8f8981, 'g.8x1.4@36.6:r r4x1^.7@39:n', { color: menta, s: [33.8, 41.6], baja: 'v1.2x1@35 p@36.6 v2x1.1@39.6:r' }),
      antejardin(52.8, .4, 0x8f8981, 'r10.4x1.7^.25@47.2:n', { color: 0xe2cd92, h: 3, s: [41.6, 52.8], baja: 'v1.6@43.2:b p@45:c v1.4@47:b g2.2@50:b', cub: ['chapa', 1.2, 0xb1aba0] }),
      antejardin(65.4, 1.3, piedra, 'g2.4x1.3@55.6:r g.9x1.3@60.6:r', { color: 0xe3dcc6, h: 3, s: [53, 65.4], baja: 'c1.2x2@54.4:r v1.3x1@57 v1.2x1@60:m v2.2x1@63.6:m', cub: ['chapa', 1.1, 0xb1aba0] }),
      lote(77.4, 8.2, 0xdfe2e2, 'r2.2x1.6^1.1@68:m m1x2.5@70.4:c r2.6x1.6^1.1@73:m m2x2.6@76.2:c', ['f2.7x1.3@67.4:c v1.5x1.3@69.9:c f3.6x1.3@73:c v1.7x1.3@76.4:c', 'f2.7x1.2@67.4:c v1.5x1.2@69.9:c f3.6x1.2@73:c v1.7x1.2@76.4:c'], { base: 3.1, vu: .4, bandas: [[3.1, .5, 0x8fbccb, .04]], pilas: [[65.7, .3, 0x7d97ab], [68.9, .3, 0x7d97ab], [71, .3, 0x7d97ab], [75.2, .3, 0x7d97ab], [77.2, .3, 0x7d97ab]], pinta: [[65.4, 77.4, 2.3, 3.1, 0x9ec4d2]] }),
      lote(82.2, 3, 0xe6e2d8, 'r3x2.1^.1@79.6:n', null, { cub: ['onda', .9, 0xbb8a78], fondo: 6 }),
      lote(85.8, 2.9, 0xb0705a, 'r1.4x2^.1@84.6:n', null, { mat: 'ladrillo', cub: ['onda', .9, 0xbb8a78], fondo: 6 }),
      lote(90, 3.7, 0xebe9e2, 't1.8x2.2@87.6:n', null, { pinta: [[85.8, 90, 0, .5, 0, 'laja']], rot: [['Santa|Brasa', 87.4, 4.6, 1.5, 1.4, 0xb2503f, 0xffffff, .3]], fondo: 7 }),
      tapia(103.6, .9, piedra, 'g.8x.9@95.4:b', { murete: 'bloque', verja: [1, 0x8a8a86], casa: [[90, 95.2, 'v1.5x1@92 v1.2x1@94:b'], [95.2, 103, 'v1.6x1@97.4:b p@99.4:b v1.6x1@101.4:b']].map(([a, b, baja]) => ({ d: 2.6, h: 2.8, hondo: 8, color: 0xa8433f, s: [a, b], baja, cub: ['chapa', 1, 0xaaa398] })) }),
    ], { arboles: [17.4, 21.4, 28.6, 38], postes: [1.4, 34.6, 66.2, 103] }),
    oeste('-62.56,685', [
      lote(5.6, 11.6, LAD, 'a1.4x2.4@1.4:n r1.8x1.4@4.2:m', ['e2.6x1^.4@1.4:a e2.4x1^.4@4.3:a', 'e2.2x1.7^.5@1.3:a v1.3x1.4@4.4:a', 'e2.2x1.7^.5@1.3:a v1.3x1.4@4.4:a'], { base: 3.4, pinta: [[0, 5.6, 0, 3.3, 0xa89f91]], pilas: [[2.8, .3, 0xa79f93]], losas: 0xb0a89b, vu: .4 }),
      lote(13.6, 4.9, crema, 'p1x1.9@6.8:r p.9x1.9@7.9:r m1.4x1.9@10.4:r p.9x1.9@13:r', 'v1.2x.8@6.5:m v.5x.8@8 v1.4x.9@11.8:m', { base: 3, zoc: [.5, 0xa59b8c] }),
      lote(24.6, 3.9, 0xcbb98f, 'p@15.6:m p@18.4:m p@20.9:m p@21.8:m p@24:m', null, { zoc: [.6, 0xa59b8c], bandas: [[2.9, .14, 0xb3a27a]], rota: [[14, 24, .3, 2.4, 6]] }),
      lote(28.7, 4.8, 0xa23a36, 'r1x1@25.7:n r.6x1.6^.3@28.1:g', 'v1.1x.8@25.5:m v1.1x.8@27.5:m', { base: 2.8, zoc: [.7, 0x8c847a] }),
      lote(36, 3.8, adobe, 'p@32.2:n p1@35:m', null, { bandas: [[3, .14, 0x9c8a6b]], zoc: [.5, 0xa59b8c], graf: [[29.2, 31.4, 1.5, 0xb0582c, 2]], rota: [[29, 35, .3, 2.6, 5]] }),
      lote(46.4, 4.5, 0xe0cb8d, 'g1.1x2@37.7:r g1.1x2@40.7:r g2.6x2.1@45:r', null, { zoc: [.6, 0x4b4742], rot: [['', 44.2, 2.8, 1.1, 1.2, 0xe8e6dc, 0x4a6a8c, .1]] }),
      lote(52.6, 4.9, 0xe0cb8d, 'g1.6x2.2@47.2:n', 'v1.4x1@48.4:a v1.4x1@50.6:a', { base: 2.8, zoc: [.6, 0x4b4742], rot: [['', 46.9, 2.9, 1.1, 1.2, 0xe8e6dc, 0x4a6a8c, .1]] }),
      tapia(59.8, 3.2, 0xb0a593, 'g3.2x2.9@54.2:r g3.2x2.9@57.8:r', { casa: { d: 6, h: 3.4, color: 0xa99a85, cub: ['chapa', 1.2, 0x9b8f86] } }),
      lote(70.6, 5.3, 0xcdbd9a, 'r1.6x.8@63.8:n p1x1.9@66:n r1.1x.8@67.8:n p1.1x2@69.8:n', 'v.9x.7@62.4:n v.9x.7@65.6:n v.9x.7@68.4:n', { base: 3, pilas: [[60.2, .4, 0xc0ae89], [64.8, .4, 0xc0ae89], [67, .4, 0xc0ae89], [70.4, .4, 0xc0ae89]] }),
      tapia(85, 3, 0xc9a25a, '', { pinta: [[70.8, 76, 0, 1.6, 0x6f8b86], [71, 75.6, 1.6, 2.8, 0xd3b579], [79.6, 84, .7, 2.2, 0xb9a35c]], rot: [rotulo('BOSCH', 73.4, 2.2, 4, 1, null, 0xb03a2c), rotulo('Nuestro producto es|tecnología', 73.5, 1.1, 3.6, .7, null, 0xe6dcc0), rotulo('HANSA', 82.4, 2.4, 2.8, .7, null, 0x4a6a86)], zoc: [.4, 0x8d7f6d] }),
      tapia(90.2, 2.9, 0xb0a08a, 'g2.4x2.3@86.4:r g2.4x2.3@88.9:r', {}),
      tapia(96, 2.9, 0xa79a84, '', { pinta: [[90.2, 96, 0, 2.9, 0xc9b8a6, 'piedra']], rot: [rotulo('hansa', 93.6, 1.8, 2.4, .7, null, 0xe2ddd0)] }),
      tapia(103.4, 2.9, 0xb39c80, '', { rota: [[96.4, 103, .3, 2.6, 8]], coro: 0xa58d73 }),
    ], { arboles: [15.6, 43.4, 60.6, 70], postes: [3.8, 21, 48.8, 80, 95.4] }),
  ),
]
