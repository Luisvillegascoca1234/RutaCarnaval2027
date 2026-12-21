import { centroFaro, giroFaro, terrenoFaro } from './pisoConchupata'
import { barrera, cal, marfil, pretil, rojo } from './piezasConchupata'
import { basesEscenario, escenarioMendizabal } from './escenarioMendizabal'

// OSM 554405056 y 554405059. La grada exterior y la primera fila
// no son concéntricas. Interpolar ambas evita extender los asientos
// sobre la plaza o recortar la abertura del lado del parque.
const curva=[
  [-10.54,-12.35],[-16.72,-9.41],[-27.16,-6.21],[-39.17,-6.21],[-51.24,-10.26],
  [-59.8,-16.68],[-66.13,-25.37],[-68.694,-36.41],[-71,-49.32],
]
const interior=[
  [-25.33,-43.02],[-27.32,-40.784],[-30.72,-39.38],[-34.56,-38.23],
  [-39.45,-39.15],[-42.08,-40.681],[-43.96,-42.94],[-45.33,-46.23],[-45.52,-48.85],
]
const arcada=[
  [-25.33,-43.02],[-25.84,-48.41],[-27.55,-52.84],[-32.42,-56.35],[-36.7,-56.87],
  [-41.53,-54.89],[-45.784,-51.776],[-45.52,-48.85],
]
// La gradería se recuesta en la ladera: el foro queda cerca de la cota
// del parque y la última fila, a la altura de la explanada del Faro.
const N=56, base=12.6, cimiento=9.35, fila=base+1.146, alto=.311, filas=26, remate=fila+filas*alto
const rosado=0xd6a99c, lacre=0x86323a, yeso=0xe7c8bb
const hormigon=0xb6a89b, coral=0xbe5759, baranda=0xa84846
const mezclar=([x,z],[s,d],u)=>[x+(s-x)*u,z+(d-z)*u]
const pin=(p,h)=>[p[0],h,p[1]]
function contorno(lista,i){
  const j=Math.min(lista.length-2,Math.floor(i)),t=i-j
  const a=lista[Math.max(0,j-1)],b=lista[j],c=lista[j+1],d=lista[Math.min(j+2,lista.length-1)]
  return b.map((p,k)=>p+.5*t*(c[k]-a[k]+t*(2*a[k]-5*p+4*c[k]-d[k]+t*(3*(p-c[k])+d[k]-a[k]))))
}
const nodos=lista=>Array.from({length:N+1},(_,i)=>contorno(lista,i/7))
const fondo=nodos(curva), silla=nodos(interior)
const tramos=[[silla[0],fondo[0]],[fondo[N],silla[N]]]
const atras=Array.from({length:22},(_,i)=>contorno(arcada,i/3))
const punto=(i,u)=>mezclar(silla[i],fondo[i],u)
const paso=(i,k)=>punto(i,.026+.913*(k+(k>7?.91:0))/(filas+.91))

function fachadas(g){
  function muro(a,b,c,y,ancho=.336){
    pretil(g,pin(a,y),pin(b,y),ancho,y-cimiento,c)
    pretil(g,pin(a,y+.092),pin(b,y+.092),ancho+.068,.096,marfil)
  }
  for(const [a,b] of tramos)muro(a,b,yeso,remate+2.287)
  for(let i=1;i<=N;i++){
    const a=fondo[i-1],b=fondo[i],p=punto(i,1.006)
    const puerta=[2,18,35,53].includes(i)
    const fin=remate+2.287
    muro(a,b,i%4===0?0xe5c1b4:yeso,fin)
    const A=terrenoFaro(...a),B=terrenoFaro(...b)
    pretil(g,pin(a,A+1.159),pin(b,B+1.159),.403,1.388,0xaa826d)
    if(i%2===0)g.caja(...pin(p,(A+fin)/2),.384,fin-A+.067,.449,rosado)
    pretil(g,pin(a,remate-.076),pin(b,remate-.076),.384,.187,baranda)
    if(puerta){
      const l=punto(i-1,.991),r=punto(i,.991)
      pretil(g,pin(l,remate+1.944),pin(r,remate+1.944),.239,2.064,lacre)
      for(const t of [.237,.734]){
        const v=mezclar(l,r,t)
        g.tubo(...pin(v,remate+1.131),.056,.338,marfil)
      }
    }
    if(i%7===2){
      const [x,z]=punto(i,.99)
      g.tubo(x,remate+1.694,z,.047,3.38,0x7c7972)
      g.caja(x,remate+3.337,z,.329,.16,.232,marfil)
    }
  }
  for(let i=1;i<atras.length;i++)muro(atras[i-1],atras[i],0xd2b399,base+4.15)
}

