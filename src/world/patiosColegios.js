// Espacios abiertos de los colegios del oeste: la cancha techada del
// Anglo Americano en el hueco de la manzana sobre Baptista, el parque
// Postel con su fuente frente a la portada de Murguía y las canchas de
// arcilla del club de tenis entre Sucre, Baptista y Linares.
const lados=[-1,1], {cos,sin,PI,hypot,ceil}=Math
const verde=0x3f6e55, acero=0x8b8f91, linea=0xf1f0ea

function borde(bloqueo,x,d,X,D,r=.19){
  const n=ceil(hypot(X-x,D-d)/.31)
  for(let i=0;i<=n;i++)bloqueo(x+(X-x)*i/n,d+(D-d)*i/n,r)
}

// Origen en el centro de la boca del hueco, s hacia el fondo de la
// manzana y d hacia Sucre. Un muro con portón de chapa cierra Baptista.
function canchaAnglo(conjunto){
  conjunto(-1527.3,1157.45,.318,(bloqueo)=>{
    for(let d=-9.8;d<=9.8;d+=.3)bloqueo(.12,d,.2)
    return ({caja,tubo,paño,viga})=>{
      caja(.12,1.46,0,.26,2.92,19.6,0xe5d9bc)
      caja(.12,2.98,0,.34,.12,19.7,0xd6ccb2)
      caja(-.03,1.22,3.6,.05,2.36,4.2,0xf2f1ec)
      for(let k=0;k<8;k++)caja(-.06,.18+k*.3,3.6,.02,.03,4.12,0xcfcec8)
      caja(-.03,.12,0,.05,.24,19.6,0xb8ab90)
      // Piso de la cancha con las líneas de fútbol de salón.
      paño([1.4,.15,-8.7],[28.2,.15,-8.7],[28.2,.15,8.7],[1.4,.15,8.7],0x4f7f84)
      paño([3.2,.16,-7.2],[26.4,.16,-7.2],[26.4,.16,7.2],[3.2,.16,7.2],0x3f6c74)
      for(const [a,b,c,e] of [[3.2,-7.2,26.4,-7.2],[3.2,7.2,26.4,7.2],[3.2,-7.2,3.2,7.2],[26.4,-7.2,26.4,7.2],[14.8,-7.2,14.8,7.2]]){
        const w=.06
        paño([a-w,.17,b-w],[c+w,.17,b-w],[c+w,.17,e+w],[a-w,.17,e+w],linea)
      }
      for(let i=0;i<20;i++){
        const p=k=>[14.8+1.8*cos(PI*k/10),.17,1.8*sin(PI*k/10)]
        const q=k=>[14.8+1.68*cos(PI*k/10),.17,1.68*sin(PI*k/10)]
        paño(p(i),p(i+1),q(i+1),q(i),linea)
      }
      // Columnas, cerchas en arco y la bóveda de calamina.
      const n=14, arco=i=>[-9.3*cos(PI*i/n),6.4+3.4*sin(PI*i/n)]
      for(let s=1.6;s<=28.3;s+=4.45){
        for(const k of lados)tubo(s,3.2,k*9.3,.13,6.4,acero)
        for(let i=0;i<n;i++){
          const [d0,y0]=arco(i),[d1,y1]=arco(i+1)
          viga([s,y0-.25,d0],[s,y1-.25,d1],.12,acero)
        }
      }
      for(let i=0;i<n;i++){
        const [d0,y0]=arco(i),[d1,y1]=arco(i+1)
        paño([1.1,y0,d0],[28.6,y0,d0],[28.6,y1,d1],[1.1,y1,d1],i%2?0xc4c8c4:0xcfd2ce)
        paño([28.6,6.4,0],[28.6,y0,d0],[28.6,y1,d1],[28.6,6.4,0],0xe2dccb)
      }
      for(const k of lados)paño([1.1,6.4,k*9.3],[28.6,6.4,k*9.3],[28.6,3.6,k*9.3],[1.1,3.6,k*9.3],0xe9e3d3)
      for(const [s,k] of [[2.3,1],[27.3,-1]]){
        tubo(s,1.65,0,.08,3.3,0x2d3133)
        caja(s+k*.55,3.2,0,.05,1.05,1.8,linea)
        tubo(s+k*.85,3.02,0,.23,.03,0xd2552c)
      }
    }
  })
}

