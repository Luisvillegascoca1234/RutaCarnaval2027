import { ventana } from './carpinteria'
import { cal, hierro, nogal, lados, garabato, vano, zocalo } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'
import { pavés } from './potosiNorteAromaEste'

function sillaresAroma(g,detalle){
  const {W,H,panel,box}=g
  const a=.764*W,b=W-a,rosa=0x98574e,vino=0x723930
  if(!detalle){
    box(a/2,H/2,-3.465,a,H,6.943,0xf7f0e7)
    box(a/2,H-.062,-3.139,a+.021,.101,7.952,0xd6c6a8)
    box(a/2,H,.882,a+.085,.164,.174,vino)
    panel(a/2,.825,.033,a,1.488,vino)
    box(a+b/2,1.555,-2.593,b,3.166,5.196,0xdbc3a5)
    for(let i=0;i<4;i++)for(let j=0;j<24;j++){
      panel(a*(j+.5)/24,.283+i*.363,.047,a/24-.021,.332,(j+4*i)%3?0xcaada0:0xbe9b8c)
    }
    box(a+b/2,3.158,.179,b+.146,.116,.896,0x82353b,-.154)
    box(a+b/2,3.121,.617,b+.166,.174,.118,0x82353b)
    for(const x of [.221,a-.187])box(x,3.077,.071,.142,6.18,.113,0x794533)
  }
  for(const [i,u] of [.131,.381,.637,.866].entries()){
    const x=a*u,w=a*(i===1||i===2?.201:.129)
    ventana(g,detalle,x,4.931,w,1.412,vino,'visillo',.066,w>1.32?3:2)
    if(!detalle)g.frame(x,4.931,.158,w+.049,1.481,rosa,.059,.124)
    if(i===0){
      vano(g,detalle,x,w,2.736,vino,'madera',0xc68d8b,.069)
      if(detalle){
        panel(x,2.591,.115,w-.031,.354,0x313438)
        panel(x+.218,2.183,.129,.384,.208,0x314b68)
        g.label('359',x+.218,2.183,.139,.301,.116,cal)
      }
    }else if(i===3)pavés(g,detalle,x,2.199,w,1.319,.067)
    else{
      ventana(g,detalle,x,2.238,w,1.324,vino,'visillo',.069,3)
      if(detalle){
        for(let j=-4;j<=4;j++)box(x,2.229+j*.15,.223,w,.04,.054,rosa)
        for(const j of [-1,0,1])box(x+j*w*.277,2.246,.193,.042,1.393,.039,rosa)
      }
    }
  }
  const x=a+b*.5
  vano(g,detalle,x,b*.892,2.787,nogal,'madera',0xc49088)
  if(detalle){
    const q=x-.351
    panel(q,1.998,.151,.631,1.043,cal)
    g.label('E',q,2.112,.163,.31,.447,hierro)
    g.ring(q,2.116,.178,.243,.243,.056,0xb03527,16)
    g.line(q-.178,2.317,q+.178,1.939,.187,.057,0xb03527)
  }
}

// El remate se abre al cielo. Por debajo hay dos filas de ventanas
// en arco con tres radios y un travesaño a la altura del arranque.
function arcoRosado(g,detalle,x,y,b,d,cortina){
  const {line,panel,box}=g
  const r=b*.438,subida=.744
  if(!detalle){
    const fondo=cortina?0x4a6060:0x566e71
    g.arch(x,y,d+.119,r,subida,.087,0xe9d3c7,fondo,13,.123)
    panel(x,y-.58,d-.005,2*r,1.19,cortina?0xe3acb1:0xa3bcc0,cortina?'cortina':'espejo')
    box(x,y-1.203,d+.089,b,.131,.192,0x994650)
    return
  }
  for(const a of [-1,-.5,0,.5,1])box(x+a*r,y-.577,d+.036,.034,1.158,.041,hierro)
  for(const a of [-.794,0,.794])line(x,y,x+Math.sin(a)*r,y+Math.cos(a)*subida,d+.051,.043,hierro)
  line(x-r,y,x+r,y,d+.054,.044,hierro)
  g.arch(x,y,d+.081,r-.041,subida-.042,.043,hierro,null,15,.043)
}

