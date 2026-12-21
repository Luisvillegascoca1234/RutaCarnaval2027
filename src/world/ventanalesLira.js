import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const arena=0xcdb89c, crema=0xe7d9c1, vino=0x803b34, zinc=0x928f8a
const rojo=0xac352b, ocre=0xb69065, pino=0x683b32, nogal=0x5b372e, tiza=0xe3d7c1

function noEstacionar(g,x,y,d,r){
  g.panel(x,y,d,r*2.351,r*2.413,cal)
  g.label('E',x,y,d+.013,r*.893,r*1.213,hierro)
  g.ring(x,y,d+.019,r*.876,r*.876,.112*r,rojo,20)
  g.line(x-r*.67,y+r*.674,x+r*.67,y-r*.679,d+.023,r*.112,rojo)
}

// Tres cuerpos sucesivos. El último tiene cinco hojas, travesaño
// inferior y un trozo de calamina sobre la cortina del garaje.
function aletasPotosi(g,detalle){
  const {W,H,box,panel}=g
  const c=W*.772
  if(!detalle){
    g.mosaico(W/2,1.608,.012,W,3.237,0xe7d7bf,'piedra',2.114,1.937)
    zocalo(g,.536,0xa38d74,'cemento',.022)
    g.band(3.128,.047,.443,crema)
    box(.58*W,3.43,.543,.112,1.043,1.01,cal)
    box(c,3.76,.821,3.757,.051,.443,crema,-.49)
    box(W-.357,5.522,.747,.092,3.153,.081,0x844a39)
    box(W-.357,4.366,1,.089,.092,.544,0x6c3e31)
  }else{
    noEstacionar(g,c,2.157,.176,.461)
    for(let i=0;i<59;i++)box(c+(i-29)*.061,3.778,.829,.031,.028,.459,arena,-.49)
    panel(.516*W,2.773,.088,.214,.111,hierro)
    cajaLuz(g,.978*W,.683)
  }
  const alas=[[0,.318,.671],[.318,.58,.517],[.58,1,.631]]
  for(const [i,[a,b,d]] of alas.entries()){
    const u=W*(a+b)/2,ancho=W*(b-a)
    const x=[.174,.431,.779][i]*W,w=[1.853,2.223,3.275][i]
    if(!detalle){
      box(u,5.124,d/2,ancho,3.959,d,g.p.color)
      box(u,3.16,(d+.109)/2,ancho,.134,d+.109,0xe8d1a4)
      box(u,H-.072,(d+.191)/2,ancho,.144,d+.252,arena)
      box(u,H-.034,d+.166,ancho,.079,.151,crema)
    }
    const y=i===2?5.51:5.606
    ventana(g,detalle,x,y,w,i===2?1.734:1.393,pino,'cortina',d+.047,i===2?5:4)
    if(detalle&&i===2)panel(x,y-.477,d+.148,w,.048,pino)
  }
  for(const [f,n,z] of [[.021,3,.721],[.247,4,.729],[.558,2,.632],[.574,2,.68],[.949,3,.684]]){
    for(let j=0;j<n;j++){
      const x=W*f+j*.126
      if(!detalle)box(x,5.405,z,.072,3.104,.162,j===1&&f>.94?vino:arena)
      else box(x-.043,5.404,z+.011,.026,3.105,.111,0x968566)
    }
  }
  vano(g,detalle,W*.099,1.168,2.861,pino,'cortinaMetal',vino)
  if(!detalle){
    panel(W*.338,2.167,.045,1.825,1.732,0x863e32,'cortinaMetal')
    g.frame(W*.338,2.167,.171,1.825,1.732,pino,.058,.137)
  }
  vano(g,detalle,W*.519,1.043,2.83,pino,'madera',vino)
  vano(g,detalle,c,3.403,2.842,pino,'cortinaMetal',0x98433b)
}

