import { rejas } from './edificiosPagador'
import { ventana } from './carpinteria'
import { cal, lados, hierro, vano, nogal, zocalo, garabato } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { puertaVieja, vidrios } from './octubreNortePiezas'
import { saliente } from './rodriguezPiezas'

const crema=0xe9dfc8, acero=0x313034, carmin=0x9c2633, cristales=0x595864

// Dos hojas de tablas, fajas de hierro y roleos bajo el dintel. La
// cresta tiene la misma altura en la puerta y en el portón de cochera.
function portonHinojosa(g,detalle,x,b,h) {
  const {box,panel}=g
  if(!detalle) {
    panel(x,h/2+.153,.045,b+.087,h+.046,0x473022)
    panel(x,h/2+.153,.063,b,h,0xbd7649,'madera')
    g.frame(x,h/2+.153,.089,b,h,0xbdb29c,.052,.076)
    return
  }
  const n=b<2?8:14
  const cima=u=>h-.161+.207*Math.cos(2*Math.PI*u)
  for(let i=0;i<n;i++){
    const u=i/n-.5,X=x+u*b,Z=x+(u+1/n)*b,y=cima(u),z=cima(u+1/n)
    const r=i%4===1?0xa05430:0xb46431
    panel((X+Z)/2,h/2+.184,.079,b/n-.009,h-.042,r)
    g.quad([X,y-.129,.085],[Z,z-.129,.085],[Z,z+.107,.085],[X,y+.107,.085],acero)
    g.line(X,y-.152,Z,z-.152,.099,.042,0x161816)
    g.ring((X+Z)/2,(y+z)/2,.111,b/n*.404,.087,.015,0x786453,9)
    panel(X,h*.5+.082,.105,i===n/2?.065:.027,h-.144,acero)
    for(const v of [.306,1.143,1.47,y-.25])g.ring(X,v,.113,0,0,.017,0x9e8654,6)
  }
  for(const k of [.22,1.245])box(x,k,.112,b,.113,.045,acero)
  for(const s of lados)box(x+.103*s,1.384,.151,.045,.106,.054,0xbe9862)
}

function banderaResidencial(g,x) {
  const rojo=0xa5202b
  saliente(g,x,5.832,.635,3.239,rojo,f=>{
    const {W,box,label}=f
    for(const s of lados)box(W*(.5+.466*s),5.829,.021,.032,3.219,.042,cal)
    for(const [j,k] of [...'RESIDENCIAL'].entries()){
      const h=7.234-.241*j
      label(k,W*.53,h-.022,.037,.445,.246,hierro)
      label(k,W*.493,h,.048,.438,.214,cal)
    }
  })
  g.box(x,7.704,.685,.169,.521,1.127,rojo)
  for(const s of lados){
    const f=g.plano(x+s*.092,.685+s*.558,x+s*.092,.685-s*.558)
    f.label('HINOJOSA',.561,7.704,.003,1.035,.28,cal)
    f.box(.561,7.948,.008,1.097,.047,.024,cal)
  }
}

