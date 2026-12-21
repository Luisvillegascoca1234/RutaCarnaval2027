import { losasOchava } from './losasOchava'
import { cubiertaOchava } from './cubiertaOchava'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { zocalo, garabato, vano } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const marfil=0xe7dac3, piedra=0xb39e81, sombra=0x9f8165, arena=0xc6b69e, acero=0x647477
const grafito=0x484343, caoba=0x724132, verde=0x568277, nogal=0x5c3f35

function friso(g,detalle,izq,der){
  const {H,W,box,panel}=g
  const {losa}=losasOchava(g,izq,der,.417)
  if(!detalle){
    losa(H-.117,.149,.863,marfil,0)
    for(const [b,d,h,c] of [[1.037,.104,.062,arena],[.968,.208,.072,marfil],[.86,.234,.075,cal],
      [.818,.173,.049,0xd0b895],[.358,.206,.033,arena],[.247,.384,.107,marfil],[.113,.509,.116,cal]])
      losa(H-b,d,h,c,0)
  }
  const n=Math.max(2,Math.round(W/2.264))
  for(let i=0;i<n;i++){
    const x=(i+.5)*W/n
    if(!detalle){
      box(x,H-.592,.198,.269,.497,.132,0xd8c8ad)
      box(x,H-.414,.268,.348,.141,.212,marfil)
      box(x,H-.331,.269,.401,.052,.263,cal)
    }else{
      for(const s of lados){
        const a=x+s*.068
        for(let j=0;j<4;j++)panel(a,H-.529-j*.074,.271,.046,.051,sombra)
        g.ring(a,H-.403,.376,.027,.027,.016,arena,8)
      }
      for(let j=1;j<4;j++){
        const a=x+(j<3?j:j-4)*W/(n*4)
        box(a,H-.414,.217,.153,.098,.165,marfil)
        box(a,H-.347,.231,.184,.059,.209,cal)
      }
    }
  }
}

function portadaVeteada(g,detalle,x){
  const {panel,box,line}=g, y=3.392
  if(!detalle){
    panel(x,1.781,.031,2.272,3.281,0xeee2d4)
    for(const s of lados){
      const a=x+s*.984
      box(a,1.794,.099,.306,3.239,.213,marfil)
      box(a,3.164,.19,.376,.16,.313,cal)
      box(a,.353,.147,.437,.481,.303,arena)
    }
    g.quad([x-1.226,y,.147],[x+1.226,y,.147],[x,y+.748,.147],[x,y+.748,.147],cal)
    box(x,y,.188,2.63,.193,.407,marfil)
    box(x,y+.109,.214,2.71,.057,.46,cal)
    for(const s of lados){
      line(x+s*1.3,y+.081,x,y+.823,.287,.156,marfil)
      line(x+s*1.305,y+.133,x,y+.875,.336,.076,cal)
    }
  }else{
    for(let i=0;i<14;i++){
      const a=x+(i%2?-.978:.977),b=.702+(i>>1)*.366
      line(a-.13,b,a+.016,b+.192,.211,.014,0xb1776a)
      line(a+.016,b+.192,a+.134,b+.204,.211,.019,0xa78779)
    }
    for(const s of lados){
      line(x+s*.611,y+.114,x+s*.257,y+.396,.154,.039,0xaf7063)
      line(x+s*.257,y+.396,x+s*.236,y+.515,.154,.027,0xaf7063)
      line(x+s*.469,y-.097,x+s*.368,y+.071,.398,.039,0xb28375)
      line(x+s*.997,y-.103,x+s*.92,y+.161,.452,.021,0x995649)
    }
  }
  puertaVieja(g,detalle,x,1.694,3.051,caoba,.089,4)
}

// Las rejas salen de las jambas, vuelven en los dos laterales y
// rematan en puntas por encima del dintel.
function jaula(g,detalle,x){
  const {box,panel}=g
  ventana(g,detalle,x,2.529,1.095,2.403,caoba,'cortina',.046,2)
  if(!detalle){
    panel(x,2.571,.027,1.288,2.538,cal)
    box(x,1.244,.161,1.394,.078,.367,marfil)
  }else{
    rejas(g,x,2.438,.341,1.141,2.537,hierro)
    for(const s of lados){
      for(const y of [1.323,2.437,3.579])box(x+s*.568,y,.206,.047,.038,.299,hierro)
      for(let j=0;j<3;j++)box(x+s*.573,2.479,.118+j*.094,.026,2.378,.028,hierro)
    }
    for(let j=-3;j<=3;j++){
      const a=x+j*.165
      box(a,3.73,.343,.026,.33,.028,hierro)
      g.ring(a,3.472,.35,.063,.071,.013,hierro,8)
      g.ring(a,1.405,.35,.063,.071,.013,hierro,8)
    }
  }
}

