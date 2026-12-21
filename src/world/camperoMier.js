import { cal, hierro, lados } from './potosiNorteCasas'
import { pantalon } from './ropaMier'

const acero=0x92877c, azul=0x285978, gris=0xaaa799,laton=0xad9e87

// Techo y dobladillo comparten los puntos de control del borde exterior.
// Algunas mantas llegan hasta los cajones y otras dejan ver las prendas.
function lona(g,detalle,x,b,c,caida,tipo){
  const {quad,box}=g
  const vuelo=tipo==='envuelto'?1.212:1.037
  if(!detalle){
    let p
    for(let j=0;j<=10;j++){
      const f=j/10,u=x+b*(f-.5),s=Math.sin(f*Math.PI)
      const d=vuelo+.051*Math.sin(1.627*j+.46*x)
      const y=2.749-.116*s
      const bajo=caida-.24*s+.067*Math.sin(7*f)
      const q=[[u,3.021,.093],[u,y,d],[u+(x-u)*.024,bajo,d+.081-.112*s]]
      if(j){
        quad(p[0],q[0],q[1],p[1],c)
        if(caida<2.68){
          quad(p[1],q[1],q[2],p[2],c)
          const canto=t=>[t[0],t[1]-.03,t[2]+.006]
          quad(p[2],q[2],canto(q[2]),canto(p[2]),laton)
        }
      }
      if((j===0||j===10)&&tipo==='envuelto'){
        const a=[u,.256,.134]
        quad(q[0],q[1],q[2],a,c)
      }
      p=q
    }
    return
  }
  box(x,2.742,vuelo-.052,b,.042,.053,azul)
  for(const s of lados){
    const a=x+b*.472*s
    box(a,1.427,vuelo-.063,.041,2.62,.04,azul)
    box(a,2.749,vuelo/2,.038,.037,vuelo,acero)
    if(tipo==='estructura'){
      box(a,1.389,.236,.041,2.486,.04,azul)
      for(let i=0;i<3;i++) box(a,.461+i*.732,.594,.037,.049,.873,azul)
    }
  }
  if(tipo==='estructura'){
    for(let i=0;i<3;i++)box(x,.442+i*.733,.286,b*.953,.043,.046,azul)
    box(x,.538,.612,b*.957,.063,.731,gris)
  }
}

function perchero(g,x,b,j){
  const {box,panel}=g
  box(x,2.57,.343,b-.18,.042,.046,hierro)
  const n=Math.floor(b/.321)
  for(let i=0;i<n;i++){
    const a=x+b*((i+.5)/n-.5),c=[0x21263c,0x333544,0x405c75,0x913834,0x493f47][(i+3*j)%5]
    box(a,1.997,.255,.297,1.041,.111,c)
    panel(a,2.434,.32,.282,.036,0x726452)
    panel(a+.081,2.319,.324,.068,.115,cal)
  }
}

function carrito(g,x){
  g.box(x,.598,.676,1.797,.509,.84,0x477143)
  g.box(x,.903,.683,1.892,.101,.846,0x94704c)
  for(let i=0;i<4;i++){
    const a=x+.432*(i-1.5)
    g.round(a,.947,1.397,.704,.193,acero,.194,9)
    g.round(a,1.384,1.469,.704,.213,gris,.022,9)
    g.ring(a,1.182,.881,.179,.12,.022,gris,8)
  }
  for(const s of lados)g.ring(x+.618*s,.325,1.082,.162,.161,.057,hierro,11)
}

function camperoMier(g,detalle){
  const {W,H,p,box,panel}=g
  const b=W/p.puestos.length
  if(!detalle){
    box(W/2,H+.029,-3.669,W,.128,7.47,acero)
    box(W/2,H+.14,.176,W,.104,1.918,p.chapa,.204)
    box(W/2,H+.005,1.064,W,.089,.155,0x97392f)
    box(W/2,H+.759,-.627,W,.049,.057,gris)
  }else{
    for(let x=.09;x<W;x+=.173)box(x,H+.207,.173,.039,.048,1.922,0xba655b,.204)
  }
  for(const [i,[tipo,color,caida]] of p.puestos.entries()){
    const x=b*(i+.5),y=H*.494,paso=tipo==='paso',ropa=tipo==='ropa'||tipo==='perchero'
    if(!detalle){
      box(x-b/2+.061,y,.093,.112,H,.247,0xcbb694)
      box(x-b/2+.061,H+.446,-.623,.058,.657,.057,gris)
      panel(x,y,.027,b-.113,H-.097,0xddd3bc,'cortinaMetal')
      if(ropa||paso){
        panel(x,1.565,.071,b-.17,2.863,paso?0x392f2b:0xb7a795,paso?null:'ropa')
        if(paso){
          for(const s of lados)panel(x+s*b*.374,1.325,.124,b*.149,2.34,0xcdbb9b,'telas')
          panel(x,1.362,.121,b*.489,1.856,0x88785f,'malla')
          box(x,.154,.197,b-.119,.088,.366,laton)
        }
      }
    }
    if(color)lona(g,detalle,x,b-.062,color,caida,tipo)
    if(!detalle)continue
    if(ropa){
      perchero(g,x,b,i)
      for(let j=0;j<4;j++)pantalon(g,x+.51*(j-1.5),.149,.52+.136*(j%2),3*i+j,i%2===1&&j===0)
    }
    if(tipo==='carro')carrito(g,x)
  }
}

export const puestosDelMercado={camperoMier}
