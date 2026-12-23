import { LAD as ladrillo } from './casas'
import { calle, este, lote, oeste, tapia } from './lote'

// Raika Bakovic desde el corte norte del mapa hasta Villarroel, según las
// panorámicas de agosto de 2015. Casi todo son patios cerrados con tapia.
const amarillo = 0xc9983f, crema = 0xdccfb0, gris = 0xa39c90, tapial = 0xa8977f, cal = 0xe4e0d6, chapa = 0x8c8f90, rosa = 0xb87a6d

export const raikaNorte = calle('RAIKA BAKOVIC', '', 'VILLARROEL',
  oeste('126.38,-52.37', [
    lote(15.2, 5.4, amarillo, 'p@6.8:c v.9x.6^1.9@11.6', 'v1.6x1.2*3@1.4-14.4:m', { base: 2.8, bandas: [[2.45, .7, 0x7d4a37, .04]], cub: ['chapa', .8, 0x8f7f73] }),
    tapia(18.5, 2.9, amarillo, 'g3.1@16.8:r', { casa: { d: 3, h: 5.2, color: crema, s: [15.2, 19.8], altas: 'v1.6*2', cub: ['chapa', .7, 0x9a8f84] } }),
    tapia(31.4, 3.9, amarillo, 'v.7x.5^2@27.2', { casa: { d: 7, h: 4.9, color: ladrillo, s: [25.6, 31.4], altas: 'v1.6@27.4 v1.4@30', cub: ['teja', 1, 0x8d5b48] } }),
    tapia(39, 2.8, amarillo, 'p@36.6:r'),
    lote(42.4, 4.9, crema, 'm1.9x2.1@40.8:c', 'v1.3@40.7:t', { base: 2.7, pinta: [[39, 42.4, 0, 2.6, 0xa9705c]], cub: ['hastial', .9, 0x9c7a68] }),
    tapia(44.3, 3.2, 0xd8cfb8, 'j1.6@43.3', {}),
    lote(54.3, 19, 0xe9e5da, 'j3@46.2 p1@49.6:b g3@52.6:b', [
      ...Array(5).fill('v3.1x1.6^.8@46.3:g v2.3x1.6^.8@49.6:n v3.1x1.6^.8@52.7:g')], { base: 3.4, vu: .7, zoc: [3.3, 0xe7e6df], pinta: [[44.3, 48.1, 3.5, 18.4, 0xb8283c], [51.1, 54.3, 3.5, 18.4, 0xb8283c]], juntas: [[44.35, 54.25, .1, 3.25, .9, .63, 0xb4303c]], bandas: [[6.35, .1, 0xefece4, .03], [9.4, .1, 0xefece4, .03], [12.4, .1, 0xefece4, .03], [15.4, .1, 0xefece4, .03]], lat: 0xe7dfca, fondo: 14 }),
    tapia(59.5, 2.8, 0xdeddd4, 'g1.1x2.4@54.9:v p@56:b g3@57.9:v'),
    tapia(77.4, 3.4, 0xcfa347, '', { pie: 1, rombos: [[59.8, 60.7, .3, 3.2, 0xeae5d6, .4], [68.6, 69.8, .3, 3.2, 0xeae5d6, .4], [75.2, 76, .3, 3.2, 0xeae5d6, .4]], bandas: [[1.35, .06, 0xeee6cf, .02], [2, .06, 0xeee6cf, .02]], coro: 0xd8c9a6, casa: { d: 6, h: 4.6, color: ladrillo, s: [67, 72], cub: ['chapa', .5, 0x8d8780] } }),
    lote(83.4, 5.6, 0xe3dac3, 'c2x2.2@80.4', 'v.9@79 v2.1x1.4@81.7:n', { base: 2.9, vu: .55, cub: ['hastial', 1, 0xb5988a], casa: { d: 7.6, h: 6.4, color: 0xc97a35, s: [83.4, 88], altas: 'v1.4 v1.1x.6', n: 2 } }),
    tapia(88.2, 2.6, 0xc9bca2, 'm1x2.1@84.2:c m2.8x2.2@86.3:c', { coro: 0xc9b7a5 }),
    tapia(94.2, 2.5, rosa, 'g1.4@89.6:c g2.6x2@92.8:m', { casa: { d: 6, h: 4.8, color: cal, s: [88.8, 93.4], altas: 'v1.6 v1', cub: ['chapa', .6, 0xa79f98] } }),
    lote(97.9, 2.8, cal, 'm.95@95.2:c p@96.5:c p@97.4:m', null, { pinta: [[94.2, 97.9, 0, .9, rosa]], cub: ['onda', .6, 0xb9a59a], fondo: 5 }),
    lote(104.2, 2.7, 0x2f52a0, 'g1.6x2.1@99.7:r g1.6x2.1@102.7:r', null, { tigo: [[98.5, 1.9, .3], [101.2, 1.8, .3], [103.8, 1.9, .3]], fondo: 6 }),
    tapia(107.4, 2, 0x9c9488, 'p.9x1.9@106.6:r', { casa: { d: 5, h: 6, color: gris, s: [104.2, 109.6], altas: 'v1.5x1.1*3', n: 2, base: 1.1 } }),
    tapia(117.5, 2.5, tapial, 'g2.4x2.3@109.4:r g2.1x2.3@112.6:r g2.7x2.4@116.1:r', { casa: { d: 6, h: 5.9, color: gris, s: [112.4, 116.4], altas: 'v1.7', n: 2, cub: ['chapa', .5, 0x8d857b] } }),
    tapia(129, 2.7, tapial, '', { pinta: [[117.5, 129, 0, .5, 0x93826c]] }),
    tapia(133.4, 2.9, 0xd8d6c6, '', { pinta: [[130.2, 132.4, 1.3, 2.3, 0x4fa58c]] }),
    tapia(139.8, 2.6, 0xc9c6b2, 'g.9@133.9:r g2.8@138.3:v', { pinta: [[134.6, 136.6, 1.3, 2.3, 0x4fa58c]] }),
    tapia(147.4, 2.8, 0xc3c1b0, 'p@141.6:m g2.3@145.1:v/m', { mold: 0xb0552f }),
    tapia(150.1, 2.3, 0xc3c1b0, 'g2.4@148.8:v/m', { mold: 0xb0552f }),
    tapia(154.2, 2.1, 0xc39a52, '', { pinta: [[150.3, 154, .3, 2.1, 0xc8ffd2, 'ladrillo'], [150.1, 154.2, 0, .3, 0xcfcabd]], coro: 0xcf5a30 }),
    tapia(162, 2.3, ladrillo, 'p@155.4:n r1.2x.5^1.6*4@156.6-161.8:n', { pilas: [[154.4, .3, 0x8a6a5c], [158.4, .3, 0x8a6a5c]] }),
    tapia(165.2, 2.2, ladrillo, 'g1.9x2.1@163.4:n'),
    tapia(174.6, 2.7, 0xa9694f, 'p@169.8:a', { casa: { d: 4, h: 3.4, color: 0xa48d78, s: [165.5, 172], cub: ['teja', 1, 0x8a7a68] } }),
    tapia(184.5, 1.9, chapa, 'g3x1.9*3@174.8-184.4:z', { coro: 0x7a7672, casa: { d: 8, h: 3.4, color: ladrillo, s: [175, 181], cub: ['chapa', .9, 0x938a80] } }),
    lote(187.5, 5.4, gris, 'm2.3@186:c', 'v2.2x1.1:g', { base: 2.8 }),
    lote(194.6, 4.7, gris, 'p@188.4:c v1.3x.9@190.4:c p@191.7:c v1.2x.9@193.5:c', 'v.7@188 v2x1^.6@190.4:g v2.2x1^.6@193.2:g', { base: 2.7 }),
    lote(206.4, 10.8, 0x9f998c, 'g1.6x1.5^.7@196.6:m p1.1@198:m g1.4x1.5^.7@199.6:m c2.3@203.6:m', 'f3.3x1.3@196.6:r v.7@199.2:r f1.7x1.3@201:r f3.2x1.3@204.4:r', { n: 3, base: 2.8, vu: .5, zoc: [2.6, 0xe5e1d7], bandas: [[1.2, .16, 0xa8604a, .03]], losas: 0xb3ac9f, remate: 'plano' }),
  ], { arboles: [107.7], postes: [30, 61.5, 142.8, 176.4] }),
  oeste('70.93,157.42', [
    lote(25.8, 20.5, 0xb9745b, 'g3x2.6*4@0-13:z g3x2.6*2@13-19.4:g g3x2.6*2@19.4-25.8:z h2.4x.8^2.9*7:b', ['h5.4x2.5^1.4*4', ...Array(4).fill('h2.6x1.6*7')], { base: 4, vu: 1, lad: 1, pinta: [[0, 25.8, 0, 2.6, chapa], [0, 25.8, 2.62, 3.9, cal], [0, 25.8, 4, 5.4, 0xe9e6df]], pret: 1.1, fondo: 11, varillas: 1 }),
    tapia(34.6, 3.9, 0xb9ac96, 'v.7x.5^2.6@32.6', {}),
  ], { postes: [7.8, 31] }),
  este('114.09,36.05', [
    tapia(16.4, 1.9, 0xb5a994, 'r2.6x1^.8@3.6:b p1@6:n r2.7x1^.8@8.6:b', { casa: { d: 1.6, h: 6.6, color: 0xc3b79f, altas: 'v1.6x1.1@3.4 v1.4x1.1@6 f2.8x1.2@9 f3.4x1.2@14.2', base: 3.1, vu: .8, baja: 'v1.6@3 v1.8@9 v2@13', s: [1.2, 16.4], hondo: 10, lat: 0xb3a58c } }),
    tapia(21.4, 2.9, 0xa99f8e, 'r3.4x2.3^.1@18.9:b', { cub: ['chapa', .1, 0xc9c5ba] }),
    lote(25.8, 2.7, gris, 'm.95@22:c r1.2x1.1@24.1:m', null, { fondo: 5 }),
    tapia(33.4, 2.9, ladrillo, '', { pilas: [[26, .3, cemento()], [29.6, .3, cemento()], [33.2, .3, cemento()]] }),
    tapia(38, 3.1, ladrillo, '', { pilas: [[37.7, .3, cemento()]] }),
    tapia(50.3, 2.6, 0xa2968a, 'p@40.6:r g2.2x2.3@49:r', { casa: { d: 1.2, h: 9.4, color: 0xc07c62, lad: 1, n: 3, base: 3.2, pret: .2, altas: ['f2.6x1.4@40.2:m f3.2x1.4@44.2:m f2x1.4@48.4:m', 'f2.6x1.4@40.2:m f3.2x1.4@44.2:m f2x1.4@48.4:m'], s: [38, 50.3], hondo: 11 } }),
  ], { arboles: [12.4], postes: [30.8] }),
  este('100.95,85.94', [
    tapia(5.2, 2.8, 0xa59a89, 'g3.7x2.5@3.2:r'),
    tapia(14, 2.7, 0xa59a89, '', { graf: [[6.6, 10.2, 1.6, 0x5f625f, 2]], pilas: [[10.4, .24, 0x988e7f, .05]] }),
    lote(18.6, 3.4, 0xa1968a, 'p@15.1:n', null, { cub: ['chapa', .3, 0x8f877d], fondo: 6 }),
    tapia(21.6, 3.2, 0xa1968a, ''),
    lote(27.8, 3.7, 0x9d9284, 't1.1@23.8:b v1.1x1.2@26.2:n', null, { cub: ['agua', .5, 0x8d857b], fondo: 7 }),
    tapia(29.6, 2.4, 0xa1968a, ''),
    tapia(41, 1.05, 0x9d9284, '', { casa: { d: 3.4, h: 3, color: 0x9a8f80, baja: 'v1.8*3:n', s: [29.6, 40], cub: ['chapa', .5, 0xa29a8e] } }),
  ], { arboles: [33.2], postes: [6, 38] }),
  este('82.7,154.99', [
    tapia(7, 2.3, 0xc4ab94, 'p@6.2:b'),
    lote(12.4, 9.2, 0xcdb397, 'l4.8x2.6^.1', 'e3.2x1.5^.4:c', { n: 2, base: 2.9, vu: .7, bal: [[7.2, 12.2, 2.9, 0x9b7d6c, .8, 'muro'], [7.2, 12.2, 5.9, 0x9b7d6c, .8, 'muro']], cub: ['teja', 1.2, 0xa9674f], fondo: 10 }),
    tapia(18.5, 2.7, 0xcdb397, 'g2.4x2.3@15.4:b/m', { casa: { d: 3.4, h: 6.4, color: 0xc9af93, s: [12.4, 18.5], altas: 'v1.6 v1.6', cub: ['hastial', 1.4, 0xa9674f] } }),
    lote(23.7, 10.4, 0xd9c6a4, 'l4.4x2.8^.1', 'r2.4x1.5:b', { n: 2, base: 3.2, vu: .6, bandas: [[3.2, .8, 0x8f7466, .1], [6.4, .8, 0x8f7466, .1]], cub: ['teja', 1.2, 0xa9674f], fondo: 10 }),
    tapia(26.4, 3, 0x2e2d30, 'g2x2.6@25:n', { rot: [['HUARI', 24.8, 1.7, 1.5, .5, null, 0xd0502f, .1]] }),
    tapia(32, 3.2, ladrillo, 'v.6x.5^1.6@30.8:g'),
    tapia(39.2, 3.6, 0x4a413d, 'g2.2x2.2@36.2:n', { rot: [['HUARI', 33.4, 1.8, 1.7, .5, null, 0xc4512f, .02], ['HUARI', 38.2, 1.8, 1.3, .4, null, 0xc4512f, .02]] }),
    lote(43.8, 3.2, 0xa9998a, 'm1.4x1.2^.9@42.2:c', null, { fondo: 5 }),
    lote(51, 6.6, 0xb6755d, 'g2x2.2@44.9:r g1x2.2@46.9:r g1.6x2.2@49.6:r', 'f2.6x1.3@46.2:b f2.2x1.3@49.4:b', { lad: 2, base: 3, pinta: [[43.8, 51, 0, 2.9, 0xb0a69a]], fondo: 9 }),
    lote(60.8, 10.6, 0xa2978a, 'e2.6x2.2@52.7:y m1.6x2.4@56:c r2.4x1.6@59:c', ['k1.2x1.6@52.8:b v1x1.9@55:c f2.2x1.5@58.6:c', 'h2x1.6@52.8 h2.8x1.7@55.7 h1.7x1.6@59'], { base: 3.4, vu: .6, pinta: [[51, 60.8, 7.3, 10.6, 0xf3e3d8, 'ladrillo']], pilas: [[54.2, .3, 0x9b9084], [57.6, .3, 0x9b9084]], fondo: 9, varillas: 1 }),
  ], { postes: [7.4, 24] }),
  este('71.34,193.35', [
    tapia(9, 2.8, 0xa89d90, 'g3.9x2.5@5.6:t', { casa: { d: 14, h: 3, color: chapa, cub: ['chapa', .4, 0x9da3a4] } }),
    tapia(29.6, 2.7, 0xe9e8e3, '', { pinta: [[9, 29.6, 2.2, 2.7, 0xfcf5ec, 'ladrillo'], ...[9.4, 13.4, 17.6, 21.8, 26.2].map((s) => [s, s + .16, .45, 2.2, 0x3b5fa4])], pie: .5,
      disco: [[11.6, 1.45, .62, 0x2f6fae], [15, 1.45, .62, 0xc8322f], [19.8, 1.45, .62, 0x2f6fae], [24.2, 1.45, .64, 0xe07a2c], [28, 1.45, .62, 0x2f6fae]],
      rot: [['entel', 11.6, 1.45, 1.1, .6, null, 0xffffff, .05], ['movil', 15, 1.45, 1.1, .6, null, 0xffffff, .05], ['entel', 19.8, 1.45, 1.1, .6, null, 0xffffff, .05], ['super|ancho', 24.2, 1.45, 1.1, .7, null, 0xffffff, .05], ['entel', 28, 1.45, 1.1, .6, null, 0xffffff, .05]],
      casa: { d: 2.7, h: 17.6, color: 0xe6e3da, s: [11.5, 31], hondo: .2, lat: 0xdedad0, baja: 's4x3^.4*4:c', altas: 'h3.4x2^.5*4', n: 4, base: 5, vu: .2, losas: 0xefece3, bal: [5.2, 8.35, 11.5, 14.6].map((y) => [11.8, 30.7, y, 0xe9e6dd, .7, 'muro']), pilas: [12.2, 16.8, 21.4, 26, 30.4].map((s) => [s, .6, 0x4a94c0, .9]) } }),
    tapia(40, 1, 0xc9c5ba, ''),
  ], { postes: [7.8, 38.6] }),
)
function cemento() { return 0x9f978a }
