import { cal, garabato, hierro, lados, vano } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz, colgante, letrasVerticales } from './potosiCasas'

const tostado=0x865539, nogal=0x573631, tinta=0x223444
const lino=0xdcd1b9, cemento=0x948677, rojo=0xa3272a, siena=0xb97150

function importadoraOriental(g,detalle){
  const {W,H,box,band,panel,label}=g
  if(!detalle){
    g.mosaico(W*.5,1.713,.012,W,3.363,0xe0d4ba,'estuco',2.113,2.61)
    box(W*.5,(H+3.685)/2,.337,W,H-3.685,.648,siena)
    g.mosaico(W*.5,(H+3.685)/2,.674,W,H-3.685,0xe2c0a1,'ladrillo',2.038,1.228)
    for(const t of [3.643,6.809,H-.417])band(t,t>4?.407:.551,.688,lino)
    for(const f of [.037,.541,.957])box(f*W,3.335,.351,.227,.173,.73,lino)
    for(const a of [.046,W-.043])box(a,5.069,.691,.096,6.804,.097,0x874731)
    band(H-.077,.146,.857,0x965a3c)
  }else{
    label('IMPORTADORA',W*.311,3.627,.698,W*.464,.312,0x604734)
    label('ORIENTAL',W*.788,3.627,.698,W*.331,.312,0x644734)
    for(const f of [.034,.576,.979]){
      const x=W*f
      g.line(x-.067,3.733,x+.071,3.489,.709,.057,0x676555)
      g.line(x-.049,3.605,x+.073,3.678,.715,.041,0x736d5c)
    }
    label('SUCURSAL',W*.246,3.124,.089,W*.396,.286,tinta)
    label('ORURO',W*.754,3.124,.089,W*.281,.286,tinta)
    letrasVerticales(g,'LLANTAS',W*.348,1.772,.083,2.197,.276,tostado)
    letrasVerticales(g,'CAMARAS',W*.685,1.772,.083,2.149,.273,tostado)
    garabato(g,W*.394,W*.632,.618,tinta,.065)
  }
  for(const f of [.166,.841])puertaVieja(g,detalle,f*W,W*.252,2.716,nogal,.059,4)
  const x=W*.516,w=W*.245
  ventana(g,detalle,x,2.077,w,1.618,nogal,'cortina',.048,4)
  if(detalle){
    for(let j=0;j<4;j++){
      const a=x+w*(j/4-.5)
      for(let k=0;k<4;k++){
        const t=1.26+k*.403
        for(const s of lados)g.line(a,t+.202+s*.191,a+w*.25,t+.202-s*.191,.159,.018,hierro)
      }
    }
  }
  for(const y of [5.425,8.778]){
    for(const [f,b] of [[.284,.361],[.767,.314]]){
      ventana(g,detalle,W*f,y,W*b,1.651,nogal,'visillo',.708,4)
      if(!detalle)box(W*f,y-.915,.783,W*b+.214,.124,.314,lino)
    }
  }
}

// Figura pintada en la persiana, con un escudo de chapa a la izquierda.
// El rótulo rojo se lee al doblar desde Pagador.
function emblema(g,x,y,d){
  const oro=0xe3a532
  g.panel(x,y-.289,d,.767,.089,0x458393)
  g.ring(x,y+.077,d+.002,0,0,.228,0xd7d2b9)
  for(const s of lados){
    g.ring(x+s*.128,y+.179,d+.004,0,0,.076,0x464148)
    g.ring(x+s*.102,y+.113,d+.008,0,0,.04,cal)
    g.ring(x+s*.077,y-.156,d+.011,0,0,.083,0x313437)
  }
  g.quad([x-.39,y+.21,d+.02],[x-.107,y+.272,d+.02],
    [x-.109,y-.03,d+.02],[x-.254,y-.263,d+.02],rojo)
  g.label('F',x-.232,y+.078,d+.029,.171,.214,oro)
  g.line(x+.164,y-.149,x+.307,y+.342,d+.01,.044,oro)
  g.ring(x+.311,y+.327,d+.012,.063,.066,.022,oro)
}

function autotalHerrera(g,detalle){
  const {W,H,panel,band,box}=g
  if(!detalle){
    band(1.857,3.63,.034,0xd8c6b2)
    band(3.53,.247,.131,cemento)
    g.mosaico(W*.5,5.398,.079,W,3.613,0xe1b2a1,'ladrillo',2.122,1.331)
    for(const f of [.024,.932])box(W*f,3.583,.104,.221,7.056,.238,cemento)
    band(H-.144,.271,1.311,cemento)
    band(H-.303,.136,1.183,0xb9a476)
    band(H-.029,.132,1.329,0xae6b4a)
  }else{
    for(let t=.241;t<W;t+=.525)box(t,H-.356,.641,.117,.149,1.386,0x7c5a44)
    for(const f of [.229,.923])box(W*f,H-.344,.892,.044,.062,1.751,0x8a7961)
    for(const y of [1.536,2.013,2.486])cajaLuz(g,W*.061,y,.235)
    garabato(g,.175*W,.365*W,1.377,0x352f36,.154)
    garabato(g,.466*W,.646*W,.387,0x372f32,.136)
  }
  ventana(g,detalle,W*.493,5.584,2.098,1.511,cal,'cristal',.133,3)
  if(detalle){
    panel(W*.493,5.584,.169,2.076,1.508,0x8d555a,'espejo')
    for(const s of lados)panel(W*.494+s*.353,5.586,.224,.047,1.522,cal)
  }
  vano(g,detalle,.266*W,1.672,2.963,0x753334,'cortinaMetal',0xb16a57,.096)
  vano(g,detalle,.798*W,1.284,2.977,0x694b46,'cortinaMetal',0xe6e0d4,.091)
  const x=.534*W
  if(!detalle){
    panel(x,2.137,.109,.851,1.686,0xe9e3d6,'cortinaMetal')
    g.frame(x,2.137,.17,.882,1.732,lino,.079,.117)
  }else{
    emblema(g,x,2.073,.144)
    const a=.798*W
    for(let i=0;i<8;i++){
      const u=a+(i-4)*.16
      panel(u,1.641,.239,.032,2.975,hierro)
      for(const y of [.681,1.02,2.286,2.625]){
        g.line(u,y,u+.16,y+.302,.243,.022,hierro)
        g.line(u+.16,y,u,y+.302,.243,.022,hierro)
      }
    }
    colgante(g,W*.898,3.677,1.172,.758,rojo,(f,x,y,d)=>{
      f.label('AUTOTAL',x,y,d,1.085,.211,cal)
      f.label('PARTS',x+.358,y-.169,d,.347,.082,cal)
      const perfil=[[-.514,.157],[-.366,.178],[-.107,.301],[.093,.328],[.281,.219],[.514,.183]]
      for(let i=1;i<perfil.length;i++){
        const [a,b]=perfil[i-1],[u,v]=perfil[i]
        f.line(x+a,y+b,x+u,y+v,d,.014,cal)
      }
    })
  }
}

export const llantasHerrera={importadoraOriental,autotalHerrera}
