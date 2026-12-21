import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal,garabato,hierro,lados,vano,zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'

const nogal=0x663e2a, guinda=0x7d3e37, pino=0xa87347, gris=0x998c7e
const marfil=0xe3d6bc, sillar=0xbea388, ceniza=0x958e7f, ocre=0xa77d4d

// En la esquina con Herrera se repite un friso de piezas esmaltadas
// debajo de cada ventana. Las dos hojas del garaje dibujan espigas.
function cenefaDeSoria(g,detalle){
  const {W,H,p,box,band,panel}=g, herrera=p.calle==='HERRERA'
  const base=3.377, h=(H-base)/3, vuelo=.388
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,p.color,'estuco',3.113,2.918)
    box(W/2,(H+base)/2,.166,W,H-base,.431,p.color)
    band(base-.102,.227,.463,0x938c7c)
    band(H-.107,.181,.533,gris)
    zocalo(g,.432,gris,'cemento',.033)
    for(const f of [.019,.985])box(f*W,H/2,.246,.237,H,.46,ceniza)
  }
  for(const [i,[f,w]] of (herrera?[[.164,2.86],[.538,3.28],[.863,2.53]]:[[.338,3.31],[.738,2.374]]).entries()){
    const x=f*W
    for(let j=0;j<3;j++){
      const y=base+h*(.524+j)
      ventana(g,detalle,x,y,w,1.454,nogal,'cortina',vuelo+.055,w>2.67?4:3)
      if(!detalle){
        box(x,y-.953,vuelo+.097,w*.696,.309,.127,0xcdbc9c)
        for(let k=0;k<2;k++)panel(x,y-.614+.633*k,vuelo+.191,w,.029,hierro)
      }else{
        const n=Math.ceil(w/1.102)
        for(let k=-n;k<=n;k++){
          const a=x+k*.235
          g.ring(a,y-.956,vuelo+.178,0,0,.098,(i+k)%2?0x5b737d:ocre,4)
          g.ring(a,y-.956,vuelo+.193,0,0,.038,marfil,4)
        }
      }
    }
  }
  if(herrera){
    const x=.68*W
    vano(g,detalle,x,2.963,2.847,nogal,'porton',pino)
    puertaVieja(g,detalle,.077*W,1.318,2.639,pino,.107)
    if(detalle){
      for(const s of lados){
        for(let j=0;j<7;j++){
          const a=x+s*(.226+j*.163)
          g.line(a,1.748,a+.248*s,2.127,.186,.036,hierro)
          g.line(a,2.19,a,2.912,.186,.039,hierro)
        }
        g.line(x,1.376,x+1.423*s,.245,.187,.049,hierro)
        for(let j=0;j<3;j++)g.line(x+j*.322*s,2.171,x+(1.393+j*.011)*s,1.086+.29*j,.189,.052,hierro)
      }
      panel(x,2.163,.184,2.952,.069,hierro)
    }
  }else{
    const x=.304*W
    vano(g,detalle,x,1.652,2.642,nogal,'madera',guinda)
    if(detalle){
      for(const s of lados)for(let i=0;i<7;i++)
        g.line(x,.877+.243*i,x+s*.796,.39+.243*i,.202,.061,hierro)
      garabato(g,.475*W,.665*W,.94,0x507755)
      cajaLuz(g,x+.972,1.86,.058)
      panel(x,3.059,.139,1.683,.177,marfil)
    }
  }
  for(const [f,w] of herrera?[[.337,2.284],[.928,1.243]]:[[.776,1.824]]){
    const x=f*W
    ventana(g,detalle,x,1.943,w,1.842,guinda,'cortina',.086,3)
    if(detalle){
      rejas(g,x,1.943,.218,w,1.844,guinda)
      for(let k=-1;k<=1;k++)g.ring(x+k*.343,1.944,.231,.224,.372,.024,0x917c5a,10)
    }
  }
  if(detalle)box(W*.25,H/2,.521,.074,H,.093,marfil)
}

