import { explanada as suelo, murosFaro } from './pisoConchupata'
import { barrera, cal, guinda, hierro, marfil, piedra, pretil, roca, rojo } from './piezasConchupata'
import { balaustrada } from './terrazaFaro'

const {oeste:O}=murosFaro
const mamposteria=0x847866
const azul=0x79a2b4, metal=0xa3a29c, agua=0xb5d5d4
const fondo=suelo+.125, borde=suelo+.466, pedestal=suelo+2.174
// Estanque 554405107 y murete 554405105. Extremo de cada sección
// contra la roca y contra la plaza. El vaso rodea el saliente sur.
const filas=[
  [-5.96,-20.124,-16.976],[-5.721,-20.648,-17.082],[-5.315,-21.078,-17.207],
  [-4.834,-21.351,-17.296],[-4.246,-21.464,-17.52],[-1.963,-21.42,-18.016],
  [.43,-21.372,-17.721],[3.449,-21.329,-17.24],[5.414,-21.304,-16.757],
  [7.325,-21.284,-15.858],[8.266,-21.276,-14.915],[9.143,-21.267,-13.608],
  [9.746,-21.157,-13.543],[10.392,-20.865,-13.484],[10.821,-20.454,-13.461],
  [11.105,-19.976,-13.424],[11.785,-13.374,-13.37],
]
const barras=[[[-13.3,12.824],[-11.494,12.877]],[[-9.153,12.935],[9.763,13.391]]]

export function limitesEstanque(disco){
  for(const [a,b] of barras)barrera(disco,a,b)
  for(let i=1;i<filas.length;i++){
    const [z,x]=filas[i-1],[d,s]=filas[i]
    barrera(disco,[x,z],[s,d],.366)
  }
  barrera(disco,[-20.153,-5.96],[-16.98,-5.96])
  barrera(disco,[-16.98,-5.96],[O,-8.338])
  barrera(disco,[-13.378,11.783],[-13.298,12.824])
  barrera(disco,[-13.573,9.118],[O,8.765])
  for(let z=-5.12;z<8.39;z+=1.358){
    for(let x=-20.364;x< O-.23;x+=1.386)disco(x,z,1.07)
  }
  for(const z of [9.243,10.608])
    for(let s=-19.72;s< -13.65;s+=1.367)disco(s,z,.998)
}

// El vaso se ve blanco con el interior azul claro y los surtidores
// apagados en la vista aérea de día. Las toberas se apoyan en el fondo.
function vaso(g){
  const pared=(a,b)=>{
    const A=[a[0],borde,a[1]],B=[b[0],borde,b[1]]
    pretil(g,A,B,.266,.533,marfil)
    pretil(g,[A[0],borde+.047,A[2]],[B[0],borde+.047,B[2]],.333,.058,cal)
    pretil(g,[A[0],borde-.034,A[2]],[B[0],borde-.034,B[2]],.284,.073,guinda)
    if(Math.hypot(a[0]-b[0],a[1]-b[1])<.42)return
    const p=(h,x)=>[x[0],borde+h,x[1]]
    g.viga(p(.482,a),p(.482,b),.034,hierro)
    g.viga(p(.12,a),p(.12,b),.026,hierro)
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.929)
    for(let i=0;i<n;i++)
      g.tubo(a[0]+(b[0]-a[0])*i/n,borde+.265,a[1]+(b[1]-a[1])*i/n,.025,.469,hierro)
  }
  pared([-16.976,-5.96],[-20.124,-5.96])
  for(let i=1;i<filas.length;i++){
    const [a,s,t]=filas[i-1],[b,u,v]=filas[i]
    g.paño([s,fondo,a],[u,fondo,b],[v,fondo,b],[t,fondo,a],i%4?agua:0xb3d2d5)
    pared([s,a],[u,b])
    g.paño([t,fondo,a],[v,fondo,b],[v,borde,b],[t,borde,a],azul)
    pretil(g,[t,borde,a],[v,borde,b],.133,.087,0x648597)
  }
  const surtidor=(x,z,r)=>{
    g.tubo(x,fondo+.025,z,r,.05,0x889594)
    g.tubo(x,fondo+.068,z,.034,.108,hierro)
  }
  for(let j=0;j<16;j++)surtidor(-20.08+.016*j,-4.684+.964*j,j%4===0?.136:.082)
  for(let j=0;j<5;j++)surtidor(-18.539+1.064*j,9.798+.079*j,.088)
  for(const z of [-.851,5.381,9.108])surtidor(-18.958,z,.228)
}

// Peana de las cuatro astas. Se distinguen dos escalerillas de servicio
// en la cara que da a Montesinos y una segunda veta hasta la terraza.
function astas(g){
  const {caja,tubo,paño}=g
  roca(g,[O,8.954],[O,-8.344],suelo-.01,
    [1.59,2.027,2.412,2.734,2.614,2.523,2.829,3.386,3.247,3.836,3.573,3.674,3.149,
      3.625,3.478,3.155,3.739,3.124,3.411,3.627,3.13,2.769,2.815,1.717,.843],3.412,7391)
  const curva=[[-10.749,6.879],[-14.526,6.455],[-16.116,4.822],[-16.993,1.68],
    [-17.361,-1.924],[-16.523,-5.109],[-15.611,-6.544],[O,-7.912]]
  const h=pedestal-fondo
  for(let i=1;i<curva.length;i++){
    const a=curva[i-1],b=curva[i]
    roca(g,a,b,fondo-.034,[h,h,h,h,h,h,h],i===1?.966:.78,7521+37*i)
    const l=[a[0],pedestal,a[1]],r=[b[0],pedestal,b[1]]
    paño(l,r,[O,pedestal,r[2]],[O,pedestal,l[2]],0xc9b388)
    pretil(g,[a[0],pedestal+.097,a[1]],[b[0],pedestal+.097,b[1]],.268,.227,guinda)
    pretil(g,[a[0],pedestal+.139,a[1]],[b[0],pedestal+.139,b[1]],.293,.049,marfil)
  }
  for(const [j,[x,z]] of [[-15.174,5.587],[-13.423,6.576]].entries()){
    for(let k=0;k<11;k++){
      const y=(11-k)*h/11
      // El costado es mampostería; la huella, losa.
      caja(x+.132*k,fondo+y/2-.03,z+.294*k,j?.986:1.527,y-.06,.398,mamposteria,.42)
      caja(x+.132*k,fondo+y-.03,z+.294*k,j?1.02:1.56,.06,.42,piedra,.42)
    }
  }
  for(let i=0;i<4;i++){
    const x=-14.331,z=-4.442+1.532*i
    caja(x,pedestal+.16,z,.62,.32,.616,piedra)
    caja(x,pedestal+.345,z,.717,.087,.738,cal)
    tubo(x,pedestal+2.723,z,.036,4.696,metal)
    tubo(x,pedestal+.762,z,.063,.762,hierro)
    g.globo(x,pedestal+5.117,z,.059,0xb99c64)
    g.viga([x,pedestal+5.033,z],[x-.14,pedestal+1.043,z-.061],.011,0xa69a86)
  }
  sillaresBajos(g)
}

function sillaresBajos(g){
  for(const [a,b] of barras){
    const d=(b[0]-a[0])/2
    roca(g,b,a,suelo-.03,Array.from({length:Math.ceil(d*3)+1},(_,j)=>.117+.274*Math.abs(Math.sin(j*1.484))),.38,691)
    balaustrada(g,a,b,suelo+.12)
  }
  balaustrada(g,[-13.381,11.732],[-13.3,12.824],suelo+.118)
}

export function estanqueFaro(g){
  vaso(g)
  astas(g)
}
