import { ventana } from './carpinteria'
import { banderola, toldo } from './localesCentro'
import { miradorCurvo } from './edificiosOctubre'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { vidrios } from './octubreNortePiezas'

const rojo=0xb73b32,azul=0x244e7c,oro=0xe1ad45
const chapa=0x8d837a,coral=0xda7d5c,crema=0xe5c5a5

// Al sur de Bolívar las marcas de ropa y telefonía están pintadas en el
// revoque a todo el alto del muro. Los portones quedan intercalados.
function coloniaPagador(g,detalle){
  const {W,H,panel,label,ring,band}=g
  const fondos=[[.055,.105,0xe4ba71],[.218,.134,coral],[.465,.238,0xe99580],
    [.394,.091,0x354f94],[.549,.083,cal],[.666,.146,0x28242a]]
  if(!detalle){
    zocalo(g,.586,0x847965,'cemento')
    band(H-.065,.126,.601,chapa)
    band(H-.221,.197,.176,0x9b8064)
    for(const [f,b,c] of fondos)panel(W*f,1.944,.018+(f===.465?0:.009),W*b,f===.465||f<.33?3.472:2.994,c,'estuco')
    ring(W*.551,2.273,.077,0,0,.634,0x367aaa)
    ring(W*.406,2.094,.072,.51,.441,.032,cal)
    panel(W*.825,2.91,.075,W*.136,.685,0xb7cbde)
    panel(W*.826,2.943,.089,W*.077,.619,cal,'ropa')
    panel(W*.058,2.635,.151,W*.063,.534,hierro)
  }else{
    label('BAZAR    COLONIA',W*.462,3.574,.051,W*.214,.262,nogal)
    label('entel',W*.551,2.283,.091,W*.058,.437,cal)
    label('tigo',W*.406,2.109,.089,.874,.329,cal)
    label('OVIO',W*.666,2.882,.047,W*.127,.541,cal)
    label('jeans',W*.692,2.448,.048,W*.077,.236,cal)
    label('BLESSING',W*.665,1.491,.048,W*.132,.409,cal)
    label('CLASSIC JEANS',W*.67,1.066,.049,W*.109,.17,cal)
    label('OVIO   BLESSING',W*.823,3.08,.102,W*.113,.14,hierro)
    for(const f of [.198,.464,.825])g.grille(W*f,1.508,.227,W*(f<.6?.078:.111),2.616,.221,rojo)
    for(let j=0;j<21;j++)g.box((j+.5)*W/21,H-.195,.226,.072,.145,.521,nogal)
    garabato(g,W*.104,W*.138,1.023,0x836d55,.083)
  }
  for(const [f,b,m] of [[.058,.062,'telas'],[.198,.081,'cortinaMetal'],[.302,.088,'cochera'],
    [.467,.076,'madera'],[.823,.118,'ropa'],[.955,.06,'celulares']])
    vano(g,detalle,W*f,W*b,f===.302?2.366:2.618,nogal,m)
}

function nuevaImagen(g,detalle){
  const {W,H,box,band,panel,quad,label}=g
  const rosa=0xd39f77,cobre=0x6d503d,persiana=0x356d54
  // El prisma central de espejo azul se pliega en cuatro caras.
  const perfil=[[.287,.448],[.433,.621],[.527,1.051],[.623,.668],[.766,.441]]
  if(!detalle){
    box(W*.5,4.998,.122,W,3.099,.278,0xb59679)
    band(3.416,.416,.494,0xb89b82)
    band(6.632,.293,.533,0xab8c71)
    box(W*.5,(H+6.797)/2,.194,W,H-6.797,.402,rosa)
    for(const y of [7.923,11.198,H-.474])band(y,.102,.455,crema)
    for(let j=1;j<perfil.length;j++){
      const [l,d]=perfil[j-1],[r,t]=perfil[j]
      quad([W*l,6.817,d],[W*r,6.817,t],[W*r,H-.184,t],[W*l,H-.184,d],j%2?0x32465e:0x25364d)
      quad([W*l,6.817,d],[W*r,6.817,t],[W*r,6.817,.291],[W*l,6.817,.291],crema)
      quad([W*l,H-.18,d],[W*r,H-.18,t],[W*r,H-.18,.291],[W*l,H-.18,.291],rosa)
    }
    for(const [f,d] of perfil)box(W*f,(H+6.571)/2,d,.049,H-6.966,.043,0x506079)
    for(const f of [.254,.759])panel(W*f,4.956,.274,W*.457,2.638,0xbea693,'espejo')
    box(W*.479,3.201,.544,W*.768,.077,1.134,0x916f61,.242)
    box(W*.479,2.989,1.077,W*.768,.135,.11,persiana)
    panel(W*.413,3.212,1.163,W*.411,.759,0xafc3bf)
    panel(W*.205,3.468,1.171,W*.243,.742,cal)
    for(const f of [.204,.834])panel(W*f,1.57,.172,W*.287,2.756,0x438e6a,'malla')
  }else{
    banderola(g,W*.083,4.412,'COMERCIAL NUEVA IMAGEN','oro',false,2.233)
    label('CAMPING',W*.206,3.581,1.193,W*.161,.193,hierro)
    label('ORURO',W*.206,3.316,1.196,W*.116,.144,hierro)
    label('COMERCIAL',W*.47,3.341,1.189,W*.235,.165,rojo)
    label('NUEVA IMAGEN',W*.469,3.039,1.191,W*.231,.211,azul)
    for(const s of lados)for(let j=0;j<15;j++){
      const x=W*(.5+s*(.172+.021*j))
      panel(x,1.541,.211,.033,2.759,persiana)
    }
    for(const y of [.541,2.48,2.859])panel(W*.5,y,.221,W*.941,.06,persiana)
    for(const j of [1,2,3]){
      const [f,d]=perfil[j]
      box(W*f,6.635,d*.521,.174,.264,d,0xa8896b)
    }
    for(const f of [.087,.501,.918])box(W*f,4.98,.342,.127,2.618,.144,cobre)
  }
  vano(g,detalle,W*.469,W*.5,2.726,cobre,'ropa')
  vano(g,detalle,W*.908,W*.11,2.79,cobre,'madera')
}

