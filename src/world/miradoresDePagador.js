import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { lajas, saliente } from './rodriguezPiezas'

const hueso=0xece5d7, tinto=0x924a48, teja=0xa8563b, rosa=0xb97579
const gris=0x817665, azulejo=0x8e9789

// El lado de Sargento Flores quiebra en ángulo agudo sobre Pagador.
// La viga del primer piso y el color malva siguen a uno y otro lado.
function ladrilloMalva(g,detalle){
  const {W,H,box,p,panel}=g
  const giro=p.calle==='SARGENTO FLORES'
  if(!detalle){
    g.band(.441,.616,.079,0x866660)
    g.band(3.257,.219,.598,0x958776)
    box(W/2,(H+3.357)/2,.237,W,H-3.357,.486,0xba7052)
    g.mosaico(W/2,(H+3.346)/2,.497,W,H-3.346,0xd89b81,'ladrillo',2.21,1.352)
    for(const f of [.023,.349,.679,.977])box(W*f,3.007,.219,.244,.317,.467,0x97816d)
    if(!giro)g.band(6.368,.171,.528,0x958577)
  }
  for(const [k,b] of (giro?[[.138,.163],[.482,.161],[.842,.173]]:[[.191,.271],[.749,.267]])){
    ventana(g,detalle,W*k,4.967,b*W,1.433,0x604132,'cortina',.543,Math.round(b*W/.661))
  }
  if(giro){
    puertaVieja(g,detalle,W*.298,1.033,2.661,0x834326)
    puertaVieja(g,detalle,W*.558,1.264,2.689,0x87432e)
    ventana(g,detalle,.823*W,1.976,W*.119,1.547,hueso,'visillo')
    vano(g,detalle,W*.103,.093*W,2.672,nogal,'madera',0xb96c41)
  }else{
    puertaVieja(g,detalle,W*.115,1.333,2.616,0x793e2d)
    ventana(g,detalle,.738*W,1.912,W*.194,1.582,cal,'visillo')
    if(detalle)rejas(g,.738*W,1.939,.163,W*.191,1.621,nogal)
  }
  if(detalle){
    for(let j=0;j<18;j++)panel(W-.036,3.398+.177*j,.505,.073,.091,0x664636)
    if(giro){
      rejas(g,W*.823,1.954,.171,W*.116,1.519,nogal)
      cajaLuz(g,W*.034,1.313)
      panel(W*.184,1.302,.104,.573,.76,cal,'afiches')
      saliente(g,W*.032,3.277,.897,.681,0x8a433b,f=>{
        f.frame(f.W/2,3.277,.009,f.W-.054,.623,0xcdb688,.031,.054)
        f.label('TIENDA',f.W/2,3.369,.023,.743,.135,cal)
        for(const y of [3.245,3.199,3.153])f.panel(f.W/2,y,.021,.444,.016,0xe4c09b)
      })
    }
  }
}

function paredSillaresPagador(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0xe6b5a4,'ladrillo',2.349,1.413)
    g.mosaico(W/2,1.941,.038,W,3.739,0xc5c5b8,'piedra',2.618,1.154)
    g.band(H-.077,.131,.263,gris)
    for(let i=0;i<12;i++){
      const y=3.779+.092*Math.sin(1.386*i)
      panel(W*(i+.5)/12,y,.049,W/12,.235,0xbfbdb2,'cemento')
    }
    box(.137*W,4.084,.019,.272*W,.803,.108,0xb4977c)
  }
  for(const f of [.144,.766]){
    const x=f*W
    ventana(g,detalle,x,1.636,W*.124,1.125,0x785e4a,'cortina',.078,4)
    if(detalle){
      for(let i=0;i<8;i++)panel(x,1.112+i*.149,.208,W*.126,.031,0x50372e)
      for(const s of lados)panel(x+W*.041*s,1.673,.201,.037,1.174,0x513d2f)
    }
  }
  vano(g,detalle,W*.447,.993,2.436,gris,'madera',0xbc936a,.091)
  if(detalle)for(let i=0;i<43;i++){
    const x=g.r()*W,y=3.897+.489*g.r()
    panel(x,y,.093,.041+.141*g.r(),.057,i%3?0xc0b09f:0x966449)
  }
}

