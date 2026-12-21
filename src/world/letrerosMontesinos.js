import { garabato,hierro,lados } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { letrasVerticales } from './potosiCasas'
import { losasOchava } from './losasOchava'

const ocre=0xbca479,ceniza=0x887e6c,caliza=0xc5b89c,marfil=0xe7dec3
const verde=0x729d8a,cobre=0x7c6a4d,azul=0x3d5361,oxido=0xb3493e

// El taller de letreros conserva la cal verde sólo en los paños.
// Las marcas mayores de humedad quedan en los bordes de los sillares.
function manchas(g,base,h){
  const {W,r,quad}=g
  for(let i=0;i<W*2.78;i++){
    const x=.411+(W-.821)*r(),y=base+r()*h
    const n=9,b=.164+.298*r(),a=.139+.291*r(),d=.031+.009*r()
    let ult
    const color=i%4===1?0x90816f:i%3===0?0xa39578:0x8a9875
    for(let j=0;j<=n;j++){
      const t=j/n*2*Math.PI,q=j%n?.57+r()*.424:1
      const p=[x+Math.cos(t)*b*q,y+Math.sin(t)*a*q,d]
      if(ult){
        quad([x,y,d],ult,p,[x,y,d],color)
        if(p[1]>ult[1])quad(ult,p,[p[0]+.012,p[1]-.014,d],[ult[0]+.012,ult[1]-.014,d],cobre)
      }
      ult=p
    }
  }
}

function balconDeHierro(g,detalle,x,y){
  const {box,panel,ring}=g
  ventana(g,detalle,x,y+1.267,1.262,2.414,marfil,'visillo',.128,2)
  if(!detalle){
    panel(x,y+1.271,.061,1.926,2.817,caliza)
    box(x,y+2.643,.151,2.077,.154,.287,caliza)
    box(x,y+2.767,.185,2.318,.094,.388,ocre)
    box(x,y-.026,.371,2.236,.174,.826,caliza)
    box(x,y-.143,.318,2.096,.099,.644,ceniza)
    for(const s of lados){
      const a=x+s*.806
      box(a,y-.255,.214,.221,.195,.403,caliza)
      box(a,y-.498,.167,.16,.463,.256,caliza,-.314)
      box(a,y-.723,.088,.222,.137,.207,ocre)
    }
    return
  }
  for(let j=-1;j<=1;j++)panel(x+.322*j,y+1.361,.218,.036,2.047,marfil)
  for(let j=0;j<6;j++)panel(x,y+.571+j*.303,.223,1.28,.039,marfil)
  const d=.712
  for(const h of [.146,.752,.937]){
    box(x,y+h,d,2.114,.036,.047,h===.937?cobre:caliza)
    for(const s of lados)box(x+s*1.056,y+h,d/2,.041,.036,d,caliza)
  }
  for(let j=-4;j<=4;j++){
    const a=x+.246*j
    box(a,y+.522,d,.026,.876,.029,marfil)
    if(j===4)continue
    ring(a+.123,y+.446,d+.016,.106,.346,.014,marfil,10)
    ring(a+.123,y+.831,d+.011,.064,.061,.012,caliza,8)
  }
  for(const s of lados){
    for(const q of [.24,.46,.701])box(x+s*1.056,y+.541,q,.027,.851,.032,marfil)
    ring(x+s*.806,y-.371,.431,.093,.099,.023,ocre)
  }
}

function anuncio(g,x){
  const {box,panel,label}=g
  box(x,3.764,.391,2.302,.822,.14,hierro)
  panel(x,3.76,.477,2.244,.774,0xe1cda8)
  panel(x+.207,3.668,.497,1.519,.209,0xc49236)
  label('ARTE PUBLICIDAD',x+.236,3.932,.519,1.697,.234,azul)
  label('LETREROS',x+.274,3.658,.52,1.364,.17,cobre)
  // Pincel y manchas de pintura del aviso.
  g.ring(x-.782,3.794,.499,.081,.16,.1,0xe7b131)
  g.line(x-.939,3.446,x-.659,4.069,.521,.052,cobre)
  for(const s of lados)letrasVerticales(g,'LETREROS',x+.922*s,1.883,.214,2.368,.242,oxido)
}

function casaLetreros(g,detalle){
  const {W,H,p,panel,box}=g
  const escalera=p.calle==='MONTESINOS', chaflan=p.ochava
  const {losa}=losasOchava(g,!escalera||chaflan,escalera||chaflan,.534)
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,verde,'estuco',2.434,3.941)
    g.mosaico(W/2,6.252,.019,W,3.876,0xbdb48c,'estuco',2.672,3.844)
    g.mosaico(W/2,.514,.046,W,.814,0x9b907d,'piedra',1.484,.898)
    for(const [y,d,h,c] of [[.926,.134,.112,ceniza],[4.218,.124,.134,caliza],
      [4.311,.163,.087,ocre],[7.706,.104,.089,caliza],[7.809,.174,.114,ceniza],
      [7.938,.256,.134,caliza],[H-.155,.358,.141,cobre],[H,.549,.157,ceniza]])
      losa(y,d,h,c,0)
    for(const s of lados){
      if(!chaflan&&(escalera?s<0:s>0))continue
      const x=s<0?.118:W-.118
      box(x,H*.5,.059,.239,H-.118,.148,caliza)
      box(x,4.208,.151,.336,.219,.319,ocre)
    }
  }else{
    manchas(g,1.116,6.201)
    for(let i=0;i<W-.5;i+=.808)panel(i,.521,.061,.014,.784,ceniza)
  }
  const vanos=chaflan?[.5]:escalera?[.181,.542,.824]:[.355,.812]
  for(const [i,f] of vanos.entries()){
    const x=W*f,b=chaflan?1.633:1.58
    const base=escalera?(i===0?.834:i===1?1.096:.843):chaflan?.702:.39
    if(!detalle){
      panel(x,1.896,.114,b+.569,3.134,caliza)
      panel(x,(3.052+base)/2,.154,b,3.052-base,0x617888,'metal')
      box(x,3.352,.174,b+.663,.147,.348,caliza)
      box(x,base-.045,.197,b+.521,.115,.369,ceniza)
    }else{
      box(x,(3.052+base)/2,.194,.037,3.052-base,.048,0x62747c)
      for(let k=-3;k<=3;k++)panel(x+b*k/7,(3.052+base)/2,.181,.013,3.052-base,0x62747c)
      panel(x,2.291,.211,b,.05,hierro)
      if(!chaflan&&!escalera){
        if(!i)anuncio(g,x)
        else for(const s of lados)letrasVerticales(g,'SASTRERIA',x+s*.931,1.891,.197,2.662,.211,oxido)
      }
    }
    if(escalera)ventana(g,detalle,x,5.977,1.262,1.857,caliza,'visillo',.075,2)
    else balconDeHierro(g,detalle,x,4.318)
  }
  if(detalle&&!chaflan&&!escalera){
    const x=W*.112
    panel(x,2.913,.104,1.043,.314,0xbda45b)
    panel(x+.333,2.91,.119,.38,.313,azul)
    g.line(x-.384,2.916,x+.143,2.916,.137,.06,hierro)
    for(const s of lados)g.line(x-.392,2.916,x-.269,2.914+.101*s,.136,.057,hierro)
    garabato(g,.39,1.497,1.538,0xb1ac95,.129)
  }
}
export const esquinaDeLosLetreros={casaLetreros}
