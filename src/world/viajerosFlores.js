import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, vano, garabato, zocalo } from './potosiNorteCasas'
import { cajaLuz, tejado } from './potosiCasas'
import { calamina, prohibido } from './rodriguezPiezas'
import { puertaVieja } from './octubreNortePiezas'

const sombra=0x483732, pino=0x905039, vino=0x8e332b, ceniza=0x958977
const azabache=0x343639, verde=0x5a9983

function casaBlancaFlores(g,detalle){
  const {W,H,box,panel}=g
  calamina(g,detalle,0xbdb9aa,0x918b7d,3.718,.537,.308)
  if(!detalle){
    g.band(.379,.527,.031,0x8b8579)
    box(.782*W,H+.063,-2.317,.42*W,2.941,3.402,0x985d49)
    g.mosaico(W*.782,H+.807,-.597,.42*W,1.439,0xdeb199,'ladrillo',2.269,1.466)
    for(const f of [.018,.941])box(f*W,3.286,.077,.096,6.31,.094,0xa59986)
  }
  puertaVieja(g,detalle,W*.107,1.373,2.612,sombra)
  for(const f of [.314,.576,.842]){
    ventana(g,detalle,W*f,1.701,2.347,1.943,0x6b4c40,'visillo',.068,4)
    ventana(g,detalle,W*f,5.051,2.337,1.811,sombra,'cortina',.051,4)
    if(detalle)rejas(g,W*f,1.717,.203,2.325,1.938,hierro)
  }
  ventana(g,detalle,W*.497,2.408,1.107,.455,sombra,'oficina',.054)
  ventana(g,detalle,W*.465,5.527,1.536,.618,sombra,'oficina',.053,3)
  if(detalle){
    garabato(g,W*.647,W*.743,1.356,0x655345)
    garabato(g,W*.923,W*.982,1.284,0x655349)
    for(let i=0;i<48;i++)panel(g.r()*W,3.535+g.r()*.233,.021,.157*g.r(),.071*g.r(),0xbdb5a4)
  }
}

function tapiaViajeros(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,0xe6b5a1,'ladrillo',2.059,1.322)
    zocalo(g,.481,0x958570,'piedra',.035)
    g.band(H-.119,.136,.168,0x79543e)
    for(const [f,w,y] of [[.158,.301,H],[.552,.5,H+.236],[.901,.207,H+.684]]){
      box(f*W,(H+y)/2-.037,-.164,w*W,y-H+.23,.389,0xaa6f53)
      panel(f*W,(H+y)/2-.039,.045,w*W,y-H+.17,0xd2a790,'ladrillo')
    }
  }
  for(const [f,b,h] of [[.109,1.123,2.426],[.845,W*.298,3.059]]){
    const x=f*W
    vano(g,detalle,x,b,h,sombra,'madera',f<.5?0xda8e52:0x995c39,.072)
    const s=g.plano(x-b/2-.237,.061,x+b/2+.237,.061)
    if(f<.5)tejado(s,detalle,{d:.685,y:h+.333,fondo:.683,alto:.207,tono:0xb97a63})
    else{
      if(!detalle)s.box(s.W/2,h+.485,.309,s.W,.092,1.084,0xc2beb5,-.319)
      else for(let a=.047;a<s.W;a+=.111)s.box(a,h+.527,.309,.044,.032,1.107,0x8d918e,-.319)
    }
  }
  if(detalle)for(const y of [1.417,1.789])garabato(g,W*.356,W*.526,y,0x4b3b36,.054)
}

function viajerosFlores(g,detalle){
  const {W,H,box,panel,label}=g
  tejado(g,detalle,{d:.367,alto:.7,tono:0xb27a5e})
  const x=W*.458
  if(!detalle){
    zocalo(g,.419,0x9e8a71)
    panel(x,1.477,.042,1.371,2.767,0x261e1c)
    panel(x,1.384,.058,1.013,2.358,0x6c6163,'afiches')
    box(x,2.944,.138,W*.791,1.299,.216,0x534b46)
    panel(x,2.95,.261,W*.777,1.237,0xede9dd)
    return
  }
  for(const f of [.187,.718]){
    panel(W*f,1.546,.077,.65,1.09,0xe2e1d2,'afiches')
    panel(W*f,1.164,.085,.412,.16,0xededdf)
  }
  g.ring(W*.179,3.051,.279,.303,.297,.036,azabache,21)
  g.line(W*.094,3.178,W*.179,3.108,.283,.034,azabache)
  g.line(W*.179,3.108,W*.239,3.189,.283,.034,azabache)
  g.line(W*.179,3.108,W*.146,2.961,.283,.034,azabache)
  label('H.T.',W*.314,3.106,.283,.362,.23,azabache)
  label('Viajeros del Tiempo',W*.566,3.112,.283,W*.394,.146,azabache)
  for(let i=0;i<3;i++)panel(W*.506,2.741-.076*i,.282,W*(.241+.105*g.r()),.022,0x9f998c)
  garabato(g,W*.064,W*.169,.763,0x9d4a34)
}

