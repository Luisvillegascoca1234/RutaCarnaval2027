import {rotonda} from './esquinaCircular'
import {ventana, balcon, alero} from './carpinteria'
import {plantaBaja,banderola, toldo} from './localesCentro'
import {rejas} from './edificiosPagador'

const cal=0xf5f1e5,plomo=0x626264,vino=0x883e32,ocre=0xe2bd87,negro=0x332e2e,
  gris=0x929288,marfil=0xe2cdac,hierro=0x37383e,acero=0x4d5a67,marino=0x2c426d
const lados=[-1,1]

// Las cuatro bandas cambian de tono donde la pared gira hacia la 6.
function bandasFarmacia(g,frente) {
  const {W,H,panel,band}=g
  const n=Math.max(1,Math.round(W/2.43))
  for(let i=0;i<n;i++)panel(W*(i+.5)/n,.623,.016,W/n,1.135,0xc8bcb1,'piedra')
  for(const [a,b,c] of [[1.19,1.99,frente?0xe5c7be:0xd6847a],[1.99,2.258,0xebe1c4],[2.258,5.31,frente?0xd9ded6:0x82b8ad],[5.31,5.587,0xe9debe],[5.587,H,frente?0xead5d0:0xe79991]]) {
    panel(W/2,(a+b)/2,.013,W,b-a,c,'estuco')
  }
  for(const y of [1.989,2.26,5.31,5.587])panel(W/2,y,.02,W,.035,0xcd9c58)
  band(H-.069,.143,.089,0xcf9e69)
}
function sanAndres(g,detalle) {
  const {W,p,box,panel,label,frame}=g, frente=p.calle==='6 DE OCTUBRE'
  if(p.ochava) {
    const {pasos,paño,punto,losa}=rotonda(g)
    const d=punto(6)[1]+.043,x=W/2
    if(!detalle){
      for(let i=0;i<pasos;i++)bandasFarmacia(paño(i),false)
      losa(g.H-.12,.116,.065,0xdcab6e)
      box(x,1.595,d-.081,2.058,2.946,.223,vino)
      panel(x,1.574,d+.049,1.81,2.898,0xb9b09b,'botica')
      box(x,3.271,d,4.323,.396,.592,0x974e46)
      panel(x,3.245,d+.312,3.922,.275,0xd0a6a3,'azulejos')
      box(x,5.459,d-.078,1.927,1.103,.239,negro)
    }else{
      for(const s of lados) {
        box(x+s*1.02,1.594,d-.038,.132,2.896,.247,marfil)
        g.grille(x+s*.808,1.551,d+.089,.203,2.813,.104,vino)
      }
      label('FARMACIA   SAN ANDRÉS',x,3.267,d+.327,3.177,.216,0x5e2929)
      const cartel=paño(1)
      banderola(cartel,cartel.W*.5,5.541,'FARMACIA San Andrés','marino',false,1.952,.071)
      cartel.lamp(cartel.W*.5,4.386,.484)
    }
    ventana(g,detalle,x,5.471,1.692,.946,0x503933,'visillo',d+.061,3)
    return
  }
  if(!detalle)bandasFarmacia(g,frente)
  const n=frente?4:3
  for(let j=0;j<n;j++){
    const x=W*(j+.5)/n
    ventana(g,detalle,x,5.47,Math.min(1.728,W/n*.484),.984,0x453833,'visillo',.04,3)
    const garaje=frente?j===0:j===2, tienda=!frente&&!j,cerrado=frente&&j===3
    const b=garaje?Math.min(W/n-.411,2.921):tienda?1.863:cerrado?1.879:1.21
    const h=cerrado?1.788:2.855, y=3.02-h/2
    if(!detalle) {
      panel(x,y,.053,b,h,tienda?0xe1ded8:frente?0x636366:0x9e463a,tienda?'botica':garaje?'cochera':'porton')
      frame(x,y,.15,b,h,tienda?cal:0xbab4a8,.078)
      if(cerrado)box(x,y-h/2,.111,b+.17,.103,.247,cal)
    }else if(tienda){
      box(x,3.457,.162,b+.118,.749,.225,0x5b4767)
      label('ESIKA   •   CYZONE',x,3.52,.29,b-.054,.131,cal)
      label('L’BEL',x,3.265,.289,b*.51,.185,cal)
      for(const s of lados)g.grille(x+s*b*.428,y,.089,.204,h,.101,vino)
    }
  }
  if(detalle&&frente)banderola(g,W-2.116,4.235,'FARMACIA SAN ANDRÉS','blanco',false,1.35)
}

