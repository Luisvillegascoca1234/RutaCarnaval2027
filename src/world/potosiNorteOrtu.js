import { ventana } from './carpinteria'
import { rotonda } from './esquinaCircular'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, garabato, vano, zocalo, cipres } from './potosiNorteCasas'

// Las esquinas del pasaje con Sotomayor tienen sólo una reja sobre un
// antepecho bajo de piedra. La casa está retirada hacia el jardín.
function verjaSotomayorOrtu(g,detalle){
  const {losa,paño,pasos}=rotonda(g)
  if(!detalle){
    losa(.1,.803,.016,0x937e64)
    losa(.903,.098,.088,0xc5b99e)
    losa(1.876,.046,.052,0x63483a)
  }
  for(let i=0;i<pasos;i++){
    const p=paño(i,.023)
    if(!detalle)p.panel(p.W/2,.496,.019,p.W,.784,0xbfb4a6,'piedra')
    else p.box(p.W/2,1.391,0,.028,.976,.031,0x533b33)
  }
}

export function corazon(g,x,y,b,d,c){
  const punto=i=>{
    const t=i*Math.PI/13
    return [x+b*Math.sin(t)**3,y+b*(.813*Math.cos(t)-.313*Math.cos(2*t)-.125*Math.cos(3*t)-.063*Math.cos(4*t))]
  }
  for(let i=0;i<26;i++)g.line(...punto(i),...punto(i+1),d,.025,c)
}

function tapiaOrtu(g,detalle){
  const {W,H,band,panel,p,box}=g
  const verde=0xb2c4af,x=W*.324
  if(!detalle){
    band(H-.073,.148,.107,0xa8694d)
    for(let i=0;i<3;i++){
      const y=H-.517-i*.364
      band(y,.313,.032,verde)
      if(!p.lateral){
        for(const s of lados)panel(x+s*(1.663+i*.149),y/2+.348,.038,.084,y-.645,verde)
      }
    }
    if(!p.lateral){
      box(x,3.842,.028,3.324,.431,.263,0xbca484)
      panel(x,2.089,.097,3.016,3.826,0xb6a994,'ladrillo')
    }
  }else if(!p.lateral){
    const franjas=[[.068,.204,1.106,0xb87b5a],[.407,.529,.875,0x556d70],[.552,.686,.597,0xaa5149],[.713,.905,1.074,0x8e392a],[.83,.968,1.698,0x40322d]]
    for(const [a,b,y,tinta] of franjas)garabato(g,W*a,W*b,y,tinta,.069)
    for(const [a,y,b,t] of [[.132,2.066,.421,0x8c783e],[.486,1.81,.567,0x697080],[.626,1.716,.312,0x446163]])corazon(g,W*a,y,b,.082,t)
    for(let i=0;i<5;i++){
      const a=(.733+.047*i)*W,y=1.264+g.r()*.443
      g.ring(a,y,.077,.268,.43,.127,0x4c2b2a,8)
      g.ring(a,y,.082,.298,.481,.057,0xce5945,8)
      g.line(a-.148,y+.518,a+.321,y-.483,.088,.068,0xba5b4a)
    }
  }
  if(!p.lateral)vano(g,detalle,x,2.912,3.279,0x623030,'metal',0x803738,.119)
}

