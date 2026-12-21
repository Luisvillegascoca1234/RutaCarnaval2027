import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cubiertaOchava } from './cubiertaOchava'
import { sillares } from './aldanaPiedra'
import { cajaLuz } from './potosiCasas'
import { rejas } from './edificiosPagador'

const hueso=0xe0d4bc, barro=0xb59878, tostado=0x9c785b, laja=0xa99b83
const gris=0x928577, oscuro=0x49342d, madera=0x684738, azul=0x3c5f79
const perfil={alto:1.074,d:.521,pendiente:.448,avance:3.961}

export function tejadoTapiaCaro(g,detalle){
  const {p}=g
  cubiertaOchava(g,detalle,p.ochava||p.calle==='POTOSÍ',p.ochava||p.calle==='CARO',0x9d7051,0x88644a,perfil)
}

function tapiaCaro(g,detalle){
  const {W,H,p,panel,box}=g
  const giro=p.ochava
  tejadoTapiaCaro(g,detalle)
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xd7c5a9,'estuco',2.477,1.949)
    zocalo(g,1.016,laja,'piedra',.024)
    g.band(1.147,.133,.147,0xb4a68e)
    if(!giro)panel(W*.686,2.597,.028,W*.437,2.616,0xded4c6,'estuco')
  }else{
    sillares(g,.016,W-.016,.107,1.016,[0xb7a790,0xa2927f,0xb1a086],.041,.494)
    for(let i=0;i<W*3.156;i++){
      const x=.127+g.r()*(W-.256),y=.817+g.r()*3.072
      const w=.043+.108*g.r()
      g.quad([x-w,y,.062],[x+.018,y-.066,.062],[x+w*.279,y,.062],
        [x-w*.384,y+.218*g.r(),.062],i%3?0xc1ab8a:0xd8c3a6)
    }
  }
  if(giro){
    puertaVieja(g,detalle,W*.5,1.616,3.047,oscuro,.154,3)
    if(detalle){
      for(const s of lados)for(let j=0;j<2;j++){
        const x=W*.5+s*.389,y=1.674+.602*j+.018*s
        panel(x,y,.318,.448,.418,0xc07189,'afiches')
        panel(x,y+.127,.323,.337,.058,cal)
      }
      g.ring(W/2,3.439,.196,0,0,.108,hierro,12)
      g.line(.077,3.943,W-.022,3.811,.121,.018,0x655f54)
    }
    return
  }
  const a=W*.207
  puertaVieja(g,detalle,a,1.385,2.691,madera,.132)
  if(!detalle){
    panel(W*.448,2.664,.1,.897,1.896,0x54463b,'madera')
    box(W*.448,1.671,.136,1.193,.146,.299,laja)
    panel(W*.914,2.838,.089,1.253,1.672,0x434446)
  }else{
    rejas(g,W*.448,2.655,.204,.997,1.934,hierro)
    cajaLuz(g,a+1.026,1.429,.132)
    box(a+1.026,3.222,.117,.034,3.039,.067,oscuro)
    panel(a,3.006,.183,.297,.123,hierro)
    g.label('391',a,3.006,.197,.204,.081,cal)
    panel(W*.914,2.838,.099,1.096,1.539,0xbdbaa6,'afiches')
    const x=.751*W
    g.ring(x,2.296,.072,.771,.771,.098,azul,21)
    for(let i=0;i<8;i++){
      const t=(g.r()-.5)*1.51
      g.line(x-.762,2.291+t,x+.838,2.246+t,.084,.163,0xded5c2)
    }
    garabato(g,W*.926,W*.988,1.897,gris,.069)
  }
}

function tapiaDesgranada(g,detalle){
  const {W,H,panel,box,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xb4a591,'estuco',2.117,2.663)
    panel(W*.58,2.054,.033,W*.838,2.855,0xc2b7a2,'cemento')
    for(let i=0;i<12;i++){
      const y=H-.118-.093*i
      panel(W*.491,y,.022,W*.976,.018,0x8d7f6c)
    }
    for(const [a,b] of [[.169,.994],[.923,.815]]){
      panel(a*W,2.347,.112,b,1.969,0x514d46,'madera')
      box(a*W,1.277,.149,b+.153,.119,.335,laja)
    }
  }else{
    for(const a of [.169,.923])rejas(g,W*a,2.339,.215,.943,2.091,hierro)
    for(let j=0;j<49;j++){
      const a=W*r(),h=.267+r()*.631
      g.quad([a-.142,.112,.052],[a+.117,.112,.052],
        [a+.204,h,.052],[a-.068,h+.251*r(),.052],j%4?hueso:barro)
    }
    let a=.52*W
    for(let i=0;i<8;i++){
      const b=a+.312*(r()-.5)
      g.line(a,H-.417*i,b,H-.417*(i+1),.053,.028,0x655844)
      a=b
    }
    for(let i=0;i<47;i++){
      const x=.161+r()*(W-.337)
      box(x,.123+r()*.074,.12+r()*.089,.136+r()*.177,.079+r()*.184,.206,i%2?tostado:gris)
    }
    garabato(g,W*.092,W*.365,.806,0x777360,.071)
  }
}

function rosaPostigosCaro(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    g.band(3.227,.58,.029,0xf3d7b7)
    zocalo(g,.755,0x9f9b83,'azulejos')
    box(W*.189,H+.423,-.268,W*.37,.987,.674,0xe7bfb0)
    box(W*.189,H-.058,.102,W*.393,.163,.233,0xdfb29b)
    for(const f of [.189,.58,.918])panel(f*W,H-.487,.083,.254,.871,0xc4ae88,'piedra')
  }else{
    for(let j=0;j<6;j++){
      const x=W*.128+g.r()*.083,y=H+.482+g.r()*.072
      g.ring(x,y,.167+j*.005,.416,.493,.026,0x383334,20)
    }
    const a=W*.161
    g.line(a,H+.541,a+.643,3.153,.144,.024,0x493631)
    g.line(a+.054,H+.528,a-.377,4.238,.161,.022,hierro)
    cajaLuz(g,W*.907,2.61)
  }
  for(const f of [.413,.795]){
    const x=f*W
    vano(g,detalle,x,2.167,2.836,0xb77959,'cortinaMetal',0xd0c5b1,.067)
    if(!detalle)box(x,.19,.129,2.286,.148,.289,0xb45930)
  }
  puertaVieja(g,detalle,W*.137,1.619,2.815,0xac7349,.059,4)
}

export const tapiasDeCaro={tapiaCaro,tapiaDesgranada,rosaPostigosCaro}
