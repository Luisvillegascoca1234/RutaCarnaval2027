import { cal,lados,puertaVieja } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { garabato,zocalo,vano } from './potosiNorteCasas'
import { losasOchava } from './losasOchava'
import { cajaLuz } from './potosiCasas'

const nogal=0x4b352f, pardo=0x635042, dorado=0xbd9c60, yeso=0xe5d5bd

function dosPortadasMontesinos(g,detalle){
  const {W,H,panel,box,band,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0xe0d9cb,'estuco',3.873,4.613)
    zocalo(g,.875,0xc2b9a9,'piedra',.027)
    band(3.939,.101,.105,0xbcb09c)
    band(H-.191,.368,.102,0xbcb39f)
    band(H,.081,.224,0x9a9082)
    for(let i=0;i<10;i++)box((i+.5)*W/10,H-.171,.113,W/10-.031,.303,.043,0xcfc3ae)
  }else{
    for(const f of [.028,.738])garabato(g,W*f,W*(f+.202),1.368,0x68666b,.048)
    garabato(g,.417*W,.605*W,1.275,0x506777,.053)
    box(W*.373,3.931,.126,W*.739,.031,.039,0x615f58)
    cajaLuz(g,W*.247,1.042,.089)
  }
  for(const f of [.137,.846]){
    ventana(g,detalle,f*W,2.114,1.728,1.278,pardo,'cortina',.052,3)
    if(detalle)rejas(g,f*W,2.114,.174,1.716,1.266,0x5f544b)
  }
  for(const f of [.351,.666]){
    const a=W*f
    puertaVieja(g,detalle,a,1.385,2.754,0x30292b,.092)
    if(!detalle)continue
    // La placa ovalada está encima de los cuarterones del 578.
    const x=f===.351?a-.073:a-.986,y=f===.351?2.146:2.618
    g.ring(x,y,.227,.185,.134,.021,dorado)
    panel(x,y,.223,.344,.213,0x48362c)
    if(f===.351)g.label('578',x,y,.233,.277,.126,dorado)
  }
  for(const f of [.144,.49,.843]){
    const a=f*W,b=1.781
    ventana(g,detalle,a,5.657,b,1.42,nogal,'visillo',.043,3)
    if(!detalle)continue
    for(const s of lados){
      panel(a,5.657+s*.219,.132,b,.034,nogal)
      box(a+s*.957,5.655,.082,.104,1.681,.136,0xd7cdbb)
    }
    for(let j=0;j<13;j++){
      const x=a+b*(r()-.5),h=.063+.298*r()
      panel(x,4.917-h*.5,.028,.044+.061*r(),h,0xae9f8d)
    }
  }
}

// La ventana en vuelo sólo ocupa la mitad de la planta superior. La
// junta vertical sigue el tubo de desagüe hasta la cortina del garaje.
function ocreMontesinos(g,detalle){
  const {W,H,box,panel}=g,b=W*.505
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xd9ae75,'estuco',5.128,3.24)
    box(b/2,8.556,.346,b,3.64,.693,0xe0b478)
    for(const s of lados)box(b*(.5+.424*s),6.604,.218,.172,.266,.45,0xb68854)
    for(const [a,y,vuelo] of [[b/2,H,.861],[(W+b)/2,H-.261,.348]]){
      box(a,y,.172,b,.156,vuelo+.374,0x934f38)
      box(a,y-.118,.197,b,.124,vuelo+.306,0xdeba85)
    }
    box(b,5.059,.102,.098,10.122,.133,0x894237)
  }
  vano(g,detalle,.117*W,1.151,2.633,yeso,'madera',0xdbab77,.063)
  ventana(g,detalle,W*.334,1.993,1.781,1.662,cal,'visillo',.065,3)
  vano(g,detalle,W*.751,W*.386,2.684,yeso,'cortinaMetal',0xdcd6ca,.082)
  if(detalle){
    rejas(g,.334*W,1.993,.211,1.772,1.653,cal)
    const a=W*.754,c=0x974a3a
    panel(a-.462,1.515,.144,.259,1.618,c)
    for(const y of [.821,1.496,2.209])panel(a+.036,y,.141,1.233,.218,c)
    g.line(a-.733,.637,a+.753,2.421,.153,.155,c)
    garabato(g,W*.17,W*.468,.784,0x507971,.057)
  }
  for(const [j,f] of [.145,.355,.638,.855].entries())for(let i=0;i<2;i++){
    const y=4.902+i*3.191+(i&&j<2?.286:0)
    const d=i&&j<2?.732:.049
    ventana(g,detalle,f*W,y,W*.151,1.463,yeso,j<2?'cristal':'cortina',d,2)
    if(!detalle)box(f*W,y-.823,d+.066,W*.174,.092,.172,0xb78652)
  }
}

function amarillaLaPaz(g,detalle){
  const {W,H,p,panel}=g
  const ch=!!p.ochava,m=p.calle==='MONTESINOS'
  const {losa}=losasOchava(g,ch||!m,ch||m,.479)
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,m||ch?0xedbf69:0xe3cf9e,'estuco',4.46,3.63)
    zocalo(g,.782,0xaa9272,'piedra',.022)
    losa(H-.389,.134,.114,0xc7ab81,0)
    losa(H-.099,.221,.338,0xdfc48e,0)
    losa(H,.441,.098,0x7b7265,0)
  }
  if(ch){
    const a=W*.519
    if(!detalle)panel(a,1.567,.058,1.697,2.923,0xe4d7c6,'piedra')
    vano(g,detalle,a,1.248,2.411,0xbcb294,'madera',0xb75243,.078)
    if(detalle){
      cajaLuz(g,W*.904,1.942,.086)
      g.ring(.251,3.227,.049,.16,.093,.02,0x8d744b)
    }
    return
  }
  for(const f of m?[.391]:[.215,.756]){
    const x=f*W,b=m?1.161:1.459
    if(!detalle)panel(x,1.817,.046,b+.469,1.694,yeso)
    ventana(g,detalle,x,1.817,b,1.369,pardo,'visillo',.067,2)
    if(detalle&&(m||f===.215))rejas(g,x,1.817,.174,b,1.361,nogal)
  }
  if(detalle){
    if(m){
      garabato(g,W*.291,W*.837,2.889,0x8b713e,.051)
      garabato(g,W*.495,W*.924,.921,0x4f5251,.044)
    }else{
      for(const y of [1.815,2.136])garabato(g,W*.384,W*.61,y,0x705139,.056)
    }
  }
}
export const casasDeLaPazMontesinos={amarillaLaPaz,dosPortadasMontesinos,ocreMontesinos}
