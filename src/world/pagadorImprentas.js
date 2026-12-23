import { ventana } from './carpinteria'
import { banderola, toldo } from './localesCentro'
import { cal, hierro, lados, nogal, vano, zocalo } from './potosiNorteCasas'

const rojo=0xa63d36,azul=0x345779,oca=0xdda346,yeso=0xece2cb,botella=0x466e62
const tinta=[rojo,0xb75232,oca,0x8c9042,botella,0x448590,azul]

// Cartelas hechas sobre el propio revoque. La tipografía de la lista
// de servicios cambia de color en cada línea y no tapa las jambas.
function lista(g,x,b,textos,colores=tinta,y=2.833,h=1.714){
  const l=h/textos.length
  g.panel(x,y-h*.5,.065,b,h,cal)
  g.frame(x,y-h*.5,.073,b,h,rojo,.029,.033)
  for(let i=0;i<textos.length;i++)g.label(textos[i],x,y-l*(i+.5),.093,b-.078,l*.744,colores[i%colores.length])
}

function cartela(g,x,b,y,t,c,h=.391,base=0x6c4538){
  if(Array.isArray(c)){
    const paso=b/t.length
    for(const [i,k] of [...t].entries())cartela(g,x+(i-t.length/2+.5)*paso,paso*.92,y,k,c[i%c.length],h,base)
    return
  }
  g.label(t,x-.021,y-.027,.043,b,h,base)
  g.label(t,x+.019,y+.016,.054,b,h,c)
}

function toldito(g,x,b){
  toldo(g,x,3.242,b,0xcb6731,false,1.105)
  for(const s of lados)g.box(x+s*(b/2-.098),2.818,.566,.038,.048,1.088,hierro)
}

function taller(g,detalle,f,ancho,m='libros',apertura=.37){
  const {W,panel}=g
  const x=f*W,b=ancho*W
  vano(g,detalle,x,b,2.731,0x796250,m,0xf2debf)
  if(!detalle)panel(x,2.854-apertura/2,.092,b+.017,apertura,0xa07557,'cortinaMetal')
}

function muralSanMiguel(g,detalle){
  const {W,H,band,panel,label}=g
  if(!detalle){
    zocalo(g,.769,0x997957)
    band(H-.126,.136,.371,0x964b3c)
    panel(.587*W,3.375,.026,.598*W,.974,cal)
    panel(.543*W,3.375,.035,2.62,.914,cal)
    panel(.212*W,1.938,.028,.228*W,2.649,0x314f80)
    panel(.856*W,1.957,.031,.094*W,2.893,cal,'afiches')
    toldito(g,W*.172,W*.276)
    for(const f of [.353,.78])g.ring(f*W,3.399,.05,0,0,.438,rojo)
  }else{
    label('FERRETERÍA',W*.55,3.578,.075,W*.231,.215,rojo)
    label('SAN MIGUEL',W*.549,3.264,.076,W*.266,.276,rojo)
    for(const f of [.353,.78])label('MONOPOL',W*f,3.406,.068,.775,.152,cal)
    label('tigo',W*.276,2.419,.097,W*.073,.198,cal)
    botes(g,W*.417,4,3)
    botes(g,W*.694,3,2)
  }
  taller(g,detalle,.157,.135,'abarrotes',.443)
  taller(g,detalle,.558,.178,'ferreteria')
  vano(g,detalle,W*.951,W*.087,2.807,nogal,'cortinaMetal',0x9c4e42)
}

