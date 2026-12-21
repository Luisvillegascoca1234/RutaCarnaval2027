import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, puertaVieja, tigo } from './octubreNortePiezas'
import { garabato, vano } from './potosiNorteCasas'
import { cajaLuz, letrasVerticales, tejado } from './potosiCasas'
import { saliente, prohibido } from './rodriguezPiezas'

const azul=0x234682, blanco=0xebe9df, ladrillo=0x954133, nogal=0x734235
const noche=0x222237, rojo=0xbb3337, amarillo=0xe4b742, oro=0xc89a56, gris=0x858582
const tizaNumero=0xddd0ad, vidrio=0x363635, crema=0xe2ca9c, guinda=0x874644, esmeralda=0x66995f

// La lona azul sólo envuelve la vertiente hacia la calle. Quedan
// visibles la primera hilada de tejas y los bordes irregulares.
function tiendaCris(g,detalle){
  const {W,H,panel,quad}=g
  tejado(g,detalle,{d:.382,fondo:3.213,alto:1.271,tono:0x80593c})
  const p=(j,t)=>[W*j/12,H+.211+t*1.272+.041*Math.cos(j*3.112+t*4),
    .389-3.213*t+.048*Math.cos(j*2.459)]
  if(!detalle){
    for(let i=0;i<12;i++)for(const j of [0,1,2]){
      const a=j?j/3:.046,b=(j+1)/3
      if(!j){
        const bajo=k=>[W*k/12,H+.087,.37+.034*Math.cos(k*2.459)]
        quad(bajo(i),bajo(i+1),p(i+1,a),p(i,a),0x2464a2)
      }
      quad(p(i,a),p(i+1,a),p(i+1,b),p(i,b),[0x2761ab,0x2b649e,0x2a5f97][(i+j)%3])
    }
    g.mosaico(W/2,H/2,.017,W,H,azul,'estuco',3.533,3.351)
    g.band(H-.106,.169,.228,0x827554)
    g.band(.579,.11,.029,blanco)
    g.band(.678,.022,.029,blanco)
    panel(W*.497,2.888,.108,1.671,.341,blanco)
    panel(.492*W,.563,.097,1.441,.813,rojo)
    panel(W*.108,1.393,.071,.756,2.484,0x704939,'madera')
    panel(W*.491,1.794,.058,1.449,1.918,0xb9ad8a,'abarrotes')
    return
  }
  puertaTienda(g)
  tigo(g,W*.881,1.821,.065,.438)
  g.ring(W*.253,1.777,.075,0,0,.261,0x1c3970,20)
  g.label('tigo',W*.253,1.817,.083,.438,.117,cal)
  g.label('Tienda Cris',W*.497,2.885,.119,1.395,.184,azul)
  g.ring(W*.107,3.104,.087,0,0,.473,rojo)
  g.label('tarifa',W*.107,3.204,.097,.655,.128,cal)
  g.label('rebajada',W*.107,3.016,.098,.792,.134,cal)
  g.label('Habla a',W*.287,3.434,.084,.666,.131,cal)
  g.label('Bs 1',W*.291,3.178,.086,.745,.316,cal)
}
function puertaTienda(g){
  const {W,panel,box}=g
  const a=W*.491
  for(const s of lados)box(a+s*.774,1.432,.089,.113,2.593,.119,cal)
  box(a,1.041,.124,1.43,.093,.209,nogal)
  g.label('Coca',a,.648,.131,.8,.231,cal)
  vano(g,true,W*.108,.748,2.432,nogal,'madera',nogal,.044)
  for(const s of lados){
    box(a+.524*s,2.104,.131,.316,.558,.082,0x4a6a49)
    panel(a+.524*s,2.106,.178,.292,.523,cal,'afiches')
  }
}

