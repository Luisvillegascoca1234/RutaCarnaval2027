import { ventana } from './carpinteria'
import { plantaBaja, banderola } from './localesCentro'
import { parasol } from './bolivarAccesorios'
import { cal, hierro, lados, nogal, vano, zocalo } from './potosiNorteCasas'
import { botes } from './pagadorImprentas'

const azul=0x324d78,rojo=0xb64236,freijo=0x8d6445,perla=0xe3e0d7

function ferreteriaCochabamba(g,detalle){
  const {W,H,band,panel,label}=g
  if(!detalle){
    zocalo(g,.651,0x978877)
    for(const y of [3.737,H-.092])band(y,.152,.172,0xe6dac6)
    panel(W*.107,1.691,.04,W*.121,1.811,cal,'ferreteria')
    panel(W*.109,2.572,.07,W*.124,.284,0x74504c)
    panel(W*.754,2.303,.075,W*.44,1.992,0xe1d3be,'estuco')
    panel(W*.863,1.419,.098,W*.133,2.416,cal,'ferreteria')
    panel(W*.863,2.361,.123,W*.141,.668,0xe1ded3,'cortinaMetal')
    panel(W*.598,2.012,.138,W*.22,1.513,0xd7d2c7,'cortinaMetal')
  }else{
    label('FERRETERÍA',W*.107,2.571,.102,W*.114,.128,cal)
    label('FERRETERÍA',W*.741,3.683,.191,W*.326,.231,0x7e906c)
    for(const x of [.476,.735])panel(W*x,2.302,.196,.569,1.671,0xf7c9ac,'afiches')
    for(const i of [0,1,2,3,4])panel(W*(.062+.023*i),1.622,.102,.027,1.571,0x625346)
  }
  vano(g,detalle,W*.344,W*.153,2.665,nogal,'cortinaMetal',0x905c4d)
  vano(g,detalle,W*.598,W*.18,2.722,hierro,'cortinaMetal',0xe0ddd3,.086)
}

// El muro está al fondo de la entrada entre la ferretería y Elecom.
// Una hoja de la reja corre hacia el lindero de ladrillo visto.
function patioElecom(g,detalle){
  const {W,p,box,panel}=g
  const d=p.retiro
  if(!detalle){
    box(W/2,.088,d*.5,W,.157,d,0x9c9080)
    box(W/2,2.893,d*.172,W*.986,.135,d*.346,0x6b735a,-.082)
    panel(W*.522,1.557,.058,W*.786,2.712,0x574e4a,'metal')
    box(W*.895,1.336,d-.091,W*.206,2.483,.097,0x638075)
    for(const s of lados)box(W*(.5+s*.478),1.474,d-.089,.128,2.811,.15,0x81765e)
  }else{
    for(let i=0;i<7;i++)box(W*(.814+i*.028),1.687,d-.042,.032,2.603,.042,0x304839)
    for(const s of lados){
      const x=W*(.5+s*.49)
      g.line(x,2.321,x-s*.291,2.773,d-.098,.043,hierro)
      box(x,1.437,2.015,.084,2.782,.086,0x8d796b)
    }
  }
}

function elecomPagador(g,detalle){
  const {W,H,box,panel,label}=g
  const tierra=0xb9886d
  if(!detalle){
    box(W/2,(H+5.918)/2,.439,W,H-5.918,.896,cal)
    for(let i=0;i<11;i++){
      const y=6.025+i*.412
      panel(W/2,y,.913,W,[0,1,7].includes(i)?.348:.028,tierra)
    }
    g.band(3.155,.266,.172,0xc0957f)
    g.band(H-.082,.119,1.033,tierra)
    panel(W*.748,3.739,.166,W*.447,.914,cal)
    panel(W*.749,3.485,.173,W*.448,.385,azul)
    panel(W*.217,3.668,.172,W*.246,.389,azul)
    panel(W*.819,2.866,.119,W*.293,.433,0xd8c4a0)
    panel(W*.207,1.531,.051,W*.336,2.719,0x3a2e28,'metal')
    g.quad([W*.039,.17,.081],[W*.375,.17,.081],[W*.287,.685,.081],[W*.122,.685,.081],0x827059)
  }else{
    for(let i=0;i<6;i++)panel(W*.5,4.393+i*.217,.27,W*.937,.042,hierro)
    for(let j=0;j<=5;j++)box(W*(.036+j*.185),4.964,.233,.053,1.243,.109,0x54565c)
    label('BOSCH',W*.76,3.977,.19,W*.226,.261,rojo)
    label('ELECOM',W*.771,3.483,.201,W*.245,.187,cal)
    label('ELECOM',W*.817,2.863,.154,W*.216,.218,0x494949)
    for(let i=0;i<5;i++)g.ring(W*(.131+i*.044),3.648,.193,.086,.096,.025,cal,8)
    banderola(g,W*.422,3.979,'SIEMENS','agua',false,1.446)
  }
  for(const s of lados){
    ventana(g,detalle,W*(.5+s*.246),4.991,W*.399,1.332,nogal,'visillo',.047,5)
    ventana(g,detalle,W*(.5+s*.244),7.981,W*.312,1.711,freijo,'visillo',.941,4)
  }
  vano(g,detalle,W*.526,W*.182,2.72,nogal,'ferreteria')
  ventana(g,detalle,W*.815,1.677,W*.268,1.711,nogal,'repuestos',.098,3)
}