function rombosOrtu(g,detalle){
  const {W,H,box,quad}=g,beige=0xd1b789
  const inicio=W*.197
  if(!detalle){
    box(W/2,3.179,-3.111,W,6.361,6.217,beige)
    zocalo(g,.974,0x927c69)
    box((W+inicio)/2,4.763,.267,W-inicio,3.352,.683,beige)
    box(inicio/2,4.472,.013,inicio,.139,.249,cal)
    box((W+inicio)/2,6.422,.343,W-inicio,.131,.921,cal)
    box(W*.854,H-.892,-1.171,W*.285,1.791,1.722,beige)
    box(W*.419,H-2.109,-1.042,W*.455,.119,1.677,beige)
    for(const f of [.046,.153,.376,.571,.834]){
      const x=f*W,d=f<.178?.099:.652
      quad([x-.261,3.939,d],[x,4.244,d],[x+.261,3.939,d],[x,3.612,d],cal)
    }
  }else{
    g.railing(W*.455,6.463,.067,W*.524,.638,hierro)
    for(const f of [.062,.822]){
      box(W*f,7.751,-.631,.024,2.941,.027,hierro)
      for(let i=0;i<3;i++)box(W*f,8.673+i*.121,-.641,1.496-i*.298,.019,.021,hierro)
    }
  }
  for(const [f,b] of [[.374,.329],[.624,.137],[.843,.271]])ventana(g,detalle,W*f,5.379,W*b,1.335,0x714433,'visillo',.65,Math.round(W*b/.566))
  ventana(g,detalle,W*.853,H-1.061,1.329,1.071,0x775243,'visillo',-.256,2)
  for(const [f,b] of [[.466,1.238],[.808,1.752]]){
    ventana(g,detalle,W*f,1.947,b,1.061,0x76362a,'cortina',.038,3)
    if(detalle)rejas(g,W*f,1.947,.155,b,1.061,0x743e32)
  }
  for(const f of [.294,.611])vano(g,detalle,W*f,1.091,2.594,0x713a2c,'madera',0xd09882)
  vano(g,detalle,W*.11,W*.17,2.815,nogal,'metal',0x814033)
}

function lateralOrtu(g,detalle){
  const {W,H,band,box,panel,round,p}=g
  const cns=p.cisterna
  if(!detalle){
    if(cns){
      for(const t of [.641,.754]){
        round(W*t,H+.075,H+1.291,-1.652,.623,0x302e2b,.646,12)
        round(W*t,H+1.292,H+1.395,-1.652,.657,0x302e2b,.29,12)
      }
      band(2.974,.111,.086,0x9d9380)
      for(let i=0;i<4;i++)box(.11+(W-.22)*i/3,1.53,.081,.152,2.969,.135,0xb7a589)
      for(let i=0;i<3;i++)panel((i+.5)*W*.151,H-.518,.012,W*.151,1.037,0xdfcac0,'ladrillo')
      box(W*.69,H+.236,-.617,W*.399,.603,1.297,0xb3a492)
    }else{
      band(.441,.628,.054,0x928474)
      box(W*.742,H+.318,-.017,W*.509,.694,.192,0xb4a48e)
    }
    box(W/2,H-.05,.064,W,.11,.175,cns?0xb2654e:0x8f7357)
  }else{
    for(let j=0;j<3;j++){
      const x=j*W/3+.383
      garabato(g,x,x+W*.164,1.318-.149*j,cns?0x716257:0x8b5c46,.058)
      if(cns)garabato(g,x+.921,x+W*.196,1.841,j%2?0x3e6e81:0x535348,.074)
    }
    panel(W*.181,1.767,.126,.353,.406,0xb2ad97)
    panel(W*.181,1.863,.138,.174,.122,hierro)
  }
}

// Jardines de unos dos metros. La torre sobre el garaje, el hastial
// menor y las verjas tienen medidas independientes para cada predio.
function vallado(g,detalle,a,b,p){
  const {box,panel}=g
  const color=p.hierro||0x6e392e
  const bajo=p.pretil||.948, alto=p.cerco||2.092
  const entrada=a+(b-a)*(p.puerta??.5)
  const esquinas=[a+.106,entrada-.642,entrada+.642,b-.106]
  for(const x of esquinas){
    if(!detalle){
      box(x,alto/2+.071,-.013,.242,alto,.291,p.pilar||0xd9c6a3)
      box(x,alto+.118,.011,.318,.094,.369,0xaba08c)
    }else if(x===entrada-.642){
      panel(x,1.148,.148,.261,.337,0xc3b8a6)
      panel(x,1.187,.151,.134,.097,0x74695c)
    }
  }
  for(let i=0;i<3;i++){
    const l=esquinas[i]+.118,r=esquinas[i+1]-.118
    const x=(r+l)/2,w=r-l
    if(w<=.004)continue
    if(!detalle){
      box(x,bajo/2+.071,0,w,bajo,.186,i===1?color:p.zocalo||0xa39885)
      if(i!==1){
        const n=Math.ceil(w/2.856)
        for(let j=0;j<n;j++)panel(l+(j+.5)*w/n,.113+bajo/2,.101,w/n,bajo,p.zocalo||0xb8ab92,p.pieza||'piedra')
      }
      for(const y of [bajo+.151,alto-.091])box(x,y,.012,w,.055,.072,color)
    }else{
      const n=Math.max(3,Math.round(w/(p.tablas?.338:.158)))
      for(let j=0;j<n;j++)box(l+(j+.5)*w/n,(bajo+alto)/2,.045,p.tablas?.074:.026,alto-bajo,.039,color)
    }
  }
  if(p.tejadillo&&!detalle)box(entrada,alto+.229,-.226,1.698,.085,1.54,0xc5bba9,-.313)
}

