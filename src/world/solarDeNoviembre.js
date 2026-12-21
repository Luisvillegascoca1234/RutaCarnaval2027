import { lados, hierro } from './potosiNorteCasas'
import { chapas } from './potosiCasas'

const sombra=0x322c29, llanta=0x292527, ocre=0xcc8b32, naranja=0xdc9f41
const arena=0xa5825d, piedra=0x897662, vidrio=0x456261

// La retroexcavadora mira al interior del solar. Desde la calle se ve
// la pluma trasera recogida entre los dos apoyos, detrás de la tapia.
function retroexcavadora(g,detalle,x){
  const {box}=g
  if(!detalle){
    box(x,.801,-3.497,1.861,.493,3.216,ocre)
    box(x,1.403,-3.384,1.699,.787,1.824,naranja)
    box(x,2.246,-3.44,1.642,1.361,1.745,vidrio)
    box(x,2.959,-3.457,1.849,.159,1.978,sombra)
    box(x,1.391,-4.969,1.447,1.036,1.329,ocre)
    for(const s of lados){
      box(x+s*.796,2.198,-2.572,.104,1.461,.114,sombra)
      box(x+s*.913,1.456,-2.619,.621,.206,1.784,naranja)
      box(x+s*.949,.732,-1.996,.183,1.326,.281,piedra)
      box(x+s*.956,.151,-1.996,.379,.167,.399,hierro)
      for(const [z,r] of [[-2.876,.739],[-4.89,.54]]){
        const cara=g.plano(x+s*1.179,z+s,x+s*1.179,z-s)
        const punto=(i,d)=>[1+Math.cos(i*Math.PI/8)*r,.102+r*(1+Math.sin(i*Math.PI/8)),d]
        for(let j=0;j<16;j++)cara.quad(punto(j,0),punto(j+1,0),punto(j+1,-.369),punto(j,-.369),llanta)
        cara.ring(1,.102+r,0,0,0,r,llanta,16)
        cara.ring(1,.102+r,.014,0,0,r*.537,naranja,16)
      }
    }
    box(x,1.085,-1.744,.808,.533,.641,ocre)
    box(x,2.214,-2.568,.046,1.39,.062,hierro)
    box(x,1.786,-2.454,1.686,.06,.076,sombra)
    for(const s of lados){
      box(x+s*.642,1.598,-1.706,.157,.046,.141,0xc5c5bc)
      box(x+s*.963,1.396,-1.681,.069,.489,.129,0xbd7a28)
    }
  }
  for(const s of lados){
    const a=x+.189*s
    const cara=g.plano(a,.141,a,-3.859)
    const perfil=[[2,1.053],[1.637,2.647],[1.81,4.137],[2.151,4.107],[2.086,2.721],[2.363,1.127]]
    if(!detalle){
      const p=(i,d=0)=>[...perfil[i],s*d]
      cara.quad(p(0),p(1),p(4),p(5),ocre)
      cara.quad(p(1),p(2),p(3),p(4),naranja)
      for(let i=0;i<6;i++)cara.quad(p(i),p((i+1)%6),p((i+1)%6,-.191),p(i,-.191),ocre)
    }else{
      cara.line(2,1.547,1.589,2.931,s*.018,.102,0x9e9e94)
      for(const [u,y] of [[2,1.101],[1.836,2.622],[2,3.999]])cara.ring(u,y,s*.023,0,0,.082,hierro)
    }
  }
  if(!detalle){
    box(x,2.794,-1.198,.31,2.639,.359,naranja,-.333)
    box(x,1.051,-.731,.63,.767,.742,piedra,.341)
    box(x,.679,-.817,.677,.128,.841,hierro,.157)
    return
  }
  for(const s of lados){
    box(x+s*.227,2.863,-1.308,.046,2.343,.059,0xc5bbb0,-.33)
    box(x+s*.53,2.839,-2.445,.289,.154,.11,0xc9c5a1)
    box(x+s*1.036,1.652,-1.745,.162,.199,.108,0xd14e2a)
    g.line(x+s*.237,.962,x+s*.245,1.351,-.233,.107,0x947563)
  }
  for(let j=0;j<5;j++)box(x+(j-2)*.146,.532,-.451,.082,.312,.097,0x5d5244,-.159)
  box(x,2.857,-1.003,.107,1.217,.147,0x45403b,-.333)
  box(x,3.701,-1.281,.054,.558,.083,0xb3b2a1,-.333)
  box(x,1.972,-.742,.113,.716,.119,0x684f38,-.333)
  for(const s of lados){
    const x1=x+s*.146
    g.line(x1,4.087,x1+s*.083,3.823,-1.186,.039,sombra)
    g.line(x1+s*.083,3.823,x1+s*.162,2.726,-1.174,.032,sombra)
    g.line(x1+s*.162,2.726,x1+.143*s,1.846,-1.164,.033,sombra)
    for(const y of [.937,1.371,2.336,3.391])g.ring(x1,y,-.977-(y-2.77)*.334,0,0,.039,sombra)
  }
}

