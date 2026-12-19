import { ventana, balcon, alero } from './carpinteria'
import { rejas } from './edificiosPagador'
import { miradorCurvo } from './edificiosOctubre'
import { plantaBaja } from './localesCentro'

const cal=0xf5f0e4,crema=0xe1ceb0, gris=0x948375,negro=0x2e2d2f, nogal=0x603d32, azul=0x183d62,rojo=0xb82b34
const lados=[-1,1],bolivia=[rojo,0xf2bd36,0x218459]

// El cartel de la Sucre se lee por ambas caras. La cruceta se apoya
// sobre el muro, a la izquierda del eje de la puerta en el alzado.
function insignia(g,x,y,d,radio){
  const {ring,label}=g
  ring(x,y,d,.001,.001,radio,cal,18)
  ring(x,y,d+.008,radio*.887,radio*.887,radio*.146,gris,18)
  label('S',x,y,d+.016,radio*.88,radio*1.57,rojo)
  label('H',x,y,d+.022,radio*1.04,radio*1.17,azul)
}
function letrero(g,x){
  const {box,quad,label}=g
  const eje=2.504, y=7.435
  box(x,6.058,1.088,.044,.075,2.192,negro)
  box(x,y,1.338,.199,.888,2.78,0x938d81)
  box(x,5.835,eje,.203,3.159,.91,0x847f77)
  for(const s of lados){
    const ang=-s*Math.PI/2
    const cara=(y,d,h,w)=>quad([x+s*.106,y-h/2,d-w/2],[x+s*.106,y-h/2,d+w/2],[x+s*.106,y+h/2,d+w/2],[x+s*.106,y+h/2,d-w/2],cal)
    cara(y,1.323,.802,2.641)
    cara(5.835,eje,3.078,.823)
    const p=(i,r,t)=>[x+s*t,y+Math.cos(i*Math.PI/14)*r,eje+Math.sin(i*Math.PI/14)*r]
    for(let i=0;i<28;i++) {
      quad(p(i,0,.113),p(i,.796,.113),p(i+1,.796,.113),p(i,0,.113),0xece9de)
      quad(p(i,.751,.115),p(i,.799,.115),p(i+1,.799,.115),p(i+1,.751,.115),gris)
      quad(p(i,.798,.115),p(i+1,.798,.115),p(i+1,.798,0),p(i,.798,0),0x94897c)
    }
    label('SUCRE',x+s*.133,y,1.109,1.926,.509,rojo,ang)
    label('GRAN',x+s*.136,y+.489,eje,.931,.237,negro,ang)
    label('S',x+s*.138,y+.019,eje,.414,.594,rojo,ang)
    label('H',x+s*.142,y+.013,eje,.45,.521,azul,ang)
    for(let k=3;k<=11;k+=2) {
      const a=p(k-.531,.594,.137), b=p(k+.531,.594,.137)
      quad(a,p(k,.677,.137),b,p(k,.505,.137),0xd79d22)
    }
    for(const [i,letra] of [...'HOTEL'].entries())label(letra,x+s*.141,6.727-i*.526,eje,.546,.502,azul,ang)
  }
}

