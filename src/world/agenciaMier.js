import { ventana } from './carpinteria'
import { cajaLuz, colgante } from './potosiCasas'
import { cal, hierro, lados, nogal, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'

const carbon=0x29272a,acero=0x757473,azul=0x253d6a,cobalto=0x234e84
const amarillo=0xe5b133,maiz=0xd89c62,marfil=0xded3b9,rojo=0xa63a37,guinda=0x773636

function fullJeansMier(g,detalle){
  const {W,H,box,panel,label}=g
  const a=W*.649
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,0xe0b8a6,'ladrillo',2.309,2.112)
    for(const y of [3.044,5.737,H-.122])g.band(y,.213,.103,acero)
    for(const x of [.029,.389,.972])
      box(W*x,H/2,.046,.185,H,.086,0x989085)
    box(a,2.713,.213,W*.637,.548,.399,0x302e33)
    g.mosaico(W*.514,1.217,.023,W*.957,2.279,0xe7e3d6,'estuco',2.371,2.12)
  }else{
    label('FULL JEANS',a,2.813,.434,W*.425,.22,0x7d9bac)
    label('JEANS   POLERAS   POLERONES',a,2.586,.436,W*.486,.096,marfil)
    for(const s of lados)g.ring(a+s*.268*W,2.698,.425,.124,.163,.026,marfil)
    label('ESTÉTICA',a+.842,4.766,.189,1.154,.165,cal)
    colgante(g,W*.914,5.192,1.82,.873,carbon,(f,x,y,d)=>{
      f.label('entel',x+.406,y-.095,d,.615,.229,cal)
      f.label('aquí',x-.299,y+.163,d,.789,.201,0x74a2ac)
    })
    cajaLuz(g,W*.291,1.646)
    panel(a-1.102,1.69,.183,.308,1.167,cal,'afiches')
  }
  ventana(g,detalle,W*.182,4.633,W*.268,1.606,nogal,'cristal',.096,1)
  ventana(g,detalle,W*.68,4.633,W*.517,1.606,nogal,'cortina',.096,3)
  ventana(g,detalle,W*.68,7.11,W*.517,1.583,nogal,'visillo',.096,3)
  vano(g,detalle,a,W*.577,2.31,0x823d2c,'cortinaMetal',0xab5241,.079)
  vano(g,detalle,W*.149,.962,2.528,marfil,'porton',0xa85b54,.078)
  if(!detalle)return
  panel(a,1.291,.116,W*.559,2.283,0x984031)
  for(let i=1;i<24;i++)panel(a,.135+.093*i,.127,W*.555,.017,0x63352c)
}

function tapiaKiosco(g,detalle){
  const {W,H,box,panel}=g
  puertaVieja(g,detalle,W*.392,1.428,2.756,0x345573,.069,3)
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0xd8bfb5,'estuco',1.966,2.815)
    zocalo(g,.611,0x8d7a74,'cemento')
    g.band(H-.107,.169,.291,0x8e6757)
    return
  }
  const a=.756*W
  box(a,.613,.41,1.346,.943,.625,azul)
  panel(a,1.453,.268,1.244,1.369,cal,'abarrotes')
  for(let j=0;j<4;j++){
    const y=1.105+j*.256
    box(a,y,.509,1.288,.037,.443,marfil)
    for(let i=0;i<8;i++){
      const x=a+.146*(i-3.5)
      const c=[0xb74c39,0xcd8656,0x7b9650,0xdac54f,cobalto][(i+3*j)%5]
      box(x,y+.108,.59,.108,.191,.123,c)
      panel(x,y+.144,.659,.097,.048,cal)
    }
  }
  for(const s of lados)g.ring(a+s*.515,.289,.741,.101,.113,.053,hierro,10)
}

