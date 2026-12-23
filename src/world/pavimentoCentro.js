import { random } from './path'
import { calzada, pieDeAcera, tramos } from './ejesCentro'

// En el mapa de desgaste sólo se toca el canal rojo. Los otros dos
// contienen las sombras de las dos direcciones de luz.
export function rodaduras(ctx){
  for(const tramo of tramos){
    const {dx,dz,nx,nz,x0,z0,L,adoquin,principal,semilla}=tramo
    const {centro:mitad,semi:semicalzada}=calzada(tramo,L/2), pie=pieDeAcera(tramo,L/2)
    const r=random(semilla)
    ctx.save()
    ctx.transform(dx,dz,nx,nz,x0,z0)
    const asfalto=ctx.createLinearGradient(0,pie-.1,0,mitad+.25)
    asfalto.addColorStop(0,'#d9ffff')
    asfalto.addColorStop(.146,'#afffff')
    asfalto.addColorStop(.39,adoquin?'#d4ffff':'#bcffff')
    asfalto.addColorStop(1,adoquin?'#cfffff':'#b3ffff')
    ctx.fillStyle=asfalto
    ctx.fillRect(-3.8,pie-.01,L+7.6,semicalzada+.42)
    const vias=semicalzada<2.8?[mitad-.72]:[mitad-.736,mitad-2.17]
    for(const d of vias){
      const grad=ctx.createLinearGradient(0,d-.612,0,d+.612)
      grad.addColorStop(0,'#ffffff')
      grad.addColorStop(.47,adoquin?'#baffff':principal?'#96ffff':'#9fffff')
      grad.addColorStop(1,'#ffffff')
      ctx.fillStyle=grad
      ctx.fillRect(-1.17,d-.611,L+2.34,1.223)
    }
    if(!adoquin)for(let s=7+r()*9;s<L-12;s+=11+r()*24) {
      const w=.772+r()*1.162
      ctx.fillStyle=r()<.428?'#8affff':'#9cffff'
      ctx.fillRect(s,pie+.241+(semicalzada-w)*r(),.849+r()*3.397,w)
    }
    ctx.restore()
  }
}

// Dos aceras enfrentadas pueden declarar el mismo cruce, una con semáforo y otra con
// un paso suelto, y salían dos cebras pegadas. Se queda la del semáforo.
const cebras=new Map()
{
  const pintadas=[]
  const reservar=(t,s,tipo)=>{
    const [x,z]=t.punto(s,calzada(t,s).centro)
    if(pintadas.some(q=>Math.hypot(q.x-x,q.z-z)<6.2 && Math.abs(q.dx*t.dx+q.dz*t.dz)>.9))return
    pintadas.push({x,z,dx:t.dx,dz:t.dz})
    cebras.set(t,{...cebras.get(t),[tipo]:true})
  }
  for(const t of tramos)if(t.semaforo && (t.semaforo==='inicio'?t.desde:t.hasta)!=='BOLÍVAR')
    reservar(t,t.semaforo==='inicio'?.425:t.L-.425,'semaforo')
  for(const t of tramos)if(t.paso)reservar(t,t.paso,'paso')
}

export function marcasCentro(stamp){
  for(const t of tramos){
    const {punto,L,giro,lado,adoquin,principal,pagador,z0}=t
    const r=random(t.semilla)
    const pintar=(id,s,d,w,h,c=0xffffff,turn=0)=>stamp(id,...punto(s,d),giro+turn,w,h,c)
    const unico=lado==='O'||lado==='N'
    for(let s=6.75;s<L;s+=14.04) {
      const {centro,semi}=calzada(t,s), pie=pieDeAcera(t,s)
      pintar(5,s,pie+.49,.887,14.211,0xcebaa9)
      if(!adoquin) {
        pintar(4,s,centro-Math.min(1.493,semi*.48)+.207*(r()-.5),2.034,14.478,0xc4b8af)
        if(r()<.44)pintar(8,s,pie+.564+r()*(centro-pie-.93),.82+1.17*r(),.571+1.522*r(),0xb6a79a,6*r())
      }
    }
    if(L>13)for(const s of [3.211+r()*3.65,L-2.746-r()*3.854])pintar(7,s,pieDeAcera(t,s)+.354,.36,.829)
    if(cebras.get(t)?.paso){
      const {centro,semi}=calzada(t,t.paso)
      const n=Math.max(4,Math.floor((semi*2-.15)/.824))
      for(let i=0;i<n;i++)pintar(i%4,t.paso,centro+.824*(i-(n-1)/2),.451,2.649,0xebe5ce)
    }
    if(t.flecha){
      const {s,sentido=1,raya,desv=0}=t.flecha, {centro,semi}=calzada(t,s)
      const eje=centro+desv, sig=Math.sign(t.nx*Math.cos(giro)-t.nz*Math.sin(giro))||1
      if(raya!=null)pintar(0,raya,centro,semi*2-.4,.22,0xe8e4db)
      pintar(0,s-sentido*.38,eje,.34,2.45,0xebe5ce)
      pintar(1,s+sentido*.8,eje-.28,.28,1.05,0xebe5ce,sentido*sig*.66)
      pintar(2,s+sentido*.8,eje+.28,.28,1.05,0xebe5ce,-sentido*sig*.66)
      pintar(3,s+sentido*.94,eje,.4,.52,0xebe5ce)
    }
    if(unico && L>28){
      for(let s=L*.31;s<L-10;s+=38+r()*35)pintar(6,s,calzada(t,s).centro+.675-r()*1.991,.713,.713,0xb3aba5,6*r())
      if(!adoquin && (pagador || t.discontinua)){
        const d=pagador && z0>910 && z0<1220?-.698:0
        for(let s=7.38;s<L-4;s+=5.713)if(r()>.057)pintar(Math.floor(4*r()),s,calzada(t,s).centro+d,.114,2.187+r()*.797,0xe8e4d7)
      }
    }
    if(unico && t.dobleAmarilla){
      const metros=5.91, n=Math.ceil((L-2)/metros)
      for(const k of [-.117,.117])for(let i=0;i<n;i++)
        pintar(Math.floor(4*r()),L*(i+.5)/n,calzada(t,L*(i+.5)/n).centro+k,.096,L/n+.02,0xe7b657)
    }
    if(pagador && lado==='E' && z0>335 && z0<1201){
      for(let s=4;s<L-5;s+=5.91)
        pintar(Math.floor(r()*4),s,pieDeAcera(t,s)+2.166,.094,5.968,0xe4bb58)
    }
    // Un solo juego de franjas por paso. Los semáforos de lados opuestos
    // de una misma intersección corresponden a dos pasos diferentes.
    if(cebras.get(t)?.semaforo){
      const inicio=t.semaforo==='inicio'
      const s=inicio?.425:L-.425, {centro,semi}=calzada(t,s)
      const n=Math.max(4,Math.floor((semi*2-.21)/.812))
      for(let i=0;i<n;i++)pintar(i%4,s,centro+(i-(n-1)*.5)*.814,.432,2.47,principal?0xf1e8d7:0xd9d2c5)
      // En la Brasil la mediana corta la raya de detención.
      const medio=t.calle==='BRASIL'?semi/2:0
      pintar(0,s+(inicio?1.932:-1.932),centro-medio,2*(semi-medio)-.369-medio*.4,.212,0xe8e4db)
    }
  }
}
