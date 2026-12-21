import { cal, blanco, hierro, lados, puertaVieja, vidrios } from './octubreNortePiezas'
import { vano, zocalo, garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { avisoBordado,mural,traje } from './trajesLaPaz'

const piedra=0xa39789, roble=0x79483a, cedro=0x743732, marino=0x314363, verde=0x477564
const ocre=0xbd8c58, rojo=0xa32b2c

function muroVerdeAroma(g,detalle) {
  const {W,H,box,panel,band}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.007,W,H,0xb3d9ba,'estuco',4.1,H)
    zocalo(g,.832,0xc8b6aa,'piedra',.021)
    band(.983,.061,.076,cal)
    band(H-.248,.148,.741,0xead8b2)
    band(H-.16,.085,.789,roble)
    box(W/2,H-.079,.381,W,.073,.897,0x796e64,.149)
  }else{
    for(let i=.148;i<W;i+=.224)box(i,H-.036,.382,.023,.041,.909,0xb1a18f,.149)
    garabato(g,.754*W,.829*W,1.053,0x536857,.047)
  }
  const x=.412*W
  puertaVieja(g,detalle,x,1.898,2.916,cedro,.098)
  puertaVieja(g,detalle,.648*W,1.157,3.167,roble,.049)
  vano(g,detalle,.913*W,1.673,3.133,cedro,'telas',0xba8677)
  ventana(g,detalle,.158*W,2.138,1.293,1.094,roble,'cortina')
  if(!detalle) {
    for(const [u,b] of [[.648,1.157],[.913,1.673]])g.frame(u*W,1.82,.123,b+.062,3.364,cal,.236,.253)
    for(const s of lados)box(x+s*1.076,1.584,.093,.249,2.978,.293,cal)
    g.arch(x,3.049,.234,.957,.863,.241,cal,0x526658,20,.172)
    for(let i=0;i<2;i++)box(x,.188+i*.105,.287-i*.101,2.132,.118,.642-i*.214,piedra)
  }else{
    rejas(g,.158*W,2.133,.186,1.38,1.154,hierro)
    g.frame(.158*W,2.138,.153,1.319,1.122,cal,.099,.132)
    panel(W*.917,2.784,.176,1.54,.465,cal)
    g.label('BORDADOS',W*.917,2.781,.183,1.38,.236,rojo)
    mural(g,W*.855,1.863,.241,1.101,marino)
  }
}

function rojoBordadores(g,detalle) {
  const {W,H,panel,box}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,0xde9288,'estuco',4.741,4.13)
    zocalo(g,.971,piedra,'piedra',.019)
    for(const y of [3.49,4.373,H-.139])g.band(y,.092,.123,0xe5c0a5)
    panel(.164*W,1.729,.036,.283*W,3.236,0xb09979)
    box(.143*W,3.328,.107,.237*W,.428,.284,0x7d695d)
  }
  for(let i=0;i<5;i++)ventana(g,detalle,W*(.108+.196*i),5.134,1.386,1.234,cal,i===2?'cortina':'visillo')
  for(const f of [.127,.185,.358])puertaVieja(g,detalle,W*f,f<.3?.768:1.168,2.634,f<.3?0xa38668:0x633027,.071)
  for(const f of [.541,.751])vano(g,detalle,W*f,1.325,2.856,cedro,f<.6?'ropa':'telas',0x9c8e88)
  ventana(g,detalle,W*.918,1.917,1.352,1.228,cedro,'visillo')
  if(detalle){
    rejas(g,W*.918,1.917,.148,1.358,1.287,0x63332e)
    g.frame(.752*W,1.433,.169,1.335,2.588,cedro)
    for(const s of lados)box(W*.751+s*.317,1.457,.189,.038,2.56,.041,cedro)
    box(W*.751,1.138,.177,1.4,.041,.075,cedro)
    garabato(g,W*.619,W*.678,1.166,0xf0c2a1,.064)
  }
}

