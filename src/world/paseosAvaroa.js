import { random } from './path'
import { mezclaDe } from './jardineria'
import {
  accesosAvaroa, arranqueAvaroa as pie, aceraAvaroa as acera, norteAvaroa, surAvaroa,
  parqueAvaroa as nivel, retiroAvaroa as borde,
} from './pisoAvaroa'
import { barrera, cal, pretil, dividir } from './piezasConchupata'

const piedra=0xb2a48f, blanco=0xede1ca, rojo=0xab4234, gris=0x8b806f
const cesped=0x7f903d, oscuro=0x616e3b, musgo=0x85934f, sombra=0x575939
const arriba=([x,z],h=0)=>[x,nivel(x,z)+h,z]
const frente=([x,z],h=0)=>[x,acera+h,z]
const esquina=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const [[norte,finNorte],[sur,finSur]]=accesosAvaroa
const linderos=[
  [[-21,norteAvaroa(-21)],[borde,norteAvaroa(borde)]],
  [[borde,norteAvaroa(borde)],[borde,norte]],
  [[borde,finNorte],[borde,-3.417]],
  [[borde,3.471],[borde,sur]],
  [[borde,finSur],[borde,surAvaroa(borde)]],
  [[borde,surAvaroa(borde)],[3.05,surAvaroa(3.05)]],
]

// A ambos lados del puente llegan los paseos 554405050 y 554405052.
// Las dos curvas siguientes dejan el desvío de 554405061 hacia las
// gradas de La Plata y el paso sur entre el teatro y los árboles.
const jardines=[
  [musgo,[[-19.2,-34.5],[7,-38.1],[16.7,-38.7],[18.9,-37.7],[16.7,-35.6],
    [11.7,-31.4],[3,-24.8],[-2.7,-20.5],[-5.6,-21.9],[-14.1,-29.2]]],
  [cesped,[[19.7,-29.9],[19.8,-10.1],[16.62,-11.26],[15.41,-14.3],[10.7,-17.51],
    [3.51,-18.615],[2.451,-20.621],[8.91,-25.211],[17.73,-32]]],
  [oscuro,[[-21.6,-32.1],[-5.4,-17.6],[-5.8,-12.9],[-8.86,-9.644],[-14.7,-6.87],
    [-20.1,-4.74],[-23.42,-11.324],[-25.72,-21.65]]],
  [cesped,[[1.56,-15.355],[7.739,-15.36],[12.483,-12.573],[15.472,-7.291],[14.272,-5.081],
    [11.618,-5.438],[9.59,-7.627],[5.72,-8.495],[3.583,-6.74],[2.332,-3.41],[.428,-3.94],[-.293,-10.61]]],
  [musgo,[[.897,2.19],[2.354,4.412],[5.112,7.93],[9.621,8.685],[14.438,5.664],[15.994,5.668],
    [15.378,8.427],[12.131,10.743],[7.82,11.287],[4.143,10.34],[1.9,8.256],[.631,5.213]]],
  [oscuro,[[-6.604,4.216],[-3.648,4.56],[-1.057,8.073],[-.952,11.73],[-5.441,14.337],
    [-8.566,12.481],[-9.37,8.237],[-8.263,5.325]]],
  [musgo,[[19.41,7.284],[19.397,34.728],[18.069,35.77],[2.458,14.521],[5.216,13.482],
    [10.772,13.931],[15.844,11.693]]],
  [cesped,[[-6.355,18.224],[-1.931,15.772],[.32,15.89],[14.756,35.841],[4.632,29.137],
    [-1.761,25.378],[-8.186,23.262],[-10.662,21.461]]],
  [oscuro,[[-12.237,6.69],[-11.862,12.697],[-10.578,16.807],[-17.622,23.959],
    [-22.48,23.813],[-30.86,16.068],[-33.036,12.420],[-27.778,8.358],[-20.952,5.77],[-15.671,4.215]]],
  [sombra,[[-27.839,-20.3],[-23.966,-6.823],[-24.823,.414],[-33.382,7.537],[-34.581,6.219]]],
]
function contorno(lista){
  return lista.flatMap((p,i)=>{
    const q=lista[(i+1)%lista.length],dist=Math.hypot(q[0]-p[0],q[1]-p[1])
    const f=Math.min(.285,1.274/dist),n=Math.ceil(dist/2.446)
    return Array.from({length:n+1},(_,j)=>esquina(p,q,f+(1-f*2)*j/n))
  })
}
const parterres=jardines.map(([color,pts])=>{
  const anillo=contorno(pts)
  const suma=anillo.reduce(([a,b],[x,z])=>[a+x,b+z],[0,0])
  return {color,anillo,centro:suma.map(u=>u/anillo.length)}
})
const filas=[
  [-31.57,4.539,15.352,'pine'],[-29.91,-4.244,16.957,'pine'],[-20.218,-13.52,14.627,'pine'],
  [-17.179,-21.196,10.642,'copa'],[-15.436,-12.712,12.726,'thin'],[-12.973,-24.65,9.367,'pruned'],
  [-5.964,-29.78,15.438,'pine'],[.455,-31.733,12.931,'frondoso'],[6.124,-34.5,10.114,'copa'],
  [13.507,-24.113,11.71,'thin'],[16.228,-19.856,10.958,'pruned'],[8.192,-20.661,8.343,'copa'],
  [-15.762,12.116,11.126,'thin'],[-20.427,17.822,13.61,'pine'],[-24.832,12.415,16.238,'copa'],
  [-5.526,9.221,7.65,'pruned'],[4.983,-11.062,8.789,'copa'],[16.369,22.643,7.819,'pruned'],
  [.723,21.436,7.366,'copa'],[-3.137,22.664,9.154,'pine'],[5.521,25.783,10.375,'thin'],
]
const copasNorte=Array.from({length:13},(_,i)=>{
  const s=-3.173+i*1.756
  return [s,norteAvaroa(s)+1.434+(i===12?.728:0)]
})
const alcorques=[
  [[22.27,-29.42],[23.673,-7.831],[[.249,10.793,'copa'],[.637,6.345,'thin']]],
  [[23.496,7.157],[23.78,36.471],[[.063,6.23,'bare'],[.383,13.759,'copa'],[.818,12.831,'thin']]],
]

