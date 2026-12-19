import { ventana } from './carpinteria'
import { cal, hierro, lados, vino, nogal, vano, zocalo, garabato } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'
import { cajaLuz, tejado, letrasVerticales, localHundido, colgante } from './potosiCasas'

const blanco=0xf1ead5, gris=0x9b9991, cedro=0x976d4c, ocre=0xb08457, mar=0x236b9f

function persianaCasa(g,detalle,x,y,b,h,metal){
  ventana(g,detalle,x,y,b,h,metal,'visillo',.046,b>1.981?3:2)
  if(detalle)for(let j=-3;j<=3;j++)g.panel(x,y+j*h*.126,.131,b,.072,metal)
}

// Este retorno es muy corto. La tienda con la sombrilla comienza
// en la siguiente finca de Murguía, detrás del primer antepecho.
function marfilMurguia(g,detalle){
  const {W,H,p,box,band,panel}=g
  const metal=0xc6c8c5
  if(!detalle){
    zocalo(g,1.178,0x9a8d76)
    for(let y=1.31;y<H-.143;y+=.412)panel(W/2,y,.023,W,.016,0xb19c86)
    band(4.162,.088,.117,0xb5a386)
    band(H-.114,.175,.182,0xccb28a)
  }
  if(p.ochava){
    vano(g,detalle,W*.516,W*.523,2.682,nogal,'madera',0xb3674f)
    ventana(g,detalle,W/2,4.941,W*.62,1.381,metal,'visillo',.044,2)
    if(detalle)garabato(g,W*.775,W*.911,1.624,0x917465)
    return
  }
  if(p.calle==='MURGUÍA'){
    for(const y of [1.986,4.924])persianaCasa(g,detalle,W*.554,y,W*.614,1.367,metal)
    return
  }
  vano(g,detalle,W*.246,2.424,2.827,0x83462e,'porton',0xb87955)
  localHundido(g,detalle,W*.608,1.214,2.758,'cristal',0x71433a)
  persianaCasa(g,detalle,W*.856,2.037,1.565,1.384,metal)
  for(const [u,b] of [[.276,2.366],[.61,1.388],[.858,1.454]])persianaCasa(g,detalle,W*u,4.909,b,1.427,metal)
  if(detalle){
    for(let j=0;j<12;j++)box(W*.608,.37+.218*j,.269,1.187,.043,.071,metal)
    box(W*.579,1.554,.25,.034,2.703,.045,metal)
    cajaLuz(g,.433*W,.814,.086)
  }
}


function rojoSalcerin(g,detalle){
  const {W,H,box,panel,band}=g
  const d=.813,c=0x98594c
  if(!detalle){
    for(let i=0;i<5;i++)panel(W*(i+.5)/5,1.66,.019,W/5,3.082,0xae7766,'azulejos')
    for(const y of [3.34,6.382]){
      band(y,.261,.993,0xb49b85)
      box(W/2,y+1.524,d/2,W,2.856,d,c)
      for(let i=0;i<4;i++)panel(W*(i+.5)/4,y+1.541,d+.012,W/4,2.846,0xeac2ae,'ladrillo')
      for(const u of [.142,.386,.722,.944])box(W*u,y-.18,.476,.143,.137,1.019,0xa58b74)
    }
    box(W*.185,H-.164,d/2,W*.37,.327,d,0xb06347)
  }
  vano(g,detalle,W*.184,2.511,2.917,0x7a4830,'porton',0xc89564)
  ventana(g,detalle,W*.527,1.979,1.733,1.846,nogal,'visillo',.052,2)
  vano(g,detalle,W*.816,1.142,2.595,nogal,'madera',0xdfab66)
  for(const [x,y,b] of [[.177,5.1,1.974],[.506,5.1,2.116],[.836,5.1,1.039],[.18,7.906,1.957],[.803,7.906,1.443]]){
    ventana(g,detalle,W*x,y,b,1.392,0x996640,'visillo',d+.057,b<1.3?1:4)
    if(detalle)box(W*x,y-.743,d+.156,b+.306,.153,.234,0xb4785c)
  }
  if(!detalle)return
  box(W*.46,7.915,d+.076,.217*W,1.865,.068,0x636753)
  panel(W*.438,8.176,d+.119,W*.159,1.335,0x5aab8c,'verde')
  for(let i=-2;i<=2;i++)box(W*.448+i*.242,7.98,d+.144,.048,1.754,.049,0x7c6954)
  for(let i=0;i<=4;i++)box(W*(.02+.236*i),1.183,.813,.221,2.224,.219,0xcaa18a)
  for(let i=0;i<39;i++)box(W*(i+.5)/39,1.037,.831,.044,2.044,.046,0x733a2e)
  for(const y of [.367,1.831])box(W*.5,y,.821,W,.057,.058,0x583233)
}

