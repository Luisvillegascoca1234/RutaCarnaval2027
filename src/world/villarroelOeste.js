import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { vano, zocalo, garabato, lados, hierro, nogal } from './potosiNorteCasas'

const cal=0xf4f0e7, granate=0x692f32, rojo=0xa43836

// Tras una tapia todavía en uso se levantan dos alas de ladrillo.
// El corredor deja ver las hojas del edificio original varios metros atrás.
function obra490(g,detalle) {
  const {W,H,panel,box,frame,label}=g
  const centro=.568*W,luz=2.371,d=-2.438
  const muro=(x,b,h,y,c)=>box(x,y,d-.17,b,h,.34,c)
  if(!detalle){
    zocalo(g,.762,0x8c7966)
    box(W/2,H/2,-.219,W,H,.427,0xbca590)
    box(W/2,H-.04,-.227,W,.092,.641,0x77675d)
    box(W/2,8.683,-9.184,W,17.36,9.667,0xb87551)
    for(const s of lados)box(W/2+s*(W/2-.14),8.643,-3.489,.277,17.19,2.298,0xad6a4a)
    for(let i=0;i<=4;i++)box(W/2,H+i*3.151+.025,d-1.248,W,.253,2.705,0x9a8779)
    for (const a of [.088,W*.248,centro-luz/2,centro+luz/2,W-.131])
      box(a,H+6.321,d,.242,12.869,.271,0xb0a08b)
    for(const s of lados) {
      const x=s<0?0:centro+luz/2,b=s<0?centro-luz/2:W-x
      for(let i=0;i<4;i++){
        const y=H+1.591+3.151*i
        muro(x+b/2,b,3.128,y,0xb76a4d)
        const n=Math.ceil(b/2.834)
        for(let j=0;j<n;j++)panel(x+(j+.5)*b/n,y,d+.011,b/n,2.941,0xe9cab5,'ladrillo')
      }
    }
    for(let i=0;i<4;i++){
      box(centro,H+.443+i*3.151,d-.069,luz,.749,.221,0x99634d)
      panel(centro,H+.443+i*3.151,d+.045,luz,.718,0xe5baa4,'ladrillo')
    }
    for(const a of [.176,.762])box(W*a,17.778,d-.044,.209,1.989,.331,0xa59a88)
  }
  for(let i=0;i<4;i++){
    ventana(g,detalle,centro,H+1.372+3.151*i,1.733,2.344,nogal,'visillo',d-1.862,3)
    if(detalle)for(const a of lados)box(centro+a*.644,H+1.651+i*3.151,d-.071,.048,1.903,.037,0x7a5a3f)
  }
  vano(g,detalle,W*.076,1.154,2.627,nogal)
  const x=.326*W
  vano(g,detalle,x,1.387,2.491,0x947458,'abarrotes')
  ventana(g,detalle,W*.82,2.101,.612,.983,0x505240,'verde')
  if(!detalle){
    box(x-.039,.869,.29,1.143,1.327,.575,0x878680)
    panel(x-.039,1.103,.586,1.04,.685,cal,'abarrotes')
    return
  }
  panel(x,2.796,.087,1.814,.387,0xe8e1d1)
  label('490',x,2.789,.099,.932,.272,0x3569a3)
  frame(x-.039,1.103,.621,1.04,.685,hierro,.04,.069)
  for(const s of lados){
    const a=x+s*.849
    panel(a,1.572,.054,.279,2.167,0xe7dfcc)
    for(const [i,c] of [...'TIENDA'].entries())label(c,a,2.429-i*.337,.066,.245,.249,0xa64139)
  }
  garabato(g,W*.432,W*.773,1.428,0x6e6057)
  garabato(g,W*.853,W-.171,1.664,0x8d4d3b)
  rejas(g,W*.82,2.101,.148,.622,.971)
}

