// Los escalones de piedra llegan sólo hasta la taza estriada.
// Las tres figuras y las dos conchas forman una sola pieza de fundición.
const { PI, sin, cos }=Math
const piedra=0xc1b6a6, filo=0xe2d9c5, gris=0x978d7b
const fundicion=0x665439, bronce=0x98815c, oro=0xc1a873, sombra=0x473f34
const agua=0x77a8aa, espuma=0xd6ece3, reflejo=0xa2cad0
const vuelta=2*PI

function soporte({viga,globo},x,z,a) {
  const p=(r,y,s=0)=>[x+r*cos(a)-s*sin(a),y,z+r*sin(a)+s*cos(a)]
  // Las rodillas y los hombros giran alrededor del fuste.
  globo(...p(.266,2.423),.176,bronce,.223)
  globo(...p(.301,2.617,.023),.162,bronce,.169)
  globo(...p(.323,2.84,.055),.133,oro,.151)
  globo(...p(.302,2.914,.043),.151,fundicion,.106)
  for(let i=0;i<7;i++) {
    const t=i*vuelta/7
    globo(...p(.313+.129*cos(t),2.889+.039*sin(2*t),.046+.12*sin(t)),.046,bronce)
  }
  for(const k of [-1,1]){
    const rodilla=p(k<0?.354:.441,2.226+.06*k,k*.116)
    viga(p(.276,2.357,k*.064),rodilla,.137,bronce)
    globo(...rodilla,.077,oro)
    viga(rodilla,p(.328,1.957,.135*k-.03),.104,bronce)
    globo(...p(.351,1.934,.136*k-.024),.078,oro,.048)
    const codo=p(.364,2.79,k*.23),mano=p(.306,3.076,.223*k)
    viga(p(.28,2.671,k*.123),codo,.093,bronce)
    viga(codo,mano,.079,oro)
    globo(...mano,.061,bronce)
  }
}

export function pilaRancheria(g,x,z) {
  const { paño,viga,globo }=g
  // Perfil de revolución con borde ondulado. Los radios pequeños de
  // los surtidores necesitan más caras que los cilindros de los postes.
  function torno(perfil,n=40,lobulos=0) {
    const punto=(i,[r,y,,alza=0])=>{
      const a=vuelta*i/n,onda=alza*sin(lobulos*a)
      return [x+(r+onda)*cos(a),y+onda*.69,z+(r+onda)*sin(a)]
    }
    for(let j=1;j<perfil.length;j++){
      const desde=perfil[j-1],hasta=perfil[j]
      for(let i=0;i<n;i++)paño(punto(i,desde),punto(i,hasta),punto(i+1,hasta),punto(i+1,desde),hasta[2])
    }
  }
  torno([[4.116,-.42],[4.116,.117,piedra],[4.116,.243,gris],[4.013,.302,filo],[4.013,.563,piedra],
    [4.069,.591,gris],[4.069,.698,piedra],[3.804,.727,filo],[3.797,.593,gris],
    [2.517,.593,agua],[2.537,.818,gris],[2.608,.905,piedra],[2.611,.992,filo],[2.239,.998,piedra],
    [2.233,1.134,gris],[2.285,1.232,piedra],[1.797,1.24,filo],[1.797,1.347,piedra],
    [1.842,1.42,filo],[1.397,1.44,piedra],[1.414,1.513,fundicion],[1.375,1.561,bronce],
    [1.375,1.774,sombra],[1.423,1.812,bronce],[1.435,1.853,oro],[.552,1.844,agua]])
  for(let i=0;i<80;i++) {
    const a=vuelta*i/80, dx=cos(a),dz=sin(a)
    viga([x+1.38*dx,1.567,z+1.38*dz],[x+1.38*dx,1.791,z+1.38*dz],.049,i%4?bronce:oro)
    if(i%2===0)viga([x+3.804*dx,.729,z+3.804*dz],[x+4.061*dx,.701,z+4.061*dz],.015,gris)
  }
  torno([[.561,1.802],[.561,1.901,bronce],[.49,1.974,oro],[.247,1.976,fundicion],
    [.196,2.888,sombra],[.354,3.006,bronce],[.418,3.062,oro],[.66,3.117,fundicion,.028],
    [1.085,3.229,bronce,.06],[1.19,3.415,fundicion,.073],[1.239,3.457,oro,.083],
    [1.146,3.47,bronce,.06],[1.115,3.399,fundicion],[.15,3.399,reflejo]],72,12)
  torno([[.19,3.372],[.245,3.511,bronce],[.232,3.568,oro],[.116,3.68,fundicion],
    [.093,3.927,bronce],[.341,3.956,fundicion,.021],[.511,4.079,bronce,.042],
    [.492,4.123,oro,.047],[.462,4.112,bronce],[.066,4.104,agua],[.052,4.219,oro]],48,8)
  for(let j=0;j<3;j++)soporte(g,x,z,j*vuelta/3+.124)
  for(let i=0;i<12;i++) {
    const a=vuelta*(i+.25)/12,p=(r,y)=>[x+r*cos(a),y,z+r*sin(a)]
    viga(p(.39,3.028),p(1.14,3.228),.04,oro)
    viga(p(1.14,3.228),p(1.279,3.474),.047,bronce)
    const gota=t=>p(1.302+.101*t,3.491-1.646*t*t)
    for(let j=0;j<9;j++) {
      if((i+j)%5!==0)viga(gota(j/9),gota((j+1)/9),.016,j%3?reflejo:espuma)
      else globo(...gota((j+.46)/9),.019,espuma,.045)
    }
    globo(...gota(1),.076,espuma,.045)
    // Brillos cortos y tangenciales en la lámina del estanque.
    for(let j=0;j<4;j++) {
      const t=a+j*.121,r=2.71+.259*((i+j*3)%4)
      const punto=u=>[x+r*cos(u),.602,z+r*sin(u)]
      viga(punto(t),punto(t+.063+.024*(i%3)),.014,j%2?reflejo:0x85b9bb)
    }
    if(i%2)continue
    const chorro=t=>p(.024+t*.249,4.172+4.043*t*(1-t))
    for(let j=0;j<7;j++)viga(chorro(j/7),chorro((j+1)/7),.018,j%3?reflejo:espuma)
    viga(p(.539,4.113),p(.638,3.399),.014,espuma)
  }
}