function pinturasPagador(g,detalle){
  const {W,H,panel,label}=g
  if(!detalle){
    g.band(H-.117,.112,.171,0xd1c7b9)
    zocalo(g,.62,0x8f796b)
    panel(W*.533,3.147,.114,W*.281,.889,cal)
    panel(W*.7,3.108,.135,W*.149,.853,0xd8b535)
    panel(W*.4,2.922,.11,W*.1,1.099,cal,'afiches')
    g.ring(W*.564,3.201,.168,0,0,.301,rojo)
    g.ring(W*.691,3.115,.177,0,0,.304,rojo)
    panel(W*.492,2.622,.092,W*.165,.424,0x428559)
    panel(W*.943,2.426,.083,W*.133,.543,0xd7cfbb,'cortinaMetal')
  }else{
    label('FERRETERÍA',W*.466,3.352,.165,W*.113,.173,rojo)
    label('PAHOLA',W*.466,3.105,.166,W*.114,.214,rojo)
    label('MONOPOL',W*.564,3.199,.178,.584,.116,cal)
    label('RESTAURANT',W*.693,3.351,.186,W*.093,.104,0x3d3532)
    label('CRIOLLITO',W*.695,3.092,.186,W*.123,.163,cal)
    for(const [i,t] of ['SINTEPLAST','ASTRA','TIGRE','TUBERÍAS','PINTURAS'].entries()){
      const x=W*(i<2?.372:.586),y=2.527-i*.339
      panel(x,y,.185,.826,.299,i===2?azul:cal)
      label(t,x,y,.206,.761,.143,i===2?cal:i%2?rojo:azul)
    }
    botes(g,W*.407,3,1)
    botes(g,W*.566,2,2)
  }
  vano(g,detalle,W*.165,W*.105,2.689,nogal,'cochera',0x65816a)
  vano(g,detalle,W*.483,W*.141,2.489,0x7b705b,'ferreteria')
  vano(g,detalle,W*.703,W*.112,2.564,nogal,'madera',0xb19b7a)
  vano(g,detalle,W*.922,W*.143,2.664,nogal,'libros')
}

