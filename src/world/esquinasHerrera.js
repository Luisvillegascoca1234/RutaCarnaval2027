import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { losasOchava } from './losasOchava'
import { banderaRecogida } from './postigosHerrera'

const nogal=0x593c32, tizne=0x5f4639, grana=0x783d36, tiza=0xe4d9bc
const almagre=0x804e41, vino=0x773b3b, sillar=0xa3835e, burdeos=0x542e30

function postigo(g,x,b,desde,alto,d=.067){
  const y=desde+alto/2
  g.panel(x,y,d,b+.128,alto+.139,0x48342d)
  g.panel(x,y,d+.012,b,alto,0x935a48,'madera')
  g.frame(x,y,d+.071,b,alto,almagre,.055,.089)
  g.box(x,y,d+.047,.049,alto,.044,grana)
  g.box(x,y,d+.076,b,.084,.059,grana)
  g.box(x+.068,y+.163,d+.082,.053,.114,.057,0xab8952)
}

// El zócalo continúa incluso donde el cuerpo alto se interrumpe,
// antes de la obra de ladrillo con sus dos pisos aún sin cerrar.
function esquinaGranate(g,detalle){
  const {W,H,box,p,panel}=g
  const giro=p.ochava,potosi=p.calle==='POTOSÍ'&&!giro
  const baja=p.baja||false
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,p.color,'estuco',2.647,2.581)
    zocalo(g,1.081,grana,'cemento',.029)
    const {losa}=losasOchava(g,!baja&&(giro||potosi),!baja&&!potosi,.33756)
    losa(1.227,.082,.064,almagre,0)
    losa(4.053,.105,.135,0x815345,0)
    losa(H,.41,.095,0x754a3d,0)
    losa(H-.092,.393,.187,0xdbc8ac,0)
    if(baja){
      postigo(g,.223*W,1.117,1.215,1.367)
      box(W*.981,2.186,.108,.128,4.371,.181,0x713c33)
    }else if(giro)postigo(g,.596*W,1.817,.203,2.474)
    else if(potosi)postigo(g,.468*W,1.625,1.213,1.436)
    else for(const f of [.279,.456])postigo(g,W*f,1.245,1.216,1.386)
  }else if(baja){
    garabato(g,.441*W,.585*W,1.22,0x3f3541,.081)
    g.line(.037,3.895,W-.122,3.72,.162,.021,hierro)
  }else if(giro){
    for(const f of [.147,.897])garabato(g,W*f-.302,W*f+.267,1.577,hierro,.078)
    panel(W*.243,1.567,.046,.97,.65,0xe8dbc5,'afiches')
    cajaLuz(g,W*.346,2.378,.082)
  }else if(potosi){
    cajaLuz(g,W*.814,.933,.095)
    garabato(g,.162*W,.683*W,.669,0x28353b,.08)
    g.label('T-90',W*.818,1.676,.049,1.027,.439,0x403b3d)
    const x=W*.891
    g.line(x-.638,H-.245,x,H-.412,.13,.033,hierro)
    g.line(x,H-.412,x-.236,5.905,.13,.026,hierro)
    g.line(x-.236,5.905,x-.092,4.188,.13,.026,hierro)
  }else{
    cajaLuz(g,.183*W,2.041,.088)
    garabato(g,.018*W,.086*W,.99,0xc4b397,.063)
    g.line(.026*W,6.722,.752*W,6.961,.112,.021,hierro)
    box(.741*W,6.916,.127,.078,.315,.227,nogal)
    g.line(.741*W,6.965,W,7.339,.17,.029,hierro)
  }
  if(baja){
    puertaVieja(g,detalle,W*.782,1.51,2.517,grana,.071)
    return
  }
  if(!giro&&!potosi){
    puertaVieja(g,detalle,.123*W,1.265,2.523,grana,.078)
    puertaVieja(g,detalle,.632*W,1.099,2.571,0xa77c4f,.077,2)
    const x=.828*W
    ventana(g,detalle,x,1.927,2.018,1.413,nogal,'cortina',.042,3)
    if(detalle){
      for(let i=0;i<7;i++)panel(x,1.279+i*.219,.127,2.079,.046,grana)
      for(const j of lados)panel(x+j*.613,1.94,.165,.041,1.437,grana)
    }
  }
  const ejes=giro?[[.458,1.856]]:potosi?[[.437,1.697]]:
    [[.113,1.327],[.313,.969],[.467,1.016],[.666,1.353],[.864,1.778]]
  for(const [f,b] of ejes){
    const x=W*f
    ventana(g,detalle,x,5.056,b,1.314,nogal,f===.864?'madera':'cortina',.044,Math.ceil(b/.615))
    if(!detalle)box(x,4.273,.106,b+.34,.137,.292,0x92765f)
  }
}

function desgaste(g){
  const {r,W,H,quad}=g
  for(let i=0;i<W*5.621;i++){
    const u=.091+r()*(W-.192),v=i%3===1?H-.59-r()*1.933:2.704+r()*1.626
    const a=.048+r()*.106,b=.028+r()*.179
    quad([u-a,v,.024],[u-.012,v-.056,.024],[u+a*.523,v+b,.024],[u-.024,v+b*.754,.024],
      i%2?0xe2c997:0xe1d2b1)
  }
}

