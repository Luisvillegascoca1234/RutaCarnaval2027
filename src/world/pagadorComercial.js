import { ventana } from './carpinteria'
import { banderola } from './localesCentro'
import { cal, hierro, lados, nogal, garabato, vano, zocalo } from './potosiNorteCasas'

const azul=0x26578d,naranja=0xd87529,rojo=0xbc2e36,blanco=0xede8df

// Los muestrarios de pisos salen hasta el borde de los dos accesos.
// La franja central del balcón conserva el retranqueo para la baranda.
function hormipret(g,detalle){
  const {W,H,box,panel,label,band}=g
  if(!detalle){
    zocalo(g,3.396,0x92a494,'azulejos')
    panel(.786*W,1.836,.024,.42*W,3.402,0x335c7b)
    band(H-.163,.197,.819,0xd6c6a9)
    band(3.657,.137,.811,0xe2d7c1)
    for(const [a,b] of [[0,.232],[.539,1]])box(W*(a+b)/2,(H+3.694)/2,.366,W*(b-a),H-3.694,.739,0xdb8c89)
    for(const [f,c] of [[.662,naranja],[.881,0x537f9e]])panel(W*f,3.177,.084,W*.208,.496,c)
    panel(W*.616,3.179,.088,W*.117,.483,rojo)
  }else{
    label('AGENCIA  OFICIAL',W*.663,3.182,.116,W*.181,.247,cal)
    label('JEMCO',W*.882,3.179,.104,W*.143,.261,cal)
    banderola(g,W*.248,4.52,'HORMIPRET','amarillo',false,1.658)
    for(let i=0;i<=8;i++){
      const x=W*(.232+i*.0383)
      box(x,4.317,.702,.042,1.116,.047,0x77574f)
      panel(x+.049,4.209,.731,.251,.235,0x76584d)
    }
    for(const y of [3.883,4.474,4.841])box(W*.386,y,.718,W*.311,.045,.062,0x60493e)
    for(let i=0;i<8;i++)box(W*(.263+.036*i),1.564,.136,.049,2.763,.047,hierro)
    for(const y of [1.219,2.708])panel(W*.389,y,.143,W*.263,.048,hierro)
    for(const [f,n] of [[.541,3],[.77,4],[.978,1]])for(let i=0;i<n;i++){
      const y=.711-.111*i,x=W*f+i*.092
      box(x,y,.298+i*.113,.676,2*y-.32,.076,[0xceab7e,0xdfdace,0x98643e,0x968c80][i],-.097)
      panel(x,y,.374+i*.113,.617,2*y-.379,0xd8b496,i%2?'baldosa':'azulejos')
    }
  }
  for(const [f,b,m,c] of [[.125,.172,'oficina',0xe9d2b2],[.391,.26,'metal',0x685f56],
    [.666,.183,'ferreteria',cal],[.882,.182,'ferreteria',0xa1bfd7]])
    vano(g,detalle,W*f,W*b,2.74,nogal,m,c)
  for(const [f,b] of [[.12,.188],[.657,.194],[.878,.194]])
    ventana(g,detalle,W*f,5.699,W*b,1.896,0x715953,'visillo',.776,4)
  ventana(g,detalle,W*.386,5.32,W*.239,2.909,nogal,'visillo',.056,4)
}

function carretillas(g,a){
  const {line,box,ring,quad}=g
  for(const [i,c] of [0x347234,0x317338,0x973637].entries()){
    const y=.481+i*.432,x=a+i*.119
    box(x,y-.071,.407,1.147,.092,.539,c)
    for(const s of lados){
      line(x+s*.48,y-.084,x+s*.68,y+.274,.731,.061,hierro)
      box(x+s*.634,y+.256,.431,.057,.065,.546,0x5c6355)
    }
    line(x+.377,y-.109,x+.986,y+.118,.691,.047,hierro)
    ring(x-.591,y-.146,.487,0,0,.204,hierro,11)
    ring(x-.59,y-.146,.495,0,0,.112,i===1?rojo:naranja,9)
    quad([x-.449,y-.029,.7],[x+.472,y-.029,.7],[x+.64,y+.245,.7],[x-.596,y+.245,.7],c)
  }
  for(const s of lados)box(a+1.312+s*.294,1.454,.553,.058,2.681,.097,0xc6c2b3,.196)
  for(let i=0;i<8;i++)box(a+1.312,.319+i*.322,.33+i*.062,.573,.071,.086,0xc6c2b3)
}

