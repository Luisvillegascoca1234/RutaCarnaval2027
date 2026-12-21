import { balcon, ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal,hierro,nogal,lados,zocalo,vano,garabato } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'

const sillar=0xa39583, bronce=0x66513b, pino=0x864f38

function casaConsultorio(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle) {
    g.mosaico(W/2,1.741,.014,W,3.438,0xbeb5a5,'estuco',3.762,3.361)
    g.mosaico(W/2,.533,.032,W,.827,0xab9e89,'piedra',2.022,1.213)
    g.band(H-.071,.152,.308,0xd1cabf)
    panel(W*.194,3.176,.103,W*.299,.809,cal)
    box(W*.754,1.742,.336,.095,3.193,.555,hierro)
  }
  vano(g,detalle,.193*W,1.928,2.619,hierro,'malla',0x827666)
  for(const k of [.515,.811])puertaVieja(g,detalle,W*k,1.443,2.78,nogal,.082)
  if(detalle) {
    g.railing(W*.815,.224,.561,W*.231,2.128,hierro)
    for(const s of lados)box((.815+.117*s)*W,1.281,.292,.039,2.142,.053,hierro)
    g.label('DENTAL',.219*W,3.161,.123,W*.17,.237,0x4c815d)
    for(const s of lados){
      g.ring(.085*W+.067*s,3.24,.133,.079,.131,.031,0x718793)
      g.line(.085*W+.076*s,3.154,.085*W+.107*s,2.977,.135,.037,0x677e89)
    }
    g.flag(W*.613,3.619,.23,.536,.308,[0xbd2a28,0xdfb62d,0x368745])
    box(W*.622,3.533,.171,.039,.816,.045,hierro)
  }
}

function rejaNegraAroma(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.527,0x817869)
    box(W*.662,5.016,.327,W*.675,3.209,.652,0xe9e4d9)
    g.band(3.351,.146,.939,cal)
    g.band(H-.086,.172,.942,0xd5cdc0)
  }
  puertaVieja(g,detalle,W*.107,1.874,2.983,pino,.091,2)
  for(const [k,b] of [[.347,.242],[.591,.138]]){
    vano(g,detalle,k*W,b*W,2.764,hierro,'metal',0x464448)
    if(detalle)for(let i=0;i<15;i++)panel(W*k,.296+i*.183,.142,b*W,.044,0x635f58)
  }
  ventana(g,detalle,W*.841,2.024,W*.186,1.338,hierro,'cristal',.089,4)
  for(const k of [.461,.814])ventana(g,detalle,W*k,5.157,.268*W,1.283,hierro,'visillo',.701,5)
  ventana(g,detalle,W*.147,4.729,.149*W,2.341,hierro,'cristal',.046,3)
  balcon(g,detalle,W*.165,3.43,W*.318,cal,true,.965)
  if(detalle) {
    rejas(g,W*.841,2.019,.186,W*.188,1.361,hierro)
    cajaLuz(g,W*.214,1.288,.079)
    garabato(g,W*.704,W*.978,.796,0x604b40,.042)
  }
}

function azulejoBeige(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,1.821,.013,W,3.488,0xefcba2,'baldosa',1.809,1.665)
    box(W/2,5.254,.336,W,3.384,.672,0xe4dbcf)
    for(const k of [.185,.793])box(W*k,5.246,.582,.342*W,3.097,.846,cal)
    g.band(H-.109,.181,1.169,0xbf9674)
    for(let j=0;j<36;j++)box(W*(j+.5)/36,H+.017,.836,W/39,.111,.612,0xb77f58,-.244)
    box(W*.796,4.092,1.019,.303*W,.521,.099,0xd6b896)
  }
  puertaVieja(g,detalle,W*.082,1.074,2.833,0x93705e,.063,2)
  for(const [k,b] of [[.246,.166],[.786,.279]])vano(g,detalle,W*k,b*W,2.906,0xb9865d,'cortinaMetal',0xd6b492)
  for(const k of [.417,.548]){
    ventana(g,detalle,W*k,2.282,W*.073,1.685,bronce,'cortina',.045,2)
    ventana(g,detalle,W*k,5.322,W*.064,1.986,0xd8c4ae,'cristal',.717,1)
    if(detalle)rejas(g,W*k,2.282,.166,W*.077,1.734,0x734a3a)
  }
  for(const x of [.178,.791]){
    ventana(g,detalle,W*x,5.436,W*.289,1.886,bronce,'cristal',1.036,5)
    if(detalle){
      for(const y of [5.346,5.911])panel(x*W,y,1.114,.291*W,.061,0xaf8a57)
      for(let i=-2;i<=2;i+=2)panel(W*(x+.058*i),5.432,1.114,.046,1.868,0xdfba78)
    }
  }
  if(detalle)cajaLuz(g,W*.134,1.508,.065)
}

