import { terraza } from './pisoConchupata'
import { cal, guinda, hierro, lados, marfil, rojo } from './piezasConchupata'

const { cos,sin,PI }=Math
const x=-2.286,z=-.791, y=terraza+.896
const sillar=0xad9e84, granate=0x8b3032, albero=0xddcbb0, cobre=0x695744

// El cuerpo de planta cuadrada mira al estanque. Sobre él hay un
// octógono liso, el tambor acanalado, el cono y la linterna de vidrio.
function zocalo(g){
  const {caja,paño,tubo}=g
  for(let j=0;j<4;j++){
    const b=6.074-j*.696
    caja(x,terraza+.224*j+.113,z,b,.226,b,sillar)
    caja(x,terraza+.224*(j+1),z,b+.027,.041,b+.027,0xbfae92)
    for(const s of lados)for(let k=1;k<7;k++){
      const a=(k/7-.5)*b
      caja(x+a,terraza+.224*j+.105,z+s*(b/2+.002),.015,.17,.013,0x8b7e68)
      caja(x+s*(b/2+.002),terraza+.224*j+.105,z+a,.013,.17,.015,0x8b7e68)
    }
  }
  caja(x,y+1.926,z,3.448,3.852,3.491,cal)
  for(const i of lados)for(const j of lados){
    const a=x+i*1.577,b=z+j*1.591
    tubo(a,y+1.919,b,.232,3.842,cal)
    for(const h of [.084,.196,2.159,3.723,3.846]){
      tubo(a,y+h,b,.297,.114,rojo)
      tubo(a,y+h+.052,b,.311,.054,granate)
    }
    caja(a,y+3.984,b,.334,.142,.278,hierro,i*.426,-.237)
    caja(a,y+4.013,b-.106,.232,.091,.136,albero,i*.426,-.237)
  }
  for(const h of [2.173,3.818]){
    caja(x,y+h,z,3.623,.079,3.679,guinda)
    caja(x,y+h+.071,z,3.68,.092,3.703,rojo)
  }
  for(const i of lados){
    for(const j of lados){
      caja(x+i*1.761,y+3.014+j*.529,z,.081,.126,1.254,granate)
      caja(x+i*1.761,y+3.014,z+j*.564,.079,1.126,.126,granate)
      caja(x+j*.564,y+3.014,z+i*1.775,.126,1.126,.079,granate)
      caja(x,y+3.014+j*.529,z+i*1.775,1.254,.126,.081,granate)
    }
  }
  // Placa de bronce sobre la entrada, con sus cuatro anclajes.
  caja(x-1.749,y+3.014,z,.06,.89,.956,0x544631)
  caja(x-1.783,y+3.014,z,.013,.82,.882,0x957447)
  for(const i of lados)for(const j of lados)g.globo(x-1.795,y+3.014+i*.379,z+j*.411,.021,albero)
  for(let k=0;k<10;k++)caja(x-1.793,y+3.324-k*.065,z,.009,k===0?.031:.017,k===0||k===9?.364:.721,cobre)
  // Portillo de dintel semicircular del lado de la plazoleta.
  const p=(d,h)=>[x-1.759,y+h,z+d]
  const arco=(t,r)=>p(cos(t)*r,1.284+sin(t)*r)
  caja(x-1.751,y+.672,z,.051,1.341,.703,0xb4a088)
  for(const s of lados)caja(x-1.783,y+.674,z+s*.364,.032,1.349,.063,cobre)
  for(let j=0;j<14;j++){
    const a=PI*j/14,b=PI*(j+1)/14
    paño(arco(a,.328),arco(b,.328),p(0,1.215),p(0,1.215),0xc5b091)
    paño(arco(a,.328),arco(b,.328),arco(b,.39),arco(a,.39),cobre)
  }
  for(let i=-2;i<=2;i++)caja(x-1.784,y+.661,z+i*.116,.021,1.292,.018,0x978771)
}

// Radios de las secciones de transición, expresados sobre los vértices.
function anillo(g,n,h,a,k,b,color){
  const p=(i,h,r)=>[x+r*cos((2*i-1)*PI/n),y+h,z+r*sin((2*i-1)*PI/n)]
  for(let i=0;i<n;i++)g.paño(p(i,h,a),p(i,k,b),p(i+1,k,b),p(i+1,h,a),color)
}

function tambor(g){
  anillo(g,8,3.892,1.8,6.87,1.612,cal)
  for(const [h,r,c] of [[6.761,1.671,rojo],[6.845,1.748,guinda],[6.929,1.809,rojo]]){
    anillo(g,8,h,r,h+.087,r,c)
    anillo(g,8,h,r,h,r-.18,guinda)
  }
  anillo(g,8,7.014,1.809,7.014,1.387,marfil)
  anillo(g,24,6.979,1.36,10.393,1.323,cal)
  for(let i=0;i<20;i++){
    const a=2*PI*i/20
    g.tubo(x+1.27*cos(a),y+8.652,z+1.27*sin(a),.225,3.316,cal)
    g.tubo(x+1.276*cos(a),y+10.327,z+1.276*sin(a),.245,.106,granate)
  }
  anillo(g,24,10.29,1.485,10.44,1.484,rojo)
  anillo(g,24,10.439,1.484,10.458,1.351,guinda)
  anillo(g,24,10.457,1.351,12.634,.991,cal)
  anillo(g,24,12.533,1.074,12.629,1.068,albero)
  anillo(g,24,12.621,1.071,12.673,.795,marfil)
}

function linterna(g){
  const p=(i,r,h)=>[x+r*cos(i*PI/6),y+h,z+r*sin(i*PI/6)]
  const fajas=[[.883,12.62],[1.023,12.932],[1.119,13.329],[1.064,13.717],
    [.912,14.046],[.51,14.433],[.112,14.838]]
  const vidrio=[0x637580,0xa9b6ba,0x9ca8aa,0xb2c0bd,0xadbaba,0x99acb1]
  for(let i=0;i<12;i++)for(let j=1;j<fajas.length;j++){
    const a=p(i,...fajas[j-1]),b=p(i,...fajas[j]),c=p(i+1,...fajas[j])
    g.paño(a,b,c,p(i+1,...fajas[j-1]),(i+j)%5?vidrio[j-1]:0xcad5d5)
    g.viga(a,b,.034,0x5d6061)
    g.viga(b,c,.035,0x646564)
  }
  g.tubo(x,y+16.349,z,.043,3.27,0x595751)
  g.globo(x,y+18.039,z,.073,0xdcb957)
}

export function faro(g){
  zocalo(g)
  tambor(g)
  linterna(g)
  const p=(i,j)=>{
    const t=i/16
    return [x-.039-2.658*t+(.043+.054*j)*sin(t*11.89),y+17.92-.622*j-.351*t+(.073+.148*t)*sin(t*8.56),
      z-1.936*t+(.193+.083*j)*sin(t*10.38)]
  }
  for(let i=0;i<16;i++)for(const [j,c] of [0xcf2529,0xf4c239,0x27804c].entries())
    g.paño(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),c)
}
