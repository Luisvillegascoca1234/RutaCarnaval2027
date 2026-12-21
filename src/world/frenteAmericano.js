import { ventana, balcon } from './carpinteria'
import { cal, lados, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { prohibido } from './rodriguezPiezas'

const ocre=0xac7244, nogal=0x68412d,marfil=0xe9dcc1,grana=0x99373c
const colores=[0xd52d28,0xe9bc27,0x267f45]

function liston(g,detalle,x,b,alto,c){
  const {box,panel}=g
  if(!detalle){
    box(x,alto/2+.118,.076,b,alto,.132,c)
    panel(x,alto+.019,.161,b-.123,.181,0x564033,'cristal')
    return
  }
  const n=Math.round(b/.752),paso=b/n
  for(let i=0;i<n;i++){
    const a=x+paso*(i-(n-1)*.5)
    box(a-paso/2,alto/2+.126,.198,.037,alto,.047,nogal)
    for(let j=0;j<4;j++){
      const h=(alto-.241)/4,y=.176+(j+.5)*h
      const w=paso/2-.072,t=h/2-.082
      const f=(u,v)=>[a+u*w,y+v*t,.172]
      const p=[a,y,.229]
      for(const s of lados){
        g.quad(f(-s,s),f(s,s),p,p,s>0?0xc58a55:c)
        g.quad(f(s,s),f(s,-s),p,p,s>0?c:0x986040)
      }
    }
  }
}

function balconFrenteAmericano(g,detalle){
  const {W,H,box,band,panel}=g
  const a=W*.157,b=W*.644
  if(!detalle){
    band(1.772,3.171,.038,cal)
    box(b,5.239,.319,W*.704,3.887,.673,0xeee6d8)
    band(3.448,.171,.797,0xe4dccc)
    band(H-.134,.212,.941,0x723728)
    zocalo(g,1.297,0xf7efe6,'azulejos',.048)
    for(let i=0;i<=14;i++)panel(i*W/14,.798,.054,.024,1.337,0xad704c)
    for(let j=0;j<4;j++)panel(W/2,.228+.406*j,.055,W,.026,0x986047)
  }else{
    for(const [x,h] of [[a-.663,5.972],[W*.031,4.729]]){
      box(x,h-.343,.862,.037,1.967,.036,nogal)
      g.flag(x,h,.926,.871,1.053,colores)
    }
    box(W-.055,5.145,.758,.105,4.101,.131,0x745140)
    g.line(W-.157,3.449,W-.482,3.124,.714,.112,0x725942)
  }
  puertaVieja(g,detalle,a,.991,2.611,nogal,.085)
  ventana(g,detalle,W*.429,2.149,1.641,1.547,nogal,'visillo',.103,4)
  liston(g,detalle,W*.798,W*.327,2.753,0x946133)
  balcon(g,detalle,a,3.499,W*.263,0xd6c5ad,true,.727)
  ventana(g,detalle,a,4.899,1.017,2.314,nogal,'cristal',.116)
  ventana(g,detalle,b,5.648,W*.626,1.956,nogal,'visillo',.693,9)
}

function franjaRojaPotosi(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    band(.381,.487,.028,0x454342)
    band(H-.081,.11,.187,grana)
    box(W*.707,(H+3.268)/2,.42,W*.586,H-3.268,.84,0xf4eee2)
    box(W*.417,(H+3.22)/2,.349,.184,H-2.87,1.398,grana)
    box(W*.47,(H+3.22)/2,.874,.414,H-2.918,.449,0xefe9dd)
    box(W*.733,3.367,.44,.483*W,.154,.944,0xb75344)
    for(const f of [.459,.489]){
      box(W*f,(H+3.928)/2,1.109,.052,H-3.656,.081,nogal)
    }
    for(let k=0;k<2;k++){
      const x=W*(k?.753:.21),b=W*(k?.356:.391)
      for(const y of [4.096,7.038,9.924])panel(x,y,k?.882:.065,b,.17,grana)
      for(const y of [3.486,6.562,9.537])panel(x,y,k?.878:.073,b*.839,.211,0xb78b63,'azulejos')
    }
  }
  for(const [x,d] of [[W*.218,.075],[W*.762,.884]]){
    for(const y of [5.264,8.266]){
      ventana(g,detalle,x,y,W*.319,1.385,ocre,'visillo',d,4)
      if(detalle){
        for(let i=0;i<5;i++)panel(x+W*(i-2)*.068,y,d+.112,.028,1.382,0x604539)
        box(x,y-.761,d+.101,W*.382,.117,.203,grana)
      }
    }
  }
  liston(g,detalle,W*.234,W*.414,2.899,0xb7773f)
  puertaVieja(g,detalle,W*.563,1.093,2.78,ocre,.084)
  if(!detalle){
    panel(W*.824,2.062,.064,W*.214,1.737,0xcf9157,'madera')
    for(const s of lados)box(W*.824+s*W*.124,1.956,.078,.18,2.686,.172,marfil)
  }else{
    prohibido(g,W*.371,2.495,.264)
    for(let j=0;j<4;j++)panel(W*.825,1.27+.514*j,.194,W*.238,.032,0x714934)
    panel(W*.78,.913,.154,.429,.466,0x695744,'malla')
    box(W*.031,4.449,.171,.086,8.586,.126,0x95654a)
  }
}

export const frenteAmericano={balconFrenteAmericano,franjaRojaPotosi}
