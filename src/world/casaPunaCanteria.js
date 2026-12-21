import { lados } from './potosiNorteCasas'
import { losasOchava } from './losasOchava'

const ocre=0xb2916d, caliza=0xc8a981, canto=0xa28565, sillar=0x84725c
const aire=0x463d36, madera=0x67493c, bronce=0x4e4238, sombra=0x695740

// Los muros conservan el revoque claro a trozos, sobre un estrato más
// amarillo y la mampostería gris. Las lagunas se dibujan por paños,
// antes de añadir jambas, ventanas y cornisas, nunca encima del vano.
function desprendimiento(g,x,y,b,h,d,base){
  const {r,quad}=g
  const n=7+Math.floor(r()*5)
  const puntos=[]
  for(let i=0;i<n;i++){
    const t=Math.PI*2*i/n,q=.49+r()*.498
    puntos.push([b*q*Math.cos(t),h*q*Math.sin(t)])
  }
  for(let i=0;i<n;i++){
    const [a,v]=puntos[i],[c,w]=puntos[(i+1)%n]
    quad([x,y,d],[x+a,y+v,d],[x+c,y+w,d],[x,y,d],base)
    if(w>v)quad([x+a,y+v,d],[x+c,y+w,d],[x+c+.013,y+w-.017,d],[x+a+.013,y+v-.017,d],sombra)
  }
}

function desconchones(g,fondo){
  const {W,H,r}=g
  const tonos=[0x887560,0x9b8268,0xab8460,0xb19a85,0xdac3a6]
  for(let k=0;k<W*3.872;k++){
    const x=.484+r()*(W-.968), y=fondo+(H-fondo-.692)*r()
    const c=tonos[Math.floor(r()*tonos.length)]
    const b=Math.min(x,W-x,.126+r()*.516),h=.145+r()*.619
    const d=.023+.011*r()
    desprendimiento(g,x,y,b,h,d,c)
    if(k%3===0)desprendimiento(g,x+.144*b,y+.171*h,b*.71,h*.725,d+.012,0x8d765a)
  }
  for(let j=0;j<W/3.091;j++){
    let x=.576+r()*(W-1.152),y=9.57
    for(let k=0;k<9;k++){
      const a=x+(r()-.56)*.359,b=y-.367*r()
      g.line(x,y,a,b,.039,.012,0x7e6958)
      x=a
      y=b
    }
  }
}

export function pañoPuna(g,detalle,caro,chaflan,n){
  const {W,H,box,panel}=g
  const {losa}=losasOchava(g,!caro||chaflan,caro||chaflan,.375)
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xc4a587,'estuco',2.12,3.141)
    g.mosaico(W/2,.675,.045,W,1.213,0x9a866a,'piedra',2.189,1.465)
    for(const [y,b,h,c] of [[1.238,.096,.073,sillar],[3.581,.121,.091,canto],
      [3.708,.187,.091,caliza],[3.799,.226,.089,ocre],
      [5.462,.142,.096,canto],[5.539,.194,.077,caliza],[9.021,.196,.155,canto],
      [9.16,.238,.139,caliza],[9.463,.203,.307,ocre],[9.584,.281,.119,caliza],
      [9.697,.36,.122,canto],[9.839,.504,.142,caliza],[9.902,.539,.065,canto],
      [H-.097,.123,.097,caliza],[H,.203,.097,sillar]])losa(y,b,h,c,0)
  }else{
    desconchones(g,caro||chaflan?4.168:1.061)
    const paso=.877,cantidad=Math.round(W/paso)
    for(let k=0;k<cantidad;k++){
      const a=W*(k+.5)/cantidad
      panel(a,.697,.054,.019,1.097,sillar)
      box(a,9.624,.292,.102,.218,.118,ocre)
    }
    panel(W/2,.695,.057,W,.023,sillar)
  }
  for(let i=0;i<=n;i++){
    const x=.14+(W-.28)*i/n
    if(!detalle){
      box(x,10.179,.091,.234,.692,.233,ocre)
      box(x,H-.051,.168,.322,.116,.224,canto)
      if(i===0||i===n||chaflan){
        box(x,7.293,.068,.287,3.727,.121,0xc1a385)
        box(x,8.873,.125,.413,.224,.264,caliza)
      }
    }else{
      panel(x,10.17,.214,.093,.37,canto)
      if(i<n){
        const b=(W-.28)/n
        g.frame(x+b/2,10.151,.087,b-.486,.326,0xb39575,.041,.063)
      }
    }
  }
}

