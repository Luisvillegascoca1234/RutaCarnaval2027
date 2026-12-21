import { ventana } from './carpinteria'
import { cal,garabato,hierro,lados,vano,zocalo } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'
import { tigo } from './octubreNortePiezas'
import { cubiertaOchava } from './cubiertaOchava'

const granate=0x934e41,madera=0x643b2d, arena=0xb29d88, claro=0xdfcaaa, sombra=0x49372c

function azulLaPlata(g,detalle){
  const {W,H,p,panel}=g,caro=p.calle==='CARO'
  cubiertaOchava(g,detalle,!caro||p.ochava,caro||p.ochava,arena,0x9d9887,
    {chapa:true,alto:.953,d:.143,pendiente:.391,fascia:0x35427b})
  if(p.ochava){
    vano(g,detalle,W/2,1.441,2.936,claro,'abarrotes',0xaba494,.098)
    if(!detalle)g.frame(W/2,1.594,.134,1.587,2.937,claro,.251,.193)
    else for(const s of lados)for(let j=0;j<7;j++)
      panel(W/2+s*.918,.453+j*.341,.157,.17,.149,j%2?granate:0x475597)
    return
  }
  if(!detalle){
    g.mosaico(W/2,H/2,.017,W,H,p.color,'estuco',2.553,2.132)
    zocalo(g,.31,0x57566a,'cemento',.033)
  }else{
    for(const f of [.277,.824])tigo(g,f*W,1.862,.056,.941)
    const a=W*(caro?.936:.185)
    panel(a,2.935,.097,1.353,.763,0x326e50)
    g.label('VECINO',a,3.183,.115,1.066,.129,cal)
    for(let k=0;k<4;k++)panel(a,3.017-.096*k,.116,1.033+.072*g.r(),.041,0xccc8ac)
    for(let i=0;i<28;i++)panel(g.r()*W,.235+g.r()*.421,.049,.036+.208*g.r(),.18*g.r(),0x8b7c68)
  }
  ventana(g,detalle,W*.522,1.845,1.224,1.431,madera,'cortina',.056)
  if(detalle)rejas(g,W*.522,1.845,.22,1.294,1.482,hierro)
}

// La casa rosada da a la bajada de Caro. La franja de sillar y las
// dos cintas blancas continúan por la subida de La Plata.
function rosaLaPlata(g,detalle){
  const {W,H,p,band,panel,box}=g
  const caro=p.calle==='CARO'
  if(!detalle){
    g.mosaico(W/2,H/2,.015,W,H,0xc88a7f,'estuco',2.812,2.633)
    zocalo(g,caro?1.934:1.512,0xa27968,'piedra',.038)
    for(const y of [2.815,4.868,H-.746])band(y,.145,.096,claro)
    band(H-.056,.164,.242,claro)
  }else{
    garabato(g,.243*W,.418*W,caro?2.474:1.411,0x67524b,.069)
    if(caro)garabato(g,.711*W,.962*W,2.385,0x5a605c,.073)
  }
  for(const f of caro?[.38,.662]:[.663]){
    const y=caro?3.951:3.882
    ventana(g,detalle,W*f,y,1.34,1.267,madera,'visillo',.113,2)
    if(detalle){
      if(caro)rejas(g,W*f,y,.254,1.415,1.378,granate)
      else g.grille(W*f,y,.244,1.452,1.379,.168,cal)
    }
  }
  if(caro)return
  const x=.334*W
  if(!detalle){
    panel(x,3.261,.118,1.486,3.075,arena)
    panel(x,3.183,.137,1.282,2.914,madera,'madera')
    box(x,1.691,.128,1.733,.163,.341,arena)
  }else{
    for(const s of lados)g.frame(x+s*.31,3.026,.227,.528,2.241,sombra,.062,.068)
    panel(x,4.87,.136,.366,.176,0x293e50)
    box(W-.17,H/2,.19,.117,H,.124,0x956455)
  }
}

function galeriaAltaPlata(g,detalle){
  const {W,H,band,box}=g
  if(!detalle){
    zocalo(g,1.318,arena)
    for(const y of [1.321,4.162,H-.716])band(y,.142,.197,arena)
    for(const y of [4.318,H-.559])band(y,.196,.477,0xb49775)
    band(H-.243,.179,.301,claro)
    band(H-.079,.153,.613,madera)
    for(const f of [.016,.342,.98])box(f*W,H/2,.096,.257,H-.174,.241,claro)
  }
  for(const [i,f] of [.121,.264,.469,.652,.851].entries()){
    ventana(g,detalle,W*f,6.166,1.393,1.885,madera,'visillo',.078,2)
    if(!detalle)box(W*f,7.289,.177,1.857,.219,.323,claro)
    if(i===0||i===3)vano(g,detalle,W*f,1.386,3.284,madera,'madera',0x956a48)
    else{
      ventana(g,detalle,W*f,2.483,1.447,1.672,madera,'visillo',.072)
      if(detalle)rejas(g,W*f,2.483,.19,1.514,1.748,hierro)
    }
  }
}

export const rematesDeLaPlata={azulLaPlata,rosaLaPlata,galeriaAltaPlata}
