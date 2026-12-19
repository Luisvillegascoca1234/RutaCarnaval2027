import { acera, cuadra, predio as casa, puerta, porton } from './predios'
import { tapiaPotosiAldana, curvaPotosiAldana } from './aldanaEsquinas'
import { estiloRoja } from './octubreSurTrazado'

const liso = { plainRoof: true },
  zinc = { ...liso, roof: 'zinc' },
  teja = { ...liso, roof: 'tile' }
const paño = (m, estilo, h, color, opciones = liso) => casa(m, estilo, h, color, [], opciones)
const cash = (m) =>
  paño(m, 'cashPotosiSur', 3.803, 0xacc45a, { ...teja, customRoof: true, sinPlaca: true })
const madera = (m) => paño(m, 'maderaPotosiSur', 7.32, 0xcfb390, teja)
const fin = { alBorde: true, sinFin: true, largoPaseo: 27.4 }
const potosi = 'POTOSÍ',
  ballivian = 'BALLIVIÁN'

// Los anchos se ajustan por separado en los dos paños de cada acera.
// La junta sigue la inflexión que hay frente a la obra de ladrillo.
export const surAldana = [
  ...cuadra(
    potosi,
    'ALDANA',
    ballivian,
    acera(
      -801.09,
      1627.38,
      [
        tapiaPotosiAldana(8.392),
        paño(16.524, 'broncePotosiSur', 13.668, 0xe2c8ac, { ...liso, ladrilloVisto: true }),
        paño(8.767, 'rombosPotosiSur', 5.206, 0xa86350),
        paño(4.274, 'internetPotosiSur', 5.226, 0xd9ae85, zinc),
        paño(11.053, 'revoquePotosiSur', 5.061, 0xe3d5bf, zinc),
        paño(11.521, 'muroPintadoSur', 4.869, 0xb79985, teja),
        paño(9.564, 'obraPotosiSur', 16.008, 0xc26745, {
          ...liso,
          customRoof: true,
          customBlock: true,
          muroHasta: 0,
        }),
      ],
      { alBorde: true, sinFin: true, postes: [4.74, 31.816], aparcar: [14.432, 21.123, 64.189] },
    ),
    acera(
      -812.52,
      1699.92,
      [
        curvaPotosiAldana(4.212),
        paño(10.548, 'odontologiaPotosiSur', 13.148, 0xd18e8d, { ...liso, ladrilloVisto: true }),
        paño(10.795, 'sillarPotosiSur', 6.953, 0xd5c8ba, zinc),
        paño(4.06, 'portonPotosiSur', 6.173, 0xd7c9a8, zinc),
        paño(12.814, 'arenaPotosiSur', 16.54, 0xf0efed),
        paño(15.014, 'dobleColaSur', 7.589, 0xe1dcd4, zinc),
        paño(10.956, 'vinoPotosiSur', 6.727, 0xb66063, zinc),
      ],
      { alBorde: true, sinFin: true, postes: [12.233, 56.987], aparcar: [11.18] },
    ),
    acera(
      -822.98,
      1697.87,
      [
        paño(1.652, 'portalPotosiSur', 4.027, 0xbca78c, teja),
        paño(5.757, 'piedraPotosiSur', 6.706, 0xe9d4b1, zinc),
        paño(6.312, 'vitroPotosiSur', 6.722, 0xc9b69e, zinc),
        paño(4.541, 'rosaPotosiSur', 3.82, 0xcb707c, zinc),
        paño(8.992, 'dameroPotosiSur', 7.457, 0x739166, { ...liso, ladrilloVisto: true }),
        cash(5.638),
      ],
      { alBorde: true, sinInicio: true, postes: [7.477], aparcar: [4.134] },
    ),
    acera(
      -815.41,
      1733.41,
      [
        paño(10.157, 'grisPotosiSur', 4.711, 0xc4c6c8, zinc),
        paño(12.663, 'lilaPotosiSur', 6.62, 0xb59497, zinc),
        paño(8.147, 'ocrePotosiSur', 6.486, 0xd6b78a, { ...zinc, sinPlaca: true }),
      ],
      { alBorde: true, sinInicio: true, postes: [10.295, 26.04], aparcar: [] },
    ),
  ),
  // El paseo acaba antes que las casas. No se abre la calle en el extremo
  // donde el límite irregular del mapa original corta los dos paños.
  ...cuadra(
    potosi,
    ballivian,
    'SAN FELIPE',
    acera(
      -826.46,
      1743.37,
      [
        madera(6.445),
        paño(8.824, 'tapiaBalconesSur', 4.213, 0xd5b68d, teja),
        paño(16.863, 'cuatroPortadasSur', 4.48, 0xada48c, teja),
        paño(6.072, 'aquaPotosiSur', 4.208, 0x559088, zinc),
        paño(4.924, 'tapiaBalconesSur', 4.219, 0xd7bc92, zinc),
      ],
      { ...fin, postes: [1.682, 26.338], aparcar: [18.837, 26.085] },
    ),
    acera(
      -816.09,
      1792.13,
      [
        paño(10.952, 'centroPotosiSur', 6.836, 0xf2cabb),
        paño(4.831, 'terrazaPotosiSur', 4.51, 0xf1cbc0),
        paño(11.548, 'celestePotosiSur', 6.741, 0xd8ccbc, zinc),
        paño(10.762, 'abarrotesSur', 6.546, 0xf1e9e3),
        paño(6.725, 'remateRosaSur', 9.823, 0xc98079),
      ],
      { ...fin, postes: [], aparcar: [] },
    ),
  ),
  // Este borde oblicuo es un corte de la malla original. La última
  // medianera de la fila automática sobresalía en la acera de Potosí.
  // Se cubren los patios hasta el fondo visual que sigue a San Felipe.
  ...cuadra(
    'PATIOS DE BALLIVIÁN',
    'TARIJA',
    potosi,
    acera(
      -826.62,
      1789.18,
      [
        paño(97.59, 'patiosBallivian', 4.833, 0xbaa785, {
          customBlock: true,
          customRoof: true,
          muroHasta: 0,
          sinBajante: true,
          sinPlaca: true,
        }),
      ],
      { sinEje: true, sinInicio: true, sinFin: true },
    ),
  ),
  // En Ballivián sólo son visibles los extremos desde las transversales.
  // El tramo central se completa con fachadas residenciales del barrio.
  ...cuadra(
    ballivian,
    'TARIJA',
    potosi,
    acera(
      -826,
      1732.78,
      [
        paño(8.566, 'ingaviRoja', 7.882, 0xab5642, estiloRoja),
        paño(7.753, 'miradorPiedra', 9.014, 0xdfc5ad, zinc),
        casa(11.883, 'vecindad', 7.153, 'marfil', [porton(0xa08164), puerta('metal'), puerta()], {
          ...zinc,
          ejes: 3,
          marco: 0x755040,
        }),
        paño(9.426, 'lienzoAtrio', 6.699, 0xb56252),
        paño(7.791, 'muroSanFelipe', 4.399, 0xc6b591, zinc),
        paño(10.21, 'patioHospicio', 5.283, 0xddd1c0, teja),
        paño(7.127, 'bloqueIngavi', 6.651, 0xbbd1bf),
        paño(13.719, 'tapiaBalconesSur', 4.104, 0xe2dac0, teja),
        cash(3.266),
      ],
      { alBorde: true, postes: [3.962, 33.348, 62.492, 78.792], aparcar: [14.827, 43.95, 53.51] },
    ),
    acera(
      -914.17,
      1739.01,
      [
        paño(9.241, 'rosaTarija', 6.92, 0xcb8c7c),
        paño(10.281, 'tapiaBalconesSur', 4.162, 0xddc190, teja),
        paño(7.108, 'lienzoAtrio', 7.536, 0xaf5543),
        casa(9.761, 'balcones', 8.008, 0xdbc5a2, [puerta(), puerta(), puerta()], {
          ejes: 3,
          marco: 0x6f4130,
        }),
        paño(7.313, 'muroSanFelipe', 4.717, 0xd1ac8f, zinc),
        paño(11.186, 'patioHospicio', 5.421, 0xd5c5ae, teja),
        paño(7.515, 'bloqueIngavi', 7.225, 0xd6cdc2, zinc),
        paño(11.266, 'verdeBallivian', 10.54, 0x44817b, { ...liso, ladrilloVisto: true }),
        madera(9.186),
      ],
      { alBorde: true, postes: [16.737, 42.146, 79.104], aparcar: [9.326, 26.014, 32.78, 61.38] },
    ),
  ),
]
