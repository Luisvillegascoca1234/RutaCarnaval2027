import { acera, cuadra, predio } from './predios'

// Mercado de arriba: Washington entre Junín y Caro, las dos aceras. La oeste
// tiene enfrente el colegio Mariscal Sucre y el mercado Fermín López; la este
// se interrumpe en la manzana del mercado, que declara mercadoLopez.js.
// Predios medidos uno a uno sobre las panorámicas de agosto de 2015,
// rectificadas en el plano de cada acera (ver fuentes-centro.md).
const wash = 'WASHINGTON', caro = 'CARO', cocha = 'COCHABAMBA', aya = 'AYACUCHO', jun = 'JUNÍN'

// Todo se escribe en metros desde la izquierda mirando desde la calle: desde
// el extremo sur en la acera oeste y desde el norte en la este. Aquí se pasa a
// la fracción del frente que leen casaMierO y casaWashN.
const nombrados = ['vanos', 'textos', 'dibujos', 'murales']
const ejes = ['pilastras', 'bajantes', 'placas', 'tanques', 'chimeneas', 'tigos', 'medidores', 'parches', 'colgantes']
const tramos = ['pinta', 'garabatos', 'zocs', 'caliches', 'faldones', 'lineas', 'cuerpos', 'vent', 'letreros', 'capotas', 'toldos', 'barandas', 'tiras', 'dentellones']
const lote = (s0, s1, alto, color, datos = {}, estilo = 'casaWashN') => {
  const w = s1 - s0, f = (s) => (s - s0) / w, d = { ...datos }
  for (const k of nombrados) if (d[k]) d[k] = d[k].map(([t, s, ...r]) => [t, f(s), ...r])
  for (const k of ejes) if (d[k]) d[k] = d[k].map(([s, ...r]) => [f(s), ...r])
  for (const k of tramos) if (d[k]) d[k] = d[k].map(([a, b, ...r]) => [f(a), f(b), ...r])
  // Las tiendas de línea blanca tienen su propio interior.
  if (d.vanos) { d.electros = d.vanos.filter(([t]) => t === 'electro').map((v) => v.slice(1)); d.vanos = d.vanos.filter(([t]) => t !== 'electro') }
  if (d.miradores) d.miradores = d.miradores.map(([pts, ...r]) => [pts.map(([s, q]) => [f(s), q]), ...r])
  if (d.asta != null) d.asta = f(d.asta)
  if (d.balcon) d.balcon = [f(d.balcon[0]), f(d.balcon[1]), ...d.balcon.slice(2)]
  return predio(w, estilo, alto, color, [], {
    nivelar: true, sinBajante: true, sinPlaca: true, plainRoof: true, desde: s0, ancho: w,
    ...(d.tejado && { customRoof: true }), ...d,
  })
}
const propio = { customBlock: true, customRoof: true, muroHasta: 0 }
// Las aceras oeste se escriben de sur a norte y se declaran de norte a sur.
const deSurANorte = (...lotes) => lotes.reverse()

// Paleta observada.
const cal = 0xf0eee6, tiza = 0xf2efe6, crema = 0xe6d9ba, sam = 0x1b7dbd, marino = 0x1f2f66, negro = 0x202226
const caoba = 0x53302a, roble = 0x7d5230, granate = 0x6e2f2c, acero = 0x9a9d9e, azulejo = 0x1f2d52
const piedra = (h, c = 0xa99a7e) => [h, c, 'sillar']
const sillares = (h, c = 0x9a8f79) => [h, c, 'baldosa']

// Marquesina de chapa azul con la marca, la foto de pantallas y la tienda.
const marca = (s0, s1, y0, y1, tienda, { sale = 1, corto, sinFoto, ...o } = {}) => {
  const b = s1 - s0, h = y1 - y0
  const lineas = corto ? [['SAMSUNG', h * .3, tiza, h * .12]] : [['SAMSUNG', Math.min(h * .4, b * .055), tiza, 0, -b * .32, b * .33]]
  if (tienda) lineas.push([tienda, Math.min(h * .17, b * .028), tiza, corto ? -h * .22 : h * .14, corto ? 0 : b * .3, corto ? b * .8 : b * .38])
  return [s0, s1, y0, y1, sale, { lineas, lado: ['SAMSUNG', sale * .15], ...(!sinFoto && !corto && { foto: [.36, .6] }), ...(!corto && { iconosEn: .84 }), ...o }]
}
const lg = [0x9c2140, 0xf2f0ea], celestes = [0x2b7fc0, 0xf2f0ea]

