// Fondos de lote que ocupan las fachadas de bolivarOeste.js: el jardín y
// las casas retranqueadas de Camacho, la nave de Toyosa, el taller de la
// tapia de Tigo y los patios y jardines abiertos de la Bolívar. Las casas
// genéricas del interior de manzana no deben asomar en ellos.
// [x, z, dx, dz, desde, hasta, fondo]: origen y dirección del frente, tramo
// en metros y fondo hacia el interior; la normal interior es (dz,-dx)
// multiplicada por el signo final.
const frentes=[
  [-1224.47,1093.05,-.3396,.9406,16,90,22,-1],
  [-1334.63,1149.8,.953,.3032,26,66,27,1],
  [-1338.66,1159.77,.953,.3031,8,30,32,-1],
  [-1407.47,1128.9,.9578,.2873,-1,14,13,1],
  [-1431.39,1131.91,.9703,.2421,0,19,14,-1],
  [-1504.11,1101.76,.9603,.2788,42,61,18,1],
]
export function enPatiosBolivarOeste(x,z){
  if(x>-1210||x<-1520||z<1070||z>1200)return false
  return frentes.some(([X,Z,dx,dz,s0,s1,fondo,lado])=>{
    const a=(x-X)*dx+(z-Z)*dz, d=lado*((x-X)*dz-(z-Z)*dx)
    return a>s0&&a<s1&&d>0&&d<fondo
  })
}
