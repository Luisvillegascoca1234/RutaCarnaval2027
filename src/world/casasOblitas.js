import {ventana} from './carpinteria'
import {rejas} from './edificiosPagador'
import {cal, nogal, hierro, vano, garabato, zocalo} from './potosiNorteCasas'
import {obraOblitasEste,ladrilloOblitas} from './obrasOblitas'

// Dos ingresos distintos al patio a cielo abierto, ambos entre machones.
function cocheraOblitas(g,detalle){
  const {W,H,panel,box,band,frame}=g
  const d=W*.824, ancho=.298*W
  if(!detalle){
    box(W/2,H/2,-.177,W,H,.327,0xe4e3dd)
    band(H,.116,.17,cal)
    zocalo(g,.531,0x998d81)
    for(const x of [.024,.14,.271,.428,.55,.657,.988]) {
      const a=x*W
      box(a,H/2,.036,.351,H+.139,.181,cal)
      box(a,H+.089,.032,.419,.092,.301,0xedebe0)
    }
    panel(d,2.007,.093,ancho,3.682,0x959da0,'cemento')
    panel(.206*W,3.623,.037,.105*W,.517,0xdadedb,'metal')
    // Cubiertas del fondo y dos ventanas por encima de la tapia.
    box(.456*W,3.12,-14.665,W*.911,6.24,6.49,0xece2d0)
    box(.456*W,6.29,-14.665,W*.946,.147,6.92,0xa0a197)
    g.round(.236*W,6.28,7.61,-13.619,.621,0x414348,.742)
    for(const t of [.683,.884])ventana(g,false,t*.911*W,4.724,1.558,1.76,nogal,'visillo',-11.407)
  }else{
    box(d,2.034,.11,.041,3.792,.038,0x626762)
    box(d,2.976,.111,ancho,.034,.035,0x78756f)
    frame(d+.649,1.234,.122,.939,2.151,0x83827a,.03,.042)
    box(d+.331,1.029,.134,.058,.177,.057,0xc9996a)
    frame(.206*W,3.623,.066,.105*W,.517,0x847f74,.041,.068)
    garabato(g,.048*W,.142*W,1.645,0x467182)
  }
  vano(g,detalle,.206*W,1.282,2.753,0x797d7e,'metal',0x919899)
}

// La fábrica de ladrillo sigue el alero de la ochava del consultorio.
// El último vano está tapiado y el del medio tiene la luz reducida.
function rojaOblitas(g,detalle){
  const {W,H,panel,frame,box,band}=g
  const arena=0xc2a081
  if(!detalle){
    zocalo(g,.797,0xbba68a)
    band(.834,.079,.11,0x73503c)
    for(let i=0;i<4;i++)panel((i+.5)*W/4,2.593,.019,W/4,3.435,0xf2cfc4,'ladrillo')
    band(H-.227,.227,.281,0x7c5842)
    box(W/2,H-.211,.344,W,.062,1.012,0xa29174,-.178)
  }else{
    for(let x=.128;x<W;x+=.552)box(x,H-.202,.346,.057,.029,1.01,0x826c57,-.178)
    for(const a of [.148,.23,.539,.791])garabato(g,a*W,(a+.069)*W,1.177,0x7a4b43,.033)
    panel(W*.115,1.131,.087,.331,.428,0x645043,'malla')
  }
  for(const [i,k] of [.111,.397,.664].entries()){
    const x=W*k
    if(i===0)vano(g,detalle,x,1.32,2.954,0x72412f)
    else if(i===1)vano(g,detalle,x,.956,2.073,0x553629)
    if(!detalle){
      panel(x,1.68,.03,1.419,3.04,i===2?0xd0bcac:0x847264,i===2?'ladrillo':'cemento')
      if(i===1)panel(x,2.709,.048,1.431,.997,0xafa089,'cemento')
      frame(x,1.65,.16,1.402,3.053,arena,.163,.157)
    }else{
      box(x,3.274,.117,1.856,.104,.196,arena)
      for(const s of [-1,1])for(let j=0;j<22;j++)panel(x+s*.784,.219+j*.139,.17,.175,.012,0x826957)
      if(i===1)g.ring(x,2.578,.061,0,0,.09,0x32434c)
    }
  }
}

