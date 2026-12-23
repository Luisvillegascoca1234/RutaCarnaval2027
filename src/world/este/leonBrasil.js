import { LAD } from './casas'
import { antejardin, calle, lote, norte, rotulo, sur, tapia } from './lote'

// León, Rodríguez, 1 de Noviembre y Herrera al este de Avenida Brasil, con las
// panorámicas de agosto de 2015. Al sur de León está el recinto cultural con
// su auditorio de gradas inclinadas, el Banco de Sangre y, por detrás, el
// colegio y el patio techado de 1 de Noviembre.
const crema = 0xddd0b1, cal = 0xe6e2d8, gris = 0xa69e92, chapa = 0x8c8f90, piedra = 0xa99f91, ocre = 0xcfb58c
const lienzo = [[0x7a4a4a, 0xb0745c], [0x3f6f9c, 0xd9c9ae], [0xb9853a, 0x4a5a3a], [0xc04a3c, 0xe0d6c0], [0x4a7a8c, 0xd0a04a], [0x6d4a7a, 0xd9b0a0]]
const murales = (a, n, paso, y = .6) => Array.from({ length: n }, (_, i) => { const [p, q] = lienzo[(i * 5 + 2) % 6], s = a + i * paso; return [[s, s + paso * .78, y, y + 1.9, p], [s + .5, s + paso * .5, y + .4, y + 1.4, q]] }).flat()

