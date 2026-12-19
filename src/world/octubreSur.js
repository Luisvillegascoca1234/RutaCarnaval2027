import { acera, cuadra, predio as casa, local, puerta, porton, cortina } from './predios'
import { obraSeisAldana, rejaSeisAldana } from './aldanaEsquinas'
import { volumenRotonda, altoRotonda, ocreRotonda, estiloRoja } from './octubreSurTrazado'

const zinc = { plainRoof: true, roof: 'zinc' },
  liso = { plainRoof: true }
const seis = '6 DE OCTUBRE',
  tarija = 'TARIJA',
  plaza = 'PLAZA INGAVI'
const parque = { sinEje: true, sinInicio: true, sinFin: true }
const callejon = { alBorde: true, sinFin: true }
const delgada = { ...zinc, fondo: 5.77 }
const lateral = (largo, desde, extremo = false) =>
  casa(largo, 'naveRotonda', altoRotonda, 0xdbcbb1, [], { ...volumenRotonda, desde, extremo })
const roja = (w) => casa(w, 'ingaviRoja', 7.882, 0xab5642, [], estiloRoja)
const bloque = (w) => casa(w, 'bloqueIngavi', 6.775, 0xe1dfcf, [], liso)
const adobes = (w, c, h = 4.583) => casa(w, 'muroSanFelipe', h, c, [], delgada)

