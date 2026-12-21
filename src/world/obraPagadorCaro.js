import { cal, lados } from './potosiNorteCasas'
import { chapas } from './potosiCasas'

const hormigon=0xa39380, fino=0xe0d7c4, pardo=0x816f60, perla=0xeddfd2
const piedra=0x98846f, cobre=0x6f4f3b, crudo=0xb17a61, opaco=0x524c45

// En planta y en el entresuelo se ve la cara inferior de la losa.
// El relieve de yeso se corta antes de cruzar los pilares.
function cieloRaso(g,x,d,y,r){
  const p=(a,b,h)=>[x+Math.cos(a)*b,y-h,d+Math.sin(a)*b]
  for(const [f,h,c] of [[.912,.075,pardo],[.828,.152,fino],[.484,.186,0xd9c9ad],[.428,.142,perla]]){
    for(let i=0;i<18;i++){
      const a=i*Math.PI/9,b=(i+1)*Math.PI/9
      g.quad(p(a,f*r,h),p(b,f*r,h),p(b,(f-.072)*r,h),p(a,(f-.072)*r,h),c)
      g.quad(p(a,f*r,0),p(b,f*r,0),p(b,f*r,h),p(a,f*r,h),piedra)
    }
  }
  for(let j=0;j<8;j++){
    const t=Math.PI/4*j
    g.round(x+Math.cos(t)*r*.672,y-.194,y-.128,d+Math.sin(t)*r*.672,.078,opaco,.092,9)
  }
}

function obraPagadorCaro(g,detalle){
  const {W,H,panel,box,band}=g
  const base=8.421,entresuelo=4.642
  if(!detalle){
    // Se conserva un vacío real en los dos pisos y la franja vertical
    // de la escalera. La medianera norte lleva el enlucido más claro.
    box(W/2,H/2,-6.283,W,H,6.684,0xb5a08d)
    box(W-.117,H/2,-1.272,.227,H,3.646,perla)
    box(.136,H/2,-1.214,.268,H,3.838,fino)
    for(const y of [entresuelo,base]){
      box(W*.5,y-.119,-.905,W,.276,4.303,hormigon)
      box(W*.5,y-.286,-.902,W-.156,.081,3.967,0xdbcbb2)
      box(W*.496,y-.068,.984,W*.951,.673,.524,hormigon)
    }
    for(const f of [.116,.381,.638,.9]){
      const x=f*W
      box(x,2.245,-.491,.493,4.406,1.243,hormigon)
      panel(x,2.187,.148,.455,4.031,crudo,'ladrillo')
      for(const s of lados)box(x+s*.284,1.979,-1.21,.084,3.922,2.603,cobre)
    }
    for(const [f,w] of [[.102,.162],[.371,.102],[.531,.055],[.925,.111]]){
      const x=W*f
      box(x,6.372,.583,W*w,4.072,1.171,hormigon)
      panel(x,6.458,1.177,W*w-.045,3.707,0xc0ad95,'cemento')
    }
    for(const a of [.253,.762]){
      const x=W*a
      panel(x,6.435,-2.915,.348*W,3.47,0x816b59,'estuco')
      panel(x,6.247,-2.89,1.268,2.892,0x594943,'cristal')
    }
    band(5.006,.765,1.199,hormigon)
    band(base-.052,.139,1.347,0xcbbba3)
    // Los perfiles de las plantas altas no tienen lunas. A través de
    // ellos se ven los techos, los tabiques y la ranura de la escalera.
    for(const [a,b,c] of [[0,.059,perla],[.095,.137,fino],[.355,.438,hormigon],
      [.49,.518,hormigon],[.896,1,hormigon]]){
      box(W*(a+b)/2,(H+base)/2,-.997,W*(b-a),H-base,4.021,c)
    }
    box(W*.063,H-.12,-1.044,W*.137,.234,4.223,fino)
    box(W*.5,H-.083,-2.331,W,.19,6.659,hormigon)
    // La puerta provisional queda entre dos paños de calamina.
    panel(W*.363,1.341,.206,1.436,2.466,0x87372b,'madera')
    box(W*.363,2.635,.321,1.713,.118,.235,0x906953)
  }else{
    for(const f of [.217,.723]){
      cieloRaso(g,W*f,-.516,base-.31,1.604)
      cieloRaso(g,W*f,-.791,entresuelo-.312,1.34)
    }
    for(let i=0;i<8;i++){
      const y=.382+i*.332
      panel(W*.362,y,.233,.062,.346,0x5e3421)
    }
    for(let j=0;j<7;j++)panel(W*.354,.318+.247*j,.244,.346,.211,0xbf895a,'afiches')
    for(const f of [.086,.415,.597,.923]){
      const a=f*W
      box(a,6.595,1.239,.088,2.831,.143,0xae9980)
      g.line(a,5.591,a+.094,7.944,1.32,.017,0x7c6758)
    }
  }
  chapas(g,detalle,.027,W*.298,2.881,.278)
  chapas(g,detalle,W*.427,W-.031,3.125,.278)
  const pisos=5,paso=(H-base)/pisos
  for(let j=0;j<pisos;j++){
    const y=base+j*paso
    if(!detalle){
      box(W*.539,y+.162,-.927,W*.923,.337,4.253,hormigon)
      box(W*.534,y+paso-.154,-.922,W*.917,.257,3.843,perla)
      panel(W*.077,y+paso*.53,-2.859,W*.056,paso,0x4a3a2a,'ladrillo')
      box(W*.076,y+paso*.488,-.47,W*.038,.197,1.831,piedra)
      for(const [f,w] of [[.246,.219],[.707,.378]]){
        const x=W*f,b=W*w
        panel(x,y+paso*.546,-2.888,b,paso*.809,0xa48263,'estuco')
        panel(x-b*.153,y+paso*.442,-2.842,1.056,paso*.664,0x6f5643)
        box(x,y+paso-.343,.933,b+.213,.173,.481,j%2?fino:hormigon)
        box(x,y+.373,1.056,b+.149,.122,.263,piedra)
        for(const s of lados)box(x+s*(b/2+.107),y+paso*.547,1.046,.201,paso*.882,.148,j%2===0?fino:hormigon)
      }
      box(W*.464,y+.694,.718,.591,.862,.603,hormigon)
      box(W*.464,y+paso-.527,.727,.591,.771,.584,hormigon)
      box(W*.815,y+paso-.071,.948,.373*W,.137,.833,pardo)
    }else{
      for(const [f,w,n] of [[.246,.219,3],[.707,.378,5]]){
        for(let i=0;i<=n;i++)box(W*(f+w*(i/n-.5)),y+paso*.537,1.071,.054,paso*.774,.084,0xaba392)
        for(const v of [.389,.748])box(f*W,y+paso*v,1.076,W*w,.052,.084,0xbbb5ab)
      }
      for(const f of [.378,.512,.957]){
        const x=W*f
        const h=paso*(.584+.213*g.r())
        panel(x,y+paso*.517,1.137,.191,h,0xe6ddd2,'cemento')
      }
    }
  }
}

export const obraEnPagador={obraPagadorCaro}
