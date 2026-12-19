import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
const lados=[-1,1],cal=0xf3eee4,cafe=0x6a4031,rojo=0x9a3329,hierro=0x493e38

function casaRodriguez(g,detalle){
  const {W,H,p,band,panel,box}=g
  const n=Math.max(1,Math.round(W/5.12)),b=W/n
  if(!detalle) {
    band(.587,1.041,.069,0xab9f91)
    band(H-.098,.163,.128,0xb6a796)
    band(H-.961,.088,.081,p.color)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    if(i===1){
      if(!detalle) {
        panel(x,1.432,.074,1.388,2.624,0x996648,'madera')
        g.frame(x,1.427,.18,1.4,2.646,0xddcdb6)
      }
    }else{
      ventana(g,detalle,x,1.923,b*.339,1.207,0xb1a193,'visillo',.087)
      if(detalle)for(let k=-2;k<=2;k++)box(x,1.923+k*.221,.177,b*.349,.041,.04,hierro)
    }
  }
}

function galponRodriguez(g,detalle){
  const {W,H,box,band,panel,quad,line}=g
  const n=Math.max(1,Math.round(W/4.249)),b=W/n
  if(!detalle){
    band(1.832,3.51,.036,0xead4c9)
    band(3.59,.051,.073,0xc37a5e)
    band(.41,.633,.078,0xa59c91)
    band(H-.152,.213,.247,0xb7afa6)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    ventana(g,detalle,x,5.511,b*.524,1.243,cafe,'visillo',.053,3)
    if(i%3===1){
      if(!detalle)panel(x,1.538,.076,1.32,2.875,0xac7c61,'madera')
    }else{
      ventana(g,detalle,x,2.176,b*.458,1.268,cafe,'visillo',.072,3)
      if(detalle)rejas(g,x,2.176,.166,b*.458,1.274)
    }
  }
  if(g.p.ochava) {
    if(!detalle){
      panel(W/2,1.566,.263,W*.638,2.824,0x99604b,'porton')
      quad([0,3.021,.152],[W,3.021,.152],[W*.5,4.427,.152],[W*.5,4.427,.152],0xaf855b)
      for(const k of lados){
        const s=W/2+k*(W*.5+.16)
        quad([s,3.106,.021],[s,3.106,.846],[W*.5,4.586,.846],[W*.5,4.586,.022],0x79958c)
        line(s,3.103,W*.5,4.586,.856,.092,cal)
      }
    }else g.lamp(W*.5,3.792,.457)
  }
}

function flores(g,detalle){
  const {W,H,p,panel,band,label,box}=g
  const n=p.ochava?1:Math.round(W/3.784),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++) {
      for(const y of [H*.251,H*.748])panel((i+.5)*b,y,.018,b,H*.501,0xdfc9b7,'ladrillo')
      panel((i+.5)*b,.689,.047,b,1.203,0x958674,'piedra')
    }
    band(1.249,.118,.171,0xaa9b85)
    band(H-.126,.181,.214,0xb58e67)
    band(H-.992,.173,.229,0xc7a782)
  }
  if(p.ochava) {
    if(!detalle){
      panel(W/2,1.487,.088,W*.642,2.828,cal,'repuestos')
      g.frame(W/2,1.493,.173,W*.647,2.849,0x7b4830)
      box(W/2,3.388,.161,W*.837,.935,.289,0x91c3af)
    }else{
      label('AUTO PARTES',W/2,3.622,.317,W*.756,.207,0x405844)
      label('Flores',W*.51,3.253,.318,W*.704,.419,0x23496d)
      for(const s of lados)box(W*(.5+.376*s),.862,.334,.279,1.349,.316,0xc9bda7)
    }
    return
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    if(i%3===1){
      if(!detalle)panel(x,1.751,.117,b*.419,3.252,0x895548,'madera')
    }else{
      ventana(g,detalle,x,2.488,b*.357,2.095,cafe,'visillo',.114)
      if(detalle)rejas(g,x,2.484,.219,b*.359,2.121)
    }
  }
}

// Esquina de Velasco. El vidrio verde sube dos plantas sin antepecho y
// gira por el ochavo. Encima se ven las vigas del remate a dos aguas.
function vidrioRodriguez(g,detalle) {
  const {W,H,p,band,panel,box,quad,line}=g
  const n=p.ochava?1:Math.max(2,Math.round(W/5.17)),b=W/n
  if(!detalle) {
    for(let i=0;i<n*2;i++)for(let j=0;j<6;j++)
      panel(W*(i+.5)/(n*2),H*(j+.5)/6,.009,W/(2*n),H/6,0xefdbd1,'ladrillo')
    band(3.721,.714,.68,0xb56248)
    band(10.972,.766,.583,0xac583e)
    band(.449,.734,.079,0x8f857c)
    band(H-.194,.214,.425,0x654133)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5),cristal=p.ochava||i%3!==1
    if(!detalle) {
      panel(x,1.948,.085,b*.862,1.056,0x659393,'verde')
      if(cristal){
        for(const m of lados)panel(x+b*m*.234,7.31,.578,b*.466,6.503,0xe4f4e8,'verde')
        box(x,7.297,.624,.083,6.5,.119,0x35514d)
        for(const s of lados)box(x+s*b*.477,7.236,.362,.104,6.53,.643,0x57625b)
      }else for(let j=0;j<2;j++)ventana(g,false,x,5.503+j*3.317,b*.61,2.045,cafe,'cristal')
      box(x,12.833,.207,b-.345,3.004,.491,0xdbab80)
      panel(x,12.803,.473,b*.622,2.47,0xddd1c9,'cristal')
    }else{
      g.grille(x,1.944,.159,b*.871,1.088,.484,0x344946)
      if(cristal)for(const j of [4.324,7.366,10.298])panel(x,j,.693,b*.971,.058,0x334543)
      for(const s of lados)box(x+s*b*.4,12.784,.531,.246,3.24,.384,0xe7bd99)
    }
  }
  if(p.ochava){
    if(!detalle){
      quad([0,H,.061],[W,H,.061],[W/2,H+1.647,.061],[W/2,H+1.647,.061],0xc19670)
      for(const s of lados)line(W/2,H+1.74,W/2+s*W*.542,H-.09,.32,.204,cafe)
      panel(W/2,H+.548,.096,.776,.809,0x36515c)
    }
  }
}

export const edificiosRodriguez={flores,casaRodriguez,galponRodriguez,vidrioRodriguez}
