import { acera, cuadra } from './predios'
import { cinta } from './piezasCochabambaMercado'

// El Mercado de arriba por el sur y el oeste: Cochabamba entre Camacho y
// Presidente Montes, Montes entre Caro y Cochabamba y la acera sur de Caro.
// Cada predio se midió en metros sobre su acera, de izquierda a derecha
// mirando desde la calle, en las panorámicas rectificadas de agosto de 2015
// (ver fuentes-centro.md). predios.js ordena los lotes de oeste a este y de
// norte a sur: las aceras que se miden al revés se invierten con del().
const cocha = 'COCHABAMBA', montes = 'PRESIDENTE MONTES', caro = 'CARO'
const cam = 'CAMACHO', wash = 'WASHINGTON'
const del = (...lotes) => lotes.reverse()
const solo = { customBlock: true, customRoof: true, muroHasta: 0 }

const crema = 0xe0d8c8, cal = 0xf1f0ea, caoba = 0x4b2620, roble = 0x5c3a2a, naranja = 0xb8552c
const azulGris = 0x7d95a5, carpAzul = 0x6f7f8a, amarillo = 0xe8c22a

// --- Cochabamba sur, Washington (0) a Camacho (73,6) ------------------
const cs = cinta(73.2 / 81.7)
// --- Cochabamba norte, Camacho (0) a Washington (80,7) ----------------
const cn = cinta(73.2 / 81.6)
// --- Cochabamba norte, Washington (8,2) a Montes (94,5) ----------------
const co = cinta(87.7 / 86.25)
// --- Montes oeste, Cochabamba (-2) a Caro (87,6) -----------------------
const mo = cinta(88.5 / 89.6)
// --- Montes este, Caro (2,4) a Cochabamba (92,5) -----------------------
const me = cinta(88.5 / 90.1)
// --- Caro sur, Montes (-8,6) a Washington (77) --------------------------
const ca = cinta(85.8 / 85.6)
const ventanaCrema = { marco: 0xe9dfc2, ancho: .1, poyo: 0xe9dfc2 }