function caida(g,detalle,a,b,y,d,alto,fondo,c,zinc){
  const {box}=g
  const ángulo=Math.atan2(-alto,fondo),longitud=Math.hypot(alto,fondo)
  const e=d-fondo/2,h=y+alto/2
  if(!detalle){
    box((a+b)/2,h,e,b-a,.113,longitud,c,ángulo)
    box((a+b)/2,y,d,b-a,.117,.083,zinc?0x8f918b:nogal)
  }else{
    const n=Math.ceil((b-a)/(zinc?.157:.198))
    for(let i=0;i<n;i++)box(a+(i+.5)*(b-a)/n,h+.064,e,zinc?.026:.066,zinc?.036:.082,longitud,c,ángulo)
    for(let x=a+.184;x<b;x+=.83)box(x,y-.076,d-.245,.101,.109,.629,0x71503b,ángulo)
  }
}

function columpio(g,x){
  const {plano,box}=g
  const azul=0x57809b
  for(const s of lados){
    const u=x+s*.871
    const g1=plano(u,-1.916,u,-.269)
    g1.line(0,.164,.793,1.878,0,.051,azul)
    g1.line(.793,1.878,1.644,.164,0,.051,azul)
    box(x+s*.273,1.291,-1.112,.019,1.072,.023,0x635545)
  }
  box(x,1.871,-1.108,1.794,.051,.048,azul)
  box(x,.743,-1.119,.606,.067,.314,0x73693b)
}

