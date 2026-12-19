import { balcon, ventana } from './carpinteria'
import { cal, hierro, lados, nogal, vano, garabato, zocalo } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'
import { chapas, cajaLuz, colgante, guarda, letrasVerticales, localHundido, tejado } from './potosiCasas'

const carmin=0xb6363d, marino=0x214473, rojo=0x88433a, crema=0xe1d5c6, ocre=0xeab453
const cedro=0x763d3c, acero=0x8a8584, rosa=0xb68073

// Letras sobre la pintura anterior. Boca abierta en la parte de arriba
// y tenedor que llega desde la mano situada junto a la entrada.
function muralFernandez(g,x,y,d,e){
  const {panel,quad,line,ring}=g
  const p=(u,v,z)=>[x+u*e,y+v*e,d+.005*z]
  const forma=(pts,z,c)=>{
    for(let i=1;i<pts.length-1;i++)quad(p(...pts[0],z),p(...pts[i],z),p(...pts[i+1],z),p(...pts[0],z),c)
  }
  panel(x,y,d,1.555*e,1.649*e,0x6385a3,'estuco')
  forma([[-.771,-.095],[-.773,.818],[-.066,.824],[-.017,.371],[.036,.022],[-.062,-.164],[-.249,-.213]],1,0xc7918b)
  forma([[-.616,.381],[-.41,.562],[-.218,.679],[-.06,.62],[-.005,.451],[-.054,.261],[-.297,.213]],2,0xa53742)
  forma([[-.619,.383],[-.354,.506],[-.153,.537],[-.037,.411],[-.061,.372],[-.295,.39]],3,hierro)
  forma([[-.581,.381],[-.256,.357],[-.041,.377],[-.034,.286],[-.209,.236],[-.416,.261]],4,0xe69f91)
  for(let j=0;j<3;j++){
    const u=-.332+j*.071,v=.477-.012*j
    quad(p(u,v+.018,4),p(u+.061,v+.033,4),p(u+.065,v-.018,4),p(u-.007,v-.017,4),cal)
  }
  for(let i=0;i<4;i++){
    let a=x+e*(.476+.043*i),b=y-e*(.248+.109*i)
    ring(a,b,d+.017,0,0,.143*e,0x8c4a41)
    ring(a+.017,b+.015,d+.023,0,0,.112*e,0xd8936f)
    ring(a-.063,b+.009,d+.029,0,0,.052*e,0xf2c699)
  }
  line(x+.182*e,y+.039*e,x+.629*e,y-.238*e,d+.036,.068,0x3e4347)
  for(let i=-1;i<=1;i++)line(x+.036*e,y+e*(.144+.031*i),x+.24*e,y-.016*e+.031*i,d+.039,.023,crema)
  for(let i=0;i<8;i++){
    const u=x-.731*e,v=y+e*(.697-.186*i)
    panel(u,v,d+.029,.276,.144,i%2?0xbf7768:0xa58297)
    panel(u,v,d+.032,.221,.112,0x6a92a5)
  }
}

function sastreFernandez(g,detalle){
  const {W,H,band,panel,label,box}=g
  if(!detalle){
    zocalo(g,.714,0xa0998a)
    band(H-.093,.145,.131,0xc7c2b5)
    band(H-.79,.137,.098,0xc7c3b6)
    panel(.812*W,2.302,.026,.347*W,3.088,0xa7b8bb,'estuco')
  }
  vano(g,detalle,W*.114,2.511,2.76,0x9e917a,'cortinaMetal',0xf3eddc)
  vano(g,detalle,W*.322,1.272,2.519,0xb6ac95,'madera',0x654837)
  localHundido(g,detalle,W*.54,1.497,2.574,'abarrotes',0x6a3e2c)
  const x=W*.857
  localHundido(g,detalle,x,1.461,2.534,'telas',0x644636)
  if(!detalle)return
  muralFernandez(g,W*.698,2.334,.045,1.79)
  const t=.463*W
  box(t,1.745,.098,.092,3.518,.133,0xe3ddd5)
  for(let i=0;i<11;i++)desconchon(g,g.r()*W,H-1.361,.086+.481*g.r(),.116+.339*g.r(),.029,0xb8ac97)
  panel(x,2.972,.094,2.25,.557,cal)
  guarda(g,'FERNÁNDEZ',x,2.991,.121,2.144,.292,carmin,marino)
  for(const s of lados){
    panel(x+s*.957,1.688,.078,.374,2.299,cal)
    letrasVerticales(g,'SASTRERÍA',x+s*.958,1.718,.085,2.082,.207,carmin)
  }
  colgante(g,W*.546,3.707,1.384,.594,0xab9657,(f,u,v,d)=>f.label('TIENDA',u,v,d,1.107,.327,0xb77444))
  cajaLuz(g,W*.96,1.696)
  garabato(g,.898*W,.967*W,.827,0x44505a,.043)
  for(let i=0;i<12;i++)panel(W*.521+i*.056,1.935,.112,.022,1.384,0xcabc9d)
  panel(W*.564,1.941,.127,.338,.476,0xd7c9b0,'afiches')
  label('VENTA',W*.564,2.011,.132,.27,.078,cal)
}

