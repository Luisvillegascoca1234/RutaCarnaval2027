// Lotes que completan cuatro aceras abiertas en la primera campaña: La Plata y
// Soria al sur de Velasco Galvarro, y San Felipe a los lados de la vía. Los usan
// aldana.js y pagadorEstacion.js. De norte a sur o de oeste a este.
import { c, tapia } from './notacion'
import { cotaMuroLaPlata } from '../muroLaPlata'

const piedra = (a, b, h) => `#${a},${b},-0.6,${h}:cbbf9e!s =${a},${b},${h - .1},${+(h + .06).toFixed(2)},.16:b9ae94`
const tramo = (a, b, alto, color, v, extras = {}) => c(a, b, alto, color, v, { nivelar: { cota: cotaMuroLaPlata(a) }, ...extras })
const muroTapia = (a, b, alto, color, v, extras = {}) => tapia(a, b, alto, color, v, { nivelar: { cota: cotaMuroLaPlata(a) }, ...extras })

// Muro de contención de piedra de La Plata, con las casas asomadas encima.
// Cada tramo se nivela horizontalmente a la cota de su borde norte para que
// las hiladas de sillares entren en diagonal en la subida.
export const contencionLaPlata = [
  tramo(13.27, 17.6, 6.3, 0xe9e5dc, `V14.4,1,.6,5.1:7a4a3a!v V16.2,1,.6,5.1:7a4a3a!v V14.4,1,.45,4:7a4a3a V16.2,1,.45,4:7a4a3a ${piedra(13.27, 17.6, 3.7)}`, { r: 'c', sinBajante: true }),
  tramo(17.6, 26.6, 6, 0xb5614a, `=17.6,26.6,5.85,6.05,.12:8a5a48 =17.6,26.6,5.2,5.32,.06:c98a74 R19.4,1.1,.7,4.35:e6e0d2 R22.6,1.1,.7,4.35:e6e0d2 R25.2,.9,.7,4.35:e6e0d2 ${piedra(17.6, 26.6, 4.1)}`, { r: 'c', sinBajante: true }),
  tramo(26.6, 32, 5.6, 0xb7bfa6, `=26.6,32,5.4,5.6,.12:9a7a60 #26.7,31.9,5,5.4:b57a5c!l V28.2,.8,.7,4.25:4a4038 =29.4,31.6,4.2,4.9,.04:b9c0c0 ${piedra(26.6, 32, 4.1)}`, { r: 'c', sinBajante: true }),
  tramo(32, 36.8, 5, 0xa39a86, `#32,36.8,4.2,4.9:9a7a60!l ${piedra(32, 36.8, 4.2)} W32.4,34.4,6.9,-2,-7:e6e2da`, { fondo: .4, customRoof: true, sinPlaca: true }),
  tramo(36.8, 41, 6.7, 0xe6ddd6, `=36.8,41,6.5,6.7,.15:b5a094 F39,1.4,.8,4.7:dfe3e0!g ${piedra(36.8, 41, 4.1)}`, { r: 'c', sinBajante: true }),
  tramo(41, 48.6, 6.2, 0xe9e5dc, `=41,48.6,6,6.2,.12:b9b0a2 #41.2,42.6,5.5,6:b57a5c!l P42.6,.9,1.4,4.2:5fae94 V46.6,1.2,.7,4.8:c4ccc8!g ${piedra(41, 48.6, 4.2)}`, { r: 'c', sinBajante: true }),
  tramo(48.6, 53, 6.1, 0xe4e0d6, `Y48.6,53,5.4,6.5,.02:e4e0d6 F51.2,1.8,.7,4.4:5a3036!v ${piedra(48.6, 53, 4.2)}`, { r: 'c', sinBajante: true }),
  muroTapia(53, 57.6, 5.2, 0xa39a86, piedra(53, 57.6, 5.1)),
  muroTapia(57.6, 62.4, 4.4, 0xa39a86, piedra(57.6, 62.4, 4.3)),
  // Parapeto de sillares enlazando a la misma cota con el cierre continuo.
  muroTapia(62.4, 64.58, 5.55, 0xa39a86, `#62.4,64.58,4.2,5.55:cbbf9e!s #62.4,64.58,-0.9,4.2:cbbf9e!s =62.4,64.58,4.1,4.26,.16:b9ae94`, { nivelar: { cota: cotaMuroLaPlata(64.58) } }),
]

// Tapial escalonado con bardas de teja, sobre zócalo de mampuestos claros, que
// sigue a la tapia del portón rojo.
const escalon = (a, b, h) => tapia(a, b, h, 0xddd2bd, `#${a},${b},0,2.7:d6cdbd!s #${a},${b},2.7,3.15:b9bab2!v =${a},${b},${h - .16},${h + .06},.3:7d5a44`, { fondo: .4 })
export const naveSoria = [escalon(23.97, 28, 5.7), escalon(28, 32, 5.4), escalon(32, 35.85, 5.1)]

