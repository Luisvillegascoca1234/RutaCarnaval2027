import { ventana } from './carpinteria'
import { cal, lados, zocalo } from './potosiNorteCasas'

const azul=0x223f4d, pizarra=0x485358, ladrillo=0xa84e33, ocre=0xbc8057
const yeso=0xe6ddcc, marfil=0xe7d7b8, roble=0x704733, beige=0xc1ae8a, verde=0x54612e

// Traba del ladrillo en dinteles de medio punto y en el festón
// invertido del patio. El ancho de la junta se mantiene a cada radio.
function dovelas(g,x,y,d,r,alto,abajo=false){
  const signo=abajo?-1:1
  const n=Math.max(3,Math.round(r*29))
  function punto(k,t){
    const a=k*Math.PI/n
    return [x+(r+t)*Math.cos(a),y+signo*(alto+t)*Math.sin(a),d]
  }
  for(let k=0;k<n;k++){
    g.quad(punto(k+.04,0),punto(k+.96,0),punto(k+.96,.162),punto(k+.04,.162),k%5?ladrillo:ocre)
  }
}

function festonesCaro(g,detalle){
  const {W,H,box,panel,quad}=g
  const w=W/3,x=W*.377
  if(!detalle){
    box(W/2,2.116,-1.372,W,4.239,2.812,azul)
    box(W/2,1.181,-3.722,W,2.383,2.91,0x7b6d51)
    box(W*.339,2.241,.035,W*.675,4.103,.026,cal)
    zocalo(g,.661,0x756047,'piedra',.073)
    for(let i=0;i<3;i++){
      const x=w*(i+.5),c=i===2?azul:cal
      const p=t=>[x+w*.497*Math.cos(t),H-.614*Math.sin(t),.042]
      for(let j=0;j<16;j++){
        const a=p(j*Math.PI/16),b=p((j+1)*Math.PI/16)
        quad([a[0],4.116,.041],[b[0],4.116,.041],b,a,c)
      }
    }
  }else{
    for(let i=0;i<3;i++)dovelas(g,w*(i+.5),H,.089,w*.434,.512,true)
    // Banderines tensados entre las tres peinetas de la tapia.
    for(let i=0;i<11;i++){
      const f=i/11,u=(i+.89)/11,t=(u+f)/2
      const h=a=>H+.323-.372*Math.sin(a*Math.PI)
      const p=[t*W,h(t)-.371,.021]
      quad([f*W,h(f),.027],[u*W,h(u),.027],p,p,[0xb52727,0xeabe40,0xb53029][i%3])
    }
  }
  ventana(g,detalle,x,1.931,W*.4,2.042,yeso,'cristal',.124,3)
  if(detalle)g.grille(x,1.928,.217,W*.393,2.008,.27,cal)
}

function ventanaArco(g,detalle,x,y,r,d){
  const {panel,box,line}=g
  const b=2*r,h=1.321
  if(!detalle){
    panel(x,y-h/2,d,b,h,0xa7a4a0,'visillo')
    box(x,y-h-.087,d+.073,b+.185,.123,.183,ladrillo)
    g.arch(x,y,d+.111,r,.703,.161,0xce987a,0xa09889,20,.095)
    for(const s of lados)panel(x+s*(r+.064),y-.253,d+.116,.149,.514,ladrillo)
    return
  }
  dovelas(g,x,y,d+.126,r,.702)
  g.arch(x,y,d+.162,r-.066,.628,.067,cal,null,16,.049)
  for(const s of [-1,0,1]){
    panel(x+s*r*.956,y-h/2,d+.127,.062,h,cal)
    line(x,y,x+s*.63*r,y+.611,d+.123,.033,cal)
  }
  panel(x,y,d+.127,b,.081,cal)
  for(let i=0;i<12;i++)panel(x+b*(i/12-.462),y-h-.084,d+.177,.016,.117,marfil)
}

