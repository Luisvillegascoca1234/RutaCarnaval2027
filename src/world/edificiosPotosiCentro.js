import {ventana,alero} from './carpinteria'
import {banderola} from './localesCentro'
import {rejas} from './edificiosPagador'
import {tejadoTapiaCaro} from './tapiaCaro'

const cal=0xf7f2e6,gris=0x999186,piedra=0xb6a991,azul=0x275b84,hierro=0x393534,
  vino=0x823b34,negro=0x292b30,teja=0xbd6246,cafe=0x664032,oro=0xc09a58,marfil=0xeadcb9
const tricolor=[0xbd282c,0xe1b826,0x1f7849],lados=[-1,1]
const {sin,cos,PI}=Math
function zocalo(g,h,col){
  const n=Math.ceil(g.W/2.78)
  for(let j=0;j<n;j++)g.panel(g.W*(j+.5)/n,h*.5+.105,.022,g.W/n,h,col,'piedra')
}

function casaOcrePotosi(g,detalle){
  const {W,H,p,band,panel,box,line}=g
  const esq=p.ochava,frente=p.calle==='POTOSÍ',jambas=0x83594c
  if(!detalle){
    zocalo(g,.791,piedra)
    for(const [h,d,c] of [[.885,.129,piedra],[H-.895,.148,0xb79b6b],[H-.251,.321,cafe],[H-.113,.484,gris]])
      band(h,.124,d,c)
  }else if(esq){
    box(W/2,H+.712,-.167,.038,2.796,.04,hierro)
    g.flag(W/2,H+1.971,-.13,-1.389,.901,[0xc63631,cal,0x24814e])
  }
  const ejes=esq?[.482]:frente?[.112,.239,.392,.551,.703,.859]:[.159,.343,.824]
  for(const [i,f] of ejes.entries()){
    const x=f*W,puerta=esq||frente&&i===4||!frente&&i===1
    const base=puerta?.117:.869,b=esq?2.446:puerta?1.781:1.243,h=3.406-base
    const radio=b*.5,alto=puerta?.753:.671
    if(frente&&!esq&&i===1){
      if(!detalle)panel(x,1.765,.119,2.471,3.23,0xa97853,'porton')
      continue
    }
    if(!detalle){
      panel(x,base+h/2,.067,b,h,puerta?0x976b56:0xb08a73,puerta?'porton':'cristal')
      g.arch(x,3.401,.219,radio,alto,.157,jambas,hierro,16,.137)
      g.arch(x,3.404,.238,radio+.132,alto+.136,.069,0xb79a82,undefined,16,.062)
      for(const s of lados){
        const a=x+s*(radio+.084)
        box(a,base+h/2,.106,.174,h,.221,jambas)
        box(a,3.355,.146,.316,.103,.296,piedra)
        box(a,3.229,.118,.242,.143,.262,jambas)
      }
    }else{
      for(let k=1;k<14;k++){
        const a=k*PI/14
        line(x,3.394,x+radio*cos(a),3.391+alto*sin(a),.095,.022,0xac8c6c)
        if(k%2===0)g.ring(x+radio*.72*cos(a),3.395+alto*.672*sin(a),.108,.062,.077,.018,0xa8896d,8)
      }
      if(!puerta){
        g.railing(x,.949,.178,b-.015,1.077,hierro,true)
        panel(x,2.588,.128,.081,1.59,cafe)
        for(const f of [2.237,2.661,3.075])panel(x,f,.119,b,.043,cafe)
      }
    }
  }
}