function residencialHinojosa(g,detalle) {
  const {W,H,box,panel,label}=g
  const torre=.435*W
  if(!detalle){
    box(W*.5,1.613,-2.911,W,3.226,4.197,0xe6cbad)
    box(W*.5,(H+3.16)/2,-3.359,W,H-3.16,7.047,crema)
    for(const [a,b] of [[0,.384],[.529,1]])box(W*(a+b)/2,1.598,-.449,W*(b-a),3.196,.912,0xe8e2d6)
    box(torre,1.659,-.009,.162*W,3.28,.021,0x4d372f)
    box(torre,1.568,.018,.138*W,2.836,.026,0x833c32)
    for(const s of lados)box(W*(.452+.068*s),1.542,.082,.106,2.987,.194,0xd3cbb9)
    g.band(3.171,.146,.927,0xd2c6ae)
    g.band(H-.085,.168,.986,crema)
    // Ladrillo visto al sur, por encima del vano de obra.
    g.plano(0,-6.715,0,.131).mosaico(3.426,5.391,.007,6.853,10.76,0xe1b79f,'ladrillo',2.391,1.362)
    box(torre,7.124,.552,W*.137,7.73,.826,0x44444d)
  }
  for(const [a,b] of [[.005,.359],[.521,.996]]){
    const x=W*(a+b)/2,w=W*(b-a)
    for(let j=0;j<2;j++) {
      const h=3.295+j*3.165
      if(!detalle){
        box(x,h+.681,.501,w,1.37,.858,crema)
        box(x,h+.841,.944,w,.049,.076,carmin)
        box(x,h+1.349,.933,w+.073,.078,.124,carmin)
        box(x,h+3.05,.527,w,.348,.788,crema)
      }
      vidrios(g,detalle,x,h+2.148,w-.057,1.549,.922,cristales,false,j?4:3,acero)
      if(detalle){
        g.frame(x,h+2.149,.991,w-.11,1.537,acero,.044,.053)
        const hoja=w*(a<.1?.445:.336)
        g.frame(x+.108*w,h+2.037,.999,hoja,1.286,acero,.032,.07)
      }
    }
    if(!detalle){
      box(x,10.036,.488,w,1.042,.859,crema)
      for(const y of [9.778,10.481])box(x,y,.929,w,.046,.055,carmin)
      for(const s of lados){
        const t=g.plano(x+s*w/2,.914,x+s*w/2,.124)
        for(const h of [5.433,8.598])t.panel(t.W/2,h,.009*s,t.W,1.555,cristales,'espejo')
      }
    }
  }
  portonHinojosa(g,detalle,.197*W,W*.219,2.843)
  portonHinojosa(g,detalle,.748*W,W*.364,2.837)
  if(detalle){
    for(let j=0;j<7;j++)panel(torre,3.884+j*1.022,.982,W*.128,.993,0x64616a,'espejo')
    panel(torre,6.225,1.014,.767,.635,0x24242d)
    box(torre,6.643,1.218,.821,.071,.481,0x455866,.527)
    box(torre,3.472,1.057,1.717,.348,.182,0x422323)
    label('PRIVADO',torre,3.471,1.159,1.432,.246,0xf36d52)
    for(const y of [1.44,1.847])cajaLuz(g,W*.345,y,.086)
    panel(W*.464,.964,.051,.109*W,.098,cal)
    panel(W*.447,1.328,.055,.136,.249,0xccb294)
    banderaResidencial(g.plano(0,.982,W,.982),.135*W)
  }
}

// La pérdida de pintura se concentra en el borde de la cornisa, la cara
// inferior del vuelo y los paños menos cubiertos por los ventanales.
function descascarado(g,x,y,d,b,h,n) {
  const {r,quad}=g
  for(let i=0;i<n;i++){
    const a=x+(r()-.5)*b,u=y+(r()-.5)*h,v=.038+r()*.13,w=.049+r()*.209
    const c=i%3?0xb3a492:0xc2ab97
    quad([a-w,u,d],[a+.25*w,u-.64*v,d],[a+w,u+.31*v,d],[a-.29*w,u+v,d],c)
    quad([a,u,d],[a+.611*w,u-1.38*v,d],[a+1.16*w,u-.626*v,d],[a+.95*w,u,d],c)
  }
}

function zxaPagador(g,detalle) {
  const {W,H,box,panel,label}=g
  const tono=0xddd0b7,marco=0x60483b
  if(!detalle){
    g.mosaico(W*.5,3.875,.014,W,7.75,tono,'estuco',3.014,3.139)
    zocalo(g,.747,0xac9e8d,'piedra',.031)
    g.band(3.51,.144,.211,0xc3b7a5)
    g.band(4.506,.116,.278,tono)
    g.band(H-.272,.278,.281,0xc8b89e)
    g.band(H-.043,.118,.339,tono)
    box(W*.789,4.359,.529,W*.402,1.519,1.048,0xcaba9f)
    box(W*.789,4.997,.507,W*.406,.091,1.179,tono)
    box(W*.789,6.812,.487,W*.401,.161,1.061,0xc9b083)
    for(const f of [.038,.312,.598,.977])box(W*f,5.364,.104,.311,3.689,.202,tono)
    for(const f of [.371,.494])box(W*f,5.692,.142,.146,1.863,.218,0xbba58f)
  }
  for(const [f,b] of [[.071,.104],[.171,.079],[.293,.122],[.431,.106],[.546,.087],[.691,.116],[.893,.133]])
    ventana(g,detalle,f*W,5.757,b*W,1.346,marco,'cristal',.062,3)
  puertaVieja(g,detalle,W*.089,1.137,2.674,nogal,.084)
  portonDiagonal(g,detalle,W*.281,W*.192,2.92,0x3c3b3c)
  puertaVieja(g,detalle,W*.719,1.627,2.98,nogal,.061)
  for(const x of [.494,.896]){
    ventana(g,detalle,x*W,1.863,.153*W,1.614,marco,'visillo',.069,4)
    if(detalle)rejas(g,x*W,1.861,.19,.154*W,1.626,marco)
  }
  if(detalle){
    descascarado(g,W*.296,4.083,.047,.538*W,.728,116)
    descascarado(g,W*.791,4.377,1.061,.376*W,.914,83)
    descascarado(g,W*.533,7.098,.039,.879*W,.39,101)
    const turquesa=0x456c6b
    box(W*.109,3.607,.359,W*.215,1.009,.326,0xd9cbab)
    g.ring(W*.046,3.586,.538,.202,.174,.055,turquesa)
    label('SHENZHEN TRADING',W*.132,3.921,.548,.142*W,.133,turquesa)
    label('ZXAUTO',W*.126,3.612,.556,.127*W,.337,turquesa)
    label('TRIANGLE TYRES',W*.132,3.277,.549,.122*W,.158,turquesa)
    for(const y of [3.168,3.452])panel(.113*W,y,.549,.183*W,.033,turquesa)
  }
}

