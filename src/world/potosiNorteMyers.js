import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, nogal, vino, garabato, vano, zocalo } from './potosiNorteCasas'

const acero=0x8f9899, negro=0x202021

function policromiaRodriguez(g,detalle){
  const {W,H,p,box,panel}=g
  const potosi=p.calle==='POTOSÍ'
  if(!detalle){
    zocalo(g,1.159,0xa59a84)
    panel(W/2,1.953,.017,W,1.486,0xe6c4ba,'estuco')
    panel(W/2,3.273,.021,W,1.147,0x998b78,'cemento')
    g.band(H-.127,.168,.164,0x97846f)
  }
  const ejes=p.ochava?[[.5,.47]]:potosi?[[.246,.275],[.711,.323]]:[[.211,.227],[.693,.29]]
  for(const [a,b] of ejes){
    const x=W*a,w=W*b
    ventana(g,detalle,x,4.759,w,1.416,0x813e36,'visillo',.03,3)
    if(detalle){
      g.frame(x,4.759,.153,w+.041,1.463,0xd0bca3,.067,.133)
      for(const z of lados)panel(x+w*z*.352,4.756,.101,.038,1.367,0x794038)
    }
  }
  if(p.ochava){
    vano(g,detalle,W*.5,1.302,2.38,0x85542f,'oficina',0xb49e7f)
    if(detalle){
      for(const y of [.839,1.837])box(W/2,y,.112,1.305,.072,.093,0x975b36)
      box(W/2,1.369,.093,.082,2.33,.113,0x774531)
    }
    return
  }
  if(potosi)vano(g,detalle,W*.621,1.063,2.454,nogal)
  else vano(g,detalle,W*.192,W*.257,2.513,0x685b4a,'cochera',0x83644d)
  for(const [a,b] of potosi?[[.249,.285],[.839,.106]]:[[.653,.249]]){
    const x=W*a,w=W*b
    ventana(g,detalle,x,2.036,w,1.283,nogal,'visillo',.044,b<.2?1:3)
    if(detalle)g.grille(x,2.033,.158,w,1.297,.256,hierro)
  }
  if(detalle&&!potosi){
    const x=W-.896
    box(x,3.689,.688,.129,.874,1.496,0x943738)
    for(const s of lados){
      const f=s>0?g.plano(x,1.437,x,-.064):g.plano(x,-.064,x,1.437)
      f.panel(.751,3.672,.071,1.418,.794,0xae5051)
      f.panel(.751,3.696,.076,1.429,.022,0x682627)
      f.panel(1.131,3.406,.076,.637,.229,0xeae3cf)
      f.label('GOBIERNO MUNICIPAL DE ORURO',.749,3.998,.089,1.333,.067,cal)
      f.label('PROMED',.756,3.843,.087,1.052,.185,cal)
      f.label('PROGRAMA ODONTOLÓGICO',.731,3.593,.085,1.212,.071,cal)
      f.label('12 M.T.',1.136,3.401,.087,.536,.134,0x255345)
      f.label('COSTADO',.401,3.408,.085,.607,.098,0x273a3a)
    }
    garabato(g,W*.77,W*.897,1.747,0x9c8376,.054)
  }
}

function granateMyers(g,detalle){
  const {W,H,panel,box}=g
  const granate=0x772f30
  if(!detalle){
    zocalo(g,1.296,0xa19a8b)
    box(W*.225,H+.077,.152,W*.45,.233,.308,0xd0afa0)
    box(W*.223,H+.233,.249,W*.447,.083,.219,granate)
    box(W*.752,H-.113,.086,W*.49,.083,.219,granate)
    g.line(W*.445,H+.227,W*.511,H-.107,.334,.105,granate)
    for(const a of [.119,.358,.588,.852])box(W*a,5.219,.081,.114,3.679,.129,granate)
    for(const f of [.232,.826]){
      const x=W*f,b=W*(f<.5?.309:.137)
      panel(x,1.431,.047,b,2.654,0x934643,'cortinaMetal')
      g.frame(x,1.431,.123,b,2.654,granate,.079,.12)
    }
  }else{
    const x=W*.242
    panel(x,2.401,.069,.318,.407,cal)
    g.ring(x,2.439,.071,.119,.121,.023,vino)
    g.label('E',x,2.433,.074,.136,.145,hierro)
    g.line(x-.084,2.542,x+.096,2.343,.085,.021,vino)
    g.grille(W*.571,2.076,.148,W*.141,1.264,.222,hierro)
  }
  for(const a of [.239,.721])ventana(g,detalle,W*a,4.947,W*.226,1.322,granate,'visillo',.041,4)
  ventana(g,detalle,W*.571,2.076,W*.141,1.264,granate,'visillo',.039,2)
}