function sanCristobalPotosi(g,detalle){
  const {W,H,band,panel,label,box}=g
  if(!detalle){
    zocalo(g,.564,0x947d5a)
    band(3.796,1.315,.096,cal)
    for(const [h,d] of [[4.439,.193],[4.56,.247],[H-.591,.176],[H-.327,.378],[H-.11,.477]])band(h,.133,d,marfil)
  }else{
    label('FEDERACIÓN DEPARTAMENTAL DE CHÓFERES',W*.539,3.963,.119,9.264,.307,hierro)
    label('SAN CRISTÓBAL',W*.532,3.539,.121,3.347,.293,hierro)
    g.flag(W*.546,7.541,.714,.972,.73,tricolor)
    box(W*.546,6.774,.513,.049,2.397,.047,hierro,-.439)
    banderola(g,W*.379,4.485,'BELLEZA','oro',true)
    for(let j=0;j<10;j++)panel(W*.133+j*.381,.957+g.r()*.278,.054,.227,.338,cal,'afiches')
  }
  for(let i=0;i<7;i++){
    const x=W*(.091+.137*i)
    if(i===2||i===6)continue
    if(!detalle){
      panel(x,1.627,.134,1.401,2.981,0xad7a5d,'madera')
      panel(x,2.883,.146,1.353,.326,0x986536)
    }else{
      if(!i)label('JUBILADO',x,2.899,.165,1.228,.239,negro)
      else for(let j=0;j<3;j++)panel(x+(j-1)*.404,2.917,.163,.335,.257,0x969584,'cristal')
    }
  }
  ventana(g,detalle,W*.454,1.993,.882,1.991,cafe,'cristal',.086)
  for(let i=0;i<7;i++){
    const x=(.09+.133*i)*W
    ventana(g,detalle,x,5.946,1.167,2.484,cafe,'cortina')
    if(!detalle)box(x,4.698,.181,1.553,.121,.389,0xddc8a4)
    else {
      if(i!==4)g.railing(x,4.767,.344,1.424,.966,vino,true)
      else panel(x,5.149,.336,1.152,.697,marfil,'azulejos')
      for(const s of lados)g.ring(x+s*.857,7.028,.126,.012,.013,.091,marfil,10)
    }
  }
}
function cristiana(g,detalle){
  const {W,H,band,panel,label,box,line,arch}=g
  if(!detalle){
    band(.46,.642,.062,azul)
    band(H-.083,.23,.433,0x273e5e)
    band(H-.329,.137,.249,azul)
    for(const [a,b] of [[.157,.305],[.681,.617]])g.frame(a*W,3.737,.104,b*W,1.095,azul,.043,.082)
    panel(W*.216,1.621,.083,1.617,2.972,cal,'porton')
    arch(W*.216,3.104,.231,.815,.598,.124,azul,0x755941)
    for(const s of lados)box(W*.216+s*.886,1.618,.136,.133,2.961,.221,azul)
    panel(W*.475,1.642,.06,1.295,3.028,cal,'madera')
    g.frame(W*.475,1.654,.134,1.288,3.023,azul,.117)
  }else {
    label('GUARDERÍA',W*.159,4.069,.151,2.224,.264,azul)
    label('INFANTIL',W*.159,3.806,.15,1.984,.238,azul)
    const x=W*.465
    for(const s of lados)line(x,3.215,x+s*.895,4.143,.152,.094,azul)
    panel(x,4.128,.163,1.779,.088,azul)
    panel(x,3.819,.189,1.496,.312,azul)
    label('A C F',x,3.808,.221,1.129,.204,cal)
    label('1964',x-.498,3.4,.211,.454,.124,azul)
    label('2012',x+.496,3.4,.211,.453,.123,azul)
    label('ASOCIACIÓN',W*.682,4.043,.124,2.197,.245,azul)
    label('CRISTIANA',W*.771,3.726,.124,1.849,.245,azul)
    label('FEMENINA',W*.878,3.416,.124,1.83,.245,azul)
    for(let i=0;i<15;i++)line(W*.216,3.114,W*.216+.815*cos(i*PI/14),3.107+.591*sin(i*PI/14),.177,.025,cal)
    box(W*.473,5.461,.433,.056,3.299,.047,gris,-.441)
    g.flag(W*.472,6.848,1.095,-1.027,.871,tricolor)
  }
  ventana(g,detalle,W*.813,2.038,1.172,1.871,azul,'cristal',.096,2)
  if(detalle)rejas(g,W*.813,2.037,.185,1.159,1.869,cal)
  for(const f of [.16,.469,.794]){
    const x=W*f
    ventana(g,detalle,x,5.649,1.039,2.117,cal,'visillo',.056,2)
    if(!detalle){
      for(const s of lados){
        box(x+s*.607,5.649,.088,.152,2.173,.141,azul)
        line(x+s*.723,6.77,x,7.214,.177,.068,azul)
      }
    }else g.railing(x,4.538,.231,1.044,.832,cal,true)
  }
}

