import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { sillares } from './aldanaPiedra'
import { puertaVieja } from './octubreNortePiezas'

const verde=0x24503e, pino=0x305844, cobre=0x7c6952, sillar=0xb8a287
const carmin=0x9d2825, azul=0x276098, marfil=0xe0d2b5, hierroAzul=0x29445d
const tonos=[0xa69777,0xa2957e,0x9b886d,0xb4a68a], junta=0xded2b7

// El zócalo de piedra, el revoque granulado y las ventanas de banderola
// recorren tres frentes. Cambia la modulación en cada uno de ellos.
function cuerpo(g,detalle){
  const {W,H,p,panel,band,box}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0xb7ab93,'estuco',1.932,2.151)
    zocalo(g,1.182,junta,'cemento',.022)
    band(1.322,.056,.059,junta)
    band(4.965,.059,.051,0x9b8a71)
    band(H-.169,.147,.181,sillar)
    band(H-.458,.084,.105,cobre)
    if(p.ochava){
      band(H-.039,.101,1.051,sillar)
      band(H-.197,.101,.727,cobre)
    }
  }else{
    sillares(g,0,W,.122,1.176,tonos,.031,.41)
    for(const f of p.ochava?[.116,.872]:p.calle==='CARO'?[.326,.509,.913]:[.473,.78]){
      const x=f*W
      box(x,H/2,.118,.081,H-.285,.104,verde)
      for(const y of [1.399,4.884,7.071])box(x,y,.162,.113,.076,.069,0x795e49)
    }
    if(p.ochava)for(const f of [.154,.911])g.line(W*f,H-.812,W*f,H-.08,.702,.061,hierro)
  }
  const ejes=p.ochava?[[.5,2.611]]:p.calle==='CARO'?
    [[.054,1.772],[.196,1.92],[.319,1.342],[.448,1.582],[.559,1.035],[.714,1.946],[.849,1.935],[.956,1.061]]:
    [[.058,1.468],[.215,2.342],[.387,1.942],[.554,1.414],[.757,2.039],[.925,2.471]]
  for(const [f,b] of ejes){
    const t=f*W
    ventana(g,detalle,t,6.525,b,1.82,marfil,'oficina',.038,Math.ceil(b/.647))
    if(detalle)for(let i=0;i<4;i++)panel(t,5.902+i*.427,.128,b,.033,sillar)
  }
}

function enrejado(g,detalle,x,b){
  ventana(g,detalle,x,2.465,b,2.215,marfil,'visillo',.076,Math.round(b/.442))
  if(detalle){
    rejas(g,x,2.475,.24,b,2.176,verde)
    for(let j=0;j<5;j++)g.panel(x,1.615+j*.438,.254,b,.041,pino)
  }
}

function portonVerde(g,detalle,x,b){
  vano(g,detalle,x,b,3.611,marfil,'porton',0xa3cfb2,.112)
  if(!detalle){
    g.panel(x,1.721,.132,b-.071,3.022,0x426451,'cemento')
    return
  }
  const n=Math.round(b/.652)
  for(let i=0;i<n;i++){
    const a=x+b*((i+.5)/n-.5)
    for(const y of [.684,1.563,2.537])g.frame(a,y,.186,b/n-.169,.721,verde,.054,.037)
    g.panel(a,3.437,.193,b/n-.114,.434,0x686960,'cristal')
  }
}

function ferreteriaMartinez(g,detalle){
  const {W,box,panel,label}=g
  const x=W/2
  cuerpo(g,detalle)
  if(!detalle){
    panel(x,2.046,.113,2.565,3.731,0x3a3431,'ferreteria')
    g.frame(x,2.046,.19,2.676,3.748,junta,.172,.211)
    box(x,4.041,.167,3.162,.181,.363,sillar)
    box(x,4.796,.122,2.013,1.064,.173,0x802b28)
    for(const s of lados)panel(x+s*.999,1.962,.216,.496,3.528,pino,'porton')
    box(x,.177,.113,2.899,.097,.333,0x786a5c)
    return
  }
  panel(x,4.955,.214,1.964,.562,cal)
  label('FERRETERÍA',x,4.957,.229,1.867,.354,carmin)
  label('MARTÍNEZ',x,4.518,.234,1.653,.324,cal)
  label('FERRETERÍA MARTÍNEZ',x,4.041,.358,2.894,.162,cobre)
  panel(x,3.336,.225,1.692,.772,0xab3531)
  label('Onduline',x,3.319,.236,1.015,.214,cal)
  for(let i=0;i<9;i++)panel(x+(i-4)*.174,3.529,.23,.045,.261,0xaa4e40)
  for(const s of lados){
    const a=x+s*1.463
    for(let i=0;i<19;i++){
      const y=.384+i*.176
      panel(a+.015*g.r(),y,.212,.137,.107+g.r()*.05,i%2?0xc5b094:0xa79b82)
    }
    g.box(x-.218+s*.21,1.544,.367,.058,2.624,.055,cal,.124)
  }
  for(let i=0;i<9;i++){
    const y=.299+i*.295
    box(x-.218,y,.511-(y-.299)*.125,.458,.052,.055,0xc3bdb0)
  }
  for(let j=0;j<3;j++){
    const y=.399+j*.194
    box(x-.276,y,.601,.502,.038,.323,0xb56727)
  }
  for(const s of lados)box(x-.276+s*.238,.48,.608,.032,.59,.293,0xaa4e21)
}

