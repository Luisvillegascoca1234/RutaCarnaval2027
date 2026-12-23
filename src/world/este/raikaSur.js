import { LAD } from './casas'
import { calle, este, lote, oeste, rotulo, tapia } from './lote'

// Raika Bakovic de Villarroel a Herrera, con las panorámicas de agosto de
// 2015. Frente a la terminal están los hospedajes, los puestos de comida y
// las oficinas de transporte; desde León es una calle de tapias y talleres.
const crema = 0xdacdb0, gris = 0xa79f93, cal = 0xe6e2d8, adobe = 0xa8927a, ocre = 0xc79a4e, naranja = 0xc9672f, chapa = 0x8c8f90, vino = 0x7d2f35

export const raikaTerminal = calle('RAIKA BAKOVIC', 'VILLARROEL', 'RODRIGUEZ',
  oeste('51.99,220.99', [
    lote(5.4, 5.7, crema, 'a3.2x2.3@2:g p.9x1.6@4.9:g', 'v2.2x1.1@1:m v2.2x1.1@3.9:m', { base: 3, rot: [rotulo('BAÑO', 2, 2.75, 1.5, .5, 0xe9e6da, 0x2c5f94)] }),
    lote(18, 7.6, crema, 's2.3x1.5^.5@9:g a2x2.2@12.9:g r1x1.6^.6@16.2:n', 'v2.1x1.4^.7@9.4:m v1.7x1.4^.7@13:m v.9x1.4^.7@15.5:m v.8x1.4^.7@16.9:m', { base: 3.3, pret: 1.1, pinta: [[5.4, 14.4, 0, 3.8, 0xe9ebe9], [5.4, 9.8, 2.9, 3.8, 0x3f8cc4], [5.4, 14.4, 0, .7, 0x3a68ab]], bandas: [[6.2, .12, 0xb9ab8c]], rot: [rotulo('punto entel', 12.2, 3.1, 3.4, 1.1, 0x2f7fae, 0xf4f3ec), rotulo('entel', 7.2, 1.5, 1.6, 1, 0x2767a5, 0xffffff, .03), rotulo('RECARGAS', 11.3, 1.35, 1.1, .3, null, 0x2b5ea2, .02)], tq: [[16.4, 7.6], [17.4, 7.6]] }),
    // La casa termina en curva (cruceRaika.js) y deja una vereda ancha hasta la avenida.
    tapia(26.5, .14, 0xb5aea2, '', { coro: 0xb5aea2 }),
  ], { postes: [19.4] }),
  oeste('44.4,246.36', [
    lote(9, 4.2, naranja, 'g1.6x2.2@3.4:n m1.2x1.5@7.9:m', null, { base: 4.2, rot: [rotulo('ALQUILER', 3, 2.5, 1.4, .34, 0xd9d3c2, 0x3b3b3b)], fondo: 5, casa: { d: 5, h: 7.4, color: gris, s: [1.4, 26], altas: 'f8x1.7*2:v', base: 5, cub: ['hastial', .9, 0x8f9390], hondo: 9 } }),
    lote(18.4, 4.2, 0xbb6248, 'a1.4x1.9@10.4:g a1.8x1.9@16:g', null, { zoc: [1, 0x9c4a38], pinta: [[9, 18.4, 2.9, 3, 0xd8cdb8]], toldos: [[10.5, 3.2, 2.25, 0xc3b234], [16.4, 3.4, 2.25, 0xc3b234]], rot: [rotulo('SNACK YEVERI', 10.5, 1.62, 3, .5, 0xe8b23c, 0x24457f, .96), rotulo('SU TIENDA SURTIDA', 16.4, 1.62, 3.2, .5, 0xd9e2d2, 0xa52d2c, .96)], fondo: 5 }),
    lote(21.6, 4, 0x2c47a3, 'm1x1.7@19.5:c', null, { tigo: [[18.9, 2.3, .55]], fondo: 5 }),
    lote(26.3, 4, 0x9cc39a, 'p1.1x1.8@25:r v.8x.5^1@22.6:m', null, { rot: [rotulo('SALIDAS DIARIAS|LA PAZ · POTOSÍ · SUCRE', 25, 2, 1.5, 1, 0x2d3a86, 0xf1eee4)], fondo: 5 }),
    lote(33.5, 15.4, LAD, 'r.6x1.8^.8@26.8:m a1.6@28.4:m a2x2.1@31:g', 'h3x1.9^.9*2:n', { n: 4, base: 3.6, lad: 1, pinta: [[26.3, 33.5, 0, 2.7, 0xb3aa9d]], toldos: [[31, 2.2, 2.65, 0xe6e2d5]], rot: [rotulo('EQUIPAJES', 29.6, 3, .5, 1.3, 0x2b4e93, 0xe9d14d), rotulo('VERDURAS', 30.8, 3.2, .6, 1.1, 0x3f79ad, 0xf0ead5)], varillas: 1, fondo: 11 }),
    lote(50, 12.6, crema, 'a2.5@36:g c2.1x2.5@39.7:b j3.8x2.6@44:n a2.7x2.2@47.9:g', Array(3).fill('v2.1@36:b v.9@39.6:b v2x1.3@43.8:b v2.1@47.4:b'), { base: 3.2, pret: .5, zoc: [3, 0xb7ad9e], pilas: [[41.7, .45, 0xc9b98f, .3], [45.9, .45, 0xc9b98f, .3]], rot: [rotulo('RESIDENCIAL|ARCÁNGEL MIGUEL', 43.8, 3.45, 4, 1.2, 0x27437f, 0xf0c94c), rotulo('GUARDA EQUIPAJE', 47.9, 3.4, 3.3, 1.1, 0xe2b53b, 0x21417c), rotulo('B|A|Ñ|O', 41.75, .9, .5, 1.3, 0xeef0ee, 0x2b59a1, .32)], fondo: 12, cub: ['chapa', .8, 0x8f8a84] }),
    lote(55.7, 9.5, naranja, 'a1.7@51.8:m c1.6@54.3:b', ['e4.6x2^.4@52.9:m', 'e4.6x1.9^.4@52.9:m'], { base: 3, vu: .5, pinta: [[50, 55.7, 2.4, 3, 0x9c4a38], [50, 55.7, 3.02, 3.5, 0x99432f], [50, 55.7, 5.6, 6.3, 0xb95b33]], rot: [rotulo('ALOJAMIENTO', 50.35, 4.4, .45, 1.6, 0x2f6fae, 0xf3f1e6), rotulo('TIENDA DE BARRIO', 54.2, 2.35, 1.6, .35, 0x3f86c0, 0xf4f3ec)], fondo: 9 }),
    lote(57.4, 5.7, crema, '', '', { base: 3 }),
  ], { postes: [1.2, 39.2] }),
  oeste('28.11,312.39', [
    lote(8.7, 13.6, 0xaea79c, 'j2.4@1.8:g e2.2x2.2@6.2:n', ['f7.4x2.2^.3@4.5:g', 'h2.8x2.2^.4*2', 'h2.8x2.2^.4*2'], { base: 3.1, vu: .8, bandas: [[3.1, .5, 0xa92a2c, .16], [6.2, .45, 0xa92a2c, .16]], losas: 0xb8b1a5, varillas: 1, pinta: [[0, 8.7, 0, 2, chapa]] }),
    lote(10.9, 3.3, naranja, 'a1.4x2@9.6:m', null, { toldos: [[9.6, 1.6, 2.4, 0xd8cfb8]], fondo: 5 }),
    lote(15.1, 3.4, 0x2f6da6, 'c1.4x1.8@11.6:r a1.9x2.1@13.9:g', null, { pinta: [[12.6, 15.1, 0, 3.4, 0x2a3f92]], toldos: [[11.4, 3, 2.3, 0xdcd6bf], [13.9, 2.8, 2.35, 0xdcd6bf]], rot: [rotulo('SNACK MIGUEL', 11.4, 1.68, 2.8, .5, 0xc33c32, 0xf5e7b2, .96), rotulo('GUARDA EQUIPAJE', 13.9, 1.72, 2.5, .45, 0xe5e5dc, 0x34599a, .96), rotulo('E|Q|U|I|P|A|J|E|S', 12.4, .95, .5, 1.8, 0x3f9b57, 0xf3f0d9, .1)], tigo: [[12.9, 1.5, .28]], fondo: 5 }),
    lote(19, 3.4, 0x6c9a6a, 'g3.4x1.6@17:b', null, { rot: [rotulo('COOPERATIVA DE TRANSPORTES|SIERRA NEVADA', 17.1, 2.35, 3.8, 1.2, 0x4e9a55, 0xe8e34f)], fondo: 5, casa: { d: 7, h: 6, color: LAD, s: [9, 19], altas: 'v1.4*3', cub: ['teja', .9, 0x9a5e49] } }),
    lote(24.6, 3.4, 0xd3b878, 'm.7x1.8@19.9:m m1.5x2.1@23:r', null, { fondo: 5 }),
    lote(33, 3.4, 0xcbbca5, 'a1.9@26.1:m m1.2x2@30.2:r', null, { pinta: [[24.6, 28.2, 0, 3.4, 0xd0ab62], [29, 31.6, 2.6, 3.4, 0xb04a3d]], toldos: [[26.6, 3.8, 2.4, 0xb98d72]], rot: [rotulo('SNACK MAYRA', 26.6, 1.78, 3.6, .5, 0xe08b34, 0x2a4c93, .96), rotulo('GUARDA', 26, 2.95, 1.6, .4, null, 0x9d3e27, .02)], rota: [[25, 33, 1.9, 3.2, 9]], fondo: 5 }),
    tapia(35.7, 3.3, 0xc9bca8, ''),
  ], { postes: [23.9] }),
  oeste('17.15,357.4', [
    lote(9.7, 4.4, 0xb9443a, 'c1.4@3:k c1.3@5.6:k c2x2@8.4:k', 'v1@2.6 v1.1@5.2 v.9@6.6 v1.2@8.6', { base: 2.9, ca: 0xa1ad55, vu: .35, cub: ['chapa', .4, 0xb7b0a5], casa: { d: 6, h: 9.2, color: LAD, s: [0, 9.4] } }),
    lote(16.2, 3.8, 0x8f3230, 'a1x2.1@11.6:b p.9@15.4:r', null, { fondo: 8, bandas: [[3.6, .16, 0xb8b1a4]] }),
    lote(22, 3.9, 0xce6330, 'p.9@17:m a2.4x1.9@20.6:g', null, { zoc: [.6, 0xa9342c], fondo: 8, pinta: [[17.6, 22, 2, 2.2, 0xb0a89a]] }),
    lote(27, 13, 0xd2a566, 'c1.3x2.1@22.9:m a.9@25.4:n', ['v1.1x1.6@23.3:b v1.1x1.6@25.7:b', 'e1.9x1.4@23.1:n e1.9x1.4@25.8:n', 'e1.9x1.4@23.1:n e1.9x1.4@25.8:n'], { base: 3, vu: .5, zoc: [2.6, 0xcb8234], bandas: [[2.9, .6, 0x8b857a, .06]], pilas: [[24.4, .5, 0xc48a4f, .2]], pinta: [[22, 27, 3.02, 5.9, 0x8f897e], [23.3, 24.3, .1, 2.5, 0x3a4c8c]], rot: [rotulo('NANO', 24.7, 6.2, .8, 1.5, 0xe6c34a, 0xb6332b, .3)], fondo: 12 }),
    lote(34.4, 3.4, 0xddd2b0, 'm1.3x2.1@27.8:r m.7x2@29.7:r t1.6x2@31.6:b v1.2x1@33.6:m', null, { bandas: [[2.6, .12, 0x9c4b3c]], rot: [rotulo('POLLOS|CHIFA NANO', 31.7, 2.95, 2.4, 1, 0xe8d23f, 0xb8322b)], fondo: 8 }),
    lote(44.6, 15.6, 0xa3794f, 'c1.9x2@36.6:k a1.9@39:n c1.7x2@43:a', ['f3x1.4@37:n f3.4x1.4@42:n', 'f3x1.4@37:n f3.4x1.4@42:n', 'f3x1.4@37:n f3.4x1.4@42:n', 'f3x1.4@37:n f3.4x1.4@42:n'], { base: 2.9, vu: .5, zoc: [2.6, 0xd6d1c5], pinta: [3.05, 6.2, 9.3, 12.4].flatMap((y) => [[34.6, 44.4, y, y + .55, 0xb59d78]]), pilas: [[34.6, .4, 0xa6593c, .12], [39.4, .4, 0xa6593c, .12], [44.3, .4, 0xa6593c, .12]], rot: [rotulo('RESTAURANT POLLERÍA', 40.8, 3.3, 2.6, .85, 0xa9d5df, 0x9a3b30, .12), rotulo('BROASTERÍA', 36.2, 2.62, 3, .4, 0x32539c, 0xefeadb), rotulo('ALOJA|MIENTO', 39, 4.6, .55, 2, 0x3d7a4b, 0xeeea9a, .3), rotulo('Pil', 43.1, 1.4, 1.2, .8, 0x274c9d, 0xffffff, .12)], fondo: 13 }),
    lote(55.4, 14.2, 0xdedad0, 'a1.9@46.6:n a2.1@50:n c2.2@53.6:b', Array(4).fill('f4.2x1.5^.8@46.8:n f3x1.5^.8@53.8:n'), { base: 3.2, vu: .7, zoc: [3.1, 0x48506b], vid: [[49.2, 51.9, 3.4, 13.9, 0x3f7f86, 2, 9, .12]], fondo: 13 }),
    lote(68.7, 8.6, 0xb8ae9d, 'c2.2@57.2:y a1.6@60.4:y g3.6x2.3@64.5:g', ['v2.2@57.6:g v1.7@61:g v1.8@64.6:g v1.5@67.2:g', 'v1.7@61.6:g v1.8@64.8:g'], { base: 3, vu: .5, bandas: [[3, .35, 0xa79d8c, .2]], rot: [rotulo('tigo STAR|FÚTBOL EN HD', 59, 10.7, 9, 3.4, 0x1c2a4e, 0xf2f4f6, .16)], pilas: [[55.7, .14, 0x55585c, .02], [62.4, .14, 0x55585c, .02]], casa: { d: 1.5, h: 9.4, color: 0xc4803a, s: [56, 68], cub: ['chapa', .8, 0xc98a45], hondo: 9 } }),
  ], { arboles: [32.6, 46], postes: [6.6, 40.8, 66] }),
  este('10.6,426.66', [
    lote(13.8, 11.2, 0xe3e1d9, 'c2.4x2.2@6.4:a s3.4x2@10.8:n f3.6x1.3^3.6@7.2:n f3.4x1.3^3.6@11.6:n', ['f3.6x1.3^.9@7.2:c f3.4x1.3^.9@11.6:c', 'f3.6x1.3^.9@7.2:g f3.4x1.3^.9@11.6:g'], { base: 5.4, vu: .8, pret: .4, zoc: [2.3, 0xd8d6cc], bandas: [[2.67, .5, 0x55719f, .1], [3.23, .6, 0x8dbdd0, .06]], pinta: [[5.4, 9, 5.6, 6.3, 0x8dbdd0], [9.9, 13.3, 5.6, 6.3, 0x8dbdd0]], rot: [rotulo('BANCO UNIÓN', 10.9, 2.7, 3.8, .7, 0x1e2a5e, 0xf0c13c, .3), rotulo('BANCO|UNIÓN', 5.4, 4.6, 1.3, 1.2, 0x1e2a5e, 0xf0c13c, .9)], fondo: 11 }),
    lote(20, 6.8, 0xe8e7e1, 'g2.6@17:g', 'f4.4x1.1@17:g', { base: 3.4, vu: .5 }),
    lote(25, 7.6, 0xe5e3db, 'c2.4@22.6:g', 'v1.6@21.4 v1.6@23.8', { base: 3.2, n: 2 }),
    lote(35.6, 9.8, 0xdfab6b, 'e2.2x1.3^.8@26.6:n p1@29:m e1.9x1.6^.5@31.2:n v1.3@34:n', ['f2.2x1.3@26.5:n f2.2x1.3@29.8:n f2.2x1.3@33.4:n', 'f2.4x1.5@27:n f2.4x1.5@30.5:n f2.4x1.5@33.8:n', 'f2.4x1.2@27:n f2.4x1.2@30.5:n f2.4x1.2@33.8:n'], { base: 2.6, vu: .6, zoc: [2.5, 0xe4e1d8], pinta: [[25, 35.6, 2.62, 4.6, 0xdedcd3]], pilas: [[25.5, .6, 0xd98f7c, .28], [28.8, .6, 0xd98f7c, .28], [32.2, .6, 0xd98f7c, .28], [35.3, .6, 0xd98f7c, .28]], rot: [rotulo('HOTEL|GUTIÉRREZ', 29.8, 3.15, 1.8, .7, 0x3a9ed0, 0xb3283c, .1), rotulo('HOTEL', 26.6, 1.9, 1.4, .35, null, 0xc9a84e, .1)], fondo: 13 }),
    lote(47.4, 13.2, 0xdfe5da, 'c1.7@37.4:b t1@39.4:v e3.2x1.7^.5@42.6:n v1.1@45.8:v', Array(4).fill('v1.1x1.3@36.5:c v1.2x1.3@38.3:c v1.1x1.3@40.4:c v1.6x1.3@43:c v1.3x1.3@45.8:c'), { base: 2.9, vu: .6, zoc: [2.7, 0xb3cba4], losas: 0x9fc48f, bandas: [[3, .25, 0x8fb880, .08]], rot: [rotulo('FARMACIA', 38.6, 3.9, 1.4, .5, 0xe8d9b0, 0x2c6da4, .7), rotulo('ALOJA|MIENTO', 41.6, 5.8, .6, 2.6, 0xe8ece2, 0x8f3b32, .7)], fondo: 12 }),
  ], { ini: 4.8, postes: [7.5, 24] }),
)