function botella(g,x,y,d){
  const {panel,label,box,ring}=g
  panel(x,y,d,.697,1.833,0x262831)
  for(let i=0;i<7;i++)panel(x,y-.786+.149*i,d+.006,.688,.152,[0xdeb68c,0xf2cf90,0xe6cb9b,0xc29252,0x8a533e,0x6d4831,0x61452c][i])
  box(x-.083,y-.141,d+.032,.302,.847,.022,0x8b4725)
  ring(x-.083,y+.257,d+.046,0,0,.151,0x8b4725)
  panel(x-.086,y+.447,d+.052,.138,.328,0x894728)
  panel(x-.086,y+.602,d+.064,.155,.052,0x9b893c)
  panel(x-.083,y-.16,d+.054,.298,.316,cal)
  label('HUARI',x-.085,y-.162,d+.071,.29,.099,rojo)
  label('FÚTBOL',x,y+.797,d+.011,.56,.078,crema)
}

function restauranteEB(g,detalle){
  const {W,H,band,box,panel}=g
  const r=.712, color=0x916856
  if(!detalle){
    zocalo(g,.371,0xb0a49b)
    band(H-.092,.183,1.218,0xebe9e1)
    band(H-.663,.074,.166,crema)
    band(4.595,.163,.194,color)
    band(4.479,.065,.161,0x765041)
    for(const u of [.292,.642,.957]){
      panel(u*W,2.413,.047,1.146,2.456,0x927c78,'estuco')
      panel(u*W,6.564,.048,1.139,2.499,0x927c78,'estuco')
    }
  }
  for(const i of [.145,.471,.807]){
    const x=W*i
    if(i===.145)localHundido(g,detalle,x,1.574,2.776,'gastronomia',cedro)
    else vano(g,detalle,x,1.551,2.755,0x946558,'madera',0xb56564)
    ventana(g,detalle,x,5.839,1.367,2.104,cedro,'visillo',.042,3)
    balcon(g,detalle,x,4.608,2.216,color,true,.632)
    if(!detalle){
      g.arch(x,6.92,.171,r,.714,.124,0x956343,0x554435)
      panel(x,2.477,.125,1.508,.623,0x4a5150)
      continue
    }
    for(const s of lados)box(x+s*(r+.04),5.791,.083,.138,2.239,.159,color)
    for(let j=-3;j<=3;j++)panel(x+.199*j,2.477,.155,.052,.629,cedro)
    for(let j=-1;j<=1;j++)panel(x,2.461+j*.175,.159,1.505,.041,cedro)
    for(let j=0;j<=8;j++){
      const t=Math.PI*j/8
      g.line(x,6.921,x+r*Math.cos(t),6.92+r*Math.sin(t),.223,.029,0xc59879)
    }
    for(let j=0;j<9;j++)g.ring(x-1+j*.251,5.451,.599,.055,.041,.015,0x804d43)
  }
  if(!detalle)return
  for(let i=0;i<6;i++)panel(W*.104+i*.171,3.175,.016,.16,.221,0x688782,'cristal')
  botella(g,W*.292,2.443,.089)
  const t=.597*W
  box(t,3.684,.306,.051,.052,.692,acero)
  for(const s of lados){
    const f=s>0?g.plano(t,1.239,t,.341):g.plano(t,.341,t,1.239)
    f.ring(.449,3.684,.041,0,0,.402,cal,24)
    f.ring(.449,3.684,.047,0,0,.383,0xc53035,24)
    f.label('Coca Cola',.446,3.681,.081,.593,.119,cal)
  }
  colgante(g,W*.681,4.241,1.079,2.264,ocre,(f,x,y,d)=>{
    f.panel(x,y+.789,d,.982,.297,marino)
    f.label('RESTAURANT',x,y+.788,d+.015,.931,.146,cal)
    for(const [i,c] of [...'E&B'].entries())guarda(f,c,x-.253+i*.239,y+.432-i*.267,d,.265,.273,carmin)
    for(const s of lados)f.ring(x+s*.241,y-.663,d,.046,.103,.099,0xffd39a)
    f.panel(x,y-1.038,d,1.079,.163,marino)
  })
  box(.597*W,5.744,.89,.066,2.115,.056,nogal,.426)
  g.flag(W*.597,6.666,1.301,1.016,.79,[rojo,0xecca59,0x53945d])
  garabato(g,W*.25,W*.346,.633,hierro)
  cajaLuz(g,.942*W,1.368)
  for(let j=0;j<8;j++)box(W*(j+.5)/8,H-.196,.608,.056,.082,1.204,0xdbd0c3)
}