function jardinOrtu(g,detalle){
  const {W,H,p,box,plano}=g
  const d=-(p.patio||1.842),garaje=p.garaje||0
  const a=garaje<0?-garaje:0,b=garaje>0?W-garaje:W
  const tono=p.marco||nogal,techo=p.techo||0xb8ae9a
  const altura=p.piso||H
  const fondo=plano(a,d,b,d),w=b-a
  if(!detalle){
    box(W/2,.094,d/2,W,.128,-d,0xb3a086)
    box((a+b)/2,altura/2,d-2.941,w,altura,5.884,p.color)
    const ant=d-2.997
    if(p.cinta)fondo.band(2.111,1.161,.031,p.cinta)
    if(!p.plana){
      box((a+b)/2,altura+.543,ant-.073,w,.986,2.979,p.color)
      box((a+b)/2,altura+.193,ant-2.944,w,.339,.243,0xaa9175)
      box((a+b)/2,altura+.759,ant-2.105,w,.153,3.969,techo,.372)
    }
    if(p.alto){
      box((a+b)/2,altura-1.496,d+.412,w,3.017,1.038,p.color)
      if(p.ladrillo){
        for(let i=0;i<3;i++)fondo.panel(w*(i+.5)/3,altura-1.46,.951,w/3,2.926,0xf5d4bf,'ladrillo')
      }
      if(p.cinta)fondo.band(altura-1.423,1.593,.041,p.cinta,.935)
    }
    if(p.plana)fondo.band(altura-.061,.143,1.266,p.remate||0xa69272)
    if(p.columpio){
      columpio(g,a+w*.209)
      box(a+w*.764,1.058,-.241,1.555,.256,.38,0x745238)
      for(let j=0;j<13;j++)g.round(a+w*.681+j*.101,1.18,1.271+g.r()*.178,-.223,.078,j%3?0x487035:0xc25247,.059,6)
    }
    if(p.planta)cipres(g,a+w*.789,d*.656,3.063,.882)
  }
  if(!p.plana)caida(g,detalle,a,b,altura,d+.573,1.372,3.616,techo,p.chapa)
  for(const f of [.217,.786]){
    const x=w*f,marco=p.blanca?cal:tono
    ventana(fondo,detalle,x,2.148,1.407,1.061,marco,'visillo',.045,2)
    if(detalle)rejas(fondo,x,2.133,.162,1.443,1.107,marco)
    if(p.alto)ventana(fondo,detalle,x,altura-1.491,w*.346,1.307,tono,'cortina',.992,3)
  }
  vano(fondo,detalle,w*(p.puerta??.5),1.019,2.518,tono,'madera',p.blanca?0xece5db:0xf1bea3)
  vallado(g,detalle,a,b,p)
  if(!garaje)return
  const u=garaje>0?b:0,q=Math.abs(garaje),x=u+q/2
  if(!detalle){
    box(x,H/2,-2.542,q,H,5.067,p.color)
    box(x,H-.036,.137,q,.073,.275,p.remate||techo)
    if(p.cinta)box(x,2.933,.011,q,.276,.148,p.cinta)
    if(p.rombos)g.quad([x-.861,3.194,.069],[x,3.541,.069],[x+.861,3.194,.069],[x,2.857,.069],0x5a6770)
    if(p.obra){
      for(let i=0;i<3;i++)for(let j=0;j<5-i;j++)box(x+(j-1.954)*.254,H+.116+.243*i,-.573,.244,.228,.322,0xbc6b47)
      for(const s of lados)g.line(x+s*(q*.5-.282),.271,x-s*(q*.5-.282),2.185,.204,.119,0x948064)
    }
    if(p.pabellon){
      box(x,H-1.643,.146,q,3.286,.465,p.color)
      box(x,H-3.245,.284,q,.157,.628,p.remate||0xc7af8a)
    }
  }
  vano(g,detalle,x,q-.48,2.865,tono,p.madera?'madera':'metal',p.porton||0x8a3d37,.052)
  if(p.pabellon){
    ventana(g,detalle,x,H-1.433,q*.691,1.436,tono,'visillo',.413,3)
    if(!detalle&&p.tricolor){
      for(const [j,c] of [0x358259,0xe9bf4d,0xb03036].entries())
        g.panel(x+(j-1)*.194,H-2.871,.488,.197,1.318,c)
    }
  }
}