export const raikaLeon = calle('RAIKA BAKOVIC', 'RODRIGUEZ', 'LEÓN',
  oeste('-2.42,434.22', [
    lote(12.3, 9.5, 0xcdc2ac, 'p1.1@2.9:n g2.2x2.2@9.7:y', ['v1.9@4.2:m v2@6.9:m v2@10.8:m', 'v1.8@4.2:m v2@10.8:m'], { base: 3.4, pret: 1.4, pinta: [[3, 8.6, 0, 3.4, 0xe3dfd3], [8.6, 12.3, 0, 3.4, 0x86b06d]] }),
    lote(16, 6.6, 0xc9bba3, 'p1.1x2.4@12.9:m r.7@14.4:m', 'v1.6@13.2:m', { base: 3.6 }),
    lote(17.1, 3.7, 0xddd8cb, 'p1.2@15.4:r'),
    tapia(20.6, 2.9, 0xd9cda6, 'r3.1x2.6^.1@18.8:k', { cub: ['onda', .5, 0xb48a72] }),
    lote(24.3, 4.2, ocre, 'v.5x.8@23.6:m', null, { fondo: 6 }),
    lote(27.3, 3.7, 0xc08f3f, 't2.4x2.5@25.8:n', null, { fondo: 6 }),
    lote(33.8, 4.3, 0x41763d, 'e1.2@29.8:m g2.2x2@32.6:r', null, { bandas: [[4.1, .2, 0xa9c08e]], fondo: 8 }),
    lote(40.2, 7.5, 0xcabf9f, 'p1@34.6:n g2.4x2.3@38:r', ['e1.2x1.4@34.6:v e2.6x1.4@37.4:g', 'v1.2@34.6 v1.8@38'], { base: 3.6, vu: .4 }),
    lote(47.4, 6.3, crema, 'g2.4x2.4@42.4:r v1.2@45.6:m', 'v1.6@42 v1.6@45.6', { base: 3.3 }),
    lote(54.9, 4.5, adobe, 'p1.1@49.2:r g2.3@53.2:r', null, { bandas: [[2.9, .12, 0x8d6a52]], fondo: 7 }),
    lote(58.2, 4.7, 0x8a7256, 'p1.1@56.7:n', null, { zoc: [3.1, 0x74b97a], rot: [rotulo('punto', 57.8, 1.7, .7, .5, 0x3a6e8c, 0xe8ece8, .03)], fondo: 7, cub: ['agua', .4, 0x8d7f70] }),
    lote(62.6, 4.5, 0x8a7256, 'r1.4x1.4^.4@59.2:b m.9@61.8:m', null, { zoc: [3.1, 0xd0ccc2], fondo: 7 }),
    lote(75.4, 5.5, 0x9a8c76, 'r2.2x1.3^.6@65.1:m p1.2@69.4:m r2.2x1.3^.6@73.2:m', 'v2.8x1@66.3:m v2.9x1@72.1:m', { base: 2.7, pinta: [[62.6, 75.4, 0, 1.4, 0xc9b8a6, 'piedra']], corazon: [[67.8, 3.9, .75, 0xb02f38]], graf: [[70.6, 72, 1.6, 0x3d6f86], [64, 67.6, 1, 0x35383a, 1], [71, 74.8, .8, 0x35383a]], rot: [rotulo('FE Y ALEGRÍA', 69.4, 2.05, 1.4, .28, null, 0xe4e0d5, .03)], fondo: 8 }),
    lote(81.6, 7.2, 0x9c8e78, 'r1.4x1@77.6:m r1.6x1@79.8:m', 'v1.3@77.4:m v1.4@79.4:m', { base: 3.8, graf: [[76, 80.8, .85, 0x2f3b44, 1]], pinta: [[75.4, 81.6, 0, 1.3, 0xc9b8a6, 'piedra']], cub: ['agua', -1.2, 0x8d7f70], fondo: 9 }),
    lote(102.2, 4.4, 0x9a8c76, 'r1.3x1^1@83.2:m g2.4x2.4@88.4:m r1.6x1^1@93.6:m r.7x1^1@95.7:m r1.4x1^1@98.7:m', null, { corazon: [[84.2, 3.3, .6, 0xb02f38]], graf: [[82, 86.6, .9, 0x34383b]], pinta: [[81.6, 102.2, 0, 1.3, 0xc9b8a6, 'piedra'], [85.4, 94, 3.2, 4.1, 0xc4bcaa]], toldos: [[88.5, 3.2, 3, 0x8d8a84, .5]], rot: [rotulo('CENTRO EDUCATIVO', 88.9, 3.95, 5, .4, null, 0x3b4a4a, .03), rotulo('"VIRGEN DEL MAR"', 88.9, 3.45, 7, .7, null, 0xb03a3a, .03)], fondo: 8 }),
    lote(112.4, 15.2, 0xd9cfb4, 'a2.2x2.4@103.6:m j3.1x2.4@107.2:b a2x2.4@110.8:m', Array(4).fill('v2.7x1.7^.7@107:n'), { base: 2.9, zoc: [2.8, 0xd3cfc4], vid: [[102.6, 104.8, 3.3, 14.4, 0x3b4a5a, 2, 8, .1], [109.6, 112, 3.3, 13.4, 0x3b4a5a, 2, 7, .1]], bandas: [[2.95, .2, 0xb48c55], [6, .1, 0xb48c55], [9, .1, 0xb48c55], [12, .1, 0xb48c55]], rot: [rotulo('RESIDENCIAL', 109.2, 8.4, .55, 4, 0xe6dfcf, 0xa0392f, .5)], fondo: 14, lat: 0xd6c9a8 }),
    lote(122.9, 5.9, 0xd5834a, 'r1.7x1.2@113.8:n r1.6x1.2@116.8:n p@119.8:m', 'v2x1.4@113.9:n/m v1.8x1.3@116.8:n/m v1.2x1.2@119.5:n/m', { base: 3, mold: 0xe6d6bc }),
  ], { ini: 3, arboles: [10.8, 30, 67.6], postes: [3.6, 43.2, 63.4, 80.6, 121.2] }),
  este('-25.3,556.67', [
    lote(15.4, 16.6, 0xe6e2d8, 'c1.4@2.2:m c1.4@6.2:m g2@9.6:m c1.6@11.6:m c1.4@13.8:b', Array(4).fill('v1.2x1.5@4.5:c f5.8x1.6^.9@10.6:c v1.1x1.4@14.4:c'), { base: 3.1, vu: .9, zoc: [2.9, 0xa9a296], vid: [[.1, 3.6, 3.6, 15.8, 0x5b7a86, 3, 9, .16]], pinta: [3.1, 6.45, 9.8, 13.15].map((y) => [3.8, 14, y + .1, y + .95, 0xc06a6c]), gab: [[0, 5.4, 6.4, 0x7a4b36, 8], [6.6, 14.8, 2.6, 0x7a4b36, 6]], fondo: 13 }),
    lote(26.4, 3.6, 0xe4e1d8, 'g2.1x2.2@16.6:r r1.7x1.2@19:r r.9x1.2@20.9:r p1@22.4:m r1.6x2.2^.1@24.3:n r.8x1@25.7:m', null, { zoc: [1, 0xc9c3b6], fondo: 8 }),
    tapia(32.2, 2.5, 0xa79d8f, 'p@30.6:r', { cub: ['chapa', .1, 0x8f867b], pinta: [[26.4, 32.2, 0, 2.5, 0xc9b8a6, 'piedra']], casa: { d: 4, h: 3.2, color: adobe, cub: ['chapa', .9, 0xa7a29a] } }),
    lote(37.5, 3, 0xb1a797, 'c2.4x2.6@36:m', null, { cub: ['chapa', .6, 0x9c9489], fondo: 6 }),
    lote(41, 2.7, 0xb9a88c, 'm2.6x2.1@39.2:y', null, { cub: ['onda', .9, 0xb08a76], fondo: 5 }),
    tapia(48.2, 3.5, 0xe3e0d6, 'm1.4x2@44.8:y m1.1x2@46.7:y', { pinta: [[42, 48.2, 2.8, 3.4, 0xb8b0a0]], zoc: [.6, 0xb9b1a3] }),
    lote(56.9, 5.1, 0xcbb898, 'g1.4x1.4@49.6:r p.8x1.4@51.6:r g1.3x1.4@53:r p.8x1.4@54.8:r g1.4x1.4@56:r', 'v1.8x1@49.8:m v1.6x1@52.8:m v1.7x1@56:m', { base: 3, zoc: [.6, 0xb5a78f] }),
    lote(59.2, 7.3, 0xe0ddd2, 'g1.8x1.8@58.1:r', ['v1.6x1.1@58.1:m', 'v1.6x1.1@58.1:m'], { base: 3, lat: 0xd9d6cb }),
    lote(62.8, 3, 0xb0a08d, 'g1.7x1.8@60.4:r', null, { cub: ['chapa', .8, 0x9a9084], fondo: 6 }),
    tapia(81.3, .7, 0xa79c8c, 'r3.4x.9^.7@65:r g1.1x1.5@67.4:r r5x.9^.7@70.8:r g1x1.5@74.2:r r2.6x.8^.7@76.4:n r2.6x.8^.7@79.6:n', { pinta: [[62.8, 81.3, 0, .7, 0xc9b8a6, 'piedra']], pilas: [[74.9, .3, 0xb9ad9a, .1], [78, .3, 0xb9ad9a, .1]], casa: [{ d: 3, h: 2.9, color: 0xb98a8c, s: [64.4, 72], baja: 'v1.3x1@66.4:r p@68.4:r v1.2x1@70.4:r', cub: ['chapa', 1, 0xa39b90] }, { d: 3.2, h: 2.9, color: 0x8fb0a6, s: [72, 80.6], baja: 'v1.3x1@73.6:m p@75.6:m v1.2x1@78.6:m', cub: ['chapa', 1, 0xa39b90] }] }),
    lote(92.4, 13.9, 0xd8bd84, 'j2.1x2@82.6:n d1.3@84.4:m r1.4x1.6@87.6:m d1.2@89.6:m g1.6x1.8@91.4:c', ['f1.7x1.8@82.8:b f4x1.8@87:b f1.7x1.8@91.2:b', 'f1.6x1.7@82.8:b f3.8x1.7@87:b f1.6x1.7@91.2:b', 'f1.5x1.5@82.8:b f3.6x1.5@87:b f1.5x1.5@91.2:b'], { base: 3.2, pret: .1, vu: .7, pinta: [[81.3, 92.4, 0, 3.1, 0, 'laja']], pilas: [[82.8, 2.3, 0xd3a68c, .18, 'damero', 3.2], [87, 4.8, 0xd3a68c, .22, 'damero', 3.2], [91.2, 2.3, 0xd3a68c, .18, 'damero', 3.2]], losas: 0x8f4433, gab: [[81.4, 84.2, 1.4, 0xc9b89b], [84.6, 89.4, 1.9, 0xc9b89b], [89.8, 92.4, 1.4, 0xc9b89b]], fondo: 11 }),
    lote(98.4, 6, 0xdedbd2, 'v1.1x.8@93.6:m p@95.2:n g1.6x2@97.2:g', 'f3.6x1.4@94.4:b v1@97.4', { base: 3, zoc: [1.05, 0xb3aea3, 'piedra'], pinta: [[92.4, 96.4, 3.05, 5.7, 0xf6dfe2, 'ladrillo']], cub: ['chapa', .5, 0xa79d92] }),
    lote(103.8, 5, 0xe0ddd5, 'c1.8x1.7@102.4:g', 'v1.3x.9@102.3', { base: 2.9, cub: ['hastial', 1.1, 0x9d948a] }),
    lote(108.8, 13.6, LAD, 'c1.7x2.6@104.9:g d1.1x2.5@106.5:n c1.8x2.6@108:g', ['e1.6x2^.5@105:n e1.9x1.7^1@107.5:n', 'e1.6x1.6^1@105:n e1.9x1.6^1@107.5:n', 'h.9x1@104.9 h1.8x1.3@107.4'], { base: 3.9, vu: .8, pret: .3, zoc: [3.8, 0xb5ab9b], bandas: [[3.95, .26, 0xb3a797, .1]], pinta: [[103.8, 108.8, 4.06, 13.6, 0xf3e3d8, 'ladrillo']], bal: [[104.1, 105.9, 4.1, 0xb3a797, .3]], varillas: 1, fondo: 10 }),
    lote(113.4, 11.2, LAD, 'r1.3x1.9^1@109.8:m', ['e1.4x1.7^1.1@112.4:n', 'e1.4x1.6^1.1@112.4:n'], { base: 3.9, vu: .8, pret: .8, zoc: [3.8, 0xb5ab9b], bandas: [[3.95, .26, 0xb3a797, .1], [7.2, .16, 0xb3a797, .08]], pinta: [[108.8, 113.4, 4.06, 11.2, 0xf3e3d8, 'ladrillo'], [109.3, 111.2, 4.9, 6.9, 0xa99f92]], pilas: [[109, .22, 0xc07f66, .16], [111.4, .22, 0xc07f66, .16]], fondo: 10 }),
  ], { arboles: [64.4, 76.6], postes: [.4, 41.8, 49, 77, 116.6] }),
)

