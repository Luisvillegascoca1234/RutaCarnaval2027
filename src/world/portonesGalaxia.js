import { cal, lados, vano, garabato } from './potosiNorteCasas'
import { colgante, letrasVerticales, cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'
import { prohibido } from './rodriguezPiezas'

const azul=0x437892, tinta=0x364367, ocre=0xbca586, salvia=0x96a9a3
const guinda=0x9b3744, anil=0x346d92, sombra=0x372f32

function colchones(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    g.band(.356,.463,.051,azul)
    g.band(H-.189,.116,.194,ocre)
    g.band(H-.086,.127,.29,0x806149)
    for(let j=0;j<3;j++){
      const f=.139+j*.232
      panel(f*W,H*.532,.037,W*.148,H-.346,azul)
    }
    box(W*.878,3.336,.139,.205*W,.987,.252,guinda)
    box(W*.869,2.493,.114,W*.135,.322,.211,0xd6bc95)
  }else{
    panel(W*.874,3.339,.278,.197*W,.928,0xad3942)
    label('DANA',.889*W,3.663,.289,1.158,.152,0x394866)
    label('ES ESPUNBOL',.899*W,3.406,.297,W*.14,.239,cal)
    label('COLCHONES',W*.891,3.143,.298,1.047,.097,cal)
    for(let j=0;j<2;j++){
      const m=.808*W,y=3.239+.298*j
      panel(m,y,.312,.563,.168,0xd5c9aa)
      panel(m,y+.057,.322,.569,.028,0x84a2a0)
    }
    for(const [s,d,c] of [[-.088,.354,guinda],[.041,.539,0xcb945e],[-.097,.472,0x8a2d42]]){
      const x=W*(.875+s)
      box(x,1.128,d,.864,1.929,.171,c,s*.911)
      g.frame(x,1.119,d+.191,.789,1.852,cal,.014,.023)
      for(let j=0;j<7;j++)g.line(x-.369,.252+j*.217,x+.381,.634+j*.218,d+.216,.013,0xf1c29e)
    }
    cajaLuz(g,.303*W,1.234)
  }
  for(const [f,t] of [[.139,'madera'],[.371,'madera'],[.603,'cortinaMetal']]){
    const x=W*f
    vano(g,detalle,x,W*.121,2.678,0xd9c9a9,t,0xf2e4c2,.091)
    if(t==='madera'&&!detalle)panel(x,1.487,.132,W*.119,2.674,0xe2d2b9)
    if(detalle&&t==='madera'){
      box(x,1.487,.153,.026,2.666,.046,0xbaac96)
      for(let j=0;j<4;j++)g.frame(x+W*(j%2-.5)*.056,.827+1.224*Math.floor(j/2),.203,W*.048,.956,0xd6c8b3,.043,.041)
    }
  }
  vano(g,detalle,W*.873,W*.144,2.644,azul,'abarrotes',0xb88b71,.065)
}

function emblema(g,x,y,d,r,c){
  const p=(i,a,b)=>{
    const t=Math.PI/2*i
    return [x+r*(a*Math.cos(t)-b*Math.sin(t)),y+r*(a*Math.sin(t)+b*Math.cos(t)),d]
  }
  for(let i=0;i<4;i++){
    g.quad(p(i,.017,.016),p(i,.094,.682),p(i,.423,.96),p(i,.918,.964),c)
    g.quad(p(i,.019,-.053),p(i,.463,-.017),p(i,.811,-.187),p(i,.955,-.732),c)
  }
}

function parqueoGalaxia(g,detalle){
  const {W,H,box,panel,label}=g
  const x=W/2
  if(!detalle){
    box(x,1.744,.059,W-.654,3.248,.139,anil)
    for(const y of [.626,1.773,2.801])box(x,y,.136,W-.65,.036,.029,azul)
    for(const s of lados){
      box(x+s*(x-.176),H/2,.105,.331,H,.222,0xe1a94a)
      box(x+s*(x-.182),H-.079,.046,.581,.147,.501,salvia)
    }
    return
  }
  for(const s of lados){
    const a=x+s*(x-.176)
    for(let j=0;j<9;j++){
      const y=.153+j*.414
      g.line(a-.173,y,a+.173,y-s*.153,.229,.188,sombra)
    }
    prohibido(g,x+.239*W*s,1.216,.198)
    box(x+.049*s,1.812,.148,.029,3.218,.023,azul)
  }
  emblema(g,x,1.934,.197,.58,cal)
  label('GALAXIA',x,1.164,.212,W*.39,.318,cal)
  label('PARQUEO',x,.845,.212,1.194,.127,cal)
  label('HORARIO DE ATENCION',W*.249,3.061,.174,1.282,.11,cal)
  const n=Math.round(W/.226)
  for(let i=1;i<n-1;i++){
    const u=i*W/n
    g.ring(u,3.499,.117,.085,.119,.016,salvia,10)
    g.line(u,3.31,u,3.744,.113,.026,salvia)
    g.ring(u,3.753,.116,0,0,.041,sombra,4)
  }
  colgante(g,.287,4.757,1.784,1.32,cal,(f,a,y,d)=>{
    emblema(f,a,y+.279,d,.264,azul)
    f.label('GALAXIA',a,y-.122,d,.979,.161,tinta)
    f.label('PARQUEO',a,y-.431,d,1.372,.138,tinta)
  })
}

function farmaciaGalaxia(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    g.mosaico(W*.5,H*.5,.009,W,H,0xb19674,'estuco',3.79,3.283)
    g.band(.396,.552,.033,0x886b5c)
    g.band(H-.137,.104,.216,0xb2987c)
  }else{
    garabato(g,.702*W,.937*W,1.139,0x6d4537,.067)
    for(let i=0;i<44;i++){
      const x=g.r()*W,y=H-.351-g.r()*.679
      panel(x,y,.032,.289,.134,0x957661)
    }
    colgante(g,.334*W,3.471,1.278,1.761,0xe9ddc3,(f,x,y,d)=>{
      letrasVerticales(f,'FARMACIA',x-.274,y,d,1.537,.159,tinta)
      letrasVerticales(f,'AMOR DE DIOS',x+.039,y,d,1.586,.114,guinda)
      f.ring(x+.416,y+.573,d,.146,.146,.035,azul)
      f.panel(x+.419,y+.568,d,.059,.326,azul)
      f.panel(x+.419,y+.565,d,.273,.059,azul)
    })
    box(W*.228,2.108,.132,.119,3.287,.094,0x827261)
  }
  puertaVieja(g,detalle,W*.559,1.335,2.177,0xba693d)
  vano(g,detalle,.147*W,.954,2.251,0x714234,'madera',0x714438)
}

export const portonesGalaxia={colchones,parqueoGalaxia,farmaciaGalaxia}
