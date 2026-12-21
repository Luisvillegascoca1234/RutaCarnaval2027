import { pisoAvaroa } from './pisoAvaroa.js'
import { pisoCuesta } from './pisoCuesta.js'
import { altitude } from './grade.js'

// Base local de la plataforma del Faro (OSM 502239024). s crece hacia
// La Plata, d hacia las escaleras dobles y la calle Montesinos.
// La explanada se apoya en la cota de Presidente Montes (+21 m sobre el
// llano). El alto de la terraza sobre ella se estima en las fotos.
export const centroFaro = [-831.37,734.89], giroFaro = .393
const u = Math.cos(giroFaro), v = Math.sin(giroFaro)
export const puntoFaro = (s,d) => [centroFaro[0]+u*s-v*d, centroFaro[1]+v*s+u*d]
export const terrenoFaro = (s,d) => altitude(centroFaro[0]+u*s-v*d, centroFaro[1]+v*s+u*d)
const recorte = t => Math.min(1,Math.max(0,t))
export const explanada = 21.2, terraza = explanada+4.555
export const murosFaro = {oeste:-9.392,este:8.814,norte:-11.24,sur:9.642}
export const arranque = 14.016
export const gradasFaro = {
  oeste:-9.631,izquierda:.383,derecha:2.31,este:9.467,
  fondo:11.518,nOeste:28,nEste:25,
}
// Bajada a La Plata. Desde la terraza se cuentan grupos de una, dos, tres
// y tres gradas. Los descansos absorben en rampa el resto del desnivel.
export const bajada = { inicio:4, fin:33, pie:16.35 }
const contrahuella = .165
const grupos = [[13.2,13.752,1],[17.38,18.486,2],[22.31,23.978,3],[28.84,30.507,3]]
const rampaPaseo = (explanada-bajada.pie-contrahuella*grupos.reduce((n,g)=>n+g[2],0))/
  (bajada.fin-bajada.inicio-grupos.reduce((n,[a,b])=>n+b-a,0))
// Cada fila guarda principio, fin, peldaños y las cotas de los extremos.
export const desniveles = grupos.reduce((filas,[a,b,n])=>{
  const [,antes,,,cota]=filas.at(-1)||[0,bajada.inicio,0,0,explanada]
  const alto=cota-rampaPaseo*(a-antes)
  return [...filas,[a,b,n,alto,alto-contrahuella*n]]
},[])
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
  let y=explanada,x=bajada.inicio
  if(s<=x)return y
  for(const [a,b,,alto,bajo] of desniveles){
    if(s<=a)break
    if(s<b)return alto+(bajo-alto)*(s-a)/(b-a)
    y=bajo
    x=b
  }
  return y-rampaPaseo*(Math.min(s,bajada.fin)-x)
}

// La salida de las gradas y la calzada peatonal confluyen sin peldaño
// en las dos esquinas. Entre ambas queda el paso paralelo a la reja.
export function rasanteFaro(s,d) {
  let y=explanada
  if(d>=arranque){
    const rampa=explanada-(explanada-bajada.pie)*recorte((s-bajada.inicio)/(bajada.fin-bajada.inicio))
    const y0=accesoFaro(s)
    y=y0+(rampa-y0)*recorte((d-18.946)/3.21)
  }
  const borde=recorte(Math.min((s+61.17)/9.166,(surFaro(s)-d)/6.23,
    d>=arranque?(37.15-s)/4.613:1))
  if(borde===1)return y
  const h=terrenoFaro(s,d)+.111
  return h+(y-h)*borde
}

// Losa del portal de Presidente Montes. En OSM 502239024 la plataforma
// sobresale 2,7 m de la reja hacia la calle, y ahí termina también la losa.
export const portal = { alpha:.19, s:-59.332, d:10.612, radio:3.41, umbral:-2.72, vuelo:3.88, paso:.34 }
const cp=Math.cos(portal.alpha), sp=Math.sin(portal.alpha)
export const puntoPortal=(q,b)=>[portal.s+cp*q+sp*b,portal.d-sp*q+cp*b]
export const losaPortal=Math.max(rasanteFaro(...puntoPortal(portal.radio,0))+.035,rasanteFaro(...puntoPortal(0,0))+.15)
const calzada=terrenoFaro(...puntoPortal(portal.umbral-portal.paso,0))
export const gradaPortal=(calzada+losaPortal)/2
export function nivelPortal(s,d){
  const a=s-portal.s,b=d-portal.d,q=cp*a-sp*b,t=Math.abs(sp*a+cp*b)
  if(q>0)return Math.hypot(q,t)<=portal.radio?losaPortal:0
  if(t>portal.vuelo||q<portal.umbral-portal.paso)return 0
  return q<portal.umbral?gradaPortal:losaPortal
}

export function alturaFaro(s,d){
  const puerta=s< -54&&nivelPortal(s,d)
  if(puerta)return puerta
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
  if(s< -61.17){
    const y=nivelPortal(s,d)
    return y&&y-altitude(x,z)
  }
  if(s>esteFaro(d)||d<norteFaro(s)||d>surFaro(s))return 0
  return alturaFaro(s,d)-altitude(x,z)
}
