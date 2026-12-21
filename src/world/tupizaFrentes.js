import { cal, hierro, lados, puertaVieja, vidrios } from './octubreNortePiezas'
import { vano,zocalo,garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { tejado,cajaLuz } from './potosiCasas'
import { calamina, lajas, prohibido } from './rodriguezPiezas'

const vino=0x78302a,arena=0xbd9f74,caoba=0x613e34, cielo=0x527c9d,gris=0x928779
const piedra=[0x99846c,0x887768,0xaa957c,0xc5a786,0x968777,0xb6a087]
const azul=0x2a537c

function blancaRancheria(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle) {
    zocalo(g,1.124,0xbf945e,'baldosa')
    box(W/2,6.421,.381,W,6.426,.762,0xf0e6d5)
    for(const y of [3.239,6.451,H-.093])g.band(y,.196,1.025,cal)
    for(const f of [.068,.328,.599,.752,.957]){
      const a=W*f
      for(let i=0;i<2;i++)panel(a,3.889+3.203*i,.789,.189,1.171,arena,'baldosa')
      for(let i=0;i<2;i++)panel(a,1.23,.078,.172,2.433,arena,'baldosa')
    }
    for(const f of [.057,.724])box(W*f,6.475,.901,.192,6.152,.333,cal)
  }
  puertaVieja(g,detalle,W*.349,W*.536,2.943,vino,.084,4)
  vano(g,detalle,W*.824,1.247,2.787,vino,'madera',0x983c34)
  for(let i=0;i<2;i++){
    const y=5.218+3.213*i
    ventana(g,detalle,W*.391,y,W*.548,1.876,gris,'visillo',.848,5)
    if(detalle)rejas(g,.391*W,y,.982,W*.548,1.872,gris)
    vidrios(g,detalle,W*.868,y+.291,W*.236,1.191,.801,0x92806c,true,2,caoba)
  }
}

function patioTerracota(g,detalle){
  const {W,H,box,panel,quad,r}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.011,W,H,0xd98b6b,'ladrillo',2.21,1.119)
    g.band(H-.111,.157,.329,0x764039)
    for(const x of [W*.086,W*.368,W*.72,W*.947])
      box(x,H/2,.067,.18,H,.197,0x9e553a)
    box(W*.454,1.738,.056,.258*W,3.163,.128,0x58483d)
  }else{
    for(let j=0;j<32;j++) {
      const x=.368+r()*(W-.746)
      panel(x,.909+r()*1.142,.052,.273,.046,0xe4c7b1)
    }
    for(let j=0;j<3;j++){
      const x=(.311+.134*j)*W
      g.quad([x,3.342,.132],[x,2.843,.132],[x,3.186,1.002],[x,3.186,1.002],caoba)
    }
  }
  vano(g,detalle,.407*W,.157*W,2.728,caoba,'metal',0x873e2b,.178)
  vano(g,detalle,.542*W,.054*W,2.703,caoba,'cortinaMetal',0x954631,.178)
  vano(g,detalle,.863*W,1.943,2.743,0xa14e38,'cortinaMetal',0xc26b5b)
  const a=W*.265,b=W*.633
  if(!detalle)quad([a,3.417,0],[b,3.417,0],[b,3.149,1.084],[a,3.149,1.084],0xa05442)
  else for(let x=a;x<b;x+=.156)
    quad([x-.018,3.432,0],[x+.022,3.439,0],[x+.022,3.17,1.076],[x-.018,3.161,1.076],0xd08973)
}

function tiendaTupiza(g,detalle) {
  const {W,H,panel,box}=g
  tejado(g,detalle,{metal:1,fondo:3.402,alto:1.017})
  if(!detalle){
    zocalo(g,.634,0xaf9777,'baldosa')
    panel(W*.146,1.626,.038,.388,2.876,0x777a78)
  }
  vano(g,detalle,W*.456,1.523,2.911,caoba,'abarrotes',0x947b72)
  if(!detalle)return
  const x=W*.457
  box(x,2.937,.323,1.922,.09,.75,azul,-.193)
  panel(x,2.819,.691,1.954,.169,0x215177)
  g.label('TIENDA',x,2.822,.708,1.291,.129,cal)
  g.ring(.259*W,2.272,.098,0,0,.206,0x31478c)
  g.label('tigo',.259*W,2.261,.107,.362,.145,cal)
  panel(x,1.079,.176,1.182,1.043,0xb32524)
  g.label('Coca-Cola',x,1.072,.183,1.081,.216,cal)
  cajaLuz(g,.202*W,1.27,.146)
  garabato(g,.683*W,.884*W,1.599,0x687473,.06)
}

