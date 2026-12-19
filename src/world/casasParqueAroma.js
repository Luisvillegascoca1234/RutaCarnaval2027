import {cal,hierro,nogal,lados,vano,zocalo,garabato} from './potosiNorteCasas'
import {ventana} from './carpinteria'
import {rejas} from './edificiosPagador'

function esquinaParqueAroma(g,detalle){
  const {W,H,p,box,panel,band}=g
  if(!detalle) {
    const n=Math.ceil(W/4.24)
    for(let i=0;i<n;i++)panel((i+.5)*W/n,H/2,.007,W/n,H,0xb3d9ba,'estuco')
    zocalo(g,.832,0xc8b6aa,'piedra',.021)
    band(.983,.061,.076,cal)
    band(H-.248,.148,.741,0xead8b2)
    band(H-.16,.085,.789,nogal)
    box(W/2,H-.079,.381,W,.073,.897,0x796e64,.149)
  } else {
    for(let i=.133;i<W;i+=.229)box(i,H-.036,.382,.023,.041,.909,0xb1a18f,.149)
  }
  if(p.ochava)return
  vano(g,detalle,W*.089,1.124,2.683,cal,'madera',0x884a3e)
  for(const f of [.281,.483,.674,.868]){
    const x=W*f
    ventana(g,detalle,x,1.957,1.117,1.026,0x765454,'visillo',.052,3)
    if(detalle){
      g.frame(x,1.957,.138,1.144,1.049,cal,.097,.117)
      g.grille(x,1.957,.172,1.096,.993,.385,0x53403d)
      for(const j of lados) for(const s of lados)
        g.line(x-j*.197,1.957,x,1.957+s*.232,.174,.014,0x694b4a)
    }
  }
}

function granateAroma(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    for(let i=0;i<3;i++)panel((i+.5)*W/3,H/2,.008,W/3,H,0xd88287,'estuco')
    zocalo(g,.653,0x897775,'piedra',.022)
    band(4.03,.079,.23,0x973f46)
    band(H-.046,.12,.327,0x8b4945)
  }
  for(const f of [.162,.511,.835]){
    const x=f*W
    ventana(g,detalle,x,4.882,1.856,1.458,cal,'verde',.045,3)
    if(detalle)for(let j=-2;j<3;j++)panel(x+j*.31,5.422,.123,.021,.332,cal)
  }
  ventana(g,detalle,W*.511,1.968,1.51,1.311,cal,'visillo')
  if(detalle)rejas(g,W*.511,1.968,.167,1.509,1.312,hierro)
  vano(g,detalle,W*.828,1.211,2.618,cal,'cochera',0xc4bbb6)
  vano(g,detalle,W*.186,3.128,2.546,0xdcb9a5,'porton',0x693636)
  if(detalle){
    for(let j=0;j<5;j++)for(const s of lados){
      const h=.219+j*.452
      g.line(W*.186,h+.412,W*.186+s*1.543,h,.122,.056,0x87534a)
    }
    box(W*.737,1.216,.061,.263,.427,.094,0x918574)
  }
}

function portadaFaroles(g,detalle){
  const {W,H,panel,box,round}=g
  const a=W/2
  if(!detalle){
    box(a,1.311,-.25,W-.63,2.579,.121,0x984d45)
    for(const x of [.286,W-.286]){
      box(x,1.251,-.219,.572,2.532,.628,0x9d998a)
      panel(x,1.254,.102,.571,2.531,0xacaaa0,'piedra')
      box(x,2.816,-.186,.578,.619,.694,0x9f5b3e)
      panel(x,2.815,.178,.575,.613,0xf9ebd9,'ladrillo')
      box(x,3.113,-.191,.68,.115,.796,0xa3714d)
    }
    box(a,H,-.183,W,.168,.669,0xe7ddca)
    for(const s of lados)box(a,H+.197,s*.491-.153,W,.071,1.152,0xd9d1c0,s*.317)
    return
  }
  for(let x=.042;x<W;x+=.157)for(const s of lados)box(x,H+.239,s*.491-.153,.046,.049,1.155,cal,s*.317)
  for(let i=-1;i<=1;i++){
    const x=a+i*.709,d=.185
    round(x,2.923,3.252,d,.012,hierro)
    round(x,2.812,2.937,d,.062,0xb69764,.046,6)
    round(x,2.787,2.823,d,.087,hierro,.079,6)
    round(x,2.929,2.977,d,.081,hierro,.026,6)
  }
  for(const y of [.211,1.029,1.972])box(a,y,-.17,W-1.102,.029,.043,0x723635)
  box(a,1.36,-.17,.033,2.462,.037,0x6b3831)
  g.frame(a-.457,1.014,-.117,.708,1.701,0x764439,.024,.027)
  box(a-.237,1.019,-.114,.115,.05,.098,0xd3ba88)
}