// El borde tiene una verja continua. Cubrir también el interior para
// que al pulsar en el césped se elija el camino más próximo. Por filas
// se respetan los recortes cóncavos de los dos jardines del estanque.
function cerrarJardin(disco,anillo){
  const filas=anillo.map(p=>p[1]),fin=Math.max(...filas)
  for(let d=Math.min(...filas)+.231;d<fin;d+=.539){
    const cortes=[]
    for(let i=0,j=anillo.length-1;i<anillo.length;j=i++){
      const [a,b]=anillo[j],[x,z]=anillo[i]
      if((b>d)!==(z>d))cortes.push(a+(x-a)*(d-b)/(z-b))
    }
    cortes.sort((a,b)=>a-b)
    for(let i=1;i<cortes.length;i+=2){
      const a=cortes[i-1],b=cortes[i]
      if(b-a<.427)continue
      barrera(disco,[a+.196,d],[b-.196,d],.409)
    }
  }
}

export function limitesPaseos(disco,arbol){
  for(const [a,b] of linderos)barrera(disco,a,b,.423)
  for(const [a,b] of accesosAvaroa)for(const d of [a,b])barrera(disco,[borde,d],[pie,d],.377)
  for(const {anillo} of parterres){
    for(let j=0;j<anillo.length;j++)barrera(disco,anillo[j],anillo[(j+1)%anillo.length],.281)
    cerrarJardin(disco,anillo)
  }
  for(const [a,b] of [[-29.63,-11.278],[9.105,34.704]])barrera(disco,[19.816,a],[19.839,b],.649)
  for(const [a,b,plantas] of alcorques){
    barrera(disco,a,b,.596)
    for(const [t,h,tipo] of plantas)arbol(...esquina(a,b,t),h,tipo)
  }
  for(const [s,d] of copasNorte)disco(s,d,.478)
  for(const p of filas)arbol(...p)
}

function base(g){
  // Subdividir en las líneas donde cambia el nivel. Una sola losa
  // salvaría en diagonal la transición entre la plaza y el estanque.
  for(let i=0;i<20;i++){
    const a=-21+(borde+21)*i/20,b=-21+(borde+21)*(i+1)/20
    const z=(x,k)=>k===-18?norteAvaroa(x):k===18?surAvaroa(x):1.97*k
    for(let j=-18;j<18;j++){
      const p=(x,k)=>arriba([x,z(x,k)])
      g.paño(p(a,j),p(a,j+1),p(b,j+1),p(b,j),(i+j)%6?0xd2c5b2:0xcebfa9)
    }
  }
  for(const [a,b] of linderos){
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/1.819)
    for(let i=0;i<n;i++){
      const p=esquina(a,b,i/n),q=esquina(a,b,(i+1)/n)
      pretil(g,arriba(p,.134),arriba(q,.134),.248,1.914,i%3?piedra:0xa69a85)
      pretil(g,arriba(p,.16),arriba(q,.16),.319,.104,rojo)
    }
  }
  for(const [a,b] of accesosAvaroa){
    const paso=(pie-borde)/6
    for(let j=0;j<6;j++){
      const x=pie-j*paso,y=acera+(nivel(borde,a)-acera)*(j+1)/6
      g.caja(x-paso/2,y-.107,(a+b)/2,paso+.007,.214,b-a,j%2?0xb2a492:0xbbaa96)
      g.caja(x,y-.022,(a+b)/2,.061,.060,b-a,blanco)
    }
    for(const z of [a,b]){
      const p=[borde,nivel(borde,z)+.226,z],q=[pie,.286,z]
      pretil(g,p,q,.238,1.382,piedra)
      pretil(g,p,q,.257,.104,rojo)
    }
  }
}

