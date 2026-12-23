import { desconches } from './desconche'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { prohibido, calamina } from './rodriguezPiezas'

const marfil=0xece6d9, ante=0xb5a284, ladrillo=0xdfaa9d, cemento=0xa39178
const madera=0x87542f, vino=0x8e4b39, gris=0x828178, oscuro=0x414145, verde=0x315b48

function muroCarreteras(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.016,W,H,0xb6b5a6,'cemento',4.267,3.063)
    box(W*.612,3.234,-2.519,W*.809,2.859,3.168,0xa6987e)
    g.band(H-.046,.108,.144,0x8f816c)
    box(W*.421,H*.5,.093,.114,H,.196,0x897465)
  }else{
    prohibido(g,.124*W,2.417,.143)
    for(const y of [1.143,1.628]){
      for(let i=0;i<15;i++){
        if(i===4)continue
        const x=W*(.386+.019*i)
        g.frame(x,y,.044,.178,.262,0x565855,.046,.018)
        g.line(x-.077,y+.135,x+.071,y-.135,.05,.041,0x565855)
      }
    }
    garabato(g,.619*W,.768*W,1.437,0x77afa0,.04)
  }
  vano(g,detalle,W*.124,.226*W,H-.279,hierro,'metal',0x517b68)
}

function columnasFlores(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,1.032,0xac9582,'baldosa')
    for(const f of [.172,.825]){
      box(f*W,4.817,.32,.344*W,3.721,.688,marfil)
      box(f*W,7.994,.49,.344*W,2.943,.995,cal)
    }
    box(W*.49,6.422,.513,W*.968,.336,1.034,marfil)
    box(.522*W,9.111,.413,W*.66,.482,.875,marfil)
    for(const k of [.436,.546]){
      g.round(W*k,.206,6.285,1.043,.152,cal,.114,12)
      for(const y of [.361,2.961,6.198])g.round(W*k,y-.094,y+.082,1.043,.186,ante)
    }
    for(const y of [3.398,5.82,6.773,9.215])g.band(y,.063,1.029,0xcbba9d)
    box(.542*W,7.192,.872,W*.256,1.028,.231,0xe9e2d7)
    box(.539*W,7.643,1.013,W*.238,.091,.152,vino)
  }else{
    for(let j=0;j<30;j++){
      const x=(.408+j*.011)*W
      panel(x,1.574,1.123,.033,2.72,0xb29974)
      if(j%2===1){
        g.ring(x,1.658,1.133,.136,.264,.024,ante,4)
        g.line(x,2.91,x,3.046,1.119,.053,ante)
      }
    }
    for(const y of [.293,1.489,2.756])box(W*.568,y,1.118,.329*W,.047,.061,0xb6996f)
    for(const s of lados)for(let i=0;i<6;i++){
      const x=W*(.108+.082*s)
      g.line(x,.222+.236*i,.108*W,.926+.236*i,.167,.077,0xe0c899)
    }
  }
  vano(g,detalle,W*.109,W*.176,2.628,ante,'metal',0xa99675)
  vano(g,detalle,W*.526,.15*W,2.858,madera,'madera',0xb17a54)
  for(const f of [.311,.786]){
    ventana(g,detalle,W*f,1.982,.127*W,1.593,ante,'visillo',.048,4)
    if(detalle)rejas(g,W*f,1.989,.157,W*.126,1.541,ante)
  }
  for(const f of [.112,.369,.816])ventana(g,detalle,W*f,4.876,W*(f>.75?.277:.165),1.829,vino,'verde',.694,4)
  for(const [f,b,y,d] of [[.131,.174,7.984,1.021],[.317,.108,8.141,1.019],[.439,.11,8.072,.649],
    [.561,.139,7.988,.067],[.816,.272,7.887,1.019]]){
    ventana(g,detalle,W*f,y,W*b,1.318,cal,'visillo',d,Math.round(W*b/.534))
  }
}

