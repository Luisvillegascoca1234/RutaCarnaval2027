import { cal,hierro,lados } from './octubreNortePiezas'
import { vano } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { lajas } from './rodriguezPiezas'
import { cajaLuz } from './potosiCasas'

const terracota=0xb4573d, vino=0x763829, maiz=0xdca962, crema=0xe3c797
const rosa=0xba8b81, polvo=0xcf9f91, hueso=0xeee0c6, madera=0x744638

function tienda(g,detalle,x,b,libros){
  const {box,panel}=g
  if(!detalle){
    panel(x,1.591,.036,b,2.942,0x413c35)
    panel(x,1.537,.059,b-.135,2.712,0xcebca9,libros?'libros':'telas')
    box(x,2.937,.225,b+.092,.514,.43,0xc6a46a)
    box(x,2.646,.259,b+.04,.047,.422,0xe0c789)
    return
  }
  g.frame(x,1.383,.217,b-.094,2.462,hierro)
  for(let j=0;j<15;j++)panel(x+b*((j+.5)/15-.5),2.933,.454,.023,.482,0xdbc085)
  if(libros){
    const u=x-b*.526
    box(u,1.262,.228,.943,2.081,.088,hueso)
    panel(u,2.137,.277,.917,.248,maiz)
    g.label('IMPRENTA',u,2.136,.294,.889,.178,0x333b45)
    for(let j=0;j<8;j++)panel(u,1.902-j*.067,.279,.474+.259*g.r(),.032,0x636269)
    panel(u,.884,.284,.815,.761,cal,'libros')
    panel(u,.391,.287,.857,.136,0xc8723e)
    return
  }
  const u=x-b*.676
  box(u,1.168,.261,1.371,1.812,.063,0x53958f)
  panel(u,1.168,.303,1.31,1.765,0x46918c)
  g.label('Bisutería fina',u,1.948,.313,1.152,.115,hueso)
  g.label('Cumali',u-.136,1.634,.315,.893,.252,0xecc16e,0,.048)
  // Muestrario de collares y aviso manuscrito en la jamba derecha.
  for(let j=0;j<3;j++){
    const y=1.445-.394*j,a=u+.399
    g.ring(a,y,.318,0,0,.166,hueso)
    for(let i=-4;i<=4;i++)g.ring(a+.126*Math.sin(.431*i),y-.108*Math.cos(.431*i),.329,0,0,.027,[vino,0x3f817f,maiz][j])
    for(let i=0;i<3;i++)panel(u-.177,y-.058*i,.326,.612-.074*i,.024,hueso)
  }
  panel(x+b*.734,1.988,.102,.861,.693,0xe4d9c2)
  for(const [j,t] of ['CURSOS','GRATUITOS'].entries())g.label(t,x+b*.734,2.149-.224*j,.117,.723,.158,0x495979)
}

function bisuteriaCumali(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,1.725,.017,W,3.359,0xaf6651,'azulejos',2.547,1.717)
    box(W/2,5.249,.257,W,3.819,.504,terracota)
    box(W/2,8.831,.418,W,3.583,.837,0xb75b3f)
    for(const [y,d] of [[3.373,.583],[7.085,.887],[H-.077,.926]])box(W/2,y,d/2,W,.159,d,crema)
    for(const s of lados)box(W*(.5+s*.448),6.957,.371,.347,7.228,.825,terracota)
  }
  tienda(g,detalle,W*.14,W*.193,true)
  tienda(g,detalle,W*.779,W*.216,false)
  const a=.425*W,b=.331*W
  vano(g,detalle,a,b,2.942,vino,'madera',0x9c4e36,.055)
  if(detalle){
    panel(a,2.899,.105,b-.032,.278,0x676562,'cristal')
    for(let i=0;i<8;i++)for(const s of lados){
      const y=.436+.248*i
      g.line(a+s*.014,y+.448,a+s*b*.48,y,.106,.029,0x642e23)
    }
    for(let j=1;j<=6;j++)panel(a+b*(j/7-.5),2.886,.113,.026,.339,vino)
    panel(a+b*.379,1.432,.126,b*.216,2.45,0x31251f)
    panel(a+b*.425,1.432,.13,b*.117,2.414,0x53433c,'libros')
  }
  for(const j of [0,1]){
    const d=j?.866:.535
    for(const f of [.21,.498,.789]){
      const x=f*W,y=5.396+j*3.464,b=W*.227
      if(!detalle)panel(x,y-.381,d,b+.207,2.809,crema)
      ventana(g,detalle,x,y,b,j?1.674:2.262,0x8f3824,'visillo',d+.043,4)
      if(detalle){
        panel(x,y-.476,d+.141,b,.061,vino)
        panel(x,y+.667,d+.133,b,.047,vino)
      }
    }
  }
}

