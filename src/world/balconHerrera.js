import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { tejado, cajaLuz } from './potosiCasas'
import { rejas } from './edificiosPagador'

const pino=0x854836, grana=0x744437, nogal=0x614532, sillar=0xb49e84
const hueso=0xe7d9bf, humo=0xc5c3b4, pardo=0x543732, cedro=0x936243

function bastidor(g,x,y,b,h,n,d){
  const t=b/n
  for(const s of lados)g.box(x,y+s*h/2,d,b+.065,.041,.04,humo)
  for(let i=0;i<n;i++){
    const u=x+t*((i+.5)-n/2)
    if(i===0)g.panel(u-t/2,y,d,.033,h,humo)
    const radio=Math.min(.09,t*.183)
    g.panel(u+t/2,y,d,.033,h,humo)
    for(const s of lados){
      g.ring(u,y+s*(h/2-radio),d+.013,radio,radio,.016,humo)
      g.line(u,y+s*(h/2-2*radio),u-.21*t,y,d,.018,humo)
      g.line(u,y+s*(h/2-2*radio),u+.21*t,y,d,.018,humo)
    }
  }
}

// Tres cuerpos que comparten zócalo y vigas. El balcón deja ver el
// mismo vuelo en el sofito de la ventana saliente de su derecha.
function balconArosHerrera(g,detalle){
  const {W,H,box,panel,band}=g
  const a=.295*W,t=.701*W,d=.782,y=3.633
  if(!detalle){
    g.mosaico(W/2,1.69,.024,W,3.216,0xe7cfb4,'estuco',2.779,2.936)
    zocalo(g,1.207,sillar,'baldosa',.035)
    band(1.391,.094,.111,pardo)
    band(3.188,.527,.211,pardo)
    band(H-.121,.204,.472,pino)
    box((a+t)/2,y-.119,.422,t-a,.249,1.027,hueso)
    box(.613*W,5.334,d*.5,.184*W,3.583,d,0xe4d4b0)
    box(.296*W,5.321,.396,.157,3.609,.887,hueso)
    box(.29*W,1.68,.211,.113,3.438,.118,grana)
    box((a+t)/2,H-.107,.544,t-a+.323,.173,1.226,pino,.067)
    box(.705*W,5.313,.16,.071,3.757,.117,grana)
    box(.707*W,1.78,.136,.076,3.453,.169,grana)
  }else{
    bastidor(g,.409*W,4.069,.211*W,.842,7,.907)
    cajaLuz(g,W*.825,.947,.123)
    for(const f of [.412,.456])panel(W*f,5.902,.113,.074,.163,grana)
    for(let j=0;j<6;j++)box(a+.381+j*(t-a-.573)/5,H-.216,.594,.073,.086,1.133,pardo)
    g.line(.708*W,H-.444,.818*W,H-.563,.187,.021,hierro)
    box(.817*W,5.423,.156,.027,2.613,.039,hierro)
  }
  for(const [f,b,puerta] of [[.073,.114,0],[.747,.072,0],[.907,.157,1]]){
    const x=f*W
    puertaVieja(g,detalle,x,b*W,2.717,grana,.092,puerta?4:3)
  }
  for(const [f,b] of [[.206,.147],[.406,.166],[.627,.149]]){
    const x=W*f,w=b*W
    ventana(g,detalle,x,2.124,w,1.431,nogal,'visillo',.068,3)
    if(detalle)bastidor(g,x,2.114,w+.182,1.515,5,.253)
  }
  for(const [f,b] of [[.075,.109],[.213,.139],[.611,.156],[.745,.075],[.909,.118]]){
    const z=f===.611?d+.04:.079,x=W*f
    ventana(g,detalle,x,5.688,b*W,1.464,grana,'visillo',z,b>.113?4:2)
    if(detalle){
      for(const s of lados)panel(x+s*b*W*.489,5.697,z+.085,.085,1.546,grana)
    }
  }
  ventana(g,detalle,W*.415,4.983,W*.122,2.577,grana,'cristal',.094,3)
  if(detalle)panel(.414*W,4.29,.179,W*.052,.885,0x965641,'madera')
}

