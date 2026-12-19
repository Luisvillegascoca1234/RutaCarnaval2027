import { cal, lados, vano, garabato, zocalo, nogal, hierro } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'
import { ventana } from './carpinteria'
import { tapialEntel } from './paseoPotosi'

const azul=0x285784, blanco=0xf6f6ef

function portonRoyal(g,detalle) {
  const {W,H,box}=g
  if(!detalle){
    for(const k of lados){
      const d=k>0?-1.006:-.258
      box(W*(k===1?.066:.846),1.589,d,k===1?.39:1.23,2.917,.132,0x4d4139)
      box(W/2+k*(W/2-.082),H*.561,0,.153,H+.311,.208,azul)
      box(W/2+k*(W/2-.082),.116,-1.53,.196,.06,3.091,0xae9984)
    }
    box(W/2,.129,-1.929,W,.054,3.869,0xcab598)
    box(W/2,3.011,.013,W,.198,.232,0x574938)
  }else for(let i=0;i<7;i++)box(W*.726+i*.162,1.581,-.159,.043,2.792,.097,nogal)
}

function kioscoRoyal(g,detalle) {
  const {W,box,quad,panel,label}=g
  if(!detalle){
    box(W/2,1.611,-1.136,W,3.186,2.7,cal)
    panel(W/2,1.408,.217,W,2.639,0x458cc8,'cortinaMetal')
    quad([0,3.275,.272],[W,3.275,.272],[W,2.496,1.317],[0,2.496,1.317],0x5888b2)
    box(W/2,2.414,1.286,W,.212,.081,0x366699)
    box(W*.168,.578,.723,W*.252,.949,.959,0xb57b43)
    box(W*.168,1.058,.74,W*.295,.085,1.117,0xd3b891)
  }else{
    panel(W*.588,1.338,.253,W*.513,2.262,0xcfccd7,'abarrotes')
    for(const u of [.089,.974])box(W*u,1.217,1.112,.071,2.531,.088,0x886241)
    label('REFRESCOS',W*.551,2.386,1.353,W*.421,.169,cal)
  }
}

function sanitariosRoyal(g,detalle) {
  const {W,H,box,panel,round,label}=g
  const azul=0x284779
  if(!detalle){
    box(W/2,H/2,-2.433,W,H,3.304,blanco)
    box(W/2,3.199,-1.232,W,.651,6.157,azul)
    box(W/2,2.895,-1.219,W,.068,6.189,blanco)
    box(W*.5,5.063,-1.182,2.913,.245,1.899,0x9b9b8e)
    for(let i=0;i<5;i++)box(.159+(W-.318)*i/4,1.479,.854,.317,2.951,.352,azul)
    for(const k of lados){
      box(W*.5+k*1.308,4.237,-1.196,.257,1.701,1.754,0x968e79)
      const x=W*.5+k*.651
      round(x,5.17,6.429,-1.149,.604,0x353436,.633,14)
      round(x,6.414,6.546,-1.149,.634,0x2a2b2c,.414,14)
      box(x,6.565,-1.141,.733,.074,.757,0x322f32)
    }
  }else{
    label('BAÑO PÚBLICO',W/2,3.226,1.853,W*.622,.452,blanco)
    for(const k of lados){
      const x=W/2+k*2.093
      panel(x,2.367,1.064,1.146,.533,blanco)
      label(k>0?'VARONES':'DAMAS',x,2.359,1.086,.995,.175,azul)
      for(let i=0;i<5;i++)round(W/2+k*.651,5.213+.234*i,5.261+.234*i,-1.149,.644,0x454549,.644,14)
    }
  }
  for(const t of [.263,.734])vano(g,detalle,W*t,1.496,2.674,azul,'metal',0x404348,-.728)
}

function verjaRoyal(g,detalle) {
  const {W,H,box}=g
  if(!detalle){
    box(W/2,.377,-.067,W,.531,.253,0xae9e87)
    for(const t of [.017,.517,.983])box(W*t,H*.509,0,.209,H,.237,0xe8dfc5)
  }
  if(detalle)rejas(g,W/2,1.627,.068,W,2.054,0x48423b)
}

function entelRoyal(g,detalle){
  const {W,H,box}=g
  tapialEntel(g,detalle)
  if(!detalle){
    const n=Math.ceil(W/3.782)
    for(let i=0;i<=n;i++)box(.02+i*(W-.04)/n,H+.644,-.173,.053,1.427,.06,hierro)
    box(W/2,H+1.318,-.173,W,.039,.046,hierro)
  }else{
    for(const h of [.292,.587,.943])box(W/2,H+h,-.169,W,.012,.022,0x6c6961)
  }
}