// El frente sin revocar de la casa 15 incluye dos hastiales separados.
// El de la derecha avanza sobre el garaje y tiene sendas ventanas oblicuas.
function dobleHastialOrtu(g,detalle){
  const {W,H,box,panel,plano,quad}=g
  const claro=0xaaa092, madera=0x976e48, teja=0x9d4c30
  const limite=W*.649
  const fondo=plano(0,-1.525,limite,-1.525)
  if(!detalle){
    box(W/2,.094,-.892,W,.128,1.808,0xa69d8a)
    box(limite/2,3.237,-4.469,limite,6.475,5.879,0x9f7561)
    box(limite/2,4.914,-.972,limite,2.992,1.176,0xc38369)
    box(limite/2,3.396,-1.039,limite,.197,1.497,claro)
    box((W+limite)/2,3.282,-3.249,W-limite,6.58,6.461,claro)
    box((W+limite)/2,3.384,.186,W-limite,.235,.436,claro)
    for(let i=0;i<2;i++)fondo.panel(limite*(i+.5)/2,1.734,.027,limite/2,3.213,0xa78c79,'ladrillo')
    box(limite*.49,6.451,-.524,limite,.091,1.692,teja)
  }
  function cuadricula(alzado,x,y,b,h,d,divisiones){
    ventana(alzado,detalle,x,y,b,h,madera,'visillo',d,divisiones)
    if(detalle)for(let i=0;i<divisiones;i+=2){
      const u=x-b*.5+(i+.5)*b/divisiones
      for(let j=-1;j<=1;j++)alzado.box(u,y+h*j*.263,d+.098,b/divisiones,.037,.051,madera)
      alzado.box(u,y,d+.098,.036,h,.048,madera)
    }
  }
  for(const f of [.136,.889])vano(fondo,detalle,f*limite,1.095,2.973,nogal,'madera',0xfad0a4)
  cuadricula(fondo,limite*.498,2.197,limite*.359,1.857,.041,5)
  vallado(g,detalle,0,limite,{puerta:.862,pretil:.825,pilar:0xdcd0b7,zocalo:0xe4dbca,hierro:0x65423a})
  const a=limite+.327,derecha=W-.313
  for(const [u,d,v,e] of [[0,-.326,limite,-.326],[limite,0,a,.423],[a,.423,derecha,.423],[derecha,.423,W,0]]){
    const paño=plano(u,d,v,e),w=paño.W
    if(!detalle){
      const n=Math.ceil(w/3.351)
      for(let i=0;i<n;i++)paño.panel((i+.5)*w/n,4.926,.003,w/n,2.856,0xdec0b1,'ladrillo')
      paño.box(w/2,6.44,0,w,.169,.156,claro)
    }
    cuadricula(paño,w/2,4.974,u===0?w*.393:w*.919,1.803,.052,w>2?5:1)
  }
  for(const [x,b,d,col] of [[limite*.5,limite*.549,-.318,0xae7155],[(a+derecha)/2,W-limite,.418,0xc78162]]){
    const alto=H-6.505
    if(!detalle){
      quad([x-b/2,6.499,d],[x+b/2,6.499,d],[x,H,d],[x,H,d],col)
      for(const s of lados){
        const u=x+s*(b*.5+.203)
        quad([x,H,d+.511],[x,H,d-6.195],[u,6.485,d-6.195],[u,6.485,d+.511],teja)
        g.line(u,6.485,x,H,d+.527,.165,nogal)
        box(u,6.438,d-2.842,.114,.182,6.724,nogal)
      }
    }else{
      for(let i=1;i<=6;i++){
        const f=i/7
        g.line(x-b/2*(1-f),6.502+alto*f,x+b/2*(1-f),6.502+alto*f,d+.046,.022,claro)
      }
      for(let i=0;i<26;i++){
        const f=i/25-.5
        box(x+b*f,H-Math.abs(f)*alto*2+.112,d+.187,.092,.081,.654,0xb96546)
      }
    }
  }
  if(!detalle){
    const c=(W+limite)/2,w=W-limite-.323
    panel(c,1.694,.036,w,3.074,0xc89864)
    for(let i=0;i<18;i++)panel(c+w*((i+.5)/18-.5),1.688,.043,w/18-.009,3.047,[0xcea682,0xc7986d,0xc59c72,0xd5ad83,0xbb946d][i%5],'estuco')
  }else{
    g.label('15',limite-.643,1.745,.157,.294,.226,0xc04439)
    g.label('15',limite+.491,1.93,.075,.248,.153,cal)
  }
}

function ladrilloOrtu(g,detalle){
  const {W,H}=g
  if(!detalle){
    g.panel(W/2,H/2,.013,W,H,0xe6c4ab,'ladrillo')
    for(const y of [3.537,H-.208])g.band(y,.289,.054,0xaaa18f)
    for(const s of lados)g.box(W*.5+s*(W*.5-.117),H/2,.038,.222,H,.081,0x9f9585)
  }
  ventana(g,detalle,W*.438,5.286,1.652,1.945,0x964132,'visillo',.067,3)
}

