import { ventana, balcon, alero } from './carpinteria'
import { rejas } from './edificiosPagador'
import { banderola } from './localesCentro'
import { miradorCurvo } from './edificiosOctubre'

const cal=0xf6efe2, crema=0xead7b9, gris=0x857b6e, hierro=0x373639, rojo=0xb62d31, verde=0x21764a, oro=0xeeb333
const lados=[-1,1]

// Mural de la medianera oeste, perpendicular a la fachada amarilla. El
// danzarín, las tres franjas y la inscripción son trazos de la propia malla.
function mural(g,detalle){
  const paño=g.plano(-.044,-2.829,-.044,.011)
  const {W,panel,label,line,ring,quad}=paño
  const a=W*.5
  if(!detalle){
    panel(a,3.14,0,W,6.262,0xcbdbde)
    g.quad([-14,.117,0],[0,.117,0],[0,.117,-2.87],[-14,.117,-2.87],0xb5a99a)
    return
  }
  for(const [i,texto] of ['FRATERNIDAD','ARTÍSTICA Y','CULTURAL'].entries())
    label(texto,a,5.324-.274*i,.026,2.028,.239,hierro)
  label('La Diablada',a,1.025,.038,2.341,.327,hierro)
  for(let i=0;i<3;i++)panel(a-i*.141,1.998-i*.132,.028,2.632-.452*i,.11,[rojo,oro,verde][i])
  const trazo=(c,w,p,d=.061)=>p.slice(1).forEach(([x,y],i)=>line(a+p[i][0],p[i][1],a+x,y,d,w,c))
  trazo(cal,.19,[[.02,3.583],[.172,3.267],[.041,2.988],[-.241,2.208],[-.4,1.828]])
  trazo(cal,.176,[[.113,3],[.743,3.192],[.803,3.075],[.582,2.341]])
  trazo(rojo,.128,[[-.267,2.146],[-.423,1.691],[-.284,1.584]])
  trazo(rojo,.135,[[.686,2.856],[.493,2.303],[.702,2.345]])
  trazo(oro,.089,[[-.181,2.831],[.081,3.134],[.431,2.703]])
  trazo(cal,.118,[[.664,3.772],[.258,3.496],[.034,3.556],[-.369,3.694],[-.721,3.247]])
  for(const s of lados) {
    const p=(x,y)=>[a+s*x,y,.04]
    quad(p(.12,3.524),p(.766,3.743),p(1.174,4.046),p(.631,3.482),s>0?rojo:verde)
    trazo(rojo,.099,[[.198*s,3.818],[.48*s,4.128],[.443*s,4.336],[.647*s,4.56]])
    trazo(verde,.064,[[.446*s,3.65],[.94*s,3.839],[1.22*s,4.17]])
  }
  ring(a,3.793,.067,.004,.004,.267,rojo,18)
  for(const s of lados) {
    ring(a+s*.129,3.857,.078,.059,.058,.034,cal)
    trazo(oro,.044,[[.114*s,4.03],[.186*s,4.239],[.117*s,4.36]],.086)
  }
  trazo(cal,.038,[[-.128,3.75],[.039,3.653],[.136,3.759]],.089)
  ring(a,5.866,.076,.124,.122,.064,oro)
}