function salcerin(g,detalle){
  const {W,H,box,panel,band,label}=g
  if(!detalle){
    zocalo(g,1.078,mar,'cemento')
    band(H-.203,.299,.327,mar)
    band(H-.673,.105,.217,mar)
    band(1.233,.093,.126,0xab916e)
    box(.031*W,2.136,.074,.062*W,4.262,.191,mar)
    box(W-.121,2.136,.066,.229,4.235,.156,mar)
    for(let i=0;i<5;i++)panel(W*(i+.5)/5,H-.031,.155,W/5,.146,0xaeaaa1,'metal')
  }
  localHundido(g,detalle,W*.476,1.319,2.769,'cortina',0x9c886a)
  ventana(g,detalle,W*.787,1.994,1.186,1.519,0x81654e,'visillo',.028,2)
  if(!detalle)return
  label('Lavanderías Salcerín',W*.494,3.192,.121,W*.84,.429,0x275278)
  letrasVerticales(g,'LAVANDERÍA',W-.115,2.164,.152,2.721,.17)
  for(let i=-3;i<=3;i++)box(W*.787+.152*i,2.018,.145,.036,1.574,.053,cal)
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    const x=W*(.088+.081*j)+.051*g.r(),y=1.429+i*.281+.067*g.r(),a=.089+.051*g.r()
    g.ring(x,y,.044,a,a,.019,0x307396)
    g.ring(x+.03,y+.023,.052,0,0,.042,0xb9d8dd)
  }
}

function medidasPotosi(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    panel(.925*W,2.083,.014,.151*W,4.131,0xb7ac98,'estuco')
    zocalo(g,.831,0x877065,'cemento')
    g.band(H-.078,.146,.173,0x86533f)
    box(W*.169,1.632,.063,2.384,3.266,.116,0xc8b698)
  }
  for(const [a,b,h,c] of [[.169,1.621,2.796,0x974e37],[.402,1.183,2.511,0xde914c],[.678,1.423,2.716,0x9b6d54],[.934,1.164,2.721,0x2c665a]]){
    vano(g,detalle,W*a,b,h,0x756045,a>.9?'cortinaMetal':'madera',c,.155)
    if(a<.9)panel(W*a,h-.053,.191,b,.263,0x625042,'cristal')
  }
  if(!detalle)return
  for(let i=0;i<18;i++)desconchon(g,W*(.059+i*.047),H-.877+.336*g.r(),.63,.057+.36*g.r(),.017+.0004*i,0xb9a788)
  for(const x of [.464,.88]){
    cajaLuz(g,W*x,1.817)
    box(W*x,3.058,.113,.029,2.042,.049,0x846745)
  }
  garabato(g,W*.029,W*.108,1.09,0x5e5349)
  for(const a of [.743,.772])g.ring(W*a,1.442,.097,.219,.266,.034,0x675c53,12)
  garabato(g,W*.714,W*.789,1.501,0x443d35)
}

