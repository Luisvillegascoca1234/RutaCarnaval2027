import { ventana } from './carpinteria'
import { cal,hierro,lados,garabato } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const ladrillo=0xc78363, cedro=0x6a3026, caoba=0x4f2824, angulo=0x50413b

// Dos hojas con tablones de igual ancho bajo una banderola enrejada.
// La hoja de peatones y el vano de carro comparten la altura de dintel.
function porton(g,detalle,x,b,n){
  const {box,panel,frame}=g
  if(!detalle){
    panel(x,1.529,.047,b+.137,2.853,caoba)
    panel(x,2.653,.067,b-.061,.55,0x926951,'cristal')
    box(x,1.259,.081,b,2.22,.11,cedro)
    box(x,.143,.126,b+.117,.101,.261,0x8b8177)
    return
  }
  for(let i=0;i<n;i++){
    const a=x+b*((i+.5)/n-.5),w=b/n-.124
    box(a-w/2,1.534,.136,.061,2.703,.058,caoba)
    for(const y of [.748,1.749]){
      panel(a,y,.141,w-.057,.771,0xaa6a55,'madera')
      frame(a,y,.198,w-.049,.828,cedro,.037,.081)
    }
    for(let j=0;j<=4;j++)panel(a+w*(j/4-.5),2.653,.145,.029,.56,cedro)
  }
  box(x,2.339,.141,b,.081,.077,caoba)
  for(const s of lados)box(x+.083*s,1.251,.195,.033,.174,.096,0xc6a471)
}

function duraznoCaro(g,detalle){
  const {W,H,box,panel,band}=g
  const b=W*.547
  porton(g,detalle,.264*W,W*.393,4)
  porton(g,detalle,.664*W,1.201,2)
  ventana(g,detalle,.871*W,1.769,.198*W,1.416,cedro,'cortina',.053,3)
  if(!detalle){
    band(.156,.114,.081,0x956750)
    band(H-.099,.196,.084,0x924b31)
    box(b/2,(H+3.147)/2,.308,b,H-3.147,.641,0xdb906c)
    box(b/2,H-.141,.353,b+.066,.297,.743,0xb35f3d)
    box(.523*W,3.004,.23,.217,.23,.449,0xa25840)
    g.plano(W,.023,W,-3.641).mosaico(1.832,5.176,.014,3.664,3.719,0xd6b494,'ladrillo',2.331,1.572)
  }else{
    cajaLuz(g,.531*W,1.723,.133)
    panel(.665*W,3.008,.061,.447,.227,angulo)
    g.round(.615*W,3.027,3.063,.412,.082,cal)
  }
  for(const [f,w,d] of [[.275,b-.817,.649],[.795,W-b-.742,.033]]){
    const x=f*W
    ventana(g,detalle,x,5.168,w,2.085,cedro,'visillo',d,6)
    if(detalle)for(let j=-1;j<=1;j++)panel(x,5.179+j*.596,d+.087,w,.045,caoba)
  }
}

// El cambio de color del ladrillo y la junta del portón coinciden
// con la medianera que se ve antes de la esquina de Jesús María.
function muroJuntoACaro(g,detalle){
  const {W,H,box,panel,band}=g
  const b=W*.517, x=b/2
  if(!detalle){
    g.mosaico((W+b)/2,H/2,.009,W-b,H,0xc6d1bc,'ladrillo',2.017,1.402)
    band(H-.082,.172,.103,0x908478)
    for(const a of [.079,b+.007,W-.082])box(a,H/2,.037,.153,H,.161,0x9d9485)
    for(const s of lados)panel(x+s*b*.236,1.633,.085,b*.462,3.044,0x684d40,'metal')
    box(x,3.179,.094,b-.133,.091,.099,angulo)
    return
  }
  for(const s of lados){
    box(x+s*.051,1.651,.122,.044,3.059,.054,angulo)
    panel(x+s*.876,2.157,.119,.327,.549,0xc3bca4,'afiches')
    for(const h of [.322,2.875])box(x+s*(b/2-.133),h,.127,.187,.046,.064,hierro)
  }
  box(x,1.21,.164,.512,.066,.069,angulo)
  garabato(g,b+.225,W-.233,1.029,0x535d68,.045)
  garabato(g,b+.683,W-.472,.689,ladrillo,.047)
}
export const portonesJuntoAYpfb={duraznoCaro,muroJuntoACaro}
