import { cuadra, acera, predio as casa, local, puerta, porton } from './predios'
import { ensancheNorte, ensancheTransversal } from './octubreNorteTrazado'

const seis = '6 DE OCTUBRE'
const norte = { ensanche: ensancheNorte, baldosas: true, poda: true }
const transversal = { ensanche: ensancheTransversal, alBorde: true, adoquin: true, poda: true }
const liso = { plainRoof: true }
const zinc = { ...liso, roof: 'zinc' }
const abierto = { ...liso, customBlock: true, customRoof: true, muroHasta: 0 }

// El lado occidental de Aroma a Rodríguez corresponde al Parque de la
// Unión Nacional. Su acera se trata con los caminos y muros del parque.
export const octubreNorte = [
  ...cuadra(
    seis,
    'RODRÍGUEZ',
    'LEÓN',
    acera(
      -538.73,
      381.55,
      [
        casa(11.32, 'entelRodriguez', 8.652, 0xdabd98, [], liso),
        casa(
          8.57,
          'casaCanelaNorte',
          7.518,
          0xc77761,
          [puerta('malla'), local('', 'celulares'), puerta('madera')],
          zinc,
        ),
        casa(7.985, 'muroRojoNorte', 5.341, 'cal', [puerta(), puerta(), porton(0xe4e0d6)], zinc),
        casa(5.461, 'casaMuralNorte', 5.407, 'cal', [], zinc),
        casa(14.209, 'portadasLeon', 5.471, 'piedra', [], zinc),
        casa(12.237, 'portadasLeon', 5.471, 0xc5785e, [], { ...zinc, cajeros: true }),
        casa(8.816, 'bodegaLeon', 5.378, 'ocre', [], zinc),
        casa(8.23, 'volcanNorte', 15.322, 'maiz', [puerta('porton'), puerta('porton')], {
          ...liso,
          ladrilloVisto: true,
        }),
        casa(5.156, 'tapialFotosNorte', 5.684, 'arena', [], zinc),
        casa(6.638, 'revoqueGastado', 5.412, 0xe8dfcb, [], {
          ...zinc,
          vanos: [
            [0.188, 1.346, 'ventana', 1.256, 0x664235],
            [0.487, 0.92, 'madera', 2.319, 0x613e2d],
            [0.855, 1.185, 'madera', 2.467, 0x764330],
          ],
          antepecho: 1.709,
          altoBase: 0.33,
          jamba: 0xd7c9ad,
          zocalo: 0x985c42,
          alero: 0x8e6547,
          contador: 0.686,
          pinta: [0.593, 0.79],
        }),
        casa(9.67, 'casaCedroNorte', 8.669, 'crema', [], zinc),
        casa(8.195, 'vivaLeon', 5.23, 0xabcc4c, [], liso),
      ],
      {
        ...norte,
        dobleAmarilla: true,
        postes: [2.03, 11.89, 43.41, 78.87, 104.56],
        arboles: [
          4.34, 16.62, 22.83, 28.81, 37.81, 49.24, 55.86, 61.53, 67.8, 75.84, 82.01, 88.72, 95.27,
          101.31, 106.81,
        ],
        aparcar: [10.63, 22.23, 35.05, 42.46, 63.27, 71.05, 91.91],
      },
    ),
    acera(
      -541.77,
      491.09,
      [
        casa(7.055, 'blancaRodriguez', 8.12, 'humo', [], liso),
        casa(13.094, 'casaJuguetes', 6.035, 0xd3aa76, [], zinc),
        casa(10.842, 'illimaniNorte', 17.568, 'blanco', [], {
          ...liso,
          fondo: 13.64,
          ladrilloVisto: true,
        }),
        casa(14.314, 'juegosNorte', 7.433, 'salvia', [], liso),
        casa(10.683, 'obraOctubreNorte', 19.687, 'cemento', [], abierto),
        casa(15.822, 'farmaciaFrontones', 10.636, 'blanco', [], liso),
        casa(7.46, 'listonesVerdes', 15.531, 'cal', [], liso),
        casa(7.118, 'tucan', 12.963, 'maiz', [], { ...liso, ladrilloVisto: true }),
        casa(11.912, 'fubode', 13.554, 'cal', [], { ...liso, ladrilloVisto: true }),
        casa(6.618, 'tiendaLeonNorte', 10.65, 0xdca967, [], liso),
      ],
      {
        ...norte,
        sombrillas: [3.785],
        postes: [1.028, 29.44, 39.41, 55.127, 89.5],
        arboles: [
          9.24, 14.53, 19.95, 31.52, 36.71, 42.85, 45.966, 52.354, 58.278, 68.29, 77.47, 83.41,
          91.27, 101.65,
        ],
        aparcar: [7.7, 14.43, 28.702, 74.194, 84.53, 91.43],
        semaforo: 'fin',
        frenteCruce: true,
      },
    ),
  ),

  ...cuadra(
    seis,
    'AROMA',
    'RODRÍGUEZ',
    acera(
      -521.09,
      371.16,
      [
        casa(4.557, 'tiendaAromaNorte', 4.864, 0xb83034, [], zinc),
        casa(9.68, 'cajeroBCPNorte', 7.336, 'humo', [], liso),
        casa(10.327, 'fieOctubreNorte', 11.239, 0xedd5a2, [], { ...liso, ladrilloVisto: true }),
        casa(7.13, 'condorNorte', 6.845, 'crema', [], liso),
        casa(7.202, 'balconesNorte', 8.731, 'ladrillo', [], { ...zinc, enladrillado: true }),
        casa(7.386, 'balconesNorte', 8.731, 'blanco', [], zinc),
        casa(25.671, 'sfida', 8.138, 0xe2d2be, [], { ...liso, fondo: 12.384 }),
        casa(9.884, 'heladosNorte', 8.466, 'blanco', [], liso),
        casa(7.564, 'solarAromaNorte', 3.293, 'acero', [], abierto),
        casa(6.231, 'sagradoNorte', 11.434, 0xd8c4a7, [], {
          ...liso,
          ladrilloVisto: true,
          alturaPlaca: 3.86,
        }),
      ],
      {
        ...norte,
        postes: [9.63, 29.654, 48.024, 71.172, 92.36],
        arboles: [10.65, 24.7, 35.16, 44.27, 63.855, 73.301, 83.694, 92.01],
        aparcar: [],
        semaforo: 'fin',
        frenteCruce: true,
        rojo: true,
        paso: 1.047,
      },
    ),
  ),

  ...cuadra(
    seis,
    'VILLARROEL',
    'AROMA',
    acera(
      -503.33,
      137.39,
      [
        casa(26.8, 'galeriaMaterno', 5.48, 'cal', [], {
          ...abierto,
          sinPlaca: true,
          ocupacion: [
            [0.226, 0.284, 1.016],
            [0.537, 0.596, 1.016],
          ],
        }),
        casa(9.93, 'capillaGerardo', 9.918, 0xe7d4b0, [], { ...liso, retiro: 0.743 }),
        casa(17.741, 'iglesiaGerardo', 16.733, 0xd9c5a7, [], {
          ...abierto,
          fondo: 16.842,
          ocupacion: [[0.915, 1.0, 0.93]],
        }),
        casa(15.62, 'clinilabNorte', 26.742, 0xebb895, [], { ...abierto, fondo: 14.38 }),
        casa(11.668, 'calaminaGerardo', 3.118, 'humo', [], {
          ...abierto,
          ocupacion: [[0.627, 0.775, 0.971]],
        }),
        casa(12.406, 'chaguaya', 13.664, 0xe4c39e, [], { ...liso, ladrilloVisto: true }),
        casa(10.962, 'superSolNorte', 12.331, 0xc8654a, [], {
          ...liso,
          ocupacion: [
            [0.545, 0.669, 0.741],
            [0.782, 0.87, 0.735],
          ],
        }),
        casa(13.616, 'condoriri', 6.688, 0xf2d698, [], zinc),
        casa(4.041, 'vivaAromaNorte', 4.978, 0x91b75d, [], {
          ...liso,
          sinPlaca: true,
          ocupacion: [[0.074, 0.439, 0.988]],
        }),
      ],
      {
        ...norte,
        postes: [11.6, 32.93, 55.12, 90.374, 119.037],
        arboles: [
          10.06, 14.68, 20.21, 29.42, 36.01, 43.67, 47.65, 52.2, 60.07, 69.24, 75.108, 82.021, 92.574,
          99.046, 109.88, 116.406,
        ],
        dobleAmarilla: true,
        aparcar: [25.72, 33.385, 54.074, 73.392, 84.581, 97.05],
      },
    ),
    acera(
      -505.19,
      259.72,
      [
        casa(28.46, 'patioEspana', 10.866, 0xf4e4cf, [], { ...abierto, sinPlaca: true }),
        casa(11.8, 'donPolloNorte', 22.768, 'blanco', [], { ...liso, fondo: 13.66 }),
        casa(10.29, 'mafaldaNorte', 16.15, 'cal', [], { ...liso, fondo: 12.481 }),
        casa(14.446, 'garajeEspana', 4.39, 'teja', [], liso),
        casa(12.575, 'silpancho', 8.21, 0xe8cf92, [], abierto),
        casa(10.843, 'frontonesRosa', 5.364, 0xce7570, [], zinc),
        casa(9.318, 'frontonesRosa', 9.421, 0xd17c78, [], liso),
        casa(13.633, 'farmaciaAromaNorte', 8.829, 0x5f9d90, [], liso),
      ],
      {
        ...norte,
        colegio: true,
        paso: 0.625,
        postes: [8.921, 22.252, 54.866, 78.346, 103.491],
        arboles: [
          5.5, 19.501, 30.347, 42.846, 49.812, 57.968, 69.731, 74.065, 84.956, 91.417, 96.807,
          108.241,
        ],
        sombrillas: [3.062, 11.127],
        aparcar: [9.504, 22.86, 32.463, 46.445, 58.628, 79.23, 85.681, 93.038],
      },
    ),
  ),

  ...cuadra(
    seis,
    'OBLITAS',
    'VILLARROEL',
    acera(
      -487,
      25,
      [
        casa(13.861, 'snackOblitas', 8.376, 0xf1e9dc, [], liso),
        casa(8.226, 'broasterOblitas', 5.462, 'humo', [], liso),
        casa(5.913, 'tiendaVivaOblitas', 4.882, 'cemento', [], zinc),
        casa(6.164, 'tiendaVivaOblitas', 4.882, 'cemento', [], { ...zinc, viva: true }),
        casa(8.915, 'muserpolNorte', 5.516, 0x2b653e, [], liso),
        casa(10.056, 'cafeDalence', 7.704, 'arena', [], abierto),
        casa(42.528, 'liceoDalence', 7.105, 0xe6c799, [], {
          ...abierto,
          sinPlaca: true,
          ocupacion: [
            [0.574, 0.616, 0.914],
            [0.652, 0.694, 0.917],
            [0.791, 0.829, 0.971],
            [0.927, 0.969, 0.962],
          ],
        }),
      ],
      {
        ...norte,
        colegio: true,
        dobleAmarilla: true,
        postes: [11.983, 54.483, 67.371],
        arboles: [3.461, 15.971, 21.349, 30.898, 37.154, 47.055, 56.766, 78.359, 84.212],
        aparcar: [8.956, 20.379, 32.045, 45.021],
      },
    ),
    acera(
      -484.88,
      113.7,
      [
        casa(8.68, 'dentalOblitas', 4.581, 0xc88e78, [], {
          ...zinc,
          ocupacion: [[0.045, 0.233, 0.917]],
        }),
        casa(7.51, 'dosBalconesOblitas', 8.098, 'taupe', [], zinc),
        casa(8.39, 'copiasOblitas', 5.519, 'crema', [], liso),
        casa(26.922, 'tapiaOblitasSeis', 4.526, 0xd35c6a, [], { ...abierto, sinPlaca: true }),
        casa(13.87, 'solOblitas', 4.142, 0xdebfa8, [], abierto),
        casa(8.076, 'magnateNorte', 12.722, 0xb76363, [], {
          ...liso,
          fondo: 12.15,
          ladrilloVisto: true,
        }),
        casa(6.18, 'organicaNorte', 15.454, 'cal', [], { ...liso, ladrilloVisto: true }),
        casa(4.83, 'farmaciaBelzu', 13.716, 0xf1efe2, [], liso),
      ],
      {
        ...norte,
        postes: [17.863, 40.084, 81.301],
        arboles: [7.119, 20.54, 48.425, 56.318, 65.543, 72.207],
        aparcar: [53.342, 68.181, 79.561],
      },
    ),
  ),

  ...cuadra(
    seis,
    'LIRA',
    'OBLITAS',
    acera(
      -465.96,
      -118.95,
      [
        casa(87.886, 'hogarNorte', 11.387, 0xe7c895, [], { ...abierto, sinPlaca: true }),
        casa(11.512, 'obraDentistaNorte', 11.383, 0xb8aa98, [], { ...liso, ladrilloVisto: true }),
        casa(8.975, 'dentalLira', 8.793, 'crema', [], liso),
        casa(8.288, 'dentalLira', 7.515, 'cemento', [], zinc),
        casa(10.331, 'cosmosNorte', 10.533, 0xf4eddf, [], liso),
      ],
      {
        ...norte,
        postes: [32.716, 72.172, 123.41],
        arboles: [
          1.086, 9.594, 16.634, 20.114, 28.051, 34.166, 41.776, 46.316, 53.963, 61.74, 67.13,
          72.827, 81.967, 86.352, 97.046, 103.456, 111.212, 116.425, 121.679,
        ],
        aparcar: [4.723, 11.627, 45.566, 57.381, 78.327, 108.559],
      },
    ),
    acera(
      -469.43,
      14.75,
      [
        casa(9.499, 'yorkNorte', 5.166, 0xb4ab94, [], liso),
        casa(15.738, 'verdeIglesiaNorte', 6.653, 0xf5f1e6, [], liso),
        casa(22.201, 'temploLiraNorte', 7.824, 0xfaf9f4, [], {
          ...abierto,
          sinPlaca: true,
          fondo: 31.6,
        }),
        casa(16.314, 'modasLira', 10.766, 'cal', [], liso),
        casa(10.749, 'casaTejadoNorte', 6.811, 0xf4e8cc, [], zinc),
        casa(5.867, 'casaTejadoNorte', 7.262, 0xbeb7ab, [], liso),
        casa(4.473, 'portonTrattoria', 3.536, 'acero', [], abierto),
        casa(9.447, 'trattoria', 5.486, 0xdec5a2, [], liso),
        casa(11.117, 'rejaNaranja', 4.331, 0xdd9068, [], { ...abierto, sinPlaca: true }),
        casa(6.012, 'opticaLira', 5.904, 'cal', [], zinc),
        casa(6.69, 'hamburgon', 10.914, 0xfbd779, [], liso),
        casa(13.343, 'obraOblitas', 14.49, 'cemento', [], {
          ...abierto,
          sinPlaca: true,
          fondo: 14.33,
        }),
      ],
      {
        ...norte,
        postes: [1.883, 45.454, 92.302, 130.312],
        arboles: [
          6.281, 12.662, 17.852, 26.916, 34.067, 42.183, 64.647, 72.409, 80.324, 85.892, 94.188,
          98.885, 104.321, 109.676, 122.03, 127.394,
        ],
        aparcar: [17.112, 26.663, 53.478, 81.765, 114.692],
        paso: 1.311,
      },
    ),
  ),

  ...cuadra(
    seis,
    'SARGENTO FLORES',
    'LIRA',
    acera(
      -457.93,
      -164.2,
      [
        casa(28.586, 'arceNorte', 11.782, 0xe3c6a7, [], {
          ...liso,
          fondo: 13.76,
          ocupacion: [
            [0.825, 0.884, 0.895],
            [0.234, 0.297, 0.931],
            [0.647, 0.697, 1.094],
            [0.936, 0.99, 0.901],
          ],
        }),
      ],
      {
        ...norte,
        colegio: true,
        postes: [1.178, 18.847],
        arboles: [1.96, 7.164, 11.268, 20.189, 26.536],
        aparcar: [],
        semaforo: 'inicio',
        frenteCruce: true,
        rojo: true,
      },
    ),
    acera(
      -448.16,
      -129.31,
      [
        casa(11.738, 'casonaLiraNorte', 5.981, 0xeae1cf, [], liso),
        casa(4.086, 'casonaLiraNorte', 9.724, 0xeae1cf, [], liso),
        casa(10.952, 'jardinCasonaLira', 8.37, 0xeae1cf, [], { ...abierto, sinPlaca: true }),
      ],
      {
        ...norte,
        postes: [0.48],
        arboles: [3.361, 10.936, 18.575, 23.865],
        aparcar: [5.804],
        paso: 15.39,
      },
    ),
  ),

  ...cuadra(
    seis,
    'SOTOMAYOR',
    'SARGENTO FLORES',
    acera(
      -430.19,
      -335.69,
      [
        casa(7.511, 'odontologiaSotoNorte', 7.056, 0xd2cabc, [], liso),
        casa(6.384, 'adobeRoyal', 4.157, 0xe8dfcc, [], zinc),
        casa(11.329, 'royalNorte', 11.023, 0xcc8751, [], {
          ...liso,
          ladrilloVisto: true,
          ocupacion: [[0.162, 0.354, 1.376]],
        }),
        casa(10.04, 'koryThica', 4.326, 0xe1c397, [], { ...liso, roof: 'tile' }),
        casa(19.851, 'zocaloKory', 5.264, 0xb5a58c, [], liso),
        casa(6.498, 'zocaloKory', 3.936, 0xf7ede0, [], { ...liso, porton: true }),
        casa(11.874, 'outletRoyal', 6.847, 0xca7666, [], liso),
        casa(15.688, 'muroEntelRoyal', 4.146, 'cal', [], { ...liso, fondo: 2.738 }),
        casa(11.681, 'muralRoyal', 2.912, 0x86b4b4, [], {
          ...liso,
          fondo: 0.796,
          customRoof: true,
        }),
        casa(12.635, 'sedeRoyal', 3.944, 0xc87256, [], { ...abierto, sinPlaca: true }),
        casa(21.861, 'parqueoBNBNorte', 3.24, 0xd1c5ae, [], {
          ...abierto,
          sinPlaca: true,
          ocupacion: [
            [0.002, 0.079, 1.157],
            [0.212, 0.298, 1.157],
            [0.611, 0.796, 1.136],
          ],
        }),
      ],
      {
        ...norte,
        postes: [8.149, 23.517, 48.722, 66.491, 114.781, 132.223],
        arboles: [
          8.997, 20.266, 28.589, 36.974, 45.276, 54.716, 73.414, 81.397, 87.428, 98.394, 104.332,
          113.455, 121.542,
        ],
        aparcar: [10.714, 19.133, 41.234, 55.326, 67.125, 124.667],
        paso: 133.668,
      },
    ),
    acera(
      -436.76,
      -192.5,
      [
        casa(3.332, 'espejoSotomayorNorte', 17.32, 0xe1cbb0, [], {
          ...liso,
          fondo: 10.48,
          ocupacion: [[0.111, 0.372, 0.916]],
        }),
        casa(6.784, 'entelSotoNorte', 9.971, 0xafa294, [], liso),
        casa(5.276, 'entelSotoNorte', 6.835, 0xe6c888, [], liso),
        casa(4.736, 'rojaSotoNorte', 13.452, 0xac4648, [], { ...liso, ladrilloVisto: true }),
        casa(10.994, 'obraRoyal', 8.723, 'cemento', [], { ...abierto, sinPlaca: true }),
        casa(6.142, 'electronicaRoyal', 7.116, 'humo', [], liso),
        casa(7.251, 'opalNorte', 10.578, 0xd1b493, [], { ...liso, ladrilloVisto: true }),
        casa(7.561, 'sanMateoNorte', 6.499, 0xc77661, [], liso),
        casa(8.415, 'adobeRoyal', 4.34, 0xa79c8c, [], { ...liso, plano: true }),
        casa(7.581, 'franjaRoyal', 9.107, 0xeac377, [], { ...zinc, ladrilloVisto: true }),
        casa(4.142, 'discoRoyal', 12.291, 'marfil', [], { ...liso, ladrilloVisto: true }),
        casa(8.532, 'heladosRoyal', 4.272, 'cemento', [], {
          ...zinc,
          ocupacion: [[0.506, 0.871, 1.079]],
        }),
        casa(8.864, 'vidrioRoyal', 13.871, 'cal', [], liso),
        casa(10.847, 'terracotaRoyal', 6.124, 0xd49259, [], liso),
        casa(10.322, 'adobeRoyalEste', 4.584, 0x5faba9, [], zinc),
        casa(9.548, 'adobeRoyalEste', 5.891, 0xcdb397, [], { ...liso, desgaste: true }),
        casa(5.562, 'ladrilloJauzel', 7.644, 'ocre', [], liso),
        casa(4.98, 'ladrilloJauzel', 10.688, 0xb8664c, [], { ...liso, ladrilloVisto: true }),
        casa(6.501, 'importLiraNorte', 5.767, 0xe8e3d5, [], zinc),
      ],
      {
        ...norte,
        postes: [0.11, 43.363, 86.163, 133.546],
        arboles: [
          8.51, 14.792, 19.598, 28.672, 37.825, 48.62, 55.471, 67.457, 84.582, 94.731, 106.352,
          117.584, 130.21,
        ],
        aparcar: [5.273, 13.442, 24.372, 31.865, 53.726, 79.457],
      },
    ),
  ),

  ...cuadra(
    'LIRA',
    'VÁSQUEZ',
    seis,
    acera(
      -464.27,
      -129.54,
      [
        casa(2.41, 'blancaVasquez', 6.46, 'cal', [], zinc),
        casa(10.52, 'terreroLira', 6.167, 'taupe', [], liso),
        casa(4, 'muroLira', 3.718, 'cemento', [], { ...liso, chapa: true }),
        casa(18.2, 'portonLira', 4.962, 0xe9d7b5, [], zinc),
        casa(12.6, 'miradorLiraSeis', 13.881, 0xcb794c, [], {
          ...liso,
          fondo: 12.136,
          ladrilloVisto: true,
        }),
        casa(6.431, 'muroLira', 4.036, 'cemento', [], liso),
        casa(11.44, 'alaArce', 11.782, 0xe3c6a7, [], {
          ...liso,
          fondo: 10.77,
          ladrilloVisto: true,
          hastial: true,
        }),
        casa(19.781, 'alaArce', 11.782, 0xe3c6a7, [], { ...liso, fondo: 10.77 }),
        casa(29.877, 'arceNorte', 11.782, 0xe3c6a7, [], { ...liso, fondo: 10.77 }),
      ],
      {
        ...transversal,
        postes: [3.922, 49.639, 87.795],
        arboles: [12.347, 61.643, 77.421, 93.028],
        aparcar: [24.637, 89.22],
      },
    ),
    acera(
      -587.78,
      -119.57,
      [
        casa(5.56, 'esquinaHogarLira', 4.991, 0xe4bf8f, [], liso),
        casa(41.127, 'patioHogarLira', 3.591, 0xc99461, [], { ...abierto, sinPlaca: true }),
        casa(53.112, 'pabellonLira', 14.893, 0xe9c791, [], {
          ...abierto,
          sinPlaca: true,
          fondo: 10.585,
        }),
        casa(13.8, 'muroHogarNorte', 3.544, 0xc99461, [], { ...abierto, sinPlaca: true }),
      ],
      {
        ...transversal,
        ensanche: 3.4,
        postes: [0.411, 48.569, 90.04],
        arboles: [75.792, 84.73],
        aparcar: [14.329, 38.424, 68.818],
      },
    ),
  ),

  ...cuadra(
    'OBLITAS',
    'VÁSQUEZ',
    seis,
    acera(
      -485.39,
      14.44,
      [
        casa(13.296, 'canteraVasquez', 4.62, 0xc7745b, [], liso),
        casa(17.491, 'medianeraOblitas', 3.585, 'cemento', [], {
          ...liso,
          fondo: 0.609,
          customRoof: true,
        }),
        casa(10.234, 'arcosOblitas', 4.221, 'humo', [], liso),
        casa(10.152, 'casaMielOblitas', 6.947, 0xe5bb82, [], liso),
        casa(10.57, 'tallasOblitas', 5.789, 0xd9a595, [], liso),
        casa(7.217, 'barroOblitas', 6.487, 0x867766, [], zinc),
        casa(10.529, 'azulejoOblitas', 6.949, 0xeacda7, [], zinc),
        casa(9.318, 'grisOblitas', 7.362, 0x957f6d, [], liso),
        casa(12.237, 'cosmosOblitas', 10.533, 0xf4eddf, [], liso),
      ],
      { ...transversal, postes: [1.356, 40.022, 82.615], arboles: [], aparcar: [39.776, 95.044] },
    ),
    acera(
      -592.97,
      22.24,
      [
        casa(9.256, 'rosaVasquez', 4.866, 0xf3ddd0, [], liso),
        casa(6.693, 'ladrilloVasquez', 9.664, 'ladrillo', [], { ...abierto, sinPlaca: true }),
        casa(8.192, 'dosBlancasOblitas', 6.407, 0xf0e2c8, [], liso),
        casa(15.164, 'viaEuropa', 3.166, 'cemento', [], {
          ...liso,
          customRoof: true,
          fondo: 0.406,
          sinPlaca: true,
        }),
        casa(9.49, 'bajasOblitas', 9.588, 0xf0e5d5, [], { ...liso, arcos: true }),
        casa(9.152, 'bajasOblitas', 9.911, 0xeae0c5, [], liso),
        casa(8.886, 'ladrilloRosaOblitas', 9.938, 0xe3ba9e, [], liso),
        casa(8.871, 'balconOblitas', 10.06, 0xefceb7, [], liso),
        casa(18.939, 'fremacOblitas', 7.646, 0xf7f4ea, [], { ...liso, roof: 'tile' }),
        casa(6.629, 'snackOblitas', 8.376, 0xf1e9dc, [], liso),
      ],
      { ...transversal, postes: [0.675, 39.911, 94.623], arboles: [], aparcar: [] },
    ),
  ),

  // Fondos de escena al oeste de las transversales, sin habilitar un
  // eje de paseo en Vásquez fuera del área de juego.
  ...cuadra(
    'VÁSQUEZ',
    'SARGENTO FLORES',
    'LIRA',
    acera(
      -587.43,
      -130.17,
      [
        casa(17.919, 'liraVasquez', 3.986, 0x4493bd, [], {
          ...liso,
          fondo: 0.884,
          customRoof: true,
          azul: true,
        }),
        casa(9.781, 'casaTejadoNorte', 6.844, 0xe8bd77, [], zinc),
        casa(6.394, 'casaTejadoNorte', 6.631, 0xce7056, [], zinc),
        casa(17.571, 'liraVasquez', 6.46, 'cal', [], zinc),
      ],
      { sinEje: true },
    ),
  ),
  ...cuadra(
    'VÁSQUEZ',
    'LIRA',
    'OBLITAS',
    acera(
      -592.41,
      11.65,
      [
        casa(79.02, 'hogarVasquez', 4.991, 0xe4bf8f, [], { ...liso, fondo: 6.807 }),
        casa(9.172, 'muroVasquez', 4.072, 0xd2a376, [], { ...liso, fondo: 2.775, entrada: true }),
        casa(8.738, 'muroVasquez', 5.288, 0xcf7e68, [], { ...liso, fondo: 3.137 }),
        casa(27.71, 'canteraVasquez', 4.62, 0xc7745b, [], liso),
      ],
      { sinEje: true },
    ),
  ),
  ...cuadra(
    'VÁSQUEZ',
    'OBLITAS',
    'BELZU',
    acera(
      -599.96,
      118.87,
      [
        casa(11.026, 'rosaVasquez', 4.866, 0xf3ddd0, [], liso),
        casa(27.883, 'muroVasquez', 4.187, 0xad937d, [], { ...liso, adobes: true }),
        casa(26.409, 'muroVasquez', 4.644, 0xe7d6b7, [], {
          ...liso,
          escuela: true,
          customRoof: true,
        }),
        casa(28.923, 'muroVasquez', 4.559, 0xb59a72, [], {
          ...liso,
          customRoof: true,
          fondo: 0.683,
        }),
      ],
      { sinEje: true },
    ),
  ),
]
