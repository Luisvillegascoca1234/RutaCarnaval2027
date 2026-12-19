import {alero,ventana} from './carpinteria'
import {banderola} from './localesCentro'
import {rejas} from './edificiosPagador'

const laterales=[-1,1],cal=0xf4ecda,piedra=0x988477, madera=0x73382f, marfil=0xe6d6af, hierro=0x382f2b
const rojo=0x994039, cemento=0xbfb4a3

function zocalo(g,h,c,d=.017){
  const n=Math.ceil(g.W/2.27)
  for(let j=0;j<n;j++)g.panel(g.W*(j+.5)/n,(h+.118)/2,d,g.W/n,h-.118,c,'piedra')
}

function puerta(g,x,w,h,c,d=.059,tile='madera') {
  const y=h/2+.14
  g.panel(x,y,d,w+.135,h+.129,hierro)
  g.panel(x,y,d+.015,w,h,c,tile)
  g.frame(x,y,d+.117,w,h,c,.062,.114)
  if(w>1.023)g.panel(x,y,d+.041,.037,h,hierro)
}

function empotrada(g,detalle,a,y,b,h,c=madera){
  const x=g.W*a,w=g.W*b
  ventana(g,detalle,x,y,w,h,c,'visillo',.064,4)
  if(detalle)rejas(g,x,y,.145,w,h,c)
}

function granitoLeon(g,detalle) {
  const {W,H,band,p,box,panel}=g
  if(!detalle){
    zocalo(g,1.043,0xb39f85)
    band(3.509,.109,.111,0xc6b497)
    band(H-.082,.144,.14,cemento)
  }
  if(p.ochava) {
    if(!detalle)puerta(g,W*.5,W*.569,2.794,0x995946)
    else box(W*.5,3.151,.094,.185,.128,.149,0xdcbc79)
    return
  }
  const pot=p.calle==='POTOSÍ'
  if(!detalle) {
    const x=pot?W*.587:W*.285
    puerta(g,x,pot?1.295:1.578,2.773,0x905043)
    panel(x,2.704,.133,pot?1.283:1.557,.421,0x6a6460,'cristal')
    box(x+1.113,1.996,.079,.281,.312,.112,metalOscuro)
    if(pot)puerta(g,W*.875,1.09,2.738,0x865342)
  }
  if(pot){
    for(const a of [.187,.395,.776])empotrada(g,detalle,a,2.061,.094,1.541)
    if(detalle)g.label('SÍ AL VOTO',W*.296,1.514,.078,W*.103,.276,0x6d6659)
  }else for(const a of [.569,.822])empotrada(g,detalle,a,2.035,.172,1.531)
}

const metalOscuro=0x50453e
function fabis(g,detalle) {
  const {W,H,band,panel,box}=g
  if(!detalle){
    band(.597,.997,.018,0x853f37)
    band(H-.048,.112,.185,piedra)
    puerta(g,W*.389,1.242,2.892,0x784331)
    panel(W*.878,1.721,.041,W*.185,3.154,0x231e1f)
    box(W*.81,1.735,.066,.068,3.067,.13,metalOscuro)
    box(W*.582,1.867,.056,.37,.45,.114,cemento)
  }else{
    const x=W*.354
    banderola(g,x,3.341,"FAB'IS",'amarillo',false,.993)
    box(x,2.768,.808,.116,.651,1.086,0xb91e23)
    for(const s of laterales)g.label("Coca-Cola",x+s*.069,2.799,.79,.874,.174,cal,-s*Math.PI/2)
  }
  for(const a of [.18,.61])empotrada(g,detalle,a,2.196,.127,1.42)
}

// Las dos enseñas sobre el letrero de la Dirección de Recursos Naturales.
// Siete diagonales de cuadrados en la wiphala, con tres pliegues.
function wiphala(g,x,y,d,l){
  const colores=[0xb92525,0xf38531,0xecbe22,cal,0x348242,0x1c5184,0x713b84]
  const punto=(a,b)=>[x+l*a/7,y-l*b/7-.048*a,d+.154*Math.sin(.913*a+b*.213)]
  for(let i=0;i<7;i++)for(let k=0;k<7;k++)
    g.quad(punto(i,k),punto(i+1,k),punto(i+1,k+1),punto(i,k+1),colores[(i-k+10)%7])
}