function arceTestero(g,detalle){
  const {W,H,box,quad,band,p}=g
  const vino=0x975042
  if(!detalle){
    for(const y of [3.78,7.484,11.397])band(y,.479,.086,vino)
    for(const u of [.016,.453,.989])box(W*u,H/2,.09,.278,H,.169,vino)
    quad([W*.388,H,.004],[W,H,.004],[W,H+1.986,.004],[W,H+1.986,.004],p.color)
    quad([W*.388,H,.437],[W,H+1.986,.437],[W,H+1.986,-8.92],[W*.388,H,-8.92],0xb77a61)
    g.line(W*.382,H,W,H+1.986,.451,.163,cal)
  }
  for(const [x,u] of [[.201,2.85],[.722,3.83]]){
    for(const y of [6.391,10.025]){
      ventana(g,detalle,W*x,y-(x<.3&&y<7?1.254:0),u,1.412,0x6e4938,'oficina',.093,5)
      if(detalle&&y<7)rejas(g,W*x,y-(x<.3?1.254:0),.225,u,1.469,0x7a473f)
    }
  }
  vano(g,detalle,W*.76,2.144,2.808,nogal,'porton',0xbd7a5c)
}

function placasFlores(g,detalle){
  const {W,H,panel,box}=g
  const panelAzul=0x39729e,b=W/5
  if(!detalle){
    zocalo(g,.648,0xd9d7cc,'azulejos')
    for(let j=0;j<=60;j++)box((j+.5)*W/61,H-.362,.114,W/82,.783,.287,0x605144)
  }
  for(let i=0;i<5;i++){
    const x=b*(i+.5)
    ventana(g,detalle,x,5.999,b*.615,1.461,nogal,'cortina',.084,3)
    if(!detalle){
      for(const y of i===2||i===3?[4.223]:[1.256,4.223]){
        box(x,y,.063,b*.619,.829,.133,panelAzul)
        box(x,y,.064,b*.671,.546,.129,panelAzul)
      }
    }
    const u=x+(i===2?.913:i===3?-.706:0)
    const w=b*(i===2?.263:i===3?.46:.644)
    ventana(g,detalle,u,2.767,w,1.729,nogal,'visillo',.076,3)
    if(detalle)rejas(g,u,2.732,.253,w+.053,1.903,nogal)
  }
  vano(g,detalle,W*.458,1.698,2.729,nogal,'cristal',0xbab2aa)
  vano(g,detalle,W*.784,.949,2.377,0xe7ded4,'metal',0x51433a)
  if(detalle){
    panel(W*.461,3.517,.163,.395,.294,0x605947)
    for(const x of [.394,.613,.791])box(W*x,3.693,.161,.089,7.364,.098,0x824836)
    for(let i=0;i<9;i++)panel(W*.5+(i-4)*.201,4.27,.169,.153,.334,0xc99557,'metal')
    g.ring(W*.5,4.051,.174,0,0,.156,0x8d4d48)
  }
}

function azulFlores(g,detalle){
  const {W,H,box,band,quad,panel,label}=g
  if(!detalle){
    zocalo(g,.779,0xda987f,'piedra')
    band(H-.056,.138,.269,0xaa563e)
    box(W*.153,H+.808,-.062,W*.306,1.611,.337,0x4789a9)
    quad([W*.306,H,.126],[W*.433,H,.126],[W*.306,H+1.626,.126],[W*.306,H+1.626,.126],0x4789a9)
    box(W*.155,H+1.657,-.09,W*.309,.139,.417,0xbc6e51)
    g.line(W*.306,H+1.659,W*.431,H,.149,.121,0xad573b)
    box(W*.447,2.384,-7.368,W*.916,4.668,5.315,0xe6c67e)
    for(let i=0;i<7;i++)panel((i+.51)*W/7,3.384,-4.698,1.237,1.395,0x6c5551,'oficina')
  }else{
    label('Oruro',W*.182,4.698,.127,W*.205,.577,cal)
    label('ROSSIO',W*.149,2.809,.064,W*.244,1.083,cal)
    label('MAS',W*.502,2.841,.053,W*.236,1.483,blanco)
    label('IPSP',W*.504,1.579,.059,W*.125,.444,cal)
    label('ROSSIO',W*.82,2.551,.08,W*.226,.805,0xe7e7d6)
    g.line(W*.737,1.415,W*.773,1.073,.064,.139,cal)
    g.line(W*.773,1.073,W*.849,1.982,.065,.15,cal)
    garabato(g,W*.024,W*.215,1.461,0xcfe0e3)
  }
  for(const t of [.332,.683]){
    vano(g,detalle,W*t,1.119,2.784,nogal,'madera')
    if(!detalle)for(let j=0;j<3;j++)box(t*W,.221+j*.164,1.114-j*.326,1.323,.189,.366,0x9a9088)
  }
}

export const colegioArceFlores={portonRoyal,kioscoRoyal,sanitariosRoyal,verjaRoyal,entelRoyal,arceTestero,placasFlores,azulFlores}
