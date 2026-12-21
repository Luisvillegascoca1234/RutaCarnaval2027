import { losasOchava } from './losasOchava'
import { cubiertaOchava } from './cubiertaOchava'
import { cal,hierro,garabato,lados } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const roble=0x4f302d, nogal=0x653b35, pizarra=0x4f4a49
const base=0x80483b, liston=0xc2894e, tiza=0xeee5d3

function puertaFajas(g,detalle,x,b){
  const {panel,frame,box}=g
  if(!detalle){
    panel(x,1.49,.071,b+.125,2.782,roble)
    panel(x,1.496,.089,b,2.713,0x7d4231,'madera')
  }else{
    for(const s of lados)for(let i=0;i<6;i++){
      const u=x+s*b*.249,y=.392+i*.438
      frame(u,y,.158,b*.422,.31,roble,.046,.081)
      panel(u,y,.104,b*.411,.31,nogal)
    }
    box(x,1.458,.134,.061,2.688,.053,roble)
    g.ring(x-.111,1.432,.192,.047,.047,.021,0xccb879)
  }
}

function postigo(g,detalle,x,b){
  const {panel,box}=g
  if(!detalle){
    panel(x,1.963,.048,b+.193,1.627,roble)
    panel(x,1.957,.068,b,1.526,0x683c36,'cortinaMetal')
    box(x,1.113,.089,b+.339,.149,.202,tiza)
  }else{
    for(let i=0;i<12;i++)box(x,1.254+i*.106,.094,b,.097,.073,nogal,.156)
    for(let i=-5;i<=5;i++)panel(x+b*i/11,2.611,.118,.033,.197,roble)
  }
}

function fajasDeCaro(g,detalle){
  const {W,H,p,box,panel}=g
  const caro=p.calle==='CARO',chaflan=p.ochava
  const {losa}=losasOchava(g,chaflan||caro,chaflan||!caro,.381)
  cubiertaOchava(g,detalle,chaflan||caro,chaflan||!caro,roble,0xad9b8f,
    {pendiente:.381,chapa:true,d:.234,alto:.713,avance:3.211,fascia:roble})
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,tiza,'estuco',2.762,3.23)
    losa(.963,.049,.87,base,0)
    for(const y of [2.888,3.987,H-.431])losa(y,.041,.091,liston,0)
    losa(H-.084,.194,.147,cal,0)
  }
  if(chaflan){
    puertaFajas(g,detalle,W/2,1.307)
    if(detalle){
      g.ring(W*.174,2.287,.052,0,0,.127,pizarra)
      panel(W*.163,2.293,.062,.143,.083,cal)
    }
  }else{
    const puerta=caro?.642:.418
    postigo(g,detalle,W*(caro?.301:.709),caro?1.515:1.709)
    puertaFajas(g,detalle,W*puerta,1.532)
    if(detalle){
      garabato(g,.052*W,.242*W,1.316,caro?0xb55d50:0x444139,.064)
      garabato(g,.771*W,.963*W,1.219,caro?0x38647a:0x346644,.073)
      if(caro){
        box(W-.049,H/2,.093,.084,H,.11,roble)
        cajaLuz(g,.947*W,1.184,.07)
      }else{
        panel(W*.334,3.215,.057,.324,.231,0xb1ab95)
        box(W*.651,3.993,.109,.237,.064,.123,hierro)
      }
    }
  }
}
export const fajasDeLaEsquina={fajasDeCaro}