function portonListado(g,detalle,x,b,h){
  const {panel,box,quad}=g
  if(!detalle){
    panel(x,.146+h/2,.084,b,h,carbon)
    const largo=b/2
    // Cortar cada trazo en el perímetro de su propia hoja mantiene
    // alineado el vértice de las dos series de diagonales.
    for(const s of lados)for(let j=0;j<10;j++){
      const y=.298+j*.573
      const cortes=[0,y-h-.143,y-h+.145,y-.143,y+.145,largo]
        .map(k=>Math.min(largo,Math.max(0,k)))
      const p=(k,v)=>[x+s*k,.146+Math.min(h,Math.max(0,y-k+v)),.109]
      for(let i=1;i<cortes.length;i++){
        const a=cortes[i-1],t=cortes[i]
        if(t<=a||t<=y-h-.143||a>=y+.145)continue
        quad(p(a,-.143),p(t,-.143),p(t,.145),p(a,.145),amarillo)
      }
    }
    box(x+.341*b,1.101,.139,.283*b,1.931,.058,0x422e26)
    return
  }
  g.frame(x,.149+h/2,.225,b,h,nogal,.089,.19)
  box(x,.145+h/2,.144,.093,h,.071,nogal)
  g.frame(x+.341*b,1.101,.227,.283*b,1.931,nogal,.066,.154)
  panel(x+.346*b,1.052,.17,.252*b,1.82,0x56443d,'madera')
  g.ring(x-.232*b,2.231,.134,0,0,.312,carbon,15)
  g.label('GARAJE',x-.232*b,2.231,.145,.533,.115,cal)
}

// Las cinco pilastras del primer piso caen sobre los machones del
// garaje, el zaguán y los dos paños de la agencia de productos lácteos.
function agenciaMier(g,detalle){
  const {W,H,box,panel,label,band}=g
  portonListado(g,detalle,W*.154,W*.261,2.845)
  const ejes=[.014,.326,.474,.756,.985]
  if(!detalle){
    zocalo(g,.828,0x87705d)
    band(3.373,.142,.379,azul)
    band(H-.073,.144,.231,azul)
    band(4.594,.132,.152,azul)
    panel(.731*W,1.649,.024,.531*W,3.196,cobalto,'estuco')
    for(const f of ejes){
      const x=W*f,c=f>.455?azul:guinda
      box(x,1.721,.108,.298,3.193,.164,c)
      box(x,3.091,.148,.401,.203,.242,c)
      box(x,3.238,.175,.547,.136,.333,c)
      box(x,(H+3.371)/2,.104,.279,H-3.351,.196,azul)
      box(x,H-.021,.173,.326,.126,.273,cobalto)
    }
    for(const [a,b] of [[.62,.235],[.872,.191]])box(a*W,2.879,.182,W*b,.732,.328,cal)
  }else{
    label('AGENCIA',W*.651,2.889,.365,W*.151,.361,rojo)
    label('AUTORIZADA',W*.874,2.889,.365,W*.171,.361,rojo)
    for(const [f,y,d,b] of [[.529,2.921,.36,.331],[.95,1.134,.069,.468]]){
      g.ring(W*f,y,d,b,.56*b,.041,cal,15)
      label('PIL',W*f,y,d+.013,b*1.664,b*.736,azul)
    }
    cajaLuz(g,W*.441,1.278)
    box(W*.589,.662,.384,1.322,.977,.603,0x78b551)
    panel(W*.589,.66,.699,1.211,.846,cal,'abarrotes')
    panel(W*.589,1.014,.718,1.209,.154,maiz)
    for(const f of [.586,.864]){
      panel(f*W,2.331,.126,1.758,.463,azul,'cortinaMetal')
      for(let j=1;j<4;j++)panel(f*W-.971+.462*j,1.239,.169,.043,2.01,azul)
    }
  }
  vano(g,detalle,.391*W,1.11,2.681,nogal,'cristal',0x857462,.065)
  for(const [f,b,n] of [[.157,.193,3],[.401,.082,2],[.614,.181,3],[.872,.096,2]]){
    const x=f*W
    ventana(g,detalle,x,5.369,W*b,1.451,azul,'visillo',.042,n)
    if(detalle)for(let j=0;j<3;j++)panel(x,4.889+j*.283,.127,W*b,.026,azul)
  }
  for(const f of [.586,.864])vano(g,detalle,W*f,1.813,2.331,azul,'abarrotes',0xdbd7c2,.063)
}

export const agenciaYTiendas={fullJeansMier,tapiaKiosco,agenciaMier}