function puertaDoradaPotosi(g,detalle){
  const {W,H,panel,box}=g
  const x=W*.52,bronce=0xb59851
  if(!detalle){
    zocalo(g,1.017,0x363338,'cemento')
    g.band(4.366,.139,.119,0xbcb19d)
    g.band(H-.106,.149,.177,0xc6b88d)
    panel(x,1.677,.047,1.432,3.186,0x282322)
    box(x+.754,1.642,.179,.066,3.101,.381,bronce)
  }else{
    g.frame(x,1.688,.121,1.462,3.183,hierro,.048,.081)
    for(const y of [.274,1.014,2.703,2.976])box(x-.331,y,.132,.681,.034,.041,bronce)
    for(let i=0;i<5;i++)box(x-.643+.135*i,1.541,.136,.031,2.822,.036,bronce)
    g.grille(x-.378,1.545,.133,.657,2.546,.227,bronce)
    box(x,3.107,.166,1.396,.048,.077,bronce)
    for(let k=-3;k<=3;k++)box(x+.158*k,3.007,.143,.035,.483,.047,bronce)
    g.panel(W*.146,1.332,.043,.401,.716,0x9c9890)
    garabato(g,W*.789,W*.92,1.233,0xa48b7b)
  }
}

function franjasLeon(g,detalle){
  const {W,H,box,band,panel}=g
  const rosa=0xae756c,crema=0xecddc8,saliente=.427
  if(!detalle){
    zocalo(g,.836,0x423b39,'baldosa')
    panel(W/2,2.239,.024,W,1.483,rosa,'cemento')
    box(W*.657,5.347,.199,W*.487,3.322,saliente,crema)
    box(W*.256,5.464,.011,W*.312,1.346,.068,rosa)
    box(W*.657,5.464,.429,W*.487,1.356,.068,rosa)
    band(3.762,.218,.151,rosa)
    box(W*.659,3.777,.268,W*.493,.235,.577,rosa)
    band(H-.286,.236,.781,crema)
    band(H-.063,.186,.844,acero)
    for(const f of [.423,.628,.896]){
      box(W*f,3.533,.196,.186,.221,.579,rosa)
      box(W*f,5.279,.369,.129,3.045,.308,crema)
    }
  }
  for(const [a,w] of [[.194,.187],[.523,.164],[.759,.172],[.941,.074]])
    ventana(g,detalle,W*a,5.457,W*w,1.277,cal,'visillo',a>.41&&a<.9?.491:.055,w<.08?2:5)
  for(const [f,numero] of [[.071,'5165'],[.553,'5169'],[.753,'5167']]){
    const x=W*f,garaje=f===.553,b=W*(garaje?.188:.092)
    if(!detalle){
      panel(x,1.596,.072,b,2.779,0xe8e5dc)
      box(x,.219,.148,b+.123,.205,garaje?.361:.581,0x524946)
      if(!garaje)box(x,.354,.103,b+.082,.077,.363,0xcabda9)
    }else{
      g.frame(x,1.678,.116,b,2.591,cal,.064,.099)
      const n=garaje?7:4
      for(let i=0;i<n;i++){
        const a=x+b*((i+.5)/n-.5)
        panel(a,2.846,.124,b/n-.078,.211,hierro)
        for(let j=0;j<5;j++){
          const y=.615+.464*j
          panel(a,y,.101,b/n-.05,.407,0xbdb6a7)
          panel(a,y,.112,b/n-.086,.362,0xe5e2d8)
        }
      }
      g.label(numero,x+.216,2.598,.137,.439,.122,0x715941)
    }
  }
  for(const [a,w] of [[.249,.119],[.906,.15]]){
    ventana(g,detalle,W*a,2.242,W*w,1.472,nogal,'visillo',.071,4)
    if(detalle){
      g.grille(W*a,2.241,.194,W*w,1.448,.273,hierro)
      rejas(g,W*a,2.241,.198,W*w,1.445,hierro)
    }
  }
  if(detalle){
    garabato(g,W*.317,W*.424,1.974,0x335986,.049)
    garabato(g,W*.811,W*.969,1.113,0xa43732,.039)
  }
}

