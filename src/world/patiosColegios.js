import { prediosAnglo } from './predioAnglo'

// Espacios abiertos de los colegios del oeste: los patios y canchas del
// Anglo Americano (en predioAnglo.js), el parque Postel con su fuente
// frente a la portada de Murguía y las canchas de arcilla del club de
// tenis entre Sucre, Baptista y Linares.
const lados=[-1,1], {cos,sin,PI,hypot,ceil}=Math
const verde=0x3f6e55, linea=0xf1f0ea

function borde(bloqueo,x,d,X,D,r=.19){
  const n=ceil(hypot(X-x,D-d)/.31)
  for(let i=0;i<=n;i++)bloqueo(x+(X-x)*i/n,d+(D-d)*i/n,r)
}

// Origen en la esquina noroeste del parque, junto a Petot. s hacia
// Camacho y d hacia el cordón de Murguía. La fuente queda frente a la
// reja del colegio, entre dos prados cercados.
function parquePostel(conjunto,banco,farol){
  conjunto(-1389.97,1321.3,.301,(bloqueo,plantar)=>{
    const prados=[[2.6,31.2],[50.6,79.6]], D0=3.2, D1=10.1, fuente=[40.9,5.5]
    for(const [a,b] of prados)
      for(const [x,d,X,D] of [[a,D0,b,D0],[a,D1,b,D1],[a,D0,a,D1],[b,D0,b,D1]])borde(bloqueo,x,d,X,D)
    bloqueo(...fuente,3.25)
    const bancos=[[35,9.2,1],[46.8,9.2,1],[35,1.8,-1],[46.8,1.8,-1],[16.4,11.2,1],[65.6,11.2,1]]
    for(const [s,d] of bancos)for(let i=-2;i<=2;i++)bloqueo(s+.425*i,d,.413)
    const faroles=[[32.4,5.5],[49.4,5.5],[1.4,11.3],[80.8,11.3]]
    for(const [s,d] of faroles)bloqueo(s,d,.3)
    for(const [s,d,h,f] of [[6.2,5.2,11,'pine'],[12.6,8.4,8.6,'bare'],[19,4.8,12.4,'pine'],[25.6,8.1,7.4,'thin'],
      [55.8,5.1,9.6,'bare'],[62.2,8.6,12.6,'pine'],[69,4.9,8.8,'bare'],[75.6,8,11.2,'pine'],[29.6,10.95,6.4,'bare'],[52.4,10.95,6.4,'bare']])
      plantar(s,d,h,f)
    return (g)=>{
      const {caja,tubo,globo,paño}=g
      for(const [a,b] of prados){
        paño([a,.14,D0],[b,.14,D0],[b,.14,D1],[a,.14,D1],0x6f9150)
        for(const [x,d,X,D] of [[a,D0,b,D0],[a,D1,b,D1],[a,D0,a,D1],[b,D0,b,D1]]){
          caja((x+X)/2,.52,(d+D)/2,Math.abs(X-x)+.04,.04,Math.abs(D-d)+.04,verde)
          caja((x+X)/2,.22,(d+D)/2,Math.abs(X-x)+.04,.04,Math.abs(D-d)+.04,verde)
          const n=ceil(hypot(X-x,D-d)/1.2)
          for(let i=0;i<=n;i++)caja(x+(X-x)*i/n,.3,d+(D-d)*i/n,.045,.5,.045,verde)
        }
        for(let s=a+2.2;s<b-1.5;s+=4.6)caja(s,.42,D0+.7,1.9,.84,.8,0x4d6b3a)
      }
      // Pila circular de borde blanco con franja azul y la fuente de
      // bronce verde de dos platos, como en la panorámica de 2015.
      const [fs,fd]=fuente, bronce=0x3e7a62
      anillo(g,fs,fd,3,0,.62,.3,0xeeeae0)
      anillo(g,fs,fd,3.16,.2,.18,.02,0x3f7fb5)
      disco(g,fs,fd,2.86,.48,0x7fa9b5)
      prisma(g,fs,fd,.5,.48,.82,bronce)
      anillo(g,fs,fd,.8,1.12,.2,.5,0x356b55,16)
      anillo(g,fs,fd,1.25,1.26,.16,.08,bronce,20)
      disco(g,fs,fd,1.22,1.38,0x8fb6be,20)
      prisma(g,fs,fd,.2,1.3,1,bronce)
      anillo(g,fs,fd,.62,2.26,.12,.06,bronce,14)
      disco(g,fs,fd,.6,2.36,0x8fb6be,14)
      prisma(g,fs,fd,.12,2.3,.62,bronce)
      prisma(g,fs,fd,.2,2.92,.26,bronce)
      for(const [s,d,k] of bancos)banco(g,s,d,k)
      for(const [s,d] of faroles)farol(g,s,d)
    }
  })
}

