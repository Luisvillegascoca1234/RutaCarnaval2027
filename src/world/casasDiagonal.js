import { ventana } from './carpinteria'
import { sillar } from './octubreSurOficios'
import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { garabato, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const nogal=0x604038, vino=0x863837, ocre=0xc69f6b, siena=0xa66352
const marfil=0xe5d9c8, granito=0x918477, gris=0x8a8681, pino=0x81493a
const oro=0xe5b94c, azul=0x375786

function ventanal(g,detalle,x,b,y,d=.044,alto=1.47){
  const {panel}=g,n=Math.max(2,Math.round(b/.596))
  ventana(g,detalle,x,y,b,alto,nogal,'cortina',d,n)
  if(!detalle)return
  for(let i=0;i<n;i++){
    const a=x+((i+.5)/n-.5)*b
    panel(a,y,d+.075,b/n-.046,alto-.16,i%4===1?0xd1b9a1:0xb4aaa0,'visillo')
    panel(a,y+alto*.271,d+.081,b/n-.05,.046,pino)
  }
  for(const s of lados)panel(x,y+s*alto*.466,d+.091,b,.047,nogal)
}

function tejidoDiagonal(g,detalle,x){
  ventana(g,detalle,x,2.055,1.751,1.446,vino,'cortina',.079,3)
  if(!detalle)return
  g.frame(x,2.047,.199,1.713,1.425,vino,.043,.116)
  for(const s of lados){
    for(const k of [.612,.811]){
      g.line(x+s*k,2.059,x+s*(k-.692),2.756,.231,.039,vino)
      g.line(x+s*k,2.059,x+s*(k-.692),1.349,.231,.039,vino)
    }
    g.panel(x+s*.591,2.055,.229,.042,1.433,vino)
  }
  g.panel(x,2.055,.229,1.723,.035,vino)
}

// La foto de la novia queda sobre el hueco de la derecha al seguir
// la Diagonal desde Montesinos. El portal aparece abierto y cerrado
// en dos tomas, aquí se deja una hoja contra el costado.
function noviasDiagonal(g,detalle){
  const {W,H,box,panel}=g,x=W*.245
  if(!detalle){
    g.mosaico(W/2,2.346,.019,W,4.403,0xc29a84,'baldosa',2.419,2.336)
    zocalo(g,.73,0xb9a081,'piedra',.029)
    for(const y of [.947,3.29,4.543,7.344,H-.131])g.band(y,.091,.101,y>4.5?siena:marfil)
    box(W*.333,7.103,.159,W*.647,6.557,.345,0xe3c7a0)
    g.mosaico(W*.333,4.144,.337,W*.646,.827,0xc29a84,'baldosa',2.419,2.336)
    box(W*.332,7.469,.361,W*.66,.136,.116,siena)
    box(W*.332,H-.124,.247,W*.668,.146,.541,vino)
    box(x,3.532,.108,2.013,1.037,.148,0xdaa7a5)
  }else{
    panel(x,3.524,.194,1.927,.974,0xdb9c99)
    for(const s of lados){
      const a=x+s*.711
      g.ring(a,3.738,.204,0,0,.103,0x71524b)
      panel(a,3.556,.206,.212,.243,cal)
      g.quad([a-.087,3.51,.207],[a+.087,3.51,.207],[a+.246,3.121,.207],[a-.231,3.134,.207],0xe6d5c5)
    }
    g.label('Elegante',x,3.772,.212,1.192,.198,0x743c43)
    for(let i=0;i<4;i++)panel(x,3.522-i*.091,.209,1.01-i*.091,.024,0x986f67)
    cajaLuz(g,.911*W,2.222,.081)
    for(let j=0;j<4;j++)panel(.461*W,1.625+j*.167,.099,.292,.133,j%2?cal:0xaabdc3,'afiches')
  }
  vano(g,detalle,x,1.609,2.723,nogal,'ropa',0xebdfce,.059)
  if(detalle){
    box(x-.641,1.493,.179,.263,2.776,.127,nogal)
    panel(x,2.812,.232,1.774,.373,0x794c34,'cortinaMetal')
  }
  tejidoDiagonal(g,detalle,.696*W)
  for(const y of [5.706,8.815]){
    ventanal(g,detalle,x,1.852,y,.389)
    if(y>8)ventanal(g,detalle,W*.827,1.269,y)
  }
}

function terraza(g,detalle,c,techo){
  const {W,H,box}=g
  const a=W*.216
  if(!detalle){
    box(W/2,3.524,-3.01,W,7.04,5.982,g.p.color)
    box(a,(H+7.041)/2,-1.013,a*2,H-7.041,3.073,c)
    box(a,H-.076,-.943,2*a+.04,.154,3.146,techo)
    for(let j=0;j<6;j++)box(.476*W+j*W*.099,7.527,-.136,.037,1.109,.037,hierro)
    for(let j=0;j<4;j++)box(.715*W,7.519+j*.169,-.137,W*.569,.039,.051,hierro)
  }
  ventanal(g,detalle,a,a*1.534,8.86,.573,1.344)
}

function balconAzafran(g,detalle){
  const {W,box,panel,r}=g
  sillar(g,detalle,3.248,0xe4c392,0x965c4d,8,.676)
  if(!detalle){
    box(W/2,5.208,.313,W,3.746,.639,0xd6b778)
    for(const [y,h,d,c] of [[3.19,.263,.726,0xe4b354],[3.386,.148,.766,vino],[6.444,.098,.695,siena],[7.067,.191,.781,siena]])
      g.band(y,h,d,c)
    for(const x of [.064,.634,.927])box(x*W,5.179,.674,.388,3.513,.107,0xe2c896)
    for(let i=0;i<31;i++){
      const a=.62+r()*(W-1.29)
      panel(a,3.733+r()*.267,.646,.072+r()*.14,.029+r()*.082,i%3?0xbaa787:0xc9b796)
    }
  }else garabato(g,W*.718,W*.952,.893,0x7e5a49,.063)
  ventanal(g,detalle,.314*W,W*.529,5.377,.695)
  ventanal(g,detalle,.811*W,W*.281,5.377,.714)
  puertaVieja(g,detalle,W*.172,2.442,2.964,nogal,.079,4)
  puertaVieja(g,detalle,W*.455,2.002,2.964,0x62352b,.079,3)
  tejidoDiagonal(g,detalle,W*.744)
  terraza(g,detalle,0xe1ba8e,vino)
}

function hojaBicolor(g,detalle,x,b){
  const {box,panel}=g,y=1.617,h=2.967
  if(!detalle){
    box(x,y,.061,b,h,.114,nogal)
    box(x,.158,.11,b+.131,.073,.312,granito)
    return
  }
  for(let j=0;j<4;j++){
    const a=x+(j-1.5)*b/4
    box(a,y,.12,b/4-.041,h,.031,0x6b4239)
    for(let k=0;k<5;k++){
      const v=y+(k-2)*.569
      panel(a,v,.143,b/4-.184,.397,0x9c6e5b)
      panel(a,v,.158,b/4-.24,.347,0xe6d4c8)
    }
  }
  box(x,1.321,.21,.191,.089,.071,0xa18865)
}

function sastreriaDiagonal(g,detalle){
  const {W,H,box,panel,r}=g,a=W*.862,b=W*.439
  // Chapado de bloques grises con las juntas alternadas, dovelas
  // bajo el mirador y dos portones de cuatro hojas con tableros claros.
  sillar(g,detalle,3.176,0xaca695,0x4d392f,9,.574)
  if(!detalle){
    box(W/2,5.423,.28,W,3.824,.608,0xc1ad97)
    box(W/2,3.339,.012,W,.392,.131,0xd1b694)
    box(W/2,3.602,.339,W,.107,.753,0x754d44)
    box(W/2,5.004,.628,W+.032,.092,.185,gris)
    box(W/2,H-.092,.263,W,.161,.942,0x9f927b)
    box(W*.243,H+1.114,-2.232,W*.452,2.571,3.557,0xbba88e)
    box(W*.246,H+2.399,-2.131,W*.463,.151,3.987,0x85554a)
    panel(a,1.523,.06,1.914,1.967,0x422e26,'madera')
    panel(b,1.582,.064,1.653,1.978,0xede1cf,'ropa')
  }else{
    for(let j=0;j<37;j++){
      const x=(j+.5)*W/37
      g.line(x,3.534,x+.131*Math.sin(8*Math.PI*x/W),3.153,.09,.027,nogal)
    }
    for(let i=0;i<58;i++){
      const x=.066+r()*(W-.132),y=3.662+r()*.691
      const color=i%7===0?0x476660:0xb29d85
      g.quad([x-.089,y,.598],[x+.036,y-.049,.598],[x+.089,y+r()*.082,.598],[x+.022,y+.096,.598],color)
    }
    g.frame(a,1.529,.137,1.928,1.987,nogal,.097,.1)
    g.frame(b,1.579,.137,1.654,1.981,nogal,.097,.1)
    for(let i=0;i<3;i++){
      panel(b,1.211+.524*i,.126,1.627,.033,0x564039)
      for(let j=0;j<6;j++){
        const x=b-.653+j*.256
        const y=1.304+.513*i+r()*.094
        panel(x,y,.111,.071+r()*.149,.162+r()*.218,[oro,azul,siena,cal,0x639877][(i+j*2)%5])
      }
    }
    for(let j=0;j<3;j++)panel(a,.964+j*.49,.081,1.856,.026,0x704a36)
    g.label('SASTRERÍA',a,2.212,.114,1.868,.304,0xb56129)
    g.label('SASTRERÍA',a,2.253,.121,1.862,.304,cal)
    for(const s of lados){
      g.ring(a+s*.112,1.559,.123,.069,.078,.023,cal)
      g.line(a+s*.069,1.622,a-s*.142,1.981,.124,.037,cal)
      const x=a+s*.454
      g.label(s<0?'Ad':'ill',x,1.798,.112,.498,.335,oro)
      g.label(s<0?'Ad':'ill',x-.024,1.813,.122,.497,.323,azul)
    }
    cajaLuz(g,.037*W,1.957,.089)
    box(W-.051,5.492,.692,.081,3.717,.099,gris)
  }
  hojaBicolor(g,detalle,.197*W,2.765)
  hojaBicolor(g,detalle,.641*W,2.147)
  for(const [x,b] of [[.147,.247],[.499,.426],[.854,.238]])ventanal(g,detalle,x*W,b*W,5.945,.639,1.617)
  ventanal(g,detalle,.243*W,W*.269,8.68,-.413,1.179)
}

function postigosDiagonal(g,detalle){
  const {W,box,panel}=g
  sillar(g,detalle,3.442,0xbfa784,0x736452,8,.549)
  if(!detalle){
    box(W/2,5.312,.331,W,3.732,.684,0xdabe7d)
    for(const [y,h,d] of [[3.261,.155,.163],[3.492,.138,.743],[6.718,.129,.817],[7.163,.083,.746]])g.band(y,h,d,ocre)
    panel(W*.722,2.051,.116,W*.362,1.621,nogal,'madera')
    for(const s of lados)box(W*(.723+.091*s),2.058,.152,W*.174,1.536,.079,0x78483b)
  }else{
    for(const s of lados){
      const a=W*(.722+.09*s)
      panel(a,2.138,.202,.65,.383,0x93847a,'afiches')
      for(let j=0;j<3;j++)panel(a,1.733+j*.436,.195,1.213,.034,nogal)
    }
    box(.015*W,3.891,.213,.083,7.547,.091,granito)
  }
  terraza(g,detalle,0xd7bd84,0x866243)
  for(const x of [.274,.735])ventanal(g,detalle,x*W,.416*W,5.687,.722,1.699)
  puertaVieja(g,detalle,.12*W,.986,2.723,nogal,.058,3)
  puertaVieja(g,detalle,.373*W,1.647,2.72,nogal,.059,3)
}

// La bajante pasa de la junta de las ventanas superiores al zócalo
// mediante un codo largo y dos apoyos en rombo.
function bajanteDiagonal(g,detalle){
  const {W,H,box,panel}=g
  sillar(g,detalle,1.459,0x988c78,0x6b4c3d,4,.633)
  if(!detalle){
    for(const y of [4.81,6.268,H-.099])g.band(y,.087,.123,y<5?vino:ocre)
    box(W*.491,7.286,.216,.103,4.611,.137,gris)
    box(W*.357,2.171,.161,.103,4.264,.119,nogal)
    g.line(W*.356,4.243,W*.491,4.991,.199,.118,nogal)
  }else{
    for(let i=0;i<2;i++){
      const x=W*.444,y=5.459+.594*i
      g.quad([x-.323,y,.193],[x,y+.294,.193],[x+.319,y,.193],[x,y-.277,.193],gris)
      panel(x,y,.198,.073,.079,nogal)
    }
    cajaLuz(g,W*.857,1.662,.077)
    cajaLuz(g,W*.917,1.646,.077)
    garabato(g,W*.403,W*.581,1.694,0x6c9469,.068)
    garabato(g,W*.817,W*.957,1.284,0x504d41,.061)
  }
  for(const x of [.218,.747])for(const y of [5.647,8.498])
    ventanal(g,detalle,x*W,W*.364,y,.055,y<6?1.253:1.177)
  for(const x of [.142,.711])puertaVieja(g,detalle,W*x,1.436,2.893,0x794038,.058,4)
  ventana(g,detalle,W*.49,2.322,1.116,.937,nogal,'cristal',.058,2)
  if(detalle)for(let j=-3;j<=3;j++)box(W*.49+.159*j,2.318,.154,.028,.977,.048,nogal)
}

function escalonesDiagonal(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    zocalo(g,.732,granito)
    for(const [y,d] of [[1.186,.122],[3.347,.116],[6.607,.177],[6.733,.147]])g.band(y,.09,d,pino)
    for(let j=0;j<3;j++){
      const w=1.286-j*.337
      box(W-w/2,H+.163+.26*j,-.129,w,.288,.312,marfil)
    }
    box(W*.046,3.764,.154,.089,7.235,.081,0x4b4443)
  }else{
    garabato(g,.081*W,.679*W,.914,0x9d4438,.056)
    garabato(g,.558*W,.679*W,1.858,0x684e42,.055)
  }
  puertaVieja(g,detalle,.802*W,1.097,2.726,pino,.066)
  ventanal(g,detalle,W*.391,1.762,2.251,.067,1.032)
  for(const x of [.367,.766])ventanal(g,detalle,x*W,1.41,5.514,.048,1.113)
}

export const frentesDeDiagonal={noviasDiagonal,balconAzafran,sastreriaDiagonal,postigosDiagonal,bajanteDiagonal,escalonesDiagonal}
