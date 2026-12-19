import { vidrio } from './octubreNorteAroma'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, nogal, caseta, garabato, vano, zocalo } from './potosiNorteCasas'

const azul=0x284983, verde=0x1e5e52, acero=0x85857a

// Tres letreros sobre la misma imposta y dos escudos de distinta época.
// Vanos en parejas, interrumpidos por el ingreso y el cartel del aniversario.
function unidadAbaroa(g,detalle){
  const {W,H,panel,box,band,label,quad}=g
  const puerta=W*.529,b=W*.087
  const z=0x98c7c2
  if(!detalle){
    band(.343,.568,.063,verde)
    band(3.777,.449,.066,cal)
    band(H-.392,.169,.228,0x8eb7ac)
    for(const s of lados){
      box(W*(.529+.067*s),3.574,.048,W*.017,5.934,.124,verde)
      box(W*(.529+.071*s),H-.314,.056,.53,.591,.165,verde)
    }
    for(const a of [.085,.514,.927])box(W*a,H+.034,.041,W*.141,.175,.167,0x8cb6ad)
  }
  for(const a of [.051,.131,.293,.382,.529,.648,.734,.94]){
    const x=W*a,w=a===.529?b:W*.067
    for(const y of [2.754,5.853]){
      if(y<3&&a===.529)continue
      if(!detalle)panel(x,y-1.248,.028,w,1.061,z,'cemento')
      else for(let j=-3;j<4;j++)box(x+j*w/7,y-1.237,.048,.032,1.063,.041,0x6c918d)
      ventana(g,detalle,x,y,w,1.394,acero,y>4?'espejo':'cortina',.072,5)
      if(detalle)for(const s of lados)box(x+s*w*.325,y,.153,.067,1.457,.056,cal)
    }
  }
  if(!detalle){
    panel(puerta,1.886,.109,b+.193,3.438,0x3f473c)
    panel(puerta,1.912,.125,b,3.293,0x2c654e,'cemento')
    for(let j=0;j<3;j++)box(puerta,.178+j*.144,.239,b+.147,.134,.79-j*.201,0x9e958b)
    panel(puerta,4.471,.048,b,1.074,cal)
    panel(W*.84,2.453,.032,W*.083,2.028,0xe1dbcb)
    return
  }
  g.grille(puerta,1.918,.177,b,3.204,.326,0x352b29)
  rejas(g,puerta,1.917,.198,b,3.218,0x493330)
  label('U.E. NOC. GABRIELA MISTRAL',W*.327,3.793,.094,W*.189,.233,0x803738)
  label('U.E. EDUARDO ABAROA',puerta,3.797,.207,b+.154,.247,azul)
  label('U.E. LOLA CARDONA TORRICO',W*.739,3.791,.122,W*.269,.299,azul)
  for(const s of lados){
    const nombre=s<0?'FUNDADO':'2011'
    for(let i=0;i<nombre.length;i++)label(nombre[i],puerta+s*b*.377,4.94-.913*(i+.5)/nombre.length,.112,.171,.84/nombre.length,azul)
  }
  g.ring(puerta,4.463,.068,.431,.437,.067,0x248aa8,19)
  quad([puerta-.343,4.276,.077],[puerta,4.843,.077],[puerta+.343,4.276,.077],[puerta-.343,4.276,.077],0xdaa940)
  label('E  A',puerta,4.205,.094,.477,.149,azul)
  const x=W*.84
  label('Bodas de Oro',x,3.338,.086,1.719,.183,0xaf7640)
  g.ring(x,2.473,.077,.763,.575,.122,0x3b8bbb,23)
  for(const s of lados){
    quad([x+.058*s,2.217,.088],[x+.067*s,2.715,.088],[x+s*.426,2.816,.088],[x+s*.446,2.313,.088],cal)
    for(let j=0;j<3;j++)g.line(x+.061*s,2.364+j*.091,x+.399*s,2.456+j*.091,.113,.028,0x7790a4)
  }
  g.line(x-.113,2.206,x+.402,2.858,.139,.075,0xb78747)
  panel(x,1.719,.057,1.762,.144,0x529abb)
  panel(W*.019,1.119,.135,.278,.374,0xe4bc55)
}

