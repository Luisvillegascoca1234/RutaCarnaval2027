import { acera, cuadra, predio as casa } from './predios'
import { cal, nogal, lados, vano, garabato, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const lisa={plainRoof:true}
const adoquin={adoquin:true,sinFin:true}
const predio=(n,h,c,vanos,opciones={})=>casa(n,'viviendaPotosi',h,c,[],{...lisa,vanos,...opciones})
const mediaAgua=(n,color,teja=false)=>casa(n,'casitasSotomayor',3.778,color,[],{
  muroHasta:0,customBlock:true,customRoof:true,teja,sinPlaca:true,
})

// El lado de las casas bajas y el de los muros de piedra se reconocen
// por separado, al otro lado de la jardinera de Potosí.
export const paseoPotosi=[
  ...cuadra('POTOSÍ','SOTOMAYOR','SARGENTO FLORES',
    acera(-326.34,-321.34,[
      casa(12.13,'dintelSotomayor',5.453,0xcdbda6,[],{...lisa,roof:'zinc'}),
      casa(9.57,'obraSotomayor',6.849,0xb4806a,[],{...lisa,ladrilloVisto:true}),
      casa(9.72,'adobeSotomayor',4.412,0xbe907a,[],{...lisa,roof:'zinc'}),
      predio(4.97,5.282,0xd0bd9f,[[.158,.846,'madera',2.327],[.604,1.239,'madera',2.818]],{restos:true,roof:'zinc'}),
      predio(4.664,4.099,0xb9b8aa,[[.336,1.227,'madera'],[.822,.972,'madera',2.336]],{marco:0x79a598,roof:'tile',moldura:0x69a698}),
      predio(5.41,4.834,0xac4f49,[[.56,1.223,'reja',1.179]],{marco:0xdaaa74,faja:3.312,moldura:0xe5ba7d,altoBase:.62}),
    ],{...adoquin,aparcar:[6.47,12.223],postes:[1.57,35.491],poda:true,arboles:[18.6,28.22,44.08]}),
    acera(-340.58,-275.1,[
      predio(6.26,4.834,0xac4f49,[[.484,.991,'malla'],[.791,2.288,'porton']],{marco:0xdaaa74,faja:3.312,moldura:0xe5ba7d,altoBase:.62}),
      casa(11.445,'azulSotomayor',6.004,0x3587b1,[],{...lisa,roof:'zinc'}),
      casa(14.84,'piedraSotomayor',7.107,0x8c8271,[],{...lisa,bandera:true}),
      casa(7.336,'cenefaSotomayor',6.177,0xa24742,[],lisa),
      predio(5.87,5.93,0xbca790,[[.11,.957,'madera',2.758],[.568,2.63,'metal',2.728,0x8b4435]],{marco:0xb9a28a,roof:'zinc',restos:true}),
      casa(12.537,'portadaSotomayor',5.321,0xdcd8cd,[],{...lisa,roof:'zinc'}),
      casa(11.44,'miradorSotomayor',6.983,0xe8d7bd,[],lisa),
      casa(23.558,'tapialEntel',3.199,0xe9e8df,[],{...lisa,customRoof:true,alturaPlaca:2.79}),
    ],{...adoquin,sinInicio:true,aparcar:[29.51,65.5],arboles:[3.218,19.88,42.424,56.65,78.134,88.79],postes:[6.53,53.48],poda:true}),
    acera(-361.87,-184.19,[casa(2,'tapialEntel',3.199,0xe9e8df,[],{...lisa,customRoof:true})],{sinInicio:true,sinFin:true,sinEje:true}),
    acera(-319.78,-276.87,[
      mediaAgua(11.29,0xf1ebe2,true),
      mediaAgua(10.685,0xece5d2),
      predio(2.799,3.078,0xb25a55,[[.5,2.377,'metal',2.687,0xb39d98]]),
      mediaAgua(9.814,0xc45868),
      {...mediaAgua(10.124,0xeee3cf),esquinaSur:true},
    ],{...adoquin,aparcar:[],arboles:[13.003,27.81,36.184],postes:[1.437,26.551]})),
]

// Bordes de los avisos pintados. La misma tapia continúa al oeste
// sobre la avenida, con huecos para los accesos de servicio.
export function tapialEntel(g,detalle) {
  const {W,H,band,panel,box,quad,label}=g
  const azul=0x176595
  if(!detalle){
    band(.331,.44,.02,azul)
    band(H-.052,.127,.167,0xcacbc0)
    band(H-.158,.051,.067,0x918d7d)
  }
  if(W<3.17)return
  const largo=g.p.garajeFronton?W*.597-1.623:W
  const n=Math.max(1,Math.round(largo/11.611)), b=largo/n
  const palabras=['móvil','marca','entel','súper','4G']
  for(let i=0;i<n;i++){
    const a=i*b, paso=b*.166
    if(!detalle){
      box(a+.16,1.66,.037,.279,2.879,.089,azul)
      quad([a,3.002,.026],[a+b*.347,3.002,.026],[a+b*.298,2.716,.026],[a,2.146,.026],azul)
    }
    for(const [j,palabra] of palabras.entries()){
      const x=a+b*(.244+.166*j),y=1.793
      const tono=[0xb94633,0x2d85ac,0x184d7e,0xe29528,0x383943][j]
      const rx=paso*.429,ry=j===2?.722:.613
      if(!detalle){
        const punto=k=>[x+rx*Math.cos(k*Math.PI/10),y+ry*Math.sin(k*Math.PI/10),.038]
        for(let k=0;k<20;k++)quad([x,y,.038],punto(k),punto(k+1),[x,y,.038],tono)
        quad([x-.282,y-.314,.035],[x+.05,y-.345,.035],[x-.163,y-.754,.035],[x-.163,y-.754,.035],tono)
      } else {
        g.ring(x,y,.044,rx,ry,.026,0x375468,20)
        label(palabra,x,y+(j%2?.131:0),.053,rx*1.636,.304,cal)
        if(j%2)label(j===1?'el 10':'banda ancha',x,y-.183,.055,rx*1.446,.216,cal)
        if(j===2)g.arch(x,y,.055,rx-.118,ry-.156,.016,0xc5d9e9,null,15,0)
      }
    }
    if(detalle){
      garabato(g,a+.436,a+b*.25,.928,0x514746,.075)
      garabato(g,a+b*.628,a+b*.825,.656,0x403f38,.076)
    }
  }
}

function miradorSotomayor(g,detalle){
  const {W,H,p,box}=g
  const a=W*.522
  if(!detalle) {
    zocalo(g,.869,0x957b5a)
    box(a/2,4.943,.334,a,3.658,.674,p.color)
    box(a/2,H-.24,.574,a,.268,1.167,0xdfc6a4)
    box((a+W)/2,H-.157,.235,W-a,.239,.539,0xe3c8a6)
  }
  vano(g,detalle,W*.318,1.039,2.578,0xe9d8be,'metal',0x653831)
  vano(g,detalle,W*.825,3.123,3.267,0x654a3b,'metal',0x664239)
  for(const k of [0,1])ventana(g,detalle,W*(k?.764:.17),5.518,k?2.96:2.694,1.178,0x50423a,'cortina',k?.042:.713,5)
}

function portadaSotomayor(g,detalle) {
  const {W,H,band,box,panel,frame}=g
  const verde=0x527d74
  if(!detalle){
    zocalo(g,.774,0x96816a)
    for(const [h,d] of [[3.913,.115],[4.19,.287],[4.96,.104],[H,.279]])band(h,.118,d,verde)
    for(let i=0;i<6;i++)panel((i+.5)*W/6,4.714,.022,W/6,.861,0xb59b8b,'ladrillo')
    frame(W*.401,1.51,.159,2.993,2.902,verde,.269,.196)
  }else{
    for(const x of [W*.183,W*.278,W*.56])box(x,.969,.094,.338,.5,.185,0xa39988)
    garabato(g,.316,W*.171,1.237,0x3e3938)
    garabato(g,W*.798,W*.923,1.111,0x3e3938)
  }
  for(const [f,b,h] of [[.207,.781,1.84],[.401,2.731,2.718],[.742,1.354,2.486]])vano(g,detalle,W*f,b,h,nogal,b>2?'porton':'madera')
}

function piedraSotomayor(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    for(const h of [5.911,6.946])band(h,.165,.216,cal)
    for(let j=0;j<9;j++)for(let i=0;i<4;i++)
      panel((j+.5)*W/9,(i+.5)*H/4,.017,W/9,H/4,0xa19783,'piedra')
    box(.545*W,1.946,.084,3.07,3.67,.168,0x948570)
    box(W*.545,3.304,.298,3.277,.198,.619,0xe5dac8)
    box(W*.545,3.119,.212,3.054,.133,.456,cal)
  }else{
    for(let y=.52,j=0;y<H;y+=.425,j++){
      panel(W*.5,y,.039,W,.031,0xe9e4d7)
      for(let x=(j%2?.329:.018);x<W;x+=.664)panel(x,y-.211,.037,.032,.42,0xe9e4d7)
    }
  }
  for(const [f,w,h,d] of [[.22,2.85,2.611,.065],[.545,2.544,2.908,.214]])vano(g,detalle,W*f,w,h,nogal,'porton',0xffdfac,d)
  vano(g,detalle,W*.746,1.852,2.413,0x92836a,'abarrotes',cal,.064)
  if(detalle){
    panel(W*.745,1.134,.139,1.797,1.81,0xea735c,'afiches')
    panel(W*.545,3.293,.62,.247,.124,cal)
  }
  ventana(g,detalle,W*.906,1.891,1.018,1.364,nogal,'cortina',.058)
  if(detalle)rejas(g,W*.906,1.891,.179,1.018,1.364,0x9e4e36)
  for(const [i,x] of [.124,.31,.545,.728,.889].entries()){
    const w=[2.689,2.141,1.748,2.114,1.98][i]
    ventana(g,detalle,W*x,4.987,w,1.425,cal,i===2?'cristal':'cortina',.066,4)
  }
}