function patioRejaRoja(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    box(W/2,(H+3.224)/2,.589,W,H-3.224,1.301,0x9f9b8f)
    g.band(H-.085,.166,1.524,cal)
    for(const s of [0,.498,1])box(.086+(W-.172)*s,1.654,.644,.204,3.241,1.226,0xa09c8f)
    for(let i=0;i<3;i++)box(W*.716,.215+i*.156,.726-i*.237,1.701,.165,1.188-i*.294,piedra)
    box(.226*W,1.392,1.169,.426*W,2.549,.071,0x643135)
    panel(.688*W,1.82,.097,1.481,2.656,0x8c5e44,'madera')
  }
  for(const f of [.244,.752])ventana(g,detalle,W*f,5.118,1.749,1.367,roble,'visillo',1.27,4)
  if(!detalle)return
  for(const [x,b] of [[.242,.398],[.612,.181],[.921,.139]]){
    rejas(g,x*W,1.418,1.321,W*b,2.422,0x8b3231)
    g.frame(x*W,1.415,1.359,W*b,2.405,0x8b3231,.034,.072)
  }
  g.grille(.677*W,1.815,.223,1.41,2.611,.245,hierro)
}

function altosCantera(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,1.713,.014,W,3.206,0xc0b4a3,'piedra',2.81,1.162)
    g.band(H-.063,.129,.373,cal)
    g.band(3.357,.137,.103,0x978a7a)
    g.band(6.481,.074,.19,0xa29075)
  }
  for(const [f,b] of [[.124,2.659],[.289,1.554],[.433,1.612],[.611,1.862],[.913,.871]]){
    ventana(g,detalle,W*f,f>.9?4.863:5.329,b,f>.9?2.14:1.244,roble,'cortina',.057,Math.ceil(b/.571))
  }
  for(const [f,b,c] of [[.131,2.731,0xa78b84],[.315,1.211,0x8c7070],[.442,1.521,0x948177],[.888,1.174,0x5f7974]])
    vano(g,detalle,W*f,b,2.891,c,'metal',c)
  vano(g,detalle,.623*W,2.145,2.793,cedro,'madera',0xaa423a)
  if(detalle) {
    for(const f of [.733,.759,.785])panel(f*W,5.551,.019,.119,.528,0x463832)
    for(const s of lados)box(W*.625+s*.861,1.439,.161,.352,2.591,.147,cedro)
    for(let j=0;j<9;j++)g.line(W*.857,.218+j*.252,W*.919,.964+j*.252,.184,.039,0x9da7a0)
    g.grille(W*.623,1.489,.177,.618,2.582,.207,hierro)
  }
}

function ochavaCola(g,detalle) {
  const {W,H,box,panel,p}=g
  if(!detalle) {
    zocalo(g,.947,0xaa9b86)
    g.band(H-.106,.208,.687,0xdbc8a8)
    g.band(H-.253,.074,.512,0x776458)
  }
  if(p.ochava){
    vano(g,detalle,W*.493,W*.557,2.416,0x6e3429,'cortinaMetal',0x8e4236)
    ventana(g,detalle,W/2,4.451,W*.401,.637,roble,'cortina',.047,4)
    if (!detalle){
      panel(W/2,2.521,.031,W,2.886,0xb63835)
      return
    }
    for(let j=0;j<12;j++) {
      const v=t=>3.132+.112*Math.sin(t*.498)
      g.line(j*W/12,v(j),(j+1)*W/12,v(j+1),.067,.077,cal)
    }
    g.label('Coca-Cola',W/2,3.529,.074,W*.848,.501,cal)
  }else{
    ventana(g,detalle,p.aroma?W*.79:W*.241,4.411,1.273,.641,roble,'cortina',.041,4)
    if (p.aroma) {
      if(detalle)garabato(g,W*.328,W*.833,.89,0x786d5e)
      vano(g,detalle,W*.172,1.339,2.731,roble,'madera',0x965132)
    }else{
      vano(g,detalle,.356*W,1.184,2.746,cal,'metal',0x8a8975)
      if(detalle){
        g.frame(W*.356,1.584,.127,1.217,2.874,cal,.182,.103)
        panel(W*.726,1.927,.072,W*.411,1.081,0x547e99)
        g.label('entel',W*.721,1.972,.083,1.178,.392,cal)
        box(.904*W,3.317,.318,.056,.064,.683,hierro)
        const t=g.plano(.904*W,.15,.904*W,.976)
        for(const s of lados)t.ring(.414,3.067,.038*s,0,0,.321,rojo,14)
      }
    }
  }
}