function emisaPagador(g,detalle){
  const {W,H,box,panel,quad,band,label}=g
  const azulObra=0x316392,tiza=0xede5d5,acero=0x938b7d
  if(!detalle){
    band(H-.121,.216,.926,0xbfb59c)
    band(5.559,.173,.943,tiza)
    box(W/2,(5.589+H)/2,.387,W,H-5.589,.792,tiza)
    for(const [f,c] of [[.033,azulObra],[.019,0x92c4cf],[0,azulObra]]){
      const a=W*(.351+f),b=W*(.58+f)
      quad([0,5.633,.85-f],[a,5.633,.85-f],[b,H-.208,.85-f],[0,H-.208,.85-f],c)
    }
    zocalo(g,3.581,0xab9986,'baldosa')
    for(let i=0;i<55;i++)panel(W*(i+.5)/55,1.911,.025,.022,3.445,0x706860)
    for(let i=0;i<4;i++)panel(W*(.328+.188*i),4.455,.133,W*.157,1.067,i===3?0x242521:0xae9781,i===3?'ferreteria':'malla')
    panel(W*.884,4.086,.177,W*.161,1.22,0x272620)
    panel(W*.783,5.532,.977,W*.398,.489,cal)
    panel(W*.292,3.219,.176,W*.138,.528,azul)
    panel(W*.503,3.197,.177,W*.148,.53,0x9f3347)
  }else{
    label('Empresa Comercial Fernández',W*.78,5.519,.996,W*.367,.29,rojo)
    label('CEMENTO',W*.128,9.637,.898,W*.095,.223,cal)
    label('EMISA',W*.131,9.201,.903,W*.169,.531,cal)
    label('SOLIDEZ Y CONFIANZA',W*.132,8.797,.912,W*.177,.182,cal)
    for(const s of lados)g.line(W*(.132+s*.083),9.604,W*.132,10.423,.907,.118,cal)
    label('SOBO',W*.618,9.391,.906,W*.088,.462,hierro)
    label('PRET',W*.705,9.391,.906,W*.082,.462,0x9a2933)
    label('PREFABRICADOS SOBOCE',W*.666,8.931,.905,W*.184,.212,hierro)
    for(const s of lados)quad([W*.539,9.341,.913],[W*.524,9.341+s*.428,.913],
      [W*.561,9.341+s*.428,.913],[W*.549,9.341,.913],0xa6353e)
    label('COMERCIAL',W*.885,4.238,.186,W*.087,.154,cal)
    label('JUANITA',W*.885,3.908,.189,W*.075,.266,cal)
    label('TRUPER',W*.884,4.546,.187,W*.104,.272,naranja)
    label('SOBOPRET',W*.302,1.769,.194,W*.095,.287,cal)
    banderola(g,W*.799,4.161,'TRUPER','negro')
    carretillas(g,W*.711)
  }
  for(const [f,b,m,c] of [[.107,.107,'metal',acero],[.299,.143,'ferreteria',cal],[.503,.141,'oficina',cal],
    [.69,.148,'cochera',0xc3c1b6],[.884,.14,'ferreteria',cal]])
    vano(g,detalle,W*f,W*b,2.859,acero,m,c,.055)
  for(const y of [7.344,11.029])for(let j=0;j<4;j++)
    ventana(g,detalle,W*(.307+j*.192),y,W*.155,1.611,0xaca590,'visillo',.88,5)
}

function maquiconstPagador(g,detalle){
  const {W,H,panel,label}=g
  if(!detalle){
    zocalo(g,.958,0xb69f83)
    g.band(H-.146,.242,.351,0x74644d)
    panel(W*.639,1.881,.044,W*.31,1.441,0xbcdfdb,'cristal')
    panel(W*.446,3.237,.043,W*.673,.62,0xe7daac,'estuco')
    panel(W*.257,1.576,.025,W*.414,2.855,0xb2a190,'estuco')
  }else{
    g.frame(W*.639,1.881,.14,W*.314,1.441,0x475353)
    for(const i of [-1,0,1])panel(W*(.639+i*.095),1.881,.073,.046,1.439,hierro)
    panel(W*.639,1.892,.078,W*.312,.046,hierro)
    label('20 AÑOS DE EXPERIENCIA',W*.524,3.722,.069,W*.647,.171,blanco)
    label('MAQUICONST',W*.446,3.226,.067,W*.635,.438,0x684337)
    garabato(g,.086,W*.14,1.775,0x524d51,.086)
  }
  vano(g,detalle,W*.298,1.662,2.654,0x554132,'malla',0x2a6b86)
}