// ---------------------------------------------------------------------
// Acera oeste, Junín–Ayacucho (b219)
// ---------------------------------------------------------------------
const oesteAyacuchoJunin = deSurANorte(
  // Casa de adobe de la esquina de Junín: portón oscuro en la ochava, entre
  // pilastras estriadas, y faldón de calamina a cuatro aguas.
  lote(-4.5, -1, 5.4, 0xc49d76, {
    fondo: 7.5, tejado: { tipo: 'chapa', sube: 1.7, vuelo: .55, color: 0x9a7d68, agua: 'izq', fondo: 7.5 },
    zocs: [[-4.5, -4.05, 1.1, 0xa39680, 'piedra'], [-2, -1, 1.1, 0xa39680, 'piedra']],
    bandas: [[5.02, .34, 0xd6c6a2, .3], [4.72, .2, 0xc9b48a, .18], [4.3, .1, 0xd6c6a2, .12]],
    pilastras: [[-4.3, .34, 0xd9ceb4], [-1.78, .34, 0xd9ceb4]],
    parches: [[-1.35, 2.6, .5, 1.3, 0x7f97ad], [-1.3, 3.8, .5, .6, 0xe4dcc8], [-3, 4.1, 1.1, .3, 0x9fb0b8]],
    vanos: [['porton', -3.05, 1.5, 2.75, 0x40291f, .1, { marco: 0xd9ceb4, ancho: .24, dintel: 0xd9ceb4, sube: .34, mont: .55, hojas: 2, cuart: 4 }]],
  }),
  // Casa larga y ruinosa de pretil escalonado, con el revoque perdido.
  lote(-1, 14.5, 5.6, 0xcdb894, {
    zocs: [[-1, .75, .8, 0xa89b84, 'sillar'], [2.05, 2.9, .8, 0xa89b84, 'sillar'], [3.7, 10.95, .75, 0xa89b84, 'sillar'], [12.25, 14.5, .75, 0xa89b84, 'sillar']],
    cuerpos: [[-1, 3.2, 5.6, 5.92, -.3, .03, 0xc9b28c], [11.2, 14.5, 5.6, 5.86, -.3, .03, 0xc9b28c]],
    bandas: [[4.42, .13, 0xb9a27c, .16]],
    pinta: [[-1, 1.75, .8, 4.36, 0x857763, 'cemento'], [3, 6.2, 2.7, 4.36, 0xb79a86, 'estuco', 2.3, 1.2], [6.2, 14.5, 2.5, 4.36, 0xd8c9ab, 'estuco', 4, 2], [6.2, 10.9, .8, 2.45, 0xc3b295, 'cemento', 3, 1.6], [12.3, 14.4, .8, 2.45, 0xbf9f83, 'cemento', 2.2, 1.6]],
    parches: [[.8, 5.2, 1.1, .5, 0xb98268], [4.8, 5.15, 2.6, .52, 0xb98268], [10.6, 5.1, 2.2, .3, 0xb98a62], [13.2, 5.4, 1.6, .3, 0xb98268], [8.4, 3.4, 1.6, .7, 0xe3d8bf]],
    caliches: [[-.9, 14.3, 4.6, 5.5, 14, 0xa98662], [6.3, 14.3, 2.6, 4.2, 16, 0xe6dcc6]],
    vanos: [['puerta', 1.4, 1.2, 2.45, 0x6a2126, .1, { hojas: 2, vidrio: .42 }], ['puerta', 3.3, .72, 2.45, 0xa92130, .1, { mont: .4 }],
      ['reja', 6.5, 1.75, 1.45, 0x6b4430, 1.05, { hojas: 3, reja: 0x3b3a38 }], ['puerta', 11.6, 1.2, 2.3, 0x8a5a2c, .1, { hojas: 2, vidrio: .4, marco: 0x4b3020, ancho: .1 }]],
    medidores: [[2.55, 1.35, .4, .4]], bajantes: [[2.45, 1.5, 5.4, 0x9a8a76], [14.4, .1, 5.5, 0x7d6c58]],
    garabatos: [[6.6, 9.8, 1.9, 0x5f7a72], [12.5, 14.2, 1.8, 0x33302f]],
    colgantes: [[11.35, 2.55, 4.15, .12, .55, 0xc8262e, [['COCA-COLA', .13, tiza]], { vertical: false, grueso: .1 }]],
  }),
  // Modas Nancy: pretil ondulado con cenefa azul en zigzag y azulejo marino.
  lote(14.5, 25.5, 5.2, 0xd3d1c8, {
    pinta: [[14.5, 15.65, .42, 2.5, azulejo, 'azulejos', 1.2, 1.2], [21.45, 23.45, .42, 2.5, azulejo, 'azulejos', 1.2, 1.2], [23.45, 24.85, .42, 2.05, azulejo, 'azulejos', 1.2, 1.2], [24.85, 25.5, .42, 2.5, azulejo, 'azulejos', 1.2, 1.2], [14.5, 25.5, 2.52, 2.95, 0x5d7f93, 'azulejos', 1.4, .43], [14.5, 25.5, .02, .4, 0x7d98a4, 'azulejos', 1.4, .43], [15.65, 21.45, .42, 2.5, cal], [23.45, 24.85, 2.05, 2.5, cal]],
    vanos: [['reja', 16.9, 2.2, 1.3, 0xd9d8d2, .9, { hojas: 3, reja: 0xeceae4 }], ['puerta', 20.1, 1.15, 2, 0xa86a2e, .06, { hojas: 1, cuart: 5 }],
      ['reja', 22.3, 1.95, 1.15, 0x7c7a74, .85, { hojas: 2, reja: 0xeceae4 }], ['puerta', 24.15, 1.05, 2, 0xa86a2e, .06, { hojas: 1, cuart: 5 }]],
    letreros: [[21.25, 23.35, 2.06, 2.48, 0xdedccf, [['MODAS', .32, 0xc7a44a]], { d: .05 }], [23.5, 24.85, 2.06, 2.48, 0xdedccf, [['NANCY', .3, 0xc7a44a]], { d: .05 }]],
    garabatos: [[21.6, 23.2, .6, 0x4b4a48]],
  }, 'nancyWashN'),
  // Casa beige de dos plantas; en los bajos, un consultorio dental.
  lote(25.5, 38.5, 7.6, 0xd2c09a, {
    zocs: [[25.5, 26.3, .95, 0x9b6a55, 'baldosa'], [28.8, 33.1, .95, 0x9b6a55, 'baldosa'], [35.1, 36.7, .95, 0x9b6a55, 'baldosa']],
    cuerpos: [[25.5, 28.7, 7.6, 7.92, -.3, .04, 0xcab68e]],
    bandas: [[3.88, .2, 0xb9a683, .18], [7.2, .14, 0xb9a683, .16], [7.55, .12, 0xc6b38d, .12]],
    vent: [[26.4, 28.7, 4.7, 5.9, 0x6d3a2a, { hojas: 4, filas: [.34, .67], poyo: 0xb9a683 }], [30.1, 31.6, 4.7, 5.9, 0x6d3a2a, { hojas: 2, filas: [.34, .67], poyo: 0xb9a683 }],
      [33.2, 35, 4.7, 5.9, 0x6d3a2a, { hojas: 3, filas: [.34, .67], poyo: 0xb9a683, tile: 'cortina' }], [36.8, 37.9, 4.7, 5.9, 0x6d3a2a, { hojas: 2, filas: [.34, .67], poyo: 0xb9a683 }]],
    vanos: [['cortina', 27.55, 2.3, 2.5, 0x5b2f30, .08], ['rombos', 30.85, 1.5, 1.5, 0x5a3527, 1.1, { reja: 0xc8c2b4 }], ['cortina', 34.1, 1.8, 2.5, 0x5b2f30, .08], ['puerta', 37.4, 1.15, 2.4, 0x3f2a24, .08, { hojas: 2, mont: .4 }]],
    letreros: [[26.3, 28.8, 2.85, 3.6, 0xf1efe8, [['CONSULTORIO DENTAL', .2, 0x24499a, .12], ['RAYOS X', .15, 0xc1282d, -.19]], { d: .08 }]],
    parches: [[33.6, 3.2, .8, .5, 0xb6a78a], [31.8, 3.3, .7, .3, 0xb6a78a]], garabatos: [[31.9, 33, 1.7, 0x3a3a38]],
    bajantes: [[38.3, .1, 7.5, 0x9b8b72]],
  }),
  // Edificio de azulejo gris azulado con la caja de cristal volada.
  lote(38.5, 54.3, 11.8, 0x9fb1ba, {
    fondo: 11, costados: [['der', 0, 11, 4.5, 11.8, 0xf0f0ea]],
    pinta: [[38.5, 54.3, 3.3, 11.8, 0xa9bac2, 'azulejos', 1.55, 1.55], [38.5, 54.3, .02, 3.3, 0x59524e]],
    cuerpos: [[38.5, 54.3, 11.55, 11.85, -.1, .12, 0xdfe4e4], [48.05, 50.1, 3.3, 11.9, 0, .06, 0xe7e6e0], [50.1, 54.3, 5.6, 6.5, 0, .5, 0xe7e6e0], [50.1, 54.3, 8, 8.9, 0, .5, 0xe7e6e0],
      [50.1, 54.3, 3.3, 4.1, 0, .5, 0xe7e6e0], [50.1, 54.3, 10.4, 11.3, 0, .5, 0xe7e6e0], [54.1, 54.32, 3.3, 11.9, -.05, .52, 0xf0f0ea], [48.3, 54.2, 13.35, 13.55, -4, .1, 0xa23a34], [48.4, 54.1, 11.85, 13.35, -3.8, -.05, 0x7f98a5],
      [38.6, 43, 11.85, 12.7, -.2, .02, 0x9fb1ba], [38.9, 46.9, 3.2, 3.42, 0, .45, 0xd9d8d0]],
    vent: [[39.8, 41.9, 4.2, 5.5, 0x24507a, { liso: true, tono: 0x4377ab, d: .03 }], [39.8, 41.9, 6.6, 7.9, 0x24507a, { liso: true, tono: 0x4377ab, d: .03 }], [39.8, 41.9, 9, 10.3, 0x24507a, { liso: true, tono: 0x4377ab, d: .03 }],
      [46.2, 48.2, 4.2, 5.5, 0x24507a, { liso: true, tono: 0x4377ab, d: .06 }], [46.2, 48.2, 6.6, 7.9, 0x24507a, { liso: true, tono: 0x4377ab, d: .06 }], [46.2, 48.2, 9, 10.3, 0x24507a, { liso: true, tono: 0x4377ab, d: .06 }],
      [50.2, 54.1, 4.2, 5.5, 0x24507a, { liso: true, tono: 0x4377ab, d: .35 }], [50.2, 54.1, 6.6, 7.9, 0x24507a, { liso: true, tono: 0x4377ab, d: .35 }], [50.2, 54.1, 9, 10.3, 0x24507a, { liso: true, tono: 0x4377ab, d: .35 }],
      [48.7, 53.9, 12.1, 13.1, 0xa23a34, { tile: 'cristal', tono: 0x9db7c4, d: -.03 }]],
    miradores: [[[[42.9, 0], [42.9, .7], [45.5, .7], [45.5, 0]], 3.4, 12.4, 0x1f3c5a, { bandas: [[3.5, 6.3, 0x1d3752, { liso: true, tono: 0x4a86c4, filas: [], hojas: 2, margen: .1 }], [6.4, 9.3, 0x1d3752, { liso: true, tono: 0x4a86c4, filas: [], hojas: 2, margen: .1 }], [9.4, 12.3, 0x1d3752, { liso: true, tono: 0x4a86c4, filas: [], hojas: 2, margen: .1 }]] }]],
    vanos: [['tienda', 40.6, 2.6, 2.4, 0x2f4f78, .08], ['reja', 44.4, 1.95, 2.8, 0xcbb98c, .06, { reja: 0xd8c89c, tile: 'cristal' }], ['tijera', 47, 1.9, 2.8, 0xcdbb92, .06], ['tienda', 52, 4, 2.3, 0x4a4746, .08, { tile: 'ropa' }]],
    letreros: [[39.2, 41.9, 2.52, 3.02, 0x23406f, [['ROMAR', .28, 0xe8c64a]]], [49.8, 54.2, 3.1, 3.78, 0xf1efe8, [['COMERCIAL TAPIA', .32, 0xc1282d]], { d: .5 }], [49.9, 54.1, 2.45, 3.02, 0x27466f, [], { d: .3 }]],
    placas: [[43.2, 1.9, .3, .42, 0xf1efe8, .16]],
    barandas: [[39, 41.7, .06, .5, .95, 0xe9e8e2], [48.4, 53.9, .06, .5, .95, 0xe9e8e2]],
  }, 'azulejoWashN'),
  // Dos casas de una misma cubierta de teja: la gris de los portones verdes…
  lote(54.3, 62.9, 4.5, 0xa7a9a5, {
    tejado: { tipo: 'teja', sube: 1.15, vuelo: .55, color: 0xa88067, fondo: 6.8 },
    zocs: [[54.3, 55, .6, 0xa92c34], [56.6, 59.4, .6, 0xa92c34], [61.3, 62.9, .6, 0xa92c34]],
    pinta: [[54.3, 55, .7, .9, 0xa92c34], [56.6, 59.4, .7, .9, 0xa92c34], [61.3, 62.9, .7, .9, 0xa92c34]],
    vanos: [['puerta', 55.8, 1.4, 2.15, 0x3c5a45, .06, { hojas: 2, vidrio: .35 }], ['tienda', 59.95, .95, 2.35, 0x2f5a3e, .06], ['tablas', 60.85, .7, 2.3, 0x7fb84a, .06]],
    murales: [['discoRojo', 57.9, 2.1, 1]], medidores: [[56.95, .8, .4, .55, 0xc9c0a4]], garabatos: [[58.3, 59.1, 1.6, 0x2c2c2e]],
    lineas: [[54.3, 62.9, 4.2, 4.2, 1, 0x8d8f8b]],
  }),
  // …y la beige de las máquinas de coser Abdimar.
  lote(62.9, 68.2, 4.5, 0xcbbd9c, {
    tejado: { tipo: 'teja', sube: 1.15, vuelo: .55, color: 0xa88067, fondo: 6.8 }, zocs: [[67, 68.2, .55, 0xa89b84, 'mamposteria'], [62.9, 63.5, .55, 0xa89b84, 'mamposteria']],
    vanos: [['puerta', 63.95, .8, 2.5, 0xd8d6c8, .06, { mont: .4 }], ['tienda', 65.8, 2.2, 2.6, 0xd6c896, .06, { tile: 'ferreteria' }]],
    capotas: [[63.8, 67, 3, 4.25, .9, { c: 0x2b3f86, techo: 0x9a4a3c, lineas: [['ABDIMAR', .3, 0xd8443a, .3], ['MÁQUINAS INDUSTRIALES', .14, tiza, .02], ['JUKI   TYPICAL', .17, 0xe9d27a, -.3]], lado: ['ABDIMAR', .16, 0xd8443a] }]],
    placas: [[66.98, 1.45, .14, 2.7, 0xd6c896, .1]],
  }),
  // Farmacias San Pedro: ocre, portada de piedra blanca y murales de botica.
  lote(68.2, 84.5, 6, 0xd2923f, {
    fondo: 7.5, tejado: { tipo: 'chapa', sube: 2, vuelo: .6, color: 0x9b9184, agua: 'der', fondo: 7.5 },
    bandas: [[5.75, .4, 0xece8dc, .5], [5.32, .45, 0xe3dfd3, .32], [4.88, .44, 0xece8dc, .16]],
    zocs: [[68.2, 68.4, 1.1, 0x9a8f7c, 'baldosa'], [70.3, 71, 1.1, 0x9a8f7c, 'baldosa'], [73, 76.8, 1.1, 0x9a8f7c, 'baldosa'], [78.3, 82, 1.1, 0x9a8f7c, 'baldosa'], [84.1, 84.5, 1.1, 0x9a8f7c, 'baldosa']],
    pilastras: [[73.45, .5, 0xe9ddbd, .16], [81.7, .55, 0xe9ddbd, .18]],
    pinta: [[78.8, 81.35, 1.25, 3.55, 0x7fae57], [78.2, 78.75, 1.15, 1.7, 0xc13a34], [82.05, 84.5, 1.1, 4.6, 0xe9ddbd]],
    vanos: [['porton', 69.35, 1.45, 3.3, 0x6b3527, .08, { marco: 0xe6e0d0, ancho: .3, dintel: 0xe6e0d0, sube: .38, hojas: 2, cuart: 1, mont: .4 }], ['tijera', 71.95, 1.85, 2.6, 0x9a3530, .06], ['tienda', 77.55, 1.3, 2.6, 0xd8d6cf, .06, { tile: 'botica' }], ['cortina', 83.1, 1.75, 3.3, 0x9c3a34, .08]],
    letreros: [[75.4, 78.6, 3.38, 4.45, 0xe9e4d3, [['FARMACIAS', .42, marino, .2], ['SAN PEDRO I', .24, marino, -.28]], { d: .55, canto: marino }],
      [75.72, 76.12, 1.65, 3.3, 0x2c7f9a, [], { d: .06 }], [78.22, 78.62, 1.75, 3.3, 0x2c7f9a, [], { d: .06 }], [82.15, 84.1, 3.6, 4.25, 0xeadfc0, [['COMERCIAL', .2, 0x2d5e8e, .16], ['SAN PEDRO', .28, 0xc8792c, -.13]], { d: .05 }]],
    textos: [...[...'FARMACIA'].map((c, i) => [c, 75.92, 3.18 - i * .195, .2, .15, tiza, { d: .06 }]), ...[...'FARMACIA'].map((c, i) => [c, 78.42, 3.18 - i * .19, .2, .15, tiza, { d: .06 }])],
    murales: [['dinosaurio', 75.1, 2.5, .92], ['doctor', 80.1, 2.5, 1.05]],
    colgantes: [[80.5, 5.95, 6.75, .3, 2.2, 0xf0eee6, [['SAN PEDRO', .34, marino]], { marco: marino, grueso: .2 }], [80.5, 6.95, 10.1, .6, 1.25, 0xf0eee6, [['FARMACIAS', .3, 0xc1282d]], { vertical: true, marco: marino, grueso: .2 }]],
    medidores: [[71.05, 1.5, .4, .5, 0xe0ded6]],
  }),
)