// El volumen azul tiene una ranura central acristalada continua.
// El testero da al techo de los locales de una sola planta del norte.
function humferPagador(g,detalle){
  const {W,H,p,box,panel,label,band}=g
  const perfil=0x72949c
  if(!detalle){
    zocalo(g,1.23,0x557283,'azulejos')
    box(W*.5,(H+6.72)/2,.433,W,H-6.72,.883,cal)
    band(6.765,.176,.972,0xc7c9bb)
    band(H-.053,.168,.95,cal)
    for(const f of [.026,.422,.574,.972])box(W*f,(H+6.723)/2,.737,W*.045,H-6.728,.653,perfil)
    for(let j=0;j<3;j++)panel(W*.499,8.432+j*3.435,.957,W*.108,3.461,0xabb8be,'espejo')
    for(const s of lados)panel(W*(.5+s*.288),3.264,.126,W*.346,.878,cal)
    for(const y of [1.363,3.371])band(y,.151,.048,perfil)
    const x=W*.501
    for(const s of lados){
      g.line(x+s*1.073,3.312,x+s*.552,3.809,.253,.165,0x988675)
      box(x+s,3.162,.152,.213,.453,.209,0x94866f)
    }
    box(x,3.784,.115,1.193,.141,.235,0x968879)
  }else{
    label('MULTIPISOS',W*.213,3.256,.169,W*.304,.27,azul)
    label('FERRETERÍA',W*.787,3.547,.169,W*.231,.156,0x5d5346)
    label('HUMFER',W*.787,3.231,.169,W*.269,.347,azul)
    for(let i=0;i<8;i++)g.ring(W*(.673+i*.033),2.939,.18,.045,.047,.028,i%2?azul:hierro,7)
    for(let i=0;i<5;i++)panel(W*(.121+.055*i),1.016,.188,.081,1.583,0xcea16b)
  }
  for(const s of lados){
    const x=W*(.5+s*.286)
    ventana(g,detalle,x,5.238,W*.36,2.714,perfil,'espejo',.122,4)
    for(let j=0;j<3;j++)ventana(g,detalle,x,8.657+j*3.433,W*.335,1.756,0x6e7578,'verde',.921,4)
    vano(g,detalle,x,W*.293,2.615,perfil,s<0?'baldosa':'ferreteria')
  }
  vano(g,detalle,W*.503,W*.159,2.973,nogal,'madera')
  const medianera=g.plano(-.026,-p.fondo,-.026,.011)
  if(!detalle)for(let j=0;j<4;j++){
    const y=6.768+j*3.431
    medianera.panel(p.fondo/2,y,.037,p.fondo,.173,perfil)
    if(j===3)continue
    medianera.panel(p.fondo-1.032,y+1.672,.031,.713,1.387,0x65747e,'espejo')
    for(let k=0;k<3;k++)medianera.panel(p.fondo-3.234-k*2.64,y+2.138,.031,1.118,.41,0x5b6c73,'cristal')
  }
}

function ferrantiPagador(g,detalle){
  const {W,H,box,panel,band,label}=g
  const rosa=0xc89f97
  if(!detalle){
    zocalo(g,3.352,0xd9cbb8,'azulejos')
    box(W/2,(H+6.712)/2,.392,W,H-6.714,.817,0xebded3)
    for(const f of [.022,.426,.589,.977])box(W*f,(H+6.738)/2,.821,W*.049,H-6.728,.216,rosa)
    box(W*.687,4.971,.368,W*.641,3.531,.779,0xd6c5b4)
    for(const y of [3.452,6.746,13.462,H-.154])band(y,.164,.976,0xc0af9e)
    for(const s of lados)g.line(W*(.5+s*.085),H-.097,W*.498,H+.487,.933,.098,0x639574)
    panel(W*.748,4.198,.799,W*.338,1.208,cal)
    panel(W*.192,3.061,.121,W*.316,.496,0xd8dc9e)
    panel(W*.754,3.072,.083,W*.373,.377,0xd7c8ae)
    g.ring(W*.729,4.02,.829,0,0,.308,rojo)
    panel(W*.173,2.485,.149,W*.328,.716,0x78a569,'cortinaMetal')
  }else{
    g.railing(W*.195,3.51,.881,W*.361,.784,hierro)
    label('TODO VIDRIO',W*.194,3.073,.155,W*.28,.209,0x40674d)
    label('FERRETERÍA FERRANTI',W*.756,3.073,.138,W*.349,.169,rojo)
    label('Ferretería FERRANTI',W*.75,4.582,.846,W*.299,.161,rojo)
    label('MONOPOL',W*.731,4.033,.849,.556,.138,cal)
    panel(W*.848,4.003,.836,.477,.568,cal,'afiches')
    parasol(box,g.quad,W*.259,.619,2.345,0x345084,0x527295)
    botes(g,W*.817,6,4)
    botes(g,W*.619,3,2)
    for(let i=0;i<3;i++)box(W*.122+.079*i,.892,.369+.078*i,.676,1.423,.049,[0xddcda1,0xb0412a,0xe7e2d1][i],-.079)
  }
  for(const f of [.211,.765]){
    const pabellon=f>.5
    vano(g,detalle,W*f,W*.321,2.755,hierro,pabellon?'ferreteria':'espejo')
    ventana(g,detalle,W*f,pabellon?5.626:4.947,W*.306,pabellon?1.569:2.407,freijo,'visillo',pabellon?.816:.055,4)
    for(let j=0;j<3;j++)ventana(g,detalle,W*f,8.703+j*3.291,W*.302,1.716,freijo,'visillo',.863,4)
  }
  for(let j=0;j<4;j++)ventana(g,detalle,W*.511,5.863+j*3.258,W*.096,.64,freijo,'oficina',.887,1)
  vano(g,detalle,W*.47,W*.149,3.046,nogal,'porton',0xad8665)
}