// El Policlínico tiene un cerramiento de ladrillo alternado con paños
// de reja. Dos cristaleras corridas quedan tres metros detrás del muro.
function policlinicoOrtu(g,detalle){
  const {W,H,box,panel,plano}=g
  const blanco=0xf1eeea, jade=0x4a9d93, verde=0x83b9ae
  const x=W-8.633, inicio=x-10.29, no=x-1.484, se=x+1.484
  const ala=plano(.207,-3.2,inicio,-3.2)
  if(!detalle){
    box(W/2,.102,-1.609,W,.128,3.231,0xa2947d)
    // El ala de Sargento Flores también se aparta de la verja. Dejar
    // libre su jardín hasta la esquina, incluido el canto del alero.
    const ancho=W-4.33
    box(ancho/2,H/2,-7.011,ancho,H,7.616,blanco)
    box(ancho/2,H-.342,-3.327,ancho,.671,1.368,jade)
    box(ancho/2,H-.705,-3.272,ancho,.086,1.273,0xe5e6d7)
    box(ancho/2,H-.299,-2.646,ancho,.038,.039,0x32746a)
    cipres(g,inicio-2.43,-1.667,6.379,1.22)
    box(ala.W*.415,.631,-1.637,ala.W*.742,.947,.956,0x84855b)
    for(let i=0;i<21;i++)g.round(ala.W*(.051+i*.034),.591,1.09+g.r()*.383,-1.203,.305,i%3?0x858855:0x708459,.239,5)
  }
  for(const y of [2.588,6.244]){
    const n=10
    if(!detalle)ala.box(ala.W/2,y-.939,.079,ala.W-.357,.122,.194,0xd8e2e2)
    for(let i=0;i<n;i++){
      const w=(ala.W-.472)/n, u=.236+(i+.5)*w
      ventana(ala,detalle,u,y,w-.045,1.674,0x638a85,i%3===1?'espejo':'verde',.026,2)
      if(detalle&&i%3===1){
        ala.frame(u,y-.366,.182,.673,.897,0x284747,.046,.084)
        ala.box(u,y-.365,.219,.679,.847,.067,0x658c98,-.158)
      }
    }
  }
  function ladrillo(a,b,h){
    const w=b-a, n=Math.ceil(w/3.216)
    if(!detalle){
      box(a+w/2,h/2,-.163,w,h,.314,0xa7745a)
      box(a+w/2,h+.029,-.129,w,.093,.388,0xb2a593)
      for(let i=0;i<n;i++)panel(a+(i+.5)*w/n,h/2,.008,w/n,h,0xe0c5b7,'ladrillo')
    }
  }
  function porton(a,b){
    const x=(a+b)/2, w=b-a
    if(!detalle){
      for(const f of [a,x,b])box(f,1.641,-.153,.078,3.121,.091,verde)
      for(const y of [.368,2.758])box(x,y,-.144,w,.078,.092,verde)
    }else{
      const n=Math.ceil(w/.172)
      for(let i=0;i<n;i++)box(a+(i+.5)*w/n,1.637,-.132,.039,3.013,.067,verde)
      for(const s of lados){
        g.line(x+s*w*.472,.375,x+s*w*.224,2.963,-.177,.042,verde)
        g.line(x+s*w*.224,2.963,x,.375,-.177,.042,verde)
      }
    }
  }
  let cursor=0
  for(const f of [.107,.526,.876]){
    const a=inicio*f,b=a+Math.min(inicio*.138,3.366)
    ladrillo(cursor,a,3.032)
    porton(a,b)
    cursor=b
  }
  for(const [a,b] of [[inicio,inicio+2.677],[inicio+2.677,no-2.077],[no-2.077,no]]){
    const abierto=a===no-2.077||a===inicio
    ladrillo(a,b,abierto?2.603:3.171)
    if(!detalle){
      box(a,1.786,-.213,.169,3.353,.391,verde)
      if(abierto)panel((a+b)/2,2.923,-.391,b-a,.621,0xc2b294,'oficina')
    }
  }
  porton(no,se)
  ladrillo(se,W-1.839,2.071)
  garitaPoliclinico(g,detalle,se)
  if(!detalle){
    const u=(inicio+no)/2,w=no-inicio
    box(u,5.832,-1.762,w,5.211,3.564,blanco)
    box(u,8.392,-1.65,w,.103,3.531,0xaa684f)
    box(no-.101,1.726,-.082,.222,3.475,.237,blanco)
    box(no-.124,6.467,-2.981,.263,5.476,.279,blanco)
    box(inicio+.107,6.711,-.034,.178,6.894,.132,verde)

    for(let i=0;i<9;i++)box(x,.231+.177*i,-1.17-.228*i,2.718,.195,.281,0xc2beaf)
    for(const s of lados){
      box(x+s*1.138,1.828,-2.093,.048,.049,2.612,0x96714c,.657)
      for(let i=0;i<5;i++)box(x+s*1.142,.842+.353*i,-1.234-.453*i,.031,1.017,.031,0x8e7553)
    }
    box(x,2.756,-3.117,2.639,2.57,.135,0x327474)
    box(x+1.46,5.741,-3.056,5.988,3.531,.297,blanco)
    box(x,3.946,-2.876,2.99,.216,.621,0x7baca0)
  }

  if(detalle){
    const u=x+2.459,y=6.647,c=0xaa9562
    g.ring(u,y,-2.867,.012,.012,.503,c,28)
    g.ring(u,y,-2.855,.473,.473,.047,0x847044,24)
    g.label('CNS',u,y,-2.828,.877,.309,0x5f513e)
    g.label('Policlínico 10 de Febrero',x+1.276,5.521,-2.806,4.016,.321,0x634638)
    panel(no-.112,2.469,.125,.169,.321,0xabada5)
    g.line(no-.689,3.464,no-.113,3.464,.104,.055,0x953835)
  }
}

