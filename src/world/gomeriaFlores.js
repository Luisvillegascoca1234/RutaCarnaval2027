import { desconches } from './desconche'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'

const tiza=0xede1c6, sombra=0x382923, metal=0x747575, ladrillo=0xcd9780
const ocre=0xcf7342, azul=0x334865

function medianeraGomeria(g,detalle){
  const {W,H,panel,box}=g
  vano(g,detalle,.112*W,1.074,2.602,0x815942,'madera',0xc89155,.112)
  if(!detalle){
    g.mosaico(W/2,H/2,.016,W,H,0xc18669,'ladrillo',2.245,1.532)
    g.mosaico(W*.438,1.941,.031,W*.85,3.641,0xc4ad91,'ladrillo',2.317,1.521)
    for(const [k,y] of [[.137,1.556],[.437,.886]]){
      box(k*W,H+y/2,-.142,.271*W,y,.353,0x88543e)
      g.mosaico(k*W,H+y/2,.046,.268*W,y,ladrillo,'ladrillo',2.139,1.612)
    }
    for(const k of [.098,.59])box(k*W,3.414,.088,.261,6.62,.224,0x927b62)
    return
  }
  g.label('PUERTAS',W*.328,1.045,.065,W*.234,.232,0x944d38)
  for(let i=0;i<19;i++)panel(W*(.211+.013*i),1.328,.054,.055,.143+.086*g.r(),0x974335)
  for(const f of [.098,.59]){
    for(let i=0;i<4;i++)box(W*f+(i-1.5)*.061,7.002+g.r()*.196,.067,.021,1.183,.021,hierro)
  }
}

function rueda(g,x,y,d,radio){
  for(const [i,f] of [.672,.723,.77,.85].entries()){
    g.ring(x,y,d+.064*f,radio*f,radio*f,radio*(i===3?.15:.066),i===2?0x494644:0x252426,16)
  }
}

function gomeraEsquina(g,detalle){
  const {W,H,box,panel,ring}=g
  if(!detalle){
    g.mosaico(W/2,1.988,.025,W,3.776,0xae9a81,'estuco',2.893,2.018)
    g.mosaico(W/2,(H+3.55)/2,.014,W,H-3.55,ladrillo,'ladrillo',2.441,1.65)
    g.band(.424,.646,.043,0x8a765c)
    panel(.634*W,1.314,.055,1.136,2.407,0x231f1d)
    panel(.634*W,1.323,.068,.934,2.237,0x948782,'afiches')
    box(.636*W,2.639,.094,2.124,.288,.115,0xdbcbaa)
    box(W/2,3.421,.528,W,.079,1.465,metal,-.352)
    return
  }
  for(let x=.04;x<W;x+=.122)box(x,3.472,.528,.031,.044,1.47,0x666762,-.352)
  for(const s of lados){
    const x=W*.631+s*.974
    for(let j=0;j<3;j++)ring(x+.058*j,1.459-.061*j,.136+j*.046,.191+j*.031,1.032,.042,0x232325,16)
    box(x,.505,.228,.03,.842,.035,hierro)
    box(x,2.42,.151,.058,.047,.314,hierro)
    box(x,.207,.244,.643,.083,.461,0x5e5547)
  }
  g.label('LLANTERIA',.636*W,2.657,.174,1.72,.233,0xb36043)
  rueda(g,.471*W,2.823,.184,.246)
  // Los neumáticos recostados sobre el cobertizo son aros abiertos.
  for(const [f,y,d] of [[.661,3.508,.733],[.794,3.457,.915],[.895,3.612,.422]]){
    const punto=(j,r,h=0)=>[f*W+r*Math.cos(j*Math.PI/7), y+h-.13*Math.sin(j*Math.PI/7),d+r*Math.sin(j*Math.PI/7)]
    for(let j=0;j<14;j++){
      g.quad(punto(j,.363),punto(j+1,.363),punto(j+1,.363,.167),punto(j,.363,.167),0x252427)
      g.quad(punto(j,.363,.167),punto(j+1,.363,.167),punto(j+1,.202,.167),punto(j,.202,.167),0x464648)
    }
  }
  for(let i=0;i<4;i++)box(W*.311+i*.156,.525,.346,.047,.839,.034,hierro)
  box(W*.343,.587,.389,.775,.053,.479,0x60503e)
  box(W*.343,.807,.138,.817,.384,.081,0x54432c)
  garabato(g,W*.047,W*.193,1.342,0x796850,.053)
}

