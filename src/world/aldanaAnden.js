import { cal, lados } from './potosiNorteCasas'
import { sillares } from './aldanaPiedra'
import { mataViva } from './jardinFachada'

const hierro=0x254974, piedra=0xac8c78, crema=0xd8cdb5, azul=0x376885
const paños=[0xa28575,0xba9d8b,0xb99888,0xb99480,0xad8c7e,0x967869,0xbc9d85]
const tricolor=[0xbd282b,0xe4b622,0x228449]

// Las dos entradas de coches flanquean la portada peatonal. El zócalo
// queda interrumpido en cada portón, con los pilares a ambos lados.
function pilar(g,x,ancho=.615,h=3.037){
  const {box}=g
  box(x,h/2,-.285,ancho,h,.683,piedra)
  sillares(g,x-ancho/2,x+ancho/2,.067,h-.071,paños,.067,.413)
  box(x,h-.286,-.283,ancho+.04,.076,.727,0x8f7062)
  box(x,h+.033,-.277,ancho+.132,.141,.805,0xb79781)
}

function verja(g,a,b,porton=false){
  const {box,panel,line}=g
  const lo=porton?.198:.975,hi=porton?2.348:2.657
  if(!porton){
    box((a+b)/2,.476,-.176,b-a,.952,.343,piedra)
    sillares(g,a,b,.042,.811,paños,.012,.31)
    box((a+b)/2,.921,-.179,b-a,.133,.413,0xbe9a88)
  }
  const n=Math.ceil((b-a)/.153)
  for(let i=0;i<=n;i++){
    const x=a+(b-a)*i/n
    panel(x,(lo+hi)/2,-.147,.033,hi-lo,hierro)
    line(x,hi,x-.052,hi+.124,-.147,.033,hierro)
  }
  for(const y of [lo+.085,hi-.162])box((a+b)/2,y,-.156,b-a,.041,.046,hierro)
  if(porton){
    for(const x of [a,(a+b)/2,b])box(x,(lo+hi)/2,-.163,.072,hi-lo,.092,hierro)
    for(const x of [a,b])line(x,lo+.09,(a+b)/2,hi-.164,-.135,.053,hierro)
  }
}

function verjaNorteAldana(g,detalle){
  const {W,box,panel}=g
  if(!detalle){
    box(2.389,1.621,-2.531,4.781,3.241,5.112,0x335e86)
    box(2.384,3.156,-2.337,4.924,.116,5.706,0x8c9381,-.082)
    for(const x of [1.219,3.552]){
      panel(x,1.552,.062,2.151,2.728,cal,'madera')
      box(x,2.762,.164,2.223,.091,.417,azul,-.231)
    }
    const i=W-10.218,j=W-3.889
    for(const x of [4.926,i,j])pilar(g,x)
    verja(g,5.221,i-.292)
    verja(g,i+.289,j-.289,true)
    verja(g,j+.294,W+.014)
    // Cargas envueltas en lona azul, entre la caseta y el portón.
    for(const [x,b,h] of [[6.12,1.608,1.354],[7.913,1.435,.949]]){
      box(x,h/2+.12,-.493,b,h,1.004,0x295697)
      box(x,h+.135,-.552,b+.055,.106,1.125,0x366bb0,.055)
      for(const s of lados)box(x+s*b*.254,h/2+.122,-.492,.043,h+.182,1.148,0x453f37)
      for(let j=0;j<3;j++)panel(x,.26+j*h*.27,.037,b,.018,0x3d3b38)
    }
    // Matas altas del patio, que asoman sobre el muro.
    for(const [x,d,q,h] of [[1.6,-7.6,1.1,3.7],[3.4,-7.9,1,3.3],[2.5,-9.9,1.3,4.2],[3.6,-11.2,1,3.6]])mataViva(g,x,.1,d,q,h)
  }
}

