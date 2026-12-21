const { sin,PI }=Math
const chapa=0xc48c64, luz=0xe1ad85, sombra=0x8d5240, canto=0x674737
const crema=0xe9d8bc, pardo=0x976437
const tipos=[0xd68533,0xb44328,0xecbd58,0x8da347,0xc46135,0x8b3c3d]
const toldos=[0xe3b78a,0x9f4f3b,0xdfd5bb,0x557988,0xd9985b,0xcbc8ab]

// Los puestos de León se abren a la calle. Desde la plaza se distingue
// la espalda de chapa, lisa y ocre, y el encuentro de las bóvedas.
const fila=13,ancho=2.946,primero=3.53
export function limitesMercado(bloqueo) {
  for(let i=0;i<fila;i++) {
    const x=primero+i*ancho
    for(let j=0;j<=4;j++)for(let k=0;k<4;k++)bloqueo(x+.199+j*.644,.594+k*.786,.514)
  }
  for(let j=0;j<21;j++)for(let k=0;k<4;k++)bloqueo(.506+k*.713,20.434+j*.719,.535)
}

function venta({caja,viga,globo},x,i,r) {
  const persiana=i===4 || i===7 || i===12
  caja(x,1.216,1.425,2.815,2.124,.077,persiana?0xb78161:0x4c382a)
  caja(x,2.216,.241,ancho,.231,.226,sombra)
  if(persiana) {
    caja(x,1.156,.321,2.827,2.046,.123,chapa)
    for(let j=1;j<17;j++)caja(x,.152+.118*j,.246,2.821,.033,.091,luz)
    return
  }
  const lona=toldos[(i*3+Math.floor(i/2))%6]
  caja(x,2.291,-.454,ancho-.011,.046,1.851,lona,0,-.211)
  caja(x,2.057,-1.334,ancho-.024,.146,.033,lona)
  for(const s of [-1,1])viga([x+s*1.354,1.777,.246],[x+s*1.354,2.069,-1.316],.038,canto)
  caja(x,.574,.087,2.737,.912,.938,0x825032)
  for(let j=0;j<4;j++) {
    const a=x+(j-1.5)*.679
    const tono=tipos[(i*2+j)%6]
    caja(a,.93,-.032,.663,.23,.941,pardo,0,-.077)
    caja(a,1.062,-.041,.602,.145,.871,tono,0,-.128)
    caja(a,.843,-.537,.648,.127,.05,0xc18a55)
    for(let k=0;k<12;k++){
      const c=k%4
      globo(a+(c-1.5)*.153,1.132+.044*Math.floor(k/4)+.045*r(),-.319+Math.floor(k/4)*.239,.073+r()*.026,k%5?tono:tipos[(i+4+j)%6])
    }
  }
  for(let j=0;j<2;j++) {
    caja(x,1.294+j*.423,1.069,2.69,.072,.512,0xaa7444)
    for(let k=0;k<7;k++)caja(x+(k-3)*.361,1.483+j*.423,1.069,.311,.254,.283,tipos[(j+k+i)%6])
  }
}

function puestoLeon(g,i,r) {
  const {caja,paño,viga}=g
  const x=primero+(i+.5)*ancho
  const a=x-ancho*.5,b=x+ancho*.5
  const pared=i%3===1?0xcd956b:chapa
  caja(x,1.269,3.317,ancho,2.309,.095,pared)
  caja(x,.241,3.35,ancho,.226,.139,sombra)
  for(const u of [a,b]){
    caja(u,1.286,1.805,.094,2.344,3.141,pared)
    caja(u,1.283,3.384,.115,2.318,.117,luz)
  }
  const techo=(j,d)=>[a+ancho*j/8,2.396+.41*sin(j*PI/8),d]
  const zinc=i%3===1?0xa25345:0xb16a53
  for(let j=0;j<8;j++){
    paño(techo(j,.087),techo(j,3.469),techo(j+1,3.469),techo(j+1,.087),zinc)
    for(const d of [.141,3.4]){
      const p=techo(j,d),q=techo(j+1,d)
      paño(p,q,[q[0],2.377,d],[p[0],2.377,d],pared)
      viga(p,q,.038,sombra)
    }
  }
  for(const t of [0,4,8])viga(techo(t,.076),techo(t,3.501),.052,sombra)
  venta(g,x,i,r)
}

function puestoSoria({caja,viga,paño},i) {
  const z=21.533+i*2.863, gris=i%2?0x8a918b:0xb4b3a6
  caja(2.792,1.237,z,.106,2.253,2.848,chapa)
  caja(.569,1.183,z,.084,2.143,2.846,i===2?chapa:0x544032)
  for(const s of [-1,1]) {
    caja(1.58,1.266,z+1.398*s,2.432,2.236,.086,luz)
    const a=[.243,2.297,z+s*1.518],b=[3.026,2.297,z+s*1.518]
    const c=[2.061,2.829,z],d=[1.139,2.829,z]
    paño(a,b,c,d,gris)
    paño(a,d,[a[0],a[1],z],a,gris)
    paño(b,c,[b[0],b[1],z],b,gris)
    viga(a,d,.053,crema)
    viga(b,c,.046,gris)
    for(let j=0;j<12;j++){
      const x=.354+j*.231
      viga([x,2.322,a[2]],[1.166+.078*j,2.831,z],.025,crema)
    }
  }
  if(i===2)return
  caja(.281,.589,z,.827,.918,2.74,i%2?crema:chapa)
  caja(.295,1.094,z,.937,.086,2.772,pardo)
  caja(-.239,2.21,z,1.368,.043,2.796,toldos[i])
  caja(-.909,2.125,z,.043,.137,2.797,toldos[i])
  for(let j=0;j<9;j++)caja(.184,1.244,z+(j-4)*.293,.633,.217,.231,tipos[(j+3*i)%6])
}

export function mercadoRancheria(g,r) {
  for(let i=0;i<fila;i++)puestoLeon(g,i,r)
  for(let i=0;i<5;i++)puestoSoria(g,i)
}
