import { predio } from './predios'

export const estiloRoja = { plainRoof: true, roof: 'tile' }
export const volumenRotonda = {
  plainRoof: true,
  customRoof: true,
  sinPlaca: true,
  sinBajante: true,
  fondo: 6.65,
}
export const ocreRotonda = 0xe6b16c
export const altoRotonda = 10.56
// Única constante del color de muro de la esquina Ballivián y Tarija
// (blanco hueso con matiz rosado mínimo; foto aérea Mapillary 20-07-2025).
export const COLOR_MURO_ESQUINA = 0xf5e8ea
export const ALTO_ESQUINA = 7.05

export function ajustarOctubreSur(align, bisel) {
  if (align) {
    // La calle se quiebra a media cuadra. El segundo paño es ya
    // casi norte-sur, mientras que el primero baja desde Aldana.
    align(
      { muro: 0.49, borde: 1.14 },
      [-801.09, 1627.38, -826, 1732.78, 2],
      [-799.22, 1626.42, -824.63, 1734.35, 2],
      [-815.41, 1733.41, -791.02, 1630.7, 2],
      [-817.04, 1734.8, -792, 1628.81, 2],
    )
    align(
      { muro: 2.39, borde: 3.24 },
      [-900.81, 1593.94, -956.92, 1749.48],
      [-898.88, 1592.99, -956.01, 1751.34],
      [-897.97, 1633.03, -885.8, 1598.89],
      [-899.92, 1634.05, -886.72, 1597],
      [-941.83, 1754.21, -901.53, 1643.05],
      [-943.78, 1755.17, -902.48, 1641.23],
    )
    align(
      { muro: 0.42, borde: 1.07 },
      [-893.58, 1645.25, -930.19, 1757.86, 3],
      [-891.69, 1644.22, -929.14, 1759.75, 3],
    )
    // El atrio ocupa el extremo norte de esta manzana. Sólo se retira
    // la línea de la iglesia. La plaza seca llega al cordón del pasaje.
    align(-8.36, [-901.53, 1643.05, -893.58, 1645.25])
  }
  if (!bisel) return
  bisel(
    -826,
    1732.78,
    -824.63,
    1734.35,
    3.061,
    'POTOSÍ',
    predio(1, 'cashPotosiSur', 3.803, 0xacc45a, [], {
      plainRoof: true,
      roof: 'tile',
      customRoof: true,
      sinPlaca: true,
    }),
  )
  bisel(
    -815.41,
    1733.41,
    -817.04,
    1734.8,
    2.64,
    'POTOSÍ',
    predio(1, 'ocrePotosiSur', 6.486, 0xd6b78a, [], { plainRoof: true, roof: 'zinc' }),
  )
  bisel(
    -826.46,
    1743.37,
    -824.96,
    1741.95,
    2.653,
    'POTOSÍ',
    predio(1, 'maderaPotosiSur', 7.32, 0xcfb390, [], { plainRoof: true, roof: 'tile' }),
  )
  bisel(
    -815.86,
    1744,
    -817.36,
    1742.4,
    3.308,
    'POTOSÍ',
    predio(1, 'centroPotosiSur', 6.836, 0xf2cabb, [], { plainRoof: true }),
  )
  const curva = 3.824
  const ochava = predio(1, 'rotondaCurva', altoRotonda, ocreRotonda, [], {
    ...volumenRotonda,
    curva,
  })
  bisel(-901.53, 1643.05, -902.48, 1641.23, curva, '6 DE OCTUBRE', ochava)
  bisel(-893.58, 1645.25, -891.69, 1644.22, curva, 'TARIJA', ochava)
  bisel(
    -897.97,
    1633.03,
    -899.92,
    1634.05,
    2.13,
    '6 DE OCTUBRE',
    predio(1, 'bloqueIngavi', 6.775, 0xe1dfcf, [], { plainRoof: true }),
  )
  bisel(
    -910.78,
    1728.57,
    -912.87,
    1729.97,
    2.165,
    'TARIJA',
    predio(1, 'ingaviRoja', 7.882, 0xab5642, [], estiloRoja),
  )
  bisel(
    -914.17,
    1739.01,
    -915.3,
    1737.46,
    2.791,
    'TARIJA',
    predio(1, 'esquinaBallivianTarija', ALTO_ESQUINA, COLOR_MURO_ESQUINA, [], {
      plainRoof: true,
      customRoof: true,
      sinBajante: true,
      sinPlaca: true,
      fondo: 3.0,
    }),
  )
}