// ---------------------------------------------------------------------
// Acera oeste, Ayacucho–Cochabamba (b221)
// ---------------------------------------------------------------------
const oesteCochabambaAyacucho = deSurANorte(
  // Esquina de Ayacucho: acuarios y veterinaria, balcón de ochava y galería.
  lote(-5.5, 9.4, 7.9, 0xd8bd84, {
    fondo: 7.5, remate: 'losa', remateColor: 0x7c3f35,
    pinta: [[3, 9.4, .9, 3.4, 0xe0ddd0], [-5.5, .4, 2.62, 3.4, 0xe2e4de]],
    zocs: [[-5.5, -2.4, .9, 0xa08d6e, 'sillar'], [-.4, 3.2, .9, 0xa08d6e, 'sillar'], [4.4, 7, .9, 0xa08d6e, 'sillar'], [8.5, 9.4, .9, 0xa08d6e, 'sillar']],
    cuerpos: [[-5.5, .4, 3.45, 3.62, 0, .8, 0xd8cba8], [.4, 9.4, 3.4, 3.6, 0, .35, 0xd8cba8], [.55, 9.35, 3.6, 5, 0, .3, 0xeceadf], [.55, 3, 3.75, 4.95, .3, .305, 0xd6c98a], [.55, 9.35, 3.6, 3.74, .3, .31, 0x7fa5b8], [3, 9.35, 4.82, 4.95, .3, .31, 0x5e90ad], [.55, 9.35, 4.95, 7.8, 0, .34, 0xe3dfcf]],
    vent: [[.75, 9.2, 5.05, 7.05, 0xe9e7dc, { d: .35, tile: 'visillo', hojas: 12, filas: [.33], margen: .04 }], [-4.4, -3.2, 3.75, 6.2, 0xd8d2be, { hojas: 2, filas: [.3, .7] }], [-2.2, -.6, 4.4, 6, 0xd8d2be, { hojas: 2 }]],
    barandas: [[-5.4, .3, 3.62, .76, .95, 0x5e5247]],
    vanos: [['cortina', -1.4, 1.8, 2.5, 0xa7abab, .08], ['tienda', -4.2, 1.6, 2.4, 0x3f8a58, .08], ['rombos', 1.15, 1.9, 1.4, 0xb9b5a6, 1.2], ['puerta', 3.8, 1.0, 2.5, 0xb4b6ae, .08], ['reja', 5.75, 1.9, 1.35, 0x9a9484, 1.2, { reja: 0xcac6ba }], ['cortina', 7.75, 1.3, 2.5, 0x9da1a2, .08]],
    letreros: [[-2.4, -1.65, 2.75, 3.2, 0x2a2622, [['SOBO', .24, 0xd13b40]], { d: .06 }], [-1.6, -.75, 2.78, 3.22, 0x2a5f9b, [['CALLE WASHINGTON', .1, tiza]], { d: .07 }], [-.7, .15, 2.75, 3.2, 0x2a2622, [['ALEAS', .24, 0xd13b40]], { d: .06 }],
      [-5.3, -2.9, 2.75, 3.3, 0xeceae2, [['VETERINARIO', .24, 0xb42a30, .1], ['PET SHOP', .15, 0xb42a30, -.16]], { d: .08 }], [2.95, 4.5, 2.72, 3.1, 0xe9e7dc, [['TWINCO', .22, 0x6f7c86]], { d: .05 }]],
    textos: [...[...'ACUARIOS'].map((c, i) => [c, -2.62, 2.6 - i * .2, .24, .17, 0x24609a, { d: .03 }]), ...[...'PECES'].map((c, i) => [c, -.28, 2.6 - i * .22, .22, .17, 0x24609a, { d: .03 }])],
    murales: [['mascota', 2.65, 2.35, .72], ['pez', 2.65, 1.5, .66], ['mascota', 5.05, 2.95, .4]],
    bajantes: [[.45, 3.6, 8.2, 0x8f8876], [9.3, .1, 8, 0xe3e0d4]],
  }),
  // Edificio celeste retranqueado: ropa y Banco Fortaleza.
  lote(9.4, 16.2, 8.7, 0x7fb0bd, {
    remate: 'pretil', remateColor: 0xd9d4ba,
    cuerpos: [[13.6, 16.2, 8.7, 11, -4.5, -.3, 0x79a9b7], [13.4, 16.4, 11, 11.15, -4.7, -.1, 0xd9d4ba], [9.4, 16.2, 3.75, 3.95, 0, .35, 0xd9d4ba]],
    vent: [[9.9, 12.3, 4.7, 6.1, 0xe3d9b0, { hojas: 4, filas: [.5], poyo: 0xd9d4ba }], [13.2, 15.6, 4.7, 6.1, 0xe3d9b0, { hojas: 4, filas: [.5], poyo: 0xd9d4ba }], [9.9, 12.3, 6.9, 8.1, 0xe3d9b0, { hojas: 4, filas: [.5] }], [13.2, 15.6, 6.9, 8.1, 0xe3d9b0, { hojas: 4, filas: [.5] }], [14.2, 15.7, 9.3, 10.5, 0xe3d9b0, { d: -.28 }]],
    barandas: [[9.5, 13.5, 8.75, .02, .85, 0xd9d4ba]],
    vanos: [['tienda', 10.95, 2.9, 2.6, 0x3a5b86, .06, { tile: 'ropa' }], ['tijera', 14.6, 2.5, 2.2, 0xe4e2d8, .06]],
    letreros: [[9.5, 11.3, 2.85, 3.7, 0x2f63a0, [], { d: .4 }], [11.4, 16.1, 2.9, 3.72, marino, [['BANCO FORTALEZA', .3, 0xe58a2c, 0, .45, 3.4]], { d: .12 }]],
    murales: [['elefante', 12.15, 3.3, .8]],
  }),
  // Casa terracota de bajos aplacados en piedra y juntas de cal.
  lote(16.2, 24.8, 8.4, 0xb35a45, {
    remate: 'losa', remateColor: 0x74382f,
    pinta: [[16.2, 24.8, 3, 3.12, 0xefeade]],
    zocs: [[16.2, 17.5, 3, 0x968b76, 'baldosa'], [19.8, 20.9, 3, 0x968b76, 'baldosa'], [23.3, 23.9, 3, 0x968b76, 'baldosa'], [24.55, 24.8, 3, 0x968b76, 'baldosa']],
    vent: [[17.5, 20.9, 5.4, 6.85, 0x5f2b28, { hojas: 6, filas: [.33, .66], recerco: 0xefeade, ancho: .16, poyo: 0xefeade }], [22.4, 24, 5.4, 6.85, 0x5f2b28, { hojas: 3, filas: [.33, .66], recerco: 0xefeade, ancho: .16, poyo: 0xefeade }]],
    vanos: [['cortina', 18.65, 2.15, 2.8, 0x4e2f2b, .06, { fija: .35 }], ['tienda', 22.1, 2.3, 2.6, 0x4e3a34, .06, { tile: 'ropa' }], ['tablas', 24.25, .55, 2.6, 0x6a2a2c, .06]],
    capotas: [[20.9, 24.1, 3.75, 4.9, 1.15, { c: 0xe0b52e, techo: 0xe7c95a, sube: .5, lineas: [['COMERCIAL ESTRELA', .3, marino, .1]], lado: ['CONFECCIONES', .11, 0xe58a2c] }]],
    bajantes: [[16.32, .1, 8, 0x5a2a26]],
  }),
  // Gnatus: equipos dentales tras los paños de cristal.
  lote(24.8, 33.4, 8.3, 0xe9e8e1, {
    remate: 'losa', remateColor: 0x6d4a3a, zocs: [[24.8, 26, .5, 0x6d5a4c], [28.15, 28.75, .5, 0x6d5a4c], [30.35, 31.15, .5, 0x6d5a4c], [32.55, 33.4, .5, 0x6d5a4c]],
    pilastras: [[28.35, .5, 0xf0efe8, .12], [30.75, .55, 0xf0efe8, .12]],
    vent: [[25.3, 28.05, 4.3, 6.9, 0x4a4f54, { liso: true, tono: 0x5d7180, hojas: 1, filas: [] }], [28.65, 30.45, 4.3, 6.9, 0x4a4f54, { liso: true, tono: 0x5d7180, hojas: 1, filas: [] }], [31.1, 32.9, 4.3, 6.9, 0x4a4f54, { liso: true, tono: 0x5d7180, hojas: 1, filas: [] }]],
    placas: [[28.35, 5.35, .56, .1, 0x7d5a48, .14], [30.75, 5.35, .6, .1, 0x7d5a48, .14]],
    vanos: [['cortina', 27.05, 2.1, 3.1, 0xa98a63, .06, { fija: .4 }], ['tienda', 29.55, 1.5, 2.8, 0x7e8488, .06, { tile: 'celulares' }], ['tienda', 31.85, 1.3, 3.1, 0x5d6266, .06, { tile: 'ferreteria' }]],
    letreros: [[27.95, 31.1, 3.3, 4.22, 0xe8e9e6, [['GNATUS', .46, 0x27346e, 0, -.38, 2]], { d: .3 }]],
  }, 'gnatusWashN'),
  // Casa crema de carpintería y azulejo verde botella: mochilas y celulares.
  lote(33.4, 43, 7, 0xe3cf9b, {
    pinta: [[33.4, 43, 1, 3.3, 0x35483f, 'azulejos', 1.4, 1.4]], zoc: [1, 0x8d8a78, 'mamposteria'],
    cuerpos: [[33.4, 43, 6.35, 7.05, -.2, .42, 0x2c4034]],
    vent: [[34.3, 35.2, 4, 5.4, 0x2c4a38, { hojas: 1, filas: [.7], poyo: 0x2c4a38 }], [36.2, 37.5, 4, 5.4, 0x2c4a38, { hojas: 2, filas: [.7], poyo: 0x2c4a38 }], [38.3, 40, 4, 5.4, 0x2c4a38, { hojas: 3, filas: [.7], poyo: 0x2c4a38 }], [40.8, 42.4, 4, 5.4, 0x2c4a38, { hojas: 3, filas: [.7], poyo: 0x2c4a38 }]],
    vanos: [['tienda', 34.45, 1.2, 2.5, 0x3a4f44, .06, { tile: 'celulares' }], ['puerta', 36.95, 1.1, 2.5, 0x3d6a50, .06, { hojas: 2, vidrio: .4 }], ['tienda', 39.15, 1.95, 2.5, 0x3a4f44, .06, { tile: 'ropa' }], ['cortina', 41.45, 1.6, 1.45, 0x5a6b5f, 1.15]],
    tigos: [[35.55, 2.4, .3, { aro: true, burbujas: null, d: .05 }]],
  }),
  // Hotel Briggs: muro cortina azul facetado entre dos fajas ocres.
  lote(43, 51, 18, 0xcf8a45, {
    fondo: 12, costados: [['izq', 0, 12, 7.2, 18, 0xc67f3e], ['der', 0, 12, 7, 18, 0xe9e8e2]],
    cuerpos: [[43, 44.2, 15.6, 19.3, -3.5, .05, 0xcf8a45], [43, 51, 17.8, 18.1, -.2, .2, 0xe3b27b], [44.2, 49.2, 15.6, 17.8, 0, .2, 0xcf8a45], [43, 51, 3.35, 3.95, 0, 1.05, 0x2c2a2b]],
    pinta: [[43, 51, .02, 3.35, 0xb89f7c]],
    miradores: [[[[43.3, 0], [44.1, .75], [48.1, .75], [49.1, 0]], 3.95, 15.6, 0x274868, { cinta: [[6.7, .3, 0xd9c29b], [9.6, .3, 0xd9c29b], [12.5, .3, 0xd9c29b]], bandas: [[4.1, 6.6, 0x27405e, { liso: true, tono: 0x4a80bd, filas: [.5] }], [7.05, 9.5, 0x27405e, { liso: true, tono: 0x4a80bd, filas: [.5] }], [9.95, 12.4, 0x27405e, { liso: true, tono: 0x4a80bd, filas: [.5] }], [12.85, 15.5, 0x27405e, { liso: true, tono: 0x4a80bd, filas: [.5] }]] }]],
    vent: [5.5, 6.8, 9.2, 10.5, 13.2, 14.6].map((y) => [49.7, 50.7, y - .4, y + .45, 0xe7dcc4, { liso: true, tono: 0x3f7cc0, hojas: 1, filas: [] }]),
    vanos: [['tienda', 45.3, 2.2, 2, 0x4a4038, 1.1, { tile: 'cristal' }], ['puerta', 47.6, 1.7, 2.9, 0x3a2d26, .06, { hojas: 2, vidrio: .7 }], ['tienda', 49.7, 1.3, 2, 0x4a4038, 1.1, { tile: 'cristal' }]],
    letreros: [[43.2, 50.8, 3.38, 3.92, 0x2c2a2b, [['HOTEL', .3, 0xd6ab4c, 0, -1.9, 1.7], ['BRIGGS', .3, 0xd6ab4c, 0, .4, 2], ['* * * *', .22, 0xd6ab4c, 0, 2.6, 1.6]], { d: 1.06, d0: 1.04 }]],
    zocs: [[43, 44, 3.3, 0xb7a182, 'sillar'], [48.6, 48.95, 3.3, 0xb7a182, 'sillar'], [50.5, 51, 3.3, 0xb7a182, 'sillar']],
  }),
  // Banco Prodem, con su gran letrero verde en cuña sobre el pretil.
  lote(51, 58.6, 6.7, 0xecebe5, {
    zocs: [[51, 51.7, 1.2, 0x2c4aa0], [53.9, 54.7, 1.2, 0x2c4aa0], [56.05, 57.1, 1.2, 0x2c4aa0], [58.25, 58.6, 1.2, 0x2c4aa0]],
    pinta: [[51.3, 58.4, 4.45, 6.5, 0x2c4aa0]], bandas: [[6.6, .16, 0xf2f1ec, .22]],
    vent: [[51.6, 54.6, 4.7, 6.15, 0xeceae2, { tile: 'cortina', hojas: 4, filas: [.62], d: .03 }], [55.2, 58.1, 4.7, 6.15, 0xeceae2, { tile: 'cortina', hojas: 4, filas: [.62], d: .03 }]],
    miradores: [[[[51.2, .1], [55.9, 1.15], [58.5, .15]], 6.8, 9.5, 0x2f9a4c, { rotulos: [[0, 'BANCO PRODEM', 8.2, .62, tiza], [1, 'PRODEM', 8.2, .5, tiza]], cinta: [[6.8, .2, 0x2c4aa0, .03]] }]],
    vanos: [['tienda', 52.8, 2, 2.9, 0x5a6b78, .06, { tile: 'oficina' }], ['tijera', 55.4, 1.2, 2.8, 0xb9b7ae, .06], ['reja', 57.7, 1, 2.6, 0xdedcd3, .06, { reja: 0xe8e6de, tile: 'cristal' }]],
    toldos: [[51.7, 53.9, 2.75, 3.15, .2, { c: 0x31549f, faldon: .3 }]],
    colgantes: [[55.5, 3.2, 4.2, .15, 1.35, 0xe7c72e, [['WESTERN', .2, negro, .2], ['UNION', .24, negro, -.12]], { grueso: .16 }]],
    medidores: [[51.35, 1.9, .5, .6, 0xe0ded6]],
  }),
  // Galería Wilma: dos miradores facetados y el paño del consultorio dental.
  lote(58.6, 71, 15.5, 0xd8965f, {
    fondo: 12, costados: [['izq', 0, 12, 6.8, 15.5, 0xc98a5a], ['der', 0, 12, 8.8, 15.5, 0xc98a5a]],
    pinta: [[58.6, 71, .02, 3.3, 0xcf8a55, 'azulejos', 2, 1.6], [58.6, 71, 3.3, 15.5, 0xe4d6b8, 'azulejos', 1.9, 1.9]],
    cuerpos: [[58.6, 71, 15.25, 15.55, -.2, .3, 0x9d3c33], [66.8, 71, 15.5, 17.5, -5, -.2, 0xd8965f]],
    miradores: [
      [[[59, 0], [60, .75], [63, .75], [64, 0]], 4.1, 14.2, 0xdba274, { cinta: [[4.6, .2, 0xf0ece0], [7.6, .2, 0xf0ece0], [11.1, .2, 0xf0ece0]], bandas: [[4.9, 6.2, 0x2b2f3a, { liso: true, tono: 0x3b4a66, filas: [.5] }], [7.9, 9.2, 0x2b2f3a, { liso: true, tono: 0x3b4a66, filas: [.5] }], [11.4, 13.2, 0x2b2f3a, { liso: true, tono: 0x3b4a66, filas: [.5] }]] }],
      [[[66.9, 0], [67.7, .75], [70.2, .75], [70.9, 0]], 4.5, 14.2, 0xdba274, { cinta: [[4.6, .2, 0xf0ece0], [7.6, .2, 0xf0ece0], [11.1, .2, 0xf0ece0]], bandas: [[4.9, 6.2, 0x2b2f3a, { liso: true, tono: 0x3b4a66, filas: [.5] }], [7.9, 9.2, 0x2b2f3a, { liso: true, tono: 0x3b4a66, filas: [.5] }], [11.4, 13.2, 0x2b2f3a, { liso: true, tono: 0x3b4a66, filas: [.5] }]] }]],
    vent: [[64.15, 66.75, 3.4, 6.6, 0x23304c, { liso: true, tono: 0x2c4a80, filas: [], hojas: 2 }], [64.15, 66.75, 6.7, 9.9, 0x23304c, { liso: true, tono: 0x2c4a80, filas: [], hojas: 2 }], [64.15, 66.75, 10, 13.4, 0x23304c, { liso: true, tono: 0x2c4a80, filas: [], hojas: 2 }]],
    textos: [['CONSULTORIO', 65.45, 6.9, 2.3, .26, tiza, { d: .05 }], ['DENTAL', 65.45, 6.55, 1.6, .26, tiza, { d: .05 }]], murales: [['muela', 65.45, 5.75, .9]],
    vanos: [['reja', 60.9, 1.2, 1.8, 0x5a4a3e, 1, { reja: 0x3d3a37, tile: 'cristal' }], ['puerta', 62.45, 1.05, 2.85, 0x4c4f52, .06, { hojas: 2, vidrio: .75 }], ['cortina', 64.85, 1.7, 2.6, 0xd8d6cd, .06], ['tienda', 68.8, 3.9, 2.35, 0x9a3a34, .06, { tile: 'botica' }]],
    letreros: [[59.4, 63, 2.85, 3.3, 0xe5e0cf, [['D&M ELECTRODOMÉSTICO', .24, 0x7a6d58]], { d: .06 }], [67.5, 70.4, 3.45, 4.4, marino, [['FARMACIA', .3, tiza, .2], ['WILMA', .28, 0xe9c94a, -.2]], { d: .5 }]],
    toldos: [[63.1, 67.3, 2.55, 3.35, .55, { c: 0x2c4aa0, faldon: .42, lineas: [['GALERÍA WILMA', .19, tiza, .08], ['EQUIPOS DE SONIDO Y ARTEFACTOS', .1, tiza, -.11]] }], [67.45, 70.9, 2.5, 3.3, .55, { c: 0x24367a, faldon: .32, lineas: [['FARMACIA', .2, tiza]] }]],
    colgantes: [[67.2, 5, 11, .75, 1.5, 0xeceae2, [['FARMACIA WILMA', .3, 0x24367a]], { vertical: true, marco: 0xb42a30, grueso: .2 }]],
    medidores: [[63.35, 1.5, .4, .5, 0xd6b54a], [66.35, 1.5, .4, .5, 0xd6b54a]],
  }),
  // Casa crema de la esquina de Cochabamba, con galería y balcón en ochava.
  lote(71, 86, 5.55, 0xefe8d4, {
    fondo: 7.5, remate: 'losa', remateColor: 0xefeadd,
    zocs: [[71, 76.6, 1, 0x9c8a6c, 'baldosa'], [78.3, 78.9, 1, 0x9c8a6c, 'baldosa'], [79.9, 82.5, 1, 0x9c8a6c, 'baldosa'], [85.6, 86, 1, 0x9c8a6c, 'baldosa']],
    cuerpos: [[71, 82, 2.42, 2.62, 0, .3, 0xefeadd], [71, 82, 2.62, 5.2, 0, .22, 0xefe8d4], [71, 81.9, 5.18, 5.4, -.2, .5, 0xf0eee6], [81.9, 86, 2.42, 2.62, 0, .85, 0xefeadd], [81.8, 86, 5.42, 5.62, -.2, .85, 0xefeadd]],
    vent: [[71.3, 81.7, 3.3, 4.9, 0xf1efe7, { d: .235, tile: 'visillo', hojas: 13, filas: [.33] }], [83.1, 84.5, 2.72, 4.75, 0x8396a3, { hojas: 2, filas: [.3, .72] }]],
    barandas: [[82, 85.9, 2.62, .8, 1, 0xf1efe7, true], [82, 85.9, 5.62, .8, 1, 0xf1efe7, true]],
    vanos: [['reja', 72.55, 1.9, 1.15, 0xd9d5c8, 1.1, { reja: 0xf1efe7 }], ['reja', 75.15, 1.9, 1.15, 0xd9d5c8, 1.1, { reja: 0xf1efe7 }], ['puerta', 77.45, 1.5, 2.25, 0x7e94a4, .08, { hojas: 2, mont: .35, cuart: 4 }], ['puerta', 79.4, .8, 2.25, 0x7e94a4, .08, { mont: .35, cuart: 4 }], ['tienda', 84, 2.6, 2.3, 0x7e94a4, .08]],
    toldos: [[82.6, 85.5, 2.05, 2.4, .55, { c: 0x2f7fb8, c2: tiza, faldon: .22, ondas: tiza }]],
    bajantes: [[76.5, .1, 2.45, 0xe9e6da], [81.75, 2.6, 5.4, 0xe9e6da]],
  }),
)

