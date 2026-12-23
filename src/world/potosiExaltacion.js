import { ventana } from './carpinteria'
import { pegada } from './cercosCalle'
import { tinte } from './piezasBolivarEste'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'
import { chapas, cajaLuz, colgante, guarda, letrasVerticales, localHundido } from './potosiCasas'

const granate=0x983739,rojo=0xb9453f,azul=0x234e7b,perla=0xe5dcca, gris=0x9d9589
const coral=0xbf8179, oro=0xdeaf56, ceiba=0x825244

function tallerArtcar(g,detalle){
  const {W,H,band,panel,box,label}=g
  const a=.253*W,b=.79*W
  if(!detalle){
    panel(W/2,2.288,.018,W,2.577,0xb6aca1,'estuco')
    zocalo(g,.999,0x807668,'piedra',.033)
    band(H-.097,.193,.201,perla)
    band(H-.419,.101,.081,cal)
    box(.085,H*.5,.117,.113,H,.126,0x957655)
  }
  localHundido(g,detalle,a,1.461,2.577,'optica',0x644332)
  vano(g,detalle,b,1.168,2.491,0x82725e,'madera',0xc3c8c4)
  if(!detalle)return
  box(a,3.184,.221,2.526,.779,.399,perla)
  panel(a,3.184,.425,2.439,.737,0x8b3438)
  label('JOYAS',a,3.342,.437,1.269,.244,0xe6ca59)
  label('ARTCAR',a,3.013,.437,1.442,.213,0x73a9b1)
  for(const s of lados){
    panel(a+1.023*s,1.626,.097,.341,1.735,rojo)
    letrasVerticales(g,s>0?'DE JOYAS':'TALLER',a+1.023*s,1.641,.129,1.528,.261,0xeacc55)
    const u=a+s*.971
    label('COMPRO',u,3.396,.437,.499,.096,perla)
    label(s>0?'ORO':'PLATA',u,3.252,.437,.457,.105,perla)
    g.ring(u,3.069,.447,.119,.088,.041,s>0?oro:cal)
    g.frame(b+.286*s,1.472,.141,.453,2.149,0x7c8287,.046,.037)
  }
  g.ring(b-.917,2.58,.088,0,0,.113,hierro)
  label('541',b-.917,2.581,.099,.19,.076,oro)
  for(let i=0;i<13;i++)desconchon(g,W-.132-g.r()*.417,2.896+g.r()*.946,.212+g.r()*.229,.217+g.r()*.248,.047,0x9a8270,true)
  garabato(g,.51*W,.63*W,1.282,0x525043,.047)
}

