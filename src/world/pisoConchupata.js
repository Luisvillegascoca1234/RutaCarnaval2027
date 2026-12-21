import { pisoAvaroa } from './pisoAvaroa.js'
import { pisoCuesta } from './pisoCuesta.js'
import { altitude } from './grade.js'

// Base local de la plataforma del Faro (OSM 502239024). s crece hacia
// La Plata, d hacia las escaleras dobles y la calle Montesinos.
// Las cotas de las dos terrazas se estiman a partir de las fotos.
export const centroFaro = [-831.37,734.89], giroFaro = .393
const u = Math.cos(giroFaro), v = Math.sin(giroFaro)
export const puntoFaro = (s,d) => [centroFaro[0]+u*s-v*d, centroFaro[1]+v*s+u*d]
export const terrenoFaro = (s,d) => altitude(centroFaro[0]+u*s-v*d, centroFaro[1]+v*s+u*d)
const recorte = t => Math.min(1,Math.max(0,t))
export const explanada = 10.117, terraza = 14.672
export const murosFaro = {oeste:-9.392,este:8.814,norte:-11.24,sur:9.642}
export const arranque = 14.016
export const gradasFaro = {
  oeste:-9.631,izquierda:.383,derecha:2.31,este:9.467,
  fondo:11.518,nOeste:28,nEste:25,
}
export const desniveles = [
  [15.38,16.708,2,9.864], [24.817,26.148,2,9.58], [30.617,32.537,3,9.173],
]
export const surFaro = s => 26.037-.022*s+Math.max(0,-s-22.91)*.131
export const norteFaro = s => -18.417+.152*Math.max(s,-18)
export const esteFaro = d => d<arranque ? 32.824+.157*(d-arranque) : 37.15
// Banco curvo frente al afloramiento. La abertura del costado norte
// da acceso al árbol por cinco gradas.
export const jardinFaro = {
  oeste:17.472,este:28.971,norte:5.372,sur:11.329,
  izq:19.69,der:21.861,pie:3.426,h:.764,
}

export function accesoFaro(s) {
  let y=explanada
  for(const [a,b,,h] of desniveles){
    if(s<=a)break
    if(s<b)return y+(h-y)*(s-a)/(b-a)
    y=h
  }
  return y
}

// La salida de las gradas y la calzada peatonal confluyen sin peldaño
// en las dos esquinas. Entre ambas queda el paso paralelo a la reja.
export function rasanteFaro(s,d) {
  let y=explanada
  if(d>=arranque){
    const rampa=explanada-(explanada-9.173)*recorte((s-15.38)/17.157)
    const y0=accesoFaro(s)
    y=y0+(rampa-y0)*recorte((d-18.946)/3.21)
  }
  const borde=recorte(Math.min((s+61.17)/9.166,(surFaro(s)-d)/6.23,
    d>=arranque?(37.15-s)/4.613:1))
  if(borde===1)return y
  const h=terrenoFaro(s,d)+.111
  return h+(y-h)*borde
}

export function alturaFaro(s,d){
  const {oeste,este,norte,sur}=murosFaro, a=gradasFaro
  if(d>=norte&&d<=sur&&s>=oeste&&s<=este)return terraza
  if(d>=sur&&d<=a.fondo&&s>=a.oeste&&s<=a.este){
    const t=s<a.izquierda?(s-a.oeste)/(a.izquierda-a.oeste):(a.este-s)/(a.este-a.derecha)
    return explanada+(terraza-explanada)*Math.min(1,t)
  }
  const j=jardinFaro
  if(s>=j.oeste&&s<=j.este&&d<=j.sur&&d>=j.pie){
    if(d>=j.norte)return explanada+j.h
    if(s>=j.izq&&s<=j.der)return explanada+j.h*(d-j.pie)/(j.norte-j.pie)
  }
  return rasanteFaro(s,d)
}

export function pisoConchupata(x,z){
  if(z<687)return pisoAvaroa(x,z)
  if (x> -814&&x< -787&&z>687&&z<746){
    const rampa=pisoCuesta(x,z)
    if(rampa)return rampa
  }
  if(x< -903||x> -793||z<690||z>774)return 0
  const a=x-centroFaro[0], b=z-centroFaro[1]
  const s=u*a+v*b,d=u*b-v*a
  if(s< -61.17||s>esteFaro(d)||d<norteFaro(s)||d>surFaro(s))return 0
  return alturaFaro(s,d)-altitude(x,z)
}
