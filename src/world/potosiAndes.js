import { ventana } from './carpinteria'
import { cal, hierro, lados, nogal, garabato, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz, colgante, guarda, letrasVerticales, tejado } from './potosiCasas'
import { desconchon } from './potosiNorteLiraOeste'

const plata=0xb6a991, blanco=0xe9e5dd, cedro=0x543326, rojo=0xb24336, oro=0xe4b242, tinta=0x264572

// Portones de cuarterones y sobreluz de vidrio. Los de la casa verde
// se pintaron hasta los marcos. El de al lado conserva los herrajes.
function cuarterones(g,detalle,x,b,h,c,n=2,vidrio=.354){
  const {panel,box,frame}=g
  const a=h-vidrio
  if(!detalle){
    panel(x,.15+h/2,.052,b+.173,h+.13,0x483228)
    panel(x,.15+a/2,.071,b,a,c)
    if(vidrio)panel(x,.15+h-vidrio/2,.075,b,vidrio,0x71614e,'visillo')
    box(x,.152,.109,b+.201,.093,.238,0x8c826c)
    return
  }
  frame(x,.15+h/2,.118,b,h,c,.055,.101)
  for(let i=1;i<n;i++)box(x+b*(i/n-.5),.15+a/2,.104,.051,a,.057,cedro)
  for(let j=0;j<n;j++){
    const t=x+b*((j+.5)/n-.5)
    for(let k=0;k<3;k++)frame(t,.15+(k+.5)*a/3,.139,b/n-.188,a/3-.177,c,.043,.057)
  }
  if(vidrio){
    box(x,.16+a,.102,b,.059,.068,c)
    for(let i=-1;i<=1;i++)box(x+i*b/4,.16+h-vidrio/2,.117,.043,vidrio,.048,c)
  }
  box(x+.087,1.164,.121,.135,.036,.078,0xae9067)
}

function adobeJoyas(g,detalle){
  const {W,H,box,panel,label}=g
  const t=W*.816,x=W*.232,a=.671*W
  tejado(g.plano(0,0,t,0),detalle,{alto:1.387,tono:0x987058,d:.557})
  const f=g.plano(t,.289,W,.289)
  tejado(f,detalle,{alto:1.479,tono:0x97745e,d:.477,y:H+.172})
  if(!detalle){
    box((t+W)/2,(H+.172)/2,.13,W-t,H+.172,.334,0xaa9675)
    panel(t/2,H/2,.009,t,H,0xb2a38c,'estuco')
    for(let y=.936;y<4;y+=.52){
      panel(t/2,y,.024,t,.029,0xe3cba1)
      f.panel(f.W/2,y,.033,f.W,.029,0xe1d1ad)
    }
    zocalo(g,.706,0xb19074,'piedra',.017)
    f.panel(f.W/2,.449,.027,f.W,.689,0x93725d,'piedra')
    box(x,1.491,.022,1.544,2.727,.066,0x8d7a64)
    panel(x,1.131,.067,1.368,1.919,0xbc7b58,'ladrillo')
    panel(x,2.471,.072,1.458,.711,0xbaa78e,'estuco')
  }
  vano(g,detalle,a,1.271,2.662,nogal,'madera',0xb47755)
  if(!detalle)return
  label('JOYERÍA',x,2.602,.094,1.347,.185,hierro)
  label('GUSSI',x,2.311,.094,1.124,.203,0xb68742)
  for(let i=0;i<14;i++){
    const u=x+(g.r()-.5)*1.349
    desconchon(g,u,.229+g.r()*1.571,.066+g.r()*.32,.135,.079,0x897769)
  }
  garabato(g,.092,.158*W,1.526,0xa33731,.055)
  garabato(g,.374*W,.521*W,1.239,0x685b47,.055)
  garabato(g,a-.553,a+.571,1.627,0xb5aaa0,.097)
  garabato(f,.114,f.W-.172,1.462,0x696058,.052)
}