// El zaguán abarca dos plantas. La fila de columnas queda delante
// de la reja, con el vestíbulo y la escalera varios metros más atrás.
function galeriaMyers(g,detalle){
  const {W,box,panel}=g
  const fondo=-4.152, columnata=[.023,.306,.561,.977]
  if(!detalle){
    box(W/2,2.939,-7.119,W,6.302,6.013,0xbda788)
    box(W/2,.126,-2.117,W,.055,4.371,0xc7bba7)
    box(W/2,3.903,-3.315,W,.217,1.978,0xd4c49f)
    for(const x of [.013,.987])box(W*x,3.125,-2.00,W*.026,6.192,3.983,0xc56047)
    for(const x of columnata)box(W*x,3.115,.084,.422,6.17,.574,0xf1ede2)
    for(const y of [.43,3.471])box(W/2,y,-.087,W-.412,.367,.185,0xd3d3cd)
    box(W*.08,.654,.172,.551,1.037,.33,0xe3e0d5)
    for(const x of [.237,.743])box(W*x,1.97,fondo+.279,.287,3.71,.573,0xd57039)
    for(const a of [.056,.307,.587,.798,.909])panel(W*a,2.033,fondo+.084,W*.086,3.638,0x583c30,'malla')
    for(let j=0;j<6;j++)box(.508*W,.242+j*.178,fondo+.998-.232*j,W*.244,.207,1.124,0x817672)
    for(const s of lados)box(.5*W+s*W*.122,.706,fondo+.824,.159,1.064,2.321,0x955848)
    for(let i=0;i<10;i++)for(let j=0;j<5;j++){
      const a=W*(.032+.093*i),b=-.191-.742*j
      const pt=(x,z)=>[a+W*.092*x,.159,b-.731*z]
      g.quad(pt(0,0),pt(1,0),pt(1,1),pt(0,1),(i+j)%2?0x934b3d:0xccc1ab)
    }
  }else{
    for(const f of [.045,.146,.232,.358,.507,.84,.938]){
      box(W*f,1.921,-.091,.053,3.092,.101,cal)
    }
    for(let j=0;j<16;j++)box(W/2,.609+j*.206,-.096,W*.948,.037,.051,cal)
    for(let j=0;j<3;j++)box(W/2,3.89+.139*j,-.167,W*.951,.041,.056,0xbeb8ab)
    for(const f of [.165,.412,.713])for(const d of [-.213,-1.874,-3.623]){
      g.round(W*f,6.106,6.142,d,.115,negro,.112,9)
      box(W*f,6.109,d,.108,.018,.104,0xede6cf)
    }
    panel(W*.08,.824,.344,.272,.261,negro)
    box(W*.193,.171,.256,W*.195,.168,.609,0xb5b4b3)
  }
  for(const f of [.142,.377,.627,.861])ventana(g,detalle,W*f,5.155,W*.209,1.743,negro,'oficina',fondo+.111,3)
}