// Cantos rojos y pasillos sin pintar según las fotografías de la
// obra de 2025. Una huella intermedia subdivide cada fila en el pasillo.
function graderias({paño}){
  for(let i=0;i<N;i++){
    function franja(k,l,h,sube,c,r){
      const a=paso(i,k),b=paso(i+1,k),p=paso(i,l),q=paso(i+1,l)
      paño(pin(a,h),pin(b,h),pin(q,h),pin(p,h),c)
      paño(pin(a,h-sube),pin(b,h-sube),pin(b,h),pin(a,h),r)
      if(r===hormigon)return
      paño(pin(a,h+.003),pin(b,h+.003),pin(mezclar(b,q,.174),h+.003),pin(mezclar(a,p,.174),h+.003),coral)
    }
    for(let k=0;k<filas;k++){
      const h=fila+(k+1)*alto
      const pasillo=k<7?(i===12||i===13||i===29||i===30||i===46||i===47):i===7||i===23||i===39||i===51
      if(pasillo){
        franja(k,k+.5,h-alto/2,alto/2,0xc7bbae,hormigon)
        franja(k+.5,k+1,h,alto/2,hormigon,hormigon)
      }else franja(k,k+1,h,alto,(i+k)%4?hormigon:0xb3a394,rojo)
    }
    const p=(s,k,h)=>pin(punto(s,k),h)
    paño(p(i,0,base),p(i+1,0,base),p(i+1,0,fila),p(i,0,fila),marfil)
    for(const [a,b,h] of [[0,.026,fila],[.939,1,remate]])
      paño(p(i,a,h),p(i,b,h),p(i+1,b,h),p(i+1,a,h),0xcab9a4)
    const peldaño=(t,d,h)=>pin(mezclar(punto(i,d),punto(i+1,d),t),base+h)
    paño(peldaño(.06,-.005,.451),peldaño(.94,-.005,.451),
      peldaño(.94,-.003,.799),peldaño(.06,-.003,.799),0xb19369)
    const a=p(i,-.019,base+.457),b=p(i+1,-.019,base+.457)
    paño(a,b,p(i+1,-.001,base+.457),p(i,-.001,base+.457),cal)
    paño(a,b,p(i+1,-.019,base+.389),p(i,-.019,base+.389),marfil)
    if(i%2===0)paño(a,p(i,-.019,base),p(i,-.001,base),p(i,-.001,base+.457),marfil)
  }
}

export function teatroMendizabal(conjunto){
  conjunto(...centroFaro,giroFaro,disco=>{
    basesEscenario(disco)
    for(const cinta of [fondo,atras])for(let i=1;i<cinta.length;i++)
      barrera(disco,cinta[i-1],cinta[i],.418)
    for(const [a,b] of tramos)barrera(disco,a,b,.423)
    // La grada está cerrada por el frente curvo. También se bloquea
    // el interior para que un clic desde arriba no lo escoja de destino.
    for(let j=0;j<=13;j++)for(let i=1;i<N;i+=2)disco(...punto(i,.046+j*.068),1.948)
    disco(-35.402,-47.513,9.728)
    return g=>{
      fachadas(g)
      graderias(g)
      escenarioMendizabal(g,silla,atras,base)
    }
  },{cotaAbsoluta:true})
}
