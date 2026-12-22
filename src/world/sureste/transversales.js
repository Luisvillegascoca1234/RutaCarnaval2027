// Caro, Sucre, Murguía y Aldana, sin recorrido fotográfico: lotes, cubiertas y
// plantas medidos en el satélite de 2026; alzados sobrios sin rótulos.
import { c, calle, cerrada, frente } from './notacion'
import { fila } from './sobrias'

const raika = 'RAIKA BAKOVIC', brasil = 'BRASIL', tejerina = 'TEJERINA', tarapaca = 'TARAPACÁ'

export const transversales = [
  ...calle('SUCRE', 'SUCRE', raika, brasil,
    // Casa de fiestas de tres órdenes de arcos bajo una bóveda de vidrio.
    frente(-217.11, 1605.05, 'N', fila(0, `
      9.6 q3 e6d3c2 c:c9c9c4
      28.4 q3 dcc3b0 c:9aa3a8
      35 q3 e6d3c2 l
      41.2 v3 d9b98f t
      48.2 v2 ece7dc c:dcdcd6
      57 o3 b08a74 l
      66 p2 c3cbc6 c:a3a9ab
      73.2 m4 d3b99a c:a3a19c
      82.5 m4 e2d0b2 l`), { postes: [14, 49.4], adoquin: true }),
    frente(-298.26, 1589.93, 'S', fila(0, `
      12.6 p2 c9cfcf c:b5bbbc
      20.6 p1 dcd3c0 c:b5bbbc
      29 b1 c2a47c t:8a6a3a
      36.2 a1 ad9272 t:7a5a40
      43.2 v2 d98f7e t:c4554f
      50.6 v2 e9e6de c:dcdcd6
      58.4 o2 a9806a c:dcdcd6
      66 e3 e5c79c t:d07a35
      71.2 b1 b7a68c t:7a5a48
      82.5 p1 5b86b0 c:a3a9ab`), { postes: [32, 67.4], adoquin: true })),
  ...calle('SUCRE', 'SUCRE', brasil, tejerina,
    frente(-101.49, 1638.77, 'N', fila(0, `
      6.6 b1 d9a48c t:b5715a
      17 v2 cfc8bb l
      26.2 o2 b08a74 l
      32 b1 d8756c t:c4554f
      40.2 b1 b9bdb8 c
      47.8 m3 dfd9cb c
      57.2 e4 b5b8b6 c
      65 m4 d8c2a4 c:cfcfc9
      70 v2 c9b58f c
      78.4 o3 a9806a l
      84.2 v3 c2cdc4 c:dcdcd6
      89 b1 c4ab8a t
      97.1 v2 dcd6c8 c`), cerrada),
    frente(-197.55, 1622.24, 'S', fila(0, `
      6.2 v2 d9d2c0 l
      12 v2 b9c3bf c
      20 t1 a58c6e
      26.4 v3 d99a63 t:c07a45
      31.2 v2 e3dccb c
      40.4 a1 a98d6c t:6b4a3a
      49 t2 b3a48c
      58.4 v2 c9ab72 t:a8894a
      67 v2 dd8d7c t:c4453f
      77 p2 d3d3cb c
      86.2 p2 b7c4b0 c
      96.8 p2 6f8fb0 c:4a5a9a`), cerrada)),
  ...calle('SUCRE', 'SUCRE', tejerina, tarapaca,
    frente(5.36, 1671.04, 'N', fila(0, `
      3.8 b1 e2dccd l
      9 v2 c8b4a6 c:c4b8b8
      19 v2 dbd6a9 l
      24.6 v2 bfc7c4 c
      34 o2 a9806a l
      41.2 m3 d3b47c t:a8905a
      45.6 v2 a3afd0 c:6f7fc0
      53 e3 b9b7b0 c
      60 v3 cfd6d3 c
      66 m3 e1c9a6 l
      75 m4 e0a070 t:cf6a35
      88.4 n2 9fa9c9 c:7f8ac4
      97 v3 c9c2b3 c
      101 v2 ddcaa8 l`), cerrada),
    frente(-94.37, 1651.92, 'S', fila(0, `
      4.2 v2 e0b088 t:cf8a55
      18.6 a1 a98d72 t:7d6555
      24.2 m3 cbd0cf c
      30 v3 e4d9bd l
      36.6 b1 b9a78c c
      43.2 v2 8f97c4 c:5a63b0
      54.2 v2 e9e7e0 c:dcdcd6
      62 a1 ad977c c:9a9187
      69.2 b1 c9baa0 c:9a9187
      73.4 v2 d1a489 c
      80.4 v2 d9b07c t:c08a4a
      86.2 b1 bfae94 t:8a6a55
      95 m4 e3dcc6 c:cdd0b0
      98.5 b1 d8cfbc c`), cerrada)),
  ...calle('CARO', 'CARO', raika, brasil,
    frente(-65.6, 1048.81, 'N', fila(0, `
      8.2 o4 ab7f69 l
      14.4 v3 e0d5bd l
      20.6 m5 d4b494 l
      34.4 v2 c9ad92 c
      42.6 v2 e8e5dc c:dcdcd6
      56 t1 ad977a
      66 a1 a98a6c t:7d5a48
      71.2 p1 cfc9ba c
      80.6 b1 d9a594 t:b5806a
      87.1 v2 d58a5f t:b5603a`), { postes: [21.2, 57], adoquin: true }),
    frente(-151.62, 1032.7, 'S', fila(0, `
      13 v2 d99a6a t:b5653a
      17.2 t1 b7a68c
      23 b1 c7b08f t:8a5a48
      31.6 t1 a8907a
      37.2 b1 d5cdbd c
      47 v2 e9e6de c:dcdcd6
      51 t1 b0a08c
      59 a1 a98a6c t:7d4a40
      67 a1 b0967c t:8a5a4a
      78.4 t1 a58d72
      87.1 v2 c7b28e c`), { postes: [15, 49, 76], adoquin: true })),
  ...calle('CARO', 'CARO', brasil, tejerina,
    frente(61.14, 1087.41, 'N', fila(0, `
      8 v2 bfc9cb c
      16.4 v2 bfc9cb c
      30 v3 ddd6c6 l
      40.2 m3 e09a4f c:e0e0e4
      46 e3 cfc8b8 c
      52 o3 a9806a c
      58 t1 b5aa98
      63.2 b1 b39a80 t:7a4a45`)
      // Jardín del templo de cubiertas en abanico tras el muro bajo.
      .concat(fila(63.2, `
      85.2 t1 e0d5c0
      93.4 v2 f0efe9 c:efefec
      108.8 v2 c7a37e t:9a7455`)), cerrada),
    frente(-46.05, 1066.22, 'S', fila(0, `
      4.4 b1 d6d0c0 l
      21 v2 c9d3cc c
      29 a1 a98a6c t:7d6a58
      36 b1 c4ab8a t:6d5a4a
      43.6 n1 b9bdb8 c
      45.4 t1 b5aa98
      54 m4 e2a45c l
      62 b1 c9a184 t:9a6048
      70.6 b1 d2ab8c t:a8705a
      73 t1 b7a68c
      83 m4 e58f80 t:d0605a
      94.4 v2 d8d2bf l
      104 v2 df8074 t:cf4a45
      108.8 v2 e6e3da l`), cerrada)),
  ...calle('CARO', 'CARO', tejerina, tarapaca,
    frente(171.81, 1118.48, 'N', fila(0, `
      4 b1 d9d2c4 l
      19.4 m4 dbc6a2 l
      29.6 b1 c2a883 c
      35.6 v4 8f9cc9 c:5f6fb5
      41.6 e4 c8cdca c
      50.4 m4 e2907a t:cf4a35
      58 v2 c9d0ce c
      67 v2 d8cdb2 c
      72 a1 a98a6c t:7d5a50
      79.4 t1 b7a68c
      87 n2 c3cbd2 c
      93 v2 c9b7a0 c
      104.3 t1 a99a86`), cerrada),
    frente(68.36, 1100.55, 'S', fila(0, `
      2 b1 cfc9bd l
      10.4 v2 df8078 t:cf5550
      20 v1 d7d3c7 c
      28.4 t1 b5aa98
      40.4 n1 ddd5bd c:d8d0b5
      48.4 v2 d98a80 t:c06a60
      58.2 b1 b7bbb5 c
      72.4 n2 a9b0d6 c:8a94cc
      80 b1 cbbba0 c
      90 m3 dd6a5a t:c8302a
      100 v2 e6e3da c:dcdcd6
      104.7 b1 cfc9bd l`), cerrada)),
  ...calle('MURGUÍA', 'MURGUÍA', 'ESTACIÓN', raika,
    frente(-376.99, 1669.84, 'N', fila(0, `
      5.6 t1 a99a86
      10.2 v1 e6e1d6 c
      15.2 v2 cdbfa6 c
      21 b1 c0a58c t:7d5a50
      25.8 a1 a98a6c c`), { postes: [], sinFin: true, sinInicio: true, adoquin: true }),
    frente(-332.75, 1681.37, 'N', [...fila(0, `
      10.8 t2 a58d72
      16 b1 cfc3ab t:c0a24a
      21.4 o4 a9806a l`),
      // Costado del edificio de balcones curvos: paño rojo con muro cortina azul.
      c(21.4, 35.1, 14.6, 0xf1e6d3, `=21.4,35.1,14.3,14.65,.2:c8313c #21.4,28.4,3,14.3:b52f3c E24.6,4.2,9.4,4:3f5f8a =22.3,22.6,3.8,13.6,.12:c8313c =26.6,26.9,3.8,13.6,.12:c8313c V31.6,1.6,1.7,4.8:b52f3c^3+3.15!a =21.4,35.1,3.05,3.35,.15:d9ccb4 #21.4,35.1,.1,3:e3d8c2!h C23.4,2.2,2.3:7a3436 C26.8,2.2,2.3:7a3436 C30.4,2.2,2.3:7a3436 C33.4,1.6,2.3:7a3436`, { lad: 1, mc: 0xb52f3c })], { postes: [6.2], sinInicio: true, adoquin: true }),
    frente(-404.61, 1673.6, 'S', fila(0, `
      13 a1 a3896a c:8d7f6c
      24.4 t1 a08567
      38 t1 b0a48f
      46.4 v4 e6e6e0 c:dcdcd6
      55 t1 b7aa95
      66 t1 a99a86
      71.5 t1 a08c72`), { postes: [30, 62], adoquin: true })),
  ...calle('MURGUÍA', 'MURGUÍA', raika, brasil,
    frente(-242.5, 1706.13, 'N', fila(0, `
      7.6 b1 c9b89c c
      12 v3 d6ccb8 l
      27.6 m5 dcaa8c t:9a5230
      39.2 t2 a58d72
      48.4 e5 d8ceb8 l
      51.4 o3 a9806a l
      63 v3 c3cbc8 c
      69 v2 d9837a t:c4504a
      77 m4 d9c493 l
      83 v2 cfd3cc c`), cerrada),
    frente(-325.19, 1694.36, 'S', fila(0, `
      7 m3 dccfb8 t:b59a82
      13.6 v2 b9bfbe c
      22 m4 dd847c t:d0504a
      34.2 p1 b9bdb8 c:7f8488
      46.6 v2 eceae3 c:e4e4de
      57 t1 a99a86
      66 v2 c9ad92 t:a5826a
      73 m4 c98f62 t:9a5f3a
      83 b1 e6dccd c`), cerrada)),
  ...calle('MURGUÍA', 'MURGUÍA', brasil, tejerina,
    frente(-128.23, 1733.07, 'N', fila(0, `
      3.6 v2 e3dccd l
      8.6 m4 d9604a t:cf3520
      19 v3 e6e6e0 c:cfd2d0
      25.2 o3 a9806a c
      30 v2 cfd3d6 c
      34.6 v4 b08468 t:9a6048
      42.2 t1 a58d72
      50.2 v2 c4a698 c
      60.4 t1 a39478
      65 v2 d3d0a4 c
      72.4 v3 8a92b8 c:4f5a9a
      77 m3 d6cbb2 l
      94.6 p2 e3c9be c`), cerrada),
    frente(-223.66, 1724.44, 'S', fila(0, `
      8.4 m4 d8c4a4 l
      14.6 m3 c9c6a9 l
      20 v2 c7ab96 t:9a7a68
      24.6 v2 d3d6c4 l
      32.2 m3 ddd3bd l
      39.4 v2 bcc4c6 c
      47.2 v2 cda593 t:9a6a5a
      57.2 v2 d8d3c4 c
      65.6 v3 a9adac c:7f8486
      79 v2 c3b083 t:8f7f58
      94.1 e5 cfc4ae l`), cerrada)),
  ...calle('MURGUÍA', 'MURGUÍA', tejerina, tarapaca,
    frente(-55.18, 1751.96, 'N', fila(0, `
      16 v2 d59a7a t:c07f58
      24.2 v3 d9a07c t:b06f50
      29 b1 d9685a t:cf4530
      39 v2 dfe1dc c:cfd3d2
      44.2 b1 b08a78 t:7d5a4c
      54.2 v2 d3dad6 c
      59.6 v3 bfc7ca c
      64.8 v2 dcd3bd l`), cerrada),
    frente(-122.35, 1750.93, 'S', fila(0, `
      3.6 v2 b9c1c3 c
      14 a1 b29468 t:7f653a
      24 v2 e9e9e4 c:e4e4de
      32.2 t1 a99a86
      43 m4 dcab7c l
      56.2 v3 d9dde0 c`), cerrada)),
  ...calle('ALDANA', 'ALDANA', 'VÍA FÉRREA', raika,
    frente(-362.12, 1792.36, 'N', fila(0, `
      2.2 t1 a39478
      12.4 v3 d6c8ba l
      16.2 v2 d3d0b8 c
      24 v3 dba58c t:cf8a70
      32.7 m4 bac2c6 l`), cerrada),
    // Chalet de piedra de la esquina y casas de miradores.
    frente(-394.58, 1795.05, 'S', [
      c(0, 7.4, 7.2, 0xb08a70, `#0,7.4,.1,3.4:9f7a64!p V2.4,1.5,1.5,4.2:7a4a2c!s V5.4,1.5,1.5,4.2:7a4a2c!s =0,7.4,3.4,3.7,.2:9a5f4c =0,7.4,6.9,7.2,.4:9a5f4c D2.4,1.4,2.4:7a4a2c!m R5.4,1.6,1.4:7a4a2c`, { r: 't:7d5a48' }),
      ...fila(7.4, `
      16 v2 dbd0b8 l
      19.4 v1 cfc0a4 c
      30.7 m3 e0d4bb c`)], cerrada)),
  ...calle('ALDANA', 'ALDANA', raika, brasil,
    frente(-270.86, 1812.79, 'N', fila(0, `
      8.6 o2 b08a74 l
      15 o3 a9806a t:c07a35
      23.6 v3 dfc684 t:c9a650
      31.2 v2 dcc2ab l
      39.6 v2 b08a80 t:7a5048
      46.2 v2 d9c3aa l
      54 v3 e3e0d6 t:a04a30
      62 v3 e0d5c4 t:a04a30
      68.2 v3 c3cdd0 c
      77.2 m4 dcc99a l
      82.9 v2 d9837a t:c4453f`), cerrada),
    frente(-354.52, 1805.06, 'S', fila(0, `
      3 b1 cbb59a t:a5805a
      8.2 v4 dc7a78 t:c84a4a
      14.4 m4 e6e6e0 l
      21.6 a1 a58468 t:7d5a48
      29.2 v3 d9786a t:c4403a
      36.8 m3 e3e3dc l
      42.2 b1 c9c1ac c
      55.6 t1 b3a894
      60.2 v2 d98078 t:c4504a
      66.4 b1 a8877a t:6d4a45
      72 t1 a99a86
      82.9 v2 efebe0 l`), cerrada)),
  ...calle('ALDANA', 'ALDANA', brasil, tejerina,
    frente(-162.97, 1836.74, 'N', fila(0, `
      11.6 m3 dd8f7c t:cf5545
      17.6 t1 a99a86
      28.4 v2 d6dac9 c
      38.6 v2 c0a08c t:7d5a4c
      47.6 v2 c4a290 t:86564a
      52.4 v1 d3d3c9 l
      60.2 b1 c4b49a c
      64.2 v2 d9b79e c
      67 t1 b5aa98`)
      // Nave deportiva de bóveda azul y blanca.
      .concat(c(67, 86.4, 8.4, 0x3f5fae, `=67,86.4,8.1,8.4,.5:e6e6e2 =67,67.4,.1,8.2,.2:e6e6e2 =73.2,73.6,.1,8.2,.2:e6e6e2 =79.8,80.2,.1,8.2,.2:e6e6e2 =86,86.4,.1,8.2,.2:e6e6e2 F70.3,4.6,1.5,5.6:4b4f55!o F76.7,4.8,1.5,5.6:4b4f55!o F83.1,4.6,1.5,5.6:4b4f55!o #67,86.4,.1,1:2f4a8a G76.7,4,3.4:2f4a8a!d R70.3,3,1.2,1.5 R83.1,3,1.2,1.5`, { r: 'c:5f7fc4' })), cerrada),
    frente(-249.96, 1828.29, 'S', fila(0, `
      5 v1 dfe3e0 c
      12.8 v2 8f9596 c:6a6f74
      16 b1 cfc4ae l
      24.6 v2 d6c4b4 c
      32.2 b1 b9bfbe c
      38.8 v2 d3dade c
      43.2 a1 b0967c t:8d7560
      51.2 v2 cfd1c0 c
      60.2 b1 ab8672 t:6a4038
      66 t1 a08c72
      74.4 b1 c4a27e t:a57a4a`), cerrada)),
]
