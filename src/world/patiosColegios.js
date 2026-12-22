// Espacios abiertos de los colegios del oeste: la cancha techada del
// Anglo Americano en el hueco de la manzana sobre Baptista, el parque
// Postel con su fuente frente a la portada de Murguía y las canchas de
// arcilla del club de tenis entre Sucre, Baptista y Linares.
import data from './startBlocks'
import { originalRing } from './lineaMunicipal'

const lados=[-1,1], {cos,sin,PI,hypot,ceil}=Math
const verde=0x3f6e55, acero=0x8b8f91, linea=0xf1f0ea

function verticeMuro(X,Z){
  for(const [tipo,...rings] of data.blocks){
    if(!tipo)continue
    for(const ring of rings){
      const fuente=originalRing(ring)
      const i=fuente.findIndex(([x,z])=>Math.abs(x-X)<.05 && Math.abs(z-Z)<.05)
      if(i>=0)return ring[i]
    }
  }
  return [X,Z]
}

function borde(bloqueo,x,d,X,D,r=.19){
  const n=ceil(hypot(X-x,D-d)/.31)
  for(let i=0;i<=n;i++)bloqueo(x+(X-x)*i/n,d+(D-d)*i/n,r)
}

// Origen en el centro de la boca del hueco, s hacia el fondo de la
// manzana y d hacia Sucre. El muro y la nave se ajustan a las jambas
// reales del bloque y se dibujan enteros para que seguirTrazado no parta
// la bóveda ni deje la tapia suelta en la acera.
function canchaAnglo(conjunto){
  const x0=-1527.3, z0=1157.45, ang=.318, ca=cos(ang), sa=sin(ang)
  const local=([X,Z])=>[(X-x0)*ca+(Z-z0)*sa, -(X-x0)*sa+(Z-z0)*ca]
  const [sN,dN]=local(verticeMuro(-1524.04,1148.44))
  const [sS,dS]=local(verticeMuro(-1530.61,1166.46))
  const sMuro=Math.max(sN,sS)+.12
  const d0=dN-.18, d1=dS+.18, dMid=(d0+d1)/2, ancho=d1-d0
  const sIni=Math.max(1.1,sMuro+.35), sFin=28.6
  const c0=sIni+2, c1=26.4, cMid=(c0+c1)/2
  conjunto(x0,z0,ang,(bloqueo)=>{
    for(let d=d0;d<=d1;d+=.3)bloqueo(sMuro,d,.2)
    if(sMuro-sS>.35)for(let s=sS;s<=sMuro;s+=.3)bloqueo(s,dS,.2)
    if(sMuro-sN>.35)for(let s=sN;s<=sMuro;s+=.3)bloqueo(s,dN,.2)
    return ({caja,tubo,paño,viga})=>{
      caja(sMuro,1.46,dMid,.26,2.92,ancho,0xe5d9bc)
      caja(sMuro,2.98,dMid,.34,.12,ancho+.1,0xd6ccb2)
      caja(sMuro-.15,1.22,3.6,.05,2.36,4.2,0xf2f1ec)
      for(let k=0;k<8;k++)caja(sMuro-.18,.18+k*.3,3.6,.02,.03,4.12,0xcfcec8)
      caja(sMuro-.15,.12,dMid,.05,.24,ancho,0xb8ab90)
      // Retorno lateral si una jamba vecina se retranqueó más que la otra.
      for(const [sJ,dJ,sig] of [[sS,dS,1],[sN,dN,-1]]){
        const L=sMuro-sJ
        if(L<=.35)continue
        const sm=(sJ+sMuro)/2
        caja(sm,1.46,dJ,L+.26,2.92,.26,0xe5d9bc)
        caja(sm,2.98,dJ,L+.34,.12,.34,0xd6ccb2)
        caja(sm,.12,dJ-sig*.15,L+.2,.24,.05,0xb8ab90)
      }
      // Piso de la cancha con las líneas de fútbol de salón.
      paño([sIni+.25,.15,-8.7],[28.2,.15,-8.7],[28.2,.15,8.7],[sIni+.25,.15,8.7],0x4f7f84)
      paño([c0,.16,-7.2],[c1,.16,-7.2],[c1,.16,7.2],[c0,.16,7.2],0x3f6c74)
      for(const [a,b,c,e] of [[c0,-7.2,c1,-7.2],[c0,7.2,c1,7.2],[c0,-7.2,c0,7.2],[c1,-7.2,c1,7.2],[cMid,-7.2,cMid,7.2]]){
        const w=.06
        paño([a-w,.17,b-w],[c+w,.17,b-w],[c+w,.17,e+w],[a-w,.17,e+w],linea)
      }
      for(let i=0;i<20;i++){
        const p=k=>[cMid+1.8*cos(PI*k/10),.17,1.8*sin(PI*k/10)]
        const q=k=>[cMid+1.68*cos(PI*k/10),.17,1.68*sin(PI*k/10)]
        paño(p(i),p(i+1),q(i+1),q(i),linea)
      }
      // Columnas, cerchas en arco y la bóveda de calamina.
      const n=14, arco=i=>[-9.3*cos(PI*i/n),6.4+3.4*sin(PI*i/n)]
      const sCol0=sIni+.5, sCol1=28.3
      for(let k=0;k<=6;k++){
        const s=sCol0+(sCol1-sCol0)*k/6
        for(const side of lados)tubo(s,3.2,side*9.3,.13,6.4,acero)
        for(let i=0;i<n;i++){
          const [d0a,y0]=arco(i),[d1a,y1]=arco(i+1)
          viga([s,y0-.25,d0a],[s,y1-.25,d1a],.12,acero)
        }
      }
      for(let i=0;i<n;i++){
        const [d0a,y0]=arco(i),[d1a,y1]=arco(i+1)
        paño([sIni,y0,d0a],[sFin,y0,d0a],[sFin,y1,d1a],[sIni,y1,d1a],i%2?0xc4c8c4:0xcfd2ce)
        paño([sFin,6.4,0],[sFin,y0,d0a],[sFin,y1,d1a],[sFin,6.4,0],0xe2dccb)
      }
      for(const k of lados)paño([sIni,6.4,k*9.3],[sFin,6.4,k*9.3],[sFin,3.6,k*9.3],[sIni,3.6,k*9.3],0xe9e3d3)
      for(const [s,k] of [[sIni+1.2,1],[27.3,-1]]){
        tubo(s,1.65,0,.08,3.3,0x2d3133)
        caja(s+k*.55,3.2,0,.05,1.05,1.8,linea)
        tubo(s+k*.85,3.02,0,.23,.03,0xd2552c)
      }
    }
  },{entero:true})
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
  canchaAnglo(conjunto)
  parquePostel(conjunto,banco,farol)
  canchasTenis(conjunto)
}
