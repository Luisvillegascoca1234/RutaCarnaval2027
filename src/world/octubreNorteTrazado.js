import { predio } from './predios'

const seis = '6 DE OCTUBRE'
export const ensancheNorte = 1.34
export const ensancheTransversal = 0.763
const liso = { plainRoof: true }

// En el sector del parque la acera forma una banda de losetas hasta los
// alcorques. Se conserva la alineación de las casas de ambos lados.
export function ajustarOctubreNorte(align, bisel) {
  if (align) {
    align(
      ensancheTransversal,
      [-463.02, -128.03, -588.98, -128.68],
      [-589.23, -121.08, -464.23, -120.44],
      [-484.1, 15.97, -593.96, 13.11],
      [-594.36, 20.7, -485.26, 23.55],
    )
    align(
      ensancheNorte,
      [-428.47, -336.96, -451.16, -192.99],
      [-438.48, -191.22, -415.82, -335.05],
      [-536.95, 380.05, -556.74, 493.7],
      [-543.57, 492.68, -523.99, 380.2],
      [-522.81, 372.63, -508.01, 268.74],
      [-501.67, 135.94, -519.85, 261.17],
      [-506.92, 261.17, -489.99, 145.02],
      [-485.26, 23.55, -500.87, 123.15],
      [-486.62, 115.13, -472.3, 23.81],
      [-464.23, -120.44, -484.1, 15.97],
      [-471.16, 16.23, -451.23, -120.27],
      [-456.17, -165.44, -463.02, -128.03],
      [-449.96, -127.85, -443.4, -163.68],
    )
  }
  if (bisel) {
    bisel(
      -587.43,
      -130.17,
      -588.98,
      -128.68,
      2.851,
      'LIRA',
      predio(1, 'blancaVasquez', 6.46, 'cal', [], { ...liso, roof: 'zinc' }),
    )
    bisel(
      -587.78,
      -119.57,
      -589.23,
      -121.08,
      4.91,
      'LIRA',
      predio(1, 'esquinaHogarLira', 4.991, 0xe4bf8f, [], { ...liso, curva: 4.91 }),
    )
    bisel(
      -592.41,
      11.65,
      -593.96,
      13.11,
      2.335,
      'OBLITAS',
      predio(1, 'canteraVasquez', 4.62, 0xc7745b, [], liso),
    )
    bisel(
      -592.97,
      22.24,
      -594.36,
      20.7,
      2.613,
      'OBLITAS',
      predio(1, 'rosaVasquez', 4.866, 0xf3ddd0, [], liso),
    )
    const curva = (x, z, a, b, r, estilo, h, c, opciones = liso) =>
      bisel(
        x,
        z,
        a,
        b,
        r,
        seis,
        predio(1, estilo, h, c, [], { ...opciones, curva: r, sinPlaca: true }),
      )
    bisel(
      -430.19,
      -335.69,
      -428.47,
      -336.96,
      2.748,
      seis,
      predio(1, 'odontologiaSotoNorte', 7.056, 0xd2cabc, [], liso),
    )
    bisel(
      -414.57,
      -333.34,
      -415.82,
      -335.05,
      3.614,
      seis,
      predio(1, 'espejoSotomayorNorte', 17.32, 0xe1cbb0, [], liso),
    )
    curva(-452.41, -194.68, -451.16, -192.99, 4.96, 'parqueoBNBNorte', 3.24, 0xd1c5ae, {
      customBlock: true,
      customRoof: true,
      muroHasta: 0,
      sinPlaca: true,
    })
    bisel(
      -436.76,
      -192.5,
      -438.48,
      -191.22,
      2.76,
      seis,
      predio(1, 'importLiraNorte', 5.767, 0xe8e3d5, [], { ...liso, roof: 'zinc' }),
    )
    curva(-457.93, -164.2, -456.17, -165.44, 3.706, 'arceNorte', 11.782, 0xe3c6a7)
    curva(-464.27, -129.54, -463.02, -128.03, 3.237, 'arceNorte', 11.782, 0xe3c6a7)
    curva(-442.18, -162.03, -443.4, -163.68, 3.283, 'casonaLiraNorte', 5.981, 0xeae1cf)
    curva(-448.16, -129.31, -449.96, -127.85, 3.439, 'esquinaCasonaLira', 8.37, 0xeae1cf, {
      customBlock: true,
      customRoof: true,
      muroHasta: 0,
    })
    curva(-465.96, -118.95, -464.23, -120.44, 4.215, 'muroHogarNorte', 3.544, 0xc99461, {
      customBlock: true,
      customRoof: true,
      muroHasta: 0,
    })
    bisel(
      -449.94,
      -118.75,
      -451.23,
      -120.27,
      3.347,
      seis,
      predio(1, 'yorkNorte', 5.166, 0xb4ab94, [], { ...liso, sinPlaca: true }),
    )
    bisel(
      -485.39,
      14.44,
      -484.1,
      15.97,
      3.966,
      seis,
      predio(1, 'cosmosNorte', 10.533, 0xf4eddf, [], { ...liso, curva: 3.966 }),
    )
    bisel(
      -487,
      25,
      -485.26,
      23.55,
      2.407,
      seis,
      predio(1, 'snackOblitas', 8.376, 0xf1e9dc, [], liso),
    )
    bisel(
      -471.02,
      25.33,
      -472.3,
      23.81,
      2.373,
      seis,
      predio(1, 'dentalOblitas', 4.581, 0xc88e78, [], { ...liso, roof: 'zinc' }),
    )
    bisel(
      -484.88,
      113.7,
      -486.62,
      115.13,
      2.416,
      seis,
      predio(1, 'farmaciaBelzu', 13.716, 0xf1efe2, [], liso),
    )
    bisel(
      -521.16,
      259.71,
      -519.85,
      261.17,
      2.753,
      seis,
      predio(1, 'vivaAromaNorte', 4.978, 0x91b75d, [], liso),
    )
    bisel(
      -505.19,
      259.72,
      -506.92,
      261.17,
      2.487,
      seis,
      predio(1, 'farmaciaAromaNorte', 8.829, 0x5f9d90, [], liso),
    )
    bisel(
      -506.72,
      270.28,
      -508.01,
      268.74,
      3.534,
      seis,
      predio(1, 'tiendaAromaNorte', 4.864, 0xb83034, [], { ...liso, roof: 'tile' }),
    )
    bisel(
      -521.09,
      371.16,
      -522.81,
      372.63,
      2.741,
      seis,
      predio(1, 'sagradoNorte', 11.434, 0xd8c4a7, [], liso),
    )
    bisel(
      -538.73,
      381.55,
      -536.95,
      380.05,
      2.55,
      seis,
      predio(1, 'entelRodriguez', 8.652, 0xdabd98, [], liso),
    )
    bisel(
      -522.73,
      381.73,
      -523.99,
      380.2,
      2.792,
      seis,
      predio(1, 'blancaRodriguez', 8.12, 'humo', [], liso),
    )
    bisel(
      -558.02,
      492.33,
      -556.74,
      493.7,
      2.431,
      seis,
      predio(1, 'vivaLeon', 5.23, 'humo', [], liso),
    )
    bisel(
      -541.77,
      491.09,
      -543.57,
      492.68,
      2.953,
      seis,
      predio(1, 'tiendaLeonNorte', 10.65, 0xdca967, [], liso),
    )
  }
}

// El predio deportivo ocupa el fondo de la manzana. El eje de la cancha
// gira unos 6° respecto a la avenida, como en OSM way 93271208.
export function enRoyal(x, z) {
  if (x < -575 || x > -437 || z < -338 || z > -193) return false
  const a = x + 488.943,
    b = z + 313.192
  const oeste = -0.99858 * a - 0.05319 * b,
    sur = -0.05319 * a + 0.99858 * b
  if (oeste > -10.25 && oeste < 78.55 && sur > -9.24 && sur < 110.19) return true
  // Entrada del club y estacionamiento, hasta la valla de Sargento.
  return (
    x > -490 &&
    z > -264 &&
    x + 0.1575 * (z + 194.68) < -452.41 &&
    z < -194.68 + 0.1432 * (x + 452.41)
  )
}

export function enPatiosNorte(x, z) {
  if (enRoyal(x, z)) return true
  if (x < -587.78 || z < -119.57 || z > -21 || x + 0.149 * (z + 118.95) > -465.96) return false
  // Corredor del ala de Lira y patio del templo sobre la 6 de Octubre.
  return z < -86 || (x > -517.45 && z < -27)
}