function sfidaPotosi(g,detalle){
  const {W,H,box,panel,label}=g
  const ceniza=0xa4a298
  const x=W*.62,radio=1.748
  if(!detalle){
    zocalo(g,1.398,ceniza)
    g.band(H-.177,.178,.215,0xd9cbb7)
    for(const a of [.049,.34,.632,.876])box(W*a,H-.068,.019,W*.146,.367,.117,0xd9cbb7)
    panel(x,1.512,.055,radio*2,2.91,0x67717a,'cemento')
    g.arch(x,2.931,.214,radio,1.646,.341,0x939694,0x656e76,24,.125)
    for(const s of lados)box(x+s*(radio+.216),3.033,.117,.472,5.936,.239,0x989896)
    panel(x+.611,1.33,.097,.685,2.042,0x312e2b)
    box(x+.618,.254,.143,.801,.293,.273,0x9d9b99)
    for(const a of [.176,.765,.978])box(W*a,4.493,.146,.068,8.668,.073,0x907559)
    for(const a of [.066,.139,.332,.721,.89])g.round(W*a,H-.044,H+.467+g.r()*.43,-1.458,.144,0x767570,.123,8)
  }
  for(const a of [.094,.243,.411,.854]){
    const b=W*.114
    vidrio(g,detalle,W*a,b,3.227)
    ventana(g,detalle,W*a,6.271,b,1.498,0x978673,'cristal',.072,6)
    if(detalle){
      for(let j=0;j<4;j++)panel(W*a,5.79+.34*j,.162,b,.046,0xafa78f)
    }
  }
  if(!detalle)return
  for(const s of lados)for(let j=0;j<14;j++)panel(x+s*(radio+.221),.537+.398*j,.254,.438,.031,0x72695e)
  for(let j=0;j<7;j++){
    const a=(j-3)*.454,h=2.827+Math.sqrt(1-(a/radio)**2)*1.532
    panel(x+a,.121+h/2,.079,.032,h,0x52585b)
  }
  panel(x,6.379,.048,3.078,.804,0xd1ccbd)
  label('SFIDA',x,6.571,.067,2.552,.453,0x5a7d88)
  label('INVERSIONES S.A.',x,6.185,.077,2.784,.165,0x687b84)
  label('PLANTA GALLETERA',x,5.263,.101,3.259,.382,0x858277)
  g.ring(x-.537,2.357,.157,0,0,.187,cal,14)
  label('E',x-.537,2.358,.182,.176,.187,hierro)
  g.line(x-.666,2.496,x-.401,2.213,.193,.041,0xb2362c)
  // Escarapela tricolor suspendida de la clave del arco.
  for(const [i,c] of [0xbd3421,0xe7c134,0x428159].entries()){
    g.ring(x,4.702,.256,.237-i*.072,.249-i*.072,.091,c,18)
    g.line(x-.094+.066*i,4.538,x+.096*i,4.087,.272,.074,c)
  }
  g.box(x-2.761,6.749,.299,.067,2.298,.061,0x584939)
  g.flag(x-2.761,6.949,.487,1.155,1.024,[0xb5362f,0xdbba34,0x22834c])
  for(const a of [.407,.857]){
    panel(W*a,4.771,.079,2.966,.691,0xb47862,'estuco')
    label('Productos',W*a-.937,5.213,.094,.993,.161,0x674c39)
    label('Ferrari Ghezzi',W*a,4.769,.093,2.666,.335,0xe4c073)
  }
  garabato(g,W*.061,W*.123,.621,0x5d5b56,.035)
  garabato(g,W*.26,W*.317,.539,0x676259,.035)
}

function libreriaAbaroa(g,detalle){
  const {W,H,box,label}=g
  if(!detalle){
    zocalo(g,1.038,0xb19779)
    for(const y of [1.063,3.04,H-.162])g.band(y,.081,.124,0x854943)
  }
  vano(g,detalle,W*.143,.97,2.267,nogal)
  ventana(g,detalle,W*.417,1.806,1.19,1.07,nogal,'libros',.084,2)
  vano(g,detalle,W*.736,1.203,2.335,nogal,'libros')
  ventana(g,detalle,W*.604,4.531,2.457,.984,0x833f36,'visillo',.047,4)
  if(!detalle)return
  rejas(g,W*.418,1.788,.236,1.193,1.156,hierro)
  g.ring(W*.735,2.743,.116,0,0,.167,azul,15)
  label('tigo',W*.735,2.734,.148,.263,.124,cal)
  for(const s of lados){
    const nombre=s===1?'BAZAR':'LIBRERÍA',x=W*.735+s*.878
    box(x,1.921,.198,.351,1.439,.294,azul)
    for(let j=0;j<nombre.length;j++)label(nombre[j],x,2.601-1.372*(j+.5)/nombre.length,.357,.218,1.206/nombre.length,0xf4c562)
  }
}

