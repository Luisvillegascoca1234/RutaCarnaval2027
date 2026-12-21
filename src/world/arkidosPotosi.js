import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { rejas } from './edificiosPagador'

const crema=0xe5d2aa, verde=0x72a884, naranja=0xb95326, teja=0x8f3f22, ocre=0xb18c53
const nogal=0x57352a, oscuro=0x3c2a26, azul=0x193653, tiza=0xe9e0ca, cobre=0x6d432b
const rojo=0xb32624, oro=0xe9b535, musgo=0x397439

function tijeraPotosi(g,x,b,y,h){
  const {panel,line}=g
  const n=Math.round(b/.307),paso=b/n
  for(let j=0;j<=n;j++){
    const a=x-b/2+j*paso
    panel(a,y,.224,.041,h,naranja)
    if(j===n)continue
    for(let k=0;k<4;k++){
      const t=y-h/2+h*k/4
      line(a,t,a+paso,t+h/4,.231,.029,naranja)
      line(a+paso,t,a,t+h/4,.237,.028,naranja)
    }
  }
  for(const s of lados)panel(x,y+s*h/2,.238,b+.042,.082,teja)
}

// Dos medias fachadas pintadas en colores opuestos se encuentran en
// diagonal entre el primer piso y la cornisa. La reja cruza el cambio.
function rejaNaranjaPotosi(g,detalle){
  const {W,H,box,panel,band,quad}=g
  const alero=3.637,x=W*.142
  if(!detalle){
    panel(W*.304,1.886,.012,W*.608,3.552,crema,'estuco')
    quad([0,alero,.017],[W*.616,alero,.017],[W*.24,H,.017],[0,H,.017],crema)
    quad([W*.24,H,.019],[W*.643,H,.019],[W*.316,6.064,.019],[0,7.89,.019],verde)
    zocalo(g,.875,0x987c61,'piedra',.028)
    for(const [y,h,d,c] of [[alero,.173,.608,crema],[alero+.118,.096,.454,0xd2bb85],
      [H-.128,.184,.402,ocre],[H-.312,.168,.307,crema],[H-.545,.165,.24,0xd5b075]])band(y,h,d,c)
    for(const f of [.024,.972])box(W*f,(H+alero)/2,.034,.162,H-alero,.123,ocre)
    box(W*.978,H/2,.139,.084,H,.096,naranja)
    panel(x,1.673,.097,1.92,2.994,0x3e3328,'cristal')
    panel(x,1.497,.173,1.058,2.633,0x372a1d)
    box(x,3.021,.138,2.014,.463,.196,0xb88f56)
    for(let j=0;j<5;j++)panel(x+(j-2)*.376,3.032,.243,.327,.326,0xa59674,'cristal')
  }else{
    for(const s of lados){
      const a=x+.823*s
      box(a,1.461,.198,.483,2.639,.11,0xb37a43)
      for(let k=0;k<4;k++)g.frame(a,.521+.598*k,.278,.325,.462,ocre,.047,.072)
    }
    g.frame(x,1.681,.158,2.18,3.061,ocre,.092)
    panel(x,3.501,.235,.41,.229,hierro)
    g.label('1016',x,3.501,.246,.324,.11,cal)
    cajaLuz(g,W*.94,3.873,.149)
    box(W*.611,5.834,.382,.047,4.251,.05,hierro)
    const f=g.plano(W*.611,.211,W*.611,1.827)
    f.flag(.184,6.934,.226,1.472,1.526,[rojo,oro,musgo])
    for(const a of [.171,.86])g.line(W*a,H-.237,W*a,alero,.057,.046,ocre)
  }
  for(const [f,b] of [[.444,.322],[.794,.329]]){
    const a=W*f
    if(!detalle){
      panel(a,2.074,.091,W*b,2.296,0x643932)
      panel(a,2.074,.099,W*b-.079,2.149,0xc9b6a6,'cortina')
      box(a,.896,.141,W*b+.132,.089,.291,0x78422d)
    }else tijeraPotosi(g,a,W*b,2.074,2.274)
  }
  for(const [f,b] of [[.144,.178],[.484,.299],[.831,.232]]){
    const a=W*f
    for(const y of [5.527,8.602]){
      ventana(g,detalle,a,y,W*b,1.414,teja,'oficina',.074,Math.round(b*15))
      if(!detalle)box(a,y-.812,.164,W*b+.302,.114,.308,naranja)
      else{
        g.frame(a,y,.208,W*b,1.458,naranja,.067,.063)
        panel(a,y+.186,.222,W*b,.043,naranja)
        if(y<6)rejas(g,a,y,.242,W*b-.052,1.641,naranja)
        else for(let i=0;i<4;i++)panel(a+(i-1.5)*W*b/4,y+.327,.224,.036,.714,naranja)
      }
    }
  }
}