// Incrustaciones de la franja de piedra a toda altura. Juntas desplazadas
// para que las dos mitades de cada loseta no formen un damero.
function mosaico(g,x,y,d,b,h) {
  const n=Math.round(h/.627),m=Math.max(2,Math.ceil(b/.57))
  const paleta=[0x404652,0xb5776a,0x8d8c87,0x465668,0xbb9780,0xb0a08c,0x8a6963]
  const color=()=>paleta[Math.floor(g.r()*paleta.length)]
  const puntos=[]
  for(let i=0;i<=n;i++){
    const fila=[]
    for(let j=0;j<=m;j++){
      const u=j>0&&j<m?(g.r()-.5)*.713:0, v=i>0&&i<n?(g.r()-.5)*.664:0
      fila.push([x+b*((j+u)/m-.5),y+h*((i+v)/n-.5),d])
      if(j&&i){
        let p=[puntos[i-1][j-1],puntos[i-1][j],fila[j],fila[j-1]]
        if(g.r()<.5)p.push(p.shift())
        g.quad(p[0],p[1],p[2],p[0],color())
        g.quad(p[0],p[2],p[3],p[0],color())
      }
    }
    puntos.push(fila)
  }
}
function cajaVitrina(g,detalle,x,b,y,h,d,paños){
  const {panel,box,frame}=g
  if(!detalle){
    box(x,y,d/2,b,h,d,0x433b38)
    panel(x,y,d+.009,b-.061,h-.034,0xbcb4ad,'cortina')
    for(const s of lados){
      box(x,y+s*(h*.5+.363),d*.499,b+.041,.716,d+.179,marfil)
      panel(x,y+s*(h*.5+.337),d+.094,b,.04,0x785547)
    }
  }else{
    frame(x,y,d+.078,b-.085,h-.072,negro,.066,.137)
    for(let k=1;k<paños;k++)panel(x+b*(k/paños-.5),y,d+.042,.047,h,hierro)
    for(let i=0;i<h/3;i++)panel(x,y+h*.5-.483-i*2.813,d+.046,b,.057,hierro)
  }
}

function juanMendoza(g,detalle){
  const {W,H,p,box,panel,band,label}=g, seis=p.calle==='6 DE OCTUBRE'
  if(!detalle){
    for(let i=0;i<Math.ceil(W/2.614);i++)panel((i+.5)*W/Math.ceil(W/2.614),.711,.013,W/Math.ceil(W/2.614),1.191,0x8b7569,'piedra')
    for(const y of [3.872,7.216,10.513,13.831,14.54])band(y,.065,.121,0x65433a)
    band(3.724,.368,.267,marfil)
    band(H-.058,.124,.186,0x644336)
  }
  const n=p.ochava?1:seis?3:4
  for(let i=0;i<n;i++){
    const x=(i+.5)*W/n,w=W/n
    const porton=!seis&&!i, puerta=p.ochava||i===n-1
    const b=w*(puerta?.809:.728),y=1.897
    if(!detalle){
      panel(x,y,.048,b,2.98,porton?0xac7459:puerta?0xc2c8ce:0xc4b9a5,porton?'cochera':puerta?'cristal':'cortinaMetal')
      box(x,3.41,.113,b+.14,.185,.222,ocre)
      if(!porton){
        box(x,.194,.263,b+.14,.17,.541,0xb7755a)
        box(x,.333,.164,b+.13,.152,.34,0x9b5746)
      }
      if(seis&&!p.ochava&&i===2)for(const s of lados)box(x+s*(b/2+.099),2.31,.059,.221,2.305,.125,0xbd3535)
    }else{
      g.frame(x,y,.187,b,2.972,0x83694f,.088,.147)
      if(!porton) {
        g.grille(x,y,.25,b,2.941,.386,0x725845)
        for(let j=0;j<=10;j++)panel(x,y-1.421+.282*j,.257,b,.026,0x8c775b)
      }
    }
  }
  if(p.ochava){
    if(!detalle)band(1.762,.883,.027,0x6298af)
    cajaVitrina(g,detalle,W/2,W-.059,6.919,5.814,.244,5)
    cajaVitrina(g,detalle,W/2,W-.048,12.051,1.891,.248,4)
    return
  }
  if(seis){
    const x=W*.625
    for(let i=0;i<3;i++)cajaVitrina(g,detalle,W*.793,W*.379,5.347+i*3.333,1.891,.618,5)
    cajaVitrina(g,detalle,W*.419,W*.296,6.93,5.847,.105,4)
    cajaVitrina(g,detalle,W*.366,W*.17,12.073,1.881,.105,3)
    for(let i=0;i<3;i++)cajaVitrina(g,detalle,W*.048,W*.096,5.337+i*3.337,1.899,.248,2)
    if(!detalle){
      box(W*.193,7.193,.179,W*.165,6.748,.389,0x957d6d)
      box(W*.516,12.277,.336,W*.143,4.556,.702,marfil)
      for(const f of [.476,.554,.579,.988])box(W*f,12.276,.704,.083,4.562,.046,0x755042)
      panel(W*.21,2.133,.094,1.1,2.281,cal,'cortina')
    }else {
      mosaico(g,W*.193,7.197,.379,W*.165,6.739)
      box(x+.139,3.593,.579,3.718,1.469,.185,0x33544b)
      panel(x+.139,3.614,.686,3.611,1.343,0xf5efdd)
      label('AEROPUERTO INTERNACIONAL DE ORURO',x+.139,4.053,.698,3.522,.148,vino)
      label('JUAN MENDOZA',x+.139,3.519,.699,2.623,.315,vino)
      label('TAXI',x+1.338,3.106,.699,.743,.233,marino)
      banderola(g,W*.973,3.313,'ÓPTICA','verde')
    }
  }else{
    const b=W/3
    for(let j=0;j<3;j++)for(let k=0;k<3;k++)cajaVitrina(g,detalle,(j+.5)*b,b-.299,5.342+k*3.337,1.812,.285,5)
    if(detalle)banderola(g,W*.436,3.809,'punto entel','celeste')
  }
}

