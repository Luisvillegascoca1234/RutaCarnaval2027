import { garabato, lados } from './potosiNorteCasas'
import { cubiertaOchava } from './cubiertaOchava'
import { losasOchava } from './losasOchava'

const cal=0xeee9db, vino=0x85383a, hierro=0x452b2a, ocre=0xd4a041
const rojo=0x733334, tierra=0x9f7c64, fondo=0x514035

function postigoVino(g,detalle,x,b,puerta,reja){
  const {panel,box}=g
  const h=puerta?2.711:1.814,y=2.87-h/2
  if(!detalle){
    panel(x,y,.033,b+.164,h+.1,0x4d342a)
    box(x,y,.067,b,h,.064,rojo)
    box(x,2.865-h,.107,b+.234,.093,.219,tierra)
    for(const s of lados)box(x+s*(b+.121)*.5,y,.069,.123,h+.186,.144,0xcebdac)
  }else{
    const n=puerta?4:3
    for(let j=0;j<n;j++){
      const a=x+b*((j+.5)/n-.5)
      box(a,y,.131,b/n-.028,h-.035,.043,j%2?vino:0x81363a)
      if(reja)panel(a,y+h*.111,.157,b/n-.056,h*.68,0xd8b7a4,'visillo')
    }
    if(reja){
      for(let j=0;j<8;j++){
        const a=x+b*(j/7-.5)
        box(a,y,.204,.029,h,.042,0xbc8e73)
        if(j%2===0)box(a,y+h*.39,.242,.028,.357,.04,0x99493c)
      }
      for(let k=-1;k<=1;k++)box(x,y+k*.371*h,.222,b,.041,.05,0xb56654)
    }else{
      for(const s of lados)box(x+s*.094,1.136,.188,.052,.088,.078,0xc19661)
    }
    box(x,y,.134,.035,h,.074,hierro)
  }
}

// La esquina suroeste de Herrera, con la puerta sobre la diagonal.
// La chapa cubre los tres paños y se corta en las dos limatesas.
function ochavaDeCal(g,detalle){
  const {W,H,p,box,panel,label}=g
  const seis=p.calle==='6 DE OCTUBRE', giro=p.ochava
  const izq=giro||!seis, der=seis||giro, pendiente=.482
  const perfil=losasOchava(g,izq,der,pendiente)
  cubiertaOchava(g,detalle,izq,der,0x867868,0xa7a6a0,{chapa:true,d:.463,alto:1.13,avance:3.021,pendiente,fascia:fondo})
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,p.color,'estuco',3.677,2.075)
    if(!giro&&!seis)g.mosaico(.632*W,2.47,.014,.736*W,3.43,cal,'estuco',3.454,2.678)
    perfil.losa(.817,.027,.749,0x93434a,0)
    perfil.losa(.864,.079,.098,vino,0)
    perfil.losa(H-.272,.248,.131,0x76533e,0)
  }else{
    for(let j=0;j<Math.ceil(5*W);j++){
      const x=.128+(W-.256)*g.r(),y=.077+g.r()*.657
      panel(x,y,.032,.037+g.r()*.097,.026+g.r()*.047,j%2?0xb17b66:0xa06554)
    }
  }
  if(giro){
    postigoVino(g,detalle,W*.516,W*.657,true,false)
    if(detalle){
      g.lamp(.224,3.084,.614)
      box(.221,3.151,.126,.11,.397,.235,hierro)
      panel(W*.811,3.493,.109,.591,.81,cal)
      g.ring(W*.811,3.632,.118,.194,.199,.039,0xbc3d39,18)
      g.line(W*.811-.136,3.773,W*.811+.131,3.494,.128,.039,0xbb3d39)
      label('E',W*.811,3.632,.121,.142,.176,hierro)
      label('TODA LA',W*.811,3.303,.123,.41,.082,hierro)
      label('CUADRA',W*.811,3.193,.126,.484,.086,hierro)
    }
  }else if(seis){
    postigoVino(g,detalle,W*.644,1.522,false,false)
    if(detalle){
      garabato(g,.048*W,.493*W,1.339,0x766959)
      for(let j=0;j<32;j++)panel(.196+W*.437*g.r(),.938+1.416*g.r(),.026,.153*g.r(),.058,0xbfad98)
      box(W-.188,H*.5,.104,.081,H,.099,0x857263)
    }
  }else{
    postigoVino(g,detalle,W*.379,1.244,false,true)
    postigoVino(g,detalle,W*.807,1.568,true,true)
    if(!detalle){
      panel(W*.125,1.448,.023,.234*W,1.261,0xb0a794,'afiches')
      panel(W*.124,1.337,.027,.251*W,1.036,0x877b69,'estuco')
    }else{
      for(let j=0;j<46;j++){
        const x=.11+W*.224*g.r(),y=.963+1.071*g.r()
        panel(x,y,.044,.102+g.r()*.106,.066+g.r()*.073,j%2?0x869275:0xbcb39b)
      }
      panel(.18*W,1.216,.054,.457,.431,0xb4aca5,'afiches')
      panel(.814,3.573,.092,1.075,.297,0x38444b)
      label('HERRERA',.536,3.574,.106,.494,.119,cal)
      g.line(.862,3.574,1.274,3.574,.106,.105,ocre)
      for(const s of lados)g.line(1.164,3.574+.101*s,1.294,3.574,.116,.072,ocre)
      garabato(g,.479*W,.637*W,1.134,0x8f7366)
      garabato(g,.639*W,.726*W,1.388,0x776451)
    }
  }
}

export const alzadosOchavaCal={ochavaDeCal}
