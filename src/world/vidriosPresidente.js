import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cajaLuz } from './potosiCasas'
import { garabato, lados, vano, zocalo } from './potosiNorteCasas'

const porcelana=0xf0e2ce, bronce=0x735135, hierro=0x4f443e, arena=0xc7a57e
const moldura=0xa1b9aa, madera=0x743c36

// Caro, lado sur. Cinco bandas acristaladas, un mirador de planta
// ondulada a la izquierda y otro recto con un quiebre en la unión.
function torreOnduladaCaro(g,detalle){
  const {W,H,box,quad,panel}=g
  const a=W*.647,base=3.487,paso=(H-base)/5
  if(!detalle){
    g.mosaico(W/2,base/2,.019,W,base,0x784339,'azulejos',3.833,3.16)
    for(let j=1;j<13;j++)panel(j*W/13,base/2,.028,.012,base,0xdaa98c)
    panel(W*.89,2.872,.039,1.424,.436,0x553d32)
    box(W*.829,(H+base)/2,.451,W-a,H-base,.93,porcelana)
    box(a-.031,(H+base)/2,.423,.123,H-base,.872,arena)
    for(const y of [base-.124,H-.062])g.band(y,.173,.758,arena)
  }
  vano(g,detalle,W*.399,3.543,3.073,0x734333,'cortinaMetal',0x95423c,.073)
  vano(g,detalle,W*.879,1.314,2.144,bronce,'madera',0xce9156,.059)
  if(!detalle)g.arch(W*.879,2.253,.133,.696,.687,.069,0xb88644,0x353335)
  else{
    cajaLuz(g,W*.734,1.336,.084)
    for(let k=1;k<6;k++)g.line(W*.879,2.253,W*.879+.683*Math.cos(k*.524),2.253+.673*Math.sin(k*.524),.141,.035,arena)
  }
  const muestras=[.232,.463,.614,.744,.846,.879,.852,.764,.634,.447,.329,.334,.406,.459]
  const n=muestras.length-1
  for(let j=0;j<5;j++){
    const y=base+paso*j,b=y+.983,k=b+1.683
    const tintes=['visillo','oficina','espejo','oficina','visillo']
    for(let i=0;i<n;i++){
      const x=a*i/n,t=a*(i+1)/n,d=muestras[i],e=muestras[i+1]
      if(!detalle){
        const frente=(lo,hi,s,c)=>quad([x,lo,d+s],[t,lo,e+s],[t,hi,e+s],[x,hi,d+s],c)
        frente(y,b,0,porcelana)
        frente(k,y+paso,0,porcelana)
        frente(b-.064,b+.013,.029,bronce)
        frente(k-.017,k+.094,.039,bronce)
        const plano=g.plano(x,d,t,e)
        plano.panel(plano.W/2,(b+k)/2,.009,plano.W+.005,k-b,0xe9d4b6,tintes[j])
        for(const h of [y,y+paso])quad([x,h,-.052],[t,h,-.052],[t,h,e],[x,h,d],0xc89772)
        if(i===0)quad([0,y,-.021],[0,y,d],[0,y+paso,d],[0,y+paso,-.021],porcelana)
      }else if(i%2===0){
        box(x,(b+k)/2,d+.023,.036,k-b,.053,bronce)
        if(i>0)panel(x,b+.237,d+.033,.095,.022,0xb3a083)
      }
    }
    ventana(g,detalle,(W+a)/2,(b+k)/2,W-a-.159,1.604,bronce,tintes[j],.956,4)
    if(!detalle)box((W+a)/2,y+.109,.926,W-a,.169,.121,0xdcc4ae)
  }
}

// Estrías horizontales sobre el revoque verde agua. Las juntas
// de la piedra de abajo siguen la pendiente hacia la casa rosada.
function estriasCaro(g,detalle){
  const {W,H,band,box,panel}=g
  if(!detalle){
    zocalo(g,.768,0x9b958a)
    band(3.568,.113,.167,moldura)
    band(H-.115,.234,.306,0xdee2d0)
    band(H-.319,.126,.237,0x849e8f)
    for(let j=0;j<10;j++)band(4.58+.233*j,.081,.071,moldura)
    for(let i=0;i<4;i++){
      const x=W*(.113+.257*i)
      g.frame(x,4.85,.131,1.764,1.147,0xc7d0b8,.097,.112)
      panel(x,4.85,.105,1.754,1.164,0x846f54)
    }
  }
  for(let i=0;i<4;i++)ventana(g,detalle,W*(.113+i*.257),4.85,1.719,1.153,bronce,'cortina',.127,4)
  vano(g,detalle,W*.591,3.211,2.841,madera,'porton',0xae4841,.046)
  vano(g,detalle,W*.323,1.118,2.32,madera,'madera',0xb96757,.045)
  for(const [f,b] of [[.121,1.866],[.823,1.559]]){
    ventana(g,detalle,f*W,1.744,b,1.414,0x765046,'telas',.061,4)
    if(detalle)rejas(g,f*W,1.744,.213,b,1.414,hierro)
  }
  if(detalle){
    garabato(g,W*.688,W*.77,1.282,0x73685c,.092)
    for(const t of lados)box(W*.579+t*.093,1.335,.201,.043,.225,.057,arena)
  }
}

export const vidriosPresidente={torreOnduladaCaro,estriasCaro}
