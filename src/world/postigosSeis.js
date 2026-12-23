import { ventana } from './carpinteria'
import { cal, garabato, lados, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { calamina } from './rodriguezPiezas'
import { puertaVieja } from './octubreNortePiezas'

const nogal=0x734333, oscuro=0x452f25, rojo=0x874631, pino=0x996040

// El último vano de la planta baja combina puerta de una hoja y postigo
// ciego. Los tres antepechos quedan por encima de la moldura erosionada.
function casaDelPostigo(g,detalle){
  const {W,H,box,panel,band,r}=g
  calamina(g,detalle,0x938577,0xa0927f,3.411,1.135,.338)
  if(!detalle){
    g.mosaico(W/2,2.073,.009,W,4.132,0xa99d87,'estuco',2.831,1.536)
    g.mosaico(W/2,(H+4.137)/2,.011,W,H-4.134,0xbcb098,'estuco',4.317,3.614)
    zocalo(g,.719,0x987e66)
    band(.851,.114,.109,0x9a8068)
    band(4.116,.113,.193,0x95735a)
    band(4.241,.122,.131,0xc09b85)
    band(H-.718,.092,.165,0x986149)
    box(W-.073,H/2,.06,.11,H,.114,0x887a69)
  }else{
    let y=4.36
    for(let i=0;i<36;i++){
      const a=W*i/36,b=W*(i+1)/36,h=4.284+r()*.302
      g.quad([a,4.298,.026],[b,4.298,.026],[b,h,.028],[a,y,.028],0x96836f)
      g.line(a,y,b,h,.033,.019,0x756654)
      y=h
    }
    garabato(g,W*.611,W*.716,1.282,0x46696e)
    cajaLuz(g,.259*W,1.653)
    box(.269*W,2.925,.077,.044,2.195,.048,0x706256)
    box(W-.082,H/2,.167,.079,H,.077,0x71594c)
    g.line(W*.6,4.304,W*.671,4.695,.035,.019,0x71604d)
    g.line(W*.671,4.695,W*.658,4.939,.035,.017,0x71604d)
    g.line(W*.658,4.939,W*.707,5.259,.035,.015,0x71604d)
    g.line(.071,4.399,W-.206,4.325,.189,.022,oscuro)
  }
  for(const [f,b,h,c] of [[.13,1.229,2.519,0x633c2a],[.467,1.907,2.601,rojo],[.745,.86,2.587,rojo]]){
    puertaVieja(g,detalle,W*f,b,h,c,.075,4)
  }
  const x=W*.848
  if(!detalle){
    panel(x,1.889,.058,1.389,1.722,rojo,'madera')
    box(x,.964,.131,1.484,.135,.247,0x876a52)
  }else{
    for(const j of [-1,0,1])box(x+.639*j,1.894,.081,.062,1.75,.123,rojo)
    panel(x,1.901,.157,1.288,.078,rojo)
    panel(x,2.406,.139,.412,.337,0xe2ccac,'afiches')
    for(const [a,y,b,h] of [[-.29,1.66,.3,.42],[.36,2.29,.28,.39]])panel(x+a,y,.16,b,h,0xe9dcc4,'afiches')
  }
  for(const f of [.161,.484,.827]){
    const a=W*f
    ventana(g,detalle,a,5.677,1.963,1.172,nogal,'cristal',.058,4)
    if(detalle){
      for(const s of lados)box(a+s*.73,5.575,.137,.045,.856,.082,pino)
      panel(a,5.948,.168,1.982,.058,pino)
    }
  }
}

function tiendaDeLaReja(g,detalle){
  const {W,H,box,band,panel,label}=g
  const ocre=0xab9879,claro=0xdbcfb6,gris=0xbebab1
  const x=W*.262,u=W*.768
  if(!detalle){
    zocalo(g,.809,0x93836e)
    band(.946,.085,.091,0xafa589)
    for(let i=1;i<=8;i++)band(.948+.379*i,.023,.033,0xbdae94)
    for(const [a,h,d] of [[.088,.151,.38],[.292,.094,.207],[.822,.074,.185]])band(H-a,h,d,claro)
    for(let j=0;j<5;j++)box(W*(j+.5)/5,H-.513,.159,.221,.502,.307,claro)
    panel(x,1.524,.071,2.676,2.799,0xb1cee1,'abarrotes')
    panel(u,1.539,.047,2.493,2.84,0x60402e,'madera')
    panel(u,1.965,.066,2.186,1.793,0x938676,'cristal')
    box(u,.188,.16,2.52,.189,.339,0x99836f)
    box(x,3.514,.162,3.376,1.283,.166,0xb1a897)
    panel(x,3.514,.253,3.322,1.238,0xd1d4cf)
  }else{
    g.frame(x,1.541,.147,2.704,2.818,ocre,.126,.116)
    for(let i=0;i<=6;i++)box(x+2.695*(i/6-.5),1.536,.192,.044,2.813,.058,gris)
    for(let i=0;i<19;i++)panel(x,.194+.148*i,.207,2.691,.024,gris)
    g.frame(u,1.548,.156,2.509,2.827,ocre,.125,.14)
    for(let j=-3;j<=3;j++)panel(u+j*.359,1.951,.151,.056,1.942,nogal)
    for(const j of [-2,-1,0,1,2])for(let k=0;k<4;k++){
      g.ring(u+j*.361,1.269+k*.445,.125,.096,.171,.024,oscuro)
    }
    cajaLuz(g,.534*W,.575)
    g.ring(x-.867,3.638,.267,.188,.007,.368,0x20497c,17)
    label('OLA',x-.87,3.616,.284,.829,.374,cal)
    label('PODER',x+.041,3.673,.284,.676,.139,0x1d3462)
    label('DESENGRASANTE',x+.021,3.512,.286,.987,.106,0x1d3462)
    panel(x+.993,3.58,.272,.814,.336,0x357340)
    label('OLA',x+.993,3.58,.289,.596,.18,cal)
    label('HACE FÁCIL LO DIFÍCIL',x-.288,3.266,.284,1.568,.121,0x263753)
    g.line(x+.396,3.057,x+1.46,3.136,.289,.041,0xad4342)
    g.line(0,4.304,W*.571,4.481,.139,.033,oscuro)
    g.line(W*.571,4.481,W,4.148,.131,.032,oscuro)
  }
  for(const a of [x,u]){
    ventana(g,detalle,a,5.682,2.382,1.424,claro,'visillo',.047,4)
    if(detalle){
      g.frame(a,5.682,.139,2.407,1.48,ocre,.088,.119)
      for(let j=-2;j<=2;j++)panel(a,5.682+j*.223,.154,2.359,.024,claro)
      for(let j=-3;j<=3;j++)panel(a+j*.296,5.682,.157,.026,1.398,claro)
    }
  }
}

export const postigosSeis={casaDelPostigo,tiendaDeLaReja}
