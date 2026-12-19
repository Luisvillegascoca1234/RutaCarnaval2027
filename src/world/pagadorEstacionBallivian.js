import { ventana } from './carpinteria'
import { cal, lados, nogal, hierro, vano, zocalo, garabato } from './potosiNorteCasas'
import { puesto } from './aldanaEstacion'

const tinta=0x20518a,rojo=0xa44139,arena=0xcbb48a,cemento=0x9b9589

function publicidadPagador(g,detalle){
  const {W,H,panel,label}=g
  if(!detalle){
    zocalo(g,.691,0x8b8877)
    g.band(H-.097,.139,.316,0xb69e84)
    for(const y of [1.078,3.352])panel(W*.492,y,.017,W*.817,.075,0xa97564)
    panel(W*.492,2.198,.014,W*.819,2.436,0xeadac0,'estuco')
  }else{
    label('INTERNET',W*.456,2.716,.047,W*.604,.642,0xaf6851)
    label('IMPRESIONES',W*.492,1.818,.048,W*.651,.489,0x9e7164)
    for(let i=0;i<31;i++)panel(W*(.077+g.r()*.813),1.106+2.173*g.r(),.051,.086+g.r()*.396,.048+g.r()*.118,0xe1d2bb)
    garabato(g,.543,W*.281,.836,0x74645a,.077)
  }
}

function tallerBallivian(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    zocalo(g,.749,0x8f7863)
    g.band(H-.145,.138,.419,0x7f5b41)
  }else{
    for(let x=.239;x<W;x+=.567)box(x,H-.246,.167,.09,.13,.437,0x785739)
    garabato(g,W*.229,W*.379,1.053,0x745e4f)
  }
  for(const [f,b,c] of [[.126,1.218,0x817964],[.486,2.811,0x819187],[.877,1.434,0x8e856e]])
    vano(g,detalle,W*f,b,2.743,nogal,f===.486?'cochera':'cortinaMetal',c)
}

// Desde Pagador asoma una medianera alta con un cuerpo acristalado.
// Se aproxima la distribución de los huecos intermedios de Ballivián.
function blancoBallivian(g,detalle){
  const {W,H,band,box,panel}=g
  const x=W*.431
  if(!detalle){
    zocalo(g,3.153,0xb8b2a5,'cemento')
    for(const y of [3.348,H-.133])band(y,.269,.618,cal)
    box(x,10.964,.24,4.384,15.086,.62,0x667e82)
    for(const s of lados)box(x+2.276*s,11.162,.391,.272,15.826,.977,cal)
    for(let k=0;k<6;k++)panel(W*(.083+k/6),H-.639,.063,W*.143,.689,0xe4e4dc,'malla')
  }
  for(let k=0;k<5;k++){
    const y=k*2.792+4.988
    if(!detalle){
      panel(x,y,.564,4.233,2.776,0xabc2c0,'espejo')
      box(W*.798,y-1.272,.189,W*.383,.264,.57,cal)
    }else for(let j=-2;j<=2;j++)panel(x+j*.842,y,.582,.029,2.785,hierro)
    for(const f of [.133,.712,.881])ventana(g,detalle,W*f,y,1.837,1.604,0x9faca6,'oficina',.043,3)
  }
  for(const [f,b] of [[.192,3.434],[.724,4.318]])vano(g,detalle,W*f,b,2.771,0x726a5b,'cochera',0x9d9f97)
  vano(g,detalle,x,1.737,2.839,hierro,'cristal')
}

function muroTigoVelasco(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,.614,0x847869)
    g.band(H-.128,.237,.223,arena)
    panel(W*.311,2.319,.022,W*.622,3.189,0x5790a7,'estuco')
    panel(W*.216,2.431,.031,W*.432,3.338,tinta,'cemento')
    panel(W*.74,3.683,.029,W*.393,.677,0xd8a284,'ladrillo')
    box(W*.625,2.132,.036,.343,4.114,.136,0xb6a996)
  }else{
    g.label('tigo',W*.202,2.417,.054,W*.342,1.014,cal)
    garabato(g,W*.431,W*.61,1.527,0x567271)
  }
  vano(g,detalle,W*.806,2.129,2.681,nogal,'cortinaMetal',0x817565)
}

function ochavaTigoVelasco(g,detalle){
  const {W,H,band}=g
  if(!detalle){
    band(H-.129,.238,.204,arena)
    g.panel(W/2,H/2,.022,W,H-.367,tinta,'cemento')
    g.ring(W/2,3.202,.034,.001,.001,.782,0x1b4982,20)
  }else g.label('tigo',W/2,3.237,.062,1.354,.544,cal)
  puesto(g,detalle,W*.508,W*.545,0xcb9735)
}