function centroArt(g,detalle) {
  const {W,H,panel,box,label}=g
  if(!detalle) {
    zocalo(g,1.017,0xe6ddd1,'cemento')
    g.band(1.16,.092,.109,cal)
    g.band(H-.122,.156,.343,0xe8bf89)
    if(g.p.art)box(W*.742,3.51,.186,2.981,1.263,.379,cal)
  }else lajas(g,.015,W-.017,.139,.979,.026,piedra,.392)
  if(g.p.art){
    vano(g,detalle,W*.273,1.573,2.615,vino,'cortinaMetal',0xac5344,.044)
    vano(g,detalle,W*.744,2.676,2.934,vino,'metal',0x89382e,.061)
    if(detalle) {
      const x=.744*W
      label('CENTRO ART',x,3.783,.391,2.657,.416,hierro)
      label('ARTESANÍA Y MANUALIDADES',x,3.117,.401,2.48,.133,hierro)
      g.line(x-.578,3.261,x+.316,3.481,.402,.041,0x993b39)
      panel(x+.919,3.471,.399,.721,.104,hierro)
      g.line(x+.334,3.415,x+.558,3.468,.407,.1,0xc75551)
      g.frame(x,3.503,.417,2.937,1.185,hierro,.032,.058)
    }
  }else {
    const x=W*.432
    vano(g,detalle,x,1.891,2.651,vino,'cristal',0x918a75,.085)
    if(!detalle)return
    panel(x,3.532,.118,2.283,1.036,cal)
    label('PHISIOCENTRO',x+.217,3.576,.129,1.643,.208,azul)
    panel(x,3.228,.127,2.258,.201,0xcf8953)
    label('FISIOTERAPIA Y REHABILITACIÓN',x,3.224,.138,2.123,.117,cal)
    g.ring(x-.836,3.549,.137,.144,.157,.025,0xb67e4e)
    g.ring(x-.82,3.777,.137,0,0,.055,azul)
    g.line(x-.906,3.548,x-.709,3.726,.139,.037,azul)
    panel(x,2.648,.126,1.946,.261,vino,'cortinaMetal')
    panel(x-.724,1.289,.213,.538,1.138,cal)
    label('PHISIO',x-.717,1.733,.219,.479,.104,azul)
    for(let j=0;j<8;j++)panel(x-.732,1.563-.096*j,.219,.301+g.r()*.123,.028,gris)
    g.grille(x-.809,1.426,.193,.246,2.472,.178,vino)
  }
}

// El letrero mira al cruce y no a la pared de la casa de enfrente.
function entelTupiza(g,detalle) {
  const {W,H,p,box,panel,label}=g
  if(!detalle) {
    zocalo(g,1.023,0x84a6b8,'cemento')
    g.mosaico(W*.5,(H+1.116)/2,.014,W,H-1.116,0xc7c0b1,'piedra',2.656,1.202)
    g.band(H-.104,.156,.467,0x795643)
  }
  if(p.ochava){
    puertaVieja(g,detalle,W*.49,1.626,2.391,cielo,.072)
    if(!detalle) {
      box(W/2,H+.318,.323,W+.129,1.164,.128,0xdcb383)
      for(const s of lados)box(W*(.5+.387*s),H+.216,.251,.038,1.718,.067,hierro)
      return
    }
    const a=.207*W
    label('aquí',W*.663,H+.599,.404,W*.525,.358,0xba3c32)
    label('Entel',W*.672,H+.116,.406,W*.561,.442,0x303e78)
    g.ring(a,H+.354,.403,.221,.235,.117,0x303e78)
    g.line(a-.166,H+.246,a+.179,H+.557,.412,.118,0x303e78)
    return
  }
  if(p.callejon){
    vano(g,detalle,W*.206,1.024,2.094,cielo,'porton',0x5d848e)
    if(detalle)cajaLuz(g,W*.758,1.227)
    return
  }
  if(p.customRoof)calamina(g,detalle,0xb2a293,0x8b7a6b,3.411,.795)
  puertaVieja(g,detalle,.873*W,1.196,2.227,0x75483b,.066)
  const x=W*.358
  if(!detalle){
    panel(x,1.849,.101,2.286,1.392,cielo,'madera')
    box(x,1.137,.172,2.386,.132,.323,arena)
  }else {
    for(let j=0;j<4;j++)g.frame(x+(j-1.5)*.551,1.861,.177,.489,1.213,cielo,.046,.074)
    panel(W*.151,2.304,.139,.94,.55,0xbc6a31)
    label('VIVA',W*.151,2.312,.149,.828,.197,cal)
    garabato(g,.247,W*.44,.381,0x516e72,.045)
    prohibido(g,W*.719,1.601,.104)
  }
}

function fondoTupiza(g,detalle) {
  const {W,H,panel}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.011,W,H,0xd9bda5,'estuco',3.673,H)
    zocalo(g,.924,gris,'piedra',.021)
    g.band(H-.064,.137,.052,0x755a48)
  }else if(g.p.puerta) {
    panel(W/2,1.297,.063,W*.717,2.348,0x8d6846,'madera')
    g.frame(W/2,1.287,.141,W*.717,2.336,caoba)
  }
}

export const tupizaFrentes={blancaRancheria,patioTerracota,tiendaTupiza,centroArt,entelTupiza,fondoTupiza}
