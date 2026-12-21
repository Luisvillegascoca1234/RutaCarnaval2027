import { cal, garabato, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { ventana } from './carpinteria'

const ocre=0xab8666, barro=0x8d7360, tierra=0x785a42, hueso=0xe3cead, ladrillo=0x99554a

// La tapia de adobe perdió la capa de cal en la esquina. La pared
// alta de Chamex está al otro lado del solar, detrás de la tapia.
function solarAyacucho(g,detalle){
  const {W,H,box,panel,quad,r}=g
  const l=W-1.526, fondo=6.342
  const pared=g.plano(.13,-fondo,W,-fondo)
  const d=pared.W
  if(!detalle){
    box(W/2,.075,-fondo/2,W,.105,fondo,0x96795e)
    pared.box(d/2,3.268,-.193,d,6.461,.386,0xbeb09b)
    pared.panel(d/2,4.714,.026,d,3.522,0xe3d9c8,'estuco')
    pared.panel(.241*d,4.987,.041,d*.437,2.784,0xd2d9af,'estuco')
    pared.box(d/2,6.492,-.066,d+.236,.106,.358,0x95735a)
    box(l/2,1.426,-.191,l,2.601,.419,barro)
    box(l/2+.399,1.419,.022,l-.798,2.555,.077,hueso)
    box(l+.775,2.617,-.177,1.636,.239,.496,0xbba181)
    box(W-.132,1.376,-.121,.27,2.524,.354,0x8f7c60)
    panel(l+.693,1.236,-.234,1.412,2.268,0x664d3e,'madera')
    box(l+.698,.965,-.09,1.382,1.725,.131,0x4c6550)
  }else{
    const tonos=[tierra,ocre,barro,0xab8a70,0x9c7d61,0xb89871]
    for(let j=0;j<12;j++){
      const m=1+Math.round(4.8*r()+(j<5?.75:0))
      for(let i=0;i<m;i++){
        const x=.146+i*.339
        box(x,.264+.206*j,.053,.317,.178,.133,tonos[Math.floor(6*r())])
      }
    }
    const n=Math.ceil(l/.245)
    let y=2.713
    for(let i=0;i<n;i++){
      const u=l*i/n,v=l*(i+1)/n
      const nuevo=2.763+r()*.189
      quad([u,2.665,.059],[v,2.665,.059],[v,nuevo,.059],[u,y,.059],i%5?hueso:0xc1a783)
      quad([u,y,.059],[v,nuevo,.059],[v,nuevo,-.424],[u,y,-.424],barro)
      y=nuevo
    }
    for(let i=0;i<113;i++){
      const x=.285+r()*(l-.357),alto=.041+r()*.168
      panel(x,2.693-r()**3*2.387,.071,.124*r()+.04,alto,i%5?0xb19674:0x9c8265)
    }
    for(const s of lados){
      panel(l+.68+.336*s,1.442,.041,.362,.323,0xaba699,'afiches')
      for(let k=0;k<5;k++)panel(l+.697+s*k*.136,.942,.022,.015,1.694,0x354937)
    }
    for(let i=0;i<8;i++)box(l+.088+i*.16,2.143,-.024,.048,.708,.046,0x6b4936)
    cajaLuz(g,l-.458,1.721,.093)
    garabato(g,l*.687,l*.84,1.275,0xba735f,.11)
    const x=.241*d
    for(let i=0;i<7;i++)pared.panel(d*(.046+.062*i),4.988,.054,d*.024,2.654,0xc0cf98)
    pared.label('Chamex',x,5.563,.069,d*.39,.497,0xf7edd4)
    pared.ring(x,4.652,.072,.408,.429,.101,0xa3ae96,20)
    pared.ring(x,4.652,.078,.114,.171,.099,0x7e7965)
  }
  ventana(pared,detalle,.779*d,4.488,1.057,1.013,barro,'visillo',.046,3)
}

function medianeraPapiros(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,.357,0xa7998b,'cemento')
    g.band(2.942,.055,.035,0xb49a8a)
    g.band(H-.054,.119,.128,0x988476)
    for(const x of [.191,.753])panel(W*x,4.907,.027,W*.302,2.692,cal,'estuco')
    // Mampostería del muro medianero, a la vista desde Ayacucho.
    const lateral=g.plano(-.039,-6.894,-.039,0)
    lateral.mosaico(lateral.W/2,H*.467,.011,lateral.W,H*.904,0xcc9d78,'ladrillo',2.32,2.143)
    lateral.quad([0,H*.916,.012],[lateral.W,H*.916,.012],[lateral.W,H,.012],[0,H*.916,.012],0x9a7654)
    box(W*.889,.251,.212,W*.215,.233,.404,0xb9b19d)
  }
  const x=W*.262
  vano(g,detalle,x,1.299,2.461,0xb88f82,'porton',0xbd7272,.062)
  vano(g,detalle,.819*W,1.538,2.592,cal,'ferreteria',0x706257,.067)
  if(!detalle)return
  for(let i=-4;i<=4;i++)panel(x+.134*i,1.391,.121,.04,2.426,ladrillo)
  panel(x,2.226,.113,1.22,.442,0x48312d)
  panel(W*.84,2.629,.122,1.464,.346,0xd2d4d5,'cortinaMetal')
  box(W*.763,.826,.181,.627,1.364,.235,0x99b1b6)
  const a=.056*W
  g.line(a,6.241,a,4.852,.072,.017,barro)
  g.line(a,4.852,a+.104,4.587,.078,.017,barro)
}

export const tapiaAyacucho={solarAyacucho,medianeraPapiros}
