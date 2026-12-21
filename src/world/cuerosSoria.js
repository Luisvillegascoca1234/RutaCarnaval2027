import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cal,garabato,hierro,lados } from './potosiNorteCasas'
import { colgante,tejado,cajaLuz,letrasVerticales } from './potosiCasas'
import { lajas } from './rodriguezPiezas'

const maiz=0xba7549, roble=0x643b2d, barro=0xb5a087, musgo=0x5f6554
const guinda=0x8f5144, gris=0x898682, cuero=0x786b48, cobalto=0x445361

// De la empalizada de Montecinos quedan el zócalo de piedra y unos
// tramos de tapia. La coronación sigue los adobes que se desprendieron.
function tapiaSoria(g,detalle){
  const {W,box,panel,r}=g
  if(!detalle){
    box(W/2,.574,-.226,W,1.124,.461,0x9e8970)
    box(W/2,1.099,.085,W,.104,.246,barro)
    box(W/2,1.971,-.228,W,1.856,.471,barro)
    box(W/2,.136,-2.729,W,.163,5.435,0x8b7963)
    panel(W/2,1.927,.021,W,1.659,0xb9a086,'estuco')
    box(.161,1.716,.094,.209,3.314,.249,0x99856c)
    const n=Math.ceil(W/.423)
    for(let i=0;i<n;i++){
      const x=W*(i+.5)/n,t=i/n
      const h=.332+.156*Math.sin(t*21)-.212*Math.sin(t*4.637)
      box(x,2.727+h*.5,-.221,W/n+.011,h+.27,.529,barro)
    }
  }else{
    lajas(g,0,W,.155,.888,.016,[0xb8a486,0xb4a382,0x988570,0xa59586],.512)
    for(let j=0;j<8;j++){
      const y=1.209+j*.232
      for(let k=0;k<9;k++){
        const a=k*W/9
        const h=.214-.035*r()
        box(a+W/18,y,.011,W/9-.033,h,.039+.045*r(),j%3?0xbba68f:barro)
      }
    }
    garabato(g,.333,1.611,1.794,0x897966,.118)
    g.line(1.236,2.338,1.187,2.093,.098,.093,0x776449)
    g.line(2.933,2.664,2.878,2.216,.098,.046,0x806e5a)
  }
}

// Las dos puertas de tablas tienen umbrales a distinta altura.
// Las piedras de arranque se ven entre los marcos de revoque naranja.
function dosPuertasSoria(g,detalle){
  const {W,H,band,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,0xc0b6a9,'estuco',3.117,4.117)
    g.mosaico(W/2,.628,.031,W,1.161,0xb3a794,'piedra',2.681,1.471)
    band(H-.066,.146,.279,maiz)
    band(H-.247,.173,.111,0xc7b9a8)
  }
  for(const [i,f] of [.267,.739].entries()){
    const x=f*W,b=1.144,y=i===0?.281:.137
    if(!detalle){
      panel(x,y+1.405,.055,b+.551,2.989,0xc6845e)
      panel(x,y+1.286,.073,b+.072,2.58,roble)
      panel(x,y+2.356,.095,b-.049,.461,0xc3b896,'cristal')
      for(const s of lados)panel(x+s*b*.246,y+1.052,.092,b*.484,2.093,s<0?0x985736:0xb57e48,'madera')
      box(x,y-.046,.183,b+.538,.132,.417,gris)
    }else{
      box(x,y+1.244,.115,.049,2.482,.061,roble)
      for(const s of lados)g.frame(x+s*b*.249,y+1.021,.139,b*.371,1.912,roble,.028,.042)
    }
  }
  if(detalle){
    cajaLuz(g,.084*W,1.81,.082)
    box(.064*W,2.477,.116,.076,2.39,.116,0xbaa986)
    garabato(g,.824*W,.962*W,1.352,0x706b73,.049)
  }
}

function rotuloCuero(g,x,y,d){
  const palabra='CUEREXPRESS'
  for(let i=0;i<palabra.length;i++){
    const t=(i-5)/5
    g.label(palabra[i],x+t*.536,y+.211-.292*t*t,d,.088,.142,i%4?cobalto:0x677a76,0,-.899*t)
  }
  g.panel(x,y-.316,d,1.193,.018,0x778795)
}

