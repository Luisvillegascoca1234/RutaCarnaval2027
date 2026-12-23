import { limitesMonumentos, monumentosFaro } from './monumentosFaro'
import { limitesPortada, portadaFaro } from './portadaFaro'
import { limitesJardin, mobiliarioFaro } from './jardinesFaro'
import { estanqueFaro, limitesEstanque } from './estanqueFaro'
import { limitesReja, rejaPlata } from './rejaFaro'
import {
  centroFaro, giroFaro, surFaro, norteFaro, esteFaro, rasanteFaro,
  explanada, arranque, bajada, desniveles, terrenoFaro,
} from './pisoConchupata'
import { barrera, cal, guinda, hierro, marfil, piedra, pretil, rojo, sillares, sombra } from './piezasConchupata'
import * as M from './oeste/materia'
import { limitesTerraza, terrazaDelFaro } from './terrazaFaro'
import { faro } from './faro'

const loseta=0xcabbab, rosa=0xbc8578, base=0xb4a48f, gris=0x928471
const oeste=-61.17, remate=37.15, fin=18.946
const punta=esteFaro(arranque-1e-6)
// Colores de todas las piezas del paseo, por materia.
export const materiaFaro={mapa:M.tabla(
  [M.CAL,[cal,marfil,0xddcbb0,0xdecfb5,0xf0e7d8,0xf7f1e4,0xd9cdbd,0xd9cdb9]],
  [M.ESTUCO,[rojo,guinda,0x8b3032,0xe0a344,0xf0bd60,0x79a2b4,0x648597,0x83a275,0x72432e]],
  [M.LABRADA,[piedra,gris,0x9b907e,0xa19380,0x716858,0xd3c3aa,0xad9e84,0xbfae92,0x8b7e68,0xc9b388,0x928977,
    0x666869,0x626365,0xbda991,0xb8a58f,0xb9ab9b,0xc5b4a2,0xc3ac99,0xbcb99e]],
  [M.PIEDRA,[0x847866]],
  [M.ROMBO,[loseta,rosa,base,0xc6b5a5,0xc2ad9b]],
  [M.MADERA,[0xb78354,0xc89760,0x977046,0xb4a088,0xc5b091,0x978771,0x5a493a]],
  [M.CHAPA,[hierro,sombra,0xa3a29c,0x535951,0x473c37,0x889594]],
  [M.BRONCE,[0x544631,0x957447,0x695744,0x564537,0x40372f,0x746149,0x907854,0x5a4631,0x5e4734]],
  [M.AGUA,[0xb5d5d4,0xb3d2d5,0x709397,0x769ca1]],
  [M.TIERRA,[0x6f5643]],
)}

// Juntas y grecas de los paños en la plaza. Los escalones rojos de
// cada dibujo unen los cuatro rombos en torno a una baldosa clara.
function dibujo(x,z,i,j){
  const color=(i*7+j*3)%5?loseta:0xc6b5a5
  if(x>9)return (i+j)%12<3?rosa:color
  if(x< -47.1 || z< -3.92 || z>12.16 || x> -22.413)
    return (i%12===0 || j%12===0)?0xc2ad9b:color
  const u=Math.abs((i%12)-6), v=Math.abs((j%12)-6)
  if(u+v===6 || (u<3&&v<3&&(u+v>1)))return rosa
  return color
}

