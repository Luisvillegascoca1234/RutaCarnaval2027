import { ventana } from './carpinteria'
import { banderola, toldo } from './localesCentro'
import { cal, hierro, nogal, lados, vano, garabato, zocalo } from './potosiNorteCasas'

const rojo=0xb32828,azul=0x245784,verde=0x44914c,oro=0xf1c950,negro=0x393532
const salmon=0xe89d77,rosa=0xcd7757,arena=0xe4b890

function golosinas(g,x){
  const {box,panel,ring}=g
  const celeste=0x285c83
  box(x,.708,.347,1.89,1.077,.582,celeste)
  box(x,2.261,.348,2.309,.042,.038,celeste)
  for(const s of lados)box(x+s*.889,1.685,.346,.04,1.18,.034,celeste)
  for(let i=0;i<7;i++)for(let j=0;j<3;j++){
    panel(x+(i-3)*.261,.545+j*.349,.649,.237,.327,cal,j%2?'abarrotes':'afiches')
    if(j===1)box(x+(i-3)*.263,1.623,.321,.213,.728,.108,[rojo,rosa,oro,verde][i%4])
  }
  for(const s of lados)ring(x+.733*s,.236,.347,0,0,.152,hierro,8)
  for(const [i,c] of [azul,rojo,0x98b636,azul].entries()){
    const x0=x+(i-1.5)*.401
    ring(x0,2.021,.421,0,0,.212,c)
    g.label(['entel','VIVA','viva','tigo'][i],x0,2.012,.44,.348,.127,cal)
  }
}

function fotoJunin(g,detalle){
  const {W,H,panel,label,box}=g
  if(!detalle){
    zocalo(g,.689,0x908271)
    g.band(H-.103,.149,.269,0xa18c71)
    g.band(H-.618,.092,.117,0xae9574)
    panel(W*.575,3.194,.136,W*.281,1.151,negro)
    box(W*.213,3.212,.227,W*.313,1.116,.423,0xd17445)
    panel(W*.451,1.628,.074,.577,2.312,0xdfb869)
    panel(W*.703,1.79,.079,.519,2.698,0x282329)
    panel(W*.13,1.664,.094,.734,2.581,0xb58154,'afiches')
    panel(W*.328,1.648,.092,.812,2.586,0xc68959,'afiches')
  }else{
    label('FILMACIÓN',W*.549,3.536,.159,W*.182,.249,verde)
    label('FOTO CARNET',W*.563,3.212,.163,W*.207,.311,oro)
    label('AL INSTANTE',W*.568,2.862,.166,W*.223,.247,cal)
    for(const [x,t,c] of [[W*.448,'REVELADO',azul],[W*.703,'FOTOCOPIAS',rojo]])
      for(let j=0;j<t.length;j++)label(t[j],x,2.586-j*.231,.126,.261,.191,c)
    label('LABORATORIO FOTOGRÁFICO',W*.205,3.477,.456,W*.212,.139,rojo)
    label('EXPRESS',W*.215,3.197,.461,W*.255,.406,rojo)
    label('PAGADOR Y JUNÍN',W*.212,2.811,.458,W*.223,.154,negro)
    banderola(g,W*.708,3.642,'FOTOCOPIAS','negro',true)
    garabato(g,W*.759,W-.116,1.629,0x635a53)
    golosinas(g,W*.862)
  }
  vano(g,detalle,W*.569,W*.177,2.445,nogal,'afiches')
  vano(g,detalle,W*.221,W*.159,2.617,nogal,'libros')
}

function impactoPagador(g,detalle){
  const {W,H,panel,label,box}=g
  if(!detalle){
    zocalo(g,H-.23,0xd9a276,'azulejos')
    g.band(.466,.697,.029,0xae573e)
    g.band(H-.087,.13,.28,0x857761)
    panel(W*.127,3.421,.077,W*.21,1.156,negro)
    panel(W*.343,3.364,.089,W*.209,1.186,cal)
    g.quad([W*.266,2.787,.097],[W*.447,2.787,.097],[W*.447,3.955,.097],[W*.394,3.955,.097],azul)
    g.ring(W*.38,3.428,.109,0,0,.301,0x2493ae)
    toldo(g,W*.798,3.277,W*.343,0xd17144,false,1.422)
    panel(W*.922,1.349,.264,.746,2.051,cal,'abarrotes')
    box(W*.718,.646,.293,.636,.909,.539,0x508586)
  }else{
    label('FOTO Y FILMACIONES',W*.127,3.789,.088,W*.202,.219,oro)
    label('IMPACTO',W*.126,3.413,.089,W*.181,.334,verde)
    label('FOTO CARNETS AL INSTANTE',W*.126,3.034,.093,W*.2,.175,oro)
    label('punto',W*.294,3.414,.123,W*.096,.32,0x27678b)
    label('entel',W*.382,3.413,.127,.504,.176,cal)
    for(const s of lados){
      const giro=-s*Math.PI/2
      for(const [i,t] of ['FOTO Y VIDEO','IMPACTO','FOTO CARNETS','AL INSTANTE'].entries())
        label(t,W*.466+s*.077,3.86-i*.314,1.254,1.931,.246,i<2?verde:oro,giro)
    }
    box(W*.466,3.376,1.249,.134,1.293,2.034,negro)
    box(W*.466,3.678,.18,.078,.062,.369,negro)
    panel(W*.301,1.72,.174,.553,1.726,cal,'afiches')
    garabato(g,W*.125,W*.217,1.136,0x765647,.059)
    for(const i of [0,1,2,3])box(W*.872+i*.118,1.631,.283+i*.061,.223,.945,.079,i%2?rojo:verde)
  }
  for(const [f,b,m] of [[.329,.201,'celulares'],[.543,.104,'madera'],[.801,.258,'abarrotes']])
    vano(g,detalle,W*f,W*b,2.577,nogal,m)
}

