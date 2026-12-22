import { cuadra } from '../predios'
import { der, izq } from './lotes'

// La Plata, Presidente Montes y las gradas del borde del cerro. Las aceras van
// en alto sobre la calzada y las bocacalles son escaleras: no se abren al paseo.
const plata = 'LA PLATA', montes = 'PRESIDENTE MONTES', aroma = 'AROMA', rodriguez = 'RODRÍGUEZ', belzu = 'BELZU', leon = 'LEÓN', panoramica = 'AVENIDA PANORÁMICA', soria = 'SORIA GALVARRO'
const cerrada = { sinEje: true }

export const plataNe = [
  ...cuadra(plata, belzu, aroma,
    izq(-789.31, 264.68, `
      9 5.8 P#c6b698 | rc f2.8 v.6,5.2,7.9:1.4x1.1@3.6#4a3a30 w.8:1.5x1.1#4a3a30 p3.4 g6.6:1.6x2#9a3a3a
      15 9.2 L#a8604c | Q f3,5.9 v10.4,13.4:1.9x1.3@3.7 v10.4,13.4:1.9x1.3@6.7 g10.4,13.4:1.9x2.3#8a2f34
      20.2 5.4 A#ab977c | P v16,18.6:1x.9@3.2#4a3a30 q18#3a7a5a
      27.4 5.2 P#c9a26a | rc f2.6 v22.8,25.6:1.9x1@3.2#4a3a30 t22.2:1x2.1#a8772f c25.2:1.9x2.1
      33 4.4 P#d9d6cc | rc f2.4 v28.6,31.4:1.7x1@2.9#4a4038 t28.2:1.8x2#a8772f w32
      48 3 M#a8866c | p36#7a3a34 w41
      62 5.6 L | rc#c3c6c8 *
      74 3.2 A | rt *
      88 5.4 P#d6c8a6 | rv *
      98 3.2 A#b8a488 | rc p90.4 w94
      101.4 3.1 P#2f5a9a | P e99.8:1.4x2.1#e0e2e6
      107 3.2 A#b8a488 | rc p103,105.4
      122 4.6 L#a9745c | rc h108,112,116,120 v109.4,113,117:1.3x1@2.9 p111,115.4,119.6 w113.2,117.4:1x1
      130 3.6 P#9a4038 | rc w124.6:1x1 p127,129.2:1x2.1#33241f
      138.8 4.4 P#8f3a34 | K w132.8:1.2x1@1.2 p135:1.1x2.3#2a2220 p130.6 z.5
      148.4 3.2 A#b39a78 | rt g143.8:2.2x2.1#2f8a6a`, cerrada)),
  ...cuadra(plata, aroma, rodriguez,
    izq(-788.53, 380.09, `
      9.6 4.6 P#a8473f | P#dfdcd4 z.8#b5b0a6 w2.6,6.8:1.2x1.3@1.6#e6e4dc
      16 4.4 P#cbbb8e | p11.4#6a5a40
      26 5.6 P#dedacb | rc f2.7 *
      40 3.2 A | rt *
      54 5.6 L | rc#b0685a *
      67 3.2 P#d2c09a | rc *
      82 5.5 C | rv *
      93 6 P#d8d0c0 | rc#cfd3d6 *
      104.5 9.2 P#d6bf98 | Q f2.9,5.8 i93.2-104.4:.1-2.9#a8482f v95.6,98.6,102:1.4x1.4@3.6#e6e2d8 v95.6,98.6,102:1.4x1.4@6.5#e6e2d8`, cerrada),
    der(-803.21, 279.733, `
      8 5.4 A | rc#a86a58 *
      20 3.2 P#cdbfa4 | rt *
      33 5.6 L | rv *
      45 3.1 A | rc *
      58 5.5 P#d9cdb0 | rc#b0685a *
      70 5.7 C | rv *
      83 3.2 P#c9a088 | rt *
      96 5.8 P#a89a80 | rc f2.9 *
      106 6.2 P#cba65a | Q f3 v98.4,101.4,104.4:1.4x1.3@3.9#e6e4dc w98.6,102:1.3x1.2#e6e4dc e104.6:1.7x2.2#b03034 z.9#c98a7a`, cerrada)),
  ...cuadra(plata, rodriguez, leon,
    izq(-795.09, 521.56, `
      4 3.4 P#dcd9d0 | P q.8#e6e4e0
      12.5 3.4 P#b0a088 | P p6.9:1.2x2#6a4a35 p11#6a4a35
      20.2 2.9 P#d2cab4 | P w15.8:1.8x.9@1.1#4a4038 p18#6a4a35
      30 9.2 C#aba598 | f3.2,6.2#c2bcae o22.8,27:3.4x2.2@3.7 o22.8,27:3.4x2.4@6.6 h20.6,23.6,26.6,29.6 i20.4-29.8:.1-2.6#8f9498
      43 2.6 P#ddd8cc | P p32,34.6:1.1x1.9#5a2f2a
      55.5 2.6 P#e0dcd2 | P p46.2#7a4a30 g50.2,53.4:2.5x1.9#8a2f34
      64.4 2 Z#aab0b4 | > 60.6-64.4:3:5.4:L
      71.4 6.6 L#a8604c | f2.8 v66.4,69.4:2.1x1.4@3.7#dfdcd2 i64.6-71.2:.1-2.7#2f45a0 e66.2,69.4:1.9x2.2#4a332a
      78 2.9 A#b8a488 | g74:1.8x2.1#5a4a44 t76.4:2.4x2.1#a87838
      82 2.8 P#dedacf | P p80.6#6a332c
      87.2 4 P#9fcfc6 | P q86.4#c9d8d4 w84.4:1x.9
      92.4 3.2 P#dfdcd4 | P p88,91.4:1.1x2#5a2f2a
      101 3.2 P#c9dbe6 | P p94.4:1x2#8a5a34 p99.8#5a2f2a
      110 3.6 P#e2e0d8 | P w103.4:1.6x1@1 w108.4:1.5x1@1 i101-110:.6-1.1#4f7fae z.5#33363a
      122.6 3.5 P#dde2e2 | P i111-113.6:.6-2.8#3f86c4 i114-115.4:.8-3#2f5a9a i116.6-121.6:.4-3#3a4a5a i117.6-120.6:.8-1.8#dfe6ea i118-120:2-2.6#c24a3a
      128.6 3.6 P#dfe6da | P i123.4-125.4:.5-3#5fae6a i125.8-127.8:.8-3.1#3a4a44 i124.4-127:1.4-2.2#e8ece4`, cerrada),
    der(-803.521, 391.595, `
      8.4 3.6 P#6fb5a2 | P z.8#3f7a78 p.9,8:1x2#6a2f30 w3.6:1x.9
      18.2 4 P#74bca6 | P z.8#3f7a78 p9.4,12.6:1x2#5a2f2c w15.8:1.1x.9
      21.6 3.1 A#c08a5c | p20#7a4a30
      30.4 3.1 A#ab9070 | rt p24.4 g28.6:2.2x2#7a2f30
      40.6 5.8 P#8abba6 | Q f2.7 v31.8,35.2,38.9:2x1@3.5#5a2f2a p31.6,33.6:1.1x2#7a2f30 w36.4,38.8:1.6x1
      49.4 9.6 P#d6b8b0 | Q f2.8,5.4,8 m45:8x1.5@3.2#6f7a80 m45:8x1.4@5.9#6f7a80 t43.4,46,48.4:1.9x2.3#a8772f p41.6#7a2f30
      58.5 5.5 P#bda98c | P f2.7 v50.8,52.8,55,57:1.3x.9@3.4#5a4a40 w51.2,53,55,57.4:1.1x1.1#5a4a40
      66.6 5.3 P#ad9f88 | P v60,62.6,65:1.1x.9@3.4 p59.8,65#4a3a30 w62.6:1.2x1
      77.8 4.6 P#7a8a68 | rv f2.4 v69.6,72.6,75.2:1.6x.9@2.9#dfe0d8 w69:1.4x.9 p71.4,75.2#6a2f30
      88 2.4 Z#8a7a6a |
      98.5 6 P#b8ab96 | P v90,93.4:1.4x1@3.6#4a3a30 p90,93,96:1.1x2.1#7a2f30 z.9#a59c8c
      107 5.7 P#d6d4cc | P v100.4,103:1.5x1@3.8#4a3a30 p100.8:1.2x1.9#a87838 p106#7a4a30 w103:1.1x.8
      116.5 5.4 P#d6bf94 | rc f2.6 v109.6,113.9:1.5x1.4@3.2#4a3a30 p109.4,111.7,113.9:1x1.9#7a2f34
      127.3 9 C#a89c8a | Q f3.8,6.4 v119,121.8,125:2.2x1.4@4.6#3a4a5a v119,121.8,125:2.2x1.3@7.1#3a4a5a g118.6:2.7x2.3#7a2f34 z2.6#9a9284
      135.7 4.2 P#4f7fa0 | i129-131:.6-3.2#c9b48c i132-134:1-3.4#8fb0c0 > 127.6-133:4:9:C#a89a7a f3,6 v129.4,131.6:1.4x1.2@6.6`, cerrada)),
  // Rodríguez y León son aquí escaleras: medianeras vistas del satélite.
  ...cuadra(rodriguez, montes, plata,
    izq(-803.823, 380.156, `
      12 5.6 L | rv *
      26 3.1 A | rt *
      39.5 5.6 P#d2c09a | rc#b0685a *`, cerrada),
    der(-835.573, 392.62, `
      9 6.4 C#a89a7a | rv *
      24 5.6 L | rc#c3c6c8 *
      40 3.1 A | rt *`, cerrada)),
  ...cuadra(leon, montes, plata,
    izq(-808.664, 523.344, `
      14 3.2 A | rt *
      27 5.5 L | rv *
      36.9 4 P#74bca6 | P z.8#3f7a78 *`, cerrada)),
  ...cuadra(montes, rodriguez, leon,
    izq(-841.63, 523.401, `
      14 5.6 L | rc#b9b4aa *
      26 3.1 A | rt *
      41 5.7 C | rv *
      55 3.2 P#d8c4a0 | rc *
      70 5.8 L | rc#a86a58 *
      82 2.4 M | g76:2.8x2.2
      96 5.5 P#cfd2cf | rc#cfd3d6 *
      110 3.1 A | rt *
      124 5.6 L | rv *
      136.5 5.6 P#d6c08a | rc#b0685a *`, cerrada),
    der(-847.89, 392.823, `
      13 5.6 C | rv *
      27 3.1 A | rt *
      42 5.7 L | rc#c3c6c8 *
      55 5.4 P#c9a088 | rv *
      69 3.2 P#d2c09a | rc *
      82 5.6 L | rv *
      96 2.4 T | p88
      110 5.6 P#d9d2c0 | rc#b0685a *
      130.4 5.7 L | rv *`, cerrada)),
  ...cuadra(montes, aroma, rodriguez,
    izq(-835.323, 381.163, `
      13 5.5 P#d6c8a6 | rv *
      27 3.2 A | rt *
      40 5.6 L | rc#c3c6c8 *
      50.3 3.1 P#c9b08a | rc *`, cerrada),
    izq(-835.581, 336.671, `
      11 3.6 P#dddad2 | rt#a5705a z.5#a8503e
      24 5.4 L#a8604c | rc *
      38 3.2 A | rt *
      51.7 5.5 C | rv *`, cerrada)),
  // Presidente Montes al sur de León y la avenida que rodea el cerro.
  ...cuadra(montes, leon, 'CARO',
    izq(-859.051, 589.345, `
      15 5.6 L#a8604c | rv *
      30 3.2 A | rt *
      44 5.6 P#cf8a5a | rc *
      58.6 5.8 C | rv *`, cerrada)),
  ...cuadra(rodriguez, panoramica, montes,
    der(-887.897, 395.234, `
      12 3.1 A | rt *
      27 5.5 L | rv *
      43.4 3.2 P#c9b08a | rc *`, cerrada)),
  ...cuadra(leon, panoramica, montes,
    izq(-853.921, 523.042, `
      14 2.6 M |
      29.7 5.5 L | rv *`, cerrada)),
  ...cuadra(panoramica, rodriguez, leon,
    izq(-882.665, 523.062, `
      7 2.5 M#a8705a | p3.8#8a3a34
      15 1.6 M#a59478 |`, cerrada),
    izq(-877.403, 510.547, `
      12 2.4 T |
      20 3 A | p16
      29.8 3.3 C#a89a80 |
      35.3 2.5 M#a8705a |`, cerrada),
    izq(-872.007, 475.676, `
      5.4 3 P#a8473f | p4.4#8a5a34
      12.6 4.2 P#c6b27e | P f2.4 v7.6,10.4,11.8:1x.8@2.9#4a3a30 w7.4,11:1x.9 p9.4#7a3a34
      18.7 2.4 P#a8503e | rc#8a3a34`, cerrada),
    izq(-872.838, 456.234, `
      9 10.8 L#a8705a | Q f3,5.6,8.2 v2.2,6.4:3x1.3@3.7#e6e2d8 v2.2,6.4:3x1.3@6.3#e6e2d8 v2.2,6.4:3x1.3@8.9#e6e2d8 c2:2.2x2.2 p6.4#7a3034
      18.8 3 A#b39a78 | rc p11.4,16.6#5a332a w13.6:1x.8
      26 1.9 T |
      32.8 1.9 M#a8705a |`, cerrada),
    izq(-885, 426.553, `
      12 2.1 T |
      21.4 2.9 C#a89a80 | rc w15:1.2x.9 p20.6#5a332a
      27 2.3 U#b3aca2 | z.4#a59a8a
      30 2.6 M#a8705a | p28.8#8a3a34`, cerrada)),
]
