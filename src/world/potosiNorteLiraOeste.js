import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, garabato, vano, zocalo } from './potosiNorteCasas'
import { corazon } from './potosiNorteOrtu'

const tiza=0xe4ddd0, madera=0x583927, moldura=0xece4d2

// Bordes irregulares de los revoques desprendidos. En algunos tramos
// se distingue la junta del adobe en el interior de las lagunas.
export function desconchon(g,x,y,b,h,d,c,juntas=false){
  const n=Math.ceil(h/.13)
  let a=x-b*.21, u=x+b*.21
  for(let j=1;j<=n;j++){
    const r=Math.sin(j/n*Math.PI)*.35+.15
    const l=x-b*(r+.122*g.r()),v=x+b*(r+.189*g.r())
    const t=y+h*j/n
    g.quad([a,t-h/n,d],[u,t-h/n,d],[v,t,d],[l,t,d],c)
    if(juntas&&j%2){
      g.line(l,t,v,t+.009,d+.005,.022,0x8c7159)
      for(let e=l+.191+g.r()*.388;e<v-.173;e+=.489)g.line(e,t,e,t-h/n,d+.006,.019,0x8c7159)
    }
    a=l
    u=v
  }
}

export function muroViejoLira(g,detalle){
  const {W,H,band,p,box}=g
  if(!detalle){
    zocalo(g,1.031,0xa79378)
    band(H-.062,.125,.236,p.ochava?0x8d483b:0x745c47)
    return
  }
  const baja=H<3.87
  if(p.ochava){
    desconchon(g,W*.829,1.127,W*.272,1.217,.037,0x9e8873)
    garabato(g,W*.119,W*.754,1.511,0x655349,.044)
    g.line(.297,2.481,W*.847,2.171,.031,.012,0x857462)
    return
  }
  desconchon(g,W*.516,1.141,W*.689,baja?.689:2.514,.037,baja?0xac9781:0xb8977e,!baja)
  desconchon(g,W*.071,1.217,W*.116,H-2.058,.044,0x9d795e,true)
  for(let j=0;j<3;j++)g.line(.198,.871+j*.089,W-.123,1.091+j*.093,.042,.019,0x96866b)
  if(!baja)box(W-.167,2.113,.121,.067,3.932,.072,0x907865)
  else garabato(g,W*.147,W*.697,1.314,0x877969,.051)
}