function frater(g,detalle) {
  const {W,H,arch,box,panel,band,label,frame,ring,line}=g
  mural(g,detalle)
  if(!detalle) {
    band(.524,.916,.034,0x8b7f71)
    band(H-.074,.163,.532,cal)
    band(H-.228,.15,.401,crema)
    band(H-.476,.094,.169,cal)
    band(H-1.157,.102,.109,cal)
    for(let i=0;i<9;i++)panel((i+.5)*W/9,3.224,.018,W/9,1.495,g.p.color)
  }else {
    for(let k=0;k<9;k++)panel(W/2,1.119+k*.476,.022,W,.019,0xd6a961)
    for(let x=.134;x<W;x+=.209)box(x,H-.388,.166,.093,.093,.132,cal)
    box(W/2,5.127,.283,6.167,.041,.064,0x9c6935)
    label('La Frater 70 Años',W/2,5.394,.323,6.519,.446,0x352e2d)
    label('La Frater 70 Años',W/2-.023,5.431,.361,6.513,.45,0x416496)
    const a=W*.237
    panel(a,3.255,.068,1.249,1.862,0xf2eadf,'piedra')
    frame(a,3.255,.196,1.246,1.84,cal,.065,.145)
    ring(a,3.898,.092,.064,.102,.068,rojo)
    for(const [j,texto] of ['Fraternidad','Artística','y Cultural','La Diablada','1944 – 2014'].entries())
      label(texto,a,3.581-.226*j,.091,1.045,.152,hierro)
  }
  for(const [i,f] of [.129,.382,.618,.871].entries()){
    const x=W*f,central=i===1||i===2
    const b=W*(central?.154:.101), y0=central?.287:.938, alto=4.011-y0
    if(!detalle){
      panel(x,y0+alto/2,.059,b,alto,0xdcdad1,'cristal')
      arch(x,4.009,.185,b/2,.778,.126,0x9e927e,0x485561,18,.129)
      for(const s of lados){
        const a=x+s*(b/2+.163)
        box(a,2.597,.124,.299,4.322,.304,cal)
        box(a,.563,.175,.431,.872,.367,0xa69887)
        box(a,4.878,.165,.389,.292,.427,cal)
        box(a,5.384,.104,.239,.714,.213,cal)
      }
    }else{
      const n=central?13:9
      for(let j=0;j<n;j++) {
        const t=(j+.5)/n, a=x+b*(t-.5)
        const h=4.036+.623*Math.sqrt(1-(2*t-1)**2)
        panel(a,(h+y0)/2,.217,.026,h-y0,hierro)
        panel(a,h,.219,.064,.08,0xb19149)
        for(const y of [2.081,3.31])ring(a,y,.226,.044,.104,.016,hierro,7)
      }
      for(const y of [1.544,2.528,3.139,3.478,3.707])panel(x,y,.218,b,.031,hierro)
      ring(x,3.952,.222,.292,.244,.022,hierro,18)
      for(const s of lados) {
        const a=x+s*(b/2+.163)
        line(x,4.164,x+b*.48*s,3.746,.213,.026,hierro)
        for(let j=-1;j<=1;j++){
          panel(a+.087*j,2.819,.281,.022,3.522,crema)
          ring(a+.106*j,4.859,.397,.048,.082,.021,0xc3ab85,9)
        }
      }
    }
  }
}

function girasoles(g,detalle) {
  const {W,H,band,box,panel,label}=g
  const h=(H-3.984)/8
  const lateral=g.plano(-.032,-g.p.fondo,-.032,0)
  if(!detalle) {
    band(3.71,.544,.752,cal)
    band(H-.149,.269,.657,0xd79947)
    for(const s of lados)box(W/2+s*(W/2-.217),(H+3.41)/2,.306,.436,H-3.41,.756,0xdba359)
    for(let i=0;i<5;i++){
      const x=(i+.5)*W/5
      if(i!==1)panel(x,1.79,.098,W/5-.116,3.386,0xadada7,'metal')
    }
    lateral.panel(lateral.W/2,H/2,.014,lateral.W,H,0xe4e1d9,'cemento')
  }else{
    label('Edificio',W*.279,2.527,.154,1.695,.248,gris)
    label('Girasoles',W*.309,2.143,.154,2.183,.351,gris)
    label('Fisioterapia & Kinesiología',W*.384,5.135,.412,6.952,.247,cal)
    label('ODONTOLOGÍA',W*.817,5.418,.446,3.551,.278,verde)
    box(W*.812,5.199,.381,4.499,1.069,.103,cal)
    label('INTEGRAL',W*.813,4.993,.45,2.377,.226,0x618492)
  }
  for(let i=0;i<8;i++){
    const y=3.984+i*h
    if(!detalle){
      for(let j=0;j<6;j++)panel(.399+(j+.5)*(W-.798)/6,y+h*.553,.315,(W-.798)/6,h*.695,0xcdbbaa,'cortina')
      band(y+.291,.714,.511,cal)
      band(y+h-.072,.202,.503,cal)
      for(let j=0;j<3;j++)lateral.panel(3.471+j*4.044,y+h*.639,.043,3.227,.685,0x545254)
      lateral.panel(lateral.W/2,y,.049,lateral.W,.076,0xb2a394)
    }else for(let j=.55;j<W-.306;j+=.924)panel(j,y+h*.547,.354,.052,h*.673,0x514442)
  }
}