function oficinaSajama(g,detalle){
  const {W,H,panel,box,band,label,flag}=g,x=W*.47
  if(!detalle) {
    band(.66,1.134,.021,0x968574)
    band(H-.029,.119,.216,0xa45e3c)
    puerta(g,W*.78,W*.228,2.74,0x6f352b)
    panel(W*.824,1.418,.168,W*.111,2.519,0x25201e)
    box(x,3.806,.089,2.254,.738,.141,cal)
  }else{
    const filas=['PREFECTURA DEL DEPARTAMENTO ORURO','DIRECCIÓN DE RR.NN.','SERVICIO NACIONAL DE ÁREAS PROTEGIDAS','PARQUE NACIONAL SAJAMA']
    for(const [j,t] of filas.entries())label(t,x,4.05-j*.157,.168,j%2?1.686:2.088,j%2?.129:.076,0x235449)
    for(const a of [.185,.37])box(W*a,5.469,.367,.037,2.874,.037,metalOscuro)
    flag(W*.37,6.338,.398,.821,.837,[0xaf2529,0xf5c72c,0x25834b])
    wiphala(g,W*.185,6.768,.391,.843)
  }
  for(const y of [2.036,5.39])empotrada(g,detalle,.302,y,.378,1.438)
  empotrada(g,detalle,.782,5.39,.232,1.438,0xa58f5d)
}

function jefaturaTrabajo(g,detalle) {
  const {W,H,p,box,panel,band,label,quad}=g
  const d=p.retiro,x=W*.36
  if(!detalle){
    band(3.582,.221,.492,cal)
    band(H-.099,.224,.418,cal)
    for(const y of [1.947,5.332]) {
      panel(W*.44,y,.061,W*.731,2.564,0x9ca3a1,'oficina')
      for(let j=0;j<5;j++)box(W*(.083+j*.179),y,.113,.114,2.711,.254,cal)
    }
    quad([0,.154,d],[0,.154,0],[W,.154,0],[W,.154,d],0xa39383)
    for(const s of [0,1])box(s*(W-.145)+.073,1.691,d/2,.145,3.249,d,cemento)
    // Muro de mampostería y el amplio portón separado del acceso peatonal.
    box(W*.317,1.675,d-.197,W*.634,3.349,.395,marfil)
    const n=Math.ceil(W*.634/1.572)
    for(let j=0;j<n;j++) {
      const a=W*.634*(j+.5)/n
      panel(a,1.776,d+.015,W*.634/n,2.451,0xf6b558,'piedra')
      box(a+W*.315/n,1.724,d+.064,.049,2.532,.079,metalOscuro)
    }
    box(W*.317,.329,d-.044,W*.634,.492,.186,cemento)
    for(const y of [.584,2.834])box(W*.317,y,d+.057,W*.634,.05,.087,hierro)
    box(W*.826,1.601,d-.194,W*.347,3.19,.391,cemento)
    panel(W*.831,1.566,d+.015,W*.285,2.891,0x763f39,'cochera')
    box(x,3.965,d-.055,4.485,.992,.143,0x243454)
    box(W*.224,5.715,d-.183,.047,4.363,.047,0x8f744b)
    box(W*.81,3.269,d-.026,W*.388,.121,1.021,0x99482e,.392)
    box(W*.319,3.192,d-.078,W*.638,.121,.893,0xad5835,.387)
  }else{
    for(let j=0;j<Math.floor(W/.186);j++){
      const a=(j+.5)*.186
      box(a,a<W*.632?3.256:3.315,d,.085,.104,.928,0xcb7041,.357)
    }
    for(const [j,t] of ['MINISTERIO DE TRABAJO','EMPLEO Y PREVISIÓN SOCIAL','JEFATURA DEPARTAMENTAL DE ORURO','SERVICIO PÚBLICO DE EMPLEO'].entries())
      label(t,x,4.262-j*.201,d+.036,j===0?3.348:3.622,j===0?.19:.125,cal)
    g.ring(x-1.976,4.18,d+.044,.104,.136,.054,0xe7ae25)
    g.flag(W*.224,7.321,d-.143,1.292,.911,[0xb3252a,0xf1b31d,0x177149])
    g.ring(W*.85,1.697,d+.021,.021,.021,.22,cal)
    label('E',W*.85,1.697,d+.033,.193,.275,hierro)
    g.line(W*.85-.143,1.908,W*.85+.173,1.472,d+.046,.045,rojo)
  }
}