function edificioMyers(g,detalle){
  const {W,H,panel,box}=g
  const rojo=0xda5036, azul=0x6fa2ca, gris=0x909a99
  const centro=W*.471
  const alto=H-6.132
  galeriaMyers(g,detalle)
  if(!detalle){
    box(W/2,H-alto/2,-4.735,W,alto,10.804,0xeeeae1)
    box(centro,H-alto/2,.681,W*.463,alto,.339,rojo)
    box(centro,H+.078,.527,W*.463,.168,.622,rojo)
    box(W/2,H-.035,-4.662,W+.12,.113,10.871,cal)
    // El segundo cuerpo y el núcleo alto se ven al aproximarse desde Rodríguez.
    box(W*.482,H*.5,-14.633,W*.968,H,6.283,0xe3d9c5)
    box(W*.519,H-.092,-14.133,W*.428,3.058,3.366,0xcbbb9f)
    for(const x of [.036,.931])box(W*x,H*.582,-14.694,W*.129,H*.837,2.344,rojo)
  }else{
    for(let j=1;j<8;j++)panel(centro+W*.463*(j/8-.5),H-alto*.5,.859,.017,alto,0xb8442b)
    for(let j=1;j<13;j++)panel(centro,H-alto*j/13,.858,W*.463,.017,0xba482e)
    for(const [c,d] of [[0x752f26,.877],[azul,.905]])
      g.label('EDIFICIO MYERS',centro-(d-.877)*.862,6.862+(d-.876),d,W*.346,.426,c)
  }
  for(let i=0;i<4;i++){
    const y=8.76+i*2.803
    if(!detalle){
      panel(centro,y,.87,W*.202,1.193,0x512d27)
      panel(centro,y-.069,.882,W*.19,1.007,0x22343c,'espejo')
      box(centro,y+.596,.863,W*.215,.105,.182,0xb9412e)
      for(const s of lados){
        const lateral=s<0?g.plano(0,-10.092,0,.637):g.plano(W,.637,W,-10.092)
        lateral.panel(lateral.W*.5,y,.013,1.158,.169,0x695746)
        box(W*(.5+s*.495),y,-14.731,.093,.275,2.263,0x332c27)
      }
    }else{
      for(const s of lados)panel(centro+s*W*.042,y-.057,.904,.032,.959,negro)
      panel(centro,y+.146,.908,W*.191,.033,negro)
    }
    for(const [a,b] of [[.136,.205],[.833,.244]]){
      const x=W*a,w=W*b
      if(!detalle){
        panel(x,y-.117,.687,w,2.047,0xe9ebe8,i%2?'cortina':'visillo')
        box(x,y-1.227,.702,w+.093,.194,.249,cal)
      }else{
        for(let j=0;j<=7;j++)box(x,y+.803-.253*j,.771,w+.097,.054,.114,gris)
        for(const s of lados)box(x+s*w*.359,y-.089,.744,.036,1.927,.071,acero)
      }
    }
  }
}

function rejaGolden(g,detalle,x,y,b,h,n){
  const {box,panel,line}=g
  if(!detalle){
    panel(x,y,.074,b,h,0x8c8a78,'oficina')
    g.frame(x,y,.165,b,h,negro,.079,.105)
    for(let i=0;i<2*n;i++)box(x+b*((i+.5)/(2*n)-.5),y,.123,.065,h,.072,negro)
  }else{
    for(const f of [-.389,-.293,.31,.391])box(x,y+h*f,.161,b+.149,.059,.059,negro)
    for(let j=0;j<n;j++)for(const s of lados)for(const t of lados){
      const a=x+b*((j+.5)/n-.5)
      line(a+s*b*.191/n,y,a,y+t*.363,.181,.092,negro)
      line(a+s*b*.211/n,y,a,y+t*.391,.189,.018,0xa17b45)
    }
  }
}

// Perfil escalonado de las alas laterales y del mirador central.
// Los montantes azules sobresalen de la porción redondeada de vidrio.
function cristalGolden(g,detalle,profundo,arranque,fin,d,modulos){
  const {W,panel,box}=g
  const h=fin-arranque,y=(fin+arranque)/2
  if(!detalle){
    panel(W/2,y,d-.017,W,h,profundo?0x1f3548:0x355572)
    for(let i=0;i<modulos;i++){
      const cy=arranque+h*(i+.5)/modulos
      panel(W/2,cy,d+.014,W-.022,h/modulos-.047,
        profundo?(i%3===2?0x75849e:0x667585):0xadc2ce,'espejo')
    }
    return
  }
  for(let i=0;i<=modulos;i++)box(W/2,arranque+h*i/modulos,d+.026,W,.046,.068,0x202931)
  for(const a of [0,W])box(a,y,d+.018,.043,h,.05,0x222b31)
  if(W>1.25)for(const a of [.33,.667])panel(W*a,y,d+.022,.042,h,0x222b31)
}