function losTiempos(g,detalle){
  const {W,H,band,panel,box}=g
  tejado(g,detalle,{d:.318,alto:1.123})
  if(!detalle){
    zocalo(g,.899,0x877f72)
    band(3.642,1.803,.132,0xbdb4a4)
    band(4.591,.113,.177,0x9b9788)
    band(H-1.22,.131,.158,0xb3aa9c)
  }
  for(const x of [.164,.534])vano(g,detalle,x*W,1.344,2.582,0x68574a,'madera',0x95735d)
  persianaCasa(g,detalle,W*.817,1.924,1.477,1.351,0x9d9e98)
  for(let i=0;i<5;i++){
    const x=W*(i+.5)/5
    ventana(g,detalle,x,5.383,W*.129,1.493,0x695e51,'visillo',.067,2)
    if(!detalle){
      for(const s of lados)box(x+W*.079*s,5.407,.094,W*.029,1.551,.244,0xb6aea0)
    }else{
      for(const s of lados)panel(x,5.429+.246*s,.163,W*.129,.043,0x736045)
    }
  }
  if(!detalle)return
  panel(.612*W,3.186,.152,1.925,.683,0xf5eadd)
  g.label('Los Tiempos',.612*W,3.262,.168,1.659,.235,0x284151)
  g.label('DIARIO',.612*W,3.007,.162,.802,.099,0x335462)
  g.label('25 m',.756*W,3.187,.166,.355,.108,0x665440)
  for(let i=0;i<16;i++)desconchon(g,W*(.043+.06*i),H-1.057+.423*g.r(),.432,.283+.251*g.r(),.018,i%4?0xc5bcb0:0xb2866e,i%4===0)
}

function puertaTablas(g,detalle,x,b){
  const {line,box,panel}=g
  const alto=2.711
  if(!detalle){
    panel(x,1.658,.061,b,2.998,0x47392d,'cristal')
    panel(x,1.409,.082,b,2.501,0xbf9574)
    g.frame(x,1.678,.166,b,3.024,0xe8e3db,.062,.147)
    return
  }
  for(let i=-9;i<19;i++){
    const y0=.169+i*.167,y1=y0+b
    const p=Math.max(y0,.169),q=Math.min(y1,alto-.049)
    if(q<=p)continue
    line(x-b/2+p-y0,p,x-b/2+q-y0,q,.098,.019,0x846557)
  }
  box(x,1.414,.118,.035,2.52,.041,0x584c45)
  for(let i=-1;i<=1;i++)box(x+i*b*.277,2.918,.13,.037,.459,.065,aceroFed)
  box(x,2.661,.133,b,.068,.077,aceroFed)
}

