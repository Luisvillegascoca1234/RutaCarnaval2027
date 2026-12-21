import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal,hierro,lados,vano,garabato } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { revoqueGastado } from './portadasLaPaz'
import { cajaLuz,colgante } from './potosiCasas'
import { prohibido } from './rodriguezPiezas'
import { espigaCaro } from './estradaMedina'

const guinda=0x733534, terracota=0xb55e51, piedra=0x867b6b, sillar=0xbab099
const madera=0x89473b, verde=0x22664d, agua=0x2c8075, papel=0xeadfca, rojo=0xcf4c3e

// El único paño largo de la cuadra tiene un antepecho continuo de
// color teja. La hilera de abajo queda entre dos puertas desiguales.
function portonDeEspiga(g,detalle){
  const {W,H,band,box,panel}=g
  if(!detalle){
    band(1.651,3.232,.024,0xefe9dd)
    band(.716,1.22,.052,0x6e4035)
    band(4.121,1.961,.389,terracota)
    box(W/2,6.172,.143,W,2.412,.368,0xe9d7b8)
    band(H-.277,.361,.544,papel)
    band(H-.069,.131,.67,guinda)
  }else{
    // Juntas blancas del zócalo de piedra cortada.
    const n=Math.ceil(W/.486)
    for(let k=0;k<6;k++){
      for(let j=0;j<n+(k%2);j++){
        const x=W*(j-(k%2)*.5)/n,a=Math.max(0,x),b=Math.min(W,x+W/n)
        panel((a+b)/2,1.474+k*.31,.037,b-a-.026,.29,j%5===2?0x94897b:piedra)
      }
    }
    for(const f of [.157,.42,.692,.953]){
      panel(f*W,4.714,.401,.351,.48,sillar)
      g.ring(f*W,4.671,.414,0,0,.104,hierro)
      g.ring(f*W,4.671,.416,.066,.044,.026,piedra)
    }
    panel(W/2,4.347,.411,W-.571,.032,sillar)
    box(.174,H/2,.243,.099,H,.404,0x78463b)
    prohibido(g,.134*W,2.841,.145)
  }
  espigaCaro(g,detalle,W*.138,W*.183,3.033,2,0xcd7748)
  vano(g,detalle,W*.927,1.131,3.014,guinda,'madera',0xa3524a,.073)
  for(let j=0;j<4;j++){
    const x=(.311+j*.152)*W,w=.123*W
    ventana(g,detalle,x,2.112,w,1.466,guinda,'visillo',.072,4)
    if(detalle){
      rejas(g,x,2.116,.179,w,1.497,guinda)
      for(const s of lados)panel(x,2.116+s*.353,.193,w,.029,guinda)
    }
  }
  for(const [f,b] of [[.164,.172],[.387,.132],[.559,.133],[.738,.143],[.91,.103]]){
    const x=f*W,w=W*b
    ventana(g,detalle,x,5.81,w,1.432,guinda,'visillo',.341,Math.ceil(w/.556))
    if(detalle)panel(x,5.703,.418,w,.05,guinda)
  }
}

function puertaVerde(g,detalle,x,b){
  const h=2.66,y=h/2+.127,n=b>1.418?2:1
  if(!detalle){
    g.panel(x,y,.031,b+.117,h+.149,hierro)
    g.box(x,y,.036,b,h,.101,verde)
  }else{
    for(let j=0;j<n;j++){
      const a=x+b*((j+.5)/n-.5)
      for(let k=0;k<4;k++){
        const u=.52+k*.631
        g.panel(a,u,.092,b/n-.173,.531,0x347963)
        g.frame(a,u,.127,b/n-.253,.458,verde,.045,.046)
      }
      g.box(a+b/n*.361,1.417,.143,.062,.127,.078,0xb39151)
    }
  }
}

