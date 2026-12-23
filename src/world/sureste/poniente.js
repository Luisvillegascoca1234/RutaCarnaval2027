// Frentes sueltos entre Raika Bakovic y la vía férrea: el andén de la estación,
// el callejón que une Sucre con Murguía, los tres pasajes del norte de Raika y
// los patios de manzana. Sin fotografía a pie de calle: lotes, cubiertas y
// alturas del satélite de 2026; alzados sobrios sin rótulos.
import { c, calle, cerrada, frente, tapia } from './notacion'
import { fila } from './sobrias'

const obra = { lad: 1 }
const muro = (x, z, lado, largo, color = 0xb09f86, alto = 2.7) =>
  frente(x, z, lado, [tapia(0, largo, alto, color, `=0,${largo},${alto - .12},${alto + .05},.1:8f8068 #0,${largo},.1,.5:8f8272!p`)], cerrada)
const sinNombre = { postes: [], arboles: [], aparcar: [], sinInicio: true, sinFin: true, sinSemaforos: true }

// Torre de viviendas de once plantas en la esquina de Sucre y el callejón.
const torre = (s0, s1) => {
  const m = Math.round((s1 - s0) / 4.6), b = (s1 - s0) / m, n = (v) => +v.toFixed(2)
  return c(s0, s1, 32.6, 0xdccdb0, `#${s0},${s1},.1,3.3:a08a70!p V${n(s0 + b * .3)},1.3,1.35,4.4:5b4a40*${m}+${n(b)}^10+2.85 V${n(s0 + b * .74)},1,1.35,4.4:5b4a40*${m}+${n(b)}^10+2.85 =${s0},${s1},3.3,3.6,.3:c9b48f =${s0},${s1},6.2,6.32,.1:c9b48f^9+2.85 =${s0},${s1},32.3,32.6,.4:b89f78 G${n(s0 + 2.4)},2.9,2.6 D${n(s0 + 5.6)},1.4,2.3:4b4038!m C${n(s1 - 2.2)},2.6,2.6`, { r: 't:8a7350', lad: 1 })
}

// Andén: nave de una planta con marquesina corrida, como la crujía de los
// patios de Velasco Galvarro.
const crujia = (s0, s1, alto = 5.2) => {
  const m = Math.round((s1 - s0) / 5), b = (s1 - s0) / m, n = (v) => +v.toFixed(2)
  return c(s0, s1, alto, 0xd9d0ba, `#${s0},${s1},.1,.9:a8987c D${n(s0 + b * .3)},1.5,2.7:4a5a78*${m}+${n(b)} V${n(s0 + b * .74)},1.3,1.6,1.1:4a5a78*${m}+${n(b)} =${s0},${s1},3.55,3.75,2.6:5f6c90 =${s0},${s1},${n(alto - .25)},${alto},.4:c3b592`, { r: 'c:5f6c90' })
}

