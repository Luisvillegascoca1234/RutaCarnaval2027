import { ventana } from './carpinteria'
import { pisoCuesta } from './pisoCuesta'
import { altitude } from './grade'
import { losasOchava } from './losasOchava'
import { cajaLuz } from './potosiCasas'
import { garabato, lados, vano } from './potosiNorteCasas'
import { lajas } from './rodriguezPiezas'

const acero=0x843f32, madera=0x784735, guinda=0x784035, cobre=0x9c5c42
const gris=0x939086, sillar=0xbaa48a, borde=0xcdbc9e, yeso=0xdfd0ba
const tonos=[0x9f9382,0x91826f,0xaca18f,0x988977,0xab9f8f,0xb6a998]

// El afloramiento baja hasta el arranque de las dos escaleras. Aristas
// comunes entre las facetas y alturas distintas a los lados de la fisura.
function veta(g,a,b,perfil,vuelo){
  const {r,quad}=g
  const n=perfil.length-1,m=8
  const fila=j=>perfil.map((h,i)=>{
    const t=j/m
    return [a+(b-a)*(i+(i&&i<n?(r()-.5)*.38:0))/n,
      -.026+(h+.026)*(t+(j&&j<m?(r()-.5)*.079:0)),
      -.081+vuelo*(1-t*.685)*(i&&i<n?.772+.184*r():.041)]
  })
  const tono=()=>tonos[Math.floor(r()*tonos.length)]
  let inferior=fila(0)
  for(let j=0;j<m;j++){
    const superior=fila(j+1)
    for(let i=0;i<n;i++){
      const A=inferior[i],B=inferior[i+1],C=superior[i+1],D=superior[i]
      const c=tono()
      quad(A,B,C,A,c)
      quad(A,C,D,A,i%2?c:tono())
      if(j===m-1)quad(C,D,[D[0],D[1],-.11],[C[0],C[1],-.11],gris)
    }
    inferior=superior
  }
}

function pasamanos(g,a,b,ya,yb,d,n,curvas){
  const {box,line,ring}=g
  for(const y of [.092,.811])line(a,ya+y,b,yb+y,d,y>.7?.059:.027,acero)
  for(let i=0;i<=n;i++){
    const x=a+(b-a)*i/n,y=ya+(yb-ya)*i/n
    const w=i===0||i===n?.048:.024
    box(x,y+.379,d,w,.883,w,acero)
    if(curvas&&i<n)for(const s of lados)
      ring(x+(b-a)/n*.5,y+.45+(yb-ya)/n*.5+s*.103,d+.012,.087,.104,.016,acero,9)
  }
}

// Las dos puertas son particulares. Cada tramo termina en un descanso
// con un cuarto de vuelta y barandilla, sin prolongar la acera pública.
function entrada(g,detalle,x,y,n,paso,pie,m,vuelo,curvas=false){
  const {box}=g
  const d=1.127,fin=x+n*paso,h=(y-pie)/n,ancho=1.572
  const bajo=g.plano(fin+.964,0,fin+.964,vuelo+d)
  if(!detalle){
    box(x-ancho/2,y-.148,d/2,ancho,.296,d,0xb6a894)
    for(let i=0;i<n;i++)
      box(x+(i+.5)*paso,y-(i+.5)*h-.113,d/2,paso+.002,h+.229,d,0xc7bba9)
    box(fin+.482,pie/2,d/2,.964,pie,d,sillar)
    for(let i=0;i<m;i++){
      const alto=.133+(pie-.133)*(1-i/m)
      box(fin+.482,alto/2,d+(i+.5)*vuelo/m,.964,alto,vuelo/m+.002,0xbbb1a3)
    }
    return
  }
  pasamanos(g,x-ancho,x,y,y,d,6,curvas)
  pasamanos(g,x,fin,y,pie,d,Math.max(4,n-1),curvas)
  for(const desplazamiento of [0,.954]){
    pasamanos(bajo,d,d+vuelo,pie,.133,desplazamiento,m,curvas)
    if(!desplazamiento)pasamanos(bajo,0,d,pie,pie,0,4,curvas)
  }
  for(let j=0;j<8;j++)box(fin+.052+.123*j,pie+.361,d+.091,.024,.742,.024,acero)
  for(const h of [pie+.078,pie+.727])box(fin+.481,h,d+.09,.947,.035,.048,acero)
}

