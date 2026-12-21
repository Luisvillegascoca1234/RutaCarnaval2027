import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { puerta, medidor, nogal, piedra } from './octubreSurOficios'
import { cal, hierro, lados, puertaVieja, revestir } from './octubreNortePiezas'
import { colgante, tejado } from './potosiCasas'

const hueso=0xe2d8c5, rojo=0x994439, gris=0x9a978e, botella=0x466055, acero=0x545457
const terracota=0xad6646, lila=0x636181

// Dos banderas en sucesión vistas desde Aldana. El poste oculta
// parte de los textos. Se reproduce sólo lo que se alcanza a leer.
function funerariasIngavi(g,detalle){
  const {W,H,panel,box,band,p}=g
  const largo=p.porton
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,p.color,'estuco',4.175,3.992)
    revestir(g,largo?1.357:.912,largo?0x925448:0xb7a588,'cemento',.113,.029)
    band(H-.412,.113,.139,0xd7d0bf)
    band(H-.214,.071,.226,0xb0a18d)
    band(H-.072,.143,.362,largo?gris:0xc4b098)
    if(largo){
      const x=W*.271
      panel(x,1.763,.056,3.222,3.169,0x3d2a29)
      panel(x,1.741,.065,3.063,3.122,0x922f30,'porton')
      for(const s of lados)box(x+s*1.677,1.771,.11,.217,3.297,.219,hueso)
      box(x,3.448,.161,3.578,.161,.352,hueso)
      box(x,3.609,.309,3.852,.121,.786,0xb4a998,.08)
    }
  }
  if(largo){
    const x=W*.271
    ventana(g,detalle,W*.799,1.866,2.42,1.578,nogal,'visillo',.062,4)
    puertaVieja(g,detalle,W*.551,1.247,2.676,0x754336,.076)
    if(!detalle)return
    rejas(g,W*.799,1.866,.194,2.454,1.581,hierro)
    for(let j=-3;j<=3;j++)box(x+j*.394,1.744,.106,.033,3.122,.054,rojo)
    box(x,1.259,.15,.621,.081,.081,acero)
    medidor(g,.07*W,1.264)
    colgante(g,W*.465,3.18,1.579,.823,lila,(f,a,y,d)=>{
      f.label('Funeraria',a,y+.147,d,1.364,.222,cal)
      f.panel(a,y-.167,d,1.37,.227,rojo)
      for(const s of lados)f.line(a+.529*s,y-.166,a+.184*s,y-.166,d+.009,.029,hueso)
    })
    return
  }
  puerta(g,detalle,.215*W,1.347,2.749,0x6d4935,hueso,.095)
  if(!detalle){
    panel(.691*W,1.529,.063,1.982,2.782,0x565456,'cortinaMetal')
    box(.683*W,3.044,.094,2.254,.217,.218,0x735641)
    return
  }
  for(const s of lados)box(.689*W+s*1.033,1.541,.088,.081,2.853,.141,0x817766)
  medidor(g,W*.408,1.317)
  colgante(g,W*.393,3.818,1.964,1.09,0x9eb7c3,(f,a,y,d)=>{
    f.panel(a,y-.223,d,1.942,.581,hueso)
    f.label('FUNERARIA',a+.012,y+.273,d+.016,1.765,.24,cal)
    f.label('FUNERARIA',a,y+.296,d+.027,1.753,.215,rojo)
    for(const s of lados){
      f.line(a+s*.216,y-.163,a+s*.668,y-.244,d+.021,.037,botella)
      f.ring(a+s*.257,y-.161,d+.032,0,0,.08,rojo)
    }
    f.panel(a,y-.165,d+.036,.052,.372,0x645140)
    f.panel(a,y-.074,d+.041,.228,.051,0x645140)
  })
}

// En el tramo sin toma lateral se mantienen las alturas y los huecos
// del levantamiento, con llaves distintas para cada uno de los balcones.
function balconesIngavi(g,detalle){
  const {W,H,p,box,panel,band}=g
  const este=p.este,base=este?3.968:4.139
  const marco=este?0x824c3d:botella
  const baranda=este?hierro:0x535749
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,p.color,'estuco',4.136,4.72)
    revestir(g,este?.844:1.113,este?0x918371:0x9b8e7e,'piedra',.119,.021)
    band(base-.103,.147,.167,0xb89c80)
    band(base+.027,.073,.236,hueso)
    band(H-.688,.146,.182,0xc3ab87)
    band(H-.268,.226,.281,0xddc7ad)
    band(H-.118,.087,.396,marco)
    if(este)for(let j=0;j<7;j++)panel(W/2,1.312+j*.388,.015,W,.029,0xb79772)
  }else{
    for(let i=0;i<17;i++)box(W*(i+.5)/17,H-.469,.183,.163,.196,.216,0xc4a785)
    medidor(g,este?W*.448:W*.613)
  }
  tejado(g,detalle,{metal:este?1:.192,tono:terracota,alto:.914,fondo:3.159,d:.383})
  for(const f of (este?[.244,.721]:[.283,.762])){
    const a=W*f,b=este?1.334:1.411,y=base+.339,h=H-y-1.258
    ventana(g,detalle,a,y+h*.5,b,h,marco,'cortina',.041,2)
    const vuelo=este?.416:.693,ancho=b+.557
    if(!detalle){
      g.frame(a,y+h/2,.198,b+.102,h+.101,0xccae8e,.144,.198)
      box(a,y+h+.252,.163,b+.719,.121,.329,hueso)
      box(a,y-.196,vuelo/2,ancho+.164,.165,vuelo+.14,0xb29c83)
      box(a,y-.304,vuelo*.384,ancho,.078,vuelo*.997,0xab8a6c)
      continue
    }
    if(este)g.railing(a,y-.109,vuelo,ancho,.872,baranda,true)
    else{
      for(const h of [.018,.749,.829])box(a,y+h,vuelo,ancho,.028,.042,baranda)
      for(let j=-5;j<=5;j++){
        const x=a+ancho*j/10
        box(x,y+.364,vuelo,.029,.923,.036,baranda)
        if(j===5)continue
        for(const v of [.191,.542])g.ring(x+ancho*.05,y+v,vuelo+.027,.082,.139,.019,baranda,9)
      }
    }
    for(const s of lados){
      const x=a+s*ancho/2
      box(x,y+(este?.749:.829),vuelo/2,.043,.048,vuelo,baranda)
      for(let d=.142;d<vuelo;d+=.137)box(x,y+.321,d,.028,.881,.034,baranda)
      box(a+s*b*.419,y-.468,vuelo*.233,.217,.291,vuelo*.557,piedra)
    }
  }
  if(este){
    arcoDeMadera(g,detalle,W*.291,2.375,2.551,marco)
    puerta(g,detalle,W*.734,1.726,3.082,nogal,hueso)
  }else{
    for(const a of [.139,.859])puerta(g,detalle,W*a,1.089,2.874,0x795039,0xc0ac8e,.103)
    arcoDeMadera(g,detalle,W*.499,1.841,2.674,0x644133)
  }
}