const aceroFed=0x342f31
function federacionPotosi(g,detalle){
  const {W,H,box,panel,band,label}=g
  const x=.502*W,b=.478*W,d=1.063
  if(!detalle){
    zocalo(g,.795,0xd2d0c6,'baldosa')
    band(4.24,.108,.287,cal)
    band(H-.119,.297,.95,cal)
    band(H+.034,.086,1.011,0x995038)
    band(H-.458,.088,.132,ocre)
    box(x,3.716,.023,.673*W,.824,.06,0xf0efe8)
    box(x,4.193,d*.5,b,.168,d,0xf3efe5)
    for(let i=0;i<6;i++)panel(W*(i+.5)/6,2.537,.026,W/6,3.216,0xd3d2cb,'cemento')
  }
  for(const u of [.161,.396,.844])puertaTablas(g,detalle,W*u,u===.396?1.446:1.168)
  ventana(g,detalle,W*.633,2.062,1.373,2.189,aceroFed,'cristal',.078,3)
  for(const x of [.141,.369,.632,.847])ventana(g,detalle,W*x,5.811,1.213,2.141,aceroFed,'visillo',.053,2)
  if(!detalle)return
  for(let i=-2;i<=2;i++)box(W*.633+i*.241,2.084,.182,.026,2.144,.041,hierro)
  for(let i=-2;i<=2;i++)box(W*.633,2.088+i*.373,.177,1.366,.031,.054,hierro)
  for(let u=.224;u<W;u+=.634)box(u,H-.304,.396,.11,.152,.762,0xbd803a)
  for(let i=0;i<13;i++){
    const a=x-b/2+b*(i+.5)/13
    for(const y of [4.413,4.799,5.142])g.frame(a,y,d,.182,.192,nogal,.021,.028)
    box(a,4.789,d-.021,.02,.97,.018,nogal)
  }
  for(const s of lados){
    const a=x+s*b*.5
    box(a,4.768,d*.5,.032,.973,.047,nogal)
    box(a,5.268,d*.5,.031,.043,d,nogal)
    box(a,4.795,d,.039,.989,.05,nogal)
    box(x,4.77+s*.491,d,b,.047,.057,nogal)
    const u=x+s*.124*W
    box(u,6.107,.212,.223*W,1.261,.183,0x96684b)
    panel(u,6.107,.319,.221*W,1.194,s>0?0xb3d2d3:0x84aeae)
    label(s>0?'CONSTRUCCIÓN':'ORURO',u,6.471,.329,.154*W,.097,0x2e4741)
    for(let i=0;i<5;i++)panel(u,6.256-i*.119,.335,W*(.146+.021*(i%2)),.038,0x66827b)
    panel(u,5.687,.339,W*.194,.089,0x427475)
  }
  for(const [t,y,w,h] of [['FEDERACIÓN SINDICAL DE TRABAJADORES DE LA CONSTRUCCIÓN',3.872,.629*W,.223],['O R U R O',3.49,1.124,.184]]){
    label(t,x+.018,y-.024,.095,w,h,0x9e9f9a)
    label(t,x,y,.112,w,h,0x2f4350)
  }
  for(const s of lados)panel(W*.396+s*.138,2.865,.172,.214,.18,cal)
}

function pollosPotosi(g,detalle){
  const {W,H,p,box,panel}=g
  const alto=p.color===0x9b524d
  const d=alto?.662:.092
  if(!detalle){
    box(W/2,(3.269+H)*.5,d*.49,W,H-3.269,d,alto?p.color:0xd7bfa1)
    box(W/2,H-.134,d*.484,W,.231,d+.227,alto?0xc5a282:0x8d5141)
    if(!alto)panel(W/2,3.839,.115,W,1.311,p.color)
    else{
      panel(W*.511,5.311,.722,.081,3.577,blanco)
      box(W*.511,H-.198,.754,.631,.559,.128,p.color)
    }
    zocalo(g,.611,alto?0x754139:0xcea477,'cemento')
  }
  for(const [u,b] of [[.264,.369],[.738,.364]]){
    const y=alto?5.271:5.281
    ventana(g,detalle,u*W,y,b*W,alto?1.476:1.194,0x864235,alto?'espejo':'cortina',d+.034,3)
    if(alto)g.frame(u*W,y,.759,b*W+.084,1.654,blanco,.111,.096)
  }
  if(alto){
    localHundido(g,detalle,.266*W,.314*W,2.84,'oficina',cedro)
    ventana(g,detalle,W*.624,1.916,1.479,1.726,cedro,'visillo',.051,2)
    vano(g,detalle,W*.884,.911,2.87,0x684633,'madera',0xc49b72)
    if(detalle)for(let i=-3;i<=3;i++)box(W*.624+i*.211,1.919,.143,.03,1.792,.047,nogal)
    return
  }
  vano(g,detalle,W*.384,W*.389,2.866,cal,'porton',0x97503d)
  vano(g,detalle,W*.869,.971,2.789,cal,'madera',0x95523f)
  if(!detalle)return
  for(const u of [.693,.747])cajaLuz(g,W*u,1.791)
  colgante(g,W*.627,3.823,1.286,.881,0x9bbb65,(f,x,y,d)=>{
    f.ring(x-.349,y+.102,d,0,0,.192,0xb74a3d)
    f.ring(x-.372,y+.084,d+.009,0,0,.108,0xddad38)
    f.panel(x+.168,y-.133,d,.793,.423,cal)
    for(const [t,i] of [['POLLOS BROASTER',1],['POLLOS AL SPIEDO',-1]])f.label(t,x+.174,y-.12+i*.112,d+.014,.727,.081,vino)
  })
}

