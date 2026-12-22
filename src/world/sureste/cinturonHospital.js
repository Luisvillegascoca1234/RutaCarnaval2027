// Límite de la ciudad detrás del hospital: Santa Bárbara, el callejón ajardinado
// que baja frente a 6 de Octubre y la primera cuadra de Tarija al sur de Jaén. Se
// ve desde el paseo por encima del cambio de rasante y no se pisa. Santa Bárbara y
// el callejón, de los lotes y cubiertas del satélite de 2026, con alzados
// estimados; Tarija, de sus panorámicas en la acera oeste.
import { c, calle, cerrada, frente, tapia } from './notacion'
import { fila } from './sobrias'

const santaBarbara = calle('SANTA BÁRBARA', 'SANTA BÁRBARA', '', '',
  frente(-1010.12, 2027.16, 'S', [
    ...fila(0, `
      6 b1 cfc9ba c
      12 b1 dcd8cc c`),
    // Losa clara con tres toldos de medio punto sobre la acera.
    c(12, 21.4, 6.8, 0xd9d0bc, '#12,21.4,.1,.8:a59a86 G14,2.6,2.6:6b4a3a P16.6,1,2.2:5b4436 C19.4,2.6,2.5 F14.2,2.8,1.4,4:4a4a4c!v F18.8,3,1.4,4:4a4a4c!v ~12.4,15.2,2.9,.9:e4e2da!r ~15.5,18,2.9,.9:e4e2da!r ~18.4,21,2.9,.9:e4e2da!r =12,21.4,6.5,6.8,.3:b9ae98', { lad: 1 }),
    ...fila(21.4, `
      26 t1 b0a48c
      31.3 b1 a9604a c:9c5a48
      39.3 v2 b99a68 l
      48 b1 b5b0a4 c`),
    // Esqueleto de hormigón de tres losas, todavía sin muros.
    c(48, 58.7, 9.6, 0xb0a696, '#48,58.7,.1,2.6:a98a70!l #48.4,51.2,3.4,5.8:2f2a26*3+3.5^2+3.1 #48.4,51.2,2.7,3.1:a9a298*3+3.5 =48,58.7,3.1,3.4,.5:a9a298^3+3.05 X48,58.7,9.6,4 G53.2,3,2.4:7d7468', { lad: 1 }),
    ...fila(58.7, `
      66 t1 a08c72
      77.5 n1 a9a08e c
      85.6 v2 d6cbb4 l
      93.8 v1 a98a70 c:86604a
      104.41 v2 d98a5c t:c4562f`),
  ], cerrada),
  frente(-1115.28, 2004.64, 'S', fila(0, `
    5.7 b1 a9a08c t:4f5148
    13.3 b1 e2dfd6 c
    22.2 v2 b8483c c:c2553f
    28.6 a1 a08664 t:86604a
    34.7 v2 c98a4c c:cf8a3c
    41 b1 b5b0a4 c
    49 a1 a98a6a t:8f6048
    60 v2 bdb8ac c
    66.3 o2 b5714f
    76.5 v2 b3aeb4 c:9c98a4
    83.7 b1 a07a62 c:86604a
    91.8 b1 b5b0a4 c
    99.41 t1 a08664`), cerrada))

