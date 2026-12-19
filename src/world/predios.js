// Los predios se anotan en el orden de la calle (N→S y O→E), pero los
// locales de cada predio de izquierda a derecha al mirarlos desde la acera.
// Los anchos son proporciones en metros, ajustadas a la longitud del paño.
export const muros={
  cal:0xf2efe5, blanco:0xf6f5ee, crema:0xf0dfbf, marfil:0xe7d6b2, ocre:0xdeb477,
  maiz:0xf1ca7d, limon:0xf1dc97, tierra:0xcf976d, caramelo:0xd49965, ladrillo:0xc97953,
  salmon:0xe5ab90, damasco:0xf2c194, rosa:0xe5b4ac, rosaViejo:0xca9290,
  granate:0x8f4448, rojo:0xad493e, teja:0xc6644c, gris:0xbab6ad, humo:0xd5d4d0,
  cemento:0xb7aea2, piedra:0xa69989, arena:0xd0bb9e, taupe:0xa38977, chocolate:0x765249,
  salvia:0xafbcab, olivo:0xa4a987, menta:0xc2e1ca, verde:0x689278, esmeralda:0x438a78,
  agua:0x90bdb6, cielo:0xaccbd7, azul:0x6187a8, perla:0xdce3dd,
  acero:0x80878a, grafito:0x55595b, malva:0xc4abb7,
}
export function predio(width, estilo, h, color, locales=[], extras={}) {
  const tradicional=['casona','portal','adobe','cornisa','balcones','solar','patio'].includes(estilo)
  return {
    width, estilo,h,color:typeof color==='number'?color:muros[color],locales,
    roof:tradicional?'tile': ['taller','ladrillo','galpon','tapial','escuela','vecindad'].includes(estilo)?'zinc':'flat',
    plainRoof:tradicional || h<5.6 || width<6,
    ...extras,
  }
}
export function local(nombre, material, tinta='azul', opciones={}) {
  return {nombre,material,tinta,...opciones}
}
export const cortina = (color=0x928e83) => local('', 'cortinaMetal', 'gris',{color})
export const porton = (color=0x6a6158) => local('', 'cochera', 'gris',{color})
export const puerta = (material='madera') => local('',material,'gris',{parte:.57})
export const pasaje = (nombre='',tinta='azul') => local(nombre,'pasaje',tinta,{parte:.63})
export const acera = (x,z,predios,opciones={}) => ({x,z,predios,...opciones})
export const cuadra = (calle,desde,hasta,...aceras) => aceras.map(a=>({...a,calle,desde,hasta}))
