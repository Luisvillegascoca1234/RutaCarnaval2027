// Calle curva al sur de Murguía: prolonga Washington hasta el remate de Aldana
// y recoge al oeste el arranque de las gradas del cerro.
import { acera, cuadra } from './predios'
import { casa } from './juninMercado'

// Medidas sobre panorámicas de julio y agosto de 2015 rectificadas en el plano
// de cada muro (ver fuentes-centro.md): la escala vertical se corrigió con las
// puertas. s son metros de izquierda a derecha mirando desde la calle, así que
// la acera oeste empieza en el sur y la este en el norte. En ninguna
// panorámica se lee el nombre de la vía; se usa el de la calle que continúa.
// Las casas de las gradas sólo se ven de lejos: alzados estimados.
const wash = 'WASHINGTON', mur = 'MURGUÍA', aldana = 'ALDANA', gradas = 'GRADAS DEL CERRO'
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
const techada = { customRoof: true, sinPlaca: true }
const nogal = 0x4a332a, granate = 0x7a2f30, hueso = 0xeeece4, tinta = 0x2b2c30, pardo = 0x5a4034
const ventana = (s, b, y0, h, c = pardo, o = {}) => ['ventana', s, b, h, c, y0, o]
const reja = (s, b, y0, h, c = pardo, o = {}) => ['reja', s, b, h, c, y0, o]
const puerta = (s, b, h, c = pardo, o = {}, y0 = .1) => ['puerta', s, b, h, c, y0, o]
const chapa = (sube, vuelo, color, o = {}) => ({ tipo: 'chapa', sube, vuelo, color, ...o })
const sobria = { aparcar: [], postes: [], arboles: [] }
// El mapa no da nombre a la vía: su eje se busca entre las calles sin rótulo.
const sinRotulo = { ...sobria, eje: '' }