function lajitasFlores(g,detalle){
  const {W,H,panel,box}=g
  const tonos=[0xb7a47f,0xc6b28e,0xa39f8d,0x9b9683,0xb4a68b,0x958165]
  if(!detalle){
    box(.5*W,(H+3.24)/2,.347,W,H-3.24,.738,0xefe9db)
    g.band(3.227,.183,.794,rosa)
    box(.502*W,H-.772,.731,W,1.439,.136,rosa)
    for(const k of [.151,.326,.491,.758,.926])box(k*W,H-.801,.812,.053,1.381,.049,hueso)
    for(const c of [.311,.753])box(c*W,4.311,.822,W*.294,.283,.239,0xbc977f)
    panel(.348*W,1.693,.036,.222*W,3.074,0x857363,'piedra')
  }
  for(const [f,w,y,h] of [[.086,.146,5.376,1.834],[.568,.122,5.612,4.631],[.934,.119,5.382,1.836]]){
    if(!detalle)panel(f*W,y,.856,w*W,h,0x7e7465,'piedra')
    else lajas(g,W*(f-w/2),W*(f+w/2),y-h/2,h,.874,tonos,.381)
  }
  for(const k of [.323,.765])ventana(g,detalle,W*k,5.404,W*.288,1.711,cal,'visillo',.774,5)
  ventana(g,detalle,W*.206,1.913,W*.225,1.752,cal,'visillo',.084,4)
  puertaVieja(g,detalle,.406*W,W*.116,2.73,0xedece6,.093)
  vano(g,detalle,.742*W,W*.412,2.877,hueso,'metal',0xf2f3ec)
  if(detalle){
    rejas(g,.204*W,1.918,.206,.21*W,1.737,cal)
    for(let i=0;i<12;i++)panel(W*(.552+.035*i),1.54,.145,.017,2.691,0xc3bfb6)
  }
}

function tirasTurquesa(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    zocalo(g,.804,0x9f9587)
    g.band(H-.103,.21,.413,gris)
    for(const f of [.044,.441,.521,.968])box(f*W,H-1.927,.123,.185,3.452,.258,0x308981)
  }
  for(const f of [.239,.748])ventana(g,detalle,W*f,5.132,W*.342,1.773,0x846043,'cortina',.047,4)
  ventana(g,detalle,W*.764,1.903,W*.292,1.485,0x725740,'visillo')
  vano(g,detalle,W*.423,.943,2.667,nogal,'madera',0x836137)
  vano(g,detalle,W*.166,W*.307,2.717,gris,'metal',0x906853)
  if(detalle)rejas(g,.764*W,1.913,.156,W*.29,1.464,hierro)
}

function miradorEnPunta(g,detalle,x,b) {
  const {box,panel,H}=g
  if(!detalle){
    box(x,4.894,.298,b,3.651,.609,rosa)
    for(const k of [-.484,-.277,.277,.484])box(x+b*k,5.171,.661,.161,H-3.127,.264,hueso)
    for(const s of lados){
      const a=x+s*b*.309
      g.line(a,H-.123,x,H+.223,.838,.179,hueso)
      g.line(a,H+.029,x,H+.367,.844,.106,teja)
      g.quad([x,H+.279,.599],[a,H-.03,.599],[x,H-.039,.599],[x,H-.039,.599],0xb98246)
    }
  }
  for(const s of lados){
    const u=x+b*s*.281
    const f=s<0?g.plano(u,.646,x,1.043):g.plano(x,1.043,u,.646)
    if(!detalle){
      f.panel(f.W/2,4.904,0,f.W,3.615,tinto)
      for(const y of [3.167,4.144,6.368])f.band(y,.167,.111,hueso)
      f.quad([0,3.073,0],[f.W,3.073,0],[f.W,3.073,-.481],[0,3.073,-.481],hueso)
    }
    ventana(f,detalle,f.W/2,5.241,f.W-.096,1.913,0x78604e,'visillo',.062,2)
    ventana(g,detalle,x+s*b*.383,5.239,b*.105,1.943,hueso,'cortina',.657,1)
    if(detalle)panel(x+s*b*.379,4.203,.777,.844,.042,cal)
  }
}

