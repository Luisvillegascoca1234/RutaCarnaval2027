import { losasOchava } from './losasOchava'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { lajas } from './rodriguezPiezas'
import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { zocalo, garabato, vano } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const pino=0x885639, nogal=0x694335, ladrillo=0xc28768, piedra=0x9e8876
const azul=0x3777a8, gris=0xada89c, coral=0x9d413c, sillar=0xb69d8c, crema=0xe8dcc5

// Galerías de la escalera entre los dos cuerpos de ladrillo visto.
// Las fajas azules giran por los testeros sobre el garaje y la tijera.
function terrazasAniles(g,detalle){
  const {W,H,panel,box}=g, altura=3.167, base=3.249
  if(!detalle){
    g.mosaico(W/2,base/2,.017,W,base,cal,'baldosa',3.142,3.161)
    g.mosaico(W/2,(H+base)/2,.01,W,H-base,ladrillo,'ladrillo',2.1,1.375)
    box(W/2,H-.099,.341,W+.051,.169,.879,gris)
  }
  for(const s of lados){
    const x=W*(.5+s*.303),b=W*.393
    if(!detalle){
      box(x,(H+base)/2,.459,b,H-base,.941,ladrillo)
      g.mosaico(x,(H+base)/2,.939,b,H-base,ladrillo,'ladrillo',2.184,1.796)
      box(x,3.649,.493,b+.031,1.068,1.054,azul)
      for(const y of [6.41,9.47,H-.232])box(x,y,.954,b,.139,.071,0x9f8a7b)
      box(x,H-.128,.474,b+.148,.209,1.155,gris)
    }
    for(let j=0;j<3;j++){
      const y=5.184+j*altura
      ventana(g,detalle,x,y,b*.767,1.852,cal,'oficina',.964,6)
      if(detalle){
        for(const u of lados)panel(x+u*b*.342,y,1.06,.047,1.818,cal)
        panel(x,y+.663,1.071,b*.781,.047,cal)
      }
    }
  }
  for(let i=0;i<3;i++){
    const y=base+altura*i
    if(!detalle){
      panel(.5*W,y+1.551,.038,.216*W,3.009,0x534239)
      panel(.5*W,y+1.459,.047,.144*W,2.608,0x866958,'cristal')
      box(.5*W,y+.019,.428,.222*W,.163,.881,0x897965)
      if(i){
        box(.5*W,y+.519,.779,.219*W,.934,.167,ladrillo)
        g.mosaico(.5*W,y+.53,.881,W*.218,.96,ladrillo,'ladrillo',2.193,1.268)
      }
    }else{
      for(const f of [.399,.601])box(f*W,y+1.451,.731,.11,2.935,.367,0xa98069)
      if(i)box(.5*W,y+1.061,.799,W*.217,.061,.248,gris)
    }
  }
  const x=.201*W
  vano(g,detalle,x,W*.245,2.728,cal,'porton',cal,.051)
  vano(g,detalle,.51*W,1.149,2.666,cal,'madera',0xded9ce,.052)
  vano(g,detalle,.781*W,W*.235,2.776,gris,'cristal',0x5d594a,.05)
  if(!detalle){
    panel(x,1.514,.075,W*.244,2.704,0xeeeae3)
    panel(.51*W,1.506,.076,1.114,2.621,0xe1ded6)
  }else{
    panel(x,2.632,.184,W*.243,.406,0x395771)
    for(let i=-9;i<=9;i++)box(x+W*.0125*i,2.654,.198,.022,.464,.029,cal)
    for(let j=0;j<4;j++)for(let k=0;k<6;k++){
      const a=x+W*(k-2.5)*.039
      g.frame(a,.476+j*.509,.123,.332,.449,0xbfc0b6,.022,.039)
    }
    g.grille(.781*W,1.583,.207,W*.237,2.783,.213,cal)
    for(let j=-6;j<=6;j++)box((.781+.0187*j)*W,1.589,.193,.023,2.736,.034,cal)
    for(let j=0;j<3;j++)panel(.51*W,.74+j*.649,.102,1.021,.031,gris)
    garabato(g,.553*W,.618*W,1.831,0x6f6f65,.046)
  }
}

function rosadaLaPaz(g,detalle){
  const {W,H,box,panel,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0xece3d6,'estuco',3.221,3.541)
    zocalo(g,.493,0x908378)
    panel(W*.816,H/2+.101,.033,W*.297,H-.692,0xb67569,'estuco')
    box(W*.33,3.372,.272,W*.669,.177,.576,gris)
    box(W*.33,3.491,.273,W*.69,.089,.649,crema)
    g.band(H-.134,.163,.299,gris)
  }else{
    for(let i=0;i<36;i++)panel(W*(.676+.286*r()),H-.414-r()*.69,.048,.048+r()*.326,.043+r()*.079,crema)
    for(const f of [.062,.575])cajaLuz(g,W*f,1.406,.049)
  }
  for(const f of [.105,.545])puertaVieja(g,detalle,W*f,1.032,2.775,nogal,.063)
  for(const f of [.315,.832]){
    ventana(g,detalle,W*f,2.068,1.726,1.597,nogal,'cortina',.081,3)
    if(detalle){
      rejas(g,W*f,2.074,.224,1.763,1.591,hierro)
      for(const s of lados)g.line(W*f+s*.779,1.321,W*f-s*.611,2.841,.22,.032,hierro)
    }
  }
  for(const [f,b] of [[.062,.912],[.29,1.753],[.526,1.021],[.823,1.646]])
    ventana(g,detalle,W*f,4.543,b,1.296,nogal,'visillo',.084,b>1.6?3:2)
}

