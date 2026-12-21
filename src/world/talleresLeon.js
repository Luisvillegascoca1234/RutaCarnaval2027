import { cal, hierro, lados, rombo, vidrios, puertaVieja } from './octubreNortePiezas'
import { vano,zocalo,garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { tejado,cajaLuz } from './potosiCasas'
import { avisoBordado,mural } from './trajesLaPaz'
import { saliente } from './rodriguezPiezas'

const nogal=0x583825,rojo=0xae3833,marino=0x2c4062, miel=0xad8353
const acero=0x475c56,verde=0x3c6455,sillar=0xab9175

function portadaVerdeRodriguez(g,detalle) {
  const {W,H,box,panel,p}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.009,W,H,0xede6d7,'estuco',3.731,3.991)
    zocalo(g,.926,0xb8a38f,'piedra',.017)
    for(let y=1.117;y<4.618;y+=.497)g.band(y,.038,.058,0xb8afa3)
    for(const [y,h,d,c] of [[4.619,.09,.134,0x8f8673],[4.745,.169,.223,cal],
      [4.947,.221,.231,0x649382],[5.161,.173,.384,cal],[5.283,.09,.529,nogal]])g.band(y,h,d,c)
  }else{
    for(let j=0;j<W*1.73;j++) {
      const x=.255+g.r()*(W-.51),y=1.21+g.r()*3.296
      g.line(x-.119,y,x+.167,y+.04,.022,.098,0xc4b8a2)
    }
  }
  if(p.ochava) {
    vano(g,detalle,.483*W,.503*W,2.919,0x937a60,'telas',0xc9917f,.109)
    if(detalle)g.grille(.483*W,1.472,.232,W*.486,2.578,.384,hierro)
    return
  }
  const ejes=p.rodriguez?[.217,.419,.687]:[.124,.35,.591,.83]
  for(const [j,f] of ejes.entries()) {
    const x=W*f,puerta=p.rodriguez?j===2:j%2===0
    if(puerta) {
      if(p.rodriguez) vano(g,detalle,x,2.949,3.324,verde,'cochera',0x648758,.112)
      else puertaVieja(g,detalle,x,1.462,3.191,verde,.092)
    }else{
      ventana(g,detalle,x,2.445,1.169,2.619,verde,'visillo',.072,2)
      if(detalle)rejas(g,x,2.445,.194,1.274,2.681,verde)
    }
  }
  if(detalle&&!p.rodriguez) {
    const x=W*.828
    panel(x,3.873,.151,2.437,.961,0x284d76,'afiches')
    g.label('BORDADOS',x,4.129,.175,1.811,.253,0xf7ce5f)
    for(let i=0;i<5;i++)mural(g,x+(i-2)*.437,3.753,.186,.573,i%2?rojo:marino)
  }
}

function pacha(g,detalle) {
  const {W,panel,label}=g
  if(!detalle){
    zocalo(g,.473,0x938067,'cemento')
    g.mosaico(.5*W,2.24,.009,W,4.318,0x6db9a4,'estuco',4.221,4.304)
  }
  tejado(g,detalle,{metal:1,fondo:3.39,alto:.94})
  for(const [i,f] of [.179,.666,.899].entries()){
    const b=i===2?1.014:1.623
    puertaVieja(g,detalle,W*f,b,2.731,i===2?0x8a4132:nogal,.072)
    if(!detalle)g.frame(W*f,1.583,.124,b+.147,2.794,cal,.192,.122)
  }
  if(!detalle)return
  panel(W*.179,3.125,.158,2.464,.428,cal)
  label('PACHA',W*.179,3.141,.166,1.86,.266,0x785336)
  for(const s of lados) {
    const x=W*.179+1.101*s
    panel(x,1.642,.152,.416,2.671,cal)
    for(const [i,l] of [...(s<0?'CREACIÓN':'BORDADOS')].entries())label(l,x,2.784-i*.314,.164,.287,.247,marino)
  }
  mural(g,W*.382,2.073,.084,1.237,marino)
  garabato(g,.432*W,.543*W,.862,0x518578)
}

