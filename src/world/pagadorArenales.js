import { ventana } from './carpinteria'
import { banderola, plantaBaja } from './localesCentro'
import { cal, hierro, lados, nogal, vano, zocalo } from './potosiNorteCasas'

const rojo=0xb43433,azul=0x285387,dorado=0xdca446,verde=0x376650

function llavesPagador(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    zocalo(g,1.174,0x397669,'estuco')
    g.band(H-.143,.151,.243,0xa8a087)
    for(const f of [.085,.355])panel(W*f,3.027,.118,W*.136,.539,cal,'afiches')
    panel(W*.151,2.297,.066,.746,.892,rojo)
    panel(W*.891,2.193,.059,W*.174,1.836,0x71896f,'malla')
    panel(W*.381,1.356,.197,W*.064,2.109,0xaf5255,'repuestos')
  }else{
    label('LLAVES',W*.086,3.046,.152,W*.117,.216,azul)
    for(let i=0;i<3;i++)for(let j=0;j<4;j++){
      const x=W*.151+(i-1)*.181,y=2.629-j*.195
      g.ring(x,y,.09,.035,.039,.022,cal)
      g.line(x,y-.027,x+.072,y-.123,.092,.022,cal)
    }
    const a=W*.047
    g.ring(a,3.095,.156,0,0,.261,dorado)
    panel(a,2.633,.162,.114,.732,dorado)
    for(const y of [2.323,2.484])panel(a+.112,y,.166,.156,.083,dorado)
    label('YALE',a,3.091,.173,.421,.147,rojo)
    for(let i=0;i<=10;i++)box(W*(.505+i*.145/10),2.192,.14,.041,1.503,.063,verde)
  }
  for(const f of [.092,.352])vano(g,detalle,W*f,W*.124,2.867,0x46765a,'repuestos')
  ventana(g,detalle,W*.579,2.206,W*.147,1.588,cal,'verde')
}

function tresPuertas(g,detalle){
  if(!detalle){
    zocalo(g,.81,0x8e8875)
    g.band(4.206,.117,.105,0xe2d4aa)
    g.band(g.H-.05,.141,.243,cal)
  }
  for(const f of [.157,.483,.842]){
    const x=g.W*f,w=f===.157?1.282:1.924
    vano(g,detalle,x,w,2.651,cal,'madera',0x8c634c)
    if(detalle){
      g.panel(x,2.63,.118,w-.046,.402,0xae9c86,'cristal')
      for(const s of lados)g.panel(x+s*.17*w,2.632,.124,.068,.418,nogal)
    }
  }
}

function gonver(g,detalle){
  const {W,H,box,panel,label,band}=g
  if(!detalle){
    band(3.496,.238,.952,0xc9aa75)
    band(H-.099,.179,1.015,cal)
    box(W/2,4.037,.791,W,1.045,.231,0xdfbc72)
    for(const f of [.031,.508,.965])box(W*f,(3.48+H)/2,.39,.264,H-3.48,.807,0xddba77)
    panel(W*.5,3.12,.082,W*.942,.489,0xe1b745)
    panel(W*.348,1.658,.068,W*.288,2.463,cal,'espejo')
  }else{
    label('GONVER',W*.124,3.126,.092,W*.177,.291,nogal)
    label('V M COMERCIAL',W*.395,3.126,.092,W*.334,.247,0x825345)
    label('VIDRIERÍA',W*.764,3.126,.092,W*.327,.293,0x344e59)
    for(const s of lados)g.railing(W*(.502+s*.229),4.484,.743,W*.421,.709,hierro)
  }
  for(const s of lados)ventana(g,detalle,W*(.5+s*.23),5.247,W*.391,1.764,0x806442,'visillo',.09,6)
  vano(g,detalle,W*.113,1.17,2.735,nogal,'malla')
  vano(g,detalle,W*.759,W*.344,2.748,nogal,'espejo')
}

