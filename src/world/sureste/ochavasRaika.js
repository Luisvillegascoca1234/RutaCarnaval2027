// Esquinas de Raika Bakovic: (x, z) de la línea municipal, (x, z) del bordillo,
// corte, placa y paño. Las de planta curva llevan el alzado por bandas de
// piezasCurva.js.
import { predio } from '../predios'
import { c } from './notacion'

const placa = 'RAIKA BAKOVIC', op = { sinPlaca: true }
const curva = (corte, alto, color, v, extras = {}) => ({ ...predio(1, 'curvaSe', alto, color, [], { v, plainRoof: true, sinBajante: true, sinPlaca: true, ...extras }), curva: corte })

export const ochavasRaika = [
  // Casona de adobe de Herrera: puerta en el chaflán bajo un frontón.
  [-82.83, 797.65, -83.84, 795.81, 2.6, placa, c(0, 3.7, 6.4, 0xb59a7a, '=0,3.7,6.1,6.4,.3:c9b79b =0,3.7,4.8,5,.18:c9b79b Y0,3.7,6.4,7.7,-.1:b59a7a /0,6.4,1.85,7.7,.16:c9b79b /1.85,7.7,3.7,6.4,.16:c9b79b #0,3.7,5,6.1:a88a68!d #0,3.7,.6,4.8:d8cbb4!d D1.9,1.3,3:5b4032!m =0,.25,6.4,7.3,.2:b59a7a =3.45,3.7,6.4,7.3,.2:b59a7a', { r: 'c:8d7f6c', ...op })],
  // Ferretería de la curva anaranjada.
  [-162.35, 1073.02, -164.18, 1074.08, 6, placa, curva(6, 7, 0xc4532f, '0,3.4:c4532f 3.4,6.6:c4532f 0,.7:6d4a40 4.4,6.1,1,5:4b3a32!w 4.4,6.1,7,11:4b3a32!w .1,2.6,2,4:4b3a32!t 3,4,2,5:e8dcc0 6.6,6.9,.7:efe4d2!v 6.9,7,.75:8a4a35!v', { roof: 'tile', losa: 0x8a4a35 })],
  // Materiales de construcción.
  [-169.19, 1101.05, -170.26, 1099.22, 3, placa, c(0, 4.2, 6.8, 0xd97a5c, 'U0,4.2,3,6.6,.6:d97a5c =0,4.2,6.5,6.8,.95:e9e6de V2.1,1.8,1.7,4.6:4a4a4a #1,3.2,3.3,4.4:c9652f!c =.8,3.4,4.4,4.6,.7:efe9dc #0,4.2,.1,3:c9932a C2.1,2.6,2.5 #0,4.2,.1,.6:7f8a9a', { r: 'c', ...op })],
  [-179.45, 1098.41, -177.62, 1097.33, 3.4, placa, c(0, 4.8, 4.9, 0xeeece6, '=0,4.8,4.7,4.95,.5:d9d6cd #0,4.8,.1,.9:2f6fb0 O2.4,2,1.7:2f6fb0 #1.4,3.4,2,3.4:3f86c0', { r: 'c:9a9488', ...op, t: [['ENTEL', 1.2, 3.6, 2.3, 3.1, null, 0xf2f2ec]] })],
  [-208.41, 1210.42, -207.35, 1212.34, 2.2, placa, c(0, 3.1, 11.2, 0x2a3f6a, '#0,3.1,1,4.6:2f86b5 =0,3.1,10.9,11.2,.3:3a4a6a V1.55,1.5,1.4,5.4:c9a878 ~0,3.1,5.1,1.4:3f5f9a T1.55,2.4,2.6!a ~0,3.1,3.4,1.1:3f8f5a', { r: 'c:4a5f8a', ...op, t: [['PIL', .5, 2.6, 8.6, 10.4, null, 0xf2f2ec]] })],
  // Curva rosada de marcos granates.
  [-211.12, 1220.68, -209.3, 1219.69, 4.4, placa, curva(4.4, 9.6, 0xd8a79a, '0,3:b0342f .1,2.6,2,5:8f8f8a!c .1,2.6,7,10:4b3a32!t 2.6,3,.7:b8323a!v 3,9.4:d8a79a 3.6,3.9:9a3a3a 4.4,6,1,5:8a3a3a!w 4.4,6,7,11:8a3a3a!w 6.4,6.7:9a3a3a 7.2,8.8,1,5:8a3a3a!w 7.2,8.8,7,11:8a3a3a!w 9.2,9.6,.35:c98a7e!v')],
  // Adobe redondeado de Junín.
  [-222.63, 1303.59, -224.45, 1304.57, 2.4, placa, curva(2.4, 6.1, 0xa58d6e, '0,6.1:a58d6e 0,.8:8d7a63 4.15,4.3,.08:b8a78e!v 1,4.1:b3957a', { roof: 'tile', losa: 0x8a5f49 })],
  // Bloque naranja: muro cortina negro de cinco plantas entre fajas.
  [-235.67, 1310.71, -233.81, 1309.71, 3.4, placa, c(0, 4.8, 16.4, 0xd9612f, '=0,4.8,16.2,16.45,.12:efe6da |.1,4.7,16.4,.8,.1:efe6da #0,4.8,.1,3.2:d98a3a C2.4,3,2.7 #.4,1.2,4,16:cf5526 #3.6,4.4,4,16:cf5526 =.2,1.1,5.4,5.8,.06:7a5a35^4+2.7 =3.7,4.6,5.4,5.8,.06:7a5a35^4+2.7 #1.15,3.65,3.7,16:c9a45a E1.8,1.05,11.9,3.9:2a3238 E3,1.05,11.9,3.9:2a3238', { ...op })],
  [-225.55, 1313.89, -226.55, 1311.99, 2, placa, c(0, 2.8, 8.4, 0xefe9da, '=0,2.8,8.2,8.45,.12:f3ecdc V1.4,1.5,1.2,4.6:6a4636!as #0,2.8,.1,1.4:cfc6b4 C1.4,2,2.4:6b7a5a', op)],
  // Ladrillo de dos plantas de Adolfo Mier.
  [-240.81, 1365.63, -242.66, 1366.59, 3.2, placa, c(0, 4.5, 7, 0xaaa59b, 'L0,4.5,3.4,6.9,1,1 F2.25,2.8,1.5,4.3:4a4038!r =0,4.5,3.25,3.45,.14 #.2,4.3,.1,3.2:9a958a X0,4.5', { lad: 1, ...op })],
  [-276.25, 1465.87, -275.16, 1467.74, 3.2, placa, c(0, 4.5, 10, 0xc0a088, '=0,4.5,9.75,10,.35:9b7c66 V2.25,2.4,1.5,6.6:5f4f45!x V2.25,2.2,1.3,4.2:5f4f45!v #.9,3.6,5.7,6.4:cdb49c #0,4.5,.1,2.9:a9b83a C2.9,2.4,2.4 ~0,4.5,2.9,.9:4e7d74', { ...op, t: [['AGENCIA', .9, 3.6, 3.3, 3.9, 0xd9cdb8, 0x3a3a3a, { g: .06 }]] })],
  // Comedor de techo verde de Bolívar.
  [-268.29, 1477.56, -269.34, 1475.65, 3, placa, c(0, 4.2, 5.2, 0xb6b29b, '=0,4.2,4.95,5.2,.6:4f9a6a T2.1,3.4,2.5!g =.2,4,3.3,3.9,.3:c0282f ~0,4.2,3,1.1:3f8f6a', { r: 'c:4f9a6a', ...op, t: [['COMIDAS', .4, 3.8, 3.36, 3.84, null, 0xf4efe4, { d: .33 }]] })],
  // Balcones curvos rojos y blancos de Murguía.
  [-332.75, 1681.37, -331.67, 1683.2, 3, placa, curva(3, 14.6, 0xf1e6d3, '0,3:e3d8c2 .1,2.4,2,10:7a3436!c 3,14.4:b52f3c 3.2,4.3,.75:efe6d6!v 4.6,6.1,2,10:6a4444!w 6.35,7.45,.75:efe6d6!v 7.75,9.25,2,10:6a4444!w 9.5,10.6,.75:efe6d6!v 10.9,12.4,2,10:6a4444!w 13.4,14.4,.75:efe6d6!v 14.4,14.6,.8:c8313c!v')],
  [-351.8, 1794.8, -353.65, 1795.93, 2.6, placa, curva(2.6, 8.2, 0xb08a74, '0,2.6:bdb7ab 2.6,8.2:9d8b7c!l 2.6,2.8,.1:a9a298!v 3.8,5.1,2,10:8a6f55!w 5.4,5.6,.08:a9a298!v 6.4,7.7,2,10:8a6f55!w 8,8.2,.1:a9a298!v', { ladrilloVisto: true })],
]
