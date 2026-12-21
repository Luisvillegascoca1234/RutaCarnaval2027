import { cajaLuz } from './potosiCasas'
import { vano, cal, lados } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { tejadilloPuerta } from './casasEntreLeonYNoviembre'

const verde=0x376859, oliva=0x899346, agua=0x609381, amarillo=0xe4c549
const humo=0xc2b396, blanco=0xedead9, acero=0x685d54, tierra=0x937058

function prado(g){
  const {W,quad,panel}=g
  const a=W*.341,b=W*.568
  for(const [f,t] of [[0,a-.49],[a+.49,b-.853],[b+.853,W]]){
    for(let i=0;i<14;i++){
      const u=f+(t-f)*i/14,v=f+(t-f)*(i+1)/14
      const p=(x,y)=>[x,1.184+.091*Math.cos(x*1.53)+y,.032]
      quad(p(u,-.111),p(v,-.111),p(v,.176),p(u,.176),oliva)
      quad(p(u,.156),p(v,.156),p(v,.286),p(u,.286),0xa1c3b0)
    }
  }
  for(const f of [.706,.736,.837,.913,.955]){
    const x=f*W,h=.246+.211*g.r()
    g.line(x,1.029,x+.034,1.029+h,.041,.038,tierra)
    for(const s of lados)g.ring(x+.059*s,1.034+h,.048,.002,.049,.08,s>0?verde:0x729654,7)
  }
  const x=.104*W,y=1.907
  g.ring(x,y,.041,.517,.538,.024,amarillo)
  for(let i=0;i<=10;i++){
    const u=Math.cos(i*Math.PI/10),v=Math.sin(i*Math.PI/10)
    g.line(x+.643*u,y+.642*v,x+.749*u,y+.768*v,.049,.035,amarillo)
  }
  for(const s of lados){
    g.ring(x+.194*s,y,.061,.055,.106,.018,acero)
    g.ring(x+.194*s,y-.028,.065,0,0,.043,acero)
  }
  for(let i=0;i<10;i++){
    const t=j=>[x+(j-5)*.062,y-.326+.146*((j-5)/5)**2]
    g.line(...t(i),...t(i+1),.061,.026,acero)
  }
  panel(.728*W,1.669,.064,.367,.397,0x60884f)
}

// La banda del anuncio se interrumpe en las dos puertas, con el sol
// pintado al lado de la cortina y parte de la pintura verde desprendida.
function muralNido(g,detalle){
  const {W,H,box,panel,label}=g
  const a=W*.341,x=W*.568
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,g.p.color,'estuco',3.114,2.78)
    g.mosaico(W/2,.606,.023,W,1.032,agua,'cemento',2.231,1.172)
    g.band(H-.078,.159,.202,verde)
    g.band(H-.19,.07,.104,0xa5ad8e)
    for(const s of lados)box(x+s*.724,1.515,.164,.222,2.847,.285,cal)
    g.arch(x,2.664,.321,.607,.593,.219,cal,0x573c31,17,.236)
    tejadilloPuerta(g,x,3.156,2.182,.953,.619,0x836951,blanco)
    box(a,2.86,.207,1.856,.266,.398,0xb4aa97)
  }else{
    prado(g)
    label('Nestlé',a,4.774,.035,.829,.196,cal)
    panel(a,4.76,.026,1.014,.322,0x567e91)
    label('NIDO',a,3.943,.035,W*.267,.891,verde)
    label('¿Quieres crecer?',W*.813,4.471,.036,2.884,.286,verde)
    label('Toma más leche',W*.817,4.172,.036,2.472,.216,verde)
    label('3 vasos',W*.814,2.774,.034,1.141,.224,verde)
    label('diarios',W*.825,2.524,.034,.97,.205,verde)
    cajaLuz(g,W*.692,2.357)
    for(let j=0;j<121;j++){
      const u=g.r(), y=j%3===0?3.581+.834*g.r():.689+.734*g.r()
      const v=j%3===0?W*(.223+u*.239):W*u
      panel(v,y,.043,.036+g.r()*.084,.033+g.r()*.124,j%2?0xded8c7:0xbab7a3)
    }
    for(const s of lados)box(x+s*.873,3.096,.432,.104,.261,.722,tierra)
    box(W-.122,H*.5,.104,.091,H,.101,0x6f8272)
  }
  vano(g,detalle,a,1.638,2.581,0xa09b8e,'cortinaMetal',0xada595,.06)
  puertaVieja(g,detalle,x,1.21,2.535,0x864c3b,.068)
}

export const muralNoviembre={ muralNido }