// ---------------------------------------------------------------------
// Acera oeste, Cochabamba–Caro (b223): las tiendas de línea blanca
// ---------------------------------------------------------------------
const oesteCaroCochabamba = deSurANorte(
  // Casona ocre de la esquina, con puerta de piedra en la ochava.
  lote(-3, 12, 5.9, 0xd19a45, {
    fondo: 7.5, tejado: { tipo: 'chapa', sube: 1, vuelo: .35, color: 0x9d9388, agua: 'izq', fondo: 7.5 },
    bandas: [[5.62, .46, 0xeae5d6, .26], [4.1, .15, 0xeae5d6, .16]],
    zocs: [[-3, -2.55, 1.05, 0x7d6350], [-.9, .25, 1.05, 0x7d6350], [2.35, 8.35, 1.05, 0x7d6350], [10.25, 11.25, 1.05, 0x7d6350]],
    pinta: [[2.35, 8.35, 1.05, 1.18, 0xeae5d6], [10.25, 11.25, 1.05, 1.18, 0xeae5d6]],
    pilastras: [[-2.8, .32, 0xd9cfb8, .16], [-.7, .32, 0xd9cfb8, .16]],
    caliches: [[2.4, 8.2, 1.25, 3.4, 60, 0xe6e0d2], [3, 8, 2.2, 5.2, 30, 0xe9dcc0], [8.6, 11.8, 4.2, 5.4, 16, 0xe6e0d2]],
    vanos: [['porton', -1.75, 1.4, 3.1, 0x5a3626, .08, { marco: 0xcfc4ac, ancho: .22, dintel: 0xcfc4ac, hojas: 2, cuart: 5 }], ['electro', 1.3, 2, 2.5, 0x5a5552, .06], ['electro', 9.3, 1.8, 2.5, 0x5a5552, .06], ['tablas', 11.55, .5, 2.4, 0x5a3626, .06]],
    capotas: [marca(-.5, 3, 3.2, 4.35, 'COMERCIAL AGEX'), marca(7.8, 11.7, 3.1, 4.1, 'COMERCIAL AGEX')],
  }),
  // Casa de molduras clásicas y revoque caído: comercial Nair.
  lote(12, 25.7, 6, 0xb98a68, {
    tejado: { tipo: 'chapa', sube: 1, vuelo: .4, color: 0x9a8f86, fascia: [.3, 0xa87934] },
    bandas: [[5.5, .34, 0xb08648, .3], [5.18, .2, 0xc3a184, .22]], dentellones: [[12, 25.7, 4.72, .34, .24, 0xc3a184, .4]],
    zocs: [[12, 14.5, 1.1, 0x9f927c, 'piedra'], [16.5, 17.3, 1.1, 0x9f927c, 'piedra'], [19.3, 20, 1.1, 0x9f927c, 'piedra'], [21.6, 23.1, 1.1, 0x9f927c, 'piedra'], [25, 25.7, 1.1, 0x9f927c, 'piedra']],
    parches: [[18.4, 3.9, 2.2, .7, 0x7f8a68], [21.6, 4.5, 1.6, .6, 0xc9ac93], [13, 4.7, 1.4, .3, 0xd0b59c], [22.35, 2.15, 1.35, 1.5, 0xb08064]], caliches: [[12.2, 25.4, 3.5, 4.8, 20, 0xcab09a]],
    pilastras: [[25.45, .5, 0xcbb79c, .14]],
    pinta: [[16.42, 17.35, 1.1, 2.6, 0xe9e6de], [19.25, 20.05, 1.1, 2.6, 0xe9e6de]],
    vanos: [['cortina', 15.5, 1.85, 2.45, 0x8f9492, .06], ['cortina', 18.3, 1.85, 2.45, 0x8f9492, .06], ['tijera', 20.8, 1.45, 2.3, 0x2f2d2c, .06], ['cortina', 24.05, 1.7, 2.35, 0x4f8f8c, .06]],
    letreros: [[12.9, 16.5, 2.62, 3.05, 0x8d9290, [['SONY', .22, tiza]], { d: .12 }]],
    capotas: [marca(11.9, 16.4, 3.4, 4.5, 'COMERCIAL NAIR'), [16.6, 20.4, 2.45, 3.25, .75, { c: 0x26262a, techo: 0xd9b62c, sube: .22, orla: 0xd9b62c, lineas: [['SONY   LG   SAMSUNG   PANASONIC', .2, tiza, -.16]], foto: [.06, .94, .5] }], [19.9, 23.5, 3.42, 4.2, .75, { c: 0xb42a30, techo: 0xc9ccca, lineas: [['IRT   PHILIPS   SONY', .2, tiza, .16], ['ARNO   PANASONIC', .2, tiza, -.17]] }]],
    
  }),
  // Casa azul de cornisa denticulada y su mitad de comercial Dako.
  lote(25.7, 35.5, 6.4, 0x4684b4, {
    remate: 'pretil', remateColor: 0xcfc3a8, dentellones: [[25.7, 32.4, 4, .6, .34, 0xc6b795, .22]],
    pinta: [[32.4, 35.5, .02, 6.4, 0xd3bba6], [29.8, 32.2, 3.45, 3.9, 0xb56d4d, 'ladrillo', 1.6, .8], [28.6, 29.9, .05, 1.2, 0x3f78a6]],
    vanos: [['tijera', 27.45, 1.35, 3.1, 0x2a2523, .06, { marco: 0xe9e6da, ancho: .14, dintel: 0xe9e6da, sube: .2 }], ['electro', 31.1, 2.2, 2.65, 0x4b5a63, .06], ['electro', 34.1, 1.8, 2.2, 0x6d6a66, .06]],
    letreros: [[32.6, 35.5, 4.5, 5.75, 0x8f2036, [['DAKO', .5, tiza, .2], ['LA MEJOR COCINA', .2, tiza, -.32]], { d: .18, canto: 0xe7e4da }]],
    garabatos: [[33, 34.6, 3.4, 0x6b6460]], tiras: [[26.8, 28.1, 2.8, [0xf0ede4], .2]],
  }),
  // Faja de azulejo azul, con el ladrillo a la vista encima.
  lote(35.5, 38.5, 7.1, 0xa8694c, {
    pinta: [[35.5, 38.5, 3, 7.1, 0xf0e2d6, 'ladrillo', 2.3, 1.2], [35.5, 38.5, .02, 3, 0x33507a, 'azulejos', 1.3, 1.3]],
    vanos: [['chapa', 37.4, 1.8, 2.1, 0x8b9092, .06, { hojas: 3 }]],
    letreros: [[35.5, 37.3, 2.65, 3.55, 0xf0eee6, [['CONSULTORIO', .2, 0x24499a, .2], ['DENTAL', .24, 0x24499a, -.14]], { d: .14, canto: 0x24499a }]],
  }),
  // Comercial Futuro: galería de madera bajo el alero.
  lote(38.5, 43.5, 8, 0x8a4a3c, {
    fondo: 7, tejado: { tipo: 'chapa', sube: 1.1, vuelo: .75, color: 0xa3a5a2, fascia: [.3, 0x5a2a24], fondo: 7 },
    pinta: [[38.5, 43.5, 6.7, 8, 0x7a3a30], [38.5, 43.5, .02, 3.2, 0xe4e2da, 'azulejos', 1.2, 1.2]],
    cuerpos: [[38.5, 43.5, 5.05, 5.35, 0, .3, 0x6a322b], [38.5, 43.5, 6.65, 6.85, 0, .3, 0x6a322b], [38.5, 38.7, 5.3, 7.7, 0, .3, 0x6a322b], [40.95, 41.1, 5.3, 6.7, 0, .3, 0x6a322b], [43.3, 43.5, 5.3, 7.7, 0, .3, 0x6a322b]],
    vent: [[38.7, 40.95, 5.35, 6.65, 0x7a3a30, { d: .12, hojas: 4, filas: [.66] }], [41.1, 43.3, 5.35, 6.65, 0x7a3a30, { d: .12, hojas: 4, filas: [.66] }]],
    vanos: [['electro', 40.35, 2.4, 2.5, 0x6a322b, .06], ['tablas', 42.5, 1, 2.5, 0x5f2b28, .06]],
    capotas: [marca(38.55, 43.45, 3.3, 5, 'COMERCIAL FUTURO', { sale: 1.15 })],
  }),
  // Edificio verde de tres plantas: comercial Belén.
  lote(43.5, 48.8, 11.8, 0x2f7863, {
    remate: 'losa', remateColor: 0xe7e5dc, fondo: 7, costados: [['izq', 0, 7, 8.2, 11.8, 0xf2d9c9, [], 'ladrillo'], ['der', 0, 7, 8.4, 11.8, 0xf2d9c9, [], 'ladrillo']],
    cuerpos: [[43.5, 48.8, 3.35, 3.65, 0, .35, 0xe7e5dc], [43.5, 48.8, 6.75, 7, 0, .28, 0xe7e5dc], [46, 46.3, 3.6, 11.7, 0, .16, 0xe7e5dc]],
    vent: [[43.8, 45.9, 3.95, 5.75, 0xeceae2, { hojas: 3, filas: [.3, .72], recerco: 0xe7e5dc }], [46.45, 48.5, 3.95, 5.75, 0xeceae2, { hojas: 3, filas: [.3, .72], recerco: 0xe7e5dc }], [43.8, 45.9, 7.4, 8.75, 0xeceae2, { hojas: 3, recerco: 0xe7e5dc }], [46.45, 48.5, 7.4, 8.75, 0xeceae2, { hojas: 3, recerco: 0xe7e5dc }], [43.8, 45.9, 9.9, 11, 0xeceae2, { hojas: 3 }], [46.45, 48.5, 9.9, 11, 0xeceae2, { hojas: 3 }]],
    vanos: [['electro', 45.1, 2.8, 2.5, 0x2b5f4f, .06], ['puerta', 48.25, .72, 2.6, 0x7a4a2c, .06, { mont: .35 }]],
    capotas: [marca(43.6, 47.4, 2.62, 3.55, 'COMERCIAL BELEN')],
  }),
  // Casa de vigas granates, tornapuntas y paño de ladrillos de colores.
  lote(48.8, 55.2, 8.2, 0xe2d5b4, {
    zocs: [[48.8, 49.7, .6, 0x8a4a3c], [54.5, 55.2, .6, 0x8a4a3c]],
    vanos: [['cortina', 50.5, 1.6, 2.45, 0x9aa0a2, .06], ['puerta', 52.05, .75, 2.4, 0xa86a2e, .06, { num: '1140-A' }], ['electro', 53.6, 1.75, 2.45, 0x5a4a44, .06]],
    tiras: [[49.6, 51.4, 2.75, celestes, .3], [52.7, 54.5, 2.75, celestes, .3]], medidores: [[51.4, 1.4, .34, .5]],
  }, 'vigasWashN'),
  // Casa blanca de cornisa denticulada, balcón de madera y portada de arco.
  lote(55.2, 64.4, 11.8, 0xe4ddca, {
    fondo: 8, tejado: { tipo: 'chapa', sube: 1.2, vuelo: .65, color: 0x9b8d80, fascia: [.24, 0x6b4636], fondo: 8 },
    dentellones: [[55.2, 64.4, 10.5, .9, .5, 0xefe9d9, .3]], bandas: [[10.1, .14, 0xefe9d9, .16], [5.6, .18, 0xefe9d9, .16]],
    cuerpos: [[57, 63.5, 5.72, 5.92, 0, .95, 0x6b4636], [57, 63.5, 5.5, 5.72, 0, .5, 0x5b3a2d]],
    barandas: [[57, 63.5, 5.92, .9, .95, 0x7d5138]],
    vent: [[57.3, 58.5, 5.95, 8.4, 0x6b4636, { hojas: 2, filas: [.3, .72], recerco: 0xefe9d9, ancho: .18 }], [59.9, 61, 5.95, 8.4, 0x6b4636, { hojas: 2, filas: [.3, .72], recerco: 0xefe9d9, ancho: .18 }], [62.3, 63.3, 5.95, 8.4, 0x6b4636, { hojas: 2, filas: [.3, .72], recerco: 0xefe9d9, ancho: .18 }], [55.6, 56.5, 6.6, 8.4, 0x6b4636, { hojas: 2, recerco: 0xefe9d9, ancho: .18 }]],
    zocs: [[55.2, 56.9, .9, 0x9d958a], [59.1, 59.9, .9, 0x9d958a], [62.1, 62.7, .9, 0x9d958a]],
    vanos: [['electro', 58, 2.05, 2.8, 0x6a6a68, .06], ['cortina', 61, 2.05, 2.9, 0x9aa0a2, .06], ['portal', 63.65, 1.2, 2.4, 0x7a5430, .06, { marco: 0xcfc6b2 }]],
    letreros: [[58, 60.1, 3.7, 4.5, 0xc7c9c8, [['MABE', .4, 0x2b5fa5, .08], ['SIMPLIFICA TU VIDA', .11, 0x2b5fa5, -.25]], { d: .12 }]],
    colgantes: [[57.55, 3.65, 4.75, .15, 1.1, 0x1f3f7a, [['CONSUL', .2, tiza]], { grueso: .14 }]],
    capotas: [marca(60, 63, 3.45, 4.75, null, { corto: true })], toldos: [[60, 62.6, 2.9, 3.4, .5, { faldon: .3, lineas: [['SAMSUNG', .18, tiza]] }]],
    tiras: [[56.8, 59.2, 2.95, lg, .3]],
  }),
  // Comercial Henry: casa moderna de coronación inclinada y miradores.
  lote(64.4, 73.6, 10.8, 0xdcc98d, {
    fondo: 8, pinta: [[64.4, 73.6, .02, 2.9, 0xe4e2da, 'azulejos', 1.2, 1.2]],
    miradores: [[[[65.2, 0], [65.2, .45], [68.7, .45], [68.7, .75], [73.4, .75], [73.4, 0]], 3.05, 6.4, 0xdcc98d, { cinta: [[6.2, .22, 0xeee8d4]], bandas: [[4.5, 6.1, 0x6d4c38, { tile: 'cortina', tono: 0xc9a88a, filas: [] }]] }]],
    vent: [[66, 68.2, 8.1, 9.3, 0x6d4c38, { hojas: 3, poyo: 0xeee8d4 }], [70, 73, 8.5, 10.6, 0x6d4c38, { tile: 'cristal', tono: 0xa9b7bd, hojas: 5, filas: [.5] }]],
    vanos: [['cortina', 66.75, 1.7, 2.55, 0x8f2b30, .06], ['electro', 69.45, 1.7, 2.5, 0x5a5552, .06], ['puerta', 71.5, .9, 2.45, 0x5f2b28, .06, { num: '1194' }], ['tijera', 72.8, 1.35, 2.75, 0x9a3530, .06]],
    capotas: [marca(68.2, 72.2, 3.15, 4.4, 'COMERCIAL HENRY', { sale: 1.3 })], toldos: [[68.4, 70.6, 2.55, 2.9, .5, { faldon: .24, lineas: [['SAMSUNG', .15, tiza]] }]],
    tiras: [[65.7, 67.8, 2.8, lg, .3]],
  }, 'henryWashN'),
  // Comercial Copacabana 2: tienda baja naranja.
  lote(73.6, 80.5, 4.6, 0xd8824a, {
    bandas: [[4.45, .36, 0xe7e4da, .3], [4.18, .14, 0xd9d3c0, .16]],
    pilastras: [[75.75, .3, 0xd9b85c, .08], [78.55, .3, 0xd9b85c, .08], [80.35, .28, 0xd9b85c, .08]], zocs: [[73.6, 75.6, .4, 0xb46a3a], [78.7, 80.2, .4, 0xb46a3a]],
    vanos: [['cortina', 77.15, 2.4, 2.65, 0x8f9492, .06]],
    toldos: [[75.9, 80.2, 2.75, 3.3, .55, { faldon: .3, lineas: [['SAMSUNG', .18, tiza, 0, -1]] }]],
    capotas: [marca(73.8, 80.3, 4.7, 6, 'COMERCIAL COPACABANA 2', { sale: .9 })],
    garabatos: [[73.9, 75.3, 1.9, 0x3a3634], [73.9, 75.2, 1.35, 0x3a3634]], medidores: [[79.4, 1.5, .5, .6, 0xc9c4b4]],
  }),
  // Esquina de Caro: bandas de cristal ahumado y bajos de azulejo granate.
  lote(80.5, 89, 13.4, 0xeceae4, {
    fondo: 7.5, retiro: -.1, costados: [['izq', 0, 7.5, 4.7, 13.4, 0xf2d9c9, [], 'ladrillo']],
    pinta: [[80.5, 89, .02, 3.6, 0x74302f, 'azulejos', 1.5, 1.5], [80.5, 89, 3.75, 4, 0xc98a94], [80.5, 89, 8.2, 8.45, 0xc98a94], [80.5, 89, 12.4, 12.65, 0xc98a94]],
    cuerpos: [[80.5, 89, 13.3, 13.55, -.2, .45, 0xeceae4], [80.8, 88.8, 13.5, 15.4, -5, -.5, 0x6a6058], [80.6, 89, 15.4, 15.55, -5.3, -.2, 0xdedbd2], [80.5, 89, 4.55, 4.85, 0, .45, 0xeceae4], [80.5, 89, 8.55, 8.85, 0, .45, 0xeceae4]],
    miradores: [[[[80.6, 0], [80.6, .4], [86.6, .4], [88.9, .1]], 4.85, 12.2, 0xeceae4, { bandas: [[5.3, 7.8, 0x3a2f2a, { tile: 'cortina', tono: 0xa87c50, filas: [.5] }], [9.3, 11.8, 0x3a2f2a, { tile: 'cortina', tono: 0xa87c50, filas: [.5] }]] }]],
    vent: [[81.1, 88.5, 13.7, 15.2, 0x5a4b40, { d: -.48, tile: 'cristal', tono: 0x9a8f86, hojas: 7, filas: [] }]],
    vanos: [['cortina', 81.5, 1.7, 3, 0x9a8f86, .06], ['electro', 85, 2.4, 2.7, 0x4a3030, .06]],
    tiras: [[83.8, 86.2, 2.95, lg, .3]],
  }),
)