// El BCP y el punto promocional del Banco Fortaleza comparten
// la planta baja del inmueble de los dos vidrios corridos.
function sucursalesPagador(g,detalle){
  const {W,H,box,band,panel,label}=g
  const azulBanco=0x203f70
  if(!detalle){
    panel(W*.733,1.797,.016,W*.526,3.441,0xd6805e)
    panel(W*.733,.678,.039,W*.524,1.133,azulBanco)
    box(W/2,(H+3.487)/2,.368,W,H-3.487,.751,0xdcd4c4)
    for(const y of [4.581,H-.163])band(y,.133,.869,0xa99978)
    for(const [f,b] of [[.23,.249],[.723,.484]])panel(W*f,4.044,.799,W*b,.967,azulBanco)
    panel(W*.247,2.93,.253,W*.413,.447,azulBanco)
    for(const [x,y,b,h,d] of [[.293,4.042,.12,.935,.805],[.408,2.928,.083,.439,.259]]){
      panel(W*x,y,d,W*b,h,0xc94a22)
      g.quad([W*(x-b),y-h/2,d+.007],[W*x,y,d+.007],[W*(x-b),y+h/2,d+.007],[W*(x-b),y,d+.007],azulBanco)
    }
  }else{
    label('BCP',W*.193,4.039,.825,W*.104,.398,cal)
    label('Banco de Crédito    BCP',W*.208,2.941,.278,W*.301,.172,cal)
    label('Banco Fortaleza',W*.727,4.053,.825,W*.412,.418,naranja)
    label('PUNTO PROMOCIONAL',W*.86,4.398,.827,W*.171,.107,cal)
    label('PRÉSTAMOS',W*.89,3.72,.826,W*.112,.109,cal)
    g.grille(W*.773,1.528,.211,W*.264,2.673,.389,azulBanco)
    for(const s of lados)box(W*.773+s*W*.137,1.478,.17,.072,2.779,.134,azulBanco)
  }
  vano(g,detalle,W*.224,W*.292,2.518,0x765e48,'oficina')
  vano(g,detalle,W*.773,W*.266,2.727,azulBanco,'malla',0x335989)
  for(const y of [5.939,9.237])ventana(g,detalle,W*.501,y,W*.889,1.957,0xc7bfad,'cortina',.793,11)
}

function deliziaPagador(g,detalle){
  const {W,H,box,band,panel,label}=g
  const gris=0x948a78,tiza=0xe1dbc7
  if(!detalle){
    zocalo(g,.835,gris)
    band(4.588,.163,.217,0xb8af99)
    band(H-.088,.153,.232,tiza)
    for(const x of [.334,.724])box(W*x,H-.043,.089,W*.209,.376,.22,tiza)
    panel(W*.792,2.621,.021,W*.416,3.454,0xc8bda3,'estuco')
    panel(W*.107,3.604,.077,W*.168,1.096,rojo)
    panel(W*.287,1.814,.086,W*.116,.569,rojo)
    panel(W*.701,3.393,.077,W*.15,1.43,cal)
    panel(W*.708,1.818,.043,W*.135,1.802,cal,'abarrotes')
    panel(W*.708,2.113,.067,W*.135,1.148,0x934236,'cortinaMetal')
    panel(W*.88,3.207,.064,W*.124,.582,0x343433)
    panel(W*.827,1.796,.06,W*.055,1.532,0xe0a25a,'afiches')
    for(const i of [0,1])panel(W*.969,2.121-i*.888,.044,W*.059,.829,i?0x42718a:azul)
    g.arch(W*.51,3.171,.139,1.134,.764,.118,tiza,0x665650,14,.071)
  }else{
    for(const [f,h,d,b,a] of [[.115,3.603,.107,.124,.298],[.291,1.812,.123,.091,.224]]){
      label('CHEFCITO',W*f,h,d,W*b,a,cal)
      g.ring(W*(f-b*.57),h,d,.302,.322,.041,cal)
    }
    label('Delizia',W*.701,3.393,.124,W*.125,.452,azul)
    g.ring(W*.701,3.393,.116,W*.07,.432,.047,rojo)
    label('COMERCIAL PERALTA',W*.882,4.137,.086,W*.182,.203,hierro)
    label('AGENCIA',W*.882,3.793,.086,W*.093,.244,rojo)
    label('TEC-COM',W*.883,3.205,.089,W*.109,.277,cal)
    for(const i of [0,1])label(i?'entel':'tigo',W*.969,2.121-i*.888,.071,W*.05,.209,cal)
    for(const i of [1,2,3,4,5,6,7])g.line(W*.51,3.181,W*.51+1.091*Math.cos(i*Math.PI/8),
      3.181+.746*Math.sin(i*Math.PI/8),.149,.039,cal)
    for(let i=0;i<7;i++)box(W*.708+(i-3)*.337,1.508,.134,.027,1.085,.034,hierro)
    banderola(g,W*.533,4.558,'EALM','azul',false,1.882)
  }
  for(const [f,b,h,m,c] of [[.099,.078,2.988,'abarrotes',cal],[.287,.14,2.746,'cortinaMetal',0xe5e0d4],
    [.51,.119,3.009,'cochera',0xe9e7db],[.899,.095,2.697,'ferreteria',cal]])
    vano(g,detalle,W*f,W*b,h,f===.899?nogal:tiza,m,c)
  for(const f of [.093,.298,.502,.696,.91]){
    const x=f*W
    ventana(g,detalle,x,6.337,1.139,2.035,nogal,'visillo',.055,2)
    if(!detalle)box(x,4.793,.143,1.24,.099,.224,tiza)
    if(detalle)for(let i=-2;i<=2;i++){
      g.round(x+i*.217,4.827,5.019,.15,.071,tiza,.035,6)
      g.round(x+i*.217,5.019,5.237,.15,.035,tiza,.063,6)
    }
  }
}