function elManaCaro(g,detalle){
  const {W,H,box,band,panel}=g
  const d=.539
  if(!detalle){
    band(.462,.709,.033,0xc7b797)
    g.mosaico(W/2,.436,.043,W,.627,0x817763,'piedra',2.591,.916)
    box(W/2,(H+3.486)/2,d*.5,W,H-3.427,d,cal)
    for(const y of [3.58,H-.186])band(y,.257,.683,agua)
    band(H-.049,.092,.762,verde)
  }else{
    g.ring(.417,2.662,.061,0,0,.123,0x8b692e)
    g.ring(W*.752,2.662,.078,.088,.083,.026,piedra)
    colgante(g,W*.605,4.474,1.212,.881,papel,(f,x,y,z)=>{
      f.label('EL',x-.316,y+.09,z,.297,.144,verde)
      f.label('MANÁ',x,y-.094,z,1.043,.226,0x725938)
      f.ring(x+.093,y+.233,z,.088,.074,.034,rojo)
      f.line(x-.473,y-.26,x+.442,y-.251,z,.019,verde)
    },.618)
    cajaLuz(g,W-.136,1.439,.065)
    box(W-.043,H/2,.592,.091,H,.11,verde)
  }
  puertaVerde(g,detalle,W*.128,1.004)
  puertaVerde(g,detalle,W*.592,1.617)
  for(const f of [.354,.848]){
    const a=W*f,b=W*.164
    ventana(g,detalle,a,1.988,b,1.388,verde,'cortina',.061,4)
    if(detalle)rejas(g,a,1.991,.177,b,1.416,guinda)
  }
  for(const s of lados){
    const x=W*(.497+.226*s),b=W*.421
    ventana(g,detalle,x,5.903,b,1.793,verde,'telas',d+.018,7)
    if(detalle){
      for(let k=-2;k<=2;k++)panel(x+k*b/7,5.902,d+.102,.029,1.798,verde)
      panel(x,5.773,d+.104,b,.043,verde)
    }
  }
}

// Entre los hastiales y la primera franja de ladrillo quedan dos
// casas distintas. En la más alta la medianera se lee en la fisura
// sobre los contadores y en el cambio de color de las tres puertas.
function grietaCaro(g,detalle){
  const {W,H,box,panel,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,0xc0ac97,'estuco',2.311,4.298)
    g.mosaico(W/2,.793,.021,W,1.422,0xa09481,'piedra',2.074,1.388)
    box(W/2,5.646,.116,W,4.987,.243,0xc0aa92)
    g.mosaico(W/2,5.667,.247,W,4.911,0xc1af9d,'estuco',3.121,2.713)
    g.band(H-.237,.214,.349,0x9d8c70)
    g.band(H-.092,.121,.464,piedra)
    for(const f of [.618,.837])panel(W*f,1.606,.056,W*.191,2.994,0xd4cfc7)
  }else{
    for(let i=0;i<13;i++){
      const x=(i+.471)*W/13,h=.417+r()*1.728
      g.quad([x-.029,H-.339,.26],[x+.163,H-.339,.26],[x-.014,H-h,.26],[x-.069,H-h,.26],0xab9b87)
    }
    let y=6.89
    for(let k=0;k<18;k++){
      const v=y+(r()-.51)*.261,x=W*(.101+k*.042)
      g.line(x,y,x+.042*W,v,.262,.036,0x796d61)
      y=v
    }
    g.line(W*.287,H-.173,W*.273,3.207,.279,.019,0x5d554e)
    for(const f of [.244,.515])cajaLuz(g,W*f,1.816,.091)
    for(const [f,c] of [[.031,guinda],[.411,0x965a49],[.881,0x554f4a]]){
      const a=W*f
      g.quad([a,3.127,.037],[a+1.114,3.127,.037],[a+.614,2.46,.037],[a,2.233,.037],c)
    }
  }
  for(const [f,c] of [[.123,madera],[.377,0x6a4937]])puertaVieja(g,detalle,W*f,1.412,2.843,c,.091)
  vano(g,detalle,W*.641,1.393,2.916,hierro,'metal',0x413c41,.092)
  const a=W*.866
  if(!detalle){
    panel(a,2.086,.099,1.686,1.941,0x3b3533,'metal')
    box(a,1.074,.129,1.732,.123,.215,0x68645c)
  }else{
    g.frame(a,2.086,.162,1.686,1.941,hierro,.045,.071)
    for(const y of [1.762,2.437])panel(a,y,.121,1.685,.032,hierro)
  }
  for(const [f,b] of [[.092,.784],[.206,.758],[.418,1.345],[.674,1.21],[.876,.991]]){
    const x=f*W
    ventana(g,detalle,x,5.244,b,1.23,0x6d493a,'cristal',.267,2)
    if(detalle)for(const s of lados)panel(x+s*(b*.5+.043),5.306,.369,.107,1.458,piedra)
  }
}

function casaEncaladaCaro(g,detalle){
  const {W,box}=g
  revoqueGastado(g,detalle)
  if(!detalle){
    g.band(3.631,.192,.123,sillar)
    return
  }
  garabato(g,W*.031,W*.289,1.891,0x4b5153,.049)
  garabato(g,W*.443,W*.613,1.592,0x535450,.047)
  prohibido(g,W*.341,2.381,.172)
  box(W-.08,3.369,.191,.059,6.912,.071,0x765440)
}
export const casasDelMana={portonDeEspiga,elManaCaro,grietaCaro,casaEncaladaCaro}
