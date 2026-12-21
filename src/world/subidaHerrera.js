import { losasOchava } from './losasOchava'
import { cubiertaOchava } from './cubiertaOchava'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { garabato, vano, zocalo } from './potosiNorteCasas'

const ocre=0xb6784f, caliza=0xe0d5bf, azul=0x384e59, granito=0x9f8b75
const nogal=0x69412e, gris=0x888a85, acero=0x637778

function ventanaClara(g,detalle,x,y,b,h,forja){
  ventana(g,detalle,x,y,b,h,cal,'visillo',.049,Math.round(b/.584))
  if(!detalle)return
  g.panel(x,y+h*.294,.141,b,.064,cal)
  if(!forja)return
  rejas(g,x,y,.238,b+.127,h+.119,hierro)
  const n=Math.floor(b/.473)
  for(let j=0;j<n;j++)for(const s of lados)
    g.ring(x+b*((j+.5)/n-.5),y+s*h*.21,.243,.072,.103,.014,hierro,9)
}

// Dos machones de baldosa azul encuadran los ventanales de la ochava.
// La misma cornisa horizontal se ve en el ala que sube por Herrera.
function ochavaAzulSoria(g,detalle){
  const {p,W,H,box,panel}=g, frente=p.calle==='HERRERA', esquina=p.ochava
  const izq=esquina||!frente,der=esquina||frente
  const {losa}=losasOchava(g,izq,der,.414)
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,ocre,'estuco',3.323,3.71)
    g.mosaico(W/2,.513,.036,W,.781,azul,'baldosa',1.412,1.068)
    for(const [y,d,h] of [[.953,.142,.093],[4.169,.105,.074],[H-.436,.187,.103],[H-.241,.303,.166]])
      losa(y,d,h,caliza,0)
  }
  cubiertaOchava(g,detalle,izq,der,0x62685f,0x8d938a,{chapa:true,d:.556,alto:1.217,avance:3.967,fascia:azul})
  if(esquina){
    for(const s of lados){
      const x=s===1?W-.164:.164
      if(!detalle){
        box(x,H*.481,.079,.348,H*.966,.155,azul)
        g.mosaico(x,H*.482,.162,.349,H*.967,0x3a5159,'baldosa',1.237,1.175)
      }else for(let j=0;j<28;j++)panel(x,.291+j*.257,.174,.351,.014,0x758388)
    }
    ventanaClara(g,detalle,W/2,2.57,W*.641,1.914,true)
    ventanaClara(g,detalle,W/2,5.841,W*.651,2.227,false)
    return
  }
  const xs=frente?[.123,.403,.639,.871]:[.177,.493,.804]
  for(const [i,f] of xs.entries()){
    const a=f*W,b=frente&&i===2?1.748:2.137
    ventanaClara(g,detalle,a,5.841,b,2.098,i===0&&frente)
    ventanaClara(g,detalle,a,2.418,b,2.119,true)
  }
  if(frente){
    for(const y of [2.546,5.876])ventana(g,detalle,W*.259,y,.871,.529,caliza,'cortina',.061,2)
    if(detalle){
      box(W*.541,H/2,.099,.089,H,.102,0x5a493b)
      garabato(g,.482*W,.596*W,1.42,hierro,.074)
      garabato(g,.901*W,.971*W,1.53,azul,.07)
    }
  }else{
    puertaVieja(g,detalle,W*.662,1.266,3.147,nogal,.062,4)
    if(detalle)box(W*.961,H/2,.124,.084,H,.09,gris)
  }
}

