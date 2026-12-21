import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { cal,garabato,hierro,lados,vano,zocalo } from './potosiNorteCasas'
import { calamina } from './rodriguezPiezas'

const madera=0x663d2a, nogal=0x553233, barro=0x947663, herrumbre=0x694542
const acero=0x717372, canto=0xa59785, revoque=0xb8a996

// La casa con el 719 tiene una sobrepuerta cegada y otra con vidrio.
// El cable va hasta la junta con la esquina de la cenefa.
function puertaDel719(g,detalle){
  const {W,H,box,panel,label}=g
  calamina(g,detalle,0x968573,madera,3.781,.758,.452)
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xe4c896,'estuco',4.24,3.188)
    zocalo(g,.562,0x847264,'cemento')
    g.band(H-.301,.499,.057,0xb09159)
  }
  for(const [i,f] of [.328,.846].entries()){
    const x=W*f
    puertaVieja(g,detalle,x,1.396,i?3.107:2.399,nogal,.092)
    if(!detalle){
      box(x,1.898,.04,1.822,3.537,.093,0xe8e3d4)
      if(!i)panel(x,2.978,.113,1.396,.771,0xc9cbb8)
    }else if(!i){
      for(let j=0;j<3;j++)label('719'[j],x-.456+j*.102,2.011-j*.124,.208,.089,.133,cal)
      cajaLuz(g,x+.976,2.316)
      g.line(x+.972,H-.221,x+.972,2.484,.062,.025,acero)
      g.line(x+.972,H-.221,W,H-.114,.062,.025,acero)
    }
  }
  if(detalle){
    garabato(g,.077,.201*W,.768,0x4e666b)
    garabato(g,.48*W,.688*W,.615,0x423834)
    g.ring(.621*W,1.38,.04,.162,.208,.043,hierro)
    label('MOVIMIENTO',.621*W,1.058,.042,1.226,.087,hierro)
    g.line(.32,H-.039,W*.436,H-.318,.434,.017,hierro)
    g.line(W*.436,H-.318,W,H-.036,.434,.017,hierro)
  }
}

function postigosRosados(g,detalle){
  const {W,H,p,box,panel}=g
  const alto=p.altos
  const x=W*(alto?.442:.499),b=alto?1.918:1.543
  if(!detalle){
    g.mosaico(W/2,H/2,.01,W,H,p.color,'estuco',4.3,3.146)
    zocalo(g,alto?.562:1.336,alto?0xc1b4a3:0x866661,'piedra',.019)
    if(alto)g.band(H-.076,.192,.354,0xcabcaf)
    else box(W/2,H-.081,.172,W,.231,.323,0x9c493d)
  }
  ventana(g,detalle,x,1.96,b,1.61,nogal,'visillo',.052,4)
  if(detalle){
    for(let i=0;i<=9;i++)panel(x+(i/9-.5)*b,1.961,.154,.028,1.614,herrumbre)
    for(const s of lados)box(x,1.96+s*.443,.157,b+.101,.047,.058,herrumbre)
  }
  if(alto){
    ventana(g,detalle,x,5.149,2.126,1.718,madera,'cortina',.081,4)
    if(detalle){
      for(const y of [5.013,5.782])panel(x,y,.161,2.128,.06,madera)
      const a=W*.096
      cajaLuz(g,a,1.637)
      cajaLuz(g,a,1.089)
      cajaLuz(g,a+.465,1.129)
      box(a,2.074,.087,.546,.331,.231,0x86837a)
      g.line(a,2.134,a-.088,3.516,.116,.028,hierro)
      g.line(a-.088,3.516,0,H-.017,.116,.028,hierro)
      garabato(g,.686*W,.959*W,1.573,0x6f8491)
    }
  }else{
    calamina(g,detalle,0x948375,0x8b5346,3.864,.855,.371)
    puertaVieja(g,detalle,W*.164,1.567,2.858,nogal,.096,4)
    puertaVieja(g,detalle,W*.856,1.285,2.791,nogal,.095)
    if(detalle){
      g.ring(W*.859,3.347,.086,0,0,.105,0x977249)
      for(let i=0;i<=12;i++)panel(W*.164-.737+i*.122,2.721,.218,.021,.358,hierro)
    }
  }
}

