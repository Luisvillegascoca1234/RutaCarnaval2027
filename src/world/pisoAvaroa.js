import { altitude } from './grade.js'

// Parque Eduardo Avaroa, OSM 93271247. En este plano s crece al este
// y d al sur. Ajuste del cordón a los ejes de Tupiza y Presidente Montes.
export const centroAvaroa=[-840,640]
export const puntoAvaroa=(s,d)=>[centroAvaroa[0]+s,centroAvaroa[1]+d]
export const bordeAvaroa=[
  [-39.938,20.575],[-25.303,-38.062],[-23.783,-39.65],[20.57,-45.62],[23.17,-41.58],
  [25.31,-2.3],[24.66,42.82],[24.258,43.729],[19.617,43.693],[3.392,46.037],
  [1.71,45.45],[3.3,40.28],[3.41,35.53],[.26,30.42],[-3.49,28.3],[-8.71,28.28],
  [-18.34,30.15],[-38.07,22.14],
]
export const terrenoAvaroa=(s,d)=>altitude(centroAvaroa[0]+s,centroAvaroa[1]+d)
export const subidaAvaroa=.946, retiroAvaroa=20.346, arranqueAvaroa=22.772
export const norteAvaroa=s=>-36.577-.13*s
export const surAvaroa=s=>40.164+.124*s
export const accesosAvaroa=[[-35.43,-31.2],[37.851,41.929]]
export const puenteTopater={s:17.213,d:-.082,mitad:1.471,extremo:6.213,flecha:1.482}
const limite=t=>Math.min(1,Math.max(0,t))
const rasante=terrenoAvaroa(12,0)
export const aceraAvaroa=.115
// Igualar la rasante alrededor de la fuente. El ajuste se desvanece
// antes de las dos escaleras. Hacia Presidente Montes el paseo deja la
// terraza y sigue el talud, que sube unos diez metros en cuarenta.
export function parqueAvaroa(s,d){
  const agua=limite((31-Math.abs(d))/22)
  return .136+limite((s+21)/21)*Math.max(0,subidaAvaroa+agua*(rasante-terrenoAvaroa(s,d)))
}

// La altura de los pretiles y la malla de paso usan la misma parábola.
export function arcoTopater(d){
  const t=(d-puenteTopater.d)/puenteTopater.extremo
  return puenteTopater.flecha*Math.max(0,1-t*t)
}

export function pisoAvaroa(x,z){
  const s=x-centroAvaroa[0],d=z-centroAvaroa[1]
  if(s< -40||s>25.31||d< -45.62||d>46.04)return 0
  if(s>retiroAvaroa&&s<=arranqueAvaroa&&accesosAvaroa.some(([a,b])=>d>=a&&d<=b)){
    return aceraAvaroa+(parqueAvaroa(retiroAvaroa,d)-aceraAvaroa)*(arranqueAvaroa-s)/(arranqueAvaroa-retiroAvaroa)
  }
  if(s>=-21&&s<=retiroAvaroa&&d>=norteAvaroa(s)&&d<=surAvaroa(s)){
    const alza=Math.abs(s-puenteTopater.s)<=puenteTopater.mitad?arcoTopater(d):0
    return parqueAvaroa(s,d)+alza
  }
  let dentro=false
  for(let i=0,j=bordeAvaroa.length-1;i<bordeAvaroa.length;j=i++){
    const [a,u]=bordeAvaroa[i],[b,v]=bordeAvaroa[j]
    if((u>d)!==(v>d)&&s<a+(b-a)*(d-u)/(v-u))dentro=!dentro
  }
  return dentro?aceraAvaroa:0
}
