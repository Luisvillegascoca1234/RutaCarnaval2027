import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, nogal, lados, hierro, vano, zocalo } from './potosiNorteCasas'
import { sillares } from './aldanaPiedra'

const teja=0xb06246, vino=0x7f3832, rojo=0xab4939, chapa=0x908378
const piedra=[0xcca476,0xc09267,0xb88c64,0xd1b58b,0xbc9e72]

function barras(g,x,b,y=1.987,h=1.217,d=.164,c=hierro) {
  rejas(g,x,y,d,b,h,c)
  for(const s of lados)g.box(x+s*b*.511,y,d-.036,.042,h+.082,.118,c)
}

function hojas(g,detalle,x,b,h,c,dibujos=false) {
  vano(g,detalle,x,b,h,c,'cochera',0xffdbba,.07)
  if(!detalle)return
  const n=Math.max(1,Math.round(b/1.28))
  for(let j=0;j<n;j++){
    const u=x+(j+.5-n/2)*b/n
    for(let k=0;k<3;k++){
      const y=.161+(k+.5)*h/3
      g.frame(u,y,.139,b/n-.177,h/3-.164,c,.032,.053)
      if(dibujos)for(const s of lados)for(const t of lados)
        g.line(u,y+t*h/8,u+s*(b/n-.17)*.361,y,.153,.041,0xbc8867)
    }
  }
}

function portonesPagadorNorte(g,detalle){
  const {W,H,p,box,band}=g,ocre=p.ocre
  const madera=ocre?0x663627:0x725141
  if(!detalle){
    if(ocre){
      zocalo(g,.569,0x9b6c49)
      for(const s of lados){
        for(const f of [.021,.339,.657,.975])box(W*f+s*.087,5.063,.064,.097,3.46,.152,madera)
        for(const f of [.021,.305,.476,.858])box(W*f+s*.087,1.667,.064,.097,3.333,.152,madera)
      }
      for(const y of [3.234,3.466,H-.388])band(y,.077,.157,0x915c3e)
    }else{
      sillares(g,0,W,.088,2.937,piedra,.017,.426)
      band(3.091,.149,.255,0xb09571)
      box(W/2,4.873,.169,W,3.647,.357,p.color)
    }
    band(H-.112,.209,.294,0x8b5a42)
  }
  if(ocre){
    for(const f of [.176,.496,.815])ventana(g,detalle,W*f,5.127,1.746,1.424,madera,'visillo',.082,3)
    ventana(g,detalle,W*.172,1.93,1.602,1.392,madera,'cortina',.049,3)
    if(detalle)barras(g,W*.172,1.611,1.941,1.346)
    hojas(g,detalle,W*.392,.964,2.591,madera,true)
    hojas(g,detalle,W*.678,2.945,2.773,madera,true)
    hojas(g,detalle,W*.927,.854,2.608,madera)
  }else{
    for(const f of [.253,.739])ventana(g,detalle,W*f,5.036,3.128,1.619,madera,'visillo',.391,4)
    hojas(g,detalle,W*.121,1.176,2.543,0x984834)
    hojas(g,detalle,W*.369,2.913,2.566,0x973b31)
    hojas(g,detalle,W*.61,1.016,2.559,0x734333)
    ventana(g,detalle,W*.832,1.842,2.028,1.387,0x6e3f2e,'cortina',.075,3)
    if(detalle)barras(g,W*.832,2.013,1.838,1.401,.206)
  }
}

function tallerPagadorNorte(g,detalle) {
  const {W,H,box,panel,band}=g,w=W*.322
  if(!detalle){
    zocalo(g,.786,0xafa69c)
    band(3.187,.319,.487,0xaaa591)
    band(H-.112,.189,.316,0xb1a99f)
    for(let j=0;j<4;j++)box(W*(.018+j*.323),3.798,.071,.256,7.508,.188,0xb1a996)
    for(const x of [W*.043,W*.955])box(x,4.965,.173,.074,5.301,.073,0x574e4b)
    panel(W*.133,1.418,.079,1.372,2.648,0x2d2c2f)
    panel(W*.093,1.349,.107,.372,2.48,0x938e83,'metal')
    for(const s of lados){
      const x=W*(.475+s*.184)
      panel(x,6.841,.084,3.024,.491,0xdabaa7,'ladrillo')
    }
  }
  for(const f of [.179,.503,.825]){
    const x=f*W
    ventana(g,detalle,x,5.141,w-.477,2.414,0x574e48,'cristal',.087,5)
    if(detalle)for(const y of [4.277,4.694,5.219])panel(x,y,.172,w-.488,.038,0x5b5450)
  }
  ventana(g,detalle,W*.429,1.944,2.019,1.266,nogal,'cortina',.068,3)
  if(detalle)barras(g,W*.429,2.07,1.957,1.301,.213)
  vano(g,detalle,W*.807,3.012,2.824,0x793a33,'cortinaMetal',0xc2564a,.081)
}