function torreFarmacia(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle) {
    g.mosaico(.5*W,3.331,.011,W,6.366,0x64584d,'baldosa',2.171,2.053)
    box(W/2,9.984,.453,W,H-6.732,.906,0x974f35)
    g.mosaico(W/2,9.981,.917,W,H-6.73,0xe2b295,'ladrillo',2.051,1.226)
    for(const y of [6.928,10.064,H-.087])g.band(y,.198,1.012,0xb3a08b)
    for(const f of [.028,.5,.971])box(W*f,H*.496,.476,.218,H-.128,.946,0xab9785)
  }
  for(const s of lados) {
    const x=W*(.5+s*.25)
    vidrios(g,detalle,x,4.968,W*.464,2.96,.521,0x928473,true,4,nogal)
    for(let i=0;i<2;i++)ventana(g,detalle,x,8.526+i*3.135,W*.356,1.692,nogal,'espejo',.959,3)
    vano(g,detalle,x,W*.342,2.862,s<0?hierro:miel,s<0?'botica':'porton',s<0?0xf1d5b4:0xb98d51,.182)
    if(detalle&&s>0){
      g.line(x-1.286,1.111,x+1.178,2.562,.331,.092,miel)
      for(let i=-2;i<=2;i++)box(x+i*.437,1.637,.341,.066,2.651,.053,0x997044)
    }
  }
  if (!detalle)return
  saliente(g,W*.387,8.924,1.03,2.956,cal,t=>{
    for(const [j,l] of [...'FARMACIA'].entries())t.label(l,.518,10.063-j*.323,.018,.347,.237,marino)
  })
  panel(W*.161,2.847,.387,1.764,.518,cal)
  g.label('FARMACIA',W*.162,2.849,.398,1.58,.221,marino)
}

function farmaciaRoja(g,detalle) {
  const {W,H,box}=g
  if(!detalle){
    g.band(.322,.446,.029,0x763933)
    g.band(H-.086,.187,.217,cal)
    for(const x of [W*.243,W*.849]){
      box(x,1.703,.052,2.511,3.413,.097,cal)
      box(x,3.376,.113,2.639,.127,.221,cal)
    }
  }
  for(const f of [.243,.849])vano(g,detalle,W*f,1.794,2.971,0x8b684a,'cortinaMetal',0x9e5e4c,.119)
  if(detalle)saliente(g,W*.962,3.411,.537,2.021,cal,t=>{
    for(const [j,l] of [...'FARMACIA'].entries())t.label(l,.264,4.225-j*.232,.012,.249,.178,marino)
  })
}

function canteraLeon(g,detalle) {
  const {W,H,panel,box}=g
  tejado(g,detalle,{metal:1,alto:.942,cano:0x654634})
  if(!detalle){
    g.mosaico(W/2,H/2,.017,W,H,0xcfb188,'piedra',3.624,1.433)
    g.band(H-.292,.156,.389,nogal)
    g.band(H-.437,.08,.269,0x977155)
  }else {
    for(let j=0;j<W-.161;j+=.331) {
      const p=[j+.155,H-.291,.453]
      g.quad([j,H-.059,.453],p,[j+.298,H-.059,.453],[j,H-.059,.453],nogal)
    }
  }
  puertaVieja(g,detalle,.831*W,1.254,2.741,0x4e3a2e,.077)
  for(const f of [.146,.463]) {
    const x=W*f
    vano(g,detalle,x,1.657,2.978,0x584934,'madera',0x886546)
    if(!detalle) {
      g.arch(x,3.117,.212,.861,.821,.211,sillar,0x514431,20,.156)
      for(const s of lados)box(x+s*.959,1.617,.132,.179,3.026,.163,sillar)
      box(x,4.017,.211,.312,.422,.142,0xd3b899)
    }else{
      for(let i=1;i<7;i++)g.line(x,3.124,x+.843*Math.cos(i*Math.PI/7),3.116+.816*Math.sin(i*Math.PI/7),.146,.037,cal)
      g.grille(x,1.702,.209,1.627,2.819,.268,hierro)
    }
  }
  if(detalle) {
    panel(.836*W,3.47,.137,2.213,.849,cal)
    g.label('ARTESANÍA',W*.834,3.686,.148,1.556,.172,rojo)
    for(let j=0;j<4;j++)panel(W*.838,3.449-j*.097,.157,1.531+g.r()*.308,.039,marino)
  }
}

