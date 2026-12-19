import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'
import { cajaLuz, colgante, letrasVerticales, localHundido } from './potosiCasas'

const rojo=0xa63c37, azul=0x2b5177, verde=0x527b40
const cedro=0x783e32, arena=0xc1ac89, crema=0xe5d8b9

function letreroMavi(g,x,b,largo){
  const {panel,label,line,ring}=g
  panel(x,2.311,.097,b,2.662,0xefe5d1,'estuco')
  for(const [y,t,c] of [[3.443,'INSTITUTO',rojo],[3.223,'COMERCIAL',rojo],[2.947,'MAVI',azul]])label(t,x,y,.119,b*.862,.188,c)
  line(x-b*.461,1.033,x-b*.461,3.536,.122,.029,rojo)
  line(x-b*.461,1.046,x+b*.467,1.046,.127,.032,rojo)
  const r=Math.min(.384,b*.342),y=2.386
  ring(x,y,.133,r,r,.048,azul,24)
  for(let j=0;j<14;j++){
    const p=i=>[x+r*Math.cos(Math.PI*i/14),y-r*Math.sin(Math.PI*i/14)]
    line(...p(j),...p(j+1),.138,.055,verde)
  }
  g.quad([x-r*.575,y-.083,.143],[x-.089,y-.037,.143],[x+.158,y+.237,.143],[x+.069,y-.086,.143],azul)
  line(x-.193,y-.062,x+.058,y-.138,.146,.071,verde)
  line(x+.042,y-.139,x+.189,y-.072,.146,.067,verde)
  const texto=largo?['OFERTA CARRERAS','TÉCNICO SUPERIOR','TÉCNICO MEDIO','NIVEL AUXILIAR']:['CURSOS','POTOSÍ','ORURO']
  for(const [i,t] of texto.entries())label(t,x,1.781-.172*i,.131,b*.894,.116,i%2?rojo:azul)
  if(!largo){
    panel(x+.124,2.384,.172,b*.597,1.871,cal)
    for(let i=0;i<7;i++)panel(x+.061,3.074-i*.2,.183,b*(.379+.107*g.r()),.139,[0x909f39,0xc15d8a,0x4f8c73,0xd6a438,azul,rojo,0x5e8ed8][i])
  }
}

function gabinetesMirador(g,detalle,x,b){
  const {box,panel}=g,c=0x7c4134
  if(!detalle){
    box(x,6.405,.551,b,3.493,1.186,c)
    box(x,4.592,.493,b+.227,.184,1.241,0xb39879)
    box(x,4.438,.508,b+.104,.153,1.176,arena)
    box(x,8.209,.534,b+.187,.163,1.275,0x603324)
    for(const s of lados){
      box(x+s*(b*.5-.139),4.222,.426,.349,.277,.969,0xb39e81)
      box(x+s*(b*.5-.139),4.092,.316,.234,.153,.706,arena)
    }
  }
  // Las dos paredes laterales de la caja de madera tienen sus propios vidrios.
  const paños=[g.plano(x-b/2,1.165,x+b/2,1.165),g.plano(x+b/2,1.165,x+b/2,0),g.plano(x-b/2,0,x-b/2,1.165)]
  for(const [i,f] of paños.entries()){
    const n=i?2:4,w=f.W/n
    for(let j=0;j<n;j++){
      const u=w*(j+.5)
      if(!detalle){
        f.panel(u,6.397,.028,w-.076,2.307,0xbeb1a7,'cristal')
      }else{
        f.box(u,6.407,.091,.035,2.311,.057,c)
        f.box(u-w*.491,6.407,.065,.063,2.374,.121,c)
        for(const y of [4.942,7.883])f.frame(u,y,.118,w-.144,.413,0x623024,.031,.056)
      }
    }
    if(detalle)for(const y of [5.203,5.557,5.897,6.243,6.589,6.945,7.517])f.box(f.W/2,y,.07,f.W,.048,.078,c)
  }
  if(detalle){
    g.ring(x,4.167,.152,.224,.124,.047,0xb3a28a)
    for(const s of lados)for(let i=0;i<5;i++)g.ring(x+s*(.241+.064*i),4.135+.035*i,.145,.036,.041,.017,0xc4af93)
    panel(x,5.107,1.237,b,.053,0x592f27)
  }
}

function audicion(g,x,y,d){
  const {W,panel,label}=g
  label('Audiocien',x,y+.089,d,W*.824,.172,cal)
  label('CENTRO AUDITIVO',x,y-.134,d,W*.734,.068,0xdef1cb)
  for(let i=0;i<6;i++)panel(x,y-.215-i*.023,d,W*(.431+g.r()*.371),.009,0x9eb8a0)
}

