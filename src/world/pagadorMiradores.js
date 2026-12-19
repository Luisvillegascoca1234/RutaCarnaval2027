import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, garabato, zocalo } from './potosiNorteCasas'

const nogalRodem=0x615147
const musgo=0x246457,azul=0x264673,granate=0x8c4237,rojo=0xb33531,bronce=0x96633e

function poste717(g,detalle){
  const {W,H,panel,band}=g
  if(!detalle){
    zocalo(g,.88,0xb18879)
    band(H-.083,.143,.276,0x98755c)
    panel(W*.697,2.029,.028,W*.284,1.509,0xb77a5e,'madera')
  }else{
    g.frame(W*.697,2.029,.148,W*.284,1.509,0x755346)
    garabato(g,.439*W,.619*W,.764,0x7d6261,.043)
  }
  vano(g,detalle,W*.194,W*.154,2.623,0x704236,'porton',0xb84643)
}

export function bajosCorreas(g,detalle){
  const {W,panel,box,label}=g
  const bronceClaro=0xc58857
  if(!detalle){
    zocalo(g,.76,0x836e5e,'cemento')
    for(let i=0;i<3;i++)panel(W*(i+.5)/3,3.439,.039,W*.26,.617,0x89afa1,'verde')
    box(W/2,3.007,.081,W*.318,.444,.198,cal)
    panel(W*.174,2.963,.135,W*.251,.593,cal)
    panel(W*.827,2.937,.135,W*.207,.416,0x6ea5b8)
  }else{
    label('717',W/2,3.025,.204,1.054,.243,hierro)
    label('SHIBUMI',W*.174,2.961,.157,W*.202,.291,hierro)
    label('LAS CORREAS',W*.827,2.945,.157,W*.193,.183,cal)
    for(let i=0;i<8;i++){
      const x=W*(.375+i*.0356)
      panel(x,2.628,.094,W*.029,.239,0x609b80,'verde')
      panel(x,1.711,.099,W*.027,1.161,0x639876,'verde')
      box(x+.017*W,1.502,.112,.052,2.534,.057,0xdec398)
    }
    for(const y of [1.054,2.377,2.458])box(W/2,y,.121,W*.286,.061,.058,0xe2c098)
    garabato(g,W*.611,W*.722,.68,0x5c453a,.092)
    for(const s of lados){
      const x=W*(.174+s*.112)
      panel(x,1.581,.132,.474,2.562,cal)
      for(let i=0;i<5;i++)g.ring(x,.479+i*.454,.145,.094,.126,.062,i%2?rojo:hierro,8)
    }
  }
  vano(g,detalle,W*.171,W*.196,2.563,hierro,'repuestos')
  vano(g,detalle,W*.497,W*.283,2.743,bronceClaro,'cochera',0xc6936d)
  vano(g,detalle,W*.825,W*.217,2.599,bronce,'repuestos')
}

function postigosPagador(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,.939,0x805f47,'cemento')
    box(W/2,(H+3.18)/2,.314,W,H-3.18,.612,cal)
    for(const y of [3.284,6.26,H-.086])g.band(y,.157,.71,granate)
    panel(W*.734,2.074,.115,.471,1.368,cal,'afiches')
  }else{
    garabato(g,W*.034,W*.408,.87,0x59412c,.045)
    for(const s of lados)box(W*(.507+s*.167),1.581,.056,.078,2.916,.137,granate)
  }
  vano(g,detalle,W*.508,W*.306,2.811,granate,'repuestos')
  for(const f of [.239,.754])ventana(g,detalle,W*f,5.209,W*.269,1.639,granate,'visillo',.664,3)
}

function lubricantesPagador(g,detalle){
  const {W,H,panel,band}=g
  if(!detalle){
    zocalo(g,.654,0x92534c,'cemento')
    band(H-.129,.135,.179,0xbd8e70)
    band(3.238,.065,.122,0x916850)
    panel(W*.628,2.892,.117,W*.394,.612,0x307766)
  }else{
    g.label('LUBRICANTES',W*.628,2.969,.135,W*.361,.211,0xf5db93)
    g.label('Y REPUESTOS',W*.628,2.763,.141,W*.299,.13,cal)
  }
  vano(g,detalle,W*.146,W*.154,2.844,granate,'porton',0xa6594a)
  vano(g,detalle,W*.624,W*.352,2.429,granate,'repuestos')
}