function rosaAbaroa(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    zocalo(g,1.012,0x947c68)
    box(W*.5,4.843,.307,W,H-3.083,.614,0xc78579)
    box(W*.13,6.327,-1.082,W*.256,4.793,2.907,0xc88177)
    box(W*.13,8.771,-1.057,W*.279,.128,2.936,0x8a493b)
    g.band(3.194,.181,.738,0xc47167)
    box(W*.496,6.66,-2.354,W*.636,.128,3.591,0x9b6c54)
  }
  for(const f of [.121,.306]){
    ventana(g,detalle,W*f,1.943,1.163,1.083,hierro,'cortina',.058,3)
    if(detalle)rejas(g,W*f,1.947,.138,1.142,1.073,hierro)
  }
  for(let i=0;i<4;i++)ventana(g,detalle,W*(.145+i*.233),4.935,1.891,1.788,0x572f24,'visillo',.656,3)
  ventana(g,detalle,W*.13,7.683,.868,.754,nogal,'cortina',.403,2)
  vano(g,detalle,W*.485,.974,2.576,nogal,'oficina')
  vano(g,detalle,W*.769,3.131,2.638,0x574941,'metal',0x5d5851)
}

function dobleAzulAbaroa(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    zocalo(g,3.062,0x79849d,'azulejos')
    band(2.976,.459,.639,0xe4d6b8)
    box(W*.679,4.322,.321,W*.631,3.247,.642,0x455f88)
    box(W*.679,6.022,.509,W*.667,.148,.691,0x226842)
    panel(W*.679,4.886,.664,W*.593,1.931,0x91ceff,'espejo')
    box(W*.208,H-.007,-.193,W*.417,.131,.669,cal)
  }else{
    for(let i=0;i<12;i++)box(W*(.384+i*.054),4.878,.711,.052,1.942,.071,cal)
    box(W*.681,5.377,.722,W*.602,.041,.034,cal)
    panel(W*.759,2.365,.198,.342,.314,cal)
    g.ring(W*.759,2.368,.211,.126,.129,.024,0xb8392f)
    g.label('E',W*.759,2.364,.217,.167,.179,hierro)
  }
  for(const i of [.094,.262])ventana(g,detalle,W*i,4.539,1.219,1.529,nogal,'visillo',.075,2)
  ventana(g,detalle,W*.129,1.984,1.149,1.289,cal,'oficina',.039,3)
  vano(g,detalle,W*.336,1.054,2.442,cal,'metal',0xbbbdba)
  vano(g,detalle,W*.744,W*.344,2.56,acero,'cochera',0xb4b5b0)
}

function celesteAbaroa(g,detalle){
  const {W,H,box,band}=g
  if(!detalle){
    zocalo(g,2.829,0x9699a1)
    band(4.117,.101,.472,cal)
    band(H-.069,.166,.512,cal)
    box(W*.186,7.124,-1.017,W*.366,2.382,2.83,0x90bbb5)
    box(W*.185,8.415,-.988,W*.387,.129,2.926,cal)
  }else for(let i=0;i<6;i++)g.ring(W*(.063+.156*i),H+.381,.087,.335,.311,.027,nogal,4)
  ventana(g,detalle,W*.184,7.463,W*.325,1.158,0x724442,'visillo',.417,5)
  for(let i=0;i<4;i++)ventana(g,detalle,W*(.139+.239*i),4.961,1.519,1.353,nogal,'cortina',.063,3)
  for(const a of [.121,.615]){
    ventana(g,detalle,W*a,2.179,1.281,1.244,cal,'cortina',.074,3)
    if(detalle)for(let j=-3;j<=3;j++)box(W*a,2.184+.173*j,.226,1.323,.037,.034,cal)
  }
  vano(g,detalle,W*.373,1.172,2.714,acero,'cortinaMetal',0x858684)
  vano(g,detalle,W*.885,1.152,2.705,nogal)
}

function blancosAroma(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.586,0x967869)
    g.band(H-.123,.187,.361,cal)
    for(let j=0;j<17;j++)panel(W*.5,.611+j*.395,.031,W,.025,0xad5c4b)
    for(let j=0;j<19;j++)box(W-.184,.293+j*.38,.048,j%2?.326:.444,.356,.114,cal)
  }
  for(const f of [.343,.789]){
    ventana(g,detalle,f*W,6.003,.696,1.531,cal,'visillo',.049,2)
    ventana(g,detalle,f*W-.909,6.003,.688,1.531,cal,'visillo',.049,2)
  }
  vano(g,detalle,W*.103,1.029,2.426,cal,'metal',0xddd9cd)
  ventana(g,detalle,W*.337,1.822,1.587,1.427,cal,'cochera',.057,3)
  vano(g,detalle,W*.753,2.904,3.025,cal,'cochera',0xefe1c9)
  if(detalle)for(let j=0;j<7;j++)box(W*.753+(j-3)*.403,2.916,.149,.357,.313,.04,0x473f37)
  caseta(g,detalle,W*.506,.84,1.227,0xbb3f39)
}