function mosaicoHerrera(g,detalle){
  const {W,H,box,panel}=g
  tejado(g,detalle,{d:.359,alto:.966,tono:0x986349,metal:.257})
  if(!detalle){
    g.mosaico(W/2,H*.5,.013,W,H,g.p.color,'estuco',2.185,2.721)
    g.mosaico(W/2,1.421,.024,W,2.594,0xc6a780,'piedra',.959,.926)
  }else{
    const n=Math.round(W/.384)
    for(let i=0;i<n;i++)panel((i+.367)*W/n,1.424,.037,.018,2.564,cal)
    for(let j=0;j<7;j++)panel(W/2,.272+j*.381,.045,W,.017,cal)
    g.line(.587*W,4.981,.716*W,5.531,.098,.039,hierro)
    for(let j=0;j<2;j++)cajaLuz(g,.884*W,2.198+.456*j,.138)
    box(.868*W,4.809,.113,.022,4.116,.047,hierro)
    for(let j=0;j<3;j++)g.ring(.879*W,3.863,.138,.148,.197+j*.046,.021,hierro)
  }
  for(const f of [.414,.81])puertaVieja(g,detalle,W*f,1.083,2.492,nogal,.085)
  ventana(g,detalle,W*.169,1.712,1.297,1.153,nogal,'cortina',.065,3)
  if(detalle)rejas(g,W*.169,1.709,.214,1.339,1.159,0x765439)
  for(const f of [.254,.667]){
    ventana(g,detalle,W*f,4.837,1.413,1.302,nogal,'visillo',.078,3)
    if(!detalle)g.frame(W*f,4.837,.13,1.523,1.398,cal,.087,.123)
  }
}

// Los dos pisos de ladrillo se ven en la medianera. La planta baja
// mantiene el azulejo oscuro a ambos lados de la puerta doble.
function azulejoOscuroHerrera(g,detalle){
  const {W,H,panel,box,band}=g
  const d=.818
  if(!detalle){
    g.mosaico(W*.5,1.824,.018,W,3.458,0x51504f,'baldosa',2.047,2.117)
    box(W*.5,(H+3.51)/2,d/2,W,H-3.51,d,0xe8c698)
    panel(W*.704,4.15,d+.016,.391*W,1.206,0xeee8dc,'estuco')
    for(const f of [.07,.456,.927])box(W*f,3.323,.427,.164,.417,.778,0xc5b79f)
    band(H-.103,.214,d+.218,0x89634d)
  }else{
    for(const y of [.936,1.691,2.449])cajaLuz(g,W*.105,y,.1)
    garabato(g,W*.336,W*.553,.799,0xb28c29,.07)
    garabato(g,W*.733,W*.98,2.092,0xa3453b,.065)
    panel(.707*W,4.149,d+.025,.02,1.167,0xc9b89e)
    box(W-.08,H/2,.189,.097,H,.134,0x685b4c)
  }
  puertaVieja(g,detalle,W*.222,1.02,2.814,cedro,.071,3)
  puertaVieja(g,detalle,W*.722,1.97,2.814,cedro,.071,3)
  for(const [f,b] of [[.25,.303],[.711,.37]]){
    for(const y of [5.376,8.515]){
      const x=f*W
      ventana(g,detalle,x,y,W*b,1.412,0x655047,'visillo',d+.038,4)
      if(!detalle)box(x,y-.778,d+.139,W*b+.146,.149,.257,hueso)
      if(detalle&&y<6&&f===.25)g.grille(x,y,d+.159,W*b,1.371,.148,0x59524f)
    }
  }
}

function pasoLadrilloHerrera(g,detalle){
  const {W,H}=g
  vano(g,detalle,W/2,W-.187,2.467,grana,'porton',0x783732,.067)
  if(!detalle){
    g.box(W*.5,2.939,.189,W,.137,.466,0x978367)
    g.mosaico(W*.5,(H+2.89)/2,.018,W,H-2.89,0xe4ac89,'ladrillo',1.972,1.135)
  }else for(const s of lados)g.box(W*.5+s*.31,1.48,.159,.059,2.374,.088,pardo)
}

export const balconHerrera={balconArosHerrera,mosaicoHerrera,azulejoOscuroHerrera,pasoLadrilloHerrera}