function verjaSurAldana(g,detalle){
  const {W,box,panel,line}=g
  if(detalle){
    for(let j=0;j<9;j++)panel(.94,.988+j*.109,.123,1.264,.014,0x31608a)
    return
  }
  verja(g,0,W-1.636)
  pilar(g,W-1.496,.391,2.3)
  panel(W-.643,1.161,-.157,1.299,2.072,0x795343,'madera')
  box(.939,.933,-.392,1.312,1.569,.959,0x447899)
  box(.945,1.739,-.383,1.467,.167,1.016,0x235394,-.117)
  // Jardín de tierra al lado sur del paso cubierto.
  box(W/2,.21,-6.141,W,.151,10.634,0x93866a)
  for(const x of [2.82,5.76]){
    box(x,1.891,-4.612,.427,3.611,.449,0x615344)
    for(let j=-2;j<=2;j++)line(x,3.103,x+j*.728,4.262+Math.cos(j)*.463,-4.609,.148,0x685d51)
  }
}

function casetaAndenAldana(g,detalle){
  const {W,box,panel,quad,line,label}=g
  const x=W*.43
  if(!detalle){
    box(W*.5,1.643,-4.384,W,3.279,8.769,0x9db4a3)
    sillares(g,0,W,.1,2.566,[0x89ada0,0x91b09d,0xa5baac,0x83a9a0],.022,.36)
    box(W*.5,2.712,.009,W,.117,.224,0x90aa98)
    quad([0,2.761,.079],[W,2.761,.079],[W,3.101,.079],[x,4.467,.079],0x6388a4)
    quad([0,2.761,.079],[x,4.467,.079],[x,4.467,.079],[0,3.101,.079],0x7290a5)
    for(const a of [0,W]){
      quad([a,3.117,.168],[x,4.556,.168],[x,4.556,-8.868],[a,3.117,-8.868],0x82776c)
      line(a,3.104,x,4.514,.184,.157,0x594b3c)
    }
    return
  }
  for(const [k,txt] of ['15 AÑOS','TRANSFORMANDO','LA VIDA DE LA','GENTE'].entries())
    label(txt,1.179,2.365-.308*k,.102,[1.376,1.954,1.909,1.023][k],.209,0x305988)
  for(const [k,c] of [0x388253,cal,0xbc493d].entries()){
    line(2.238,2.183-k*.155,2.712,2.422-k*.155,.109,.121,c)
    line(2.712,2.422-k*.155,3.67,1.696-k*.155,.11,.121,c)
  }
  for(let i=0;i<5;i++)line(3.71,1.551,3.428+i*.238,1.994+Math.sin(i*.774)*.361,.114,.124,[0x468b77,0xe8be53,0xb64833,0x317593,0x39866a][i])
}

// El nombre de la empresa está pintado sobre la calamina inclinada.
// Sus letras y filetes siguen ambas pendientes en la vista oblicua.
function sigla(g,x,d){
  const pt=(u,v)=>[x+u,4.654+v*.636,d-v]
  const trazo=(a,b,c,e,t,color=cal)=>{
    const s=t/(2*Math.hypot(c-a,e-b)),p=(e-b)*s,q=(a-c)*s
    g.quad(pt(a-p,b-q),pt(c-p,e-q),pt(c+p,e+q),pt(a+p,b+q),color)
  }
  for(const v of [.39,3.874])trazo(-6.457,v,6.457,v,.139,cal)
  for(const a of [-6.399,6.399])trazo(a,.37,a,3.89,.139)
  for(const i of [-1,1])for(let j=0;j<3;j++)trazo(i*6.621,1.358+j*.735,i*(8.602-.528*j),1.358+j*.735,.182,[0xbaba6b,cal,0xe6d270][j])
  trazo(-4.97,.79,-4.97,3.52,.603)
  trazo(-5.21,3.29,-2.11,3.29,.481)
  trazo(-5.21,2.232,-2.618,2.232,.431)
  trazo(-1.43,.998,-1.43,3.304,.519)
  for(const v of [.991,3.295])trazo(-1.448,v,1.48,v,.48)
  trazo(2.09,.814,3.619,3.499,.543)
  trazo(3.575,3.499,5.357,.814,.543)
  trazo(2.786,1.793,4.436,1.793,.397)
}