function andesDryPotosi(g,detalle){
  const {W,H,box,panel,label,band}=g
  const c=0xe5bba9,m=0x502e26,d=.802
  const joyeria=W*.092,limpieza=W*.271,puerta=W*.498,tienda=W*.708,ropa=W*.88
  if(!detalle){
    zocalo(g,.743,0x9e9582)
    box(W/2,(H+3.524)/2,d/2,W,H-3.524,d,c)
    box(.313*W,4.055,d+.042,.227*W,1.082,.133,0xe3b4a2)
    band(4.693,.093,.993,0xefc2a2)
    box(W*.31,7.584,d,.617*W,.109,.387,0xeec3a7)
    for(const u of [.038,.181,.318,.621,.762,.956])box(u*W,3.399,.351,.221,.31,.686,0xd69273)
    panel(limpieza,2.119,.026,3.311,2.556,0xebe3d7,'estuco')
    panel(limpieza,1.436,.049,1.359,2.631,0x362c26)
    panel(limpieza,1.219,.058,1.249,1.891,0x64564a,'telas')
    box(limpieza,.144,.109,1.464,.103,.249,0x847062)
    for(const s of lados)panel(tienda+s*1.176,1.925,.022,.89,2.137,0xf2e8d2,'estuco')
  }
  cuarterones(g,detalle,joyeria,1.105,2.285,0x734734,2,0)
  cuarterones(g,detalle,puerta,1.302,2.825,0x59352a,2,0)
  for(const s of lados){
    const x=puerta+1.061*s
    if(!detalle){
      panel(x,1.923,.046,.819,2.094,0xad9479,'madera')
      box(x,.853,.092,.866,.095,.216,plata)
    }else g.frame(x,1.923,.108,.743,2.01,cedro,.046,.056)
  }
  cuarterones(g,detalle,tienda,1.295,2.821,cedro,2,0)
  ventana(g,detalle,ropa,1.969,1.846,1.81,cedro,'ropa',.056,2)
  for(const [u,b,n] of [[.109,2.061,4],[.285,1.282,2],[.504,3.007,5],[.818,4.254,9]]){
    ventana(g,detalle,W*u,5.472,b,1.32,m,'cortina',d+.029,n)
  }
  for(const [u,b,material] of [[.158,3.547,'visillo'],[.456,3.182,'cortina']]){
    ventana(g,detalle,W*u,8.188,b,1.06,m,material,d+.037,6)
  }
  if(!detalle)return
  box(joyeria,2.834,.129,1.772,.716,.204,tinta)
  label('J O Y E R Í A',joyeria,3.069,.255,1.437,.094,cal)
  guarda(g,'NANCY',joyeria,2.833,.252,1.041,.205,oro)
  label('ORO Y PLATA',joyeria,2.576,.258,1.489,.069,oro)
  label('LIMPIEZA',limpieza,3.246,.051,1.784,.231,rojo)
  label('ANDES DRY CLEANERS',limpieza,3.012,.052,3.038,.141,rojo)
  for(const s of lados){
    const x=limpieza+1.147*s
    const palabras=s<0?['LAVADO','A','VAPOR']:['LIMPIEZA','EN','SECO']
    palabras.forEach((t,i)=>label(t,x,2.416-i*.37,.052,.829,.217,rojo))
    const descripcion=s<0?['ROPA','TRABAJO','Overoles','Térmicos','Chalecos','Camisas','Pantalón','Ropa de','agua']:['ROPA','DEPORTIVA','Camisolas','Sudaderas','Pantalones','Cortos','Busos','Parkas','Medias']
    descripcion.forEach((t,i)=>label(t,tienda+s*1.176,2.846-i*.215,.055,.75,i<2?.169:.114,[0x25684e,rojo,tinta][(i%3+(s<0?0:1))%3]))
  }
  const x=W*.809
  box(x,4.078,d+.122,4.051,1.099,.168,0xc9d47b)
  panel(x+1.605,4.078,d+.217,.829,1.071,0xde855e)
  label('FÁBRICA DE ROPA DEPORTIVA',x-.409,4.493,d+.242,2.873,.103,hierro)
  guarda(g,'Cadeport',x-.409,4.154,d+.239,2.928,.458,cal,hierro)
  label('La Casa del Deportista',x-.409,3.721,d+.245,2.829,.115,0x434133)
  for(const s of lados){
    const t=x+1.584+s*.197,y=4.116+s*.151
    g.ring(t,y,d+.253,0,0,.129,cal)
    for(let i=-1;i<=1;i++)g.ring(t+.092*i,y+.197,d+.254,0,0,.036,cal)
    box(t,y-.189,d+.25,.107,.187,.027,cal)
  }
  box(ropa,2.849,.139,1.936,.345,.105,0xbbb199)
  for(let i=-13;i<=13;i++)panel(ropa+.069*i,2.849,.207,.015,.33,cal)
  garabato(g,joyeria+.698,limpieza-.829,1.523,0x76433b,.081)
}