function solarRestaurante(g,detalle){
  const {W,H,panel,box}=g
  const a=1.077
  chapas(g,detalle,a,W,3.247,.067,true)
  vano(g,detalle,.551,.924,2.843,0x82735f,'madera',0xb2937a)
  if(!detalle){
    box(W/2,(H-.342)/2,-.109,W,H-.342,.204,0x998c7e)
    box(W/2,3.482,.008,W,.211,.147,0x948675)
    box(W/2,.113,-2.666,W,.084,5.383,0x9a8b7c)
    box(W-.092,2.312,-1.963,.163,4.607,3.914,0xafa197)
    return
  }
  for(let x=a;x<W;x+=2.012)box(x,1.896,.091,.121,H,.143,0x978672)
  panel(1.798,1.102,.104,.784,.552,cal,'afiches')
  const f=g.plano(W-.187,0,W-.187,-4.246)
  f.panel(f.W/2,2.53,.034,f.W,4.123,0xd2b298,'estuco')
  for(let i=0;i<12;i++)desconchon(f,.327+3.578*g.r(),3.175+1.014*g.r(),.457+g.r()*.376,g.r()*.452+.226,.047,0x947864,true)
}

function ventilador(g,x,y){
  const {panel,box,ring}=g
  box(x,y,.254,1.076,.789,.517,0xb3b3ae)
  panel(x+.355,y,.532,.307,.715,0xd0cfc7)
  g.label('IKA',x+.346,y+.151,.547,.254,.089,marino)
  ring(x-.161,y,.538,0,0,.327,0x53544f,24)
  ring(x-.161,y,.542,0,0,.072,0x808078)
  for(let i=0;i<4;i++){
    const pt=(a,r)=>[x-.161+r*Math.cos(i*1.571+a),y+r*Math.sin(i*1.571+a),.547]
    g.quad(pt(0,.052),pt(.391,.289),pt(1.081,.273),pt(.452,.053),0x777672)
  }
  for(let j=-8;j<=8;j++)panel(x-.169,y+j*.04,.553,.64,.01,0xb8b8b1)
  for(const s of lados){
    box(x+s*.41,y-.721,.054,.037,.695,.061,0x514f43)
    box(x+s*.41,y-.431,.251,.048,.051,.531,hierro)
  }
}

function imprentaModerna(g,detalle){
  const {W,H,box,panel,label,band}=g
  const x=.533*W
  if(!detalle){
    for(let j=0;j<3;j++)panel(W*(.5+j)/3,H/2,.017,W/3,H,0xe6ded4,'azulejos')
    zocalo(g,.883,0xc6b7a1,'piedra',.034)
    band(H-.091,.166,1.011,cal)
    band(H-.481,.076,.127,crema)
  }
  vano(g,detalle,W*.137,1.178,2.863,0x82614c,'madera',0xa55141)
  localHundido(g,detalle,x,1.799,2.984,'oficina',0x6a4038)
  ventana(g,detalle,x,3.423,1.345,.533,cedro,'visillo',.039,4)
  if(!detalle){
    panel(x,2.752,.284,1.782,.748,0xba8882,'cortinaMetal')
    box(.993*W,H/2,.201,.119,H,.159,0x37414a)
    return
  }
  ventilador(g,W*.858,3.953)
  for(const s of lados)cajaLuz(g,W*.285+s*.201,1.953-s*.14)
  colgante(g,W*.258,3.531,1.043,1.916,0x729694,(f,u,v,d)=>{
    f.label('CENTRO',u,v+.822,d,.613,.091,cal)
    f.label('ODONTOLÓGICO',u,v+.674,d,.966,.089,cal)
    guarda(f,'PERLA',u,v+.511,d,.706,.166,ocre,hierro)
    f.ring(u,v-.102,d,0,0,.386,0xbc7f66)
    f.ring(u,v-.175,d+.021,.21,.117,.063,carmin)
    for(let i=-2;i<=2;i++)f.panel(u+i*.077,v-.144,d+.041,.077,.121-.011*Math.abs(i),cal)
    f.label('ESTÉTICA DENTAL',u,v-.746,d,.934,.078,cal)
  })
  panel(x-.434,1.868,.128,.727,.637,cal,'libros')
  panel(x+.456,1.749,.131,.383,.543,cal,'afiches')
  label('LA MODERNA',x+.361,2.218,.179,.937,.107,carmin)
  panel(x,3.075,.1,1.679,.194,0x914d44)
  label('6155',x,3.144,.318,.213,.076,cal)
}