function disfraces(g,detalle){
  const {W,H,box,band,panel,label,arch}=g
  const puerta=W*.405,persiana=W*.836
  if(!detalle){
    zocalo(g,1.08,0x673139,'cemento')
    for(const y of [1.218,2.626,4.128,6.271])band(y,y<3?.052:.188,.046,0xe7d8c9)
    box(W*.843,H+.697,-1.82,W*.314,1.429,3.655,0xa03b4b)
    box(W*.843,H+1.409,-1.814,W*.342,.117,3.98,0x346a53)
    panel(W*.867,H+.68,.042,.826,.926,0xd6a86d,'madera')
    box(W-.177,3.202,.155,.107,6.373,.148,0x733434)
  }
  vano(g,detalle,puerta,1.167,2.413,0xa66a33,'madera',0xf3bc79)
  vano(g,detalle,persiana,1.74,2.409,0x854b35,'cortinaMetal',0xc9b89b)
  ventana(g,detalle,.121*W,1.91,1.537,1.267,granate,'cortina')
  for(const [x,b,h] of [[.126,1.573,1.473],[.411,1.07,.719],[.835,1.812,1.413]])
    ventana(g,detalle,x*W,4.639+h/2,b,h,0x533a31,'cortina',.032,b>1.4?3:2)
  if(!detalle)return
  g.railing(W*.362,H-.124,.019,W*.632,.772,0x774a3b)
  for(let j=-2;j<=2;j++)panel(.121*W,1.925+j*.198,.147,1.533,.046,0x703832)
  panel(puerta-.999,.735,.045,.439,.756,0xbb9977)
  g.grille(puerta-.999,.735,.069,.437,.756,.141,hierro)
  for(const s of lados){
    const a=puerta+s*.273
    arch(a,1.93,.136,.217,.311,.041,nogal)
    for(const t of lados)box(a+t*.217,1.423,.108,.043,1.029,.065,nogal)
  }
  box(persiana,2.901,.234,1.987,.683,.481,0x684135)
  panel(persiana,2.901,.487,1.939,.639,0xeec376)
  label('DISFRACES',persiana,3.04,.511,1.796,.225,0x354377)
  label('PARA TODO',persiana,2.777,.512,1.451,.173,rojo)
  for(const s of lados)g.ring(persiana+s*.869,2.754,.51,0,0,.046,0x4b8946)
}

function casaInclinada(g,detalle){
  const {W,H,box,quad,frame,p}=g
  const u=.602*W
  if(!detalle){
    zocalo(g,.966,0x8d7761)
    box(u/2,H-.058,-3.638,u,.158,7.893,0x938572)
    box((u+W)/2,H/2,-3.76,W-u,H,7.52,p.color)
    for(const d of [0,-7.45])
      quad([u,H-.26,d],[W,H-.26,d],[W,7.123,d],[u,5.583,d],p.color)
    quad([u,H,-7.45],[u,H,0],[u,5.583,0],[u,5.583,-7.45],0x988872)
    quad([W,H,0],[W,H,-7.45],[W,7.123,-7.45],[W,7.123,0],0xa18f79)
    quad([u-.22,5.522,.275],[W,7.145,.275],[W,7.145,-7.75],[u-.22,5.522,-7.75],0x706a5c)
    g.line(u-.22,5.522,W,7.145,.276,.121,0x534b40)
  }
  vano(g,detalle,.281*W,2.62,2.72,0x756353,'cochera',0x944a45)
  vano(g,detalle,.774*W,2.148,2.513,nogal)
  ventana(g,detalle,.773*W,4.682,1.628,1.213,nogal,'cortina',.061,3)
  if(detalle){
    frame(.281*W,1.519,.152,2.733,2.78,0x867667,.133)
    for(const [a,b] of [[.014,.139],[.433,.646]]){
      garabato(g,W*a,W*b,1.44,0x375958)
      garabato(g,W*a,W*b,2.08,0x342d2e)
    }
    garabato(g,W*.897,W-.08,1.476,0x342d2e)
  }
}