// De norte a sur, el muro de teja enlaza la imprenta Mundial con
// Vásquez y la larga pared rotulada de Vidriería Copacabana.
function imprentasMundial(g,detalle){
  const {W,H,panel,label,band}=g
  const fondo=0xf1e7ce
  if(!detalle){
    zocalo(g,.826,0x90775c)
    band(H-.292,.122,.273,0xcab492)
    band(H-.089,.176,.391,0x9e523f)
    for(let x=.262;x<W;x+=1.867)g.box(x,H-.242,.214,.144,.192,.46,0x9b533e)
    panel(W*.889,2.441,.023,W*.203,3.074,fondo,'estuco')
    panel(W*.981,2.33,.063,W*.038,2.907,0x7ba568)
    panel(W*.178,3.479,.02,W*.337,1.037,0xdac3a0,'estuco')
  }else{
    label('IMPRENTA',W*.886,3.694,.076,W*.115,.373,rojo)
    label('MUNDIAL',W*.887,3.322,.076,W*.115,.349,azul)
    label('ESMERO   CALIDAD   PUNTUALIDAD',W*.887,3.043,.076,W*.113,.112,rojo)
    g.ring(W*.803,3.523,.082,.293,.292,.022,azul)
    g.ring(W*.803,3.523,.083,.148,.295,.015,azul)
    for(const y of [3.41,3.52,3.63])panel(W*.803,y,.09,.519,.025,azul)
    lista(g,W*.803,.973,['VOLANTES','TRÍPTICOS','RECIBOS','TARJETAS','PERSONALES','INVITACIONES','BAUTIZO','RECUERDOS'],[rojo,azul],3.024,2.102)
    lista(g,W*.716,1.138,['IMPRESIONES','SERIGRAFÍA','BANDERINES','POLERAS','RECUERDOS','ESTAMPADOS','EN GENERAL'])
    lista(g,W*.557,1.116,['IMPRESIONES','OFFSET','AFICHES','VOLANTES','TRÍPTICOS','SOBRES'])
    panel(W*.957,1.751,.248,.581,1.486,cal,'afiches')
    cartela(g,W*.454,W*.13,3.673,'IMPRENTA',0x7d6656,.291,0x927962)
    cartela(g,W*.453,W*.117,3.222,'VÁSQUEZ',0xa65841,.378,0x815e47)
    label('VIDRIERÍA',W*.177,3.849,.052,W*.243,.563,0x365564)
    label('copacabana',W*.177,3.193,.054,W*.261,.495,0xb15946)
    for(const s of lados){
      for(const [i,h] of [.126,.062,.028].entries())
        panel(W*(.178+s*.106),1.089+.132*i,.036,W*.124,h,0x537b84)
      panel(W*(.178+s*.164),1.759,.039,.048,.718,0x537b84)
    }
    label('MÁS COMUNICADOS',W*.98,1.979,.084,W*.034,.104,cal)
  }
  for(const [f,b,m,h] of [[.177,.108,'espejo',.203],[.451,.078,'libros',.694],
    [.637,.086,'afiches',.089],[.886,.079,'libros',.211]])taller(g,detalle,f,b,m,h)
}

function talleresJuventud(g,detalle){
  const {W,H,panel,label,band}=g
  if(!detalle){
    zocalo(g,.573,0x8f7763)
    band(H-.079,.123,.334,0x8b543b)
    panel(W*.784,3.773,.03,W*.354,.617,azul)
    panel(W*.789,3.216,.028,W*.35,.525,cal)
    for(const f of [.673,.926])panel(W*f,1.674,.113,.679,1.936,cal,'afiches')
  }else{
    const celeste=0x376390
    label('IMPRENTA',W*.783,3.771,.052,W*.338,.497,0xe09971)
    cartela(g,W*.785,W*.349,3.208,'LA JUVENTUD',azul,.438,0xd78066)
    banderola(g,W*.865,4.012,'LA JUVENTUD','blanco')
    lista(g,W*.806,.831,['TRABAJOS','PARA LA','BANCA'],[azul],2.893,.691)
    cartela(g,W*.368,W*.382,3.864,'VIDRIERÍA',0x253d56,.415,rojo)
    cartela(g,W*.37,W*.353,3.319,'EL PROGRESO',rojo,.361,celeste)
    lista(g,W*.381,.939,['VIDRIOS','CATEDRAL','ESPEJOS','ACRÍLICO','REFLECTIVOS'],[azul,rojo])
  }
  for(const [f,b,m] of [[.229,.158,'porton'],[.501,.166,'espejo'],[.695,.104,'libros'],[.902,.135,'afiches']])
    taller(g,detalle,f,b,m)
  vano(g,detalle,W*.057,1.19,2.923,nogal,'madera',0x835044)
}