function naranjaAbaroa(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    zocalo(g,1.223,0x947761,'cemento')
    for(const y of [2.768,3.974,H-.056])band(y,.118,.047,cal)
    g.arch(W/2,3.034,.202,.611,.573,.212,cal,0x5c4841)
    for(const s of lados)box(W/2+s*.734,2.151,.103,.234,1.862,.216,cal)
    for(let j=0;j<3;j++)box(W/2,.187+.123*j,.31-.091*j,1.509,.12,.599-j*.169,0x847a6c)
  }
  vano(g,detalle,W/2,1.251,2.887,nogal)
  for(const a of [.243,.721]){
    ventana(g,detalle,a*W,2.238,2.156,1.322,nogal,'cortina',.081,4)
    if(detalle)g.frame(a*W,2.238,.238,2.244,1.418,cal,.067,.125)
  }
  if(detalle){
    for(const a of [.565,.591])panel(W*a,1.966,.103,.289,.331,0x9f8969,'metal')
    garabato(g,W*.814,W*.944,1.511,0xc44a31,.064)
  }
}

function triangulosPotosi(g,detalle){
  const {W,H,quad,box}=g
  const calle=g.p.calle==='RODRÍGUEZ',b=calle?W-2.307:W
  if(!detalle){
    zocalo(g,1.233,0x91846a)
    quad([0,1.349,.074],[b,1.349,.074],[b,H-.167,.074],[0,1.349,.074],0x158b8b)
    g.band(H-.073,.139,.182,0xccc1af)
    if(calle)box(W-1.155,1.493,.059,2.242,2.979,.141,0xc39176)
    if(g.p.ochava){
      g.panel(W*.514,1.211,.083,1.064,1.005,0xb8aa99)
      g.line(W*.411,1.493,W*.56,1.314,.096,.211,0xb64230)
      g.line(W*.56,1.314,W*.43,1.193,.096,.211,0xb64230)
      g.line(W*.43,1.193,W*.558,.941,.097,.193,0xb64230)
    }
  }else{
    for(let i=.146;i<W;i+=.153)box(i,H+.061,.083,.024,.11+g.r()*.122,.035,0x8ba79c,.511)
    garabato(g,W*.288,W*.78,.483,0x534334,.066)
  }
  if(calle)vano(g,detalle,W-1.157,1.807,2.57,0x906343,'madera',0xb28c79,.174)
}

function esquinaCalPotosi(g,detalle){
  const {W,H,p,panel,band}=g
  if(!detalle){
    zocalo(g,.696,0x8e715a)
    for(let i=0;i<3;i++)panel(W*(i+.5)/3,2.472,.022,W/3,3.28,i%2?0xc9ada0:0xeadad1,'estuco')
    band(H-.126,.147,.326,0x8c715d)
    band(.829,.071,.112,0xb19981)
  }
  if(p.calle!=='POTOSÍ')return
  const x=W*(p.ochava?.516:.633)
  if(p.ochava)vano(g,detalle,x,1.317,2.916,0xccaca0,'metal',0xb6b19e)
  else ventana(g,detalle,x,1.943,1.198,1.885,0xcbab9e,'metal',.054,2)
  if(!detalle){
    g.box(x,3.184,.09,1.981,.243,.178,0xc6a296)
    for(const s of lados)g.box(x+s*.807,1.938,.075,.214,2.312,.145,0xefd4c2)
  }
  if(detalle){
    for(let i=0;i<24;i++){
      const a=g.r()*W
      if(Math.abs(x-a)<.895)continue
      panel(a,1.135+1.746*g.r(),.044,.084+.214*g.r(),.103+.243*g.r(),g.r()<.5?0x93745f:0xcda38b)
    }
  }
}

export const casasAbaroa={
  unidadAbaroa,sfidaPotosi,libreriaAbaroa,rosaAbaroa,dobleAzulAbaroa,
  celesteAbaroa,blancosAroma,naranjaAbaroa,triangulosPotosi,esquinaCalPotosi,
}