// Los tabiques de las dos puertas tienen alturas diferentes, el hueco
// de la izquierda queda resguardado por una chapa levantada.
function adobeRemendado(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    g.mosaico(W*.5,H/2,.017,W,H,0xb09a7b,'ladrillo',2.72,1.918)
    g.mosaico(W*.227,1.736,.024,.453*W,3.205,0xe2b8a5,'ladrillo',2.366,1.411)
    g.band(H-.083,.124,.317,0x9e917b)
    panel(W*.329,1.379,.042,1.125,2.542,0x221d1b)
    box(W*.405,2.746,.257,1.49,.067,.916,0xaf9b82,.178)
    const f=g.plano(W*.465,.059,W*.397,.795)
    f.panel(f.W/2,1.32,.054,f.W,2.349,0x937456,'madera')
    f.box(f.W/2,1.32,0,f.W,2.372,.093,nogal)
  }else{
    desconches(g,.1,W-.1,2.98,3.5,18,0x827059,.037)
    garabato(g,.041*W,.189*W,2.14,0xd2c7b6,.063)
    panel(.664*W,1.77,.132,.237,.322,0xb8ad85,'afiches')
  }
  vano(g,detalle,W*.644,1.068,2.719,0x6b5741,'madera',0x518168)
  vano(g,detalle,W*.894,.881,2.124,0x674e37,'madera',0x825c48)
}

function salienteCrudo(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.016,W,H,0x9c886e,'estuco',3.608,3.4)
    zocalo(g,.617,0x968976,'cemento',.029)
    box(W/2,(H+3.452)/2,.231,W,H-3.452,.482,0x99866f)
    g.band(H-.094,.147,.721,0x80705f)
    g.band(3.434,.207,.624,0x897361)
  }else{
    cajaLuz(g,.147*W,2.241)
    for(const f of [.31,.765])panel(f*W,2.134,.068,.637,.708,cal,'afiches')
    garabato(g,.737*W,.943*W,1.193,0xbaaf93,.055)
  }
  puertaVieja(g,detalle,.534*W,1.479,2.504,nogal)
  for(const [f,b] of [[.286,.192],[.532,.104],[.788,.218]]){
    if(!detalle){
      g.mosaico(f*W,5.784,.486,W*b+.399,2.685,0xdeac89,'ladrillo',2.441,1.561)
    }
    ventana(g,detalle,W*f,5.376,W*b,1.603,sombra,'cortina',.512,2)
    ventana(g,detalle,W*f,6.784,W*b,.547,nogal,'oficina',.506,1)
  }
}

function trianguloFlores(g,x,y){
  const {quad,line}=g
  const p=(u,v,d)=>[x+u,y+v,d]
  for(const [i,r] of [1.316,1.224,1.156,1.097].entries()){
    const c=[0x2a2733,cal,0xb65144,cal][i]
    quad(p(-r,-.583*r,.053+i*.006),p(r,-.583*r,.053+i*.006),p(0,1.102*r,.053+i*.006),p(0,1.102*r,.053+i*.006),c)
  }
  for(const s of lados){
    for(let j=0;j<6;j++){
      const w=1.046-.145*j
      line(x+s*w,y-.611,x+s*(w-.425),y+.041,.078,.053,0xb3473a)
    }
    const a=p(s*.813,.752,.084), b=p(s*.677,.027,.084), c=p(0,-.362,.084)
    quad(a,b,c,p(0,.528,.084),azul)
    for(let j=0;j<6;j++){
      line(x+s*(.73-j*.087),y+.639-j*.043,x,y+.133-j*.117,.093,.029,tiza)
    }
    line(x+s*.189,y+.197,x+s*.384,y+.277,.101,.048,cal)
    g.ring(x+s*.257,y+.224,.108,0,0,.054,0x2b2730)
    for(let j=0;j<3;j++)line(x+s*.125,y-.037-j*.089,x+s*.817,y+.08-j*.184,.108,.018,cal)
  }
  g.ring(x,y-.179,.109,0,0,.097,0x2c2a2d,7)
}