function rosaAroma(g,detalle){
  const {W,H,box,panel}=g
  const b=.212*W,e=.973,rosa=0xc97e85,oro=0xb8995e
  if(!detalle){
    panel(W/2,1.751,.061,W,3.34,0xd2b8a6,'baldosa')
    panel(W*.274,1.751,.078,W*.488,3.041,0x643f37)
    panel(W/2,6.392,.039,W*.149,5.621,0xb04648)
    for(const a of [0,W-2*b]){
      box(a+b,(H+3.447)/2,e/2,b*2,H-3.447,e,0xae4f5b)
      for(let j=0;j<3;j++)box(a+b*j,(H+3.417)/2,e+.073,.147,H-3.417,.209,rosa)
      box(a+b,3.422,.484,b*2,.13,1.183,0xeee0d3)
      panel(a+b,(H+3.44)/2,e+.011,2*b-.168,H-3.44,0xf4e4dd,'estuco')
      for(let k=0;k<2;k++)g.arch(a+b*(k+.5),H,e+.167,b*.474,.679,.101,cal,null,16,.211)
    }
    for(const x of [b,2*b])g.round(x,.111,3.447,.526,.118,rosa,.118,12)
    box(W*.292,.195,.326,W*.554,.191,.846,0x77716b)
    box(W*.292,.366,.139,W*.554,.151,.431,0x888278)
    panel(W*.601,1.221,.194,.581,2.141,0xf2ddd0,'baldosa')
    panel(.078*W,.824,.128,.111*W,1.086,0x817771,'piedra')
  }
  for(const a of [0,W-2*b])for(let j=0;j<2;j++){
    const x=a+b*(j+.5)
    arcoRosado(g,detalle,x,5.771,b,e+.034,j===0||a>0)
    arcoRosado(g,detalle,x,8.786,b,e+.034,j===1)
  }
  for(const [f,b] of [[.318,.175],[.781,.334]]){
    vano(g,detalle,W*f,W*b,2.635,nogal,f<.5?'madera':'porton',f<.5?0xe9bd86:0xc18098,.085)
    pavés(g,detalle,W*f,3.099,W*b+.097,.426,.151)
  }
  if(detalle){
    for(const [x,w] of [[.122,.173],[.316,.188],[.503,.144],[.794,.338]]){
      const n=Math.ceil(W*w/.113)
      for(let j=0;j<=n;j++){
        const u=W*(x+w*(j/n-.5))
        box(u,1.53,.376,.032,2.672,.044,oro)
        if(j%3===1)g.ring(u,2.695,.406,0,0,.043,oro)
      }
      for(const h of [.324,1.627,2.524])box(W*x,h,.381,W*w,.033,.048,oro)
    }
    for(const y of [.637,1.56,2.498])g.grille(.316*W,y,.419,W*.187,.574,.201,0xdbbb79)
  }
}

// El balcón de cada lado gira casi 140 grados. Hay una faja de
// ladrillo sobre el dintel y otra bajo la ventana de paños planos.
function curva(g,detalle,x,width,y){
  const {quad}=g
  const p=t=>[x+Math.sin(t)*width*.535,.553+Math.cos(t)*1.277]
  const n=8
  for(let i=0;i<n;i++){
    const a=p(2.419*(i/n-.5)),b=p(2.419*((i+1)/n-.5))
    const u=g.plano(...a,...b),w=u.W
    if(!detalle){
      for(const t of [y+.451,y+2.65]){
        u.panel(w/2,t,.018,w,.857,0xe4bdac,'ladrillo')
        u.box(w/2,t-.497,-.043,w,.123,.164,0x947e6e)
      }
      u.panel(w/2,y+1.521,.028,w,1.34,0xe5cece,'espejo')
      for(const h of [y-.032,y+3.077]){
        quad([a[0],h,-.022],[b[0],h,-.022],[b[0],h,b[1]],[a[0],h,a[1]],0xe2d8be)
      }
    }else{
      u.box(0,y+1.484,.063,.042,1.299,.064,hierro)
      u.panel(w/2,y+1.84,.068,w,.038,hierro)
      g.box(a[0],y-.044,a[1]*.5,.106,.057,a[1],0x968573)
    }
  }
}