// El listón empedrado baja de nivel al pasar del garaje a las dos
// ventanas pequeñas. La franja sigue la pendiente, también en el canto.
function escalonada(g,detalle) {
  const {W,H,box,panel,quad,band}=g
  const pasos=[[0,5.53],[.594,5.53],[.701,4.811],[1,4.811]]
  if(!detalle){
    for(let i=0;i<3;i++){
      const [a,y]=pasos[i], [b,z]=pasos[i+1]
      for(const [h,c,d] of [[1.031,cal,.048],[.958,0x545557,.053]]){
        quad([a*W,y-h,d],[b*W,z-h,d],[b*W,z+h,d],[a*W,y+h,d],c)
      }
    }
    band(.554,.934,.043,0x6e6b65)
    box(W*.132,3.971,.22,W*.264,7.942,.438,0xd97e5c)
    panel(W*.132,5.53,.456,W*.264,2.065,cal)
    panel(W*.132,5.53,.461,W*.264,1.93,0x545557)
    panel(W*.132,2.045,.466,W*.233,3.827,0xfffbed,'cochera')
    for(let j=0;j<8;j++)panel(W*(.043+.025*j),1.928,.475,.161,.223,0xd39260)
    band(H-.071,.132,.103,0x9e4c3a)
  }
  for(const [q,y,b] of [[.133,5.53,.159],[.359,5.53,.082],[.511,5.53,.081],[.788,4.811,.081],[.92,4.811,.066]]){
    ventana(g,detalle,q*W,y,b*W,1.126,marfil,'visillo',q<.21?.499:.079,3)
  }
  for(const [q,h,b] of [[.337,2.579,1.118],[.464,2.55,1.156],[.601,1.423,1.144],[.813,1.489,2.087],[.938,2.46,.992]]) {
    const y=2.732-h/2
    if(!detalle){
      panel(W*q,y,.078,b,h,0xfff6e7,'porton')
      g.frame(W*q,y,.19,b,h,0xb96245,.076,.096)
    }else{
      g.frame(W*q,y+.212,.153,b*.845,h*.568,0xd9ccad,.052,.048)
      panel(W*q,y+h/2-.219,.155,b-.058,.297,cal,'cristal')
    }
  }
  if(detalle){
    g.lamp(W*.285,3.952,.509)
    banderola(g,W*.946,3.196,'SOLUCIONES DENTALES','amarillo',false,1.903)
  }
}
function balconRosado(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle) {
    band(3.965,.178,.785,cal)
    band(4.392,.68,.759,0xcb8386)
    band(4.788,.113,.78,cal)
    for(let j=0;j<5;j++)panel(W*(j+.5)/5,.557,.022,W/5,.872,0x423e41,'azulejos')
    panel(W*.5,5.712,.015,W,3.297,0xd28e8e,'estuco')
    band(H-.164,.24,.863,cal)
    for(const s of lados)box(W*.5+s*(W*.5-.203),5.75,.308,.349,3.553,.73,cal)
    panel(W*.501,1.612,.053,1.672,2.973,0x4b4647,'azulejos')
    panel(W*.5,1.515,.068,1.132,2.731,0x966948,'madera')
    panel(W*.952,1.534,.034,.819,2.706,0x613932,'porton')
  }else{
    box(W*.5,4.973,.707,W-.123,.044,.05,hierro)
    for(let i=0;i<=8;i++)box((.034+.116*i)*W,4.885,.707,.038,.201,.039,hierro)
    for(const s of lados)g.ring(W*.5+s*(W*.5-.485),6.329,.713,.203,.227,.051,negro)
  }
  for(const f of [.239,.5,.743]){
    const b=f===.5?1.495:W*.221
    ventana(g,detalle,f*W,5.627,b,1.57,cal,'visillo',.052,3)
    if(f!==.5){
      ventana(g,detalle,f*W,1.997,b,1.474,0x58433d,'cortina',.048,3)
      if(detalle)g.grille(f*W,2.01,.136,b,1.512,.643,hierro)
    }
  }
}