// Los dos vuelos se encuentran en la esquina. La tapia del garaje
// permanece por delante de la galería que se ve desde la avenida.
function naranjaFlores(g,detalle){
  const {W,H,panel,box}=g
  if(g.p.calle==='SARGENTO FLORES'){
    if(!detalle){
      box(W*.489,1.793,-.091,W*.979,3.495,.187,ocre)
      box(W*.406,3.275,-1.968,W*.809,6.445,1.749,0xad5e36)
      box(W*.896,(H+3.221)/2,.208,W*.218,H-3.221,1.358,ocre)
      box(W*.391,3.487,-.029,W*.783,.137,.216,0xeac7aa)
      box(.404*W,H+.081,-1.716,W*.809,.138,1.861,0x6f6055)
      box(.894*W,H+.071,.199,W*.222,.178,1.526,0x6f6055)
      box(.751*W,4.819,-.744,W*.079,3.264,1.567,ocre)
      box(.891*W,3.181,.468,W*.216,.173,.864,0xcd6737)
      box(.933*W,1.595,-.159,W*.154,3.239,.324,0xc26942)
    }else{
      trianguloFlores(g,.576*W,1.614)
      cajaLuz(g,.376*W,1.815)
      for(const f of [.794,.911])garabato(g,W*(f-.037),W*(f+.044),1.376,0x543d38,.041)
      box(W*.943,3.069,.419,.129,.347,.892,0x9e542f)
    }
    vano(g,detalle,.185*W,2.941,2.808,tiza,'metal',0x783d2d,.037)
    ventana(g,detalle,W*.894,4.992,W*.183,1.592,0x5b4136,'visillo',.923,3)
    ventana(g,detalle,W*.388,5.065,W*.704,1.733,0x4e372f,'cortina',-1.048,10)
  }else{
    // La cubierta se recorta siguiendo la punta de la manzana.
    // Prolongarla en rectángulo atravesaría el vano sobre el mural.
    if(!detalle){
      panel(W*.5,H*.5,.001,W,H,ocre)
      g.quad([0,H,.328],[W,H,.328],[W,H+.413,-3.551],[3.108,H+.413,-3.551],0x766c62)
      g.quad([3.108,H+.413,-3.551],[W,H+.413,-3.551],[W,H,-7.082],[6.158,H,-7.082],0x8b8271)
      box(.499*W,H-.053,.264,W,.141,.179,0x71665b)
      box(W*.776,3.196,-3.463,W*.442,6.441,6.737,0xb16846)
      g.band(.257,.319,.039,0x785344)
      box(W*.102,4.889,.214,.202*W,3.314,.471,ocre)
      box(W*.105,H+.043,.209,.221*W,.148,.615,0x66574b)
      g.round(.689*W,H-.54,H+1.089,.269,.078,metal)
    }else{
      for(let j=0;j<21;j++){
        const x=W*(.072+j*.022), h=.506+g.r()*.627
        panel(x,.46+h/2,.044,.0219*W,h,j%2?0x23648a:0x418f9a)
        for(let k=0;k<3;k++)panel(x,.613+k*.159,.053,.091,.057,azul)
      }
      garabato(g,W*.103,W*.431,1.159,0x372d37,.067)
      rejas(g,.596*W,1.731,.216,W*.171,1.514,hierro)
    }
    for(const [f,w,y,h] of [[.309,.137,4.887,1.047],[.629,.177,4.983,1.291],[.596,.173,1.734,1.516]]){
      if(!detalle)panel(f*W,y,.053,w*W+.207,h+.211,cal)
      ventana(g,detalle,f*W,y,w*W,h,sombra,'visillo',.076,4)
    }
  }
}

export const gomeriaFlores={medianeraGomeria,gomeraEsquina,adobeRemendado,salienteCrudo,naranjaFlores}