function anuncioNocturno(g,x){
  saliente(g,x,5.156,2.028,1.525,noche,c=>{
    const a=c.W/2
    c.panel(a,5.155,.016,c.W,1.519,0x202338)
    c.label('NIGHT CLUB',a,5.646,.049,1.834,.222,0xd85349)
    c.panel(a-.437,5.325,.034,.785,.114,0x315dc6)
    c.panel(a-.447,5.243,.036,.709,.032,0x4768aa)
    for(let j=0;j<4;j++)c.ring(a+.396,4.899,.046,.141+.092*j,.096+.045*j,.023,j%2?azul:0x4056a2)
    for(let j=0;j<8;j++)c.line(a-.572,4.73,a-.897+j*.087,5.077,.057,.032,0xa24638)
  })
  g.box(x,6.004,1.151,.229,.208,2.193,hierro)
}

function letreroDel552(g,detalle){
  const {W,H,panel,box,r}=g
  if(!detalle){
    g.mosaico(W/2,1.781,.027,W,3.506,blanco,'baldosa',2.281,2.695)
    for(let j=0;j<6;j++)panel(W/2,.529+j*.531,.045,W,.029,guinda)
    box(W/2,7.199,.291,W,7.689,.587,crema)
    for(const y of [3.959,6.826,7.151,10.106,H-.099])g.band(y,.169,.812,oro)
    for(const [f,b] of [[.061,.117],[.468,.146],[.939,.12]]){
      box(f*W,7.221,.588,b*W,7.612,.436,ladrillo)
      g.mosaico(f*W,7.199,.814,b*W,7.596,ladrillo,'estuco',2.119,3.326)
    }
    g.band(H-.131,.176,.917,0xceac7a)
    box(W*.67,2.818,.116,.741,1.044,.123,0xb1844f)
  }else{
    for(let j=0;j<27;j++){
      const a=.479*W+(r()-.51)*1.289,y=3.893+r()*2.346
      g.quad([a-.074,y,.836],[a+.04,y-.053,.836],[a+.084,y+.036,.836],[a+.026,y+.074,.836],0xb26454)
    }
    for(const f of [.086,.329,.934])cajaLuz(g,W*f,1.878,.073)
    const a=.67*W
    panel(a,2.814,.191,.717,.999,0xbe814d)
    panel(a,2.672,.196,.239,.563,0x92402b)
    panel(a,3.109,.198,.123,.318,0x95422e)
    panel(a,2.747,.202,.237,.152,cal)
    garabato(g,W*.813,W*.922,1.182,0x715447,.077)
    anuncioNocturno(g,W*.493)
    saliente(g,W*.778,3.011,1.062,1.187,rojo,c=>{
      c.panel(.531,3.364,.034,1.039,.416,amarillo)
      c.label('Coca',.531,2.963,.049,.835,.237,cal)
      c.label('Cola',.531,2.712,.048,.766,.22,cal)
    })
  }
  for(const f of [.258,.712]){
    for(const y of [5.419,8.874]){
      const b=.287*W
      ventana(g,detalle,W*f,y,b,1.818,nogal,'cortina',.624,5)
      if(detalle&&y<6){
        for(let j=-2;j<=2;j++)panel(W*f+j*b*.199,y,.706,b*.174,1.71,j===2||j===-2?0x5e3944:0x35333c)
        panel(W*f,y+.161,.72,b,.057,nogal)
        panel(W*f+b*.182,y,.712,b*.133,1.732,0xc0ae95,'visillo')
      }
    }
  }
  vano(g,detalle,W*.205,1.747,2.945,nogal,'cortinaMetal',0x805340,.081)
  puertaVieja(g,detalle,W*.439,1.497,2.872,0x855238,.069)
  vano(g,detalle,W*.778,1.3,2.751,nogal,'madera',0x784332,.064)
  if(detalle){
    garabato(g,.177*W,.244*W,1.698,0xb7a293,.141)
    panel(.397*W,1.859,.212,.371,.172,0x5b422f)
    g.label('552',.397*W,1.861,.22,.323,.133,tizaNumero)
    g.grille(.778*W,1.534,.224,1.217,2.577,.217,hierro)
    g.ring(.778*W,1.617,.235,.186,.226,.027,0xbb8241)
  }
}

