import { altitude } from './grade.js'

// Escalinata 314860178 de Caro a Montesinos. d positivo apunta a
// la casona de ventanas altas y zócalo de sillería.
export const basePresidente=[-918.04,771.47]
export const anguloPresidente=Math.atan2(-33.25,16.27)
const u=Math.cos(anguloPresidente),v=Math.sin(anguloPresidente)
export const puntoPresidente=(s,d=0)=>[basePresidente[0]+s*u-d*v,basePresidente[1]+s*v+d*u]
export const terrenoPresidente=(s,d=0)=>altitude(...puntoPresidente(s,d))
export const primero=4.341,ultimo=30.096,lateral=3.738
// El primer vuelo queda de frente en Caro. Los descansos altos
// continúan detrás de los árboles y sus longitudes son estimadas.
const cima=terrenoPresidente(ultimo),arranque=terrenoPresidente(primero)
const subida=n=>arranque+(cima-arranque)*n/25
export const vuelosPresidente=[
  [primero,10.312,11,subida(11)],[13.927,18.84,7,subida(18)],[21.593,26.311,7,cima],
]
export const nivelPresidente=(s,d=0)=>{
  let y=terrenoPresidente(primero)
  for(const [a,b,,t] of vuelosPresidente){
    if(s<a)break
    if(s<b){
      y+=(t-y)*(s-a)/(b-a)
      break
    }
    y=t
  }
  return .159+terrenoPresidente(s,d)-terrenoPresidente(s)+y
}

export function pisoPresidente(x,z){
  if(x< -920||x> -901||z<742||z>770)return 0
  const a=x-basePresidente[0],b=z-basePresidente[1]
  const s=a*u+b*v,d=b*u-a*v
  if(s<primero||s>ultimo||Math.abs(d)>lateral)return 0
  return nivelPresidente(s)-terrenoPresidente(s)
}
