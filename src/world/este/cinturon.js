import { LAD } from './casas'
import { antejardin, calle, este, lote, norte, oeste, rotulo, sur, tapia } from './lote'
import { serie } from './serie'

// Límite oriental de la ciudad: lo que se ve al llegar al final de cada calle.
// Son manzanas que no se pisan, así que ninguna acera tiene eje, y van en dos
// partes: las que tienen panorámica delante, medidas predio a predio, y las que
// no la tienen, leídas en el satélite y al sesgo desde el cruce más próximo.
// Arbolado, postes, coches y la cancha abierta van aparte, en borde.js.
const cal = 0xe9e6df, crema = 0xdccda8, adobe = 0xa88c70, barro = 0x9f8468, gris = 0xaaa296, ocre = 0xd0a456, losa = 0xb5aea2, guinda = 0x7e3a34, chapa = 0x8c8f90, teja = 0xb8765a
const cerrada = { sinEje: true, sinInicio: true, sinFin: true, arboles: [], postes: [], aparcar: [] }
const borde = (lado, clave, lotes, datos) => lado(clave, lotes, { ...cerrada, ...datos })
// Lado del cinturón sin edificar: la cancha de León y los fondos que son medianera.
const abierta = (clave) => { const [x, z] = clave.split(',').map(Number); return { x, z, predios: [], paseo: true, ...cerrada } }
// Casa de una esquina muy aguda, con menos fondo para no salir por la otra acera.
const corta = (fondo, [primero, ...lotes]) => [{ ...primero, datos: { ...primero.datos, fondo } }, ...lotes]
const obra = (n, t) => Array(n).fill(t)
// Vivienda que asoma por encima de una tapia: ladrillo sin revocar con sus ventanas altas.
const asoma = (a, b, h, vanos = '', datos = {}) => ({ d: 4.4, h, hondo: 6, color: LAD, s: [a, b], baja: vanos, cub: ['agua', .5, 0xa9a299], ...datos })
// Franja de plaza delante de unas casas retiradas.
const plazoleta = (fin, casa) => tapia(fin, .14, losa, '', { coro: losa, ...(casa && { casa }) })

