import { random } from './path'
import { altitude } from './grade'
import { pilaRancheria } from './pilaRancheria'
import { elevar } from './piezasConchupata'
import { limitesMercado, mercadoRancheria } from './mercadoRancheria'

const {sin,cos,PI}=Math
const angulo=-.09724, centro=[22.78,22.2]
const laton=0x90784f, oliva=0x575740, crema=0xefe8d7, hierro=0x475c49
const flores=[0xc94244,0xecc555,0xf2d981,0xe4dbbf,0xd36b42]
const pares=[-1,1]

// El cero es el bordillo de León con Soria. Los quioscos ocupan el
// borde norte y la mitad sur del oeste. Las diagonales quedan libres.
const jardines=[
  [[8.84,7.24],[20.93,7.24],[20.93,15.59],[18.67,16.52]],
  [[5.51,9.17],[16.46,18.24],[15.91,20.39],[5.51,20.39]],
  [[5.51,24.02],[16.31,24.02],[17.24,26.27],[5.51,34.25]],
  [[8.13,36.39],[18.94,27.98],[20.93,28.91],[20.93,36.39]],
  [[24.64,36.39],[24.64,28.91],[26.85,28.13],[37.98,36.39]],
  [[39.96,34.25],[28.67,26.47],[29.35,24.02],[39.96,24.02]],
  [[39.96,20.39],[29.46,20.39],[28.73,18.13],[39.96,9.27]],
  [[36.73,7.24],[26.78,16.56],[24.64,15.72],[24.64,7.24]],
]
const arboles=[
  [7.18,12.41,11.7,'pine'],[7.01,18.01,6.21],[13.51,18.84,5.9],
  [12.85,8.31,6.2],[17.97,8.96,6.83],[19.69,14.31,5.9],
  [27.16,9.21,5.46],[31.61,8.56,6.55],[26.36,13.95,6.37],
  [38.97,12.97,6.14],[38.41,18.77,6.62],[32.52,18.85,5.73],
  [7.2,25.61,7.57],[7.01,31.12,6.13],[12.73,25.17,5.88],
  [13.09,34.98,6.46],[18.92,34.62,6.74],[19.48,30.91,6.29],
  [26.11,30.81,6.75],[27.52,35.11,7.46],[32.82,35.69,5.81],
  [38.68,30.79,6.07],[38.97,25.26,6.83],[33.23,25.38,6.51],
  [43.35,13.69,9.71,'bare'],[43.31,28.49,10.57,'bare'],
  [10.97,38.73,8.43,'bare'],[28.48,39.24,8.72,'thin'],[3.42,15.48,7.41,'bare'],
]
const luces=[[3.52,5.42],[22.77,5.92],[42.11,5.33],[42.4,37.06],[4.03,36.73],
  [18.32,17.8],[27.33,17.82],[18.32,26.56],[27.31,26.49]]
const bancos=[[9.83,20.87,-1],[35.84,20.87,-1],[9.87,23.56,1],[35.43,23.56,1],
  [15.13,36.87,-1],[30.93,36.89,-1],[15.02,6.72,1],[30.65,6.72,1]]

function fila(a,b,paso,f) {
  const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/paso)
  for(let j=0;j<n;j++)f(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,j)
}

