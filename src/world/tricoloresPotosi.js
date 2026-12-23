import { cal, hierro, lados, garabato, vano } from './potosiNorteCasas'
import { cajaLuz, chapas } from './potosiCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { lajas } from './rodriguezPiezas'

const gris=0x737673, plomo=0x585c59, blanco=0xe6dfcc
const caravista=0xe8bfa6, sillar=0xb7a894, pardo=0x886348
const ladrillo=0xb3613f, ocre=0xd5995d, acero=0x313b48, cristal=0x6e88a6

function carpinteriaGris(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    g.mosaico(W*.5,1.871,.011,W,3.716,0xcfc6ae,'piedra',1.671,1.219)
    band(3.661,.244,.783,0xad9e88)
    band(H-.163,.215,.931,0xa09c87)
    box(W/2,5.648,.339,W,3.841,.722,0x8f8173)
    g.mosaico(W/2,4.211,.706,W,1.226,caravista,'ladrillo',1.823,1.219)
    box(W*.521,5.875,.705,W*.964,1.996,.081,0x967757)
    band(4.924,.147,.871,0xc0ae96)
    for(const f of [.026,.346,.657,.973]){
      box(W*f,5.632,.771,.364,3.577,.146,0xae9e88)
      panel(W*f,5.615,.854,.348,3.493,sillar,'baldosa')
    }
  }
  for(const [f,b,n] of [[.173,.246,4],[.389,.096,2],[.726,.141,2]]){
    const a=W*f,w=W*b
    vano(g,detalle,a,w,2.977,plomo,'porton',0x848c89)
    if(detalle){
      panel(a,1.621,.081,w,2.942,gris)
      for(let i=0;i<n;i++){
        const t=a+w*((i+.5)/n-.5)
        for(let j=0;j<4;j++){
          g.frame(t,.528+j*.726,.123,w/n-.153,.593,plomo,.049,.046)
          panel(t,.528+j*.726,.127,w/n-.191,.548,0x86847d)
        }
      }
    }
  }
  for(const f of [.549,.899]){
    const a=W*f
    ventana(g,detalle,a,1.927,1.434,1.423,plomo,'visillo',.058,4)
    if(detalle){
      rejas(g,a,1.921,.208,1.453,1.461,plomo)
      for(const y of [1.41,1.74,2.038,2.344])panel(a,y,.216,1.425,.033,gris)
    }
  }
  for(const f of [.187,.501,.816]){
    const x=W*f,b=.261*W,y=5.964
    ventana(g,detalle,x,y,b,1.891,gris,'visillo',.74,4)
    if(detalle){
      panel(x,y-.016,.825,b,.047,plomo)
      if(f===.187){
        panel(x,y,.86,b*.466,1.816,0xd3b394,'madera')
        for(const s of lados)panel(x+s*b*.218,y,.879,.041,1.793,pardo)
      }
    }
  }
  if(detalle){
    cajaLuz(g,.33*W,1.829,.09)
    panel(.328*W,.851,.078,.321,.516,0x7d4233)
    for(let i=0;i<11;i++)box(i*W*.087+.416,3.476,.369,.058,.09,.723,0x695a44)
  }
}

// Los estandartes cuelgan de dos ventanas distintas. La curva de cada
// pliegue termina a una altura diferente sobre el piso inferior.
function estandarte(g,x,y,d,ancho,alto,signo){
  const colores=signo<0?[0xbc2830,0xecb333,0x137149]:[0x166845,0xeab533,0xb72d35]
  function p(i,j){
    const f=i/12,v=j/6
    return [x+(f-.5)*ancho+signo*.147*v,y-v*(alto+.086*Math.sin(f*9.2)),
      d+.113*Math.sin(f*13.6+v*1.34)+.23*v*v]
  }
  g.box(x,y+.018,d,ancho+.156,.048,.053,hierro)
  for(let i=0;i<12;i++)for(let j=0;j<6;j++){
    g.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),colores[i>>2])
  }
}

function cajaTricolor(g,detalle){
  const {W,H,box,panel,band}=g
  const centro=.457*W,base=3.276, quiebre=12.662
  if(!detalle){
    g.mosaico(W*.5,1.725,.017,W,3.296,0xd7cfbe,'baldosa',1.688,1.522)
    box(W*.5,(base+H)/2,.366,W,H-base,.708,ocre)
    for(const y of [base,quiebre,H-.123])band(y,.235,.935,y===base?blanco:0xae6f3a)
    for(const y of [quiebre+.406,H-.389])band(y,.098,.876,0xc0833e)
  }
  for(const [f,b] of [[.183,.321],[.472,.194]]){
    const a=W*f,w=W*b
    vano(g,detalle,a,w,2.873,acero,'cochera',0x4c4242)
    if(detalle){
      rejas(g,a,1.651,.194,w,2.929,hierro)
      for(const s of lados){
        g.line(a-w*.466,1.626,a,1.626+s*1.148,.21,.041,hierro)
        g.line(a+w*.466,1.626,a,1.626+s*1.148,.21,.041,hierro)
      }
    }
  }
  ventana(g,detalle,W*.795,2.029,.31*W,1.934,hierro,'visillo',.068,4)
  if(detalle)rejas(g,W*.793,2.031,.237,.319*W,1.949,hierro)
  for(const s of lados){
    const a=centro+s*(s===1?.271:.237)*W, b=(s===1?.367:.309)*W
    for(const [y,h] of [[4.941,2.024],[8.203,2.108],[11.402,1.867],[13.979,1.344]])
      ventana(g,detalle,a,y,b,h,0x5c3830,'cortina',.746,5)
    const copete=g.plano(centro,1.598,centro+s*1.013,.741)
    const ancho=copete.W
    if(!detalle){
      copete.panel(ancho/2,(base+H)/2,0,ancho,H-base,cristal,'espejo')
      for(const y of [base,quiebre,H-.119])
        copete.box(ancho/2,y,.061,ancho+.059,.228,.158,0xaf713d)
    }else{
      for(let j=0;j<8;j++){
        const y=base+.824+j*1.318
        copete.panel(ancho/2,y,.031,ancho,.055,acero)
      }
      for(const x of [.026,ancho-.023])copete.panel(x,(base+H)/2,.041,.053,H-base,acero)
      estandarte(g,a,13.727,1.113,1.528,5.44,s)
    }
  }
  if(!detalle){
    for(const y of [base,H-.038])g.quad([centro-1.033,y,.712],[centro+1.033,y,.712],
      [centro,y,1.638],[centro,y,1.638],sillar)
    box(centro,(H+base)/2,1.583,.094,H-base,.126,acero)
  }
}