// Cornisa de dos alturas, acanaladuras y portada. La junta erosionada
// continúa por las dos casas aunque cambian los colores del revoco.
function moldura(g,detalle,x,y,b,c){
  const {box}=g
  if(!detalle){
    box(x,y,.111,b,.227,.261,c)
    box(x,y+.126,.151,b,.084,.325,c)
    box(x,y-.137,.078,b,.077,.23,c)
  }else{
    for(const h of [.056,-.061])box(x,y+h,.246,b,.032,.048,plata)
  }
}
function portada(g,detalle,x,b,h,c){
  if(!detalle){
    for(const s of lados)g.box(x+s*(b/2+.173),h/2+.124,.067,.271,h,.191,c)
    g.box(x,h+.223,.062,b+.596,.296,.193,c)
    g.box(x,h+.416,.09,b+.726,.128,.215,c)
  }
  if(detalle)g.box(x,h+.468,.211,b+.764,.032,.068,plata)
}
function rejaTijera(g,x,b,h,c){
  const n=Math.ceil(b/.153)
  for(let i=0;i<=n;i++){
    const t=x+b*(i/n-.5)
    g.box(t,.153+h/2,.198,.032,h,.047,c)
    if(i<n)for(const u of [.286,.804]){
      for(const s of lados)g.line(t,.153+u*h+s*.159,t+b/n,.153+u*h-s*.159,.232,.024,c)
    }
  }
  for(const y of [.153,h+.153])g.box(x,y,.201,b+.029,.047,.042,c)
}

function juliosPotosi(g,detalle){
  const {W,H,box,panel,label,band}=g
  const p=.301*W,t=.505*W,x=.797*W
  if(!detalle){
    panel(W*.288,1.887,.013,W*.576,3.713,0xe6dfd4,'estuco')
    zocalo(g,.641,0xa59683,'piedra',.022)
    band(H-.043,.091,.195,0xe0d6bc)
    panel(x,1.604,.061,2.032,2.832,0xe8e0cc,'cortinaMetal')
    box(x,3.193,.067,2.134,.393,.174,blanco)
    box(x,3.831,.122,2.482,.871,.152,blanco)
  }
  cuarterones(g,detalle,p,1.311,3.029,0xd1cbc1,2,.616)
  cuarterones(g,detalle,t,1.001,3.048,0xd4cfc4,1,.394)
  portada(g,detalle,p,1.314,3.086,blanco)
  moldura(g,detalle,W/2,4.684,W,0xd1c3ae)
  if(!detalle)return
  rejaTijera(g,x,2.279,2.807,blanco)
  for(let i=0;i<9;i++){
    const u=W*.603+g.r()*.041
    desconchon(g,u,.749+g.r()*1.534,.133+.219*g.r(),.179+g.r()*.411,.046,i%2?0xc8b3a1:0xb59575)
  }
  for(let i=0;i<28;i++)desconchon(g,W*(.022+.944*g.r()),4.51+g.r()*.158,.054+g.r()*.148,.032+g.r()*.11,.317,0x8d8472)
  panel(p,2.734,.127,1.251,.044,0x876b4f)
  g.ring(p+1.087,3.155,.041,0,0,.104,hierro)
  label('1534',p+1.087,3.155,.055,.167,.063,oro)
  for(const [i,l] of [..."Julio's"].entries()){
    const u=x-1.042+i*.137,y=3.663+i*.057
    label(l,u+.012,y-.014,.212,.184,.207,hierro)
    label(l,u,y,.221,.184,.213,rojo)
  }
  label('HAIR STYLIST',x+.019,3.726,.222,.681,.067,hierro)
  label('UNISEX',x+.019,3.592,.222,.579,.1,hierro)
  const k=x+.742
  for(const s of lados){
    const a=k+.093*s
    g.ring(a,3.931,.219,.167,.195,.029,hierro)
    for(let i=0;i<=6;i++){
      const q=a+s*(.115+.037*Math.sin(i*2.872))
      g.ring(q,4.131-i*.087,.225,.057,.064,.032,hierro,7)
    }
    g.line(a,3.755,a+.247*s,3.638,.233,.036,hierro)
  }
}