// Los tres locales comparten la vidriera alta y la viga que apoya el
// voladizo. El paño del garaje permanece más atrás.
function saciFlores(g,detalle){
  const {W,H,box,panel,label}=g
  const n=.232
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,ladrillo,'ladrillo',2.227,1.26)
    box(.616*W,7.333,.396,.768*W,6.604,.803,0xb77754)
    g.mosaico(.616*W,7.333,.815,.768*W,6.561,ladrillo,'ladrillo',2.33,1.248)
    for(const y of [4.124,7.271,H-.537])g.band(y,.216,.906,cemento)
    for(const f of [n,.488,.744,.992])box(W*f,7.238,.817,.228,6.175,.217,0xb27753)
    g.mosaico(W*.653,H+.123,.036,.586*W,.291,ladrillo,'ladrillo',2.367,1.115)
    panel(W*.615,3.67,.087,W*.751,.645,0x403934,'oficina')
    zocalo(g,.656,0xa0907a,'cemento')
  }else{
    for(const [f,b,text] of [[.408,.109,'MF'],[.569,.104,'CASE'],[.911,.117,'FOTON']]){
      box(W*f,3.697,.416,W*b,.842,.195,0xe0ded3)
      panel(W*f,3.71,.52,W*b*.977,.814,0xe8e6db)
      label(text,W*f,3.716,.539,b*W*.833,.297,text==='MF'?vino:oscuro)
      if(text==='CASE')panel(W*f,3.463,.541,b*W*.813,.064,0xbb372b)
    }
    for(const [j,l] of [...'SACI'].entries()){
      const x=W*(.681+.0416*j)
      box(x,3.68,.426,.0391*W,.629,.183,marfil)
      label(l,x,3.68,.534,.033*W,.49,verde)
    }
    for(let i=0;i<21;i++)box(.611+i*.153,1.948,.173,.027,3.537,.046,0xc7cdc6)
  }
  vano(g,detalle,.117*W,W*.197,3.872,gris,'metal',0xc3c6bb,.053)
  for(const y of [6.149,9.326])for(const [f,b,d] of [[.114,.198,.073],[.361,.237,.862],[.617,.237,.862],[.87,.231,.862]]){
    ventana(g,detalle,W*f,y,W*b,1.784,cemento,'cortina',d,6)
    if(detalle)for(const s of lados)for(let j=0;j<5;j++){
      panel(W*(f+s*b*.424),y-.68+j*.319,d+.101,W*b*.14,.028,marfil)
    }
  }
  for(const f of [.412,.668,.924]){
    const x=W*f
    ventana(g,detalle,x-.111*W,2.334,W*.059,1.653,oscuro,'cortinaMetal',.084)
    vano(g,detalle,x,W*.131,3.108,madera,'cristal',0xab9985,.093)
    if(!detalle){
      box(x,.609,.171,W*.13,.844,.083,madera)
      box(x,.188,.228,W*.143,.122,.453,gris)
    }else{
      for(let j=-1;j<=1;j++)box(x+j*W*.04,1.631,.236,.065,2.713,.088,madera)
      panel(x,2.931,.206,W*.128,.335,0xc7b59e,'cortinaMetal')
      panel(x+.21,1.677,.241,.209,.285,cal,'afiches')
    }
  }
}

function naveBlanca(g,detalle){
  const {W,H,panel,box}=g
  const fondo=g.plano(0,-5.131,W,-5.131)
  if(!detalle){
    box(W*.5,1.731,-.214,W,3.449,.452,0xf5f3ed)
    g.band(3.491,.133,.157,marfil)
    for(let i=0;i<=10;i++)box(W*(.011+.098*i),1.815,.083,.234,3.49,.199,0xefeee6)
    fondo.box(W/2,H/2,-3.976,W,H,7.942,0x968977)
    fondo.panel(W*.5,H-1.124,.017,W,1.322,0xafa99d,'oficina')
    for(let x=.7;x<W;x+=1.343)fondo.panel(x,H-1.13,.042,.039,1.341,cemento)
    fondo.band(H-1.87,.178,.155,0xc2bfb3)
  }
  calamina(fondo,detalle,0xa8a497,0x9a9686,4.526,.617,.761)
  vano(g,detalle,W*.476,W*.156,3.143,gris,'metal',0x886d51,.225)
  if(detalle){
    for(const [f,y,b,h] of [[.421,1.62,.34,.47],[.447,1.71,.31,.42],[.508,1.55,.37,.5],[.527,2.18,.3,.4]])panel(W*f,y,.287,b,h,0xdfe4dc,'afiches')
    garabato(g,.037*W,.117*W,1.168,gris,.21)
    cajaLuz(g,.762*W,1.464,.232)
  }
}

export const frentesPeriodista={muroCarreteras,columnasFlores,saciFlores,naveBlanca}