function mebes(g,detalle){
  const {W,H,panel,box,band,label}=g
  const marron=0x54413a,tiza=0xd9c599
  if(!detalle){
    zocalo(g,3.707,0xaa916f)
    box(W*.719,(H+3.66)/2,.43,W*.557,H-3.66,.901,tiza)
    for(const y of [3.917,7.127,H-.084])band(y,.162,.991,0xc4b892)
    for(const [f,b,c] of [[.121,.205,azul],[.329,.164,cal],[.5,.157,cal],[.624,.088,rojo],[.826,.246,0xeaae6c]])
      panel(W*f,3.152,.122,W*b,.835,c)
    panel(W*.72,4.384,.922,W*.567,.919,marron)
    panel(W*.81,1.436,.071,W*.199,2.569,0xb08358,'gastronomia')
    panel(W*.722,1.827,.169,.641,1.337,cal)
    g.frame(W*.808,1.42,.141,W*.217,2.545,0x97603b,.127)
  }else{
    label('FERRETERÍA',W*.118,3.358,.133,W*.178,.264,dorado)
    label('MUNDIAL',W*.118,2.977,.135,W*.179,.311,dorado)
    label('COMERCIAL',W*.33,3.346,.153,W*.149,.206,verde)
    label('GÉNESIS',W*.33,3.001,.151,W*.14,.281,rojo)
    label('CONSTRUCCIONES',W*.496,3.337,.144,W*.143,.17,hierro)
    label('FIERRO Y ALUMINIO',W*.497,3.069,.144,W*.144,.176,hierro)
    label('MEBES',W*.624,3.333,.145,W*.081,.204,cal)
    label('FM 88.7',W*.624,3.058,.145,W*.082,.192,cal)
    label('RESTAURANT',W*.821,3.343,.143,W*.143,.171,marron)
    label('EL EJECUTIVO',W*.822,3.05,.143,W*.18,.246,marron)
    for(const [j,t] of ['MENÚ','PLATO PACEÑO','CHURRASCO','LOMO','CHULETA','COSTILLA','SILPANCHO'].entries())
      label(t,W*.721,2.351-j*.165,.19,.597,.112,j%2?verde:rojo)
    for(const [i,t] of ['SONIDO E ILUMINACIÓN PROFESIONAL','ESTUDIO DE GRABACIÓN, AUDIO Y VIDEO',
      'PUBLICIDAD Y MARKETING','INGENIERÍA DE SONIDO'].entries())label(t,W*.676,4.656-i*.18,.945,W*.289,.124,dorado)
    label('MEBES',W*.911,4.413,.953,W*.125,.293,cal)
    label('1350',W*.625,2.414,.144,.292,.124,cal)
    banderola(g,W*.622,6.445,'Coca Cola','rojo')
  }
  for(const f of [.122,.326,.497,.621])vano(g,detalle,W*f,W*(f===.122?.175:f===.621?.071:.132),2.575,nogal,
    f===.122?'ferreteria':f===.621?'madera':f===.497?'ropa':'abarrotes')
  for(const y of [5.656,8.993])for(const f of [.114,.321,.575,.847]){
    const vuelo=f>.42
    ventana(g,detalle,W*f,y,W*(vuelo?.245:.173),1.671,nogal,'visillo',vuelo?.917:.057,4)
  }
}

function sanJosePagador(g,detalle){
  const {W,H,panel,box,label}=g
  const vivo=0xb16456
  if(!detalle){
    zocalo(g,3.316,0x8c8b7c,'baldosa')
    box(W*.723,(H+3.429)/2,.456,W*.553,H-3.439,.943,0xe2b8a6)
    for(const y of [3.488,6.811,H-.092])g.band(y,.219,1.054,vivo)
    panel(W*.312,2.632,.111,W*.191,.467,0xb5aa94)
    for(const f of [.52,.631])panel(W*f,1.489,.043,W*.11,2.543,0x7e9994,'azulejos')
  }else{
    label('VIDRIERÍA',W*.312,2.733,.157,W*.143,.124,azul)
    label('SAN JOSÉ',W*.312,2.511,.154,W*.166,.204,azul)
    panel(W*.364,1.679,.241,.467,.961,cal,'espejo')
    g.frame(W*.364,1.679,.272,.466,.969,vivo,.051)
  }
  for(const y of [3.634,6.931]){
    if(detalle)g.railing(W*.22,y,.981,W*.422,.982,cal)
    ventana(g,detalle,W*.237,y+1.48,W*.253,2.25,cal,'visillo',.051,3)
    ventana(g,detalle,W*.743,y+1.596,W*.429,1.616,cal,'visillo',.967,6)
  }
  vano(g,detalle,W*.113,W*.148,2.957,nogal,'madera',0x995744)
  vano(g,detalle,W*.304,W*.14,2.305,nogal,'espejo')
  vano(g,detalle,W*.81,W*.201,2.977,nogal,'porton',0x96533b)
}

