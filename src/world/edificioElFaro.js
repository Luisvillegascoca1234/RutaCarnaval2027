import { ventana } from './carpinteria'
import { cajaLuz } from './potosiCasas'
import { cal,garabato,hierro,lados,zocalo } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'

const anil=0x45556c, hueso=0xe4dbcd, vino=0x914c52, plomo=0x59606a
const marfil=0xebe6d7, blanco=0xf1ece4, granate=0x833544

// Una torre entre tres calles. El cuerpo de vidrio cae sobre el
// garaje en Soria. En ambas medianeras se ven los patios de luz
// y detrás, hacia la Diagonal, dos miradores rojos de distinta salida.
function costado(g,detalle,norte){
  const {W,H,panel,box}=g
  const x=W*(norte?.557:.423)
  if(!detalle){
    box(x,H*.602,.314,2.636,H*.803,.642,blanco)
    panel(x,H*.599,.651,1.938,H*.772,anil)
    box(W*(norte?.171:.829),H-.469,.088,W*.341,.971,.216,granate)
  }
  for(let i=0;i<7;i++){
    const y=7.013+i*3.016
    if(!detalle){
      panel(W/2,y,.032,W,.047,0xb49f8e)
      box(x,y,.691,2.297,.27,.336,marfil)
    }
    ventana(g,detalle,x,y+1.439,1.697,2.417,marfil,'cristal',.709,3)
  }
}

function miradores(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    panel(W/2,H*.603,.028,W,H*.794,vino)
    box(.457*W,H-.406,.081,.904*W,.853,.202,granate)
  }
  for(const [f,b,d] of [[.209,.392,1.862],[.586,.33,.431],[.849,.213,.713]]){
    const x=f*W,w=b*W, pie=6.414
    if(!detalle){
      box(x,(pie+H)/2,d/2,w,H-pie,d,vino)
      for(const s of lados)box(x+s*(w-.179)/2,(H+pie)/2,d/2,.236,H-pie,d+.174,hueso)
    }
    for(let j=0;j<7;j++){
      const y=8.566+3.016*j
      ventana(g,detalle,x,y,w-.415,1.779,marfil,'visillo',d+.047,Math.ceil(w/.726))
      if(!detalle)box(x,y-.958,d+.127,w-.336,.171,.218,hueso)
      if(d>1){
        const aux=g.plano(x+w/2,d,x+w/2,.312)
        ventana(aux,detalle,.677,y,1.114,1.78,marfil,'visillo',.083,2)
      }
    }
  }
}

function tiendas(g,detalle){
  const {W,box,panel,label}=g
  const z=.297,x=.613*W
  if(!detalle){
    panel(W*.158,1.709,.093,W*.268,3.132,0x6a3931,'cochera')
    box(W*.158,3.369,.138,W*.299,.191,.519,vino)
  }
  for(const [i,u] of [.493,.823].entries()){
    const t=u*W,b=W*(i?.296:.314)
    if(!detalle){
      panel(t,1.611,.077,b+.118,2.96,hierro)
      if(i===0){
        panel(t,1.593,.107,b,2.819,0xc3bd92,'abarrotes')
        panel(t,2.993,.147,b,.113,0xe1743a)
      }else{
        panel(t,1.621,.099,b,2.863,0x86b9c4,'visillo')
        panel(t-b*.274,1.602,.113,b*.404,2.826,0x968972,'cristal')
      }
    }else{
      for(let k=-7;k<=7;k++)panel(t,1.617+k*.193,z,b,.032,hierro)
      for(const a of [-.397,-.186,.186,.397])box(t+a*b,1.588,z,.043,2.898,.062,hierro)
      if(i===0){
        for(let j=0;j<3;j++){
          panel(t+b*(j-1)*.308,1.037,z-.031,b*.291,.618,[0x899444,0x246b9d,0x8b9147][j])
          label('TARJETAS',t+b*(j-1)*.308,1.065,z-.012,b*.211,.115,cal)
        }
      }else{
        panel(t,1.766,z-.074,.947,1.448,0x26535c)
        for(let j=0;j<7;j++)panel(t,1.307+j*.133,z-.068,.651,.092,0xd4c9a7)
        label('EN VENTA',t,2.366,z-.051,.839,.116,cal)
      }
    }
  }
  if(detalle){
    label('Edif. El Faro',x+.027,3.452,.223,3.923,.314,hierro)
    label('Edif. El Faro',x,3.473,.252,3.914,.316,0xb3bbc1)
    cajaLuz(g,.311*W,1.626,.076)
  }
}