function karem(g,detalle) {
  const {W,panel}=g
  if(!detalle){
    zocalo(g,.937,0xb59f89)
    g.band(3.962,.082,.103,0xc1ac8f)
    g.band(g.H-.161,.235,.617,roble)
    g.mosaico(W/2,3.307,.012,W,6.398,0xe6d5b7,'estuco',3.871,3.851)
  }
  ventana(g,detalle,W*.508,5.336,1.563,1.086,roble,'cortina')
  vano(g,detalle,W*.464,W*.482,2.766,roble,'ropa',0xaa8c74)
  if(detalle) {
    panel(W/2,3.451,.084,W*.917,1.127,cal)
    g.frame(W/2,3.451,.117,W*.909,1.106,marino,.052,.046)
    g.label('BORDADOS',W*.554,3.713,.126,W*.771,.264,rojo)
    g.label('Karem',W*.532,3.242,.126,W*.723,.467,0xb53332)
    g.quad([.052*W,3.102,.143],[.211*W,3.102,.143],[.134*W,3.863,.143],[.134*W,3.863,.143],ocre)
    g.ring(.134*W,3.598,.151,.061,.043,.029,marino,10)
  }
}

function tallerMiradores(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle) {
    g.mosaico(W/2,1.748,.021,W,3.307,0xcebfae,'baldosa',2.459,3.151)
    for (const [x,b] of [[.197,.394],[.826,.348]])box(W*x,(H+3.411)/2,.37,b*W,H-3.411,.74,0xddd8cc)
    g.band(H-.039,.171,.981,cal)
    g.band(3.346,.177,.774,cal)
  }
  vano(g,detalle,W*.194,W*.294,2.978,roble,'cochera',0xae7040)
  ventana(g,detalle,.463*W,2.095,1.052,1.671,piedra,'visillo')
  vano(g,detalle,W*.806,2.179,3.032,roble,'ropa',0xc18762)
  if(detalle) {
    rejas(g,.463*W,2.09,.165,1.048,1.676,hierro)
    panel(W*.74,1.591,.147,.881,2.774,0xbb733d,'madera')
    box(W*.867,1.587,.201,.096,2.852,.205,roble)
  }
  traje(g,detalle,W*.933,.457,0xb0235b,1)
  for(let i=0;i<3;i++) {
    const y=5.063+i*3.095
    for (const f of [.198,.832]) {
      const b=W*(f<.5?.308:.25)
      ventana(g,detalle,W*f,y,b,i===0?1.986:1.591,blanco,i%2?'visillo':'cortina',.761,4)
      if(detalle)g.frame(W*f,y,.857,b+.147,2.04,cal,.053,.083)
    }
    const paños=[[.396,.531],[.491,.823],[.581,.823],[.652,.525]]
    for(let j=1;j<paños.length;j++){
      const a=paños[j-1],b=paños[j],t=g.plano(a[0]*W,a[1],b[0]*W,b[1])
      vidrios(t,detalle,t.W/2,y,t.W,3.103,.017,i===0?0x927080:0xb7b4ab,true,2,0x94918d)
      if(!detalle)for(const h of [y-1.436,y-.893,y+.763])t.band(h,.058,.127,cal)
    }
  }
}