// La alera larga mira a Lira desde el edificio que llega a Sargento.
// El último faldón aumenta de altura justo antes de la ochava de Potosí.
function dedicatoriasLira(g,detalle){
  const {W,H,box,panel,band,p,quad}=g
  const sube=H>5&&!p.ochava, y=sube?4.195:H
  const largo=W>21
  if(!detalle){
    band(.511,.843,.025,0x7b9397)
    const n=Math.ceil(W/4.583)
    for(let j=0;j<n;j++)panel((j+.5)*W/n,.397,.027,W/n,.531,0x8c9b95,'cemento')
    quad([0,y,.398],[W,H,.398],[W,H+.599,-5.774],[0,y+.599,-5.774],0x9a9181)
    g.line(0,y,W,H,.418,.11,0x785b47)
    if(sube){
      quad([0,y,.004],[W,y,.004],[W,H,.004],[0,y,.004],p.color)
      box(W/2,2.098,-2.818,W,y,5.613,p.color)
      g.plano(W,0,W,-5.774).quad([0,.129,0],[0,H,0],[5.774,H+.599,0],[5.774,.149,0],p.color)
    }
    if(largo){
      for(const [f,h,c] of [[.176,1.847,0x504839],[.559,1.209,0x6c594a],[.693,1.395,0xa19377]]){
        g.round(f*W,H+.115,H+h,-1.389,.133,c,.136,8)
        g.round(f*W,H+h,H+h+.211,-1.389,.254,c,.032,8)
      }
      g.round(W*.442,H+.086,H+.703,-2.812,.565,0xb5afa1,.491,12)
      box(W*.47,H+.363,-2.105,W*.191,.369,1.351,0x716655)
    }
  }else{
    for(let x=.313;x<W;x+=1.041)box(x,y+(H-y)*x/W-.117,.116,.096,.177,.406,0x8c7359)
    const negro=0x55473f,verde=0x496c5d,azul=0x417579,rojo=0xac4237
    if(p.ochava){
      for(let j=0;j<4;j++)garabato(g,.147,W-.339,.98+j*.299,negro,.046)
    }else if(sube){
      garabato(g,.274,W*.36,1.243,negro,.036)
      for(const [j,forma] of ['O','R','U','R','O'].entries()){
        const x=W*(.422+j*.113),base=1.942+g.r()*.276
        g.label(forma,x,base,.049,.872,1.147,azul)
        g.label(forma,x+.008,base,.057,.805,1.073,p.color)
      }
    }else if(largo){
      for(const [a,b,h,c] of [[.011,.116,1.293,verde],[.145,.178,1.67,negro],[.192,.327,1.433,azul],[.262,.381,1.864,verde],[.379,.429,1.27,negro],[.507,.564,1.097,rojo],[.643,.741,1.721,negro],[.704,.81,1.264,negro],[.844,.926,1.461,verde],[.942,.978,1.209,azul]]){
        garabato(g,W*a,W*b,h,c,.043)
      }
      const x=W*.601
      corazon(g,x,1.933,.856,.047,negro)
      corazon(g,x,1.935,.799,.049,rojo)
      g.label('TE AMO',W*.508,1.915,.044,1.823,.602,rojo)
      g.label('ORURO',x,1.957,.047,1.316,.313,rojo)
      g.ring(W*.447,1.639,.036,.493,.444,.027,verde)
      for(const s of lados)g.ring(W*.447+s*.157,1.737,.041,.024,.055,.021,verde)
      g.line(W*.447-.214,1.561,W*.447+.203,1.445,.044,.026,verde)
      corazon(g,W*.12,1.745,.641,.045,azul)
      corazon(g,W*.814,1.612,.418,.047,negro)
    }
  }
}

function listonesLira(g,detalle){
  const {W,H,box,panel,band}=g
  const gris=0xa09785,base=3.027
  if(!detalle){
    band(.347,.569,.041,0x948a7c)
    band(H-.181,.446,.141,gris)
    band(H-.939,.131,.147,gris)
    for(let j=0;j<7;j++)box(W*j/6,H-.627,.084,.123,.472,.116,gris)
  }
  for(const [a,b] of [[0,.035],[.271,.336],[.41,.498],[.636,.795],[.934,1]]){
    const w=(b-a)*W,u=(a+b)*W/2
    if(!detalle){
      panel(u,base/2+.288,.048,w,base-.568,0x918777,'estuco')
      box(u,H/2+1.017,.051,w,H-base-1.002,.093,gris)
    }else{
      const n=Math.max(1,Math.round(w/.172))
      for(let i=0;i<=n;i++)box(a*W+i*w/n,base+(H-1-base)/2,.098,.021,H-1-base,.035,0xcac1ac)
    }
  }
  for(const f of [.565,.864]){
    ventana(g,detalle,W*f,2.352,W*.119,1.209,0xdacebb,'oficina',.044,3)
    if(detalle)for(let j=0;j<10;j++)box(W*f,1.794+j*.126,.176,W*.127,.024,.032,hierro)
  }
  vano(g,detalle,W*.154,W*.212,2.739,0x8c8472,'cochera',0xfff7df)
  const puerta=W*.373,ancho=W*.064
  vano(g,detalle,puerta,ancho,2.742,0xddcfbb,null,0xded7c8)
  if(detalle){
    panel(puerta,2.719,.073,ancho,.36,0x575447)
    for(const s of lados){
      const x=puerta+ancho*.226*s
      g.line(x,2.566,puerta,2.858,.104,.026,hierro)
      box(x,2.709,.097,.023,.349,.032,hierro)
      for(let j=0;j<5;j++){
        const y=.423+j*.456
        panel(x,y,.074,ancho*.339,.362,0xaeaca2)
        panel(x,y,.085,ancho*.289,.292,cal)
      }
    }
    box(puerta-ancho*.419,1.174,.149,.039,.211,.109,nogal)
  }
  if(detalle){
    g.ring(W*.372,3.31,.073,.022,.011,.091,hierro,10)
    g.label('489',W*.372,3.334,.082,.178,.077,cal)
    panel(W*.294,1.065,.121,.285,.461,0x745d45)
  }
}