function pavimento(g){
  // Corte de las dos primeras bandas bajo el encuentro oblicuo con
  // el mirador que da a La Plata. La llegada de la escalera oriental
  // tiene su propio pavimento y no recibe las losetas de esta malla.
  const minimo=s=>Math.max(norteFaro(s),arranque+(s-punta)/.157)
  const n=126,m=47
  const fila=i=>{
    const s=oeste+(punta-oeste)*i/n,b=minimo(s)
    return Array.from({length:m+1},(_,j)=>{
      const d=Math.max(b,arranque-(m-j)*.752)
      return [s,rasanteFaro(s,Math.min(d,arranque-.0001)),d]
    })
  }
  let anterior=fila(0)
  for(let i=1;i<=n;i++){
    const tramo=fila(i)
    for(let j=1;j<=m;j++){
      const [x,,z]=tramo[j]
      if(tramo[j-1][2]===z&&anterior[j][2]===anterior[j-1][2])continue
      g.paño(anterior[j-1],anterior[j],tramo[j],tramo[j-1],dibujo(x,z,i,j))
    }
    anterior=tramo
  }
  const recta=(x,z)=>[x,rasanteFaro(x,z),z]
  const panel=(a,b,z,t,c)=>g.paño(recta(a,z),recta(a,t),recta(b,t),recta(b,z),c)
  const cortes=[oeste,-60,-58,-56,-54,-52,-49,-46,-43,-40,-37,-34,-31,-28,-25,-22.91,
    -20,-17,-14,-11,-8,-5,-2,1,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,bajada.fin,35,remate]
    .filter(s=>!desniveles.some(([a,b])=>s>a-.4&&s<b+.4)).concat(desniveles.flatMap(([a,b])=>[a,b])).sort((a,b)=>a-b)
  for(let i=1;i<cortes.length;i++){
    const a=cortes[i-1],b=cortes[i]
    if(!desniveles.some(([x])=>x===a))
      for(let j=0;j<6;j++)panel(a,b,arranque+(fin-arranque)*j/6,arranque+(fin-arranque)*(j+1)/6,
        j===1||j===5?rosa:loseta)
    const q=(x,k)=>recta(x,fin+(surFaro(x)-fin)*k/8)
    for(let k=0;k<8;k++)
      g.paño(q(a,k),q(a,k+1),q(b,k+1),q(b,k),i%3===0||k===6?rosa:base)
    const A=q(a,8),B=q(b,8)
    g.paño(A,B,[b,B[1]-.29,B[2]],[a,A[1]-.29,A[2]],gris)
  }
  for(const [a,b,n,alto,bajo] of desniveles){
    const paso=(b-a)/n,h=(alto-bajo)/n
    for(let j=0;j<n;j++){
      const x=a+j*paso,t=x+paso,v=alto-j*h
      g.paño([x,v,arranque],[x,v,fin],[t,v,fin],[t,v,arranque],loseta)
      g.paño([t,v,arranque],[t,v,fin],[t,v-h,fin],[t,v-h,arranque],rosa)
      g.paño([t-.052,v+.002,arranque],[t-.052,v+.002,fin],[t,v,fin],[t,v,arranque],cal)
    }
  }
}

function barandaBaja(g,a,b){
  // El pie del muro sigue la ladera por tramos y queda siempre enterrado.
  const tramos=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/6)
  for(let k=0;k<tramos;k++){
    const p=t=>[a[0]+(b[0]-a[0])*t/tramos,a[1]+(b[1]-a[1])*t/tramos]
    const l=p(k),r=p(k+1),suelo=Math.min(terrenoFaro(...l),terrenoFaro(...r),
      ...[l,r].flatMap(([s,d])=>[terrenoFaro(s+1.4,d),terrenoFaro(s,d-1.4),d>13?rasanteFaro(s,arranque):explanada]))
    sillares(g,l,r,suelo-.42,explanada+.288,Math.round(a[0]*875)+k*31,false,.543)
  }
  const A=[a[0],explanada+.812,a[1]],B=[b[0],explanada+.812,b[1]]
  pretil(g,A,B,.387,.625,rojo)
  pretil(g,[A[0],A[1]+.085,A[2]],[B[0],B[1]+.085,B[2]],.453,.096,cal)
  const n=Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/3.32)
  for(let k=0;k<=n;k++){
    const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n
    g.caja(x,explanada+.527,z,.468,1.074,.477,guinda)
    g.caja(x,explanada+1.084,z,.519,.104,.537,rojo)
  }
}

const norte=[28.399,norteFaro(28.399)], este=[punta,arranque]
const bordes=[[[ -11.64,norteFaro(-11.64)],norte],[norte,este],[[4.63,arranque],este]]

export function paseoConchupata(conjunto){
  conjunto(...centroFaro,giroFaro,disco=>{
    limitesTerraza(disco)
    limitesJardin(disco)
    limitesEstanque(disco)
    limitesReja(disco)
    limitesPortada(disco)
    limitesMonumentos(disco)
    for(const [a,b] of bordes)barrera(disco,a,b,.357)
    return g=>{
      pavimento(g)
      for(const [a,b] of bordes)barandaBaja(g,a,b)
      terrazaDelFaro(g)
      mobiliarioFaro(g)
      estanqueFaro(g)
      rejaPlata(g)
      portadaFaro(g)
      monumentosFaro(g)
      faro(g)
    }
  },{cotaAbsoluta:true,materia:materiaFaro})
}
