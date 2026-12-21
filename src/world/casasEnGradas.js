import { pisoMontesinos } from './pisoMontesinos'
import { pisoCuesta } from './pisoCuesta'
import { altitude } from './grade'
import { cal,garabato,lados } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cajaLuz } from './potosiCasas'

const aluminio=0xd3c5ae,roble=0x774632, hierro=0x54453b, piedra=0x998774

// La rasante del terreno es continua. El umbral de la puerta se toma
// del descanso concreto y el antepecho queda paralelo al de la vecina.
function casaDeGradas(g,detalle){
  const {W,H,p,panel,box}=g
  function nivel(x){
    const [a,,b]=g.pt(x,0,.193)
    return p.calle==='LA PLATA'?Math.max(.143,pisoCuesta(a,b)):pisoMontesinos(a,b)
  }
  function relieve(x){
    const [a,,b]=g.pt(x,0,0)
    return altitude(a,b)
  }
  const b=p.base, y=relieve(W/2), madera=p.marco||roble
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,p.color,p.ladrillo?'ladrillo':'estuco',2.667,1.917)
    g.mosaico(W/2,b*.46,.038,W,b*.906,p.piedra||piedra,'piedra',2.329,1.668)
    g.band(b*.91,.073,.127,piedra)
    g.band(H-.18,.181,.188,aluminio)
    g.band(H-.071,.116,p.alero||.441,p.teja||0x865941)
    if(p.ladrillo){
      for(const s of lados)box(W/2+(W/2-.096)*s,H*.5,.061,.191,H,.139,aluminio)
      g.band(b+2.933,.236,.167,aluminio)
    }
  }
  for(const [f,w,h,puerta] of p.vanos){
    const x=W*f, t=nivel(x)
    if(puerta){
      const alto=t+h
      if(!detalle){
        const d=puerta==='cochera'?.223:.133
        panel(x,t+h/2,.072,w+.341,h+.449,aluminio)
        panel(x,t+h/2,.098,w,h,madera,puerta)
        box(x,t+.043,.169,w+.341,.134,.351,piedra)
        box(x,alto+.102,d*.5,w+.45,.177,d,0xc0ac8c)
      }else{
        g.frame(x,t+h/2,.194,w,h,madera,.094,.09)
        if(w>1.28)box(x,t+h/2,.189,.062,h,.049,hierro)
        if(w<1.87)for(let j=0;j<3;j++)
          g.frame(x,t+h*(.188+j*.322),.197,w-.241,h*.251,hierro,.029,.042)
        box(x-w*.381,t+1.062,.194,.061,.152,.089,0xad8861)
        if(p.visor){
          box(x,alto+.34,.372,w+.698,.127,.771,p.teja||roble,-.14)
          for(const s of lados)box(x+s*w/2,alto+.13,.244,.068,.097,.626,hierro,-.439)
        }
      }
    }else{
      const altura=t+1.927
      ventana(g,detalle,x,altura,w,h,madera,'visillo',.09,Math.round(w/.516))
      if(detalle)rejas(g,x,altura,.246,w,h,hierro)
    }
  }
  for(const [i,vanos] of (p.altos||[]).entries()){
    const altura=b+4.732+i*2.934
    for(const [f,w,h] of vanos){
      const x=f*W, a=altura+y-relieve(x)
      ventana(g,detalle,x,a,w,h,madera,p.ladrillo?'cristal':'cortina',.151,Math.round(w/.538))
      if(!detalle)box(x,a-h/2-.113,.163,w+.324,.121,.302,piedra)
    }
  }
  if(detalle){
    if(p.tubo)box(W-.138,H/2,.143,.122,H,.144,piedra)
    if(p.medidor)cajaLuz(g,W*p.medidor,nivel(W*p.medidor)+1.705,.157)
    if(p.garabato)garabato(g,p.garabato*W,p.garabato*W+1.444,b+.143,0x655b4f,.087)
    if(p.cartel)panel(W*.642,b+2.237,.187,.682,.859,cal,'afiches')
  }
}
export const frentesEscalinata={casaDeGradas}
