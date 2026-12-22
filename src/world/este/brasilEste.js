import { LAD } from './casas'
import { calle, este, lote, rotulo, tapia } from './lote'

// Avenida Brasil frente a la terminal, acera este: hoteles, alojamientos y
// comercios, con las panorámicas de julio y agosto de 2015. Los rótulos son los
// que se leían entonces; el mapa actual ya cita otros en las mismas puertas.
const cal = 0xe6e2d8, chapa = 0x8c8f90

export const brasilEste = calle('AV. BRASIL', 'AV. VILLARROEL', '21 DE ENERO',
  este('180.93,283.19', [
    tapia(11, .5, 0xb0564a, '', { coro: 0x74904f }),
    lote(18.4, 8, 0xe3e0d0, 'a2.6x2.4@14.4:n p@17:b', 'v1.8x1.2@13.6:n v1.8x1.2@16.6:n', { n: 2, base: 3.1, zoc: [3, 0x2f5a48], pilas: [[11.3, .5, 0xe9e6dd, .1], [15.2, .4, 0xe9e6dd, .1]], rot: [rotulo('FARMACIA', 14.4, 3.4, 3, .5, null, 0xc4574a), rotulo('FARMACIA', 14.4, 5.6, 3, .5, null, 0xc4574a)], lat: LAD, fondo: 10 }),
    lote(25.1, 7.4, 0xe3dcc6, 'r1.6x1.2@20.6:b r1.8x1.2@23.4:b', ['v1.4x1.1@20.4:n v1.4x1.1@23.4:n', 'v1.4x1.1@20.4:n v1.4x1.1@23.4:n'], { base: 3, zoc: [2.9, 0x2f5a48], bal: [[19.4, 22, 5, 0xc9b45c, .4, 'muro']], lat: LAD }),
  ], { arboles: [4, 8], postes: [13] }),
  este('174.07,310.63', [
    lote(1.6, 7.4, 0xe3dcc6, '', '', { n: 2, base: 3, zoc: [2.9, 0x2f5a48], fondo: 6 }),
    lote(9.4, 11.6, LAD, 'a1.8x2.4@3:g c1.8x2.4@5.6:b c2.6x2.4@8:b', ['e2.2x1.4@3:n k1.6x1.6@5.6:z v2.2x1.4@8:n', 'v2.2x1.4@3:n v1.8x1.4@5.6:n v2x1.4@8:n', 'v2.2x1.4@3:n v1.8x1.4@5.6:n v2x1.4@8:n'], { base: 3.6, lad: 1, rot: [rotulo('CONSUMA|POLLOS', 5.4, 3.15, 1.6, .7, 0xdfe3e6, 0x2f4f8c, .1), rotulo('imba', 8, 3.6, 2.6, .8, 0xe9e9e6, 0x2f4f8c, .2), rotulo('imba', 5.6, 1.5, 1.4, .7, null, 0x2f4f8c), rotulo('imba', 8, 1.5, 1.7, .7, null, 0x2f4f8c)], fondo: 11 }),
    lote(11.8, 14.6, 0xd9b978, 'c2x2.6@10.6:g', 'v1.9x1.7@10.6:n', { n: 4, base: 3.2, vu: .3, bandas: [6, 8.9, 11.8].map((y) => [y, .3, 0xe6d3a4, .08]), fondo: 11, lat: LAD }),
    lote(18.8, 14.6, 0xd9b978, 'a2.4x2.4@13.4:a a2.2x2.4@16:n c1.6x2.4@18:g', 'e2.2x1.8@13.4:n e1.4x1.8@15.4:a e2x1.8@17.6:n', { n: 4, base: 3.2, vu: .6, pilas: [[12, .3, 0xe6d3a4, .1], [14.7, .3, 0xe6d3a4, .1], [16.2, .3, 0xe6d3a4, .1], [18.6, .3, 0xe6d3a4, .1]], fondo: 11, lat: LAD }),
    lote(28.3, 5.7, 0xb5a68c, 'a1.4x2.2@19.8:a a1.8x2.2@22:y a2.4x2.2@24.6:v g1.4x2.2@27:n', 'v1.4x1.1@20:n v1.2x1@22.4:n v1.4x1.1@24.6:n v1.2x1.1@26.8:n', { base: 3, bandas: [[2.9, .3, 0xc4b79c, .1], [5.3, .3, 0xc4b79c, .12]], toldos: [[24.6, 3.6, 2.8, 0x5f8a4c, .5]], rot: [rotulo('INTERNET', 20, 3.2, 1.8, .4, 0x8a3a35, 0xf0e6cc, .2), rotulo('INTERNET', 22.6, 3.2, 1.8, .4, 0x8a3a35, 0xf0e6cc, .2)], lat: LAD }),
  ], { postes: [] }),
  este('162,358.91', [
    tapia(6, 2.2, 0xb0a596, 'g3x2@3:n', { casa: { d: 3, h: 7, color: LAD, s: [0, 6], altas: 'v1.2*2:n', n: 2, base: 2.6, rot: [rotulo('GUARDA|EQUIPAJES', 4.4, 4, 2.4, .9, 0xb8463a, 0xf0d94c, .2)] } }),
    lote(12.4, 9.8, 0xe3e1da, 'c1.8@7.4:n a2.2x2.2@10.2:n', ['v1.4x1.1@7:n v1.6x1.1@10.6:n', 'v1.4x.9@7.2:n k1.2x.8@10.6:n', 'v1.8x1.3@7:n v1.8x1.3@9.6:n v1.2x1.3@11.6:n'], { base: 3.4, vu: .5, zoc: [3, 0x3f4f74], fondo: 10, lat: LAD }),
    lote(20, 5.4, 0x4fbf9c, 'g1.4x2.1@14.4:m r1.8x1@16.8:b p1x2.2@18.8:n', 'v1.4x1.1@13.8:v v1.4x1.1@16:v v1.4x1.1@18.2:v', { base: 2.8, vu: .1, lat: LAD }),
    lote(28.4, 14.8, 0xe3bfb0, 'a2.2x2.4@21.6:y a2.2x2.4@24.2:o c2x2.4@27:g', ['f2.6x1.1@22.4:n f2.6x1.1@26:n', 'v3x1.4@22.4:n v2.6x1.4@26.4:n', 'v3x1.4@22.4:n v2.6x1.4@26.4:n', 'v3x1.4@22.4:n v2.6x1.4@26.4:n'], { base: 3.4, vu: .6, zoc: [3.2, 0xdd9f7c], pilas: [[20.4, .7, 0xb39a68, .12], [24.4, .5, 0xb39a68, .12], [28, .8, 0xb39a68, .12]], bandas: [[3.4, .4, 0xc87f62, .08]], toldos: [[21.6, 2.4, 3, 0xd0793c, .7], [24.2, 2.4, 3, 0xd0793c, .7]], fondo: 13 }),
    lote(38, 14.8, 0xe3bfb0, 'a2.2x2.4@29.8:v c1.8x2.4@32:g j1.8x2.4@34.4:n s2.4x2.4@36.8:n', ['f2.6x1.1@31:n f2.4x1.1@36:n', 'v2x1.4@30.6:n v2x1.4@33.4:n v1.8x1.4@36.8:n', 'v2x1.4@30.6:n v2x1.4@33.4:n v1.8x1.4@36.8:n', 'v2x1.4@30.6:n v2x1.4@33.4:n v1.8x1.4@36.8:n'], { base: 3.4, vu: .6, zoc: [3.2, 0xdd9f7c], pilas: [[32, .6, 0xb39a68, .12], [35.2, .6, 0xb39a68, .12]], bandas: [[3.4, .4, 0xc87f62, .08]], fondo: 13 }),
    // Esquina acristalada del hotel, con la fachada principal hacia Aroma B.
    lote(39.2, 15.6, 0x4a3a2c, '', '', { base: 3.6, vu: .7, vid: [[38, 39.2, 3.6, 15.2, 0x4a3f34, 1, 8, .1]], rot: [rotulo('HOTEL|SUMAJ WASI', 37.6, 4.9, 2.8, 1.3, 0x2c2a2c, 0xd9a83c, .95)], fondo: 10 }),
  ], { arboles: [21.6, 26.4, 31], postes: [] }),
  este('156.22,379.8', [
    lote(4.4, 13.4, 0xe9e5d8, 'c2x2.4@1.4:g d1.2x2.4@3.6:n', Array(4).fill('v1.8x1.3@1.4:c e1x1.9@3.7:a'), { base: 3.4, vu: .7, bandas: [[3.1, .16, 0xb03a34, .05]], pilas: [[3, .25, 0xd9bf86, .1]], fondo: 11 }),
    lote(11.1, 13.4, 0xe9e5d8, 'd1.6x2.4@6:n c2.2x2.4@8.8:g', Array(4).fill('e1.2x1.9@5.2:a v1.6x1.3@8.8:c'), { base: 3.4, vu: .7, bandas: [[3.1, .16, 0xb03a34, .05]], pilas: [[4.7, .3, 0xd9bf86, .1], [7.2, .3, 0xd9bf86, .1]], rot: [rotulo('', 7.2, 8, .9, 5, null, 0x3a3d6a)], fondo: 11 }),
  ], { postes: [] }),
  este('151.2,406.31', [
    lote(9.2, 11.6, LAD, 'p1.1@1.4:m c2.4x2.2@4:r p@6.4:n a1.6x2.2@8:z', ['v1.4x1.2@1.6:m v1.4x1.2@4:m v1.6x1.2@7.4:m', 'f3.4x1.4@2.6:c f3.6x1.4@6.8:c', 'f3.4x1.4@2.6:a f3.6x1.4@6.8:a'], { base: 3.2, lad: 1, rot: [rotulo('ALOJAMIENTO', 3.4, 5.5, 3.4, .8, 0x22356a, 0xf0d94c, .2), rotulo('CONFITERÍA', 4, 3.1, 2.6, .9, 0xd98a2c, 0x3a2a1c, .2)], fondo: 10 }),
    lote(19.4, 5.7, 0xb09a86, 'c2x2.2@10.8:a a2x2.2@13.2:a p1x2.2@15.2:r c2.4x2.2@18:r', 'v1.6x1.1@10.6:m v1.4x1.1@13:m v1.6x1.1@15.4:m v1.6x1.1@17.8:m', { base: 3.2, lad: 2, rot: [rotulo('entel', 15, 3.2, 1.4, .9, 0x2f5f9e, 0xffffff, .2), rotulo('HUARI', 17.6, 3.3, 2.8, .8, 0x5a2328, 0xe6d6b4, .2), rotulo('HINO|SERVICIO URBANO', 14.6, 7.6, 9.4, 3.6, 0xe0dcd6, 0xb0302c, .5)], lat: LAD }),
    lote(27, 7.4, 0xd39a80, 'a1.6x2.3@20.4:r a1.8x2.3@22.6:r s1.8x1.8@25:n', 'v1.4x1.1@20.6:b v1.4x1.1@23.4:b v1.4x1.1@25.8:b', { base: 3.8, vu: .5, zoc: [.6, 0xb9806a], rot: [rotulo('INTERNET', 20.6, 2.75, 2, .5, 0xe6e6e0, 0x2f4f8c, .1), rotulo('Coca-Cola', 22, 3.9, 3.6, 1, 0xb8262b, 0xffffff, .6), rotulo('RESTAURANTE', 24.9, 4, 1.8, 1, 0xd9c23c, 0x3a5a2c, .6)], lat: LAD }),
  ], { postes: [] }),
)