function plastifortePagador(g,detalle){
  const {W,panel,box,label}=g
  const a=W*.247
  cuerpo(g,detalle)
  enrejado(g,detalle,.068*W,1.738)
  enrejado(g,detalle,.723*W,1.859)
  for(const f of [.389,.56]){
    const t=f*W
    portonVerde(g,detalle,t,1.406)
  }
  puertaVieja(g,detalle,W*.912,2.967,3.519,verde,.112,4)
  if(!detalle){
    box(W*.389,3.958,.298,1.906,.104,.621,sillar)
    box(a,4.465,.093,4.131,.816,.175,azul)
    panel(a,1.906,.115,3.718,3.51,0x7e7979,'ferreteria')
    g.frame(a,1.929,.22,3.819,3.578,0xbaaf98,.136)
    box(a,.155,.131,3.788,.149,.42,0x373435)
    return
  }
  label('PLASTIFORTE',a-.154,4.478,.205,3.513,.325,cal)
  for(const [i,c] of [cal,0x75a956].entries())g.line(a+1.199,4.125+i*.07,a+2.047,4.56+i*.139,.217,.057,c)
  for(const s of lados){
    const t=a+s*1.548
    g.grille(t,1.72,.244,.434,3.138,.131,azul)
    for(let k=-2;k<=2;k++)panel(t+k*.113,1.677,.251,.068,3.051,azul)
  }
  for(let i=0;i<10;i++)panel(a+(i-4.5)*.376,3.472,.191,.346,.427,0x949999,'cristal')
  for(let j=0;j<14;j++)g.line(a-1.822+j*.262,.097,a-1.726+j*.262,.224,.344,.091,0xeeb940)
  panel(W*.912,3.432,.259,2.796,.332,0x3e3426)
  for(let j=0;j<12;j++)g.ring(W*.912+.223*(j-5.5),3.443,.262,.087,.128,.023,sillar,8)
}

function rotuloRios(g,x,y,d,b,h){
  g.label('MUEBLES',x,y+.149*h,d,b*.836,h*.411,carmin)
  g.label('Ríos',x+.061*b,y-.217*h,d,b*.442,h*.318,hierroAzul)
}

function mueblesRios(g,detalle){
  const {W,panel,box}=g
  cuerpo(g,detalle)
  const centro=.586*W
  for(const [f,b] of [[.317,1.035],[.809,1.949],[.948,1.643]])enrejado(g,detalle,W*f,b)
  for(const [f,b] of [[.077,2.954],[.219,2.858],[.428,1.522],[.694,1.677]]){
    const t=f*W
    portonVerde(g,detalle,t,b)
    if(detalle){
      for(let i=-2;i<=2;i++)panel(t+i*b*.188,3.391,.157,.047,.586,verde)
      if(f===.694)g.grille(t,1.496,.279,b,2.671,.211,hierro)
    }
  }
  if(!detalle){
    box(W*.428,3.942,.228,2.111,.136,.474,sillar)
    box(centro,3.497,.215,2.12,1.221,.397,cal)
    panel(centro,1.648,.136,1.583,2.946,0x71573e,'madera')
    panel(centro,1.564,.151,1.248,2.85,0x2b2522)
    return
  }
  rotuloRios(g,centro,3.527,.427,1.564,.955)
  const x=W*.519,y=4.462
  box(x,y+.688,1.092,.042,.038,2.18,hierro)
  for(const s of lados){
    const f=s>0?g.plano(x,2.132,x,.132):g.plano(x,.132,x,2.132)
    const p=t=>[1+.979*Math.cos(t),y+.674*Math.sin(t),.066]
    for(let i=0;i<24;i++){
      const a=p(i*Math.PI/12),b=p((i+1)*Math.PI/12)
      f.quad([1,y,.066],a,b,[1,y,.066],cal)
      f.quad(a,b,[b[0],b[1],0],[a[0],a[1],0],hierroAzul)
    }
    f.ring(1,y,.072,.919,.608,.064,hierroAzul,24)
    rotuloRios(f,1,y,.081,1.573,1.219)
  }
  panel(centro-.611,1.697,.219,.311,1.707,0x8e7059,'afiches')
  for(const s of lados){
    const a=centro+.186*s
    box(a,.631,.173,.315,.071,.288,0x925438)
    for(const k of lados)box(a+k*.129,.672,.127,.033,.923,.045,0x795231)
    box(a,1.028,.119,.277,.067,.071,0x93542c)
  }
}

export const frentesMartinez={ferreteriaMartinez,plastifortePagador,mueblesRios}
