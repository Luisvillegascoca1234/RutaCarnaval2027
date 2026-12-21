import { ventana } from './carpinteria'
import { garabato, lados } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'

const hueso=0xece1c8, gris=0x9f907a, paja=0xd9c294, hierro=0x352f29
const crema=0xe9dcbb, tinta=0x593a2b, rojo=0xac5543

// En el pabellón intermedio las ventanas de los extremos se pliegan
// alrededor de dos salientes. El de arriba se lee contra ladrillo visto.
function miradorAula(g,detalle,este){
  const {W,H,box,quad}=g
  const centro=este?W-1.937:1.937
  const puntos=[[-1.936,.367],[-1.097,1.036],[1.097,1.036],[1.936,.367]]
  if(!detalle){
    for(const y of [3.617,7.837,H-.307])quad(...puntos.map(([x,d])=>[centro+x,y,d]),crema)
    box(centro,3.684,.544,2.257,.157,1.107,hueso)
  }
  for(let j=0;j<3;j++){
    const [a,d]=puntos[j],[b,e]=puntos[j+1]
    const f=g.plano(centro+a,d,centro+b,e)
    const m=f.W/2
    if(!detalle){
      f.panel(m,(H+3.291)/2,0,f.W,H-3.928,crema,'cemento')
      f.band(3.697,.163,.111,hueso)
      f.band(5.117,.104,.15,paja)
      f.band(7.781,.094,.107,gris)
      f.band(9.427,.121,.144,paja)
    }
    for(const [y,h] of [[6.087,1.746],[10.142,1.317]]){
      if(!detalle)f.panel(m,y,.034,f.W,h,y<7?0x847f77:0xc1a297,'oficina')
      else{
        f.frame(m,y,.153,f.W-.067,h,hierro,.051,.101)
        const n=j===1?4:2
        for(let i=1;i<n;i++)f.panel(f.W*i/n,y,.137,.041,h,hierro)
        for(const v of lados)f.panel(m,y+v*h*.17,.149,f.W,.034,hierro)
      }
    }
  }
}

function miradoresSaracho(g,detalle){
  const {W,H,box,band,panel}=g
  const n=8
  if(!detalle){
    g.mosaico(W/2,2.156,.012,W,4.096,0xede6d5,'estuco',4.584,3.139)
    box(W/2,6.085,.103,W,4.261,.423,hueso)
    box(W/2,8.095,.124,W,.438,.527,crema)
    g.mosaico(W/2,(H+8.176)/2,.037,W,H-8.163,0xc68067,'ladrillo',2.634,2.137)
    band(4.057,.18,.529,0xe6dfcd)
    band(H-.106,.198,1.044,hueso)
    band(.201,.199,.044,gris)
    box(W*.537,4.881,.412,W*.457,1.376,.309,crema)
    box(W*.561,9.064,.237,W*.43,1.643,.462,crema)
    for(const f of [.31,.746])box(W*f,5.085,.483,.177,1.994,.244,hueso)
  }else{
    // Restos de pintura de varios tamaños entre el zócalo y las aulas.
    for(let j=0;j<15;j++){
      const a=.229+j*(W-.458)/15,b=a+W*.051
      garabato(g,a,b,1.487+g.r()*.239,j<4?0x40887e:j%4===2?rojo:0x4d4339,.056)
      garabato(g,a+.216,b+.274,.765+g.r()*.268,j%5===1?rojo:0x766250,.049)
    }
    for(let i=0;i<3;i++)panel(W*.154,.967+i*.279,.062,W*.211,.067,0x668f7f)
  }
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n
    const b=W/n*.611
    ventana(g,detalle,x,2.865,b,1.621,tinta,'oficina',.061,3)
    if(detalle){
      rejas(g,x,2.856,.227,b+.058,1.753,hierro)
      for(const k of [-1,0,1])panel(x+k*b*.219,2.969,.116,.114,.309,k===0?rojo:0x8a8376)
    }
  }
  for(let i=0;i<4;i++){
    const w=(W-8.451)/4,x=4.226+w*(i+.5)
    const b=w*(i%2?.601:.835)
    ventana(g,detalle,x,6.451,b,1.649,hierro,'oficina',.361,Math.ceil(b/.531))
    if(!detalle)box(x,5.532,.483,b+.192,.128,.483,paja)
    else for(const s of lados)panel(x,6.484+s*.348,.47,b,.037,hierro)
    ventana(g,detalle,x,10.126,b*.716,1.247,tinta,'cristal',.089,4)
  }
  for(const este of [false,true])miradorAula(g,detalle,este)
}

export const pabellonSaracho={miradoresSaracho}
