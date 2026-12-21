import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz, tejado } from './potosiCasas'

const ocre=0xb3916e, sillar=0xb8a686, tierra=0x9f8670, nogal=0x654431
const vino=0x83332f, papel=0xe2ca8f, cafe=0x583a31, basalto=0x3b3432

function persianaDelFarol(g,detalle){
  const {W,H,panel,box}=g
  tejado(g,detalle,{d:.597,alto:1.026,metal:1,tono:0xbf7d5f,cano:0x974e31})
  puertaVieja(g,detalle,.152*W,1.188,2.697,0x955e38,.058,2)
  vano(g,detalle,.742*W,1.33,2.735,0x615643,'cortinaMetal',0xcdc6b4,.064)
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0xa5947e,'estuco',2.231,1.377)
    zocalo(g,.863,0x807661,'piedra',.036)
    box(.152*W,2.846,.124,1.554,.137,.235,cal)
    panel(W*.742,2.737,.114,1.308,.322,hierro)
    return
  }
  for(const s of lados)box(W*.152+s*.683,1.535,.115,.151,2.664,.244,cal)
  for(let j=-5;j<=5;j++)box(W*.742+j*.116,2.751,.147,.049,.356,.054,0xbbaf92)
  for(let j=0;j<7;j++)box(.634+j*1.018,3.937,.189,.086,.265,.362,0x7f6b4f,.236)
  garabato(g,.877*W,.988*W,1.32,0x553b2e,.059)
  garabato(g,.258*W,.511*W,1.023,0x694538,.063)
  for(let j=0;j<3;j++)g.line(.201*W,3.208-j*.028,W*(.189+j*.007),4.526,.084,.023,cafe)
}

// Murga's, dos cortinas en diferente posición y el mismo dentellón
// sobre el restaurante y las puertas del inmueble vecino.
function murgas(g,detalle){
  const {W,H,box,band,panel,label,quad,r}=g
  const a=.204*W
  for(const x of [.631*W,.895*W]){
    puertaVieja(g,detalle,x,1.439,2.967,0x855235,.124,3)
    if(!detalle){
      box(x,3.281,.051,1.759,.422,.114,0xc9b798)
      box(x,3.514,.091,1.891,.066,.224,nogal)
      for(const s of lados)box(x+s*.824,1.756,.075,.151,3.37,.192,0xa77964)
    }
  }
  for(const s of lados){
    const x=a+s*W*.095, ancho=W*.154, top=3.053
    const bajo=s===1?1.422:.311
    if(!detalle){
      panel(x,1.629,.077,ancho+.127,3.065,0x2c2626)
      panel(x,1.013,.094,ancho,1.642,0xb24546,'madera')
      panel(x,(top+bajo)/2,.123,ancho,top-bajo,0xbcb6ab,'cortinaMetal')
      box(x,3.394,.087,ancho+.342,.602,.169,0xe7d9c3)
      for(const f of lados)box(x+f*(ancho+.164)/2,1.612,.088,.164,2.997,.187,basalto)
    }else{
      for(const f of lados)for(let j=0;j<24;j++)panel(x+f*(ancho+.164)*.5,.216+.122*j,.191,.168,.014,0x685b55)
      for(let j=-6;j<=6;j++)box(x+j*.141,2.912,.162,.051,.271,.039,grisCalamina)
      if(s===1){
        g.ring(x+.146,.821,.142,.124,.053,.302,0x392936,17)
        label('Murga’s',x+.14,.836,.169,.698,.157,papel,0,.147)
      }
    }
  }
  if(!detalle){
    g.mosaico(W*.5,H*.5,.012,W,H,0xe5d5b8,'estuco',2.911,1.866)
    zocalo(g,.552,0x938266,'piedra',.027)
    band(H-.097,.141,.334,0xccb694)
    band(H-.718,.118,.241,sillar)
    band(H-.807,.073,.14,0xb39979)
    box(a,4.039,.184,2.312,1.047,.197,vino)
    return
  }
  const n=Math.floor(W/.29)
  for(let i=0;i<n;i++)box(W*(i+.5)/n,H-.436,.161,W/n*.55,.418,.205,sillar)
  for(const f of [.231,.741,.957]){
    let a=f*W
    for(let j=0;j<6;j++){
      const b=a+.191*(r()-.53)
      g.line(a,H-.822-j*.144,b,H-.966-j*.144,.054,.019,tierra)
      a=b
    }
  }
  cajaLuz(g,W*.748,1.847)
  cajaLuz(g,W*.783,1.847)
  garabato(g,W*.413,W*.521,.791,0xb46155,.081)
  garabato(g,W*.727,W*.847,2.186,0x537258,.083)
  panel(W*.471,2.633,.071,1.188,1.756,0xd54834)
  panel(W*.51,2.65,.074,.456,1.641,cal,'afiches')
  label('AQUÍ',W*.449,3.162,.081,.577,.171,cal)
  for(const s of lados){
    const t=s===1?g.plano(a+1.147,.287,a+1.649,.073):g.plano(a-1.649,.073,a-1.147,.287)
    t.panel(t.W/2,4.037,.011,t.W,1.029,basalto)
    t.label('HUARI',t.W/2,4.084,.026,.436,.114,0xca5443)
    box(a+s*1.427,4.032,.084,.083,.987,.131,cafe)
    const x=a+1.148*s
    for(const y of [3.518,4.563])quad([x,y,.287],[x+.501*s,y,.069],[x,y,.069],[x,y,.287],hierro)
  }
  panel(a,4.088,.291,.683,.168,basalto)
  g.ring(a,4.088,.293,.329,.074,.333,basalto,24)
  g.ring(a,4.088,.302,.662,.409,.021,ocre,24)
  label('Murga’s',a,4.075,.325,1.107,.218,papel,0,.069)
  label('GRILL',a+.257,3.906,.323,.347,.071,papel)
  label('RESTAURANTE',a,3.624,.312,1.768,.107,papel)
}

const grisCalamina=0xb4ab9b
export const casasBajasDelRegalo={persianaDelFarol,murgas}