function rodemPagador(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,.745,0x918375)
    box(W*.509,(H+3.143)/2,.274,W*.861,H-3.142,.534,0xe5deca)
    g.band(H-.147,.149,.986,0x746250)
    panel(W*.726,2.94,.152,W*.284,.591,cal)
    panel(W*.919,1.932,.051,W*.098,.997,cal,'afiches')
  }else{
    g.label('RODEM ORURO',W*.726,3.047,.166,W*.247,.195,azul)
    g.label('RODAMIENTOS',W*.726,2.838,.167,W*.216,.131,rojo)
    g.grille(W*.342,1.938,.138,W*.158,1.748,.307,hierro)
  }
  vano(g,detalle,W*.088,W*.111,2.642,bronce,'madera',0xc78c53)
  ventana(g,detalle,W*.342,1.938,W*.158,1.749,bronce,'visillo',.036,3)
  vano(g,detalle,W*.525,W*.113,2.656,hierro,'madera',0x664236)
  vano(g,detalle,W*.727,W*.186,2.535,hierro,'repuestos')
  for(const i of [0,1,2]){
    const x=W*(.273+.242*i),d=i===1?.908:.576
    if(!detalle&&i===1)box(x,5.128,.656,W*.241,3.857,.472,0xe8e3d7)
    ventana(g,detalle,x,5.711,W*.236,1.714,nogalRodem,'visillo',d,4)
  }
}

function latinasPagador(g,detalle){
  const {W,H,band,panel}=g
  if(!detalle){
    zocalo(g,.627,0x8c4c41,'azulejos')
    band(H-.109,.122,.153,0xc9b486)
    band(3.706,.117,.097,cal)
    panel(W*.771,2.936,.114,W*.219,.673,0x1e6988)
  }else{
    g.label('LATINAS',W*.77,3.037,.128,W*.198,.238,cal)
    g.label('MOTOPARTES',W*.77,2.803,.134,W*.159,.143,0xe7ca71)
    g.ring(W*.19,1.821,.107,.123,.123,.07,cal)
    for(const s of lados)panel(W*(.771+s*.108),1.37,.096,.358,2.058,0x99c6ed,'afiches')
  }
  vano(g,detalle,W*.197,W*.286,2.918,cal,'cortinaMetal',0x8c4141)
  vano(g,detalle,W*.454,W*.096,2.359,cal,'madera',0x9d4a42)
  vano(g,detalle,W*.771,W*.203,2.424,cal,'repuestos')
}

// Casa de los dos remates de Pagador 737. Los paños oscuros del centro
// son verticales y están flanqueados por dos miradores en punta.
function frontonesPagador(g,detalle){
  const {W,H,box,panel,plano,quad,line}=g
  const cara=0xe6ddbf,pino=0x24534e
  if(!detalle){
    zocalo(g,3.123,0x327062,'azulejos')
    g.band(3.163,.235,.798,cal)
    box(W/2,(H+3.273)/2,.154,W,H-3.273,.308,cara)
    panel(W*.498,(H+3.512)/2,.338,W*.109,H-3.705,0x879486,'espejo')
    for(const s of lados)box(W*(.498+s*.063),(H+3.451)/2,.364,.134,H-2.906,.296,pino)
    panel(W*.837,1.936,.059,W*.189,1.704,0x885647,'cortinaMetal')
    box(W*.838,.985,.111,W*.199,.149,.211,cara)
  }
  for(const [x,b] of [[.154,.284],[.515,.113],[.645,.106]]){
    vano(g,detalle,W*x,W*b,2.616,bronce,'madera',0xc1814d)
    if(detalle)for(let k=0;k<11;k++)for(const s of lados)
      line(W*x,.175+.186*k,W*(x+s*b*.494),.435+.186*k,.111,.018,0x6e412a)
  }
  vano(g,detalle,W*.369,W*.111,2.614,cara,'cortinaMetal',0x764439)
  for(const s of lados){
    const eje=W*(.5+s*.309),b=W*.224
    for(const signo of lados){
      const l=eje+b*.5*Math.min(0,signo),r=eje+b*.5*Math.max(0,signo)
      const a=signo<0?.674:1.338,d=signo>0?.674:1.338,frente=plano(l,a,r,d)
      const x=eje+signo*b*.5
      if(!detalle){
        frente.panel(frente.W/2,(H+3.25)/2,.008,frente.W,H-3.246,cara)
        for(const y of [3.284,3.857,6.392,7.143])frente.band(y,.123,.106,pino)
        for(const y of [3.247,H])quad([l,y,.287],[r,y,.287],[r,y,d],[l,y,a],cara)
        // Los aleros ascienden hacia el vértice tanto en planta como en alzado.
        const punta=[eje,H+.528,1.668],extremo=[x,H-.095,1.308]
        quad([eje,H,.341],[x,H-.213,.341],extremo,punta,cara)
        quad([eje,H+.512,1.662],[x,H-.092,1.301],[x,H-.252,1.301],[eje,H+.337,1.662],cara)
        quad([eje,H+.337,1.65],[x,H-.242,1.288],[x,H-.681,1.278],[eje,H-.684,1.649],0x624a38)
        frente.line(0,signo<0?H-.209:H+.39,frente.W,signo>0?H-.209:H+.39,.163,.105,pino)
      }
      for(const y of [5.066,8.343])ventana(frente,detalle,frente.W*.5,y,frente.W-.134,1.988,0x775038,'espejo',.049,2)
    }
    for(const a of lados){
      const x=eje+a*W*.144
      if(!detalle)box(x,(H+3.244)/2,.476,W*.071,H-3.244,.382,cara)
      for(const y of [5.061,8.332])ventana(g,detalle,x,y,W*.042,1.805,bronce,'visillo',.694,1)
    }
  }
}

