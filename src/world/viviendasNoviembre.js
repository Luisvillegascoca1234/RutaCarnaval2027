import {rotonda} from './esquinaCircular'
import {ventana} from './carpinteria'
import {rejas,seto} from './edificiosPagador'
import {plantaBaja} from './localesCentro'

const cal=0xf3f0e9, crema=0xe1cfae, nogal=0x784b31,rojo=0x914637,laton=0xc1a263,
   hierro=0x414449, piedra=0xa0937d, esmeralda=0x338268, cemento=0xa7a197
const lados=[-1,1]

// El antejardín queda entre un garaje pegado a la calle al norte y la
// medianera vista de la casa alta al sur. El balcón curvo cubre la sala.
function chaletPotosi(g,detalle) {
  const {W,H,p,panel,box,plano,quad}=g
  const d=p.retiro
  const n=9
  if(!detalle){
    quad([0,.118,0],[W,.118,0],[W,.118,d],[0,.118,d],0xbba996)
    box(W*.5,.156,d*.491,W,.055,d*.972,0x848755)
    box(W*.535,.192,d*.496,1.338,.052,d*.977,0xbfb1a4)
    panel(W*.572,1.571,.029,1.277,2.588,0xd89f68,'madera')
    box(W*.568,.232,.293,1.813,.207,.714,piedra)
    box(W*.5,H-.092,.238,W,.14,.542,crema)
  }
  for(const [x,y,b] of [[.224,5.484,1.71],[.565,5.21,1.484],[.772,5.345,1.581],[.761,1.923,1.856]])
    ventana(g,detalle,x*W,y,b,1.644,cal,'visillo',.055,3)

  const a=W*.249,r=W*.203
  const punto=i=>[a-r*Math.cos(Math.PI*i/n),1.46*Math.sin(Math.PI*i/n)]
  for(let i=0;i<n;i++){
    const t=plano(...punto(i),...punto(i+1))
    if(!detalle){
      t.panel(t.W/2,1.498,.053,t.W,2.744,i<1||i===8?cal:0xf0eee6,i<1||i===8?'estuco':'visillo')
      t.box(.045,1.514,.081,.081,2.771,.103,cal)
      t.band(3.603,1.937,.137,cal)
      t.band(4.474,.311,.204,0xd4cdbf)
      t.band(4.279,.079,.163,0xa79d89)
      const [u,v]=punto(i),[x,z]=punto(i+1)
      for(const y of [2.691,4.601])quad([a,y,0],[u,y,v],[x,y,z],[a,y,0],0xe3dbca)
    }else if(i>0&&i<8)t.panel(t.W*.5,2.001,.107,t.W,.052,cal)
  }

  const m=7,paso=W/m
  if(!detalle){
    for(let i=0;i<=m;i++){
      const x=.118+(W-.236)*i/m
      box(x,1.039,d-.063,.303,2.111,.282,cal)
      box(x,2.094,d-.066,.413,.124,.381,cal)
      box(x,2.171,d-.066,.248,.064,.273,crema)
      if(i===m)continue
      if(i===3) {
        panel(x+paso/2,1.131,d+.067,paso-.169,2.071,0xc7b7a8,'porton')
      }else {
        box(x+paso/2,.609,d-.084,paso,1.037,.238,piedra)
        panel(x+paso/2,.626,d+.051,paso,1.062,0xb3a487,'piedra')
        box(x+paso/2,1.187,d-.032,paso,.08,.335,crema)
      }
    }
  }else{
    seto(g,.079,W*.172,d-.817,3.735)
    for(let i=0;i<m;i++){
      if(i===3)continue
      const x=(i+.5)*paso
      rejas(g,x,1.633,d,paso-.167,.851,cal)
      for(let j=1;j<Math.ceil(paso/.156);j++)box(x+paso/2-j*.156,2.146,d+.031,.021,.23,.03,cal,-.382)
    }
    for(let i=0;i<3;i++)g.box(W*.071,.988+i*.779,d-.805,.273,1.187,.251,0x586633)
  }
}

