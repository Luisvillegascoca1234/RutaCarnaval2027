import { cantor, pareja } from './broncesFaro'
import { explanada, rasanteFaro } from './pisoConchupata'
import { barrera, cal, guinda, lados, pretil, rojo } from './piezasConchupata'

const dorado=0xe0a344, piedra=0xdecfb5, agua=0x709397
const fuente=[-45.392,9.407], grupo=[-57.875,24.817]
const [s,d]=fuente
const {sin,cos,PI}=Math
const p=(i,h,r)=>[s+r*cos(i*PI/24),explanada+h,d+r*sin(i*PI/24)]

export function limitesMonumentos(disco){
  disco(...fuente,2.419)
  barrera(disco,[grupo[0]-.153,grupo[1]-.62],[grupo[0]+.154,grupo[1]+.62],.573)
}

// El músico se apoya sobre una peana adelantada. La media luna
// blanca cierra el fondo del vaso hacia Presidente Montes.
function surtidor(g){
  const {caja,paño}=g
  const y=explanada
  for(let i=0;i<48;i++){
    const banda=(a,r,b,t,col)=>paño(p(i,a,r),p(i+1,a,r),p(i+1,b,t),p(i,b,t),col)
    banda(-.078,2.424,.24,2.424,guinda)
    banda(.24,2.424,.24,2.207,rojo)
    banda(.24,2.207,.089,2.207,guinda)
    banda(.089,2.207,.089,0,i%4?agua:0x769ca1)
    if(i<11||i>=35)continue
    const h=.367+.547*sin((i-11)*PI/24)
    const t=.367+.547*sin((i-10)*PI/24)
    for(const r of [2.091,1.814])
      paño(p(i,.089,r),p(i+1,.089,r),p(i+1,t,r),p(i,h,r),piedra)
    paño(p(i,h,1.814),p(i+1,t,1.814),p(i+1,t,2.091),p(i,h,2.091),cal)
    if(i===11||i===34){
      const j=i===11?i:i+1
      paño(p(j,.089,1.814),p(j,.089,2.091),p(j,.367,2.091),p(j,.367,1.814),cal)
    }
  }
  for(let i=0;i<36;i++){
    const a=[s+.223,y+.159,d]
    const q=(j,r,h)=>[a[0]+r*cos(j*PI/18),y+h,d+r*sin(j*PI/18)]
    paño(q(i,1.31,.143),q(i+1,1.31,.143),q(i+1,1.31,.024),q(i,1.31,.024),piedra)
    paño(q(i,1.31,.143),q(i+1,1.31,.143),a,a,cal)
  }
  for(const [h,b,a,t,c] of [[.249,1.167,.229,1.539,dorado],[.788,.849,.869,1.093,cal],
    [1.294,.973,.154,1.237,dorado],[1.463,1.193,.189,1.702,0xf0bd60],[1.582,1.059,.057,1.539,0x5a4631]])
    caja(s+.178,y+h,d,b,a,t,c,.139)
  caja(s+.621,y+.819,d-.059,.054,.512,.798,0x5e4734,.139)
  for(let i=0;i<3;i++)caja(s+.654,y+.904-.092*i,d-.066,.018,.033,.412-i*.044,0xbb925b,.139)
  cantor(g,s+.22,y+1.612,d-.138)
}

function doblePeana(g){
  const [x,z]=grupo,y=rasanteFaro(x,z)
  for(const i of lados){
    const a=x+i*.079,b=z+i*.563
    g.caja(a,y+.468,b,.451,1.799,.469,dorado,.14)
    g.caja(a,y+.085,b,.551,.271,.556,guinda,.14)
    g.caja(a,y+1.336,b,.539,.141,.535,dorado,.14)
  }
  for(const [h,r,t,c] of [[1.417,.211,.17,guinda],[1.546,.119,.1,rojo],[1.636,.071,.055,0x72432e]])
    pretil(g,[x-.138,y+h,z-.989],[x+.138,y+h,z+.989],1.079+r,t,c)
  pareja(g,x,y+1.634,z)
}

export function monumentosFaro(g){
  surtidor(g)
  doblePeana(g)
}