function miradoresPagadorNorte(g,detalle) {
  const {W,H,box,panel,line}=g,ancho=W/3
  const c=0xeee2cf
  if(!detalle){
    zocalo(g,.327,0x844236)
    for(let i=0;i<4;i++)box(Math.min(W-.085,.083+i*ancho),1.532,.051,.177,2.941,.118,teja)
    box(W*.044,1.396,.039,W*.075,2.583,.063,0x4f423a)
  }
  vano(g,detalle,W*.165,1.189,2.559,0xc9a783)
  if(!detalle)panel(W*.165,1.424,.088,1.146,2.531,0xf0dfc3,'cemento')
  for(const f of [.503,.824]){
    const x=W*f,b=ancho-.317
    ventana(g,detalle,x,2.149,b,1.376,c,'cortina',.088,5)
    if(detalle){
      barras(g,x,b,2.142,1.558,.261,c)
      for(let j=0;j<6;j++){
        const u=x-b/2+(j+.5)*b/6
        for(const s of lados)for(const t of lados)line(u,2.167+t*.437,u+s*.149,2.167,.285,.021,c)
      }
    }
  }
  for(let j=0;j<3;j++){
    // Las ventanas se pliegan hacia la medianera entre los salientes.
    const a=j*ancho,b=(j+1)*ancho,l=a+(j?.248:.406),r=b-(j===2?.376:.233)
    if(!detalle){
      box((l+r)/2,4.748,.318,r-l,3.672,.666,0xeacdc1)
      for(const [i,z,k,d] of [[a,.139,l,.651],[r,.651,b,.139]]){
        const q=g.plano(i,z,k,d)
        q.panel(q.W/2,4.747,0,q.W,3.671,teja)
        q.panel(q.W/2,4.759,.025,q.W,1.419,cal,'cristal')
        for(const y of [4.033,4.738,5.481])q.panel(q.W/2,y,.036,q.W,.069,c)
        q.panel(q.W/2,H-.521,.023,q.W,1.176,0x9c513f)
      }
      box((l+r)/2,H-.528,.657,r-l,1.112,.067,j===1?0xedd8c0:teja)
      for(let i=0;i<12;i++)box(l+(i+.5)*(r-l)/12,H-.546,.737,.087,1.092,.122,c)
      box((l+r)/2,H+.062,.473,r-l+.127,.082,.706,c)
    }
    ventana(g,detalle,(l+r)/2,4.787,r-l-.052,1.407,0xe8d9ba,'cortina',.677,4)
  }
}

function azulejoPagadorNorte(g,detalle) {
  const {W,H,panel,box,band}=g,granate=0x8f3434
  if(!detalle){
    const n=Math.ceil(W/1.832)
    for(let i=0;i<n;i++)panel(W*(i+.5)/n,1.662,.021,W/n,3.194,0xc25437,'azulejos')
    band(1.803,.075,.043,cal)
    band(3.137,.134,.344,0xb66a46)
    box(W/2,4.871,.142,W,3.469,.316,0xede3ca)
    for(let j=0;j<8;j++)box(W*(j+.5)/8,H+.023,.077,W*.062,.416,.467,0xefe5d2)
    band(H-.153,.259,.477,0xede1cc)
    for(let j=0;j<5;j++){
      const x=W*(.105+j*.198)
      box(x,3.853,.319,.893,1.257,.078,granate)
      if(j!==4)box(x+W*.095,4.896,.319,.197,3.241,.139,0xf0e8d8)
    }
    box(W*.518,H+.839,.238,.051,2.278,.047,0x7b7164)
  }
  for(let j=0;j<5;j++)ventana(g,detalle,W*(.105+j*.198),5.199,1.671,1.46,granate,'visillo',.328,3)
  for(const f of [.043,.259,.932])vano(g,detalle,W*f,.848,2.649,granate,'madera',0xeaa293,.058)
  for(const f of [.15,.371,.81]){
    ventana(g,detalle,W*f,2.021,1.006,1.492,granate,'cortina',.065,2)
    if(detalle)barras(g,W*f,1.055,2.024,1.562,.184,granate)
  }
  const x=W*.585
  vano(g,detalle,x,3.16,2.75,granate,'metal',0xb9474c)
  if(detalle)for(let i=-5;i<=5;i++){
    const y=1.918-Math.abs(i)*.139
    box(x+i*.26,y,.152,.224,.199,.044,0xc7a265)
    panel(x+i*.26,y+.023,.176,.111,.061,0xe9c686)
  }
}