function exactusPotosi(g,detalle){
  const {W,H,box,panel,band}=g
  const p=W*.158,x=W*.451,l=W*.715,t=W*.885
  if(!detalle){
    zocalo(g,.668,0xa87b5e)
    band(H-.057,.139,.225,0x94856e)
    panel(W/2,H-.641,.015,W,1.287,0xd2b795,'estuco')
    panel(l,1.693,.053,1.673,1.897,0xaa8a6d,'cortinaMetal')
    box(l,.727,.122,1.824,.117,.222,0xa98970)
  }
  cuarterones(g,detalle,p,1.816,2.522,0x644237,4,0)
  cuarterones(g,detalle,x,1.219,3.016,0x56372f,2,.536)
  vano(g,detalle,t,1.476,2.525,0x7f6550,'cortinaMetal',0x96745c)
  portada(g,detalle,x,1.219,3.021,0xe5d9c6)
  moldura(g,detalle,W/2,4.412,W,0xc5af90)
  if(!detalle)return
  for(let i=0;i<41;i++){
    const u=W*(.025+.95*g.r())
    desconchon(g,u,4.478+.067*g.r(),.141+.238*g.r(),.056+.167*g.r(),.32,0x91806a)
  }
  for(const u of [x-1.171,x+1.211,x+1.643])cajaLuz(g,u,1.953)
  for(const s of lados)g.line(p+1.743+.045*s,1.904,p+2.508+.044*s,1.029,.053,.034,nogal)
  g.ring(p+1.546,2.057,.057,.135,.247,.034,nogal)
  for(const u of [p-1.111,p+1.111]){
    panel(u,1.418,.046,.228,2.504,cal)
    letrasVerticales(g,'RELOJERÍA',u,1.408,.071,2.317,.194,0xa02823)
  }
  panel(t-.934,1.435,.059,.315,2.594,0x285371)
  letrasVerticales(g,'EXACTUS',t-.934,1.436,.085,2.351,.259,cal)
  colgante(g,p+.941,4.31,1.14,1.035,0x573856,(f,a,y,d)=>{
    for(const s of lados){
      letrasVerticales(f,s>0?'RÍA':'JOYE',a+.379*s,y,d+.009,.832,.151,oro)
      f.ring(a+s*.096,y,d,.118,.146,.04,oro)
    }
  })
  box(.157,2.263,.11,.093,4.335,.131,0x8b7357)
}