function puertaAlta(g,detalle,x,y,b,h,tono){
  const {panel,box}=g
  if(!detalle){
    panel(x,y+h/2,.065,b+.194,h+.091,0x493633)
    panel(x,y+h/2,.084,b,h,tono===madera?0xdaac76:0xc7a592,tono===madera?'madera':undefined)
    panel(x,y+h-.212,.09,b-.146,.269,0x504441,'cristal')
  }else{
    g.frame(x,y+h/2,.19,b,h,tono,.071,.14)
    for(const s of lados){
      for(let k=0;k<3;k++)g.frame(x+s*b*.248,y+.376+k*.715,.143,b*.5-.117,.625,tono,.049,.061)
      box(x+s*.107,y+1.132,.132,.072,.107,.098,0xca9761)
      panel(x+s*.264,y+h-.208,.138,.026,.269,tono)
    }
  }
}

function vidrioFijado(g,detalle,y,n){
  const {W,panel,box}=g
  if(!detalle){
    panel(W/2,y,.018,W,2.091,0x26505e,'espejo')
    for(let i=0;i<n;i++)panel((i+.5)*W/n,y,.03,W/n-.032,2.013,
      i===0||i===n-1?0x32515c:0x203f49,i===0||i===n-1?'cortina':'espejo')
    for(const s of lados)box(W/2,y+s*1.039,.041,W,.066,.083,0x2d3535)
  }else for(let j=1;j<n;j++){
    const a=j*W/n
    panel(a,y,.051,.019,2.021,0x658796)
    for(let k=-1;k<=1;k++){
      const t=y+k*.601
      box(a,t,.072,.105,.072,.053,0xc9cecb)
      g.ring(a,t,.107,0,0,.022,gris,7)
      if(j<n-1)panel(a+W/n*.5,t,.048,W/n,.012,0x5a707a)
    }
  }
}

function vidrioSobreLaRoca(g,detalle){
  const {W,H,box,panel}=g
  const d=1.106
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,0xbcb2a1,'cemento',2.753,3.116)
    for(const y of [5.864,8.948]){
      box(W/2,y,d/2,W,1.017,d,0xc5bcae)
      box(W/2,y+1.531,.473,W-.117,2.114,.982,0x263e41)
    }
    box(W/2,H-.128,d/2,W+.15,.253,d+.39,0xb3aaa1)
    box(W/2,2.601,.069,W,.171,.254,0xb6a68e)
    for(const f of [.263,.819])box(f*W,5.341,.653,.219,.036,.246,0x756b53)
    veta(g,.516*W,W+.412,[.441,.579,.486,.634,.788,.864,.736,.515,.283],.993)
  }else{
    garabato(g,.049*W,.381*W,1.214,0x6d6c83,.124)
    cajaLuz(g,.7*W,1.44)
    for(const x of [.121,W-.087])box(x,8.413,d+.057,.054,6.112,.086,gris)
  }
  for(const y of [7.403,10.491]){
    vidrioFijado(g.plano(0,d,W,d),detalle,y,5)
    vidrioFijado(g.plano(0,0,0,d),detalle,y,1)
    vidrioFijado(g.plano(W,d,W,0),detalle,y,1)
  }
  vano(g,detalle,.274*W,W*.454,2.299,guinda,'cortinaMetal',0x9a5a43,.063)
  ventana(g,detalle,.313*W,4.386,W*.483,1.646,0x625141,'espejo',.074,3)
  puertaAlta(g,detalle,W-.901,2.734,1.466,2.534,madera)
  entrada(g,detalle,W-.087,2.734,9,.235,.973,4,.998)
}

