import { cubiertaOchava } from './cubiertaOchava'
import { lados } from './potosiNorteCasas'

const cal=0xe9dfc6,azul=0x8f9d99, verdin=0x677e7d, ocre=0xcdad75
const metal=0x593833
function desconchado(g,x,y,b,h){
  const {panel,r,quad}=g
  panel(x,y,.12,b,h,azul)
  const n=Math.floor(b/.127)
  for(let i=0;i<n;i++){
    const u=x+b*((i+.5)/n-.5),z=.128+r()*.012
    panel(u,y,z,b/n-.014,h,i%3?0x819296:0x879997)
    const a=y-h/2+.067+r()*(h-.134)
    quad([u-.023,a-.056,z+.004],[u+.044,a-.038,z+.004],[u+.038,a+.074,z+.004],
      [u-.036,a+.021,z+.004],i%2?0x6d766e:0x997055)
  }
  for(const t of [-.452,.011,.472])g.box(x,y+h*t,.15,b+.027,.074,.051,verdin)
}

function hojas(g,detalle,x,b,puerta){
  const {panel,frame}=g
  const pie=puerta ? .266:1.257,altura=3.123-pie
  if(!detalle){
    panel(x,(pie+3.124)/2,.063,b,altura,0x83908c)
    panel(x,2.918,.093,b,.433,0x5a5344,'cortina')
    return
  }
  frame(x,pie+altura/2,.123,b,altura,cal,.07,.139)
  for(let i=0;i<6;i++)panel(x+b*(i/5-.5),2.917,.152,.027,.384,verdin)
  desconchado(g,x,(pie+2.73)/2,b,2.73-pie)
  if(puerta)g.box(x,.231,.196,b+.116,.161,.361,0x8f8981)
}

function reparaciones(g,detalle){
  const {W,panel,box,label}=g,x=W/2
  if(!detalle){
    panel(x,1.752,.083,1.623,2.877,0x291f1c)
    panel(x,2.966,.108,1.636,.471,0x605949,'cortina')
    panel(x-.669,1.574,.137,.271,2.391,0x627779)
    box(x,.239,.206,1.731,.193,.414,0x948674)
    box(x,.398,.098,1.721,.146,.216,0x857660)
    return
  }
  g.frame(x,1.757,.142,1.644,2.895,cal,.071,.144)
  for(const t of [-1,1])panel(x+.751*t,1.831,.173,.083,2.657,verdin)
  panel(x,2.706,.161,1.568,.088,verdin)
  for(let i=0;i<9;i++)panel(x-.74+.183*i,2.933,.173,.017,.396,verdin)
  panel(x+.414,1.623,.12,.535,1.54,0x756052,'zapatos')
  for(let j=0;j<3;j++)panel(x-.067,1.16+j*.384,.128,.393,.296,0x383536,'zapatos')
  panel(x,2.981,.202,.917,.461,0x76513c)
  panel(x,2.981,.207,.893,.419,0xe8c082)
  for(const [i,c] of Array.from('ZAPATERÍA').entries()){
    const t=(i-4)*.236
    label(c,x+.438*Math.sin(t),2.999+.152*Math.cos(t),.226,.077,.097,0x604632,0,-t*.405)
  }
  label('REPARACIONES',x,2.914,.224,.661,.065,0x594634)
  label('DE CALZADOS EN GENERAL',x,2.82,.222,.824,.045,0x594634)
  panel(x,2.598,.18,.335,.279,azul)
  g.line(x-.108,2.646,x+.032,2.568,.202,.077,ocre)
  g.line(x-.042,2.569,x+.114,2.561,.204,.046,ocre)
  g.ring(x,3.462,.098,.113,.068,.021,ocre)
  panel(x,3.462,.087,.209,.124,0x484336)
  label('593',x,3.462,.108,.162,.073,0xecc26c)
  box(W-.239,2.794,.229,.037,.059,.447,metal)
  box(W-.239,2.683,.379,.096,.164,.084,ocre)
}

function zapateriaLeon(g,detalle){
  const {W,H,p,box,panel}=g
  const leon=p.calle==='LEÓN'
  cubiertaOchava(g,detalle,p.ochava||!leon,p.ochava||leon,0x98694e,0x97513b,{alto:1.142,d:.443,fascia:0x864434})
  if(!detalle){
    g.mosaico(W/2,H/2,.01,W,H,0xcc9c89,'estuco',2.983,3.361)
    g.mosaico(W/2,.674,.033,W,1.083,0xc6af86,'baldosa',2.855,2.409)
    g.band(1.185,.072,.076,0xc2a585)
    g.band(3.781,.073,.126,cal)
    g.band(H-.267,.253,.236,cal)
  }
  if(p.ochava)reparaciones(g,detalle)
  else if(leon){
    for(const [f,puerta] of [[.116,true],[.284,false],[.529,true],[.768,false]])
      hojas(g,detalle,W*f,puerta?1.167:1.246,puerta)
    if(detalle)panel(W*.354,2.387,.055,.856,1.073,0xd7ccb3)
  }else for(const f of [.204,.866])hojas(g,detalle,W*f,1.178,f>.5)
  if(!detalle||p.ochava)return
  for(const f of leon?[.198,.621,.981]:[.027,.986]){
    const x=W*f
    g.round(x,1.019,3.824,.128,.058,0x9f472e)
    box(x,4.124,.289,.092,.093,.79,0xa3492c,-.947)
    for(const j of lados)box(x,2.419+j,.125,.149,.022,.143,metal)
  }
  for(let j=0;j<W*2;j++){
    const u=.171+g.r()*(W-.342)
    panel(u,.39+g.r()*.58,.05,.083,.041+g.r()*.153,j%4?0x9a7d63:0xd2b380)
  }
}

export const tallerDeZapatos={zapateriaLeon}