function anden(g,detalle){
  const {box,quad,panel}=g
  const x=6.019,d=-21.036
  if(!detalle){
    box(x,.083,-11.11,51.827,.158,22.382,0xbdb5a8)
    box(x,2.338,d-4.923,51.733,4.672,9.83,crema)
    const hojas=[0x905d51,0x9e695a,0x886356,0x925849,0x7f685f,0x9a6859,0x7a7571]
    for(let k=0;k<32;k++){
      const a=x-26.296+k*1.644
      quad([a,4.39,d+.31],[a+1.644,4.39,d+.31],[a+1.644,7.824,d-5.078],[a,7.824,d-5.078],hojas[k%hojas.length])
    }
    quad([x-26.296,7.824,d-5.078],[x+26.296,7.824,d-5.078],[x+26.296,4.407,d-10.111],[x-26.296,4.407,d-10.111],0x876254)
    box(x,4.366,d+.26,52.611,.147,.279,0x6e767d)
    sigla(g,-6.918,d+.045)
    for(let k=0;k<18;k++){
      const a=x+(k-8.5)*2.862,b=k===2||k===8||k===12?1.902:1.209
      const puerta=k%3===1||k===8,h=puerta?3.037:2.119
      panel(a,3.312-h/2,d+.049,b,h,puerta?hierro:0x304558,puerta?'madera':'cristal')
      box(a,3.357,d+.113,b+.274,.139,.223,0x9a8a78)
      if(!puerta)box(a,1.16,d+.107,b+.193,.132,.198,0xa79887)
    }
  }else{
    for(let i=-9;i<=9;i++)panel(x+i*2.862,2.195,d+.052,.119,4.053,0xb7a58d)
    for(let k=0;k<21;k++)quad([-19.71,.167,-.212-k],[31.716,.167,-.212-k],[31.716,.167,-.231-k],[-19.71,.167,-.231-k],0xa4998b)
  }
}

function galeria(g,detalle,x){
  const {box,quad,panel}=g
  if(!detalle){
    for(const s of lados){
      const a=x+s*5.579
      box(a,1.912,-4.938,4.617,3.798,6.272,crema)
      box(a,3.54,-4.912,4.851,.127,6.424,cal)
      box(a,3.837,-4.899,5.316,.117,6.919,0x294863)
      for(const t of lados){
        const b=a+t*2.655
        quad([b,3.884,-1.433],[b,3.884,-8.363],[a,5.056,-5.882],[a,5.056,-3.981],azul)
        const d=-4.897+t*3.465
        quad([a-2.66,3.884,d],[a+2.66,3.884,d],[a,5.056,-4.93+t*.952],[a,5.056,-4.93+t*.952],0x477b9d)
      }
      const b=x+3.533*s
      quad([b,3.981,-.402],[x,4.976,-.402],[x,4.976,-21.233],[b,3.981,-21.233],azul)
      box(b,3.94,-10.804,.145,.153,20.944,hierro)
      for(let j=0;j<4;j++){
        const d=-6.686-j*4.32
        box(b,2.079,d,.144,3.742,.147,0x735238)
        box(b,3.631,d,.257,.184,.241,0x8b654a)
        box(x,3.916,d,7.174,.168,.148,0x614935)
        panel(b-.26*s,2.987,d,.347,.77,0x23527a)
      }
      for(let j=0;j<2;j++)panel(a+1.069*(j*2-1),2.009,-1.764,.983,1.632,0x344859,'cristal')
      for(let j=0;j<3;j++)box(a-2.255*s,1.927,-2.998-j*1.757,.103,2.277,.78,0x53636c)
    }
    box(x,.228,-10.517,6.951,.166,20.86,0x9b9487)
    for(const d of [-1.097,-.676,-.254])box(x,.238+d*.109,d,8.465,.235,.434,0xa69b88)
  }else{
    for(const s of lados){
      const a=x+s*5.579
      for(const k of lados)g.frame(a+1.069*k,2.009,-1.687,.975,1.643,cal,.132,.137)
      for(let j=0;j<4;j++)g.flag(x+3.328*s,3.428,-5.367-j*3.796,-s*.942,.581,tricolor)
    }
  }
}

