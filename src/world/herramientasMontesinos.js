import { rotonda } from './esquinaCircular'
import { ventana } from './carpinteria'
import { cal, hierro, lados, zocalo, vano } from './potosiNorteCasas'
import { colgante, cajaLuz } from './potosiCasas'

const crema=0xe3d3ae, cafe=0x704439, ocre=0xa68165, vino=0x94473e
const azul=0x27688c, negro=0x302832, verde=0x287454, grisTubo=0x867f77

function mezcladora(g,x,d,tono){
  const {box,quad}=g
  const y=1.325
  const p=(i,r,z)=>[x+Math.cos(i*Math.PI/8)*r,y+Math.sin(i*Math.PI/8)*r,d+z]
  const perfil=[[-.316,.297],[-.136,.548],[.193,.491],[.314,.331],[.361,.339]]
  for(let i=0;i<16;i++){
    for(let k=1;k<perfil.length;k++){
      const [z1,r1]=perfil[k-1],[z2,r2]=perfil[k]
      quad(p(i,r1,z1),p(i+1,r1,z1),p(i+1,r2,z2),p(i,r2,z2),k===2?0xcb5721:tono)
    }
    quad(p(i,.331,.357),p(i+1,.331,.357),p(i+1,.331,.213),p(i,.331,.213),0x7b4632)
  }
  g.ring(x,y,d+.21,0,0,.337,0x594237,16)
  g.ring(x,y,d+.369,.319,.319,.039,tono,16)
  box(x,.673,d,1.293,.129,.192,tono)
  for(const s of lados){
    box(x+s*.521,.575,d,.079,.754,.099,tono)
    g.ring(x+s*.444,.366,d+.028,.081,.081,.142,hierro)
    g.line(x+s*.499,.558,x+s*.219,1.016,d+.167,.047,tono)
    box(x+s*.58,1.228,d,.059,.754,.077,tono)
  }
  g.ring(x-.606,1.387,d+.094,.324,.324,.037,tono,16)
}

// La propaganda sigue el vidrio curvo con tres paños. El aviso de
// herramientas cuelga de la cuerda del arco por encima de la entrada.
function anuncios(g,punto){
  for(const [a,b] of [[0,4],[4,8],[8,12]]){
    const f=g.plano(...punto(a,.384),...punto(b,.384)),u=f.W/2
    f.box(u,3.937,.091,f.W,.987,.144,crema)
    f.panel(u,4.008,.176,f.W-.047,.766,0x538a9f,'espejo')
    for(const s of lados){
      const x=u+s*u*.485
      const soldador=x+.243*s
      f.quad([soldador-.276,3.662,.183],[soldador+.259,3.752,.183],[soldador+.151,4.049,.183],[soldador-.179,4.074,.183],0x355164)
      f.ring(soldador,4.191,.186,.025,0,.157,0x355164)
      f.panel(soldador-s*.041,4.202,.187,.214,.079,0x1a2b3a)
      f.line(x,3.948,soldador,4.059,.188,.072,0xa9b2ad)
      for(let i=0;i<9;i++){
        const t=i*Math.PI/4.5,salpicadura=.124+.23*g.r()
        f.line(x,3.96,x+salpicadura*Math.cos(t),3.96+salpicadura*Math.sin(t),.191,.022,i%2?0x8da5b4:cal)
      }
      f.label('LINCOLN',x,3.549,.185,.67,.092,azul)
    }
  }
  const f=g.plano(...punto(2,1.108),...punto(10,1.108)),x=f.W/2
  f.box(x,2.883,.017,f.W,.781,.124,cal)
  f.label('HERRAMIENTAS SUPER INDUSTRIALES',x,3.17,.096,.714*f.W,.091,hierro)
  f.ring(x,2.802,.093,.289,0,.272,negro,24)
  f.label('neo',x,2.906,.108,.826,.206,0xb2769a)
  f.label('NEXT',x,2.686,.109,.541,.096,cal)
  for(const s of lados){
    const u=x*(1+s*.641)
    f.ring(u,2.851,.104,.177,.161,.054,hierro)
    f.line(u,2.854,u+s*.198,3.053,.107,.216,0x768386)
    f.line(u,2.869,u-s*.318,3.025,.108,.086,negro)
  }
}

