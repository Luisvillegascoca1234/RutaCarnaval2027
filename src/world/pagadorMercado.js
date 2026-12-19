import { vano, lados, cal, hierro } from './potosiNorteCasas'

const rojo=0xb84449,azul=0x3e648d,verde=0x528454,oro=0xeac455
const fruteria=[0xa73f29,0xd98233,0xe8b947,0xb84939,0xc9aa47,0x7e9e41]
const feria=[0x3c7d6f,0x956748,0xcf456d,0x739dbc,0xcd663a,0x66548b,0xeac948]

function cortinaje(g,x,b,c,caida,vuelo){
  const {quad}=g
  let last
  for(let i=0;i<=7;i++){
    const f=i/7,dx=(f-.5)*b,y=Math.sin(f*Math.PI),d=vuelo+.035*Math.sin(i*1.9)
    const a=[x+dx,2.997,.097],p=[x+dx,2.537-y*.129,d]
    const q=[x+dx*.949,caida-.223*y+.039*Math.sin(5*f),d+.105-.073*y]
    if(last){
      const [l,m,n]=last
      quad(l,a,p,m,c)
      quad(m,p,q,n,c)
      quad([n[0],n[1]-.036,n[2]],n,q,[q[0],q[1]-.036,q[2]],0xb59981)
    }
    last=[a,p,q]
  }
}

function mostrador(g,detalle,x,b,tipo,i){
  const {box,panel,ring}=g
  const fruta=tipo==='fruta',ropa=tipo==='ropa',juguetes=tipo==='juguetes'
  const objetos=fruta?fruteria:feria
  if(!detalle){
    const fondo=fruta?'frutas':ropa?'ropa':juguetes?'celulares':'abarrotes'
    panel(x,1.358,.094,b-.178,2.366,0xddddcf,fondo)
    box(x,.452,.466,b*.886,.688,.714,juguetes?azul:0x936248)
    panel(x,.457,.837,b*.841,.597,cal,fruta?'frutas':ropa?'telas':'abarrotes')
    box(x,.837,.471,b*.922,.087,.835,0x81543a)
    return
  }
  for(let j=0;j<3;j++){
    const a=x+(j-1)*b*.288
    box(a,.318,.987,b*.272,.378,.537,0xa27352)
    panel(a,.321,1.263,b*.253,.341,cal,fruta?'frutas':'lona')
    if(ropa||tipo==='bazar'){
      const c=objetos[(i*2+j)%7]
      box(a,1.937,.279,.394,.763,.187,c)
      for(const s of lados)box(a+.239*s,2.148,.28,.113,.281,.174,c)
      box(a,2.285,.279,.143,.103,.184,0x634531)
      box(a,.966,.467,.582,.187,.437,objetos[(i*3+j+1)%7])
    }else for(let k=0;k<5;k++){
      const c=objetos[(i*2+j*3+k)%objetos.length],u=a+(k-2)*.117
      box(u,.601+k%2*.038,1.037,.133,.169,.235,c,.19*(k%3))
      box(u,.967+k%3*.047,.621,.146,.194,.297,c,.13*(j%3))
      if(juguetes)ring(u,1.199+(j%2)*.27,.746,0,0,.102,c,8)
    }
  }
}

export function puestosCampero(g,detalle){
  const {W,H,box,panel,p,quad,label}=g
  const rubro=p.rubros,b=W/rubro.length
  for(const [i,tipo] of rubro.entries()){
    const x=(i+.5)*b,izq=b*i
    const paso=tipo==='paso'
    if(!detalle){
      panel(x,H*.5,.027,b-.047,H-.089,0xe9e3d7,'cortinaMetal')
      box(izq+.049,1.769,.109,.099,3.449,.256,0xd6c8b4)
      box(izq+.046,3.927,-.644,.051,.855,.048,0xded9cd)
      if(i%2===1)box(izq,4.016,-.647,b*2+.049,.037,.066,0xe2ded7)
    }
    if(paso){
      if(!detalle){
        panel(x,1.678,.079,b-.146,3.292,0x302924)
        panel(x,1.358,.088,b*.727,2.178,0x8f7c69,'malla')
        quad([izq+.074,.083,.16],[x-b*.283,.642,.114],[x+b*.283,.642,.114],[izq+b-.074,.083,.16],0x998472)
        for(const s of lados)panel(x+s*b*.374,1.402,.146,b*.179,2.263,cal,'telas')
        box(x,3.258,.186,b-.102,.356,.303,p.lonas==='azules'?verde:0x88503a)
      }else{
        for(let j=0;j<3;j++)panel(x,2.712+j*.093,.135,b-.143,.027,0xc2b8a2)
        label('MERCADO CAMPERO',x,3.261,.349,b*.864,.173,cal)
      }
      continue
    }
    if(tipo==='cerrado'){
      if(detalle)panel(x,.384,.043,b-.165,.047,0x918473)
      continue
    }
    mostrador(g,detalle,x,b,tipo,i)
    const blanco=p.lonas==='blancas',azules=p.lonas==='azules'
    if(azules)continue
    const c=blanco?(i===4?azul:i===5?rojo:cal):i%2?0xd45c65:0xbf5058
    const d=blanco?1.033:1.171,caida=tipo==='comida'||i===5?2.451:blanco?1.551:1.145
    if(!detalle)cortinaje(g,x,b-.078,c,caida,d)
    else {
      box(x,2.534,d-.011,b-.057,.042,.039,hierro)
      for(const s of lados)box(x+s*b*.455,1.346,d-.128,.034,2.544,.032,0x624f47)
    }
  }
}

export function baseGalaxia(g,detalle){
  const {W,box,panel,label}=g
  const marino=0x213e4c
  if(!detalle){
    panel(W*.318,1.799,.286,W*.117,3.481,marino,'azulejos')
    panel(W*.126,3.134,.19,W*.221,.653,cal)
    panel(W*.468,2.995,.193,W*.165,.637,0x7f3f42)
    panel(W*.729,3.069,.177,W*.127,.519,cal)
    box(W*.893,3.118,.179,W*.211,.854,.33,0xbb2d2e)
    box(W*.329,1.021,.499,.908,1.746,.361,0xd4d5cf)
    panel(W*.329,1.016,.69,.826,1.647,0x332f33)
  }else{
    label('FAMILY',W*.468,3.151,.209,W*.127,.209,cal)
    label('FASHION',W*.468,2.873,.209,W*.142,.228,cal)
    label('ZERMAT',W*.729,3.111,.194,W*.109,.229,rojo)
    label('MANACO',W*.893,3.132,.367,W*.174,.412,cal)
    panel(W*.745,1.885,.198,.874,1.483,cal,'afiches')
    for(let j=0;j<4;j++)for(let i=0;i<2;i++){
      const a=W*.329+(i-.5)*.387,y=.415+j*.391,c=feria[(j*3+i)%7]
      g.ring(a,y,.699,0,0,.153,c,9)
      box(a,y-.103,.729,.289,.057,.096,c)
    }
    for(const s of lados){
      const x=W*.127+s*.491
      panel(x,1.511,.225,.041,2.608,marino)
      box(x+s*.424,1.377,.272,.033,.488,.055,0xcc994a)
      g.ring(x,2.004,.212,.247,.246,.026,0xb78f62)
    }
    for(const f of [.643,.781])panel(W*f,1.447,.248,.526,2.117,cal,'ropa')
  }
  for(const [f,b,m] of [[.127,.219,'espejo'],[.465,.155,'ropa'],[.608,.104,'malla'],[.893,.19,'zapatos']])
    vano(g,detalle,W*f,W*b,2.563,marino,m)
}