// Verja baja de arquillos verdes en un tramo del parque Postel.
function arquillos({caja,viga},x,d,X,D){
  const L=hypot(X-x,D-d), ux=(X-x)/L, uz=(D-d)/L, paso=.56, n=Math.max(1,Math.round(L/paso)), p=L/n
  const reja=0x2f7d4a
  caja((x+X)/2,.18,(d+D)/2,Math.abs(X-x)+.08,.12,Math.abs(D-d)+.08,0xb7b1a5)
  caja((x+X)/2,.3,(d+D)/2,Math.abs(X-x)+.04,.035,Math.abs(D-d)+.04,reja)
  for(let i=0;i<n;i++){
    const a=i*p, b=(i+1)*p, m=(a+b)/2, r=p*.48
    const pt=(s,y)=>[x+ux*s,y,d+uz*s]
    viga(pt(a,.24),pt(a,.48),.024,reja)
    for(let k=0;k<4;k++){
      const t=k*PI/4, u=(k+1)*PI/4
      viga(pt(m-r*cos(t),.48+.26*sin(t)),pt(m-r*cos(u),.48+.26*sin(u)),.024,reja)
    }
  }
}

// Farola delgada naranja de globo único, propia del parque Postel.
function farolPostel({caja,tubo,globo},s,d){
  caja(s,.2,d,.22,.16,.22,0x9e988c)
  tubo(s,1.9,d,.04,3.4,0xb55936)
  globo(s,3.78,d,.19,0xeee9dc,.2)
}

// Origen en la esquina noroeste del parque, junto a Petot. s hacia
// Camacho y d hacia el cordón de Murguía. La fuente queda frente a la
// reja del colegio, entre dos prados cercados con verja de arquillos;
// la acera exterior queda libre y continua (2,25 m) hasta el bordillo.
function parquePostel(conjunto,banco){
  conjunto(-1389.97,1321.3,.301,(bloqueo,plantar)=>{
    const prados=[[-.7,31.2],[50.6,80.2]], D0=2.4, D1=10.25, fuente=[40.9,5.8]
    for(const [i,[a,b]] of prados.entries()){
      const ladosCerca=i===0
        ? [[a,D0,b,D0],[a,D1,b,D1],[b,D0,b,D1]]
        : [[a,D0,b,D0],[a,D1,b,D1],[a,D0,a,D1],[b,D0,b,D1]]
      for(const [x,d,X,D] of ladosCerca)borde(bloqueo,x,d,X,D)
    }
    bloqueo(...fuente,3.25)
    const bancos=[[35,9.3,1],[46.8,9.3,1],[35,1.8,-1],[46.8,1.8,-1],[16.4,10.72,1],[65.6,10.72,1]]
    for(const [s,d] of bancos)for(let i=-2;i<=2;i++)bloqueo(s+.425*i,d,.413)
    const faroles=[[.4,6.1],[12.2,9.6],[32.4,5.8],[49.4,5.8],[68.6,9.6]]
    for(const [s,d] of faroles)bloqueo(s,d,.25)
    for(const [s,d,h,f] of [[1.1,-17.5,7.4,'copa'],[.35,-14.0,6.8,'copa'],
      [6.2,5.0,11,'pine'],[12.6,8.0,8.6,'bare'],[19,4.6,12.4,'pine'],[25.6,7.8,7.4,'thin'],
      [55.8,4.9,9.6,'bare'],[62.2,8.1,12.6,'pine'],[69,4.7,8.8,'bare'],[75.6,7.7,11.2,'pine'],[28.8,9.5,6.4,'bare'],[53.0,9.5,6.4,'bare']])
      plantar(s,d,h,f)
    return (g)=>{
      const {caja,paño}=g
      for(const [i,[a,b]] of prados.entries()){
        paño([a,.145,D0],[b,.145,D0],[b,.145,D1],[a,.145,D1],0x6f9150)
        const ladosCerca=i===0
          ? [[a,D0,b,D0],[a,D1,b,D1],[b,D0,b,D1]]
          : [[a,D0,b,D0],[a,D1,b,D1],[a,D0,a,D1],[b,D0,b,D1]]
        for(const [x,d,X,D] of ladosCerca)arquillos(g,x,d,X,D)
        for(let s=a+2.8;s<b-1.5;s+=5.2)caja(s,.46,D0+.85,1.7,.76,.75,0x496637)
        for(let s=a+3.6;s<b-2.2;s+=6.8)caja(s,.42,D1-.85,1.5,.68,.7,0x4d6b3a)
      }
      // Pila circular de borde blanco con franja azul y zócalo terracota,
      // y fuente de bronce verde de dos platos.
      const [fs,fd]=fuente, bronce=0x3e7a62
      anillo(g,fs,fd,3,0,.62,.3,0xeeeae0)
      anillo(g,fs,fd,3.16,.34,.18,.02,0x346fa8)
      anillo(g,fs,fd,3.16,.12,.18,.02,0xa64a38)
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
      for(const [s,d] of faroles)farolPostel(g,s,d)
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