function garajeSoria(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.653,azul,'baldosa')
    g.band(H-.236,.271,.489,caliza)
    g.band(H-.079,.126,.601,ocre)
    g.band(3.456,.132,.197,cal)
    for(const s of lados)box(W*(.492+s*.419),1.759,.118,.43,3.313,.271,azul)
    g.mosaico(.459*W,1.623,.039,.674*W,2.947,0xa65738,'madera',1.821,1.294)
    panel(W*.461,1.701,.058,W*.677,2.91,0x75432c,'cochera')
  }else{
    for(const s of lados){
      const x=W*.463
      for(let j=0;j<15;j++){
        const a=j*.183,b=Math.min(1.889,2.881-a)
        g.line(x,.262+a,x+s*b,.262+a+b,.084,.034,0x9b5937)
      }
      panel(x+s*1.846,1.732,.096,.062,2.871,hierro)
    }
    panel(W*.463,1.731,.093,.061,2.879,nogal)
  }
  ventanaClara(g,detalle,W*.448,5.037,2.806,2.237,true)
  ventana(g,detalle,W*.871,5.042,.509,.613,caliza,'visillo',.061)
}

function miradorDeLaCuesta(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    box(W/2,5.336,.342,W,3.995,.704,0xe8c7a1)
    for(const x of [.41,.576])box(W*x,5.397,.703,.121,3.992,.277,0xd3a77e)
    g.band(H-.137,.233,.963,caliza)
    g.band(H-.016,.052,1.018,gris)
    box(W*.782,3.224,.486,W*.439,.127,1.177,acero,-.323)
    panel(W*.223,1.592,.067,W*.412,2.876,0x504840,'cristal')
  }else{
    for(const y of [.462,1.58,2.681])box(W*.224,y,.223,W*.419,.048,.052,cal)
    const n=Math.floor(W*.42/.154)
    for(let j=0;j<=n;j++)box(W*(.017+.413*j/n),1.579,.213,.038,2.784,.047,cal)
    for(let j=0;j<32;j++)box(W*(.567+.428*j/31),3.287,.486,.033,.035,1.171,gris,-.323)
  }
  vano(g,detalle,W*.761,W*.38,2.822,nogal,'cochera',0x814e3b,.052)
  ventana(g,detalle,W*.496,5.759,.693,.428,cal,'visillo',.757)
  for(const f of [.204,.792])ventana(g,detalle,W*f,5.336,W*.361,1.464,cal,'visillo',.761,5)
}

function adobeAltoHerrera(g,detalle){
  const {W,H,panel,box,r}=g
  const a=W*.276
  if(!detalle){
    zocalo(g,1.057,granito)
    g.mosaico(W/2,H/2,.008,W,H,0xaa8969,'estuco',2.708,1.926)
    for(let j=0;j<5;j++){
      const l=W*(.547+.018*j)
      g.mosaico(l/2,H+.127+j*.243,.023,l,.252,0xa98159,'ladrillo',1.772,1.217)
      box(l/2,H+.129+j*.243,-.157,l,.264,.306,0xa07959)
    }
    box(W/2,H-.037,-.056,W,.161,.262,0xa9947d)
    panel(a,1.668,.043,2.489,3.156,0xad926d)
    box(W*.669,2.082,.093,.43,4.253,.233,0x9c886e)
  }else{
    for(let j=0;j<58;j++){
      const x=.17+r()*(W-.36),y=.812+r()*(H-.876)
      g.quad([x-.221,y,.029],[x+.149,y-.092,.029],[x+.197,y+.12,.029],[x-.116,y+.177,.029],
        j%2?0x816e5b:0xc3a884)
    }
    let x=W*.511
    for(let j=0;j<13;j++){
      const u=x+.267*(r()-.398)
      g.line(x,H+.496-j*.261,u,H+.235-j*.261,.049,.029,0x514536)
      x=u
    }
    garabato(g,W*.712,W*.91,1.437,cal,.061)
  }
  vano(g,detalle,a,1.916,2.718,nogal,'madera',0x776558,.067)
  if(detalle){
    for(let j=-4;j<=4;j++)panel(a+.209*j,1.523,.101,.025,2.638,j%2?0x695d52:0x534433)
    box(a-.142,1.132,.146,.354,.113,.077,hierro)
  }
}

export const cuestaDeHerrera={ochavaAzulSoria,garajeSoria,miradorDeLaCuesta,adobeAltoHerrera}
