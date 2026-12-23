import { random } from './path'
import { PIEDRA, ROCA } from './oeste/materia'

export const cal=0xf4ecda, rojo=0xa33c39, terracota=0xaa5449, guinda=0x7e3332
export const hierro=0x383c3b, marfil=0xe7d6bc, piedra=0xa99a87, ocre=0xba8651
export const verde=0x55673b, sombra=0x574e45
export const lados=[-1,1]

// Las mismas piezas, con la cota de todo el conjunto desplazada.
export function elevar({caja,tubo,globo,viga,paño},alza){
  const p=([x,y,z])=>[x,y+alza,z]
  return {
    caja:(x,y,...q)=>caja(x,y+alza,...q),
    tubo:(x,y,...q)=>tubo(x,y+alza,...q),
    globo:(x,y,...q)=>globo(x,y+alza,...q),
    viga:(a,b,...q)=>viga(p(a),p(b),...q),
    paño:(a,b,c,d,col)=>paño(p(a),p(b),p(c),p(d),col),
  }
}

export function dividir(a,b,paso,dibujar){
  const dx=b[0]-a[0],dz=b[1]-a[1]
  const n=Math.ceil(Math.hypot(dx,dz)/paso)
  for(let i=0;i<=n;i++)dibujar(a[0]+dx*i/n,a[1]+dz*i/n,i)
}

export function barrera(disco,a,b,radio=.285){
  dividir(a,b,radio*1.33,(x,z)=>disco(x,z,radio))
}

export function macizo(disco,x,z,b,h){
  const n=Math.ceil(h/.435)
  for(let i=0;i<=n;i++)barrera(disco,[x,z+i*h/n],[x+b,z+i*h/n],.316)
}

// Murete con canto inclinado. El grosor se mantiene perpendicular a
// la línea, aunque los dos extremos lleguen a distintas cotas.
export function pretil({paño},a,b,grosor,h,color){
  const dx=b[0]-a[0],dz=b[2]-a[2], k=grosor/(2*Math.hypot(dx,dz))
  const fila=p=>[[p[0]-dz*k,p[1],p[2]+dx*k],[p[0]+dz*k,p[1],p[2]-dx*k]]
  const baja=([x,y,z])=>[x,y-h,z]
  const [l,r]=fila(a),[i,j]=fila(b)
  // Las caras miran hacia fuera: del revés reciben su propia sombra a rayas.
  paño(i,j,r,l,color)
  for(const [p,q] of [[l,i],[i,j],[j,r],[r,l]])paño(q,p,baja(p),baja(q),color)
}

// Hiladas de piedra con las juntas a matajunta y mechinales oscuros.
export function sillares(g,a,b,base,alto,semilla,agujeros=false,paso=.394){
  // `d` sale hacia la derecha de a→b, y las caras tienen que mirar hacia allí.
  const paño=(A,B,C,D,...q)=>g.paño(D,C,B,A,...q)
  const dx=b[0]-a[0],dz=b[1]-a[1],W=Math.hypot(dx,dz)
  const r=random(semilla),m=Math.ceil((alto-base)/paso),n=Math.ceil(W/(paso*1.54))
  const tintes=[0xa49986,0xa69d8c,0x9c927c,0xb19f88,0xb9aa91,0x988d78,0xb39c7d,0x958779]
  const p=(s,y,d=0)=>[a[0]+(s*dx+d*dz)/W,y,a[1]+(s*dz-d*dx)/W]
  // Con materia, el muro es mampostería continua y sólo quedan los mechinales.
  if(g.materia)paño(p(0,base),p(W,base),p(W,alto),p(0,alto),0x9c8f7c,PIEDRA)
  else paño(p(0,base),p(W,base),p(W,alto),p(0,alto),0x80715d)
  for(let j=0;j<m;j++){
    const y=base+(alto-base)*j/m,h=(alto-base)/m
    let l=0
    for(let i=0;i<n;i++){
      const u=i===n-1?W:W*(i+1+(j%2?.164:-.164)+(r()-.5)*.403)/n
      const d=.006+r()*.016
      const tinte=tintes[Math.floor(r()*tintes.length)]
      if(!g.materia)paño(p(l+.014,y+.013,d),p(u-.017,y+.008,d),p(u-.009,y+h-.021,d),p(l+.022,y+h-.012,d),
        tinte)
      if(agujeros&&i%5===j%4&&j%3===2&&j<m-1){
        const x=(l+u)/2
        paño(p(x-.063,y,.024),p(x+.079,y,.024),p(x+.091,y+.14,.024),p(x-.081,y+.16,.024),0x38332c)
      }
      l=u
    }
  }
}

