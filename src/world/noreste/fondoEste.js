import { cuadra } from '../predios'
import { der, izq } from './lotes'

// Manzanas al este de Raika Backovic, sin una sola panorámica. Frentes, cubiertas,
// patios y solares se leyeron en el satélite; las plantas, en el desplome y la
// sombra de cada volumen. Puertas y ventanas son supuestas: sin rótulos.
const raika = 'RAIKA BACKOVIC', trans = 'TRANSVERSAL DE RAIKA BACKOVIC', tejerina = 'SARGENTO TEJERINA'
const cerrada = { sinEje: true }

export const fondoEsteNe = [
  // Manzana 719: la mitad sur es un solar.
  ...cuadra(raika, trans, trans,
    izq(175.3, -200.42, '6.6 3 P#dad6cc | rc#e0ddd4 *\n13.1 2.4 M | g10:2.8x2.2#4a5a80 > 7-13:6:4.8:L ru:.8#4a62a0', { eje: 6 }),
    izq(177.11, -213.37, '12.2 2.3 T | > 4-12:4:3:P#d8cdb4', { eje: 6.2 })),
  ...cuadra(trans, raika, trans,
    der(176.43, -223.67, `
      8 5.4 P#dccfa8 | rc#d9cfae *
      12.5 3 L | rc#b9b4aa *
      17 2.4 M | g15:2.7x2.2
      22.4 3.1 P#d6dadc | rc#dfe2e6 *
      28 5.5 L | rc#aeb8bf *
      39.4 5.6 P#cfc6b2 | rv *
      45 1.4 T |`, { eje: 4.5, arboles: [], postes: [14, 38] }),
    der(214.97, -212.48, `
      23.6 1.5 T | > 21-23.4:12:2.8:L
      28 2.4 M | g25.6:2.8x2.2
      32.4 3 P#d6dadc | rc#dfe2e6 *
      36.6 2.4 M | p34.6
      41.4 3 L | rc#b9b4aa *
      50.4 5.4 P#dccfa8 | rc#d9cfae *`, { eje: 4.75, arboles: [], postes: [11, 34] }),
    izq(202.05, -164.33, '40 1.5 T |', { eje: 5.3, arboles: [], postes: [20] })),
  // Manzanas 752 y 746, fachadas que faltaban.
  ...cuadra(trans, raika, trans,
    der(204.5, -152.83, `
      5.6 2.9 C | rv *
      15.6 5.5 L | rc#c3c6c8 *
      17.8 2.4 M | p16.7
      22.8 5.2 P#c99a85 | rc#c79a86 *
      31 5.4 L | rc#c9ccd0 *
      38.8 5.6 C | rv *
      42.6 5.4 P#d9a04e | rc#d39a45 *
      44.4 2.4 M |
      51.4 2.9 A | rc#8d8b88 *
      62.3 2.2 T |`, { eje: 4.6, arboles: [], postes: [17, 44] }),
    der(265.47, -136.08, `
      3.8 2.9 C | rv *
      16 2.2 M |
      18.6 2.3 M | g17.3:2.3x2.1
      33 2.4 M | > 19-32:9:8:L f2.9,5.6 h20,24,28,31.6
      43 5.6 L | rc#b9b5bd *`, { eje: 5.7, arboles: [14], postes: [24] }),
    der(250.94, -84.45, `
      5 2.4 M |
      22.8 5.4 P#dcd7cc | rc#cfd2d4 *
      41.4 2.2 M | g30:3x2.1 > 24-29:4:3:L`, { eje: 5.6, arboles: [], postes: [23.4] })),
  // Manzana 721.
  ...cuadra(trans, raika, trans,
    der(247.35, -280.79, `
      3.4 2.4 M |
      10.6 3 P#d9d8d0 | rc#d9dad8 *
      18.6 5.2 C | rv *
      21.4 2.4 M | g20:2.3x2.1
      30.4 3 P#c98a78 | rc#9a4a42 *
      43 3.1 L | rc#c6c8c8 *
      46 3 C | rc#b9b4aa *
      53.6 2.3 M | q50`, cerrada),
    der(302.51, -267.35, `
      8.4 5.3 L | rc#a5644a *
      11.8 2.4 M |
      24 6 P#ded8cc | rc#dcd6d0 *
      30.4 3 P#d6dadc | rc#d3dde2 *
      35 2.4 M | g32.4:2.8x2.2
      47 2.6 M | > 36-45:4:3:P#dde3e6
      51.6 2.4 M | p49
      65 14.6 P#e6e3da | f2.9,5.7,8.5,11.3 v54,58,62:2.2x1.4@4 v54,58,62:2.2x1.4@6.8 v54,58,62:2.2x1.4@9.6 v54,58,62:2.2x1.4@12.3 g54:3x2.5 p57.6 c61.6:3x2.5 K rc:1.2#e0ddd8
      69 2.5 M | g67.4:2.4x2.1
      72 2.4 M |
      78.4 3.1 P#d6dadc | rc#dfe2e6 *
      83.6 3 L | rc#8d4a42 *
      86.4 2.4 M | p85
      91 5.6 L | rv *
      96.6 2.4 M | g94:2.8x2.2
      107.4 5.4 C | rc#c6c8c8 *
      114 3 P#d9a58a | rc#d9a890 *
      121 5.4 P#e0ddd4 | rv *
      123.5 2 M |`, cerrada),
    izq(212.31, -161.67, `
      4 2.3 M |
      12.6 3 L | rc#b5a290 *
      16.2 2.4 M | q14.6
      23.6 5.4 P#d9b9a4 | rv *
      25 2.4 M |
      28.6 3 P#dfe0b4 | rc#dcdcae *
      32.6 2.5 M | g30.8:2.6x2.2
      35.6 5.3 L | rc#cfcfc8 *
      43 2.4 M | p40
      50.4 3 A | rc#c9b48a *
      58.6 3 L | rc#b5714a *
      70.4 3.1 L | rc#8d4632 *
      77 2.4 M | g73.6:2.8x2.2
      84.4 5.6 P#d9954a | rt#d9883a *
      89 2.4 M |
      91.8 5.2 P#dcb08a | rc#dcb490 *
      98 2.4 M | g95:2.6x2.2
      107.6 8.6 P#e0dcd0 | f2.9,5.7 v100.4,103,105.8:1.7x1.4@4 v100.4,103,105.8:1.7x1.4@6.8 g100.8:3x2.4 p103.4 v105.8:1.5x1.3 rv
      116 2.5 M | > 108-115:3:5.4:L
      122 2.3 M |`, cerrada),
    izq(268.35, -146.28, `
      7 2.4 M | > 1-6:8:5:L
      17.6 5.6 P#dccfb0 | rv *
      24 2.4 M | g20.4:3x2.2
      30 3 P#d6dadc | rc#cfdbe0 *
      34.6 5.3 L | rc#9a5440 *
      39.6 3 L | rv *
      45 3 P#e0e3e2 | rc#dfe6ea *
      50.3 3 L | rc#a86a48 *`, { eje: 4.6, arboles: [], postes: [20] })),
  // Manzana 723.
  ...cuadra(trans, trans, trans,
    der(312.82, -264.84, `
      3.4 2.3 M |
      10.6 5.3 L | rc#c6c8c0 *
      14.8 2.4 M | g12.8:2.7x2.2
      22.6 3 P#dcd9d0 | rc#d9d8d2 *
      32.4 3 P#d3cbb8 | rc#c9cac6 *
      41.1 5.4 L | rc#d6d6d4 *`, cerrada),
    der(352.8, -255.09, `
      6 2.4 M |
      14.6 7.8 L | f2.8,5.4 rv *
      22 5.4 P#d98a68 | rc#d9684a *
      29.8 5.3 L | rc#8d3a30 *
      38 2.4 M | g33.4:2.8x2.2
      46 5.6 P#e6d0cc | rc#e3cfd0 *
      52 2.4 M | p49 > 46.4-51.4:4:5.4:P#dcc070
      60 5.4 P#dcdada | rc#dcd8dc *
      63.6 3 L | rc#a5563a *
      67.4 2.4 M |
      75 5.6 C | rc#a9b0b2 *
      82.4 5.3 L | rc#c9cfd2 *
      88 3 L | rc#a86a48 *
      92 2.4 M | q90
      101 3 L | rc#6a4236 *
      104.4 2.4 M | g102.6:2.6x2.2
      108 3 L | rc#a5563a *
      117.4 5.4 C | rc#c0beb2 *
      121.6 2.2 M |`, cerrada),
    izq(320.35, -133.16, `
      10.4 8.2 P#d6cdb8 | f2.9,5.6 rc:1.6#4a5a94 *
      21.4 8 P#e6e3da | f2.9,5.6 v12.4,19:2.2x1.4@3.9 v12.4,19:2.2x1.4@6.6 l15.8:1.8x2@3 j14.6-17:3 l15.8:1.8x2@5.7 j14.6-17:5.7 g12.6:3x2.5 p15.8 g19:3x2.5 rc:1.3#e3e3e0
      26.8 5.4 P#d6dadc | rc#d3dde2 *
      43 2.3 T | g31:3x2.2`, cerrada),
    izq(278.61, -143.59, `
      3.6 2.2 M |
      12.6 5.3 P#dcdada | rc#d6d8d6 *
      16 2.4 M | p14
      20 3 P#dcd6cc | rv *
      27.6 5.5 L | rc#3f56a0 *
      34 2.4 M | g30:2.8x2.2
      39.4 3 L | rc#cfd6d8 *
      50.4 5.6 P#ecebe6 | rc#f0f0ee *
      56 2.4 M | g53:3x2.2 > 50.6-56:5:5.3:C
      64 3 L | rc#b57a42 *
      72 5.4 P#d99a78 | rc#dc9a76 *
      74.4 2.4 M |
      80 5.3 P#dcdad0 | rc#d3d3cc *
      85.4 2.4 M | p82
      92.4 3 L | rc#7d4236 *
      96.4 3 C | rv *
      101.4 2.4 M | g99:2.8x2.2
      107.6 5.4 L | rc#b56a4c *
      121.4 8.2 P#d6cdb8 | f2.9,5.6 rc:1.6#4a5a94 *`, cerrada)),
  // Manzana 748, con la torre de viviendas a media cuadra.
  ...cuadra(trans, trans, trans,
    der(261.24, -81.91, `
      8 5.4 P#dcdad0 | rc#d3d6d6 *
      11 2.4 M | g9.6:2.4x2.2
      15.6 5.3 L | rc#c08a5c *
      30.6 11.4 P#e3e0d8 | f2.9,5.7,8.5 v18.4,23,27.6:2.6x1.4@4 v18.4,23,27.6:2.6x1.4@6.8 v18.4,23,27.6:2.6x1.4@9.6 c18.6:3.4x2.5 p22.6 c27:3.4x2.5 rv
      37 5.5 C | rc#c9ccca *
      39.7 2 M |`, { eje: 5.4, arboles: [], postes: [10] }),
    der(291, -75.36, `
      12.4 9.6 P#cfc6b8 | f2.9,5.6 rv *
      20 3 L | rc#a8653f *
      27.4 5.4 P#dcdada | rc#d6dadc *
      33 2.4 M | g30:2.8x2.2
      41 2.6 M | > 32-40:3:6:P#c9774a:2 rt:1.8:.5#c98a4a
      46 5.2 P#dfe3e4 | rc#dfe6e6 *
      51 2.4 M | g48.4:2.8x2.2
      59.4 3 P#d6d8d6 | rc#d3dada *
      65 2.4 M |
      70.4 5.3 P#dcdada | rc#d6d8d8 *
      74 3 L | rc#b57a42 *
      81 2.4 M | p77 > 75-80.6:5:5.4:L
      92.1 5.4 C | rc#cfd2ce *`, cerrada),
    izq(268.87, 13.43, `
      2.6 2.2 M |
      9.4 5.4 P#e0ddd8 | rc#dfe0e0 *
      13.6 3 P#dcb8ac | rc#d9b5ac *
      18.4 2.4 M | g16:2.8x2.2
      25 5.3 L | rc#cfd8da *
      46.8 2.3 T | g32:3x2.2 > 28-40:7:5.4:L`, { eje: 4.4, arboles: [], postes: [22] }),
    izq(236.84, 6.81, `
      11.6 5.4 P#dcdad4 | rc#cfd2d2 *
      15 2.4 M | p13
      20 5.4 P#e3e0d8 | rv *
      24.4 2.5 M | g22.2:3x2.3
      40.4 22.6 P#ddd8cc | f2.9,5.7,8.5,11.3,14.1,16.9,19.7#c9c2b2 i30.2-34.6:2.9-22.4#b5664a l26.8,38:2.4x1.9@3.2 l26.8,38:2.4x1.9@6 l26.8,38:2.4x1.9@8.8 l26.8,38:2.4x1.9@11.6 l26.8,38:2.4x1.9@14.4 l26.8,38:2.4x1.9@17.2 l26.8,38:2.4x1.9@20 j25-28.6:3 j36.2-39.8:3 j25-28.6:5.8 j36.2-39.8:5.8 j25-28.6:8.6 j36.2-39.8:8.6 j25-28.6:11.4 j36.2-39.8:11.4 j25-28.6:14.2 j36.2-39.8:14.2 j25-28.6:17 j36.2-39.8:17 v32.4:2.2x1.3@4 v32.4:2.2x1.3@6.8 v32.4:2.2x1.3@9.6 v32.4:2.2x1.3@12.4 v32.4:2.2x1.3@15.2 v32.4:2.2x1.3@18 e32.4:2.4x2.4 c27.2:4x2.6 c37.6:4x2.6 T30 rv
      50 2.6 M | g44:3.2x2.4
      58 5.4 L | rv *
      66.4 2.5 M | g63:3x2.3
      75.4 5.5 P#d9b0a2 | rc#c9463c *
      81 2.4 M | p78
      94.5 5.4 P#e3e1da | rc#e3e6e6 *`, { eje: 5.6, arboles: [6, 18, 44, 86], postes: [22.6, 52, 80] })),
  // Manzana 754.
  ...cuadra(trans, trans, trans,
    der(275.73, -133.39, `
      1.8 2.4 M |
      12 2.5 M | g6:3x2.2 > 2-11:5:3:P#dcd6cc
      16.6 5.4 P#dfe3e4 | rc#d3dadc *
      27 2.4 M | p24
      31 3 C | rc#cfd2ce *
      48.5 14.2 P#e6e4dc | n2.8:.8:32-48 f2.8,5.6,8.4,11.2 v34,38,42,46:2.8x1.5@3.8 v34,38,42,46:2.8x1.5@6.6 v34,38,42,46:2.8x1.5@9.4 v34,38,42,46:2.8x1.5@12.1 c34:3.2x2.5 c38.2:3.2x2.5 p41.2 c44.6:3.6x2.5 T36,40 rv`, cerrada),
    der(322.76, -121.63, `
      10 5.4 P#d9ae9a | rc#d9a48e *
      12.6 2.4 M |
      22 5.5 P#dcdcd8 | rc#cfd6d8 *
      27.6 2.5 M | g24.8:3x2.3
      39.5 5.3 L | rc#dfe0de *`, cerrada),
    der(361.65, -110.48, `
      10 5.4 C | rc#b9bcbc *
      17 3 L | rc#a9acae *
      21 5.3 P#dcdada | rc#dfe6ea *
      26 2.4 M | g23.4:2.8x2.2
      38 5.6 P#d9a592 | rc#d99c86 *
      40.8 2 M |`, cerrada),
    izq(350.8, -71.13, `
      6.4 3 L | rc#c0503c *
      11 2.4 T |
      17.4 5.4 P#dfe0dc | rc#d9dad8 *
      25.6 5.6 P#dcdee0 | rc#d6dce0 *
      36 3 P#d9dcdc | rc#d3d8da *
      40 3 C | rv *
      46.6 5.3 L | rc#dfe0e6 *
      52.8 5.4 C | rc#b9bcbc *`, cerrada),
    izq(298.69, -84.52, `
      9 5.4 P#dcdad2 | rc#d3d3cc *
      17.4 3 L | rc#c0c4c2 *
      21 2.4 M | g19.2:2.6x2.2
      29.4 5.3 L | rc#a5714c *
      35.4 2.4 M | q31.6 > 30-35:5:3:P#c9604a`, { eje: 5.4, arboles: [], postes: [19] }),
    izq(264.09, -92.13, `
      18 14.2 P#e6e4dc | n2.8:.8:.5-17.8 f2.8,5.6,8.4,11.2 v2.4,6.6,11,15.4:2.8x1.5@3.8 v2.4,6.6,11,15.4:2.8x1.5@6.6 v2.4,6.6,11,15.4:2.8x1.5@9.4 v2.4,6.6,11,15.4:2.8x1.5@12.1 c2.8:3.4x2.5 c7:3.4x2.5 p10.4 g14:3.2x2.5 rv
      28.4 2.6 M | g23:3.2x2.4
      36 5.4 P#dcd8b8 | rv *
      42.9 5.3 L | rc#c0c4c2 *`, { eje: 5.7, arboles: [], postes: [22] })),
  // Manzana 750: la casona de cubierta ocre en la esquina norte.
  ...cuadra(tejerina, trans, trans,
    der(347.73, -60.97, `
      11 3 P#dcae7a | rc#dca86c *
      16 2.4 M | g13.6:2.8x2.2
      26 5.6 P#d9a47a | rt:2#c98a4a *
      33 2.4 M | p29
      46.8 8.4 P#e0c48a | f2.9,5.6 v36.4,40,43.6:1.8x1.4@3.9 v36.4,40,43.6:1.8x1.4@6.6 p38 g42.4:3x2.4 w35.4:1.5x1.3 rt:2.2:.7#d9a43a`, cerrada),
    der(333.23, -16.45, `
      10.4 5.6 P#d6dadc | rc#cfd8dc *
      15.4 2.4 M | g12.6:2.8x2.2
      23 5.4 P#e3b8bc | rc#e6a4a8 *
      31 3 L | rc#c9ccc4 *
      41 5.3 L | rc#b08a5c *
      47.2 3 P#dcdcd6 | rc#d9d9d2 *`, cerrada)),
  ...cuadra(trans, trans, tejerina,
    izq(323.83, 27.75, `
      9.6 3 P#dcdad0 | rc#d6d6d0 *
      17.6 2.4 T | g13:3x2.2
      25 3 L | rc#c9c9c0 *
      32 5.6 P#dfe3e4 | rc#d3dadc *
      35.2 3 P#dcb8ac |`, cerrada),
    izq(279.19, 15.87, `
      3 2.2 M |
      12.4 5.4 P#dcbca4 | rc#d6d8d6 *
      17 5.3 P#dfe0dc | rc#dfe2e2 *
      21 2.4 M | g19:2.8x2.2
      33 5.5 L | rc#c0c0b8 *
      38.4 2.4 M |
      49 3 P#c9604a | rc#c9443c *
      53.6 2.4 T |
      60 2.4 M | q56
      78 5.6 P#dcdee0 | rc#cfd8da *
      83 2.4 M | g80.4:2.8x2.2
      92.6 3 C | rv *`, cerrada),
    der(301.31, -72.91, `
      16.4 8.4 P#e0c48a | f2.9,5.6 v2.6,6.4,10.2,14:1.8x1.4@3.9 v2.6,6.4,10.2,14:1.8x1.4@6.6 p8.2 g12.6:3x2.4 w2.6,5.4:1.6x1.3 rt:2.2:.7#d9a43a
      19 2.4 M |
      27 5.4 P#ecebe6 | rc#f0f0ee *
      36 5.5 C | rc#c0c4c4 *
      39.4 3 P#dcae8a | rc#dcab84 *
      41.9 2 M |`, cerrada)),
  // Manzana 740.
  ...cuadra(trans, tejerina, trans,
    izq(400.6, -5.45, `
      10 3 L | rt#a8744a *
      24 5.4 P#dcb060 | rc#e0ab58 *
      28.6 2.4 M | g26:2.8x2.2
      37.6 5.3 P#dcdcd6 | rc#d6d6d0 *
      51.8 2.3 T | g44:3x2.2`, cerrada),
    izq(350.22, -17.59, `
      9.6 3 L | rc#a8744a *
      13.6 2.4 M |
      24 5.4 L | rc#cfd6da *
      35 5.6 L | rc#7a5a44 *
      46.5 3 P#d0a880 | rt#a8744a *`, cerrada),
    izq(364.61, -61.77, `
      11.6 5.4 P#dcdcda | rc#c6cacc *
      15 2.4 M |
      25.6 3 P#d6d29a | rc#d3cf6a *
      30.4 2.4 M | g28:2.8x2.2
      38.4 5.3 P#dfe0de | rv *
      42 2.4 M | p40
      46.2 3 L | rc#a8744a *`, cerrada),
    der(376.88, -106.28, `
      27 2.2 T | g12:3x2.1 > 20-26:9:3:A
      35.6 5.3 C | rc#c6c8c4 *
      47.7 5.5 P#dcdcda | rc#c9d0d4 *`, cerrada),
    der(423, -94.02, `
      7 2.3 T |
      13 5.6 P#ecebe8 | rc#f0f0ee *
      19 2.5 M | g16:3x2.3
      25 5.4 P#dcdee0 | rc#d3d8dc *
      33.4 7.8 L | f2.8,5.4 h26,30,33 rv *
      46.6 3 P#dcd0c0 | rc#d3cfc0 *
      55 5.4 L | rv *
      60 3 P#dfe0de | rc#dfe0de *
      70 5.3 P#d0b8b0 | rc#b8a8a8 *
      79 3 L | rc#b9aea4 *
      91.4 2.2 T | g85:3x2.1`, cerrada)),
  // Manzana 100.
  ...cuadra(trans, trans, trans,
    der(393.55, -235.04, `
      5 2.3 M |
      11.4 3 P#dfe0de | rc#dfe6e8 *
      16.4 2.4 M | g14:2.8x2.2
      30.6 5.4 P#d9d6cc | rc#dcdad0 *
      46.8 5.6 L | rv *
      57 2.3 T | p50
      66 5.3 C | rc#c0c6c8 *
      73 5.5 P#dfe0de | rc#d6dade *
      75.4 2.4 M |
      87.6 5.4 P#dcd6c8 | rv *
      91.4 2.4 M |
      101.6 5.4 P#dcae5a | rc#e3a445 *
      104.6 2.4 M | p103
      108.4 3 C | rc#cfd2d2 *
      114.6 3 A | rc#a8864a *
      118 2.3 M |`, cerrada),
    izq(364.37, -120.73, `
      8 5.4 P#dfe0de | rc#d6dadc *
      18.6 5.3 L | rc#b08a5c *
      36.4 2.4 M | i19-36:1.9-2.4#c98a90 g25:3x2.2 > 22-35:4:5.4:L`, cerrada),
    izq(330.59, -130.41, `
      4 2.3 T |
      18.6 5.6 P#d9a084 | rc#b5563f *
      24 3 C | rc#b9bcbc *
      32 2.4 M | g27:2.8x2.2
      39 5.3 P#dcb060 | rc#9a3f34 *
      47 5.4 P#d98a68 | rc#c9402e *
      55 2.4 M | g51:3x2.2
      62.6 3 L | rc#c9b8b4 *
      76.6 5.3 C | rc#8d9698 *
      83 3 L | rc#b0a08c *
      88 5.4 P#d9a090 | rc#d9503f *
      91.6 3 P#d6d8d6 | rc#cfd6d8 *
      96 2.4 M |
      107.6 8.2 P#dcd3c0 | f2.9,5.6 rv *
      112.4 2.4 M | g110:3x2.2
      122.6 5.4 P#dcdcda | rc#d0d6da *`, cerrada),
    der(363.06, -252.46, `
      9 2.3 M | g5:3x2.1
      21 5.4 P#dcae9a | rc#c9826a *
      27.4 5.3 P#d99a80 | rc#c0644a *`, cerrada)),
  // Manzanas 98, 96, 94, 92 y 90, ya en el borde del mapa.
  ...cuadra(trans, trans, trans,
    der(435.58, -141.88, `
      27 8.4 P#dcd6cc | f2.9,5.6 v3,7.4,11.8,16.2,20.6,25:2.4x1.5@3.9 v3,7.4,11.8,16.2,20.6,25:2.4x1.5@6.6 g5:3.4x2.6 p13.6 v18,22:2.4x1.4 rc:1.8#d0342c
      32 2.4 M | g29.6:3x2.2
      38.9 5.4 P#dcd0c0 | rv *`, cerrada),
    izq(425.62, -104.29, `
      20.6 2.2 T |
      47.6 8.4 P#dcd6cc | f2.9,5.6 v23.6,28,32.4,36.8,41.2,45:2.4x1.5@3.9 v23.6,28,32.4,36.8,41.2,45:2.4x1.5@6.6 g25:3.4x2.6 g38:3.4x2.6 p32 rc:1.8#d0342c`, cerrada),
    izq(379.6, -116.52, `
      4.6 5.4 P#e0dcd4 | rv *
      11 2.4 M | g8:3x2.2
      16.4 5.3 P#dcd0bc | rv *
      19 2.4 M |
      28.4 8 P#e3dfd2 | f2.9,5.6 rv *
      32 2.4 M |
      41 8.2 P#e3dfd2 | f2.9,5.6 rv *
      46.4 2.4 M | g43.6:3x2.2
      53 3 L | rc#8d6a50 *
      59.6 5.3 L | rc#a8865c *
      67 3 P#dcdcd6 | rc#c9cccc *
      76 5.6 P#dcdee0 | rc#cfd6da *
      82 2.4 M |
      101.1 2.2 T |`, cerrada),
    izq(447.35, -98.72, '6 5.4 P#e0dcd0 | rv *\n11.8 5.3 L | rc#b89c98 *', cerrada),
    izq(435.88, -101.63, '3.4 3 P#d98a68 | rc#d0402e *\n12.4 2.4 M | g8:3x2.2\n21.4 5.4 P#dfe0de | rv *', cerrada),
    izq(455.85, -43.8, `
      5 2.4 M |
      15 5.4 P#d0a880 | rc#b57a48 *
      17 2.4 M |
      28 5.3 P#dcb8b0 | rc#c9b0b0 *
      33.2 5.4 C | rc#c0c6cc *`, cerrada),
    izq(423.59, -51.76, `
      4 2.3 M |
      12.6 5.4 P#dcb45a | rv *
      21 5.4 P#dcbc7a | rc#e0b050 *
      26.6 3 P#dcd6cc | rc#cfcccc *
      31.6 5.3 L | rc#c08c5c *
      40.8 5.4 L | rc#a8744a *`, cerrada),
    der(433.26, -91.36, '3 3 P#d98a68 | rc#d0402e *\n16.8 5.4 P#e0b85a | rv *', cerrada),
    izq(457.89, 9.69, `
      2 2.3 M |
      11 3 L | rc#a5764c *
      20.6 2.3 T |
      28.4 5.4 L | rc#8d644c *
      33 3 P#dfe0de | rc#dfe6ea *
      42 2.4 T | g38:3x2.1
      48.7 5.3 P#dcdee0 | rc#cfd6da *`, cerrada),
    izq(410.88, -2.84, `
      5 2.3 M |
      12.4 5.3 P#dcd0bc | rv *
      26 2.4 M | g17:3x2.2 > 14-24:5:5.4:P#d99a80
      33 3 P#dcb8ac | rc#c9443c *
      39.9 5.4 L | rc#a87450 *`, cerrada),
    der(420.99, -41.48, `
      7.6 5.4 P#dcae6a | rc#e39a45 *
      17 5.5 P#dfe3ea | rc#dfe6f0 *
      21.6 2.4 T | g19:3x2.1
      37 3 P#dcd0bc | rc#c9c0b0 *`, cerrada),
    izq(454.21, 59.54, `
      10 2.3 T |
      14.6 5.4 C | rc#b9bcb8 *
      20.4 5.3 P#dfe0d8 | rv *
      28 2.4 M | g24:3x2.2
      35.6 5.4 P#dfe0de | rc#dfe0dc *
      44 5.4 C | rc#8a9682 *
      58.7 3 L | rv *`, cerrada),
    izq(397.47, 44.54, `
      10.6 2.4 T | g5:3x2.1
      17.4 5.4 P#dcdee0 | rc#c9ccd6 *
      20 2.4 M |
      28 5.3 P#dfe0dc | rv *
      38.6 2.4 M | g33:3x2.2 > 29-38:4:3:L`, cerrada),
    der(408.08, 7.39, `
      5 2.3 T |
      10.6 3 L | rc#a88468 *
      20 2.4 M | g15:3x2.2 > 11-19:4:5.4:L
      32 3 P#d99a90 | rc#d98a8a *
      37 5.3 P#dcdcd6 | rc#c9cccc *
      43 5.4 C | rc#a8a294 *
      51.5 2.3 T |`, cerrada)),
]