function azulSotomayor(g,detalle){
  const {W,H,panel,band,box}=g
  if(!detalle){
    zocalo(g,.783,0xb59f87)
    box(W/2,4.492,.188,W,2.983,.389,0xbb714e)
    for(let j=0;j<5;j++)panel(W*(j+.5)/5,4.479,.398,W/5,3.013,0xe6b4a4,'ladrillo')
    band(3.114,.196,.551,0x5984a1)
    band(H-.082,.168,.881,0x65948c)
  }
  for(const f of [.439,.863])vano(g,detalle,W*f,1.061,2.371,0x663831,'metal',0xad4f37)
  for(const f of [.202,.653]){
    ventana(g,detalle,W*f,1.871,1.432,1.085,0x522f29,'visillo')
    if(detalle)rejas(g,W*f,1.871,.147,1.429,1.065)
  }
  for(const f of [.178,.495,.82])ventana(g,detalle,W*f,4.896,W*.243,1.417,0x653036,'cortina',.413,4)
}

function cenefaSotomayor(g,detalle){
  const {W,panel,box,band}=g
  if(!detalle) {
    zocalo(g,.794,0x906e5a)
    box(W*.5,3.458,.134,W,1.427,.315,cal)
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,3.475,.3,W/4,1.355,0xeee8dc,'azulejos')
    for(const f of [.186,.616,.94])box(W*f,2.285,.055,.094,2.331,.149,cal)
    band(6.03,.101,.493,cal)
  }
  for(const [a,b] of [[.095,.915],[.412,2.318]])vano(g,detalle,W*a,b,2.436,cal)
  ventana(g,detalle,W*.827,1.859,1.436,1.376,cal,'visillo')
  for(const f of [.251,.734])ventana(g,detalle,W*f,4.848,2.561,1.379,cal,'cortina',.094,4)
}

