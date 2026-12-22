import { cuadra, acera, predio } from './predios'

// Mercado de arriba: Caro y Cochabamba entre Petot y Camacho. Los anchos y
// los huecos salen de las panorámicas de julio de 2015 rectificadas sobre la
// línea municipal; suman lo que mide cada arista con dos o tres metros de
// error repartido. Los predios van de Petot a Camacho. En los estilos, a=0 es
// la izquierda mirando desde la calle: Camacho en las aceras sur y Petot en
// las norte. Las siete ochavas están en ochavas.js.
const caro = 'CARO', cocha = 'COCHABAMBA', petot = 'PETOT', cam = 'CAMACHO'
// Las dos calles bajan hacia el este: cada casa se nivela a su frente, y las
// de esquina comparten la cota del vértice con su ochava.
const casa = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { plainRoof: true, roof: 'flat', sinBajante: true, nivelar: true, ...extras })
const propia = { customRoof: true }
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
const vertice = (x, z, extras = {}) => ({ nivelar: [x, z], sinPlaca: true, ...extras })

// Caro, acera norte, desde la ochava de Petot hasta el edificio de ladrillo.
// El Consul de la esquina de Camacho sigue en mercadoBordes.js, que los une.
export const caroNorteOeste = [
  casa(9.8, 'murosTigoCocW', 5.9, 0x1f3f9c, vertice(-1183.66, 671.17)),
  casa(5, 'cremaVoladaCocW', 11.1, 0xc7b288, { ladrilloVisto: true, fondo: 9 }),
  casa(13.3, 'azulejoVerdeCocW', 5.3, 0xd9a464),
  casa(5.4, 'gravillaSalmonCocW', 5.6, 0xc39a80),
  casa(7.8, 'salmonBajaCocW', 4.6, 0xcaa58a),
  casa(1.6, 'portadaRojaCocW', 2.7, 0xb0382f, libre),
  casa(10.6, 'cuerposBeigeCocW', 5.8, 0xb8a27f),
  casa(1.6, 'puertas1068CocW', 2.8, 0xa8977c, libre),
  casa(8.8, 'adobePardoCocW', 5.5, 0xa5957c),
  casa(6, 'amarilla1046CocW', 4.32, 0xd6be82, propia),
  casa(9.4, 'casona1025CocW', 4.55, 0xdcceb0, propia),
  casa(7.8, 'ladrilloMarcosCocW', 9.4, 0xa08a78, { ladrilloVisto: true }),
]

export const caroCochabambaOeste = [
  ...cuadra(caro, petot, cam,
    // Acera sur: local de telefonía, casa de la verja azul, muro celeste,
    // rosada baja, gravilla rosa, dos adobes, baldosa cobriza, portón de
    // tejas, rosada de dos plantas, pilastras salmón, galería blanca y la
    // casa de las rejas verdes de Camacho.
    acera(-1186.84, 681.29, [
      casa(9.1, 'vivaCaroCocW', 6.9, 0xeceef0, vertice(-1186.84, 681.29)),
      casa(5.8, 'verjaAzulCocW', 8.6, 0xd9cdbf, libre),
      casa(4.6, 'celesteCocW', 5.3, 0x9db5bd),
      casa(5.4, 'rosaBajaCocW', 4.35, 0xc8afab),
      casa(6.3, 'gravillaRosaCocW', 7.75, 0xbfaca3),
      casa(4.2, 'adobeCaidoCocW', 5.12, 0xd8d4c8, propia),
      casa(6.5, 'baldosaCobreCocW', 8.55, 0xe3dcd2),
      casa(10.7, 'adobeBlancaCocW', 4.72, 0xd9d6ce, propia),
      casa(2.9, 'portonTejasCocW', 3.4, 0xd0b8ab, libre),
      casa(5.7, 'rosadaDosCocW', 5.9, 0xc8b0a9),
      casa(9.2, 'pilastrasSalmonCocW', 11.15, 0xe6e2dc),
      casa(10.1, 'galeriaBlancaCocW', 6.75, 0xd5d2cc),
      casa(9.1, 'rejasVerdesCocW', 9.7, 0xa3937f, vertice(-1096.73, 713.2, { fondo: 9 })),
    ], { adoquin: true, aparcar: [], postes: [1.6, 51.4], arboles: [] }),
  ),
  ...cuadra(cocha, petot, cam,
    // Acera norte: ladrillo de Pollos Criss, mural de telefonía, portón
    // granate, ladrillo sobre azulejo celeste, pared azul larga, rosada del
    // 1048, dos casas de teja y Baby Follies.
    acera(-1124.7, 799.65, [
      casa(11.3, 'pollosCrissCocW', 8.35, 0xbb7d66, vertice(-1214.55, 769.53)),
      casa(7.1, 'muralVivaCocW', 5.35, 0xdfe0da),
      casa(2.4, 'portonGranateCocW', 2.5, 0xb5a893, libre),
      casa(7.2, 'azulejoCelesteCocW', 11.7, 0x9aa6a4, { ladrilloVisto: true }),
      casa(16.6, 'tigoLargaCocW', 4.35, 0x2343a2),
      casa(13.9, 'rosadaBloqueCocW', 7.1, 0xd0b1a6),
      casa(10.2, 'amarillaTejaCocW', 3.92, 0xe0c47c, propia),
      casa(9.7, 'cremaRojaCocW', 4.32, 0xe6d9b8, propia),
      casa(12.4, 'babyFolliesCocW', 4.25, 0xe6c581, vertice(-1124.7, 799.65, { ...propia, fondo: 6.8 })),
    ], { aparcar: [15, 34, 72], postes: [2.6, 44.6], arboles: [] }),
    // Acera sur: pared azul larga con la tienda de refrescos, edificio de la
    // terraza, i-Max, bloque labrado, blanca de cortinas floreadas, casa 1057,
    // casona de los arcos, Farmacia José Pablo y el edificio ocre de Camacho.
    acera(-1217.86, 779.6, [
      casa(3.1, 'tigoPetotCocW', 5.1, 0x7390bf, vertice(-1217.86, 779.6)),
      casa(20.7, 'tigoEsquinaCocW', 4.8, 0x7390bf),
      casa(5.4, 'terrazaSalmonCocW', 7.75, 0xdfe5e3),
      casa(5.6, 'imaxCocW', 11.3, 0xe3ded6),
      casa(12.2, 'bloqueLabradoCocW', 6.5, 0xb5afa1),
      casa(6.1, 'blancaFloreadaCocW', 5.8, 0xe2dfd6),
      casa(8.3, 'blanca1057CocW', 3.42, 0xe6e2d8, propia),
      casa(13.8, 'arcosAlmohadilladosCocW', 4.42, 0xaa9b85, propia),
      casa(9, 'farmaciaTurquesaCocW', 9.35, 0x8ec5ba),
      casa(5.1, 'ocreMarcosCocW', 17.4, 0xcba677, vertice(-1128.05, 809.71, { ladrilloVisto: true, fondo: 8 })),
    ], { aparcar: [9, 27, 62], postes: [47, 87.4], arboles: [] }),
  ),
]
