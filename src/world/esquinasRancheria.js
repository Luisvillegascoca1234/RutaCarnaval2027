import { cal, hierro, lados, rombo, vidrios } from './octubreNortePiezas'
import { vano,zocalo,garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const tostado=0xd0a16b, cafe=0x805040, azul=0x334c68, escudo=0x236854
const humo=0x726c68, piedra=0xb3a18a, caoba=0x62342c

// Salva las juntas de los vuelos entre la ochava y las dos alas.
// El vértice exterior y el intradós comparten la misma arista.
function vuelta(g,base,alto,d,color) {
  if(!g.p.ochava)return
  for(const s of lados){
    const x=s===1?g.W:0
    const p=y=>[x,y,0],a=y=>[x,y,d],b=y=>[x+s*d*.709,y,d*.705]
    g.quad(a(base),b(base),b(alto),a(alto),color)
    for(const h of [base,alto])g.quad(p(h),a(h),b(h),p(h),color)
  }
}

function friso(g,x,y,b) {
  const {panel}=g
  panel(x,y,.631,b,.563,0xf2d5a1)
  panel(x,y,.639,b-.078,.492,0x684435)
  for(let i=0;i<5;i++) {
    const u=x+(i-2)*b*.174
    rombo(g,u,y,b*.15,.281,.644,0xb89563)
    rombo(g,u,y,.137,.322,.649,0xc7b78e)
    rombo(g,u,y,.086,.147,.653,0x576851)
  }
}

function cartelCaja(g) {
  const {W,panel,box,label,ring}=g,x=W/2,y=3.761
  box(x,y,1.028,W+.828,.992,.157,0x9e9a8c)
  panel(x,y,1.112,W+.801,.982,0xe8f2e9)
  g.frame(x,y,1.136,W+.657,.822,escudo,.023,.026)
  label('Caja Petrolera de Salud',x,y+.182,1.144,W*.827,.239,escudo)
  label('ORURO',x,y-.055,1.144,1.181,.131,escudo)
  label('ADMINISTRACIÓN',x,y-.239,1.144,2.48,.163,escudo)
  const u=.098,v=W-.034
  g.frame(u,y,1.143,.523,.613,escudo,.023,.021)
  label('CPS',u,y+.067,1.159,.447,.201,escudo)
  for(const [w,h] of [[.177,.056],[.056,.175]])panel(u,y-.162,1.162,w,h,escudo)
  for(const s of lados){
    g.line(v+.08*s,y-.236,v+.281*s,y+.214,1.146,.09,0x9f3631)
    g.line(v+.074*s,y+.226,v+.203*s,y+.313,1.147,.046,hierro)
  }
  ring(v,y,1.152,0,0,.192,0xc8a451)
  ring(v,y,1.155,.129,.168,.046,azul)
  rombo(g,v,y,.212,.274,1.16,escudo)
}

// Cuatro pisos sobre la planta revestida. El vidrio ahumado de la
// escalera gira en el cruce, separado de las bandas de azulejos.
function cajaPetrolera(g,detalle) {
  const {W,H,p,box,panel,band}=g
  if(!detalle) {
    g.mosaico(W/2,1.891,.027,W,3.553,0xf4e6d4,'baldosa',2.773,2.591)
    box(W/2,(H+3.401)/2,.291,W,H-3.401,.582,tostado)
    band(3.51,.147,.726,0xefd49b)
    band(H-.139,.239,1.014,0xe2bc8c)
    band(H-.061,.096,1.164,caoba)
    vuelta(g,3.411,H,.585,tostado)
    vuelta(g,H-.201,H,1.052,cafe)
    for(let j=0;j<3;j++)band(.863+j*.737,.022,.043,piedra)
  }
  if(p.ochava) {
    vano(g,detalle,.5*W,W*.568,3.109,hierro,'cristal',0x908670)
    if(detalle) {
      g.grille(W/2,1.694,.224,W*.564,3.026,.219,hierro)
      for(let j=0;j<4;j++)box(W/2,.537+j*.736,.239,W*.568,.057,.062,hierro)
      cartelCaja(g)
    }
    for(let j=0;j<4;j++){
      const y=5.145+3.224*j
      vidrios(g,detalle,W/2,y,W+.176,3.235,.628,0x5e6970,false,4,0x413d35)
    }
    if(!detalle){
      for(const s of lados){
        box(W*(.5+s*.339),10.037,.717,.233,13.389,.278,cafe)
        box(W*(.5+s*.129),10.18,.781,.036,12.965,.052,0xc1ac6b)
      }
      const a=[-.45,H-.01,1.024],b=[W+.45,H-.01,1.024],c=[W*.5,H+1.441,1.024]
      g.quad(a,b,c,c,0x504a44)
      for(const s of lados)g.line(W*.5,H+1.475,W*(.5+s*.5)+s*.49,H,1.068,.088,caoba)
    }
    return
  }
  for(const [i,f] of (p.leon?[.205,.487,.826]:[.205,.533,.848]).entries()){
    const x=f*W,b=(p.leon?.222:.24)*W
    if(i===0){
      vano(g,detalle,x,b,2.844,0xa3967b,'cristal',0xa69988)
      if(detalle)g.grille(x,1.578,.187,b,2.864,.257,hierro)
    }else{
      ventana(g,detalle,x,1.968,b,1.891,cal,'visillo',.065,3)
      if(detalle)rejas(g,x,1.968,.206,b,1.842,hierro)
    }
  }
  const sombra=p.leon?.531:.616
  for(const [f,b,escalera] of (p.leon?[[.248,.419],[.723,.37]]:[[.183,.312],[.445,.169],[.821,.294,true]])){
    const x=f*W
    for(let j=0;j<4;j++){
      const y=5.524+j*3.224
      const w=escalera?1.091:b*W,h=escalera?.726:1.817
      vidrios(g,detalle,x,y,w,h,.636,0x8a8279,false,escalera?1:3,0x554036)
      if(!detalle)box(x,y-h/2-.054,.729,w+.208,.119,.251,cal)
      if(detalle)friso(g,x,y-1.511,W*b*.727)
    }
  }
  if(!detalle) {
    const x=W*sombra
    box(x,10.487,.751,.588,H-4.164,.479,0x7c4837)
    for(const s of lados)box(x+s*.346,10.464,.926,.073,H-4.267,.287,0xc18b58)
    for(const f of [.028,.973])box(W*f,10.284,.675,.193,H-4.563,.247,cafe)
  }
}

function grisLeon(g,detalle) {
  const {W,H,p,box}=g
  const base=0xc1b9a7
  if(!detalle) {
    zocalo(g,.83,0xbfb5a4,'cemento')
    g.band(6.639,.189,.94,base)
    box(W/2,(H+6.708)/2,.446,W,H-6.708,.892,0xd6cbb6)
    g.band(H-.114,.198,1.274,0x84796d)
    vuelta(g,6.532,H,.922,base)
    vuelta(g,H-.232,H,1.268,0x716859)
    g.band(3.673,.043,.084,0xb7ab9c)
  }
  if(p.ochava) {
    vano(g,detalle,.493*W,.665*W,2.982,caoba,'cristal',0x776958)
    for(const [y,d] of [[5.25,.065],[8.349,.941]])
      ventana(g,detalle,W/2,y,W*.701,1.45,caoba,'visillo',d,4)
    if(detalle){
      for(const h of [.793,1.211,1.684,2.264,2.867])box(W*.495,h,.166,W*.647,.069,.124,caoba)
      for(const s of [-1,0,1])box((.493+s*.221)*W,1.617,.181,.084,2.913,.09,caoba)
    }
    return
  }
  if(p.leon) {
    for(const f of [.186,.517,.821]) {
      ventana(g,detalle,W*f,1.958,1.363,1.67,caoba,'visillo')
      if(detalle)rejas(g,W*f,1.958,.171,1.341,1.731,hierro)
    }
  }else{
    vano(g,detalle,.161*W,.253*W,2.821,caoba,'porton',0x8f4534)
    vano(g,detalle,.651*W,1.814,2.521,0x84675b,'cortinaMetal',0xb5948a)
    if(detalle)garabato(g,W*.298,W*.453,1.567,0x5d7f84)
  }
  for(const [x,b] of (p.leon?[[.165,.226],[.436,.204],[.783,.269]]:[[.147,.242],[.42,.208],[.813,.291]])){
    for(const y of [5.194,8.354])ventana(g,detalle,W*x,y,b*W,1.441,humo,'visillo',y>6?.964:.069,4)
  }
}

function huariLeon(g,detalle) {
  const {W,H,p,panel,box}=g
  if(!detalle) {
    zocalo(g,.863,piedra)
    box(W/2,(H+3.061)/2,.383,W,H-3.061,.766,0xc28b57)
    g.band(3.169,.204,.803,0x9b633f)
    g.band(H-.104,.143,1.138,caoba)
    vuelta(g,3.067,H,.763,0xba8050)
    vuelta(g,H-.172,H,1.125,caoba)
  }
  if(p.ochava) {
    ventana(g,detalle,W/2,5.039,W*.722,1.378,caoba,'visillo',.829,4)
    vano(g,detalle,W/2,.676*W,2.89,caoba,'abarrotes',0xa27961)
    if(!detalle) {
      box(W/2,3.548,.824,W+.933,1.023,.196,0x27242a)
      box(W*.367,.629,.214,1.346,1.041,.496,0xb33329)
    }else{
      g.label('HUARI',W*.545,3.707,.932,W*.777,.409,0xe0915c)
      g.label('Pureza de origen',W*.549,3.336,.938,W*.733,.176,cal)
      rombo(g,.109*W,3.526,.624,.64,.95,0xe0b346)
      rombo(g,.109*W,3.522,.442,.433,.96,0x22202b)
      panel(W/2,2.628,.112,W*.659,.631,0x25834a)
      g.label('TIENDA',W/2,2.632,.124,W*.519,.241,cal)
      g.label('Coca-Cola',.366*W,.769,.477,1.164,.183,cal)
    }
  }else {
    for(const f of (p.leon?[.253,.731]:[.546])){
      ventana(g,detalle,W*f,1.854,1.749,1.267,caoba,'cortina')
      ventana(g,detalle,W*f,5.046,p.leon?W*.391:W*.719,1.429,caoba,'visillo',.804,4)
      if(detalle)rejas(g,W*f,1.857,.136,1.769,1.273,caoba)
    }
  }
}

export const esquinasRancheria={cajaPetrolera,grisLeon,huariLeon}
