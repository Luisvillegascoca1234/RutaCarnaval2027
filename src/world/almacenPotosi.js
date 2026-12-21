import { ventana } from './carpinteria'
import { cal, garabato, hierro, lados, zocalo, vano } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { sillares } from './aldanaPiedra'
import { colgante } from './potosiCasas'
import { toldo } from './localesCentro'

const grana=0x84362c, barro=0x945039, sillar=0x88725d, rubi=0xbb3028
const piedra=0xbca78e, marfil=0xe5d8ba, tiza=0xeae3d3

// Las cinco aberturas intermedias comparten dintel y zócalo, pero
// alternan luz, anchura y altura del travesaño de madera.
function dintelesPotosi(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,marfil,'estuco',3.098,2.969)
    zocalo(g,1.063,sillar)
    for(const y of [H-1.069,H-.123]){
      band(y,.097,.194,grana)
      band(y+.081,.051,.143,piedra)
    }
    band(1.226,.085,.072,0x7e898a)
  }else{
    sillares(g,0,W,.146,1.059,[0x866d57,0xab9177,0xa28a70],.025,.51)
    garabato(g,W*.361,W*.577,1.43,0x994f3c,.042)
    garabato(g,W*.713,W*.796,1.798,0x4d7a84,.051)
    garabato(g,W*.919,W*.995,1.89,0x605555,.066)
    panel(W*.335,.822,.093,.493,.423,0xd7c496,'malla')
    const f=g.plano(W*.455,.134,W*.455,1.012)
    box(W*.459,4.497,.66,.036,1.931,.045,0x715235,-.429)
    f.flag(.351,4.014,.023,.519,1.386,[0xda3928,0xf2c237,0x258044])
  }
  for(const [i,[f,b]] of [[.116,2.526],[.317,1.273],[.44,1.243],[.612,1.305],[.81,1.31],[.934,.822]].entries()){
    const x=W*f
    if(!detalle){
      box(x,3.323,.109,b+.293,.108,.235,barro)
      box(x,3.241,.071,b+.18,.084,.154,piedra)
    }
    if(i===2||i===4||i===5){
      ventana(g,detalle,x,2.143,b,1.356,grana,'cristal',.071,2)
      if(detalle){
        for(let j=0;j<6;j++)panel(x,1.541+j*.234,.213,b+.123,.061,grana)
        for(const s of lados)panel(x+s*.315,2.127,.21,.041,1.356,grana)
      }
    }else{
      vano(g,detalle,x,b,2.713,barro,i?'porton':'cochera',grana,.092)
      if(detalle&&i){
        for(const u of [-1,0,1])panel(x+u*b*.306,2.664,.201,b*.286,.362,0x423f32,'cristal')
        if(i===1){
          box(x,3.056,.414,1.65,.072,.832,0xba8e62,.201)
          for(let k=0;k<10;k++)box(x-.709+k*.153,3.057,.424,.132,.092,.857,0x936144,.201)
        }
      }
    }
  }
}

function almacenPotosi(g,detalle){
  const {W,H,box,band,panel,label}=g
  const a=.237*W
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xbcb2a0,'cemento',2.875,2.061)
    for(let i=0;i<10;i++)panel(W/2,.196+i*.44,.013,W,.016,0x8c8474)
    for(const s of lados)box(W*.5+s*(W*.5-.084),2.264,.087,.159,4.392,.169,0xc6bbab)
    band(4.089,.119,.187,0xd8c9ae)
    band(H-.086,.122,.277,0xc9bda4)
    band(.574,1.017,.032,rubi)
    band(1.247,.156,.036,0xcd342f)
    panel(a,1.467,.086,1.813,2.653,0xcca659,'abarrotes')
    box(a,.56,.251,1.827,.846,.518,0x992926)
    toldo(g,a,3.166,2.165,0xf6c331,false,1.276)
  }else{
    g.ring(W*.075,2.229,.048,0,0,.34,rubi,18)
    label('Coca',W*.075,2.229,.061,.602,.19,tiza)
    for(const y of [2.923,3.036])box(a,y,1.303-(y-2.846)*3.482,2.129,.045,.057,0xc29421)
    for(let i=0;i<9;i++)panel(a+(i-4)*.203,1.429,.177,.037,2.499,0x846647)
    panel(a,1.017,.181,1.823,.048,0xc9a058)
    panel(a,.58,.514,1.659,.571,0xab332d,'abarrotes')
    for(const f of [.403,.907]){
      const x=W*f
      box(x,2.795,.045,.095,.092,.104,hierro)
      box(x,2.692,.163,.216,.126,.244,cal)
    }
    colgante(g,W*.483,3.434,1.19,.761,cal,(lado,x,y,d)=>{
      lado.label('ENGLISH',x,y,d,1.105,.236,0xbc694d)
      lado.panel(x,y-.273,d,.98,.074,0x494850)
    })
    colgante(g,W*.792,3.11,1.044,.532,tiza,(lado,x,y,d)=>{
      lado.label('FOTOCOPIAS',x,y-.068,d,.997,.17,0xb33129)
      lado.label('SERVICIO DE',x,y+.129,d,.802,.089,0x576f4a)
    })
    panel(W*.498,1.449,.168,.38,2.524,0x302520)
    panel(W*.552,2.048,.178,.159,.257,tiza)
  }
  vano(g,detalle,W*.531,1.325,2.578,grana,'madera',0x913f35,.08)
  puertaVieja(g,detalle,W*.797,1.133,2.563,0x823626,.079)
}

export const casasAlmacenPotosi={dintelesPotosi,almacenPotosi}