// ---------------------------------------------------------------------
// Acera este, Caro–Cochabamba (b225), de norte a sur
// ---------------------------------------------------------------------
const ladrillo = { ladrilloVisto: true }
const esteCaroCochabamba = [
  // Casa clara de la esquina, con tejadillos sobre las ventanas.
  lote(2, 10.5, 6.3, 0xded7c4, {
    retiro: -.18,
    bandas: [[5.28, .12, 0xcfc5ae, .12], [3.85, .1, 0xcfc5ae, .1], [6.22, .16, 0xa88a78, .16]],
    vanos: [['reja', 2.9, .9, 1, 0x9a8a74, 1.7, { reja: 0xe7e2d2 }], ['electro', 5.6, 1.6, 2.4, 0x6a625a, .06], ['puerta', 8, .85, 2.35, 0xcdc3a6, .06, { mont: .35 }], ['puerta', 9.7, .85, 2.35, 0xcdc3a6, .06, { mont: .35 }]],
    pinta: [[7.2, 7.5, .3, 2.5, 0xc9a294], [8.5, 9.2, .3, 2.5, 0xded7c4], [10.2, 10.45, .3, 2.5, 0xc9a294], [7.2, 10.45, 2.5, 2.7, 0xc9a294], [2, 10.5, .02, .3, 0xb7a48d]],
    vent: [[2.5, 3.3, 4.15, 5.1, 0x9a7b5a, { recerco: 0xc9a294, ancho: .1 }]],
    capotas: [marca(3.7, 8.8, 2.55, 3.55, null)],
  }, 'tejadillosWashN'),
  // Casa blanca de franjas rojas.
  lote(10.5, 15.2, 4.7, 0xe9e6de, {
    pinta: [[10.5, 15.2, 2.42, 2.76, 0xcb4a42], [10.5, 15.2, 3.62, 3.74, 0xcb4a42], [10.5, 11.1, 1.25, 1.36, 0xcb4a42], [10.5, 11.15, .02, .6, 0xa89b84, 'piedra', 2, 1]],
    bandas: [[4.62, .16, 0xb9a58c, .3]], vent: [[11.6, 14.2, 3.1, 4, 0x3a2c26, { tile: 'cristal', tono: 0x6f7476, hojas: 4, filas: [] }]],
    vanos: [['electro', 11.95, 1.55, 1.95, 0x5a4a42, .06], ['electro', 13.9, 1.65, 1.95, 0x5a4a42, .06]], caliches: [[13.4, 14.8, 2.8, 3.4, 8, 0xb9ac98]],
  }),
  // Garaje beige; detrás asoma el edificio de ladrillo.
  lote(15.2, 17.3, 2.8, 0xcf9c48, {
    vanos: [['chapa', 16.2, 1.9, 1.95, 0xd3c49a, .05, { hojas: 4, aviso: true }]], bandas: [[2.72, .14, 0xb98a3c, .12]],
    cuerpos: [[15.3, 17.3, 0, 14.5, -13, -6, 0xb9714f], [15.3, 17.35, 3.4, 3.65, -13.02, -5.97, 0xb0a698], [15.3, 17.35, 6.9, 7.15, -13.02, -5.97, 0xb0a698], [15.3, 17.35, 10.4, 10.65, -13.02, -5.97, 0xb0a698], [15.3, 17.35, 14.4, 14.7, -13.02, -5.97, 0xb0a698]],
    vent: [[15.9, 16.7, 4.6, 5.8, 0x5a4b40, { d: -5.95, tile: 'cristal' }], [15.9, 16.7, 8.1, 9.3, 0x5a4b40, { d: -5.95, tile: 'cristal' }], [15.9, 16.7, 11.6, 12.8, 0x5a4b40, { d: -5.95, tile: 'cristal' }]],
  }),
  // Casa de granito lavado con la terraza a un lado.
  lote(17.3, 22.3, 5.4, 0xc9c6bc, {
    cuerpos: [[19.75, 22.3, 5.4, 8.1, -4, 0, 0xd4d1c8], [19.6, 22.45, 8.1, 8.28, -4.2, .25, 0x8a7c6c], [17.3, 22.3, 3.15, 3.3, 0, .16, 0xdedbd2]],
    vent: [[18, 19.6, 3.6, 4.6, 0x5a4034, { hojas: 3, poyo: 0xe7e4da }], [20.3, 21.8, 3.6, 4.6, 0x5a4034, { hojas: 3, poyo: 0xe7e4da }], [20.2, 21.8, 6.3, 7.2, 0x5a4034, { hojas: 3, poyo: 0xe7e4da, d: .02 }]],
    barandas: [[17.35, 19.7, 5.45, .02, .9, 0x4b4f56]], zocs: [[18.2, 18.4, .9, 0x9a9282, 'sillar'], [19.3, 20.5, .9, 0x9a9282, 'sillar']],
    vanos: [['tablas', 17.75, .7, 2.05, 0x3a2c28, .05], ['tablas', 18.8, .75, 2.05, 0x3a2c28, .05], ['ventana', 20, .85, .9, 0x5a4034, 1.1], ['tijera', 21.3, 1.4, 2.05, 0x2f2b2a, .05]],
  }),
  // Obra parada: losas a la vista, antepechos de ladrillo y cerco de calamina.
  lote(22.3, 29.8, 18, 0xb9714f, { ...propio }, 'obraWashN'),
  // Torre crema con machón de piedra ocre y cristal azul.
  lote(29.8, 35, 15.2, 0xe2d8bd, {
    fondo: 11, ...ladrillo, remate: 'pretil', remateColor: 0xeee9da,
    costados: [['izq', 0, 11, 2.6, 15.2, 0xf2d9c9, [], 'ladrillo']],
    pilastras: [[32.4, .8, 0xc8a860, .22]],
    lineas: [[31.95, 32.85, .4, 15, .42, 0xa98a48]],
    cuerpos: [3.5, 6.2, 8.9, 11.5, 13.5].map((y) => [29.8, 35, y, y + .2, 0, .16, 0xd8a08a]),
    vent: [4, 6.7, 9.4, 12].flatMap((y) => [[30.05, 31.85, y, y + (y > 11 ? 1.1 : 1.45), 0x2c4a6a, { liso: true, tono: 0x4b7fb4, hojas: 2, filas: [] }], [32.95, 34.75, y, y + (y > 11 ? 1.1 : 1.45), 0x2c4a6a, { liso: true, tono: 0x4b7fb4, hojas: 2, filas: [] }]]),
    vanos: [['electro', 31.15, 1.85, 2.1, 0x7a6d58, .05], ['electro', 33.55, 1.6, 2.1, 0x7a6d58, .05], ['tablas', 34.7, .5, 2, 0x7d5230, .05]],
    capotas: [marca(29.7, 34.95, 2.42, 3.05, null, { sale: .95 })],
  }),
  // Torre de ladrillo con la cartela «M.Z.» en el hastial.
  lote(35, 40.4, 17.2, 0xb4694c, {
    fondo: 11, ...ladrillo, pinta: [[35, 40.4, 3.4, 17.2, 0xf3e4da, 'ladrillo', 2.3, 1.2], [35, 40.4, .02, 3.4, 0xd9cbb2]],
    costados: [['izq', 0, 11, 15.2, 17.2, 0xf2d9c9, [], 'ladrillo'], ['der', 0, 11, 3.6, 17.2, 0xf2d9c9, [], 'ladrillo']],
    cuerpos: [[37.4, 39.3, 17.2, 18, -.4, .1, 0xc88f62], [35, 40.4, 3.3, 3.6, 0, .5, 0xd9cbb2], ...[6.1, 8.7, 11.35, 14].map((y) => [35, 40.4, y - .2, y, 0, .2, 0xd8b18c]), [35, 40.4, 17.1, 17.3, -.2, .3, 0xd8b18c]],
    vent: [[35.8, 39.7, 3.95, 5.6, 0x4a372e, { hojas: 5, tile: 'cristal' }], ...[[6.5, 8.2], [9, 10.7], [11.7, 13.1], [14.2, 15.5]].flatMap(([a, b]) => [[35.2, 37.5, a, b, 0x4a372e, { hojas: 3, tile: 'cortina', d: .02 }], [37.95, 40, a + .3, b, 0x4a372e, { hojas: 3, tile: 'cortina', d: .02 }]])],
    letreros: [[37.5, 39.2, 17.35, 17.95, 0xe3d6b4, [['M.Z.', .4, 0x6b3a2c]], { d: .14 }]],
    vanos: [['tablas', 35.35, .65, 2.1, 0x8a5a2c, .05], ['tablas', 36.35, .65, 2.1, 0x8a5a2c, .05], ['electro', 37.35, 1, 2.1, 0x6a5a4a, .05], ['cortina', 38.8, 1.45, 2.1, 0x9aa0a2, .05]],
    placas: [[39.95, 1.5, .45, .6, 0xd8d6cf, .05]],
  }),
  // Distribuidora Esperanza: casa baja gris y la valla de Sony en el tejado.
  lote(40.4, 50.1, 3.6, 0x5a5a5c, {
    vanos: [['tablas', 41.65, .75, 1.85, 0x3a2c28, .05], ['tablas', 43.7, .65, 1.85, 0x4a372e, .05], ['tablas', 45.15, .9, 1.85, 0x4a372e, .05], ['tablas', 46.6, .65, 1.85, 0x4a372e, .05], ['electro', 48.75, 1.75, 1.95, 0x3a3634, .05]],
    capotas: [marca(40.9, 50, 2.42, 3.25, 'DISTRIBUIDORA ESPERANZA', { sale: .9 })], bandas: [[3.55, .14, 0x9a8f86, .16]], medidores: [[45.85, 1.5, .34, .4]],
    letreros: [[46.3, 49.9, 3.9, 7, 0x7d7a74, [['SONY', .72, tiza, .35], ['MAKE.BELIEVE', .26, tiza, -.4]], { d: -.25, d0: -.4 }]],
  }),
  // Casa salmón de pretil de teja, con el balcón metido.
  lote(50.1, 58.3, 5.5, 0xe0a88a, {
    cuerpos: [[50.1, 58.3, 5.05, 5.5, -.1, .3, 0x7a3a34], [50.1, 58.3, 2.75, 2.95, 0, .3, 0x6a3a44], [53.3, 57.9, 2.95, 5.05, .015, .02, 0xb98468]],
    lineas: [[50.1, 58.3, 5.1, 5.45, .3, 0xdcd3c4, true]],
    vent: [[50.8, 52.8, 3.6, 4.75, 0x4a372e, { hojas: 3, tile: 'cortina', recerco: 0xeadcc8 }], [54, 55, 3, 4.75, 0x4a372e, { hojas: 1, d: .025 }], [55.6, 57.4, 3.6, 4.75, 0x4a372e, { hojas: 3, tile: 'cortina', d: .025 }]],
    barandas: [[53.4, 57.8, 2.95, .32, .75, 0x7a4a5c, true]], asta: 53.2,
    zocs: [[52.4, 53.2, .3, 0x6b6460], [55.1, 56.4, .3, 0x6b6460]],
    vanos: [['reja', 51.35, 1.9, 2.15, 0x3a3634, .05, { reja: 0xc9c4b4 }], ['cortina', 54.15, 1.7, 2.1, 0x7d8284, .05], ['cortina', 57.25, 1.55, 2.1, 0x7d8284, .05]], medidores: [[52.85, 1.5, .3, .4]],
  }),
  // Edificio ocre de las vallas laterales: comerciales Lucy y Roset.
  lote(58.3, 69.6, 12, 0xd9b45c, {
    fondo: 12, ...ladrillo,
    costados: [['izq', 0, 12, 5.5, 13.5, 0xf2d9c9, [], 'ladrillo'], ['der', 0, 12, 3.5, 12, 0xf2d9c9, [], 'ladrillo'], ['izq', .6, 8.6, 6.2, 11.4, 0xe9edea, [['SAMSUNG', .85, 0x1b6fb0, 1.4]], undefined, .07], ['der', .4, 11.2, 4.6, 11, 0x3f9ac6, [['SAMSUNG', 1, tiza, 1.9]], undefined, .07]],
    cuerpos: [[58.3, 64.4, 12, 13.5, -12, 0, 0xe2c98c], [58.3, 69.6, 5.2, 12, 0, .7, 0xe3cd96], [58.3, 64.4, 12, 13.6, 0, .7, 0xe3cd96], [58.3, 64.4, 13.5, 13.7, -.2, .85, 0xeee3bd], [64.4, 69.6, 11.95, 12.15, -.2, .85, 0xeee3bd], ...[5.25, 7.85, 10.3].map((y) => [58.3, 69.6, y, y + .24, .7, .82, 0xeee3bd]), [62.95, 63.15, 5.3, 12, .7, .8, 0xeee3bd]],
    vent: [[59.2, 62.2, 3.5, 4.8, 0x2c3a4c, { hojas: 4, tile: 'cristal', tono: 0x54688c }], [63.4, 64.8, 3.5, 4.8, 0x2c3a4c, { hojas: 2, tile: 'cristal', tono: 0x54688c }], [66, 68.6, 3.5, 4.8, 0x2c3a4c, { hojas: 3, tile: 'cristal', tono: 0x54688c }],
      ...[[6.5, 7.75], [8.9, 10.1], [11.05, 11.85]].flatMap(([a, b]) => [[58.6, 59.5, a, b], [60.2, 62.7, a, b], [63.4, 65.1, a, b], [65.7, 67.1, a, b], [67.6, 69.4, a, b]].map((v) => [...v, 0x3a3230, { tile: 'cristal', tono: 0x8b949c, d: .72, poyo: 0xd8c288 }]))],
    vanos: [['tablas', 59.15, .75, 2.15, 0x9a6230, .05], ['electro', 61.25, 1.7, 2.3, 0x8a7a4c, .05], ['electro', 64.6, 2.6, 2.2, 0x8a7a4c, .05], ['electro', 67.6, 2.7, 2.2, 0x8a7a4c, .05]],
    capotas: [marca(59.5, 62.8, 2.75, 3.4, 'COMERCIAL LUCY', { sale: .8 }), marca(63, 66.2, 2.45, 3.1, 'COMERCIAL ROSET', { sale: .8 })],
    toldos: [[66.4, 69.4, 2.42, 2.95, .6, { c: 0xc03a5c, faldon: .28, lineas: [['LG    LG    LG', .15, tiza]] }]],
  }),
  // Casa rosa vieja, con portón en espiga.
  lote(69.6, 73.4, 3.4, 0xb0626a, {
    zoc: [.6, 0x9a8a7c, 'mamposteria'], bandas: [[3.36, .14, 0xc9b3a4, .24]], tejado: { tipo: 'chapa', sube: .7, vuelo: .3, color: 0x9a8f86 },
    vanos: [['espiga', 70.4, .8, 2.05, 0x8a4a34, .05], ['electro', 72.2, 1.45, 2.25, 0x6a4a44, .05]],
    letreros: [[71.2, 73.3, 2.86, 3.14, 0xeceae2, [['DAKO', .16, 0xb42a30, 0, -.65, .6], ['MABE', .15, 0x2b5fa5, 0, .65, .6]], { d: .1 }]],
  }),
  // Muro gris de una planta, con dos tiendas.
  lote(73.4, 83.8, 3.5, 0xa39c90, {
    cuerpos: [[82, 83.8, 3.5, 4.7, -4, 0, 0xa39c90], [73.4, 82, 3.45, 3.6, -.2, .12, 0x8a8378], [81.9, 83.8, 4.65, 4.8, -4.1, .12, 0x8a8378]],
    vanos: [['cortina', 75.5, 1.5, 2.1, 0x9aa0a2, .05], ['electro', 82.1, 1.45, 2.05, 0x5a5552, .05]], vent: [[82.35, 83.25, 3.78, 4.42, 0x5a4034, { poyo: 0xc9c2b2 }]],
    toldos: [[74.6, 76.5, 2.2, 2.6, .55, { c: 0xe9e7df, faldon: .15 }], [81.1, 82.95, 2.42, 3, .6, { c: 0x2a6fa8, faldon: .2 }]], tiras: [[81.1, 82.9, 2.4, celestes, .55]],
    lineas: [[76.6, 81, .9, 2.9, 1, 0x8f887c]], caliches: [[74, 81, .5, 3.1, 22, 0xafa899], [77, 81.5, 1.6, 3.2, 12, 0x958d80]],
  }),
  // Punto Entel, en la esquina de Cochabamba.
  lote(83.8, 89, 7.5, 0x9f9484, {
    fondo: 7.5, remate: 'losa', remateColor: 0x8d8478,
    pinta: [[86.8, 89, .02, 2.35, 0xeceeee], [86.8, 89, 2.35, 3.1, 0x2b7fc0], [84.3, 85.45, .05, 2.05, 0xb98f4c]],
    vent: [[84.7, 85.6, 5, 6.35, 0x6d3a34, { recerco: 0xe3d6b4 }], [87.2, 87.95, 5, 6.35, 0x6d3a34, { recerco: 0xe3d6b4 }]],
    textos: [['PUNTO', 87.55, 1.75, 1.2, .3, 0x2b6fa8, { d: .02 }], ['ENTEL', 88.35, 1.35, 1, .22, 0x2b7fc0, { d: .02 }]],
    lineas: [[84.3, 85.45, .2, 1.95, .36, 0x9a743c]], colgantes: [[88.75, 4.3, 5.5, .15, 1.05, 0x2b7fc0, [['ENTEL', .24, tiza]], { grueso: .16 }]],
  }),
]