function dentistaHerrera(g,detalle){
  const {W,H,panel,box}=g
  const b=3.864
  if(!detalle){
    g.mosaico(W/2,b/2,.023,W,b,esmeralda,'baldosa',2.164,2.116)
    g.band(b,.094,.111,blanco)
    g.band(H-.096,.181,1.201,0x578575)
    g.band(H-.344,.139,.927,0x79a489)
    for(const y of [7.436,10.802])box(W/2,y,.462,W,.164,1.022,0x83b192)
    for(const s of lados){
      const x=W*(.5+.413*s)
      box(x,9.07,.496,W*.174,3.33,1.124,0xa8c5a6)
      box(x,7.456,.576,W*.187,.149,1.219,0x7e9e8e)
    }
    box(W*.501,8.077,.669,W*.505,1.13,.551,0x92b798)
    box(W*.501,8.617,.716,W*.509,.091,.541,0xb8caba)
  }else{
    for(let j=0;j<11;j++)panel(W/2,.198+j*.357,.054,W,.023,0xb3c99e)
    for(let j=0;j<36;j++)panel((j+.5)*W/36,b/2,.055,.026,b,0xb8cd9b)
    cajaLuz(g,W*.381,.744,.065)
    prohibido(g,W*.471,3.071,.089)
  }
  for(const f of [.064,.239,.784,.942])ventana(g,detalle,W*f,5.712,1.264,1.741,vidrio,'oficina',.073,2)
  ventana(g,detalle,W*.509,5.592,W*.346,1.528,vidrio,'oficina',.076,4)
  for(const s of lados){
    ventana(g,detalle,W*(.5+s*.423),9.38,.968,1.756,0x6c806f,'verde',1.106,2)
    ventana(g,detalle,W*(.5+s*.293),9.328,.971,1.649,0x6b8074,'oficina',.102,2)
  }
  ventana(g,detalle,W*.501,9.413,W*.435,1.86,0x558675,'verde',.119,8)
  for(const [f,w] of [[.188,2.94],[.512,1.478]]){
    const a=f*W
    vano(g,detalle,a,w,2.654,0xa3aaa9,'cortinaMetal',0xcaced0,.083)
    if(!detalle)panel(a,2.837,.121,w,.364,nogal)
    else{
      for(let i=0;i<18;i++)box(a+w*((i+.5)/18-.5),2.834,.142,.029,.38,.028,gris)
      box(a,2.669,.197,w+.074,.123,.149,blanco)
    }
  }
  for(const f of [.39,.642]){
    const a=f*W
    ventana(g,detalle,a,2.046,1.145,1.121,nogal,'cristal',.091,2)
    if(detalle)rejas(g,a,2.046,.221,1.111,1.13,blanco)
  }
  const a=W*.846
  vano(g,detalle,a,2.733,2.679,blanco,'oficina',0x9eafb9,.085)
  if(detalle){
    const x=W*.721
    box(x,1.751,.213,.52,2.257,.284,cal)
    letrasVerticales(g,'DENTISTA',x,1.76,.371,2.157,.391,0x272a77)
    panel(a-.603,1.494,.128,1.051,2.553,0xe0e2dc)
    panel(a+.633,1.242,.149,1.165,1.861,0x899799,'cristal')
    panel(a+.633,.841,.163,.817,.697,0xa8b7bd,'afiches')
    panel(a+.608,2.081,.174,1.179,.197,cal)
    g.ring(a-.602,1.661,.143,.237,.274,.036,azul)
    for(const s of lados)g.line(a-.612,1.904,a-.612+s*.186,1.331,.155,.05,esmeralda)
    for(let j=0;j<3;j++)panel(a+.611,2.124-.041*j,.182,.907-j*.072,.019,azul)
  }
}

export const comerciosSobreHerrera={tiendaCris,letreroDel552,dentistaHerrera}
