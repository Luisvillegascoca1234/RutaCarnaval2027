import { ventana } from './carpinteria'
import { garabato, lados, zocalo } from './potosiNorteCasas'

const bronce=0x875540, cal=0xe8e0cf, moldura=0xcebfaa, nogal=0x744532
const granate=0x84382f, hierro=0x43342d, reja=0x774231, patina=0x918170

function arco(g,detalle,x,r,j){
  const {box,panel,frame}=g
  const base=2.899, h=j===1?2.531:2.719, y=base-h/2, c=[0x743532,granate,nogal][j]
  if(!detalle){
    panel(x,y,.035,r*2+.079,h+.097,hierro)
    panel(x,y,.056,r*2-.107,h,c,'madera')
    g.arch(x,base,.268,r,r*.878,.239,cal,0x51413c,21,.212)
    for(const s of lados){
      const a=x+s*(r+.119)
      box(a,1.478,.151,.238,2.861,.319,moldura)
      box(a,1.483,.292,.204,2.714,.078,cal)
      for(let k=0;k<3;k++)box(a,base-.143+k*.066,.185,.273+k*.047,.047,.363+k*.042,cal)
    }
    box(x,base-h-.046,.142,2*r+.036,.112,.381,patina)
    if(j===1)box(x,.204,.176,r*2,.148,.438,0xbba88c)
    return
  }
  // Ocho juntas radiales y clave ligeramente saliente.
  const p=(i,d)=>[x+(r+d)*Math.cos(Math.PI*i/9),base+(r*.878+d)*Math.sin(Math.PI*i/9)]
  for(let i=1;i<9;i++)g.line(...p(i,0),...p(i,.239),.282,.014,patina)
  g.quad([...p(4,.021),.291],[...p(5,.021),.291],[...p(5,.306),.291],[...p(4,.306),.291],0xd3c6ae)
  g.arch(x,base,.093,r-.086,r*.878-.064,.052,reja,null,19,0)
  box(x,y,.082,.04,h,.059,hierro)
  box(x,base,.099,r*2,.084,.087,c)
  g.line(x,base+.117,x,base+.719*r,.156,.025,bronce)
  g.line(x-r*.159,base+.413*r,x+r*.159,base+.413*r,.158,.028,bronce)
  g.ring(x,base+.414*r,.16,.001,.001,.038,0xb68351)
  for(const s of lados){
    const a=x+s*r*.469
    for(let i=0;i<2;i++)g.line(x+s*.048,base+.027,x+s*r*(i?.726:.26),base+r*(i?.577:.771),.139,.034,bronce)
    for(const [f,v,k] of [[.691,.185,.092],[.451,.438,.086],[.089,.404,.057],[.221,.595,.055]]){
      g.ring(x+r*s*f,base+r*v,.141,k,k,.019,bronce,10)
    }
    for(let j=0;j<4;j++){
      const a=x+r*s*(.187+.188*j)
      g.ring(a,base+.153,.169,.076,.079,.015,0x9e7257,9)
      g.ring(a-.031*s,base+.136,.171,.032,.036,.016,0x9e7257,8)
    }
    box(x+s*.074,1.291,.137,.048,.193,.093,0xa27b47)
    if(j!==1){
      frame(a,1.313,.167,r*.714,1.919,c,.05,.061)
      g.arch(a,2.238,.18,r*.276,.144,.048,c,null,13,0)
      box(a,2.63,.132,r*.741,.062,.087,c)
      box(a,.497,.126,r*.742,.061,.059,c)
    }
  }
  if(!j){
    g.ring(x-.417,2.234,.18,.003,.005,.121,0x59472d,15)
    g.label('1162',x-.417,2.228,.204,.181,.067,0xead071)
    panel(x+r+.388,2.223,.093,.207,.113,0x7b7469)
    g.frame(x+r+.388,2.223,.117,.207,.113,0xb7ac97,.015,.042)
  }
}

function escudo(g,x){
  const p=(f,h)=>[x+(f-.5)*.582,5.07-.438*h*(1-Math.pow(Math.abs(2*f-1),2.633)),.417]
  for(let i=0;i<21;i++){
    const a=i/21,b=(i+1)/21
    g.quad(p(a,0),p(b,0),p(b,1),p(a,1),Math.floor(i/3)%2?granate:cal)
  }
  g.box(x,5.087,.424,.622,.061,.034,cal)
}

function casonaDelEscudo(g,detalle){
  const {W,H,box,band}=g
  if(!detalle){
    g.mosaico(.5*W,H/2,.009,W,H,0xc2af99,'estuco',2.841,1.894)
    zocalo(g,.211,patina)
    for(const [y,h,d] of [[4.299,.097,.221],[4.397,.094,.296],[7.559,.152,.197],[H-.252,.11,.233],[H-.082,.161,.414]])
      band(y,h,d,moldura)
    for(const s of lados)box(W/2+s*(W/2-.135),6.673,.051,.177,4.496,.129,0xb69b7f)
  }else{
    g.lamp(.087,3.713,.774)
    garabato(g,W*.919,W*.997,.917,0x927963,.042)
  }
  for(const [j,f] of [.191,.521,.834].entries()){
    const x=W*f, w=[1.223,1.142,.927][j]
    arco(g,detalle,x,[.861,.767,.669][j],j)
    ventana(g,detalle,x,5.672,w,2.35,nogal,'oficina',.037,4)
    if(!detalle){
      box(x,4.452,.143,w+.314,.104,.318,cal)
      continue
    }
    // Frentes de hierro abombado con pasamanos de madera.
    const curva=i=>[4.512+.126*i,.211+.125*Math.sin(Math.PI*i/6)]
    for(let i=0;i<=10;i++){
      const a=x+w*(i/10-.5)
      for(let k=0;k<6;k++)g.quad([a-.012,...curva(k)],[a+.012,...curva(k)],
        [a+.012,...curva(k+1)],[a-.012,...curva(k+1)],reja)
    }
    for(const k of [0,5,6])box(x,...curva(k),w+.048,.042,.062,reja)
    if(j===1)escudo(g,x+.079)
  }
}
export const tresPortadas={casonaDelEscudo}
