import { cal, garabato, hierro, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { sillares } from './aldanaPiedra'

const sillar=0xa19079, ceniza=0xc9c0ad, verde=0x346142, tinta=0x746153

// Entre el Americano y el mural de Pepsi, las dos portadas conservan
// una cornisa continua por debajo del parapeto de barro.
function revoque(g,detalle){
  const {W,H,panel,band,r}=g
  if(!detalle){
    g.mosaico(W/2,(H+3.363)/2,.023,W,H-3.363,0xb5a287,'estuco',2.446,1.642)
    band(H-.032,.085,.239,sillar)
    band(3.465,.124,.211,0xc9b79a)
    g.mosaico(W/2,1.81,.009,W,3.205,0xdcd5c2,'estuco',1.569,1.853)
    return
  }
  for(let i=0;i<26;i++){
    const x=.101+(W-.202)*r()
    const h=r()*.64
    panel(x,H-.085-h/2,.032,.027+r()*.106,h,0x9b8772)
  }
  for(let i=0;i<42;i++){
    const x=.139+(W-.278)*r(),y=.294+3.041*r()
    const w=r()*.123+.017,h=r()*.174
    g.quad([x-w,y,.045],[x+.57*w,y-h,.045],[x+w,y+.26*h,.045],
      [x-w*.348,y+h,.045],i%2?0xc2b293:ceniza)
  }
}

function bordadosPotosi(g,detalle){
  const {W,box,panel,label}=g
  revoque(g,detalle)
  const x=W*.347
  if(!detalle){
    g.band(2.986,.872,.026,verde)
    g.band(.473,.747,.03,0x786f43)
    panel(W*.114,1.539,.032,W*.228,2.996,verde,'estuco')
    panel(x,1.679,.079,1.32,1.824,0x584d41)
    panel(x,1.666,.084,1.162,1.636,0xd3ccbd,'cortinaMetal')
    box(x,.806,.151,1.436,.102,.307,0xb1a892)
    box(W*.611,2.974,.115,W*.415,.746,.134,0x309ac7)
  }else{
    panel(W*.629,2.971,.19,W*.314,.699,0x236698)
    panel(W*.722,2.977,.204,W*.187,.714,0x2f9fc5)
    for(const [i,s] of ['BORDADOS','COMPUTARIZADOS'].entries()){
      const w=i?2.188:1.418,t=W*.568,y=3.148-i*.327
      label(s,t,y,.214,w,.274,cal)
      label(s,t,y,.218,w-.065,.222,0xb83934)
    }
    for(const [i,s] of ['BORDADOS','SERIGRAFÍA','ESTAMPADOS'].entries())
      label(s,W*.517,2.169-i*.211,.063,1.061,.145,tinta)
    for(const [i,s] of ['CHOMPAS','POLERAS','GORRITAS'].entries())
      label(s,W*.91,2.029-i*.216,.062,.924,.134,tinta)
    panel(x,1.711,.113,.747,.942,0xb02831,'afiches')
    panel(W*.765,1.377,.162,.613,2.214,0x628a5b,'afiches')
    panel(W*.778,.658,.174,.591,.424,0xae4036)
    label('tigo',W*.754,2.414,.19,.476,.176,0x1b5490)
    g.ring(W*.279,2.97,.049,.733,.246,.063,0xdbbf6d)
    label('Del Trópico',W*.281,2.967,.069,1.348,.263,0xe9d992)
    garabato(g,W*.818,W*.993,.931,0x937752,.079)
    g.line(W*.218,3.263,W*.163,2.421,.061,.161,0xb7ab8e)
    g.line(W*.509,.837,W*.313,.619,.067,.158,0xa5977d)
    for(const f of [.287,.364])panel(W*f,.492,.082,.223,.194,0x45463a,'malla')
  }
  vano(g,detalle,W*.137,.876,2.238,0x214536,'porton',0x26603c,.087)
  vano(g,detalle,W*.707,1.227,2.413,0xb0a08d,'madera',cal,.078)
}

function portonCochaPotosi(g,detalle){
  const {W,H,panel,box}=g
  revoque(g,detalle)
  if(!detalle){
    zocalo(g,.711,0x8f816d)
    box(W*.222,H+.592,-2.914,W*.44,1.317,1.698,0xa27b61)
    panel(W*.222,H+.582,-2.048,W*.433,1.291,0xad7565,'ladrillo')
    for(const a of [.033,.431])box(a*W,H+.767,-2.079,.223,1.616,.263,0xa29180)
  }else{
    sillares(g,.013,W-.013,.116,.712,[0x988a74,0xaa9984,0x887761],.023,.312)
    for(const f of [.505,.577,.93]){
      const x=W*f
      cajaLuz(g,x,1.721,.133)
      box(x,(H+1.948)/2,.097,.037,H-1.948,.058,f>.51?0x80776b:tinta)
    }
    box(W*.504,H+.092,.09,.061,.431,.066,hierro)
    for(const f of [.434,.627,.911])panel(W*f,2.583,.056,.191,.112,0x4d4d4a)
    garabato(g,.094,W*.218,1.481,0x4f4a47,.059)
    g.ring(W*.78,2.992,.091,0,0,.079,0x4e4740)
  }
  vano(g,detalle,W*.336,1.273,2.523,0x7d6a59,'cortinaMetal',0x5f4638,.091)
  puertaVieja(g,detalle,W*.789,1.276,2.535,0x512f23,.109)
}

export const bordadosColegio={bordadosPotosi,portonCochaPotosi}