function arcoDeMadera(g,detalle,x,b,y,marco){
  puertaVieja(g,detalle,x,b,y-.131,marco,.053,4)
  if(!detalle){
    g.arch(x,y,.206,b*.506,.647,.177,0xc5ad91,0x513c30,16,.112)
    for(const s of lados)g.box(x+s*(b*.5+.093),y*.5+.067,.088,.178,y-.117,.185,0xb3997b)
    return
  }
  for(let j=1;j<10;j++){
    const a=j*Math.PI/10
    g.line(x,y,x+b*.485*Math.cos(a),y+.64*Math.sin(a),.143,.031,0xac8662)
  }
  g.box(x,y,.127,b,.072,.077,marco)
  g.box(x,y+.711,.167,.226,.259,.176,hueso)
}

// El perímetro del jardín se divide en paños muy cortos. El zócalo y
// el remate continúan sobre las dos esquinas sin repetir la entrada.
function tapiaIngavi(g,detalle){
  const {W,H,p,band,panel,box}=g
  const color=p.hoja, x=W*.493, b=Math.min(3.243,W-.997), h=H<4?2.742:3.15
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,p.color,'estuco',3.816,3.502)
    revestir(g,.691,p.ladrillo?0x84463c:0x9c8c79,'piedra',.124,.018)
    band(H-.184,.191,.177,p.ladrillo?0xc18266:0xbaac94)
    band(H-.062,.111,.211,p.ladrillo?0x9c4839:0x78695f)
    if(!color)return
    panel(x,.138+h/2,.074,b+.133,h+.118,0x4f342e)
    panel(x,.136+h/2,.085,b,h,color,'porton')
    for(const s of lados)box(x+s*(b/2+.089),h/2+.139,.079,.134,h+.021,.173,0xc8a687)
    box(x,h+.258,.093,b+.482,.223,.222,nogal)
    box(x,h+.483,.294,b+.614,.117,.732,terracota,.116)
    return
  }
  for(let i=0;i<W*1.4;i++){
    const a=g.r()*W,y=g.r()>.41?.724:H-.313
    g.line(a,y,a+g.r()*.191,y-.133*g.r(),.028,.044,i%2?0xac8e77:0xcab19a)
  }
  if(!color)return
  for(const s of lados){
    for(const y of [.418,h-.204])panel(x+s*b*.401,y,.118,b*.178,.068,acero)
    box(x+s*.068,1.226,.151,.044,.198,.083,gris)
  }
  const n=Math.ceil(b/.171)
  for(let i=1;i<n;i++)panel(x-b/2+b*i/n,.136+h/2,.112,.014,h,nogal)
  medidor(g,.064*W)
}

function miradorPlazaIngavi(g,detalle){
  const {W,H,box,panel,band}=g
  const x=W*.639
  puerta(g,detalle,W*.197,1.457,2.869,nogal,0xb4967f)
  if(!detalle){
    revestir(g,.953,0x976f58)
    panel(x,1.613,.029,W*.521,2.894,0x894b3b,'cortinaMetal')
    box(x,3.119,.121,W*.565,.227,.248,nogal)
    box(W/2,6.947,.168,W,H-3.453,.338,0xcbba9f)
    for(const y of [3.541,6.976,H-.149]){
      band(y-.167,.152,.657,nogal)
      band(y,.194,.819,hueso)
    }
  }
  for(let j=0;j<2;j++){
    const y=5.384+3.329*j
    ventana(g,detalle,W*.197,y,1.193,1.974,nogal,'visillo',.378,2)
    ventana(g,detalle,x,y,W*.519,1.995,nogal,j?'visillo':'cristal',.379,6)
    if(!detalle){
      for(const s of lados)box(x+s*(W*.261+.117),y,.366,.18,2.549,.374,0xcda28a)
    }else{
      g.railing(x,y-.932,.677,W*.518,.573,acero,j===0)
      for(const s of lados)box(x+s*.25*W,y-.897,.548,.047,.081,.267,acero)
    }
  }
  if(detalle)medidor(g,W*.328)
}

export const portadasDeIngavi={funerariasIngavi,balconesIngavi,tapiaIngavi,miradorPlazaIngavi}