function parterre({viga,caja,verde},p,r) {
  const cx=p.reduce((s,a)=>s+a[0],0)/4,cz=p.reduce((s,a)=>s+a[1],0)/4
  verde.parche(p.map(([x,z])=>[x,.3,z]),{desgaste:.2+.22*r(),seco:.3+.4*r(),troncos:arboles.map(([x,z])=>[x,z,1.1])})
  for(const [i,a] of p.entries()){
    const b=p[(i+1)%4]
    viga([a[0],.213,a[1]],[b[0],.213,b[1]],.223,0xbfb29b)
    for(const y of [.443,.637,.934])viga([a[0],y,a[1]],[b[0],y,b[1]],.029,hierro)
    fila(a,b,.269,(x,z,j)=>{
      const palo=!(j%6),w=palo?.053:.02
      caja(x,.664,z,w,palo?.861:.705,w,hierro)
    })
    // Setos y lechos de flores bajos. En las esquinas se alcanza a
    // ver la pileta por encima de las rejas desde ambas calles.
    const color=flores[Math.floor(r()*flores.length)]
    fila(a,b,i===1?1.5:1.05,(x,z,j)=>{
      const u=x+(cx-x)*.203,v=z+(cz-z)*.203
      if(i!==1 && j%3)verde.flores(u,.29,v,.3+.1*r(),.34+.12*r(),color)
      else if(j%2)verde.vaso(u,.28,v,.62+.3*r())
      else verde.recortado(u,.28,v,[.5+.12*r(),.42+.16*r(),.4],{especie:'ligustro',forma:3.4,giro:Math.atan2(a[1]-b[1],b[0]-a[0])})
    })
  }
}

function candelabro({globo,tubo,viga},x,z) {
  tubo(x,.478,z,.187,.7,oliva)
  tubo(x,2.176,z,.079,3.249,laton)
  for(const y of [.328,.701,.827,2.612,3.187,3.723])tubo(x,y,z,.124,.096,oliva)
  for(let i=0;i<5;i++) {
    const a=i*PI/2,r=i===4?0:.62
    const h=r?3.583:4.022, u=x+r*cos(a),v=z+r*sin(a)
    if(r) {
      const p=j=>[x+r*sin(j*PI/10)*cos(a),3.356-.653*cos(j*PI/10),z+r*sin(j*PI/10)*sin(a)]
      for(let j=0;j<5;j++)viga(p(j),p(j+1),.037,laton)
      viga([x,3.19,z],[u,3.259,v],.039,oliva)
    }
    tubo(u,h-.246,v,.109,.158,laton)
    globo(u,h,v,.263,crema,.288)
    tubo(u,h,v,.271,.017,0xa19e88)
    tubo(u,h+.298,v,.079,.084,laton)
  }
}

export function plazaRancheria(conjunto,banco) {
  conjunto(-729.56,528.25,angulo,(bloqueo,plantar)=>{
    bloqueo(...centro,4.246)
    limitesMercado(bloqueo)
    for(const p of jardines)for(const [i,a] of p.entries())
      fila(a,p[(i+1)%4],.368,(x,z)=>bloqueo(x,z,.312))
    for(const [x,z,h,tipo] of arboles)plantar(x,z,h,tipo||'copa')
    for(const [x,z] of luces)bloqueo(x,z,.327)
    for(const [x,z] of bancos)for(let i=-2;i<=2;i++)bloqueo(x+.433*i,z,.431)
    return g=>{
      const r=random(174934)
      for(const p of jardines)parterre(g,p,r)
      for(const [x,z] of arboles)g.tubo(x,.733,z,.184,1.168,crema)
      for(const [x,z] of luces)candelabro(g,x,z)
      for(const p of bancos)banco(g,...p)
      // Guardas de losa rosada que siguen el perímetro de la pila.
      for(const s of pares){
        const p=i=>[centro[0]+(4.99+s*.118)*cos(i*PI/28),.126,centro[1]+(4.99+s*.118)*sin(i*PI/28)]
        for(let i=0;i<56;i++)g.viga(p(i),p(i+1),.043,0xa17158)
      }
      mercadoRancheria(g,r)
    }
  })
  // La plaza baja medio metro de un lado al otro de la pila. El vaso va
  // a nivel y la primera hilada de piedra absorbe la diferencia.
  const [x,z]=[
    -729.56+centro[0]*cos(angulo)-centro[1]*sin(angulo),
    528.25+centro[0]*sin(angulo)+centro[1]*cos(angulo),
  ]
  conjunto(x,z,angulo,()=>g=>pilaRancheria(elevar(g,altitude(x,z)+.11),0,0),{cotaAbsoluta:true})
}
