import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const teja=0x893d32, rojo=0x702d29, olivo=0x728361, crema=0xefe2c7, zinc=0x918d84
const hueso=0xe3d7c1, piedra=0xb5a089, miel=0x9d6b41, pino=0x754c36, cafe=0x4a3932

// Los dos cuerpos sobre la planta de baldosas no tienen el mismo vuelo.
// La última puerta queda bajo el pequeño retranqueo junto al muro naranja.
function salviaNoviembre(g,detalle){
  const {W,H,box,panel}=g
  const a=W*.607,b=W*.902,z=.646
  if(!detalle){
    g.mosaico(W/2,1.71,.014,W,3.179,0xf1e9da,'azulejos',2.458,2.447)
    box(a/2,5.302,z/2,a,4.212,z,g.p.color)
    box((a+b)/2,5.28,.154,b-a,4.149,.31,g.p.color)
    panel(W*.954,4.676,.027,W-b,2.925,olivo,'estuco')
    for(const [u,v,d] of [[0,a,z],[a,b,.31]]){
      box((u+v)/2,5.708,d+.011,v-u,2.051,.038,cal)
      box((u+v)/2,H-.076,d/2,v-u,.149,d+.46,olivo)
      box((u+v)/2,3.261,d*.56,v-u,.118,d+.088,hueso)
    }
    zocalo(g,.333,0x988a7a,'cemento',.026)
    const c=.124*W
    for(const s of lados)box(c+.963*s,1.749,.091,.401,3.084,.184,0xa2b090)
    for(const f of [.516,.761,.986])panel(f*W,1.973,.029,.631,1.566,olivo,'piedra')
  }else{
    const a=.114*W
    for(let i=0;i<17;i++){
      const y=.188+.154*i
      for(const s of lados)g.line(a,y,a+s*.795,y+.317,.089,.023,pino)
    }
    cajaLuz(g,.869*W,1.224,.058)
    box(.862*W,.727,.127,.409,.474,.116,0xd7a63b)
    box(.603*W,5.068,.709,.087,4.788,.088,0x465b59)
    for(const s of lados)box(.604*W,5.152+s*1.734,.72,.104,.069,.111,0x554740)
  }
  vano(g,detalle,W*.114,1.67,2.769,0x946243,'madera',miel)
  for(const f of [.797,.948])vano(g,detalle,W*f,f>.9?1.114:1.132,2.678,rojo,'madera',teja)
  for(const f of [.33,.495,.65]){
    const x=W*f,w=W*(f<.6?.147:.119)
    ventana(g,detalle,x,1.991,w,1.631,teja,'cortina',.06,4)
    if(detalle){
      for(let j=0;j<4;j++){
        const u=x+w*((j+.5)/4-.5)
        for(let i=0;i<3;i++){
          const y=1.493+i*.484
          g.frame(u,y,.178,w*.211,.439,rojo,.019,.034)
          for(const s of lados)g.line(u-.151,y+s*.123,u+.144,y-s*.123,.19,.013,rojo)
        }
      }
    }
  }
  for(const [f,w] of [[.102,.158],[.299,.182],[.512,.167],[.687,.109],[.846,.083]]){
    ventana(g,detalle,W*f,5.687,W*w,1.718,teja,'cortina',(f>.6?.31:z)+.051,w>.12?4:3)
  }
}

function botella(g,x,y,d,c,h){
  g.panel(x,y,d,h*.21,h*.715,c)
  g.panel(x,y+h*.455,d,h*.092,h*.251,c)
  g.panel(x,y+h*.594,d+.007,h*.097,h*.054,0xc4b7a2)
  g.panel(x,y-h*.076,d+.007,h*.193,h*.276,0xd3c9a7,'afiches')
}

// El letrero continúa sobre el canto. Los dos laterales se ven de
// perfil desde Vames y desde el portón de Flamingo.
function avisoCocos(g,x,y,b,d){
  const {box,panel,quad,label}=g
  const c=0x382e34, t=d+.753
  box(x,y,d+.361,b,1.293,.758,c)
  for(let j=0;j<23;j++){
    const u=x+b*(j/23-.5),v=y-.622+g.r()*.593
    quad([u,y-.643,t],[u+b/23,y-.643,t],[u+b/23,v-.192,t],[u+.122,v+.07,t],j%2?0xbd422b:0x9a311f)
  }
  label('Coco’s',x-.011,y+.073,t+.016,b*.843,.728,cal)
  label('Coco’s',x,y+.083,t+.021,b*.831,.699,0xebbd69)
  label('Tu Preferencia',x+b*.225,y-.397,t+.032,b*.439,.119,0xf7d694)
  for(const s of lados){
    const a=x+s*(b/2+.008),cara=g.plano(a,d+.364+.385*s,a,d+.364-.385*s)
    cara.panel(.384,y,.007,.741,1.27,0xb94827)
    for(let j=0;j<4;j++)botella(cara,.112+j*.184,y-.146,.024,j%2?hierro:0x334636,.797)
    panel(x,y+.618*s,t+.037,b,.041,cal)
  }
}