function tallerDeLosCuadros(g,detalle){
  const {W,H,box,panel}=g
  const x=.506*W,b=W*.757
  calamina(g,detalle,0x8d8373,madera,3.649,.659,.287)
  if(!detalle){
    g.mosaico(W/2,(H+3.365)/2,.018,W,H-3.365,0xe7bd9b,'ladrillo',2.46,1.704)
    g.band(3.231,.374,.112,0x9b907d)
    for(const f of [.028,.967])box(W*f,H/2,.047,.217,H,.148,0xada391)
  }
  ventana(g,detalle,x,4.881,b,1.784,herrumbre,'visillo',.051,6)
  vano(g,detalle,x,b+.051,2.847,nogal,'metal',0x904f3d,.076)
  if(detalle){
    for(let i=0;i<4;i++)panel(x,4.208+i*.437,.132,b,.022,acero)
    for(let i=0;i<16;i++){
      const a=x+b*((i+.5)/16-.5)
      box(a,1.554,.104,.031,2.781,.031,0xa46547)
      if(i%2)panel(a,2.574,.136,.124,.164,hierro)
    }
    box(W-.081,H*.526,.198,.111,H-.186,.104,acero)
    box(W-.081,H-.341,.336,.103,.111,.367,acero,-.541)
  }
}

// El número, la reja horizontal y los dos desagües salientes se ven
// al mirar ladera arriba. La grieta coincide con la junta del vecino.
function desaguesDel765(g,detalle){
  const {W,H,box,panel}=g
  calamina(g,detalle,0x8c8071,0x756657,3.996,.893,.218)
  const x=.259*W,b=W*.364
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xb4a897,'estuco',3.29,2.288)
    zocalo(g,.793,canto,'piedra',.031)
    panel(x,2.03,.026,b+.497,2.362,0x948877)
    box(W*.746,1.677,.031,1.981,3.188,.076,0x9a907f)
    for(const [f,d,c] of [[.112,1.54,0x824e36],[.45,1.171,0xc1bca5]]){
      box(W*f,H-.067,d/2,.103,.109,d,c)
      panel(W*f,H-.083,d+.002,.079,.071,hierro)
    }
  }
  puertaVieja(g,detalle,W*.746,1.548,2.893,0x74494a,.103,4)
  ventana(g,detalle,x,2.086,b,1.53,nogal,'cristal',.06,4)
  if(detalle){
    for(let i=0;i<=8;i++)box(x,1.346+i*.187,.181,b+.112,.046,.056,herrumbre)
    for(let i=0;i<=5;i++)panel(x-b/2+i*b/5,2.084,.171,.033,1.582,hierro)
    g.label('765',.802*W,2.354,.221,.346,.146,cal,0,-.214)
    g.line(W-.084,H,W-.216,3.267,.033,.016,hierro)
    g.line(W-.216,3.267,W-.024,3.09,.033,.015,hierro)
  }
}

function zocaloEnCuadricula(g,detalle){
  const {W,H,box,panel}=g
  const paso=W*.815
  calamina(g,detalle,0x96917f,0x746251,3.948,.833,.43)
  if(!detalle){
    g.mosaico(W/2,H/2,.018,W,H,0xbba58e,'estuco',4.163,3.246)
    g.mosaico(W/2,.591,.031,W,1.044,0xbcb096,'baldosa',1.982,2.047)
    for(const [x,b] of [[W*.315,2.714],[paso,1.374]])box(x,1.819,.036,b+.495,3.315,.084,0x8f806c)
    box(W*.583,H/2,.189,.128,H,.149,acero)
    box(W*.583,H-.178,.328,.126,.122,.39,acero,-.621)
  }else{
    for(const x of [.122,.51,.668,.969])panel(x*W,1.032,.035,.043,1.454,revoque)
    garabato(g,W*.926,W,.987,barro,.048)
    cajaLuz(g,W*.658,1.519)
  }
  puertaVieja(g,detalle,W*.315,2.716,2.923,0x89654b,.086,4)
  puertaVieja(g,detalle,paso,1.374,2.963,0x905a38,.101,2)
}
export const postigosEnLaCuesta={puertaDel719,postigosRosados,tallerDeLosCuadros,desaguesDel765,zocaloEnCuadricula}