function tallerCurvo(g,detalle) {
  const {W,H,box,panel}=g
  for(const f of [.272,.752]){
    vano(g,detalle,W*f,.391*W,2.874,0x876e58,'cochera',0xe0d6c0)
    ventana(g,detalle,W*f,4.514,.412*W,2.527,roble,'ropa',.061,3)
  }
  if(!detalle){
    g.band(3.109,.224,.377,cal)
    box(W*.492,4.581,.105,.283,2.896,.318,cal)
  }else{
    panel(.505*W,5.621,.21,W*.912,.386,0x993831)
    g.label('BORDADOS',W*.501,5.634,.221,W*.82,.248,0xffd447)
  }
  const t=i=>[W*(.274+.274*Math.sin((i-3)*Math.PI/6)),.236+.693*Math.cos((i-3)*Math.PI/6)]
  for(let j=0;j<7;j++){
    const tramo=g.plano(...t(j),...(j<6?t(j+1):[W,.236]))
    if(!detalle){
      tramo.panel(tramo.W/2,(H+5.862)/2,.006,tramo.W,H-5.862,0xede2cc)
      for(const h of [5.922,6.269,8.974,9.263,9.559,H-.391,H-.106])
        tramo.band(h,.091,.11,rojo)
    }
    for(const y of [7.661,10.823])vidrios(tramo,detalle,tramo.W/2,y,tramo.W,1.916,.031,0x956974,true,j===6?4:1,0x4b3a38)
  }
  if(!detalle)box(W/2,5.931,.131,W,.179,.298,cal)
}

function bordadosSocavon(g,detalle) {
  const {W,H,box}=g
  if(!detalle) {
    zocalo(g,.609,piedra)
    g.band(H-.105,.167,.436,0x884230)
    for(const f of [.064,.5,.927])box(W*f,H/2,.086,.132*W,H,.172,ocre)
  }
  for(const f of [.253,.728]){
    ventana(g,detalle,W*f,5.162,W*.327,1.086,roble,'cortina',.044,3)
    vano(g,detalle,W*(f-.046),W*.232,2.651,cedro,'cortinaMetal',0x934b42)
  }
  vano(g,detalle,.898*W,1.053,2.644,cedro,'madera',0x835035,.178)
  if(detalle)avisoBordado(g,.566*W,3.331,.222,.496*W,'BORDADOS','Virgen del Socavón',rojo)
}

function yola(g,detalle) {
  const {W,panel,label}=g
  if(!detalle) {
    zocalo(g,.542,0x8b806b)
    g.band(g.H-.136,.218,.434,0x8b7b62)
    g.mosaico(W/2,2.167,.009,W,4.078,0xcde1e0,'estuco',3.112,4.078)
  }
  for(const [i,f] of [.268,.756].entries()){
    const x=f*W
    vano(g,detalle,x,1.387,2.653,roble,i?'madera':'telas',i?0x984c40:0x875339)
    if(!detalle)continue
    panel(x,2.988,.118,2.046,.542,cal)
    label('BORDADOS Y CONFECCIONES',x,3.119,.124,1.977,.109,hierro)
    label(i?'JUANITA':'YOLA',x,2.884,.125,1.638,.277,0xae7933)
    for(const s of lados)for(const [j,l] of [...'BORDADOS'].entries())
      label(l,x+.864*s,2.546-j*.286,.095,.164,.206,[rojo,verde][j%2])
    if(!i)g.grille(x,1.474,.182,1.364,2.622,.279,0x9b5234)
  }
  if(detalle)mural(g,.509*W,1.803,.098,1.459,0xd9a739)
}

export const casasLaPaz={muroVerdeAroma,rojoBordadores,patioRejaRoja,altosCantera,ochavaCola,karem,tallerMiradores,tallerCurvo,bordadosSocavon,yola}