function porticoPartes(g,detalle){
  const {W,H,panel,box,line,label}=g
  if(!detalle){
    zocalo(g,1.077,0x8e8776)
    g.band(H-.145,.139,.69,0xa79f8d)
    box(W/2,2.825,.085,W*.261,.414,.179,cal)
    for(const s of lados){
      const a=W*(.5+.143*s)
      line(a,2.73,W/2,3.335,.421,.128,0x746555)
      box(a,2.74,.246,.169,.235,.437,0x9a8b72)
      g.quad([a,2.711,.104],[W/2,3.32,.104],[W/2,2.711,.104],[a,2.711,.104],cal)
    }
  }
  for(const s of lados){
    const x=W*(.5+s*.315),c=s<0?0x296382:0x394878
    if(!detalle)panel(x,3.36,.116,W*.222,.951,c)
    else{
      label('AUTOPARTES',x,3.559,.138,W*.209,.24,cal)
      label(s<0?'M&M':'PAUL',x,3.219,.142,W*.148,.267,cal)
      for(let i=0;i<3;i++){
        const a=x+s*W*.113
        g.box(a,.359+i*.363,.392,.437,.351,.503,0x9e7451)
        g.ring(a,.387+i*.36,.653,.093,.099,.044,hierro)
      }
    }
    vano(g,detalle,x,W*.178,2.567,bronce,'repuestos')
  }
  vano(g,detalle,W/2,W*.206,2.562,nogalRodem,'cochera',0x99553d)
  for(const x of [.191,.498,.807])ventana(g,detalle,W*x,5.381,W*.211,1.579,0xb79974,'visillo',.031,3)
}

function ramiroPagador(g,detalle){
  const {W,H,panel,band,label}=g
  if(!detalle){
    zocalo(g,.886,0x9ca592)
    for(const y of [H-1.542,H-.151])band(y,.115,.169,musgo)
    panel(W*.727,2.862,.122,W*.188,.578,0xeee0bf)
    panel(W*.142,2.512,.081,W*.176,.926,0xaaadab,'cortinaMetal')
    panel(W*.139,H-1.19,.03,W*.198,.379,0xe7e8dd)
    panel(W*.913,1.899,.028,W*.091,1.741,0xb09874,'visillo')
  }else{
    label('AUTOPARTES RAMIRO',W*.727,2.862,.138,W*.171,.193,hierro)
    label('GUTIÉRREZ',W*.141,H-1.215,.049,W*.149,.187,0x86988e)
    for(const s of lados){
      const a=W*(.724+s*.082)
      panel(a,1.358,.195,.264,2.076,azul)
      for(const [i,t] of [...'CORREAS'].entries())label(t,a,2.155-.264*i,.214,.166,.202,0xebcc82)
      for(let i=0;i<4;i++)g.box(W*(.147+s*.124),.344+i*.387,.379,.596,.382,.561,i%2?cal:0xc3a776)
    }
  }
  vano(g,detalle,W*.142,W*.175,2.773,0x457357,'repuestos')
  vano(g,detalle,W*.472,W*.116,2.818,musgo,'madera',0xb78b61)
  vano(g,detalle,W*.724,W*.146,2.459,musgo,'repuestos')
}