// Roca expuesta sobre la que se apoyan la plataforma y las gradas.
// El perfil exterior y la línea de coronación comparten la misma malla.
// La peña con materia lleva casi un solo tono: las vetas las pone el acabado.
const medio=t=>[[16,0xa0],[8,0x84],[0,0x66]].reduce((q,[k,m])=>q|Math.round(m+((t>>k&255)-m)*.3)<<k,0)
export function roca(g,a,b,y,altos,vuelo,semilla){
  const r=random(semilla),n=altos.length-1,m=6
  const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)
  const tonos=[0x7b664e,0x916f52,0xa38766,0x92765d,0xbda483,0x74675b,0xac9070]
  const hilera=j=>altos.map((c,i)=>{
    const t=j/m+(j===0||j===m?0:.182*(r()-.5))
    const s=(i+(i===0||i===n?0:.462*(r()-.5)))/n
    const d=vuelo*(1-t*t)*(.754+.294*r())*(i===0||i===n?.055:1)
    return [a[0]+s*dx+d*dz/L,y+t*c,a[1]+s*dz-d*dx/L]
  })
  let bajo=hilera(0)
  for(let j=1;j<=m;j++){
    const alto=hilera(j)
    for(let i=0;i<n;i++){
      const elegir=()=>{const t=tonos[Math.floor(tonos.length*r())];return g.materia?medio(t):t}
      const c=elegir()
      const A=bajo[i],B=bajo[i+1],C=alto[i+1],D=alto[i]
      g.paño(A,C,B,A,c,ROCA)
      g.paño(A,D,C,A,(i+j)%3?c:elegir(),ROCA)
    }
    bajo=alto
  }
}

export function farolMirador({tubo,caja,globo,viga},x,y,z,cesto=false){
  tubo(x,y+.227,z,.121,.454,hierro)
  tubo(x,y+1.804,z,.053,3.416,hierro)
  for(const h of [.082,.494,2.148,3.312,3.385])tubo(x,y+h,z,.087,.039,hierro)
  caja(x,y+3.549,z,.328,.083,.328,hierro)
  caja(x,y+3.832,z,.286,.509,.286,0xf9e0a8)
  for(const i of lados)for(const j of lados){
    const p=[x+i*.205,y+4.066,z+j*.205]
    viga([x+i*.141,y+3.563,z+j*.141],p,.034,hierro)
    viga(p,[x,y+4.267,z],.107,hierro)
  }
  caja(x,y+4.089,z,.526,.099,.526,hierro)
  globo(x,y+4.244,z,.083,hierro)
  if(cesto){
    tubo(x+.226,y+.889,z,.146,.556,0x2a5350)
    globo(x+.226,y+1.149,z,.161,0x346360,.141)
    caja(x+.227,y+1.164,z+.149,.176,.064,.022,0x222727)
  }
}

export function asiento({caja},x,y,z,angulo=0){
  const pieza=(a,b,d,w,h,l,c,rx=0)=>caja(x+a*Math.cos(angulo)+d*Math.sin(angulo),y+b,
    z-a*Math.sin(angulo)+d*Math.cos(angulo),w,h,l,c,angulo,rx)
  for(const i of lados){
    pieza(i*.661,.223,0,.088,.445,.344,hierro)
    pieza(i*.661,.619,.213,.054,.579,.063,hierro,.146)
  }
  for(let i=0;i<4;i++){
    pieza(0,.446,.113*i-.191,1.734,.054,.106,0xb78354)
    pieza(0,.563+i*.111,.181+i*.019,1.743,.082,.046,0xc89760,.146)
  }
}
