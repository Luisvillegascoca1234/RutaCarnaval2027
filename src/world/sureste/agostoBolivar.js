// Bolívar, de Raika Bakovic hacia la 6 de Agosto: feria de casetas de calamina en
// las dos aceras. La mitad de poniente conserva los lotes de la avenida. Medido
// sobre las fotografías de calle de agosto de 2015 (ver fuentes-sureste.md).
import { c, calle, casetas, frente } from './notacion'

const azul = '3f74ad', gris = '8d9294', verdemar = '4f8f9a'

export const agostoBolivar = calle('BOLÍVAR', 'BOLÍVAR', '6 DE AGOSTO', 'RAIKA BAKOVIC',
  frente(-276.25, 1465.87, 'E', [
    // Cola de la galería de ladrillo y machones blancos.
    c(56.8, 59.4, 8.8, 0xb48a74, `=56.8,59.4,8.5,8.8,.2:8a6a58 =58.75,59.35,3.3,8.5,.12:e8e2d8 F57.7,1.6,1.4,6.6:e6e6e0!v F57.7,1.6,1.4,4:e6e6e0!v =56.8,58.7,5.7,6.1,.06:9b7662 #56.8,59.4,.1,3.2:d9d2c6 C58.1,1.7,2.7:c2282f %56.9,59.2,.9!v`),
    // Obra de cuatro plantas con lonas naranjas en la azotea.
    c(59.4, 65.3, 12, 0xd6cab8, `#59.6,65.1,10.7,11.9:cf8a3c =59.4,59.7,.1,12,.3:c9bda8 =65,65.3,.1,12,.3:c9bda8 =62.2,62.45,10.6,12,.1:c9bda8 F62.3,5,1.5,9:e6e6e0!v =59.4,65.3,8.4,8.8,.35:ded4c4 #59.7,65,6.8,8.4:3a322c |59.7,65,6.6,.75,.3:8a7a66 =59.4,65.3,6.2,6.6,.4:ded4c4 F61,2.1,1.8,4.2:7a5230!v F63.7,2.1,1.8,4.2:7a5230!v =59.4,65.3,3.1,3.95,.3:e4e2da =59.8,62.6,3.2,3.85,.32:cfe0ea =62.8,65,3.2,3.85,.32:e6c63a
      #59.4,65.3,.1,3.1:c9bda8 T61,2.5,2.5!r T63.8,2.1,2.5!c %59.7,62.2,1!v %62.8,65,.9!v`, { lad: 1, t: [['SERVICIO|TÉCNICO', 63, 64.8, 3.25, 3.8, null, 0x2a2a2a, { d: .34 }]] }),
    // Muro de adobe con las casetas delante.
    c(65.3, 72.6, 4.2, 0xb0977a, `#65.4,72.5,2.8,4.1:a58c6e!d =65.3,72.6,4.05,4.2,.1:8f7a60 =65.3,68,4.2,4.5,.1:a58c6e ~66,69,2.65,1.7:c4c8c8!r ~69.4,72.4,2.6,1.6:e4e2da!p ${casetas(65.3, 72.6, 'brc', azul, 2.6)} %66,70.6,.9!v`, { fondo: .4, customRoof: true }),
    // Galería verde agua de ventanas de bloque.
    c(72.6, 86, 6, 0x9cc4ae, `=72.6,86,5.8,6,.25:8a8f88 F75,3.6,1.2,4.5:a7aba4!o F79.4,3.6,1.2,4.5:a7aba4!o F83.7,3.4,1.2,4.5:a7aba4!o #72.6,86,2.9,4.2:7db598!c =72.6,86,4.2,4.4,.15:b9d6c6 =72.8,77.4,3.1,4,.1:d6d2c6 #72.6,86,.1,2.9:8aa898 T74.6,2.8,2.5!r T78.4,1.8,2.5!g P80.4,1,2.3:7a4a3a T83.4,3.6,2.5!r ~72.8,77,2.75,1:e4e2da!p ~77.2,78.4,2.7,.9:3f5fa8 ~82,85.8,2.7,.9:4a86a8!r %73,77,1!r %81.4,85.8,1!v`, { r: 'c' }),
    // Ladrillo de la esquina de Raika, con la agencia en los bajos.
    c(86, 98.1, 10, 0xdccfb2, `L86,98.1,3.4,9.8,2,3!n =86,98.1,9.75,10,.45:9b7c66 =86,98.1,3.2,3.5,.2:b5a894 #88,91,6.9,9.2:3a322d #92.4,95.6,6.9,9.2:3a322d #96.2,97.8,6.9,9.2:3a322d #92.4,95.6,4.6,5.9:3a322d F89.5,2.6,1.2,4.6:6a5a50!v =86,98.1,6.2,6.5,.35:b5a894 =86.6,88.4,3.4,4.6,.3:e0b63a =88.4,93,3.4,4.6,.3:2a2c2e
      #86,98.1,.1,3.2:c4b7a0 T87.6,2.4,2.5!o T90.8,3.2,2.7!b T95.4,3.4,2.5!a ~93.4,97.6,2.7,.95:b8433f!r ~93.4,97.6,3.1,.4:3f5fa8 %86.6,89,1.1!b %93.6,97.8,1!v`, { lad: 1, t: [['AGENCIA OFICIAL', 89.4, 92.8, 3.7, 4.3, null, 0xe6962c, { d: .32 }]] }),
  ], { retorno: 'inicio', conservar: 5, postes: [80.6], adoquin: true }),
  frente(-378.8, 1445.83, 'O', [
    // Obra de ladrillo de la esquina asomada sobre las casetas azules.
    c(.9, 12.5, 10.4, 0xdcd8b2, `L.9,12.5,2.7,10.4,3,3!n =.9,12.5,3.5,4.3,.3:b1aa9c U1.1,3.5,7.6,10.3,.45!l U4.3,7.4,7.6,10.3,.8!l U8.4,12.3,7.6,10.3,.45!l =.9,12.5,7.5,7.8,.5:b1aa9c F2.3,2,1.2,8.6:4a3a34!o F5.85,2.6,1.2,8.6:4a3a34!o F10.3,3.2,1.2,8.6:4a3a34!o #1.2,12.2,5.3,7.4:3a322d =1.1,1.4,4.3,7.6,.2:b1aa9c =4.1,4.4,4.3,7.6,.2:b1aa9c =7.7,8,4.3,7.6,.2:b1aa9c =12.1,12.4,4.3,7.6,.2:b1aa9c ${casetas(.9, 12.5, 'ccrcr', azul, 2.65)} ~3.4,7.6,2.6,1.8:d9dcda!p ~8.4,12.2,2.65,1.9:e9e8e2!p %2,5.6,1!v %8,12,1.6!r`, { lad: 1 }),
    c(12.5, 17.4, 2.7, 0x8d9294, `${casetas(12.5, 17.4, 'rr', gris, 2.65)} ~12.6,15.6,2.7,2:c9d64a!p %12.8,17.2,1.8!r W13,17,5.4,-9,-15!l`, { r: 'c' }),
    // Nave de ladrillo de faldón inclinado y casas de teja al fondo.
    c(17.4, 28, 2.7, 0x8d9294, `${casetas(17.4, 28, 'rtrgr', gris, 2.65)} ~17.5,19.5,2.65,1.8:3f5f98!p ~20.4,24.4,2.65,2:e9e8e2!p ~24.8,28,2.6,1.8:cfd6dc!p W17.8,21.6,5.4,-4,-13!l W22.6,26.6,4.3,-6,-12:a5705a %21,24,1.6!r`, { r: 'c' }),
    c(28, 38.2, 2.7, 0x3f74ad, `${casetas(28, 38.2, 'trrtc', azul, 2.65)} ~28,30.4,2.5,1.9:4b6fae!p ~31.6,36.2,2.65,2:3f62a8!p =34.6,37.2,2.65,3.1,.3:2f4f98 W29,33,4.6,-7,-13:a5705a %30.4,34,1.7!r`, { r: 'c' }),
    c(38.2, 46.4, 2.7, 0x8d9294, `${casetas(38.2, 46.4, 'rgak', verdemar, 2.65)} ~38.4,41.6,2.65,1.9:e9e8e2!p ~43.6,46.4,2.6,1.9:e4ded2!p =42.2,43.2,2.65,3.05,.3:e4dcc0 %43.4,46.2,1.2!v W40,45,5.8,-10,-17!l`, { r: 'c' }),
  ], { retorno: 'inicio', conservar: 5, postes: [70.5, 85.3], adoquin: true }))
