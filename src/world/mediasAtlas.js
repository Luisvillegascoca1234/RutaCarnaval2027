import * as T from 'three'

// Media lineal de cada muestra del atlas del centro (materialesCentro.js), a
// tamaño completo. El color del vértice se multiplica por la muestra: con la
// media se pide un tono exacto o se sabe de qué color queda un paño.
export const medias = {
  madera: [.222, .0756, .0337], porton: [.2123, .0739, .0338], ladrillo: [.4038, .2177, .1551],
  metal: [.3817, .3793, .3738], cortinaMetal: [.435, .4219, .3971], cochera: [.4366, .4166, .3937],
  piedra: [.6765, .6555, .6047], estuco: [.8956, .8719, .8317], cemento: [.8851, .8689, .8366],
  azulejos: [.7717, .7619, .7222], baldosa: [.6648, .6279, .5666], visillo: [.3346, .3236, .2908],
  cortina: [.1737, .1605, .1375], cristal: [.0391, .0543, .0725],
}

const col = new T.Color()
// Color con que se ve la muestra teñida.
export function visto(c, tile) {
  const m = medias[tile]
  col.set(c)
  return col.setRGB(Math.min(1, col.r * m[0]), Math.min(1, col.g * m[1]), Math.min(1, col.b * m[2])).getHex()
}