function laminaAzul(g,detalle){
  const {W,H,band,box,panel}=g
  if(!detalle){
    band(3.211,.169,.196,0xe6dabe)
    band(H-.056,.117,.167,blanco)
    zocalo(g,.917,0x445565)
    for(let j=0;j<4;j++)panel(W*(j+.5)/4,4.202,.073,W/4,1.851,0x52697d,'metal')
    box(W*.462,4.229,.136,1.094,1.751,.204,0x34424f)
  }else{
    for(let i=.08;i<W;i+=.154)panel(i,4.203,.088,.016,1.869,0x43565e)
    for(const s of lados)box(W*.462+.551*s,4.201,.241,.082,1.797,.092,blanco)
    cajaLuz(g,W*.556,1.534)
    garabato(g,W*.277,W*.329,1.59,0x37343c)
  }
  for(const [u,b] of [[.179,1.508],[.463,1.291],[.868,2.169]]){
    vano(g,detalle,u*W,b,2.748,blanco,'cochera',0x844739)
    if(detalle){
      panel(u*W,2.835,.142,b,.255,0x3a3832)
      for(let j=0;j<3;j++)panel(u*W,2.762+j*.068,.168,b,.021,0x937561)
    }
  }
  ventana(g,detalle,W*.684,2.048,1.623,1.584,nogal,'visillo',.042,3)
  if(!detalle)return
  const x=.902*W
  panel(x,2.146,.088,.319,.44,cal)
  g.ring(x,2.187,.099,.086,.086,.023,vino)
  g.label('E',x,2.187,.104,.092,.111,hierro)
  g.line(x-.059,2.109,x+.059,2.273,.113,.021,vino)
  g.label('6570',W*.438,2.318,.112,.343,.109,0xefddbe)
}

function amarilla6570(g,detalle){
  const {W,H,box,band,panel}=g
  const ejes=[.129,.346,.513,.711,.893]
  if(!detalle){
    zocalo(g,.979,0xaa9576,'cemento')
    band(3.622,.119,.138,0xa48c6d)
    band(H-.058,.116,.086,0x8a7060)
    for(let i=0;i<4;i++)panel((i+.5)*W/4,7.818,.024,W/4,2.502,0xe3d1b5,'estuco')
  }else{
    for(let i=0;i<17;i++){
      const t=i/17
      desconchon(g,W*(.037+t*.944),H-(.363+.613*Math.pow(t,2)+.124*g.r()),1.059,.37+t*t*.632,.038+.0004*i,i%3?0xc69171:0xbd866b,true)
    }
    for(let i=0;i<23;i++)panel(W*(i+.5)/23,3.092+.245*g.r(),.019,.094+.126*g.r(),.658+.411*g.r(),0xc8ad90)
    cajaLuz(g,.303*W,.873)
    garabato(g,.552*W,.62*W,1.043,0x765541)
  }
  for(const [i,u] of ejes.entries()){
    const x=W*u
    for(const [y,b,h,c] of [[5.133,1.824,1.393,0x654c3b],[7.686,1.742,1.083,0x873e34]]){
      ventana(g,detalle,x,y,b,h,c,'visillo',.067,4)
      if(detalle)panel(x,y-.092,.151,b,.052,c)
    }
    const a=i===4?x-.49:i===0?2.398:x,b=i===0?1.167:i===4?1.339:1.448
    ventana(g,detalle,a,1.992,b,1.519,0x754233,'cortina',.041,3)
    if(detalle)for(let j=-4;j<=4;j++)box(a,1.992+j*.174,.128,b,.032,.054,nogal)
  }
  vano(g,detalle,W*.058,1.329,2.773,nogal,'porton',0x964c43)
  vano(g,detalle,W*.247,1.162,2.639,0x98836c,'madera',0xd9cb72)
  vano(g,detalle,W*.953,.981,2.851,nogal,'madera',0xb3624b)
}