const tonos=[0x907965,0xbaa387,0xae745b,0x976654,0x827762]
function tiendaGranillo(g,detalle){
  const {W,H,panel,box,band}=g
  const x=W*.661
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xe2b66e,'estuco',1.883,1.269)
    g.mosaico(W*.5,H-.69,.033,W,1.267,0xc79b5f,'cemento',2.1,1.28)
    band(H-.064,.107,.208,cal)
    band(H-1.321,.143,.131,0xb89766)
    for(let i=0;i<=16;i++)box((i+.03)*W/16.06,H-.693,.054,.063,1.291,.058,0xf1ddaf)
    band(.561,.91,.056,sillar)
    panel(.214*W,1.553,.094,W*.311,2.843,0xb38043)
    panel(x,1.571,.081,1.382,2.843,0x382c27)
    panel(x+.379,.841,.112,.514,1.361,0x866340,'abarrotes')
    for(const f of [.05,.384,.551,.772])box(W*f,1.613,.083,.312,3.005,.163,0x936f54)
  }else{
    for(const f of [.05,.384,.551,.772])lajas(g,W*f-.151,W*f+.151,.174,2.911,.177,tonos,.289)
    lajas(g,.797*W,W,.168,.867,.069,tonos,.421)
    lajas(g,.406*W,W*.54,.168,.867,.08,tonos,.371)
    for(const f of [.113,.216,.31])panel(f*W,1.601,.103,.016,2.719,pardo)
    panel(W*.216,2.101,.113,W*.313,.017,pardo)
    garabato(g,W*.063,W*.284,.658,0x634443,.119)
    garabato(g,W*.807,W*.971,.861,0x644e34,.084)
    for(let j=0;j<8;j++){
      const a=x-.524+j*.147
      panel(a,2.366+.043*Math.cos(j),.149,.151,.365,0xe7d5cb,'telas')
    }
    for(const s of lados)box(x+s*.574,1.483,.121,.153,2.724,.249,pardo)
    panel(x,2.824,.192,1.178,.383,pardo,'madera')
    box(x,1.184,.184,.924,.077,.213,0x714531)
    box(x,.14,.348,1.637,.071,.664,sillar)
    for(const s of lados)box(x+s*.389,.308,.398,.047,.236,.049,hierro)
    box(x,.464,.409,1.004,.098,.217,plomo)
    panel(W*.427,.656,.207,.27,.428,0x9b473c)
  }
  ventana(g,detalle,W*.469,2.096,1.189,1.492,pardo,'visillo',.08,3)
  if(detalle)rejas(g,W*.469,2.092,.193,1.175,1.476,0x623925)
}

function chapasSaracho(g,detalle){
  const {W,box,panel}=g
  const x=W*.9
  chapas(g,detalle,0,.827*W,2.954,.249,true)
  vano(g,detalle,x,W*.146,2.672,hierro,'porton',0x337696,.233)
  if(!detalle){
    // Se ve de canto la viga del patio y, al fondo, un cerramiento bajo.
    box(W*.5,.074,-5.891,W,.119,11.93,0x94745b)
    box(W*.5,1.921,-10.91,W,3.804,.174,0xd1c7ab)
    for(const f of [.073,.857]){
      box(W*f,7.342,-6.58,.188,.397,12.345,blanco)
      box(W*f,6.04,-6.58,.179,.26,12.332,blanco)
      for(const z of [-.373,-10.852])box(W*f,3.794,z,.236,7.432,.436,blanco)
    }
    box(W*.465,7.361,-.394,W*.794,.332,.272,blanco)
    box(W*.951,3.488,-3.546,.302,6.915,7.301,blanco)
  }else{
    for(let i=0;i<17;i++)panel(W*(.024+.048*i),1.574,.274,.214,2.638,i%4?0x9c786a:0x94816f,'metal')
    for(let i=0;i<12;i++){
      const a=i*-1.073
      for(const f of [.073,.857])box(W*f,6.647,a-.647,.125,.13,1.67,0x967d60,i%2?.874:-.874)
    }
    for(let i=0;i<3;i++)box(W*(.15+.342*i),1.807,.295,.132,3.572,.112,ladrillo)
    garabato(g,.846*W,W-.134,1.251,hierro,.347)
  }
}

export const casasTricolorPotosi={carpinteriaGris,cajaTricolor,tiendaGranillo,chapasSaracho}
