import { cal, hierro, lados, vano } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { rejas } from './edificiosPagador'
import { cajaLuz } from './potosiCasas'

const piedra=0xcbbca4, nogal=0x593c32, damasco=0xeab78e, vidrio=0x426689
const oro=0x96704a, mora=0x643d39, mar=0x136590, tinta=0x1d3556, rojo=0xa3383a

function transporte(g,x,y,d){
  const {panel,label}=g
  g.box(x,y,d-.093,3.157,1.343,.154,tinta)
  const puntos=[[-1.573,-.079],[-1.029,.082],[-.513,.042],[.017,.119],[.629,.029],[1.573,.066]]
  for(let i=1;i<puntos.length;i++){
    const [a,h]=puntos[i-1],[b,k]=puntos[i]
    g.quad([x+a,y-.635,d],[x+b,y-.635,d],[x+b,y+k,d],[x+a,y+h,d],mar)
    g.line(x+a,y+h,x+b,y+k,d+.007,.033,[0x369261,0xefcf67,rojo,cal,rojo][i-1])
  }
  label('AUTOVENTA BOLIVIA',x,y+.454,d+.024,2.887,.207,0x92c9e5)
  label('INTERCONTINENTAL LOGISTIC',x,y+.236,d+.023,1.979,.119,cal)
  // Portacontenedores, camión y las dos hileras de autos del aviso.
  g.quad([x-1.432,y-.241,d+.011],[x-.201,y-.384,d+.011],
    [x-.325,y-.519,d+.011],[x-1.293,y-.377,d+.011],tinta)
  for(let i=0;i<6;i++){
    for(let j=0;j<2;j++)panel(x-1.303+i*.184,y-.221+j*.093-i*.023,d+.024,.167,.082,
      [0x84b7c7,cal,rojo,0x9ca696][(i+j)%4])
  }
  panel(x+.89,y-.374,d+.019,1.104,.084,mora)
  panel(x+.487,y-.288,d+.023,.288,.235,rojo)
  panel(x+.446,y-.232,d+.031,.172,.087,0xabcfd5)
  for(let i=0;i<3;i++){
    g.ring(x+.456+i*.433,y-.442,d+.034,0,0,.09,hierro)
    g.ring(x+.456+i*.433,y-.442,d+.037,0,0,.053,0xabafb0)
    for(let j=0;j<2;j++){
      panel(x+.756+i*.26,y-.29+j*.157,d+.026,.231,.074,j===0?0xe8e4de:0xadd4d5)
      panel(x+.752+i*.26,y-.233+j*.157,d+.027,.124,.04,cal)
    }
  }
}

// Último módulo alto antes de la casa de cal. La junta vertical cambia
// de plano entre los ventanales anchos y los huecos de escalera.
function autoventaHerrera(g,detalle){
  const {W,H,box,panel,band}=g
  const d=.689,x=.67*W,b=.207*W
  if(!detalle){
    g.mosaico(W/2,1.777,.018,W,3.476,0xe1c9ad,'baldosa',1.892,1.984)
    for(const y of [.901,1.679,2.518])band(y,.025,.043,0x886c53)
    box(W*.5,(H+3.321)/2,d*.5,W,H-3.321,d,damasco)
    for(let i=1;i<=11;i++){
      const y=3.213+i*.892
      band(y,.038,d+.028,0xf2dec6)
    }
    for(const y of [6.713,9.923])band(y,.257,d+.051,y>7?cal:0x745044)
    band(H-.193,.274,d+.394,0xe5d4b7)
    const z=d+.082
    panel(x,8.483,z,b,10.412,vidrio,'espejo')
    for(const s of lados)box(x+s*b*.518,8.501,z+.085,.139,10.432,.217,0x995a36)
  }else{
    for(let i=1;i<4;i++)panel(x+b*(i/4-.5),8.447,d+.092,.031,10.449,0x426382)
    for(let i=1;i<11;i++)panel(x,3.307+i*.941,d+.093,b,.023,0x2b455d)
    cajaLuz(g,.517*W,.908,.09)
    transporte(g,W*.831,3.773,d+.513)
    for(const s of lados)box(W*.831+s*1.201,3.997,d+.222,.076,.061,.449,hierro)
  }
  for(const y of [5.273,8.575,11.859]){
    for(const f of [.138,.404]){
      const a=f*W,w=.223*W
      ventana(g,detalle,a,y,w,1.642,nogal,y>10?'oficina':'visillo',d+.061,4)
      if(!detalle)box(a,y-.906,d+.137,w+.279,.126,.237,0x654942)
    }
    const a=W*.88
    ventana(g,detalle,a,y,W*.114,1.784,nogal,'espejo',d+.06,1)
    if(detalle)panel(a,y,d+.096,W*.114,1.77,0x99bfdb,'espejo')
  }
  puertaVieja(g,detalle,W*.174,W*.289,2.798,nogal,.086,4)
  vano(g,detalle,.388*W,W*.117,2.672,oro,'cortinaMetal',0xafb3b2,.076)
  ventana(g,detalle,W*.5,2.113,W*.09,1.589,nogal,'cortina',.059,2)
  if(detalle){
    rejas(g,W*.5,2.121,.212,W*.111,1.66,oro)
    panel(W*.387,1.161,.165,W*.116,1.69,0xb32939)
    panel(W*.387,1.892,.167,W*.116,.264,tinta)
    g.ring(W*.387,1.128,.177,0,0,.275,cal)
    g.label('Pepsi',W*.387,1.146,.179,.454,.138,tinta)
  }
  puertaVieja(g,detalle,W*.92,1.211,2.772,mora,.059)
  if(!detalle)box(W*.029,1.686,.13,.067,3.314,.134,piedra)
}

export const rotuloAutoventa={autoventaHerrera}