function giroFerreteria(g,detalle){
  const {W,H,box}=g
  const {paño,pasos,punto,losa}=rotonda(g)
  const retiro=1.02
  if(!detalle){
    losa(3.192,.198,.482,crema)
    losa(4.529,.115,.453,vino)
    losa(7.384,.132,.417,vino)
    for(let i=0;i<pasos;i++){
      const a=paño(i)
      if(i<=1||i>=10)a.panel(a.W/2,1.651,.011,a.W+.003,3.297,crema)
      const b=paño(i,.326)
      b.panel(b.W/2,3.98,.009,b.W+.003,1.292,crema)
      b.panel(b.W/2,6.831,.009,b.W+.003,1.234,crema)
      const c=paño(i,-retiro)
      c.band(H-.03,.128,.118,vino)
      const [x,d]=punto(i,-retiro),[u,v]=punto(i+1,-retiro)
      g.quad([W/2,H,-2.587],[x,H,d],[u,H,v],[W/2,H,-2.587],0xb29379)
      c.panel(c.W/2,(H+8.785)/2,.006,c.W+.003,H-8.785,cal)
      c.panel(c.W/2,7.535,.006,c.W+.003,.23,cal)
    }
    // Remates laterales de la torrecilla, que queda detrás de la cornisa.
    for(const i of [0,pasos]){
      const [a,d]=punto(i,-retiro)
      const b=i?W:0
      const t=g.plano(a,d,b,-2.587)
      t.panel(t.W/2,(H+7.4)/2,0,t.W,H-7.4,cal)
      g.quad([a,H,d],[b,H,-2.587],[W/2,H,-2.587],[W/2,H,-2.587],0xb29379)
    }
  }
  for(const [a,b] of [[0,4],[4,8],[8,12]]){
    const f=g.plano(...punto(a,.387),...punto(b,.387))
    if(!detalle)f.panel(f.W/2,5.439,.029,f.W+.012,1.711,crema)
    ventana(f,detalle,f.W/2,5.436,f.W-.322,1.521,cafe,'oficina',.047,4)
    const c=g.plano(...punto(a,-retiro+.08),...punto(b,-retiro+.08))
    if(!detalle)c.panel(c.W/2,8.218,.02,c.W+.021,1.282,cal)
    ventana(c,detalle,c.W/2,8.216,c.W-.381,1.176,cafe,'visillo',.035,3)
  }
  const entrada=g.plano(...punto(2,.082),...punto(10,.082))
  if(!detalle){
    entrada.panel(entrada.W/2,1.548,-.02,entrada.W,2.854,0xca9774,'ferreteria')
    for(const i of [1,11]){
      const [x,d]=punto(i)
      box(x,1.691,d,.296,3.255,.296,ocre)
    }
    return
  }
  anuncios(g,punto)
  for(const s of lados){
    const a=entrada.W*(.5+s*.414)
    entrada.grille(a,1.488,.21,entrada.W*.136,2.464,.113,cafe)
    entrada.box(a,1.468,.198,.049,2.597,.059,cafe)
  }
  mezcladora(g,W*.263,punto(4,.491)[1],0xf18133)
  mezcladora(g,W*.702,punto(8,.43)[1],0xd6bd75)
}