function ventanasEnPunta(g,detalle) {
  const {W,H,box,panel,band}=g,madera=0x945c3b
  if(!detalle){
    for(let i=0;i<3;i++)for(let j=0;j<4;j++)panel((i+.5)*W/3,(j+.5)*H/4,.019,W/3,H/4,0xe8bfac,'ladrillo')
    for(const y of [3.049,6.013,8.928])band(y,.234,.156,0xb4a292)
    for(let i=0;i<3;i++)box(W*i/2,H+.117,.016,.858,.311,.201,0xb26a51)
  }
  for(const y of [4.914,7.826])for(const f of [.261,.739]){
    const x=W*f,b=W*.183
    for(const s of lados){
      const at=g.plano(x+(s<0?-b:0),s<0?.088:.393,x+(s<0?0:b),s<0?.396:.088)
      if(!detalle){
        at.panel(at.W/2,y-1.062,.014,at.W,.893,0xebbaa3,'ladrillo')
        at.panel(at.W/2,y+.845,.015,at.W,.233,0x96877c)
      }
      ventana(at,detalle,at.W/2,y,at.W-.044,1.314,madera,'espejo',.033,2)
    }
  }
  hojas(g,detalle,W*.213,2.107,2.668,madera)
  hojas(g,detalle,W*.61,1.173,2.587,madera)
  if(!detalle)panel(W*.716,2.827,.042,2.751,.279,cal,'cristal')
}

function galeriaSotomayor(g,detalle){
  const {W,H,p,panel,box}=g
  if(p.azul){
    if(!detalle){
      panel(W/2,H/2,.017,W,H,0x468aa5,'azulejos')
      box(W/2,H,.061,W,.134,.218,teja)
    }
    vano(g,detalle,W*.534,2.377,2.588,chapa,'cortinaMetal',0xc4cecd)
    return
  }
  if(p.granate){
    if(!detalle){
      panel(W/2,H/2,.021,W,H,0xb94a37,'azulejos')
      box(W/2,4.773,.274,W-.103,3.589,.573,vino)
      for(const y of [3.807,4.419,6.161])box(W/2,y,.548,W,.118,.17,cal)
    }
    ventana(g,detalle,W/2,5.266,W-.432,1.537,nogal,'cortina',.579,5)
    hojas(g,detalle,W/2,W-.739,2.867,nogal)
    return
  }
  if(!detalle){
    sillares(g,0,W,.119,2.626,piedra,.016,.49)
    box(W*.344,5.637,.249,W*.668,5.837,.569,p.color)
    box(W/2,H-.131,.264,W,.154,.795,0x90665b)
  }
  for(const y of [4.638,7.193]){
    ventana(g,detalle,W*.338,y,3.724,1.702,0x7b5042,'visillo',.556,6)
    ventana(g,detalle,W*.834,y,1.203,1.31,nogal,'cortina',.042,2)
  }
  for(const f of [.52,.845])hojas(g,detalle,W*f,1.031,2.368,nogal)
  ventana(g,detalle,W*.226,1.732,1.442,1.304,nogal,'abarrotes',.065,2)
  if(detalle){
    barras(g,W*.226,1.458,1.694,1.352)
    panel(W*.264,1.838,.19,.585,.877,rojo,'afiches')
  }
}

export const casasPagadorSotomayor={
  portonesPagadorNorte,tallerPagadorNorte,miradoresPagadorNorte,azulejoPagadorNorte,ventanasEnPunta,galeriaSotomayor,
}