// Una cornisa continua desde el paño con la pérdida de revoque hasta
// las ventanas que dan a La Plata, con la puerta en el paño diagonal.
function medianeraDeRoca(g,detalle){
  const {W,H,p,box,panel}=g
  const cara=p.calle==='HERRERA'&&!p.ochava
  const {losa}=losasOchava(g,!cara,!!p.ochava||cara,.31)
  if(!detalle){
    g.mosaico(W/2,H/2,.016,W,H,p.color,'estuco',3.44,3.134)
    g.mosaico(W/2,1.367,.034,W,2.756,0xaa9884,'piedra',2.38,1.647)
    for(const y of [7.653,10.859,H-1.347,H-.118]){
      losa(y,.193,.131,sillar,0)
      losa(y-.12,.229,.059,borde,0)
    }
    box(W/2,H-.748,.018,W,1.086,.071,p.calle==='LA PLATA'?0xbf7863:0xcfbaa5)
    for(const f of [.029,.971])box(W*f,H-.784,.071,.218,1.031,.121,yeso)
  }else{
    lajas(g,0,W,.127,2.608,.044,tonos,.707)
    for(let i=0;i<5;i++)garabato(g,.013*W,.212*W,H-.554-i*.154,0xb9a488,.082)
  }
  if(cara){
    const a=W*.614
    if(!detalle){
      g.mosaico((W+a)/2,3.057,.076,W-a,1.603,0xb9a792,'piedra',2.44,1.682)
      box((W+a)/2,3.884,.073,W-a,.147,.188,sillar)
      box(a/2,2.783,.063,a,.104,.143,sillar)
      veta(g,3.073,W+.314,[.277,.764,1.096,1.26,1.615,2.047,2.013,2.347,2.512,2.874,2.721],1.48)
    }else{
      // Mancha triangular donde queda expuesto el aparejo de adobe.
      const alto=t=>8.013+1.869*t
      for(let j=0;j<8;j++){
        const n=8-j-(j===0?3:j===3?1:0)
        for(let k=0;k<n;k++){
          const x=W*(.213+.067*(j+k)+(j===0?.126:j%2?.03:0)),y=alto(j/8)+.104
          panel(x,y,.044,W*.065,.195,j%2?0xc3aa98:0xcdb7a4)
        }
      }
      g.line(.112*W,9.384,.656*W,7.749,.047,.023,gris)
      g.line(.601*W,10.146,W*.762,10.297,.046,.021,gris)
    }
  }else if(p.ochava){
    const x=.418*W
    if(!detalle){
      veta(g,-.177,W,[2.418,2.649,2.398,2.521,2.679,2.123,1.961,1.861,2.046],1.283)
      box(x,3.542,.42,1.927,.378,.961,0xac9984)
    }else{
      cajaLuz(g,.076*W,5.066)
      g.line(.069*W,5.297,.057*W,7.334,.128,.039,gris)
      g.railing(x,7.676,.227,1.383,.576,acero,true)
      for(let k=-2;k<=2;k++)panel(x+k*.225,9.035,.158,.033,2.292,guinda)
      for(let k=-2;k<=2;k++)panel(x,9.161+k*.421,.161,1.251,.05,guinda)
    }
    puertaAlta(g,detalle,x,3.793,1.373,2.686,0xb69783)
    ventana(g,detalle,x,9.062,1.312,2.419,guinda,'cortina',.067)
    entrada(g,detalle,x+.771,3.793,8,.229,2.284,10,2.244,true)
  }else if(W>5){
    for(const f of [.128,.511,.872]){
      const x=f*W
      ventana(g,detalle,x,8.963,1.133,1.838,cobre,'visillo',.075,2)
      if(detalle)g.railing(x,8.024,.191,1.202,.617,guinda,true)
    }
    const x=W*.724,[a,,b]=g.pt(x,0,.228)
    const umbral=altitude(a,b)+pisoCuesta(a,b)-altitude(...p.nivelar)+.119
    puertaAlta(g,detalle,x,umbral,1.416,2.711,madera)
    if(!detalle)box(x,umbral-.102,.173,1.744,.22,.389,sillar)
  }
}
export const rocaDeHerrera={vidrioSobreLaRoca,medianeraDeRoca}
