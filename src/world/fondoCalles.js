import * as T from 'three'
import { random } from './path'

const tint=new T.Color()
const paredes=[0xd0aa83,0xe2cdb5,0xd1bd9c,0xbf7560,0xcfd1bf,0xb4644b,0xd5aa81,0xb1a697,0xf0dfb8,0xdbb196]
const zinc=[0x857f76,0x998276,0x997862,0x935d49,0xa09a8c]
const carpinteria=[0x58473f,0x5e6a6b,0x563b32,0x714938,0x434548,0x6d7a78]
const marcos=[0xd4c1a2,0xf1e1c9,0xb7a58e,0x936344,0xb1aca1]
const rotulos=[0x324f78,0x8c463b,0x727959,0x996745,0x22516a]

// Vértices en el mismo orden que las manzanas de city.json. Sobre el
// eje de cada calle se toma la distancia hasta el muro del lado derecho.
// La intersección de las paralelas resuelve también los cruces oblicuos.
export function desdeEjes(vertices,semianchos){
  const normales=vertices.map(([x,z],i)=>{
    const [a,b]=vertices[(i+1)%vertices.length],d=Math.hypot(a-x,b-z)
    return [(z-b)/d,(a-x)/d,Array.isArray(semianchos)?semianchos[i]:semianchos]
  })
  return vertices.map(([x,z],i)=>{
    const [a,b,r]=normales[(i+vertices.length-1)%vertices.length],[c,d,s]=normales[i]
    const det=a*d-b*c
    if(Math.abs(det)<.012)return [x+(a*r+c*s)/2,z+(b*r+d*s)/2]
    return [x+(r*d-s*b)/det,z+(a*s-c*r)/det]
  })
}

// La acera gira en la esquina real, en vez de solapar dos rectángulos.
// Una sola tira por lado basta a esta distancia. El asfalto es el
// pavimento general del escenario.
function vereda(quad,a,b,c,d,lejos){
  const p=([x,z],h)=>[x,h,z]
  quad(p(a,.125),p(b,.125),p(d,.125),p(c,.125),0xb8ada0)
  quad(p(c,.01),p(d,.01),p(d,.125),p(c,.125),0x736c62)
  if(lejos)return
  const borde=([x,z],[u,v])=>[x*.114+u*.886,.13,z*.114+v*.886]
  quad(borde(a,c),borde(b,d),p(d,.13),p(c,.13),0xd0bb9c)
}

function tendido(quad,p,L){
  const tramos=Math.max(1,Math.round((L-6)/32)),paso=(L-6)/tramos
  for(let i=0;i<=tramos;i++){
    const x=3+i*paso
    for(const [a,b] of [[.09,0],[0,.09]]){
      quad(p(x-a,0,1-b),p(x+a,0,1+b),p(x+a*.76,7.8,1+b*.76),p(x-a*.76,7.8,1-b*.76),0x786e5e)
    }
    quad(p(x,7.44,.282),p(x,7.44,1.706),p(x,7.546,1.706),p(x,7.546,.282),0x595249)
    if(i===tramos)continue
    for(const d of [.482,1.54])for(let k=0;k<2;k++){
      const a=x+k*paso/2,b=a+paso/2,lo=k?7.154:7.592,hi=k?7.592:7.154
      quad(p(a,lo,d),p(b,hi,d),p(b,hi+.032,d),p(a,lo+.032,d),0x433a32)
    }
  }
}

function vivienda(quad,p,a,b,r,plantas,lejos,fondo){
  const pick=list=>list[Math.floor(r()*list.length)]
  const pisos=Math.max(1,Math.round(plantas+(r()-.55)*2.94))
  const paso=2.896+r()*.624,H=pisos*paso+.586
  const pared=pick(paredes),marco=pick(marcos),techo=pick(zinc),tinta=pick(carpinteria)
  const ancho=b-a,n=Math.max(1,Math.round(ancho/(lejos?4.82:3.562)))
  const paño=(x,z,y,h,d,c)=>quad(p(z,y,d),p(x,y,d),p(x,h,d),p(z,h,d),c)
  const vuelo=lejos?.09:.236
  paño(a,b,0,H,0,pared)
  for(const x of [a,b])quad(p(x,0,0),p(x,0,-fondo),p(x,H,-fondo),p(x,H,0),pared)
  quad(p(a,H,vuelo),p(b,H,vuelo),p(b,H,-fondo),p(a,H,-fondo),techo)
  paño(a,b,H-.196,H+.046,vuelo,marco)
  if(!lejos&&pisos<4){
    const cima=H+.861
    for(const d of [vuelo,-fondo])quad(p(a,H,d),p(b,H,d),p(b,cima,-fondo/2),p(a,cima,-fondo/2),techo)
    for(const x of [a,b])quad(p(x,H,vuelo),p(x,H,-fondo),p(x,cima,-fondo/2),p(x,H,vuelo),techo)
  }
  const comercio=!lejos&&r()<.451
  for(let j=0;j<pisos;j++){
    const y=paso*j
    if(!lejos)paño(a,b,y+(j?.216:0),y+(j?.403:.622),.023,j?marco:0x948676)
    for(let k=0;k<n;k++){
      const x=a+ancho*(k+.5)/n
      const puerta=!j&&(k===0||comercio||k===n-1&&n>3)
      const l=y+(puerta?.134:1.16),h=y+paso-.302
      const w=Math.min(ancho/n*.423,puerta?1.211:.612+r()*.353)
      if(!lejos)paño(x-w-.11,x+w+.11,l-.121,h+.136,.043,marco)
      paño(x-w,x+w,l,h,.067,puerta?tinta:r()<.52?0x526169:0x665d55)
      if(lejos)continue
      if(puerta&&comercio){
        paño(x-w,x+w,h-.446,h,.082,0x81776d)
        paño(x-w,x+w,l,l+.728,.084,0x715440)
      }else{
        paño(x-.054,x+.054,l,h,.079,puerta?0x3d3731:marco)
        paño(x-w,x+w,h-.41,h-.353,.085,marco)
      }
    }
  }
  if(comercio){
    const y=paso-.282
    paño(a+.418,b-.418,y,y+.481,.152,pick(rotulos))
    const alto=.216+r()*.149
    for(let i=0;i<7;i++){
      const x=(a+b)/2+(.049*ancho)*(i-3)
      paño(x-.014*ancho,x+.014*ancho,y+.131,y+alto,.168,0xefdfbb)
    }
  }
}