function cancelAroma(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    panel(W/2,H/2,.018,W-.392,H,0xa84530,'metal')
    for(const s of lados)box(W/2+s*(W/2-.108),H/2,.025,.221,H+.237,.32,0x867c6d)
    return
  }
  for(let x=.283;x<W-.146;x+=.166)box(x,H/2,.076,.035,H,.048,0x6c3228)
  for(const s of lados) for(let j=0;j<5;j++) {
    const y=.218+.597*j
    g.line(W*.5,y+.465,W*.5+s*(W*.5-.212),y,.102,.052,0xbb654a)
  }
  panel(W/2,2.607,.117,.31,.409,cal)
  g.ring(W/2,2.679,.13,.101,.101,.014,0xb52d2f)
  g.label('E',W/2,2.684,.135,.073,.125,hierro)
  g.line(W/2-.084,2.6,W/2+.086,2.762,.14,.02,0xad3532)
}

function viejaAroma(g,detalle){
  const {p,box,W,H,panel}=g
  const {ocre,blanca}=p
  if(!detalle){
    zocalo(g,blanca?.878:.653,blanca?0xcfb99e:0xbeb2a7)
    const b=blanca?.196:ocre?.51:.679
    box(W/2,H-.047,b/2,W,.109,b+.124,blanca?0xc1b39a:0xb09b84,.123)
    if(!blanca)for(let x=.234;x<W;x+=.641)box(x,H-.137,b*.417,.094,.125,b,nogal,.123)
  }
  if(blanca){
    vano(g,detalle,.343*W,1.079,2.446,0x906645,'madera',0xc69e6b)
    if(detalle){
      garabato(g,.772*W,.942*W,1.473,0x9e7968)
      for(let i=0;i<17;i++)panel(.097+g.r()*.793,2.171+1.156*g.r(),.018,.162,.191,0xb5a393,'estuco')
    }
    return
  }
  if(!ocre){
    vano(g,detalle,.252*W,3.271,2.791,0x573837,'cochera',0x764139)
    vano(g,detalle,.726*W,1.255,2.874,0x626260,'madera',0x71aca4)
    if(detalle){
      panel(.726*W,2.852,.114,1.226,.376,0xbaccc4,'cristal')
      for(let i=0;i<2;i++)box(W*(.421+i*.464),1.179,.082,.338,.621,.144,0x7c7260)
      panel(.617*W,2.696,.046,.234,.121,0x5c4735)
      g.label('557',.617*W,2.694,.058,.191,.082,cal)
      for(let i=0;i<38;i++)panel(.257+g.r()*.742,H-.592+g.r()*.497,.017,.162,.181,0xad8466,'piedra')
    }
    return
  }
  vano(g,detalle,W*.252,2.627,2.742,0x9d6549,'cochera',0xc99a57)
  for(const f of [.531,.871]){
    const x=f*W
    ventana(g,detalle,x,1.956,1.641,1.353,cal,'visillo')
    if(detalle){
      rejas(g,x,1.956,.155,1.586,1.303,0x643328)
      for(let j=-6;j<=6;j++)box(x+j*.139,1.189,.112,.132,.169,.261,0xb26e54)
    }
  }
  if(detalle){
    garabato(g,W*.612,W*.795,1.363,0x2b6772)
    for(const f of [.686,.738])panel(W*f,2.099,.051,.321,.597,0xa6b5cd,'afiches')
  }
}

export const casasParqueAroma={esquinaParqueAroma,granateAroma,portadaFaroles,cancelAroma,viejaAroma}
