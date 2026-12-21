import { ventana } from './carpinteria'
import { cal, hierro, lados, vano } from './potosiNorteCasas'
import { pantalon } from './ropaMier'

const miel=0xe3c991, arena=0xd1af79, sombra=0xb7996d, pizarra=0x314056, ladrillo=0x983238
const noche=0x30293b, coral=0xe07668, hueso=0xd5d1c6, agua=0x377579

function recuadro(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    panel(W/2,1.751,.019,W,3.444,arena)
    band(H-.269,.291,.164,miel)
    band(H-.071,.133,.243,sombra)
    band(H-.643,.042,.127,pizarra)
    box(W/2,3.928,.053,W,2.142,.081,0xe7d0a1)
    band(5.061,.073,.136,sombra)
    return
  }
  for(let x=.331;x<W;x+=.891)box(x,H-.177,.166,.096,.301,.17,0xa18762)
  for(let x=.46;x<W;x+=.557){
    const y=.272+.741*g.r()
    panel(x,y,.027,.041,.116+.102*g.r(),sombra)
  }
  if(!g.p.ochava){
    const a=g.p.calle==='ADOLFO MIER'?W*.55:W*.434
    g.label('comercial  FORTALEZA',a,H-.443,.156,3.513,.193,pizarra)
  }
}

function puertaRopa(g,detalle,x,b,j){
  vano(g,detalle,x,b,2.514,sombra,'ropa',0xafa796,.112)
  if(!detalle){
    g.panel(x,2.487,.163,b,.283,0xd8c4a4,'cortinaMetal')
    return
  }
  for(const s of lados){
    const a=x+s*(b*.5-.296)
    pantalon(g,a,.163,.422,2*j+(s===1?1:0),s>0||j%2===1)
    if(j%2)g.panel(a,2.041,.203,.538,.389,cal,'ropa')
  }
  if(j===2||j===4)pantalon(g,x-.234,.166,.376,4)
  g.box(x,.157,.311,b+.181,.105,.533,0xb5a483)
}

function figura(g,x,y,d,tela){
  g.ring(x,y+.411,d,0,0,.067,noche,7)
  g.panel(x,y+.139,d,.202,.391,tela)
  for(const s of lados){
    g.line(x+.086*s,y+.302,x+s*.183,y-.063,d,.052,tela)
    g.line(x+.057*s,y-.073,x+s*.103,y-.564,d,.08,pizarra)
  }
}

function nissi(g,detalle){
  const {W,box,panel,label}=g
  const x=W*.506
  puertaRopa(g,detalle,x,W*.779,3)
  if(!detalle){
    box(x,3.947,.187,W*.793,1.831,.213,ladrillo)
    panel(x+.249*W,3.948,.304,W*.269,1.775,hueso)
    return
  }
  g.frame(x,3.947,.351,W*.79,1.813,hueso,.036,.085)
  label('Boutique',x-W*.214,3.675,.322,1.252,.19,cal)
  label('NISSI',x-W*.137,3.386,.325,1.875,.351,cal)
  for(let i=0;i<3;i++)figura(g,x-W*.301+.518*i,4.261,.316,[noche,pizarra,coral][i])
  figura(g,x+W*.252,3.974,.329,noche)
  for(let j=0;j<4;j++)pantalon(g,x+.537*(j-1.5),.221,.491,(j+3)%5)
  panel(x,2.106,.213,W*.749,.068,hueso)
  panel(x,1.59,.241,.058,1.855,hueso)
}

function tiendasMier(g,detalle){
  const {W,box,label,panel}=g
  const ventanas=[.109,.303,.511,.697,.894]
  for(const [i,f] of ventanas.entries()){
    const x=W*f
    puertaRopa(g,detalle,x,W*[.139,.136,.141,.135,.124][i],i)
    if(i===1||i===4)continue
    if(!detalle){
      if(i===0)box(x,3.552,.16,1.983,.681,.183,agua)
      else box(x,3.524,.167,2.641,.954,.254,i===2?noche:0x7993ac)
      continue
    }
    if(i===0){
      g.ring(x,3.558,.268,1.038,.478,.068,agua,20)
      label('LIVICAN',x,3.556,.279,1.821,.354,cal)
    }else if(i===2){
      label('BOUTIQUE',x,3.769,.311,1.388,.211,cal)
      label('EL SHADAI',x,3.423,.314,1.843,.271,coral)
    }else{
      label('Boutique',x-.671,3.806,.328,1.057,.158,cal)
      label('BABY KIDS',x-.159,3.542,.336,1.894,.274,0xf7bc64)
      label('ALEXANDRA',x+.449,3.244,.336,1.476,.161,cal)
    }
  }
  if(detalle){
    const x=W-.644
    box(x,.502,.374,1.095,.74,.62,azulCarro)
    panel(x,.691,.708,1.016,.542,cal,'abarrotes')
    for(let i=0;i<8;i++)box(x+(i-3.5)*.118,1.073,.407,.089,.362,.149,[agua,coral,cal,pizarra][i%4])
  }
}
const azulCarro=0x335f86

function velascoFortaleza(g,detalle){
  const {W,panel,box,label}=g
  for(const f of [.217,.424])puertaRopa(g,detalle,W*f,1.993,2)
  vano(g,detalle,W*.801,W*.277,3.127,miel,'cortinaMetal',hueso,.081)
  ventana(g,detalle,.793*W,4.166,.596,.927,0x765846,'cristal',.124)
  if(!detalle){
    box(W*.355,3.928,.218,2.821,.881,.251,hueso)
    return
  }
  label('Ropa para niños',W*.355,4.166,.361,2.477,.188,hierro)
  for(const [j,t] of [...'COQUITO'].entries())label(t,W*.355+(j-3)*.323,3.856,.367,.297,.293,[agua,coral,pizarra][j%3])
  for(let j=0;j<19;j++)panel(W*.801,.211+.161*j,.13,W*.27,.018,0x928874)
  box(W*.774,1.245,.218,1.217,.057,.092,hierro)
}

function comercialFortaleza(g,detalle){
  recuadro(g,detalle)
  if(g.p.ochava)nissi(g,detalle)
  else if(g.p.calle==='ADOLFO MIER')tiendasMier(g,detalle)
  else velascoFortaleza(g,detalle)
}

export const fortalezaMier={comercialFortaleza}
