// Tejerina y Tarapacá, sin recorrido fotográfico propio. Los lotes salen del
// satélite; las casas próximas a cada cruce, de las vistas oblicuas de 2015
// desde Ejército, Ayacucho, Junín, Adolfo Mier y Bolívar. El resto es sobrio.
import { c, calle, cerrada, frente } from './notacion'
import { fila } from './sobrias'

const obra = { lad: 1 }
export const tejerina = [
  ...calle('TEJERINA', 'TEJERINA', 'MONTESINOS', 'CARO',
    frente(71.32, 1090.37, 'E', fila(0, `
      6.6 v2 ebe9e2 c:e4e4de
      11.6 o5 a9806a l
      26 t1 b5aa98
      37.6 b1 c9ba9e c
      43 v2 cfd3c9 c
      59.2 v4 c3c9c6 c
      78.6 n1 cbb99a c:c9b79a
      86 m5 c79a72 l
      94.2 t1 b0a48f
      109 b1 bfb29a c
      123 t2 a99a86
      132.9 m4 dbc6a2 l`), cerrada),
    frente(95.93, 959.33, 'O', fila(0, `
      12.2 a1 a98d6c t:7f5f35
      20 v2 b5bbc4 c
      24.2 t1 a99a86
      39 a1 a08468 t:6b4a3a
      43.4 t1 b5a58c
      58 b1 d9a585 t:b0633a
      73.2 m3 d69a78 t:b0633a
      84.4 v2 cfccc0 c
      95.2 o4 a07865 l
      101 v2 d9808a t:c85560
      104.6 v2 ebe9e2 c
      114.4 b1 b9bdb8 c
      127 b1 b89a72 t:8f6f45
      132.7 t1 a99a86`), cerrada)),
  ...calle('TEJERINA', 'TEJERINA', 'CARO', 'AV. DEL EJÉRCITO',
    frente(59.31, 1129.68, 'E', [...fila(0, `
      5.2 v2 ebe9e2 c
      9.6 b1 d6bf72 c
      15 v2 bfcac4 c
      20 v1 a3a9ad c
      23.6 b1 b59a82 l`),
      // Pinturas en la esquina de vidrieras corridas.
      c(23.6, 30.5, 10.4, 0xf0efeb, `#23.6,24.8,.1,10.4:a5492f F27.8,5,2.6,3.9:8f9698!x F27.8,5,2.6,7.4:8f9698!x =24.8,30.5,3.1,3.7,.3:e3e2dd =24.8,30.5,6.7,7.2,.3:e3e2dd =25.4,30.2,2.6,3.6,.35:2a4f8a T26.6,2.8,2.5!f T29.2,1.8,2.5!f %25,28,1.2!b`, obra)], cerrada),
    frente(58.18, 1097.59, 'O', [...fila(0, `
      9.4 b1 c98f78 t:a55a45`),
      c(9.4, 20.4, 15.4, 0xd9d6ca, `U9.8,13.2,3.3,15.2,.7:d9d6ca U14,17.2,3.3,15.2,.7:d9d6ca F11.5,2.6,1.5,4.2:3f5f9a^4+2.9!e F15.6,2.4,1.5,4.2:3f5f9a^4+2.9!e =9.8,13.2,3.5,4,0.08:3a5fa5^4+2.9 =14,17.2,3.5,4,0.08:3a5fa5^4+2.9 B18.8,1.8,2.1,3.4:5b4a40^4+2.9 =13.3,13.9,3.3,15.2,.2:3a5fa5 G11.8,3,2.6 C15.4,2.6,2.5 D18.6,1.2,2.3`, obra),
      ...fila(20.4, `
      25 t1 b0a48f
      31 v2 bfc9cb c`)], cerrada)),
  ...calle('TEJERINA', 'TEJERINA', 'AV. DEL EJÉRCITO', 'AYACUCHO',
    frente(14.32, 1286.36, 'E', [...fila(0, `
      11.4 p1 e3ded2 t:b5693a`),
      // Bloque de siete plantas de balcones corridos coral.
      c(11.4, 35.4, 22, 0xe4e0d5, `=11.4,35.4,3.1,3.4,1:d98a78 =11.4,35.4,3.4,4.2,.95:e4e0d5^6+2.8 =11.4,35.4,4.2,4.35,1:d9705a^6+2.8 F13.6,2.8,1.4,4.4:5b4a40*6+3.9^6+2.8!v =11.4,11.7,3.4,20.8,1:d9705a =19.4,19.7,3.4,20.8,1:d9705a =27.4,27.7,3.4,20.8,1:d9705a =35.1,35.4,3.4,20.8,1:d9705a =11.4,35.4,20.3,20.6,1.05:d9705a C14,2.6,2.6 T17.6,2.8,2.6!a G22,3.4,2.7 D25.8,1.8,2.5:4b4038!m C29,2.6,2.6 T32.8,2.8,2.6!f`, obra),
      ...fila(35.4, `
      40.6 t1 c0b29a
      48.2 m4 c3d09a l
      59 v2 d6cdbd l
      69.6 o4 a07865 l
      79 o3 b08a74 l
      87 m4 dd857c t:d8706c
      95 b1 b5a58c c
      104 v2 b9c1b9 c
      111 v3 cfd3d6 c
      118 m3 d9705a t:c84030
      124.4 o4 a9806a l`),
      // Fantasías de la esquina de Ayacucho, celeste con los altos en obra.
      c(124.4, 134.9, 10.6, 0xe6dfc8, `#124.4,134.9,3.5,7.2:cfcaa8 #124.4,134.9,7.6,10.4:4f7f9f =124.4,134.9,3.2,3.6,.4:3f8fc0 =124.4,134.9,7.2,7.6,.25:3f8fc0 =124.4,134.9,10.3,10.6,.25:3f8fc0 F127,3.6,2.4,4.2:cfcaa8!v F131.8,3.6,2.4,4.2:9fc0d0!v C126.6,2.4,2.6:2f3f5f T130,2.6,2.6!t C133.2,2.2,2.6:2f3f5f =124.4,134.9,.9,1,.03:3a4a5a =124.4,134.9,1.8,1.9,.03:3a4a5a ~128,134.6,3.2,.9:8f9f3f`, obra)], cerrada),
    frente(41.33, 1154.28, 'O', [...fila(0, `
      7 p1 b9ac92 c`),
      // Miradores verdes de cuatro plantas.
      c(7, 19.4, 13, 0x9db49c, `U7.4,10.6,3.3,12.8,.7 U11.6,14.8,3.3,12.8,.7 U15.8,19,3.3,12.8,.7 F9,2.4,1.7,4.1:5f7f8f*3+4.2^3+3.1!e =7,19.4,3.1,3.4,0.05:86a086 =7,19.4,6.2,6.5,0.06:86a086^2+3.1 C9,2.6,2.6 T13.2,2.8,2.6!f G17.2,2.8,2.6`, obra),
      ...fila(19.4, `
      30.4 p1 c0a890 c
      39 v2 dfdcd2 c
      49 o3 a9806a l
      56.4 v2 cfd0c0 c
      67.8 v2 b3bcc0 c
      71.4 v2 e9e9e4 c
      82 o4 a07865 l
      94 m3 e0955a t:d8702a
      107 b1 b39c80 c
      117.4 p1 c3bba8 c
      134 p1 cfc0aa t:b8606a`)], cerrada)),
  ...calle('TEJERINA', 'TEJERINA', 'AYACUCHO', 'JUNÍN',
    frente(-10.3, 1371.29, 'E', fila(0, `
      3.6 p1 cfc4ae c
      12 v2 d98a98 c
      22 v3 a9a79c c
      28.8 p1 c9b89a c
      37.6 e5 e6e6e0 c
      47 m5 c79a55 c
      56.4 v2 c4706a t:b85a5a
      77.8 v5 b0a594 l`), cerrada),
    frente(1.31, 1293.19, 'O', [...fila(0, `
      9.4 v2 cfcabb l
      18.6 a1 b39c7c t:86604a
      29 v2 c9ccc0 c
      33.4 b1 b9a78c c
      38 o3 a9806a l
      54.4 p1 b09470 t:7a5040
      59 t1 a99a86
      66 p1 c7b698 c`),
      // Ladrillo barnizado y ocre en la esquina de Ayacucho.
      c(66, 78.1, 12.8, 0xd9a64f, `U66.3,71.6,3.4,12.6,.6:d9a64f U72.6,77.8,3.4,12.6,.6:d9a64f #66.3,71.6,3.5,4.4:dccc9c!l #72.6,77.8,3.5,4.4:dccc9c!l #66.3,71.6,6.3,7.4:dccc9c!l #72.6,77.8,6.3,7.4:dccc9c!l #66.3,71.6,9.3,10.4:dccc9c!l #72.6,77.8,9.3,10.4:dccc9c!l F68.9,3.6,1.7,4.5:5b4032^3+3!v F75.2,3.6,1.7,4.5:5b4032^3+3!v #66,78.1,.1,3.1:b5653f T68.6,2.8,2.6!r T72.6,2.8,2.6!r C76.2,2.6,2.6 ~70.8,77.6,2.9,1:e4e2da %71,77.4,1.7!r`, obra)], cerrada)),
  ...calle('TEJERINA', 'TEJERINA', 'JUNÍN', 'ADOLFO MIER',
    frente(-28.04, 1434.09, 'E', fila(0, `
      7.4 p1 c3a164 t:8a5a48
      19 p1 b59a6c t:a07a68
      30.4 a1 a98d6c c
      38 a1 b09470 t:8a5a48
      47 v2 b5a78e c
      54.5 v3 a79c88 c:4f5fa5`), cerrada),
    frente(-23.39, 1378.49, 'O', [...fila(0, `
      11.6 v2 b3b1ab c
      20.4 o5 a9806a l`),
      c(20.4, 30.2, 16, 0x9b9a98, `#20.4,21.8,3.2,15.8:c2353c #28.8,30.2,3.2,15.8:c2353c F25.3,5.8,1.5,4.2:4a4a50^4+2.95!v =21.8,28.8,3.4,4,.5:c2353c^4+2.95 =20.4,30.2,3.05,3.35,.4:d6d1c6 C22.4,2.6,2.6 T25.6,2.8,2.6!a C28.6,2.2,2.6`, obra),
      c(30.2, 41.4, 10, 0xc9502f, `U30.6,41,3.4,9.8,.8:c9502f F35.8,8.6,1.7,4.4:3a3434!o F35.8,8.6,1.7,7.5:3a3434!o =30.2,41.4,3.1,3.4,.85:a8402a C32.4,2.6,2.6 T36,3,2.6!a C39.4,2.6,2.6 ~31,40.6,3,1:cfa85a`, obra),
      c(41.4, 54.5, 13.2, 0xb7cdb7, `#46.4,49,3.3,13:eceeea V43.6,1.5,1.5,4.3:7f8f86^3+3.1!s V47.7,1.1,1.5,4.3:7f8f86^3+3.1!s V51.6,2,1.5,4.3:7f8f86^3+3.1!s =41.4,54.5,3.1,3.4,.45:9fb79f =41.4,54.5,12.9,13.2,.3:eceeea T44,2.8,2.6!a T48.4,2.8,2.6!u C52.4,2.6,2.6 ~42,54,3,1:4f5fa5`, obra)], cerrada)),
  ...calle('TEJERINA', 'TEJERINA', 'ADOLFO MIER', 'BOLÍVAR',
    frente(-40.89, 1440.51, 'O', [...fila(0, `
      10 o4 b57a5a c:c9a45a
      18.4 v2 d98078 t:c85050
      27.4 o4 a07865 l
      42 v3 d3d3c6 l
      54.6 v3 bfc6c4 c
      64.8 v2 c3b295 l
      74 v2 d3cab8 t:c0605a
      81 v2 c9b48f t:c97a4a`),
      // Tres plantas de ladrillo y fajas crema en la esquina de Mier.
      c(81, 92.3, 10.2, 0xe3cf9f, `U81.4,92,3.4,10,.7:e3cf9f #81.4,92,3.5,4.6:dccaa0!l #81.4,92,6.6,7.7:dccaa0!l F86.7,9.4,1.7,4.7:3a3434!o F86.7,9.4,1.7,7.8:3a3434!o =81,92.3,3.1,3.4,.75:e3cf9f =81,92.3,9.9,10.2,.85:e3cf9f T83.4,3,2.6!a T87.2,3,2.6!a C90.6,2.4,2.6 ~81.6,91.6,3,1:c9a86a %81.6,91,1!b`, obra)], cerrada)),
  ...calle('TEJERINA', 'TEJERINA', 'BOLÍVAR', 'SUCRE',
    frente(-91.32, 1641.77, 'E', [
      // Torre de fajas blancas y vidrio verde con la residencial.
      c(0, 19.6, 27.4, 0xeceeed, `F13.4,11.4,1.7,5:3f5f6a^7+3!e =7.4,19.6,3.4,4.7,.25:eceeed =7.4,19.6,6.7,8,.12:eceeed^6+3 E3.7,7,22.6,4.2:8fb0a0 #0,7.4,26.8,27.4:c9d0cc =7.3,7.5,4.2,27.2,.2:9aa5a5 =.4,7,3.1,4.1,.35:2f7f8f =0,19.6,2.9,3.1,.4:b9b4a5 C2.6,2.8,2.6:6d5a45 C6.4,2.8,2.6:6d5a45 D9.6,1.4,2.5:3a4550!m C12.6,2.8,2.6:6d5a45 C16.8,2.8,2.6:6d5a45 ~0,19,2.95,.9:c9a83a`, { lad: 1, t: [['RESIDENCIAL', .6, 6.8, 3.2, 4, null, 0xf0e6d0, { d: .38 }]] }),
      ...fila(19.6, `
      32.4 p1 c0b79f c
      38.2 v4 b59a82 l
      48.4 t2 a58d72
      57.4 v2 cfcfc4 c
      70 p1 d9cdb8 c
      78 v3 a9a5a2 c
      82 b1 b59a82 l
      87.6 v2 d9706a t:cf5550
      96 v2 b5b5bf c
      102.4 v2 cdd0b8 c
      106.1 v1 dcd6c8 l`)], cerrada),
    frente(-69, 1537.68, 'O', [...fila(0, `
      8.2 v2 d6d2c4 l
      12 t1 a99a86
      20.2 v2 cfd0c6 c
      32 o4 a07865 l
      38.4 v3 d0c4bc t:b5504a
      43 b1 b59a82 l
      50.4 v2 bfc6c4 c
      57 v3 d9808a t:cf6570
      72 o5 a9806a c
      81.4 v2 a3a08f c
      85 p1 c9b89a l`),
      // Residencial de cinco plantas con ventanas corridas.
      c(85, 106.2, 16.6, 0xd9d6c8, `F95.6,20.2,1.5,4.6:55606a^4+3!v =85,106.2,3.2,4.4,.4:d9d6c8^4+3 =85,106.2,4.35,4.5,.45:8f9f8f^4+3 =85,106.2,15.4,16.6,.4:d9d6c8 =85,106.2,3,3.2,.5:8f9f8f T87.4,3,2.6!a T91.6,3,2.6!a D94.8,1.8,2.5:3a4550!m T98,3,2.6!a C101.6,2.8,2.6 C104.6,2.4,2.6 ~86,105.4,3,1.1:b9a83a`, { lad: 1, t: [['>RESIDENCIAL', 97, 5.4, 9.4, 0x2a3f7a, 0xf2f2ec]] })], cerrada)),
  ...calle('TEJERINA', 'TEJERINA', 'SUCRE', 'MURGUÍA',
    frente(-117.97, 1735.74, 'E', fila(0, `
      3 b1 cfc4ae l
      14.2 m4 e0dcc4 c:cdd0b0
      21.4 o4 a9806a l
      29.2 v3 bfc6c4 c
      35.6 v2 d08560 t:b05a35
      41 b1 b59a82 t:7d5a48
      48.4 v3 d9d6b0 l
      57.6 v4 c3c9cc c
      62 o4 a07865 l
      72 t1 a99a86
      77 b1 cfd0c6 c
      87.1 v2 d59a7a t:c07f58`), cerrada),
    frente(-104.54, 1648.92, 'O', fila(0, `
      6.6 o3 a07865 l
      14.8 v2 c9baa0 c
      25.2 a1 b59a82 t:8a6555
      31.2 v3 a9aeb0 c
      39.6 o4 a9806a l
      47.8 m4 cbb79a l
      53.4 v3 e3e3de c
      58.2 v2 b39c86 l
      77 e5 cfa59a l
      87.4 p2 c9bda5 c`), cerrada)),
  ...calle('TEJERINA', 'TEJERINA', 'MURGUÍA', 'ALDANA',
    frente(-144.3, 1825.27, 'E', fila(0, `
      6 v3 d9dde0 c
      16.2 o4 a07865 l
      19 v2 cfd3d6 c
      32 m5 b59a82 l
      42 v2 c9cdd0 c
      47 v2 d9685a t:cf4a40
      52.4 t1 a99a86
      63.4 a1 a08468 t:6b4535
      77.5 b1 b59a82 t:5f4038`), cerrada),
    frente(-132.61, 1748.26, 'O', [
      // Costado de la nave deportiva de bóveda azul y blanca.
      c(0, 28.4, 7.4, 0x3f5fae, `=0,28.4,7.1,7.4,.5:e6e6e2 =0,.4,.1,7.2,.2:e6e6e2*7+4.66 F2.5,3,1.3,5:4b4f55*6+4.66!o #0,28.4,.1,1:2f4a8a D9.6,2.2,2.6:2f4a8a D23.6,2.2,2.6:2f4a8a`, { r: 'c:5f7fc4' }),
      ...fila(28.4, `
      34.4 o3 a9806a l
      44 t1 a99a86
      59.4 a1 a98d6c t:8a6540
      66 t1 b0a48f
      71 v2 e3e6e8 c
      79 o4 a07865 l
      89 m4 d8c4a4 l`)], cerrada)),
  ...calle('TARAPACÁ', 'TARAPACA', 'AV. DEL EJÉRCITO', 'AYACUCHO',
    frente(147.67, 1213.14, 'O', [
      c(0, 14, 6.8, 0xdcd8cc, `=0,14,6.6,6.85,.2:b5ab98 V3,1.5,1.1,4.5 V7.2,1.5,1.1,4.5 V11.4,1.5,1.1,4.5 #0,14,.1,3:2f4fae T2.6,2.8,2.5!b P5.4,1,2.3:2f8f9f C8.6,2.8,2.5 T12,2.6,2.5!a ~6.6,13.6,3,.9:c9b06a %.8,5,1.3!b`, { r: 'c' }),
      c(14, 23.6, 6.9, 0xcfc4ae, `=14,23.6,6.65,6.9,.9:9a8f7a =14,23.6,3.1,3.3,1:cfc4ae =14,23.6,3.3,4.2,1:9f6f52 V16.4,1.4,1.5,4.3 D19,1.1,2.2,3.3:5b4032 V21.6,1.4,1.5,4.3 C16.4,2.6,2.5 D19.4,1.2,2.3:5b4032 C22,2.2,2.5`),
      ...fila(23.6, `
      37 v2 c7ab62 c
      47 b1 b59a72 t:8a5a45
      53.4 v2 ebe9e2 c
      62.4 b1 bd9468 t:8a5a45
      71 o4 a07865 l
      80 o3 a9806a l
      93 v3 d99a5f t:d08a45
      98.6 v2 d6d2c4 c`),
      // Adobe alto de la esquina de Ejército.
      c(98.6, 111, 6.4, 0x9f8262, `=98.6,111,6.2,6.45,.35:7f6a50 #98.6,111,.6,6.1:927555!d #98.6,111,.1,.6:8d8272!p P101,1.1,2.4:5b4032 V104.4,1.1,1.2,1.9!g C108,2.6,2.6:2f5f9f`, { r: 'c:6d5f50' })], cerrada)),
  ...calle('TARAPACÁ', 'TARAPACA', 'AYACUCHO', 'JUNÍN',
    frente(112.4, 1329.54, 'O', [
      // Almacén ocre de Junín.
      c(0, 20, 5.8, 0xc48f45, `=0,20,5.55,5.8,.25:a5703a #0,20,.1,3.4:b5622f =0,20,3.4,3.55,.1:a5703a T2.4,2.8,2.6!a C6,2.6,2.6 T9.6,2.8,2.6!u T13.4,2.8,2.6!a C17,2.6,2.6 ~.4,7,3.1,1.1:d98a55 ~8,15,3.1,1:3f9f7a %.6,4,1!b %8.2,15,1!b`, { r: 't:8a5a45' }),
      ...fila(20, `
      25.4 v2 c98a72 t:a5604a
      32.6 h5 a07865 l
      47 a1 b09470 t:8f6f55
      55 o3 c97a50 l`),
      c(55, 75.1, 6.6, 0xa98d6a, `=55,75.1,6.35,6.6,.2:8a7050 #55,75.1,.1,.6:8d8272!p G58,3,2.7:6b4a38 T62.6,2.8,2.6!a C66.6,2.8,2.6:6b4a38 T71,3,2.6!a ~61,73.4,3,1.2:4f7fb5 %61,73,1.2!b`, { r: 'c' })], cerrada)),
  ...calle('TARAPACÁ', 'TARAPACA', 'JUNÍN', 'ADOLFO MIER',
    frente(86.87, 1411.45, 'O', [
      // Vidrio oscuro entre costillas blancas y verdes, en la esquina de Mier.
      c(0, 11.4, 10.4, 0xe9ebe4, `#0,11.4,3.3,4.2:3f7a5f E4,2,4.6,5:2a2f33 E6.6,2,4.6,5:2a2f33 E9.2,2,4.6,5:2a2f33 =2.8,3,4.2,10.2,.3:e9ebe4 =5.2,5.4,4.2,10.2,.3:e9ebe4 =7.8,8,4.2,10.2,.3:e9ebe4 =10.3,10.5,4.2,10.2,.3:e9ebe4 V1.4,1.4,1.5,6.4 #0,11.4,.1,3.2:c3d0b8!a C2.6,3,2.6:3f5f4a C7,3,2.6:3f5f4a C10,1.8,2.6:3f5f4a ~.4,11,3.1,1.2:2f6fae`, obra),
      ...fila(11.4, `
      20 o5 a9806a l
      27.6 v2 b9bdb0 c
      33.4 v3 d3d6d8 c
      43 m6 c9a58a l
      54.6 h3 a9a298 l`)], cerrada)),
  ...calle('TARAPACÁ', 'TARAPACA', 'BOLÍVAR', 'SUCRE',
    frente(39.2, 1571.91, 'O', [...fila(0, `
      6 v2 d99a72 t:c0703a
      15 t1 a58d72
      22.4 v2 aeb6bc c
      27 v3 e0ddd0 l
      40 o3 a07865 l
      46.4 v3 d6d6b8 c
      57 v2 b59a8a t:7a4a42
      64 o4 a9806a l
      72 v2 c9993f l`),
      // Altos amarillos con espejos verdes sobre la planta baja crema.
      c(72, 89.2, 7.6, 0xd9a83a, `=72,89.2,7.3,7.6,.4:c9952f F75,3.4,2,4.3:2f8f7a!e F79.6,3.4,2,4.3:2f8f7a!e F84.2,3.4,2,4.3:2f8f7a!e V87.8,1.6,2,4.3:2f8f7a!e =72,89.2,3.2,3.7,.4:d9a83a #72,89.2,.1,3.2:e3d8b8 T74.4,2.8,2.6!a D77.6,1.2,2.4:4b4038 T80.8,3,2.6!a C84.8,2.8,2.6 C87.8,1.8,2.6 ~73,82.6,3,1:e4e2da`, { r: 't:a5703a' })], cerrada)),
]