// El perfil se ve por debajo al doblar hacia la calle Caro. Cada
// ménsula tiene un talón rectangular y dos hojas en los costados.
function balconPuna(g,detalle,x,ancho){
  const {box,panel,ring}=g, y=5.366, b=ancho
  if(!detalle){
    box(x,y-.165,.536,b,.218,1.116,ocre)
    box(x,y-.056,.558,b+.134,.133,1.194,caliza)
    box(x,y-.291,.413,b-.324,.139,.848,canto)
    for(const s of lados){
      const a=x+s*(b/2-.274)
      box(a,y-.532,.268,.264,.347,.511,canto)
      box(a,y-.421,.368,.329,.168,.751,caliza)
      box(a,y-.651,.196,.231,.191,.452,ocre)
    }
    return
  }
  const d=1.094
  for(const h of [.096,.664,.844])box(x,y+h,d,b-.079,.043,.05,bronce)
  const n=Math.ceil(b/.297),u=(b-.116)/n
  for(let j=0;j<=n;j++){
    const a=x-(b-.116)/2+j*u
    box(a,y+.437,d,.037,.862,.041,bronce)
    if(j===0||j===n){
      box(a,y+.061,d,.081,.154,.084,bronce)
      g.round(a,y+.867,y+.977,d,.064,bronce,.026,7)
    }
    if(j===n)continue
    for(const q of [.246,.548])ring(a+u/2,y+q,d+.012,u*.339,.131,.016,bronce,10)
    g.line(a,y+.699,a+u,y+.799,d+.006,.018,bronce)
  }
  for(const s of lados){
    const a=x+s*(b-.116)/2
    for(const h of [.093,.667,.843])box(a,y+h,.629,.039,.042,.986,bronce)
    for(let i=0;i<4;i++)box(a,y+.422,.207+i*.211,.028,.864,.029,bronce)
    const c=x+s*(b/2-.277)
    box(c,y-.513,.32,.183,.421,.323,0xa48864,.417)
    ring(c,y-.463,.586,.057,.058,.028,sombra)
  }
}

export function plantaAltaPuna(g,detalle,x,balcon,abierta,blanco,ultimo){
  const {box,panel,frame}=g
  const alto=8.648, pie=balcon?5.442:ultimo?6.326:6.036
  const h=alto-pie, b=balcon?1.284:1.238, y=(pie+alto)/2
  if(!detalle){
    panel(x,y,.068,b+.176,h+.119,aire)
    panel(x,y,.079,b,h,abierta?0x5c5143:0x837969,'cristal')
    box(x,alto+.174,.129,b+.583,.21,.269,caliza)
    box(x,alto+.279,.176,.379,.358,.214,ocre)
    if(!balcon){
      const c=blanco?0xe8e2cd:caliza
      box(x,pie-.324,.113,b+.168,.531,.129,ocre)
      box(x,5.372,.161,b+.543,.161,.328,c)
      box(x,5.485,.187,b+.666,.103,.382,c)
    }
  }else{
    const marco=abierta?0x554b42:madera
    frame(x,y,.131,b,h,marco,.071,.071)
    for(const s of lados){
      const a=x+s*(b/2+.181)
      box(a,y,.124,.159,h+.295,.19,caliza)
      box(a+s*.121,alto-.341,.107,.127,.781,.149,ocre)
      box(a+s*.066,alto-.776,.139,.189,.116,.151,canto)
      if(!balcon){
        const c=blanco?0xd8d4bd:canto
        box(a,5.188,.192,.201,.241,.264,c)
        frame(x+s*b*.242,pie-.333,.212,b*.388,.299,caliza,.046,.041)
      }
    }
    for(const h of [alto-.37,alto-.661])panel(x,h,.148,b,.058,madera)
    if(!abierta){
      for(let j=-1;j<=1;j++)panel(x+b*j*.274,y,.151,.038,h,marco)
    }else{
      const paño=g.plano(x-.046,.143,x+b*.291,.623)
      paño.panel(paño.W/2,y-.263,.013,paño.W,h-.669,0x77746b,'cristal')
      paño.frame(paño.W/2,y-.263,.049,paño.W,h-.669,marco,.045,.064)
      paño.panel(paño.W/2,y+.076,.067,paño.W,.039,marco)
    }
    if(balcon){
      panel(x,5.932,.155,b,.665,madera)
      for(const s of lados)frame(x+s*b*.246,5.927,.177,.452,.506,0x8a664c,.043,.044)
    }
  }
  if(balcon)balconPuna(g,detalle,x,2.582)
}
