import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { zocalo, vano, garabato } from './potosiNorteCasas'
import { cajaLuz, chapas } from './potosiCasas'
import { prohibido } from './rodriguezPiezas'

const nogal=0x573a32, crema=0xc8ac88, rojo=0xa54836, sillar=0xaa9781
const gris=0x7c7973, plata=0xb9bfbd, humo=0x52565a

// Una sola cornisa enlaza los dos zaguanes, la cortina de metal y
// las rejas. La bajante y el cable pasan entre la segunda y tercera hoja.
function zaguanesMontesinos(g,detalle){
  const {W,H,box,panel,band,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.015,W,H,0xd7c1a1,'estuco',4.136,3.341)
    zocalo(g,.768,0xa38a74,'piedra',.018)
    for(const [y,b,d,c] of [[3.492,.092,.115,gris],[3.581,.061,.149,0xcaab82],
      [6.447,.077,.089,sillar],[6.591,.082,.183,crema],[H-.153,.246,.169,crema],[H-.041,.095,.229,sillar]])
      band(y,b,d,c)
  }
  for(const [i,f] of [.106,.303,.512,.713,.904].entries()){
    const x=W*f
    ventana(g,detalle,x,5.116,1.576,1.459,nogal,'cortina',.072,3)
    if(!detalle)continue
    for(const s of lados)panel(x,5.117+.237*s,.163,1.576,.041,nogal)
    if(i%2)continue
    for(let j=0;j<9;j++){
      const h=.061+r()*.179
      panel(x+.736*(r()-.5),4.297-h*.5,.037,.099,h,0xb4a283)
    }
  }
  vano(g,detalle,W*.102,2.233,2.861,0x887665,'cortinaMetal',plata,.052)
  for(const f of [.327,.511])puertaVieja(g,detalle,W*f,1.511,2.927,0x4b302a,.069,3)
  for(const f of [.717,.894]){
    const x=W*f
    ventana(g,detalle,x,2.064,1.666,1.714,nogal,'cortina',.055,3)
    if(detalle){
      for(let j=0;j<9;j++)box(x,1.289+j*.193,.178,1.68,.036,.037,cal)
      for(const s of lados)panel(x+s*.563,2.034,.174,.041,1.665,0xcac4b8)
    }
  }
  if(detalle){
    garabato(g,W*.756,W*.822,1.047,0x536879,.052)
    garabato(g,W*.908,W*.984,1.047,0x5f6e83,.054)
    cajaLuz(g,W*.424,2.129,.109)
    box(W*.424,4.534,.088,.063,5.791,.076,gris)
    for(let i=0;i<21;i++){
      const x=.103+r()*(W-.193),y=i%2?3.373:6.362
      g.quad([x-.127,y,.027],[x+.078,y-.231*r(),.027],[x+.16,y-.037,.027],[x+.218,y+.056,.027],0xb8997a)
    }
  }
}

function pavesFedecomin(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.017,W,H,0xede4d9,'estuco',4.311,3.715)
    zocalo(g,.619,0xb19d87)
    for(const [y,d] of [[H-.534,.104],[H-.414,.158],[H-.112,.237]])g.band(y,.103,d,y>H-.2?rojo:0xcab8a3)
    panel(W/2,5.427,.071,1.131,1.679,0xa8afa6)
  }else{
    for(let i=0;i<5;i++)for(let j=0;j<7;j++){
      const a=W/2+(i-2)*.217,y=5.436+(j-3)*.234
      panel(a,y,.086,.196,.217,0xc3ccc3,'cristal')
      panel(a,y+.077,.101,.139,.011,0xc8d9cf)
    }
    g.frame(W/2,5.42,.124,1.123,1.644,crema,.078,.084)
    box(W/2,4.528,.115,1.327,.086,.243,rojo)
    box(W*.426,3.934,.113,.039,7.267,.047,0x8a7154)
    cajaLuz(g,W*.625,.537,.086)
  }
  for(const s of lados){
    const a=W*(.5+s*.289)
    ventana(g,detalle,a,5.386,W*.286,1.659,0xb6a78e,'visillo',.072,4)
    vano(g,detalle,a,W*.217,2.844,0x8c9290,'cortinaMetal',0xa8b2b6)
    if(!detalle)box(a,4.502,.145,W*.313,.075,.291,rojo)
    else{
      panel(a,2.874,.15,W*.218,.383,humo)
      for(let j=0;j<19;j++)box(a+W*.218*((j+.5)/19-.5),2.868,.168,.022,.393,.021,plata)
    }
  }
  vano(g,detalle,W/2,1.259,2.961,0x727c78,'porton',0x808984,.069)
  if(detalle)panel(W/2,2.741,.097,1.143,.366,0x645c53,'cristal')
}