// El encofrado permanece abierto bajo la segunda losa. Los puntales
// de cada hilera cargan sobre las tablas situadas entre las viguetas.
function losaPotosi(g,detalle){
  const {W,H,box,line}=g
  const base=3.844
  chapas(g,detalle,0,W,3.718,.069,false,[0xc6c9c6,0xb7bcbb,0xcdcec9,0xbcbdb6])
  const fondo=6.49
  if(!detalle){
    box(W/2,base/2,-fondo/2,W,base,fondo,0xaba597)
    box(W/2,(base+H)/2,-fondo,W,H-base,.222,0x8f8981)
    box(W/2,H,-2.844,W,.249,7.11,0xb7aa9c)
    for(const s of lados){
      const x=W*.5+s*(W*.5-.098)
      box(x,(H+base)/2,-fondo/2,.198,H-base,fondo,0xbe8f73)
      const a=g.plano(x-s*.113,.014,x-s*.113,-fondo)
      for(let i=0;i<3;i++)a.panel(a.W*(i+.5)/3,(H+base)/2,.003,a.W/3,H-base,0xce9279,'ladrillo')
    }
    for(const x of [.061,.428,.956])box(x*W,H/2,-.353,.241,H,.335,0xaba096)
    return
  }
  g.panel(.134*W,1.557,.108,.622,.691,cal,'afiches')
  g.panel(.721*W,1.721,.108,.398,.239,cal,'afiches')
  for(let j=0;j<5;j++){
    const d=.44-j*1.476,y=H-.191
    box(W/2,y,d,W,.092,.134,0x86705b)
    for(let i=0;i<8;i++){
      const x=W*(.084+i*.116)
      box(x,(base+H-.216)/2,d,.067+.043*g.r(),H-base-.215,.087,0xc0a27d,(g.r()-.5)*.062)
      if(j===0){
        line(x-.125,base,x+.049,H-.182,d,.048,0x95765b)
        box(x,y-.111,d,.469,.104,.117,0xa38569)
      }
    }
  }
  for(let d=.432;d>-6;d-=.428)box(W/2,H-.141,d,W,.043,.071,0x8e8071)
  for(const u of [.061,.428,.956]){
    for(const s of lados)for(const t of lados)box(u*W+s*.126,H+.792,-.391+t*.119,.016,1.772,.017,0x875a41)
    for(let i=0;i<6;i++)box(u*W,H+.291+.216*i,-.272,.257,.012,.021,0x855641)
  }
  line(.407*W,H+.072,.809*W,base,.516,.135,0xb08e62)
  box(.406*W,H,.535,.092,.761,.379,0xb7a080)
  // Óxido en bandas atravesadas, donde la chapa se dobló o tocó el clavo: nace
  // recto y escurre distinto por cada onda.
  for(const [u,y,ancho,alto] of [[.47,2.78,.38,.09],[.53,1.96,.62,.27],[.68,2.42,.24,.07],[.5,1.3,.46,.07],[.62,.62,.58,.17],[.74,1.52,.12,.16],[.71,3.1,.34,.06]]){
    const n=Math.max(2,Math.round(ancho/.048))
    for(let k=0;k<n;k++){
      const x=u*W+(k-n/2)*.048,e=Math.sin(Math.PI*(k+.6)/(n+.2)),t=y+.02*g.r()*e,b=y-alto*(.35+.65*g.r())*(.3+.7*e),c=.82+.3*g.r()
      g.quad([x-.004,b-.03,.092],[x+.052,b-.012,.092],[x+.05,t+.012,.092],[x-.002,t+.016,.092],tinte(0xa9826a,c))
      g.quad([x+.002,b,.096],[x+.046,b+.01,.096],[x+.046,t,.096],[x+.002,t,.096],tinte(0x7d4a36,c))
    }
  }
  pegada(g,.24*W,.24*W+1.5,.42,1,.094,[[0xe6e4dc,0x3b4a86,0xb7503f],[0x9fb3c4,0xf0eee6,0xc9a58b]],{semilla:31,b:.46,h:.66,falta:.05})
}

function senorExaltacion(g,detalle){
  const {W,H,band,box,panel,label}=g
  if(!detalle){
    zocalo(g,.728,0xb59780,'baldosa')
    band(3.266,.047,.053,cal)
    band(H-.788,.119,.127,0xbf8679)
    band(H-.473,.108,.17,0xecd0ba)
    band(H-.088,.144,.207,perla)
    box(.867*W,5.248,.429,1.839,.636,.838,coral)
    for(const s of lados)box(.867*W+s*.861,5.326,.382,.113,.824,.811,coral)
  }
  const x=.149*W,t=.877*W
  vano(g,detalle,x,1.432,2.697,0xa85d49,'madera',0xb8683d)
  vano(g,detalle,t,1.481,2.946,0xb9b1a4,'madera',0x797b71)
  for(const [f,b] of [[.385,1.326],[.583,1.981]]){
    const a=f*W
    vano(g,detalle,a,b,2.963,perla,'cortinaMetal',0xc08573)
    if(!detalle){
      panel(a,2.766,.076,b,.631,0x905240,'madera')
      continue
    }
    for(let y=.178;y<2.45;y+=.092)panel(a,y,.078,b,.015,0xb5948b)
  }
  for(const [f,b] of [[.146,1.288],[.395,.708],[.517,1.213],[.635,.749],[.868,1.469]])ventana(g,detalle,f*W,6.326,b,1.636,0x9e6d60,'visillo',.055,b<1?1:2)
  if(!detalle){
    box(x,3.261,.222,2.236,1.427,.378,0xd5c69e)
    panel(x,3.261,.437,2.176,1.375,0xbbd78b)
    box(W*.518,5.444,.121,W*.353,.102,.273,cal)
    return
  }
  guarda(g,'RESIDENCIAL',x,3.715,.449,2.097,.288,rojo)
  for(const [j,k] of ['SEÑOR','DE','EXALTACIÓN'].entries())label(k,x,3.349-j*.202,.463,1.42,.174,azul)
  label('24 Hrs',x-.773,2.712,.457,.441,.106,hierro)
  letrasVerticales(g,'RESIDENCIAL',x,1.509,.125,1.957,.249,0xe6bb77)
  for(const s of lados)box(W*(.481+s*.225),H*.472,.099,.105,H*.941,.148,0x9c645c)
  g.railing(W*.867,5.557,.796,1.733,.422,0x88554b)
  panel(W*.691,1.795,.174,.186,1.823,0xe6bd71)
  letrasVerticales(g,'FARMACIA',W*.691,1.795,.189,1.756,.136,0x317c68)
  for(const [q,y] of [[.23,1.445],[.23,1.995],[.281,1.865],[.743,1.783],[.783,1.783]])cajaLuz(g,W*q,y,.106)
  box(W*.08,5.97,.351,.043,1.941,.056,nogal,.426)
  g.flag(W*.08,6.292,.816,.911,.671,[rojo,oro,0x53885e])
}