export const octubreSur = [
  ...cuadra(
    seis,
    'ALDANA',
    'SAN FELIPE',
    acera(
      -900.81,
      1593.94,
      [
        obraSeisAldana(9.4),
        casa(18.96, 'consultorioAldana', 8.31, 0xd1b995, [], zinc),
        casa(11.6, 'azulAtrio', 6.28, 0x9ec7d2, [], liso),
        casa(9.16, 'mundoRotonda', 6.757, 0xd66f6b, [], liso),
        casa(5.84, 'lienzoAtrio', 7.261, 0xb95339, [], liso),
        casa(4, 'porteriaAtrio', 3.417, 0xbaa693, [], zinc),
        casa(16.26, 'torreAtrio', 36.97, 0x777b7b, [], { ...liso, fondo: 12.07 }),
        casa(10.23, 'miradorPiedra', 9.565, 0xe9dfd1, [], zinc),
        adobes(9.426, 0xdfc695, 4.812),
        casa(7.874, 'balcones', 8.43, 0xe0cdab, [puerta(), puerta(), puerta()], {
          ejes: 2,
          marco: 0x595142,
        }),
        casa(13.06, 'patioHospicio', 5.631, 0xd7c4ac, [], zinc),
        casa(
          8.65,
          'galeria',
          10.18,
          0xe8ded1,
          [local('H.A. DENT', 'optica', 'blanco'), puerta('metal')],
          { ...liso, marco: 0x48585a },
        ),
        casa(11.47, 'adobe', 5.343, 0xe7d3b5, [puerta(), porton(0x91674f), puerta()], {
          ejes: 3,
          marco: 0x503833,
        }),
        casa(11.1, 'miradorVerdeTarija', 12.885, 0xeadcb8, [], liso),
        casa(7.51, 'coronacionSanFelipe', 4.421, 0xf2e5d9, [], { ...zinc, customRoof: true }),
        casa(11.6, 'ladrillo', 10.913, 'ladrillo', [puerta(), porton(0x695a4b), cortina()], {
          ...liso,
          ejes: 3,
          marco: 0x56575d,
        }),
      ],
      {
        ...callejon,
        largoPaseo: 149.3,
        postes: [2.32, 32.98, 63.34, 100.16, 132.88],
        arboles: [61.07, 73.713, 79.421, 97.688],
        aparcar: [37.6, 45.72, 55.1, 60.38, 68.56, 80.812, 87.136, 103.64, 116.27, 132.56],
      },
    ),
    acera(
      -897.97,
      1633.03,
      [
        rejaSeisAldana(8.6),
        casa(5.529, 'adobe', 4.825, 0xe4dbbf, [puerta(), puerta('metal')], { ...zinc, ejes: 2 }),
        casa(10.644, 'tapial', 4.548, 0xe6e3db, [porton(0x742b27), local('', 'malla')], {
          ...zinc,
          zocalo: 0x8b433a,
        }),
        bloque(8.018),
      ],
      { ...callejon, postes: [11.48, 28.77], aparcar: [12.42, 21.91] },
    ),
    acera(
      -941.83,
      1754.21,
      [
        lateral(39.38, 0, true),
        adobes(8.135, 0xe0d3ba, 3.74),
        casa(8.82, 'balcones', 7.788, 0xc7aa84, [puerta(), puerta('madera')], {
          ...delgada,
          ejes: 2,
          marco: 0x646148,
        }),
        casa(9.21, 'patioHospicio', 5.702, 0xd3bc99, [], delgada),
        adobes(11.645, 0xd6c7b1),
        casa(8.76, 'bloqueIngavi', 6.897, 0xe0baa3, [], delgada),
        casa(11.74, 'vecindad', 7.432, 'marfil', [puerta(), porton(0x575957), puerta()], {
          ...delgada,
          ejes: 3,
          marco: 0x8b6a59,
        }),
        casa(8.26, 'miradorPiedra', 9.789, 0xeee1c0, [], delgada),
      ],
      {
        ...callejon,
        sinInicio: true,
        largoPaseo: 86.52,
        postes: [3.73, 25.736, 59.136, 82.18],
        arboles: [7.946, 14.152, 21.692, 37.174],
        aparcar: [10.56, 16.49, 26.488, 35.377, 44.718, 54.156, 67.823, 78.441],
      },
    ),
  ),
  // La cara este de la nave sigue el quiebre de Tarija. Los dos tramos
  // se miden desde el mismo origen para hacer coincidir las pilastras.
  ...cuadra(
    tarija,
    plaza,
    'BALLIVIÁN',
    acera(-893.58, 1645.25, [lateral(19.68, 0)], {
      ...callejon,
      sinInicio: true,
      postes: [15.44],
      arboles: [3.27, 9.47],
      aparcar: [7.126, 13.123],
    }),
    acera(
      -903.06,
      1675.65,
      [
        lateral(19.7, 19.684, true),
        adobes(6.14, 0xd0c2b2, 3.779),
        casa(10.03, 'patioHospicio', 5.331, 0xe3d0ac, [], delgada),
        casa(8.56, 'portal', 7.753, 0xe2d2b4, [puerta(), puerta('porton')], {
          ...delgada,
          marco: 0x78463a,
          ejes: 2,
        }),
        adobes(7.91, 0xe4dbcf, 4.45),
        casa(7.44, 'bloqueIngavi', 7.514, 0xceb297, [], delgada),
      ],
      {
        sinInicio: true,
        alBorde: true,
        postes: [7.167, 28.689, 52.77],
        arboles: [3.78, 12.71, 19.677, 32.452, 40.776],
        aparcar: [5.71, 11.53, 17.517, 32.45, 44.96],
      },
    ),
    acera(
      -910.78,
      1728.57,
      [
        roja(8.693),
        casa(12.867, 'galeriaIngavi', 8.134, 0xa35541, [], { ...liso, customRoof: true }),
        roja(9.23),
      ],
      { alBorde: true, sinInicio: true, postes: [5.69, 26.997], aparcar: [8.76, 17.693] },
    ),
  ),
  ...cuadra(
    tarija,
    'BALLIVIÁN',
    'SAN FELIPE',
    acera(
      -923.24,
      1731.93,
      [
        adobes(11.746, 0xe7dfce, 4.496),
        adobes(7.725, 0xeae5d8, 4.055),
        casa(7.37, 'lienzoAtrio', 7.228, 0xa64a36, [], delgada),
      ],
      { ...callejon, largoPaseo: 8.437, sinInicio: true, postes: [], aparcar: [] },
    ),
    acera(
      -920.05,
      1760.98,
      [
        casa(9.241, 'rosaTarija', 6.92, 0xcb8c7c, [], liso),
        casa(10.713, 'boticaTarija', 7.078, 0xf2eee3, [], { ...liso, customRoof: true }),
      ],
      { ...callejon, largoPaseo: 6.015, postes: [3.187], aparcar: [] },
    ),
  ),
  ...cuadra(
    plaza,
    seis,
    tarija,
    acera(
      -901.53,
      1643.05,
      [casa(4.64, 'frenteRotonda', altoRotonda, ocreRotonda, [], volumenRotonda)],
      parque,
    ),
    acera(
      -866.83,
      1641.67,
      [
        bloque(8.326),
        casa(8.87, 'galeria', 10.52, 0xd5cdc0, [puerta(), cortina(0x864e3d)], {
          ...liso,
          marco: 0x895e42,
        }),
        casa(6.054, 'tapial', 4.54, 'cal', [porton(0x8b4d3d)], zinc),
        casa(10.204, 'bloqueIngavi', 7.34, 0xcd9577, [], zinc),
      ],
      parque,
    ),
    acera(-863.81, 1644.03, [casa(3.831, 'bloqueIngavi', 7.34, 0xcd9577, [], zinc)], parque),
    acera(
      -863.41,
      1648.28,
      [casa(4.267, 'tapial', 3.815, 'arena', [porton(0x7a5647)], zinc)],
      parque,
    ),
    acera(-860.17, 1649.16, [casa(3.352, 'tapial', 3.815, 'arena', [], zinc)], parque),
    acera(-859.26, 1651.29, [casa(2.32, 'tapial', 3.815, 'arena', [], zinc)], parque),
    acera(
      -872.86,
      1702.93,
      [
        bloque(7.277),
        casa(10.104, 'bloqueIngavi', 6.664, 0xbd654d, [], { ...liso, marco: 0xf0ece2 }),
        casa(14.3, 'galeriaIngavi', 8.134, 0xa35541, [], { ...liso, customRoof: true }),
        roja(10.873),
        casa(10.853, 'miradorPiedra', 10.635, 0xeee3cf, [], liso),
      ],
      parque,
    ),
    acera(-874.95, 1703.6, [casa(2.198, 'tapial', 4.83, 0xa76559, [], zinc)], parque),
    acera(
      -899.66,
      1697.55,
      [roja(9.136), bloque(10.123), casa(6.09, 'tapial', 4.83, 0xa76559, [porton(0x684839)], zinc)],
      parque,
    ),
  ),
]