function salienteRosado(g,detalle) {
  const {W,H,box,panel}=g
  const rosa=0xdd9277
  if(!detalle){
    zocalo(g,.638,0x937765)
    box(.646*W,5.003,.458,.686*W,3.514,.916,rosa)
    box(W*.5,8.152,.611,W,3.063,1.218,0xd88c70)
    g.band(H-.071,.164,1.383,cal)
    box(.646*W,3.366,.526,.69*W,.147,1.106,0xe7a58b)
    box(W/2,6.736,.684,W,.146,1.386,0x918070)
    box(W*.039,5.106,.347,.297,3.244,.849,rosa)
    g.plano(0,-7.183,0,-.061).mosaico(3.552,H*.5,.023,7.118,H,0xe3b291,'ladrillo',2.383,1.26)
  }
  puertaVieja(g,detalle,.128*W,1.135,2.726,0x702e30)
  ventana(g,detalle,.602*W,1.802,.646*W,2.296,0x7b3c3a,'visillo',.053,8)
  ventana(g,detalle,W*.663,5.299,W*.567,1.979,0x574035,'visillo',.954,7)
  ventana(g,detalle,W*.182,4.688,W*.185,2.461,nogal,'visillo',.047,2)
  balcon(g,detalle,W*.166,3.466,.273*W,cal,false,.901)
  for(const [k,b] of [[.188,.179],[.653,.431]])ventana(g,detalle,k*W,8.188,W*b,1.509,bronce,'visillo',1.237,Math.ceil(b*W/.688))
  if(detalle){
    rejas(g,.598*W,1.852,.222,.647*W,2.379,0x772829)
    panel(.591*W,.527,.183,.673*W,.489,0x713136)
    for(let j=0;j<26;j++)g.ring(W*(.284+j*.025),2.976,.234,0,0,.051,0xc3a578,4)
    panel(.112*W,2.785,.199,.659,.277,cal)
  }
}

function dosBalconesAroma(g,detalle) {
  const {W,H,box}=g
  if(!detalle){
    g.mosaico(W/2,1.697,.021,W,3.213,0xe5dccc,'baldosa',2.145,1.667)
    g.band(3.368,.196,1.061,0xbcb6aa)
    g.band(H-.376,.754,1.068,cal)
    for(const k of [.031,.492,.967])box(k*W,4.929,.421,.299,3.178,.834,cal)
    for(const k of [.259,.728])box(k*W,3.881,.917,.427*W,.885,.26,0xe1c2a6)
  }
  ventana(g,detalle,W*.127,2.158,W*.139,1.622,nogal,'visillo',.059,2)
  puertaVieja(g,detalle,W*.323,1.14,2.849,pino)
  vano(g,detalle,W*.704,W*.453,2.96,pino,'cochera',0x995647)
  if(detalle)for(let j=0;j<3;j++)g.panel((.553+.146*j)*W,2.405,.117,.126*W,.982,0x382e2a,'cristal')
  for(const k of [.261,.721]){
    ventana(g,detalle,W*k,5.319,W*.351,1.85,bronce,'visillo',.066,4)
    if(detalle)g.railing(W*k,4.309,1.029,.414*W,.363,bronce)
  }
}

function paredRetranqueo(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,0xafa291,'cemento',3.543,4.012)
    g.band(H-.071,.146,.19,0xa39685)
    for(const x of [.225,.72]){
      g.frame(W*x,1.958,.044,W*.426,3.44,0xaf9e8b,.103,.049)
      panel(W*x,1.954,.036,W*.409,3.396,0xab9c85,'estuco')
    }
    box(.923*W,2.29,.058,.283,4.476,.145,0xcdc2b1)
  }
  if(detalle) {
    for(const [i,x] of [.117,.552,.732].entries())garabato(g,W*x,W*(x+.169),.88+.132*i,i===1?0x6a8181:0x655b51,.062)
    cajaLuz(g,.882*W,1.716,.093)
  }
}

export const ventanasAromaPagador={casaConsultorio,rejaNegraAroma,azulejoBeige,salienteRosado,dosBalconesAroma,paredRetranqueo}