// ---------------------------------------------------------------------
// Acera este, Ayacucho–Junín (b427), de norte a sur: el colegio Mariscal
// Sucre y los jardines de niños que comparten su manzana.
// ---------------------------------------------------------------------
// Todo el recinto se asienta en la misma cota, la del centro del pabellón.
const patio = [-1082.47, 993.85]
const esteAyacuchoJunin = [
  // Edificio de laja de la esquina redonda de Ayacucho, en la cota de su
  // frente principal (lajaPortilloAyaM).
  lote(3.3, 14.2, 13.6, 0xcfc4b0, {
    ...propio, nivelar: [-1061.73, 934.9],
    vent: [...[[8.7, 10.5], [12, 13.6]].map((v) => [...v, 4.3, 6.05, 0x3f3431, { tile: 'cristal', hojas: 2, filas: [] }]),
      ...[7.35, 10.55].flatMap((y) => [[8.4, 10.7], [11.7, 14]].map((v) => [...v, y, y + 2.2, 0x4a3a34, { d: .97, tile: y > 10 ? 'cortina' : 'cristal', tono: y > 10 ? 0xd98a7c : 0xb9c2c4, hojas: 2, filas: [], poyo: 0xd3cbb9 }]))],
    vanos: [['ventana', 9.25, 1.5, 1.4, 0xcfc4ac, 1.85, { hojas: 3 }], ['puerta', 11, 1, 3.05, 0x9a6230, .06, { hojas: 2 }], ['cortina', 12.85, 2.1, 3.1, 0x6e3a38, .06]],
    garabatos: [[7, 8.2, 1.95, 0x5f7f96]],
  }, 'cementoWashN'),
  // Casa beige de carpintería roja.
  lote(14.2, 27.3, 8.4, 0xd3c2a2, {
    cuerpos: [[14.2, 23.5, 8.4, 8.9, -.25, .02, 0xcdbb98]], bandas: [[4.52, .14, 0xe0d3b8, .16], [8.36, .12, 0xe0d3b8, .1]],
    caliches: [[14.4, 27.1, .6, 8.2, 46, 0xdccfb4]], zoc: [.55, 0xa89b84, 'mamposteria'],
    vent: [[15.2, 17.5, 4.8, 6.2, 0x8a3a2c, { hojas: 3, filas: [.66], tile: 'cristal', tono: 0xb9c2c4 }], [18.6, 20.9, 4.8, 6.2, 0x8a3a2c, { hojas: 3, filas: [.66], tile: 'cristal', tono: 0xb9c2c4 }], [22, 25.9, 4.8, 6.2, 0x8a3a2c, { hojas: 5, filas: [.66], tile: 'cristal', tono: 0xb9c2c4 }]],
    vanos: [['reja', 16.25, 2.2, 1.55, 0x8a3a2c, .85, { hojas: 3, reja: 0x8a3a2c }], ['reja', 19.55, 2.2, 1.55, 0x8a3a2c, .85, { hojas: 3, reja: 0x8a3a2c }], ['puerta', 22.9, 1.35, 2.4, 0x7a2c30, .06, { hojas: 2 }], ['puerta', 24.9, 1.55, 2.4, 0x7a2c30, .06, { hojas: 2, mont: .4 }]],
  }),
  // Jardines de niños: muro, portón rojo y dos grandes árboles detrás.
  lote(27.3, 39.2, 3, 0xe8e2cf, {
    ...propio, nivelar: patio,
    letreros: [[30.9, 33.5, 2.78, 3.55, 0xe9e7da, [['JARDÍN DE NIÑOS', .16, 0x2f7a4d, .24], ['OSCAR ALFARO', .19, 0x2f7a4d, .02], ['TURNO DE LA TARDE', .11, 0x5a5a5a, -.23]], { d: .22, d0: .12 }],
      [33.6, 36.2, 2.78, 3.55, 0x2f7f9c, [['KINDER JOSÉ VÍCTOR', .15, tiza, .24], ['ZACONETA', .2, tiza, .02], ['TURNO DE LA MAÑANA', .11, tiza, -.23]], { d: .22, d0: .12 }]],
    vanos: [['chapa', 33.55, 3.4, 2.4, 0x9a4238, .05, { hojas: 4 }]], garabatos: [[29, 31, 1.4, 0x5a5a58], [36, 38.4, 1.4, 0x4a4a4c]],
  }, 'jardinWashN'),
  // Portería: ladrillo calado y gran faldón verde.
  lote(39.2, 46.5, 6.2, 0xe4dcc2, { ...propio, nivelar: patio }, 'porteriaWashN'),
  // Pabellón de aulas y patio cubierto.
  lote(46.5, 85.8, 10.35, 0xdfe4e6, { ...propio, nivelar: patio }, 'aulasWashN'),
  lote(85.8, 90, 7.75, 0xe9ebe9, { ...propio, nivelar: patio }, 'torreSucreWashN'),
]

export const washingtonNorte = [
  ...cuadra(wash, aya, jun,
    acera(-1078.78, 928.81, oesteAyacuchoJunin, { postes: [4, 16.5], semaforo: 'fin' }),
    acera(-1095.64, 1014.7, esteAyacuchoJunin, { postes: [2.4, 35.7, 82.8] })),
  ...cuadra(wash, cocha, aya, acera(-1048.79, 836.87, oesteCochabambaAyacucho, { postes: [30, 62] })),
  ...cuadra(wash, caro, cocha,
    acera(-1015.71, 741.28, oesteCaroCochabamba, { postes: [31, 64] }),
    acera(-1035.38, 830.27, esteCaroCochabamba, { postes: [25.8, 41, 85] })),
]