function sportWorldPotosi(g,detalle){
  const {W,H,box,band,panel,quad,label}=g
  if(!detalle){
    zocalo(g,.635,0x8f8173)
    band(.788,.171,.031,oro)
    for(let y=1.344;y<4.2;y+=.496)band(y,.018,.026,0xf2bd5d)
    band(H-.089,.147,.403,0x8a5543)
    box(W-.133,2.183,.152,.078,4.32,.081,0x614738)
    panel(.129*W,1.458,.051,1.742,2.716,0xd1baa3,'ropa')
    panel(.129*W,2.878,.047,1.769,.381,0x91775c,'cortina')
    panel(.129*W-.517,1.387,.074,.639,2.443,0xb89477,'madera')
    panel(.652*W,1.578,.059,2.034,2.869,0x906f60,'cortinaMetal')
  }
  moldura(g,detalle,W/2,H-.323,W,oro)
  for(const [i,u] of [.129,.364,.652,.899].entries()){
    const x=u*W,b=[1.774,1.106,2.067,1.128][i]
    if(i%2)cuarterones(g,detalle,x,b,2.854,cedro)
    if(!detalle){
      for(const s of lados)box(x+s*(b/2+.103),1.576,.083,.115,2.927,.178,0xc69839)
      if(i!==2){
        quad([x-.109,3.071,.077],[x+.109,3.071,.077],[x+.175,3.528,.077],[x-.175,3.528,.077],oro)
        box(x,3.531,.092,.441,.065,.171,oro)
      }
    }else{
      panel(x+b/2+.431,2.622,.064,.173,.101,plata)
      if(i===2)rejaTijera(g,x,b+.204,2.777,0x282e2e)
    }
  }
  if(!detalle)return
  const x=.129*W
  box(x,2.701,.154,1.699,.279,.097,blanco)
  label('PENALTY',x-.219,2.701,.217,1.078,.199,hierro)
  for(let i=0;i<5;i++)panel(x+.517+i*.021,2.791-i*.04,.212,.547-i*.082,.032,rojo)
  colgante(g,.285,4.752,1.483,1.241,0xecc886,(f,x,y,d)=>{
    f.label('SPORT',x,y+.358,d,1.31,.263,rojo)
    f.label('WORLD',x,y+.067,d,1.319,.267,rojo)
    f.label('ARTÍCULOS',x,y-.249,d,1.167,.145,hierro)
    f.label('DEPORTIVOS',x,y-.465,d,1.217,.145,hierro)
  })
  colgante(g,W-.374,4.581,1.542,.653,0x9a5540,(f,x,y,d)=>{
    f.panel(x-.587,y,d,.352,.588,0xc9c285)
    f.ring(x-.578,y,d+.013,.094,.131,.036,tinta)
    f.label('VICEN',x+.181,y+.079,d,1.045,.225,tinta)
    f.label('DEPORTES',x+.188,y-.149,d,1.032,.132,cal)
  })
  garabato(g,W*.227,W*.291,1.068,0xb98969,.045)
}

function ocreFinalPotosi(g,detalle){
  const {W,H,band,panel,box}=g
  if(!detalle){
    zocalo(g,.667,0xa16b4e)
    band(H-.084,.156,.164,0x975b36)
    band(H-.471,.683,.093,0xe7dcc1)
    band(H-.808,.093,.171,0x9f5e33)
    for(let j=0;j<4;j++)panel(W*(j+.5)/4,2.435,.013,W/4,3.251,0xd39e69,'estuco')
  }
  cuarterones(g,detalle,W*.351,1.191,2.829,0xab7450)
  for(const u of [.577,.854]){
    const x=u*W
    if(!detalle){
      panel(x,1.578,.037,1.902,2.927,0x804827)
      panel(x,1.562,.053,1.769,2.783,0xba8459)
    }else{
      for(let i=0;i<33;i++)panel(x,.207+i*.077,.067,1.769,.013,0x8c5c39)
      for(let i=-11;i<=11;i++)panel(x+i*.077,2.824,.073,.026,.261,0x9e673f)
      g.frame(x,1.552,.122,1.79,2.849,0x905b3c,.074,.103)
      box(x,1.172,.086,.061,.171,.049,0xc5af94)
    }
  }
  if(!detalle)return
  cajaLuz(g,W*.457,1.417)
  box(W*.452,2.792,.09,.022,2.339,.033,0x8a694e)
  for(let i=0;i<42;i++){
    const u=W*(.022+.955*g.r())
    desconchon(g,u,3.13+g.r()*.468,.018+g.r()*.044,.128+g.r()*.313,.042,0xdcb680)
  }
}

export const casasAndes={adobeJoyas,andesDryPotosi,juliosPotosi,exactusPotosi,sportWorldPotosi,ocreFinalPotosi}
