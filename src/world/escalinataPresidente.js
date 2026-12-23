import {
  basePresidente, anguloPresidente, primero, ultimo, vuelosPresidente, lateral,
  nivelPresidente, terrenoPresidente,
} from './pisoPresidente'
import { barrera, cal, hierro, lados, pretil } from './piezasConchupata'
import * as M from './oeste/materia'

const crema=0xe3c89f, teja=0xb4543b, rosa=0xac6751, tierra=0x8f735a, gris=0x937663
// Cemento pintado y pisado en las gradas; revoque en el cantero.
const materia={mapa:M.tabla(
  [M.HORMIGON,[0xb69383,0xb87456,0xbb7a5b,rosa,gris,0x978175,0xab8172,0xd39876]],
  [M.ESTUCO,[teja,0xd38b68,0xa76b47]],
  [M.CAL,[crema]],[M.TIERRA,[tierra]],[M.CHAPA,[hierro,0x847254]],
)}
const medio=1.151, ultima=27.814
const macizos=[primero+.114,8.263,10.768,13.946,16.781,19.205,22.161,24.564,ultima]
const cintas=[-lateral,-2.373,-medio,medio,2.367,lateral]
const arboles=[[7.165,11.561],[14.721,9.428],[21.465,10.385],[25.426,8.993]]

function escalon(g,a,b,h,k,descanso=false){
  const p=(s,d,y)=>[s,y+terrenoPresidente(s,d)-terrenoPresidente(s),d]
  for(let j=1;j<cintas.length;j++){
    const d=cintas[j-1],e=cintas[j]
    const tono=descanso?0xb69383:j%2?0xb87456:0xbb7a5b
    const A=p(a,d,k),B=p(a,e,k)
    g.paño(A,B,p(b,e,k),p(b,d,k),tono)
    if(!descanso)g.paño(p(a,d,h),p(a,e,h),B,A,rosa)
    g.paño(A,B,p(a+.047,e,k+.004),p(a+.047,d,k+.004),descanso?0x978175:gris)
    if(j!==3)g.paño(A,p(a,d+.015,k+.003),p(b,d+.015,k+.003),p(b,d,k),gris)
  }
  for(const d of [-lateral,lateral]){
    const A=p(a,d,k),B=p(b,d,k)
    g.paño(A,B,[b,B[1]-1.359,d],[a,A[1]-1.359,d],rosa)
  }
}

function jardinera(g,a,b){
  const {paño,caja}=g
  const y=nivelPresidente(b)+.241
  const A=[a,y,-medio],B=[b,y,-medio],C=[b,y,medio],D=[a,y,medio]
  paño(D,C,B,A,tierra)
  for(const [u,v] of [[A,B],[B,C],[C,D],[D,A]]){
    const p=([s,h,d])=>[s,h+.153,d]
    // El muro acaba bajo la albardilla: a la misma altura se peleaban.
    const bajo=([x,h,z])=>[x,h-.02,z]
    pretil(g,bajo(p(u)),bajo(p(v)),.207,1.624,crema)
    pretil(g,p(u),p(v),.227,.182,teja)
  }
  for(const k of lados)for(let i=a+.114;i<b;i+=.208)
    caja(i,y+.069,k*medio,.014,.163,.239,0xd38b68)
  if(a===macizos[0]){
    for(let i=-6;i<=6;i++)caja(a-.108,y-.349,i*.166,.026,.664,.031,0xa76b47)
    caja(a-.114,y-.328,0,.394,.357,.048,0xc7aa73)
  }
}

function luz(g,s,d){
  const y=nivelPresidente(s,d)
  g.tubo(s,y+1.759,d,.043,3.65,hierro)
  g.tubo(s,y+.371,d,.091,.814,hierro)
  for(const h of [.091,.754,.823,3.276,3.346])g.tubo(s,y+h,d,.118,.064,0x847254)
  g.globo(s,y+3.646,d,.211,cal,.292)
  g.tubo(s,y+3.93,d,.236,.082,0x726044)
  g.globo(s,y+4.002,d,.113,hierro,.128)
}

// El umbral de la puerta en ochava se apoya en un rellano horizontal
// sobre la acera inclinada de Caro. La escalera pasa por su derecha.
const umbral=[[4.6,-6.35],[7.42,-3.77],[4.872,-3.675]]
function rellano(g){
  const cota=Math.max(...umbral.map(([s,d])=>terrenoPresidente(s,d)))+.113
  const [a,b,c]=umbral.map(([s,d])=>[s,cota,d])
  const pie=([s,,d])=>[s,terrenoPresidente(s,d)-.4,d]
  g.paño(a,b,c,a,0xab8172)
  for(const [u,v] of [[a,c],[b,c]]){
    g.paño(u,v,pie(v),pie(u),rosa)
    pretil(g,u,v,.073,.082,0xd39876)
  }
}

// Los dos vuelos bordean el cantero. El carril del medio queda
// libre arriba, junto al paso de Montesinos, y al pie en Caro.
export function escalinataPresidente(conjunto){
  conjunto(...basePresidente,anguloPresidente,(disco,arbol)=>{
    barrera(disco,umbral[0],umbral[2],.209)
    barrera(disco,umbral[2],umbral[1],.197)
    for(const d of [-5.477,-4.967,-4.457])disco(5.273,d,.469)
    disco(5.932,-4.228,.426)
    for(const s of [-.763,0,.763])
      barrera(disco,[macizos[0]+.417,s],[ultima-.396,s],.602)
    for(const [s,h] of arboles)arbol(s,0,h,'copa')
    const luces=[[5.083,-1.381],[5.071,1.412],[13.215,-1.329],[19.866,1.385],[26.761,-1.341]]
    for(const [s,d] of luces)disco(s,d,.285)
    for(const k of lados)barrera(disco,[primero,k*3.687],[ultimo-.162,k*3.687],.228)
    return g=>{
      rellano(g)
      let s=primero,y=nivelPresidente(primero)
      for(const [a,b,n] of vuelosPresidente){
        if(a>s)escalon(g,s,a,y,y,true)
        const paso=(b-a)/n,h=(nivelPresidente(b)-y)/n
        for(let i=0;i<n;i++)
          escalon(g,a+i*paso,a+(i+1)*paso,y+i*h,y+(i+1)*h)
        s=b
        y=nivelPresidente(s)
      }
      escalon(g,s,ultimo,y,nivelPresidente(ultimo),true)
      for(const k of lados){
        const d=3.686*k
        for(const [a,b] of [[primero,10.312],[10.312,13.927],[13.927,18.84],[18.84,21.593],
          [21.593,26.311],[26.311,ultimo]]){
          const p=s=>[s,nivelPresidente(s,d)+.143,d]
          pretil(g,p(a),p(b),.183,.448,teja)
        }
      }
      for(let j=1;j<macizos.length;j++)jardinera(g,macizos[j-1],macizos[j])
      for(const [s,d] of luces)luz(g,s,d)
    }
  },{cotaAbsoluta:true,materia})
}