export const cinturonEste = [
  ...calle('AV. VILLARROEL', '', '',
    // Locales detrás de la plazuela de los arriates redondos.
    borde(sur, '400.76,315.74', [
      plazoleta(39.1, [
        { d: 14, h: 5, s: [2.4, 12.6], hondo: 9, color: LAD, lad: 1, base: 2.7, pret: .3, baja: 'r1.2x1.1@4.2:m p1x2.1@6.2:r r1.2x1.1@8.4:m a2.2x2.2@11:n', altas: 'v1.5x1.1@4.2:n v1.5x1.1@6.8:n v1.5x1.1@9.2:n v1.2x1.1@11.4:n', bandas: [[4.9, .16, 0xd8d4ca, .12]] },
        { d: 14, h: 5.2, s: [12.6, 25], hondo: 9, color: 0xd6958a, ca: LAD, lat: LAD, base: 2.7, pret: .35, baja: 'p1x2.1@13.8:v c2.4x2.2@16.4:v p1x2.1@18.8:b a2.2x2.2@21:n p1x2.1@23.6:v', altas: 'v1.5x1.1@17.4:n v1.5x1.1@20.4:n v1.5x1.1@23.4:n', bandas: [[2.72, .2, 0x6f9a7c, .1], [5.05, .22, 0x6f9a7c, .12]], pinta: [[12.9, 16, 2.85, 5, 0x31579a]] },
        { d: 14, h: 5.2, s: [25, 34.4], hondo: 9, color: 0xd6958a, ca: LAD, lat: LAD, base: 2.7, pret: .35, baja: 'c2.4x2.2@26.8:v p1x2.1@29:b v1x1@30.6:b c2.4x2.2@32.8:v', altas: 'v1.5x1.1@26.6:n f2.6x1.6^.4@29.8:a v1.5x1.1@33:n', bandas: [[2.72, .2, 0x6f9a7c, .1], [5.05, .22, 0x6f9a7c, .12]] },
        { d: 14, h: 3, s: [34.4, 38.6], hondo: 4, color: 0xd6958a, baja: 'c1.8x2.1@35.8:v p.9x2@37.6:b', pret: .3 },
      ]),
    ]),
    borde(norte, '448.99,293.67', [
      // Obra parada y la casa grande de ladrillo con la planta baja azulejada.
      lote(5.3, 7, LAD, 'g4.6x2.2@2.7:z', 'h4.4x2^.7@2.8', { base: 3.1, lad: 1, varillas: 1, rot: [['', 1.6, 1, .9, 2, 0x8a5f49, 0, .1], ['', 3.4, .9, 1.1, 1.8, 0x7d6a58, 0, .1]] }),
      lote(20.3, 7.8, 0xe6e4dc, 'r1.7x2.3^.4@7.8:b r2.4x2.4^.4@11.8:b r.9x1.7^.9@14:b r1.7x2.3^.4@17.2:b', 'f4.4x2^.9@8:b f2.2x2^.9@12.2:b v.8x1.5^1.2@14.2:b f4.2x2^.9@17:b', { base: 3.1, ca: LAD, lat: LAD, pret: .6, reja: 0xe9e7e0, losas: 0x8f6a5c, pinta: [[5.3, 20.3, .8, .84, 0xc9c6bd], [5.3, 20.3, 1.7, 1.74, 0xc9c6bd], [5.3, 20.3, 2.5, 2.54, 0xc9c6bd]], bandas: [[7.5, .18, 0x8f6a5c, .06]], fondo: 10 }),
      tapia(24.5, 2, 0xc4ac96, 'p.9x1.8@21.2:m', { casa: asoma(20.8, 24.2, 3.4) }),
      tapia(36, 2.25, 0xa5886c, '', { coro: 0x8f765c, casa: [asoma(25, 28, 5, 'v.9x.8^3.4@26.6:b', { d: 6, cub: ['agua', 1, 0xb9b2a6] }), asoma(28.4, 35, 4.1, 'v1x.8^2.9@30:n v1x.8^2.9@33:n', { d: 7 })] }),
      tapia(40.2, 2.45, 0xa39c90, 'g4x2.3@38.1:a', { casa: asoma(36.4, 40, 4.4, 'v1x.9^3@37.4:n v1x.9^3@39:n', { d: 9 }) }),
      tapia(47.1, 2.3, barro, '', { rota: [[41, 46.4, .3, 2, 7]] }),
    ]),
    // Más allá de la primera transversal, a los dos lados de la avenida.
    borde(sur, '448.89,328.18', [
      tapia(17, 2.8, 0xe0c65c, '', { pinta: [[8.4, 11, 1.2, 2.6, 0xe9e6d8]], disco: [[5.4, 1.5, .85, 0x31579a], [9, 2.1, .4, 0x31579a], [13.8, 1.5, .9, 0x31579a]], rot: [rotulo('Simba', 5.4, 1.5, 1.5, .5, null, 0xf0ece0), rotulo('Simba', 13.8, 1.5, 1.6, .55, null, 0xf0ece0)] }),
      tapia(27.4, 2.7, 0xe4e0d2, '', { disco: [[23.8, 1.5, .85, 0x31579a]], rot: [rotulo('Simba', 23.8, 1.5, 1.5, .5, null, 0xf0ece0)], pinta: [[21.8, 26, .6, 2.6, 0xe0c65c]] }),
      tapia(35, 3, 0xc9beb0, 'g3.6x2.8@29.4:r g3.2x2.8@33.2:b'),
      lote(51.7, 3.8, 0xc6bba8, 'c1.6x2.2@37.8:o p1x2.1@41:n c1.6x2.2@44.2:o', null, { pret: .4, pinta: [[46.4, 51.6, .3, 3.3, 0xe3e0da]], bandas: [[3.5, .16, 0xb9ab92, .1]], fondo: 8 }),
    ]),
    borde(norte, '509.05,308.32', [
      tapia(12.5, 2.7, 0x7f7468, '', { coro: teja, pinta: [[.2, 5.6, .3, 2.4, 0x2a2624]], rot: [rotulo('HUARI', 3.6, 1.4, 2.8, .8, null, 0xb23a30)], casa: asoma(3, 11.4, 4.6, 'v1.1x.9^3.4*2:n') }),
      tapia(17.6, 3.1, gris, 'g4.4x3@15.1:a', { casa: asoma(13, 17, 5, 'v1.4x1^3.6@15:n', { cub: ['hastial', .8, 0xa9a299] }) }),
      lote(22.4, 5, 0xcdbf9f, 'g2x2.1@19:n g2x2.1@21.2:n', 'v1.3x1.2@19.2:n v1.3x1.2@21.3:n', { base: 2.4, cub: ['chapa', .5, 0xa9a299] }),
      lote(27.8, 6.4, 0xd2c194, 'g3x2.1@25.1:b', 'v2.3x1.5@25:n', { base: 2.2, pret: .5, lat: LAD }),
      tapia(33.6, 4, barro, ''),
      tapia(37, 4, barro, 'g3.2x3.8@35.2:v'),
      tapia(43, 3.4, adobe, '', { rota: [[37.6, 42.6, .4, 3, 6]] }),
      tapia(46.2, 2.6, gris, 'g2.6x2.3@44.6:v'),
      tapia(51.6, 2.6, adobe, ''),
    ]),
    borde(sur, '514.28,344.96', [
      lote(8, 6.4, 0xc79a86, 'c2.6x2.4*2', 'f3x1.2*2:n', { base: 3.2, losas: 0xe0dcd2, fondo: 5 }),
      lote(25, 10.4, LAD, 'c2.4x2.6@10:g c2.4x2.6@13.4:g a2.2x2.4@17.4:n g2.6x2.6@22:b', obra(2, 'v2.4x1.5@10.2:n v2.4x1.5@13.6:n v2.2x1.7@17.8:n v2.2x1.7@21:n'), { base: 3.6, vu: .7, zoc: [3.4, 0x9c968a], pinta: [[8, 16, 3.7, 10.2, 0xd8d0bf]], losas: 0xc9b9a0, lat: LAD, fondo: 14 }),
      tapia(32, 2.6, LAD, '', { casa: asoma(25.6, 31.4, 5.4, 'v1.2x1^3.8*2:n', { d: 10 }) }),
      lote(43, 3.2, 0xd68f96, 'g1.4x2.1@33.4:b s2.6x1.5^.7@36:n s2x1.5^.7@38.8:n g2.6x2.6@41.4:r', null, { fondo: 8, cub: ['agua', .5, 0xa9a299] }),
      lote(56, 15.4, 0xe3ddd0, 'c2.4x2.6@45:g t2.2x2.8@48.4:n t2.2x2.8@51.4:n c2.4x2.6@54.4:g', obra(4, 'f3.4x1.5@45:n v1.2x1.6@54.6:n'), { base: 3.4, vu: .7, vid: [[47.4, 53, 3.6, 15, 0x59707c, 5, 12, .14]], losas: 0xc9b9a0, fondo: 14 }),
      lote(72.5, 13, 0xece9e2, 'c2.6x2.6@58.4:g g1.8x2.6@61.6:r c2.6x2.6@65:g c2.6x2.6@69.4:g', obra(3, 'v2x1.4@58:n v.9x1.5@60.6:n f3x1.4@64:n v2x1.5@69.6:n'), { base: 3.4, vu: .7, losas: 0xd8c49a, fondo: 14 }),
    ]),
    borde(norte, '642.18,346.05', [
      tapia(13.6, 3, adobe, '', { rot: [['', 2, 3.5, 2.2, 1.8, 0xb9a6b0, 0, .1]] }),
      lote(22, 13, 0xb0707a, 'c3.4x2.4@15.9:v g1.6x2.4@20.8:z', obra(3, 'v2.8x1.5@16.4:n v2x1.5@20.4:n'), { base: 3.8, vu: .7, pinta: [[13.8, 18, .2, 3.6, 0x7fae88]], losas: 0xd9a94e, lat: LAD, fondo: 9 }),
      tapia(26.6, 3.2, 0x4f9c98, 'g4x3@24.2:t'),
      tapia(39.6, 2.6, adobe, 'p.9x2@32:n', { casa: asoma(33, 39, 4.8, 'v1.2x1^3.4*2:n', { d: 9 }) }),
      tapia(44.6, 2.7, gris, 'g4.2x2.5@41.9:n'),
      lote(54, 12.6, 0xe0c27c, 'p.8x2.1@45.4:v c2.6x2.5@47.4:g g1.4x2.4@51.4:b', obra(3, 'v2.2x1.8@48:n v2.2x1.8@52:n'), { base: 3.6, vu: .7, losas: 0xb0583e, lat: LAD, fondo: 14, pret: .6 }),
      // Bloque de viviendas revestido a franjas.
      lote(92, 26, 0xc9745a, 'g7x2.4@69:r c2.6x2.6@80:g c2.6x2.6@84:g c2.6x2.6@88:g', obra(8, 'v1.6x1@57:n v1.6x1@60.4:n f4x1.6@66:n v1.8x1.4@86:n'), { base: 3.2, losas: 0xe3dcd0, pinta: Array.from({ length: 15 }, (_, i) => [54.2 + i * 7 % 24, 62 + i * 7 % 24 + i % 3 * 5, 4 + i * 1.45, 4.7 + i * 1.45, [0xe9e4da, 0xa8452f, 0xd99a80][i % 3]]), lat: 0xd99a80, fondo: 16, pret: .8 }),
      lote(122.6, 13, 0xa8564a, 'c2.8x2.6*7', obra(3, 'f3.4x1.7*6:n'), { base: 3.6, vu: .7, losas: 0xd9b468, lat: LAD, fondo: 14 }),
    ]),
  ),

  ...calle('AROMA B', '', '',
    borde(norte, '411.51,423.4', [
      tapia(8.7, 2.6, 0xb0907a, '', { coro: 0xa39c90, rota: [[.4, 8.4, .3, 2.4, 14]], casa: asoma(1, 8.2, 3.5, '', { d: 6 }) }),
      tapia(20.8, 3.7, 0xa69078, '', { rota: [[9.4, 14, .4, 3.4, 5]] }),
      lote(27.8, 8.6, 0xd8b898, '', 'v3.3x1.9^1@24.1:r', { base: 3.4, vu: .3, pret: 2.3, zoc: [2.1, 0xa9a8a6], lat: LAD, bandas: [[3.35, .1, 0xc48a70, .06], [6.2, .1, 0xe6dccb, .06]], pinta: [21.4, 22.1, 22.8, 23.5, 24.2, 25, 25.7, 26.4, 27.1].map((s) => [s, s + .3, 6.4, 8.4, 0xa8564a]) }),
      tapia(36.8, 3, 0xb39a80, '', { coro: 0xd2cabd, casa: asoma(28.6, 36, 4.4, '', { d: 7 }) }),
    ]),
    borde(sur, '373.29,424.04', [
      // Hilera de ladrillo a medio revocar, con la casa rosada en la esquina oeste.
      lote(3.4, 4.6, crema, 'v1.2x.8^1.1@1.8:n', 'v1.2x.9@1.8:n', { base: 2.4, cub: ['agua', .5, 0xa9a299], fondo: 7 }),
      tapia(10.6, 2.7, 0xb0ab9f, 'g2.9x2.2@6.2:r', { coro: 0xb8887a, casa: { d: 5, h: 5.2, color: LAD, s: [3.6, 10.4], hondo: 7, baja: '', altas: 'v1.2x1@5.4:b v1.2x1@8:b', base: 2.8, lad: 1, cub: ['agua', 1, 0xa9a299] } }),
      lote(18.8, 5, LAD, 'r1x1.1@11.8:c p.9x2@14:m v1x.9^1.1@16.6:n', 'v2x1.2@14.4:m v2x1.2@17:m', { base: 2.6, lad: 1, zoc: [2.4, 0xb5a48e], vu: .4, cub: ['chapa', .4, 0x8a5f49, .5] }),
      lote(24.6, 7.6, 0xddc3a4, 'p.9x2@20:m v1.5x.8^1.2@22.6:n', obra(2, 'v1.6x1.1@20.4:m v1.6x1.1@23:m'), { base: 2.6, vu: .5, lat: LAD, zoc: [2.4, 0xb5a48e], cub: ['chapa', .5, 0xb0826a, .5] }),
      tapia(28.6, 2.7, 0xb5a48e, 'g3.6x2.6@26.6:r', { casa: { d: 6, h: 6.8, color: LAD, s: [24.8, 28.6], hondo: 9, baja: '', altas: 'f2.6x1.1@26.6:n', base: 3.6, lad: 1 } }),
      lote(36.8, 8, 0xc98a72, 'v1.2x1.2@30:b p1x2.1@32.4:y r1.4x1.1@34.8:b', obra(2, 'v1.7x1.1@31:b v1.7x1.1@34.6:b'), { base: 2.7, zoc: [2.3, 0xb5a090], losas: 0xd6c8b4, pinta: [[28.6, 36.8, 2.8, 7.8, 0xf3d8cc, 'ladrillo']], lat: LAD, fondo: 9, cub: ['agua', .4, 0x9a938a, .3] }),
    ]),
  ),

  // Calle que cierra Aroma A y B y la avenida: la acera este es ya la del borde.
  ...calle('CALLE DEL LÍMITE ESTE', '', '',
    borde(este, '386.07,370.97', [
      plazoleta(14.8),
      lote(16.6, 2.9, 0xd6958a, 'p1x2.1@15.7:v', null, { pret: .2, fondo: 3 }),
      tapia(24, 2.8, 0xb09a84, '', { rota: [[17, 23.6, .3, 2.5, 12]], casa: { d: 3.2, h: 5, s: [14.9, 23.4], hondo: 7, color: LAD, lad: 1, base: 2.7, pret: .3, baja: '', altas: 'v1.3x.9@17.4:n v1.1x.9@19.8:a v1.1x.9@21.4:a' } }),
      lote(34, 2.75, 0xdccfae, 'g2.5x2@25.5:r r1.4x1^.9@28.4:n p.9x1.9@30.2:y r1.2x1.1^.8@31.9:n r1.1x1.1^.8@33.3:n', null, { zoc: [.45, guinda], cub: ['teja', .6, 0xb0a298, .4], fondo: 4.2, casa: { d: 4.4, h: 5, color: LAD, s: [26.4, 33.6], hondo: 5, baja: '', altas: 'v1x.8@27.8:b v1x.8@30:b v1.6x.8@32:b', base: 3.2, lad: 1, cub: ['agua', .4, 0xa9a299] } }),
      tapia(37, 2.6, 0xc9ab76, 'g2.3x2.1@35.4:g'),
      lote(43.4, 3.6, 0xdaa84e, 'r.9x1.3^.9@39.4:b a1.2x2.1@40.9:g r.9x1.3^.9@42.4:b', null, { zoc: [.9, 0xd2c4aa], bandas: [[2.4, .1, 0xc08f3a, .06], [3.45, .2, 0xc08f3a, .08]], pret: .2, fondo: 7 }),
      tapia(44, 2.6, LAD, 'p.5x2@43.7:r'),
      tapia(49.6, 2.6, adobe, 'g2.4x2.2@46:r', { coro: 0xc9c2b4, casa: asoma(45, 49, 3.6, '', { d: 7 }) }),
      tapia(53.8, 2.7, 0xa9957f, 'p.4x1.9@53.4:n', { coro: 0xc9c2b4 }),
      lote(57.2, 6.5, 0xcaa04c, 'g3x2.4@55.6:n', 'v2.1x1.3^.8@55.4:m', { base: 2.8, vu: .5, pret: .4, lat: LAD, bandas: [[2.75, .1, 0xb98b36, .06]] }),
    ]),
    borde(este, '376.01,413.7', [
      lote(7.2, 7.1, 0xcaa04c, 'g2.4x2.4@1.2:n p.6x1.4^.8@2.9:m r1.4x1.2^1.1@4.7:n p.8x2@6.4:m', 'v.6x1.5@1.6:m v.6x1.6@3:m v2x1.5@5.2:m', { base: 2.9, vu: .4, pret: .4, lat: LAD, pinta: [[1, 3.5, 0, 2.8, 0xb98f42]], bandas: [[2.85, .1, 0xb98b36, .06]] }),
      tapia(10.6, 2.6, guinda, 'g3.2x2.4@8.9:r'),
      tapia(17, 2.4, 0xe2d6cc, '', { zoc: [.4, 0xb0413a], coro: 0xe0d6cc, casa: { d: 7, h: 3.8, color: 0xa83a3a, s: [13, 16.8], hondo: 5, baja: 'v.7x.7^2.8@14.4:b v.7x.7^2.8@15.6:b' } }),
      tapia(20.3, 2.5, 0xb0a08c, 'g3x2.3@18.7:r'),
      tapia(33, 2.7, 0xa89c8a, '', { coro: 0x9a8f7e, casa: [{ d: 8, h: 3.9, color: 0xa83a3a, s: [20.6, 23.6], hondo: 5 }, asoma(26, 32, 3.8, 'v1x.8^2.8*2:n', { d: 8 })] }),
      tapia(37.2, 2.7, 0xa89c8a, 'g3.2x2.5@35.2:r'),
      tapia(40.9, 2.7, 0xa89c8a, 'g3.2x2.4@39.1:o', { casa: asoma(37.6, 40.6, 3.9, '', { d: 7 }) }),
      tapia(43.9, 2.4, LAD, ''),
    ]),
    borde(este, '362.02,462.95', [
      lote(6.6, 8.6, LAD, 'v.7x1^1.2@1.6:m m1.3x2.1@4.4:m', ['v.8x1@1.6:b v1.8x1.2@4.6:b', 'v.8x1@1.6:b v2x1.2@4.4:b'], { base: 2.9, lad: 1, zoc: [1.5, 0x9b958a], fondo: 9, pret: .7 }),
      lote(13, 8.8, LAD, 'r1x1.8^.5@7.2:m p1x2.1@8.8:c r1.1x1.1@10.4:b m1.2x2.1@12:m', ['v1.7x1.3@8.4:b v1.7x1.3@11.2:b', 'v1.5x1.2@8.4:b h1.5x1.2@11.2'], { base: 2.9, lad: 1, zoc: [.8, 0xa07a6c], pret: .5, fondo: 9 }),
      lote(23.2, 4, ocre, 'r1.2x.8^1.2@14.8:b p1.1x1.9@16.6:y p1.1x1.9@18.4:n r1x.8^1.2@20.4:b p1.2x2@22.2:y', null, { zoc: [.5, 0x8a4038], pinta: [[13, 23.2, .5, .56, 0xe6dccb]], bandas: [[3.85, .12, 0xc0b08c, .08]], pret: .2, fondo: 6, casa: asoma(17, 22.4, 5.4, '', { d: 7, cub: ['agua', 1, 0xa9a299] }) }),
      lote(33.4, 9.4, 0xece8e4, 'r.9x1.4^.9@24.1:m p1.2x2.3@25.6:y p1.1x2.3@27.2:y r.7x1.4^.9@28.7:m r.8x1.3^.9@29.8:m g2.4x2.4@31.8:r', obra(2, 'v2.1x1.3^1@25:m v1.8x1.3^1@28.3:m v2.1x1.3^1@31.6:m'), { base: 3, lat: LAD, pret: .4, fondo: 9, bandas: [[3.05, .22, 0xb8688a, .1], [6.05, .2, 0xb8688a, .08], [9.2, .16, 0xb8688a, .08]], pinta: [3.5, 6.5].flatMap((y) => [24, 27.3, 30.6].map((s) => [s, s + 2, y - .05, y + .25, 0x8a5f49])).concat([[23.4, 33.2, 2.4, 2.46, 0xb8688a]]) }),
      lote(40.5, 7, ocre, 'g3.2x2.2@35:r v1x.6^1.4@38.8:b', 'v1.5x1.1@35.4:b v1.6x1.1@38.2:b', { base: 3, lat: LAD, pret: .8, zoc: [.7, 0xc9bfa9], fondo: 8 }),
    ]),
    borde(este, '409.32,475.65', [
      lote(5, 5.4, 0xd6cdb4, 'g2.2x2.1@1.6:n p.9x2@4:m', 'v1.4x1.1@1.4:b v1.4x1.1@3.6:b', { base: 2.6, vu: .4 }),
      tapia(12.2, 2.4, gris, 'g3.2x2.2@6.8:z g1x2@9.4:z g1x2@12:z', { casa: asoma(5.6, 11.6, 3.8, '') }),
      lote(20.6, 6, LAD, 'p.9x2@13.6:r r1.4x1@15.2:r p.9x2@16.8:r p.9x2@18.2:r r1.3x1@19.6:r', 'v2.2x1.2@14.6:n v2.2x1.2@18.6:r', { base: 2.7, lad: 1, zoc: [2.6, gris] }),
      lote(26.4, 6.6, 0xd79a94, 'g3.6x2.8@22.8:n p.9x2.1@25.6:m', 'v2x1.2@22.8:b', { base: 3.2, pret: .6 }),
      lote(37.6, 6.8, 0xd18a80, 'r1.4x1.1@28:m p1.1x2.1@30:m r1.3x1.1@32:m p1.1x2.1@34:m', 'v2.2x1.4@28.4:b v1.6x1.4@32:b v2.2x1.4@35:b', { base: 3, vu: .4, zoc: [.8, 0xb5664e], bandas: [[2.95, .2, 0xe6e2d8, .1]], pinta: [[26.4, 37.6, .8, 2.9, 0xc9744e]] }),
      tapia(45.6, 2.7, 0x2f4a9a, 'p1.1x2@39.6:y p1x2@42:n', { disco: [[37.9, 1.8, .4, 0xe0b83a], [44, 1.5, .6, 0xe0b83a]], casa: asoma(38, 43, 5.2, '', { cub: ['agua', 1.4, 0xa9a299] }) }),
    ]),
  ),

  ...calle('21 DE ENERO', '', '',
    borde(sur, '347.73,469.8', [
      lote(5.9, 4, 0xb8aa9a, 'p1.3x2@1.3:c r1.8x1.1^1.1@4:n', null, { fondo: 6, rota: [[.4, 5.6, .4, 3.7, 12]], casa: { d: 6.2, h: 8, color: LAD, s: [2.6, 5.9], hondo: 6, baja: '', altas: ['', 'v1.2x1.1@4:n'], n: 2, base: 3.6, lad: 1 } }),
      tapia(8.3, 3.8, LAD, 'r1x1^1.1@6.7:n', { coro: 0xa39c90 }),
      lote(17, 8.8, LAD, 'r2.5x1.4^.9@10.4:n r2.5x1.4^.9@14.7:n', obra(2, 'w3.8x1.6^.7@10.4:n w3.8x1.6^.7@14.8:n'), { base: 2.9, lad: 1, zoc: [2.7, 0xb09a8c], losas: 0xb9b2a5, pret: .7, fondo: 9 }),
      tapia(18.6, 3, LAD, 'p1x2@17.8:c', { casa: { d: 5, h: 7.2, color: LAD, s: [17, 19.6], hondo: 7, baja: '', altas: ['v1.2x1@18.2:n', 'v1.2x1@18.2:n'], base: 2.8, lad: 1 } }),
      tapia(28, 2.5, 0xbcae9e, 'p1x1.9@24.2:t', { rota: [[19, 27.6, .3, 2.3, 18]], casa: asoma(22.6, 26, 4.6, 'v1x.8^3.3@24.4:n', { cub: ['agua', .8, 0xb0a298] }) }),
      lote(36.2, 3.1, 0xdcbfa8, 'r2.3x1.3^.8@30.3:n p1x2.1@33:c r1.3x1.2^.9@34.8:n', null, { zoc: [.5, 0xa39c90], cub: ['teja', .6, 0xbca898, .4], fondo: 7, casa: { d: 9, h: 6.4, color: LAD, s: [28.4, 32], hondo: 6, baja: '', altas: 'v1.3x1.1@30:n', base: 3.4, lad: 1 } }),
      tapia(39, 2.7, crema, 'g2.6x2.2@37.5:o'),
      tapia(48.4, 2.7, 0xe0d2ae, 'p1.1x2@43.6:r', { coro: 0xc79a84, casa: asoma(40, 47, 3.7, '', { d: 6 }) }),
      tapia(50.8, 2.7, 0xe0d2ae, 'g2.2x2.5@49.7:r', { coro: 0xc79a84 }),
    ]),
    borde(norte, '399.08,472.9', [
      lote(12, 8.3, 0xd58c3c, 'r2.9x1.5^.4@3.9:n p1.5x2.5@9.2:y', 'v2.3x1.6^1.2@3.8:b v2.2x1.6^1.2@7.4:b', { base: 3, pret: .8, fondo: 9, pinta: [[2.5, 5, 3, 4.1, 0xece6da], [6.2, 8.6, 3, 4.1, 0xece6da], [0, 12, 0, .3, 0x8f8a86]] }),
      lote(22, 8.8, 0xe9e7e2, 'e1.5x2.5^.3@13.6:n p1.6x2.6@15.6:r e3.5x2.6^.3@18:n', 'e3.4x2.2^1.6@14.2:n e4x2.4^1.6@19.4:n', { base: 3.4, vu: .9, pret: .5, fondo: 10, zoc: [.3, 0x9a9794], pinta: [[12.1, 16, 3.5, 4.9, 0xb9b8b4]] }),
      lote(29.2, 7.5, LAD, 'p1.2x2.4@24:y r3x1.7^.6@26.8:y', 'v.8x1.6@22.8:m f3.6x1.7^.9@26.4:n', { base: 2.9, lad: 1, zoc: [.9, 0x9b958a], cub: ['agua', .4, 0x8a6a56, .5] }),
      lote(34, 7.3, LAD, 'r2.5x1.6^.6@30.8:r p1.2x2.4@33:y', 'f3.7x1.5^.9@31.6:b', { base: 2.9, lad: 1, zoc: [.5, 0x9b958a], cub: ['agua', .4, 0x8a6a56, .5] }),
      lote(38.4, 7.2, LAD, 'r1.6x1.5^.7@35:y r1.1x1.6^.7@37.4:y', 'v1.7x1.3@35.2:n v1.5x1.5@37.4:n', { base: 2.9, lad: 1, pret: .5 }),
    ]),
    // Tras el cruce siguiente, visto de lejos.
    borde(sur, '406.62,486', serie(0, 'm8.5an b18lk d27.5cn m36gn t43ln b51.9bn')),
    borde(norte, '459.46,489.12', [
      lote(20, 6.6, 0xc9b894, 'v1.2x1@3:n p1x2.1@6:m a2.4x2.3@10:n p1x2.1@14:m', null, { cub: ['agua', .6, 0xb0613c, .8], fondo: 9 }),
      ...serie(20, 'm27lk'),
      tapia(38.6, 2.4, LAD, '', { casa: asoma(28, 37, 4.2, '') }),
      lote(51.9, 5.2, 0xcdbb98, 'r1.4x.9^1@44.6:n p.9x1.9@49.6:m', 'v1.3x.9@40.4:b v1.3x.9@42.6:b v1.2x.9@46.6:b v1.5x.9@50.2:b', { base: 2.8, bandas: [[4.9, .16, 0xd9ccb0, .06]], pret: .4, fondo: 9 }),
    ]),
  ),

  ...calle('RODRÍGUEZ', '', '',
    borde(norte, '385.59,523.97', [
      tapia(9.4, 2.8, 0xb08a70, '', { rota: [[.6, 5, .3, 2.5, 5], [6, 9, .4, 2.6, 3]], casa: asoma(4, 9, 3.9, 'v1x.8^2.9*2:n', { d: 7 }) }),
      tapia(12, 2.7, gris, 'g2.5x2.4@10.6:n'),
      lote(18.6, 3, 0xe9e5dc, 'g1.8x2@15.4:n g2.2x2@17.4:n', null, { zoc: [.3, guinda], cub: ['teja', .5, 0xb8806a, .3], fondo: 6 }),
      lote(22.4, 3, 0xe9e5dc, 'p.8x1.9@19.8:n r.9x.8^1.1@21.2:n', null, { zoc: [.3, guinda], fondo: 6, pret: .2 }),
      tapia(25, 2.8, gris, 'g2.3x2.2@23.6:n'),
      tapia(28.4, 2.7, 0xa8907a, 'm.9x1.9@25.6:c m.9x1.9@27.4:c', { casa: asoma(24, 28, 4.2, 'v1x.8^2.9@26:n', { d: 8 }) }),
      lote(34.8, 3, 0xb5ab98, 'r2x1.1^.9@29.6:y', null, { cub: ['agua', .4, 0xa9a299], fondo: 6 }),
      tapia(39, 2.6, gris, 'g1.6x2.2@35.8:r g2.4x2.2@37.8:r'),
      lote(50.8, 5.6, 0xcdb995, 'r1x1@41:n r.8x1.1@45.4:n r1.3x1.1@47.4:n p.9x2@49.6:c', 'v1.4x1@41.2:b v.6x1.2@43.4:n v.6x1.2@44.2:n v1.6x1.1@47.6:a', { base: 2.5, vu: .7, zoc: [.6, 0xb3a68e], cub: ['agua', .9, 0xb0a298, .5], fondo: 9 }),
    ]),
    borde(sur, '343.51,523.72', [
      tapia(5.5, 2.9, gris, '', { casa: asoma(1, 5, 3.8, '', { d: 6 }) }),
      tapia(9.2, 2.9, gris, 'g2.9x2.7@7.2:r'),
      lote(14.2, 3.1, 0xe3d6bc, 'r1.9x1.3^.9@11.2:n p.9x2@13.6:c', null, { zoc: [.9, 0x8a5c40], cub: ['teja', .5, 0xb9a89a, .35], fondo: 7 }),
      lote(18.7, 3.1, 0xe3d6bc, 'r2.3x1.3^.9@16.4:n', null, { zoc: [.9, 0x8a5c40], cub: ['teja', .5, 0xb9a89a, .35], fondo: 7 }),
      lote(23.9, 3.1, 0xb0a99c, 'r2.3x1.2^.9@21.2:b', null, { zoc: [.7, 0x968f84], cub: ['teja', .5, 0xb0a298, .35], fondo: 7 }),
      tapia(27.9, 2.1, LAD, 'g1.3x2.4@27.1:n', { casa: { d: 3.6, h: 3.1, color: LAD, s: [23.9, 27.9], hondo: 6, baja: 'v1.2x1@25.6:n' } }),
      tapia(34.4, 2, LAD, 'g.9x2.2@33.9:n', { casa: { d: 3.4, h: 3.4, color: LAD, s: [28.2, 34], hondo: 7, baja: 'v1.4x1^1.7@30:z p.9@32.4:c', cub: ['agua', .5, 0xb0a298] } }),
      tapia(40.3, 1.9, LAD, '', { casa: { d: 3, h: 3.2, color: LAD, s: [34.8, 39.6], hondo: 7, baja: 'v1.3x1^1.4@37:b', cub: ['agua', .5, 0xa9a299] } }),
    ]),
    borde(norte, '446.57,539.38', [
      tapia(19, 3.5, adobe, 'r1.8x.8^1.5@4:y r2.2x.8^1.5@8.6:y', { rota: [[1.6, 7, .3, 3.2, 6], [11, 18, .3, 3, 6]], casa: [asoma(2, 6.6, 4.9, ''), asoma(12, 16, 4.6, '')] }),
      tapia(25, 3.1, gris, 'g4.4x3@21.6:r', { pilas: [[19.4, .4, gris, .2], [24.7, .4, gris, .2]] }),
      tapia(34, 3.4, LAD, '', { casa: asoma(31.8, 34, 7.6, 'v1.1x.9^4@33:n v1.1x.9^6@33:n', { d: 3 }) }),
      tapia(38.4, 3.1, gris, 'g1.9x3@35.2:r g1.8x2.7@37.3:r'),
      tapia(52.6, 2.8, adobe, '', { rota: [[39, 47, .3, 2.6, 6]], casa: { d: .6, h: 7.8, color: LAD, s: [40, 51.6], hondo: 8, baja: '', altas: ['', 'v1.6x1.2@49.6:n'], base: 3.4, lad: 1 } }),
    ]),
    borde(este, '395.61,526.2', [
      lote(5, 5.2, 0xc6b490, 'p1.1x2@3.4:c', 'v1.2x.9@1.4:b v1.2x.9@3.4:b', { base: 2.7, bandas: [[4.9, .14, 0xd9ccb0, .06]], pret: .4 }),
      lote(9, 6.2, 0xa98a68, '', 'v1.2x1@7:n', { base: 3, pret: .8, lat: LAD }),
      tapia(12.8, 2.8, gris, 'g3.2x2.6@10.8:n'),
      tapia(17, 2.7, 0xa8907a, 'g3x2.4@15.2:r', { casa: asoma(13, 16.6, 4.8, '', { d: 6 }) }),
      tapia(20.2, 3.2, 0xb0a08c, 'p.9x1.9@18.6:r', { rota: [[17.2, 20, .4, 2.8, 5]] }),
      lote(27.4, 9.2, LAD, 'g2.4x2.2@22:o m1.2x2.1@24.8:y v1x1@26.4:b', obra(2, 'v2.4x1.6@21.8:m v2.2x1.6@25.4:m'), { base: 3, lad: 1, zoc: [2.8, gris], pret: .6, fondo: 9 }),
      tapia(41.7, 3.5, 0xa88c72, '', { rota: [[28, 41, .4, 3.2, 16]], casa: { d: .4, h: 5.4, color: LAD, s: [27.6, 33], hondo: 7, baja: '', cub: ['agua', 1.2, 0xa9a299] } }),
    ]),
    borde(norte, '460.11,550.36', [tapia(3.2, 2.8, adobe, '')]),
    borde(sur, '392.78,536.5', [
      tapia(14, 2.4, gris, ''),
      tapia(20.8, 2.6, LAD, 'g2.2x2.4@19.6:r'),
      lote(26.4, 8.6, LAD, 'g2x2.2@22:g r1x1@24:n p.9x2@25.6:m', obra(2, 'f4.4x1.7^.7@23.6:v'), { base: 2.9, lad: 1, vu: .5 }),
      lote(33, 6, 0xa9a196, 'r1.2x1@28:n p.9x2@30.4:m v1x1@32:b', 'v1.4x1.1@28.6:b v1.3x1.1@31.6:b', { base: 2.8 }),
      lote(48, 5.8, 0xe3e1da, 'v1.6x.7^1.4@36:n v1.4x.7^1.4@40:n v1.4x.7^1.4@44:n', 'f3.4x1.2@35.4:n f3.4x1.2@40:n v1.6x1.2@44.6:n', { base: 2.7, vu: .3, cub: ['chapa', .6, 0xa9a299], fondo: 9 }),
      lote(52.9, 5.6, 0x4a6fa8, 'g1.8x2.1@49.6:b v1.2x1@51.6:b', 'v1.3x1@50.4:b', { base: 2.7, pret: .5 }),
    ]),
  ),

  ...calle('LEÓN', '', '',
    borde(norte, '352.74,642.53', [
      lote(9, 9.4, LAD, 'r1.6x1.2^1@2:n p1x2.1@5.4:b k.9x.9^1.2@7.6:n', obra(2, 'w3.4x1.6^.7@2.4:m h2.6x.6^.4*1@6.8 h2.6x.6^1.5*1@6.8'), { base: 3, lad: 1, zoc: [2.8, 0xa9837a], losas: 0xc9a878, pret: .8, fondo: 10 }),
      tapia(14, 2.7, chapa, 'g1.6x2.6*3@9-14:z', { coro: 0x7a7672, casa: asoma(9.6, 13.6, 4, '', { d: 8 }) }),
      tapia(16, 2.8, LAD, 'g1.2x2.4@15:r'),
      lote(20.6, 3, 0xe3ddd0, 'r1.3x1@17.4:c p1x2@19.4:m', null, { cub: ['agua', .5, 0xb9b2a6], fondo: 6 }),
      lote(30.8, 2.9, 0xb0685a, 'v1.1x.9^1.1@22.2:v p1.2x1.9@24.2:r', null, { pinta: [[20.6, 30.8, .1, 2.8, 0xead2c6, 'ladrillo'], [20.6, 24.6, 1, 2.7, 0xe0d2cc]], cub: ['agua', .5, 0xc9c5bb], fondo: 6, casa: asoma(24, 29, 4.5, '', { cub: ['hastial', .8, 0xa98f72] }) }),
      lote(36.8, 3.3, 0xb09684, 'm1.3x1.9@32:n', null, { pinta: [[31, 36.6, .1, 3, 0xe6d2c4, 'ladrillo']], cub: ['agua', .4, 0xb9b2a6], fondo: 6, casa: asoma(33, 36.4, 4.6, '', { d: 6.4 }) }),
      tapia(40.5, 2.3, 0x4fa3a8, 'p.9x1.9@37.6:r', { pinta: [[37, 40, .1, .8, 0xb0685a]] }),
    ]),
    borde(sur, '305.08,663.91', [
      lote(8, 6.2, 0xaba69c, 'r1.4x1.1@1.8:r r1.7x1.3^.5@5.6:r', 'r1.7x1.1@2:b v2.6x1.3^1@5.6:b', { base: 2.9, pret: .3, cub: ['agua', .3, 0x8a5f49, .3], fondo: 8 }),
      lote(14.2, 3.4, 0xb8ab9b, 'r1.5x1.3^.7@10.2:r', null, { rota: [[8.4, 14, .8, 3.2, 14]], zoc: [.6, 0x8f887c], fondo: 6, casa: asoma(8.8, 13.8, 4.4, '', { d: 6.2 }) }),
      tapia(20.6, 2.6, gris, 'g4x2.5@17.8:r', { casa: { d: 4.6, h: 3.9, color: 0xe3e0d8, s: [15, 20], hondo: 6, cub: ['agua', .8, 0xb9b2a6], baja: '' } }),
      tapia(24, 3.3, cal, 'g3x3@22.4:r'),
      // Chalé blanco con molduras rosadas detrás de la tapia con balaustres.
      tapia(37, 2.8, 0xe6e2da, '', { coro: 0xc9707e, zoc: [.4, 0x8f887c], casa: { d: 3.6, h: 5.6, color: 0xe9e7e2, s: [24.6, 36.6], hondo: 8, baja: 'v1.2x1^1@27:b', altas: 'f3x1.4^.9@28.4:y f3.6x1.4^.9@32.6:y', base: 2.8, pinta: [[30.2, 31.2, .4, 5.6, 0xc9566a], [35.4, 36.4, .4, 5.6, 0xc9566a]], cub: ['hastial', .7, 0xc98f7c] } }),
      tapia(41.6, 2.9, cal, 'g2.2x2.8@38.6:r', { zoc: [.4, 0x8f887c] }),
    ]),
    borde(sur, '357.96,668.17', [
      lote(17.2, 11, 0xe9e6de, 'g2.6x2.4@1.6:n s2.4x2.6@9.8:t g2.6x2.4@13.6:y g1.6x2.4@16.2:y', obra(2, 'e2.4x2.2^.5@2.6:z e1.8x2.2^.5@7:z e3.6x2.2^.5@11.4:z e1.6x2.2^.5@14.6:z'), { base: 4.4, vu: .6, mold: 0xc9453a, bandas: [[4.5, .2, 0xc9453a, .1], [10.7, .24, 0xc9453a, .14]], pret: .5, lat: LAD, fondo: 12 }),
      tapia(24.8, 2.6, 0xa8907a, '', { rota: [[17.6, 24.4, .3, 2.3, 9]] }),
      tapia(29.2, 2.7, gris, 'g1.4x2.4@25.8:o g2.4x2.4@28:o'),
      tapia(39.6, 2.8, 0xb8b2a6, 'g2.6x2.4@38:r', { casa: asoma(34, 38, 6.4, 'v1.2x1^4.6@35:n v1.2x1^4.6@37:n', { d: 9 }) }),
      // Chalé de esquina con miradores y cubiertas de teja.
      tapia(54.6, 2.3, 0xe3dfd4, 'g2.2x2.2@40.8:r', { coro: 0xc9c2b4, casa: { d: 4, h: 7, color: 0xe3d9bf, s: [42.4, 53.8], hondo: 9, baja: 'v1.6x1.3@45:m v1.6x1.3@50.6:m', altas: 'w2.4x1.7@45.8:m w2.4x1.7@51:m v1.2x1.3@48.4:m', base: 3.2, cub: ['chapa', 1.4, 0xb0613c, .7] } }),
    ]),
    borde(este, '360.25,657.81', [tapia(7.1, 3.4, adobe, '')]),
    borde(norte, '413.73,671.98', [
      tapia(7, 3.6, adobe, ''),
      lote(13, 5.4, 0xa8836c, '', 'v1.6x1@10:n', { base: 3.6, lat: LAD }),
      lote(20.4, 12.4, LAD, 'c4x2.4@16.6:g', obra(3, 'f4.4x1.6^.8@16.4:n'), { base: 3.4, lad: 1, fondo: 11 }),
      tapia(25.2, 3.2, adobe, 'g3x2.8@23.4:r'),
      lote(38.4, 12.6, LAD, 'g2.8x2.6@27:n g1.4x2.6@29.4:n g2.6x2.6@32.4:r g2.6x2.6@36:r', obra(3, 'f3x1.7@27.4:n f3.2x1.7@32:n f3x1.7@36:n'), { base: 3.6, lad: 1, zoc: [3.4, 0xb5ab98], fondo: 11 }),
      lote(55.3, 9.6, 0xe9e7e0, 'v1.8x1.5@41:n p1x2.1@43:r g3x2.4@46:r v1.6x1.4@50:r', obra(2, 'w2.8x1.7@41.4:r w2.8x1.7@46:r w2.8x1.7@50.6:r'), { base: 3.6, vu: .3, zoc: [3.4, 0x2f5a4c], bandas: [[6.6, .3, 0x6fae94, .1], [9.4, .3, 0x6fae94, .1]], fondo: 10 }),
    ]),
  ),

  ...calle('1 DE NOVIEMBRE', '', '',
    borde(norte, '321.27,760.56', [
      lote(12, 3.2, 0xe6e0d6, 'r2.6x1.9^.5@7.6:n/m', null, { zoc: [.5, 0xb0564a], bandas: [[2.9, .1, 0xb0564a, .05]], mold: 0x4f8f86, cub: ['chapa', .6, 0xc3c0b8, .3], fondo: 7, casa: { d: 7.2, h: 3.9, color: 0xcdbb98, s: [3, 11], hondo: 6, cub: ['hastial', 1, 0xa9a299], baja: '' } }),
      lote(21, 3.2, 0xe6e0d6, 'r2.6x1.9^.5@17:n/m p1x2@20:c/m', null, { zoc: [.5, 0xb0564a], bandas: [[2.9, .1, 0xb0564a, .05]], mold: 0x4f8f86, cub: ['chapa', .6, 0xc3c0b8, .3], fondo: 7 }),
      tapia(38.4, 2.2, 0xa89a88, 'm1.3x1.9@28.4:c', { pinta: [[36, 38.4, .1, 2.1, 0xead2c6, 'ladrillo']], casa: { d: 3, h: 4.6, color: 0xcdbb9c, s: [25, 37], hondo: 8, baja: 'v1.3x.9^2.9@30.6:m v1.4x.9^2.9@34:m', cub: ['hastial', 1, 0xa87c5c] } }),
      tapia(40.7, 2.4, LAD, ''),
    ]),
    borde(sur, '280.05,786.33', [
      // Casa lila de pretil escalonado, la de los ladrillos aplantillados y la nave de repuestos.
      lote(12.4, 7.7, 0xa88aa6, 'r2.6x1.6^.7@5.4:b r2x1.6^.7@9.4:b', 'r3.6x1.8^.8@5:b v.7x2.3^.6@8.8:b v.7x2.3^.6@9.8:b', { base: 3.1, vu: .4, reja: 0xe9e6df, bandas: [[3.05, .16, 0xe9e6df, .1], [4, .06, 0xe9e6df, .05], [6.4, .06, 0xe9e6df, .05], [7.5, .3, 0xe9e6df, .14], [1.4, .06, 0xe9e6df, .05], [2.4, .06, 0xe9e6df, .05]], pinta: [[.6, 2, 3.7, 6, 0xe9e6df], [10.4, 12, 3.4, 5.8, 0xe9e6df]], gab: [[1.4, 2.8, .4, 0xe9e6df, .5], [4.4, 6.4, .5, 0xe9e6df, .5], [8.6, 10, .4, 0xe9e6df, .5]], pret: .5, fondo: 9, lat: LAD }),
      lote(17.6, 8.2, 0xe6b39c, 'd1.3x2.4@13.2:b p1x2@15.4:r', 'v.8x2.6^.5@13.9:m e2.6x2^1@15.9:m', { base: 3, vu: .5, ca: 0xd9c3a8, pinta: [[12.4, 17.6, 3.1, 8.1, 0xe3cdb2, 'piedra'], [12.4, 17.6, 2.4, 3, 0xd9703c]], pilas: [[14.45, .3, 0xb0604f, .16], [17.3, .35, 0xb0604f, .16]], gab: [[14, 16.4, .5, 0xe6cdb4, .5]], pret: .9, fondo: 9, lat: LAD }),
      lote(22, 6.6, 0xe6e4de, 'r2.2x1.2^.8@19.4:n', 'v2.1x1.1^1@19.4:n', { base: 3, pret: .7, zoc: [.4, 0xa9a49a], fondo: 9, lat: LAD }),
      lote(26.6, 6.6, 0xe6e4de, 'r2.1x1.1^1@23.6:n p.8x2@25.8:b', 'v2.1x1.1^1@23.6:n', { base: 3, pret: .7, zoc: [.4, 0xa9a49a], fondo: 9, lat: LAD, rot: [rotulo('RENTAL', 24.2, 2.95, 2.6, .6, 0x2f6fae, 0xf0ece0)] }),
      lote(33.6, 5.9, 0xe9e7e2, 'c2.6x2.4@28.4:n', 'v1.6x1@28:n v1.6x1@30.8:n', { base: 3, pret: .5, zoc: [.3, 0xa9a49a], fondo: 9, lat: LAD, rot: [rotulo('VOLVO', 28.4, 1.4, 1.7, .5, null, 0xe3e1da)], pinta: [[30.2, 32.6, .9, 2.4, 0xdad6cc]] }),
    ]),
    borde(sur, '324.04,792.77', [
      lote(19, 3.5, 0xcbd6c4, 'p.8x1.9@3.6:r p.8x1.9@6.4:n v.7x.7^1.2@8:n p1x1.9@12:t r1.3x.9@13.8:r p1.1x2@17.2:r', null, { fondo: 6, pret: .2, casa: asoma(4, 12, 4.6, '') }),
      lote(29.4, 3.6, 0xcdbf9f, 'r1.6x1@21:r r1.6x1@25:r p1x2@28:g', null, { fondo: 6, pret: .2 }),
      lote(34, 5.8, LAD, 'r1.6x1@31:b r1.2x1@33:b', 'v1.6x1.1@31:m v1.4x1.1@33:m', { base: 2.8, vu: .5, zoc: [2.6, gris], cub: ['chapa', .5, 0xa9a299], lat: LAD }),
      lote(42.6, 5.6, LAD, 'g1.2x2.2@37.2:r g4x2.6@40.2:r', 'f3x1.1@36:m v1.6x1.1@40.4:m', { base: 2.9, lad: 1, zoc: [2.7, 0xb0705c], cub: ['chapa', .5, 0xa9a299] }),
      tapia(44.8, 2.4, gris, 'g1.8x2.1@43.8:z'),
      lote(54.4, 6.4, 0xdcd3ba, 'r1.7x1@47:r c1.8x2.2@52.6:r', 'v1.7x1@47:n v1.6x1@52:n', { base: 2.9, bandas: [[3, .14, 0xe9e2cf, .1], [6.2, .16, 0xe9e2cf, .1]], pret: .5, fondo: 9 }),
    ]),
    borde(norte, '379.79,795.16', [
      tapia(8.8, 2.9, LAD, ''),
      tapia(11.4, 2.7, gris, 'g2.4x2.5@10:n', { casa: asoma(9, 11.4, 4, '') }),
      lote(24, 5.4, LAD, 'a1.4x1.9@13:v s2.2x1.3^.8@15.6:n d1.6x2.1@18:n s2.2x1.3^.8@20:n g2.4x2.4@22.6:r', 'v1.4x1@13:v v1.4x1@15.4:v v1.4x1@17.4:v v1.6x1@20:n v1.6x1@22.4:n', { base: 2.9, lad: 1, zoc: [2.7, 0x7fc08c], cub: ['agua', .4, 0xa9a299], fondo: 9 }),
      tapia(30, 2.9, gris, 'g2.4x2.5@25.4:r g2.8x2.3@28:b', { casa: asoma(24, 27.6, 5.2, '', { d: 1 }) }),
      lote(36.2, 3.1, 0xd98a2e, 'd1.4x2.2@33:n', null, { pinta: [[30.6, 32.2, 1, 2.3, 0x2c4f8f], [33.9, 36, .9, 2.4, 0x2c4f8f]], pret: .2, fondo: 6 }),
      lote(44, 5.6, 0xa9a196, 'c2x2.2@37.6:r g3.4x2.5@41:r', 'v1.8x1@42:n', { base: 3, lat: LAD, pinta: [[39, 43.8, 3.1, 5.5, 0xf3e3d8, 'ladrillo']] }),
      lote(54.6, 5.5, 0x8f9ba6, 'r1.8x1@46.4:n p1x2@51.6:r', 'v1.8x1@46.6:m f2.4x1@50.4:m', { base: 2.8, zoc: [1.6, 0x5a718a], rot: [rotulo('FARMACIA', 50, 3.05, 3.2, .5, null, 0xb23a30)], cub: ['chapa', .4, 0xa9a299], fondo: 9 }),
    ]),
    borde(este, '326.7,782.5', [
      lote(11.6, 10.4, 0xd9cfae, 'r2x1.2@3.4:n r2x1.4@7:n g2.4x2.6@10:n', obra(2, 'f5x2^.5@6.4:c'), { base: 3.2, vu: .8, cub: ['chapa', 1.2, 0xb0613c, .7], losas: 0xe9e4d2, fondo: 10 }),
      lote(23.4, 12, 0xe3dccb, 'r1.8x2.2^.3@13.6:n p1.3x2.3@16:m r1.8x2.2^.3@18.4:n m2.2x2.4@21.8:m', obra(3, 'w2.2x1.7@14:m v1.4x2.2^.2@16.2:m w2.2x1.7@18.4:m v1.6x1.5@21.8:m'), { base: 3, vu: .4, pinta: [[20.2, 23.4, 3, 11.8, 0xc9a884, 'piedra']], losas: 0xc9b496, lat: LAD, fondo: 11 }),
      lote(29.4, 5.8, LAD, 'r1.8x1@25:b', 'v1.6x1.2@25.4:b', { base: 2.8, lad: 1, zoc: [2.6, gris], cub: ['agua', 1.2, 0xb0826a] }),
      lote(36, 9, LAD, 'g2.4x2.2@28.8:r v1.4x1@34:b', obra(2, 'v1.5x1.5@31.8:b v1.5x1.5@34.4:b'), { base: 2.9, lad: 1, zoc: [2.7, gris] }),
      lote(48.2, 3.4, 0xe09a44, 'p.9x2@37.8:b p1.1x2.1@40.8:c r1.6x1.1@43:b r1.6x1.1@45.6:b', null, { pret: .2, fondo: 7, zoc: [.4, 0xb0a596] }),
      lote(60.4, 3.9, 0xb0263c, 'r1.8x1.1@49.8:b r1.8x1.1@53:b p1x2.1@55:c r1.8x1.1@57.4:b p1x2.1@59.4:m', null, { pret: .7, fondo: 7, bandas: [[3.25, .06, 0x8a1c2e, .05]] }),
      lote(77, 5.6, 0xd6b05a, 'r1.6x1@62.6:n g1x2@65.2:n g2.6x2.1@68.4:r p1.1x2@71.8:m r1.6x1@74.6:n', 'v1.6x1.1@62.6:b v1.2x1.1@65.2:b v1.4x1.1@68:b v1.2x1.1@71.8:b v1.6x1.1@74.6:b', { base: 2.8, bandas: [[2.75, .1, 0xe6dcc0, .06]], zoc: [.6, 0xb9a98c], fondo: 8 }),
      lote(92, 5.7, 0xd9c39c, 'r1.4x1@79:b p1x2@82:m g2.4x2.1@84.8:r p1x2@87.4:m r1.6x1@89.8:n', 'v1.6x1.2@78.8:b f3x1.1@84.6:b v1.5x1.2@88.8:b v1.3x1.2@91:b', { base: 2.8, zoc: [2.6, 0xb55a44], fondo: 8, cub: ['agua', .5, 0xb0a298] }),
      lote(110, 3.7, barro, 'r1.6x1@95.4:b p1x1.9@99:m p1.1x2@103.6:m p.9x1.9@106.4:m', null, { rota: [[92.6, 109, .4, 3.4, 12]], fondo: 7, zoc: [.7, 0x8f887c] }),
      tapia(118.5, 3.2, adobe, '', { rota: [[110.6, 117, .4, 2.8, 6]] }),
    ]),
    // Plazuela arbolada de la avenida, al fondo.
    borde(norte, '424.09,807.3', [tapia(30.1, .35, 0xb5ada0, '', { coro: 0x74904f })]),
    borde(este, '395.08,799.14', [tapia(24.3, .35, 0xb5ada0, '', { coro: 0x74904f })]),
    borde(este, '427.26,681.32', [tapia(17.4, .35, 0xb5ada0, '', { coro: 0x74904f })]),
    borde(sur, '392.21,809.34', serie(0, 'd9cn b18yk m26an t34.5ln b43bn d52.2sn')),
  ),

  ...calle('HERRERA', '', '',
    borde(norte, '288.48,885.14', [
      lote(6.4, 5.8, 0xe9e8e4, 'p1x2.1@1.8:n v.8x1.8^.5@3.6:n v.8x1.8^.5@5.6:n', 'v1.6x1.1@1.6:n v1.6x1.1@4.8:n', { base: 3, zoc: [.7, 0x1f1f22], pret: .4, fondo: 8 }),
      lote(13.2, 5.6, 0xe9e8e4, 'v.8x1.6^.7@7.4:n g2.6x2.2@11.4:n', 'v1.5x1.1@7.4:n v1.5x1.1@9.8:n v1.6x1.1@12:n', { base: 2.9, vu: .3, zoc: [.6, 0x1f1f22], pret: .3, fondo: 8 }),
      lote(18.2, 4.6, 0x968a7a, 'p1x2@14:m r1x.8^1.2@16.4:b', 'v1.4x.8@15.2:b', { base: 2.5, cub: ['agua', .6, 0xa9a299], fondo: 7 }),
      tapia(23, 2.7, gris, 'g2.8x2.3@20.2:r', { casa: { d: 3, h: 4.6, color: 0x968a7a, s: [18.4, 21], hondo: 6, cub: ['agua', .6, 0xa9a299], baja: '' } }),
      tapia(33.2, 2.8, LAD, '', { pilas: [[23.4, .3, gris, .06], [28.2, .3, gris, .06], [33, .3, gris, .06]], casa: asoma(26, 32, 3.8, '', { d: 8 }) }),
    ]),
    borde(este, '316.6,820.71', [
      lote(13, 6.2, 0xc6b8a2, 's1.7x1.2^.8@4:a p1.1x2.1@6:m v1.5x1.1@8.8:n r1.5x1.1@11.2:n', 'v1.6x1.1@4:n v1x1.1@6.2:n v1.5x1.1@8.8:n v1.5x1.1@11.2:n', { base: 2.9, zoc: [.7, 0xa39c90], bandas: [[2.9, .14, 0xb5a78f, .1], [5.9, .16, 0xb5a78f, .1]], pret: .4, fondo: 9 }),
      lote(28.9, 6.2, 0xe9e6de, 'm1.4x2.1@15.8:m m1.4x2.1@19.6:m v2x1.1@24:n p1x2.1@27.4:m', 'v1.6x1.1@16:m v1.6x1.1@19.6:m v1.8x1.1@24:n v.9x1.1@27.2:n', { base: 2.9, zoc: [.7, 0xd05a34], bandas: [[2.9, .14, 0x7f9aa0, .1], [5.4, .1, 0x7f9aa0, .08]], pret: .5, fondo: 9 }),
    ]),
    borde(sur, '255.76,887.74', [
      lote(8.4, 9.4, LAD, 'c2.6x2.4*2', obra(2, 'v1.7x1.2*3:n'), { base: 3.2, lad: 1, fondo: 10 }),
      lote(18.4, 6.4, 0xd9caa4, 'r1.5x1@11:n p.9x2@13.6:m r1.5x1@16.4:n', 'v1.6x1.1@11:b v1.6x1.1@15.4:b', { base: 2.9, vu: .7, pret: .4 }),
      lote(27.4, 4.2, 0xd2c5a8, 'p1x2.1@19.6:n v1.3x.9@22:n v1.3x.9@24.4:n p1x2.1@26.4:m', null, { pret: .3, fondo: 7 }),
      lote(37.2, 6.6, 0xe9e6dc, 'p1x2.1@29.6:n v1.2x1.2@31.4:n p1x2.1@33.4:n v1.2x1.2@35.6:n', 'v1.2x1@29.8:n v1.2x1@32.6:n v1.2x1@35.6:n', { base: 3.1, pret: .5, fondo: 8 }),
      lote(43.4, 8.4, LAD, 'a2.4x2.3@40:n p1x2.1@42.4:r', ['f4.8x1.3@40.4:n', 'v1.6x1.1@39:n v1.6x1.1@42:n'], { base: 3, lad: 1, vu: .5, zoc: [2.8, 0xb0a596], toldos: [[40, 3, 2.7, 0xb03330]] }),
      lote(48.4, 4.2, 0xcdc1a6, 'p1x2@44.4:r r1.2x1@46:n p1x2@47.6:r', null, { pret: .3, fondo: 6 }),
      lote(58, 4.2, 0xb8b1a4, 'g2.6x2.3@50.6:b p1x2@53.4:c p1x2@54.8:c p1x2@56:y v1.2x.9@57.3:b', null, { pret: .3, fondo: 6, casa: asoma(48.6, 53, 7, '', { d: 8 }) }),
      tapia(71.8, 2.3, adobe, 'p.8x1.7@64:m p.9x1.8@67.2:m', { rota: [[58.6, 71, .3, 2, 12]], casa: [asoma(59, 63, 3.4, '', { cub: ['agua', .8, 0xa9a299] }), asoma(68, 71.4, 3.8, '', { cub: ['hastial', .8, 0xa98f72] })] }),
      tapia(77.8, 2.8, 0xb5a48e, 'g2.9x2.3@73.4:r g1.4x2.2@76.8:r'),
      lote(93.2, 3.2, 0xb3a48f, 'p.9x1.9@82.6:m v1x.8@88:n', null, { rota: [[78.6, 92, .4, 2.8, 8]], pret: .3, fondo: 6 }),
    ]),
    borde(norte, '349.03,901.11', serie(0, 'd9.5sn b19gk t28ln m35cn b43.5bn d52cp')),
    // Acera norte tras el cruce: hasta los pinos, por la foto de la esquina.
    borde(norte, '462.97,929.67', [
      lote(9.2, 3.6, 0xeceae4, 'p1.1x2@4.4:r', null, { pinta: [[0, 9.2, .02, .5, 0x1f56a4], [0, 7, 2.5, 3.5, 0x1f56a4], [3.2, 5.6, 2.4, 3.36, 0xcdbd9e]], disco: [[2.4, 1.5, .5, 0x1f4f9a], [7.4, 1.6, .85, 0x1f4f9a]], rot: [rotulo('entel', 7.4, 1.6, 1.5, .5, null, 0xf0f0ec)], pret: .15, fondo: 7 }),
      lote(18.6, 3.7, 0xa3937c, 'p1x1.9@11.6:r r1.9x1.1^.9@16.4:n', null, { rota: [[9.6, 18.2, 2, 3.5, 12, 0xc3b8a8], [12.4, 15.2, .5, 2, 4, 0xc3b8a8]], zoc: [.5, 0x8d8274], pret: .15, fondo: 7 }),
      lote(31, 3.9, 0xcfc19c, 'r1.3x.8^1.1@20.1:n p1x1.9@22.1:r g1.9x2.1@24.9:r p1x1.9@28:r r1.2x.8^1.1@29.8:n', null, { zoc: [.5, 0xa39372], bandas: [[2.75, .12, 0xb9aa84, .08]], pret: .3, fondo: 7 }),
      tapia(34.3, 3, 0x35532a, 'g2.8x2.9@32.7:v', { coro: 0x35532a }),
      lote(42, 6, 0xaec7b8, 'v1.4x1@36.4:n g2.6x2.4@40:v', 'v1.9x1@36.4:m v1.9x1@40:m', { base: 3, cub: ['agua', .6, 0x47524f], fondo: 9 }),
      ...serie(42, 'm50an b57bn d67rn m77gn t85ln b94cn d101.7bp'),
    ]),
    // Acera sur: de la torre rosada a la esquina gris, por la misma foto; el resto, del satélite.
    borde(sur, '361.28,915.2', [
      ...serie(0, 'd8yr b20gn d29yk b38kk'),
      lote(48.4, 5.9, 0xe2ddd2, 'p1x2@39.4:r r1.3x.9@41.8:n p1x2@44:n g2.2x2.3@46.8:g', 'v1.3x.9@39.8:n v1.3x.9@42.8:n v1.3x.9@46.4:n', { base: 2.9, pret: .3, lat: LAD, fondo: 9 }),
      lote(57.7, 3.9, 0xe6dfd2, 'p1.2x1.9@50.4:r p.9x1.9@52.8:n r1.2x.9@55.2:n', null, { rot: [['', 50.4, 3, 1.3, .7, 0xb23a36, 0, .08]], pret: .3, fondo: 8, cub: ['agua', .9, 0x7a4f40] }),
      lote(63.4, 3.6, 0xd3cfc4, 'r.8x1@58.8:n r1.4x.9@60.8:n c1.1x1.8@62.7:g', null, { rota: [[58, 63, .2, 1.4, 4]], pret: .3, fondo: 7 }),
      lote(72.5, 15.4, 0xe4dfd6, 'r.6x1.4^.8@64.2:n d2.4x2.6@66.4:c r.6x1.4^.8@68.6:n r.6x1.4^.8@69.8:n p.9x2@71.6:c', ['v.7x1.9^.5@64.1:n v.7x1.9^.5@67.5:n f2x1.5^.8@71:n', ...obra(3, 'v.7x1.9^.5@64.1:n v.7x1.9^.5@67.5:n f1.7x1.8^.5@70.6:n')], { base: 3.6, ca: 0xdf928b, vu: .7, vid: [[64.7, 67, 3.7, 14.6, 0x4a525a, 2, 11, .25]], pinta: [[67.9, 69.8, 3.8, 6.3, 0xc9a98a]], bandas: [[15.1, .6, 0xe08f88, .45]], lat: LAD, fondo: 26, tq: [[70, 15.4, .8]] }),
      lote(80.2, 5.9, 0xd9d6cc, 'p1x2@73.6:r r1.4x.9@76.5:r p1x2@79.2:r', 'v1.7x1@74.6:r v1.7x1@77:r v1x1@79.2:r', { base: 3, pret: .4, lat: 0x9a846c, fondo: 12 }),
      lote(90, 3, 0xab9479, 'x1x.9@82:n p1x2@89.2:r', null, { rota: [[80.8, 89, .3, 2.8, 14]], cub: ['agua', .5, 0xb4bfb4], fondo: 7 }),
      lote(96.8, 5.2, 0xa8a398, 'r1.4x.9@92.2:n', 'v1.4x.9@92.2:m', { base: 2.7, zoc: [1, 0x86857f], pret: .2, fondo: 8 }),
    ]),
  ),

  // Calle que cruza Herrera al este: a la vuelta de la esquina de entel y de la gris.
  ...calle('CALLES INTERIORES DEL LÍMITE', '', '',
    borde(este, '381.9,846.95', [
      lote(16.6, 3.5, 0xe2e0d8, 'r1x.8^1@8.6:m r1.4x.8^1.1@10.8:m p.9x1.6@14:c', null, { pinta: [[8.4, 16.5, 1.7, 3.4, 0x8fb6d2], [1, 8.4, 2.5, 3.4, 0x8fb6d2]], zoc: [.5, 0x9a9488], pret: .15, fondo: 7 }),
      tapia(23.4, 2.9, 0xa89a86, 'p1x1.8@17.6:c h1x1.6^.8@19.8 h1x1.6^.8@21.6'),
      lote(26.8, 5.2, LAD, 'p1x1.9@24.6:r r1.2x1.3^.8@25.9:n', 'f2.8x1@25.1:m', { base: 3, lad: 1, fondo: 7 }),
      lote(38, 3.8, 0x9b8b74, 'p1.1x2@28.4:n r1.8x1.1^.9@30.8:b p.9x1.9@33:r r1.8x1.1^.9@36.4:b', null, { rota: [[27, 37.8, 2.2, 3.6, 12]], zoc: [.5, 0x8d8274], pret: .15, fondo: 7 }),
      lote(52.7, 3.8, 0xa3937c, 'p1.1x1.9@39.4:n r1.7x1.1^.9@42.4:b r1.7x1.1^.9@47.8:b r1.7x1.1^.9@51.4:b', null, { pinta: [[38.1, 40.7, .4, 3.4, 0xd6d2c8]], rota: [[41, 52.4, 1.8, 3.6, 14, 0xc3b8a8]], zoc: [.5, 0x8d8274], pret: .15, fondo: 7 }),
      lote(58.2, 3.6, 0xeceae4, 'p1x2@57:r', null, { pinta: [[52.8, 58.1, .02, .5, 0x1f56a4], [52.8, 58.1, 2.3, 3.5, 0x1f56a4], [56.2, 57.9, 2.2, 3.36, 0xcdbd9e]], disco: [[55, 1.4, .8, 0x1f4f9a]], rot: [rotulo('entel', 55, 1.4, 1.4, .5, null, 0xf0f0ec)], pret: .15, fondo: 7 }),
    ]),
    borde(este, '340.71,983.26', [
      lote(9.7, 5.4, 0xa8a398, 'p.9x1.9@1.4:n r1.4x.8@3.6:n r1.4x.8@6.6:n p1x1.9@9:n', 'v.9x.9@1.2:m v1.4x.9@3.6:m v1.3x.8@7.6:m', { base: 2.7, zoc: [1, 0x86857f], pret: .5, rot: [['', 8.8, 3.6, .6, .9, 0xe6e4dc, 0, .4]], fondo: 7 }),
      lote(15.4, 5.3, 0xcf6b48, 'd1.5x2.1@11:c p.9x2.1@14.2:c', 'f2.1x1.1@11:g f2.1x1.1@13.7:g', { base: 2.9, pinta: [[9.8, 11.8, 2.1, 3.3, 0xc3c6c8]], bandas: [[2.75, .14, 0xe08a62, .06]], pret: .4, fondo: 9 }),
      lote(19.6, 8.6, 0x9d978b, 'f3.4x.35^2.75@17.5:n j2.1x2.3@17.4:n', 'f3.6x1.3^1.7@17.5:a', { base: 3.2, pinta: [[15.5, 19.5, 7.1, 8.5, 0xf3e3d8, 'ladrillo']], bandas: [[6.9, .22, 0xb8b2a4, .5]], varillas: 1, lat: LAD, fondo: 12 }),
      lote(26, 8.3, 0xd3bfa4, 'c2.4x2.1@21.2:n p1x2.1@24.2:n', ['v2x1.2@20.9:m v2.1x1.2@24.2:m', 'v2x1.2@20.9:m v2.3x1.2@24.4:m'], { base: 3.4, pinta: [[19.7, 25.9, 2.4, 3.6, 0xe9e8e4]], rot: [rotulo('aquí', 20.8, 3, 1.8, .8, null, 0x2a5fa8), rotulo('entel', 24.2, 3, 1.2, .5, 0x1f4f9a, 0xf0f0ec)], pret: .5, lat: LAD, fondo: 10, cub: ['agua', -.5, 0xc99b4a] }),
      lote(34.2, 5, 0x9cbc5e, 'g3.4x3@28.4:v g2x2.2@32.4:n', null, { pinta: [[26.1, 34.1, 3.2, 4.9, 0x52b2c2]], rot: [rotulo('CENTRO DE EQUIPAMIENTO|DE AUTOPARTES', 30.2, 4.45, 7.4, .8, null, 0xf0f0ec), rotulo('AEROPLAST', 30.6, 3.6, 2.6, .5, 0xe6e4dc, 0x2a5fa8)], casa: { d: 9, h: 7.4, hondo: 9, color: LAD, s: [28.6, 34], baja: '' }, fondo: 8 }),
      // Hotel de miradores con antepechos de molduras blancas.
      ...[[39.3, 11.8, 2, 36.8], [47.1, 14.4, 3, 43.2]].map(([fin, h, n, m]) => lote(fin, h, 0xc09a84, `c1.9x1.5^1@${m - .4}:a p1.2x2.2@${m + 1.7}:a`, ['f1.8x1.3@' + (m - 1.1) + ':a f1.8x1.3@' + (m + 1.2) + ':a', ...obra(n, `f4.2x1.7^1.1@${m}:a`)], { base: 3.2, vu: .6, zoc: [.5, 0xb59a80], pinta: Array.from({ length: n + 1 }, (_, i) => [m - 1.1, m + 1.1, 3.35 + i * (h - 3.5) / (n + 1), 3.8 + i * (h - 3.5) / (n + 1), 0xe9e2d8]), bandas: [[h - .1, .22, 0xe0d2c4, .15]], pret: .3, lat: LAD, fondo: 12 })),
      lote(53.3, 5.4, 0xd98a22, 'a2x2.1@49.8:n', 'v1.4x1@48.8:a v1.4x1@51.4:m', { base: 3.7, ca: LAD, rot: [rotulo('PANAMERICANA', 49.8, 3.1, 3.9, 1, 0x5a4a7c, 0xe8c25a)], cub: ['agua', .4, 0xa9a299], fondo: 8 }),
      lote(69.1, 4.5, 0xe6e4de, 'g1.2x2@54.6:r c1.7x2.2@59.6:g r1.4x1.1@64.2:r', null, { pinta: [[53.4, 69, 3, 4.4, 0x2a5597], [55.8, 61.8, 2.4, 3, 0x7fae54], [61.8, 69, .02, 3, 0x2a5597]], rot: [[55, 1.4], [59.6, 1.4], [63.4, 1.8]].map(([x, a]) => rotulo('tigo', x, 3.6, a, .7, null, 0xf0f0ec)), pret: .15, fondo: 8 }),
    ]),
  ),

  ...calle('TARAPACÁ', '', '',
    borde(este, '185.41,1122.29', [
      // Solar cercado con calaminas; dentro asoman una casita y sus cobertizos.
      tapia(12.7, 2.5, chapa, 'g3x2.45*4@.2-12.6', { carp: 0xb2b1aa, coro: 0x9b9b96, casa: [{ d: 6, h: 3.9, s: [.6, 3.4], hondo: 5, color: 0xc4bccb, lat: 0xa98f72, baja: '', altas: 'x1.2x.9@2:n', base: 2.6, cub: ['agua', .4, 0x9a8a80] }, { d: 12, h: 3.2, s: [6, 12.4], hondo: 6, color: 0xa98f72, baja: '', cub: ['agua', .9, 0x9d9184] }] }),
      tapia(13.5, 2.6, 0x6b4632, 'p.7x1.95@13.1:r'),
      tapia(17.8, 2.4, 0x84807a, 'g1.4x2.35*3@13.6-17.7:g', { coro: 0x6f6b66 }),
      lote(24, 4.1, 0xcfc8ba, 'c1.2x1.9@19.8:g', null, { bandas: [[2.75, .14, 0xb9b2a4, .08]], rota: [[22.4, 23.8, 2.9, 4, 5, 0x9b8468], [17.9, 18.8, 2.9, 4, 4, 0x9b8468]], med: [23], fondo: 7 }),
      tapia(27.6, 2.9, 0xb5ada0, 'g3.2x2.7@25.8:z'),
      tapia(31.1, 2.9, 0xb5ada0, 'g3.2x2.75@29.4:r'),
      lote(37.8, 4, 0x9c8c78, 'c1.3x1.9@32.4:r', null, { pinta: [[34.6, 36.4, .5, 2, 0xa8362e], [31.3, 34.4, .1, 1.1, 0x5a5048]], bandas: [[2.8, .12, 0x8a7a66, .06]], pret: .25, fondo: 7, casa: asoma(32, 37.4, 5.2, '', { d: 9 }) }),
      lote(58.3, 6, 0x95856f, 'r1.2x.8@39.8:n p1x2@41.6:b r1.2x.8@44:n r1.2x.8@46.6:n g2.4x2.4@49.2:n r1.2x.8@52:n p1x2@54.2:m r1.2x.8@56.6:n', 'v1.15x.8^1*7:m', { base: 2.8, pret: 1.2, zoc: [.4, 0x7f8078], lat: 0x9b8468, fondo: 9, cub: ['agua', .5, 0xa56a50] }),
      tapia(61.2, 2.8, 0xb5b0a4, 'g2.4x2.4@59.7:r', { coro: 0xc9c4b8 }),
      tapia(73.5, 2.6, 0x9b968c, '', { bandas: [[2.5, .1, 0x7a4a40, .08]], casa: asoma(63, 69, 3.4, '', { d: 8 }) }),
      // Centro de salud amarillo, con su ala de tres plantas al fondo del patio.
      tapia(77.4, 2.5, 0x9b968c, 'g3.6x2.35@75.5:r', { casa: { d: 9, h: 8, s: [73.6, 77.4], hondo: 14, color: 0xe3d8ae, lat: 0xe3d8ae, baja: '', altas: obra(2, 'v1.6x1.1@75.4:n'), base: 2.7, cub: ['agua', .5, 0x8a7a58] } }),
      lote(88.7, 6.9, 0xc99d45, 'p1.2x2.2@78.2:r r1.5x1.4@83.8:n r1.6x1.5@86:n', 'f1.7x1.2^.5@80.4:n f1.8x1.5^.5@83:n f1.7x1.6^.5@86:n v1.2x1.6^.5@88:n', { base: 3.3, pilas: [[84.6, .3, 0x6a5a3c, .5], [87.2, .3, 0x6a5a3c, .5]], pinta: [[81.5, 81.95, 3.4, 6.3, 0xe8e2d2]], bandas: [[3.2, .2, 0xa8a27c, .1], [5.7, .2, 0xa8a27c, .1]], vu: .4, gab: [[83.4, 88.6, 1.2, 0x8a7a58, 9]], rot: [['', 79.8, 1.9, 1.5, 1.1, 0xe9ecec, 0, .1], rotulo('CENTRO DE SALUD|SAN FRANCISCO|DE ASÍS', 81.7, 1.9, 1.9, 1.2, 0xf0f0ee, 0xb3323a)], lat: 0xe3d8ae, fondo: 13 }),
      lote(103.1, 3.6, 0xd2c9b9, 'p.95x1.7@89.8:t p.95x1.8@92.4:t r.95x.75^1.2@95.8:n r.95x.75^1.2@98:n p.95x1.8@101:t', null, { zoc: [.6, 0x9d978c], bandas: [[2.55, .12, 0xbdb3a2, .08]], rota: [[91, 94.6, 2.7, 3.5, 7, 0x8f7c62], [95.4, 97, 2.7, 3.5, 4, 0x8f7c62], [98.8, 101.4, 2.7, 3.5, 6, 0x8f7c62]], pret: .1, fondo: 7 }),
      lote(113.4, 4.7, 0xe2dbce, 'g3x2.2@105.2:r g1.6x2@108.3:r g2.6x2.2@111.6:r', 'f2.6x1^.4@105.4:r f1.6x1^.4@108.4:r', { base: 2.8, bandas: [[2.9, .12, 0x9c3f38, .06], [4.55, .16, 0x3a3432, .16]], pret: .2, fondo: 8 }),
      // Esquina de adobe con el revoque verde gastado.
      lote(131.9, 3.9, 0x8fa694, 'p1x2@119.2:r r1x.7^1.1@121.8:n g1.2x1.9@129.6:n', null, { pinta: [[113.5, 131.8, 2.75, 3.85, 0xa8745c]], rota: [[114, 131, .5, 2.6, 16, 0x9a937c]], zoc: [.4, 0x8a7a68], disco: [[129.8, 2.45, .16, 0x3a62b0]], fondo: 7 }),
    ]),
  ),

  // Costado norte de esa manzana, frente a la plaza.
  ...calle('MONTESINOS', '', '',
    borde(sur, '223.53,993.42', [
      lote(8.4, 19.6, LAD, 'g2.6x2.6*2:g', ['h3.4x1.9@5.8 h1x1.9@1.8', 'f3.2x1.6@5.8:n v1x1.6@1.8:n', ...obra(3, 'h3.4x1.9@5.8 h1x1.9@1.8')], { base: 3.6, lad: 1, varillas: 1, lat: LAD, fondo: 14 }),
      tapia(17.9, 3.6, 0xb3a795, 'p.9x1.9@11.4:r p.9x1.9@15.6:r', { coro: 0x9c7a68 }),
      // Edificio de fachada pintada: tres cristaleras bajo un gran arco y remate escalonado.
      lote(28.6, 20.4, 0xe9e2d6, 'g2.4x3@19.4:c t3.8x2.7@23.2:y g2.4x3@27:c', ['v2.6x1.5^8.8@19.4:m v1.6x1.3^8.8@21.4:m v1.6x1.3^8.8@25:m v2.6x1.5^8.8@27.1:m'], {
        base: 4.2, pret: 1, pinta: [[18.5, 28, 4.9, 11.9, 0x8e8f74], [21.6, 25, 12.6, 18, 0x8e8f74], [18.2, 21, 15, 15.7, 0xdf928b], [25.6, 28.3, 15, 15.7, 0xdf928b], [18.3, 20.8, 16.2, 17.7, 0x3f4a4c], [25.7, 28.2, 16.2, 17.7, 0x3f4a4c]],
        vid: [[19, 21.7, 5.6, 11.2, 0x3a4648, 4, 6], [22.3, 24.3, 5.6, 11.4, 0x3a4648, 2, 6], [24.9, 27.6, 5.6, 11.2, 0x3a4648, 4, 6], [22.2, 24.4, 13, 17.6, 0x3a4648, 2, 5]],
        bandas: [[4.3, .5, 0xd2472e, .3], [18.6, .2, 0xe0705c, .16], [20.2, .3, 0xe0705c, .2]], gab: [[21, 25.6, 1, 0xe0705c, 1, 0xe9e2d6]], lat: LAD, fondo: 22 }),
      lote(38, 6.6, 0xb9c3ae, 'p1.1x2@30:n p1x1.9@33.4:r p1x2@36.4:c', 'v.8x1.2@30:m f2x1.3@33.2:b v.8x1.2@36.2:m', { base: 3.1, pinta: [[31.6, 34.8, .02, 3, 0x5a8468], [31.6, 34.8, 3.1, 5.2, 0xd9b9b0], [31.6, 34.8, 5.2, 6.4, 0x5a8468]], pret: .4, fondo: 9 }),
      lote(51.5, 3.8, 0xaaa094, 'r1.1x.8@39.9:n p1.1x1.9@42:n r1.1x.8@44.8:n j1.5x2@46.6:n p1.2x2.1@50.3:c', null, { bandas: [[3.6, .14, 0x9c7a68, .1]], zoc: [.4, 0x8f887c], fondo: 7 }),
      lote(62.9, 3.9, 0xa39a8c, 'p.8x1.8@52.6:r p1.1x1.9@54.9:n p1.1x1.9@59.8:z', null, { zoc: [.7, 0x958c80], fondo: 7 }),
      lote(74.8, 6, 0xefeeea, 'p1.1x1.9@66.2:n p1.1x1.9@72.4:n', 'v1.9x1.2@66.6:c v1.9x1.2@72:c', { base: 3, zoc: [.4, 0x8d8a86], rot: [66.4, 72.2].map((x) => rotulo('TORNERÍA', x, 2.6, 1.8, .4, null, 0xb23a30)), rota: [[73.6, 74.7, 4, 5.8, 4, 0x9b8468]], lat: 0x9b8468, fondo: 9 }),
      tapia(77, 2.8, 0x8a5a52, 'g2x2.6@76:o'),
      tapia(90.9, 2.5, chapa, 'g3.4x2.45*4@77.1-90.8', { carp: 0xaaa9a3, coro: 0x9b9b96, casa: [asoma(78, 84, 3.6, '', { d: 8, color: 0xa98f72 })] }),
    ]),
  ),

  ...calle('TEJERINA', '', '',
    borde(este, '233.88,958.77', [
      lote(6, 3.1, 0xb3a48f, 'r1.3x.9@2.4:n p.9x1.9@4.6:m', null, { rota: [[.6, 5.4, .4, 2.8, 5]], pret: .2, fondo: 6 }),
      lote(14, 3.1, adobe, 'r1x.8^1.2@7.4:n p.9x1.9@9:r r1x.8^1.2@10.8:n r1x.8^1.2@13:n', null, { zoc: [.5, 0x8f887c], pret: .2, fondo: 6 }),
      tapia(22, 2.6, 0x9c5a4c, 'p.9x1.9@20.4:r', { coro: 0x8a4a3e }),
      tapia(27.6, 2.7, 0xa89c8a, 'g2.6x2.4@23.4:r p1x2@26.4:r', { casa: asoma(24, 27, 6.2, '', { color: cal, d: 6 }) }),
      tapia(30, 3.5, gris, 'g2x3.3@28.8:n'),
      tapia(34, 3.6, gris, 'p.9x1.9@31:r g1.9x3.3@32.9:n'),
      lote(46, 8, 0xb5ab98, 'g2.8x2.6@36:n p1.2x2.4@38.6:n g2.8x2.6@42:n g1.8x2.6@45:n', obra(2, 'v2.4x1@36.2:r v2.4x1@43.6:r'), { base: 3.2, vu: .5, zoc: [3, 0x34332f], losas: 0x8a4a3e, vid: [[38.4, 40.8, 3.3, 7.8, 0x2f3438, 2, 6, .5]], lat: LAD, fondo: 10 }),
      lote(57.6, 4.6, 0xd9a03c, 'r1.4x1.1@47.6:n g3x2.1@50:n r1.4x1.1@53:n g2.6x2.1@55.8:n', 'v1.6x.9@47.6:a v2x.9@50.6:a v1.6x.9@53.4:a v1.6x.9@56:a', { base: 2.5, vu: .4, bandas: [[2.55, .16, 0xb0603a, .1], [4.5, .16, 0xb0603a, .1]], lat: LAD, fondo: 9 }),
      // Salón de arcos blancos y molduras rojas, todavía con la cerca de obra.
      lote(74.3, 11.6, 0xece8e2, 'g2.2x2.4*6:z', obra(3, 'v1.8x1.5@59.4:n/m v1.8x1.5@63:n/m v1.8x1.5@67:n/m v1.8x1.5@71:n/m'), { base: 3.2, mold: 0xb8343a, zoc: [3, 0x8a8070], bandas: [[3.2, .3, 0xb8343a, .16], [5.95, .16, 0xb8343a, .1], [8.7, .16, 0xb8343a, .1], [11.3, .34, 0xb8343a, .2]], gab: [[61.4, 65, 1.3, 0xb8343a, .6], [68, 72.6, 1.3, 0xb8343a, .6]], lat: LAD, fondo: 12, pret: .4 }),
    ]),
  ),

  // Calles interiores de las que sólo asoma la esquina, con el resto a la vista desde el cruce.
  ...calle('CALLES INTERIORES DEL LÍMITE', '', '',
    borde(este, '420.3,431.37', [
      tapia(13, 3.3, 0xc9bfae, '', { rota: [[2, 12, .4, 3, 6]] }),
      tapia(18.2, 2.8, LAD, 'g3x2.4@16.4:r'),
      lote(25.4, 9, LAD, 'r2.4x1.8^.6@20.4:r r2x1.8^.6@23.4:r', obra(2, 'f5.4x1.8^.6@21.8:m'), { base: 3, lad: 1, vu: .6, losas: 0xc9b496, fondo: 10 }),
      lote(34.4, 7.6, 0xd2b878, 'r2.2x1.6^.8@27.6:r r2.4x1.6^.8@31.6:r', 'v3x1.6@27.8:r v3x1.6@32:r', { base: 3.2, vu: .5, lat: LAD, pret: .8, fondo: 9 }),
      tapia(39.2, 2.8, LAD, 'g3x2.5@37.4:r'),
      tapia(45, 3.4, 0xd6cfc0, ''),
      lote(57.4, 9.4, 0x6f9fc0, 'g2x2.6@46.4:a r2.4x1.8^.6@49:b p1.4x2.6@51.6:b r1.8x1.8^.6@55:b', obra(2, 'v1.8x1.3@46.6:b v1.8x1.5@49.6:b v2.4x2^.2@55:b'), { base: 3.2, vu: .5, bal: [[52.4, 57.2, 3.2, cal, .9], [52.4, 57.2, 6.2, cal, .9]], reja: 0xf0ede6, bandas: [[3.1, .16, cal, .1], [6.1, .16, cal, .1]], lat: LAD, fondo: 10 }),
      lote(68.4, 9.2, 0xe3dfd6, 'g3x2.4@60:r g3x2.4@64.4:r p1x2@67.4:r', obra(2, 'f4.6x1.6@60.2:n f4.4x1.6@65.4:n'), { base: 3, vu: .7, zoc: [2.8, 0x4a3f3a], bal: [[57.6, 68.2, 6, cal, .8]], reja: 0xf0ede6, fondo: 10, lat: LAD }),
      lote(80, 5.6, 0xd8a05a, 'g3.4x2.2@71:r m2.2x2.1@75:y r2x1@78:r', 'v1.8x1.2@70.4:r v1.8x1.2@73.6:n v3x1.2@77.4:r', { base: 2.6, vu: .4, bandas: [[2.6, .2, 0xc06a4a, .1]], fondo: 8, cub: ['agua', .5, 0xa9a299] }),
      lote(92, 5.4, 0xc9c4b8, 'g2.6x2.2@82:r p.9x2@84.8:n v1.6x1@87.4:n r1.4x1@90:n', 'v1.8x1@82:n v1.6x1@85.4:n v1.6x1@88.6:n', { base: 2.6, cub: ['agua', .5, 0xa9a299], fondo: 8 }),
      lote(107.1, 5.7, 0xd6cfbd, 'v1.4x1@94:n g2.2x2.2@97:r p1x2@99.4:m g2.6x2.2@103:n', 'v1.6x1@94:n v1.6x1@97.4:n v1.6x1@101:n v1.6x1@104.6:n', { base: 2.7, fondo: 8, pret: .4 }),
    ]),
    borde(oeste, '345.17,675.11', [
      tapia(7, 2.1, 0xb08a78, '', { rota: [[.6, 6.6, .3, 1.8, 6]], casa: { d: 4, h: 3.6, color: 0xc9c2a8, s: [1, 5], hondo: 6, baja: 'v1.6x1^1.8@3:n' } }),
      tapia(14, 1.9, 0xdedad0, '', { casa: { d: 3, h: 3, color: crema, s: [8, 13.4], hondo: 7, cub: ['chapa', .8, 0xb9b2a6], baja: 'v1.2x.8^1.4@10.6:n' } }),
      tapia(18.6, 2.3, gris, 'g4x2.2@16.4:r'),
      antejardin(29.8, 1.6, 0xb08a78, 'g1.2x2@19.6:b p1x1.9@27.8:v', { d: 2.6, color: 0xd6c8ae, h: 2.9, baja: 'v1.6x1@22.6:n v1.4x1@25.4:n', cub: ['teja', .8, 0xb9a89a] }, { verja: 0 }),
      antejardin(43, 1.4, gris, 'g2x1.5@34:b g1.6x1.5@41.6:b', { d: 3, color: 0xcfc8b8, h: 2.9, baja: 'v1.6x1@32:n p@35.6:m v1.6x1@39:n', cub: ['teja', .8, 0xb0a298] }, { verja: [1.7, 0xe6e4dc] }),
      lote(47, 2.7, 0xd9cfc0, 'g2.4x2@45:r', null, { cub: ['teja', .7, 0xb9a89a], fondo: 7 }),
      lote(56, 3, 0xe6e1d6, 'p1x2@48.4:n r1.4x1@50.6:r m1.8x2@53.6:o', null, { zoc: [.4, 0xb0564a], cub: ['chapa', .9, 0xc3c0b8], fondo: 7 }),
      antejardin(65, 1.4, 0xb5b39a, 'g1.2x1.6@58.6:b g3x2.1@63.4:o', { d: 3, color: 0xd6c08a, h: 3, baja: 'v1.6x1@57.6:n p@60:m', cub: ['teja', .8, 0xb9a89a] }, { verja: [1.8, 0xe6e4dc] }),
      lote(72.6, 7.4, 0xc9bfa4, 'g2.8x2.3@67:o g2.8x2.3@70.4:o', 'v2.2x1.4@67.2:n v2.2x1.4@70.4:n', { base: 2.9, vu: .8, pret: .8, lat: LAD, fondo: 8 }),
      tapia(82.4, 2, 0xb5ab9c, 'p1x1.9@80:r', { casa: asoma(74, 81, 3.8, 'v1.2x.9^2.2*2:n') }),
      lote(88.7, 5.6, 0xaba69c, 'v1x.9@84:r v1x.9@87:r', 'v1x.9@84:b v1.4x.9@86.8:b', { base: 2.8, cub: ['agua', .4, 0xa9a299], fondo: 7 }),
    ]),
  ),

  // Avenida Tacna, asomada entre las casas.
  ...calle('AV. TACNA', '', '',
    borde(este, '462.92,539.26', [
      lote(11, 4.6, cal, 'r1.8x.9@6:m p1x2@9:m', 'f2.2x1@6:n v1.4x1@9.4:n', { base: 2.4, vu: .4, zoc: [.6, 0x9c5a4c], pret: .3, fondo: 5 }),
      lote(17, 4.8, cal, 'r1.4x.9@12.4:n p1x2@15:m', 'v1.4x1@12.4:n v1x1.6^.2@14.2:n v1.3x1@16:n', { base: 2.4, zoc: [.6, 0x9c5a4c], pret: .5 }),
      ...serie(17, 'm24gn w42gn b54an m68an w98an'),
    ]),
  ),

  // Barrio al este de las casas en tira: sin panorámicas, sólo el satélite.
  ...calle('BARRIO DEL ESTE', '', '',
    borde(este, '460.38,-19.77', serie(0, 'd10.8sn')),
    borde(este, '446.34,110.78', serie(0, 'm15.5br b24lk m29gn w36.1an')),
    borde(este, '430.36,173.35', serie(0, 'b7gk w27an b36cn m42.5an b49zn d64.6gn')),
    borde(norte, '477.73,187.25', serie(0, 'd9gn m18lk b26cn d36bn b42zn w48.2an')),
    borde(sur, '429.38,184.56', serie(0, 'm8an w27an b33bn d39.5sr b47.3gn')),
    borde(sur, '456.48,76.1', serie(0, 'b8lk m18cn b32gn d44.5rr m52an')),
    borde(norte, '538.89,203.27', serie(0, 'd9.5ln b18cn w28an t37ln b45gn d53yy')),
    borde(sur, '484.85,199.79', serie(0, 'w10an b19ln d28gn m38an t46.5ln b53.1cn')),
    borde(sur, '517.02,90.9', corta(4.6, serie(0, 'b9.5cn d19ln m29an b39gk d49.5sn'))),
    borde(sur, '551.42,217.63', serie(0, 'd10ln m22an b31cn t40gn w54an b63ln d73yn m84gn b94bk t103ln w113an d120.9cn')),
  ),

  // Callejones que dan a León, 1 de Noviembre y Herrera. Nadie los ha
  // fotografiado por dentro: las bocas salen de las fotos de cada cruce y el resto,
  // patio a patio, de la ortofoto.
  ...calle('CALLEJONES DEL ESTE', '', '',
    borde(oeste, '331.61,520.59', [
      tapia(16, 2.6, gris, '', { rota: [[2, 14, .3, 2.2, 7]] }),
      tapia(34, 2.6, gris, 'g2.6x2.4@20:n p1@30:m', { casa: { d: 6.6, h: 15.6, color: LAD, s: [17, 33], hondo: 12, lat: 0xb07a62, lad: 1, baja: '', altas: obra(5, 'v1.3x1.2@19:n v1.3x1.2@24.6:n v1.3x1.2@31:n'), base: 3 } }),
      ...serie(34, 'd45.5sn m50gn d56lr b66gn w73an'),
      tapia(88, 3, LAD, 'g2.6x2.4@75:n', { pilas: [[73.4, .3, gris, .06], [78, .3, gris, .06], [83, .3, gris, .06], [87.6, .3, gris, .06]] }),
      ...serie(88, 'b94.5lo m102cn'),
      lote(110.9, 5.3, 0xb9c9a4, 'v1x1@104:n p.9@107:m', 'v1.2x1@104.6:n v1.2x1@108.6:n', { base: 2.8, cub: ['teja', .5, 0xb8806a, .3], fondo: 4 }),
    ]),
    borde(este, '313.91,630.98', [
      tapia(7, 1.9, LAD, '', { casa: { d: 1.6, h: 3.2, color: LAD, s: [1, 6.6], hondo: 5, baja: 'v1.2x1^1.6@4:b', cub: ['agua', .5, 0xa9a299] } }),
      ...serie(7, 'b17lk m21gn d39.5cn m43an d61bn m65ln b72zn'),
      ...serie(72, 'd84vn m90gn m95an d101.5cn'),
      lote(111.3, 9.4, LAD, 'g2.4x2.2@104.6:g v1x1@108.6:n', obra(2, 'v1.2x1@104:n w2.2x1.5@109:m'), { base: 3, lad: 1, fondo: 8 }),
    ]),
    borde(oeste, '292.88,660.51', [
      tapia(9, 2.7, 0xcf9f52, 'p1x2@6.6:n'),
      ...serie(9, 'b16cn d24.5cn b31zn m35bn'),
      tapia(52, 2.7, gris, 'g2.8x2.4@38:n g2.8x2.4@46:r p1@50:m', { casa: { d: 2.8, h: 13.6, color: LAD, s: [36, 51], hondo: 12, lat: 0xb07a62, lad: 1, baja: '', altas: obra(4, 'v1.6x1.2@38.4:n v1.6x1.2@43:n v1.6x1.2@48.6:n'), base: 3 } }),
      ...serie(52, 'd62cn m66gn d72sn'),
      tapia(89.1, 2.5, 0xcfc6ba, 'g3.4x2.3@75:n', { casa: { d: 3, h: 4.4, color: cal, s: [73, 87], hondo: 9, baja: '', cub: ['hastial', 1.2, 0xc3c0b8] } }),
    ]),
    borde(este, '282.09,749.66', [
      tapia(9, 2.9, cal, 'g2.4x2.4@5:r', { coro: 0xc9707e, zoc: [.4, 0x8f887c] }),
      ...serie(9, 'b16.5sk m21gn b28gn d37.5cn'),
      lote(47, 4.2, 0xb0a99c, 'g3x2.8@41:g p.9@45:m', null, { cub: ['agua', .8, 0xc7c25a], fondo: 9 }),
      ...serie(47, 'd56cn w65an b73br m77gn'),
      lote(88.8, 3.2, 0xe6e0d6, 'v1.4x1@80:n p1x2@83:m v1.4x1@86:n', null, { zoc: [.5, 0xb0564a], cub: ['chapa', .6, 0xc3c0b8, .3], fondo: 7 }),
    ]),
    borde(oeste, '260.4,781.04', [
      tapia(6, 2.5, 0xd0702f, '', { coro: teja }),
      ...serie(6, 'b14.5sr m20gn b27bn m31an d47cn b55gn'),
      ...serie(55, 'd63cn m70vn b77gk'),
      tapia(93.7, 2.4, 0xe3e0d8, 'g2.4x2.2@79:z g1.4x2.1@86:g', { casa: { d: 3.4, h: 3.6, color: cal, s: [78, 92], hondo: 8, cub: ['chapa', 1, 0xb9b2a6], baja: '' } }),
    ]),
    borde(este, '256.42,876.69', [
      lote(1.6, 5.9, 0xe9e7e2, '', null, { fondo: 6 }),
      tapia(12, 2.9, 0x3f78b4, '', { coro: 0xc9c2b4, disco: [[4, 1.3, .7, 0xd98fa0], [7, 1.6, .5, 0xe3c25a], [9.6, 1.2, .6, 0x7fb58c]], pinta: [[2, 11.6, .1, .7, 0x2c4f86]] }),
      ...serie(12, 'm17gn b25.5rk m28gn t49cn m53an b58gn t69cn b75gn m83cn'),
      lote(93.4, 5.6, 0xe9e8e4, 'g2.4x2.2@86:n v.8x1.6^.6@90.6:n', 'v1.5x1.1@86.4:n v1.5x1.1@90.6:n', { base: 2.9, zoc: [.6, 0x1f1f22], pret: .3, fondo: 8 }),
    ]),
  ),

  // Costados orientales de las últimas manzanas del paseo, que dan a la calle del límite.
  ...calle('CALLE DEL LÍMITE OESTE', '', '',
    borde(oeste, '374.05,373.43', [
      tapia(8, 3.5, 0xcfccc4, '', { casa: { d: 3, h: 5, color: 0xe6e4dc, s: [1.4, 7.6], hondo: 7, baja: '', altas: 'v1.6x1@3.4:n v1x1@6:n', base: 2.9, cub: ['agua', .7, 0xb8806a] } }),
      tapia(12.4, 2.8, 0xb9b2a5, 'g3.6x2.4@10.2:r', { coro: 0xc79a84, casa: { d: 4, h: 4.4, color: 0xe6e4dc, s: [8, 12.4], hondo: 6, cub: ['agua', .8, 0xb8806a], baja: '' } }),
      antejardin(20.4, 1.5, 0xcdbf9f, 'g2.2x2.3@19.2:r', { d: 1.8, h: 6.6, color: 0xdccba8, baja: 'v1.4x1.4@14:r v1.4x1.4@16.6:r p1@19:m', altas: 'v1.5x1.2@14:b v1.5x1.2@16.6:b v1.5x1.2@19:b', base: 2.7, vu: .5, cub: null, pret: .8, lat: LAD, hondo: 8 }),
      tapia(27.4, 3.6, 0xb8503f, '', { coro: 0xa8443a }),
      tapia(29, 3.2, 0xb8503f, 'g1.4x2.9@28.2:n'),
      lote(35, 9.4, 0xe3cfc4, 'g3.4x2.6@31:c r1.8x1.4@34:n', obra(2, 'e2.6x2^.6@30.8:n f2.2x1.8^.7@34:n'), { base: 3, vu: .4, pinta: [[29.4, 32.4, 3.1, 3.6, 0xb0705c], [29, 35, 0, .8, 0xb98a80]], lat: LAD, pret: .5 }),
      lote(38.5, 9.6, LAD, 'g2.4x2.4@36.6:r', obra(2, ''), { base: 2.9, lad: 1, vid: [[35.1, 38.4, 3, 9.2, 0x6a5634, 3, 6, .5]] }),
    ]),
    borde(oeste, '360.01,420.46', [
      tapia(8.3, 3.8, 0xe3e1da, '', { zoc: [.8, 0x8a4038], coro: 0x5f9a80 }),
      antejardin(19, 2.2, 0x9c8a80, 'g3.8x2.6@17:n', { d: 2.4, h: 10.6, color: LAD, lad: 1, baja: 'v1.6x1.4*3:m', altas: obra(3, 'v1.6x1.4*4:m'), base: 2.8, cub: null, pilas: [[8.6, .4, 0xa8583f, .2], [11.2, .4, 0xa8583f, .2], [13.8, .4, 0xa8583f, .2], [16.4, .4, 0xa8583f, .2], [18.8, .4, 0xa8583f, .2]], losas: 0x7c8a68, hondo: 9 }, { verja: [2.3, 0x2e2d2e], pilas: [[8.7, .5, 0x2f4a9a, .1], [12, .5, 0x2f4a9a, .1], [14.8, .5, 0x2f4a9a, .1], [18.8, .5, 0x2f4a9a, .1]] }),
      antejardin(28.4, 1.2, 0xcdb98c, 'g3x1.6@25:g', { d: 2, h: 5.6, color: 0xd9b45c, baja: 'v2x1.2@21:c p1@24.4:m v1.6x1.2@26.8:n', altas: 'v2.6x1.3@21.2:b v1.6x1.2@24.6:b v1.5x1.2@27:b', base: 2.7, cub: null, pret: .4, lat: LAD, hondo: 8 }),
      lote(33.6, 6.4, 0xcf7f66, 'v2.4x.9^1.3@30.8:b', '', { base: 2.8, pret: 1.2, bandas: [[2.8, .3, 0xe6e2d8, .16]], lat: LAD }),
      lote(40.6, 8.4, 0xcf7f66, 'a1.4x2.3@34.6:b p1x2.1@38.6:r', 'v2.4x2.4^.9@35:b f2.4x2^1.1@38.6:b', { base: 2.8, pret: .5, bandas: [[2.8, .3, 0xe6e2d8, .16], [8.2, .2, 0xe6e2d8, .1]], zoc: [.4, 0xe6e2d8], lat: LAD }),
    ]),
    borde(oeste, '391.04,312.8', [
      lote(9.3, 10, LAD, 'v1x1@1.4:n p1x2.1@4:m g2.8x2.5@7.6:r', obra(2, 'v1.6x1.4@1.6:n f4x1.7^.8@6.4:n'), { base: 3, lad: 1, zoc: [2.8, 0xa9948a], losas: 0xb9a98c, fondo: 9 }),
      tapia(15.6, 2.9, 0xb0a99a, '', { zoc: [.3, 0xa39c90] }),
      tapia(19, 2.4, 0xb0a08c, 'g3x2.2@17.3:r', { casa: asoma(15.8, 19, 5, '', { cub: ['agua', 1, 0xa9a299] }) }),
      antejardin(28.8, 2.5, 0xd0a79c, 'g1.4x2.2@22:r g4x2.3@26.4:r', { d: 3.4, h: 5.7, color: 0xd9cfb4, baja: '', altas: 'v1.2x1.1@20.4:b v1.2x1.1@22.4:b v1x1.1@25:b v1.4x1.1@27.4:b', base: 3, cub: null, pilas: [[19.8, .2, 0xe9e2cc, .1], [23.6, .2, 0xe9e2cc, .1], [28, .2, 0xe9e2cc, .1]], hondo: 8 }, { verja: 0 }),
      lote(39, 8.4, 0xc9684a, 'k1.4x.6^2.2@31:n k1.4x.6^2.2@34:n g1.6x2.3@37.4:r', 'f4x2.2^1.1@34:n f3x1.6^1.3@37.4:n', { base: 3.4, vu: .7, ca: 0xb5b1a8, zoc: [1.2, 0xd08a3e], lat: LAD, pret: .8, fondo: 9 }),
      plazoleta(52.4),
    ]),
  ),

  ...calle('LÍMITE SIN EDIFICAR', '', '', ...['336.4,511.24', '345.75,472.88', '347.19,472.03', '402.58,280.11', '403.43,281.57', '427.93,185.4',
    '348.47,665.32', '303.37,652.79', '298.43,649', '300.87,640.2', '306.56,639.49', '350.76,652.67'].map(abierta)),
]
