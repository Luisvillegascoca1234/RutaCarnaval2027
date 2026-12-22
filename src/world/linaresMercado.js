import { acera, cuadra } from './predios'
import { casa, del, esquina, libre, propia, techada, visto } from './piezasLinaresMercado'

// Linares de Junín a Ayacucho, el quiebro que baja a la avenida Cívica y la
// manzana de Petot por Junín y por Ayacucho. Linares y Junín se midieron
// sobre las panorámicas rectificadas de agosto de 2015. En Ayacucho no entra
// ninguna: las casas de los cruces están observadas y las del centro de la
// cuadra se estiman con las vistas oblicuas y la ortofoto. Ver
// fuentes-centro.md.
const linares = 'LINARES', junin = 'JUNÍN', ayacucho = 'AYACUCHO', petot = 'PETOT', civica = 'AV. CÍVICA'
// Cota común de las dos calles en cada esquina, para que alero y fajas sigan.
const cotaVerde = [-1377.5, 915.4], cotaMalva = [-1338.4, 840.2]
const pardo = 0x5a3428, claro = 0xe6e2d6

export const linaresMercado = [
  // Linares (Ayacucho → Junín).
  ...cuadra(linares, ayacucho, junin,
    // Acera oeste: s=0 en Junín.
    acera(-1349.26, 834.29, del(
      propia(0, 13.3, 'casaVerdeLinM', 4.25, 0xe3d3a5, { ...esquina, ...techada, fondo: 7, nivelar: cotaVerde }),
      propia(13.3, 23.65, 'balconVerdeLinM', 7, 0xe3d3a5),
      propia(23.65, 32.85, 'viseraLinM', 7, 0xb9822f, libre),
      propia(32.85, 41.3, 'rojaLinM', 6.3, 0xa9242c, techada),
      propia(41.3, 47.55, 'encofradoLinM', 13, 0xa86a52, libre),
      propia(47.55, 60.5, 'duraznoLinM', 6.2, 0xdcb58c, techada),
      propia(60.5, 71.3, 'blancaLinM', 7.1, 0xecebe5),
      propia(71.3, 87.4, 'torreRombosLinM', 19, 0xcb9a45, { ...libre, ...esquina, nivelar: [-1349.3, 834.3] }),
    ), { aparcar: [21, 37, 56, 70], postes: [30, 62] }),
    // Acera este: s=0 en Ayacucho.
    acera(-1366.67, 919.52, [
      propia(0, 18.2, 'torreAyacuchoLinM', 16.6, 0xa58d8b, { ...libre, ...esquina, nivelar: cotaMalva }),
      propia(18.2, 26.55, 'volumenRojoLinM', 5.4, 0xd9a59a),
      propia(26.55, 34.4, 'tapiaRosaLinM', 2.55, 0xdab0a4, libre),
      propia(34.4, 43, 'torreCremaLinM', 16.9, 0xe9dcb4, libre),
      propia(43, 48.95, 'miradorOscuroLinM', 9.15, 0xcfc0a8, libre),
      propia(48.95, 57.1, 'curvoBlancoLinM', 18.9, 0xefeeea, libre),
      propia(57.1, 68.6, 'casaCartelasLinM', 7, 0xb56a70, libre),
      propia(68.6, 75.35, 'virgenSocavonLinM', 18.5, 0xb8453c, libre),
      propia(75.35, 86.13, 'tapiaGrisLinM', 3.4, 0xa5a199, { ...libre, ...esquina }),
    ], { postes: [5.5, 33.5, 69, 81.5] }),
  ),

  // Quiebro de Linares hacia la avenida Cívica: s=0 en el extremo oeste. Las
  // casas que siguen al bajar las dibuja juninCorner.js.
  ...cuadra(junin, civica, linares,
    acera(-1377.06, 917.17, [
      casa(0, 4.5, 5.2, 0xb1c4b9, { tejado: { tipo: 'chapa', sube: .8, vuelo: .4, color: 0x8a5a50, fondo: 6 }, zoc: [1.7, 0x93a59d], v: [['ventana', 2.7, 3.6, 2.55, 4.05, 0x2f3a36, { tile: 'visillo', cuadros: 4, poyo: 0x9fb3aa }]], roturas: [[.3, 4.3, 1.9, 4.8, 9, 0xd9cfae], [.3, 4.3, 1.8, 3.4, 6, 0x9fb5ab]], bajantes: [[4.4, 1.3, 4.9, 0x8fa39a]], garabatos: [[2.6, 3.5, 2.2, 0x2a2a2c]] }),
      propia(4.5, 13.9, 'casaVerdeQuiebroLinM', 4.25, 0xe3d3a5, { ...esquina, ...techada, fondo: 7, nivelar: cotaVerde }),
    ], { postes: [8.8], aparcar: [] }),
  ),

  // Junín (Linares → Petot), acera norte en sus dos tramos.
  ...cuadra(junin, linares, petot,
    acera(-1336.71, 931.72, [
      propia(0, 6.3, 'kioscoLinM', 3.55, 0xa3a49a, { ...libre, ...esquina }),
      propia(6.3, 13.85, 'bandasNaranjasLinM', 16.3, 0xf0ece2, libre),
      propia(13.85, 25.7, 'adobeVallaLinM', 4, 0xd6c79c, { ...techada, fondo: 7.2 }),
      propia(25.7, 36.1, 'hotelSocavonLinM', 12.7, 0xf0ece0, libre),
    ], { postes: [12.4], aparcar: [], baldosas: true }),
    acera(-1285, 949.36, [
      propia(3.1, 15, 'emisaLinM', 3.4, 0x24569c, { ...techada, fondo: 6.8 }),
      propia(15, 25, 'camaimLinM', 7.4, 0xd9a45c, { ...techada, fondo: 7.4 }),
      propia(25, 35.4, 'casitaNaranjaLinM', 2.35, 0xe09a52, { ...techada, fondo: 6.8 }),
      propia(35.4, 45.4, 'recercosRojosLinM', 11.9, 0xe3d3ae, libre),
      propia(45.4, 50.4, 'garajeOnduladoLinM', 5.6, 0xe0c4a2, libre),
      propia(50.4, 57.4, 'casaPetotLinM', 6.9, 0xdfc09a),
      propia(57.4, 60.5, 'codoPetotLinM', 4.7, 0xdfc09a, { ...esquina, nivelar: [-1285, 949.36] }),
    ], { postes: [11.3, 50], aparcar: [28] }),
  ),

  // Ayacucho (Linares → Petot).
  ...cuadra(ayacucho, linares, petot,
    // Acera norte: s=0 en Linares.
    acera(-1255.37, 856.34, [
      propia(0, 13.6, 'pinoLinM', 11.2, 0xcaa25a, { ...libre, ...esquina }),
      casa(13.6, 19, 3.5, 0xcfc5b2, { tejado: { tipo: 'chapa', sube: .8, vuelo: .4, color: 0xa3a29c }, zoc: [.6, 0x8f8678, 'mamposteria'], v: [['ventana', 14.3, 15.4, 1.3, 2.5, pardo, { tile: 'visillo' }], ['puerta', 16.4, 17.5, .1, 2.4, 0x5a4a40]], bajantes: [[18.8, .2, 3.3, 0x8a8a84]] }),
      propia(19, 30, 'obraAyacuchoLinM', 25.8, 0xb06a52, libre),
      casa(30, 34.6, 3.6, 0xc4c2ba, { remate: 'pretil', remateColor: 0xaaa79e, zoc: [.8, 0x8b8a86], v: [['cortina', 30.9, 33.3, .1, 2.5, 0x8f9896], ['bloque', 31, 33.2, 2.7, 3.05, 0xa9b9b2]], roturas: [[30.2, 34.4, 1, 3.3, 7, 0xb3afa5]] }),
      casa(34.6, 39.5, 4.1, 0xe4e1d8, { tejado: { tipo: 'chapa', sube: .8, vuelo: .4, color: 0x9a938a }, zoc: [1, 0x8f9290], v: [['puerta', 35.3, 36.2, .1, 2.4, pardo], ['ventana', 37, 38.6, 1.4, 2.6, pardo, { tile: 'visillo' }]], bajantes: [[39.3, .3, 3.9, 0x8a8a84]] }),
      casa(39.5, 45, 4, 0xd9cba8, { tejado: { tipo: 'onda', sube: .7, vuelo: .35, color: 0xaaa9a2 }, zoc: [1.15, 0x5f7a68], v: [['tablas', 40.4, 41.3, .1, 2.5, 0x55483f], ['tablas', 42.3, 43.2, .1, 2.6, 0x4a4a46], ['ventana', 43.8, 44.5, 1.5, 2.6, 0x55483f]], roturas: [[39.7, 44.8, 1.3, 3.6, 12, 0xc4b48f], [39.7, 44.8, .2, 1, 5, 0x8f9a8a]] }),
      casa(45, 48.8, 3.7, 0x6f5a45, { tejado: { tipo: 'teja', sube: .25, vuelo: .25, color: 0x7a6552, fondo: .9 }, fondo: 1, zoc: [.4, 0x6a5f54, 'mamposteria'], roturas: [[45.2, 48.6, .5, 3.4, 16, 0x5f4c3a], [45.2, 48.6, .6, 3.3, 9, 0x7f6850]], bajantes: [[45.4, .1, 3.4, 0xa88a5f]] }),
      propia(48.8, 66.5, 'dosCuerposLinM', 9.1, 0xe9e6df, libre),
      propia(66.5, 84.84, 'vivaLinM', 6.1, 0xe6ddd2, { ...techada, ...esquina, fondo: 8.2, nivelar: [-1255.37, 856.34] }),
    ], { postes: [17, 47.5, 72.8], aparcar: [36, 56, 77] }),
    // Acera sur: s=0 en Petot.
    acera(-1339.28, 837.86, del(
      propia(0, 8.6, 'esquinaVidrioLinM', 5.75, 0xe9e8e3, { ...esquina, nivelar: [-1258.69, 866.41] }),
      propia(8.6, 14.8, 'aleroOcreLinM', 5, 0xe6dccb, { ...techada, fondo: 6 }),
      casa(14.8, 25.8, 5.4, 0xe9e5db, { tejado: { tipo: 'teja', sube: 1.3, vuelo: .45, color: 0xb0604c }, zoc: [2.2, 0xcf8a4a], bandas: [[2.2, .16, claro, .1]], v: [['ventana', 15.8, 17.6, 3.1, 4.3, pardo, { hojas: 3 }], ['ventana', 19.1, 20.9, 3.1, 4.3, pardo, { hojas: 3, tile: 'cortina' }], ['ventana', 22.6, 24.6, 3.1, 4.3, pardo, { hojas: 3 }], ['porton', 16, 18.4, .1, 2.05, 0x6a4030, { cuart: 4 }], ['puerta', 19.8, 20.7, .1, 2.05, pardo], ['reja', 22.4, 24.4, .95, 1.95, pardo, { hojas: 3 }]], bajantes: [[25.6, .2, 5.1, 0x8a8a84]] }),
      casa(25.8, 42.7, 4.6, 0xb9ab98, { tejado: { tipo: 'chapa', sube: 1.5, vuelo: .35, color: 0x9fa3a2, fondo: 9 }, fondo: 9, zoc: [.6, 0x8f8577, 'mamposteria'], pilastras: [[25.95, .3, 0xa89a87, .08], [31.4, .3, 0xa89a87, .08], [37, .3, 0xa89a87, .08], [42.55, .3, 0xa89a87, .08]], v: [['chapa', 27.2, 30.4, .1, 3.2, 0x6f7f86, { hojas: 4 }], ['tablas', 32.6, 33.6, .1, 2.3, 0x5a4538], ['bloque', 34.3, 36.3, 2.9, 3.6, 0xa9b9b2], ['bloque', 38, 41.4, 2.9, 3.6, 0xa9b9b2]], roturas: [[26.2, 42.4, .8, 4.2, 20, 0xaa9b87]] }),
      propia(42.7, 54, 'naranjaFajasLinM', 3, 0xd9772a, libre),
      propia(54, 60, 'terrazaRayasLinM', 11.2, 0xb9836c, visto),
      casa(60, 65.8, 5.6, 0xd9cdb6, { remate: 'losa', remateColor: 0xb9b0a0, bandas: [[2.75, .14, 0xc2b69f, .08]], zoc: [.6, 0x8f8678, 'piedra'], v: [['ventana', 60.8, 62.4, 3.6, 4.8, pardo, { hojas: 3, tile: 'cortina' }], ['ventana', 63.3, 65, 3.6, 4.8, pardo, { hojas: 3 }], ['porton', 60.6, 62.9, .1, 2.4, 0x6a5044, { cuart: 4 }], ['puerta', 63.9, 64.8, .1, 2.35, pardo]] }),
      casa(65.8, 71.4, 5.2, 0xc99a86, { tejado: { tipo: 'chapa', sube: .8, vuelo: .4, color: 0x8f8078 }, bandas: [[2.65, .12, claro, .08]], zoc: [.7, 0x8a7568], v: [['ventana', 66.5, 68, 3.3, 4.4, claro, { hojas: 2 }], ['ventana', 69, 70.6, 3.3, 4.4, claro, { hojas: 3, tile: 'cortina' }], ['cortina', 66.4, 68.6, .1, 2.35, 0x9aa09c], ['puerta', 69.5, 70.4, .1, 2.3, pardo]], medidores: [[69, 1.6]] }),
      propia(71.4, 85.5, 'torreAyacuchoSurLinM', 16.6, 0xa58d8b, { ...libre, ...esquina, nivelar: cotaMalva }),
    ), { postes: [14.8, 40, 66], aparcar: [22, 48] }),
  ),
]