function papirosPagador(g,detalle){
  const {W,H,panel,label,band}=g
  if(!detalle){
    zocalo(g,.642,0xb7b1a5)
    for(const y of [3.991,6.707,9.198,H-.079])band(y,.11,.175,0xd9d3c7)
    panel(W*.391,3.44,.089,W*.31,.782,cal)
    panel(W*.76,3.518,.214,W*.399,1.167,0x326393)
    for(const s of lados)panel(W*(.4+s*.132),1.622,.102,.354,2.484,cal)
    panel(W*.683,1.77,.092,W*.068,1.664,cal,'afiches')
  }else{
    label('VIDRIERÍA',W*.395,3.604,.113,W*.278,.257,hierro)
    label('EDACVILL',W*.394,3.295,.114,W*.283,.264,rojo)
    label('GRÁFICA',W*.675,3.753,.244,W*.156,.222,cal)
    label('OFFSET',W*.679,3.385,.244,W*.093,.161,cal)
    label('PAPIROS',W*.828,3.506,.245,W*.221,.376,cal)
    g.ring(W*.772,3.559,.246,.389,.417,.041,0xc0c36b)
    for(const s of lados)for(const [i,c] of [...'VIDRIERÍA'].entries())label(c,W*(.4+s*.132),2.756-i*.265,.128,.221,.211,rojo)
    for(const [i,c] of [0xc7c3ac,0x9ca49b,0xcac899,0x376362].entries())
      g.box(W*.321+i*.18,1.027,.218+i*.104,.271,1.957-i*.164,.065,c,-.064)
  }
  for(const y of [5.227,8.089])for(const [f,b,n] of [[.105,.078,2],[.407,.194,3],[.796,.209,3]])
    ventana(g,detalle,W*f,y,W*b,1.334,0x93745f,'visillo',.043,n)
  vano(g,detalle,W*.107,1.088,2.884,0x887254,'madera',0xc19976)
  vano(g,detalle,W*.399,W*.197,2.719,nogal,'espejo')
  vano(g,detalle,W*.777,W*.213,2.742,azul,'libros')
}