function lucarnasLira(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    band(.349,.484,.027,0xb4a28a)
    band(H-.045,.104,.297,0xb1a087)
    band(H-.788,.101,.287,0xb6a286)
    for(let j=0;j<5;j++)box(.057+(W-.114)*j/4,H-.411,.071,.148,.703,.134,0xd4c4ac)
  }else{
    desconchon(g,W*.721,.192,.943,2.741,.034,0xbeb3a0)
    desconchon(g,W*.894,.09,1.194,1.19,.037,0xa99985)
    desconchon(g,W*.559,H-.713,.154,.435,.048,0x956246,true)
    panel(W*.283,2.71,.093,.391,.166,hierro)
    g.label('446',W*.283,2.717,.097,.333,.117,tiza)
    for(const x of [.09,.527]){
      panel(W*x,x===.09?2.04:.693,.048,.351,.503,0xbbae98)
      g.frame(W*x,x===.09?2.04:.693,.113,.336,.47,0x716652,.038,.079)
    }
    box(W*.087,3.891,.076,.019,3.084,.021,0x9c8b74)
  }
  vano(g,detalle,W*.283,W*.307,2.642,0x874739,'cortinaMetal',0x985243)
}

function juntasLira(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    zocalo(g,1.125,0x9a785b)
    for(const y of [1.993,3.559,4.867,5.961,H-.058])band(y,.043,.047,cal)
    band(H-.051,.079,.186,cal)
    panel(W*.74,1.539,.053,W*.312,2.713,0x6b4234,'estuco')
  }else{
    for(let j=0;j<4;j++){
      const y=.146+j*.277
      panel(W/2,y,.026,W,.038,cal)
      for(let x=.198+.229*(j%2);x<W;x+=.508)panel(x,y+.139,.029,.039,.281,cal)
    }
    for(const x of [.586,.711,.834,.897])box(x*W,1.512,.081,.037,2.749,.061,cal)
    for(const y of [.178,1.97,2.856])box(W*.741,y,.083,W*.313,.043,.048,cal)
    box(W*.781,1.423,.084,W*.113,.039,.046,cal)
    for(const [f,y] of [[.511,2.132],[.522,.745]]){
      panel(f*W,y,.056,.264,.348,0xc1afa1)
      g.frame(f*W,y,.096,.267,.349,0x645344,.037,.063)
    }
    garabato(g,.214,1.513,1.553,0x523c37)
  }
  for(const f of [.268,.701]){
    ventana(g,detalle,W*f,4.793,1.568,1.176,cal,'cortina',.074,3)
    if(detalle)for(let j=0;j<7;j++)box(W*f,4.319+j*.163,.225,1.568,.024,.029,hierro)
  }
  vano(g,detalle,W*.279,1.137,2.686,nogal,'madera',0xc7a18c)
}