// Pared baja en la esquina nordeste. El único ventanuco en La Paz
// queda entre los grafitos azules y el borde de la puerta de la ochava.
function muroDelVentanuco(g,detalle){
  const {W,H,p,box,panel,r}=g, frente=p.calle==='HERRERA'
  const {losa}=losasOchava(g,p.ochava||frente,p.ochava||!frente,.429)
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,0xb8ad98,'estuco',3.271,3.238)
    zocalo(g,.653,0x8f8479,'piedra',.029)
    losa(H,.216,.174,0x98886e,0)
    losa(H-.154,.155,.071,piedra,0)
    losa(.839,.094,.082,0x938676,0)
  }else{
    for(let i=0;i<Math.floor(W*1.852);i++){
      const x=.061+r()*(W-.12),h=.142+r()*.641
      g.quad([x-.167,H-.164,.034],[x+.092,H-.171,.034],[x+.028,H-h,.034],[x-.031,H-h*.912,.034],0xa99980)
    }
  }
  if(p.ochava){
    puertaVieja(g,detalle,W/2,1.137,2.663,0x853831,.082,4)
    return
  }
  const x=W*(frente?.619:.64)
  ventana(g,detalle,x,1.984,1.237,.871,nogal,'cortina',.071,2)
  if(detalle){
    for(let j=-2;j<=2;j++)box(x,1.983+.163*j,.181,1.253,.029,.043,0x7a4032)
    garabato(g,.071*W,.531*W,1.434,0x457893,.056)
    garabato(g,.347*W,.931*W,1.097,0x5984a3,.058)
    if(!frente)box(W-.184,2.148,.147,.108,4.246,.104,0x987053)
  }
}

function alerillo(g,detalle,x,y,b){
  const {box}=g
  if(!detalle)box(x,y,.349,b,.084,.964,coral,-.451)
  else{
    const n=Math.round(b/.166)
    for(let j=0;j<n;j++){
      const a=x+b*((j+.5)/n-.5)
      box(a,y+.053,.36,.054,.061,.965,0xb96351,-.451)
      g.ring(a,y-.184,.827,0,0,.083,coral,8)
    }
  }
}

function listelesLaPaz(g,detalle){
  const {W,H,p,panel,box}=g, her=p.calle==='HERRERA', h=p.ochava
  const {losa}=losasOchava(g,h||!her,h||her,.378)
  if(!detalle){
    g.mosaico(W/2,H/2,.018,W,H,0xeae2d5,'estuco',4.293,3.284)
    zocalo(g,.952,0xb99b82,'piedra',.026)
    for(const [y,d,t,c] of [[1.122,.091,.051,coral],[3.288,.073,.044,coral],
      [4.291,.134,.079,coral],[5.79,.094,.059,coral],[H-.047,.18,.098,coral]])
      losa(y,d,t,c,0)
    for(let i=1;i<14;i++)panel(W/2,.237+i*.512,.031,W,.02,0xb8ac9b)
    if(her&&!h){
      const a=.521*W
      box(a/2,H+.361,-.23,a,.743,.51,0xdbd2c1)
      box(a/2,H+.764,-.096,a,.071,.427,coral)
      box(a-.057,H+.372,.087,.132,.811,.137,coral)
    }
  }else if(!h)lajas(g,0,W,.159,.881,.037,[sillar,0x845949,0xac7952,piedra],.514)
  if(h){
    vano(g,detalle,W/2,1.067,2.604,pino,'cristal',0xb59c88,.076)
    if(detalle){
      panel(W*.638,1.523,.134,.526,2.512,nogal,'madera')
      garabato(g,.047*W,.218*W,1.33,0x76898c,.071)
    }
    return
  }
  const ejes=her?[[.175,2.93],[.419,1.361],[.653,2.282],[.884,1.821]]:
    [[.164,2.194],[.368,1.262],[.552,2.446],[.871,1.923]]
  for(const [f,b] of ejes){
    const x=W*f
    if(!detalle)panel(x,5.019,.051,b+.421,1.452,coral)
    ventana(g,detalle,x,5.048,b,1.327,pino,'cortina',.088,b>2?4:3)
  }
  if(her){
    const x=.208*W
    vano(g,detalle,x,W*.331,2.796,nogal,'cochera',0x985a38,.062)
    alerillo(g,detalle,x,3.287,W*.382)
    if(detalle)for(let i=-8;i<=8;i++)box(x+i*.019*W,1.482,.129,.042,2.619,.043,nogal)
  }else{
    const x=.365*W
    puertaVieja(g,detalle,x,1.507,2.711,0xa46c39,.061)
    alerillo(g,detalle,x,3.222,2.211)
    if(!detalle)box(x-.995,1.685,.092,.341,3.107,.169,piedra)
  }
  for(const [f,b] of her?[[.559,2.833],[.843,2.369]]:[[.157,2.411],[.571,2.914],[.881,1.283]]){
    const x=W*f
    ventana(g,detalle,x,2.028,b,1.661,nogal,'visillo',.064,4)
    if(detalle){
      rejas(g,x,2.028,.224,b+.083,1.81,0x603725)
      for(const s of lados)box(x,2.032+s*.818,.254,b+.124,.047,.041,nogal)
    }
  }
  if(detalle&&!her){
    garabato(g,W*.723,W*.816,1.596,0x547562,.052)
    box(.719*W,4.835,.129,.037,5.079,.027,gris)
  }
}

export const cruceHerreraLaPaz={terrazasAniles,rosadaLaPaz,muroDelVentanuco,listelesLaPaz}
