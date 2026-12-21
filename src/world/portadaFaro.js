import { asiento, barrera, cal, guinda, hierro, pretil, rojo } from './piezasConchupata'
import { gradaPortal, losaPortal as y, portal, puntoPortal as posicion, rasanteFaro, terrenoFaro } from './pisoConchupata'

// El acceso de Montes no está alineado con la torre. La reja se
// inclina con la calle y deja otro paso junto a las casas del sur.
const {alpha}=portal
const x=d=>-61.371+Math.tan(alpha)*d
const tramos=[[-14.65,6.774,7],[14.45,25.674,4],[29.207,31.61,1]]
const norte=[x(-14.65),-14.65], vuelta=[-60.401,-17.541]
const columnas=[]
for(const [a,b,n] of tramos)
  for(let i=0;i<=n;i++)columnas.push(a+(b-a)*i/n)
const bancos=[-9.95,-6.974,-.713,2.255,5.37,15.785,21.537,24.311]

// Portal. La viga blanca no es un aro: un semicírculo abombado hacia la
// explanada y, en el extremo norte, un brazo recto hacia la calle que no
// rebasa la plataforma.
// Cinco pies redondos, dos en la puerta, uno en el arco y dos en el brazo.
const radio=2.776, libre=2.552, canto=.424, ancho=.514
const brazo=portal.umbral+.05
const apoyos=[[0,radio],[radio,0],[0,-radio],[-1.21,-radio],[-2.41,-radio]]
const eje=[[-.291,radio]]
for(let i=0;i<=32;i++){
  const a=Math.PI/2-i*Math.PI/32
  eje.push([radio*Math.cos(a),radio*Math.sin(a)])
}
eje.push([brazo,-radio])
// Una hoja a cada lado, entre el pie de la puerta y el pilar de la reja.
const postigo=3.681

export function limitesPortada(disco){
  barrera(disco,norte,vuelta,.271)
  for(const [a,b] of tramos)barrera(disco,[x(a),a],[x(b),b],.26)
  for(const d of bancos)barrera(disco,[x(d-.767)+.58,d-.767],[x(d+.767)+.58,d+.767],.394)
  for(const [q,b] of apoyos)disco(...posicion(q,b),.212)
  for(const k of [-1,1]){
    barrera(disco,posicion(0,k*radio),posicion(0,k*postigo),.182)
    barrera(disco,posicion(-.136,k*(radio-.21)),posicion(-2.247,k*(radio-.41)),.182)
  }
}

function reja(g,a,b,n){
  const pt=(q,h)=>{
    const s=a[0]+(b[0]-a[0])*q,d=a[1]+(b[1]-a[1])*q
    return [s,rasanteFaro(s,d)+h,d]
  }
  const material=0x473c37
  for(let i=0;i<n;i++){
    const punto=(k,h)=>pt((i+k)/n,h)
    pretil(g,punto(0,.213),punto(1,.213),.247,.491,guinda)
    for(const h of [.291,1.602,1.835])
      g.viga(punto(0,h),punto(1,h),.042,material)
    for(let j=1;j<=13;j++){
      const q=j/14
      g.viga(punto(q,.201),punto(q,j%2?1.995:2.105),.029,hierro)
      if(j%2===0)g.viga(punto(q,2.051),punto(q,2.118),.052,0x977046)
    }
  }
}

// Fuste redondo con el arranque enterrado. pie es la cota de la que nace.
function fuste(g,s,d,pie,alto,r){
  const hondo=.42
  g.tubo(s,pie+(alto-hondo)/2,d,r,alto+hondo,rojo)
  g.tubo(s,pie+.214,d,r*1.17,.43,guinda)
}