function confort(g,detalle){
  const {W,H,box,panel,p,band,label}=g
  const celeste=0x7692a8
  plantaBaja(g,detalle,p.locales,3.875)
  if(!detalle){
    for(const x of [.051,.382,.677,.951])g.round(W*x,.18,3.928,.212,.204,marfil)
    band(H-.119,.223,.531,cal)
    band(3.911,.217,.685,cal)
  }
  for(let i=0;i<2;i++){
    const x=W*(.222+.515*i),d=i?.733:.395,b=W*(i?.495:.437)
    for(let j=0;j<3;j++){
      const y=5.381+j*3.327
      if(!detalle) {
        box(x,y+.396,d/2,b,3.322,d,celeste)
        box(x,y+1.109,d+.065,b,.166,.197,cal)
        box(x,y+1.693,d+.012,b,.055,.062,cal)
        if(i&&!j)panel(x,y,d+.03,b,2.43,0xaa4c32)
      }
      ventana(g,detalle,x,y,b-.328,1.946,acero,'oficina',d+.042,5)
    }
  }
  if(detalle){
    for(const [f,c,t,b] of [[.234,0xece4c7,'CONSULTORIO MÉDICO',.461],[.753,0x3f4f5a,'ÓPTICA COMFORT',.427]]) {
      box(f*W,3.487,.829,b*W,1.114,.19,c)
      label(t,f*W,3.674,.94,W*b-.16,.249,f<.5?0x2c756d:cal)
      label(f<.5?'MEDICINA GENERAL':'LENTES   •   MONTURAS',f*W,3.234,.941,W*b-.616,.165,f<.5?marino:0xffce83)
    }
  }
}
function fedecomin(g,detalle){
  const {W,H,box,panel,band,label,p}=g
  plantaBaja(g,detalle,p.locales,3.314)
  if(!detalle) {
    for(const y of [3.492,7.061,H-.127])band(y,.223,.481,cal)
    panel(W*.177,1.913,.023,W*.354,3.536,0x4d7db2)
    panel(W*.677,1.864,.022,W*.646,3.484,marfil,'azulejos')
  }
  for(let j=0;j<2;j++){
    for(const f of [.266,.56,.858])ventana(g,detalle,f*W,5.267+j*3.296,W*.225,1.719,plomo,'visillo',.059,3)
  }
  if(detalle) {
    box(W*.396,4.128,.248,W*.491,1.179,.173,0x145344)
    label('FEDECOMIN',W*.396,4.322,.353,W*.458,.532,cal)
    label('O R U R O',W*.396,3.824,.353,W*.256,.293,cal)
    box(W*.841,3.803,.497,W*.313,.838,.123,cal)
    label('CONSULTORIO ODONTOLÓGICO',W*.841,3.963,.573,W*.291,.195,0x266685)
    label('SALUD DENTAL',W*.841,3.589,.573,W*.237,.149,marino)
  }
}
function lonaAzul(g,detalle){
  const {W,H,box,panel,p,quad}=g
  plantaBaja(g,detalle,p.locales,3.413)
  if(!detalle){
    panel(W/2,H-.139,.071,W,.258,0x997052)
    const n=11
    for(let i=0;i<n;i++) {
      const y=i=>H-.619+.11*Math.sin(3.4*i), a=i*W/n,b=(i+1)*W/n
      quad([a,H+1.613,-.51],[a,y(i),.89],[b,y(i+1),.89],[b,H+1.613,-.51],i%2?0x6992b2:0x788fa7)
    }
    for(let i=0;i<4;i++)box((.092+i*.271)*W,H+.457,.231,.089,2.716,.085,0x966842,.563)
  }
}
export const edificiosMontesinos={obraHerrera,premier,sanAndres,juanMendoza,escalonada,confort,fedecomin,balconRosado,lonaAzul}