function frontonHerrera(g,detalle){
  const {W,H,p,box}=g
  const esq=p.ochava, frente=p.calle==='HERRERA'
  const izq=frente||esq,der=!frente||esq
  friso(g,detalle,izq,der)
  cubiertaOchava(g,detalle,izq,der,0x8b8070,0xbab2a4,{chapa:true,d:.579,alto:1.03,avance:3.824,fascia:0x9a6655})
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xcb9681,'estuco',3.618,3.747)
    zocalo(g,.815,0xb3a084,'piedra',.019)
    g.band(.947,.085,.145,piedra)
  }
  if(esq){
    puertaVieja(g,detalle,W/2,1.386,3.314,0x744333,.056)
    if(!detalle)box(W/2,3.326,.129,1.306,.348,.066,grafito)
    else for(const s of lados)box(W/2+s*.347,3.323,.181,.034,.309,.037,marfil)
    return
  }
  for(const f of frente?[.216,.474]:[.14,.369,.572,.841])jaula(g,detalle,f*W)
  if(frente){
    portadaVeteada(g,detalle,W*.696)
    puertaVieja(g,detalle,W*.91,1.327,3.226,caoba,.062)
  }
  if(!detalle)return
  for(const f of frente?[.088,.812]:[.936]){
    const a=f*W
    box(a,H-.837,.441,.105,1.66,.136,acero)
    g.line(a,H-1.636,a-.251,H-1.978,.454,.106,acero)
    box(a-.281,H-1.991,.443,.113,.125,.145,acero)
  }
  garabato(g,.022*W,.122*W,1.119,0x685f50,.049)
  if(frente){
    garabato(g,.771*W,.843*W,1.713,0x6c6960,.044)
    cajaLuz(g,1.053,.626,.135)
  }else box(W-.13,H*.479,.233,.114,H*.911,.092,0x75503e)
}

// Las hiladas, el recuadro superior y el revoco perdido se leen por
// detrás de los cinco vanos de madera.
function canteriaHerrera(g,detalle){
  const {W,H,box,panel,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.01,W,H,0xdac7a4,'estuco',3.517,3.83)
    zocalo(g,.686,0xb4a28b,'piedra',.024)
    for(const [y,h,d,c] of [[.821,.081,.127,piedra],[H-.465,.119,.178,sombra],
      [H-.281,.228,.299,caoba],[H-.143,.096,.389,0x88493d],[H-.044,.093,.533,caoba]])g.band(y,h,d,c)
  }else{
    for(let j=0;j<9;j++)panel(W/2,.863+j*.431,.029,W,.022,0xa48669)
    for(let i=0;i<132;i++){
      const x=.12+r()*(W-.26),y=.491+2.932*r()
      const b=.014+r()*.266,h=.056+r()*.116
      g.quad([x-b,y,.035],[x-.67*b,y+h,.035],[x+b,y+h*.27,.035],[x+.57*b,y-h*.188,.035],
        i%7===0?verde:i%2?0xab9e84:0xb1b39d)
    }
    g.line(.261,4.069,1.077,3.341,.043,.028,nogal)
  }
  for(const [i,f] of [.103,.298,.463,.636,.871].entries()){
    const x=W*f,b=i===4?1.194:1.274
    if(!detalle){
      box(x,3.827,.053,b+.169,.357,.077,0xc4aa8a)
      panel(x,3.831,.111,b+.043,.246,0xd4be9e)
    }
    if(i===4){
      puertaVieja(g,detalle,x,b,3.143,nogal,.09)
      if(detalle){
        g.line(x-1.08,2.904,x-.927,1.743,.061,.079,acero)
        g.line(x-1.493,2.914,x-1.04,2.914,.058,.082,acero)
      }
      continue
    }
    ventana(g,detalle,x,2.126,b,2.509,nogal,'visillo',.074,3)
    if(detalle){
      box(x,2.976,.19,b,.088,.081,nogal)
      for(const s of lados){
        box(x+s*b*.483,2.281,.155,.099,2.377,.136,nogal)
        box(x+s*b*.177,3.199,.162,.04,.365,.051,nogal)
      }
      for(let j=-3;j<=3;j++){
        const a=x+j*.162
        g.ring(a,1.342,.267,.071,.118,.013,hierro)
        panel(a,1.142,.268,.025,.811,hierro)
      }
      for(const y of [.861,1.528])box(x,y,.257,b+.1,.044,.046,hierro)
    }
  }
}

function tapiaYesoHerrera(g,detalle){
  const {W,H,panel,box,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.01,W,H,0xb99577,'estuco',3.519,2.748)
    zocalo(g,.47,0x968979)
    box(W/2,H-.053,.054,W,.119,.232,0x937c66)
    for(const [a,b,y,h,c] of [[.475,.273,3.007,1.115,0xbfb6a0],[.764,.187,2.961,1.163,0xa48e79],[.877,.127,3.167,.851,0xd8cbb3]])
      panel(a*W,y,.026,b*W,h,c,'cemento')
  }else{
    for(let i=0;i<57;i++){
      const x=.35+r()*(W-.63),y=2.117+r()*1.433
      panel(x,y,.037,.132+r()*.716,.043+r()*.093,i%3?0xb59f8b:0x938572)
    }
    for(let j=0;j<31;j++){
      const a=.146+r()*(W-.282),h=.117+r()*.711
      g.quad([a-.27,H-.119,.028],[a+.21,H-.128,.028],[a+.056,H-h,.028],[a-.07,H-h*.34,.028],0xa0856a)
    }
    for(const [a,b,c] of [[.21,.331,0x383835],[.492,.57,0x45747c],[.823,.923,0x725a46]])
      garabato(g,W*a,W*b,1.442,c,.072)
  }
  for(const [f,b,h] of [[.078,.923,2.274],[.441,1.157,2.333],[.69,1.293,2.366]]){
    const x=W*f
    vano(g,detalle,x,b,h,acero,'madera',0x818985,.077)
    if(!detalle)box(x,h+.259,.123,b+.257,.144,.311,0x92745c)
    else for(const y of [1.401,2.228])panel(x,y,.133,b,.054,grafito)
  }
}
export const casonasDeHerrera={frontonHerrera,canteriaHerrera,tapiaYesoHerrera}