function embutidos(g,detalle){
  const {W,H,box,panel,label}=g
  const a=W*.294,x=W*.743
  if(!detalle){
    zocalo(g,.579,0x988875)
    g.band(H-.344,.122,.15,perla)
    g.band(H-.088,.155,.166,0xe0cbaf)
  }
  vano(g,detalle,a,W*.437,2.644,gris,'cortinaMetal',0xf0c67f)
  ventana(g,detalle,x,1.737,W*.293,1.388,0x99534d,'abarrotes',.065,2)
  for(const i of [.201,.534,.819])ventana(g,detalle,W*i,6.366,W*.194,1.577,nogal,'cortina')
  if(!detalle){
    box(W*.316,3.986,.247,W*.556,1.484,.469,0xd4c2a2)
    panel(W*.316,3.986,.497,W*.539,1.401,0xf5e9cf)
    panel(x,2.699,.182,W*.346,.764,0xe3c979,'cortinaMetal')
    return
  }
  for(const [u,y,d] of [[a,1.704,.079],[W*.219,4.387,.511]]){
    g.ring(u,y,d,.224,.123,.023,rojo)
    guarda(g,'Osfim',u,y,d+.013,.447,.136,azul,cal)
    label('Embutidos',u,y-.273,d+.028,.931,.154,hierro)
    label('ESPECIALES',u,y-.435,d+.028,.787,.092,azul)
  }
  panel(W*.462,4.003,.517,W*.217,1.138,0xefe0bf,'gastronomia')
  colgante(g,.797*W,4.631,1.337,1.994,0xf2ddaa,(f,u,v,d)=>{
    f.label('Embutidos',u,v+.758,d,1.166,.205,nogal)
    f.label('ESPECIALES',u,v+.559,d,.982,.122,hierro)
    f.panel(u,v+.071,d,1.159,.623,0xd3c5a5,'gastronomia')
    for(const [i,t] of ['Salames','Queso de Chancho','Chorizos Parrilleros'].entries())f.label(t,u,v-.43-i*.189,d,1.141,.119,nogal)
  })
  box(W-.084,H/2,.123,.119,H,.143,ceiba)
}

function improntaLuz(g,x,y){
  const {quad,ring,line,label}=g
  for(const s of lados){
    const p=(u,h,d=.115)=>[x+s*u,y+h,d],l=(a,b,c,d,w,t)=>line(x+s*a,y+b,x+s*c,y+d,.14,w,t)
    quad(p(.011,-.069),p(.493,.059),p(.628,-.285),p(.011,-.471),0xe4ce9c)
    quad(p(.016,-.122,.128),p(.436,-.002,.128),p(.552,-.265,.128),p(.016,-.412,.128),cal)
    quad(p(.052,.357),p(.53,.774),p(.47,.546),p(.212,.268),cal)
    for(let j=0;j<4;j++)l(.114,.337,.432,.557+.043*j,.041,cal)
    l(.052,.473,.361,.521,.041,0xf7eddf)
  }
  ring(x,y+.466,.116,0,0,.146,cal)
  ring(x+.047,y+.516,.125,0,0,.019,hierro)
  label('LIBRERÍA',x,y+.354,.151,.92,.108,0x302d2d)
  label('LUZ',x,y+.031,.151,.525,.204,oro)
  label('VERDAD',x,y-.434,.151,.787,.13,oro)
}