function curvosAroma(g,detalle){
  const {W,H,panel,box}=g
  const gris=0xa49789,verde=0x20605c
  if(!detalle){
    box(W/2,H/2,-7.74,W,H,9.488,0xb0654d)
    box(W/2,1.708,-1.51,W,3.379,3.039,gris)
    zocalo(g,3.353,0xb6bec4,'baldosa',.036)
    box(W/2,3.888,-1.541,W,1.103,3.12,0xc1bdb5)
    box(W/2,5.915,-1.495,W,.366,3.128,0xb9b5ae)
    for(let i=0;i<3;i++){
      const x=W*(.117+i*.231)
      box(x,5.06,-2.842,W*.221,1.381,.119,0x4d4236)
    }
    for(const u of [.019,.241,.467,.976]){
      box(W*u,5.021,-1.41,.368,1.627,3.003,0xc3beb5)
      box(W*u,10.671,-.127,.314,3.289,.291,gris)
    }
    box(W/2,7.621,-1.269,W,3.214,3.468,0x9c5941)
    panel(W/2,7.58,.481,W,3.118,0xe4b59f,'ladrillo')
    box(W*.5,H-.248,-1.563,W,.349,5.224,0xc3b5a5)
    panel(W/2,H-.103,1.068,W,.523,0xe0baa7,'ladrillo')
    box(W/2,9.552,-1.265,W,.914,3.217,0xb56546)
    panel(W/2,9.547,.362,W,.884,0xe3bbac,'ladrillo')
    const f=g.plano(.379*W,.622,.614*W,1.172)
    f.panel(f.W/2,7.669,.087,f.W,1.567,0xaabdca,'espejo')
    f.panel(f.W/2,6.515,.095,f.W,.846,0xe4bdad,'ladrillo')
    for(const a of [.101,W-.111])box(a,H/2,-1.532,.196,H,3.113,0x9d563d)
  }else{
    for(let j=0;j<21;j++)box((j+.5)*W/21,H-.433,-.727,.109,.083,3.416,gris)
    for(const y of [3.718,4.231])g.panel(W/2,y,.066,W,.019,0xddd5c7)
    for(let i=0;i<17;i++)panel(W*i/17,3.899,.063,.015,.991,0xe0ded7)
  }
  curva(g,detalle,W*.203,W*.354,6.259)
  curva(g,detalle,W*.796,W*.366,6.023)
  const x=W*.187,b=W*.291
  vano(g,detalle,x,b,2.832,hierro,'metal',0x62a8a3,.086)
  vano(g,detalle,.474*W,1.537,2.862,0xb58e67,'madera',0xf5cdad,.09)
  vano(g,detalle,.818*W,.259*W,2.557,0x827768,'metal',0xded9ce,.097)
  if(!detalle){
    panel(x,1.502,.142,b,2.353,verde)
    panel(.473*W,2.802,.148,1.524,.372,hierro)
    box(W*.616,1.534,.176,.364,3.094,.426,gris)
  }else{
    for(let i=0;i<=24;i++){
      const f=i/24,u=x+b*(f-.5)
      box(u,1.59,.181,.038,2.637,.047,0x34706d)
      if(!(i%2))for(const a of lados)g.ring(u,1.407+a*(.773-1.163*Math.abs(f-.5)),.216,0,0,.042,0xcbb078)
    }
    for(const a of lados)g.arch(x+a*.24*b,2.26,.206,b*.239,.351,.051,0x387575,null,9,.028)
  }
}

