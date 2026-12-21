import { cal, lados, vano } from './potosiNorteCasas'
import { letrasVerticales } from './potosiCasas'

const negro=0x363330, madera=0x723f2d, crema=0xe5ceb2, gris=0x697679
const tierra=0x705049, sol=0xefac31, nieve=0xe9e5dc, rosa=0xcd5b5a, azul=0x355575

function tresCaras(g,detalle,x,b,d){
  const puntos=[[x-b/2,d],[x-.204*b,d+.582],[x+.204*b,d+.582],[x+.5*b,d]]
  for(const y of [7.629,10.672]){
    if(!detalle)g.quad(...puntos.map(([a,q])=>[a,y,q]),nieve)
    for(let i=0;i<3;i++){
      const f=g.plano(...puntos[i],...puntos[i+1])
      const t=f.W/2
      if(!detalle){
        f.panel(t,y+1.523,.006,f.W,3.083,cal)
        f.panel(t,y+1.885,.014,f.W,1.971,0xadb5af,'cristal')
        f.box(t,y+.87,.081,f.W,.112,.165,0xaf986d)
      }else{
        f.panel(.022,y+1.882,.054,.044,1.971,negro)
        f.panel(t,y+2.844,.048,f.W,.043,negro)
        if(y<8)f.panel(t,y+1.571,.05,f.W,.038,0x917758)
      }
    }
  }
}

function cristalOscuro(g,detalle,x,b){
  const {H,quad}=g
  const aristas=[[x-b*.5,.821],[x-b*.5,1.463],[x+b*.5,1.463],[x+b*.5,.821]]
  if(!detalle)quad(...aristas.map(([t,d])=>[t,7.854,d]),gris)
  for(let j=0;j<3;j++){
    const f=g.plano(...aristas[j],...aristas[j+1]), w=f.W
    if(!detalle)f.panel(w/2,(H+7.611)/2,.01,w,H-8.024,0x698080,'espejo')
    else for(let i=0;i<=7;i++)f.panel(w/2,7.863+i*(H-8.213)/7,.026,w,.03,gris)
  }
}

function azulejosMontesinos(g,detalle){
  const {W,H,box,panel,label,band}=g
  const x=W*.348
  if(!detalle){
    g.mosaico(W/2,3.771,.025,W,7.338,0x846360,'azulejos',1.113,1.221)
    box(W/2,(H+7.473)/2,.442,W,H-7.413,.949,0xf1eadb)
    band(7.507,.197,1.224,crema)
    band(H-.152,.244,1.149,crema)
    band(H-.023,.072,1.17,0x8d5243)
    for(const f of [.023,.263,.502,.675,.967]){
      g.round(f*W,3.71,7.343,.201,.113,crema,.121,9)
      box(f*W,3.443,.307,.554,.726,.492,tierra)
    }
    for(let i=0;i<4;i++){
      const t=W*(.123+i*.252)
      panel(t,5.819,.077,W*.242,2.786,0x6f7778,'cristal')
    }
    for(const s of lados)g.round(x+s*1.728,.158,3.182,.195,.139,0xb5957a,.134,12)
    for(const a of [.102,.614,.906]){
      panel(W*a,1.745,.119,W*.157,2.538,0x6e7678,a===.102?'abarrotes':'cristal')
      box(W*a,.463,.142,W*.171,.114,.233,tierra)
    }
    for(const j of [0,1,2]){
      const y=9.489+j*3.044
      panel(W*.498,y,.936,W*.942,j<2?1.944:1.374,0xabb2b5,'oficina')
      box(W/2,y-(j<2?1.024:.744),.983,W*.955,.086,.143,0x987757)
    }
  }else{
    const t=W*.82
    for(const f of [.11,.375,.71,.835,.918])panel(f*W,5.827,.156,.057,2.767,negro)
    panel(W*.892,1.675,.213,.032,2.655,negro)
    for(const y of [1.577,2.431])panel(W*.11,y,.171,W*.174,.065,crema)
    // Globos a distintas alturas, atados encima de la tienda.
    for(let j=0;j<10;j++){
      const a=W*.524+(j-5)*.168
      const y=4.732+.133*(j%3)
      g.ring(a,y,.137,0,0,.126,[0xabb82c,0x568e9e,0x93ae54][j%3])
      g.ring(a-.03,y+.061,.141,0,0,.029,nieve)
    }
    for(const f of [.118,.415,.618,.879]){
      for(let j=0;j<3;j++)panel(W*f,9.476+3.038*j,.973,.044,j===2?1.273:1.926,negro)
    }
    for(const [f,w,c,s] of [[.287,2.588,0xe4c59c,''],[.592,2.523,rosa,''],[.857,2.706,nieve,'LIBRERÍA BAZAR']]){
      const a=W*f
      box(a,3.826,.405,w,1.247,.077,c)
      panel(a-w*.326,3.813,.451,w*.267,1.032,0xe2bab5,'afiches')
      if(s)label(s,a+w*.132,3.943,.459,w*.611,.187,azul)
      else for(let i=0;i<4;i++)g.ring(a+w*(i*.112-.054),3.912,.468,0,0,.173,[sol,rosa,cal,azul][i])
      for(let j=0;j<3;j++)panel(a+w*.131,3.696-.08*j,.452,w*(j%2?.384:.528),.045,c===rosa?cal:gris)
    }
    panel(t,1.473,.267,.251,2.681,0x3e3530)
    letrasVerticales(g,'FOTOCOPIAS',t,1.437,.282,2.508,.219,cal)
    for(let i=0;i<4;i++)panel(W*.693,1.019+i*.464,.168,.417,.423,0xc34b4a,'afiches')
    for(let i=-2;i<=2;i++){
      const t=W*.109+.366*i,y=2.207+.227*Math.cos(i)
      g.ring(t,y,.184,0,0,.119,i%2?sol:cal)
    }
  }
  vano(g,detalle,x,3.042,2.921,madera,'porton',0x93493e,.089)
  vano(g,detalle,W*.757,1.133,2.741,madera,'libros',0xbd9a7c,.091)
  for(const f of [.121,.679])tresCaras(g,detalle,W*f,2.279,.959)
  for(const f of [.301,.823])cristalOscuro(g,detalle,W*f,.739)
}

export const frenteAzulejos={azulejosMontesinos}