function talleresUniversal(g,detalle){
  const {W,H,panel,label,band}=g
  if(!detalle){
    zocalo(g,.637,0xb5a18a)
    band(H-.093,.121,.307,0x9d523a)
    panel(W*.848,1.726,.014,W*.291,2.486,0xe0b889,'baldosa')
    panel(W*.089,3.55,.027,W*.158,.913,0xd2e5d9,'estuco')
  }else{
    cartela(g,W*.097,W*.137,3.624,'ILLIMANI',0x4a83a3,.488,0x274457)
    lista(g,W*.036,.612,['VIDRIO','DOBLE','BRONCE','AZUL','CLARO'],[azul,rojo])
    panel(W*.171,1.837,.087,.684,2.436,rojo)
    for(const [i,t] of ['POLI','CARBONATO','INCOLORO','BRONCE','AZUL'].entries())label(t,W*.17,2.552-i*.341,.103,.605,.122,cal)
    cartela(g,W*.384,W*.167,3.871,'IMPRENTA',0xd7a357,.369,rojo)
    cartela(g,W*.38,W*.196,3.436,'UNIVERSAL',tinta,.494,hierro)
    lista(g,W*.299,.718,['SE REALIZA','TRABAJOS','IMPRESIÓN','DISEÑO','TECNOLOGÍA'])
    lista(g,W*.449,.871,['IMPRESIONES','PARA LA','INDUSTRIA','COMERCIO','EN GENERAL'])
    label('CARPINTERÍA EN ALUMINIO',W*.605,3.857,.05,W*.215,.273,rojo)
    cartela(g,W*.606,W*.196,3.423,'ESMEGLASS',0xdd8c36,.445,rojo)
    lista(g,W*.518,.917,['VIDRIOS','DOBLES','CATEDRAL','ESPEJOS','PUERTAS','VENTANAS','FACHADAS','VITRINAS'])
    cartela(g,W*.841,W*.226,3.626,'COMERCIAL  T R',0xc56636,.495,0x793a2c)
    lista(g,W*.929,1.481,['MATERIAL','ELÉCTRICO','PINTURAS','MONOPOL','BROCHAS','RODILLOS','ASTRA'],[rojo,azul])
    botes(g,W*.738,3,1)
  }
  for(const [f,b,m] of [[.098,.071,'espejo'],[.373,.078,'afiches'],[.608,.111,'cristal'],[.8,.092,'ferreteria']])
    taller(g,detalle,f,b,m)
  vano(g,detalle,W*.236,1.424,2.674,nogal,'porton',0xaa4138)
}

function portonFaboce(g,detalle){
  const {W,H,panel,label,box}=g
  if(!detalle){
    for(const s of lados){
      const x=W*(.5+s*.246)
      panel(x,H/2,.083,W*.488,H,0xd61e2a)
      for(let j=0;j<10;j++)box(x+(j-4.5)*W*.048,H/2+.184,.126,.05,H+.381,.055,0xad1529)
    }
  }else for(const s of lados){
    const x=W*(.5+s*.246)
    g.frame(x,2.018,.184,W*.216,.922,cal,.121,.018)
    label('faboce',x,1.086,.192,W*.33,.238,cal)
  }
}

export function botes(g,x,n,columnas){
  for(let k=0;k<columnas;k++)for(let i=0;i<n-(k%2);i++){
    const a=x+.356*k,y=.175+.401*i,c=[rojo,azul,botella,oca][(k+i)%4]
    g.round(a,y,y+.376,.457,.173,cal,.187,8)
    g.round(a,y+.107,y+.258,.457,.18,c,.19,8)
    g.round(a,y+.364,y+.406,.457,.197,c,.197,8)
    g.panel(a,y+.185,.656,.18,.075,cal)
  }
}