function ochavantadaLira(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    zocalo(g,.661,0x796855)
    band(6.93,H-3.511,.623,g.p.color)
    box(W*.762,6.973,.657,W*.446,6.994,.248,0xd8a065)
    band(H-.102,.147,.891,0xd4c4a8)
    for(const f of [.487,.962])box(W*f,3.464,.386,.133,.17,.873,0xcdb490)
    panel(W*.791,1.583,.052,W*.254,2.938,0xa8774b,'estuco')
    panel(W*.791,2.908,.057,W*.241,.317,0x554330)
  }else{
    for(let j=0;j<5;j++){
      const x=W*(.693+j*.049)
      for(const s of lados)for(let k=0;k<10;k++)g.line(x,2.677-k*.256,x+.259*s,2.363-k*.256,.077,.021,0x775639)
    }
    for(let i=0;i<11;i++)box(W*(.669+i*.024),2.901,.081,.031,.339,.052,0xb4834a)
    box(W*.791,2.913,.086,W*.25,.035,.051,0xc19159)
    box(W*.513,5.467,.817,.043,3.943,.053,0xa47949)
    garabato(g,.134*W,.242*W,.961,0x885f47)
  }
  vano(g,detalle,W*.216,1.163,2.829,0x6a402b,'madera',0xcdaf8d)
  ventana(g,detalle,W*.457,2.08,1.51,1.543,0x815539,'visillo',.059,3)
  if(detalle)rejas(g,W*.457,2.094,.183,1.548,1.551,hierro)
  for(const y of [5.483,8.716])for(const f of [.253,.717]){
    const d=f<.5?.671:.828
    ventana(g,detalle,W*f,y,W*.314,1.827,madera,y<6?'cortina':'visillo',d,4)
    if(!detalle)box(W*f,y-.981,d+.114,W*.349,.117,.212,moldura)
  }
}

const piezas=[0xb66853,0xc99068,0x374b58,0x829994,0xe4ceb5,0x927163,0xd5b57e]
function mosaico(g,y,n,d,detalle){
  const b=g.W/Math.ceil(g.W/.186)
  for(let j=0;j<n;j++){
    if(!detalle)g.panel(g.W/2,y+j*.162,d,g.W,.164,0xc4a381)
    else for(let i=0;i<Math.round(g.W/b);i++)g.panel((i+.5)*b,y+j*.162,d+.006,b,.162,piezas[Math.floor(g.r()*piezas.length)])
  }
}

function estrella(g,x,y,d){
  for(let j=0;j<6;j++){
    const alpha=j*Math.PI/3, p=(t,r)=>[x+.759*r*Math.sin(t),y+.72*r*Math.cos(t),d]
    g.quad(p(0,0),p(alpha-.524,.218),p(alpha,.386),p(alpha+.524,.218),piezas[(j+2)%6])
    g.line(x,y,...p(alpha,.386).slice(0,2),d+.011,.012,0x865c49)
  }
}

function miradorEstrella(g,detalle,a,b,d,centro){
  const {box,quad}=g
  const trim=.341
  const caras=[[a,.318,a+trim,d],[a+trim,d,b-trim,d],[b-trim,d,b,.318]]
  const y0=centro?3.883:3.643, y1=centro?7.296:10.439
  const fuste=0xcdba9d
  for(const [u,q,v,s] of caras){
    const f=g.plano(u,q,v,s),w=f.W
    if(!detalle)f.panel(w/2,(y0+y1)*.5,.008,w,y1-y0,fuste,'estuco')
    const n=centro?1:3
    mosaico(f,y0+.106,n,.025,detalle)
    mosaico(f,6.868,3,.026,detalle)
    for(const y of centro?[5.603]:[5.603,8.712]){
      const h=y<6?1.852:1.796
      if(!detalle){
        f.panel(w/2,y,.044,w,h,0xd7c7b4,'cortina')
        for(const t of lados)f.box(w/2,y+t*h*.5,.095,w+.048,.074,.132,madera)
      }else{
        for(const dy of [-.143,.293])f.box(w/2,y+h*dy,.091,w,.044,.083,madera)
        const hojas=Math.max(1,Math.round(w/.481))
        for(let j=0;j<=hojas;j++)f.box(w*j/hojas,y,.103,.039,h,.069,madera)
      }
    }
    if(!detalle)for(const h of [y0,y1])quad([u,h,q],[v,h,s],[v,h,0],[u,h,0],fuste)
  }
  if(centro){
    if(detalle){
      for(const s of lados)estrella(g,(a+b)/2+.639*s,4.376,d+.038)
      g.railing((a+b)/2,7.226,d-.139,b-a-.532,.818,0x49362a,true)
    }else box((a+b)/2,10.412,d*.457,b-a,.274,d*.981,fuste)
    for(const s of lados)ventana(g,detalle,(a+b)/2+s*.716,8.308,.869,2.006,nogal,'madera',.332,1)
  }
}