function tapiaEsmeralda(g,detalle){
  const {W,H,box,panel,p}=g
  const inicio=p.primera
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,p.color,'estuco',3.681,3.126)
    g.band(.438,.658,.033,0x827867)
    g.band(H-.074,.151,.227,0x9f927a)
    box(W/2,H+.277,-2.255,W,1.069,1.446,0xc48563)
    g.mosaico(W/2,H+.427,-1.514,W,.728,0xd8ae9e,'ladrillo',2.017,1.45)
  }else{
    for(let j=0;j<25;j++)panel(W*g.r(),H-.195-.073*g.r(),.043,.062+.134*g.r(),.122,0x977e65)
    for(let i=0;i<W/.315;i++){
      const a=(i+.5)*.315, y=H-.366-.194*Math.sin(a/W*Math.PI)
      g.quad([a-.083,y,.05],[a+.083,y,.05],[a,y-.161,.05],[a,y-.161,.05],
        [0xb54a40,0xebb844,verde,0x477a92][i%4])
    }
  }
  if(inicio){
    vano(g,detalle,.707*W,1.116,2.539,0xad7662,'madera',vino)
    vano(g,detalle,.251*W,2.827,2.564,0xb76755,'metal',vino)
    if(detalle){
      prohibido(g,W*.247,1.837,.125)
      cajaLuz(g,.501*W,2.256)
      g.label('136',.249*W,2.461,.146,.506,.17,cal)
    }
  }else if(detalle){
    garabato(g,.098*W,.664*W,1.24,0x443935,.047)
    g.ring(.929*W,1.817,.039,.482,.482,.059,0x7c4332)
  }
}

// Tras el quiebre de la acera, la publicidad se pintó en el muro
// exterior del almacén. Al fondo aún se ve la galería del primer piso.
function muroHuari(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    g.band(.467,.752,.06,0x8d7863)
    g.band(3.155,.158,.197,0x663a33)
    box(W/2,4.936,-1.246,W,3.557,2.601,0xc2ae8b)
    g.band(H-.149,.352,.371,0xc2ae8b)
    panel(.696*W,1.736,.039,W*.588,2.72,0x6b4332)
    panel(.172*W,1.719,.038,.327*W,2.704,0x8b3830)
  }
  ventana(g,detalle,W*.514,5.167,W*.877,1.446,0x604b3b,'oficina',.095,10)
  vano(g,detalle,W*.146,W*.113,2.499,0x7f4135,'abarrotes')
  if(detalle){
    g.label('HUARI',.738*W,1.989,.067,W*.292,.514,0xd9503c)
    g.label('Extraordinaria',.738*W,1.628,.067,W*.243,.193,0xe7ce7c)
    for(let j=1;j<5;j++)g.ring(W*.497,1.855,.067,j*.071,j*.071,.023,0xd4a447,4)
    panel(W*.269,1.21,.099,W*.088,.612,cal,'afiches')
    for(const s of lados)box(.176*W+s*.192*W,1.582,.123,.153,3.174,.212,0x834838)
    for(let j=0;j<26;j++)panel(W*g.r(),2.847-g.r()*.306,.019,.148,.036,0x977a5c)
  }
}

function tiendaPomelo(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.band(.384,.53,.062,0x827465)
    box(.49*W,5.227,.238,.978*W,3.839,.504,0xab9780)
    g.band(3.306,.132,.643,0x9b8d78)
    for(const f of [.112,.487,.899])box(W*f,H+.103,.154,W*.178,.504,.471,0xa79c80)
    g.mosaico(.315*W,5.204,.501,W*.118,2.683,0xdfad92,'ladrillo',1.971,1.33)
    panel(.469*W,1.883,.025,W*.334,2.686,0x667448)
    panel(.805*W,1.855,.026,W*.302,2.705,0xd8b760)
    panel(.811*W,3.555,.534,W*.326,1.076,0xb5c7cb)
    g.arch(W*.164,2.569,.147,.627,.619,.104,0x66463a,vino)
  }
  vano(g,detalle,W*.164,1.256,2.389,sombra,'metal',vino)
  for(const f of [.136,.491,.801])ventana(g,detalle,W*f,5.675,.229*W,1.702,hierro,'oficina',.54,5)
  if(detalle){
    g.label('POMELO',.467*W,1.894,.051,W*.297,.707,0xebd89c)
    g.label('NEU',.575*W,1.204,.054,W*.081,.245,0xf0c06a)
    g.label('Imperial',.819*W,2.056,.049,W*.242,.456,0x614734)
    g.label('CHICHARRONERIA',.809*W,3.678,.557,W*.212,.145,0x5d6a83)
    g.label('MAR AZUL',.809*W,3.399,.557,W*.157,.189,0x425976)
    for(let i=0;i<8;i++)panel(W*(.119+i*.013),2.917,.173,.024,.664,hierro)
  }
}

export const viajerosFloresOeste={casaBlancaFlores,tapiaViajeros,viajerosFlores,tapiaEsmeralda,muroHuari,tiendaPomelo}