// Revestimiento en damero. En cada pastilla cambia la dirección de las
// piezas. Las líneas blancas enmarcan cada una de las dos plantas.
function tableroLira(g,detalle){
  const {W,H,box,panel}=g
  const d=.591, inicio=3.191
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xce966c,'ladrillo',2.421,1.468)
    zocalo(g,.803,arena,'piedra',.026)
    box(W/2,(H+inicio)/2,d/2,W,H-inicio,d,crema)
    g.mosaico(W/2,(H+inicio)/2,d+.013,W,H-inicio,0xc69b6f,'ladrillo',2.428,1.496)
    for(const [y,h] of [[3.191,.311],[6.213,.397],[9.429,.251]])g.band(y,h,.738,cal)
    box(W*.986,H/2,.325,.104,H,.689,0xc5aea0)
    box(.683*W,1.712,.146,.176,3.125,.267,tiza)
  }else{
    for(let i=0;i<22;i++)for(let j=0;j<20;j++){
      const x=(i+.5)*W/22,y=inicio+.139+(j+.5)*.303
      if((y>3.955&&y<5.74||y>7.159&&y<8.812)&&Math.abs(x-W*.514)>.271&&x>.419&&x<W-.301)continue
      const vertical=(i+j)%2
      panel(x,y,d+.022,.267,.276,(i*7+j)%3?0xad865e:0xbf9268)
      for(const s of lados)panel(x+s*vertical*.048,y+s*(1-vertical)*.047,d+.025,
        vertical?.018:.263,vertical?.263:.018,crema)
    }
    cajaLuz(g,W*.051,1.078)
    box(W-.137,5.448,.817,.063,7.916,.091,0xb7aca1)
  }
  for(const y of [4.884,7.996])for(const f of [.268,.754]){
    const x=f*W
    ventana(g,detalle,x,y,2.279,1.566,nogal,'cortina',d+.091,3)
    if(detalle)panel(x,y+.381,d+.184,2.231,.042,nogal)
  }
  if(!detalle){
    panel(.247*W,2.057,.052,1.825,1.778,0x874536,'cortinaMetal')
    g.frame(.247*W,2.057,.166,1.825,1.778,cal,.113,.144)
  }
  for(const f of [.525,.822])vano(g,detalle,W*f,f<.7?1.491:.917,2.726,cal,'madera',nogal)
}


// El remate sube a los dos lados del hueco del pretil. Quedan
// vistos los extremos de los ladrillos en el encuentro del sillar.
function ladrilloPotosiOblitas(g,detalle){
  const {W,H,box,panel}=g
  const d=.414
  if(!detalle){
    g.mosaico(W/2,1.648,.012,W,3.157,0xb3ab9d,'cemento',2.421,2.837)
    box(W/2,(3.127+H)/2,d/2,W,H-3.127,d,0xb76b4e)
    g.mosaico(W/2,(3.127+H)/2,d+.019,W,H-3.127,0xe5a890,'ladrillo',2.368,1.464)
    g.band(3.16,.207,d+.089,0x988c7f)
    g.band(H-.147,.169,d+.028,0xb19c8a)
    for(const [a,b] of [[.001,.617],[.859,1]]){
      box(W*(a+b)/2,H+.204,d-.106,W*(b-a),.439,.208,0xb47558)
      panel(W*(a+b)/2,H+.204,d+.027,W*(b-a),.439,0xe5a890,'ladrillo')
    }
    box(W*.734,H+.048,d-.124,W*.222,.126,.218,0x33414e)
    for(let i=0;i<2;i++)box(W*.739,.191+i*.141,.33-i*.156,.831-i*.083,.16,.622-i*.302,zinc)
  }else{
    cajaLuz(g,W*.084,1.753)
    panel(W*.086,1.042,.083,.421,.444,arena,'malla')
    for(let j=0;j<10;j++)for(const i of [0,1]){
      const a=W-.122+i*.061
      panel(a,3.431+j*.302,d+.029,.033,.088,0x824533)
    }
    box(W*.42,3.104,.05,.128,5.917,.134,zinc)
    for(const s of lados)box(W*.748+.381*s,H+.039,d+.01,.051,.107,.083,ocre)
  }
  vano(g,detalle,W*.274,1.104,2.721,0x82583a,'madera',0xb87740)
  vano(g,detalle,W*.709,1.778,2.725,0x655b51,'cortinaMetal',0x838077)
  ventana(g,detalle,W*.493,5.042,W*.728,1.461,0x604841,'visillo',d+.071,5)
}

export const ventanalesLira={ aletasPotosi, tableroLira, ladrilloPotosiOblitas }
