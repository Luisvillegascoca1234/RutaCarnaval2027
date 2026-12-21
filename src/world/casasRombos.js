import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { puertaVieja, rombo } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { lados,vano } from './potosiNorteCasas'

const cal=0xf2e5ca,cedro=0x6c4134,humo=0x8e796c,acero=0x5a4e45

function rombosDeLeon(g,detalle){
  const {W,H,p,box}=g,escalera=p.calle==='LEÓN'
  if(!detalle){
    g.mosaico(W/2,H/2,.022,W,H,0xd07b63,'estuco',3.912,3.346)
    g.mosaico(W/2,.761,.037,W,1.252,0xa5b2b0,'baldosa',2.071,1.891)
    for(const y of [4.198,4.324])g.band(y,.137,.091,cal)
    g.band(H-.063,.123,.347,0x705b4d)
  }
  if(escalera)return
  for(const f of [.16,.498,.835])ventana(g,detalle,W*f,6.236,W*.259,1.353,cedro,'visillo',.064,6)
  for(const f of [.331,.664]){
    rombo(g,W*f,6.21,.749,1.145,.067,cal)
    rombo(g,W*f,6.216,.355,.541,.074,0xd3bea1)
    if(detalle)rombo(g,W*f,6.22,.291,.419,.082,cal)
  }
  for(const f of [.105,.776])puertaVieja(g,detalle,W*f,1.166,2.823,cedro,.091)
  const x=.269*W
  ventana(g,detalle,x,2.199,1.811,1.377,cal,'madera',.099,4)
  if(detalle){
    rejas(g,x,2.186,.202,1.856,1.405,cal)
    for(const y of [1.174,1.629])cajaLuz(g,W*.178,y,.138)
    for(const j of lados)box(W*.155+j*.042,3.389,.132,.029,5.87,.047,humo)
    box(.757,H/2,.079,.088,H,.102,acero)
  }
}

function tiendaDeLaPlata(g,detalle){
  const {W,H,panel,box}=g
  const x=W*.58
  if(!detalle){
    g.mosaico(W/2,H/2,.016,W,H,0xd9bf99,'estuco',3.431,4.328)
    g.mosaico(W/2,.741,.033,W,1.196,0xb5ab9d,'baldosa',2.876,2.951)
    for(const y of [4.221,6.821])g.band(y,.112,.112,0xb5a489)
    g.band(H,.168,.212,cal)
    panel(x,1.593,.063,1.635,2.903,0x302826)
  }
  for(const [f,w] of [[.123,1.114],[.872,.993]])puertaVieja(g,detalle,W*f,w,2.958,cedro,.071)
  for(const f of [.242,.629])ventana(g,detalle,W*f,5.615,1.083,1.104,0x866653,'cortina',.073,3)
  if(!detalle)return
  g.frame(x,1.579,.172,1.593,2.889,cal,.084,.184)
  for(const i of lados){
    panel(x+i*.426,1.613,.098,.645,2.415,0xa2a2a2,'abarrotes')
    panel(x+i*.688,1.734,.193,.232,1.198,i<0?0x214186:0x981d1d,'celulares')
  }
  panel(x,1.028,.114,1.187,.442,0xa67a74,'abarrotes')
  box(x,.271,.162,1.616,.173,.345,0xa99a84)
  cajaLuz(g,W*.411,1.278)
  for(const f of [.418,.79])box(f*W,3.116,.098,.044,3.479,.047,0x816b55)
  box(W*.417,4.459,.152,W*.828,.047,.073,humo)
  for(let j=0;j<4;j++)box(W*.923,3.16+j*.086,.128,.069,.044,.059,0x918371)
}

function portonDelPilar(g,detalle){
  const {W,box,panel}=g
  vano(g,detalle,W/2,W-.228,3.071,0x83453e,'metal',0xa94b44)
  if(!detalle)return
  const n=23
  for(let j=0;j<n;j++)panel(W*(.074+.85*j/n),1.677,.132,.072,2.976,j%2?0x933432:0x722f2d)
  for(const y of [.653,2.434])box(W/2,y,.152,W-.081,.059,.074,0x633734)
  for(const j of lados)box(W/2+j*.092,1.412,.189,.046,.219,.069,0xc6a867)
}

export const casasRombos={rombosDeLeon,tiendaDeLaPlata,portonDelPilar}
