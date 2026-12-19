import { pabellones, puntoPlaya } from './playaEstacion'
import { cal, garabato, lados } from './potosiNorteCasas'

const hierro=0x393839,teja=0xad342a,ocre=0xc69457,granate=0x702c30
const celeste=0x69a0a7,marco=0xe0dbc8,vidrio=0x3a555a

// La vista desde el tren deja ver caras distintas de las que se ven
// desde Aldana y Ballivián. Se construyen cuatro alzados por edificio.
function caras(g,[x1,z1,x2,z2]){
  const {x,z,u,v}=g.w
  const local=(d,s)=>{
    const [a,b]=puntoPlaya(d,s)
    return [g.W/2-(a-x)*u-(b-z)*v,(a-x)*v-(b-z)*u+(g.p.retiro||0)]
  }
  const a=local(x1,z1),b=local(x2,z1),c=local(x2,z2),d=local(x1,z2)
  return {este:g.plano(...c,...b),oeste:g.plano(...a,...d),norte:g.plano(...b,...a),sur:g.plano(...d,...c)}
}

function cabina({este,norte,sur,oeste},detalle){
  const {W,box}=este,f=norte.W,naranja=0xdf7246
  if(!detalle){
    box(W/2,1.304,-f/2,W,2.436,f,naranja)
    box(W/2,.313,-f/2,W+.052,.414,f+.052,0xb85535)
    box(W/2,2.53,-f/2,W+.271,.213,f+.315,0xae4937)
    box(W/2,2.704,-f/2,W+.342,.136,f+.361,0xeeb054)
    box(W/2,2.785,-f/2,W+.245,.033,f+.311,0x987d6a)
    sur.panel(f*.388,1.274,.05,1.021,2.181,0x483e38,'metal')
    sur.frame(f*.388,1.274,.089,1.021,2.181,0xa8422d)
    oeste.panel(W*.483,1.931,.023,1.345,.42,vidrio)
  }
  for(const g of [este,norte]){
    const n=g===este?3:4,w=g===este?1.77:2.33,x=g.W/2
    if(!detalle){
      g.panel(x,1.589,.021,w,1.226,g===este?vidrio:celeste)
      g.frame(x,1.589,.09,w,1.226,0x763a2e,.082,.126)
      g.box(x,.921,.104,w+.28,.109,.329,0x897264)
      continue
    }
    for(let i=0;i<n;i++){
      g.panel(x-w/2+(i+.5)*w/n,1.574,.045,w/n-.037,1.141,g===este?0x9bd1d7:0xb9e7ed,'espejo')
      if(i)g.box(x-w/2+i*w/n,1.569,.059,.037,1.223,.062,hierro)
    }
    g.box(x,1.85,.063,w,.044,.084,hierro)
    if(g===norte)g.box(x,1.037,.104,w,.157,.233,0x3399a0)
  }
  if(detalle)sur.box(f*.489,1.158,.096,.058,.149,.111,ocre)
}

// Dos depósitos estriados sobre un emparrillado, visibles por encima de
// los cuatro huecos de ventilación. El techo queda libre a ambos lados.
function tanques(g,detalle){
  const {box,round}=g
  const tubo=0xaca494,gris=0x282831
  if(!detalle){
    for(const x of [.547,3.679])for(const d of [-1.574,-3.398]){
      box(x,4.922,d,.214,1.506,.236,0xd6b994)
      box(x,4.258,d,.336,.207,.364,teja)
    }
    box(2.116,5.662,-2.47,3.767,.167,2.41,0x9b633d)
    for(const d of [-1.394,-3.535])box(2.111,5.543,d,3.541,.187,.13,0x7e4431)
    for(const x of [1.193,3.002]){
      round(x,5.744,6.756,-2.474,.714,gris,.704,16)
      round(x,6.756,6.995,-2.474,.704,0x36373c,.391,16)
      round(x,6.995,7.054,-2.474,.391,hierro,.358,16)
      round(x,7.054,7.059,-2.474,.358,hierro,.002,16)
    }
    return
  }
  for(const x of [1.193,3.002]){
    for(const h of [5.79,6.183,6.619])round(x,h,h+.055,-2.474,.727,0x484649,.727,16)
    round(x,7.059,7.14,-2.474,.301,gris)
    round(x,7.14,7.146,-2.474,.301,0x49474a,.001)
    box(x,5.957,-1.565,.057,.065,.485,tubo)
  }
  box(2.09,5.947,-1.349,1.844,.054,.085,tubo)
  box(2.089,4.991,-1.286,.064,1.936,.066,tubo)
  box(2.089,4.786,-1.29,.163,.066,.122,0x5f807f)
  for(let i=0;i<11;i++)box(.436+i*.338,5.766,-2.471,.306,.055,2.34,0xb6814b)
}