function americano(g,detalle){
  const {W,H,band,panel,box,label}=g
  const b=W/7
  if(!detalle) {
    zocalo(g,1.279,0x9d9484)
    band(3.872,.101,.261,0x645f51)
    band(H-.059,.135,.289,0x6e6255)
    for(let j=0;j<=7;j++){
      const x=j===0?.397:j===7?W-.397:j*b
      const w=j===0||j===7?.769:j===3||j===4?.809:1.047
      box(x,2.67,.089,w,2.622,.185,0xe9e7e0)
      box(x,6.23,.169,w,4.459,.325,0xeeeada)
      box(x,H-.033,.221,w+.077,.126,.526,0x857966)
    }
  }
  for(let i=0;i<7;i++){
    const x=b*(i+.5),mod=b-.968
    if(i!==3) {
      if(i===0||i===6){
        if(!detalle)panel(x,1.652,.079,1.173,2.988,0x4e4442,'madera')
      }else for(let j=-1;j<2;j++){
        const a=x+j*mod*.416,w=mod*(j?.176:.382)
        ventana(g,detalle,a,2.347,w,1.516,negro,'oficina',.075,j?1:3)
        if(detalle)rejas(g,a,2.328,.179,w,1.576,negro)
      }
    }
    if(i===3){
      for(const s of lados)ventana(g,detalle,x+b*.192*s,5.412,b*.334,1.187,negro,'visillo',.076,3)
    }else ventana(g,detalle,x,5.412,mod-.162,1.181,hierro,'visillo',.077,5)
  }
  const x=W/2
  if(!detalle){
    box(x,3.165,.421,4.343,.114,.857,0xeae3d5)
    panel(x,1.568,.093,3.228,2.843,0x484543,'porton')
    box(x,2.942,.211,3.614,.409,.282,cal)
    box(x,4.108,.209,3.31,1.311,.365,0xe0ddcf)
    box(x,6.722,.493,.047,4.019,.048,gris,-.287)
  }else {
    g.flag(x,8.638,1.147,-1.177,.882,tricolor)
    label('AMERICAN SCHOOL',x,2.923,.365,3.219,.251,negro)
    const texto='COLEGIO AMERICANO'
    for(const [i,c] of [...texto].entries()){
      const a=(i-8)*.112
      label(c,x+1.921*sin(a),3.594+.976*cos(a),.413,.177,.239,0x232536)
    }
    g.ring(x,4.084,.411,.191,.094,.046,azul)
    for(let j=-1;j<2;j++)panel(x+j*.212,4.064-j*.04,.412,.181,.129,[teja,marfil,azul][j+1])
    for(const s of lados){
      const a=x+s*.991
      panel(a,2.231,.125,.318,.421,cal)
      g.ring(a,2.241,.142,.11,.111,.037,0xad2937)
      label('E',a,2.246,.159,.109,.151,negro)
      g.line(a-.086,2.337,a+.086,2.129,.166,.028,0xb12c25)
    }
  }
}