export const leonBrasil = [
  ...calle('LEÓN', 'BRASIL', 'TEJERINA',
    sur('70.6,590.99', [
      // Recinto cultural: la fachada real queda unos cinco metros tras el jardín.
      tapia(12, .14, 0xb3ada2, 'r7x1.9^.1@4:b'),
      tapia(24, .14, 0xb3ada2, '', { casa: { d: 4.6, h: 9.4, color: ocre, s: [11, 24], hondo: 16, lat: ocre, base: 4, altas: '', vid: [18.1, 20, 21.9].map((s) => [s, s + 1.3, .6, 9, 0x4b4a48, 2, 5, .04]), pilas: [17.8, 19.7, 21.6, 23.5].map((s) => [s, .5, 0xe0cfa8, 1.1]) } }),
      tapia(46, .14, 0xb3ada2, '', { casa: { d: 4.6, h: 9.3, color: ocre, s: [24, 45.6], hondo: 18, lat: ocre, base: 5, altas: '', baja: 'k.9x.6^2.7@26.4:n k.6x.6^2.7@30 k.6x.6^2.7@33 k.6x.6^2.7@39.4 k.6x.6^2.7@43 d1.2x2@41.4:p d1.2x2@45:p', pinta: murales(26.6, 6, 2.45) } }),
      // Torre escénica con la escalera calada y las gradas en triángulo.
      tapia(59, .14, 0xb3ada2, '', { casa: [
        { d: 4.6, h: 9.3, color: ocre, s: [45.6, 50], hondo: 18, lat: ocre, altas: '', base: 5, pinta: murales(46, 1, 3) },
        { d: 4.6, h: 10.6, color: 0xd2b88c, s: [50, 52.3], hondo: 4, lat: ocre, altas: '', base: 5, pinta: [.3, 2.4, 3.9, 5.4, 6.9, 8.4].map((y) => [50.3, 52, y, y + (y < 1 ? 1.6 : 1), 0x3a3430]) },
        { d: 4.6, h: 13.4, color: 0xd2b88c, s: [52.3, 58.8], hondo: 18, lat: ocre, base: 5, altas: '', baja: 'd1.6x3.2@56.6:p', pinta: murales(52.6, 1, 2.6) },
      ] }),
      tapia(70, .14, 0xb3ada2, '', { casa: { d: 4.6, h: 4.2, color: 0xd2ab70, s: [58.8, 69.4], hondo: 12, baja: 'k1.2x.6^2.6@60.6:n k1.2x.6^2.6@67.6:n', pinta: [[59.6, 61.4, .5, 2.4, 0xe0dccf], [61.6, 63.8, .6, 2.4, 0x8fa24a], [62.2, 63.4, .7, 2, 0x2f3430], [64.4, 66.6, .6, 2.4, 0x8fa24a], [65, 66.2, .7, 2, 0x2f3430], [66.8, 68.6, .5, 1.6, 0xe0dccf]] } }),
      tapia(77.6, .14, 0xb3ada2, 'r5.4x1.8^.1@73.6:b', { casa: { d: 5, h: 3, color: 0xdfe0dc, s: [72.4, 76.4], cub: ['hastial', 1.1, 0xb9bcbd], hondo: 9 } }),
      // Banco de Sangre.
      tapia(90.2, .14, 0xb3ada2, '', { casa: [
        { d: 4.6, h: 3, color: blancoB(), s: [76.8, 79], baja: 'r1.5x.8^1.45@77.9:n', hondo: 8 },
        { d: 4, h: 8.2, color: blancoB(), s: [79, 82.6], hondo: 9, base: 3, altas: '', baja: 'r2.5x.85^1.45@80.8:n', vid: [[79.3, 82.3, 3.1, 7.4, 0x8a7f6c, 3, 5, .06]], bandas: [[7.6, .5, 0xd9d9d4, .3]] },
        { d: 4.6, h: 7, color: blancoB(), s: [82.6, 90], hondo: 9, base: 3.2, baja: 'd2x2.2@84.4:n v1.6x1.2@88.6:n', altas: 'v1.8x1.6@84.6:n v2x1.6@88.4:n', rot: [rotulo('BANCO DE|SANGRE', 85, 3.7, 3, .9, 0xb0262c, 0xffffff, .5)], bandas: [[6.7, .4, 0xd9d9d4, .3]] },
      ] }),
      tapia(96, .14, 0xb3ada2, '', { casa: { d: 4.6, h: 3.4, color: 0xd9cc9c, s: [90, 96], hondo: 6, zoc: [2, 0x2f5a9c], lat: 0xd9cc9c } }),
      ...[106, 116.4].map((a, i) => tapia(a, .14, 0xb3ada2, '', { casa: { d: 4.6, h: 2.5, color: 0xe0d6a6, s: [i ? 106 : 96, a], hondo: .3, zoc: [1.9, 0x2f5a9c], pilas: [0, 1, 2, 3].map((k) => [a - 10 + k * 2.6, .24, 0x3f6cae, .06]) } })),
      tapia(121, .14, 0xb3ada2, 'g3.6x2.3@118.6:n', { casa: { d: 5.4, h: 3.2, color: 0xb9b0a3, s: [115.6, 118], hondo: 3 } }),
      ...[131.6, 142.5].map((a, i) => tapia(a, .14, 0xb3ada2, '', { casa: [{ d: 4.6, h: 2.5, color: 0xe0d6a6, s: [i ? 131.6 : 121, a], hondo: .3, zoc: [1.9, 0x2f5a9c], pilas: [0, 1, 2, 3].map((k) => [a - 10.4 + k * 2.6, .24, 0x3f6cae, .06]) }, ...(i ? [] : [{ d: 9, h: 3.8, color: 0xe3dfd2, s: [124, 136.6], hondo: 6 }])] })),
    ], { arboles: [4.6, 88, 99.4], postes: [5.4, 44, 109.8, 134] }),
    sur('219.07,628.43', [
      lote(7.6, 5.4, LAD, 'g2.4x2.3@2.4:r v1.3x1.1@5.8:m', 'v1.5x1.2@2.4:m v1.5x1.2@5.6:m', { base: 2.8, lad: 1, zoc: [2.6, 0xa69c8e] }),
      tapia(14.4, 2.5, 0xb9a98f, 'g2.2x2.2@11:r', { casa: { d: 4, h: 3.2, color: 0xc9bda5, cub: ['chapa', .9, 0xa59b90] } }),
      antejardin(23, 1.5, piedra, 'g1x1.6@16.4:m r3x.8^.8@20:n', { color: 0xcf9e85, baja: 'v1.6x1@16.6 p@18.6 v1.6x1@21' }),
      antejardin(32, 1.4, piedra, 'g1x1.6@25:r', { color: crema, baja: 'v1.6x1@25 p@27.4 v1.6x1@30', cub: ['onda', 1, 0xb58a78] }),
      lote(42.6, 6, 0xc98a72, 'v1.5x1.1@34:b p@36.6:m g2.4x2.3@40:r', 'v1.6x1.2@34:b v1.6x1.2@37:b v1.6x1.2@40.4:b', { base: 2.9, zoc: [.8, 0xa59b8c], lat: LAD }),
    ], { arboles: [18], postes: [1.2, 41] }),
    norte('139.32,597.12', [
      antejardin(1.6, 1.4, 0xa9604f, '', { color: gris, s: [-.6, 1.6], h: 4.4, altas: 'v1' }),
      antejardin(10.6, .5, 0x8f8981, 'r8.6x1.3^.4@6:n', { d: 2.4, color: cal, h: 2.9, baja: 'v1.5x.9@2.8:n p@4.6:n v1.5x.9@6.6:n p@9:n', cub: ['teja', .8, 0xb7a08c] }),
      antejardin(20.4, .5, 0x8f8981, 'r9.4x1.3^.4@15.6:n', { d: 2.4, color: cal, h: 2.9, baja: 'v1.5x.9@12:n p@14:n v1.5x.9@16:n p@18.6:r', cub: ['teja', .8, 0xb7a08c] }),
      antejardin(30.6, .5, 0x8f8981, 'r9.4x1.3^.4@25.6:n', { d: 2.4, color: 0x3f8a76, h: 2.9, baja: 'v1.5x.9@22:r p@24:r v1.5x.9@26.4:r p@28.8:r', cub: ['teja', .8, 0xb7a08c] }),
    ], { cantos: [0, 3.7], arboles: [5.6], postes: [2.2, 29] }),
    norte('179.06,607.79', [
      lote(4, 2.7, 0xd06a3a, 's1.8x1.8@1.8:b p@3.4:b', null, { zoc: [.8, 0x3f8aa0], cub: ['teja', .6, 0xb7a08c, .5], fondo: 6 }),
      lote(15.4, 2.6, 0xcbbd98, 'g1.4x2@4.8:b r1.2x1.2@6.8:b r1.2x1.2@8.8:b p@10.4:b r1.2x1.2@12:b p@14.4:m', null, { cub: ['teja', .8, 0xc9c1b4], fondo: 7 }),
      tapia(21, 2.3, 0xb5785c, 'p@17.8:r', { cub: ['onda', .3, 0xb0846e] }),
      tapia(26.4, 1.9, 0xb5785c, 'r4x.7^1@23.6:m', { coro: 0x8a4a3a }),
      lote(30.6, 6.4, 0x3f7a62, 'r2.4x1@27.4:m p@29:m', ['v1.2x1.2@27.2:b v1.4x1.2@29.4:b', 'v1.2x1.1@27.2:b v1.4x1.1@29.4:b'], { base: 2.5, zoc: [2.3, 0xb5785c], bandas: [[2.6, .14, 0xe0d9c6, .04], [4.4, .14, 0xe0d9c6, .04]] }),
    ], { cantos: [0, 3], arboles: [10, 14.8, 23], postes: [2] }),
    norte('219.27,617.58', [
      antejardin(9, 1.7, 0xd2a44f, 'g1x1.7@4:m r3x.7^1@7:b', { d: 2.2, color: 0xb8543a, h: 2.9, baja: 'v1.3x1@3:b p@4.8:b v1.5x1@7:b', cub: ['teja', .8, 0xb79c86] }),
      antejardin(18, 1.7, 0xd2a44f, 'g1x1.7@14:b r3x.7^1@11.4:b', { d: 2.2, color: 0xb8543a, h: 2.9, baja: 'v1.3x1@10.6:b p@12.8:b v1.5x1@15.4:b', cub: ['teja', .8, 0xb79c86] }),
      antejardin(23.6, 1.1, 0x5a5552, 'r5x1^.7@20.8:n', { d: 2.2, color: cal, h: 2.9, baja: 'v1.6x1@19.8:n p@22:n', cub: ['teja', .7, 0xb79c86] }),
      lote(28, 4.6, 0xd9c99c, 'v1.4x1.1@25:m p@26.4:r g1.8x2.2@27.4:r', 'v1.3x1@25:n v1.3x1@27:n', { base: 2.6 }),
      lote(30.8, 6.2, LAD, 'v1.2x1@29.4:m', 'v1.2x1@29.4:m', { base: 2.8, lad: 1 }),
    ], { cantos: [0, 3.7], arboles: [4.2, 10.6, 16.2, 18.8, 27.6] }),
    norte('262.52,628.91', [
      lote(7.4, 3, 0xc9bda5, 'v1.4x1@2:m p@4.4:m v1.2x1@6.2:m', null, { zoc: [.7, 0xa59b8c], cub: ['teja', .8, 0xb79c86], fondo: 7 }),
      antejardin(16.4, 1.5, piedra, 'g1x1.6@9:r', { color: cal, baja: 'v1.6x1@9.6 p@11.8 v1.6x1@14.4', cub: ['teja', .8, 0xb79c86] }),
      lote(24, 5.6, LAD, 'g2.4x2.3@18.6:m p@21:m v1.2x1@22.8:m', 'v1.5x1.2@18.4:m v1.5x1.2@22:m', { base: 2.8, lad: 1, zoc: [2.6, 0xa69c8e] }),
      tapia(34.1, 2.4, 0xb79a78, '', { rota: [[24.6, 33.6, .3, 2.2, 7]] }),
    ], { arboles: [12] }),
  ),
  ...calle('RODRIGUEZ', 'BRASIL', 'TARAPACA 1',
    norte('304.49,502.63', [
      lote(11, 5.4, 0xc3bba8, 'p@2.6:m r1.2x1@4.4:n', 'v1.4x1@3:n v1.4x1@10.2:n', { base: 2.8, lat: LAD }),
      tapia(13.6, 2.6, 0x4b4845, 'g2.4x2.4@12.2:n'),
      tapia(20, 2.7, 0xa89a88, 'g2x2.3@18.8:m', { casa: { d: 6, h: 5, color: LAD, altas: 'v1x1@15', base: 2.6 } }),
      lote(27.4, 5.2, 0xa99e8b, 'g1.4x2.2@20.6:m m1.4x2.2@23:c m2.6x2.3@25.8:c', 'v1.6x1.2@22:n v2.4x1.2@25.6:n', { base: 2.8, vu: .4, bandas: [[2.7, .3, 0xc4baa4, .08]] }),
      tapia(32.4, 2.6, 0x9c4a40, 'g4.4x2.4@30:r'),
      tapia(37.6, 2.9, LAD, ''),
      lote(48, 9, LAD, 'v1.2x1@38.8:b m1.4x2.2@41.4:c m1.4x2.2@43.4:c g2.4x2.4@46.2:r', ['h3x1.7@40 h1.8x1.7@44 h2.6x1.7@46.6', 'h3x1.7@40 h1.8x1.7@44 h2.6x1.7@46.6'], { base: 3, lad: 1, vu: .3, zoc: [2.8, 0xa99c8b], pinta: [[43, 45, 3.1, 8.9, 0xe9cfbb, 'ladrillo']], fondo: 11 }),
      lote(52, 6.4, 0xb09a7a, '', 'v1.2x1@50:n', { base: 3, zoc: [2.8, 0xb0755f] }),
      tapia(56.8, 2.8, 0xb0755f, 'g1.8x2.3@55.4:r'),
      lote(60.4, 5, 0xa8957a, 'g3x2.3@58.6:r', 'v2x1.1@57.6:m', { base: 2.8 }),
      tapia(64.6, 2.7, 0x9c4a40, 'g3.6x2.5@62.6:r'),
      tapia(72.5, 2.6, LAD, 'p@70:t p@71.6:g', { coro: 0xb9ac97 }),
    ], { arboles: [6, 15.6, 17.6, 53], postes: [1.4, 20.8, 38] }),
    norte('334.27,510.33', [
      lote(5, 3.2, 0xa89a86, 'm.8x2@.6:c v1.4x1.1@3.2:m v.6x.9@4.6:m', null, { fondo: 6 }),
      tapia(9.2, 2.7, 0xa3988a, '', { casa: { d: 5, h: 7, color: LAD, s: [4, 8], altas: 'v.8x.9@4.8', n: 2, base: 2 } }),
      tapia(12.2, 2.5, 0x9c4a40, 'g2.8x2.2@10.6:r'),
      tapia(16.4, 2.5, 0x3f5f44, 'g3.8x2.2@14.4:v'),
      tapia(20.1, 2.6, LAD, 'g.8x1.8@19.4:r'),
    ], { postes: [2.4] }),
    sur('140.95,471.26', [
      tapia(6.6, 2.2, 0xb0755f, 'g1.4x2@.6:r g2.6x2.1@3:r', { casa: { d: 4, h: 4.8, color: cal, s: [-1, 7], altas: 'v1.6x1.2@.4:m v1.6x1.2@2.6:m v1.8x1.2@5.4:m', base: 2.6, cub: ['chapa', .5, 0xb0a89e] } }),
      antejardin(15, 1.1, 0xb0755f, 'r2.6x1^.8@8:r g1x1.8@10.4:r r2.4x1^.8@12.8:r', { d: 2.2, color: cal, h: 2.9, baja: 'v1.4x1@8.6:r p@10.6:r v1.4x1@13:r', cub: ['teja', .8, 0xc4b5a0] }),
      antejardin(25.6, 1.1, 0xb0755f, 'r2.6x1^.8@17:r r5x1^.8@22:r', { d: 2.2, color: 0xd9c9b0, h: 2.9, baja: 'v1.4x1@17:r p@19.4:r v1.4x1@22:r', cub: ['teja', .8, 0xc4b5a0] }),
      tapia(30.1, 1.8, 0xc9c1b2, 'g1x1.7@26.8:r', { casa: { d: 4, h: 2.9, color: cal, cub: ['teja', .8, 0xc4b5a0] } }),
    ], { cantos: [3.7, 0], arboles: [13.6, 17], postes: [-.4] }),
    sur('180.4,481.47', [
      tapia(9.6, 2.1, 0xb0705f, '', { coro: 0x9c5a4c, casa: { d: 5, h: 2.9, color: 0xb0604f, s: [1, 6], cub: ['chapa', .7, 0xa9a196] } }),
      antejardin(13.8, 1.8, 0xa3988a, 'r1.6x1@11.4:m', { color: 0xb9ab95, h: 2.9, baja: 'v1.6x1@11.8', cub: ['teja', .8, 0xb0a596] }),
      lote(19.6, 11, 0xb9b1a2, 'g2.2x2.4@15.4:r p@18.4:r', ['e5x1.8^.5@16.7:b', 'e5x1.8^.5@16.7:b'], { base: 3.3, vu: .4, pret: 1, pilas: [[14, .3, 0xc9c1b2, .1], [19.4, .3, 0xc9c1b2, .1]], fondo: 10, lat: LAD }),
      lote(24, 2.8, 0x8fc06a, 'g.8x1.9@20.4:r t1.6x1.9@22.4:v', null, { rot: [rotulo('MOVIL', 23.4, 1.2, .8, .5, 0xe0dccf, 0x35507e, .03)], cub: ['chapa', .5, 0xa39a8f], fondo: 6 }),
      lote(28.8, 2.8, 0xa89a88, 'v1.2x1@25.2:m p@26.4:m', null, { cub: ['teja', .8, 0xb0a596], fondo: 7 }),
      tapia(30.4, 2.5, 0x8a4460, 'g1.5x2.2@29.8:r'),
    ], { cantos: [3, 0], arboles: [9.8, 20.8], postes: [.6] }),
    sur('220.11,491.75', [
      lote(4.8, 12, cal, 'r1.8x1.2@.4:r p@1.8:r r1.8x1.2@3.4:r', ['e4.4x1.6@2.4:r', 'e4.4x1.7@2.4:r', 'v2x1.3@1:r v1.8x1.3@3.6:r'], { base: 3, vu: .5, bandas: [[2.8, .3, 0xa0564c, .06], [6, .16, 0xa0564c, .05], [9, .16, 0xa0564c, .05]], cub: ['agua', .8, 0xa9a196], lat: cal, fondo: 11 }),
      lote(14.2, 3.1, 0xb39a88, 'g1.4x2@6:g p@8:m v1.2x1@9.8:m p@12.2:m', null, { zoc: [1, 0x9c6a5c], cub: ['teja', .8, 0xb0a596], fondo: 7 }),
      lote(18.4, 6.2, 0xb07a66, 'g2.2x2.2@16.4:n', 'v3x1.4@16.4:m', { base: 3, lad: 2, zoc: [2.8, 0xb39488] }),
      lote(23.4, 9.4, LAD, 'p@19:y v1.6x1@20.6:m g1.8x2.2@22.4:v', ['e4.6x1.9@20.8:v', 'e4.6x2^.7@20.8:v'], { base: 2.8, lad: 1, zoc: [2.7, 0xb09a90], pret: .5 }),
      lote(29.9, 13.8, 0xb9b1a5, 'g2.8x2.4@25.4:y h2.6x1.6@28.4', ['e2.8x2.2@25.4:n e2.4x2.2@28.6:n', 'h2.8x2.2@25.4 h2.4x2.2@28.6', 'h2.8x2.2@25.4 h2.4x2.2@28.6'], { base: 3.3, vu: .9, losas: 0xa39c91, pinta: [6, 9.2, 12].map((y) => [27, 28, y, y + 1, 0xa39c91]), fondo: 12, lat: LAD }),
    ], { cantos: [3.7, 0] }),
    sur('259.32,501.89', [
      tapia(8.2, 2.5, 0xb0755f, 'g3x2.4@6.4:r'),
      lote(18, 2.5, LAD, 'x1.2x1@10 p@14.6:r', null, { cub: ['chapa', .4, 0xa39a8f], fondo: 6 }),
      lote(23.4, 11.4, cal, 'm2.4x2.2@20.2:c m.9x1.4^.8@22.4:m', 'k.7x6.4^.6@19:n k2.2x6.4^.6@21.4:n', { base: 3.8, vu: .6, zoc: [3.6, 0xdcd9d0], pilas: [[18.3, .5, crema, .2], [19.7, .3, 0xe9e6dd, .3], [22.9, .5, crema, .2]], pret: .6, fondo: 12 }),
      lote(31, 12.8, 0xe3ddea, 'm1.4x2.3@24.2:c t1.2x2.2@27.2:n m2x2.2@29.4:c', Array(3).fill('v1.6x1.2@24.8:b v1.2x1.2@30.4:c'), { base: 3.8, vu: .6, zoc: [3.6, 0xdcd9d0], vid: [[26.8, 28.6, 4, 10.6, 0x3a3f4a, 2, 5, .3]], gab: [[26, 29.4, 1.8, 0xd3ad7a, 4]], pinta: [[29.6, 31, 3.8, 12.7, crema]], fondo: 13 }),
      lote(34.8, 11.4, cal, 'k.6x1.2^1@31.6:n v1.6x1.2@33.4:n', Array(2).fill('v1.9x1.4^1.2@33:n'), { base: 3.8, vu: .6, zoc: [3.6, 0xdcd9d0], pret: .8, fondo: 11 }),
    ], { postes: [-1] }),
    sur('303.28,513.26', [
      // Hasta el callejón: la casa verde de la esquina y la de tres plantas.
      lote(-6.8, 5.3, 0xb9c9a4, 'p.9x2@-9.4:n v1x1@-7.8:n', 'v1.6x.9@-9.8:n', { base: 2.8, pinta: [[-9, -7, 2.4, 4.4, 0x7fa0b8]], cub: ['teja', .5, 0xb8806a, .3], fondo: 7 }),
      lote(-1.4, 9.6, LAD, 'p.9x2@-6:n v1.4x1@-4.4:n', ['v1.8x1.1@-5:n', 'v1.6x1.1@-5.4:n v1.6x1.1@-3:n'], { base: 3.4, lad: 1, zoc: [3.2, 0xa9a196], pret: .8, fondo: 9 }),
      tapia(0, 3.1, 0xa9a196, ''),
      tapia(3.2, 2.2, LAD, 'g.9x1.8@2.2:r'),
      lote(7.2, 2.8, 0xa3988a, 'v1.8x1@5.4:n', null, { cub: ['teja', .7, 0xc9bfb0], fondo: 7 }),
      antejardin(14.6, 1.2, 0xe3e0d8, 'r6.4x.9^.9@11:b', { color: 0xc9bda5, h: 2.8, baja: 'v1.6x1@9 p@11 v1.6x1@13', cub: ['teja', .8, 0xc9bfb0] }),
      tapia(16.4, 1.2, 0xb0755f, ''),
      lote(25.6, 7.4, 0xd9b468, 'v1.6x1.2@19:b v1.6x1.2@22.8:b', ['v2x1.3@18.6:b v1.7x1.3@23:b', 'v1.7x1@18.4:b v1.7x1@23:b'], { base: 2.6, vu: .7, zoc: [.6, 0xb0604f], bandas: [[2.5, .3, 0xe6e2d8, .08], [5, .2, 0xe6e2d8, .06]], pinta: [[16.4, 25.4, 5.2, 7.2, 0xf3e3d8, 'ladrillo']], gab: [[17, 20, 1.2, 0xe6dfd2, 3], [21.6, 24.6, 1.2, 0xe6dfd2, 3]] }),
      tapia(29.3, .6, 0xb0604f, '', { coro: 0x5f8048 }),
    ], { ini: -11, arboles: [-3.4, 2.6, 17.4] }),
  ),
  ...calle('1 DE NOVIEMBRE', 'BRASIL', 'TEJERINA',
    norte('180.22,736.22', [
      // Colegio de tres plantas, muros pintados, patio techado y cierre de reja.
      lote(18.4, 7.4, 0xb8604a, 'r2.4x.8@2.4:n r2.4x.8@6:n r2.4x.8@10:n r2.4x.8@14:n g1.4x2@17.2:n', Array(2).fill('v2.6x1.1@2.2:n v2.6x1.1@6:n v2.6x1.1@10:n v2.6x1.1@14:n v1.6x1.1@17:n'), { base: 2.5, vu: .2, losas: 0x9c9180, bandas: [[7.1, .3, 0xb0a596, .3]], pilas: [[4.2, .3, 0x9c9180, .1], [8, .3, 0x9c9180, .1], [12, .3, 0x9c9180, .1], [16, .3, 0x9c9180, .1]], fondo: 9, lat: LAD }),
      tapia(26.4, 2.4, 0xa89d90, 'g1.6x2.2@24:r'),
      tapia(32.6, 2.4, 0x9c8a8c, 'g3x2.2@29:r', { pinta: [[31, 32.4, .3, 2, 0x7d4a6c]] }),
      ...[43, 53.4, 63.8].map((a, i) => tapia(a, 2.3, [0x8f7f86, 0xb99a3f, 0x4f7a94][i], '', { pinta: murales([32.8, 43.2, 53.6][i], 3, 3.3, .2) })),
      tapia(66, 2.6, 0xc9a24a, 'g1.6x2.3@64.8:r'),
      // Patio de la facultad tras la verja; el pabellón girado y el techado son de piezas.js.
      ...[79, 92, 104, 116.6, 129.6, 142.7].map((a, i, l) => { const w = a - (l[i - 1] ?? 66); return tapia(a, .14, 0xb3ada2, `r${(w - .2).toFixed(1)}x1.9^.1@${(a - w / 2).toFixed(2)}:b`) }),
    ], { arboles: [77, 81.6, 88.6, 108, 112, 117, 122, 126, 132, 137, 141], postes: [14.6, 92.6, 134] }),
    norte('232.72,749.79', [
      lote(7, .5, 0xa89d90, '', null, { tapia: 1, fondo: .3, customRoof: true }),
      lote(14, 5.2, 0xb0604f, 'g3x2.2@9:y r1.4x1@13:n', 'v1.6x1@9:n v1.6x1@12.4:n', { base: 2.6, zoc: [2.5, 0xc99a8c] }),
      lote(21.6, 5.3, 0xb0705f, 'r1.4x1@15:n p@17:r r1.4x1@19.4:n', 'v1.6x1@15.6:n v1.6x1@19.4:n', { base: 2.6, zoc: [2.5, 0xb87a6a], pret: .5 }),
      tapia(26.2, 2.6, 0xb0785f, 'p@23.6:m p@25.4:r', { casa: { d: 4, h: 5.4, color: 0xb8604a, altas: 'v1.2x1*2:n', base: 2.8, lad: 1 } }),
      tapia(35.4, 2.6, 0xa8907a, 'p@28.4:m r1.2x1@33:m', { casa: { d: 4, h: 5.2, color: 0xb8604a, s: [29, 33], altas: 'v1.2x1*3:n', base: 2.8 } }),
      lote(43.6, 2.7, 0xb0705f, 'r1.4x1@37.2:n p@39.4:r r1.4x1@41.6:n', null, { cub: ['chapa', .6, 0xa06a58], fondo: 5, casa: { d: 5.4, h: 5.6, color: 0xb8604a, s: [36.6, 41.4], altas: 'v1.2x1*3:n', base: 2.8 } }),
    ], { postes: [10, 40.6] }),
    sur('75.91,719.8', [
      tapia(12, 2.6, 0xb0a89c, '', { casa: [{ d: 4, h: 3, color: 0xc9b46a, s: [2, 6], cub: ['hastial', 1, 0xa9a196] }, { d: 4, h: 3, color: 0xc9b46a, s: [7.4, 11], cub: ['hastial', 1, 0xa9a196] }] }),
      tapia(14.8, 2.8, 0xa59d90, 'g2.6x2.4@13:v'),
      lote(20.4, 5.5, 0xb5a994, 'a1.2x2.1@18:b p.9x2@19.8:b', 'v2.4x1.1^.8@18.4:n', { base: 2.8, vu: .3, cub: ['chapa', .5, 0xb5604f], lat: LAD }),
      tapia(30.2, 2.5, 0xb5aea2, 'm.6x2@21.8:m'),
      tapia(32.5, 2.6, 0xa89d90, 'g2x2.3@31.2:r'),
    ], { arboles: [21.6, 28.4] }),
    sur('114.54,730.18', [
      lote(8.4, 3, 0x7fa88c, 'p@1.2:m r1.4x1@2.6:m r1.4x1@4.6:m r1.4x1@6.6:m', null, { zoc: [.5, 0xb39a7a], cub: ['chapa', .4, 0xa06a58, .5], fondo: 7 }),
      lote(17.2, 3, 0x7fa88c, 'r1.4x1@9.8:m g1.4x2@12.8:m g1.2x2@15.2:m', null, { zoc: [.5, 0xb39a7a], cub: ['chapa', .4, 0xa06a58, .5], fondo: 7 }),
      tapia(20.8, 2.6, 0xa8433f, 'g2.6x2.3@19.2:n', { cub: ['onda', .4, 0xb0604f, .4] }),
      lote(26.6, 5.6, 0xb5745d, 'r2.6x1.6@23:n x1x1@25.8', 'v2.6x2@23:n h.8x2@25.6', { base: 2.7, vu: .4, bandas: [[2.6, .4, 0xe0dbcf, .1]], cub: ['agua', .6, 0xb0604f, .7] }),
      lote(30.4, 5, 0xb5745d, 'r2x1.6@28.4:n', 'v2.2x1.4@28.4:n', { base: 2.7, bandas: [[2.6, .4, 0xe0dbcf, .1]], cub: ['agua', .6, 0xb0604f, .5] }),
      tapia(34.8, 2.2, 0xb0403c, ''),
    ], { arboles: [2.6, 5.2, 15.6, 29], postes: [-.4] }),
    sur('155.53,740.78', [
      lote(6.6, 2.2, 0xdfe2e4, '', null, { zoc: [.7, 0xb9aea2], fondo: .3, tapia: 1, customRoof: true, casa: { d: 3, h: 3, color: 0x8f9aa6, s: [1.6, 6.6], cub: ['hastial', .9, 0xb9bcbd] } }),
      tapia(10.6, 2.2, 0x35507e, '', { rot: [rotulo('PEPSI', 8.6, 1.4, 2.4, .7, null, 0xf2f2ee)], casa: { d: 3, h: 3, color: 0x8f9aa6, s: [8.4, 13.4], cub: ['hastial', .9, 0xb9bcbd] } }),
      lote(14, 2.9, 0x35507e, 'p1x2@12.4:n', null, { rot: [rotulo('PEPSI', 13.4, 2.3, 1, .6, 0x2f63b8, 0xffffff, .05)], fondo: 5 }),
      tapia(17, 1.8, crema, 'g2.6x2.2@15.6:k', { casa: { d: 4, h: 2.9, color: cal, cub: ['chapa', .8, 0xa9a196] } }),
      lote(19.8, 2.8, 0xd9c79c, 'r.8x1.2@19:b', null, { cub: ['agua', .5, 0xa9a196], fondo: 6 }),
      lote(26.2, 2.7, 0xd6bd8a, 'r1.2x1.1@21.6:b m.9x1.8@23.8:c', null, { cub: ['hastial', .9, 0xa9a196], fondo: 7 }),
      tapia(30.8, 2, 0xa8605c, '', { coro: 0x8a4a48, pinta: Array.from({ length: 9 }, (_, i) => [26.6 + i * .46, 26.8 + i * .46, .9, 1.8, 0x6d3a38]) }),
    ], { arboles: [.4, 8.8], postes: [1] }),
    sur('192.57,750.36', [
      lote(9.4, 2.7, 0x4f8f78, 'p.8x1.9@2:m r1x.9@4.6:b r1x.9@8:b', null, { cub: ['chapa', .7, 0xa9a196, .3], zoc: [.3, 0xa89d90], fondo: 7 }),
      lote(19.4, 2.7, 0x4f8f78, 'r2.2x1.3@12.6:b p.8x1.8@15.8:m r1.2x.9@17.6:b', null, { cub: ['chapa', .7, 0xa9a196, .3], zoc: [.3, 0xa89d90], fondo: 7 }),
      tapia(23.4, 3, 0x8a4460, 'g3.4x2.6@21.6:r', { cub: ['chapa', .4, 0x9fb8a4] }),
      lote(38.3, 15, 0xc98292, 'r1.8x1.3@25.8:b r1.8x1.3@29:b r1.8x1.3@32:b r1.6x1.3@36:b', Array(4).fill('v2x1.2@25.8:b v1.7x1.2@29:b v1.7x1.2@32:b v1.7x1.2@36:b'), { base: 3.4, zoc: [3.2, 0xb8657c], losas: 0xe3d3c4, bandas: [6.4, 9.3, 12.2].map((y) => [y, .7, 0xe3d3c4, .03]), pilas: [[23.7, .2, 0xe3d3c4, .06], [33.8, .3, 0xb8657c, .1]], fondo: 12, lat: 0xc98292 }),
    ], { arboles: [6.4, 25, 30.4, 37], postes: [-.6, 32] }),
  ),
  ...calle('HERRERA', 'BRASIL', 'TEJERINA',
    norte('81.28,831.03', [
      tapia(4, 2, 0x8a5048, 'g1.8x1.9@1.4:r', { coro: 0x5f7a45 }),
      lote(11.6, 5.7, 0xd9c49c, 'r1.4x1@7:n r1.4x1@9.8:n p@11:r', 'v1.4x1.2^.8@6:n v2x1.2^.8@8.8:n', { base: 2.5, zoc: [2.2, 0xb0604f], pinta: [[7, 7.8, 2.7, 5, 0xb0604f], [10.2, 11.4, 2.7, 5, 0xb0604f]], cub: ['chapa', .5, 0xa06a58] }),
      lote(17.4, 5.6, 0xd9cfa9, 'p@12.6:n r1.4x1@14.4:n g1.6x2@16.4:g', 'v1.3x1@13.2:n v1.3x1@15.8:n', { base: 2.5, zoc: [2.2, 0xb0604f], cub: ['chapa', .5, 0xa06a58] }),
      lote(22.6, 5.2, 0xb9a67e, 'g2.4x2.1@20.4:m p@22:m', 'v1.6x1@20.2:m', { base: 2.7, bandas: [[2.6, .3, 0xa8946c, .05]] }),
      lote(31, 12.4, cal, 'g2.4x2.4@24:n v2.4x1.6@27:b g1.8x2.4@29.8:n', ['v1.6x1.7@24:n e4.4x2.3@28.4:n', 'e2.4x2.1^.8@24.2:n e4.4x2.1^.8@28.4:n'], { base: 2.9, vu: .7, pilas: [[23, .4, 0x5a4a44, .12], [25.6, .3, 0x5a4a44, .1]], bandas: [[2.8, .3, 0x5a4a44, .1], [11.6, .3, 0x7d3a34, .1], [12.2, .3, 0x7d3a34, .1]], pret: 1.6, fondo: 11, lat: LAD }),
      lote(34.2, 6.6, 0xb08d5f, 'm.9x2@32:c v1.4x1.2@33.6:n', 'v2.4x1.6@32.8:n', { base: 3, zoc: [.5, 0xc9b299] }),
    ], { arboles: [5, 11, 17.4], postes: [-1] }),
    norte('119.93,841.43', [
      tapia(3, 1.6, 0xb5aea2, 'g2.4x1.7@1.6:b', { casa: { d: 6, h: 3, color: cal, cub: ['teja', .9, 0xb58a78] } }),
      antejardin(9.6, 1.4, 0xb5aea2, 'g1.2x1.6@8.6:n', { color: 0xb9ab95, h: 2.9, baja: 'v1.6x1@5 p@7', cub: ['teja', 1, 0xb0a596] }),
      antejardin(12.6, 1.6, 0xb0604f, '', { color: 0xb0604f, h: 2.9, cub: ['teja', 1, 0xb0a596] }),
      lote(17, 5, cal, 'r2x1.2@13.6:n p1x2@16:b', 'v2.6x1.1@14:n', { base: 2.6, pilas: [[15.2, 1, 0xc0344a, .06]], bandas: [[2.5, .3, 0xc0344a, .05]] }),
      lote(24, 4.7, 0xd9d0b8, 'p@17.6:r r1.4x1@19.4:n r1.4x1@22.8:n', 'v1.5x1@19.8:n v1.6x1@22.6:n', { base: 2.6 }),
      lote(30, 4.7, 0xd9d0b8, 'r1.3x1@25.8:n p@27.6:r', 'v1.6x1@25.6:n v1.4x1@28:n', { base: 2.6 }),
      lote(32.5, 4.7, 0xd3caae, 'p@31.4:m', 'v1.6x1@31.2:n', { base: 2.6 }),
    ], { arboles: [5.4, 12.6, 16.6, 27.6], postes: [.2] }),
    norte('159.73,851.58', [
      tapia(5.4, 1.4, 0xb5785c, 'r3x.8^.7@2.6:n', { coro: 0x5f8048 }),
      antejardin(14.8, 1.5, 0xb39a7a, 'r2.4x1^.9@7.6:m r2.4x1^.9@10.6:m r2.2x1^.9@13.4:m', { d: 1.8, color: 0xb9a07c, h: 3, baja: 'v1.6x1@8 p@10.4 v1.6x1@13', cub: ['hastial', .8, 0xb0a596] }, { zoc: [.7, 0xc9b8a6] }),
      tapia(19, 2, 0xb5aea2, 'g.9x1.9@18.4:g', { casa: { d: 4, h: 3, color: cal, cub: ['chapa', .8, 0xa9a196] } }),
      tapia(24, 2.4, 0xb0a28c, 'g1.4x2.1@20.4:n g1.6x2.2@23:r'),
      lote(28.2, 5.8, 0xb5604a, 'r1.2x1@26:m', 'v1.2x1@26:m', { base: 2.8, lad: 1 }),
      lote(33.6, 6, 0xb5604a, 'p1x2@30.2:r a2.2x2.1@32.4:n', 'v2.2x1.2@30:m v2x1.2@32.6:m', { base: 3, bandas: [[2.8, .1, 0xe0cfc0, .03], [4, .1, 0xe0cfc0, .03]], lat: LAD }),
    ], { arboles: [17.2, 26.4], postes: [5.4, 1.2] }),
    norte('202.34,862.37', [
      tapia(3.4, .8, 0xa89d90, 'r3x1.4^.6@1.8:n', { casa: { d: 7, h: 5.4, color: 0xb5604a, s: [-.5, 2], altas: 'v1', base: 2.8 } }),
      lote(14.4, 5.2, cal, 'r1.6x1.1@5.4:n r1.6x1.1@8.8:n r1.6x1.1@12:n', 'v1.6x1.2@5.4:n v.8x.8@7.2:n v1.6x1.2@8.8:n v1.6x1.2@12:n', { base: 2.7, zoc: [.4, 0xb0403c], pinta: [5.4, 8.8, 12].map((s) => [s - .8, s + .8, 2.5, 3.1, 0xb8544c]), gab: [[4.2, 6.8, .9, 0xb0403c, 6], [7.6, 10.2, .9, 0xb0403c, 6], [10.8, 13.4, .9, 0xb0403c, 6]], bandas: [[5.1, .16, 0xb0403c, .1]] }),
      lote(17.2, 4, 0xcbb98f, 'x2.2x1.6@15.8:y', null, { fondo: 6 }),
      tapia(21.2, 2.4, 0x5a4a40, 'g2.2x2.2@18.8:n'),
      tapia(24.6, 2.4, LAD, ''),
      lote(33.6, 2.8, 0xb3aa9a, 'r.8x.7^1.4@28:n g1.4x1.6@30:n r1x.7^1.3@31.8:n', null, { cub: ['chapa', .4, 0xb9b0a2, .3], fondo: 6 }),
      tapia(36.5, 1.4, 0xb0a89c, ''),
    ], { arboles: [6, 9.4, 33.4], postes: [36] }),
    norte('236.35,871.55', [
      tapia(6.8, 1.5, 0x3f8aa0, '', { coro: 0x9c8a72 }),
      tapia(16, 2.6, 0xa8907a, 'p.9x2@16:r', { pinta: [[7, 15.4, .7, 1.9, 0x7f9c80]], casa: { d: 3, h: 3.4, color: 0xb0a28c, cub: ['hastial', .9, 0xa89880] } }),
      tapia(20.4, 2.2, 0xa8907a, '', { pinta: [[16.4, 20.2, .6, 1.9, 0x7f9c80]] }),
      lote(24.6, 3.2, 0xd0712f, 'r1x1@22.2:n p.8x1.8@24:m', null, { fondo: 6 }),
      // Taller de la esquina del callejón, con sus vanos pintados de verde.
      tapia(33, 2.6, 0xd0702f, 'g1.8x1.4^.7@27:v g1.8x1.4^.7@29.4:v g1.6x1.4^.7@31.6:v', { coro: 0xb8603a }),
      lote(35.4, 2.9, 0xd0702f, 'g1.8x2.1@34.2:y', null, { cub: ['teja', .5, 0xa8503a, .3], fondo: 2.4 }),
      tapia(38.4, 2.4, 0xd0702f, ''),
    ]),
  ),
]
function blancoB() { return 0xe4e6e4 }