function torreTerrazas(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle) {
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,3.511,.019,W/4,6.762,cal,'azulejos')
    for(const [y,d] of [[5.516,.079],[8.958,1.014],[12.148,.875]]){
      const m=y<10?'espejo':'visillo'
      box(W/2,y-.854,d/2,W,1.145,d,0xe6d7bb)
      box(W/2,y+1.312,d/2,W,.241,d+.117,0xe2dabe)
      panel(W*.5,y+.38,d+.026,W,1.953,0x9e9a8e,m)
      for(const s of lados)box(.12+(W-.24)*(s+1)/2,y+.233,d/2,.133,2.31,d+.026,crema)
    }
    band(H-.083,.177,1.019,cemento)
    panel(W*.761,1.993,.06,1.54,1.969,0xcfbe8e,'visillo')
    panel(W*.176,1.719,.057,1.351,3.126,0x9c7f63,'madera')
    panel(W*.457,1.622,.067,1.683,2.971,0xf3dfbf,'cristal')
  }else{
    rejas(g,W*.761,1.985,.111,1.545,1.958)
    for(const [y,d] of [[5.516,.129],[8.958,1.069],[12.148,.927]]){
      for(let i=1;i<5;i++)panel((i/5)*W,y+.384,d,.046,1.952,y<10?hierro:nogal)
      panel(W*.5,y+.891,d+.01,W,.053,hierro)
    }
    box(W*.381,13.63,1.155,.049,3.167,.049,nogal)
    g.flag(W*.381,14.595,1.177,.99,.758,[0xc1272d,0xefc134,0x168356])
  }
}

// La esquina es curva, con dos huecos rectos abiertos en la ochava.
// Se usan las cuerdas de dos tramos del arco para los marcos de madera.
function curvaRosaNoviembre(g,detalle) {
  const {W,p,H,box,band,panel}=g
  const tono=0xc1745b
  function vano(t,x,y,ancho) {
    ventana(t,detalle,x,y,ancho,1.591,0xa08461,'visillo',.116,3)
    if(y<4&&detalle){
      for(let j=0;j<8;j++)t.panel(x,y-.712+.198*j,.228,ancho,.045,crema)
      for(const s of lados)t.panel(x+s*ancho*.268,y,.213,.031,1.604,crema)
    }
  }
  if(p.ochava){
    const {paño,pasos,punto,losa}=rotonda(g)
    if(!detalle){
      for(let i=0;i<pasos;i++) {
        const t=paño(i)
        t.panel(t.W/2,1.657,.007,t.W,3.303,tono,'estuco')
        t.panel(t.W/2,(H+3.299)/2,0,t.W,H-3.299,p.color,'estuco')
      }
      losa(H-.074,.122,.157,0xcaa279)
    }
    for(const [a,b] of [[1,5],[7,11]]) {
      const t=g.plano(...punto(a,.041),...punto(b,.041))
      for(const y of [2.102,5.971])vano(t,t.W/2,y,t.W-.14)
    }
    return
  }
  const pot=p.calle==='POTOSÍ'
  if(!detalle){
    band(1.661,3.293,.012,tono)
    band(H-.014,.13,.167,0xcaa279)
  }
  if(pot){
    vano(g,W*.256,2.102,1.136)
    return
  }
  for(const x of [.283,.37,.827,.916])vano(g,x*W,5.971,1.091)
  for(const x of [.283,.37,.741])vano(g,x*W,2.102,1.103)
  if(!detalle){
    for(const x of [.611,.924])panel(x*W,1.494,.057,1.509,2.761,0xa38a6f,'madera')
    g.ring(.587*W,5.899,.112,.001,.001,.441,hierro,20)
    g.ring(.587*W,5.899,.123,.421,.421,.059,piedra,20)
    const x=.611*W
    for(const s of lados){
      const u=x+s*1.164
      g.quad([x,3.563,.037],[u,2.952,.037],[u,2.952,1.07],[x,3.563,1.07],rojo)
      g.line(x,3.561,u,2.952,1.076,.128,0xbc6739)
      g.line(x,3.408,u,2.831,1.079,.131,crema)
    }
    panel(W*.924,3.437,.027,.801,.301,hierro)
  }else{
    for(let j=0;j<4;j++)box(W*.611+(.36*j-.539),1.484,.134,.04,2.631,.047,nogal)
    g.line(W*.567,5.883,W*.607,5.886,.142,.037,piedra)
  }
}