function dintelSotomayor(g,detalle){
  const {W,box,arch,panel}=g
  if(!detalle){
    zocalo(g,.567,0x9a826f)
    g.band(4.626,.081,.106,0xae9679)
    for(const s of lados)box(.29*W+s*.892,1.513,.074,.287,2.877,.212,0xe2d0bc)
    box(.29*W,3.288,.131,2.284,.133,.311,0xb69e8a)
    arch(.29*W,2.731,.215,.776,.214,.211,0xe1d5c2,0x584031,14)
  }else{
    garabato(g,.696*W,.883*W,.893,0x685141)
    panel(.864*W,4.18,.027,.441,.171,0x5c564f)
  }
  vano(g,detalle,.29*W,1.554,2.632,0x523a2d)
  vano(g,detalle,.618*W,1.287,2.762,0xf1e2ce,'metal',0xa59488)
  ventana(g,detalle,.081*W,1.817,1.093,1.269,0xb79e86,'visillo')
  if(detalle)rejas(g,.081*W,1.817,.182,1.093,1.269)
}

function adobeSotomayor(g,detalle){
  const {W,band,panel}=g
  if(!detalle){
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)panel((i+.5)*W/3,1.195+j*2.117,.025,W/3,2.127,0xb5876a,'piedra')
    band(4.298,.238,.099,0xa59d92)
    panel(.292*W,1.635,.042,2.211,3.174,0xcd9a7a,'piedra')
    panel(.562*W,3.372,.044,2.209,.839,0xb3ac86,'cortinaMetal')
  }else garabato(g,.085*W,.362*W,1.431,0x9e4831,.057)
  vano(g,detalle,.793*W,3.418,3.374,0x73655a,'metal',0x854239)
}

