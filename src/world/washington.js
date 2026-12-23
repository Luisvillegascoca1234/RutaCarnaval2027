import { cuadra, acera, predio } from './predios'
import { norte as tramo } from './mierPetot'

const wash = 'WASHINGTON', mier = 'ADOLFO MIER', montes = 'PRESIDENTE MONTES'

// Washington (Bolívar–Junín) y Adolfo Mier (Camacho–Presidente Montes, acera
// norte; Washington–Montes, acera sur). Anchos, alturas y vanos salen de los
// alzados rectificados de las panorámicas de agosto de 2015.
const liso = { plainRoof: true, sinBajante: true }
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true, sinBajante: true, plainRoof: true }
const casa = (ancho, estilo, alto, color, extras = liso) => predio(ancho, estilo, alto, color, [], extras)

const roble = 0x55382d, pino = 0xa8743a, azulTigo = 0x2a43a4, tiza = 0xf1efe6
const piedra = (h, c = 0x8a7d68) => [h, c, 'mamposteria']

const azurduy = { ...liso, bajantes: [8.1, 21.8, 30.8], portico: [0.2, 4, 7.7], volados: [[0, 7.4], [8.6, 10.6], [13.6, 21], [27, 30.5]],
  ejes: [1.9, 5.6, 9.6, 13, 16.1, 19.4, 23.4, 26.4, 29.3], altas: [26.4, 29.3], rotulo: 3.8 }