function torreAlba(g,detalle){
  const {W,H,band,panel,box,plano}=g
  const h=H/15
  const b=W/5
  if(!detalle){
    for(let i=0;i<=5;i++) {
      const x=.139+(W-.278)*i/5
      box(x,H*.5,.365,.281,H,.736,0x976551)
    }
    for(let i=0;i<15;i++){
      const y=h*i
      band(y+h-.128,.243,.871,0x90847a)
      for(let j=0;j<5;j++) {
        const x=b*(j+.5)
        panel(x,y+h*.472,.035,b-.157,h-.199,0x453631)
        if(i===0){
          panel(x,1.38,.781,b,2.582,0x978978,'metal')
          continue
        }
        const c=i<4?0xc78a6c:0xc8aa82
        panel(x,y+.521,.827,b,1.025,c,i<4?'ladrillo':'cemento')
        box(x,y+1.061,.727,b,.087,.273,c)
        panel(x+b*.344,y+1.928,.263,b*.133,h*.535,0x9c644c,'ladrillo')
      }
    }
  }else{
    for(let j=0;j<9;j++)panel((j+.5)*W/9,.963,.804,W/9-.183,1.076,0xa8a39b,'afiches')
    for(let i=1;i<=5;i++)for(let x=.52;x<W;x+=.69)
      box(x,h*(i+1)-.284,.387,.117,.146,.764,0x695045)
  }

  // Las dos medianeras altas, todavía sin revocar en la toma de 2015,
  // tienen un hueco de escalera y franjas de ventilación.
  if(detalle)return
  for(const s of lados){
    const x=(s>0?W:0)+s*.071
    const q=plano(x,s<0?-g.p.fondo:0,x,s<0?0:-g.p.fondo)
    const b=q.W/8
    for(let j=0;j<8;j++){
      const a=b*(j+.5)
      for(let i=0;i<15;i++){
        const y=(i+.5)*h
        if(j===3||j===7)q.panel(a,y,.022,b,h,0x4b3831)
        else q.panel(a,y,.022,b,h,0xe5c4ac,'ladrillo')
        if(i>=10&&j<3)q.panel(a,y+.486,.042,b*.811,.307,0x48352f)
      }
      if(j%2===0||j===3||j===7)q.panel(j*b,H*.5,.072,.242,H,0x998674)
    }
    for(let i=1;i<=15;i++)q.panel(q.W/2,i*h-.119,.099,q.W,.238,0xa38f7d)
  }
}

function esquinaVerdeMurguia(g,detalle){
  const {W,H,band,box,panel,frame,p}=g
  const h=(H-3.796)/3, n=p.ochava?1:Math.ceil(W/5.85), b=W/n
  if(!detalle){
    for(let j=0;j<n;j++)panel((j+.5)*b,1.879,.069,b-.06,3.428,0xd8cfbd,j%2?'porton':'cristal')
    band(3.648,.376,.489,cal)
    band(H-.191,.382,.429,cal)
  }else rejas(g,W/2,1.763,.429,W,3.256,cal)
  for(let i=0;i<3;i++){
    const y=3.796+i*h
    if(p.ochava){
      if(!detalle){
        panel(W/2,y+h*.513,.35,W,h*.761,0xc5ead3,'verde')
        band(y+.184,.521,.348,0x743831)
        band(y+h-.197,.448,.364,0x874937)
      }else for(let j=1;j<4;j++)panel(W*j/4,y+h*.513,.382,.052,h*.738,0x24534f)
    }else{
      if(!detalle) {
        band(y+h-.051,.051,.105,0xc29266)
        box(W/2,y+h*.5,.054,W,h-.042,.146,cal)
      }
      for(let j=0;j<n;j++){
        const x=b*(j+.5)
        const largo=j===n-1?b*.557:b*.721
        ventana(g,detalle,x,y+.56*h,largo,1.843,0x633b36,'verde',.146,3)
        if(detalle)frame(x,y+.56*h,.283,largo,1.85,0x764239,.122,.135)
      }
    }
  }
}

function oficioObispado(g,detalle){
  const {W,H,box,panel,band,line}=g
  if(!detalle){
    band(H-.11,.18,.31,cal)
    band(4.137,.193,.208,cal)
    band(7.36,.123,.211,cal)
    for(let j=0;j<4;j++){
      const x=W*(j+.5)/4
      box(x-W*.089,4.437,.053,W*.071,H-.171,.131,0xa93f30)
      panel(x,1.124,.162,W/4,1.984,0xe4c49e,'baldosa')
    }
  }
  for(let i=0;i<4;i++){
    const x=W*(i+.559)/4
    ventana(g,detalle,x,5.881,1.362,1.946,0x713d35,'cristal')
    if(i!==1){
      ventana(g,detalle,x,2.724,1.783,1.498,0x79392e,'malla',.164)
      if(detalle)rejas(g,x,2.726,.313,1.796,1.498,cal)
    }else if(!detalle){
      panel(x,1.751,.172,1.852,3.19,0x864938,'porton')
      box(x,3.497,.216,2.183,.331,.454,cal)
      for(const s of lados)line(x,4.536,x+s*1.264,3.62,.444,.217,0x8b3536)
    }
  }
}