function premier(g,detalle){
  const {W,H,box,band,p,panel,label}=g,verde=0x69937d,caliza=0xb6ad9a
  const n=p.ochava?1:p.calle==='6 DE OCTUBRE'?3:5
  if(!detalle){
    const m=Math.ceil(W/2.59)
    for(let i=0;i<m;i++)panel(W*(i+.5)/m,.581,.011,W/m,1.05,caliza,'piedra')
    panel(W*.5,1.156,.019,W,.121,caliza)
    for(const [y,c] of [[4.197,verde],[H-.147,marfil]])band(y,.122,.149,c)
  }
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n,b=Math.min(W/n*.524,1.657)
    const puerta=p.ochava||i===1||i===0&&n>3
    const h=puerta?2.792:1.653,y=2.915-h/2
    if(!detalle){
      panel(x,y,.033,b,h,puerta?0xe6e1d2:0x867c67,p.ochava?'botica':puerta?'madera':'visillo')
      g.frame(x,y,.093,b+.152,h+.117,verde,.048)
      g.frame(x,y,.119,b,h,caliza,.058)
    }else if(!puerta)rejas(g,x,y,.152,b,h,hierro)
    const baranda=p.ochava||i===n-1||i===0
    ventana(g,detalle,x,baranda?5.921:6.102,b,baranda?2.476:1.49,0x5f5545,'visillo',.054,3)
    if(baranda)balcon(g,detalle,x,4.583,b+.31,caliza,true,.432)
  }
  if(detalle&&p.ochava){
    const x=W*.5
    box(x,3.55,.365,W*.971,1.105,.18,0x235d73)
    panel(x,3.278,.464,W*.95,.493,0x258365)
    label('FARMACIA',x,3.771,.489,W*.928,.443,cal)
    label('PREMIER',x,3.269,.49,W*.788,.373,cal)
    box(x,4.982,.596,W*.61,1.434,.104,0xb5403b)
    label('REGISTRO',x,5.34,.672,W*.56,.37,cal)
    label('CIVIL',x,4.912,.671,W*.471,.404,cal)
    label('CERTIFICADOS',x,4.478,.67,W*.491,.153,cal)
    banderola(g,W-.084,4.541,'FARMACIA','azul',true,.924,.372)
    banderola(g,.181,3.398,'FARMACIA','verde',true)
  }
  if(detalle&&n>3){
    const x=W*.194
    panel(x,2.089,.089,2.156,1.791,0xe8e3d6)
    g.frame(x,2.089,.099,2.156,1.791,marino,.032,.071)
    label('SE ALQUILAN',x,2.761,.116,1.667,.206,vino)
    label('ANDAMIOS',x,2.524,.116,1.825,.169,marino)
    for (const s of lados) {
      panel(x+s*.386,1.896,.115,.039,.95,vino)
      g.line(x+s*.386,1.466,x-s*.386,2.274,.116,.028,vino)
    }
    for(const y of [1.632,1.993,2.267])panel(x,y,.122,.806,.041,marino)
    banderola(g,W*.039,3.361,'MAQUINARIA','oro')
  }
}

function obraHerrera(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    panel(W*.5,1.867,.032,W,3.487,0x8c8077,'oficina')
    panel(W*.815,1.674,.055,W*.215,2.998,0xb87c50,'madera')
    for(let j=0;j<3;j++){
      const y=5.428+j*3.46
      for(let i=0;i<2;i++) {
        const x=W*(i?.743:.249),b=W*(i?.421:.386)
        panel(x,y,.026,b,2.048,0xd7c6ac,'cemento')
        panel(x,y+.359,.028,b*.543,.623,0x715e4d)
        g.frame(x,y,.579,b,2.019,0x9e9688,.271,.581)
        box(x,y-1.046,.519,b+.071,.151,.279,0xb3a99a)
      }
      band(y+1.553,.932,.577,0x9f978b)
    }
    for(const f of [.029,.492,.967])box(W*f,9.236,.236,.491,11.337,.643,0xa89e91)
  }else{
    rejas(g,W*.5,1.948,.531,W,3.65,0x2d3234)
    for(const f of [.006,.241,.491,.745,.995])box(W*f,1.944,.534,.084,3.677,.137,negro)
    for(const f of [.451,.466])box(W*f,9.21,.646,.044,10.773,.06,0xde9624)
    box(W*.479,3.855,.653,.371,.276,.119,0x706047)
  }
}