// Dos miradores en punta. El color del marco inferior se prolonga por
// los vértices. Cada plano tiene su propio reflejo y vierteaguas.
function miradoresVerdes(g,detalle){
  const {W,H,panel,box,plano,quad}=g, base=5.456
  const anchos=[0,.192,.394,.626,.823,1]
  if(!detalle){
    for(let i=0;i<5;i++){
      const a=W*anchos[i],b=W*anchos[i+1],m=(b+a)/2,w=b-a
      panel(m,2.784,.011,w,5.409,0xbab1a2,'azulejos')
      const salida=i===3?.909:0
      panel(m,1.525,.037,w*.791,2.918,0xac9d92,'cristal')
      panel(m,1.543+salida/2,.061,w*.797,2.964-salida,0x9bccbe,i===0||i===4?'cochera':'cortinaMetal')
      panel(m,3.967,.043,w*.784,1.414,0x937f7b,'espejo')
      panel(m,3.103,.049,w,.087,cal)
      box(m,5.193,.54,w-.126,.195,1.078,crema)
      box(m,5.082,.512,.319,.089,.338,laton)
    }
  }
  const tramos=[[0,.39],[.192,.39],[.223,.39],[.291,1.106],[.358,.39],[.394,.39],[.626,.39],[.662,.39],[.727,1.106],[.794,.39],[.823,.39],[1,.39]]
  for (let i=1;i<tramos.length;i++){
    const [a,u]=tramos[i-1],[b,v]=tramos[i]
    const t=plano(W*a,u,W*b,v),w=t.W
    const pilar=b-a<.062
    if(!detalle){
      t.panel(w/2,(H+base)/2,0,w,H-base+.171,0xe9dfc3,'cemento')
      t.band(H-.076,.144,.137,crema)
      quad([a*W,base,0],[b*W,base,0],[b*W,base,v],[a*W,base,u],crema)
      quad([a*W,H,0],[b*W,H,0],[b*W,H,v],[a*W,H,u],cemento)
    }
    for(let j=0;j<3;j++){
      const y=base+1.887+j*3.267
      if(!detalle)t.panel(w/2,y-1.421,.029,w,.046,esmeralda)
      if(pilar)continue
      const ancho=b-a>.16?w-.641:w
      if(!detalle) {
        t.panel(w/2,y,.034,ancho,1.841,0xcdaea8,i===6?'visillo':'cristal')
        t.box(w/2,y-.916,.108,ancho,.119,.167,esmeralda)
      }else{
        const count=Math.max(1,Math.round(ancho/.86))
        for(let j=0;j<count;j++)t.panel(w/2+ancho*(j/count-.5),y,.074,.038,1.846,nogal)
        t.panel(w/2,y+.433,.083,ancho,.035,nogal)
      }
    }
  }
  if(!detalle)for(const f of [0,1])box(W*f,(H+base)/2,.184,.117,H-base,.514,0xf1e6d3)
}
function piedraNoviembre(g,detalle){
  const {W,p,H,panel,band}=g
  const n=p.ochava?1:Math.max(2,Math.round(W/3.202))
  if(!detalle){
    const m=Math.ceil(W/2.238)
    for(let j=0;j<4;j++)for(let i=0;i<m;i++)panel(W*(i+.5)/m,(j+.5)*H/4,.021,W/m,H/4,j<1?0xafa18f:0xe5bd88,'piedra')
    for(const y of [1.257,3.966,4.158,H-.115])band(y,.129,.171,crema)
    if(!p.ochava)plantaBaja(g,false)
    else panel(W*.5,1.704,.053,W*.601,3.129,0xc85f48,'madera')
  }else plantaBaja(g,true)
  for(let i=0;i<n;i++)ventana(g,detalle,(i+.5)*W/n,6.074,1.786,1.837,nogal,'visillo',.077,3)
}
export const viviendasNoviembre={chaletPotosi,torreTerrazas,curvaRosaNoviembre,miradoresVerdes,piedraNoviembre}