function casasDesconchadas(g,detalle){
  const {H,W,band,box,panel}=g
  if(!detalle){
    zocalo(g,.694,0xab8371,'cemento')
    band(.771,.095,.119,0xb3a18b)
    box(W*.466,H-.084,.091,.932*W,.167,.191,crema)
    band(H-.673,.146,.161,0xddb585)
  }
  for(const f of [.225,.716]){
    const x=f*W
    vano(g,detalle,x,1.234,2.704,0x9c8772,'madera',0xab6754)
    if(!detalle)continue
    for(const s of lados){
      for(const [y,h] of [[.633,.756],[1.984,1.491]])g.frame(x+.292*s,y,.141,.491,h,0x743d34,.041,.047)
      for(let j=0;j<6;j++){
        const y=.187+g.r()*2.344,w=.061+.195*g.r()
        desconchon(g,x+(.781+g.r()*.141)*s,y,w,.113+g.r()*.247,.042,0xb38b68)
      }
    }
    box(x+1.087,2.721,.034,.213,.102,.086,0x8d9285)
  }
  if(!detalle)return
  for(const [x,y,b,h] of [[.227,2.866,1.577,1.429],[.719,3.057,2.154,1.266],[.39,4.81,1.046,.461],[.794,4.729,1.718,.476],[.527,.837,1.037,.711]]){
    desconchon(g,x*W,y,b,h,.037,0xb09379,true)
    for(let i=0;i<6;i++)desconchon(g,x*W+(g.r()-.491)*b,y+h*g.r()*.753,b*(.161+g.r()*.38),h*(.128+.269*g.r()),.046,0xba9778,true)
  }
  for(let i=0;i<15;i++){
    const a=W-.151-.036*Math.sin(i),v=3.032+.152*i
    box(a,v,.049,.237+g.r()*.093,.131,.189,0xc3a283)
    panel(a,v-.057,.157,.278,.021,0x956f5c)
  }
  garabato(g,W*.364,W*.57,1.176,0x716451)
}

function solarChapaRoja(g,detalle){
  const {W,box,panel}=g
  const a=W*.716,x=W*.401
  chapas(g,detalle,W*.774,W,2.936,.044)
  if(!detalle){
    box(W/2,1.326,-.115,W,2.647,.172,0x877667)
    panel(x,1.691,.072,a,3.183,0xc77975,'metal')
    box(W/2,.092,-2.211,W,.058,4.513,0x897865)
    for(const u of [.024,.805,.964])box(W*u,1.632,-.07,.243,3.241,.456,0xb4ac96)
    return
  }
  for(let i=0;i<30;i++){
    const u=x-a/2+(i+.5)*a/30
    panel(u,1.691,.09,.019,3.182,0x935a54)
    if(i%2===0)g.line(u,3.236,u-.052,3.424,.101,.028,rojo)
  }
  for(const s of lados)for(let j=0;j<3;j++)panel(x+s*(.412+.497*j),1.607,.113,.252,.251,0xecce81)
  for(const u of [.017,.956])for(const s of lados)box(u*W+s*.064,3.557,-.116,.029,.775,.034,0x74594a)
}

function puerta1687(g,detalle){
  const {W,box,panel,ring,label}=g
  const a=W*.606
  tejado(g,detalle,{metal:1,d:.535,alto:.816})
  if(!detalle){
    zocalo(g,1.053,0xc78e81,'cemento')
    panel(W*.124,2.083,.039,1.682,1.536,rosa)
    box(W*.293,2.089,.071,.065,4.184,.081,0x737774)
  }
  vano(g,detalle,a,2.096,2.528,0x68473b,'porton',0x744836)
  ventana(g,detalle,W*.124,2.062,1.288,1.197,0xc4b7a6,'cortina',.089,3)
  if(!detalle)return
  for(const u of [.251,.313,.405])cajaLuz(g,W*u,1.991)
  ring(a,2.963,.093,0,0,.133,hierro)
  label('1687',a,2.965,.117,.215,.075,ocre)
}

export const casasFernandez={sastreFernandez,restauranteEB,solarRestaurante,imprentaModerna,casasDesconchadas,solarChapaRoja,puerta1687}
