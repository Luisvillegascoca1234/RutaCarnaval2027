import { parqueAvaroa as nivel } from './pisoAvaroa'
import { asiento, barrera, cal, hierro, lados, rojo } from './piezasConchupata'

const metal=0xa7a79c,luz=0xffedbd,verde=0x335744
const {sin,cos,PI}=Math
const luces=[
  [18.934,37.107],[12.481,30.293],[18.287,9.738],[18.915,-8.533],[14.187,-29.193],
  [1.346,-18.329],[-12.021,-28.669],[-18.232,-9.684],[-26.864,-4.631],
  [-23.623,7.611],[-17.223,23.787],[.533,17.935],[3.338,8.056],
]
const globos=[[-8.931,-4.587,6.547],[-.197,.156,6.647],[-16.814,5.387,4.623],[-7.279,-15.338,4.891]]
const bancos=[
  [5.581,11.677,-2.912],[-9.424,11.714,1.367],[-10.621,-9.288,-1.064],
  [14.732,-16.819,.734],[2.833,-16.041,3.068],[-21.533,4.997,.147],
  [17.649,35.338,2.222],[-30.584,.828,-1.073],[-1.387,5.621,-.686],
]
const cestos=[[18.863,36.636,-1.227],[13.146,-16.149,.731],[-10.102,13.358,1.791],[-19.724,4.674,.167]]

export function limitesMobiliario(disco){
  for(const [x,z] of [...luces,...globos,...cestos])disco(x,z,.253)
  for(const [x,z,a] of bancos){
    const q=k=>[x+k*cos(a),z-k*sin(a)]
    barrera(disco,q(-.673),q(.673),.337)
  }
}

function lampara(g,x,z,h){
  const y=nivel(x,z),t=h??4.32,c=h?0xaf8438:metal
  g.tubo(x,y+t/2,z,.055,t,c)
  g.tubo(x,y+.489,z,.089,.96,c)
  for(const b of [.183,.94,t-.169])g.tubo(x,y+b,z,.115,.084,c)
  if(h){
    g.globo(x,y+t+.16,z,.294,cal,.28)
    g.tubo(x,y+t+.154,z,.295,.04,hierro)
    g.globo(x,y+t+.383,z,.145,verde,.099)
    return
  }
  const p=(j,r,b)=>[x+r*cos(PI*j/6),y+t+b,z+r*sin(PI*j/6)]
  for(let j=0;j<12;j++){
    g.paño(p(j,.087,0),p(j+1,.087,0),p(j+1,.373,.296),p(j,.373,.296),j%2?cal:luz)
    g.paño(p(j,.375,.302),p(j+1,.375,.302),p(j+1,0,.386),p(j,0,.386),metal)
  }
}

function papelera({caja,tubo,viga},x,z,giro){
  const y=nivel(x,z)
  const p=(s,h,d)=>[x+s*cos(giro)+d*sin(giro),y+h,z-s*sin(giro)+d*cos(giro)]
  for(const k of lados){
    const a=k*.28
    tubo(...p(a,.552,0),.031,1.115,rojo)
    viga(p(a,1.082,0),p(0,1.154,0),.049,rojo)
    viga(p(a,.62,0),p(0,.62,0),.066,rojo)
  }
  caja(...p(0,.665,0),.461,.538,.393,0xc33d32,giro)
  caja(...p(0,.939,0),.482,.026,.402,rojo,giro)
  caja(...p(0,.957,0),.432,.019,.352,0x4d3632,giro)
  for(const d of lados)for(let i=-2;i<=2;i++)caja(...p(i*.079,.664,d*.199),.017,.438,.013,0xdf5649,giro)
}

export function farolesAvaroa(g){
  for(const p of [...luces,...globos])lampara(g,...p)
  for(const [x,z,a] of bancos)asiento(g,x,nivel(x,z)+.025,z,a)
  for(const p of cestos)papelera(g,...p)
}