function herramientasMontesinos(g,detalle){
  const {W,H,p,box,panel}=g
  if(p.ochava)return giroFerreteria(g,detalle)
  const lateral=p.calle==='MONTESINOS'
  if(!detalle){
    zocalo(g,.792,ocre,'cemento')
    box(W/2,(3.22+H)/2,.166,W,H-3.22,.333,crema)
    g.band(7.412,.134,.473,vino)
    if(!lateral)g.band(H-.059,.122,.528,vino)
  }
  if(lateral){
    for(const f of [.212,.677]){
      const x=f*W
      vano(g,detalle,x,W*.34,2.734,cafe,'cortinaMetal',0xa46f56,.13)
      ventana(g,detalle,x,5.441,W*.359,1.574,cafe,'visillo',.362,3)
    }
    if(detalle){
      box(.463*W,3.426,.377,.885*W,1.067,.164,0xb4a996)
      panel(W*.298,3.428,.472,W*.553,.999,azul)
      g.label('SKIL',.128*W,3.468,.49,1.196,.241,cal)
      g.label('Comercial',.371*W,3.569,.49,1.474,.168,cal)
      g.label('San Miguel',.371*W,3.287,.49,1.559,.187,cal)
    }
    return
  }
  // El escaparate de la imprenta comparte el paño con las herramientas.
  for(const [f,m,b] of [[.13,'ferreteria',.158],[.391,'libros',.307]]){
    const a=f*W
    if(!detalle){
      box(a,1.764,.037,W*b+.081,2.653,.063,ocre)
      panel(a,1.816,.088,W*b,1.874,cal,m)
      panel(a,2.791,.109,W*b,.531,0x975945,'cortinaMetal')
    }else{
      g.frame(a,1.818,.188,W*b,1.927,grisTubo,.061,.079)
      for(const s of lados)box(a+s*W*b*.154,1.804,.139,.046,1.867,.042,grisTubo)
    }
  }
  if(detalle){
    panel(W*.271,1.521,.211,.469,1.248,cal)
    g.label('IMPRENTA',W*.389,1.925,.222,W*.294,.239,0xa82e32)
    cajaLuz(g,W*.474,.566)
    colgante(g,W*.197,3.711,.91,1.294,0xc26e61,(f,x,y,d)=>{
      f.label('GLADIATOR',x,y+.39,d,.839,.119,negro)
      f.line(x-.217,y-.351,x+.052,y+.092,d,.118,negro)
      f.panel(x,y+.123,d,.671,.201,hierro)
    },.409)
  }
  vano(g,detalle,.645*W,.122*W,2.936,cafe,'cristal',0x9a7e62)
  vano(g,detalle,.85*W,.214*W,2.897,cal,'cortinaMetal',cal)
  for(const f of [.238,.727]){
    ventana(g,detalle,f*W,5.312,W*.337,1.504,cafe,'oficina',.384,3)
    ventana(g,detalle,f*W,8.402,W*.349,1.424,cafe,'visillo',.382,4)
  }
  if(detalle){
    for(const f of [.011,.211,.571,.722])box(W*f,2.011,.151,.139,3.742,.278,ocre)
    box(.241,5.364,.427,.079,3.942,.068,grisTubo)
  }
}

function puertasVerdes(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    box(W/2,(H+3.395)/2,.24,W,H-3.395,.491,cal)
    g.band(H-.069,.149,.718,vino)
    box(W*.5,5.426,.52,W*.922,2.612,.203,crema)
    g.band(4.327,.103,.684,cafe)
    g.band(6.617,.112,.708,cafe)
    box(W*.501,5.538,.57,.154,2.227,.235,cafe)
  }
  for(const [x,b,t] of [[W*.227,.389*W,true],[W*.752,.377*W,false]]){
    ventana(g,detalle,x,5.481,b,1.426,cafe,'cortina',.656,4)
    if(!detalle){
      box(x,1.764,.036,b,3.188,.171,verde)
      box(x,3.399,.072,b+.186,.113,.217,0x497662)
    }else{
      box(x,1.764,.142,.045,3.114,.037,0x215544)
      if(t)for(let j=0;j<6;j++)g.frame(x+(j%2-.5)*b*.483,.717+Math.floor(j/2)*1.041,.169,b*.411,.851,0x358762,.059,.042)
      else for(let j=0;j<25;j++)panel(x,3.234-.121*j,.132,b,.025,0x174739)
    }
  }
}

export const ferreteriasMontesinos={herramientasMontesinos,puertasVerdes}