function fronton(g,x,y,d,w,h,c) {
  const {quad,line,box}=g
  quad([x-w/2,y,d],[x+w/2,y,d],[x,y+h,d],[x,y+h,d],c)
  box(x,y,d/2,w,.088,d,crema)
  for(const s of lados){
    line(x,y+h,x+s*w/2,y,d+.02,.145,gris)
    line(x,y+h-.066,x+s*w/2,y-.066,d+.024,.08,cal)
    quad([x,y+h,d],[x+s*w*.5,y,d],[x+s*w*.5,y,0],[x,y+h,0],gris)
  }
}
function granSucre(g,detalle){
  const {W,H,panel,band,box,frame,round,label}=g
  const a=W*.50
  if(!detalle) {
    band(H-.117,.253,.421,cal)
    band(H-.33,.156,.283,crema)
    band(4.27,.133,.152,gris)
    for(let i=0;i<7;i++)panel(W*(i+.5)/7,.622,.037,W/7,1.034,0x958c7d,'piedra')
    fronton(g,a,H+.002,.446,W*.365,1.345,0xe3c196)
    for(const s of lados) {
      const x=a+s*1.967
      box(x,.68,.112,.653,1.145,.461,0x807667)
      round(x,1.282,7.642,.156,.233,cal,.186,12)
      box(x,8.128,.164,.57,.659,.542,cal)
      for(const y of [1.303,1.473,7.677,8.365])round(x,y-.066,y+.057,.136,.297,crema)
    }
  }else{
    insignia(g,a,H+.544,.46,.412)
    for(let y=1.24;y<8.474;y+=.47)panel(W/2,y,.006,W,.016,0xb49572)
    for(const s of lados) {
      box(a+s*2.587,4.897,.132,.083,7.673,.117,nogal)
      for(let j=-1;j<=1;j++){
        panel(a+s*1.967+j*.107,4.551,.397,.018,6.116,crema)
        g.ring(a+s*1.967+j*.144,8.108,.453,.07,.136,.025,0xbcb19e,9)
      }
    }
    letrero(g,a-2.31)
    box(a,4.195,.994,3.158,.528,.123,negro)
    label('BIENVENIDOS',a,4.194,1.074,2.512,.266,0xeb513b)
    panel(a+2.312,3.265,.26,.435,.603,azul)
    label('H',a+2.312,3.298,.27,.276,.359,cal)
  }
  for(const [i,f] of [.092,.293,.5,.707,.912].entries()){
    const x=W*f, principal=i===2,b=principal?1.608:1.286
    const ancho=principal?2.407:i===0?1.999:1.39, alto=i===3?2.166:3.171, y=3.334-alto/2
    if(!detalle){
      panel(x,y,.063,ancho,alto,0x524741,principal?'malla':i===3?'cristal':'porton')
      frame(x,y,.221,ancho,alto,cal,.166,.209)
      if(!principal)fronton(g,x,3.612,.274,ancho+.613,.357,crema)
      frame(x,5.921,.179,b,2.816,cal,.159,.193)
      fronton(g,x,7.609,.267,b+.574,.31,crema)
    }else if(i===1||i===2||i===3) g.grille(x,y,.156,ancho,alto,.178,negro)
    ventana(g,detalle,x,5.91,b-.063,2.701,nogal,'visillo',.027,2)
    balcon(g,detalle,x,4.357,principal?3.122:b+.472,crema,true,principal?1.016:i%2?.296:.548)
  }
}

function arcosSucre(g,detalle){
  const {W,H,band,panel,arch,box,label}=g
  alero(g,detalle,crema)
  if(!detalle) {
    band(.678,1.162,.059,0x534a45)
    band(4.23,.167,.188,crema)
  }
  for(let i=0;i<4;i++) {
    const x=W*(i+.5)/4
    ventana(g,detalle,x,H*.69,1.276,1.976,crema,'cortina')
    if(!detalle){
      arch(x,2.71,.207,.918,.924,.156,cal,negro)
      panel(x,1.426,.078,1.831,2.58,0x927966,i===2?'optica':'madera')
      for(const s of lados)box(x+s*.988,1.419,.114,.154,2.582,.184,cal)
    }else{
      for(let j=1;j<6;j++)g.line(x,2.711,x+.917*Math.cos(j*Math.PI/6),2.711+.917*Math.sin(j*Math.PI/6),.116,.034,crema)
      if(i===2){
        box(x,3.135,.259,2.35,.571,.259,0x396593)
        label('ÓPTICA',x,3.128,.408,2.08,.376,cal)
      }
    }
  }
}

function educacion(g,detalle){
  const {W,H,band,box,panel,label,quad}=g
  const n=6,paso=W/n
  if(!detalle){
    for(let i=0;i<n;i++)panel((i+.5)*paso,.568,.013,paso,.961,0xb4a289,'piedra')
    band(H-.163,.302,.255,crema)
    band(4.328,.318,.346,0xd9af73)
  }else{
    const nombre='DIRECCIÓN DEPARTAMENTAL DE EDUCACIÓN DE ORURO'
    label(nombre,W*.5,4.418,.37,W*.933,.35,0x765334)
    label(nombre,W*.5-.021,4.456,.401,W*.933,.35,cal)
    for(let i=0;i<3;i++) {
      const x=W*(.472+i*.147)
      box(x,5.532,1.245,.049,3.772,.046,gris,-.753)
      if(i===0) {
        const colores=[0xd32731,0xe27729,0xf0cc30,cal,0x45a14b,0x3867ab,0x783479]
        const punto=(j,k)=>[x+j*.129,6.841-k*.126-.045*j,2.427+.034*j+.136*Math.sin(j*.75+k*.184)]
        for(let j=0;j<7;j++)for(let k=0;k<7;k++)
          quad(punto(j,k),punto(j+1,k),punto(j+1,k+1),punto(j,k+1),colores[(k-j+10)%7])
      }else g.flag(x,6.438,2.347,1.03,.998,i===1?bolivia:[rojo])
    }
  }
  for(let i=0;i<n;i++) {
    const x=(i+.5)*paso,b=paso*.694
    for(let j=0;j<2;j++)ventana(g,detalle,x,5.784+j*2.816,b,1.646,nogal,'cortina',.038,4)
    if(i===0||i===3){
      if(!detalle)panel(x,1.714,.05,b,3.171,0xc77c71,'porton')
    }else {
      ventana(g,detalle,x,2.051,b,1.833,nogal,'visillo')
      if(detalle)rejas(g,x,2.051,.167,b,1.843,nogal)
    }
    if(!detalle)panel(x,3.646,.048,b,.722,0x776053,'cristal')
  }
}