function baño({este,norte,sur,oeste},detalle){
  const {W,box}=este,f=norte.W
  const crema=0xe4d6bc,piedra=[0x9b9688,0x76746d,0x948d7f,0x938376,0xa09485]
  if(!detalle){
    box(W/2,1.99,-f/2,W,3.791,f,crema)
    box(W/2,3.891,-f/2,W+.944,.107,f+1.068,0xb68350)
    box(W/2,4.032,-f/2,W+1.049,.208,f+1.156,teja)
    box(W/2,4.146,-f/2,W+1.075,.051,f+1.174,0x89342e)
    for(let j=0;j<10;j++)box(.29+j*.899,3.768,-f/2,.111,.178,f+.941,marco)
    for(const x of [.117,W-.129])este.round(x,.194,3.973,.13,.087,0x964436)
  }
  tanques(este,detalle)
  for(const g of [este,norte,sur,oeste]){
    const w=g.W
    if(!detalle){
      g.band(2.862,.156,.054,teja)
      g.band(.549,.827,.061,0x8b3930)
      g.panel(w/2,1.821,.009,w,1.833,crema,'estuco')
      for(const x of [.105,w-.105])g.box(x,2.079,.023,.18,3.383,.109,0xdec6a8)
    }else{
      for(let j=0;j<3;j++){
        let x=0
        while(x<w-.02){
          const b=Math.min(w-x,!x&&j%2?.265:.394+.362*g.r())
          if(b>.07)g.panel(x+b/2,.297+j*.251,.076,b-.026,.223,piedra[Math.floor(g.r()*piedra.length)],'cemento')
          x+=b
        }
      }
    }
    const n=g===este||g===oeste?4:2
    const b=w/n-.287
    for(let i=0;i<n;i++){
      const x=w*(i+.5)/n
      if(!detalle){
        g.panel(x,3.348,.014,b,.621,0x353839)
        g.frame(x,3.348,.103,b,.621,marco,.052,.099)
      }else{
        g.grille(x,3.348,.074,b,.616,.264,0x808580)
        g.box(x,3.348,.082,.041,.616,.054,hierro)
      }
    }
  }
  if(!detalle){
    sur.panel(f/2,1.455,.118,4.324,2.57,0x453834)
    for(const x of [.207,f/2,f-.207])sur.box(x,1.557,.237,.282,2.777,.541,crema)
    sur.box(f/2,.171,.463,f,.093,.944,0xa99a7e)
    for(const x of [1.382,3.671]){
      sur.panel(x,1.479,.143,1.676,2.48,0x406188,'cortina')
      sur.panel(x,2.401,.188,1.623,.451,0x215096)
    }
    return
  }
  for(const [x,t] of [[1.382,'SEÑORAS'],[3.671,'SEÑORES']])sur.label(t,x,2.403,.207,1.446,.203,cal)
  for(const [x,h,b] of [[1.871,2.14,2.738],[4.649,1.64,1.861],[6.743,1.856,2.138]])
    este.panel(x,h,.026,b,.873,0xf0dfbf,'cemento')
  garabato(este,.49,1.999,1.295,0x47454a,.044)
  garabato(este,4.431,6.291,1.669,0x455068,.047)
  garabato(este,6.173,8.127,1.13,0x9b4436,.05)
  garabato(norte,1.448,4.427,1.441,0x604c4d,.041)
}

