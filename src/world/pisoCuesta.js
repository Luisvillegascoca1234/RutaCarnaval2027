import { altitude } from './grade.js'

// La Plata (314860179) sube por el oeste del paredón mientras
// Herrera (61506922) sigue al pie de la peña. Cada sección contiene
// la ordenada local, los dos bordes y el realce sobre la ladera.
// Sólo la separación de las calzadas está cartografiada. Las cotas
// se estiman por los sillares, la puerta alta y los remates del muro.
export const baseCuesta=[-800,710]
export const sueloCuesta=(x,d)=>altitude(x+baseCuesta[0],d+baseCuesta[1])
export const seccionesCuesta=[
  [-22.724,-13.69,-3.671,.021],[-20.62,-12.408,-3.148,.076],
  [-17.93,-11.176,-2.166,.324],[-14.265,-9.495,-.335,.801],
  [-8.89,-6.891,2.342,1.636],[-2.494,-3.507,5.528,2.672],
  [3.482,-.237,8.461,3.921],[7.642,1.091,8.215,4.122],
  [12.073,1.114,8.112,4.064],[15.928,1.087,8.712,3.706],
  [17.477,.597,10.491,3.63],
  [18.04,.312,12.304,3.442],[22.747,-.562,11.268,2.397],
  [25.5,-1.086,10.669,2.03],[27.768,-1.621,10.172,1.504],
  [31.512,-2.536,9.359,.511],[33.267,-2.955,8.982,.156],[35.235,-3.43,8.544,.047],
]

export const anchoBanda=.973
export function seccionCuesta(d){
  for(let i=1;i<seccionesCuesta.length;i++){
    const fin=seccionesCuesta[i]
    if(d>fin[0])continue
    const inicio=seccionesCuesta[i-1],t=(d-inicio[0])/(fin[0]-inicio[0])
    return [d,...[1,2,3].map(k=>inicio[k]+(fin[k]-inicio[k])*t)]
  }
  return seccionesCuesta.at(-1)
}

// Rebaje en la entrada y resalto pintado a la altura de los agaves.
export const lomo=d=>.096*Math.max(0,1-Math.abs(d+13.186)/.518)
export const aceraCuesta=d=>.114*Math.min(1,Math.max(0,(d+21.2)/1.86))
export function pisoCuesta(x,z){
  const s=x-baseCuesta[0],d=z-baseCuesta[1]
  if(d<seccionesCuesta[0][0]||d>seccionesCuesta.at(-1)[0]||s< -14||s>12.4)return 0
  const [,a,b,h]=seccionCuesta(d)
  if(s<a||s>b)return 0
  return h+(s-a<anchoBanda||b-s<anchoBanda?aceraCuesta(d):lomo(d))
}
