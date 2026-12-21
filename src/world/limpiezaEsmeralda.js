import { ventana } from './carpinteria'
import { cal, garabato, hierro, lados, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { puestoDulces } from './teatroImperio'
import { cajaLuz } from './potosiCasas'
import { saliente } from './rodriguezPiezas'

const tinto=0x8c352d, roble=0x744132,oliva=0x718763, hueso=0xdacad4
const acero=0x767265, naranja=0xd39764, marron=0x774630

// El portón rojo abre a un solar, entre el bloque sin revocar y el
// paño verde de la casa de limpieza. Sólo lleva un poste de ladrillo.
function chapaEsmeralda(g,detalle){
  const {W,H,box,panel}=g
  const ancho=W-.451
  if(!detalle){
    box(W/2,.099,-3.807,W,.119,7.643,0x8f8375)
    box(W-.225,H*.5,-.207,.449,H,.468,0xb15c45)
    g.mosaico(W-.225,H*.5,.034,.447,H,0xedaf90,'ladrillo',1.557,1.317)
    box(ancho/2,1.696,.008,ancho,3.238,.094,tinto)
    box(W/2,1.865,-7.279,W,3.73,.346,0x966855)
    box(W*.551,1.721,-4.083,W*.86,3.293,.17,0x795744)
    const t=g.plano(W-.046,0,W-.046,-8.669)
    t.mosaico(t.W/2,7.462,.002,t.W,14.924,0xdb9773,'ladrillo',2.419,1.508)
    for(let j=0;j<4;j++)t.panel(t.W/2,3.361+j*3.697,.006,t.W,.174,0xaa947d)
  }else{
    for(let j=0;j<=4;j++)panel(j*.25*ancho,1.713,.059,.021,3.218,0x813027)
    box(ancho*.499,1.687,.076,.053,3.326,.058,0x702921)
    g.frame(ancho*.669,1.276,.077,ancho*.329,2.276,0x6f302b,.047,.036)
    box(ancho*.547,1.111,.093,.164,.046,.038,hierro)
    garabato(g,ancho*.55,ancho*.966,1.366,0x4b3930,.097)
    for(const f of [.917,.966]){
      box(f*W,H+.702,-.151,.024,1.414,.029,0x663b2a)
      for(let i=0;i<5;i++)box(f*W,H+.077+i*.251,-.186,.234,.023,.027,hierro)
    }
  }
}

function limpiezaEsmeralda(g,detalle){
  const {W,H,box,band,panel,label,line}=g
  const a=W*.286,u=W*.714,verde=0x86a572
  if(!detalle){
    g.mosaico(.461*W,H/2,.011,.922*W,H,0xebdfc5,'baldosa',2.36,2.124)
    panel(.939*W,H/2,.018,.122*W,H,verde,'estuco')
    band(H-.118,.152,.184,oliva)
    band(.556,.943,.022,oliva)
    band(1.04,.071,.037,0x805948)
    panel(a,1.616,.057,1.812,2.934,0xb8b7a3,'metal')
    for(const s of lados)box(a+s*.96,1.612,.046,.07,3.059,.153,0xbfa27d)
    box(a,3.15,.106,1.971,.08,.195,0xbea887)
    box(a,.148,.142,2.111,.098,.28,0x9b8670)
    box(.103*W,H-.826,.096,.081,1.201,.184,acero)
  }else{
    for(let j=-1;j<=1;j++)panel(u+j*.45,2.085,.195,.054,1.814,0xbdb6a8)
    for(let i=-2;i<=2;i++)box(a+.309*i,1.625,.068,.023,2.916,.036,0x817461)
    const izq='LIMPIEZA'
    for(let i=0;i<izq.length;i++)label(izq[i],a+(i-3.5)*.198,2.321+.255*Math.cos((i-3.5)*.455),.117,.212,.298,tinto)
    label('LA ESMERALDA',a,1.824,.122,1.666,.221,0x3f715d)
    label('LIMPIEZA EN SECO',a,1.495,.124,1.627,.105,roble)
    panel(.463*W,1.826,.063,.318,.537,0xcebfba,'afiches')
    garabato(g,.401*W,.607*W,1.284,0xa77564,.047)
    for(let j=0;j<8;j++){
      const x=W*(.884+g.r()*.095)
      panel(x,1.761+2.147*g.r(),.04,.117+.189*g.r(),.071+.159*g.r(),0xac956f)
    }
    for(const [h,f] of [[4.231,.045],[4.261,.213],[4.327,.151]]){
      line(.112,h,W*.469,h-.341-f,.156,.019,hierro)
      line(W*.469,h-.341-f,W-.154,h+.093,.156,.019,hierro)
    }
    saliente(g,.091*W,3.863,1.318,.928,0xefe6cc,t=>{
      t.label('LA ESMERALDA',t.W/2,4.101,.013,1.271,.161,0x356765)
      t.label('Limpieza de ropa',t.W/2,3.865,.013,1.163,.119,hierro)
      t.label('en seco',t.W/2,3.669,.013,.746,.115,hierro)
    })
  }
  ventana(g,detalle,u,2.093,1.571,1.876,0x898275,'visillo',.072,3)
  if(detalle){
    for(let j=0;j<3;j++)panel(u,1.732+j*.437,.159,1.572,.039,0x888375)
    box(.864*W,2.032,.167,.316,.451,.034,0x816644)
  }
  puestoDulces(g,detalle,W*.855,0x2a4e72)
}

// Las pilastras están curvadas tanto en el zócalo como en el borde
// superior. La puerta ancha tiene cuatro paños, las laterales dos.
function ocresDelFarol(g,detalle){
  const {W,H,box,panel,band,round}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,naranja,'estuco',3.355,1.743)
    zocalo(g,.671,0x9e4735,'estuco')
    for(const [y,h] of [[.823,.076],[3.926,.112],[H-.071,.141]])band(y,h,.126,0x944a34)
    for(const x of [.702*W,.949*W]){
      round(x,.126,H,-.076,.312,naranja,.312,12)
      for(const [y,h,c] of [[.12,.653,0x9b4932],[.778,.083,roble],[3.844,.116,tinto],[H-.136,.142,tinto]])round(x,y,y+h,-.076,.34,c,.34,12)
    }
  }else{
    const x=W*.321
    panel(x,1.594,.041,.98,.73,0x466486,'estuco')
    g.label('entel',x-.061,1.597,.076,.684,.247,cal)
    panel(x+.066,1.974,.048,.823,.171,0xb3936b,'estuco')
    cajaLuz(g,x,.747,.14)
    garabato(g,x-.404,x+.404,1.176,0x9c8269,.061)
    garabato(g,W*.806,W*.977,1.76,0x4f7073,.146)
    saliente(g,W*.532,3.879,.63,1.012,0x685743,t=>{
      t.panel(t.W/2,3.859,.009,.551,.894,0x785745,'afiches')
    })
    g.line(.102*W,3.954,W*.703,3.789,.248,.033,0x634333)
  }
  for(const [f,b] of [[.124,1.061],[.526,1.69],[.826,.932]]){
    puertaVieja(g,detalle,f*W,b,3.022,tinto,.061,3)
    if(detalle){
      for(let j=-3;j<=3;j++)panel(f*W+j*b*.129,2.872,.163,.041,.399,marron)
      panel(f*W,2.867,.169,b,.032,hueso)
      if(f===.526)g.label('S C S',f*W,1.142,.178,1.488,.436,hierro)
    }
  }
}

export const comerciosEsmeralda={chapaEsmeralda,limpiezaEsmeralda,ocresDelFarol}