// Quiosco de ladrillo en la punta de Aldana. El cobertizo avanza sobre
// el mostrador entre dos cartelas triangulares de hormigón.
function cambio({norte,este,oeste,sur},detalle){
  const {W,box,panel,label}=norte,f=este.W
  const ladrillo=0xd69d83,hormigon=0xafa89a
  if(!detalle){
    box(W/2,1.432,-f/2,W,2.637,f,0xb57055)
    box(W/2,3.379,-1.963,W+.491,.14,5.85,0x85776b,-.276)
    box(W/2,2.602,.818,W+.515,.127,.118,0x807567)
    for(const x of [.217,W-.217]){
      box(x,1.401,.077,.354,2.528,.382,hormigon)
      for(const q of [x-.178,x+.178])
        norte.quad([q,1.39,.258],[q,2.415,.821],[q,2.574,.821],[q,2.701,.258],hormigon)
      norte.quad([x-.178,1.39,.258],[x+.178,1.39,.258],[x+.178,2.415,.821],[x-.178,2.415,.821],0x8d877e)
      box(x,2.54,.481,.356,.122,.689,hormigon)
    }
    panel(1.842,1.799,.042,2.773,1.296,0x302e2b)
    panel(1.781,.652,.047,2.686,.965,ladrillo,'ladrillo')
    box(1.842,1.148,.178,2.876,.089,.422,hormigon)
    box(3.319,1.441,.123,.164,2.52,.273,hormigon)
    panel(3.977,1.374,.019,1.069,2.304,0x874133,'metal')
    norte.frame(3.977,1.374,.112,1.069,2.304,0x683a2b)
    sur.panel(W/2,2.093,.019,W,3.934,ladrillo,'ladrillo')
    for(const g of [este,oeste]){
      const frente=g===este?f:0,atras=f-frente
      g.panel(f/2,1.443,.014,f,2.544,ladrillo,'ladrillo')
      g.quad([frente,2.699,.015],[atras,2.699,.015],[atras,4.064,.015],[frente,2.733,.015],0xa95f45)
      for(const t of [0,1,2,3]){
        const x=frente+(atras-frente)*(.113+t*.256),h=2.994+.364*t
        g.box(x,h/2+.072,.072,.239,h,.219,0xae6043)
      }
      g.panel(f*.478,1.593,.197,1.822,1.401,0x82513b)
      g.frame(f*.478,1.593,.252,1.822,1.401,hormigon,.1,.246)
    }
    return
  }
  for(let j=0;j<25;j++)box(-.147+j*.218,3.458,-1.967,.031,.038,5.853,0xb2a490,-.276)
  for(const y of [1.562,1.871,2.162])box(1.828,y,.115,2.832,.033,.052,0x874b38)
  for(let i=0;i<8;i++)box(3.498+.136*i,1.351,.081,.036,2.232,.058,0x743225)
  label('COMPRA',1.167,2.298,.071,1.144,.194,0xef4438)
  label('VENTA',2.468,2.298,.071,1.05,.194,0xf65843)
  label('DÓLARES',1.842,2.028,.071,1.674,.209,cal)
  label('EUROS',1.842,1.721,.071,1.477,.217,0x89d0a2)
  label('SOLES',1.842,1.415,.071,1.291,.207,cal)
  garabato(este,.261,1.535,.437,0x513e3c,.207)
}

// Letrero de bienvenida de la oficina. Sobre un cielo con perfiles de
// montaña, una lámpara minera y el rostro de una máscara de la diablada.
function bienvenida(g,detalle){
  const {W,box,panel,quad,line,ring,label}=g
  const x=W/2,oro=0xffcc40
  if(!detalle){
    box(x,4.301,.134,W+.075,2.442,.212,0x69282e)
    panel(x,4.286,.252,W-.132,2.278,0x89afc7)
    box(x,5.572,.138,W+.203,.116,.328,granate)
    for(const a of [x-2.22,x+2.22])box(a,5.63,.397,.058,.072,.596,hierro)
    box(x,5.641,.493,.099,.084,.788,hierro)
    box(x,5.614,.85,.429,.182,.197,hierro)
    return
  }
  for(const [i,tono] of [0x6a514c,0xeea142,0xb74128,0x257459].entries()){
    const h=4.637-i*.141
    const d=.261+i*.002
    for(const s of lados)quad([x,3.681-i*.132,d],[x+s*3.241,h-.18,d],
      [x+s*3.241,h,d],[x,3.879-i*.132,d],tono)
  }
  // Casco y lámpara de carburo en el centro del cartel.
  g.arch(x,4.426,.281,.523,.516,.085,0xb39d72,0xe9d088,14,.013)
  ring(x,4.707,.286,.136,.136,.082,hierro)
  ring(x,4.707,.291,0,0,.129,cal)
  panel(x,4.407,.296,1.418,.12,0xebcc78)
  const a=x+2.509
  ring(a,4.01,.304,0,0,.592,0xb63c2c,16)
  for(const t of lados){
    line(a+t*.221,4.258,a+t*.543,4.579,.311,.162,oro)
    line(a+t*.543,4.579,a+t*.338,4.736,.316,.079,0xf1d388)
    ring(a+t*.229,4.112,.325,0,0,.217,oro)
    ring(a+t*.229,4.114,.331,0,0,.135,hierro)
    ring(a+t*.273,4.148,.336,0,0,.046,cal)
    line(a+t*.091,3.941,a+t*.445,3.754,.336,.064,0xf7d380)
  }
  for(let i=-2;i<=2;i++)panel(a+i*.101,3.683,.344,.072,.119,cal)
  // Pollera, trenzas y sombrero en el lado izquierdo.
  const b=x-2.493
  for(const t of lados){
    line(b+.072*t,3.736,b+.146*t,3.371,.28,.088,0x723d30)
    line(b+.138*t,4.114,b+.369*t,4.033,.303,.103,0x266985)
    line(b+.369*t,4.033,b+.516*t,4.295,.304,.075,0xd99d6d)
    line(b+.138*t,4.314,b+.247*t,4.009,.313,.072,0x482d2c)
  }
  ring(b,4.36,.31,0,0,.162,0xd8a775)
  ring(b,4.554,.314,0,0,.153,0x5e4036)
  line(b-.295,4.443,b+.252,4.542,.321,.089,0x754238)
  panel(b,3.983,.312,.366,.396,0x237399)
  for(const [i,color] of [0x265579,0xc78c32,0x3a7cab,0xe5b95a].entries()){
    const w=.597-.049*i,h=3.539+i*.08,d=.315+i*.003
    quad([b-w,h,d],[b+w,h+.055,d],[b+.137,3.924,d],[b-.134,3.924,d],color)
  }
  for(const [word,a] of [['BIENVENIDOS A',x-1.746],['WELCOME TO',x+1.721]]){
    label(word,a+.019,5.042,.353,2.668,.283,0x7a2024)
    label(word,a,5.071,.363,2.668,.255,cal)
  }
  panel(x,3.812,.352,3.795,.984,granate)
  label('ORURO',x+.054,3.788,.361,3.531,.716,0x441a21)
  label('ORURO',x,3.836,.371,3.531,.684,oro)
}