function restaurantPagador(g,detalle){
  const {W,H,panel,label}=g
  if(!detalle){
    zocalo(g,2.832,0x68594c,'baldosa')
    g.band(H-.081,.116,.304,0xc5b596)
    panel(W*.469,2.771,.169,.707,1.098,rojo)
    panel(W*.579,2.771,.174,.728,1.364,cal)
    panel(W*.724,1.842,.072,W*.147,1.482,0xc7bda3,'visillo')
  }else{
    for(const [j,t] of ['RESTAURANT','PAGADOR'].entries()){
      const y=j===0?4.188:3.599,x=W*.357
      label(t,x-.029,y-.024,.033,W*.489,j===0?.318:.46,nogal)
      label(t,x+.016,y,.049,W*.478,j===0?.306:.433,j===0?oro:0x6c958f)
    }
    for(const s of lados){
      const x=W*(.36+s*.269)
      for(let j=0;j<5;j++){
        const a=i=>[x+.213*Math.sin(2*i*Math.PI/5),4.201+.213*Math.cos(2*i*Math.PI/5)]
        g.line(...a(j),...a(j+2),.049,.04,oro)
      }
    }
    label('HUARI',W*.469,2.968,.182,.647,.16,cal)
    for(const [i,t] of ['MENÚ','PLATO PACEÑO','LOMO','CHULETA','COSTILLA'].entries())
      label(t,W*.579,3.205-i*.187,.193,.669,.132,i%2?rojo:negro)
    g.grille(W*.873,1.434,.194,W*.128,2.624,.263,hierro)
    banderola(g,W*.101,3.327,'PAGADOR','blanco',false,1.756)
  }
  for(const [f,b,m] of [[.177,.192,'gastronomia'],[.42,.206,'malla'],[.876,.126,'cortinaMetal']])
    vano(g,detalle,W*f,W*b,2.663,hierro,m)
}

function snacksPagador(g,detalle){
  const {W,H,panel,box,label,band}=g
  const locales=[
    [.052,.091,'SPIEDO','ROSANA',0x922832,oro],
    [.166,.103,'REPOSTERÍA','SAN FRANCISCO',verde,cal],
    [.293,.152,'SUPER','HAMBURGUESAS',rojo,oro],
    [.462,.143,'POLLOS','SAN JOSÉ',azul,cal],
    [.619,.146,'TENGO','HAMBRE',rojo,oro],
    [.775,.131,'AGENCIA','LA FRANCESA',cal,rojo],
    [.92,.127,'SNACK','WARA',negro,oro],
  ]
  if(!detalle){
    zocalo(g,3.334,0xcdb696,'baldosa')
    band(.461,.605,.036,0xab8668)
    band(2.441,.07,.027,0xa37e68)
    band(H-.138,.171,.576,0x934333)
    band(H-.307,.127,.367,0x6c5849)
    for(let i=0;i<=24;i++)panel(W*i/24,3.957,.025,.079,1.096,cal)
  }
  for(const [i,[f,b,t,r,c,fg]] of locales.entries()){
    const x=W*f,w=W*b
    if(!detalle){
      box(x,3.733,.139,w,1.139,.271,c)
      if(i===1)toldo(g,x,3.218,w,0xd6672e,false,.829)
      if(i===2)panel(x,2.887,.071,w-.153,.392,cal)
      if(i===5)g.ring(x,3.723,.288,w*.411,.293,.058,rojo)
    }else{
      label(t,x,3.974,.318,w*.83,.243,i===5?azul:fg)
      label(r,x,3.598,.321,w*.886,.327,fg)
      if(i===2){
        label('SUPER HAMBURGUESAS',x,2.89,.097,w*.897,.169,rojo)
        panel(x+.886,1.417,.373,.728,1.517,cal,'gastronomia')
      }
      if(i===5)label('PAN Y GALLETAS',x,3.29,.319,w*.716,.125,azul)
      if(i===3)for(let j=0;j<3;j++)g.ring(x+(j-1)*.484,3.319,.323,0,0,.151,j%2?rosa:arena,9)
      if(i===6)banderola(g,x-1.219,3.682,'Coca Cola','rojo',false,1.422)
      for(const s of lados)panel(x+s*w*.313,1.512,.169,w*.136,2.642,0x966451,'madera')
    }
    vano(g,detalle,x,w*.739,2.717,nogal,i===1||i===5?'abarrotes':i===3?'porton':'gastronomia')
  }
}

