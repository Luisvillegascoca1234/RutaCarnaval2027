// Pisos de Oruro. Cada zona lleva su módulo, rutaEste.js, rutaOeste.js o ciudad.js, con:
//   calzadas  [MATERIAL, semiancho, x, z, x, z…, { tono, rumbo }]  por el eje de la calle.
//             Con semiancho 0 los puntos cierran un contorno. Manda la última fila.
//   aceras    [TIPO, color o null, x, z, x, z]  por el bordillo; puede cubrir media cuadra.
//   marcas(e, stamp)  lo que va pegado encima: e.poner(PIEZA, x, z, giro, ancho, largo, color)
//             y e.cinta(PIEZA, [x, z], [x, z], ancho), con las piezas de pintura.js, o las
//             funciones de uso.js: tramo, usoDeCalle, losas y pasoPeatonal.
// ground.js los pinta leyendo un mapa: añadir calles no cuesta nada a la gráfica.
// La mugre del bordillo sale sola en cada manzana, y el uso en las calles de ejesCentro.js.

// Calzada. Lo que no figure en ninguna tabla es asfalto.
export const HORMIGON = 1, HEXAGONAL = 2, LABRADA = 3, EMPEDRADO = 4, TIERRA = 5

// Acera: [tipo que lee el sombreador, metros a lo largo, metros hacia la casa, color].
export const LOSETA = [0, 0.4, 0.4, 0xb6aca1]
export const CEMENTO = [1, 1.25, 2.6, 0xaaa498]
export const MOSAICO = [2, 0.4, 0.4, 0xb3a595]
export const LAJA = [3, 0.62, 0.62, 0xa49b8f]
export const AJEDREZ = [4, 0.33, 0.33, 0xc9c0b2]
// Cemento con la franja roja junto al bordillo.
export const FRANJA = [5, 1.25, 2.6, 0xaaa498]
// Paños de cemento, uno sí y uno no teñidos de rojo con un marco gris. Con 1,3 m de fondo
// salen dos filas al tresbolillo.
export const RECUADRO = [6, 1.25, 2.6, 0xaaa498]
// Los de la Av. 6 de Agosto: el rojo sólo en el centro de la acera.
export const PANO_ROJO = [7, 1.3, 2.7, 0xb0aa9e]
// Loseta de tacos amarilla con piezas pardas repartidas sin orden.
export const AMARILLA = [8, 0.33, 0.33, 0xc9a667]
// Ladrillo de hormigón de 10 × 20 trabado; en 6 de Octubre es rojizo, 0x9d5f55.
export const ADOQUIN = [9, 0.2, 0.1, 0xb59a90]