// Varillas dobladas en arco. Las cotas de la reja son las del borde
// de cada jardín, incluido el tramo bajo junto a la calzada.
function enrejado(g,a,b,suelo,h,luz=.507){
  const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/luz)
  const punto=(t,y)=>suelo(esquina(a,b,t),y)
  for(let i=0;i<n;i++){
    const u=t=>(i+t)/n
    for(let j=0;j<4;j++){
      const f=t=>punto(u(t),h+.396*4*t*(1-t))
      const p=f(j/4),q=f((j+1)/4)
      g.paño(p,q,[q[0],q[1]-.026,q[2]],[p[0],p[1]-.026,p[2]],0x50724a)
    }
  }
}

function jardin(g,{centro,anillo,color},orden){
  // La plaza cae hacia la calzada en curva: el suelo la sigue por anillos.
  const filo=anillo.flatMap((a,j)=>{
    const b=anillo[(j+1)%anillo.length],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2)
    return Array.from({length:n},(_,i)=>esquina(a,b,i/n))
  })
  const vueltas=Math.ceil(Math.max(...filo.map(p=>Math.hypot(p[0]-centro[0],p[1]-centro[1])))/2.2)
  const anillos=Array.from({length:vueltas},(_,k)=>filo.map(p=>arriba(esquina(p,centro,Math.min(.985,(k+1)/vueltas)),.135)))
  g.verde.parche(filo.map(p=>arriba(p,.135)),{...mezclaDe(color),anillos,paso:9,desgaste:.18+orden*7%5*.07,troncos:filas.map(([x,z])=>[x,z,1.3]),densidad:2.6})
  for(let j=0;j<anillo.length;j++){
    const a=anillo[j],b=anillo[(j+1)%anillo.length]
    pretil(g,arriba(a,.169),arriba(b,.169),.207,.258,rojo)
    if(orden<6||orden===8)enrejado(g,a,b,arriba,.157,.617)
  }
}

function aceraEste(g,r){
  for(const [n,[a,b]] of alcorques.entries()){
    const orilla=k=>Array.from({length:7},(_,i)=>{const p=esquina(a,b,i/6);return frente([p[0]+.68*k,p[1]],.165)})
    g.verde.lecho(orilla(-1),orilla(1),{desgaste:.36+n%3*.1,seco:.55,troncos:alcorques[n][2].map(([t])=>[...esquina(a,b,t),1])})
    for(let i=0;i<12;i++){
      const p=esquina(a,b,i/12),q=esquina(a,b,(i+1)/12)
      for(const lado of [-1,1]){
        const l=[p[0]+.724*lado,p[1]],t=[q[0]+.724*lado,q[1]]
        pretil(g,frente(l,.148),frente(t,.148),.104,.193,i===0?cal:gris)
        enrejado(g,l,t,frente,.132,.426)
      }
    }
  }
  for(const [a,b] of [[-30.393,-19.626],[7.414,14.397],[18.986,27.961]]){
    // Seto alto contra el muro, con copas sueltas donde se dejó crecer.
    dividir([borde+.266,a],[borde+.266,b],1.35,(s,d,i)=>{
      if(i%4===2)g.verde.vaso(s,.42,d,1.35+.3*r())
      else g.verde.seto([s,.42,d-.72],[s,.42,d+.72],1.02+.16*r(),1.05+.3*r(),{especie:'ligustro'})
    })
  }
  for(const [x,z] of [[-20.47,-19.71],[-6.123,-25.372],[9.515,-34.517],[15.156,-36.718],[9.639,-22.517],
    [-17.782,17.331],[-23.791,14.023],[-28.438,10.199],[-6.573,21.119],[11.467,19.395]]){
    g.verde.vaso(x,nivel(x,z)+.1,z,1.75+r()*.5,{ancho:1.9+r()*.5})
  }
  for(const [s,d] of copasNorte){
    const h=nivel(s,d),ancho=.845+.213*r()
    g.verde.vaso(s,h+.08,d,1.55+r()*.35,{ancho:ancho*1.75})
  }
  // Árboles encalados en la franja baja.
  for(const [a,b,plantas] of alcorques)for(const [t,h] of plantas){
    const [x,z]=esquina(a,b,t)
    g.tubo(x,.769,z,Math.min(.348,h*.028),1.212,0xe4dfd3)
  }
}

export function paseosAvaroa(g){
  base(g)
  parterres.forEach((p,i)=>jardin(g,p,i))
  aceraEste(g,random(546871))
}