function edificioElFaro(g,detalle){
  const {W,H,box,panel}=g, fondo=16.431
  if(!detalle){
    box(W/2,H/2,-fondo/2,W,H,fondo,blanco)
    box(W*.47,H+.886,-7.677,4.331,1.873,4.647,marfil)
    box(W*.47,H+1.891,-7.677,4.607,.191,4.913,plomo)
    box(W*.158,(H+3.58)/2,.38,W*.289,H-3.58,.847,marfil)
    panel(W*.157,(H+3.761)/2,.835,W*.276,H-3.761,0x9ba6b1,'espejo')
    box(W*.015,H/2,.43,.294,H,.831,vino)
    box(W*.311,(H+3.552)/2,.388,.283,H-3.552,.961,vino)
    box(W*.621,H-.492,.139,W*.722,1.021,.279,vino)
    box(.519*W,13.333,.106,W*.929,.582,.233,vino)
  }
  tiendas(g,detalle)
  for(let j=0;j<8;j++){
    const y=5.55+3.016*j
    for(const f of [.486,.829]){
      const x=f*W,b=.239*W
      ventana(g,detalle,x,y,b,1.798,hueso,'visillo',.062,4)
      if(!detalle)box(x,y-1.01,.144,b+.207,.182,.357,vino)
      else for(const h of [-.305,-.732])panel(x,y+h,.224,b,.047,hueso)
    }
    if(!detalle){
      for(const h of [-1.461,-.181,.75])box(.158*W,y+h,.851,.28*W,.114,.129,plomo)
      box(.157*W,y,.878,.074,3.02,.126,marfil)
    }
  }
  costado(g.plano(0,-fondo,0,0),detalle,true)
  costado(g.plano(W,0,W,-fondo),detalle,false)
  miradores(g.plano(W,-fondo,0,-fondo),detalle)
}

function muroJuntoAlFaro(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,0xe4a382,'ladrillo',2.028,1.422)
    zocalo(g,.462,0x948275,'cemento',.036)
    for(const f of [.032,.427,.917])box(W*f,H/2,.062,.179,H,.16,0xb5a590)
    g.band(H-.144,.293,.174,0xa79179)
    g.panel(W*.576,1.441,.056,.992,2.481,0x854c3c,'madera')
  }else{
    g.frame(W*.576,1.441,.162,.972,2.481,0x774534,.052,.049)
    cajaLuz(g,.819*W,1.56,.146)
    for(const f of [.032,.427,.917])for(const s of lados)box(W*f+.059*s,H+.325,-.141,.027,.696,.033,hierro)
  }
}

function marcosAltosSoria(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    box(W/2,5.121,.321,W,H-3.063,.697,0xbeae8e)
    g.mosaico(W/2,4.239,.686,W,1.426,0xe1d7bc,'estuco',2.718,2.213)
    g.band(3.498,.139,.711,0xad9983)
    g.band(H-.154,.207,.761,hueso)
    zocalo(g,.532,0xa29881,'cemento')
  }
  for(const s of lados){
    const x=W*(.5+s*.384)
    if(!detalle)panel(x,1.54,.057,1.117,2.867,0x77463a,'madera')
    else g.frame(x,1.54,.134,1.151,2.868,0x604136,.087,.076)
    ventana(g,detalle,W*(.5+s*.232),5.581,.419*W,1.268,0x604136,'cortina',.716,5)
  }
  ventana(g,detalle,W/2,1.823,.36*W,1.742,0x654e3e,'visillo',.056,4)
  if(detalle){
    rejas(g,W/2,1.823,.227,.36*W,1.736,hierro)
    garabato(g,.044,.902,1.69,0xb9744e)
  }
}
export const torreSobreLaDiagonal={edificioElFaro,muroJuntoAlFaro,marcosAltosSoria}