function puestoBoston(g,detalle){
  const {W,H,box,panel}=g
  const a=W*.578
  if(!detalle){
    zocalo(g,.969,0x526555)
    g.band(H-.184,.25,.577,0xb3664c)
    panel(a,1.834,.047,W*.712,2.217,cal,'abarrotes')
    box(a,.933,.193,W*.736,.142,.395,0xc9b797)
    box(a,1.646,.48,.047,1.734,.047,0x625b4c)
    const borde=(i,r,h)=>[a+r*Math.cos(i*Math.PI/5),h,.577+r*Math.sin(i*Math.PI/5)]
    for(let i=0;i<10;i++){
      const c=[rojo,azul,0xe9b52d,0x396e55,0xe1c96d][i%5]
      g.quad(borde(i,0,2.917),borde(i,.921,2.548),borde(i+1,.921,2.548),borde(i+1,0,2.917),c)
      g.quad(borde(i,.921,2.548),borde(i,.921,2.426),borde(i+1,.921,2.426),borde(i+1,.921,2.548),c)
    }
  }else{
    for(let j=0;j<7;j++)box(a+(j-3)*.206,1.081,.237,.204,.169,.234,j%2?naranja:azul)
    for(let j=0;j<19;j++)box(W*(j+.5)/19,H-.136,.362,.092,.182,.716,0xba7656,.184)
  }
}

function electroPagador(g,detalle){
  const {W,H,box,band,panel,label}=g
  const granate=0x9c4a42
  if(!detalle){
    zocalo(g,1.085,granate,'baldosa')
    box(W/2,(H+3.183)/2,.416,W,H-3.184,.851,0xefd7cd)
    for(const y of [3.25,H-.093])band(y,.157,.961,granate)
    panel(W*.791,3.561,.866,W*.247,.497,0x695243)
    panel(W*.42,1.978,.132,W*.225,1.398,0xebe7df,'cortinaMetal')
  }else{
    label('ELECTRO',W*.791,3.567,.886,W*.214,.227,cal)
    label('VENTA DE ARTÍCULOS',W*.42,1.662,.148,W*.201,.146,hierro)
    label('ELÉCTRICOS',W*.42,1.429,.151,W*.158,.154,hierro)
  }
  vano(g,detalle,W*.117,1.039,2.657,granate,'porton',0xc77f73)
  vano(g,detalle,W*.421,W*.227,2.633,cal,'metal',cal)
  vano(g,detalle,W*.789,W*.158,2.623,cal,'oficina')
  for(const s of lados){
    const x=W*(.5+s*.244)
    ventana(g,detalle,x,5.184,W*.444,1.567,granate,'visillo',.877,7)
    if(detalle)for(let j=0;j<3;j++)panel(x+W*(j-1)*.126,4.847,.957,W*.064,.048,granate)
  }
}

export const comercialPagador={
  hormipret,emisaPagador,maquiconstPagador,sucursalesPagador,deliziaPagador,puestoBoston,electroPagador,
}