function aleman(g,detalle){
  const {W,H,band,box,panel,frame,label}=g
  const n=16,paso=W/n,a=paso*9
  if(!detalle){
    band(H-.123,.274,.264,cal)
    band(.456,.693,.055,0xd5cfc2)
    box(a,2.112,.116,4*paso,4.058,.251,0xe5bc81)
    // La marquesina blanca tiene las puntas redondeadas.
    box(a,4.097,.739,4*paso-.947,.168,1.507,cal)
    for(const s of lados) {
      const x=a+s*(paso*2-.496)
      box(x+.251*s,4.097,.458,.521,.167,.891,cal)
      for(let i=0;i<11;i++) {
        const q=(j,y)=>[x+.532*s*Math.cos(j*Math.PI/22),y,.875+.614*Math.sin(j*Math.PI/22)]
        g.quad(q(i,4.014),q(i+1,4.014),q(i+1,4.181),q(i,4.181),cal)
        g.quad(q(i,4.014),q(i+1,4.014),[x,4.014,.871],[x,4.014,.871],crema)
      }
      const puerta=a+paso*1.061*s
      panel(puerta,1.737,.266,paso*1.525,3.213,0x6b5041,'porton')
      box(puerta,.151,.512,paso*1.73,.096,1.032,0x9b8873)
    }
    for(let j=0;j<5;j++)box(a+paso*(j-2),6.968,.136,.448,4.955,.262,cal)
    box(a,4.633,.139,4*paso+.418,.173,.313,cal)
  }else {
    for(const s of lados){
      const x=a+s*paso*2.198
      panel(x,2.539,.182,.95,.503,0x3f4e52)
      label('COLEGIO ALEMÁN',x,2.539,.197,.896,.113,0xbac3bf)
      rejas(g,a+s*paso*1.061,1.719,.332,paso*1.525,3.212,0x4d443b)
    }
    g.ring(a,5.493,.352,.001,.001,.611,azul,24)
    g.ring(a,5.493,.361,.552,.554,.031,cal,24)
    label('C A',a,5.594,.366,.777,.39,cal)
    label('ORURO',a,5.212,.374,.633,.144,cal)
    box(a,H-.438,.245,.054,3.397,.065,nogal)
    g.flag(a,H+.777,.263,1.11,.826,bolivia)
  }
  for(let i=0;i<n;i++) {
    const x=(i+.5)*paso
    ventana(g,detalle,x,6.962,paso*.728,2.415,nogal,'visillo',.041,2)
    if(i>6&&i<11)continue
    ventana(g,detalle,x,2.412,paso*.697,2.351,nogal,'visillo',.058,2)
    if(detalle)rejas(g,x,2.409,.186,paso*.714,2.364,cal)
    if(i%3===1 && !detalle)box(x-paso/2,H/2,.106,.28,H-.224,.206,cal)
    if(detalle)frame(x,2.413,.175,paso*.714,2.369,cal,.097,.183)
  }
}
function costadoTorre(g,detalle) {
  // Es el mismo edificio en obra que gira hacia 6 de Octubre.
  const {H,W,band,box,panel}=g
  const h=(H-4.1)/10
  if(!detalle){
    band(2.014,3.932,.144,0x494641)
    band(4.051,.425,.956,cal)
    for(let i=0;i<5;i++)box((i+.5)*W/5,2.119,.302,.527,4.138,.672,0x907f71)
    box(W*.624,H/2+2.043,.214,W*.729,H-4.144,.566,0x53575d)
  }
  for(let i=0;i<10;i++){
    const base=4.1+i*h
    miradorCurvo(g,detalle,0,W*.326,base,h,.95,0x577585,'espejo',.967)
    for(let j=0;j<3;j++){
      const x=W*(.432+j*.224)
      if(!detalle){
        box(x,base+h*.5,.488,W*.155,h,.266,cal)
        panel(x,base+h*.545,.635,W*.14,h*.612,0x8eacb8,'espejo')
      }else {
        panel(x,base+h*.545,.643,.043,h*.61,negro)
        box(x,base+.799,.712,W*.153,.131,.332,0x3e4a56)
      }
    }
  }
  if(detalle)for(let i=0;i<7;i++)panel((i+.5)*W/7,1.425,.743,W/7-.032,2.594,0xb4b0a2,i===4?'metal':'afiches')
}
function marquis(g,detalle){
  const {W,H,band,box,panel,frame,label}=g
  if(!detalle){
    band(.435,.692,.036,0x81786f)
    for(let j=0;j<4;j++)box(W/2,H+.117+.226*j,.033,W*(1-.173*j),.237,.346,0xd6c6aa)
    panel(W/2,1.709,.066,W*.617,3.14,0xad9e96,'cristal')
    frame(W/2,1.719,.233,W*.623,3.16,0xa8aaa3,.113,.247)
    box(W*.5,3.753,.281,W*.867,.986,.698,0xe1d4ae)
    panel(W*.49,5.913,.041,W*.57,1.695,0xc1b3ad,'ropa')
    frame(W*.49,5.913,.127,W*.57,1.695,gris)
  }else{
    for(const s of lados)box(W*(.5+s*.123),1.65,.115,.062,3.23,.081,0x8c8a7e)
    label('MARQUIS',W*.594,4.045,.645,W*.514,.251,azul)
    label('IMPERIAL',W*.602,3.739,.646,W*.572,.276,azul)
    label('HOTEL',W*.59,3.452,.646,1.015,.184,azul)
    label('M',W*.211,3.833,.645,.636,.534,azul)
    label('H',W*.278,3.651,.65,.418,.316,rojo)
  }
}
function balconCerrado(g,detalle){
  const {W,H,band,panel,box}=g
  const x=W*.37,b=W*.416,pintura=0x295683
  ventana(g,detalle,W/2,2.247,1.826,2.455,nogal,'visillo',.071)
  if(!detalle) {
    band(.541,.884,.083,0x78695e)
    band(H-.153,.253,.838,nogal)
    band(4.46,1.016,.766,nogal)
    // Caseta de chapa plegada al pie del balcón en Sucre y Pagador.
    box(x,.604,.417,b,.922,.489,pintura)
    box(x,1.427,.417,b,.739,.414,0x24517d)
    box(x,1.407,.627,b,.859,.083,0x386ea0,-.128)
    box(x,1.835,.437,b+.086,.076,.577,pintura)
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,6.584,.748,W/4-.107,3.113,0xd1ae91,'visillo')
    for(const s of lados)box(W/2+s*(W/2-.067),6.502,.427,.133,3.303,.802,nogal)
  }else{
    rejas(g,W/2,2.254,.241,1.849,2.466,negro)
    for(let i=0;i<=8;i++){
      const a=x+(i/8-.5)*b
      panel(a,.603,.666,.026,.887,0x1f476a)
      box(a,1.403,.667,.032,.833,.034,pintura,-.128)
    }
    for(const y of [.317,.932])panel(x,y,.673,b,.046,0x193e67)
    for(let i=0;i<5;i++)box(W*i/4,6.362,.796,.084,4.198,.092,0x49281d)
    band(5.012,.114,.864,0x523328)
    band(7.224,.067,.821,0x512f20)
    for(let i=0;i<4;i++)g.frame(W*(i+.5)/4,4.461,.817,W/4-.217,.679,0x865239,.045,.067)
  }
}
function muebles(g,detalle){
  const {W,H,box,panel}=g
  plantaBaja(g,detalle)
  const n=Math.round((H-3.57)/3.056), paso=(H-3.57)/n
  for(let i=0;i<n;i++){
    const y=3.57+paso*i
    if(g.p.curvo)miradorCurvo(g,detalle,.08,W-.08,y,paso,.717,g.p.color,'cristal',.61)
    else {
      if(!detalle)box(W/2,y+paso/2,.239,W,paso,.533,g.p.color)
      for(let j=0;j<2;j++)ventana(g,detalle,W*(.25+j*.5),y+paso*.569,W*.42,paso*.557,nogal,'cortina',.524,4)
    }
  }
  if(!detalle)return
  for(let i=0;i<Math.floor(W/4);i++) {
    const x=1.137+i*3.935, c=[0xd8b57c,0xa46138,0xe5dfd2,0x734835][(i+g.w.seed)%4]
    const h=i%2?1.611:.926
    box(x,.115+h*.5,.265,1.241,h,.136,0x704b38)
    for(const s of lados)box(x+s*.572,.115+h*.5,.544,.066,h,.493,c)
    const n=i%2?4:2
    for(let j=0;j<=n;j++) box(x,.144+j*h/n,.573,1.255,.059,.578,c)
    if(i%2===0){
      for(let j=0;j<2;j++) {
        box(x,.353+j*h/2,.803,1.114,.388,.063,c)
        box(x,.367+j*h/2,.867,.292,.032,.058,negro)
      }
    }
  }
}
export const edificiosSucre={arcosSucre,granSucre,educacion,aleman,costadoTorre,marquis,balconCerrado,muebles}