function detallesOhm(g,x){
  const {panel,label,ring}=g,y=3.482
  g.box(x,y,.143,2.346,1.119,.264,cal)
  panel(x,y,.281,2.239,1.065,0x9dbfca)
  ring(x,y,.293,.752,.443,.027,cal,28)
  label('OHM',x,y+.328,.317,.746,.177,0x733e32)
  label('ELECTRÓNICA',x,y+.119,.317,1.199,.131,granate)
  panel(x,y-.142,.321,1.288,.217,0xacb4b7,'celulares')
  label('PARTES DE PORTÁTILES',x,y-.336,.317,1.137,.087,hierro)
  colgante(g,x-1.153,5.331,.631,1.809,0xa78e68,(f,u,v,d)=>{
    for(const [i,k] of [...'OHM'].entries()){
      const a=v+.603-.598*i
      f.panel(u,a,d,.576,.549,0xede3ce)
      f.label(k,u,a,d+.018,.429,.409,i?rojo:0x544e4b)
    }
  })
  for(const s of lados)for(let i=0;i<3;i++){
    const a=x+s*1.186,t=1.353+.587*i
    g.frame(a,t,.072,.449,.286,0x999698,.023,.044)
    panel(a,t,.065,.436,.264,0x989eab,'celulares')
  }
}

function dameroPortada(g,detalle,x,i){
  const {box,panel}=g
  for(let q=0;q<2;q++){
    const y=q?9.531:6.344,b=1.397,c=q?ceiba:0x68717b
    ventana(g,detalle,x,y,b,1.799,c,q?'cortina':'visillo',.058,2)
    if(!detalle){
      box(x,y-1.487,.052,1.481,.822,.118,q?0xe1d3bd:0xe6dfd1)
      box(x,y-1.055,.124,1.622,.121,.266,0xae9f8a)
      box(x,y-1.816,.135,1.938,.092,.306,perla)
      for(const s of lados)box(x+s*.854,y-.447,.083,.128,2.903,.179,0xe9e6d9)
    }else{
      for(let k=0;k<3;k++)panel(x,y-.466+.546*k,.151,b,.038,c)
      for(const s of lados){
        const u=x+s*.355
        g.ring(u,y-1.392,.148,.217,.217,.037,0xcfbeae,19)
        g.ring(u,y-1.403,.154,0,0,.214,0xf0ecdf,19)
      }
      box(x,y-1.418,.139,.104,.686,.109,0xeee5d5)
      if(q===0&&i===0){
        const f=g.plano(x-.643,.107,x-.315,.594)
        f.panel(.303,y,.018,.576,1.674,0x95a2af,'cristal')
        f.frame(.306,y,.088,.573,1.676,0x676e72,.039,.068)
        f.panel(.311,y,.083,.579,.041,c)
      }
    }
  }
}