export const casasOrtu={verjaSotomayorOrtu,tapiaOrtu,rombosOrtu,lateralOrtu,jardinOrtu,ladrilloOrtu,dobleHastialOrtu,policlinicoOrtu}

// La pequeña puerta diagonal une la pared lateral y la verja verde
// sin tapar el nombre del Policlínico ni el depósito elevado de la CNS.
function garitaPoliclinico(g,detalle,a){
  const {W,box,plano}=g
  const b=W-1.839
  const blanco=0xf0eeeb,verde=0x63a694,teja=0xab6946
  const porteria=plano(a,0,b,0),largo=b-a
  if(!detalle){
    box((a+b)/2,2.859,-1.303,largo,1.532,2.354,blanco)
    box((a+b)/2,3.629,-1.263,largo,.099,2.496,teja)
    box(b-.103,1.361,-1.369,.193,2.568,2.296,blanco)
    box((a+b)/2,1.017,-2.491,largo,1.957,.123,blanco)
    porteria.panel(largo*.723,1.053,.019,largo*.554,2.069,blanco)
    porteria.panel(largo*.697,1.403,.027,largo*.306,.247,0xa49486)
    porteria.panel(largo*.607,.991,.029,largo*.113,.312,0xb3a294)
    for(const f of [.259,.637]){
      const x=largo*f
      porteria.panel(x,2.766,-.102,.936,.472,0x31514d)
      porteria.frame(x,2.766,-.056,.943,.484,0xbfd5c7,.041,.065)
      porteria.box(x,2.766,-.048,.044,.484,.037,verde)
      porteria.box(x,2.766,-.048,.924,.039,.037,verde)
    }
  }
  const diagonal=plano(b,0,W-.152,-1.313)
  const w=diagonal.W,torre=.486
  if(!detalle){
    for(const x of [torre/2,w-torre/2]){
      diagonal.box(x,1.164,-.123,torre,2.321,.293,0x964c35)
      diagonal.panel(x,1.307,.034,torre,1.952,0xe0c4b1,'ladrillo')
      diagonal.panel(x,.204,.035,torre,.29,0xb29c80,'piedra')
      diagonal.box(x,2.298,.037,torre+.167,.123,.61,0xc7bca1)
    }
    diagonal.box(w/2,1.551,-.09,w-2*torre,.066,.148,verde)
    diagonal.box(w/2,.627,-.122,w-2*torre,1.095,.106,verde)
    for(const s of lados)diagonal.line(w/2,2.498,w/2+s*w*.59,2.323,.329,.122,0xc4b695)
  }else{
    for(let i=0;i<7;i++)diagonal.box(torre+(w-2*torre)*(i+.5)/7,1.688,-.094,.048,1.083,.065,verde)
    diagonal.box(w*.621,1.016,-.024,.122,.026,.038,0x806441)
    diagonal.box(w/2,2.372,-.044,w,.135,.649,0xd1c6a9)
  }
}