function santiniPagador(g,detalle){
  const {W,H,band,panel,box,label}=g
  const verde=0x62915e,pino=0x156141
  if(!detalle){
    zocalo(g,3.346,0x726558,'baldosa')
    box(W*.663,8.398,.416,W*.673,10.192,.857,cal)
    box(W*.5,15.124,.416,W,3.34,.848,cal)
    band(H-.113,.156,.967,verde)
    band(13.462,.19,.974,cal)
    for(const f of [.024,.34,.666,.976])box(W*f,8.179,.758,.228,9.753,.246,verde)
    panel(W*.468,2.956,.152,W*.387,.536,0xd2642b)
    panel(W*.841,3.003,.171,W*.204,.621,pino)
    panel(W*.841,1.432,.116,W*.218,2.428,0x527165,'oficina')
    panel(W*.818,1.345,.121,.784,1.646,0x496d68)
    panel(W*.819,1.606,.129,.6,.352,0x203444)
    box(W*.645,3.026,.372,.281,.993,.729,pino)
  }else{
    label('SANTINI',W*.47,2.951,.196,W*.31,.246,azul)
    label('BNB 24',W*.842,3.005,.188,W*.186,.312,cal)
    panel(W*.819,1.208,.146,.459,.172,0x9eaa9f)
    panel(W*.82,.959,.158,.452,.071,hierro)
    for(const s of lados)label('BNB',W*.645+s*.153,3.122,.372,.532,.157,cal,-s*Math.PI/2)
  }
  vano(g,detalle,W*.141,W*.174,2.838,nogal,'madera',0xbe9669)
  vano(g,detalle,W*.437,W*.366,2.547,0x42665b,'abarrotes')
  for(let j=0;j<3;j++){
    const y=3.462+3.359*j
    if(!detalle)box(W*.173,y,.433,W*.354,.211,.925,verde)
    if(detalle)g.railing(W*.168,y+.098,.856,W*.286,.824,nogal)
    ventana(g,detalle,W*.174,y+1.428,W*.246,2.532,freijo,'visillo',.047,3)
    for(const f of [.503,.827])ventana(g,detalle,W*f,y+1.763,W*.256,1.836,freijo,'visillo',.884,3)
  }
  if(!detalle)for(const f of [.179,.501,.825])
    g.arch(W*f,12.402,.998,W*.137,.692,.14,verde,f>.3?0xb5a48a:null,13,.081)
  ventana(g,detalle,W*.501,15.427,W*.912,1.754,0x64775d,'visillo',.903,11)
}

function pepePagador(g,detalle){
  const {W,H,box,panel,label,band}=g
  const rosa=0xdd9988
  if(!detalle){
    box(W*.776,6.695,.442,W*.459,6.531,.898,rosa)
    for(const y of [3.389,6.738,H-.195])band(y,.198,.989,cal)
    panel(W*.499,2.102,.099,W*.124,2.736,0xd2c555)
    for(const y of [1.772,2.504,3.173])g.ring(W*.499,y,.147,0,0,.311,cal)
    panel(W*.75,2.774,.131,W*.317,.497,0xa69986,'cortinaMetal')
  }else{
    for(const y of [1.772,2.504,3.173])label('PEPE',W*.5,y,.174,.535,.176,azul)
    banderola(g,W*.527,3.44,'PEPE JEANS','amarillo')
  }
  for(const y of [3.451,6.784]){
    ventana(g,detalle,W*.769,y+1.989,W*.391,1.723,cal,'visillo',.928,5)
    ventana(g,detalle,W*.257,y+1.323,W*.341,2.435,nogal,'visillo',.052,4)
    if(detalle)g.railing(W*.278,y+.098,.82,W*.519,.718,hierro)
  }
  plantaBaja(g,detalle,g.p.locales,3.086)
}

export const vidrieriasPagador={ferreteriaCochabamba,patioElecom,elecomPagador,pinturasPagador,
  humferPagador,ferrantiPagador,santiniPagador,pepePagador}