// Muros quebrados del callejón, de norte a sur por cada lado.
const corto = (x, z, lado, L, resto) => frente(x, z, lado, fila(0, `${L} ${resto}`), cerrada)
const callejon = calle('PASAJE', '', '', '',
  corto(-1018.1, 2025.59, 'O', 8.15, 'b1 a9a08c t:4f5148'),
  corto(-1019.09, 2033.68, 'N', 4.7, 't1 a08c72'),
  corto(-1022.49, 2036.92, 'O', 11.46, 'v2 dcd8cc c'),
  corto(-1020.01, 2048.11, 'O', 16.73, 'a1 a98a6a t:9c6a52'),
  corto(-1025.99, 2063.74, 'O', 2, 't1 a08c72'),
  corto(-1025.98, 2065.74, 'N', 1.86, 't1 a08c72'),
  corto(-1027.48, 2066.84, 'O', 9.54, 'b1 b5b0a4 c'),
  corto(-1011.84, 2029.61, 'E', 2.99, 't1 d9a08c'),
  corto(-1008.2, 2035.89, 'E', 7.26, 'v2 d98a5c t:c4562f'),
  corto(-1009.62, 2043.34, 'E', 7.58, 'v2 d98a5c t:c4562f'),
  corto(-1012.92, 2045.4, 'S', 3.89, 't1 b0a48c'),
  corto(-1012.2, 2048.69, 'E', 3.37, 't1 b0a48c'),
  corto(-1018.48, 2065.1, 'E', 17.57, 'b1 b3ada0 c'),
  corto(-1018.43, 2072.43, 'E', 7.33, 't1 a98a6a'),
  corto(-1021.35, 2075.22, 'S', 4.04, 't1 a98a6a'),
  corto(-1016, 2079.06, 'N', 6.59, 't1 b5b0a4'),
  corto(-1017.18, 2083.19, 'E', 4.3, 'b1 a9604a c:86604a'))

const tarija = calle('TARIJA', 'TARIJA', '', '',
  frente(-941.53, 2205.79, 'E', [
    c(0, 9.7, 3.6, 0xb9b3a6, '#0,9.7,.1,.7:a9a398 V3.6,2,.9,1.5:6f7f78!g V7.4,1.9,1,1.8:4a4a4c!g =0,9.7,3.4,3.7,.5:8d8a84', { r: 'l' }),
    c(9.7, 14.5, 4, 0xa98d6c, '#9.7,14.5,.4,3.8:9c8262!d P12.4,.8,1.7:4f8f9c V11.8,.4,.5,.6:8d9294', { r: 't:8a7458' }),
    tapia(14.5, 19.7, 3.7, 0x9c8058, '#14.5,19.7,.1,3.5:927750!d'),
    tapia(19.7, 26, 2.7, 0xa98d6c, '#19.7,26,.1,2.5:9c8262!d P20.4,.8,1.7:8d8478'),
    tapia(26, 34, 2.4, 0xddd8cc, '#26.2,33.8,.6,2.2:cfc6b2!d P26.8,.9,1.6:8a7a68 =26,34,2.3,2.4,.06:b9b0a0'),
    tapia(34, 46.5, 2, 0xa98d6c, '#34,46.5,.1,1.9:9c8262!d P40,.7,1.4:8d8a84'),
    tapia(46.5, 50.5, 2, 0xd9d3c6, 'G49,2.4,1.6:4a4a4c'),
    c(50.5, 55.5, 3.4, 0xc3cbb8, '#50.5,55.5,.1,1.4:a8483c V52.6,1.4,.9,1.6:4a4038 P54.4,.8,1.5:5b3a34 =50.5,55.5,3.2,3.4,.15:a9a298', { r: 'c' }),
    ...fila(55.5, '61.05 b1 b9b3a8 c'),
  ], cerrada),
  // Acera de enfrente, de los lotes y cubiertas del satélite: alzados estimados.
  frente(-914.95, 2139.29, 'O', fila(0, `
    5.2 v2 b9b6ae c
    9.2 b1 dcd8cc c
    18.7 a1 a08664 t:7d5a48
    22.6 b1 b5b0a4 c
    26 v2 a9b0b4 l
    34.6 v3 d9a03c l
    41 t1 a98a6a
    49 t1 a08c72
    58.4 a1 a98a6a t:8f6048
    63 b1 c3bcae c
    70.4 v2 b3ada0 c
    81 t1 b08a6c
    90 t1 a98a6a
    93.13 b1 b5b0a4 c`), cerrada))

export const cinturonHospital = [...santaBarbara, ...callejon, ...tarija]
