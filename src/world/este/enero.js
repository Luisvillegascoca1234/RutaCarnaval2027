import { LAD } from './casas'
import { antejardin, calle, lote, norte, rotulo, sur, tapia } from './lote'

// 21 de Enero, del Hotel Oporto a Tarapacá, con las panorámicas de agosto de
// 2015. La línea sur del mapa está unos tres metros más cerca de la calzada
// que la real; las medidas se han tomado sobre la fachada verdadera.
const crema = 0xddd0b1, cal = 0xe6e2d8, gris = 0xa69e92, chapa = 0x8c8f90, salmon = 0xcf8a74, hueso = 0xe3ddcc
const blanco = 0xe9e7df

export const enero = calle('21 DE ENERO', 'BRASIL', 'TARAPACA 1',
  sur('122.8,410.18', [
    lote(8, 15.4, 0xd9d6cd, 's2.2x2.4@1.6:n d1.6x2.6@4.6:n c1.8x2.4@7:g', Array(4).fill('e2.6x1.9^.6@1.8:n e1.8x2.1^.5@4.8:n e1.8x1.9^.6@7:n'), { base: 3.4, vu: .6, losas: 0xe9e7e0, pilas: [[.3, .5, 0xe9e7e0, .2], [3.4, .5, 0xe9e7e0, .2], [6, .4, 0xe9e7e0, .2]], pinta: [[0, 3.2, 0, 3.2, 0xc9b8a6, 'piedra']], fondo: 13, lat: LAD }),
    // Hotel Oporto: torre de esquina con el cuerpo bajo acristalado.
    lote(19.6, 30, 0xeceae3, 's3x2.6@10:n s2.6x2.6@13.4:n', Array(8).fill('f3.4x1.5@10.2:t k.9x.6@13.4:t'), { base: 5, vu: .12, losas: 0xd9a27c, bandas: [[4.4, .7, 0xcf9468, .14], [5.1, 3.2, 0x46707a, .05], [8.4, .8, 0xcf9468, .14]], rot: [rotulo('HOTEL OPORTO', 11.4, 3.6, 5.6, .8, 0xe9e6dd, 0xb5322b, .3)], fondo: 4, lat: 0xe3dfd4 }),
  ]),
  sur('141.07,417.36', [
    lote(6, 15.4, 0xe3e1da, 'c1.8x2.4@1:g d1.8x2.5@3.4:n c1.4x2.4@5.4:g', Array(4).fill('e1.6x1.9^.6@1:n e1.7x2.2^.4@3.5:n e1.2x1.9^.6@5.4:n'), { base: 3.4, vu: .6, losas: 0xe9e7e0, pilas: [[2.2, .4, 0xe9e7e0, .2], [4.7, .4, 0xe9e7e0, .2]], pinta: [[0, 6, 0, 3.2, 0xb9a898, 'piedra']], fondo: 10, lat: LAD }),
  ], { sinEje: true }),
  sur('146.93,416.13', [
    lote(9.4, 3.3, 0xe6dfd9, 'r.8x1.2@4.2:n p1.4x2.3@6.7:o', null, { zoc: [.8, 0xc99a94], cub: ['chapa', .5, 0xb39a90, .3], fondo: 7 }),
    tapia(16.2, 2.9, 0xb0a89c, ''),
    tapia(17.4, 2.2, LAD, ''),
    tapia(27, 2.6, 0xb5aea2, 'g2.2x2.4@25.8:g'),
    lote(31.2, 11.8, LAD, 'x1x1@28.6', ['e3x1.6^.6@29.2:b', '', 'e2.4x1.7^.6@29:b'], { base: 3.2, lad: 1, zoc: [3, 0xb3ada2], cub: ['agua', -1.4, 0x8f8278], fondo: 11 }),
    lote(34.6, 8, 0xb0aaa0, 'r3x1.4^.7@33:b', 'k1.8x2.8^.8@33:m', { base: 2.6, lat: LAD, fondo: 6 }),
    lote(37.8, 10.4, LAD, 'g2x2.2@36.4:n', ['v1.8x1.6^.8@36:b', '', 'v1.4x1.4^.6@36.2:b'], { base: 3.2, lad: 1, zoc: [3, 0xb3ada2], cub: ['agua', .9, 0x8f8278], fondo: 11 }),
    tapia(43, 2.4, 0xe3ded6, '', { pinta: [38.4, 40.4, 42].map((a) => [a, a + .9, .1, 2.2, 0xc2565c]), casa: { d: 6, h: 5.2, color: 0xe0dbd0, s: [38.6, 45], altas: 'v1.6x1@40:m v1.6x1@43:m', base: 2.8, bandas: [[4.4, .5, 0xc2706a, .06]] } }),
    tapia(47.4, 2.3, 0xb09a90, 'g3x2.1@45.8:k'),
    lote(58.2, 9.6, LAD, 'm2.8x2.7@49.8:c m2.4x2.7@52.8:c m1.8x2.7@55.4:c p1.2x2.6@57.4:c', 'v2.4x1.8^1.6@48.8:o k1.3x1.6^1.7@52.4:o k1.3x1.6^1.7@54.4:o v1.7x1.8^1.6@57.2:o', { base: 3.6, vu: .4, lad: 2, zoc: [3.4, 0x9f9689], pret: 1.4, fondo: 11 }),
    lote(69.4, 5.8, 0xe3dcc3, 'r2.4x1.4@60.2:n p1.2@62:n g3.6x2.4@66.6:r', 'v2.6x1.3^1.1@60.6:m f4.4x1.3^1.1@66:m', { base: 2.5, vu: .2, bandas: [[5.5, .6, 0xe3e0d6, .3]], bal: [[59, 63.8, 2.5, 0xd9cba0, .4, 'muro'], [64.2, 69, 2.5, 0xe3e0d6, .4, 'muro']] }),
    tapia(70.6, 2.4, 0x3f4144, 'g1.1x2.2@70:n'),
    antejardin(75.4, .9, 0xb0a08c, 'r4.4x1^.6@73:n', { d: 1.8, h: 5.3, color: 0xe0d9c6, baja: 'g1.6x2@73:n v1x1@74.8:n', altas: 'v1.6x1@71.8:n v1x1@74.4:n', base: 2.7, cub: ['chapa', .5, 0xb0a89e] }),
    antejardin(79.2, .9, 0xb0a08c, 'r3.4x1^.6@77.4:n', { d: 1.8, h: 5.3, color: 0xe0d9c6, baja: 'p@76.4:m v1.4x1@78:n', altas: 'v1.6x1@77.2:n', base: 2.7, cub: ['chapa', .5, 0xb0a89e] }),
    lote(82, 8.6, 0xcbbb9b, 'c1.9x2.4@80.6:m', 'e1.7x2.1^1.2@80.9:b', { base: 3, vu: .5, pret: .5, lat: LAD }),
    lote(84.4, 7.4, 0xc4b494, 't1.9x2.5@83.4:a', 'v1.7x1.4^.6@83.4:b', { base: 3.6, rot: [rotulo('FARMACIA', 83.4, 3.1, 2.2, .8, 0x2f63a4, 0xffffff, .3)], lat: LAD }),
    lote(88.2, 8, 0xcbbb9b, 's2.8x2@86.2:n', 'v2.6x1.7^.6@86.2:m', { base: 3.2, vu: .5, pret: .7, bal: [[84.6, 87.8, 3.2, 0xd9ceb4, .6, 'muro']], rot: [rotulo('', 88, 6, .9, 6, 0xb0323a, 0xffffff, .5)], lat: LAD }),
    lote(90.3, 15.4, 0xd9d6cd, 'c1.8x2.4@89.3:g', Array(4).fill('e1.4x1.9^.6@89.3:n'), { base: 3.4, vu: .5, losas: 0xe9e7e0, fondo: 12, lat: LAD }),
  ], { arboles: [13.6, 53], postes: [43.4] }),
  sur('244.35,442.31', [
    lote(13, 7.2, blanco, 'x1x1@1.4:g p@3.4:g g1.8x2.2@5:g v1.2x1@8:g p@11:g', 'v1.2x.7^.4@1.6:m v1.2x.7^.4@4.4:m v1.4x1@7:n v1x1@9.8:m v1x1@12:m', { base: 3.2, zoc: [1.9, 0xb9b1a5], pinta: [[.4, 5, 5.2, 6.8, 0xe6e4dc]], cub: ['agua', .6, 0xa9a196], lat: LAD }),
    tapia(20.2, 3.3, 0xb5aea3, '', { coro: 0xa79f93 }),
    tapia(22.8, 2.6, 0xa39a8d, 'g2.5x2.4@21.6:r'),
    // Edificio de muro cortina ondulado, blanco y azul.
    lote(32.6, 17, 0xc9ccd0, 'j3.4x2.7@25:b j1.6x2.2^.6@28:b j2.8x2.7@30.8:b', '', { base: 3.6, vu: .7, vid: [[23, 32.4, 3.7, 16.8, 0x3d66a8, 9, 10, .14]], bandas: [[7.3, .4, 0xe9ecef, .24], [11.6, .4, 0xe9ecef, .24], [16.4, .5, 0xe9ecef, .24]], pilas: [[25.2, .3, 0xb9c9e0, .26], [28, .3, 0xb9c9e0, .26], [30.4, .3, 0xb9c9e0, .26]], lat: 0xe3e5e8, fondo: 16 }),
    lote(42, 8.4, 0xbfa890, 'v1.2x1.2@34.2:m p@35.8:c p@38:g x1.2x1@40.2 p@41.6:n', 'v2.4x1.4^1.6@35:n v2x1.4^1.6@38.8:n', { base: 3.4, vu: .5, lad: 2, zoc: [3.2, 0xb0a28e], pret: .5, rota: [[32.8, 41.8, .3, 3, 5]], fondo: 9 }),
    tapia(46.8, 2.9, 0xb5a994, 'g2.8x2.6@45.4:z', { rota: [[42.2, 46.6, .2, 2.7, 4]] }),
    tapia(52.2, 2.8, 0xb0a28c, 'p@50.6:m', { rota: [[47, 52, .2, 2.6, 6]] }),
    tapia(57, 2.9, 0x7d4a42, 'g3.8x2.5@54.6:n', { cub: ['onda', 1, 0xb0574c, .4] }),
    lote(62, 10.8, 0xe9e5d6, 'r1.4x1.6@59.4:n r2x1.6@61:n', ['f4.2x1.4@59.6:n', 'v3x1.7@59.6:b'], { base: 2.9, vu: .4, pinta: [[57, 62, 0, 1, 0xc9b8a6, 'piedra']], bandas: [[2.8, .4, 0xb0a89a, .06]] }),
    lote(66.4, 8.6, 0xe9e5d6, 'r1.8x1.6@63:n r2.2x1.6@65:n', 'f4x1.4@64.2:n', { base: 2.9, vu: .4, pret: 2.4, pinta: [[62, 66.4, 0, 1, 0xc9b8a6, 'piedra']], bandas: [[2.8, .4, 0xb0a89a, .06]] }),
    lote(73.8, 6.4, 0xe3ddc4, 'r2.4x1.6@69:n c2.2x2.2@72.2:g', 'v1.7x1.5@68.6:b w2.8x1.5@72:b', { base: 2.9, vu: .4, mira: 0xd9cdb4, gab: [[67, 71.6, 1.6, 0xd3ccba, 6]], pinta: [[66.4, 71.4, 0, 1, 0xc9b8a6, 'piedra']] }),
  ], { arboles: [2.6, 9.4], postes: [1] }),
  sur('325.87,464.21', [
    tapia(7.8, 3, 0xb9b0a3, '', { casa: { d: 4, h: 5, color: LAD, s: [2.4, 7.6], altas: '', base: 3 } }),
    lote(11.6, 6.6, LAD, 'g2.6x2.2@9.2:g v.8x1.2@11:n', 'v2.6x1.3@9.6:b', { base: 3, lad: 1, zoc: [2.8, 0xb0a596] }),
    lote(19.1, 9.2, LAD, 'x1.4x1@12.8:t p@14:m r1.8x1.4@16.6:n', ['v1.7x1.3@13.8:n v1.7x1.3@17:n', 'v1.7x1.5@13.8:b v1.7x1.5@17:b'], { base: 3, lad: 1, zoc: [2.8, 0xa8b0a4], pret: .3, lat: LAD }),
  ]),
  norte('236.7,429.28', [
    lote(8.4, 9.8, salmon, 'r2.2x2@5.4:n', ['v1.8x1.6^2.7@5.4:n'], { base: 4.6, vu: .5, zoc: [4.4, 0xd29682], pret: .8, rot: [rotulo('Coca-Cola', 6.4, 4.2, 2.2, .6, 0xb8262b, 0xffffff, .3)], fondo: 11 }),
    lote(14, 9.2, LAD, 'c2.6x2.6@10.2:g p@13:g', 'v1.2x1.5^2.6@9.8:m v1.4x1.5^2.6@12.4:m', { base: 4.2, lad: 1, pret: .3, zoc: [.4, 0x9c9285] }),
    lote(18.6, 5, 0xa49a8d, 'c2.8x2.5@16.4:g', 'v2.6x1@16.2:m v1x1@18:m', { base: 3 }),
    lote(26.8, 6.8, 0x4f8f5c, 'p@19.4:m s1x1.8@20.8:r d1.8x2.2@22.8:r r2x1.4@25.4:r', 'v2.8x1.7^.7@20.8:r v2.6x1.7^.7@25:r', { base: 3.2, pilas: [[22.9, .4, 0xd3a86c, .1], [18.8, .2, 0xd3a86c, .08], [26.6, .2, 0xd3a86c, .08]], bandas: [[3.1, .2, 0xd3a86c, .08], [6.6, .3, 0xd3a86c, .14]] }),
    lote(29.6, 6.8, 0x4f8f5c, 'g2.2x2.3@28.2:r', 'v1.6x1.7^.7@28.2:r', { base: 3.2, rot: [rotulo('', 28.8, 7.6, 2, 4.2, 0x2f5a44, 0xffffff, .6)], bandas: [[6.6, .3, 0xd3a86c, .14]] }),
    lote(37, 3, 0x24324f, 'a2.4x2.2@31:n s.9x1.9@32.4:r', null, { rot: [rotulo('PEPSI', 35, 1.4, 2.6, 2.4, 0x2f63b8, 0xffffff, .03)], cub: ['chapa', .4, 0xa9a196], fondo: 6 }),
    tapia(41.2, 2.6, 0xa65044, 'g3.8x2.4@39:r'),
    tapia(51.2, 3.2, 0xc98a4c, 'g1.8x2@48.4:r', { rot: [rotulo('RESIDENCIAL', 41.6, 6, .9, 5.4, 0xe6e3da, 0x2f4f8c, .5)] }),
    tapia(54, 2.7, 0xa65044, 'g2.4x2.5@52.6:r'),
    lote(61.4, 12, LAD, 'd1.6x2.4@56.8:n x1.4x1@59.8:p', ['v2.4x1.7^1.4@55.4:b v2x1.7^1.4@58.6:b', 'v2.4x1.8@55.4:b v2x1.8@58.6:b'], { base: 3.4, lad: 1, zoc: [3.2, salmon], pilas: [[57.2, .35, 0x3a3a3c, .3]], fondo: 11 }),
    tapia(72.2, 1.4, 0xb9b2a6, 'r3x1.5^.6@63:n p.9x2@65:c m5x2.6@68.6:c', { pilas: [[66, .4, 0xe0dbcf, .3], [71.4, .4, 0xe0dbcf, .3]], casa: { d: 3, h: 9, color: 0xc9bfae, baja: '', altas: 'f2.4x1.5@62.8:n f1.6x1.5@65.4:n f3x1.5@68.8:n', n: 2, base: 3.4, vu: .7, bandas: [[4.2, .7, 0xe0dbcf, .1], [7, .7, 0xe0dbcf, .1]], gab: [[62, 64.4, 1, 0xb09a86, 7], [67, 71.4, 1.2, 0xb09a86, 7]], hondo: 9 } }),
    lote(83.8, 8.8, 0xcf7f6c, 'r1.8x1.5@75:n m1.6x2.2@79.6:c r2x1.5@81.6:n', 'v2.4x1.6^2@74.2:b v2.6x1.6^2@80.4:t', { base: 4, vu: .4, pinta: [[72.2, 83.8, 4, 8.7, 0xf3e3d8, 'ladrillo']], fondo: 10 }),
    lote(88.5, 9, 0xcf7f6c, 'r1.2x1.5@85.6:n', 'v2.2x1.7^2@86.6:b', { base: 4, vu: .4, pinta: [[83.8, 88.5, 4, 8.9, 0xf3e3d8, 'ladrillo']], fondo: 10 }),
  ], { ini: 3, postes: [35.2, 42] }),
  norte('346.78,458.85', [
    tapia(1.6, 2.4, gris, ''),
    lote(9.6, 6.6, 0xb3a68c, 'g2.4x2@4:r r2.4x1.3@7:n', 'v2.4x1.3^.9@6.8:m', { base: 3, pret: .4 }),
    lote(21.2, 6.6, 0xb3a68c, 'g1.8x2@11.4:r r2.4x1.4@14.4:n g4x2@18.8:r', 'v2.2x1.3^.9@14.4:m v2x1.3^.9@18.8:m', { base: 3, pret: .4, pinta: [[14.2, 14.7, 2.4, 4, 0x3f7a5a], [14.7, 15.3, 2.4, 4, 0xd9b95a], [15.3, 15.9, 2.4, 4, 0xb8323a]] }),
    lote(31.4, 5.4, 0xa3988a, 'g1.8x2.1@23:n r1.6x1.4@25.4:n g3x2.4@28.6:r', 'v1.6x1@22.4:n v2x1@25:n v2.4x1@28.6:n', { base: 3.6, bandas: [[3.4, .5, 0xa8604c, .06]] }),
    lote(41, 12, 0xb0b4a4, 'p1.2x2@32.4:m g2x2.2@34.6:r g3.8x2.4@38.8:r', ['b3.4x2.1@39:n', '', 'e4x1.7@39:n'], { base: 3, vu: .7, vid: [[31.8, 36, 3.1, 11.8, 0x2f2b2e, 5, 3, .1]], pilas: [32, 34, 36.2, 40.8].map((s) => [s, .3, 0xd9d3c0, .24]), bal: [[36.6, 40.8, 3, 0x86b09a, .5, 'muro']], pinta: [[36.4, 40.8, 6.4, 8.6, 0xa9c2a0]], fondo: 12, lat: LAD }),
    lote(50.4, 7.6, LAD, 'm1.4x2.3@41.8:c m1.6x2.3@43.6:c r1.2x1.8@46.4:n m1.6x2.2@48.6:g', 'e2.8x2.2^.9@43:b e4.2x2.2^.9@47.8:b', { base: 3, vu: .4, lad: 2, zoc: [2.8, 0x9c9184] }),
    tapia(53.6, 1.6, LAD, '', { casa: { d: 6, h: 4.2, color: LAD, altas: '', base: 2 } }),
    tapia(59, 2.4, 0x5d3a36, 'g4.4x2.3@56.4:r'),
    lote(69.4, 12.2, 0xddd0b4, 'm2.2x2.4@62:c s.8x1.2^.6@64.4:g m2x2.4@66.8:c', Array(2).fill('e3.8x2.4^1.2@62.2:n e3.8x2.4^1.2@67:n'), { base: 3, vu: .6, zoc: [2.8, 0xb79a80], pilas: [[60, .5, 0xc99a7a, .1], [64.6, .4, 0xc99a7a, .1], [69.1, .5, 0xc99a7a, .1]], bandas: [[2.8, .3, 0xb5785c, .1]], gab: [[60, 64.4, .9, 0xb5785c, 6], [64.8, 69.2, .9, 0xb5785c, 6]], lat: LAD, fondo: 11 }),
    tapia(75, 2.5, 0x5f4a40, 'g5x2.3@72:m'),
    tapia(78.6, 2.5, 0xa89d8f, '', { casa: { d: 6, h: 4.4, color: LAD, s: [74, 78.6], altas: '', base: 2 } }),
    lote(88.4, 6.4, 0x7fb3a6, 'c3.4x2.6@81.4:g r.8x1.2@85:n p@86:m', 'v2.2x1.6^.8@80.6:b b2.8x2.2@84.2:n v2.4x1.8^.8@87:n', { base: 2.8, vu: .3, zoc: [2.6, 0xb0785f] }),
    lote(98, 7, blanco, 'v2.8x1.6@92.2:n m1.8x2.2@96:c', 'v2.8x1.5^1.4@91.4:n v2.8x1.5^1.4@95.4:n', { base: 3, bandas: [[6.7, .4, 0xd9c98c, .08]] }),
    tapia(103.4, 3.2, 0xd3cfc6, '', { casa: { d: 5, h: 5.8, color: 0xc9c5bc, altas: '', base: 3 } }),
  ], { postes: [12.4, 103] }),
)
