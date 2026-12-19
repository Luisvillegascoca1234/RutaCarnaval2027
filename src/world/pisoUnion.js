// La pérgola, las dos terrazas y el jardín están cuatro escalones por
// encima de la acera de 6 de Octubre. s apunta hacia Rodríguez y d al
// oeste. Las calles laterales no cortan la terraza en ángulo recto.
export const anguloUnion=Math.atan2(100.58,-14.34), desnivel=.72
const u=Math.cos(anguloUnion),v=Math.sin(anguloUnion)
export const puntoUnion=(s,d)=>[-522.68+u*s-v*d,270.37+v*s+u*d]
export const entradasEste=[[9.6,14.9],[86.7,92.1]]
export const entradasCostado=[[10.4,15.08],[32.61,37.64]]
export const norte=d=>4.322+.173*d
export const sur=d=>97.384+.145*d
const dentro=(t,entradas)=>entradas.some(([a,b])=>t>=a&&t<=b)

function local(x,z) {
  if(x< -591||x> -518||z<265||z>376)return
  const dx=x+522.68,dz=z-270.37
  return [u*dx+v*dz,u*dz-v*dx]
}

export function enUnion(x,z){
  const p=local(x,z)
  return p && p[1]>=-2.9 && p[1]<46.3 && p[0]>.171*p[1]-2 && p[0]<101.59+.145*p[1]+2
}

export function pisoUnion(x,z) {
  const p=local(x,z)
  if(!p)return 0
  const [s,d]=p, a=norte(d), b=sur(d)
  if(d>=2.4 && d<42.45 && s>=a && s<=b)return .123+desnivel
  if(d>=.72 && d<2.4 && dentro(s,entradasEste))return .123+desnivel*(d-.72)/1.68
  const t=Math.min(s-a,b-s)
  if(t<0 && t>-1.68 && dentro(d,entradasCostado))return .123+desnivel*(1+t/1.68)
  return 0
}