function tapiaAntigua(g,detalle){
  const {W,panel,box,r}=g
  if(g.p.customRoof)tejadoTapiaCaro(g,detalle)
  else alero(g,detalle,0x825e38)
  if(!detalle)zocalo(g,1.036,0xa39474)
  const n=g.p.calle==='POTOSÍ'?4:2
  for(let i=0;i<n;i++){
    const x=W*(i+.6)/n
    if(!detalle){
      panel(x,2.031,.061,.897,1.817,0x3d3931,'madera')
      box(x,1.056,.146,1.073,.149,.303,0x88795e)
    }else rejas(g,x,2.038,.118,.902,1.815,hierro)
  }
  if(detalle){
    for(let i=0;i<17;i++){
      const x=r()*W, y=1+r()*3.393
      let a=x
      for(let k=0;k<5;k++){
        const b=a+.333*(r()-.5)
        g.line(a,y-.132*k,b,y-.132*(k+1),.033,.013,0x856f50)
        a=b
      }
    }
  }
}
function azulPotosi(g,detalle){
  const {W,H,band,panel,box}=g
  const n=7,h=(H-3.469)/n
  if(!detalle){
    band(1.731,3.314,.12,0x403633)
    band(3.486,.207,.643,gris)
    for(let i=0;i<10;i++){
      const x=(i+.5)*W/10
      panel(x,1.613+g.r()*.079,.361,W*.101,3.106,0xc7785e,'metal')
      if(i%3===0)box(x,1.643,.283,.081,3.279,.121,cafe)
    }
    for(let i=0;i<4;i++)panel(i*3.615+1.116,1.385,.379,.446,.533,0xb7b0a3,'afiches')
    for(const f of [.051,.119,.308,.357,.449,.65,.706,.932,.987])
      box(W*f,(H+4.742)/2,.174,.199,H-4.308,.414,0x21639b)
    band(H-.087,.209,.449,0x246295)
  }else{
    for(let x=.022;x<W;x+=.113)panel(x,1.619,.392,.022,2.984,0x7c443b)
  }
  for(let i=0;i<n;i++){
    const y=3.573+h*(i+.508)
    for(const [f,w] of [[.211,.182],[.398,.076],[.554,.118],[.816,.208]]){
      if(!detalle){
        panel(W*f,y,.057,W*w,1.741,0x4278bf,'espejo')
        box(W*f,y-.934,.103,W*w+.099,.086,.139,0x216695)
      }else{
        for(let j=1;j<3;j++)panel(W*(f+(j/3-.5)*w),y,.086,.04,1.694,0x243d62)
        panel(W*f,y+.428,.088,W*w,.049,0x263a56)
        if(w>.15)panel(W*f,y-1.443,.047,.144,.144,negro)
      }
    }
  }
}
function pensionPotosi(g,detalle){
  const {W,H,band,panel,box,label,quad}=g
  if(!detalle){
    zocalo(g,.794,piedra)
    band(H-.261,.387,.108,0x9c6e50)
    band(H-.061,.166,.222,cafe)
  }
  const esfera=(x,y,r)=>{
    for(let i=0;i<20;i++){
      const a=i*.314159,b=a+.314159
      const pos=t=>[x+r*cos(t),y+r*sin(t),.042]
      quad([x,y,.042],pos(a),pos(b),[x,y,.042],i<10?0xac6450:0x5a809d)
    }
    g.ring(x,y,.047,r,.997*r,.044,0xe2d9c1,21)
    for(let j=0;j<10;j++){
      const p=k=>[x+r*(k/5-1),y+.161*r*sin(.63*k),.056]
      const u=p(j),v=p(j+1)
      quad(u,v,[v[0],v[1]+.376*r,.056],[u[0],u[1]+.376*r,.056],0xe5d9c6)
    }
  }
  for(let i=0;i<3;i++){
    const x=(i+.5)*W/3
    if(i) {
      ventana(g,detalle,x,1.963,1.358,1.675,cafe,'cristal',.043,2)
      if(detalle)rejas(g,x,1.968,.183,1.337,1.669,hierro)
    }else if(!detalle)panel(x,1.568,.053,1.428,2.862,0x785542,'madera')
    if(detalle){
      esfera(i?x-W*.148:W-.576,2.117,.593)
      esfera(x-.931,3.687,.439)
      label('PEPSI',x+.373,3.674,.063,1.707,.576,0xe2d9c1)
    }
  }
  if(detalle)banderola(g,W*.257,3.994,'PEPSI','azul')
}