// San Felipe, de Pagador hacia Velasco Galvarro.
export const sanFelipePagador = [
  c(0, 14, 8.6, 0xa05246, `=0,14,8.35,8.6,.2:d9c7a8 |.2,13.6,8.6,.8,.1:a5683a #8.4,14,3.7,4.1:d9c7a8 F5.4,2.1,1.5,4.3:7a5a48!v F12,2,1.7,4.6:e6dcc4!c =3.8,7,2.55,4,.15:2a4aa0 =3.8,7,2.55,2.8,.17:b8323a =7.8,8.5,1.7,4.7,.18:2a4aa0 T5.4,1.9,2.4!b =4.1,4.4,.1,2.5,.08:e9e6de =6.5,6.8,.1,2.5,.08:e9e6de D12.2,1.1,2.3:4a3a34 #0,14,.1,.5:c9beac!p W9.8,13.8,11.4,-2.5,-9!l`, { t: [['FARMACIA', 4, 6.8, 3, 3.85, null, 0xf4f4f0, { d: .17 }], ['>FARMACIA', 8.15, 1.9, 4.5, 0x2a4aa0, 0xf4f4f0]] }),
  c(14, 23.8, 6.9, 0xd8c497, `=14,23.8,6.7,6.95,.25:c0aa7c =14,23.8,4.45,4.7,.12:e6dcc0 D17,2,2.3:a8702f!m =15.85,16,.1,2.5,.08:efe9da =18,18.15,.1,2.5,.08:efe9da =15.85,18.15,2.35,2.5,.08:efe9da P22.3,.95,2.4:3c2a26!m =21.7,21.82,.1,2.55,.07:efe9da =22.78,22.9,.1,2.55,.07:efe9da =21.7,22.9,2.42,2.55,.07:efe9da #14,23.8,.1,.5:b9a67c`, { r: 'c' }),
  c(23.8, 33, 6.8, 0xc8694c, `=23.8,33,6.65,6.85,.2:6a4a40 F26.6,1.8,1.3,3.85:4f3026!v F30.6,1.6,1.3,3.85:4f3026!v D26,1.2,2.3:4a2824!m D30.4,1.3,2.3:4a2824!m =25.2,25.35,.1,2.45,.06:efe9e0 =26.65,26.8,.1,2.45,.06:efe9e0 =29.6,29.75,.1,2.45,.06:efe9e0 =31.05,31.2,.1,2.45,.06:efe9e0 =23.8,33,.3,.38,.03:efe9e0`, { r: 'c' }),
  // Galpón de hastial con su portón de listones.
  c(33, 47, 4.8, 0xbab3ac, `Y33,47,4.7,7.2,.05:bab3ac Y32.8,47.2,4.65,7.35,.02:7a746c =37.2,37.6,.1,6.4,.1:a59e96 =41.8,42.2,.1,6.4,.1:a59e96 F39.7,2,1.1,3.95:5a4030!v G39.4,3.2,2.8:3a3f42!i R44.4,3,1,2.9:5a4a40 R35.4,2.1,.8,2.4:5a4a40 R35.8,1,.5,1.35:5a4a40 =33,47,3.5,3.62,.05:a59e96 #33,47,.1,.5:a39c92`, { r: 'c:8d8a84' }),
  c(47, 59.38, 3.9, 0xb9b0a0, `=47,59.38,3.75,3.95,.15:9c8a72 #47,59.38,1.2,2.6:2f5f90 #47,59.38,.8,1.2:e4e0d6 R50,1.1,1.2,1.5:5a4030 R55.4,.8,.9,1.8:5a4030 R58.2,.7,.8,1.9:5a4030 #48.4,54.4,2.7,3.7:a99b80!d #47,59.38,.1,.8:b5a68e!p`, { r: 'c' }),
]

// Borde del plano a través de la playa de vías: tapia de cierre, costado de la nave
// de carga, portón de los carriles y casa de ladrillo del lado de Raika Bakovic.
export const cierreVias = [
  tapia(38.53, 43, 2.8, 0xb09a7c, `=38.53,43,2.65,2.85,.12:8f7a60 #38.7,42.8,.5,2.5:a58c70!d`),
  c(43, 57, 6.2, 0xb5a288, `=43,57,5.95,6.2,.4:7a5f50 Y43,57,6.1,8.2,.02:a58c74 =47.5,47.8,.1,6,.12:9c8a72 =52.2,52.5,.1,6,.12:9c8a72 G50,3.6,3.4:6b4a3a!i #43,57,.1,.7:8d8272!p`, { r: 'c:8a6f60' }),
  tapia(57, 61, 2.8, 0xb09a7c, `=57,61,2.65,2.85,.12:8f7a60 =60.6,61,.1,3.2,.2:9a9488`),
  tapia(61, 73, 2.7, 0x6d7478, `#61,73,.15,2.6:747c80!v =61,73,2.5,2.65,.06:5a6266 =61,73,1.3,1.4,.05:5a6266 =61,73,.15,.28,.05:5a6266 =66.9,67.1,.15,2.7,.08:4f565a`),
  tapia(73, 83.6, 2.8, 0xb09a7c, `=73,73.4,.1,3.2,.2:9a9488 =73,83.6,2.65,2.85,.12:8f7a60 #74,83,.5,2.5:a58c70!d`),
  c(83.6, 89.91, 7.4, 0xb5714f, `L83.6,89.91,.1,7.3,2,2 V85.4,1.2,1.2,1.4:5a4a40 V88.2,1.2,1.2,1.4:5a4a40 V85.4,1.2,1.2,4.4:5a4a40 V88.2,1.2,1.2,4.4:5a4a40`, { lad: 1, r: 'l:c98a7c' }),
]