// Las persianas y los carteles de planta baja no siguen los ejes de las
// ventanas. La zapatería indica el zaguán y la escalera de la galería.
export function bajosUniverso(g,detalle,b,n,indice,rejas){
  const {W,panel,label,box}=g
  const reja=0x514139,piedra=0x827166
  const x=(indice+.5)*b
  if(!detalle){
    zocalo(g,.876,0x79655b)
    box(x,1.876,.048,1.743,3.473,.092,0x332923)
    panel(x,1.417,.102,1.493,2.524,0x775c46,'malla')
    panel(x,3.136,.116,1.539,.471,0x806452,'cristal')
    panel(x+.125,1.145,.158,.672,1.683,0x433835)
    panel(x+1.659,2.953,.142,1.144,1.489,0xe8dbbc)
    panel(x-1.235,2.297,.143,.559,.582,cal)
    for(const f of [.013,.292,.658,.962])box(W*f,4.167,.121,.091,8.098,.089,0x835344)
  }else{
    label('CALZADOS',x+1.659,3.414,.158,.926,.15,azul)
    label('AZALÉIA',x+1.659,3.165,.159,.846,.217,rojo)
    panel(x+1.659,2.669,.165,.792,.613,cal,'zapatos')
    label('BAÑO',x-1.235,2.423,.16,.487,.154,rojo)
    label('PÚBLICO',x-1.235,2.178,.161,.522,.141,azul)
    g.frame(x,1.851,.184,1.741,3.42,nogal,.071)
    for(let i=0;i<10;i++)panel(x+.125,.442+i*.121,.167,.646-i*.03,.049,0xab8362)
    banderola(g,x-b*.314,5.854,'UNIVERSO','marino',true)
    banderola(g,x-b*.314,7.565,'CENTRO COMERCIAL','marino',false,1.623)
    banderola(g,x-b*.314,3.807,'PENSIÓN UNIVERSO','rojo')
    panel(.412,3.342,.077,.757,.245,azul)
    label('BCP',.312,3.339,.091,.393,.166,cal)
    panel(.668,3.341,.09,.281,.245,oro)
    garabato(g,x+b*1.55,x+b*2.681,1.274,0x715139)
  }
  for(let j=0;j<n;j++){
    if(j===indice||j===indice+2)continue
    const x=(j+.5)*b,cerrada=j===indice+1||j===n-1
    if(cerrada){
      if(!detalle)panel(x,2.213,.057,1.661,2.529,0xb9a392,'cortinaMetal')
      else g.frame(x,2.189,.122,1.717,2.681,piedra,.103)
    }else{
      ventana(g,detalle,x,2.191,1.524,2.314,piedra,'visillo',.037)
      if(detalle){
        rejas(g,x,2.191,.192,1.556,2.395,reja)
        for(const a of lados)for(let i=0;i<7;i++)g.ring(x+(i-3)*.197,2.191+a*.948,.207,.071,.074,.014,reja,7)
      }
    }
  }
}