// La casa blanca en voladizo sobresale entre dos cerramientos.
// La saliente continúa por los costados hasta la medianera de adobe.
function cuboMontesinos(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,1.715,.016,W,3.373,0xbfb5a9,'baldosa',2.864,2.842)
    box(W/2,5.351,.378,W,4.062,.761,0xeae9e2)
    box(W/2,7.326,.377,W+.083,.088,.971,0xb4aa99)
    box(W*.663,H+.217,.259,W*.449,.451,.462,0xded7ca)
    box(.891*W,H+.349,-2.102,.136,.686,5.126,0xe7ddd4)
    for(let j=0;j<6;j++)panel(W*(j+.5)/6,4.125,.774,W/6-.03,1.417,cal)
    box(W*.514,4.844,.821,W*.763,.099,.211,gris)
  }
  ventana(g,detalle,W*.513,5.646,W*.72,1.491,0x7e7969,'visillo',.801,5)
  puertaVieja(g,detalle,.177*W,1.061,2.636,0x78503b,.059)
  vano(g,detalle,.603*W,W*.412,2.621,0x726555,'cortinaMetal',0xa89079,.055)
  if(detalle){
    garabato(g,W*.282,W*.391,1.619,0x625449,.048)
    garabato(g,W*.832,W*.979,1.429,0xf0e6d6,.05)
    panel(W*.175,3.003,.036,.312,.161,hierro)
    panel(W*.598,2.637,.099,W*.399,.281,0x46392d)
    for(let j=0;j<23;j++)panel(W*(.4+.398*j/22),2.641,.118,.028,.27,0x785646)
    for(const f of [.141,.844])g.line(W*f,7.241,W*(f-.112),6.468,.792,.018,0xb9afa6)
  }
}

function solarEntreTapias(g,detalle){
  const {W,H,box,panel,r,p}=g
  const oeste=p.chapaOscura
  chapas(g,detalle,0,W,H,.039)
  if(!detalle){
    box(W/2,.142,-3.359,W,.192,6.761,0xb19f8e)
    box(W/2,1.761,-5.42,W,3.51,.154,0xb4997d)
    g.mosaico(W/2,1.761,-5.329,W,3.493,0xdbb194,'ladrillo',2.123,1.152)
    box(W*.5,H-.159,-.076,W,.084,.122,0x846345)
    if(oeste){
      const pared=g.plano(W,-6.774,W,-.012)
      pared.mosaico(pared.W/2,2.82,.022,pared.W,5.632,0x957d69,'estuco',3.228,2.914)
      for(const y of [5.291,5.702])pared.band(y,.107,.127,sillar)
    }else{
      const medianera=g.plano(0,-.007,0,-6.246)
      medianera.mosaico(medianera.W/2,3.133,.022,medianera.W,6.257,0xc49578,'ladrillo',2.276,1.198)
      medianera.quad([0,6.23,.018],[3.19,7.061,.018],[6.246,6.23,.018],[0,6.209,.018],0x9e735f)
      for(const [x,y,u,v] of [[0,6.268,3.19,7.087],[3.19,7.087,6.246,6.262]])
        medianera.line(x,y,u,v,.024,.158,gris)
      // La chapa de la entrada se apoya en postes de madera.
      box(W*.201,H+.058,.252,W*.378,.113,.821,0x9c6957,-.229)
      box(W*.376,1.557,.129,.071,2.918,.092,0x6e5638)
    }
    return
  }
  const n=Math.ceil(W/.113)
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n
    panel(x,1.511,.069,.053,2.463,oeste?0xb3af9e:0xd6cbb7)
    if(i%7===0)box(x,1.69,.027,.064,3.219,.101,0x6f6457)
    if(i%2===0){
      panel(x,.771+r()*1.792,.093,.062+r()*.111,.072+r()*.156,0xcfc9ba)
      if(oeste)box(x,.169+r()*.038,.159,.126+r()*.183,.105+r()*.193,.277,0x9b836c,r()*.39)
    }
  }
  if(oeste)for(let k=1;k<8;k++){
    const x=k*W/8,y=2.046+r()*.435
    panel(x,y,.096,.681,.55,0x999a8e,'afiches')
    for(let j=0;j<11;j++)panel(x+(r()-.5)*.71,y+(r()-.5)*.533,.103,r()*.211,.023+r()*.137,0xbab7ab)
  }
  else panel(W*.674,1.71,.11,1.327,.888,0xe3d2be,'afiches')
}

// Primer vano del muro largo, tras el patio con sombrilla.
function arcoDelSolar(g,detalle){
  const {W,H,panel,box}=g,x=W*.564,b=1.719
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,0xd3b58d,'estuco',2.879,3.642)
    zocalo(g,.791,sillar)
    for(const [h,d,c] of [[.885,.129,sillar],[H-.895,.148,0xb79b6b],[H-.251,.321,0x664032],[H-.113,.484,gris]])
      g.band(h,.124,d,c)
    panel(x,1.79,.067,b,3.273,0x854738,'madera')
    g.arch(x,3.401,.219,b/2,.718,.157,0x83594c,hierro,16,.137)
    g.arch(x,3.404,.237,b/2+.119,.862,.069,0xc69f7f,undefined,16,.062)
    for(const s of lados){
      box(x+s*(b/2+.085),1.785,.106,.174,3.274,.221,0x83594c)
      box(x+s*(b/2+.085),3.355,.146,.316,.103,.296,sillar)
    }
  }else{
    for(let j=-4;j<=4;j++)panel(x+j*.178,1.779,.111,.03,3.226,nogal)
    box(x,3.424,.197,b+.467,.111,.237,nogal)
    prohibido(g,x+.249,2.621,.198)
    garabato(g,W*.053,W*.313,.948,0x93795d,.046)
  }
  ventana(g,detalle,x,5.067,1.492,1.174,nogal,'cortina',.052,3)
  if(detalle)rejas(g,x,5.067,.182,1.474,1.147,nogal)
}

export const patiosEntreTalleres={zaguanesMontesinos,pavesFedecomin,cuboMontesinos,solarEntreTapias,arcoDelSolar}
