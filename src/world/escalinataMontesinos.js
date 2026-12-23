import {
  pie,giroGradas,vuelos,terreno,largoGradas,semianchoGradas,zocaloGradas,cotaPie,
} from './pisoMontesinos'
import * as M from './oeste/materia'

const crema=0xe2d2af, ocre=0xbc705d, terracota=0xc35946, grada=0xba483b
const hierro=0x484a48, piedra=0x807568
// Cemento pintado y pisado en las gradas; revoque en las jardineras.
const materia={mapa:M.tabla(
  [M.HORMIGON,[terracota,ocre,grada,piedra,0xb18a7a,0xdb8970,0x8b6b60]],
  [M.ESTUCO,[0x984535]],[M.CAL,[crema]],[M.CHAPA,[hierro,0x74644e]],
)}
const lados=[-1,1]
const blanco=0xeee2cc, bordes=[-3.754,-2.207,-1.29,1.29,2.207,3.754]
const cantoSuperior=vuelos.at(-2)[1]

// Las cuatro esquinas de una huella quedan a la misma cota, incluso
// con la calle inclinada. Las juntas acaban en las bandas laterales.
function huella({paño},a,b,lo,hi,descanso){
  const A=lo-terreno(a), B=hi-terreno(a), C=hi-terreno(b)
  for(let k=1;k<bordes.length;k++){
    const d=bordes[k-1],e=bordes[k]
    const borde=k===2||k===4
    const tono=descanso?(borde?piedra:0xb18a7a):borde?ocre:terracota
    paño([a,B,d],[a,B,e],[b,C,e],[b,C,d],tono)
    if(A<B)paño([a,A,d],[a,B,d],[a,B,e],[a,A,e],borde?piedra:grada)
  }
  if(!descanso){
    paño([a,B+.004,-3.75],[a,B+.004,3.75],[a+.042,B,3.75],[a+.042,B,-3.75],0xdb8970)
  }else{
    const n=Math.max(1,Math.round((b-a)/.622))
    for(let k=0;k<n;k++){
      const s=a+(b-a)*k/n, y=hi-terreno(s)+.005
      paño([s,y,-3.75],[s,y,3.75],[s+.019,y,3.75],[s+.019,y,-3.75],0x8b6b60)
    }
  }
  for(const d of [-semianchoGradas,semianchoGradas]){
    paño([a,0,d],[a,B,d],[b,C,d],[b,0,d],ocre)
    // En el último vuelo las esquinas de las casas dejan a la vista
    // el canto de la losa. El sardinel termina en la calle La Plata.
    if(a>=cantoSuperior){
      const e=d-Math.sign(d)*.126
      const u=[a,B+.152,d],v=[b,C+.152,d],w=[b,C+.152,e],t=[a,B+.152,e]
      paño(u,v,w,t,blanco,M.CAL)
      paño(u,v,[b,C,d],[a,B,d],grada)
      paño(t,w,[b,C,e],[a,B,e],grada)
      paño(t,u,[a,A,d],[a,A,e],ocre)
      paño(v,w,[b,C,e],[b,C,d],ocre)
    }
  }
}

// Jardinera escalonada, con el borde exterior rojo y el canto de cal.
function jardinera({paño,verde},a,b,cota,d,i){
  function albardilla(x,z,l,r,y,h,c){
    const p=(s,t,alto)=>[s,cota-terreno(s)+alto,t]
    const u=p(x,l,y),v=p(x,r,y),w=p(z,r,y),q=p(z,l,y)
    paño(u,v,w,q,c)
    paño(u,v,p(x,r,y-h),p(x,l,y-h),c)
    paño(q,w,p(z,r,y-h),p(z,l,y-h),c)
    for(const t of [l,r])paño(p(x,t,y),p(z,t,y),p(z,t,y-h),p(x,t,y-h),c)
  }
  const l=d-.449, r=d+.449
  albardilla(a,b,l,r,.321,.982,0x984535)
  albardilla(a,b,l,r,.397,.077,crema)
  for(const t of [a,b-.097])albardilla(t,t+.097,l,r,.57,.24,crema)
  for(const t of [l,r-.109])albardilla(a,b,t,t+.109,.57,.213,crema)
  const filo=t=>[a+.1,(a+b)/2,b-.1].map(s=>[s,cota-terreno(s)+.44,t])
  verde.lecho(filo(l+.112),filo(r-.112),{desgaste:.5+.1*(i%3),seco:.6,maleza:.06,orilla:.12})
  for(let k=0;k<(b-a)*1.131;k++){
    const s=a+.33+k*.751
    if(s>b-.27)break
    const y=cota-terreno(s)+.42,t=d+.117*Math.cos(k+i)
    if((i+k)%3===0)verde.mata(s,y,t,.42,{paja:i%2>0&&'verde'})
    else if((i+k)%3===1)verde.vaso(s,y,t,.5+.08*(k%3))
    else verde.flores(s,y,t,.22,.32,i%2?0xd9b23f:0xc4494a)
  }
}

function farol({tubo,globo,caja},s,d,y){
  tubo(s,y+.272,d,.153,.544,hierro)
  tubo(s,y+1.651,d,.059,2.427,hierro)
  for(const h of [.087,.54,.603,2.691,2.754])tubo(s,y+h,d,.118,.04,0x74644e)
  caja(s,y+2.86,d,.351,.085,.351,hierro)
  globo(s,y+3.093,d,.237,blanco,.293)
  tubo(s,y+3.339,d,.136,.061,hierro)
  globo(s,y+3.428,d,.058,0x736750)
}

export function escalinataMontesinos(conjunto){
  conjunto(...pie,giroGradas,obstaculo=>{
    const tramos=[],jardines=[],luces=[]
    let s=0,y=zocaloGradas+cotaPie
    for(const [i,[a,b,n,cota]] of vuelos.entries()){
      tramos.push([s,a,y,y,true])
      if(i%2===1||i===0)for(const d of [-2.156,2.156]){
        const x=(s+a)/2
        luces.push([x,d,y-terreno(x)])
        obstaculo(x,d,.353)
      }
      const paso=(b-a)/n, alto=(zocaloGradas+cota-y)/n
      for(let k=0;k<n;k++)
        tramos.push([a+paso*k,a+paso*(k+1),y+alto*k,y+alto*(k+1),false])
      if(i>0)for(const lado of lados){
        const d=lado*1.748
        for(let j=0;j<3;j++){
          const k=Math.round(n*j/3),l=Math.round(n*(j+1)/3)
          jardines.push([a+k*paso,a+l*paso,y+alto*l,d,i+j])
        }
        for(let x=a+.074;x<b+.104;x+=.229)obstaculo(x,d,.596)
      }
      y=zocaloGradas+cota
      s=b
    }
    tramos.push([s,largoGradas,y,y,true])
    for(const k of lados)for(let a=cantoSuperior;a<largoGradas-.19;a+=.278)
      obstaculo(a,k*(semianchoGradas-.041),.251)
    return g=>{
      for(const t of tramos)huella(g,...t)
      for(const p of jardines)jardinera(g,...p)
      for(const p of luces)farol(g,...p)
    }
  },{materia})
}