export const poniente = [
  // Callejón entre Sucre y Bolívar.
  ...calle('PASAJE', '', '', '',
    frente(-343.93, 1566.21, 'E', fila(0, `
      7.4 t1 c9b79a
      20 v2 d9d3c6 c:9aa0a0
      33.2 v2 e6d2c0 t:b8504a
      46 v2 ecdcc8 t:b8504a
      60 v2 d9c09a t:9a6238
      64.8 t1 b5a58c
      69.2 v1 cfd3d3 c:a9b4b8
      76 t1 a99a86
      99.3 m6 efe6dc t:c4554a`), sinNombre),
    frente(-327.73, 1467.69, 'O', fila(0, `
      13.8 e5 e6e6e6 c:4f62a0
      27.6 m5 dfe0e2 c:4f62a0
      37 v3 e3b8a0 c:d9a088
      47 t1 b39c7c
      56 a1 a98d6c t:86604a
      66 t1 a99a86
      72.4 v2 c3c5c1 c:a3a9ab
      79 v2 d3bb94 c
      86.4 v2 e9e9e4 c:dcdcd6
      92 t1 c4b79c
      99.3 p2 c9cfcf c:b9c4c4`), sinNombre)),
  // Y entre Sucre y Murguía.
  ...calle('PASAJE', '', '', '',
    frente(-366.72, 1672.51, 'E', [torre(0, 16), ...fila(16, `
      29 t1 b09f86
      40 v2 cfc8ba c
      52 t1 a99a86
      60.6 v3 c9cdcb c:b5bbbc
      66.8 v2 e3e3de c:e6e6e2
      71.6 t1 b5a58c
      78 v2 c9cfdc c:5f6f9a
      84 b1 c98a72 l:c04a3a
      98.1 m5 d9b878 l`)], sinNombre),
    frente(-356.69, 1573.75, 'O', fila(0, `
      10.8 b1 b89a7c t:6b4a3a
      21 t1 a99a86
      29.4 v3 d9cf8a c:a9afae
      33.4 t1 b0a48f
      42 v3 e09a62 l:d9743a
      46.8 v1 c3c5c1 c
      54.8 t1 9a8a72
      66.4 v2 c9c9c2 c:a9aeac
      76 t1 c3bba8
      89 b1 b08a74 t:6b4a3a
      98.2 v3 d6c3a5 l`), sinNombre)),
  ...calle('SUCRE', 'SUCRE', '', '',
    frente(-354.16, 1563.44, 'N', fila(0, `
      6 t1 b5a99a
      14 v2 d3b98a c
      27.4 m6 ecebe6 c:d98a7a
      42.4 e5 e6e6e6 c:4f62a0`), sinNombre),
    frente(-401.42, 1560.05, 'S', fila(0, `
      13 v2 c9b09a t:6b4a3a
      27 v4 e3cdb0 t:c98a55
      30.6 t1 a99a86
      41.6 t1 cfc6b4
      46.8 t1 a08468`), sinNombre)),
  ...calle('SUCRE', 'SUCRE', '', '',
    frente(-316.65, 1572.67, 'N', fila(0, `
      13.4 m6 efe6dc t:c4554a
      28 m5 e3ddd0 c:9aa5a0`), sinNombre),
    frente(-346.44, 1576.51, 'S', [...fila(0, `
      3 t1 b5a58c
      9.4 v4 c9d3c0 c
      14 v3 b9bfc0 c`), torre(14, 28.1)], sinNombre)),

  // Pasajes de chalés entre Raika y la plazuela arbolada.
  ...calle('PASAJE', '', '', '',
    frente(-100.48, 819.54, 'N', fila(0, `
      11.6 v3 d9a648 c:dca63f
      21.6 v2 b98a5e t:a5683a
      24.4 t1 b5a58c
      34 v2 a98672 t:7a5040
      45 v2 d3d6d4 c:a9babb
      48.6 t1 c9b79a
      57 v3 e9c9bc c:9a9ea4
      61.5 t1 b0a48f`), sinNombre),
    frente(-158.81, 815.26, 'S', fila(0, `
      14.6 t1 c9bda5
      28.6 v2 d6d0c2 c:b9b5a9
      36 v2 cdd2d0 c:b5bab8
      39.4 t1 a99a86
      51 v3 e6dcae l
      57.5 v2 c3a9a9 t:7f6664`), sinNombre)),
  ...calle('PASAJE', '', '', '',
    frente(-107.93, 850.93, 'N', fila(0, `
      6 v2 e0a79a c:d98a80
      13.2 v2 d9c9bd c
      18 v2 e4d9cf t:c8402f
      28.6 v2 d3dccd c:cdd3c6
      40.4 t1 b5a99a
      52.4 m4 e6e4e2 l
      58.7 t1 b09f86`), sinNombre),
    frente(-171.42, 845.19, 'S', fila(0, `
      5 t1 b0a48f
      17 v2 b08f72 t:7a5a48
      28.4 v2 e3e0da c:eeeeea
      39 v2 cfd3cf c:a9afaf
      50.4 b1 c9bda5 c:b5bbbc
      63 m5 a07a62 l`), sinNombre)),

  // Patio de maniobra al norte de Caro.
  ...calle('PASAJE', '', '', '',
    frente(-310.75, 899.87, 'N', fila(0, `
      1.6 t1 c9bda5
      9.4 v2 d9a06a t:d9a878
      13 t1 b5a99a
      24.4 n1 c9c5bb c:b5b5b3`), cerrada),
    frente(-336.19, 893.96, 'O', fila(0, `
      15.6 n1 cfc9ba c
      24 t1 b0a48f
      28.6 v2 b5b0a8 c
      34.2 v2 e6e4de c`), cerrada),
    frente(-343.42, 928.23, 'S', fila(0, `
      18 n1 e0e0dc c:d3d6d5
      25.7 t1 b0a48f`), cerrada),
    // Solar interior entre Bolívar y Sucre.
    muro(-270.88, 1511.24, 'O', 19.7), muro(-276.48, 1532.04, 'S', 32.6, 0xa9907a),
    muro(-243.6, 1542.04, 'E', 20.9), muro(-237.28, 1520.22, 'N', 32.6, 0xbaa88c),
    // Patio de la cancha techada, entre Brasil y Tejerina.
    frente(-149.53, 1783.61, 'N', fila(0, `
      9 b1 c4a58a t:8f5f4a
      14 t1 b0a48f
      22 v2 c98a72 t:9a5a45
      29.1 b1 cfc3b0 c`), cerrada),
    frente(-180.1, 1776.51, 'O', fila(0, `
      12 v2 d3c9b8 c
      20 t1 a99a86
      31.6 v2 c4a58a l
      44 b1 b99a82 t:7a5040
      52.5 v1 d6d9d6 c`), cerrada),
    frente(-162.37, 1832.52, 'E', fila(0, `
      8 b1 c9b59a t:7a5a48
      20 t1 b0a48f
      49.4 n2 c3cad6 c:5f7298`), cerrada),
    frente(-193.94, 1828.39, 'S', fila(0, `
      15.6 n2 c3cad6 c:5f7298
      27.5 t1 b39c7c`), cerrada),
    muro(-167.35, 1835.24, 'S', 5.7),
    // Esquinas de pocos metros entre dos frentes: paño liso que los une.
    ...[[-319.09, 1582.99, 3.83], [-313.54, 1574.91, 3.83], [-317.51, 1470.51, 3.83], [-325.38, 1464.67, 3.83], [-402.3, 1550.48, 3.89], [-404.37, 1557.61, 3.83],
      [-401.94, 1663.34, 3.83], [-407.66, 1671.29, 3.83], [-403.67, 1785.25, 3.5], [-483.76, 1885, 1.44], [-555.91, 1822.18, 2.64], [-498.53, 1614.68, 2.65],
      [-428.8, 1878.6, 1.78], [-390.88, 1879.94, 2.79], [-410.53, 1873.28, 1.89], [-179.04, 1775.25, 1.65], [-195.49, 1826.72, 2.28], [-148.05, 1785.29, 2.24],
      [-177.4, 1775.08, 1.65], [209.34, 969.41, 3.82], [-344.84, 927.03, 1.86], [-334.37, 893.61, 1.85], [-269.8, 1509.99, 1.65],
      [-276.86, 1530.04, 2.04], [-245.61, 1542.42, 2.05], [-236.9, 1522.22, 2.04], [-268.15, 1509.84, 1.66]]
      .map(([x, z, L]) => muro(x, z, 'E', L, 0xb9ab95, 3.4)),
    // Costado de la casa del colegio de San Felipe.
    frente(-389.67, 1896.33, 'S', [c(0, 5.29, 6, 0xc9bfae, '=0,5.29,5.85,6.05,.15:9a8f7e #0,5.29,.1,.6:9c9284!p V2.7,1,1.2,3.9:5a4a40', { r: 'c' })], cerrada),
    // Remates ciegos de las calles que mueren en la manzana ferroviaria.
    muro(-315.31, 1582.38, 'E', 4.15), muro(-312.88, 1579.01, 'E', 4.21), muro(-317.98, 1466.71, 'N', 4.15), muro(-321.26, 1464.16, 'N', 4.15),
    muro(-370.34, 1454.13, 'N', 2.65), muro(-370.72, 1451.51, 'N', 2.96), muro(-373.1, 1449.75, 'N', 2.97), muro(-376.04, 1450.18, 'N', 2.64),
    muro(-404.77, 1553.48, 'O', 4.15), muro(-405.73, 1663.86, 'O', 4.16), muro(-408.23, 1667.18, 'O', 4.15)),

  // Andén de la estación. El lado de las vías queda abierto (ver mobiliario.js).
  ...calle('PASAJE', '', '', '',
    frente(-500.15, 1616.78, 'O', [crujia(0, 31), ...fila(31, `
      50 t1 b09f86
      70 t1 a9987c
      78 b1 a9806a t:6b4438
      87.6 b1 b59a82 c:9a6a55
      95.3 a1 a08468 t:5b4038`)], cerrada),
    frente(-527.07, 1715.97, 'O', [...fila(0, `
      8 t1 a9987c
      20 a1 b39c7c t:5f4a3c
      36 n1 cfae78 t:a8733a
      47 n1 b9a08a c:9a7a68
      57 t1 b09f86`),
      // Pabellón de dos plantas de la estación.
      c(57, 82, 8.2, 0xd9d0ba, `#57,82,.1,.9:a8987c =57,82,4,4.25,.2:c3b592 =57,82,7.95,8.2,.45:c3b592 D59.5,1.5,2.7:4a5a78*4+7 V63,1.4,1.7,1.1:4a5a78*3+7 V59.5,1.4,1.7,5.1:4a5a78*7+3.5 =57,82,3.55,3.75,2.6:5f6c90`, { r: 'c:5f6c90', ...obra }), crujia(82, 110.1)], cerrada)),

  // Paredón de los talleres y casas del pasaje junto a la vía.
  ...calle('PASAJE', '', '', '',
    frente(-411.87, 1795.78, 'O', fila(0, `
      8 t1 b09f86
      18 b1 c9b59a t:7a5a48
      32 t1 a08468
      45 n1 a9806a c:8a6a55
      75.2 t1 b39c7c`), cerrada),
    muro(-406.63, 1787.11, 'O', 10.1, 0xb39c7c), muro(-393.8, 1784.31, 'N', 9.91, 0xb39c7c), muro(-399.27, 1795.53, 'S', 4.71),
    frente(-421.78, 1872.95, 'E', fila(0, `
      12 v2 cfd0c8 c
      21 v2 c9cdd0 c:b9bfc2
      27 t1 b0a48f
      35 b1 d3c3a8 c
      42.4 v2 e3e0d6 c:dcdcd6
      50.6 v2 d9cfc0 c:a9aeac
      58 t1 b59f82
      66 b1 c4b59a c
      75.5 v3 e0b08a l`), cerrada),
    muro(-402.04, 1800.03, 'E', 5.3), muro(-416.54, 1876.98, 'N', 6.6, 0xc9b79a), muro(-414.96, 1886.81, 'E', 9.96, 0xc9b79a),
    frente(-392.31, 1877.54, 'N', fila(0, `
      9 v2 e6e4de c
      18.7 b1 c98f78 t:a55a45`), cerrada),
    frente(-394.96, 1896.13, 'E', fila(0, `
      8 v2 d3c9b8 c
      16.7 t1 b0a48f`), cerrada),
    muro(-411.87, 1874.61, 'O', 12.6, 0xbaa88c),
    frente(-431.51, 1868.32, 'N', fila(0, `
      12 t1 b39c7c
      21.6 v3 e6a89a l
      34.4 t1 a9987c`), cerrada),
    muro(-464.61, 1859.04, 'N', 9.8, 0xb39c7c), muro(-474.29, 1860.59, 'O', 9.1, 0xb39c7c),
    frente(-478.8, 1868.48, 'O', fila(0, '17.2 v3 e3b0a4 l'), cerrada),
    // Edificio de patio central y cubierta clara.
    ...[[-476.8, 1887.92, 'E', 17.23], [-471.86, 1871.45, 'E', 4.63], [-469.56, 1867.43, 'S', 4.57], [-465.05, 1866.7, 'S', 34.22], [-432.1, 1875.94, 'S', 4.24], [-427.03, 1878.37, 'S', 4.49], [-423.47, 1881.11, 'O', 6.61], [-422.42, 1887.64, 'O', 7.63]]
      .map(([x, z, lado, L]) => frente(x, z, lado, [c(0, L, 7.4, 0xe6e2d6, `#0,${L},.1,1:b5a994 =0,${L},3.7,3.95,.15:cfc8b6 =0,${L},7.15,7.4,.4:cfc8b6 ${L > 10 ? `V2,1.4,1.7,1.3:5f6f7a*${Math.round(L / 3.2) - 1}+${(L / Math.round(L / 3.2)).toFixed(2)}^2+3.3` : `V${(L / 2).toFixed(2)},1.4,1.7,1.3:5f6f7a^2+3.3`}`, { r: 'c:d3d8d8', ...obra })], cerrada))),
]