function cartelTriskel(g,a,b){
  const {panel,label,ring}=g
  panel(a,2.773,.181,b,.758,0xe3c17b)
  g.frame(a,2.773,.201,b-.066,.702,crema,.038,.031)
  const x=a-b*.321,y=2.699,rojo=0xb95240
  ring(x,y,.213,.222,.222,.026,rojo)
  for(let j=0;j<3;j++){
    const t=j*2*Math.PI/3
    const u=x+.132*Math.sin(t),v=y+.132*Math.cos(t)
    ring(u,v,.216,.06,.06,.025,rojo,10)
    g.line(u,v,x,y,.221,.035,rojo)
  }
  label('TRISKEL',x,2.987,.229,b*.317,.102,rojo)
  label('CENTRO',a+.159*b,2.948,.218,b*.432,.118,0x5e655c)
  label('TRISKEL',a+.159*b,2.687,.219,b*.538,.218,rojo)
}

// El segundo piso avanza sobre los módulos de laja. El último nivel
// ocupa sólo media planta y deja libre una azotea con baranda al este.
function triskelMontesinos(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,1.654,.016,W,3.282,0x938475,'piedra',2.017,1.371)
    box(W/2,4.88,.126,W,3.417,.25,rosa)
    box(W/2,10.007,.507,W,6.974,1.012,rosa)
    box(W*.242,H+1.341,-1.722,W*.496,3.042,5.47,polvo)
    box(W*.742,H,0,W*.517,.197,2.366,hueso)
    box(W/2,6.605,.489,W,.114,1.124,0xcabeb0)
    box(W*.241,H+2.902,.416,W*.503,.136,1.453,hueso)
    box(W*.491,6.269,.217,.09,12.239,.476,0x6c4036)
    for(const f of [.29,.709])g.round(f*W,6.446,6.529,.621,.084,0xbfb09c)
  }
  vano(g,detalle,W*.181,W*.31,2.761,madera,'cochera',0x914330)
  const a=W*.616,b=W*.239
  if(!detalle){
    panel(a,1.264,.069,b,2.313,0xbeaca2,'metal')
    panel(a,.836,.097,b,1.334,0xcbb7aa,'cortina')
    panel(W*.883,1.419,.071,W*.197,2.583,madera)
    panel(W*.883,1.377,.085,W*.167,2.411,0x847463,'libros')
    box(W*.883,2.916,.118,W*.184,.444,.181,0x93685e)
  }else{
    lajas(g,.346*W,.484*W,.191,2.972,.062,[0x8f7857,0x70604e,0x9f876c],.51)
    for(const f of [.363,.428])cajaLuz(g,W*f,1.419,.116)
    cartelTriskel(g,a,b)
    rejas(g,a,1.277,.149,b,2.253,0x724238)
    const u=W*.883
    g.frame(u,1.414,.149,W*.178,2.455,maiz,.066,.056)
    box(u,1.407,.164,.097,2.459,.062,maiz)
    for(const s of lados)g.line(u,1.539,u+s*W*.09,1.034,.208,.086,maiz)
    g.railing(.748*W,H+.076,.947,.448*W,.657,vino)
  }
  for(let j=0;j<4;j++){
    const y=5.033+j*3.251,d=j===0?.272:1.042
    for(const s of lados){
      if(j===3&&s>0)continue
      const x=W*(.498+s*.203),b=W*.308,h=j?1.557:1.979
      ventana(g,detalle,x,y,b,h,madera,'visillo',d+.069,6)
      if(!detalle){
        panel(x,y-1.123,d+.021,b+.112,.695,0xc3a395)
        for(const t of lados)box(x+t*(b/2+.117),y-.223,d+.032,.052,2.554,.111,hueso)
      }else{
        for(let k=1;k<6;k+=2)panel(x+b*(k/6-.5),y-.249,d+.237,b/6,.047,madera)
      }
      ventana(g,detalle,W*(.5+s*.452),y,W*.066,h+.369,madera,'cortina',d+.061,1)
    }
    if(detalle&&j)box(W*.486,y-.169,1.206,.061,3.247,.116,vino)
  }
}
export const tiendasDeLaCuadra={bisuteriaCumali,triskelMontesinos}