export const cochabambaMercado = [
  ...cuadra(cocha, cam, wash,
    acera(-1118.02, 813.11, del(
      // Casa crema de la esquina de Washington: el ángulo baja a dos plantas
      // con terraza y balcón de barandas blancas de dibujo geométrico.
      cs(-8.1, -5.1, 5.55, crema, {
        zoc: [1, 0x9a7a5c, 'baldosa', 0xf0efe8], reja: 0xf4f3ee, remate: 'losa', remateColor: 0xf0eee6,
        v: [['ventana', -6.5, -5.35, 3.5, 4.85, azulGris], ['reja', -6.7, -5.4, 1.15, 2.2, 0xd9d5c8], ['tienda', -8, -6.98, .1, 2.35, 0x55534e, { tile: 'celulares' }]],
        balcones: [[-8.1, -5.25, 2.62, .85, { baranda: 0xf4f3ee, losa: 0xe9e6dc, alto: 1 }], [-8.1, -5.2, 5.6, .8, { baranda: 0xf4f3ee, losa: 0xf0eee6, alto: 1.05 }]],
        toldos: [[-8.08, -6.9, 2.5, 2.42, .56, 0x2f7fc4, { faldon: .36, ondas: 0x2f7fc4, cFaldon: cal }]],
      }),
      cs(-5.1, 1.3, 7.9, crema, {
        zoc: [.92, 0x9a7a5c, 'baldosa', 0xf0efe8], reja: 0xf4f3ee, remate: 'pretil', remateColor: 0xf4f2ea,
        bajantes: [[-4.95, .1, 7.7, 0xf0efe8]],
        v: [['ventana', -4, -2.75, 6.1, 7, azulGris, { poyo: 0xe9e3d4 }], ['ventana', -1.55, .2, 5.9, 6.85, azulGris, { poyo: 0xe9e3d4 }],
          ['ventana', -4.1, -2.9, 3.5, 4.6, azulGris, { poyo: 0xe9e3d4 }], ['ventana', -1.7, .1, 3.4, 4.5, azulGris, { poyo: 0xe9e3d4 }],
          ['reja', -4.25, -3.05, 1.05, 2.05, 0xd9d5c8], ['porton', -1.8, .05, .08, 2.0, azulGris, { hojas: 4 }]],
      }),
      cs(1.3, 10.25, 9.2, 0xb59a74, {}, 'sonyCochaM'),
      cs(10.25, 23.3, 7.4, 0xa9674c, {}, 'obraLadrilloCochaM'),
      cs(23.3, 34.6, 3.2, 0xa3aaab, { ...solo, izq: [6.6], der: [3.85, 0xb9ab8c], vallas: [[23.3, 33.6, 2.1, 0xa3aaab], [33.6, 34.6, 3.1, 0xb3b8b6]] }, 'solarCochaM'),
      // Mueblería en una casa baja de adobe, con un mural sobre la persiana.
      cs(34.6, 45.7, 3.9, 0xc9b48c, {
        remate: 'pretil', remateColor: 0x9c8a6c, roturas: [[37.3, 40, 2.6, 3.3, 6, 0xb0a284], [40, 45.5, 3.1, 3.7, 5, 0xb0a284], [35, 45, .1, .5, 7, 0x9d9078]],
        pinta: [[34.62, 37.35, .1, 3.75, 0x55819a]], medidores: [[39.15, .75, .4, .55, 0xe6e2d6], [37.45, 1.9, .24, .34]],
        manchas: [[36, 3.1, 1.5, .7, 0x2f5f86], [35.1, 2.4, .5, 1.3, 0x3c6f80]], garabatos: [[35.2, 36.9, 2.95, 0xcfe0e4]],
        v: [['cortina', 35.2, 36.7, .2, 2.35, 0x8a9094], ['puerta', 37.7, 38.8, .25, 2.45, 0x7a5236, { hojas: 1, cuart: 4, num: '975' }],
          ['tienda', 40.55, 42.9, .1, 2.4, 0x6a4a38, { tile: 'madera' }], ['cortina', 43.7, 44.6, 1.1, 2.35, 0x7d3430]],
        toldos: [[39.95, 44.05, 3, 2.42, .58, 0xe58a72, { faldon: .4, cFaldon: 0x2b4f86, texto: [['MUEBLERÍA SEÑOR DE SANTIAGO', .19, 0xf1efe6]] }]],
      }),
      cs(45.7, 53.3, 15.8, 0xf1f0ea, { ladrilloVisto: true, fondo: 14 }, 'miradoresCochaM'),
      cs(53.3, 54.2, 3, 0xcdbd98, { garabatos: [[53.4, 54.1, 1.6, 0x2a2a2e], [53.4, 54.1, 1.1, 0x2a2a2e]], fondo: 1 }),
      cs(54.2, 62.4, 3.25, 0xcbc6ba, {
        tejado: { tipo: 'teja', sube: 1.35, vuelo: .5, color: 0x9a8a78 }, zocs: [[56.95, 62.4, 1.15, 0xaaa08c, 'baldosa', 0xc9c2b0]],
        reja: 0x3a3634, roturas: [[57, 62, 1.3, 3, 7, 0xa09480]], medidores: [[57.5, 1.65, .4, .4], [57.5, .7, .36, .6, 0xe6e2d6]],
        v: [['chapa', 54.35, 56.9, .05, 2.4, 0x8a6f62], ['reja', 58.35, 59.85, 1.15, 2.4, 0xb9b2a0, { poyo: 0xc9c0ac }], ['puerta', 60.4, 61.4, .12, 2.3, 0x4f3a30]],
      }, 'casaPiedraCochaM'),
      cs(62.4, 73.6, 4, 0xc96552, {
        tejado: { tipo: 'chapa', sube: 1.3, vuelo: .55, color: 0x9aa39e, fascia: [.24, 0x7fa8a0], agua: 'der' }, bajantes: [[72.6, .2, 3.8, 0x9aa09c]],
        zoc: [.62, 0xb24a3a], reja: 0x2e3a34, placas: [[72, 2.95, .6, .22, 0xe2c23a]],
        v: [['reja', 65, 66, 1, 3, 0x57453a], ['reja', 69.85, 71.05, .85, 3, 0x57453a]],
      }, 'rojaCamachoCochaM'),
    )),
    acera(-1045.41, 826.83, [
      // Esquina de Camacho: planta alta gris sobre bloques encalados con
      // una pintada electoral ya borrosa.
      cn(-.9, 2.6, 6.1, 0x9a8f7c, {
        tejado: { tipo: 'chapa', sube: .9, vuelo: .4, color: 0x8f918c, agua: 'izq' }, bandas: [[3.12, .5, 0xd9d6cc, .1]],
        zocs: [[-.9, 2.6, 2.85, 0xb7a596, 'baldosa', 0xc9bcae]],
        textos: [['SÍ SE PUEDE', 1.5, .95, 1.4, .2, 0x4a7a5a]], garabatos: [[.95, 2.2, 2.0, 0xa8483e], [.95, 2.2, 1.4, 0xb99a3e]],
        v: [['ventana', .6, 2.1, 4.5, 5.65, 0x9c3a30, { ...ventanaCrema, hojas: 3 }], ['puerta', -.35, .25, .1, 2.2, 0x5a4a40]],
      }),
      cn(2.6, 12.4, 13, 0xd9c7a0, { ladrilloVisto: true, fondo: 12 }, 'ocreAltoCochaM'),
      // Muro largo de adobe ocre con la imposta encalada y vanos parcheados.
      cn(12.4, 31.6, 5.8, 0xcf9a62, {
        remate: 'pretil', remateColor: 0xc9bda4, bandas: [[4.85, .16, 0xd8cdb4, .16]],
        roturas: [[12.6, 31, 5, 5.7, 14, 0xb08c62], [19.4, 31, 2.7, 4.6, 9, 0xa99a80], [12.6, 31, .2, 1, 12, 0xa88a5e]],
        manchas: [[26.4, 3.5, 1.6, .7, 0xab9c82], [20.2, 3.4, 1.3, .9, 0xab9c82], [28.3, 5.35, 3.2, .7, 0xb5734a]],
        bajantes: [[22, .1, 4.7, 0xb9ad98], [26.05, .1, 5.5, 0xb9ad98]], medidores: [[26.35, 1.6], [19.65, 1.3], [12.75, 1.9, .34, .7, 0x8d8f8d]],
        v: [['puerta', 14.7, 16.7, .2, 2.2, 0x5b332a, { marco: 0xe5dcc6, ancho: .16, hojas: 2 }], ['puerta', 20.6, 22, .15, 2.3, 0x4e3930, { marco: cal, ancho: .3 }],
          ['tienda', 23.1, 25.2, 1.35, 2.5, 0x8a7a62, { marco: cal, ancho: .12, tile: 'ladrillo' }], ['puerta', 26.7, 27.6, .15, 2.5, 0x6b3a2c, { marco: cal, ancho: .16 }],
          ['puerta', 28.8, 30, .15, 2.45, 0xd9d6cb, { hojas: 1, cuart: 2 }]],
        garabatos: [[28.95, 29.85, 1.5, 0x2a2a2e], [16.9, 18.4, 1.5, 0xa9773e]],
      }),
      cn(31.6, 36.8, 6.6, 0xd09a88, {
        remate: 'losa', remateColor: 0xb8a594, bandas: [[2.95, .3, 0xe6d8cc, .05]], reja: 0xf1efe8, pilastras: [[31.75, .24, 0xe6d8cc, .05]],
        v: [['ventana', 32.6, 34.2, 4.7, 5.9, 0xe3dccf, { marco: 0xe6d8cc, ancho: .12, poyo: 0xe6d8cc }], ['ventana', 35.35, 36.4, 4.75, 5.85, 0x3c3a3a, { tile: 'cristal' }],
          ['tijera', 31.95, 34, .08, 2.65, 0x26272a], ['rombos', 34.4, 35.7, 1.3, 2.75, 0xb9a79a, { reja: 0xf1efe8 }], ['puerta', 35.98, 36.7, .1, 2.85, 0x3c3433]],
      }),
      cn(36.8, 42.75, 3.8, 0xc4895c, {
        remate: 'losa', remateColor: 0xa98a6c, zoc: [.55, 0xa58a70], letreros: [[38.55, 40.6, 2.85, 3.3, 0x46637f, [['', .2, cal]], .5]],
        placas: [[39, 3.08, .62, .3, 0xc9a23a, .51], [39.65, 3.08, .5, .24, 0xb9505a, .51], [40.2, 3.08, .44, .3, 0x7fb0a0, .51]], medidores: [[42.45, 1.3, .3, .4, 0xe6e2d6]], reja: 0x3a3a3a,
        v: [['puerta', 37.1, 37.75, .2, 2.6, 0x4a352c], ['porton', 38.95, 39.95, .3, 2.7, 0xb9562c, { hojas: 2, cuart: 4 }], ['reja', 41.3, 42.35, 1.6, 2.7, 0x5a5048]],
      }),
      cn(42.75, 54.1, 6.1, 0xd9cda8, {
        roof: 'zinc', remate: 'losa', remateColor: 0xb3a78c, zoc: [2.6, 0x8d857a, 'baldosa', 0xc9c5ba],
        roturas: [[43, 50, 2.75, 3.6, 12, 0x9c8a78], [42.9, 54, 5.6, 6, 8, 0xb5a78c]], medidores: [[49.05, 1.95, .3, .36], [49.05, 1.5, .3, .36], [48.75, 2.4, .26, .3]],
        letreros: [[49.1, 50.85, 3.1, 3.7, 0xf0eeea, [['', .1, cal]], .14]], placas: [[49.98, 3.18, 1.55, .14, 0xc23a34, .17], [50.15, 3.5, .3, .22, 0xc23a34, .17]],
        v: [['ventana', 42.95, 43.65, 4.15, 5.2, carpAzul], ['ventana', 44.3, 46.1, 4.15, 5.3, carpAzul, { poyo: 0xc9bd9c }], ['ventana', 46.7, 48.55, 4.3, 5.45, carpAzul, { poyo: 0xc9bd9c }],
          ['ventana', 49.4, 50.2, 4.45, 5.6, carpAzul], ['ventana', 51.4, 53.1, 4.25, 5.25, carpAzul, { poyo: 0xc9bd9c }],
          ['puerta', 43.25, 43.85, .1, 2.4, carpAzul], ['porton', 44.4, 46.25, .1, 2.55, 0x7e8a90], ['tijera', 46.75, 47.4, .1, 2.6, 0x4a4540],
          ['puerta', 47.6, 48.6, .1, 2.6, naranja, { hojas: 2 }], ['puerta', 49.4, 50.45, .1, 2.8, 0x5f7a72, { marco: cal, ancho: .2, vidrio: .5 }],
          ['tienda', 51.6, 53.4, .1, 2.85, 0x5e4030, { tile: 'cortina' }], ['puerta', 51.62, 52.2, .1, 2.8, 0x8a5434, { hojas: 1 }]],
      }),
      cn(54.1, 67, 6.4, 0x00a884, {
        remate: 'losa', remateColor: 0xd9d6cb, reja: 0xe6e4da, bajantes: [[54.35, .1, 6.2, 0xf1efe8], [66.8, .1, 6.2, 0xf1efe8]],
        zoc: [2.6, 0x857d70, 'baldosa', 0x6a6359], pinta: [[54.1, 67, 2.6, 2.95, 0x00a884]],
        v: [['ventana', 54.9, 56.25, 4.2, 5.6, amarillo], ['ventana', 56.9, 58.3, 4.2, 5.6, amarillo], ['ventana', 62.7, 64.25, 4.25, 5.6, amarillo], ['ventana', 64.8, 66.25, 4.25, 5.7, amarillo],
          ['puerta', 55.1, 56.45, .1, 2.6, amarillo, { hojas: 2, cuart: 4 }], ['reja', 57.1, 58.4, 1.5, 2.7, 0x8a8478], ['porton', 59.1, 62.3, .1, 2.8, amarillo, { hojas: 5, cuart: 4, vidrio: .15, aviso: true }],
          ['reja', 63.1, 64.4, 1.4, 2.65, 0x8a8478], ['puerta', 65.1, 66.45, .1, 2.75, amarillo, { hojas: 2, cuart: 4 }]],
        placas: [[58.65, 1.05, .34, .5, 0xb8352c]],
        miradores: [[58.5, 62.4, 4.5, 6.75, .5, { ante: .08, marco: 0xefeee8, hojas: 6, tile: 'visillo', techo: 0xd9d6cb, travesano: .52 }]],
        letreros: [[63.15, 66.65, 2.92, 3.62, 0x2fa6a8, [['MODA UNICA', .44, 0xd14f86, -.02]], .14]],
      }, 'modaUnicaCochaM'),
      cn(67.1, 80.7, 5.9, 0xd29b45, {
        roof: 'zinc', zoc: [1.15, 0x9d917d, 'mamposteria'], reja: 0xe6e2d4, bandas: [[1.3, .14, 0xe8e2d2, .08], [4.62, .16, 0xe8e2d2, .16], [5.25, .9, 0xe4ddca, .06], [5.62, .2, 0xe8e2d2, .3]],
        roturas: [[67.3, 79, 4.8, 5.5, 7, 0xb9a988]],
        v: [['puerta', 68.55, 69.75, .35, 3.3, 0x6b4332, { hojas: 2, cuart: 4, mont: .35 }], ['reja', 74.4, 75.55, 1.45, 3.5, 0x8a7a68, { reja: 0xf1efe8 }]],
      }, 'esquinaOcreCochaM'),
    ]),
  ),

  ...cuadra(cocha, wash, montes, acera(-952.4, 858.75, [
    // Esquina de Washington: «punto Entel», audio y repuestos, y el cajero
    // del Mercantil Santa Cruz en el extremo este.
    co(8.25, 23.05, 7.5, 0x8d8069, {
      remate: 'cornisa', remateColor: 0xb0a284, zocs: [[13, 23.05, .95, 0x9d9486, 'mamposteria']], pinta: [[9.75, 12.95, .25, 4.72, 0xe9ebe8]],
      bandas: [[7, .12, 0xd9c79c, .2]], manchas: [[11.6, 2.4, 1.3, 2.1, 0xdfe3e2]], medidores: [[16.6, 2, .8, .4, 0x55534c]], bajantes: [[17.15, 1, 7, 0x6d6456]],
      v: [['ventana', 11, 12.25, 5, 6.35, 0x8a4438, ventanaCrema], ['ventana', 13.2, 14.6, 5, 6.35, 0x8a4438, { ...ventanaCrema, hojas: 3 }], ['ventana', 19.8, 21.6, 5.05, 6.4, 0x6e3028, { ...ventanaCrema, hojas: 4 }],
        ['tienda', 8.5, 9.55, .1, 2.9, 0xdfe3e6, { tile: 'celulares' }], ['tijera', 13.3, 14.85, .3, 3.75, 0x5c4438, { marco: 0xd9c79c, ancho: .2 }],
        ['puerta', 17.6, 18.8, .35, 3.4, 0x8a2f30, { hojas: 2, mont: .4 }], ['tijera', 19.3, 21.05, .3, 3.45, 0x2c2a2a, { marco: 0xe6e2d8, ancho: .3 }],
        ['tienda', 21.5, 23, .1, 2.9, 0xdfe6e0, { tile: 'oficina' }]],
      textos: [['SERVICIO', 11.5, 3.1, 1.1, .2, 0x3f7fb4], ['FAX', 11.8, 2.82, .7, .28, 0x3f9fc0]], garabatos: [[11, 11.8, 2.1, 0x2a2a2e]],
      letreros: [[8.4, 9.7, 3, 3.65, 0xe6e8e0, [['PUNTO', .2, 0x2f8fc4, .12], ['ENTEL', .2, 0x2f6fae, -.14]], .16],
        [12.98, 15.3, 3.9, 4.8, 0x9c4a42, [['VENTA DE EQUIPOS', .18, 0xf0e9d2, .26], ['Y LUCES PARA SONIDO', .15, 0xf0e9d2, 0], ['EN TODA MARCA', .2, 0xf0d060, -.25]], .14],
        [21.35, 23.03, 3, 3.75, 0x2e6b3e, [['MERCANTIL SANTA CRUZ', .15, 0xf4f3ee]], .3], [11.05, 11.75, 3.75, 4.05, 0xe0b92c, [['', .1, cal]], .05]],
      colgantes: [[10.4, 4.3, 5.5, .3, 2.2, 0xe6e8e0, [['PUNTO ENTEL', .3, 0x2f8fc4, .1], ['INTERNET MÓVIL RECARGA', .1, 0x2f4f9a, -.32]]],
        [17.9, 3.6, 4.75, .4, 2.6, 0xe6e2d6, [['INTERCONTINENTAL', .34, 0xb5262c, 0], ['IMPORT', .11, 0x3f4a4c, .43], ['POR MAYOR Y MENOR', .1, 0x3f4a4c, -.42]]],
        [22.6, 4.9, 6.15, .5, 3.2, 0x2e5a48, [['MERCANTIL SANTA CRUZ', .22, 0xf4f3ee]]]],
    }, 'entelCochaM'),
    co(23.05, 31.05, 12.6, 0xf0ebe0, { ladrilloVisto: true, fondo: 11 }, 'kennysCochaM'),
    co(31.05, 37.5, 20.8, 0xe0c795, { fondo: 15 }, 'sanMiguelCochaM'),
    // Dos casas bajas de adobe: turquesa bajo teja y rosada bajo calamina.
    co(37.5, 49, 5.4, 0x9fc4ae, {
      tejado: { tipo: 'teja', sube: 1.5, vuelo: .6, color: 0x9a7a66 }, bandas: [[4.98, .4, 0xd9cdb0, .1]], zoc: [.55, 0xa39a8a, 'mamposteria'],
      roturas: [[40, 48.8, 1, 4.6, 16, 0x86a894], [37.6, 49, 4.7, 5.2, 7, 0xb9ab8c]], bajantes: [[40.5, .5, 4.7, 0x8d8a7c]], medidores: [[40.6, 1.5, .38, .5], [41.1, 1.5, .38, .5], [40.7, .35, .4, .6, 0xe6e2d6]],
      v: [['tijera', 37.95, 39.75, .1, 3, 0x6d6a66, { marco: 0xcfc4ae, ancho: .3 }], ['puerta', 42.25, 43.55, .3, 3.1, 0x9a6a44, { hojas: 2, cuart: 4, marco: 0xa3937a, ancho: .1 }],
        ['tienda', 45.7, 48.6, .1, 3.35, 0x6a4a44, { tile: 'ferreteria', marco: 0xcfc4ae, ancho: .5 }]],
      placas: [[38.1, 3.05, .24, .34, 0xb8283c, .1], [38.5, 3.0, .24, .34, cal, .1], [38.9, 3.02, .24, .34, 0xb8283c, .1], [39.3, 3.06, .24, .34, cal, .1], [39.65, 3.12, .24, .34, 0xb8283c, .1]],
    }),
    co(49, 56.7, 5.3, 0xcdb59c, {
      tejado: { tipo: 'chapa', sube: 1.4, vuelo: .6, color: 0x7f93a0 }, bandas: [[4.95, .4, 0xd6cbb6, .1]], zoc: [.5, 0xa39a8a, 'mamposteria'],
      manchas: [[55.4, 1.3, 1.6, .5, 0x9ab8ae], [54.8, .9, .9, .25, 0xa8a090]], medidores: [[53.4, 1.7, .3, .4], [53.9, .55, .45, .6, 0xe6e2d6]],
      v: [['cortina', 49.9, 52.9, .1, 3.2, 0x6f5548, { marco: 0xe9e4d6, ancho: .55 }]],
      placas: [[54, 3.4, .3, .5, 0xb9bcbc, .2], [54, 4.1, .5, .3, 0xc9cccc, .3]],
    }),
    co(56.7, 70.7, 7.9, 0xdccb9c, {
      tejado: { tipo: 'teja', sube: 2, vuelo: 1, color: 0x6a5a50, fascia: [.12, 0xb3a37c] }, zoc: [.62, 0x8f8a7e, 'baldosa', 0xb9b4a6], bajantes: [[70.45, .4, 7.4, 0xd5cdb8]],
      lineas: [[56.7, 70.7, 1.2, 6.1, .62, 0xb09f76]], roturas: [[60.4, 63, .7, 3, 9, 0xb7a888], [66.6, 70.4, .7, 2.6, 9, 0xb7a888]], garabatos: [[67.2, 68.6, 1.7, 0x4a4a4e]],
      v: [['puerta', 57.85, 59.95, .1, 4.55, 0xc08444, { hojas: 4, cuart: 1, mont: .55 }], ['tienda', 63.25, 66.15, .1, 5, 0x6f7f8a, { tile: 'gastronomia' }]],
      colgantes: [[62.2, 3.75, 4.65, .4, 1.15, 0x4f8a34, [['C', .5, 0xe6ecd2, .1], ['CENTRO DE LLAMADAS', .08, 0xf4f3ee, -.36]]]],
    }, 'casonaCremaCochaM'),
    co(70.7, 78.4, 17, 0xd9bd8a, { ladrilloVisto: true, fondo: 13 }, 'torreCremaCochaM'),
    co(78.4, 85.8, 14.6, 0x7d3a30, { fondo: 12 }, 'granateOesteCochaM'),
    co(85.8, 94.5, 17, 0x7d3a30, { fondo: 9 }, 'granateEsquinaCochaM'),
  ])),

  ...cuadra(montes, caro, cocha, acera(-925.25, 774.53, del(
    mo(-2, 10.75, 17, 0x7d3a30, { fondo: 9 }, 'granateMontesCochaM'),
    // Terreno vallado con calamina empapelada de carteles.
    mo(10.75, 18.95, 3.2, 0x9aa09a, {
      ...solo, izq: [16.8, 0xe4dcca], der: [10.6], vallas: [[10.75, 18.95, 3.15, 0x9aa09a]],
      letreros: [[11.2, 11.65, 2.2, 2.85, 0x9a6a86, [['', .1, cal]], .09], [12.5, 12.95, 2.2, 2.85, 0x7f7a9a, [['', .1, cal]], .09], [13.8, 14.25, 2.2, 2.85, 0x9a6a86, [['', .1, cal]], .09], [15.8, 16.25, 2.2, 2.85, 0x7f7a9a, [['', .1, cal]], .09],
        [11, 13.4, .5, 1.95, 0xb9a8a2, [['', .1, cal]], .085], [13.6, 16.3, .6, 1.9, 0x93808c, [['', .1, cal]], .085], [16.6, 18.6, .55, 1.95, 0xb0a49a, [['', .1, cal]], .085]],
    }, 'solarCochaM'),
    mo(18.95, 22.9, 10.8, 0xe8d25a, { ladrilloVisto: true, fondo: 11 }, 'azulAmarilloCochaM'),
    mo(22.9, 30.3, 6.3, 0xa5714c, {
      remate: 'losa', remateColor: 0xbfa287, bandas: [[3.3, .16, 0xb98a66, .1]], tanques: [[24.3, -2, 7.1], [29.4, -2.4, 7.1]],
      miradores: [[23.15, 26.95, 3.4, 6.05, .6, { ante: .9, cAnte: 0xb07e58, marco: 0xe3dccb, hojas: 4, tile: 'visillo', techo: 0xbfa287, travesano: .68 }]],
      balcones: [[27, 30.25, 3.4, .55, { losa: 0xb98a66, baranda: 0x3a3633, alto: .8 }]],
      v: [['ventana', 27.6, 28.3, 3.6, 5.6, 0xd9cfba, { tile: 'cortina' }], ['ventana', 28.6, 29.9, 4.2, 5.5, 0xd9cfba], ['tienda', 23.2, 25.1, .1, 2.35, 0x6a5a4c, { tile: 'celulares' }],
        ['tijera', 25.9, 28.4, .1, 2.35, 0xcfc8b8], ['puerta', 28.75, 29.5, .1, 2.1, 0xd9d4c8]],
      placas: [[25.45, 1.1, .6, 1.9, 0xb9c0a6, .06]], asta: [27.1, 4.9],
      letreros: [...[25.5, 27.62].map((s) => [s, s + 2.08, 2.95, 4.12, 0x343a5c, [['COMPUTADORAS', .26, 0xd9cf5a, .32], ['Y LAPTOPS', .22, 0xd9cf5a, .02], ['SERVICOMP', .16, 0xd8503c, -.26]], .66]), [25.75, 28.45, 2.45, 2.9, 0xb9b8a4, [['SERVICIO TÉCNICO', .19, 0x3a3f44]], .1]],
    }),
    mo(30.3, 40.2, 7.6, 0xc9b195, {
      remate: 'pretil', remateColor: 0xb8a084, pinta: [[30.5, 31.6, 6, 7.3, 0xb9705c], [32.3, 34.2, 6, 7.3, 0xb9705c], [34.4, 35.8, 6, 7.3, 0xb9705c], [36.5, 38, 6, 7.3, 0xb9705c], [38.7, 39.9, 6, 7.3, 0xb9705c], [30.4, 32.35, 3.9, 5.6, 0xb9705c], [34.4, 36.3, 4.4, 5.6, 0xb9705c]],
      bandas: [[3.62, .2, 0xc9b195, .12], [5.8, .1, 0xd6c2a6, .08]], roturas: [[31, 39.8, 6.1, 7.2, 14, 0xa3937a], [31, 40, 3.8, 4.3, 6, 0xa3937a]], zocs: [[32.45, 34.15, 3, 0xa8654a, 'baldosa', 0xb98068]],
      balcones: [[37.9, 40.1, 3.75, .75, { losa: 0xbfa98c, baranda: 0x8a3f34 }]],
      v: [['ventana', 32.55, 34.3, 4.45, 5.6, 0x8a5a50, { hojas: 4 }], ['ventana', 36.5, 37.9, 4.4, 5.6, 0x8a5a50, { hojas: 3 }], ['ventana', 38.3, 39.6, 3.95, 5.6, 0x8a4a3c, { hojas: 3, tile: 'cortina' }],
        ['tijera', 30.5, 32.35, .1, 3, 0x222223], ['tienda', 34.3, 36.2, .1, 2.8, 0x4a4643, { tile: 'celulares' }], ['cortina', 36.55, 40, .1, 2.95, 0x8a4a3a]],
      colgantes: [[32.2, 3.0, 4.1, .2, .5, 0x3f4a44, [['COMPUTADORAS', .08, cal]]], [35.9, 3.1, 4.4, .4, 1.9, 0x274a7c, [['AREON', .24, 0xd8603c, .38], ['SOLUCIONES', .16, 0xf4f3ee, .08], ['INFORMÁTICAS', .16, 0xf4f3ee, -.14], ['INTEL LG', .11, 0x9fc8d8, -.42]]]],
    }),
    mo(40.2, 47.6, 6.6, 0xd0bb9a, {
      remate: 'losa', remateColor: 0x8a4a3c, bandas: [[3.35, .3, 0xbfae92, .16]], pinta: [[44, 44.55, 4.2, 6.1, 0xc48a68]],
      v: [['ventana', 40.95, 43.9, 4.35, 5.95, 0xa8483c, { hojas: 6 }], ['ventana', 44.6, 47.2, 4.35, 5.9, 0xa8483c, { hojas: 5 }],
        ['cortina', 40.35, 42.85, .1, 2.85, 0xcfd2d0], ['tienda', 43.1, 44.8, .1, 2.6, 0x3a3230, { tile: 'celulares' }], ['tienda', 45.35, 46.75, .1, 2.6, 0x3a3230, { tile: 'celulares' }]],
      tijeras: [[40.35, 42.85, .1, 2.85, 0x2a2828]], placas: [[45.05, 1.4, .36, 2.6, 0x4a2f28, .06], [43.8, 2.95, 2.4, .5, 0x7a3a34, .03]],
    }),
    mo(47.6, 55.8, 3.75, 0x7fb3bd, {
      remate: 'pretil', remateColor: 0x9ac4ca, zoc: [.9, 0x3f7fa3, 'baldosa', 0x86b4cc], medidores: [[49.25, 1.8, .3, .38, 0xd9d6cc], [49.5, .7, .3, .55, 0xd9d6cc]],
      v: [['tijera', 48.1, 48.8, .4, 2.05, 0x4a3a32], ['tienda', 51, 52.05, .1, 2.65, 0x7a5236, { tile: 'madera' }], ['puerta', 51, 51.35, .15, 2.6, 0x9a6a3e, { hojas: 1 }], ['puerta', 52.35, 53.75, .1, 2.1, 0xa8743c, { hojas: 2 }]],
      letreros: [[50.75, 52.25, 2.78, 3.5, 0xf1efe8, [['', .1, cal]], .06]],
    }, 'avicolaCochaM'),
    mo(55.8, 65.2, 7.4, 0x3f7d6e, {
      remate: 'losa', remateColor: 0xe6e2d6, bandas: [[6.1, .16, 0xe9e6da, .16], [2.62, .42, 0xe9e6da, .06]], zoc: [2.4, 0x8d8a84, 'baldosa', 0xe0ddd4], reja: 0x8a5a54, asta: [60.05, 4.9],
      v: [['ventana', 56.6, 58.15, 4.2, 5.35, 0x9c3a34, { marco: cal, ancho: .12, hojas: 3 }], ['ventana', 60.3, 61.9, 4.2, 5.35, 0x9c3a34, { marco: cal, ancho: .12, hojas: 3 }], ['ventana', 63.5, 64.65, 4.2, 5.35, 0x9c3a34, { marco: cal, ancho: .12 }],
        ['reja', 56.6, 58.15, 1.1, 2.35, 0x8a3a38], ['puerta', 60.4, 61.5, .1, 2.4, 0x9c3a34, { hojas: 1, cuart: 4 }], ['porton', 62.25, 64.45, .1, 2.35, 0x9c3a34, { hojas: 4, aviso: true }]],
      colgantes: [[59.95, 2.95, 4.15, .3, 2.2, 0x1f4f8f, [['DPC', .34, 0xdff0f4, .32], ['VENTA DE COMPUTADORAS', .16, 0xdff0f4, -.02], ['HP DELL ACER EPSON CANON', .09, 0x9fc8d8, -.4]]]],
    }),
    mo(65.2, 73.6, 7.6, 0xcdbda8, {
      remate: 'pretil', remateColor: 0x8d7d6a, zoc: [.6, 0xa09a8e, 'baldosa', 0xb9b2a4], roturas: [[65.5, 73, 5, 7.2, 8, 0xa8967f], [65.5, 73, .7, 3.5, 8, 0xa8967f]], garabatos: [[69, 70.8, .95, 0x9a92a4]],
      v: [['ventana', 66.1, 67.4, 3.85, 5, 0x4a3430, { poyo: 0xcbbba4 }], ['ventana', 68.75, 70.2, 3.85, 5, 0x4a3430, { poyo: 0xcbbba4 }], ['ventana', 72, 73.1, 3.75, 4.85, 0x4a3430, { poyo: 0xcbbba4 }],
        ['puerta', 66.05, 67.25, .1, 2.15, 0x6a2f34], ['ventana', 68.75, 70.25, 1.15, 2.05, 0x5a3a34, { hojas: 3 }], ['puerta', 71.9, 73.1, .1, 2, 0xb08a54]],
    }),
    mo(73.6, 81, 15.2, 0xd9ad74, { ladrilloVisto: true, fondo: 13 }, 'torreAzulCochaM'),
    // Casa encalada que dobla la esquina de Caro.
    mo(81, 87.6, 5.3, 0xddd8cc, {
      tejado: { tipo: 'chapa', sube: .8, vuelo: .5, color: 0x8f8a80, agua: 'der', fascia: [.1, 0x8d7d6a] }, zoc: [.5, 0xa39a8a, 'mamposteria'], roturas: [[81.2, 87, .6, 4.8, 22, 0xb3a78f]],
      v: [['ventana', 81.9, 82.9, 4, 4.9, 0x55382c], ['ventana', 83.9, 85.25, 3.95, 4.9, 0x55382c, { hojas: 3 }], ['puerta', 81.25, 82.5, .2, 2.7, 0x6a3f3a], ['reja', 83.55, 84.8, 1.7, 2.7, 0x55382c, { reja: 0x6a4a40 }], ['puerta', 86.3, 87.1, .1, 2.2, 0x5e2f2a]],
      placas: [[84.4, 3.4, .5, .2, 0x4a4a48], [85.5, 3.35, .7, .26, 0xe2c23a], [85.7, 3.35, .24, .26, 0x3f7fb4, .035]], medidores: [[82.95, .8, .34, .6, 0xe6e2d6]],
    }),
  )),
  acera(-941.4, 862.44, [
    // Ferretería de la esquina de Caro: muro de adobe con la pintura mural.
    // La altura sigue la de la misma casa por Caro (plataMontesinos.js).
    me(2.4, 14.9, 4.9, 0xb9b0a2, {
      remate: 'pretil', remateColor: 0x9a836a, pinta: [[3.3, 12.6, .75, 4.15, 0xeceae4]], bandas: [[4.3, .12, 0xa8876c, .1]], zoc: [.55, 0x9a8f7e, 'mamposteria'],
      roturas: [[2.5, 14.8, 4.4, 4.8, 12, 0x9c8468], [12.6, 14.8, .7, 3.6, 8, 0x9c8468]], medidores: [[11.35, .95, .34, .55, 0xe6e2d6]], 
      v: [['puerta', 2.5, 3.2, .1, 2.1, 0x7f8c94], ['tijera', 9.2, 10.4, .6, 2.55, 0x5a3a34], ['cortina', 12.8, 13.75, .15, 1.95, 0x3f7f64]],
      casetas: [[3.4, 4.7, .6, 2.2, .75, 0xa86a52]],
    }, 'monopolCochaM'),
    me(14.9, 22.2, 9.2, 0x4478a8, { ladrilloVisto: true, fondo: 9 }, 'azulOficinasCochaM'),
    me(22.2, 30.4, 6.9, 0xddd0ae, {
      remate: 'pretil', remateColor: 0x9a5a48, zocs: [[22.2, 30.4, 2.75, 0xb5623c, 'baldosa', 0xa5583a]], pinta: [[29.8, 30.4, 2.8, 6.9, 0xece9e0]],
      miradores: [[23.1, 29.7, 2.95, 6.35, .75, { ante: 1.5, cAnte: 0xf0eee8, marco: 0xe3dccb, hojas: 6, tile: 'visillo', techo: 0x9aa08c, travesano: .7 }]],
      v: [['tienda', 23.35, 24.85, .1, 2.3, 0x3a2e2a, { tile: 'abarrotes' }], ['tienda', 26.2, 27.2, .1, 2.3, 0x3a2e2a, { tile: 'zapatos' }], ['porton', 28.3, 30.2, .1, 2.55, 0x8a4a48, { hojas: 4 }]],
      tijeras: [[22.95, 23.35, .1, 2.4, 0x3a2a26], [24.85, 25.15, .1, 2.4, 0x3a2a26], [25.75, 26.15, .1, 2.4, 0x3a2a26]], letreros: [[26.45, 27.35, 2.5, 2.74, 0xe2b0a0, [['MEGATOM', .13, 0xb0382f]], .06]],
      colgantes: [[27.35, 3.0, 5.3, .85, 2.0, 0x6fb0cf, [['MEGA', .24, 0xd8702c, .85], ['TOM', .3, 0x27407e, .5], ['COMPUTADORAS', .12, 0xb5342c, .05]]]],
    }),
    // Casa larga de una planta, crema con molduras granates.
    me(30.4, 52.3, 4.9, 0xe9dfbc, {
      zoc: [.72, 0x7a3a38], bandas: [[4.82, .18, 0x7a3a38, .2], [3.42, .14, 0x7a3a38, .1]], bajantes: [[40.35, 1.3, 4.7, 0xa39f94]], medidores: [[40.6, 1.4, .5, .55, 0xb9b9b2], [36.6, 2.9, .24, .24, 0x4a6a80], [43.75, 2.9, .24, .24, 0x4a6a80]],
      pinta: [[31.95, 36.2, .05, 3.5, 0xd9c99a]],
      v: [['chapa', 32.2, 35.9, .08, 3.15, 0x7a4038], ['tienda', 38.4, 39.6, .1, 2.6, 0x7a4038, { tile: 'celulares', marco: 0xe9e4d6, ancho: .08 }], ['puerta', 42.5, 43.5, .1, 2.7, 0x5f3432, { hojas: 1, cuart: 5, mont: .4, marco: 0xe9e4d6, ancho: .08 }],
        ['tienda', 45.9, 47.8, .1, 2.9, 0x7a4038, { tile: 'oficina', marco: 0xe9e4d6, ancho: .08 }], ['tijera', 50.3, 51.7, .1, 2.8, 0x5a3a34]],
      colgantes: [[38.2, 3.15, 5.1, .35, 1.25, 0x7a3348, [['SOLUCIONES', .13, 0xf0d2c8, .82], ['AREON', .28, 0xf4f3ee, .58], ['INFORMÁTICA', .13, 0xf4f3ee, .2], ['INTEL', .13, 0x9fd0ea, -.5]]],
        [46.3, 3.95, 5.2, .4, 1.95, 0xe3cf8c, [['COMERCIAL', .22, 0x2f3f78, .36], ['T Y R', .42, 0xb8342c, -.06]]]],
    }),
    me(52.3, 60, 6.5, 0xe9e8e2, {}, 'voladaCochaM'),
    me(60, 66, 13, 0xd8b878, { ladrilloVisto: true, fondo: 13 }, 'prismaCochaM'),
    me(66, 74.5, 12.9, 0xc9b08c, { fondo: 11 }, 'cintasCochaM'),
    me(74.5, 92.5, 9.6, 0xd8b66c, { fondo: 9 }, 'casonaEsquinaCochaM'),
  ])),

  ...cuadra(caro, wash, montes, acera(-1005.73, 744.85, del(
    // Tapias encaladas de la esquina de Montes, con su zócalo de piedra.
    ca(-8.6, -1.5, 5.3, 0xddd8cc, {
      tejado: { tipo: 'chapa', sube: .8, vuelo: .5, color: 0x8f8a80, agua: 'izq', fascia: [.14, 0xb9ab92] }, zoc: [.95, 0x9d917d, 'mamposteria'], roturas: [[-8, -2, 1.2, 4.8, 16, 0xc4bba8]],
      v: [['ventana', -3.6, -2.5, 3.25, 4.25, 0x4a3430, { marco: 0xb9ab92, ancho: .12, poyo: 0xb9ab92 }]], garabatos: [[-7.5, -7, 2.3, 0x4a4a4e], [-3.6, -2.2, 1.9, 0xa8a4a0], [-3.4, -2.3, 1.45, 0xa8a4a0]],
    }),
    ca(-1.5, 5.1, 4.5, 0xe0dbd0, {
      remate: 'pretil', remateColor: 0xb3a78f, zoc: [.95, 0x9d917d, 'mamposteria'], roturas: [[-1.2, 5, 1.2, 4.2, 14, 0xc4bba8]], reja: 0x5a5048,
      v: [['reja', .25, 1.6, 1.05, 1.95, 0x6a5a4c], ['ventana', 3.25, 4.5, 3.1, 4, 0x4a4a48, { poyo: 0xc9bfac }], ['reja', 3.3, 4.2, .9, 1.7, 0x6a5a4c]],
    }),
    ca(5.1, 11.3, 6.95, 0xdedbd2, {
      remate: 'pretil', remateColor: 0xb9b09c, bandas: [[4.35, .06, 0xc4bca8, .05], [6.5, .08, 0xc4bca8, .06]], zoc: [1.15, 0xc9c0ac, 'baldosa', 0xb5ab96], reja: 0x5a5048, bajantes: [[7.35, 3, 6.8, 0xc4bca8]],
      v: [['ventana', 6.3, 7.35, 4.45, 5.3, 0x7f8c7c, { poyo: 0xc9c0ac }], ['ventana', 9.1, 10.05, 4.5, 5.35, 0x7f8c7c, { poyo: 0xc9c0ac }], ['reja', 9.6, 10.6, 1.85, 2.7, 0x6a6a60], ['puerta', 7.4, 8.4, .4, 2.8, 0x5f8c88, { hojas: 2, vidrio: .45, marco: 0xcfc8b8, ancho: .1 }]],
    }),
    ca(11.3, 17.3, 9.8, 0xb0625c, { ladrilloVisto: true, fondo: 9 }, 'rojaCaroCochaM'),
    ca(17.3, 26, 4.3, 0xe6e2d8, {
      tejado: { tipo: 'chapa', sube: 1.1, vuelo: .45, color: 0x9a958a }, zoc: [1.1, 0xa89c86, 'mamposteria'], lineas: [[17.4, 25.9, 1.7, 3.4, .6, 0xc4bcaa]], roturas: [[17.5, 25.8, 1.3, 4, 18, 0xcfc8b8]], reja: 0xf4f3ee, medidores: [[19.1, .85, .32, .55, 0xf1efe8]],
      v: [['puerta', 17.35, 18, .2, 2.75, 0x55382c, { hojas: 1, mont: .35 }], ['ventana', 18.95, 19.7, 3.5, 4.05, 0x55382c], ['reja', 20, 21.6, 1.15, 2, 0xb9b2a4, { hojas: 4 }], ['puerta', 23.25, 24.25, .25, 2.65, 0x55302a, { hojas: 2 }]],
      letreros: [[22.55, 24.85, 2.8, 3.85, 0xb4dbe0, [['ODONTOLOGÍA', .2, 0x274a7c, .14], ['REHABILITADORA', .18, 0x274a7c, -.14]], .3]],
      colgantes: [[24.92, 2.8, 3.85, .02, .3, 0x4f9fc4, [['RAYOS X', .11, 0xf4f3ee]], { vertical: true, grueso: .08, marco: 0x4f9fc4 }]],
    }),
    ca(26, 31.3, 5.5, 0xa8757a, {
      tejado: { tipo: 'chapa', sube: .7, vuelo: .5, color: 0x7f8a80, fascia: [.12, 0x9aa89a] }, zoc: [.55, 0x9a8f82, 'mamposteria'], pilastras: [[26.15, .22, 0xc4bcac, .1], [27.95, .2, 0xc4bcac, .1], [31.15, .24, 0xc4bcac, .1]], bandas: [[2.95, .14, 0xc4bcac, .1]], reja: 0xcfcac0,
      v: [['ventana', 26.4, 27.55, 3.95, 4.85, 0x4f5a54, { hojas: 3 }], ['ventana', 28.3, 30.3, 3.8, 4.85, 0xb5a988, { hojas: 5, tile: 'cortina' }], ['puerta', 26.45, 27.2, .2, 2.5, 0x55504a, { hojas: 1 }], ['reja', 28.05, 29.45, 1.55, 2.6, 0xc4bcac], ['puerta', 30.05, 30.75, .2, 2.6, 0x55504a, { hojas: 1 }]],
      placas: [[27, 3.45, .7, .5, 0xd6cfc4], [29.3, 3.4, 1.9, .5, 0xd6cfc4]], medidores: [[27.45, .85, .3, .5, 0xe6e2d6]],
    }),
    ca(31.3, 37.8, 15.3, 0xeedcb4, { ladrilloVisto: true, fondo: 13 }, 'torreCurvaCochaM'),
    ca(37.8, 51, 10.2, 0xa9674c, { ladrilloVisto: true, fondo: 10 }, 'torreonesCochaM'),
    ca(51, 59, 12.1, 0xb0ab9f, { ...solo }, 'estructuraCochaM'),
    ca(59, 65.7, 4.05, 0xd9d5cb, {
      letreros: [[59.1, 65.65, 4.05, 5.5, 0xb03036, [['COMERCIAL GARNICA', .36, 0xf4f3ee, .3], ['HACEB', .24, 0xf0d84a, -.3, -2.2], ['INDURAMA', .22, 0xf4f3ee, -.35, 2.1]], .5]],
      placas: [[62.2, 4.42, 3.2, .55, 0x3f8fc0, .505], [59.7, 4.75, 1.1, 1.3, 0xc9403a, .505]],
      toldos: [[59, 65.7, 3.75, 3, .95, 0x2f86c4, { faldon: .34, texto: [['SAMSUNG', .24, 0xf4f3ee]] }]], pilastras: [[59.3, .5, 0xe6e2d8, .06], [62.2, .5, 0xe6e2d8, .06], [65.4, .5, 0xe6e2d8, .06]],
      v: [['tienda', 59.65, 61.9, .1, 2.75, 0x8a8d8f, { tile: 'celulares' }], ['tienda', 62.5, 65.05, .1, 2.75, 0x8a8d8f, { tile: 'oficina' }]],
    }),
    ca(65.7, 73.5, 5.7, 0xe3dfd4, {
      zoc: [.88, 0x9a9184, 'baldosa', 0xd9d5cb], bandas: [[4.12, .1, 0xb9b09c, .16], [.97, .08, 0xefece4, .05], [5.62, .12, 0xb9b09c, .16]], roturas: [[65.9, 73.2, 1.2, 4, 9, 0xcfc9bb]],
      v: [['ventana', 66.5, 68.2, 4.25, 5.35, 0xa8743c, { hojas: 3, marco: 0xe9e4d6, ancho: .1 }], ['ventana', 70.6, 72.3, 4.25, 5.35, 0xa8743c, { hojas: 3, marco: 0xe9e4d6, ancho: .1 }], ['puerta', 66.3, 67.4, .15, 2.4, 0xb5a888, { hojas: 2, mont: .3 }],
        ['tienda', 69.55, 72, .1, 2.6, 0x4a4643, { tile: 'celulares' }]],
      letreros: [[68.3, 73, 2.68, 2.92, 0x2f86c4, [['SAMSUNG', .15, 0xf4f3ee, 0, -.8]], .3]],
    }, 'vallasGarnicaCochaM'),
    ca(73.5, 77, 6.35, 0xd2c3ab, {
      remate: 'losa', remateColor: 0xb3a189, bandas: [[5.3, .1, 0xb9a78f, .1]], placas: [[75.8, 3.95, .85, .28, 0xe2c23a], [76.1, 3.95, .26, .28, 0x3f6f9c, .035]], garabatos: [[74, 75.8, 1.6, 0x3a3a3e], [74.2, 75.4, 2.1, 0x3a3a3e]], roturas: [[73.6, 76.8, .3, 1, 5, 0xb09c84]],
    }),
  ))),
]