function arkidosPotosi(g,detalle){
  const {W,H,box,band,panel,line,label}=g
  const a=W*.813
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,cal,'estuco',2.867,3.097)
    zocalo(g,.694,0x713e31,'azulejos',.021)
    band(3.664,.08,.187,0x926740)
    band(H-.139,.157,.363,0x794735)
    band(H-.248,.12,.261,0xc6b995)
    box(W*.977,H/2,.127,.09,H,.152,0x995040)
    box(a,2.964,.145,W*.221,.531,.214,0x1e2421)
  }else{
    const x=W*.687,t=W*.293
    for(const [f,signo] of [[.038,1],[.199,-1],[.214,1],[.424,-1],[.307,1],[.607,1],[.635,-1],[.811,1]]){
      line(W*f,3.638,W*(f+.101*signo),2.901,.052,.066,f>.45?hierro:0x2d5992)
    }
    panel(W*.533,.788,.073,.413,.367,0x844737,'malla')
    cajaLuz(g,W*.374,.965)
    g.frame(a,2.967,.289,W*.219,.475,hierro,.058)
    label('ARKI',a-.424,2.998,.294,.752,.207,cal)
    label('DOS',a+.358,2.998,.294,.709,.207,rojo)
    label('ARQUITECTURA',a,2.813,.301,1.049,.102,cal)
    panel(a,1.506,.148,.046,2.403,oscuro)
    for(const [i,c] of [rojo,oro,musgo,rojo].entries())g.ring(a-.351,2.106,.17+.006*i,0,0,.328-i*.081,c,18)
    for(let i=0;i<4;i++)panel(a+.267,1.039+i*.219,.168,.525,.047,i%2?rojo:oro)
    box(t,5.901,.284,W*.375,1.281,.083,azul)
    label('EMPRESA PRIVADA DE VIGILANCIA',t,6.369,.343,W*.355,.159,cal)
    for(const s of lados){
      const u=t+s*.799
      g.ring(u,5.833,.352,.266,.281,.042,0xb9a272,9)
      line(u-.13,5.927,u+.14,5.723,.363,.053,tiza)
      line(u+.13,5.927,u-.14,5.723,.363,.053,tiza)
    }
    label('VIGILANCIA',t,5.426,.361,W*.199,.127,tiza)
    box(x,4.371,.291,W*.432,1.189,.097,azul)
    label('CONSTRUCTORA • CONSULTORA    TOPOGRAFÍA • GEODESIA',x,4.823,.361,W*.4,.131,cal)
    for(const s of lados){
      line(x+s*.612,4.632,x,3.939,.363,.042,oro)
      panel(x+s*1.213,4.237,.364,.914,.742,0x9baf6e,'afiches')
      for(let j=0;j<5;j++)panel(x+s*1.213,4.558-j*.134,.373,.737,.027,tiza)
    }
    panel(x,4.638,.359,1.174,.044,oro)
    g.ring(x,4.615,.387,.129,.129,.046,oro)
    label('GEO',x,4.331,.374,.535,.216,oro)
  }
  vano(g,detalle,W*.184,W*.261,2.887,cobre,'porton',0xba9374,.077)
  ventana(g,detalle,W*.495,2.014,W*.214,1.438,cobre,'cristal',.076,3)
  vano(g,detalle,a,W*.204,2.514,oscuro,'espejo',0xa6a591,.082)
  for(const [f,b] of [[.294,.423],[.639,.18],[.861,.157]]){
    const t=f*W
    ventana(g,detalle,t,5.817,W*b,1.676,cobre,'oficina',.074,Math.ceil(b*15))
    if(detalle){
      rejas(g,t,5.811,.176,W*b+.08,1.927,nogal)
      for(let i=-2;i<=2;i++)g.ring(t+i*b*W*.195,6.753,.196,.108,.093,.018,nogal,10)
    }
  }
}

export const casasArkidos={rejaNaranjaPotosi,arkidosPotosi}
