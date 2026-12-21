import { asiento, barrera, cal, guinda, hierro, pretil, rojo } from './piezasConchupata'
import { rasanteFaro } from './pisoConchupata'

// El acceso de Montes no está alineado con la torre. La reja se
// inclina con la calle y deja otro paso junto a las casas del sur.
const alpha=.19, c=Math.cos(alpha), t=Math.sin(alpha)
const x=d=>-61.371+Math.tan(alpha)*d
const z=10.612, y=rasanteFaro(x(z),z)
const tramos=[[-14.65,6.774,7],[14.45,25.674,4],[29.207,31.61,1]]
const norte=[x(-14.65),-14.65], vuelta=[-60.401,-17.541]
const columnas=[]
for(const [a,b,n] of tramos)
  for(let i=0;i<=n;i++)columnas.push(a+(b-a)*i/n)
const bancos=[-9.95,-6.974,-.713,2.255,5.37,15.785,21.537,24.311]
const posicion=(q,b)=>[x(z)+c*q+t*b,z-t*q+c*b]
const cubierta=(i,r,h)=>{
  const a=i*Math.PI/32
  const [s,d]=posicion(r*Math.cos(a),r*Math.sin(a))
  return [s,y+h,d]
}

export function limitesPortada(disco){
  barrera(disco,norte,vuelta,.271)
  for(const [a,b] of tramos)barrera(disco,[x(a),a],[x(b),b],.26)
  for(const d of bancos)barrera(disco,[x(d-.767)+.58,d-.767],[x(d+.767)+.58,d+.767],.394)
  for(const k of [-1,1])disco(...posicion(2.853,k*2.723),.212)
  for(const k of [-1,1])barrera(disco,posicion(-.136,k*3.744),posicion(-2.876,k*3.411),.182)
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

// Anillo abierto en el centro, sobre dos machones de la reja y
// dos pies derechos delgados. El intradós queda visible al entrar.
function anillo(g){
  for(let i=0;i<64;i++){
    const p=(r,h)=>cubierta(i,r,h),q=(r,h)=>cubierta(i+1,r,h)
    for(const [a,b,h,k,color] of [[4.158,4.158,3.001,3.311,cal],[4.158,3.573,3.311,3.311,0xe8d9c5],
      [3.573,3.573,3.311,3.001,0xd8c5ad],[3.573,4.158,3.001,3.001,0xe2cdb2]])
      g.paño(p(a,h),q(a,h),q(b,k),p(b,k),color)
  }
  for(const k of [-1,1]){
    const [s,d]=posicion(2.853,k*2.723)
    g.tubo(s,y+1.318,d,.174,3.463,rojo)
    g.tubo(s,y+2.927,d,.218,.188,cal)
    g.tubo(s,y+.49,d,.221,.513,guinda)
  }
  // Las dos hojas permanecen plegadas hacia la calle.
  for(const k of [-1,1]){
    const p=(s,h)=>{
      const [a,d]=posicion(-s,k*(3.744-s*.116))
      return [a,rasanteFaro(a,d)+h,d]
    }
    for(const h of [.245,1.667,1.965])g.viga(p(.113,h),p(2.874,h),.055,hierro)
    for(let j=0;j<=15;j++)g.viga(p(.134+.182*j,.22),p(.134+.182*j,2.19),.036,hierro)
  }
}

export function portadaFaro(g){
  for(const [a,b,n] of tramos)reja(g,[x(a),a],[x(b),b],n)
  reja(g,norte,vuelta,2)
  for(const d of columnas){
    const s=x(d),base=rasanteFaro(s,d)
    const remate=d===6.774||d===14.45?y+3.079:base+2.167
    g.caja(s,(base+remate)/2-.324,d,.362,remate-base+.635,.37,rojo,alpha)
    g.caja(s,base+.203,d,.426,.474,.422,guinda,alpha)
    g.caja(s,base+.478,d,.441,.101,.437,cal,alpha)
    g.caja(s,remate-.038,d,.491,.137,.488,cal,alpha)
  }
  anillo(g)
  for(const d of bancos){
    const s=x(d)+.597
    asiento(g,s,rasanteFaro(s,d),d,alpha-Math.PI/2)
  }
}