// Vanos altos bajo una sola chapa. El zócalo rojo sube por las
// jambas y las dos hojas de cada balcón bajo llegan hasta el suelo.
function cuarteronesDeSoria(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0xddcab1,'estuco',3.126,2.78)
    g.mosaico(W/2,.582,.032,W,.942,0xa46b55,'piedra',2.418,1.48)
    band(1.062,.144,.133,guinda)
    band(H-.226,.1,.181,sillar)
    band(H-.078,.132,.46,0x97775a)
  }
  for(const [i,f] of [.093,.282,.497,.678,.876].entries()){
    const x=f*W,b=i===2||i===4?1.251:1.405
    if(!detalle){
      box(x,2.016,.068,b+.383,3.581,.15,marfil)
      panel(x,2.028,.155,b,3.271,0x764238,'madera')
      panel(x,3.398,.174,b-.101,.411,0xba9d70,'cristal')
      if(i!==2&&i!==4)panel(x,1.947,.181,b-.113,2.265,cal,'visillo')
      box(x,.397,.169,b+.258,.173,.43,guinda)
    }else{
      g.frame(x,1.814,.215,b-.092,2.703,nogal,.063,.059)
      box(x,1.982,.206,.081,3.323,.047,guinda)
      for(const s of lados){
        const a=x+s*b*.247
        panel(a,3.387,.196,.041,.449,nogal)
        if(i===2||i===4)g.frame(a,1.797,.241,b*.365,2.441,guinda,.038,.048)
        else{
          panel(a,1.945,.196,.044,2.251,guinda)
          for(const y of [1.263,1.681,2.103,2.537,2.96])panel(a,y,.215,b*.48,.056,guinda)
        }
      }
    }
  }
  if(detalle){
    garabato(g,W*.335,W*.431,1.608,0x663833,.047)
    cajaLuz(g,.836*W,1.362,.032)
  }
}

function arcoDoradoSoria(g,detalle){
  const {W,H,box,panel,band,p}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,p.color,'estuco',2.281,3.441)
    zocalo(g,.674,0xb9a286,'piedra',.037)
    band(.788,.128,.126,0x985549)
    band(H-.479,.094,.186,sillar)
    band(H-.216,.319,.36,0xac9278)
    band(H-.069,.082,.514,0x897564)
    if(!p.final)g.mosaico(.466*W,H+.182,-.154,.907*W,.444,0xd58867,'ladrillo',1.485,.748)
  }
  if(!p.final){
    const x=.685*W
    puertaVieja(g,detalle,x,1.306,3.094,guinda,.118)
    if(!detalle){
      panel(x,1.731,.066,1.762,3.438,0x9c5144)
      panel(x,3.084,.178,1.246,.429,0x8f7360,'visillo')
    }else{
      garabato(g,.153*W,.49*W,1.265,0x527677,.086)
      garabato(g,.791*W,.939*W,1.61,0x735e59,.064)
      for(let j=-1;j<=1;j++)panel(x+.321*j,3.099,.218,.045,.429,nogal)
    }
    return
  }
  const x=W*.803
  puertaVieja(g,detalle,W*.277,1.437,3.196,0x673227,.104)
  puertaVieja(g,detalle,x,1.434,2.97,pino,.182)
  if(!detalle){
    panel(W*.277,1.804,.079,1.903,3.469,0xa65949)
    g.arch(x,3.17,.185,.797,.637,.236,0xa75d47,pino,19,.093)
    g.arch(x,3.158,.225,.567,.457,.073,nogal,0x986d3e,16,.091)
    for(const s of lados){
      const a=x+s*.872
      box(a,1.644,.083,.262,3.054,.188,0xa75d47)
      box(a,3.123,.143,.369,.107,.309,guinda)
      box(a,.542,.139,.373,.947,.311,gris)
    }
  }else{
    garabato(g,.438*W,.655*W,1.243,0x645443,.064)
    for(let j=0;j<10;j++)panel(.16, .436+j*.411,.067,j%2?.381:.238,.411,j%2?0x995848:0xedd5bc)
    for(const s of lados)g.frame(x+s*.338,1.517,.296,.539,2.119,ocre,.046,.069)
    panel(x,3.327,.257,.049,.492,guinda)
    g.arch(x,3.176,.239,.751,.599,.055,guinda,null)
  }
}
export const casasDeLosPostigos={cenefaDeSoria,cuarteronesDeSoria,arcoDoradoSoria}