function goldenHouse(g,detalle){
  const {W,H,box,band,panel,plano,label}=g
  const crema=0xf1dfbf,ocre=0xd6b68d,bronce=0xc29c61
  const cx=W*.504
  if(!detalle){
    zocalo(g,.21,negro,'cemento')
    panel(W/2,3.421,.021,W,.921,0x805344,'estuco')
    panel(cx,2.074,.038,W*.269,3.786,0xebd298)
    g.arch(cx,2.643,.168,W*.067,.817,.075,bronce,0x2f2922,24,.106)
    band(4.158,.422,.803,crema)
    band((4.223+H)/2,H-4.214,.449,crema)
    for(const s of lados){
      box(cx+W*s*.354,(H+4.132)/2,.408,W*.291,H-4.127,.63,crema)
      for(const y of [4.322,11.36,14.201,H-.31]){
        box(cx+W*s*.354,y,.666,W*.289,.235,.364,ocre)
        box(cx+W*s*.354,y+.177,.683,W*.298,.193,.439,crema)
      }
    }
    for(const f of [.392,.608])for(let j=0;j<2;j++)box(W*f,2.137+.36*j,.214,.393,.157,.352,crema)
    box(W*.542,4.612,.933,W*.103,.814,.692,crema)
    box(W*.482,H+.582,-4.721,W*.373,1.212,3.248,0x9f6851)
  }
  const perfil=[[.363,.5],[.39,.681],[.428,.85],[.468,.954],[.496,.962],[.496,1.183],[.589,1.183],[.589,.891],[.626,.716],[.655,.502]]
  for(let i=1;i<perfil.length;i++){
    const [a,d1]=perfil[i-1],[b,d2]=perfil[i]
    const paño=plano(W*a,d1,W*b,d2)
    const lamas=i===5||i===6||i===7
    cristalGolden(paño,detalle,!lamas,4.83,11.123,.034,lamas?11:6)
    cristalGolden(paño,detalle,!lamas,11.74,H-.875,.034,lamas?9:5)
    if(!detalle){
      for(const [nivel,h,c] of [[4.391,.858,crema],[11.317,.367,crema],[11.653,.201,ocre],[H-.738,.257,crema],[H-.349,.338,ocre],[H-.084,.152,crema]]){
        paño.band(nivel,h,.139,c,-.048)
        for(const y of [nivel-h/2,nivel+h/2])
          g.quad([W*a,y,.341],[W*a,y,d1],[W*b,y,d2],[W*b,y,.341],c)
      }
    }
  }
  for(const [a,b] of [[.032,.254],[.772,.976]]){
    const lateral=plano(W*a,.753,W*b,.753)
    cristalGolden(lateral,detalle,true,4.782,11.144,.03,7)
    for(const y of [12.628,15.583])ventana(g,detalle,W*(a+b)/2,y,W*(b-a)*.869,1.183,negro,'espejo',.767,3)
  }
  for(const [a,b] of [[.291,.344],[.669,.745]]){
    const paño=plano(W*a,.472,W*b,.472)
    cristalGolden(paño,detalle,false,4.794,11.26,.024,13)
    cristalGolden(paño,detalle,false,11.658,H-.413,.024,11)
    if(!detalle)paño.band(11.387,.33,.299,crema)
  }
  vano(g,detalle,W*.724,W*.102,2.739,0x714330)
  rejaGolden(g,detalle,W*.224,1.578,W*.243,2.746,2)
  rejaGolden(g,detalle,cx,1.438,W*.219,2.559,2)
  rejaGolden(g,detalle,W*.871,2.163,W*.143,1.525,1)
  if(!detalle)return
  const letras='GOLDEN HOUSE'
  for(let i=0;i<letras.length;i++){
    const t=(i+.5)/letras.length-.5,h=.283+1.526*t*t
    const x=cx+W*.251*t
    for(const [d,c] of [[.171,0x745538],[.208,0xf8e2ab]])
      label(letras[i],x+.18-d,3.819-h/2,d,.204,h,c)
  }
  for(const y of [.308,2.97])box(W*.23,y,.161,W*.236,.027,.082,bronce)
}