function consultorioDental(g,detalle){
  const {W,H,panel,line,box}=g
  const claro=0xe3dcbf
  if(!detalle){
    zocalo(g,.9,0xbbafa1,'cemento')
    g.band(H-.057,.132,.162,blanco)
  }
  for(const [a,b] of [[.098,1.659],[.915,1.433]]){
    ventana(g,detalle,W*a,1.937,b,1.826,gris,'visillo',.049,2)
    if(detalle){
      for(let i=-4;i<=4;i++)box(W*a+b*i/9,1.953,.177,.033,1.829,.042,blanco)
      for(let j=-1;j<=1;j++)box(W*a,1.924+.617*j,.172,b,.041,.063,blanco)
    }
  }
  vano(g,detalle,W*.279,1.469,2.644,0xab9585,'cortinaMetal',0x9a5860)
  vano(g,detalle,W*.512,W*.284,2.765,0x796252,'cochera',0x803946)
  vano(g,detalle,W*.744,1.131,2.722,0xad9888,'madera',0xbb6e66)
  if(!detalle)return
  for(let i=-6;i<=6;i++)box(W*.512+W*.02*i,1.585,.151,.038,2.663,.062,claro)
  for(const y of [1.642,2.26])box(W*.512,y,.154,W*.277,.032,.057,claro)
  for(const s of lados){
    const x=W*(.5+.186*s)
    line(x,3.411,x+.788*s,4.132,.089,.043,cal)
    line(x+.788*s,4.132,x+2.216*s,4.132,.091,.052,cal)
    line(x,3.411,W/2,3.411,.093,.047,cal)
    for(const t of lados)for(let i=0;i<2;i++){
      const a=W*(.492+i*.088*s)
      line(a+t*.147,3.777,a,3.991,.099,.041,cal)
      line(a+t*.147,3.777,a,3.57,.099,.039,cal)
    }
  }
  box(W*.289,3.073,.138,W*.186,.038,.056,0x9b792f)
  panel(.098*W,1.309,.094,1.141,.457,cal)
  g.label('DENTAL',.098*W,1.326,.116,.901,.181,0x73904b)
  cajaLuz(g,.194*W,1.135,.061)
}

function ventanasCoral(g,detalle){
  const {W,H,box,panel}=g,d=.621
  if(!detalle){
    panel(W/2,1.764,.021,W,3.483,0xf0ede5,'estuco')
    box(W/2,(H+3.578)/2,d*.47,W,H-3.412,d,0xd89076)
    for(const t of [3.479,6.706,H-.093])g.band(t,.128,d+.129,0xeae7de)
  }
  for(const s of lados){
    const x=W*(.5+s*.243)
    for(const y of [5.266,8.393])ventana(g,detalle,x,y,W*.451,1.762,0xf4f1eb,'visillo',d+.053,5)
    vano(g,detalle,x,W*.399,2.849,0xd2c4b7,'cortinaMetal',0x904b3d)
    if(detalle){
      panel(x,3.214,.162,W*.361,.305,0x4a4541)
      for(let j=-6;j<=6;j++)box(x+W*j*.027,3.221,.191,.042,.327,.062,0x766a58)
      box(x,1.622,.139,.062,2.696,.081,0x65342d)
      box(x,3.466,.432,W*.419,.128,1.022,blanco,-.117)
    }
  }
}

// Mampostería policroma con juntas oblicuas. Los colores cambian por losa,
// siguiendo la franja de piedra alrededor de las dos puertas y la persiana.
function lajas(g,h){
  const {W,r}=g,n=Math.round(W/.292),m=10
  const colores=[0x805746,0x505948,0x867859,0xc0ab80,0x344a40,0x9d936d,0xaf8962,0x71695a]
  let prev
  for(let j=0;j<=m;j++){
    const fila=[]
    for(let i=0;i<=n;i++){
      const a=i===n||!i?i:i+.681*(r()-.5),b=j===m||!j?j:j+.518*(r()-.5)
      fila.push([W*a/n,h*b/m,.026])
      if(i&&j)g.quad(prev[i-1],prev[i],fila[i],fila[i-1],colores[(r()*colores.length)|0])
    }
    prev=fila
  }
}