function portonDiagonal(g,detalle,x,b,h,tono) {
  vano(g,detalle,x,b,h,tono,'metal',0x534f49,.079)
  if(!detalle)return
  for(const s of lados)for(let j=1;j<=22;j++){
    const a=(b/2+h)*j/23,d=Math.min(a,b/2),e=Math.max(0,a-h)
    g.line(x+s*e,.177+a-e,x+s*d,.177+a-d,.126,.118,tono)
  }
  g.box(x,h/2,.145,.062,h,.057,0x272727)
}

function balconNegroPagador(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.638,0xbba997)
    g.band(H-.092,.114,.643,0x7b7369)
    box(W*.478,6.363,.231,.953*W,5.984,.461,0xece6d9)
    box(W*.482,6.619,.361,.323*W,.499,.839,0xe4dac9)
    for(const x of [.154,.809]){
      box(x*W,6.59,.734,W*.278,.251,1.467,crema)
      box(x*W,6.453,.721,W*.278,.076,1.316,0xcfc4b6)
    }
  }
  for(const [x,b] of [[.181,.232],[.481,.294],[.737,.092],[.924,.104]])
    ventana(g,detalle,x*W,5.157,b*W,1.577,0x494342,'visillo',.505,Math.ceil(b*W/.632))
  for(const [x,b] of [[.153,.261],[.477,.268],[.81,.25]]){
    ventana(g,detalle,x*W,7.743,b*W,1.736,0x51413a,'cortina',.511,5)
    if(detalle){
      const d=x===.477?.79:1.421
      g.railing(W*x,6.746,d,b*W,.848,hierro)
      for(let j=-2;j<=2;j++)g.arch(W*(x+j*b/5),6.839,d+.025,b*W/13,.39,.018,hierro,null,9,0)
      if(x!==.477)for(const s of lados){
        const u=W*(x+s*b/2)
        g.plano(u,.456,u,1.421).railing(.483,6.743,.041,.954,.855,hierro)
      }
    }
  }
  for(const [x,b] of [[.226,.112],[.467,.266],[.696,.124]]){
    const w=W*b
    vano(g,detalle,W*x,w,2.931,hierro,'metal',0x534b48)
    if(detalle){
      for(let j=0;j<14;j++)panel(x*W,.303+j*.189,.124,w,.058,0x9b938a)
      g.box(x*W,2.952,.12,w,.131,.054,hierro)
    }
  }
  for(const x of [.084,.889]){
    ventana(g,detalle,x*W,2.123,.113*W,1.36,hierro,'visillo',.063,2)
    if(detalle)g.grille(x*W,2.117,.161,W*.117,1.384,.309,hierro)
  }
}

function rejaDoradaPagador(g,detalle){
  const {W,box,panel}=g
  if(!detalle) {
    zocalo(g,1.056,0xa89276,'baldosa')
    box(W/2,5.816,.431,W,3.929,.856,0xd1b992)
    g.band(4.129,.446,1.038,0xe2d6bf)
    g.band(7.754,.158,1.126,0xd3c5af)
    for(const k of [.326,.708])box(k*W,5.729,.879,.156,3.351,.211,crema)
  }
  puertaVieja(g,detalle,W*.508,1.68,2.865,nogal,.082)
  for(const k of [.175,.854]) {
    ventana(g,detalle,k*W,2.101,W*.19,1.51,nogal,'visillo',.057,4)
    if(detalle)rejas(g,W*k,2.101,.177,W*.202,1.546,nogal)
  }
  for(const k of [.148,.503,.865])ventana(g,detalle,k*W,5.918,W*(k>.2&&k<.7?.291:.226),1.593,nogal,'visillo',.903,4)
  if(detalle){
    panel(W*.815,3.711,.09,.797,.334,0xc5b384)
    garabato(g,.148,1.283,1.34,0x544032,.098)
  }
}

export const residencialPagador={residencialHinojosa,zxaPagador,balconNegroPagador,rejaDoradaPagador}