function urbanStop(g,detalle){
  const {W,H,box,panel,band,label,quad}=g
  const h=(H-3.715)/5,d=.532,oroViejo=0xe3c073
  if(!detalle){
    zocalo(g,3.596,0xc2bcb0,'azulejos')
    box(W/2,(H+3.692)/2,d*.5,W,H-3.692,d,cal)
    band(3.794,.227,.681,cal)
    band(H-.107,.185,.763,cal)
    box(W*.504,3.349,.447,W*.971,1.214,.912,0x2f3030)
    quad([W*.794-.961,3.347,.932],[W*.794,2.434,.932],[W*.794+.961,3.347,.932],[W*.794,4.26,.932],oroViejo)
  }else{
    label('urban',W*.504,3.378,.936,W*.283,.473,oroViejo)
    label('stop',W*.794,3.358,.957,1.386,.395,hierro)
    panel(W*.167,3.378,.928,W*.145,1.072,cal,'ropa')
    garabato(g,W*.182,W*.744,.76,0x5b6554,.171)
    for(const i of [1,2])panel(W*(.065+.69*i/3),1.466,.187,.083,2.553,0x766d67)
    label('6119',W*.805,2.396,.119,.272,.176,azul)
  }
  for(let i=0;i<5;i++){
    const y=3.715+h*i
    vidrios(g,detalle,W/2,y+h*.555,W-.103,h*(i?.704:.869),d+.051,0x92b9b0,false,7,0x345250)
    if(!detalle&&i){
      band(y+.073,.561,.665,cal)
      band(y+.13,.054,.696,0xab967a)
      for(const f of [.047,.951])box(W*f,y+.373,.364,.659,.281,.637,cal)
    }
  }
  vano(g,detalle,W*.416,W*.681,2.632,0xa89882,'cortinaMetal')
  vano(g,detalle,W*.888,W*.136,2.601,nogal,'madera')
}

function pollosPagador(g,detalle){
  const {W,H,box,panel,band,label,ring}=g
  if(!detalle){
    band(H-.087,.159,.442,chapa)
    zocalo(g,.909,0x868179)
    box(W*.244,3.143,.281,W*.476,.817,.557,cal)
    toldo(g,W*.757,3.127,W*.458,0x4a83af,true,1.251)
    for(const f of [.162,.345,.721])panel(W*f,1.541,.035,W*.168,2.662,0x403b32,'cristal')
    panel(W*.139,1.35,.12,W*.167,1.845,0xe6e1ce,'gastronomia')
  }else{
    banderola(g,W*.745,3.986,'MANACO','rojo',true)
    label('POLLOS PAGADOR',W*.239,3.286,.579,W*.406,.302,azul)
    for(const f of [.088,.382])ring(W*f,2.984,.575,.196,.079,.036,azul)
    panel(W*.424,1.019,.175,.571,1.659,cal)
    for(const [j,t] of ['PRESA','POLLOS','A LA','CANASTA'].entries())label(t,W*.424,1.624-j*.223,.192,.497,.121,rojo)
    for(let i=0;i<8;i++)panel(W*.28+i*.09,.337+i*.254,.086,.33,.087,0xb0a594)
    for(const f of [.265,.833])panel(W*f,1.423,.104,.079,2.55,0xd1cebf)
  }
  vano(g,detalle,W*.744,W*.404,2.671,chapa,'zapatos')
}

// La verja de la galería está en la misma alineación que la casa vecina.
// El retranqueo deja el balcón y las columnas al otro lado de los barrotes.
function occidente(g,detalle){
  const {W,H,p,box,panel,band,label,ring}=g
  const bronce=0xb66b3b,d=p.retiro
  if(!detalle){
    box(W*.5,.084,d/2,W,.139,d,0xc6b395)
    band(.446,.561,.107,0xac9383)
    for(const y of [1.041,4.673,8.547,H-.431])band(y,.192,.173,0xe2ac78)
    box(W*.497,2.593,.131,W*.251,5.063,.247,0x443d32)
    panel(W*.497,1.476,.267,W*.223,2.527,0x9b958e,'malla')
    for(const f of [.376,.636])g.round(W*f,.14,4.701,.527,.191,cal)
    box(W*.493,2.806,.493,W*.297,.122,1.029,0xe4aa65)
    box(W/2,2.541,d,W,.044,.084,hierro)
    for(const f of [.139,.471,.788])panel(W*f,9.504,.062,W*.103,1.184,0xbdc9ad,'espejo')
    panel(W*.494,9.622,.109,W*.354,2.166,0xc6c996,'espejo')
    for(const s of lados)box(W*(.495+s*.177),9.623,.177,.127,2.225,.294,bronce)
    for(const f of [.103,.265,.731,.847]){
      panel(W*f,3.43,.098,W*.103,2.498,0xb6bdab,'espejo')
      panel(W*f,6.594,.07,W*.11,2.013,0xa9957a,'espejo')
    }
    for(const f of [.257,.729]){
      panel(W*f,1.551,.351,W*.146,1.967,cal)
      ring(W*f,1.652,.381,.746,.728,.048,azul,17)
    }
  }else{
    panel(W*.503,4.947,1.648,W*.467,.429,0xf2dec6)
    label('CENTRO COMERCIAL OCCIDENTE',W*.503,4.942,1.667,W*.453,.323,0x854024)
    g.railing(W*.494,2.836,.941,W*.282,.949,0x756f61)
    for(const f of [.257,.729]){
      for(const [i,c] of [rojo,oro,0x518642].entries())panel(W*f,1.921-i*.199,.389,1.117,.192,c)
      label('OCCIDENTE',W*f,1.711,.409,1.246,.202,azul)
      label('ORURO',W*f,1.102,.41,.746,.149,azul)
    }
    const n=Math.ceil(W/.165)
    for(let i=0;i<n;i++){
      const x=(i+.5)*W/n,h=i%11===0?2.973:2.879
      panel(x,h/2+.108,d+.066,i%11===0?.06:.033,h,hierro)
      g.line(x-.027,h+.117,x,h+.218,d+.067,.036,hierro)
    }
    for(const y of [.286,.486,2.414,2.825])panel(W*.5,y,d+.081,W,.044,hierro)
    for(const f of [.167,.821])box(W*f,3.785,.124,.105,2.176,.164,0xd7b79d)
    panel(W*.499,9.501,.147,W*.096,1.826,0x889687,'oficina')
  }
  miradorCurvo(g,detalle,.219*W,.786*W,4.689,3.856,1.617,bronce,'oficina',.857)
  miradorCurvo(g,detalle,.217*W,.787*W,H-.683,.682,1.543,cal,'cortina',.103)
}