function losa(g){
  const borde=[]
  for(let i=0;i<=20;i++){
    const a=Math.PI/2-i*Math.PI/20
    borde.push([portal.radio*Math.cos(a),portal.radio*Math.sin(a)])
  }
  const {umbral,vuelo,paso}=portal
  borde.push([0,-vuelo],[umbral,-vuelo],[umbral,vuelo],[0,vuelo])
  const p=([q,b],h)=>{
    const [s,d]=posicion(q,b)
    return [s,h,d]
  }
  const canto=([q,b],h)=>{
    const [s,d]=posicion(q,b)
    return [s,Math.min(h,terrenoFaro(s,d))-.24,d]
  }
  for(let i=0;i<borde.length;i++){
    const a=borde[i],b=borde[(i+1)%borde.length]
    g.paño(p([-.4,0],y),p(a,y),p(b,y),p([-.4,0],y),i%2?0xcabbab:0xc5b4a2)
    g.paño(p(a,y),p(b,y),canto(b,y),canto(a,y),cal)
  }
  const [a,b,c,d]=[[umbral-paso,-vuelo],[umbral-paso,vuelo],[umbral,vuelo],[umbral,-vuelo]]
  g.paño(p(a,gradaPortal),p(b,gradaPortal),p(c,gradaPortal),p(d,gradaPortal),0xb9ab9b)
  for(const [l,r] of [[a,b],[b,c],[a,d]])
    g.paño(p(l,gradaPortal),p(r,gradaPortal),canto(r,gradaPortal),canto(l,gradaPortal),0xd9cdb9)
}

function viga(g){
  const fila=(i,k,h)=>{
    const [a,b]=eje[Math.max(0,i-1)],[u,v]=eje[Math.min(eje.length-1,i+1)]
    const l=Math.hypot(u-a,v-b),[q,t]=eje[i]
    const [s,d]=posicion(q-(v-b)/l*k*ancho/2,t+(u-a)/l*k*ancho/2)
    return [s,y+libre+h,d]
  }
  const caras=[[-1,0,-1,canto,cal],[1,0,1,canto,0xf0e7d8],[-1,canto,1,canto,0xf7f1e4],[-1,0,1,0,0xd9cdbd]]
  for(let i=1;i<eje.length;i++)for(const [k,h,j,l,c] of caras)
    g.paño(fila(i-1,k,h),fila(i,k,h),fila(i,j,l),fila(i-1,j,l),c)
  for(const i of [0,eje.length-1])
    g.paño(fila(i,-1,0),fila(i,1,0),fila(i,1,canto),fila(i,-1,canto),cal)
}

// Hoja rígida. Todos los barrotes nacen a la misma cota aunque la
// acera siga cayendo hacia la calle.
function hoja(g,a,b,n){
  const p=(t,h)=>{
    const [s,d]=posicion(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
    return [s,y+h,d]
  }
  for(const h of [.114,1.667,1.965])g.viga(p(0,h),p(1,h),.05,hierro)
  for(const t of [0,1])g.viga(p(t,.05),p(t,2.141),.063,hierro)
  for(let j=1;j<n;j++)g.viga(p(j/n,.114),p(j/n,j%2?2.041:2.19),.031,hierro)
}

function acceso(g){
  losa(g)
  for(const [q,b] of apoyos){
    const [s,d]=posicion(q,b)
    fuste(g,s,d,y,libre+.02,.161)
  }
  viga(g)
  for(const k of [-1,1]){
    hoja(g,[0,k*(radio+.176)],[0,k*(postigo-.02)],6)
    // Las dos hojas grandes permanecen abiertas hacia la calle.
    hoja(g,[-.09,k*(radio-.211)],[-2.247,k*(radio-.417)],14)
  }
}

export function portadaFaro(g){
  for(const [a,b,n] of tramos)reja(g,[x(a),a],[x(b),b],n)
  reja(g,norte,vuelta,2)
  for(const d of columnas){
    const s=x(d),base=rasanteFaro(s,d)
    // Los dos pilares que limitan la puerta comparten la cota del portal.
    const pie=Math.abs(d-portal.d)<4?y:base
    fuste(g,s,d,Math.min(base,pie),pie+2.451-Math.min(base,pie),.176)
    g.tubo(s,pie+2.503,d,.232,.117,cal)
    g.tubo(s,pie+2.606,d,.287,.094,cal)
  }
  acceso(g)
  for(const d of bancos){
    const s=x(d)+.597
    asiento(g,s,rasanteFaro(s,d),d,alpha-Math.PI/2)
  }
}