// Cuerpo escalonado del frontón de piedra rosada. El reloj ocupa el
// paño central y las dos hojas de tijera se recogen por separado.
function portada(g,detalle,x) {
  const {box,quad,panel,line,ring}=g
  const z=.156
  if(!detalle){
    for(const a of [x-3.897,x,x+3.897])pilar(g,a,.763,3.586)
    box(x,3.66,-.326,8.822,.282,1.041,0xc2ae97)
    const borde=[[-4.269,4.947],[-3.786,4.976],[-2.643,5.406],[-2.643,5.828],[-1.538,5.828],[0,6.317],
      [1.538,5.828],[2.643,5.828],[2.643,5.406],[3.786,4.976],[4.269,4.947]]
    for(let i=1;i<borde.length;i++){
      const [a,y]=borde[i-1],[b,t]=borde[i]
      quad([x+a,3.782,z],[x+b,3.782,z],[x+b,t,z],[x+a,y,z],0xb29b88)
      quad([x+a,y,z],[x+b,t,z],[x+b,t,-.841],[x+a,y,-.841],0xa98a72)
      line(x+a,y,x+b,t,z+.058,.143,0x8d7765)
    }
    for(const s of lados){
      box(x+s*4.23,4.343,-.319,.075,1.173,.959,piedra)
      box(x+s*1.951,3.376,-.369,3.161,.127,.231,hierro)
      for(const a of [x+s*.473,x+s*3.457])box(a,1.929,-.277,.102,2.942,.134,hierro)
    }
    sillares(g,x-4.254,x+4.254,3.794,1.068,paños,.166,.381)
    sillares(g,x-2.591,x+2.591,4.861,.874,paños,.167,.379)
    // Dos paños plegados en el vano norte y una reja extendida al sur.
    for(const a of [x-3.295,x-.622]){
      for(let j=0;j<7;j++)box(a-.138+j*.046,1.863,-.231,.029,3.072,.093,hierro)
    }
    for(let j=0;j<14;j++)panel(x+.506+j*.223,1.846,-.224,.047,3.026,hierro)
    for(const y of [.479,1.513,2.438,3.259])panel(x+1.957,y,-.211,3.055,.06,hierro)
    g.grille(x+1.944,1.851,-.19,3.047,2.937,.316,hierro)
    ring(x,5.104,.241,0,0,.355,cal,24)
    ring(x,5.104,.245,.342,.342,.051,0x493d33,24)
    box(x,6.994,-.296,.049,2.668,.05,0x674f42)
    g.flag(x,7.712,-.286,1.341,.918,tricolor)
  }else{
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,c=Math.cos(a),s=Math.sin(a)
      line(x+c*.252,5.104+s*.252,x+c*.309,5.104+s*.309,.255,.023,0x3e3c39)
    }
    line(x,5.104,x+.026,4.857,.265,.028,0x292623)
    line(x,5.104,x-.064,4.912,.266,.042,0x292623)
    for(const s of lados){
      g.lamp(x+3.924*s,2.787,.322)
      const f=g.plano(x+s*3.936,.116,x+s*3.713,1.197)
      f.line(.109,2.798,1.116,3.664,0,.045,0x735543)
      f.flag(1.112,3.396,.023,-.927,.77,tricolor)
    }
  }
}

function portadaAndenAldana(g,detalle){
  const {W}=g
  const x=5.631
  if(!detalle){
    verja(g,0,x-4.177)
    verja(g,x+4.177,15.242)
    pilar(g,15.465)
    verja(g,15.721,W-.581,true)
    pilar(g,W-.307)
  }
  portada(g,detalle,x)
  galeria(g,detalle,x)
  anden(g,detalle)
}

export const andenAldana={portadaAndenAldana,verjaNorteAldana,verjaSurAldana,casetaAndenAldana}