// Canchas de arcilla con red, líneas y cerco alto de postes verdes.
// Formas redondas a partir de cajas giradas y abanicos de paños: la
// geometría de cilindro de los conjuntos es hexagonal.
function anillo(g,s,d,r,y0,h,grosor,col,n=28){
  for(let i=0;i<n;i++){
    const t=(i+.5)*2*PI/n
    g.caja(s+r*cos(t),y0+h/2,d+r*sin(t),2*PI*r/n*1.06,h,grosor,col,-(t+PI/2))
  }
}
function disco(g,s,d,r,y,col,n=28){
  for(let i=0;i<n;i++){
    const p=k=>[s+r*cos(k*2*PI/n),y,d+r*sin(k*2*PI/n)]
    g.paño([s,y,d],p(i),p(i+1),[s,y,d],col)
  }
}
function prisma(g,s,d,r,y0,h,col){
  for(const giro of [0,PI/4])g.caja(s,y0+h/2,d,r*1.66,h,r*1.66,col,giro)
}

// Club de tenis entre Sucre, Baptista y la calle sin nombre del sur
// (OSM 586634068). Dos grupos de dos canchas de polvo de ladrillo con el
// eje largo casi norte-sur y la casa club entre ambos. Orientación y
// tamaño medidos sobre la imagen satelital; el piso queda sobre el suelo
// de la manzana (0.115 m).
function canchasTenis(conjunto){
  const cancha=({caja,paño},s)=>{
    const w=.05
    for(const [a,b,c,e] of [[-5.49,-11.89,5.49,-11.89],[-5.49,11.89,5.49,11.89],[-5.49,-11.89,-5.49,11.89],
      [5.49,-11.89,5.49,11.89],[-4.12,-11.89,-4.12,11.89],[4.12,-11.89,4.12,11.89],[-4.12,-6.4,4.12,-6.4],
      [-4.12,6.4,4.12,6.4],[0,-6.4,0,6.4],[0,-11.89,0,-11.6],[0,11.6,0,11.89]])
      paño([s+a-w,.15,b-w],[s+c+w,.15,b-w],[s+c+w,.15,e+w],[s+a-w,.15,e+w],linea)
    caja(s,.5,0,12.8,.9,.03,0x2a2a2a)
    caja(s,.93,0,12.8,.05,.04,0xf2f1ec)
    for(const k of lados)caja(s+k*6.4,.55,0,.08,1.1,.08,0x3a3a3a)
  }
  const club=(x,z,giro,S,D)=>conjunto(x,z,giro,()=>g=>{
    g.paño([-S,.14,-D],[S,.14,-D],[S,.14,D],[-S,.14,D],0xb8643f)
    for(const s of [-6.1,6.1])cancha(g,s)
    // Malla perimetral sobre postes verdes.
    for(const [a,b,c,e] of [[-S,-D,S,-D],[-S,D,S,D],[-S,-D,-S,D],[S,-D,S,D]]){
      g.caja((a+c)/2,3.4,(b+e)/2,Math.abs(c-a)+.05,.05,Math.abs(e-b)+.05,0x3d6b4d)
      const n=ceil(hypot(c-a,e-b)/3)
      for(let i=0;i<=n;i++)g.caja(a+(c-a)*i/n,1.7,b+(e-b)*i/n,.07,3.4,.07,0x3d6b4d)
    }
  })
  club(-1523.6,1230,.25,13,13.9)
  club(-1531.1,1285.6,.35,13,13.9)
}

export function patiosColegios(conjunto,banco,farol){
  prediosAnglo(conjunto)
  parquePostel(conjunto,banco,farol)
  canchasTenis(conjunto)
}