// Cantería alrededor de los huecos de la planta baja, más ancha en el
// dintel. La carpintería se ve detrás de las rejas de fleje horizontal.
function vanoPiroska(g,detalle,x,b,puerta=false){
  const y0=puerta?.171:.918,h=2.841-y0,y=y0+h/2
  if(!detalle){
    for(const s of lados){
      const a=x+s*(b/2+.17)
      g.box(a,y,.056,.34,h,.134,sillar)
      g.panel(a,y,.131,.336,h,0xc49970,'piedra')
    }
    g.box(x,3.055,.059,b+.676,.431,.146,sillar)
    g.panel(x,3.056,.138,b+.671,.422,0xc59e74,'piedra')
    g.box(x,y0-.047,.169,b+.182,.09,.439,tizne)
    g.panel(x,y,.038,b,h,0x58372e,puerta?'madera':'cristal')
    return
  }
  g.frame(x,y,.153,b-.088,h-.072,nogal,.046,.121)
  if(!puerta){
    for(let i=0;i<10;i++)g.panel(x,y0+.08+i*.196,.179,b,.056,burdeos)
    for(let i=1;i<5;i++)g.panel(x+b*(i/5-.5),y,.19,.041,h,0x806154)
    return
  }
  for(let i=0;i<6;i++){
    const a=x+(i-2.5)*b/6
    g.panel(a,y,.061,b/6-.021,h-.072,0x413235)
    for(let j=0;j<3;j++){
      const c=[0xd6bb54,0x83a2ae,0xd69194,0xc7ba9b][(i+j)%4]
      if(j===0)g.ring(a,.679,.083,0,0,.071,c,7)
      else g.panel(a,1.187+j*.589,.079,b/7,.437,c,'afiches')
    }
    g.box(a-b/12,y,.127,.029,h,.035,hierro)
  }
}

function cartelPiroska(g,x){
  const oro=0xffda64
  g.box(x,3.562,.104,2.109,.551,.163,0x893d48)
  g.panel(x,3.549,.198,2.034,.488,0x742c49)
  g.label('EVENTOS',x+.18,3.652,.218,1.526,.191,oro)
  g.label('PIROSKA PARTY PRICHESS',x+.173,3.438,.216,1.572,.106,oro)
  for(const s of lados)g.line(x-.821,3.752,x-.821+.166*s,3.358,.215,.029,0xe0838b)
  g.ring(x-.821,3.47,.224,0,0,.068,oro,9)
}

function piroskaHerrera(g,detalle){
  const {W,H,p,box,panel}=g
  const giro=p.ochava,potosi=p.calle==='POTOSÍ'&&!giro
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,p.color,'estuco',2.813,3.492)
    zocalo(g,.719,0xb29571,'piedra',.018)
    const {losa}=losasOchava(g,!potosi,giro||potosi,.49465)
    losa(.932,.086,.114,vino,0)
    losa(4.082,.082,.063,0xbc935f,0)
    losa(H,.478,.121,0x6c4432,0)
    losa(H-.119,.443,.182,tiza,0)
    losa(H-.297,.278,.116,cal,0)
    if(!giro&&!potosi)box(.135,H/2,.113,.115,H,.161,0x875337)
  }else desgaste(g)
  const altos=giro?[[.501,2.261]]:potosi?[[.168,1.78],[.491,1.997],[.815,2.138]]:
    [[.118,1.795],[.299,2.221],[.502,2.18],[.715,2.308],[.904,2.17]]
  for(const [f,b] of altos){
    const x=W*f
    ventana(g,detalle,x,5.937,b,1.543,nogal,f===.904?'cristal':'cortina',.044,b>2.11?5:4)
    if(!detalle){
      g.frame(x,5.937,.139,b+.163,1.691,tiza,.078,.11)
      box(x,5.022,.123,b+.38,.097,.316,cal)
    }
  }
  if(giro){
    vanoPiroska(g,detalle,W/2,1.528,true)
    if(detalle){
      banderaRecogida(g,.495*W,6.924,.083,2.785)
      cartelPiroska(g,W/2)
      garabato(g,.859*W,W-.054,1.217,hierro,.054)
    }
  }else if(potosi){
    puertaVieja(g,detalle,.112*W,1.157,2.734,nogal,.069)
    if(!detalle)g.frame(W*.112,1.526,.149,1.294,2.752,sillar,.196,.126)
    for(const f of [.417,.799])vanoPiroska(g,detalle,f*W,W*.264)
  }else{
    for(const [f,b] of [[.265,2.527],[.524,2.076]])vanoPiroska(g,detalle,f*W,b)
    const x=.875*W
    vano(g,detalle,x,2.817,2.734,nogal,'cochera',0x985e41,.048)
    if(!detalle)g.frame(x,1.543,.186,2.997,2.814,sillar,.219,.181)
    else{
      for(let i=-1;i<3;i++)for(let j=0;j<5;j++){
        const a=x+(i-.5)*.689,y=.498+j*.514
        g.frame(a,y,.201,.529,.363,nogal,.043,.064)
        panel(a,y,.19,.51,.334,0x81563b,'madera')
      }
      garabato(g,.033*W,.158*W,1.398,0x904236,.061)
      garabato(g,.641*W,.748*W,1.074,0x53604d,.047)
      g.label('P.M.V.',.685*W,1.844,.042,.873,.285,tizne)
      panel(.056*W,2.852,.048,.177,.192,0x30456b)
    }
  }
}

export const esquinasHerrera={esquinaGranate,piroskaHerrera}