function celosiaOblitas(g,detalle){
  const {W,H,band,box,panel,frame,ring}=g
  const a=.369*W
  if(!detalle){
    zocalo(g,.53,0x917d67)
    panel(W/2,H-.589,.045,W,1.203,0xe2c2a5,'ladrillo')
    panel(W/2,H-.762,.062,W-.253,.675,0x67422a)
    band(H-1.155,.114,.21,cal)
    panel(a,1.367,.047,2.993,2.388,0xeeeae0,'cortinaMetal')
    frame(a,1.455,.211,3.086,2.612,cal,.241,.239)
    panel(.838*W,1.445,.052,1.185,2.577,0xdddcd1,'metal')
    frame(.838*W,1.509,.125,1.193,2.74,cal,.127,.143)
  }else{
    const n=Math.round((W-.205)/.202),m=(W-.205)/n
    for(let i=0;i<n;i++)
      for(let j=0;j<3;j++){
        const x=.101+(i+.5)*m,y=H-.988+.222*j
        ring(x,y,.089,m*.35,.085,.041,0xe0b686,8)
        if(i<n-1&&j<2)ring(x+m/2,y+.113,.09,.024,.027,.038,0xd4a071,6)
      }
    for(let i=1;i<12;i++)box(a,.167+i*.196,.058,2.921,.033,.044,0xb1ada0)
    for(const s of [-1,1])g.line(.838*W-.512,1.435+.752*s,.838*W+.512,1.435-.752*s,.098,.023,0xb9ad95)
    ring(W*.835,2.541,.097,0,0,.087,0x3c3734)
  }
}

function adobeOblitas(g,detalle){
  const {W,H,box,panel,band,quad,line}=g
  if(!detalle){
    zocalo(g,.763,0xa57a60,'estuco')
    band(.952,.132,.126,0x967a63)
    for(let i=0;i<3;i++)panel(W*(i+.5)/3,H-1.296,.017,W/3,2.634,0xb49576,'piedra')
    quad([0,H-.231,.028],[.526*W,H-.046,.028],[.644*W,3.542,.028],[0,2.703,.028],0xcfae89)
    band(4.528,.139,.266,0x755440)
    box(.863*W,4.178,.237,.273*W,.067,1.146,0xb28866,-.178)
  }else{
    for(let i=0;i<7;i++)box((i+.68)*W/7,H-.073,.223,.118,.158,.586,nogal)
    let y=H,x=W*.641
    for(let j=1;j<21;j++){
      const a=x+.2*(g.r()-.38)
      line(x,y,a,y-.185,.04,j<6?.063:.028,0x6e4930)
      x=a;y-=.185
    }
    garabato(g,.59*W,.738*W,1.198,0x844639)
  }
  vano(g,detalle,.263*W,1.202,2.971,0xaf8e6b)
  vano(g,detalle,.828*W,1.082,1.998,0xa68971,'porton',0x69443a)
}

function tapiaPortonOblitas(g,detalle){
  const {W,H,box,panel,frame}=g
  const x=W*.205,b=4.259
  if(!detalle){
    panel(x,1.487,.053,b,2.649,0xbc8f70,'metal')
    panel(x,3.08,.059,b,.64,0x808181,'espejo')
    box(W*.49,2.819,.057,.052,5.534,.06,0x989790)
    box(W*.464,1.177,.055,.331,.452,.153,0x887567)
    box(x,H-.336,.043,b+.194,.093,.218,0xb99f7d)
  }else{
    frame(x-.415,1.217,.079,1.099,2.16,0x91674c,.033,.04)
    box(x-.716,1.186,.133,.051,.212,.103,0x63432f)
    panel(W*.464,1.226,.141,.227,.238,0x363b42)
    for(let i=0;i<24;i++){
      const a=x-b/2+.087+i*b/24
      box(a,3.09,.089,.022,.648,.031,hierro)
      for(const y of [2.878,3.163])g.ring(a+.082,y,.093,.073,.076,.019,hierro,9)
      g.line(a-.051,3.261,a,3.393,.097,.029,hierro)
    }
    box(x,3.227,.1,b,.033,.032,hierro)
  }
}

function rosaOblitas(g,detalle){
  const {W,H,panel,frame,band}=g
  const dos=H>6,marco=0x875e50
  if(!detalle) {
    zocalo(g,.921,0x978273)
    band(3.743,.146,.139,0x9d7362)
    if(dos)panel(W/2,5.328,.027,W*.864,3.017,0xb88a77,'estuco')
  }else{
    for(const [x,c] of [[.177,0x357346],[.479,0x615e56],[.813,0x407750]])garabato(g,x*W,(x+.147)*W,1.303,c)
  }
  for(const a of dos?[.317,.733]:[.17,.43,.82]){
    const x=a*W
    if(a===.43)vano(g,detalle,x,1.076,2.653,marco)
    else{
      ventana(g,detalle,x,1.993,1.07,1.631,0x4c3f35,'visillo')
      if(!detalle)frame(x,1.995,.071,1.182,1.775,marco,.315,.093)
      else rejas(g,x,1.994,.185,1.037,1.64,0x3f3834)
    }
    if(dos)ventana(g,detalle,x,5.48,1.624,1.362,marco,'cortina',.058,3)
  }
}

export const casasOblitas={obraOblitasEste,cocheraOblitas,ladrilloOblitas,rojaOblitas,celosiaOblitas,adobeOblitas,tapiaPortonOblitas,rosaOblitas}
