import { cuadra } from '../predios'
import { der, izq } from './lotes'

// Vásquez al norte de Oblitas y los frentes sueltos del borde del mapa. Sólo hay
// panorámicas en las bocacalles: las esquinas están vistas y el resto se dedujo
// de las cubiertas del satélite, sin rótulos.
const vasquez = 'VÁSQUEZ', sotomayor = 'SOTOMAYOR', flores = 'AVENIDA SARGENTO FLORES', lira = 'LIRA', oblitas = 'OBLITAS', norte = 'AVENIDA DE LAS CINCO ESQUINAS'
const cerrada = { sinEje: true }

export const vasquezNe = [
  ...cuadra(vasquez, norte, sotomayor,
    izq(-575.35, -371.12, `
      14 8.4 L#b5674f | rc#b5553f *
      28 3.2 P#d6cdb8 | rt *
      42 5.6 C | rv *
      55 3.1 A | rc *
      69 5.7 P#d8c4a0 | rc#c3c6c8 *
      82 2.5 M | g75:3x2.2
      95 5.6 L | rv *
      107 8.6 L | rv *
      112.4 8.6 P#e2ded2 | f2.8 i107.2-112.2:5.4-8.6#a8604cL v108.6,111:1.5x1@3.6#7a2f30 g108.6:2.2x2#6f2a30 p111.4:1.4x2.1#6f2a30
      121.2 8.4 P#a8987c | Q f2.9,5.7 m115.6,119.2:2.8x1.7@3.5#2f3438 v114.4,118.6:1.4x1.3@6.4 g115.6:3x2.1#5f262c`, cerrada),
    der(-573.66, -496.06, `
      11 6 C#8f8576 | ru v2.4,8.4:1.6x1@4.2#4a3a30 q1.2,7.6:1.3x2.1#6f8a98 z.8
      18 5.4 P#e2dcd4 | f2.7 v13,16:1.2x1@3.5#7a2f30 p12.6,15.6:1x2.1#7a2f30
      32 3.4 P#dcd8cc | rc *
      46 3.3 A | rt *
      60 5.5 L | rv *
      74 3.2 P#cdbfa4 | rc *
      88 5.6 C | rv *
      101 3.2 A | rt *
      116 5.7 P#c9a088 | rc#b0685a *
      130 2.6 M | g122:3x2.3
      154.8 5.8 L#b5674f | rc#b5553f *`, cerrada)),
  // Acera sur de la avenida que sube desde la rotonda; fotografiada del 113 en adelante.
  ...cuadra(norte, 'LA PAZ', vasquez,
    der(-733.32, -534.38, `
      24 5.6 L#b5674f | rc#c98a7a *
      38 3.2 P#d6cdb8 | rc *
      50 5.6 C | rv *
      64 2.6 M | g57:3x2.3
      78 5.6 P#d2c09a | rc#cfd3d6 *
      92 3.2 A | rt *
      104 5.8 L | rv *
      116.4 5.2 P#d6d8cc | rv *
      126.6 5 P#c07482 | Q f2.7 v118.2,122.6:2x1.2@3.4#e6e4dc w118.4,123.2:1.7x1.1#5a2f34 p120.8,125.6:1.1x2.1#3a2a2c z.7#e2dcd4
      137.8 3.5 P#e2e0da | P p132:1.1x2.1#dfd8cc i130.8-133.2:2.4-2.9#c98a92 > 127-137:4:5.4:P#d9c0b4:2 rc#b5443a
      141.5 2.5 J#e2e4e2 |
      153 10.8 C#b0a488 | f3.2,5.9,8.6#c9c0aa m143.6,147.2,150.8:2.8x1.8@3.7#2f7a5a m143.6,147.2,150.8:2.8x1.8@6.5#2f7a5a o143.6,147.2,150.8:2.8x1.4@9 g144.2:1.7x2.4#2f8a4a g150.6:3.6x2.4#3fa05a w147:1.8x1.2
      158.6 2.3 Z#8a6a58 |
      186.5 2.3 Z#aab0b2 |`, cerrada)),
  ...cuadra(vasquez, sotomayor, flores,
    izq(-581.8, -213.21, `
      8 3.8 A#b8a280 | rt p2:1.4x2.3#6a2f2c p6#6a2f2c z.5
      19 11 L#a8684f | f2.9,5.6,8.3 j9-18:2.9 v10.6,13.6,16.8:1.7x1.4@3.6 v10.6,13.6,16.8:1.7x1.4@6.3 v10.6,13.6,16.8:1.7x1.4@9 g12:2.8x2.3 p16.6
      33 3.3 P#d6cdb8 | rc *
      47 5.5 L | rv *
      60 3.2 A | rt *
      74 5.6 P#cfd2cf | rc#cfd3d6 *
      88 5.7 C | rv *
      100 3.2 P#cdb088 | rt *
      114 9 P#a8474a | f2.9,5.8 v103,107,111:2.4x1.4@3.7#e6e2d8 v103,107,111:2.4x1.4@6.6#e6e2d8 g103.4:2.8x2.3 e108.6:2x2.2 p112
      126 8.8 L#a8604c | rv f3,5.8 *
      143.2 3.6 P#d9dad0 | P p131,135,141:1.1x2.1#7a5a44 w133,138:1.2x1 z.6`, { eje: 3.6, arboles: [], postes: [30, 86] }),
    der(-591.39, -358.46, `
      12 3.2 P#8a7f70 | rc p8.6#5a2a26 w3:1.3x1 z.5
      25 3.2 A | rt *
      38 5.7 L#a8604c | rv *
      50 5.5 P#c9a088 | rc *
      64 3.2 P#d6cdb8 | rc *
      78 5.6 C | rv *
      92 8.6 L | rv f3,5.7 *
      106 3.2 A | rt *
      118 5.6 P#d9d2c0 | rc#b0685a *
      131 5.5 P#e2e0da | Q f2.7 v120.6,124,127.6:1.7x1.2@3.6 e121:2x2.2 i119.4-123:2.3-2.8#b03a34 p125.4 w128.4
      144.4 11.2 L#a9745c | f3,6.4,9.6#a08a76 v134,138,142:2.3x1.8@4.2#ded6c8 v134,138,142:2.3x1.8@7.3#ded6c8 i131.4-144.2:.1-2.5#3c2e29`, { eje: 3.6, arboles: [], postes: [] })),
  ...cuadra(vasquez, flores, lira,
    der(-598.89, -185.93, `
      7.4 4.6 P#dcd9d2 | rc#b0342f f2.5 v2.4,5.4:1.4x1@3.1 i.2-1:.1-4.6#b0342f w3.4:1.2x.8 p6
      20 2.6 T |
      34 3.2 A | rt *
      45 5.5 L | rv *
      52.4 5.6 P#cddcd2 | f2.8 v47.4,50.4:1.5x1.2@3.6 c48:2.4x2.3 p51.4`, { sinEje: true })),
  ...cuadra(vasquez, lira, oblitas,
    der(-601.13, -117.07, `
      13 2.6 M#a5704f | i0-13:0-1.5#a39880 > 1-11:4:5.2:P#cfb06a f2.7 v2.6,5.4,8.6:2x1.2@3.4
      16 2.8 V#4f6238 |
      28 8.8 L#a8604c | rv f3,5.8 *
      42 3.2 P#cdbfa4 | rc *
      56 5.5 C | rv *
      70 2.6 T | g62:3x2.2
      84 5.6 L | rc#c3c6c8 *
      97 3.2 A | rt *
      110 5.4 P#d8c4a0 | rc#b0685a *
      121 3.2 A | rt *
      127.3 3.3 A#b89c7c | rt#5a7a9a q125.8:1x2.1#c8565a z.4`, { sinEje: true })),
  // Costado del coliseo sobre el parque Unión.
  ...cuadra('PASAJE DEL PARQUE UNIÓN', 'AROMA', 'RODRÍGUEZ',
    der(-565.83, 272.14, `
      9 5 P#b8a888 | P
      46 6.6 P#cfc8b4 | rt:2.6:.3#8f9ab8 k9.2,18.4,27.6,36.8,45.8 i9-46:4.4-5.8#6f86b8
      62 2.6 M#b09076 |
      99.6 3.6 M#b5705c | > 64-96:3:4.6:P#cdb48a rt#7a5a50 v68,74,80,86,92:1.8x1.3`, cerrada)),
  // Entrada del hospital por Belzu: pabellón blanco y verde y muro del vecino.
  ...cuadra('ACCESO AL HOSPITAL', 'BELZU', 'FONDO',
    der(-614.26, 134.74, `
      28 4.2 C#a89c88 | > 14-27:3:6:P#dcd4c0:2
      44.1 5.6 P#cba65a | rc#a5705a v32,37,41:1.8x1.2@3.4#e6e4dc`, cerrada),
    der(-616.96, 178.71, '13.3 5.8 L#b5674f | rc#8a4a40 f2.9 v3,6.6,10.2:2x1.3@3.7#e6e4dc v3,6.6,10.2:2x1.3@.9#e6e4dc', cerrada)),
  ...cuadra('PAGADOR', 'SANTA CRUZ', sotomayor,
    izq(-118.71, -430.94, '13 6 P#c4ab98 | rc f3 g1:1.8x2.2#6a3a30 v1:2.2x1.6@3.4#4a3028 v3.4,4.8,6.2,7.8,9.1,10.3:.9x1.5@3.7#4a3028 w3.4,7.4:1.8x1 p10.6 z.7', cerrada)),
  ...cuadra('AVENIDA PANORÁMICA', 'WASHINGTON', 'CARO',
    izq(-1084.59, 558.41, '8 3.2 M#b5674f | p2#5a332a g5.4:3x2.3#8a2f34\n17.8 5.4 P#8abba6 | rc f2.6 v11,15:1.6x1.1@3.5#a87838 p10.4#7a4a30 g14.6:2.4x2.1#7a2430', cerrada),
    izq(-1099.6, 548.91, '11.3 5.6 L#a8604c | rv f2.8 v3,8:1.7x1.2@3.6 p2.4 w7.6', cerrada)),
  ...cuadra('TUPIZA', 'SORIA GALVARRO', 'LA PAZ', izq(-722.01, 567.04, '4.1 3.2 P#c9b89a | rc p2', cerrada)),
]
