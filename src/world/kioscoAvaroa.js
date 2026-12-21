import { random } from './path'
import { barrera, cal, hierro, pretil } from './piezasConchupata'

const x=26.571,z=43.519,giro=.344
const carmin=0xb63832,rojo=0xc74845,sombra=0x74272d,laca=0xc96258
const colores=[0x244a89,0xe6233b,0xf29539,0x409b91,0x992450,0xc9bc4c]
const punto=(s,h,d)=>[x+d*Math.cos(giro)-s*Math.sin(giro),h,z-s*Math.cos(giro)-d*Math.sin(giro)]
const muro=(s,h,d)=>[25.411+d+.451*s,h,45.282+.893*s]
const letra=0x363338

// Chapa acanalada, mostrador abierto y visera levantada. El hueco de
// la izquierda permite ver la sombra del interior bajo la calamina.
function casilla(g){
  const {viga,paño}=g,r=random(51221)
  const caja=(s,h,d,w,b,l,c)=>g.caja(...punto(s,h,d),l,b,w,c,giro)
  caja(0,1.134,-1.003,2.746,2.262,.185,sombra)
  caja(0,1.216,-.871,2.677,1.626,.104,0x382a27)
  caja(0,.56,-.466,2.736,1.083,1.079,carmin)
  for(const k of [-1,1]){
    caja(k*1.316,1.083,-.488,.118,2.166,1.117,carmin)
    for(let j=0;j<11;j++)caja(k*1.382,1.102,-.913+j*.093,.032,2.121,.017,j%5?rojo:laca)
    caja(k*1.362,.487,-.163,.055,.815,.148,cal)
    caja(k*1.296,1.186,.023,.061,2.133,.126,sombra)
  }
  caja(0,2.145,-.483,2.834,.169,1.262,rojo)
  caja(0,2.249,-.49,2.891,.092,1.338,laca)
  caja(0,2.591,-.514,2.178,.723,.071,rojo)
  for(const i of [-1,1]){
    viga(punto(i*1.062,2.234,-.526),punto(i*1.062,2.965,-.526),.022,sombra)
    viga(punto(i*1.292,1.564,.046),punto(i*1.292,1.937,.636),.023,hierro)
    viga(punto(i*.908,2.665,-.447),punto(i*.344,2.603,-.444),.076,cal)
  }
  // Silueta de la botella en el cartel superior.
  for(const [s,w,b] of [[-.694,.204,.039],[-.521,.273,.051],[-.233,.361,.103],[.076,.287,.126],[.398,.399,.095]]){
    caja(s,2.567,-.443,w,b*2,.038,s<0?sombra:0xf1c898)
    caja(s,2.568+b*.51,-.42,w,.029,.012,cal)
  }
  for(let i=0;i<27;i++){
    const s=(i-13)*.103
    caja(s,.559,.089,.022,1.031,.039,i%6?rojo:laca)
    paño(punto(s-.052,2.092,.092),punto(s-.052,1.843,.742),punto(s+.052,1.843,.742),
      punto(s+.052,2.092,.092),i%3?rojo:laca)
    viga(punto(s,2.111,.087),punto(s,1.861,.742),.024,i%4?laca:sombra)
  }
  caja(0,1.086,.077,2.728,.079,.446,sombra)
  caja(.607,1.126,.281,1.202,.057,.561,0xb07c54)
  for(let j=0;j<4;j++)for(let i=0;i<8;i++){
    const s=.051+.151*i,d=.494-.17*j,h=1.216+j*.072+r()*.042
    caja(s,h,d,.141,.157,.091,colores[(i+2*j)%6])
    caja(s,h+.025,d+.051,.099,.043,.013,j%2?cal:0xfed55c)
  }
  for(let i=0;i<6;i++){
    const s=.356+.151*i
    for(let j=0;j<3;j++)caja(s,1.521+j*.166,-.247,.104,.135,.037,colores[(i*3+j)%6])
  }
  for(const [s,h,d,b,w] of [[-.117,.236,.287,.292,.321],[-.17,.478,.336,.159,.264],[.501,.735,.37,.356,.59]]){
    caja(s,h,d,w,b,.29,0xb08356)
    caja(s,h+b*.481,d,w+.027,.029,.322,0xd6b57a)
    caja(s+.059,h,d+.157,w*.435,b*.375,.011,0x95603d)
  }
  g.tubo(...punto(.482,.312,.347),.149,.356,0xa5a9a6)
  g.tubo(...punto(.482,.498,.347),.167,.042,cal)
}

// Cal sobre sillares. El rótulo y la flecha están pintados a ambos
// lados del quiosco, antes de los agaves de la calle de arriba.
function encalado(g){
  const p=(s,v,d)=>muro(s,v,d)
  const a=[24.595,.06,43.207]
  const b=p(3.165,0,.081)
  for(let j=0;j<6;j++){
    const u=j*.366,h=u+.357
    for(let i=0;i<9;i++){
      const lo=i===0?-2.316:-2.316+(i+(j%2?.339:-.231))*.6
      const hi=i===8?3.165:-2.316+(i+1+(j%2?.339:-.231))*.6
      g.paño(p(lo,u,.043),p(hi,u,.043),p(hi,h,.043),p(lo,h,.043),(i+j)%5?0xdbd8c9:0xd5d2c3)
    }
  }
  g.paño([a[0],2.207,a[2]],[b[0],2.207,b[2]],[b[0]-.43,2.207,b[2]],[a[0]-.416,2.207,a[2]],cal)
  const q=(a,h)=>p(a,h,.068)
  g.viga(q(.834,1.468),q(1.384,1.468),.058,letra)
  for(const k of [-1,1])g.viga(q(1.186,1.47+.126*k),q(1.388,1.469),.057,letra)
  pretil(g,[24.514,2.197,43.283],[19.362,2.213,43.162],.282,2.196,0xdad5c3)
  for(let j=1;j<6;j++)g.caja(21.944,j*.364,43.036,5.146,.016,.044,0xbab29f)
}

export function avisoKiosco(texto){
  texto('BAÑO',1.385,.453,letra,(u,v)=>muro(2.171-u,1.756+v,.085))
  texto('BAÑO',1.378,.453,letra,(u,v)=>[21.498-u,1.716+v,42.988])
}

export function kioscoAvaroa(disco){
  for(const d of [-.793,-.136]){
    const base=s=>{const [u,,v]=punto(s,0,d);return [u,v]}
    barrera(disco,base(-1.11),base(1.11),.47)
  }
  barrera(disco,[19.362,43.162],[24.516,43.283],.311)
  return g=>{
    encalado(g)
    casilla(g)
  }
}
