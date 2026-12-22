import { LAD } from './casas'
import { calle, lote, norte, rotulo, sur, tapia } from './lote'
import { puestos } from './serie'

// Avenida Villarroel al este de la terminal, con las panorámicas de julio de
// 2015. Las casas del lado sur quedan tras un carril de servicio ajardinado,
// unos trece metros más atrás de la línea del mapa; las del norte se leen a
// través de los jardines centrales.
const cal = 0xe6e2d8, jardin = 0x74904f, rojo = 0xb0564a
const fondoVial = (fin, casas, datos = {}) => tapia(fin, .5, rojo, '', { coro: jardin, casa: casas.map((c) => ({ d: 11.6, hondo: 10, ...c })), ...datos })

export const villarroel = calle('AV. VILLARROEL', 'RAIKA BACKOVIC', 'TEJERINA',
  norte('162.9,218.47', [
    // Edificio blanco y azul de la empresa de agua, retirado tras la verja.
    tapia(20.6, .9, 0xd9d5ca, 'r18x1.9^.7@11:n', { casa: [
      { d: 9, h: 17.6, color: 0xe6e3da, s: [3, 14.4], hondo: 20, lat: 0xdedad0, baja: 's3x3@6:n s3x3@10:n', altas: 'f3.6x1.6*2:n', n: 4, base: 4.4, vu: 1.4, losas: 0xefece3, pilas: [[3.4, .5, 0xe6e3da, .3], [8.6, .5, 0xe6e3da, .3]] },
      { d: 8.4, h: 18.6, color: 0x9a7a62, s: [14.4, 23], hondo: 18, altas: '', base: 5, vid: [[17.2, 20.2, 2, 17.4, 0x6a4a38, 2, 9, .1]], pilas: [[14.9, .7, 0x3f6fa0, .7], [16, .8, 0xe9e6dd, .7], [16.9, .5, 0x3f6fa0, .7], [20.6, .5, 0x3f6fa0, .7], [21.6, .8, 0xe9e6dd, .7], [22.6, .6, 0x3f6fa0, .7]], gab: [[17, 20.4, 1.2, 0x3f6fa0, 1]] },
    ] }),
    lote(35.4, 4.6, 0xe3e0d6, 'g3.4x2.6@29.4:n', null, { rot: [rotulo('AGUA ES VIDA', 25.6, 3.5, 5, .6, null, 0x3f8aa6), rotulo('¡CUÍDALA!', 32.6, 3.5, 3.4, .6, null, 0x3f8aa6)], fondo: 6, casa: { d: 8.4, h: 17.6, color: 0xe6e3da, s: [23, 35], hondo: 18, lat: 0xdedad0, altas: 'e5x1.7@26.6:c e3x1.7@33.4:c', n: 4, base: 4.4, losas: 0xefece3, pilas: [[29.4, .7, 0x3f6fa0, .7], [30.6, .8, 0x6a4a38, .6], [31.8, .6, 0x3f6fa0, .7], [34.7, .5, 0x3f6fa0, .3]], gab: [[29.2, 32, 1.2, 0x3f6fa0, 1]] } }),
    ...[47.4, 60, 70, 78.6].map((a, i) => tapia(a, 2.3, LAD, '', { coro: 0xd9d5ca, pilas: [1, 6.4].map((k) => [a - k, 1.9, 0xd9d5ca, .05]), zoc: [.4, 0x8fa9bd], ...(i < 3 && { casa: [
      { d: 7, h: 3.6, color: 0x9fa6a8, s: [38, 47.4], hondo: 14, cub: ['hastial', 1.8, 0x8a90a8] },
      { d: 7, h: 6.4, color: 0xe3e0d6, s: [48, 59], hondo: 8, baja: 'v3*2:n', altas: 'f4x1.6*2:n', base: 3.2, cub: ['agua', .8, 0xb0a89e], rot: [rotulo('SeLA-ORURO', 53.6, 3.4, 6.4, .9, 0xdfe6ea, 0x2f6f94, .1)] },
      { d: 9, h: 3.4, color: 0xd6d0c0, s: [60, 69.4], hondo: 7, baja: 'v2*2:n', cub: ['chapa', .8, 0xa9a299] }][i] }) })),
    ...puestos(78.6, 94.9, 2.8),
  ], { arboles: [45, 61, 64.6], postes: [40, 71] }),
  // Vuelta de los puestos hacia la calle lateral.
  norte('166.59,217.08', [lote(3.9, 2.9, 0x4f7a9c, 'c2.8x2.2@2:a', null, { cub: ['chapa', .4, 0xa9a299], fondo: 3 })], { sinEje: true }),
  norte('169.56,217.24', [lote(3, 2.9, 0xb5aea2, 'c2.2x2.2@1.5:v', null, { cub: ['chapa', .4, 0xa9a299], fondo: 3 })], { sinEje: true }),
  norte('223.8,234.67', [
    // Muro de ladrillo del esqueleto de hormigón (piezas.js).
    tapia(35, 1.75, 0xb0705a, '', { coro: 0x9c6a56 }),
    tapia(39.7, 1.9, 0xb0705a, 'g2.4x1.9@37.8:r'),
  ], { postes: [26] }),
  sur('185.43,258.55', [
    fondoVial(18.4, [{ d: 17, h: 10, color: LAD, s: [1, 18], baja: 'c2.4x2.6*4 p@9.4:n', altas: 'v2.2x1.5*4:n', n: 2, base: 3.4, lad: 1, vu: .7, zoc: [3, 0xb0a596] }]),
    fondoVial(30.4, [{ h: 12.6, color: cal, s: [18, 30], baja: 's3x2.6@21:n c2.6x2.6@25:g c2.6x2.6@28.4:g', altas: 'f3x1.6@23.8:c f3x1.6@28:c', n: 3, base: 3.6, vu: .7, vid: [[18.1, 21.6, 3.8, 12, 0x6f93a4, 3, 6, .1]], losas: 0xe9e6dd, bandas: [[12.2, .5, 0x8fb09a, .3]], lat: LAD }]),
    fondoVial(43, [{ h: 3.4, color: 0xb9ab95, s: [30.4, 36], altas: '', base: 2, hondo: 6 }, { h: 6.2, color: LAD, s: [36, 43], baja: 'g2.4@38:r p@41:m', altas: 'v1.4x1.1*2:n', base: 2.9, lad: 1 }]),
    fondoVial(52, [{ h: 4, color: 0x4a6f94, s: [43, 52], baja: 'a2.6@45:z a2.6@48.4:z p@51:n', hondo: 7, bandas: [[3.4, .5, 0x9c8f7c, .4]] }]),
    fondoVial(62.4, [{ h: 6, color: 0xb0a596, s: [52, 62.4], baja: 'a2.6@54.4:g a2.4@58:b c2@61:g', altas: 'h2.6x1.6*3', base: 3.2, lad: 1, zoc: [3, 0xa99f90], varillas: 1 }]),
    fondoVial(77, [{ h: 7.9, color: 0xe0d6bb, s: [63, 74], baja: 'g3.6x2.4@65.4:b c2@69.4:g c2@72.4:g', altas: 'v1.6x1.2@65.2:n v1.4x1.2@68.6:n v1.4x1.2@71.4:n', n: 2, base: 3, pilas: [63.2, 67, 70, 73.6].map((s) => [s, .4, 0xe9e5d8, .12]), lat: LAD }, { h: 3, color: 0xb9ab95, s: [74, 77], hondo: 4 }]),
    fondoVial(94.7, [{ h: 8, color: 0xe3e0d0, s: [77, 94.7], baja: 'r1.8x1.2@80.6:b p1.1@82.8:b r1.8x1.2@86.4:b g1.4x2.3@91.6:n', altas: 'v1.6x1.2@78.8:n v1.6x1.2@81.4:n k.6x.8@84.8:n k.6x.8@86:n v1.8x1.2@88:n v1.8x1.2@92:n', n: 2, base: 3.1, zoc: [3, 0x2f5a48], pilas: [77.3, 83.8, 90].map((s) => [s, .5, 0xe9e6dd, .1]), pinta: [[78, 83, 3.2, 4.2, 0x9fb394], [78, 83, 5.6, 6.5, 0x9fb394], [87, 89.2, 3.2, 4.2, 0x9fb394]], rot: [rotulo('FARMACIA', 92, 5.6, 2.8, .5, null, 0xc4574a), rotulo('FARMACIA', 92, 3.4, 2.8, .5, null, 0xc4574a)], lat: LAD }]),
  ], { arboles: [6, 13, 24, 48, 69], postes: [] }),
  sur('287.59,284.02', [
    fondoVial(9.6, [{ h: 13.4, color: LAD, s: [.6, 9.6], baja: 's3.4x2.6*2:n', altas: 'f3.4x1.6*2:n', n: 3, base: 3.4, lad: 1, vu: .8, zoc: [3.2, 0xa8463c], varillas: 1 }]),
    fondoVial(18, [{ h: 3, color: 0xb9ab95, s: [9.6, 18], baja: 'g2.6x2.4@14:r', hondo: 6 }]),
    fondoVial(27.6, [{ h: 9.4, color: 0xd6bd86, s: [18, 27.6], baja: 'g2.8x2.4@20.4:b c2.4@24.6:v', altas: 'f3.4x1.4*2:n', n: 2, base: 3, vu: .6, losas: 0xe3d6b4 }]),
    fondoVial(38.4, [{ h: 8.8, color: 0xe0c0b0, s: [27.6, 31], baja: 'g2.4x2.4@29.3:n', altas: 'v1.6x1.3:n', n: 2, base: 3 }, { h: 6.2, color: 0xd3cfc4, s: [31, 38.4], baja: 'c2.4@33:g c2.4@36:g', altas: 'v1.8x1.2*2:n', base: 3 }]),
    fondoVial(47, [{ h: 6.6, color: 0xd9b45c, s: [38.4, 47], baja: 'g2.6x2.4@40.4:m p@43:m v1.4x1.2@45.4:m', altas: 'v1.8x1.3*3:m', base: 3, vu: .4 }]),
    fondoVial(58, [{ h: 6, color: 0xc9bda5, s: [47, 53], baja: 'g2.4x2.3@49:g p@51.6:m', altas: 'v1.5x1.2*2:n', base: 2.9 }, { h: 3.4, color: cal, s: [53, 58], baja: 'v1.4@54.6 p@56.6', cub: ['chapa', .8, 0xa9a299] }]),
    fondoVial(68.4, [{ h: 8.6, color: LAD, s: [58.6, 66], baja: 'c2.4@60.6:g p@63:m', altas: 'v1.6x1.2*2:n', n: 2, base: 3, lad: 1, zoc: [2.8, 0xa99f90] }]),
    fondoVial(79, [{ h: 3.2, color: 0xd6c9a8, s: [68.4, 79], baja: 'v1.4@70.6 p@73 g2.4@76.6:r', cub: ['chapa', .8, 0xa9a299] }]),
    fondoVial(89.6, [{ h: 6.4, color: 0xc48a72, s: [79, 89.6], baja: 'g2.6@81.4:r p@84.4:m v1.6@87:n', altas: 'v1.7x1.2*3:n', base: 3, lat: LAD }]),
    fondoVial(100.1, [{ h: 13, color: LAD, s: [89.6, 100], baja: 'c2.4x2.6@92:g c2.4x2.6@95:g c2.2x2.6@98:g', altas: 'e3.6x1.8*2:t', n: 3, base: 3.6, lad: 1, vu: .7, zoc: [3.4, 0xb0a596] }]),
  ], { arboles: [4, 20, 33, 47, 78, 88], postes: [] }),
  sur('384.17,310.34', [fondoVial(7.3, [{ h: 13.4, color: LAD, s: [0, 7.3], baja: 's2.6x2.6*2:n', altas: 'f2.6x1.6*2:n', n: 3, base: 3.4, lad: 1, vu: .8, zoc: [3.2, 0xa8463c], varillas: 1 }])]),
  norte('387.27,266.11', [
    // Se ven desde el carril sur, a unos treinta y cinco metros.
    lote(6.8, 5.6, 0xc98a86, 'a1.6x2.1@4.6:r p@2:n', 'v1.6x1.1@2.2:b v1.4x1.1@5:b', { base: 2.8, vu: .3, zoc: [.4, 0xa59b8c] }),
    lote(13.4, 5.6, 0xc48a80, 'p@9:n g2.4x2.1@11.8:n', 'v1.2x1@9:b h1.6x1@11.6', { base: 2.8, rota: [[7.4, 13, .4, 5, 8]], pinta: [[10, 13.4, 3, 5.6, 0xf3e3d8, 'ladrillo']] }),
    lote(24, 14.2, LAD, 'c2.4@15.8:g p@18.4:m c2.4@21.6:g', 'v2x1.5@16:t v2x1.5@21:t', { n: 4, base: 3, lad: 1, vu: .5, zoc: [2.8, 0xb0a596], bandas: [[14, .3, 0xe3dfd5, .2]], fondo: 13 }),
    lote(36, 8.4, 0xb58a76, 'c2.4@26:g p@28.6:m c2.4@31.6:g c1.8@34.4:g', ['f3.6x1.4*3:a', 'v1.6x1.2*3:n'], { base: 3, vu: .4, lat: LAD, losas: 0xb9b0a2 }),
    lote(48, 13, 0xe0cf98, 's3x2.4@38.4:n c2.4@42:g g2.4x2.4@45.6:n', 'e4.6x1.8@39.6:b e4.6x1.8@45:b', { n: 3, base: 3.2, vu: .6, losas: 0xe9ddb4, bandas: [[12.7, .4, 0xd9b45c, .2]], fondo: 13, lat: LAD }),
    lote(60, 15.8, 0xdfe0dc, 's3x2.4@50.6:n c2.4@54:g c2.4@57.6:g', 'e10.6x1.7@54:t', { n: 4, base: 3.2, vu: .7, losas: 0xe6e4dc, pilas: [[48.3, .4, 0xd0d2ce, .1], [59.7, .4, 0xd0d2ce, .1]], fondo: 13, lat: LAD }),
    lote(74, 7.8, 0xd9bd72, 'g2.6x2.4@62.4:n p@65:m v1.6x1.2@67.6:m g2.6x2.4@71.6:n', 'v1.8x1.3*4:n', { base: 3.2, vu: .4, bandas: [[7.4, .3, 0xb9995a, .2]] }),
    lote(84, 11, LAD, 'g2.6x2.4@76.4:r p@79:m c2.2@81.8:g', 'v1.8x1.4*3:n', { n: 3, base: 2.9, lad: 1, vu: .3, zoc: [2.8, 0xa99f90], fondo: 11 }),
    lote(94, 6.4, cal, 'v1.6x1.2@86.4:n p@88.8:m g2.4x2.3@92:n', 'v1.6x1.2*3:n', { base: 2.9, vu: .3 }),
    lote(104.5, 10.8, 0xc49a84, 'c2.4@96.2:g c2.4@99.4:g p@102.4:m', 'v1.9x1.5*3:n', { n: 2, base: 3.2, lad: 1, zoc: [3, 0xb9b0a2], pret: .5, fondo: 11 }),
  ], { sinEje: true }),
)

export const rotonda = [
  ...calle('ROTONDA EX-TERMINAL', 'AV. VILLARROEL', 'AV. BRASIL',
    norte('185.24,225.29', [tapia(7.3, 1.7, 0xb0705a, '')], { arboles: [], postes: [] })),
]