function chapaGolden(g,detalle){
  const {W,H,panel,band}=g
  const metal=0xc8c5ba
  if(!detalle){
    zocalo(g,.902,0xa87864,'piedra')
    band(3.92,.097,.128,0xc1a689)
    band(H-.121,.151,.086,vino)
  }
  vano(g,detalle,W*.116,1.029,2.728,nogal,'madera',0xbe7a71)
  for(const f of [.377,.777]){
    vano(g,detalle,W*f,W*.227,2.943,metal,'metal',0xf4f3ed)
    if(detalle)panel(W*f,3.047,.141,W*.219,.081,hierro)
  }
  if(detalle){
    for(let i=0;i<3;i++)panel(W*.521,.211+.332*i,.026,.821,.034,0x8b514a)
    panel(W*.372,2.471,.109,.731,.362,0xefeee0)
    g.label('SE ALQUILA',W*.372,2.507,.121,.568,.093,0xa44441)
    garabato(g,W*.554,W*.652,1.365,0x6e5951)
  }
}

// La fachada sobre Potosí de la Federación de Beneméritos del Chaco
// es ciega. Las ventanas miran al chaflán y a la calle León.
function piedraLeonPotosi(g,detalle){
  const {W,H,p,box,band,panel,label}=g
  const potosi=p.calle==='POTOSÍ',color=0xc7b29d,plomo=0x686661
  if(!detalle){
    zocalo(g,1.023,0xa48b71)
    band(H-.174,.249,.371,0xcbbc9b)
    band(H-.043,.129,.437,plomo)
    band(3.645,.047,.059,0xa0917d)
  }
  if(potosi&&!p.ochava){
    if(detalle){
      box(W*.393,H*.49,.132,.128,H*.972,.121,plomo)
      for(const y of [1.164,3.791,5.921])box(W*.393,y,.128,.161,.044,.15,0x493934)
      panel(W*.46,5.068,.017,W*.51,2.597,color,'estuco')
      g.frame(W*.46,5.068,.081,W*.51,2.597,0xb9a188,.039,.065)
      for(let j=0;j<5;j++)panel(W*.277,1.374+.442*j,.026,W*(.414-.071*j),.454,0xab9a88,'cemento')
      garabato(g,W*.551,W*.767,1.334,0x67503e)
    }
    return
  }
  for(const [f,a] of p.ochava?[[.5,.079]]:[[.063,.094],[.296,.084],[.421,.077],[.689,.118],[.877,.074]]){
    const b=p.ochava?W*.492:W*a
    const x=W*f
    ventana(g,detalle,x,2.299,b,1.295,nogal,'visillo',.041,4)
    if(detalle){
      rejas(g,x,2.301,.147,b,1.263,nogal)
      for(let i=-2;i<=2;i++)panel(x,2.299+.197*i,.169,b,.024,nogal)
    }
  }
  for(const [f,a] of p.ochava?[[.5,.531]]:[[.107,.121],[.519,.099],[.716,.114],[.903,.07]]){
    ventana(g,detalle,W*f,5.345,W*a,1.443,nogal,'oficina',.029,3)
    if(detalle)g.frame(W*f,5.345,.138,W*a+.031,1.536,0xd5bd9b,.124,.166)
  }
  if(p.ochava)return
  vano(g,detalle,W*.559,W*.102,2.814,0x623d2f)
  if(!detalle)return
  const x=W*.363
  g.frame(x,5.084,.046,W*.151,2.59,0xac927c,.044,.041)
  for(const [i,t] of ['FEDERACIÓN','DE','BENEMÉRITOS','DEL','CHACO'].entries())
    label(t,x,6.094-.501*i,.058,Math.min(W*.139,t.length*.21),.334,0x6f5e4d)
  panel(W*.723,4.049,.049,W*.118,.756,0xacc1af,'afiches')
  for(const f of [.441,.618,.97])box(W*f,H*.5,.089,.101,H-.156,.138,plomo)
}

export const casasMyers={
  policromiaRodriguez,granateMyers,puertaDoradaPotosi,franjasLeon,
  edificioMyers,goldenHouse,chapaGolden,piedraLeonPotosi,
}
