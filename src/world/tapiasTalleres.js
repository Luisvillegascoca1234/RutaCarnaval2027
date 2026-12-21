import { cal, lados, garabato, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { calamina } from './rodriguezPiezas'

const hierro=0x595552, tiza=0xe5e1d7, crema=0xd6c3a9, vino=0x874743

function cerramiento(g,x,b,h,c){
  g.box(x,.116+h/2,.052,b+.127,h+.161,.092,hierro)
  g.box(x,.116+h/2,.106,b,h,.026,c)
  g.box(x,.149,.136,b+.169,.074,.298,0x998a7d)
}

function rejasBlancas(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,.679,0xb0a294,'cemento')
    g.band(H-.042,.127,.198,0xb58966)
    g.band(3.656,.085,.111,0xd1bb9b)
    cerramiento(g,W*.812,3.014,2.792,0xcccfc9)
    box(W*.812,3.151,.065,3.352,.137,.122,crema)
  }else{
    for(let j=-10;j<=10;j++)box(W*.812+j*.143,1.536,.139,.019,2.771,.031,0xb1b6b0)
    for(const s of lados)box(W*.812+s*.097,1.416,.171,.036,.152,.051,hierro)
    cajaLuz(g,W*.625,1.411)
    garabato(g,W*.291,W*.428,1.243,0x443d3b)
    garabato(g,W*.541,W*.657,1.116,0x524a48)
    panel(W*.224,3.957,.014,.933,.417,cal)
  }
  for(const f of [.226,.487]){
    const x=f*W
    if(!detalle){
      box(x,1.344,.046,1.21,2.354,.086,0x867e71)
      g.frame(x,1.341,.18,1.201,2.351,tiza,.067,.114)
    }else{
      g.grille(x,1.348,.186,1.177,2.343,.283,tiza)
      for(let j=-3;j<=3;j++)box(x+j*.164,1.36,.209,.024,2.35,.023,tiza)
      for(const y of [.512,1.942,2.235])box(x,y,.213,1.163,.029,.024,cal)
    }
  }
}

// Entre el volumen de ladrillo de Montesinos y la casa de los locales
// amarillos queda un paño de tierra con cornisa y una puerta estrecha.
function muroGastado(g,detalle){
  const {W,H,box,panel,r}=g
  calamina(g,detalle,0x816b59,0x6a5942,3.614,.326,.24)
  const x=.642*W
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,0xd6bf96,'estuco',3.715,3.671)
    g.band(3.627,.136,.143,0xb39870)
    g.band(.357,.479,.034,0xab9271)
    panel(x,1.454,.042,1.428,2.603,0x31282a)
    panel(x,2.596,.056,1.429,.37,cal,'cortinaMetal')
    panel(x-.552,1.356,.063,.25,2.441,0x624339,'madera')
    box(x,.156,.135,1.527,.126,.251,0x847868)
    return
  }
  for(const s of lados)box(x+s*.765,1.437,.086,.098,2.718,.166,0xc8b393)
  for(let j=0;j<67;j++){
    const a=.112+r()*(W-.224),y=j%3?3.834+(.159-r()*.287):.24+r()*.41
    panel(a,y,.041,.042+.123*r(),.026+.187*r(),j%4?0xac926c:0x699589)
  }
  garabato(g,.119,x-.892,1.409,0x974743,.056)
  garabato(g,x+1.018,W-.129,1.361,0xb55248,.056)
  panel(x+.944,2.362,.047,.264,.157,hierro)
  cajaLuz(g,W*.213,1.359)
}

function portonBajo(g,detalle){
  const {W,H,box,panel}=g
  const x=W*.551,b=W*.798
  if(!detalle){
    cerramiento(g,x,b,2.973,vino)
    g.band(H-.104,.133,.131,0x998270)
    box(.259,.5*H,.057,.432,H,.154,0x957963)
    panel(W*.095,1.441,.139,.389,2.618,cal,'ladrillo')
    return
  }
  box(x,1.633,.126,.04,2.949,.05,0x6e3434)
  for(const y of [.55,2.347,2.879])box(x,y,.14,b,.042,.029,0x773d3b)
  for(let i=0;i<48;i++){
    const a=x+b*(g.r()-.5),y=.228+2.792*g.r()
    panel(a,y,.156,.019+g.r()*.061,.014+.043*g.r(),i%3?0x936054:0xb89776)
  }
  box(x+.132,1.417,.157,.197,.127,.068,hierro)
  box(W-.153,1.946,.134,.084,H-.358,.093,0x736761)
}

export const tapiasTalleres={rejasBlancas,muroGastado,portonBajo}