function institutoMavi(g,detalle){
  const {W,H,box,band,panel,label,line}=g
  const ejes=[.139,.339,.547,.731,.915],x=W*ejes[1]
  if(!detalle){
    zocalo(g,.891,0x91816a)
    panel(W/2,2.404,.017,W,2.897,0xb2a18e,'estuco')
    band(3.759,.123,.141,0xb8a183)
    band(H-.665,.119,.164,crema)
    band(H-.244,.218,.426,0xdbc79e)
    band(H-.069,.135,.531,0xe9d6af)
    band(H+.215,.438,.187,0xd9c29d)
    band(H+.451,.079,.293,crema)
    for(const s of lados){
      line(x,H+.756,x+s*1.943,H+.252,.466,.131,crema)
      line(x,H+.591,x+s*1.866,H+.143,.423,.058,0xa68762)
    }
    for(let i=0;i<8;i++)panel(W/2,3.934+i*.461,.029,W,.023,0xb6a78f)
  }
  gabinetesMirador(g,detalle,x,2.616)
  for(const i of [0,2,3,4]){
    const u=ejes[i]*W
    ventana(g,detalle,u,6.281,1.251,2.029,cedro,'visillo',.062,3)
    if(!detalle){
      box(u,4.357,.138,1.572,.151,.322,arena)
      box(u,4.472,.195,1.758,.089,.428,crema)
      for(const s of lados)box(u+s*.576,4.166,.138,.196,.243,.235,0xb39e81)
    }else{
      for(const v of [5.602,5.972,6.287,6.638,6.935])panel(u,v,.148,1.231,.049,cedro)
      for(const s of lados)for(let j=0;j<6;j++)box(u+s*.728,5.345+.365*j,.055,.096,.354,.122,0xcdbd9d)
    }
  }
  vano(g,detalle,W*.139,1.172,3.254,0x583931,'madera',0x96624d)
  localHundido(g,detalle,x,1.519,3.108,'optica',0x7c5f4c)
  vano(g,detalle,W*.547,1.121,3.296,0x69453b,'madera',0xba6652)
  vano(g,detalle,W*.731,1.562,3.13,0x765b47,'cortinaMetal',0xcdc6b7)
  vano(g,detalle,W*.915,1.438,3.131,0x746251,'cortinaMetal',0xc6963f)
  if(!detalle){
    panel(x,2.923,.281,1.54,.986,0x457693,'cortinaMetal')
    panel(W*.455,2.303,.079,1.264,2.439,0xb9644d,'estuco')
    return
  }
  for(let i=.129;i<W;i+=.309){
    box(i,H-.379,.198,.124,.181,.339,0xd0b897)
    box(i,H-.481,.135,.11,.091,.191,0xcfbd96)
    for(const s of lados)panel(i+s*.068,H-.84,.071,.025,.269,0xbbab92)
  }
  letreroMavi(g,.048*W,1.223,true)
  letreroMavi(g,.232*W,1.104,false)
  g.grille(W*.139,1.796,.204,1.187,2.97,.245,hierro)
  g.grille(W*.915,1.571,.211,1.415,2.859,.219,0x65564a)
  label('Audiocien',W*.455,1.974,.089,1.172,.213,azul)
  label('CENTRO AUDITIVO',W*.455,1.676,.095,1.113,.094,cal)
  label('POTOSÍ',W*.455,1.436,.094,.678,.134,cal)
  letrasVerticales(g,'AUDIOLOGÍA',x-.837,1.976,.306,2.147,.145,rojo)
  let a=W*.455,y=2.775
  for(let j=1;j<=31;j++){
    const t=.475*j,r=.017*j,v=W*.455+r*Math.cos(t),w=2.795+r*Math.sin(t)
    line(a,y,v,w,.148,.067,azul)
    a=v
    y=w
  }
  colgante(g,x+.507,3.634,1.511,.779,0x356749,audicion,.481)
  colgante(g,.816*W,3.669,.741,1.984,0x413e33,(f,u,v,d)=>{
    letrasVerticales(f,'SASTRERÍA',u-.228,v,d,1.787,.115,cal)
    for(let i=0;i<7;i++)f.panel(u+.094,v+.731-.225*i,d,.331,.06,i%2?rojo:crema)
  })
  letrasVerticales(g,'SASTRERÍA',W*.802,2.092,.213,2.057,.143,rojo)
  cajaLuz(g,W*.608,1.762,.063)
  for(let j=0;j<11;j++)desconchon(g,W*(.023+.031*(j%3)),5.236+j*.178,.429,.186,.047,0xb8a68b)
}

export const casonaMavi={institutoMavi}