function obraSotomayor(g,detalle) {
  const {W,H,box,band,panel}=g
  if(!detalle){
    for(let j=0;j<3;j++)for(let i=0;i<3;i++)panel(W*(i+.5)/3,1.155+j*2.271,.022,W/3,2.283,0xb99a8c,'ladrillo')
    for(const x of [.147,W*.314,W*.673,W-.174])box(x,H/2,.057,.26,H,.17,0xa79f90)
    for(const y of [3.044,6.666])band(y,.299,.528,0xada18d)
    for(let i=0;i<3;i++)panel(W*(i+.5)/3,4.828,.038,W*.27,2.967,0x573b31)
  }else{
    for(let i=0;i<18;i++)box(W*(i+.5)/18,4.886,.226,.063,3.49,.088,0xd6ac73)
    for(const y of [6.648,6.897])band(y,.189,.626,0xc59870)
  }
  for(const x of [.153,.451])vano(g,detalle,W*x,1.312,2.511,0xab6e42)
  vano(g,detalle,W*.789,3.134,2.774,0x8b6761,'metal',0xead274)
}

function casitasSotomayor(g,detalle){
  const {H,W:frente,p,box,quad,band}=g
  // Recortar el hastial en el encuentro oblicuo con el pasaje.
  const W=frente-(p.esquinaSur?2.362:0)
  const d=p.menta?-1.721:-2.127,h=p.teja?1.97:1.656,teja=p.teja?0xb55e44:0xaead9d
  if(!detalle){
    box(W*.5,H*.5,d-3.992,W,H,7.916,p.color)
    for(const lado of lados){
      const x=lado<0?0:W
      quad([x,H,d],[x,H,d-8],[x,H+h,d-4],[x,H+h,d-4],p.color)
      box(W/2,H+h*.5-.133,d-4+lado*2.31,W+.043,.192,5.131,teja,-lado*Math.atan(h/4))
    }
    box(W*.5,H-.259,d+.628,W,.221,.177,0xded1b4)
    if(p.menta)for(let i=0;i<3;i++)box(W*.5,2.964+i*.254,d+.068,W,.151,.142,0xaeccc0)
    if(p.portadaTeja)for(const lado of lados){
      const a=W/2+lado*.846
      box(a,1.375,0,.265,2.702,.313,0x8c4a3d)
      box(a,2.689,.088,.412,.128,.441,0xbb7955)
      const cima=W/2
      quad([a,2.727,.694],[cima,3.173,.694],[cima,3.173,-.718],[a,2.727,-.718],0xb84439)
    }
    for(let i=0;i<5;i++){
      const x=.182+(frente-.364)*i/4
      box(x,.982,-.123,.241,1.855,.337,i===4?cal:p.color)
      box(x,1.933,-.115,.361,.082,.424,cal)
    }
    band(.456,.731,.116,0xa5907e,-.142)
    for(let i=0;i<4;i++)g.panel((i+.5)*frente/4,.479,-.009,frente/4,.721,0x928272,'piedra')
    const x=W/2
    box(x,.595,.012,1.214,.967,.049,0x774736)
    for(const q of [d-3.56,d-7.689])box(W/2,H-.294,q,W,.13,.322,teja)
  }else{
    for(let i=0;i<26;i++) {
      const x=frente*(i+.5)/26
      g.line(x,.845,x+(i%2?.156:-.156),1.671,.043,.031,0x774736)
    }
    for(const y of [.841,1.627,1.708])band(y,.042,.079,0x7f4738,.029)
    for(let i=0;i<Math.floor(W/.217);i++){
      const x=.122+i*.217
      box(x,H+h*.5-.029,d-1.69,.045,.063,5.202,teja===0xb55e44?0xd47d5b:0xc8c5b5,-Math.atan(h/4))
    }
  }
  for(const f of [.213,.786]){
    ventana(g,detalle,W*f,1.938,1.775,1.447,0xede2cd,'cortina',d+.054,4)
    if(detalle)rejas(g,W*f,1.938,d+.221,1.758,1.436,0x68413b)
  }
  vano(g,detalle,W*.5,1.144,2.447,0x874538,'madera',0xffe5cb,d+.094)
}
export const edificiosPaseoPotosi={tapialEntel,portadaSotomayor,piedraSotomayor,azulSotomayor,cenefaSotomayor,
  dintelSotomayor,obraSotomayor,adobeSotomayor,miradorSotomayor,casitasSotomayor}
