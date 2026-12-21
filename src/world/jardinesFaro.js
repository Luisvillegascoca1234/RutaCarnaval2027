import { explanada as y, jardinFaro as j, norteFaro, esteFaro, rasanteFaro } from './pisoConchupata'
import { asiento, barrera, cal, farolMirador, guinda, marfil, pretil, rojo, sillares, verde } from './piezasConchupata'

const macetas=Array.from({length:6},(_,i)=>[-12.846+i*4.087,17.984+.061*i])
const bancos=[[11.464,-5.287],[11.588,-.486],[11.508,4.143]]
const luces=[
  [17.34,1.386,true],[12.206,-12.46],[23.87,-13.842],[27.704,-6.331],
  [13.759,12.702],[10.684,18.299],[-15.335,17.77],[-24.06,17.297],
  [-24.728,-2.42],[-48.731,21.083],[-53.161,-.986],[-10.852,-16.91],
]
const lomas=[
  [[j.oeste,j.norte],[j.izq,j.norte]],[[j.der,j.norte],[j.este,j.norte]],
  [[j.este,j.norte],[j.este,j.sur]],[[j.este,j.sur],[j.oeste,j.sur]],[[j.oeste,j.sur],[j.oeste,j.norte]],
  [[j.izq,j.norte],[j.izq,j.pie]],[[j.der,j.norte],[j.der,j.pie]],
]
const tronco=0x5a493a
const arbol=[24.163,8.096]
const flor=0x9b5362
const costados=[]
for(const d of [-8.628,-1.652,3.853])costados.push([[esteFaro(d)-.337,d],[esteFaro(d+3.45)-.337,d+3.45]])
for(const x of [-7.68,-.924,5.83,12.644,19.441])
  costados.push([[x,norteFaro(x)+.342],[x+3.754,norteFaro(x+3.754)+.342]])

export function limitesJardin(disco){
  for(const [x,z] of macetas)disco(x,z,1.093)
  for(const [x,z] of bancos)barrera(disco,[x,z-.798],[x,z+.798],.404)
  for(const [x,z] of luces)disco(x,z,.294)
  for(const [a,b] of lomas)barrera(disco,a,b,.217)
  for(const [a,b] of costados)barrera(disco,a,b,.277)
  for(const s of [-1,0,1])disco(arbol[0]+.773*s,arbol[1],1.165)
  barrera(disco,[11.084,-9.832],[11.083,7.184],.324)
}

// Aro de cal con el canto pintado. En el jardín alto las dos ramas
// principales parten de una maceta oval, en los seis alcorques de
// Montesinos sólo sobresalen los arbustos recortados.
function maceta(g,x,z,oval=false){
  const a=oval?1.927:.967,b=oval?1.072:.967
  // Los alcorques de Montesinos acompañan el comienzo de la rampa.
  const h=oval?y+j.h:rasanteFaro(x,z)
  const m=24,p=(i,k,d=0)=>[x+(a-d)*Math.cos(i*2*Math.PI/m),h+k,z+(b-d)*Math.sin(i*2*Math.PI/m)]
  for(let i=0;i<m;i++){
    for(const [lo,hi,c] of [[-.187,.114,guinda],[.114,.634,oval?rojo:marfil],[.634,.745,rojo]])
      g.paño(p(i,lo),p(i,hi),p(i+1,hi),p(i+1,lo),c)
    g.paño(p(i,.745),p(i,.745,.175),p(i+1,.745,.175),p(i+1,.745),cal)
    g.paño(p(i,.745,.175),p(i,.602,.175),p(i+1,.602,.175),p(i+1,.745,.175),rojo)
    g.paño(p(i,.602,.175),p(i+1,.602,.175),[x,h+.62,z],[x,h+.62,z],0x6f5643)
  }
  if(!oval){
    g.tubo(x,h+.884,z,.044,.605,tronco)
    g.globo(x,h+1.41,z,.619,verde,.712)
    for(let i=0;i<5;i++){
      const [s,k,d]=p(i*4.8,1.35+.21*Math.sin(i*3.1+x),.506)
      g.globo(s,k,d,.296,[0x6d7942,0x5c703e,0x566335][i%3],.333)
    }
    return
  }
  g.tubo(x,h+1.139,z,.119,1.153,tronco)
  for(let i=0;i<9;i++){
    const [s,k,d]=p(i*m/9,2.771+Math.sin(i*4.711)*.223,.236)
    g.viga([x,h+1.126,z],[s,k,d],.102,tronco)
    g.globo(s,k,d,1.052,[0x757046,0x636849,0x60623d,0x717343][i%4],.794)
    for(let v=1;v<=3;v++)g.globo(s+.866*Math.sin(v*1.83+i),k+.203*v-.3,d+.813*Math.cos(v*1.83+i),.187,
      (v+i)%3?0x787549:flor)
  }
  g.globo(x,h+2.937,z,1.372,0x706e4a,.818)
}

function jardinAlto(g){
  const h=y+j.h
  for(const [i,[a,b]] of lomas.entries()){
    if(i>=5){
      pretil(g,[a[0],h+.302,a[1]],[b[0],y+.238,b[1]],.264,1.112,rojo)
      continue
    }
    sillares(g,a,b,y-.041,h,4727+83*i,false,.268)
    for(const [r,o,c] of [[.067,.136,rojo],[.142,.085,guinda]])
      pretil(g,[a[0],h+r,a[1]],[b[0],h+r,b[1]],.344,o,c)
  }
  function paño(a,b,n,s,k,c){
    g.paño([a,k,n],[a,k,s],[b,k,s],[b,k,n],c)
  }
  paño(j.oeste,j.este,j.norte,j.sur,h,0xc3ac99)
  for(let i=0;i<5;i++){
    const a=j.pie+(j.norte-j.pie)*i/5,b=j.pie+(j.norte-j.pie)*(i+1)/5
    const k=y+j.h*(i+1)/5
    paño(j.izq,j.der,a,b,k,0xbcb99e)
    g.paño([j.izq,k,a],[j.der,k,a],[j.der,k-j.h/5,a],[j.izq,k-j.h/5,a],0x83a275)
    paño(j.izq,j.der,a,a+.051,k+.002,cal)
  }
  for(const s of [17.839,28.595])g.caja(s,h+.214,8.243,.548,.466,4.987,rojo)
  g.caja(23.16,h+.212,10.992,10.916,.469,.496,rojo)
  maceta(g,...arbol,true)
}

export function mobiliarioFaro(g){
  for(const [x,z] of bancos)asiento(g,x,y,z,-Math.PI/2)
  for(const [x,z,cesto] of luces)farolMirador(g,x,rasanteFaro(x,z),z,cesto)
  for(const [a,b] of costados){
    for(const [r,h,c] of [[.386,.393,rojo],[.439,.063,marfil]])
      pretil(g,[a[0],y+r,a[1]],[b[0],y+r,b[1]],.453,h,c)
  }
  for(const [x,z] of macetas)maceta(g,x,z)
  jardinAlto(g)
}
