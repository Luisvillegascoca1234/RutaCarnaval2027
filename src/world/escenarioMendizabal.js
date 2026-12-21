import { cal, hierro, lados, pretil } from './piezasConchupata'

const gris=0xa6abac, acero=0x737e82, lona=0xc9ccca
const x=-35.425,z=-47.293,giro=.267
const pt=(s,y,d)=>[x+s*Math.cos(giro)-d*Math.sin(giro),y,z+s*Math.sin(giro)+d*Math.cos(giro)]
const filas=[[-8.65,6.86,7.617],[-.97,10.539,10.953],[2.688,11.14,10.953],[6.719,10.937,10.953]]
const pies=[]
for(const [i,[d,h,w]] of filas.entries())if(i!==2)for(const k of lados)
  pies.push([k*(w-.208),d,h,k])

export function basesEscenario(disco){
  for(const [s,d,,k] of pies){
    const [u,,v]=pt(s+k*.164,0,d+.156)
    disco(u,v,.769)
  }
}

// Dos cordones con diagonales. Pórticos y cubierta de la intervención
// de 2025, visibles también desde el paseo del parque Abaroa.
function celosia({viga},a,b,x,y,d,n){
  const p=(t,k)=>a.map((u,i)=>u+(b[i]-u)*t/n+k*[x,y,d][i])
  viga(a,b,.084,acero)
  viga(p(0,1),p(n,1),.082,gris)
  for(let j=0;j<n;j++)viga(p(j,j%2),p(j+1,1-j%2),.043,acero)
}

function cubierta(g,y){
  const p=(s,h,d)=>pt(s,y+h,d)
  for(const [s,d,h,k] of pies){
    const u=s+k*.164
    g.caja(...p(u,-1.148,d+.156),.899,3.653,.868,0x958c7c,-giro)
    g.caja(...p(u,.816,d+.156),.961,.271,.928,0xcbbdaa,-giro)
    celosia(g,p(s,.931,d),p(s,h,d),k*.33,0,0,14)
    celosia(g,p(s,.931,d+.313),p(s,h,d+.313),k*.33,0,0,14)
    for(let j=0;j<9;j++){
      const a=.966+j*(h-.966)/9
      g.viga(p(s,a,d),p(s,a,d+.313),.055,gris)
    }
  }
  for(const [i,[d,h,w]] of filas.entries()){
    celosia(g,p(-w,h,d),p(w,h,d),0,-.491,0,27)
    if(!i)continue
    const [t,b,l]=filas[i-1]
    // En la parte posterior el armazón sigue descubierto.
    if(i>1)g.paño(p(-l,b+.064,t),p(-w,h+.064,d),p(w,h+.064,d),p(l,b+.064,t),i===2?lona:gris)
    for(let j=-9;j<=9;j++)
      g.viga(p(l*j/9,b+.032,t),p(w*j/9,h+.032,d),.067,acero)
    if(i>1){
      for(let j=0;j<5;j++)g.viga(p(-w,b+(h-b)*j/5,t+(d-t)*j/5),p(w,b+(h-b)*j/5,t+(d-t)*j/5),.072,acero)
      for(const k of lados)celosia(g,p(k*l,b,t),p(k*w,h,d),0,-.484,0,6)
    }
  }
  for(let i=-4;i<=4;i++){
    const s=i*2.127
    g.caja(...p(s,10.227,6.701),.417,.314,.352,hierro,-giro,.492)
    g.globo(...p(s,10.158,6.88),.139,cal,.083)
  }
}

export function escenarioMendizabal(g,primera,espalda,y){
  const pin=([a,b],h)=>[a,h,b]
  const plano=(r,h)=>[x+(r[0]-x)*h,z+(r[1]-z)*h]
  for(const contorno of [primera,espalda])for(let i=1;i<contorno.length;i++){
    const a=contorno[i-1],b=contorno[i]
    g.paño([x,y,z],pin(a,y),pin(b,y),[x,y,z],0xa49683)
    if(contorno===espalda){
      const c=pin(plano(a,.957),y+4.231),d=pin(plano(b,.957),y+4.231)
      pretil(g,c,d,.312,4.243,i%2?0xd6bc9f:0xe2c7aa)
      g.tubo(...c,.128,.226,gris)
      continue
    }
    for(let j=0;j<3;j++){
      const f=.531-.045*j,h=y+.194*(j+1)
      g.paño(pin(plano(a,f),h),pin(plano(b,f),h),pin(plano(b,f),h-.201),pin(plano(a,f),h-.201),0x968772)
      g.paño(pin(plano(a,f),h),pin(plano(b,f),h),pin(plano(b,f-.046),h),pin(plano(a,f-.046),h),0xb7ad98)
    }
    g.paño([x,y+.582,z],pin(plano(a,.396),y+.582),pin(plano(b,.396),y+.582),[x,y+.582,z],0xbcad94)
  }
  const u=pt(-9.84,y+.847,1.324),v=pt(9.84,y+.847,1.324)
  pretil(g,u,v,1.437,.859,0x847460)
  for(let i=1;i<espalda.length;i++){
    const a=pin(espalda[i-1],y+.857),b=pin(espalda[i],y+.857)
    g.paño(a,b,pt(0,y+.857,1.743),a,0xb4a693)
  }
  g.paño(u,v,pt(9.84,y+.847,-3.76),pt(-9.84,y+.847,-3.76),0xb4a594)
  cubierta(g,y)
}