function libreriaLuz(g,detalle){
  const {W,H,band,box,label,panel}=g
  const grisAzul=0x71818a,x=i=>W*(i+.5)/6
  if(!detalle){
    zocalo(g,1.018,0xb3b3ab,'cemento')
    for(const [h,a,d,c] of [[4.229,.178,.14,grisAzul],[4.382,.112,.194,perla],[7.858,.091,.114,0xd5cabe],[H-.416,.122,.234,perla],[H-.145,.241,.683,0xab9572],[H,.123,.796,0xbba684]])band(h,a,d,c)
    for(const s of lados)box(W/2+s*(W/2-.096),H/2,.129,.086,H,.109,grisAzul)
  }
  for(let i=0;i<6;i++){
    const a=x(i)
    dameroPortada(g,detalle,a,i)
    const tinta=[0x345272,0x9b8877,0x817979,0xd5cebd,0xdedfd5,0xc8c9be][i],metal=i===3||i===4
    if(!detalle){
      panel(a,1.951,.059,1.563,3.587,0x59514d)
      panel(a,1.511,.068,1.479,2.72,tinta,metal?'cortinaMetal':'madera')
      panel(a,3.266,.069,1.464,.796,0x767878,'cristal')
      if(!metal)box(a,2.879,.119,1.494,.079,.178,grisAzul)
      box(a,.149,.137,1.839,.136,.354,gris)
      continue
    }
    g.frame(a,1.951,.181,1.588,3.599,metal?0xc6c6bc:grisAzul,.082,.129)
    for(let j=-4;j<=4;j++)panel(a+j*.152,3.262,.163,.024,.773,i>2?grisAzul:hierro)
    if(!metal){
      for(const s of lados)for(let j=0;j<2;j++)g.frame(a+s*.349,.861+j*1.276,.113,.573,1.134,i?0x87857d:0x3e5361,.042,.036)
    }
    if(i%2)box(a+.461,H-.645,.356,.167,.372,.564,0xab947e)
  }
  if(!detalle)return
  for(let a=.115;a<W;a+=.286)box(a,H-.37,.178,.162,.163,.237,0xd3c095)
  label('LIBRERÍA EVANGÉLICA',x(.5),4.005,.123,3.454,.197,0xbd665a)
  improntaLuz(g,x(0),1.236)
  for(const [i,t] of ['BIBLIAS','LIBROS','FOLLETOS','AUDIO','VIDEOS','PRÉDICAS','ESTUDIOS'].entries())label(t,x(.5),2.526-i*.211,.091,1.047,.138,0x997341)
  label('1585',x(1),3.646,.121,.359,.107,perla)
  panel(x(1)+.989,1.554,.091,.238,2.667,0x244266)
  letrasVerticales(g,'FOTOCOPIAS',x(1)+.989,1.559,.109,2.613,.171,cal)
  detallesOhm(g,x(2))
  const t=x(3)
  box(t,3.208,.205,1.768,.918,.421,0xe8e7dd)
  panel(t+.646,3.207,.423,.378,.865,0x6399b4,'ropa')
  label('Gótico',t-.19,3.412,.443,.985,.263,hierro)
  label('Sport',t+.064,3.213,.446,.618,.111,azul)
  for(const [i,k] of ['CAMISETAS','INDUMENTARIA','DEPORTIVA'].entries())label(k,t-.252,3.119-.105*i,.442,1.019,.076,hierro)
  letrasVerticales(g,'DEPORTIVOS',t-.953,1.686,.091,2.131,.152,rojo)
  const e=x(4)
  box(e,3.187,.228,2.019,.429,.452,0xded4c6)
  letrasVerticales(g,'ECRON',e,1.483,.106,1.89,.382,0x3e6076)
  letrasVerticales(g,'ECRON',e-.952,1.728,.094,1.934,.154,azul)
  colgante(g,e+.999,4.113,2.809,.594,cal,(f,u,y,d)=>f.label('ECRON',u,y,d,2.68,.42,0x425c6b),.658)
  colgante(g,e+.998,3.252,.428,2.532,0xe7e7d9,(f,u,y,d)=>letrasVerticales(f,'GUITARRAS',u,y,d,2.312,.291,azul))
  g.ring(x(5),3.626,.121,0,0,.116,nogal)
  label('1589',x(5),3.626,.13,.201,.088,oro)
  for(let i=0;i<15;i++)desconchon(g,.548+g.r()*(W-1.107),4.674+g.r()*3.165,.142+g.r()*.281,.124+g.r()*.198,.036,0xc3b499)
  g.flag(x(4),7.807,.831,1.423,.583,[rojo,oro,0x61823b])
  box(x(4),7.241,.627,.053,1.971,.061,0x615046,.451)
  cajaLuz(g,.292,1.328)
}

export const casasExaltacion={tallerArtcar,losaPotosi,senorExaltacion,embutidos,libreriaLuz}