export const washington = [
  ...cuadra(wash, mier, 'BOLÍVAR',
    // Acera oeste, de Adolfo Mier a Bolívar.
    acera(-1135.04, 1119.67, [
      casa(23.5, 'zincWashington', 3.65, 0xa8aca6, { ...liso, customRoof: true }),
      casa(5.1, 'clinicaWashington', 3.2, 0xe4e3dc),
      casa(13.4, 'ladrilloWashington', 8.7, 0xcdbf9f),
      casa(7.6, 'jardinWashington', 6.2, 0xb78d78, libre),
      casa(21.0, 'iglesiaWashington', 8.2, 0xf0ece1, libre),
      casa(18.24, 'naranjaWashington', 9, 0xe59a58),
    ], {
      aparcar: [14.5, 36.2, 68.4],
      arboles: [18.5, 27.8, 37.2, 64.0, 72.5, 80.2],
      poda: true,
      postes: [4.2, 31.5, 60.8, 84.5],
      semaforo: 'inicio',
    }),
    // Acera este, de Adolfo Mier a Bolívar.
    acera(-1152.99, 1207.55, [
      casa(18.7, 'mentaWashington', 9.85, 0xefeee6, { ...liso, customRoof: true, fondo: 7, vanos: [3.7, 8.9, 14.6], portada: 3.7 }),
      casa(8.8, 'blancoWashington', 10.4, 0xe3e6e4),
      casa(15.6, 'pabellonComando', 9.7, 0x7a9c76),
      casa(6.3, 'portonComando', 4.2, 0x7aa67c, libre),
      casa(39.8, 'comandoWashington', 5.75, 0x7aa67c, { ...liso, customRoof: true }),
    ], {
      aparcar: [],
      postes: [8.5, 42.0, 74.0],
      baldosas: true,
    }),
  ),
  ...cuadra(mier, wash, montes,
    // Acera norte, de Washington a Presidente Montes; el Banco Mercantil
    // conserva su frente en el extremo este.
    acera(-1044.76, 1136.88, [
      casa(31.0, 'juanaAzurduy', 10.6, 0xe9e0bd, azurduy),
      casa(5.4, 'adobeMier', 5.2, 0xa08a6c, libre),
      casa(11.0, 'departamentalMier', 6.2, 0xd98a50),
      casa(10.0, 'franjaMier', 5.3, 0xd8c3a8),
      casa(11.4, 'hamacasMier', 6.1, 0xeceae2),
    ], {
      retorno: 'fin',
      conservar: 1,
      aparcar: [],
      baranda: [2.4, 15.8],
      barandaAmarilla: true,
      colegio: true,
      postes: [4.5, 36.2, 63.5],
      baldosas: true,
    }),
    // Acera sur, de Washington a Presidente Montes.
    acera(-1124.94, 1122.88, [
      casa(22.0, 'mentaWashington', 9.85, 0xefeee6, { ...liso, customRoof: true, fondo: 7, vanos: [1.6, 4.9, 8.6, 12.1, 15.8, 19.6] }),
      casa(9.4, 'andinoMier', 12, 0xe4dfd2),
      casa(8.8, 'balconMier', 8.6, 0xdeddd4, { ...liso, customRoof: true }),
      casa(18.0, 'casonaMier', 9.2, 0xd2cec1, { ...liso, customRoof: true, zocaloVerde: 1.5, vanos: [[2.4], [6.2], [11.2], [15.9, 'puerta']], oxidado: 11.2 }),
      casa(23.55, 'casonaMier', 9.4, 0xe6e1d3, { ...liso, customRoof: true, vanos: [[1.4], [6.3], [10.9], [17.2], [21.3]], oxidado: 21.3, bajantes: [4.7, 14.9, 23.3], mural: true }),
    ], {
      aparcar: [],
      postes: [9.2, 44.5, 76.2],
      // El semáforo ya cuelga del pilar de la recova.
      paso: 81.85,
      baldosas: true,
    }),
  ),
  ...cuadra(wash, 'JUNÍN', mier,
    // Acera oeste, de Junín a Adolfo Mier. Las abscisas corren desde Mier.
    acera(-1108.72, 1021.56, [
      tramo(64.8, 91.7, 4.95, 0xb7b6ae, {
        remate: 'cornisa', remateColor: 0xb3a48c, zoc: [.5, 0x8f897e], bandas: [[4.35, .1, 0xc4baa2, .14]],
        pinta: [[74.5, 82.6, .5, 4.2, 0xe6dcc6], [87.0, 91.7, .1, 4.3, 0xeceae4]], placas: [[78.6, 2.95, 7.4, .85, 0xb9402f, .05]],
        faldones: [[74.8, 82.4, 3.35, 3.5, 0x3f8a78, .7]],
        textos: [['PENSIÓN FAMILIAR', 78.8, 3.1, 4.6, .4, 0xf3e6c4, { d: .06 }], ['NARUTITO', 78.8, 2.68, 2.4, .32, 0xf3e6c4, { d: .06 }]],
        manchas: [[70.8, 2.4, 2.2, 1.2, 0xa9a89f]], garabatos: [[69.9, 72.6, 1.3, 0x6a6a6a]],
        vanos: [['cortina', 67.6, 2.9, 2.75, 0x8a2f35, .1], ['puerta', 74.0, 1.6, 2.35, 0x7a2c33, .1, { hojas: 2 }], ['tienda', 77.6, 1.9, 2.3, 0xe8e6de, .1],
          ['reja', 81.2, 1.7, 1.3, 0x7a3a30, 1.0, { hojas: 4 }], ['puerta', 85.4, 1.2, 2.4, 0x6a4a3a, .1], ['reja', 89.4, 1.3, 1.3, 0x6b6e6c, 1.1]],
      }),
      casa(12.4, 'espejoWashington', 13.6, 0x3a5c80),
      casa(15.7, 'celesteViejaWashington', 5.4, 0xa9bcc4),
      casa(7.8, 'aguaWashington', 5, 0x86c3a6),
      tramo(17.6, 28.9, 4.9, 0xdcd6c4, {
        remate: 'pretil', remateColor: 0x9a5a48, zoc: [.45, 0x9a9384], bandera: 25.9,
        placas: [[19.6, 3.05, 2.5, .95, 0xf0efe9, .05], [25.7, .95, .42, .5, 0xd8d6cf, .03], [25.7, .4, .42, .5, 0xd8d6cf, .03]],
        textos: [['sembrar', 19.9, 3.05, 1.4, .3, 0x9c2f33, { d: .06 }], ['sartawi', 20.0, 2.75, 1.2, .2, 0x5a5a5a, { d: .06 }]],
        manchas: [[22.8, 3.8, 1.8, .9, 0xc9b9a2], [27.2, 3.9, 1.3, .7, 0xb08d78]],
        vanos: [['cortina', 19.8, 1.9, 2.0, 0x86b23c, .1], ['cortina', 24.1, 1.9, 2.15, 0x7e2f33, .1], ['porton', 27.6, 2.3, 2.3, 0xb5823e, .1, { mont: .35 }]],
      }),
      casa(9.0, 'celesteWashington', 10.6, 0xd3cab0),
      casa(8.6, 'torreFranjas', 12.4, 0xb5654d, { ...liso, torre: true }),
    ], { aparcar: [22, 48, 74], postes: [13, 55, 84], arboles: [] }),
    // Acera este, de Junín a Adolfo Mier.
    acera(-1122.1, 1113.39, [
      tramo(0, 17.3, 3.4, 0xe0dccf, {
        tejado: { tipo: 'chapa', sube: .7, vuelo: .35, color: 0xa7a49b }, zoc: [.4, 0x9a9488],
        pinta: [[5.6, 8.2, .4, 2.85, 0xe0662a], [9.4, 11.6, .4, 2.85, 0x4fa54c], [14.2, 15.9, .4, 2.85, 0x4fa54c]],
        vanos: [['reja', 2.2, 1.2, 1.2, 0x6b4a3a, 1.1], ['cortina', 6.9, 1.4, 2.2, 0x6d6a66, .1], ['cortina', 10.5, 1.3, 2.2, 0x4a4a48, .1], ['puerta', 13, 1.0, 2.2, 0x5a3a34, .1], ['cortina', 15, 1.0, 2.1, 0x8a8a84, .1], ['puerta', 16.6, .8, 2.1, 0x6b3a33, .1]],
      }),
      casa(3.8, 'obraWashington', 12.6, 0xe8e6de, libre),
      tramo(21.1, 33.4, 4.7, 0xcf8a74, {
        remate: 'losa', remateColor: 0xe0d6c4, zoc: piedra(.45, 0xb3a596),
        placas: [[27.5, 3.75, 2.2, .75, 0xe9ede6, .06], [30, 3.3, 2.3, 1.0, 0xe9ede6, .05]],
        textos: [['THEREDUCT', 27.5, 3.75, 1.9, .3, 0x2f7a5a, { d: .07 }], ['THEREDUCT', 30, 3.45, 2, .3, 0x2f7a5a, { d: .06 }]],
        vanos: [['reja', 22.4, .9, 1.7, roble, 1.0, { marco: 0xe3d2bf, poyo: 0xe3d2bf }], ['puerta', 25.4, .8, 2.4, 0x8a5a34, .1, { marco: 0xe3d2bf }], ['puerta', 28.2, .8, 2.4, 0x8a5a34, .1, { marco: 0xe3d2bf }],
          ['cortina', 30.2, 1.4, 2.35, 0xb9bab4, .1], ['reja', 32.2, .85, 1.7, roble, 1.0, { marco: 0xe3d2bf, poyo: 0xe3d2bf }]],
      }),
      casa(16.6, 'arcosWashington', 5.4, 0xe8e4da),
      casa(41.46, 'juanaAzurduy', 10.6, 0xe9e0bd, { ...liso, bajantes: [0.5, 7, 16.8, 26.7], portico: [38.1, 41.2], volados: [[0.7, 4], [13.3, 20.5], [28, 35.1]],
        ejes: [2.3, 5.3, 8.3, 11, 15, 18.6, 21.9, 25.2, 29.6, 33.2, 36.3, 39.6], puerta: 8.3 }),
    ], { aparcar: [27, 44], postes: [32, 58, 82], arboles: [], colegio: true }),
  ),
  // Adolfo Mier, acera norte, de Camacho a Washington.
  ...cuadra(mier, 'CAMACHO', wash,
    acera(-1132.22, 1110.18, [
      tramo(0, 9.3, 4.6, 0xb4564a, {
        remate: 'pretil', remateColor: 0x5a4038, zoc: [.45, 0x7f4a42], garabatos: [[.6, 2.4, 1.2]], placas: [[2.9, 2.8, .4, .6, 0xd3d0c6, .06]],
        vanos: [['reja', 3.9, 2.2, 1.35, 0x3a2c28, 1.1, { hojas: 4, poyo: 0xa04a40 }], ['puerta', 7.4, 1.4, 2.5, 0x3a2420, .1, { hojas: 2, vidrio: .45 }]],
      }),
      tramo(9.3, 16, 2.9, 0xd9ab95, {
        fondo: .45, remate: 'pretil', remateColor: 0xe5c2ae, garabatos: [[14.4, 15.2, 1.2]],
        vanos: [['chapa', 11.4, 2.7, 2.4, 0xe6e2d8, .1, { hojas: 2 }], ['chapa', 13.6, .9, 2.2, 0xe6e2d8, .1]],
      }),
      tramo(16, 25.8, 8.9, 0xe2cf9f, {
        remate: 'losa', remateColor: 0xc9b98c, zoc: [.4, 0xa65a48], bandas: [[2.75, .06, 0xf0e6c8, .05], [5.85, .1, 0xd2bf8e, .08]],
        faldones: [[16.5, 19.4, 9, 9.7, 0xd8c594, .3], [22.8, 25.4, 9, 9.7, 0xd8c594, .3]],
        vanos: [['porton', 17.4, 2.0, 2.4, 0xa8783c, .1, { mont: .35 }], ['puerta', 19.1, .8, 2.4, 0xa8783c, .1, { mont: .35, num: '846' }], ['reja', 21.5, 1.7, 1.45, pino, 1.0, { hojas: 4, reja: 0xd9d6cc }], ['reja', 24, 2, 1.45, pino, 1.0, { hojas: 4, reja: 0xd9d6cc }],
          ['ventana', 17.2, .7, 1.15, pino, 3.9], ['balconera', 20.6, 1.9, 1.5, pino, 3.6], ['ventana', 24.6, 1.6, 1.3, pino, 3.7, { hojas: 3 }],
          ['balconera', 17.9, 1.8, 1.25, pino, 6.75], ['ventana', 21, 1.4, .95, pino, 7], ['balconera', 24.4, 1.5, 1.2, pino, 6.7]],
      }),
      tramo(25.8, 31.4, 7.7, 0xb5ab9b, {
        remate: 'pretil', remateColor: 0x9a6a55, zoc: [2.7, 0xa3a29a, 'baldosa', 0x8c8b84], pinta: [[25.8, 31.4, 2.75, 3.6, 0xb9b2a5], [28.4, 31.4, 5.6, 7.7, 0xb07a62, 'ladrillo']],
        bandas: [[2.75, .14, 0xc2bbad, .5], [3.6, .1, 0xb9b2a5, .55], [5.6, .14, 0xc2bbad, .5]], placas: [[27.7, 3.15, 1.1, .75, 0xe3e6ea, .56]], textos: [['Entel', 27.7, 3.1, .8, .26, 0x2b5a9a, { d: .57 }]],
        vanos: [['puerta', 27, 1.1, 2.2, 0x4a3630, .1], ['porton', 30, 1.9, 2.3, 0x4a3630, .1], ['ventana', 27.2, 2, 1.35, 0x8a8278, 4, { hojas: 4 }], ['ventana', 29.9, 2.2, 1.35, 0x8a8278, 4, { hojas: 4 }], ['ventana', 26.9, 1.3, 1.1, 0x6a5a4c, 6.1], ['ventana', 30, 1.8, 1.2, 0x7a4a3a, 6, { hojas: 3 }]],
      }),
      tramo(31.4, 39.9, 3.15, azulTigo, {
        tejado: { tipo: 'teja', sube: .9, vuelo: .35, color: 0xb9a796 }, zoc: [.15, 0x9a968e], pinta: [[31.4, 39.9, 2.8, 3.15, 0xd9d6cc]],
        tigos: [[32.2, 1.55, .6, { burbujas: 'no' }], [37.2, 1.5, .78]], placas: [[34.2, 2.7, .35, .35, 0xc2332d, .05]], medidores: [[31.9, .75], [37.5, .5]],
        vanos: [['tienda', 34.3, 1.3, 2.15, 0x3a3a40, .1], ['puerta', 38.8, .85, 2.0, 0x5a3830, .1]],
      }),
      tramo(39.9, 45.6, 4.9, 0xc99684, {
        remate: 'cornisa', remateColor: 0x8a6a5c, zoc: [.3, 0x5a4238], pinta: [[39.9, 45.6, .3, 1.95, 0x55332c]],
        lineas: [[39.95, 45.55, .1, 1.9, .16, 0x2f1f1b, true]], bandas: [[2.0, .12, 0x9a6a5a, .5]],
        vanos: [['ventana', 43, 2.6, 1.2, 0x5a4a44, 3.2, { hojas: 4 }], ['ventana', 40.6, .6, .8, 0x5a4a44, 3.4], ['reja', 44.1, 1.6, 1.0, 0x5a3a33, .75]],
      }),
      tramo(45.6, 48, 2.95, 0xa8563f, {
        fondo: .45, remate: 'pretil', remateColor: 0xb9886f, medidores: [[47.8, 1.5], [47.8, 1.9]],
        vanos: [['chapa', 46.3, .85, 2.0, 0x6b2f2a, .1], ['puerta', 47.2, .8, 2.0, 0x7a3a30, .1, { num: '856' }]],
      }),
      tramo(48, 54.9, 2.85, azulTigo, {
        tejado: { tipo: 'chapa', sube: .8, vuelo: .3, color: 0xc7cbcb }, pinta: [[48, 54.9, 2.55, 2.85, 0xd3d6d4]], tigos: [[49.5, 1.85, .5], [53.3, 1.85, .5]],
        placas: [[51.4, 2.45, 2.2, .35, 0xe9ede9, .06], [48.4, 1.05, .35, .6, 0xe3dfd3, .04], [52.3, 1.1, .5, .9, 0xd9dfe2, .04]], textos: [['AQUÍ TIGO', 52, 2.45, 1, .18, 0x2a43a4, { d: .07 }]],
        vanos: [['tienda', 51.2, 1.4, 2.0, 0x8e9291, .1], ['tijera', 50.3, .3, 2.0, 0xd8dcda, .1]],
      }),
      tramo(54.9, 65.4, 5.6, 0xe4ddcc, {
        remate: 'losa', remateColor: 0x9c3f3a, zoc: [.15, 0x8c7d70], pinta: [[54.9, 65.4, .15, 2.55, 0xd3a07c], [57.7, 65.4, 2.65, 3.65, 0xa2423e]],
        bandas: [[2.6, .12, 0xe4ddcc, .5]], bajantes: [[61.7, .2, 5.5, 0x8a3530], [55.1, 2.6, 5.5, 0x8a3530]],
        vanos: [['reja', 56, .8, 1.3, pino, .85], ['puerta', 57.1, 1.0, 2.2, 0xc58a45, .1], ['porton', 59.8, 3, 2.2, 0xc58a45, .1, { mont: .3 }], ['puerta', 62.6, 1.1, 2.2, 0xc58a45, .1], ['reja', 63.9, 1.2, 1.3, pino, .85, { reja: 0x7a3a36 }],
          ['balconera', 56.4, 1.6, 1.8, pino, 2.75], ['ventana', 58.8, 1.7, 1.6, pino, 3.7], ['ventana', 60.7, 1.4, 1.6, pino, 3.7], ['ventana', 63.6, 3.3, 1.6, pino, 3.7, { hojas: 6 }]],
      }),
      tramo(65.4, 76.9, 4.7, 0xe6dfc9, {
        remate: 'losa', remateColor: 0xb5a593, zoc: [.55, 0xb0a99a], bandas: [[4.1, .12, 0xb58a72, .1]],
        lineas: [[65.5, 76.8, .95, 4.1, .55, 0xa8443c]], placas: [[69.8, 3.1, 3.2, 1.05, 0xb5433c, .06], [71.7, 1.55, .5, .1, 0x3a3a3a, .05]],
        textos: [['U.M.I. 27 DE MAYO', 69.8, 3.4, 2.8, .32, 0xeadfb9, { d: .07 }], ['GINECOLOGÍA', 69.8, 3.05, 1.8, .16, 0xeadfb9, { d: .07 }], ['OBSTETRICIA', 69.8, 2.8, 1.8, .16, 0xeadfb9, { d: .07 }]],
        vanos: [['reja', 66.4, 1.1, 2.2, 0x8a5a34, .6, { marco: 0xb5433c }], ['puerta', 70, 1.4, 2.5, 0x9a6638, .1, { marco: 0xb5433c, ancho: .24, mont: .8, pano: 1 }], ['porton', 74, 2.5, 2.7, 0x9a6638, .1, { mont: 1.1 }]],
      }),
      casa(5.4, 'torreFranjas', 12.4, 0xb5654d, { ...liso, lado: 'mier' }),
    ], { aparcar: [5, 29, 62], postes: [3, 32, 55, 77], arboles: [] }),
  ),
]