function estrellaLira(g,detalle){
  const {W,H,box,panel,band,label}=g
  const crema=0xcfb89d
  if(!detalle){
    band(7.011,H-3.487,.291,crema)
    band(H-.143,.257,.697,crema)
    for(const f of [.113,.195,.278]){
      panel(W*f,1.753,.053,W*.077,3.168,0x765339,'metal')
      panel(W*f,1.66,.068,W*.052,2.318,0x41372c)
    }
    panel(W*.727,1.807,.066,W*.318,3.219,0x675044,'cortinaMetal')
    box(W*.095,3.788,1.504,.143,2.117,1.251,0x737c77)
    for(const [y,h,c] of [[4.641,.492,cal],[4.321,.151,0x348459],[3.935,.632,0x293f3c],[3.212,.958,cal]])box(W*.095,y,1.507,.163,h,1.179,c)
  }else{
    for(const f of [.113,.195,.278]){
      const x=W*f
      for(let j=0;j<4;j++){
        const y=.658+j*.537
        g.ring(x,y,.081,.114,.235,.024,0xb89a59,9)
        for(const s of lados)g.ring(x+s*.142,y+.217,.088,.057,.07,.014,0xc6a763,8)
      }
    }
    for(let i=0;i<=3;i++)box(W*(.567+.107*i),1.795,.098,.051,3.212,.059,0x524239)
    for(const j of [0,1,2,3])label('4706'[j],W*.678+j*.098,3.218-.049*j,.129,.089,.174,tiza)
    for(const f of [.398,.461]){
      g.frame(f*W,2.534,.149,.307,.324,0x827c73,.042,.105)
      panel(f*W,2.534,.087,.308,.332,0xa7967a)
      panel(f*W,2.556,.096,.216,.113,hierro)
    }
    for(const y of [3.467,4.727])box(W*.095,y,.474,.056,.061,.966,hierro)
    for(const s of lados){
      const x=W*.095+s*.088
      const f=g.plano(x,1.504+.576*s,x,1.504-.576*s)
      f.label('DENTAL',.429,4.71,.008,.721,.157,0x233c33)
      f.label('CENTER',.429,4.532,.008,.677,.138,0x3d7851)
      f.ring(.963,4.615,.009,.129,.133,.022,0x415143,12)
      for(let j=0;j<3;j++)f.ring(.874+.088*j,4.621,.024,0,0,.033,0x415143,8)
      f.ring(.575,3.426,.009,.134,.263,.207,cal,14)
      for(let j=0;j<3;j++){
        const a=.392+j*.183
        f.frame(a,3.316,.025,.098,.146,0x415143,.035,.014)
        f.panel(a,3.316,.019,.098,.147,0x74847e)
      }
      f.panel(.571,3.309,.035,.996,.037,0x3d4040)
      for(let j=0;j<3;j++)f.panel(.575,2.827+j*.057,.01,.724+.057*j,.027,0x79887d)
    }
  }
  mosaico(g,.211,3,.03,detalle)
  mosaico(g,3.604,3,.352,detalle)
  miradorEstrella(g,detalle,W*.034,W*.291,.871,false)
  miradorEstrella(g,detalle,W*.313,W*.66,.938,true)
  miradorEstrella(g,detalle,W*.681,W*.956,.847,false)
}
export const liraOeste={dedicatoriasLira,listonesLira,lucarnasLira,juntasLira,ochavantadaLira,estrellaLira,muroViejoLira}