// La medianera descubierta de adobe y las chapas ocupan sólo una parte
// del frente, con la maquinaria y los escombros dentro de la manzana.
function solarNoviembre(g,detalle){
  const {W,box}=g
  chapas(g,detalle,W*.572,W,2.181,.049)
  if(!detalle){
    box(W/2,.113,-4.837,W,.138,9.764,piedra)
    box(W*.843,3.917,-9.336,W*.297,7.832,.332,0xa15338)
    g.mosaico(W*.843,3.922,-9.138,W*.297,7.832,0xd3a082,'ladrillo',2.116,1.57)
    for(let i=0;i<3;i++)box(W*.843,2.461+i*2.587,-9.011,W*.308,.195,.262,0xbca68a)
    box(W*.352,3.61,-9.641,.724*W,7.22,1.042,0xb49476)
    g.mosaico(W*.353,3.61,-9.098,.704*W,7.22,0xc1a489,'estuco',2.552,2.618)
    box(W*.197,6.047,-9.021,1.43,1.187,.142,0x5d4839)
    box(W*.337,7.21,-9.551,.727*W,.102,1.838,0x9d8265,-.16)
    box(W*.317,2.231,-6.914,.608*W,4.452,.813,0xb09880)
    box(W*.023,1.811,-3.079,.458,3.588,6.199,arena)
    box(W*.865,2.053,-7.411,.349*W,4.089,.993,0xad7658)
    g.mosaico(W*.317,2.268,-6.481,.601*W,4.372,0xb29f8c,'piedra',2.133,2.011)
    for(let i=0;i<12;i++){
      const h=4.241-i*.237+g.r()*.351
      box(.201+i*.183,h/2,-.562,.226,h,.927+g.r()*.288,0xb59f87)
    }
    box(W*.704,1.511,-1.366,.208,3.025,2.542,arena)
    box(W*.873,1.381,-.691,W*.231,2.764,.343,0xc9b59d)
    box(W*.87,2.764,-.681,.248*W,.124,.49,0xddcbb2)
  }else{
    const tonos=[0x9c8069,0xb99c80,0x77685a,0x857464]
    for(let i=0;i<112;i++){
      const a=g.r()*W*.624,b=-.123-g.r()*3.914,r=.028+.188*g.r()
      const p=(t,h)=>[a+r*Math.cos(t),.191+h,b+r*Math.sin(t)]
      const h=g.r()*r*(a<W*.29?2.281:.346)
      const t=tonos[Math.floor(g.r()*tonos.length)]
      g.quad(p(0,0),p(2,0),[a,.191+h,b],p(5,0),t)
      g.quad(p(2,0),p(3.5,0),p(5,0),[a,.191+h,b],i%2?piedra:t)
    }
    for(let i=0;i<56;i++){
      const t=g.r(),r=.078+.261*g.r()
      box(.17+t*W*.269,3.839-2.506*t+.452*g.r(),-.109*g.r(),r,.181,r, i%3?arena:piedra,.47*g.r())
    }
    for(let i=0;i<23;i++){
      const r=g.r()
      box(W*(.524+.431*g.r()),.164+r*.259,-.567-1.418*g.r(),.551,.202+.191*r,.512,0xb29e84,r*.56)
    }
  }
  retroexcavadora(g,detalle,.411*W)
}

export const solarDeNoviembre={ solarNoviembre }
