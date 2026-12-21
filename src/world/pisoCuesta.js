import { altitude } from './grade.js'

// La Plata (314860179) sube por el oeste del paredón mientras
// Herrera (61506922) sigue al pie de la peña. Cada sección contiene
// la ordenada local, los dos bordes y la cota de la calzada alta.
// Sólo la separación de las calzadas está cartografiada. La cota sube
// sin rellanos del pie de la peña al cruce con Montesinos; el alto del
// paredón entre ambas se comprueba con los sillares y la puerta alta.
export const baseCuesta=[-800,710]
export const sueloCuesta=(x,d)=>altitude(x+baseCuesta[0],d+baseCuesta[1])
export const seccionesCuesta=[
  [-22.724,-13.69,-3.671,10.2],[-20.62,-12.408,-3.148,10.42],
  [-17.93,-11.176,-2.166,10.74],[-14.265,-9.495,-.335,11.16],
  [-8.89,-6.891,2.342,11.79],[-2.494,-3.507,5.528,12.52],
  [3.482,-.237,8.461,13.18],[7.642,1.091,8.215,13.58],
  [12.073,1.114,8.112,13.9],[15.928,1.087,8.712,14.12],
  [17.477,.597,10.491,14.18],
  [18.04,.312,12.304,14.2],[22.747,-.562,11.268,14.34],
  [25.5,-1.086,10.669,14.42],[27.768,-1.621,10.172,14.49],
  [31.512,-2.536,9.359,14.6],[33.267,-2.955,8.982,14.65],[35.235,-3.43,8.544,14.7],
]

export const anchoBanda=.973
// La acera del lado de las casas se abre hasta la de Montesinos.
export const bandaCasas=d=>anchoBanda+1.72*Math.min(1,Math.max(0,(d-30.4)/4.2))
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
// En los dos extremos la losa se posa en la calle, con su inclinación.
const encuentro=7.4,primera=seccionesCuesta[0][0],ultima=seccionesCuesta.at(-1)[0]
export function nivelCuesta(x,d){
  const suelo=sueloCuesta(x,d),cota=seccionCuesta(d)[3]
  const t=Math.min(1,Math.max(0,Math.min(d-primera,ultima-d)/encuentro))
  return suelo+.021+Math.max(0,cota-suelo-.021)*t
}
export const lomo=d=>.096*Math.max(0,1-Math.abs(d+13.186)/.518)
export const aceraCuesta=d=>.114*Math.min(1,Math.max(0,(d+21.2)/1.86))
export function pisoCuesta(x,z){
  const s=x-baseCuesta[0],d=z-baseCuesta[1]
  if(d<seccionesCuesta[0][0]||d>seccionesCuesta.at(-1)[0]||s< -14||s>12.4)return 0
  const [,a,b]=seccionCuesta(d)
  if(s<a||s>b)return 0
  return nivelCuesta(s,d)-sueloCuesta(s,d)+(s-a<anchoBanda||b-s<bandaCasas(d)?aceraCuesta(d):lomo(d))
}