// Capa visual exterior a la zona de paseo. Los paños entran y salen
// por las celdas habituales de la ciudad, sin mallas por casa, atlas
// nuevos, colisiones ni cambios en los sorteos de la ruta.
export function manzanaFondo(cell,vertices,opciones={}){
  const {anchoAcera=2.05,plantas=2.4,lejos=false,postes=false,ocultar=[],semilla}=opciones
  const bordes=desdeEjes(vertices,-anchoAcera)
  const retranqueo=desdeEjes(vertices,1)
  for(let i=0;i<vertices.length;i++){
    if(ocultar.includes(i))continue
    const j=(i+1)%vertices.length
    const [x,z]=vertices[i],[a,b]=vertices[j]
    const L=Math.hypot(a-x,b-z)
    if(L<.2)continue
    const u=(a-x)/L,v=(b-z)/L
    const corte=([X,Z],[A,B])=>Math.max(-.22,Math.min(2.6,(A-X)*u+(B-Z)*v))
    const entrada=Math.max(0,corte(vertices[i],retranqueo[i]))
    const salida=Math.max(0,corte(retranqueo[j],vertices[j]))
    const fondo=Math.min(lejos?7.1:8.7,L*.78/Math.max(entrada+salida,.1))
    const p=(s,y,d)=>{
      const h=d<0?s+(-d)*(entrada*(1-s/L)-salida*s/L):s
      return [x+u*h+v*d,y,z+v*h-u*d]
    }
    const seed=semilla==null?Math.round(x*9513+z*3011):semilla+391*i
    const c=cell((x+a)/2,(z+b)/2)
    ;(c.paseos??=[]).push(models=>{
      const quad=(p,q,r,s,col)=>models.quad(p,q,r,s,tint.set(col))
      const r=random(seed)
      vereda(quad,vertices[i],vertices[j],bordes[i],bordes[j],lejos)
      const n=Math.max(1,Math.round(L/(lejos?15.633:11.647)))
      let fin=0
      for(let k=0;k<n;k++){
        const inicio=fin
        fin=k===n-1?L:L*(k+1+(r()-.5)*.386)/n
        vivienda(quad,p,inicio,fin,r,plantas,lejos,fondo)
      }
      if(postes&&L>19&&!lejos)tendido(quad,p,L)
    })
  }
}

// En la vista aérea los faldones interiores sustituyen el asfalto que
// de otro modo se vería dentro de las manzanas. Sólo se usan en recintos
// cuadrangulares suficientemente anchos para alojar dos filas de casas.
export function cubiertasFondo(cell,vertices,lejos=false){
  const distancia=([x,z],[a,b])=>Math.hypot(x-a,z-b)
  if(vertices.length!==4||vertices.some((p,i)=>distancia(p,vertices[(i+1)%4])<22))return
  const [a,b,c,d]=desdeEjes(vertices,lejos?6.97:8.57)
  const mezcla=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]
  const p=(u,v)=>mezcla(mezcla(a,b,u),mezcla(d,c,u),v)
  const n=Math.max(1,Math.round(distancia(a,b)/(lejos?17.8:12.72)))
  const m=Math.max(1,Math.round(distancia(a,d)/(lejos?16.9:11.43)))
  const grupo=cell(...p(.5,.5))
  ;(grupo.paseos??=[]).push(models=>{
    const r=random(Math.round(a[0]*1123+b[1]*7529))
    const pt=(u,h,v)=>{
      const [x,z]=p(u/n,v/m)
      return [x,h,z]
    }
    models.quad(pt(0,.107,0),pt(n,.107,0),pt(n,.107,m),pt(0,.107,m),tint.set(0xb39f89))
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const patio=r()<.187
      const h=(r()<.68?3.473:6.621)+.63*r(),alto=h+.651+r()*.842
      const x=i+.016,y=i+(patio?.462:.987),z=j+.017,w=j+.982
      const mitad=(z+w)/2
      const pared=paredes[Math.floor(r()*paredes.length)]
      const color=zinc[Math.floor(r()*zinc.length)]
      for(const t of [z,w]){
        models.quad(pt(x,h,t),pt(y,h,t),pt(y,alto,mitad),pt(x,alto,mitad),tint.set(color))
        models.quad(pt(x,0,t),pt(y,0,t),pt(y,h,t),pt(x,h,t),tint.set(pared))
      }
      if(!lejos)for(const k of [x,y])models.quad(pt(k,0,z),pt(k,0,w),pt(k,h,w),pt(k,h,z),tint.set(pared))
    }
  })
}