// Tres medallones en los cuerpos salientes, dos molduras en punta
// sobre las ventanas. El zócalo mantiene la junta oscura del aparejo.
function circulosVillarroel(g,detalle){
  const {W,H,box,panel,ring,quad,frame}=g
  const eje=W/5
  if(!detalle){
    box(W/2,H-.109,-3.481,W,.216,7.146,0xa59988)
    zocalo(g,1.164,0x90775a,'piedra')
  }else{
    for(let j=0;j<=4;j++)panel(W/2,.108+j*.291,.035,W,.027,0x5a2928)
    const n=Math.ceil(W/.367)
    for(let j=0;j<=n;j++)panel(j*W/n,.689,.039,.026,1.161,granate)
  }
  for(let i=0;i<5;i++){
    const x=eje*(i+.5),porton=i===2
    if(i%2===0){
      const b=eje*(porton?.998:.783),luz=porton?2.202:1.366
      if(!detalle){
        box(x,H+.133,-.184,b,.349,.543,cal)
        box(x,H+.306,.013,b+.081,.132,.352,granate)
        box(x,3.204,.09,b,.106,.207,granate)
        for(const k of lados)box(x+k*b*.5,3.519,.068,.057,4.43,.114,granate)
        ring(x,4.551,.027,0,0,.531,0x52252b,24)
        ring(x,4.538,.038,0,0,.484,0x7e403d,24)
        for(const k of [-1,0,1]){
          const h=k?2.303:2.524
          box(x+k*.169,4.587,k?.108:.159,.164,h,.214,k?granate:0x7b3233)
        }
        if(porton){
          panel(x,1.539,.05,2.409,2.786,0x5d5041)
          for(const s of lados)quad([x+s*1.204,.158,.063],[x+s*luz*.5,.547,.076],[x+s*luz*.5,2.841,.076],[x+s*1.204,2.928,.063],0xd0c1ab)
          for(let j=0;j<3;j++)box(x,.194+j*.114,.288-j*.089,2.347,.129,.241,0x968b7c)
        }
      }
      const y=porton?1.671:1.558,h=porton?2.308:2.602,boca=porton?1.918:1.294
      if(!detalle)panel(x,y,.092,boca,h,0x773c35,'madera')
      else {
        frame(x,y,.133,boca,h,granate)
        for(const k of lados)for(const t of lados)
          frame(x+k*boca*.239,y+t*h*.235,.154,boca*.377,h*.387,0x8b4640,.031,.046)
        box(x,y,.134,.053,h,.061,0x5a3029)
      }
    }else {
      if(!detalle){
        for(const y of [3.204,4.924,5.489])box(x,y,.07,eje*.868,.081,.179,granate)
        for(const s of lados)quad([x+.108*s,3.168,.086],[x+.294*s,4.528,.086],[x,4.528,.086],[x,3.168,.086],0x6c3232)
        box(x,3.861,.124,.285,1.567,.164,0x83423c)
      }
      ventana(g,detalle,x,2.097,1.979,1.593,granate,'visillo',.048,4)
      if(detalle){
        for(let j=0;j<7;j++)box(x,1.382+j*.24,.172,1.961,.058,.058,granate)
        for(const s of lados)box(x+s*.366,2.097,.185,.054,1.563,.062,granate)
      }
    }
  }
}

