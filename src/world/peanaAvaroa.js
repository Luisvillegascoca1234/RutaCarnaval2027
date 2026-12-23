import { bustoAvaroa } from './broncesFaro'
import { lados, pretil } from './piezasConchupata'
import { parqueAvaroa as nivel, terrenoAvaroa } from './pisoAvaroa'

const {sin,cos,PI}=Math
const x=-4.26,z=-3.02,y=nivel(x,z)+terrenoAvaroa(x,z)
const rojo=0x993d32,ocre=0xd09a39,oro=0xe8b553,bronce=0x986338
const radio=3.001
const p=(a,r,h,w=0)=>[x+r*cos(a)-w*sin(a),y+h,z+r*sin(a)+w*cos(a)]

// Pedestal en 5350577850. Los tres pies carmesí son más anchos hacia
// el interior del jardín. Las vigas pasan de largo en el encuentro.
function apoyo({paño},a){
  const hilera=(r,t,h,b)=>[p(a,r,h,-b),p(a,r,h,b),p(a,t,h,b),p(a,t,h,-b)]
  const fuste=(l,r,c,d)=>{
    for(let j=0;j<4;j++)paño(l[j],l[(j+1)%4],r[(j+1)%4],r[j],j%2?d:c)
    paño(...r,c)
  }
  const base=hilera(2.659,.534,.1,.328)
  const canto=hilera(2.476,.534,.739,.317)
  fuste(base,canto,rojo,0x843b30)
  const remate=[p(a,2.25,1.416,-.279),p(a,2.25,1.416,.279),p(a,.534,.759,.315),p(a,.534,.759,-.315)]
  fuste(canto,remate,rojo,0x8b3a31)
  const pata=hilera(2.417,1.846,.953,.257),fin=hilera(-.137,-.617,6.641,.191)
  fuste(pata,fin,oro,ocre)
  paño(p(a,2.431,.892,-.161),p(a,2.431,.892,.161),p(a,2.326,1.21,.161),p(a,2.326,1.21,-.161),bronce)
}

function plataforma(g){
  const pin=(i,r,h)=>p(i*PI/18,r,h)
  for(let i=0;i<36;i++){
    for(const [r,h,b,v,c] of [[1.098,6.63,1.109,6.788,ocre],[1.109,6.788,1.032,6.845,oro],
      [1.032,6.845,0,6.845,ocre],[0,6.63,1.098,6.63,bronce]])
      g.paño(pin(i,r,h),pin(i+1,r,h),pin(i+1,b,v),pin(i,b,v),c)
  }
  g.tubo(x,y+6.889,z,.332,.107,bronce)
  bustoAvaroa(g,x,y+6.937,z)
}

function jardin(g){
  const a=i=>i*PI/18
  const punto=(i,h)=>{
    const [s,,d]=p(a(i),radio,0)
    return [s,nivel(s,d)+terrenoAvaroa(s,d)+h,d]
  }
  g.verde.parche(Array.from({length:18},(_,i)=>punto(i*2,.13)),{desgaste:.14,seco:.28})
  for(let i=0;i<36;i++){
    pretil(g,punto(i,.181),punto(i+1,.181),.176,.226,rojo)
    const q=t=>p(a(i+t),radio,.168+1.47*t*(1-t))
    for(let j=0;j<4;j++)g.viga(q(j/4),q((j+1)/4),.019,0x697335)
    if(i%6<3)continue
    for(const v of lados){
      const m=a(i+v*.205),r=2.095+v*.316
      if(v>0)g.verde.recortado(...p(m,r,.1),[.3,.5,.29],{especie:'ligustro'})
      else g.verde.flores(...p(m,r,.12),.29,.4,i%2?0xd9b23f:0xc4494a)
    }
  }
}

export function monumentoAvaroa(disco){
  disco(x,z,radio+.066)
  return g=>{
    jardin(g)
    for(let i=0;i<3;i++)apoyo(g,-.511+i*2*PI/3)
    plataforma(g)
  }
}