function muroMutual(g,detalle,ejes){
  const {W,H,band,panel,box}=g
  if(!detalle){
    box(W/2,H/2,-.209,W,H,.418,0xeeeada)
    band(1.918,3.746,.065,0xc0b297)
    band(5.709,3.776,.077,0xd28787)
    band(H-.067,.121,.216,0x8f4837)
  }
  for(let i=0;i<ejes;i++){
    const x=W*(i+.5)/ejes
    for(let j=0;j<3;j++)ventana(g,detalle,x,5.834+3.245*j,W/ejes*.617,1.674,vino,'visillo',.116,3)
    if(i||ejes>2) {
      ventana(g,detalle,x,1.883,W/ejes*.615,2.954,oro,'cristal',.092,2)
      if(detalle)rejas(g,x,1.868,.214,W/ejes*.619,2.972,oro)
    }
  }
}
function mutualPotosi(g,detalle){
  const {W,H,box,panel}=g,frente=W*.674
  const alto=g.plano(0,.036,frente,.036)
  muroMutual(alto,detalle,2)
  if(!detalle){
    box(W*.5,1.895,-1.778,W,3.717,3.521,0xb9ad9c)
    box(W*.5,3.882,-1.724,W,.626,3.497,0xbe4444)
    box(frente/2,(H+3.656)/2,-6.518,frente,H-3.656,12.924,0xf4ecd6)
    box(frente/2,5.721,-6.451,frente+.04,3.837,12.882,0xd38f90)
    box((W+frente)/2,4.249,-1.425,W-frente,.163,3.497,vino)
    panel((W+frente)*.5,1.902,.112,W-frente-.658,3.074,0xf6e8c4,'oficina')
  }else{
    rejas(g,(W+frente)*.5,1.912,.163,W-frente-.595,3.082,oro)
    g.railing((W+frente)*.5,4.312,.297,W-frente,.997,hierro)
    for(const y of [5.214,6.365])box(frente*.52,y,.697,.062,.06,1.316,hierro)
    for(const s of lados){
      const x=frente*.521
      const t=g.plano(x+s*.069,1.103+s*.988,x+s*.069,1.103-s*.988)
      t.ring(.988,5.784,.012,.007,.006,.941,0x283344,24)
      t.ring(.988,5.784,.029,.015,.005,.694,marfil,21)
      t.ring(.988,5.784,.036,.916,.916,.035,oro,27)
      t.label('MUTUAL',.988,6.167,.067,.891,.146,vino)
      t.label('EL PROGRESO',.988,5.409,.065,1.054,.151,0x2a4a57)
      t.panel(.988,5.76,.069,1.015,.465,cal,'oficina')
    }
  }
}
function patioMutual(g,detalle) {
  const {W,box,panel}=g
  const lado=g.plano(W-.04,-14.417,W-.04,-.018)
  muroMutual({...lado,H:14.46},detalle,4)
  if(!detalle){
    box(W/2,.145,-7.404,W,.053,15.081,piedra)
    box(W/2,3.373,-14.781,W,6.696,.321,0xc18f72)
    box(.093,2.176,-7.397,.18,4.387,14.745,piedra)
    box(.071,4.37,-7.317,.237,.143,14.721,gris)
    panel(W/2,1.699,-14.586,W*.549,3.054,0x8c4c37,'cochera')
    for(const s of lados){
      const x=W*.5+s*(W*.5-.694)
      box(x,1.167,.063,1.35,2.015,.126,0x42545e)
      box(x,3.273,.047,1.462,.103,.13,hierro)
      for(let k=-3;k<4;k++)box(x+k*.21,2.692,.063,.033,1.105,.061,hierro)
    }
  }
}
export const edificiosPotosiCentro={casaOcrePotosi,sanCristobalPotosi,cristiana,americano,tapiaAntigua,azulPotosi,pensionPotosi,mutualPotosi,patioMutual}
