// Mier, Caro, Montesinos y Herrera de Raika Bakovic hacia la 6 de Agosto, y el
// callejón de la vía. Sólo hay fotografías desde los cruces: de ellas salen los
// volúmenes que se distinguen a lo lejos; el lote y la cubierta, del satélite, y
// los vanos restantes son conjetura (ver fuentes-sureste.md).
import { c, calle, casetas, cerrada, frente, tapia } from './notacion'
import { fila } from './sobrias'

const gris = '8d9294', mitad = (conservar, extras) => ({ ...cerrada, retorno: 'inicio', conservar, ...extras })
const agosto = '6 DE AGOSTO', raika = 'RAIKA BAKOVIC'

export const agostoFondo = [
  ...calle('ADOLFO MIER', 'ADOLFO MIER', agosto, raika,
    frente(-250.93, 1362.45, 'E', [
      ...fila(49.8, `
        53 o3 b5a08c
        62 p1 c9bda6 c
        71 v2 d9d4c8 c
        81 n1 b0a596 c:8a7f76`),
      ...fila(81, `
        88.4 o3 b08468
        95.4 v2 c9a58c l:c8574a
        98.72 o2 aaa59b`),
    ], mitad(4)),
    frente(-349.16, 1344.25, 'O', [
      // Casetas de calamina de la feria delante de pretiles blancos.
      c(.9, 11.3, 3.8, 0xe9e7e0, `=.9,11.3,3.6,3.8,.2:d6d2c6 ${casetas(.9, 11.3, 'cbzca', gris, 2.6)} ~3,7.4,2.55,1.1:c4c8c8!r %5,7,1.4!r`, { r: 'c' }),
      c(11.3, 19.6, 4.2, 0xf0eee8, `=11.3,15.8,4,4.25,.2:dcd8cc =15.8,19.6,3.8,4,.2:dcd8cc ${casetas(11.3, 19.6, 'claf', gris, 2.6)} ~13.4,18.6,2.55,1.1:c4c8c8!r %13.6,16,1.7!r`, { r: 'c' }),
      // Casa de adobe revocada de cinco ventanas altas.
      c(19.6, 31, 6.1, 0xcfc4b2, `=19.6,31,5.95,6.15,.3:8a6a52 #19.7,30.9,2.8,5.8:c6baa6!d V21,.8,1.2,3.5:4a4038 V23.2,.8,1.2,3.5:4a4038 V25.4,.8,1.2,3.5:4a4038 V27.6,.8,1.2,3.5:4a4038 V29.8,.8,1.2,3.5:4a4038 ${casetas(19.6, 31, 'trrcr', gris, 2.6)} ~20,25.4,2.55,1.1:e4e2da!p ~26,30.6,2.55,1.1:c4c8c8!r %20.4,24,1.7!r`, { r: 'c:8a6a52' }),
      c(31, 40.6, 7.6, 0xc99a8c, `U31.2,35.6,2.9,7.4,.6:c99a8c U36,40.4,2.9,7.4,.6:c99a8c =31,40.6,7.4,7.65,.7:8a6a58 F33.4,3.8,1.5,3.4:b9bcb4!v F38.2,3.8,1.5,3.4:b9bcb4!v F33.4,3.8,1.4,5.6:b9bcb4!v F38.2,3.8,1.4,5.6:b9bcb4!v ${casetas(31, 40.6, 'rzcr', gris, 2.6)} ~31.4,39.8,2.55,1.1:d6d2c8!p`, { lad: 1 }),
      c(40.6, 49.8, 10.2, 0xb5714f, `L40.6,49.8,2.8,10.1,3,2!n U40.8,45,5.4,7.9,.6!l =40.6,49.8,10,10.25,.2:b1aa9c F42.9,3.6,1.4,3.5:b9bcb4!v F47.4,3.2,1.4,3.5:7a6a5a!v F42.9,3.6,1.4,6.1:b9bcb4!v F47.4,3.2,1.4,6.1:7a6a5a!v V47.4,1.6,1.3,8.5:5a4a40!v ${casetas(40.6, 49.8, 'crtc', gris, 2.6)} ~41,49.4,2.55,1:c4c8c8!r`, { lad: 1 }),
    ], mitad(4))),
  ...calle('CARO', 'CARO', agosto, raika,
    frente(-158.78, 1019.31, 'E', [
      // Caserón de adobe y ladrillo de dos plantas y altillo.
      c(50.99, 68.6, 9.6, 0xb08d68, `=50.99,68.6,9.35,9.6,.25:8a6a4a #51.1,68.5,.7,9.2:a5835f!d =50.99,68.6,4.3,4.5,.12:c4a27c V53.4,1.1,1.7,5.6:4a3a30 V57.2,1.1,1.7,5.6:4a3a30 V61,1.1,1.7,5.6:4a3a30 V64.8,1.1,1.7,5.6:4a3a30 V67.4,.9,1.7,5.6:4a3a30 V55.2,1.3,1.8,1.4:4a3a30!g D59,1.4,2.8:5b4032!m V62.8,1.3,1.8,1.4:4a3a30!g G66.4,2.6,2.8:5a4a40 #50.99,68.6,.1,.7:8d8272!p W52,66,12.4,-4,-12!l`, { r: 'c:7a5a4a', lad: 1 }),
      // Torre angosta de vidrio oscuro.
      c(68.6, 75.4, 14.2, 0x7f8a90, `E72,6,10.2,3.6:3f5566 =68.6,69,.1,14.1,.25:5f6a70 =75,75.4,.1,14.1,.25:5f6a70 =68.6,75.4,13.9,14.2,.35:5f6a70 =68.6,75.4,3.2,3.5,.35:5f6a70 C70.8,2.8,2.7 D73.7,1.3,2.6:3a4046`, { lad: 1 }),
      ...fila(75.4, `
        83.4 v2 e2ddd2 l
        93 b1 c9b496 c
        101.08 v2 d6c9b0 c`),
    ], mitad(4)),
    frente(-258.56, 998.82, 'O', fila(.9, `
      18.2 n1 b5a894 c:9a8f86
      22.4 b1 a88f72 c:6b5648
      31 b1 b39a80 c:6b5a50
      43.2 v2 d9a578 t:a5663f
      47 p1 c4b9a4 c
      50.8 o2 b08468`), mitad(4))),
  ...calle('MONTESINOS', 'MONTESINOS', agosto, raika,
    frente(-117.46, 887.58, 'E', [
      ...fila(48.97, `
        53.4 a1 b59f80 c:9a8f7f`),
      // Casas de hastial a la calle, como las de la acera de la avenida.
      c(53.4, 59, 3.5, 0xb9aa94, `Y53.4,59,3.4,5.8,.06:b9aa94 Y53.2,59.2,3.35,6,.02:8d8a84 V55,.9,1.3,1.2:4b4038 P57.2,1,2.2:5b4032 #53.4,59,.1,.6:8d8478!p`, { r: 'c:9a978f' }),
      // Ladrillo de cuatro plantas con el tanque en la azotea.
      c(59, 71.4, 11.8, 0xb5714f, `L59,71.4,3.2,11.7,3,3!n U59.2,65,3.4,11.6,.6!l F62.1,4.6,1.5,4.3:8a8f8a^3+2.8!v F68.2,2.2,1.4,4.3:8a8f8a^3+2.8!v =59.2,65,5.9,6.2,0.05:b1aa9c^2+2.8 =59,71.4,3,3.3,.3:b1aa9c #59,71.4,.1,3:c4b7a0 G61.4,3,2.6:6b4a38!i D64.6,1.2,2.4:5b4032 C68,3,2.6 X59,71.4,11.8,3 Q67,.6,1.4`, { lad: 1 }),
      c(71.4, 79.6, 3.6, 0xc4b69e, `Y71.4,79.6,3.5,6.2,.06:c4b69e Y71.1,79.9,3.45,6.4,.02:8d8a84 V73.4,.9,1.4,1.2:4b4038 P75.6,1,2.2:6b4a38 V77.7,.9,1.4,1.2:4b4038 #71.4,79.6,.1,.6:8d8478!p`, { r: 'c:9a978f' }),
      ...fila(79.6, `
        81.4 t1 b7a68c
        92 v3 e2ddd4 l
        96.8 v2 d9cf8c c
        104.6 b1 b0947a c:8a5a44
        109.29 t1 b3a28a`),
    ], mitad(4)),
    frente(-228.24, 876.03, 'O', fila(.9, `
      8.4 t1 b7a68c
      17 v2 dcc4b4 c:c9a79c
      20.6 p1 d98a45 c
      31.4 b1 e6e2d8 c
      38.4 v2 a9b8a8 c:8a8d86
      55.6 n1 dcb888 c:d9a868
      61.1 b1 d6b6a8 c`), mitad(4))),
  ...calle('HERRERA', 'HERRERA', agosto, raika,
    frente(-197.64, 765.82, 'O', [
      // Casa naranja de la esquina, de cubierta roja, y la tapia de su huerta.
      c(1, 8.8, 3.6, 0xdba052, `=1,8.8,3.45,3.65,.35:8a4a42 #1,8.8,.1,.5:c98a42 R4.8,2,1.3,1.1:3f3a38 =3.7,5.9,2.4,2.55,.08:e6c08a`, { r: 't:8f4a42' }),
      tapia(8.8, 17.5, 2.8, 0xdba052, `=8.8,17.5,2.65,2.85,.12:c98a42 #10.6,14.4,.6,2.4:cfa676!d #12.2,15,.1,.9:c4b094 D16.4,1.1,2.1:3a3a3a =15.7,17.1,2.2,2.4,.1:b57a3a`),
      // Bajos anaranjados y vitrina corrida, con dos altos de ladrillo retirados.
      c(17.5, 29.2, 6.6, 0xd9b268, `#17.5,29.2,.1,3:cf8f4a F23.3,11,2.2,3.5:6a6a5c!v =17.5,29.2,5.9,6.6,.4:dcbc78 =17.5,29.2,3,3.4,.4:c99a58 V19.4,1.3,1.1,1.1:efe4d2!v D21.7,1.1,2.3:5b4032 V24.4,1.5,1.1,1.1:efe4d2!v D26.8,1.1,2.3:5b4032 #17.5,29.2,.1,.35:b5503c W17.8,28.8,9.6,-3.5,-13!l W18.4,28.4,8.4,-2,-3.4:a9adab`, { r: 'l' }),
      // Casa moderna de columnas rosadas y paños de vidrio.
      c(29.2, 39, 11.4, 0xe3d0c4, `U29.4,38.8,3.2,10.6,.5:e3d0c4 E31.6,3.6,6.6,3.6:5f7f8c E36.6,3.6,6.6,3.6:5f7f8c =33.6,34.6,3.2,11.4,.65:c48a78 =29.2,29.7,.1,11,.55:c48a78 =38.5,39,.1,11,.55:c48a78 Y29.6,38.6,11.3,12.1,.2:e3d0c4 =29.2,39,10.6,11.4,.6:e9dcd2 #29.2,39,.1,3.2:a89c8c!p D31,1.2,2.5:7a5230!m G34.6,3,2.6:7a5230!i R37.4,1.2,1.2,1.2:4a4a48`, { lad: 1 }),
      // Apartamentos blancos de miradores.
      c(39, 51, 11.2, 0xeceae4, `U39.4,44,3.2,11,.7:eceae4 U45.4,50.6,3.2,11,.7:eceae4 F41.7,3.8,1.5,4.1:5a6068^3+2.6!v F48,4.4,1.5,4.1:5a6068^3+2.6!v V44.7,.8,1.5,4.1:5a6068^3+2.6 =39.4,44,5.65,5.9,0.06:b9b4a8^2+2.6 =45.4,50.6,5.65,5.9,0.06:b9b4a8^2+2.6 =39,51,10.9,11.2,.8:9a8578 #39,51,.1,3.2:a89c8c!p G41.4,3,2.6:7a5230 D44.8,1.2,2.4:5b4032 R47,1.3,1.2,1.1 R49.4,1.3,1.2,1.1`, { lad: 1 }),
      c(51, 60.3, 3.5, 0xeceae4, `Y51,60.3,3.4,5.7,.06:eceae4 Y50.8,60.5,3.35,5.9,.02:8d8a84 V53,1,1.3,1.1:4b4038 D55.7,1.1,2.2:5b4032 V58.3,1,1.3,1.1:4b4038 #51,60.3,.1,.6:b5aea2`, { r: 'c:9a978f' }),
    ], mitad(4, { arboles: [86.5, 91.4, 97.8], poda: true }))),
  // Callejón entre los fondos de la feria y la tapia de la playa de vías.
  ...calle('PASAJE', '', '', '',
    frente(-394.7, 1551.02, 'E', [
      c(49.95, 52.6, 9.4, 0xb5714f, `L49.95,52.6,.1,9.3,3,1 P51.3,.9,2.1:5d6468 V51.3,1,1.1,4.2:5a4a40^2+2.8`, { lad: 1 }),
      ...fila(52.6, `
        63.2 t1 b0977c`),
      c(63.2, 74.4, 8.4, 0xb5714f, `L63.2,74.4,.1,8.3,3,3 V65.4,1.2,1.2,3.8:5a4a40 V71.8,1.2,1.2,3.8:5a4a40 V65.4,1.2,1.2,6.4:5a4a40 V71.8,1.2,1.2,6.4:5a4a40 G68.6,2.8,2.5:5d6468!i`, { lad: 1, r: 'c:a9adab' }),
      ...fila(74.4, `
        84 t1 b3a28a
        93 b1 b39a7c c
        99.91 t1 a8957c`),
    ], mitad(4)),
    // El orden de este lado va de sur a norte.
    frente(-377.61, 1452.3, 'O', [
      tapia(0, 14, 2.6, 0xa58c70, `=0,14,2.45,2.65,.12:8f7a60 #.2,13.8,.5,2.3:9a8166!d =4.5,4.9,.1,2.7,.1:9a9488 =9.4,9.8,.1,2.7,.1:9a9488`),
      tapia(14, 32.6, 2.5, 0x9c8468, `=14,32.6,2.35,2.55,.12:8a7458 #14.2,20,.4,2.2:927a5e!d #22,32,.4,2.2:a58c70!d =20.4,20.8,.1,2.6,.1:9a9488 =26.4,26.8,.1,2.6,.1:9a9488`),
      tapia(32.6, 50.62, 2.6, 0xa58c70, `=32.6,50.6,2.45,2.65,.12:8f7a60 #33,42,.5,2.3:9a8166!d #44,50.4,.5,2.3:927a5e!d =38.4,38.8,.1,2.7,.1:9a9488 =43.4,43.8,.1,2.7,.1:9a9488`),
    ], mitad(4))),
]