export const raikaNoviembre = calle('RAIKA BAKOVIC', 'LEÓN', '1 DE NOVIEMBRE',
  oeste('-38.57,566.96', [
    lote(22, 9.6, LAD, 'v1.7@4.6:g d1.6@9.6:m v1.5@13.6:g g2.6@18.6:y', ['h2.6x1.5*4', 'h6x1.8^.4@5.5 h2x1.4@14 h3x1.4@18.5'], { base: 3, lad: 1, vu: .5, pret: .9, pinta: [[0, 22, 0, 2.9, gris], [0, 22, 0, .55, 0xd2ab9c, 'azulejos']], varillas: 1, fondo: 11 }),
    lote(32.6, 4.9, 0xad4c38, 'v1.5@23.6:m v1.6@26.2:m p@28.2:r m1@30.6:r', 'v.9x.8@23.6 v.3x.3@27 v1.7x1@30.9:g', { base: 2.6, bandas: [[1, .08, 0xe7ddd0, .02], [1.8, .08, 0xe7ddd0, .02]], fondo: 8 }),
    lote(45, 11.3, LAD, 'g3.2@43.2:n', ['h1.7x1.1*3@33-41.5 h1.9x1.1@43', 'h1.7x1.1*3@33-41.5 h1.9x1.1@43', 'h1.7x1.1*3@33-41.5 h1.9x1.1@43'], { base: 3.2, lad: 1, pinta: [[32.6, 41.4, 0, 3, 0x9b958b]], varillas: 1, fondo: 10 }),
    lote(53.4, 5.5, crema, 'p1@47.6:r p1@49.6:r p1.1@52:r', 'v1.5@46.8:m v.6x1.1@49:m v1.6@51.6:m', { base: 3.2, zoc: [1.7, 0xb59a7d], pinta: [[45, 48.6, 3.2, 5.3, 0xe5e0d3], [48.6, 53.4, 3.2, 5.3, 0xbfa988]] }),
    tapia(57.4, 3.4, 0x9c4438, 'g3.4x3@55.2:r'),
    lote(71.4, 5.8, 0xe0d2a8, 'm3.4x2.2@59.6:y r1.9x1.3@64.2:m m1@66.8:y m2.7x2.2@69.6:y', 'f2.8x1.5@59.4:c f2.2x1.5@63.4:c v1@66:c f3.1x1.5@69.4:c', { base: 2.8, vu: .45, zoc: [2.6, 0x8c5a44], bandas: [[2.95, .8, 0xa05c48, .05], [5.6, .3, 0x7c4636, .12]], lat: 0xe4e0d6 }),
    tapia(81.8, 3.1, 0xc6c0b0, '', { pinta: [[73, 80.6, .6, 2.6, 0x9aa093]] }),
    tapia(85.6, 2.7, 0x7e3230, 'g3.6x2.5@83.7:r'),
    tapia(104.8, 2.8, 0xb29a7b, '', { cub: ['onda', .3, 0xb08a76], zoc: [.5, 0xa89d8d], rota: [[88, 103, .4, 2.3, 12]], casa: { d: 9, h: 4.3, color: adobe, s: [96, 104.8], cub: ['agua', -.9, 0x9a7a66] } }),
    lote(107.7, 4.9, 0xb8a487, '', null, { zoc: [.8, 0x9d8d76], rota: [[104.9, 107.4, 1.4, 4.6, 4]], fondo: 4 }),
  ], { arboles: [35, 43, 61.4], postes: [47.6, 48.8, 104] }),
)