export const murguiaSur = [
  ...cuadra(wash, mur, aldana,
    // Oeste: jardín de la iglesia, casa amarilla de zócalo de piedra.
    acera(-1246.5, 1434.9, [casa(12.86, 26.13, 6, 0xf0efea, libre, 'iglesiaMgS')], sobria),
    acera(-1248.03, 1448.08, [
      casa(10.4, 12.86, 3, 0xf0efea, libre, 'vergelMgS'),
      casa(2, 10.4, 6.7, 0x9a8468, techada, 'amarillaMgS'),
      casa(0, 2, 3.6, 0xb05a42, { ...techada, tejado: chapa(.8, .3, 0x9c8a80) , zoc: [.8, 0xd9cdb0], vanos: [puerta(1.1, 1, 2.2, granate, { hojas: 1 }, .15)], garabatos: [[.1, .6, 1.3, tinta]] }),
    ], sinRotulo),
    acera(-1244.86, 1460.54, [
      casa(29, 38.86, 3.6, 0xb05a42, techada, 'terracotaMgS'),
      casa(18, 29, 5.5, 0xcfc6b4, techada, 'casonaMgS'),
      casa(7, 18, 6.5, 0xd8c8a2, techada, 'ceramicaMgS'),
      casa(4, 7, 2.9, 0xa3947f, libre, 'calaminaMgS'),
      casa(0, 4, 4.2, 0xa59681, techada, 'rugosaMgS'),
    ], { eje: '', aparcar: [22], postes: [.6], arboles: [] }),
    acera(-1227.25, 1495.18, [
      casa(22.6, 24.36, 4.2, 0xa59681, { ...techada, tejado: chapa(1.1, .15, 0x8f8478), bandas: [[3.3, .06, 0x8d7d68, .05]], desconchones: [[22.6, 23.1, .2, 3.9, 14, 0x8a765e]], placas: [[23.6, .6, .42, .6, 0x4d4842]] }),
      casa(17, 22.6, 8.5, 0xa9d3bd, techada, 'verdeMgS'),
      casa(11, 17, 4.4, 0x9a8468, techada, 'desconchadaMgS'),
      casa(1, 11, 8.7, 0xc59a80, techada, 'naranjaMgS'),
    ], { eje: '', aparcar: [], postes: [12.4], arboles: [] }),
    acera(-1220.45, 1518.57, [
      casa(38.5, 42.1, 8.7, 0xc59a80, techada, 'naranjaSurMgS'),
      casa(34.5, 38.5, 4.3, 0xb05a42, techada, 'portonRojoMgS'),
      casa(23, 34.5, 7.4, 0xd59a94, libre, 'rosaMgS'),
      casa(10.5, 23, 7.9, 0xe9e7df, libre, 'chaletMgS'),
      casa(0, 10.5, 8, 0xb06a52, techada, 'miradoresMgS'),
    ], { eje: '', aparcar: [], postes: [40.6], arboles: [] }),

    // Este: chalé de la verja, cuerpos blancos, ladrillo crema, portones,
    // casa larga, ocre, tapias y la parda de la almena.
    acera(-1236.13, 1437.5, [
      casa(0, 26.5, 6.1, 0xe9e7e0, libre, 'verjaMgS'),
      casa(26.5, 33.3, 6.9, 0xe6e4dd, techada, 'azulesMgS'),
      casa(33.3, 40.5, 4, 0xdedbd2, techada, 'arcoMgS'),
      casa(40.5, 44.64, 5.9, 0xe9e7e0, techada, 'toldoMgS'),
    ], { aparcar: [5, 15], postes: [16.6], arboles: [33.4] }),
    acera(-1237.35, 1447.98, [casa(1.7, 13.5, 6.6, 0xeceae4, techada, 'curvaMgS')], { aparcar: [5], postes: [], arboles: [] }),
    acera(-1234.93, 1456.68, [casa(-9.03, 0, 6, 0xd9c08c, techada, 'cremaMgS')], sinRotulo),
    acera(-1217.35, 1491.26, [
      casa(0, 7, 6, 0xd9c08c, techada, 'cremaMgS'),
      casa(7, 12.5, 3.9, 0xa8a49b, libre, 'portonRejaMgS'),
      casa(12.5, 17.3, 9.6, 0xb4604a, techada, 'torreLadrilloMgS'),
      casa(17.3, 32.6, 5, 0xb5a78f, techada, 'espigaMgS'),
      casa(32.6, 35.7, 4.8, 0xb8aa94, { ...techada, tejado: chapa(.8, .25, 0xa9adab), zoc: [.35, 0x9a917f, 'piedra'], vanos: [reja(33.95, 1.4, 1.6, .85, nogal, { reja: 0xd8d5cc })], tubos: [[32.75, .3, 4.6]], placas: [[34.9, .75, .45, .6, 0x4d4842]] }),
      casa(35.7, 38.79, 4.3, 0xdcdad3, { ...techada, tejado: chapa(.5, .1, 0x9a8a80), bandas: [[3.2, .12, 0xa05a50, .1], [4.22, .12, 0xa05a50, .12]], vanos: [reja(37.1, 1.6, .9, 1.55, nogal, { reja: 0x3a3534, hojas: 2 })], desconchones: [[35.8, 38.7, .1, 1, 16, 0xb0a999], [35.8, 38.7, 3.3, 4.1, 10, 0xb9b3a6]] }),
    ], { eje: '', aparcar: [27], postes: [2.6], arboles: [] }),
    acera(-1209.97, 1516.67, [
      casa(0, 8.2, 4.6, 0xd59a58, techada, 'ocreMgS'),
      casa(8.2, 22.3, 2.9, 0xb7654c, libre, 'tapiaRojaMgS'),
      casa(22.3, 26.46, 4.6, 0xe7e4dc, { ...techada, tejado: chapa(.5, .08, 0x9a8a80), bandas: [[4.5, .22, 0xc07a48, .14]], vanos: [['porton', 23.75, 2.5, 2.4, granate, .1, {}]], desconchones: [[25.1, 26.4, .2, .9, 8, 0xb9b3a6]] }),
    ], { eje: '', aparcar: [6], postes: [], arboles: [] }),
    acera(-1206.48, 1562.48, [
      casa(0, 2.3, 4.6, 0xe7e4dc, { ...techada, tejado: chapa(.5, .08, 0x9a8a80), bandas: [[4.5, .22, 0xc07a48, .14]], pinta: [[0, 2.3, .55, 2, 0xe9cfc0, 'ladrillo', 2.3, 2.1]], vanos: [reja(1.1, 1.9, .8, 1.35, granate, { reja: 0x5a2a2a, hojas: 3, marco: hueso, ancho: .1 })] }),
      casa(2.3, 8.6, 6.3, 0xa39480, techada, 'almenaMgS'),
      casa(8.6, 20, 4.4, 0xe4e2da, techada, 'silleriaMgS'),
      casa(20, 26.7, 6.2, 0xe9e7df, techada, 'persianaMgS'),
      casa(26.7, 45.94, 3.2, 0xa08a6e, libre, 'tapiaTejaMgS'),
    ], { eje: '', aparcar: [28], postes: [], arboles: [] })),
  ...cuadra(aldana, wash, 'PRESIDENTE MONTES',
    // Tapia de adobe que dobla la esquina y muro alto sin vanos.
    acera(-1188.55, 1569.92, [
      casa(0, 10, 3.1, 0xa08a6e, libre, 'tapiaTejaMgS'),
      casa(10, 19.41, 4.6, 0x8f7b62, libre, 'muroPardoMgS'),
    ], sinRotulo)),
  // Orillas de las gradas, de abajo arriba: costado de la casa de ladrillo
  // y, enfrente, portón gris, muro de adobe y casas escalonadas.
  ...cuadra(gradas, wash, 'CERRO',
    acera(-1217.26, 1560.55, [
      casa(0, 9, 5.4, 0xd9c79c, { ...techada, tejado: chapa(.9, .3, 0xa39a90), vanos: [ventana(2.2, 1.3, 3.5, 1.2), ventana(6.4, 1.3, 3.5, 1.2), puerta(4.4, 1, 2.2), reja(7, 1.3, 1, 1.2)] }),
      casa(9, 19.5, 6.8, 0xe3e0d6, { ...techada, tejado: chapa(1, .3, 0xa9adab), vanos: [ventana(11.4, 1.5, 4.2, 1.3), ventana(15, 1.5, 4.2, 1.3), ventana(18, 1.2, 4.2, 1.3), puerta(13.2, 1, 2.2, granate), reja(16.6, 1.5, 1.1, 1.2)] }),
      casa(19.5, 30, 4.6, 0xc2a883, { ...techada, tejado: { tipo: 'teja', sube: 1.1, vuelo: .4, color: 0xa5745a }, vanos: [reja(21.6, 1.1, 1.2, 1.2), puerta(24.6, 1.1, 2.3), reja(28, 1.1, 1.2, 1.2)], desconchones: [[19.8, 29.8, .1, 1.2, 22, 0x9f8566]] }),
      casa(30, 39.5, 6.4, 0xb9ad9b, { ...techada, tejado: chapa(.9, .3, 0x8f8478), vanos: [ventana(32.4, 1.3, 4, 1.2), ventana(36.8, 1.3, 4, 1.2), puerta(34.4, 1, 2.2, granate), reja(37.4, 1.2, 1.1, 1.1)], desconchones: [[30.2, 39.3, .2, 3, 26, 0xa2937d]] }),
      casa(39.5, 49.6, 7.2, 0xa89a88, { ...techada, tejado: chapa(.8, .2, 0x9d9890), pinta: [[39.5, 49.6, 3.4, 7.1, 0xe6d6c8, 'ladrillo', 2.3, 2.1]], vanos: [ventana(42.4, 1.2, 4.6, 1.2), ventana(46.6, 1.2, 4.6, 1.2), reja(44.4, 1.2, 1.3, 1.1)], garabatos: [[47.2, 49, 1.4, 0x3f5f6f]] }),
      casa(49.6, 59.57, 8, 0xb06a52, techada, 'costadoLadrilloMgS'),
    ], { ...sobria, sinEje: true })),
  ...cuadra(gradas, 'CERRO', wash,
    acera(-1284.4, 1548.77, [
      casa(59, 71.24, 6.4, 0xb79a72, { ...techada, tejado: { tipo: 'teja', sube: 1.2, vuelo: .4, color: 0x9b6a50 }, vanos: [ventana(62, 1.2, 4, 1.2), ventana(67, 1.2, 4, 1.2), puerta(64.6, 1, 2.2, granate), reja(68.6, 1.2, 1.1, 1.1)], desconchones: [[59.3, 71, .2, 5.8, 40, 0x9a7f5c]] }),
      casa(48, 59, 7, 0xecebe5, { ...techada, tejado: chapa(1, .3, 0xb3b7b5), vanos: [ventana(50.6, 1.5, 4.4, 1.3), ventana(55.6, 1.5, 4.4, 1.3), puerta(53.2, 1, 2.2), reja(56.8, 1.4, 1.1, 1.2)], bandas: [[3.4, .1, 0xc9c7bf, .1]] }),
      casa(37.5, 48, 9, 0xb5725c, { ...techada, tejado: chapa(1.1, .3, 0x9c8f84), pinta: [[37.5, 48, 3.1, 8.9, 0xf0e2d6, 'ladrillo', 2.3, 2.1], [37.5, 48, 0, 3.1, 0xdedacf]], vanos: [ventana(40, 1.4, 4, 1.3), ventana(45, 1.4, 4, 1.3), ventana(40, 1.4, 6.8, 1.3), ventana(45, 1.4, 6.8, 1.3), puerta(42.4, 1, 2.2, 0x3f6a50), reja(45.6, 1.4, 1.1, 1.2)] }),
      casa(26, 37.5, 4.6, 0xd8c79a, { ...techada, tejado: chapa(1, .35, 0x9c8f84), vanos: [puerta(28.4, 1, 2.2), reja(31.6, 1.3, 1.1, 1.2), reja(35, 1.3, 1.1, 1.2)], desconchones: [[26.2, 37.3, .1, .9, 18, 0xb9a378]] }),
      casa(9.4, 26, 4.2, 0x9c8468, libre, 'adobeGradasMgS'),
      casa(6, 9.4, 3, 0xb4aa9b, { ...techada, retiro: .2, tejado: chapa(.3, .1, 0x9a8a80), bandas: [[2.85, .5, 0xbdb4a5, .1]], vanos: [['porton', 7.7, 2.7, 2.5, 0xb4b1ab, .1, {}]] }),
      casa(0, 6, 4.25, 0x9b8a72, { ...techada, sinPlaca: true, tejado: chapa(.7, .3, 0x8f8d86), vanos: [reja(1.6, 1.1, 1.5, 1.15, 0x7a3a34, { reja: 0x3a3230, hojas: 1 })], medidores: [[5.3, 1.6]], bajantes: [[5.2, 1.8, 4, 0x6b6560]], garabatos: [[3, 4.8, 1.8, 0xd3dfe0], [3.3, 5, 1.3, 0xc9d2d2]] }),
    ], { ...sobria, sinEje: true }),
    acera(-1216.01, 1568.73, [casa(0, 3.08, 4.25, 0x9b8a72, { ...techada, tejado: chapa(.7, .3, 0x8f8d86), garabatos: [[.5, 2.4, 1.5, tinta]] })], { ...sobria, sinEje: true })),
]
