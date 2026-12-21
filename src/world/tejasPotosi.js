import { cal, garabato, hierro, lados, vano } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'
import { cajaLuz } from './potosiCasas'

const tejas=[0x946a52,0xa56d49,0xb77857,0xaa7957,0x8c593c,0x925442]
const cantos=[0xceb59e,0xb89f85,0xa88f75,0x92775f,0xd6c0a5]

// Filas irregulares de teja canal sobre un lecho de cañas. Donde
// faltan las primeras tejas se ven los listones y restos del barro.
function tejaHundida(g,detalle,rota){
  const {W,H,quad,r}=g
  const flecha=rota?1.573:1.326
  const h=x=>H-(rota?.191:.089)*Math.sin(Math.PI*x/W)
  const p=(x,t,y=0)=>[x,h(x)+flecha*t+y,.453-4.221*t]
  const n=Math.ceil(W/.218),b=W/n
  if(!detalle){
    quad(p(0,.101),p(W,.101),p(W,1),p(0,1),0x814d38)
    quad(p(0,1),p(W,1),p(W,1.81,-1.81*flecha),p(0,1.81,-1.81*flecha),0x795144)
    for(const x of [0,W])quad(p(x,0),p(x,1),p(x,1.81,-1.81*flecha),p(x,0),g.p.color)
    g.band(H-.244,.152,.383,rota?0x7b6751:0x889d8b)
    g.band(H-.364,.092,.246,0xd3bda1)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b,c=tejas[Math.floor(tejas.length*r())]
    const perdidas=rota&&i<n*.376
    const t=(perdidas?.161*r():.041*r())-.02
    if(!detalle){
      quad(p(i*b,t),p(i*b+b,t),p(i*b+b,1),p(i*b,1),c)
      continue
    }
    if(perdidas||i%4===1){
      const a=t+.028
      for(let j=0;j<3;j++){
        const u=x+j*.065-.091,v=u-.117+.218*r(),s=-.092+.127*r()
        quad(p(v,s,-.124),p(v+.034,s,-.127),p(u+.037,a,-.036),p(u,a,-.044),0xa58362)
      }
    }
    const onda=(k,u)=>p(x+b*.41*Math.cos(k*Math.PI/4),u,.018+.082*Math.sin(k*Math.PI/4))
    for(let k=0;k<4;k++){
      quad(onda(k,t),onda(k+1,t),onda(k+1,1),onda(k,1),c)
      quad(onda(k,t),onda(k+1,t),p(x,t),p(x,t),0x4e3930)
    }
    for(let j=1;j<7;j++){
      const a=t+(1-t)*j/7
      quad(p(x-b*.324,a,.091),p(x+b*.341,a,.091),p(x+b*.313,a+.012,.091),p(x-b*.297,a+.013,.091),0x6f4733)
    }
  }
}

function dintel(g,x,b,t,c){
  for(const s of lados){
    const a=x+s*(b/2+.136)
    g.box(a,t/2+.145,.098,.262,t,.177,c)
    g.box(a,t+.169,.15,.303,.156,.212,c)
    g.box(a,t+.281,.168,.339,.067,.252,0xb39c81)
  }
  g.box(x,t+.223,.127,b+.503,.199,.183,c)
  g.box(x,t+.372,.138,b+.684,.076,.219,0xbaa589)
}

function remiendo(g,a,b,y,h,tonos,n){
  const {panel,r}=g
  for(let i=0;i<n;i++){
    const x=a+(b-a)*r(),t=y+h*r()
    panel(x,t,.044+r()*.005,.029+r()*.23,.022+r()*.138,tonos[Math.floor(tonos.length*r())])
  }
}

function tejaPotosi(g,detalle){
  const {W,H,box,panel,p}=g
  const roto=p.tapiado
  tejaHundida(g,detalle,roto)
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,p.color,'estuco',2.348,2.133)
    g.band(.361,.514,.032,0xa5866e)
    g.band(.629,.122,.067,0xb6a38c)
  }
  if(roto){
    if(!detalle){
      box(W*.371,1.666,.034,W*.365,2.973,.069,0x987660)
      g.mosaico(W*.371,1.67,.077,W*.318,2.978,0xba9f84,'piedra',1.902,1.414)
      box(W*.374,3.368,.125,W*.704,.23,.207,0x957e66)
      box(W*.373,3.519,.161,W*.735,.106,.274,0xbbaa88)
    }else{
      remiendo(g,.181,W-.115,1.188,2.733,[...cantos,0x7f604f,0x784d3c,0x94634e],202)
      garabato(g,W*.021,W*.304,1.351,0x456373,.123)
      panel(W*.808,1.947,.171,.564,.82,0xac8170,'afiches')
    }
    vano(g,detalle,W*.801,W*.176,2.736,0x9b6348,'madera',0xc87255,.052)
    if(detalle)cajaLuz(g,W*.661,1.505)
    return
  }
  for(const [f,b,c] of [[.139,1.204,0x805e41],[.844,1.181,0xb6a88c]]){
    const x=W*f
    vano(g,detalle,x,b,2.667,c,'madera',c,.078)
    if(detalle){
      dintel(g,x,b,2.661,0xb9a288)
      for(let k=1;k<=6;k++)panel(x+b*(k/7-.5),1.451,.156,.021,2.564,0x554433)
    }
  }
  if(!detalle){
    panel(.445*W,1.908,.066,1.192,1.994,0x9b7862,'madera')
    box(.445*W,.866,.111,1.524,.12,.257,0xb49f8a)
  }else{
    dintel(g,.445*W,1.151,2.661,0xcdb99c)
    rejas(g,.445*W,1.928,.175,1.192,1.933,hierro)
    remiendo(g,W*.538,W*.729,1.219,1.521,[0xbe9989,0xa87f69,0xb1b5a6,0xb9b8ae,0x68949c,cal],148)
    remiendo(g,W*.245,W*.351,1.016,1.969,cantos,73)
    garabato(g,W*.902,W*.987,1.303,hierro,.22)
  }
}

export const tejasPotosi={tejaPotosi}