// Pictograma pintado en la pared izquierda de Emaús. Curvas de Bézier
// con grosor constante para la silueta que sujeta la flor.
function muralEmaus(g,x){
  const {line,panel,ring,quad}=g
  const tinta=0x323937
  panel(x,2.514,.042,2.574,3.103,0xe1ded1)
  let a=x+.104,b=2.494
  function curva(u,v,c,d,w,h){
    const x0=a,y0=b
    for(let j=1;j<=12;j++){
      const t=j/12,r=1-t
      const X=r**3*x0+3*t*r*(r*(x+u)+t*(x+c))+t**3*(x+w)
      const Y=r**3*y0+3*t*r*(r*v+t*d)+t**3*h
      line(a,b,X,Y,.057,.023,tinta)
      a=X
      b=Y
    }
  }
  curva(-.268,2.818,-.736,2.437,-.788,1.972)
  curva(-.926,.901,.84,1.044,.864,1.994)
  curva(.879,2.247,.667,2.618,.554,2.933)
  for(let i=0;i<3;i++){
    const t=-.23*i
    curva(.48+t,3.128,.289+t,3.024,.369+t,2.839)
    line(a,b,x+.468+t,2.556,.055,.022,tinta)
    a=x+.324+t
    b=3.041
  }
  curva(-.08,3.283,-.206,3.049,.078,2.429)
  curva(-.442,1.701,-.562,2.976,.039,2.621)
  line(x+.462,1.196,x-.56,3.475,.06,.019,0x426541)
  for(const s of lados){
    const X=x-.465+s*.304,Y=3.057+s*.076
    quad([x-.46,3.133,.064],[X-.045*s,Y+.119,.064],[X+.142*s,Y+.185*s,.064],[X+.057*s,Y-.146,.064],0x4e8b47)
  }
  for(let i=0;i<6;i++){
    const t=i*Math.PI/3
    ring(x-.579+.192*Math.cos(t),3.485+.205*Math.sin(t),.066,0,0,.104,rojo)
  }
  ring(x-.579,3.485,.069,0,0,.075,0xf7c831)
}

function emaus(g,detalle){
  const {W,H,box,band,panel,label,ring,quad}=g
  if(!detalle){
    zocalo(g,2.336,0xbdb9ae)
    band(H-.066,.132,.174,0x807565)
    box(W*.461,H+1.013,-4.794,W*.832,2.031,4.417,0xe1dece)
    box(W*.449,H+2.038,-4.672,W*.884,.112,4.625,0x70695b)
  }
  const x=W*.478
  vano(g,detalle,x,3.12,2.693,0x686862,'cochera',0x778387)
  vano(g,detalle,W*.855,1.315,2.68,nogal,'madera',0xf6d5af)
  if(detalle){
    for(const s of lados)box(x+s*.109,1.37,.15,.053,.23,.114,0x463d34)
    box(x,3.596,.084,1.18,.811,.149,0x623835)
    panel(x,3.596,.167,1.098,.737,cal)
    label('EMAUS',x,3.711,.176,.958,.304,rojo)
    label('GEO',x,3.394,.177,.568,.177,0xaa7d2d)
    muralEmaus(g,W*.174)
    const a=W*.708
    ring(a,3.723,.032,0,0,.348,0x70914a,20)
    ring(a,3.725,.036,0,0,.311,0xe5b845,20)
    for(const s of lados){
      const X=a+s*.135
      quad([X-.125,3.64,.038],[X+.121,3.64,.038],[X,3.951,.038],[X,3.951,.038],0x468953)
      panel(X,3.595,.041,.044,.153,0x468953)
    }
    garabato(g,W*.688,W*.741,1.599,0x474342,.072)
  }
  for(const a of [.161,.474,.73])ventana(g,detalle,W*a,5.155,1.781,.944,nogal,'verde',-2.539)
}

function adobeTallado(g,detalle){
  const {W,band,box}=g
  if(!detalle){
    zocalo(g,.992,0x998767)
    band(1.115,.091,.082,0xa09073)
    band(2.974,.09,.096,0xa79175)
    for (const s of lados)box(W/2+s*(W/2-.132),2.206,.056,.237,4.113,.117,0xb19d7d)
  }else {
    garabato(g,.418,2.437,1.537,0xb34d35)
    garabato(g,1.934,W*.596,1.443,0x5c554a)
    garabato(g,W*.644,W-.147,.783,0xb1a48f)
  }
  vano(g,detalle,.849*W,1.136,2.707,nogal,'madera',0x995445)
}

export const villarroelOeste={obra490,disfraces,casaInclinada,circulosVillarroel,emaus,adobeTallado}