function boticaAldana(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    lajas(g,3.394)
    g.band(H-.062,.133,.214,0xe4dcd3)
  }
  for(const [x,b] of [[.109,.187],[.433,.34],[.819,.33]])for(const y of [5.277,8.171]){
    ventana(g,detalle,W*x,y,W*b,1.455,0x7c5143,'visillo',.052,b<.2?2:4)
    if(detalle)g.panel(x*W,y-.142,.129,b*W,.038,0x845643)
  }
  vano(g,detalle,W*.16,.97,2.661,0x694337,'madera',0x984f42)
  vano(g,detalle,W*.483,.37*W,2.709,0x614742,'cortinaMetal',0xad6049)
  localHundido(g,detalle,W*.846,1.048,2.763,'botica',nogal)
  if(!detalle)return
  cajaLuz(g,W*.959,2.331)
  const x=W*.951,azul=0x263455
  box(x,4.637,.889,.052,.051,1.672,hierro)
  colgante(g,x,4.168,1.812,1.021,azul,(f,u,v,d)=>{
    const palabra='FARMACIA'
    for(let i=0;i<8;i++){
      const t=(i-3.5)/4
      f.label(palabra[i],u+.783*t,v+.347-.227*t*t,d,.167,.192,cal)
    }
    f.ring(u+.698,v-.203,d,0,0,.126,0xc74538)
    f.panel(u+.698,v-.203,d+.011,.044,.259,cal)
    f.panel(u+.698,v-.203,d+.012,.246,.041,cal)
    f.label('LUZ VIDA',u,v-.147,d,.914,.217,0x68a949)
    f.panel(u-.556,v-.612,d,.646,.232,azul)
    f.label('TURNO',u-.556,v-.612,d+.013,.576,.147,cal)
    f.line(u-.619,v-.227,u-.619,v-.373,d,.025,0xe1b947)
    f.line(u-.746,v-.179,u-.559,v-.179,d,.057,0xe1b947)
  })
}

function tiendaAldana(g,detalle){
  const {W,H,box,panel}=g,d=.574
  if(!detalle){
    zocalo(g,3.21,0xb26c53,'azulejos')
    box(W*.49,(3.206+H)/2,d*.459,.98*W,H-3.206,d,0xede8e6)
    box(W*.496,H-.063,d*.564,W,.236,.918,0xae6a56)
  }
  for(let i=0;i<4;i++)ventana(g,detalle,(i+.5)*W/4,5.836,W*.247,1.849,0x885449,'visillo',d+.082,5)
  ventana(g,detalle,.143*W,1.829,1.852,1.547,nogal,'visillo',.051,2)
  vano(g,detalle,W*.39,1.659,2.716,nogal,'madera',0xaa5246)
  ventana(g,detalle,W*.648,1.697,2.184,1.434,0x713937,'abarrotes',.068,3)
  vano(g,detalle,W*.896,1.824,2.795,nogal,'cochera',0x80413c)
  if(!detalle)return
  for(const [u,w,h,y] of [[.143,1.84,1.539,1.836],[.39,1.653,2.677,1.468],[.648,2.152,1.424,1.702]])g.grille(W*u,y,.167,w,h,.334,hierro)
  for(const u of [.251,.509,.775])panel(W*u,2.019,.199,.463,.794,cal,'afiches')
  box(W*.626,2.507,.544,2.651,.044,1.089,0xbcb8a7,.23)
  box(W*.647,.941,.215,2.441,.113,.514,0x89483b)
}

export const desdeMurguia={marfilMurguia,rojoSalcerin,salcerin,medidasPotosi,pollosPotosi,laminaAzul,amarilla6570,losTiempos,federacionPotosi,consultorioDental,ventanasCoral,boticaAldana,tiendaAldana}