function cocosNoviembre(g,detalle){
  const {W,H,box,panel}=g
  const d=.679
  if(!detalle){
    g.mosaico(W/2,1.778,.013,W,3.39,0xddcfb1,'piedra',2.261,1.846)
    box(W/2,(H+3.336)/2,d/2,W,H-3.336,d,g.p.color)
    g.band(H-.138,.212,.801,hueso)
    g.band(H-.04,.101,.96,0x907e65)
    box(.348*W,4.04,.907,3.903,1.342,.419,0x5c3330)
  }else{
    avisoCocos(g,W*.341,4.039,3.979,d+.097)
    for(let j=0;j<9;j++)panel(W*.179,.592+j*.246,.209,1.922,.046,hierro)
    for(let k=0;k<3;k++){
      const x=W*.586+(k-1)*.583
      for(let j=0;j<2;j++)for(const s of lados)g.line(x-.288*s,1.316+j*.693,x+.288*s,2.009+j*.693,.156,.024,cafe)
    }
    for(const s of lados){
      const y=1.752+.481*s
      panel(W*.373,y,.091,.603,.934,s>0?0xaf5d36:0x609344)
      for(const i of lados)botella(g,W*.373+.094*i,y-.084,.103,i>0?pino:0x29513e,.746)
    }
    panel(W*.57,1.001,.084,.612,.61,0x897053,'malla')
    box(W*.975,H/2,.151,.081,H,.092,zinc)
  }
  vano(g,detalle,W*.176,1.9,2.775,pino,'madera',miel)
  ventana(g,detalle,W*.586,2.019,1.759,1.424,pino,'abarrotes',.047,3)
  vano(g,detalle,W*.867,1.077,2.718,pino,'madera',0x98653e)
  if(detalle)rejas(g,W*.867,2.473,.177,.889,.681,cafe)
  for(const f of [.237,.767])ventana(g,detalle,W*f,5.675,f<.5?2.582:2.297,1.691,miel,'visillo',d+.032,3)
}

// La medianera de tierra se ve entera sobre la entrada de chapa baja.
function miradorPetroleo(g,detalle){
  const {W,H,box,panel}=g
  const x=.628*W,a=.268*W,d=.707
  if(!detalle){
    g.mosaico(W/2,1.838,.016,W,3.4,piedra,'baldosa',1.471,.961)
    g.mosaico(a*.5,5.161,.013,a,4.226,0x76888b,'estuco',2.573,2.231)
    box(x,5.248,d/2,W-a,4.086,d,0x678085)
    for(let i=0;i<4;i++)panel(x,6.698+i*.183,d+.012,W-a,.177,hueso,'cemento')
    for(const f of [.33,.679,.952])box(f*W,5.952,.761,.353,2.029,.124,hueso)
    for(const y of [3.258,7.244])g.band(y,.14,.83,hueso)
    g.band(H-.044,.103,.959,0xa18769)
    box(a-.072,5.262,.131,.161,4.119,.262,piedra)
    box(W-.083,5.271,-2.983,.177,4.183,6.505,0xac8d68)
    const lado=g.plano(W+.008,d,W+.008,-6.031)
    lado.mosaico(lado.W/2,5.271,0,lado.W,4.191,0xb59470,'piedra',2.983,1.951)
  }else{
    for(let i=0;i<29;i++){
      const u=W*.243*g.r(),y=3.333+1.184*g.r()
      panel(u,y,.028,.053+.137*g.r(),.046+.239*g.r(),i%2?0xb0a18a:0x8d9187)
    }
    cajaLuz(g,a+.217,1.048)
    for(const s of lados)box(W*.174+.185*s,1.321,.151,.046,.184,.039,0xcab076)
  }
  vano(g,detalle,W*.157,1.123,2.771,0x626e73,'cochera',0xa4a7a4)
  vano(g,detalle,x,2.802,2.85,0x77746d,'cortinaMetal',zinc)
  ventana(g,detalle,W*.137,5.625,1.042,1.433,miel,'visillo',.051,2)
  for(const f of [.454,.792])ventana(g,detalle,W*f,5.802,1.891,1.442,piedra,'cortina',d+.034,3)
}

function patioFlamingo(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,0xab9679,'baldosa',2.6,1.141)
    zocalo(g,.712,zinc,'cemento',.025)
    box(.151,H/2,.152,.286,H,.311,0xc0ab85)
    box(W-.189,H/2,.152,.34,H,.311,0xb39a76)
    g.band(H-.011,.152,.411,0x987d5e)
  }else{
    for(let i=0;i<19;i++)box(.445+i*(W-.91)/18,1.487,.116,.042,2.584,.055,0x403f38)
    g.box(W*.523,1.471,.191,.122,.166,.084,0x9c854d)
  }
  vano(g,detalle,W*.501,W-.891,2.678,0x494a41,'porton',0x57574d)
}

export const miradoresNoviembre={
  salviaNoviembre, cocosNoviembre, miradorPetroleo, patioFlamingo,
}