function montecinosPagador(g,detalle){
  const {W,H,panel,label,box,band}=g
  const piedra=0x825b4d,caoba=0x7f553f
  if(!detalle){
    zocalo(g,6.344,piedra,'azulejos')
    band(2.506,.092,.026,0xdac19e)
    for(let i=0;i<3;i++){
      const alto=6.332+3.066*i
      box(W/2,alto+1.523,.46,W,3.061,.951,0xe9c394)
      band(alto+.082,.152,1.04,0xd58856)
    }
    band(H-.106,.174,1.059,0x896241)
    panel(W*.851,3.045,.061,W*.212,.343,yeso)
    panel(W*.143,2.763,.142,W*.198,.265,0xa2c4b2)
  }else{
    label('FERRETERÍA',W*.797,3.052,.097,W*.093,.264,0x3d4542)
    label('MONTECINOS',W*.901,3.05,.097,W*.094,.243,rojo)
    label('COREL',W*.149,2.764,.181,W*.159,.219,azul)
    label('5772',W*.523,1.967,.17,.437,.143,cal)
    for(const i of [0,1,2])panel(W*.054,.674+i*.609,.221,.621,.614,cal,'afiches')
  }
  for(const [f,b] of [[.143,.207],[.365,.168],[.851,.203]])taller(g,detalle,f,b,f===.143?'libros':'ferreteria',f===.851?.521:.271)
  vano(g,detalle,W*.525,1.356,3.147,nogal,'madera')
  vano(g,detalle,W*.664,1.09,2.963,nogal,'cortinaMetal',0x8c725b)
  for(let j=0;j<9;j++){
    const x=W*(j+.5)/9
    ventana(g,detalle,x,4.933,W*.092,1.959,caoba,'visillo',.057,2)
    if(!detalle)box(x,j<4?5.349:4.579,.124,W/9+.034,.106,.198,0xbd9f79)
  }
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)ventana(g,detalle,W*(j+.5)/3,8.034+3.066*i,W*.299,1.941,caoba,'visillo',.981,5)
}

function serigrafiaPagador(g,detalle){
  const {W,H,label,box,panel}=g
  const cemento=0xb4a996
  if(!detalle){
    zocalo(g,.754,0x877461)
    box(W*.511,(H+3.458)/2,.421,W*.283,H-3.457,.862,0xd0b993)
    box(W*.511,3.42,.201,W*.283,.437,.437,0xc6ad8e)
    for(const s of lados){
      const x=W*(.51+s*.145)
      panel(x,2.046,.08,.283,2.345,s<0?0xb5c66b:0xe47855)
      panel(W*(.5+s*.325),7.49,.015,W*.262,6.756,cemento)
    }
    g.band(H-.113,.194,1.015,0x917453)
  }else for(const s of lados){
    const x=W*(.51+s*.145)
    const titulo=s<0?'SERIGRAFÍA':'IMPRENTA'
    for(const [i,c] of [...titulo].entries())label(c,x,3.062-i*(2.112/titulo.length),.101,.224,.199,s<0?rojo:0xc6cd62)
  }
  for(const f of [.175,.51,.825]){
    const centro=f===.51
    vano(g,detalle,W*f,W*(centro?.223:.2),3.112,0x715d50,centro?'afiches':'cortinaMetal',centro?0xcfa474:0x998b71)
    for(const y of [5.844,9.242])ventana(g,detalle,W*f,y+(centro?.421:0),W*(centro?.232:.209),1.819,nogal,'visillo',centro?.897:.063,3)
  }
}

export const imprentasPagador={muralSanMiguel,imprentasMundial,talleresJuventud,talleresUniversal,
  portonFaboce,montecinosPagador,serigrafiaPagador}