function cremaAroma(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.614,0xc4ae90,'cemento')
    g.band(H-.076,.156,.282,0xdfc08f)
    panel(W/2,H-.963,.031,W,.059,0xf2e1c6)
    for(let j=0;j<4;j++)panel(W*(j+.515)/4,H-.517,.029,.092,.871,0xeee0c6)
  }else{
    garabato(g,W*.234,W*.417,1.535,0x544941,.05)
    garabato(g,W*.322,W*.43,1.193,0x63534a,.05)
    box(W*.772,1.995,.112,.337,.394,.178,0xbaa27e)
  }
  vano(g,detalle,W*.138,1.051,2.642,nogal,'madera',0xe2a16b)
  vano(g,detalle,W*.912,.939,2.19,nogal,'madera',0xb69777)
  ventana(g,detalle,W*.57,2.031,1.558,1.178,0x957b6e,'visillo',.044,2)
  if(detalle)for(let j=-3;j<=3;j++)box(W*.57,2.031+.157*j,.166,1.577,.049,.044,0x72616b)
}

function dakoAroma(g,detalle){
  const {W,H,box,panel,label}=g
  const vino=0x8b4a4b,azul=0x284978,rojo=0xb84230
  if(!detalle){
    zocalo(g,.618,0xa88c7a,'cemento')
    g.band(H-1.287,.107,.193,0xac9a87)
    g.band(H-.051,.113,.182,0x998b73)
  }else{
    for(const [x,y,b,h] of [[.905,.344,1.196,1.835],[.633,.443,.841,2.86],[.755,3.01,.677,.268],[.278,.177,.89,.51]])
      desconchon(g,x*W,y,b,h,.036,0xb5ac9f)
    const x=.476*W
    panel(x,H-.687,.061,1.854,.947,0xeac576)
    panel(x+.238,H-.684,.079,1.337,.491,rojo)
    label('DAKO',x+.238,H-.551,.083,1.193,.217,cal)
    label('SERVICE',x+.236,H-.799,.092,1.114,.161,cal)
    label('SERVICIO TÉCNICO AUTORIZADO',x+.217,H-1.006,.089,1.382,.082,rojo)
    g.ring(x-.62,H-.433,.084,0,0,.096,0x704a3e)
    g.line(x-.607,H-.53,x-.613,H-.812,.082,.201,rojo)
    g.line(x-.611,H-.598,x-.418,H-.451,.083,.074,rojo)
    panel(x-.632,H-.911,.092,.255,.155,azul)
    // Dos caras del rótulo saliente, suspendido de la cornisa.
    const a=W*.371
    box(a,H-.917,1.046,.123,.877,1.632,azul)
    box(a,H-.268,.913,.055,.048,1.813,hierro)
    for(const d of [.306,1.825])box(a,H-.369,d,.038,.237,.045,hierro)
    for(const s of lados){
      const r=s<0?g.plano(a,.248,a,1.841):g.plano(a,1.841,a,.248)
      r.panel(.796,H-.799,.076,1.587,.617,0xe4e0cf)
      r.label('SERVICIO TÉCNICO',.793,H-.608,.084,1.303,.106,azul)
      r.ring(.399,H-.911,.084,0,0,.176,azul,14)
      r.label('Consul',.391,H-.88,.098,.596,.153,azul)
      r.label('Whirlpool',1.102,H-.893,.093,.681,.141,hierro)
      r.label('AUTORIZADO',.796,H-1.232,.089,1.119,.127,cal)
    }
  }
  for(const u of [.085,.513])vano(g,detalle,W*u,.965,2.637,vino,'madera',0xbf9396,.071)
  for(const [a,b,y,h] of [[.295,1.429,2.191,1.07],[.775,.816,1.934,1.598]]){
    const x=W*a
    ventana(g,detalle,x,y,b,h,vino,'verde',.089,2)
    if(detalle){
      for(let i=0;i<6;i++)box(x+b*(i/5-.5),y,.196,.026,h,.046,vino)
      if(a<.4){
        panel(x,y,.169,b*.855,h*.686,azul)
        label('SERVICIO',x,y+.094,.173,b*.791,.156,cal)
        label('TÉCNICO',x,y-.114,.174,b*.664,.141,cal)
      }
    }
  }
}

export const aromaSur={sillaresAroma,rosaAroma,curvosAroma,cremaAroma,dakoAroma}
