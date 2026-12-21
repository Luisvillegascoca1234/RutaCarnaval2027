import { ventana } from './carpinteria'
import { cal, lados } from './potosiNorteCasas'
import { chapas } from './potosiCasas'

const losa=0xa19784, barro=0xbce7ed, gris=0x74675c, fondo=0x554742
const azul=0x193873, franja=0xcf2e36, pintura=0x306993
const entrepiso=5.684, vuelo=1.064

// El chaflán afecta sólo a las cortinas y la celosía. Por encima,
// las tres filas de ventanas continúan hasta la arista de las losas.
function altos(g,detalle){
  const {p,H}=g
  const pag=p.calle==='PAGADOR'
  const saliente=p.corte+vuelo
  const f=pag?g.plano(0,0,g.W+saliente,0):g.plano(-saliente,.016,g.W,.016)
  const {W,box,panel}=f
  const paso=(H-entrepiso)/3
  const n=pag?4:3, b=W/n
  if(!detalle){
    box(W*.5,(H+entrepiso)/2,(vuelo-.093)/2,W,H-entrepiso,vuelo+.093,losa)
    f.mosaico(W/2,(H+entrepiso)/2,vuelo+.017,W,H-entrepiso,0xbdebec,'ladrillo',1.794,1.406)
    f.band(entrepiso+.074,.304,vuelo+.083,losa,-.031)
    for(let i=0;i<n;i++){
      box(b*(i+.97),entrepiso-.126,.389,.256,.414,1.311,losa)
      box(b*(i+.037),(H+entrepiso)/2,vuelo+.026,.137,H-entrepiso,.091,losa)
    }
    const a=pag?W*.726:W*.188
    box(a,H+.364,-.28,5.13,.751,.382,losa)
    panel(a,H+.371,-.081,5.127,.709,barro,'ladrillo')
  }
  for(let j=0;j<3;j++){
    const y=entrepiso+j*paso
    if(!detalle)box(W/2,y+.039,vuelo+.047,W,.173,.079,losa)
    for(let i=0;i<n;i++){
      const x=(i+.517)*b
      const ancho=b*((i+j)%3?.736:.629)
      ventana(f,detalle,x,y+1.926,ancho,1.256,gris,'visillo',vuelo+.088,Math.round(ancho/.535))
      if(detalle){
        for(const s of lados){
          const a=x+s*ancho*.516
          for(let k=0;k<4;k++)panel(a+.074*g.r(),y+.921+1.481*g.r(),vuelo+.07,.145*g.r(),.048,0xb76447)
        }
        if(!pag&&i<2)panel(x+.448*b,y+2.126,vuelo+.078,.862,.375,0x809394,'cristal')
        box(x,y+2.636,vuelo+.121,ancho+.241,.106,.134,losa)
      }
    }
  }
}

function persianas(g,detalle){
  const {W,p,box,panel}=g
  const pag=p.calle==='PAGADOR', n=p.ochava?1:pag?5:4
  const b=W/n
  if(!detalle){
    g.mosaico(W/2,entrepiso/2,.024,W,entrepiso,barro,'ladrillo',2.389,1.812)
    g.band(3.51,.441,.187,losa)
    g.band(5.527,.284,.254,losa)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b,hueco=b-.355
    const cerrado=p.ochava||!pag||i>0
    if(!detalle){
      panel(x,4.591,.055,hueco,1.706,fondo,'oficina')
      box(x+.5*hueco,2.826,.067,.217,5.394,.169,losa)
      panel(x,1.719,.084,hueco,3.226,cerrado?0xddd7c8:cal,cerrado?'cortinaMetal':'repuestos')
      box(x,3.18,.138,b-.252,.206,.194,gris)
      box(x,5.511,.394,.241,.267,.803,losa)
      continue
    }
    g.grille(x,4.567,.196,hueco,1.604,.423,cal)
    for(let j=0;j<10;j++)panel(x+(j/9-.5)*hueco,4.559,.182,.026,1.713,cal)
    for(const y of [3.772,5.348])box(x,y,.169,hueco,.046,.094,cal)
    if(pag&&i>=2&&!p.ochava){
      panel(x,2.696,.093,hueco*.873,.102,pintura)
      g.label('AUTOMOTRIZ',x,2.856,.116,hueco*.788,.177,pintura)
      g.ring(x-.064,1.495,.114,.337,.364,.166,0xaa9049)
      for(let j=0;j<5;j++){
        const y=1.126+j*.211
        g.line(x-.959,y+.173,x+.847,y-.351,.136,.104,pintura)
      }
    }
    if(p.ochava){
      g.label('ORINGS',x,2.642,.101,W*.644,.241,franja)
      g.label('NIPLES',x,2.112,.101,W*.624,.216,franja)
      panel(x,2.391,.093,W-.38,.107,azul)
    }
    if(i===0&&pag&&!p.ochava)for(const s of lados){
      box(x+s*hueco*.5,1.473,.106,.132,2.99,.131,0x813e34)
    }
  }
}

function ypfb(g,detalle){
  const {W,box,panel}=g
  const a=.348*W,b=.643*W
  if(!detalle){
    box(a,2.039,.216,b,4.024,.416,cal)
    box(a,4.108,.331,b+.236,1.066,.642,azul)
    box(a,3.581,.383,b+.257,.107,.571,franja)
    panel(W*.236,1.624,.433,W*.152,2.973,0x20375f)
    for(const [y,h,c] of [[.427,.162,azul],[.667,.26,franja]])panel(a,y,.451,b,h,c)
  }else{
    g.label('LUBRICANTES YPFB',W*.242,4.111,.663,W*.389,.279,cal)
    g.label('SCA-VOL',W*.581,4.117,.662,W*.128,.215,cal)
    g.grille(W*.236,1.652,.47,W*.151,2.917,.275,pintura)
    box(W*.236,3.011,.473,W*.16,.424,.144,0xdfdfd8)
    for(let i=0;i<5;i++)box(W*.236,2.847+i*.079,.562,W*.16,.024,.021,losa)
  }
}

function lubricantesMontesinos(g,detalle){
  const {W,p}=g
  persianas(g,detalle)
  if(p.ochava){
    if(!detalle)g.box(W/2,entrepiso-.041,.721,W,.154,1.651,losa)
    chapas(g,detalle,.092,W*.46,2.005,.285)
    return
  }
  altos(g,detalle)
  if(p.calle==='PAGADOR'){
    chapas(g,detalle,.289*W,W-.036,2.192,.414)
    if(detalle)for(let i=0;i<35;i++){
      const x=W*(.319+.637*g.r())
      g.panel(x,.521+g.r()*1.431,.428+g.r()*.012,.102+g.r()*.219,.424,cal,'afiches')
    }
  }else ypfb(g,detalle)
}

export const oringsMontesinos={lubricantesMontesinos}