function miradoresGemelos(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    g.band(.489,.775,.058,0xb5756c)
    g.band(H-.057,.136,.312,teja)
    for(const k of [.399,.502,.599])box(k*W,5.561,.094,.082,H-4.068,.209,0xe5d7ba)
    for(const k of [.153,.847,.692]){
      const x=k*W
      box(x,4.966,.282,.157*W,3.681,.553,0xb58448)
    }
  }
  miradorEnPunta(g,detalle,.248*W,W*.294)
  miradorEnPunta(g,detalle,.776*W,W*.313)
  for(const k of [.342,.689]){
    if(!detalle)box(k*W,1.456,.061,W*.099,2.629,.138,0xceb78f)
    else for(const s of lados)for(let j=0;j<3;j++)g.frame(k*W+s*W*.024, .589+.859*j,.156,W*.043,.733,0xe7d2ad,.027,.056)
  }
  vano(g,detalle,W*.103,.188*W,2.844,0x482d2b,'metal',0x4d2d2a)
  for(const k of [.239,.438,.508,.563,.797,.922]){
    const x=W*k
    ventana(g,detalle,x,1.836,W*.041,1.472,hueso,'visillo',.044,2)
    if(detalle)rejas(g,x,1.816,.177,W*.042,1.496,hueso)
  }
  for(const f of [.46,.548])ventana(g,detalle,W*f,5.013,.044*W,1.097,gris,'oficina')
  if(detalle){
    for(let j=0;j<24;j++)panel(W*(.447+g.r()*.083),3.225+g.r()*.674,.048,.082+.105*g.r(),.054,0x958763)
    cajaLuz(g,.302*W,1.643)
  }
}

function miradoresCurvosFlores(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.band(H-.074,.181,.887,teja)
    g.band(3.218,.228,.781,hueso)
    g.band(3.74,.878,.647,0x617473)
    g.mosaico(W/2,3.729,.661,W,.819,0xb3bbac,'baldosa',1.174,1.711)
    for(const f of [.022,.359,.724,.979])g.round(W*f,.161,3.228,.281,.16,tinto)
    box(.524*W,.42,.083,W*.391,.649,.16,0x9d594b)
  }
  for(const c of [.287,.794]){
    for(let j=0;j<6;j++){
      const a=i=>W*c+W*.118*Math.sin((i/6-.5)*Math.PI)
      const d=i=>.277+.698*Math.cos((i/6-.5)*Math.PI)
      const f=g.plano(a(j),d(j),a(j+1),d(j+1))
      if(!detalle){
        f.panel(f.W/2,4.876,.029,f.W,3.561,hueso)
        f.panel(f.W/2,3.76,.076,f.W,.822,azulejo,'baldosa')
        f.band(4.182,.072,.169,tinto)
        f.band(3.143,.138,.119,hueso)
        f.band(6.617,.23,.204,0xd5bb97)
      }
      if(j<2||j>3)ventana(f,detalle,f.W/2,5.3,Math.max(.09,f.W-.039),1.981,0x8c826d,'verde',.086,1)
    }
  }
  for(const k of [.079,.431,.493,.557,.621,.947])ventana(g,detalle,W*k,5.132,W*.038,1.728,nogal,'visillo',.087,1)
  vano(g,detalle,.169*W,W*.275,2.879,0xcb9868,'metal',0xe1c494,.067)
  puertaVieja(g,detalle,.426*W,1.411,2.728,nogal)
  ventana(g,detalle,.779*W,1.851,W*.355,2.406,hueso,'visillo',.123,5)
  if(detalle){
    const n=Math.round(W*.624/.157)
    for(let i=0;i<n;i++){
      const x=W*(.351+i*.631/n)
      panel(x,1.449,.516,.035,2.635,tinto)
      g.line(x,2.752,x+.061,2.855,.516,.025,tinto)
    }
    for(const y of [.284,2.454])box(.669*W,y,.518,.641*W,.057,.065,tinto)
  }
}

export const miradoresDePagador={
  ladrilloMalva,paredSillaresPagador,lajitasFlores,tirasTurquesa,miradoresGemelos,miradoresCurvosFlores
}
