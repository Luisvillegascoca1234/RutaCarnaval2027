import { random } from './path'
import { arcoTopater, parqueAvaroa as nivel, puenteTopater as puente } from './pisoAvaroa'
import { barrera, lados, pretil } from './piezasConchupata'

const {s,d,mitad,extremo}=puente
const {sin,cos,PI}=Math
const ladrillo=0x905435, tierra=0xb6754c, miel=0xbf9361, humo=0xb7ad99
const agua=0x6faaaa, reflejo=0x9bcace, espuma=0xd7eee8
// Perfiles transversales del estanque de Avaroa, OSM 554405046.
// La garganta bajo la réplica del puente está alineada con las dos
// fotos consecutivas de La Plata. El extremo angosto toca el pretil.
const vaso=[
  [3.26,-.99,1.146],[3.59,-3.042,2.918],[4.146,-5.033,4.176],[5.073,-6.156,5.163],
  [6.664,-6.75,6.622],[8.566,-6.414,6.918],[9.946,-5.079,6.363],[11.371,-4.013,5.348],
  [13.626,-3.238,3.936],[15.571,-3.292,3.289],[17.681,-3.589,3.357],[19.418,-3.569,3.616],
  [20.845,-3.267,3.514],[21.826,-2.596,2.841],[22.264,-1.335,1.597],[22.38,-.301,.467],
]
const hAgua=(x,z)=>nivel(x,z)+.092
const bordeD=(i,j)=>[vaso[i][0],vaso[i][j]]
const tonos=[0x94715b,0x855943,0x987354,0xb48c62,0x775f51,0x886f5a]

// Franja de pasto con bordillo rojo en torno a la punta del canal.
// La original deja una vereda delante, a la altura de los dos árboles.
const orilla=[[20.634,-3.507],[21.882,-3.029],[22.482,-1.854],[22.579,-.304],
  [22.547,.467],[22.495,1.791],[21.953,3.035],[20.532,3.657]]
const cordon=[[20.635,-4.338],[22.436,-3.738],[23.211,-2.273],[23.432,-.378],
  [23.411,.596],[23.283,2.132],[22.489,3.744],[20.574,4.512]]
function bordeCanal(g){
  g.verde.lecho(orilla.map(([x,z])=>[x,.3,z]),cordon.map(([x,z])=>[x,.29,z]),{desgaste:.2,seco:.35,orilla:.14})
  for(let i=1;i<cordon.length;i++){
    const a=cordon[i-1],b=cordon[i]
    const pin=([x,z],h)=>[x,h,z]
    pretil(g,pin(a,.313),pin(b,.313),.157,.301,0xad4634)
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.364)
    for(let j=0;j<n;j++){
      const q=t=>[a[0]+(b[0]-a[0])*(j+t)/n,.29+.361*t*(1-t)*4,a[1]+(b[1]-a[1])*(j+t)/n]
      for(let k=0;k<4;k++){
        const l=q(k/4),r=q((k+1)/4)
        g.paño(l,r,[r[0],r[1]-.026,r[2]],[l[0],l[1]-.026,l[2]],0x668352)
      }
    }
  }
}

function volantes(g,x,z,a){
  const p=(u,v,l)=>[x-u*sin(a)+l*cos(a),hAgua(x,z)-.171+v,z+u*cos(a)+l*sin(a)]
  const cartel=(u,v,w,h,l,col)=>g.paño(p(u,v,l),p(u+w,v,l),p(u+w,v+h,l),p(u,v+h,l),col)
  cartel(-.194,-.241,.396,.502,0,0xc1cbd3)
  cartel(-.177,-.169,.359,.257,.004,0x3e5e7e)
  for(let i=0;i<3;i++)cartel(-.126,.119+i*.043,.27,.027,.005,0x5b7390)
  for(let i=0;i<2;i++)cartel(-.148,-.088+i*.053,.239,.017,.007,0xaebfcb)
}
export function limitesTopater(disco){
  for(let i=1;i<cordon.length;i++)barrera(disco,cordon[i-1],cordon[i],.233)
  for(const signo of lados){
    const x=s+signo*mitad
    barrera(disco,[x,d-extremo],[x,d+extremo],.216)
  }
  for(const [x,z,r] of [[7.907,.18,4.812],[7.532,-4.075,2.422],[7.533,4.178,2.6],
    [11.43,0,3.286],[13.419,0,2.475],[20.147,0,1.994]])disco(x,z,r)
  barrera(disco,[20.325,-2.959],[20.325,3.015],.756)
  // Sólo el agua a los lados de las barandas impide el paso.
  for(let i=0;i<vaso.length;i++){
    const [x,a,b]=vaso[i]
    if(i===0||i===vaso.length-1)barrera(disco,[x,a],[x,b])
    if(i===0||x>s-mitad&&vaso[i-1][0]<s+mitad)continue
    for(const j of [1,2])barrera(disco,bordeD(i-1,j),bordeD(i,j))
  }
}

function ribera(g,a,b,r){
  const x=a[0],z=a[1],dx=b[0]-x,dz=b[1]-z
  const l=Math.hypot(dx,dz)
  const punto=(t,h)=>[x+t*dx,hAgua(x+t*dx,z+t*dz)+h,z+t*dz]
  pretil(g,punto(0,.259),punto(1,.259),.375,1.537,0x8e765f)
  pretil(g,punto(0,.293),punto(1,.293),.443,.098,humo)
  if(x>15)return
  const n=Math.ceil(l/.338)
  for(let i=0;i<n;i++){
    const t=(i+.5)/n,k=.154+.122*r()
    g.globo(...punto(t,.299+r()*.111),k,tonos[Math.floor(r()*tonos.length)],k*(.494+r()*.466))
  }
}