function oficina({este,norte,sur,oeste},detalle){
  const {W,box}=este,f=sur.W
  if(!detalle){
    box(W/2,1.529,-f/2,W,2.826,f,0xa16b50)
    box(W/2,.339,-f/2,W+.066,.398,f+.054,granate)
    box(W/2,2.912,-f/2,W+.318,.228,f+.326,granate)
    box(W/2,3.046,-f/2,W+.395,.094,f+.398,0xb5a994)
    for(const a of [.297,2.345,4.382,W-.298])box(a,4.237,-.914,.132,.151,3.078,hierro,.893)
    for(const h of [3.138,4.296,5.427])box(W/2,h,-.038,W,.086,.144,hierro)
    for(const g of [sur,norte]){
      g.panel(f/2,1.691,.023,f-.109,2.224,0xb2866d,'madera')
      g.box(f/2,4.219,.066,f+.166,2.376,.133,granate)
      g.panel(f/2,4.219,.145,f-.018,2.233,0x698ea3)
      for(let j=0;j<4;j++){
        const a=j*1.216+.084,h=3.899+.492*(j%2)
        g.quad([a,3.162,.165],[a+1.396,3.162,.165],[a+1.159,h,.165],[a+.734,h+.167,.165],0x8e6348)
      }
    }
  }else for(const g of [sur,norte]){
    g.label('ORURO',f/2,4.832,.178,3.518,.563,cal)
    for(let j=0;j<16;j++)g.box(.127+j*.33,1.641,.063,.052,2.233,.072,0x714637)
  }
  for(const g of [este,oeste]){
    const b=(W-.223)/4
    for(let i=0;i<4;i++){
      const a=.111+(i+.5)*b
      if(!detalle){
        g.panel(a,1.633,.052,b-.061,2.287,i===1?0xb7d3e2:0x9fbec6,i%2?'espejo':'oficina')
        g.frame(a,1.633,.107,b-.061,2.287,marco,.062,.098)
        if(i===1)g.box(a,.403,.079,b-.035,.403,.134,marco)
        continue
      }
      g.box(a,2.354,.113,b,.053,.054,marco)
      if(i===1){
        g.box(a-b*.383,1.437,.156,.044,.479,.071,0x868576)
        g.panel(a,1.697,.114,.46,.31,cal,'afiches')
      }else for(let j=0;j<7;j++){
        const h=.57+(j+i)%3*.148
        g.panel(a+(j-3)*b*.129,2.289-h/2,.082,.073,h,0xb7aa95)
      }
    }
  }
  bienvenida(este,detalle)
}

export function pabellonesPlaya(g,detalle){
  cambio(caras(g,pabellones.cambio),detalle)
  oficina(caras(g,pabellones.oficina),detalle)
  baño(caras(g,pabellones.servicios),detalle)
  cabina(caras(g,pabellones.caseta),detalle)
}