// Las dos primeras casas tienen el mismo perfil de toldo. Las lonas
// conservan las divisiones de los negocios, incluso junto al pasaje.
function cecbolPagador(g,detalle){
  const {W,H,band,panel,label}=g
  if(!detalle){
    zocalo(g,1.227,0xc49f85,'baldosa')
    band(.232,.184,.041,nogal)
    band(H-.068,.119,.354,nogal)
    band(H-.287,.208,.124,0x954834)
    panel(W*.154,4.106,.017,W*.287,1.443,0xf2efdd)
  }else{
    label('Cecbol',W*.151,4.376,.024,W*.246,.544,azul)
    label('OPERADOR EN',W*.151,3.918,.027,W*.193,.207,azul)
    label('MAQUINARIA PESADA',W*.151,3.644,.027,W*.238,.209,azul)
    label('BAZAR',W*.536,2.89,.045,W*.085,.213,rojo)
    banderola(g,W*.765,3.495,'COLUMBIA','blanco',false,1.247)
    banderola(g,W*.765,4.241,'REPOSTERÍA','naranja',false,1.247)
    for(const f of [.241,.478,.739]){
      panel(W*f,1.365,.116,.562,1.484,cal,'afiches')
      panel(W*f,2.451,.127,.489,.479,rojo)
    }
  }
  for(const [f,b,c,m] of [[.115,.199,azul,'abarrotes'],[.357,.204,salmon,'gastronomia'],
    [.534,.071,0,'madera'],[.659,.145,rosa,'cortinaMetal'],[.872,.203,salmon,'abarrotes']]){
    const x=W*f
    vano(g,detalle,x,W*b-.292,2.654,nogal,m)
    if(!detalle&&c)toldo(g,x,3.289,W*b+.134,c,false,1.264)
  }
}

function verdeJuninPagador(g,detalle){
  const {W,H,band,box,panel,label}=g
  const pino=0x588578
  if(!detalle){
    zocalo(g,3.277,0xe6dfcf,'cemento')
    band(.424,.633,.052,0x987965)
    band(H-.111,.166,.338,pino)
    band(3.751,.213,.256,pino)
    panel(W*.795,5.749,.026,1.539,1.644,0x984e3c,'ladrillo')
    panel(W*.421,5.749,.026,1.283,1.572,0xd5d5c7,'espejo')
    box(W*.388,3.008,.154,W*.179,.786,.298,negro)
    panel(W*.574,3.518,.082,W*.19,.338,cal)
    for(const [f,c] of [[.137,salmon],[.59,verde],[.844,salmon]])toldo(g,W*f,3.267,W*.242,c,false,1.246)
  }else{
    g.frame(W*.795,5.749,.149,1.566,1.667,cal,.08)
    g.frame(W*.421,5.749,.123,1.281,1.572,cal,.082)
    for(let j=-2;j<3;j++)panel(W*.421+j*.215,5.749,.067,.033,1.587,cal)
    for(let j=-3;j<4;j++)panel(W*.421,5.749+j*.192,.068,1.28,.033,cal)
    label('BINGO',W*.388,3.038,.312,W*.161,.459,oro)
    label('EXPRESS',W*.574,3.508,.093,W*.164,.252,verde)
    label('EXPRESS',W*.59,2.871,1.252,W*.169,.14,cal)
    banderola(g,W*.956,3.911,'SALUD','blanco',false,1.388)
  }
  ventana(g,detalle,W*.16,5.752,1.343,1.635,nogal,'visillo')
  for(const [f,b,m] of [[.137,.186,'cortinaMetal'],[.388,.165,'malla'],[.59,.176,'libros'],[.844,.192,'abarrotes']])
    vano(g,detalle,W*f,W*b,2.539,hierro,m)
}

