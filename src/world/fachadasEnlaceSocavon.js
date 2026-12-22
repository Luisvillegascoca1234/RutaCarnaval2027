import { volumen } from './colegiosPiezas'
import { medida, sombrear } from './enlaceSocavonPiezas'

// Estilos de Petot (Bolívar–Adolfo Mier), Linares y Baptista (Bolívar–
// Adolfo Mier) y Adolfo Mier (Baptista–Linares). Casi todos los predios se
// anotan en enlaceSocavon.js con las medidas de la ortofoto y los dibuja el
// motor `medida`; aquí quedan las piezas con geometría curva o repetida.

// Mirador curvo de la torre: paño de vidrio en arco rebajado sobre un
// antepecho blanco abombado que sale 12 cm más.
function mirador(g,detalle,a0,a1,yb,ys,y1,vuelo,vidrio,blanco){
  const {quad,box}=g, n=6
  const P=(i,e)=>{const t=i/n;return [a0+(a1-a0)*t,.25+vuelo*(1-(2*t-1)**2)+e]}
  if(detalle){
    for(let i=0;i<=n;i+=2){
      const [a,d]=P(i,.03)
      box(a,(ys+y1)/2,d,.05,y1-ys,.05,0xd5dbd8)
    }
    return
  }
  for(let i=0;i<n;i++){
    const [a,d]=P(i,0),[b,e]=P(i+1,0),[p,q]=P(i,.14),[r,s]=P(i+1,.14)
    quad([a,ys,d],[b,ys,e],[b,y1,e],[a,y1,d],i%2?vidrio:sombrear(vidrio,.9))
    quad([p,yb,q],[r,yb,s],[r,ys,s],[p,ys,q],blanco)
    quad([p,ys,q],[r,ys,s],[r,ys,0],[p,ys,0],blanco)
    quad([p,yb,0],[r,yb,0],[r,yb,s],[p,yb,q],sombrear(blanco,.8))
  }
  for(const [a,s] of [[a0,-1],[a1,1]])
    quad([a,yb,0],[a,yb,.39],[a,y1,.39],[a,y1,0],sombrear(blanco,s>0?.92:.86))
}

// Torre de nueve plantas de vidrio turquesa (Petot, acera este). Planta
// baja de azulejo azul con faja amarilla; tres pisos de miradores curvos
// por parejas y cinco de fachada levemente abombada con antepechos
// grises. En el centro, la escalera acristalada con perfiles blancos.
function torreTurquesaSoc(g,detalle){
  const {W,H,box,panel,quad}=g
  const k=W/17.4, A=a=>a*k, blanco=0xe4e4e0, gris=0xc9c5bf, vidrio=0x6b9f9b, alto=0x6c918f
  const pares=[[.1,3.7],[3.9,6.7],[11,13.7],[13.9,17.4]]
  const pisos=[[3.4,4.75,6.5],[6.5,7.75,9.5],[9.5,10.85,12.9]]
  for(const [yb,ys,y1] of pisos)for(const [a0,a1] of pares)
    mirador(g,detalle,A(a0),A(a1),yb,ys,y1,.55,vidrio,blanco)
  // Cinco pisos altos: antepecho gris y vidrio corrido por paños.
  for(let j=0;j<5;j++){
    const yb=12.9+3.08*j, ys=yb+1.15, y1=yb+3.08
    for(const [a0,a1] of [[.1,6.8],[10.9,17.4]]){
      const n=4, P=(i,e)=>[A(a0+(a1-a0)*i/n),.25+.35*(1-(2*i/n-1)**2)+e]
      if(!detalle)for(let i=0;i<n;i++){
        const [a,d]=P(i,0),[b,e]=P(i+1,0)
        quad([a,ys,d-.05],[b,ys,e-.05],[b,y1,e-.05],[a,y1,d-.05],i%2?alto:sombrear(alto,.86))
        quad([a,yb,d],[b,yb,e],[b,ys,e],[a,ys,d],gris)
        quad([a,ys,d],[b,ys,e],[b,ys,0],[a,ys,0],blanco)
      }
      else for(let i=0;i<=n;i++){
        const [a,d]=P(i,-.02)
        box(a,(ys+y1)/2,d,i===2?.16:.06,y1-ys,.06,blanco)
        if(i<n&&(i+j)%2)box((a+P(i+1,0)[0])/2,ys+.7,d+.03,.42,.62,.05,0xd9d4c4)
      }
    }
  }
  if(!detalle){
    panel(W/2,(3.9+H-.3)/2,.1,A(4.1),H-4.2,0x74a8a2)
    for(const y of [3.4,6.55,10.1])box(W/2+A(y>9?0:.4),y+.28,.3,A(y>9?2.1:4.1),y>9?1.1:.5,.5,blanco)
    volumen(g,A(6.8),A(10.9),.35,-3,H-1.1,H+.5,blanco)
    for(const [a0,a1] of [[0,6.8],[10.9,17.4]])volumen(g,A(a0),A(a1),.42,-.1,H-.95,H,gris)
  }else{
    for(let y=4.4;y<H-1.2;y+=.98)box(W/2,y,.16,A(4.1),.06,.07,blanco)
    for(const a of [6.85,8.1,9.5,10.85])box(A(a),(3.9+H-1)/2,.16,.09,H-4.9,.09,blanco)
  }
  medida(g,detalle)
}

export const fachadasEnlaceSocavon={
  medidaSoc:medida,
  // Frente reservado: el volumen lo dibuja otro módulo (la esquina de
  // ladrillo de civicaMier.js, el chaflán de bolivarOeste.js).
  reservaSoc(){},
  torreTurquesaSoc,
}