function jardin(g,detalle,x,w,h){
  const {box,quad,r}=g
  if(!detalle){
    box(x,h*.551,-.633,w,h*.768,.644,0x424b2c)
    for(let i=0;i<7;i++)g.round(x+w*(i-3)/7,.631,h*(.916+.276*r()),-.591,.307,i%2?verde:0x47502e,.145,7)
  }else{
    for(let i=0;i<85;i++){
      const a=x+(r()-.5)*w,y=.445+r()*h*.847
      const u=.094+.086*r(),d=-.297+r()*.136
      quad([a-u,y,d],[a-.069,y-u,d+.038],[a+u,y+.047,d],[a,y+u,d+.059],
        [0x617442,0x677c44,0x404c27,0x4c592d][i%4])
    }
  }
}

function arcosCaro(g,detalle){
  const {W,H,box,panel,quad}=g
  const d=-1.982
  if(!detalle){
    box(W/2,H/2,d-3.736,W,H,7.438,cal)
    box(W/2,.088,d*.497,W,.124,-d,beige)
    g.mosaico(W/2,H*.5,d,W,H,cal,'estuco',3.71,3.178)
    box(W/2,3.927,d+.052,W,.086,.138,beige)
    box(W*.678,H-.097,d+.089,W*.63,.194,.171,0xb69d85)
    box(W*.702,H-.039,d+.162,W*.638,.171,.538,roble)
    const t=W*.371
    quad([0,H,d],[t,H,d],[t,H+.972,d],[0,H,d],cal)
    g.line(0,H,t,H+.972,d+.177,.133,roble)
    quad([0,H,d+.37],[t,H+.972,d+.37],[t,H+.972,d-4.481],[0,H,d-4.481],0x92644a)
    for(let i=0;i<10;i++)box(W*(.034+.092*i),H-.159,d+.224,.136,.132,.573,roble,.123)
  }
  for(let j=0;j<3;j++){
    const x=W*(j+.5)/3
    for(const s of lados){
      ventanaArco(g,detalle,x+s*.074*W,6.052,W*.061,d+.018)
      if(j<2)ventanaArco(g,detalle,x+s*.074*W,2.807,W*.061,d+.016)
    }
  }
  const puerta=W*.838
  if(!detalle){
    panel(puerta,1.497,d+.052,W*.227,2.728,0xdbd6c5,'porton')
    g.arch(puerta,2.768,d+.163,W*.117,.459,.121,ladrillo,0xd2ccc4)
    box(puerta,3.731,d+.366,W*.322,.142,.765,roble,.118)
  }else for(let i=0;i<21;i++)box(puerta+W*.015*(i-10),3.827,d+.381,.157,.115,.889,ladrillo,.139)
  // La verja sigue a línea de calle y el jardín queda detrás.
  const n=4,b=(W-.199)/n
  for(let i=0;i<=n;i++){
    const a=.099+i*b
    if(!detalle){
      box(a,1.334,-.052,.153,2.486,.196,azul)
      box(a,2.542,-.047,.207,.087,.241,cal)
      box(a,2.601,-.036,.239,.052,.265,pizarra)
    }
    if(i===n)break
    if(i<3)jardin(g,detalle,a+b/2,b-.145,i===2?2.612:2.317)
    if(!detalle)for(const y of [.335,1.212,2.052])box(a+b/2,y,.053,b,.041,.047,cal)
    else for(let j=0;j<14;j++){
      const f=(j+.5)/14,x=a+b*f,h=2.171+.299*Math.sin(f*Math.PI)
      box(x,h/2+.087,.056,.027,h-.027,.03,cal)
      g.round(x,h+.061,h+.144,.055,.045,cal,0,5)
      if(j%2===0)g.ring(x,1.162,.082,.051,.121,.017,cal,8)
    }
  }
}

export const casasArcosCaro={arcosCaro,festonesCaro}