function casonaArcos(g,detalle){
  const {W,H,p,box,arch,panel,band}=g
  const n=p.ejes||Math.round(W/3.646),b=W/n,dos=H>7
  const y=p.cochera?2.411:dos?2.898:3.672
  alero(g,detalle,p.cochera?cal:0x9f866b)
  if(!detalle)band(.531,.816,.079,0x847565)
  for(let i=0;i<n;i++){
    const x=b*(i+.5),ingreso=i===0||i===n-1
    if(dos){
      ventana(g,detalle,x,6.174,1.217,2.059,0x735142,'cortina')
      if(i>1)balcon(g,detalle,x,5.011,1.917,crema,true,.513)
    }
    if(p.cochera&&i===n-1) {
      if(!detalle)panel(x,1.715,.102,b-.452,3.131,0xd7b486,'cochera')
      continue
    }
    const b1=b*(ingreso?.599:.438), y0=ingreso?.128:.984
    if(!detalle) {
      panel(x,(y+y0)*.5,.09,b1,y-y0,0xaa9b8d,ingreso?'porton':'cristal')
      arch(x,y,.265,b1/2,.813,.201,crema,0x524139)
      for(const s of lados)box(x+s*(b1/2+.101),(y+y0)*.5,.095,.193,y-y0,.243,crema)
    }else{
      if(!ingreso)rejas(g,x,(y+y0)/2,.225,b1,y-y0,p.cochera?cal:hierro)
      for(let j=1;j<=8;j++) {
        const t=Math.PI*j/9
        g.line(x+Math.cos(t)*b1/2,y+.811*Math.sin(t),x+Math.cos(t)*(b1/2+.214),y+1.022*Math.sin(t),.276,.017,gris)
      }
    }
  }
}

function patioReja(g,detalle){
  const {W,H,band,box,panel}=g
  const d=g.p.retiro
  if(!detalle){
    band(.23,.222,.155,gris,d-.133)
    panel(W/2,H*.5,.038,W,H,0x674533,'porton')
    for(const s of lados)box(s<0?.147:W-.147,1.721,d-.191,.294,3.283,.445,crema)
    g.quad([0,.117,d],[W,.117,d],[W,.117,0],[0,.117,0],0xa4907f)
  }else{
    rejas(g,W/2,1.421,d-.074,W,2.63,0x653834)
    g.grille(W/2,2.901,d-.068,W,.691,.611,0x724940)
    panel(W*.49,1.912,d,1.17,.426,cal)
    g.label('GARAJE',W*.49,1.91,d+.033,.991,.204,rojo)
  }
}
function libreriaABC(g,detalle){
  const {W,H,band,box,panel,label}=g
  if(!detalle){
    band(H-.077,.153,.211,0x947c65)
    band(2.071,3.987,.071,cal)
    panel(W*.49,1.634,.093,W*.405,2.996,0x877878,'madera')
    box(W*.5,3.512,.285,W*.958,.828,.683,cal)
  }else{
    label('LIBRERÍA ABC',W*.5,3.641,.654,W*.855,.326,rojo)
    label('MATERIAL ESCOLAR',W*.5,3.299,.656,W*.734,.171,0x284676)
    label('RÁPIDA',W*.481,2.794,.163,W*.664,.363,0x315b85)
  }
  ventana(g,detalle,W*.5,5.697,W*.692,1.857,crema,'visillo',.064,3)
}

function clinicaU(g,detalle){
  const {W,H,box,panel,band,line}=g
  if(!detalle) {
    band(3.875,.396,.791,crema)
    band(H-.13,.193,.782,0x998571)
    band(8.026,.23,.736,0x928272)
    for(let j=0;j<8;j++) {
      panel(W*(j+.5)/8,8.692,.519,W/8,1.249,0xc4ad99,'ladrillo')
      panel(W*(j+.5)/8,9.813,.147,W/8,1.116,0x373430)
      box(W*j/8,9.83,.578,.087,1.45,.092,rojo)
    }
    panel(W/2,1.727,.053,3.173,3.274,0xa5766d,'porton')
  }else {
    banderola(g,W*.644,3.898,'CLÍNICA UNIVERSITARIA','verde',false,2.44)
    for(const a of [.256,.446,.636]){
      const x=W*a
      for(let j=0;j<4;j++){
        for(const s of lados) {
          line(x+s*1.207,.194+j*2.308,x-s*1.207,2.505+j*2.308,1.117,.038,gris)
          box(x+s*1.207,1.375+j*2.308,1.086,.054,2.382,.05,gris)
          box(x+s*1.207,1.375+j*2.308,.821,.051,.056,.655,gris)
        }
        box(x,.221+j*2.308,1.012,2.45,.065,.334,gris)
      }
      panel(x,.582,1.166,2.485,.915,0xc1c0b7,'lona')
    }
  }
  for(let j=0;j<7;j++) {
    const x=W*(j+.5)/7,b=W/7
    ventana(g,detalle,x,6.473,b-.118,1.855,0x753d36,'visillo',.505,3)
    if(j===3)continue
    ventana(g,detalle,x,2.233,b*.647,1.99,0x653832,'visillo')
    if(detalle)rejas(g,x,2.233,.157,b*.652,1.988,0x733a35)
  }
}
export const edificiosMurguia={frater,girasoles,torreAlba,esquinaVerdeMurguia,oficioObispado,casonaArcos,patioReja,libreriaABC,clinicaU}