// Dos tubos circulares de alimentación y surtidores de distinta altura.
// La foto de día muestra el anillo bajo. Los arcos de agua se ven mejor
// en las tomas nocturnas de la fuente encendida.
function surtidores(g){
  const {paño,viga,globo}=g, x=8.096,z=.183
  const p=(a,r,h)=>{
    const u=x+r*cos(a),w=z+r*sin(a)
    return [u,hAgua(u,w)+h,w]
  }
  for(const [r,n] of [[2.447,36],[1.139,24]]){
    for(let i=0;i<n;i++){
      const a=i*2*PI/n,b=(i+1)*2*PI/n
      viga(p(a,r,.241),p(b,r,.241),.047,humo)
      if(i%3)continue
      viga(p(a,r,.022),p(a,r,.333),.072,0x838d85)
      const chorro=t=>p(a+.064*t,r+(r>2?-1.963:1.038)*t,.339*(1-t)+(r>2?4.979:2.869)*t*(1-t))
      for(let j=0;j<7;j++)viga(chorro(j/7),chorro((j+1)/7),.029,j%3?reflejo:espuma)
      globo(...chorro(1),.149,espuma,.041)
      for(const q of [.364,.639]){
        const anillo=(t,l)=>p(a+t,q+l,.014)
        paño(anillo(0,0),anillo(.427,0),anillo(.427,.058),anillo(0,.058),reflejo)
      }
    }
  }
  for(let i=0;i<8;i++){
    const a=PI*i/4,punto=t=>p(a,.817*t,.063+9.121*t*(1-t))
    for(let j=0;j<8;j++)viga(punto(j/8),punto((j+1)/8),.042,j%2?espuma:reflejo)
  }
}

function cauce(g){
  const r=random(22391),p=([x,z])=>[x,hAgua(x,z),z]
  for(let i=1;i<vaso.length;i++){
    const a=bordeD(i-1,1),b=bordeD(i,1),c=bordeD(i,2),e=bordeD(i-1,2)
    g.paño(p(a),p(e),p(c),p(b),agua)
    ribera(g,a,b,r)
    ribera(g,c,e,r)
    if(i===1)ribera(g,e,a,r)
    if(i===vaso.length-1)ribera(g,b,c,r)
    // Brillos discontinuos, con la misma cota en el vaso y el canal.
    for(let j=0;j<8;j++){
      const x=a[0]+(b[0]-a[0])*r(),z=a[1]+(e[1]-a[1])*r()
      if(z<Math.max(a[1],b[1])+.32||z>Math.min(c[1],e[1])-.32)continue
      const q=(u,v)=>[x+u,hAgua(x+u,z+v)+.017,z+v]
      g.paño(q(-.09,0),q(-.033,.037),q(.197,.009),q(.084,-.042),j%3?reflejo:0x80b5b5)
    }
  }
  surtidores(g)
}

function tablero(g){
  const {paño}=g
  const n=36
  const punto=(i,t,alto)=>{
    const z=d+extremo*(2*i/n-1),x=s+t
    return [x,nivel(x,z)+arcoTopater(z)+alto,z]
  }
  const cantos=[0x995537,0xb87b4f,0xaa693e,0x9c6140,0x9f5e41]
  for(let i=0;i<n;i++){
    const v=(a,h)=>punto(i,a,h),w=(a,h)=>punto(i+1,a,h)
    paño(v(-mitad,.012),w(-mitad,.012),w(mitad,.012),v(mitad,.012),i%2?humo:0xb3aa97)
    paño(w(-mitad,-.238),v(-mitad,-.238),v(mitad,-.238),w(mitad,-.238),miel)
    for(const lado of lados){
      const a=lado*mitad
      pretil(g,v(a,.753),w(a,.753),.232,.997,cantos[(i*13)%5])
      pretil(g,v(a,.812),w(a,.812),.324,.086,ladrillo)
      for(let j=0;j<3;j++){
        const h=.035+j*.225,k=a+lado*.119
        paño(v(k,h),w(k,h+.016),w(k,h+.184),v(k,h+.195),cantos[(i*7+j*3)%5])
      }
    }
  }
  for(const lado of lados)for(const signo of lados){
    const z=d+extremo*signo,x=s+mitad*lado
    g.caja(x,nivel(x,z)+.429,z,.439,.921,.492,tierra)
    g.caja(x,nivel(x,z)+.916,z,.474,.118,.582,ladrillo)
    const y=nivel(x,z)+.968
    g.tubo(x,y+1.589,z,.041,3.212,0x9e9a88)
    g.globo(x,y+3.244,z,.098,0xb5a785,.16)
    pretil(g,[x,nivel(x,z)+.734,z],[x,nivel(x,z)+.116,z+.872*signo],.347,.731,miel)
    g.caja(x,nivel(x,z)-.333,z-signo*1.023,.373,1.473,2.04,0x9a7857)
  }
}

export function topater(g){
  cauce(g)
  bordeCanal(g)
  for(const p of [[22.312,-1.913,-.333],[22.598,-.012,.038],[22.375,1.949,.313]])volantes(g,...p)
  tablero(g)
}
