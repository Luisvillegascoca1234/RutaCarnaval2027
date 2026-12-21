import { vano } from './potosiNorteCasas'
import { prohibido } from './rodriguezPiezas'

const cemento=0xa89c8a,caravista=0xebb697, ladrillo=0xbc7658

// El bloque opaco se interrumpe a dos metros del lindero. Entre las
// losas se ve la tabiquería interior a través de los vanos sin enlucir.
// Los pretiles y los machones varían de piso a piso.
function obraAbierta(g,detalle) {
  const {W,H,p,box,panel}=g
  const base=p.base||3.52, plantas=p.pisos||3, alto=(H-base)/plantas
  const c=p.estructura||cemento,tono=p.tonoLadrillo||caravista
  const pilares=p.pilares||[.021,.483,.979], fondo=p.fondo||9.876
  if(!detalle) {
    box(W/2,H/2,-(fondo+2.34)/2,W,H,fondo-2.34,ladrillo)
    box(W/2,base/2,-1.176,W,base,2.356,p.color)
    g.mosaico(W/2,base/2,.017,W,base,p.revestir||tono,p.muro||'ladrillo',2.147,1.344)
    for(const s of [-1,1]) {
      const x=s<0?0:W
      box(x-.091*s,(H+base)/2,-1.16,.184,H-base,2.364,ladrillo)
      const t=g.plano(x,-fondo,x,0)
      t.mosaico(fondo/2,H/2,.009*s,fondo,H,tono,'ladrillo',2.376,1.492)
      for(const f of [.017,.393,.764,.984])t.panel(f*fondo,H/2,.022*s,.194,H,c)
      for(let j=0;j<=plantas;j++)t.panel(fondo/2,base+j*alto-.134,.023*s,fondo,.259,c)
    }
    for(const f of pilares)box(f*W,H/2,.034,.241,H,.194,c)
  }else{
    for(const f of pilares)for(const s of [-1,1]) {
      const x=f*W+.073*s
      box(x,H+.428,-.059,.019,.87,.018,0x674539)
      for(let i=0;i<3;i++)box(x,H+.119+.267*i,-.059,.149,.017,.024,0x604539)
    }
    if(p.noAparcar)prohibido(g,W*p.noAparcar,1.836,.117)
  }
  for(let i=0;i<plantas;i++){
    const y=base+i*alto, vuelo=p.vuelos?.[i]??.658
    const h=p.pretiles?.[i]??1.047
    if(!detalle){
      box(.5*W,y-.127,(vuelo-2.41)/2,W,.252,vuelo+2.41,c)
      box(.5*W,y+h/2,vuelo-.104,W,h,.212,ladrillo)
      g.mosaico(W/2,y+h/2,vuelo+.018,W,h,tono,'ladrillo',2.21,1.334)
      panel(W/2,y+alto/2,-2.316,W,alto,0x886f5e,'ladrillo')
      for(const f of pilares){
        const extremo=f===pilares[0]||f===pilares.at(-1)
        const b=extremo?.316:(p.machon||.514)
        box(f*W,y+(h+alto)/2,vuelo/2,b,alto-h,vuelo+.121,ladrillo)
        g.mosaico(f*W,y+(h+alto)/2,vuelo+.074,b,alto-h,tono,'ladrillo',2.21,1.334)
        box(f*W,y+alto/2,-1.12,.113,alto,2.461,0xb87553)
      }
      for(let j=1;j<pilares.length;j++){
        const x=(pilares[j-1]+pilares[j])/2*W
        panel(x,y+1.126,-2.288,1.279,2.251,0x413c37)
        box(x,y+h+.429,vuelo-.148,.079,.837,.075,c)
        box(x,y+h+.832,vuelo-.148,W*(pilares[j]-pilares[j-1]),.048,.054,c)
      }
      if(i===plantas-1)box(W/2,H-.114,(vuelo-2.411)/2,W,.228,vuelo+2.411,c)
    }else {
      for(let j=.234;j<W;j+=.524)box(j,y-.178,vuelo/2,.105,.199,vuelo+.052,0x81786c)
      for(let j=0;j<4;j++) {
        const x=1+g.r()*(W-2)
        box(x,y+h+.093,vuelo-.122,.298,.181,.179,ladrillo)
      }
    }
  }
  for(const [f,b,t,h,color] of p.vanos)vano(g,detalle,f*W,b,h,c,t,color,.085)
}
export const obrasEnLadrillo={obraAbierta}