export function entradaArenales(g,detalle){
  const {W,box,panel,label}=g
  const coral=0xb6725e
  if(!detalle){
    panel(W*.144,1.758,.054,W*.226,3.203,0x43423c,'malla')
    panel(W*.399,1.721,.049,W*.16,3.116,0xaa8d68,'cristal')
    g.frame(W*.396,1.715,.212,W*.173,3.073,0x8b5e3e,.147)
    panel(W*.68,1.51,.047,W*.237,2.749,0xe5d486,'cortinaMetal')
    for(const s of lados)panel(W*(.679+s*.142),1.944,.057,.533,1.672,cal,'afiches')
    panel(W*.681,3.145,.164,W*.296,.383,azul)
    panel(W*.682,3.588,.138,W*.262,.514,0xc8c773)
    panel(W*.913,1.732,.037,W*.099,3.143,0xe0dfd1,'cochera')
    panel(W*.909,3.19,.082,W*.094,.594,0x64918a,'verde')
    for(const f of [.146,.393])box(W*f,3.364,.201,W*.207,.267,.399,nogal)
  }else{
    for(const f of [.147,.391])for(let i=0;i<10;i++){
      const x=W*(f+(i-4.5)*.018)
      panel(x,3.517,.426,.182,.388,i%3?0x3c653b:0x81905c)
      g.ring(x,3.65,.437,0,0,.058,i%2?rojo:cal,6)
    }
    for(const f of [.09,.212,.389,.453])box(W*f,1.691,.162,.062,2.941,.071,0xb29761)
    for(const [i,t] of [...'HOTEL'].entries())label(t,W*.42,2.856-i*.296,.199,.204,.237,cal)
    label('ARENALES',W*.371,2.326,.179,.947,.134,cal)
    label('5843',W*.282,2.794,.183,.441,.16,nogal)
    for(let i=0;i<6;i++)label('tigo',W*(.566+.045*i),3.159,.186,.439,.163,cal)
    label('MICROMARKET',W*.68,3.719,.168,W*.179,.113,rojo)
    label('C ME ANTOJA',W*.68,3.529,.171,W*.212,.181,0x466a47)
    label('C ME ANTOJA',W*.675,2.109,.088,W*.164,.204,coral)
    g.ring(W*.721,1.817,.08,0,0,.245,rojo)
    for(let j=0;j<8;j++){
      const y=j=>1.426+.247*(j*.25-1)**2
      g.line(W*.674+(j-4)*.199,y(j),W*.674+(j-3)*.199,y(j+1),.104,.075,hierro)
    }
  }
}

function blasoPagador(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    zocalo(g,3.041,0x7b8783,'azulejos')
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)panel(W*(i+.5)/3,3.168+(j+.5)*(H-3.168)/3,
      .012,W/3,(H-3.168)/3,0xe7cfbf,'ladrillo')
    for(const y of [3.294,6.697,H-.125])g.band(y,.241,.411,0xaba08f)
    panel(W*.185,2.887,.131,W*.343,.561,cal)
    box(W/2,1.528,.069,W*.15,2.926,.093,0xe2d6b9)
  }else{
    label('CENTRO DE MODA',W*.183,3.045,.153,W*.291,.153,hierro)
    label('BLASO',W*.183,2.769,.159,W*.237,.276,rojo)
    banderola(g,W*.159,3.921,'SALÓN BLASO','negro',false,1.945)
  }
  for(const y of [5.414,8.55])ventana(g,detalle,W*.501,y,W*.849,1.764,0x7a624f,'visillo',.141,7)
  vano(g,detalle,W*.183,W*.277,2.384,nogal,'ropa')
  vano(g,detalle,W*.462,1.197,2.884,nogal,'porton',0xe4c4a2,.157)
  vano(g,detalle,W*.763,W*.339,2.819,nogal,'ropa')
}

function prismaPagador(g,detalle){
  const {W,H,box,panel,band}=g
  const balcon=g.p.terraza
  if(!detalle){
    box(W/2,5.117,.382,W,3.327,.773,g.p.color)
    for(const y of [3.529,6.773,10.094,H-.119])band(y,.169,.894,0xb8ae98)
    for(const s of lados)if(!balcon||s>0)box(W*(.5+s*.25),10.159,.372,W*.496,6.651,.76,cal)
    if(balcon)panel(W*.752,1.734,.041,W*.426,3.091,0x4d4440,'malla')
    else panel(W*.75,4.026,.828,W*.284,.613,cal)
  }else{
    if(!balcon)g.label('ODONTOLOGÍA',W*.752,4.048,.853,W*.236,.171,rojo)
    else for(const y of [6.866,10.19])g.railing(W*.247,y,.839,W*.452,.867,nogal)
  }
  for(let j=0;j<3;j++)for(const s of lados){
    const abierto=balcon&&s<0&&j>0
    ventana(g,detalle,W*(.5+s*.246),5.359+j*3.31,W*.398,abierto?2.64:1.826,nogal,'visillo',abierto?.08:.799,5)
  }
  plantaBaja(g,detalle)
}

export const fachadasArenales={llavesPagador,tresPuertas,gonver,mebes,sanJosePagador,papirosPagador,blasoPagador,prismaPagador}