function tallerEsmeralda(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle) {
    box(W/2,(H+3.27)/2,.334,W,H-3.27,.667,0x58b9a0)
    g.band(3.327,.185,.927,0x31856c)
    g.band(H-.089,.168,.782,0x49947e)
    for(const s of lados)box(W*(.5+s*.155),7.05,.841,.106,7.262,.397,cal)
  }
  vano(g,detalle,W*.237,W*.246,2.662,0x438274,'porton',0x5c8bb2)
  vano(g,detalle,W*.764,W*.274,2.697,0x378267,'cortinaMetal',0xb2a99c)
  for(let j=0;j<2;j++){
    const y=5.185+j*3.167
    vidrios(g,detalle,W*.5,y,W*.298,3.17,.91,0x80a5a4,false,3,0x445455)
    for(const f of [.179,.823]){
      vidrios(g,detalle,W*f,y,W*.306,1.827,.706,0x7ba4a1,false,3,acero)
      if(detalle) {
        panel(W*f,y-1.247,.728,W*.327,.334,0x385064)
        for(let i=-2;i<=2;i++)rombo(g,W*f+i*.402,y-1.247,.381,.241,.741,i%2?0xc47658:0xd5af75)
      }
    }
  }
  if(detalle) {
    cajaLuz(g,.391*W,1.875)
    avisoBordado(g,W*.749,3.083,.133,1.731,'BORDADOS','ORURO',rojo)
  }
}

function fortalezaLeon(g,detalle){
  const {W,H,box,band}=g
  if(!detalle){
    zocalo(g,.496,0xb3543b)
    for(const y of [3.478,6.796,H-.174])band(y,.146,.877,cal)
    for(const f of [.215,.775]){
      box(W*f,6.673,.346,W*.388,6.331,.692,0xe3bc89)
      box(W*f,9.334,.396,W*.412,1.333,.796,0xd19764)
      box(W*f,9.719,.412,W*.287,.817,.826,0xe3bc89)
    }
    g.arch(W/2,9.97,.189,.457,.494,.111,cal,null)
  }
  for(const f of [.229,.777]){
    for(const y of [5.129,8.121])ventana(g,detalle,W*f,y,W*.308,1.896,cal,'visillo',.753,4)
    vano(g,detalle,W*f,W*.356,2.74,0xc7935f,f<.5?'cortinaMetal':'ropa',0xb4a796)
    if(detalle)rejas(g,W*f,5.114,.882,W*.311,1.869,cal)
  }
  if(detalle){
    g.panel(W/2,3.286,.886,W*.947,.578,cal)
    g.label('BORDADOS FORTALEZA',W*.502,3.296,.898,.908*W,.359,0xb67731)
  }
}

function tallerCobalto(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle) {
    g.mosaico(W/2,1.756,.022,W,3.357,0x4b5875,'baldosa',1.306,1.123)
    box(W/2,(H+3.188)/2,.366,W,H-3.188,.732,0x23558d)
    g.band(H-.051,.113,.867,cal)
    for(let i=0;i<10;i++)g.band(5.052+.127*i,.077,.756,0xede1ca)
  }
  for(const f of [.265,.728]) {
    vano(g,detalle,W*f,W*(f<.5?.391:.203),2.813,0x315061,f<.5?'porton':'ropa',f<.5?0x3d94a1:0x918f83)
    ventana(g,detalle,W*f,5.618,W*.269,1.248,cal,'espejo',.788,3)
    if(detalle) for(const y of [4.019,6.981]){
      const x=W*f,b=W*.311
      for(const s of lados){
        panel(x,y+.461*s,.792,b-.306,.062,cal)
        panel(x+s*b/2,y,.794,.062,.54,cal)
        for(const k of lados)g.line(x+b/2*s,y+.264*k,x+(b/2-.151)*s,y+.461*k,.797,.066,cal)
      }
    }
  }
  if(detalle)saliente(g,W*.509,4.923,1.074,1.766,0x2c4d65,t=>{
    t.label('BORDADOS',t.W/2,5.427,.01,.982,.141,cal)
    mural(t,t.W/2,4.818,.018,1.062,0xbd7044)
  })
}

export const talleresLeon={portadaVerdeRodriguez,pacha,torreFarmacia,farmaciaRoja,canteraLeon,tallerEsmeralda,fortalezaLeon,tallerCobalto}