function isacar(g,detalle){
  const {W,H,box,panel}=g
  const esmeralda=0x548e82
  if(!detalle){
    zocalo(g,3.318,0xb9ab98)
    for(const x of [.126,.624,.876])box(W*x,(H+3.249)/2,.345,W*.25,H-3.243,.68,esmeralda)
    g.band(H-.137,.183,.986,0x778d70)
    g.band(3.308,.134,.767,cal)
    panel(W*.126,2.963,.096,W*.207,.548,cal)
    panel(W*.624,2.956,.093,W*.231,.592,0x326d96)
    panel(W*.874,2.948,.094,W*.221,.441,0x80482e)
    panel(W*.623,3.972,.713,W*.227,.107,cal)
  }else{
    g.label('ISACAR',W*.126,3.061,.116,W*.18,.247,azul)
    g.label('REPUESTOS Y ACCESORIOS',W*.126,2.859,.118,W*.182,.118,0x723e39)
    g.label('AUTOPARTES',W*.624,2.944,.108,W*.171,.242,0xeccc7b)
    g.label('BOUTIQUE',W*.875,2.951,.111,W*.162,.203,cal)
    g.grille(W*.376,1.634,.159,W*.203,2.953,.291,0xe7e3d8)
    g.railing(W*.376,3.391,.698,W*.246,.813,0x858777)
    for(const x of [.728,.775,.946])panel(W*x,1.379,.095,.424,1.914,0xd5c19c,'afiches')
  }
  for(const f of [.126,.624,.874])vano(g,detalle,W*f,W*.186,2.489,hierro,'repuestos')
  vano(g,detalle,W*.376,W*.211,2.95,hierro,'malla',0x5e554c)
  for(const f of [.125,.375,.625,.875])
    ventana(g,detalle,W*f,5.437,W*(f===.375?.136:.235),1.935,nogalRodem,'visillo',f===.375?.052:.717,5)
}

// Balaustrada blanca sobre dos pisos retranqueados. En el segundo,
// sólo queda abierto el balcón de la derecha.
function balconesRepuestos(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,3.976,0xd7c29d,'azulejos')
    panel(W*.732,3.472,.111,W*.422,.942,0x42365c)
    for(const f of [.024,.976])box(W*f,(H+3.986)/2,.476,W*.048,H-3.986,.952,0xcc8d75)
    for(const f of [.254,.746])panel(W*f,3.97,.086,W*.434,.557,0xb59e89,'visillo')
    box(W*.248,8.734,.397,W*.487,2.656,.793,cal)
  }else{
    g.label('AUTOREPUESTOS',W*.733,3.696,.123,W*.363,.214,cal)
    g.label('ACCESORIOS',W*.733,3.368,.126,W*.327,.223,0xe9d697)
    for(let j=0;j<4;j++){
      const y=.486+.458*j
      g.line(W*.922,y,W*.993,y+.21,.143,.083,hierro)
      g.line(W*.914,y+.178,W*.93,y,.143,.064,hierro)
    }
  }
  vano(g,detalle,W*.244,W*.422,2.975,nogalRodem,'cochera',0xd6ac7a)
  vano(g,detalle,W*.717,W*.342,2.845,bronce,'repuestos')
  for(let i=0;i<3;i++){
    const y=4.201+i*3.036,l=i===1?W*.505:W*.045,r=W*.955,n=Math.round((r-l)/.244)
    if(!detalle){
      box(W/2,y+.123,.47,W,.362,1.033,cal)
      for(let j=0;j<4;j++)panel(W*(j+.5)/4,y+.112,1.001,W/4,.342,0xd7b197,'piedra')
      box((l+r)/2,y+.99,.916,r-l,.127,.138,cal)
      for(const x of [l,r,(r+l)/2])box(x,y+.666,.917,.095,.854,.143,0xd9c2a9)
    }else for(let j=0;j<n;j++){
      const x=l+(j+.5)*(r-l)/n
      g.round(x,y+.29,y+.633,.924,.081,cal,.039,5)
      g.round(x,y+.633,y+.818,.924,.039,cal,.081,5)
      g.round(x,y+.818,y+.948,.924,.081,cal,.051,5)
    }
    if(i<2)for(const s of lados){
      const d=i===1&&s<0?.842:.033
      ventana(g,detalle,W*(.5+s*.235),y+1.519,W*.386,2.062,bronce,'visillo',d,4)
    }
  }
}

export const miradoresPagador={
  porticoPartes,ramiroPagador,isacar,balconesRepuestos,
  poste717,postigosPagador,lubricantesPagador,rodemPagador,latinasPagador,frontonesPagador,
}