// Aviso pintado, el dibujo del maletín y las guanteras junto a la
// reja plegada. El texto grande se interrumpe con el parche de cemento.
function cueroSoria(g,detalle){
  const {W,H,box,panel,label}=g
  const x=.401*W
  tejado(g,detalle,{metal:.252,d:.389,fondo:3.048,alto:1.127})
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xe6ddcd,'estuco',3.147,3.187)
    panel(x,1.635,.069,1.173,2.947,hierro,'abarrotes')
    panel(x,2.852,.091,1.139,.422,0x4f4136)
    box(x,3.134,.073,1.51,.118,.181,0x877866)
    box(W*.436,5.707,.055,2.083,1.526,.123,0x8c4a36)
    g.band(4.651,.104,.172,gris)
    box(x-.276,1.475,.147,.586,2.388,.168,0xd1c5ac)
  }else{
    g.grille(x-.265,1.499,.239,.46,2.34,.173,cal)
    g.grille(x,2.868,.136,1.064,.379,.166,barro)
    const a=W*.736
    colgante(g,x+.338,3.774,1.354,.872,0xe2d6bc,rotuloCuero,.185)
    panel(W*.134,5.617,.062,.921,.779,musgo)
    label('CUERO',W*.134,5.522,.079,.858,.163,cal,0,.273)
    label('CUEREXPRESS',W*.498,4.128,.041,W-.187,.551,musgo)
    for(const [i,s] of ['CONFECCIÓN','CABALLEROS','CHAMARRAS','PANTALONES'].entries())
      label(s,x-.991,3.51-i*.224,.043,1.238,.132,i<2?cobalto:gris)
    for(const [i,s] of ['ARTÍCULOS DE VIAJE','Y OTROS','MALETAS','MONEDEROS','BILLETERAS'].entries())
      label(s,a+.228,3.584-i*.234,.041,2.212-i*.206,.136,i<2?0x6b6861:0x9f9886)
    panel(x-.683,1.753,.094,.213,2.625,0x814939)
    letrasVerticales(g,'CUERO',x-.684,2.232,.109,.839,.112,0xceae65)
    const color=0x807956
    g.ring(a,1.811,.061,.14,.149,.046,cobalto)
    panel(a,1.411,.067,.921,.711,color)
    g.frame(a,1.411,.085,.808,.607,0xaa977b,.019,.051)
    for(const s of lados)panel(a+s*.314,1.411,.093,.037,.671,cuero)
    panel(a,1.57,.094,.85,.042,barro)
    g.ring(x-1.018,1.503,.058,.267,.38,.054,cuero)
    for(const s of lados)g.line(x-1.027+s*.219,1.733,x-1.036+s*.403,1.283,.059,.114,cuero)
    // Revoque reciente sobre la pintura original.
    g.quad([x-.51,3.157,.06],[x+.481,3.128,.06],[x+.437,4.056,.06],[x-.272,4.613,.06],0xb4a99a)
    garabato(g,W*.857,W*.969,1.86,0x4e617b,.065)
  }
  ventana(g,detalle,x+.096,5.621,1.756,1.072,0x835437,'cortina',.124,4)
}

function balconCerradoSoria(g,detalle){
  const {W,H,box,panel}=g
  const x=W*.519
  puertaVieja(g,detalle,x,1.488,2.641,roble,.076)
  tejado(g,detalle,{d:.873,alto:.741,metal:1,tono:guinda})
  if(!detalle){
    g.mosaico(W/2,1.781,.014,W,3.351,0x9d9077,'estuco',3.471,3.33)
    g.mosaico(W/2,(H+3.337)/2,.027,W-.372,H-3.25,0xd48d6d,'ladrillo',2.015,1.322)
    box(W/2,3.379,.47,W-.071,.211,1.021,cal)
    for(const s of lados)box(W/2+s*(W/2-.141),5.167,.297,.296,3.658,.684,barro)
    panel(W/2,4.859,.074,1.143,2.707,0x96564a,'madera')
    panel(W/2,5.623,.093,.955,1.073,0x734c45,'cristal')
    box(x,3.006,.283,2.016,.105,.71,0xb6ad99,.145)
  }else{
    panel(W/2,5.701,.132,1.049,.057,roble)
    panel(W/2,5.543,.129,.058,1.128,roble)
    const d=.909
    for(const y of [3.561,3.927,4.359])box(W/2,y,d,W-.284,.038,.047,gris)
    for(let j=0;j<=12;j++){
      const a=.179+j*(W-.358)/12
      box(a,3.941,d,.019,.891,.027,gris)
      if(j===12)continue
      for(const s of lados)g.ring(a+.138,3.961+s*.184,d+.016,.093,.129,.017,gris,9)
    }
    garabato(g,.193,x-.935,1.567,hierro,.044)
    panel(.235*W,1.618,.128,.374,1.296,0xdbdacd,'afiches')
    for(let k=-8;k<=8;k++)box(x+k*.121,3.063,.297,.061,.024,.727,cal,.145)
    cajaLuz(g,W-.267,1.962,.073)
  }
}

export const cuerosDeSoria={tapiaSoria,dosPuertasSoria,cueroSoria,balconCerradoSoria}
