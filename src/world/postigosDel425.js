import { cal, garabato, hierro, lados } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { sillares } from './aldanaPiedra'

const musgo=0x585d4c, blanco=0xe1d7c5, roble=0x7f5e44, sillar=0xaa937b
const tabaco=0x89715f, gris=0x8b8980, grana=0x733d41

function mirador435(g,detalle){
  const {W,H,box,panel,band}=g
  const d=.719
  if(!detalle){
    box(W*.5,(H+2.844)/2,d*.5,W,H-2.844,d,0xe4ddc8)
    band(H-.075,.15,1.066,0xb2a181)
    band(H-.172,.082,.895,gris)
    g.mosaico(W/2,1.477,.015,W,2.749,0xcdbcad,'piedra',1.827,1.32)
    g.mosaico(W/2,4.868,d+.013,W,4.031,0xe2dfd2,'estuco',1.672,2.311)
  }else{
    sillares(g,0,W,.161,2.61,[0xa09583,0xb4a492,0xb4a28b],.035,.383)
    garabato(g,W*.241,W*.426,1.021,0x4c4953,.093)
    garabato(g,W*.576,W*.924,1.373,0x434051,.102)
    g.label('435',W*.289,2.813,.115,.372,.227,hierro)
    for(let j=0;j<11;j++){
      const a=W*(.437+.258*g.r()),y=H-1.134+.371*g.r()
      g.line(a,y,a+.066,y+.085*g.r(),d+.043,.084,tabaco)
    }
    box(.092,4.777,d+.127,.057,4.203,.072,gris)
    for(let k=0;k<3;k++){
      g.line(.106,H-.389-.071*k,W*.497,H-.741-.118*k,d+.155,.025,hierro)
      g.line(W*.497,H-.741-.118*k,W,H-.193-.108*k,d+.159,.022,hierro)
    }
  }
  puertaVieja(g,detalle,W*.243,1.517,2.441,blanco,.128)
  ventana(g,detalle,W*.704,2.023,1.725,1.005,blanco,'cortina',.124,3)
  if(detalle){
    for(let j=0;j<4;j++)box(.7*W+(j-1.5)*.544,1.376,.224,.238,.36,.277,0xac9b87)
    cajaLuz(g,W*.077,1.87,.188)
    for(const s of lados)panel(W*.703+s*.493,2.13,.223,.043,.772,musgo)
  }
  for(const f of [.262,.694]){
    const x=W*f
    ventana(g,detalle,x,4.973,1.387,1.141,roble,'cristal',d+.065,3)
    if(!detalle){
      g.frame(x,4.973,d+.158,1.534,1.262,musgo,.074,.105)
      box(x,4.262,d+.183,1.782,.099,.357,sillar)
    }
  }
}

function puerta425(g,detalle){
  const {W,H,box,panel,band}=g
  const x=.495*W
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xeee8dc,'estuco',2.591,3.253)
    band(H-.079,.176,.249,0xb4a58b)
    band(H-.232,.072,.144,0x7b6450)
    box(x,1.477,.089,1.451,2.661,.106,grana)
    panel(x,2.624,.149,1.428,.296,0x372d2f,'cristal')
    for(const s of lados){
      const a=x+s*.364
      panel(a,1.878,.15,.589,1.063,0xb8afa1,'cristal')
      g.frame(a,1.877,.207,.579,1.043,grana,.053,.067)
    }
  }else{
    g.frame(x,1.462,.187,1.476,2.681,blanco,.09,.16)
    box(x,1.297,.169,.054,2.247,.041,grana)
    box(x+.078,1.183,.187,.143,.046,.07,0xa5a59c)
    for(const s of lados){
      const a=x+.364*s
      for(let i=-1;i<=1;i++){
        const v=1.882+i*.329
        for(const j of lados){
          g.line(a-.279,v,a,v+.129*j,.223,.028,hierro)
          g.line(a+.279,v,a,v+.129*j,.223,.029,hierro)
          g.line(a+.184*j,v-.192,a+.184*j,v+.193,.236,.021,hierro)
        }
      }
    }
    g.ring(x,3.195,.083,0,0,.157,0x274136,17)
    g.label('425',x,3.193,.101,.225,.106,0xe7cf65)
    const a=W*.314
    cajaLuz(g,a,1.674,.088)
    box(a,H*.5+.874,.104,.031,H-1.877,.041,gris)
    box(x-.885,3.239,.083,.031,2.212,.046,hierro)
    box(x-.885,3.316,.151,.057,.19,.127,0x625946)
    box(.821*W,H-.899,.098,.042,1.645,.064,gris)
    box(.821*W,H-1.748,.138,.107,.214,.122,0x6f3c3c)
    for(const [u,v] of [[.081,.237],[.663,.951]]){
      garabato(g,W*u,W*v,1.089,0x6d777e,.076)
    }
    for(let i=0;i<33;i++){
      const u=.679+.31*g.r(),v=.669-.466*g.r()
      g.line(W*u,v,W*u+.196,v+.15*g.r(),.054,.119,i%3?0xbba794:0x9f8b74)
    }
  }
}

export const postigosDel425={mirador435,puerta425}