function galeriaCenterPagador(g,detalle){
  const {W,H,panel,label,box}=g,x=W*.359
  if(!detalle){
    zocalo(g,1.008,0x886654)
    g.band(H-.094,.154,.349,0xb8a891)
    box(x,3.843,.192,W*.611,1.377,.355,azul)
    panel(x,3.426,.378,W*.611,.48,cal)
    panel(x,1.587,.033,W*.248,2.927,0x28211e)
    panel(x,1.463,.039,W*.174,2.352,0x584337)
    panel(x,1.285,.054,W*.126,1.726,0xb59f8b,'malla')
    for(const s of lados)g.quad([x+s*W*.124,.219,.076],[x+s*W*.07,.51,.062],
      [x+s*W*.07,2.492,.062],[x+s*W*.124,3.041,.076],0x715549)
    toldo(g,W*.832,3.323,W*.291,salmon,false,1.293)
    panel(W*.835,3.714,.088,W*.266,.619,cal)
  }else{
    label('GALERÍA',x,4.317,.392,W*.219,.262,cal)
    label('CENTER 2000',x,3.951,.395,W*.531,.439,oro)
    label('FOTOGRAFÍA Y FILMACIONES',x,3.419,.396,W*.533,.216,rojo)
    label('REPOSTERÍA',W*.835,3.697,.11,W*.242,.252,rojo)
    for(const [i,t] of ['FILMACIONES','FOTO EXPRESS','ESTUDIO','MONTES','NOTARÍA','FOTOGRAFÍA'].entries()){
      const a=x+(i<3?-1:1)*W*.215,y=2.689-(i%3)*.809
      box(a,y,.159,W*.158,.796,.259,i%2?negro:cal)
      label(t,a,y+.189,.295,W*.147,.166,i%2?oro:rojo)
      if(i%2){
        panel(a,y-.147,.295,.651,.311,cal)
        g.ring(a,y-.152,.302,0,0,.126,negro)
      }else panel(a,y-.153,.299,W*.138,.369,cal,'afiches')
    }
    box(W*.1,.749,.413,.707,1.152,.105,negro)
    panel(W*.1,.571,.469,.643,.731,cal,'afiches')
    label('FOTO',W*.1,1.123,.479,.626,.226,oro)
  }
  vano(g,detalle,W*.831,W*.236,2.778,nogal,'cortinaMetal')
}

function luzPagador(g,detalle){
  const {W,H,panel,label,band,ring}=g
  if(!detalle){
    zocalo(g,.691,0x9e8c76)
    band(H-.092,.173,.421,0xaf7457)
    band(H-.31,.181,.234,0xd0c3ab)
    band(4.416,.139,.164,0xded6c3)
    ring(W*.817,5.869,.034,0,0,.393,0x41454a,16)
    ring(W*.817,5.869,.073,.396,.389,.141,cal,16)
    panel(W*.338,3.171,.131,W*.118,.646,azul)
    panel(W*.205,3.12,.158,W*.131,.631,cal)
    panel(W*.585,3.594,.163,W*.107,.629,rojo)
    panel(W*.925,3.584,.172,W*.112,.548,cal)
  }else{
    label('COCHABAMBA',W*.205,3.139,.179,W*.113,.331,nogal)
    label('entel',W*.338,3.162,.151,W*.059,.319,cal)
    label('SNACK LUZ',W*.585,3.589,.177,W*.098,.297,cal)
    label('REPOSTERÍA',W*.925,3.566,.189,W*.094,.247,rojo)
    label('REPOSTERÍA',W*.484,2.808,1.251,W*.074,.142,cal)
    panel(W*.277,1.575,.208,.612,1.934,cal,'abarrotes')
    for(const s of lados)panel(W*.205+s*1.119,1.488,.145,.426,2.423,0xbb8263,'madera')
    g.grille(W*.817,1.455,.196,1.689,2.566,.218,negro)
  }
  for(const f of [.055,.224,.429,.598,.724,.928]){
    const b=f===.429?.738:1.121
    ventana(g,detalle,W*f,5.835,b,1.756,nogal,'visillo')
    if(detalle)g.frame(W*f,5.826,.131,b+.174,1.879,0xded1bd,.083)
  }
  for(const [f,b,c,m] of [[.056,.097,azul,'cortinaMetal'],[.205,.104,0,'malla'],
    [.338,.089,0,'abarrotes'],[.484,.077,rosa,'abarrotes'],[.585,.089,salmon,'gastronomia'],
    [.723,.074,salmon,'cortinaMetal'],[.817,.072,rosa,'porton'],[.925,.086,salmon,'gastronomia']]){
    const x=W*f
    vano(g,detalle,x,W*b,2.623,nogal,m)
    if(c&&!detalle)toldo(g,x,3.201,W*b+.393,c,false,1.244)
    if(f!==.585&&f!==.925)ventana(g,detalle,x,3.873,W*b*.706,.519,hierro,'oficina',.035,4)
  }
}

export const fotosPagador={
  fotoJunin,impactoPagador,restaurantPagador,snacksPagador,
  cecbolPagador,verdeJuninPagador,galeriaCenterPagador,luzPagador,
}