// En los dos paños de cierre alternan los portones de chapa, los
// postes desportillados y la verja que deja ver el antiguo surtidor.
function cerca(g,detalle,a,b,alto,color,verja=false){
  const {box,panel}=g
  const n=Math.ceil((b-a)/2.91),paso=(b-a)/n
  for(let k=0;k<n;k++){
    const x=a+paso*(k+.5)
    if(!detalle){
      box(x,alto*.213,-.16,paso,alto*.426,.257,cemento)
      if(!verja)panel(x,alto*.708,-.077,paso,alto*.584,color,'metal')
      else for(let j=0;j<14;j++)panel(a+paso*(k+j/14),alto*.704,-.09,.039,alto*.587,color)
      box(x,alto-.048,-.075,paso,.093,.138,color)
      box(x,alto*.44,-.089,paso,.093,.148,color)
      box(x-paso/2+.086,alto/2,-.104,.172,alto+.183,.235,0xb3a796)
    }else if(!verja){
      for(let j=-1;j<=1;j++)panel(x+j*paso*.306,alto*.707,-.044,.024,alto*.559,0x796f63)
    }else if(k===1){
      panel(x,1.529,.003,.917,.537,cal)
      g.label('CERRADO',x,1.539,.027,.847,.162,rojo)
    }
  }
}

function surtidorBallivian(g,detalle){
  const {W,panel,box}=g
  if(!detalle){
    box(3.155,1.707,-2.866,6.313,3.413,5.696,0xcbbda4)
    box(3.145,3.438,-2.784,6.421,.237,6.029,0x8a7963)
    panel(4.853,2.844,.037,2.463,.537,0xe7dbb8)
    for(const x of [8.916,14.032])box(x,3.007,-.456,.132,5.916,.127,hierro)
    box(11.474,5.12,-.305,6.192,2.719,.118,0x8e836e)
    panel(11.474,5.12,-.219,6.037,2.597,0xe6dfd0,'cemento')
  }
  vano(g,detalle,1.21,1.134,2.541,nogal,'cortinaMetal',0x86867a)
  ventana(g,detalle,4.219,1.895,3.034,1.228,nogal,'cristal',.039,4)
  cerca(g,detalle,6.311,W,2.794,0x7c8580)
}

function fascia(t,detalle){
  const {W,panel,quad}=t,n=Math.ceil(W/1.213)
  if(!detalle){
    for(const [y,b,c] of [[4.47,.08,tinta],[4.591,.152,cal],[4.946,.077,rojo]])panel(W/2,y,.014,W,b,c)
  }else for(let j=0;j<n;j++){
    const x=(j+.5)*W/n
    quad([x-.568,4.829,.05],[x,4.692,.05],[x+.568,4.829,.05],[x,4.936,.05],j%2?tinta:rojo)
  }
}

function surtidorVelasco(g,detalle){
  const {W,plano,box}=g
  // Proyección de la cubierta 284346893 sobre la alineación de la
  // explanada. El primer vértice está a 13,21 m de la esquina sur.
  const a=13.214,b=24.126,x=(a+b)/2
  if(!detalle){
    box(x,4.71,-7.076,b-a,.536,14.141,0xc1b69e)
    box(x,4.399,-7.076,b-a-.169,.112,13.917,0xa69d8d)
    for(const i of [a+2.71,b-2.71])for(const d of [-3.259,-10.837]){
      box(i,2.234,d,.455,4.448,.523,cal)
      box(i,.559,d,.579,1.149,.631,tinta)
      box(i,4.198,d,.898,.358,.948,arena)
    }
    box(x,.111,-7.136,b-a+.021,.235,14.083,0x9b958b)
    for(const f of [-4.925,-9.246]){
      box(x,.783,f,.873,1.528,1.347,0xc35044)
      box(x,1.698,f,1.088,.733,1.637,0xd5cbbd)
      g.panel(x,1.797,f+.822,.857,.347,0x434447)
    }
    box(5.719,1.681,-9.234,8.051,3.342,4.768,0xc2a581)
    box(5.716,3.399,-9.168,8.222,.171,5.398,cemento)
    for(let i=0;i<3;i++)g.panel(2.976+2.612*i,1.847,-6.823,2.26,1.454,0x888983,'cristal')
  }
  fascia(plano(a,0,b,0),detalle)
  fascia(plano(a,-14.144,a,0),detalle)
  fascia(plano(b,0,b,-14.144),detalle)
  cerca(g,detalle,0,6.336,2.746,0x7c8580)
  cerca(g,detalle,6.336,W,2.543,0x425662,true)
}

export const fachadasBallivian={
  publicidadPagador,tallerBallivian,blancoBallivian,muroTigoVelasco,ochavaTigoVelasco,
  surtidorBallivian,surtidorVelasco,
}