function conjuntoTeja(g,detalle) {
  const {W,H,band,box,panel,r}=g
  if(!detalle) {
    zocalo(g,1.178,piedra)
    band(H-.067,.128,.183,marfil)
    puerta(g,W*.453,1.171,2.819,0x753d32)
    puerta(g,W*.784,W*.294,2.813,0x78372e,.055,'porton')
    panel(W*.51,4.873,.025,W*.825,1.28,0xa04436)
    g.frame(W*.518,4.87,.159,W*.837,1.242,marfil,.063,.135)
    box(W*.502,4.169,.136,W*.864,.121,.259,marfil)
  }else{
    for(let j=0;j<48;j++){
      const a=.22+r()*(W-.44),y=3.136+r()*3.204
      if(y>4.066&&y<5.533)continue
      panel(a,y,.031,.038+r()*.179,.046+r()*.151,0xc8a08a)
    }
  }
  empotrada(g,detalle,.169,2.436,.14,1.189)
  for(const a of [.189,.438,.769])ventana(g,detalle,a*W,4.847,(a>.6?.202:.137)*W,.943,madera,'cortina',.049,a>.6?3:2)
}

function tresVanos(g,detalle){
  const {W,box,arch,panel,band,ring}=g
  alero(g,detalle,madera)
  if(!detalle){
    band(.446,.616,.057,0xb06757)
    band(.822,.117,.184,cal)
    puerta(g,W*.514,1.16,2.886,0x693a32)
    puerta(g,W*.236,1.117,2.859,0x83463a)
    arch(W*.514,3.692,.121,.61,.641,.081,cal,0xbd5e42,16,.089)
    panel(W*.514,3.337,.084,1.281,.779,0xb1543f)
    box(W*.514,3.042,.252,1.391,.112,.578,0xba6045,.19)
    ring(W*.514,4.645,.159,.006,.006,.269,hierro,18)
    ring(W*.514,4.645,.167,.267,.267,.058,0x895447,18)
  }
  empotrada(g,detalle,.795,1.988,.143,1.85)
  for(const a of [.236,.794]){
    if(!detalle) {
      box(W*a,3.558,.077,W*.17,1.06,.13,0xad4f38)
      box(W*a,4.096,.106,W*.188,.105,.201,cal)
      panel(W*a,4.523,.068,W*.143,.728,0x6c8190,'oficina')
      arch(W*a,4.846,.16,W*.0715,.638,.061,madera,0x40505a)
    }else for(const s of laterales)panel(W*a+s*W*.022,4.754,.112,.049,1.166,madera)
  }
}

function medallonPotosi(g,detalle){
  const {W,H,band,panel,box,ring,railing}=g
  if(!detalle){
    band(.462,.698,.023,0xb26b55)
    for(const [y,d,h] of [[.831,.173,.104],[3.845,.107,.069],[4.507,.21,.089],[4.643,.321,.127],[4.757,.276,.072],[H-.086,.283,.134]])band(y,h,d,cal)
    for(let k=0;k<6;k++) {
      const a=(k+.5)*W/6
      panel(a,5.314,.031,W/6-.24,.937,0xe6ba9b)
      box(a,4.997,.083,W/6-.388,.191,.201,cal)
    }
    ring(W*.49,5.329,.174,.031,.031,.246,cal,24)
    ring(W*.49,5.329,.183,.238,.238,.071,marfil,24)
  }else{
    for(let i=0;i<16;i++)box(W*(i+.5)/16,4.41,.149,.112,.147,.177,cal)
    g.label('M',W*.49,5.329,.198,.251,.291,0xb09272)
  }
  for(let j=0;j<5;j++){
    const a=W*(j+.5)/5,vano=j!==2&&j!==4
    if(!detalle){
      if(vano)panel(a,2.337,.098,1.217,2.858,0xacb4ac,'visillo')
      else puerta(g,a,1.212,3.413,0xb7a174)
      panel(a,3.504,.099,1.17,.489,0x837967,'cristal')
      g.frame(a,2.342,.163,1.256,2.971,cal,.054,.144)
      if(vano)panel(a,1.354,.124,1.293,1.14,0x878780,'cristal')
    }else if(vano)railing(a,.874,.185,1.227,.834,0xb39865,true)
  }
}

export const casasPotosiLeon={granitoLeon,fabis,oficinaSajama,jefaturaTrabajo,conjuntoTeja,tresVanos,medallonPotosi}