function casaVaqueros(g,detalle){
  const {W,H,panel,box,label,band}=g
  const c=0x665549,tiendas=[[.139,.077,'cortinaMetal'],[.286,.069,'cortinaMetal'],
    [.445,.08,'ropa'],[.596,.072,'malla'],[.744,.075,'cortinaMetal'],[.931,.065,'ropa']]
  if(!detalle){
    zocalo(g,.726,0x90826d)
    band(H-.093,.154,.326,0x8e674d)
    band(4.227,.064,.127,0x9d8a73)
    for(const f of [.087,.496,.676,.974])box(W*f,H*.49,.133,.093,H-.279,.081,c)
    panel(W*.285,1.547,.11,W*.067,2.563,0xadcb63,'cortinaMetal')
    panel(W*.286,3.496,.185,W*.139,.901,cal,'ropa')
    for(const [i,f] of [.445,.596,.744].entries()){
      box(W*f,3.654,.237,W*.123,.872,.379,i===2?0xbec8c9:azul)
      if(i!==1)panel(W*f,3.651,.437,W*.096,.606,rojo)
      else panel(W*f,3.338,.437,W*.12,.232,oro)
      toldo(g,W*f,3.169,W*.122,i===0?0x73abd3:0x3882bd,false,i===1?1.512:1.092)
    }
    panel(W*.882,5.724,.159,W*.081,1.296,cal,'ropa')
    for(const f of [.362,.521,.663,.821])panel(W*f,1.606,.036,.838,1.187,f<.6?rojo:azul)
    box(W*.931,3.153,.405,W*.084,.1,.849,0xaa957a,.065)
  }else{
    for(const f of [.445,.744])label('American Colt',W*f,3.663,.462,W*.093,.31,cal)
    label('Wrangler',W*.596,3.813,.462,W*.094,.35,oro)
    label('VAQUEROS INTERNACIONAL',W*.596,3.345,.463,W*.111,.123,azul)
    label('JEANS',W*.596,2.766,1.524,.98,.144,oro)
    label('WORKER',W*.14,2.078,.131,1.193,.266,azul)
    g.ring(W*.14,2.491,.129,.265,.291,.054,azul)
    g.grille(W*.596,1.589,.214,W*.072,2.63,.22,nogal)
    for(const [i,t] of ['LEE','HILFIGER','USAGUE','JEANS'].entries())label(t,W*[.362,.521,.663,.821][i],1.84,.096,.769,.183,cal)
    garabato(g,W*.803,W*.885,1.384,0x67564e,.123)
    for(const f of [.082,.307,.502,.667]){
      for(let j=0;j<4;j++){
        const x=W*f+j*.217,y=4.272-.061*j
        g.quad([x,y,.196],[x+.204,y,.198],[x+.13,y-.318,.254],[x+.086,y-.275,.237],j%2?azul:rojo)
      }
    }
  }
  vano(g,detalle,W*.044,.987,2.158,nogal,'madera')
  for(const [f,b,m] of tiendas)vano(g,detalle,W*f,W*b,2.776,0x7b715e,m)
  for(const f of [.046,.144,.285,.433,.585,.73,.882])ventana(g,detalle,W*f,5.827,1.311,1.385,c,'visillo',.034,3)
}

export const galeriasPagador={coloniaPagador,nuevaImagen,urbanStop,pollosPagador,occidente,casaVaqueros}
